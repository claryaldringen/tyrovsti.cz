import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { VaclavVlceksHandbuch } from '../../components/Articles/de/ordnungen/VaclavVlceksHandbuch'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Handbuch des Václav Vlček von Čenov"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="Václav Vlčeks von Čenov Handbuch für König Vladislav, wie man Formationen von Reiterei, Fußvolk und Wagen aufstellt"
    />
    <Container>
      <Row>
        <Col className="text">
          <VaclavVlceksHandbuch />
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
      cs: '/ceske-vojenske-rady-a-spisy/nauceni-vaclava-vlcka-z-cenova',
      en: '/czech-military-orders-and-writings/handbook-of-vaclav-vlcek-of-cenov',
      it: '/ordinanze-militari-ceche/manuale-di-vaclav-vlcek-di-cenov',
    },
  },
})

export default Page
