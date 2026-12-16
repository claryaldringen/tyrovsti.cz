import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { ScrittiDiSeldeneckSullOrdinamentoDelleTruppe } from '../../components/Articles/it/ordinanze/ScrittiDiSeldeneckSullOrdinamentoDelleTruppe'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Scritti di Filippo di Seldeneck sull'ordinamento delle truppe"
      image="husite.jpg"
      description="Gli scritti di Filippo di Seldeneck sull'ordinamento delle truppe, fine del XV secolo – ordinanza dei fanti per la battaglia campale e lettera al figlio Federico"
    />
    <Container>
      <Row>
        <Col className="text">
          <ScrittiDiSeldeneckSullOrdinamentoDelleTruppe />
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
      cs: '/nemecke-vojenske-rady-a-spisy/filipa-seldenecka-spisy-o-sikovani-vojsk',
      en: '/german-military-orders-and-writings/philip-of-seldenecks-writings-on-battle-order',
      de: '/deutsche-militaerordnungen/philipp-von-seldenecks-schriften-ueber-die-schlachtordnung',
    },
  },
})

export default Page
