import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { RisoluzioneFrancoforte1427 } from '../../components/Articles/it/ordinanze/RisoluzioneFrancoforte1427'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Risoluzione di Francoforte del 1427"
      image="husite.jpg"
      description="Risoluzione degli stati imperiali a Francoforte, primavera 1427 – una campagna in Boemia da quattro lati e la ripartizione delle bocche da fuoco"
    />
    <Container>
      <Row>
        <Col className="text">
          <RisoluzioneFrancoforte1427 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/usneseni-frankfurtske-1427',
      en: '/german-military-orders-and-writings/frankfurt-resolution-1427',
      de: '/deutsche-militaerordnungen/frankfurter-beschluss-1427',
    },
  },
})

export default Page
