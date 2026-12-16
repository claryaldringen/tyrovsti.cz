import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { IhrDieIhrGottesKriegerSeid } from '../../components/Articles/de/ordnungen/IhrDieIhrGottesKriegerSeid'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Ihr, die ihr Gottes Krieger seid"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="Ihr, die ihr Gottes Krieger seid – hussitischer Schlachtgesang aus dem Jistebnicer Gesangbuch, die erste schriftliche böhmische Militärordnung"
    />
    <Container>
      <Row>
        <Col className="text">
          <IhrDieIhrGottesKriegerSeid />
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
      cs: '/ceske-vojenske-rady-a-spisy/ktoz-jsu-bozi-bojovnici',
      en: '/czech-military-orders-and-writings/ye-who-are-warriors-of-god',
      it: '/ordinanze-militari-ceche/voi-che-siete-guerrieri-di-dio',
    },
  },
})

export default Page
