import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { HodetinsOrder } from '../../components/Articles/en/orders/HodetinsOrder'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Military Order of Jan Hájek of Hodětín"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="The so-called military order of Jan Hájek of Hodětín – Hussite military order with a detailed description of the wagon fort"
    />
    <Container>
      <Row>
        <Col className="text">
          <HodetinsOrder />
          <Sources />
          <Payment />
        </Col>
      </Row>
    </Container>
  </>
)

export const getStaticProps = () => ({
  props: {
    lang: LANG_EN,
    dest: {
      cs: '/ceske-vojenske-rady-a-spisy/jana-hajka-z-hodetina-rad-vojensky',
      de: '/boehmische-militaerordnungen/militaerordnung-des-jan-hajek-von-hodetin',
      it: '/ordinanze-militari-ceche/la-cosiddetta-ordinanza-militare-di-jan-hajek-di-hodetin',
    },
  },
})

export default Page
