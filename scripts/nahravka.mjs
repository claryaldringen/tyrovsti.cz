// Záznam spočítané bitvy Velké vojsko proti Švýcarům pro stránku scény → public/animace/vlckuv-rad/nahravky/tazeni.bin
// (gzip; formát v public/animace/vlckuv-rad/nahravka.js). Výpočet trvá minutu i víc, proto se výsledek drží
// v .next/cache/nahravky podle otisku zdrojů (Vercel cache mezi buildy zachová) a počítá se jen po změně scény.
// Když se výpočet nepovede, build pokračuje: stránka si bitvu spočítá sama.
//
// node scripts/nahravka.mjs – spouští ho yarn build; záznam není v gitu.
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath, pathToFileURL } from 'node:url'

const KOREN = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const SCENA = path.join(KOREN, 'public/animace/vlckuv-rad')
const MODELY = path.join(KOREN, 'public/animace/heerzug/modely')
const VYSTUP = path.join(SCENA, 'nahravky/tazeni.bin')
const CACHE = path.join(KOREN, '.next/cache/nahravky')

const text = (f) => fs.readFileSync(f, 'utf8')
const json = (f) => JSON.parse(text(f))

try {
  const { ZDROJE, otiskTextu } = await import(
    pathToFileURL(path.join(SCENA, 'nahravka.js')).href
  )
  const otisk = await otiskTextu(ZDROJE.map((s) => text(path.join(SCENA, s))))
  const vCache = path.join(CACHE, `tazeni-${otisk.slice(0, 16)}.bin`)
  if (!fs.existsSync(vCache)) {
    const od = Date.now()
    const { TAZENI } = await import(
      pathToFileURL(path.join(SCENA, 'tazeni.js')).href
    )
    const st = TAZENI.postav({
      rozvrh: json(path.join(SCENA, '../heerzug/rozvrh.json')),
      sablonyVozu: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) =>
        json(path.join(MODELY, `vuz_${i}.json`))
      ),
      jezdci: Object.fromEntries(
        fs
          .readdirSync(MODELY)
          .filter((f) => /^jezdec_.*\.json$/.test(f))
          .map((f) => [f.slice(0, -5), json(path.join(MODELY, f))])
      ),
    })
    const b = zlib.gzipSync(TAZENI.zabal(st, otisk), { level: 9 })
    fs.rmSync(CACHE, { recursive: true, force: true })
    fs.mkdirSync(CACHE, { recursive: true })
    fs.writeFileSync(vCache, b)
    console.log(
      `nahravka: spočítáno za ${Math.round((Date.now() - od) / 1000)} s`
    )
  }
  fs.mkdirSync(path.dirname(VYSTUP), { recursive: true })
  fs.copyFileSync(vCache, VYSTUP)
  console.log(
    `nahravka: ${path.relative(KOREN, VYSTUP)} ${(fs.statSync(VYSTUP).size / 1e6).toFixed(1)} MB`
  )
} catch (e) {
  fs.rmSync(VYSTUP, { force: true })
  console.warn('nahravka: záznam se nepovedl, stránka bitvu spočítá sama –', e)
}
