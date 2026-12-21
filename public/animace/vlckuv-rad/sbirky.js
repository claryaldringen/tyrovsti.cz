// Sbírky scén, které hraje přehrávač v tomto adresáři (index.html) – Vlčkův řád a Žižkovo tažení do Uher (Martin
// 2026-12-21). Sbírka je adresář v public/animace s tabulkou adres (adresy.js: SBIRKA, ZAKLADY, SKUPINY, SCENY a funkce
// z tabulkaAdres), registrem scén (situace.js – u Vlčkova řádu i šiky z rad.js), schválenými scénami (schvalene.json),
// náhledy (nahledy/) a stránkami scén s og tagy (sceny/ ze scripts/og-sceny.mjs). Přehrávač a společné moduly scén
// (krajina, vozy, dým, zvuky…) jsou jen tady ve vlckuv-rad; stránky všech sbírek mají <base href="/animace/vlckuv-rad/">.
// Klíče scén jsou jedinečné napříč sbírkami (hlídá og-sceny.mjs), takže ?scena=<klíč> na místním serveru i odkazy
// z článků (components/Animace/UkazkaSceny.tsx) najdou sbírku samy.
// Bere ho index.html, scripts/og-sceny.mjs, scripts/sitemap.mjs, next.config.js a shared/adresyVlckovaRadu.ts. Čistý JS.
//
// Nová sbírka: adresář s adresy.js a situace.js podle ../zizkovo-tazeni-do-uher/, přidat sem do SBIRKY a její
// situace.js do REGISTRY v index.html.

import * as VLCEK from './adresy.js'
import * as ZIZKA from '../zizkovo-tazeni-do-uher/adresy.js'

export const SBIRKY = [VLCEK, ZIZKA]

// sbírka podle id (SBIRKA.id); neznámé = null
export const sbirkaId = (id) => SBIRKY.find((s) => s.SBIRKA.id === id) || null
// sbírka scény podle klíče (i dřívějšího – aliasu); neznámý nebo žádný klíč = null
export const sbirkaSceny = (klic) =>
  klic === null || klic === undefined || klic === ''
    ? null
    : SBIRKY.find((s) => s.scenaAdresy(klic)) || null
// hezká adresa → { sbirka, jazyk, klic }; jiná adresa = null
export function sbirkaZAdresy(cesta) {
  for (const s of SBIRKY) {
    const h = s.scenaZAdresy(cesta)
    if (h) return { sbirka: s, ...h }
  }
  return null
}
// adresa stránky scény kterékoli sbírky v jazyce; neznámá scéna nebo jazyk = null
export const adresaSceny = (klic, jazyk) =>
  sbirkaSceny(klic)?.adresaSceny(klic, jazyk) ?? null
