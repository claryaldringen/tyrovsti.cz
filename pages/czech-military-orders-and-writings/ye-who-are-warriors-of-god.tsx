import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { YeWhoAreWarriorsOfGod } from '../../components/Articles/en/orders/YeWhoAreWarriorsOfGod'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Ye Who Are Warriors of God"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="Ye Who Are Warriors of God – Hussite battle hymn from the Hymnal of Jistebnice, the first written Czech military order"
    />
    <Container>
      <Row>
        <Col className="text">
          <YeWhoAreWarriorsOfGod />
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
      cs: '/ceske-vojenske-rady-a-spisy/ktoz-jsu-bozi-bojovnici',
      de: '/boehmische-militaerordnungen/ihr-die-ihr-gottes-krieger-seid',
      it: '/ordinanze-militari-ceche/voi-che-siete-guerrieri-di-dio',
    },
  },
})

export default Page
