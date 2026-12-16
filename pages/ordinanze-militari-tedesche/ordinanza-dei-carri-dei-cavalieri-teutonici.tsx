import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { OrdinanzaCarriCavalieriTedeschi } from '../../components/Articles/it/ordinanze/OrdinanzaCarriCavalieriTedeschi'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Ordinanza dei carri dei Cavalieri Teutonici"
      image="husite.jpg"
      description="Ordinanza dei carri dei Cavalieri Teutonici del 19 aprile 1433 – descrizione dei trenta carri da guerra che Danzica doveva fornire"
    />
    <Container>
      <Row>
        <Col className="text">
          <OrdinanzaCarriCavalieriTedeschi />
          <Sources />
          <Payment />
        </Col>
      </Row>
    </Container>
  </>
)

export const getStaticProps = () => ({
  props: {
    lang: LANG_IT,
    dest: {
      cs: '/nemecke-vojenske-rady-a-spisy/rad-vozovy-rytiru-nemeckych',
      en: '/german-military-orders-and-writings/wagon-order-of-german-knights',
      de: '/deutsche-militaerordnungen/wagenordnung-des-deutschen-ordens',
    },
  },
})

export default Page
