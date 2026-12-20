// Otevření vozové hradby a odtah kolem vrchu (Položení u vrchu, vrch.js). Martin 2026-12-16 – schválený návrh, jen
// pohyby, které už schválil (lidé vozy tlačí a natáčejí, zápřah je táhne); Martin 2026-12-17 – každá strana vyjíždí
// vlastní mezerou, kde se vejdou, dvě řady vedle sebe:
// 1. lidé vytlačí zadek placu zpátky za roh (obráceně než při zavírání) a vnější vozy obou zadních okřídlí odtlačí po
//    jejich dráze za roh na bok – v obou zadních rozích, přímo na konci uličky, vznikne mezera;
// 2. koně vyjdou otevřeným zadkem placu: k vozům u zadku chodbou za lidmi u zadku, k ostatním rohem placu do uličky;
// 3. zadek vyjede první (je odvrácený od nepřítele): vozy za rohem a hned zbytek okřídlí zadem rovnou ven – za mezerou
//    by jinak přejížděl proud placních vozů do jejich řady; pak zadek placu a boky po jednom od zadku: lidé vůz
//    couvnou o metr a natočí do uličky, zápřah ho v uličce otočí a vůz vyjede mezerou ve svém rohu (krajní vozy
//    a houfnice vnějším pruhem uličky, placní vnitřním);
// 4. vozy v obloucích předních rohů lidé odtlačí po oblouku zpátky do boku (obráceně než při zavírání) a vyjedou jako
//    boky; pak čelo placu (přes plac a rohem placu do uličky) a nakonec čelo hradby (lidé je couvnou z řady a otočí,
//    zápřah je vytáhne chodbou za čelem do uličky; houfnici čela vytáhnou už po bocích) – řady se obrátí.
// Koně jdou k vozům napřed; kde by jejich místo zabíral jiný vůz (rohy), počkají opodál, až odjede. Za hradbou vozy
// rovnou najedou do pochodové sestavy dalšího položení (zástupci z postavZastupce v hradba.js) a tam počkají na odtah
// (vrch.js). Lidé nastoupí k vozům (jako když je tlačí), s vozem odejdou v hloučku a 15 m od místa (od sousedů) jdou
// u vozu tak, jak půjdou na pochodu. Čistý JS.

import { Draha, Trasa, TELO, V_JIZDA, V_TLAK, T_VYPREZ, T_LIDE, UHNI, plynule, otoc, svetVozu, R, XR, OBLOUK } from "./hradba.js";
import { Cesta } from "./utok.js";

// --- terén: výška a náklon vozů, spřežení a houfnic podle svahu --------------------------------------------------------
export function polozNaTeren(k, vyska, spad) {
  k.py = vyska(k.px, k.pz);
  if (!k.svah) return;
  const cr = Math.cos(k.prot), sr = Math.sin(k.prot), a = k.svahPred || 0;   // sklon spřežení se měří u koní
  const [gx, gz] = spad(k.px + a * cr, k.pz - a * sr);
  k.sklon = Math.atan(gx * cr - gz * sr);
  k.naklon = -Math.atan(gx * sr + gz * cr);
}

// --- místní souřadnice podél cesty → svět ------------------------------------------------------------------------------
// osa cesty ve světě (body, poloměry zatáček – Cesta z utok.js) od začátku k místnímu x = xKonec na jejím konci (čelo
// dalšího položení); místní z je napříč. Řady (pas = z řady) jdou po cestě stažené k ose na kMin, od sPlne − prechod do
// sPlne se roztáhnou na plnou šíři hradby (a od sUzke do sUzke + prechod se zase stáhnou – odtah, kde se vrací na
// silnici); lidé, koně a vozy kolem řady stojí od ní jako jinde (nestahují se). Martin 2026-12-19: „udělej, aby řady
// vozů jely dostatečně široko od sebe aby mohli rovnou zavřít“ a 2026-12-20 – vrch.js řady nestahuje nikde (kMin = 1),
// všechna vojska jedou celou cestou na šíři hradby.
// tuhe (vrch.js, příchod na první položení – Martin 2026-12-18): kus s kotvou (k.kotva – jeho vůz nebo houfnice, už
// posunutá ve světě) jde s kotvou jako celek (tuze kolem ní), ne každý po své dráze – v zatáčkách a při roztahování řad
// by se lidé a koně u vozu jinak posunuli proti sobě (koně by šli skrz lidi)
export class MapaCesty {
  constructor(body, polomery, { xKonec, kMin = 0.5, sPlne = Infinity, sUzke = Infinity, prechod = 60, tuhe = false }, vyska, spad) {
    this.c = new Cesta(body, polomery);
    Object.assign(this, { L: this.c.delka, xKonec, kMin, sPlne, sUzke, prechod, vyska, spad, tuhe });
  }
  s(x) { return x - this.xKonec + this.L; }
  // podíl plné šíře (0–1) a jeho změna podél cesty: roztažení před sPlne, stažení za sUzke
  w(s) { return plynule((s - this.sPlne + this.prechod) / this.prechod) * (1 - plynule((s - this.sUzke) / this.prechod)); }
  k(s) { return this.kMin + (1 - this.kMin) * this.w(s); }
  dk(s) {
    const d = (u) => (u <= 0 || u >= 1 ? 0 : (6 * u * (1 - u)) / this.prechod);
    const a = (s - this.sPlne + this.prechod) / this.prechod, b = (s - this.sUzke) / this.prechod;
    return (1 - this.kMin) * (d(a) * (1 - plynule(b)) - plynule(a) * d(b));
  }
  svet(x, z, rot = 0, pas = z, k = null) {
    const s = this.s(x), [cx, cz, tx, tz] = this.c.poz(s), th = Math.atan2(-tz, tx), zz = this.k(s) * pas + (z - pas);
    const P = [cx - zz * tz, cz + zz * tx, rot + th - Math.atan(pas * this.dk(s))];
    const a = this.tuhe && k?.kotva;
    if (!a || a.mx === undefined) return P;
    // (v plné šíři na rovném úseku je mapa shodnost – tuze kolem kotvy vyjde totéž)
    const c = Math.cos(a.mrot), sn = Math.sin(a.mrot), dx = x - a.mx, dz = z - a.mz, u = dx * c - dz * sn, w = dx * sn + dz * c;
    const C = Math.cos(a.prot), S = Math.sin(a.prot);
    return [a.px + u * C + w * S, a.pz - u * S + w * C, rot - a.mrot + a.prot];
  }
  poloz(k) { polozNaTeren(k, this.vyska, this.spad); }
}

const R_DRAHA = 7;                                         // m – poloměr zatáčky vozu se spřežením na výjezdu
const T_ROT = 4, COUV = 1;                                 // s – lidé vůz natočí; m – couvnou
const T_OTOC_K = 8;                                        // s – koně se otočí (pomalu, ať nekmitnou)
const tMan = (u) => u.couv / V_TLAK + T_ROT;               // s – couvnutí a natočení
const D_PRUH = 3;                                          // m – jízdní pruhy od středu uličky (krajní ven, placní dovnitř)
const K_PRUJEZD = 11;                                      // m – vozy za sebou v pruhu mezerou v zadku
const ODSTUP_J = 25;                                       // m – kde za mezerou vozy přejdou na cestu odtahu
const SIKMO = (40 * Math.PI) / 180;                        // vnitřní okřídlí jede do své řady sestavy nejvýš pod tímto úhlem
const ZPOZD_DRZ = 3;                                       // s – zadek placu za roh: další vůz od rohu o tolik později
const smer = (th) => [Math.cos(th), -Math.sin(th)];
// člověk u spřežení (střed koní B = [x, z, natočení], svět) krokem popojde stranou, ať ho koně nepřejdou (jako v hradba.js)
function uhni(x, z, B) {
  const c = Math.cos(B[2]), sn = Math.sin(B[2]), du = (x - B[0]) * c - (z - B[1]) * sn, dv = (x - B[0]) * sn + (z - B[1]) * c;
  const kam = UHNI.b * plynule((UHNI.a + UHNI.nabeh - Math.abs(du)) / UHNI.nabeh);
  if (Math.abs(dv) < kam) { const o = (dv < 0 ? -kam : kam) - dv; x += o * sn; z += o * c; }
  return [x, z];
}

// (2026-12-19) člověk nestojí ani nejde skrz vůz (vlastní ani sousední, třeba když jde ze skupiny za vozem na místo
// na pochodu): z obdélníku vozu (o 0,2 m většího) ho vystrčí kratší cestou ven; mriz – vozy po 6 m: [[x, z, natočení], polovina délky]
// (klíč buňky mřížky číslem – lidí jsou tisíce, řetězcové klíče byly nejpomalejší částí přehrávání)
export const klicMV = (cx, cz) => cx * 65536 + cz;
export function mimoVozy(x, z, mriz) {
  const cx = Math.floor(x / 6), cz = Math.floor(z / 6);
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const [W, A] of mriz.get(klicMV(cx + a, cz + b)) || []) {
    const c = Math.cos(W[2]), s = Math.sin(W[2]), du = (x - W[0]) * c - (z - W[1]) * s, dv = (x - W[0]) * s + (z - W[1]) * c;
    const pu = A - Math.abs(du), pv = 1.6 - Math.abs(dv);
    if (pu <= 0 || pv <= 0) continue;
    if (pv < pu) { const o = (dv < 0 ? -1.6 : 1.6) - dv; x += o * s; z += o * c; }
    else { const o = (du < 0 ? -A : A) - du; x += o * c; z -= o * s; }
  }
  return [x, z];
}

// Otevření hradby Z (Zavirani, zavřená v čase tZ) od času scény t0 do pochodové sestavy zástupců st2 na cestě mapa2.
// nasledne: jednotka st1 → { rada2, i2 } (krajní/prostřední) nebo { houfnice } – kam do sestavy (vrch.js podle poradi).
// skupina vozu při otevírání podle jeho místa v zavřené hradbě (w – vůz Zavirani): zadek placu, zadek (okřídlí), roh
// předku (hradby i placu), čelo, čelo placu, bok
export function skupina(w) {
  if (w.drzena) return "drzena";
  if (!w.predni) return "zadek";
  if (w.sFin >= 0 && w.sFin < (Math.PI / 2) * OBLOUK) return "roh";   // v oblouku rohu předku (hradby i placu)
  if (w.sFin >= 0) return w.krajni ? "celo" : "placCelo";
  return "bok";
}
const LIDI_HOST = 24;                                      // nejvíc lidí u vozu s přidanými z opuštěných vozů (vzory mají 24–28 míst)
const V_PRESUN = 1;                                        // m/s – lidé opuštěného vozu jdou k sousednímu vozu

// Martin 2026-12-19: „Rozbité vozy ať zůstanou na místě rozbité. Vozy, pro které nejsou koně, protože byli zabiti, ať
// také zůstanou na místě.“ – zustanou: jednotky (vozy čela a čela placu), které při otevírání zůstanou stát, kde stály;
// z řad výjezdu i ze sestavy vypadnou (zbylé vozy dostanou místa v řadách po nich). Jejich spřežení přijde k vozu jako
// ostatní, ale nezapřáhne se – stojí u něj s vozkou. Živí lidé se přidají k nejbližším odjíždějícím vozům téže řady
// (hostitele).
export class Otevirani {
  constructor(Z, st1, mapa1, t0, tZ, { zustanou = null, prehod = null } = {}) {
    Object.assign(this, { Z, st1, mapa1, t0, G: Z.G });
    const { W2, ZM, XZ, XZP, XRP, SW, XRW, ZL } = Z.G;
    const XA = (XR + XRP) / 2;                             // chodba za čelem
    // stav zavřené hradby (místní souřadnice) – z něj se otevírá
    Z.krok(tZ);
    this.snimek = new Map();
    for (const k of st1.kusy) this.snimek.set(k, [k.mx, k.mz, k.mrot, k.py - (Z.mapa ? Z.mapa.vyska(k.px, k.pz) : 0)]);
    // jednotky: vozy a houfnice, skupina (jak a kdy vyjedou) a strana (−1 levá, +1 pravá)
    const jedn = [];
    for (const w of Z.vozy) {
      if (!w) continue;
      const j = st1.jednotky[w.n], K = w.krajni ? Z.G.KRUH.krajni : Z.G.KRUH.prostredni;
      jedn.push({ j, w, houf: false, kusy: j.kusy, sg: w.sg, skup: skupina(w), typ: w.krajni ? "krajni" : "placni", K, zustane: !!zustanou?.has(j), prehod: !!prehod?.has(j) });
    }
    for (const g of Z.houf) {
      const j = st1.jednotky[g.n];
      jedn.push({ j, w: g, houf: true, kusy: j.kusy, sg: g.sg, skup: g.kde === "predek" ? "celo" : g.kde === "bok" ? "bok" : "zadek", typ: "houfnice" });
    }
    this.jedn = jedn;
    this.podleVozu = new Map(jedn.filter((u) => !u.houf).map((u) => [u.w.n, u]));
    // výchozí poloha (zavřená hradba) a poloha k výjezdu (po couvnutí a natočení): [x, z, směr jízdy]
    for (const u of jedn) {
      const v = u.houf ? u.kusy.houfnice : u.kusy.vuz, s0 = this.snimek.get(v);
      u.F = [s0[0], s0[1], u.houf ? s0[2] - Math.PI : s0[2]];
    }
    // Martin 2026-12-17: každá strana vyjíždí vlastní mezerou – v obou zadních rozích, přímo na konci své uličky. Vozy
    // okřídlí, které by zasahovaly do jízdních pruhů (s lidmi vedle vozů), lidé odtlačí za roh (u.ven); vnitřní část
    // okřídlí vyjede zadem rovnou ven hned po nich – za mezerou přejíždí cestu placních vozů do jejich řady, takže
    // musí před nimi (zadek se otevírá první, je odvrácený od nepřítele); čelo vždy poslední
    const zHranice = SW - D_PRUH - 4;
    for (const u of jedn) u.ven = u.skup === "zadek" && !u.houf && Math.abs(u.F[1]) + u.w.R / 2 > zHranice;
    this.poradi = { [-1]: [], [1]: [] };
    for (const sg of [-1, 1]) {
      const mez = (u) => u.sg === sg && !u.zustane && !u.prehod;
      const pod = (skup) => jedn.filter((u) => mez(u) && u.skup === skup);
      const xs = (u) => u.F[0];
      const odRohu = (a, b) => (b.houf ? b.w.b.i - 0.5 : b.w.i) - (a.houf ? a.w.b.i - 0.5 : a.w.i);
      // pořadí výjezdu = pořadí v řadách sestavy (prirazeni) – krajní: okřídlí za rohem, vnitřní okřídlí, boky, rohy
      // předku, čelo; placní: zadek placu, boky, rohy, čelo placu
      this.poradi[sg] = [
        ...pod("zadek").filter((u) => u.ven).sort(odRohu),   // za rohem: napřed ten nejdál vzadu
        ...pod("zadek").filter((u) => !u.ven).sort(odRohu),   // od mezery ke středu
        ...pod("drzena").sort((a, b) => b.w.i - a.w.i),   // za rohem placu: napřed ten nejdál vzadu (rohový)
        ...pod("bok").sort((a, b) => xs(a) - xs(b)),
        ...pod("celo").filter((u) => u.houf),              // houfnici čela vytáhnou, jakmile je ulička vpředu volná
        ...pod("roh").sort((a, b) => a.w.sFin - b.w.sFin),   // rohy po odtlačení do boku: od zadku
        ...pod("placCelo").sort((a, b) => Math.abs(a.F[1]) - Math.abs(b.F[1])),   // od středu – rohové mají volno
        ...pod("celo").filter((u) => !u.houf).sort((a, b) => Math.abs(b.F[1]) - Math.abs(a.F[1])),   // od kraje – chodbou za čelem do uličky
        // vozy čela (čela placu) druhé strany, které vyjedou touto mezerou (prehod – další hradba souměrná): nakonec
        ...jedn.filter((u) => u.prehod && u.sg === -sg).sort((a, b) => Math.abs(b.F[1]) - Math.abs(a.F[1])),
      ];
    }
    Object.assign(this, { W2, ZM, XZ, XZP, XRP, SW, XRW, ZL, XA });
  }

  // lidé zůstávajících vozů → nejbližší odjíždějící vozy téže řady (podle čísla vozu), do volných míst vzoru
  // odjíždějícího vozu (j.vzor, nejvýš LIDI_HOST lidí u vozu); vrací hostitel (jednotka) → přidaní lidé (pro
  // postavZastupce). Padlí se přidají taky (ve vzoru zaberou místo, leží dál, kde padli).
  hostitele() {
    const lidi = new Map(), host = new Map();
    this.hostOsoby = new Map();                            // člověk → hostitel (u)
    for (const k of this.st1.kusy) if (k.lide !== undefined) { if (!lidi.has(k.lide)) lidi.set(k.lide, []); lidi.get(k.lide).push(k); }
    const volno = (c) => Math.min(c.j.vzor.length, LIDI_HOST) - (lidi.get(c.w.n) || []).length - (host.get(c.j) || []).length;
    for (const u of this.jedn.filter((q) => q.zustane)) {
      const kandidati = this.jedn.filter((q) => !q.zustane && !q.houf && q.w.q === u.w.q).sort((a, b) => Math.abs(a.w.i - u.w.i) - Math.abs(b.w.i - u.w.i) || a.w.i - b.w.i);
      for (const k of lidi.get(u.w.n) || []) {
        const c = kandidati.find((q) => volno(q) > 0);
        if (!c) break;
        if (!host.has(c.j)) host.set(c.j, []);
        host.get(c.j).push(k);
        this.hostOsoby.set(k, c);
      }
    }
    return host;
  }

  // druhá část: sestava (zástupci st2 na mapa2, xJ – místní x cesty, kde vozy přejdou na cestu) a časy
  naplanuj(st2, mapa2, xJ) {
    const { ZM, XZ, XZP, XRP, SW, XRW, ZL, XA } = this, t0 = this.t0;
    Object.assign(this, { st2, mapa2, xJ });
    const zast = new Map(st2.jednotky.map((j2) => [j2.puvodni, j2]));
    this.zastupce = new Map();                             // skutečný kus → zástupce
    for (const [c, k] of st2.puvod) this.zastupce.set(k, c);
    // lidé: tlačí, pak nastoupí k vozům; střelci slezou
    const T_LIDI = t0 + 4;                                 // lidé u vozů (tlak)
    // 1. zadek placu za roh; vnější vozy obou zadních okřídlí za roh – v obou zadních rozích vznikne mezera
    const tZadek0 = T_LIDI + T_LIDE;
    // (zadek placu přesně obráceně než při zavírání: tam ho zatlačili najednou, tady všechny vozy dojedou za roh najednou)
    // (2026-12-19: každý další vůz od rohu o ZPOZD_DRZ později – v oblouku rohu by se jinak k předchozímu přiblížil až do něj)
    const drz = this.jedn.filter((u) => u.skup === "drzena"), odRohuDrz = (u) => drz.filter((q) => q.sg === u.sg && q.w.i > u.w.i).length;
    const tDrz0 = tZadek0 + Math.max(...drz.map((u) => Math.abs(u.w.sFin - u.w.sCek) / V_TLAK));
    const tDrz = tDrz0 + ZPOZD_DRZ * Math.max(...drz.map(odRohuDrz));
    for (const u of drz) {
      const tK = tDrz0 + ZPOZD_DRZ * odRohuDrz(u);
      u.zpet = { body: [[tK - Math.abs(u.w.sFin - u.w.sCek) / V_TLAK, u.w.sFin], [tK, u.w.sCek]] };
    }
    // vnější vozy okřídlí: rohové napřed narovnají (obráceně než při zavírání), pak všechny odtlačí po dráze až za
    // oblouk rohu na bok (za zadek) v rozestupech; tlačí se postupně od rohu, ať oblouk vždy projíždí jen jeden vůz
    let tMezera = tDrz;
    for (const sg of [-1, 1]) {
      const ven = this.jedn.filter((u) => u.ven && u.sg === sg).sort((a, b) => a.w.i - b.w.i);   // od středu k rohu
      let pred = Infinity;
      for (const u of ven) {
        u.sBase = u.w.natoc ? u.w.natoc[0].s0 : u.w.sFin;
        u.sCil = pred = Math.min(-u.w.R / 2 - 0.6, pred - u.w.R - 0.6);
      }
      let tP = tZadek0;
      for (const u of [...ven].reverse()) {                 // od rohu: narovnat a odtlačit
        const t1 = tP + (u.w.sFin - u.sBase) / V_TLAK, t2 = t1 + (u.sBase - u.sCil) / V_TLAK;
        u.zpet = { body: [[tP, u.w.sFin], [t1, u.sBase], [t2, u.sCil]] };
        tP += Math.min(t2 - tP, (u.w.sFin - u.sBase + 7) / V_TLAK);   // další začne, až je tenhle ze sousedství
        tMezera = Math.max(tMezera, t2);
      }
    }
    this.tMezera = tMezera;
    // rohy předku: lidé je odtlačí po oblouku zpátky do boku (obráceně než při zavírání), až boky odjedou
    for (const sg of [-1, 1]) for (const typ of ["krajni", "placni"]) {
      const rohy = this.jedn.filter((u) => u.skup === "roh" && u.sg === sg && u.typ === typ).sort((a, b) => b.w.sFin - a.w.sFin);
      rohy.forEach((u, k) => { u.sRoh = -2.5 - k * (u.w.R + 0.6); u.zpet = { body: [[Infinity, u.w.sFin], [Infinity, u.sRoh]] }; });
    }
    for (const u of this.jedn) u.P0 = this.zpet(u, Infinity) || u.F;
    // 2. směr výjezdu, couvnutí a dráha (místně) ke vstupu na cestu J: krajní vozy a houfnice vnějším pruhem uličky,
    //    placní vnitřním, oba rovně mezerou v rohu zadku; za ní se rozejdou do svých řad sestavy (placní dřív, dovnitř)
    const xKon = XZ - ODSTUP_J - 12;                       // konec dráhy: tady vůz přejde na cestu odtahu
    for (const u of this.jedn) {
      if (u.zustane) {                                     // zůstane stát (čelo): spřežení přijde a stojí těsně za ním
        // (ne v chodbě za čelem, kde by se zapřahalo po couvnutí – tam ho míjejí spřežení vozů rohu na cestě k vozu)
        u.th = Math.PI; u.couv = 0; u.pruh = u.typ === "placni" ? "P" : "K";
        u.P = [u.P0[0] - u.couv, u.P0[1], u.th];
        const [hx, hz] = svetVozu(u.P, TELO, 0);
        u.H = [hx, hz, u.th];
        u.tGo = u.tJ = u.tSlot = Infinity; u.tRot = [Infinity, Infinity];
        continue;
      }
      const sg = u.prehod ? -u.sg : u.sg, j2 = zast.get(u.j), pas = j2.kusy.vuz ? j2.kusy.vuz.pas : j2.kusy.houfnice.pas;   // (prehod: mezerou druhé strany)
      u.j2 = j2;
      u.zl = -mapa2.k(mapa2.s(xJ)) * pas;                  // řada sestavy v místních souřadnicích hradby (za mezerou)
      const placni = u.typ === "placni";
      u.pruh = placni ? "P" : "K";
      const zp = sg * (SW + (placni ? -D_PRUH : D_PRUH));  // jízdní pruh uličky
      const [x0, z0, th0] = u.P0;
      let th, couv = 0, body;
      const konec = placni ? [[XZ - 6, zp], [XZ - 28, u.zl], [xKon, u.zl]] : [[XZ - 12, zp], [XZ - 31, u.zl], [xKon, u.zl]];
      const xa = Math.min(x0 - 8, XZ - 14), xKonec = Math.min(xKon, xa - 23);   // okřídlí: zadem ven
      if (u.skup === "bok" || u.skup === "roh") {
        if (u.houf) { th = th0; body = [[x0, z0], [x0, zp], ...konec]; }
        else {
          const posledni = u.typ === "krajni" && u.w.i === u.K.predni - 1;
          couv = posledni || u.w.brana ? 0 : COUV;           // branní vůz necouvá – zápřah stojí v mezeře
          th = (u.typ === "krajni" ? sg : -sg) * (Math.PI / 2);
          body = [[x0 - couv, z0], [x0 - couv, zp], ...konec];
        }
      } else if (u.skup === "drzena") {                    // zadek placu: natočit ven do uličky
        th = -sg * (Math.PI / 2);
        body = [[x0, z0], [x0, zp], ...konec];
      } else if (u.skup === "placCelo") {                  // čelo placu: couvnout z řady, otočit zadem, zápřah ho vytáhne přes plac a rohem placu do uličky
        th = Math.PI; couv = 3.5;
        body = [[x0 - couv, z0], [x0 - 16, z0], [XZP + 8, sg * Math.max(Math.abs(z0) * 0.5, 5)], [XZP - 16, zp], ...konec];
      } else if (u.skup === "celo") {                      // čelo: otočit zadem, zápřah ho vytáhne chodbou za čelem do uličky
        th = u.houf ? th0 : Math.PI;                       // houfnici z mezery táhnou rovně
        couv = u.houf ? 0 : 3.5;                           // vůz napřed couvne z řady (ať se při otáčení nedotkne souseda)
        // napřed rovně dozadu: houfnice (vyjíždí první) za řadu zápřahů čela – stojí hned za vozy a mezi nimi je jen
        // její šířka, vozy aspoň kus za řadu; pak chodbou za čelem šikmo (nebo napříč) do krajního pruhu uličky
        const xv = u.houf ? XA - 2 : x0 - couv - 6, dz = Math.abs(zp - z0);
        body = dz > 16 ? [[x0 - couv, z0], [Math.min(xv, XA), z0], [Math.min(xv, XA), zp], ...konec] : [[x0 - couv, z0], [xv, z0], [xv - Math.max(dz, 12), zp], ...konec];
      } else if (u.ven) {                                  // okřídlí za rohem na boku: natočit dovnitř, zápřah ho otočí ven
        th = sg * (Math.PI / 2);
        // (řada sestavy uvnitř: dovnitř a šikmo do ní; řada sestavy v plné šíři – Martin 2026-12-19, vrch.js – je
        // tam, kde vůz stojí: kus dovnitř, oblouk dozadu a pozvolna zpátky do řady)
        const zA = sg * Math.min(Math.abs(u.zl) + 12, Math.abs(z0) - 10);
        body = Math.abs(u.zl) + 12 <= Math.abs(z0) - 10 ? [[x0, z0], [x0, zA], [x0 - 12, u.zl], [Math.min(xKonec, x0 - 40), u.zl]]
          : [[x0, z0], [x0, zA], [x0 - 12, zA], [x0 - 38, u.zl], [Math.min(xKonec, x0 - 48), u.zl]];
      } else {                                             // vnitřní okřídlí: otočit zadem a ven (houfnici napřed vystrčí z mezery)
        th = Math.PI;
        if (u.houf) couv = 6;
        const xb = x0 - couv;
        // (šikmo do řady sestavy nejvýš pod úhlem SIKMO – do řady v plné šíři jde vůz od středu zadku daleko ven a lidé
        // u něj by se jinak dostali koním do cesty)
        const xd = Math.min(xa, xb - 8), ld = Math.max(16, Math.abs(u.zl - z0) / Math.tan(SIKMO));
        body = [[xb, z0], [xd, z0], [xd - ld, u.zl], [Math.min(xKonec, xb - 47, xd - ld - 8), u.zl]];
      }
      u.th = th; u.couv = couv;
      u.P = [x0 - couv, z0, th];
      u.draha = new Draha(body, R_DRAHA);
      u.L = u.draha.delka;                                 // konec dráhy: tady vůz přejde na cestu odtahu
      const xE = body[body.length - 1][0];
      u.xJ = xJ + (xKon - xE);                             // místní x cesty odtahu na konci dráhy (rovný začátek cesty)
      u.H = (() => { const [hx, hz] = svetVozu(u.P, TELO, 0); return [hx, hz, th]; })();   // kde čeká zápřah (střed koní)
      // místo v sestavě
      const v2 = j2.kusy.vuz || j2.kusy.houfnice;
      u.xSlot = v2.x; u.pas = pas;
      u.sM = 0;                                            // milník: projel za zadek hradby
      while (u.sM < u.L && u.draha.poz(u.sM)[0] > XZ - 14) u.sM += 0.5;
    }
    // houfnice v mezeře řady: oba sousední vozy (kdo vyjíždí po ní, couvne nebo se natočí, až je houfnice venku)
    this.houfZa = new Map();
    for (const g of this.jedn.filter((u) => u.houf && u.w.b)) {
      for (const v of this.jedn.filter((u) => !u.houf && u.w.q === g.w.b.q && (u.w.i === g.w.b.i - 1 || u.w.i === g.w.b.i))) this.houfZa.set(v, g);
    }
    // místo zápřahu zabrané vozem, který vyjíždí dřív (rohy čela): koně počkají opodál, až odjede
    const obdT = (H) => ({ x: H[0], z: H[1], u: [Math.cos(H[2]), -Math.sin(H[2])], v: [Math.sin(H[2]), Math.cos(H[2])], a: 2.2, b: 1.3 });
    const obdV = (u) => ({ x: u.P0[0], z: u.P0[1], u: [Math.cos(u.P0[2]), -Math.sin(u.P0[2])], v: [Math.sin(u.P0[2]), Math.cos(u.P0[2])], a: u.houf ? 1.6 : u.typ === "krajni" ? 2.45 : 2.05, b: 1.4 });
    const prekryv = (p, q) => {
      for (const n of [p.u, p.v, q.u, q.v]) {
        const d = Math.abs((q.x - p.x) * n[0] + (q.z - p.z) * n[1]);
        const rp = p.a * Math.abs(p.u[0] * n[0] + p.u[1] * n[1]) + p.b * Math.abs(p.v[0] * n[0] + p.v[1] * n[1]);
        const rq = q.a * Math.abs(q.u[0] * n[0] + q.u[1] * n[1]) + q.b * Math.abs(q.v[0] * n[0] + q.v[1] * n[1]);
        if (d > rp + rq) return false;
      }
      return true;
    };
    for (const sg of [-1, 1]) this.poradi[sg].forEach((u, n) => {
      const T = obdT(u.H);
      u.cekaNa = this.poradi[sg].slice(0, n).filter((b) => prekryv(T, obdV(b)));
      // rohy: zápřah stojí u prvních vozů boku (u jejich lidí) – počká, až boky té řady odjedou
      if (u.skup === "roh") u.cekaNa = this.poradi[sg].slice(0, n).filter((b) => b.skup === "bok" && b.typ === u.typ);
      if (u.cekaNa.length) {
        // rohy čekají vpředu u uličky mimo pruhy, kudy jedou boky (krajní v chodbě za čelem, placní na začátku placního
        // pruhu – ten vpředu nikdo nejede); ostatní kousek vedle svého místa
        u.Wp = u.skup !== "roh" ? [u.H[0] - 10, u.H[1] * 0.8] : u.typ === "placni" ? [XRP + 6, sg * (SW - D_PRUH)] : [XA + 3, sg * (SW - 2.6)];
      }
    });
    // 3. koně (Martin 2026-12-17) ze stáda zadkem placu, třemi proudy najednou (v proudu po 2,5 s, v pruhu po 5 s):
    //    – k okřídlí a zadním vozům boků chodbou za lidmi u zadku (XRW), za zadek mezerou v rohu; napřed k okřídlí,
    //      pak od nejvzdálenějšího – zadní vozy mezitím vyjíždějí;
    //    – rohem placu (zadek placu je za rohem) do uličky: k zadku placu podél něj dozadu, k ostatním uličkou dopředu,
    //      napřed nejdál – krajní vnějším pruhem, placní vnitřním. Čelo placu jde ke svým vozům přes plac.
    // Zadek placu je volný (do ZL), jakmile vozy zadku placu odjedou ze středu (jedou najednou za roh, nejdál ten
    // prostřední); roh placu, až jím projede poslední z nich.
    const XK = XZP - 1;                                    // XK – průchod rohem placu do uličky
    let tPlacVolny = tZadek0, tRohVolny = tZadek0;
    for (const u of drz) for (let t = u.zpet.body[0][0]; t <= tDrz; t += 0.5) {
      const [x, z] = this.zpet(u, t);
      if (x > XZP - 4 && Math.abs(z) < ZL[1] + 3 + 2.1) tPlacVolny = Math.max(tPlacVolny, t + 0.5);   // vůz ještě v zadku placu
      if (x > XK - 5 - 3.3) tRohVolny = Math.max(tRohVolny, t + 0.5);   // vůz ještě v rohu placu (průchod koní)
    }
    const zacni = (u) => {
      const s0 = this.snimek.get(u.kusy.tym), dirS = smer(s0[2]);
      const misto = [s0[0] + TELO * dirS[0], s0[1] + TELO * dirS[1], s0[2]];
      const tr = new Trasa(0, misto[0], misto[1], misto[2]);
      tr.tOtoc = T_OTOC_K;
      const z1 = u.sg * Math.min(Math.max(Math.abs(misto[1]), ZL[0]), ZL[1]);
      tr.jdi(misto[0], z1).jdi(XZP + 4, z1);                // napřed od kraje placu (u brány stojí lidé)
      return { tr, z1, tZadekPlacu: tr.posledni.t };
    };
    const vyrazi = (u, tr, t) => { tr.k.forEach((p) => { p.t += t; }); tr.hotovo(u.H[2]); u.kone = tr; };
    this.tXRW = {};                                        // kdy poslední koně přejdou chodbu za lidmi u zadku (XRW)
    for (const sg of [-1, 1]) {
      const p = this.poradi[sg].filter((u) => !u.prehod), zv = sg * (SW + 2);   // (koně k vozům, které přejdou, jdou po jejich straně)
      const uZadku = (u) => u.skup === "zadek" || (u.skup === "bok" && u.P0[0] < XK - 12);
      const zadni = [
        ...p.filter((u) => u.ven),                         // za rohem: napřed nejdál
        ...p.filter((u) => u.skup === "zadek" && !u.ven).sort((a, b) => Math.abs(a.P0[1]) - Math.abs(b.P0[1])),   // za zadkem: od středu
        ...p.filter((u) => u.skup === "bok" && uZadku(u)).reverse(),
      ];
      let volno = tZadek0;                                 // koně se pohnou, až lidé začnou tlačit
      this.tXRW[sg] = -Infinity;
      for (const u of zadni) {
        const { tr, z1, tZadekPlacu } = zacni(u), C = u.Wp || u.H;
        tr.jdi(XZP - 8, z1).jdi(XRW, z1).jdi(XRW, zv);
        const tChodba = tr.posledni.t;
        if (u.skup === "bok") tr.jdi(C[0], zv);
        else if (u.ven) tr.jdi(XZ - 8, zv).jdi(C[0], zv);
        else tr.jdi(C[0], zv);                              // mezerou za zadek a podél něj ke svému vozu
        tr.jdi(C[0], C[1]);
        let t = Math.max(volno, tPlacVolny - tZadekPlacu);
        if (u.skup === "zadek") {                          // mezera musí být otevřená
          const k = tr.k.find((q) => q.x < XZ + 2);
          if (k) t = Math.max(t, this.tMezera + 2 - k.t);
        }
        volno = t + 2.5;
        vyrazi(u, tr, t);
        this.tXRW[sg] = Math.max(this.tXRW[sg], t + tChodba);
      }
      const volnoP = { K: tZadek0, P: tZadek0 };
      // (spřežení zůstávajících vozů čela jdou k vozu první – stojí pak v chodbě za čelem, kudy nikdo nejede)
      const zus = this.jedn.filter((u) => (u.zustane || u.prehod) && u.sg === sg);
      const predni = [
        ...p.filter((u) => u.skup === "drzena"),           // zadek placu: napřed nejdál dozadu
        ...[...p, ...zus].filter((u) => !uZadku(u) && !["drzena", "placCelo"].includes(u.skup)).reverse(),   // ostatní: napřed nejdál dopředu
      ];
      for (const u of predni) {
        const { tr, z1, tZadekPlacu } = zacni(u), C = u.Wp || u.H, pr = u.pruh, zk = sg * (SW + (pr === "P" ? -2 : 2));
        const xk = u.skup === "drzena" ? XK - 5 : XK + (pr === "P" ? 3 : -1);
        tr.jdi(xk, z1);
        const tRoh = tr.posledni.t;
        if (u.skup === "drzena") tr.jdi(xk, C[1]);         // zadek placu: na řadu zápřahů a podél ní dozadu
        else {
          tr.jdi(xk, zk);
          if (u.skup === "bok" || (u.skup === "roh" && pr === "P")) tr.jdi(C[0], zk);
          else if (u.skup === "roh") tr.jdi(XRP + 6, zk);   // krajní rohy: na kraj chodby za čelem
          else tr.jdi(XRP + 6, zk).jdi(XA, sg * (SW - 4)).jdi(XA, C[1]);   // čelo: chodbou za čelem
        }
        tr.jdi(C[0], C[1]);
        const t = Math.max(volnoP[pr], tPlacVolny - tZadekPlacu, tRohVolny - tRoh);
        volnoP[pr] = t + 5;
        vyrazi(u, tr, t);
      }
      for (const u of [...p, ...zus].filter((u) => u.skup === "placCelo")) {   // čelo placu: rovnou přes plac
        const s0 = this.snimek.get(u.kusy.tym), dirS = smer(s0[2]);
        const tr = new Trasa(0, s0[0] + TELO * dirS[0], s0[1] + TELO * dirS[1], s0[2]);
        tr.tOtoc = T_OTOC_K;
        tr.jdi((u.Wp || u.H)[0], (u.Wp || u.H)[1]);
        vyrazi(u, tr, tZadek0);
      }
    }
    // 4. výjezdy: každá strana svou mezerou, v pruhu jeden za druhým (milník za zadkem po K_PRUJEZD), v řadě sestavy
    //    po R; okřídlí vyjíždí rovnou ze zadku – placní pruh až za ním; čelo vyjede, až se pohnuli všichni ostatní
    this.tSestava = 0;
    const naRade = new Map(), stav = {};
    const planuj = (u, S, tMin = -Infinity) => {
      const sg = S.sg, tMil = S.tMil, vRade = S.vRade;
      if (u.cekaNa.length) {                               // místo zápřahu se uvolní, až zabírající vůz odjede
        // (rohy: až přední vozy boků jejich řady vjedou do pruhu a jsou 20 m pryč – za nimi je ulička vpředu volná)
        const uli = u.skup === "roh" && u.typ === "placni";
        const tVolno = Math.max(...u.cekaNa.map((b) => b.tGo + (u.skup === "roh" ? 20 : 14) / V_JIZDA));
        u.kone.cekej(tVolno);
        // placní rohy: placním pruhem dozadu k vozu (krajním pruhem ještě jedou krajní vozy)
        if (uli) u.kone.jdi(u.H[0], sg * (SW - D_PRUH));
        u.kone.jdi(u.H[0], u.H[1]).hotovo(u.H[2]);
      }
      if (u.skup === "roh" && u.zpet.body[0][0] === Infinity) {   // rohy řady odtlačí, až boky té řady odjedou
        const boky = this.poradi[sg].filter((b) => b.skup === "bok" && !b.houf && b.typ === u.typ);
        const tPush = Math.max(this.tMezera, ...boky.map((b) => b.tGo + 12 / V_JIZDA));
        for (const r of this.poradi[sg].filter((r) => r.skup === "roh" && r.typ === u.typ)) {
          r.zpet.body[0][0] = tPush;
          r.zpet.body[1][0] = tPush + (r.w.sFin - r.sRoh) / V_TLAK;
        }
      }
      // lidé vůz couvnou a natočí, i když koně ještě přicházejí (stojí 5 m před ním); zapřáhnou, až koně stojí
      const pripraven = Math.max(u.kone.konec + T_OTOC_K, Math.max(this.tMezera, u.zpet ? u.zpet.body?.[u.zpet.body.length - 1][0] ?? 0 : 0) + tMan(u)) + T_VYPREZ + 1;
      // (houfnice okřídlí přejíždí za zadkem řadu krajních vozů – jede v jejich proudu, ostatní houfnice vně něj)
      const rada = (u.houf && u.skup === "zadek" ? "krajni" : u.typ) + (u.pas > 0 ? "+" : "-"), predJ = naRade.get(rada) ?? -Infinity;
      // soused v řadě: v bocích, zadku placu a čele couvne a natočí se, až je předchozí natočený (natočené vozy jsou od
      // sebe přes 2 m, v čele couvnou z řady stranou); v okřídlí, až je předchozí 7 m pryč; za houfnicí v mezeře, až je
      // houfnice venku
      const rH = (u.houf ? "h" : u.w.q.jm) + (u.ven ? "ven" : u.skup), pred = vRade.get(rH);
      let tRada = -Infinity;
      if (pred) tRada = ["bok", "drzena", "celo"].includes(u.skup) && !u.houf ? pred.tRot[1] + tMan(u) + T_VYPREZ : pred.tGo + 6 + tMan(u) + T_VYPREZ;
      const h = this.houfZa.get(u);
      if (h?.tGo !== undefined) tRada = Math.max(tRada, h.tGo + (u.skup === "celo" ? 10 : 3.5) / V_JIZDA + tMan(u) + T_VYPREZ);
      const vPruhu = u.skup !== "zadek";                   // okřídlí nejede mezerou
      // v řadě sestavy po R – měřeno na cestě (okřídlí za rohem na ni najíždí dál od hradby než ostatní)
      let tGo = Math.max(tMin, pripraven, tRada, vPruhu ? tMil[u.pruh] + K_PRUJEZD / V_JIZDA - u.sM / V_JIZDA : -Infinity, predJ + R / V_JIZDA - (u.L - u.xJ + xJ) / V_JIZDA);
      if (u.skup === "celo") tGo = Math.max(tGo, u.houf ? S.tBoky + 20 / V_JIZDA : S.tOstatni);   // houfnice až za boky
      u.tGo = tGo;
      u.tRot = [tGo - T_VYPREZ - tMan(u), tGo - T_VYPREZ];
      u.tJ = tGo + u.L / V_JIZDA;
      u.tSlot = u.tJ + Math.max(0, u.xSlot - u.xJ) / V_JIZDA;
      if (vPruhu) tMil[u.pruh] = tGo + u.sM / V_JIZDA;
      if (u.ven) tMil.K = Math.max(tMil.K, tGo + 35 / V_JIZDA);   // krajní pruh kříží za mezerou jeho cestu
      else if (u.skup === "zadek") tMil.P = Math.max(tMil.P, tGo + 45 / V_JIZDA);   // placní pruh kříží jeho cestu
      if (u.skup !== "celo") S.tOstatni = Math.max(S.tOstatni, tGo);
      if (u.skup === "bok" && u.typ === "krajni") S.tBoky = Math.max(S.tBoky, tGo);
      vRade.set(rH, u);
      naRade.set(rada, u.tJ - (u.xJ - xJ) / V_JIZDA);      // kdy by byl na začátku cesty (xJ)
      this.tSestava = Math.max(this.tSestava, u.tSlot);
    };
    for (const sg of [-1, 1]) {
      // (placní pruh kříží chodbu XRW 28 m před milníkem – až ji přejdou koně k zadním vozům)
      stav[sg] = { sg, tMil: { K: -Infinity, P: this.tXRW[sg] + 5 + (28 - K_PRUJEZD) / V_JIZDA }, vRade: new Map(), tOstatni: -Infinity, tBoky: -Infinity };
      for (const u of this.poradi[sg]) if (!u.prehod) planuj(u, stav[sg]);
    }
    // vozy čela, které vyjedou mezerou druhé strany (prehod): úplně nakonec, až ostatní vozy obou stran odjely od
    // hradby (sousedé v chodbě za čelem už necouvají ani se neotáčejí); chodbou za čelem přes střed do uličky druhé strany
    const tPosledni = Math.max(...this.jedn.filter((u) => !u.prehod && !u.zustane).map((u) => u.tGo));
    for (const sg of [-1, 1]) for (const u of this.poradi[sg]) if (u.prehod) planuj(u, stav[sg], tPosledni + 15 / V_JIZDA + tMan(u) + T_VYPREZ);
    this.tKone = Math.max(...this.jedn.map((u) => u.kone.konec));
    // lidé zůstávajících vozů: jak dlouho jdou k hostiteli (krokem, nejméně jako ostatní k vozu)
    this.tPresun = new Map();
    for (const [k, u] of this.hostOsoby || []) {
      const c = this.zastupce.get(k), s0 = this.snimek.get(k), T = this.cilLidi(u, c, u.F);
      this.tPresun.set(k, Math.max(T_LIDE, Math.hypot(T[0] - s0[0], T[1] - s0[1]) / V_PRESUN));
    }
  }
  // kde stojí člověk u vozu u (místně), když ho tlačí nebo čeká v hloučku za ním (role: tlak – jeho vlastní nebo
  // u přidaných k hostiteli zástupcův), vůz v poloze p
  cilLidi(u, role, p) {
    const zaVozem = (u.skup === "zadek" && !u.ven) || u.skup === "celo" || u.skup === "placCelo";
    const lxT = zaVozem ? -(3.3 + Math.abs(role.tlak.lz) - 1.9) : role.tlak.lx, lzT = zaVozem ? role.tlak.lx * 0.6 : u.w.brana ? -role.tlak.lz : role.tlak.lz;
    return svetVozu(zaVozem ? [p[0], p[1], u.th] : p, lxT, lzT);
  }

  // role v další sestavě (G2): strana hradby se obrátí (vozy levé uličky jdou do pravých řad), pořadí výjezdu = pořadí
  // v řadě; houfnice podle pořadí na místa předek, bok, zadek, v sestavě vedle krajního vozu, s nímž vyjela
  prirazeni(G2) {
    const p = new Map();
    for (const sg of [-1, 1]) {
      const str = sg < 0 ? "pravá" : "levá", n = { krajni: 0, placni: 0 };
      const houf = [];
      for (const [kde, cisla] of Object.entries(G2.HOUFNICE)) cisla.forEach((c, m) => houf.push({ kde, i: c, m }));
      houf.sort((a, b) => ({ predek: 0, bok: 1, zadek: 2 })[a.kde] - ({ predek: 0, bok: 1, zadek: 2 })[b.kde]);
      let h = 0, slot = -1;
      for (const u of this.poradi[sg]) {
        if (u.typ === "houfnice") {                        // v sestavě vedle krajního vozu, s nímž vyjela (proud vozů)
          const q = houf[h++];
          slot = Math.max(n.krajni, slot + 1);
          p.set(u.j, { houfnice: { rada: `krajní ${str}`, kde: q.kde, i: q.i, m: q.m, slot } });
        }
        else p.set(u.j, { rada: `${u.typ === "krajni" ? "krajní" : "prostřední"} ${str}`, i: n[u.typ]++ });
      }
    }
    return p;
  }
  // dráha výjezdu ve světě: s ≤ L místně (Draha), dál po cestě odtahu
  svetDrahy(u, s) {
    if (s <= u.L) { const [x, z, th] = u.draha.poz(s); return this.mapa1.svet(x, z, th); }
    return this.mapa2.svet(u.xJ + s - u.L, u.pas, 0, u.pas);
  }
  // poloha vozu (místně, dokud stojí v hradbě) nebo na dráze
  stavVozu(u, t) {
    if (t >= u.tGo) {
      const s = Math.min(V_JIZDA * (t - u.tGo), u.L + Math.max(0, u.xSlot - u.xJ));
      return { svet: this.svetDrahy(u, s), s, jede: t < u.tSlot };
    }
    let p = this.zpet(u, t) || u.F;
    if (t > u.tRot[0]) {                                   // couvnou a natočí
      const tc = u.couv / V_TLAK, b = Math.min(u.couv, V_TLAK * (t - u.tRot[0]));   // napřed couvnou, pak natočí
      p = [p[0] - b, p[1], otoc(p[2], u.th, (t - u.tRot[0] - tc) / T_ROT)];
    }
    return { mistne: p, jede: false };
  }
  // vůz zadku placu / levého okřídlí, jak ho lidé tlačí zpátky (místně), jinak null
  zpet(u, t) {
    const z = u.zpet;
    if (!z) return null;
    if (z.posun) { const e = Math.min(1, Math.max(0, (t - z.t0) / (z.t1 - z.t0))); return [u.F[0] + z.posun[0] * e, u.F[1] + z.posun[1] * e, u.F[2]]; }
    const b = z.body;
    let sv = b[b.length - 1][1];
    if (t === Infinity) sv = b[b.length - 1][1];
    else if (t <= b[0][0]) sv = b[0][1];
    else for (let i = 1; i < b.length; i++) if (t < b[i][0]) { sv = b[i - 1][1] + ((b[i][1] - b[i - 1][1]) * (t - b[i - 1][0])) / (b[i][0] - b[i - 1][0]); break; }
    return this.Z.pozVozu(u.w, sv);
  }
  // je zápřah zapřažený / vůz stojí (test)
  stav(u, t) { return { zaprazeny: t >= u.tGo - T_VYPREZ, hotovy: !(t >= u.tRot[0] && t < u.tSlot) }; }

  // polohy všech kusů hradby v čase t (do odtahu); pos(k, x, z, rot) – svět; jenZustale: jen vozy, spřežení a vozky
  // zůstávajících vozů (vrch.js – po odtahu stojí dál)
  krok(t, pos, jenZustale = false) {
    const m1 = this.mapa1, t0 = this.t0;
    for (const u of this.jedn) {
      if (jenZustale && !u.zustane) continue;
      const st = this.stavVozu(u, t), v = u.houf ? u.kusy.houfnice : u.kusy.vuz;
      let W;                                               // poloha vozu ve světě [x, z, směr jízdy]
      if (st.svet) W = st.svet; else W = m1.svet(st.mistne[0], st.mistne[1], st.mistne[2]);
      pos(v, W[0], W[1], u.houf ? W[2] + Math.PI : W[2]);
      // koně: stojí na placu, jdou k vozu, čekají, zapřažení táhnou
      let B;
      if (t >= u.tGo) {
        const s = st.s + TELO;
        B = this.svetDrahy(u, s);
      } else {
        const [bx, bz, h] = t >= u.kone.k[0].t ? u.kone.poloha(t) : [u.kone.k[0].x, u.kone.k[0].z, u.kone.k[0].h];
        B = m1.svet(bx, bz, h);
      }
      const kx = B[0] - TELO * Math.cos(B[2]), kz = B[1] + TELO * Math.sin(B[2]);
      pos(u.kusy.tym, kx, kz, B[2]);
      pos(u.kusy.vozka, kx, kz, B[2]);
      u.W = W; u.B = B;
    }
    if (jenZustale) return;
    // vozy v mřížce 6 m (lidé se jim vyhnou)
    const mriz = new Map();
    for (const u of this.jedn) {
      if (u.houf || !u.W) continue;
      const kl = klicMV(Math.floor(u.W[0] / 6), Math.floor(u.W[1] / 6));
      if (!mriz.has(kl)) mriz.set(kl, []);
      mriz.get(kl).push([u.W, (u.kusy.vuz.typ === "vuz_delovy" ? 2.4 : 2.05) + 0.2]);
    }
    // lidé: na začátku stojí (střelci slezou), pak u vozu (tlačí), od rozjezdu jdou u vozu jako na pochodu
    for (const k of this.st1.kusy) {
      if (k.lide === undefined || k.padl) continue;
      // (lidé zůstávajícího vozu jdou k hostiteli a jsou u něj jako jeho lidé – role zástupce)
      const h = this.hostOsoby?.get(k), u = h || this.podleVozu.get(k.lide), s0 = this.snimek.get(k), c = this.zastupce.get(k), role = h ? c : k;
      const A = m1.svet(s0[0], s0[1], s0[2]);
      let x = A[0], z = A[1], rot = A[2], nad = s0[3];
      const e1 = plynule((t - t0 - 1) / (h ? this.tPresun.get(k) : T_LIDE));
      // u branního vozu na straně, kde už sousední vůz odjel; u okřídlí, čela a čela placu (vyjíždějí zadem) v hloučku
      // za vozem vzhledem ke směru výjezdu – vedle stojí sousední vozy a jejich zápřahy
      // (vozy okřídlí za rohem – u.ven – lidé napřed odtlačí po jejich dráze, stojí u nich jako při zavírání: za vozem
      // ve směru výjezdu stojí sousední vůz okřídlí)
      const zaVozem = (u.skup === "zadek" && !u.ven) || u.skup === "celo" || u.skup === "placCelo";
      const lxT = zaVozem ? -(3.3 + Math.abs(role.tlak.lz) - 1.9) : role.tlak.lx, lzT = zaVozem ? role.tlak.lx * 0.6 : u.w.brana ? -role.tlak.lz : role.tlak.lz;
      if (e1 > 0) {                                        // k vozu (tlak), střelci napřed slezou; s vozem jdou dál tak
        let T;
        if (t > u.tGo) { const W = u.W, [tx, tz] = svetVozu(W, lxT, lzT); T = [tx, tz, W[2]]; }
        else {
          const st = this.stavVozu(u, t), p0 = st.mistne || u.P, p = zaVozem ? [p0[0], p0[1], u.th] : p0;
          const [tx, tz] = svetVozu(p, lxT, lzT); T = m1.svet(tx, tz, p[2]);
        }
        x += (T[0] - x) * e1; z += (T[1] - z) * e1; if (e1 > 0.5) rot = T[2];
        nad *= 1 - plynule((t - t0) / 1.5);
      }
      // jakmile je vůz od sousedů (ujel 15 m), jdou u něj jako na pochodu (vazba zástupce)
      const ujel = t > u.tGo ? V_JIZDA * (t - u.tGo) : 0;
      if (ujel > 15) {
        const e = plynule((ujel - 15) / 4), sv = Math.min(ujel, u.L + Math.max(0, u.xSlot - u.xJ));
        const q = this.svetDrahy(u, sv + c.vazba.lx), n = [Math.sin(q[2]), Math.cos(q[2])];
        const wx = q[0] + c.vazba.lz * n[0], wz = q[1] + c.vazba.lz * n[1];
        x += (wx - x) * e; z += (wz - z) * e; if (e > 0.5) rot = q[2] + c.vazba.lrot;
        if (e < 1) {                                       // (2026-12-19) ze skupiny za vozem na místo vedle a před ním kolem boku vozu, ne skrz něj
          const W = u.W, cw = Math.cos(W[2]), sw = Math.sin(W[2]), du = (x - W[0]) * cw - (z - W[1]) * sw, dv = (x - W[0]) * sw + (z - W[1]) * cw;
          if (Math.abs(du) < 3 && Math.abs(dv) < 1.8) {
            const o = (Math.sign((wx - W[0]) * sw + (wz - W[1]) * cw || dv) || 1) * 1.8 - dv;
            x += o * sw; z += o * cw;
          }
        }
      }
      [x, z] = mimoVozy(...uhni(x, z, u.B), mriz);
      pos(k, x, z, rot, nad);
    }
  }
}

// --- Tah: pochodová sestava (zástupci st2 na cestě mapa2) od času tR táhne v kroku; hlavy řad zastaví v xStop, ostatní
// se za nimi dotáhnou na R_STOJ. Koně zapřažení, lidé jdou u vozů (vazba). Píše rovnou do skutečných kusů (st2.puvod).
const R_STOJ = 12;
export class Tah {
  constructor(st2, mapa2, tR, xStop) {
    Object.assign(this, { st2, mapa2, tR, xStop });
    this.rady = [];
    for (const q of st2.rady) this.rady.push(st2.jednotky.filter((j) => j.druh === "vuz" && j.rada === q.jm).sort((a, b) => a.i - b.i));
    for (const sg of [-1, 1]) this.rady.push(st2.jednotky.filter((j) => j.druh === "houfnice" && Math.sign(j.kusy.houfnice.z) === sg).sort((a, b) => b.kusy.houfnice.x - a.kusy.houfnice.x));
    this.puvod = st2.puvod;
    this.lide = new Map();                                 // index jednotky → zástupci lidí
    for (const c of st2.kusy) if (c.lide !== undefined) { if (!this.lide.has(c.lide)) this.lide.set(c.lide, []); this.lide.get(c.lide).push(c); }
  }
  // dráha (místní x) jednotek řady v čase t: volně v kroku, hlava zastaví v xStop, ostatní za předním po R_STOJ
  polohy(rada, t) {
    const out = [];
    let pred = Infinity;
    for (const j of rada) {
      const x0 = (j.kusy.vuz || j.kusy.houfnice).x, stop = Math.min(this.xStop, pred - R_STOJ);
      const s = Math.min(x0 + V_JIZDA * Math.max(0, t - this.tR), Math.max(stop, x0));
      out.push(s);
      pred = s;
    }
    return out;
  }
  stoji(j, t) {
    const rada = this.rady.find((r) => r.includes(j)), s = this.polohy(rada, t)[rada.indexOf(j)], x0 = (j.kusy.vuz || j.kusy.houfnice).x;
    return t < this.tR || s < x0 + V_JIZDA * (t - this.tR) - 1e-6;
  }
  krok(t, pos) {
    const m = this.mapa2, P = (c) => this.puvod.get(c);
    for (const rada of this.rady) {
      const sx = this.polohy(rada, t);
      rada.forEach((j, n) => {
        const s = sx[n], ku = j.kusy, v = ku.vuz || ku.houfnice, pas = v.pas, z = v.z;
        const W = m.svet(s, z, 0, pas), B = m.svet(s + TELO, z, 0, pas);
        if (ku.vuz) pos(P(ku.vuz), W[0], W[1], W[2]); else pos(P(ku.houfnice), W[0], W[1], W[2] + Math.PI);
        const kx = B[0] - TELO * Math.cos(B[2]), kz = B[1] + TELO * Math.sin(B[2]);
        pos(P(ku.tym), kx, kz, B[2]); pos(P(ku.vozka), kx, kz, B[2]);
        for (const c of this.lide.get(this.st2.jednotky.indexOf(j)) || []) {
          const k = P(c);
          if (k.padl) continue;
          const q = m.svet(s + c.vazba.lx, z + c.vazba.lz, c.vazba.lrot, pas), [x, zz] = uhni(q[0], q[1], B);
          pos(k, x, zz, q[2]);
        }
      });
    }
  }
}
