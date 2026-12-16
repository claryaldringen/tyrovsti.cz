import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { FrankfurterWagenordnung } from '../../components/Articles/de/ordnungen/FrankfurterWagenordnung'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Frankfurter Wagenordnung von 1444"
      image="husite.jpg"
      description="Die sogenannte Frankfurter Wagenordnung von 1444 – Beilage zum Rundschreiben des Pfalzgrafen Ludwig IV. über die Wagenburg gegen die Armagnaken"
    />
    <Container>
      <Row>
        <Col className="text">
          <FrankfurterWagenordnung />
          <Sources />
          <Payment />
        </Col>
      </Row>
    </Container>
  </>
)

export const getStaticProps = () => ({
  props: {
    lang: LANG_DE,
    dest: {
      cs: '/nemecke-vojenske-rady-a-spisy/vozovy-rad-frankfurtsky',
      en: '/german-military-orders-and-writings/frankfurt-wagon-order',
      it: '/ordinanze-militari-tedesche/ordinanza-dei-carri-di-francoforte',
    },
  },
})

export default Page
