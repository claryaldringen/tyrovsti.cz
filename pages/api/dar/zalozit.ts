// Formulář „Chci potvrzení o daru“: ověří údaje dárce, založí v Účtárně požadavek na dar a vrátí prohlížeči
// variabilní symbol a řetězce QR kódů (CZ SPAYD z Účtárny, SK PAY by square a EUR EPC s VS). Klíč k Účtárně
// zůstává na serveru. Ochrana proti robotům bez placených služeb: honeypot, kontrola údajů, stejný původ,
// malé tělo a limit požadavků na IP adresu.
import { randomUUID } from 'node:crypto'
import type { NextApiRequest, NextApiResponse } from 'next'
import { daryZapnute } from '../../../shared/dary/prepinac'
import { epcSVs, payBySquare, prepocetNaEur } from '../../../shared/dary/qr'
import { SPOLEK } from '../../../shared/dary/spolek'
import { nastaveniUctarny, zalozPozadavek } from '../../../shared/dary/uctarna'
import { overDar, ZalozenyDar } from '../../../shared/dary/validace'

export const config = {
  api: { bodyParser: { sizeLimit: '8kb' } },
}

// nejvýš 10 požadavků z jedné IP za 10 minut (v paměti instance funkce – hrubá brzda proti robotům)
const OKNO_MS = 10 * 60 * 1000
const MAX_V_OKNE = 10
const pokusy = new Map<string, number[]>()

const prilisCasto = (ip: string) => {
  const ted = Date.now()
  if (pokusy.size > 5000) pokusy.clear()
  const nedavne = (pokusy.get(ip) || []).filter((t) => ted - t < OKNO_MS)
  nedavne.push(ted)
  pokusy.set(ip, nedavne)
  return nedavne.length > MAX_V_OKNE
}

const ipAdresa = (req: NextApiRequest) => {
  const preposlano = req.headers['x-forwarded-for']
  const prvni = (Array.isArray(preposlano) ? preposlano[0] : preposlano)
    ?.split(',')[0]
    ?.trim()
  return prvni || req.socket.remoteAddress || 'neznama'
}

// prohlížeč posílá u POST vždy Origin; z cizí stránky formulář odeslat nejde
const ciziPuvod = (req: NextApiRequest) => {
  const origin = req.headers.origin
  if (!origin) return false
  try {
    return new URL(origin).host !== req.headers.host
  } catch {
    return true
  }
}

export default async function zalozit(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (!daryZapnute()) return res.status(404).json({ error: 'nenalezeno' })
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'metoda' })
  }
  res.setHeader('Cache-Control', 'no-store')
  if (!nastaveniUctarny()) return res.status(503).json({ error: 'nedostupne' })
  if (ciziPuvod(req)) return res.status(403).json({ error: 'puvod' })
  if (prilisCasto(ipAdresa(req)))
    return res.status(429).json({ error: 'limit' })

  const telo = req.body && typeof req.body === 'object' ? req.body : {}
  // honeypot: skryté pole „web“ člověk nevidí, robot ho vyplní
  if (typeof telo.web === 'string' ? telo.web.trim() !== '' : telo.web != null)
    return res.status(400).json({ error: 'validace', pole: [] })

  const overeni = overDar(telo)
  if (overeni.ok === false)
    return res.status(400).json({ error: 'validace', pole: overeni.pole })
  const { amount, ...metadata } = overeni.udaje

  try {
    const pozadavek = await zalozPozadavek({
      kind: 'donation',
      reference: `dar-${randomUUID()}`,
      ...(amount ? { amount } : {}),
      description: `Dar ${SPOLEK.nazev}`,
      metadata,
    })
    const { variableSymbol: vs, payment } = pozadavek
    const castkaEur = await prepocetNaEur(pozadavek.amount)
    const odpoved: ZalozenyDar = {
      variableSymbol: vs,
      account: payment.account,
      iban: payment.iban,
      bic: payment.bic,
      amount: pozadavek.amount,
      amountEur: castkaEur,
      qr: {
        cz: payment.spayd,
        sk: payBySquare({
          vs,
          castkaEur,
          iban: payment.iban,
          bic: payment.bic,
        }),
        eur: epcSVs({ vs, castkaEur, iban: payment.iban, bic: payment.bic }),
      },
    }
    return res.status(200).json(odpoved)
  } catch (e) {
    console.error('dar/zalozit: Účtárna', (e as Error).message)
    return res.status(502).json({ error: 'uctarna' })
  }
}
