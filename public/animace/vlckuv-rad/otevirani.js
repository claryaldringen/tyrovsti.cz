// Otevření vozové hradby a odtah kolem vrchu (Položení u vrchu, vrch.js). Martin 2026-12-16 – schválený návrh, jen
// pohyby, které už schválil (lidé vozy tlačí a natáčejí, zápřah je táhne):
// 1. lidé vytlačí zadek placu zpátky za roh (obráceně než při zavírání), koně vyjdou otevřeným zadkem placu a jdou
//    ke svým vozům;
// 2. lidé narovnají poslední vůz zadku a jedno zadní okřídlí (levé) odtlačí 10 m zpátky po jeho dráze – uprostřed
//    zadku vznikne mezera;
// 3. boky po jednom od zadku: lidé vůz couvnou o metr a natočí do uličky, zápřah ho v uličce otočí a vůz vyjede
//    mezerou v zadku (vozy levé uličky levou půlkou mezery, pravé pravou);
// 4. vozy v obloucích předních rohů lidé odtlačí po oblouku zpátky do boku (obráceně než při zavírání) a vyjedou jako
//    boky; pak čelo placu, zadní okřídlí (rohové vozy napřed narovnají a odtlačí za roh) a nakonec čelo hradby (lidé
//    je couvnou z řady a otočí, zápřah je vytáhne zadem) – řady se obrátí.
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
// sPlne se roztáhnou na plnou šíři hradby; lidé, koně a vozy kolem řady stojí od ní jako jinde (nestahují se).
export class MapaCesty {
  constructor(body, polomery, { xKonec, kMin = 0.5, sPlne = Infinity, prechod = 60 }, vyska, spad) {
    this.c = new Cesta(body, polomery);
    Object.assign(this, { L: this.c.delka, xKonec, kMin, sPlne, prechod, vyska, spad });
  }
  s(x) { return x - this.xKonec + this.L; }
  k(s) { return this.kMin + (1 - this.kMin) * plynule((s - this.sPlne + this.prechod) / this.prechod); }
  dk(s) { const u = (s - this.sPlne + this.prechod) / this.prechod; return u <= 0 || u >= 1 ? 0 : ((1 - this.kMin) * 6 * u * (1 - u)) / this.prechod; }
  svet(x, z, rot = 0, pas = z) {
    const s = this.s(x), [cx, cz, tx, tz] = this.c.poz(s), th = Math.atan2(-tz, tx), zz = this.k(s) * pas + (z - pas);
    return [cx - zz * tz, cz + zz * tx, rot + th - Math.atan(pas * this.dk(s))];
  }
  poloz(k) { polozNaTeren(k, this.vyska, this.spad); }
}

const R_DRAHA = 7;                                         // m – poloměr zatáčky vozu se spřežením na výjezdu
const T_ROT = 4, COUV = 1;                                 // s – lidé vůz natočí; m – couvnou
const T_OTOC_K = 8;                                        // s – koně se otočí (pomalu, ať nekmitnou)
const tMan = (u) => u.couv / V_TLAK + T_ROT;               // s – couvnutí a natočení
const MEZERA = 10;                                         // m – o kolik odtlačí levé zadní okřídlí
const K_PRUJEZD = 11;                                      // m – vozy za sebou v mezeře v zadku
const ODSTUP_J = 25;                                       // m – kde za mezerou vozy přejdou na cestu odtahu
const smer = (th) => [Math.cos(th), -Math.sin(th)];
// člověk u spřežení (střed koní B = [x, z, natočení], svět) krokem popojde stranou, ať ho koně nepřejdou (jako v hradba.js)
function uhni(x, z, B) {
  const c = Math.cos(B[2]), sn = Math.sin(B[2]), du = (x - B[0]) * c - (z - B[1]) * sn, dv = (x - B[0]) * sn + (z - B[1]) * c;
  const kam = UHNI.b * plynule((UHNI.a + UHNI.nabeh - Math.abs(du)) / UHNI.nabeh);
  if (Math.abs(dv) < kam) { const o = (dv < 0 ? -kam : kam) - dv; x += o * sn; z += o * c; }
  return [x, z];
}

// Otevření hradby Z (Zavirani, zavřená v čase tZ) od času scény t0 do pochodové sestavy zástupců st2 na cestě mapa2.
// nasledne: jednotka st1 → { rada2, i2 } (krajní/prostřední) nebo { houfnice } – kam do sestavy (vrch.js podle poradi).
export class Otevirani {
  constructor(Z, st1, mapa1, t0, tZ) {
    Object.assign(this, { Z, st1, mapa1, t0, G: Z.G });
    const { W2, ZM, XZ, XZP, XRP, SW, XRW, ZL } = Z.G;
    const XC = XRW + 3, XA = (XR + XRP) / 2;               // chodba výjezdu za lidmi u zadku; chodba za čelem
    this.XC = XC;
    // stav zavřené hradby (místní souřadnice) – z něj se otevírá
    Z.krok(tZ);
    this.snimek = new Map();
    for (const k of st1.kusy) this.snimek.set(k, [k.mx, k.mz, k.mrot, k.py - (Z.mapa ? Z.mapa.vyska(k.px, k.pz) : 0)]);
    // jednotky: vozy a houfnice, skupina (jak a kdy vyjedou) a strana (−1 levá, +1 pravá)
    const jedn = [];
    for (const w of Z.vozy) {
      if (!w) continue;
      const j = st1.jednotky[w.n], K = w.krajni ? Z.G.KRUH.krajni : Z.G.KRUH.prostredni;
      let skup;
      if (w.drzena) skup = "drzena";
      else if (!w.predni) skup = "zadek";
      else if (w.sFin >= 0 && w.sFin < (Math.PI / 2) * OBLOUK) skup = "roh";   // v oblouku rohu předku (hradby i placu)
      else if (w.sFin >= 0) skup = w.krajni ? "celo" : "placCelo";
      else skup = "bok";
      jedn.push({ j, w, houf: false, kusy: j.kusy, sg: w.sg, skup, typ: w.krajni ? "krajni" : "placni", K });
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
    this.poradi = { [-1]: [], [1]: [] };
    for (const sg of [-1, 1]) {
      const mez = (u) => u.sg === sg;
      const pod = (skup) => jedn.filter((u) => mez(u) && u.skup === skup);
      const xs = (u) => u.F[0];
      this.poradi[sg] = [
        ...pod("drzena").sort((a, b) => xs(a) - xs(b)),
        ...pod("bok").sort((a, b) => xs(a) - xs(b)),
        ...pod("roh").sort((a, b) => a.w.sFin - b.w.sFin),   // rohy po odtlačení do boku: od zadku
        ...pod("placCelo").sort((a, b) => Math.abs(a.F[1]) - Math.abs(b.F[1])),   // od středu – rohové mají volno
        ...pod("zadek").sort((a, b) => (b.houf ? b.w.b.i - 0.5 : b.w.i) - (a.houf ? a.w.b.i - 0.5 : a.w.i)),   // od rohu
        ...pod("celo").sort((a, b) => Math.abs(a.F[1]) - Math.abs(b.F[1])),
      ];
    }
    Object.assign(this, { W2, ZM, XZ, XZP, XRP, SW, XRW, ZL, XA });
  }

  // druhá část: sestava (zástupci st2 na mapa2, xJ – místní x cesty, kde vozy přejdou na cestu) a časy
  naplanuj(st2, mapa2, xJ) {
    const { Z, W2, ZM, XZ, XZP, XRP, SW, XRW, ZL, XC, XA } = this, t0 = this.t0;
    Object.assign(this, { st2, mapa2, xJ });
    const zast = new Map(st2.jednotky.map((j2) => [j2.puvodni, j2]));
    this.zastupce = new Map();                             // skutečný kus → zástupce
    for (const [c, k] of st2.puvod) this.zastupce.set(k, c);
    // lidé: tlačí, pak nastoupí k vozům; střelci slezou
    const T_LIDI = t0 + 4;                                 // lidé u vozů (tlak)
    // 1. zadek placu za roh, levé zadní okřídlí 10 m zpátky (narovnají poslední vůz)
    const tZadek0 = T_LIDI + T_LIDE;
    // zadek placu rovnou zpátky za roh; levé zadní okřídlí: napřed narovnají rohové vozy (obráceně než při zavírání),
    // pak celé najednou o MEZERA zpátky po dráze (i s houfnicí v jeho mezeře)
    let tZadek1 = tZadek0;
    const kridlo = this.jedn.filter((u) => u.skup === "zadek" && u.sg < 0);
    // (zadek placu přesně obráceně než při zavírání: tam ho zatlačili najednou, tady všechny vozy dojedou za roh najednou)
    const drz = this.jedn.filter((u) => u.skup === "drzena"), tDrz = tZadek0 + Math.max(...drz.map((u) => Math.abs(u.w.sFin - u.w.sCek) / V_TLAK));
    for (const u of drz) {
      u.zpet = { body: [[tDrz - Math.abs(u.w.sFin - u.w.sCek) / V_TLAK, u.w.sFin], [tDrz, u.w.sCek]] };
      tZadek1 = Math.max(tZadek1, tDrz);
    }
    // cíle: o MEZERA zpátky; kdo by skončil v oblouku rohu (tam by se vozy v sobě zalomily), jde až za oblouk na bok
    // v rozestupech; tlačí se postupně od rohu, ať oblouk vždy projíždí jen jeden vůz
    const A = (Math.PI / 2) * OBLOUK;
    const zaRoh = (uu, posun) => {                         // vozy od středu k rohu → cíle s (v oblouku žádný)
      let pred = Infinity;
      for (const u of uu) {
        const Rv = u.w.R, base = u.w.natoc ? u.w.natoc[0].s0 : u.w.sFin;
        let c = base - posun;
        if (c < A + Rv / 2 + 0.3 || u.w.natoc) c = Math.min(c, -Rv / 2 - 0.6, pred - Rv - 0.6);
        u.sBase = base; u.sCil = c; pred = c;
      }
    };
    const vozyKridla = kridlo.filter((u) => !u.houf).sort((a, b) => a.w.i - b.w.i);
    zaRoh(vozyKridla, MEZERA);
    let tP = tZadek0;
    for (const u of [...vozyKridla].reverse()) {           // od rohu: narovnat a odtlačit
      const t1 = tP + (u.w.sFin - u.sBase) / V_TLAK, t2 = t1 + (u.sBase - u.sCil) / V_TLAK;
      u.zpet = { body: [[tP, u.w.sFin], [t1, u.sBase], [t2, u.sCil]] };
      tP = tP + Math.min(t2 - tP, (u.w.sFin - u.sBase + 7) / V_TLAK);   // další začne, až je tenhle ze sousedství
    }
    const tOdtlaceno = Math.max(...vozyKridla.map((u) => u.zpet.body[2][0]));
    for (const u of kridlo.filter((u) => u.houf)) {       // houfnice v mezeře okřídlí jede s vozem za mezerou
      const b = vozyKridla.find((v) => v.w === u.w.b).zpet.body;
      u.zpet = { posun: [0, -MEZERA], t0: b[1][0], t1: b[2][0] };
    }
    // pravé okřídlí: rohové vozy (v oblouku, poslední) narovnají a odtlačí za roh na bok, až na ně přijde řada (plán)
    const pravyRoh = this.jedn.filter((u) => u.skup === "zadek" && u.sg > 0 && !u.houf).sort((a, b) => a.w.i - b.w.i);
    zaRoh(pravyRoh, 0);
    for (const u of pravyRoh) if (u.sCil < u.sBase - 1e-6 || u.w.natoc) u.zpet = { body: [[Infinity, u.w.sFin], [Infinity, u.sBase], [Infinity, u.sCil]] };
    tZadek1 = Math.max(tZadek1, tOdtlaceno);
    this.tMezera = tZadek1;
    // poloha po vytlačení zadku placu / odtlačení okřídlí (místně)
    // rohy předku: lidé je odtlačí po oblouku zpátky do boku (obráceně než při zavírání), až boky odjedou
    for (const sg of [-1, 1]) for (const typ of ["krajni", "placni"]) {
      const rohy = this.jedn.filter((u) => u.skup === "roh" && u.sg === sg && u.typ === typ).sort((a, b) => b.w.sFin - a.w.sFin);
      rohy.forEach((u, k) => { u.sRoh = -2.5 - k * (u.w.R + 0.6); u.zpet = { body: [[Infinity, u.w.sFin], [Infinity, u.sRoh]] }; });
    }
    for (const u of this.jedn) u.P0 = this.zpet(u, Infinity) || u.F;
    // 2. směr výjezdu, couvnutí a dráha (místně) ke vstupu na cestu J
    for (const u of this.jedn) {
      const sg = u.sg, j2 = zast.get(u.j), pas = j2.kusy.vuz ? j2.kusy.vuz.pas : j2.kusy.houfnice.pas;
      u.j2 = j2;
      u.zl = -mapa2.k(mapa2.s(xJ)) * pas;                  // řada sestavy v místních souřadnicích hradby (za mezerou)
      const zf = sg < 0 ? -MEZERA + 2.8 : -2.8;            // půlka mezery
      const [x0, z0, th0] = u.P0;
      let th, couv = 0, body;
      const konec = [[XZ - 14, zf], [XZ - 30, u.zl], [XZ - ODSTUP_J - 12, u.zl]];
      const xa = Math.min(x0 - 8, XZ - 14), xKonec = Math.min(XZ - ODSTUP_J - 12, xa - 23);   // zadek, čelo: zadem ven
      const pres = (x, z) => (x > XC + 16 ? [[x, sg * SW], [XC, sg * SW], [XC, zf], ...konec] : [[x, zf], ...konec]);   // u chodby rovnou
      if (u.skup === "bok" || u.skup === "roh") {
        if (u.houf) { th = th0; body = [[x0, z0], ...pres(x0, z0)]; }
        else {
          const posledni = u.typ === "krajni" && u.w.i === u.K.predni - 1;
          couv = posledni || u.w.brana ? 0 : COUV;           // branní vůz necouvá – zápřah stojí v mezeře
          th = (u.typ === "krajni" ? sg : -sg) * (Math.PI / 2);
          body = [[x0 - couv, z0], ...pres(x0 - couv, z0)];
        }
      } else if (u.skup === "drzena") {
        th = sg * (Math.PI / 2);
        body = [[x0, z0], [x0, zf], ...konec];
      } else if (u.skup === "placCelo") {                  // čelo placu: couvnout z řady, otočit zadem, zápřah ho vytáhne přes plac
        th = Math.PI; couv = 3.5;
        body = [[x0 - couv, z0], [x0 - 16, z0], [XZP - 4, z0 * 0.5], [XZ + 18, zf], ...konec];
      } else if (u.skup === "celo") {                      // čelo: otočit zadem, zápřah ho vytáhne přes vnitřek hradby
        th = u.houf ? th0 : Math.PI;                       // houfnici z mezery táhnou rovně
        couv = u.houf ? 0 : 3.5;                           // vůz napřed couvne z řady (ať se při otáčení nedotkne souseda)
        body = [[x0 - couv, z0], [x0 - 16, z0], [XZ + 6, z0 * 0.5], [XZ - 16, u.zl], [XZ - ODSTUP_J - 12, u.zl]];
      } else if (x0 < XZ - 4) {                            // zadek za rohem na boku: natočit dovnitř, zápřah ho otočí ven
        th = sg * (Math.PI / 2);
        body = [[x0, z0], [x0, u.zl + sg * 12], [x0 - 12, u.zl], [Math.min(xKonec, x0 - 40), u.zl]];
      } else {                                             // zadek: otočit zadem a ven (houfnici napřed vystrčí z mezery)
        th = Math.PI;
        if (u.houf) couv = 6;
        const xb = x0 - couv;
        body = [[xb, z0], [Math.min(xa, xb - 8), z0], [Math.min(xa, xb - 8) - 16, u.zl], [Math.min(xKonec, xb - 47), u.zl]];
      }
      u.th = th; u.couv = couv;
      u.P = [x0 - couv, z0, th];
      u.draha = new Draha(body, R_DRAHA);
      u.L = u.draha.delka;                                 // konec dráhy: tady vůz přejde na cestu odtahu
      const xE = body[body.length - 1][0];
      u.xJ = xJ + (XZ - ODSTUP_J - 12 - xE);               // místní x cesty odtahu na konci dráhy (rovný začátek cesty)
      u.H = (() => { const [hx, hz] = svetVozu(u.P, TELO, 0); return [hx, hz, th]; })();   // kde čeká zápřah (střed koní)
      // místo v sestavě
      const v2 = j2.kusy.vuz || j2.kusy.houfnice;
      u.xSlot = v2.x; u.pas = pas;
      u.sM = 0;                                            // milník: projel za zadek hradby
      while (u.sM < u.L && u.draha.poz(u.sM)[0] > XZ - 14) u.sM += 0.5;
    }
    // místo zápřahu zabrané vozem, který vyjíždí dřív (rohy čela, okřídlí): koně počkají opodál, až odjede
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
      if (u.skup === "roh") u.cekaNa = this.poradi[sg].slice(0, n).filter((b) => b.skup === "bok");   // ulička volná
      if (u.cekaNa.length) {
        const d = smer(u.th);
        // okřídlí: čekají za zadkem u boku, mimo cesty vyjíždějících vozů (ty se za mezerou sbíhají k řadám sestavy)
        u.Wp = u.skup === "zadek" ? [XZ - 20, sg * (W2 - 5)] : u.skup === "roh" ? [XA, u.H[1] * 0.6]
          : u.skup === "bok" ? [u.H[0], sg * SW] : [u.H[0] - 10, u.H[1] * 0.8];   // bok: počkají v uličce
      }
    });
    // 3. koně: z místa na placu zadkem placu chodbou (XRW) do uličky (dva proudy) a k vozu; napřed nejdál
    const tKone0 = this.tMezera + 2;
    for (const sg of [-1, 1]) {
      const kone = [...this.poradi[sg]].reverse();
      let volno = tKone0, n = 0;
      for (const u of kone) {
        const tm = u.kusy.tym, s0 = this.snimek.get(tm), dirS = smer(s0[2]);
        const misto = [s0[0] + TELO * dirS[0], s0[1] + TELO * dirS[1], s0[2]];
        const tr = new Trasa(0, misto[0], misto[1], misto[2]);
        tr.tOtoc = T_OTOC_K;
        const z1 = sg * Math.min(Math.max(Math.abs(misto[1]), ZL[0]), ZL[1]), pruh = sg * (SW + (n++ % 2 ? 2 : -2));
        const C = u.Wp || u.H;                           // kam jdou napřed (čekají opodál, je-li místo zabrané)
        if (u.skup === "placCelo") tr.jdi(C[0], C[1]);
        else {
          tr.jdi(misto[0], z1).jdi(XZP + 4, z1).jdi(XZP - 8, z1);   // napřed od kraje placu (u brány stojí lidé)
          if (u.skup === "drzena") tr.jdi(C[0], sg * Math.min(Math.abs(C[1]) - 6, ZL[1])).jdi(C[0], C[1]);
          else if (u.skup === "zadek") tr.jdi(XRW, z1).jdi(XRW, -MEZERA / 2).jdi(XZ - 5, -MEZERA / 2).jdi(XZ - 5, C[1]).jdi(C[0], C[1]);   // mezerou ven a za zadkem k vozu
          else if (u.skup === "bok") tr.jdi(XRW, z1).jdi(XRW, pruh).jdi(C[0], pruh).jdi(C[0], C[1]);
          else tr.jdi(XRW, z1).jdi(XRW, pruh).jdi(XRP + 6, pruh).jdi(XA, sg * (SW - 4)).jdi(XA, C[1]).jdi(C[0], C[1]);
        }
        // časy: vyjde, až je volno u zadku placu (rozestup 3,5 s)
        const t = Math.max(tKone0, volno);
        tr.k.forEach((p) => { p.t += t; });
        volno = t + 2.5;
        tr.hotovo(u.H[2]);
        u.kone = tr;
      }
    }
    // 4. výjezdy: po stranách v pořadí, jeden za druhým (milník za zadkem po K_PRUJEZD), v řadě sestavy po R
    this.tSestava = 0;
    const naRade = new Map();
    const tVnitrek = {};                                   // čelo placu a čelo jedou vnitřkem – obě strany po sobě
    for (const sg of [-1, 1]) {
      let tMil = 0, tPred = 0, tMilMax = 0;
      const vRade = new Map();                             // kdy vyjel předchozí vůz téže řady hradby
      let skupPred = null;
      for (const u of this.poradi[sg]) {
        if (u.cekaNa.length) {                             // místo zápřahu se uvolní, až zabírající vůz odjede
          // (rohy placu jdou k vozu uličkou – až ji poslední vůz boku opustí)
          const uli = u.skup === "roh" && u.typ === "placni";
          const tVolno = Math.max(...u.cekaNa.map((b) => b.tGo + (uli ? b.sM : u.skup === "zadek" ? 30 : 14) / V_JIZDA));
          u.kone.cekej(tVolno);
          // rohy: z chodby za čelem zpátky do uličky a uličkou k vozu (čelo placu ještě stojí)
          if (uli) u.kone.jdi(XA, sg * (SW - 4)).jdi(XRP + 6, sg * SW).jdi(u.H[0], sg * SW);
          u.kone.jdi(u.H[0], u.H[1]).hotovo(u.H[2]);
        }
        if (u.skup === "zadek" && u.zpet?.body?.[0][0] === Infinity) {   // pravé okřídlí: narovnají a odtlačí za roh
          let tP = Math.max(this.tMezera, tMilMax);
          for (const r of this.poradi[sg].filter((r) => r.skup === "zadek" && r.zpet?.body?.[0][0] === Infinity)) {
            const b = r.zpet.body;
            b[0][0] = tP; b[1][0] = tP + (b[0][1] - b[1][1]) / V_TLAK; b[2][0] = b[1][0] + (b[1][1] - b[2][1]) / V_TLAK;
            tP = b[1][0] + 7 / V_TLAK;
          }
        }
        if (u.skup === "roh" && u.zpet.body[0][0] === Infinity) {   // rohy řady odtlačí, až boky té řady odjedou
          const boky = this.poradi[sg].filter((b) => b.skup === "bok" && !b.houf && b.typ === u.typ);
          const tPush = Math.max(this.tMezera, ...boky.map((b) => b.tGo + 12 / V_JIZDA));
          for (const r of this.poradi[sg].filter((r) => r.skup === "roh" && r.typ === u.typ)) {
            r.zpet.body[0][0] = tPush;
            r.zpet.body[1][0] = tPush + (r.w.sFin - r.sRoh) / V_TLAK;
          }
        }
        const pripraven = Math.max(u.kone.konec + T_OTOC_K, this.tMezera, u.zpet ? u.zpet.body?.[u.zpet.body.length - 1][0] ?? 0 : 0) + tMan(u) + T_VYPREZ + 1;
        const rada = u.typ + (u.pas > 0 ? "+" : "-"), predJ = naRade.get(rada) ?? -Infinity;
        // jeden za druhým; soused v řadě se pohne, až je předchozí 7 m pryč; přes vnitřek hradby (čelo placu, okřídlí,
        // čelo) až je předchozí za zadkem
        const rH = u.houf ? "h" : u.w.q.jm, predR = vRade.get(rH) ?? -Infinity;
        // nová skupina vnitřkem (čelo placu, okřídlí, čelo): projede za zadek až po všech předchozích
        const novaSk = u.skup !== skupPred && ["placCelo", "zadek", "celo"].includes(u.skup);
        skupPred = u.skup;
        const vnitrkem = u.skup === "placCelo" || u.skup === "celo";
        let tGo = Math.max(pripraven, tPred, predR + 6 + tMan(u) + T_VYPREZ, (novaSk ? tMilMax : tMil) + K_PRUJEZD / V_JIZDA - u.sM / V_JIZDA, predJ + R / V_JIZDA - u.L / V_JIZDA,
          vnitrkem ? (tVnitrek[u.skup] ?? -Infinity) + K_PRUJEZD / V_JIZDA : -Infinity);
        if (vnitrkem) tVnitrek[u.skup] = tGo;
        vRade.set(rH, tGo);
        tPred = tGo;
        u.tGo = tGo;
        u.tRot = [tGo - T_VYPREZ - tMan(u), tGo - T_VYPREZ];
        u.tJ = tGo + u.L / V_JIZDA;
        u.tSlot = u.tJ + Math.max(0, u.xSlot - u.xJ) / V_JIZDA;
        tMil = tGo + u.sM / V_JIZDA;
        tMilMax = Math.max(tMilMax, tMil);
        naRade.set(rada, u.tJ);
        this.tSestava = Math.max(this.tSestava, u.tSlot);
      }
    }
    this.tKone = Math.max(...this.jedn.map((u) => u.kone.konec));
  }

  // role v další sestavě (G2): strana hradby se obrátí (vozy levé uličky jdou do pravých řad), pořadí výjezdu = pořadí
  // v řadě; houfnice podle pořadí na místa předek, bok, zadek
  prirazeni(G2) {
    const p = new Map();
    for (const sg of [-1, 1]) {
      const str = sg < 0 ? "pravá" : "levá", n = { krajni: 0, placni: 0 };
      const houf = [];
      for (const [kde, cisla] of Object.entries(G2.HOUFNICE)) cisla.forEach((c, m) => houf.push({ kde, i: c, m }));
      houf.sort((a, b) => ({ predek: 0, bok: 1, zadek: 2 })[a.kde] - ({ predek: 0, bok: 1, zadek: 2 })[b.kde]);
      let h = 0;
      for (const u of this.poradi[sg]) {
        if (u.typ === "houfnice") { const q = houf[h++]; p.set(u.j, { houfnice: { rada: `krajní ${str}`, kde: q.kde, i: q.i, m: q.m } }); }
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

  // polohy všech kusů hradby v čase t (do odtahu); pos(k, x, z, rot) – svět
  krok(t, pos) {
    const m1 = this.mapa1, t0 = this.t0;
    for (const u of this.jedn) {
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
    // lidé: na začátku stojí (střelci slezou), pak u vozu (tlačí), od rozjezdu jdou u vozu jako na pochodu
    for (const k of this.st1.kusy) {
      if (k.lide === undefined || k.padl) continue;
      const u = this.podleVozu.get(k.lide), s0 = this.snimek.get(k), c = this.zastupce.get(k);
      const A = m1.svet(s0[0], s0[1], s0[2]);
      let x = A[0], z = A[1], rot = A[2], nad = s0[3];
      const e1 = plynule((t - t0 - 1) / T_LIDE);
      // u branního vozu na straně, kde už sousední vůz odjel; u okřídlí, čela a čela placu (vyjíždějí zadem) v hloučku
      // za vozem vzhledem ke směru výjezdu – vedle stojí sousední vozy a jejich zápřahy
      const zaVozem = u.skup === "zadek" || u.skup === "celo" || u.skup === "placCelo";
      const lxT = zaVozem ? -(3.3 + Math.abs(k.tlak.lz) - 1.9) : k.tlak.lx, lzT = zaVozem ? k.tlak.lx * 0.6 : u.w.brana ? -k.tlak.lz : k.tlak.lz;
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
      }
      [x, z] = uhni(x, z, u.B);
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
