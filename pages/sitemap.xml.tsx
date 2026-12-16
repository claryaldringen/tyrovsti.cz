import { SITEMAP_STRANKY } from '../shared/sitemapStranky'
import type { GetServerSidePropsContext } from 'next'

// seznam stránek generuje scripts/sitemap.mjs z pages/ (yarn dev i yarn build)
const generateSiteMap = () =>
  `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     ${SITEMAP_STRANKY.map(
       (href) => `<url><loc>https://tyrovsti.cz${href}</loc></url>`
     ).join('')}
   </urlset>
 `

const Page = () => {
  // getServerSideProps will do the heavy lifting
}

export const getServerSideProps = ({ res }: GetServerSidePropsContext) => {
  res.setHeader('Content-Type', 'text/xml')
  // we send the XML to the browser
  res.write(generateSiteMap())
  res.end()

  return {
    props: {},
  }
}

export default Page
