import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { ProposteNorimberga1430 } from '../../components/Articles/it/ordinanze/ProposteNorimberga1430'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Proposte di Norimberga, 1430 circa"
      image="husite.jpg"
      description="Proposte di Norimberga per il forte dei carri, 1430 circa – come allestire un forte dei carri per la campagna in Boemia"
    />
    <Container>
      <Row>
        <Col className="text">
          <ProposteNorimberga1430 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/norimberske-navrhy-1430',
      en: '/german-military-orders-and-writings/nuremberg-proposals-1430',
      de: '/deutsche-militaerordnungen/nuernberger-vorschlaege-1430',
    },
  },
})

export default Page
