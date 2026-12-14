// „Jest-li že kde budete proti sobě lidí míti a vojska proti sobě lehnú“: krajní vozy nahoře na vrchu, vojsko při stráni
// dolů; nepřítel táhne zespodu a chce okolo – vojsko odtáhne kolem vrchu a položí se zase, krajní vozy na vrchu.
// Vrch se hledá v krajině (vyska). Scénář (Scenar), kamera stojí. Čistý JS.

import { rng, nahodnaSrst } from "../vlckuv-heerzug/vojsko.js";
import { sikPro, postavSik } from "./rad.js";
import { jizda, nepratelsky } from "./jizda.js";
import { Scenar } from "./scenar.js";
import { CESKY } from "./texty.js";

const R = 15;
const NA_VRCHU = 16, PRI_STRANI = 12;                     // vozů – odhad
const NEPRATEL = 1000;
// „vrch nebo stráň nevysoká“ – krajina ho dostane jen pro tuto situaci; Martin 2026-12-13: větší, ať je názorné, že
// jedno vojsko je na návrší (dřív 22 m, σ 110 m)
export const KOPEC = { x: 700, z: 300, h: 45, sigma: 150 };

// vrch v pásu za rovinou pochodu, který převyšuje všechna místa, kde stojí vojsko a nepřítel (po obou stranách a do
// stran): skóre = výška vrcholu − nejvyšší z okolních míst
export function najdiVrch(vyska) {
  let nej = null;
  for (let x = 0; x < 1600; x += 20) for (let z = 150; z <= 600; z += 10) {
    const h = vyska(x, z);
    let okoli = -Infinity;
    for (const dz of [-220, -150, -85, -55, 55, 85, 150, 220]) for (const dx of [-120, 0, 120]) okoli = Math.max(okoli, vyska(x + dx, z + dz));
    const skore = h - okoli;
    if (!nej || skore > nej.skore) nej = { x, z, skore };
  }
  return nej;
}

function postavVrch({ jezdci, sablonyVozu, vyska = () => 0 }, seed = 1490) {
  const r = rng(seed + 55);
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const v = najdiVrch(vyska), hx = v.x, hz = v.z;
  const kusy = [], jednotky = [];
  const kus = (typ, x, z, faze, barvy, skupina) => { const k = { typ, x, y: 0, z, rot: 0, s: 1, faze0: faze, barvy, px: x, py: 0, pz: z, prot: 0, ujeto: 0, skupina }; kusy.push(k); return k; };
  const rada = (n, z, druh, skupina) => {
    for (let i = 0; i < n; i++) {
      const x = hx + ((n - 1) / 2 - i) * R, sab = vyber(sablonyVozu.filter((s) => s.typ === druh)), faze = r(), srsti = {};
      for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
      jednotky.push({ druh: "vuz", kusy: { vuz: kus(sab.vuz, x, z, faze, null, skupina), tym: kus(sab.tym, x, z, faze, srsti, skupina), vozka: kus(sab.vozka_soubor, x, z, faze, null, skupina) }, oteze: sab.oteze || [], otezeTymu: sab.tym });
    }
  };
  rada(NA_VRCHU, hz, "delovy", "krajni");                 // „krajné vozy nahoře na vrchu“
  rada(PRI_STRANI, hz - 35, "proutenny", "vojsko");       // „vojsko při strani doluov“
  rada(PRI_STRANI, hz - 55, "proutenny", "vojsko");
  const st = postavSik(sikPro(500), jezdci, seed);
  const x0 = Math.max(...st.oddily.map((o) => o.x0));
  for (const k of st.kusy) { k.x += hx + 70 - x0; k.z += hz - 85; k.skupina = "vojsko"; }
  kusy.push(...st.kusy); jednotky.push(...st.jednotky);
  // nepřítel zespodu (+z), čelem k vrchu (−z), řady po 40
  const j = jizda(jezdci, r);
  j.oddil({ pocet: NEPRATEL, rady: [], pak: 40, x: 0, z: 0, skupina: "nepritel", role: "kopinik" });
  for (const k of j.kusy) { const dx = k.x; k.x = hx + k.z; k.z = hz + 260 - dx; }
  nepratelsky(j.jednotky, r, Math.PI / 2);
  kusy.push(...j.kusy); jednotky.push(...j.jednotky);
  for (const k of kusy) { k.px = k.x; k.pz = k.z; k.py = vyska(k.x, k.z); }
  return { kusy, jednotky, vrch: { x: hx, z: hz }, vyska,
    obrys: { x0: hx + 320 + 120, x1: hx - 380 - 60, z0: hz - 260, z1: hz + 360 } };
}

function scenarVrch(st) {
  return new Scenar(st, [
    { trvani: 6, popis: "Vozy položené „při vrchu“: krajní vozy nahoře na vrchu, vojsko při stráni dolů." },
    { trvani: 18, popis: "Táhnou-li proti vám, „poživete jich dobře z děl; vy budete moci k nim bíti, ale oni k vám nic“.", cile: { nepritel: [0, -120] } },
    { trvani: 16, popis: "„Pakli by byli vám silní, a chtěli okolo k vám …“", cile: { nepritel: [-380, -120], vojsko: [320, 0] } },
    { trvani: 16, popis: "„… tehdy muožte hned odtáhnúti okolo toho vrchu a též se opet položiti jako prvé“.", cile: { nepritel: [-380, -480], vojsko: [320, 120] } },
    { trvani: 16, popis: "Krajní vozy zůstávají na vrchu, vojsko je při stráni na druhé straně.", cile: { nepritel: [0, -480], vojsko: [0, 120] } },
    { trvani: 3, popis: "„A vy k nim budete opět moci bíti, ale oni k vám nic. Tak vždy, kolikkrát by vám potřebí bylo.“", cile: { nepritel: [0, -475] } },
  ], { pauza: 6 });
}

export const VRCH = {
  pocet: "vrch",
  kopec: KOPEC,
  // celek nízko zboku podél hřebene, ať je vidět profil návrší – nepřítel dole, krajní vozy nahoře, vojsko za nimi
  // (Martin 2026-12-13: „skoro není vidět, že jedno vojsko je na návrší“)
  kameraCelku: (st) => ({ cil: [st.vrch.x, 28, st.vrch.z - 10], kde: [st.vrch.x + 820, 52, st.vrch.z - 10] }),
  nazev: "Položení u vrchu",
  titulek: "„Krajné vozy nahoře na vrchu a vojsko při strani doluov“ – a když chtějí okolo, přeložit se kolem vrchu",
  citat: "Jest-li že kde budete proti sobě lidí míti a vojska proti sobě lehnú, takto je buohdá sklamáte: hleďte vždy zištného místa, položiti se při vrchu nebo při stráni nevysoké, aby se mohl při tom vrchu položiti, aby krajné vozy nahoře na vrchu byly a vojsko při strani doluov. Jest-li žeby proti vám táhli, poživete jich dobře z děl; vy budete moci k nim bíti, ale oni k vám nic; a v rovné dolině rovně též. Pakli by byli vám silní, a chtěli okolo k vám, tehdy muožte hned odtáhnúti okolo toho vrchu a též se opet položiti jako prvé okolo vrchu a krajné vozy na vrch; a vy k nim budete opět moci bíti, ale oni k vám nic. Tak vždy, kolikkrát by vám potřebí bylo.",
  poznamky: [
    "Vrch (asi 45 m vysoký) je do krajiny přidaný jen pro tuto situaci; vozy se na něj položí podle tvaru terénu, na svahu se ale nenaklánějí.",
    "Kolik vozů a lidí, Vlček neuvádí: na vrchu 16 krajních vozů, při stráni dvě řady po 12 vozech a hauf 500; nepřítel 1000 jezdců (odhad). Tmavé kabáty má nepřítel jen proto, aby byl poznat.",
    "Děla, kterými „poživete jich dobře“, zatím nemají model.",
    "Kudy přesně kolem vrchu táhnout, Vlček neříká – vojsko jde kolem jednoho konce, nepřítel kolem druhého (odhad).",
  ],
  postav: postavVrch,
  pohyb: scenarVrch,
  vypis: (_st, fmt) => [
    `<b>Na vrchu:</b> ${NA_VRCHU} krajních vozů`,
    `<b>Při stráni:</b> ${2 * PRI_STRANI} vozů a hauf 500`,
    `<b>Nepřítel:</b> ${fmt(NEPRATEL)} jezdců`,
  ],
  popisky: (st, _fmt, tr = CESKY) => {
    const prvni = (jm) => st.kusy.find((k) => k.skupina === jm);
    return [
      { html: tr("<b>krajní vozy</b> na vrchu"), x: 0, z: 0, kus: prvni("krajni") },
      { html: tr("<b>vojsko</b> při stráni"), x: 0, z: 0, kus: prvni("vojsko") },
      { html: tr("<b>nepřítel</b>"), x: 0, z: 0, kus: st.kusy.find((k) => k.skupina === "nepritel" && /^jezdec_/.test(k.typ)) },
    ];
  },
};
