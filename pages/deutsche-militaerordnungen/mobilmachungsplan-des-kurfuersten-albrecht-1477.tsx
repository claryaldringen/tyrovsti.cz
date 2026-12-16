import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { MobilmachungsplanKurfuerstAlbrecht1477 } from '../../components/Articles/de/ordnungen/MobilmachungsplanKurfuerstAlbrecht1477'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Mobilmachungsplan des Kurfürsten Albrecht von 1477"
      image="husite.jpg"
      description="Mobilmachungsplan des Kurfürsten Albrecht Achilles von 1477 – Antwort an die brandenburgische Gesandtschaft im Glogauer Erbfolgestreit"
    />
    <Container>
      <Row>
        <Col className="text">
          <MobilmachungsplanKurfuerstAlbrecht1477 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/mobilizacni-plan-kurfirsta-albrechta-1477',
      en: '/german-military-orders-and-writings/elector-albrechts-mobilisation-plan-1477',
      it: '/ordinanze-militari-tedesche/piano-di-mobilitazione-dell-elettore-albrecht-1477',
    },
  },
})

export default Page
