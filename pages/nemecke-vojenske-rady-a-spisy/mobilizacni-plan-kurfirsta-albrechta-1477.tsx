import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { MobilizacniPlanKurfirstaAlbrechta1477 } from '../../components/Articles/cz/rady/MobilizacniPlanKurfirstaAlbrechta1477'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Mobilizační plán kurfiřta Albrechta z roku 1477"
      image="husite.jpg"
      description="Mobilizační plán kurfiřta Albrechta Achilla z roku 1477 – odpověď braniborskému poselstvu za hlohovského dědického sporu"
    />
    <Container>
      <Row>
        <Col className="text">
          <MobilizacniPlanKurfirstaAlbrechta1477 />
          <Sources />
          <Payment />
        </Col>
      </Row>
    </Container>
  </>
)

export const getStaticProps = () => ({
  props: {
    lang: LANG_CS,
    dest: {
      en: '/german-military-orders-and-writings/elector-albrechts-mobilisation-plan-1477',
      de: '/deutsche-militaerordnungen/mobilmachungsplan-des-kurfuersten-albrecht-1477',
      it: '/ordinanze-militari-tedesche/piano-di-mobilitazione-dell-elettore-albrecht-1477',
    },
  },
})

export default Page
