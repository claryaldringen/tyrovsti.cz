// „A když máš pěších při jízdných“: pěší po stranách haufu jízdy, nebo uprostřed mezi dvěma haufy se dvěma šiky
// střelců na koních před sebou (scénář potkání). Čistý JS.

import { rng } from "../vlckuv-heerzug/vojsko.js";
import { jizda, obrysKusu } from "./jizda.js";
import { postavPesi, stani } from "./pesi.js";
import { Scenar } from "./scenar.js";

export const MEZERA = 6;                // m mezi pěšími a jízdou – odhad
const HAUF = { pocet: 650, rady: [10, 11], pak: 14 };   // voj u 1000 jezdců – odhad velikosti
const PESI = "pesi500";
const PAVEZNIK_POCHOD = "pechota_halapartnik_N_paveza";
const CITAT_A = "A když máš pěších při jízdných, tehdy je šikuj s každé strany jízdného haufu týmž během;";
const CITAT_B = "pakli chceš, muožeš je prostřed jízdných jmíti, aby jim s každé strany jízdný houf byl a oni u prostředku. A před nimi dva šiky střelcuov na koních, ty kteříš mají býti v stracencích u jízdných, aby jimi pěší zakryl. A když bude ku potkání, aby ti jízdní před pěšími před se tiskli a na nepřátely vystřelili; a pěší tak budú odkryti; a tak at se zatnů jízdní i pěší, kdyžby bylo ku potkání, ať pěší prvé vystúpí před jízdné, a na nepřátely ať trú a střélejí; a ti jízdní s obú stran at také táhnú předse na nepřátely; neb jim pěší šiky zruší, a jízdní na ně tu chvíli doskočte s obú stran.";
const ODHAD = "Velikost haufu jízdy ani počet pěších Vlček neuvádí – postaven hauf 650 jezdců (jako voj u 1000 jezdců: 10, 11, po 14) a pěší jako šik pro 500 (odhad); mezera mezi nimi 6 m.";

const pulSirkyPesich = (data) => {
  const zs = postavPesi(PESI, data, 1490, { r: rng(1) }).kusy.map((k) => k.z);
  return Math.max(-Math.min(...zs), Math.max(...zs));
};

function postavStrany(data, seed = 1490) {
  const r = rng(seed + 651);
  const j = jizda(data.jezdci, r);
  const h = j.oddil({ ...HAUF, x: 0, z: 0, skupina: "jizda" });
  const hp = pulSirkyPesich(data), hc = (h.z1 - h.z0) / 2;
  const kusy = [...j.kusy], dz = hc + MEZERA + hp;
  for (const [strana, jm] of [[-1, "pesiL"], [1, "pesiP"]]) kusy.push(...postavPesi(PESI, data, seed, { dz: strana * dz, skupina: jm, r }).kusy);
  return { kusy, jednotky: j.jednotky, obrys: obrysKusu(kusy), hauf: h, dz };
}

function postavMezi(data, seed = 1490) {
  const r = rng(seed + 652);
  const pesi = postavPesi(PESI, data, seed, { skupina: "pesi", paveznik: PAVEZNIK_POCHOD, r }).kusy;
  const hp = pulSirkyPesich(data);
  const j = jizda(data.jezdci, r);
  const hc = ((HAUF.pak - 1) / 2) * 1.7, dz = hp + MEZERA + hc;
  const haufy = [-1, 1].map((s, i) => j.oddil({ ...HAUF, x: 0, z: s * dz, skupina: i ? "jizdaP" : "jizdaL" }));
  // dva šiky střelců na koních před pěšími, každý přes celou šířku pěších (polovina vlevo, polovina vpravo)
  const naRadu = Math.floor((hp - 1) / 1.7) + 1;          // mezi oběma šiky uprostřed aspoň 1 m
  const strelci = [-1, 1].map((s, i) => j.oddil({ pocet: 2 * naRadu, rady: [], pak: naRadu, x: 9.5, z: (s * hp) / 2, skupina: i ? "strelciP" : "strelciL", role: "strelec", kopiniciRad: 0 }));
  const kusy = [...pesi, ...j.kusy];
  const o = obrysKusu(kusy);
  const ven = dz + hc + 10 + hp / 2 + 8;             // střelci po rozjetí do stran (viz scénář)
  const st = { kusy, jednotky: j.jednotky, obrys: { x0: o.x0 + 95, x1: o.x1, z0: Math.min(o.z0, -ven), z1: Math.max(o.z1, ven) }, haufy, strelci, hp, hc, dz };
  return st;
}

function scenarMezi(st) {
  const ven = st.dz + st.hc + 10;                     // střelci za vnější okraj haufů
  return new Scenar(st, [
    { trvani: 5, popis: "Dva šiky střelců na koních kryjí pěší („aby jimi pěší zakryl“)." },
    { trvani: 8, popis: "Při potkání střelci „před se tiskli a na nepřátely vystřelili“.", cile: { strelciL: [30, 0], strelciP: [30, 0] },
      strelba: { skupiny: ["strelciL", "strelciP"], salvy: 1 } },
    { trvani: 8, popis: "Střelci se rozjedou do stran – „a pěší tak budú odkryti“.", cile: { strelciL: [24, -(ven - st.hp / 2)], strelciP: [24, ven - st.hp / 2] } },
    { trvani: 8, popis: "„Ať pěší prvé vystúpí před jízdné, a na nepřátely ať trú a střélejí.“", cile: { pesi: [22, 0] } },
    { trvani: 8, popis: "Pěší střílejí, aby nepřátelům „šiky zruší“.", strelba: { skupiny: ["pesi"], salvy: 2 } },
    { trvani: 14, popis: "„A ti jízdní s obú stran ať také táhnú předse na nepřátely“ a „doskočte s obú stran“.", cile: { jizdaL: [85, 0], jizdaP: [85, 0] } },
  ]);
}

const pesichKusu = (st) => st.kusy.filter((k) => k.typ.startsWith("pechota_")).length;
const jezdcu = (st) => st.jednotky.length;

export const PESI_U_JIZDY = {
  pocet: "pesijizda",
  nazev: "Pěší u jízdy",
  titulek: "„Šikuj s každé strany jízdného haufu týmž během“ – pěší po obou stranách haufu",
  citat: CITAT_A,
  poznamky: [ODHAD, "Kde pěší stojí vůči čelu haufu, Vlček neuvádí – čela jsou zarovnaná (odhad).",
    "Pavézky stracenců a „dříví praporečné“ zatím bez modelu."],
  postav: postavStrany,
  pohyb: stani("Pěší s obou stran haufu jízdy."),
  vypis: (st, fmt) => [`<b>Hauf jízdy:</b> ${fmt(jezdcu(st))} jezdců (10, 11, po 14)`,
    `<b>Pěší:</b> ${fmt(pesichKusu(st) / 2)} z každé strany, šik jako pro 500`, `<b>Celkem ${fmt(jezdcu(st))} jezdců a ${fmt(pesichKusu(st))} pěších</b>`],
  popisky: (st, fmt) => [
    { html: `<b>hauf jízdy</b> ${fmt(jezdcu(st))}`, x: st.hauf.x0 + 1, z: 0 },
    { html: "<b>pěší</b> vlevo", x: 1, z: -st.dz },
    { html: "<b>pěší</b> vpravo", x: 1, z: st.dz },
  ],
};

export const PESI_MEZI_JIZDOU = {
  pocet: "pesimezi",
  nazev: "Pěší mezi jízdou",
  titulek: "„Muožeš je prostřed jízdných jmíti“ – střelci na koních kryjí pěší, při potkání pěší vystoupí",
  citat: CITAT_B,
  poznamky: [ODHAD,
    "Dva šiky střelců na koních jsou dvě řady přes celou šířku pěších, 9,5 m před nimi (odhad).",
    "Kam střelci po výstřelu odjedou, Vlček neuvádí – rozjedou se do stran za haufy (odhad), aby byli pěší odkryti.",
    "Nepřítel ve scéně není – Vlček ho tu nepopisuje. Pavézníci jdou s pavézou u boku jako na pochodu."],
  postav: postavMezi,
  pohyb: scenarMezi,
  vypis: (st, fmt) => [`<b>Haufy jízdy:</b> ${st.haufy.map((h) => fmt(h.pocet)).join(" + ")} jezdců, vlevo a vpravo`,
    `<b>Pěší uprostřed:</b> ${fmt(pesichKusu(st))}, šik jako pro 500`,
    `<b>Střelci na koních:</b> ${fmt(st.strelci.reduce((a, h) => a + h.pocet, 0))} ve dvou šicích před pěšími`],
  popisky: (st, fmt) => {
    const prvni = (jm) => st.kusy.find((k) => k.skupina === jm);
    return [
      { html: "<b>pěší</b> uprostřed", x: 1, z: 0, kus: prvni("pesi") },
      { html: `<b>hauf</b> ${fmt(st.haufy[0].pocet)}`, x: 1, z: -st.dz, kus: prvni("jizdaL") },
      { html: `<b>hauf</b> ${fmt(st.haufy[1].pocet)}`, x: 1, z: st.dz, kus: prvni("jizdaP") },
      { html: "<b>střelci</b> na koních", x: 10, z: -st.hp / 2, kus: prvni("strelciL") },
    ];
  },
};
