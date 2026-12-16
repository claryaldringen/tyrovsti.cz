// Náhledy scén Vlčkova řádu pro sociální sítě (og:/twitter: tagy).
//
// Sítě (Facebook, X, WhatsApp, Slack…) JavaScript nespouštějí, takže u odkazu /animace/vlckuv-rad?scena=300
// by viděly jen obecný index.html. Tenhle skript vyrobí z public/animace/vlckuv-rad/index.html kopii pro každou
// scénu – public/animace/vlckuv-rad/sceny/<klíč>.html – s titulkem „Vlčkův řád – <titulek scény>“ (titulekSceny), popisem
// (začátek Vlčkova citátu) a obrázkem nahledy/<klíč>.jpg. next.config.js na ni přepíše ?scena=<klíč>
// (i staré ?jezdcu=<klíč>); adresa v prohlížeči zůstává, takže JavaScript stránky funguje beze změny. Dřívější klíče
// spojených scén (situace.aliasy, např. svycari → tazeni) dostanou stejnou stránku jako scéna, na kterou vedou.
//
// Jiné jazyky (?lang=en): stejně sceny/<jazyk>/<klíč>.html s titulkem, popisem a obrázkem nahledy/<jazyk>/<klíč>.jpg
// v tom jazyce (texty.js), og:locale a <html lang> jazyka, og:url s &lang=; sceny/<jazyk>/index.html je obecná stránka
// pro ?lang=<jazyk> bez scény (titulek a popis z index.html přes slovník jazyka). Přepisy v next.config.js berou
// jazyky z podadresářů sceny/.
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
// další jazyky stránky (texty.js) – jejich stránky scén v sceny/<jazyk>/
const JINE = Object.keys(T.JAZYKY).filter((j) => j !== T.VYCHOZI_JAZYK)
const klice = new Set()
for (const s of sceny) {
  if (!/^[a-z0-9]+$/.test(s.klic))
    throw new Error(`og-sceny: divný klíč scény „${s.klic}“`)
  if (klice.has(s.klic))
    throw new Error(`og-sceny: klíč scény „${s.klic}“ je dvakrát`)
  if (!s.titulek || !s.citat)
    throw new Error(`og-sceny: scéna „${s.klic}“ nemá titulek nebo citát`)
  klice.add(s.klic)
}
for (const s of sceny)
  for (const a of s.aliasy) {
    if (!/^[a-z0-9]+$/.test(a) || klice.has(a))
      throw new Error(
        `og-sceny: alias „${a}“ scény „${s.klic}“ je divný nebo je to klíč jiné scény`
      )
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
if (!sablona.includes('</head>')) {
  throw new Error('og-sceny: index.html nemá </head>')
}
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
  if (n !== 1) {
    throw new Error(
      `og-sceny: v hlavičce index.html má být tag ${jm} právě jednou, je ${n}×`
    )
  }
}

fs.rmSync(VYSTUP, { recursive: true, force: true })
fs.mkdirSync(VYSTUP, { recursive: true })
const bezObrazku = []
// stránka s og tagy: jazyk, titulek, popis (už zkrácený), obrázek nahledy/[<jazyk>/]<klíč>.jpg, dotaz pro og:url
function stranka(soubor, { jazyk, titulek, popis, klic, dotaz }) {
  const pred = jazyk === T.VYCHOZI_JAZYK ? '' : `${jazyk}/`
  let obrazek = `nahledy/${pred}${klic}.jpg`
  if (!fs.existsSync(path.join(ADR, obrazek))) {
    bezObrazku.push([jazyk, klic])
    obrazek = 'nahledy/vychozi.jpg'
  }
  const nove = {
    title: `<title>${titulek.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</title>`,
    description: `<meta name="description" content="${atribut(popis)}">`,
    'og:title': `<meta property="og:title" content="${atribut(titulek)}">`,
    'og:description': `<meta property="og:description" content="${atribut(popis)}">`,
    'og:image': `<meta property="og:image" content="${WEB}/animace/vlckuv-rad/${obrazek}">`,
    'og:url': `<meta property="og:url" content="${atribut(`${WEB}/animace/vlckuv-rad${dotaz}`)}">`,
    'og:locale': `<meta property="og:locale" content="${T.JAZYKY[jazyk].og}">`,
    html: `<html lang="${jazyk}">`,
  }
  let h = hlava
  for (const [jm, re] of Object.entries(TAGY)) h = h.replace(re, () => nove[jm])
  fs.mkdirSync(path.dirname(soubor), { recursive: true })
  fs.writeFileSync(soubor, h + sablona.slice(hlava.length))
}
const prvni = (re) => hlava.match(re)[0].replace(re, '$1')
for (const jazyk of [T.VYCHOZI_JAZYK, ...JINE]) {
  const cizi = jazyk !== T.VYCHOZI_JAZYK
  const adr = cizi ? path.join(VYSTUP, jazyk) : VYSTUP
  const lang = cizi ? `&lang=${jazyk}` : ''
  const sc = cizi ? scenyJazyka(jazyk) : sceny
  for (const s of sc) {
    for (const soubor of [s.klic, ...s.aliasy]) {
      stranka(path.join(adr, `${soubor}.html`), {
        jazyk,
        titulek: s.titulek,
        popis: zacatek(s.citat),
        klic: s.klic,
        dotaz: `?scena=${s.klic}${lang}`,
      })
    }
  }
  if (cizi) {
    // obecná stránka jazyka (?lang=<jazyk> bez scény): titulek a popis z index.html přeložené slovníkem
    const tr = T.preklad(jazyk)
    const odescapuj = (t) =>
      t
        .replace(/&quot;/g, '"')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
    stranka(path.join(adr, 'index.html'), {
      jazyk,
      titulek: tr(odescapuj(prvni(/<title>([^<]*)<\/title>/))),
      popis: tr(
        odescapuj(prvni(/<meta name="description" content="([^"]*)">/))
      ),
      klic: 'vychozi',
      dotaz: `?lang=${jazyk}`,
    })
    for (const t of tr.chybi) bezPrekladu.add(`${jazyk}: ${t}`)
  }
  console.log(
    `og-sceny: ${sc.length} stránek scén v ${path.relative(KOREN, adr)}/`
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
