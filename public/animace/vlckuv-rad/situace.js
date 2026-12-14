// Registr dalších situací z Vlčkova Naučení na stránce Vlčkova řádu. Každá situace = tlačítko v řádku „Další situace“
// a adresa ?scena=<pocet> (staré odkazy ?jezdcu= fungují dál). Položka: { pocet (klíč), nazev, titulek, citat, poznamky, postav(data) → stavba,
// vypis(stavba, fmt) → řádky panelu (HTML), popisky(stavba, fmt) → [{ html, x, z, kus? }], pohyb?(stavba) → řízení }.
// data = { rozvrh, sablonyVozu, tymMeta, vuzMeta, jezdci }. Stavba = { kusy, jednotky, obrys?: { x0, x1, z0, z1 }, … }.
// Řízení pohybu (pohyb) má update(dt), ujeto (posun kamery), vlastni = true a popis (co se právě děje).

import { NAPRAVENI, KOROUHEV_KRATCE } from "./rad.js";
import { postavNapraveni } from "./napraveni.js";
import { BEZ_VOZU } from "./bezvozu.js";
import { PESI_100_VARIANTY as PESI_100, PESI_500_VARIANTY as PESI_500 } from "./hrot.js";
import { PESI_U_JIZDY, PESI_MEZI_JIZDOU } from "./pesijizda.js";
import { TAZENI } from "./tazeni.js";
import { KRAL_HAUF } from "./kral.js";
import { HRADBA } from "./hradba.js";
import { LEST } from "./lest.js";
import { PICOVNICI } from "./picovnici.js";
import { HARC } from "./harc.js";
import { SVYCARI } from "./svycari.js";
import { VRCH } from "./vrch.js";

export const SITUACE = [
  {
    ...NAPRAVENI,
    nazev: "Haufy u vozů",
    titulek: "„A tak má napraveno vojsko býti“ – tři haufy s pěšími mezi vozy",
    postav: postavNapraveni,
    vypis: (st, fmt) => {
      const p = st.pocty;
      return [...st.haufy.map((h) => `<b>${fmt(h.pocet)}</b> ${h.kde} – ${h.korouhev}`),
        `<b>Pěší po bocích haufů:</b> ${fmt(p.pesichOkolo)} v hloučcích po stovce, šik 3a (hrot 45°) – pavézníci, sudličníci, kopiníci, ručničáři`,
        `<b>Vozy:</b> ${fmt(p.vozu)} ve čtyřech řadách (${st.rady.map((r) => r.vozu).join(" · ")}), u krajních ${fmt(p.pesichUVozu)} pěších`,
        `<b>Celkem ${fmt(p.jezdcu)} jezdců, ${fmt(p.pesichOkolo + p.pesichUVozu)} pěších a ${fmt(p.vozu)} vozů</b>`];
    },
    celkem: (st, fmt) => `Celkem ${fmt(st.pocty.jezdcu)} jezdců, ${fmt(st.pocty.vozu)} vozů a ${fmt(st.pocty.pesichOkolo + st.pocty.pesichUVozu)} pěších`,
    popisky: (st, fmt) => [
      ...st.haufy.map((q) => ({ html: `<b>${fmt(q.pocet)}</b> · ${KOROUHEV_KRATCE[q.pocet]}`, x: q.x0 + 1, z: (q.z0 + q.z1) / 2 })),
      ...st.rady.map((r) => ({ html: `<b>${r.jm}</b> řada · ${fmt(r.vozu)} vozů`, x: r.x0 + 12, z: r.z })),
    ],
  },
  BEZ_VOZU,
  PESI_100,
  PESI_500,
  PESI_U_JIZDY,
  PESI_MEZI_JIZDOU,
  TAZENI,
  KRAL_HAUF,
  HRADBA,
  LEST,
  PICOVNICI,
  HARC,
  SVYCARI,
  VRCH,
];

export const situacePro = (pocet) => SITUACE.find((s) => s.pocet === pocet) || null;
// titulek stránky scény: záložka (index.html při každé změně scény) i og stránky scén (scripts/og-sceny.mjs) –
// šik jako v nabídce („300 jezdců“), Všechny haufy, situace svým titulkem
export const titulekSceny = (s) =>
  `Vlčkův řád – ${SITUACE.includes(s) ? s.titulek : s.vse ? "Všechny haufy" : `${s.pocet.toLocaleString("cs-CZ")} jezdců`}`;
