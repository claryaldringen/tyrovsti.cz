// Hezké adresy stránek Vlčkova řádu (Martin 2026-12-18) – jediná tabulka: klíč scény ↔ stránka ↔ slug v každém
// jazyce. Stránky jsou tři druhy: šikování jezdců (skupina „jezdci“ – šiky 100–8000 a Všechny haufy), šikování pěších
// („pesi“ – Pěší 100 a 500) a každá taktická situace zvlášť (bez skupiny). Adresa = základ jazyka [/ slug skupiny]
// / slug scény, např. /animace/vlckuv-rad/sikovani-jezdcu/300 nebo /animations/vlceks-handbook/skirmish.
//
// Tabulku bere stránka (index.html), scripts/og-sceny.mjs (stránky s og tagy), scripts/sitemap.mjs, next.config.js
// (přepisy hezkých adres a přesměrování), middleware.ts (staré adresy ?scena=…&lang=…) a odkazy z článků
// (components/Animace/UkazkaSceny.tsx přes shared/adresyVlckovaRadu.ts). Čistý JS bez závislostí.
// Stránky mají jen jazyky registrované v texty.js (JAZYKY); tabulka má slugy i pro jazyky, které se teprve překládají.
// Že tabulka sedí se scénami (každá scéna má adresu, aliasy, výchozí šik) a slugy jsou jedinečné, hlídá og-sceny.mjs.
//
// Nová scéna: řádek do SCENY se slugem v každém jazyce (malá písmena bez diakritiky, slova spojená „-“).
// Martin 2026-12-21: přehrávač hraje i další sbírky scén (sbirky.js – Žižkovo tažení do Uher); jejich tabulky mají
// stejný tvar a funkce z tabulkaAdres níž. Klíče scén jsou jedinečné napříč sbírkami.

export const ZAKLADY = {
  cs: '/animace/vlckuv-rad',
  en: '/animations/vlceks-handbook',
  de: '/animationen/vlceks-handbuch',
  it: '/animazioni/manuale-di-vlcek',
}
export const JAZYKY_ADRES = Object.keys(ZAKLADY)

// skupiny scén s vlastní stránkou a výběrem velikosti; vychozi = scéna, na kterou vede adresa skupiny bez scény
export const SKUPINY = {
  jezdci: {
    vychozi: '200',
    cs: 'sikovani-jezdcu',
    en: 'cavalry-formations',
    de: 'aufstellung-der-reiterei',
    it: 'schieramenti-di-cavalleria',
  },
  pesi: {
    vychozi: 'pesi100',
    cs: 'sikovani-pesich',
    en: 'infantry-formations',
    de: 'aufstellung-des-fussvolks',
    it: 'schieramenti-di-fanteria',
  },
}
// výchozí stránka (stará /animace/vlckuv-rad bez scény) – šik VYCHOZI z rad.js
export const VYCHOZI_SCENA = SKUPINY.jezdci.vychozi

const sik = (pocet) => ({
  klic: pocet,
  skupina: 'jezdci',
  cs: pocet,
  en: pocet,
  de: pocet,
  it: pocet,
})
const pesi = (pocet) => ({
  klic: `pesi${pocet}`,
  skupina: 'pesi',
  cs: pocet,
  en: pocet,
  de: pocet,
  it: pocet,
})

// klic = klíč scény (pocet v rad.js a situace.js), aliasy = dřívější klíče (stará ?scena=svycari), bez skupiny =
// taktická situace na vlastní stránce; pořadí = pořadí v nabídce
export const SCENY = [
  ...[
    '100',
    '200',
    '300',
    '400',
    '500',
    '600',
    '700',
    '800',
    '900',
    '1000',
    '1500',
    '2000',
    '3000',
    '4000',
    '5000',
    '6000',
    '7000',
    '8000',
  ].map(sik),
  {
    klic: 'vse',
    skupina: 'jezdci',
    cs: 'vsechny-haufy',
    en: 'all-troops',
    de: 'alle-haufen',
    it: 'tutti-i-corpi',
  },
  pesi('100'),
  pesi('500'),
  {
    klic: 'vozy',
    cs: 'haufy-u-vozu',
    en: 'troops-at-the-wagons',
    de: 'haufen-bei-den-wagen',
    it: 'corpi-presso-i-carri',
  },
  {
    klic: 'bezvozu',
    cs: 'bez-vozu-k-bitve',
    en: 'to-battle-without-wagons',
    de: 'ohne-wagen-in-die-schlacht',
    it: 'in-battaglia-senza-carri',
  },
  {
    klic: 'pesijizda',
    cs: 'pesi-u-jizdy',
    en: 'infantry-beside-cavalry',
    de: 'fussvolk-neben-der-reiterei',
    it: 'fanteria-accanto-alla-cavalleria',
  },
  {
    klic: 'pesimezi',
    cs: 'pesi-mezi-jizdou',
    en: 'infantry-between-cavalry',
    de: 'fussvolk-inmitten-der-reiterei',
    it: 'fanteria-in-mezzo-alla-cavalleria',
  },
  {
    klic: 'tazeni',
    aliasy: ['svycari'],
    cs: 'velke-vojsko-proti-svycarum',
    en: 'large-army-against-the-swiss',
    de: 'grosses-heer-gegen-die-schweizer',
    it: 'grande-esercito-contro-gli-svizzeri',
  },
  {
    klic: 'tazenitlak',
    cs: 'velke-vojsko-proti-svycarum-predvoj-tlaci',
    en: 'large-army-against-the-swiss-vanguard-pushes',
    de: 'grosses-heer-gegen-die-schweizer-vorhut-draengt',
    it: 'grande-esercito-contro-gli-svizzeri-avanguardia-spinge',
  },
  {
    klic: 'kral',
    cs: 'valny-hauf-s-kralem',
    en: 'main-troop-with-the-king',
    de: 'haupthaufen-mit-dem-koenig',
    it: 'corpo-principale-con-il-re',
  },
  {
    klic: 'hradba',
    cs: 'vozy-k-boji',
    en: 'wagons-for-battle',
    de: 'wagen-zum-kampf',
    it: 'carri-per-la-battaglia',
  },
  {
    klic: 'hradbaotevrena',
    cs: 'vozy-k-boji-otevreny-plac',
    en: 'wagons-for-battle-open-square',
    de: 'wagen-zum-kampf-offener-platz',
    it: 'carri-per-la-battaglia-piazza-aperta',
  },
  {
    klic: 'lest',
    cs: 'lest-s-haufkem',
    en: 'ruse-with-a-squad',
    de: 'list-mit-dem-haeuflein',
    it: 'stratagemma-con-una-squadra',
  },
  {
    klic: 'picovnici',
    cs: 'na-picovniky',
    en: 'against-the-foragers',
    de: 'gegen-die-fourageure',
    it: 'contro-i-saccheggiatori',
  },
  {
    klic: 'harc',
    cs: 'harc',
    en: 'skirmish',
    de: 'plaenkeln',
    it: 'scaramuccia',
  },
  {
    klic: 'vrch',
    cs: 'polozeni-u-vrchu',
    en: 'positioned-by-a-hill',
    de: 'aufstellung-am-huegel',
    it: 'schieramento-presso-una-collina',
  },
]

// funkce nad tabulkou adres sbírky scén – Vlčkův řád (níž) i další sbírky (../zizkovo-tazeni-do-uher/adresy.js,
// vlckuv-rad/sbirky.js): { ZAKLADY, SKUPINY, SCENY } → JAZYKY_ADRES, scenaAdresy, adresaSceny, adresaSkupiny, scenaZAdresy
export function tabulkaAdres({ ZAKLADY, SKUPINY = {}, SCENY }) {
  // řádek tabulky podle klíče scény nebo jejího dřívějšího klíče (aliasu); neznámý klíč = null
  const scenaAdresy = (klic) => {
    const k = String(klic)
    return SCENY.find((s) => s.klic === k || s.aliasy?.includes(k)) || null
  }
  // adresa stránky scény v jazyce (cesta od kořene webu); neznámá scéna nebo jazyk = null
  const adresaSceny = (klic, jazyk) => {
    const s = scenaAdresy(klic)
    if (!s || !Object.hasOwn(ZAKLADY, jazyk)) return null
    const skupina = s.skupina ? `/${SKUPINY[s.skupina][jazyk]}` : ''
    return `${ZAKLADY[jazyk]}${skupina}/${s[jazyk]}`
  }
  // adresa skupiny bez scény (/animace/vlckuv-rad/sikovani-jezdcu) – next.config.js ji přesměruje na výchozí scénu
  const adresaSkupiny = (skupina, jazyk) =>
    `${ZAKLADY[jazyk]}/${SKUPINY[skupina][jazyk]}`
  // hezká adresa (location.pathname, i s lomítkem na konci) → { jazyk, klic }; jiná adresa = null
  const scenaZAdresy = (cesta) => {
    const c = String(cesta).replace(/\/+$/, '')
    for (const jazyk of Object.keys(ZAKLADY)) {
      for (const s of SCENY) {
        if (adresaSceny(s.klic, jazyk) === c) return { jazyk, klic: s.klic }
      }
    }
    return null
  }
  return {
    JAZYKY_ADRES: Object.keys(ZAKLADY),
    scenaAdresy,
    adresaSceny,
    adresaSkupiny,
    scenaZAdresy,
  }
}

export const { scenaAdresy, adresaSceny, adresaSkupiny, scenaZAdresy } =
  tabulkaAdres({ ZAKLADY, SKUPINY, SCENY })

// sbírka scén (sbirky.js): adresář v public, nadpis panelu, výchozí scéna
export const SBIRKA = {
  id: 'vlcek',
  adresar: '/animace/vlckuv-rad',
  nadpis: '<b>V</b>lčkův řád',
  vychozi: VYCHOZI_SCENA,
}
