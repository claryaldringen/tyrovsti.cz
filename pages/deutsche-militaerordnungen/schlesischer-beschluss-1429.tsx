import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { SchlesischerBeschluss1429 } from '../../components/Articles/de/ordnungen/SchlesischerBeschluss1429'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Schlesischer Beschluss von 1429"
      image="husite.jpg"
      description="Schlesischer Beschluss über die Aufstellung der Wagen vom Mai 1429 – Wagenburgordnung König Sigismunds und der schlesischen Fürsten"
    />
    <Container>
      <Row>
        <Col className="text">
          <SchlesischerBeschluss1429 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/usneseni-slezske-1429',
      en: '/german-military-orders-and-writings/silesian-resolution-1429',
      it: '/ordinanze-militari-tedesche/risoluzione-slesiana-1429',
    },
  },
})

export default Page
