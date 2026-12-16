import { Col, Row } from 'reactstrap'
import React from 'react'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const InstruktionVerteidigung = () => (
  <>
    <Row>
      <Col>
        <div
          className="anchor"
          id="margraves-instruction-on-defending-the-wagon-fort"
        />
        <h4>
          Instruktion des Markgrafen Albrecht von 1475 zur Verteidigung der
          Wagenburg
          <OdkazNaClanek id="margraves-instruction-on-defending-the-wagon-fort" />
        </h4>
        <p>
          Die Übersetzung geht auf die Übersetzung von PhDr. Zdeňka Kopková
          zurück.
        </p>
        <p>
          Die Instruktion stammt aus der Zeit, als das Reichsheer dem vom
          burgundischen Herzog Karl dem Kühnen belagerten Neuss zu Hilfe zog;
          Markgraf Albrecht Achilles gehörte zu seinen führenden Befehlshabern.
          Sie bestimmt, wie sich das Heer bei Tagesanbruch zum Kampf bereit
          machen soll: Die Lübecker und das Münstersche Heer sollen sich auf dem
          Berg lagern, aus Köln soll Verstärkung kommen, die Wagenburg soll
          befestigt werden, Fußvolk und Reiter werden auf die Wagen, die Tore,
          die Ecken und den Platz verteilt, und die Schützen sollen viertelweise
          schießen. Markgraf Albrecht wird darin in der dritten Person genannt,
          als Wagenburgmeister werden Lutz Schott und Köckeritz angeführt, und
          die Instruktion rechnet auch mit Beschuss aus der Stadt Zons am Rhein.
        </p>
        <p>
          Den ursprünglichen Wortlaut veröffentlichte Felix Priebatsch nach
          einer Abschrift im Straßburger Stadtarchiv. Er reihte ihn ohne Datum
          unter die Befehle ein, die er dem Kriegsrat vom 25.&nbsp;April 1475
          anfügte und die nach ihm zum Teil aus späteren Tagen stammen. Den
          Kriegsrat selbst gibt er nur im Auszug wieder.
          <Qt
            publication={PUBLICATIONS.PRIEBATSCH2}
            href="https://archive.org/details/politischecorres02albr/page/141/mode/1up"
            note="Nr. 101, S. 141–142"
          />
          <Qt
            publication={PUBLICATIONS.PRIEBATSCH2}
            href="https://archive.org/details/politischecorres02albr/page/143/mode/1up"
            note="S. 143–144"
          />
        </p>
        <p>
          Toman übernahm die Instruktion von Joseph Würdinger.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:d9b9294a-9488-4e4f-961e-1984eba3e4fd"
          />{' '}
          Würdinger datierte sie unter Berufung auf das Nürnberger Archiv auf
          den 15.&nbsp;Mai 1475 und gibt sie nicht im ursprünglichen Wortlaut
          wieder, sondern in einer Nacherzählung im Deutsch des 19.
          Jahrhunderts.
          <Qt
            publication={PUBLICATIONS.WURDINGER2}
            href="https://www.digitale-sammlungen.de/de/view/bsb11684126?page=411"
          />{' '}
          Seine acht Punkte decken nur etwa ein Drittel des Befehls ab. Er lässt
          alles aus, was die Lübecker und das Münstersche Heer, die Schiffe,
          Köln, Zons, die Rottmeister, die Futterknechte, die Hütten, die Feuer
          und die Wagenpferde betrifft, und fasst manche Punkte zusammen.
          Stellenweise weicht er vom Original ab: Die Büchsen sollen nicht an
          die vier Seiten, sondern in die Wagenburg verteilt werden; ein Viertel
          der Reiter soll nicht vor den Wagen bleiben, sondern bei den Wagen
          absitzen, und die übrigen Reiter sollen zu Fuß auf den Platz kommen;
          umherreiten soll nicht der Oberste Hauptmann mit vier Hauptleuten,
          sondern Markgraf Albrecht mit den ihm Zugeordneten, jeder mit
          höchstens zwei oder drei Leuten. Den Punkt über besondere Abteilungen
          zur Verfolgung des Feindes hat die Straßburger Abschrift nicht.
        </p>
        <p>
          Die Übersetzung von PhDr. Zdeňka Kopková entstand nach Würdingers
          Fassung. Wo sie dem Original entspricht, behalte ich sie bei, sonst
          passe ich sie an Priebatschs Text an. Die Punkte, die Würdinger
          auslässt, übersetze ich neu.
        </p>
        <p>
          Übersetzungshinweise: <Cit>Zeyl</Cit> ist die Wagenreihe,{' '}
          <Cit>platz</Cit> der freie Platz im Lager, <Cit>gereisig zeug</Cit>{' '}
          die Reiterei und <Cit>wartleut</Cit> die Wachen. Die Zahlen sind in
          der Vorlage römisch geschrieben: I<sup>m</sup> = 1000, V<sup>c</sup> =
          500, II<sup>m</sup> = 2000.
          <br />
          Die Sechs in Punkt 17 (<Cit>den sechsen</Cit>) sind die Männer, die
          nach Punkt 7 zu sechst bei den Wagen in der äußeren Reihe bleiben
          sollen. In Punkt 16 druckt Priebatsch <Cit>deu</Cit>, offenbar ein
          Druckfehler für <Cit>den</Cit>.
          <br />
          <Cit>Zoentz</Cit> ist Zons am Rhein. <Cit>Gockeritz</Cit> ist nach
          Priebatschs Register Köckeritz. Lutz Schott von Schottenstein nennt
          nach Priebatschs Anmerkung Max Jähns als markgräflichen
          Wagenburgmeister.
          <Qt
            publication={PUBLICATIONS.PRIEBATSCH2}
            href="https://archive.org/details/politischecorres02albr/page/144/mode/1up"
          />
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <ol>
          <li>
            Item das die von Lubeck zu stund an aufbrechen und sich uf den berg
            slahen und vergraben und das man in büchssen und zeug leyh.
          </li>
          <li>
            item das der von Münster mit seinem here sich auch an ein ort des
            bergs slah und das man im auch zeug leyh.
          </li>
          <li>
            item das man die schiff hinuber fure an jhenes land, damit alles
            volck buchssen und ander zeug herauf kom von den schiffen in das
            here.
          </li>
          <li>
            item das man von stund an gein Colen bestell, das die geßt und
            ander, so in der stat sind, eylends heraus kommen zum streit mit
            ganzer macht.
          </li>
          <li>
            item das man den graben und polwerck allenthalben besser und die
            buchsen und ander geschoß in die wagenburg teyl und die grüben
            inwendig des heres einwerf, auch die pferd von der eussersten zeyl
            thü, das man sich geweren moge.
          </li>
          <li>
            item alles, das in der stat ist von buchsen und gezeug, das man das
            von stund an heraus bring und in die wagenburg teyl.
          </li>
          <li>
            item wie die haufen des füßvolcks gar geordent sein, also sollen sie
            all auf dem platz kommen, so es tagt, das man es in die wagenburg
            teyl und schick, doch das gleichwol yedermann sechs bey seinen wagen
            in der eussern zeyl laß.
          </li>
          <li>
            item das man den gereisigen zeug ein viertail bey den wagen laß
            absteen und darein teyl.
          </li>
          <li>
            item das man alle hütten fallen laß und die inneren wegen also
            orden, das man geraum in der wagenburg habe.
          </li>
          <li>
            item das der uberig gereisig zeug auch auf den platz komm,
            yeglicher, als er geschickt ist, zu füssen und das die pferd alle
            gesattelt und gezaumt sein.
          </li>
          <li>
            item das die rottmaister von den fursten von stund an benennt werden
            und yeder sein vier zu im forder, die er haben soll, so er auf den
            platz kom, das es resch zugee.
          </li>
          <li>
            item das man frue mitsambt dem tag an allen thoren halt und verhütt,
            das kein futtrer außfare, reit oder gee.
          </li>
          <li>
            item das von der were aus der stat Zoentz dem here mit dem geschoß
            kein schad geschee.
          </li>
          <li>
            item das man auch in den vier tailn gereisig hauptleut gebe und die
            benenn.
          </li>
          <li>
            item das marggrave Albrecht und die, so im zugeben sein, auf den
            pferden sein, und ir keiner uber zwen oder drey bey im habe, die
            allenthalben umbrennen, die leut zu der were zu bringen, wo es nott
            ist.
          </li>
          <li>
            item das man zu den zweyen thoren zu yeglichem thor I<sup>m</sup>{' '}
            schick, auch darunder etlich gereisig.
          </li>
          <li>
            item das man in yegliche eusser eck der wagenburg V<sup>c</sup>{' '}
            schick, die do helfen den sechsen weren auf bed seiten, do es nott
            ist, auf das ander eck, das gegen in herauf dient und bey yedem
            etlich gereisig.
          </li>
          <li>
            item das II<sup>m</sup> mitten auf dem platz bleyben.
          </li>
          <li>
            item das die andern haufen all auf dem platz bleyben und das die
            trumeter all auf dem platz sind, wenn ein hauf zu der sterckung, wo
            es nott ist, zu wirt tretten, das sie die trumeter bey in haben.
          </li>
          <li>
            item das man die wartleut, so es tagt, ablose und die bevelh, wie
            sie sich in den dingen halten sollen.
          </li>
          <li>
            item das die wagenburgmaister her Lucz Schott und Gockeritz bey den
            sind, die zu marggrave Albrecht geordent sein auf den platz.
          </li>
          <li>item das man yederman munter und aufweck.</li>
          <li>item das die wartleut kein scharmitzel anfahen.</li>
          <li>
            item das man alle feur abthu und was in der wagenburg ist, von stro
            oder holzhütten, das man die abreise ausserhalb des keisers feur und
            hutten.
          </li>
          <li>item das man die wagenpferd alle hinder die stat thu.</li>
          <li>
            item das man bestell, das die buchsen und armbrostschutzen nit
            vergebens schiessen und wenn ein viertail abscheußt, das sich die
            andern dieweyl enthalten, bis die so abgeschossen haben und geladen
            und die armbrost gespannt sein, damit allwegen auf das mynst die
            helft vom geschoß gerüst sey.
          </li>
          <li>
            item in yedes virtail ist der obgeschriben zettel eine gegeben.
            <Qt
              publication={PUBLICATIONS.PRIEBATSCH2}
              href="https://archive.org/details/politischecorres02albr/page/143/mode/1up"
              note="S. 143–144"
            />
          </li>
        </ol>
      </Col>
      <Col md={6}>
        <ol>
          <li>
            Dass die Lübecker sofort aufbrechen, sich auf dem Berg lagern und
            eingraben und dass man ihnen Büchsen und Zeug leihe.
          </li>
          <li>
            Dass der von Münster sich mit seinem Heer ebenfalls an einem Ende
            des Berges lagere und dass man auch ihm Zeug leihe.
          </li>
          <li>
            Dass man die Schiffe an das jenseitige Ufer hinüberführe, damit
            alles Volk, die Büchsen und anderes Zeug von den Schiffen herauf ins
            Heer kommen.
          </li>
          <li>
            Dass man sofort nach Köln Bescheid gebe, dass die Gäste und andere,
            die in der Stadt sind, eilends mit ganzer Macht zum Kampf
            herauskommen.
          </li>
          <li>
            Dass man den Graben und die Befestigung (Bastion) überall
            verbessere, die Büchsen und anderes Geschoss in die Wagenburg
            verteile und die Gruben innerhalb des Heeres zuschütte; auch dass
            man die Pferde aus der äußeren Reihe entferne, damit man sich wehren
            könne.
          </li>
          <li>
            Dass man alles, was in der Stadt an Büchsen und Zeug ist, sofort
            herausbringe und in die Wagenburg verteile.
          </li>
          <li>
            Wie die Haufen des Fußvolks geordnet sind, so sollen sie alle bei
            Tagesanbruch auf den Platz kommen, damit man sie in die Wagenburg
            verteile und schicke, jedoch so, dass gleichwohl jeder sechs Mann
            bei seinen Wagen in der äußeren Reihe lasse.
          </li>
          <li>
            Dass man ein Viertel der Reiterei bei den Wagen absitzen lasse und
            unter sie verteile.
          </li>
          <li>
            Dass man alle Hütten abbreche und die inneren Wagen so ordne, dass
            man in der Wagenburg Raum habe.
          </li>
          <li>
            Dass die übrige Reiterei ebenfalls auf den Platz komme, jeder so
            gerüstet, wie er ist, zu Fuß, und dass die Pferde alle gesattelt und
            gezäumt seien.
          </li>
          <li>
            Dass die Rottmeister von den Fürsten sofort benannt werden und jeder
            seine vier, die er haben soll, zu sich fordere, wenn er auf den
            Platz kommt, damit es rasch gehe.
          </li>
          <li>
            Dass man früh bei Tagesanbruch an allen Toren Wache halte und
            verhüte, dass ein Futterknecht hinausfahre, -reite oder -gehe.
          </li>
          <li>
            Dass dem Heer von der Wehr der Stadt Zons aus mit dem Geschütz kein
            Schaden geschehe.
          </li>
          <li>
            Dass man auch in den vier Teilen reisige Hauptleute einsetze und sie
            benenne.
          </li>
          <li>
            Dass Markgraf Albrecht und die ihm Zugeordneten zu Pferde seien und
            keiner von ihnen mehr als zwei oder drei bei sich habe, die überall
            umherreiten, um die Leute zur Wehr zu bringen, wo es nötig ist.
          </li>
          <li>
            Dass man zu jedem der beiden Tore 1000 Mann schicke, darunter auch
            einige Reiter.
          </li>
          <li>
            Dass man in jede äußere Ecke der Wagenburg 500 Mann schicke, die
            dort den Sechsen helfen, auf beiden Seiten zu wehren, wo es nötig
            ist, bis zur anderen Ecke, die gegen sie herauf dient, und bei jeder
            einige Reiter.
          </li>
          <li>Dass zweitausend mitten auf dem Platz bleiben.</li>
          <li>
            Dass die anderen Haufen alle auf dem Platz bleiben und die Trompeter
            alle auf dem Platz seien, damit ein Haufe, wenn er zur Verstärkung
            antritt, wo es nötig ist, die Trompeter bei sich habe.
          </li>
          <li>
            Dass man die Wachen bei Tagesanbruch ablöse und ihnen befehle, wie
            sie sich in diesen Dingen verhalten sollen.
          </li>
          <li>
            Dass die Wagenburgmeister Herr Lutz Schott und Köckeritz auf dem
            Platz bei denen seien, die Markgraf Albrecht zugeordnet sind.
          </li>
          <li>Dass man jedermann munter mache und aufwecke.</li>
          <li>Dass die Wachen kein Scharmützel anfangen.</li>
          <li>
            Dass man alle Feuer lösche und, was in der Wagenburg an Stroh- oder
            Holzhütten ist, abreiße, außer dem Feuer und den Hütten des Kaisers.
          </li>
          <li>Dass man alle Wagenpferde hinter die Stadt bringe.</li>
          <li>
            Dass man anordne, dass die Büchsen- und Armbrustschützen nicht
            vergeblich schießen und, wenn ein Viertel geschossen hat, die
            anderen sich inzwischen zurückhalten, bis die, die geschossen haben,
            wieder geladen und die Armbrüste gespannt haben, damit immer
            mindestens die Hälfte der Schützen schussbereit sei.
          </li>
          <li>In jedes Viertel ist ein Exemplar des obigen Zettels gegeben.</li>
        </ol>
      </Col>
    </Row>
  </>
)
