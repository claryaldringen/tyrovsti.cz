// Scéna Pěší 100 – varianty šiku pro sto pěších (Martin 2026-12-13: různé varianty pěší formace se ukazují v Pěší 100).
// Pavézy stojí hranou k hraně, aby jejich průmět na zem tvořil lichoběžník. Varianta A: hrot – 3 pavézy napřed a hned
// za nimi „tři sudličníky“; stracence (pavézník před každým střelcem) rozvinuté do stran jako křídla, aby mohli střílet
// všichni současně (Martin: střelci na křídlech, jako liniové formace); druhá řada 7 pavéz „podál jako přes jizbu“.
// Pavéza 0,52 m (Met 29.158.595), pavézník ji drží 0,39 m před sebou a trochu vlevo; v rozích by se lidé sbíhali,
// proto jsou křídla v úrovni čela odsunutá trochu do strany (Martin: hrot nemá odskakovat dopředu). Varianta B (lichoběžník uzavřený druhou
// řadou) zrušena – střelci se do ní nevešli. Šik pro opeření a pěší při jízdě staví dál postavPesi (pesi.js). Čistý JS.

import { rng, vzoryHoufcu, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT } from "../vlckuv-heerzug/vojsko.js";
import { stani, PESI_100, PAVEZNIK, SUDLICNIK, RUCNICE, JIZBA } from "./pesi.js";

// „dříví praporečné“ – kopiník. Martin 2026-12-13: drží kopí jako pikenýr (předloha pikenyr_vzor_vypad.jpg) – výpad,
// pata kopí v zemi u zadní nohy (0,59 m za ním), kopí 3,78 m pod 37,5° míří hrotem na trup jezdce (2,3 m) a o 1,8°
// doprava do mezery mezi zástupy, kudy jde pod lokty sudličníků a mezi rameny pavézníků. Kopiník proto stojí o 0,2 m
// vpravo od zástupu a sudličníci před ním stojí s rukama u těla (s chodícím by kopí neprošlo). Mezery jen 2–3 cm –
// bez rozptylu velikosti. Hauf hned za kopiníky, 0,8 m (blíž nejde kvůli zadní noze výpadu).
const DREVCE = "pechota_halapartnik_M_kopi_stoji", SUDLICNIK_STOJ = "pechota_halapartnik_M_sudlice_stoji";
const ZA_KOPINIKY = 0.8, KOPINIK_VPRAVO = 0.2;
const KOPI = { pata: 0.59, vpravo: 0.005, vybocka: (1.8 * Math.PI) / 180, sklon: (37.5 * Math.PI) / 180, odstup: 0.25 };   // m

const W = 0.52, OFF = 0.39, LEV = 0.06;   // m – šířka pavézy; střed štítu před postavou a vlevo od ní
const ZA = 0.6, TESNE = 0.6;              // m – člověk za člověkem; rozestup v sevřené řadě bez pavéz – odhad
const ODSTUP = 0.45;                      // m – nejmenší odstup lidí v rohu hrotu
const N = 100, P1 = 3, P2 = 7, S1 = 3, S2 = 7;
// varianty vedle sebe: kolik dvojic pavézník + střelec je v každém stracenci (křídle), úhel křídel od směru dozadu
// a kde varianta stojí (z). A: křídla skoro napříč, jen mírně dozadu (odhad). Martin 2026-12-13: A6 – „dej šest
// s pavézkami napřed v stracencích“ čteno jako šest v každém stracenci, křídla sklopená k druhé řadě – 45° je nejvíc,
// kdy se střelci za pavézníky ještě vejdou (k druhé řadě pak chybí asi 2,6 m)
// navic = [o kolik dál do strany, o kolik dozadu] než nejmenší odsun (Martin 2026-12-13: u A6 „ještě trochu více do
// stran a dozadu“, pak střelce „zase trochu blíž ke středu“ – do strany nic navíc, dozadu zůstává)
const VARIANTY = { A: { naKridlo: 3, alfa: 80, z: -11, navic: [0, 0] }, A6: { naKridlo: 6, alfa: 45, z: 11, navic: [0, 0.5] } };

const vlevo = (n) => [n[1], -n[0]];

function postavVariantu(v, data, r) {
  const dz = VARIANTY[v].z, NA_BOK = VARIANTY[v].naKridlo, STREL = 2 * NA_BOK, kusy = [];
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const pestre = (typ) => (NEPREBARVOVAT.test(typ) ? null : {
    kabat: r() < 0.35 ? null : vyber(PALETA_KABAT), nohavice: r() < 0.35 ? null : vyber(PALETA_NOHAVICE) });
  // člověk v (x, z) hledí ve směru n; volny = drobná náhoda v poloze (pavézníci hrotu stojí přesně)
  const muz = (typ, x, z, n, cast, volny = false, pevna = false) => {
    if (volny) { x += (r() - 0.5) * 0.15; z += (r() - 0.5) * 0.15; }
    const rot = Math.atan2(-n[1], n[0]) + (volny ? (r() - 0.5) * 0.08 : 0);
    const k = { typ, x, y: 0, z: z + dz, rot, s: pevna ? 1 : 0.96 + 0.08 * r(), faze0: r(), barvy: pestre(typ), px: x, py: 0, pz: z + dz, prot: rot, ujeto: 0, varianta: v, cast };
    kusy.push(k);
    return k;
  };
  // pavézník tak, aby střed jeho pavézy byl v S a pavéza hleděla ve směru n
  const pavez = (S, n, cast, pevna = false) => { const l = vlevo(n); return muz(PAVEZNIK, S[0] - OFF * n[0] - LEV * l[0], S[1] - OFF * n[1] - LEV * l[1], n, cast, false, pevna); };
  const osoba = (S, n) => { const l = vlevo(n); return [S[0] - OFF * n[0] - LEV * l[0], S[1] - OFF * n[1] - LEV * l[1]]; };
  const vpred = [1, 0];

  // hrot: čelo 3 pavézy, křídla po NA_BOK pavézách šikmo dozadu (v úrovni čela, odsunutá o g do strany)
  const alfa = (VARIANTY[v].alfa * Math.PI) / 180, kraj = (P1 * W) / 2;
  const cela = Array.from({ length: P1 }, (_, i) => [0, (i - (P1 - 1) / 2) * W]);
  const smer = (sg) => [-Math.cos(alfa), sg * Math.sin(alfa)], ven = (sg) => [Math.sin(alfa), sg * Math.cos(alfa)];
  // křídlo začíná v úrovni čela, odsunuté o g do strany od kraje čela (Martin 2026-12-13: hrot neodskakuje dopředu)
  const [stranou, dozadu] = VARIANTY[v].navic;
  const stityBoku = (sg, g, zpet = 0) => Array.from({ length: NA_BOK }, (_, j) => { const d = smer(sg), t = W / 2 + j * W; return [-zpet + d[0] * t, sg * (kraj + g) + d[1] * t]; });
  // Martin 2026-12-13: nejmenší rozestupy, při kterých zůstane Vlčkův popis – „tři pavezníky napřed a tři
  // sudličníky za nimi“ hned za pavézníky čela, střelci za pavézníky křídel. Křídla proto stojí o g do strany:
  // nejmenší g, kdy jsou si všichni aspoň ODSTUP (dřív ustupovala dozadu a hrot odskakoval dopředu).
  const celoOs = cela.map((S) => osoba(S, vpred)), sudl = celoOs.map(([x, z]) => [x - ZA, z]);
  const boky = (g, zpet = 0) => [-1, 1].flatMap((sg) => stityBoku(sg, g, zpet).map((S) => ({ S, sg, P: osoba(S, ven(sg)) })));
  const strelci = (b) => b.map(({ P, sg }) => { const n = ven(sg); return [P[0] - ZA * n[0], P[1] - ZA * n[1]]; });
  const daleko = (body) => body.every((p, i) => body.slice(i + 1).every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) >= ODSTUP));
  let g = 0;
  for (; g < 2.5; g += 0.01) {
    const b = boky(g);
    if (daleko([...celoOs, ...sudl, ...b.map((o) => o.P), ...strelci(b)])) break;
  }
  for (const S of cela) pavez(S, vpred, "hrot-čelo");
  for (const [x, z] of sudl) muz(SUDLICNIK, x, z, vpred, "sudličníci1");
  g += stranou;                                      // a ještě o kus dál do strany a dozadu (navic)
  const b = boky(g, dozadu);
  for (const { S, sg } of b) pavez(S, ven(sg), "hrot-bok");
  const vysledek = { kusy, mezera: g, alfa, naKridlo: NA_BOK };
  // střelci hned za svými pavézníky na křídlech; druhá řada pavéz přes jizbu za sudličníky
  b.forEach(({ sg }, i) => { const [x, z] = strelci(b)[i]; muz(vyber(RUCNICE), x, z, ven(sg), "stracence"); });   // hledí jako jejich pavézník
  // Martin 2026-12-13: zbytek haufu nalepený na 7 sudličníků – za každým pavézníkem druhé řady sudličník, za ním
  // dřevce a pak řady haufu po sedmi, vše člověk za člověkem; pavéz po bocích tolik, ať zcela zastřou boky
  const xP2 = sudl[0][0] - JIZBA, p2 = Array.from({ length: P2 }, (_, i) => [xP2 + OFF, (i - (P2 - 1) / 2) * W]);
  const p2Os = p2.map((S) => osoba(S, vpred));
  for (const S of p2) pavez(S, vpred, "pavéznici2", true);
  for (const [x, z] of p2Os) muz(SUDLICNIK_STOJ, x - ZA, z, vpred, "sudličníci2", false, true);
  for (const [x, z] of p2Os) muz(DREVCE, x - 2 * ZA, z + KOPINIK_VPRAVO, vpred, "dřevce", false, true);
  const sloupce = p2Os.map(([, z]) => z), x0 = p2Os[0][0] - 2 * ZA - ZA_KOPINIKY, xPred = xP2 + OFF;
  const radyHaufu = (h) => Math.ceil(h / P2);
  const delkaBoku = (rad) => Math.ceil((xPred - (x0 - (rad - 1) * ZA - 0.3)) / W);   // pavéz na bok – až kus za poslední řadu
  const zbytek = N - P1 - 2 * NA_BOK - STREL - S1 - P2 - S2 - P2;
  let rad = 1, naBok = delkaBoku(1), vHaufu = zbytek - 2 * naBok;
  while (vHaufu > rad * P2) { rad++; naBok = delkaBoku(rad); vHaufu = zbytek - 2 * naBok; }
  rad = radyHaufu(vHaufu);
  const typyHaufu = vzoryHoufcu(data.rozvrh).flat().map((p) => p.typ), hauf = [];
  for (let i = 0; i < vHaufu; i++) {
    const ri = Math.floor(i / P2), c = i % P2, nRada = Math.min(P2, vHaufu - ri * P2), c0 = Math.floor((P2 - nRada) / 2);
    hauf.push([x0 - ri * ZA, sloupce[c0 + c]]);
  }
  for (const [x, z] of hauf) muz(vyber(typyHaufu), x, z, vpred, "hauf", false, x === x0);   // první řada bez rozptylu velikosti
  // pavézy boků hledí ven, od úrovně čelní řady dozadu; co nejblíž haufu, aby nikdo nestál v nikom
  const vnitrni = [...p2Os, ...p2Os.map(([x, z]) => [x - ZA, z]), ...p2Os.map(([x, z]) => [x - 2 * ZA, z + KOPINIK_VPRAVO]), ...hauf];
  // kopí krajního zástupu vpravo jde podél pravých bočních pavézníků – ti stojí od něj aspoň KOPI.odstup do strany
  const kopiVpravo = Math.max(...p2Os.map(([, z]) => z)) + KOPINIK_VPRAVO + KOPI.vpravo, pataX = p2Os[0][0] - 2 * ZA - KOPI.pata;
  const vKopi = ([x, z]) => {
    const s = x - pataX, h = s * Math.tan(KOPI.sklon), d = Math.hypot(s, h);
    return s > 0 && d < 3.78 && h > 0.1 && h < 1.85 && Math.abs(z - kopiVpravo - s * Math.tan(KOPI.vybocka)) < KOPI.odstup;
  };
  const stityBokuHaufu = (sg, zS) => Array.from({ length: naBok }, (_, j) => [xPred - W / 2 - j * W, sg * zS]);
  for (const sg of [-1, 1]) {
    let zS = (P2 * W) / 2;
    while (!stityBokuHaufu(sg, zS).every((S) => { const P = osoba(S, [0, sg]); return !vKopi(P) && vnitrni.every(([x, z]) => Math.hypot(P[0] - x, P[1] - z) >= ODSTUP); })) zS += 0.01;
    for (const S of stityBokuHaufu(sg, zS)) pavez(S, [0, sg], "boky");
  }
  vysledek.naBokHaufu = naBok; vysledek.vHaufu = vHaufu;
  return vysledek;
}

function postavHrot(data, seed = 1490) {
  const r = rng(seed + 333), varianty = Object.fromEntries(Object.keys(VARIANTY).map((v) => [v, postavVariantu(v, data, r)]));
  const kusy = Object.values(varianty).flatMap((x) => x.kusy), xs = kusy.map((k) => k.x), zs = kusy.map((k) => k.z);
  return { kusy, jednotky: [], varianty, obrys: { x0: Math.max(...xs) + 3, x1: Math.min(...xs) - 3, z0: Math.min(...zs) - 3, z1: Math.max(...zs) + 3 } };
}

const stupne = (a) => Math.round((a * 180) / Math.PI);
export const PESI_100_VARIANTY = {
  ...PESI_100,
  titulek: "„Když máš sto pěších zpraviti“ – hrot z pavéz, stracence s ručnicemi na křídlech: po třech (A) a po šesti (A6)",
  poznamky: [
    "Pavézy stojí hranou k hraně, aby jejich průmět na zem tvořil lichoběžník: napřed tři pavézníci a hned za nimi tři sudličníci, po stranách stracence rozvinuté jako křídla, za nimi „podál jako přes jizbu“ sedm pavézníků a sudličníci (tvar Vlček neuvádí, odhad).",
    "Před každým střelcem ve stracencích stojí pavézník; střelci stojí vedle sebe, aby mohli střílet všichni současně (Martin – jako pozdější liniové formace). Pavézky stracenců („dej šest s pavézkami napřed v stracencích s ručnicemi“) tu nesou pavézníci před střelci. Zatím bez modelu je „dříví praporečné“ (žerdě korouhví sklopené přes pavézníky).",
    "Kolik sudličníků stojí za sedmi pavézníky, Vlček neuvádí („Opět za nimi sudličníky“) – postaveno 7, jako u 500 („tolikéž“). Pavéz po bocích haufu je tolik, aby boky zcela zastřely („A ostatek pavézníkuov ať se zastrú s boku“). Za sudličníky stojí kopiníci (kopí 3,78 m, výpad jako pikenýr) místo dříví praporečného.",
    "A6: „dej šest s pavézkami napřed v stracencích s ručnicemi“ čteno jako šest v každém stracenci – po šesti pavéznících a šesti střelcích na každém křídle (A: šest dohromady, po třech). Křídla A6 jsou sklopená dozadu na 45° – víc to nejde, střelci by se uprostřed srazili – a posunutá o půl metru dozadu; k druhé řadě chybí asi 2,6 m.",
    "Vzdálenost „přes jizbu“ je 4,5 m – běžná jizba 13.–15. století měla 16–20 m² (archeologie zaniklých vsí). Pavéza je široká 0,52 m (Met 29.158.595), pavézník ji drží asi 0,39 m před sebou. Aby hned za pavézníky čela stáli tři sudličníci, nikdo se nesbíhal a hrot neodskakoval před křídla, začínají křídla v úrovni čela, odsunutá trochu do strany – zepředu je mezi čelem a křídlem malá mezera. Rozestupy v sevřených řadách 0,6 m – odhad.",
  ],
  postav: postavHrot,
  pohyb: stani("Pěší stojí zaťatí, aby se jízdní o pavézy „ustrčili“."),
  vypis: (st) => Object.entries(st.varianty).map(([v, x]) =>
    `<b>${v}:</b> hrot 3 pavézníci a 3 sudličníci; v každém stracenci ${x.naKridlo} ${x.naKridlo < 5 ? "pavézníci" : "pavézníků"} a za nimi ${x.naKridlo} ${x.naKridlo < 5 ? "střelci" : "střelců"} (křídla ${90 - stupne(x.alfa)}° dozadu); přes jizbu 7 + 7; za sudličníky 7 kopiníků a valný hauf ${x.vHaufu}; po bocích ${2 * x.naBokHaufu} pavézníků (celkem ${x.kusy.filter((k) => k.typ === PAVEZNIK).length})`)
    .concat([`<b>V každém šiku 100 pěších</b>`]),
  popisky: (st) => Object.entries(st.varianty).map(([v, x]) => {
    const ks = x.kusy.filter((k) => k.cast === "hrot-čelo");
    return { html: `<b>${v}</b> – v každém stracenci ${x.naKridlo} střelců`, x: Math.max(...ks.map((k) => k.x)) + 1.5, z: VARIANTY[v].z };
  }),
};
