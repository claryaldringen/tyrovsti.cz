import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { OrderAndOathsOfTheSwissConfederates } from '../../components/Articles/en/orders/OrderAndOathsOfTheSwissConfederates'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Order and Oaths of the Swiss Confederates"
      image="husite.jpg"
      description="The order and oaths of the Swiss Confederates and the soldiers' oath from Seldeneck's codex – discipline in the army and rates of pay"
    />
    <Container>
      <Row>
        <Col className="text">
          <OrderAndOathsOfTheSwissConfederates />
          <Sources />
          <Payment />
        </Col>
      </Row>
    </Container>
  </>
)

export const getStaticProps = () => ({
  props: {
    lang: LANG_EN,
    dest: {
      cs: '/nemecke-vojenske-rady-a-spisy/rad-a-prisahy-svycarskych-sprisezencu',
      de: '/deutsche-militaerordnungen/ordnung-und-eide-der-eidgenossen',
      it: '/ordinanze-militari-tedesche/ordinanza-e-giuramenti-dei-confederati-svizzeri',
    },
  },
})

export default Page
