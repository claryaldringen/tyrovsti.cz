import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { MargravesInstructionOnDefendingTheWagonFort } from '../../components/Articles/en/orders/MargravesInstructionOnDefendingTheWagonFort'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Instruction of Margrave Albrecht of 1475"
      image="husite.jpg"
      description="Instruction of Margrave Albrecht of 1475 on defending the wagon fort – deployment of the imperial army for battle at Neuss"
    />
    <Container>
      <Row>
        <Col className="text">
          <MargravesInstructionOnDefendingTheWagonFort />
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
      cs: '/nemecke-vojenske-rady-a-spisy/instrukce-markrabi-albrechta-o-hajeni-vozoveho-siku',
      de: '/deutsche-militaerordnungen/instruktion-zur-verteidigung-der-wagenburg',
      it: '/ordinanze-militari-tedesche/istruzione-del-margravio-sulla-difesa-del-forte-dei-carri',
    },
  },
})

export default Page
