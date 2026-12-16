import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { VegetiusOnTheWagonFortCgm356 } from '../../components/Articles/en/orders/VegetiusOnTheWagonFortCgm356'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Vegetius on the Wagon Fort"
      image="husite.jpg"
      description="Vegetius on the wagon fort from manuscript Cgm 356, late 15th century – the wagon fort after Vegetius' Epitoma rei militaris"
    />
    <Container>
      <Row>
        <Col className="text">
          <VegetiusOnTheWagonFortCgm356 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/vegetius-o-vozove-hradbe-cgm-356',
      de: '/deutsche-militaerordnungen/vegetius-ueber-die-wagenburg-cgm-356',
      it: '/ordinanze-militari-tedesche/vegezio-sul-forte-dei-carri-cgm-356',
    },
  },
})

export default Page
