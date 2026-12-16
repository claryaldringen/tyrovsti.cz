import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { OrdinanzaNorimbergaCampagnaBoema1431 } from '../../components/Articles/it/ordinanze/OrdinanzaNorimbergaCampagnaBoema1431'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Risoluzione di Norimberga del 1431"
      image="husite.jpg"
      description="Risoluzione di Norimberga del 9–10 marzo 1431 sull'ordinanza per la campagna in Boemia – disciplina nell'esercito, bocche da fuoco e frecce"
    />
    <Container>
      <Row>
        <Col className="text">
          <OrdinanzaNorimbergaCampagnaBoema1431 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/usneseni-norimberske-o-radu-pro-tazeni-do-cech',
      en: '/german-military-orders-and-writings/nuremberg-order-for-the-bohemian-campaign-1431',
      de: '/deutsche-militaerordnungen/nuernberger-ordnung-boehmenzug-1431',
    },
  },
})

export default Page
