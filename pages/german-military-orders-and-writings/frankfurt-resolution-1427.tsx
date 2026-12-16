import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { FrankfurtResolution1427 } from '../../components/Articles/en/orders/FrankfurtResolution1427'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Frankfurt Resolution of 1427"
      image="husite.jpg"
      description="Resolution of the Imperial Estates at Frankfurt, spring 1427 – a campaign into Bohemia from four sides and the allocation of guns"
    />
    <Container>
      <Row>
        <Col className="text">
          <FrankfurtResolution1427 />
          <Sources />
          <Payment />
        </Col>
      </Row>
    </Container>
  </>
)

export const getStaticProps = () => ({
  props: {
    lang: LANG_EN,
    dest: {
      cs: '/nemecke-vojenske-rady-a-spisy/usneseni-frankfurtske-1427',
      de: '/deutsche-militaerordnungen/frankfurter-beschluss-1427',
      it: '/ordinanze-militari-tedesche/risoluzione-di-francoforte-1427',
    },
  },
})

export default Page
