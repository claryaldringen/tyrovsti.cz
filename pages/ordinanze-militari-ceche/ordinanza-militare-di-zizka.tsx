import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { OrdinanzaDiZizka } from '../../components/Articles/it/ordinanze/OrdinanzaDiZizka'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Ordinanza militare di Žižka"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="La cosiddetta ordinanza militare di Žižka – regolamento disciplinare della lega di Žižka nella Boemia orientale del 1423"
    />
    <Container>
      <Row>
        <Col className="text">
          <OrdinanzaDiZizka />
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
      cs: '/ceske-vojenske-rady-a-spisy/zizkuv-vojensky-rad',
      en: '/czech-military-orders-and-writings/the-so-called-zizkas-military-order',
      de: '/boehmische-militaerordnungen/zizka-militaerordnung',
    },
  },
})

export default Page
