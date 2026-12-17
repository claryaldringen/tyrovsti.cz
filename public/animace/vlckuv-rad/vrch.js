// „Jest-li že kde budete proti sobě lidí míti a vojska proti sobě lehnú“: krajní vozy nahoře na vrchu, vojsko při stráni
// dolů; nepřítel táhne zespodu – „vy budete moci k nim bíti, ale oni k vám nic“.
// Martin 2026-12-16 (schválený návrh „ve všem podle doporučení“): dvě celé vozové hradby jako ve Vozech k boji (hradba.js –
// stejné zavírání, jen z menších počtů a se širším placem). Naši 2 × 60 krajních a 2 × 40 placních vozů, nepřítel
// 2 × 75 a 2 × 50; houfnice v poměru k Vozům k boji (naši 4, nepřítel 6), u vozu 16–22 lidí, na krajním voze dva
// střelci; bez korouhví, desátníků, haufců a haufů – ta pasáž je nemá, lidé placních vozů zůstanou u svých vozů.
// Jediný kopec (45 m, σ 120 m) na ose z = 0. Naše čelo se zavře na vrcholu, zbytek leží za vrchem po stráni dolů;
// nepřítel vyrazí z asi kilometru na východě, až stojí naše čelo, a položí se čelem asi 100 m pod naším (ve 32 m).
// Dostřel houfnic podle převýšení D = 100·√(1 + 2Δh/100): shora asi 112 m, zdola 86 m – naše koule nepřítele
// dostřelí, jejich dopadnou do stráně pod naše čelo (obláček prachu). Padají jen lidé, koně v zápřahu ne.
// Pak nepřítel otevře hradbu a táhne kolem vrchu severem, my otevřeme a táhneme jihem (otevirani.js) a zavřeme se
// zrcadlově na východní stráni, čelo zase na vrcholu; nepřítel dojde na západě dole do dosahu a je znovu pod palbou.
// Čistý JS (bere ho i test overit_vrch.mjs v Node).

import { rng } from "../vlckuv-heerzug/vojsko.js";
import { geometrie, VOZY_K_BOJI, postavHradbu, postavZastupce, Zavirani, XR } from "./hradba.js";
import { Otevirani, MapaCesty, Tah, polozNaTeren } from "./otevirani.js";
import { KABAT_NEPRITELE } from "./jizda.js";
import { CESKY } from "./texty.js";

// --- vrch a terén ---------------------------------------------------------------------------------------------------
// jediný kopec na ose pochodu (z = 0, krajina tam je rovná); krajina ho dostane jen pro tuto situaci (krajina.js),
// volno: kolem vrchu bez keřů a kamenů (vozy tudy táhnou)
export const KOPEC = { x: 800, z: 0, h: 45, sigma: 120, volno: 650 };
const HX = KOPEC.x, S2 = KOPEC.sigma * KOPEC.sigma;
export const vyskaKopce = (x, z) => KOPEC.h * Math.exp(-((x - KOPEC.x) ** 2 + (z - KOPEC.z) ** 2) / (2 * S2));
// dostřel podle převýšení (Δh > 0 = střelec výš): na rovině zaklad (100 m houfnice)
export const dostrel = (dh, zaklad = 100) => zaklad * Math.sqrt(Math.max(0, 1 + (2 * dh) / zaklad));
export const D_NEPRITELE = 100;                            // m – čelo nepřítele pod naším čelem (ve výšce asi 32 m)
const HLAVA_NEPRITELE = 1000;                             // m – hlava nepřítele na začátku od vrcholu na východ

// --- hradby ---------------------------------------------------------------------------------------------------------
// plac přes polovinu šířky hradby (ZM = 0,55·W2), stádo hustší (4 m), lidé za krajními vozy ve 4 zástupech (ulička
// mezi krajní a prostřední řadou zůstane volná pro koně); plac posunutý k předku, ať za ním čekají vozy zadku placu
// a zbude chodba pro koně za lidmi u zadku hradby
const VRCH_HRADBA = {
  ...VOZY_K_BOJI, vrch: true, zmDelitel: 1 / 0.55, stadoMin: 4, zastupu: 4, rohTlak: undefined, tlakRoh: -0.5, klidOd: 10, drzet: -4, rozCeka: 4.6,
  // (ZL: koně podél boku placu dál než lidé branního vozu – ti stojí za ním až ve čtyřech řadách)
  kone: ({ W2, ZM, XZ, XRP }) => ({ SW: (W2 + ZM) / 2, XRW: XZ + 11.5, ZL: [5, ZM - 9.5], EA: [XRP + 4, ZM / 2] }),
};
// houfnice: číslo vozu hned za mezerou (od středu čela, od začátku boku, od středu zadku) – 2 vpředu, 1 + 1 v bocích,
// u nepřítele i 1 + 1 vzadu; brány placu v třetinách boků placu
export const NASI = { ...VRCH_HRADBA, krajni: 60, placni: 40, zadniK: 10, houfnice: { predek: [5], bok: [30], zadek: [] }, posunPlacu: 14, brany: [20] };
// (roh předku nepřítele vychází jako ve Vozech k boji – lidé vozů čela ve 3 zástupech jako tam)
export const NEPRITEL = { ...VRCH_HRADBA, krajni: 75, placni: 50, zadniK: 12, houfnice: { predek: [6], bok: [38], zadek: [6] }, posunPlacu: 8, brany: [20, 31],
  zastupuCela: 3 };

// --- místní souřadnice hradby → svět ----------------------------------------------------------------------------------
// hradba.js počítá v místních souřadnicích (pochod k +x, roh předku v x = XR); mapa: čelo (x = XR, z = 0) v bodě o,
// směr psi (0 = k +x, π = k −x), výška terénu a náklon vozů, spřežení a houfnic podle svahu
const plynule = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
function mapaHradby(o, psi, vyska, spad) {
  const c = Math.cos(psi), s = Math.sin(psi);
  return {
    o, psi, vyska,
    svet: (x, z, rot = 0) => [o[0] + (x - XR) * c + z * s, o[1] - (x - XR) * s + z * c, rot + psi],
    poloz(k) { polozNaTeren(k, vyska, spad); },
  };
}

function postavVrch({ rozvrh, sablonyVozu, jezdci, vyska }, seed = 1490) {
  const v = vyska || vyskaKopce;                          // v prohlížeči terén krajiny (s kopcem), v testu jen kopec
  const spad = (x, z) => {
    if (!vyska || Math.abs(z) < 125) { const h = vyskaKopce(x, z); return [(-h * (x - KOPEC.x)) / S2, (-h * (z - KOPEC.z)) / S2]; }
    const d = 1.5;
    return [(v(x + d, z) - v(x - d, z)) / (2 * d), (v(x, z + d) - v(x, z - d)) / (2 * d)];
  };
  const nasi = postavHradbu({ rozvrh, sablonyVozu, jezdci }, seed, geometrie(NASI));
  const nepr = postavHradbu({ rozvrh, sablonyVozu, jezdci }, seed + 7, geometrie(NEPRITEL));
  const mapaN = mapaHradby([HX, 0], 0, v, spad), mapaE = mapaHradby([HX + D_NEPRITELE, 0], Math.PI, v, spad);
  // nepřítel stojí na začátku s hlavou asi kilometr na východě (řady jen posunuté dozadu)
  const predstih = HLAVA_NEPRITELE - D_NEPRITELE - XR;
  const r = rng(seed + 77);
  for (const [st, mapa, nep] of [[nasi, mapaN, false], [nepr, mapaE, true]]) {
    for (const k of st.kusy) {
      k.mx0 = k.x - (nep ? predstih : 0); k.mz0 = k.z; k.mrot0 = k.rot;   // výchozí místní poloha (hradba.js)
      [k.x, k.z, k.rot] = mapa.svet(k.mx0, k.mz0, k.mrot0);
      k.px = k.x; k.pz = k.z; k.prot = k.rot; k.py = v(k.x, k.z);
      if (nep) {                                          // tmavé kabáty, ať je nepřítel poznat
        k.nep = true;
        if (k.lide !== undefined && k.barvy) k.barvy = { kabat: KABAT_NEPRITELE[Math.floor(r() * 3)], nohavice: [0.22, 0.17, 0.13] };
      }
    }
    for (const j of st.jednotky) {                        // vozy, spřežení a houfnice se na svahu nakloní
      if (nep) j.nepritel = true;
      for (const [jm, k] of Object.entries(j.kusy)) {
        if (!["vuz", "tym", "vozka", "houfnice"].includes(jm)) continue;
        k.svah = true;
        if (jm !== "vuz" && jm !== "houfnice") k.svahPred = 5.3;
      }
    }
  }
  const kusy = [...nasi.kusy, ...nepr.kusy], jednotky = [...nasi.jednotky, ...nepr.jednotky];
  return { kusy, jednotky, nasi, nepr, mapaN, mapaE, vyska: v, spad, vrch: { x: HX, z: 0 },
    obrys: { x0: HX + 700, x1: HX - 950, z0: -460, z1: 460 } };
}

// --- palba houfnic ----------------------------------------------------------------------------------------------------
// Martin 2026-12-16: „vy budete moci k nim bíti, ale oni k vám nic“ – houfnice střílí na nejbližšího člověka druhé
// strany do HLEDA; koule doletí nejvýš na dostřel podle převýšení. Kdo je do R_ZASAH od dopadu, padne s P_ZASAH.
// Pevný krok (stejně při každé rychlosti přehrávání), stálá náhoda.
const KROK = 0.5, HLEDA = 118, PREBITI = [100, 150], LET = 0.6, R_ZASAH = 3, P_ZASAH = 0.5, T_PAD = 0.8;
class Palba {
  constructor(strany) {
    this.strany = strany;                                 // [{ zdroje (svět), cile (kusy lidí druhé strany), vyska, okna: [[od, do]] }]
    this.restart();
  }
  restart() {
    this.t = 0;
    this.r = rng(4242);
    this.lety = [];
    this.padli = [];
    this.zaznam = [];                                     // výstřely (test overit_vrch.mjs)
    this.prvni = undefined;
    for (const s of this.strany) s.prvni = undefined;
    for (const s of this.strany) for (const z of s.zdroje) z.dalsi = z.od;
    for (const s of this.strany) for (const k of s.cile) if (k.padl) { k.padl = false; k.sklon = 0; k.stoji = false; }
  }
  // do času t (pevným krokem); vystrely: obláčky u ústí a dopady pro index.html
  update(t, vystrely) {
    while (this.t + KROK <= t + 1e-9) { this.t += KROK; this.krok(this.t, vystrely); }
    for (const k of this.padli) {                         // padlý na záda (plynule)
      const u = plynule((t - k.tPad) / T_PAD);
      k.sklon = (Math.PI / 2) * u;
    }
  }
  krok(t, vystrely) {
    for (const l of this.lety.filter((l) => l.t <= t)) {  // dopad: obláček prachu, kdo je blízko, padne
      vystrely.push({ bod: l.bod, dopad: true });
      for (const k of l.cile) {
        if (k.padl || k.naVoze || (k.px - l.bod[0]) ** 2 + (k.pz - l.bod[2]) ** 2 > R_ZASAH * R_ZASAH || this.r() > P_ZASAH) continue;
        k.padl = true; k.tPad = t; k.stoji = true;
        this.padli.push(k);
        l.zaznam.padlo.push(k);
      }
    }
    this.lety = this.lety.filter((l) => l.t > t);
    for (const s of this.strany) for (const z of s.zdroje) {
      if (t < z.dalsi || !s.okna.some(([a, b]) => t >= a && t <= b)) continue;
      let cil = null, d = HLEDA;
      for (const k of s.cile) {
        if (k.padl || k.skryt) continue;
        const e = Math.hypot(k.px - z.bod[0], k.pz - z.bod[2]);
        if (e < d) { d = e; cil = k; }
      }
      if (!cil) { z.dalsi = t + 5; continue; }
      const D = dostrel(s.vyska(z.bod[0], z.bod[2]) - s.vyska(cil.px, cil.pz)), kam = Math.min(d, D);
      const ux = (cil.px - z.bod[0]) / d, uz = (cil.pz - z.bod[2]) / d, bok = (this.r() - 0.5) * 3, delka = Math.min(D, kam + (this.r() - 0.5) * 3);
      const X = z.bod[0] + ux * delka - uz * bok, Z = z.bod[2] + uz * delka + ux * bok;
      vystrely.push({ bod: z.bod, smer: Math.atan2(-uz, ux), zdroj: "houfnice" });
      const zaznam = { t, strana: this.strany.indexOf(s), z, cil, d, D, bod: [X, s.vyska(X, Z), Z], padlo: [] };
      this.zaznam.push(zaznam);
      this.lety.push({ t: t + LET, bod: zaznam.bod, cile: s.cile, zaznam });
      z.dalsi = t + PREBITI[0] + this.r() * (PREBITI[1] - PREBITI[0]);
      if (this.prvni === undefined) this.prvni = t;
      s.prvni ??= t;
    }
  }
}

// --- scéna ------------------------------------------------------------------------------------------------------------
// 1. naši táhnou na vrch a zavřou se, čelo na vrcholu; nepřítel vyrazí, až stojí naše čelo, a zavře se pod nimi;
//    palba po celou dobu jeho příchodu a ještě PO_ZAVRENI;
// 2. nepřítel otevře hradbu (otevirani.js) a seřadí se za ní k odtahu na východ, my o PO_NEPRITELI později stejně na
//    západ; každá sestava vyrazí, jakmile je celá (my máme méně vozů, vyrazíme o chvíli dřív – „hned odtáhnúti“) –
//    nepřítel kolem vrchu severem, my jihem, stejným směrem, takže se kolony nepotkají;
// 3. my se zavřeme zrcadlově na východní stráni, čelo zase na vrcholu (Zavirani zástupců po cestě odtahu); nepřítel
//    dojde na západě dole do dosahu a zastaví – jakmile jsou naše houfnice čela na místě, je pod palbou PALBA2.
const PO_ZAVRENI = 120;                                   // s – palba ještě po zavření nepřítele
const PO_NEPRITELI = 120;                                 // s – my začneme otevírat po nepříteli
const PALBA2 = 180;                                       // s – druhá palba
const U_TOCI = 130, OKRUH = 420, JIH = 260;               // m – poloměr obratu cesty kolem vrchu, kde se obrací (od vrcholu), jak daleko
const ROVNE = 200;                                        // m – od zadku hradby rovně, než se cesta stočí (za mezerou se tam řadí vozy)
class VrchScena {
  constructor(st) {
    this.vlastni = true;
    this.ujeto = 0;                                       // kamera stojí
    this.pauza = 6;
    this.vystrely = [];
    this.st = st;
    const v = st.vyska, spad = st.spad;
    this.pos = (k, x, z, rot, nad = 0) => {               // kus na místo ve světě (na terén, s náklonem)
      const d = Math.hypot(x - k.px, z - k.pz);
      k.ujeto += k.vzad ? -d : d;
      k.px = x; k.pz = z; k.prot = rot; k.stoji = d < 1e-6;
      polozNaTeren(k, v, spad);
      if (nad) k.py += nad;
    };
    const N = (this.N = new Zavirani(st.nasi, st.nasi.G, st.mapaN));
    const E = (this.E = new Zavirani(st.nepr, st.nepr.G, st.mapaE));
    // nepřítel vyrazí, až stojí naše čelo (všechny vozy čela krajních řad na místě)
    this.tE = Math.max(...N.vozy.filter((w) => w && w.krajni && w.predni && w.sFin >= 0).map((w) => w.tFin));
    this.tZavrenE = this.tE + E.konecZavirani;
    const T1 = (this.T1 = this.tZavrenE + PO_ZAVRENI);
    // --- otevření a sestavy k odtahu
    const oE = (this.oE = new Otevirani(E, st.nepr, st.mapaE, T1, E.delka));
    const oN = (this.oN = new Otevirani(N, st.nasi, st.mapaN, T1 + PO_NEPRITELI, N.delka));
    const GN = st.nasi.G, GE = st.nepr.G;
    // cesty odtahu (svět): začínají za mezerou v zadku hradby (místně XZ − 12) a jdou kolem vrchu
    const S0N = st.mapaN.svet(GN.XZ - 12, 0), S0E = st.mapaE.svet(GE.XZ - 12, 0);
    const mapaN2 = (this.mapaN2 = new MapaCesty([[S0N[0], 0], [S0N[0] - ROVNE, 0], [S0N[0] - ROVNE, JIH], [HX + OKRUH + 100, JIH], [HX + OKRUH + 100, 0], [HX, 0]],
      [U_TOCI, U_TOCI, U_TOCI, U_TOCI], { xKonec: XR, kMin: 0.65, prechod: 140 }, v, spad));
    mapaN2.sPlne = mapaN2.s(GN.XZ - 40);                  // hradba a 40 m za ní v plné šíři
    const mapaE2 = (this.mapaE2 = new MapaCesty([[S0E[0], 0], [S0E[0] + ROVNE, 0], [S0E[0] + ROVNE, -JIH], [HX - OKRUH - 40, -JIH], [HX - OKRUH - 40, 0], [HX + 400, 0]],
      [U_TOCI, U_TOCI, U_TOCI, U_TOCI], { xKonec: 0, kMin: 0.5 }, v, spad));
    // zástupci: role v další sestavě podle pořadí výjezdu; sestava končí kousek za vstupem na cestu (J)
    const zast = (o, G, mapa) => {
      const xJ = mapa.xKonec - mapa.L + 25, prir = o.prirazeni(G);
      const pruh = postavZastupce(o.st1, G, prir, 0);
      const minX = Math.min(...pruh.jednotky.map((j) => (j.kusy.vuz || j.kusy.houfnice).x));
      const st2 = postavZastupce(o.st1, G, prir, minX - (xJ + 12));
      for (const [c, k] of st2.puvod) { c.svah = k.svah; c.svahPred = k.svahPred; }
      o.naplanuj(st2, mapa, xJ);
      return st2;
    };
    this.st2N = zast(oN, GN, mapaN2);
    this.st2E = zast(oE, GE, mapaE2);
    // každá sestava vyrazí, jakmile je celá (tRN naši, tRE nepřítel; tR – první z nich)
    const tRN = (this.tRN = oN.tSestava + 5), tRE = (this.tRE = oE.tSestava + 5), tR = (this.tR = Math.min(tRN, tRE));
    this.N2 = new Zavirani(this.st2N, GN, mapaN2);
    // nepřítel: hlava zastaví asi 100 m pod naším čelem (vozy hlavy 8 m za tím, koně před nimi)
    this.tah = new Tah(this.st2E, mapaE2, tRE, mapaE2.xKonec - (HX + 400 - (HX - D_NEPRITELE - 8)));
    this.tN2 = tRN - this.N2.t2;                          // čas scény = čas N2 + tN2
    // --- palba: zdroje (svět), střílí na lidi druhé strany (střelci na vozech ne)
    const zdroje = (Z, mapa, t0) => Z.zdroje.filter((z) => z.zdroj === "houfnice").map((z) => {
      const [X, Zs, smer] = mapa.svet(z.bod[0], z.bod[2], z.smer, z.bod[2]);
      return { bod: [X, v(X, Zs) + 1.2, Zs], smer, od: z.od + t0 };
    });
    const lide = (s) => s.kusy.filter((k) => k.lide !== undefined && k.naVuz === undefined);
    this.zdrojeN = zdroje(N, st.mapaN, 0);
    this.zdrojeE = zdroje(E, st.mapaE, this.tE);
    this.zdrojeN2 = zdroje(this.N2, mapaN2, this.tN2);
    // druhá palba: jakmile je nepřítel v dosahu a naše houfnice čela stojí
    this.tPalba2 = this.prvniDostrel(this.zdrojeN2, tR, (t) => this.polohyTahu(t));
    this.okna = [[0, T1], [this.tPalba2, this.tPalba2 + PALBA2]];
    this.palba = new Palba([
      { zdroje: this.zdrojeN, cile: lide(st.nepr), vyska: v, okna: [this.okna[0]] },
      { zdroje: this.zdrojeE, cile: lide(st.nasi), vyska: v, okna: [this.okna[0]] },
      { zdroje: this.zdrojeN2, cile: lide(st.nepr), vyska: v, okna: [this.okna[1]] },
    ]);
    // Martin 2026-12-16: přehrávání se na začátku první palby vrátí na 1× (index.html)
    this.tZpomalit = this.prvniDostrel(this.zdrojeN, this.tE, (t) => this.polohyE(t));
    this.konecN2 = this.tN2 + this.N2.konecZavirani;
    this.delka = Math.max(this.konecN2, this.tPalba2 + PALBA2) + 10;
    this.kroky = [
      { t: 0, popis: "Naše vojsko táhne ve čtyřech řadách na vrch, nepřítel stojí asi kilometr na východě." },
      { t: 60, popis: "„Aby krajné vozy nahoře na vrchu byly a vojsko při strani doluov“ – čelo naší hradby se zavírá na vrcholu, zbytek za vrchem po stráni dolů. Vozy zavírají jako ve Vozech k boji: vůz dojede se zápřahem, koně jdou na plac a vůz dotlačí jeho lidé." },
      { t: this.tE, popis: "Naše čelo stojí na vrcholu. Nepřítel vyráží a táhne zdola proti vrchu." },
      { t: this.tZpomalit, popis: "„Jest-li žeby proti vám táhli, poživete jich dobře z děl; vy budete moci k nim bíti, ale oni k vám nic.“ Naše houfnice z vrchu dostřelí asi 112 m, nepřátelské zdola jen 86 m." },
      { t: this.tZavrenE, popis: "Nepřítel se položil čelem asi 100 m pod naším čelem – jeho koule padají do stráně pod naše vozy, naše do jeho hradby." },
      { t: T1, popis: "Nepřítel otevírá hradbu: lidé vytlačí zadek placu za roh a rohové vozy zadku za roh – v obou zadních rozích vznikne mezera a každá strana vyjíždí svou, ve dvou řadách vedle sebe. Koně jdou zadkem placu k vozům; napřed vyjede zadek, pak boky od zadku, rohy, čelo placu a nakonec čelo." },
      { t: oN.t0, popis: "„Pakli by byli vám silní, a chtěli okolo k vám, tehdy muožte hned odtáhnúti okolo toho vrchu“ – i naše hradba se otevírá a vozy se za ní řadí k odtahu." },
      ...(tRN < tRE - 20 ? [{ t: tRN, popis: "Táhneme kolem vrchu jihem, nepřítel se ještě řadí – potáhne severem." }] : []),
      { t: Math.max(tR, tRE - 20), popis: "Nepřítel táhne kolem vrchu severem, my jihem – stejným směrem, kolony se nepotkají." },
      { t: this.tN2 + this.N2.konecBoku, popis: "„A též se opet položiti jako prvé okolo vrchu a krajné vozy na vrch“ – naše čelo je zase na vrcholu, zbytek na druhé, východní stráni." },
      { t: this.tPalba2, popis: "Nepřítel došel na západě dole do dosahu: „a vy k nim budete opět moci bíti, ale oni k vám nic. Tak vždy, kolikkrát by vám potřebí bylo.“" },
    ].sort((a, b) => a.t - b.t);
    // pro test (overit_vrch.mjs): kdo patří ke které hradbě, položené hradby, kam smí padat koule nepřítele
    this.ridi = new Map();
    for (const [Z, t0, h] of [[N, 0, st.nasi], [E, this.tE, st.nepr]]) {
      for (const w of Z.vozy) if (w) this.ridi.set(h.jednotky[w.n], { Z, t0, w });
      for (const g of Z.houf) this.ridi.set(h.jednotky[g.n], { Z, t0, w: g });
    }
    this.otev = new Map();
    for (const o of [oN, oE]) for (const u of o.jedn) this.otev.set(u.j, { o, u });
    this.ridi2 = new Map();
    for (const w of this.N2.vozy) if (w) this.ridi2.set(this.st2N.jednotky[w.n].puvodni, w);
    for (const g of this.N2.houf) this.ridi2.set(this.st2N.jednotky[g.n].puvodni, g);
    this.tahem = new Map(this.st2E.jednotky.map((j2) => [j2.puvodni, j2]));
    this.polozeni = [
      { jm: "naši na vrchu", t: this.tZavrenE + 5, Z: N, t0: 0, cela: { x: HX, smer: -1 } },
      { jm: "nepřítel pod vrchem", t: this.tZavrenE + 5, Z: E, t0: this.tE },
      { jm: "naši na druhé straně vrchu", t: this.konecN2 + 5, Z: this.N2, t0: this.tN2, cela: { x: HX, smer: 1 } },
    ];
    this.cela = [{ x: HX, smer: 1, d: D_NEPRITELE }];      // naše čelo a kam před něj smí padat koule nepřítele
    this.restart();
  }
  // polohy vozů nepřítele (svět) v čase t – 1. položení / tah
  polohyE(t) {
    const tau = t - this.tE;
    if (tau < 0) return [];
    return this.E.polohy(Math.min(tau, this.E.delka)).filter(Boolean).map((p) => this.st.mapaE.svet(p[0], p[1]));
  }
  polohyTahu(t) {
    const out = [];
    for (const rada of this.tah.rady) {
      const sx = this.tah.polohy(rada, t);
      rada.forEach((j, n) => { const c = j.kusy.vuz || j.kusy.houfnice; out.push(this.mapaE2.svet(sx[n], c.z, 0, c.pas)); });
    }
    return out;
  }
  // první čas od t0, kdy je vůz nepřítele do HLEDA od naší houfnice, která je na místě (lidé jdou i před vozem – o kus dál)
  prvniDostrel(zdroje, t0, polohy) {
    for (let t = t0; t < t0 + 6000; t += 2) {
      const z = zdroje.filter((q) => q.od <= t);
      if (!z.length) continue;
      for (const [X, Z] of polohy(t)) if (z.some((q) => Math.hypot(X - q.bod[0], Z - q.bod[2]) < HLEDA + 12)) return t;
    }
    return t0;
  }
  // stav vozu nebo houfnice j (skutečné jednotky) v čase t: zapřažený (koně táhnou), hotový (stojí na místě)
  stavVozu(j, t) {
    const q = this.ridi.get(j), o = this.otev.get(j);
    if (t < o.o.t0 - 1) {
      const tau = t - q.t0, w = q.w;
      return { zaprazeny: tau < w.trasa.k[0].t, hotovy: w.houfnice ? tau > w.tU + 3 : tau > w.tFin + 0.05 };
    }
    if (t < (o.o === this.oN ? this.tRN : this.tRE)) return o.o.stav(o.u, t);
    const w2 = this.ridi2.get(j);
    if (w2) {
      const tau = t - this.tN2;
      return { zaprazeny: tau < w2.trasa.k[0].t, hotovy: w2.houfnice ? tau > w2.tU + 3 : tau > w2.tFin + 0.05 };
    }
    return { zaprazeny: true, hotovy: this.tah.stoji(this.tahem.get(j), t) };
  }
  restart() {
    this.t = 0;
    this.vystrely = [];
    this.N.restart();
    this.E.restart();
    this.N2.restart();
    this.palba.restart();
    this.nastav(0);
  }
  nastav(t) {
    // naši: zavírání, otevírání, odtah a druhé položení (zástupci → skutečné kusy)
    if (t < this.N.delka) this.N.krok(t);
    else if (t < this.tRN) this.oN.krok(t, this.pos);
    else {
      this.N2.krok(Math.min(t - this.tN2, this.N2.delka));
      for (const [c, k] of this.st2N.puvod) {
        const d = Math.hypot(c.px - k.px, c.pz - k.pz);
        k.ujeto += k.vzad ? -d : d;
        k.px = c.px; k.pz = c.pz; k.py = c.py; k.prot = c.prot; k.stoji = c.stoji; k.naklon = c.naklon; k.sklon = c.sklon;
      }
    }
    // nepřítel: zavírání (vyrazí v tE), otevírání, tah
    if (t - this.tE < this.E.delka) this.E.krok(Math.max(0, t - this.tE));
    else if (t < this.tRE) this.oE.krok(t, this.pos);
    else this.tah.krok(t, this.pos);
    this.palba.update(t, this.vystrely);
    let p = this.kroky[0].popis;
    for (const k of this.kroky) if (k.t <= t) p = k.popis;
    this.popis = p;
  }
  update(dt) {
    if (this.t > this.delka + this.pauza) this.restart();
    this.t += dt;
    this.nastav(Math.min(this.t, this.delka));
  }
}

export const VRCH = {
  pocet: "vrch",
  kopec: KOPEC,
  krajinaX: HX,                                           // krajina stojí (díl s kopcem má vlastní síť)
  // Martin 2026-12-17: celek z výšky zpoza našich vozů ze západu přes vrch na východ – na začátku jsou vidět vozy obou
  // vojsk (naši táhnou na vrch, nepřítel asi kilometr za ním), později obě položené hradby
  kameraCelku: (st) => ({ cil: [st.vrch.x + 350, 0, 0], kde: [st.vrch.x - 700, 380, -300] }),
  nazev: "Položení u vrchu",
  titulek: "„Krajné vozy nahoře na vrchu a vojsko při strani doluov“ – 200 vozů na vrchu proti 250 zdola, a když chtějí okolo, přeložit se kolem vrchu",
  citat: "Jest-li že kde budete proti sobě lidí míti a vojska proti sobě lehnú, takto je buohdá sklamáte: hleďte vždy zištného místa, položiti se při vrchu nebo při stráni nevysoké, aby se mohl při tom vrchu položiti, aby krajné vozy nahoře na vrchu byly a vojsko při strani doluov. Jest-li žeby proti vám táhli, poživete jich dobře z děl; vy budete moci k nim bíti, ale oni k vám nic; a v rovné dolině rovně též. Pakli by byli vám silní, a chtěli okolo k vám, tehdy muožte hned odtáhnúti okolo toho vrchu a též se opet položiti jako prvé okolo vrchu a krajné vozy na vrch; a vy k nim budete opět moci bíti, ale oni k vám nic. Tak vždy, kolikkrát by vám potřebí bylo. … Než vždy hleďte toho, aby na vrchu byl jeden řad vozuov, a to kolikkrát by toho potřebí bylo, a jiní za vrchem.",
  poznamky: [],
  postav: postavVrch,
  pohyb: (st) => new VrchScena(st),
  vypis: (st, fmt) => {
    const strana = (s) => {
      const vozy = s.jednotky.filter((j) => j.druh === "vuz").length, houf = s.jednotky.filter((j) => j.druh === "houfnice").length;
      return `${s.rady.map((q) => q.vozu).join(" · ")} = ${fmt(vozy)} vozů, ${houf} houfnic${houf < 5 ? "e" : ""}, ${fmt(s.kusy.filter((k) => k.lide !== undefined).length)} lidí`;
    };
    return [
      `<b>Naši:</b> ${strana(st.nasi)}`,
      `<b>Nepřítel:</b> ${strana(st.nepr)}`,
      `<b>Vrch:</b> ${KOPEC.h} m, čelo nepřítele ${D_NEPRITELE} m pod naším (${Math.round(vyskaKopce(HX + D_NEPRITELE, 0))} m)`,
      `<b>Dostřel houfnic:</b> 100 m po rovině, shora ${Math.round(dostrel(KOPEC.h - vyskaKopce(HX + D_NEPRITELE, 0)))} m, zdola ${Math.round(dostrel(vyskaKopce(HX + D_NEPRITELE, 0) - KOPEC.h))} m`,
    ];
  },
  popisky: (st, _fmt, tr = CESKY) => {
    const vuz = (s, rada, i) => s.jednotky.find((j) => j.druh === "vuz" && j.rada === rada && j.i === i).kusy.vuz;
    return [
      { html: tr("<b>krajní vozy</b> na vrchu"), x: 0, z: 0, kus: vuz(st.nasi, "krajní levá", 0) },
      { html: tr("<b>vojsko</b> při stráni"), x: 0, z: 0, kus: vuz(st.nasi, "krajní levá", 59) },
      { html: tr("<b>nepřítel</b>"), x: 0, z: 0, kus: vuz(st.nepr, "krajní levá", 0) },
    ];
  },
};
