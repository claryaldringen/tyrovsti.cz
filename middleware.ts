import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import {
  adresaSceny,
  jazykyStranek,
  VYCHOZI_SCENA,
} from './shared/adresyVlckovaRadu'

// Staré adresy Vlčkova řádu (jedna stránka s výběrem scény): /animace/vlckuv-rad?scena=<klíč>&lang=<jazyk>, starší
// ?jezdcu=<klíč>, dřívější klíče (svycari) a /animace/vlckuv-rad bez scény trvale (301) přesměruje na hezkou adresu
// stránky té scény v tom jazyce (public/animace/vlckuv-rad/adresy.js, Martin 2026-12-18). Neznámá scéna = výchozí
// šik, neregistrovaný jazyk = čeština. Ostatní parametry (?vse=1 – vývojový režim) zůstanou.
// Middleware, ne redirects() v next.config.js: ty by starý dotaz (?scena=…&lang=…) přilepily k nové adrese.
export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone()
  const dotaz = url.searchParams
  const lang = dotaz.get('lang')
  const jazyk = lang && jazykyStranek().includes(lang) ? lang : 'cs'
  const klic = dotaz.get('scena') || dotaz.get('jezdcu') || VYCHOZI_SCENA
  url.pathname =
    adresaSceny(klic, jazyk) || adresaSceny(VYCHOZI_SCENA, jazyk) || '/'
  for (const k of ['scena', 'jezdcu', 'lang']) dotaz.delete(k)
  return NextResponse.redirect(url, 301)
}

export const config = {
  matcher: '/animace/vlckuv-rad',
}
