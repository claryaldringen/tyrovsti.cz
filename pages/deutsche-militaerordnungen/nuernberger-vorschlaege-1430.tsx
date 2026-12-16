import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { NuernbergerVorschlaege1430 } from '../../components/Articles/de/ordnungen/NuernbergerVorschlaege1430'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Nürnberger Vorschläge, um 1430"
      image="husite.jpg"
      description="Nürnberger Vorschläge zur Wagenburg, um 1430 – wie eine Wagenburg für den Zug nach Böhmen einzurichten ist"
    />
    <Container>
      <Row>
        <Col className="text">
          <NuernbergerVorschlaege1430 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/norimberske-navrhy-1430',
      en: '/german-military-orders-and-writings/nuremberg-proposals-1430',
      it: '/ordinanze-militari-tedesche/proposte-di-norimberga-1430',
    },
  },
})

export default Page
