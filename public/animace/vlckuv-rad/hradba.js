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
const XR = OBLOUK + 8;                                    // roh předku hradby (krajní čela v x = 0)
const S_POTAHEM = 10.5;                                   // m – kam vůz dojede se zápřahem (koně až k zádi vozu před ním)
// Martin 2026-12-12: v kroku jako pochod v „Haufech u vozů“, zapřažené vozy v pochodových rozestupech (R) a k vozu
// před sebou dojedou, až ten stojí; celé zavření trvá skoro hodinu, zrychlit jde tlačítkem
const V_JIZDA = RYCHLOST, V_KONE = RYCHLOST, V_TLAK = RYCHLOST; // m/s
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
const KRUH_K = kruh(W2, KORBA.delovy, 250, 50, XR), XZ = KRUH_K.xz;   // roh zadku hradby
// Martin 2026-12-12: plac leží uprostřed hradby – prostřední řady zastaví včas
const XRP = (XR + XZ - kruh(ZM, KORBA.proutenny, 180, 20, 0).xz) / 2;
const KRUH = { krajni: KRUH_K, prostredni: kruh(ZM, KORBA.proutenny, 180, 20, XRP) };
const XZP = KRUH.prostredni.xz;                           // roh předku a zadku placu
// cesty koní na plac (|z|, vlevo se zrcadlí): stání v uličce mezi krajní a prostřední řadou, dvě stezky uličkou
// dozadu, kolem posledního vozu boku placu (před čekajícím zadkem placu) a otevřeným zadkem dovnitř
// Martin 2026-12-12: koně od předku projdou středem čela placu, dokud je otevřené (prostřední řady čekají před
// rohem placu); koně od boků projdou mezerou mezi odpovídajícími placními vozy a teprve pak se placní vozy přitlačí;
// koně od zadku a z boku za placem jdou otevřeným zadkem placu (kolem posledního vozu boku placu)
const XA = XR - 13, CWA = 17.5;                           // chodba mezi předky a stezka placem od čela
const DRZET_CELA = -12;                                   // m – kde čeká čelo prostředních řad (před obloukem rohu)
const P1 = ZM + 21, XC1 = XZP - 9;                        // stezka uličkou zezadu a kde zahne do zadní chodby
const WK = [ZM - 15.3, ZM - 11.8];                        // stezky zadní chodbou (0 od zadku a brány, 1 z uličky)
const LAT = [XZP + 6, XZP + 9];                          // kde stezky zadní chodbou zahnou na plac
const SW = (W2 + ZM) / 2;                                 // stání koní od boku (±4 m)
const XRW = XZ + 20, XRL = XZ + 25;                       // stání a stezka koní od zadku hradby
// Martin 2026-12-12: koně na placu ve stádu, ne v řadách. Místa na placu: náhodně, aspoň 4,8 m od sebe (spřežení
// se může otočit, jak chce); koně od předku u čela placu, od boků podél boků, od zadku vzadu, koně jízdních uprostřed
const STADO_J = { x: XRP - 72, a: 50, b: 14 };            // koně jízdních s pacholaty (elipsa)
const HAUF_PRED = XRP - 134, HAUF_ZAD = XZP + 88;         // čela haufců na placu (hloubka asi 48 m)
const EA = [XRP + 4, CWA];                                // kudy koně od předku vejdou čelem placu (|z|)
const MC = [XZP + 12, 40];                                // kudy koně od zadku vejdou na plac (|z|)
const STRED_A = [XRP - 60, 30], STRED_C = [XZP + 125, 30];
function mistaNaPlacu(sg) {
  const r = rng(sg > 0 ? 1597 : 1493), MIN = 4.8, body = [], mriz = new Map();
  const x0 = XZP + 20, x1 = XRP - 6, z0 = 2, z1 = ZM - 5;
  const zakazane = (x, z) => ((x - STADO_J.x) / (STADO_J.a + 3)) ** 2 + (z / (STADO_J.b + 3)) ** 2 < 1
    || (z < 16.3 && ((x < HAUF_PRED + 9 && x > HAUF_PRED - 51) || (x < HAUF_ZAD + 9 && x > HAUF_ZAD - 51)));
  for (let n = 0; n < 150000; n++) {
    const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0), i = Math.floor(x / MIN), k = Math.floor(z / MIN);
    if (zakazane(x, z)) continue;
    let ok = true;
    for (let a = -1; a <= 1 && ok; a++) for (let b = -1; b <= 1 && ok; b++) for (const p of mriz.get(`${i + a},${k + b}`) || []) if ((p.x - x) ** 2 + (p.az - z) ** 2 < MIN * MIN) { ok = false; break; }
    if (!ok) continue;
    const p = { x, z: sg * z, az: z, volne: true }, kl = `${i},${k}`;
    body.push(p);
    if (!mriz.has(kl)) mriz.set(kl, []);
    mriz.get(kl).push(p);
  }
  const druh = (p) => (p.x > XRP - 18 ? "D" : p.az > ZM - 8 ? null : p.az >= ZM - 31 ? (p.x >= XZP + 60 ? "B" : null) : p.az > ZM - 33.5 ? null : p.x > XRP - 170 ? "A" : p.x >= XZP + 75 ? "C" : null);
  const o = { A: [], B: [], C: [], D: [] };
  for (const p of body) { const d = druh(p); if (d) o[d].push(p); }
  return o;
}
const nahoda = (n) => (((n * 9301 + 49297) % 233280) / 233280);   // stálá „náhoda“ podle čísla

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
    // vůz jede v kroku za předchozím v pochodovém rozestupu; když předchozího začnou tlačit, dojede až k němu
    const volne = (w, t) => (w.tRel !== undefined && t >= w.tRel ? w.sRel + V_JIZDA * (t - w.tRel) : w.s0 + V_JIZDA * (t - t2));
    const plan = (w) => {
      const p = w.pred;
      let tU = w.tRel !== undefined ? w.tRel + (w.pre - w.sRel) / V_JIZDA : t2 + (w.pre - w.s0) / V_JIZDA;
      if (p && p.roh === w.roh) {
        w.tDoj = p.tTlak - T_VYPREZ;
        w.sDoj = Math.min(volne(w, w.tDoj), w.pre, p.pre - R, w.drzet ?? Infinity);
        const tTlak = w.pre + S_POTAHEM <= p.pre ? w.tDoj : p.tTlak + (w.pre + S_POTAHEM - p.pre) / V_TLAK;
        tU = Math.max(tU, w.tDoj + (w.pre - w.sDoj) / V_JIZDA, tTlak);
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
    for (const rada of this.rady) for (const w of rada) if (w.krajni && w.predni) plan(w);   // krajní řady: předek a bok

    // --- koně ---------------------------------------------------------------------------------------------------
    // spřežení se vypřáhne, jakmile vůz dojede se zápřahem; trasa jde od středu koní před vozem
    const vypreh = (w) => {
      const [x, z, th] = this.pozNaDraze(w, w.pre + TELO);   // koně jdou po dráze před vozem
      return new Trasa(w.tU + T_VYPREZ / 2, x, z, th);
    };
    const dt = ROZ_TYMU / V_KONE, xVozu = (w) => this.pozNaDraze(w, w.sFin)[0];
    // místa na placu (stádo); spřežení dostane volné místo, k němuž od vstupu vede cesta, kde nikdo nestojí
    const mista = { [-1]: mistaNaPlacu(-1), [1]: mistaNaPlacu(1) };
    const odUsecky = (q, ax, az, bx, bz) => {
      const dx = bx - ax, dz = bz - az, u = Math.max(0, Math.min(1, ((q.x - ax) * dx + (q.z - az) * dz) / (dx * dx + dz * dz || 1)));
      return Math.hypot(q.x - ax - u * dx, q.z - az - u * dz);
    };
    const vyber = (pole, cx, cz, gx, gz) => {
      const kand = pole.filter((p) => p.volne).sort((a, b) => Math.hypot(a.x - cx, a.z - cz) - Math.hypot(b.x - cx, b.z - cz));
      const p = kand.slice(0, 15).find((p) => pole.every((q) => q.volne || q === p || odUsecky(q, gx, gz, p.x, p.z) >= 4)) || kand[0];
      p.volne = false;
      return p;
    };
    // stádo: n volných míst nejblíž středu; obsazují se od nejvzdálenějšího od vstupu
    const stado = (pole, n, [cx, cz], [ex, ez], sg) => pole.filter((p) => p.volne)
      .sort((a, b) => Math.hypot(a.x - cx, a.z - sg * cz) - Math.hypot(b.x - cx, b.z - sg * cz)).slice(0, n)
      .sort((a, b) => Math.hypot(b.x - ex, b.z - sg * ez) - Math.hypot(a.x - ex, a.z - sg * ez));
    const naMisto = (tr, p, w) => { p.volne = false; tr.jdi(p.x, p.z).hotovo(tr.posledni.th + (nahoda(w.n) - 0.5) * 1.6); };
    // mezery v boku placu: placní vůz dojede k předchozímu jen se zápřahem; mezerou (kde bude stát) projdou koně
    const KP = KRUH.prostredni, stredMezery = (k) => XRP - OBLOUK + KP.s[k - 1] - S_POTAHEM / 2;
    const MEZ0 = KP.s.findIndex((s) => s < 0), MEZ1 = KP.predni - 5;   // u zadního rohu jen vlastní koně placních vozů
    const mezery = new Map();                             // `${sg}|${k}` → { x, vnejsi: [krajní vozy] }
    for (const sg of [-1, 1]) for (let k = MEZ0; k <= MEZ1; k++) mezery.set(`${sg}|${k}`, { x: stredMezery(k), vnejsi: [] });
    const krajni = V.filter((w) => w.krajni);
    const A = [], C = [];                                  // koně čelem placu / zadkem placu
    for (const w of krajni) {
      if (!w.predni) { C.push(w); w.cesta = "zadek"; continue; }
      if (w.sFin >= 0) { A.push(w); continue; }
      const x = xVozu(w);
      let nej = null;
      for (let k = MEZ0; k <= MEZ1; k++) { const m = mezery.get(`${w.sg}|${k}`); if (!nej || Math.abs(m.x - x) < Math.abs(nej.x - x)) nej = m; }
      if (Math.abs(nej.x - x) <= 3) { nej.vnejsi.push(w); w.cesta = "bok"; }
      else if (x > nej.x) A.push(w);
      else { C.push(w); w.cesta = "ulicka"; }
    }
    // A: koně od předku a od boku před placem jdou otevřeným čelem placu dovnitř (prostřední řady čekají)
    let tA = 0;
    for (const sg of [-1, 1]) {
      const k = A.filter((w) => w.sg === sg).map((w) => {
        const tr = (w.trasa = vypreh(w)), b = tr.posledni;
        if (w.sFin >= 0) { const z1 = sg * Math.min(Math.abs(b.z), W2 - 4); tr.jdi(b.x, z1).jdi(XA, z1); }   // z oblouku napřed dovnitř, pak za předek
        else tr.jdi(b.x, sg * (W2 - 4.5));                  // od boku napřed dovnitř
        const c = tr.posledni;
        return { w, d: Math.hypot(EA[0] - c.x, sg * EA[1] - c.z), r: tr.konec };
      }).sort((a, b) => a.r + a.d / V_KONE - (b.r + b.d / V_KONE));
      const cile = stado(mista[sg].A, k.length, STRED_A, EA, sg);
      let volno = 0;
      k.forEach((o, j) => {
        const m = Math.max(o.r + o.d / V_KONE, volno);
        volno = m + dt;
        naMisto(o.w.trasa.cekej(m - o.d / V_KONE).jdi(EA[0], sg * EA[1]), cile[j], o.w);
        tA = Math.max(tA, m + (EA[0] - (XRP - 12)) / V_KONE);
      });
    }
    this.tA = tA += 1;
    // prostřední řady čekají před rohem placu, dokud koně od předku neprojdou čelem placu
    for (const rada of this.rady) {
      if (rada[0].krajni) continue;
      const h = rada[0];
      h.drzet = DRZET_CELA;
      h.sRel = Math.min(volne(h, tA), h.pre, DRZET_CELA); h.tRel = tA;
      for (const w of rada) {
        if (!w.predni && w.pred.predni) zaBokem(w, w.pred.tFin);
        plan(w);
        if (!w.predni || w.sFin >= 0) continue;
        // boční placní vůz: vlastní koně dovnitř, pak mezerou koně krajního vozu, teprve pak ho lidé přitlačí
        const m = mezery.get(`${w.sg}|${w.i}`), xg = m ? m.x : this.pozNaDraze(w, w.pre + TELO)[0], vn = m ? m.vnejsi : [];
        const zg = w.sg * (ZM - 3), pole = mista[w.sg].B;
        const tr = (w.trasa = vypreh(w)), b = tr.posledni;
        tr.jdi(xg, b.z).jdi(xg, zg);
        naMisto(tr, vyber(pole, xg, w.sg * (ZM - 16), xg, zg), w);
        // koně krajního vozu přijdou před mezeru, jakmile z ní vlastní koně vykročí; vůz se tlačí, až projdou
        let tVolno = w.tU + 2;
        const PRED = ZM + 3, ZA = ZM - 3.4;               // před mezerou; za ní (celí koně za vozy)
        for (const o of vn) {
          const t = (o.trasa = vypreh(o)), c = t.posledni, zc = w.sg * (SW + (w.i % 2 ? 4 : -4)), dE = Math.abs(Math.abs(zc) - PRED);
          t.jdi(c.x, o.sg * (W2 - 4.5)).jdi(xg, zc);         // počká v uličce naproti mezeře
          const tE = Math.max(t.konec + dE / V_KONE, tVolno);
          t.cekej(tE - dE / V_KONE).jdi(xg, w.sg * PRED).jdi(xg, zg);
          naMisto(t, vyber(pole, xg, w.sg * (ZM - 9), xg, zg), o);
          tVolno = tE + dt;
          w.tTlak = Math.max(w.tTlak, tE + (PRED - ZA) / V_KONE + 1);
        }
        w.tFin = w.tTlak + (w.sFin - w.pre) / V_TLAK;
      }
    }
    // zadek hradby se zavře, až je celá kolona prostředních řad uvnitř (brána placu stojí za rohem placu)
    const tUvnitr = Math.max(...V.filter((w) => w.brana).map((w) => w.tU)) + 5;
    for (const rada of this.rady) for (const w of rada) {
      if (!w.krajni || w.predni) continue;
      if (w.pred.predni) zaBokem(w, Math.max(w.pred.tFin, tUvnitr));
      plan(w);
    }
    // koně od předku placu: kousek za předek placu
    for (const w of V.filter((w) => !w.krajni && w.predni && w.sFin >= 0)) {
      const tr = (w.trasa = vypreh(w)), b = tr.posledni, z1 = w.sg * Math.min(Math.abs(b.z), ZM - 4);   // napřed kolmo od řady
      tr.jdi(b.x, z1).jdi(XRP - 6, z1);
      naMisto(tr, vyber(mista[w.sg].D, XRP - 12, w.sg * (2 + 3.2 * w.i), XRP - 6, z1), w);
    }
    // C: koně od boku hradby za placem, od zadku hradby a od brány placu jdou otevřeným zadkem placu dozadu
    const kx = C.filter((w) => w.cesta === "ulicka").map(xVozu), kx0 = Math.min(...kx), kx1 = Math.max(...kx);
    for (const w of C) {
      const tr = (w.trasa = vypreh(w)), b = tr.posledni;
      if (w.cesta === "zadek") tr.jdi(XZ + 7, w.sg * Math.min(Math.abs(b.z), W2 - 4.8)).jdi(XRW, tr.posledni.z);   // z rohu šikmo dovnitř
      else { const x = XZ + 32 + ((xVozu(w) - kx0) * (XZP - 20 - XZ - 32)) / Math.max(1, kx1 - kx0); tr.jdi(b.x, w.sg * (W2 - 4.5)).jdi(x, w.sg * (SW + (w.i % 2 ? 4 : -4))); }
    }
    for (const w of V.filter((w) => w.brana)) { const tr = (w.trasa = vypreh(w)); tr.jdi(tr.posledni.x, w.sg * (ZM - 5)); w.cesta = "brana"; C.push(w); }
    // zadek placu je otevřený, až stojí poslední vůz zadku placu před bránou a brána čeká za rohem
    let tBrana = 0;
    for (const w of V) if (!w.krajni && (w.i === P0 + NA_PLACU - 1 || w.brana)) tBrana = Math.max(tBrana, w.brana ? w.tU : w.tFin);
    this.tBrana = tBrana += 0.2;
    let tZavrit = tBrana;
    for (const sg of [-1, 1]) {
      const zp = V.filter((w) => !w.krajni && !w.predni && !w.brana && w.sg === sg).sort((a, b) => a.tU - b.tU);
      const kC = C.filter((w) => w.sg === sg).map((w) => {
        const b = w.trasa.posledni, az = Math.abs(b.z), f = w.cesta === "ulicka" ? 1 : 0, kM = Math.hypot(MC[0] - LAT[f], MC[1] - WK[f]);
        const d = w.cesta === "zadek" ? (XRL - XRW) + Math.abs(az - WK[0]) + (LAT[0] - XRL) + kM
          : w.cesta === "brana" ? Math.abs(az - WK[0]) + (LAT[0] - b.x) + kM
          : Math.abs(az - P1) + (XC1 - b.x) + (P1 - WK[1]) + (LAT[1] - XC1) + kM;
        return { w, f, d, r: w.trasa.konec };
      }).sort((a, b) => a.r + a.d / V_KONE - (b.r + b.d / V_KONE));
      const cile = stado(mista[sg].C, zp.length + kC.length, STRED_C, MC, sg);
      // koně zadku placu (stojí dřív) na nejvzdálenější místa
      zp.forEach((w, j) => {
        const tr = (w.trasa = vypreh(w)), b = tr.posledni, z1 = sg * Math.min(Math.abs(b.z), ZM - 3.05);
        tr.jdi(XZP + 12, z1).jdi(MC[0], sg * MC[1]);
        naMisto(tr, cile[j], w);
      });
      // jeden proud vstupem na plac: od boku uličkou zezadu (stezka 1), od zadku a od brány zadní chodbou (stezka 0)
      // přes linii boku placu (za posledním vozem boku) a zadku placu smějí až po tBrana: od tam ke vstupu ~65 m
      let volno = tBrana + 65 / V_KONE;
      for (const o of kC) { o.m = Math.max(o.r + o.d / V_KONE, volno); volno = o.m + dt; }
      kC.sort((a, b) => a.m - b.m).forEach((o, j) => {
        const { w, f } = o, tr = w.trasa, b = tr.posledni;
        tr.cekej(o.m - o.d / V_KONE);
        if (w.cesta === "zadek") tr.jdi(XRL, b.z).jdi(XRL, sg * WK[0]);
        else if (w.cesta === "brana") tr.jdi(b.x, sg * WK[0]);
        else tr.jdi(b.x, sg * P1).jdi(XC1, sg * P1).jdi(XC1, sg * WK[1]);
        tr.jdi(LAT[f], sg * WK[f]).jdi(MC[0], sg * MC[1]);
        naMisto(tr, cile[zp.length + j], w);
        tZavrit = Math.max(tZavrit, tr.prechod(XZP + 8));
      });
    }
    // brána placu: až jsou koně uvnitř, lidé dotlačí její vozy (všechny naráz, v rozestupech) a zavřou plac
    this.tZavrit = tZavrit += 0.5;
    for (const w of V) if (w.brana) { w.tTlak = tZavrit; w.tFin = tZavrit + (w.sFin - w.pre) / V_TLAK; }
    this.tKone = Math.max(...V.map((w) => w.trasa.konec)) + T_OTOC;

    // kroky
    const konecBoku = Math.max(tA, ...V.filter((w) => w.predni).map((w) => w.tFin));
    const konecZadku = Math.max(konecBoku, tZavrit, ...V.filter((w) => w.krajni && !w.predni).map((w) => w.tFin));
    this.tH = Math.max(konecZadku, ...V.map((w) => w.tFin)) + 0.5;
    const tHaufci = Math.max(T_HAUFCI, this.tKone - this.tH);
    this.kroky = [
      { trvani: T_STOJI, popis: "Tisíc vozů ve čtyřech řadách, krajní „puoldruhéhokrát“ delší než prostřední, „aby se zavříti mohl předek i zadek“; u každého vozu jeho lidé." },
      { trvani: tA - t2, popis: "Předek: čela krajních řad se stočí k sobě, „aby jeden na druhého korúhev hleděl … aby rovně vozy zavřeli“. Vůz dojede se zápřahem, koně se vypřáhnou a vůz dotlačí jeho lidé. Prostřední řady čekají a koně od předku jdou na plac jeho otevřeným čelem." },
      { trvani: konecBoku - tA, popis: "Prostřední řady zavřou čelo placu. Koně od boků jdou na plac mezerou mezi placními vozy, teprve pak lidé placní vozy přitlačí k sobě." },
      { trvani: konecZadku - konecBoku, popis: "Zadek: vozy, „kteříž nazad ostaveni k zavření budú“, zavřou zadek; koně od zadku jdou na plac jeho otevřeným zadkem." },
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
    if (!uvolnen) {
      if (w.drzet !== undefined) s = Math.min(s, w.drzet);   // čelo prostředních řad čeká před placem
      if (p && p.roh !== w.roh) s = Math.min(s, this.pozNaDraze(p, sPred)[0] - (w.roh - OBLOUK) - R);   // první vůz zadku za posledním boku
    }
    if (p && p.roh === w.roh) s = Math.min(s, t < w.tDoj ? sPred - R : Math.min(w.sDoj + V_JIZDA * (t - w.tDoj), sPred - S_POTAHEM));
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
      // lidé u vozu: jdou u zápřahu, když vůz stojí, čekají vedle něj, pak tlačí a zůstanou u vozu (krajní řady
      // se nakonec sejdou do haufců)
      const w = this.vozy[v.w], ven = p[2] + v.ven;
      let [x, z] = svet(p, v.lx, v.lz), rot = p[2] + v.lrot;
      if (t > w.tU) {                                      // vůz stojí: čekají vedle něj, mezera před ním zůstane volná
        const [cx, cz] = svet(p, k.ceka.lx, k.ceka.lz), e = plynule((t - w.tU) / T_LIDE);
        x += (cx - x) * e; z += (cz - z) * e; if (e > 0.5) rot = ven;
      }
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
      // 16–22 lidí u zápřahu (vzor z Heerzugu); při vypřažení se postaví k vozu a tlačí, na konci stojí za vozem.
      // U vozů zadku na opačné straně než u boku – po zatočení do zadku jsou pak uvnitř (u placu vně placu)
      const zadni = i >= (rada.vozu === 300 ? KRUH.krajni : KRUH.prostredni).predni;
      const d = kLidem(rada) * (zadni ? -1 : 1), vzor = vyber(vzory), n = Math.min(LIDI[0] + Math.floor(r() * (LIDI[1] - LIDI[0] + 1)), vzor.length), lidi = [];
      for (let m = 0; m < n; m++) {
        const p = vzor[m], dz = d > 0 ? -p.dz : p.dz, rot = d > 0 ? -p.rot : p.rot;
        const k = kus(p.typ, x + p.dx + (r() - 0.5) * 0.3, z + dz + (r() - 0.5) * 0.2, rot, p.s, (p.faze + 0.13 * r()) % 1, pestre(p.typ));
        k.lide = w;
        k.vazba = { w, lx: k.x - x, lz: k.z - z, lrot: rot, ven: (-d * Math.PI) / 2 };
        k.ceka = { lx: ((m % 6) - 2.5) * 0.75, lz: d * (2.6 + Math.floor(m / 6) * 0.85) };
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
    for (let b = 0; b * NA_HAUFEC < q.vozu; b++) {
      const d = dovnitr(q) * (b * NA_HAUFEC >= KRUH.krajni.predni ? -1 : 1);   // haufci zadku stojí uvnitř za zadkem
      const stred = vozIndex.get(`${q.jm}|${Math.min(q.vozu - 1, b * NA_HAUFEC + 2)}`), lidi = [];
      for (let i = b * NA_HAUFEC; i < Math.min(q.vozu, (b + 1) * NA_HAUFEC); i++) lidi.push(...lidiVozu.get(vozIndex.get(`${q.jm}|${i}`)));
      lidi.forEach((k, m) => { k.haufec = id; k.blok = { w: stred, lx: ((m % 14) - 6.5) * 1.15, lz: d * (3 + Math.floor(m / 14) * 1.1) }; });
      id++;
    }
  }

  // korouhve: jezdec s korouhví u vozu na vnitřní straně
  const v = vyrobce(jezdci, r);
  const korouhev = (q, i, barva) => {
    v.jezdec("korouhev", "korouhve", -1, q.x0 - i * R + 2, q.z + dovnitr(q) * (i >= KRUH.krajni.predni ? -2.2 : 2.2));   // u zadku uvnitř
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
  // koně jízdních s pacholaty volně ve stádu u korouhví prostředních řad (Martin 2026-12-12: ne v řadách)
  const stadoJ = [];
  for (let min = 2.2; stadoJ.length < KONI + PACHOLAT; min *= 0.95) {
    stadoJ.length = 0;
    for (let n = 0; n < 40000 && stadoJ.length < KONI + PACHOLAT; n++) {
      const u = 2 * r() - 1, w = 2 * r() - 1;
      if (u * u + w * w > 1) continue;
      const x = STADO_J.x + u * STADO_J.a, z = w * STADO_J.b;
      if (stadoJ.every(([a, b]) => (a - x) ** 2 + (b - z) ** 2 >= min * min)) stadoJ.push([x, z]);
    }
  }
  stadoJ.forEach(([x, z], i) => {
    if (i % 11 === 5) { pesak("pechota_muz_O5", x - dxF, z).pacholek = true; kusy[kusy.length - 1].plac = true; return; }
    const k = kus("kun_jezdecky", x - dxF, z, r() * 2 * Math.PI, 0.97 + 0.06 * r(), r(), { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 });
    k.volny = k.plac = true;
  });
  // dva haufce s hejtmanem a praporcem: jeden u předku placu posílí předek, druhý u zadku zadek
  for (const [jm, x] of [["předek", HAUF_PRED], ["zadek", HAUF_ZAD]]) {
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
