import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { PhilipOfSeldenecksWritingsOnBattleOrder } from '../../components/Articles/en/orders/PhilipOfSeldenecksWritingsOnBattleOrder'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Philip of Seldeneck's Writings on Battle Order"
      image="husite.jpg"
      description="Philip of Seldeneck's writings on battle order, late 15th century – infantry order for a field battle and a letter to his son Frederick"
    />
    <Container>
      <Row>
        <Col className="text">
          <PhilipOfSeldenecksWritingsOnBattleOrder />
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
      cs: '/nemecke-vojenske-rady-a-spisy/filipa-seldenecka-spisy-o-sikovani-vojsk',
      de: '/deutsche-militaerordnungen/philipp-von-seldenecks-schriften-ueber-die-schlachtordnung',
      it: '/ordinanze-militari-tedesche/scritti-di-seldeneck-sull-ordinamento-delle-truppe',
    },
  },
})

export default Page
