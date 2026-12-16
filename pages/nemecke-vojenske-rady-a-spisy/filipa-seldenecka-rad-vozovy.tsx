import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { FilipaSeldeneckaRadVozovy } from '../../components/Articles/cz/rady/FilipaSeldeneckaRadVozovy'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Řád vozový Filipa Seldenecka"
      image="husite.jpg"
      description="Tzv. Filipa Seldenecka řád vozový z konce 15. století – řád vozové hradby z kodexu Cod. Durlach 18"
    />
    <Container>
      <Row>
        <Col className="text">
          <FilipaSeldeneckaRadVozovy />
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
      en: '/german-military-orders-and-writings/philip-of-seldenecks-wagon-order',
      de: '/deutsche-militaerordnungen/wagenordnung-philipps-von-seldeneck',
      it: '/ordinanze-militari-tedesche/ordinanza-dei-carri-di-seldeneck',
    },
  },
})

export default Page
