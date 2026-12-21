// Registr scén Žižkova tažení do Uher (Martin 2026-12-21) – 1., 3. a 6. den podle Starých letopisů českých
// (rukopis M; components/Articles/cz/rady/ZizkovoTazeniDoUher.tsx). Hraje je přehrávač Vlčkova řádu
// (../vlckuv-rad/index.html, sbirky.js); položka scény má stejný tvar jako situace Vlčkova řádu (../vlckuv-rad/situace.js:
// pocet = klíč, nazev, titulek, citat, postav, pohyb, vypis, popisky). Pořadí v SITUACE = pořadí ve výběru dne.
//
// Nová scéna (den): modul den<n>.js podle den1.js (klíč uhry<n>), položka do SITUACE, řádek do SCENY v adresy.js,
// název, titulek a citát do texty-en.js, texty-de.js a texty-it.js (citát doslova z článku v tom jazyce), náhled
// (uv run scripts/nahledy-scen.py uhry<n>), odkazy z článků (<UkazkaSceny scena="uhry<n>" …/>) a test
// (~/Projects/blender/pochod/testy_vlckuv_rad/overit_zizka_den<n>.mjs). Index.html: zvednout ?v= u situace.js v REGISTRY.
// Čistý JS.

import { DEN1 } from "./den1.js";
import { DEN3 } from "./den3.js";
import { DEN6 } from "./den6.js";
import EN from "./texty-en.js";
import DE from "./texty-de.js";
import IT from "./texty-it.js";
import { preklad, textySceny } from "../vlckuv-rad/texty.js";

// slovníky sbírky – doplní slovník přehrávače (texty.js, preklad(jazyk, SLOVNIKY))
export const SLOVNIKY = { en: EN, de: DE, it: IT };

export const SITUACE = [DEN1, DEN3, DEN6];

export const situacePro = (pocet) => SITUACE.find((s) => s.pocet === String(pocet)) || null;
// titulek stránky scény v jazyce (záložka i og stránky scén ze scripts/og-sceny.mjs)
export const titulekSceny = (s, jazyk) => {
  const tr = preklad(jazyk, SLOVNIKY);
  return tr("Žižkovo tažení do Uher – {0}", textySceny(s, tr).titulek);
};
