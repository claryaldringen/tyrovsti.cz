// „Jiné šikování vuzuov“: tisíc vozů ve čtyřech řadách (krajní 300, prostřední 200 – „puoldruhéhokrát“). Osm
// korouhví u určených vozů, kopáči před řadami, haufci po stu za krajními řadami, na placu koně jízdních a dva haufce
// s hejtmany. Hradba se zavírá (Martin 2026-12-12, odvozeno z Vlčka): řady se rozestoupí, čela krajních řad se stočí
// k sobě a zavřou předek, posledních 50 vozů krajních řad „nazad ostavených k zavření“ dojede a zavře zadek. Čistý JS.

import { rng, nahodnaSrst, SESTAVA, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT } from "../vlckuv-heerzug/vojsko.js";
import { vyrobce } from "./rad.js";
import { postavPesi } from "./pesi.js";

const R = SESTAVA.rozestup;                               // 15 m na vůz (jako Vlčkův Heerzug)
export const RADY = [
  { jm: "krajní levá", z: -40, vozu: 300, druh: "delovy", posun: 0 },
  { jm: "prostřední levá", z: -28, vozu: 200, druh: "proutenny", posun: 50 },
  { jm: "prostřední pravá", z: 28, vozu: 200, druh: "proutenny", posun: 50 },
  { jm: "krajní pravá", z: 40, vozu: 300, druh: "delovy", posun: 0 },
];
const KOPACI = ["pechota_sekernik_O3", "pechota_muz_O5"];
const NA_HAUFEC = 10;                                     // vozů na jeden haufec po stu – odhad
const KONI = 300, PACHOLAT = 30;                          // odhad
const BILA = "#f2efe6", CERNA = "#1f1c1a";                // korouhve „najlépe jest bílých a černých“

// --- zavírání hradby -------------------------------------------------------------------------------------------
// Krajní řada má o 100 vozů víc než prostřední: 50 vpředu a 50 vzadu z každé strany zavře předek i zadek, takže
// krajní řady stojí 50 vozů od středu. Vozy jedou se zapřaženými koňmi (R na vůz); jak dojedou na místo, stáhnou se
// k sobě („vozy v hromadu strhovati“, oj pod předchozí vůz) a koně s vozkou se vypřáhnou a odvedou dovnitř.
// Prostřední řady v třetinách (odhad). Pohyb je zrychlený.
const R_HRADBY = 6.5;                                     // m na vůz v zavřené hradbě (odhad)
const R_PROSTR = 6.3;                                     // m – prostřední řady o kousek hustší, ať se vejdou dovnitř
const W2 = 50 * R_HRADBY;                                 // m – krajní řady od středu
const ZM = W2 / 3;                                        // m – prostřední řady od středu (odhad)
const VPRED = 300;                                        // m – o kolik vojsko popojede, než se rozestoupí
const OBLOUK = 10;                                        // m – poloměr zatáčky v rohu
const PREDNICH = 250;                                     // vozy 0–249 krajní řady vedou předek, 250–299 zavřou zadek
const RYCHLOST_Z = 100;                                   // m/s – zrychleno
const VYPREZ = 1.5, VYPREZ_DOVNITR = 12, VYPREZ_VZAD = 3; // s, m – koně odvedou dovnitř
const NOHY = 0.03;                                        // zrychleno: kroky a kola jen pomalu (jinak by se míhaly)
const T_STOJI = 4, T_ROZESTUP = 15, T_HOTOVO = 6;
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

class Zavirani {
  constructor(st) {
    this.vlastni = true;
    this.ujeto = 0;                                       // kamera stojí
    this.pauza = 6;
    this.vystrely = [];
    this.vyska = st.vyska || null;
    this.kusy = st.kusy;
    const t2 = T_STOJI + T_ROZESTUP;
    const xr = VPRED + OBLOUK;                            // roh předku (krajní řady mají čelo v x = 0)
    const x249 = (xr - OBLOUK) + (KONEC - 249 * R_HRADBY);   // poslední vůz boku
    const xz = x249 - 3;                                  // roh zadku: zatáčka kousek za posledním vozem boku
    this.vozy = st.jednotky.map((j) => {
      if (j.druh !== "vuz") return null;
      const q = st.rady.find((r) => r.jm === j.rada), sg = Math.sign(q.z), krajni = q.vozu === 300;
      const w = { kusy: j.kusy, x: j.kusy.vuz.x, dz: j.kusy.vuz.z - q.z, q, sg, i: j.i, krajni };
      w.Z = sg * (krajni ? W2 : ZM);
      w.dZ = w.Z - q.z;
      w.thR = Math.atan2(-w.dZ, VPRED);                   // natočení při rozestupování (šikmo do strany)
      const x1 = w.x + VPRED;                             // po rozestoupení
      if (krajni && j.i < PREDNICH) Object.assign(w, { k: j.i, roh: xr, s0: x1 - (xr - OBLOUK), sFin: KONEC - j.i * R_HRADBY, vlak: "predek" });
      else if (krajni) Object.assign(w, { k: j.i - PREDNICH, roh: xz, s0: x1 - (xz - OBLOUK), sFin: KONEC - (j.i - PREDNICH) * R_HRADBY, vlak: "zadek" });
      else Object.assign(w, { k: j.i, roh: null, s0: x1, sFin: (xr - 25) - j.i * R_PROSTR, vlak: "predek" });   // čelo 25 m za předkem
      w.D = w.sFin - w.s0;
      return w;
    });
    const V = this.vozy.filter(Boolean);
    const trvani = (vlak) => Math.max(...V.filter((w) => w.vlak === vlak).map((w) => w.D)) / RYCHLOST_Z + VYPREZ + 1;
    const d2 = trvani("predek"), d3 = trvani("zadek"), t3 = t2 + d2;
    for (const w of V) { w.tStart = w.vlak === "predek" ? t2 : t3; w.tStop = w.tStart + w.D / RYCHLOST_Z; }
    // vypřažení: koně vozu se odvedou, když se zastaví vůz před ním (u čelního vozu při jeho zastavení)
    const vlaky = new Map();
    for (const w of V) { const kl = `${w.q.jm}|${w.vlak}`; if (!vlaky.has(kl)) vlaky.set(kl, []); vlaky.get(kl)[w.k] = w; }
    for (const vl of vlaky.values()) vl.forEach((w, k) => {
      w.tVyprez = k === 0 ? w.tStop : vl[k - 1].tStop;
      const [x, z, th] = this.pozVozu(w, w.tVyprez), lx = -VYPREZ_VZAD, lz = -w.sg * VYPREZ_DOVNITR;
      w.vyprez = { x, z, th, cx: x + lx * Math.cos(th) + lz * Math.sin(th), cz: z - lx * Math.sin(th) + lz * Math.cos(th) };
    });
    // cíle vypřažených koní rozestrčit: v rozích se sbíhají – nejméně 5 m od sebe i od stojících vozů
    const vozyNaKonci = V.map((w) => this.pozVozu(w, w.tStop + 1));
    const MEZ = 5, bunka = (x, z) => `${Math.floor(x / MEZ)},${Math.floor(z / MEZ)}`;
    const mrizVozu = new Map();
    for (const [x, z] of vozyNaKonci) { const b = bunka(x, z); if (!mrizVozu.has(b)) mrizVozu.set(b, []); mrizVozu.get(b).push([x, z]); }
    const okoli = (m, x, z) => { const i = Math.floor(x / MEZ), k = Math.floor(z / MEZ), r = []; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) r.push(...(m.get(`${i + a},${k + b}`) || [])); return r; };
    for (let krok = 0; krok < 40; krok++) {
      const mriz = new Map();
      for (const w of V) { const b = bunka(w.vyprez.cx, w.vyprez.cz); if (!mriz.has(b)) mriz.set(b, []); mriz.get(b).push(w.vyprez); }
      let hnuto = 0;
      for (const w of V) {
        const c = w.vyprez;
        for (const o of okoli(mriz, c.cx, c.cz)) {
          if (o === c) continue;
          const dx = c.cx - o.cx, dz = c.cz - o.cz, d = Math.hypot(dx, dz) || 1e-3;
          if (d < MEZ) { const p = (MEZ - d) / 2 / d; c.cx += dx * p; c.cz += dz * p; o.cx -= dx * p; o.cz -= dz * p; hnuto++; }
        }
        for (const [x, z] of okoli(mrizVozu, c.cx, c.cz)) {
          const dx = c.cx - x, dz = c.cz - z, d = Math.hypot(dx, dz) || 1e-3;
          if (d < MEZ) { c.cx += (dx * (MEZ - d)) / d; c.cz += (dz * (MEZ - d)) / d; hnuto++; }
        }
      }
      if (!hnuto) break;
    }
    this.hlava = V.find((w) => !w.krajni && w.i === 0);   // plac jede s čelem prostřední řady
    this.kroky = [
      { trvani: T_STOJI, popis: "Tisíc vozů ve čtyřech řadách, krajní „puoldruhéhokrát“ delší než prostřední." },
      { trvani: T_ROZESTUP, popis: "Řady se rozestoupí, „aby se zavříti mohl předek i zadek“ (zrychleno)." },
      { trvani: d2, popis: "Předek: čela krajních řad se stočí k sobě, „aby jeden na druhého korúhev hleděl … aby rovně vozy zavřeli“. Vozy se stahují „v hromadu“, koně se vypřahají." },
      { trvani: d3, popis: "Zadek: vozy, „kteříž nazad ostaveni k zavření budú“, dojedou a zavřou zadek." },
      { trvani: T_HOTOVO, popis: "Hradba je zavřená, koně jsou uvnitř." },
    ];
    this.delka = this.kroky.reduce((a, k) => a + k.trvani, 0);
    this.t2 = t2;
    this.restart();
  }
  restart() {
    this.t = 0;
    this.vystrely = [];
    for (const k of this.kusy) { k.px = k.x; k.pz = k.z; k.prot = k.rot; k.ujeto = 0; k.py = this.vyska ? this.vyska(k.x, k.z) : 0; }
    this.popis = this.kroky[0].popis;
  }
  // poloha vozu v čase t → [x, z, natočení]
  pozVozu(w, t) {
    const ur = (t - T_STOJI) / T_ROZESTUP, e1 = plynule(ur);
    if (ur < 1) return [w.x + VPRED * e1, w.Z - w.dZ + w.dz + w.dZ * e1, ur <= 0 ? 0 : w.thR * Math.min(1, 6 * ur, 6 * (1 - ur))];
    const s = w.s0 + Math.max(0, Math.min(w.D, (t - w.tStart) * RYCHLOST_Z));
    if (w.roh === null) return [s, w.Z + w.dz, 0];
    const [x, z, th] = naDraze(s, w.roh, w.Z, w.sg);
    return [x + w.dz * Math.sin(th), z + w.dz * Math.cos(th), th];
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
    const poz = this.vozy.map((w) => (w ? this.pozVozu(w, t) : null));
    for (let n = 0; n < this.vozy.length; n++) {
      const w = this.vozy[n];
      if (!w) continue;
      const [x, z, th] = poz[n];
      this.posun(w.kusy.vuz, x, z, th);
      const u = (t - w.tVyprez) / VYPREZ;                 // koně s vozkou: zapřažení, nebo odvádění dovnitř
      let kx = x, kz = z, kth = th;
      if (u > 0) { const e = plynule(u), v = w.vyprez; kx = v.x + (v.cx - v.x) * e; kz = v.z + (v.cz - v.z) * e; kth = v.th; }
      this.posun(w.kusy.tym, kx, kz, kth);
      this.posun(w.kusy.vozka, kx, kz, kth);
    }
    const h = this.hlava, ep = plynule((t - this.t2) / 4), dxPlac = poz[this.vozy.indexOf(h)][0] - h.x;
    for (const k of this.kusy) {
      if (k.plac) { this.posun(k, k.x + dxPlac, k.z, k.rot); continue; }
      const v = k.vazba;
      if (!v) continue;
      let { lx, lz } = v;
      if (v.dovnitr) { lx -= 22 * ep; lz += v.dovnitr * 10 * ep; }   // kopáči při zavírání ustoupí vedle čelního vozu
      const [x, z, th] = poz[v.w], c = Math.cos(th), s = Math.sin(th);
      this.posun(k, x + lx * c + lz * s, z - lx * s + lz * c, th + v.lrot);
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

  // vozy; vozIndex: (řada, i) → index jednotky vozu (na vozy se váží haufci, korouhve a kopáči)
  const vozIndex = new Map();
  for (const rada of rady) {
    for (let i = 0; i < rada.vozu; i++) {
      const x = rada.x0 - i * R + (r() - 0.5) * 0.6, z = rada.z + (r() - 0.5) * 0.4;
      const sab = vyber(sablony[rada.druh]), faze = r(), srsti = {};
      for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
      const vuz = kus(sab.vuz, x, z, 0, 1, faze), tym = kus(sab.tym, x, z, 0, 1, faze, srsti), vozka = kus(sab.vozka_soubor, x, z, 0, 1, faze);
      vozIndex.set(`${rada.jm}|${i}`, jednotky.length);
      jednotky.push({ druh: "vuz", rada: rada.jm, i, kusy: { vuz, tym, vozka }, oteze: sab.oteze || [], otezeTymu: sab.tym });
    }
  }
  const [kl, pl, pp, kp] = rady;
  const dovnitr = (q) => (q.z < 0 ? 1 : -1);
  // kus jede s vozem (q, i): poloha a natočení vůči vozu
  const navaz = (k, q, i) => {
    const w = jednotky[vozIndex.get(`${q.jm}|${Math.max(0, Math.min(q.vozu - 1, i))}`)].kusy.vuz;
    k.vazba = { w: vozIndex.get(`${q.jm}|${Math.max(0, Math.min(q.vozu - 1, i))}`), lx: k.x - w.x, lz: k.z - w.z, lrot: k.rot };
  };

  // korouhve: jezdec s korouhví vedle vozu na vnitřní straně
  const v = vyrobce(jezdci, r);
  const korouhev = (q, i, barva) => {
    v.jezdec("korouhev", "korouhve", -1, q.x0 - i * R + 2, q.z + dovnitr(q) * 3.5);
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

  // haufci po stu za krajními řadami: na každých NA_HAUFEC vozů jeden, 4 řady po 25 podél řady
  const typyHaufu = (() => { const t = []; for (const p of rozvrh.postavy) if (/^P\d/.test(p.skupina)) t.push("pechota_" + p.typ); return t; })();
  let id = 0;
  for (const q of [kl, kp]) {
    for (let s = 0; s * NA_HAUFEC < q.vozu; s++) {
      const xs = q.x0 - (s * NA_HAUFEC + (NA_HAUFEC - 1) / 2) * R;
      for (let m = 0; m < 100; m++) {
        const k = pesak(vyber(typyHaufu), xs + ((m % 25) - 12) * 1.2, q.z + dovnitr(q) * (4 + Math.floor(m / 25) * 1.2));
        k.haufec = id;
        navaz(k, q, s * NA_HAUFEC + NA_HAUFEC / 2);    // celý haufec jede s prostředním vozem svého úseku
      }
      id++;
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
  for (const [jm, x] of [["předek", xk - KONI / 15 * 2.8 - 30], ["zadek", pl.x1 + 120]]) {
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
    obrys: { x0: Math.max(x0, VPRED + OBLOUK + 30) + 10, x1: x1 - 10, z0: Math.min(z0, -W2 - 15) - 10, z1: Math.max(z1, W2 + 15) + 10 } };
}

export const HRADBA = {
  pocet: "hradba",
  nazev: "Vozy k boji",
  titulek: "„Jiné šikování vuzuov“ – tisíc vozů, korouhve, haufci po stu, koně na placu",
  citat: "Jest-li žeby VMti bylo potřebí k boji s nepřátely vašimi, takto se rač kázati připraviti a boj postaviti, aby k tisíci vozuov dvadceti tisíc branných lidí bylo. Což bude vozuov v prostředních řadech počtem, aby puoldruhéhokrát v krajných řadech tolikéž bylo na pravé i na levé ruce, aby se zavříti mohl předek i zadek. Osm korúhví znamenitých neb zřetedlných k tomu má býti; a najlépe jest bílých a černých. … Před každým řadem vozuov, což koli jich bude, aby bylo dvadceti pěších s motykami, s lopalami a s sekyrami, aby cesty opravovali. … koni jejich mají na plac u prostřed vozuov uvedeni býti, k oněm dvěma korúhvem; a ty mají pacholata a lidé nebranní držeti. … Pak na pravé ruce i na levé v krajních řadech mají býti haufci zděláni, jako po stu branných, uvedeni za ty řady, aby bránili vozuov jako zdí. Pak máta dva haufce zuostavena a rozdělena býti, a hauf má každý jmíti svého hajtmana a jeden praporec anebo jednu korúhev a více nic. A ti haufové mají býti uvedeni na ten plac, kdež koně stojí: jest-li žeby bylo těžko předku, aby jeden hauf posílil; pakli by v zadek vskočili, aby druhý hauf zadku posílil",
  poznamky: [
    "Šíři hradby Vlček neuvádí – odvozena z počtů: přebytek krajních řad (50 vozů vpředu a 50 vzadu z každé strany) zavře předek i zadek, krajní řady proto stojí 50 vozů od středu. Vozy se na místě stáhnou k sobě („vozy v hromadu strhovati“), asi 6,5 m na vůz, a koně se vypřáhnou dovnitř; prostřední řady jsou v třetinách (odhad). Pohyb je zrychlený.",
    "Korouhve jsou bílé a černé („najlépe jest bílých a černých“); u kterých vozů přesně, Vlček neurčuje – odhad.",
    "Zatím bez modelu: haufnice (10 vpředu, 4 vzadu, po 4 na bocích), taras s berlou, prkna pod vozy, čtyři vozníci na voze, vozataji s lebkami a pavézami a desátníci (jeden na deset krajních vozů).",
    "Haufců „jako po stu branných“ je za každou krajní řadou 30 – jeden na každých deset vozů, ve čtyřech řadách po 25 (počet a tvar odhad). Jak rozdělit všech dvacet tisíc branných, Vlček podrobně neříká.",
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
    `<b>Haufci po stu:</b> ${st.haufcu} za krajními řadami`,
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
