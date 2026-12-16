import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { OrdinanzaCarriSeldeneck } from '../../components/Articles/it/ordinanze/OrdinanzaCarriSeldeneck'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Ordinanza dei carri di Filippo di Seldeneck"
      image="husite.jpg"
      description="La cosiddetta ordinanza dei carri di Filippo di Seldeneck, fine del XV secolo – ordinanza del forte dei carri dal codice Cod. Durlach 18"
    />
    <Container>
      <Row>
        <Col className="text">
          <OrdinanzaCarriSeldeneck />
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
      cs: '/nemecke-vojenske-rady-a-spisy/filipa-seldenecka-rad-vozovy',
      en: '/german-military-orders-and-writings/philip-of-seldenecks-wagon-order',
      de: '/deutsche-militaerordnungen/wagenordnung-philipps-von-seldeneck',
    },
  },
})

export default Page
