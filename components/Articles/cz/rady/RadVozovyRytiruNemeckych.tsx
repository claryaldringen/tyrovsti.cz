import { Col, Row } from 'reactstrap'
import React from 'react'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const RadVozovyRytiruNemeckych = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="rad-vozovy-rytiru-nemeckych" />
        <h4>
          Řád vozový rytířů Německých ze dne 19. dubna 1433
          <OdkazNaClanek id="rad-vozovy-rytiru-nemeckych" />
        </h4>
        <p>
          Řád byl přílohou listu, který velmistr Řádu německých rytířů poslal
          19.&nbsp;dubna 1433 z Malborku gdaňské městské radě. Žádal v něm, aby
          Gdaňsk podle přiloženého popisu vypravil třicet dobrých okovaných
          válečných vozů.
          <Qt
            publication={PUBLICATIONS.TOEPPEN1}
            note="Č. 448, str. 593"
          />{' '}
          Oproti Tomanovu otisku se v originálu liší jedno čtení. Toman uvádí,
          že vůz má být širší <Cit>dann andere weyen</Cit>, tedy než ostatní
          vozy. Gdaňský originál i dochovaný koncept v Královci však mají{' '}
          <Cit>denne unser wagen</Cit>, tedy širší než <i>naše</i> vozy.
          <Qt publication={PUBLICATIONS.TOEPPEN1} note="Č. 448, str. 593" />
          <Qt publication={PUBLICATIONS.PRUB_DH207} />
        </p>
        <p>
          Poznámky k překladu: Termín <Cit>fuhrweyn</Cit> jsem po úvaze přeložil
          jako <Cit>válečný vůz</Cit>. Podle popisu se jedná o bytelný vůz, o
          něco širší než ostatní.
          <br />
          Termín <Cit>lotbuchse</Cit> jsem zatím nalezl vždy jen v souvislosti s
          Řádem Německých rytířů. Mělo by se jednat o palnou zbraň, střílící
          olověnými kulemi bez další specifikace. Míchají se tak dohromady{' '}
          <i>lotbuschen</i>, které jsou ručními zbraněmi i <i>lotbuchsen</i>,
          které jsou lafetované. Zde jsem nakonec zvolil český ekvivalent{' '}
          <i>tarasnice</i>, čili malé lafetované dělo, ale klidně se může jednat
          i o hákovnice.
          <br />
          Termín <Cit>warpen</Cit> je pravděpodobně zkráceninou{' '}
          <Cit>warpenweyn</Cit>, což je v pruské němčině vůz pro přepravu
          vojenského materiálu.
        </p>
        <p>Přeložila PhDr. Zdeňka Kopková, korekce provedl Daniel Burger.</p>
        <p>&nbsp;</p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <ol>
          <li>
            Zum ersten einen guten, starken, grossen fuhrweyn mit hohen raden,
            die beslagen sin, und dass der etwas weiter sei, dann andere weyen
            und darzu gute pferde, funfe oder sechse.
          </li>
          <li>
            Item zum weyen zehn manne und vier oder funf gute armbrost mit sin
            pfilen im köcher, und iderman einen guten schild.
          </li>
          <li>Item zum weyen vier gute lange lotbuchsen.</li>
          <li>
            Item zu itzlicher buchsen 4 pfund pulver und zwee schock gelote.
          </li>
          <li>Item zum weyen zwee schock pfeile.</li>
          <li>Item zum weyen zwee glevenien.</li>
          <li>Item zwee stark ketten, als die fuhrleute pflegen zu führen.</li>
          <li>
            Item zu zwenzig weyen eine buchse, die ein stein schiesst alls ein
            gut haupt.
          </li>
          <li>Item zum weyen eine haue, ein spaten und ein schufel.</li>
          <li>
            Item zum weyne unden ein brett zweier guter finger dicke, das da
            reichet an der breite eine spannen von der erden.
          </li>
          <li>
            Item itzlicher gebietiger soll mit seinen leuten und untersassen
            bestellen, dass man von zween oder drien warpen oder speiseweyen
            usrichte einen guten fuhrweyn, und dass die leute zusampen spannen
            und gute vier pferde darzu usrichten.
            <Qt
              publication={PUBLICATIONS.TOMAN}
              href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:daae406d-40b6-4334-b6a9-6761b28fca56"
            />
            <Qt
              publication={PUBLICATIONS.TOEPPEN1}
              note="Č. 448, str. 593–594"
            />
            <Qt
              publication={PUBLICATIONS.KOHLER3}
              href="https://archive.org/details/dieentwickelung02khgoog/page/n337/mode/1up"
            />
          </li>
        </ol>
      </Col>
      <Col md={6}>
        <ol>
          <li>
            Jako první dobrý, silný, velký válečný vůz s vysokými koly, která
            jsou okovaná, a ať je o něco širší než ostatní vozy, a k tomu dobré
            koně, pět nebo šest.
          </li>
          <li>
            Item k vozu deset mužů a čtyři nebo pět dobrých kuší a k nim šipky v
            toulci a každý s dobrým štítem.
          </li>
          <li>Item k vozu čtyři dobré dlouhé tarasnice.</li>
          <li>
            Item ke každé tarasnici čtyři libry prachu a dvě kopy olověných
            kulí.
          </li>
          <li>Item k vozu dvě kopy šipek.</li>
          <li>Item k vozu dvě kopí.</li>
          <li>Item dva silné řetězy, jaké vozí vozatajové.</li>
          <li>
            Item ke dvaceti vozům jedno dělo, které střílí kámen velký jako
            dobrá hlava.
          </li>
          <li>Item k vozu jedna motyka, jeden rýč a jedna lopata.</li>
          <li>
            Item k vozu dole jedna deska, tlustá dobře na dva prsty, aby
            dostačovala na šířku jedné pídě od země.
          </li>
          <li>
            Item každý hejtman musí nařídit svými lidem a poddaným, aby byl
            každý takový válečný vůz vybaven dvěma nebo třemi vozy s proviantem
            nebo vojenským materiálem a aby lidé společně zapřahali a k tomu
            použili čtyři dobré koně.
          </li>
        </ol>
      </Col>
    </Row>
  </>
)
