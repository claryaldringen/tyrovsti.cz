// Formulář „Chci potvrzení o daru“ – kontrola údajů dárce. Stejná pravidla používá prohlížeč (aby ukázal chybu
// hned) i server (/api/dar/zalozit), který jediný rozhoduje.
import { Language } from '../../types'

export const JAZYKY: Language[] = ['cs', 'en', 'de', 'it']

// Nejdelší povolené hodnoty polí (znaky).
export const LIMITY = {
  email: 254,
  name: 100,
  street: 100,
  city: 60,
  zip: 12,
  country: 60,
  company: 120,
} as const

// Nejvyšší částka daru v Kč (vyšší dar ať dárce domluví s námi).
export const MAX_CASTKA = 1_000_000

export type PoleDaru = keyof typeof LIMITY | 'amount' | 'ico' | 'lang'

export type UdajeDarce = {
  email: string
  amount?: string // „500.00“
  name?: string
  street?: string
  city?: string
  zip?: string
  country?: string
  company?: string
  ico?: string
  lang: Language
}

// Odpověď /api/dar/zalozit – jen to, co potřebuje prohlížeč.
export type ZalozenyDar = {
  variableSymbol: string
  account: string
  iban: string
  bic: string
  amount: string | null // Kč, „500.00“
  amountEur: string | null // přepočet kurzem ČNB pro SK a EUR QR, „20.46“
  qr: { cz: string; sk: string; eur: string }
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
// řídicí znaky (kromě běžných mezer, které se stejně slijí do jedné)
// eslint-disable-next-line no-control-regex
const RIDICI = /[\u0000-\u001f\u007f]/

const text = (hodnota: unknown): string | null | undefined => {
  if (hodnota === undefined || hodnota === null) return undefined
  if (typeof hodnota !== 'string') return null
  const t = hodnota.replace(/\s+/g, ' ').trim()
  return t === '' ? undefined : t
}

// IČO: osm číslic (kratší doplní nulami zleva), poslední je kontrolní (vážený součet modulo 11).
export const normalizujIco = (hodnota: string): string | null => {
  const cislice = hodnota.replace(/\s/g, '')
  if (!/^\d{1,8}$/.test(cislice)) return null
  const ico = cislice.padStart(8, '0')
  const soucet = [...ico.slice(0, 7)].reduce(
    (s, c, i) => s + Number(c) * (8 - i),
    0
  )
  return (11 - (soucet % 11)) % 10 === Number(ico[7]) ? ico : null
}

// Částka v Kč: „500“, „500,50“, „1 200.5“ → „500.00“, „500.50“, „1200.50“.
export const normalizujCastku = (hodnota: string): string | null => {
  const t = hodnota.replace(/\s/g, '').replace(',', '.')
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(t)) return null
  const cislo = Number(t)
  if (!(cislo >= 1 && cislo <= MAX_CASTKA)) return null
  return cislo.toFixed(2)
}

export const overDar = (
  vstup: unknown
): { ok: true; udaje: UdajeDarce } | { ok: false; pole: PoleDaru[] } => {
  const v = (vstup && typeof vstup === 'object' ? vstup : {}) as Record<
    string,
    unknown
  >
  const chyby = new Set<PoleDaru>()
  const firma = v.firma === true

  const email = text(v.email)
  if (!email || email.length > LIMITY.email || !EMAIL.test(email))
    chyby.add('email')

  let amount: string | undefined
  const castka = text(v.amount)
  if (castka === null) chyby.add('amount')
  else if (castka !== undefined) {
    amount = normalizujCastku(castka) ?? undefined
    if (!amount) chyby.add('amount')
  }

  const lang = v.lang
  if (typeof lang !== 'string' || !JAZYKY.includes(lang as Language))
    chyby.add('lang')

  const udaje: UdajeDarce = {
    email: email || '',
    lang: lang as Language,
  }
  if (amount) udaje.amount = amount

  const pole: (keyof typeof LIMITY)[] = firma
    ? ['company', 'street', 'city', 'zip', 'country']
    : ['name', 'street', 'city', 'zip', 'country']
  for (const p of pole) {
    const hodnota = text(v[p])
    if (hodnota === undefined) continue
    if (hodnota === null || hodnota.length > LIMITY[p] || RIDICI.test(hodnota))
      chyby.add(p)
    else udaje[p] = hodnota
  }

  if (firma) {
    const ico = text(v.ico)
    if (ico === null) chyby.add('ico')
    else if (ico !== undefined) {
      const normalizovane = normalizujIco(ico)
      if (normalizovane) udaje.ico = normalizovane
      else chyby.add('ico')
    }
  }

  return chyby.size ? { ok: false, pole: [...chyby] } : { ok: true, udaje }
}
