import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { RisoluzioneNorimberga } from '../../components/Articles/it/ordinanze/RisoluzioneNorimberga'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Risoluzione di Norimberga del 1428"
      image="husite.jpg"
      description="Risoluzione di Norimberga del 23 aprile 1428 circa – leva contro gli hussiti ed equipaggiamento di un carro da guerra"
    />
    <Container>
      <Row>
        <Col className="text">
          <RisoluzioneNorimberga />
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
      cs: '/nemecke-vojenske-rady-a-spisy/usneseni-norimberske',
      en: '/german-military-orders-and-writings/nuremberg-resolution',
      de: '/deutsche-militaerordnungen/nuernberger-beschluss',
    },
  },
})

export default Page
