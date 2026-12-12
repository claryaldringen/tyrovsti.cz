// Šikování jízdy podle Václava Vlčka z Čenova (Naučení ku králi Vladislavovi, po 1490): „Takto máš šikovati jízdné,
// pěší i vozy.“ Čistý JS bez three.js, aby šel ověřit i mimo prohlížeč. Kusy a jednotky mají stejný tvar jako
// ve Vlčkově Heerzugu (vojsko.js), takže je vykreslí stejný Dav.
//
// Souřadnice three.js: šik jede k +x, divák stojí na straně −z (vlevo od směru jízdy), +z je vpravo.
// Špice voje je v x = 0, voj je uprostřed (z = 0), stracence po jeho stranách.

import { rng, nahodnaSrst, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT, RYCHLOST, Pochod } from "../vlckuv-heerzug/vojsko.js";

export { RYCHLOST, Pochod, NEPREBARVOVAT };

export const ROZ_ZAST = 1.7;            // m mezi jezdci v řadě (jako jízda ve Vlčkově Heerzugu)
export const ROZ_RAD = 3.2;             // m mezi řadami
export const MEZERA = 4;                // m mezi vojem a stracenci
export const PRED_SPICI = 4.5;          // m – vůdci jedou před špicí
const ROZ_VUDCU = 2.4;                  // m mezi vůdci vedle sebe

// --- šiky z textu ------------------------------------------------------------------------------------------
// Citáty z edice K. J. Erbena (opraveny jen zjevné chyby čtení textu: „baufě“, „člyři“, „taklo“, „at“ místo „ať“).
// rady = řady od špice („N na špici, M za nimi“), pak = šířka dalších řad („po K ať jedú v šiku“).
// První jmenované stracence jdou vlevo.
// vudcu = kolik jezdců oddíl vede („každý haufec ať jeden vede“, „hauf ať dva vedú“) – jen kde to Vlček píše;
// vůdci jsou v jeho čísle (jedou v čele oddílu, řady jsou o ně kratší)
const L = (pocet, rady, pak, x = {}) => ({ jm: "levé stracence", pocet, rady, pak, vudcu: 0, ...x });
const P = (pocet, rady, pak, x = {}) => ({ jm: "pravé stracence", pocet, rady, pak, vudcu: 0, ...x });
const V = (pocet, rady, pak, x = {}) => ({ jm: "voj", pocet, rady, pak, vudcu: 0, ...x });
const jeden = { vudcu: 1 };
// jak jedou honci a posilci, Vlček neuvádí: honci rozptýleně, posilci v chumlu (Martin 2026-12-12); a, b = poloosy plochy
export const HONCI = { tvar: "rozptýleně", mx: 6, mz: 6, otoc: 0.25 };
export const POSILCI = { tvar: "v chumlu", mx: 2.8, mz: 1.35, otoc: 0.12 };

export const SIKY = [
  {
    pocet: 100, sto: true,
    citat: "Sto koní takto máš šikovati: 20 koní v honcích a 30 v posilcích a 50 v haufci za nimi. Každý haufec má jmíti jednoho staršieho, aby je vedl; a v těch padesáti koní v haufě s každé strany dva střelce v stracencích, dva kopinníky na špici, tři za nimi, po čtyřech ať jedú za nimi.",
    oddily: [
      { jm: "honci", pocet: 20, rady: [], vudcu: 0, volne: { ...HONCI, a: 16, b: 36 } },
      { jm: "posilci", pocet: 30, rady: [], vudcu: 0, volne: { ...POSILCI, a: 9.5, b: 7.5 } },
      // „každý haufec má jmíti jednoho staršieho“ – vede jen haufec, ne honce a posilce (Martin 2026-12-11)
      { jm: "haufec", pocet: 50, rady: [2, 3], pak: 4, vudcu: 1, strelcu: 4 },
    ],
    poznamky: [],
  },
  {
    pocet: 200,
    citat: "Dvě stě koní takto máš šikovati: aby v posilcích bylo tomuto prvnímu haufci sto koní, dvoje stracence, v jedněch 25 koní, v druhých 35, a v haufě 140 koní. První stracence dva na špici, tři za nimi a po čtyřech ať jedú; a v druhých stracencích ať jedú tři na špici, čtyři za nimi a po pěti ať jedú v šiku.",
    // tvar voje Vlček neuvádí: 3 na špici, pak jako u 300 – řady vyjdou celé (Martin 2026-12-12)
    oddily: [L(25, [2, 3], 4), P(35, [3, 4], 5), V(140, [3, 5, 6], 7, { doplneno: "tvar voje Vlček neuvádí – doplněno podle 300 jezdců (5 · 6 · po 7) a 3 na špici, aby řady vyšly celé" })],
    poznamky: ["„aby v posilcích bylo tomuto prvnímu haufci sto koní“ – dvě stě jedou za stovkou jako její posilci (výklad); proč „sto koní“, není jasné – postaveno 25 + 35 + 140."],
  },
  {
    pocet: 300,
    citat: "Tři sta koní takto máš šikovati: 32 koní v stracencích, a druhé stracence 42, v haufě 226 koní. V jedněch stracencích tři na špici, čtyři za nimi, a po pěti ať jedú v šiku. Každý haufec ať jeden vede, a v haufě pět na špici, šest za nimi, po sedmi (ať jedú v šiku).",
    oddily: [L(32, [3, 4], 5, jeden), P(42, [3, 4], 5, { ...jeden, doplneno: "tvar druhých stracenců Vlček neuvádí – doplněno podle prvních (3 · 4 · po 5)" }), V(226, [5, 6], 7, jeden)],
    poznamky: [],
  },
  {
    pocet: 400,
    citat: "Čtyři sta koní takto máš šikovati: 50 koní v jedněch stracencích, 3 na špici, 4 za nimi, po čtyřech ať jedú v šiku. V druhém haufci sto koní, pět na špici, šest za nimi, po šesti ať jedú v šiku za nimi; a v haufě ať je 250 koní, 5 na špici, 6 za nimi, po 7 ať jedú za nimi a po 8 ať jedú v šiku za nimi; a každý haufec ať jeden vede.",
    oddily: [L(50, [3, 4], 4, jeden), P(100, [5, 6], 6, jeden), V(250, [5, 6, 7], 8, jeden)],
    poznamky: ["Překlad na webu řadu „po 7“ vynechává; podle originálu 5, 6, 7, pak po 8."],
  },
  {
    pocet: 500,
    citat: "Pět set koní takto máš šikovati: 80 koní v jedněch stracencích, a v druhých tolikéž koní, na špici 4, a po 5 za nimi, a po 6 ať jedú v šiku; v haufě 350 koní, 5 na špici, 6 za nimi, po 8 ať jedú v šiku.",
    oddily: [L(80, [4, 5], 6), P(80, [4, 5], 6), V(350, [5, 6], 8)],
    poznamky: ["Součet podle textu je 510 (80 + 80 + 350)."],
  },
  {
    pocet: 600,
    citat: "Šest set koní takto máš šikovati: 100 v jedněch stracencích a v druhých také 100; po 5 na špici, po 6 za nimi, po 7 ať jedú v šiku; 400 v haufě, 7 na špici, 9 za nimi a po 11 ať jedú v šiku za nimi.",
    oddily: [L(100, [5, 6], 7), P(100, [5, 6], 7), V(400, [7, 9], 11)],
    poznamky: [],
  },
  {
    pocet: 700,
    citat: "Sedm set koní takto máš šikovati: po 125 koní ve dvoje stracence, po 5 na špici, po 6 za nimi, po 7 ať jedú v šiku, 450 koní v haufě, 7 na špici, 9 za nimi, po 11 ať jedú v šiku za nimi.",
    oddily: [L(125, [5, 6], 7), P(125, [5, 6], 7), V(450, [7, 9], 11)],
    poznamky: [],
  },
  {
    pocet: 800,
    citat: "Osm set koní takto máš šikovati: dvoje stracence po 150 koní, 5 na špici, 6 za nimi, po 7 ať v šicích jedú za nimi; 500 v haufě, 9 na špici, 10 za nimi, po 11 ať v šicích jedú za nimi.",
    oddily: [L(150, [5, 6], 7), P(150, [5, 6], 7), V(500, [9, 10], 11)],
    poznamky: [],
  },
  {
    pocet: 900,
    citat: "Devět set koní takto máš šikovati: dvoje stracence po 150 koní, po 5 na špicích, 6 za nimi, po 7 v šicích ať jedú za nimi. V haufě 600, 9 na špici, 11 za nimi a 14 v šicích ať jedú za nimi. Haufy ať dva vedú, každé stracence ať jeden vede.",
    oddily: [L(150, [5, 6], 7, jeden), P(150, [5, 6], 7, jeden), V(600, [9, 11], 14, { vudcu: 2 })],
    poznamky: [],
  },
  {
    pocet: 1000,
    korouhev: "korouhev některého hejtmana, „ať jest hned za harcovníky“",
    citat: "Tisíc koní takto máš šikovati: 150 v jedněch stracencích a 200 v druhých stracencích a v haufě 650. Jedny stracence 5 na špici, 6 za nimi, po 7 ať v šicích jedú za nimi. V druhých stracencích, ve dvú set koní, 7 na špici a po 9 ať jedú za nimi. 650 v haufě, 10 na špici, 11 za nimi, po 14 ať jedú v šicích za nimi. Hauf ať vedú dva, každé stracence ať jeden vede.",
    oddily: [L(150, [5, 6], 7, jeden), P(200, [7], 9, jeden), V(650, [10, 11], 14, { vudcu: 2 })],
    poznamky: ["Druhé stracence nemají řadu „za nimi“: 7 na špici, pak po 9."],
  },
  {
    pocet: 1500,
    korouhev: "korouhev pána, „který má počátek bitvy mieti činiti“",
    citat: "Tisíc pět set koní takto máš šikovati: dvoje stracence, každých 250 koní, 7 na špici, po 9 za nimi v šicích. V haufě tisíc koní, 11 na špici, 13 za nimi, po 15 ať jedú v šicích za nimi. Hauf ať vedú dva, a každé stracence ať jeden vede.",
    oddily: [L(250, [7], 9, jeden), P(250, [7], 9, jeden), V(1000, [11, 13], 15, { vudcu: 2 })],
    poznamky: ["Stracence nemají řadu „za nimi“: 7 na špici, pak po 9."],
  },
  {
    pocet: 2000,
    korouhev: "korouhev některého knížectví",
    citat: "Dva tisíce koní takto máš šikovati: dvoje stracence po 400 koní s každé strany, 7 na špicích, po 8 za nimi, po 9 ať jedú za nimi. V haufě 12 set koní, na špici 14, za nimi po 16 ať jedú v šiku za nimi. Hauf ať dva vedú a každé stracence ať vede jeden.",
    oddily: [L(400, [7, 8], 9, jeden), P(400, [7, 8], 9, jeden), V(1200, [14], 16, { vudcu: 2 })],
    poznamky: ["Voj nemá řadu „za nimi“: 14 na špici, pak po 16."],
  },
  {
    pocet: 3000,
    korouhev: "korouhev bosenského krále",
    citat: "Tři tisíce koní takto máš šikovati: dvoje stracence po 500 na každú stranu, po 9 na špici, po 10 za nimi, po 12 ať jedú v šicích. V haufě 2000 koní, 18 na špici, 20 za nimi, po 22 ať jedú v šicích.",
    oddily: [L(500, [9, 10], 12), P(500, [9, 10], 12), V(2000, [18, 20], 22)],
    poznamky: [],
  },
  {
    pocet: 4000,
    korouhev: "hončí korouhev",
    citat: "Čtyry tisíce koní takto máš šikovati: po 700 ve dvojích stracencích s každé strany haufu, po 9 na špicích, po 10 za nimi, po 12 v šicích ať jedú za nimi; v haufě 2600, 20 na špicích, 23 za nimi, po 25 ať jedú v šicích za nimi.",
    oddily: [L(700, [9, 10], 12), P(700, [9, 10], 12), V(2600, [20, 23], 25)],
    poznamky: [],
  },
  {
    pocet: 5000,
    korouhev: "slezská korouhev",
    citat: "Pět tisíc koní takto máš šikovati: po tisíci ve dvoje stracence podlé haufuov – s každé strany; po 9 na špicích, po 11 za nimi a po 15 ať jedú v šicích za nimi. V haufě 3000 koní, po 25 na špici, 27 za nimi, 28 ať jedú v šicích za nimi.",
    oddily: [L(1000, [9, 11], 15), P(1000, [9, 11], 15), V(3000, [25, 27], 28)],
    poznamky: [],
  },
  {
    pocet: 6000,
    korouhev: "moravská korouhev",
    citat: "Šest tisíc koní takto máš šikovati: po 12 stech v stracencích s každé strany, 12 na špici, 14 za nimi, po 16 ať jedú v šicích. V haufě 3600 koní, 28 na špici, 31 za nimi, 33 ať jedú v šicích; tři ať vedú hauf, a ty každé stracence ať dva vedú.",
    oddily: [L(1200, [12, 14], 16, { vudcu: 2 }), P(1200, [12, 14], 16, { vudcu: 2 }), V(3600, [28, 31], 33, { vudcu: 3 })],
    poznamky: [],
  },
  {
    pocet: 7000,
    korouhev: "česká korouhev, „před valným haufem“",
    citat: "Sedm tisíc koní takto máš šikovati: po 1500 v stracencích s každé strany haufu, po 11 na špicích, po 15 za nimi, po 18 v šicích ať jedú, 3000 v haufě, 35 na špici, 37 za nimi, 39 ať jedú v šicích; tři ať vedú hauf, a ty dvoje stracence každý ať dva vedeta.",
    oddily: [L(1500, [11, 15], 18, { vudcu: 2 }), P(1500, [11, 15], 18, { vudcu: 2 }), V(4000, [35, 37], 39, { vudcu: 3 })],
    poznamky: ["Vlček píše „3000 v haufě“, součet by pak byl 6000. Podle poznámky překladatele (chyba přepisu) postaveno 4000."],
  },
  {
    pocet: 8000,
    korouhev: "uherská korouhev – valní hauf",
    citat: "Osm tisíc koní takto máš šikovati: po 1500 ve dvoje stracence s každé strany, 35 na špici, 37 za nimi, po 40 v šicích. Pět tisíc v haufě, 38 na špici, 41 za nimi, po 44 ať jedú v šicích. Ten ať tři vedú, a každý hauf v stracencích ať dva vedeta.",
    oddily: [L(1500, [35, 37], 40, { vudcu: 2 }), P(1500, [35, 37], 40, { vudcu: 2 }), V(5000, [38, 41], 44, { vudcu: 3 })],
    poznamky: [],
  },
];

// --- všechny haufy s korouhvemi (pasáž za šiky) --------------------------------------------------------
export const VSE = "vse";
export const MEZERA_HAUFU = 30;         // m mezi haufy (situace) – Vlček neuvádí
export const MEZERA_VOJSKA = 100;       // m mezi šiky v celém vojsku – delší, ať je vybraný hauf zřetelně sám (Martin 2026-12-12)
export const PRED_HAUFEM = 30;          // m – velitel harcovníků před haufem 1000 – Vlček neuvádí
export const PORADI_HAUFU = [1000, 1500, 2000, 3000, 4000, 5000, 6000, 7000, 8000];   // zepředu dozadu
// celé vojsko: šiky zepředu dozadu, jak je Vlček popisuje (Martin 2026-12-12)
export const PORADI_VOJSKA = [100, 200, 300, 400, 500, 600, 700, 800, 900, ...PORADI_HAUFU];
export const POZNAMKA_VOJSKA = "Před ním a za ním stojí ostatní haufy, jak je Vlček popisuje zepředu: 100, 200 … 900, harcovníci, 1000 … valný hauf 8000; mezery 100 m (odhad).";
export const VSECHNY = {
  pocet: VSE, vse: true, summa: 40000,
  citat: "Do valního haufu dajte korúhev Uherskú, kdež osm tisíc koní; před valným haufem do toho haufu, kdež sedm tisíc koní, dajte Českú korúhev; do toho haufa, kdež šest tisíc, dajte Moravskú korúhev; do toho, kde pět tisíc, Slezskú korúhev; do toho haufu, kde čtyři tisíce, dajte hončí korúhev; do toho, kde tři tisíce, dajte Bozenského krále korúhev; do toho haufu, kde dva tisíce, dajte některého knížetstvie korúhev; do toho haufu, kdež 15 set koní, dajte některého pána korúhev, který má počátek bitvy mieti činiti; do toho haufu, který má tisíc koní v honcích, dajte některého hajtmana korúhev, ať jest hned za harcovníky; poručeni komu budú, dajte jemu nějakú korúhev, ať se harcovníci znají.",
  korouhevHarcovniku: "korouhev toho, komu budú harcovníci poručeni, „ať se harcovníci znají“",
  poznamky: [
    "Pořadí haufů 1500–6000 Vlček výslovně neuvádí – postaveny podle pořadí výčtu. Výslovně stojí jen 7000 „před valným haufem“ a 1000 „hned za harcovníky“.",
    "Šiky 100–900 jedou před harcovníky, jak je Vlček popisuje zepředu (výklad); 200 jsou podle textu posilci stovky. I s nimi je ve vojsku 42 010 jezdců.",
    "Mezery mezi haufy Vlček neuvádí – postaveno 100 m.",
    "Kolik je harcovníků, Vlček neuvádí (jinde jen „což byste Rácuov měli a Vlachuov, té zběři … ty pusťte všecky na harc“) – postaven jen jejich velitel s korouhví, 30 m před haufem 1000.",
    "Jak korouhve vypadají, Vlček neuvádí – všechny mají stejný model, bez erbů.",
    "Vlček píše „summa 40.000 koní“, haufy 1000–8000 mají 37 500.",
    "Hauf 7000: Vlček píše „3000 v haufě“, součet by pak byl 6000. Podle poznámky překladatele (chyba přepisu) postaveno 4000.",
  ],
};

// --- haufy u vozů („A tak má napraveno vojsko býti“) – stavba v napraveni.js -------------------------------
export const VOZY = "vozy";
export const NAPRAVENI = {
  pocet: VOZY, vozy: true,
  citat: "Ty dva haufy poslední nebo i tři aby opeřil pěšími oděnými a pavézníky i těmi sudličníky a cepníky, a mezi ně s ručnicemi. A ti haufové tři ať stojí pohotově u vozích na placu, a z vozuo jich nevypúštěli, leč by toho potřeba kázala. Jeden z těch aby byl napřed vozuov vuokřídlí, a jeden z zadu vuokřídlí, a ten a najvětší u vozich v prostředku na placu. A ostatek pěších v krajních vozích s obú stran vojska, a na každém krajním voze ať jsú dvě hákovnice; a napřed před okřídlím ať jest najméň 10 haufnic, a 10 harcovnic, a nazad vojska rovně též; a na bociech vojska vně po několiko haufnicích, aby je zvláště vozili, kdeby potřebí bylo, a zvláště proti Turkóm. A tak má napraveno vojsko býti.",
  poznamky: [
    "Hákovnice nesou krajní vozy – jsou to dělové vozy z Vlčkova Heerzugu. Zatím bez modelu, a proto ve scéně chybí: pěší oděnci a cepníci kolem haufů, haufnice a harcovnice (nejméně 10 a 10 před okřídlím, stejně vzadu, několik haufnic vně na bocích).",
    "Haufy jsou poslední tři z výčtu: 6000, 7000 a 8000. Hauf 7000 je vpředu, protože českou korouhev má „před valným haufem“, 6000 je proto vzadu. Kde přesně v okřídlí a na placu stojí, Vlček neuvádí – postaveny uprostřed.",
    "Kolika pěšími haufy „opeřil“, Vlček neuvádí – postavena jedna řada po celém obvodu, 2,5 m od haufu, po 1,2 m. Pořadí pavézník, sudličník, pavézník, sudličník, ručničář je odhad.",
    "Pěší jsou jen u krajních vozů („ostatek pěších v krajních vozích“), u každého 16–20 mužů jako ve Vlčkově Heerzugu.",
    "Rozestup řad Vlček neuvádí („aby nevedli úzce ani široce“) – prostřední řady jsou od sebe tak, aby se mezi ně vešel valný hauf s pěšími a 10 m volna z každé strany, krajní řady jsou 12 m vně jako ve Vlčkově Heerzugu.",
    "Vojsko táhne, „jak se k bitvě šikují“ – tak má podle Vlčka táhnout, když jsou nepřátelé blízko.",
    "Hauf 7000: Vlček píše „3000 v haufě“, součet by pak byl 6000. Podle poznámky překladatele (chyba přepisu) postaveno 4000.",
  ],
};

// krátké názvy korouhví pro popisky haufů
export const KOROUHEV_KRATCE = { 1000: "hejtman", 1500: "pán, začíná bitvu", 2000: "knížectví", 3000: "bosenský král", 4000: "hončí",
  5000: "slezská", 6000: "moravská", 7000: "česká", 8000: "uherská – valný hauf" };

export const VYCHOZI = 200;
export const sikPro = (pocet) => (pocet === VSE ? VSECHNY : pocet === VOZY ? NAPRAVENI : null) || SIKY.find((s) => s.pocet === Number(pocet)) || SIKY.find((s) => s.pocet === VYCHOZI);

// řady oddílu: špice z textu, pak po „pak“ (poslední řada může být neúplná)
export function radyOddilu(pocet, rady, pak) {
  const r = [];
  let zbyva = pocet;
  for (const n of rady) { if (zbyva <= 0) break; r.push(Math.min(n, zbyva)); zbyva -= n; }
  while (zbyva > 0) { r.push(Math.min(pak, zbyva)); zbyva -= pak; }
  return r;
}
// čeština: 1 vůdce, 2–4 vůdci, 5 a víc vůdců
export const vudcu = (n) => `${n} ${n === 1 ? "vůdce" : n >= 2 && n <= 4 ? "vůdci" : "vůdců"}`;
// popis tvaru oddílu: „5 · 6 · po 7“
export const tvar = (o) => [...o.rady, `po ${o.pak}`].join(" · ");
// n bodů v elipse (poloosa a podél jízdy, b napříč, střed v 0, 0), žádné dva blíž než mx podél a zároveň mz napříč;
// když se už nevejdou, elipsa se o 5 % zvětší; sousedy hledá v mřížce mx × mz
export function volneBody(n, r, { a, b, mx, mz }) {
  const body = [], mriz = new Map();
  const klic = (i, k) => i * 100003 + k;
  for (let pokusu = 0; body.length < n; ) {
    if (++pokusu > 4000) { a *= 1.05; b *= 1.05; pokusu = 0; }
    const u = 2 * r() - 1, v = 2 * r() - 1;
    if (u * u + v * v > 1) continue;
    const x = u * a, z = v * b, i = Math.floor(x / mx), k = Math.floor(z / mz);
    let volno = true;
    for (let di = -1; di <= 1 && volno; di++) for (let dk = -1; dk <= 1 && volno; dk++)
      for (const [px, pz] of mriz.get(klic(i + di, k + dk)) || []) if (Math.abs(x - px) < mx && Math.abs(z - pz) < mz) { volno = false; break; }
    if (!volno) continue;
    body.push([x, z]);
    const kk = klic(i, k);
    if (!mriz.has(kk)) mriz.set(kk, []);
    mriz.get(kk).push([x, z]);
    pokusu = 0;
  }
  return body;
}

// --- typy jezdců ---------------------------------------------------------------------------------------------
const KOPINICI = ["jezdec_ZA", "jezdec_ZB"];
const STRELCI = ["jezdec_ZA_kuse_na_zadech", "jezdec_ZA_pistala_u_boku", "jezdec_ZB_pistala_u_boku"];
const MIX = [["jezdec_ZA", 35], ["jezdec_ZB", 30], ["jezdec_ZA_pistala_u_boku", 8], ["jezdec_ZB_pistala_u_boku", 8],
  ["jezdec_ZA_kuse_na_zadech", 7], ["jezdec_Z4", 4], ["jezdec_Z6", 4], ["jezdec_Z7", 4]];

// --- stavba --------------------------------------------------------------------------------------------------
// jezdci: obsah jezdec_*.json z /heerzug podle typu ({ kun, srst, pevna_srst, oteze }).
// Vrací { kusy, jednotky, pocty, oddily }; jednotka jezdce nese oddil, rada (index řady od špice) a roli
// (kopinik, strelec, korouhev, vudce, jezdec). oddily = obdélníky pro popisky.
export function vyrobce(jezdci, r) {
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const jen = (pole) => pole.filter((t) => jezdci[t]);
  const kopinici = jen(KOPINICI), strelci = jen(STRELCI), mix = MIX.filter(([t]) => jezdci[t]);
  const vudcove = Object.keys(jezdci).filter((t) => /^jezdec_J/.test(t));
  const typMix = () => {
    let x = r() * mix.reduce((a, [, w]) => a + w, 0);
    for (const [t, w] of mix) if ((x -= w) < 0) return t;
    return mix[0][0];
  };
  const typRole = { kopinik: () => vyber(kopinici), strelec: () => vyber(strelci), jezdec: typMix,
    korouhev: () => "jezdec_ZA_korouhev", vudce: () => vyber(vudcove) };

  const kusy = [], jednotky = [];
  const kus = (typ, x, z, rot, s, faze0, barvy) => {
    const k = { typ, x, y: 0, z, rot, s, faze0, barvy, px: x, py: 0, pz: z, prot: rot, ujeto: 0 };
    kusy.push(k);
    return k;
  };
  const pestre = (typ) => (NEPREBARVOVAT.test(typ) ? null : {
    kabat: r() < 0.35 ? null : vyber(PALETA_KABAT),
    nohavice: r() < 0.35 ? null : vyber(PALETA_NOHAVICE),
  });
  const jezdec = (role, oddil, rada, x, z, otoc = 0.03) => {
    const t = typRole[role]();
    const typ = jezdci[t] ? t : typMix();
    const mj = jezdci[typ];
    const faze = r(), s = 0.97 + 0.06 * r(), rot = (2 * r() - 1) * otoc;
    x += (r() - 0.5) * 0.5;
    z += (r() - 0.5) * 0.3;
    const j = kus(typ, x, z, rot, s, faze, pestre(typ));
    const srst = mj.pevna_srst ? null : /jezdec_Z/.test(typ) ? { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 } : { srst: mj.srst, jas: 0 };
    const k = kus(mj.kun, x, z, rot, s, faze, srst);
    jednotky.push({ druh: "jezdec", kusy: { jezdec: j, kun: k }, oteze: mj.oteze || [], oddil, rada, role });
  };
  return { kusy, jednotky, jezdec };
}

export function postavSik(sik, jezdci, seed = 1490) {
  const r = rng(seed + sik.pocet);
  const { kusy, jednotky, jezdec } = vyrobce(jezdci, r);

  // oddíl se špicí v xSpice a středem v zStred; roz = rozestup v řadě, rozRad = mezi řadami
  const oddily = [];
  const oddil = (o, xSpice, zStred, { roz = ROZ_ZAST, rozRad = ROZ_RAD } = {}) => {
    if (o.volne) {                                    // bez řad: rozptýleně nebo v chumlu, xSpice je střed
      const body = volneBody(o.pocet, r, o.volne).map(([x, z]) => [xSpice + x, zStred + z]);
      for (const [x, z] of body) jezdec("jezdec", o.jm, 0, x, z, o.volne.otoc);
      const xs = body.map((q) => q[0]), zs = body.map((q) => q[1]);
      oddily.push({ jm: o.jm, pocet: o.pocet, tvar: o.volne.tvar, x0: Math.max(...xs), x1: Math.min(...xs), z0: Math.min(...zs), z1: Math.max(...zs) });
      return (Math.max(...zs) - Math.min(...zs)) / 2;
    }
    const rady = radyOddilu(o.pocet - (o.strelcu || 0) - o.vudcu, o.rady, o.pak);
    const sirka = Math.max(...rady);
    rady.forEach((n, ri) => {
      for (let c = 0; c < n; c++) {
        let role = "jezdec";
        if (ri === 1 && c === Math.floor(n / 2) && o.jm === korouhevV) role = "korouhev";
        else if (ri < o.rady.length) role = "kopinik";
        else if (!o.strelcu && ri < o.rady.length + 2 && (c === 0 || c === n - 1)) role = "strelec";
        jezdec(role, o.jm, ri, xSpice - ri * rozRad, zStred + (c - (n - 1) / 2) * roz);
      }
    });
    // 100 jezdců: „s každé strany dva střelce v stracencích“ – vedle špice a řady za ní
    for (let i = 0; i < (o.strelcu || 0); i++) {
      const strana = i % 2 ? 1 : -1, ri = Math.floor(i / 2);
      jezdec("strelec", o.jm, -1, xSpice - ri * rozRad, zStred + strana * ((sirka - 1) / 2 * roz + 2.5));
    }
    // vůdci před špicí
    for (let v = 0; v < o.vudcu; v++) jezdec("vudce", o.jm, -2, xSpice + PRED_SPICI, zStred + (v - (o.vudcu - 1) / 2) * ROZ_VUDCU);
    const pul = ((sirka - 1) / 2) * roz + (o.strelcu ? 2.5 : 0);
    oddily.push({ jm: o.jm, pocet: o.pocet, tvar: o.rady.length ? tvar(o) : `po ${o.pak}`,
      x0: xSpice + PRED_SPICI, x1: xSpice - (rady.length - 1) * rozRad, z0: zStred - pul, z1: zStred + pul });
    return pul;
  };

  const korouhevV = sik.sto ? "haufec" : "voj";
  const od = Object.fromEntries(sik.oddily.map((o) => [o.jm, o]));
  if (sik.sto) {
    // 100: honci rozptýleně daleko vpředu, posilci v chumlu před haufcem, haufec za nimi (vzdálenosti jsou odhad)
    oddil(od.haufec, 0, 0);
    oddil(od.posilci, 40, 0);
    oddil(od.honci, 88, 0);
  } else {
    const sirka = (o) => ((Math.max(o.pak, ...o.rady.map((n) => Math.min(n, o.pocet))) - 1) / 2) * ROZ_ZAST;
    const v = od.voj, l = od["levé stracence"], p = od["pravé stracence"];
    oddil(v, 0, 0);
    oddil(l, 0, -(sirka(v) + MEZERA + sirka(l)));
    oddil(p, 0, sirka(v) + MEZERA + sirka(p));
  }

  const pocty = {
    jezdcu: jednotky.length,
    vudcu: jednotky.filter((j) => j.role === "vudce").length,
    vOddilech: sik.oddily.reduce((a, o) => a + o.pocet, 0),
  };
  return { kusy, jednotky, pocty, oddily };
}

// Haufy za sebou (k +x): první vpředu (x0 = 0), mezi nimi mezera; před haufem 1000 velitel harcovníků
// s korouhví (PRED_HAUFEM). Jednotky haufů nesou hauf = počet, oddíly taky.
function zaSebou(poradi, jezdci, seed, mezera) {
  const kusy = [], jednotky = [], oddily = [], haufy = [];
  let predX1 = null, harcovnici = null;
  for (const p of poradi) {
    const sik = sikPro(p), st = postavSik(sik, jezdci, seed);
    const x0 = Math.max(...st.oddily.map((o) => o.x0)), x1 = Math.min(...st.oddily.map((o) => o.x1));
    let spice = predX1 === null ? 0 : predX1 - mezera;
    if (p === 1000) {                                 // „ať jest hned za harcovníky“
      harcovnici = { x: predX1 === null ? PRED_HAUFEM : spice, z: 0 };
      spice = harcovnici.x - PRED_HAUFEM;
    }
    const dx = spice - x0;
    for (const k of st.kusy) { k.x += dx; k.px += dx; }
    for (const j of st.jednotky) j.hauf = p;
    for (const o of st.oddily) { o.x0 += dx; o.x1 += dx; o.hauf = p; }
    kusy.push(...st.kusy);
    jednotky.push(...st.jednotky);
    oddily.push(...st.oddily);
    haufy.push({ pocet: p, korouhev: sik.korouhev, x0: x0 + dx, x1: x1 + dx,
      z0: Math.min(...st.oddily.map((o) => o.z0)), z1: Math.max(...st.oddily.map((o) => o.z1)) });
    predX1 = x1 + dx;
  }
  const v = vyrobce(jezdci, rng(seed + 1));
  v.jezdec("korouhev", "harcovníci", -3, harcovnici.x, harcovnici.z);
  kusy.push(...v.kusy);
  jednotky.push(...v.jednotky);
  const pocty = {
    jezdcu: jednotky.length,
    vudcu: jednotky.filter((j) => j.role === "vudce").length,
    vOddilech: oddily.reduce((a, o) => a + o.pocet, 0),
    vHaufech: jednotky.filter((j) => j.hauf).length,
  };
  return { kusy, jednotky, pocty, oddily, haufy, harcovnici };
}
// Všechny haufy s korouhvemi: 1000 vpředu, 8000 vzadu
export const postavVse = (jezdci, seed = 1490) => zaSebou(PORADI_HAUFU, jezdci, seed, MEZERA_HAUFU);
// Celé vojsko: 100 … 900, harcovníci, 1000 … 8000; každý šik ve vojsku stojí stejně jako samotný
export const postavVojsko = (jezdci, seed = 1490) => ({ ...zaSebou(PORADI_VOJSKA, jezdci, seed, MEZERA_VOJSKA), vojsko: true });
