import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { FrankfurterBeschluss1427 } from '../../components/Articles/de/ordnungen/FrankfurterBeschluss1427'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Frankfurter Beschluss von 1427"
      image="husite.jpg"
      description="Beschluss der Reichsstände zu Frankfurt vom Frühjahr 1427 – Feldzug nach Böhmen von vier Seiten und Verteilung der Büchsen"
    />
    <Container>
      <Row>
        <Col className="text">
          <FrankfurterBeschluss1427 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/usneseni-frankfurtske-1427',
      en: '/german-military-orders-and-writings/frankfurt-resolution-1427',
      it: '/ordinanze-militari-tedesche/risoluzione-di-francoforte-1427',
    },
  },
})

export default Page
