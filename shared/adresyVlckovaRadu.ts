// Hezké adresy stránek Vlčkova řádu pro TypeScript (odkazy z článků, middleware.ts). Tabulka a funkce jsou
// v public/animace/vlckuv-rad/adresy.js – čistý JS, který bere i stránka scén, og-sceny.mjs a next.config.js;
// tady jsou k nim jen typy.
import * as ADRESY from '../public/animace/vlckuv-rad/adresy.js'

export type JazykAdres = 'cs' | 'en' | 'de' | 'it'

// výchozí stránka (šikování jezdců, výchozí šik)
export const VYCHOZI_SCENA: string = ADRESY.VYCHOZI_SCENA

// adresa stránky scény v jazyce (/animace/vlckuv-rad/sikovani-jezdcu/300); neznámá scéna nebo jazyk = null
export const adresaSceny: (
  klic: string | number,
  jazyk: string
) => string | null = ADRESY.adresaSceny

// jazyky, jejichž stránky scén existují (registrované v texty.js) – next.config.js je předá přes env při buildu
export const jazykyStranek = (): string[] =>
  (process.env.VLCKUV_RAD_JAZYKY || 'cs').split(',')
