import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { ZizkasOrder } from '../../components/Articles/en/orders/ZizkasOrder'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Žižka's Military Order"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="The so-called Žižka's military order – disciplinary code of Žižka's East Bohemian union of 1423"
    />
    <Container>
      <Row>
        <Col className="text">
          <ZizkasOrder />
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
      cs: '/ceske-vojenske-rady-a-spisy/zizkuv-vojensky-rad',
      de: '/boehmische-militaerordnungen/zizka-militaerordnung',
      it: '/ordinanze-militari-ceche/ordinanza-militare-di-zizka',
    },
  },
})

export default Page
