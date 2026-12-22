// „A což byste Rácuov měli a Vlachuov … ty pusťte všecky na harc“: harcovníci tisknou nepřítele, když se troubí,
// stojí, když se bubnuje, a vozy s haufy za nimi „vždy potiskati“. Scénář (Scenar), kamera stojí. Čistý JS.

import { rng, nahodnaSrst } from "../vlckuv-heerzug/vojsko.js";
import { sikPro, postavSik } from "./rad.js";
import { jizda, nepratelsky } from "./jizda.js";
import { Scenar, dronScenare } from "./scenar.js";
import { CESKY } from "./texty.js";

const HARCOVNIKU = 400, NEPRATEL = 600;                   // odhad
const RADY = [{ z: -40, vozu: 30, druh: "delovy", posun: 0 }, { z: -28, vozu: 20, druh: "proutenny", posun: 5 },
  { z: 28, vozu: 20, druh: "proutenny", posun: 5 }, { z: 40, vozu: 30, druh: "delovy", posun: 0 }];   // výsek vozového vojska – odhad
const R = 15, KROK = 80;                                     // m – jak daleko harcovníci tisknou (odhad)

function postavHarc({ jezdci, sablonyVozu }, seed = 1490) {
  const r = rng(seed + 33);
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const kusy = [], jednotky = [];
  const kus = (typ, x, z, faze, barvy = null) => { const k = { typ, x, y: 0, z, rot: 0, s: 1, faze0: faze, barvy, px: x, py: 0, pz: z, prot: 0, ujeto: 0, skupina: "vozy" }; kusy.push(k); return k; };
  // vozy: výsek vozového vojska, krajní řady o 5 vozů delší vpředu i vzadu
  const sablony = { delovy: sablonyVozu.filter((s) => s.typ === "delovy"), proutenny: sablonyVozu.filter((s) => s.typ === "proutenny") };
  for (const q of RADY) for (let i = 0; i < q.vozu; i++) {
    const x = -(q.posun + i) * R + (r() - 0.5) * 0.6, z = q.z + (r() - 0.5) * 0.4, sab = vyber(sablony[q.druh]), faze = r(), srsti = {};
    for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
    jednotky.push({ druh: "vuz", kusy: { vuz: kus(sab.vuz, x, z, faze), tym: kus(sab.tym, x, z, faze, srsti), vozka: kus(sab.vozka_soubor, x, z, faze) }, oteze: sab.oteze || [], otezeTymu: sab.tym });
  }
  // hauf na placu mezi prostředními řadami
  const st = postavSik(sikPro(500), jezdci, seed);
  const x0 = Math.max(...st.oddily.map((o) => o.x0));
  for (const k of st.kusy) { k.x += -5 * R - 10 - x0; k.px = k.x; k.skupina = "haufy"; }
  kusy.push(...st.kusy); jednotky.push(...st.jednotky);
  // harcovníci volně před vozy, jejich velitel s korouhví; nepřítel volně dál
  const j = jizda(jezdci, r);
  j.jeden("korouhev", "harcovnici", 60, 0);
  for (let i = 0; i < HARCOVNIKU; i++) j.jeden("jezdec", "harcovnici", 70 + r() * 130, (r() - 0.5) * 200);
  const nHarc = j.jednotky.length;
  for (let i = 0; i < NEPRATEL; i++) j.jeden("kopinik", "nepritel", 300 + r() * 160, (r() - 0.5) * 260);
  nepratelsky(j.jednotky.slice(nHarc), r);
  kusy.push(...j.kusy); jednotky.push(...j.jednotky);
  const xs = kusy.map((k) => k.x), zs = kusy.map((k) => k.z);
  return { kusy, jednotky, harcovniku: nHarc, obrys: { x0: Math.max(...xs) + 2 * KROK + 20, x1: Math.min(...xs) - 20, z0: Math.min(...zs) - 20, z1: Math.max(...zs) + 20 } };
}

function scenarHarc(st) {
  // dron (dron.js): harcovníci s nepřítelem, když tisknou a stojí; vozy a haufy, když se pohnou za nimi
  const kroky = [{ trvani: 5, popis: "Harcovníci (Rácové a Vlaši, „té zběři“) volně před vozy, nepřítel před nimi.",
    dron: { faze: "harc", hlavni: ["harcovnici", "nepritel"], okoli: ["vozy", "haufy"] } }];
  for (let n = 1; n <= 2; n++) {
    kroky.push(
      { trvani: 12, popis: "Troubí se – „kdyby zatrúbili, aby chutně tiskli“.", cile: { harcovnici: [n * KROK, 0], nepritel: [n * KROK, 0] },
        dron: { faze: "tisknou", hlavni: ["harcovnici", "nepritel"] } },
      { trvani: 5, popis: "Bubnuje se – „kdyžby bubnovali, aby chutně stáli a dále nehonili“.",
        dron: { faze: "stoji", hlavni: ["harcovnici", "nepritel"], okoli: ["vozy"] } },
      { trvani: 14, popis: "„A s vozy vždy za nimi potiskati i s jinými haufy.“", cile: { vozy: [n * KROK, 0], haufy: [n * KROK, 0] },
        dron: { faze: "vozy za nimi", hlavni: ["vozy", "haufy"], okoli: ["harcovnici"] } },
    );
  }
  return new Scenar(st, kroky, { pauza: 5 });
}

export const HARC = {
  pocet: "harc",
  nazev: "Harc",
  titulek: "„Ty pusťte všecky na harc“ – na trubku tisknou, na buben stojí, vozy a haufy za nimi",
  citat: "A což byste Rácuov měli a Vlachuov, té zběři, ježto by se k šikování nehodili, ty pusťte všecky na harc, a jednomu je poručte rozumnému, aby jimi potiskal nepřátel a zase aby jimi postupovati uměl; a to aby jim návěští dal po trubačích, kdyby měli honili, a po bubních také abyste jim dali znáti, aby dále nehonili. A to jim rozkázati, aby toho pilně poslúchali, kdyby zatrúbili, aby chutně tiskli, a kdyžby bubnovali, aby chutně stáli a dále nehonili. A s vozy vždy za nimi potiskati i s jinými haufy, a bohdá je polomíte, byť jich bylo najviec.",
  poznamky: [
    "Kolik je harcovníků a nepřátel, Vlček neuvádí – 400 harcovníků s velitelem s korouhví a 600 nepřátel, všichni volně (odhad). Tmavé kabáty má nepřítel jen proto, aby byl poznat.",
    "Trubače a bubeníky scéna zatím nemá – troubení a bubnování ukazuje jen popis nahoře.",
    "Vozy jsou jen výsek vozového vojska (30 + 20 + 20 + 30) a na placu hauf 500 – kolik jich je, tu Vlček neříká (odhad). Jak daleko harcovníci tisknou (80 m), je odhad.",
  ],
  postav: postavHarc,
  pohyb: scenarHarc,
  dron: dronScenare,                                     // kamera dron: co je v kroku scénáře důležité (krok.dron)
  vypis: (st, fmt) => [
    `<b>Harcovníci:</b> ${fmt(st.harcovniku - 1)} a velitel s korouhví`,
    `<b>Nepřítel:</b> ${fmt(NEPRATEL)} jezdců`,
    `<b>Vozy:</b> ${st.jednotky.filter((j) => j.druh === "vuz").length} a hauf 500 na placu`,
  ],
  popisky: (st, _fmt, tr = CESKY) => {
    const prvni = (jm) => st.kusy.find((k) => k.skupina === jm && /^jezdec_/.test(k.typ));
    return [
      { html: tr("<b>harcovníci</b>"), x: 0, z: 0, kus: prvni("harcovnici") },
      { html: tr("<b>nepřítel</b>"), x: 0, z: 0, kus: prvni("nepritel") },
      { html: tr("<b>vozy</b> a haufy"), x: 0, z: 0, kus: st.kusy.find((k) => k.skupina === "vozy") },
    ];
  },
};
