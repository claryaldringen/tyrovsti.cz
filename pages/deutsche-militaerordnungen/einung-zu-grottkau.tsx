import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { EinungZuGrottkau } from '../../components/Articles/de/ordnungen/EinungZuGrottkau'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Einung zu Grottkau"
      image="husite.jpg"
      description="Einung der schlesischen Fürsten, Mannen und Städte zu Grottkau (1421 oder 1427) – Verteidigung Schlesiens gegen die Hussiten, Wagen und Büchsen"
    />
    <Container>
      <Row>
        <Col className="text">
          <EinungZuGrottkau />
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
      cs: '/nemecke-vojenske-rady-a-spisy/umluva-v-grotkove',
      en: '/german-military-orders-and-writings/grottkau-agreement',
      it: '/ordinanze-militari-tedesche/accordo-di-grottkau',
    },
  },
})

export default Page
