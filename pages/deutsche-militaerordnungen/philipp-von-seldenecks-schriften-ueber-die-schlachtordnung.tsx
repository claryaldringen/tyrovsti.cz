import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { PhilippVonSeldenecksSchriftenUeberDieSchlachtordnung } from '../../components/Articles/de/ordnungen/PhilippVonSeldenecksSchriftenUeberDieSchlachtordnung'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Philipp von Seldenecks Schriften über die Schlachtordnung"
      image="husite.jpg"
      description="Philipp von Seldenecks Schriften über die Schlachtordnung, Ende des 15. Jahrhunderts – Ordnung der Fußknechte zur Feldschlacht und Brief an den Sohn Friedrich"
    />
    <Container>
      <Row>
        <Col className="text">
          <PhilippVonSeldenecksSchriftenUeberDieSchlachtordnung />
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
      cs: '/nemecke-vojenske-rady-a-spisy/filipa-seldenecka-spisy-o-sikovani-vojsk',
      en: '/german-military-orders-and-writings/philip-of-seldenecks-writings-on-battle-order',
      it: '/ordinanze-militari-tedesche/scritti-di-seldeneck-sull-ordinamento-delle-truppe',
    },
  },
})

export default Page
