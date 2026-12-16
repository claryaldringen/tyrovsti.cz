import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { RadNorimberskyProTazeniDoCech1431 } from '../../components/Articles/cz/rady/RadNorimberskyProTazeniDoCech1431'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Usnesení norimberské z roku 1431"
      image="husite.jpg"
      description="Usnesení norimberské z 9.–10. března 1431 o řádu pro tažení do Čech – kázeň ve vojsku a rozpis pušek a šípů"
    />
    <Container>
      <Row>
        <Col className="text">
          <RadNorimberskyProTazeniDoCech1431 />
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
      en: '/german-military-orders-and-writings/nuremberg-order-for-the-bohemian-campaign-1431',
      de: '/deutsche-militaerordnungen/nuernberger-ordnung-boehmenzug-1431',
      it: '/ordinanze-militari-tedesche/ordinanza-per-la-campagna-in-boemia-1431',
    },
  },
})

export default Page
