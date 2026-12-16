import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { GrottkauAgreement } from '../../components/Articles/en/orders/GrottkauAgreement'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Grottkau Agreement"
      image="husite.jpg"
      description="Agreement of the Silesian princes, vassals and towns at Grottkau (1421 or 1427) – defence of Silesia against the Hussites, wagons and guns"
    />
    <Container>
      <Row>
        <Col className="text">
          <GrottkauAgreement />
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
      cs: '/nemecke-vojenske-rady-a-spisy/umluva-v-grotkove',
      de: '/deutsche-militaerordnungen/einung-zu-grottkau',
      it: '/ordinanze-militari-tedesche/accordo-di-grottkau',
    },
  },
})

export default Page
