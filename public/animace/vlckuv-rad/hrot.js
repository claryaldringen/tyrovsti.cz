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
const ZA = 0.65, TESNE = 0.6;             // m – člověk za člověkem; rozestup v sevřené řadě bez pavéz – odhad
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
  let delta = 0;                                     // aby se pavézníci v rohu nesbíhali
  for (; delta < 1.5; delta += 0.01) {
    const ok = [-1, 1].every((sg) => {
      const krajni = osoba(sg > 0 ? cela[P1 - 1] : cela[0], vpred), prvni = osoba(stityBoku(sg, delta)[0], ven(sg));
      return Math.hypot(krajni[0] - prvni[0], krajni[1] - prvni[1]) >= ODSTUP;
    });
    if (ok) break;
  }
  for (const S of cela) pavez(S, vpred, "hrot-čelo");
  const pavBoku = [];
  for (const sg of [-1, 1]) for (const S of stityBoku(sg, delta)) pavBoku.push([pavez(S, ven(sg), "hrot-bok"), sg]);
  const xKonecBoku = -delta - NA_BOK * W * Math.cos(alfa);

  let xDal;                                          // x, odkud pokračuje šik za hrotem
  const vysledek = { kusy, delta, alfa, eps: 0 };
  if (v === "A") {
    // střelci za svými pavézníky; sudličníci za hrotem; druhá řada pavéz přes jizbu
    for (const [k, sg] of pavBoku) { const n = ven(sg); muz(vyber(RUCNICE), k.x - ZA * n[0], k.z - dz - ZA * n[1], vpred, "stracence"); }
    const xS1 = Math.min(...kusy.filter((k) => k.cast === "stracence").map((k) => k.x)) - ZA;
    for (let i = 0; i < S1; i++) muz(SUDLICNIK, xS1, (i - (S1 - 1) / 2) * TESNE, vpred, "sudličníci1");
    const xP2 = xS1 - JIZBA;
    for (let i = 0; i < P2; i++) pavez([xP2 + OFF, (i - (P2 - 1) / 2) * W], vpred, "pavéznici2");
    xDal = xP2 - ZA;
  } else {
    // zadní řada uzavře lichoběžník (v rozích o kousek dál, aby se pavézníci nesbíhali); střelci a sudličníci za ní
    const stityZad = (eps) => Array.from({ length: P2 }, (_, i) => [xKonecBoku - eps, (i - (P2 - 1) / 2) * W]);
    let eps = 0;
    for (; eps < 1; eps += 0.01) {
      const zad = stityZad(eps).map((S) => osoba(S, vpred));
      if (pavBoku.every(([k]) => zad.every(([x, z]) => Math.hypot(k.x - x, k.z - dz - z) >= ODSTUP))) break;
    }
    const xZad = xKonecBoku - eps;
    vysledek.eps = eps;
    for (const S of stityZad(eps)) pavez(S, vpred, "hrot-zadek");
    const xR = xZad - OFF - ZA, rada = [...Array(STREL / 2).fill("s"), ...Array(S1).fill("d"), ...Array(STREL / 2).fill("s")];
    rada.forEach((c, i) => muz(c === "s" ? vyber(RUCNICE) : SUDLICNIK, xR, (i - (rada.length - 1) / 2) * TESNE, vpred, c === "s" ? "stracence" : "sudličníci1"));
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
    "Pavéza je široká 0,52 m (Met 29.158.595), pavézník ji drží asi 0,39 m před sebou. V rozích by se pavézníci sbíhali, proto boky začínají kousek za čelní řadou (a v B zadní řada kousek za koncem boků) – zepředu se pavézy pořád kryjí, v plánu je v rohu malý schod.",
    "Střelci a sudličníci se do hrotu nevejdou – v A stojí střelci za pavézníky boků a sudličníci za hrotem, v B všichni za zadní řadou. Rozestupy v sevřených řadách 0,6 m – odhad.",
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
