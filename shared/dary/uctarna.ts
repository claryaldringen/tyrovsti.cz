// Klient API Účtárny (https://uctarna.martinzadrazil.com) – jen pro server. Klíč UCTARNA_API_KEY nikdy neopouští
// server a nepíše se do logů.

export type Platce = {
  method?: 'bank' | 'card' | string
  account?: string | null
  name?: string | null
  transactionId?: string
  bookedOn?: string | null // „2027-01-15“
  currency?: string | null
  test?: boolean
}

export type MetadataDaru = {
  email?: string
  name?: string
  street?: string
  city?: string
  zip?: string
  country?: string
  company?: string
  ico?: string
  lang?: string
}

export type PozadavekNaPlatbu = {
  id: string
  reference: string
  kind?: string
  status: string // pending | paid | cancelled | expired
  amount: string | null
  currency: string
  variableSymbol: string
  paidAt?: string | null
  paidAmount?: string | null
  paidCurrency?: string | null
  refundedAmount?: string | null
  payer?: Platce | null
  metadata?: MetadataDaru
  payment: {
    account: string
    iban: string
    bic: string
    spayd: string
    qrUrl?: string
    pageUrl?: string
    cardUrl?: string | null
  }
}

export class ChybaUctarny extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

export const nastaveniUctarny = () => {
  const url = process.env.UCTARNA_URL
  const klic = process.env.UCTARNA_API_KEY
  return url && klic ? { url: url.replace(/\/+$/, ''), klic } : null
}

const zavolej = async (
  cesta: string,
  init: { method: 'GET' | 'POST'; body?: unknown }
): Promise<{ status: number; data: unknown }> => {
  const nastaveni = nastaveniUctarny()
  if (!nastaveni) throw new ChybaUctarny(0, 'Účtárna není nastavená')
  const odpoved = await fetch(`${nastaveni.url}${cesta}`, {
    method: init.method,
    headers: {
      Authorization: `Bearer ${nastaveni.klic}`,
      Accept: 'application/json',
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
    redirect: 'error',
    signal: AbortSignal.timeout(10_000),
  })
  const data = await odpoved.json().catch(() => null)
  return { status: odpoved.status, data }
}

const jePozadavek = (data: unknown): data is PozadavekNaPlatbu => {
  const d = data as PozadavekNaPlatbu
  return (
    !!d &&
    typeof d.id === 'string' &&
    typeof d.status === 'string' &&
    typeof d.variableSymbol === 'string' &&
    /^\d{1,10}$/.test(d.variableSymbol) &&
    !!d.payment &&
    typeof d.payment.spayd === 'string' &&
    typeof d.payment.iban === 'string'
  )
}

export const zalozPozadavek = async (telo: {
  kind: 'donation'
  reference: string
  amount?: string
  description: string
  metadata: MetadataDaru
}): Promise<PozadavekNaPlatbu> => {
  const { status, data } = await zavolej('/api/v1/payment-requests', {
    method: 'POST',
    body: telo,
  })
  if ((status !== 201 && status !== 200) || !jePozadavek(data))
    throw new ChybaUctarny(status, `Založení požadavku: HTTP ${status}`)
  return data
}

export const nactiPozadavek = async (
  id: string
): Promise<PozadavekNaPlatbu> => {
  const { status, data } = await zavolej(
    `/api/v1/payment-requests/${encodeURIComponent(id)}`,
    { method: 'GET' }
  )
  if (status !== 200 || !jePozadavek(data))
    throw new ChybaUctarny(status, `Stav požadavku: HTTP ${status}`)
  return data
}
