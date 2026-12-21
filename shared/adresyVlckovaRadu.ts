// Hezké adresy stránek scén pro TypeScript (odkazy z článků, middleware.ts). Tabulky a funkce jsou
// v public/animace/vlckuv-rad/adresy.js (Vlčkův řád) a sbirky.js (všechny sbírky – i Žižkovo tažení do Uher) – čistý
// JS, který bere i stránka scén, og-sceny.mjs a next.config.js; tady jsou k nim jen typy.
import * as ADRESY from '../public/animace/vlckuv-rad/adresy.js'
import * as SBIRKY from '../public/animace/vlckuv-rad/sbirky.js'

export type JazykAdres = 'cs' | 'en' | 'de' | 'it'

// výchozí stránka (šikování jezdců, výchozí šik)
export const VYCHOZI_SCENA: string = ADRESY.VYCHOZI_SCENA

// adresa stránky scény kterékoli sbírky v jazyce (/animace/vlckuv-rad/sikovani-jezdcu/300,
// /animace/zizkovo-tazeni-do-uher/prvni-den); klíče scén jsou jedinečné napříč sbírkami; neznámá scéna nebo jazyk = null
export const adresaSceny: (
  klic: string | number,
  jazyk: string
) => string | null = SBIRKY.adresaSceny

// jazyky, jejichž stránky scén existují (registrované v texty.js) – next.config.js je předá přes env při buildu
export const jazykyStranek = (): string[] =>
  (process.env.VLCKUV_RAD_JAZYKY || 'cs').split(',')
