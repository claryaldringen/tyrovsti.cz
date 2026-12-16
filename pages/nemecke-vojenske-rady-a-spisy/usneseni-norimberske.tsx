import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { UsneseniNorimberske } from '../../components/Articles/cz/rady/UsneseniNorimberske'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Usnesení norimberské z roku 1428"
      image="husite.jpg"
      description="Usnesení norimberské z doby kolem 23. dubna 1428 – hotovost proti husitům a výbava válečného vozu"
    />
    <Container>
      <Row>
        <Col className="text">
          <UsneseniNorimberske />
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
      en: '/german-military-orders-and-writings/nuremberg-resolution',
      de: '/deutsche-militaerordnungen/nuernberger-beschluss',
      it: '/ordinanze-militari-tedesche/risoluzione-di-norimberga',
    },
  },
})

export default Page
