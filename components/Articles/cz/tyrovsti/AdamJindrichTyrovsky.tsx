import { Col, Row } from 'reactstrap'
import React from 'react'
import { PUBLICATIONS } from '../../../../shared/constants'
import { Qt } from '../../../Quote/Qt'
import { Cit } from '../../../Citation'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const AdamJindrichTyrovsky = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="adam-jindrich-tyrovsky-z-einsiedlu" />
        <h4>
          Adam Jindřich Týřovský z Einsiedlu (zemřel 1652)
          <OdkazNaClanek id="adam-jindrich-tyrovsky-z-einsiedlu" />
        </h4>
        <p>
          Adam Jindřich byl při otcově smrti roku 1618 nezletilý, což ho
          pravděpodobně zachránilo. Roku 1621 byl sice obeslán před konfiskační
          komisi, ale protože neměl právních let, na dvojí obeslání se
          nedostavil; teprve roku 1629 byl před komisí tractationis osvobozen,
          neboť se odboje osobně neúčastnil, a otcovské statky Chříč,
          Hřebečníky, Broumy a Kožlany mu byly ponechány.
          <Qt
            publication={PUBLICATIONS.KOCKA1}
            href="https://kramerius5.nkp.cz/view/uuid:cbd24070-4608-11ed-b64c-005056827e52?page=uuid:7e24d610-e020-4b49-94be-10a7485249aa"
            note="Str. 314"
          />{' '}
          Komise přitom uznala vinným jeho otce, statky ale ponechala
          nezletilému synovi. Ke chříčskému zboží tehdy náležely vsi Chříč,
          Slatina, Lhotka, dva poddaní v Holovousech, Hlince, Studená, Milíčov a
          Hedčany, dvory Březsko a Dubjany a pusté vsi Dolany a Bělbožice.
          <Qt
            publication={PUBLICATIONS.KOCKA30}
            href="https://kramerius5.nkp.cz/view/uuid:9bfe6dc0-47ef-11ea-81b3-005056827e52?page=uuid:79c45bd3-298d-4b7f-b098-b0ecbf1c8a1d"
            note="Str. 14–15"
          />
        </p>
        <p>
          Jeho poručník Bohuslav Jiří Krakovský mezitím na Chříči zle
          hospodařil. Roku 1624 na něj Dorota Týřovská žalovala, že sirotky
          ochuzuje, že odvezl a prodal obilí, dobytek a jiné věci.
          <Qt
            publication={PUBLICATIONS.KOCKA1}
            href="https://kramerius5.nkp.cz/view/uuid:cbd24070-4608-11ed-b64c-005056827e52?page=uuid:7e24d610-e020-4b49-94be-10a7485249aa"
            note="Str. 314–315"
          />
        </p>
        <p>
          Roku 1627 došel Adam Jindřich plných let a uvázal se v zadlužené
          statky; hospodařil na nich s úředníkem Václavem Kulíškem. Aby mohl
          zpustošený statek obdělávat, vydlužil si od Viléma z Klenového na
          Zvíkovci 2800 kop. Když lhůta roku 1631 prošla a platit nemohl, uvázal
          se věřitel ve statek Chříč. Dluhu se Týřovský zhostil tak, že pojal za
          manželku Vilémovu dceru Evu Eurosinu z Klenového, která od svého otce
          koupila městečko Zvíkovec a ves Chlum. Podle Sedláčka koupil Zvíkovec
          roku 1633 Vilém z Klenového od Václava Heraklia z Bliživa vlastně už
          pro svou provdanou dceru.
          <Qt
            publication={PUBLICATIONS.SEDLACEK13}
            href="https://kramerius5.nkp.cz/view/uuid:12f8f660-3001-11de-b49a-000d606f5dc6?page=uuid:930c0ec0-7b5f-11e7-89ee-5ef3fc9ae867"
            note="Str. 249"
          />
          <Qt
            publication={PUBLICATIONS.KOCKA1}
            href="https://kramerius5.nkp.cz/view/uuid:cbd24070-4608-11ed-b64c-005056827e52?page=uuid:7c883e9c-c039-4e28-8217-2e3df2340137"
            note="Str. 315"
          />
        </p>
        <p>
          Téhož roku 1631 vtrhli do Rakovníka Sasové a Týřovský byl posléze
          obviněn, že na náměstí vítal hejtmana Ploskovského, zakázal se mu za
          rytmistra, s manželkou jezdil po kraji, dodával Sasům zprávy, potýkal
          se s lidmi císařskými a vyhrožoval katolické Plzni. Rakovničtí měšťané
          naopak dosvědčili, že v městě nebyl a že tam jeho poddaní jen přivezli
          věci z Chříče a schovali je před nepřítelem. Pro nejistotu důkazů byl
          roku 1638 přijat na milost a odsouzen jen k pokutě 3000 zlatých
          rýnských, z nichž 2000 byly dány na stavbu hradu Pražského a 1000 na
          stavbu jezuitské koleje v Klatovech. Peníze mu půjčil pražský měšťan
          Martin Leibinger, jemuž na úhradu postoupil dvůr v Holovousech.
          <Qt
            publication={PUBLICATIONS.KOCKA1}
            href="https://kramerius5.nkp.cz/view/uuid:cbd24070-4608-11ed-b64c-005056827e52?page=uuid:7c883e9c-c039-4e28-8217-2e3df2340137"
            note="Str. 315"
          />{' '}
          Bílek celý postup datuje: královský prokurátor ho obvinil před
          frýdlantskou konfiskační komisí 15. listopadu 1632, revizní komise
          navrhla milost 12. srpna 1638, císařská resoluce ji potvrdila 14.
          prosince 1638 s podmínkou, že{' '}
          <Cit>
            místo pokuty, za provinění své zasloužilé, 3000 zl. rýn. na hotově
            složil
          </Cit>
          ; 2000 zlatých bylo určeno na stavbu Pražského hradu resolucí z 30.
          prosince 1638 a zbylých 1000 darováno jezuitům 10. ledna 1639.
          <Qt
            publication={PUBLICATIONS.BILEK}
            href="https://kramerius5.nkp.cz/view/uuid:ca6e5cc0-e117-11dc-9e25-000d606f5dc6?page=uuid:e8fba37e-cf71-4acd-8727-f1a0a3d6f8e3"
            note="Str. 674, 821"
          />
        </p>
        <p>
          Chříč mezitím nesla tíhu zásobování vojska. Z konce ledna 1638 se
          dochovala jeho žádost o slevu na kontribuci za statky Chříč a
          Zvíkovec: vojákům už předal 3131 zlatých 14 krejcarů, 44 929 liber
          masa, 740 strychů žita, 451 strychů pšenice a 1661 strychů ovsa,
          zatímco na budějovickou kontribuci dlužil 394 zlatých 45 krejcarů.
          Krajský komisař Skuhrovský doporučil prominout čtyři pětiny restu a 4.
          května 1638 tak bylo rozhodnuto.
          <Qt
            publication={PUBLICATIONS.MILITARE5}
            href="https://kramerius5.nkp.cz/view/uuid:ce02ccf0-c3af-11e3-bb44-5ef3fc9bb22f?page=uuid:ee70b330-7262-40d2-ac5e-7c68d922cf02"
            note="Str. 153, 167"
          />
        </p>
        <p>
          V letech 1640 až 1644 byl sám hejtmanem Rakovnického kraje spolu s
          Janem Ferdinandem Renšpergerem z Renšperku. Dne 26. prosince 1640
          psali oba z Rakovníka <Cit>cito, cito, citissime</Cit> místodržícím,
          že komisař Rossi de Dateli přivedl do kraje zhubeného válkou bez
          jejich vědomí čtyři pěší pluky; v červnu 1642 hlásili devět Suysových
          regimentů s dělostřelectvem a tři pluky Charvátů v Rakovníku.
          <Qt
            publication={PUBLICATIONS.MILITARE6}
            href="https://kramerius5.nkp.cz/view/uuid:ce02ccf0-c3af-11e3-bb44-5ef3fc9bb22f"
            note="Str. 137, 187, 249, 306–313"
          />
          <Qt
            publication={PUBLICATIONS.MILITARE7}
            href="https://kramerius5.nkp.cz/view/uuid:ce02ccf0-c3af-11e3-bb44-5ef3fc9bb22f"
            note="Str. 179, 186"
          />
        </p>
        <p>
          Válka se přes Chříč převalila ještě dvakrát. Roku 1637 se v okolí
          honila nepřátelská vojska a Chříč popálila, takže se Adam Jindřich
          zdržoval v Praze, kde koupil dům od berního registrátora Kačerovského.
          V březnu 1640 přitáhl císařský plukovník Václav Zahrádecký s dvěma
          pluky k Podmoklům, vše popálil a hnal se přes brod na Chříč; Týřovský
          sehnal na výpalné 300 zlatých a tím se nepřítele zhostil.
          <Qt
            publication={PUBLICATIONS.KOCKA1}
            href="https://kramerius5.nkp.cz/view/uuid:cbd24070-4608-11ed-b64c-005056827e52?page=uuid:7c883e9c-c039-4e28-8217-2e3df2340137"
            note="Str. 315"
          />
        </p>
        <p>
          Válečné břemeno tím nekončilo. Roku 1641 se v Rakovnicku soustředilo
          šestnáct císařských regimentů a Chříč na jejich výživu dodávala spolu
          s Libyní, Šípy a Podmokly po 512 librách chleba, tolikéž pinet piva a
          256 librách masa, Kožlany po 320 librách chleba, tolikéž piva a 160
          librách masa. Následujícího roku hlásil zbirožský hejtman české
          komoře, že se někteří sedláci z hladu přidávali k vojákům položeným v
          Kožlanech – vodili je do panských tvrzí a mlátili jim obilí, aby se
          hladu ubránili.
          <Qt
            publication={PUBLICATIONS.KOCKA30}
            href="https://kramerius5.nkp.cz/view/uuid:9bfe6dc0-47ef-11ea-81b3-005056827e52?page=uuid:ca529629-5caa-4dc2-aace-243fea42d091"
            note="Str. 25"
          />
        </p>
        <p>
          Zemřel ke konci května 1652; poslední vůli sepsal 29. dubna 1652 a
          statek v ní nazval <Cit>na nejvýš zruinirovaný</Cit>.
          <Qt
            publication={PUBLICATIONS.SEDLACEK8}
            href="https://kramerius5.nkp.cz/view/uuid:1ed20270-2ffb-11de-8f63-000d606f5dc6?page=uuid:5af72310-7b52-11e7-89ee-5ef3fc9ae867"
            note="Str. 111–112"
          />{' '}
          Ustanovil v ní, aby jeho tělo bylo oblečeno v bílé prádlo nemandlované
          a beze vší nádhery pohřbeno v kostele kožlanském, jemuž odkázal 500
          kop, aby za spásu jeho duše byla každý měsíc sloužena zpívaná mše. Při
          pohřbu měli všichni chudí poddaní dostat almužnu po šesti krejcarech a
          k obědu kus masa, deset chudých oblek soukenný a dalších deset z
          černého plátna. Velice pokažený statek chříčský dostal syn Vojtěch
          Ignác, vdova Eva Eurosina 20 000 kop, a nebyla-li by vyplacena, měla
          zatím ujmout dvůr Ptíč, mlýn Lejskovský a vsi Hlince a Studenou; dceři
          Kateřině Dorotě bylo určeno 6000 zlatých věna a výprava. Dluhů bylo 11
          500 zlatých.
          <Qt
            publication={PUBLICATIONS.KOCKA1}
            href="https://kramerius5.nkp.cz/view/uuid:cbd24070-4608-11ed-b64c-005056827e52?page=uuid:982a126d-a074-4939-802f-22a8843d76ad"
            note="Str. 316, 377"
          />
          <Qt
            publication={PUBLICATIONS.KOCKA30}
            href="https://kramerius5.nkp.cz/view/uuid:9bfe6dc0-47ef-11ea-81b3-005056827e52?page=uuid:11c74e7f-ef98-48bc-a87b-1ff6e8ad8a36"
            note="Str. 43"
          />
        </p>
      </Col>
    </Row>
  </>
)
