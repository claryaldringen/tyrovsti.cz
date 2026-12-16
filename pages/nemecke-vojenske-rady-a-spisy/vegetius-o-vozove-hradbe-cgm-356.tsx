import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { VegetiusOVozoveHradbeCgm356 } from '../../components/Articles/cz/rady/VegetiusOVozoveHradbeCgm356'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Vegetiovo učení o vozové hradbě"
      image="husite.jpg"
      description="Vegetiovo učení o vozové hradbě z rukopisu Cgm 356, konec 15. století – vozová hradba podle Vegetiova spisu Epitoma rei militaris"
    />
    <Container>
      <Row>
        <Col className="text">
          <VegetiusOVozoveHradbeCgm356 />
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
      en: '/german-military-orders-and-writings/vegetius-on-the-wagon-fort-cgm-356',
      de: '/deutsche-militaerordnungen/vegetius-ueber-die-wagenburg-cgm-356',
      it: '/ordinanze-militari-tedesche/vegezio-sul-forte-dei-carri-cgm-356',
    },
  },
})

export default Page
