// „To druhý kus“: nepřítel „silně na picování z vojska vytáhli“ – vaše vojsko vtrhne mezi ležení a picovníky, takže
// „jedni druhých nebudú moci retovati“. Scénář (Scenar), kamera stojí. Čistý JS.

import { rng, nahodnaSrst } from "../vlckuv-heerzug/vojsko.js";
import { sikPro, postavSik } from "./rad.js";
import { jizda, nepratelsky } from "./jizda.js";
import { Scenar, dronScenare } from "./scenar.js";
import { CESKY } from "./texty.js";

const LEZENI = { x: 600, z: 0, delka: 12, sirka: 6, R: 15 };   // ležení nepřítele: vozy po obvodu – odhad
const PICOVNIKU = 300, RETUJICICH = 300;                         // odhad

function postavPicovniky({ jezdci, sablonyVozu }, seed = 1490) {
  const r = rng(seed + 22);
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const kusy = [], jednotky = [];
  // ležení: obdélník vozů (dlouhé strany podél x, krátké napříč)
  const kus = (typ, x, z, rot, faze, barvy = null) => { const k = { typ, x, y: 0, z, rot, s: 1, faze0: faze, barvy, px: x, py: 0, pz: z, prot: rot, ujeto: 0 }; kusy.push(k); return k; };
  const vuz = (x, z, rot) => {
    const sab = vyber(sablonyVozu), faze = r(), srsti = {};
    for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
    const v = kus(sab.vuz, x, z, rot, faze), t = kus(sab.tym, x, z, rot, faze, srsti), vz = kus(sab.vozka_soubor, x, z, rot, faze);
    jednotky.push({ druh: "vuz", kusy: { vuz: v, tym: t, vozka: vz }, oteze: sab.oteze || [], otezeTymu: sab.tym });
  };
  const L = LEZENI, pd = (L.delka * L.R) / 2, ps = (L.sirka * L.R) / 2;
  for (let i = 0; i < L.delka; i++) for (const s of [-1, 1]) vuz(L.x - pd + (i + 0.5) * L.R, L.z + s * ps, 0);
  for (let i = 0; i < L.sirka; i++) for (const s of [-1, 1]) vuz(L.x + s * (pd + 8), L.z - ps + (i + 0.5) * L.R + 7, Math.PI / 2);

  // nepřítel: retující těsně za ležením (k +z), picovníci v hloučcích po šesti daleko na poli
  const j = jizda(jezdci, r);
  j.oddil({ pocet: RETUJICICH, rady: [], pak: 30, x: L.x + 30, z: 0, skupina: "retujici", role: "kopinik" });
  const nRet = j.kusy.length;
  for (const k of j.kusy.slice(0, nRet)) { const dx = k.x - (L.x + 30); k.x = L.x - k.z; k.z = L.z + ps + 14 - dx; }   // řady kolmo – čelem k +z
  for (let g = 0; g < PICOVNIKU / 6; g++) {
    const gx = L.x - 160 + r() * 320, gz = 400 + r() * 170;
    j.oddil({ pocet: 6, rady: [], pak: 3, x: gx, z: gz, skupina: "picovnici", role: "jezdec" });
  }
  for (const k of j.kusy) { k.px = k.x; k.pz = k.z; }
  const ret = j.jednotky.slice(0, RETUJICICH), pic = j.jednotky.slice(RETUJICICH);
  nepratelsky(ret, r, -Math.PI / 2);                 // čelem k +z (k picovníkům)
  for (const u of pic) {                              // picovníci hledí kamkoli
    const o = (r() - 0.5) * 2 * Math.PI;
    nepratelsky([u], r, o);
  }
  kusy.push(...j.kusy); jednotky.push(...j.jednotky);

  // vaše vojsko: dva haufy po tisíci, přijíždějí zleva
  const haufy = [["haufA", 165], ["haufB", 265]].map(([jm, z]) => {
    const st = postavSik(sikPro(1000), jezdci, seed);
    const x0 = Math.max(...st.oddily.map((o) => o.x0));
    for (const k of st.kusy) { k.x += 250 - x0; k.z += z; k.px = k.x; k.pz = k.z; k.skupina = jm; }
    kusy.push(...st.kusy); jednotky.push(...st.jednotky);
    return { jm, z, pocet: st.jednotky.length };
  });
  const xs = kusy.map((k) => k.x), zs = kusy.map((k) => k.z);
  return { kusy, jednotky, haufy, obrys: { x0: Math.max(...xs, 720) + 20, x1: Math.min(...xs) - 20, z0: Math.min(...zs) - 20, z1: Math.max(...zs) + 20 } };
}

function scenarPicovniky() {
  return (st) => new Scenar(st, [
    { trvani: 6, popis: "Nepřátelé „silně na picování z vojska vytáhli“ – picovníci jsou daleko od ležení.",
      dron: { faze: "picovnici", hlavni: ["picovnici", "retujici", "haufA", "haufB"], okoli: [""] } },
    { trvani: 35, popis: "„Trhněte svým vojskem mezi ně v prostřed.“", cile: { haufA: [450, 0], haufB: [450, 0] },
      dron: { faze: "vtrhnout", hlavni: ["haufA", "haufB"], okoli: ["retujici", "picovnici"] } },
    { trvani: 12, popis: "„Jedni druhých nebudú moci retovati“ – ani ti z ležení, ani picovníci zpátky.", cile: { retujici: [0, 12], picovnici: [0, -40] },
      dron: { faze: "retovat", hlavni: ["haufA", "haufB", "retujici", "picovnici"] } },
    { trvani: 8, popis: "„Některé vždy ztepete.“", cile: { haufA: [450, -10], haufB: [450, 20] },
      dron: { faze: "ztepete", hlavni: ["haufA", "haufB", "picovnici"], okoli: ["retujici"] } },
  ], { pauza: 6 });
}

export const PICOVNICI = {
  pocet: "picovnici",
  nazev: "Na picovníky",
  titulek: "„To druhý kus“ – vtrhnout mezi ležení nepřítele a jeho picovníky",
  citat: "To druhý kus: jest-li že byšte viděli, žel jsau silně na picování z vojska vytáhli, trhněte svým vojskem mezi ně v prostřed; jedni druhých nebudú moci retovati, některé vždy ztepete, nebo ty z vojska, ježto budú chtíti picovníky retovati, aneb ježto by picovníci chtěli zase do vojska přibyti.",
  poznamky: [
    "Ležení nepřítele je obdélník ze 36 vozů (podoba a velikost odhad). Tmavé kabáty má nepřítel jen proto, aby byl poznat.",
    "Picovníků je 300 v hloučcích po šesti, „ty z vojska“, kteří je chtějí retovat, také 300 (počty odhad).",
    "Vaše vojsko jsou dva haufy po tisíci (šik pro 1000) – velikost Vlček neuvádí (odhad). Vzdálenosti a rychlosti jsou odhad.",
  ],
  postav: postavPicovniky,
  pohyb: scenarPicovniky(),
  dron: dronScenare,                                     // kamera dron: co je v kroku scénáře důležité (krok.dron)
  vypis: (st, fmt) => [
    `<b>Ležení nepřítele:</b> ${st.jednotky.filter((j) => j.druh === "vuz").length} vozů`,
    `<b>Picovníci:</b> ${PICOVNIKU} v hloučcích, <b>z ležení</b> ${RETUJICICH}`,
    `<b>Vaše vojsko:</b> ${st.haufy.map((h) => fmt(h.pocet)).join(" + ")} jezdců`,
  ],
  popisky: (st, _fmt, tr = CESKY) => {
    const prvni = (jm) => st.kusy.find((k) => k.skupina === jm && /^jezdec_/.test(k.typ));
    return [
      { html: tr("<b>ležení</b> nepřítele"), x: LEZENI.x, z: 0 },
      { html: tr("<b>picovníci</b>"), x: 0, z: 0, kus: prvni("picovnici") },
      { html: tr("<b>z ležení</b> na pomoc"), x: 0, z: 0, kus: prvni("retujici") },
      { html: tr("<b>vaše vojsko</b>"), x: 0, z: 0, kus: prvni("haufA") },
    ];
  },
};
