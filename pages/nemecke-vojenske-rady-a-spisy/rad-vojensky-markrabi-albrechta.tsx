import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { RadMarkrabiAlbrechta } from '../../components/Articles/cz/rady/RadMarkrabiAlbrechta'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Řád vojenský markrabí Albrechta z roku 1478"
      image="husite.jpg"
      description="Řád vojenský markrabí Albrechta z roku 1478 – z války kurfiřta Albrechta Achilla proti Pomořanům"
    />
    <Container>
      <Row>
        <Col className="text">
          <RadMarkrabiAlbrechta />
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
      en: '/german-military-orders-and-writings/margrave-albrechts-military-order',
      de: '/deutsche-militaerordnungen/militaerordnung-des-markgrafen-albrecht',
      it: '/ordinanze-militari-tedesche/ordinanza-militare-del-margravio-albrecht',
    },
  },
})

export default Page
