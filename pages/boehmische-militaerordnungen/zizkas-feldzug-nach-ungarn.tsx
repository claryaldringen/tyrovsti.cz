import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { ZizkasFeldzugNachUngarn } from '../../components/Articles/de/ordnungen/ZizkasFeldzugNachUngarn'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Žižkas Feldzug nach Ungarn"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="Žižkas Feldzug nach Ungarn im Jahre 1423 nach dem Bericht der Alten Böhmischen Chroniken"
    />
    <Container>
      <Row>
        <Col className="text">
          <ZizkasFeldzugNachUngarn />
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
      cs: '/ceske-vojenske-rady-a-spisy/zizkovo-tazeni-do-uher',
      en: '/czech-military-orders-and-writings/zizkas-military-campaign-to-hungary',
      it: '/ordinanze-militari-ceche/campagna-di-zizka-in-ungheria',
    },
  },
})

export default Page
