import Link from 'next/link'
import React, { ReactNode } from 'react'

// adresa s protokolem (https:, mailto: …) nebo začínající „//“
const EXTERNI = /^([a-z][a-z\d+.-]*:|\/\/)/i

// Odkaz na zdroj (publikaci, digitalizát) v nové záložce. Externí adresy jsou obyčejné <a>: next/link je bere
// jako cesty routeru a u adres s „//“ uvnitř (web.archive.org/web/…/http://…) hlásí „Invalid href passed to
// next/router“. Odkazy v rámci webu zůstávají next/link.
export const OdkazNaZdroj = ({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) =>
  EXTERNI.test(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </Link>
  )
