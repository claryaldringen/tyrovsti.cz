import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { ManualeVaclavVlcek } from '../../components/Articles/it/ordinanze/ManualeVaclavVlcek'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Manuale di Václav Vlček di Čenov"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="Manuale di Václav Vlček di Čenov per il re Vladislao, su come disporre le formazioni di cavalleria, fanteria e carri"
    />
    <Container>
      <Row>
        <Col className="text">
          <ManualeVaclavVlcek />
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
      cs: '/ceske-vojenske-rady-a-spisy/nauceni-vaclava-vlcka-z-cenova',
      en: '/czech-military-orders-and-writings/handbook-of-vaclav-vlcek-of-cenov',
      de: '/boehmische-militaerordnungen/handbuch-des-vaclav-vlcek-von-cenov',
    },
  },
})

export default Page
