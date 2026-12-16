// „Když vojsko veliké táhne“ a „A zavrú-liť se Švajcari nebo Němci … v své šiky“ – jedna scéna (Martin 2026-12-16,
// nahradila dvě dřívější: Táhne-li velké vojsko a Švýcaři v šicích; staré adresy ?scena=svycari vedou sem).
// Martin: „Dáme 200 jezdců, 250 jezdců, 500 a 1000 jezdců, přičemž těch 200 bude rozptýlených hodně (mají najít
// nepřítele), 250 bude rozptýlených méně a těch 500 a 1000 bude ve formaci, jak to popisuje Vlček. Švýcarská jízda ať
// čítá 600 koní v šiku jak píše Vlček. Pěších Švýcarů ať je 2500 v předvoji, 5000 v hlavním voji a 2500 v zadním voji.
// Čechů dej 8K ve formacích po 500 a mezi formace umísti 40 děl.“ Doplnil: Češi jsou pěší (16 šiků 3a jako Pěší 500),
// táhnou šik za šikem a děla jedou v koloně mezi nimi; před Švýcary se rozvinou do linie a děla zajedou do mezer.
// Švýcaři táhnou proti nám ve třech čtvercích za sebou, a jakmile je najdou rozptýlení jezdci, zastaví se a sevřou;
// jejich jízda v šiku pro 600 stojí vedle předvoje. Zákopy scéna neukazuje. Dvoutisícový hauf Martin nechce.
//
// Průběh: 1. pochod obou vojsk proti sobě; 2. koněberci dvou set Švýcary najdou, ti se zastaví a „zavrú … v své šiky“;
// 3. rozptýlení jezdci a honci ujedou na pravé křídlo, posilci a tisíc šikmo na levé (k jízdným), pěší se rozvinou do
// linie a děla zajedou do mezer; 4. tisíc „tře“ na jízdné čelem, posilci jim obejdou bok, jízdní jsou ztepeni a
// prchnou od pěších; 5. děla se svezou na předvoj, koně se vypřáhnou a odejdou mezerami dozadu, děla se otočí a
// střílejí. Čistý JS – pohyb je funkce času (každá rychlost přehrávání dopadne stejně), ověřuje ho test v Node.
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
const V_PESI = 1.4;                    // m/s – pěší a děla po nalezení (rychlým krokem)
const V_KLUS = 4;                      // m/s – posilci a tisíc na křídlo a k jízdným
const V_CVAL = 5;                      // m/s – rozptýlení a honci na pravé křídlo
const V_TRYSK = 6, TRYSK = 60;         // m/s – posledních 60 m k jízdným
const V_UTEK = 7;                      // m/s – švýcarská jízda prchá
const V_DELA = 3;                      // m/s – děla se svážejí na čtverce
const V_KONE = 1.1;                    // m/s – vypřažení koně odcházejí za děla
export const DOHLED = 300;             // m – na tolik rozptýlení Švýcary najdou
const T_POCHOD = 60;                   // s – kdy je najdou
const T_REAKCE = 3, T_ZAVRIT = 20;     // s – Švýcaři se zastaví, sevřou se
const T_NA_KRIDLA = 2;                 // s – po nalezení: rozptýlení a honci na pravé křídlo
const T_PRED_STRELCI = 24;             // s – po nalezení: střelci ze stracenců vyjedou před pěší (až jim honci uhnou)
const T_ZA_STRELCI = 20;               // s – pak tisíc a pěší (až levé stracence minou voj tisíce)
// oddíl v řadách po 1,7 m jede nejvýš 35° od čela – víc nakřivo by se koně sousedů dotýkali
const SIKMO = (35 * Math.PI) / 180;

// --- česká jízda -------------------------------------------------------------------------------------------
const KONEBERCU = 12;                  // z dvou set (jako dřív v Táhne-li velké vojsko)
const DVOJICE = [[200, -120], [222, -40], [230, 40], [212, 120], [150, -180], [150, 180]];   // m před dvěma sty, z
const NAPRED = { a: 50, b: 160, mx: 9, mz: 9, otoc: 0.25 };        // dvě stě hodně rozptýlených (plocha odhad)
const V_HONCICH = { ...HONCI, a: 45, b: 105, mx: 5, mz: 5 };       // 250 rozptýlených méně (jako dřív)
const Z_PRAVE = 260;                   // m – rozptýlení na pravém křídle nejméně (jinak až za posilci a střelci)
const KONTAKT = 5.5;                   // m – čelo tisíce od čela jízdných, když na ně dotře
// k boji (Martin 2026-12-16): haufy po stranách pěších, střelci ze stracenců ve dvou šicích před nimi
const OD_LINIE = 12;                   // m – hauf od krajního šiku pěších (odhad)
const PRED_LINII = 11;                 // m – přední řada střelců před čelem pěších (v Pěší mezi jízdou 9,5 m u dvou řad)
const RAD_STRELCU = 3;                 // řad v šiku střelců – málo, ať je co nejširší
const MEZERA_STRED = 4;                // m – mezi levým a pravým šikem střelců
const MEZI_TROJICEMI = 2.5;            // m – mezi krajními jezdci sousedních trojic řad
const V_STRELCI = 5;                   // m/s – střelci před pěší

// --- Švýcaři ---------------------------------------------------------------------------------------------
const CTVERCE = [["předvoj", 2500], ["hlavní voj", 5000], ["zadní voj", 2500]];
const SV_POCHOD = [1.6, 1.4], SV_SEVRENE = [1.1, 1.0];   // m – mezi řadami, mezi zástupy
const SV_MEZERA = 40;                  // m – čtverce za sebou na pochodu
const SV_PESI = ["pechota_halapartnik_M_sudlice", "pechota_halapartnik_N_halapartna", "pechota_kusinik_ostep", "pechota_halapartnik_M"];
const SV_JIZDA_Z = -100;               // m – střed jízdných vedle předvoje (strana diváka)

// --- pěší, děla --------------------------------------------------------------------------------------------
const SIKU = 16;
// děla v mezerách linie zleva doprava – 40 do 15 mezer, souměrně
const DELA_V_MEZERACH = [3, 3, 2, 3, 3, 2, 3, 2, 3, 2, 3, 3, 2, 3, 3];
const MEZERA_KOLONY = 8;               // m – mezi šikem a děly v koloně
const VEDLE = 4.5;                     // m – děla vedle sebe (v koloně i v mezeře)
const SLOT = 14.5;                     // m – šik (13 m) a mezera s děly (15 m) v linii: rozestup středů
const PUL_SIKU = 6.6;                  // m – půl šířky šiku 3a
const SKLON = Math.PI / 6, COT = 1 / Math.tan(SKLON);   // rozvinutí šikmo pod 30°
const ROVNE = 10;                      // m – do linie posledních 10 m rovně
// houfnice se spřežením jako ve Vozech k boji: houfnice ocasem napřed, spřežení před ní (střed koní 5,3 m před
// nápravou); celá souprava od 0,85 m za nápravou po 7,3 m před ní
const TELO = 5.3, PRED_NAPRAVOU = 7.3, ZA_NAPRAVOU = 0.85, R_HOUF = 6;
const STRED_HOUFNICE = 0.75;           // m – střed lafety za nápravou (ústí 0,6 m před ní, ocas 2,3 m za ní)
const X_PALBY = 130;                   // m – děla stojí tolik před čelem předvoje
const Z_PALBY = -55, ROZ_PALBY = 6.5;  // m – první dělo zleva (kousek od tisíce), rozestup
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
function postavTazeni({ jezdci, rozvrh, sablonyVozu }, seed = 1490) {
  const kusy = [], jednotky = [], telesa = [];
  const r = rng(seed + 77);
  const teleso = (jm, ks, js, x = {}) => { const T = { jm, kusy: ks, jednotky: js, ...x }; telesa.push(T); kusy.push(...ks); jednotky.push(...js); return T; };
  const kus = (typ, x, z, rot = 0, s = 1, faze0 = 0, barvy = null) => ({ typ, x, y: 0, z, rot, s, faze0, barvy, px: x, py: 0, pz: z, prot: rot, ujeto: 0 });

  // --- česká jízda: dvě stě (z nich koněberci), 250, šik pro 500, šik pro 1000 – za sebou po 30 m -------------
  const j200 = jizda(jezdci, rng(seed + 200));
  j200.volne({ pocet: 200, x: 0, z: 0, skupina: "napred", ...NAPRED });
  const kone = j200.jednotky.slice().sort((a, b) => b.kusy.jezdec.x - a.kusy.jezdec.x).slice(0, KONEBERCU);
  const zbyla200 = j200.jednotky.filter((u) => !kone.includes(u));
  const ks = (js) => js.flatMap((u) => [u.kusy.jezdec, u.kusy.kun]);
  posunKusy(ks(zbyla200), -rozsah(ks(zbyla200)).x0, 0);
  // „a ti ať koněberky z sebe vyšlí“ – nejpřednější jezdci dvou set ve dvojicích daleko napřed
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
  for (const st of [s500, s1000]) for (const u of st.jednotky) {
    if (u.oddil === "voj" || u.role === "vudce") continue;
    vyrobceStrelcu.jezdec("strelec", u.oddil, u.rada, 0, 0);
    const n = vyrobceStrelcu.jednotky[vyrobceStrelcu.jednotky.length - 1];
    for (const kl of ["jezdec", "kun"]) { const k = n.kusy[kl]; Object.assign(u.kusy[kl], { typ: k.typ, barvy: k.barvy, s: k.s, faze0: k.faze0 }); }
    u.oteze = n.oteze; u.role = "strelec";
  }
  // haufy (voj s vůdci a korouhví) a stracence zvlášť – k boji se rozejdou: haufy po stranách pěších, střelci
  // ze stracenců ve dvou šicích před nimi
  const voj = (st) => st.jednotky.filter((u) => u.oddil === "voj");
  const T_500 = teleso("posilci", ks(voj(s500)), voj(s500), { sik: true });
  const T_1000 = teleso("tisíc", ks(voj(s1000)), voj(s1000), { sik: true });
  const stracence = [];
  for (const [p, st] of [[500, s500], [1000, s1000]]) for (const o of st.oddily.filter((o) => o.jm !== "voj")) {
    stracence.push({ hauf: p, oddil: o.jm, strana: o.jm.startsWith("levé") ? -1 : 1, js: st.jednotky.filter((u) => u.oddil === o.jm),
      zStred: (o.z0 + o.z1) / 2, spice: st.spice });
  }

  // --- pěší: 16 šiků 3a, mezi nimi děla po dvou až třech vedle sebe – kolona ---------------------------------
  // linie zleva doprava: šik, mezera, šik … (31 míst, prostřední je mezera); prvky kolony jdou od středu ven,
  // střídavě vlevo a vpravo (první šik vlevo od středu, první děla doprostřed, druhý šik vpravo …)
  const sablony = sablonyVozu.filter((s) => s.typ === "delovy");
  const prvky = [], dela = [];
  let cursor = zadek - MEZERA_HAUFU;
  for (let m = 0; m < 2 * SIKU - 1; m++) {
    if (m % 2 === 0) {
      const n = m / 2 + 1, misto = n % 2 ? 15 - n : 14 + n;
      const st = postavSikPesich("pesi500", "3a", { rozvrh }, { r: rng(seed + 5000 + n), pochod: true });
      const o = rozsah(st.kusy);
      posunKusy(st.kusy, cursor - o.x0, 0);
      const T = teleso(`šik ${n}`, st.kusy, [], { pesi: true, cislo: n, misto });
      prvky.push({ druh: "sik", T, misto, celo: cursor });
      cursor = rozsah(st.kusy).x1 - MEZERA_KOLONY;
    } else {
      const g = (m + 1) / 2, misto = g % 2 ? 14 + g : 15 - g, pocet = DELA_V_MEZERACH[(misto - 1) / 2];
      const nap = cursor - PRED_NAPRAVOU, skupina = [];
      for (let i = 0; i < pocet; i++) {
        const z = (i - (pocet - 1) / 2) * VEDLE, sab = sablony[Math.floor(r() * sablony.length)], faze = r(), srsti = {};
        for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
        const houfnice = kus("houfnice", nap, z, Math.PI), tym = kus(sab.tym, nap, z, 0, 1, faze, srsti), vozka = kus(sab.vozka_soubor, nap, z, 0, 1, faze);
        houfnice.vzad = true;                          // jede ocasem napřed – kola se točí pozpátku
        const j = { druh: "houfnice", kusy: { houfnice, tym, vozka }, mezera: (misto - 1) / 2 };
        kusy.push(houfnice, tym, vozka); jednotky.push(j);
        const d = { j, kusy: j.kusy, z0: z, x0: nap, misto };
        dela.push(d); skupina.push(d);
      }
      prvky.push({ druh: "dela", dela: skupina, misto, celo: cursor });
      cursor = nap - ZA_NAPRAVOU - MEZERA_KOLONY;
    }
  }

  // --- Švýcaři: tři čtverce za sebou, vedle předvoje jízdní v šiku pro 600 -----------------------------------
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
  const sj = postavSik(sikPro(600), jezdci, seed + 600);
  for (const k of sj.kusy) { k.x = -k.x; k.z = SV_JIZDA_Z - k.z; k.px = k.x; k.pz = k.z; }
  nepratelsky(sj.jednotky, rS);
  for (const u of sj.jednotky) { u.hauf = 600; if (u.role === "korouhev") u.role = "jezdec"; }   // korouhev Vlček nezmiňuje

  // --- kdy je rozptýlení najdou: Švýcary posunout, aby to bylo v čase T_POCHOD -----------------------------
  const svycari = [...ctverce.flatMap((T) => T.kusy), ...sj.kusy];
  const najdou = () => {
    let t = Infinity;
    for (const c of [...T_kone.kusy, ...T_200.kusy]) for (const s of svycari) {
      const dz = s.z - c.z;
      if (Math.abs(dz) >= DOHLED) continue;
      t = Math.min(t, (s.x - c.x - Math.sqrt(DOHLED * DOHLED - dz * dz)) / (2 * V));
    }
    return t;
  };
  posunKusy(svycari, (T_POCHOD - najdou()) * 2 * V + 0.01, 0);
  const T_NAJ = najdou(), T_STOP = T_NAJ + T_REAKCE;
  // jízdní ztepení na čele (vybraní předem – nestihnou utéct) a ostatní, kteří prchnou. Prchající jedou dozadu
  // svým zástupem, proto padá celý zástup odpředu: ve voji každý třetí zástup první tři řady (řady 7, 9, 11 mají
  // zástupy nad sebou), ve stracencích (5, 6 – zástupy přes sebe) jen první řada
  const padliSv = [];
  for (const oddil of new Set(sj.jednotky.map((u) => u.oddil))) {
    const rada = (ri) => sj.jednotky.filter((u) => u.oddil === oddil && u.rada === ri).sort((a, b) => a.kusy.kun.z - b.kusy.kun.z);
    const prvni = rada(0), vybrani = prvni.filter((_, i) => i % 3 === 0);
    padliSv.push(...vybrani);
    if (oddil === "voj") for (const ri of [1, 2]) for (const u of rada(ri)) if (vybrani.some((v) => Math.abs(v.kusy.kun.z - u.kusy.kun.z) < 0.6)) padliSv.push(u);
  }
  const T_jizdni = teleso("jízdní", ks(sj.jednotky.filter((u) => !padliSv.includes(u))), sj.jednotky.filter((u) => !padliSv.includes(u)), { nep: true });
  const T_jizdniPadli = teleso("jízdní ztepení", ks(padliSv), padliSv, { nep: true });

  // --- časy a trasy -------------------------------------------------------------------------------------------
  const XS = rozsah(ctverce[0].kusy).x1 - V * T_STOP;       // čelo předvoje, když stojí
  const jizdniStoji = rozsah(sj.kusy); jizdniStoji.x0 -= V * T_STOP; jizdniStoji.x1 -= V * T_STOP;
  const T_STRELCI = T_NAJ + T_PRED_STRELCI;                   // střelci vyjedou před pěší
  const T_RES = T_STRELCI + T_ZA_STRELCI;                      // tisíc uhýbá na levé křídlo, pěší jdou dál
  const tan35 = Math.tan(SIKMO), tan30 = Math.tan(SKLON);
  // Švýcaři: pochod, stát; čtverce se sevřou
  for (const T of [...ctverce, T_jizdni, T_jizdniPadli]) T.trasa = new Trasa(Math.PI).jed([-V * T_STOP, 0], V, Math.PI);
  for (const T of ctverce) T.tZav = T_STOP;
  // česká jízda: pochod do nalezení, pak všichni stojí
  for (const T of [T_kone, T_200, T_250, T_500, T_1000]) T.trasa = new Trasa(0).jed([V * T_NAJ, 0], V, 0);

  // haufy po stranách pěších: tisíc vlevo (na straně švýcarských jízdných – na ně pak udeří), posilci vpravo;
  // šikmo pod 35° ven, pak rovně, nejpřednější jezdec v úrovni čela linie
  const KRAJ_LINIE = 15 * SLOT + PUL_SIKU;
  const naKraj = (T, strana) => {
    const o = rozsah(T.kusy), dz = strana * (KRAJ_LINIE + OD_LINIE) - (strana < 0 ? o.z1 : o.z0);
    return { o, dz, dx: Math.abs(dz) / tan35, xlMin: o.x0 + V * T_NAJ + Math.abs(dz) / tan35 };
  };
  const kraj1000 = naKraj(T_1000, -1), kraj500 = naKraj(T_500, 1);

  // pěší a děla: kolona stojí od nalezení do T_RES, pak jde rychleji; prvek na svém místě v linii: rovně, šikmo
  // pod 30°, rovně. Čelo linie tak daleko, aby haufy došly na kraje šikmo pod 35°
  const sKolony = (t) => V * Math.min(t, T_NAJ) + V_PESI * Math.max(0, t - T_RES);
  const tKolony = (s) => (s <= V * T_NAJ ? s / V : T_RES + (s - V * T_NAJ) / V_PESI);
  const zMista = (misto) => (misto - 15) * SLOT;
  const XL = Math.max(prvky[0].celo + V * T_NAJ + ROVNE + Math.abs(zMista(prvky[0].misto)) * COT + 0.1, kraj1000.xlMin, kraj500.xlMin);
  for (const [T, k] of [[T_1000, kraj1000]]) T.trasa.stuj(T_RES, 0).jed([V * T_NAJ + k.dx, k.dz], V_KLUS).jed([XL - k.o.x0, k.dz], V_KLUS, 0);
  let T_LINIE = 0;
  for (const pr of prvky) {
    const z = zMista(pr.misto), A = XL - ROVNE - Math.abs(z) * COT;
    if (A < pr.celo + V * T_NAJ - 1e-6) throw new Error(`tazeni: prvek ${pr.misto} nestihne odbočit`);
    // body čela prvku (od začátku): rovně k odbočce, šikmo na své místo, rovně do linie
    const body = [[0, 0], [A - pr.celo, 0], [XL - ROVNE - pr.celo, z], [XL - pr.celo, z]];
    const delky = body.map((b, i) => (i ? Math.hypot(b[0] - body[i - 1][0], b[1] - body[i - 1][1]) : 0));
    const L = delky.reduce((a, b) => a + b, 0);
    T_LINIE = Math.max(T_LINIE, tKolony(L));
    if (pr.druh === "sik") {
      // trasa: body v časech podle kolony (pochod do nalezení, stát do T_RES, pak rychleji)
      const tr = new Trasa(0), sNaj = V * T_NAJ;
      let s = 0, vlozeno = false;
      for (let i = 1; i < body.length; i++) {
        const a = body[i - 1], b = body[i], l = delky[i];
        if (!vlozeno && sNaj > s && sNaj < s + l) {
          const u = (sNaj - s) / l, p = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
          tr.k.push({ t: T_NAJ, p, smer: 0 }, { t: T_RES, p: [...p], smer: 0 });
          vlozeno = true;
        }
        s += l;
        if (l > 1e-9) tr.k.push({ t: tKolony(s), p: [...b], smer: 0 });
      }
      pr.T.trasa = tr;
      pr.T.zLinie = z;
    } else {
      for (const d of pr.dela) {
        d.draha1 = new Draha(body.map(([x, zz]) => [d.x0 + x, d.z0 + zz]), R_HOUF);
        d.zLinie = z + d.z0;
      }
    }
  }

  // střelci ze stracenců: „dva šiky střelcuov na koních … aby jimi pěší zakryl“ (Vlček u pěších mezi jízdnými) –
  // vlevo levé stracence posilců (u středu) a tisíce, vpravo pravé; po třech řadách vedle sebe, přední řada 9,5 m
  // před čelem pěších. Stracence vyjedou jako celek (k ose šiku napřed rovně, aby minuly svůj voj), posunou se
  // šikmo pod 35° nad své místo a trojice řad se rozvinou jako pěší: rovně, šikmo pod 30°, rovně
  const xS = XL + PRED_LINII, useky = [];
  for (const strana of [-1, 1]) {
    let z = (strana * MEZERA_STRED) / 2;
    for (const p of [500, 1000]) {
      const b = stracence.find((q) => q.hauf === p && q.strana === strana), maxRada = Math.max(...b.js.map((u) => u.rada));
      const trojice = [];
      for (let k = 0; RAD_STRELCU * k <= maxRada; k++) {
        const js = b.js.filter((u) => Math.floor(Math.max(0, u.rada) / RAD_STRELCU) === k);
        const vRade = Math.max(...[0, 1, 2].map((i) => js.filter((u) => u.rada === RAD_STRELCU * k + i).length));
        const pul = ((vRade - 1) / 2) * ROZ_ZAST, zc = z + strana * pul;
        z = zc + strana * (pul + MEZI_TROJICEMI);
        trojice.push({ js, k, zc, pul });
      }
      const zA = trojice[0].zc, kOse = Math.sign(zA - b.zStred) === -strana;
      const dFwd = kOse ? maxRada * ROZ_RAD + 8 : 0, dShift = Math.abs(zA - b.zStred) / tan35;
      for (const tr of trojice) {
        const x0 = b.spice - RAD_STRELCU * tr.k * ROZ_RAD, xN = x0 + V * T_NAJ;   // přední řada trojice na začátku, při nalezení
        const body = [[xN, b.zStred], [xN + dFwd, b.zStred], [xN + dFwd + dShift, zA]];
        const A = xS - ROVNE - Math.abs(tr.zc - zA) * COT;
        if (A < body[2][0] - 1e-6) throw new Error(`tazeni: střelci ${p} ${strana} ${tr.k} nestihnou odbočit`);
        body.push([A, zA], [xS - ROVNE, tr.zc], [xS, tr.zc]);
        const T = teleso(`střelci ${p} ${strana < 0 ? "vlevo" : "vpravo"} ${tr.k + 1}`, ks(tr.js), tr.js, { strelci: true, strana, hauf: p });
        T.trasa = new Trasa(0).jed([V * T_NAJ, 0], V, 0).stuj(T_STRELCI, 0);
        for (let i = 1; i < body.length; i++) T.trasa.jed([body[i][0] - x0, body[i][1] - b.zStred], V_STRELCI, i === body.length - 1 ? 0 : undefined);
        useky.push(T);
      }
    }
  }
  const T_STIT = Math.max(...useky.map((T) => T.trasa.konec));
  // posilci vyrazí na pravé křídlo, až je mine pravé stracence tisíce (jedou za nimi)
  {
    const b = stracence.find((q) => q.hauf === 1000 && q.strana === 1);
    const zadekB = b.spice - Math.max(...b.js.map((u) => u.rada)) * ROZ_RAD, celo500 = kraj500.o.x0;
    const T_V5 = T_STRELCI + (celo500 - zadekB + 15) / (V_STRELCI * Math.cos(SIKMO));
    T_500.trasa.stuj(T_V5, 0).jed([V * T_NAJ + kraj500.dx, kraj500.dz], V_KLUS).jed([XL - kraj500.o.x0, kraj500.dz], V_KLUS, 0);
  }
  const T4 = Math.max(T_LINIE, T_STIT, T_500.trasa.konec, T_1000.trasa.konec) + 5;

  // --- útok na jízdné: tisíc čelem (posledních 60 m tryskem); jízdní prchnou od pěších ------------------------
  const vudciTisice = rozsah(T_1000.kusy).x0;                           // nejpřednější jezdec tisíce
  {
    // napřed rovně, dokud zadkem nemine čelo linie (vcelku šikmo by zadní řady vjely do krajního šiku), pak šikmo
    const o = rozsah(T_1000.kusy), p0 = T_1000.trasa.posledni.p, p = [XL + 6 - (o.x1 + p0[0]) + p0[0], p0[1]];
    const cil = [jizdniStoji.x1 - KONTAKT - vudciTisice, SV_JIZDA_Z];
    const d = Math.hypot(cil[0] - p[0], cil[1] - p[1]), u = (d - TRYSK) / d;
    if (Math.abs(cil[1] - p[1]) > (cil[0] - p[0]) * tan30) throw new Error("tazeni: tisíc by jel víc než 30° napříč");
    T_1000.trasa.stuj(T4, 0).jed(p, V_KLUS).jed([p[0] + (cil[0] - p[0]) * u, p[1] + (cil[1] - p[1]) * u], V_KLUS).jed(cil, V_TRYSK, 0);
  }
  const T_K = T_1000.trasa.konec;
  const T_UTEK = T_K + 0.3;
  {
    const p = T_jizdni.trasa.posledni.p;
    T_jizdni.trasa.stuj(T_UTEK, Math.PI).jed([p[0] + 150, p[1]], V_UTEK).jed([p[0] + 150 + 350 * Math.cos(SKLON), p[1] - 350 * Math.sin(SKLON)], V_UTEK);
  }
  const polohaKusu = (T, k, t) => { const [dx, dz, th] = T.trasa.stav(t); return [k.x + dx, k.z + dz, th + k.rot - (k.zakladRot || 0)]; };
  // pády (mechanika z utok.js): kůň se vzepne a padne na bok, jezdec vedle něj na záda. Švýcaři na čele (sousedé
  // mezitím prchají), z tisíce jen dva vůdci a krajní jezdci první řady – padají ven, kde nikdo nestojí
  const padli = [];
  const padni = (T, u, ts, strana) => {
    const kun = u.kusy.kun, [x, z, rot] = polohaKusu(T, kun, ts);
    padli.push({ kun, jezdec: u.kusy.jezdec, pad: { ts, x, z, rot, rana: null, strana, otoc: (r() - 0.5) * 0.5, dx: 1.1 + 0.6 * r(), dz: 2.5 + 0.4 * r() } });
    kun.padTs = u.kusy.jezdec.padTs = ts;               // od té chvíle ho nevede těleso
  };
  for (const u of padliSv) padni(T_jizdniPadli, u, T_K + 0.4 + 2 * r(), 1);
  {
    const tisic = T_1000.jednotky, vudci = tisic.filter((u) => u.role === "vudce");
    const ven = (u, sg) => { const rot = u.kusy.kun.rot; return Math.sign(sg * Math.cos(rot)) || sg; };   // místní +z světa ≈ +z
    for (const u of vudci) padni(T_1000, u, T_K + 1.5 * r(), ven(u, Math.sign(u.kusy.kun.z - 0) || 1));
    const prvni = tisic.filter((u) => u.rada === 0 && u.role !== "korouhev");
    for (const u of [prvni.reduce((a, b) => (b.kusy.kun.z < a.kusy.kun.z ? b : a)), prvni.reduce((a, b) => (b.kusy.kun.z > a.kusy.kun.z ? b : a))]) {
      padni(T_1000, u, T_K + 1.5 * r(), ven(u, Math.sign(u.kusy.kun.z)));
    }
  }

  // --- děla na čtverce: z mezer linie rovně, pak do řady 130 m před předvoj (všechna naráz), vypřáhnout, otočit,
  // střílet. Napřed se střelci „před se tiskli … a pěší tak budú odkryti“: oba šiky šikmo pod 30° ven, až
  // děla projedou -----------------------------------------------------------------------------------------------
  const poradi = dela.slice().sort((a, b) => a.zLinie - b.zLinie);
  const XF = XS - X_PALBY;
  const predvojStoji = ctverce[0].kusy.map((k) => [k.x - V * T_STOP + k.zav[0], k.z + k.zav[1]]);
  const XC = (Math.max(...predvojStoji.map((p) => p[0])) + Math.min(...predvojStoji.map((p) => p[0]))) / 2;
  let dJizdy = 0;
  for (const [i, d] of poradi.entries()) {
    const [x0, z0] = d.draha1.poz(d.draha1.delka);
    d.zPalby = Z_PALBY + i * ROZ_PALBY;
    d.body2 = [[x0, z0], [x0 + 30, z0], [XF - NAJEZD, d.zPalby], [XF, d.zPalby]];
    d.draha2 = new Draha(d.body2, R_HOUF);
    dJizdy = Math.max(dJizdy, Math.hypot(XF - NAJEZD - x0 - 30, d.zPalby - z0));
  }
  // body drah děl (houfnice i koně) – šik střelců se odsune tak daleko, aby od nich byl aspoň 5 m
  const bodyDel = [];
  for (const d of poradi) for (let s = 0; s <= d.draha2.delka + TELO + 2; s += 1) { const [x, z] = d.draha2.poz(s); bodyDel.push([x, z]); }
  const T_ODKRYTI = T_K + 10;
  let T_ODKRYTO = T_ODKRYTI;
  const odsun = {};
  for (const strana of [-1, 1]) {
    const Ts = useky.filter((T) => T.strana === strana);
    const ram = (dx) => Ts.map((T) => { const o = rozsah(T.kusy), p = T.trasa.posledni.p;
      return { x0: o.x0 + p[0] + dx + 1.5, x1: o.x1 + p[0] + dx - 1.5, z0: o.z0 + p[1] + strana * dx * tan30 - 1, z1: o.z1 + p[1] + strana * dx * tan30 + 1 }; });
    const volno = (dx) => ram(dx).every((q) => bodyDel.every(([x, z]) => Math.hypot(Math.max(q.x1 - x, 0, x - q.x0), Math.max(q.z0 - z, 0, z - q.z1)) >= 5));
    let dx = 0;
    while (!volno(dx)) dx += 5;
    odsun[strana] = { dx, ram: ram(dx) };
    for (const T of Ts) { const p = T.trasa.posledni.p; T.trasa.stuj(T_ODKRYTI, 0).jed([p[0] + dx, p[1] + strana * dx * tan30], V_KLUS, 0); }
    T_ODKRYTO = Math.max(T_ODKRYTO, ...Ts.map((T) => T.trasa.konec));
  }
  // rozptýlení a honci napříč na pravé křídlo (stojí čelem k nepříteli) – za posilce i za odsunutý pravý šik střelců
  const Z_PRAVE_ = Math.max(Z_PRAVE, ...odsun[1].ram.map((q) => q.z1 + 30), rozsah(T_500.kusy).z1 + kraj500.dz + 30);
  for (const T of [T_kone, T_200, T_250]) {
    const p = T.trasa.posledni.p;
    T.trasa.stuj(T_NAJ + T_NA_KRIDLA, 0).jed([p[0], Z_PRAVE_ - rozsah(T.kusy).z0], V_CVAL, 0);
  }

  const T5 = Math.max(T_K + 20, T_ODKRYTO + 3);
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

  const plan = { T_NAJ, T_STOP, T_STRELCI, T_RES, T_STIT, T_LINIE, T4, T_K, T_UTEK, T_ODKRYTI, T_ODKRYTO, T5, T_O, T_F, konec,
    XS, XL, xS, XF, XC, jizdniStoji, KRAJ_LINIE, tOtoc, tBok, tZpet, tDelo, pulka, odsun: { vlevo: odsun[-1].dx, vpravo: odsun[1].dx } };
  const st = { kusy, jednotky, telesa, dela, poradi, padli, pesiPadli, vystrely, plan, prvky, ctverce, useky, koneberci: T_kone, dveste: T_200 };
  // obrys: Češi na začátku, linie s haufy a střelci, děla v postavení, rozptýlení na pravém křídle, Švýcaři (bez
  // prchající jízdy)
  const o = rozsah(kusy.filter((k) => !k.nep));
  st.obrys = { x0: Math.max(o.x0, XS + 330) + 20, x1: o.x1 - 20, z0: Math.min(o.z0, -KRAJ_LINIE - OD_LINIE - 30, ...odsun[-1].ram.map((q) => q.z0)) - 20,
    z1: Math.max(o.z1, Z_PRAVE_ + 330) + 20 };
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
    this.tZpomalit = st.plan.T4;                         // útok na jízdné – přehrávání zpátky na 1×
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
  ["zacatek", "Velké vojsko táhne: dvě stě napřed s koněberci, za nimi 250 v honcích, 500 v posilcích, tisíc a 16 šiků pěších se 40 děly. Proti nim táhnou Švýcaři ve třech šicích, vedle předvoje jejich jízdní."],
  ["T_NAJ", "Koněberci Švýcary našli – Švýcaři se zastaví a „zavrú … v své šiky“."],
  ["T_STRELCI", "Střelci ze stracenců vyjedou před pěší a seřadí se do dvou šiků, tisíc a posilci jdou na kraje, pěší se mezi nimi rozvinou do linie a děla zajedou do mezer mezi šiky."],
  ["T4", "„A vy třete jedno vždy před se na jízdné, když jste již nad nimi silní“ – pěší šiky stojí, „takéť žádného neztepú“."],
  ["T_K", "„Uzříte, že je od pěších odtržete a bohdá ztepete i polámete.“"],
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
    "Pěší jsou Martinovo zadání: 16 šiků po 500 (výklad 3a jako ve scéně Pěší 500) a 40 děl v koloně mezi nimi; Švýcaři 2500, 5000 a 2500 pěších ve třech čtvercích a 600 jízdných v šiku pro 600.",
    "Stracence šiků pro 500 a 1000 jsou střelci a k boji z nich jsou „dva šiky střelcuov na koních, ty kteříš mají býti v stracencích u jízdných, aby jimi pěší zakryl“ (Vlček u pěších mezi jízdnými, Martin 2026-12-16); haufy 500 a 1000 stojí po stranách pěších, tisíc na straně švýcarských jízdných. Šiky střelců mají tři řady (odhad) a po útoku na jízdné se „před se tiskli“ šikmo do stran, aby děla měla volno – vystřelit nemají na koho, Švýcaři jsou daleko.",
    "Odhad: rozptýlení Švýcary najdou na 300 m; pěší se rozvinou šikmo pod 30° do linie se 2–3 děly v každé mezeře; děla jedou na 130 m před předvoj. Ztráty jsou střídmé (třináct jízdných, čtyři Češi, z děl padá jen někdo z kraje předvoje).",
    "Co dělat, když „vás dočekají v zákopách“, scéna neukazuje.",
  ],
  postav: postavTazeni,
  pohyb: (st) => new PohybTazeni(st),
  // celek: zpoza Švýcarů ze strany diváka – vpředu čtverce, za nimi česká kolona až po poslední šik
  kameraCelku: (st) => ({ cil: [st.plan.XS - 750, 0, 60], kde: [st.plan.XS + 700, 820, -1500] }),
  vypis: (st, fmt) => {
    const pesich = st.telesa.filter((T) => T.pesi).reduce((a, T) => a + T.kusy.length, 0);
    const sv = st.ctverce.map((T) => `${T.jm} ${fmt(T.kusy.length)}`).join(", ");
    return [
      `<b>Jízda:</b> ${fmt(jezdcuTelesa(st, "dvě stě") + jezdcuTelesa(st, "koněberci"))} napřed (z nich ${fmt(jezdcuTelesa(st, "koněberci"))} koněberců), ${fmt(jezdcuTelesa(st, "honci"))} v honcích, šik pro 500 v posilcích (hauf ${fmt(jezdcuTelesa(st, "posilci"))}), šik pro 1000 (hauf ${fmt(jezdcuTelesa(st, "tisíc"))})`,
      `<b>Střelci ve stracencích:</b> ${fmt(st.useky.filter((T) => T.hauf === 500).reduce((a, T) => a + T.jednotky.length, 0))} posilců a ${fmt(st.useky.filter((T) => T.hauf === 1000).reduce((a, T) => a + T.jednotky.length, 0))} tisíce – k boji dva šiky před pěšími`,
      `<b>Pěší:</b> ${fmt(st.telesa.filter((T) => T.pesi).length)} šiků po 500 (${fmt(pesich)}), ${fmt(st.dela.length)} děl mezi šiky`,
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
      { html: `<b>${fmt(1000)}</b>`, x: 0, z: 0, kus: prvni("tisíc") },
      { html: tr("<b>pěší</b> a děla"), x: 0, z: 0, kus: prvni("šik 1") },
      { html: tr("<b>střelci</b> na koních"), x: 0, z: 0, kus: st.useky[0].kusy[0] },
      ...st.ctverce.map((T) => ({ html: tr("<b>Švýcaři</b> – {0}", tr(T.jm)), x: 0, z: 0, kus: T.kusy[0] })),
      { html: tr("<b>jízdní</b> Švýcarů"), x: 0, z: 0, kus: prvni("jízdní") },
    ];
  },
};
