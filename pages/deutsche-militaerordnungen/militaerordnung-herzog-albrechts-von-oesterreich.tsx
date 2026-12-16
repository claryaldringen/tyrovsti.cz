import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { OrdnungHerzogAlbrechtsVonOesterreich } from '../../components/Articles/de/ordnungen/OrdnungHerzogAlbrechtsVonOesterreich'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Militärordnung Herzog Albrechts von Österreich"
      image="husite.jpg"
      description="Militärordnung Herzog Albrechts von Österreich, wohl vom 28. April 1431 – Vereinbarung des Herzogs mit den Ständen seines Landes gegen die Hussiten"
    />
    <Container>
      <Row>
        <Col className="text">
          <OrdnungHerzogAlbrechtsVonOesterreich />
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
      cs: '/nemecke-vojenske-rady-a-spisy/rad-vojensky-vevody-albrechta-rakouskeho',
      en: '/german-military-orders-and-writings/duke-albrecht-of-austrias-military-order',
      it: '/ordinanze-militari-tedesche/ordinanza-militare-del-duca-albrecht-d-austria',
    },
  },
})

export default Page
