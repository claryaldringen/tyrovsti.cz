// Jazyky stránky Vlčkova řádu. Čeština je přímo v kódu (index.html, rad.js, moduly scén) a je zároveň klíčem: stránka
// i scény píšou tr("český text {0}", …) a překladač tr pro jiný jazyk vrátí text ze slovníku toho jazyka (jako gettext).
// Jazyk se volí parametrem ?lang= (bez něj čeština). Čistý JS – bere ho i scripts/og-sceny.mjs a testy v Node.
//
// Nový jazyk: slovník texty-<jazyk>.js podle texty-en.js (sceny = názvy, titulky a citáty scén podle klíče
// scény, texty = český text → překlad), přidat do SLOVNIKY a JAZYKY. Co ve slovníku chybí, zůstane česky a zapíše se
// do tr.chybi (test pak selže).

import EN from "./texty-en.js";
import DE from "./texty-de.js";
import IT from "./texty-it.js";

export const VYCHOZI_JAZYK = "cs";
// locale pro čísla („1 000“ / „1,000“), og:locale náhledů pro sociální sítě
export const JAZYKY = {
  cs: { locale: "cs-CZ", og: "cs_CZ" },
  en: { locale: "en-GB", og: "en_GB" },
  de: { locale: "de-DE", og: "de_DE" },
  it: { locale: "it-IT", og: "it_IT" },
};
const SLOVNIKY = { en: EN, de: DE, it: IT };

// jazyk z ?lang= – neznámý nebo žádný je čeština
export const jazykZ = (lang) => (typeof lang === "string" && Object.hasOwn(JAZYKY, lang) ? lang : VYCHOZI_JAZYK);

const doplnit = (text, args) => text.replace(/\{(\d+)\}/g, (m, i) => (i < args.length ? String(args[i]) : m));

// překladač: tr(český text, …hodnoty za {0}, {1}…); tr.fmt formátuje čísla, tr.chybi = texty bez překladu.
// dalsi = slovníky další sbírky scén ({ en, de, it } stejného tvaru – Žižkovo tažení, sbirky.js): doplní slovník
// stránky o své scény a texty
export function preklad(jazyk = VYCHOZI_JAZYK, dalsi = null) {
  const j = jazykZ(jazyk), zaklad = SLOVNIKY[j] || null, navic = dalsi?.[j] || null, chybi = new Set();
  const slovnik = zaklad && navic ? { sceny: { ...zaklad.sceny, ...navic.sceny }, texty: { ...zaklad.texty, ...navic.texty } } : zaklad;
  const tr = (klic, ...args) => {
    let text = klic;
    if (slovnik) {
      if (Object.hasOwn(slovnik.texty, klic)) text = slovnik.texty[klic];
      else chybi.add(klic);
    }
    return doplnit(text, args);
  };
  return Object.assign(tr, { jazyk: j, slovnik, chybi, fmt: (n) => n.toLocaleString(JAZYKY[j].locale) });
}
export const CESKY = preklad(VYCHOZI_JAZYK);

// název scény v nabídce, titulek (záložka, og) a citát z Vlčka v jazyce překladače tr. Šiky nemají název ani titulek –
// oba jsou „300 jezdců“, Všechny haufy „Všechny haufy“; situace je mají vlastní. Cizí jazyk bere texty scény
// ze slovníku (sceny[klíč]).
export function textySceny(s, tr = CESKY) {
  const cizi = tr.slovnik ? tr.slovnik.sceny[s.pocet] || {} : null;
  const pole = (jm, cesky) => {
    if (!cizi) return cesky;
    if (Object.hasOwn(cizi, jm)) return cizi[jm];
    tr.chybi.add(`scéna ${s.pocet}: ${jm}`);
    return cesky;
  };
  const nazev = s.nazev !== undefined ? pole("nazev", s.nazev) : s.vse ? tr("Všechny haufy") : tr("{0} jezdců", tr.fmt(s.pocet));
  const titulek = s.titulek !== undefined ? pole("titulek", s.titulek) : nazev;
  return { nazev, titulek, citat: pole("citat", s.citat) };
}
