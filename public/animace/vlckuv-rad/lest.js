// „Opět zištný kus tuto třetí“: nepřítel stojí v několika haufích, vaši se skrytě šikují; haufek 200 dojede blízko
// a zastaví se „jako by chtěli s nimi rokovati“; haufy jdou „hauf po haufu“ na pomoc, nepřítel se obrátí a haufek mu
// „vskočí ve hřbet“. Scénář (Scenar), kamera stojí. Čistý JS.

import { rng } from "../vlckuv-heerzug/vojsko.js";
import { sikPro, postavSik } from "./rad.js";
import { jizda, nepratelsky } from "./jizda.js";
import { Scenar, dronScenare } from "./scenar.js";
import { CESKY } from "./texty.js";

const XN = 380;                                     // čelo nepřítele – odhad
const NEPRITEL = [[330, -60], [340, 0], [330, 60]];  // haufy nepřítele: počet, z – odhad

// šik ze seznamu jako jedna skupina, čelo v x
function sik(p, x, skupina, jezdci, seed) {
  const st = postavSik(sikPro(p), jezdci, seed);
  const x0 = Math.max(...st.oddily.map((o) => o.x0)), x1 = Math.min(...st.oddily.map((o) => o.x1));
  for (const k of st.kusy) { k.x += x - x0; k.px = k.x; k.skupina = skupina; }
  return { ...st, x0: x, x1: x1 + x - x0 };
}

function postavLest({ jezdci }, seed = 1490) {
  const r = rng(seed + 3);
  const haufek = sik(200, 0, "haufek", jezdci, seed);
  const h1 = sik(1000, -80, "hauf1", jezdci, seed);
  const h2 = sik(1500, h1.x1 - 40, "hauf2", jezdci, seed);
  // nepřítel: tři haufy po 15 v řadě, čelem k nám (zrcadlení podle x)
  const j = jizda(jezdci, r);
  NEPRITEL.forEach(([n, z], i) => j.oddil({ pocet: n, rady: [], pak: 15, x: 0, z, skupina: `nep${i + 1}`, role: "kopinik" }));
  for (const k of j.kusy) { k.x = XN - k.x; k.px = k.x; }
  nepratelsky(j.jednotky, r);
  const kusy = [...haufek.kusy, ...h1.kusy, ...h2.kusy, ...j.kusy];
  const jednotky = [...haufek.jednotky, ...h1.jednotky, ...h2.jednotky, ...j.jednotky];
  const hloubkaN = Math.max(...j.kusy.map((k) => k.x)) - XN;
  const zs = kusy.map((k) => k.z);
  return { kusy, jednotky, haufek, h1, h2, hloubkaN,
    obrys: { x0: XN + 290 + hloubkaN + 20, x1: h2.x1 - 15, z0: Math.min(...zs) - 15, z1: Math.max(...zs) + 15 } };
}

function scenarLest(st) {
  const hk = st.haufek, h1 = st.h1, h2 = st.h2;
  const stoji = 260;                                  // čelo haufku při „rokování“ (120 m před nepřítelem)
  const hloubkaHk = hk.x0 - hk.x1;
  const utek = [40, 290];                             // posun nepřítele: obrat, útěk
  const hkKonec = XN + utek[1] - 15;                  // čelo haufku 15 m za zády nepřítele
  const nep = (dx) => ({ nep1: [dx, 0], nep2: [dx, 0], nep3: [dx, 0] });
  return new Scenar(st, [
    { trvani: 6, popis: "Nepřátelé stojí na poli v několika haufích; vaši se šikují, „což najtajněji budete moci“.",
      dron: { faze: "nepritel stoji", hlavni: ["nep1", "nep2", "nep3", "haufek"], okoli: ["hauf1", "hauf2"] } },
    { trvani: 30, popis: "„Bude-li jich tisíc, pošlete k nim koní sto nebo dvě“ – před nimi neutečou, „neb se jich nebudú báti“.", cile: { haufek: [stoji, 0] },
      dron: { faze: "haufek jede", hlavni: ["haufek", "nep1", "nep2", "nep3"] } },
    { trvani: 6, popis: "Haufek stojí, „jako by chtěli s nimi rokovati“.", dron: { faze: "rokovani", hlavni: ["haufek", "nep2"], okoli: ["nep1", "nep3"] } },
    { trvani: 15, popis: "Nepoženou-li je, „hned rychle pusťte hauf po haufu svým na pomoc“.", cile: { hauf1: [60 - h1.x0, 0] },
      dron: { faze: "hauf na pomoc", hlavni: ["hauf1", "haufek"], okoli: ["nep2"] } },
    { trvani: 20, popis: "„Hauf po haufu“ – druhý hauf za prvním.", cile: { hauf1: [stoji - hloubkaHk - 20 - h1.x0, 0], hauf2: [-20 - h2.x0, 0] },
      dron: { faze: "hauf po haufu", hlavni: ["hauf1", "hauf2"], okoli: ["haufek"] } },
    { trvani: 8, popis: "Nepřátelé to uzří, „i obrátí se chtíc domuov táhnúti“.", cile: { ...nep(utek[0]), hauf2: [80 - h2.x0, 0] },
      dron: { faze: "nepritel se obraci", hlavni: ["nep1", "nep2", "nep3", "haufek"], okoli: ["hauf1"] } },
    { trvani: 22, popis: "„A ten haufek váš vskočí jim hned ve hřbet“ – „a vy zatím a svými přibudete“.",
      cile: { ...nep(utek[1]), haufek: [hkKonec, 0], hauf1: [hkKonec - hloubkaHk - 40 - h1.x0, 0], hauf2: [hkKonec - hloubkaHk - 80 - (h1.x0 - h1.x1) - h2.x0, 0] },
      dron: { faze: "ve hrbet", hlavni: ["nep1", "nep2", "nep3", "haufek"], okoli: ["hauf1", "hauf2"] } },
  ], { pauza: 6 });
}

export const LEST = {
  pocet: "lest",
  nazev: "Lest s haufkem",
  titulek: "„Opět zištný kus tuto třetí“ – haufek láká, haufy jdou na pomoc, nepřítel prchá",
  citat: "Opět zištný kus tuto třetí: kdež proti vám vytáhnú na pole v několika haufích, chtie vás shledávati aneb harcovati, nebo proti vám na stráži stáli, šikujte se za vrchem anebo u vojště, což najtajněji budete moci, s svými haufy. Bude-li jich tisíc, pošlete k nim koní sto nebo dvě; oniť nepoběhnú před vašimi, neb se jich nebudú báti. A když již blízko budú, ať vaši stojí a zastaví se s tím haufkem jako by chtěli s nimi rokovati. Poženú-liť vaše, přivedúť je vaši na vás; pakliť vaši blízko stanú a nepoženú jich, hned rychle pusťte hauf po haufu svým na pomoc. Tak když nepřátelé uzří, a vy rychle táhnete s svými haufy tomu svému haufci na pomoc, nepřátelé budú chtíti utíkati před vámi, i obrátí se chtíc domuov táhnúti. A ten haufek váš vskočí jim hned ve hřbet, budú je biti, zbádati, a vy zatím a svými přibudete, a tak je buohdá zčesáte a porazíte.",
  poznamky: [
    "Nepřítel – tisíc jezdců „v několika haufích“ – jsou tři haufy po 330–340 v řadách po 15 (odhad). Tmavé kabáty mají jen proto, aby byli poznat.",
    "Haufek je šik pro 200 („koní sto nebo dvě“). Vlastní haufy jsou šiky pro 1000 a 1500 – kolik jich je, Vlček neuvádí (odhad). Vrch, za kterým se mají skrýt, krajina zatím nemá – stojí vzadu.",
    "Scéna ukazuje případ, kdy nepřátelé haufek nepoženou. Kdyby ho pronásledovali, „přivedúť je vaši na vás“ – zatím neukázáno.",
    "Vzdálenosti a rychlosti jsou odhad; koně zatím umějí jen krok, i když jedou rychle.",
  ],
  postav: postavLest,
  pohyb: scenarLest,
  dron: dronScenare,                                     // kamera dron: co je v kroku scénáře důležité (krok.dron)
  vypis: (st, fmt) => [
    `<b>Nepřítel:</b> ${fmt(st.jednotky.filter((j) => j.nepritel).length)} jezdců ve třech haufech`,
    "<b>Haufek:</b> 200 jezdců",
    "<b>Vlastní haufy:</b> 1 000 a 1 500 jezdců, skryté vzadu",
  ],
  popisky: (st, _fmt, tr = CESKY) => {
    const prvni = (jm) => st.kusy.find((k) => k.skupina === jm && /^jezdec_/.test(k.typ));
    return [
      { html: tr("<b>nepřítel</b> 1 000"), x: 0, z: 0, kus: prvni("nep2") },
      { html: tr("<b>haufek</b> 200"), x: 0, z: 0, kus: prvni("haufek") },
      { html: tr("<b>hauf</b> 1 000"), x: 0, z: 0, kus: prvni("hauf1") },
      { html: tr("<b>hauf</b> 1 500"), x: 0, z: 0, kus: prvni("hauf2") },
    ];
  },
};
