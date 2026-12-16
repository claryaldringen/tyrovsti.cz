import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { NurembergOrderForTheBohemianCampaign1431 } from '../../components/Articles/en/orders/NurembergOrderForTheBohemianCampaign1431'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Nuremberg Resolution of 1431"
      image="husite.jpg"
      description="Nuremberg resolution of 9–10 March 1431 on the order for the campaign into Bohemia – army discipline and the allocation of guns and arrows"
    />
    <Container>
      <Row>
        <Col className="text">
          <NurembergOrderForTheBohemianCampaign1431 />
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
      cs: '/nemecke-vojenske-rady-a-spisy/usneseni-norimberske-o-radu-pro-tazeni-do-cech',
      de: '/deutsche-militaerordnungen/nuernberger-ordnung-boehmenzug-1431',
      it: '/ordinanze-militari-tedesche/ordinanza-per-la-campagna-in-boemia-1431',
    },
  },
})

export default Page
