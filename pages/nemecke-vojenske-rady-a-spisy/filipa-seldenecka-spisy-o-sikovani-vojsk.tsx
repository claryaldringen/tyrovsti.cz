import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { FilipaSeldeneckaSpisyOSikovaniVojsk } from '../../components/Articles/cz/rady/FilipaSeldeneckaSpisyOSikovaniVojsk'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Spisy Filipa Seldenecka o šikování vojsk"
      image="husite.jpg"
      description="Filipa Seldenecka spisy o šikování vojsk z konce 15. století – řád pěších pacholků k polní bitvě a list synovi Fridrichovi"
    />
    <Container>
      <Row>
        <Col className="text">
          <FilipaSeldeneckaSpisyOSikovaniVojsk />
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
      en: '/german-military-orders-and-writings/philip-of-seldenecks-writings-on-battle-order',
      de: '/deutsche-militaerordnungen/philipp-von-seldenecks-schriften-ueber-die-schlachtordnung',
      it: '/ordinanze-militari-tedesche/scritti-di-seldeneck-sull-ordinamento-delle-truppe',
    },
  },
})

export default Page
