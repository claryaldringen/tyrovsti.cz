import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { OrdnungUndEideDerEidgenossen } from '../../components/Articles/de/ordnungen/OrdnungUndEideDerEidgenossen'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Ordnung und Eide der Eidgenossen"
      image="husite.jpg"
      description="Ordnung und Eide der Eidgenossen und der Eid der Knechte aus Seldenecks Kodex – Disziplin im Heer und Soldsätze"
    />
    <Container>
      <Row>
        <Col className="text">
          <OrdnungUndEideDerEidgenossen />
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
      cs: '/nemecke-vojenske-rady-a-spisy/rad-a-prisahy-svycarskych-sprisezencu',
      en: '/german-military-orders-and-writings/order-and-oaths-of-the-swiss-confederates',
      it: '/ordinanze-militari-tedesche/ordinanza-e-giuramenti-dei-confederati-svizzeri',
    },
  },
})

export default Page
