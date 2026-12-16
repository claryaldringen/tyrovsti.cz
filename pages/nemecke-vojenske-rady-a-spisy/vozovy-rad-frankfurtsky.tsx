import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { VozovyRadFrankfurtsky } from '../../components/Articles/cz/rady/VozovyRadFrankfurtsky'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Vozový řád frankfurtský z roku 1444"
      image="husite.jpg"
      description="Tzv. vozový řád frankfurtský z roku 1444 – příloha oběžníku falckraběte Ludvíka IV. o vozové hradbě proti Armaňakům"
    />
    <Container>
      <Row>
        <Col className="text">
          <VozovyRadFrankfurtsky />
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
      en: '/german-military-orders-and-writings/frankfurt-wagon-order',
      de: '/deutsche-militaerordnungen/frankfurter-wagenordnung',
      it: '/ordinanze-militari-tedesche/ordinanza-dei-carri-di-francoforte',
    },
  },
})

export default Page
