import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { ZizkasMilitaryCampaignToHungary } from '../../components/Articles/en/orders/ZizkasMilitaryCampaignToHungary'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Žižka's Military Campaign to Hungary"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="Žižka's military campaign to Hungary in 1423 as told in the Old Czech Chronicles"
    />
    <Container>
      <Row>
        <Col className="text">
          <ZizkasMilitaryCampaignToHungary />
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
      cs: '/ceske-vojenske-rady-a-spisy/zizkovo-tazeni-do-uher',
      de: '/boehmische-militaerordnungen/zizkas-feldzug-nach-ungarn',
      it: '/ordinanze-militari-ceche/campagna-di-zizka-in-ungheria',
    },
  },
})

export default Page
