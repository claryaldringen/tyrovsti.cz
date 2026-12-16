import { HeadExtended } from '../../components/HeadExtended'
import { LANG_EN } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { MargraveAlbrechtsOrder } from '../../components/Articles/en/orders/MargraveAlbrechtsOrder'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Military Order of Margrave Albrecht of 1478"
      image="husite.jpg"
      description="Military order of Margrave Albrecht of 1478 – from the war of Elector Albrecht Achilles against the Pomeranians"
    />
    <Container>
      <Row>
        <Col className="text">
          <MargraveAlbrechtsOrder />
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
      cs: '/nemecke-vojenske-rady-a-spisy/rad-vojensky-markrabi-albrechta',
      de: '/deutsche-militaerordnungen/militaerordnung-des-markgrafen-albrecht',
      it: '/ordinanze-militari-tedesche/ordinanza-militare-del-margravio-albrecht',
    },
  },
})

export default Page
