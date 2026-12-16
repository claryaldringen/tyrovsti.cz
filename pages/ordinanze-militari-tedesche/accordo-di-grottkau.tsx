import { HeadExtended } from '../../components/HeadExtended'
import { LANG_IT } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { AccordoDiGrottkau } from '../../components/Articles/it/ordinanze/AccordoDiGrottkau'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Accordo di Grottkau"
      image="husite.jpg"
      description="Accordo dei principi, dei vassalli e delle città slesiane a Grottkau (1421 o 1427) – difesa della Slesia contro gli hussiti, carri e bocche da fuoco"
    />
    <Container>
      <Row>
        <Col className="text">
          <AccordoDiGrottkau />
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
      cs: '/nemecke-vojenske-rady-a-spisy/umluva-v-grotkove',
      en: '/german-military-orders-and-writings/grottkau-agreement',
      de: '/deutsche-militaerordnungen/einung-zu-grottkau',
    },
  },
})

export default Page
