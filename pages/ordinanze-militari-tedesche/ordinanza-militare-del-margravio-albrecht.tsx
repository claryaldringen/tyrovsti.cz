import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { OrdinanzaDelMargravioAlbrecht } from '../../components/Articles/it/ordinanze/OrdinanzaDelMargravioAlbrecht'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Ordinanza militare del margravio Albrecht del 1478"
      image="husite.jpg"
      description="Ordinanza militare del margravio Albrecht del 1478 – dalla guerra dell'elettore Albrecht Achille contro la Pomerania"
    />
    <Container>
      <Row>
        <Col className="text">
          <OrdinanzaDelMargravioAlbrecht />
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
      cs: '/nemecke-vojenske-rady-a-spisy/rad-vojensky-markrabi-albrechta',
      en: '/german-military-orders-and-writings/margrave-albrechts-military-order',
      de: '/deutsche-militaerordnungen/militaerordnung-des-markgrafen-albrecht',
    },
  },
})

export default Page
