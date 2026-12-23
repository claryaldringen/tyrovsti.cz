// Údaje o příjemci darů a účtu – sdílí je komponenta Payment (prohlížeč) i API darů (server).

export const SPOLEK = {
  nazev: 'Týřovští z.s.',
  ico: '24090956',
  // sídlo podle ARES (ares.gov.cz, ekonomické subjekty, IČO 24090956, ověřeno 23. 12. 2026)
  sidlo: 'Karla Čapka 1393, Beroun-Město, 266 01 Beroun',
  // místo vystavení potvrzení o daru („V Berouně dne …“)
  mistoVystaveni: 'V Berouně',
}

export const UCET = {
  cislo: '2803462929/2010',
  iban: 'CZ3920100000002803462929',
  ibanCitelne: 'CZ39 2010 0000 0028 0346 2929',
  bic: 'FIOBCZPPXXX',
}

// Účel daru na potvrzení – Martin ho ještě ověří podle stanov spolku.
export const UCEL_DARU = 'na kulturní a vzdělávací účely – činnost spolku'

// Platby přes SEPA (EPC QR) a PAY by square nesou jméno bez diakritiky.
export const bezDiakritiky = (text: string) =>
  text.normalize('NFD').replace(/[̀-ͯ]/g, '')

// Variabilní symbol pro platby ze zahraničí (SEPA) do textu pro příjemce ve tvaru /VS/nnn – doporučení ČNB a ČBA,
// které Fio banka uvádí v dokumentu „Bankovní spojení“ (fio.cz/docs/cz/bank_ucty.pdf): banka příjemce symbol
// z textové zprávy přenese na výpisu do pole pro variabilní symbol.
export const zpravaSVs = (vs: string) => `/VS/${vs}`

// EPC QR (SEPA Credit Transfer, „GiroCode“) – banky v eurozóně, EUR. Specifikace EPC069-12 v2: BIC, jméno (≤ 70
// znaků), IBAN, částka „EUR12.30“, účel, strukturovaná reference, nestrukturovaný text pro příjemce (≤ 140 znaků).
// Prázdné prvky na konci se vynechávají.
export const epcQr = ({
  castkaEur,
  vs,
  iban = UCET.iban,
  bic = UCET.bic,
}: {
  castkaEur?: string
  vs?: string
  iban?: string
  bic?: string
}) => {
  const prvky = [
    'BCD',
    '002',
    '1',
    'SCT',
    bic,
    bezDiakritiky(SPOLEK.nazev),
    iban,
    castkaEur ? `EUR${castkaEur}` : '',
    '',
    '',
    vs ? zpravaSVs(vs) : '',
  ]
  while (prvky[prvky.length - 1] === '') prvky.pop()
  return prvky.join('\n')
}
