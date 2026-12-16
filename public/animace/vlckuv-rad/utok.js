// Vozy k boji – útok na zavřenou hradbu (Martin 2026-12-14). Nepřítel je šik 8000 jezdců, jak ho stavějí scény šiků
// (rad.js, sikPro(8000): voj 5000 a dvoje stracence po 1500 – tři tělesa) pod tureckou korouhví. Vyjede zpoza okraje
// terénu před hradbou (okraj.js) ještě během zavírání – na čele a bocích už vozy stojí a stracence dorazí k zadku těsně
// po jeho zavření. Martin 2026-12-16: šik táhne sevřeně rovnou na čelo hradby, dokud na něj nevypálí houfnice čela
// (první salva, 100 m); teprve po ní se stracence oddělí a objíždějí hradbu po bocích k zadku („vskočit v zadek“)
// a voj se zarazí a rozdělí na dvě půlky, které pak táhnou na čelo. Jakmile je kterýkoli hauf u vozů blíž než 50 m,
// střílí se po něm z hradby na té straně: střelci na
// krajních vozech (střílny ve stěně vozu) a hákovnice (střílny boudy); houfnice v mezerách střílejí už na 100 m. Střílí
// se jen ze stojících vozů a z houfnic na místě. Zasažený kůň padne na bok, jezdec vedle něj na záda, ležící zůstanou.
// Palba šik rozvolňuje – čím déle je hauf pod palbou, tím větší rozestupy a neuspořádanější pohyb. Voj pod palbou od
// čela upustí a objíždí hradbu také; když všichni zjistí, že je zavřený i zadek, odjedou zpátky za okraj terénu.
// Čistý JS.
//
// Pohyb: každý hauf (dvě půlky voje – do salvy vedle sebe jako jeden voj –, dvoje stracence) jede po své cestě jako kolona – jezdec drží své místo v šiku
// (hloubka d za čelem, stranou l) vůči bodu cesty, kde je čelo zmenšené o jeho hloubku, takže zatáčí, kde zatočilo
// čelo. Palba, ztráty a rozvolnění se počítají v pevném kroku (KROK), takže při každé rychlosti přehrávání dopadnou
// stejně; polohy živých jezdců se mezi kroky počítají přímo z cesty.

import { rng } from "../vlckuv-heerzug/vojsko.js";
import { sikPro, postavSik } from "./rad.js";
import { KABAT_NEPRITELE } from "./jizda.js";

// znak turecké korouhve (znaky/turecko.png, zdroj v korouhve.js); null = jen červená korouhev
export const ZNAK_TURECKY = "turecko";
export const BARVA_TURECKA = "#a8231c";
export const DOSAH = 50;                       // m – „jakmile se kterýkoli hauf přiblíží k vozům na méně než 50 m“
const KROK = 0.5;                              // s – pevný krok palby a rozvolnění
const V_KLUS = 4, V_OBJEZD = 5, V_ODTAH = 7;   // m/s – příjezd, objíždění, odtah (odhad)
const V_MAX = 25;                              // m/s – víc jezdec neujede (čelo, rozestupování, kličky, vnější strana oblouku)
export const REZERVA_ZADKU = 20;               // s – stracence dorazí k zadku tolik po jeho zavření
const REAKCE = 2;                              // s – za tak dlouho po první salvě se šik začne dělit (odhad)
const ODDELENI = 150;                          // m – za rohem dělení se půlky voje přestanou rozestupovat od středu voje
const ODSTUP = 60;                             // s – voj objíždí hradbu tolik za stracenci (do té doby se po salvě zarazí)
// palba: dosah (m), přebití (s, od–do) a pravděpodobnost zásahu jezdce (odhad); Martin 2026-12-14: houfnice už na 100 m
export const ZBRANE = {
  "ručnice": { dosah: DOSAH, prebiti: [35, 60], zasah: 0.1 },
  "hákovnice": { dosah: DOSAH, prebiti: [55, 90], zasah: 0.12 },
  "houfnice": { dosah: 100, prebiti: [100, 150], zasah: 0.4, broky: 4 },   // broky: každý jezdec do 4 m od cíle s pravděpodobností
};
const DOSAH_MAX = Math.max(...Object.values(ZBRANE).map((w) => w.dosah));
// rozvolnění: f = 1 + ROZ·(1 − e^(−E/TAU)), E = s pod palbou; hloubka se rozestupuje víc než šířka, jezdci kličkují
const ROZ = 1.0, TAU = 45, POD_PALBOU = 8;
const NAHODA_MAX = 7;                          // m – kličkování jezdce při plném rozvolnění
// pád: kůň se vzepne (zadní kopyta), pak padne na bok; jezdec spadne vedle něj na záda
const T_VZEP = 0.45, T_PAD = 0.8, VZEP = 0.4, PATA = -0.65, BOK_KONE = 0.32, ZADA = 0.17;

const plynule = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));

// --- cesta: lomená čára se zaoblenými rohy; poz(s) → [x, z, tx, tz] (bod a jednotková tečna), mimo cestu rovně dál ---
export class Cesta {
  constructor(body, polomery) {
    this.u = [];
    let d = 0, p = body[0];
    const pridej = (u) => { u.d0 = d; this.u.push(u); d += u.l; };
    const smer = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]; };
    // poloměr rohu nejvýš takový, aby se oblouky vešly na úsečky (polovina úsečky na každý roh)
    const tecna = (i) => { if (i <= 0 || i >= body.length - 1) return 0; const [ax, az] = smer(body[i - 1], body[i]), [bx, bz] = smer(body[i], body[i + 1]); return Math.tan(Math.abs(Math.atan2(ax * bz - az * bx, ax * bx + az * bz)) / 2); };
    for (let i = 1; i < body.length; i++) {
      const b = body[i], c = body[i + 1], [ux, uz] = smer(p, b);
      if (!c) { pridej({ a: p, t: [ux, uz], l: Math.hypot(b[0] - p[0], b[1] - p[1]) }); break; }
      const [vx, vz, l2] = smer(b, c), fi = Math.atan2(ux * vz - uz * vx, ux * vx + uz * vz), sg = Math.sign(fi) || 1;
      const tg = tecna(i), zbytek1 = Math.hypot(b[0] - p[0], b[1] - p[1]);
      const R = Math.min(polomery[i - 1] ?? 60, zbytek1 / Math.max(tg, 1e-6), (l2 / 2) / Math.max(tg, 1e-6), l2 / Math.max(tg + tecna(i + 1), 1e-6));
      const tl = R * tg, e1 = [b[0] - ux * tl, b[1] - uz * tl], e2 = [b[0] + vx * tl, b[1] + vz * tl];
      pridej({ a: p, t: [ux, uz], l: Math.hypot(e1[0] - p[0], e1[1] - p[1]) });
      const st = [e1[0] - sg * uz * R, e1[1] + sg * ux * R];
      if (R * Math.abs(fi) > 1e-6) pridej({ st, R, sg, a0: Math.atan2(e1[1] - st[1], e1[0] - st[0]), l: R * Math.abs(fi) });
      p = e2;
    }
    this.delka = d;
    this.konec = this.poz(d);
  }
  poz(s) {
    const U = this.u;
    if (s <= 0) { const u = U[0]; return [u.a[0] + u.t[0] * s, u.a[1] + u.t[1] * s, u.t[0], u.t[1]]; }
    if (s >= this.delka && this.konec) { const k = this.konec, e = s - this.delka; return [k[0] + k[2] * e, k[1] + k[3] * e, k[2], k[3]]; }
    let lo = 0, hi = U.length - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (U[m].d0 <= s) lo = m; else hi = m - 1; }
    const u = U[lo], l = s - u.d0;
    if (u.t) return [u.a[0] + u.t[0] * l, u.a[1] + u.t[1] * l, u.t[0], u.t[1]];
    const al = u.a0 + (u.sg * l) / u.R, c = Math.cos(al), sn = Math.sin(al);
    return [u.st[0] + u.R * c, u.st[1] + u.R * sn, -u.sg * sn, u.sg * c];
  }
}

// jízdní plán čela: časy (s od začátku útoku) a dráha čela po cestě; mezi body rovnoměrně
class Plan {
  constructor() { this.k = [[0, 0]]; }
  get t() { return this.k[this.k.length - 1][0]; }
  get s() { return this.k[this.k.length - 1][1]; }
  jed(s, v) { if (s > this.s) this.k.push([this.t + (s - this.s) / v, s]); return this; }
  stuj(t) { if (t > this.t) this.k.push([t, this.s]); return this; }
  s_(t) {
    const k = this.k;
    if (t <= k[0][0]) return k[0][1];
    for (let i = 1; i < k.length; i++) if (t < k[i][0]) { const a = k[i - 1], b = k[i]; return a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]); }
    return k[k.length - 1][1];
  }
  kdy(s) {                                     // kdy čelo poprvé dojede do s
    const k = this.k;
    for (let i = 1; i < k.length; i++) if (k[i][1] >= s && k[i][1] > k[i - 1][1]) { const a = k[i - 1], b = k[i]; return a[0] + ((s - a[1]) * (b[0] - a[0])) / (b[1] - a[1]); }
    return Infinity;
  }
}

// --- nepřítel: šik 8000 jako ve scénách šiků, otočený čelem k hradbě, čelo na okraji terénu (xOkraj) ----------------
// Kusy jsou schované (k.skryt), dokud nevyjedou zpoza okraje. Jednotka nese oddil (voj / levé / pravé stracence).
export function postavNepritele(jezdci, xOkraj, seed = 1490) {
  const sik = sikPro(8000), st = postavSik(sik, jezdci, seed + 77);
  const r = rng(seed + 8000);
  const x0 = xOkraj;
  for (const j of st.jednotky) {
    j.nepritel = true;
    if (j.role === "korouhev") { j.znak = ZNAK_TURECKY || undefined; if (!ZNAK_TURECKY) j.barva = BARVA_TURECKA; }
    const jz = j.kusy.jezdec;
    if (jz.barvy !== null || !/J\d|Z1|Z4|Z6|Z7/.test(jz.typ)) jz.barvy = { kabat: KABAT_NEPRITELE[Math.floor(r() * 3)], nohavice: [0.22, 0.17, 0.13] };
    for (const k of Object.values(j.kusy)) {
      j.x0 = k.x; j.z0 = k.z;                  // poloha v šiku (čelo k +x), z ní místo v koloně
      k.x = x0 - k.x; k.z = -k.z; k.rot += Math.PI;   // otočený o 180°: čelo k −x, na okraji terénu
      k.px = k.x; k.pz = k.z; k.prot = k.rot; k.nep = true; k.skryt = true;
    }
  }
  return { kusy: st.kusy, jednotky: st.jednotky, x0 };
}

// --- útok ----------------------------------------------------------------------------------------------------------
// hradba = { x0, x1, z } (vnější líce: čelo, zadek, boky), zdroje = [{ zdroj, bod: [x, y, z], smer, od, vuz, strelec? }]
// (střílny vozů a houfnice; smer = natočení ven, od = odkdy stojí na místě – čas scénáře, vuz = index jednotky),
// okraj = x, kde před hradbou končí terén, tZadek = kdy je zavřený zadek hradby, vyska(x, z) = terén.
// Začátek útoku (tA, čas scénáře) se spočítá tak, aby stracence dorazily k zadku REZERVA_ZADKU s po jeho zavření.
export class Utok {
  constructor(nep, hradba, zdroje, { okraj, tZadek, vyska = null }) {
    this.nep = nep;
    this.H = hradba;
    this.zdroje = zdroje;
    this.okraj = okraj;
    this.vyska = vyska;
    this.skupiny = this.postavSkupiny();
    // Martin 2026-12-16: „ať se začnou rozdělovat a drolit až poté, co dostanou první salvu“ – šik jede sevřeně rovnou
    // na čelo, dokud na něj nevystřelí houfnice čela (100 m); teprve REAKCE s po salvě se dělí. Salva závisí na tA
    // (zdroj střílí, až stojí) a tA na cestách po salvě – dopočítá se to znovu, ustálí se hned na druhý pokus
    let tA = -Infinity;
    this.tSalva = null;
    for (let i = 0; i < 6; i++) {
      const tS = this.prvniSalva(tA);
      if (tS === this.tSalva) break;
      this.tSalva = tS;
      this.postavCesty(tS + REAKCE);
      tA = tZadek + REZERVA_ZADKU - this.kdyKZadku();
    }
    this.tA = tA;
    this.delka = Math.max(...this.skupiny.map((g) => g.plan.t)) + 10;
    this.kroky = this.popisKroku();
    this.blizko = [];                          // { skupina, od, trvani } – kdy byl hauf u vozů blíž než DOSAH (testy)
    this.restart();
  }
  // kdy (s od začátku útoku) je první jezdec stracenců za zadkem hradby (x < zadek) – bez rozvolnění (odhad)
  kdyKZadku() {
    for (let T = 0; T < 3000; T += KROK) {
      for (const g of this.skupiny) if (g.oddil !== "voj") for (const q of g.okraj) if (this.misto(g, q, T)[0] < this.H.x1) return T;
    }
    return 0;
  }
  // první krok palby (s od začátku útoku), ve kterém by z hradby někdo vystřelil, když tA je začátek útoku – podle
  // stejných pravidel jako krok(). Do té doby jede šik sevřeně (f = 1) klusem rovně k čelu, čelo šiku vyjíždí z okraje.
  prvniSalva(tA) {
    const XE = this.okraj, XF = this.H.x0, poz = (q, T) => [XE - V_KLUS * T + q.d, -q.j.z0];
    const blizko = (q, T) => this.kHradbe(...poz(q, T)) < DOSAH_MAX;
    // dřív nikdo nemůže být v dosahu: ani vůdci před čelem (d < 0)
    const dMin = Math.min(...this.skupiny.map((g) => Math.min(...g.okraj.map((q) => q.d))));
    for (let T = Math.max(KROK, Math.floor((XE - XF - DOSAH_MAX + dMin) / V_KLUS / KROK - 1) * KROK); XE - V_KLUS * T > XF; T += KROK) {
      const kand = [];
      for (const g of this.skupiny) {
        if (!g.okraj.some((q) => blizko(q, T))) continue;
        for (const q of g.jezdci) if (q.j.role !== "korouhev" && blizko(q, T)) kand.push(poz(q, T));
      }
      if (!kand.length) continue;
      for (const zd of this.zdroje) if (zd.od - tA <= T && kand.some(([x, z]) => Math.hypot(x - zd.bod[0], z - zd.bod[2]) < ZBRANE[zd.zdroj].dosah)) return T;
    }
    return (XE - XF - DOSAH) / V_KLUS;         // nestřílí-li nikdo, dělí se 50 m před čelem
  }

  // skupiny: dvě půlky voje a dvoje stracence; jezdec drží místo v šiku – hloubka d za čelem skupiny, stranou l
  // (vpravo od směru jízdy), poloha v šiku z postavSik (čelo k +x, vpravo +z). Čelo šiku vyjíždí z okraje terénu.
  postavSkupiny() {
    const voj = this.nep.jednotky.filter((j) => j.oddil === "voj");
    const zStred = (js) => js.reduce((a, j) => a + j.z0, 0) / js.length;
    const xCela = (js) => Math.max(...js.filter((j) => j.role !== "vudce").map((j) => j.x0));
    const skupiny = [];
    // stracence: v šiku vlevo (z < 0) jsou po otočení vpravo (+z)
    for (const [oddil, sg] of [["levé stracence", 1], ["pravé stracence", -1]]) {
      const js = this.nep.jednotky.filter((j) => j.oddil === oddil);
      skupiny.push({ jm: sg > 0 ? "strP" : "strL", oddil, sg, js, zc: zStred(js), xc: xCela(js) });
    }
    // voj ve dvou půlkách podle strany (po otočení), korouhevník a středový zástup střídavě. Martin 2026-12-14: na
    // příjezdu je to jeden voj (tři tělesa, ne čtyři) – půlky jedou vedle sebe a rozdělí se až po salvě
    const pul = [[], []];
    voj.forEach((j, i) => { const z = -j.z0; (z > 1e-6 || (Math.abs(z) <= 1e-6 && i % 2)) ? pul[1].push(j) : pul[0].push(j); });
    for (const [js, sg] of [[pul[1], 1], [pul[0], -1]]) skupiny.push({ jm: sg > 0 ? "vojP" : "vojL", oddil: "voj", sg, js, zc: zStred(js), xc: xCela(voj) });
    // místa v koloně
    for (const g of skupiny) {
      g.E = 0; g.f = 1;
      g.l0 = g.oddil === "voj" ? -g.zc : 0;    // střed voje (šev mezi půlkami) vůči středu půlky
      g.jezdci = g.js.map((j, i) => {
        const h = (i * 2654435761) >>> 0, n = (q) => (((h >>> q) & 1023) / 1023);
        return { j, kun: j.kusy.kun, jezdec: j.kusy.jezdec, d: g.xc - j.x0, l: j.z0 - g.zc,
          w1: 0.05 + 0.1 * n(0), w2: 0.04 + 0.09 * n(10), f1: 6.28 * n(5), f2: 6.28 * n(15), f3: 6.28 * n(20) };
      });
      g.hloubka = Math.max(...g.jezdci.map((q) => q.d));
      // obvod šiku (stačí na vzdálenost od hradby): první a poslední řady a krajní jezdec v každé řadě
      const rady = new Map();
      for (const q of g.jezdci) { const k = Math.round(q.d * 2); if (!rady.has(k)) rady.set(k, []); rady.get(k).push(q); }
      const okraj = new Set(g.jezdci.filter((q) => q.d < 1 || q.d > g.hloubka - 4));
      for (const r of rady.values()) { r.sort((a, b) => a.l - b.l); okraj.add(r[0]); okraj.add(r[r.length - 1]); }
      g.okraj = [...okraj];
    }
    return skupiny;
  }

  // cesty a jízdní plány: do tDel (s od začátku útoku) jede celý šik sevřeně klusem rovně z okraje terénu na čelo,
  // pak se stracence oddělí ven a objíždějí hradbu k zadku, půlky voje táhnou na čelo, podél něj a také kolem hradby.
  // Roh dělení leží tak, aby oblouk začínal přesně tam, kde je čelo v tDel. Cesta končí za okrajem terénu, až je za ním
  // celá kolona (i rozestoupená).
  postavCesty(tDel) {
    const H = this.H, XF = H.x0, XB = H.x1, Z = H.z, XE = this.okraj, sDel = V_KLUS * tDel;
    for (const g of this.skupiny) {
      const sg = g.sg, z0 = -g.zc, voj = g.oddil === "voj";
      // za rohem dělení – stracence: stočí se ven a napříč před čelem (od něj pryč) k rohu, podél boku k zadku, zkusí
      // zadek, ven, otočit a čekat za bokem (+x), pak zpátky za okraj; voj: na čelo, podél čela pod palbou, kolem
      // hradby, zkusí zadek a čeká za bokem
      const dal = voj
        ? [[XF + 45, sg * 30], [XF + 60, sg * (Z - 40)], [XF + 30, sg * (Z + 110)], [XB + 20, sg * (Z + 110)],
          [XB - 140, sg * (Z - 15)], [XB - 80, sg * 140], [XB - 105, sg * 40], [XB - 330, sg * 100], [XB - 430, sg * (Z - 10)],
          [XB - 250, sg * (Z + 150)], [XF + 300, sg * (Z + 160)]]
        : [[XF + 140, sg * (Z + 130)], [XB + 20, sg * (Z + 130)], [XB - 130, sg * (Z - 10)],
          [XB - 80, sg * 150], [XB - 100, sg * 40], [XB - 330, sg * 150], [XB - 420, sg * (Z + 80)], [XB - 230, sg * (Z + 260)],
          [XF + 300, sg * (Z + 280)]];
      g.polomery = voj ? [40, 40, 45, 70, 90, 70, 45, 70, 70, 80, 90] : [35, 80, 90, 70, 45, 70, 70, 80, 90];
      const sestav = (xc) => {
        const b = [[XE, z0], [xc, z0], ...dal], posledni = b[b.length - 1];
        b.push([XE + (1 + 0.8 * ROZ) * g.hloubka + NAHODA_MAX + 40, posledni[1] + sg * 10]);
        return b;
      };
      let xc = XE - sDel - 30;
      for (let i = 0; i < 60; i++) {
        const e = sDel - new Cesta(sestav(xc), g.polomery).u[0].l;
        if (Math.abs(e) < 1e-9) break;
        xc -= e;
      }
      g.body = sestav(xc);
      g.cesta = new Cesta(g.body, g.polomery);
      g.sDel = sDel;
      // dráha čela u lomových bodů cesty (nejbližší bod cesty po 2 m)
      g.s = g.body.map(([bx, bz]) => {
        let nej = 0, d = Infinity;
        for (let s = 0; s <= g.cesta.delka; s += 2) { const [x, z] = g.cesta.poz(s), e = Math.hypot(x - bx, z - bz); if (e < d) { d = e; nej = s; } }
        return nej;
      });
    }
    const str = this.skupiny.filter((g) => g.oddil !== "voj"), voj2 = this.skupiny.filter((g) => g.oddil === "voj");
    for (const g of str) g.plan = new Plan().jed(sDel, V_KLUS).jed(g.s[9], V_OBJEZD);
    // voj se po salvě zarazí, než stracence odjedou – kolem hradby jede ODSTUP s za nimi (stejnou cestou)
    const zaRohem = (g) => { for (let s = g.sDel; s < g.cesta.delka; s += 1) { const [x, z] = g.cesta.poz(s); if (x < XF && Math.abs(z) > Z) return s; } return g.cesta.delka; };
    const tStr = Math.max(...str.map((g) => g.plan.kdy(zaRohem(g))));
    for (const g of voj2) {
      const bez = new Plan().jed(sDel, V_KLUS).jed(g.s[2], V_KLUS).jed(g.s[11], V_OBJEZD);
      g.zaraz = Math.max(0, tStr + ODSTUP - bez.kdy(zaRohem(g)));
      g.plan = new Plan().jed(sDel, V_KLUS).stuj(tDel + g.zaraz).jed(g.s[2], V_KLUS).jed(g.s[11], V_OBJEZD);
    }
    this.tVoj = tDel + Math.min(...voj2.map((g) => g.zaraz));   // voj se po salvě znovu pohne
    // odtah: až voj zkusí zadek a je za bokem (všichni zjistili, že je zavřený i vzadu) – zpátky za okraj terénu
    const tOdtah = Math.max(...voj2.map((g) => g.plan.t)) + 15;
    for (const g of this.skupiny) g.plan.stuj(tOdtah).jed(g.cesta.delka, V_ODTAH);
    this.tOdtah = tOdtah;
    this.tDeleni = tDel;
    this.tObjezd = Math.max(...voj2.map((g) => g.plan.kdy(g.s[3])));
  }

  popisKroku() {
    return [
      { trvani: this.tSalva, popis: "Zatímco se zavírá zadek, zpoza okraje krajiny vyjede nepřítel – šik 8000 jezdců pod tureckou korouhví (voj 5000, dvoje stracence po 1500) – a táhne sevřeně rovnou na čelo hradby." },
      { trvani: this.tVoj - this.tSalva, popis: "Na 100 m na šik vypálí houfnice z čela hradby. Teprve po této salvě se stracence oddělí a objíždějí hradbu po bocích k zadku – kdo je pod palbou, rozvolňuje se. Voj se zarazí a rozdělí na dvě půlky." },
      { trvani: this.tObjezd - this.tVoj, popis: "Půlky voje táhnou na čelo. Jsou u vozů blíž než 50 m – z hradby na té straně střílejí střelci na vozech, hákovnice a houfnice. Zasažení koně padají, šik se pod palbou rozvolňuje a voj od čela upustí." },
      { trvani: this.tOdtah - this.tObjezd, popis: "Voj objíždí hradbu také; stracence a pak i voj zkoušejí vskočit v zadek, i tam se po nich střílí." },
      { trvani: this.delka - this.tOdtah, popis: "Hradba je zavřená i vzadu – rozvolnění nepřátelé odtáhnou zpátky za okraj krajiny." },
    ];
  }

  restart() {
    this.r = rng(4410);
    this.tKrok = 0;                            // poslední pevný krok (s od začátku útoku)
    this.tVyk = 0;                             // kdy byly naposledy spočítané polohy kusů
    this.udalosti = [];                        // čekající výstřely a zásahy { t, ... } podle času
    this.vystrely = [];
    this.pocetRan = 0;
    this.blizko = [];
    for (const g of this.skupiny) { g.E = 0; g.f = 1; g.palba = -Infinity; g.blizko = null; for (const q of g.jezdci) { delete q.cil; delete q.pad; } }
    for (const z of this.zdroje) z.pripraven = z.od - this.tA;   // střílí, až vůz stojí (houfnice je na místě)
    // do začátku útoku schovaní na svém místě v koloně za okrajem terénu
    for (const g of this.skupiny) for (const q of g.jezdci) {
      const [x, z, rot] = this.misto(g, q, 0);
      for (const k of [q.kun, q.jezdec]) {
        k.px = x; k.pz = z; k.prot = rot; k.ujeto = 0; k.py = this.vyska ? this.vyska(x, z) : 0;
        k.skryt = true; k.stoji = false;
        delete k.padl; delete k.naklon; delete k.sklon; delete k.rana;
      }
    }
  }

  // místo jezdce q skupiny g v čase t (s od začátku útoku) → [x, z, natočení]
  misto(g, q, t) {
    const f = g.f, fd = 1 + (f - 1) * 0.8, fl = 1 + (f - 1) * 0.6, a = ((f - 1) / ROZ) * NAHODA_MAX;
    const sf = g.plan.s_(t), s = sf - q.d * fd - a * Math.sin(q.w1 * t + q.f1);
    // do šířky se rozestupuje od středu svého tělesa – půlky voje, dokud jedou vedle sebe, od středu voje (ne do sebe),
    // za rohem dělení pozvolna (ODDELENI m) od svého
    const l0 = g.l0 * plynule((g.sDel + ODDELENI - s) / ODDELENI);
    const [x, z, tx, tz] = g.cesta.poz(s), l = l0 + (q.l - l0) * fl + a * Math.sin(q.w2 * t + q.f2);
    return [x - tz * l, z + tx * l, Math.atan2(-tz, tx) + ((f - 1) / ROZ) * 0.35 * Math.sin(q.w1 * 1.7 * t + q.f3)];
  }
  // vzdálenost bodu od vnějšího líce hradby (obdélník vozů)
  kHradbe(x, z) {
    const H = this.H;
    return Math.hypot(Math.max(H.x1 - x, 0, x - H.x0), Math.max(Math.abs(z) - H.z, 0));
  }

  // pevný krok v čase T (s od začátku útoku): kdo je blízko, rozvolnění, výstřely a zásahy
  krok(T) {
    const r = this.r, kandidati = [];
    // úspora: kdo byl při posledním vykreslení (čas tVyk) tak daleko, že by do T nedojel ani nejvyšší rychlostí
    // (V_MAX), u hradby být nemůže – na výsledku to nic nemění (stejné při každé rychlosti přehrávání)
    const rezerva = DOSAH_MAX + 2 + V_MAX * Math.max(0, T - this.tVyk), mozna = (q) => this.kHradbe(q.kun.px, q.kun.pz) < rezerva;
    const naMuske = new Set();                 // skupiny, po kterých se v tomto kroku střílí
    for (const g of this.skupiny) {
      let dmin = Infinity;
      for (const q of g.okraj) if (!q.cil && mozna(q)) { const [x, z] = this.misto(g, q, T); dmin = Math.min(dmin, this.kHradbe(x, z)); }
      if (dmin < DOSAH) {                      // u vozů blíž než 50 m (testy)
        if (!g.blizko) { g.blizko = { skupina: g.jm, od: this.tA + T, trvani: 0 }; this.blizko.push(g.blizko); }
        g.blizko.trvani += KROK;
      } else g.blizko = null;
      // jezdci v dosahu nejdalší zbraně (houfnice): živí jezdci skupiny u hradby
      if (dmin < DOSAH_MAX) for (const q of g.jezdci) {
        if (q.cil || q.j.role === "korouhev" || !mozna(q)) continue;
        const [x, z] = this.misto(g, q, T);
        if (this.kHradbe(x, z) < DOSAH_MAX) kandidati.push({ q, g, x, z });
      }
    }
    // pod palbou je hauf, po kterém se střílelo v posledních POD_PALBOU s – tak dlouho se rozvolňuje
    const rozvolni = () => {
      for (const g of this.skupiny) {
        if (naMuske.has(g)) g.palba = T;
        if (T - g.palba <= POD_PALBOU) g.E += KROK;
        g.f = 1 + ROZ * (1 - Math.exp(-g.E / TAU));
      }
    };
    if (!kandidati.length) { rozvolni(); return; }
    // mřížka kandidátů po 25 m; obdélník kolem nich (zdroje dál než DOSAH nestřílí)
    const C = 25, m = new Map(), klic = (i, k) => (i + 4096) * 8192 + k + 4096;
    let bx0 = Infinity, bx1 = -Infinity, bz0 = Infinity, bz1 = -Infinity;
    for (const c of kandidati) {
      const k = klic(Math.floor(c.x / C), Math.floor(c.z / C));
      if (!m.has(k)) m.set(k, []);
      m.get(k).push(c);
      bx0 = Math.min(bx0, c.x); bx1 = Math.max(bx1, c.x); bz0 = Math.min(bz0, c.z); bz1 = Math.max(bz1, c.z);
    }
    const vDosahu = (x, z, D) => {
      const out = [], cx = Math.floor(x / C), cz = Math.floor(z / C), n = Math.ceil(D / C);
      for (let a = -n; a <= n; a++) for (let b = -n; b <= n; b++) {
        const bunka = m.get(klic(cx + a, cz + b));
        if (bunka) for (const c of bunka) if (!c.q.cil && Math.hypot(c.x - x, c.z - z) < D) out.push(c);
      }
      return out;
    };
    for (const zd of this.zdroje) {
      if (zd.pripraven > T) continue;
      const [x, , z] = zd.bod, w = ZBRANE[zd.zdroj], D = w.dosah;
      if (x < bx0 - D || x > bx1 + D || z < bz0 - D || z > bz1 + D) continue;
      const v = vDosahu(zd.bod[0], zd.bod[2], D);
      if (!v.length) continue;
      const cil = v[Math.floor(r() * v.length)], ts = T + r() * KROK, rana = ++this.pocetRan;
      naMuske.add(cil.g);
      zd.pripraven = ts + w.prebiti[0] + r() * (w.prebiti[1] - w.prebiti[0]);
      this.udalosti.push({ t: ts, vystrel: { bod: zd.bod, smer: zd.smer, zdroj: zd.zdroj, vuz: zd.vuz, strelec: zd.strelec, cil: cil.q.kun, vzdalenost: Math.hypot(cil.x - zd.bod[0], cil.z - zd.bod[2]), rana } });
      const zasazeni = [];
      if (w.broky) { for (const c of vDosahu(cil.x, cil.z, 4)) if (zasazeni.length < 3 && r() < w.zasah) zasazeni.push(c); }
      else if (r() < w.zasah) zasazeni.push(cil);
      // zásah: jezdec padne o chvilku později; všechno náhodné se určí hned (stejně při každé rychlosti přehrávání)
      for (const c of zasazeni) { c.q.cil = true; this.pripravPad(c, ts + 0.15, rana); this.udalosti.push({ t: ts + 0.15, zasah: c.q }); }
    }
    this.udalosti.sort((a, b) => a.t - b.t);
    rozvolni();
  }

  // stav v čase scénáře t; výstřely (k dýmu) přidá do vystrely
  update(t, vystrely) {
    const T = t - this.tA;
    if (T < 0) return;
    while (this.tKrok + KROK <= T + 1e-9) { this.tKrok += KROK; this.krok(this.tKrok); }
    while (this.udalosti.length && this.udalosti[0].t <= T) {
      const u = this.udalosti.shift();
      if (u.vystrel) vystrely.push({ ...u.vystrel, t: this.tA + u.t });
      else { u.zasah.kun.padl = u.zasah.jezdec.padl = this.tA + u.t; u.zasah.kun.rana = u.zasah.jezdec.rana = u.zasah.pad.rana; }
    }
    const vy = this.vyska;
    for (const g of this.skupiny) for (const q of g.jezdci) {
      const kun = q.kun, jz = q.jezdec;
      if (kun.padl !== undefined) { this.pad(q, T); continue; }
      const [x, z, rot] = this.misto(g, q, T);
      const d = Math.hypot(x - kun.px, z - kun.pz) * (kun.skryt ? 0 : 1);
      const skryt = x > this.okraj;           // za okrajem terénu (před vyjetím a po odjezdu) není vidět
      kun.px = jz.px = x; kun.pz = jz.pz = z; kun.prot = jz.prot = rot;
      kun.py = jz.py = vy ? vy(x, z) : 0;
      kun.ujeto += d; jz.ujeto += d;
      kun.skryt = jz.skryt = skryt;
    }
    this.tVyk = T;
  }

  // zásah: jezdec padne v čase ts; místo pádu podle šiku v tom okamžiku
  pripravPad(c, ts, rana) {
    const q = c.q, [x, z, rot] = this.misto(c.g, q, ts), r = this.r;
    q.pad = { ts, x, z, rot, rana, strana: r() < 0.5 ? 1 : -1, otoc: (r() - 0.5) * 0.5, dx: 1.1 + 0.6 * r(), dz: 2.5 + 0.4 * r() };
  }
  // kůň se vzepne a padne na bok, jezdec spadne vedle na záda (v čase T od začátku útoku)
  pad(q, T) {
    const p = q.pad, u = T - p.ts, kun = q.kun, jz = q.jezdec, vy = this.vyska;
    const c = Math.cos(p.rot), s = Math.sin(p.rot);
    const svet = (lx, lz) => [p.x + lx * c + lz * s, p.z - lx * s + lz * c];
    const zem = vy ? vy(p.x, p.z) : 0;
    // vzepětí kolem zadních kopyt, pak pád na bok
    const b = u < T_VZEP ? VZEP * plynule(u / T_VZEP) : VZEP * (1 - plynule((u - T_VZEP) / T_PAD));
    const e = plynule((u - T_VZEP) / T_PAD);
    const [kx, kz] = svet(PATA * (1 - Math.cos(b)), 0);
    kun.px = kx; kun.pz = kz; kun.prot = p.rot; kun.py = zem - PATA * Math.sin(b) + BOK_KONE * e;
    kun.sklon = b; kun.naklon = p.strana * (Math.PI / 2) * e; kun.stoji = true; kun.skryt = false;
    // jezdec: při vzepětí v sedle, pak na záda vedle koně (za jeho hřbetem – nohy koně jsou na druhé straně)
    const [lx, lz] = svet(p.dx, p.strana * p.dz);
    jz.px = kx + (lx - kx) * e; jz.pz = kz + (lz - kz) * e;
    jz.prot = p.rot + p.otoc * e;
    jz.py = kun.py * (1 - e) + (zem + ZADA) * e - (u < T_VZEP ? 0 : BOK_KONE * e * (1 - e));
    jz.sklon = b + (Math.PI / 2 - b) * e; jz.naklon = 0; jz.stoji = true; jz.skryt = false;
    if (u >= T_VZEP + T_PAD) { kun.sklon = 0; jz.sklon = Math.PI / 2; kun.naklon = p.strana * (Math.PI / 2); jz.py = zem + ZADA; kun.py = zem + BOK_KONE; }
  }
}
