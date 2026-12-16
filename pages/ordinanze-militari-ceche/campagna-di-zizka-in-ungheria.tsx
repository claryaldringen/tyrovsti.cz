import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { CampagnaDiZizkaInUngheria } from '../../components/Articles/it/ordinanze/CampagnaDiZizkaInUngheria'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="La campagna di Žižka in Ungheria"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="La campagna militare di Žižka in Ungheria nel 1423 secondo il resoconto delle Antiche Cronache Ceche"
    />
    <Container>
      <Row>
        <Col className="text">
          <CampagnaDiZizkaInUngheria />
          <Sources />
          <Payment />
        </Col>
      </Row>
    </Container>
  </>
)

export const getStaticProps = () => ({
  props: {
    lang: LANG_IT,
    dest: {
      cs: '/ceske-vojenske-rady-a-spisy/zizkovo-tazeni-do-uher',
      en: '/czech-military-orders-and-writings/zizkas-military-campaign-to-hungary',
      de: '/boehmische-militaerordnungen/zizkas-feldzug-nach-ungarn',
    },
  },
})

export default Page
