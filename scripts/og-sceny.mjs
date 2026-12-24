// Stránky scén Vlčkova řádu s náhledy pro sociální sítě (og:/twitter: tagy), canonical a hreflang.
//
// Každá scéna má vlastní hezkou adresu v každém jazyce (public/animace/vlckuv-rad/adresy.js, Martin 2026-12-18):
// /animace/vlckuv-rad/sikovani-jezdcu/300, /animations/vlceks-handbook/skirmish … Sítě (Facebook, X, WhatsApp,
// Slack…) ani vyhledávače JavaScript spouštět nemusí, proto skript vyrobí z public/animace/vlckuv-rad/index.html
// kopii pro každou stránku – public/animace/vlckuv-rad/sceny/<jazyk>/<cesta>.html, kde <cesta> je hezká adresa bez
// základu jazyka (sikovani-jezdcu/300.html, harc.html). V ní je titulek „Vlčkův řád – <titulek scény>“
// (titulekSceny), popis (začátek Vlčkova citátu), obrázek nahledy/[<jazyk>/]<klíč>.jpg, og:url a canonical na hezkou
// adresu, hreflang na tutéž scénu v ostatních jazycích (+ x-default česky), og:locale a <html lang> jazyka.
// Rozpracované scény (mimo schvalene.json) mají navíc robots noindex – návštěvník bez vývojového režimu je stejně
// přesměrován na šikování jezdců. next.config.js na ně přepíše hezké adresy; jazyky bere z podadresářů sceny/.
// Stránka díky <base href="/animace/vlckuv-rad/"> načte moduly a data odkudkoli a jazyk i scénu si přečte z adresy.
//
// Stránky jsou jen pro jazyky registrované v texty.js (JAZYKY). Skript hlídá, že tabulka adres sedí se scénami
// (každá scéna má adresu, aliasy, výchozí šik, slugy jedinečné) – jinak build shodí.
//
// Spuštění: node scripts/og-sceny.mjs – dělá to `yarn build` i `yarn dev` (Vercel staví Yarnem 4, ten pre/post
// skripty nespouští, proto je skript přímo v "build"). Adresář sceny/ je v .gitignore.
// node scripts/og-sceny.mjs --klice vypíše klíče scén jako JSON (bere je scripts/nahledy-scen.py).
// Obrázky nahledy/<klíč>.jpg vyrábí scripts/nahledy-scen.py; chybí-li, stránka scény dostane obecný náhled
// nahledy/vychozi.jpg a skript to vypíše. Jiná chyba (scény nejdou načíst, v index.html chybí čekaný tag) build shodí.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const WEB = 'https://tyrovsti.cz'
const KOREN = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const PREHRAVAC = '/animace/vlckuv-rad' // přehrávač (index.html) a společné moduly všech sbírek
const MAX_POPIS = 200

const nacti = (adresar, soubor) =>
  import(pathToFileURL(path.join(KOREN, 'public', adresar, soubor)).href)
const RAD = await nacti(PREHRAVAC, 'rad.js')
const T = await nacti(PREHRAVAC, 'texty.js')
const SB = await nacti(PREHRAVAC, 'sbirky.js')
const chyba = (text) => {
  throw new Error(`og-sceny: ${text}`)
}

// Martin 2026-12-21: sbírky scén (sbirky.js) – Vlčkův řád a Žižkovo tažení do Uher. Každá má svůj registr scén
// (situace.js; Vlčkův řád i šiky z rad.js), slovníky, schválené scény, náhledy a stránky v sceny/ svého adresáře.
const sbirky = []
for (const A of SB.SBIRKY) {
  const adresar = A.SBIRKA.adresar
  const S = await nacti(adresar, 'situace.js')
  const vlcek = A.SBIRKA.id === 'vlcek'
  sbirky.push({
    A,
    S,
    vlcek,
    adresar,
    // scény jako v nabídce stránky: šiky, Všechny haufy, situace; titulek skládá titulekSceny registru – stejně ho
    // stránka po každé změně scény dá do záložky
    vsechny: vlcek ? [...RAD.SIKY, RAD.VSECHNY, ...S.SITUACE] : S.SITUACE,
    slovniky: S.SLOVNIKY || null,
    schvalene: new Set(
      JSON.parse(
        fs.readFileSync(
          path.join(KOREN, 'public', adresar, 'schvalene.json'),
          'utf8'
        )
      )
    ),
  })
}
// texty bez překladu (zůstanou česky) – jen varování, ať nová česká scéna neshodí build; hlídá je test
const bezPrekladu = new Set()
const scenyJazyka = (sb, jazyk) => {
  const tr = T.preklad(jazyk, sb.slovniky)
  const sc = sb.vsechny.map((s) => ({
    klic: String(s.pocet),
    aliasy: (s.aliasy || []).map(String),
    titulek: sb.S.titulekSceny(s, jazyk),
    citat: T.textySceny(s, tr).citat,
  }))
  for (const t of tr.chybi) bezPrekladu.add(`${jazyk}: ${t}`)
  return sc
}
const JAZYKY = [
  T.VYCHOZI_JAZYK,
  ...Object.keys(T.JAZYKY).filter((j) => j !== T.VYCHOZI_JAZYK),
]
// klíče scén jsou jedinečné napříč sbírkami (?scena= na místním serveru a odkazy z článků najdou sbírku podle klíče)
const klice = new Set()
for (const sb of sbirky) {
  sb.sceny = scenyJazyka(sb, T.VYCHOZI_JAZYK)
  for (const s of sb.sceny) {
    if (!/^[a-z0-9]+$/.test(s.klic)) chyba(`divný klíč scény „${s.klic}“`)
    if (klice.has(s.klic)) chyba(`klíč scény „${s.klic}“ je dvakrát`)
    if (!s.titulek || !s.citat)
      chyba(`scéna „${s.klic}“ nemá titulek nebo citát`)
    klice.add(s.klic)
  }
}
for (const sb of sbirky)
  for (const s of sb.sceny)
    for (const a of s.aliasy) {
      if (!/^[a-z0-9]+$/.test(a) || klice.has(a))
        chyba(
          `alias „${a}“ scény „${s.klic}“ je divný nebo je to klíč jiné scény`
        )
    }

// tabulka adres (adresy.js) každé sbírky musí sedět s jejími scénami: každá scéna právě jeden řádek se stejnými
// aliasy, slugy jedinečné v jazyce a skupině; Vlčkův řád navíc šiky a Všechny haufy na stránce šikování jezdců
// a výchozí šik jako VYCHOZI v rad.js
for (const { A, sceny, vlcek, adresar } of sbirky) {
  const radky = new Map(A.SCENY.map((r) => [r.klic, r]))
  if (radky.size !== A.SCENY.length)
    chyba(`${adresar}/adresy.js má klíč scény dvakrát`)
  const mojeKlice = new Set(sceny.map((s) => s.klic))
  for (const s of sceny) {
    const r = radky.get(s.klic)
    if (!r) chyba(`scéna „${s.klic}“ nemá adresu v ${adresar}/adresy.js`)
    if ([...(r.aliasy || [])].sort().join() !== [...s.aliasy].sort().join())
      chyba(`aliasy scény „${s.klic}“ v adresy.js nesedí se situace.js`)
  }
  for (const r of A.SCENY)
    if (!mojeKlice.has(r.klic))
      chyba(`${adresar}/adresy.js má neznámou scénu „${r.klic}“`)
  if (!mojeKlice.has(A.SBIRKA.vychozi))
    chyba(`výchozí scéna sbírky ${adresar} není její scéna`)
  if (vlcek) {
    for (const s of [...RAD.SIKY, RAD.VSECHNY])
      if (radky.get(String(s.pocet)).skupina !== 'jezdci')
        chyba(`šik „${s.pocet}“ má být v adresy.js ve skupině jezdci`)
    if (A.VYCHOZI_SCENA !== String(RAD.VYCHOZI))
      chyba(
        `výchozí scéna adresy.js (${A.VYCHOZI_SCENA}) není VYCHOZI z rad.js`
      )
  }
  for (const [sk, s] of Object.entries(A.SKUPINY))
    if (radky.get(s.vychozi)?.skupina !== sk)
      chyba(`výchozí scéna skupiny „${sk}“ v adresy.js do ní nepatří`)
  for (const jazyk of JAZYKY)
    if (!A.JAZYKY_ADRES.includes(jazyk))
      chyba(
        `jazyk „${jazyk}“ (texty.js) nemá v ${adresar}/adresy.js základ adres a slugy`
      )
  for (const jazyk of A.JAZYKY_ADRES) {
    const slugy = new Set(Object.values(A.SKUPINY).map((s) => s[jazyk]))
    for (const r of A.SCENY) {
      const slug = r[jazyk]
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug || ''))
        chyba(`scéna „${r.klic}“ má v jazyce ${jazyk} divný slug „${slug}“`)
      const kde = `${r.skupina || ''}/${slug}`
      if (slugy.has(kde) || (!r.skupina && slugy.has(slug)))
        chyba(`slug „${slug}“ (${jazyk}) je dvakrát`)
      slugy.add(kde)
    }
  }
}
// základy adres sbírek se v jazyce nesmí překrývat
for (const jazyk of JAZYKY) {
  const zaklady = sbirky.map((sb) => sb.A.ZAKLADY[jazyk])
  for (const a of zaklady)
    if (zaklady.some((b) => b !== a && (a + '/').startsWith(b + '/')))
      chyba(`základ adres ${a} (${jazyk}) leží v jiném`)
}

// node scripts/og-sceny.mjs --sbirky: klíč scény → adresář sbírky (scripts/nahledy-scen.py)
if (process.argv.includes('--sbirky')) {
  console.log(
    JSON.stringify(
      Object.fromEntries(
        sbirky.flatMap((sb) => sb.sceny.map((s) => [s.klic, sb.adresar]))
      )
    )
  )
  process.exit(0)
}
if (process.argv.includes('--klice')) {
  console.log(JSON.stringify([...klice]))
  process.exit(0)
}

// začátek citátu: celý, nebo uříznutý na slově do MAX_POPIS znaků a „…“
function zacatek(text) {
  const t = text.replace(/\s+/g, ' ').trim()
  if (t.length <= MAX_POPIS) return t
  const rez = t.slice(0, MAX_POPIS + 1)
  return rez.slice(0, rez.lastIndexOf(' ')).replace(/[\s,;:.–…„(-]+$/, '') + '…'
}
const atribut = (t) =>
  t
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

const sablona = fs.readFileSync(
  path.join(KOREN, 'public', PREHRAVAC, 'index.html'),
  'utf8'
)
const hlava = sablona.slice(0, sablona.indexOf('</head>'))
if (!sablona.includes('</head>')) chyba('index.html nemá </head>')
// Martin 2026-12-24: v řádku autorů (#autori) datum a čas sestavení webu, ať je vidět, že je na webu nová verze.
// Vercel staví v UTC, proto pevně pražský čas; formát podle jazyka stránky.
const VERZE = '<span id="verze"></span>'
const SESTAVENO = new Date()
if (sablona.split(VERZE).length !== 2)
  chyba(`v index.html má být ${VERZE} právě jednou`)
const verze = (jazyk) =>
  `<span id="verze"> · ${new Intl.DateTimeFormat(jazyk, {
    timeZone: 'Europe/Prague',
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(SESTAVENO)}</span>`
const meta = (jm, attr = 'property') =>
  new RegExp(`<meta ${attr}="${jm}" content="[^"]*">`)
const TAGY = {
  title: /<title>[^<]*<\/title>/,
  description: meta('description', 'name'),
  'og:title': meta('og:title'),
  'og:description': meta('og:description'),
  'og:image': meta('og:image'),
  'og:url': meta('og:url'),
}
TAGY['og:locale'] = meta('og:locale')
TAGY.html = /<html lang="[^"]*">/
// šablona musí mít každý tag právě jednou (i ty, které se jen kopírují)
const KOPIRUJI = ['og:image:width', 'og:image:height', 'og:type']
for (const [jm, re] of [
  ...Object.entries(TAGY),
  ...KOPIRUJI.map((p) => [p, meta(p)]),
  ['twitter:card', meta('twitter:card', 'name')],
]) {
  const n = (hlava.match(new RegExp(re.source, 'g')) || []).length
  if (n !== 1)
    chyba(`v hlavičce index.html má být tag ${jm} právě jednou, je ${n}×`)
}
// canonical, hreflang a robots šablony (index.html obslouží jen místní servery s ?scena=) stránky scén nahradí
const ODKAZY =
  /\n?<link rel="(?:canonical|alternate)"[^>]*>|\n?<meta name="robots"[^>]*>/g

const bezObrazku = []
// stránka scény sbírky v jazyce: titulek, popis (už zkrácený), obrázek nahledy/[<jazyk>/]<klíč>.jpg ze sbírky (chybí-li,
// obecný náhled přehrávače), adresy z tabulky sbírky; soubor do <adresář sbírky>/sceny/<jazyk>/<cesta>.html
function stranka(sb, jazyk, { klic, titulek, popis }) {
  const { A, adresar } = sb
  const pred = jazyk === T.VYCHOZI_JAZYK ? '' : `${jazyk}/`
  let obrazek = `${adresar}/nahledy/${pred}${klic}.jpg`
  if (!fs.existsSync(path.join(KOREN, 'public', obrazek))) {
    bezObrazku.push([jazyk, klic])
    obrazek = `${PREHRAVAC}/nahledy/vychozi.jpg`
  }
  const adresa = A.adresaSceny(klic, jazyk)
  const odkaz = (j) => atribut(`${WEB}${A.adresaSceny(klic, j)}`)
  const odkazy = [
    `<link rel="canonical" href="${odkaz(jazyk)}">`,
    ...JAZYKY.map(
      (j) => `<link rel="alternate" hreflang="${j}" href="${odkaz(j)}">`
    ),
    `<link rel="alternate" hreflang="x-default" href="${odkaz(T.VYCHOZI_JAZYK)}">`,
    ...(sb.schvalene.has(klic)
      ? []
      : ['<meta name="robots" content="noindex">']),
  ]
  const nove = {
    title: `<title>${titulek.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</title>`,
    description: `<meta name="description" content="${atribut(popis)}">`,
    'og:title': `<meta property="og:title" content="${atribut(titulek)}">`,
    'og:description': `<meta property="og:description" content="${atribut(popis)}">`,
    'og:image': `<meta property="og:image" content="${WEB}${obrazek}">`,
    'og:url': [
      `<meta property="og:url" content="${odkaz(jazyk)}">`,
      ...odkazy,
    ].join('\n'),
    'og:locale': `<meta property="og:locale" content="${T.JAZYKY[jazyk].og}">`,
    html: `<html lang="${jazyk}">`,
  }
  let h = hlava.replace(ODKAZY, '')
  for (const [jm, re] of Object.entries(TAGY)) h = h.replace(re, () => nove[jm])
  const soubor = path.join(
    KOREN,
    'public',
    adresar,
    'sceny',
    jazyk,
    `${adresa.slice(A.ZAKLADY[jazyk].length + 1)}.html`
  )
  fs.mkdirSync(path.dirname(soubor), { recursive: true })
  fs.writeFileSync(
    soubor,
    h + sablona.slice(hlava.length).replace(VERZE, verze(jazyk))
  )
}
for (const sb of sbirky) {
  const vystup = path.join(KOREN, 'public', sb.adresar, 'sceny')
  fs.rmSync(vystup, { recursive: true, force: true })
  for (const jazyk of JAZYKY) {
    const sc = jazyk === T.VYCHOZI_JAZYK ? sb.sceny : scenyJazyka(sb, jazyk)
    for (const s of sc)
      stranka(sb, jazyk, {
        klic: s.klic,
        titulek: s.titulek,
        popis: zacatek(s.citat),
      })
    console.log(
      `og-sceny: ${sc.length} stránek scén v ${path.relative(KOREN, path.join(vystup, jazyk))}/ (${sb.A.ZAKLADY[jazyk]}/…)`
    )
  }
}
if (bezPrekladu.size) {
  console.warn(
    `og-sceny: bez překladu (zůstane česky): ${[...bezPrekladu].join(' | ')}`
  )
}
if (bezObrazku.length) {
  const prikazy = [...new Set(bezObrazku.map(([j]) => j))].map((j) => {
    const lang = j === T.VYCHOZI_JAZYK ? '' : ` --lang ${j}`
    const k = bezObrazku.filter(([jj]) => jj === j).map(([, kk]) => kk)
    return `uv run scripts/nahledy-scen.py${lang} ${k.join(' ')}`
  })
  console.warn(
    `og-sceny: ${bezObrazku.length} scén bez náhledu dostane nahledy/vychozi.jpg – vyfoť je: ${prikazy.join('; ')}`
  )
}
