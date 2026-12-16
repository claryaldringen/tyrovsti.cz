import { Col, Row } from 'reactstrap'
import React from 'react'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const UsneseniNorimberske = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="usneseni-norimberske" />
        <h4>
          Usnesení norimberské z doby kolem 23. dubna 1428
          <OdkazNaClanek id="usneseni-norimberske" />
        </h4>
        <p>Sedmý článek přeložila PhDr. Zdeňka Kopková.</p>
        <p>
          Usnesení vzešlo ze sjezdu knížat a měst v Norimberku kolem
          23.&nbsp;dubna 1428. Svolává další sjezd do Norimberka na neděli po
          Božím těle, tedy na 6.&nbsp;června, na který mají přijet zmocněnci s
          plnou mocí a připraveni říci, kolik lidí mohou jejich páni a města
          postavit. Prostý lid se má rozdělit na čtvrtiny, z nichž tři vypraví
          čtvrtou, a kdyby husité přitáhli velkou silou, má vytáhnout polovina.
          Poslední, sedmý článek určuje, jak vybavit válečný vůz.
          <Qt
            publication={PUBLICATIONS.DRA9}
            href="https://www.digitale-sammlungen.de/de/view/bsb11833357?page=180"
            note="Č. 130, str. 164–165"
          />{' '}
          K výpravě nakonec nedošlo, takže usnesení podle Tomana zůstalo jen na
          papíře.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:e4297c33-ec66-4340-8470-3edba8f333cb"
          />
        </p>
        <p>
          Úplné znění otiskují <i>Deutsche Reichstagsakten</i> pod číslem 130
          podle současného opisu v norimberském archivu. Je to volný list, na
          jehož rubu stojí současnou rukou{' '}
          <Cit>Zettula einen streitwagen zu bestellen</Cit>. Listina sama
          datována není. Datum kolem 23.&nbsp;dubna 1428 jí přiřadil až
          vydavatel: podle článku 1 vznikla v Norimberku a sjezd svolaný do
          Norimberka na neděli po Božím těle 1428 dosvědčuje i list
          vratislavského biskupa Konráda. Starší vydavatelé ji bez opory kladli
          do roku 1422.
          <Qt
            publication={PUBLICATIONS.DRA9}
            href="https://www.digitale-sammlungen.de/de/view/bsb11833357?page=158"
            note="Str. 142"
          />
          <Qt
            publication={PUBLICATIONS.DRA9}
            href="https://www.digitale-sammlungen.de/de/view/bsb11833357?page=180"
            note="Č. 130, str. 164"
          />
        </p>
        <p>
          Toman otiskl jen sedmý článek s upraveným pravopisem a rozdělil ho na
          třináct položek.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:fdfeb0c4-7c80-460c-b70e-77199df5b2bd"
          />{' '}
          Věcně se od edice liší jen v položce o kopích, kde čte{' '}
          <Cit>ein eisen schneidende haken</Cit>, kdežto edice má{' '}
          <Cit>am eisen sneidende hacken</Cit>, tedy řezné háky na železe.
          Překlad sedmého článku od PhDr. Zdeňky Kopkové vznikl podle Tomanova
          otisku a ponechávám ho beze změny. Články 1–6 překládám podle edice.
          <Qt
            publication={PUBLICATIONS.DRA9}
            href="https://www.digitale-sammlungen.de/de/view/bsb11833357?page=181"
          />
        </p>
        <p>
          Poznámky k překladu: <Cit>Gerichte</Cit> v článku 5 překládám jako
          soudní okrsky. <Cit>Tůlle</Cit> v článku 7 je podle vydavatele trubice
          nebo objímka, kterou je železný hrot připevněn k násadě šípu nebo
          kopí.
          <Qt
            publication={PUBLICATIONS.DRA9}
            href="https://www.digitale-sammlungen.de/de/view/bsb11833357?page=181"
          />
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <ol>
          <li>
            Item man hat geratslagt und ist eins andern tags iczůnd hie zu
            Nuremberg einig worden uf den sontag nach unsers herren leichnams
            tag her gen Nůremberg zu komen uf die nacht hie zu sein und des
            morgens des andern tags die sache anzufahen.
          </li>
          <li>
            Item auch zu rate zu werden uf was stůcke půnkt und furnemung man zu
            dem egenanten tag komen sulle, uf das das nimand keinen berate
            hinder sich zu bringen oder zu nemen furziehen oder nemen bedůrfe,
            wanne die zeite sunst kurz gnung werden wirt.
          </li>
          <li>
            Item das auch ein iglich furste grafe herre und stat sich mit den
            iren und nemlich mit rittern und knechten vor dem tag underreden
            sullen von sulcher sache wegen: das sie uf dem genanten tag gesagen
            konnen wer und in welicher maß und wievil sie der iren mechtig sind.
          </li>
          <li>
            Item das auch sulche die zu dem tag kommen werden mit ganzem gewalt
            darzu kommen an der stat sie besant werden.
          </li>
          <li>
            Item nemlichen das man auch ein ordenung under dem slechten folk
            mache wievil menner einen man außfertigen sullen und in welicher
            maßen. und das sol also gescheen: das iglicher furste graf herre
            oder stat sein stete gerichte und dorfere in vier teil teile, also
            das drei den vierden außrichten mit harnasch půchßen armbrust wagen
            speiß und aller ander notdurfte die man dann haben sol.
          </li>
          <li>
            Item wer aber das die Hussen so starke ko̊men, das dann ein halbteil
            außzüge, das der ander halbteil denselben halben teil der also
            außzeucht, wisse außzufertigen in obgeschribener maß.
          </li>
          <li>
            Item einen streitwagen zů bestellen:
            <br />
            item in den steten 10 man zu einem wagen.
            <br />
            item uf den dorfern 20 man zu einem wagen.
            <br />
            item zu iglichem wagen zwen půchßen-schuczen mit pulver und pleis
            genung.
            <br />
            item zwen schůczen mit armbrust, iglicher schůcz 2 schock pfeil.
            <br />
            item 2 man mit drischeln.
            <br />
            item 2 man mit spissen, die hinden an der tůlle am eisen sneidende
            hacken haben.
            <br />
            item 2 man mit stabslewdern.
            <br />
            item 4 starker pferde zu einem wagen.
            <br />
            item 2 stark furmann die ire were habin.
            <br />
            item 1 korp uf den wagen, da man stein einlist.
            <br />
            item 1 eisene schaufeln, 1 hawen, 1 mulden, 1 axt, 1 steinpickel.
            <br />
            item 1 wagenketten, die als lank sei als sunst ander drei sind.
            <Qt
              publication={PUBLICATIONS.TOMAN}
              href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:fdfeb0c4-7c80-460c-b70e-77199df5b2bd"
            />
            <Qt
              publication={PUBLICATIONS.DRA9}
              href="https://www.digitale-sammlungen.de/de/view/bsb11833357?page=180"
              note="Č. 130, str. 164–165"
            />
          </li>
        </ol>
      </Col>
      <Col md={6}>
        <ol>
          <li>
            Item radilo se a nyní zde v Norimberku se dohodlo na dalším sjezdu:
            přijet sem do Norimberka na neděli po Božím těle, být tu na noc a
            ráno následujícího dne začít jednat.
          </li>
          <li>
            Item také se poradit, s jakými body, články a návrhy se má na řečený
            sjezd přijet, aby se nikdo nemusel vymlouvat, že musí věc vzít zpět
            k poradě, neboť čas bude i tak dost krátký.
          </li>
          <li>
            Item také aby se každý kníže, hrabě, pán a město se svými, a zvláště
            s rytíři a panoši, o té věci před sjezdem domluvil, aby na řečeném
            sjezdu dovedli říci, kdo, v jaké míře a kolik svých lidí mají ve své
            moci.
          </li>
          <li>
            Item také aby ti, kdo na sjezd přijedou, přijeli s plnou mocí za ty,
            kdo je posílají.
          </li>
          <li>
            Item a zejména aby se také učinil řád mezi prostým lidem, kolik mužů
            má vypravit jednoho muže a jakým způsobem. A to se má stát tak, aby
            každý kníže, hrabě, pán nebo město rozdělil svá města, soudní okrsky
            a vesnice na čtyři díly, tak aby tři vypravili čtvrtý se zbrojí,
            puškami, kušemi, vozy, stravou a vší ostatní potřebou, kterou je pak
            třeba mít.
          </li>
          <li>
            Item kdyby však husité přitáhli tak silně, má pak vytáhnout polovina
            a druhá polovina má umět tu polovinu, která takto vytáhne, vypravit
            výše psaným způsobem.
          </li>
          <li>
            Item vybavit válečný vůz.
            <br />
            Ve městech 10 mužů k jednomu vozu.
            <br />
            Na vesnicích 20 mužů k jednomu vozu.
            <br />
            Ke každému vozu dva střelce z ručnic s dostatečným množstvím prachu
            a olova.
            <br />
            Dva střelce z kuší, každý střelec 2 kopy šipek.
            <br />
            Dva muži s cepy.
            <br />
            Dva muži s kopími, která mají vzadu na tuleji železný řezný hák.
            <br />
            Dva muži s praky na dřevěné násadě.
            <br />
            Čtyři silné koně ke každému vozu.
            <br />
            Dva silné vozataje, kteří mají své zbraně.
            <br />
            Jeden koš na jeden vůz, aby se naložil kámen.
            <br />
            Jedna železná lopata, 1 motyka, 1 díže, 1 sekyra, 1 krumpáč na
            kamení.
            <br />
            Jeden vozový řetěz, který ať je tak dlouhý, jako jinak tři ostatní.
          </li>
        </ol>
      </Col>
    </Row>
  </>
)
