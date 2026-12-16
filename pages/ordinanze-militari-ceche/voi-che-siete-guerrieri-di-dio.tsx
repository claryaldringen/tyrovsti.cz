import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { VoiCheSieteGuerrieriDiDio } from '../../components/Articles/it/ordinanze/VoiCheSieteGuerrieriDiDio'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Voi che siete guerrieri di Dio"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="Voi che siete guerrieri di Dio – canto di battaglia hussita dall'Innario di Jistebnice, la prima ordinanza militare ceca scritta"
    />
    <Container>
      <Row>
        <Col className="text">
          <VoiCheSieteGuerrieriDiDio />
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
      cs: '/ceske-vojenske-rady-a-spisy/ktoz-jsu-bozi-bojovnici',
      en: '/czech-military-orders-and-writings/ye-who-are-warriors-of-god',
      de: '/boehmische-militaerordnungen/ihr-die-ihr-gottes-krieger-seid',
    },
  },
})

export default Page
