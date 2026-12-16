import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { NuernbergerOrdnungBoehmenzug1431 } from '../../components/Articles/de/ordnungen/NuernbergerOrdnungBoehmenzug1431'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Nürnberger Beschluss von 1431"
      image="husite.jpg"
      description="Nürnberger Beschluss vom 9./10. März 1431 über die Ordnung für den Zug nach Böhmen – Disziplin im Heer und Verteilung von Büchsen und Pfeilen"
    />
    <Container>
      <Row>
        <Col className="text">
          <NuernbergerOrdnungBoehmenzug1431 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/usneseni-norimberske-o-radu-pro-tazeni-do-cech',
      en: '/german-military-orders-and-writings/nuremberg-order-for-the-bohemian-campaign-1431',
      it: '/ordinanze-militari-tedesche/ordinanza-per-la-campagna-in-boemia-1431',
    },
  },
})

export default Page
