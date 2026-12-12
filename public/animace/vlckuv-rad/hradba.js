// „Jiné šikování vuzuov“: tisíc vozů ve čtyřech řadách (krajní 300, prostřední 200 – „puoldruhéhokrát“), u každého
// vozu 16–22 lidí (jako ve Vlčkově Heerzugu), osm korouhví u určených vozů, kopáči před řadami, na placu koně jízdních
// a dva haufce s hejtmany. Hradba se zavírá (Martin 2026-12-12, odvozeno z Vlčka): řady se rozestoupí, čela krajních
// řad se stočí k sobě a zavřou předek, posledních 50 vozů krajních řad „nazad ostavených k zavření“ zavře zadek. Vůz
// dojede se zápřahem, kam to jde, koně se vypřáhnou a odvedou doprostřed a na místo vůz dotlačí jeho lidé – vozy stojí
// tak těsně, že se jim překrývají kola (Hausbuch, Heerlager fol. 53r). Lidé krajních řad se pak sejdou do haufců
// „jako po stu“ za vozy. Čistý JS.

import { rng, nahodnaSrst, SESTAVA, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT, vzoryHoufcu } from "../vlckuv-heerzug/vojsko.js";
import { vyrobce } from "./rad.js";
import { postavPesi } from "./pesi.js";

const R = SESTAVA.rozestup;                               // 15 m na vůz na pochodu (jako Vlčkův Heerzug)
export const RADY = [
  { jm: "krajní levá", z: -40, vozu: 300, druh: "delovy", posun: 0 },
  { jm: "prostřední levá", z: -28, vozu: 200, druh: "proutenny", posun: 50 },
  { jm: "prostřední pravá", z: 28, vozu: 200, druh: "proutenny", posun: 50 },
  { jm: "krajní pravá", z: 40, vozu: 300, druh: "delovy", posun: 0 },
];
const KOPACI = ["pechota_sekernik_O3", "pechota_muz_O5"];
const LIDI = [16, 22];                                    // lidí u vozu (Martin: jako v Heerzugu)
const NA_HAUFEC = 5;                                      // vozů na haufec „jako po stu“ (5 × asi 19 lidí) – odhad
const KONI = 300, PACHOLAT = 30;                          // odhad
const BILA = "#f2efe6", CERNA = "#1f1c1a";                // korouhve „najlépe jest bílých a černých“

// --- zavírání hradby -------------------------------------------------------------------------------------------
// Krajní řada má o 100 vozů víc než prostřední: 50 vpředu a 50 vzadu z každé strany zavře předek i zadek, takže
// krajní řady stojí 50 vozů od středu. Prostřední řady v třetinách (odhad). Pohyb je zrychlený.
const R_HRADBY = 3.8;                                     // m na vůz: kola (±1,2 m, průměr 1,65) se překrývají
const R_PROSTR = 3.5;                                     // m – prostřední řady, ať zbude místo pro koně u předku a zadku
const STRIDA = 0.15;                                      // m – vozy střídavě o kus vedle sebe, kola vedle sebe, ne v sobě
const W2 = 50 * R_HRADBY;                                 // m – krajní řady od středu
const ZM = W2 / 3;                                        // m – prostřední řady od středu (odhad)
const VPRED = 200;                                        // m – o kolik vojsko popojede, než se rozestoupí
const OBLOUK = 8;                                         // m – poloměr zatáčky v rohu
const PREDNICH = 250;                                     // vozy 0–249 krajní řady vedou předek, 250–299 zavřou zadek
const S_POTAHEM = 10.5;                                   // m – kam vůz dojede se zápřahem (koně až k zádi vozu před ním)
// rychlosti jako při rozestupování (Martin 2026-12-12: ne „vrtule“); zavření trvá pár minut, zrychlit jde tlačítkem
const V_JIZDA = 20, V_TLAK = 12, V_KONE = 12;             // m/s
const T_VYPREZ = 0.3, T_LIDE = 0.8;                       // s – vypřažení, přeskupení lidí
const NOHY = 0.03;                                        // zrychleno: kroky a kola jen pomalu (jinak by se míhaly)
const T_STOJI = 4, T_ROZESTUP = 12, T_HAUFCI = 8, T_HOTOVO = 6;
const plynule = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
// dráha v rohu: po z = Z ke +x, v rohu xr oblouk o poloměru OBLOUK dovnitř (ke středu), pak rovně ke středu;
// s = 0 na začátku oblouku → [x, z, natočení]; sg = strana (+1 vpravo, −1 vlevo)
function naDraze(s, xr, Z, sg) {
  const r = OBLOUK, A = (Math.PI / 2) * r;
  if (s <= 0) return [xr - r + s, Z, 0];
  if (s < A) { const f = s / r; return [xr - r + r * Math.sin(f), Z - sg * r + sg * r * Math.cos(f), sg * f]; }
  return [xr, Z - sg * r - sg * (s - A), (sg * Math.PI) / 2];
}
const KONEC = (Math.PI / 2) * OBLOUK + W2 - OBLOUK - R_HRADBY / 2;   // s, kde se čela obou stran potkají
const XR = VPRED + OBLOUK;                                // roh předku (krajní řady mají čelo v x = 0)
const XZ = (XR - OBLOUK) + (KONEC - 249 * R_HRADBY) - 0.7;   // roh zadku: zatáčka těsně za posledním vozem boku

class Zavirani {
  constructor(st) {
    this.vlastni = true;
    this.ujeto = 0;                                       // kamera stojí
    this.pauza = 6;
    this.vystrely = [];
    this.vyska = st.vyska || null;
    this.kusy = st.kusy;
    const t2 = (this.t2 = T_STOJI + T_ROZESTUP);
    // vozy po řadách (index jednotky → w); dráhy: předek a zadek krajních řad v rohu, prostřední rovně
    this.vozy = st.jednotky.map((j, n) => {
      if (j.druh !== "vuz") return null;
      const q = st.rady.find((r) => r.jm === j.rada), sg = Math.sign(q.z), krajni = q.vozu === 300;
      const w = { n, kusy: j.kusy, x: j.kusy.vuz.x, dz: j.kusy.vuz.z - q.z, q, sg, i: j.i, krajni, dovnitr: -sg };
      w.Z = sg * (krajni ? W2 : ZM);
      w.dZ = w.Z - q.z;
      w.thR = Math.atan2(-w.dZ, VPRED);                   // natočení při rozestupování (šikmo do strany)
      w.strida = (j.i % 2 ? 1 : -1) * STRIDA;
      const x1 = w.x + VPRED;                             // po rozestoupení
      if (krajni && j.i < PREDNICH) Object.assign(w, { roh: XR, s0: x1 - (XR - OBLOUK), sFin: KONEC - j.i * R_HRADBY, R: R_HRADBY });
      else if (krajni) Object.assign(w, { roh: XZ, s0: x1 - (XZ - OBLOUK), sFin: KONEC - (j.i - PREDNICH) * R_HRADBY, R: R_HRADBY });
      else Object.assign(w, { roh: null, s0: x1, sFin: (XR - 26) - j.i * R_PROSTR, R: R_PROSTR });   // čelo 26 m za předkem
      w.pre = w.sFin - (S_POTAHEM - w.R);                 // sem dojede se zápřahem, zbytek dotlačí lidé
      return w;
    });
    // řady: vůz čeká na předchozí (fronta po S_POTAHEM), u něj se vypřahá, když předchozí stojí na místě
    this.rady = st.rady.map((q) => this.vozy.filter((w) => w && w.q === q).sort((a, b) => a.i - b.i));
    for (const rada of this.rady) rada.forEach((w, n) => {
      w.pred = n > 0 ? rada[n - 1] : null;
      const tVolne = t2 + (w.pre - w.s0) / V_JIZDA;
      w.tU = Math.max(tVolne, w.pred ? w.pred.tFin : -Infinity);
      w.tFin = w.tU + T_VYPREZ + (w.sFin - w.pre) / V_TLAK;
    });
    const V = this.vozy.filter(Boolean);
    // koně s vozkou se po vypřažení odvedou doprostřed: z boku do uličky mezi krajní a prostřední řadou, z předku
    // a zadku kousek dovnitř, od prostředních řad k placu; dvě řady koní, rozestrčené (v rozích se sbíhají)
    for (const w of V) {
      const [x, z, th] = this.pozNaDraze(w, w.pre), [xf, zf, thf] = this.pozNaDraze(w, w.sFin), rad = w.i % 2 ? 1 : -1;
      let cx, cz;
      if (!w.krajni) { cx = xf; cz = w.sg * (ZM - 22) + 4 * rad; }
      else if (Math.abs(thf) < Math.PI / 4) { cx = xf; cz = w.sg * (W2 + ZM) / 2 + 4 * rad; }
      else if (w.i < PREDNICH) { cx = XR - 13 + 2 * rad; cz = zf; }
      else { cx = XZ + 13 + 2 * rad; cz = zf; }
      if (w.krajni) {                                     // v rozích dovnitř: od předku a zadku 11 m, od boků 12 m
        cx = Math.max(XZ + 11, Math.min(XR - 11, cx));
        cz = Math.max(-(W2 - 12), Math.min(W2 - 12, cz));
      }
      w.vyprez = { x, z, th, cx, cz, thw: Math.atan2(-(cz - z), cx - x) };
    }
    const MEZ = 4, bunka = (x, z) => `${Math.floor(x / MEZ)},${Math.floor(z / MEZ)}`;
    for (let krok = 0; krok < 40; krok++) {
      const mriz = new Map();
      for (const w of V) { const b = bunka(w.vyprez.cx, w.vyprez.cz); if (!mriz.has(b)) mriz.set(b, []); mriz.get(b).push(w.vyprez); }
      let hnuto = 0;
      for (const w of V) {
        const c = w.vyprez, i0 = Math.floor(c.cx / MEZ), k0 = Math.floor(c.cz / MEZ);
        for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const o of mriz.get(`${i0 + a},${k0 + b}`) || []) {
          if (o === c) continue;
          let dx = c.cx - o.cx, dz = c.cz - o.cz, d = Math.hypot(dx, dz);
          if (d < 1e-6) { dx = c.cx < 0 ? -1e-3 : 1e-3; dz = 0; d = 1e-3; }   // stejný cíl: odsunout podél x
          if (d < MEZ) { const p = (MEZ - d) / 2 / d; c.cx += dx * p; c.cz += dz * p; o.cx -= dx * p; o.cz -= dz * p; hnuto++; }
        }
      }
      if (!hnuto) break;
    }
    // kroky: předek (krajní řady 0–249 a prostřední řady), zadek (posledních 50), haufci po stu
    const konecPredku = Math.max(...V.filter((w) => !w.krajni || w.i < PREDNICH).map((w) => w.tFin));
    const konecZadku = Math.max(...V.map((w) => w.tFin));
    this.tH = konecZadku + 0.5;
    this.kroky = [
      { trvani: T_STOJI, popis: "Tisíc vozů ve čtyřech řadách, krajní „puoldruhéhokrát“ delší než prostřední; u každého vozu jeho lidé." },
      { trvani: T_ROZESTUP, popis: "Řady se rozestoupí, „aby se zavříti mohl předek i zadek“ (zrychleno)." },
      { trvani: konecPredku - t2, popis: "Předek: čela krajních řad se stočí k sobě, „aby jeden na druhého korúhev hleděl … aby rovně vozy zavřeli“. Vůz dojede se zápřahem, koně se vypřáhnou a odvedou doprostřed a vůz dotlačí jeho lidé." },
      { trvani: this.tH - konecPredku, popis: "Zadek: vozy, „kteříž nazad ostaveni k zavření budú“, zavřou zadek." },
      { trvani: T_HAUFCI, popis: "Lidé krajních řad – „haufci zděláni, jako po stu branných, uvedeni za ty řady, aby bránili vozuov jako zdí“." },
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
  pozNaDraze(w, s) {
    if (w.roh === null) return [s, w.Z + w.strida, 0];
    const [x, z, th] = naDraze(s, w.roh, w.Z, w.sg);
    return [x + w.strida * Math.sin(th), z + w.strida * Math.cos(th), th];
  }
  // dráha vozu v čase t (sPred: dráha předchozího vozu téže řady ve stejném čase)
  sVozu(w, t, sPred) {
    if (t >= w.tU) return t < w.tU + T_VYPREZ ? w.pre : Math.min(w.sFin, w.pre + V_TLAK * (t - w.tU - T_VYPREZ));
    let s = Math.min(w.s0 + V_JIZDA * (t - this.t2), w.pre);
    const p = w.pred;
    if (p && p.roh === w.roh) s = Math.min(s, sPred - S_POTAHEM);
    else if (p && t < p.tFin) s = Math.min(s, this.pozNaDraze(p, sPred)[0] - (w.roh - OBLOUK) - S_POTAHEM);   // první vůz zadku za posledním boku
    return s;
  }
  // polohy všech vozů v čase t → pole [x, z, natočení] po indexech jednotek
  polohy(t) {
    const poz = new Array(this.vozy.length).fill(null);
    const ur = (t - T_STOJI) / T_ROZESTUP, e1 = plynule(ur);
    for (const rada of this.rady) {
      let sPred = 0;
      for (const w of rada) {
        const n = w.n;
        if (ur < 1) {
          const bok = w.dz + (w.strida - w.dz) * e1;
          poz[n] = [w.x + VPRED * e1, w.Z - w.dZ + bok + w.dZ * e1, ur <= 0 ? 0 : w.thR * Math.min(1, 6 * ur, 6 * (1 - ur))];
          continue;
        }
        const s = this.sVozu(w, t, sPred);
        poz[n] = this.pozNaDraze(w, s);
        sPred = s;
      }
    }
    return poz;
  }
  posun(k, x, z, rot) {
    const d = Math.hypot(x - k.px, z - k.pz);
    if (d > 1e-6 && this.vyska) k.py = this.vyska(x, z);
    k.ujeto += d * NOHY;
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
      const [x, z, th] = poz[n];
      this.posun(w.kusy.vuz, x, z, th);
      const v = w.vyprez, tk = t - w.tU - T_VYPREZ / 2;   // koně s vozkou: zapřažení, nebo odvádění doprostřed
      let kx = x, kz = z, kth = th;
      if (tk > 0) {
        const dl = Math.hypot(v.cx - v.x, v.cz - v.z), e = Math.min(1, (tk * V_KONE) / Math.max(dl, 1e-3));
        kx = v.x + (v.cx - v.x) * e; kz = v.z + (v.cz - v.z) * e; kth = v.thw;
      }
      this.posun(w.kusy.tym, kx, kz, kth);
      this.posun(w.kusy.vozka, kx, kz, kth);
    }
    const ep = plynule((t - this.t2) / 3), eh = plynule((t - this.tH) / T_HAUFCI);
    const dxPlac = poz[this.hlava.n][0] - this.hlava.x;
    const svet = (p, lx, lz) => { const c = Math.cos(p[2]), s = Math.sin(p[2]); return [p[0] + lx * c + lz * s, p[1] - lx * s + lz * c]; };
    for (const k of this.kusy) {
      if (k.plac) { this.posun(k, k.x + dxPlac, k.z, k.rot); continue; }
      const v = k.vazba;
      if (!v) continue;
      const p = poz[v.w];
      if (k.lide === undefined) {                          // korouhve a kopáči jedou s vozem
        let { lx, lz } = v;
        if (v.dovnitr) { lx -= 22 * ep; lz += v.dovnitr * 10 * ep; }   // kopáči při zavírání ustoupí vedle čelního vozu
        const [x, z] = svet(p, lx, lz);
        this.posun(k, x, z, p[2] + v.lrot);
        continue;
      }
      // lidé u vozu: jdou u zápřahu, při vypřažení se postaví k vozu a tlačí, pak zůstanou u vozu (krajní řady
      // se nakonec sejdou do haufců)
      const w = this.vozy[v.w], ven = p[2] + v.ven;
      let [x, z] = svet(p, v.lx, v.lz), rot = p[2] + v.lrot;
      if (t > w.tU) {
        const [tx, tz] = svet(p, k.tlak.lx, k.tlak.lz), e = plynule((t - w.tU) / T_LIDE);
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
  const vzory = vzoryHoufcu(rozvrh);

  // vozy a jejich lidé; vozIndex: (řada, i) → index jednotky vozu (na vozy se váží lidé, korouhve a kopáči)
  const vozIndex = new Map(), lidiVozu = new Map();
  for (const rada of rady) {
    for (let i = 0; i < rada.vozu; i++) {
      const x = rada.x0 - i * R + (r() - 0.5) * 0.6, z = rada.z + (r() - 0.5) * 0.4;
      const sab = vyber(sablony[rada.druh]), faze = r(), srsti = {};
      for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
      const vuz = kus(sab.vuz, x, z, 0, 1, faze), tym = kus(sab.tym, x, z, 0, 1, faze, srsti), vozka = kus(sab.vozka_soubor, x, z, 0, 1, faze);
      const w = jednotky.length;
      vozIndex.set(`${rada.jm}|${i}`, w);
      jednotky.push({ druh: "vuz", rada: rada.jm, i, kusy: { vuz, tym, vozka }, oteze: sab.oteze || [], otezeTymu: sab.tym });
      // 16–22 lidí u zápřahu na vnitřní straně řady (vzor z Heerzugu); při vypřažení se postaví k vozu a tlačí,
      // na konci stojí za vozem
      const d = dovnitr(rada), vzor = vyber(vzory), n = Math.min(LIDI[0] + Math.floor(r() * (LIDI[1] - LIDI[0] + 1)), vzor.length), lidi = [];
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

  // kopáči: dvacet před každou řadou, 5 × 4
  for (const q of rady) {
    for (let m = 0; m < 20; m++) {
      const k = pesak(KOPACI[m % 2], q.x0 + 20 + Math.floor(m / 5) * 1.6, q.z + ((m % 5) - 2) * 1.3);
      k.kopac = q.jm;
      navaz(k, q, 0);
      k.vazba.dovnitr = dovnitr(q);
    }
  }

  // plac: koně jízdních u korouhví prostředních řad, mezi nimi pacholata
  const xk = pl.x0 - 25;
  for (let i = 0; i < KONI; i++) {
    const x = xk - Math.floor(i / 15) * 2.8 + (r() - 0.5) * 0.8, z = ((i % 15) - 7) * 2 + (r() - 0.5) * 0.6;
    const k = kus("kun_jezdecky", x, z, (r() - 0.5) * 0.5, 0.97 + 0.06 * r(), r(), { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 });
    k.volny = k.plac = true;
  }
  for (let i = 0; i < PACHOLAT; i++) {
    const k = pesak("pechota_muz_O5", xk - 1 - Math.floor(i / 3) * 5.6, ((i % 3) - 1) * 9 + 1);
    k.pacholek = k.plac = true;
  }
  // dva haufce s hejtmanem a praporcem: jeden posílí předek, druhý zadek
  for (const [jm, x] of [["předek", xk - KONI / 15 * 2.8 - 30], ["zadek", xk - KONI / 15 * 2.8 - 600]]) {
    for (const k of postavPesi("pesi500", { rozvrh }, seed, { dx: x, dz: 0, r }).kusy) { k.placHauf = jm; k.plac = true; kusy.push(k); }
    v.jezdec("korouhev", "hejtman", -1, x + 6, 0);
    v.jednotky[v.jednotky.length - 1].role = "hejtman";
    for (const k of Object.values(v.jednotky[v.jednotky.length - 1].kusy)) k.plac = true;
  }
  kusy.push(...v.kusy);
  jednotky.push(...v.jednotky);

  let x0 = -Infinity, x1 = Infinity, z0 = Infinity, z1 = -Infinity;
  for (const k of kusy) { x0 = Math.max(x0, k.x); x1 = Math.min(x1, k.x); z0 = Math.min(z0, k.z); z1 = Math.max(z1, k.z); }
  // obrys: sestava i zavřená hradba (vojsko při rozestupování popojede o VPRED, krajní řady do ±W2)
  return { kusy, jednotky, rady, haufcu: id,
    obrys: { x0: Math.max(x0, XR + 30) + 10, x1: x1 - 10, z0: Math.min(z0, -W2 - 15) - 10, z1: Math.max(z1, W2 + 15) + 10 } };
}

export const HRADBA = {
  pocet: "hradba",
  nazev: "Vozy k boji",
  titulek: "„Jiné šikování vuzuov“ – tisíc vozů se zavře do hradby, korouhve, haufci po stu, koně na placu",
  citat: "Jest-li žeby VMti bylo potřebí k boji s nepřátely vašimi, takto se rač kázati připraviti a boj postaviti, aby k tisíci vozuov dvadceti tisíc branných lidí bylo. Což bude vozuov v prostředních řadech počtem, aby puoldruhéhokrát v krajných řadech tolikéž bylo na pravé i na levé ruce, aby se zavříti mohl předek i zadek. Osm korúhví znamenitých neb zřetedlných k tomu má býti; a najlépe jest bílých a černých. … Před každým řadem vozuov, což koli jich bude, aby bylo dvadceti pěších s motykami, s lopalami a s sekyrami, aby cesty opravovali. … koni jejich mají na plac u prostřed vozuov uvedeni býti, k oněm dvěma korúhvem; a ty mají pacholata a lidé nebranní držeti. … Pak na pravé ruce i na levé v krajních řadech mají býti haufci zděláni, jako po stu branných, uvedeni za ty řady, aby bránili vozuov jako zdí. Pak máta dva haufce zuostavena a rozdělena býti, a hauf má každý jmíti svého hajtmana a jeden praporec anebo jednu korúhev a více nic. A ti haufové mají býti uvedeni na ten plac, kdež koně stojí: jest-li žeby bylo těžko předku, aby jeden hauf posílil; pakli by v zadek vskočili, aby druhý hauf zadku posílil",
  poznamky: [
    "Šíři hradby Vlček neuvádí – odvozena z počtů: přebytek krajních řad (50 vozů vpředu a 50 vzadu z každé strany) zavře předek i zadek, krajní řady proto stojí 50 vozů od středu. Vozy stojí tak těsně, že se jim překrývají kola (jako na Heerlageru v Hausbuchu); prostřední řady jsou v třetinách (odhad). Pohyb je zrychlený.",
    "Korouhve jsou bílé a černé („najlépe jest bílých a černých“); u kterých vozů přesně, Vlček neurčuje – odhad.",
    "Zatím bez modelu: haufnice (10 vpředu, 4 vzadu, po 4 na bocích), taras s berlou, prkna pod vozy, čtyři vozníci na voze, vozataji s lebkami a pavézami a desátníci (jeden na deset krajních vozů).",
    "U každého vozu jde 16–22 lidí jako ve Vlčkově Heerzugu, dohromady asi „dvadceti tisíc branných“; vůz na místo dotlačí oni. Lidé pěti sousedních vozů krajní řady pak tvoří jeden haufec „jako po stu“ (odhad).",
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
    `<b>Plac:</b> ${KONI} koní, ${PACHOLAT} pacholat, dva haufce s hejtmany`,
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
