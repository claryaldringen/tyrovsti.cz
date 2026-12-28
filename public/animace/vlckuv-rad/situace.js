// Registr dalších situací z Vlčkova Naučení na stránce Vlčkova řádu. Každá situace = tlačítko v řádku „Další situace“
// a adresa ?scena=<pocet> (staré odkazy ?jezdcu= fungují dál). Položka: { pocet (klíč), nazev, titulek, citat, poznamky, postav(data) → stavba,
// vypis(stavba, fmt) → řádky panelu (HTML), popisky(stavba, fmt, tr) → [{ html, x, z, kus? }], pohyb?(stavba) → řízení }.
// tr = překladač z texty.js (bez něj česky); název, titulek a citát v jiném jazyce jsou ve slovníku jazyka (texty-en.js).
// data = { rozvrh, sablonyVozu, tymMeta, vuzMeta, jezdci }. Stavba = { kusy, jednotky, obrys?: { x0, x1, z0, z1 }, … }.
// Řízení pohybu (pohyb) má update(dt), ujeto (posun kamery), vlastni = true a popis (co se právě děje).
// aliasy = dřívější klíče scény, které vedou na ni (?scena=svycari → tazeni; Martin 2026-12-16 spojil dvě scény).
// dron?(stavba, t, pochod) → nápověda pro kameru dron (dron.js – co je v čase t důležité); bitevní scéna ji má a místo
// pohledů Celek, Plán, Špice dostane tlačítko Dron (Martin 2026-12-22).

import { NAPRAVENI, KOROUHEV_KRATCE } from "./rad.js";
import { postavNapraveni } from "./napraveni.js";
import { BEZ_VOZU } from "./bezvozu.js";
import { PESI_100_VARIANTY as PESI_100, PESI_500_VARIANTY as PESI_500 } from "./hrot.js";
import { PESI_U_JIZDY, PESI_MEZI_JIZDOU } from "./pesijizda.js";
import { TAZENI, TAZENI_TLAK } from "./tazeni.js";
import { KRAL_HAUF } from "./kral.js";
import { HRADBA, HRADBA_OTEVRENA } from "./hradba.js";
import { LEST } from "./lest.js";
import { PICOVNICI } from "./picovnici.js";
import { HARC } from "./harc.js";
import { VRCH } from "./vrch.js";
import { CESKY, preklad, textySceny } from "./texty.js";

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
    popisky: (st, fmt, tr = CESKY) => [
      ...st.haufy.map((q) => ({ html: `<b>${fmt(q.pocet)}</b> · ${tr(KOROUHEV_KRATCE[q.pocet])}`, x: q.x0 + 1, z: (q.z0 + q.z1) / 2 })),
      ...st.rady.map((r) => ({ html: tr("<b>{0}</b> řada · {1} vozů", tr(r.jm), fmt(r.vozu)), x: r.x0 + 12, z: r.z })),
    ],
  },
  BEZ_VOZU,
  PESI_100,
  PESI_500,
  PESI_U_JIZDY,
  PESI_MEZI_JIZDOU,
  TAZENI,
  TAZENI_TLAK,
  KRAL_HAUF,
  HRADBA,
  HRADBA_OTEVRENA,
  LEST,
  PICOVNICI,
  HARC,
  VRCH,
];

export const situacePro = (pocet) => SITUACE.find((s) => s.pocet === pocet || s.aliasy?.includes(pocet)) || null;
// titulek stránky scény v jazyce (bez něj česky): záložka (index.html při každé změně scény) i og stránky scén
// (scripts/og-sceny.mjs) – šik jako v nabídce („300 jezdců“), Všechny haufy, situace svým titulkem
export const titulekSceny = (s, jazyk) => {
  const tr = preklad(jazyk), x = textySceny(s, tr);
  return tr("Vlčkův řád – {0}", SITUACE.includes(s) ? x.titulek : x.nazev);
};
