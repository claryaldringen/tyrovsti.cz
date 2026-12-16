import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { HodetinsOrdnung } from '../../components/Articles/de/ordnungen/HodetinsOrdnung'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Militärordnung des Jan Hájek von Hodětín"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="Die sogenannte Militärordnung des Jan Hájek von Hodětín – hussitische Militärordnung mit genauer Beschreibung der Wagenburg"
    />
    <Container>
      <Row>
        <Col className="text">
          <HodetinsOrdnung />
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
      cs: '/ceske-vojenske-rady-a-spisy/jana-hajka-z-hodetina-rad-vojensky',
      en: '/czech-military-orders-and-writings/the-so-called-military-order-of-jan-hajek-of-hodetin',
      it: '/ordinanze-militari-ceche/la-cosiddetta-ordinanza-militare-di-jan-hajek-di-hodetin',
    },
  },
})

export default Page
