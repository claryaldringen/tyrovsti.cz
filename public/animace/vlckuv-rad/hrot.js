// Scény Pěší 100 a Pěší 500 – výklady šiku vedle sebe (Martin 2026-12-14: všechny varianty, co jsme prošli;
// zadní část – 7 + 7 přes jizbu, kopiníci, nalepený hauf, boky zastřené pavézami – všude stejná). Každý výklad ve
// dvou čteních „dej šest s pavézkami napřed v stracencích“ vedle sebe: a – šest dohromady (3 + 3), b – šest v každém
// stracenci (6 + 6; Martin: 3 a A6 je stejná formace, jen jiný výklad počtu mužů ve stracencích).
// Martin 2026-12-14: „Jak jsme vyrobili Pěší 100, tak přesně stejně udělej Pěší 500“ – stejné výklady, jen počty
// podle Vlčka: 20 ve stracencích (a 10 + 10, b 20 + 20), napřed 10 + 10, přes jizbu 15 + 15 a 15 kopiníků.
//   1 – stracence napřed po stranách (první výklad v pesi.js); Martin 2026-12-14: pavézníci čela k sobě, sudličníci
//       hned za nimi, střelci stracenců vedle sebe v jedné řadě, ať mají co největší pokrytí palby;
//   2 – jako 1, jen před každým střelcem jeho pavézník (dřív volný šik se šikmými boky, pesi.js);
//   3 – pavézy hranou k hraně, hrot otevřený dozadu, křídla 45° u čela, střelci za pavézníky hledí ven z křídla
//       (Martin: jako liniové formace – střílejí všichni současně; dřív A6, ve 3a boky metr za čelem, střelci dopředu).
// Zrušené: uzavřený lichoběžník B a křídla po třech skoro napříč A (Martin 2026-12-14).
// Pavéza 0,52 m (Met 29.158.595), pavézník ji drží 0,39 m před sebou a trochu vlevo. Šik pro opeření a pěší při
// jízdě staví postavSikPesich – Martin 2026-12-14 vybral výklad 3a. Čistý JS.

import { rng, vzoryHoufcu, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT } from "../vlckuv-heerzug/vojsko.js";
import { stani, PESI_100, PESI_500, PAVEZNIK, SUDLICNIK, RUCNICE, JIZBA, ROZ } from "./pesi.js";
import { CESKY } from "./texty.js";

// „dříví praporečné“ – kopiník. Martin 2026-12-13: drží kopí jako pikenýr (předloha pikenyr_vzor_vypad.jpg) – výpad,
// pata kopí v zemi u zadní nohy (0,59 m za ním), kopí 3,78 m pod 37,5° míří hrotem na trup jezdce (2,3 m) a o 1,8°
// doprava do mezery mezi zástupy, kudy jde pod lokty sudličníků a mezi rameny pavézníků. Kopiník proto stojí o 0,2 m
// vpravo od zástupu a sudličníci před ním stojí s rukama u těla (s chodícím by kopí neprošlo). Mezery jen 2–3 cm –
// bez rozptylu velikosti. Hauf hned za kopiníky, 0,8 m (blíž nejde kvůli zadní noze výpadu).
const DREVCE = "pechota_halapartnik_M_kopi_stoji", SUDLICNIK_STOJ = "pechota_halapartnik_M_sudlice_stoji";
const ZA_KOPINIKY = 0.8, KOPINIK_VPRAVO = 0.2;
const KOPI = { pata: 0.59, vpravo: 0.005, vybocka: (1.8 * Math.PI) / 180, sklon: (37.5 * Math.PI) / 180, odstup: 0.25 };   // m

const W = 0.52, OFF = 0.39, LEV = 0.06;   // m – šířka pavézy; střed štítu před postavou a vlevo od ní
const ZA = 0.6;                           // m – člověk za člověkem – odhad
const ODSTUP = 0.45;                      // m – nejmenší odstup lidí v rohu hrotu
// naKridlo = pavézníků ve stracenci (křídle, boku hrotu), strelcu = střelců celkem; alfa = úhel boků od směru dozadu
// (45° je nejvíc, kdy se střelci za pavézníky ještě vejdou); navic = [o kolik dál do strany, o kolik dozadu] než
// nejmenší odsun (Martin u A6: „ještě trochu více do stran a dozadu“, pak střelce „zase trochu blíž ke středu“ – do
// strany nic navíc, dozadu zůstává); x, z = kde varianta stojí – v plánu řádek na výklad, a vlevo, b vpravo (čelo
// hledí doleva, b o xb dál dozadu, řádky v z); Martin 2026-12-14: od sebe aspoň 12 m, ať je jasné, kdo patří ke
// kterému útvaru. strac = střelců ve stracencích podle Vlčka (čtení a; v b tolik v každém stracenci)
const vyklady = (strac, xb, [z1, z2, z3]) => ({
  "1a": { nazev: "stracence napřed", stracence: "napred", naKridlo: 0, strelcu: strac, x: 0, z: z1 },
  "1b": { nazev: "stracence napřed", stracence: "napred", naKridlo: 0, strelcu: 2 * strac, x: xb, z: z1 },
  "2a": { nazev: "pavézník před střelcem", stracence: "napred", naKridlo: strac / 2, strelcu: strac, x: 0, z: z2 },
  "2b": { nazev: "pavézník před střelcem", stracence: "napred", naKridlo: strac, strelcu: 2 * strac, x: xb, z: z2 },
  "3a": { nazev: "hrot 45°", naKridlo: strac / 2, alfa: 45, navic: [0, 0.5], x: 0, z: z3 },
  "3b": { nazev: "hrot 45°", naKridlo: strac, alfa: 45, navic: [0, 0.5], x: xb, z: z3 },
});
// sestavy podle Vlčka: n pěších; p1 pavézníků napřed a hned za nimi tolik sudličníků; p2 pavézníků přes jizbu a za
// nimi tolik sudličníků („opět tolikéž“) a kopiníků (jeden na zástup); pavezky – Vlček stracencům dává pavézky (jen
// u 100: „dej šest s pavézkami napřed v stracencích“)
const SESTAVY = {
  pesi100: { n: 100, p1: 3, p2: 7, pavezky: true, varianty: vyklady(6, -30, [37, 0, -29]) },
  // výklady 500 jsou mnohem širší (v 1b a 2b 20 střelců na stranu po 1,2 m) a hlubší (hauf ~21 m): řádky od sebe
  // asi 15 m jako u 100, b o 50 m dál (asi 27 m mezera) – v plánu se popisky a a b nepřekrývají ani na 1280 × 720
  pesi500: { n: 500, p1: 10, p2: 15, pavezky: false, varianty: vyklady(20, -50, [76, 0, -56]) },
};

const vlevo = (n) => [n[1], -n[0]];

function postavVariantu(o, v, data, r) {
  const V = o.varianty[v], NA_BOK = V.naKridlo, STREL = V.strelcu ?? 2 * NA_BOK, kusy = [], mista = [];
  const { p1: P1, p2: P2 } = o;
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const pestre = (typ) => (NEPREBARVOVAT.test(typ) ? null : {
    kabat: r() < 0.35 ? null : vyber(PALETA_KABAT), nohavice: r() < 0.35 ? null : vyber(PALETA_NOHAVICE) });
  // člověk v (x, z) hledí ve směru n; volny = drobná náhoda v poloze (stracence); pevna = bez rozptylu velikosti
  const muz = (typ, x, z, n, cast, volny = false, pevna = false) => {
    if (volny) { x += (r() - 0.5) * 0.15; z += (r() - 0.5) * 0.15; }
    mista.push([x, z]);
    const rot = Math.atan2(-n[1], n[0]) + (volny ? (r() - 0.5) * 0.08 : 0), X = x + V.x, Z = z + V.z;
    const k = { typ, x: X, y: 0, z: Z, rot, s: pevna ? 1 : 0.96 + 0.08 * r(), faze0: r(), barvy: pestre(typ), px: X, py: 0, pz: Z, prot: rot, ujeto: 0, varianta: v, cast };
    kusy.push(k);
    return k;
  };
  // pavézník tak, aby střed jeho pavézy byl v S a pavéza hleděla ve směru n
  const osoba = (S, n) => { const l = vlevo(n); return [S[0] - OFF * n[0] - LEV * l[0], S[1] - OFF * n[1] - LEV * l[1]]; };
  const pavez = (S, n, cast, pevna = false) => { const [x, z] = osoba(S, n); return muz(PAVEZNIK, x, z, n, cast, false, pevna); };
  const vpred = [1, 0];
  const vysledek = { kusy, naKridlo: NA_BOK, strelcu: STREL, mezera: 0, zpet: 0, alfa: 0 };
  let xP2;                                           // x pavézníků druhé řady

  {
    // pavézy hranou k hraně, aby jejich průmět na zem tvořil lichoběžník (Martin 2026-12-13): čelo P1 pavéz, boky
    // po NA_BOK pavézách šikmo dozadu (1 a 2: bez boků – pavézníci čela k sobě, sudličníci hned za nimi, stracence
    // napřed po stranách)
    const KRIDEL = V.alfa ? NA_BOK : 0, alfa = ((V.alfa ?? 0) * Math.PI) / 180, kraj = (P1 * W) / 2;
    const cela = Array.from({ length: P1 }, (_, i) => [0, (i - (P1 - 1) / 2) * W]);
    const smer = (sg) => [-Math.cos(alfa), sg * Math.sin(alfa)], ven = (sg) => [Math.sin(alfa), sg * Math.cos(alfa)];
    // bok začíná od kraje čela, o g do strany a o zpet dozadu
    const stityBoku = (sg, g, zpet) => Array.from({ length: KRIDEL }, (_, j) => { const d = smer(sg), t = W / 2 + j * W; return [-zpet + d[0] * t, sg * (kraj + g) + d[1] * t]; });
    // Martin 2026-12-13: nejmenší rozestupy, při kterých zůstane Vlčkův popis – „tři pavezníky napřed a tři
    // sudličníky za nimi“ (u 500 deset a deset) hned za pavézníky čela, střelci za pavézníky boků. Křídla v úrovni
    // čela, odsunutá do strany (Martin: hrot nemá odskakovat dopředu)
    const celoOs = cela.map((S) => osoba(S, vpred)), sudl = celoOs.map(([x, z]) => [x - ZA, z]);
    const boky = (g, zpet) => [-1, 1].flatMap((sg) => stityBoku(sg, g, zpet).map((S) => ({ S, sg, P: osoba(S, ven(sg)) })));
    const strelci = (b) => b.map(({ P, sg }) => { const n = ven(sg); return [P[0] - ZA * n[0], P[1] - ZA * n[1]]; });
    const daleko = (body) => body.every((p, i) => body.slice(i + 1).every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) >= ODSTUP));
    let g = 0, zpet = 0;
    if (KRIDEL) {
      for (; g < 2.5; g += 0.01) { const b = boky(g, 0); if (daleko([...celoOs, ...sudl, ...b.map((o) => o.P), ...strelci(b)])) break; }
      g += V.navic[0]; zpet = V.navic[1];            // a ještě o kus dál do strany a dozadu (navic)
    }
    for (const S of cela) pavez(S, vpred, "hrot-čelo");
    for (const [x, z] of sudl) muz(SUDLICNIK_STOJ, x, z, vpred, "sudličníci1");   // stojí (Martin 2026-12-14: ne v kroku)
    const b = boky(g, zpet);
    for (const { S, sg } of b) pavez(S, ven(sg), "hrot-bok");
    // střelci hned za svými pavézníky, hledí jako jejich pavézník – ven z křídla, střílejí všichni naráz
    b.forEach(({ sg }, i) => { const [x, z] = strelci(b)[i]; muz(vyber(RUCNICE), x, z, ven(sg), "stracence"); });
    xP2 = sudl[0][0] - JIZBA;                        // druhá řada přes jizbu za sudličníky
    Object.assign(vysledek, { mezera: g, zpet, alfa });
  }

  // zadní část – všude stejná (Martin 2026-12-13: zbytek haufu nalepený na 7 sudličníků – za každým pavézníkem
  // druhé řady sudličník, za ním dřevce a pak řady haufu po sedmi, vše člověk za člověkem; pavéz po bocích tolik,
  // ať zcela zastřou boky; u 500 po patnácti)
  const p2 = Array.from({ length: P2 }, (_, i) => [xP2 + OFF, (i - (P2 - 1) / 2) * W]);
  const p2Os = p2.map((S) => osoba(S, vpred));
  for (const S of p2) pavez(S, vpred, "pavéznici2", true);
  const xS2 = p2Os[0][0] - ZA;
  for (const [, z] of p2Os) muz(SUDLICNIK_STOJ, xS2, z, vpred, "sudličníci2", false, true);
  for (const [, z] of p2Os) muz(DREVCE, xS2 - ZA, z + KOPINIK_VPRAVO, vpred, "dřevce", false, true);
  const sloupce = p2Os.map(([, z]) => z), x0 = xS2 - ZA - ZA_KOPINIKY, xPred = xP2 + OFF;
  const delkaBoku = (rad) => Math.ceil((xPred - (x0 - (rad - 1) * ZA - 0.3)) / W);   // pavéz na bok – až kus za poslední řadu
  const zbytek = o.n - 2 * P1 - 2 * NA_BOK - STREL - 3 * P2;   // bez pavézníků a sudličníků čela, stracenců, řady přes jizbu a kopiníků
  let rad = 1, naBok = delkaBoku(1), vHaufu = zbytek - 2 * naBok;
  while (vHaufu > rad * P2) { rad++; naBok = delkaBoku(rad); vHaufu = zbytek - 2 * naBok; }
  const typyHaufu = vzoryHoufcu(data.rozvrh).flat().map((p) => p.typ), hauf = [];
  for (let i = 0; i < vHaufu; i++) {
    const ri = Math.floor(i / P2), c = i % P2, nRada = Math.min(P2, vHaufu - ri * P2), c0 = Math.floor((P2 - nRada) / 2);
    hauf.push([x0 - ri * ZA, sloupce[c0 + c]]);
  }
  // první řada bez rozptylu velikosti; kdo má stojící model, stojí v něm (sudličník)
  for (const [x, z] of hauf) { const t = vyber(typyHaufu); muz(t === SUDLICNIK ? SUDLICNIK_STOJ : t, x, z, vpred, "hauf", false, x === x0); }
  // pavézy boků hledí ven, od úrovně čelní řady dozadu; co nejblíž, aby nikdo nestál v nikom
  const vnitrni = [...mista];
  // kopí krajního zástupu vpravo jde podél pravých bočních pavézníků – ti stojí od něj aspoň KOPI.odstup do strany
  const kopiVpravo = Math.max(...sloupce) + KOPINIK_VPRAVO + KOPI.vpravo, pataX = xS2 - ZA - KOPI.pata;
  const vKopi = ([x, z]) => {
    const s = x - pataX, h = s * Math.tan(KOPI.sklon), d = Math.hypot(s, h);
    return s > 0 && d < 3.78 && h > 0.1 && h < 1.85 && Math.abs(z - kopiVpravo - s * Math.tan(KOPI.vybocka)) < KOPI.odstup;
  };
  const stityBokuHaufu = (sg, zS) => Array.from({ length: naBok }, (_, j) => [xPred - W / 2 - j * W, sg * zS]);
  let vnejsi = ((P1 - 1) / 2) * ROZ;
  for (const sg of [-1, 1]) {
    let zS = (P2 * W) / 2;
    while (!stityBokuHaufu(sg, zS).every((S) => { const P = osoba(S, [0, sg]); return !vKopi(P) && vnitrni.every(([x, z]) => Math.hypot(P[0] - x, P[1] - z) >= ODSTUP); })) zS += 0.01;
    for (const S of stityBokuHaufu(sg, zS)) { pavez(S, [0, sg], "boky"); vnejsi = Math.max(vnejsi, Math.abs(osoba(S, [0, sg])[1])); }
  }
  if (V.stracence === "napred") {
    // stracence s ručnicemi napřed po stranách (v 1 pavézky nesou sami); Martin 2026-12-14: všichni vedle sebe v jedné
    // řadě, po 1,2 m (odhad) – nikdo nikomu nestojí v ráně a palba pokryje co nejširší pruh před šikem; ve 2 před
    // každým střelcem jeho pavézník, člověk před člověkem
    const kraj = vnejsi + 2.5;
    for (const sg of [-1, 1]) for (let i = 0; i < STREL / 2; i++) {
      const k = muz(vyber(RUCNICE), 0.5, sg * (kraj + i * ROZ), vpred, "stracence", true);
      if (NA_BOK) muz(PAVEZNIK, k.x - V.x + ZA, k.z - V.z, vpred, "hrot-bok");
    }
  }
  vysledek.naBokHaufu = naBok; vysledek.vHaufu = vHaufu;
  return vysledek;
}

// šik na pochodu: chodící postavy místo stojících (pavézník nese pavézu u boku, kopiník kopí vzhůru)
const NA_POCHODU = { [PAVEZNIK]: "pechota_halapartnik_N_paveza", [SUDLICNIK_STOJ]: SUDLICNIK, [DREVCE]: "pechota_halapartnik_M_kopi" };

// Jeden šik sestavy klic (pesi100 / pesi500) ve výkladu vyklad – opeření jízdy a pěší při jízdě (Martin 2026-12-14:
// výklad 3a). Postavený jako výklad ve scéně Pěší 100 / 500, jen v počátku: čelo k +x (pavézy čela v x = 0), napříč
// z kolem 0. moznosti = { r (náhoda), skupina (jméno pro scénář; místo v šiku nese k.cast), dz (posun napříč),
// paveznik (typ pavézníka místo stojícího), pochod (šik táhne: všichni hledí dopředu a jdou, NA_POCHODU) }
export function postavSikPesich(klic, vyklad, data, { r = rng(1490 + 333), skupina = null, dz = 0, paveznik = null, pochod = false } = {}) {
  const o = SESTAVY[klic];
  const v = postavVariantu({ ...o, varianty: { [vyklad]: { ...o.varianty[vyklad], x: 0, z: dz } } }, vyklad, data, r);
  for (const k of v.kusy) {
    if (pochod) { k.typ = NA_POCHODU[k.typ] || k.typ; k.rot = k.prot = 0; }
    if (paveznik && /_paveza/.test(k.typ)) k.typ = paveznik;
    if (skupina) k.skupina = skupina;
  }
  const xs = v.kusy.map((k) => k.x), zs = v.kusy.map((k) => k.z);
  return { ...v, jednotky: [], obrys: { x0: Math.max(...xs) + 3, x1: Math.min(...xs) - 3, z0: Math.min(...zs) - 3, z1: Math.max(...zs) + 3 } };
}

function postavVyklady(o, data, seed = 1490) {
  // každá varianta má vlastní náhodu – přidání další nezmění vzhled ostatních
  const varianty = Object.fromEntries(Object.keys(o.varianty).map((v, i) => [v, postavVariantu(o, v, data, rng(seed + 333 + 17 * i))]));
  const kusy = Object.values(varianty).flatMap((x) => x.kusy), xs = kusy.map((k) => k.x), zs = kusy.map((k) => k.z);
  return { kusy, jednotky: [], varianty, obrys: { x0: Math.max(...xs) + 3, x1: Math.min(...xs) - 3, z0: Math.min(...zs) - 3, z1: Math.max(...zs) + 3 } };
}

const stupne = (a) => Math.round((a * 180) / Math.PI);
const mnozne = (n, dva, pet) => `${n} ${n < 5 ? dva : pet}`;
const strac = (x) => `${x.strelcu / 2} + ${x.strelcu / 2}`;
const PREDEK = {
  1: (o, x) => `${mnozne(o.p1, "pavézníci", "pavézníků")} hranou k hraně a hned za nimi ${mnozne(o.p1, "sudličníci", "sudličníků")}; stracence ${strac(x)} střelců napřed po stranách vedle sebe v řadě, ${o.pavezky ? "pavézky nesou sami" : "bez pavézníků"}`,
  2: (o, x) => `${mnozne(o.p1, "pavézníci", "pavézníků")} hranou k hraně a hned za nimi ${mnozne(o.p1, "sudličníci", "sudličníků")}; stracence ${strac(x)} střelců napřed po stranách vedle sebe v řadě, před každým pavézník`,
  3: (o, x) => `hrot ${mnozne(o.p1, "pavézníci", "pavézníků")} a ${mnozne(o.p1, "sudličníci", "sudličníků")}; v každém stracenci ${mnozne(x.naKridlo, "pavézníci", "pavézníků")} a za nimi ${mnozne(x.naKridlo, "střelci", "střelců")} (křídla ${90 - stupne(x.alfa)}° dozadu)`,
};
// scéna s výklady vedle sebe: postav, výpis (na stránce se neukazuje) a popisky podle sestavy
const scena = (klic) => {
  const o = SESTAVY[klic], PORADI = Object.keys(o.varianty);
  return {
    postav: (data, seed) => postavVyklady(o, data, seed),
    pohyb: stani(),
    vypis: (st) => PORADI.map((v) => {
      const x = st.varianty[v], pav = x.kusy.filter((k) => k.typ === PAVEZNIK).length;
      return `<b>${v}:</b> ${PREDEK[v[0]](o, x)}; přes jizbu ${o.p2} + ${o.p2}; za sudličníky ${o.p2} kopiníků a valný hauf ${x.vHaufu}; po bocích ${2 * x.naBokHaufu} pavézníků (celkem ${pav})`;
    }).concat([`<b>V každém šiku ${o.n} pěších</b>`]),
    // štítek na straně k divákovi (−z): v celku visí nad variantou, v plánu je pod ní – nezasahuje do sousední
    popisky: (st, _fmt, tr = CESKY) => PORADI.map((v) => {
      const ks = st.varianty[v].kusy, xs = ks.map((k) => k.x);
      return { html: `<b>${v}</b> – ${tr(o.varianty[v].nazev)}, ${strac(st.varianty[v])}`, x: (Math.max(...xs) + Math.min(...xs)) / 2, z: Math.min(...ks.map((k) => k.z)) - 2 };
    }),
  };
};
export const PESI_100_VARIANTY = {
  ...PESI_100,
  titulek: "„Když máš sto pěších zpraviti“ – výklady šiku vedle sebe, stracence 3 + 3 a 6 + 6",
  poznamky: [
    "Výklady, které jsme prošli, stojí vedle sebe, každý ve dvou čteních „dej šest s pavézkami napřed v stracencích“: šest dohromady (a, 3 + 3) a šest v každém stracenci (b, 6 + 6). Všechny mají pavézy hranou k hraně, aby jejich průmět na zem tvořil lichoběžník. Zadní část je u všech stejná (Martin). Pavézky stracenců („dej šest s pavézkami napřed v stracencích s ručnicemi“) nesou v 1 střelci sami, v ostatních pavézníci před střelci. V 1 a 2 stojí střelci stracenců vedle sebe po 1,2 m (odhad).",
    "Kolik sudličníků stojí za sedmi pavézníky, Vlček neuvádí („Opět za nimi sudličníky“) – postaveno 7, jako u 500 („tolikéž“). Pavéz po bocích haufu je tolik, aby boky zcela zastřely („A ostatek pavézníkuov ať se zastrú s boku“). Za sudličníky stojí kopiníci (kopí 3,78 m, výpad jako pikenýr) místo dříví praporečného.",
    "Vzdálenost „přes jizbu“ je 4,5 m – běžná jizba 13.–15. století měla 16–20 m² (archeologie zaniklých vsí). Pavéza je široká 0,52 m (Met 29.158.595), pavézník ji drží asi 0,39 m před sebou.",
  ],
  ...scena("pesi100"),
};
export const PESI_500_VARIANTY = {
  ...PESI_500,
  titulek: "„It. pět set týmž během“ – výklady šiku vedle sebe, stracence 10 + 10 a 20 + 20",
  poznamky: [
    "Výklady jako u Pěší 100 stojí vedle sebe, každý ve dvou čteních „vezmi 20 pěších v stracence s ručnicemi“: dvacet dohromady (a, 10 + 10) a dvacet v každém stracenci (b, 20 + 20). Zadní část je u všech stejná (Martin). Pavézky stracenců u 500 Vlček nezmiňuje – v 1 stojí střelci bez pavézníků, ve 2 a 3 má každý střelec svého pavézníka jako u 100. V 1 a 2 stojí střelci stracenců vedle sebe po 1,2 m (odhad).",
    "Za patnácti pavézníky přes jizbu stojí patnáct sudličníků („a za nimi opět tolikéž sudličníkuov“) a za nimi kopiníci (kopí 3,78 m, výpad jako pikenýr) místo „dřěví praporcčué“, jeden na zástup jako u 100. Pavéz po bocích haufu je tolik, aby boky zcela zastřely („A ostatek pavézníkuov ať se zastrú s boku“).",
    "Vzdálenost „přes jizbu“ je 4,5 m – běžná jizba 13.–15. století měla 16–20 m² (archeologie zaniklých vsí). Pavéza je široká 0,52 m (Met 29.158.595), pavézník ji drží asi 0,39 m před sebou.",
  ],
  ...scena("pesi500"),
};
