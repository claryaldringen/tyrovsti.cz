import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { HodetinuvRad } from '../../components/Articles/cz/rady/HodetinuvRad'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Řád vojenský Jana Hájka z Hodětína"
      image="battle_of_orsha.jpg"
      description="Tzv. Jana Hájka z Hodětína řád vojenský – husitský vojenský řád s podrobným popisem práce s vozovou hradbou"
    />
    <Container>
      <Row>
        <Col className="text">
          <HodetinuvRad />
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
      en: '/czech-military-orders-and-writings/the-so-called-military-order-of-jan-hajek-of-hodetin',
      de: '/boehmische-militaerordnungen/militaerordnung-des-jan-hajek-von-hodetin',
      it: '/ordinanze-militari-ceche/la-cosiddetta-ordinanza-militare-di-jan-hajek-di-hodetin',
    },
  },
})

export default Page
