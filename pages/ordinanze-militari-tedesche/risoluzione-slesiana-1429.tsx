import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { RisoluzioneSlesiana1429 } from '../../components/Articles/it/ordinanze/RisoluzioneSlesiana1429'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Risoluzione slesiana del 1429"
      image="husite.jpg"
      description="Risoluzione slesiana sulla formazione dei carri del maggio 1429 – ordinanza del forte dei carri del re Sigismondo e dei principi slesiani"
    />
    <Container>
      <Row>
        <Col className="text">
          <RisoluzioneSlesiana1429 />
          <Sources />
          <Payment />
        </Col>
      </Row>
    </Container>
  </>
)

export const getStaticProps = () => ({
  props: {
    lang: LANG_IT,
    dest: {
      cs: '/nemecke-vojenske-rady-a-spisy/usneseni-slezske-1429',
      en: '/german-military-orders-and-writings/silesian-resolution-1429',
      de: '/deutsche-militaerordnungen/schlesischer-beschluss-1429',
    },
  },
})

export default Page
