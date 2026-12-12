// „Když vojsko veliké táhne“: 200 koní napřed (z nich koněberci), 250 v honcích, 500 v posilcích, 1000 a 2000 –
// jeden za druhým. Táhne jako ostatní šiky (Pochod). Čistý JS.

import { rng } from "../vlckuv-heerzug/vojsko.js";
import { sikPro, postavSik, MEZERA_HAUFU, HONCI, POSILCI } from "./rad.js";
import { jizda } from "./jizda.js";

const KONEBERCU = 12;                    // odhad
const DVOJICE = [[200, -120], [222, -40], [230, 40], [212, 120], [150, -180], [150, 180]];   // m před čelem, z – odhad
const JMENA = { 200: "napřed", 250: "v honcích, rozptýleně", 500: "v posilcích, v chumlu", 1000: "", 2000: "" };

function postavTazeni({ jezdci }, seed = 1490) {
  const kusy = [], jednotky = [], oddily = [], haufy = [];
  let predX1 = null;
  const pridej = (p, st) => {
    const x0 = Math.max(...st.oddily.map((o) => o.x0)), x1 = Math.min(...st.oddily.map((o) => o.x1));
    const dx = predX1 === null ? -x0 : predX1 - MEZERA_HAUFU - x0;
    for (const k of st.kusy) { k.x += dx; k.px = k.x; }
    for (const j of st.jednotky) j.hauf = p;
    for (const o of st.oddily) { o.x0 += dx; o.x1 += dx; o.hauf = p; }
    kusy.push(...st.kusy); jednotky.push(...st.jednotky); oddily.push(...st.oddily);
    haufy.push({ pocet: p, jm: JMENA[p], x0: x0 + dx, x1: x1 + dx,
      z0: Math.min(...st.oddily.map((o) => o.z0)), z1: Math.max(...st.oddily.map((o) => o.z1)) });
    predX1 = x1 + dx;
    return st;
  };
  const prvni = pridej(200, postavSik(sikPro(200), jezdci, seed));
  // honci rozptýleně, posilci v chumlu (jako u 100 jezdců; plocha je odhad)
  for (const [p, jm, tvar, ab] of [[250, "honci", HONCI, { a: 45, b: 105, mx: 5, mz: 5 }], [500, "posilci", POSILCI, { a: 41, b: 32.5 }]]) {
    const j = jizda(jezdci, rng(seed + p));
    const o = j.volne({ pocet: p, x: 0, z: 0, skupina: jm, ...tvar, ...ab });
    pridej(p, { kusy: j.kusy, jednotky: j.jednotky, oddily: [{ jm, tvar: tvar.tvar, ...o }] });
  }
  for (const p of [1000, 2000]) pridej(p, postavSik(sikPro(p), jezdci, seed));

  // koněberci: „ti ať koněberky z sebe vyšlí“ – z posledních řad voje dvě stě, ve dvojicích daleko napřed
  const zVoje = prvni.jednotky.filter((u) => u.oddil === "voj").sort((a, b) => b.rada - a.rada).slice(0, KONEBERCU);
  zVoje.forEach((u, i) => {
    const [dx, z] = DVOJICE[Math.floor(i / 2)];
    const x = haufy[0].x0 + dx - (i % 2) * 2.5, zz = z + (i % 2) * 3;
    for (const k of [u.kusy.jezdec, u.kusy.kun]) { k.x = x; k.px = x; k.z = zz; k.pz = zz; }
    u.role = "koneberec";
  });
  const xs = kusy.map((k) => k.x), zs = kusy.map((k) => k.z);
  return { kusy, jednotky, oddily, haufy, obrys: { x0: Math.max(...xs) + 10, x1: Math.min(...xs) - 10, z0: Math.min(...zs) - 10, z1: Math.max(...zs) + 10 } };
}

export const TAZENI = {
  pocet: "tazeni",
  nazev: "Táhne-li velké vojsko",
  titulek: "„Když vojsko veliké táhne“ – 200 napřed s koněberci, 250 v honcích, 500 v posilcích, 1000, 2000",
  citat: "Když vojsko veliké táhne, pust dvě stě koní napřed; a ti ať koněberky z sebe vyšlí a stráže drží a hlédají. Item pusť za nimi puoltřetiho sta koní v honcích. It. pusť za nimi pět set v posilcích. It. za těmi tisíc. It. za těmi dva tisíce; a tak dále jiné haufy zprav jeden po druhém, jakož prvé psáno stojí. Bude-li vojsko větší, více daj ve všecky ty haufy; a bude-li menší, tehdy méně.",
  poznamky: [
    "Kolik koněberců dvě stě „z sebe vyšlí“, Vlček neuvádí – 12 jezdců ve dvojicích 150–230 m před čelem (odhad); ostatních 188 jede v šiku pro 200.",
    "Jak jedou honci a posilci, Vlček neuvádí – honci jedou rozptýleně, posilci v chumlu (odhad, jako u 100 jezdců).",
    "1000 a 2000 jedou v šicích pro stejný počet jezdců. Mezery mezi haufy 30 m (odhad, jako ve Všech haufech).",
    "„a tak dále jiné haufy zprav jeden po druhém“ – další haufy ukazuje tlačítko Všechny haufy; tady jsou jen ty, které Vlček v této pasáži jmenuje.",
  ],
  postav: postavTazeni,
  vypis: (st, fmt) => [
    ...st.haufy.map((h) => `<b>${fmt(h.pocet)}</b>${h.jm ? ` ${h.jm}` : ""}${h.pocet === 200 ? ` – z nich ${st.jednotky.filter((j) => j.role === "koneberec").length} koněberců daleko napřed` : ""}`),
    `<b>Celkem ${fmt(st.jednotky.length)} jezdců</b>`,
  ],
  popisky: (st, fmt) => [
    ...st.haufy.map((h) => ({ html: `<b>${fmt(h.pocet)}</b>${h.jm ? ` · ${h.jm}` : ""}`, x: h.x0 + 1, z: (h.z0 + h.z1) / 2 })),
    { html: "<b>koněberci</b>", x: st.haufy[0].x0 + 222, z: -40 },
  ],
};
