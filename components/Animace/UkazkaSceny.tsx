import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import SCHVALENE from '../../public/animace/vlckuv-rad/schvalene.json'
import {
  adresaSceny,
  jazykyStranek,
  type JazykAdres,
} from '../../shared/adresyVlckovaRadu'

// vývojový režim scén (?vse na stránce scén, zapamatovaný v prohlížeči) – ukáže i rozpracované scény
const KLIC_VYVOJ = 'tyrovsti-animace-vse'

// text odkazu podle jazyka článku: schválená scéna, rozpracovaná (jen ve vývojovém režimu)
const TEXTY: Record<JazykAdres, [string, string]> = {
  cs: ['ukázka', 'ukázka (rozpracováno)'],
  en: ['demo', 'demo (work in progress)'],
  de: ['Animation', 'Animation (in Arbeit)'],
  it: ['animazione', 'animazione (in lavorazione)'],
}

// odkaz na 3D scénu Vlčkova řádu na konci odstavce, který ukazuje – hezká adresa stránky scény v jazyce článku
// (public/animace/vlckuv-rad/adresy.js), dokud jazyk stránky scén nemají (texty.js), anglická; návštěvníci vidí jen
// schválené scény (schvalene.json), ve vývojovém režimu i rozpracované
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
  const schvalena = SCHVALENE.includes(String(scena))
  const jazyky = jazykyStranek()
  const adresa = adresaSceny(
    scena,
    [jazyk, 'en', 'cs'].find((j) => jazyky.includes(j)) || 'cs'
  )
  if (!adresa || (!schvalena && !vyvoj)) return null
  const [hotova, rozpracovana] = TEXTY[jazyk]
  return (
    <Link href={adresa} target="_blank">
      {schvalena ? hotova : rozpracovana}
    </Link>
  )
}
