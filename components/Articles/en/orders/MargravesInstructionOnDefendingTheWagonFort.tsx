import { Col, Row } from 'reactstrap'
import React from 'react'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const MargravesInstructionOnDefendingTheWagonFort = () => (
  <>
    <Row>
      <Col>
        <div
          className="anchor"
          id="margraves-instruction-on-defending-the-wagon-fort"
        />
        <h4>
          Instruction of Margrave Albrecht of 1475 on Defending the Wagon Fort
          <OdkazNaClanek id="margraves-instruction-on-defending-the-wagon-fort" />
        </h4>
        <p>The translation is based on that of PhDr. Zdeňka Kopková.</p>
        <p>
          The instruction dates from the time when the imperial army marched to
          relieve Neuss, besieged by Duke Charles the Bold of Burgundy, and
          Margrave Albrecht Achilles was among its leading commanders. It lays
          down how the army is to make ready for battle at daybreak: the men of
          Lübeck and the army of Münster are to take up position on the hill,
          reinforcements are to come out of Cologne, the wagon fort is to be
          strengthened, foot and horse are distributed to the wagons, the gates,
          the corners and the square, and the shooters are to fire by quarters.
          Margrave Albrecht is referred to in the third person, Lutz Schott and
          Köckeritz are named as wagon masters, and the instruction also reckons
          with gunfire from the town of Zons on the Rhine.
        </p>
        <p>
          The original wording was published by Felix Priebatsch from a copy in
          the Strasbourg city archive. He placed it, undated, among the orders
          he appended to the council of war of 25&nbsp;April 1475, which in his
          words partly date from later days. The council of war itself he gives
          only in summary.
          <Qt
            publication={PUBLICATIONS.PRIEBATSCH2}
            href="https://archive.org/details/politischecorres02albr/page/141/mode/1up"
            note="No. 101, pp. 141–142"
          />
          <Qt
            publication={PUBLICATIONS.PRIEBATSCH2}
            href="https://archive.org/details/politischecorres02albr/page/143/mode/1up"
            note="pp. 143–144"
          />
        </p>
        <p>
          Toman took the instruction from Joseph Würdinger.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:d9b9294a-9488-4e4f-961e-1984eba3e4fd"
          />{' '}
          Würdinger dated it to 15&nbsp;May 1475, citing the Nuremberg archive,
          and does not give it in its original wording but in a retelling in
          19th-century German.
          <Qt
            publication={PUBLICATIONS.WURDINGER2}
            href="https://www.digitale-sammlungen.de/de/view/bsb11684126?page=411"
          />{' '}
          His eight points cover only about a third of the order. He leaves out
          everything concerning the men of Lübeck and the army of Münster, the
          ships, Cologne, Zons, the troop masters, the foragers, the huts, the
          fires and the wagon horses, and merges some points. In places he
          departs from the original: the guns are to be distributed not to the
          four sides but into the wagon fort; a quarter of the horsemen is not
          to remain in front of the wagons but to dismount at the wagons, and
          the remaining horsemen are to come onto the square on foot; it is not
          the supreme commander with four captains who is to ride about, but
          Margrave Albrecht and those assigned to him, each with no more than
          two or three men. The point about special detachments for pursuing the
          enemy is not in the Strasbourg copy.
        </p>
        <p>
          PhDr. Zdeňka Kopková&apos;s translation was made from Würdinger&apos;s
          version. Where it matches the original I keep it; otherwise I adjust
          it to Priebatsch&apos;s text. The points Würdinger left out I
          translate anew.
        </p>
        <p>
          Translation notes: <Cit>Zeyl</Cit> is a row of wagons,{' '}
          <Cit>platz</Cit> the open square in the camp, <Cit>gereisig zeug</Cit>{' '}
          the horsemen and <Cit>wartleut</Cit> the watchmen. The numbers are
          written in Roman numerals in the source: I<sup>m</sup> = 1,000, V
          <sup>c</sup> = 500, II<sup>m</sup> = 2,000.
          <br />
          The sixes in point 17 (<Cit>den sechsen</Cit>) are the men who,
          according to point 7, are to stay by the wagons in the outer row, six
          at a time. In point 16 Priebatsch prints <Cit>deu</Cit>, evidently a
          misprint for <Cit>den</Cit>.
          <br />
          <Cit>Zoentz</Cit> is Zons on the Rhine. According to Priebatsch&apos;s
          index, <Cit>Gockeritz</Cit> is Köckeritz. As Priebatsch notes, Max
          Jähns mentions Lutz Schott von Schottenstein as the margrave&apos;s
          wagon master.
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
              note="pp. 143–144"
            />
          </li>
        </ol>
      </Col>
      <Col md={6}>
        <ol>
          <li>
            That the men of Lübeck break camp at once, take up position on the
            hill and dig in, and that guns and gear be lent to them.
          </li>
          <li>
            That the lord of Münster with his army likewise take up position at
            one end of the hill and that gear be lent to him as well.
          </li>
          <li>
            That the ships be taken across to the far bank, so that all the
            people, guns and other gear come up from the ships into the army.
          </li>
          <li>
            That word be sent at once to Cologne for the guests and others who
            are in the city to come out in haste to the fight with all their
            might.
          </li>
          <li>
            That the ditch and fortification (bastion) be improved everywhere,
            the cannons and other missile weapons distributed in the wagon fort
            and the pits inside the army filled in; and also that the horses be
            removed from the outer row, so that one can defend oneself.
          </li>
          <li>
            That everything in the town in the way of guns and gear be brought
            out at once and distributed in the wagon fort.
          </li>
          <li>
            As the companies of foot are drawn up, so they shall all come onto
            the square at daybreak, so that they may be distributed and sent
            into the wagon fort, but in such a way that everyone nevertheless
            leaves six men at his wagons in the outer row.
          </li>
          <li>
            That a quarter of the horsemen be made to dismount at the wagons and
            be distributed among them.
          </li>
          <li>
            That all huts be taken down and the inner wagons arranged so that
            there is room in the wagon fort.
          </li>
          <li>
            That the remaining horsemen also come onto the square, each as he is
            equipped, on foot, and that the horses all be saddled and bridled.
          </li>
          <li>
            That the troop masters of the princes be named at once and that each
            summon to him his four whom he is to have, when he comes onto the
            square, so that it goes quickly.
          </li>
          <li>
            That early at daybreak a watch be kept at all the gates to prevent
            any forager from driving, riding or walking out.
          </li>
          <li>
            That no harm be done to the army by gunfire from the defences of the
            town of Zons.
          </li>
          <li>
            That mounted captains also be appointed in the four parts and named.
          </li>
          <li>
            That Margrave Albrecht and those assigned to him be on horseback,
            and that none of them have more than two or three men with him, who
            are to ride about everywhere and bring the men to the defence where
            there is need.
          </li>
          <li>
            That 1,000 men be sent to each of the two gates, among them also
            some horsemen.
          </li>
          <li>
            That 500 men be sent into every outer corner of the wagon fort, to
            help the sixes defend on both sides where needed, up to the other
            corner that serves opposite them above, and with each some horsemen.
          </li>
          <li>That two thousand remain in the middle of the square.</li>
          <li>
            That the other companies all remain on the square and the trumpeters
            all be on the square, so that when a company steps forward to
            reinforce wherever there is need, they have the trumpeters with
            them.
          </li>
          <li>
            That the watchmen be relieved at daybreak and told how they are to
            conduct themselves in these matters.
          </li>
          <li>
            That the wagon masters Sir Lutz Schott and Köckeritz be on the
            square with those assigned to Margrave Albrecht.
          </li>
          <li>That everyone be roused and woken.</li>
          <li>That the watchmen start no skirmish.</li>
          <li>
            That all fires be put out and whatever huts of straw or wood are in
            the wagon fort be torn down, except the emperor&apos;s fire and
            huts.
          </li>
          <li>That all the wagon horses be put behind the town.</li>
          <li>
            That it be arranged that the handgunners and crossbowmen do not
            shoot in vain, and when one quarter has fired, the others hold back
            meanwhile until those who have fired have reloaded and spanned the
            crossbows, so that at least half of the shot is always ready.
          </li>
          <li>A copy of the above note has been given to each quarter.</li>
        </ol>
      </Col>
    </Row>
  </>
)
