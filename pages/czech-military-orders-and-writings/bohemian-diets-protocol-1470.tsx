import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { TheBohemianDietsProtocol } from '../../components/Articles/en/orders/TheBohemianDietsProtocol'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="The Bohemian Diet's Protocol of 1470"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="The Bohemian Diet's protocol of 14 March 1470 – contingents of infantry, cavalry and wagons for each region"
    />
    <Container>
      <Row>
        <Col className="text">
          <TheBohemianDietsProtocol />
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
      cs: '/ceske-vojenske-rady-a-spisy/snemovni-zapis-o-hotovosti',
      de: '/boehmische-militaerordnungen/landtagsbeschluss-1470',
      it: '/ordinanze-militari-ceche/protocollo-della-dieta-boema-1470',
    },
  },
})

export default Page
