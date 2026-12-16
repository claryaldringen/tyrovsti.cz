import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { FrankfurtWagonOrder } from '../../components/Articles/en/orders/FrankfurtWagonOrder'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Frankfurt Wagon Order of 1444"
      image="husite.jpg"
      description="The so-called Frankfurt wagon order of 1444 – enclosure to the circular of Louis IV, Count Palatine, on the wagon fort against the Armagnacs"
    />
    <Container>
      <Row>
        <Col className="text">
          <FrankfurtWagonOrder />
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
      cs: '/nemecke-vojenske-rady-a-spisy/vozovy-rad-frankfurtsky',
      de: '/deutsche-militaerordnungen/frankfurter-wagenordnung',
      it: '/ordinanze-militari-tedesche/ordinanza-dei-carri-di-francoforte',
    },
  },
})

export default Page
