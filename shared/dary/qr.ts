// QR kódy pro SK a EUR záložku daru s variabilním symbolem – jen pro server (knihovna bysquare se do prohlížeče
// nedostane). Částka v Kč se pro platby v eurech přepočte denním kurzem ČNB.
import { encode, PaymentOptions } from 'bysquare/pay'
import { epcQr, SPOLEK, zpravaSVs } from './spolek'

const KURZY_CNB =
  'https://www.cnb.cz/cs/financni-trhy/devizovy-trh/kurzy-devizoveho-trhu/kurzy-devizoveho-trhu/denni_kurz.txt'
const PLATNOST_KURZU_MS = 60 * 60 * 1000

let kurz: { hodnota: number; nacteno: number } | null = null

// Kurz EUR (Kč za 1 €) z denního kurzovního lístku ČNB; hodinu ho drží v paměti. Bez kurzu vrátí null a QR kódy
// v eurech jsou bez částky (dárce ji zadá sám).
const kurzEur = async (): Promise<number | null> => {
  if (kurz && Date.now() - kurz.nacteno < PLATNOST_KURZU_MS) return kurz.hodnota
  try {
    const odpoved = await fetch(KURZY_CNB, {
      signal: AbortSignal.timeout(3000),
    })
    if (!odpoved.ok) return kurz?.hodnota ?? null
    const radek = (await odpoved.text())
      .split('\n')
      .find((r) => r.split('|')[3] === 'EUR')
    const [, , mnozstvi, , hodnota] = radek?.split('|') ?? []
    const zaJedno = Number(hodnota?.replace(',', '.')) / Number(mnozstvi)
    if (!(zaJedno > 1 && zaJedno < 1000)) return kurz?.hodnota ?? null
    kurz = { hodnota: zaJedno, nacteno: Date.now() }
    return zaJedno
  } catch {
    return kurz?.hodnota ?? null
  }
}

export const prepocetNaEur = async (
  castkaKc: string | null
): Promise<string | null> => {
  if (!castkaKc) return null
  const k = await kurzEur()
  if (!k) return null
  const eur = Math.round((Number(castkaKc) / k) * 100) / 100
  return eur >= 0.01 ? eur.toFixed(2) : null
}

// PAY by square 1.2 pro slovenské banky: VS v poli pro variabilní symbol (slovenská banka ho pošle v referenci
// /VS…/SS…/KS…) a pro jistotu i v textu pro příjemce ve tvaru /VS/nnn, který Fio u platby ze zahraničí pozná.
export const payBySquare = ({
  vs,
  castkaEur,
  iban,
  bic,
}: {
  vs: string
  castkaEur: string | null
  iban: string
  bic: string
}) =>
  encode({
    payments: [
      {
        type: PaymentOptions.PaymentOrder,
        currencyCode: 'EUR',
        ...(castkaEur ? { amount: Number(castkaEur) } : {}),
        variableSymbol: vs,
        paymentNote: zpravaSVs(vs),
        beneficiary: { name: SPOLEK.nazev },
        bankAccounts: [{ iban, bic }],
      },
    ],
  })

export const epcSVs = ({
  vs,
  castkaEur,
  iban,
  bic,
}: {
  vs: string
  castkaEur: string | null
  iban: string
  bic: string
}) => epcQr({ vs, castkaEur: castkaEur ?? undefined, iban, bic })
