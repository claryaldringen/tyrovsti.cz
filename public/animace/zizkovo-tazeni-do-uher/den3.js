// Žižkovo tažení do Uher, 3. den – Staré letopisy české, rukopis M (components/Articles/cz/rady/ZizkovoTazeniDoUher.tsx):
// „Opět potom třetí den od toho jezera táhl jest k jedné vodě … I tu jest přes noc zuostal.“
// Martin 2026-12-21: 600 vozů ve čtyřech řadách 180 | 120 | 120 | 180, Čechů 9 000 (15 na vůz), z toho 1 000 jezdců;
// Uhrů 30 000 jezdců a 40 děl; krajina obecná podle textu. Pevnost, pavézy, střelci a lidé u vozů jako v 1. dni (den1.js).
//
// Scéna (čas scény v s; vozy v kroku 0,9 m/s; den je zkrácený – světlo jde podle času):
// – Odpoledne přitáhne pevnost s zavřenými vozy k vodě (řeka napříč, 24 m, brodem po kolena) a položí se čelem u ní.
//   Uhři ji doprovázejí (houfy v proudech po bocích, děla za nimi mimo dostřel) a zůstanou na tomto břehu.
// – Noc: „celú noc vkopával krajní vozy od jednoho břehu až k druhému“ – zákop (příkop a val dovnitř) venku za pavézami
//   od vody podél levého boku, za zadkem a podél pravého boku zase k vodě; řeka zavírá čelo. Kopá se od obou břehů
//   najednou a sejde se za zadkem. „všecky břehy skopal“ – oba břehy skopané na sjezd přes celou šíři pevnosti (všechny
//   čtyři řady vedle sebe). Čtyři vozy uprostřed čela vyjedou přes vodu a čekají na druhém břehu ve svých stopách; mezerou
//   vyjedou pícní vozy (60, z placu, ve dvou proudech), přebrodí a na druhém břehu stojí po stranách přistání ve dvou
//   zavřených baštách po 30 (7 vedle sebe vpředu i vzadu, boky po 8 za sebou); kolem každé zákop.
// – Ráno táhne pevnost zavřená všemi čtyřmi řady přes vodu. Jakmile má čelo ve vodě, Uhři udeří na zadní vozy: 400
//   sesedlých pěšky na zákop za zadkem, po 600 jezdcích dvakrát na zákop u boků vzadu. Pevnost stojí; střelci za pavézami
//   je od zákopů odbijí, Uhři mají mnoho padlých, nikdo zákop nepřejde. Pak se přepraví celá; čtyři vozy čela se cestou
//   zařadí zpátky. Bašty pícních vozů (přední zákop zasypaný) táhnou za ní vedle zadku.
// – Hned táhne mezi lesy (louky, bahna) a položí se v zákoutí – les po obou bocích a před čelem, Uhři s děly zůstanou za
//   vodou daleko mimo dostřel. Večer.
// Všechno je funkcí času scény (dráhy spočítané předem, výstřely a padlí rozvržené předem), takže přetáčení zpět dá totéž
// co přehrávání. Čistý JS.

import { rng, nahodnaSrst, vzoryHoufcu, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT, RYCHLOST } from "../vlckuv-heerzug/vojsko.js";
import { vyrobce } from "../vlckuv-rad/rad.js";
import { KABAT_NEPRITELE } from "../vlckuv-rad/jizda.js";
import { CESKY } from "../vlckuv-rad/texty.js";
import { Cesta } from "../vlckuv-rad/utok.js";
import { CESI } from "./den1.js";

export const UHRI3 = { jezdcu: 30000, del: 40, houfu: 10, pesky: 400, naBok: 600 };
export const PICNICH = 60;

// --- tvar pevnosti (jako 1. den; x k vodě od čela, z napříč, divák na straně −z) --------------------------------------
const VOZU = CESI.rady.reduce((a, b) => a + b, 0);
const NA_LIDI = CESI.lidi / VOZU;
const NA_CELO = (CESI.rady[0] - CESI.rady[1]) / 2, N_BOK = CESI.rady[1];
const P = 3.4, W = (NA_CELO - 0.5) * P, M = W / 3, S_K = 12.4, S_P = 12;
const X_ZADEK = -S_K * (N_BOK + 1), X_P0 = X_ZADEK / 2 + (S_P * (N_BOK - 1)) / 2;
const KORBA = { delovy: 2.4, proutenny: 2.025 };
const PASMO = W - 12, ULICE = 6.5;                        // lidé čela napříč do ±PASMO, uprostřed ulička ±ULICE pro pícní vozy
const BRANA = [28, 29, 30, 31];                           // čtyři vozy uprostřed čela (z ±1,7 a ±5,1) – brána
export const GEOMETRIE = { P, W, M, S_K, S_P, X_ZADEK };

// --- řeka, zákopy, bašty, les ---------------------------------------------------------------------------------------
const XR0 = 30, XR1 = 54, XRC = (XR0 + XR1) / 2, SJ = 10, HL = 0.55;   // voda od XR0 do XR1, sjezdy 10 m, brod 0,55 m
const ZK = W + 12, ZX = X_ZADEK - KORBA.delovy - 3 - 8;  // zákop krajních vozů: boky |z| = ZK, za zadkem x = ZX
const X_G = 140;                                          // vozy brány čekají na druhém břehu
const LAT = 100, R_ZAT = 8;                               // pícní vozy: příčná jízda za baštami, poloměr zatáček
const XB0 = 112, XB1 = XB0 + 9 * S_K, ZB = 143, ROZ_PIC = 14;   // bašta: zadní a přední řada, střed |z|; rozestup proudu
const zl = (sg, j) => sg * (ZB - 3 * P + j * P);           // stopy bašty od vnitřní (j = 0) k vnější (j = 6)
const LES = { x0: 300, x1: 1990, z0: 195, z1: 340, xc: 1895 };   // les po bocích (|z| od z0) a vpředu (x od xc)
const X_CIL = 1830;                                       // pevnost v zákoutí (čelo)
const X_BAST0 = XB0 - X_ZADEK;                            // od této dráhy pevnosti jdou bašty s ní (zadní řada u zadku)
export const REKA = { XR0, XR1, SJ, HL };

// --- čas ---------------------------------------------------------------------------------------------------------------
const V = RYCHLOST, RAMPA = 5, X_PRICHOD = 250;
const T_STOJI = X_PRICHOD / V - RAMPA / 2;                // dojede čelem k vodě (X = 0)
const T_RANO = 1800, T_HALT = T_RANO + 30 / V;           // ráno: rozjede se, s čelem ve vodě stojí (X = 30)
const T_DAL = 2060, T_CIL = T_DAL + (X_CIL - 30) / V;    // po útoku dál, v zákoutí
const T_SJEZD = 330, T_BRANA = 400, T_PICNI = 570, T_ZAK0 = 360, T_ZAK1 = 1350, T_NOC = 640;
const T_SESED = T_RANO - 40, T_PESI = T_HALT - 8, T_NASED = T_DAL;
const T_NAJEZD = [T_HALT + 6, T_HALT + 100];
const SVETLO = [[0, 0.85], [260, 0.7], [420, 0.45], [560, 0.1], [T_NOC, 0], [1420, 0], [1600, 0.45], [1760, 0.95], [T_RANO, 1], [4100, 1], [4350, 0.45], [4500, 0.2]];
const DELKA = 4500;

const plynule = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const plynuleInt = (u) => (u <= 0 ? 0 : u >= 1 ? u - 0.5 : u * u * u - (u * u * u * u) / 2);
const I = (t, a, r = RAMPA) => r * plynuleInt((t - a) / r);   // ∫ rozjezdu v a
const P_ = (t, a) => plynule((t - a) / RAMPA);
const f = (t) => 1 - P_(t, T_STOJI) + P_(t, T_RANO) - P_(t, T_HALT) + P_(t, T_DAL) - P_(t, T_CIL);
const X = (t) => -X_PRICHOD + V * (t - I(t, T_STOJI) + I(t, T_RANO) - I(t, T_HALT) + I(t, T_DAL) - I(t, T_CIL));
const Xu = (t) => X(Math.min(t, T_STOJI + RAMPA + 1));    // Uhři: s pevností jen k vodě, pak stojí
// hladké max(0, u) – rozjezd vozů brány a bašt, když je pevnost dojede
const hmax = (u) => (u <= -5 ? 0 : u >= 5 ? u : ((u + 5) * (u + 5)) / 20);
const xBrany = (t) => (t < T_RANO ? X(t) + V * (I(t, T_BRANA) - I(t, T_BRANA + X_G / V)) : X_G + hmax(X(t) - X_G));
const bBasty = (t) => hmax(X(t) - X_BAST0);
// hloubka brodu (py) v místě x: sjezd z břehu, voda, výjezd
const hloubka = (x) => (x <= XR0 - SJ || x >= XR1 + SJ ? 0 : x < XR0 ? -HL * plynule((x - XR0 + SJ) / SJ) : x > XR1 ? -HL * plynule((XR1 + SJ - x) / SJ) : -HL);
function svetlo(t) {
  for (let i = 1; i < SVETLO.length; i++) {
    const [t1, d1] = SVETLO[i];
    if (t < t1) { const [t0, d0] = SVETLO[i - 1]; return d0 + (d1 - d0) * plynule((t - t0) / (t1 - t0)); }
  }
  return SVETLO[SVETLO.length - 1][1];
}
const kdyX = (x) => { let a = T_DAL, b = T_CIL + RAMPA; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (X(m) < x) a = m; else b = m; } return b; };
const T_BAST = kdyX(X_BAST0 - 5);                          // bašty se rozjedou (přední zákop už zasypaný)

// --- krajina: rovina kolem řeky, řeka, sjezdy, zákopy, bahna, les (krajina.js – reliéf situace) ------------------------
const hladce = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const PROFIL = {
  voda: [[-12, 0.11], [0, 0.11], [12, 0.11]],
  breh: [[-2, 0.03], [-1, 0.06], [2, 0.06]],
  sjezd: [[-5, 0.05], [0, 0.06], [5, 0.05]],
  prikop: [[-1.6, 0.05], [0, 0.04], [1.6, 0.05]],
  val: [[-4.6, 0.03], [-3.8, 0.42], [-2.6, 0.48], [-1.8, 0.05]],   // dovnitř (vlevo od směru je venku)
};
function postavKrajinu(T_PK) {
  const r = rng(303), cesty = [], NAVZDY = 1e9;
  // mokré břehy po obou stranách vody (nepřekrývají se s ní – zdálky by se pásy prolínaly); kde se kope sjezd, břeh
  // zmizí, až se tam kope
  const ZS = W + 8;
  for (const x of [XR0 - 2, XR1 + 2]) {
    for (const [z0, z1] of [[-1650, -ZS], [ZS, 2350]]) cesty.push({ jm: "břeh", druh: "breh", body: [[x, z0], [x, z1]], profil: PROFIL.breh });
    cesty.push({ jm: "břeh", druh: "breh", body: [[x, -ZS], [x, ZS]], profil: PROFIL.breh, cas: (_x, z) => [-1, T_SJEZD + Math.abs(z) * 3.5] });
  }
  cesty.push({ jm: "řeka", druh: "voda", body: [[XRC, -1650], [XRC, 2350]], profil: PROFIL.voda });
  for (const x of [XR0 - SJ / 2, XR1 + SJ / 2]) {
    cesty.push({ jm: "sjezd", druh: "hlina", body: [[x, -W - 8], [x, W + 8]], profil: PROFIL.sjezd, cas: (_x, z) => [T_SJEZD + Math.abs(z) * 3.5, NAVZDY] });
  }
  // zákop krajních vozů: od vody podél levého boku, za zadkem, podél pravého boku k vodě (vlevo od směru je venku);
  // kope se od obou břehů najednou, sejde se za zadkem
  const pul = XR0 - ZX + ZK;
  const sZak = (x, z) => (x > ZX + 1 ? XR0 - x : XR0 - ZX + ZK - Math.abs(z));
  const casZak = (x, z) => [T_ZAK0 + ((T_ZAK1 - T_ZAK0) * Math.max(0, sZak(x, z))) / pul, NAVZDY];
  const bodyZak = [[XR0, -ZK], [ZX, -ZK], [ZX, ZK], [XR0, ZK]];
  cesty.push({ jm: "zákop krajních vozů", druh: "hlina", body: bodyZak, profil: PROFIL.prikop, cas: casZak });
  cesty.push({ jm: "val krajních vozů", druh: "val", body: bodyZak, profil: PROFIL.val, cas: casZak });
  // zákopy bašt pícních vozů: kolem dokola, přední strana se ráno zasype (bašty pak táhnou za pevností)
  for (const sg of [-1, 1]) {
    const xa = XB0 - KORBA.proutenny - 6, xb = XB1 + 7.3 + 6, za = sg * (ZB - 3 * P - 1.4 - 6), zb = sg * (ZB + 3 * P + 1.4 + 6);
    const [z0, z1] = sg < 0 ? [zb, za] : [za, zb];
    const okruh = [[xb, z0], [xa, z0], [xa, z1], [xb, z1]], obvod = 2 * (xb - xa) + 2 * (z1 - z0);
    const casB = (x, z, konec = NAVZDY) => {
      const s = Math.abs(z - z0) < 1 ? xb - x : Math.abs(x - xa) < 1 ? xb - xa + (z - z0) : Math.abs(z - z1) < 1 ? xb - xa + z1 - z0 + x - xa : 2 * (xb - xa) + z1 - z0 + (z1 - z);
      return [T_PK + (200 * s) / obvod, konec];
    };
    for (const [druh, profil] of [["hlina", PROFIL.prikop], ["val", PROFIL.val]]) {
      const jm = druh === "hlina" ? "zákop pícních vozů" : "val pícních vozů";
      cesty.push({ jm, druh, body: okruh, profil, cas: (x, z) => casB(x, z) });
      cesty.push({ jm: jm + " vpředu", druh, body: [[xb, z1], [xb, z0]], profil, cas: (x, z) => casB(x, z, T_BAST - 15) });
    }
  }
  // bahna a luhy za vodou: louže s mokrým okrajem mimo cesty vozů
  const tune = [];
  for (let k = 0; k < 26; k++) {
    const sg = k % 2 ? 1 : -1, x = 75 + r() * 1700, z = sg * (175 + r() * 15 + (x < LES.x0 ? r() * 150 : 0)), d = 6 + r() * 16, a = r() * Math.PI;
    const dx = Math.cos(a) * d, dz = Math.sin(a) * d * 0.4;
    if (Math.abs(z) - Math.abs(dz) < 172) continue;
    tune.push([x, z]);
    // bahno s loužemi vedle sebe (pásy se nepřekrývají)
    cesty.push({ jm: "bahno", druh: "breh", body: [[x - dx, z - dz], [x + dx, z + dz]], profil: [[-5, 0.03], [-1.5, 0.05], [2, 0.05], [3.5, 0.03]] });
    cesty.push({ jm: "bahno", druh: "voda", body: [[x - dx * 0.7, z - dz * 0.7], [x + dx * 0.7, z + dz * 0.7]], profil: [[3.7, 0.08], [5.5, 0.08], [7.5, 0.08]] });
  }
  // les: po bocích zákoutí a před ním, hustý okraj, dál řidší
  const stromy = [], DRUHY = ["buk", "buk", "dub", "buk", "briza", "dub"];
  const strom = (x, z) => { if (tune.some(([a, b]) => Math.hypot(a - x, b - z) < 14)) return; stromy.push([DRUHY[Math.floor(r() * DRUHY.length)], x, z, r() * 6.283, 0.85 + 0.45 * r()]); };
  for (const sg of [-1, 1]) {
    for (let zz = LES.z0, n = 0; zz <= LES.z1; zz += n < 3 ? 8.5 : 13, n++) for (let x = LES.x0; x <= LES.x1; x += n < 3 ? 8.5 : 13) strom(x + (r() - 0.5) * 5, sg * (zz + (r() - 0.5) * 4 + (n ? 0 : r() * 2)));
  }
  for (let x = LES.xc, n = 0; x <= LES.xc + 150; x += n < 3 ? 8.5 : 13, n++) for (let z = -LES.z0 + 4; z <= LES.z0 - 4; z += n < 3 ? 8.5 : 13) strom(x + (r() - 0.5) * 4 + (n ? 0 : r() * 2), z + (r() - 0.5) * 5);
  return { cesty, stromy };
}
class KrajinaReky {
  constructor(T_PK) {
    Object.assign(this, { krok: 8, x0: -2600, x1: 2600, z0: -1696, z1: 2400 }, postavKrajinu(T_PK));
  }
  toJSON() { return "uhry3"; }                             // krajina.js porovnává situace přes JSON.stringify
  get nacteno() { return true; }
  vyska() { return 0; }                                     // rovina kolem řeky (luhy)
  vaha(x, z) {
    if (x <= this.x0 || x >= this.x1 || z <= this.z0 || z >= this.z1) return 0;
    const kraj = hladce((x - this.x0) / 250) * hladce((this.x1 - x) / 250);
    return kraj * Math.max(hladce((900 - Math.abs(z)) / 250), hladce((350 - Math.abs(x - XRC)) / 200));
  }
  volno(x, z) { return Math.abs(z) < 620 || Math.abs(x - XRC) < 60; }   // bez keřů a kamenů kolem vojsk a u vody
}

// pícní vozy: na placu ve dvou proudech (z ±7, po 14 m), v noci mezerou ve středu čela přes vodu do bašt (pořadí:
// přední řada od vnitřní stopy, boky odpředu, zadní řada) – dráhy, konec přesunu a krajina jsou známé předem
const PICNI_CESTY = [];
for (const sg of [-1, 1]) {
  const sloty = [];
  for (let j = 0; j < 7; j++) sloty.push([XB1, zl(sg, j), "přední"]);
  for (let i = 0; i < 8; i++) for (const j of [0, 6]) sloty.push([XB1 - S_K * (i + 1), zl(sg, j), "bok"]);
  for (let j = 0; j < 7; j++) sloty.push([XB0, zl(sg, j), "zadní"]);
  sloty.forEach(([xs, zs, cast], i) => {
    const cesta = new Cesta([[-30, sg * 7], [-20, sg * 7], [-10, sg * 3], [LAT, sg * 3], [LAT, zs], [xs, zs]], [10, 10, R_ZAT, R_ZAT]);
    PICNI_CESTY.push({ sg, i, lx: -30 - ROZ_PIC * i, lz: sg * 7, xs, zs, cast, cesta });
  });
}
const T_PK = T_PICNI + RAMPA / 2 + Math.max(...PICNI_CESTY.map((q) => (q.cesta.delka + ROZ_PIC * q.i) / V)) + 10;
const TEREN = new KrajinaReky(T_PK);

// --- stavba -----------------------------------------------------------------------------------------------------------
export function postavDen3({ rozvrh, sablonyVozu, jezdci }, seed = 1423) {   // pevnost a lidé jako 1. den
  const r = rng(seed);
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const kusy = [], jednotky = [];
  const kus = (typ, x, z, rot = 0, s = 1, faze0 = 0, barvy = null) => {
    const k = { typ, x, y: 0, z, rot, s, faze0, barvy, px: x, py: 0, pz: z, prot: rot, ujeto: 0 };
    kusy.push(k);
    return k;
  };
  const pestre = (typ) => (NEPREBARVOVAT.test(typ) ? null : { kabat: r() < 0.35 ? null : vyber(PALETA_KABAT), nohavice: r() < 0.35 ? null : vyber(PALETA_NOHAVICE) });
  const pesak = (typ, x, z, rot = 0, s = 0.97 + 0.06 * r()) => kus(typ, x, z, rot, s, r(), pestre(typ));
  const sablony = { delovy: sablonyVozu.filter((s) => s.typ === "delovy"), proutenny: sablonyVozu.filter((s) => s.typ === "proutenny") };
  const vzory = vzoryHoufcu(rozvrh);
  const typyPesich = [...new Set(vzory.flat().map((p) => p.typ))];
  const STRELCI = ["pechota_strelec_C", "pechota_strelec_F", "pechota_strelec_G"];
  const vyrCesi = vyrobce(jezdci, r);
  const srsti = () => Object.fromEntries(["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"].map((k) => [k, { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 }]));
  const novyVuz = (druh, lx, lz, rada) => {
    const sab = vyber(sablony[druh]), faze = r();
    return { druh: "vuz", rada, kusy: { vuz: kus(sab.vuz, lx, lz, 0, 1, faze), tym: kus(sab.tym, lx, lz, 0, 1, faze, srsti()), vozka: kus(sab.vozka_soubor, lx, lz, 0, 1, faze) }, oteze: sab.oteze || [], otezeTymu: sab.tym };
  };

  // 1. vozy pevnosti (jako 1. den)
  const RADY = [
    { jm: "krajní levá", vozu: CESI.rady[0], druh: "delovy", z: -W },
    { jm: "prostřední levá", vozu: CESI.rady[1], druh: "proutenny", z: -M },
    { jm: "prostřední pravá", vozu: CESI.rady[2], druh: "proutenny", z: M },
    { jm: "krajní pravá", vozu: CESI.rady[3], druh: "delovy", z: W },
  ];
  const vozy = [];
  const vuz = (rada, cast, lx, lz, k = -1) => {
    const j = novyVuz(rada.druh, lx, lz, rada.jm);
    j.cast = cast;
    jednotky.push(j);
    vozy.push({ j, rada: rada.jm, cast, lx, lz, korba: KORBA[rada.druh], brana: cast === "celo" && BRANA.includes(k) });
  };
  for (const rada of RADY) {
    const krajni = rada.druh === "delovy", sg = Math.sign(rada.z);
    const napric = sg < 0 ? [...Array(NA_CELO).keys()] : [...Array(NA_CELO).keys()].map((k) => k + NA_CELO);
    if (krajni) for (const k of napric) vuz(rada, "celo", 0, (k - (2 * NA_CELO - 1) / 2) * P, k);
    for (let i = 0; i < N_BOK; i++) vuz(rada, "bok", krajni ? -S_K * (i + 1) : X_P0 - S_P * i, rada.z);
    if (krajni) for (const k of napric) vuz(rada, "zadek", X_ZADEK, (k - (2 * NA_CELO - 1) / 2) * P);
  }

  // 2. lidé u vozů (jako 1. den; lidé čela nechají uprostřed uličku pro pícní vozy)
  const lide = [];
  const krajniVozy = vozy.filter((v) => v.rada.startsWith("krajní"));
  const jezdcuKrajnich = CESI.jezdcu - 2 * (vozy.length - krajniVozy.length);
  const pasmo = { celo: { pesi: [], jezdci: [] }, zadek: { pesi: [], jezdci: [] } };
  const clovek = (vi, role, k, lx, lz, lrot = 0, kun = null) => lide.push({ k, kun, vuz: vi, role, lx, lz, lrot, brana: vozy[vi].brana && (role === "pavéza" || role === "střelec") });
  vozy.forEach((v, vi) => {
    const krajni = v.rada.startsWith("krajní"), sg = Math.sign(v.lz) || 1;
    let jezdcu = 2, strelcu = 0;
    if (krajni) {
      const i = krajniVozy.indexOf(v);
      jezdcu = Math.floor(((i + 1) * jezdcuKrajnich) / krajniVozy.length) - Math.floor((i * jezdcuKrajnich) / krajniVozy.length);
      strelcu = i % 2 ? 3 : 2;
      const ven = v.cast === "celo" ? [[10.3, -0.85], [10.3, 0.85]] : v.cast === "zadek" ? [[-KORBA.delovy - 3, -0.85], [-KORBA.delovy - 3, 0.85]] : [[0.8, 4], [5.2, 4]];
      for (const [a, b] of ven) clovek(vi, "pavéza", pesak("pechota_halapartnik_N_paveza", 0, 0), ...(v.cast === "bok" ? [v.lx + a, sg * (W + b)] : [v.lx + a, v.lz + b]));
      const st = v.cast === "bok" ? (strelcu === 2 ? [0.9, 5.3] : [-0.4, 3, 6.4]).map((a) => [v.lx + a, sg * (W + 2.4)])
        : (strelcu === 2 ? [-0.9, 0.9] : [-1.15, 0, 1.15]).map((b) => [v.cast === "celo" ? 8.6 : X_ZADEK - KORBA.delovy - 1.4, v.lz + b]);
      for (const [x, z] of st) clovek(vi, "střelec", pesak(vyber(STRELCI), 0, 0), x, z);
    }
    const pesich = NA_LIDI - jezdcu - strelcu - (krajni ? 2 : 0);
    if (v.cast === "bok") {
      const vzor = vyber(vzory), dovnitr = -sg;
      for (let m = 0; m < pesich; m++) {
        const p = vzor[m], lz = v.lz + dovnitr * (-p.dz + 1.6), lrot = dovnitr > 0 ? -p.rot : p.rot;
        clovek(vi, "pěší", pesak(p.typ, 0, 0, lrot, p.s), v.lx + p.dx, lz, lrot);
      }
      for (let m = 0; m < jezdcu; m++) {
        vyrCesi.jezdec("jezdec", null, -1, v.lx + 1.5 + 4 * m, v.lz + dovnitr * 8.5);
        const j = vyrCesi.jednotky[vyrCesi.jednotky.length - 1];
        clovek(vi, "jezdec", j.kusy.jezdec, j.kusy.jezdec.x, j.kusy.jezdec.z, j.kusy.jezdec.rot, j.kusy.kun);
      }
    } else {
      const pas = pasmo[v.cast];
      for (let m = 0; m < pesich; m++) pas.pesi.push([vi, v.lz]);
      for (let m = 0; m < jezdcu; m++) pas.jezdci.push([vi, v.lz]);
    }
  });
  for (const [cast, pas] of Object.entries(pasmo)) {
    const rady = cast === "celo" ? [-3.6, -4.8, -6, -7.2] : [8.6, 9.8, 11, 12.2].map((x) => X_ZADEK + x);
    const radyJ = cast === "celo" ? [-9.5, -12.5] : [14.5, 17.5].map((x) => X_ZADEK + x);
    const ulice = cast === "celo" ? ULICE : 0;               // napříč z ±PASMO bez uličky uprostřed
    const rozmisti = (lid, rr, poJednom) => {
      lid.sort((a, b) => a[1] - b[1]);
      const sloupcu = Math.ceil(lid.length / rr.length), roz = (2 * (PASMO - ulice)) / sloupcu;
      lid.forEach(([vi], i) => {
        let z = -(PASMO - ulice) + (Math.floor(i / rr.length) + 0.5) * roz;
        z += Math.sign(z) * ulice;
        poJednom(vi, rr[i % rr.length] + (r() - 0.5) * 0.2, z + (r() - 0.5) * 0.2);
      });
    };
    rozmisti(pas.pesi, rady, (vi, x, z) => clovek(vi, "pěší", pesak(vyber(typyPesich), 0, 0), x, z));
    rozmisti(pas.jezdci, radyJ, (vi, x, z) => {
      vyrCesi.jezdec("jezdec", null, -1, x, z);
      const j = vyrCesi.jednotky[vyrCesi.jednotky.length - 1];
      clovek(vi, "jezdec", j.kusy.jezdec, j.kusy.jezdec.x, j.kusy.jezdec.z, j.kusy.jezdec.rot, j.kusy.kun);
    });
  }
  kusy.push(...vyrCesi.kusy);
  jednotky.push(...vyrCesi.jednotky);
  for (const l of lide) { l.k.x = l.k.px = l.lx; l.k.z = l.k.pz = l.lz; l.k.rot = l.k.prot = l.lrot; if (l.kun) Object.assign(l.kun, { x: l.lx, z: l.lz, px: l.lx, pz: l.lz, rot: l.lrot, prot: l.lrot }); }

  // 3. pícní vozy: na placu ve dvou proudech (z ±7), v noci do bašt za vodou (pořadí: přední řada od vnitřní stopy,
  //    boky odpředu, zadní řada)
  const picni = [];
  for (const sg of [-1, 1]) for (const { i, lx, lz, xs, zs, cast, cesta } of PICNI_CESTY.filter((q) => q.sg === sg)) {
    const j = novyVuz("proutenny", lx, lz, "pícní");
    jednotky.push(j);
    picni.push({ j, sg, i, lx, lz, xs, zs, cast, cesta, s0: lx + 30, L: cesta.delka });
  }

  // 4. Uhři: houfy v proudech po bocích, pěší (sesednou) za zadkem, jízda na boky vzadu, děla mimo dostřel
  const vyrU = vyrobce(jezdci, r);
  const jedenU = (role, x, z) => { vyrU.jezdec(role, null, -1, x, z, 0); return vyrU.jednotky[vyrU.jednotky.length - 1]; };
  const houfy = [], skupiny = [], dela = [];
  const naHouf = (UHRI3.jezdcu - UHRI3.pesky - 2 * UHRI3.naBok) / UHRI3.houfu;
  for (const sg of [-1, 1]) for (const hx of [-60, -540, -1020, -1500, -1980]) {
    const h = { sg, jezdci: [] };
    for (let n = 0; n < naHouf; n++) {
      const j = jedenU("jezdec", hx - Math.floor(n / 20) * 3.2, sg * 450 + ((n % 20) - 9.5) * 1.7);
      h.jezdci.push({ j, bx: j.kusy.kun.x, bz: j.kusy.kun.z });
    }
    houfy.push(h);
  }
  // pěší útok: koně 4 řady po 100 (2,2 m, řady 3,2 m) za zadkem, sesedlí 4 řady před nimi (řady 2,5 m, ob řadu o půl)
  const XF = ZX - 160, XFP = XF + 10;
  {
    const g = { druh: "pěší", sg: 0, jezdci: [] };
    for (let n = 0; n < UHRI3.pesky; n++) {
      const rank = Math.floor(n / 100), c = n % 100;
      const j = jedenU("jezdec", XF - rank * 3.2, (c - 49.5) * 2.2);
      const px = XFP - rank * 2.5, pz = (c - 49.5) * 2.2 + (rank % 2 ? 1.1 : 0);
      const pk = kus(vyber(["pechota_halapartnik_M", "pechota_halapartnik_M_sudlice", "pechota_halapartnik_N_halapartna"]), px, pz, 0, 0.97 + 0.06 * r(), r(),
        { kabat: KABAT_NEPRITELE[Math.floor(r() * 3)], nohavice: [0.22, 0.17, 0.13] });
      pk.skryt = true;
      g.jezdci.push({ j, rank, bx: j.kusy.kun.x, bz: j.kusy.kun.z, pesi: pk, px, pz });
    }
    skupiny.push(g);
  }
  // jízda na boky: 6 řad po 100 podél boku (3,2 m), čelo 300 m od osy
  for (const sg of [-1, 1]) {
    const g = { druh: "jízda", sg, jezdci: [] };
    for (let n = 0; n < UHRI3.naBok; n++) {
      const rank = Math.floor(n / 100), c = n % 100;
      const j = jedenU("strelec", -1330 + (c - 49.5) * 3.2 + (rank % 2 ? 1.6 : 0), sg * (300 + rank * 3.2));
      const a = r() * 2 * Math.PI, m = 0.35 * Math.sqrt(r());
      g.jezdci.push({ j, rank, bx: j.kusy.kun.x, bz: j.kusy.kun.z, jit: [Math.cos(a) * m, Math.sin(a) * m] });
    }
    skupiny.push(g);
  }
  for (const sg of [-1, 1]) for (let i = 0; i < UHRI3.del / 2; i++) {
    const g = -900 - 30 * i, z = sg * 540, sab = vyber(sablony.delovy), faze = r();
    const houfnice = kus("houfnice", g, z, Math.PI), tym = kus(sab.tym, g, z, 0, 1, faze, srsti()), vozka = kus(sab.vozka_soubor, g, z, 0, 1, faze);
    houfnice.vzad = true;
    const j = { druh: "houfnice", kusy: { houfnice, tym, vozka }, oteze: [], nepritel: true };
    jednotky.push(j);
    const obsluha = [-2, 2].map((b) => Object.assign(kus("pechota_halapartnik_M", g, z + b, 0, 0.97 + 0.06 * r(), r(), { kabat: KABAT_NEPRITELE[Math.floor(r() * 3)], nohavice: [0.22, 0.17, 0.13] }), { obsluha: true }));
    dela.push({ j, sg, g, z, obsluha });
  }
  for (const j of vyrU.jednotky) {
    j.nepritel = true;
    const jz = j.kusy.jezdec;
    if (jz.barvy !== null || !/J\d|Z1|Z4|Z6|Z7/.test(jz.typ)) jz.barvy = { kabat: KABAT_NEPRITELE[Math.floor(r() * 3)], nohavice: [0.22, 0.17, 0.13] };
    for (const k of Object.values(j.kusy)) k.nep = true;
  }
  for (const d of dela) for (const k of [...Object.values(d.j.kusy), ...d.obsluha]) k.nep = true;
  for (const g of skupiny) for (const q of g.jezdci) if (q.pesi) q.pesi.nep = true;
  kusy.push(...vyrU.kusy);
  jednotky.push(...vyrU.jednotky);

  const pocty = {
    vozu: vozy.length, cechu: lide.length, jezdcu: lide.filter((l) => l.role === "jezdec").length,
    paveznici: lide.filter((l) => l.role === "pavéza").length, strelci: lide.filter((l) => l.role === "střelec").length,
    picnich: picni.length, uhru: vyrU.jednotky.length, del: dela.length, sirka: XR1 - XR0,
  };
  return {
    kusy, jednotky, vozy, lide, picni, rady: RADY.map(({ jm, vozu, druh }) => ({ jm, vozu, druh })), uhri: { houfy, skupiny, dela },
    pocty, G: GEOMETRIE, reka: REKA, teren: TEREN, T_PK, zakopy: { zadek: ZX, bok: ZK },
    obrys: { x0: 260, x1: X_ZADEK - 40, z0: -330, z1: 330 },
  };
}

// --- dotírání jízdy: dráha skupiny vůči stanovišti (x podél, z k vozům) – jako 1. den --------------------------------
const najezdy = new Map();
const najezd = (zSt, zApex) => {
  const k = `${zSt}|${zApex}`;
  if (!najezdy.has(k)) najezdy.set(k, vyrobNajezd(zSt, zApex));
  return najezdy.get(k);
};
function vyrobNajezd(zSt, zApex) {
  const RU = 6, L1 = zSt - zApex - RU, OB = Math.PI * RU, S1 = L1, S2 = L1 + OB, S3 = S2 + L1, L = S3 + 2 * RU;
  const poz = (s) => {
    if (s <= S1) return [0, s];
    if (s <= S2) { const fi = (s - S1) / RU; return [RU - RU * Math.cos(fi), L1 + RU * Math.sin(fi)]; }
    if (s <= S3) return [2 * RU, L1 - (s - S2)];
    return [2 * RU - (s - S3), 0];
  };
  const v = (s) => {
    if (s <= S1) return Math.min(0.4 + 5.1 * plynule(s / 15), 1.4 + 4.1 * plynule((S1 - s) / 22));
    if (s <= S2) return 1.4;
    if (s <= S3) return Math.min(1.4 + 4.1 * plynule((s - S2) / 12), 0.4 + 5.1 * plynule((S3 - s) / 18));
    return 0.4;
  };
  const ds = 0.05, n = Math.ceil(L / ds), tau = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++) tau[i] = tau[i - 1] + ds / v((i - 0.5) * ds);
  const sZ = (t) => {
    if (t <= 0) return 0;
    if (t >= tau[n]) return L;
    let a = 0, b = n;
    while (b - a > 1) { const m = (a + b) >> 1; if (tau[m] <= t) a = m; else b = m; }
    return (a + (t - tau[a]) / (tau[b] - tau[a])) * ds;
  };
  return { poz, sZ, T: tau[n], apex: tau[Math.round((S1 + OB / 2) / ds)] };
}
// pěší útok: dráha bloku k zákopu (D m), chvíli u něj, zpátky
const D_PESI = ZX - 2 - (ZX - 150);
const V_TAM = 1.6, V_ZPET = 2.2, U_ZAKOPU = 25;
const T_PA = T_PESI + D_PESI / V_TAM, T_PZ = T_PA + U_ZAKOPU;
const dPesi = (t) => V_TAM * (I(t, T_PESI, 3) - I(t, T_PA, 3)) - V_ZPET * (I(t, T_PZ, 3) - I(t, T_PZ + D_PESI / V_ZPET, 3));
const T_VZEP = 0.45, T_PAD = 0.8, VZEP = 0.4, PATA = -0.65, BOK_KONE = 0.32, ZADA = 0.17;

class Den3 {
  constructor(st) {
    this.st = st;
    this.vlastni = true;
    this.zpet = true;
    this.vystrely = [];
    this.T = { STOJI: T_STOJI, NOC: T_NOC, RANO: T_RANO, HALT: T_HALT, DAL: T_DAL, CIL: T_CIL, PICNI: T_PICNI, PICNI_KONEC: st.T_PK, BASTY: T_BAST };
    this.kroky = [
      [0, "Táhne k vodě s zavřenými vozy"], [T_STOJI, "Položil se u vody"],
      [T_ZAK0, "Celou noc zakopává krajní vozy od břehu k břehu, pícní vozy přes vodu, břehy skopané"],
      [T_RANO, "Ráno táhne všemi čtyřmi řady přes vodu"], [T_HALT, "Uhři útočí na zadní vozy pěšky i koňmo – odraženi od zákopů"],
      [T_DAL, "Přepravil se a táhne mezi lesy"], [T_CIL, "Položil se v zákoutí"],
    ].map(([t, popis]) => ({ t, popis }));
    this.delka = DELKA;
    this.rozvrhni();
    this.restart();
  }
  X(t) { return X(t); }
  rychlost(t) { return V * f(t); }
  // poloha vozu pevnosti (brána vyjede v noci napřed)
  xVozu(v, t) { return v.brana ? xBrany(t) : X(t); }
  xCloveka(l, t) { return l.brana ? xBrany(t) : X(t); }

  rozvrhni() {
    const st = this.st, r = rng(78), U = (a, b) => a + (b - a) * r();
    const ud = [], ztraty = [];
    // a) jízda na boky: dvě vlny, kuše ne – jen nájezd; střelci za pavézami boků naproti odpovídají
    for (const g of st.uhri.skupiny) {
      g.najezdy = [];
      if (g.druh !== "jízda") continue;
      T_NAJEZD.forEach((t0, vlna) => {
        const N = najezd(300, ZK + 8 + 7 * vlna), tA = t0 + N.apex;
        g.najezdy.push({ t0, N });
        const x0 = Math.min(...g.jezdci.map((q) => q.bx)) - 4, x1 = Math.max(...g.jezdci.map((q) => q.bx)) + 4;
        for (const l of st.lide) {
          if (l.role !== "střelec" || st.vozy[l.vuz].cast !== "bok" || Math.sign(l.lz) !== g.sg) continue;
          const x = l.lx + X(tA);
          if (x < x0 || x > x1) continue;
          const t = tA - U(0.3, 2.5);
          (l.rany ??= []).push(t);
          ud.push({ t, druh: "ručnice", l });
        }
        const predni = g.jezdci.filter((q) => q.rank === 0 && !q.padl);
        const n = Math.round(predni.length * U(0.06, 0.12));
        for (let i = 0; i < n && predni.length; i++) {
          const q = predni.splice(Math.floor(r() * predni.length), 1)[0], t = tA + U(0.05, 0.8);
          const [x, z, rot] = this.poziceJezdce(g, q, t);
          q.padl = { t, x0: x, z0: z, x, z: z - g.sg * 1.6, rot, strana: -g.sg };
          ztraty.push({ t, kdo: "uhri", kusy: [q.j.kusy.jezdec, q.j.kusy.kun] });
        }
      });
    }
    // b) pěší útok na zákop za zadkem: střelci zadku dvakrát, padá skoro polovina prvních dvou řad (dopředu, k zákopu)
    for (const l of st.lide) {
      if (l.role !== "střelec" || st.vozy[l.vuz].cast !== "zadek") continue;
      for (const t of [T_PA - U(1, 6), T_PA + U(8, 20)]) { (l.rany ??= []).push(t); ud.push({ t, druh: "ručnice", l }); }
    }
    const pesi = st.uhri.skupiny.find((g) => g.druh === "pěší");
    for (const q of pesi.jezdci) {
      if (q.rank > 1 || r() > 0.45) continue;
      const t = T_PA + 2 + U(0, U_ZAKOPU - 3);            // až blok stojí u zákopu (nikdo za ním přes padlé)
      q.padlPesi = { t };
      ztraty.push({ t, kdo: "uhri", pesi: true, kusy: [q.pesi] });
    }
    ud.sort((a, b) => a.t - b.t);
    this.udalosti = ud;
    this.ztraty = ztraty.sort((a, b) => a.t - b.t);
  }
  rotCecha(l, t) {
    if (l.role !== "pavéza" && l.role !== "střelec") return l.lrot;
    const v = this.st.vozy[l.vuz], ven = v.cast === "celo" ? 0 : v.cast === "zadek" ? Math.PI : (Math.sign(l.lz) < 0 ? Math.PI / 2 : -Math.PI / 2);
    let u = l.brana ? 0 : 1 - f(t);
    if (l.rany) for (const tr of l.rany) u = Math.max(u, plynule((t - tr + 2.2) / 1.2) * (1 - plynule((t - tr - 1) / 1.2)));
    return l.lrot + (ven - l.lrot) * u;
  }
  // jezdec skupiny jízdy v čase t → [x, z, natočení]
  poziceJezdce(g, q, t) {
    let dx = 0, dz = 0, jx = 0, jz = 0;
    const pos = (tt) => { let a = 0, b = 0; for (const { t0, N } of g.najezdy) { if (tt < t0 || tt > t0 + N.T) continue; const p = N.poz(N.sZ(tt - t0)); a += p[0]; b += p[1]; } return [a, b]; };
    [dx, dz] = pos(t);
    const [ax, az] = pos(t - 0.1);
    for (const { t0, N } of g.najezdy) {
      const tau = t - t0;
      if (tau <= N.apex || tau > N.T) continue;
      const e = plynule((tau - N.apex) / 6) * (1 - plynule((tau - (N.T - 45)) / 15));   // rozvolní se, než dojedou krokem
      jx += q.jit[0] * e; jz += q.jit[1] * e;
    }
    const xu = Xu(t), vx = (dx - ax) / 0.1 + (xu - Xu(t - 0.1)) / 0.1, vz = -g.sg * (dz - az) / 0.1;
    const rot = Math.hypot(vx, vz) < 0.05 ? 0 : Math.atan2(-vz, vx);
    return [xu + q.bx + dx + jx, q.bz - g.sg * dz + jz, rot];
  }

  restart() {
    this.t = 0;
    for (const k of this.st.kusy) { k.ujeto = 0; k.stoji = false; }
    this.vystrely.length = 0;
    this.nastav(0, false);
  }
  update(dt) {
    const t0 = this.t, t1 = Math.max(0, Math.min(this.delka, t0 + dt));
    this.t = t1;
    this.nastav(t1, t1 > t0);
    if (t1 > t0) this.vypust(t0, t1);
  }
  get den() { return svetlo(this.t); }
  get ujeto() { return X(this.t); }
  get popis() { let p = this.kroky[0].popis; for (const k of this.kroky) if (k.t <= this.t) p = k.popis; return p; }
  vypust(t0, t1) {
    const ud = this.udalosti;
    let a = 0, b = ud.length;
    while (a < b) { const m = (a + b) >> 1; if (ud[m].t <= t0) a = m + 1; else b = m; }
    for (let i = a; i < ud.length && ud[i].t <= t1; i++) {
      const e = ud[i], l = e.l, rot = this.rotCecha(l, e.t), x = l.lx + this.xCloveka(l, e.t), z = l.lz;
      this.vystrely.push({ t: e.t, bod: [x + 0.8 * Math.cos(rot), 1.45 + hloubka(x), z - 0.8 * Math.sin(rot)], smer: rot, zdroj: "ručnice" });
    }
  }

  nastav(t, dopredu) {
    const st = this.st, x = X(t), xb = xBrany(t), stoji = f(t) < 1e-4;
    const posun = (k, px, py, pz, rot) => {
      if (dopredu) { const d = Math.hypot(px - k.px, pz - k.pz); k.ujeto += k.vzad ? -d : d; k.stoji = d < 1e-5; }
      k.px = px; k.py = py; k.pz = pz; k.prot = rot;
    };
    // vozy pevnosti (rovně k +x), brána napřed
    for (const v of st.vozy) {
      const vx = v.lx + (v.brana ? xb : x), h = hloubka(vx), { vuz, tym, vozka } = v.j.kusy;
      posun(vuz, vx, h, v.lz, 0); posun(tym, vx, hloubka(vx + 5.3), v.lz, 0); posun(vozka, vx, hloubka(vx + 5.3), v.lz, 0);
    }
    for (const l of st.lide) {
      const lx = l.lx + (l.brana ? xb : x), rot = this.rotCecha(l, t), h = hloubka(lx);
      posun(l.k, lx, h, l.lz, rot);
      if (l.kun) posun(l.kun, lx, h, l.lz, rot);
      if (stoji && dopredu && !l.brana) l.k.stoji = true;
    }
    // pícní vozy: s pevností, v noci po své cestě do bašty, ráno s baštou za pevností
    const bb = bBasty(t), dPic = V * I(t, T_PICNI);
    for (const p of st.picni) {
      const { vuz, tym, vozka } = p.j.kusy;
      if (t <= T_PICNI) { const vx = p.lx + x; posun(vuz, vx, 0, p.lz, 0); posun(tym, vx, 0, p.lz, 0); posun(vozka, vx, 0, p.lz, 0); continue; }
      const s = Math.min(p.L, p.s0 + dPic), A = p.cesta.poz(s), B = p.cesta.poz(s + 5.3);
      const ox = s >= p.L ? bb : 0, rA = Math.atan2(-A[3], A[2]), rB = Math.atan2(-B[3], B[2]);
      const ax = A[0] + ox, kx = B[0] - 5.3 * B[2] + ox, kz = B[1] - 5.3 * B[3];
      posun(vuz, ax, hloubka(ax), A[1], rA); posun(tym, kx, hloubka(B[0] + ox), kz, rB); posun(vozka, kx, hloubka(B[0] + ox), kz, rB);
    }
    // houfy: s pevností k vodě, pak stojí
    const xu = Xu(t);
    for (const h of st.uhri.houfy) for (const q of h.jezdci) { posun(q.j.kusy.kun, q.bx + xu, 0, q.bz, 0); posun(q.j.kusy.jezdec, q.bx + xu, 0, q.bz, 0); }
    // pěší útok (sesedlí) a jízda na boky
    for (const g of st.uhri.skupiny) {
      if (g.druh === "pěší") {
        const sesedli = t >= T_SESED && t < T_NASED, d = dPesi(t), zpet = t > T_PZ && t < T_PZ + D_PESI / V_ZPET + 3;
        for (const q of g.jezdci) {
          const { kun, jezdec } = q.j.kusy, pk = q.pesi, padl = q.padlPesi && t >= q.padlPesi.t;
          posun(kun, q.bx + xu, 0, q.bz, 0); posun(jezdec, q.bx + xu, 0, q.bz, 0);
          jezdec.skryt = sesedli || !!(q.padlPesi && t >= q.padlPesi.t);
          pk.skryt = !(sesedli || padl);
          if (padl) {
            const tp = q.padlPesi.t, xp = q.px + xu + dPesi(tp), e = plynule((t - tp) / 0.8);
            if (dopredu) pk.stoji = true;
            Object.assign(pk, { px: xp, pz: q.pz, prot: 0, py: ZADA * e, sklon: -(Math.PI / 2) * e, naklon: 0 });
            continue;
          }
          pk.sklon = 0; pk.naklon = 0;
          posun(pk, q.px + xu + d, 0, q.pz, zpet ? Math.PI : 0);
        }
        continue;
      }
      for (const q of g.jezdci) {
        const { kun, jezdec } = q.j.kusy;
        if (q.padl && t >= q.padl.t) { this.pad(q, t); continue; }
        if (q.padl) for (const k of [kun, jezdec]) { k.sklon = 0; k.naklon = 0; }
        const [px, pz, rot] = this.poziceJezdce(g, q, t);
        posun(kun, px, 0, pz, rot); posun(jezdec, px, 0, pz, rot);
      }
    }
    for (const d of st.uhri.dela) {
      const gx = d.g + xu, { houfnice, tym, vozka } = d.j.kusy;
      posun(houfnice, gx, 0, d.z, Math.PI); posun(tym, gx, 0, d.z, 0); posun(vozka, gx, 0, d.z, 0);
      d.obsluha.forEach((k, i) => posun(k, gx, 0, d.z + (i ? 2 : -2), 0));
    }
  }
  // padlý jezdec: kůň se vzepne a padne na bok (k vozům), jezdec spadne vedle na záda (jako 1. den)
  pad(q, t) {
    const p = q.padl, u = t - p.t, kun = q.j.kusy.kun, jz = q.j.kusy.jezdec, c = Math.cos(p.rot), s = Math.sin(p.rot);
    const e0 = plynule(u / (T_VZEP + T_PAD)), x = p.x0 + (p.x - p.x0) * e0, z = p.z0 + (p.z - p.z0) * e0;
    const svet = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c];
    const b = u < T_VZEP ? VZEP * plynule(u / T_VZEP) : VZEP * (1 - plynule((u - T_VZEP) / T_PAD)), e = plynule((u - T_VZEP) / T_PAD);
    const [kx, kz] = svet(PATA * (1 - Math.cos(b)), 0);
    Object.assign(kun, { px: kx, pz: kz, prot: p.rot, py: -PATA * Math.sin(b) + BOK_KONE * e, sklon: b, naklon: p.strana * (Math.PI / 2) * e, stoji: true, skryt: false });
    const [lx, lz] = svet(-0.3, p.strana * 1.1);
    Object.assign(jz, { px: kx + (lx - kx) * e, pz: kz + (lz - kz) * e, prot: p.rot + 0.4 * p.strana * e,
      py: kun.py * (1 - e) + ZADA * e - (u < T_VZEP ? 0 : BOK_KONE * e * (1 - e)), sklon: b + (Math.PI / 2 - b) * e, naklon: 0, stoji: true, skryt: false });
  }
}

// --- položka registru ---------------------------------------------------------------------------------------------------
export const DEN3 = {
  pocet: "uhry3",
  nazev: "3. den",
  titulek: "3. den – přes vodu se zakopanými vozy a do zákoutí mezi lesy",
  citat: "Opět potom třetí den od toho jezera táhl jest k jedné vodě, kteráž teče k Narhedu, i položil se u té vody; i tu jest se velmi bál poraženie, aby přepustíc mu něco lidí přes tu vodu, (do zadních vozuov jemu nevskočili. A protož) celú noc vkopával krajní vozy od jednoho břehu až k druhému; a z druhé strany vody přepravil sobě pícní vozy, i též je vkopával tak, aby na ně úprkem jiezdní nemohli. A všecky břehy skopal, aby mohl všemi čtyřmi řady táhnúti přes tu vodu. Kdež oni vpustivše jej do té vody s vozy, i pokusili mu se k zadním vozuom; kdež jest on je od těch zákopuov odbil, kdež sú i pěšky i jezdecky k němu šturmovali. Tu jich je mnoho zranil i pobil; a odbiv je, na onu stranu přepravil se s vozy i s lidem svým. I děkoval pánu Bohu, že mu pán Buoh ráčil pomoci přes tu vodu se přepraviti. I hned táhl jest odtud mezi jedny lesy, kdež jsú bahna a luhové, i položil se takto mezi zákutí; a to z té příčiny, aby k němu z děl biti nemohli. I tu jest přes noc zuostal.",
  // vnitřní dokumentace odhadů (na stránce se nezobrazuje)
  poznamky: [
    "„Od jednoho břehu až k druhému“: zákop krajních vozů vede od vody podél boku, za zadkem a podél druhého boku zase k vodě; čelo kryje řeka.",
    "Pícních vozů 60 (pramen počet neuvádí); jedou na placu a v noci vyjedou mezerou ve středu čela, za vodou stojí ve dvou zakopaných baštách po stranách přistání.",
    "„Všecky břehy skopal“: oba břehy skopané na sjezd přes celou šíři pevnosti, pevnost jde přes vodu zavřená.",
    "Uhři: 400 sesedlých pěšky na zákop za zadkem, 2 × 600 jezdců na zákopy u boků; děla stojí za vodou mimo dostřel.",
  ],
  kopec: { teren: TEREN, volno: 1 },                       // krajina.js: rovina, řeka, sjezdy, zákopy, bahna, les
  // Celek: šikmo zezadu zleva přes přední část pevnosti k vodě, za ní louky a les (souřadnice pevnosti – přehrávač
  // přičte ujetou dráhu)
  kameraCelku: () => {
    const cil = [-40, 0, 70];
    return { cil, kde: [cil[0] - 560, 420, cil[2] - 600] };
  },
  postav: (data) => postavDen3(data),
  pohyb: (st) => new Den3(st),
  vypis: (st, fmt, tr = CESKY) => [
    tr("<b>Vozy:</b> {0} ve čtyřech řadách ({1}), krajní zavírají čelo a zadek", fmt(st.pocty.vozu), st.rady.map((q) => q.vozu).join(" · ")),
    tr("<b>Češi:</b> {0}, z toho {1} jezdců; u krajních vozů {2} pavézníků a {3} střelců", fmt(st.pocty.cechu), fmt(st.pocty.jezdcu), fmt(st.pocty.paveznici), fmt(st.pocty.strelci)),
    tr("<b>Pícní vozy:</b> {0}, v noci za vodou ve dvou zakopaných baštách", fmt(st.pocty.picnich)),
    tr("<b>Uhři:</b> {0} jezdců a {1} děl", fmt(st.pocty.uhru), fmt(st.pocty.del)),
  ],
  popisky: (st, fmt, tr = CESKY) => [
    { html: tr("<b>Žižka</b> · {0} vozů", fmt(st.pocty.vozu)), x: 0, z: 0, kus: st.vozy.find((v) => v.rada === "prostřední levá" && Math.abs(v.lx - X_ZADEK / 2) < 7).j.kusy.vuz },
    { html: tr("<b>Uhři</b> · {0} jezdců", fmt(st.pocty.uhru)), x: 0, z: 0, kus: st.uhri.houfy[2].jezdci[10].j.kusy.kun },
    { html: tr("<b>pícní vozy</b> · {0}", fmt(st.pocty.picnich)), x: 0, z: 0, kus: st.picni[0].j.kusy.vuz },
  ],
};
