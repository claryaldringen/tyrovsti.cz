// „Kdyžby bez vozuov k bitvě táhl“: všechny haufy za sebou (jako Všechny haufy), pěšími opeřený jen hauf před
// valním haufem (7000) a valní hauf (8000) – opeření jako všude (opereni.js). Čistý JS.

import { rng } from "../vlckuv-heerzug/vojsko.js";
import { postavVse, KOROUHEV_KRATCE } from "./rad.js";
import { operit } from "./opereni.js";
import { CESKY } from "./texty.js";

const OPERENE = [7000, 8000];
// Martin 2026-12-13: zkouška s 9 600 pěšími – hloučky po stovce hlouček vedle hloučku (souvislý pás po bocích; od
// 2026-12-14 hlouček jako šik 3a, užší – asi 10 m od sebe);
// rozdělení mezi oba haufy podle jejich délky
const PESICH = 9600;

export const BEZ_VOZU = {
  pocet: "bezvozu",
  nazev: "Bez vozů k bitvě",
  titulek: "„Kdyžby bez vozuov k bitvě táhl“ – pěší po bocích haufu 7000 a valního haufu",
  citat: "Kdyžby bez vozuov k bitvě táhl, máš-li pěších dosti, opeř ten hauf jimi, kteří před valním haufem, a valní hauf též, a jiných nie, než ať táhnú vedlé zřízení před se.",
  poznamky: [
    "Hauf „před valním haufem“ je 7000 (česká korouhev), valní hauf je 8000. Ostatní haufy jsou bez pěších („a jiných nie“) a táhnou za sebou jako ve Všech haufech: mezery 30 m.",
    "Kolika pěšími, Vlček neuvádí („máš-li pěších dosti“) – postaveno 9 600 (odhad). Pěší jdou po bocích haufů po hloučcích po stovce rovnoměrně podél haufu, seřazení jako šik pro sto pěších ve výkladu 3a (hrot 45°) čelem do boku, aby se při útoku z boku hned postavili; 6 m od haufu (odhad).",
    "Hauf 7000: Vlček píše „3000 v haufě“, součet by pak byl 6000. Podle poznámky překladatele (chyba přepisu) postaveno 4000.",
  ],
  postav(data, seed = 1490) {
    const st = postavVse(data.jezdci, seed);
    const r = rng(seed + 11);
    st.pesich = {};
    const haufy = OPERENE.map((p) => st.haufy.find((q) => q.pocet === p)), delka = haufy.reduce((a, q) => a + q.x0 - q.x1, 0);
    let zbyva = PESICH / 200;                         // dvojic hloučků (po jednom na každý bok)
    haufy.forEach((q, i) => {
      const dvojic = i === haufy.length - 1 ? zbyva : Math.round(((q.x0 - q.x1) / delka) * (PESICH / 200));
      zbyva -= dvojic;
      st.pesich[q.pocet] = operit(q, data, (k) => st.kusy.push(k), r, { pesich: dvojic * 200 }).length;
    });
    return st;
  },
  vypis: (st, fmt) => [
    ...st.haufy.filter((h) => OPERENE.includes(h.pocet)).map((h) => `<b>${fmt(h.pocet)}</b> – ${h.korouhev} · po bocích ${fmt(st.pesich[h.pocet])} pěších v hloučcích po stovce`),
    `<b>Bez pěších:</b> haufy ${st.haufy.filter((h) => !OPERENE.includes(h.pocet)).map((h) => fmt(h.pocet)).join(", ")}`,
    `<b>Celkem ${fmt(st.pocty.vHaufech)} jezdců a ${fmt(OPERENE.reduce((a, p) => a + st.pesich[p], 0))} pěších</b>`,
  ],
  popisky: (st, fmt, tr = CESKY) => [
    ...st.haufy.map((q) => {
      const v = st.oddily.find((o) => o.hauf === q.pocet && o.jm === "voj");
      return { html: `<b>${fmt(q.pocet)}</b> · ${tr(KOROUHEV_KRATCE[q.pocet])}${OPERENE.includes(q.pocet) ? ` · ${tr("s pěšími")}` : ""}`, x: v.x0 + 1, z: (v.z0 + v.z1) / 2 };
    }),
  ],
};
