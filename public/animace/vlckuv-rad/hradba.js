// „Jiné šikování vuzuov“: tisíc vozů ve čtyřech řadách (krajní 300, prostřední 200 – „puoldruhéhokrát“), sestava,
// ze které se zavírá předek i zadek. Osm korouhví u určených vozů, kopáči před řadami, haufci po stu za krajními
// řadami, na placu koně jízdních a dva haufce s hejtmany. Stojí. Čistý JS.

import { rng, nahodnaSrst, SESTAVA, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT } from "../vlckuv-heerzug/vojsko.js";
import { vyrobce } from "./rad.js";
import { postavPesi, stani } from "./pesi.js";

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

  // vozy
  for (const rada of rady) {
    for (let i = 0; i < rada.vozu; i++) {
      const x = rada.x0 - i * R + (r() - 0.5) * 0.6, z = rada.z + (r() - 0.5) * 0.4;
      const sab = vyber(sablony[rada.druh]), faze = r(), srsti = {};
      for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
      const vuz = kus(sab.vuz, x, z, 0, 1, faze), tym = kus(sab.tym, x, z, 0, 1, faze, srsti), vozka = kus(sab.vozka_soubor, x, z, 0, 1, faze);
      jednotky.push({ druh: "vuz", rada: rada.jm, i, kusy: { vuz, tym, vozka }, oteze: sab.oteze || [], otezeTymu: sab.tym });
    }
  }
  const [kl, pl, pp, kp] = rady;
  const dovnitr = (q) => (q.z < 0 ? 1 : -1);

  // korouhve: jezdec s korouhví vedle vozu na vnitřní straně
  const v = vyrobce(jezdci, r);
  const korouhev = (q, i, role = "korouhev") => {
    v.jezdec("korouhev", "korouhve", -1, q.x0 - i * R + 2, q.z + dovnitr(q) * 3.5);
    v.jednotky[v.jednotky.length - 1].role = role;
  };
  for (const [q, i] of [[kp, 0], [kl, 0], [pl, 0], [pp, 0], [kl, 299], [kp, 299], [kl, 250], [kp, 250]]) korouhev(q, i);

  // kopáči: dvacet před každou řadou, 5 × 4
  for (const q of rady) {
    for (let m = 0; m < 20; m++) {
      const k = pesak(KOPACI[m % 2], q.x0 + 20 + Math.floor(m / 5) * 1.6, q.z + ((m % 5) - 2) * 1.3);
      k.kopac = q.jm;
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
      }
      id++;
    }
  }

  // plac: koně jízdních u korouhví prostředních řad, mezi nimi pacholata
  const xk = pl.x0 - 25;
  for (let i = 0; i < KONI; i++) {
    const x = xk - Math.floor(i / 15) * 2.8 + (r() - 0.5) * 0.8, z = ((i % 15) - 7) * 2 + (r() - 0.5) * 0.6;
    const k = kus("kun_jezdecky", x, z, (r() - 0.5) * 0.5, 0.97 + 0.06 * r(), r(), { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 });
    k.volny = true;
  }
  for (let i = 0; i < PACHOLAT; i++) {
    const k = pesak("pechota_muz_O5", xk - 1 - Math.floor(i / 3) * 5.6, ((i % 3) - 1) * 9 + 1);
    k.pacholek = true;
  }
  // dva haufce s hejtmanem a praporcem: jeden posílí předek, druhý zadek
  for (const [jm, x] of [["předek", xk - KONI / 15 * 2.8 - 30], ["zadek", pl.x1 + 120]]) {
    for (const k of postavPesi("pesi500", { rozvrh }, seed, { dx: x, dz: 0, r }).kusy) { k.placHauf = jm; kusy.push(k); }
    v.jezdec("korouhev", "hejtman", -1, x + 6, 0);
    v.jednotky[v.jednotky.length - 1].role = "hejtman";
  }
  kusy.push(...v.kusy);
  jednotky.push(...v.jednotky);

  let x0 = -Infinity, x1 = Infinity, z0 = Infinity, z1 = -Infinity;
  for (const k of kusy) { x0 = Math.max(x0, k.x); x1 = Math.min(x1, k.x); z0 = Math.min(z0, k.z); z1 = Math.max(z1, k.z); }
  return { kusy, jednotky, rady, haufcu: id, obrys: { x0: x0 + 10, x1: x1 - 10, z0: z0 - 10, z1: z1 + 10 } };
}

export const HRADBA = {
  pocet: "hradba",
  nazev: "Vozy k boji",
  titulek: "„Jiné šikování vuzuov“ – tisíc vozů, korouhve, haufci po stu, koně na placu",
  citat: "Jest-li žeby VMti bylo potřebí k boji s nepřátely vašimi, takto se rač kázati připraviti a boj postaviti, aby k tisíci vozuov dvadceti tisíc branných lidí bylo. Což bude vozuov v prostředních řadech počtem, aby puoldruhéhokrát v krajných řadech tolikéž bylo na pravé i na levé ruce, aby se zavříti mohl předek i zadek. Osm korúhví znamenitých neb zřetedlných k tomu má býti; a najlépe jest bílých a černých. … Před každým řadem vozuov, což koli jich bude, aby bylo dvadceti pěších s motykami, s lopalami a s sekyrami, aby cesty opravovali. … koni jejich mají na plac u prostřed vozuov uvedeni býti, k oněm dvěma korúhvem; a ty mají pacholata a lidé nebranní držeti. … Pak na pravé ruce i na levé v krajních řadech mají býti haufci zděláni, jako po stu branných, uvedeni za ty řady, aby bránili vozuov jako zdí. Pak máta dva haufce zuostavena a rozdělena býti, a hauf má každý jmíti svého hajtmana a jeden praporec anebo jednu korúhev a více nic. A ti haufové mají býti uvedeni na ten plac, kdež koně stojí: jest-li žeby bylo těžko předku, aby jeden hauf posílil; pakli by v zadek vskočili, aby druhý hauf zadku posílil",
  poznamky: [
    "Zavření předku a zadku (stavění hradby) je další krok – zatím stojí sestava, ze které se zavírá: krajní řady po 300 vozech jsou o 50 vozů delší vpředu i vzadu než prostřední po 200 („puoldruhéhokrát“). Rozestupy řad a vozů jako ve Vlčkově Heerzugu.",
    "Korouhve (Vlček radí „bílých a černých“) zatím nese jezdec s korouhví vedle vozu, barvy nemají. Stojí u předních a posledních vozů krajních řad, u prvních vozů zadních padesáti, které zůstanou k zavření, a dvě u prvních vozů prostředních řad u placu (u kterých vozů přesně, Vlček neurčuje – odhad).",
    "Zatím bez modelu: haufnice (10 vpředu, 4 vzadu, po 4 na bocích), taras s berlou, prkna pod vozy, čtyři vozníci na voze, vozataji s lebkami a pavézami a desátníci (jeden na deset krajních vozů).",
    "Haufců „jako po stu branných“ je za každou krajní řadou 30 – jeden na každých deset vozů, ve čtyřech řadách po 25 (počet a tvar odhad). Jak rozdělit všech dvacet tisíc branných, Vlček podrobně neříká.",
    "Dva haufce na placu jsou šiky pro 500 pěších (velikost odhad); hejtman s praporcem je zatím jezdec s korouhví.",
    "Koně sesedlých jízdních (300, odhad) stojí na placu u korouhví prostředních řad; drží je pacholata (30, odhad).",
    "Vlčkovy další rady k boji – „vítr aby na ně šel“, rokle nebo bahna po jedné ruce, noční lest s ohni u vozů – scéna zatím neukazuje.",
  ],
  postav: postavHradbu,
  pohyb: stani("Vozy stojí v sestavě k boji – krajní řady připravené zavřít předek i zadek."),
  vypis: (st, fmt) => [
    `<b>Vozy:</b> ${st.rady.map((q) => q.vozu).join(" · ")} = ${fmt(st.rady.reduce((a, q) => a + q.vozu, 0))}`,
    "<b>Korouhve:</b> 8 u určených vozů",
    `<b>Kopáči:</b> 20 před každou řadou`,
    `<b>Haufci po stu:</b> ${st.haufcu} za krajními řadami`,
    `<b>Plac:</b> ${KONI} koní, ${PACHOLAT} pacholat, dva haufce s hejtmany`,
    `<b>Celkem ${fmt(st.kusy.filter((k) => k.typ.startsWith("pechota_")).length)} pěších a ${fmt(st.rady.reduce((a, q) => a + q.vozu, 0))} vozů</b>`,
  ],
  popisky: (st) => {
    const [kl, pl] = st.rady;
    const h = st.kusy.find((k) => k.haufec === 0), pr = st.kusy.find((k) => k.placHauf === "předek"), za = st.kusy.find((k) => k.placHauf === "zadek");
    const kun = st.kusy.find((k) => k.volny);
    return [
      ...st.rady.map((q) => ({ html: `<b>${q.jm}</b> řada · ${q.vozu} vozů`, x: q.x0 + 12, z: q.z })),
      { html: "<b>koně</b> jízdních", x: kun.x, z: 0 },
      { html: "<b>haufec</b> posílí předek", x: pr.x + 1, z: 0 },
      { html: "<b>haufec</b> posílí zadek", x: za.x + 1, z: 0 },
      { html: "<b>haufci po stu</b>", x: h.x, z: h.z },
      { html: "<b>k zavření</b> zadku", x: kl.x0 - 250 * 15, z: kl.z },
      { html: "<b>kopáči</b>", x: pl.x0 + 26, z: pl.z },
    ];
  },
};
