import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { NuernbergerBeschluss } from '../../components/Articles/de/ordnungen/NuernbergerBeschluss'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Nürnberger Beschluss von 1428"
      image="husite.jpg"
      description="Nürnberger Beschluss um den 23. April 1428 – Aufgebot gegen die Hussiten und Ausrüstung eines Streitwagens"
    />
    <Container>
      <Row>
        <Col className="text">
          <NuernbergerBeschluss />
          <Sources />
          <Payment />
        </Col>
      </Row>
    </Container>
  </>
)

export const getStaticProps = () => ({
  props: {
    lang: LANG_DE,
    dest: {
      cs: '/nemecke-vojenske-rady-a-spisy/usneseni-norimberske',
      en: '/german-military-orders-and-writings/nuremberg-resolution',
      it: '/ordinanze-militari-tedesche/risoluzione-di-norimberga',
    },
  },
})

export default Page
