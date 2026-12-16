import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { NorimberskyRadVozovy } from '../../components/Articles/cz/rady/NorimberskyRadVozovy'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Norimberský řád vozový z roku 1450"
      image="husite.jpg"
      description="Norimberský řád vozový z roku 1450 – soupis vozů, pušek a výstroje norimberské vozové hradby"
    />
    <Container>
      <Row>
        <Col className="text">
          <NorimberskyRadVozovy />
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
      en: '/german-military-orders-and-writings/nuremberg-wagon-order',
      de: '/deutsche-militaerordnungen/nuernberger-wagenordnung',
      it: '/ordinanze-militari-tedesche/ordinanza-dei-carri-di-norimberga',
    },
  },
})

export default Page
