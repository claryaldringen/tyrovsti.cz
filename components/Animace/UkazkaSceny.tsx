import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import SCHVALENE from '../../public/animace/vlckuv-rad/schvalene.json'

// vývojový režim scén (?vse na stránce scén, zapamatovaný v prohlížeči) – ukáže i rozpracované scény
const KLIC_VYVOJ = 'tyrovsti-animace-vse'

// text odkazu podle jazyka článku: schválená scéna, rozpracovaná (jen ve vývojovém režimu)
const TEXTY = {
  en: ['demo', 'demo (work in progress)'],
}

// odkaz na 3D scénu Vlčkova řádu (?scena=<klíč>&lang=<jazyk>) na konci odstavce, který ukazuje; návštěvníci vidí
// jen schválené scény (schvalene.json), ve vývojovém režimu i rozpracované
export const UkazkaSceny = ({
  scena,
  jazyk,
}: {
  scena: number | string
  jazyk: keyof typeof TEXTY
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
  if (!schvalena && !vyvoj) return null
  const [hotova, rozpracovana] = TEXTY[jazyk]
  return (
    <Link
      href={`/animace/vlckuv-rad?scena=${scena}&lang=${jazyk}`}
      target="_blank"
    >
      {schvalena ? hotova : rozpracovana}
    </Link>
  )
}
