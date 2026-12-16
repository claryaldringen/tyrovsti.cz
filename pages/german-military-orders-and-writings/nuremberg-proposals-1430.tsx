import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { NurembergProposals1430 } from '../../components/Articles/en/orders/NurembergProposals1430'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Nuremberg Proposals, c. 1430"
      image="husite.jpg"
      description="Nuremberg proposals for the wagon fort, c. 1430 – how to set up a wagon fort for the campaign into Bohemia"
    />
    <Container>
      <Row>
        <Col className="text">
          <NurembergProposals1430 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/norimberske-navrhy-1430',
      de: '/deutsche-militaerordnungen/nuernberger-vorschlaege-1430',
      it: '/ordinanze-militari-tedesche/proposte-di-norimberga-1430',
    },
  },
})

export default Page
