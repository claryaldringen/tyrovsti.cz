// „Když vojsko veliké táhne“ a „A zavrú-liť se Švajcari nebo Němci … v své šiky“ – jedna scéna (Martin 2026-12-16,
// nahradila dvě dřívější: Táhne-li velké vojsko a Švýcaři v šicích; staré adresy ?scena=svycari vedou sem).
// Martin: „Dáme 200 jezdců, 250 jezdců, 500 a 1000 jezdců, přičemž těch 200 bude rozptýlených hodně (mají najít
// nepřítele), 250 bude rozptýlených méně a těch 500 a 1000 bude ve formaci, jak to popisuje Vlček. Švýcarská jízda ať
// čítá 600 koní v šiku jak píše Vlček. Pěších Švýcarů ať je 2500 v předvoji, 5000 v hlavním voji a 2500 v zadním voji.
// Čechů dej 8K ve formacích po 500 a mezi formace umísti 40 děl.“ Doplnil: Češi jsou pěší (16 šiků 3a jako Pěší 500)
// a děla jedou v koloně mezi šiky; před Švýcary se rozvinou do linie a děla zajedou do mezer. Švýcaři táhnou proti nám
// ve třech čtvercích za sebou. Zákopy scéna neukazuje. Dvoutisícový hauf Martin nechce.
// Martin 2026-12-17: „Prosím tě, u těch švýcarů, jejich jízda ať je vepředu. … A ta česká pěchota ať nejde za hlavním
// haufem, ale za stracenci – vedle valního haufu.“ Jízda (šik pro 600) táhne před předvojem; pěší jdou ve dvou kolonách
// za levými a pravými stracenci tisíce, v linii stojí valný hauf mezi křídly pěších a stracence tisíce z sebe udělají
// dva šiky střelců, každý před svým křídlem. Tisíc se jízdního boje neúčastní.
// Martin 2026-12-17 (jízdní boj místo ústupů 200 → 250 → 500): „Koněberci ať začnou střílet do švýcarských jezdců,
// ale drží se dál, honci ať se shromáždí do těsnějšího chumlu a tu švýcarskou jízdu napadnou, např. z boku. Koněberci
// ať začnou střelbou obtěžovat jak tu švýcarsko ujízdu tak tu pěchotu – to pěchotu donutí zastavit se a zavrúliť se do
// jejich čtverců. Když posilkce napadnou švýcarskou jízdu z boku, otevře to cestu pro formaci posilců, která zaútočí na
// švýcarskou jízdu přímo a rozpráší ji. Švýcarská jízda se rozpadne na jednotlivé koně, kteří budou utíkat z bojiště do
// všech stran, přičemž naši honci a koněberci je budou pronásledovat, aby se nemohli znovu zformovat.“ Výklad:
// koněberci jsou celých 200 napřed, všichni jízdní střelci s kuší (jako ve stracencích); „posilkce z boku“ jsou honci,
// posilci (šik pro 500) pak udeří čelem.
//
// Průběh: 1. pochod obou vojsk proti sobě, švýcarská jízda před předvojem; 2. koněberci Švýcary najdou – naše tisíc
// a pěší se zastaví a rozvinou (střelci před křídla, valný hauf a pěší do linie, děla do mezer); dvě stě se rozjedou
// k Švýcarům: většina zůstane 90–145 m před jejich jízdou a střílí na ni z kuší, krajní s koněberci ji objedou a střílejí
// na pěší; honci se sevřou do chumlu stranou, posilci jdou krokem dál; 3. pěší Švýcaři se pod střelbou zastaví
// a „zavrú … v své šiky“, jejich jízda vyráží klusem na střelce, ti couvnou nebo uhnou a střílejí dál – jízda se
// odtrhne od pěších, až se zastaví před posilci; 4. honci z chumlu udeří z boku, posilci čelem, jízda se obrátí,
// rozestoupí a rozprchne po jednom do všech stran (kolem svých pěších, ne skrz ně); honci a koněberci je honí, pak
// zůstanou daleko stranou (z cesty dělům i střelcům), posilci stojí; 5. střelci se „před se tiskli“ šikmo do stran,
// děla se svezou na předvoj, koně se vypřáhnou a odejdou mezerami dozadu, děla se otočí a střílejí. Čistý JS – pohyb je
// funkce času (každá rychlost přehrávání dopadne stejně; volné jezdce spočítá při stavbě honicka.js), ověřuje ho test
// v Node.
//
// Souřadnice jako jinde: Češi táhnou k +x, divák stojí na straně −z. Kus nese x, z, rot (postavení na začátku);
// tělesa (oddíly, šiky, čtverce) se posouvají vcelku po své trase, děla jedou po dráze se zaoblenými rohy (koně před
// houfnicí jako ve Vozech k boji).

import { rng, nahodnaSrst, PALETA_NOHAVICE } from "../vlckuv-heerzug/vojsko.js";
import { sikPro, postavSik, vyrobce, volneBody, MEZERA_HAUFU, HONCI, ROZ_ZAST, ROZ_RAD } from "./rad.js";
import { jizda, nepratelsky, KABAT_NEPRITELE } from "./jizda.js";
import { postavSikPesich } from "./hrot.js";
import { Utok } from "./utok.js";
import { Simulace, R_JEZDCE } from "./honicka.js";
import { CESKY } from "./texty.js";

// --- rychlosti a časy (odhad) ----------------------------------------------------------------------------
const V = 1.1;                         // m/s – pochod obou vojsk krokem
const V_PESI = 1.4;                    // m/s – pěší, valný hauf a děla k linii (rychlým krokem)
const V_KLUS = 4;                      // m/s – švýcarská jízda vyráží na koněberce; střelci tisíce se odsunou
const V_DELA = 3;                      // m/s – děla se svážejí na čtverce
const V_KONE = 1.1;                    // m/s – vypřažení koně odcházejí za děla
export const DOHLED = 300;             // m – na tolik koněberci Švýcary najdou
const T_POCHOD = 60;                   // s – kdy je najdou
const T_ZAVRIT = 20;                   // s – švýcarští pěší se sevřou
const T_PRED_STRELCI = 5;              // s – po nalezení: stracence tisíce vyjedou udělat šiky střelců
const T_ZA_STRELCI = 10;               // s – pak valný hauf a pěší k linii (až střelci odjedou)
// oddíl v řadách po 1,7 m jede nejvýš 35° od čela – víc nakřivo by se koně sousedů dotýkali
const SIKMO = (35 * Math.PI) / 180, COT35 = 1 / Math.tan(SIKMO);

// --- česká jízda -------------------------------------------------------------------------------------------
const KONEBERCU = 12;                  // z dvou set na pochodu nejdál napřed (jako dřív v Táhne-li velké vojsko)
const DVOJICE = [[200, -120], [222, -40], [230, 40], [212, 120], [150, -180], [150, 180]];   // m před dvěma sty, z
const NAPRED = { a: 50, b: 160, mx: 9, mz: 9, otoc: 0.25 };        // dvě stě hodně rozptýlených (plocha odhad)
const V_HONCICH = { ...HONCI, a: 45, b: 105, mx: 5, mz: 5 };       // 250 rozptýlených méně (jako dřív)
// k boji: valný hauf mezi křídly pěších, střelci ze stracenců tisíce ve dvou šicích, každý před svým křídlem
const PRED_LINII = 11;                 // m – přední řada střelců před čelem pěších (v Pěší mezi jízdou 9,5 m u dvou řad)
const RAD_STRELCU = 2;                 // řad v šiku střelců – 350 střelců tisíce zakryjí ve dvou řadách skoro 3/4 křídel
const MEZI_SKUPINAMI = 2.5;            // m – mezi krajními jezdci sousedních skupin řad
const V_STRELCI = 5;                   // m/s – střelci před pěší

// --- jízdní boj (Martin 2026-12-17; vzdálenosti, rychlosti a časy odhad) -------------------------------------------
const SIM_DT = 0.25;                   // s – krok simulace volných jezdců (honicka.js)
const T_VYRAZI = 3;                    // s po nalezení: dvě stě se rozjedou k Švýcarům, honci do chumlu
const V_K = 6, V_KP = 7;               // m/s – koněberci k jízdě, kolem ní k pěším
const NA_PESI = 24;                    // krajních z dvou set na každé straně jede s koněberci (12) na pěší
const ODSTUP = [90, 145];              // m – koněberci čekají tak daleko od švýcarské jízdy (kuše 50–150 m)
const ODSTUP_PESI = [75, 115];         // m – … od předvoje; dokud na pěší nestřílejí, o PRED_STRELBOU dál
const PRED_STRELBOU = 60;
const BLIZ_NE = 70;                    // m – blíž k jízdě ne: couvnou nebo uhnou
const DOSTREL = [50, 150];             // m – střílí, je-li nejbližší cíl tak daleko
const NABIJENI = [16, 26];             // s – natáhnout kuši v sedle
const MIRENI = 1.2;                    // s – zastaví, zamíří, vystřelí
const V_SIPKY = 45;                    // m/s – šipka letí (jako sipky.js)
const DT_SP = 75;                      // s po nalezení: koněberci jsou u pěších a začnou na ně střílet
const T_REAKCE_PESI = 6;               // s – pěší se pod střelbou zastaví
const PO_STRELBE = 10;                 // s – švýcarská jízda vyrazí na koněberce poprvé tolik po střelbě na pěší
const DAVKA = 70, STANI = 12;          // m, s – jízda vyráží klusem nejvýš po DAVKA m, mezi tím stojí
const X_POSILCI = 40;                  // m – čelo posilců, kde čekají (jejich zadek pak stojí před linií)
const PRED_POSILCI = 90;               // m – švýcarská jízda se zastaví tolik před čelem posilců
const ZASAH_J = 0.025, ZASAH_P = 0.03; // šance, že šipka srazí jízdného / pěšího
const PADNE_J = 10, PADNE_P = 10;      // nejvýš tolik jich od šipek padne
const UNOS = 1.6;                      // m – zasažený jízdný vybočí ze zástupu ven a padne (zástup jede dál kolem něj)
const PADAJI_DO = 180;                 // m – jízdní padají od šipek, jen dokud je čelo jízdy tak daleko před zastavením
// honci: chumel – nejbližší sousedé 3,15 m (kotouč jezdce s rezervou, aby se mohli otáčet), útok z boku
const CHUMEL = { a: 45, b: 28, mx: 3.15, mz: 3.15 };
const OD_BOKU = 85;                    // m – chumel čeká tolik od boku jízdy
const KONTAKT_H = 7.5, KONTAKT_P = 5;  // m – nejbližší honec / posilec od jízdného, když narazí (středy)
const UNOS_H = 1.3, PADNE_H = 3;       // m – jízdní na boku vybočí k honcům a padnou
const V_UTOK = 6.5;                    // m/s – honci a posilci tryskem (rozjezd a zastavení 3,5 m/s²)
const PO_HONCICH = 4;                  // s – posilci vyrazí tolik po honcích
// rozpad a honička
const T_ODSKOK = 3, T_ROZVOLNIT = 9, ODSKOK = 4, ROZ_X = 1.15;   // s, s, m/s – jízdní se obrátí, couvnou, rozestoupí
const SMERY = [-100, 130], NE_ROVNE = 14;  // ° od +x k +z: kam prchají (pryč od posilců a honců); rovně na své pěší ne
const V_UTEK = [6.5, 9], UTEK = [500, 800], ZDRZENI = 5;   // m/s, m, s – prchají tryskem tak daleko, pak klusem a stanou; kdo dřív, kdo později
const V_HON = 8.6;                     // m/s – naši je honí
const HONI = [60, 95], DALEKO = [420, 560];   // s, m – jak dlouho a nejdál od srážky honí
const Z_STRANOU = 290;                 // m – kde honci a koněberci zůstanou: dál od osy než děla, jejich palba a čtverce

// --- Švýcaři ---------------------------------------------------------------------------------------------
const CTVERCE = [["předvoj", 2500], ["hlavní voj", 5000], ["zadní voj", 2500]];
const SV_POCHOD = [1.6, 1.4], SV_SEVRENE = [1.1, 1.0];   // m – mezi řadami, mezi zástupy
const SV_MEZERA = 40;                  // m – čtverce za sebou na pochodu
const SV_PESI = ["pechota_halapartnik_M_sudlice", "pechota_halapartnik_N_halapartna", "pechota_kusinik_ostep", "pechota_halapartnik_M"];
const SV_PRED = 60;                    // m – jízda v šiku pro 600 táhne tolik před předvojem

// --- pěší, děla --------------------------------------------------------------------------------------------
const NA_KRIDLO = 8;                   // šiků v každé koloně (na každém křídle linie)
// děla v mezerách křídel zleva doprava (7 + 7): dřívějších 15 mezer bez prostřední (tam stojí valný hauf), její dvě
// děla přešla do nejbližších mezer se dvěma děly
const DELA_V_MEZERACH = [3, 3, 2, 3, 3, 3, 3, 3, 3, 3, 3, 2, 3, 3];
const MEZERA_KOLONY = 8;               // m – mezi šikem a děly v koloně
const VEDLE = 4.5;                     // m – děla vedle sebe (v koloně i v mezeře)
const SLOT = 14.5;                     // m – šik (13 m) a mezera s děly (15 m) v linii: rozestup středů
const PUL_SIKU = 6.6;                  // m – půl šířky šiku 3a
const Z_VNITR = 26.5;                  // m – střed vnitřního šiku křídla od osy (valný hauf ±11,6 m, mezera 8 m)
const SKLON = Math.PI / 6, COT = 1 / Math.tan(SKLON);   // rozvinutí šikmo pod 30°
const ROVNE = 10;                      // m – do linie posledních 10 m rovně
// houfnice se spřežením jako ve Vozech k boji: houfnice ocasem napřed, spřežení před ní (střed koní 5,3 m před
// nápravou); celá souprava od 0,85 m za nápravou po 7,3 m před ní
const TELO = 5.3, PRED_NAPRAVOU = 7.3, ZA_NAPRAVOU = 0.85, R_HOUF = 6;
const STRED_HOUFNICE = 0.75;           // m – střed lafety za nápravou (ústí 0,6 m před ní, ocas 2,3 m za ní)
const X_PALBY = 130;                   // m – děla stojí tolik před čelem předvoje
const Z_BATERIE = 35, ROZ_PALBY = 6.5; // m – vnitřní dělo baterie každého křídla od osy, rozestup
const NAJEZD = 40;                     // m – posledních 40 m rovně do postavení
const ODJEZD = 30;                     // m – vypřažení koně za děla
const VYSTRELU = 3, PREBITI = [25, 35], ZASAH = 0.5;   // střelba (odhad): výstřely, s mezi nimi, šance, že někdo padne

const vzd = (dx, dz) => Math.sqrt(dx * dx + dz * dz);             // rychlejší než Math.hypot
const plynule = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const smerPohybu = (dx, dz) => Math.atan2(-dz, dx);                       // natočení kusu (three.js) podle pohybu
const dir = (th) => [Math.cos(th), -Math.sin(th)];
const uhel = (a, b, u) => a + ((((b - a + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) - Math.PI) * u;
const rozsah = (ks) => {
  let x0 = -Infinity, x1 = Infinity, z0 = Infinity, z1 = -Infinity;
  for (const k of ks) { x0 = Math.max(x0, k.x); x1 = Math.min(x1, k.x); z0 = Math.min(z0, k.z); z1 = Math.max(z1, k.z); }
  return { x0, x1, z0, z1 };
};
const posunKusy = (ks, dx, dz) => { for (const k of ks) { k.x += dx; k.z += dz; k.px = k.x; k.pz = k.z; } };

// rozjezd se zrychlením a, jízda rychlostí v, zastavení se zrychlením a na dráze L → { T, s(u) – dráha v čase u }
const profil = (L, v, a) => {
  const ta = v / a, la = (a * ta * ta) / 2;
  if (2 * la >= L) { const t1 = Math.sqrt(L / a); return { T: 2 * t1, s: (u) => (u <= 0 ? 0 : u >= 2 * t1 ? L : u < t1 ? (a * u * u) / 2 : L - (a * (2 * t1 - u) ** 2) / 2) }; }
  const tc = (L - 2 * la) / v, T = 2 * ta + tc;
  return { T, s: (u) => (u <= 0 ? 0 : u >= T ? L : u < ta ? (a * u * u) / 2 : u < ta + tc ? la + v * (u - ta) : L - (a * (T - u) ** 2) / 2) };
};

// --- trasa tělesa: posun [dx, dz] proti postavení na začátku v čase; mezi body rovnoměrně, stojí-li, hledí podle
// smer (jinak kam naposledy jelo) ---------------------------------------------------------------------------
class Trasa {
  constructor(smer0) { this.k = [{ t: 0, p: [0, 0], smer: smer0 }]; this.i = 0; }
  get posledni() { return this.k[this.k.length - 1]; }
  stuj(t, smer) { const a = this.posledni; if (t > a.t) this.k.push({ t, p: [...a.p], smer: smer ?? a.smer }); else if (smer !== undefined) a.smer = smer; return this; }
  jed(p, v, smer) {
    const a = this.posledni, d = Math.hypot(p[0] - a.p[0], p[1] - a.p[1]);
    if (d < 1e-9) return this.stuj(a.t, smer);
    const pohyb = smerPohybu(p[0] - a.p[0], p[1] - a.p[1]);
    this.k.push({ t: a.t + d / v, p: [...p], smer: smer ?? pohyb });
    return this;
  }
  // jako jed, jen s rozjezdem a zastavením (zrychlení a) – po krocích 0,25 s
  jedPlynule(p, v, a, smer) {
    const z = this.posledni, dx = p[0] - z.p[0], dz = p[1] - z.p[1], L = Math.hypot(dx, dz);
    if (L < 1e-9) return this.stuj(z.t, smer);
    const pr = profil(L, v, a), n = Math.max(2, Math.ceil(pr.T / 0.25)), sm = smer ?? smerPohybu(dx, dz), t0 = z.t, p0 = z.p;
    for (let i = 1; i <= n; i++) { const u = (pr.T * i) / n, e = pr.s(u) / L; this.k.push({ t: t0 + u, p: [p0[0] + dx * e, p0[1] + dz * e], smer: sm }); }
    return this;
  }
  get konec() { return this.posledni.t; }
  // → [dx, dz, natočení, jede]
  stav(t) {
    const k = this.k;
    if (this.i >= k.length || k[this.i].t > t) this.i = 0;
    while (this.i + 1 < k.length && k[this.i + 1].t <= t) this.i++;
    const a = k[this.i], b = k[this.i + 1];
    if (!b) return [a.p[0], a.p[1], a.smer, false];
    const dx = b.p[0] - a.p[0], dz = b.p[1] - a.p[1];
    if (Math.abs(dx) + Math.abs(dz) < 1e-9) return [a.p[0], a.p[1], a.smer, false];
    const u = (t - a.t) / (b.t - a.t);
    return [a.p[0] + dx * u, a.p[1] + dz * u, smerPohybu(dx, dz), true];
  }
}

// --- dráha děla: lomená čára se zaoblenými rohy; poz(s) → [x, z, natočení], za konci rovně dál ----------------
class Draha {
  constructor(body, R = 0) {
    const b = body.filter((p, i) => i === 0 || Math.hypot(p[0] - body[i - 1][0], p[1] - body[i - 1][1]) > 1e-6);
    this.u = [];
    let d = 0, p = b[0];
    const pridej = (u) => { u.d0 = d; this.u.push(u); d += u.l; };
    const smer = (a, c) => { const l = Math.hypot(c[0] - a[0], c[1] - a[1]); return [(c[0] - a[0]) / l, (c[1] - a[1]) / l, l]; };
    if (b.length < 2) pridej({ a: p, t: [1, 0], l: 0 });
    for (let i = 1; i < b.length; i++) {
      const q = b[i], c = b[i + 1], [ux, uz, l1] = smer(p, q);
      const fi = c ? (() => { const [vx, vz] = smer(q, c); return Math.atan2(ux * vz - uz * vx, ux * vx + uz * vz); })() : 0;
      if (!c || R <= 0 || Math.abs(fi) < 1e-6) { pridej({ a: p, t: [ux, uz], l: l1 }); p = q; continue; }
      const [vx, vz, l2] = smer(q, c), sg = Math.sign(fi), tg = Math.tan(Math.abs(fi) / 2);
      const r = Math.min(R, l1 / tg, l2 / 2 / tg), tl = r * tg;
      const e1 = [q[0] - ux * tl, q[1] - uz * tl], e2 = [q[0] + vx * tl, q[1] + vz * tl];
      pridej({ a: p, t: [ux, uz], l: Math.hypot(e1[0] - p[0], e1[1] - p[1]) });
      const st = [e1[0] - sg * uz * r, e1[1] + sg * ux * r];
      pridej({ st, R: r, sg, a0: Math.atan2(e1[1] - st[1], e1[0] - st[0]), l: r * Math.abs(fi) });
      p = e2;
    }
    this.delka = d;
  }
  poz(s) {
    const U = this.u;
    let u = U[0], l = s;
    if (s >= this.delka) { u = U[U.length - 1]; l = s - u.d0; }
    else if (s > 0) {
      let lo = 0, hi = U.length - 1;
      while (lo < hi) { const m = (lo + hi + 1) >> 1; if (U[m].d0 <= s) lo = m; else hi = m - 1; }
      u = U[lo]; l = s - u.d0;
    }
    if (u.t) return [u.a[0] + u.t[0] * l, u.a[1] + u.t[1] * l, smerPohybu(u.t[0], u.t[1])];
    const al = u.a0 + (u.sg * l) / u.R, c = Math.cos(al), sn = Math.sin(al);
    return [u.st[0] + u.R * c, u.st[1] + u.R * sn, smerPohybu(-u.sg * sn, u.sg * c)];
  }
}

// --- stavba --------------------------------------------------------------------------------------------------
const odRamu = (a, b) => Math.hypot(Math.max(b.x1 - a.x0, 0, a.x1 - b.x0), Math.max(b.z0 - a.z1, 0, a.z0 - b.z1));   // { x0 > x1 }
const kopieTrasy = (tr) => { const n = new Trasa(0); n.k = tr.k.map((q) => ({ ...q, p: [...q.p] })); return n; };

function postavTazeni({ jezdci, rozvrh, sablonyVozu }, seed = 1490) {
  const kusy = [], jednotky = [], telesa = [];
  const r = rng(seed + 77);
  // co by stavbu shodilo – při ladění (globalThis.LADIT_TAZENI = []) se jen zapíše
  const chybaStavby = (m) => { if (globalThis.LADIT_TAZENI) globalThis.LADIT_TAZENI.push(m); else throw new Error(m); };
  const teleso = (jm, ks, js, x = {}) => { const T = { jm, kusy: ks, jednotky: js, ...x }; telesa.push(T); kusy.push(...ks); jednotky.push(...js); return T; };
  const kus = (typ, x, z, rot = 0, s = 1, faze0 = 0, barvy = null) => ({ typ, x, y: 0, z, rot, s, faze0, barvy, px: x, py: 0, pz: z, prot: rot, ujeto: 0 });
  const ks = (js) => js.flatMap((u) => [u.kusy.jezdec, u.kusy.kun]);
  const STRANY = [-1, 1], JM_STRANY = { [-1]: "vlevo", 1: "vpravo" };
  // obdélník tělesa v koncovém bodě jeho trasy (nebo na začátku)
  const ram = (T, p = T.trasa ? T.trasa.posledni.p : [0, 0]) => { const o = rozsah(T.kusy); return { x0: o.x0 + p[0], x1: o.x1 + p[0], z0: o.z0 + p[1], z1: o.z1 + p[1] }; };

  // --- česká jízda: dvě stě (z nich koněberci), 250, šik pro 500, šik pro 1000 – za sebou po 30 m -------------
  const j200 = jizda(jezdci, rng(seed + 200));
  j200.volne({ pocet: 200, x: 0, z: 0, skupina: "napred", ...NAPRED });
  // jezdec dostane typ jízdního střelce s kuší (i koně a otěže), místo zůstane
  const naStrelce = (v, u) => {
    v.jezdec("strelec", u.oddil, u.rada, 0, 0);
    const n = v.jednotky[v.jednotky.length - 1];
    for (const kl of ["jezdec", "kun"]) { const k = n.kusy[kl]; Object.assign(u.kusy[kl], { typ: k.typ, barvy: k.barvy, s: k.s, faze0: k.faze0 }); }
    u.oteze = n.oteze; u.role = "strelec";
  };
  // Martin 2026-12-17: koněberci jsou celých dvě stě – všichni jízdní střelci s kuší jako ve stracencích
  const vyrobce200 = vyrobce(jezdci, rng(seed + 9200));
  for (const u of j200.jednotky) naStrelce(vyrobce200, u);
  const kone = j200.jednotky.slice().sort((a, b) => b.kusy.jezdec.x - a.kusy.jezdec.x).slice(0, KONEBERCU);
  const zbyla200 = j200.jednotky.filter((u) => !kone.includes(u));
  posunKusy(ks(zbyla200), -rozsah(ks(zbyla200)).x0, 0);
  // „a ti ať koněberky z sebe vyšlí“ – na pochodu nejpřednější jezdci dvou set ve dvojicích daleko napřed
  kone.forEach((u, i) => {
    const [dx, z] = DVOJICE[Math.floor(i / 2)];
    for (const k of [u.kusy.jezdec, u.kusy.kun]) { k.x = k.px = dx - (i % 2) * 2.5; k.z = k.pz = z + (i % 2) * 3; }
    u.role = "koneberec";
  });
  for (const u of j200.jednotky) u.hauf = 200;
  let zadek = rozsah(ks(zbyla200)).x1;
  const T_kone = teleso("koněberci", ks(kone), kone);
  const T_200 = teleso("dvě stě", ks(zbyla200), zbyla200);
  const j250 = jizda(jezdci, rng(seed + 250));
  j250.volne({ pocet: 250, x: 0, z: 0, skupina: "honci", ...V_HONCICH });
  posunKusy(j250.kusy, zadek - MEZERA_HAUFU - rozsah(j250.kusy).x0, 0);
  for (const u of j250.jednotky) u.hauf = 250;
  zadek = rozsah(j250.kusy).x1;
  const T_250 = teleso("honci", j250.kusy, j250.jednotky);
  const sik = (p) => {
    const st = postavSik(sikPro(p), jezdci, seed);
    const d = zadek - MEZERA_HAUFU - rozsah(st.kusy).x0;
    posunKusy(st.kusy, d, 0);
    for (const u of st.jednotky) u.hauf = p;
    zadek = rozsah(st.kusy).x1;
    st.spice = d;                                        // špice oddílů (postavSik je staví v x = 0)
    return st;
  };
  const s500 = sik(500), s1000 = sik(1000);
  // Martin 2026-12-16: stracence šiků pro 500 a 1000 jsou střelci (s kuší jako jízdní střelci jinde, rad.js); vůdce
  // stracenců („každé stracence ať jeden vede“) zůstává. Jezdec dostane typ střelce (i koně a otěže), místo zůstane
  const vyrobceStrelcu = vyrobce(jezdci, rng(seed + 9100));
  for (const st of [s500, s1000]) for (const u of st.jednotky) if (u.oddil !== "voj" && u.role !== "vudce") naStrelce(vyrobceStrelcu, u);
  // posilci jdou na jízdné celí (voj i jeho střelci), z tisíce jen voj – valný hauf; jeho stracence z sebe udělají
  // dva šiky střelců před křídly pěších
  const voj = (st) => st.jednotky.filter((u) => u.oddil === "voj");
  const strac = (st, s) => st.jednotky.filter((u) => u.oddil === (s < 0 ? "levé stracence" : "pravé stracence"));
  const T_500 = teleso("posilci", ks(voj(s500)), voj(s500), { sik: true });
  const T_500s = STRANY.map((s) => teleso(`střelci 500 ${JM_STRANY[s]}`, ks(strac(s500, s)), strac(s500, s), { strelci: true, hauf: 500, strana: s }));
  const T_1000 = teleso("tisíc", ks(voj(s1000)), voj(s1000), { sik: true });
  const stracence = STRANY.map((s) => {
    const o = s1000.oddily.find((q) => q.jm === (s < 0 ? "levé stracence" : "pravé stracence")), js = strac(s1000, s);
    return { strana: s, js, zStred: (o.z0 + o.z1) / 2, spice: s1000.spice, zadek: rozsah(ks(js)).x1 };
  });

  // --- pěší: dvě kolony po 8 šicích 3a za levými a pravými stracenci tisíce (vedle valného haufu), mezi šiky děla po
  // dvou až třech vedle sebe. Prvky kolony mají v linii místo od valného haufu ven: první šik nejblíž, za ním jeho děla …
  const sablony = sablonyVozu.filter((s) => s.typ === "delovy");
  const prvky = [], dela = [];
  for (const b of stracence) {
    const s = b.strana;
    let cursor = b.zadek - MEZERA_HAUFU;
    for (let k = 0; k < 2 * NA_KRIDLO - 1; k++) {
      const zLinie = s * (Z_VNITR + k * SLOT);
      if (k % 2 === 0) {
        const n = (s < 0 ? 0 : NA_KRIDLO) + k / 2 + 1;
        const st = postavSikPesich("pesi500", "3a", { rozvrh }, { r: rng(seed + 5000 + n), pochod: true });
        const o = rozsah(st.kusy);
        posunKusy(st.kusy, cursor - o.x0, b.zStred - (o.z0 + o.z1) / 2);
        const T = teleso(`šik ${n}`, st.kusy, [], { pesi: true, cislo: n, strana: s });
        prvky.push({ druh: "sik", T, zLinie, zCol: b.zStred, celo: cursor });
        cursor = rozsah(st.kusy).x1 - MEZERA_KOLONY;
      } else {
        const g = (k - 1) / 2, mezera = s < 0 ? NA_KRIDLO - 2 - g : NA_KRIDLO - 1 + g, pocet = DELA_V_MEZERACH[mezera];
        const nap = cursor - PRED_NAPRAVOU, skupina = [];
        for (let i = 0; i < pocet; i++) {
          const z = b.zStred + (i - (pocet - 1) / 2) * VEDLE, sab = sablony[Math.floor(r() * sablony.length)], faze = r(), srsti = {};
          for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
          const houfnice = kus("houfnice", nap, z, Math.PI), tym = kus(sab.tym, nap, z, 0, 1, faze, srsti), vozka = kus(sab.vozka_soubor, nap, z, 0, 1, faze);
          houfnice.vzad = true;                          // jede ocasem napřed – kola se točí pozpátku
          const j = { druh: "houfnice", kusy: { houfnice, tym, vozka }, mezera };
          kusy.push(houfnice, tym, vozka); jednotky.push(j);
          const d = { j, kusy: j.kusy, z0: z, x0: nap, strana: s };
          dela.push(d); skupina.push(d);
        }
        prvky.push({ druh: "dela", dela: skupina, zLinie, zCol: b.zStred, celo: cursor });
        cursor = nap - ZA_NAPRAVOU - MEZERA_KOLONY;
      }
    }
  }

  // --- Švýcaři: tři čtverce za sebou, před předvojem jízdní v šiku pro 600 -----------------------------------------
  const rS = rng(seed + 44);
  const ctverce = [];
  let xC = 0;
  for (const [jm, n] of CTVERCE) {
    const sl = Math.ceil(Math.sqrt(n)), ks2 = [];
    for (let m = 0; m < n; m++) {
      const ri = Math.floor(m / sl), vRade = Math.min(sl, n - ri * sl), c = (m % sl) + (sl - vRade) / 2, zc = c - (sl - 1) / 2;
      const jx = (rS() - 0.5) * 0.2, jz = (rS() - 0.5) * 0.2;
      const x = xC + ri * SV_POCHOD[0] + jx, z = zc * SV_POCHOD[1] + jz, xs = xC + ri * SV_SEVRENE[0] + jx, zz = zc * SV_SEVRENE[1] + jz;
      const rot = Math.PI + (rS() - 0.5) * 0.08, typ = SV_PESI[Math.floor(rS() * SV_PESI.length)];
      const k = kus(typ, x, z, rot, 0.96 + 0.08 * rS(), rS(), { kabat: KABAT_NEPRITELE[Math.floor(rS() * 3)], nohavice: PALETA_NOHAVICE[Math.floor(rS() * PALETA_NOHAVICE.length)] });
      // okraj: kam ven ze čtverce padá zasažený (čelo k −x, boky k ∓z)
      const ven = ri === 0 ? Math.PI : c === 0 ? Math.PI / 2 : c === sl - 1 ? -Math.PI / 2 : null;
      Object.assign(k, { nep: true, zakladRot: Math.PI, zav: [xs - x, zz - z], okraj: ven !== null, ven });
      ks2.push(k);
    }
    const T = teleso(jm, ks2, [], { ctverec: true, nep: true });
    ctverce.push(T);
    xC = rozsah(ks2).x0 + SV_MEZERA;
  }
  // Martin 2026-12-17: „jejich jízda ať je vepředu“ – šik pro 600 na ose, SV_PRED před předvojem
  const sj = postavSik(sikPro(600), jezdci, seed + 600);
  for (const k of sj.kusy) { k.x = -k.x; k.z = -k.z; }
  const dxJ = rozsah(ctverce[0].kusy).x1 - SV_PRED - rozsah(sj.kusy).x0;
  for (const k of sj.kusy) { k.x += dxJ; k.px = k.x; k.pz = k.z; }
  nepratelsky(sj.jednotky, rS);
  for (const u of sj.jednotky) { u.hauf = 600; if (u.role === "korouhev") u.role = "jezdec"; }   // korouhev Vlček nezmiňuje

  // --- kdy je koněberci najdou: Švýcary posunout, aby to bylo v čase T_POCHOD -----------------------------
  const svycari = [...ctverce.flatMap((T) => T.kusy), ...sj.kusy];
  const hledaci = [...T_kone.kusy, ...T_200.kusy];
  const najdou = () => {
    let t = Infinity;
    for (const c of hledaci) for (const s of svycari) {
      const dz = s.z - c.z;
      if (Math.abs(dz) >= DOHLED) continue;
      t = Math.min(t, (s.x - c.x - Math.sqrt(DOHLED * DOHLED - dz * dz)) / (2 * V));
    }
    return t;
  };
  posunKusy(svycari, (T_POCHOD - najdou()) * 2 * V + 0.01, 0);
  const T_NAJ = najdou(), xNaj = V * T_NAJ;
  // pěší Švýcaři táhnou dál, dokud na ně koněberci nezačnou střílet; pak se zastaví a sevřou
  const T_SP = T_NAJ + DT_SP, T_STOP = T_SP + T_REAKCE_PESI;
  // jízdní ztepení na čele, když posilci udeří (vybraní předem – nestihnou utéct). Ve voji každý třetí zástup první
  // tři řady (řady 7, 9, 11 mají zástupy nad sebou), ve stracencích (5, 6 – zástupy přes sebe) jen první řada
  const padliSv = [];
  for (const oddil of new Set(sj.jednotky.map((u) => u.oddil))) {
    const rada = (ri) => sj.jednotky.filter((u) => u.oddil === oddil && u.rada === ri).sort((a, b) => a.kusy.kun.z - b.kusy.kun.z);
    const prvni = rada(0), vybrani = prvni.filter((_, i) => i % 3 === 0);
    padliSv.push(...vybrani);
    if (oddil === "voj") for (const ri of [1, 2]) for (const u of rada(ri)) if (vybrani.some((v) => Math.abs(v.kusy.kun.z - u.kusy.kun.z) < 0.6)) padliSv.push(u);
  }
  const T_jizdni = teleso("jízdní", ks(sj.jednotky.filter((u) => !padliSv.includes(u))), sj.jednotky.filter((u) => !padliSv.includes(u)), { nep: true });
  const T_jizdniPadli = teleso("jízdní ztepení", ks(padliSv), padliSv, { nep: true });

  // --- Švýcaři: čtverce do T_STOP pochodem, pak stojí a sevřou se ---------------------------------------------
  const XS = rozsah(ctverce[0].kusy).x1 - V * T_STOP;       // čelo předvoje, když stojí
  for (const T of ctverce) { T.trasa = new Trasa(Math.PI).jed([-V * T_STOP, 0], V, Math.PI); T.tZav = T_STOP; }
  const T_STRELCI = T_NAJ + T_PRED_STRELCI;                   // stracence tisíce vyjedou udělat šiky střelců
  const T_RES = T_STRELCI + T_ZA_STRELCI;                      // valný hauf a pěší k linii

  // --- šiky střelců: stracence tisíce po dvou řadách vedle sebe, každý šik uprostřed před svým křídlem ----------
  // „dva šiky střelcuov na koních … aby jimi pěší zakryl“ (Vlček u pěších mezi jízdnými). Stracence vyjedou jako celek,
  // šikmo pod 35° nad své místo a skupiny řad se rozvinou: rovně, šikmo pod 35°, rovně
  const KRAJ_LINIE = Z_VNITR + (2 * NA_KRIDLO - 2) * SLOT + PUL_SIKU;   // vnější okraj křídla od osy
  const STRED_KRIDLA = (Z_VNITR - PUL_SIKU + KRAJ_LINIE) / 2;
  const stity = [];
  for (const b of stracence) {
    const s = b.strana, maxRada = Math.max(...b.js.map((u) => u.rada)), skupiny = [];
    let z = 0;
    for (let k = 0; RAD_STRELCU * k <= maxRada; k++) {
      const js = b.js.filter((u) => Math.floor(Math.max(0, u.rada) / RAD_STRELCU) === k);
      const vRade = Math.max(...Array.from({ length: RAD_STRELCU }, (_, i) => js.filter((u) => u.rada === RAD_STRELCU * k + i).length));
      const pul = ((vRade - 1) / 2) * ROZ_ZAST, zc = z + pul;
      z = zc + pul + MEZI_SKUPINAMI;
      skupiny.push({ js, k, zc, pul, x0: b.spice - RAD_STRELCU * k * ROZ_RAD });   // x0: přední řada skupiny na začátku
    }
    const W = z - MEZI_SKUPINAMI, z0 = STRED_KRIDLA - W / 2;
    for (const q of skupiny) q.zc = s * (z0 + q.zc);
    const zA = skupiny[0].zc, kOse = Math.sign(zA - b.zStred) === -s;
    stity.push({ b, skupiny, zA, dFwd: kOse ? maxRada * ROZ_RAD + 8 : 0, dShift: Math.abs(zA - b.zStred) * COT35 });
  }

  // --- čelo linie XL: tak daleko, aby se střelci i pěší stihli rozvinout; valný hauf k ní dojde ----------------
  let XL = -Infinity;
  for (const S of stity) for (const q of S.skupiny) XL = Math.max(XL, q.x0 + xNaj + S.dFwd + S.dShift + ROVNE + Math.abs(q.zc - S.zA) * COT35 - PRED_LINII);
  for (const pr of prvky) XL = Math.max(XL, pr.celo + xNaj + ROVNE + Math.abs(pr.zLinie - pr.zCol) * COT + 0.1);
  const prvniRada = (T) => Math.max(...T.jednotky.filter((u) => u.role !== "vudce").map((u) => u.kusy.kun.x));
  const f1000 = prvniRada(T_1000);
  XL = Math.max(XL, f1000 + xNaj);

  // --- valný hauf k linii, pěší a děla: kolona stojí od nalezení do T_RES, pak jde rychleji; prvek na svém místě
  // v linii: rovně, šikmo pod 30°, rovně --------------------------------------------------------------------------
  T_1000.trasa = new Trasa(0).jed([xNaj, 0], V, 0).stuj(T_RES, 0).jed([XL - f1000, 0], V_PESI, 0);
  const T_VH = T_1000.trasa.konec;
  const tKolony = (s) => (s <= xNaj ? s / V : T_RES + (s - xNaj) / V_PESI);
  let T_LINIE = 0;
  for (const pr of prvky) {
    const dz = pr.zLinie - pr.zCol, A = XL - ROVNE - Math.abs(dz) * COT;
    if (A < pr.celo + xNaj - 1e-6) throw new Error(`tazeni: prvek ${pr.zLinie} nestihne odbočit`);
    // body čela prvku (od začátku): rovně k odbočce, šikmo na své místo, rovně do linie
    const body = [[0, 0], [A - pr.celo, 0], [XL - ROVNE - pr.celo, dz], [XL - pr.celo, dz]];
    const delky = body.map((b, i) => (i ? Math.hypot(b[0] - body[i - 1][0], b[1] - body[i - 1][1]) : 0));
    T_LINIE = Math.max(T_LINIE, tKolony(delky.reduce((a, b) => a + b, 0)));
    if (pr.druh === "sik") {
      // trasa: body v časech podle kolony (pochod do nalezení, stát do T_RES, pak rychleji)
      const tr = new Trasa(0);
      let s = 0, vlozeno = false;
      for (let i = 1; i < body.length; i++) {
        const a = body[i - 1], b = body[i], l = delky[i];
        if (!vlozeno && xNaj > s && xNaj < s + l) {
          const u = (xNaj - s) / l, p = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
          tr.k.push({ t: T_NAJ, p, smer: 0 }, { t: T_RES, p: [...p], smer: 0 });
          vlozeno = true;
        }
        s += l;
        if (l > 1e-9) tr.k.push({ t: tKolony(s), p: [...b], smer: 0 });
      }
      pr.T.trasa = tr;
      pr.T.zLinie = pr.zLinie;
    } else {
      for (const d of pr.dela) {
        d.draha1 = new Draha(body.map(([x, zz]) => [d.x0 + x, d.z0 + zz]), R_HOUF);
        d.zLinie = d.z0 + dz;
      }
    }
  }
  // střelci: stojí od nalezení do T_STRELCI, pak vyjedou
  const xS = XL + PRED_LINII, useky = [];
  for (const S of stity) {
    const { b, zA } = S, s = b.strana;
    for (const q of S.skupiny) {
      const xN = q.x0 + xNaj, body = [[xN, b.zStred], [xN + S.dFwd, b.zStred], [xN + S.dFwd + S.dShift, zA]];
      const A = xS - ROVNE - Math.abs(q.zc - zA) * COT35;
      if (A < body[2][0] - 1e-6) throw new Error(`tazeni: střelci ${s} ${q.k} nestihnou odbočit`);
      body.push([A, zA], [xS - ROVNE, q.zc], [xS, q.zc]);
      const T = teleso(`střelci 1000 ${JM_STRANY[s]} ${q.k + 1}`, ks(q.js), q.js, { strelci: true, stit: true, strana: s, hauf: 1000 });
      T.trasa = new Trasa(0).jed([xNaj, 0], V, 0).stuj(T_STRELCI, 0);
      for (let i = 1; i < body.length; i++) T.trasa.jed([body[i][0] - q.x0, body[i][1] - b.zStred], V_STRELCI, i === body.length - 1 ? 0 : undefined);
      useky.push(T);
    }
  }
  const T_STIT = Math.max(...useky.map((T) => T.trasa.konec));
  const T4 = Math.max(T_LINIE, T_STIT, T_VH) + 2;             // linie hotová: valný hauf, křídla, střelci

  // --- děla na čtverce: z mezer linie rovně, pak do dvou baterií 130 m před předvoj (všechna naráz), vypřáhnout,
  // otočit, střílet. Napřed se střelci „před se tiskli … a pěší tak budú odkryti“: oba šiky šikmo pod 30° ven ---------
  const poradi = dela.slice().sort((a, b) => a.zLinie - b.zLinie);
  const XF = XS - X_PALBY;
  const predvojStoji = ctverce[0].kusy.map((k) => [k.x - V * T_STOP + k.zav[0], k.z + k.zav[1]]);
  const XC = (Math.max(...predvojStoji.map((p) => p[0])) + Math.min(...predvojStoji.map((p) => p[0]))) / 2;
  const nL = poradi.filter((d) => d.zLinie < 0).length;
  let dJizdy = 0;
  for (const [i, d] of poradi.entries()) {
    const [x0, z0] = d.draha1.poz(d.draha1.delka);
    d.zPalby = i < nL ? -Z_BATERIE - (nL - 1 - i) * ROZ_PALBY : Z_BATERIE + (i - nL) * ROZ_PALBY;
    d.body2 = [[x0, z0], [x0 + 30, z0], [XF - NAJEZD, d.zPalby], [XF, d.zPalby]];
    d.draha2 = new Draha(d.body2, R_HOUF);
    dJizdy = Math.max(dJizdy, Math.hypot(XF - NAJEZD - x0 - 30, d.zPalby - z0));
  }
  // body drah děl (houfnice i koně) – šik střelců se odsune tak daleko, aby od nich byl aspoň 5 m
  const bodyDel = [];
  for (const d of poradi) for (let s = 0; s <= d.draha2.delka + TELO + 2; s += 1) { const [x, z] = d.draha2.poz(s); bodyDel.push([x, z]); }
  const tan30 = Math.tan(SKLON), odsun = {};
  for (const s of STRANY) {
    const Ts = useky.filter((T) => T.strana === s);
    const ramy = (dx) => Ts.map((T) => { const q = ram(T); return { x0: q.x0 + dx + 1.5, x1: q.x1 + dx - 1.5, z0: q.z0 + s * dx * tan30 - 1, z1: q.z1 + s * dx * tan30 + 1 }; });
    const volno = (dx) => ramy(dx).every((q) => bodyDel.every(([x, z]) => Math.hypot(Math.max(q.x1 - x, 0, x - q.x0), Math.max(q.z0 - z, 0, z - q.z1)) >= 5));
    let dx = 0;
    while (!volno(dx)) dx += 5;
    const pruchod = [];                                   // kudy šik střelců projede
    for (let d = 0; d <= dx; d += 5) pruchod.push(...ramy(d));
    odsun[s] = { dx, ram: ramy(dx), pruchod, Ts };
  }
  // --- jízdní boj (Martin 2026-12-17): koněberci střílejí z odstupu, honci z chumlu do boku, posilci čelem ------------
  const kun = (u) => u.kusy.kun;
  const polohaKusu = (T, k, t) => { const [dx, dz, th] = T.trasa.stav(t); return [k.x + dx, k.z + dz, th + k.rot - (k.zakladRot || 0)]; };
  // pády (mechanika z utok.js): kůň se vzepne a padne na bok, jezdec vedle něj na záda; strana 1 = k (sin rot, cos rot)
  const padli = [];
  const padni = (u, ts, [x, z, rot], strana) => {
    padli.push({ kun: kun(u), jezdec: u.kusy.jezdec, pad: { ts, x, z, rot, rana: null, strana, otoc: (r() - 0.5) * 0.5, dx: 1.1 + 0.6 * r(), dz: 2.5 + 0.4 * r() } });
    kun(u).padTs = u.kusy.jezdec.padTs = ts;             // od té chvíle ho nevede těleso
  };
  const stranaVen = (rot, vx, vz) => (Math.sin(rot) * vx + Math.cos(rot) * vz >= 0 ? 1 : -1);
  // zasažený jízdný vybočí ze zástupu o dz (obě části jezdce), pak padne ven
  const vybocit = (T, u, t0, t1, dz) => {
    for (const k of [kun(u), u.kusy.jezdec]) k.unos = { t0, t1, dz };
    const [x, z, rot] = polohaKusu(T, kun(u), t1);
    padni(u, t1, [x, z + dz, rot], stranaVen(rot, 0, dz));
  };
  const nejbliz = (A, B) => { let m = Infinity; for (const [ax, az] of A) for (const [bx, bz] of B) m = Math.min(m, (ax - bx) ** 2 + (az - bz) ** 2); return Math.sqrt(m); };
  // o kolik posunout body A ve směru (ux, uz), aby nejbližší z B byl právě cil daleko
  const dojezd = (A, B, ux, uz, cil) => {
    const f = (m) => nejbliz(A.map(([x, z]) => [x + ux * m, z + uz * m]), B);
    let lo = 0;
    while (f(lo + 0.5) > cil) { lo += 0.5; if (lo > 1000) throw new Error("tazeni: nedojedou"); }
    let hi = lo + 0.5;
    for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (f(m) > cil) lo = m; else hi = m; }
    return lo;
  };

  // posilci krokem, až je čelo na X_POSILCI; tam čekají
  const voj500 = [T_500, ...T_500s], o500 = rozsah(voj500.flatMap((T) => T.kusy)), posun500 = X_POSILCI - o500.x0;
  const trP = new Trasa(0).jed([posun500, 0], V, 0);
  const T_POSILCI = trP.konec;
  // švýcarská jízda s pěšími krokem; po střelbě na pěší vyráží klusem po dávkách na koněberce (ti couvnou), až stane
  // PRED_POSILCI před čelem posilců – od svých pěších je pak daleko
  const sjCelo = rozsah(sj.kusy).x1, X_CAV = X_POSILCI + PRED_POSILCI, T_C0 = T_SP + PO_STRELBE;
  const trJ = new Trasa(Math.PI).jed([-V * T_C0, 0], V, Math.PI);
  const zbyva = sjCelo - V * T_C0 - X_CAV;
  if (zbyva < DAVKA) throw new Error("tazeni: švýcarská jízda je u posilců moc brzy");
  const davek = Math.ceil(zbyva / DAVKA), davky = [];
  for (let i = 0; i < davek; i++) {
    const t0 = trJ.konec;
    trJ.jed([trJ.posledni.p[0] - zbyva / davek, 0], V_KLUS, Math.PI);
    davky.push([t0, trJ.konec]);
    if (i < davek - 1) trJ.stuj(trJ.konec + STANI, Math.PI);
  }
  const T_STOJI = trJ.konec;
  if (T_STOJI < T_POSILCI + 5) throw new Error("tazeni: posilci nestihnou dojít");
  T_jizdni.trasa = kopieTrasy(trJ); T_jizdniPadli.trasa = kopieTrasy(trJ);
  const pJ = trJ.stav(T_STOJI), jStoji = sj.jednotky.map((u) => [kun(u).x + pJ[0], kun(u).z + pJ[1]]);
  const zBok = Math.min(...jStoji.map((p) => p[1]));         // bok jízdy na straně diváka

  // honci: chumel stranou od místa, kde jízda stane (na straně diváka), čelo OD_BOKU od jejího boku
  const sl0 = volneBody(T_250.jednotky.length, rng(seed + 251), CHUMEL);
  const sx0 = Math.min(...sl0.map((p) => p[0])), sz1 = Math.max(...sl0.map((p) => p[1]));
  const sloty = sl0.map(([dx, dz]) => [X_CAV + 5 + dx - sx0, zBok - OD_BOKU + dz - sz1]);
  const chumel = { x0: Math.max(...sloty.map((p) => p[0])), x1: Math.min(...sloty.map((p) => p[0])), z0: Math.min(...sloty.map((p) => p[1])), z1: zBok - OD_BOKU };
  const L_H = dojezd(sloty.filter((p) => p[1] > chumel.z1 - 15), jStoji.filter((p) => p[1] < zBok + 5), 0, 1, KONTAKT_H);
  const T_H0 = T_STOJI + 2, pH = profil(L_H, V_UTOK, 3.5), T_HK = T_H0 + pH.T;
  // posilci čelem, PO_HONCICH po honcích
  const pS = voj500.flatMap((T) => T.jednotky.map((u) => [kun(u).x + posun500, kun(u).z]));
  const L_P = dojezd(pS.filter((p) => p[0] > X_POSILCI - 15), jStoji.filter((p) => p[0] < X_CAV + 15), 1, 0, KONTAKT_P);
  const T_P0 = T_H0 + PO_HONCICH;
  trP.stuj(T_P0, 0).jedPlynule([posun500 + L_P, 0], V_UTOK, 3.5, 0);
  const T_PK = trP.konec, T_BR = T_PK + 0.3;
  if (T_PK < T_HK + 2) throw new Error("tazeni: posilci udeří dřív než honci");
  for (const T of voj500) T.trasa = kopieTrasy(trP);
  const T_ROZ = T_BR + T_ROZVOLNIT;

  // srážky: na boku padne pár jízdných (vybočí k honcům), na čele ti vybraní, z posilců krajní střelci první řady
  // (padají ven, kde nikdo nestojí)
  const hStoji = sloty.map(([x, z]) => [x, z + L_H]);
  const padliH = T_jizdni.jednotky.filter((u) => kun(u).z + pJ[1] < zBok + 0.6)
    .map((u) => ({ u, d: nejbliz([[kun(u).x + pJ[0], kun(u).z + pJ[1]]], hStoji) })).sort((a, b) => a.d - b.d).slice(0, PADNE_H).map((q) => q.u);
  for (const u of padliH) { const t0 = T_HK + 0.6 * r(); vybocit(T_jizdni, u, t0, t0 + 1, -UNOS_H); }
  for (const u of padliSv) { const ts = u.rada === 0 ? T_PK + 0.4 + 1.2 * r() : T_PK + 2.5 + 1.5 * r(); padni(u, ts, polohaKusu(T_jizdniPadli, kun(u), ts), 1); }
  for (const T of T_500s) {
    const prvni = T.jednotky.filter((u) => u.rada === 0), u = prvni.reduce((a, b) => (Math.abs(kun(b).z) > Math.abs(kun(a).z) ? b : a));
    const ts = T_PK + 1.5 * r();
    padni(u, ts, polohaKusu(T, kun(u), ts), T.strana);
  }
  // od šipek může padnout jen jízdný z krajního zástupu (vedle něj ani za ním nikdo dál od osy – zástup jede kolem něj)
  const okrajJizdy = new Map();
  for (const u of T_jizdni.jednotky) {
    if (padliH.includes(u)) continue;
    for (const s of STRANY) if (!sj.jednotky.some((v) => v !== u && kun(v).x > kun(u).x - 2.8 && s * (kun(v).z - kun(u).z) > 0.6)) okrajJizdy.set(u, s);
  }
  // pěší předvoje: kraj čtverce (kdo padá ven), poloha v čase t (pochod, pak sevření)
  const vystrely = [], pesiPadli = [], zasazeni = new Set();
  const okrajPV = ctverce[0].kusy.filter((k) => k.okraj);
  const pesiPoloha = (k, t) => { const e = plynule((t - T_STOP) / T_ZAVRIT); return [k.x - V * Math.min(t, T_STOP) + k.zav[0] * e, k.z + k.zav[1] * e]; };
  const ramPredvoje0 = rozsah(ctverce[0].kusy);
  const ramCtverce = ctverce.map((T) => rozsah(T.kusy));
  const ramJizdy0 = rozsah(sj.kusy);

  // --- volní jezdci (honicka.js): dvě stě, honci, po rozpadu i švýcarští jízdní ------------------------------------
  const sim = new Simulace(SIM_DT), rB = rng(seed + 333);
  const jit = ([a, b]) => a + (b - a) * rB();
  for (const T of [T_kone, T_200, T_250]) T.trasa = new Trasa(0).jed([xNaj, 0], V, 0);
  const zacni = (T, u, role, t0) => { const [x, z, h] = polohaKusu(T, kun(u), t0), a = sim.pridej({ u, role, t0, x, z, h, hCil: h }); a.vx = T.trasa.stav(t0)[3] ? V : 0; return a; };
  const zbyla200z = STRANY.map((s) => zbyla200.filter((u) => Math.sign(kun(u).z || 1) === s).sort((a, b) => Math.abs(kun(b).z) - Math.abs(kun(a).z)));
  const naPesi = new Set([...kone, ...zbyla200z.flatMap((q) => q.slice(0, NA_PESI))]);
  const AJ = [], AP = [], AH = [], AS = [];
  for (const u of [...kone, ...zbyla200]) (naPesi.has(u) ? AP : AJ).push(zacni(kone.includes(u) ? T_kone : T_200, u, naPesi.has(u) ? "P" : "J", T_NAJ));
  for (const u of T_250.jednotky) AH.push(zacni(T_250, u, "H", T_NAJ));
  // úhly kolem jízdy (od jejího čela, kladné k +z) podle toho, kde kdo jede; vzdálenosti náhodně
  AJ.sort((a, b) => a.z - b.z).forEach((a, i) => Object.assign(a, { beta: ((-80 + (160 * (i + 0.5)) / AJ.length + 8 * (rB() - 0.5)) * Math.PI) / 180, R: jit(ODSTUP), jx: 20 * rB(), jz: 25 * rB(), nabito: T_NAJ + 14 * rB() }));
  for (const s of STRANY) {
    const q = AP.filter((a) => Math.sign(a.z || 1) === s).sort((a, b) => b.x - a.x);
    q.forEach((a, i) => Object.assign(a, { beta: (s * (55 + (65 * (i + 0.5)) / q.length) * Math.PI) / 180, R: jit(ODSTUP_PESI), nabito: T_NAJ + 14 * rB() }));
  }
  // honci do chumlu: po pásech napříč (podle z), v pásu podle x – kdo je vpředu, jede dál
  {
    const pas = 16, hs = AH.slice().sort((a, b) => a.z - b.z), ss = sloty.slice().sort((a, b) => a[1] - b[1]);
    for (let i = 0; i < hs.length; i += pas) {
      const h = hs.slice(i, i + pas).sort((a, b) => a.x - b.x), s = ss.slice(i, i + pas).sort((a, b) => a[0] - b[0]);
      h.forEach((a, j) => { a.slot = s[j]; });
    }
  }
  // švýcarští jízdní od T_BR: kdo nepadl
  for (const u of T_jizdni.jednotky) if (!(kun(u).padTs <= T_BR + 30)) AS.push(zacni(T_jizdni, u, "S", T_BR));
  for (const a of AS) Object.assign(a, { kin: true, x0: a.x, z0: a.z, h0: a.h });
  // rozestoupení: obrátí se (o π – obdélník koně zůstane, kde byl), couvnou od posilců, pak se rozestoupí od rohu,
  // kde stojí posilci a honci, tak aby měl každý kolem sebe místo na otočení
  const xA = Math.min(...AS.map((a) => a.x0)), zA = Math.min(...AS.map((a) => a.z0));
  const rozestup = (fz) => { let m = Infinity; for (let i = 0; i < AS.length; i++) for (let j = i + 1; j < AS.length; j++) { const p = AS[i], q = AS[j]; m = Math.min(m, vzd(ROZ_X * (p.x0 - q.x0), fz * (p.z0 - q.z0))); } return m; };
  let FZ = 1;
  while (rozestup(FZ) < 2 * R_JEZDCE + 0.05) FZ += 0.05;
  const rozvolni = (a, t) => {
    const tau = t - T_BR, e = Math.max(0, Math.min(1, (tau - T_ODSKOK) / (T_ROZVOLNIT - T_ODSKOK)));
    a.x = a.x0 + ODSKOK * tau + (ROZ_X - 1) * e * (a.x0 - xA);
    a.z = zA + (1 + (FZ - 1) * e) * (a.z0 - zA);
    a.h = a.h0 + Math.PI;
  };
  // kam kdo prchá: podle místa v rozestoupené jízdě (úhel od rohu u posilců a honců, seřazeno) rovnoměrně do SMERY –
  // od posilců a honců pryč; kdo by do nich vjel, uhne; rovně na své pěší nikdo
  {
    const prek = new Set(), B = 6, kl = (x, z) => `${Math.floor(x / B)},${Math.floor(z / B)}`;
    for (const [x, z] of [...hStoji, ...pS.map(([x, z]) => [x + L_P, z])]) prek.add(kl(x, z));
    const volno = (x, z, f) => { for (let d = 6; d <= 120; d += 3) { const px = x + d * Math.cos(f), pz = z + d * Math.sin(f); for (let i = -1; i <= 1; i++) for (let k = -1; k <= 1; k++) if (prek.has(kl(px + i * B, pz + k * B))) return false; } return true; };
    const xA2 = xA + ODSKOK * T_ROZVOLNIT;
    for (const a of AS) { rozvolni(a, T_ROZ); a.th = Math.atan2(Math.max(0, a.z - zA), Math.max(0, a.x - xA2)); }
    const poradi = AS.slice().sort((p, q) => p.th - q.th);
    for (const [i, a] of poradi.entries()) {
      rozvolni(a, T_ROZ);
      let f = SMERY[0] + ((SMERY[1] - SMERY[0]) * (i + 0.5)) / poradi.length + 40 * (rB() - 0.5);
      if (Math.abs(f) < NE_ROVNE) f = f < 0 ? -NE_ROVNE : NE_ROVNE;
      let fi = (f * Math.PI) / 180;
      for (let k = 1; k <= 14 && !volno(a.x, a.z, fi); k++) fi = ((f + (k % 2 ? 1 : -1) * 8 * Math.ceil(k / 2)) * Math.PI) / 180;
      Object.assign(a, { fi, fi0: fi, v: jit(V_UTEK), D: jit(UTEK), xR: a.x, zR: a.z, tUtek: T_ROZ + ZDRZENI * rB() });
      rozvolni(a, T_BR);
    }
  }
  // kde naši zůstanou: z cesty dělům (i jejich palbě a čtvercům) a odsunutým střelcům
  // průchody odsunutých střelců (s odstupem 20 m) v mřížce po 5 m – dotaz je pak hned
  const vPruchodu = new Set();
  for (const q of STRANY.flatMap((s) => odsun[s].pruchod)) {
    for (let i = Math.floor((q.x1 - 25) / 5); i <= Math.floor((q.x0 + 25) / 5); i++) for (let k = Math.floor((q.z0 - 25) / 5); k <= Math.floor((q.z1 + 25) / 5); k++) {
      const x = (i + 0.5) * 5, z = (k + 0.5) * 5;
      if (odRamu(q, { x0: x, x1: x, z0: z, z1: z }) < 20 + 3.6) vPruchodu.add(i * 100003 + k);
    }
  }
  const zakazano = (x, z) => (x > XL - 60 && x < XS + 420 && Math.abs(z) < Z_STRANOU) || vPruchodu.has(Math.floor(x / 5) * 100003 + Math.floor(z / 5));
  const kamStranou = (x, z) => {
    const s = z < 0 ? -1 : 1;
    let zz = z;
    while (zakazano(x, zz)) zz += s * 5;
    return zz === z ? null : [x, zz + s * (8 + 30 * rB())];
  };
  const C0 = [X_CAV + 60, 0];                                 // místo srážky
  // odpuzování od čtverců a od linie (aby se jim volní jezdci vyhnuli, ne o ně opírali)
  const ramLinie = { x0: XL + 40, x1: -1e9, z0: -320, z1: 320 };
  const ramChumlu = { x0: chumel.x0 + 6, x1: chumel.x1 - 6, z0: chumel.z0 - 6, z1: chumel.z1 + 6 };   // koněberci ho objedou
  // po srážce: posilci s padlými před sebou
  const ramPosilcu = { x0: X_CAV + 9, x1: o500.x1 + posun500 + L_P - 3, z0: Math.min(o500.z0, zBok) - 3, z1: Math.max(o500.z1, -zBok) + 3 };
  const prekazkyPo = (t) => [...ramCtvercu(t), ...(t >= T_PK ? [ramLinie, ramPosilcu] : [])];
  const ramCtvercu = (t) => ctverce.map((T, i) => {
    const q = ramCtverce[i], dx = -V * Math.min(t, T_STOP);
    return { x0: q.x0 + dx + 3, x1: q.x1 + dx - 3, z0: q.z0 - 3, z1: q.z1 + 3 };
  });
  // od kraje pryč a podél něj – na tu stranu, kam jede (jede-li proti kraji, k bližšímu rohu)
  const odpuzuj = (a, obd, fx = a.vx, fz = a.vz) => {
    let vx = 0, vz = 0;
    for (const q of obd) {
      const cx = Math.max(q.x1, Math.min(q.x0, a.x)), cz = Math.max(q.z0, Math.min(q.z1, a.z)), d = vzd(a.x - cx, a.z - cz);
      if (d > 30 || d < 1e-6) continue;
      const nx = (a.x - cx) / d, nz = (a.z - cz) / d, w = ((30 - d) / 30) * 8;
      let tx = -nz, tz = nx;
      const podel = tx * fx + tz * fz;
      if (Math.abs(podel) < 0.3 * vzd(fx, fz)) { if (tx * (a.x - (q.x0 + q.x1) / 2) + tz * (a.z - (q.z0 + q.z1) / 2) < 0) { tx = -tx; tz = -tz; } }
      else if (podel < 0) { tx = -tx; tz = -tz; }
      vx += (nx + tx) * w; vz += (nz + tz) * w;
    }
    return [vx, vz];
  };
  // totéž kolem padlých (kotouče { x, z, r }): do 10 m od nich pryč a podél
  const obejdi = (a, kot, fx = a.vx, fz = a.vz) => {
    let vx = 0, vz = 0;
    for (const o of kot) {
      const dx = a.x - o.x, dz = a.z - o.z;
      if (Math.abs(dx) > o.r + 10 || Math.abs(dz) > o.r + 10) continue;
      const dc = vzd(dx, dz), d = dc - o.r;
      if (d > 10 || dc < 1e-6) continue;
      const nx = dx / dc, nz = dz / dc, w = ((10 - Math.max(d, 0)) / 10) * 6;
      let tx = -nz, tz = nx;
      if (tx * fx + tz * fz < 0) { tx = -tx; tz = -tz; }
      vx += (0.5 * nx + tx) * w; vz += (0.5 * nz + tz) * w;
    }
    return [vx, vz];
  };
  const kolem = (q, beta, R) => {                              // bod R od obdélníku q ve směru beta od jeho čela (k −x)
    const cx = (q.x0 + q.x1) / 2, cz = (q.z0 + q.z1) / 2, hx = (q.x0 - q.x1) / 2, hz = (q.z1 - q.z0) / 2;
    const ux = -Math.cos(beta), uz = Math.sin(beta);
    const te = Math.min(Math.abs(ux) > 1e-6 ? hx / Math.abs(ux) : Infinity, Math.abs(uz) > 1e-6 ? hz / Math.abs(uz) : Infinity);
    return [cx + ux * (te + R), cz + uz * (te + R)];
  };
  const odObd = (q, x, z) => vzd(Math.max(q.x1 - x, 0, x - q.x0), Math.max(q.z0 - z, 0, z - q.z1));
  const zamir = (a, cx, cz) => smerPohybu(cx - a.x, cz - a.z);
  const k_ = (a, vx, vz) => { a.cv[0] = vx; a.cv[1] = vz; };
  const jedK = (a, x, z, vmax, zast = 2) => {                  // k bodu, u něj zpomalit a stát
    const dx = x - a.x, dz = z - a.z, d = vzd(dx, dz);
    if (d < zast * 0.25) return k_(a, 0, 0);
    const v = Math.min(vmax, 0.6 * d);
    k_(a, (dx / d) * v, (dz / d) * v);
  };
  const vystrelKuse = (a, t, m, cil) => {
    const jz = a.u.kusy.jezdec;
    vystrely.push({ t, kuse: true, typ: jz.typ, s: jz.s, x: a.x, z: a.z, smer: m.h, dolet: m.d, cil, tx: m.tx, tz: m.tz, kdo: a.role });
  };
  let padloJ = 0, padloP = 0;
  // honba: cíl – prchající, kam míří; nejvýš dva na jednoho
  const honi = new Map();
  let obdT = [], ctvT = [], padliT = [];                      // obdélníky překážek, čtverců a padlí v právě počítaném kroku
  const vyberCil = (a, t) => {
    let best = null, bd = Infinity;
    for (const f of AS) {
      if ((honi.get(f) || 0) >= 2) continue;
      const tt = Math.max(0, t + 10 - T_ROZ), x = f.xR + Math.cos(f.fi) * f.v * tt, z = f.zR + Math.sin(f.fi) * f.v * tt, d = vzd(x - a.x, z - a.z);
      if (d < bd) { bd = d; best = f; }
    }
    if (best) honi.set(best, (honi.get(best) || 0) + 1);
    Object.assign(a, { cil: best, konecHonu: t + jit(HONI), daleko: jit(DALEKO), honi: true, tHon: t });
  };
  const stranou = (a, t) => { a.honi = false; a.park = kamStranou(a.x, a.z) || false; a.hCil = 0; a.tPark = t; };
  const honba = (a, t) => {
    const f = a.cil;
    if (a.honi && (!f || t > a.konecHonu || f.dojel !== undefined || vzd(a.x - C0[0], a.z - C0[1]) > a.daleko || ctvT.some((q) => odObd(q, a.x, a.z) < 60))) stranou(a, t);
    if (a.honi) {
      const d = vzd(f.x - a.x, f.z - a.z), tau = Math.min(3, d / V_HON), px = f.x + f.vx * tau, pz = f.z + f.vz * tau;
      const dd = vzd(px - a.x, pz - a.z) || 1, v = d > 14 ? V_HON : Math.max(0, Math.min(V_HON, vzd(f.vx, f.vz) + (d - 9) * 0.6));
      const [ox, oz] = odpuzuj(a, obdT), [qx, qz] = obejdi(a, padliT, px - a.x, pz - a.z);
      return k_(a, ((px - a.x) / dd) * v + ox + qx, ((pz - a.z) / dd) * v + oz + qz);
    }
    if (a.park && vzd(a.park[0] - a.x, a.park[1] - a.z) > 3 && !(t > a.tPark + 4 && vzd(a.vx, a.vz) < 0.3 && !zakazano(a.x, a.z))) {
      jedK(a, a.park[0], a.park[1], 4);
      const [ox, oz] = odpuzuj(a, obdT, a.cv[0], a.cv[1]), [qx, qz] = obejdi(a, padliT, a.cv[0], a.cv[1]);
      a.cv[0] += ox + qx; a.cv[1] += oz + qz;
    }
    else { a.park = false; k_(a, 0, 0); }
  };

  const n1 = Math.round((T_BR + 260 - T_NAJ) / SIM_DT);
  let T_KLID = null;
  // při rozpadu a honbě (rychle a hustě, proti sobě) poloviční krok – aby se jezdci mezi kroky neminuli skrz sebe
  const nHon0 = Math.floor((T_ROZ - 1 - T_NAJ) / SIM_DT), nHon1 = Math.ceil((T_ROZ + 70 - T_NAJ) / SIM_DT);
  for (let n = 0; n <= n1; n += n >= nHon0 && n < nHon1 ? 0.5 : 1) {
    const t = T_NAJ + n * SIM_DT, dt = n >= nHon0 && n < nHon1 ? SIM_DT / 2 : SIM_DT;
    const [jdx, jdz] = trJ.stav(t), pdx = trP.stav(t)[0];
    const ramJ = { x0: ramJizdy0.x0 + jdx, x1: ramJizdy0.x1 + jdx, z0: ramJizdy0.z0 + jdz, z1: ramJizdy0.z1 + jdz };
    const dxP = -V * Math.min(t, T_STOP), ramPV = { x0: ramPredvoje0.x0 + dxP, x1: ramPredvoje0.x1 + dxP, z0: ramPredvoje0.z0, z1: ramPredvoje0.z1 };
    // překážky: posilci, jízda (dokud jede vcelku), padlí
    const prek = [], ramP = { x0: o500.x0 + pdx, x1: o500.x1 + pdx, z0: o500.z0, z1: o500.z1 };
    const blizkoDyn = (q) => sim.ag.some((a) => t >= a.t0 && !a.kin && odObd(q, a.x, a.z) < 12);   // jen překážky, ke kterým někdo jede
    if (blizkoDyn(ramP)) for (const T of voj500) for (const u of T.jednotky) if (!(kun(u).padTs <= t)) prek.push({ x: kun(u).x + pdx, z: kun(u).z, r: R_JEZDCE });
    if (t < T_BR && blizkoDyn(ramJ)) for (const T of [T_jizdni, T_jizdniPadli]) for (const u of T.jednotky) {
      const k = kun(u);
      if (k.padTs <= t) continue;
      const dz = k.unos && t > k.unos.t0 ? k.unos.dz * plynule((t - k.unos.t0) / (k.unos.t1 - k.unos.t0)) : 0;
      prek.push({ x: k.x + jdx, z: k.z + jdz + dz, r: R_JEZDCE });
    }
    // padlý: kůň na boku a jezdec vedle něj – kotouč kolem obou (1,6 m do strany pádu, poloměr 2,2 m)
    padliT = [];
    for (const q of padli) if (q.pad.ts <= t) { const p = q.pad, s = p.strana; padliT.push({ x: p.x + s * 1.6 * Math.sin(p.rot), z: p.z + s * 1.6 * Math.cos(p.rot), r: 2.2 }); }
    prek.push(...padliT);
    const obd = prekazkyPo(t);
    obdT = obd; ctvT = ramCtvercu(t);
    let ziviT = null;
    const zivi = () => (ziviT ??= T_jizdni.jednotky.filter((u) => !(kun(u).padTs <= t) && !(kun(u).unos && t > kun(u).unos.t0)));
    // koněberci na jízdu: čekají ODSTUP před ní, couvnou, když se přiblíží, uhnou z cesty chumlu a posilcům, střílejí
    for (const a of AJ) {
      if (t >= T_ROZ) { if (!a.tHon) vyberCil(a, t); honba(a, t); continue; }
      if (t < T_NAJ + T_VYRAZI) { k_(a, V * (t < T_NAJ + 1 ? 1 : 0), 0); continue; }
      const blizko = odObd(ramJ, a.x, a.z) < BLIZ_NE;
      if (a.miri && blizko) a.miri = null;
      if (a.miri) {
        k_(a, 0, 0); a.hCil = a.miri.h;
        if (t >= a.miri.t0 + MIRENI && Math.abs(Math.atan2(Math.sin(a.h - a.miri.h), Math.cos(a.h - a.miri.h))) < 0.35) {
          vystrelKuse(a, t, a.miri, "jizda");
          // šipka srazí jízdného z krajního zástupu na straně střelce (dokud je jízda daleko od místa, kde stane)
          if (padloJ < PADNE_J && trJ.stav(t)[0] + sjCelo > X_CAV + PADAJI_DO && rB() < ZASAH_J) {
            const s = a.z > (ramJ.z0 + ramJ.z1) / 2 ? 1 : -1, th = t + a.miri.d / V_SIPKY;
            const kand = zivi().filter((u) => okrajJizdy.get(u) === s).map((u) => ({ u, d: vzd(kun(u).x + jdx - a.miri.tx, kun(u).z + jdz - a.miri.tz) })).filter((q) => q.d < 25).sort((p, q) => p.d - q.d);
            const volneMisto = (u) => {                       // kudy pojede, než padne, nikdo neleží
              const x1 = kun(u).x + trJ.stav(th)[0], x2 = kun(u).x + trJ.stav(th + 1.2)[0], z = kun(u).z + jdz;
              return !padli.some((q) => q.kun.nep && Math.abs(q.pad.z - z) < 5 && q.pad.x > Math.min(x1, x2) - 7 && q.pad.x < Math.max(x1, x2) + 7);
            };
            const u = kand.find((q) => volneMisto(q.u))?.u;
            if (u && th + 1.2 < T_H0 - 5) { vybocit(T_jizdni, u, th, th + 1.2, s * UNOS); padloJ++; ziviT = null; }
          }
          a.miri = null; a.nabito = t + jit(NABIJENI);
        } else if (t > a.miri.t0 + 4) a.miri = null;
        continue;
      }
      if (blizko) {                                          // couvnout od jízdy
        const cx = Math.max(ramJ.x1, Math.min(ramJ.x0, a.x)), cz = Math.max(ramJ.z0, Math.min(ramJ.z1, a.z)), d = vzd(a.x - cx, a.z - cz) || 1;
        k_(a, ((a.x - cx) / d) * V_K, ((a.z - cz) / d) * V_K);
        continue;
      }
      const p = kolem(ramJ, a.beta, a.R);
      for (let i = 0; i < 2; i++) {
        if (p[0] > chumel.x1 - 25 && p[0] < chumel.x0 + 25 && p[1] > chumel.z0 - 25 && p[1] < zBok + 5) p[0] = chumel.x1 - 25 - a.jx;
        if (t > T_C0 && p[0] < X_CAV + 10 && p[0] > X_POSILCI - 170 && Math.abs(p[1]) < 50) p[1] = (p[1] < 0 ? -1 : 1) * (50 + a.jz);
        if (p[0] < XL + 80) p[0] = XL + 80 + a.jx;
      }
      jedK(a, p[0], p[1], V_K);
      { const [ox, oz] = odpuzuj(a, [ramChumlu], a.cv[0], a.cv[1]); a.cv[0] += ox; a.cv[1] += oz; }
      a.hCil = zamir(a, (ramJ.x0 + ramJ.x1) / 2, (ramJ.z0 + ramJ.z1) / 2);
      if (t >= a.nabito && t >= (a.pokus || 0) && vzd(a.vx, a.vz) < 1.6) {
        a.pokus = t + 1;                                     // cíl hledá nejvýš jednou za sekundu
        let best = null, bd = Infinity;
        for (const u of zivi()) { const x = kun(u).x + jdx, z = kun(u).z + jdz, d = vzd(x - a.x, z - a.z); if (d < bd) { bd = d; best = [x, z]; } }
        if (best && bd >= DOSTREL[0] && bd <= DOSTREL[1]) a.miri = { t0: t, h: zamir(a, best[0], best[1]), d: bd, tx: best[0], tz: best[1] };
      }
    }
    // koněberci na pěší: objedou jízdu, čekají u předvoje, od T_SP na něj střílejí
    for (const a of AP) {
      if (t >= T_ROZ) { if (!a.tHon) vyberCil(a, t); honba(a, t); continue; }
      if (t < T_NAJ + T_VYRAZI) { k_(a, V * (t < T_NAJ + 1 ? 1 : 0), 0); continue; }
      const blizko = odObd(ramJ, a.x, a.z) < BLIZ_NE + 10;
      if (a.miri && blizko) a.miri = null;
      if (a.miri) {
        k_(a, 0, 0); a.hCil = a.miri.h;
        if (t >= a.miri.t0 + MIRENI && Math.abs(Math.atan2(Math.sin(a.h - a.miri.h), Math.cos(a.h - a.miri.h))) < 0.35) {
          vystrelKuse(a, t, a.miri, "pesi");
          const th = t + a.miri.d / V_SIPKY;
          if (padloP < PADNE_P && th > T_STOP + T_ZAVRIT + 1 && rB() < ZASAH_P) {
            const kand = okrajPV.filter((k) => !zasazeni.has(k)).map((k) => { const [x, z] = pesiPoloha(k, th); return { k, x, z, d: vzd(x - a.x, z - a.z) }; })
              .filter((q) => Math.cos(q.k.ven) * (a.x - q.x) - Math.sin(q.k.ven) * (a.z - q.z) > 0.3 * q.d).sort((p, q) => p.d - q.d);
            if (kand.length) { const q = kand[0]; zasazeni.add(q.k); pesiPadli.push({ k: q.k, ts: th, x: q.x, z: q.z, rot: q.k.ven }); q.k.padTs = th; padloP++; }
          }
          a.miri = null; a.nabito = t + jit(NABIJENI);
        } else if (t > a.miri.t0 + 4) a.miri = null;
        continue;
      }
      if (blizko) {
        const cx = Math.max(ramJ.x1, Math.min(ramJ.x0, a.x)), cz = Math.max(ramJ.z0, Math.min(ramJ.z1, a.z)), d = vzd(a.x - cx, a.z - cz) || 1;
        k_(a, ((a.x - cx) / d) * V_KP, ((a.z - cz) / d) * V_KP);
        continue;
      }
      const p = kolem(ramPV, a.beta, a.R + (t < T_SP ? PRED_STRELBOU : 0));
      if (odObd(ramJ, p[0], p[1]) < BLIZ_NE + 20) p[1] = (a.beta < 0 ? -1 : 1) * (Math.max(Math.abs(ramJ.z0), Math.abs(ramJ.z1)) + BLIZ_NE + 20);
      jedK(a, p[0], p[1], V_KP);
      { const [ox, oz] = odpuzuj(a, [ramChumlu], a.cv[0], a.cv[1]); a.cv[0] += ox; a.cv[1] += oz; }
      a.hCil = zamir(a, (ramPV.x0 + ramPV.x1) / 2, (ramPV.z0 + ramPV.z1) / 2);
      if (t >= T_SP && t >= a.nabito && t >= (a.pokus || 0) && vzd(a.vx, a.vz) < 1.6) {
        a.pokus = t + 1;
        let best = null, bd = Infinity;
        for (const k of okrajPV) { if (k.padTs <= t) continue; const [x, z] = pesiPoloha(k, t), d = vzd(x - a.x, z - a.z); if (d < bd) { bd = d; best = [x, z]; } }
        if (best && bd >= DOSTREL[0] && bd <= DOSTREL[1]) a.miri = { t0: t, h: zamir(a, best[0], best[1]), d: bd, tx: best[0], tz: best[1] };
      }
    }
    // honci: do chumlu, v něm čekají čelem k boku jízdy; z chumlu udeří (vcelku), po rozpadu honí. Kdo k svému místu
    // nemůže (zavřeli mu cestu), vymění si místo se sousedem, kterému to nevadí (každou sekundu)
    if (t > T_NAJ + 20 && t < T_H0 - 3 && n % 4 === 0) for (const a of AH) {
      const ea = vzd(a.x - a.slot[0], a.z - a.slot[1]);
      if (ea < 0.5) continue;
      let best = null, zisk = 0.1;
      for (const b of AH) {
        if (b === a || Math.abs(b.x - a.x) > 10 || Math.abs(b.z - a.z) > 10) continue;
        const g = ea + vzd(b.x - b.slot[0], b.z - b.slot[1]) - vzd(a.x - b.slot[0], a.z - b.slot[1]) - vzd(b.x - a.slot[0], b.z - a.slot[1]);
        if (g > zisk) { zisk = g; best = b; }
      }
      if (best) [a.slot, best.slot] = [best.slot, a.slot];
    }
    for (const a of AH) {
      if (t >= T_ROZ) { a.kin = false; if (!a.tHon) vyberCil(a, t); honba(a, t); continue; }
      if (t >= T_H0 - 1) {
        if (!a.kin) { a.kin = true; a.chyba = [a.x - a.slot[0], a.z - a.slot[1]]; if (vzd(...a.chyba) > 0.3) chybaStavby("tazeni: honec nedojel do chumlu"); }
        const e = Math.max(0, 1 - (t - T_H0 + 1));
        a.x = a.slot[0] + a.chyba[0] * e; a.z = a.slot[1] + pH.s(t - T_H0) + a.chyba[1] * e; a.h = -Math.PI / 2;
        continue;
      }
      if (t < T_NAJ + T_VYRAZI) { k_(a, V * (t < T_NAJ + 1 ? 1 : 0), 0); continue; }
      jedK(a, a.slot[0], a.slot[1], 5, 0.2);
      a.hCil = -Math.PI / 2;
    }
    // švýcarští jízdní: obrátí se a rozestoupí, pak každý prchá svým směrem; dojede-li, klusem a stane
    // prchající se od sebe rozjíždějí (každý utíká sám): sousedé do 10 m v mřížce po 10 m
    const mrizS = new Map(), klS = (i, k) => i * 100003 + k;
    if (t >= T_ROZ) for (const a of AS) { const q = klS(Math.floor(a.x / 10), Math.floor(a.z / 10)); if (!mrizS.has(q)) mrizS.set(q, []); mrizS.get(q).push(a); }
    if (t >= T_BR) for (const a of AS) {
      if (t < T_ROZ) { rozvolni(a, t); continue; }
      a.kin = false;
      if (a.dojel === undefined && vzd(a.x - a.xR, a.z - a.zR) >= a.D && !zakazano(a.x, a.z)) a.dojel = t;
      const v = t < a.tUtek ? 0 : a.dojel === undefined ? a.v : t < a.dojel + 20 ? 3 : 0;
      if (v === 0) { k_(a, 0, 0); continue; }
      const [ox, oz] = odpuzuj(a, obd, Math.cos(a.fi), Math.sin(a.fi)), [qx, qz] = obejdi(a, padliT, Math.cos(a.fi), Math.sin(a.fi));
      let sx = 0, sz = 0;
      if (a.dojel === undefined) {
        const ci = Math.floor(a.x / 10), ck = Math.floor(a.z / 10);
        for (let i = ci - 1; i <= ci + 1; i++) for (let k = ck - 1; k <= ck + 1; k++) for (const b of mrizS.get(klS(i, k)) || []) {
          if (b === a) continue;
          const dx = a.x - b.x, dz = a.z - b.z, d = vzd(dx, dz);
          if (d < 10 && d > 1e-6) { sx += (dx / d) * (10 - d) * 0.4; sz += (dz / d) * (10 - d) * 0.4; }
        }
      }
      const sm = vzd(sx, sz);
      if (sm > 4) { sx *= 4 / sm; sz *= 4 / sm; }
      if (ox || oz) a.fi = Math.atan2(Math.sin(a.fi) * v + oz, Math.cos(a.fi) * v + ox);   // u čtverce nebo linie zahne a jede dál tím směrem
      const vx = Math.cos(a.fi) * v + qx + sx, vz = Math.sin(a.fi) * v + qz + sz;
      k_(a, vx, vz);
      a.zrych = 4;
    }
    sim.krok(t, prek, obd, dt);
    if (t > T_ROZ + 30 && sim.ag.every((a) => vzd(a.vx, a.vz) < 0.02 && !a.honi && (a.role !== "S" || (a.dojel !== undefined && t > a.dojel + 20)))) { T_KLID = t; break; }
  }
  if (T_KLID === null) { chybaStavby("tazeni: volní jezdci se nezastaví"); T_KLID = T_BR + 260; }
  sim.dokonci();
  for (const a of sim.ag) { a.u.kusy.kun.ag = a; a.u.kusy.jezdec.ag = a; }
  if (sim.ag.some((a) => a.role !== "S" && zakazano(a.x, a.z))) chybaStavby("tazeni: honci nebo koněberci zůstali v cestě dělům");
  const T_SJ = Math.min(...vystrely.filter((v) => v.cil === "jizda").map((v) => v.t));
  const T_SPP = Math.min(...vystrely.filter((v) => v.cil === "pesi").map((v) => v.t));
  if (!(T_SPP < T_STOP - 2)) chybaStavby("tazeni: na pěší nestřílejí dřív, než se zastaví");
  const T_ODKRYTI = Math.max(T4 + 3, T_KLID + 2);
  let T_ODKRYTO = T_ODKRYTI;
  for (const s of STRANY) for (const T of odsun[s].Ts) {
    const p = T.trasa.stuj(T_ODKRYTI, 0).posledni.p;
    T.trasa.jed([p[0] + odsun[s].dx, p[1] + s * odsun[s].dx * tan30], V_KLUS, 0);
    T_ODKRYTO = Math.max(T_ODKRYTO, T.trasa.konec);
  }

  const T5 = T_ODKRYTO + 3;
  const tJizdy = dJizdy / V_DELA, t30 = 30 / V_DELA, tNajezd = NAJEZD / V_DELA;
  for (const d of poradi) {
    // úseky s délkami podle zaoblené dráhy: s v čase (všechna děla jsou v rozích naráz)
    const l1 = 30, l3 = NAJEZD, l2 = d.draha2.delka - l1 - l3;
    d.s2 = (t) => {
      const u = t - T5;
      if (u <= 0) return 0;
      if (u < t30) return u * V_DELA;
      if (u < t30 + tJizdy) return l1 + ((u - t30) / tJizdy) * l2;
      return Math.min(d.draha2.delka, l1 + l2 + (u - t30 - tJizdy) * V_DELA);
    };
  }
  const T_O = T5 + t30 + tJizdy + tNajezd + 1;                  // vypřáhnout
  const pulka = ROZ_PALBY / 2, tOtoc = 3, tBok = pulka / V_KONE, tZpet = (TELO + ODJEZD) / V_KONE;
  const tDelo = tOtoc + tBok + tOtoc + (TELO + 2.2 + 2 + 0.6) / V_KONE;   // děla se otáčejí, až koně projdou
  const T_F = T_O + tDelo + 4 + 2;
  // výstřely a kdo padne: cíl je střed předvoje, padá někdo z kraje čtverce na straně děla
  const okrajPredvoje = ctverce[0].kusy.filter((k) => k.okraj).map((k) => ({ k, x: k.x - V * T_STOP + k.zav[0], z: k.z + k.zav[1] }));
  for (const d of poradi) {
    const O = [XF, d.zPalby], C = [O[0] + STRED_HOUFNICE, O[1]];
    d.mira = smerPohybu(XC - C[0], 0 - C[1]);
    const [ux, uz] = dir(d.mira), usti = [C[0] + 2 * STRED_HOUFNICE * ux, C[1] + 2 * STRED_HOUFNICE * uz];
    let t = T_F + 6 * r();
    for (let n = 0; n < VYSTRELU; n++) {
      vystrely.push({ t, zdroj: "houfnice", bod: [usti[0], 1.2, usti[1]], smer: d.mira, delo: d });
      if (r() < ZASAH) {
        const kand = okrajPredvoje.filter((o) => !zasazeni.has(o.k)).map((o) => ({ ...o, d: Math.hypot(o.x - O[0], o.z - O[1]) })).sort((a, b) => a.d - b.d).slice(0, 4);
        if (kand.length) {
          const o = kand[Math.floor(r() * kand.length)];
          zasazeni.add(o.k);
          pesiPadli.push({ k: o.k, ts: t + 0.6, x: o.x, z: o.z, rot: o.k.ven });
          o.k.padTs = t + 0.6;
        }
      }
      t += PREBITI[0] + (PREBITI[1] - PREBITI[0]) * r();
    }
  }
  vystrely.sort((a, b) => a.t - b.t);
  const konec = Math.max(...vystrely.map((v) => v.t)) + 10;

  const plan = { T_NAJ, T_SJ, T_SP: T_SPP, T_STOP, T_ZAVRENO: T_STOP + T_ZAVRIT, T_C0, T_STOJI, T_POSILCI, T_H0, T_HK, T_P0, T_PK, T_BR, T_ROZ,
    T_HON: T_ROZ + 5, T_KLID, T_STRELCI, T_RES, T_STIT, T_LINIE, T_VH, T4, T_ODKRYTI, T_ODKRYTO, T5, T_O, T_F, konec, XS, XL, xS, XF, XC,
    X_CAV, X_POSILCI, KRAJ_LINIE, tOtoc, tBok, tZpet, tDelo, pulka, odsun: { vlevo: odsun[-1].dx, vpravo: odsun[1].dx }, L_H, L_P, FZ,
    davek, padloJ, padloP, xChumel: (chumel.x0 + chumel.x1) / 2, zChumel: (chumel.z0 + chumel.z1) / 2, zBok, xSrazky: C0[0] };
  const st = { kusy, jednotky, telesa, dela, poradi, padli, pesiPadli, vystrely, plan, prvky, ctverce, useky, agenti: sim.ag, sloty, davky,
    koneberci: T_kone, dveste: T_200, honci: T_250, posilci: voj500, tisic: T_1000, jizdni: T_jizdni, padliH };
  // obrys: Češi na začátku i v koncových postaveních (kde zůstanou honci a koněberci, odsunutí střelci), děla
  // v postavení, Švýcaři (bez prchající jízdy)
  const o = rozsah(kusy.filter((k) => !k.nep));
  let zA2 = o.z0, zB2 = o.z1;
  for (const T of useky) { const q = ram(T); zA2 = Math.min(zA2, q.z0); zB2 = Math.max(zB2, q.z1); }
  for (const a of sim.ag) if (a.role !== "S") { zA2 = Math.min(zA2, a.z); zB2 = Math.max(zB2, a.z); }
  st.obrys = { x0: Math.max(o.x0, XS + 330) + 20, x1: o.x1 - 20, z0: zA2 - 20, z1: zB2 + 20 };
  return st;
}

// --- pohyb: všechno z času t (stejně při každé rychlosti přehrávání) --------------------------------------------
class PohybTazeni {
  constructor(st) {
    this.vlastni = true;
    this.ujeto = 0;                                      // kamera stojí
    this.st = st;
    this.kusy = st.kusy;
    this.vyska = st.vyska || null;
    this.delka = st.plan.konec;
    this.pauza = 8;
    this.tZpomalit = st.plan.T_SJ - 3;                   // koněberci začnou střílet – přehrávání zpátky na 1×
    this.pad = Utok.prototype.pad;
    this.restart();
  }
  restart() {
    this.t = 0;
    this.vystrely = [];
    this.dalsi = 0;
    for (const k of this.kusy) {
      k.ujeto = 0; k.px = k.x; k.pz = k.z; k.prot = k.rot; k.stoji = true; k.sklon = 0; k.naklon = 0;
      k.py = this.vyska ? this.vyska(k.px, k.pz) : 0;
    }
    this.poloz(0);
    this.popis = popisKroku(this.st.plan, 0);
  }
  posun(k, x, z, rot) {
    const d = Math.hypot(x - k.px, z - k.pz);
    if (d > 1e-6 && this.vyska) k.py = this.vyska(x, z);
    k.ujeto += k.vzad ? -d : d;
    k.px = x; k.pz = z; k.prot = rot;
    k.stoji = d < 1e-6;
  }
  poloz(t) {
    const P = this.st.plan;
    for (const T of this.st.telesa) {
      if (!T.trasa) continue;
      const [dx, dz, th] = T.trasa.stav(t);
      if (T.ctverec) {                                   // čtverec se svírá k čelu
        const e = plynule((t - T.tZav) / T_ZAVRIT);
        for (const k of T.kusy) if (!(t >= k.padTs)) this.posun(k, k.x + dx + k.zav[0] * e, k.z + dz + k.zav[1] * e, th + k.rot - k.zakladRot);
      } else for (const k of T.kusy) {
        if (t >= k.padTs || (k.ag && t >= k.ag.t0)) continue;   // padlého vede pád, volného jezdce jeho stopa
        const u = k.unos, dzU = u && t > u.t0 ? u.dz * plynule((t - u.t0) / (u.t1 - u.t0)) : 0;   // zasažený vybočí
        this.posun(k, k.x + dx, k.z + dz + dzU, th + k.rot - (k.zakladRot || 0));
      }
    }
    for (const a of this.st.agenti) {
      const { kun, jezdec } = a.u.kusy;
      if (t < a.t0 || t >= kun.padTs) continue;
      const [x, z, h] = a.stopa.stav(t);
      this.posun(kun, x, z, h);
      this.posun(jezdec, x, z, h);
    }
    for (const d of this.st.dela) this.polohaDela(d, t, P);
    for (const q of this.st.padli) if (t >= q.pad.ts) this.pad.call(this, q, t);
    for (const p of this.st.pesiPadli) {
      if (t < p.ts) continue;
      const k = p.k, e = plynule((t - p.ts) / 0.7), zem = this.vyska ? this.vyska(p.x, p.z) : 0;
      k.px = p.x; k.pz = p.z; k.prot = p.rot; k.sklon = -(Math.PI / 2) * e; k.py = zem + 0.12 * e; k.stoji = true;
    }
  }
  // dělo: v koloně a do linie po draha1, na čtverce po draha2, pak vypřáhnout (koně bokem a dozadu mezerou vlevo),
  // otočit ústím na předvoj
  polohaDela(d, t, P) {
    const { houfnice, tym, vozka } = d.kusy;
    let s, draha;
    if (t < P.T5) { draha = d.draha1; s = Math.min(d.draha1.delka, V * Math.min(t, P.T_NAJ) + V_PESI * Math.max(0, t - P.T_RES)); }
    else { draha = d.draha2; s = d.s2(t); }
    const [x, z, th] = draha.poz(s);
    if (t < P.T_O) {
      this.posun(houfnice, x, z, th + Math.PI);
      const [bx, bz, h] = draha.poz(s + TELO);
      this.posun(tym, bx - TELO * Math.cos(h), bz + TELO * Math.sin(h), h);
      this.posun(vozka, bx - TELO * Math.cos(h), bz + TELO * Math.sin(h), h);
      return;
    }
    // vypřažení (čelo +x): koně se otočí vlevo, popojdou o půl rozestupu, otočí se dozadu, projdou mezerou za děla
    // a otočí se zase k nepříteli
    const tau = t - P.T_O, u = dir(th), n = dir(th + Math.PI / 2), B0 = [x + TELO * u[0], z + TELO * u[1]];
    const { tOtoc, tBok, tZpet, pulka } = P;
    let B = B0, h = th;
    if (tau < tOtoc) h = th + (Math.PI / 2) * plynule(tau / tOtoc);
    else if (tau < tOtoc + tBok) { const e = (tau - tOtoc) / tBok; B = [B0[0] + n[0] * pulka * e, B0[1] + n[1] * pulka * e]; h = th + Math.PI / 2; }
    else {
      const B1 = [B0[0] + n[0] * pulka, B0[1] + n[1] * pulka], t2 = tau - tOtoc - tBok;
      if (t2 < tOtoc) { B = B1; h = th + Math.PI / 2 + (Math.PI / 2) * plynule(t2 / tOtoc); }
      else {
        const e = Math.min(1, (t2 - tOtoc) / tZpet);
        B = [B1[0] - u[0] * (TELO + ODJEZD) * e, B1[1] - u[1] * (TELO + ODJEZD) * e];
        h = th + Math.PI + (t2 - tOtoc - tZpet > 0 ? Math.PI * plynule((t2 - tOtoc - tZpet) / tOtoc) : 0);
      }
    }
    const [hx, hz] = dir(h);
    this.posun(tym, B[0] - TELO * hx, B[1] - TELO * hz, h);
    this.posun(vozka, B[0] - TELO * hx, B[1] - TELO * hz, h);
    // houfnice se otočí kolem středu lafety, až koně projdou
    const C = [x + STRED_HOUFNICE * u[0], z + STRED_HOUFNICE * u[1]], e = plynule((tau - P.tDelo) / 4), fi = uhel(th + Math.PI, d.mira, e);
    const [fx, fz] = dir(fi);
    this.posun(houfnice, C[0] + STRED_HOUFNICE * fx, C[1] + STRED_HOUFNICE * fz, fi);
  }
  update(dt) {
    if (this.t > this.delka + this.pauza) this.restart();
    this.t += dt;
    const t = Math.min(this.t, this.delka);
    this.poloz(t);
    const V_ = this.st.vystrely;
    while (this.dalsi < V_.length && V_[this.dalsi].t <= this.t) {
      const v = V_[this.dalsi++];
      if (v.kuse) {                                      // šipka z kuše jezdce (stránka ji vypustí od ramene, sipky.js)
        this.vystrely.push({ typ: v.typ, px: v.x, py: this.vyska ? this.vyska(v.x, v.z) : 0, pz: v.z, prot: v.smer, s: v.s, dolet: v.dolet });
        continue;
      }
      const y = this.vyska ? this.vyska(v.bod[0], v.bod[2]) : 0;
      this.vystrely.push({ zdroj: v.zdroj, bod: [v.bod[0], v.bod[1] + y, v.bod[2]], smer: v.smer });
    }
    if (this.vystrely.length > 500) this.vystrely.splice(0, this.vystrely.length - 500);   // stránka je čte (test ne)
    this.popis = popisKroku(this.st.plan, t);
  }
}

// popis kroku (na stránce se neukazuje, překlad v texty-en.js): od kdy (čas z plánu) a co se děje
export const POPISY = [
  ["zacatek", "Velké vojsko táhne: dvě stě napřed s koněberci, za nimi 250 v honcích, 500 v posilcích, tisíc a za jeho stracenci dvě kolony pěších, celkem 16 šiků se 40 děly. Proti nim táhnou Švýcaři ve třech šicích, před nimi jejich jízda."],
  ["T_NAJ", "Koněberci Švýcary našli. Dvě stě – samí jízdní střelci – se rozjedou k Švýcarům, honci se stahují stranou do chumlu, posilci jdou krokem dál."],
  ["T_STRELCI", "Tisíc a pěší se rozvinou: stracence tisíce z sebe udělají dva šiky střelců před křídly, valný hauf jde do linie mezi ně, pěší po obou stranách a děla do mezer mezi šiky."],
  ["T_SJ", "Koněberci střílejí z kuší na švýcarskou jízdu – z odstupu, blíž než na sedmdesát metrů ji k sobě nepustí."],
  ["T_SP", "Krajní koněberci jízdu objeli a střílejí i na pěší."],
  ["T_STOP", "Pod střelbou se pěší Švýcaři zastaví a „zavrú … v své šiky“."],
  ["T_C0", "Švýcarská jízda vyráží na koněberce; ti couvnou nebo uhnou a střílejí dál – jízda se tak vzdaluje od svých pěších."],
  ["T_H0", "Jízda stane před posilci. Honci z chumlu udeří do jejího boku."],
  ["T_P0", "Bok jízdy je rozvrácený a posilci udeří čelem: „A vy třete jedno vždy před se na jízdné, když jste již nad nimi silní.“"],
  ["T_BR", "„Uzříte, že je od pěších odtržete a bohdá ztepete i polámete.“ Jízda se rozpadne a jednotliví jízdní prchají do všech stran."],
  ["T_HON", "Honci a koněberci je honí, aby se znovu nesešli, pak zůstanou daleko stranou; posilci stojí. Pěší Švýcaři stojí, „takéť žádného neztepú“."],
  ["T_ODKRYTI", "Střelci se „před se tiskli“ šikmo do stran – „a pěší tak budú odkryti“."],
  ["T5", "„A potom s pěšími naložíte, jakž sami chcete, svezúce děla na ně.“"],
];
// platí poslední krok, jehož čas už nastal
const popisKroku = (plan, t) => {
  let p = POPISY[0];
  for (const q of POPISY) if (q[0] !== "zacatek" && t >= plan[q[0]] && (p[0] === "zacatek" || plan[q[0]] >= plan[p[0]])) p = q;
  return p[1];
};

const jezdcuTelesa = (st, jm) => st.telesa.filter((T) => T.jm === jm).reduce((a, T) => a + T.jednotky.length, 0);

export const TAZENI = {
  pocet: "tazeni",
  aliasy: ["svycari"],                                  // dřívější scéna Švýcaři v šicích
  nazev: "Velké vojsko proti Švýcarům",
  titulek: "„Když vojsko veliké táhne“ a Švýcaři „v své šiky“ – jízdné od pěších odtrhnout, děla svézt na šiky",
  citat: "Když vojsko veliké táhne, pust dvě stě koní napřed; a ti ať koněberky z sebe vyšlí a stráže drží a hlédají. Item pusť za nimi puoltřetiho sta koní v honcích. It. pusť za nimi pět set v posilcích. It. za těmi tisíc. … A zavrú-liť se Švajcari nebo Němci kteří kolivěk pěšky v své šiky, nechť tak stojí, takéť žádného neztepú, stojíc v jednom mistě. A vy třete jedno vždy před se na jízdné, když jste již nad nimi silní, a uzříte, že je od pěších odtržete a bohdá ztepete i polámete; a potom s pěšími naložíte, jakž sami chcete, svezúce děla na ně.",
  poznamky: [
    "Kolik koněberců dvě stě „z sebe vyšlí“, Vlček neuvádí – na pochodu jede 12 nejpřednějších ve dvojicích 150–230 m napřed (odhad); k boji jsou koněberci celých dvě stě, všichni jízdní střelci s kuší (Martin 2026-12-17). Dvě stě jedou hodně rozptýleně, 250 v honcích méně a k útoku se sevřou do chumlu, posilci a tisíc v šicích pro 500 a 1000 (šik pro 500 má podle Vlčka 510 koní). Mezery mezi haufy 30 m (odhad).",
    "Pěší jsou Martinovo zadání: 16 šiků po 500 (výklad 3a jako ve scéně Pěší 500) a 40 děl mezi nimi ve dvou kolonách; Švýcaři 2500, 5000 a 2500 pěších ve třech čtvercích a 600 jízdných v šiku pro 600.",
    "Stracence šiků pro 500 a 1000 jsou střelci; k boji jsou ze stracenců tisíce „dva šiky střelcuov na koních, ty kteříš mají býti v stracencích u jízdných, aby jimi pěší zakryl“ (Vlček u pěších mezi jízdnými, Martin 2026-12-16), valný hauf stojí mezi křídly pěších a posilci jdou se svými střelci na jízdné. Šiky střelců mají dvě řady (odhad) a po rozprášení jízdných se „před se tiskli“ šikmo do stran, aby děla měla volno – vystřelit nemají na koho, Švýcaři jsou daleko.",
    "Odhad: koněberci Švýcary najdou na 300 m a střílejí z 50–150 m, k jízdě blíž než na 70 m nejedou; pěší se rozvinou šikmo pod 30° do linie se 2–3 děly v každé mezeře; děla jedou na 130 m před předvoj. Ztráty jsou střídmé: pár jízdných a pěších od šipek, pár jízdných na boku a na čele, kde udeří honci a posilci, dva Češi; z děl padá jen někdo z kraje předvoje.",
    "Co dělat, když „vás dočekají v zákopách“, scéna neukazuje.",
  ],
  postav: postavTazeni,
  pohyb: (st) => new PohybTazeni(st),
  // celek: zleva zpoza naší linie ze strany diváka – vpředu linie, před ní boj jízdy, vzadu švýcarské čtverce
  kameraCelku: (st) => ({ cil: [st.plan.XL + 380, 0, 40], kde: [st.plan.XL - 250, 650, -900] }),
  vypis: (st, fmt) => {
    const pesich = st.telesa.filter((T) => T.pesi).reduce((a, T) => a + T.kusy.length, 0);
    const sv = st.ctverce.map((T) => `${T.jm} ${fmt(T.kusy.length)}`).join(", ");
    const strelcu = (p) => st.telesa.filter((T) => T.strelci && T.hauf === p).reduce((a, T) => a + T.jednotky.length, 0);
    return [
      `<b>Jízda:</b> ${fmt(jezdcuTelesa(st, "dvě stě") + jezdcuTelesa(st, "koněberci"))} koněberců napřed (jízdní střelci s kuší), ${fmt(jezdcuTelesa(st, "honci"))} v honcích, šik pro 500 v posilcích (hauf ${fmt(jezdcuTelesa(st, "posilci"))}), šik pro 1000 (hauf ${fmt(jezdcuTelesa(st, "tisíc"))})`,
      `<b>Střelci ve stracencích:</b> ${fmt(strelcu(500))} posilců jdou s posilci na jízdné, ${fmt(strelcu(1000))} tisíce – k boji dva šiky před křídly pěších`,
      `<b>Pěší:</b> ${fmt(st.telesa.filter((T) => T.pesi).length)} šiků po 500 (${fmt(pesich)}) ve dvou kolonách za stracenci tisíce, ${fmt(st.dela.length)} děl mezi šiky`,
      `<b>Švýcaři:</b> ${sv} pěších, ${fmt(jezdcuTelesa(st, "jízdní") + jezdcuTelesa(st, "jízdní ztepení"))} jízdných v šiku pro 600`,
    ];
  },
  popisky: (st, fmt, tr = CESKY) => {
    const prvni = (jm) => st.telesa.find((T) => T.jm === jm)?.kusy.find((k) => /^jezdec_|^pechota_/.test(k.typ));
    return [
      { html: `<b>${fmt(200)}</b> · ${tr("koněberci")}`, x: 0, z: 0, kus: prvni("dvě stě") },
      { html: `<b>${fmt(250)}</b> · ${tr("v honcích")}`, x: 0, z: 0, kus: prvni("honci") },
      { html: `<b>${fmt(500)}</b> · ${tr("v posilcích")}`, x: 0, z: 0, kus: prvni("posilci") },
      { html: `<b>${fmt(1000)}</b> · ${tr("valný hauf")}`, x: 0, z: 0, kus: prvni("tisíc") },
      { html: tr("<b>pěší</b> vlevo"), x: 0, z: 0, kus: prvni("šik 1") },
      { html: tr("<b>pěší</b> vpravo"), x: 0, z: 0, kus: prvni(`šik ${NA_KRIDLO + 1}`) },
      { html: tr("<b>střelci</b> na koních"), x: 0, z: 0, kus: st.useky[0].kusy[0] },
      ...st.ctverce.map((T) => ({ html: tr("<b>Švýcaři</b> – {0}", tr(T.jm)), x: 0, z: 0, kus: T.kusy[0] })),
      { html: tr("<b>jízdní</b> Švýcarů"), x: 0, z: 0, kus: prvni("jízdní") },
    ];
  },
};
