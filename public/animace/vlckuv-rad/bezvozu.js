// „Kdyžby bez vozuov k bitvě táhl“: všechny haufy za sebou (jako Všechny haufy), pěšími opeřený jen hauf před
// valním haufem (7000) a valní hauf (8000) – opeření jako všude (opereni.js). Čistý JS.

import { rng } from "../vlckuv-heerzug/vojsko.js";
import { postavVse, KOROUHEV_KRATCE } from "./rad.js";
import { operit } from "./opereni.js";

const OPERENE = [7000, 8000];

export const BEZ_VOZU = {
  pocet: "bezvozu",
  nazev: "Bez vozů k bitvě",
  titulek: "„Kdyžby bez vozuov k bitvě táhl“ – pěší po bocích haufu 7000 a valního haufu",
  citat: "Kdyžby bez vozuov k bitvě táhl, máš-li pěších dosti, opeř ten hauf jimi, kteří před valním haufem, a valní hauf též, a jiných nie, než ať táhnú vedlé zřízení před se.",
  poznamky: [
    "Hauf „před valním haufem“ je 7000 (česká korouhev), valní hauf je 8000. Ostatní haufy jsou bez pěších („a jiných nie“) a táhnou za sebou jako ve Všech haufech: mezery 30 m, napřed velitel harcovníků.",
    "Kolika pěšími, Vlček neuvádí („máš-li pěších dosti“) – pěší jdou po bocích haufu po hloučcích po stovce, seřazení jako šik pro sto pěších čelem do boku, aby se při útoku z boku hned postavili; hloučky asi po 80 m, 6 m od haufu (odhad, jako u haufů u vozů).",
    "Hauf 7000: Vlček píše „3000 v haufě“, součet by pak byl 6000. Podle poznámky překladatele (chyba přepisu) postaveno 4000.",
  ],
  postav(data, seed = 1490) {
    const st = postavVse(data.jezdci, seed);
    const r = rng(seed + 11);
    st.pesich = {};
    for (const p of OPERENE) st.pesich[p] = operit(st.haufy.find((q) => q.pocet === p), data, (k) => st.kusy.push(k), r).length;
    return st;
  },
  vypis: (st, fmt) => [
    ...st.haufy.filter((h) => OPERENE.includes(h.pocet)).map((h) => `<b>${fmt(h.pocet)}</b> – ${h.korouhev} · po bocích ${fmt(st.pesich[h.pocet])} pěších v hloučcích po stovce`),
    `<b>Bez pěších:</b> haufy ${st.haufy.filter((h) => !OPERENE.includes(h.pocet)).map((h) => fmt(h.pocet)).join(", ")}`,
    `<b>Celkem ${fmt(st.pocty.vHaufech)} jezdců a ${fmt(OPERENE.reduce((a, p) => a + st.pesich[p], 0))} pěších</b> + velitel harcovníků`,
  ],
  popisky: (st, fmt) => [
    ...st.haufy.map((q) => {
      const v = st.oddily.find((o) => o.hauf === q.pocet && o.jm === "voj");
      return { html: `<b>${fmt(q.pocet)}</b> · ${KOROUHEV_KRATCE[q.pocet]}${OPERENE.includes(q.pocet) ? " · s pěšími" : ""}`, x: v.x0 + 1, z: (v.z0 + v.z1) / 2 };
    }),
    { html: "<b>harcovníci</b> · počet Vlček neuvádí", x: st.harcovnici.x + 1, z: st.harcovnici.z },
  ],
};
