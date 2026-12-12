// „Jiné šikování vuzuov“: tisíc vozů ve čtyřech řadách (krajní 300, prostřední 200 – „puoldruhéhokrát“), u každého
// vozu 16–22 lidí (jako ve Vlčkově Heerzugu), osm korouhví u určených vozů, kopáči před řadami, na placu koně jízdních
// a dva haufce s hejtmany. Hradba se zavírá (Martin 2026-12-12, odvozeno z Vlčka): čela krajních řad se stočí k sobě
// a zavřou předek, posledních 50 vozů krajních řad „nazad ostavených k zavření“ zavře zadek. Vůz dojede se zápřahem,
// kam to jde, koně se vypřáhnou a na místo vůz dotlačí jeho lidé – vozy stojí korba ke korbě, kola se nepřekrývají.
// Prostřední řady se stejně zavřou do placu a koně od všech vozů se odvedou na plac – stojí v ohradě z vozů (Martin
// podle Heerlageru v Hausbuchu). Zadek placu zůstane otevřený, dokud koně nejsou uvnitř. Lidé krajních řad se pak
// sejdou do haufců „jako po stu“ za vozy. Čistý JS.

import { rng, nahodnaSrst, SESTAVA, RYCHLOST, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT, vzoryHoufcu } from "../vlckuv-heerzug/vojsko.js";
import { vyrobce } from "./rad.js";
import { postavPesi } from "./pesi.js";

const R = SESTAVA.rozestup;                               // 15 m na vůz na pochodu (jako Vlčkův Heerzug)
const KOPACI = ["pechota_sekernik_O3", "pechota_muz_O5"];
const LIDI = [16, 22];                                    // lidí u vozu (Martin: jako v Heerzugu)
const NA_HAUFEC = 5;                                      // vozů na haufec „jako po stu“ (5 × asi 19 lidí) – odhad
const KONI = 300, PACHOLAT = 30;                          // odhad
const BILA = "#f2efe6", CERNA = "#1f1c1a";                // korouhve „najlépe jest bílých a černých“

// --- tvar hradby a placu ----------------------------------------------------------------------------------------
// Martin 2026-12-12: kola se nepřekrývají, jinak vozy natěsno – korba ke korbě. Dělový vůz má korbu ±2,4 m,
// proutěný ±2,025 m (po vnější okraj kol), půlšířka i s koly asi 1,4 m.
const KORBA = { delovy: 2.4, proutenny: 2.025 }, SIRKA = 1.4, SPARA = 0.05;
const R_KRAJ = 2 * KORBA.delovy + SPARA;
// Krajní řada má o 100 vozů víc než prostřední: 50 vpředu a 50 vzadu z každé strany zavře předek i zadek, takže
// krajní řady stojí 50 vozů od středu. Prostřední řady v třetinách (odhad).
const W2 = 50 * R_KRAJ;                                   // m – krajní řady od středu
const ZM = W2 / 3;                                        // m – prostřední řady od středu (odhad)
// řady táhnou rovnou v rozestupech, v jakých se hradba zavře (Martin 2026-12-12: nerozjíždět se)
export const RADY = [
  { jm: "krajní levá", z: -W2, vozu: 300, druh: "delovy", posun: 0 },
  { jm: "prostřední levá", z: -ZM, vozu: 200, druh: "proutenny", posun: 50 },
  { jm: "prostřední pravá", z: ZM, vozu: 200, druh: "proutenny", posun: 50 },
  { jm: "krajní pravá", z: W2, vozu: 300, druh: "delovy", posun: 0 },
];
const OBLOUK = 8;                                         // m – poloměr zatáčky v rohu
const XR = OBLOUK + 8, XRP = XR - 25;                     // roh předku hradby (krajní čela v x = 0) a placu
const S_POTAHEM = 10.5;                                   // m – kam vůz dojede se zápřahem (koně až k zádi vozu před ním)
// Martin 2026-12-12: v kroku jako pochod v „Haufech u vozů“, zapřažené vozy v pochodových rozestupech (R) a k vozu
// před sebou dojedou, až ten stojí; celé zavření trvá skoro hodinu, zrychlit jde tlačítkem
const V_JIZDA = RYCHLOST, V_KONE = RYCHLOST, V_TLAK = 0.7; // m/s
const T_VYPREZ = 3, T_LIDE = 3;                           // s – vypřažení, přeskupení lidí
const T_STOJI = 6, T_HAUFCI = 20, T_HOTOVO = 10, T_KOPACI = 30;
const TELO = 5.3;                                         // m – střed spřežení před počátkem modelu (koně x 3,3–7,3)
const T_OTOC = 4;                                         // s – spřežení se otočí
const ROZ_TYMU = 6;                                       // m – spřežení za sebou v proudu na plac
const NA_PLACU = 14;                                      // vozů zadku placu se postaví hned, zbytek čeká jako brána
const DRZET = -24;                                        // m – brána placu čeká za rohem, vypřažená; dotlačí ji lidé
const plynule = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const otoc = (a, b, u) => a + ((((b - a + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) - Math.PI) * plynule(u);
// dráha v rohu: po z = Z ke +x, v rohu xr oblouk o poloměru OBLOUK dovnitř (ke středu), pak rovně ke středu;
// s = 0 na začátku oblouku → [x, z, natočení]; sg = strana (+1 vpravo, −1 vlevo)
function naDraze(s, xr, Z, sg) {
  const r = OBLOUK, A = (Math.PI / 2) * r;
  if (s <= 0) return [xr - r + s, Z, 0];
  if (s < A) { const f = s / r; return [xr - r + r * Math.sin(f), Z - sg * r + sg * r * Math.cos(f), sg * f]; }
  return [xr, Z - sg * r - sg * (s - A), (sg * Math.PI) / 2];
}
// obdélník vozu (pul = půldélka korby i s půlkou spáry) a mezera mezi dvěma obdélníky (< 0 = v sobě)
const obd = ([x, z, th], pul) => ({ x, z, u: [Math.cos(th), -Math.sin(th)], v: [Math.sin(th), Math.cos(th)], a: pul, b: SIRKA });
function mezera(p, q) {
  let max = -Infinity;
  for (const n of [p.u, p.v, q.u, q.v]) {
    const d = Math.abs((q.x - p.x) * n[0] + (q.z - p.z) * n[1]);
    const rp = p.a * Math.abs(p.u[0] * n[0] + p.u[1] * n[1]) + p.b * Math.abs(p.v[0] * n[0] + p.v[1] * n[1]);
    const rq = q.a * Math.abs(q.u[0] * n[0] + q.u[1] * n[1]) + q.b * Math.abs(q.v[0] * n[0] + q.v[1] * n[1]);
    max = Math.max(max, d - rp - rq);
  }
  return max;
}
// kruh jedné řady: kde na dráze skončí vozy (od středu ven, natěsno i v oblouku) a roh zadku (zadní vozy těsně
// k poslednímu vozu boku); zadní vozy stojí jako prvních několik předních, jen na dráze od rohu zadku
function kruh(Z, korba, predni, zadni, xr) {
  const pul = korba + SPARA / 2, Rv = 2 * pul;
  const rozestav = (Z, n) => {
    const s = [(Math.PI / 2) * OBLOUK + Z - OBLOUK - Rv / 2];   // čela obou stran se potkají uprostřed
    for (let i = 1; i < n; i++) {
      const p = obd(naDraze(s[i - 1], 0, Z, 1), pul);
      let x = s[i - 1] - Rv;
      while (mezera(obd(naDraze(x, 0, Z, 1), pul), p) < -1e-9) x -= 0.01;
      s.push(x);
    }
    return s;
  };
  const s = rozestav(Z, predni);
  const bok = [1, 2, 3, 4].map((k) => obd([xr - OBLOUK + s[predni - k], Z, 0], pul));
  const vSobe = (roh) => { for (let k = Math.max(0, zadni - 6); k < zadni; k++) { const q = obd(naDraze(s[k], roh, Z, 1), pul); if (bok.some((b) => mezera(q, b) < -1e-9)) return true; } return false; };
  let xz = xr - OBLOUK + s[predni - 1] + 2;
  while (vSobe(xz)) xz -= 0.01;
  return { s, xr, xz, R: Rv, predni, zadni };
}
const KRUH = { krajni: kruh(W2, KORBA.delovy, 250, 50, XR), prostredni: kruh(ZM, KORBA.proutenny, 180, 20, XRP) };
const XZ = KRUH.krajni.xz, XZP = KRUH.prostredni.xz;      // roh zadku hradby a placu
// cesty koní na plac (|z|, vlevo se zrcadlí): stání v uličce mezi krajní a prostřední řadou, dvě stezky uličkou
// dozadu, kolem posledního vozu boku placu (před čekajícím zadkem placu) a otevřeným zadkem dovnitř
const P = [ZM + 26, ZM + 21];                             // stezky uličkou (0 vnější, 1 vnitřní)
const XC = [XZP - 14.5, XZP - 9];                         // kde stezky zahnou dovnitř
const WK = [ZM - 15.3, ZM - 11.8];                        // stezky placem dopředu (po zahnutí se pořadí prohodí)
const FS = [ZM + 36, ZM + 42];                            // stání koní od předku hradby (vzadu v uličce)
const SW = (W2 + ZM) / 2;                                 // stání koní od boku (±4 m)
const XRW = XZ + 20, XRL = XZ + 25;                       // stání a stezka koní od zadku hradby
const SLOUPCU = 12;                                       // na placu: řady po 20 m, sloupce po 3,5 m od |z| = 21,5
const naPlac = (j) => [XRP - 22 - 20 * Math.floor(j / SLOUPCU), 21.5 + 3.5 * (j % SLOUPCU)];

// trasa spřežení: časované body (střed koní), natočení podle směru, otáčí se plynule
class Trasa {
  constructor(t0, x, z, th) { this.k = [{ t: t0, x, z, th, h: th }]; }
  get posledni() { return this.k[this.k.length - 1]; }
  get konec() { return this.posledni.t; }
  jdi(x, z) {
    const p = this.posledni, d = Math.hypot(x - p.x, z - p.z);
    if (d > 1e-6) this.k.push({ t: p.t + d / V_KONE, x, z, th: Math.atan2(-(z - p.z), x - p.x) });
    return this;
  }
  cekej(t) { const p = this.posledni; if (t > p.t) this.k.push({ t, x: p.x, z: p.z, th: p.th }); return this; }
  hotovo(thKonec) {
    for (let j = 1; j < this.k.length; j++) { const a = this.k[j - 1], b = this.k[j]; b.h = otoc(a.h, b.th, (b.t - a.t) / T_OTOC); }
    this.thKonec = thKonec ?? this.posledni.th;
    return this;
  }
  poloha(t) {
    const k = this.k, z = this.posledni;
    if (t >= z.t) return [z.x, z.z, otoc(z.h, this.thKonec, (t - z.t) / T_OTOC)];
    let j = 1;
    while (k[j].t <= t) j++;
    const a = k[j - 1], b = k[j], u = (t - a.t) / (b.t - a.t);
    return [a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u, otoc(a.h, b.th, (t - a.t) / T_OTOC)];
  }
  prechod(X) {                                           // kdy trasa poprvé překročí x = X směrem dopředu
    for (let j = 1; j < this.k.length; j++) { const a = this.k[j - 1], b = this.k[j]; if (a.x < X && b.x >= X) return a.t + ((X - a.x) / (b.x - a.x)) * (b.t - a.t); }
    return -Infinity;
  }
}

class Zavirani {
  constructor(st) {
    this.vlastni = true;
    this.ujeto = 0;                                       // kamera stojí
    this.pauza = 6;
    this.vystrely = [];
    this.vyska = st.vyska || null;
    this.kusy = st.kusy;
    const t2 = (this.t2 = T_STOJI);
    // vozy po řadách (index jednotky → w): přední vozy jedou rohem předku a bokem, zadní rohem zadku
    this.vozy = st.jednotky.map((j, n) => {
      if (j.druh !== "vuz") return null;
      const q = st.rady.find((r) => r.jm === j.rada), sg = Math.sign(q.z), krajni = q.vozu === 300, K = krajni ? KRUH.krajni : KRUH.prostredni;
      const predni = j.i < K.predni, roh = predni ? K.xr : K.xz;
      const w = { n, kusy: j.kusy, x: j.kusy.vuz.x, q, sg, i: j.i, krajni, predni, Z: q.z, roh, R: K.R };
      w.sFin = predni ? K.s[j.i] : K.s[j.i - K.predni];
      w.s0 = w.x - (roh - OBLOUK);
      w.pre = w.sFin - (S_POTAHEM - K.R);                 // sem dojede se zápřahem, zbytek dotlačí lidé
      return w;
    });
    this.rady = st.rady.map((q) => this.vozy.filter((w) => w && w.q === q).sort((a, b) => a.i - b.i));
    const P0 = KRUH.prostredni.predni;                   // první vůz zadku placu
    for (const rada of this.rady) rada.forEach((w, n) => {
      w.pred = n > 0 ? rada[n - 1] : null;
      if (w.pred && w.pred.roh === w.roh) w.pre = w.pred.sFin - S_POTAHEM;   // i v oblouku jen po záď předchozího
      // brána placu: posledních šest vozů zadku placu dojede za roh v pochodových rozestupech a vypřáhne se tam
      if (!w.krajni && w.i >= P0 + NA_PLACU) { w.brana = true; w.pre = DRZET - R * (w.i - P0 - NA_PLACU); }
    });
    const V = this.vozy.filter(Boolean);
    // vůz jede v kroku za předchozím v pochodovém rozestupu; když předchozího vypřahají a tlačí, dojede až k němu
    const volne = (w, t) => (w.tRel !== undefined && t >= w.tRel ? w.sRel + V_JIZDA * (t - w.tRel) : w.s0 + V_JIZDA * (t - t2));
    const plan = (w) => {
      const p = w.pred;
      let tU = w.tRel !== undefined ? w.tRel + (w.pre - w.sRel) / V_JIZDA : t2 + (w.pre - w.s0) / V_JIZDA;
      if (p && p.roh === w.roh) {
        w.sDoj = Math.min(volne(w, p.tU), w.pre, p.pre - R);
        const tTlak = w.pre + S_POTAHEM <= p.pre ? p.tU : p.tTlak + (w.pre + S_POTAHEM - p.pre) / V_TLAK;
        tU = Math.max(tU, p.tU + (w.pre - w.sDoj) / V_JIZDA, tTlak);
      }
      w.tU = tU;
      w.tTlak = w.tU + T_VYPREZ;                          // odkdy ho tlačí lidé
      w.tFin = w.tTlak + (w.sFin - w.pre) / V_TLAK;
    };
    // první vůz zadku čeká za posledním vozem boku; až ten stojí, jede dál odtud, kde čekal (nepřeskočí)
    const zaBokem = (w, tRel) => {
      const p = w.pred, xp = this.pozNaDraze(p, p.sFin)[0];
      w.tRel = tRel;
      w.sRel = Math.min(w.s0 + V_JIZDA * (tRel - t2), w.pre, xp - (w.roh - OBLOUK) - R);
    };
    for (const rada of this.rady) for (const w of rada) {
      if (!w.predni && w.pred.predni) zaBokem(w, w.pred.tFin);
      plan(w);
    }

    // --- koně ---------------------------------------------------------------------------------------------------
    // spřežení se vypřáhne, jakmile vůz dojede se zápřahem; trasa jde od středu koní před vozem
    const vypreh = (w) => {
      const [x, z, th] = this.pozNaDraze(w, w.pre + TELO);   // koně jdou po dráze před vozem
      return new Trasa(w.tU + T_VYPREZ / 2, x, z, th);
    };
    const prostredni = V.filter((w) => !w.krajni && w.predni), boky = prostredni.filter((w) => w.sFin < 0);
    // prostřední řady: koně rovnou dovnitř placu – od předku dvě řady za předkem, od boků podél boku
    const bx = boky.map((w) => this.pozNaDraze(w, w.sFin)[0]), bx0 = Math.min(...bx), bx1 = Math.max(...bx);
    for (const w of prostredni) {
      const tr = vypreh(w), rad = w.i % 2, b = tr.posledni;   // napřed kolmo od řady, ať nezavadí o sousední vůz
      if (w.sFin >= 0) tr.jdi(b.x, w.sg * Math.min(Math.abs(b.z), ZM - 4)).jdi(XRP - 6, w.sg * Math.min(Math.abs(b.z), ZM - 4)).jdi(XRP - (rad ? 13.5 : 9), w.sg * (2 + 3.2 * w.i)).hotovo(Math.PI);
      else {
        const xf = this.pozNaDraze(w, w.sFin)[0], x = XZP + 12 + ((xf - bx0) * (XRP - 8 - XZP - 12)) / (bx1 - bx0);   // vždy před koňmi
        tr.jdi(b.x, w.sg * (ZM - 4.5)).jdi(x, w.sg * (ZM - (rad ? 5.3 : 8.3))).hotovo(0);
      }
      w.trasa = tr;
    }
    // krajní řady: koně počkají v uličce (od předku vzadu u placu, od boku u svého vozu, od zadku za zadkem placu)
    // a pak jdou na plac
    const krajni = V.filter((w) => w.krajni || w.brana), bk = krajni.filter((w) => w.krajni && w.predni && w.sFin < 0);
    const kx = bk.map((w) => this.pozNaDraze(w, w.sFin)[0]), kx0 = Math.min(...kx), kx1 = Math.max(...kx);
    for (const w of krajni) {
      const tr = (w.trasa = vypreh(w)), b = tr.posledni;
      if (w.brana) { w.cesta = "brana"; tr.jdi(b.x, w.sg * (ZM - 5)); }   // koně brány počkají vedle vozu
      else if (!w.predni) { w.cesta = "zadek"; tr.jdi(XZ + 7, w.sg * Math.min(Math.abs(b.z), W2 - 4.8)).jdi(XRW, tr.posledni.z); }   // z rohu šikmo dovnitř
      else if (w.sFin >= 0) {                             // od předku: uličkou mezi předky dozadu
        const f = w.i % 2, x = XZP + 12 + 7 * Math.floor(w.i / 2);
        w.cesta = "ulicka";
        const z1 = w.sg * Math.min(Math.abs(b.z), W2 - 4);          // z oblouku napřed dovnitř, ne proti vozům boku
        tr.jdi(b.x, z1).jdi(XR - 13, z1).jdi(XR - 13, w.sg * FS[f]).jdi(x, w.sg * FS[f]);
      } else {
        const xf = this.pozNaDraze(w, w.sFin)[0], x = XZ + 32 + ((xf - kx0) * (kx1 - XZ - 32)) / (kx1 - kx0);
        w.cesta = "ulicka";
        tr.jdi(b.x, w.sg * (W2 - 4.5)).jdi(x, w.sg * (SW + (w.i % 2 ? 4 : -4)));
      }
      w.pripraven = tr.konec;
    }
    // proud na plac: zadek placu je otevřený, až stojí poslední vůz boku placu a zadek placu čeká za rohem
    let tBrana = 0;
    for (const w of V) if (!w.krajni && (w.i === P0 + NA_PLACU - 1 || w.brana)) tBrana = Math.max(tBrana, w.brana ? w.tU : w.tFin);
    this.tBrana = tBrana += 0.2;
    const dt = ROZ_TYMU / V_KONE;
    let tZavrit = tBrana;
    for (const sg of [-1, 1]) {
      // vzdálenost od stání po místo, kde se stezka f stáčí do placu
      const k = krajni.filter((w) => w.sg === sg).map((w) => {
        const b = w.trasa.posledni, az = Math.abs(b.z), d = [];
        if (w.cesta === "zadek") d[0] = (XRL - XRW) + Math.abs(az - WK[0]) + (XC[0] - XRL);
        else if (w.cesta === "brana") d[0] = Math.abs(az - WK[0]) + (XC[0] - b.x);
        else for (const f of b.x > XC[1] + 1 ? [0, 1] : [0]) d[f] = Math.abs(az - P[f]) + Math.abs(b.x - XC[f]) + (P[f] - WK[f]);
        return { w, d };
      }).sort((a, b) => a.w.pripraven + a.d[0] / V_KONE - (b.w.pripraven + b.d[0] / V_KONE));
      const volno = [tBrana, tBrana + dt / 2];
      for (const o of k) {
        let nej = null;
        o.d.forEach((d, f) => { if (d === undefined) return; const m = Math.max(o.w.pripraven + d / V_KONE, volno[f]); if (!nej || m < nej.m) nej = { m, f }; });
        Object.assign(o, nej);
        volno[o.f] = o.m + dt;
      }
      k.sort((a, b) => a.m - b.m).forEach((o, j) => {
        const { w, f } = o, tr = w.trasa, b = tr.posledni, [xt, zt] = naPlac(j);
        tr.cekej(o.m - o.d[f] / V_KONE);
        if (w.cesta === "zadek") tr.jdi(XRL, b.z).jdi(XRL, sg * WK[0]);
        else if (w.cesta === "brana") tr.jdi(b.x, sg * WK[0]);
        else tr.jdi(b.x, sg * P[f]).jdi(XC[f], sg * P[f]).jdi(XC[f], sg * WK[f]);
        tr.jdi(xt - 3.5, sg * WK[f]).jdi(xt - 3.5, sg * zt).jdi(xt, sg * zt).hotovo(0);
        tZavrit = Math.max(tZavrit, tr.prechod(XZP + 8));
      });
    }
    // brána placu: až jsou koně uvnitř, lidé dotlačí její vozy (všechny naráz, v rozestupech) a zavřou plac
    this.tZavrit = tZavrit += 0.5;
    for (const w of V) if (w.brana) { w.tTlak = tZavrit; w.tFin = tZavrit + (w.sFin - w.pre) / V_TLAK; }
    // koně od zadku placu do zadní části placu
    for (const w of V.filter((w) => !w.krajni && !w.predni && !w.brana)) {
      const tr = (w.trasa = vypreh(w)), b = tr.posledni, j = w.i - P0;
      const xt = XZP + 31 - 6 * Math.floor(j / 6), zt = w.sg * (2 + 3.5 * (j % 6));
      const z1 = w.sg * Math.min(Math.abs(b.z), ZM - 3.05);         // z rohu šikmo dovnitř
      tr.jdi(XZP + 7, z1).jdi(XZP + 7, zt).jdi(xt, zt).hotovo(0);
    }
    this.tKone = Math.max(...V.map((w) => w.trasa.konec)) + T_OTOC;

    // kroky
    const konecPredku = Math.max(...V.filter((w) => w.predni).map((w) => w.tFin));
    const konecZadku = Math.max(konecPredku, tZavrit, ...V.filter((w) => w.krajni && !w.predni).map((w) => w.tFin));
    this.tH = Math.max(konecZadku, ...V.map((w) => w.tFin)) + 0.5;
    const tHaufci = Math.max(T_HAUFCI, this.tKone - this.tH);
    this.kroky = [
      { trvani: T_STOJI, popis: "Tisíc vozů ve čtyřech řadách, krajní „puoldruhéhokrát“ delší než prostřední, „aby se zavříti mohl předek i zadek“; u každého vozu jeho lidé." },
      { trvani: konecPredku - t2, popis: "Předek: čela krajních řad se stočí k sobě, „aby jeden na druhého korúhev hleděl … aby rovně vozy zavřeli“, a stejně se zavře předek placu. Vůz dojede se zápřahem, koně se vypřáhnou a vůz dotlačí jeho lidé." },
      { trvani: konecZadku - konecPredku, popis: "Zadek: vozy, „kteříž nazad ostaveni k zavření budú“, zavřou zadek. Koně od všech vozů se odvedou na plac mezi prostřední řady." },
      { trvani: this.tH - konecZadku, popis: "Prostřední řady zavřou plac i vzadu – koně stojí v ohradě z vozů." },
      { trvani: tHaufci, popis: "Lidé krajních řad – „haufci zděláni, jako po stu branných, uvedeni za ty řady, aby bránili vozuov jako zdí“." },
      { trvani: T_HOTOVO, popis: "Hradba je zavřená." },
    ];
    this.delka = this.kroky.reduce((a, k) => a + k.trvani, 0);
    this.hlava = V.find((w) => !w.krajni && w.i === 0);   // plac jede s čelem prostřední řady
    this.restart();
  }
  restart() {
    this.t = 0;
    this.vystrely = [];
    for (const k of this.kusy) { k.px = k.x; k.pz = k.z; k.prot = k.rot; k.ujeto = 0; k.py = this.vyska ? this.vyska(k.x, k.z) : 0; }
    this.popis = this.kroky[0].popis;
  }
  pozNaDraze(w, s) { return naDraze(s, w.roh, w.Z, w.sg); }
  // dráha vozu v čase t (sPred: dráha předchozího vozu téže řady ve stejném čase)
  sVozu(w, t, sPred) {
    if (t >= w.tU) return t < w.tTlak ? w.pre : Math.min(w.sFin, w.pre + V_TLAK * (t - w.tTlak));
    const uvolnen = w.tRel !== undefined && t >= w.tRel;
    let s = Math.min(uvolnen ? w.sRel + V_JIZDA * (t - w.tRel) : w.s0 + V_JIZDA * (t - this.t2), w.pre);
    const p = w.pred;
    if (!uvolnen && p && p.roh !== w.roh) s = Math.min(s, this.pozNaDraze(p, sPred)[0] - (w.roh - OBLOUK) - R);   // první vůz zadku za posledním boku
    if (p && p.roh === w.roh) s = Math.min(s, t < p.tU ? sPred - R : Math.min(w.sDoj + V_JIZDA * (t - p.tU), sPred - S_POTAHEM));
    return s;
  }
  // polohy všech vozů v čase t → pole [x, z, natočení] po indexech jednotek
  polohy(t) {
    const poz = new Array(this.vozy.length).fill(null);
    for (const rada of this.rady) {
      let sPred = 0;
      for (const w of rada) {
        const n = w.n;
        const s = t < this.t2 ? w.s0 : this.sVozu(w, t, sPred);
        poz[n] = t < this.t2 ? [w.x, w.Z, 0, s] : [...this.pozNaDraze(w, s), s];   // [x, z, natočení, dráha]
        sPred = s;
      }
    }
    return poz;
  }
  posun(k, x, z, rot) {
    const d = Math.hypot(x - k.px, z - k.pz);
    if (d > 1e-6 && this.vyska) k.py = this.vyska(x, z);
    k.ujeto += d;
    k.px = x; k.pz = z; k.prot = rot;
  }
  update(dt) {
    if (this.t > this.delka + this.pauza) this.restart();
    this.t += dt;
    const t = Math.min(this.t, this.delka);
    const poz = this.polohy(t);
    for (let n = 0; n < this.vozy.length; n++) {
      const w = this.vozy[n];
      if (!w) continue;
      const [x, z, th, s] = poz[n];
      this.posun(w.kusy.vuz, x, z, th);
      // koně s vozkou: zapřažení jdou po dráze před vozem (v rohu zatáčí dřív než vůz), vypřažení po své trase
      const [bx, bz, h] = t >= w.trasa.k[0].t ? w.trasa.poloha(t) : t < this.t2 ? [x + TELO, z, 0] : this.pozNaDraze(w, s + TELO);
      const kx = bx - TELO * Math.cos(h), kz = bz + TELO * Math.sin(h), kth = h;
      this.posun(w.kusy.tym, kx, kz, kth);
      this.posun(w.kusy.vozka, kx, kz, kth);
    }
    const ep = plynule((t - this.t2) / T_KOPACI), eh = plynule((t - this.tH) / T_HAUFCI);
    const dxPlac = poz[this.hlava.n][0] - this.hlava.x;
    const svet = (p, lx, lz) => { const c = Math.cos(p[2]), s = Math.sin(p[2]); return [p[0] + lx * c + lz * s, p[1] - lx * s + lz * c]; };
    for (const k of this.kusy) {
      if (k.plac) { this.posun(k, k.x + dxPlac, k.z, k.rot); continue; }
      const v = k.vazba;
      if (!v) continue;
      const p = poz[v.w];
      if (k.lide === undefined) {                          // korouhve a kopáči jedou s vozem
        let { lx, lz } = v;
        if (v.odstup) { lx -= 22 * ep; lz += v.odstup * ep; }   // kopáči při zavírání ustoupí vedle čelního vozu
        const [x, z] = svet(p, lx, lz);
        this.posun(k, x, z, p[2] + v.lrot);
        continue;
      }
      // lidé u vozu: jdou u zápřahu, při vypřažení se postaví k vozu a tlačí, pak zůstanou u vozu (krajní řady
      // se nakonec sejdou do haufců)
      const w = this.vozy[v.w], ven = p[2] + v.ven;
      let [x, z] = svet(p, v.lx, v.lz), rot = p[2] + v.lrot;
      if (t > w.tTlak - T_VYPREZ) {
        const [tx, tz] = svet(p, k.tlak.lx, k.tlak.lz), e = plynule((t - w.tTlak + T_VYPREZ) / T_LIDE);
        x += (tx - x) * e; z += (tz - z) * e; if (e > 0.5) rot = p[2];
      }
      if (t > w.tFin) {
        const [ax, az] = svet(p, k.tlak.lx, k.tlak.lz), [bx, bz] = svet(p, k.klid.lx, k.klid.lz), e = plynule((t - w.tFin) / T_LIDE);
        x = ax + (bx - ax) * e; z = az + (bz - az) * e; if (e > 0.5) rot = ven;
      }
      if (k.blok && eh > 0) {
        const [bx, bz] = svet(poz[k.blok.w], k.blok.lx, k.blok.lz);
        x += (bx - x) * eh; z += (bz - z) * eh; rot = poz[k.blok.w][2] + v.ven;
      }
      this.posun(k, x, z, rot);
    }
    let a = 0;
    this.popis = this.kroky.find((k) => (a += k.trvani) > Math.min(t, this.delka - 1e-6)).popis;
  }
}

function postavHradbu({ rozvrh, sablonyVozu, jezdci }, seed = 1490) {
  const r = rng(seed + 1000);
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const kusy = [], jednotky = [];
  const kus = (typ, x, z, rot = 0, s = 1, faze0 = 0, barvy = null) => {
    const k = { typ, x, y: 0, z, rot, s, faze0, barvy, px: x, py: 0, pz: z, prot: rot, ujeto: 0 };
    kusy.push(k);
    return k;
  };
  const pestre = (typ) => (NEPREBARVOVAT.test(typ) ? null : {
    kabat: r() < 0.35 ? null : vyber(PALETA_KABAT), nohavice: r() < 0.35 ? null : vyber(PALETA_NOHAVICE) });
  const pesak = (typ, x, z) => kus(typ, x + (r() - 0.5) * 0.3, z + (r() - 0.5) * 0.3, (r() - 0.5) * 0.12, 0.96 + 0.08 * r(), r(), pestre(typ));
  const sablony = { delovy: sablonyVozu.filter((s) => s.typ === "delovy"), proutenny: sablonyVozu.filter((s) => s.typ === "proutenny") };
  const rady = RADY.map((q) => ({ ...q, x0: -q.posun * R, x1: -(q.posun + q.vozu - 1) * R }));
  const dovnitr = (q) => (q.z < 0 ? 1 : -1);
  // lidé krajních řad jdou na vnitřní straně, prostředních na vnější (uvnitř placu budou koně)
  const kLidem = (q) => (q.vozu === 300 ? dovnitr(q) : -dovnitr(q));
  const vzory = vzoryHoufcu(rozvrh);

  // vozy a jejich lidé; vozIndex: (řada, i) → index jednotky vozu (na vozy se váží lidé, korouhve a kopáči)
  const vozIndex = new Map(), lidiVozu = new Map();
  for (const rada of rady) {
    for (let i = 0; i < rada.vozu; i++) {
      const x = rada.x0 - i * R + (r() - 0.5) * 0.6, z = rada.z;
      const sab = vyber(sablony[rada.druh]), faze = r(), srsti = {};
      for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
      const vuz = kus(sab.vuz, x, z, 0, 1, faze), tym = kus(sab.tym, x, z, 0, 1, faze, srsti), vozka = kus(sab.vozka_soubor, x, z, 0, 1, faze);
      const w = jednotky.length;
      vozIndex.set(`${rada.jm}|${i}`, w);
      jednotky.push({ druh: "vuz", rada: rada.jm, i, kusy: { vuz, tym, vozka }, oteze: sab.oteze || [], otezeTymu: sab.tym });
      // 16–22 lidí u zápřahu (vzor z Heerzugu); při vypřažení se postaví k vozu a tlačí, na konci stojí za vozem
      const d = kLidem(rada), vzor = vyber(vzory), n = Math.min(LIDI[0] + Math.floor(r() * (LIDI[1] - LIDI[0] + 1)), vzor.length), lidi = [];
      for (let m = 0; m < n; m++) {
        const p = vzor[m], dz = d > 0 ? -p.dz : p.dz, rot = d > 0 ? -p.rot : p.rot;
        const k = kus(p.typ, x + p.dx + (r() - 0.5) * 0.3, z + dz + (r() - 0.5) * 0.2, rot, p.s, (p.faze + 0.13 * r()) % 1, pestre(p.typ));
        k.lide = w;
        k.vazba = { w, lx: k.x - x, lz: k.z - z, lrot: rot, ven: (-d * Math.PI) / 2 };
        k.tlak = { lx: ((m % 8) - 3.5) * 0.55, lz: d * (1.9 + Math.floor(m / 8) * 0.6) };
        k.klid = { lx: ((m % 3) - 1) * 1.15, lz: d * (3 + Math.floor(m / 3) * 1.1) };
        lidi.push(k);
      }
      lidiVozu.set(w, lidi);
    }
  }
  const [kl, pl, pp, kp] = rady;
  // kus jede s vozem (q, i): poloha a natočení vůči vozu
  const navaz = (k, q, i) => {
    const w = vozIndex.get(`${q.jm}|${Math.max(0, Math.min(q.vozu - 1, i))}`), vz = jednotky[w].kusy.vuz;
    k.vazba = { w, lx: k.x - vz.x, lz: k.z - vz.z, lrot: k.rot };
  };

  // haufci „jako po stu“: lidé pěti sousedních vozů krajní řady se po zavření sejdou za prostřední z nich (14 v řadě)
  let id = 0;
  for (const q of [kl, kp]) {
    const d = dovnitr(q);
    for (let b = 0; b * NA_HAUFEC < q.vozu; b++) {
      const stred = vozIndex.get(`${q.jm}|${Math.min(q.vozu - 1, b * NA_HAUFEC + 2)}`), lidi = [];
      for (let i = b * NA_HAUFEC; i < Math.min(q.vozu, (b + 1) * NA_HAUFEC); i++) lidi.push(...lidiVozu.get(vozIndex.get(`${q.jm}|${i}`)));
      lidi.forEach((k, m) => { k.haufec = id; k.blok = { w: stred, lx: ((m % 14) - 6.5) * 1.15, lz: d * (3 + Math.floor(m / 14) * 1.1) }; });
      id++;
    }
  }

  // korouhve: jezdec s korouhví u vozu na vnitřní straně
  const v = vyrobce(jezdci, r);
  const korouhev = (q, i, barva) => {
    v.jezdec("korouhev", "korouhve", -1, q.x0 - i * R + 2, q.z + dovnitr(q) * 2.2);
    const j = v.jednotky[v.jednotky.length - 1];
    j.barva = barva;
    for (const k of Object.values(j.kusy)) navaz(k, q, i);
  };
  // „najlépe jest bílých a černých“: přední a nejzadnější bílé, u placu a k zavření černé
  for (const [q, i, b] of [[kp, 0, BILA], [kl, 0, BILA], [pl, 0, CERNA], [pp, 0, CERNA], [kl, 299, BILA], [kp, 299, BILA], [kl, 250, CERNA], [kp, 250, CERNA]]) korouhev(q, i, b);

  // kopáči: dvacet před každou řadou, 5 × 4; při zavírání ustoupí za předek (u placu před něj)
  for (const q of rady) {
    for (let m = 0; m < 20; m++) {
      const k = pesak(KOPACI[m % 2], q.x0 + 20 + Math.floor(m / 5) * 1.6, q.z + ((m % 5) - 2) * 1.3);
      k.kopac = q.jm;
      navaz(k, q, 0);
      k.vazba.odstup = q.vozu === 300 ? 8 * dovnitr(q) : -7 * dovnitr(q);
    }
  }

  // plac: jede s čelem prostřední řady; tady rozestavený, jak bude stát v zavřeném placu, posunutý zpět
  const hlava = jednotky[vozIndex.get(`${pl.jm}|0`)].kusy.vuz, dxF = XRP - hlava.x;
  const xk = XRP - 22;                                    // koně jízdních u korouhví prostředních řad
  for (let i = 0; i < KONI; i++) {
    const x = xk - Math.floor(i / 15) * 2.8 + (r() - 0.5) * 0.8, z = ((i % 15) - 7) * 2 + (r() - 0.5) * 0.6;
    const k = kus("kun_jezdecky", x - dxF, z, (r() - 0.5) * 0.5, 0.97 + 0.06 * r(), r(), { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 });
    k.volny = k.plac = true;
  }
  for (let i = 0; i < PACHOLAT; i++) {
    const k = pesak("pechota_muz_O5", xk - 1 - Math.floor(i / 3) * 5.6 - dxF, ((i % 3) - 1) * 9 + 1);
    k.pacholek = k.plac = true;
  }
  // dva haufce s hejtmanem a praporcem: jeden u předku placu posílí předek, druhý u zadku zadek
  for (const [jm, x] of [["předek", XRP - 88], ["zadek", XZP + 88]]) {
    for (const k of postavPesi("pesi500", { rozvrh }, seed, { dx: x - dxF, dz: 0, r }).kusy) { k.placHauf = jm; k.plac = true; kusy.push(k); }
    v.jezdec("korouhev", "hejtman", -1, x + 6 - dxF, 0);
    v.jednotky[v.jednotky.length - 1].role = "hejtman";
    for (const k of Object.values(v.jednotky[v.jednotky.length - 1].kusy)) k.plac = true;
  }
  kusy.push(...v.kusy);
  jednotky.push(...v.jednotky);

  let x0 = -Infinity, x1 = Infinity, z0 = Infinity, z1 = -Infinity;
  for (const k of kusy) { x0 = Math.max(x0, k.x); x1 = Math.min(x1, k.x); z0 = Math.min(z0, k.z); z1 = Math.max(z1, k.z); }
  // obrys: sestava i zavřená hradba
  return { kusy, jednotky, rady, haufcu: id,
    obrys: { x0: Math.max(x0, XR + 30) + 10, x1: x1 - 10, z0: Math.min(z0, -W2 - 15) - 10, z1: Math.max(z1, W2 + 15) + 10 } };
}

export const HRADBA = {
  pocet: "hradba",
  nazev: "Vozy k boji",
  titulek: "„Jiné šikování vuzuov“ – tisíc vozů se zavře do hradby, korouhve, haufci po stu, koně na placu",
  citat: "Jest-li žeby VMti bylo potřebí k boji s nepřátely vašimi, takto se rač kázati připraviti a boj postaviti, aby k tisíci vozuov dvadceti tisíc branných lidí bylo. Což bude vozuov v prostředních řadech počtem, aby puoldruhéhokrát v krajných řadech tolikéž bylo na pravé i na levé ruce, aby se zavříti mohl předek i zadek. Osm korúhví znamenitých neb zřetedlných k tomu má býti; a najlépe jest bílých a černých. … Před každým řadem vozuov, což koli jich bude, aby bylo dvadceti pěších s motykami, s lopalami a s sekyrami, aby cesty opravovali. … koni jejich mají na plac u prostřed vozuov uvedeni býti, k oněm dvěma korúhvem; a ty mají pacholata a lidé nebranní držeti. … Pak na pravé ruce i na levé v krajních řadech mají býti haufci zděláni, jako po stu branných, uvedeni za ty řady, aby bránili vozuov jako zdí. Pak máta dva haufce zuostavena a rozdělena býti, a hauf má každý jmíti svého hajtmana a jeden praporec anebo jednu korúhev a více nic. A ti haufové mají býti uvedeni na ten plac, kdež koně stojí: jest-li žeby bylo těžko předku, aby jeden hauf posílil; pakli by v zadek vskočili, aby druhý hauf zadku posílil",
  poznamky: [
    "Šíři hradby Vlček neuvádí – odvozena z počtů: přebytek krajních řad (50 vozů vpředu a 50 vzadu z každé strany) zavře předek i zadek, krajní řady proto stojí 50 vozů od středu. Vozy stojí korba ke korbě; prostřední řady jsou v třetinách (odhad).",
    "Korouhve jsou bílé a černé („najlépe jest bílých a černých“); u kterých vozů přesně, Vlček neurčuje – odhad.",
    "Zatím bez modelu: haufnice (10 vpředu, 4 vzadu, po 4 na bocích), taras s berlou, prkna pod vozy, čtyři vozníci na voze, vozataji s lebkami a pavézami a desátníci (jeden na deset krajních vozů).",
    "U každého vozu jde 16–22 lidí jako ve Vlčkově Heerzugu, dohromady asi „dvadceti tisíc branných“; vůz na místo dotlačí oni. Lidé pěti sousedních vozů krajní řady pak tvoří jeden haufec „jako po stu“ (odhad).",
    "Vlček posílá na plac jen koně jízdních; tady se tam odvedou i koně od všech vozů a prostřední řady se kolem nich zavřou jako ohrada (podle Heerlageru v Hausbuchu).",
    "Dva haufce na placu jsou šiky pro 500 pěších (velikost odhad); hejtman s praporcem je zatím jezdec s korouhví.",
    "Koně sesedlých jízdních (300, odhad) stojí na placu u korouhví prostředních řad; drží je pacholata (30, odhad).",
    "Vlčkovy další rady k boji – „vítr aby na ně šel“, rokle nebo bahna po jedné ruce, noční lest s ohni u vozů – scéna zatím neukazuje.",
  ],
  postav: postavHradbu,
  pohyb: (st) => new Zavirani(st),
  vypis: (st, fmt) => [
    `<b>Vozy:</b> ${st.rady.map((q) => q.vozu).join(" · ")} = ${fmt(st.rady.reduce((a, q) => a + q.vozu, 0))}`,
    "<b>Korouhve:</b> 8 u určených vozů",
    `<b>Kopáči:</b> 20 před každou řadou`,
    `<b>Haufci po stu:</b> ${st.haufcu} za krajními řadami (lidé od vozů)`,
    `<b>Plac:</b> koně od vozů, ${KONI} koní jízdních, ${PACHOLAT} pacholat, dva haufce s hejtmany`,
    `<b>Celkem ${fmt(st.kusy.filter((k) => k.typ.startsWith("pechota_")).length)} pěších a ${fmt(st.rady.reduce((a, q) => a + q.vozu, 0))} vozů</b>`,
  ],
  // popisky jedou s kusy (hradba se zavírá)
  popisky: (st) => {
    const vuz = (q, i) => st.jednotky.find((j) => j.druh === "vuz" && j.rada === q.jm && j.i === i).kusy.vuz;
    const [kl, pl] = st.rady;
    const h = st.kusy.find((k) => k.haufec === 0), pr = st.kusy.find((k) => k.placHauf === "předek"), za = st.kusy.find((k) => k.placHauf === "zadek");
    const kun = st.kusy.find((k) => k.volny), kop = st.kusy.find((k) => k.kopac === pl.jm);
    return [
      ...st.rady.map((q) => ({ html: `<b>${q.jm}</b> řada · ${q.vozu} vozů`, x: q.x0 + 12, z: q.z, kus: vuz(q, 0) })),
      { html: "<b>koně</b> jízdních", x: kun.x, z: 0, kus: kun },
      { html: "<b>haufec</b> posílí předek", x: pr.x + 1, z: 0, kus: pr },
      { html: "<b>haufec</b> posílí zadek", x: za.x + 1, z: 0, kus: za },
      { html: "<b>haufci po stu</b>", x: h.x, z: h.z, kus: h },
      { html: "<b>k zavření</b> zadku", x: kl.x0 - 250 * 15, z: kl.z, kus: vuz(kl, 250) },
      { html: "<b>kopáči</b>", x: pl.x0 + 26, z: pl.z, kus: kop },
    ];
  },
};
