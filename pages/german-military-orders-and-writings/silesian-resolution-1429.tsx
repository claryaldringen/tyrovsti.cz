import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { SilesianResolution1429 } from '../../components/Articles/en/orders/SilesianResolution1429'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Silesian Resolution of 1429"
      image="husite.jpg"
      description="Silesian resolution on wagon formation, May 1429 – wagon fort order of King Sigismund and the Silesian princes"
    />
    <Container>
      <Row>
        <Col className="text">
          <SilesianResolution1429 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/usneseni-slezske-1429',
      de: '/deutsche-militaerordnungen/schlesischer-beschluss-1429',
      it: '/ordinanze-militari-tedesche/risoluzione-slesiana-1429',
    },
  },
})

export default Page
