import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { KtozJsuBoziBojovnici } from '../../components/Articles/cz/rady/KtozJsuBoziBojovnici'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Ktož jsú boží bojovníci"
      image="battle_of_orsha.jpg"
      description="Ktož jsú boží bojovníci – husitský bojový chorál z Jistebnického kancionálu, první zapsaný český vojenský řád"
    />
    <Container>
      <Row>
        <Col className="text">
          <KtozJsuBoziBojovnici />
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
      en: '/czech-military-orders-and-writings/ye-who-are-warriors-of-god',
      de: '/boehmische-militaerordnungen/ihr-die-ihr-gottes-krieger-seid',
      it: '/ordinanze-militari-ceche/voi-che-siete-guerrieri-di-dio',
    },
  },
})

export default Page
