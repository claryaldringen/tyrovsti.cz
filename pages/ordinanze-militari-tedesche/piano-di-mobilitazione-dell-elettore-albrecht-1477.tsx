import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { PianoMobilitazioneElettoreAlbrecht1477 } from '../../components/Articles/it/ordinanze/PianoMobilitazioneElettoreAlbrecht1477'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Piano di mobilitazione dell'elettore Albrecht del 1477"
      image="husite.jpg"
      description="Piano di mobilitazione dell'elettore Albrecht Achille del 1477 – risposta all'ambasceria del Brandeburgo durante la disputa per la successione di Głogów"
    />
    <Container>
      <Row>
        <Col className="text">
          <PianoMobilitazioneElettoreAlbrecht1477 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/mobilizacni-plan-kurfirsta-albrechta-1477',
      en: '/german-military-orders-and-writings/elector-albrechts-mobilisation-plan-1477',
      de: '/deutsche-militaerordnungen/mobilmachungsplan-des-kurfuersten-albrecht-1477',
    },
  },
})

export default Page
