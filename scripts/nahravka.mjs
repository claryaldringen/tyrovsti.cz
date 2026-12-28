// Záznamy spočítaných bitev pro stránky scén → public/animace/vlckuv-rad/nahravky/<klíč>.bin: Velké vojsko proti
// Švýcarům (tazeni) a její varianta, kde předvoj tlačí (tazenitlak)
// (gzip; formát v public/animace/vlckuv-rad/nahravka.js). Výpočet trvá minutu i víc, proto se výsledek drží
// v .next/cache/nahravky podle otisku zdrojů (Vercel cache mezi buildy zachová) a počítá se jen po změně scény;
// každou scénu počítá vlastní proces, takže běží zároveň.
// Když se výpočet nepovede, build pokračuje: stránka si bitvu spočítá sama.
//
// node scripts/nahravka.mjs – spouští ho yarn build; záznamy nejsou v gitu. S klíčem scény spočítá jen ji.
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath, pathToFileURL } from 'node:url'

const SKRIPT = fileURLToPath(import.meta.url)
const KOREN = path.join(path.dirname(SKRIPT), '..')
const SCENA = path.join(KOREN, 'public/animace/vlckuv-rad')
const MODELY = path.join(KOREN, 'public/animace/heerzug/modely')
const CACHE = path.join(KOREN, '.next/cache/nahravky')
const SCENY = { tazeni: 'TAZENI', tazenitlak: 'TAZENI_TLAK' }

const text = (f) => fs.readFileSync(f, 'utf8')
const json = (f) => JSON.parse(text(f))

async function nahraj(klic) {
  const vystup = path.join(SCENA, `nahravky/${klic}.bin`)
  try {
    const { ZDROJE, otiskTextu } = await import(
      pathToFileURL(path.join(SCENA, 'nahravka.js')).href
    )
    const otisk = await otiskTextu(ZDROJE.map((s) => text(path.join(SCENA, s))))
    const vCache = path.join(CACHE, `${klic}-${otisk.slice(0, 16)}.bin`)
    if (!fs.existsSync(vCache)) {
      const od = Date.now()
      const modul = await import(
        pathToFileURL(path.join(SCENA, 'tazeni.js')).href
      )
      const scena = modul[SCENY[klic]]
      const st = scena.postav({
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
      const b = zlib.gzipSync(scena.zabal(st, otisk), { level: 9 })
      fs.mkdirSync(CACHE, { recursive: true })
      // staré verze téže scény pryč (záznamy ostatních scén zůstanou)
      const stare = new RegExp(`^${klic}-[0-9a-f]{16}\\.bin$`)
      for (const f of fs.readdirSync(CACHE))
        if (stare.test(f)) fs.rmSync(path.join(CACHE, f))
      fs.writeFileSync(vCache, b)
      console.log(
        `nahravka ${klic}: spočítáno za ${Math.round((Date.now() - od) / 1000)} s`
      )
    }
    fs.mkdirSync(path.dirname(vystup), { recursive: true })
    fs.copyFileSync(vCache, vystup)
    console.log(
      `nahravka: ${path.relative(KOREN, vystup)} ${(fs.statSync(vystup).size / 1e6).toFixed(1)} MB`
    )
  } catch (e) {
    fs.rmSync(vystup, { force: true })
    console.warn(
      `nahravka ${klic}: záznam se nepovedl, stránka bitvu spočítá sama –`,
      e
    )
  }
}

const klic = process.argv[2]
if (klic) {
  if (!Object.hasOwn(SCENY, klic)) throw new Error(`neznámá scéna ${klic}`)
  await nahraj(klic)
} else {
  await Promise.all(
    Object.keys(SCENY).map(
      (k) =>
        new Promise((hotovo) => {
          const p = spawn(process.execPath, [SKRIPT, k], { stdio: 'inherit' })
          p.on('close', (kod) => {
            if (kod) console.warn(`nahravka ${k}: proces skončil s ${kod}`)
            hotovo()
          })
          p.on('error', (e) => {
            console.warn(`nahravka ${k}:`, e)
            hotovo()
          })
        })
    )
  )
}
