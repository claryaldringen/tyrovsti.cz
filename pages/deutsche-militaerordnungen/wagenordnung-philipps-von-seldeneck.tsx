import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { PhilippVonSeldeneckWagenordnung } from '../../components/Articles/de/ordnungen/PhilippVonSeldeneckWagenordnung'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Wagenordnung Philipps von Seldeneck"
      image="husite.jpg"
      description="Die sogenannte Wagenordnung Philipps von Seldeneck, Ende des 15. Jahrhunderts – Wagenburgordnung aus dem Kodex Cod. Durlach 18"
    />
    <Container>
      <Row>
        <Col className="text">
          <PhilippVonSeldeneckWagenordnung />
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
      cs: '/nemecke-vojenske-rady-a-spisy/filipa-seldenecka-rad-vozovy',
      en: '/german-military-orders-and-writings/philip-of-seldenecks-wagon-order',
      it: '/ordinanze-militari-tedesche/ordinanza-dei-carri-di-seldeneck',
    },
  },
})

export default Page
