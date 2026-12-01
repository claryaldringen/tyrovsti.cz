import React, { useEffect, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Button, ButtonGroup, Col, Row } from 'reactstrap'
import { useLanguage } from '../Language'
import { LANG_CS, LANG_DE } from '../../shared/constants'
import styles from './Payment.module.scss'

const ACCOUNT_NUMBER = '2803462929/2010'
const IBAN = 'CZ3920100000002803462929'
const IBAN_FORMATTED = 'CZ39 2010 0000 0028 0346 2929'
const BIC = 'FIOBCZPPXXX'
const RECIPIENT = 'Martin Zadražil'

type PaymentMethod = 'cz' | 'sk' | 'eur'

const METHODS: PaymentMethod[] = ['cz', 'sk', 'eur']

const QR_CODES: Record<
  PaymentMethod,
  { value: string; level: 'L' | 'M' | 'Q' | 'H' }
> = {
  // QR Platba (SPD) – české banky, Kč
  cz: { value: `SPD*1.0*ACC:${IBAN}+${BIC}`, level: 'H' },
  // PAY by square 1.2.0 – slovenské banky, EUR. Řetězec je LZMA + base32hex,
  // vygenerovaný knihovnou `bysquare` (v4) z modelu:
  // { payments: [{ type: PaymentOptions.PaymentOrder, currencyCode: 'EUR',
  //   beneficiary: { name: 'Martin Zadražil' },
  //   bankAccounts: [{ iban: IBAN, bic: BIC }] }] }
  // Při změně účtu je potřeba ho přegenerovat (encode z 'bysquare/pay').
  sk: {
    value:
      '080500003ON5BHR09CDQR6E8H9MJILNQBJDGP6A9CV9PDB58G978M5J30LHL71EU4NNFO4JUNS8PLJTVS9LK3LHE0GT4ILN5NV32A7224I71EJ4JH0RJG13519VVVO8PP000',
    level: 'M', // s H by byl kód na 128 px příliš hustý
  },
  // EPC QR (SEPA Credit Transfer, „GiroCode“) – banky v eurozóně, EUR.
  // Specifikace EPC069-12 předepisuje úroveň korekce M; jméno bez diakritiky
  // kvůli znakové sadě SEPA.
  eur: {
    value: [
      'BCD',
      '002',
      '1',
      'SCT',
      BIC,
      RECIPIENT.normalize('NFD').replace(/[̀-ͯ]/g, ''),
      IBAN,
    ].join('\n'),
    level: 'M',
  },
}

const TEXTS = {
  cs: {
    intro:
      'Pokud se vám tento článek líbil, zvažte prosím drobný finanční příspěvek. Psaní článků je časově značně náročné a děláme je ve svém volném čase.',
    accountNumber: 'Číslo účtu',
    recipient: 'Příjemce',
    groupLabel: 'Země vaší banky',
    tabs: { cz: 'CZ', sk: 'SK', eur: 'EUR' },
    captions: {
      cz: 'QR Platba pro české banky (Kč)',
      sk: 'PAY by square pro slovenské banky (€)',
      eur: 'SEPA platba z banky v eurozóně (€)',
    },
  },
  de: {
    intro:
      'Wenn Ihnen dieser Artikel gefallen hat, erwägen Sie bitte eine kleine finanzielle Unterstützung. Das Schreiben von Artikeln ist sehr zeitaufwendig und wir tun es in unserer Freizeit.',
    accountNumber: 'Kontonummer',
    recipient: 'Empfänger',
    groupLabel: 'Land Ihrer Bank',
    tabs: { cz: 'CZ', sk: 'SK', eur: 'EUR' },
    captions: {
      cz: 'QR Platba für tschechische Banken (CZK)',
      sk: 'PAY by square für slowakische Banken (€)',
      eur: 'SEPA-Überweisung (GiroCode) aus dem Euroraum (€)',
    },
  },
  en: {
    intro:
      'If you enjoyed this article, please consider making a small financial contribution. Writing articles is very time consuming and we do it in our free time.',
    accountNumber: 'Account number',
    recipient: 'Recipient',
    groupLabel: 'Country of your bank',
    tabs: { cz: 'CZ', sk: 'SK', eur: 'EUR' },
    captions: {
      cz: 'QR Platba for Czech banks (CZK)',
      sk: 'PAY by square for Slovak banks (EUR)',
      eur: 'SEPA transfer from a eurozone bank (EUR)',
    },
  },
}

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
  const texts =
    lang === LANG_CS ? TEXTS.cs : lang === LANG_DE ? TEXTS.de : TEXTS.en

  // Statické stránky se renderují bez prohlížeče, takže první render vychází
  // z jazyka stránky a skutečný výchozí stav se doplní až po hydrataci.
  const [method, setMethod] = useState<PaymentMethod>(
    lang === LANG_CS ? 'cz' : 'eur'
  )

  useEffect(() => {
    setMethod(detectMethod())
  }, [])

  const qr = QR_CODES[method]
  const caption = texts.captions[method]

  return (
    <Row className={styles.main}>
      <Col md={8}>
        <p>{texts.intro}</p>
        {method === 'cz' ? (
          <p>
            {texts.accountNumber}: <b>{ACCOUNT_NUMBER}</b>
          </p>
        ) : (
          <>
            <p>
              IBAN: <b>{IBAN_FORMATTED}</b>
            </p>
            <p>
              BIC/SWIFT: <b>{BIC}</b>
            </p>
            <p>
              {texts.recipient}: <b>{RECIPIENT}</b>
            </p>
          </>
        )}
      </Col>
      <Col md={4}>
        <ButtonGroup
          size="sm"
          aria-label={texts.groupLabel}
          className={styles.tabs}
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
          size={128}
          level={qr.level}
          marginSize={1}
          title={caption}
        />
        <p className={styles.caption}>{caption}</p>
      </Col>
    </Row>
  )
}
