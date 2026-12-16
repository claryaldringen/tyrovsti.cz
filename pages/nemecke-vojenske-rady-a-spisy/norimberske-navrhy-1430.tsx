import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { NavrhyNorimberske1430 } from '../../components/Articles/cz/rady/NavrhyNorimberske1430'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Norimberské návrhy z doby kolem roku 1430"
      image="husite.jpg"
      description="Norimberské návrhy pro šikování vozů z doby kolem roku 1430 – jak zřídit vozovou hradbu pro tažení do Čech"
    />
    <Container>
      <Row>
        <Col className="text">
          <NavrhyNorimberske1430 />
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
      en: '/german-military-orders-and-writings/nuremberg-proposals-1430',
      de: '/deutsche-militaerordnungen/nuernberger-vorschlaege-1430',
      it: '/ordinanze-militari-tedesche/proposte-di-norimberga-1430',
    },
  },
})

export default Page
