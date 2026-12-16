import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { InstrukceMarkrabiAlbrechtaOHajeniVozovehoSiku } from '../../components/Articles/cz/rady/InstrukceMarkrabiAlbrechtaOHajeniVozovehoSiku'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Instrukce markrabí Albrechta z roku 1475"
      image="husite.jpg"
      description="Instrukce markrabí Albrechta z roku 1475 o hájení vozového šiku – rozestavení říšského vojska k boji u Neussu"
    />
    <Container>
      <Row>
        <Col className="text">
          <InstrukceMarkrabiAlbrechtaOHajeniVozovehoSiku />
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
      en: '/german-military-orders-and-writings/margraves-instruction-on-defending-the-wagon-fort',
      de: '/deutsche-militaerordnungen/instruktion-zur-verteidigung-der-wagenburg',
      it: '/ordinanze-militari-tedesche/istruzione-del-margravio-sulla-difesa-del-forte-dei-carri',
    },
  },
})

export default Page
