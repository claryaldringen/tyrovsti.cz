import { Col, Container, Row } from 'reactstrap'
import React from 'react'
import { HeadExtended } from '../../components/HeadExtended'
import { Obsah } from '../../components/Obsah'
import { LANG_CS } from '../../shared/constants'
import { SpodniOdev } from '../../components/Articles/cz/odev/SpodniOdev'
import { Obuv } from '../../components/Articles/cz/odev/Obuv'
import { PokryvkyHlavy } from '../../components/Articles/cz/odev/PokryvkyHlavy'
import { Plast } from '../../components/Articles/cz/odev/Plast'
import { Kabat } from '../../components/Articles/cz/odev/Kabat'
import { Sukne } from '../../components/Articles/cz/odev/Sukne'
import { Sources } from '../../components/Quote/Sources'
import { Payment } from '../../components/Payment'

const Page = () => {
  return (
    <>
      <HeadExtended
        title="Mužský oděv"
        image="knez.jpg"
        description="Mužský oděv v 15. století – přehled součástí středověkého odívání v Čechách"
      />
      <Container>
        <Row>
          <Col className="text">
            <h1>Mužský oděv</h1>
            <Obsah />
            <SpodniOdev />
            <Row>
              <Col>
                <h3>Svrchní oděv</h3>
              </Col>
            </Row>
            <Kabat />
            <Sukne />
            <Plast />
            <Obuv />
            <PokryvkyHlavy />
            <Sources />
            <Payment />
          </Col>
        </Row>
      </Container>
    </>
  )
}

export const getStaticProps = () => ({
  props: {
    lang: LANG_CS,
    dest: {
      en: '/mens-clothing',
      de: '/herrenkleidung',
      it: '/abbigliamento-maschile',
    },
  },
})

export default Page
