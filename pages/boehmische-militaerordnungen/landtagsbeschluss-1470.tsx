import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { BoehmischerLandtagsbeschluss } from '../../components/Articles/de/ordnungen/BoehmischerLandtagsbeschluss'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Landtagsbeschluss von 1470"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="Landtagsbeschluss vom 14. März 1470 – Kontingente an Fußvolk, Reiterei und Wagen für die einzelnen Kreise"
    />
    <Container>
      <Row>
        <Col className="text">
          <BoehmischerLandtagsbeschluss />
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
      cs: '/ceske-vojenske-rady-a-spisy/snemovni-zapis-o-hotovosti',
      en: '/czech-military-orders-and-writings/bohemian-diets-protocol-1470',
      it: '/ordinanze-militari-ceche/protocollo-della-dieta-boema-1470',
    },
  },
})

export default Page
