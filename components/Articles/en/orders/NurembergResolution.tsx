import { Col, Row } from 'reactstrap'
import React from 'react'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const NurembergResolution = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="nuremberg-resolution" />
        <h4>
          Nuremberg Resolution of around 23 April 1428
          <OdkazNaClanek id="nuremberg-resolution" />
        </h4>
        <p>Article 7 translated by PhDr. Zdeňka Kopková.</p>
        <p>
          The resolution came out of the assembly of princes and towns in
          Nuremberg around 23&nbsp;April 1428. It summons a further assembly to
          Nuremberg on the Sunday after Corpus Christi, that is 6&nbsp;June, to
          which plenipotentiaries are to come with full powers and ready to say
          how many men their lords and towns can raise. The common people are to
          be divided into quarters, three of which equip the fourth; should the
          Hussites come in great strength, half are to march out. The last,
          seventh article lays down how a war wagon is to be equipped.
          <Qt
            publication={PUBLICATIONS.DRA9}
            href="https://www.digitale-sammlungen.de/de/view/bsb11833357?page=180"
            note="No. 130, pp. 164–165"
          />{' '}
          The campaign never took place, so according to Toman the resolution
          remained only on paper.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:e4297c33-ec66-4340-8470-3edba8f333cb"
          />
        </p>
        <p>
          The full text is printed in the <i>Deutsche Reichstagsakten</i> as no.
          130, from a contemporary copy in the Nuremberg archive. It is a loose
          sheet bearing on the back, in a contemporary hand,{' '}
          <Cit>Zettula einen streitwagen zu bestellen</Cit>. The document itself
          is undated. The date of around 23&nbsp;April 1428 was only assigned to
          it by the editor: according to Article 1 it was drawn up in Nuremberg,
          and the assembly summoned to Nuremberg for the Sunday after Corpus
          Christi 1428 is also attested by a letter of Bishop Konrad of Breslau.
          Earlier editors placed it in 1422 without any basis.
          <Qt
            publication={PUBLICATIONS.DRA9}
            href="https://www.digitale-sammlungen.de/de/view/bsb11833357?page=158"
            note="p. 142"
          />
          <Qt
            publication={PUBLICATIONS.DRA9}
            href="https://www.digitale-sammlungen.de/de/view/bsb11833357?page=180"
            note="No. 130, p. 164"
          />
        </p>
        <p>
          Toman printed only the seventh article, in adjusted spelling, and
          divided it into thirteen items.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:fdfeb0c4-7c80-460c-b70e-77199df5b2bd"
          />{' '}
          In substance he differs from the edition only in the item about the
          spears, where he reads <Cit>ein eisen schneidende haken</Cit>, while
          the edition has <Cit>am eisen sneidende hacken</Cit>, that is, cutting
          hooks on the iron. The translation of the seventh article was made
          from Toman&apos;s text and is left unchanged. I translate Articles 1–6
          from the edition.
          <Qt
            publication={PUBLICATIONS.DRA9}
            href="https://www.digitale-sammlungen.de/de/view/bsb11833357?page=181"
          />
        </p>
        <p>
          Translation notes: I translate <Cit>gerichte</Cit> in Article 5 as
          court districts. According to the editor, the <Cit>tůlle</Cit> in
          Article 7 is the tube or ferrule by which an iron point is fixed to
          the shaft of an arrow or spear.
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
              note="No. 130, pp. 164–165"
            />
          </li>
        </ol>
      </Col>
      <Col md={6}>
        <ol>
          <li>
            Counsel has been taken, and it has now been agreed here at Nuremberg
            to hold another assembly: to come here to Nuremberg on the Sunday
            after Corpus Christi, to be here by nightfall and to begin the
            business on the morning of the following day.
          </li>
          <li>
            Also to take counsel on the points, articles and proposals with
            which one is to come to the said assembly, so that no one need plead
            that he must take the matter back for consultation, for the time
            will be short enough as it is.
          </li>
          <li>
            Also that every prince, count, lord and town confer with their
            people, and especially with knights and squires, about this matter
            before the assembly, so that at the said assembly they can say who,
            to what extent and how many of their people they can command.
          </li>
          <li>
            Also that those who come to the assembly come with full powers in
            place of those who send them.
          </li>
          <li>
            And in particular that an order also be made among the common people
            as to how many men are to equip one man and in what manner. And this
            shall be done as follows: every prince, count, lord or town shall
            divide his towns, court districts and villages into four parts, so
            that three equip the fourth with armour, guns, crossbows, wagons,
            food and all other necessities that one is then to have.
          </li>
          <li>
            But should the Hussites come in such strength, then half shall march
            out, and the other half shall see to equipping the half that marches
            out in the manner written above.
          </li>
          <li>
            To equip a war wagon.
            <br />
            In the towns, 10 men to one wagon.
            <br />
            In the villages, 20 men to one wagon.
            <br />
            To each wagon, two handgunners with a sufficient amount of powder
            and lead.
            <br />
            Two crossbowmen, each with 2 threescore bolts.
            <br />
            Two men with flails.
            <br />
            Two men with spears that have an iron cutting hook at the back of
            the socket.
            <br />
            Two men with staff slings.
            <br />
            Four strong horses to each wagon.
            <br />
            Two strong drivers who have their own weapons.
            <br />
            One basket on the wagon to load stones into.
            <br />
            One iron shovel, 1 mattock, 1 trough, 1 axe, 1 stone pick.
            <br />
            One wagon chain, which shall be as long as three others combined.
          </li>
        </ol>
      </Col>
    </Row>
  </>
)
