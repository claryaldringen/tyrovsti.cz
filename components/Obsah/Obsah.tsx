import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Col, Row } from 'reactstrap'
import { useLanguage } from '../Language'
import { LANG_CS, LANG_DE, LANG_IT } from '../../shared/constants'
import styles from './Obsah.module.scss'

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

// Nadpisy článků. Kotvy před <h5> a <p> jsou podsekce a odkazy dovnitř článku.
const NADPISY_CLANKU = ['H2', 'H3', 'H4']

interface Polozka {
  id: string
  nadpis: string
}

// Články pod obsahem: kotva `.anchor[id]`, za kterou je nadpis článku.
// Úvod nad obsahem se nebere, ani když má vlastní kotvu.
const najdiClanky = (obsah: Element): Polozka[] => {
  const polozky: Polozka[] = []
  document.querySelectorAll('.anchor[id]').forEach((kotva) => {
    const pozice = obsah.compareDocumentPosition(kotva)
    if (!(pozice & Node.DOCUMENT_POSITION_FOLLOWING)) return
    // víc kotev nad jedním nadpisem (stará adresa článku) – stačí první
    if (kotva.previousElementSibling?.classList.contains('anchor')) return
    let nadpis = kotva.nextElementSibling
    while (nadpis?.classList.contains('anchor'))
      nadpis = nadpis.nextElementSibling
    if (!nadpis || !NADPISY_CLANKU.includes(nadpis.tagName)) return
    // nezlomitelné mezery (&nbsp;) v nadpisu zůstanou
    const text = (nadpis.textContent ?? '').replace(/[ \t\r\n]+/g, ' ').trim()
    if (text) polozky.push({ id: kotva.id, nadpis: text })
  })
  return polozky
}

const stejne = (a: Polozka[], b: Polozka[]) =>
  a.length === b.length &&
  a.every((p, i) => p.id === b[i].id && p.nadpis === b[i].nadpis)

const titulek = (lang: string) =>
  lang === LANG_CS
    ? 'Obsah'
    : lang === LANG_DE
      ? 'Inhalt'
      : lang === LANG_IT
        ? 'Indice'
        : 'Contents'

// Obsah stránky složené z víc článků. Seznam se skládá z DOM až v prohlížeči,
// takže se nic neudržuje ručně; na serveru se nevykreslí nic.
export const Obsah = () => {
  const { lang } = useLanguage()
  const ref = useRef<HTMLDivElement>(null)
  const [polozky, setPolozky] = useState<Polozka[]>([])

  useIsomorphicLayoutEffect(() => {
    const obsah = ref.current
    if (!obsah) return
    const aktualizuj = () => {
      const nove = najdiClanky(obsah)
      setPolozky((stare) => (stejne(stare, nove) ? stare : nove))
    }
    aktualizuj()
    // články se můžou měnit i po načtení (filtr v přehledu vojenských akcí)
    const observer = new MutationObserver(aktualizuj)
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref}>
      {polozky.length > 1 && (
        <Row>
          <Col>
            <nav className={styles.obsah} aria-label={titulek(lang)}>
              <h4>{titulek(lang)}</h4>
              <ul>
                {polozky.map(({ id, nadpis }) => (
                  <li key={id}>
                    <a href={`#${id}`}>{nadpis}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </Col>
        </Row>
      )}
    </div>
  )
}
