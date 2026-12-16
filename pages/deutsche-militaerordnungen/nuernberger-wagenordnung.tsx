import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { NuernbergerWagenordnung } from '../../components/Articles/de/ordnungen/NuernbergerWagenordnung'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Nürnberger Wagenordnung von 1450"
      image="husite.jpg"
      description="Nürnberger Wagenordnung von 1450 – Verzeichnis der Wagen, Büchsen und Ausrüstung der Nürnberger Wagenburg"
    />
    <Container>
      <Row>
        <Col className="text">
          <NuernbergerWagenordnung />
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
      cs: '/nemecke-vojenske-rady-a-spisy/norimbersky-rad-vozovy',
      en: '/german-military-orders-and-writings/nuremberg-wagon-order',
      it: '/ordinanze-militari-tedesche/ordinanza-dei-carri-di-norimberga',
    },
  },
})

export default Page
