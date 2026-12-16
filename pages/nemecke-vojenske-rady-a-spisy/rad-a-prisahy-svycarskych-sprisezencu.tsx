import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { RadAPrisahySvycarskychSprisezencu } from '../../components/Articles/cz/rady/RadAPrisahySvycarskychSprisezencu'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Řád a přísahy švýcarských spříseženců"
      image="husite.jpg"
      description="Řád a přísahy švýcarských spříseženců a přísaha pacholků ze Seldeneckova kodexu – kázeň ve vojsku a sazby žoldu"
    />
    <Container>
      <Row>
        <Col className="text">
          <RadAPrisahySvycarskychSprisezencu />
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
      en: '/german-military-orders-and-writings/order-and-oaths-of-the-swiss-confederates',
      de: '/deutsche-militaerordnungen/ordnung-und-eide-der-eidgenossen',
      it: '/ordinanze-militari-tedesche/ordinanza-e-giuramenti-dei-confederati-svizzeri',
    },
  },
})

export default Page
