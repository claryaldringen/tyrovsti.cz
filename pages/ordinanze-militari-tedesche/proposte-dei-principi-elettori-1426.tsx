import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { ProposteDeiPrincipiElettori1426 } from '../../components/Articles/it/ordinanze/ProposteDeiPrincipiElettori1426'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Proposte dei principi elettori del 1426"
      image="husite.jpg"
      description="Proposte dei principi elettori a Norimberga del giugno 1426 – come preparare e condurre una campagna contro gli hussiti"
    />
    <Container>
      <Row>
        <Col className="text">
          <ProposteDeiPrincipiElettori1426 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/navrhy-kurfirstu-1426',
      en: '/german-military-orders-and-writings/electors-proposals-1426',
      de: '/deutsche-militaerordnungen/vorschlaege-der-kurfuersten-1426',
    },
  },
})

export default Page
