// Model vozového vojska podle Václava Vlčka z Čenova (Naučení ku králi Vladislavovi, po 1490) – čistý JS bez three.js,
// aby šel spočítat i mimo prohlížeč (node overit.mjs). Vykreslování (dav.js) jen čte polohy kusů; další animace
// (stavění vozové hradby, pochod jinou krajinou) přidají vlastní pravidla pohybu místo třídy Pochod.
//
// Souřadnice three.js: pochod jde k +x, výška je y, divák stojí na straně −z (vlevo od směru pochodu), +z je vpravo.
// Čelo krajních řad je v x = 0, vše ostatní leží za ním (x < 0).
//
// Kus = jedna vykreslovaná věc (vůz, zápřah, vozka, pěšák, jezdec, kůň jezdce, pes). Jednotka = vůz se zápřahem
// a vozkou, nebo jezdec s koněm – kusy jedné jednotky mají stejnou polohu, natočení i fázi kroku.

export const RYCHLOST = 0.9;            // m/s – pochod v kroku (jako /heerzug)

// --- sestava ------------------------------------------------------------------------------------------
// Vlček: „A když bude 600 vozů a u každého vozu 16 lidí, tak to bude 9600 lidí.“ Krajní řady mají být delší
// (okřídlí vpředu, zavírka vzadu); poměr 1,5 : 1 je z „Jiného šikování“ připojeného k Naučení.
export const SESTAVA = {
  rozestup: 15,                         // m na vůz v řadě (vůz, zápřah a houfec vedle zápřahu – jako /heerzug)
  rady: [                               // z: příčná poloha řady; posun: o kolik vozů začíná řada za čelem
    { jm: "krajní levá", z: -40, vozu: 180, druh: "delovy", posun: 0 },
    { jm: "prostřední levá", z: -28, vozu: 120, druh: "proutenny", posun: 30 },
    { jm: "prostřední pravá", z: 28, vozu: 120, druh: "proutenny", posun: 30 },
    { jm: "krajní pravá", z: 40, vozu: 180, druh: "delovy", posun: 0 },
  ],
  houfec: [16, 20],                     // ozbrojenců u každého vozu
  // Vlček, 200 jezdců: „dva krajní šiky, v jednom 25 jezdců a ve druhém 35 jezdců a ve voji 140 jezdců. V prvním
  // krajním oddílu ať jsou dva na špici, tři za nimi a pak ať jedou po čtyřech. A v druhém krajním oddíle ať jedou
  // tři na špici, čtyři za nimi a pak ať jedou v šiku po pěti.“ Voj 140 nerozepisuje – vzor voje u 300 jezdců
  // (pět na špici, šest za nimi, dál po sedmi).
  jizda: {
    voj: { pocet: 140, rady: [5, 6], pak: 7 },
    levy: { pocet: 25, rady: [2, 3], pak: 4 },
    pravy: { pocet: 35, rady: [3, 4], pak: 5 },
  },
  kopacu: 8,                            // „ať z každého řadu přidělí 5 až 10 lidí … s motykami, rýči a sekerami“
};

// pestré barvy oděvů jako v /heerzug (pechota_houf.PALETA_*): asi třetina kopií si nechá barvy vzoru
export const PALETA_KABAT = [[0.18, 0.32, 0.62], [0.5, 0.64, 0.82], [0.3, 0.45, 0.3], [0.2, 0.36, 0.24], [0.7, 0.45, 0.45], [0.5, 0.18, 0.15], [0.55, 0.52, 0.46]];
export const PALETA_NOHAVICE = [[0.6, 0.58, 0.52], [0.62, 0.6, 0.55], [0.55, 0.52, 0.46], [0.4, 0.48, 0.6], [0.3, 0.42, 0.28], [0.62, 0.42, 0.4], [0.4, 0.08, 0.07]];
export const NEPREBARVOVAT = /jezdec_(Z1|Z4|J\d|Z1b|Z6|Z7)|sekernik|pistec|bubenik|muz_O5|zena_O5/;

// srst koní podle běžnosti (jako heerzug.js SRSTI_VAHY)
const SRSTI_VAHY = { "hnědák": 34, "tmavý hnědák": 20, "ryzák": 14, "vraník": 10, "bělouš": 8, "sivák": 8, "plavák": 6 };
export function nahodnaSrst(r) {
  const celkem = Object.values(SRSTI_VAHY).reduce((a, b) => a + b, 0);
  let x = r * celkem;
  for (const [k, v] of Object.entries(SRSTI_VAHY)) if ((x -= v) < 0) return k;
  return "hnědák";
}

export function rng(seed) {             // mulberry32 – vojsko vypadá při každém načtení stejně
  let a = seed >>> 0;
  const r = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  // stav generátoru – snímky stavu simulací pro přetáčení zpět (utok.js, vrch.js)
  r.stav = () => a;
  r.nastav = (s) => { a = s >>> 0; };
  return r;
}

// --- vzory z /heerzug ------------------------------------------------------------------------------------
// rozvrh.json Heerzugu (Blender: x vpřed, y vlevo): houf P<n> jde vedle zápřahu vozu n. Z něj se bere tvar houfce –
// poloha každého muže vůči počátku vozu, natočení, měřítko, typ a fáze kroku.
export function vzoryHoufcu(rozvrh) {
  const vozy = Object.fromEntries(rozvrh.vozy.map((v) => [v.i, v]));
  const vzory = [];
  for (let n = 1; n <= 6; n++) {
    const v = vozy[n], muzi = rozvrh.postavy.filter((p) => p.skupina === `P${n}`);
    if (!v || !muzi.length) continue;
    vzory.push(muzi.map((p) => ({
      typ: "pechota_" + p.typ,
      dx: p.x - v.x,                    // před počátkem vozu (+)
      dz: -(p.y - v.y),                 // three.js z (Blender y → −z); vzor jde vlevo od řady (dz < 0)
      rot: p.rot, s: p.s, faze: p.faze / Math.max(1, p.n_fazi),
    })).sort((a, b) => b.dx - a.dx || a.dz - b.dz));   // od čela houfu – prvních N mužů tvoří sevřený houf
  }
  return vzory;
}

// --- stavba ------------------------------------------------------------------------------------------------
// sablonyVozu: obsah vuz_1…9.json z /heerzug (vuz, vozka_soubor, tym, typ, oteze); jezdci: jezdec_*.json (kun, srst,
// pevna_srst, oteze). Vrací { kusy, jednotky, pocty }.
export function postavVojsko({ rozvrh, sablonyVozu, jezdci }, seed = 1490) {
  const r = rng(seed);
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const kusy = [], jednotky = [];
  const pocty = { vozu: 0, rady: [], houfce: [], pesich: 0, jezdcu: 0, jizda: {}, velitelu: 0, kopacu: 0, psu: 0 };

  const kus = (typ, x, z, rot = 0, s = 1, faze0 = 0, barvy = null) => {
    const k = { typ, x, y: 0, z, rot, s, faze0, barvy, px: x, py: 0, pz: z, prot: rot, ujeto: 0 };
    kusy.push(k);
    return k;
  };
  const pestre = (typ) => (NEPREBARVOVAT.test(typ) ? null : {
    kabat: r() < 0.35 ? null : vyber(PALETA_KABAT),
    nohavice: r() < 0.35 ? null : vyber(PALETA_NOHAVICE),
  });
  const pesak = (typ, x, z, rot, s, faze) => kus(typ, x, z, rot, s, faze, pestre(typ));
  // jezdec s koněm: stejná poloha i fáze; srst podle běžnosti, u jezdců z čela Heerzugu podle kresby
  const jezdec = (typ, x, z, rot = 0) => {
    const mj = jezdci[typ];
    const faze = r(), s = 0.97 + 0.06 * r();
    const j = kus(typ, x, z, rot, s, faze, pestre(typ));
    let srst = null;
    if (!mj.pevna_srst) srst = /jezdec_Z/.test(typ) ? { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 } : { srst: mj.srst, jas: 0 };
    const k = kus(mj.kun, x, z, rot, s, faze, srst);
    jednotky.push({ druh: "jezdec", kusy: { jezdec: j, kun: k }, oteze: mj.oteze || [] });
    pocty.jezdcu++;
    return j;
  };

  // vozy a houfce
  const vzory = vzoryHoufcu(rozvrh);
  const sablony = { delovy: sablonyVozu.filter((s) => s.typ === "delovy"), proutenny: sablonyVozu.filter((s) => s.typ === "proutenny") };
  const typyJ = Object.keys(jezdci).filter((t) => /jezdec_J/.test(t));
  const KOPACI = ["pechota_sekernik_O3", "pechota_muz_O5"];
  for (const rada of SESTAVA.rady) {
    const dovnitr = rada.z < 0 ? 1 : -1;  // směr ke středu sestavy (řady vlevo, z < 0, mají vnitřek na +z)
    let vozuRady = 0;
    for (let i = 0; i < rada.vozu; i++) {
      const x = -(rada.posun + i) * SESTAVA.rozestup + (r() - 0.5) * 0.6;
      const z = rada.z + (r() - 0.5) * 0.4;
      const sab = vyber(sablony[rada.druh]);
      const faze = r();
      // zápřah: čtyři koně, srst podle běžnosti (jako scena.kone_vozu v Blenderu)
      const srsti = {};
      for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
      const vuz = kus(sab.vuz, x, z, 0, 1, faze);
      const tym = kus(sab.tym, x, z, 0, 1, faze, srsti);
      const vozka = kus(sab.vozka_soubor, x, z, 0, 1, faze);
      jednotky.push({ druh: "vuz", rada: rada.jm, kusy: { vuz, tym, vozka }, oteze: sab.oteze || [], otezeTymu: sab.tym });
      vozuRady++;
      // houfec 16–20 mužů vedle zápřahu, na vnitřní straně řady
      const n = SESTAVA.houfec[0] + Math.floor(r() * (SESTAVA.houfec[1] - SESTAVA.houfec[0] + 1));
      const vzor = vzory[Math.floor(r() * vzory.length)];
      const muzu = Math.min(n, vzor.length);
      for (let m = 0; m < muzu; m++) {
        const p = vzor[m];
        // vzor z Heerzugu jde vlevo od řady (k −z): pro levé řady zrcadlit, aby houfec šel na vnitřní straně
        const dz = dovnitr > 0 ? -p.dz : p.dz, rot = dovnitr > 0 ? -p.rot : p.rot;
        pesak(p.typ, x + p.dx + (r() - 0.5) * 0.3, z + dz + (r() - 0.5) * 0.2, rot, p.s, (p.faze + 0.13 * r()) % 1);
      }
      pocty.houfce.push(muzu);
      pocty.pesich += muzu;
    }
    pocty.rady.push({ rada: rada.jm, vozu: vozuRady });
    pocty.vozu += vozuRady;

    // velení řady: vůdce s korouhví v čele (Vlček: „u každého předního vozu ať jsou korouhvice aby vozy jely
    // stejně“ – vozy se srovnávají podle korouhví), dva jezdci podél řady na vnější straně
    const x0 = -rada.posun * SESTAVA.rozestup, x1 = -(rada.posun + rada.vozu - 1) * SESTAVA.rozestup;
    jezdec("jezdec_ZA_korouhev", x0 + 16, rada.z + dovnitr * 1.5);
    for (const t of [1 / 3, 2 / 3]) jezdec(vyber(typyJ), x0 + (x1 - x0) * t + 6, rada.z - dovnitr * 4.5);
    pocty.velitelu += 3;
    // kopáči před řadou: „aby hned udělali cesty aby vozy nemeškaly“
    for (let m = 0; m < SESTAVA.kopacu; m++) {
      const typ = KOPACI[m % 2 === 0 ? 0 : 1];
      kus(typ, x0 + 28 + Math.floor(m / 4) * 1.6 + (r() - 0.5) * 0.4, rada.z + ((m % 4) - 1.5) * 1.3 + (r() - 0.5) * 0.3,
        (r() - 0.5) * 0.15, 0.96 + 0.08 * r(), r(), null);
      pocty.kopacu++;
    }
  }
  // zavírka: „A zavírku ať vedou dva, každý jeden řad.“ – za posledními vozy obou krajních řad
  for (const rada of SESTAVA.rady.filter((q) => q.druh === "delovy")) {
    const x1 = -(rada.posun + rada.vozu - 1) * SESTAVA.rozestup;
    jezdec(vyber(typyJ), x1 - 9, rada.z);
    pocty.velitelu++;
  }

  // jízda na placu mezi prostředními řadami, uprostřed jejich délky
  const prostredni = SESTAVA.rady.filter((q) => q.druh === "proutenny")[0];
  const stredX = -(prostredni.posun + (prostredni.vozu - 1) / 2) * SESTAVA.rozestup;
  const TYPY_JIZDY = [["jezdec_ZA", 35], ["jezdec_ZB", 30], ["jezdec_ZA_pistala_u_boku", 8], ["jezdec_ZB_pistala_u_boku", 8],
    ["jezdec_ZA_kuse_na_zadech", 7], ["jezdec_Z4", 4], ["jezdec_Z6", 4], ["jezdec_Z7", 4]].filter(([t]) => jezdci[t]);
  const typJizdy = () => {
    let x = r() * TYPY_JIZDY.reduce((a, [, w]) => a + w, 0);
    for (const [t, w] of TYPY_JIZDY) if ((x -= w) < 0) return t;
    return TYPY_JIZDY[0][0];
  };
  const ROZ_RAD = 3.2, ROZ_ZAST = 1.7;   // m mezi řadami a mezi jezdci v řadě
  const oddil = (o, xSpice, zStred, jm) => {
    const rady = [...o.rady];
    let zbyva = o.pocet - rady.reduce((a, b) => a + b, 0);
    while (zbyva > 0) { rady.push(Math.min(o.pak, zbyva)); zbyva -= o.pak; }
    let n = 0;
    rady.forEach((vRade, ri) => {
      for (let c = 0; c < vRade; c++) {
        // korouhev uprostřed druhé řady oddílu
        const typ = ri === 1 && c === Math.floor(vRade / 2) && jezdci.jezdec_ZA_korouhev ? "jezdec_ZA_korouhev" : typJizdy();
        jezdec(typ, xSpice - ri * ROZ_RAD + (r() - 0.5) * 0.5, zStred + (c - (vRade - 1) / 2) * ROZ_ZAST + (r() - 0.5) * 0.3, (r() - 0.5) * 0.06);
        n++;
      }
    });
    pocty.jizda[jm] = n;
    return Math.max(...rady);
  };
  const J = SESTAVA.jizda;
  const sirka = (o) => (Math.max(o.pak, ...o.rady) - 1) * ROZ_ZAST;
  oddil(J.voj, stredX + 30, 0, "voj");
  oddil(J.levy, stredX + 26, -(sirka(J.voj) / 2 + 4 + sirka(J.levy) / 2), "levý");
  oddil(J.pravy, stredX + 26, sirka(J.voj) / 2 + 4 + sirka(J.pravy) / 2, "pravý");

  // psi (jako v Heerzugu) – pár mezi houfci
  const psi = ["pes_O4", "pes_O5"];
  for (let i = 0; i < 12; i++) {
    const rada = vyber(SESTAVA.rady);
    const x = -(rada.posun + Math.floor(r() * rada.vozu)) * SESTAVA.rozestup + 12;
    kus(psi[i % 2], x, rada.z + (rada.z < 0 ? 4 : -4) + (r() - 0.5) * 2, (r() - 0.5) * 0.4, 1, r(), null);
    pocty.psu++;
  }

  pocty.kusu = kusy.length;
  pocty.delka = { krajni: SESTAVA.rady[0].vozu * SESTAVA.rozestup, prostredni: SESTAVA.rady[1].vozu * SESTAVA.rozestup };
  return { kusy, jednotky, pocty };
}

// --- pohyb: pochod v sestavě po přímce ---------------------------------------------------------------------
// ujeto = dráha pro fázi kroku a otáčení kol; px/pz/prot = poloha v čase (vůči počátku pochodu)
export class Pochod {
  constructor(vojsko, rychlost = RYCHLOST) {
    this.kusy = vojsko.kusy;
    this.rychlost = rychlost;
    this.ujeto = 0;
  }
  update(dt) {
    this.ujeto += this.rychlost * dt;
    const u = this.ujeto;
    for (const k of this.kusy) {
      k.px = k.x + u;
      k.pz = k.z;
      k.prot = k.rot;
      k.ujeto = u;
    }
  }
}
