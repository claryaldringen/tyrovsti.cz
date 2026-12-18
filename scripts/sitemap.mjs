// Stránky webu pro /sitemap.xml (pages/sitemap.xml.tsx) – vyrábí shared/sitemapStranky.ts ze souborů v pages/,
// takže nová stránka se do sitemapy dostane sama. Vynechá technické stránky (_app, _document, 404, 500,
// sitemap.xml, api/) a stránky s <meta name="robots" content="noindex…"> (rozcestník prezentace).
// Pořadí: čeština, angličtina, němčina, italština (podle `lang` v getStaticProps), v jazyce abecedně.
// Za nimi stránky animací Vlčkova řádu (statické stránky v public/animace/vlckuv-rad na hezkých adresách z adresy.js):
// jen schválené scény (schvalene.json) v jazycích registrovaných v texty.js. Rozpracované ne – mají noindex
// a návštěvníka přesměrují na šikování jezdců.
//
// node scripts/sitemap.mjs – spouští ho yarn dev i yarn build; soubor přepíše, jen když se seznam změnil.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import * as prettier from 'prettier'

const KOREN = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const STRANKY = path.join(KOREN, 'pages')
const VYSTUP = path.join(KOREN, 'shared/sitemapStranky.ts')

const JAZYKY = ['LANG_CS', 'LANG_EN', 'LANG_DE', 'LANG_IT']
const TECHNICKE = new Set(['/404', '/500', '/sitemap.xml'])

const soubory = (adresar) =>
  fs
    .readdirSync(adresar, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory()
        ? soubory(path.join(adresar, e.name))
        : [path.join(adresar, e.name)]
    )

const stranky = soubory(STRANKY)
  .filter((f) => /\.(tsx|ts|jsx|js)$/.test(f))
  .map((soubor) => {
    const relativni = path.relative(STRANKY, soubor).split(path.sep).join('/')
    const adresa =
      '/' +
      relativni.replace(/\.(tsx|ts|jsx|js)$/, '').replace(/(^|\/)index$/, '')
    const zdroj = fs.readFileSync(soubor, 'utf8')
    return {
      relativni,
      adresa,
      poradi: JAZYKY.indexOf(zdroj.match(/\blang:\s*(LANG_\w+)/)?.[1]),
      noindex: /name="robots"\s+content="[^"]*noindex/.test(zdroj),
    }
  })
  .filter(
    (s) =>
      !s.relativni.split('/').some((cast) => cast.startsWith('_')) &&
      !s.relativni.startsWith('api/') &&
      !TECHNICKE.has(s.adresa) &&
      !s.noindex
  )
  .sort(
    (a, b) =>
      (a.poradi < 0 ? JAZYKY.length : a.poradi) -
        (b.poradi < 0 ? JAZYKY.length : b.poradi) ||
      (a.adresa < b.adresa ? -1 : a.adresa > b.adresa ? 1 : 0)
  )

const ANIMACE = path.join(KOREN, 'public/animace/vlckuv-rad')
const animace = (soubor) =>
  import(pathToFileURL(path.join(ANIMACE, soubor)).href)
const ADRESY = await animace('adresy.js')
const { JAZYKY: JAZYKY_ANIMACI } = await animace('texty.js')
const SCHVALENE = JSON.parse(
  fs.readFileSync(path.join(ANIMACE, 'schvalene.json'), 'utf8')
)
const strankyAnimaci = ADRESY.JAZYKY_ADRES.filter((j) =>
  Object.hasOwn(JAZYKY_ANIMACI, j)
).flatMap((j) =>
  ADRESY.SCENY.filter((s) => SCHVALENE.includes(s.klic)).map((s) =>
    ADRESY.adresaSceny(s.klic, j)
  )
)
const adresy = [...stranky.map((s) => s.adresa), ...strankyAnimaci]

const novy = await prettier.format(
  `// Vygeneroval scripts/sitemap.mjs (spouští ho yarn dev i yarn build) – ručně neupravovat.
// Všechny stránky z pages/ kromě technických a noindex a schválené animace Vlčkova řádu; bere je /sitemap.xml.
export const SITEMAP_STRANKY: string[] = ${JSON.stringify(adresy)}
`,
  { ...(await prettier.resolveConfig(VYSTUP)), filepath: VYSTUP }
)
const zmena = !fs.existsSync(VYSTUP) || fs.readFileSync(VYSTUP, 'utf8') !== novy
if (zmena) fs.writeFileSync(VYSTUP, novy)
console.log(
  `sitemap: ${stranky.length} stránek + ${strankyAnimaci.length} animací; ${path.relative(KOREN, VYSTUP)} ${zmena ? 'přepsán' : 'beze změny'}`
)
