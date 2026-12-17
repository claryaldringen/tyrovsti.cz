// „Když vojsko veliké táhne“ a „A zavrú-liť se Švajcari nebo Němci … v své šiky“ – jedna scéna (Martin 2026-12-16,
// nahradila dvě dřívější: Táhne-li velké vojsko a Švýcaři v šicích; staré adresy ?scena=svycari vedou sem).
// Martin: „Dáme 200 jezdců, 250 jezdců, 500 a 1000 jezdců, přičemž těch 200 bude rozptýlených hodně (mají najít
// nepřítele), 250 bude rozptýlených méně a těch 500 a 1000 bude ve formaci, jak to popisuje Vlček. Švýcarská jízda ať
// čítá 600 koní v šiku jak píše Vlček. Pěších Švýcarů ať je 2500 v předvoji, 5000 v hlavním voji a 2500 v zadním voji.
// Čechů dej 8K ve formacích po 500 a mezi formace umísti 40 děl.“ Doplnil: Češi jsou pěší (16 šiků 3a jako Pěší 500)
// a děla jedou v koloně mezi šiky; před Švýcary se rozvinou do linie a děla zajedou do mezer. Švýcaři táhnou proti nám
// ve třech čtvercích za sebou, a jakmile je najdou rozptýlení jezdci, zastaví se a sevřou. Zákopy scéna neukazuje.
// Dvoutisícový hauf Martin nechce.
// Martin 2026-12-17: „Prosím tě, u těch švýcarů, jejich jízda ať je vepředu. Narazí na naší jízdu. Naši ustoupí
// k nejbližšímu zadnímu voji, pak ještě jednou, dokud naši švýcarskou jízdu nepřečíslí a pak nerozpráší. A ta česká
// pěchota ať nejde za hlavním haufem, ale za stracenci – vedle valního haufu.“ Výklad: jízda (šik pro 600) táhne před
// předvojem; dvě stě ustoupí k 250, pak spolu (450 < 600) k 500 – teprve 950 jsou „nad nimi silní“; tisíc se jízdního
// boje neúčastní. Pěší jdou ve dvou kolonách za levými a pravými stracenci tisíce, v linii stojí valný hauf mezi
// křídly pěších a stracence tisíce z sebe udělají dva šiky střelců, každý před svým křídlem.
//
// Průběh: 1. pochod obou vojsk proti sobě, švýcarská jízda před předvojem; 2. koněberci dvou set Švýcary najdou –
// pěší Švýcaři se zastaví a „zavrú … v své šiky“, naše tisíc a pěší se zastaví a rozvinou (střelci před křídla,
// valný hauf a pěší do linie, děla do mezer), přední voje (200, 250, 500) jdou krokem dál a švýcarská jízda proti nim;
// 3. jízdní narazí na dvě stě, ta ustoupí po stranách k 250; jízdní dotírají, 450 ustoupí po stranách k posilcům;
// 4. 950 našich „třou“ na 600 jízdných čelem, jízdní jsou ztepeni, obrátí se, rozprchnou a prchají stranou, pryč
// od svých pěších; dvě stě a honci odjedou na křídla; 5. střelci se „před se tiskli“ šikmo do stran, děla se svezou
// na předvoj, koně se vypřáhnou a odejdou mezerami dozadu, děla se otočí a střílejí. Čistý JS – pohyb je funkce času
// (každá rychlost přehrávání dopadne stejně), ověřuje ho test v Node.
//
// Souřadnice jako jinde: Češi táhnou k +x, divák stojí na straně −z. Kus nese x, z, rot (postavení na začátku);
// tělesa (oddíly, šiky, čtverce) se posouvají vcelku po své trase, děla jedou po dráze se zaoblenými rohy (koně před
// houfnicí jako ve Vozech k boji).

import { rng, nahodnaSrst, PALETA_NOHAVICE } from "../vlckuv-heerzug/vojsko.js";
import { sikPro, postavSik, vyrobce, MEZERA_HAUFU, HONCI, ROZ_ZAST, ROZ_RAD } from "./rad.js";
import { jizda, nepratelsky, KABAT_NEPRITELE } from "./jizda.js";
import { postavSikPesich } from "./hrot.js";
import { Utok } from "./utok.js";
import { CESKY } from "./texty.js";

// --- rychlosti a časy (odhad) ----------------------------------------------------------------------------
const V = 1.1;                         // m/s – pochod obou vojsk krokem
const V_PESI = 1.4;                    // m/s – pěší, valný hauf a děla k linii (rychlým krokem)
const V_KLUS = 4;                      // m/s – švýcarská jízda vyrazí na dvě stě; střelci se odsunou
const V_DOTIRA = 3.5;                  // m/s – švýcarská jízda dotírá na ustupující (v šiku pomaleji než oni)
const V_USTUP = 7;                     // m/s – naši ustupují k zadnímu voji (rozptýleně, tryskem)
const V_CVAL = 5;                      // m/s – koněberci zpátky ke dvěma stům, naši po rozprášení na křídla
const V_TRYSK = 6;                     // m/s – 950 našich „třou“ na jízdné
const V_ROZPRASENI = 5, V_UTEK = 7;    // m/s – švýcarská jízda se obrátí a rozprchne, pak prchá stranou
const V_DELA = 3;                      // m/s – děla se svážejí na čtverce
const V_KONE = 1.1;                    // m/s – vypřažení koně odcházejí za děla
export const DOHLED = 300;             // m – na tolik rozptýlení Švýcary najdou
const T_POCHOD = 60;                   // s – kdy je najdou
const T_REAKCE = 3, T_ZAVRIT = 20;     // s – Švýcaři se zastaví, sevřou se
const T_KONE = 2;                      // s – po nalezení: koněberci zpátky ke dvěma stům
const T_PRED_STRELCI = 5;              // s – po nalezení: stracence tisíce vyjedou udělat šiky střelců
const T_ZA_STRELCI = 10;               // s – pak valný hauf a pěší k linii (až střelci odjedou)
// oddíl v řadách po 1,7 m jede nejvýš 35° od čela – víc nakřivo by se koně sousedů dotýkali
const SIKMO = (35 * Math.PI) / 180, COT35 = 1 / Math.tan(SIKMO);

// --- česká jízda -------------------------------------------------------------------------------------------
const KONEBERCU = 12;                  // z dvou set (jako dřív v Táhne-li velké vojsko)
const DVOJICE = [[200, -120], [222, -40], [230, 40], [212, 120], [150, -180], [150, 180]];   // m před dvěma sty, z
const NAPRED = { a: 50, b: 160, mx: 9, mz: 9, otoc: 0.25 };        // dvě stě hodně rozptýlených (plocha odhad)
const V_HONCICH = { ...HONCI, a: 45, b: 105, mx: 5, mz: 5 };       // 250 rozptýlených méně (jako dřív)
const Z_KONE = 60;                     // m – koněberci se vrátí před dvě stě nejméně tak daleko od osy (mimo jízdné)
const PRED_200 = 8;                    // m – koněberci před čelem dvou set
const KONTAKT = 5.5;                   // m – čelo jízdných od našich, když na ně narazí
const G_UTOK = 100;                    // m – na tolik se jízdní krokem přiblíží ke dvěma stům, pak vyrazí klusem
const PAUZA = 3;                       // s – srážka: jízdní na okamžik stojí, naši se obrátí
const G_STOJI = 40;                    // m – před posilci se jízdní zastaví (našich je už 950)
const BOK = 12;                        // m – ustupující od boku voje, ke kterému ustoupí
const ZPET_200 = 25, ZPET_250 = 15;    // m – ustupující napřed kus dozadu a stranou (aby nevjeli do zadního voje)
const NA_KRIDLE = 15;                  // m – naši po rozprášení nejméně tak daleko od drah děl a odsunutých střelců
// k boji: valný hauf mezi křídly pěších, střelci ze stracenců tisíce ve dvou šicích, každý před svým křídlem
const PRED_LINII = 11;                 // m – přední řada střelců před čelem pěších (v Pěší mezi jízdou 9,5 m u dvou řad)
const RAD_STRELCU = 2;                 // řad v šiku střelců – 350 střelců tisíce zakryjí ve dvou řadách skoro 3/4 křídel
const MEZI_SKUPINAMI = 2.5;            // m – mezi krajními jezdci sousedních skupin řad
const V_STRELCI = 5;                   // m/s – střelci před pěší

// --- Švýcaři ---------------------------------------------------------------------------------------------
const CTVERCE = [["předvoj", 2500], ["hlavní voj", 5000], ["zadní voj", 2500]];
const SV_POCHOD = [1.6, 1.4], SV_SEVRENE = [1.1, 1.0];   // m – mezi řadami, mezi zástupy
const SV_MEZERA = 40;                  // m – čtverce za sebou na pochodu
const SV_PESI = ["pechota_halapartnik_M_sudlice", "pechota_halapartnik_N_halapartna", "pechota_kusinik_ostep", "pechota_halapartnik_M"];
const SV_PRED = 60;                    // m – jízda v šiku pro 600 táhne tolik před předvojem
const SV_ROZ = 2.2;                    // jízdní se rozprchnou: rozestupy v řadách tolikrát větší (pak prchají stranou)
const R_OBRAT = 35, R_UTEK = 600;      // m – obrátí se a rozprchnou, pak prchají stranou (k divákovi)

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
  const teleso = (jm, ks, js, x = {}) => { const T = { jm, kusy: ks, jednotky: js, ...x }; telesa.push(T); kusy.push(...ks); jednotky.push(...js); return T; };
  const kus = (typ, x, z, rot = 0, s = 1, faze0 = 0, barvy = null) => ({ typ, x, y: 0, z, rot, s, faze0, barvy, px: x, py: 0, pz: z, prot: rot, ujeto: 0 });
  const ks = (js) => js.flatMap((u) => [u.kusy.jezdec, u.kusy.kun]);
  const STRANY = [-1, 1], JM_STRANY = { [-1]: "vlevo", 1: "vpravo" };
  const stranaJ = (u) => (u.kusy.kun.z < 0 ? -1 : 1);
  const naStrane = (pole, s) => pole.filter((T) => T.strana === s);
  // obdélník tělesa v koncovém bodě jeho trasy (nebo na začátku)
  const ram = (T, p = T.trasa ? T.trasa.posledni.p : [0, 0]) => { const o = rozsah(T.kusy); return { x0: o.x0 + p[0], x1: o.x1 + p[0], z0: o.z0 + p[1], z1: o.z1 + p[1] }; };

  // --- česká jízda: dvě stě (z nich koněberci), 250, šik pro 500, šik pro 1000 – za sebou po 30 m -------------
  const j200 = jizda(jezdci, rng(seed + 200));
  j200.volne({ pocet: 200, x: 0, z: 0, skupina: "napred", ...NAPRED });
  const kone = j200.jednotky.slice().sort((a, b) => b.kusy.jezdec.x - a.kusy.jezdec.x).slice(0, KONEBERCU);
  const zbyla200 = j200.jednotky.filter((u) => !kone.includes(u));
  posunKusy(ks(zbyla200), -rozsah(ks(zbyla200)).x0, 0);
  // „a ti ať koněberky z sebe vyšlí“ – nejpřednější jezdci dvou set ve dvojicích daleko napřed
  kone.forEach((u, i) => {
    const [dx, z] = DVOJICE[Math.floor(i / 2)];
    for (const k of [u.kusy.jezdec, u.kusy.kun]) { k.x = k.px = dx - (i % 2) * 2.5; k.z = k.pz = z + (i % 2) * 3; }
    u.role = "koneberec";
  });
  for (const u of j200.jednotky) u.hauf = 200;
  let zadek = rozsah(ks(zbyla200)).x1;
  // koněberci po dvojicích (každá se vrací zvlášť), dvě stě a 250 po polovinách – každá ustupuje na svou stranu
  const T_kone = [];
  for (let i = 0; i < kone.length; i += 2) { const js = kone.slice(i, i + 2); T_kone.push(teleso("koněberci", ks(js), js, { strana: stranaJ(js[0]) })); }
  const pulky = (jm, js) => STRANY.map((s) => { const q = js.filter((u) => stranaJ(u) === s); return teleso(jm, ks(q), q, { strana: s }); });
  const T_200 = pulky("dvě stě", zbyla200);
  const j250 = jizda(jezdci, rng(seed + 250));
  j250.volne({ pocet: 250, x: 0, z: 0, skupina: "honci", ...V_HONCICH });
  posunKusy(j250.kusy, zadek - MEZERA_HAUFU - rozsah(j250.kusy).x0, 0);
  for (const u of j250.jednotky) u.hauf = 250;
  zadek = rozsah(j250.kusy).x1;
  const T_250 = pulky("honci", j250.jednotky);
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
  for (const st of [s500, s1000]) for (const u of st.jednotky) {
    if (u.oddil === "voj" || u.role === "vudce") continue;
    vyrobceStrelcu.jezdec("strelec", u.oddil, u.rada, 0, 0);
    const n = vyrobceStrelcu.jednotky[vyrobceStrelcu.jednotky.length - 1];
    for (const kl of ["jezdec", "kun"]) { const k = n.kusy[kl]; Object.assign(u.kusy[kl], { typ: k.typ, barvy: k.barvy, s: k.s, faze0: k.faze0 }); }
    u.oteze = n.oteze; u.role = "strelec";
  }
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

  // --- kdy je rozptýlení najdou: Švýcary posunout, aby to bylo v čase T_POCHOD -----------------------------
  const svycari = [...ctverce.flatMap((T) => T.kusy), ...sj.kusy];
  const hledaci = [...T_kone, ...T_200].flatMap((T) => T.kusy);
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
  const T_NAJ = najdou(), T_STOP = T_NAJ + T_REAKCE, xNaj = V * T_NAJ;
  // jízdní ztepení na čele (vybraní předem – nestihnou utéct) a ostatní, kteří prchnou. Ve voji každý třetí zástup
  // první tři řady (řady 7, 9, 11 mají zástupy nad sebou), ve stracencích (5, 6 – zástupy přes sebe) jen první řada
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
  const f1000 = prvniRada(T_1000), vudciPred = rozsah(T_1000.kusy).x0 - f1000;
  XL = Math.max(XL, f1000 + xNaj);

  // --- přední voje jdou dál krokem, dokud jízdní nedojdou na G_UTOK; posilci musí být do té doby tak daleko, aby za
  // nimi byla linie (valný hauf s vůdci 10 m za jejich zadkem) ------------------------------------------------------
  const pas = Math.max(...sj.kusy.map((k) => Math.abs(k.z))) + 3;   // pás, kudy jedou jízdní
  const vPasu = (Ts) => Ts.flatMap((T) => T.kusy).filter((k) => Math.abs(k.z) < pas);
  const celo200 = Math.max(...vPasu(T_200).map((k) => k.x)), celo250 = Math.max(...vPasu(T_250).map((k) => k.x));
  const sjCelo = rozsah(sj.kusy).x1, voj500 = [T_500, ...T_500s], o500 = rozsah(voj500.flatMap((T) => T.kusy));
  const mezeraNaj = sjCelo - celo200 - 2 * xNaj;               // jízdní – dvě stě při nalezení
  let T_V = T_NAJ + (mezeraNaj - G_UTOK) / (2 * V), vSv = V;
  const T_V_misto = (XL + vudciPred + 10 - o500.x1) / V;
  if (T_V < T_V_misto) { T_V = T_V_misto; vSv = (mezeraNaj - G_UTOK) / (T_V - T_NAJ) - V; }
  if (vSv < 0.3) throw new Error("tazeni: švýcarská jízda by musela stát");
  const predni = [...T_200, ...T_250, ...voj500];
  for (const T of predni) T.trasa = new Trasa(0).jed([V * T_V, 0], V, 0);
  // koněberci stojí (našli je), pak cválem zpátky před čelo dvou set (ta jdou dál krokem), mimo pás jízdných
  const T1 = T_NAJ + T_KONE;
  for (const T of T_kone) {
    const u = T.jednotky[0].kusy.kun, zCil = Math.sign(u.z) * Math.max(Math.abs(u.z), Z_KONE);
    let tA = T1;
    for (let it = 0; it < 60; it++) tA = T1 + Math.hypot(V * tA + PRED_200 - u.x - xNaj, zCil - u.z) / V_CVAL;
    if (tA > T_V - 5) throw new Error("tazeni: koněberci se nestihnou vrátit");
    T.trasa = new Trasa(0).jed([xNaj, 0], V, 0).stuj(T1, 0).jed([V * tA + PRED_200 - u.x, zCil - u.z], V_CVAL).jed([V * T_V + PRED_200 - u.x, zCil - u.z], V, 0);
  }
  // jízdní: krokem do T_V, klusem na dvě stě (srážka), dotírají na ustupující, před posilci se zastaví
  const trJ = new Trasa(Math.PI).jed([-xNaj, 0], V, Math.PI).jed([-xNaj - vSv * (T_V - T_NAJ), 0], vSv, Math.PI);
  trJ.jed([celo200 + V * T_V + KONTAKT - sjCelo, 0], V_KLUS, Math.PI);
  const T_D1 = trJ.konec;
  // ústup: napřed kus dozadu a stranou z pásu jízdných (za bok zadního voje), pak rovně dozadu, čela k sobě
  const ustup = (T, t0, dz, zpet, dx) => {
    const p = T.trasa.stuj(t0, 0).posledni.p;
    T.trasa.jed([p[0] - zpet, p[1] + dz], V_USTUP).jed([p[0] + dx, p[1] + dz], V_USTUP, 0);
  };
  const zMez = (Ts) => { const q = rozsah(Ts.flatMap((T) => T.kusy)); return q; };
  const T_U1 = T_D1 + 0.5, dx1 = rozsah(j250.kusy).x0 - rozsah(ks(zbyla200)).x0;
  for (const s of STRANY) {
    const q = zMez(naStrane(T_200, s)), h = rozsah(j250.kusy);
    const dz = s < 0 ? h.z0 - BOK - q.z1 : h.z1 + BOK - q.z0;
    for (const T of [...naStrane(T_200, s), ...naStrane(T_kone, s)]) ustup(T, T_U1, dz, ZPET_200, dx1);
  }
  const T_A1 = Math.max(...[...T_200, ...T_kone].map((T) => T.trasa.konec));
  trJ.stuj(T_D1 + PAUZA, Math.PI).jed([celo250 + V * T_V + KONTAKT - sjCelo, 0], V_DOTIRA, Math.PI);
  const T_D2 = trJ.konec;
  if (T_A1 >= T_D2) throw new Error("tazeni: dvě stě nedojdou k honcům dřív než jízdní");
  const T_U2 = T_D2 + 0.5, dx2 = o500.x0 - rozsah(j250.kusy).x0;
  for (const s of STRANY) {
    const q = zMez(naStrane(T_250, s));
    const dz = s < 0 ? o500.z0 - BOK - q.z1 : o500.z1 + BOK - q.z0;
    for (const T of [...naStrane(T_250, s), ...naStrane(T_200, s), ...naStrane(T_kone, s)]) ustup(T, T_U2, dz, ZPET_250, dx2);
  }
  const T_A2 = Math.max(...[...T_250, ...T_200, ...T_kone].map((T) => T.trasa.konec));
  trJ.stuj(T_D2 + PAUZA, Math.PI).jed([o500.x0 + V * T_V + G_STOJI - sjCelo, 0], V_DOTIRA, Math.PI);
  const T_D3 = trJ.konec;
  if (T_A2 >= T_D3) throw new Error("tazeni: 450 nedojdou k posilcům dřív než jízdní");
  // „A vy třete jedno vždy před se na jízdné, když jste již nad nimi silní“ – 950 našich čelem na jízdné
  const T_TRENI = Math.max(T_D3, T_A2) + 1, vpred = G_STOJI - KONTAKT;
  const jizda950 = [...voj500, ...T_250, ...T_200, ...T_kone];
  for (const T of jizda950) { const p = T.trasa.stuj(T_TRENI, 0).posledni.p; T.trasa.jed([p[0] + vpred, p[1]], V_TRYSK, 0); }
  const T_K = T_TRENI + vpred / V_TRYSK, T_UTEK = T_K + 0.3;
  // jízdní ztepeni: kdo nepadl, obrátí se, rozprchne (rozestupy v řadách se zvětší) a prchá stranou pryč od svých
  T_jizdni.trasa = kopieTrasy(trJ); T_jizdniPadli.trasa = kopieTrasy(trJ);
  {
    const p = trJ.posledni.p, zs = T_jizdni.kusy.map((k) => k.z);
    T_jizdni.trasa.stuj(T_UTEK, Math.PI).jed([p[0] + R_OBRAT, p[1]], V_ROZPRASENI).jed([p[0] + R_OBRAT, p[1] - R_UTEK], V_UTEK);
    T_jizdni.roz = { t0: T_UTEK + 1.5, t1: T_UTEK + R_OBRAT / V_ROZPRASENI, cz: (Math.min(...zs) + Math.max(...zs)) / 2, s: SV_ROZ };
  }
  const polohaKusu = (T, k, t) => { const [dx, dz, th] = T.trasa.stav(t); return [k.x + dx, k.z + dz, th + k.rot - (k.zakladRot || 0)]; };
  // pády (mechanika z utok.js): kůň se vzepne a padne na bok, jezdec vedle něj na záda. Švýcaři na čele (sousedé
  // mezitím prchají), z posilců krajní střelci první řady – padají ven, kde nikdo nestojí
  const padli = [];
  const padni = (T, u, ts, strana) => {
    const kun = u.kusy.kun, [x, z, rot] = polohaKusu(T, kun, ts);
    padli.push({ kun, jezdec: u.kusy.jezdec, pad: { ts, x, z, rot, rana: null, strana, otoc: (r() - 0.5) * 0.5, dx: 1.1 + 0.6 * r(), dz: 2.5 + 0.4 * r() } });
    kun.padTs = u.kusy.jezdec.padTs = ts;               // od té chvíle ho nevede těleso
  };
  // první řada padá hned, řady za ní (ve voji) až je sousední zástupy minou – ležícího by jinak přejeli
  for (const u of padliSv) padni(T_jizdniPadli, u, u.rada === 0 ? T_K + 0.4 + 1.2 * r() : T_K + 2.5 + 1.5 * r(), 1);
  for (const T of T_500s) {
    const prvni = T.jednotky.filter((u) => u.rada === 0), u = prvni.reduce((a, b) => (Math.abs(b.kusy.kun.z) > Math.abs(a.kusy.kun.z) ? b : a));
    padni(T, u, T_K + 1.5 * r(), T.strana);
  }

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
  // dvě stě, honci a koněberci po rozprášení napříč na křídla – ven z drah děl i odsunutých střelců (stojí čelem
  // k nepříteli); posilci zůstanou na ose mezi drahami děl
  const T_KRIDLA0 = T_UTEK + 4;
  const zaKrajem = {};
  for (const s of STRANY) {
    const Ts = [...naStrane(T_200, s), ...naStrane(T_250, s), ...naStrane(T_kone, s)], ramy = Ts.map((T) => ram(T));
    const volno = (dz) => ramy.every((q0) => {
      const q = { ...q0, z0: q0.z0 + dz, z1: q0.z1 + dz };
      return odsun[s].pruchod.every((p) => odRamu(q, p) >= NA_KRIDLE) && bodyDel.every(([x, z]) => Math.hypot(Math.max(q.x1 - x, 0, x - q.x0), Math.max(q.z0 - z, 0, z - q.z1)) >= NA_KRIDLE);
    });
    let dz = 0;
    while (!volno(s * dz)) dz += 5;
    for (const T of Ts) { const p = T.trasa.stuj(T_KRIDLA0, 0).posledni.p; T.trasa.jed([p[0], p[1] + s * dz], V_CVAL, 0); }
    zaKrajem[s] = dz;
  }
  const T_KRIDLA = Math.max(...[...T_200, ...T_250, ...T_kone].map((T) => T.trasa.konec));
  const T_ODKRYTI = Math.max(T_K + 10, T4 + 3, T_KRIDLA + 2);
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
  const vystrely = [], pesiPadli = [];
  const okrajPredvoje = ctverce[0].kusy.filter((k) => k.okraj).map((k) => ({ k, x: k.x - V * T_STOP + k.zav[0], z: k.z + k.zav[1] }));
  const zasazeni = new Set();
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

  const plan = { T_NAJ, T_STOP, T_STRELCI, T_RES, T_V, T_D1, T_U1, T_A1, T_D2, T_U2, T_A2, T_D3, T_TRENI, T_K, T_UTEK, T_KRIDLA,
    T_STIT, T_LINIE, T_VH, T4, T_ODKRYTI, T_ODKRYTO, T5, T_O, T_F, konec, XS, XL, xS, XF, XC, KRAJ_LINIE, tOtoc, tBok, tZpet, tDelo,
    pulka, odsun: { vlevo: odsun[-1].dx, vpravo: odsun[1].dx }, naKridla: { vlevo: zaKrajem[-1], vpravo: zaKrajem[1] }, vSv,
    // čelo jízdných při srážce s dvěma sty, s honci, když se zastaví před posilci (pro pohledy a test)
    X_D1: celo200 + V * T_V + KONTAKT, X_D2: celo250 + V * T_V + KONTAKT, X_D3: o500.x0 + V * T_V + G_STOJI };
  const st = { kusy, jednotky, telesa, dela, poradi, padli, pesiPadli, vystrely, plan, prvky, ctverce, useky,
    koneberci: T_kone, dveste: T_200, honci: T_250, posilci: voj500, tisic: T_1000, jizdni: T_jizdni };
  // obrys: Češi na začátku i v koncových postaveních (křídla jízdy, odsunutí střelci), děla v postavení, Švýcaři
  // (bez prchající jízdy)
  const o = rozsah(kusy.filter((k) => !k.nep));
  let zA = o.z0, zB = o.z1;
  for (const T of [...T_200, ...T_250, ...T_kone, ...useky]) { const q = ram(T); zA = Math.min(zA, q.z0); zB = Math.max(zB, q.z1); }
  st.obrys = { x0: Math.max(o.x0, XS + 330) + 20, x1: o.x1 - 20, z0: zA - 20, z1: zB + 20 };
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
    this.tZpomalit = st.plan.T_V;                        // jízdní vyrazí na dvě stě – přehrávání zpátky na 1×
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
      } else if (T.roz) {                                // jízdní se rozprchnou: rozestupy v řadách se zvětší
        const e = 1 + (T.roz.s - 1) * plynule((t - T.roz.t0) / (T.roz.t1 - T.roz.t0));
        for (const k of T.kusy) if (!(t >= k.padTs)) this.posun(k, k.x + dx, k.z + dz + (e - 1) * (k.z - T.roz.cz), th + k.rot - (k.zakladRot || 0));
      } else for (const k of T.kusy) if (!(t >= k.padTs)) this.posun(k, k.x + dx, k.z + dz, th + k.rot - (k.zakladRot || 0));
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
      const v = V_[this.dalsi++], y = this.vyska ? this.vyska(v.bod[0], v.bod[2]) : 0;
      this.vystrely.push({ zdroj: v.zdroj, bod: [v.bod[0], v.bod[1] + y, v.bod[2]], smer: v.smer });
    }
    if (this.vystrely.length > 500) this.vystrely.splice(0, this.vystrely.length - 500);   // stránka je čte (test ne)
    this.popis = popisKroku(this.st.plan, t);
  }
}

// popis kroku (na stránce se neukazuje, překlad v texty-en.js): od kdy (čas z plánu) a co se děje
export const POPISY = [
  ["zacatek", "Velké vojsko táhne: dvě stě napřed s koněberci, za nimi 250 v honcích, 500 v posilcích, tisíc a za jeho stracenci dvě kolony pěších, celkem 16 šiků se 40 děly. Proti nim táhnou Švýcaři ve třech šicích, před nimi jejich jízda."],
  ["T_NAJ", "Koněberci Švýcary našli – pěší Švýcaři se zastaví a „zavrú … v své šiky“, jejich jízda táhne dál proti nám."],
  ["T_STRELCI", "Tisíc a pěší se rozvinou: stracence tisíce z sebe udělají dva šiky střelců před křídly, valný hauf jde do linie mezi ně, pěší po obou stranách a děla do mezer mezi šiky. Přední voje jdou krokem dál."],
  ["T_V", "Švýcarská jízda vyrazí na dvě stě."],
  ["T_D1", "Jízda na dvě stě narazí – ti ustoupí po stranách k honcům (250), jízdní dotírají."],
  ["T_D2", "Jízdní dotírají dál – 450 je pořád méně než 600, ustoupí k posilcům (500)."],
  ["T_TRENI", "„A vy třete jedno vždy před se na jízdné, když jste již nad nimi silní“ – 950 našich na 600 jízdných; pěší Švýcaři stojí, „takéť žádného neztepú“."],
  ["T_K", "„Uzříte, že je od pěších odtržete a bohdá ztepete i polámete.“ Jízdní se rozprchnou a prchají stranou, dvě stě a honci odjedou na křídla."],
  ["T_ODKRYTI", "Střelci se „před se tiskli“ šikmo do stran – „a pěší tak budú odkryti“."],
  ["T5", "„A potom s pěšími naložíte, jakž sami chcete, svezúce děla na ně.“"],
];
const popisKroku = (plan, t) => POPISY.filter(([k]) => k === "zacatek" || t >= plan[k]).pop()[1];

const jezdcuTelesa = (st, jm) => st.telesa.filter((T) => T.jm === jm).reduce((a, T) => a + T.jednotky.length, 0);

export const TAZENI = {
  pocet: "tazeni",
  aliasy: ["svycari"],                                  // dřívější scéna Švýcaři v šicích
  nazev: "Velké vojsko proti Švýcarům",
  titulek: "„Když vojsko veliké táhne“ a Švýcaři „v své šiky“ – jízdné od pěších odtrhnout, děla svézt na šiky",
  citat: "Když vojsko veliké táhne, pust dvě stě koní napřed; a ti ať koněberky z sebe vyšlí a stráže drží a hlédají. Item pusť za nimi puoltřetiho sta koní v honcích. It. pusť za nimi pět set v posilcích. It. za těmi tisíc. … A zavrú-liť se Švajcari nebo Němci kteří kolivěk pěšky v své šiky, nechť tak stojí, takéť žádného neztepú, stojíc v jednom mistě. A vy třete jedno vždy před se na jízdné, když jste již nad nimi silní, a uzříte, že je od pěších odtržete a bohdá ztepete i polámete; a potom s pěšími naložíte, jakž sami chcete, svezúce děla na ně.",
  poznamky: [
    "Kolik koněberců dvě stě „z sebe vyšlí“, Vlček neuvádí – 12 nejpřednějších jezdců ve dvojicích 150–230 m napřed (odhad). Dvě stě jedou hodně rozptýleně, 250 v honcích méně, posilci a tisíc v šicích pro 500 a 1000 (šik pro 500 má podle Vlčka 510 koní). Mezery mezi haufy 30 m (odhad).",
    "Pěší jsou Martinovo zadání: 16 šiků po 500 (výklad 3a jako ve scéně Pěší 500) a 40 děl mezi nimi ve dvou kolonách; Švýcaři 2500, 5000 a 2500 pěších ve třech čtvercích a 600 jízdných v šiku pro 600.",
    "Stracence šiků pro 500 a 1000 jsou střelci; k boji jsou ze stracenců tisíce „dva šiky střelcuov na koních, ty kteříš mají býti v stracencích u jízdných, aby jimi pěší zakryl“ (Vlček u pěších mezi jízdnými, Martin 2026-12-16), valný hauf stojí mezi křídly pěších a posilci jdou se svými střelci na jízdné. Šiky střelců mají dvě řady (odhad) a po rozprášení jízdných se „před se tiskli“ šikmo do stran, aby děla měla volno – vystřelit nemají na koho, Švýcaři jsou daleko.",
    "Odhad: rozptýlení Švýcary najdou na 300 m; pěší se rozvinou šikmo pod 30° do linie se 2–3 děly v každé mezeře; děla jedou na 130 m před předvoj. Ztráty jsou střídmé (třináct jízdných, dva Češi, z děl padá jen někdo z kraje předvoje).",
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
      `<b>Jízda:</b> ${fmt(jezdcuTelesa(st, "dvě stě") + jezdcuTelesa(st, "koněberci"))} napřed (z nich ${fmt(jezdcuTelesa(st, "koněberci"))} koněberců), ${fmt(jezdcuTelesa(st, "honci"))} v honcích, šik pro 500 v posilcích (hauf ${fmt(jezdcuTelesa(st, "posilci"))}), šik pro 1000 (hauf ${fmt(jezdcuTelesa(st, "tisíc"))})`,
      `<b>Střelci ve stracencích:</b> ${fmt(strelcu(500))} posilců jdou s posilci na jízdné, ${fmt(strelcu(1000))} tisíce – k boji dva šiky před křídly pěších`,
      `<b>Pěší:</b> ${fmt(st.telesa.filter((T) => T.pesi).length)} šiků po 500 (${fmt(pesich)}) ve dvou kolonách za stracenci tisíce, ${fmt(st.dela.length)} děl mezi šiky`,
      `<b>Švýcaři:</b> ${sv} pěších, ${fmt(jezdcuTelesa(st, "jízdní") + jezdcuTelesa(st, "jízdní ztepení"))} jízdných v šiku pro 600`,
    ];
  },
  popisky: (st, fmt, tr = CESKY) => {
    const prvni = (jm) => st.telesa.find((T) => T.jm === jm)?.kusy.find((k) => /^jezdec_|^pechota_/.test(k.typ));
    return [
      { html: tr("<b>koněberci</b>"), x: 0, z: 0, kus: prvni("koněberci") },
      { html: `<b>${fmt(200)}</b> · ${tr("napřed")}`, x: 0, z: 0, kus: prvni("dvě stě") },
      { html: `<b>${fmt(250)}</b> · ${tr("v honcích, rozptýleně")}`, x: 0, z: 0, kus: prvni("honci") },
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
