import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { DukeAlbrechtOfAustriasOrder } from '../../components/Articles/en/orders/DukeAlbrechtOfAustriasOrder'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Military Order of Duke Albrecht of Austria"
      image="husite.jpg"
      description="Military order of Duke Albrecht of Austria, probably of 28 April 1431 – the duke's agreement with the estates of his land against the Hussites"
    />
    <Container>
      <Row>
        <Col className="text">
          <DukeAlbrechtOfAustriasOrder />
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
      cs: '/nemecke-vojenske-rady-a-spisy/rad-vojensky-vevody-albrechta-rakouskeho',
      de: '/deutsche-militaerordnungen/militaerordnung-herzog-albrechts-von-oesterreich',
      it: '/ordinanze-militari-tedesche/ordinanza-militare-del-duca-albrecht-d-austria',
    },
  },
})

export default Page
