import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { RadVevodyAlbrechtaRakouskeho } from '../../components/Articles/cz/rady/RadVevodyAlbrechtaRakouskeho'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Řád vojenský vévody Albrechta Rakouského"
      image="husite.jpg"
      description="Řád vojenský vévody Albrechta Rakouského, snad z 28. dubna 1431 – na čem se vévoda dohodl se stavy své země proti husitům"
    />
    <Container>
      <Row>
        <Col className="text">
          <RadVevodyAlbrechtaRakouskeho />
          <Sources />
          <Payment />
        </Col>
      </Row>
    </Container>
  </>
)

export const getStaticProps = () => ({
  props: {
    lang: LANG_CS,
    dest: {
      en: '/german-military-orders-and-writings/duke-albrecht-of-austrias-military-order',
      de: '/deutsche-militaerordnungen/militaerordnung-herzog-albrechts-von-oesterreich',
      it: '/ordinanze-militari-tedesche/ordinanza-militare-del-duca-albrecht-d-austria',
    },
  },
})

export default Page
