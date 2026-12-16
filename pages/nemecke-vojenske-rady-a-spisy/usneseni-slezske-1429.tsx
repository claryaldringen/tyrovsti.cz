import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { UsneseniSlezske1429 } from '../../components/Articles/cz/rady/UsneseniSlezske1429'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Slezské usnesení z roku 1429"
      image="husite.jpg"
      description="Slezské usnesení o šikování vozů z května 1429 – řád vozových hradeb krále Zikmunda a slezských knížat"
    />
    <Container>
      <Row>
        <Col className="text">
          <UsneseniSlezske1429 />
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
      en: '/german-military-orders-and-writings/silesian-resolution-1429',
      de: '/deutsche-militaerordnungen/schlesischer-beschluss-1429',
      it: '/ordinanze-militari-tedesche/risoluzione-slesiana-1429',
    },
  },
})

export default Page
