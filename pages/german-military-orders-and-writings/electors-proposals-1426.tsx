import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { ElectorsProposals1426 } from '../../components/Articles/en/orders/ElectorsProposals1426'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Proposals of the Electors of 1426"
      image="husite.jpg"
      description="Proposals of the Electors at Nuremberg, June 1426 – how to prepare and lead a campaign against the Hussites"
    />
    <Container>
      <Row>
        <Col className="text">
          <ElectorsProposals1426 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/navrhy-kurfirstu-1426',
      de: '/deutsche-militaerordnungen/vorschlaege-der-kurfuersten-1426',
      it: '/ordinanze-militari-tedesche/proposte-dei-principi-elettori-1426',
    },
  },
})

export default Page
