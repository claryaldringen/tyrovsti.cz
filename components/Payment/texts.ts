import { Language } from '../../types'
import { PoleDaru } from '../../shared/dary/validace'

export type DarTexts = {
  toggle: string
  formIntro: string
  email: string
  amount: string
  currency: string
  amountHelp: string
  asCompany: string
  name: string
  companyName: string
  ico: string
  street: string
  city: string
  zip: string
  country: string
  seat: string
  address: string
  optional: string
  privacy: string
  honeypot: string
  submit: string
  sending: string
  errors: Partial<Record<PoleDaru, string>> & {
    general: string
    limit: string
  }
  thanks: (email: string) => string
  vs: string
  message: string
  approx: (eur: string) => string
}

export type PaymentTexts = {
  intro: string
  accountNumber: string
  recipient: string
  groupLabel: string
  tabs: { cz: string; sk: string; eur: string }
  captions: { cz: string; sk: string; eur: string }
  dar: DarTexts
}

const TABS = { cz: 'CZ', sk: 'SK', eur: 'EUR' }

export const TEXTS: Record<Language, PaymentTexts> = {
  cs: {
    intro:
      'Pokud se vám tento článek líbil, zvažte prosím drobný finanční příspěvek. Psaní článků je časově značně náročné a děláme je ve svém volném čase.',
    accountNumber: 'Číslo účtu',
    recipient: 'Příjemce',
    groupLabel: 'Země vaší banky',
    tabs: TABS,
    captions: {
      cz: 'QR Platba pro české banky (Kč)',
      sk: 'PAY by square pro slovenské banky (€)',
      eur: 'SEPA platba z banky v eurozóně (€)',
    },
    dar: {
      toggle: 'Chci potvrzení o daru',
      formIntro:
        'Potvrzení o daru vám pošleme e-mailem, jakmile platba dorazí na účet. Můžete ho použít k odečtení daru od základu daně.',
      email: 'E-mail',
      amount: 'Částka',
      currency: 'Kč',
      amountHelp: 'Nepovinné. Když ji vyplníte, bude v QR kódu.',
      asCompany: 'Daruji za firmu',
      name: 'Jméno a příjmení',
      companyName: 'Název firmy',
      ico: 'IČO',
      street: 'Ulice a číslo',
      city: 'Obec',
      zip: 'PSČ',
      country: 'Stát',
      seat: 'Sídlo',
      address: 'Adresa',
      optional:
        'Jméno a adresa jsou nepovinné, pro daňové přiznání je ale na potvrzení potřebujete.',
      privacy:
        'Údaje použije Týřovští z.s. jen k vystavení a zaslání potvrzení o daru.',
      honeypot: 'Nevyplňujte',
      submit: 'Zobrazit QR kód k platbě',
      sending: 'Odesílám…',
      errors: {
        email: 'Zadejte platnou e-mailovou adresu.',
        amount:
          'Zadejte částku od 1 do 1 000 000 Kč, nejvýš se dvěma desetinnými místy.',
        ico: 'Zadejte platné IČO (8 číslic).',
        name: 'Text je příliš dlouhý.',
        company: 'Text je příliš dlouhý.',
        street: 'Text je příliš dlouhý.',
        city: 'Text je příliš dlouhý.',
        zip: 'Text je příliš dlouhý.',
        country: 'Text je příliš dlouhý.',
        general: 'Odeslání se nepovedlo. Zkuste to prosím později.',
        limit: 'Příliš mnoho pokusů. Zkuste to prosím za chvíli.',
      },
      thanks: (email) =>
        `Děkujeme! Zaplaťte prosím podle QR kódu, nebo převodem s variabilním symbolem níže. Jakmile platba dorazí, pošleme potvrzení o daru na ${email}.`,
      vs: 'Variabilní symbol',
      message: 'Zpráva pro příjemce',
      approx: (eur) => `asi ${eur} podle kurzu ČNB`,
    },
  },
  de: {
    intro:
      'Wenn Ihnen dieser Artikel gefallen hat, erwägen Sie bitte eine kleine finanzielle Unterstützung. Das Schreiben von Artikeln ist sehr zeitaufwendig und wir tun es in unserer Freizeit.',
    accountNumber: 'Kontonummer',
    recipient: 'Empfänger',
    groupLabel: 'Land Ihrer Bank',
    tabs: TABS,
    captions: {
      cz: 'QR Platba für tschechische Banken (CZK)',
      sk: 'PAY by square für slowakische Banken (€)',
      eur: 'SEPA-Überweisung (GiroCode) aus dem Euroraum (€)',
    },
    dar: {
      toggle: 'Ich möchte eine Spendenbestätigung',
      formIntro:
        'Die Spendenbestätigung (auf Tschechisch) schicken wir Ihnen per E-Mail, sobald die Zahlung auf unserem Konto eingegangen ist. In Tschechien können Sie damit die Spende von der Steuerbemessungsgrundlage abziehen.',
      email: 'E-Mail',
      amount: 'Betrag',
      currency: 'CZK',
      amountHelp:
        'Freiwillig, in tschechischen Kronen. Wenn Sie ihn angeben, steht er im QR-Code.',
      asCompany: 'Ich spende für eine Firma',
      name: 'Vor- und Nachname',
      companyName: 'Firmenname',
      ico: 'Identifikationsnummer (IČO)',
      street: 'Straße und Hausnummer',
      city: 'Ort',
      zip: 'PLZ',
      country: 'Land',
      seat: 'Sitz',
      address: 'Adresse',
      optional:
        'Name und Adresse sind freiwillig, für die Steuererklärung brauchen Sie sie aber auf der Bestätigung.',
      privacy:
        'Týřovští z.s. verwendet Ihre Angaben nur, um die Spendenbestätigung auszustellen und zu versenden.',
      honeypot: 'Nicht ausfüllen',
      submit: 'QR-Code für die Zahlung anzeigen',
      sending: 'Wird gesendet…',
      errors: {
        email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
        amount:
          'Bitte geben Sie einen Betrag von 1 bis 1 000 000 CZK mit höchstens zwei Nachkommastellen ein.',
        ico: 'Bitte geben Sie eine gültige tschechische IČO (8 Ziffern) ein.',
        name: 'Der Text ist zu lang.',
        company: 'Der Text ist zu lang.',
        street: 'Der Text ist zu lang.',
        city: 'Der Text ist zu lang.',
        zip: 'Der Text ist zu lang.',
        country: 'Der Text ist zu lang.',
        general:
          'Das Senden ist fehlgeschlagen. Bitte versuchen Sie es später noch einmal.',
        limit: 'Zu viele Versuche. Bitte versuchen Sie es gleich noch einmal.',
      },
      thanks: (email) =>
        `Vielen Dank! Bitte zahlen Sie per QR-Code oder per Überweisung mit dem unten angegebenen variablen Symbol. Sobald die Zahlung eingegangen ist, senden wir die Spendenbestätigung an ${email}.`,
      vs: 'Variables Symbol',
      message: 'Verwendungszweck',
      approx: (eur) => `ca. ${eur} zum Kurs der Tschechischen Nationalbank`,
    },
  },
  en: {
    intro:
      'If you enjoyed this article, please consider making a small financial contribution. Writing articles is very time consuming and we do it in our free time.',
    accountNumber: 'Account number',
    recipient: 'Recipient',
    groupLabel: 'Country of your bank',
    tabs: TABS,
    captions: {
      cz: 'QR Platba for Czech banks (CZK)',
      sk: 'PAY by square for Slovak banks (EUR)',
      eur: 'SEPA transfer from a eurozone bank (EUR)',
    },
    dar: {
      toggle: 'I would like a donation receipt',
      formIntro:
        'We will email you a donation receipt (in Czech) as soon as the payment reaches our account. In the Czech Republic it can be used to deduct the donation from your tax base.',
      email: 'E-mail',
      amount: 'Amount',
      currency: 'CZK',
      amountHelp:
        'Optional, in Czech crowns. If you fill it in, it will be included in the QR code.',
      asCompany: 'I am donating on behalf of a company',
      name: 'Full name',
      companyName: 'Company name',
      ico: 'Company ID (IČO)',
      street: 'Street and number',
      city: 'City',
      zip: 'Postal code',
      country: 'Country',
      seat: 'Registered office',
      address: 'Address',
      optional:
        'Name and address are optional, but you need them on the receipt for a tax return.',
      privacy:
        'Týřovští z.s. will use your details only to issue and send the donation receipt.',
      honeypot: 'Leave empty',
      submit: 'Show payment QR code',
      sending: 'Sending…',
      errors: {
        email: 'Please enter a valid e-mail address.',
        amount:
          'Please enter an amount from 1 to 1,000,000 CZK with at most two decimal places.',
        ico: 'Please enter a valid Czech company ID (8 digits).',
        name: 'The text is too long.',
        company: 'The text is too long.',
        street: 'The text is too long.',
        city: 'The text is too long.',
        zip: 'The text is too long.',
        country: 'The text is too long.',
        general: 'Sending failed. Please try again later.',
        limit: 'Too many attempts. Please try again in a while.',
      },
      thanks: (email) =>
        `Thank you! Please pay using the QR code, or by bank transfer with the variable symbol below. As soon as the payment arrives, we will send the donation receipt to ${email}.`,
      vs: 'Variable symbol',
      message: 'Remittance information',
      approx: (eur) => `about ${eur} at the Czech National Bank rate`,
    },
  },
  it: {
    intro:
      'Se questo articolo vi è piaciuto, considerate per favore un piccolo contributo finanziario. Scrivere articoli richiede molto tempo e lo facciamo nel nostro tempo libero.',
    accountNumber: 'Numero di conto',
    recipient: 'Beneficiario',
    groupLabel: 'Paese della vostra banca',
    tabs: TABS,
    captions: {
      cz: 'QR Platba per banche ceche (CZK)',
      sk: 'PAY by square per banche slovacche (€)',
      eur: 'Bonifico SEPA da una banca dell’eurozona (€)',
    },
    dar: {
      toggle: 'Desidero una ricevuta della donazione',
      formIntro:
        'Vi invieremo la ricevuta della donazione (in ceco) via e-mail non appena il pagamento sarà accreditato sul nostro conto. In Repubblica Ceca può essere usata per dedurre la donazione dalla base imponibile.',
      email: 'E-mail',
      amount: 'Importo',
      currency: 'CZK',
      amountHelp:
        'Facoltativo, in corone ceche. Se lo indicate, sarà incluso nel codice QR.',
      asCompany: 'Dono a nome di un’azienda',
      name: 'Nome e cognome',
      companyName: 'Ragione sociale',
      ico: 'Numero di identificazione (IČO)',
      street: 'Via e numero civico',
      city: 'Città',
      zip: 'CAP',
      country: 'Paese',
      seat: 'Sede',
      address: 'Indirizzo',
      optional:
        'Nome e indirizzo sono facoltativi, ma servono sulla ricevuta per la dichiarazione dei redditi.',
      privacy:
        'Týřovští z.s. userà i vostri dati solo per emettere e inviare la ricevuta della donazione.',
      honeypot: 'Non compilare',
      submit: 'Mostra il codice QR per il pagamento',
      sending: 'Invio in corso…',
      errors: {
        email: 'Inserite un indirizzo e-mail valido.',
        amount:
          'Inserite un importo da 1 a 1 000 000 CZK con al massimo due decimali.',
        ico: 'Inserite un numero di identificazione ceco (IČO) valido di 8 cifre.',
        name: 'Il testo è troppo lungo.',
        company: 'Il testo è troppo lungo.',
        street: 'Il testo è troppo lungo.',
        city: 'Il testo è troppo lungo.',
        zip: 'Il testo è troppo lungo.',
        country: 'Il testo è troppo lungo.',
        general: 'Invio non riuscito. Riprovate più tardi.',
        limit: 'Troppi tentativi. Riprovate tra poco.',
      },
      thanks: (email) =>
        `Grazie! Pagate con il codice QR oppure con un bonifico indicando il simbolo variabile qui sotto. Appena il pagamento arriverà, invieremo la ricevuta della donazione a ${email}.`,
      vs: 'Simbolo variabile',
      message: 'Causale',
      approx: (eur) => `circa ${eur} al cambio della Banca nazionale ceca`,
    },
  },
}
