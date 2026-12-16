import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { UmluvaVGrotkove } from '../../components/Articles/cz/rady/UmluvaVGrotkove'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Úmluva v Grotkově"
      image="husite.jpg"
      description="Úmluva slezských knížat, manů a měst v Grotkově (1421, nebo 1427) – obrana Slezska proti husitům, výbava vozů a rozpis pušek"
    />
    <Container>
      <Row>
        <Col className="text">
          <UmluvaVGrotkove />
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
      en: '/german-military-orders-and-writings/grottkau-agreement',
      de: '/deutsche-militaerordnungen/einung-zu-grottkau',
      it: '/ordinanze-militari-tedesche/accordo-di-grottkau',
    },
  },
})

export default Page
