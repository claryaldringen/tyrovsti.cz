import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { UsneseniFrankfurtske1427 } from '../../components/Articles/cz/rady/UsneseniFrankfurtske1427'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Usnesení frankfurtské z roku 1427"
      image="husite.jpg"
      description="Usnesení říšských stavů ve Frankfurtu z jara 1427 – výprava do Čech ze čtyř stran a rozvrh střelby"
    />
    <Container>
      <Row>
        <Col className="text">
          <UsneseniFrankfurtske1427 />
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
      en: '/german-military-orders-and-writings/frankfurt-resolution-1427',
      de: '/deutsche-militaerordnungen/frankfurter-beschluss-1427',
      it: '/ordinanze-militari-tedesche/risoluzione-di-francoforte-1427',
    },
  },
})

export default Page
