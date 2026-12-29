/* eslint-disable @typescript-eslint/no-var-requires -- next.config.js je CommonJS */
const fs = require('fs')
const path = require('path')
/* eslint-enable @typescript-eslint/no-var-requires */

// Stránky Vlčkova řádu (Martin 2026-12-18): šikování jezdců, šikování pěších a každá taktická situace na hezké
// adrese v každém jazyce – tabulka public/animace/vlckuv-rad/adresy.js (/animace/vlckuv-rad/sikovani-jezdcu/300,
// /animations/vlceks-handbook/skirmish …). scripts/og-sceny.mjs (spouští ho build i dev) vyrobí pro každou stránku
// kopii index.html s og tagy, canonical a hreflang: public/animace/vlckuv-rad/sceny/<jazyk>/<cesta>.html, kde <cesta>
// je hezká adresa bez základu jazyka (sikovani-jezdcu/300, harc). Přepisy níž ji servírují pod hezkou adresou, stránka
// si jazyk a scénu přečte z adresy. Jazyky stránek = podadresáře sceny/ (og-sceny je dělá jen pro jazyky registrované
// v texty.js); middleware.ts je dostane přes env. Staré adresy ?scena=…&lang=… přesměrovává middleware.ts.
const SCENY = path.join(__dirname, 'public/animace/vlckuv-rad/sceny')
const JAZYKY_STRANEK = fs.existsSync(SCENY)
  ? fs
      .readdirSync(SCENY, { withFileTypes: true })
      .filter((d) => d.isDirectory() && /^[a-z]{2}$/.test(d.name))
      .map((d) => d.name)
  : []
if (!JAZYKY_STRANEK.includes('cs')) {
  throw new Error(
    'Chybí stránky scén v public/animace/vlckuv-rad/sceny – spusť node scripts/og-sceny.mjs (dělá to yarn build i yarn dev).'
  )
}
// tabulka adres je ES modul (bere ji i stránka v prohlížeči) – next.config.js je CommonJS, proto import()
const adresy = () => import('./public/animace/vlckuv-rad/adresy.js')
// Martin 2026-12-21: přehrávač hraje víc sbírek scén (public/animace/vlckuv-rad/sbirky.js) – Vlčkův řád a Žižkovo
// tažení do Uher; každá má tabulku adres a stránky scén v sceny/ svého adresáře
const sbirky = async () =>
  (await import('./public/animace/vlckuv-rad/sbirky.js')).SBIRKY

// přepisy hezkých adres na stránky scén: v každém jazyce skupiny (šikování jezdců, pěších) a scény bez skupiny
async function prepisyScen() {
  return (await sbirky()).flatMap((A) => {
    const slugy = (skupina, jazyk) =>
      A.SCENY.filter((s) => (s.skupina || null) === skupina)
        .map((s) => s[jazyk])
        .join('|')
    return JAZYKY_STRANEK.flatMap((jazyk) => {
      const cil = `${A.SBIRKA.adresar}/sceny/${jazyk}`
      return [
        ...Object.keys(A.SKUPINY).map((skupina) => ({
          source: `${A.adresaSkupiny(skupina, jazyk)}/:scena(${slugy(skupina, jazyk)})`,
          destination: `${cil}/${A.SKUPINY[skupina][jazyk]}/:scena.html`,
        })),
        {
          source: `${A.ZAKLADY[jazyk]}/:scena(${slugy(null, jazyk)})`,
          destination: `${cil}/:scena.html`,
        },
      ]
    })
  })
}

// adresa skupiny bez scény → její výchozí scéna, základ sbírky → její výchozí scéna (kromě českého základu Vlčkova
// řádu /animace/vlckuv-rad – stará adresa, tu přesměrovává middleware.ts i s ?scena=)
async function presmerovaniScen() {
  return (await sbirky()).flatMap((A) =>
    JAZYKY_STRANEK.flatMap((jazyk) => [
      ...Object.entries(A.SKUPINY).map(([skupina, s]) => ({
        source: A.adresaSkupiny(skupina, jazyk),
        destination: A.adresaSceny(s.vychozi, jazyk),
        permanent: true,
      })),
      ...(jazyk === 'cs' && A.SBIRKA.id === 'vlcek'
        ? []
        : [
            {
              source: A.ZAKLADY[jazyk],
              destination: A.adresaSceny(A.SBIRKA.vychozi, jazyk),
              permanent: true,
            },
          ]),
    ])
  )
}

module.exports = {
  poweredByHeader: false,

  // jazyky stránek Vlčkova řádu pro middleware.ts (staré adresy ?lang=) – vloží se při buildu
  env: { VLCKUV_RAD_JAZYKY: JAZYKY_STRANEK.join(',') },

  // písmo pro PDF potvrzení o daru čte webhook ze souboru – do serverless funkce ho je potřeba přibalit
  outputFileTracingIncludes: {
    '/api/dar/webhook': ['./shared/dary/fonts/*.ttf'],
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 31536000,
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
    ]
  },

  async rewrites() {
    return {
      // stránky scén (Vlčkův řád, Žižkovo tažení) na hezkých adresách: kopie index.html s og tagy té stránky
      // (scripts/og-sceny.mjs), adresa v prohlížeči zůstává. Před soubory – české adresy leží pod adresáři sbírek.
      beforeFiles: await prepisyScen(),
      afterFiles: [
        {
          source: '/prezentace/cesti-zoldneri-v-risi/:lang(cs|en|de|it)',
          destination: '/prezentace/cesti-zoldneri-v-risi/:lang/index.html',
        },
        // modelové scény (three.js) jsou statické stránky v public/animace
        {
          source: '/animace/heerzug',
          destination: '/animace/heerzug/index.html',
        },
      ],
    }
  },

  async redirects() {
    const A = await adresy()
    return [
      // scény Heerzugu se přesunuly do /animace (2026-12-11)
      {
        source: '/heerzug',
        destination: '/animace/heerzug',
        permanent: true,
      },
      // Vlčkův Heerzug zrušen (Martin 2026-12-14) – jeho moduly (dav.js, vojsko.js) dál používá Vlčkův řád; vede
      // rovnou na výchozí stránku Vlčkova řádu (šikování jezdců)
      ...['/vlckuv-heerzug', '/animace/vlckuv-heerzug'].map((source) => ({
        source,
        destination: A.adresaSceny(A.VYCHOZI_SCENA, 'cs'),
        permanent: true,
      })),
      ...(await presmerovaniScen()),
      // přejmenovaná varianta (Martin 2026-12-29)
      ...Object.entries({
        cs: 'velke-vojsko-proti-svycarum-predvoj-tlaci',
        en: 'large-army-against-the-swiss-vanguard-pushes',
        de: 'grosses-heer-gegen-die-schweizer-vorhut-draengt',
        it: 'grande-esercito-contro-gli-svizzeri-avanguardia-spinge',
      }).map(([jazyk, stara]) => ({
        source: `${A.ZAKLADY[jazyk]}/${stara}`,
        destination: A.adresaSceny('tazenitlak', jazyk),
        permanent: true,
      })),
      {
        source: '/vaclav-vlcek-o-sikovani-vojska',
        destination:
          '/ceske-vojenske-rady-a-spisy/nauceni-vaclava-vlcka-z-cenova',
        permanent: true,
      },
      {
        source: '/en/military-order-of-vaclav-vlcek-of-cenov',
        destination:
          '/czech-military-orders-and-writings/handbook-of-vaclav-vlcek-of-cenov',
        permanent: true,
      },
      {
        source: '/jost-z-einsidle-a-na-tyrove',
        destination: '/tyrovsti-z-einsiedlu',
        permanent: true,
      },
      {
        source: '/panske-pokryvky-hlavy',
        destination: '/muzsky-odev/pokryvky-hlavy',
        permanent: true,
      },
      {
        source: '/obuv',
        destination: '/muzsky-odev/obuv',
        permanent: true,
      },
      {
        source: '/valecne-kladivo',
        destination: '/vyzbroj-a-vystroj/valecne-kladivo',
        permanent: true,
      },
    ]
  },
}
