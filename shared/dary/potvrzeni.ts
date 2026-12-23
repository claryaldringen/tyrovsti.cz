// Potvrzení o přijetí daru (PDF, česky) – jen pro server. Písmo Noto Sans (SIL Open Font License 1.1,
// shared/dary/fonts/OFL.txt) s plnou českou diakritikou. Soubory jsou NotoSans-Regular/Bold.ttf (unhinted,
// github.com/notofonts/notofonts.github.io) zmenšené na latinku nástrojem fontTools:
//   python3 -m fontTools.subset NotoSans-Regular.ttf --unicodes="U+0020-007E,U+00A0-024F,U+2010-2027,U+2030-203A,U+20AC"
//     --layout-features='' --name-IDs='*' --name-languages='*' --notdef-outline --output-file=…
// Do PDF jdou celé (asi 41 kB každý) – podmnožinu, kterou umí vyrobit pdf-lib s fontkitem, prohlížeče PDF vykreslí
// s chybějícími písmeny.
import fs from 'node:fs'
import path from 'node:path'
import fontkit from '@pdf-lib/fontkit'
import { PDFDocument, PDFFont, rgb } from 'pdf-lib'
import { SPOLEK, UCEL_DARU, UCET } from './spolek'
import type { MetadataDaru, PozadavekNaPlatbu } from './uctarna'

// Prohlášení obdarovaného – odkaz na zákon o daních z příjmů (odpočet daru fyzickou i právnickou osobou).
export const PROHLASENI =
  'Obdarovaný potvrzuje, že dar přijal bezúplatně a dárci za něj neposkytl žádné protiplnění. ' +
  'Obdarovaný je spolek, právnická osoba se sídlem na území České republiky, a dar použije na účel uvedený výše ' +
  've smyslu § 15 odst. 1 a § 20 odst. 8 zákona č. 586/1992 Sb., o daních z příjmů, ve znění pozdějších předpisů.'

const FONTY = path.join(process.cwd(), 'shared/dary/fonts')

export const cisloPotvrzeni = (vs: string) => `D-${vs}`

// „2027-01-15“ → „15. 1. 2027“
const datum = (iso: string) => {
  const [r, m, d] = iso.slice(0, 10).split('-').map(Number)
  return `${d}. ${m}. ${r}`
}

// dnešní datum v Praze ve tvaru ISO (server Vercelu běží v UTC)
const dnes = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Prague' }).format(
    new Date()
  )

// „1200.00“, „CZK“ → „1 200,00 Kč“ (obyčejná mezera mezi řády, aby šel text z PDF i hledat)
export const castkaTextem = (castka: string, mena?: string | null) => {
  const [cele, des = '00'] = Number(castka).toFixed(2).split('.')
  const skupiny = cele.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return `${skupiny},${des} ${!mena || mena === 'CZK' ? 'Kč' : mena}`
}

// Řádky o dárci: firma s IČO a sídlem, nebo jméno a adresa. Bez vyplněných údajů jméno plátce z banky.
const darce = (md: MetadataDaru, jmenoPlatce?: string | null): string[] => {
  const adresa = [
    md.street,
    [md.zip, md.city].filter(Boolean).join(' '),
    md.country,
  ].filter(Boolean)
  if (md.company)
    return [
      md.company,
      ...(md.ico ? [`IČO: ${md.ico}`] : []),
      ...(adresa.length ? [`Sídlo: ${adresa.join(', ')}`] : []),
    ]
  if (md.name) return [md.name, ...adresa]
  if (jmenoPlatce) return [jmenoPlatce]
  return ['neuvedeno']
}

export const vytvorPotvrzeni = async (
  pozadavek: PozadavekNaPlatbu
): Promise<Uint8Array> => {
  const md = pozadavek.metadata || {}
  const platce = pozadavek.payer || {}
  const vs = pozadavek.variableSymbol
  const prijato = platce.bookedOn || pozadavek.paidAt || dnes()
  const castka = castkaTextem(
    pozadavek.paidAmount ?? pozadavek.amount ?? '0',
    pozadavek.paidCurrency ?? platce.currency
  )
  const karta = platce.method === 'card'
  const forma = karta
    ? 'platba kartou'
    : `bezhotovostní převod na účet ${pozadavek.payment?.account || UCET.cislo}`

  const doc = await PDFDocument.create()
  doc.registerFontkit(fontkit)
  const [normalni, tucne] = await Promise.all(
    ['NotoSans-Regular.ttf', 'NotoSans-Bold.ttf'].map((f) =>
      doc.embedFont(fs.readFileSync(path.join(FONTY, f)))
    )
  )
  doc.setTitle(`Potvrzení o přijetí daru ${cisloPotvrzeni(vs)}`)
  doc.setAuthor(SPOLEK.nazev)
  doc.setCreator('tyrovsti.cz')
  doc.setLanguage('cs-CZ')

  const strana = doc.addPage([595.28, 841.89]) // A4
  const okraj = 62
  const sirka = strana.getWidth() - 2 * okraj
  const barva = rgb(0.1, 0.1, 0.1)
  const seda = rgb(0.4, 0.4, 0.4)
  let y = strana.getHeight() - 72

  const zalom = (text: string, font: PDFFont, velikost: number, max: number) =>
    text.split(' ').reduce<string[]>((radky, slovo) => {
      const posledni = radky[radky.length - 1]
      const zkus = posledni ? `${posledni} ${slovo}` : slovo
      if (
        posledni !== undefined &&
        font.widthOfTextAtSize(zkus, velikost) > max
      )
        radky.push(slovo)
      else radky[Math.max(radky.length - 1, 0)] = zkus
      return radky
    }, [])

  const pis = (
    text: string,
    {
      font = normalni,
      velikost = 11,
      x = okraj,
      max = sirka,
      mezera = 5,
      color = barva,
    } = {}
  ) => {
    // NFC: rozložená diakritika (e + háček) by se v písmu bez kombinujících znaků nevykreslila
    for (const radek of zalom(text.normalize('NFC'), font, velikost, max)) {
      strana.drawText(radek, { x, y, size: velikost, font, color })
      y -= velikost + mezera
    }
  }

  const sekce = (nadpis: string) => {
    y -= 14
    pis(nadpis.toUpperCase(), { font: tucne, velikost: 9, color: seda })
    y -= 2
  }

  // dvojice „popisek: hodnota“ s hodnotou odsazenou do sloupce
  const SLOUPEC = 130
  const polozka = (popisek: string, hodnota: string) => {
    strana.drawText(popisek, {
      x: okraj,
      y,
      size: 11,
      font: normalni,
      color: seda,
    })
    pis(hodnota, { x: okraj + SLOUPEC, max: sirka - SLOUPEC })
  }

  pis('Potvrzení o přijetí daru', { font: tucne, velikost: 20, mezera: 10 })
  pis(`Číslo potvrzení: ${cisloPotvrzeni(vs)}`, { color: seda })
  y -= 10

  sekce('Obdarovaný')
  pis(SPOLEK.nazev, { font: tucne })
  pis(`IČO: ${SPOLEK.ico}`)
  pis(`Sídlo: ${SPOLEK.sidlo}`)

  sekce('Dárce')
  darce(md, platce.name).forEach((radek, i) =>
    pis(radek, i === 0 ? { font: tucne } : {})
  )

  sekce('Dar')
  polozka('Datum přijetí', datum(prijato))
  polozka('Částka', castka)
  polozka('Forma', forma)
  if (!karta) polozka('Variabilní symbol', vs)
  polozka('Účel', UCEL_DARU)

  sekce('Prohlášení')
  pis(PROHLASENI, { mezera: 6 })

  y -= 24
  pis(`${SPOLEK.mistoVystaveni} dne ${datum(dnes())}`)
  y -= 30
  pis(SPOLEK.nazev, { font: tucne })

  return doc.save()
}
