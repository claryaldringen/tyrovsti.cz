import { HeadExtended } from '../../components/HeadExtended'
import { LANG_DE } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { ZizkasOrdnung } from '../../components/Articles/de/ordnungen/ZizkasOrdnung'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Žižka-Militärordnung"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="Die sogenannte Žižka-Militärordnung – Disziplinarordnung von Žižkas ostböhmischem Bund aus dem Jahr 1423"
    />
    <Container>
      <Row>
        <Col className="text">
          <ZizkasOrdnung />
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
      cs: '/ceske-vojenske-rady-a-spisy/zizkuv-vojensky-rad',
      en: '/czech-military-orders-and-writings/the-so-called-zizkas-military-order',
      it: '/ordinanze-militari-ceche/ordinanza-militare-di-zizka',
    },
  },
})

export default Page
