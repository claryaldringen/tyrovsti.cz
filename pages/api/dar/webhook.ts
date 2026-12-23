// Webhook Účtárny: „payment_request.paid“ → potvrzení o daru (PDF) e-mailem dárci, skrytá kopie do archivu.
// Podpis X-Uctarna-Signature (HMAC-SHA256 surového těla) se ověřuje v konstantním čase; pravdu má až stav načtený
// z Účtárny (GET), ne tělo webhooku. Účtárna doručení opakuje, dokud nedostane 2xx – proto chyba odeslání
// (nebo Účtárny) vrací 5xx a stav, který ještě není zaplacený, 409. Ostatní události jen potvrdí.
import { createHmac, timingSafeEqual } from 'node:crypto'
import type { IncomingMessage } from 'node:http'
import type { NextApiRequest, NextApiResponse } from 'next'
import { nastaveniPosty, posliPotvrzeni } from '../../../shared/dary/posta'
import { vytvorPotvrzeni } from '../../../shared/dary/potvrzeni'
import { daryZapnute } from '../../../shared/dary/prepinac'
import { nactiPozadavek, nastaveniUctarny } from '../../../shared/dary/uctarna'

export const config = {
  api: { bodyParser: false },
  maxDuration: 30,
}

const MAX_TELO = 64 * 1024
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const suroveTelo = (req: IncomingMessage) =>
  new Promise<Buffer | null>((resolve, reject) => {
    const casti: Buffer[] = []
    let delka = 0
    req.on('data', (c: Buffer) => {
      delka += c.length
      if (delka > MAX_TELO) {
        resolve(null)
        req.destroy()
      } else casti.push(c)
    })
    req.on('end', () => resolve(Buffer.concat(casti)))
    req.on('error', reject)
  })

const podpisSedi = (telo: Buffer, hlavicka: unknown, tajemstvi: string) => {
  if (typeof hlavicka !== 'string') return false
  const m = /^sha256=([0-9a-f]{64})$/i.exec(hlavicka.trim())
  if (!m) return false
  const ocekavany = createHmac('sha256', tajemstvi).update(telo).digest()
  return timingSafeEqual(ocekavany, Buffer.from(m[1], 'hex'))
}

export default async function webhook(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (!daryZapnute()) return res.status(404).json({ error: 'nenalezeno' })
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'metoda' })
  }
  const tajemstvi = process.env.UCTARNA_WEBHOOK_SECRET
  if (!tajemstvi || !nastaveniUctarny() || !nastaveniPosty())
    return res.status(503).json({ error: 'nedostupne' })

  const telo = await suroveTelo(req)
  if (!telo) return res.status(413).json({ error: 'velke' })
  if (!podpisSedi(telo, req.headers['x-uctarna-signature'], tajemstvi))
    return res.status(401).json({ error: 'podpis' })

  let udalost: { event?: unknown; paymentRequest?: { id?: unknown } }
  try {
    udalost = JSON.parse(telo.toString('utf8'))
  } catch {
    return res.status(400).json({ error: 'json' })
  }
  if (udalost?.event !== 'payment_request.paid')
    return res.status(200).json({ ok: true, ignorovano: true })
  const id = udalost.paymentRequest?.id
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/i.test(id))
    return res.status(400).json({ error: 'id' })

  let pozadavek
  try {
    pozadavek = await nactiPozadavek(id)
  } catch (e) {
    console.error('dar/webhook: Účtárna', (e as Error).message)
    return res.status(502).json({ error: 'uctarna' })
  }
  const vs = pozadavek.variableSymbol
  if (pozadavek.status === 'pending')
    return res.status(409).json({ error: 'nezaplaceno' })
  const zaplaceno =
    pozadavek.status === 'paid' &&
    !pozadavek.payer?.test &&
    (pozadavek.kind === undefined || pozadavek.kind === 'donation') &&
    !(Number(pozadavek.refundedAmount) > 0)
  const email = pozadavek.metadata?.email
  if (!zaplaceno || typeof email !== 'string' || !EMAIL.test(email))
    return res.status(200).json({ ok: true, ignorovano: true })

  try {
    const pdf = await vytvorPotvrzeni(pozadavek)
    await posliPotvrzeni({
      komu: email,
      jazyk: pozadavek.metadata?.lang,
      vs,
      pdf,
    })
  } catch (e) {
    console.error(`dar/webhook: potvrzení D-${vs}`, (e as Error).message)
    return res.status(500).json({ error: 'odeslani' })
  }
  return res.status(200).json({ ok: true })
}
