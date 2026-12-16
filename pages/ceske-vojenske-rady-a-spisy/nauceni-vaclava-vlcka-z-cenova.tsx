import { HeadExtended } from '../../components/HeadExtended'
import { LANG_CS } from '../../shared/constants'
import React from 'react'
import { Col, Container, Row } from 'reactstrap'
import { Sources } from '../../components/Quote/Sources'
import { NauceniKuKraliVladislavovi } from '../../components/Articles/cz/rady/NauceniKuKraliVladislavovi'
import { Payment } from '../../components/Payment'

const Page = () => (
  <>
    <HeadExtended
      title="Naučení Václava Vlčka z Čenova"
      image="battle_of_orsha.jpg"
      description="Václava Vlčka z Čenova naučení ku králi Vladislavovi, kterak se mají šikovati jízdní, pěší i vozy"
    />
    <Container>
      <Row>
        <Col className="text">
          <NauceniKuKraliVladislavovi />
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
      en: '/czech-military-orders-and-writings/handbook-of-vaclav-vlcek-of-cenov',
      de: '/boehmische-militaerordnungen/handbuch-des-vaclav-vlcek-von-cenov',
      it: '/ordinanze-militari-ceche/manuale-di-vaclav-vlcek-di-cenov',
    },
  },
})

export default Page
