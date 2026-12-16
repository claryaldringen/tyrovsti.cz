import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { ZizkuvVojenskyRad } from '../../components/Articles/cz/rady/ZizkuvVojenskyRad'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Žižkův vojenský řád"
      image="battle_of_orsha.jpg"
      description="Tzv. Žižkův vojenský řád – kázeňský řád Žižkova východočeského svazu z roku 1423"
    />
    <Container>
      <Row>
        <Col className="text">
          <ZizkuvVojenskyRad />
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
      en: '/czech-military-orders-and-writings/the-so-called-zizkas-military-order',
      de: '/boehmische-militaerordnungen/zizka-militaerordnung',
      it: '/ordinanze-militari-ceche/ordinanza-militare-di-zizka',
    },
  },
})

export default Page
