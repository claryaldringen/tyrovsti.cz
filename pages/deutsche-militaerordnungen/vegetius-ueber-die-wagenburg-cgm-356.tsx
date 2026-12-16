import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { VegetiusUeberDieWagenburgCgm356 } from '../../components/Articles/de/ordnungen/VegetiusUeberDieWagenburgCgm356'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Vegetius über die Wagenburg"
      image="husite.jpg"
      description="Vegetius über die Wagenburg aus der Handschrift Cgm 356, Ende des 15. Jahrhunderts – die Wagenburg nach Vegetius’ Epitoma rei militaris"
    />
    <Container>
      <Row>
        <Col className="text">
          <VegetiusUeberDieWagenburgCgm356 />
          <Sources />
          <Payment />
        </Col>
      </Row>
    </Container>
  </>
)

export const getStaticProps = () => ({
  props: {
    lang: LANG_DE,
    dest: {
      cs: '/nemecke-vojenske-rady-a-spisy/vegetius-o-vozove-hradbe-cgm-356',
      en: '/german-military-orders-and-writings/vegetius-on-the-wagon-fort-cgm-356',
      it: '/ordinanze-militari-tedesche/vegezio-sul-forte-dei-carri-cgm-356',
    },
  },
})

export default Page
