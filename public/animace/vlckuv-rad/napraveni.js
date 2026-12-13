// Haufy u vozů podle Václava Vlčka z Čenova: „A tak má napraveno vojsko býti.“ Čistý JS bez three.js (ověří se
// i v Node). Vozy a houfce pěších jako ve Vlčkově Heerzugu (vojsko.js), haufy jízdy ze šiků Vlčkova řádu (rad.js).
// Text odstavce a poznámky jsou v rad.js (NAPRAVENI).
//
// Souřadnice three.js: vojsko táhne k +x, divák stojí na straně −z. Čelo krajních řad (první vůz) je v x = 0.

import { rng, nahodnaSrst, vzoryHoufcu, SESTAVA, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT } from "../vlckuv-heerzug/vojsko.js";
import { sikPro, postavSik } from "./rad.js";
import { operit, sirkaOpereni } from "./opereni.js";

export const VOLNO = 10;               // m mezi pěšími u valného haufu a prostředními vozy – odhad
export const KRAJNI_VNE = 12;          // m krajní řada vně prostřední (jako ve Vlčkově Heerzugu)
const PRED_VOZEM = 12;                 // m – zápřah před počátkem vozu
const ZA_VOZEM = 6;                    // m – vůz za svým počátkem

const HAUFY = [[7000, "vpředu v okřídlí"], [8000, "uprostřed na placu"], [6000, "vzadu v okřídlí"]];   // zepředu dozadu

// obdélník šiku z oddílů (x0 = čelo i s vůdci)
const obdelnik = (oddily) => ({
  x0: Math.max(...oddily.map((o) => o.x0)), x1: Math.min(...oddily.map((o) => o.x1)),
  z0: Math.min(...oddily.map((o) => o.z0)), z1: Math.max(...oddily.map((o) => o.z1)),
});

export function postavNapraveni({ rozvrh, sablonyVozu, jezdci }, seed = 1490) {
  const r = rng(seed + 7);
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const kusy = [], jednotky = [], oddily = [], haufy = [];
  const R = SESTAVA.rozestup;
  const kus = (typ, x, z, rot = 0, s = 1, faze0 = 0, barvy = null) => {
    const k = { typ, x, y: 0, z, rot, s, faze0, barvy, px: x, py: 0, pz: z, prot: rot, ujeto: 0 };
    kusy.push(k);
    return k;
  };
  const pestre = (typ) => (NEPREBARVOVAT.test(typ) ? null : {
    kabat: r() < 0.35 ? null : vyber(PALETA_KABAT),
    nohavice: r() < 0.35 ? null : vyber(PALETA_NOHAVICE),
  });

  // 1. haufy jízdy: šiky z rad.js, zatím se špicí v x = 0
  const siky = HAUFY.map(([p, kde]) => {
    const st = postavSik(sikPro(p), jezdci, seed);
    return { p, kde, st, o: obdelnik(st.oddily), korouhev: sikPro(p).korouhev };
  });

  // 2. řady vozů: mezi prostřední se vejde valný hauf s pěšími a volnem
  const h8 = siky[1].o;
  const zP = Math.max(-h8.z0, h8.z1) + sirkaOpereni({ rozvrh }) + VOLNO, zK = zP + KRAJNI_VNE;
  const rady = SESTAVA.rady.map((q) => ({ ...q, z: Math.sign(q.z) * (q.druh === "delovy" ? zK : zP) }));
  const vzory = vzoryHoufcu(rozvrh);
  const sablony = { delovy: sablonyVozu.filter((s) => s.typ === "delovy"), proutenny: sablonyVozu.filter((s) => s.typ === "proutenny") };
  const houfce = [];
  let vozu = 0;
  for (const rada of rady) {
    const krajni = rada.druh === "delovy", dovnitr = rada.z < 0 ? 1 : -1;
    for (let i = 0; i < rada.vozu; i++) {
      const x = -(rada.posun + i) * R + (r() - 0.5) * 0.6;
      const z = rada.z + (r() - 0.5) * 0.4;
      const sab = vyber(sablony[rada.druh]);
      const faze = r();
      const srsti = {};
      for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
      const vuz = kus(sab.vuz, x, z, 0, 1, faze);
      const tym = kus(sab.tym, x, z, 0, 1, faze, srsti);
      const vozka = kus(sab.vozka_soubor, x, z, 0, 1, faze);
      jednotky.push({ druh: "vuz", rada: rada.jm, kusy: { vuz, tym, vozka }, oteze: sab.oteze || [], otezeTymu: sab.tym });
      vozu++;
      if (!krajni) continue;                          // „ostatek pěších v krajních vozích“
      const n = SESTAVA.houfec[0] + Math.floor(r() * (SESTAVA.houfec[1] - SESTAVA.houfec[0] + 1));
      const vzor = vzory[Math.floor(r() * vzory.length)];
      const muzu = Math.min(n, vzor.length);
      for (let m = 0; m < muzu; m++) {
        const p = vzor[m];
        const dz = dovnitr > 0 ? -p.dz : p.dz, rot = dovnitr > 0 ? -p.rot : p.rot;
        const typ = p.typ;
        kus(typ, x + p.dx + (r() - 0.5) * 0.3, z + dz + (r() - 0.5) * 0.2, rot, p.s, (p.faze + 0.13 * r()) % 1, pestre(typ)).uVozu = true;
      }
      houfce.push(muzu);
    }
  }
  const rada0 = (q) => -q.posun * R, rada1 = (q) => -(q.posun + q.vozu - 1) * R;
  const [kl, pl] = rady;
  // úseky: přední okřídlí (před prostředními řadami), plac (mezi nimi), zadní okřídlí (za nimi)
  const useky = [
    [rada0(kl), rada0(pl) + PRED_VOZEM],
    [rada0(pl), rada1(pl)],
    [rada1(pl) - ZA_VOZEM, rada1(kl) - ZA_VOZEM],
  ];

  // 3. haufy do úseků (uprostřed) a pěší po jejich bocích (opereni.js)
  siky.forEach(({ p, kde, st, o, korouhev }, i) => {
    const [a, b] = useky[i];
    const dx = (a + b) / 2 - (o.x0 + o.x1) / 2, dz = -(o.z0 + o.z1) / 2;
    for (const k of st.kusy) { k.x += dx; k.px = k.x; k.z += dz; k.pz = k.z; kusy.push(k); }
    for (const j of st.jednotky) { j.hauf = p; jednotky.push(j); }
    for (const q of st.oddily) { q.x0 += dx; q.x1 += dx; q.z0 += dz; q.z1 += dz; q.hauf = p; oddily.push(q); }
    const q = { pocet: p, kde, korouhev, x0: o.x0 + dx, x1: o.x1 + dx, z0: o.z0 + dz, z1: o.z1 + dz };
    haufy.push(q);

    operit(q, { rozvrh }, (k) => kusy.push(k), r);
  });

  const pesichUVozu = kusy.filter((k) => k.uVozu).length, pesichOkolo = kusy.filter((k) => k.opereni).length;
  const jezdcu = jednotky.filter((j) => j.druh === "jezdec").length;
  const pocty = {
    vozu, houfce, pesichUVozu, pesichOkolo, jezdcu,
    vudcu: jednotky.filter((j) => j.role === "vudce").length,
  };
  const obrys = {
    x0: Math.max(rada0(kl) + PRED_VOZEM, ...haufy.map((q) => q.x0 + 1)),
    x1: Math.min(rada1(kl) - ZA_VOZEM, ...haufy.map((q) => q.x1 - 1)),
    z0: -zK - 10, z1: zK + 10,
  };
  return {
    kusy, jednotky, pocty, oddily, haufy, obrys,
    rady: rady.map((q) => ({ jm: q.jm, z: q.z, vozu: q.vozu, druh: q.druh, x0: rada0(q), x1: rada1(q) })),
  };
}
