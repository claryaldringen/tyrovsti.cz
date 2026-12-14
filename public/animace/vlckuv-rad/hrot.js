// Scéna Pěší 100 – výklady šiku pro sto pěších vedle sebe (Martin 2026-12-14: všechny varianty, co jsme prošli;
// přední část jak tehdy byla, zadní část – 7 + 7 přes jizbu, kopiníci, nalepený hauf, boky zastřené pavézami –
// všude stejná jako teď).
//   1 – stracence napřed po stranách, volný šik (první výklad v pesi.js);
//   2 – pavézník před každým střelcem, stracence tvoří šikmé boky od první řady k druhé, volný šik (pesi.js);
//   3 – pavézy hranou k hraně, hrot otevřený dozadu, boky po 3 pavézách 45°, střelci uvnitř; boky začínají asi metr
//       za čelem, aby se za čelo vešli tři sudličníci (hrot „odskakuje“);
//   B – boky dosednou na řadu 7 pavéz a lichoběžník uzavřou, jizba zmizí; střelci se dovnitř nevejdou – stojí za ní
//       (Martin: nefunguje, zrušena – ukazuje se jen pro srovnání);
//   A – stracence rozvinuté na křídlech, po třech (Martin: jako liniové formace – střílejí všichni současně);
//   A6 – po šesti na každém křídle, křídla sklopená na 45°.
// Pavéza 0,52 m (Met 29.158.595), pavézník ji drží 0,39 m před sebou a trochu vlevo. Šik pro opeření a pěší při
// jízdě staví dál postavPesi (pesi.js). Čistý JS.

import { rng, vzoryHoufcu, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT } from "../vlckuv-heerzug/vojsko.js";
import { stani, PESI_100, PAVEZNIK, SUDLICNIK, RUCNICE, JIZBA, ROZ, RAD } from "./pesi.js";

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
const N = 100, P1 = 3, P2 = 7, S1 = 3, S2 = 7;
// naKridlo = pavézníků ve stracenci (křídle, boku hrotu), strelcu = střelců celkem; alfa = úhel boků od směru dozadu;
// x, z = kde varianta stojí – v plánu dvě řady po třech, čtou se zleva doprava (čelo hledí doleva)
// A: křídla skoro napříč, jen mírně dozadu (odhad). Martin 2026-12-13: A6 – „dej šest s pavézkami napřed v stracencích“
// čteno jako šest v každém stracenci, křídla sklopená k druhé řadě – 45° je nejvíc, kdy se střelci za pavézníky ještě
// vejdou. navic = [o kolik dál do strany, o kolik dozadu] než nejmenší odsun (Martin: u A6 „ještě trochu více do stran
// a dozadu“, pak střelce „zase trochu blíž ke středu“ – do strany nic navíc, dozadu zůstává)
const VARIANTY = {
  1: { nazev: "stracence napřed", volny: true, stracence: "napred", naKridlo: 0, strelcu: 6, x: 0, z: 9 },
  2: { nazev: "pavézník před střelcem", volny: true, stracence: "sikmo", naKridlo: 3, x: -20, z: 9 },
  3: { nazev: "hrot 45°", naKridlo: 3, alfa: 45, odskok: true, x: -40, z: 9 },
  B: { nazev: "uzavřený lichoběžník", naKridlo: 3, uzavreny: true, x: 0, z: -9 },
  A: { nazev: "křídla po třech", naKridlo: 3, alfa: 80, navic: [0, 0], ven: true, x: -20, z: -9 },
  A6: { nazev: "křídla po šesti", naKridlo: 6, alfa: 45, navic: [0, 0.5], ven: true, x: -40, z: -9 },
};
const PORADI = ["1", "2", "3", "B", "A", "A6"];
const oznaceni = (v) => { const c = PORADI.indexOf(v) + 1; return String(c) === v ? v : `${c} (${v})`; };

const vlevo = (n) => [n[1], -n[0]];

function postavVariantu(v, data, r) {
  const V = VARIANTY[v], NA_BOK = V.naKridlo, STREL = V.strelcu ?? 2 * NA_BOK, kusy = [], mista = [];
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const pestre = (typ) => (NEPREBARVOVAT.test(typ) ? null : {
    kabat: r() < 0.35 ? null : vyber(PALETA_KABAT), nohavice: r() < 0.35 ? null : vyber(PALETA_NOHAVICE) });
  // člověk v (x, z) hledí ve směru n; volny = drobná náhoda v poloze (volný šik); pevna = bez rozptylu velikosti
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
  let xP2, strelciZa = false;                        // x pavézníků druhé řady; B: střelci za ní

  if (V.volny) {
    // volný šik (pesi.js): rozestup v řadě ROZ, mezi řadami RAD – odhad
    const celoOs = Array.from({ length: P1 }, (_, i) => [0, (i - (P1 - 1) / 2) * ROZ]);
    for (const [x, z] of celoOs) muz(PAVEZNIK, x, z, vpred, "hrot-čelo", true);
    for (const [x, z] of celoOs) muz(SUDLICNIK, x - RAD, z, vpred, "sudličníci1", true);
    xP2 = -RAD - JIZBA;
    if (V.stracence === "sikmo") {
      // před každým střelcem pavézník; dvojice na šikmé hraně od první řady k druhé (vně o 2,5 rozestupu), střelec
      // za pavézníkem dovnitř
      const hw1 = ((P1 - 1) / 2) * ROZ, hw2 = ((P2 - 1) / 2) * ROZ;
      const A = [0, hw1 + 2.5 * ROZ], B = [xP2, hw2 + 2.5 * ROZ], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
      const d = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], ven = [d[1], -d[0]];
      const rad = Math.ceil((NA_BOK * ROZ) / L), naRadu = Math.ceil(NA_BOK / rad), krok = L / naRadu;
      for (const sg of [-1, 1]) for (let i = 0; i < NA_BOK; i++) {
        const ri = Math.floor(i / naRadu), t = ((i % naRadu) + 0.5) * krok;
        const px = A[0] + d[0] * t, pz = A[1] + d[1] * t + ri * 2 * RAD;
        muz(PAVEZNIK, px, sg * pz, vpred, "hrot-bok", true);
        muz(vyber(RUCNICE), px - ven[0] * RAD, sg * (pz - ven[1] * RAD), vpred, "stracence", true);
      }
      vysledek.alfa = Math.atan2(d[1], -d[0]);
    }
  } else {
    // pavézy hranou k hraně, aby jejich průmět na zem tvořil lichoběžník (Martin 2026-12-13): čelo 3 pavézy, boky
    // po NA_BOK pavézách šikmo dozadu
    const alfa = V.uzavreny ? Math.asin(((P2 - P1) * W) / 2 / (NA_BOK * W)) : (V.alfa * Math.PI) / 180, kraj = (P1 * W) / 2;
    const cela = Array.from({ length: P1 }, (_, i) => [0, (i - (P1 - 1) / 2) * W]);
    const smer = (sg) => [-Math.cos(alfa), sg * Math.sin(alfa)], ven = (sg) => [Math.sin(alfa), sg * Math.cos(alfa)];
    // bok začíná od kraje čela, o g do strany a o zpet dozadu
    const stityBoku = (sg, g, zpet) => Array.from({ length: NA_BOK }, (_, j) => { const d = smer(sg), t = W / 2 + j * W; return [-zpet + d[0] * t, sg * (kraj + g) + d[1] * t]; });
    // Martin 2026-12-13: nejmenší rozestupy, při kterých zůstane Vlčkův popis – „tři pavezníky napřed a tři
    // sudličníky za nimi“ hned za pavézníky čela, střelci za pavézníky boků. 3 a B: boky ustoupí dozadu (hrot
    // odskakuje); A a A6: křídla v úrovni čela, odsunutá do strany (Martin: hrot nemá odskakovat dopředu)
    const celoOs = cela.map((S) => osoba(S, vpred)), sudl = celoOs.map(([x, z]) => [x - ZA, z]);
    const boky = (g, zpet) => [-1, 1].flatMap((sg) => stityBoku(sg, g, zpet).map((S) => ({ S, sg, P: osoba(S, ven(sg)) })));
    const strelci = (b) => b.map(({ P, sg }) => { const n = ven(sg); return [P[0] - ZA * n[0], P[1] - ZA * n[1]]; });
    const daleko = (body) => body.every((p, i) => body.slice(i + 1).every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) >= ODSTUP));
    let g = 0, zpet = 0;
    if (V.uzavreny) {
      // B: zadní řada (7 pavéz) o eps za koncem boků uzavře lichoběžník
      const zadni = (x) => Array.from({ length: P2 }, (_, i) => [x, (i - (P2 - 1) / 2) * W]);
      let eps = 0;
      hledani: for (; zpet < 2.5; zpet += 0.01) {
        const body = [...celoOs, ...sudl, ...boky(0, zpet).map((o) => o.P)], xk = -zpet - NA_BOK * W * Math.cos(alfa);
        for (eps = 0; eps < 0.6; eps += 0.01) {
          const xz = xk - eps;
          if (sudl.every(([x]) => x >= xz + 0.35) && daleko([...body, ...zadni(xz).map((S) => osoba(S, vpred))])) break hledani;
        }
      }
      xP2 = -zpet - NA_BOK * W * Math.cos(alfa) - eps - OFF;
      strelciZa = true;
    } else if (V.odskok) {
      for (; zpet < 2.5; zpet += 0.01) { const b = boky(0, zpet); if (daleko([...celoOs, ...sudl, ...b.map((o) => o.P), ...strelci(b)])) break; }
    } else {
      for (; g < 2.5; g += 0.01) { const b = boky(g, 0); if (daleko([...celoOs, ...sudl, ...b.map((o) => o.P), ...strelci(b)])) break; }
      g += V.navic[0]; zpet = V.navic[1];            // a ještě o kus dál do strany a dozadu (navic)
    }
    for (const S of cela) pavez(S, vpred, "hrot-čelo");
    for (const [x, z] of sudl) muz(SUDLICNIK, x, z, vpred, "sudličníci1");
    const b = boky(g, zpet);
    for (const { S, sg } of b) pavez(S, ven(sg), "hrot-bok");
    // střelci hned za svými pavézníky – na křídlech hledí jako jejich pavézník (A, A6), v hrotu dopředu (3)
    if (!strelciZa) b.forEach(({ sg }, i) => { const [x, z] = strelci(b)[i]; muz(vyber(RUCNICE), x, z, V.ven ? ven(sg) : vpred, "stracence"); });
    if (xP2 === undefined) xP2 = sudl[0][0] - JIZBA;   // druhá řada přes jizbu za sudličníky
    Object.assign(vysledek, { mezera: g, zpet, alfa });
  }

  // zadní část – všude stejná (Martin 2026-12-13: zbytek haufu nalepený na 7 sudličníků – za každým pavézníkem
  // druhé řady sudličník, za ním dřevce a pak řady haufu po sedmi, vše člověk za člověkem; pavéz po bocích tolik,
  // ať zcela zastřou boky)
  const p2 = Array.from({ length: P2 }, (_, i) => [xP2 + OFF, (i - (P2 - 1) / 2) * W]);
  const p2Os = p2.map((S) => osoba(S, vpred));
  for (const S of p2) pavez(S, vpred, "pavéznici2", true);
  let xS2 = p2Os[0][0] - ZA;
  if (strelciZa) {
    // B: střelci v řadě hned za zadní řadou, každý mezi kopími dvou sousedních zástupů
    const s = 2 * ZA + KOPI.pata, posun = KOPINIK_VPRAVO + KOPI.vpravo + s * Math.tan(KOPI.vybocka);
    for (let c = 0; c < P2 - 1; c++) muz(vyber(RUCNICE), xS2, (p2Os[c][1] + p2Os[c + 1][1]) / 2 + posun, vpred, "stracence");
    xS2 -= ZA;
  }
  for (const [, z] of p2Os) muz(SUDLICNIK_STOJ, xS2, z, vpred, "sudličníci2", false, true);
  for (const [, z] of p2Os) muz(DREVCE, xS2 - ZA, z + KOPINIK_VPRAVO, vpred, "dřevce", false, true);
  const sloupce = p2Os.map(([, z]) => z), x0 = xS2 - ZA - ZA_KOPINIKY, xPred = xP2 + OFF;
  const delkaBoku = (rad) => Math.ceil((xPred - (x0 - (rad - 1) * ZA - 0.3)) / W);   // pavéz na bok – až kus za poslední řadu
  const zbytek = N - P1 - S1 - 2 * NA_BOK - STREL - P2 - S2 - P2;
  let rad = 1, naBok = delkaBoku(1), vHaufu = zbytek - 2 * naBok;
  while (vHaufu > rad * P2) { rad++; naBok = delkaBoku(rad); vHaufu = zbytek - 2 * naBok; }
  const typyHaufu = vzoryHoufcu(data.rozvrh).flat().map((p) => p.typ), hauf = [];
  for (let i = 0; i < vHaufu; i++) {
    const ri = Math.floor(i / P2), c = i % P2, nRada = Math.min(P2, vHaufu - ri * P2), c0 = Math.floor((P2 - nRada) / 2);
    hauf.push([x0 - ri * ZA, sloupce[c0 + c]]);
  }
  for (const [x, z] of hauf) muz(vyber(typyHaufu), x, z, vpred, "hauf", false, x === x0);   // první řada bez rozptylu velikosti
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
    // stracence s ručnicemi napřed po stranách, po dvou vedle sebe (pavézky nesou sami)
    const kraj = vnejsi + 2.5;
    for (const sg of [-1, 1]) for (let i = 0; i < STREL / 2; i++) muz(vyber(RUCNICE), 0.5 - Math.floor(i / 2) * RAD, sg * (kraj + (i % 2) * ROZ), vpred, "stracence", true);
  }
  vysledek.naBokHaufu = naBok; vysledek.vHaufu = vHaufu;
  return vysledek;
}

function postavHrot(data, seed = 1490) {
  // každá varianta má vlastní náhodu – přidání další nezmění vzhled ostatních
  const varianty = Object.fromEntries(PORADI.map((v, i) => [v, postavVariantu(v, data, rng(seed + 333 + 17 * i))]));
  const kusy = Object.values(varianty).flatMap((x) => x.kusy), xs = kusy.map((k) => k.x), zs = kusy.map((k) => k.z);
  return { kusy, jednotky: [], varianty, obrys: { x0: Math.max(...xs) + 3, x1: Math.min(...xs) - 3, z0: Math.min(...zs) - 3, z1: Math.max(...zs) + 3 } };
}

const stupne = (a) => Math.round((a * 180) / Math.PI);
const m = (x) => x.toFixed(1).replace(".", ",");
const mnozne = (n, dva, pet) => `${n} ${n < 5 ? dva : pet}`;
const PREDEK = {
  1: () => "3 pavézníci a za nimi 3 sudličníci (volně, po 1,2 m); stracence 3 + 3 střelců napřed po stranách, pavézky nesou sami",
  2: (x) => `3 pavézníci a za nimi 3 sudličníci (volně); před každým střelcem pavézník, 3 + 3 dvojice na šikmých bocích (${stupne(x.alfa)}°) k druhé řadě`,
  3: (x) => `hrot 3 pavézníci a 3 sudličníci; boky po 3 pavéznících ${stupne(x.alfa)}° dozadu, ${m(x.zpet)} m za čelem, střelci uvnitř za nimi`,
  B: (x) => `hrot 3 pavézníci a 3 sudličníci; boky po 3 pavéznících (${stupne(x.alfa)}°) dosedají na 7 pavézníků, jizba zmizí; 6 střelců stojí až za nimi`,
  A: (x) => `hrot 3 pavézníci a 3 sudličníci; v každém stracenci ${mnozne(x.naKridlo, "pavézníci", "pavézníků")} a za nimi ${mnozne(x.naKridlo, "střelci", "střelců")} (křídla ${90 - stupne(x.alfa)}° dozadu)`,
};
PREDEK.A6 = PREDEK.A;
export const PESI_100_VARIANTY = {
  ...PESI_100,
  titulek: "„Když máš sto pěších zpraviti“ – výklady šiku vedle sebe (1–6)",
  poznamky: [
    "Výklady, které jsme prošli, stojí vedle sebe: 1 a 2 jsou volné šiky (rozestup v řadě 1,2 m, mezi řadami 1,4 m – odhad), 3, B, A a A6 mají pavézy hranou k hraně, aby jejich průmět na zem tvořil lichoběžník. Zadní část je u všech stejná (Martin). Pavézky stracenců („dej šest s pavézkami napřed v stracencích s ručnicemi“) nesou v 1 střelci sami, v ostatních pavézníci před střelci.",
    "Kolik sudličníků stojí za sedmi pavézníky, Vlček neuvádí („Opět za nimi sudličníky“) – postaveno 7, jako u 500 („tolikéž“). Pavéz po bocích haufu je tolik, aby boky zcela zastřely („A ostatek pavézníkuov ať se zastrú s boku“). Za sudličníky stojí kopiníci (kopí 3,78 m, výpad jako pikenýr) místo dříví praporečného.",
    "Vzdálenost „přes jizbu“ je 4,5 m – běžná jizba 13.–15. století měla 16–20 m² (archeologie zaniklých vsí). Pavéza je široká 0,52 m (Met 29.158.595), pavézník ji drží asi 0,39 m před sebou.",
  ],
  postav: postavHrot,
  pohyb: stani("Pěší stojí zaťatí, aby se jízdní o pavézy „ustrčili“."),
  vypis: (st) => PORADI.map((v) => {
    const x = st.varianty[v], pav = x.kusy.filter((k) => k.typ === PAVEZNIK).length;
    const zadek = v === "B" ? "za nimi 7 sudličníků" : "přes jizbu 7 + 7";
    return `<b>${oznaceni(v)}:</b> ${PREDEK[v](x)}; ${zadek}; za sudličníky 7 kopiníků a valný hauf ${x.vHaufu}; po bocích ${2 * x.naBokHaufu} pavézníků (celkem ${pav})`;
  }).concat([`<b>V každém šiku 100 pěších</b>`]),
  // štítek na straně k divákovi (−z): v celku visí nad variantou, v plánu je pod ní – nezasahuje do sousední
  popisky: (st) => PORADI.map((v) => {
    const ks = st.varianty[v].kusy, xs = ks.map((k) => k.x);
    return { html: `<b>${oznaceni(v)}</b> – ${VARIANTY[v].nazev}`, x: (Math.max(...xs) + Math.min(...xs)) / 2, z: Math.min(...ks.map((k) => k.z)) - 2 };
  }),
};
