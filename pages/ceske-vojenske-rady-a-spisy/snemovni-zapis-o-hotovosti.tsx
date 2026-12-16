import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { SnemovniZapisOHotovostiVerejne } from '../../components/Articles/cz/rady/SnemovniZapisOHotovostiVerejne'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Sněmovní zápis o hotovosti veřejné z roku 1470"
      image="battle_of_orsha.jpg"
      description="Sněmovní zápis o hotovosti veřejné v krajích ze dne 14. března 1470 – kolik pěších, jízdy a vozů má postavit který kraj"
    />
    <Container>
      <Row>
        <Col className="text">
          <SnemovniZapisOHotovostiVerejne />
          <Sources />
          <Payment />
        </Col>
      </Row>
    </Container>
  </>
)

export const getStaticProps = () => ({
  props: {
    lang: LANG_CS,
    dest: {
      en: '/czech-military-orders-and-writings/bohemian-diets-protocol-1470',
      de: '/boehmische-militaerordnungen/landtagsbeschluss-1470',
      it: '/ordinanze-militari-ceche/protocollo-della-dieta-boema-1470',
    },
  },
})

export default Page
