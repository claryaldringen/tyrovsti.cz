// Hezké adresy scén Žižkova tažení do Uher (Martin 2026-12-21) – stejný tvar a funkce jako tabulka Vlčkova řádu
// (../vlckuv-rad/adresy.js): klíč scény ↔ slug v každém jazyce. Adresa = základ jazyka / slug scény, např.
// /animace/zizkovo-tazeni-do-uher/prvni-den nebo /animations/zizkas-military-campaign-to-hungary/first-day. Základy
// jsou slugy článku. Všechny scény sbírky jsou na jedné stránce s výběrem dne (SBIRKA.nabidka), skupiny nemá.
// Bere ji ../vlckuv-rad/sbirky.js (přehrávač, og-sceny.mjs, sitemap.mjs, next.config.js, odkazy z článků). Čistý JS.
//
// Nová scéna: řádek do SCENY (klíč uhry<den>, slug „<pořadí>-den“ v každém jazyce), scéna do situace.js.

import { tabulkaAdres } from '../vlckuv-rad/adresy.js'

export const ZAKLADY = {
  cs: '/animace/zizkovo-tazeni-do-uher',
  en: '/animations/zizkas-military-campaign-to-hungary',
  de: '/animationen/zizkas-feldzug-nach-ungarn',
  it: '/animazioni/campagna-di-zizka-in-ungheria',
}
export const SKUPINY = {}

// pořadí = pořadí ve výběru dne
export const SCENY = [
  {
    klic: 'uhry1',
    cs: 'prvni-den',
    en: 'first-day',
    de: 'erster-tag',
    it: 'primo-giorno',
  },
  {
    klic: 'uhry3',
    cs: 'treti-den',
    en: 'third-day',
    de: 'dritter-tag',
    it: 'terzo-giorno',
  },
  {
    klic: 'uhry6',
    cs: 'sesty-den',
    en: 'sixth-day',
    de: 'sechster-tag',
    it: 'sesto-giorno',
  },
]
export const VYCHOZI_SCENA = SCENY[0].klic

// sbírka scén (../vlckuv-rad/sbirky.js): adresář v public, nadpis panelu (český text – překládá ho slovník sbírky),
// popis výběru scén (celá sbírka v jedné nabídce), článek v každém jazyce (návštěvník bez schválené scény jde na něj),
// výchozí scéna
export const SBIRKA = {
  id: 'zizka',
  adresar: '/animace/zizkovo-tazeni-do-uher',
  nadpis: '<b>Ž</b>ižkovo tažení do Uher',
  nabidka: 'Den tažení',
  clanek: {
    cs: '/ceske-vojenske-rady-a-spisy/zizkovo-tazeni-do-uher',
    en: '/czech-military-orders-and-writings/zizkas-military-campaign-to-hungary',
    de: '/boehmische-militaerordnungen/zizkas-feldzug-nach-ungarn',
    it: '/ordinanze-militari-ceche/campagna-di-zizka-in-ungheria',
  },
  vychozi: VYCHOZI_SCENA,
}

export const {
  JAZYKY_ADRES,
  scenaAdresy,
  adresaSceny,
  adresaSkupiny,
  scenaZAdresy,
} = tabulkaAdres({ ZAKLADY, SKUPINY, SCENY })
