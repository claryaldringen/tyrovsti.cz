import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { RadVozovyRytiruNemeckych } from '../../components/Articles/cz/rady/RadVozovyRytiruNemeckych'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Řád vozový rytířů Německých"
      image="husite.jpg"
      description="Řád vozový rytířů Německých z 19. dubna 1433 – popis třiceti válečných vozů, které měl vypravit Gdaňsk"
    />
    <Container>
      <Row>
        <Col className="text">
          <RadVozovyRytiruNemeckych />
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
      en: '/german-military-orders-and-writings/wagon-order-of-german-knights',
      de: '/deutsche-militaerordnungen/wagenordnung-des-deutschen-ordens',
      it: '/ordinanze-militari-tedesche/ordinanza-dei-carri-dei-cavalieri-teutonici',
    },
  },
})

export default Page
