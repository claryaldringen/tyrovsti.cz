import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { VaclavVlcekOfCenovHandbook } from '../../components/Articles/en/orders/VaclavVlcekOfCenovHandbook'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Handbook of Václav Vlček of Čenov"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="Václav Vlček of Čenov's handbook to King Vladislaus on how to make formations of cavalry, infantry and wagons"
    />
    <Container>
      <Row>
        <Col className="text">
          <VaclavVlcekOfCenovHandbook />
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
      cs: '/ceske-vojenske-rady-a-spisy/nauceni-vaclava-vlcka-z-cenova',
      de: '/boehmische-militaerordnungen/handbuch-des-vaclav-vlcek-von-cenov',
      it: '/ordinanze-militari-ceche/manuale-di-vaclav-vlcek-di-cenov',
    },
  },
})

export default Page
