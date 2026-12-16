import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { VorschlaegeDerKurfuersten1426 } from '../../components/Articles/de/ordnungen/VorschlaegeDerKurfuersten1426'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Vorschläge der Kurfürsten von 1426"
      image="husite.jpg"
      description="Vorschläge der Kurfürsten zu Nürnberg vom Juni 1426 – wie ein Feldzug gegen die Hussiten vorzubereiten und zu führen ist"
    />
    <Container>
      <Row>
        <Col className="text">
          <VorschlaegeDerKurfuersten1426 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/navrhy-kurfirstu-1426',
      en: '/german-military-orders-and-writings/electors-proposals-1426',
      it: '/ordinanze-militari-tedesche/proposte-dei-principi-elettori-1426',
    },
  },
})

export default Page
