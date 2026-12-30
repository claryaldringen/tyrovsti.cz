import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import SCHVALENE_VLCEK from '../../public/animace/vlckuv-rad/schvalene.json'
import SCHVALENE_ZIZKA from '../../public/animace/zizkovo-tazeni-do-uher/schvalene.json'
import {
  adresaSceny,
  jazykyStranek,
  type JazykAdres,
} from '../../shared/adresyVlckovaRadu'

// schválené scény všech sbírek (Vlčkův řád, Žižkovo tažení do Uher – public/animace/vlckuv-rad/sbirky.js)
const SCHVALENE: string[] = [...SCHVALENE_VLCEK, ...SCHVALENE_ZIZKA]

// vývojový režim scén (?vse na stránce scén, zapamatovaný v prohlížeči) – ukáže i rozpracované scény
const KLIC_VYVOJ = 'tyrovsti-animace-vse'

// text odkazu podle jazyka článku: schválená scéna, rozpracovaná (jen ve vývojovém režimu)
const TEXTY: Record<JazykAdres, [string, string]> = {
  cs: ['ukázka', 'ukázka (rozpracováno)'],
  en: ['demo', 'demo (work in progress)'],
  de: ['Animation', 'Animation (in Arbeit)'],
  it: ['animazione', 'animazione (in lavorazione)'],
}

// scény se dvěma výklady téhož místa – v článku místo „ukázka“ stojí „interpretace 1, interpretace 2“
const INTERPRETACE: Record<string, string[]> = {
  tazeni: ['tazeni', 'tazenitlak'],
  hradba: ['hradba', 'hradbaotevrena'],
}
const SLOVO_INTERPRETACE: Record<JazykAdres, string> = {
  cs: 'interpretace',
  en: 'interpretation',
  de: 'Interpretation',
  it: 'interpretazione',
}

// odkaz na 3D scénu (Vlčkův řád, Žižkovo tažení do Uher) na konci odstavce, který ukazuje – hezká adresa stránky
// scény v jazyce článku (adresy.js sbírky), dokud jazyk stránky scén nemají (texty.js), anglická; návštěvníci vidí
// jen schválené scény (schvalene.json sbírky), ve vývojovém režimu i rozpracované
export const UkazkaSceny = ({
  scena,
  jazyk,
}: {
  scena: number | string
  jazyk: JazykAdres
}) => {
  const [vyvoj, setVyvoj] = useState(false)
  useEffect(() => {
    try {
      setVyvoj(localStorage.getItem(KLIC_VYVOJ) === '1')
    } catch {
      // bez úložiště (soukromé okno) – jen schválené
    }
  }, [])
  const jazyky = jazykyStranek()
  const jazykAdresy =
    [jazyk, 'en', 'cs'].find((j) => jazyky.includes(j)) || 'cs'
  const odkazy = (INTERPRETACE[String(scena)] || [String(scena)])
    .map((klic) => ({
      adresa: adresaSceny(klic, jazykAdresy),
      schvalena: SCHVALENE.includes(klic),
    }))
    .filter(({ adresa, schvalena }) => adresa && (schvalena || vyvoj))
  const [hotova, rozpracovana] = TEXTY[jazyk]
  return (
    <>
      {odkazy.map(({ adresa, schvalena }, i) => (
        <React.Fragment key={adresa}>
          {i > 0 && ', '}
          <Link href={adresa as string} target="_blank">
            {odkazy.length > 1
              ? `${SLOVO_INTERPRETACE[jazyk]} ${i + 1}`
              : schvalena
                ? hotova
                : rozpracovana}
          </Link>
        </React.Fragment>
      ))}
    </>
  )
}
