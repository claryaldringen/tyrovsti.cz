import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { NavrhyKurfirstu1426 } from '../../components/Articles/cz/rady/NavrhyKurfirstu1426'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Návrhy kurfiřtů z roku 1426"
      image="husite.jpg"
      description="Návrhy kurfiřtů ze sjezdu v Norimberku v červnu 1426 – jak připravit a vést tažení proti husitům"
    />
    <Container>
      <Row>
        <Col className="text">
          <NavrhyKurfirstu1426 />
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
      en: '/german-military-orders-and-writings/electors-proposals-1426',
      de: '/deutsche-militaerordnungen/vorschlaege-der-kurfuersten-1426',
      it: '/ordinanze-militari-tedesche/proposte-dei-principi-elettori-1426',
    },
  },
})

export default Page
