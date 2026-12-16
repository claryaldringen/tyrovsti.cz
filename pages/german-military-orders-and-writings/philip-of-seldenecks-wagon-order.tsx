import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { PhilipOfSeldenecksWagonOrder } from '../../components/Articles/en/orders/PhilipOfSeldenecksWagonOrder'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Wagon Order of Philip of Seldeneck"
      image="husite.jpg"
      description="The so-called wagon order of Philip of Seldeneck, late 15th century – wagon fort order from the codex Cod. Durlach 18"
    />
    <Container>
      <Row>
        <Col className="text">
          <PhilipOfSeldenecksWagonOrder />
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
      cs: '/nemecke-vojenske-rady-a-spisy/filipa-seldenecka-rad-vozovy',
      de: '/deutsche-militaerordnungen/wagenordnung-philipps-von-seldeneck',
      it: '/ordinanze-militari-tedesche/ordinanza-dei-carri-di-seldeneck',
    },
  },
})

export default Page
