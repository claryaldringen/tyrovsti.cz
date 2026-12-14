// „A zavrú-liť se Švajcari nebo Němci … pěšky v své šiky“: pěší šiky nechat stát, tlačit na jejich jízdné a odtrhnout je
// od pěších; pak „s pěšími naložíte … svezúce děla na ně“. Scénář (Scenar), kamera stojí. Čistý JS.

import { rng, PALETA_NOHAVICE } from "../vlckuv-heerzug/vojsko.js";
import { sikPro, postavSik } from "./rad.js";
import { jizda, nepratelsky, KABAT_NEPRITELE } from "./jizda.js";
import { Scenar } from "./scenar.js";
import { CESKY } from "./texty.js";

const XN = 300;                                            // čelo nepřítele – odhad
const SIKY = [[-40], [40]];                                // dva pěší šiky 20 × 20 – odhad
const PESI = ["pechota_halapartnik_M_sudlice", "pechota_halapartnik_N_halapartna", "pechota_kusinik_ostep", "pechota_halapartnik_M"];
const JIZDNICH = 600, ZJ = 135;                            // jízdní nepřítele vedle šiků – odhad

function postavSvycary({ jezdci }, seed = 1490) {
  const r = rng(seed + 44);
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const kusy = [], jednotky = [];
  // pěší šiky čelem k nám (rot π), sevřené
  SIKY.forEach(([z], i) => {
    for (let m = 0; m < 400; m++) {
      const typ = vyber(PESI), x = XN + Math.floor(m / 20) * 1.1 + (r() - 0.5) * 0.2, zz = z + ((m % 20) - 9.5) * 1.0 + (r() - 0.5) * 0.2;
      const rot = Math.PI + (r() - 0.5) * 0.08;
      kusy.push({ typ, x, y: 0, z: zz, rot, s: 0.96 + 0.08 * r(), faze0: r(), barvy: { kabat: vyber(KABAT_NEPRITELE), nohavice: vyber(PALETA_NOHAVICE) },
        px: x, py: 0, pz: zz, prot: rot, ujeto: 0, skupina: `sik${i + 1}`, nep: true, zakladRot: Math.PI });
    }
  });
  // jízdní nepřítele vedle šiků
  const j = jizda(jezdci, r);
  j.oddil({ pocet: JIZDNICH, rady: [], pak: 20, x: 0, z: 0, skupina: "jizdni", role: "kopinik" });
  for (const k of j.kusy) { k.x = XN - k.x; k.z = ZJ - k.z; k.px = k.x; k.pz = k.z; }
  nepratelsky(j.jednotky, r);
  kusy.push(...j.kusy); jednotky.push(...j.jednotky);
  // vaše haufy: A proti jízdným, B proti pěším
  const hauf = (p, z, skupina) => {
    const st = postavSik(sikPro(p), jezdci, seed);
    const x0 = Math.max(...st.oddily.map((o) => o.x0));
    for (const k of st.kusy) { k.x += 40 - x0; k.z += z; k.px = k.x; k.pz = k.z; k.skupina = skupina; }
    kusy.push(...st.kusy); jednotky.push(...st.jednotky);
  };
  hauf(1000, ZJ, "haufA");
  hauf(1000, 0, "haufB");
  const xs = kusy.map((k) => k.x), zs = kusy.map((k) => k.z);
  return { kusy, jednotky, obrys: { x0: Math.max(...xs) + 230, x1: Math.min(...xs) - 20, z0: Math.min(...zs) - 20, z1: Math.max(...zs) + 100 } };
}

function scenarSvycari(st) {
  const prijezd = XN - 12 - 40;                         // čelo haufu A 12 m před jízdnými
  return new Scenar(st, [
    { trvani: 6, popis: "Švýcaři nebo Němci se „zavrú … v své šiky“ – stojí na místě, „takéť žádného neztepú“." },
    { trvani: 22, popis: "„A vy třete jedno vždy před se na jízdné, když jste již nad nimi silní.“", cile: { haufA: [prijezd, 0] } },
    { trvani: 16, popis: "„Uzříte, že je od pěších odtržete a bohdá ztepete i polámete.“", cile: { jizdni: [200, 70], haufA: [prijezd + 200, 70] } },
    { trvani: 12, popis: "„A potom s pěšími naložíte, jakž sami chcete, svezúce děla na ně.“", cile: { haufB: [XN - 110 - 40, 0] } },
  ], { pauza: 6 });
}

export const SVYCARI = {
  pocet: "svycari",
  nazev: "Švýcaři v šicích",
  titulek: "„A zavrú-liť se Švajcari nebo Němci … v své šiky“ – nechat je stát, odtrhnout jejich jízdné",
  citat: "A zavrú-liť se Švajcari nebo Němci kteří kolivěk pěšky v své šiky, nechť tak stojí, takéť žádného neztepú, stojíc v jednom mistě. A vy třete jedno vždy před se na jízdné, když jste již nad nimi silní, a uzříte, že je od pěších odtržete a bohdá ztepete i polámete; a potom s pěšími naložíte, jakž sami chcete, svezúce děla na ně.",
  poznamky: [
    "Nepřítel – dva pěší šiky po 400 (20 × 20) a vedle nich 600 jízdných – počty i tvar jsou odhad. Tmavé kabáty má jen proto, aby byl poznat.",
    "Vaše haufy jsou dva šiky pro 1000 (odhad). Děla, která se mají „svezúce … na ně“, zatím nemají model.",
    "Co dělat, když „vás dočekají v zákopách“ (nestřílet, položit se poblíž mimo dostřel děl a čekat, až se pohnou), scéna zatím neukazuje.",
  ],
  postav: postavSvycary,
  pohyb: scenarSvycari,
  vypis: (_st, fmt) => [
    `<b>Nepřítel:</b> dva pěší šiky po 400 a ${fmt(JIZDNICH)} jízdných`,
    `<b>Vaše haufy:</b> dva po 1 000 jezdcích`,
  ],
  popisky: (st, _fmt, tr = CESKY) => {
    const prvni = (jm) => st.kusy.find((k) => k.skupina === jm && (/^jezdec_|^pechota_/.test(k.typ)));
    return [
      { html: tr("<b>pěší šiky</b> nepřítele"), x: 0, z: 0, kus: prvni("sik1") },
      { html: tr("<b>jízdní</b> nepřítele"), x: 0, z: 0, kus: prvni("jizdni") },
      { html: tr("<b>hauf</b> na jízdné"), x: 0, z: 0, kus: prvni("haufA") },
      { html: tr("<b>hauf</b> na pěší"), x: 0, z: 0, kus: prvni("haufB") },
    ];
  },
};
