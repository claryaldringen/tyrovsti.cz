import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { InstruktionVerteidigung } from '../../components/Articles/de/ordnungen/InstruktionVerteidigung'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Instruktion des Markgrafen Albrecht von 1475"
      image="husite.jpg"
      description="Instruktion des Markgrafen Albrecht von 1475 zur Verteidigung der Wagenburg – Aufstellung des Reichsheeres zum Kampf bei Neuss"
    />
    <Container>
      <Row>
        <Col className="text">
          <InstruktionVerteidigung />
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
      cs: '/nemecke-vojenske-rady-a-spisy/instrukce-markrabi-albrechta-o-hajeni-vozoveho-siku',
      en: '/german-military-orders-and-writings/margraves-instruction-on-defending-the-wagon-fort',
      it: '/ordinanze-militari-tedesche/istruzione-del-margravio-sulla-difesa-del-forte-dei-carri',
    },
  },
})

export default Page
