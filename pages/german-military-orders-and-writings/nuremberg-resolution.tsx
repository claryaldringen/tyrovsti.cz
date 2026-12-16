import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { NurembergResolution } from '../../components/Articles/en/orders/NurembergResolution'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Nuremberg Resolution of 1428"
      image="husite.jpg"
      description="Nuremberg resolution of around 23 April 1428 – levy against the Hussites and the equipment of a war wagon"
    />
    <Container>
      <Row>
        <Col className="text">
          <NurembergResolution />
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
      cs: '/nemecke-vojenske-rady-a-spisy/usneseni-norimberske',
      de: '/deutsche-militaerordnungen/nuernberger-beschluss',
      it: '/ordinanze-militari-tedesche/risoluzione-di-norimberga',
    },
  },
})

export default Page
