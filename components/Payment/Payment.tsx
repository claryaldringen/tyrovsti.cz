import React, { useEffect, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Button, ButtonGroup, Col, Row } from 'reactstrap'
import { useLanguage } from '../Language'
import { epcQr, SPOLEK, UCET } from '../../shared/dary/spolek'
import { daryZapnute } from '../../shared/dary/prepinac'
import { ZalozenyDar } from '../../shared/dary/validace'
import { Language } from '../../types'
import { DarForm } from './DarForm'
import { TEXTS } from './texts'
import styles from './Payment.module.scss'

type PaymentMethod = 'cz' | 'sk' | 'eur'

const METHODS: PaymentMethod[] = ['cz', 'sk', 'eur']

const QR_CODES: Record<
  PaymentMethod,
  { value: string; level: 'L' | 'M' | 'Q' | 'H' }
> = {
  // QR Platba (SPD) – české banky, Kč
  cz: { value: `SPD*1.0*ACC:${UCET.iban}+${UCET.bic}`, level: 'H' },
  // PAY by square 1.2.0 – slovenské banky, EUR. Řetězec je LZMA + base32hex,
  // vygenerovaný knihovnou `bysquare` (v4.2) z modelu:
  // { payments: [{ type: PaymentOptions.PaymentOrder, currencyCode: 'EUR',
  //   beneficiary: { name: 'Týřovští z.s.' },
  //   bankAccounts: [{ iban: UCET.iban, bic: UCET.bic }] }] }
  // (jméno knihovna zbaví diakritiky). Při změně účtu nebo příjemce je potřeba
  // ho přegenerovat (encode z 'bysquare/pay').
  sk: {
    value:
      '0804S000E47P5GA09319N277MBD15FB1F4KPAIN7GJJ619PFTNAKQD2P28E60OQE0I9U6H1ES8AU1GPT380I7V205JTI6ACOKU9F73PNDIUQV66JEKTJ0DPVVU4JH000',
    level: 'M', // s H by byl kód na 128 px příliš hustý
  },
  // EPC QR (SEPA Credit Transfer, „GiroCode“) – banky v eurozóně, EUR.
  // Specifikace EPC069-12 předepisuje úroveň korekce M; jméno bez diakritiky
  // kvůli znakové sadě SEPA.
  eur: { value: epcQr({}), level: 'M' },
}

const LOCALES: Record<Language, string> = {
  cs: 'cs-CZ',
  en: 'en-GB',
  de: 'de-DE',
  it: 'it-IT',
}

const money = (lang: Language, amount: string, currency: 'CZK' | 'EUR') =>
  new Intl.NumberFormat(LOCALES[lang], { style: 'currency', currency }).format(
    Number(amount)
  )

// Výchozí záložka podle jazyků prohlížeče: čeština → CZ, slovenština → SK,
// cokoli jiného → EUR (SEPA). Prochází celý seznam navigator.languages, aby
// se chytil i Čech s anglickým prohlížečem, který má češtinu jako druhou.
const detectMethod = (): PaymentMethod => {
  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language]
  for (const language of languages) {
    const [code, region] = (language || '').toLowerCase().split('-')
    if (code === 'cs' || region === 'cz') return 'cz'
    if (code === 'sk' || region === 'sk') return 'sk'
  }
  return 'eur'
}

export const Payment = () => {
  const { lang } = useLanguage()
  const texts = TEXTS[lang] || TEXTS.en

  // Statické stránky se renderují bez prohlížeče, takže první render vychází
  // z jazyka stránky a skutečný výchozí stav se doplní až po hydrataci.
  const [method, setMethod] = useState<PaymentMethod>(
    lang === 'cs' ? 'cz' : 'eur'
  )
  // formulář „Chci potvrzení o daru“ (jen s NEXT_PUBLIC_DARY=1) a dar založený v Účtárně
  const [formOpen, setFormOpen] = useState(false)
  const [donation, setDonation] = useState<{
    dar: ZalozenyDar
    email: string
  } | null>(null)

  useEffect(() => {
    setMethod(detectMethod())
  }, [])

  const dar = donation?.dar
  const qr = dar
    ? { value: dar.qr[method], level: 'M' as const }
    : QR_CODES[method]
  const qrSize = dar ? 160 : 128
  const caption = texts.captions[method]
  const eurAmount =
    dar?.amountEur && method !== 'cz' ? money(lang, dar.amountEur, 'EUR') : null

  return (
    <Row className={styles.main}>
      <Col md={8}>
        <p>{texts.intro}</p>
        {dar && (
          <p className={styles.thanks} role="status">
            {texts.dar.thanks(donation.email)}
          </p>
        )}
        {method === 'cz' ? (
          <p>
            {texts.accountNumber}: <b>{dar?.account || UCET.cislo}</b>
          </p>
        ) : (
          <>
            <p>
              IBAN: <b>{UCET.ibanCitelne}</b>
            </p>
            <p>
              BIC/SWIFT: <b>{dar?.bic || UCET.bic}</b>
            </p>
          </>
        )}
        <p>
          {texts.recipient}: <b>{SPOLEK.nazev}</b>
        </p>
        {dar && (
          <>
            <p>
              {texts.dar.vs}: <b>{dar.variableSymbol}</b>
            </p>
            {method !== 'cz' && (
              <p>
                {texts.dar.message}: <b>/VS/{dar.variableSymbol}</b>
              </p>
            )}
            {dar.amount && (
              <p>
                {texts.dar.amount}: <b>{money(lang, dar.amount, 'CZK')}</b>
                {eurAmount && <> ({texts.dar.approx(eurAmount)})</>}
              </p>
            )}
          </>
        )}
      </Col>
      <Col md={4}>
        <ButtonGroup
          size="sm"
          aria-label={texts.groupLabel}
          className={styles.tabs}
          style={{ width: qrSize }}
        >
          {METHODS.map((m) => (
            <Button
              key={m}
              color="dark"
              outline
              active={m === method}
              aria-pressed={m === method}
              onClick={() => setMethod(m)}
            >
              {texts.tabs[m]}
            </Button>
          ))}
        </ButtonGroup>
        <QRCodeSVG
          value={qr.value}
          size={qrSize}
          level={qr.level}
          marginSize={1}
          title={caption}
        />
        <p className={styles.caption}>{caption}</p>
        {daryZapnute() && !dar && (
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={formOpen}
            aria-controls="dar-potvrzeni"
            onClick={() => setFormOpen(!formOpen)}
          >
            {texts.dar.toggle}
          </button>
        )}
      </Col>
      {daryZapnute() && formOpen && !dar && (
        <Col md={12} id="dar-potvrzeni">
          <DarForm
            lang={lang}
            texts={texts.dar}
            onCreated={(created, email) => setDonation({ dar: created, email })}
          />
        </Col>
      )}
    </Row>
  )
}
