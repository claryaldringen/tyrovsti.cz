import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { OrdnungDesMarkgrafenAlbrecht } from '../../components/Articles/de/ordnungen/OrdnungDesMarkgrafenAlbrecht'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Militärordnung des Markgrafen Albrecht von 1478"
      image="husite.jpg"
      description="Militärordnung des Markgrafen Albrecht von 1478 – aus dem Krieg des Kurfürsten Albrecht Achilles gegen Pommern"
    />
    <Container>
      <Row>
        <Col className="text">
          <OrdnungDesMarkgrafenAlbrecht />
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
      cs: '/nemecke-vojenske-rady-a-spisy/rad-vojensky-markrabi-albrechta',
      en: '/german-military-orders-and-writings/margrave-albrechts-military-order',
      it: '/ordinanze-militari-tedesche/ordinanza-militare-del-margravio-albrecht',
    },
  },
})

export default Page
