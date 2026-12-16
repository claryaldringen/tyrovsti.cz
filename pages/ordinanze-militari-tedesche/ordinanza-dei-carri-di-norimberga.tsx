import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { OrdinanzaCarriNorimberga } from '../../components/Articles/it/ordinanze/OrdinanzaCarriNorimberga'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Ordinanza dei carri di Norimberga del 1450"
      image="husite.jpg"
      description="Ordinanza dei carri di Norimberga del 1450 – elenco dei carri, delle bocche da fuoco e dell'equipaggiamento del forte dei carri di Norimberga"
    />
    <Container>
      <Row>
        <Col className="text">
          <OrdinanzaCarriNorimberga />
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
      cs: '/nemecke-vojenske-rady-a-spisy/norimbersky-rad-vozovy',
      en: '/german-military-orders-and-writings/nuremberg-wagon-order',
      de: '/deutsche-militaerordnungen/nuernberger-wagenordnung',
    },
  },
})

export default Page
