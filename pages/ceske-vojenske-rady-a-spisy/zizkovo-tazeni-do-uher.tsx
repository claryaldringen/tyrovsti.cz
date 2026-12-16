import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { ZizkovoTazeniDoUher } from '../../components/Articles/cz/rady/ZizkovoTazeniDoUher'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Žižkovo tažení do Uher"
      image="battle_of_orsha.jpg"
      description="Žižkovo vojenské tažení do Uher roku 1423 podle vyprávění ze Starých letopisů českých"
    />
    <Container>
      <Row>
        <Col className="text">
          <ZizkovoTazeniDoUher />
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
      en: '/czech-military-orders-and-writings/zizkas-military-campaign-to-hungary',
      de: '/boehmische-militaerordnungen/zizkas-feldzug-nach-ungarn',
      it: '/ordinanze-militari-ceche/campagna-di-zizka-in-ungheria',
    },
  },
})

export default Page
