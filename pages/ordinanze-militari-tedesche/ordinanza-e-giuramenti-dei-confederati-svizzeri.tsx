import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { OrdinanzaEGiuramentiDeiConfederatiSvizzeri } from '../../components/Articles/it/ordinanze/OrdinanzaEGiuramentiDeiConfederatiSvizzeri'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Ordinanza e giuramenti dei Confederati svizzeri"
      image="husite.jpg"
      description="L'ordinanza e i giuramenti dei Confederati svizzeri e il giuramento dei fanti dal codice di Seldeneck – disciplina nell'esercito e paghe"
    />
    <Container>
      <Row>
        <Col className="text">
          <OrdinanzaEGiuramentiDeiConfederatiSvizzeri />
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
      cs: '/nemecke-vojenske-rady-a-spisy/rad-a-prisahy-svycarskych-sprisezencu',
      en: '/german-military-orders-and-writings/order-and-oaths-of-the-swiss-confederates',
      de: '/deutsche-militaerordnungen/ordnung-und-eide-der-eidgenossen',
    },
  },
})

export default Page
