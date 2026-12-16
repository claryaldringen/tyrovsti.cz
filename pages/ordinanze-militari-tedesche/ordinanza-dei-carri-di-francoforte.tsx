import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { OrdinanzaCarriFrancoforte } from '../../components/Articles/it/ordinanze/OrdinanzaCarriFrancoforte'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Ordinanza dei carri di Francoforte del 1444"
      image="husite.jpg"
      description="La cosiddetta ordinanza dei carri di Francoforte del 1444 – allegato alla circolare del conte palatino Ludovico IV sul forte dei carri contro gli Armagnacchi"
    />
    <Container>
      <Row>
        <Col className="text">
          <OrdinanzaCarriFrancoforte />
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
      cs: '/nemecke-vojenske-rady-a-spisy/vozovy-rad-frankfurtsky',
      en: '/german-military-orders-and-writings/frankfurt-wagon-order',
      de: '/deutsche-militaerordnungen/frankfurter-wagenordnung',
    },
  },
})

export default Page
