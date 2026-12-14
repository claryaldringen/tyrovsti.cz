// „Co se pak tkne pěších šikování bez vuzuov“: šik 100 a 500 pěších. Čistý JS.
// Souřadnice jako jinde: čelo k +x, divák na straně −z. Šik stojí („ať se zatnú … pevně státi“).

import { rng, vzoryHoufcu, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT } from "../vlckuv-heerzug/vojsko.js";

export const ROZ = 1.2;                 // m mezi muži v řadě – odhad
export const RAD = 1.4;                 // m mezi řadami – odhad
// m – „podál jako přes jizbu“ (Martin 2026-12-13): běžná jizba 13.–15. stol. měla 16–20 m², zpravidla čtvercová
// (archeologie zaniklých vsí na Moravě – Mstěnice, Bystřec, Pfaffenschlag), strana asi 4,5 m
export const JIZBA = 4.5;
export const PAVEZNIK = "pechota_halapartnik_N_paveza_stoji";   // stojí se štítem před sebou
export const SUDLICNIK = "pechota_halapartnik_M_sudlice";
export const RUCNICE = ["pechota_strelec_B_pistala_rameno_vzhuru", "pechota_strelec_C_pistala_rameno_vzhuru",
  "pechota_strelec_L_pistala_rameno_vzhuru", "pechota_kusinik_pistala_rameno_vzhuru"];

// sestava podle textu: stracence, první řada pavézníků a sudličníků, přes jizbu druhá, zbytek valný hauf
// Martin 2026-12-13: zkouška – pavézníků je 30 % šiku. Kromě dvou řad napřed stojí ostatní po bocích valného haufu
// („A ostatek pavézníkuov ať se zastrú s boku“ – u 500 výslovně, u 100 „týmž obyčejem“); valný hauf je o jeden
// sloupec z každé strany užší, takže i s nimi je široký jako druhá řada (při mnoha pavéznících víc sloupců z boku)
export const PODIL_PAVEZNIKU = 0.3;
// Varianty šiku (Martin 2026-12-13): 1 = stracence po dvou vedle sebe napřed po stranách; 2 = před každým střelcem
// ve stracencích pavézník, stracence tvoří šikmé boky hrotu – lichoběžník od první řady pavézníků k druhé
export const VARIANTA_SIKU = 2;
const SESTAVY = {
  pesi100: { n: 100, strac: 6, p1: 3, s1: 3, p2: 7, s2: 7, boky: true },
  pesi500: { n: 500, strac: 20, p1: 10, s1: 10, p2: 15, s2: 15, boky: true },
};

// pěší kus jako ve vojsko.js; stojí → px = x
// posun = { dx, dz } celého šiku; skupina = jméno skupiny pro scénář (podrobné jméno pak nese k.cast)
export function vyrobce(r, { dx = 0, dz = 0, skupina: posunSkupina = null } = {}) {
  const kusy = [];
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const pestre = (typ) => (NEPREBARVOVAT.test(typ) ? null : {
    kabat: r() < 0.35 ? null : vyber(PALETA_KABAT),
    nohavice: r() < 0.35 ? null : vyber(PALETA_NOHAVICE),
  });
  const pesak = (typ, x, z, skupina) => {
    x += dx + (r() - 0.5) * 0.15; z += dz + (r() - 0.5) * 0.15;
    const rot = (r() - 0.5) * 0.08, s = 0.96 + 0.08 * r(), faze0 = r();
    const k = { typ, x, y: 0, z, rot, s, faze0, barvy: pestre(typ), px: x, py: 0, pz: z, prot: rot, ujeto: 0, skupina, cast: skupina };
    if (posunSkupina) k.skupina = posunSkupina;
    kusy.push(k);
    return k;
  };
  return { kusy, pesak, vyber };
}

// moznosti: { dx, dz, skupina, paveznik (typ pavézníka – na pochodu chodící), r (náhoda) }
export function postavPesi(klic, { rozvrh }, seed = 1490, moznosti = {}) {
  const o = SESTAVY[klic];
  const r = moznosti.r || rng(seed + o.n);
  const { kusy, pesak, vyber } = vyrobce(r, moznosti);
  const PAV = moznosti.paveznik || PAVEZNIK;
  const rada = (n, x, typ, skupina) => { for (let c = 0; c < n; c++) pesak(typeof typ === "function" ? typ() : typ, x, (c - (n - 1) / 2) * ROZ, skupina); };
  const x1 = -RAD, x2 = x1 - JIZBA, x3 = x2 - RAD;
  rada(o.p1, 0, PAV, "pavéznici1");
  rada(o.s1, x1, SUDLICNIK, "sudličníci1");
  rada(o.p2, x2, PAV, "pavéznici2");
  rada(o.s2, x3, SUDLICNIK, "sudličníci2");

  // valný hauf: zbytek v sevřeném šiku; „ostatek pavézníkuov ať se zastrú s boku“ – pavézníci po jeho bocích
  const typyHaufu = vzoryHoufcu(rozvrh).flat().map((p) => p.typ);
  const pavStrac = VARIANTA_SIKU === 2 ? o.strac : 0;   // pavézníci před střelci
  const zbytek = o.n - o.strac - o.p1 - o.s1 - o.p2 - o.s2 - pavStrac;
  const naBok = o.boky ? Math.max(0, Math.round((PODIL_PAVEZNIKU * o.n - o.p1 - o.p2 - pavStrac) / 2)) : 0;   // na každé straně
  const w = o.p2 - (naBok ? 2 : 0), vHaufuCelkem = zbytek - 2 * naBok;
  const radBoku = Math.ceil(vHaufuCelkem / w), sloupcu = naBok ? Math.ceil(naBok / radBoku) : 0;
  const xh = x3 - 2 * RAD;
  let vHaufu = vHaufuCelkem;
  for (let ri = 0; vHaufu > 0; ri++) {
    const n = Math.min(w, vHaufu);
    rada(n, xh - ri * RAD, () => vyber(typyHaufu), "hauf");
    vHaufu -= n;
  }
  for (const strana of [-1, 1]) for (let i = 0; i < naBok; i++) {   // sloupce zevnitř ven, každý odpředu dozadu
    const sl = Math.floor(i / radBoku), ri = i % radBoku;
    pesak(PAV, xh - ri * RAD, strana * (((w - 1) / 2) * ROZ + ROZ * (1 + sl)), "boky");
  }

  if (VARIANTA_SIKU === 2) {
    // před každým střelcem pavézník; dvojice na šikmé hraně od první řady k druhé (vně o 2,5 rozestupu), střelec
    // za pavézníkem dovnitř; když se na hranu nevejdou po ROZ, jdou ve více řadách (další řada o 2 RAD dál do strany)
    const hw1 = ((o.p1 - 1) / 2) * ROZ, hw2 = ((o.p2 - 1) / 2) * ROZ, n = o.strac / 2;
    const A = [0, hw1 + 2.5 * ROZ], B = [x2, hw2 + 2.5 * ROZ], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ven = [d[1], -d[0]];
    const rad = Math.ceil((n * ROZ) / L), naRadu = Math.ceil(n / rad), krok = L / naRadu;
    for (const strana of [-1, 1]) for (let i = 0; i < n; i++) {
      const ri = Math.floor(i / naRadu), t = ((i % naRadu) + 0.5) * krok;
      const px = A[0] + d[0] * t, pz = A[1] + d[1] * t + ri * 2 * RAD;   // další řada dvojic o 2 RAD dál do strany
      pesak(PAV, px, strana * pz, "stracence-pavéznici");
      pesak(vyber(RUCNICE), px - ven[0] * RAD, strana * (pz - ven[1] * RAD), "stracence");
    }
  } else {
    // stracence s ručnicemi napřed po stranách, po dvou vedle sebe
    const kraj = Math.max(((w - 1) / 2) * ROZ + sloupcu * ROZ, ((o.p1 - 1) / 2) * ROZ) + 2.5;
    for (const strana of [-1, 1]) {
      for (let i = 0; i < o.strac / 2; i++) pesak(vyber(RUCNICE), 0.5 - Math.floor(i / 2) * RAD, strana * (kraj + (i % 2) * ROZ), "stracence");
    }
  }

  const xs = kusy.map((k) => k.x), zs = kusy.map((k) => k.z);
  const obrys = { x0: Math.max(...xs) + 3, x1: Math.min(...xs) - 3, z0: Math.min(...zs) - 3, z1: Math.max(...zs) + 3 };
  return { kusy, jednotky: [], obrys, sestava: o, zbytek, radBoku };
}

// šik stojí: kusy se nehýbou, kamera stojí. Martin 2026-12-14: pěší normálně stojí, ne zastavení v kroku – kdo nemá
// stojící model (*_stoji), stojí v klidovém postoji chůze (k.stoji, Dav: nohy u sebe, ruce nekmitají)
export const stani = (popis) => (st) => {
  for (const k of st?.kusy || []) k.stoji = true;
  return { vlastni: true, staticke: true, ujeto: 0, popis, update() {} };
};

const skupina = (st, jm) => st.kusy.filter((k) => k.skupina === jm);
const stred = (ks) => ({ x: Math.max(...ks.map((k) => k.x)) + 0.5, z: ks.reduce((a, k) => a + k.z, 0) / ks.length });
const popisky = (st, fmt) => {
  const o = st.sestava, vlevo = skupina(st, "stracence").filter((k) => k.z < 0);
  const L = (jm, html) => ({ html, ...stred(skupina(st, jm)) });
  return [
    L("pavéznici1", `<b>${o.p1} pavézníci</b> napřed`),
    L("sudličníci1", `<b>${o.s1} sudličníci</b>`),
    L("pavéznici2", `<b>${o.p2} pavézníků</b> přes jizbu`),
    L("sudličníci2", `<b>${o.s2} sudličníků</b>`),
    L("hauf", `<b>valný hauf</b> ${fmt(skupina(st, "hauf").length)}`),
    { html: `<b>stracence</b> ${o.strac / 2} + ${o.strac / 2} s ručnicemi`, ...stred(vlevo) },
  ];
};
const vypis = (st, fmt) => {
  const o = st.sestava;
  return [
    VARIANTA_SIKU === 2 ? `<b>Stracence:</b> ${o.strac / 2} + ${o.strac / 2} s ručnicemi, před každým pavézník – boky hrotu` : `<b>Stracence:</b> ${o.strac / 2} + ${o.strac / 2} s ručnicemi napřed po stranách`,
    `<b>Napřed:</b> ${o.p1} pavézníků, za nimi ${o.s1} sudličníků`,
    `<b>Přes jizbu:</b> ${o.p2} pavézníků, za nimi ${o.s2} sudličníků`,
    `<b>Valný hauf:</b> ${fmt(skupina(st, "hauf").length)} pěších${o.boky ? `, z boku ${skupina(st, "boky").length} pavézníků` : ""}`,
    `<b>Celkem ${fmt(st.kusy.length)} pěších</b>`,
  ];
};
const SPOLECNE = [
  VARIANTA_SIKU === 2
    ? "Zatím bez modelu je „dříví praporečné“ (žerdě korouhví sklopené přes pavézníky). Pavézky stracenců („dej šest s pavézkami napřed v stracencích s ručnicemi“) tu nesou pavézníci před střelci."
    : "Pavézky stracenců a „dříví praporečné“ (žerdě korouhví sklopené přes pavézníky) zatím bez modelu.",
  VARIANTA_SIKU === 2
    ? "Vzdálenost „jako přes jizbu“ postavena 4,5 m – běžná jizba 13.–15. století měla 16–20 m² (archeologie zaniklých vsí); rozestup v řadě 1,2 m a mezi řadami 1,4 m – odhad. Před každým střelcem ve stracencích stojí pavézník a stracence tvoří šikmé boky hrotu – lichoběžník od první řady pavézníků k druhé (tvar Vlček neuvádí, odhad)."
    : "Vzdálenost „jako přes jizbu“ postavena 4,5 m – běžná jizba 13.–15. století měla 16–20 m² (archeologie zaniklých vsí); rozestup v řadě 1,2 m a mezi řadami 1,4 m – odhad. Stracence stojí po dvou vedle sebe napřed po stranách – tvar Vlček neuvádí.",
  "Pavézníci stojí se štítem před sebou, sudličníci a kopiníci ve stojících modelech; ostatní postavy stojí v klidovém postoji chůze (nohy u sebe).",
];

export const PESI_100 = {
  pocet: "pesi100",
  nazev: "Pěší 100",
  titulek: "„Když máš sto pěších zpraviti“ – pavézníci, sudličníci a stracence s ručnicemi",
  citat: "Když máš sto pěších zpraviti, dej šest s pavézkami napřed v stracencích s ručnicemi, kdyžby ručnic neměli, ale s kušemi. Dej po nich tři pavezníky napřed a tři sudličníky za nimi; pak sedm pavézníkuov za nimi podál jako přes jizbu. Opět za nimi sudličníky; a za nimi dříví praporečné má býti pochýleno přes pavézníky, aby na ně jízdní nemohli dojíti bez škody. It. týmž obyčejem tři sta nebo čtyři sta.",
  poznamky: [
    ...SPOLECNE,
    "Kolik sudličníků stojí za sedmi pavézníky, Vlček neuvádí („Opět za nimi sudličníky“) – postaveno 7, jako u 500 („tolikéž“).",
    `Pavézníků je 30 % šiku (odhad): kromě deseti v řadách napřed${VARIANTA_SIKU === 2 ? " a šesti před střelci" : ""} stojí dalších ${VARIANTA_SIKU === 2 ? 14 : 20} po bocích valného haufu, jako u 500 („A ostatek pavézníkuov ať se zastrú s boku“).`,
    "Zbylých 54 pěších stojí vzadu jako valný hauf (u 500 „před valním haufem“) – jeho tvar a složení Vlček neuvádí: sevřený šik, i s pavézníky z boku široký jako druhá řada, pěší jako v houfcích Heerzugu (odhad).",
  ],
  postav: (data) => postavPesi("pesi100", data),
  pohyb: stani(),
  vypis, popisky,
};

export const PESI_500 = {
  pocet: "pesi500",
  nazev: "Pěší 500",
  titulek: "„It. pět set týmž během“ – pavézníci, sudličníci, stracence a valný hauf",
  citat: "It. pět set týmž během: vezmi 20 pěších v stracence s ručnicemi, nemají-li ručnic, ale s kušemi; deset pavézníkuov před valním haufem, a za nimi deset sudličníkuov; a za těmi podále přes jizbu 15 pavézníkuov, a za nimi opět tolikéž sudličníkuov, anebo s oštípy, a dřěví praporcčué holé bez praporcuov ať též přes pavézniky pochýleno jest a tuze v temi drží, pro jízdné, kdyby na pěší třeli, aby jim tím dřívím odepřeli. Než ať se nepotýkají jdúce s jízdnými, než ať se zatnú, aby se oni ustrčili a mohli pevně státi. A kdyžby již nemohli rozraziti, teprve předse na ně šikem, ažby pak jízdní prchli. A ostatek pavézníkuov ať se zastrú s boku jakž mohú. A kdyžby jízdní nemohli na ně doraziti a prchli, teprv za nimi aby hnuli. A ti střelci, kteříž budú za pavézníky, aby jim stříleli koně před potkáním i po potkání. A tak více-li bude pěších, více dávaj v stracence, tiem během jakož napřed psáno stojí.",
  poznamky: [
    ...SPOLECNE,
    "Zbylých 304 pěších stojí vzadu jako valný hauf – jeho tvar a složení Vlček neuvádí: sevřený šik, pěší jako v houfcích Heerzugu (odhad).",
    `„A ostatek pavézníkuov ať se zastrú s boku“ – kolik jich je, Vlček neuvádí: pavézníků je celkem 30 % šiku (odhad), ${VARIANTA_SIKU === 2 ? 106 : 126} jich stojí po bocích valného haufu, ve třech sloupcích z každé strany.`,
    "Kde přesně stojí „střelci, kteříž budú za pavézníky“, Vlček neuvádí – jsou ve valném haufu.",
  ],
  postav: (data) => postavPesi("pesi500", data),
  pohyb: stani(),
  vypis, popisky,
};
