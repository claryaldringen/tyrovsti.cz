// Samostatné stránky článků ze složených stránek a ikonky-odkazy na ně u nadpisů článků.
//
// Složená stránka je stránka v pages/ s komponentou <Obsah /> (mužský oděv, řády, Týřovští, přehled vojenských
// akcí …). Její články jsou komponenty z components/Articles vykreslené pod <Obsah />, v přehledu vojenských akcí
// položky `Component:` seznamu článků. Úvod nad obsahem článkem není. Kotva článku je první
// `<div className="anchor" id="…" />`, za kterou je nadpis h2–h4 – stejné kotvy vypisuje Obsah.
// Samostatná stránka článku je stránka bez <Obsah />, která jako první článek vykresluje tutéž komponentu
// (výjimky v JINA_STRANKA).
//
// Skript z toho sestaví shared/samostatneStranky.ts (jazyk → id kotvy → adresa samostatné stránky). Podle té mapy
// komponenta OdkazNaClanek v nadpisu článku vykreslí ikonku-odkaz; na samostatné stránce samotné ne.
//
// Chyba je, když
// - článek složené stránky nemá samostatnou stránku nebo jich má víc,
// - jedno id kotvy vede v jednom jazyce na dvě různé stránky,
// - nadpis článku nemá <OdkazNaClanek id="<id kotvy>" />,
// - OdkazNaClanek v components/Articles má id, které v mapě jeho jazyka není.
//
// node scripts/samostatne-stranky.mjs            přepíše mapu, chyby jen vypíše (yarn dev)
// node scripts/samostatne-stranky.mjs --prisne   přepíše mapu, při chybě skončí s kódem 1 (yarn build)
// node scripts/samostatne-stranky.mjs --doplnit  navíc vloží chybějící <OdkazNaClanek /> do nadpisů článků
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as prettier from 'prettier'

const KOREN = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const STRANKY = path.join(KOREN, 'pages')
const CLANKY = path.join(KOREN, 'components/Articles')
const KOMPONENTA = path.join(KOREN, 'components/OdkazNaClanek')
const MAPA = path.join(KOREN, 'shared/samostatneStranky.ts')

const JAZYKY = ['cs', 'en', 'de', 'it']
const JAZYK_KONSTANTY = {
  LANG_CS: 'cs',
  LANG_EN: 'en',
  LANG_DE: 'de',
  LANG_IT: 'it',
}
const JAZYK_SLOZKY = { cz: 'cs', en: 'en', de: 'de', it: 'it' }

// Články, jejichž samostatná stránka vykresluje jinou komponentu.
const JINA_STRANKA = {
  // italská složená stránka má jiný překlad Zbroje (IntroduzioneArmi) než samostatná stránka (Armatura)
  'components/Articles/it/armi/IntroduzioneArmi.tsx':
    '/armi-e-armature/armatura',
}

const argumenty = new Set(process.argv.slice(2))
const PRISNE = argumenty.has('--prisne')
const DOPLNIT = argumenty.has('--doplnit')

const rel = (soubor) => path.relative(KOREN, soubor)
const cti = (soubor) => fs.readFileSync(soubor, 'utf8')
const soubory = (adresar) =>
  fs
    .readdirSync(adresar, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory()
        ? soubory(path.join(adresar, e.name))
        : [path.join(adresar, e.name)]
    )
    .sort()

// kotva článku, případně další kotvy (staré adresy) a za nimi nadpis h2–h4
const KOTVA_S_NADPISEM =
  /<div\s+className="anchor"\s+id="([^"]+)"\s*\/>(?:\s*<div\s+className="anchor"\s+id="[^"]+"\s*\/>)*\s*<(h[2-4])\b[^>]*>/g
const kotvyClanku = (zdroj) =>
  [...zdroj.matchAll(KOTVA_S_NADPISEM)].map((m) => ({
    id: m[1],
    tag: m[2],
    zacatekNadpisu: m.index + m[0].length,
  }))

const IKONKA = /<OdkazNaClanek\s+id="([^"]+)"\s*\/>/g

// stránka: adresa, jazyk, články pod <Obsah /> (složená stránka), nebo první článek (ostatní stránky)
const nactiStranku = (soubor) => {
  const zdroj = cti(soubor)
  const jazyk = JAZYK_KONSTANTY[zdroj.match(/\blang:\s*(LANG_\w+)/)?.[1]]
  const adresa =
    '/' +
    path
      .relative(STRANKY, soubor)
      .replace(/\.tsx$/, '')
      .replace(/(^|\/)index$/, '')
  const importy = new Map()
  for (const m of zdroj.matchAll(
    /import\s*\{([^}]+)\}\s*from\s*'([^']*components\/Articles\/[^']+)'/g
  )) {
    const cil = path.resolve(path.dirname(soubor), m[2])
    const komponenta = [`${cil}.tsx`, path.join(cil, 'index.tsx')].find((f) =>
      fs.existsSync(f)
    )
    if (!komponenta) continue
    for (const jmeno of m[1].split(',').map((s) => s.trim()))
      if (jmeno) importy.set(jmeno, komponenta)
  }
  const vyskyty = [
    ...zdroj.matchAll(/<([A-Z]\w*)[\s/>]|Component:\s*([A-Z]\w*)/g),
  ]
    .map((m) => ({ jmeno: m[1] ?? m[2], pozice: m.index, vSeznamu: !!m[2] }))
    .filter((v) => importy.has(v.jmeno))
  const obsah = zdroj.search(/<Obsah\s*\/>/)
  const slozena = obsah >= 0
  const clanky = slozena
    ? [
        ...new Set(
          vyskyty
            .filter((v) => v.vSeznamu || v.pozice > obsah)
            .map((v) => importy.get(v.jmeno))
        ),
      ]
    : []
  const prvniClanek = slozena
    ? undefined
    : importy.get(vyskyty.find((v) => !v.vSeznamu)?.jmeno)
  return { soubor, adresa, jazyk, slozena, clanky, prvniClanek }
}

const stranky = soubory(STRANKY)
  .filter((f) => f.endsWith('.tsx') && !path.basename(f).startsWith('_'))
  .map(nactiStranku)
  .filter((s) => s.jazyk)
const adresy = new Set(stranky.map((s) => s.adresa))

const chyby = []
const mapa = Object.fromEntries(JAZYKY.map((j) => [j, {}]))
// komponenta článku → id kotvy, kterou má mít ikonka v nadpisu
const clankySlozenych = new Map()
let pocetClanku = 0

for (const slozena of stranky.filter((s) => s.slozena)) {
  for (const clanek of slozena.clanky) {
    pocetClanku++
    const [kotva, ...dalsi] = kotvyClanku(cti(clanek))
    if (!kotva) {
      chyby.push(
        `${slozena.adresa}: článek ${rel(clanek)} nemá kotvu s nadpisem h2–h4`
      )
      continue
    }
    if (dalsi.length)
      chyby.push(
        `${rel(clanek)}: víc kotev s nadpisem h2–h4 (${dalsi.map((k) => `#${k.id}`).join(', ')}) – Obsah je vypíše jako další články`
      )
    let cil = JINA_STRANKA[rel(clanek)]
    if (cil) {
      if (!adresy.has(cil))
        chyby.push(`JINA_STRANKA: ${rel(clanek)} → ${cil}, stránka neexistuje`)
    } else {
      const kandidati = stranky
        .filter(
          (s) =>
            !s.slozena && s.jazyk === slozena.jazyk && s.prvniClanek === clanek
        )
        .map((s) => s.adresa)
      if (kandidati.length === 1) cil = kandidati[0]
      else
        chyby.push(
          kandidati.length
            ? `${slozena.adresa}#${kotva.id}: víc samostatných stránek (${kandidati.join(', ')})`
            : `${slozena.adresa}#${kotva.id}: článek ${rel(clanek)} nemá samostatnou stránku`
        )
    }
    if (!cil) continue
    const dosavadni = mapa[slozena.jazyk][kotva.id]
    if (dosavadni && dosavadni !== cil)
      chyby.push(
        `#${kotva.id} (${slozena.jazyk}) vede na ${dosavadni} i na ${cil}`
      )
    mapa[slozena.jazyk][kotva.id] = cil
    clankySlozenych.set(clanek, kotva.id)
  }
}

// ikonka v nadpisu každého článku (s --doplnit ji vloží před konec nadpisu, s importem)
const doplneno = []
for (const [clanek, id] of clankySlozenych) {
  let zdroj = cti(clanek)
  const kotva = kotvyClanku(zdroj)[0]
  const konecNadpisu = zdroj.indexOf(`</${kotva.tag}>`, kotva.zacatekNadpisu)
  const vNadpisu = [
    ...zdroj.slice(kotva.zacatekNadpisu, konecNadpisu).matchAll(IKONKA),
  ].map((m) => m[1])
  if (vNadpisu.includes(id)) continue
  if (vNadpisu.length || !DOPLNIT) {
    chyby.push(
      vNadpisu.length
        ? `${rel(clanek)}: ikonka v nadpisu má id="${vNadpisu[0]}", kotva článku je #${id}`
        : `${rel(clanek)}: v nadpisu chybí <OdkazNaClanek id="${id}" /> (doplní --doplnit)`
    )
    continue
  }
  zdroj = `${zdroj.slice(0, konecNadpisu)}<OdkazNaClanek id="${id}" />${zdroj.slice(konecNadpisu)}`
  if (!/import\s*\{\s*OdkazNaClanek\s*\}/.test(zdroj)) {
    const importy = [...zdroj.matchAll(/^import\s[^;]*?\sfrom\s+'[^']+'\n/gm)]
    const za = importy.length
      ? importy.at(-1).index + importy.at(-1)[0].length
      : 0
    let cesta = path.relative(path.dirname(clanek), KOMPONENTA)
    if (!cesta.startsWith('.')) cesta = `./${cesta}`
    zdroj = `${zdroj.slice(0, za)}import { OdkazNaClanek } from '${cesta}'\n${zdroj.slice(za)}`
  }
  const config = await prettier.resolveConfig(clanek)
  fs.writeFileSync(
    clanek,
    await prettier.format(zdroj, { ...config, filepath: clanek })
  )
  doplneno.push(rel(clanek))
}

// ikonky, které nevedou nikam (článek bez samostatné stránky nebo překlep v id)
for (const soubor of soubory(CLANKY).filter((f) => f.endsWith('.tsx'))) {
  const jazyk = JAZYK_SLOZKY[path.relative(CLANKY, soubor).split(path.sep)[0]]
  for (const m of cti(soubor).matchAll(IKONKA))
    if (!mapa[jazyk]?.[m[1]])
      chyby.push(
        `${rel(soubor)}: <OdkazNaClanek id="${m[1]}" /> nemá v mapě (${jazyk}) samostatnou stránku`
      )
}

const serazeno = Object.fromEntries(
  JAZYKY.map((j) => [
    j,
    Object.fromEntries(
      Object.entries(mapa[j]).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    ),
  ])
)
const novaMapa = await prettier.format(
  `// Vygeneroval scripts/samostatne-stranky.mjs (spouští ho yarn dev i yarn build) – ručně neupravovat.
// Jazyk → id kotvy článku na složené stránce → adresa samostatné stránky článku. Bere ji ikonka OdkazNaClanek.
import { Language } from '../types'

export const SAMOSTATNE_STRANKY: Record<Language, Record<string, string>> = ${JSON.stringify(serazeno)}
`,
  { ...(await prettier.resolveConfig(MAPA)), filepath: MAPA }
)
const zmena = !fs.existsSync(MAPA) || cti(MAPA) !== novaMapa
if (zmena) fs.writeFileSync(MAPA, novaMapa)

const pocetStranek = JAZYKY.reduce(
  (n, j) => n + new Set(Object.values(mapa[j])).size,
  0
)
console.log(
  `samostatne-stranky: ${pocetClanku} článků na ${stranky.filter((s) => s.slozena).length} složených stránkách, ${pocetStranek} samostatných stránek; ${rel(MAPA)} ${zmena ? 'přepsána' : 'beze změny'}`
)
for (const soubor of doplneno) console.log(`  ikonka doplněna: ${soubor}`)
for (const chyba of chyby) console.error(`  CHYBA ${chyba}`)
if (chyby.length && PRISNE) process.exit(1)
