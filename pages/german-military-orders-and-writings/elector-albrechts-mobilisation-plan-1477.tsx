import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { ElectorAlbrechtsMobilisationPlan1477 } from '../../components/Articles/en/orders/ElectorAlbrechtsMobilisationPlan1477'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Mobilisation Plan of Elector Albrecht of 1477"
      image="husite.jpg"
      description="Mobilisation plan of Elector Albrecht Achilles of 1477 – reply to the Brandenburg embassy during the Glogau succession dispute"
    />
    <Container>
      <Row>
        <Col className="text">
          <ElectorAlbrechtsMobilisationPlan1477 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/mobilizacni-plan-kurfirsta-albrechta-1477',
      de: '/deutsche-militaerordnungen/mobilmachungsplan-des-kurfuersten-albrecht-1477',
      it: '/ordinanze-militari-tedesche/piano-di-mobilitazione-dell-elettore-albrecht-1477',
    },
  },
})

export default Page
