// Stránky webu pro /sitemap.xml (pages/sitemap.xml.tsx) – vyrábí shared/sitemapStranky.ts ze souborů v pages/,
// takže nová stránka se do sitemapy dostane sama. Vynechá technické stránky (_app, _document, 404, 500,
// sitemap.xml, api/) a stránky s <meta name="robots" content="noindex…"> (rozcestník prezentace).
// Pořadí: čeština, angličtina, němčina, italština (podle `lang` v getStaticProps), v jazyce abecedně.
// Za nimi stránky animací (statické stránky sbírek scén – Vlčkův řád, Žižkovo tažení do Uher – na hezkých adresách
// z adresy.js sbírky): jen schválené scény (schvalene.json sbírky) v jazycích registrovaných v texty.js. Rozpracované
// ne – mají noindex a návštěvníka přesměrují (Vlčkův řád na šikování jezdců, jiná sbírka na svůj článek).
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

// sbírky scén (Vlčkův řád, Žižkovo tažení do Uher – public/animace/vlckuv-rad/sbirky.js): schválené scény každé
// sbírky (schvalene.json v jejím adresáři) v jazycích přehrávače
const animace = (soubor) =>
  import(
    pathToFileURL(path.join(KOREN, 'public/animace/vlckuv-rad', soubor)).href
  )
const { SBIRKY } = await animace('sbirky.js')
const { JAZYKY: JAZYKY_ANIMACI } = await animace('texty.js')
const strankyAnimaci = SBIRKY.flatMap((A) => {
  const schvalene = JSON.parse(
    fs.readFileSync(
      path.join(KOREN, 'public', A.SBIRKA.adresar, 'schvalene.json'),
      'utf8'
    )
  )
  return A.JAZYKY_ADRES.filter((j) => Object.hasOwn(JAZYKY_ANIMACI, j)).flatMap(
    (j) =>
      A.SCENY.filter((s) => schvalene.includes(s.klic)).map((s) =>
        A.adresaSceny(s.klic, j)
      )
  )
})
const adresy = [...stranky.map((s) => s.adresa), ...strankyAnimaci]

const novy = await prettier.format(
  `// Vygeneroval scripts/sitemap.mjs (spouští ho yarn dev i yarn build) – ručně neupravovat.
// Všechny stránky z pages/ kromě technických a noindex a schválené animace; bere je /sitemap.xml.
export const SITEMAP_STRANKY: string[] = ${JSON.stringify(adresy)}
`,
  { ...(await prettier.resolveConfig(VYSTUP)), filepath: VYSTUP }
)
const zmena = !fs.existsSync(VYSTUP) || fs.readFileSync(VYSTUP, 'utf8') !== novy
if (zmena) fs.writeFileSync(VYSTUP, novy)
console.log(
  `sitemap: ${stranky.length} stránek + ${strankyAnimaci.length} animací; ${path.relative(KOREN, VYSTUP)} ${zmena ? 'přepsán' : 'beze změny'}`
)
