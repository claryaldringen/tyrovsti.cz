import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { IstruzioneDifesaCarri } from '../../components/Articles/it/ordinanze/IstruzioneDifesaCarri'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Istruzione del margravio Albrecht del 1475"
      image="husite.jpg"
      description="Istruzione del margravio Albrecht del 1475 sulla difesa del forte dei carri – schieramento dell'esercito imperiale per la battaglia presso Neuss"
    />
    <Container>
      <Row>
        <Col className="text">
          <IstruzioneDifesaCarri />
          <Sources />
          <Payment />
        </Col>
      </Row>
    </Container>
  </>
)

export const getStaticProps = () => ({
  props: {
    lang: LANG_IT,
    dest: {
      cs: '/nemecke-vojenske-rady-a-spisy/instrukce-markrabi-albrechta-o-hajeni-vozoveho-siku',
      en: '/german-military-orders-and-writings/margraves-instruction-on-defending-the-wagon-fort',
      de: '/deutsche-militaerordnungen/instruktion-zur-verteidigung-der-wagenburg',
    },
  },
})

export default Page
