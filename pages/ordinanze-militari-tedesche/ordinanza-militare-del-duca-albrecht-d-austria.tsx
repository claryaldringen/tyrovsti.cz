import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { OrdinanzaDucaAlbertoAustria } from '../../components/Articles/it/ordinanze/OrdinanzaDucaAlbertoAustria'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Ordinanza militare del duca Albrecht d'Austria"
      image="husite.jpg"
      description="Ordinanza militare del duca Albrecht d'Austria, probabilmente del 28 aprile 1431 – accordo del duca con gli stati del suo paese contro gli hussiti"
    />
    <Container>
      <Row>
        <Col className="text">
          <OrdinanzaDucaAlbertoAustria />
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
      cs: '/nemecke-vojenske-rady-a-spisy/rad-vojensky-vevody-albrechta-rakouskeho',
      en: '/german-military-orders-and-writings/duke-albrecht-of-austrias-military-order',
      de: '/deutsche-militaerordnungen/militaerordnung-herzog-albrechts-von-oesterreich',
    },
  },
})

export default Page
