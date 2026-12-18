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
const ADR = path.join(KOREN, 'public/animace/vlckuv-rad')
const VYSTUP = path.join(ADR, 'sceny')
const MAX_POPIS = 200

const nacti = (soubor) => import(pathToFileURL(path.join(ADR, soubor)).href)
const RAD = await nacti('rad.js')
const S = await nacti('situace.js')
const T = await nacti('texty.js')
const A = await nacti('adresy.js')
const SCHVALENE = new Set(
  JSON.parse(fs.readFileSync(path.join(ADR, 'schvalene.json'), 'utf8'))
)

// scény jako v nabídce stránky: šiky, Všechny haufy, situace; titulek „Vlčkův řád – …“ skládá titulekSceny ze
// situace.js – stejně ho stránka po každé změně scény dá do záložky
const vsechnySceny = [...RAD.SIKY, RAD.VSECHNY, ...S.SITUACE]
// texty bez překladu (zůstanou česky) – jen varování, ať nová česká scéna neshodí build; hlídá je test
const bezPrekladu = new Set()
const scenyJazyka = (jazyk) => {
  const tr = T.preklad(jazyk)
  const sc = vsechnySceny.map((s) => ({
    klic: String(s.pocet),
    aliasy: (s.aliasy || []).map(String),
    titulek: S.titulekSceny(s, jazyk),
    citat: T.textySceny(s, tr).citat,
  }))
  for (const t of tr.chybi) bezPrekladu.add(`${jazyk}: ${t}`)
  return sc
}
const sceny = scenyJazyka(T.VYCHOZI_JAZYK)
const JAZYKY = [
  T.VYCHOZI_JAZYK,
  ...Object.keys(T.JAZYKY).filter((j) => j !== T.VYCHOZI_JAZYK),
]
const chyba = (text) => {
  throw new Error(`og-sceny: ${text}`)
}
const klice = new Set()
for (const s of sceny) {
  if (!/^[a-z0-9]+$/.test(s.klic)) chyba(`divný klíč scény „${s.klic}“`)
  if (klice.has(s.klic)) chyba(`klíč scény „${s.klic}“ je dvakrát`)
  if (!s.titulek || !s.citat) chyba(`scéna „${s.klic}“ nemá titulek nebo citát`)
  klice.add(s.klic)
}
for (const s of sceny)
  for (const a of s.aliasy) {
    if (!/^[a-z0-9]+$/.test(a) || klice.has(a))
      chyba(
        `alias „${a}“ scény „${s.klic}“ je divný nebo je to klíč jiné scény`
      )
  }

// tabulka adres (adresy.js) musí sedět se scénami: každá scéna právě jeden řádek se stejnými aliasy, šiky a Všechny
// haufy na stránce šikování jezdců, výchozí šik jako VYCHOZI v rad.js, slugy jedinečné v jazyce a skupině
const radky = new Map(A.SCENY.map((r) => [r.klic, r]))
if (radky.size !== A.SCENY.length) chyba('adresy.js má klíč scény dvakrát')
for (const s of sceny) {
  const r = radky.get(s.klic)
  if (!r) chyba(`scéna „${s.klic}“ nemá adresu v adresy.js`)
  if ([...(r.aliasy || [])].sort().join() !== [...s.aliasy].sort().join())
    chyba(`aliasy scény „${s.klic}“ v adresy.js nesedí se situace.js`)
}
for (const r of A.SCENY)
  if (!klice.has(r.klic)) chyba(`adresy.js má neznámou scénu „${r.klic}“`)
for (const s of [...RAD.SIKY, RAD.VSECHNY])
  if (radky.get(String(s.pocet)).skupina !== 'jezdci')
    chyba(`šik „${s.pocet}“ má být v adresy.js ve skupině jezdci`)
if (A.VYCHOZI_SCENA !== String(RAD.VYCHOZI))
  chyba(`výchozí scéna adresy.js (${A.VYCHOZI_SCENA}) není VYCHOZI z rad.js`)
for (const [sk, s] of Object.entries(A.SKUPINY))
  if (radky.get(s.vychozi)?.skupina !== sk)
    chyba(`výchozí scéna skupiny „${sk}“ v adresy.js do ní nepatří`)
for (const jazyk of JAZYKY)
  if (!A.JAZYKY_ADRES.includes(jazyk))
    chyba(`jazyk „${jazyk}“ (texty.js) nemá v adresy.js základ adres a slugy`)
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

const sablona = fs.readFileSync(path.join(ADR, 'index.html'), 'utf8')
const hlava = sablona.slice(0, sablona.indexOf('</head>'))
if (!sablona.includes('</head>')) chyba('index.html nemá </head>')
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

fs.rmSync(VYSTUP, { recursive: true, force: true })
const bezObrazku = []
// stránka scény v jazyce: titulek, popis (už zkrácený), obrázek nahledy/[<jazyk>/]<klíč>.jpg, adresy ze tabulky
function stranka(jazyk, { klic, titulek, popis }) {
  const pred = jazyk === T.VYCHOZI_JAZYK ? '' : `${jazyk}/`
  let obrazek = `nahledy/${pred}${klic}.jpg`
  if (!fs.existsSync(path.join(ADR, obrazek))) {
    bezObrazku.push([jazyk, klic])
    obrazek = 'nahledy/vychozi.jpg'
  }
  const adresa = A.adresaSceny(klic, jazyk)
  const odkaz = (j) => atribut(`${WEB}${A.adresaSceny(klic, j)}`)
  const odkazy = [
    `<link rel="canonical" href="${odkaz(jazyk)}">`,
    ...JAZYKY.map(
      (j) => `<link rel="alternate" hreflang="${j}" href="${odkaz(j)}">`
    ),
    `<link rel="alternate" hreflang="x-default" href="${odkaz(T.VYCHOZI_JAZYK)}">`,
    ...(SCHVALENE.has(klic) ? [] : ['<meta name="robots" content="noindex">']),
  ]
  const nove = {
    title: `<title>${titulek.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</title>`,
    description: `<meta name="description" content="${atribut(popis)}">`,
    'og:title': `<meta property="og:title" content="${atribut(titulek)}">`,
    'og:description': `<meta property="og:description" content="${atribut(popis)}">`,
    'og:image': `<meta property="og:image" content="${WEB}/animace/vlckuv-rad/${obrazek}">`,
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
    VYSTUP,
    jazyk,
    `${adresa.slice(A.ZAKLADY[jazyk].length + 1)}.html`
  )
  fs.mkdirSync(path.dirname(soubor), { recursive: true })
  fs.writeFileSync(soubor, h + sablona.slice(hlava.length))
}
for (const jazyk of JAZYKY) {
  const sc = jazyk === T.VYCHOZI_JAZYK ? sceny : scenyJazyka(jazyk)
  for (const s of sc)
    stranka(jazyk, {
      klic: s.klic,
      titulek: s.titulek,
      popis: zacatek(s.citat),
    })
  console.log(
    `og-sceny: ${sc.length} stránek scén v ${path.relative(KOREN, path.join(VYSTUP, jazyk))}/ (${A.ZAKLADY[jazyk]}/…)`
  )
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
