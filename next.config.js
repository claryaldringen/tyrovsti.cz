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
    return [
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
    ]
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
