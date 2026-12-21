// Žižkovo tažení do Uher, 1. den – Staré letopisy české, rukopis M (components/Articles/cz/rady/ZizkovoTazeniDoUher.tsx):
// „obrátiv sobě k Moravské zemi zase vozy … musili do vsí jeti a to podál, aby před ním také bezpečni byli.“
// Martin 2026-12-21: 600 vozů ve čtyřech řadách, krajní 1,5× delší než prostřední (180 | 120 | 120 | 180); Čechů 9 000
// (15 na vůz), z toho 1 000 jezdců; Uhrů 30 000 jezdců a 40 děl; krajina obecná podle textu.
//
// Scéna (čas scény v s; vozy v kroku 0,9 m/s jako pochod ve Vlčkově řádu, den je zkrácený – světlo jde podle času):
// – Žižka táhne s zavřenými vozy k Moravě (+x). Vozy na pochodu nemohou jet bokem, proto čelo a zadek zavírá 30 vozů
//   z každé krajní řady vedle sebe napříč (mezi koly 0,6 m); boky jdou natěsno (12,4 m na vůz – mezi zádí vozu
//   a koňmi dalšího 2,7 m), na rozích navazují na čelo a zadek. U každého krajního vozu dvě pavézy a za nimi dva
//   nebo tři střelci (venku, střídavě), ostatní lidé vozu a jezdci uvnitř (lidi u vozů – jízdní i pěší).
// – Uhři ho doprovázejí: 10 houfů jízdy (po 2 850) v proudech po bocích, šest oddílů jízdních střelců (po 250) blíž
//   a 40 děl za boky. Střelci dotírají („jest-li žeby mu na tažení chtěli do vozuov skočiti“): přicválají, zpomalí do
//   kroku, vystřelí z kuší a odcválají; střelci za pavézami je odrazí, několik jich padne.
// – Jednou se zastaví („kdež se najméně pozastavil, velmi mu do vojska bili“): děla se otočí ústím k vozům a bijí do
//   vojska, z obou stran se dotírá. Padlé Češi naloží na vozy, než se pohne (jinak by přes ně šli zadní vozy). Na pohyb
//   děla nestřílí – po zastavení míří na stojící vozy; pak zapřáhnou a dojedou.
// – Táhne až do noci, pak stojí – bez ohňů (žádné ohně ve scéně). Uhři ještě projedou kolem a odjedou daleko do vsí
//   (do stran za okraj krajiny).
// Všechno je funkcí času scény (pevnost i Uhři jedou po spočítaných drahách, výstřely, zásahy a padlí jsou rozvržené
// předem), takže přetáčení zpět dá totéž co přehrávání. Čistý JS.

import { rng, nahodnaSrst, vzoryHoufcu, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT, RYCHLOST } from "../vlckuv-heerzug/vojsko.js";
import { vyrobce } from "../vlckuv-rad/rad.js";
import { KABAT_NEPRITELE } from "../vlckuv-rad/jizda.js";
import { CESKY } from "../vlckuv-rad/texty.js";

// --- čísla (Martin 2026-12-21) -----------------------------------------------------------------------------------------
export const CESI = { rady: [180, 120, 120, 180], lidi: 9000, jezdcu: 1000 };
export const UHRI = { jezdcu: 30000, del: 40, houfu: 10, oddilu: 6, vOddile: 250 };

// --- tvar pevnosti (souřadnice pevnosti: x k Moravě od čela, z napříč; divák stojí na straně −z) -------------------
const VOZU = CESI.rady.reduce((a, b) => a + b, 0);
const NA_LIDI = CESI.lidi / VOZU;                         // 15 lidí na vůz
const NA_CELO = (CESI.rady[0] - CESI.rady[1]) / 2;        // 30 vozů každé krajní řady zavírá čelo, 30 zadek
const N_BOK = CESI.rady[1];                               // 120 vozů v boku (krajní) i v prostřední řadě
const P = 3.4;                                            // m – vozy vedle sebe v čele a zadku (vůz s koly 2,8 m)
const W = (NA_CELO - 0.5) * P;                            // m – krajní řady od osy (čelo sahá od jedné ke druhé)
const M = W / 3;                                          // m – prostřední řady od osy (jako ve Vozech k boji)
const S_K = 12.4, S_P = 12;                               // m na vůz v boku krajní a v prostřední řadě
const X_ZADEK = -S_K * (N_BOK + 1);                       // zadek – vozy vedle sebe za posledním vozem boků
const X_P0 = X_ZADEK / 2 + (S_P * (N_BOK - 1)) / 2;       // první vůz prostředních řad (uprostřed mezi čelem a zadkem)
const KORBA = { delovy: 2.4, proutenny: 2.025 }, KONE = 7.3;   // m – korba ± od počátku vozu, koně do 7,3 m před ním
const PASMO = W - 12;                                     // m – lidé a jezdci čela a zadku uvnitř napříč do ±PASMO
export const GEOMETRIE = { P, W, M, S_K, S_P, X_ZADEK };

// --- čas ---------------------------------------------------------------------------------------------------------------
const V = RYCHLOST;                                       // 0,9 m/s
const RAMPA = 5;                                          // s – rozjezd a zastavení
export const CASY = { STOJI: 300, JEDE: 540, NOC: 1200 }; // začne zastavovat / rozjíždět se / zastavovat na noc
const { STOJI, JEDE, NOC } = CASY;
// v noci odjíždějí houfy, pak střelci (jejich cesty ven křižují proud houfů – ten už musí být pryč; proud děl křižují
// tam, kde děla nestojí) a nakonec děla (pomalejší – jedou ve stopě střelců za nimi)
const T_HOUFY = NOC + 25, T_STRELCI = T_HOUFY + 215, T_DELA = T_STRELCI + 210;
// den: 1 = den, 0,5 = západ slunce, 0 = noc
const SVETLO = [[0, 1], [520, 1], [950, 0.5], [1200, 0.08], [1330, 0]];
const KROKY = [
  [0, "Táhne s zavřenými vozy k Moravě, Uhři ho doprovázejí"],
  [STOJI, "Zastavil se – Uhři bijí do vojska"],
  [JEDE, "Táhne dál"],
  [950, "Táhne až do noci"],
  [NOC, "Položil se bez ohňů"],
  [T_HOUFY, "Uhři projíždějí kolem a odjíždějí do vsí"],
];

const plynule = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const plynuleInt = (u) => (u <= 0 ? 0 : u >= 1 ? u - 0.5 : u * u * u - (u * u * u * u) / 2);   // ∫₀ᵘ plynule
const f = (t) => 1 - plynule((t - STOJI) / RAMPA) + plynule((t - JEDE) / RAMPA) - plynule((t - NOC) / RAMPA);
const F = (t) => t - RAMPA * plynuleInt((t - STOJI) / RAMPA) + RAMPA * plynuleInt((t - JEDE) / RAMPA) - RAMPA * plynuleInt((t - NOC) / RAMPA);
const X = (t) => V * F(t);                                // m – kam pevnost dojela
const X_S = X(STOJI + RAMPA), X_N = X(NOC + RAMPA);       // kde stojí ve dne a v noci
function svetlo(t) {
  for (let i = 1; i < SVETLO.length; i++) {
    const [t1, d1] = SVETLO[i];
    if (t < t1) { const [t0, d0] = SVETLO[i - 1]; return d0 + (d1 - d0) * plynule((t - t0) / (t1 - t0)); }
  }
  return SVETLO[SVETLO.length - 1][1];
}
// tabulka integrálu ∫ g – hodnota lineárně mezi uzly (čistá funkce času, přetáčení zpět dá totéž)
function integral(g, t0, t1, dt = 0.05) {
  const n = Math.ceil((t1 - t0) / dt), h = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++) h[i] = h[i - 1] + 0.5 * dt * (g(t0 + (i - 1) * dt) + g(t0 + i * dt));
  return (t) => {
    const u = (t - t0) / dt;
    if (u <= 0) return 0;
    if (u >= n) return h[n];
    const i = Math.floor(u);
    return h[i] + (h[i + 1] - h[i]) * (u - i);
  };
}

// --- Uhři: dráhy -------------------------------------------------------------------------------------------------------
const Z_HOUFY = 450, Z_DELA = 320, Z_DELA2 = 340, Z_STRELCI = 250;   // m od osy – proudy houfů, děla, střelci
const SLOUPEC = 20, ROZ_SL = 1.7, ROZ_RAD = 3.2;          // houfy ve sloupci po 20, 1,7 m vedle sebe, řady po 3,2 m
const HLAVY = [260, -220, -700, -1180, -1660];            // m – čela houfů na každé straně
const ODDILY = [-250, -750, -1250];                       // m – středy oddílů střelců na každé straně (oddíl 462 m, mezi oddíly 38 m)
const RADA_ST = 84, ROZ_ST = 5.5;                         // střelci ve třech řadách po 84, 5,5 m od sebe (oddíl 462 m)
const BLIZKO = 35, DAL = 7;                               // m – jízdní střelci přijedou na 35 m k pavézám (Martin: zblízka);
                                                          // kde už leží padlí z dřívějšího nájezdu, zastaví o 7 m dál
const DELA_X = (j) => -1015 - 25 * j;                     // děla po 20 na stranách u zadní třetiny
const D_KOLEM = 250, R_VEN = 120, Z_SKRYT = 1400;         // noc: kolem 250 m, oblouk ven, za Z_SKRYT jsou ve vsích
const V_NOC = 4.4, V_DELA_NOC = 2.6;                      // m/s
const TERMIN_NAJEZDU = [[1, 30], [5, 100], [4, 200], [0, STOJI + 25], [3, STOJI + 75], [2, STOJI + 140], [5, JEDE + 100], [1, JEDE + 300], [4, JEDE + 480]];

// noční dráha: rovně podél proudu (z = zL k +x) od x0 do x0 + D_KOLEM, oblouk ven (sg) o poloměru R_VEN, rovně ven;
// σ od x0 → [x, z, tx, tz]
function nocniPoz(x0, zL, sg, s) {
  const L0 = D_KOLEM, A = (Math.PI / 2) * R_VEN;
  if (s <= L0) return [x0 + s, zL, 1, 0];
  if (s <= L0 + A) {
    const fi = (s - L0) / R_VEN;
    return [x0 + L0 + R_VEN * Math.sin(fi), zL + sg * R_VEN * (1 - Math.cos(fi)), Math.cos(fi), sg * Math.sin(fi)];
  }
  return [x0 + L0 + R_VEN, zL + sg * (R_VEN + s - L0 - A), 0, sg];
}
// jezdec v proudu: o dx podél dráhy, o dz napříč (na rovném úseku +z) → [x, z, natočení]
function vProudu(x0, zL, sg, s, dx, dz) {
  const [x, z, tx, tz] = nocniPoz(x0, zL, sg, s + dx);
  return [x - dz * tz, z + dz * tx, Math.atan2(-tz, tx)];
}
const sigmaNoc = (t, t0, v, v0 = 0, rampa = 8) => (t <= t0 ? 0 : v0 * (t - t0) + (v - v0) * rampa * plynuleInt((t - t0) / rampa));
const kdyUjede = (s, t0, v, v0 = 0, rampa = 8) => { let a = t0, b = t0 + 1e5; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (sigmaNoc(m, t0, v, v0, rampa) < s) a = m; else b = m; } return b; };

// dotírání jízdních střelců – dráha oddílu vůči stanovišti (x podél, z k vozům): rovně k vozům, otočka o poloměru
// RU kolem vrcholu (dist m od pavéz, zpomalí do kroku a vystřelí), rovně zpátky, krokem zpátky na stanoviště
const najezdy = new Map();
const najezd = (dist) => {
  if (!najezdy.has(dist)) najezdy.set(dist, vyrobNajezd(W + 4 + dist));
  return najezdy.get(dist);
};
function vyrobNajezd(zApex) {
  const RU = 6, L1 = 244 - zApex - RU, OB = Math.PI * RU, S1 = L1, S2 = L1 + OB, S3 = S2 + L1, L = S3 + 2 * RU;
  const poz = (s) => {
    if (s <= S1) return [0, s, 0, 1];
    if (s <= S2) { const fi = (s - S1) / RU; return [RU - RU * Math.cos(fi), L1 + RU * Math.sin(fi), Math.sin(fi), Math.cos(fi)]; }
    if (s <= S3) return [2 * RU, L1 - (s - S2), 0, -1];
    return [2 * RU - (s - S3), 0, -1, 0];
  };
  const v = (s) => {
    if (s <= S1) return Math.min(0.4 + 5.1 * plynule(s / 15), 1.4 + 4.1 * plynule((S1 - s) / 22));
    if (s <= S2) return 1.4;
    if (s <= S3) return Math.min(1.4 + 4.1 * plynule((s - S2) / 12), 0.4 + 5.1 * plynule((S3 - s) / 18));
    return 0.4;
  };
  const ds = 0.05, n = Math.ceil(L / ds), tau = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++) tau[i] = tau[i - 1] + ds / v((i - 0.5) * ds);
  const sZ = (t) => {                                     // dráha v čase t od začátku nájezdu
    if (t <= 0) return 0;
    if (t >= tau[n]) return L;
    let a = 0, b = n;
    while (b - a > 1) { const m = (a + b) >> 1; if (tau[m] <= t) a = m; else b = m; }
    return (a + (t - tau[a]) / (tau[b] - tau[a])) * ds;
  };
  const apex = tau[Math.round((S1 + OB / 2) / ds)];
  return { poz, sZ, T: tau[n], apex, L, zApex };
}

// --- stavba -----------------------------------------------------------------------------------------------------------
export function postavDen1({ rozvrh, sablonyVozu, jezdci, vyska }, seed = 1423) {
  const r = rng(seed);
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const kusy = [], jednotky = [];
  const kus = (typ, x, z, rot = 0, s = 1, faze0 = 0, barvy = null) => {
    const k = { typ, x, y: 0, z, rot, s, faze0, barvy, px: x, py: 0, pz: z, prot: rot, ujeto: 0 };
    kusy.push(k);
    return k;
  };
  const pestre = (typ) => (NEPREBARVOVAT.test(typ) ? null : {
    kabat: r() < 0.35 ? null : vyber(PALETA_KABAT),
    nohavice: r() < 0.35 ? null : vyber(PALETA_NOHAVICE),
  });
  const pesak = (typ, x, z, rot = 0, s = 0.97 + 0.06 * r()) => kus(typ, x, z, rot, s, r(), pestre(typ));
  const sablony = { delovy: sablonyVozu.filter((s) => s.typ === "delovy"), proutenny: sablonyVozu.filter((s) => s.typ === "proutenny") };
  const vzory = vzoryHoufcu(rozvrh);
  const typyPesich = [...new Set(vzory.flat().map((p) => p.typ))];
  const STRELCI = ["pechota_strelec_C", "pechota_strelec_F", "pechota_strelec_G"];
  const vyrCesi = vyrobce(jezdci, r);

  // 1. vozy: krajní řady (čelo, bok, zadek), prostřední řady
  const RADY = [
    { jm: "krajní levá", vozu: CESI.rady[0], druh: "delovy", z: -W },
    { jm: "prostřední levá", vozu: CESI.rady[1], druh: "proutenny", z: -M },
    { jm: "prostřední pravá", vozu: CESI.rady[2], druh: "proutenny", z: M },
    { jm: "krajní pravá", vozu: CESI.rady[3], druh: "delovy", z: W },
  ];
  const vozy = [];
  const vuz = (rada, cast, lx, lz) => {
    const sab = vyber(sablony[rada.druh]), faze = r(), srsti = {};
    for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
    const j = { druh: "vuz", rada: rada.jm, cast, kusy: { vuz: kus(sab.vuz, lx, lz, 0, 1, faze), tym: kus(sab.tym, lx, lz, 0, 1, faze, srsti), vozka: kus(sab.vozka_soubor, lx, lz, 0, 1, faze) }, oteze: sab.oteze || [], otezeTymu: sab.tym };
    jednotky.push(j);
    vozy.push({ j, rada: rada.jm, cast, lx, lz, korba: KORBA[rada.druh] });
  };
  for (const rada of RADY) {
    const krajni = rada.druh === "delovy", sg = Math.sign(rada.z);
    const napric = sg < 0 ? [...Array(NA_CELO).keys()] : [...Array(NA_CELO).keys()].map((k) => k + NA_CELO);   // čelo a zadek
    if (krajni) for (const k of napric) vuz(rada, "celo", 0, (k - (2 * NA_CELO - 1) / 2) * P);
    for (let i = 0; i < N_BOK; i++) vuz(rada, "bok", krajni ? -S_K * (i + 1) : X_P0 - S_P * i, rada.z);
    if (krajni) for (const k of napric) vuz(rada, "zadek", X_ZADEK, (k - (2 * NA_CELO - 1) / 2) * P);
  }

  // 2. lidé u vozů: u krajních dvě pavézy a 2 / 3 střelci venku, jezdci a ostatní pěší uvnitř (15 na vůz, 1 000 jezdců)
  const lide = [];
  const krajniVozy = vozy.filter((v) => v.rada.startsWith("krajní"));
  const jezdcuKrajnich = CESI.jezdcu - 2 * (vozy.length - krajniVozy.length);
  const pasmo = { celo: { pesi: [], jezdci: [] }, zadek: { pesi: [], jezdci: [] } };
  const clovek = (vi, role, k, lx, lz, lrot = 0, kun = null) => lide.push({ k, kun, vuz: vi, role, lx, lz, lrot });
  vozy.forEach((v, vi) => {
    const krajni = v.rada.startsWith("krajní"), sg = Math.sign(v.lz) || 1;
    let jezdcu = 2, strelcu = 0;
    if (krajni) {
      const i = krajniVozy.indexOf(v);
      jezdcu = Math.floor(((i + 1) * jezdcuKrajnich) / krajniVozy.length) - Math.floor((i * jezdcuKrajnich) / krajniVozy.length);
      strelcu = i % 2 ? 3 : 2;
      // pavézy a za nimi (blíž k vozu) střelci
      const ven = v.cast === "celo" ? [[10.3, -0.85], [10.3, 0.85]] : v.cast === "zadek" ? [[-KORBA.delovy - 3, -0.85], [-KORBA.delovy - 3, 0.85]] : [[0.8, 4], [5.2, 4]];
      for (const [a, b] of ven) clovek(vi, "pavéza", pesak("pechota_halapartnik_N_paveza", 0, 0), ...(v.cast === "bok" ? [v.lx + a, sg * (W + b)] : [v.lx + a, v.lz + b]));
      const st = v.cast === "bok" ? (strelcu === 2 ? [0.9, 5.3] : [-0.4, 3, 6.4]).map((a) => [v.lx + a, sg * (W + 2.4)])
        : (strelcu === 2 ? [-0.9, 0.9] : [-1.15, 0, 1.15]).map((b) => [v.cast === "celo" ? 8.6 : X_ZADEK - KORBA.delovy - 1.4, v.lz + b]);
      for (const [x, z] of st) clovek(vi, "střelec", pesak(vyber(STRELCI), 0, 0), x, z);
    }
    const pesich = NA_LIDI - jezdcu - strelcu - (krajni ? 2 : 0);
    if (v.cast === "bok") {
      // pěší vedle spřežení na vnitřní straně (houfec z Heerzugu, o 1,6 m dál od řady), jezdci ještě dál uvnitř
      const vzor = vyber(vzory), dovnitr = -sg;
      for (let m = 0; m < pesich; m++) {
        const p = vzor[m];
        const lz = v.lz + dovnitr * (-p.dz + 1.6), lrot = dovnitr > 0 ? -p.rot : p.rot;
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
  // lidé čela a zadku uvnitř: pěší ve čtyřech řadách napříč, jezdci ve dvou za nimi (u svého vozu podle z)
  for (const [cast, pas] of Object.entries(pasmo)) {
    const rady = cast === "celo" ? [-3.6, -4.8, -6, -7.2] : [8.6, 9.8, 11, 12.2].map((x) => X_ZADEK + x);
    const radyJ = cast === "celo" ? [-9.5, -12.5] : [14.5, 17.5].map((x) => X_ZADEK + x);
    const rozmisti = (lid, rr, poJednom) => {
      lid.sort((a, b) => a[1] - b[1]);
      const sloupcu = Math.ceil(lid.length / rr.length), roz = (2 * PASMO) / sloupcu;
      lid.forEach(([vi], i) => {
        const x = rr[i % rr.length], z = -PASMO + (Math.floor(i / rr.length) + 0.5) * roz;
        poJednom(vi, x + (r() - 0.5) * 0.2, z + (r() - 0.5) * 0.2);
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

  // 3. Uhři: houfy v proudech po bocích, oddíly jízdních střelců, děla
  const vyrU = vyrobce(jezdci, r);
  const houfy = [], oddily = [], dela = [];
  const jedenU = (role, x, z) => { vyrU.jezdec(role, null, -1, x, z, 0); return vyrU.jednotky[vyrU.jednotky.length - 1]; };
  const naHouf = (UHRI.jezdcu - UHRI.oddilu * UHRI.vOddile) / UHRI.houfu;
  for (const sg of [-1, 1]) for (const hx of HLAVY) {
    const h = { sg, hx, zL: sg * Z_HOUFY, jezdci: [] };
    for (let n = 0; n < naHouf; n++) {
      const ri = Math.floor(n / SLOUPEC), ci = n % SLOUPEC;
      const j = jedenU("jezdec", hx - ri * ROZ_RAD, h.zL + (ci - (SLOUPEC - 1) / 2) * ROZ_SL);
      h.jezdci.push({ j, dx: j.kusy.kun.x - hx, dz: j.kusy.kun.z - h.zL });
    }
    houfy.push(h);
  }
  for (const sg of [-1, 1]) for (const c of ODDILY) {
    const o = { sg, c, i: oddily.length, jezdci: [] };
    for (let n = 0; n < UHRI.vOddile; n++) {
      const rank = Math.floor(n / RADA_ST), fi = n % RADA_ST;
      const j = jedenU("strelec", c + (fi - (RADA_ST - 1) / 2) * ROZ_ST + (rank === 1 ? ROZ_ST / 2 : 0), sg * (244 + 6 * rank));
      const a = r() * 2 * Math.PI, m = Math.sqrt(r());
      o.jezdci.push({ j, rank, bx: j.kusy.kun.x, bz: j.kusy.kun.z, jit: [Math.cos(a) * m, Math.sin(a) * m] });
    }
    oddily.push(o);
  }
  const SAB_DELA = sablony.delovy;
  for (const sg of [-1, 1]) for (let i = 0; i < UHRI.del / 2; i++) {
    const g = DELA_X(i), z = sg * Z_DELA, sab = vyber(SAB_DELA), faze = r(), srsti = {};
    for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
    const houfnice = kus("houfnice", g, z, Math.PI), tym = kus(sab.tym, g, z, 0, 1, faze, srsti), vozka = kus(sab.vozka_soubor, g, z, 0, 1, faze);
    houfnice.vzad = true;
    const j = { druh: "houfnice", kusy: { houfnice, tym, vozka }, oteze: [], nepritel: true };
    jednotky.push(j);
    const obsluha = [-2, 2].map((b) => kus("pechota_halapartnik_M", g, z + b, 0, 0.97 + 0.06 * r(), r(),
      { kabat: KABAT_NEPRITELE[Math.floor(r() * 3)], nohavice: [0.22, 0.17, 0.13] }));
    dela.push({ j, sg, g, i: dela.length, obsluha });
  }
  for (const j of vyrU.jednotky) {
    j.nepritel = true;
    const jz = j.kusy.jezdec;
    if (jz.barvy !== null || !/J\d|Z1|Z4|Z6|Z7/.test(jz.typ)) jz.barvy = { kabat: KABAT_NEPRITELE[Math.floor(r() * 3)], nohavice: [0.22, 0.17, 0.13] };
  }
  for (const d of dela) for (const k of [...Object.values(d.j.kusy), ...d.obsluha]) k.nep = true;
  for (const j of vyrU.jednotky) for (const k of Object.values(j.kusy)) k.nep = true;
  kusy.push(...vyrU.kusy);
  jednotky.push(...vyrU.jednotky);

  // výšky terénu: krajina je periodická v x (díl L = 1600 m) – mřížka po 4 m (Uhři jezdí po vlnách, pevnost je na rovině)
  const vyskaUhru = mrizkaVysek(vyska);
  const pocty = {
    vozu: vozy.length, cechu: lide.length, jezdcu: lide.filter((l) => l.role === "jezdec").length,
    pesich: lide.filter((l) => l.role !== "jezdec").length, paveznici: lide.filter((l) => l.role === "pavéza").length,
    strelci: lide.filter((l) => l.role === "střelec").length, uhru: vyrU.jednotky.length, del: dela.length,
  };
  return {
    kusy, jednotky, vozy, lide, rady: RADY.map(({ jm, vozu, druh }) => ({ jm, vozu, druh })), uhri: { houfy, oddily, dela },
    pocty, G: GEOMETRIE, vyska: vyska || (() => 0), vyskaUhru,
    obrys: { x0: 60, x1: X_ZADEK - 40, z0: -290, z1: 290 },
  };
}

function mrizkaVysek(vyska) {
  if (!vyska) return () => 0;
  const L = 1600, K = 4, nx = L / K, Z0 = -Z_SKRYT - 60, nz = Math.ceil((2 * (Z_SKRYT + 60)) / K) + 1;
  const h = new Float32Array(nx * nz);
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const z = Z0 + j * K;
    h[i * nz + j] = Math.abs(z) <= 130 ? 0 : vyska(i * K, z);
  }
  return (x, z) => {
    if (Math.abs(z) <= 128) return 0;
    const u = ((((x % L) + L) % L) / K), v = Math.max(0, Math.min(nz - 1.001, (z - Z0) / K));
    const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, i2 = (i + 1) % nx;
    return (h[i * nz + j] * (1 - a) + h[i2 * nz + j] * a) * (1 - b) + (h[i * nz + j + 1] * (1 - a) + h[i2 * nz + j + 1] * a) * b;
  };
}

// --- scénář -------------------------------------------------------------------------------------------------------------
const T_VZEP = 0.45, T_PAD = 0.8, VZEP = 0.4, PATA = -0.65, BOK_KONE = 0.32, ZADA = 0.17;   // pád koně a jezdce (utok.js)
const LET = 0.7, DOSTREL = 280;                           // s – let koule; m – dostřel děl
const DEPLOY = 4 * Math.PI + 4, V_DELO = 1.2;             // m – oblouk o poloměru 8 m ven a 4 m rovně; m/s
const T_NASAD = STOJI + RAMPA + 1, T_NASAZENO = T_NASAD + DEPLOY / V_DELO;
const T_ZAPRAH = JEDE + RAMPA, T_ZAPRAZENO = T_ZAPRAH + (4 * Math.PI) / V_DELO;
const POSLEDNI_RANA = JEDE - 45;

class Den1 {
  constructor(st) {
    this.st = st;
    this.vlastni = true;
    this.zpet = true;                                     // umí zpátky sama (vše je funkcí času)
    this.vystrely = [];
    this.T = { ...CASY, HOUFY: T_HOUFY, DELA: T_DELA, STRELCI: T_STRELCI };
    this.kroky = KROKY.map(([t, popis]) => ({ t, popis }));
    this.vy = st.vyskaUhru;
    // houfy: ve dne nejméně 0,3 m/s (když vozy stojí, pomalu jedou dál – koně nestojí), v noci odjedou
    this.G = integral((t) => Math.max(V * f(t), 0.3), 0, T_HOUFY + 1);
    // děla po zapřažení dojíždějí na své místo u pevnosti: zpoždění e(t) za místem (e' = V·f − v, v ≤ 2,6 m/s)
    {
      const dt = 0.05, n = Math.ceil((T_DELA + 1 - T_ZAPRAZENO) / dt), e = new Float64Array(n + 1);
      e[0] = X(T_ZAPRAZENO) - X_S - 16;
      for (let i = 1; i <= n; i++) {
        const t = T_ZAPRAZENO + (i - 1) * dt, v = Math.max(0, Math.min(2.6, V * f(t) + 0.12 * e[i - 1]));
        e[i] = e[i - 1] + dt * (V * f(t) - v);
      }
      this.eDela = (t) => { const u = Math.max(0, Math.min(n, (t - T_ZAPRAZENO) / dt)), i = Math.min(n - 1, Math.floor(u)); return e[i] + (e[i + 1] - e[i]) * (u - i); };
    }
    this.rozvrhni();
    // konec: všichni Uhři ve vsích (za Z_SKRYT)
    const sHouf = Z_SKRYT - Z_HOUFY - R_VEN + D_KOLEM + (Math.PI / 2) * R_VEN + ROZ_RAD * Math.ceil(UHRI.jezdcu / UHRI.houfu / SLOUPEC) + 20;
    const sDel = Z_SKRYT - Z_DELA2 - R_VEN + D_KOLEM + (Math.PI / 2) * R_VEN + 10;
    const sStr = Z_SKRYT - Z_STRELCI - R_VEN + D_KOLEM + (Math.PI / 2) * R_VEN + (RADA_ST * ROZ_ST) / 2 + 10;
    this.delka = Math.max(kdyUjede(sHouf, T_HOUFY, V_NOC, 0.3), kdyUjede(sDel, T_DELA, V_DELA_NOC, 0, 6), kdyUjede(sStr, T_STRELCI, V_NOC)) + 15;
    this.restart();
  }
  X(t) { return X(t); }
  rychlost(t) { return V * f(t); }

  // výstřely, zásahy a padlí – předem, deterministicky
  rozvrhni() {
    const st = this.st, r = rng(77), U = (a, b) => a + (b - a) * r();
    const ud = [], ztraty = [];
    // a) dotírání jízdních střelců: kuše ve vrcholu, střelci za pavézami těsně před ním, padne 6–12 % přední řady
    this.najezdy = st.uhri.oddily.map(() => []);
    const useky = [];                                      // [strana, x0, x1, vrstva] – kde už leží padlí
    for (const [oi, t0] of TERMIN_NAJEZDU) {
      const o = st.uhri.oddily[oi], pul = (RADA_ST * ROZ_ST) / 2;
      const x0 = X(t0) + o.c - pul - 6, x1 = X(t0) + o.c + pul + 18;
      const vrstva = Math.max(-1, ...useky.filter((u) => u[0] === o.sg && u[1] < x1 && x0 < u[2]).map((u) => u[3])) + 1;
      useky.push([o.sg, x0, x1, vrstva]);
      const N = najezd(BLIZKO + DAL * vrstva), tA = t0 + N.apex;
      this.najezdy[oi].push({ t0, N });
      for (const q of o.jezdci) if (!q.padl) ud.push({ t: tA + U(-0.6, 0.6) + q.rank * 0.15, druh: "kuše", oddil: o, q });
      const sx0 = o.c - pul - 5, sx1 = o.c + pul + 2 * 6 + 5;   // střelci za pavézami naproti oddílu
      for (const l of st.lide) {
        if (l.role !== "střelec" || st.vozy[l.vuz].cast !== "bok" || Math.sign(l.lz) !== o.sg || l.lx < sx0 || l.lx > sx1) continue;
        const t = tA - U(0.3, 2.5);
        (l.rany ??= []).push(t);
        ud.push({ t, druh: "ručnice", l });
      }
      const predni = o.jezdci.filter((q) => q.rank === 0 && !q.padl);
      const n = Math.round(predni.length * U(0.06, 0.12));
      for (let i = 0; i < n && predni.length; i++) {
        const q = predni.splice(Math.floor(r() * predni.length), 1)[0], t = tA + U(0.05, 0.8);
        // zasažený kůň se vzepne a padne o 1,6 m blíž k vozům – sem ostatní z nájezdu nedojedou (vrchol je nejblíž)
        const [x, z, rot] = this.poziceStrelce(o, q, t);
        q.padl = { t, x0: x, z0: z, x, z: z - o.sg * 1.6, rot, strana: -o.sg };
        ztraty.push({ t, kdo: "uhri", kusy: [q.j.kusy.jezdec, q.j.kusy.kun] });
      }
    }
    // b) děla během zastavení: míří na náhodného Čecha v dostřelu, asi polovina ran mine; koule srazí, koho potká
    //    (do 7 mužů), padlí leží tam, kde je jejich tělo nikomu nepřekáží; před rozjezdem je naloží na vozy
    const pesi = st.lide.filter((l) => l.role !== "jezdec");
    const bunka = new Map(), C = 4, kb = (x, z) => `${Math.floor(x / C)},${Math.floor(z / C)}`;
    for (const l of pesi) { const k = kb(l.lx, l.lz); if (!bunka.has(k)) bunka.set(k, []); bunka.get(k).push(l); }
    const kolem = (x, z, rr) => { const out = []; for (let i = Math.floor((x - rr) / C); i <= Math.floor((x + rr) / C); i++) for (let j = Math.floor((z - rr) / C); j <= Math.floor((z + rr) / C); j++) out.push(...(bunka.get(`${i},${j}`) || [])); return out; };
    const kone = st.lide.filter((l) => l.role === "jezdec");   // koně jezdců: úsečka ±0,6 m, poloměr 0,45 m
    const obd = st.vozy.flatMap((v) => [[v.lx, v.lz, v.korba + 0.3, 1.7], [v.lx + 5.3, v.lz, 2.3, 1.3]]);   // vozy a spřežení (+ 0,3 m)
    const tela = [];                                       // [ax, az, bx, bz] ležících
    const odUsecky = (px, pz, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz, u = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l2)); return Math.hypot(px - ax - u * dx, pz - az - u * dz); };
    const volneTelo = (l, rot) => {
      const fx = Math.cos(rot), fz = -Math.sin(rot), sx = Math.sin(rot), sz = Math.cos(rot);
      for (const [b, sklon, naklon] of [[[-fx, -fz], Math.PI / 2, 0], [[sx, sz], 0, Math.PI / 2], [[-sx, -sz], 0, -Math.PI / 2], [[fx, fz], -Math.PI / 2, 0]]) {
        const ax = l.lx + 0.25 * b[0], az = l.lz + 0.25 * b[1], bx = l.lx + 1.75 * b[0], bz = l.lz + 1.75 * b[1];
        if (kolem(l.lx, l.lz, 2.5).some((q) => q !== l && !q.padl && odUsecky(q.lx, q.lz, ax, az, bx, bz) < 0.62)) continue;
        if (kone.some((q) => Math.abs(q.lx - l.lx) < 4 && Math.abs(q.lz - l.lz) < 4 && [0, 0.25, 0.5, 0.75, 1].some((u) =>
          odUsecky(ax + u * (bx - ax), az + u * (bz - az), q.lx - 0.6, q.lz, q.lx + 0.6, q.lz) < 0.9))) continue;
        if (tela.some((s) => Math.min(odUsecky(s[0], s[1], ax, az, bx, bz), odUsecky(s[2], s[3], ax, az, bx, bz), odUsecky(ax, az, s[0], s[1], s[2], s[3]), odUsecky(bx, bz, s[0], s[1], s[2], s[3])) < 0.65)) continue;
        if (obd.some(([cx, cz, a, bb]) => Math.abs(cx - (ax + bx) / 2) < a + 1 && [[ax, az], [bx, bz], [(ax + bx) / 2, (az + bz) / 2]].some(([x, z]) => Math.abs(x - cx) < a && Math.abs(z - cz) < bb))) continue;
        return { sklon, naklon, telo: [ax, az, bx, bz] };
      }
      return null;
    };
    this.rany = [];
    for (const d of st.uhri.dela) {
      const gx = X_S + d.g + 8, gz = d.sg * (Z_DELA + 12), muzRot = d.sg * Math.PI / 2;   // ústí k vozům
      const kandidati = pesi.filter((l) => Math.hypot(l.lx + X_S - gx, l.lz - gz) <= DOSTREL);
      for (let t = T_NASAZENO + U(15, 35); t <= POSLEDNI_RANA; t += U(55, 85)) {
        const bod = [gx + 2.2 * Math.cos(muzRot), 1.1, gz - 2.2 * Math.sin(muzRot)];
        ud.push({ t, druh: "houfnice", delo: d.i, bod, smer: muzRot });
        const zivi = kandidati.filter((l) => !l.padl);
        if (!zivi.length) continue;
        const cil = zivi[Math.floor(r() * zivi.length)], tx = cil.lx + X_S, tz = cil.lz;
        const dl = Math.hypot(tx - gx, tz - gz), ux = (tx - gx) / dl, uz = (tz - gz) / dl;
        const u = r(), zasah = u < 0.5;
        let ix = tx, iz = tz;
        if (zasah) { const o = U(-1.2, 1.2); ix += ux * o; iz += uz * o; }
        else if (u < 0.7) { const o = U(15, 50); ix -= ux * o; iz -= uz * o; }
        else if (u < 0.85) { const o = U(10, 35); ix += ux * o; iz += uz * o; }
        else { const o = U(4, 12) * (r() < 0.5 ? -1 : 1); ix += -uz * o; iz += ux * o; }
        const tD = t + LET, Lb = U(12, 35), rana = this.rany.length;
        ud.push({ t: tD, druh: "dopad", bod: [ix, 0, iz] });
        this.rany.push({ t, delo: d.i, cil: [tx, tz], dopad: [ix, iz], zasah });
        const potka = pesi.filter((l) => !l.padl).map((l) => {
          const px = l.lx + X_S - ix, pz = l.lz - iz, podel = px * ux + pz * uz, napric = Math.abs(-px * uz + pz * ux);
          return { l, podel, napric };
        }).filter((q) => q.podel >= -1 && q.podel <= Lb && q.napric <= 0.5).sort((a, b) => a.podel - b.podel);
        let padlo = 0;
        for (const { l, podel } of potka) {
          if (padlo >= 7) break;
          const tH = tD + Math.max(0, podel) / 150, rot = this.rotCecha(l, tH), pad = volneTelo(l, rot);
          if (!pad) continue;
          l.padl = { t: tH, rot, ...pad, tSkryt: Math.max(tH + 15, U(JEDE - 25, JEDE - 3)) };
          tela.push(pad.telo);
          ztraty.push({ t: tH, kdo: "cesi", kusy: [l.k], rana, tSkryt: l.padl.tSkryt });
          padlo++;
        }
      }
    }
    ud.sort((a, b) => a.t - b.t);
    this.udalosti = ud;
    this.ztraty = ztraty.sort((a, b) => a.t - b.t);
    this.padliCesi = st.lide.filter((l) => l.padl);
    this.padliUhri = st.uhri.oddily.flatMap((o) => o.jezdci.filter((q) => q.padl).map((q) => [o, q]));
  }

  // natočení Čecha v čase t: pavézy a střelci se na zastavení otočí ven, střelci na dotírání jen na výstřel
  rotCecha(l, t) {
    if (l.role !== "pavéza" && l.role !== "střelec") return l.lrot;
    const v = this.st.vozy[l.vuz], ven = v.cast === "celo" ? 0 : v.cast === "zadek" ? Math.PI : (Math.sign(l.lz) < 0 ? Math.PI / 2 : -Math.PI / 2);
    let u = 1 - f(t);
    if (l.rany) for (const tr of l.rany) u = Math.max(u, plynule((t - tr + 2.2) / 1.2) * (1 - plynule((t - tr - 1) / 1.2)));
    return l.lrot + (ven - l.lrot) * u;
  }
  // oddíl jízdních střelců: posun stanoviště (nájezd, krokem dokola, když vozy stojí) v čase t → [dx podél, dz k vozům]
  posunOddilu(o, t) {
    let dx = 0, dz = 0;
    for (const { t0, N } of this.najezdy[o.i]) {
      if (t < t0 || t > t0 + N.T) continue;
      const p = N.poz(N.sZ(t - t0));
      dx += p[0]; dz += p[1];
    }
    // když vozy stojí, oddíl krokem objíždí malý kruh (r 6 m, 60 s) směrem od vozů – koně nestojí
    // (při nájezdu ne – jinak by se po vrcholu přiblížil k vozům víc než ve vrcholu, kde padají zasažení)
    let K = (1 - f(t)) * (1 - plynule((t - (T_STRELCI - 12)) / 12));
    for (const { t0, N } of this.najezdy[o.i]) K *= 1 - plynule((t - t0 + 8) / 8) * (1 - plynule((t - t0 - N.T) / 8));
    const tau = t - (t < NOC ? STOJI : NOC), w = (2 * Math.PI) / 60;
    dx += K * 6 * Math.sin(w * tau);
    dz -= K * 6 * (1 - Math.cos(w * tau));
    return [dx, dz];
  }
  // jezdec oddílu střelců v čase t → [x, z, natočení]
  poziceStrelce(o, q, t) {
    if (t >= T_STRELCI) {
      const s = sigmaNoc(t, T_STRELCI, V_NOC);
      return vProudu(X_N + o.c, o.sg * Z_STRELCI, o.sg, s, q.bx - o.c, q.bz - o.sg * Z_STRELCI);
    }
    const [dx, dz] = this.posunOddilu(o, t), [ax, az] = this.posunOddilu(o, t - 0.1);
    const x = X(t) + dx, z = -o.sg * dz, vx = (x - X(t - 0.1) - ax) / 0.1, vz = (z + o.sg * az) / 0.1;
    let jx = 0, jz = 0;                                    // po salvě se řady rozvolní a zase srovnají
    for (const { t0, N } of this.najezdy[o.i]) {
      const tau = t - t0;
      if (tau <= N.apex || tau > N.T) continue;
      const e = plynule((tau - N.apex) / 6) * (1 - plynule((tau - (N.T - 20)) / 18));
      jx += q.jit[0] * e; jz += q.jit[1] * e;
    }
    const rot = Math.hypot(vx, vz) < 0.05 ? 0 : Math.atan2(-vz, vx);
    return [x + q.bx + jx, z + q.bz + jz, rot];
  }
  // dělo v čase t → [x, z, natočení spřežení, nasazeno 0–1]
  poziceDela(d, t) {
    const zL = d.sg * Z_DELA;
    if (t < T_NASAD) return [X(t) + d.g, zL, 0, 0];
    const xs = X_S + d.g;
    if (t < T_ZAPRAH) {
      const p = Math.min(DEPLOY, (t - T_NASAD) * V_DELO), A = 4 * Math.PI;
      const nas = plynule((t - T_NASAZENO) / 2) * (1 - plynule((t - T_ZAPRAH + 2) / 2));   // obsluha k ústí a zpátky
      if (p <= A) { const fi = p / 8; return [xs + 8 * Math.sin(fi), zL + d.sg * 8 * (1 - Math.cos(fi)), Math.atan2(-d.sg * Math.sin(fi), Math.cos(fi)), nas]; }
      return [xs + 8, zL + d.sg * (8 + p - A), -d.sg * Math.PI / 2, nas];
    }
    if (t < T_ZAPRAZENO) {
      const psi = ((t - T_ZAPRAH) * V_DELO) / 8;
      return [xs + 16 - 8 * Math.cos(psi), zL + d.sg * (12 + 8 * Math.sin(psi)), Math.atan2(-d.sg * Math.cos(psi), Math.sin(psi)), 0];
    }
    if (t < T_DELA) return [X(t) + d.g - this.eDela(t), d.sg * Z_DELA2, 0, 0];
    const s = sigmaNoc(t, T_DELA, V_DELA_NOC, 0, 6), [x, z, tx, tz] = nocniPoz(X_N + d.g - this.eDela(T_DELA), d.sg * Z_DELA2, d.sg, s);
    return [x, z, Math.atan2(-tz, tx), 0];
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

  // výstřely (t0, t1] pro přehrávač: { t, bod, smer, zdroj } palné, { t, dopad, bod } koule, kus s kuší (sipky.js)
  vypust(t0, t1) {
    const ud = this.udalosti;
    let a = 0, b = ud.length;
    while (a < b) { const m = (a + b) >> 1; if (ud[m].t <= t0) a = m + 1; else b = m; }
    for (let i = a; i < ud.length && ud[i].t <= t1; i++) {
      const e = ud[i];
      if (e.druh === "dopad") this.vystrely.push({ t: e.t, dopad: true, bod: [...e.bod] });
      else if (e.druh === "houfnice") this.vystrely.push({ t: e.t, bod: [...e.bod], smer: e.smer, zdroj: "houfnice" });
      else if (e.druh === "ručnice") {
        const l = e.l, rot = this.rotCecha(l, e.t), x = l.lx + X(e.t), z = l.lz;
        this.vystrely.push({ t: e.t, bod: [x + 0.8 * Math.cos(rot), 1.45, z - 0.8 * Math.sin(rot)], smer: rot, zdroj: "ručnice" });
      } else if (e.druh === "kuše") {
        const [x, z] = this.poziceStrelce(e.oddil, e.q, e.t), k = e.q.j.kusy.jezdec;
        this.vystrely.push({ t: e.t, typ: k.typ, s: k.s, px: x, py: this.vy(x, z), pz: z, prot: e.oddil.sg * Math.PI / 2, dolet: Math.abs(z) - W - 4.5 });
      }
    }
  }

  nastav(t, dopredu) {
    const st = this.st, x = X(t), stoji = f(t) < 1e-4, vy = this.vy;
    const posun = (k, px, py, pz, rot) => {
      if (dopredu) { const d = Math.hypot(px - k.px, pz - k.pz); k.ujeto += k.vzad ? -d : d; k.stoji = d < 1e-5; }
      k.px = px; k.py = py; k.pz = pz; k.prot = rot;
    };
    // pevnost
    for (const v of st.vozy) for (const k of Object.values(v.j.kusy)) posun(k, v.lx + x, 0, v.lz, 0);
    for (const l of st.lide) {
      const p = l.padl;
      if (p && t >= p.t) {
        const e = plynule((t - p.t) / 0.8), k = l.k, xp = l.lx + X_S;
        if (dopredu) k.stoji = true;
        k.px = xp; k.pz = l.lz; k.prot = p.rot; k.py = ZADA * e; k.sklon = p.sklon * e; k.naklon = p.naklon * e; k.skryt = t >= p.tSkryt;
        continue;
      }
      if (p) { l.k.sklon = 0; l.k.naklon = 0; l.k.skryt = false; }
      const rot = this.rotCecha(l, t);
      posun(l.k, l.lx + x, 0, l.lz, rot);
      if (l.kun) posun(l.kun, l.lx + x, 0, l.lz, rot);
      if (stoji && dopredu) l.k.stoji = true;
    }
    // houfy
    for (const h of st.uhri.houfy) {
      if (t < T_HOUFY) {
        const hx = h.hx + this.G(t);
        for (const q of h.jezdci) {
          const px = hx + q.dx, pz = h.zL + q.dz, py = vy(px, pz);
          posun(q.j.kusy.kun, px, py, pz, 0); posun(q.j.kusy.jezdec, px, py, pz, 0);
          q.j.kusy.kun.skryt = q.j.kusy.jezdec.skryt = false;
        }
      } else {
        const s = sigmaNoc(t, T_HOUFY, V_NOC, 0.3), x0 = h.hx + this.G(T_HOUFY);
        for (const q of h.jezdci) {
          const [px, pz, rot] = vProudu(x0, h.zL, h.sg, s, q.dx, q.dz), py = vy(px, pz), skryt = Math.abs(pz) > Z_SKRYT;
          posun(q.j.kusy.kun, px, py, pz, rot); posun(q.j.kusy.jezdec, px, py, pz, rot);
          q.j.kusy.kun.skryt = q.j.kusy.jezdec.skryt = skryt;
        }
      }
    }
    // oddíly jízdních střelců
    for (const o of st.uhri.oddily) for (const q of o.jezdci) {
      const kun = q.j.kusy.kun, jz = q.j.kusy.jezdec;
      if (q.padl && t >= q.padl.t) { this.pad(q, t); continue; }
      if (q.padl) { for (const k of [kun, jz]) { k.sklon = 0; k.naklon = 0; } }
      const [px, pz, rot] = this.poziceStrelce(o, q, t), py = vy(px, pz);
      posun(kun, px, py, pz, rot); posun(jz, px, py, pz, rot);
      kun.skryt = jz.skryt = t >= T_STRELCI && Math.abs(pz) > Z_SKRYT;
    }
    // děla a obsluha
    for (const d of st.uhri.dela) {
      const [gx, gz, rot, nas] = this.poziceDela(d, t), py = vy(gx, gz), skryt = Math.abs(gz) > Z_SKRYT;
      const { houfnice, tym, vozka } = d.j.kusy;
      posun(houfnice, gx, py, gz, rot + Math.PI); posun(tym, gx, py, gz, rot); posun(vozka, gx, py, gz, rot);
      d.obsluha.forEach((k, i) => {
        const b = i ? 2 : -2, ox = gx + b * Math.sin(rot), oz = gz + b * Math.cos(rot);
        posun(k, ox, vy(ox, oz), oz, rot + Math.PI * nas);
      });
      for (const k of [houfnice, tym, vozka, ...d.obsluha]) k.skryt = skryt;
    }
  }
  // padlý jízdní střelec: kůň se vzepne a padne na bok (k vozům), jezdec spadne vedle na záda (jako utok.js)
  pad(q, t) {
    const p = q.padl, u = t - p.t, kun = q.j.kusy.kun, jz = q.j.kusy.jezdec, c = Math.cos(p.rot), s = Math.sin(p.rot);
    const e0 = plynule(u / (T_VZEP + T_PAD)), x = p.x0 + (p.x - p.x0) * e0, z = p.z0 + (p.z - p.z0) * e0;
    const svet = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c], zem = this.vy(x, z);
    const b = u < T_VZEP ? VZEP * plynule(u / T_VZEP) : VZEP * (1 - plynule((u - T_VZEP) / T_PAD)), e = plynule((u - T_VZEP) / T_PAD);
    const [kx, kz] = svet(PATA * (1 - Math.cos(b)), 0);
    Object.assign(kun, { px: kx, pz: kz, prot: p.rot, py: zem - PATA * Math.sin(b) + BOK_KONE * e, sklon: b, naklon: p.strana * (Math.PI / 2) * e, stoji: true, skryt: false });
    const [lx, lz] = svet(-0.3, p.strana * 1.1);
    Object.assign(jz, { px: kx + (lx - kx) * e, pz: kz + (lz - kz) * e, prot: p.rot + 0.4 * p.strana * e,
      py: kun.py * (1 - e) + (zem + ZADA) * e - (u < T_VZEP ? 0 : BOK_KONE * e * (1 - e)), sklon: b + (Math.PI / 2 - b) * e, naklon: 0, stoji: true, skryt: false });
  }
}

// --- položka registru ---------------------------------------------------------------------------------------------------
export const DEN1 = {
  pocet: "uhry1",
  nazev: "1. den",
  titulek: "1. den – s zavřenými vozy k Moravě až do noci",
  citat: "obrátiv sobě k Moravské zemi zase vozy, i takto je zpravil: najprvé sobě lidi u voziech zpravil, jiezdné i pěší, a táhl jest s zavřenými vozy. A takto sobě krajní vozy zpravil: proti každým vozuom se dvěma pavézama, a za ty pavézy po dvú neb po třech střelcích; a to z té příčiny udělal, jest-li žeby mu na tažení chtěli do vozuov skočiti, aby toho ti bránili. Neb ten den těžké mu taženie před nimi přišlo; neb kdež se najméně pozastavil, velmi mu do vojska bili. I nemohl jim nic odolati, ale táhl jest až do noci; a to z té příčiny, aby ho nemohli tak v noci shlednúti, kde se položí, a do vojska mu bíti; a v svém vojště nedal žádných ohňuov dělati. A oni pojezdiec okolo něho, nemajíc kde koňuov vázati, musili do vsí jeti a to podál, aby před ním také bezpečni byli.",
  // vnitřní dokumentace odhadů (na stránce se nezobrazuje)
  poznamky: [
    "Vozy na pochodu nemohou jet bokem – čelo a zadek zavírá 30 vozů z každé krajní řady vedle sebe napříč.",
    "Padlé Češi před rozjezdem naloží na vozy (jinak by přes ně šly zadní vozy) – pramen to neuvádí.",
    "Obsluha děl (dva muži u každého) a vsi nejsou v pramenu popsané – vsi nejsou ve scéně, Uhři odjedou za okraj krajiny.",
  ],
  // Celek: šikmo zepředu zleva (ze strany diváka) přes čelo do délky pevnosti, Uhři po bocích; blíž a níž než výchozí
  // pohled, ať jsou vidět vozy napříč, pavézy a proudy jízdy (souřadnice pevnosti – přehrávač přičte ujetou dráhu)
  kameraCelku: () => {
    const cil = [X_ZADEK * 0.22, 0, 20];
    return { cil, kde: [cil[0] + 660, 260, cil[2] - 490] };
  },
  postav: (data) => postavDen1(data),
  pohyb: (st) => new Den1(st),
  vypis: (st, fmt, tr = CESKY) => [
    tr("<b>Vozy:</b> {0} ve čtyřech řadách ({1}), krajní zavírají čelo a zadek", fmt(st.pocty.vozu), st.rady.map((q) => q.vozu).join(" · ")),
    tr("<b>Češi:</b> {0}, z toho {1} jezdců; u krajních vozů {2} pavézníků a {3} střelců", fmt(st.pocty.cechu), fmt(st.pocty.jezdcu), fmt(st.pocty.paveznici), fmt(st.pocty.strelci)),
    tr("<b>Uhři:</b> {0} jezdců a {1} děl", fmt(st.pocty.uhru), fmt(st.pocty.del)),
  ],
  popisky: (st, fmt, tr = CESKY) => [
    { html: tr("<b>Žižka</b> · {0} vozů", fmt(st.pocty.vozu)), x: X_ZADEK / 2, z: 0 },
    { html: tr("<b>Uhři</b> · {0} jezdců", fmt(st.pocty.uhru)), x: X_ZADEK / 2, z: -Z_HOUFY },
  ],
};
