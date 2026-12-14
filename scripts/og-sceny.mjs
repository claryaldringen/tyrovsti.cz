// Náhledy scén Vlčkova řádu pro sociální sítě (og:/twitter: tagy).
//
// Sítě (Facebook, X, WhatsApp, Slack…) JavaScript nespouštějí, takže u odkazu /animace/vlckuv-rad?scena=300
// by viděly jen obecný index.html. Tenhle skript vyrobí z public/animace/vlckuv-rad/index.html kopii pro každou
// scénu – public/animace/vlckuv-rad/sceny/<klíč>.html – s titulkem „Vlčkův řád – <titulek scény>“, popisem
// (začátek Vlčkova citátu) a obrázkem nahledy/<klíč>.jpg. next.config.js na ni přepíše ?scena=<klíč>
// (i staré ?jezdcu=<klíč>); adresa v prohlížeči zůstává, takže JavaScript stránky funguje beze změny.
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

// scény jako v nabídce stránky: šiky (titulek jako v nabídce „300 jezdců“), Všechny haufy, situace (vlastní titulek)
const fmt = (n) => n.toLocaleString('cs-CZ')
const sceny = [
  ...RAD.SIKY.map((s) => ({
    klic: String(s.pocet),
    titulek: `${fmt(s.pocet)} jezdců`,
    citat: s.citat,
  })),
  { klic: RAD.VSE, titulek: 'Všechny haufy', citat: RAD.VSECHNY.citat },
  ...S.SITUACE.map((s) => ({
    klic: String(s.pocet),
    titulek: s.titulek,
    citat: s.citat,
  })),
]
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
// šablona musí mít každý tag právě jednou (i ty, které se jen kopírují)
const KOPIRUJI = ['og:image:width', 'og:image:height', 'og:type', 'og:locale']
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
for (const s of sceny) {
  const titulek = `Vlčkův řád – ${s.titulek}`
  const popis = atribut(zacatek(s.citat))
  let obrazek = `nahledy/${s.klic}.jpg`
  if (!fs.existsSync(path.join(ADR, obrazek))) {
    bezObrazku.push(s.klic)
    obrazek = 'nahledy/vychozi.jpg'
  }
  const nove = {
    title: `<title>${titulek.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</title>`,
    description: `<meta name="description" content="${popis}">`,
    'og:title': `<meta property="og:title" content="${atribut(titulek)}">`,
    'og:description': `<meta property="og:description" content="${popis}">`,
    'og:image': `<meta property="og:image" content="${WEB}/animace/vlckuv-rad/${obrazek}">`,
    'og:url': `<meta property="og:url" content="${WEB}/animace/vlckuv-rad?scena=${s.klic}">`,
  }
  let h = hlava
  for (const [jm, re] of Object.entries(TAGY)) h = h.replace(re, () => nove[jm])
  fs.writeFileSync(
    path.join(VYSTUP, `${s.klic}.html`),
    h + sablona.slice(hlava.length)
  )
}
console.log(
  `og-sceny: ${sceny.length} stránek scén v ${path.relative(KOREN, VYSTUP)}/`
)
if (bezObrazku.length) {
  console.warn(
    `og-sceny: ${bezObrazku.length} scén bez náhledu dostane nahledy/vychozi.jpg – vyfoť je: uv run scripts/nahledy-scen.py ${bezObrazku.join(' ')}`
  )
}
