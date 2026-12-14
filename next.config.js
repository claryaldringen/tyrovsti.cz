/* eslint-disable @typescript-eslint/no-var-requires -- next.config.js je CommonJS */
const fs = require('fs')
const path = require('path')
/* eslint-enable @typescript-eslint/no-var-requires */

// Náhledy scén Vlčkova řádu pro sociální sítě: scripts/og-sceny.mjs (spouští ho build i dev) vyrobí pro každou scénu
// public/animace/vlckuv-rad/sceny/<klíč>.html s og tagy té scény. Přepis bere klíče z těch souborů, takže neznámý
// klíč nepřepíše a spadne na běžný index.html.
// Jiné jazyky (?lang=en) mají stránky scén v sceny/<jazyk>/ a obecnou sceny/<jazyk>/index.html (pro ?lang bez scény).
const SCENY = path.join(__dirname, 'public/animace/vlckuv-rad/sceny')
function hodnotaScen(skupina, jazyk = '') {
  const adr = path.join(SCENY, jazyk)
  const klice = fs.existsSync(adr)
    ? fs
        .readdirSync(adr)
        .filter((f) => /^[a-z0-9]+\.html$/.test(f) && f !== 'index.html')
        .map((f) => f.slice(0, -'.html'.length))
    : []
  if (!klice.length) {
    throw new Error(
      'Chybí stránky scén v public/animace/vlckuv-rad/sceny – spusť node scripts/og-sceny.mjs (dělá to yarn build i yarn dev).'
    )
  }
  // ^…$ výslovně: Next je přidává sám, Vercel nemusí
  return `^(?<${skupina}>${klice.join('|')})$`
}
// přepisy pro jiné jazyky – před českými: ?scena=<klíč>&lang=<jazyk>, staré ?jezdcu=, ?lang=<jazyk> bez známé scény
const JINE_JAZYKY = fs.existsSync(SCENY)
  ? fs
      .readdirSync(SCENY, { withFileTypes: true })
      .filter((d) => d.isDirectory() && /^[a-z]{2}$/.test(d.name))
      .map((d) => d.name)
  : []
const prepisyJazyku = () =>
  JINE_JAZYKY.flatMap((jazyk) => {
    const lang = { type: 'query', key: 'lang', value: `^${jazyk}$` }
    const cil = `/animace/vlckuv-rad/sceny/${jazyk}`
    return [
      {
        source: '/animace/vlckuv-rad',
        has: [
          { type: 'query', key: 'scena', value: hodnotaScen('scena', jazyk) },
          lang,
        ],
        destination: `${cil}/:scena.html`,
      },
      {
        source: '/animace/vlckuv-rad',
        has: [
          { type: 'query', key: 'jezdcu', value: hodnotaScen('jezdcu', jazyk) },
          lang,
        ],
        missing: [{ type: 'query', key: 'scena' }],
        destination: `${cil}/:jezdcu.html`,
      },
      {
        source: '/animace/vlckuv-rad',
        has: [lang],
        destination: `${cil}/index.html`,
      },
    ]
  })

module.exports = {
  poweredByHeader: false,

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
      // scéna Vlčkova řádu (?scena=<klíč>, staré odkazy ?jezdcu=<klíč>): kopie index.html s og tagy té scény,
      // adresa v prohlížeči zůstává, stránka si scénu vybere sama. Musí být před soubory – Vercel jinak
      // /animace/vlckuv-rad obslouží rovnou jako adresář s index.html a k pozdějším přepisům se nedostane.
      beforeFiles: [
        ...prepisyJazyku(),
        {
          source: '/animace/vlckuv-rad',
          has: [{ type: 'query', key: 'scena', value: hodnotaScen('scena') }],
          destination: '/animace/vlckuv-rad/sceny/:scena.html',
        },
        {
          source: '/animace/vlckuv-rad',
          has: [{ type: 'query', key: 'jezdcu', value: hodnotaScen('jezdcu') }],
          missing: [{ type: 'query', key: 'scena' }],
          destination: '/animace/vlckuv-rad/sceny/:jezdcu.html',
        },
      ],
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
        {
          source: '/animace/vlckuv-rad',
          destination: '/animace/vlckuv-rad/index.html',
        },
      ],
    }
  },

  async redirects() {
    return [
      // scény Heerzugu se přesunuly do /animace (2026-12-11)
      {
        source: '/heerzug',
        destination: '/animace/heerzug',
        permanent: true,
      },
      // Vlčkův Heerzug zrušen (Martin 2026-12-14) – jeho moduly (dav.js, vojsko.js) dál používá Vlčkův řád
      {
        source: '/vlckuv-heerzug',
        destination: '/animace/vlckuv-rad',
        permanent: true,
      },
      {
        source: '/animace/vlckuv-heerzug',
        destination: '/animace/vlckuv-rad',
        permanent: true,
      },
      {
        source: '/vaclav-vlcek-o-sikovani-vojska',
        destination:
          '/ceske-vojenske-rady-a-spisy#vaclava-vlcka-z-cenova-nauceni-ku-krali-vladislavi-kterak-se-maji-sikovati-jizdni-pesi-i-vozy',
        permanent: true,
      },
      {
        source: '/en/military-order-of-vaclav-vlcek-of-cenov',
        destination:
          '/en/czech-military-orders-and-writings#vaclav-vlcek-of-cenov-handbook-to-king-vladislaus-how-to-make-formations-of-cavalry-infantry-and-wagons',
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
