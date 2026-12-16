import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { ProtocolloDellaDietaBoema } from '../../components/Articles/it/ordinanze/ProtocolloDellaDietaBoema'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Protocollo della Dieta boema del 1470"
      image="Hausbuch_Wolfegg_51v_52r1_Heerzug.jpg"
      description="Protocollo della Dieta boema del 14 marzo 1470 – contingenti di fanteria, cavalleria e carri per le singole regioni"
    />
    <Container>
      <Row>
        <Col className="text">
          <ProtocolloDellaDietaBoema />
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
      cs: '/ceske-vojenske-rady-a-spisy/snemovni-zapis-o-hotovosti',
      en: '/czech-military-orders-and-writings/bohemian-diets-protocol-1470',
      de: '/boehmische-militaerordnungen/landtagsbeschluss-1470',
    },
  },
})

export default Page
