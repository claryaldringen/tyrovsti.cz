import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { WagenordnungDerDeutschenRitter } from '../../components/Articles/de/ordnungen/WagenordnungDerDeutschenRitter'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Wagenordnung des Deutschen Ordens"
      image="husite.jpg"
      description="Wagenordnung des Deutschen Ordens vom 19. April 1433 – Beschreibung der dreißig Streitwagen, die Danzig stellen sollte"
    />
    <Container>
      <Row>
        <Col className="text">
          <WagenordnungDerDeutschenRitter />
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
      cs: '/nemecke-vojenske-rady-a-spisy/rad-vozovy-rytiru-nemeckych',
      en: '/german-military-orders-and-writings/wagon-order-of-german-knights',
      it: '/ordinanze-militari-tedesche/ordinanza-dei-carri-dei-cavalieri-teutonici',
    },
  },
})

export default Page
