import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { NurembergWagonOrder } from '../../components/Articles/en/orders/NurembergWagonOrder'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Nuremberg Wagon Order of 1450"
      image="husite.jpg"
      description="Nuremberg wagon order of 1450 – list of the wagons, guns and equipment of the Nuremberg wagon fort"
    />
    <Container>
      <Row>
        <Col className="text">
          <NurembergWagonOrder />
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
      cs: '/nemecke-vojenske-rady-a-spisy/norimbersky-rad-vozovy',
      de: '/deutsche-militaerordnungen/nuernberger-wagenordnung',
      it: '/ordinanze-militari-tedesche/ordinanza-dei-carri-di-norimberga',
    },
  },
})

export default Page
