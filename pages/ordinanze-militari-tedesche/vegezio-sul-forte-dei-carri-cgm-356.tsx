import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { VegezioSulForteDeiCarriCgm356 } from '../../components/Articles/it/ordinanze/VegezioSulForteDeiCarriCgm356'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Vegezio sul forte dei carri"
      image="husite.jpg"
      description="Vegezio sul forte dei carri dal manoscritto Cgm 356, fine del XV secolo – il forte dei carri secondo l'Epitoma rei militaris di Vegezio"
    />
    <Container>
      <Row>
        <Col className="text">
          <VegezioSulForteDeiCarriCgm356 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/vegetius-o-vozove-hradbe-cgm-356',
      en: '/german-military-orders-and-writings/vegetius-on-the-wagon-fort-cgm-356',
      de: '/deutsche-militaerordnungen/vegetius-ueber-die-wagenburg-cgm-356',
    },
  },
})

export default Page
