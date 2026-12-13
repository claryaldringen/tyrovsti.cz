// „Jiné šikování vuzuov“: tisíc vozů ve čtyřech řadách (krajní 300, prostřední 200 – „puoldruhéhokrát“), u každého
// vozu 16–22 lidí (jako ve Vlčkově Heerzugu), osm korouhví u určených vozů, na placu koně jízdních
// a dva haufce s hejtmany. Hradba se zavírá (Martin 2026-12-12, odvozeno z Vlčka): čela krajních řad se stočí k sobě
// a zavřou předek, posledních 50 vozů krajních řad „nazad ostavených k zavření“ zavře zadek. Vůz dojede se zápřahem,
// kam to jde, koně se vypřáhnou a na místo vůz dotlačí jeho lidé – vozy stojí korba ke korbě, kola se nepřekrývají.
// Prostřední řady se stejně zavřou do placu a koně od všech vozů se odvedou na plac – stojí v ohradě z vozů (Martin
// podle Heerlageru v Hausbuchu). Čelo a zadek placu zůstanou otevřené, dokud jimi koně neprojdou. Lidé krajních řad se pak
// sejdou do haufců „jako po stu“ za vozy. Čistý JS.

import { rng, nahodnaSrst, SESTAVA, RYCHLOST, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT, vzoryHoufcu } from "../vlckuv-heerzug/vojsko.js";
import { vyrobce } from "./rad.js";
import { postavPesi } from "./pesi.js";

const R = SESTAVA.rozestup;                               // 15 m na vůz na pochodu (jako Vlčkův Heerzug)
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
const T_STOJI = 6, T_HAUFCI = 20, T_HOTOVO = 10;
const TELO = 5.3;                                         // m – střed spřežení před počátkem modelu (koně x 3,3–7,3)
const T_OTOC = 4;                                         // s – spřežení se otočí
const ROZ_TYMU = 6;                                       // m – spřežení za sebou v proudu na plac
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
// Martin 2026-12-12: vnější obvod co nejrychleji; prostřední řady se zavřou hned, jen s několika branami pro koně.
// Branní vůz před svým místem uhne o BRANA_BOK dovnitř placu, projede kolem něj a zastaví BRANA_PRED za ním; řada se
// za ním zavře dál a na jeho místě zůstane mezera. Koně jdou mezerou na plac; až projdou, lidé branní vůz dotlačí
// zpátky a mezeru zakryje zevnitř. Brány jsou jen v bocích (Martin: čelem a zadkem placu jdou koně, dokud je otevřený).
const BRANA_BOK = 3, BRANA_PRED = 8, BRANA_UHYB = 16;     // m – stranou, kam za místo, odkud uhýbá (před místem)
const BRANY = [73, 127];                                  // čísla branních vozů v prostřední řadě (třetiny boků)
// Martin 2026-12-13: čelo a zadek placu jsou přirozené vchody, zůstanou otevřené déle. Kolona prostředních řad
// počká před rohem placu, dokud koně od předku neprojdou čelem placu; čekající kolona se dotáhne na R_FRONTA.
// Všech 20 vozů zadku placu čeká za rohem vypřažených, lidé je postaví natěsno (ROZ_CEKA – i v oblouku se pak
// nesrazí) a celý zadek zatlačí najednou, až jsou koně na placu.
const CEKA_CELO = -12;                                    // m – kde na dráze čeká čelo prostřední řady (před obloukem)
const R_FRONTA = 12;                                      // m – rozestup prostředních vozů, když kolona stojí
const DRZET = -16, ROZ_CEKA = 5;                          // m – kde za rohem placu čeká první vůz zadku placu, rozestup
// koně krajních řad zadkem placu: stání v uličce, stezka uličkou zezadu (1) a zadní chodbou (0), vstup na plac
const P1 = ZM + 21, XC1 = XZP - 9, WK = [ZM - 15.3, ZM - 11.8], LAT = [XZP + 6, XZP + 9], MC = [XZP + 12, 40];
const XRW = XZ + 14;                                      // stezka koní od zadku hradby (za haufci a za čekajícími vozy)
const ZL = [22, ZM - 21];                                 // |z| – kudy jdou koně od zadku hradby rovně na plac
const EA = [XRP + 4, 17.5];                               // kudy koně od předku vejdou otevřeným čelem placu (|z|)
const XA = XR - 13;                                       // chodba za předkem hradby
const SW = (W2 + ZM) / 2;                                 // ulička mezi krajní a prostřední řadou (|z|)
// Martin 2026-12-12: koně na placu ve stádu, ne v řadách. Místa na placu: náhodně, aspoň 4,8 m od sebe (spřežení
// se může otočit, jak chce); koně od bran stojí u své brány, koně od prostředních vozů u svého vozu
const STADO_J = { x: XRP - 72, a: 50, b: 14 };            // koně jízdních s pacholaty (elipsa)
const HAUF_PRED = XRP - 134, HAUF_ZAD = XZP + 88;         // čela haufců na placu (hloubka asi 48 m)
// náhodná místa (aspoň MIN od sebe) v obdélníku x0..x1 × |z| z0..z1 mimo zakázaná místa
function poissonMista(r, MIN, x0, x1, z0, z1, sg, zakazane = () => false, pokusu = 150000) {
  const body = [], mriz = new Map();
  for (let n = 0; n < pokusu; n++) {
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
  return body;
}
const mistaNaPlacu = (sg) => poissonMista(rng(sg > 0 ? 1597 : 1493), 4.8, XZP + 8, XRP - 8, 2, ZM - 8, sg,
  (x, z) => ((x - STADO_J.x) / (STADO_J.a + 3)) ** 2 + (z / (STADO_J.b + 3)) ** 2 < 1
    || (z < 16.3 && ((x < HAUF_PRED + 9 && x > HAUF_PRED - 51) || (x < HAUF_ZAD + 9 && x > HAUF_ZAD - 51))));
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
      // brána: vůz uhne dovnitř placu a zastaví za svým místem; vůz za ním jede kolem něj až na své místo
      if (!w.krajni && BRANY.includes(w.i)) { w.brana = true; w.pre = w.sFin + BRANA_PRED; w.sH = w.sFin - BRANA_UHYB; w.bokZn = w.predni ? -w.sg : w.sg; }
      if (w.pred && w.pred.brana) w.zaBranou = true;
      // zadek placu: vozy dojedou za roh placu, vypřáhnou se a lidé je postaví natěsno (sCek); celý zadek pak zatlačí
      if (!w.krajni && !w.predni) { const k = w.i - P0; w.drzena = true; w.sCek = DRZET - ROZ_CEKA * k; w.pre = k ? w.sCek + ROZ_CEKA - S_POTAHEM : DRZET; }
      if (!w.krajni) w.fronta = CEKA_CELO - R_FRONTA * w.i + KRUH.prostredni.xr - w.roh;   // místo v čekající koloně
    });
    const V = this.vozy.filter(Boolean);
    const F = (w) => (w.krajni ? R : R_FRONTA);          // jak blízko za předchozí vůz dojede, když ten stojí
    const pust = (this.pust = { [-1]: -Infinity, [1]: -Infinity });   // kdy se kolona prostřední řady pohne od placu
    // vůz jede v kroku za předchozím v pochodovém rozestupu; když předchozího začnou tlačit, dojede až k němu
    // (za branním vozem: jakmile branní vůz zastaví stranou, jede kolem něj rovnou na své místo); prostřední řady
    // čekají v koloně před placem, dokud je nepustí (fronta)
    const fronta = (w, t) => (w.fronta === undefined ? Infinity : w.fronta + V_JIZDA * Math.max(0, t - pust[w.sg]));
    const volne = (w, t) => (w.tRel !== undefined && t >= w.tRel ? w.sRel + V_JIZDA * (t - w.tRel) : Math.min(w.s0 + V_JIZDA * (t - t2), fronta(w, t)));
    const kdy = (w, s) => {                               // kdy vůz volnou jízdou dojede do s
      if (w.tRel !== undefined) return w.tRel + (s - w.sRel) / V_JIZDA;
      const t = t2 + (s - w.s0) / V_JIZDA;
      return w.fronta !== undefined && s > w.fronta ? Math.max(t, pust[w.sg] + (s - w.fronta) / V_JIZDA) : t;
    };
    const plan = (w) => {
      const p = w.pred;
      let tU = kdy(w, w.pre);
      if (p && p.roh === w.roh) {
        if (w.brana) {                                    // počká před uhnutím, až předchozí stojí na místě
          w.tDoj = p.tFin;
          w.sDoj = Math.min(volne(w, w.tDoj), w.sH);
          tU = Math.max(tU, w.tDoj + (w.pre - w.sDoj) / V_JIZDA);
        } else if (w.zaBranou) {
          w.tDoj = p.tU;
          w.sDoj = Math.min(volne(w, w.tDoj), w.pre, p.pre - F(w));
          tU = Math.max(tU, w.tDoj + (w.pre - w.sDoj) / V_JIZDA);
        } else {
          w.tDoj = p.tTlak - T_VYPREZ;
          w.sDoj = Math.min(volne(w, w.tDoj), w.pre, p.pre - F(w));
          const tTlak = w.pre + S_POTAHEM <= p.pre ? w.tDoj : p.tTlak + (w.pre + S_POTAHEM - p.pre) / V_TLAK;
          tU = Math.max(tU, w.tDoj + (w.pre - w.sDoj) / V_JIZDA, tTlak);
        }
      }
      w.tU = tU;
      w.tTlak = w.tU + T_VYPREZ;                          // odkdy ho tlačí lidé
      w.tFin = w.tTlak + Math.abs((w.drzena ? w.sCek : w.sFin) - w.pre) / V_TLAK;
    };
    // první vůz zadku čeká za posledním vozem boku; až ten stojí, jede dál odtud, kde čekal (nepřeskočí)
    const zaBokem = (w, tRel) => {
      const p = w.pred, xp = this.pozNaDraze(p, p.sFin)[0];
      w.sRel = Math.min(volne(w, tRel), w.pre, xp - (w.roh - OBLOUK) - F(w));
      w.tRel = tRel;
    };
    // koně od předku jdou na plac jeho otevřeným čelem (proud v rozestupech) – kolona prostřední řady počká,
    // dokud poslední z nich není na placu
    for (const rada of this.rady) for (const w of rada) if (w.krajni && w.predni) plan(w);
    const vypreh = (w) => {                               // spřežení se vypřáhne; trasa od středu koní před vozem
      const [x, z, th] = this.pozNaDraze(w, w.pre + TELO);
      return new Trasa(w.tU + T_VYPREZ / 2, x, z, th);
    };
    const xVozu = (w) => this.pozNaDraze(w, w.sFin)[0];
    const odPredku = (w) => w.krajni && w.predni && (w.sFin >= 0 || xVozu(w) > XRP);
    const dt = ROZ_TYMU / V_KONE, celem = {};
    for (const sg of [-1, 1]) {
      const proud = V.filter((w) => w.sg === sg && odPredku(w)).map((w) => {
        const tr = (w.trasa = vypreh(w)), c = tr.posledni;
        if (w.sFin >= 0) { const z1 = sg * Math.min(Math.abs(c.z), W2 - 4); tr.jdi(c.x, z1).jdi(XA, z1); }   // z oblouku napřed dovnitř
        else tr.jdi(c.x, sg * (W2 - 4.5));
        const d = tr.posledni;
        return { w, r: tr.konec, d: Math.hypot(EA[0] - d.x, sg * EA[1] - d.z) };
      }).sort((a, b) => a.r + a.d / V_KONE - (b.r + b.d / V_KONE));
      let volno = 0;
      for (const o of proud) { o.m = Math.max(o.r + o.d / V_KONE, volno); volno = o.m + dt; }
      pust[sg] = volno - dt + (EA[0] - (XRP - 12)) / V_KONE;   // poslední koně jsou za čelem placu
      celem[sg] = proud;
    }
    // prostřední řady celé (bez čekání, jen brány zůstanou otevřené; vozy zadku placu čekají vypřažené za rohem)
    for (const rada of this.rady) for (const w of rada) {
      if (w.krajni) continue;
      if (!w.predni && w.pred.predni) zaBokem(w, w.pred.tFin);
      plan(w);
    }
    for (const w of V) if (w.drzena) { w.tTlak1 = w.tTlak; w.tCek = w.tFin; }   // postavené natěsno za rohem
    // zadek hradby se zavře, až je celá kolona prostředních řad uvnitř hradby (vozy zadku placu čekají za rohem)
    const tUvnitr = Math.max(...V.filter((w) => w.drzena).map((w) => w.tU)) + 5;
    for (const rada of this.rady) for (const w of rada) {
      if (!w.krajni || w.predni) continue;
      if (w.pred.predni) zaBokem(w, Math.max(w.pred.tFin, tUvnitr));
      plan(w);
    }

    // --- koně ---------------------------------------------------------------------------------------------------
    const odUsecky = (q, ax, az, bx, bz) => {
      const dx = bx - ax, dz = bz - az, u = Math.max(0, Math.min(1, ((q.x - ax) * dx + (q.z - az) * dz) / (dx * dx + dz * dz || 1)));
      return Math.hypot(q.x - ax - u * dx, q.z - az - u * dz);
    };
    // volné místo nejblíž cíli, k němuž od (gx, gz) vede cesta, kde nikdo nestojí
    const vyber = (pole, cx, cz, gx, gz) => {
      const kand = pole.filter((p) => p.volne).sort((a, b) => Math.hypot(a.x - cx, a.z - cz) - Math.hypot(b.x - cx, b.z - cz));
      const p = kand.slice(0, 15).find((p) => pole.every((q) => q.volne || q === p || odUsecky(q, gx, gz, p.x, p.z) >= 4)) || kand[0];
      p.volne = false;
      return p;
    };
    // stádo: n volných míst nejblíž středu, obsazují se od nejvzdálenějšího od vstupu
    const stado = (pole, n, [cx, cz], [ex, ez]) => {
      const S = pole.filter((p) => p.volne).sort((p, q) => Math.hypot(p.x - cx, p.z - cz) - Math.hypot(q.x - cx, q.z - cz)).slice(0, n)
        .sort((p, q) => Math.hypot(q.x - ex, q.z - ez) - Math.hypot(p.x - ex, p.z - ez));
      S.forEach((p) => { p.volne = false; });
      return S;
    };
    const naMisto = (tr, p, w) => { p.volne = false; tr.jdi(p.x, p.z).hotovo(tr.posledni.th + (nahoda(w.n) - 0.5) * 1.6); };
    // brány v bocích placu: střed mezery, body před a za mezerou, střed stáda za branou
    const brany = [];
    for (const w of V.filter((w) => w.brana)) {
      const [x, z] = naDraze(w.sFin, w.roh, w.Z, w.sg), sg = w.sg, [sx, sz] = this.pozNaDraze(w, w.pre);
      brany.push({ w, sg, x, z, stoji: [sx, sz], O: [x, z + sg * 7], I: [x, z - sg * 7], stred: [x, sg * (ZM - 34)], kone: [] });
    }
    // místa na placu: u prostředních vozů pruhy podél řad (ne před branami, ne u vstupu zadkem), uprostřed stáda
    const mista = {};
    for (const sg of [-1, 1]) {
      const u = brany.filter((b) => b.sg === sg), o = { D: [], B: [], S: [] };
      for (const p of mistaNaPlacu(sg)) {
        if (u.some((b) => (Math.abs(p.x - b.x) < 9 && p.az > ZM - 30) || Math.hypot(p.x - b.stoji[0], p.z - b.stoji[1]) < 8)) continue;
        if (p.x < XZP + 30 && p.az > 30) continue;      // vstup zadkem placu
        if (p.x > XRP - 24) o.D.push(p);
        else if (p.az >= ZM - 20) o.B.push(p);
        else if (p.az < ZM - 23) o.S.push(p);
      }
      mista[sg] = o;
    }
    // koně prostředních řad (čela a boků): kousek dovnitř od svého vozu (napřed kolmo od řady)
    for (const w of V.filter((w) => !w.krajni && w.predni)) {
      const tr = (w.trasa = vypreh(w)), b = tr.posledni, M = mista[w.sg];
      if (w.sFin >= 0) {                                  // čelo placu (z oblouku rohu ke středu oblouku)
        if (Math.abs(b.z) > ZM - OBLOUK) tr.jdi(XRP - OBLOUK, w.sg * (ZM - OBLOUK));
        else tr.jdi(XRP - 6, b.z);
        const c = tr.posledni;
        naMisto(tr, vyber(M.D, XRP - 12, w.sg * (2 + 3.2 * w.i), c.x, c.z), w);
      } else {                                            // bok placu
        const z1 = w.sg * (ZM - 4.5);
        tr.jdi(b.x, z1);
        naMisto(tr, vyber(M.B, b.x, w.sg * (ZM - 12), b.x, z1), w);
      }
    }
    // koně krajních řad – Martin 2026-12-12/13: čelo a zadek placu jsou přirozené vchody, brány jsou pro boky.
    // Od předku a od boku před placem čelem placu (kolona prostředních řad počká), od boku nejbližší branou
    // v boku placu, od boku za placem, od zadku hradby a od vozů zadku placu jeho otevřeným zadkem
    const C = [];
    for (const sg of [-1, 1]) {
      const boky = brany.filter((b) => b.sg === sg).sort((a, b) => b.x - a.x);
      const hran = [XRP, ...boky.map((b) => b.x), XZP];
      const S = stado(mista[sg].S, celem[sg].length, [XRP - 50, sg * 32], [EA[0], sg * EA[1]]);
      celem[sg].forEach((o, j) => naMisto(o.w.trasa.cekej(o.m - o.d / V_KONE).jdi(EA[0], sg * EA[1]), S[j], o.w));
      for (const w of V.filter((w) => w.krajni && w.sg === sg && !odPredku(w))) {
        if (!w.predni) { w.cesta = "zadek"; C.push(w); continue; }
        const x = xVozu(w);
        let j = 0;
        while (j < boky.length && x < (hran[j + 1] + hran[j + 2]) / 2) j++;
        if (j < boky.length) boky[j].kone.push(w);
        else { w.cesta = "ulicka"; C.push(w); }
      }
    }
    // brány v bocích: koně počkají v uličce před branou a projdou, jakmile je otevřená, jeden za druhým
    for (const b of brany) {
      const w0 = b.w, sg = b.sg, za = this.rady.find((r) => r.includes(w0))[w0.i + 1];
      b.tOtevreno = Math.max(w0.tU + 8, za.tU + T_LIDE + 1);   // branní vůz stojí stranou, vůz za ním na místě
      const cek = poissonMista(rng(Math.round(Math.abs(b.x) * 7 + (sg > 0 ? 1 : 0))), 4.8, b.x - 60, b.x + 60, ZM + 14, ZM + 60, sg, () => false, 20000)
        .sort((p, q) => Math.hypot(p.x - b.O[0], p.z - b.O[1]) - Math.hypot(q.x - b.O[0], q.z - b.O[1]));   // od brány ven
      const k = b.kone.map((w) => {
        const tr = (w.trasa = vypreh(w)), c = tr.posledni;
        tr.jdi(c.x, sg * (W2 - 4.5));
        return { w, r: tr.konec };
      }).sort((a, c) => a.r - c.r);
      const S = stado(mista[sg].S, k.length, b.stred, b.I);
      let volno = b.tOtevreno;
      k.forEach((o, j) => {
        const tr = o.w.trasa, p = cek[j];
        tr.jdi(p.x, p.z);                                 // kdo přijde dřív, stojí blíž bráně a jde dřív
        const d = Math.hypot(b.O[0] - p.x, b.O[1] - p.z), m = Math.max(tr.konec + d / V_KONE, volno);
        volno = m + dt;
        tr.cekej(m - d / V_KONE).jdi(b.O[0], b.O[1]).jdi(b.I[0], b.I[1]);
        naMisto(tr, S[j], o.w);
        b.tZavrit = m + 14 / V_KONE + 2;                  // poslední koně jsou za mezerou
      });
      b.tZavrit = Math.max(b.tZavrit ?? 0, b.tOtevreno);
      w0.tTlak = b.tZavrit;                               // lidé branní vůz dotlačí zpátky před mezeru (zevnitř)
      w0.tFin = w0.tTlak + Math.abs(w0.sFin - w0.pre) / V_TLAK;
    }
    // C: zadkem placu – celý je otevřený, vozy zadku placu čekají vypřažené za rohem. Od boku za placem a od vozů
    // zadku placu jedním proudem rohem placu (přes linii boku placu až za posledním vozem boku), od zadku hradby
    // každé spřežení rovně (krajní obejdou čekající vozy)
    const kx = C.filter((w) => w.cesta === "ulicka").map(xVozu), kx0 = Math.min(...kx), kx1 = Math.max(...kx);
    for (const w of C) {
      const tr = (w.trasa = vypreh(w)), b = tr.posledni;
      if (w.cesta === "zadek") tr.jdi(XZ + 7, w.sg * Math.min(Math.abs(b.z), W2 - 4.8));   // z řady dovnitř
      else { const x = XZ + 32 + ((xVozu(w) - kx0) * (XZP - 20 - XZ - 32)) / Math.max(1, kx1 - kx0); tr.jdi(b.x, w.sg * (W2 - 4.5)).jdi(x, w.sg * (SW + (w.i % 2 ? 4 : -4))); }
    }
    for (const w of V.filter((w) => w.drzena)) { const tr = (w.trasa = vypreh(w)); tr.jdi(tr.posledni.x, w.sg * (ZM - 9)); w.cesta = "drzena"; C.push(w); }
    let tZavrit = 0;
    for (const sg of [-1, 1]) {
      const tBok = V.find((w) => !w.krajni && w.sg === sg && w.i === P0 - 1).tU + 5;   // poslední vůz boku stojí
      const proud = C.filter((w) => w.sg === sg && w.cesta !== "zadek").map((w) => {
        const b = w.trasa.posledni, az = Math.abs(b.z), f = w.cesta === "ulicka" ? 1 : 0, kM = Math.hypot(MC[0] - LAT[f], MC[1] - WK[f]);
        const d = f ? Math.abs(az - P1) + (XC1 - b.x) + (P1 - WK[1]) + (LAT[1] - XC1) + kM : Math.abs(az - WK[0]) + (LAT[0] - b.x) + kM;
        return { w, f, d, e: Math.max(w.trasa.konec, f ? tBok : 0) + d / V_KONE };
      }).sort((a, b) => a.e - b.e);
      let volno = 0;
      for (const o of proud) { o.m = Math.max(o.e, volno); volno = o.m + dt; }
      const vse = proud.map((o) => {
        const { w, f } = o, tr = w.trasa, b = tr.posledni;
        tr.cekej(o.m - o.d / V_KONE);
        if (f) tr.jdi(b.x, sg * P1).jdi(XC1, sg * P1).jdi(XC1, sg * WK[1]);
        else tr.jdi(b.x, sg * WK[0]);
        tr.jdi(LAT[f], sg * WK[f]).jdi(MC[0], sg * MC[1]);
        return { w, t: tr.konec };
      });
      for (const w of C.filter((w) => w.sg === sg && w.cesta === "zadek")) {
        const tr = w.trasa, zl = sg * Math.min(Math.max(Math.abs(tr.posledni.z), ZL[0]), ZL[1]);
        tr.jdi(XRW, zl).jdi(XZP + 6, zl);
        vse.push({ w, t: tr.konec });
      }
      // na plac: kdo přijde dřív, jde dál (místa nejdál od zadku placu)
      const cile = stado(mista[sg].S, vse.length, [XZP + 110, sg * 32], [XZP, sg * 40]);
      vse.sort((a, b) => a.t - b.t).forEach((o, j) => {
        naMisto(o.w.trasa, cile[j], o.w);
        tZavrit = Math.max(tZavrit, o.w.trasa.prechod(XZP + 8));
      });
    }
    // zadek placu: až jsou koně uvnitř, lidé zatlačí čekající vozy (všechny naráz, natěsno) a zavřou plac
    this.tZavrit = tZavrit += 0.5;
    for (const w of V) if (w.drzena) { w.tTlak = tZavrit; w.tFin = tZavrit + (w.sFin - w.sCek) / V_TLAK; }
    this.brany = brany;
    this.tKone = Math.max(...V.map((w) => w.trasa.konec)) + T_OTOC;

    // kroky
    const bezBran = V.filter((w) => !w.brana && !w.drzena);
    const konecBoku = Math.max(...bezBran.filter((w) => w.predni).map((w) => w.tFin));
    const konecZadku = Math.max(konecBoku, ...bezBran.filter((w) => !w.predni).map((w) => w.tFin));
    this.tH = Math.max(konecZadku, ...V.map((w) => w.tFin)) + 0.5;
    const tHaufci = Math.max(T_HAUFCI, this.tKone - this.tH);
    this.kroky = [
      { trvani: T_STOJI, popis: "Tisíc vozů ve čtyřech řadách, krajní „puoldruhéhokrát“ delší než prostřední, „aby se zavříti mohl předek i zadek“; u každého vozu jeho lidé." },
      { trvani: konecBoku - t2, popis: "Předek: čela krajních řad se stočí k sobě, „aby jeden na druhého korúhev hleděl … aby rovně vozy zavřeli“. Vůz dojede se zápřahem, koně se vypřáhnou a vůz dotlačí jeho lidé. Prostřední řady počkají před placem, dokud koně od předku neprojdou jeho otevřeným čelem; koně od boků jdou branami v bocích placu (branní vůz uhne stranou)." },
      { trvani: konecZadku - konecBoku, popis: "Zadek: vozy, „kteříž nazad ostaveni k zavření budú“, zavřou zadek. Vozy zadku placu čekají vypřažené za rohem, koně jdou na plac jeho otevřeným zadkem." },
      { trvani: this.tH - konecZadku, popis: "Lidé dotlačí branní vozy a zatlačí celý zadek placu – koně stojí v ohradě z vozů." },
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
  // poloha na dráze; branní vůz těsně před svým stáním uhne o BRANA_BOK dovnitř placu (a tak ho i dotlačí)
  pozNaDraze(w, s) {
    const [x, z, th] = naDraze(s, w.roh, w.Z, w.sg);
    if (!w.brana) return [x, z, th];
    const u = (s - w.sH) / 12, lat = BRANA_BOK * plynule(u), dlat = u > 0 && u < 1 ? (BRANA_BOK * 6 * u * (1 - u)) / 12 : 0, b = w.bokZn;
    return [x + lat * b * Math.sin(th), z + lat * b * Math.cos(th), th - Math.atan(b * dlat)];
  }
  // dráha vozu v čase t (sPred: dráha předchozího vozu téže řady ve stejném čase)
  sVozu(w, t, sPred) {
    if (t >= w.tU) {
      if (w.drzena) {                                     // vůz zadku placu: natěsno za roh, pak s celým zadkem na místo
        if (t < w.tTlak) return w.pre + Math.min(w.sCek - w.pre, V_TLAK * Math.max(0, t - w.tTlak1));
        return w.sCek + Math.min(w.sFin - w.sCek, V_TLAK * (t - w.tTlak));
      }
      return t < w.tTlak ? w.pre : w.pre + Math.sign(w.sFin - w.pre) * Math.min(Math.abs(w.sFin - w.pre), V_TLAK * (t - w.tTlak));
    }
    const uvolnen = w.tRel !== undefined && t >= w.tRel, F = w.krajni ? R : R_FRONTA;
    let s = Math.min(uvolnen ? w.sRel + V_JIZDA * (t - w.tRel) : w.s0 + V_JIZDA * (t - this.t2), w.pre);
    const p = w.pred;
    if (!uvolnen) {
      if (w.fronta !== undefined) s = Math.min(s, w.fronta + V_JIZDA * Math.max(0, t - this.pust[w.sg]));   // kolona čeká před placem
      if (p && p.roh !== w.roh) s = Math.min(s, this.pozNaDraze(p, sPred)[0] - (w.roh - OBLOUK) - F);   // první vůz zadku za posledním boku
    }
    if (w.brana && p) s = Math.min(s, t < w.tDoj ? Math.min(sPred - F, w.sH) : w.sDoj + V_JIZDA * (t - w.tDoj));
    else if (p && p.roh === w.roh) s = Math.min(s, t < w.tDoj ? sPred - F : w.zaBranou ? w.sDoj + V_JIZDA * (t - w.tDoj) : Math.min(w.sDoj + V_JIZDA * (t - w.tDoj), sPred - S_POTAHEM));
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
    const eh = plynule((t - this.tH) / T_HAUFCI);
    const dxPlac = poz[this.hlava.n][0] - this.hlava.x;
    const svet = (p, lx, lz) => { const c = Math.cos(p[2]), s = Math.sin(p[2]); return [p[0] + lx * c + lz * s, p[1] - lx * s + lz * c]; };
    for (const k of this.kusy) {
      if (k.plac) { this.posun(k, k.x + dxPlac, k.z, k.rot); continue; }
      const v = k.vazba;
      if (!v) continue;
      const p = poz[v.w];
      if (k.lide === undefined) {                          // korouhve jedou s vozem
        const [x, z] = svet(p, v.lx, v.lz);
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
      const tT = w.drzena && t < w.tTlak - T_VYPREZ ? w.tTlak1 : w.tTlak;   // vozy zadku placu tlačí dvakrát
      if (t > tT - T_VYPREZ) {
        const [tx, tz] = svet(p, k.tlak.lx, k.tlak.lz), e = plynule((t - tT + T_VYPREZ) / T_LIDE);
        x += (tx - x) * e; z += (tz - z) * e; if (e > 0.5) rot = p[2];
      }
      if (w.drzena && t > w.tCek && t < w.tTlak - T_VYPREZ) {   // postavený natěsno: čekají zase vedle vozu
        const [cx, cz] = svet(p, k.ceka.lx, k.ceka.lz), e = plynule((t - w.tCek) / T_LIDE);
        x += (cx - x) * e; z += (cz - z) * e; if (e > 0.5) rot = ven;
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

  // vozy a jejich lidé; vozIndex: (řada, i) → index jednotky vozu (na vozy se váží lidé a korouhve)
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
      // (u branních vozů prostředních řad uvnitř placu)
      const d = kLidem(rada) * (zadni ? -1 : 1) * (rada.vozu !== 300 && BRANY.includes(i) ? -1 : 1), vzor = vyber(vzory), n = Math.min(LIDI[0] + Math.floor(r() * (LIDI[1] - LIDI[0] + 1)), vzor.length), lidi = [];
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
  citat: "Jest-li žeby VMti bylo potřebí k boji s nepřátely vašimi, takto se rač kázati připraviti a boj postaviti, aby k tisíci vozuov dvadceti tisíc branných lidí bylo. Což bude vozuov v prostředních řadech počtem, aby puoldruhéhokrát v krajných řadech tolikéž bylo na pravé i na levé ruce, aby se zavříti mohl předek i zadek. Osm korúhví znamenitých neb zřetedlných k tomu má býti; a najlépe jest bílých a černých. … koni jejich mají na plac u prostřed vozuov uvedeni býti, k oněm dvěma korúhvem; a ty mají pacholata a lidé nebranní držeti. … Pak na pravé ruce i na levé v krajních řadech mají býti haufci zděláni, jako po stu branných, uvedeni za ty řady, aby bránili vozuov jako zdí. Pak máta dva haufce zuostavena a rozdělena býti, a hauf má každý jmíti svého hajtmana a jeden praporec anebo jednu korúhev a více nic. A ti haufové mají býti uvedeni na ten plac, kdež koně stojí: jest-li žeby bylo těžko předku, aby jeden hauf posílil; pakli by v zadek vskočili, aby druhý hauf zadku posílil",
  poznamky: [
    "Šíři hradby Vlček neuvádí – odvozena z počtů: přebytek krajních řad (50 vozů vpředu a 50 vzadu z každé strany) zavře předek i zadek, krajní řady proto stojí 50 vozů od středu. Vozy stojí korba ke korbě; prostřední řady jsou v třetinách (odhad).",
    "Korouhve jsou bílé a černé („najlépe jest bílých a černých“); u kterých vozů přesně, Vlček neurčuje – odhad.",
    "Zatím bez modelu: haufnice (10 vpředu, 4 vzadu, po 4 na bocích), taras s berlou, prkna pod vozy, čtyři vozníci na voze, vozataji s lebkami a pavézami a desátníci (jeden na deset krajních vozů).",
    "U každého vozu jde 16–22 lidí jako ve Vlčkově Heerzugu, dohromady asi „dvadceti tisíc branných“; vůz na místo dotlačí oni. Lidé pěti sousedních vozů krajní řady pak tvoří jeden haufec „jako po stu“ (odhad).",
    "Vlček posílá na plac jen koně jízdních; tady se tam odvedou i koně od všech vozů a prostřední řady se kolem nich zavřou jako ohrada (podle Heerlageru v Hausbuchu). Koně jdou na plac otevřeným čelem a zadkem placu, jinak branami v bocích placu, které se pak zakryjí vozem zevnitř (odhad).",
    "Dva haufce na placu jsou šiky pro 500 pěších (velikost odhad); hejtman s praporcem je zatím jezdec s korouhví.",
    "Koně sesedlých jízdních (300, odhad) stojí na placu u korouhví prostředních řad; drží je pacholata (30, odhad).",
    "Vlčkovy další rady k boji – „vítr aby na ně šel“, rokle nebo bahna po jedné ruce, noční lest s ohni u vozů – scéna zatím neukazuje.",
  ],
  postav: postavHradbu,
  pohyb: (st) => new Zavirani(st),
  vypis: (st, fmt) => [
    `<b>Vozy:</b> ${st.rady.map((q) => q.vozu).join(" · ")} = ${fmt(st.rady.reduce((a, q) => a + q.vozu, 0))}`,
    "<b>Korouhve:</b> 8 u určených vozů",
    `<b>Haufci po stu:</b> ${st.haufcu} za krajními řadami (lidé od vozů)`,
    `<b>Plac:</b> koně od vozů, ${KONI} koní jízdních, ${PACHOLAT} pacholat, dva haufce s hejtmany`,
    `<b>Celkem ${fmt(st.kusy.filter((k) => k.typ.startsWith("pechota_")).length)} pěších a ${fmt(st.rady.reduce((a, q) => a + q.vozu, 0))} vozů</b>`,
  ],
  // popisky jedou s kusy (hradba se zavírá)
  popisky: (st) => {
    const vuz = (q, i) => st.jednotky.find((j) => j.druh === "vuz" && j.rada === q.jm && j.i === i).kusy.vuz;
    const [kl] = st.rady;
    const h = st.kusy.find((k) => k.haufec === 0), pr = st.kusy.find((k) => k.placHauf === "předek"), za = st.kusy.find((k) => k.placHauf === "zadek");
    const kun = st.kusy.find((k) => k.volny);
    return [
      ...st.rady.map((q) => ({ html: `<b>${q.jm}</b> řada · ${q.vozu} vozů`, x: q.x0 + 12, z: q.z, kus: vuz(q, 0) })),
      { html: "<b>koně</b> jízdních", x: kun.x, z: 0, kus: kun },
      { html: "<b>haufec</b> posílí předek", x: pr.x + 1, z: 0, kus: pr },
      { html: "<b>haufec</b> posílí zadek", x: za.x + 1, z: 0, kus: za },
      { html: "<b>haufci po stu</b>", x: h.x, z: h.z, kus: h },
      { html: "<b>k zavření</b> zadku", x: kl.x0 - 250 * 15, z: kl.z, kus: vuz(kl, 250) },
    ];
  },
};
