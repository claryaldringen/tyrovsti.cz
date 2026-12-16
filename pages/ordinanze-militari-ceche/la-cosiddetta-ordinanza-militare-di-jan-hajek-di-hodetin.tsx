import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { OrdinanzaDiHodetin } from '../../components/Articles/it/ordinanze/OrdinanzaDiHodetin'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Ordinanza militare di Jan Hájek di Hodětín"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="La cosiddetta ordinanza militare di Jan Hájek di Hodětín – ordinanza militare hussita con una descrizione dettagliata del forte dei carri"
    />
    <Container>
      <Row>
        <Col className="text">
          <OrdinanzaDiHodetin />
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
      cs: '/ceske-vojenske-rady-a-spisy/jana-hajka-z-hodetina-rad-vojensky',
      en: '/czech-military-orders-and-writings/the-so-called-military-order-of-jan-hajek-of-hodetin',
      de: '/boehmische-militaerordnungen/militaerordnung-des-jan-hajek-von-hodetin',
    },
  },
})

export default Page
