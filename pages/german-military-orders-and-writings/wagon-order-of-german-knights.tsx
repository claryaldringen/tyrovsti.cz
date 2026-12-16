import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { WagonOrderOfGermanKnights } from '../../components/Articles/en/orders/WagonOrderOfGermanKnights'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Wagon Order of the Teutonic Knights"
      image="husite.jpg"
      description="Wagon order of the Teutonic Knights of 19 April 1433 – description of the thirty war wagons Danzig was to send"
    />
    <Container>
      <Row>
        <Col className="text">
          <WagonOrderOfGermanKnights />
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
      cs: '/nemecke-vojenske-rady-a-spisy/rad-vozovy-rytiru-nemeckych',
      de: '/deutsche-militaerordnungen/wagenordnung-des-deutschen-ordens',
      it: '/ordinanze-militari-tedesche/ordinanza-dei-carri-dei-cavalieri-teutonici',
    },
  },
})

export default Page
