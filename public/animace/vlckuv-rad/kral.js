// „U valním haufě, v kterém král JMť bude“: haufy 6000 a 7000 před valným haufem 8000. Ve valném haufu šik
// s nahými meči, za ním král u korouhve; v obou předních haufech dva šiky s meči při korouhvi a pěší s obou stran;
// ve stracencích valného haufu vzadu dva šiky kopiníků a tři šiky střelců. Táhne (Pochod). Čistý JS.

import { rng, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT } from "../vlckuv-heerzug/vojsko.js";
import { sikPro, postavSik, MEZERA_HAUFU, KOROUHEV_KRATCE } from "./rad.js";
import { ODSTUP_OPERENI, ROZ_OPERENI } from "./napraveni.js";

const PORADI = [6000, 7000, 8000];
const MEC = "jezdec_J3";                 // šavle vzhůru – nejblíž „nahým mečům“
const KRAL = "jezdec_J1";                // bělouš s dečkou
const KOPINICI = ["jezdec_ZA", "jezdec_ZB"];
const STRELCI = ["jezdec_ZA_kuse_na_zadech", "jezdec_ZA_pistala_u_boku", "jezdec_ZB_pistala_u_boku"];
const PESI = [["pechota_halapartnik_N_paveza"], ["pechota_halapartnik_M_sudlice"], ["pechota_halapartnik_N_paveza"],
  ["pechota_halapartnik_M_sudlice"], ["pechota_strelec_B_pistala_rameno_vzhuru", "pechota_strelec_C_pistala_rameno_vzhuru",
    "pechota_strelec_L_pistala_rameno_vzhuru", "pechota_kusinik_pistala_rameno_vzhuru"]];

// jezdci jiný typ (a jeho kůň a otěže podle popisu typu)
function zmenTyp(j, role, typ, jezdci) {
  const mj = jezdci[typ];
  j.role = role;
  if (!mj) return;
  const jz = j.kusy.jezdec, kun = j.kusy.kun;
  jz.typ = typ;
  if (NEPREBARVOVAT.test(typ)) jz.barvy = null;
  j.oteze = mj.oteze || [];
  kun.typ = mj.kun;
  if (mj.pevna_srst) kun.barvy = null;
  else if (!/jezdec_Z/.test(typ)) kun.barvy = { srst: mj.srst, jas: 0 };
  else if (!kun.barvy?.srst) kun.barvy = { srst: "hnědák", jas: 0 };
}

function postavKral({ jezdci }, seed = 1490) {
  const r = rng(seed + 8001);
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const kusy = [], jednotky = [], oddily = [], haufy = [];
  let predX1 = null;
  for (const p of PORADI) {
    const sik = sikPro(p), st = postavSik(sik, jezdci, seed);
    const x0 = Math.max(...st.oddily.map((o) => o.x0)), x1 = Math.min(...st.oddily.map((o) => o.x1));
    const dx = predX1 === null ? -x0 : predX1 - MEZERA_HAUFU - x0;
    for (const k of st.kusy) { k.x += dx; k.px = k.x; }
    for (const j of st.jednotky) j.hauf = p;
    for (const o of st.oddily) { o.x0 += dx; o.x1 += dx; o.hauf = p; }
    const J = st.jednotky, voj = (rada) => J.filter((j) => j.oddil === "voj" && j.rada === rada);
    // šiky s nahými meči: u valného haufu jeden, u předních dvou dva (při korouhvi)
    for (const rada of p === 8000 ? [0] : [0, 1]) for (const j of voj(rada)) if (j.role !== "korouhev") zmenTyp(j, "mec", MEC, jezdci);
    if (p === 8000) {
      // král za šikem s meči, v šiku s korouhví – hned vedle ní
      const r1 = voj(1).sort((a, b) => a.kusy.jezdec.z - b.kusy.jezdec.z), i = r1.findIndex((j) => j.role === "korouhev");
      zmenTyp(r1[i + 1] || r1[i - 1], "kral", KRAL, jezdci);
      // vzadu ve stracencích dva šiky kopiníků a tři šiky střelců
      for (const jm of ["levé stracence", "pravé stracence"]) {
        const o = J.filter((j) => j.oddil === jm), maxR = Math.max(...o.map((j) => j.rada));
        for (const j of o) {
          if (j.rada > maxR - 3) zmenTyp(j, "strelec", vyber(STRELCI), jezdci);
          else if (j.rada > maxR - 5) zmenTyp(j, "kopinik", vyber(KOPINICI), jezdci);
        }
      }
    }
    kusy.push(...st.kusy); jednotky.push(...J); oddily.push(...st.oddily);
    const h = { pocet: p, korouhev: sik.korouhev, x0: x0 + dx, x1: x1 + dx,
      z0: Math.min(...st.oddily.map((o) => o.z0)), z1: Math.max(...st.oddily.map((o) => o.z1)) };
    haufy.push(h);
    predX1 = x1 + dx;
    // pěší s obou stran předních haufů: jedna řada po celé délce
    if (p !== 8000) {
      const n = Math.floor((h.x0 - h.x1) / ROZ_OPERENI) + 1;
      for (const z of [h.z0 - ODSTUP_OPERENI, h.z1 + ODSTUP_OPERENI]) {
        for (let m = 0; m < n; m++) {
          const typ = vyber(PESI[m % PESI.length]), x = h.x0 - m * ROZ_OPERENI + (r() - 0.5) * 0.3, zz = z + (r() - 0.5) * 0.3;
          const rot = (r() - 0.5) * 0.1, s = 0.96 + 0.08 * r(), faze0 = r();
          const barvy = NEPREBARVOVAT.test(typ) ? null : { kabat: r() < 0.35 ? null : vyber(PALETA_KABAT), nohavice: r() < 0.35 ? null : vyber(PALETA_NOHAVICE) };
          kusy.push({ typ, x, y: 0, z: zz, rot, s, faze0, barvy, px: x, py: 0, pz: zz, prot: rot, ujeto: 0, bok: p });
        }
      }
    }
  }
  return { kusy, jednotky, oddily, haufy, pocty: { vHaufech: jednotky.length } };
}

const pesich = (st, p) => st.kusy.filter((k) => k.bok === p).length;

export const KRAL_HAUF = {
  pocet: "kral",
  nazev: "Valný hauf s králem",
  titulek: "„U valním haufě, v kterém král JMť bude“ – šiky s nahými meči, král u korouhve, pěší s obou stran",
  citat: "U valním haufě, v kterém král JMť bude, ráčí-li býti v tom šiku před korúhvemi, dajte jeden šik s nahými mečmi a palcáty, a za nimi v ten šik, kdež korúhev bude. Pakli ráčí svuoj haufec jmíti, padesát koní neb sto, aby ho hlédali při haufu, to také muož býti. A tak v jiných dvúch húfích před královským haufem mají býti dva šiky s nahými mečmi a palcáty při korúhvi, a pěší s obúch stran, jakož psáno stojí. A střelci, kteříž před pacholaty pojedau, kdyžby k potkání bylo, mají býti v stracencích z bokuov s obúch stran vedle špice; a mají vystřeliti na nepřátely, než se hauf potká, a najlépe v koně, aby jim koni jsúc raněni šik jich zrušili; a ti střelci mají (býti) vedle špice; a tak u všech haufuov aby jim rozkázáno bylo. A jest-li žeby naši přední haufové potiskáni aneb rozraženi byli, jehož Buože nedaj! má jim povědieno býti, aby dále neběželi než k valniemu haufu, a tu konečně aby se postavili, a vedlé valního haufu aby tak učinili, jako na dobré lidi sluší; a to má povědieno býti každému haufu. A u každého valního haufu má býti nazad v stracencích dva šiky kopinníkuov a tři šiky střeleuov dobrých. Tak budú buohdá haufové opatřeni dobře.",
  poznamky: [
    "Jezdci s nahými meči jsou zatím jezdec J3 z čela Heerzugu (šavle vzhůru); palcáty ani vlastní model nemají.",
    "Král jede v šiku s korouhví hned vedle ní, za šikem s meči; vlastní model nemá – zatím jezdec J1 z čela Heerzugu (bělouš s dečkou).",
    "Vlastní „haufec“ krále (50 nebo 100 koní) je jen možnost – nepostaven.",
    "Pěší stojí s obou stran haufů 6000 a 7000 v jedné řadě po celé délce, 2,5 m od haufu, po 1,2 m (odhad, „jakož psáno stojí“ – jako pěší kolem haufů u vozů).",
    "Střelci vedle špice jsou ve stracencích po krajích předních řad, jak je šik staví i jinde (místo přesně Vlček neurčuje).",
    "Haufy 6000 a 7000 jsou „před královským haufem“ v pořadí jako ve Všech haufech, mezery 30 m (odhad).",
    "Co mají přední haufy udělat, kdyby byli „potiskáni aneb rozraženi“ (ustoupit jen k valnímu haufu a tam se postavit), scéna zatím neukazuje.",
    "Hauf 7000: Vlček píše „3000 v haufě“, součet by pak byl 6000. Podle poznámky překladatele (chyba přepisu) postaveno 4000.",
  ],
  postav: postavKral,
  vypis: (st, fmt) => [
    ...st.haufy.map((h) => `<b>${fmt(h.pocet)}</b> – ${h.korouhev}${h.pocet === 8000 ? " · šik s meči, za ním král u korouhve; vzadu ve stracencích kopiníci a střelci"
      : ` · dva šiky s meči při korouhvi, z obou stran ${fmt(pesich(st, h.pocet))} pěších`}`),
    `<b>Celkem ${fmt(st.jednotky.length)} jezdců a ${fmt(pesich(st, 6000) + pesich(st, 7000))} pěších</b>`,
  ],
  popisky: (st, fmt) => {
    const kral = st.jednotky.find((j) => j.role === "kral").kusy.jezdec;
    const h8 = st.haufy.find((h) => h.pocet === 8000);
    return [
      ...st.haufy.map((q) => {
        const v = st.oddily.find((o) => o.hauf === q.pocet && o.jm === "voj");
        return { html: `<b>${fmt(q.pocet)}</b> · ${KOROUHEV_KRATCE[q.pocet]}`, x: v.x0 + 1, z: (v.z0 + v.z1) / 2 };
      }),
      { html: "<b>král</b> u korouhve", x: kral.x, z: kral.z },
      { html: "<b>kopiníci a střelci</b>", x: h8.x1 + 20, z: h8.z0 + 15 },
    ];
  },
};
