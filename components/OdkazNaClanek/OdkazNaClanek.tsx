import Link from 'next/link'
import { useRouter } from 'next/router'
import React from 'react'
import { useLanguage } from '../Language'
import { LANG_CS, LANG_DE, LANG_IT } from '../../shared/constants'
import { SAMOSTATNE_STRANKY } from '../../shared/samostatneStranky'
import { Language } from '../../types'
import styles from './OdkazNaClanek.module.scss'

const popisek = (lang: Language) =>
  lang === LANG_CS
    ? 'Samostatná stránka článku'
    : lang === LANG_DE
      ? 'Artikel als eigene Seite'
      : lang === LANG_IT
        ? 'Articolo come pagina a sé'
        : 'Article as a separate page'

// Ikonka za textem nadpisu článku na složené stránce: odkaz na samostatnou stránku téhož článku.
// `id` je id kotvy článku; adresu stránky dává mapa SAMOSTATNE_STRANKY (generuje ji
// scripts/samostatne-stranky.mjs, ten ikonku do nadpisů i vkládá). Na samostatné stránce samotné
// se nevykreslí. Odkaz nemá žádný text (svg bez <title>, popis jen v aria-label a title),
// takže Obsah, který bere názvy článků z textContent nadpisů, zůstane čistý.
export const OdkazNaClanek = ({ id }: { id: string }) => {
  const { lang } = useLanguage()
  const { pathname } = useRouter()
  const cesta = SAMOSTATNE_STRANKY[lang]?.[id]
  if (!cesta || cesta === pathname) return null
  const text = popisek(lang)
  return (
    <Link href={cesta} className={styles.odkaz} aria-label={text} title={text}>
      <svg
        viewBox="0 0 24 24"
        width="1em"
        height="1em"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M14 4h6v6" />
        <path d="M20 4l-9 9" />
        <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
      </svg>
    </Link>
  )
}
