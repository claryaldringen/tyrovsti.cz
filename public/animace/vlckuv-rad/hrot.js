// Scéna Pěší 100 – varianty šiku pro sto pěších vedle sebe (Martin 2026-12-13: různé varianty pěší formace se
// ukazují v Pěší 100). Pavézy stojí hranou k hraně, aby jejich průmět na zem tvořil lichoběžník. A – hrot sám o sobě: 3 pavézy napřed, boky po 3 pavézách (pavézníci před střelci) šikmo
// dozadu, otevřený dozadu; druhá řada 7 pavéz zůstává přes jizbu. B – boky dosednou na řadu 7 pavéz a lichoběžník
// uzavřou; jizba zmizí. Pavéza 0,52 m (Met 29.158.595), pavézník ji drží 0,39 m před sebou a trochu vlevo; v rozích
// by se pavézníci sbíhali, proto boky začínají kousek za čelní řadou (zepředu se pavézy pořád kryjí). Střelci
// a sudličníci se do hrotu nevejdou – stojí co nejblíž za ním. Šik pro opeření a pěší při jízdě staví dál
// postavPesi (pesi.js). Čistý JS.

import { rng, vzoryHoufcu, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT } from "../vlckuv-heerzug/vojsko.js";
import { stani, PESI_100, PAVEZNIK, SUDLICNIK, RUCNICE, ROZ, RAD, JIZBA, PODIL_PAVEZNIKU } from "./pesi.js";

const W = 0.52, OFF = 0.39, LEV = 0.06;   // m – šířka pavézy; střed štítu před postavou a vlevo od ní
const ZA = 0.6, TESNE = 0.6;              // m – člověk za člověkem; rozestup v sevřené řadě bez pavéz – odhad
const ODSTUP = 0.45;                      // m – nejmenší odstup lidí v rohu hrotu
const N = 100, P1 = 3, NA_BOK = 3, P2 = 7, S1 = 3, S2 = 7, STREL = 6;
const ALFA_A = (45 * Math.PI) / 180;      // bok hrotu A od směru dozadu – odhad
const ALFA_B = Math.asin(((P2 - P1) * W) / 2 / (NA_BOK * W));   // B: bok dosedne na kraj zadní řady
const POSUN = { A: -12, B: 12 };          // m – kde vedle sebe stojí

const vlevo = (n) => [n[1], -n[0]];

function postavVariantu(v, data, r) {
  const dz = POSUN[v], kusy = [];
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const pestre = (typ) => (NEPREBARVOVAT.test(typ) ? null : {
    kabat: r() < 0.35 ? null : vyber(PALETA_KABAT), nohavice: r() < 0.35 ? null : vyber(PALETA_NOHAVICE) });
  // člověk v (x, z) hledí ve směru n; volny = drobná náhoda v poloze (pavézníci hrotu stojí přesně)
  const muz = (typ, x, z, n, cast, volny = false) => {
    if (volny) { x += (r() - 0.5) * 0.15; z += (r() - 0.5) * 0.15; }
    const rot = Math.atan2(-n[1], n[0]) + (volny ? (r() - 0.5) * 0.08 : 0);
    const k = { typ, x, y: 0, z: z + dz, rot, s: 0.96 + 0.08 * r(), faze0: r(), barvy: pestre(typ), px: x, py: 0, pz: z + dz, prot: rot, ujeto: 0, varianta: v, cast };
    kusy.push(k);
    return k;
  };
  // pavézník tak, aby střed jeho pavézy byl v S a pavéza hleděla ve směru n
  const pavez = (S, n, cast) => { const l = vlevo(n); return muz(PAVEZNIK, S[0] - OFF * n[0] - LEV * l[0], S[1] - OFF * n[1] - LEV * l[1], n, cast); };
  const osoba = (S, n) => { const l = vlevo(n); return [S[0] - OFF * n[0] - LEV * l[0], S[1] - OFF * n[1] - LEV * l[1]]; };
  const vpred = [1, 0];

  // hrot: čelo 3 pavézy, boky po NA_BOK pavézách šikmo dozadu (od kraje čela, posunuté o δ dozadu)
  const alfa = v === "A" ? ALFA_A : ALFA_B, kraj = (P1 * W) / 2;
  const cela = Array.from({ length: P1 }, (_, i) => [0, (i - (P1 - 1) / 2) * W]);
  const smer = (sg) => [-Math.cos(alfa), sg * Math.sin(alfa)], ven = (sg) => [Math.sin(alfa), sg * Math.cos(alfa)];
  const stityBoku = (sg, delta) => Array.from({ length: NA_BOK }, (_, j) => { const d = smer(sg), t = W / 2 + j * W; return [-delta + d[0] * t, sg * kraj + d[1] * t]; });
  // Martin 2026-12-13: nejmenší rozestupy, při kterých zůstane Vlčkův popis – „tři pavezníky napřed a tři
  // sudličníky za nimi“ hned za pavézníky čela, střelci za pavézníky boků (A), v B lichoběžník uzavře zadní řada.
  // Boky proto začínají δ za čelní řadou: nejmenší δ (a v B posun zadní řady ε), kdy jsou si všichni aspoň ODSTUP.
  const celoOs = cela.map((S) => osoba(S, vpred)), sudl = celoOs.map(([x, z]) => [x - ZA, z]);
  const boky = (delta) => [-1, 1].flatMap((sg) => stityBoku(sg, delta).map((S) => ({ S, sg, P: osoba(S, ven(sg)) })));
  const strelci = (b) => b.map(({ P, sg }) => { const n = ven(sg); return [P[0] - ZA * n[0], P[1] - ZA * n[1]]; });
  const daleko = (body) => body.every((p, i) => body.slice(i + 1).every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) >= ODSTUP));
  const zadni = (x) => Array.from({ length: P2 }, (_, i) => [x, (i - (P2 - 1) / 2) * W]);
  let delta = 0, eps = 0;
  hledani: for (; delta < 2.5; delta += 0.01) {
    const b = boky(delta), body = [...celoOs, ...sudl, ...b.map((o) => o.P)];
    if (v === "A") { if (daleko([...body, ...strelci(b)])) break; continue; }
    const xk = -delta - NA_BOK * W * Math.cos(alfa);
    for (eps = 0; eps < 0.6; eps += 0.01) {
      const xz = xk - eps;
      if (sudl.every(([x]) => x >= xz + 0.35) && daleko([...body, ...zadni(xz).map((S) => osoba(S, vpred))])) break hledani;
    }
  }
  for (const S of cela) pavez(S, vpred, "hrot-čelo");
  for (const [x, z] of sudl) muz(SUDLICNIK, x, z, vpred, "sudličníci1");
  const b = boky(delta);
  for (const { S, sg } of b) pavez(S, ven(sg), "hrot-bok");
  const xKonecBoku = -delta - NA_BOK * W * Math.cos(alfa);

  let xDal;                                          // x, odkud pokračuje šik za hrotem
  const vysledek = { kusy, delta, alfa, eps: v === "B" ? eps : 0 };
  if (v === "A") {
    // střelci za svými pavézníky v hrotu; druhá řada pavéz přes jizbu za sudličníky
    for (const [x, z] of strelci(b)) muz(vyber(RUCNICE), x, z, vpred, "stracence");
    const xP2 = sudl[0][0] - JIZBA;
    for (let i = 0; i < P2; i++) pavez([xP2 + OFF, (i - (P2 - 1) / 2) * W], vpred, "pavéznici2");
    xDal = xP2 - ZA;
  } else {
    // zadní řada uzavře lichoběžník; střelci se dovnitř nevejdou – stojí za ní
    const xZad = xKonecBoku - eps;
    for (const S of zadni(xZad)) pavez(S, vpred, "hrot-zadek");
    const xR = xZad - OFF - ZA;
    for (let i = 0; i < STREL; i++) muz(vyber(RUCNICE), xR, (i - (STREL - 1) / 2) * TESNE, vpred, "stracence");
    xDal = xR - ZA;
  }
  for (let i = 0; i < S2; i++) muz(SUDLICNIK, xDal, (i - (S2 - 1) / 2) * TESNE, vpred, "sudličníci2");

  // valný hauf s pavézníky z boku (do 30 % pavézníků) – jako ve šiku Pěší 100
  const typyHaufu = vzoryHoufcu(data.rozvrh).flat().map((p) => p.typ);
  const zbytek = N - P1 - 2 * NA_BOK - STREL - S1 - P2 - S2;
  const naBok = Math.max(0, Math.round((PODIL_PAVEZNIKU * N - P1 - 2 * NA_BOK - P2) / 2));
  const w = P2 - 2, vHaufu = zbytek - 2 * naBok, rad = Math.ceil(vHaufu / w), xh = xDal - 2 * RAD;
  for (let i = 0; i < vHaufu; i++) { const ri = Math.floor(i / w), c = i % w, nRada = Math.min(w, vHaufu - ri * w); muz(vyber(typyHaufu), xh - ri * RAD, (c - (nRada - 1) / 2) * ROZ, vpred, "hauf", true); }
  for (const sg of [-1, 1]) for (let i = 0; i < naBok; i++) {
    const sl = Math.floor(i / rad), ri = i % rad;
    muz(PAVEZNIK, xh - ri * RAD, sg * (((w - 1) / 2) * ROZ + ROZ * (1 + sl)), vpred, "boky", true);
  }
  return vysledek;
}

function postavHrot(data, seed = 1490) {
  const r = rng(seed + 333), A = postavVariantu("A", data, r), B = postavVariantu("B", data, r);
  const kusy = [...A.kusy, ...B.kusy], xs = kusy.map((k) => k.x), zs = kusy.map((k) => k.z);
  return { kusy, jednotky: [], varianty: { A, B }, obrys: { x0: Math.max(...xs) + 3, x1: Math.min(...xs) - 3, z0: Math.min(...zs) - 3, z1: Math.max(...zs) + 3 } };
}

const stupne = (a) => Math.round((a * 180) / Math.PI);
export const PESI_100_VARIANTY = {
  ...PESI_100,
  titulek: "„Když máš sto pěších zpraviti“ – varianty šiku vedle sebe: pavézy hranou k hraně",
  poznamky: [
    "Varianty šiku vedle sebe – pavézy stojí hranou k hraně, aby jejich průmět na zem tvořil lichoběžník. A – hrot sám o sobě, druhá řada sedmi pavézníků „podál jako přes jizbu“; B – boky hrotu dosednou na druhou řadu a jizba zmizí (odhad).",
    "Před každým střelcem ve stracencích stojí pavézník a stracence tvoří boky hrotu; pavézky stracenců („dej šest s pavézkami napřed v stracencích s ručnicemi“) tu nesou pavézníci před střelci. Zatím bez modelu je „dříví praporečné“ (žerdě korouhví sklopené přes pavézníky).",
    "Kolik sudličníků stojí za sedmi pavézníky, Vlček neuvádí („Opět za nimi sudličníky“) – postaveno 7, jako u 500 („tolikéž“). Pavézníků je 30 % šiku (odhad): kromě šestnácti v hrotu a v druhé řadě stojí 14 po bocích valného haufu („A ostatek pavézníkuov ať se zastrú s boku“), ve valném haufu je pak 54 pěších.",
    "Pavéza je široká 0,52 m (Met 29.158.595), pavézník ji drží asi 0,39 m před sebou. Aby hned za pavézníky čela stáli tři sudličníci („tři sudličníky za nimi“) a nikdo se nesbíhal, začínají boky asi metr za čelní řadou – nejmenší posun, kdy jsou si všichni aspoň 0,45 m od sebe (v B je i zadní řada kousek za koncem boků). Zepředu se pavézy pořád kryjí, v plánu je v rohu schod.",
    "V A stojí střelci uvnitř hrotu za pavézníky boků; v B se dovnitř vejdou jen sudličníci, střelci stojí za zadní řadou. Rozestupy v sevřených řadách 0,6 m – odhad.",
  ],
  postav: postavHrot,
  pohyb: stani("Pěší stojí zaťatí, aby se jízdní o pavézy „ustrčili“ – varianty A a B vedle sebe."),
  vypis: (st) => [
    `<b>A:</b> boky hrotu ${stupne(st.varianty.A.alfa)}° od směru dozadu, začínají ${st.varianty.A.delta.toFixed(2).replace(".", ",")} m za čelem; druhá řada přes jizbu`,
    `<b>B:</b> boky ${stupne(st.varianty.B.alfa)}° dosednou na 7 pavéz, ${st.varianty.B.delta.toFixed(2).replace(".", ",")} m za čelem (zadní řada o ${st.varianty.B.eps.toFixed(2).replace(".", ",")} m dál)`,
    `<b>V každém šiku 100 pěších:</b> 30 pavézníků, 6 střelců, 10 sudličníků, valný hauf 54 (+ 14 pavézníků z boku)`,
  ],
  popisky: () => [
    { html: "<b>A</b> – hrot sám o sobě", x: 3, z: POSUN.A },
    { html: "<b>B</b> – lichoběžník uzavřený druhou řadou", x: 3, z: POSUN.B },
  ],
};
