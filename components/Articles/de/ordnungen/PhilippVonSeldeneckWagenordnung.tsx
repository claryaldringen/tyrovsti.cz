import { Col, Row } from 'reactstrap'
import React from 'react'
import Link from 'next/link'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const PhilippVonSeldeneckWagenordnung = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="philip-of-seldenecks-wagon-order" />
        <h4>
          Die sogenannte Wagenordnung Philipps von Seldeneck, Ende des 15.
          Jahrhunderts
          <OdkazNaClanek id="philip-of-seldenecks-wagon-order" />
        </h4>
        <p>
          Diese Wagenordnung ist in einem Kodex überliefert, den der fränkische
          Adlige Philipp von Seldeneck anlegen ließ. Die Handschrift wird heute
          in der Badischen Landesbibliothek in Karlsruhe (früher Großherzogliche
          Bibliothek) unter der Signatur Cod. Durlach 18 aufbewahrt und ist
          vollständig digitalisiert.
          <Qt publication={PUBLICATIONS.DURLACH18} /> Sie enthält eine deutsche
          Übersetzung des Vegetius und danach auf den Blättern 78r–87r die{' '}
          <i>Ordnung und geschick der wagenburg</i> mit 76 Paragraphen. Auf
          Blatt 87r schließt sich ein Nachtrag von 7 Paragraphen an,{' '}
          <i>Wie du mit wenig wägen ein wagenburg machen sollt</i>, der für
          kleinere Verhältnisse bestimmt ist. Auf weiteren Blättern wurden
          verschiedene Abhandlungen über die Heeresaufstellung und das
          Militärwesen im Allgemeinen eingetragen, die für Seldenecks Söhne
          bestimmt waren. Die Ordnung der Fußknechte und der Brief an den Sohn
          Friedrich sind{' '}
          <Link href="/deutsche-militaerordnungen#philipp-von-seldenecks-schriften-ueber-die-schlachtordnung">
            unten
          </Link>{' '}
          wiedergegeben. Aus Anmerkungen auf den Blättern 111b und 115b geht
          hervor, dass der Schreiber sie als alter Mann verfasste, der sich an
          die Kriege in Böhmen, Polen und Preußen als Ereignisse seiner Jugend
          erinnerte.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:93623095-6ff0-44b0-b4cd-e22e76c52925"
          />{' '}
          Toman nahm an, dass diese Einträge und der Nachtrag zur Wagenordnung
          von Seldenecks eigener Hand stammen. Die neuere Beschreibung der
          Handschrift schreibt die Ordnung und den Nachtrag jedoch einem
          einzigen Schreiber zu und die späteren Einträge nach Kurt Neubauer
          Seldenecks Sohn Hans.
          <Qt publication={PUBLICATIONS.KDIH} /> Auch die Datierung weicht ab:
          Max Jähns setzte die Einträge spätestens in das Jahr 1480,
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/325/mode/1up"
          />{' '}
          Neubauer datiert die Handschrift auf 1480–1493,
          <Qt publication={PUBLICATIONS.MRFH} /> und das Wasserzeichen des
          Papiers weist auf das letzte Viertel des 15. Jahrhunderts.
          <Qt publication={PUBLICATIONS.KDIH} /> Jähns bezweifelte zudem, dass
          Seldeneck die Wagenordnung selbst verfasst hat, und hielt sie eher für
          überliefertes Gut.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/325/mode/1up"
          />{' '}
          Diese Ordnung ist besonders bedeutsam, weil sie weitgehend die Art und
          Weise des Manövrierens mit Wagen und die Wagenaufstellung sowohl auf
          dem Marsch als auch in der Schlacht erläutert. Leider sind ihre
          Erklärungen bisweilen unverständlich.
        </p>
        <p>Übersetzt von PhDr. Zdeňka Kopková.</p>
        <p>&nbsp;</p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          <i>
            Zu merken notdurft, ordnung und geschick der wagenburg in ein feld
            zu den feinden und von den feinden.
          </i>
          <br />
          Zum ersten.
        </p>
        <ol>
          <li>
            It. ein gut wagenburgmeister, dem man getrauen möge und der wiss ime
            anfang und alle zugehorung zu geben und das zu sagen, und wess auch
            antwort um die frage der wagenburg, was die wagenburg innen halt,
            entscheid zu geben.
            <br />
            <i>Wie die reiswägen geschickt sollen sein.</i>
          </li>
          <li>
            It. ein jeglicher reiswagen zu der wagenburg geschickt mit ketten.
          </li>
          <li>
            It. zu jeglichem reiswagen gehorn drei redlich knecht zuvorderst,
            dass der ein kunn wohl fahren, und die zween sollen wohl gerüst sein
            mit ihren wehren und mit ihren dartschen uf den seiten, die allwegen
            uf den wagen warten und helfen futtern.
          </li>
          <li>
            It. ein jeglicher wagen soll haben zwue schaufeln und zwue hauen,
            und zween harken oder pickeln, und zwei multerlein, und etlich ubrig
            seile, auch ein oder zween ubrig sättel, die zugericht sein mit
            gurteu und stegeraf.
          </li>
          <li>
            It. es soll auch ein jeglicher wagen haben ein gut eimerich fäss-
            lein, das wohl gebundt sei und wasser halten möge.
          </li>
          <li>
            It. ein jegliche wagenburg soll (haben) sechszehn grosser fähnlen,
            die zwue farb haben, rot und weiss, der sichtbarlichkeit willen.
          </li>
          <li>
            It. darzu vier grosser fähnleiu bedarf der wagenburgmeister, die
            vier farb haben; an das eine gemalt sei hauptbuchsen, an das ander
            arm- brust, an das dritt helmbart und an das viert spiess, damit man
            dem volk unterrichtung geben möge.
          </li>
          <li>
            It. mehr gehort darzu, dass der wagenburgmeister hab ein red- lichen
            hauptmann bei ihme, mit dem er uber die wagenburg und der not- durft
            schaffen moge.
          </li>
          <li>
            It. mehr muss ein wagenburgmeister haben einen gezimmerten galgen
            und den henker darzu; das soll man alles führn auf ein wagen mit der
            wagenburg.
          </li>
          <li>
            It. es soll auch an dem galgen hangen ein schwert, ein kolb, ein
            strick, ein beil und ein besen.
            <br />
            <i>Nun merk die ausweisung der genannten stuck am galgen.</i>
          </li>
          <li>
            Item zum ersten, wer raubt, den soll man mit dem schwert richten.
          </li>
          <li>
            It. wer da stiehlt in dem heer, soll man an den galgen henken.{' '}
          </li>
          <li>
            It. wer im heer aufruhr macht mit schlagen oder anderen an des
            marschalks oder der hauptleut wissen und willen, den soll man mit
            dem beil umb cin hand strafen und ihme die abhauen.
          </li>
          <li>
            It. wer lügen aufbringt von den feinden, den soll man strafen mit
            dem besen oder nach ungenaden mit dem kolben durch die zeil oder
            gassen der wagenburg.
          </li>
          <li>
            It. vierundzwanzig geschickter und redlicher knecht sollen in-
            sonder auf den wagenburgmeister warten; der soll ihn unterrichtung
            gehen, die zeil der wagenburg zu führen.
          </li>
          <li>It. es soll auch zehen wägen ein antreiber haben.</li>
          <li>
            It. die führer der wagenburg sollen verständig und keck sein, und
            die weg des landes, die ebenen, berg und thale wissen haben.
          </li>
          <li>
            It. ein summ kammerbuchsen, die mit der wagenburg gehn und stein
            schiessen als gross als passkugel.
          </li>
          <li>
            It. ein summ buchsen, die blei schiessen als gross als die
            eier.{' '}
          </li>
          <li>
            It. aber mehr buchsen, die man nennt wagenbuchsen, der eine sechs
            zentner schwer sei.
          </li>
          <li>
            It. von solchen buchsen soll man ordnen zu den rennwägen: die
            hackenbuchsen mit zweien grossen buchsen und mit zweien klein
            buchsen, als sie vor genannt sein.
          </li>
          <li>
            It. zu diesem geschoss allen soll buchsenmeister, die domit
            schiessen können, und was notdurft zu den buchsen gehoren, das soll
            alles darzu gemacht werden und mit den buchsen führen.
          </li>
          <li>
            It. es soll auch darzu etlich hundert stabschlingen gemacht und
            geordnent werden, damit man stein werf, das ist zum sturm, auch ime
            schlagen wider ross und mann, fast gut.
            <br />
            <i>Brücken.</i>
          </li>
          <li>
            It. vier brücken gemacht mit balken oder tramen und mit brittern
            dass je ein wagen ein brücken tragen möge, wo es nöt geschehe, dass
            man damit die zeil der wagen über graben oder moose geführen möge.
          </li>
          <li>
            It. etlich hundert beschlagener mit zacken und ringen flegl oder
            drischl genannt, die dienen zu dem schlagen.
          </li>
          <li>
            It. auch etlich hundert aalspiess, die dienen zu dem sturm in die
            wagenburg.
            <br />
            <i>
              Wie man sich schicken soll mit der wagenburg über graben und über
              moose mit derm [denen?] brucken, die vorgeschrieben sein.
            </i>
          </li>
          <li>
            It. die vordersten wägen soll die brucken tragen, und so es not
            würd, so legt man solch brucken dar, und so das heer überkommt, so
            legt man die brucken wieder auf ihre wägen, und dieselben wägen
            sollen wieder hiefür an ihr ersten stätt, ob ihr wieder not würd,
            sein.
          </li>
          <li>
            It. der wagenburgmeister soll mit etlichen, die uf ihn warten, die
            moos und die gräben, vor che das heer darzu kommt, begehen und wohl
            ersuchen, wo die an dem engsten und am besten überzufahren wär; und
            ob er bei dem moos und graben holz findt, oder ehe er darzu käme,
            durch holz zuge, das soll er alles sammen bei zeit besehen, und sich
            darzu schicken, dass er wellen oder buschel machen lass, der
            jegliche mit dreien wieden gebundt sei, und in die graben und auf
            das moos legen lassen, damit den weg machen, dass die wagen und zeug
            darüber kommen mogen; ob aber die büsche zu weit von dem graben
            wären, so leg uf jeglichen wagen zwue, drei oder vier wellen, also
            gebundt, bis zu den graben oder moos führen.
            <br />
            <i>
              Nun merk, wie man die wagenburg, so das heer an ein hohe gebirg
              gedrungen würdt von den feinden, und nit von den bergen kommen
              mogt, über das gebirg zu bringen sei.
            </i>
          </li>
          <li>
            It. so soll der wagenburgmeister das fussvolk theilen und einem
            jeden wagen zehn oder zwanzig zugeben, und jeglicher seinen theil
            hinauf auf den berg bringen und wieder an den wagen antworten und
            machen.
          </li>
          <li>
            It. desgleichen so soll man die ross in aftersilen fassen, und bei
            den ersten auf die seiten dem ross zween oder drei zugeben, und auch
            bei dem kopf helfen, das pferd schalten oder ziehen, und das solchs
            gar heimlich an geschrei auf das stillst zugehe und geschche bei
            nacht, dass die feind nit wissen, was man thue oder handel.
          </li>
          <li>
            It. der wagenburgmeister soll die äusseren zeil der wägen, so gegen
            den feind ist, zum ersten abräumen lassen, und das gut, das so die-
            selben zeilwägen geben, ob das verloren sei, das muss man wägen, und
            bei derselben zeil herein in der wagenburg soll der wagenburgmeister
            ein verlorne rott volks schicken, dass dieselben in derselbigen zeil
            viel dampfs und rauchs machen mit feuchtem stroh oder heu, oder
            anders, was das mag gesein, damit man die feind mocht blenden, aber
            nichtdesterminder dabei die wart bestellen, ob die feind etwas
            wollten fürnehmen, das man des mocht innen werden.
          </li>
          <li>
            It. dasselbig volk und gesellen und das ander volk alles die nacht
            wachen und die ganze nacht zimmern, hauen, arbeten und klopfen, also
            wollt man den feind da beuten; mit dem geht die wagenburg und das
            volk dazwischen auf den berg; und so man auf den berg kommt, so mag
            man dann wohl aufblasen, ob man will. Dies ist das geschick der
            wagenburg über die berg.
          </li>
          <li>
            It. nun merk, wie man die langen spiess mit den hacken an dem sturm
            des vorigen heimlichen brauchen soll.
          </li>
          <li>
            It. nun merk die wagenburg, so du die vergraben willt, so mach den
            graben drei schritt weit hintan von den rädern der wagen.
          </li>
          <li>
            It. darzu vergiss des heimlichen grabens nit, der offentlich nit zu
            nennen ist.
            <br />
            <i>
              Der wagenburgmeister soll erkennen, was zu der wagenburg und dem
              läger gehöre.
            </i>
          </li>
          <li>
            It. holz, wasser und fütterung zu finden, steht der wagenburg und
            dem volk darinne zu; darnach soll der wagenburgmeister die wagenburg
            legen, und ob es sein not ist, alle nacht darumb fürschlagen.
          </li>
          <li>
            It. der wagenburgmeister soll selber alle läger, darzu die weg, auch
            berg und thale bei tag und nacht suchen, und niemand anders dann
            ihme selbst darumb getrauen.
            <br />
            <i>So man ein wagenburg zu machen anheben und ordnen will.</i>
          </li>
          <li>
            It. so soll der wagenburgmeister das volk überschlahen zu ross und
            zu fuss, und darauf, wie viel er wagen haben soll, darzu sein summ
            machen und anslaben, was man dessen notdürftig ist und am feld darzu
            haben muss.
          </li>
          <li>
            It. so der wagenburgmeister die wägen zählt und ein theilung damit
            macht nach fülle des volks zu ross und zu fuss, wie es darzu not-
            dürftig ist:
          </li>
          <li>
            It. so müssen zwölf tausend*) fussknecht ungefährlich sechst- halb
            hundert wägen haben.
          </li>
          <li>
            It. zu drei tausend pferden muss man haben drei hundert wagen.
          </li>
          <li>
            It. zu den obgemelten summ volks macht neunthalb hundert wägen, die
            man haben muss zu ihr notdurft.
          </li>
          <li>It. aus der summ magst du theilung nehmen.</li>
          <li>
            It. die mittelsten zwue zeil, darauf der platz soll werden, die soll
            haben hundert wägen, und an jeder zeil fünfzig wägen.
          </li>
          <li>
            It. die nächsten zwue zeil darnach uf beiden seiten sollen auch
            haben hundert wägen.
          </li>
          <li>
            It. darnach die äussersten zwue zeil sollen haben drei hundert
            wägen, und die drei hundert wägen soll man strecken in das feld, die
            sechs zeil hinuber das feld, als man reisen will.*)
          </li>
          <li>
            It. ob man dann daraus wollt machen acht zeil, so brich mitten die
            äusser zeil uf beiden seiten eine ab, und führ sie herfür zu der
            vor- dersten banner, so werden der zeil acht, so sie alle gleich
            fahren; und ob man mehr zeil wollt machen, so thue imme, wie vor
            geschrieben steht.
            <br />
            <i>So man von haus aus kommt zu dem nachtläger.</i>
          </li>
          <li>
            It. so soll man halten uf der weide und äussersten zeil wieder
            machen am läger mit der wagenburg, und dass die nit gar scheibelicht
            sei, sunder gestreckt nach der länge, und dass es hab ein gevierte
            gestalt und einen weiten, geraumen platz.
          </li>
          <li>
            It. so man in das läger gefahren ist, und etlich wägen über- blieben
            sein, so treih die zeil der wägen hart zusammen oder zu hauf, so
            kommen die übrigen wägen auch hinan; ob aber etlich wägen zu wenig
            wäre an den zeilen, so streck die wägen hinter sich, so wird die
            zeil ganz.{' '}
          </li>
          <li>
            It. so in den gassen nit thore sein, da sollen hinten und vornen aus
            jeglicher seiten drei wagen mit allen den, so zu den wagen gehören,
            stehen bleiben, und dieselben sollen darauf warten, das man ihnen
            über die läng die gassen nicht angewinne.
          </li>
          <li>
            It. es soll alle nacht ein jeglicher zeilführer für des obersten
            hauptmanns gezelt kommen, und soll die losung und auch, was man des
            morgens thun woll, ihm zu sagen fordern und das hören, und deshalb,
            soviel ihme gebühret, seiner zeil verkunden.
          </li>
          <li>
            It. ob man muss wägen haben und die nach speis oder ander notdurft
            schicken, dieselben wagen sollt du von allen zeilen von jeglicher
            ein theil nehmen, und dieselbigen lücken, da du die wägen
            ausgenommen hast, mach wieder zu und ganz. Und also ruck dieselbigen
            zeilen hinter sich und für sich, also machst du&apos;s wieder ganz;
            und so dann die wägen wieder kommen, so ruck dieselben zeil, dahin
            sie gehoren, wieder, wie vor- geschrieben steht, so kommen auch
            dieselbigen wägen wieder an ihren ort.
          </li>
          <li>
            It. mitten in dem platz soll der fürst liegen, und auf der rechten
            seiten sollen liegen des fürsten kammerer, und soll niemands anders
            uf dem platz liegen, dann der fürst mit seinen zugehorungen, rossen,
            hütten, gezelten, kanzleien, küchen, kirchen, kellern, und sunst
            anders niemands, dann von sein genad zu ihme auf den platz haben
            wollt.
          </li>
          <li>
            It. an der nächsten zeil an dem ring uf beden seiten solln liegen
            die grafen, freien, ritter und edeln.
          </li>
          <li>
            It. an den äussersten zween zeilen solln liegen die gemeinen guten
            leut von der landschaft.
          </li>
          <li>
            It. die besten von den städten solln liegen an den vier orten bei
            den thorn, dieselben sollen der thor hüten und der merken.
          </li>
          <li>
            It. der markt vor der wagenburg thor, darauf man wein und brot feil
            haben soll, die sollen zu den zweien seiten hinden an der wagen-
            burg liegen.
          </li>
          <li>
            It. man soll auch haben einen heerschreier, der do verkundt geleit
            und der wagenburg freiung und anders, das dem heer not ist.
          </li>
          <li>
            It. die buchsen uf den wägen und karren, auch das pulver, blei und
            ander gezeug, so zu der wagenburg gehort, darzu soll man einen
            besundern hauptmann geben, derselbig hauptmann soll des tags vor den
            wagen liegen, beschlossen in einem sundern haus.
            <br />
            <i>So man aus dem läger will fahren.</i>
          </li>
          <li>
            It. wie viel zeil liegen, also führ man sie hinaus die vordersten,
            wägen, und die in der krumb liegen, dieselben sollen sich strecken
            für- derlin, das ist uf rechten seiten; und uf der linken seiten
            zwuterhinaus, so vor die zeil gestreckt werden mag. Alsdaun so soll
            er halten bis so lang, dass die ander zeil mit dem banner herfür
            kommen und vornen gleich stehen.
            <br />
            <i>
              Also hat man die ordnung über land und dass jedermann wiss, wie er
              sich halten soll nach der rechten ordenung, so hör und hab acht.
            </i>
          </li>
          <li>
            Item zu der zeit, so man das erstmal ime heer aufbläst, so soll
            jeglicher sein ross tränken und futtern; und so man zum andermal
            bläst so soll jedermann anspannen; und so man zum drittenmal bläst,
            so soll jedermann auf den pferden sein und warten, wenn man sie von
            stat heisst fahren oder ziehen.
            <br />
            <i>Sunder arbeiter mit schaufeln zu den wägen.</i>
          </li>
          <li>
            It. hundert schaufel muss man zu allen andern vorgeschrieben stücken
            in der wagenburg auch haben, und denselbigen schaufeln muss man ein
            eigen hauptmann geben, der sie allemal dem wagenburgmeister antwort,
            so er der begeehrt und notdürftig ist, die zeilwege damit zu machen
            und raumen, die gräben auszuwerfen, und was die notdurft damit zu
            thun erheischt.
            <br />
            <i>
              Wie man ein wagenburg schicken soll zu dem streit, so man des
              warten(d) ist.
            </i>
          </li>
          <li>
            It. so soll der wagenburgmeister acht haben und sehen auf des feind
            wagenburg, und siehe auf der eben in der feind spitzen ihrer wagen-
            burg und arbeit ihr wagenburg mit den geschoss auf der rechten
            seiten, und siehe eben auf der feind wagenburg und ihren hauptmann,
            dass sie dir nit den vortheil angewinnen, darumb so brauch dein
            geschoss der buchsen gegen ihn bezeit, doch zu rechter mass, und
            mach sie mit dein geschoss irre, dass dir der wagenburghauptmann mit
            seinem geschick und vortheil zu nahent komm, ehe denn das volk an
            den streit tritt.
            <br />
            <i>
              Ob beide heer inne (sic) oder an bergen gegen oder zu einander
              kämen.
            </i>
          </li>
          <li>
            It. so soll der wagenburgmeister ernstlich und fleissig sein, dass
            er mit seiner wagenburg die weiten und grossen hohe vor den feinden
            mit ersten einnehme, dass er mit seiner wagenburg gegen den feind
            gein thal sunken moge, und ob er vorkommen moge, dass die feind
            solchen vortheil vor ihme nit einnehmen, das thu er; ob es aber wär,
            dass du in deinem vortheil lägst zwuschen den feinden, und der
            hauptmann oder der wagenburgmeister konnt zu keinem andern vortheil
            kommen, so verziehe in deinem vortheil und begibe den nit, und lass
            dich die feind suchen und zu dir kommen, und lass dich keins wegs
            aus dem vortheil reissen.
            <br />
            <i>Die wagenburg zu dem streit führen gegen den feind thue also:</i>
          </li>
          <li>
            It. mach acht zeil die wagenburg gemeinlich; ob aber des rei- sigen
            zeugs und des fussvolks so viel wär, so magst du zwölf oder vier-
            zehn daraus machen; und dass die wagenburg gleich in die vierung
            stund, so kann man daraus oder darinnen streits pflegen und auch das
            nacht- läger dem volk dester sicher darin haben; es soll auch die
            wagenburg mit dreien plätzen stehen und gehn gegen den feind.
          </li>
          <li>
            It. auch soll der wagenburgmeister schicken, dass die äusseren zeil
            mit den püchsenwägen und karren allweg unterfahren werden, zwuschen
            fünf wägen ein, so man anders die gehaben mag.*)
            <br />
            <i>
              Nun merk, wie man ein wagenburg schicken soll, eilens und bald zu
              schlagen.
            </i>
          </li>
          <li>
            It. so sie über land geht, so nehm der wagenburgmeister von den
            inderen zeilen allein ein theil wägen, und theil sie an die äussere
            zeil zu den vier orten, hinden und vorn; und so die wagenburg gehn
            würd, so schleuss mit denselben ortern die wagenburg zu, so mag man
            darinnen das volk schicken.
            <br />
            <i>
              Wie man die wagenburg legen soll, so man darin sturms warten will.
            </i>
          </li>
          <li>
            It. der wagenburgmeister soll die wagenburg schicken mit acht oder
            zehen zeilen, oder soviel man notdürftig ist zu dem zeug, und solle
            die wagenburg legen in die vierung, dass sie gleich lieg nach der
            läng und nach der breit. Der wagenburgmeister soll auch die äusseren
            zwue zeil mit dem buchsengeschoss auf karren und wägen an den vier
            orten der wagenburg und dazwuschen nach notdurft wohl versorgen.
          </li>
          <li>
            It. man soll auch die ross von der äussersten zeil der wägen nehmen
            und sie binden hinein in die inneren zeil, dass das volk an den
            wägen an dem sturm davon kein irrung hab.
          </li>
          <li>
            It. man soll auch die wagenburg nit zu eng führn mit dem an- fahren,
            dass man die buchsen gegen den feind daraus brauchen mag; darzu soll
            man auch die wagen nit zu eng in einander führen, dass die haupt-
            buchsenschützen *) nit zu hoch darumb schiessen müssen, sunder der
            feind pferd zu den fürbugen zielen und schiessen.
          </li>
          <li>
            It. man soll auch in der wagenburg gassen durch die zeil machen,
            dass die haufen mögen zusammenkommen und einer dem andern zu hilf
            und auch an den sturm mogen reiten.
            <br />
            <i>
              So man gern darinnen wäre, wie man sich eilens darzu schicken soll
              bei nacht oder tag.
            </i>
          </li>
          <li>
            It. so wend sich der fuhrmann auf die linken seiten, der ander auf
            die rechten seiten auf den platz; verstehe und merks recht: die drei
            zeil auf der rechten hand, die wenden sich auf die linken seiten,
            und die zu der linken seiten wenden sich auf die rechten hand,
            inmassen wie sie in dem läger stehn, dass sie auf dem platz aus dem
            läger fahren, auf welche seiten sie welln.
            <br />
            <i>
              Wie man von den feinden ziehen muss an ein besser gewahrsam, ob
              man von den feinden an ein läger zusehr beschwert würd.
            </i>
          </li>
          <li>
            It. so soll der wagenburgmeister etlich wägen in der äussersten
            zeil, die do leer sein, zu gesicht den feinden in der nacht oder an
            dem tag stehn lassen; und so man durch eine enge muss fahren, so
            soll der wagenburgmeister vier zeilen führn, und soll sie vornen
            kurz lassen und dieselbigen lassen still halten. Dardurch lässt man
            gelin den ganzen zeug und darzu die wagenburg; und so das alles
            überkommt, so schliess vornen, bis das hintertheil auch hin
            nachkommt; alsdann so geht die wagenburg also, wie vor angezeigt.*)
          </li>
          <li>
            It. wär es aber, dass du durch einen wald musst mit der wagen- burg,
            der einer halben tagreis breit wär ongefährt, so schick die wagen-
            burg uf das genest **) zusammen in vier zeil, und soviel fussknecht
            darzu mit hauen oder hacken, als du gehaben magst, dass sie den
            zeilen der wägen raume machen neben dem weg; und so man dann über
            wald kommt, so schick und richt die wagenburg wieder über land zu
            gehn mit soviel zeilen, als man der feind halben notdürftig ist.
            <br />
            <i>
              So du willt ufbrechen mit dem heer und willt von den feinden oder
              sunst an ein ander statt ziehen.
            </i>
          </li>
          <li>
            It. so soll zuvorderst, ehe man aufbricht, der feldhauptmann oder
            der fürst, so er selber ime feld ist, durch die heerschreier lassen
            gebieten bei leib und gut, dass jedermann sein herdstatt und feuer
            ab- löscht, damit kein feuer auskomme, dass dem heer nit entzundung
            und schaden brächt.
          </li>
          <li>
            It. ist dann das feld enge, so theil das volk zu ross und zu fuss,
            wie das feld leiden mag, so sie nit in der wagenburg konnen ziehen.
          </li>
          <li>
            It. so du abbrichst und die wagenburg geht über land mit acht
            zeilen, und willt du dann machen sechszehn ***) zeil, so chaff
            [schaff?] uf der rechten seiten die vier zeil nach mit vier roten
            bannern, und im abbruch mach vier gelber banner, und auf der rechten
            hand ein farbe; desgleichen mach uf der linken seiten im abbruch
            auch ein farb, und auf der linken seiten zwuschen den zeilen auch
            vier banner, die weiss sein, und vornen im ab- bruch vier banner
            auch mit einer farb.
            <br />
            <i>
              Also hast du die ordenung eigentlich, wie und was aus notdurft zu
              einer wagenburg gehört.
            </i>
          </li>
        </ol>
        <ol>
          <li>
            Item wie du mit wenig wägen ein wagenburg machen sollt, dich mit
            grosserem darnach habst zu richten.
          </li>
          <li>
            Item wenn einer III hundert wagen hot, und will die zu einer
            wagenburg machen, so soll er machen:
          </li>
          <li>
            Item XLV wagen zu der ersten zeil, item XXV wagen zu der andern
            zeil, item XV wagen zu der dritten zeil, item XV wagen zu der
            vierten zeil, item XXV wagen zu der fünften zeil.
          </li>
          <li>Item XLV wagen aber zu der äussern zeil.</li>
          <li>
            Item darnach soll er machen zween schliessflügel, der jeglicher
            flügel einer soll haben item XV oder XIIII wagen.
          </li>
          <li>
            Item er soll auch zween lang rennflügel,*) der jeglicher einer soll
            haben, wie hernach folgt, item XXXXX oder ein wenig minder
            wagen.{' '}
          </li>
          <li>
            Item dieselben sollen uf jeglicher seiten einer am alleräussersten
            sein, und wo das not thut, so sollen die fürschlagen und zu statten
            kommen, das alles konn ein verständiger geübter hauptmann wohl
            bessern.
            <Qt
              publication={PUBLICATIONS.TOMAN}
              href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:0f255aab-b59c-4264-afd5-d7b478bccea2"
            />
            <Qt
              publication={PUBLICATIONS.DURLACH18}
              href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055344"
            />
            <Qt
              publication={PUBLICATIONS.JAHNS1889}
              href="https://archive.org/details/geschichtederkr00jhgoog/page/306/mode/1up"
            />
          </li>
        </ol>
      </Col>
      <Col md={6}>
        <p>
          <i>
            Zu beachten: die Erfordernisse, Ordnung und Geschicklichkeit der
            Wagenburg im Feld gegen den Feind und vom Feind weg.
          </i>
          <br />
          Erstens.
        </p>
        <ol>
          <li>
            Ein guter Wagenburgmeister, dem man vertrauen kann und der weiß, wie
            er den Anfang und alles Zugehörige zu gestalten und anzuweisen hat,
            und der auch eine entscheidende Antwort auf die Frage geben kann,
            was die Wagenburg in sich birgt.
            <br />
            <i>Wie die Reisewagen ausgerüstet sein sollen.</i>
          </li>
          <li>
            Jeder Reisewagen ist mit Ketten an die Wagenburg anzuschließen.
          </li>
          <li>
            Zu jedem Reisewagen gehören drei redliche Knechte ganz vorne, so
            dass einer gut fahren kann, und die anderen zwei sollen gut gerüstet
            sein mit ihren Waffen und mit ihren Tartschen an den Seiten, stets
            beim Wagen warten und beim Beladen helfen.
          </li>
          <li>
            Jeder Wagen soll zwei Schaufeln und zwei Hauen, und zwei Rechen oder
            Pickel, und zwei Hippen (kleine Sicheln an einem langen Stiel mit
            einem kleinen Haken auf der Rückseite) haben, sowie etliche übrige
            Seile, auch einen oder zwei übrige Sättel, die mit Gurten und
            Steigbügeln versehen sind.
          </li>
          <li>
            Jeder Wagen soll auch ein gutes eimergroßes Fässlein haben, das gut
            gebunden ist und Wasser halten kann.
          </li>
          <li>
            Jede Wagenburg soll sechzehn große Fähnlein in zwei Farben haben,
            rot und weiß, der Sichtbarkeit wegen.
          </li>
          <li>
            Dazu benötigt der Wagenburgmeister vier große Fähnlein in vier
            Farben; auf eines soll ein Geschütz gemalt sein, auf das zweite eine
            Armbrust, auf das dritte eine Hellebarde und auf das vierte ein
            Spieß, damit man dem Volk Anweisungen geben kann.
          </li>
          <li>
            Ferner muss der Wagenburgmeister einen redlichen Hauptmann bei sich
            haben, mit dem er die Wagenburg und ihre Erfordernisse verwalten
            kann.
          </li>
          <li>
            Ferner muss ein Wagenburgmeister einen gezimmerten Galgen und einen
            Henker dazu haben; all dies soll auf einem Wagen mit der Wagenburg
            geführt werden.
          </li>
          <li>
            Am Galgen sollen auch ein Schwert, ein Kolben, ein Strick, ein Beil
            und ein Besen hängen.
            <br />
            <i>Nun merke die Bedeutung der genannten Gegenstände am Galgen.</i>
          </li>
          <li>Erstens: Wer raubt, soll mit dem Schwert gerichtet werden.</li>
          <li>Wer im Heer stiehlt, soll am Galgen gehängt werden.</li>
          <li>
            Wer im Heer Aufruhr stiftet durch Schlagen oder Anderes ohne Wissen
            und Willen des Marschalls oder der Hauptleute, dem soll mit dem Beil
            die Hand abgehauen werden.
          </li>
          <li>
            Wer Lügen über den Feind verbreitet, soll mit dem Besen bestraft
            werden oder in Ungnade mit dem Kolben durch die Reihen oder Gassen
            der Wagenburg getrieben werden.
          </li>
          <li>
            Vierundzwanzig geschickte und redliche Knechte sollen eigens den
            Wagenburgmeister begleiten; er soll ihnen Anweisung geben, wie die
            Reihen der Wagenburg zu führen sind.
          </li>
          <li>Auch sollen je zehn Wagen einen Antreiber haben.</li>
          <li>
            Die Führer der Wagenburg sollen verständig und kühn sein und die
            Wege des Landes, die Ebenen, Berge und Täler kennen.
          </li>
          <li>
            Eine Anzahl Kammerbüchsen, die mit der Wagenburg ziehen und Steine
            verschießen, so groß wie Kanonenkugeln.
          </li>
          <li>Eine Anzahl Büchsen, die Blei verschießen, so groß wie Eier.</li>
          <li>
            Aber noch mehr Büchsen, die man Wagenbüchsen nennt, deren jede sechs
            Zentner wiegt.
          </li>
          <li>
            Von solchen Büchsen soll man für die Sturmwagen zuteilen: die
            Hakenbüchsen mit zwei großen Büchsen und mit zwei kleinen Büchsen,
            wie zuvor benannt.
          </li>
          <li>
            Für all dieses Geschütz sollen Büchsenmeister bereitgestellt werden,
            die damit schießen können, und was an Bedarf zu den Büchsen gehört,
            soll alles vorbereitet und mit den Büchsen geführt werden.
          </li>
          <li>
            Auch sollen dazu etliche hundert Stabschleudern angefertigt und
            bereitgestellt werden, um Steine zu werfen; dies ist für den Sturm
            nötig und auch im Kampf gegen Ross und Mann sehr nützlich.
            <br />
            <i>Brücken.</i>
          </li>
          <li>
            Vier Brücken, gebaut aus Balken oder Tramen und mit Brettern, so
            dass jeder Wagen eine Brücke tragen kann und bei Bedarf die
            Wagenreihen über Gräben oder Moore geführt werden können.
          </li>
          <li>
            Etliche hundert beschlagene Flegel mit Zacken und Ringen, auch
            Dreschflegel genannt, die zum Schlagen dienen.
          </li>
          <li>
            Auch etliche hundert Aalspieße, die zum Sturm auf die Wagenburg
            dienen.
            <br />
            <i>
              Wie man mit der Wagenburg über Gräben und Moore mittels der oben
              beschriebenen Brücken verfahren soll.
            </i>
          </li>
          <li>
            Die vordersten Wagen sollen die Brücken tragen, und wenn es nötig
            wird, legt man solche Brücken aus, und wenn das Heer hinüber ist,
            legt man die Brücken wieder auf ihre Wagen, und dieselben Wagen
            sollen wieder an ihre ursprüngliche Stelle, falls man sie erneut
            braucht.
          </li>
          <li>
            Der Wagenburgmeister soll mit etlichen Leuten, die ihm zugeteilt
            sind, die Moore und Gräben inspizieren, bevor das Heer dort ankommt,
            und sorgfältig erkunden, wo sie am engsten und am besten zu
            überqueren sind; und wenn er bei den Mooren und Gräben Holz findet,
            oder wenn er vorher durch Wald zieht, soll er alles rechtzeitig
            besehen und veranlassen, dass Faschinen oder Bündel gemacht werden,
            jede mit drei Weiden gebunden, und sie in die Gräben und auf die
            Moore legen lassen, damit ein Weg geschaffen wird, über den die
            Wagen und die Ausrüstung fahren können; wenn aber das Gebüsch zu
            weit von den Gräben entfernt ist, dann lade man auf jeden Wagen
            zwei, drei oder vier ebenfalls gebundene Faschinen und transportiere
            sie zum Graben oder Moor. Nun merke, wie die Wagenburg über Berge zu
            bringen ist, wenn das Heer vom Feind in hohes Gebirge getrieben wird
            und nicht von den Bergen herunterkommen kann.
          </li>
          <li>
            Dann soll der Wagenburgmeister das Fußvolk aufteilen und jedem Wagen
            zehn oder zwanzig Mann zuweisen, und jeder soll seinen Teil den Berg
            hinauftragen und ihn wieder auf den Wagen laden.
          </li>
          <li>
            Ebenso soll man die Pferde in Hintergeschirre fassen, und bei den
            vorderen auf den Seiten dem Pferd zwei oder drei Mann zugeben, und
            auch am Kopf helfen, das Pferd zu schieben oder zu ziehen, und dies
            alles muss ganz heimlich, ohne Geschrei und so still wie möglich in
            der Nacht geschehen, damit der Feind nicht weiß, was man tut oder
            unternimmt.
          </li>
          <li>
            Der Wagenburgmeister soll die äußere Reihe der Wagen, die dem Feind
            zugewandt ist, zuerst räumen lassen, und die Güter, die diese
            Reihenwagen tragen, ob sie verloren seien, das muss man abwägen, und
            bei derselben Reihe innerhalb der Wagenburg soll der
            Wagenburgmeister eine verlorene Rotte Volks entsenden, damit diese
            in jener Reihe viel Dampf und Rauch machen mit feuchtem Stroh oder
            Heu, oder anderem, was dazu dienen mag, damit man die Feinde blenden
            kann, aber nichtsdestotrotz dabei die Wache bestellen, ob die Feinde
            etwas unternehmen wollten, damit man dies erfahren kann.
          </li>
          <li>
            Dasselbe Volk und die Gesellen und das andere Volk sollen alle die
            Nacht wachen und die ganze Nacht zimmern, hauen, arbeiten und
            klopfen, als wolle man den Feind dort angreifen; damit geht die
            Wagenburg und das Volk dazwischen auf den Berg; und wenn man auf den
            Berg kommt, kann man dann wohl aufblasen, wenn man will. Dies ist
            die Kunst, die Wagenburg über die Berge zu bringen.
          </li>
          <li>
            Nun merke, wie man die langen Spieße mit den Haken beim vorherigen
            Sturm heimlich gebrauchen soll.
          </li>
          <li>
            Nun merke zur Wagenburg: Willst du sie mit einem Graben befestigen,
            so mache den Graben drei Schritte hinter den Rädern der Wagen.
          </li>
          <li>
            Dazu vergiss den geheimen Graben nicht, der öffentlich nicht zu
            nennen ist.
            <br />
            <i>
              Der Wagenburgmeister soll erkennen, was zur Wagenburg und zum
              Lager gehört.
            </i>
          </li>
          <li>
            Holz, Wasser und Futter zu finden, obliegt der Wagenburg und dem
            Volk darin; danach soll der Wagenburgmeister die Wagenburg
            aufstellen, und wenn es nötig ist, jede Nacht einen Verhau darum
            schlagen.
          </li>
          <li>
            Der Wagenburgmeister soll selbst alle Lager, dazu die Wege, auch
            Berge und Täler bei Tag und Nacht erkunden, und niemandem anderem
            als sich selbst darin vertrauen.
            <br />
            <i>Wenn man eine Wagenburg zu bauen anfangen und ordnen will.</i>
          </li>
          <li>
            Dann soll der Wagenburgmeister das Volk zu Ross und zu Fuß
            überschlagen und danach berechnen, wie viele Wagen er haben soll,
            seine Gesamtzahl ermitteln und bestimmen, was man davon benötigt und
            im Feld dazu haben muss.
          </li>
          <li>
            Wenn der Wagenburgmeister die Wagen zählt und eine Teilung macht
            nach der Menge des Volks zu Ross und zu Fuß, wie es dazu nötig ist:
          </li>
          <li>
            So müssen zwölftausend Fußknechte ungefähr fünfhundertfünfzig Wagen
            haben.
          </li>
          <li>Zu dreitausend Pferden muss man dreihundert Wagen haben.</li>
          <li>
            Zu der oben genannten Menge Volks macht das achthundertfünfzig
            Wagen, die man zu ihrem Bedarf haben muss.
          </li>
          <li>Aus dieser Summe kannst du die Teilung nehmen.</li>
          <li>
            Die mittleren zwei Reihen, auf denen der Platz sein soll, sollen
            hundert Wagen haben, und in jeder Reihe fünfzig Wagen.
          </li>
          <li>
            Die nächsten zwei Reihen danach auf beiden Seiten sollen ebenfalls
            hundert Wagen haben.
          </li>
          <li>
            Danach die äußersten zwei Reihen sollen dreihundert Wagen haben, und
            die dreihundert Wagen soll man ins Feld strecken, die sechs Reihen
            über das Feld, wie man ziehen will.
          </li>
          <li>
            Wollte man daraus acht Reihen machen, so breche man in der Mitte die
            äußere Reihe auf beiden Seiten ab und führe sie nach vorne zum
            vordersten Banner, so werden es acht Reihen, wenn sie alle gleich
            fahren; und wollte man mehr Reihen machen, so tue man es wie
            vorgeschrieben.
            <br />
            <i>Wenn man von zu Hause zum Nachtlager kommt.</i>
          </li>
          <li>
            Dann soll man auf der Weide halten und die äußerste Reihe wieder am
            Lager mit der Wagenburg bilden, und sie soll nicht ganz rund sein,
            sondern in die Länge gestreckt, und eine viereckige Gestalt und
            einen weiten, geräumigen Platz haben.
          </li>
          <li>
            Wenn man ins Lager gefahren ist und einige Wagen übrig geblieben
            sind, so treibe die Reihe der Wagen eng zusammen oder zu Haufe, dann
            kommen die übrigen Wagen auch hinein; wenn aber einige Wagen an den
            Reihen zu wenig wären, so strecke die Wagen nach hinten, so wird die
            Reihe ganz.
          </li>
          <li>
            Wo in den Gassen keine Tore sind, sollen hinten und vorne auf jeder
            Seite drei Wagen mit allem, was zu den Wagen gehört, stehen bleiben,
            und dieselben sollen darauf achten, dass man ihnen über die Länge
            die Gassen nicht abgewinnt.
          </li>
          <li>
            Jede Nacht soll jeder Reihenführer vor das Zelt des obersten
            Hauptmanns kommen und soll die Losung und auch, was man des Morgens
            tun will, zu erfahren fordern und anhören, und danach, soweit es ihm
            gebührt, seiner Reihe verkünden.
          </li>
          <li>
            Wenn man Wagen braucht und sie nach Speise oder anderem Bedarf
            schicken muss, sollst du dieselben Wagen von allen Reihen nehmen,
            von jeder einen Teil, und die Lücken, wo du die Wagen herausgenommen
            hast, wieder schließen und ganz machen. Und so rücke diese Reihen
            nach hinten und nach vorne, so machst du sie wieder ganz; und wenn
            die Wagen wiederkommen, rücke die Reihen, wohin sie gehören, wieder
            zurück, wie vorgeschrieben, so kommen auch die Wagen wieder an ihren
            Ort.
          </li>
          <li>
            Mitten auf dem Platz soll der Fürst liegen, und auf der rechten
            Seite sollen des Fürsten Kämmerer liegen, und niemand anderes soll
            auf dem Platz liegen als der Fürst mit seinem Zubehör, Pferden,
            Hütten, Zelten, Kanzleien, Küchen, Kirchen, Kellern, und sonst
            niemand, es sei denn, Seine Gnaden wollte jemanden zu sich auf den
            Platz haben.
          </li>
          <li>
            In der nächsten Reihe am Ring auf beiden Seiten sollen die Grafen,
            Freiherren, Ritter und Edlen liegen.
          </li>
          <li>
            In den äußersten zwei Reihen sollen die gemeinen guten Leute aus der
            Landschaft liegen.
          </li>
          <li>
            Die Besten aus den Städten sollen an den vier Ecken bei den Toren
            liegen; sie sollen die Tore und die Märkte bewachen.
          </li>
          <li>
            Der Markt vor dem Tor der Wagenburg, auf dem man Wein und Brot
            feilbieten soll, soll zu beiden Seiten hinten an der Wagenburg
            liegen.
          </li>
          <li>
            Man soll auch einen Heerrufer haben, der Geleit und Schutz der
            Wagenburg und anderes, was das Heer benötigt, verkündet.
          </li>
          <li>
            Die Büchsen auf den Wagen und Karren, auch das Pulver, Blei und
            anderes Gerät, das zur Wagenburg gehört, dazu soll man einen
            besonderen Hauptmann geben; derselbe Hauptmann soll des Tages vor
            den Wagen liegen, eingeschlossen in einem besonderen Haus.
            <br />
            <i>Wenn man aus dem Lager fahren will.</i>
          </li>
          <li>
            So viele Reihen liegen, so führe man sie hinaus, die vordersten
            Wagen, und die in der Krümmung liegen, sollen sich nach vorne
            strecken, das ist auf die rechte Seite; und auf der linken Seite
            hinaus, soweit die Reihe gestreckt werden kann. Dann soll er halten,
            bis die andere Reihe mit dem Banner nach vorne kommt und vorne
            gleich steht.
            <br />
            <i>
              So hat man die Ordnung über Land, und damit jedermann wisse, wie
              er sich nach der rechten Ordnung halten soll, so höre und gib
              acht.
            </i>
          </li>
          <li>
            Zu der Zeit, wenn man das erste Mal im Heer aufbläst, soll jeder
            sein Pferd tränken und füttern; und wenn man zum zweiten Mal bläst,
            soll jeder anspannen; und wenn man zum dritten Mal bläst, soll jeder
            auf den Pferden sein und warten, wann man ihnen befiehlt,
            aufzubrechen oder zu ziehen.
            <br />
            <i>Besondere Arbeiter mit Schaufeln zu den Wagen.</i>
          </li>
          <li>
            Hundert Schaufeln muss man zu allen anderen vorgeschriebenen Dingen
            in der Wagenburg auch haben, und für diese Schaufeln muss man einen
            eigenen Hauptmann bestimmen, der sie jedesmal dem Wagenburgmeister
            zuführt, wenn er sie verlangt und braucht, um die Reihenwege damit
            zu machen und zu räumen, die Gräben auszuheben, und was die
            Notwendigkeit sonst erfordert.
            <br />
            <i>
              Wie man eine Wagenburg zum Kampf ordnen soll, wenn man dessen
              gewärtig ist.
            </i>
          </li>
          <li>
            Der Wagenburgmeister soll achtgeben und auf des Feindes Wagenburg
            schauen, und in der Ebene auf die Spitze der feindlichen Wagenburg
            achten und deren Wagenburg mit dem Geschütz auf der rechten Seite
            bearbeiten, und genau auf die feindliche Wagenburg und deren
            Hauptmann achten, dass sie dir nicht den Vorteil abgewinnen; darum
            gebrauche dein Büchsengeschütz beizeiten gegen sie, aber mit rechtem
            Maß, und bringe sie mit deinem Geschütz in Verwirrung, damit dir der
            Wagenburghauptmann mit seinem Geschick und Vorteil nicht zu nahe
            kommt, bevor das Volk in den Kampf tritt.
            <br />
            <i>
              Wenn beide Heere in der Ebene oder an Bergen gegen- oder
              zueinander kämen.
            </i>
          </li>
          <li>
            Der Wagenburgmeister soll ernstlich und fleißig darauf bedacht sein,
            dass er mit seiner Wagenburg die weiten und großen Höhen vor den
            Feinden als Erster einnimmt, damit er mit seiner Wagenburg gegen den
            Feind ins Tal sinken kann, und wenn er verhindern kann, dass die
            Feinde solchen Vorteil vor ihm einnehmen, so tue er es; wenn es aber
            so wäre, dass du in deinem Vorteil zwischen den Feinden lägst und
            der Hauptmann oder Wagenburgmeister zu keinem anderen Vorteil kommen
            könnte, so verweile in deinem Vorteil und gib ihn nicht auf, und
            lass die Feinde dich suchen und zu dir kommen, und lass dich
            keineswegs aus dem Vorteil reißen.
            <br />
            <i>Die Wagenburg zum Kampf gegen den Feind führen, tue also:</i>
          </li>
          <li>
            Mache die Wagenburg allgemein mit acht Reihen; wenn aber der
            Reisigen und des Fußvolks so viele wären, kannst du zwölf oder
            vierzehn daraus machen; und damit die Wagenburg gleich ins Viereck
            steht, kann man daraus oder darin kämpfen und auch das Nachtlager
            dem Volk desto sicherer darin haben; die Wagenburg soll auch mit
            drei Plätzen gegen den Feind stehen und gehen.
          </li>
          <li>
            Auch soll der Wagenburgmeister veranlassen, dass die äußeren Reihen
            stets mit Büchsenwagen und Karren durchsetzt werden, zwischen je
            fünf Wagen einer, sofern man sie haben kann.
            <br />
            <i>
              Nun merke, wie man eine Wagenburg ordnen soll, um eilends und bald
              zu schlagen.
            </i>
          </li>
          <li>
            Wenn sie über Land geht, nehme der Wagenburgmeister von den inneren
            Reihen nur einen Teil Wagen und teile sie an die äußere Reihe zu den
            vier Ecken, hinten und vorne; und wenn die Wagenburg sich in
            Bewegung setzt, schließe mit denselben Ecken die Wagenburg, dann
            kann man darin das Volk aufstellen.
            <br />
            <i>
              Wie man die Wagenburg aufstellen soll, wenn man darin einen Sturm
              erwarten will.
            </i>
          </li>
          <li>
            Der Wagenburgmeister soll die Wagenburg mit acht oder zehn Reihen
            ordnen, oder so viele man für die Ausrüstung braucht, und soll die
            Wagenburg ins Viereck legen, dass sie gleich in der Länge und in der
            Breite liegt. Der Wagenburgmeister soll auch die äußeren zwei Reihen
            mit Büchsengeschütz auf Karren und Wagen an den vier Ecken der
            Wagenburg und dazwischen nach Bedarf gut versorgen.
          </li>
          <li>
            Man soll auch die Pferde von der äußersten Reihe der Wagen nehmen
            und sie hinein in die inneren Reihen binden, damit das Volk an den
            Wagen beim Sturm dadurch nicht behindert wird.
          </li>
          <li>
            Man soll auch die Wagenburg nicht zu eng zusammenfahren, damit man
            die Büchsen gegen den Feind daraus gebrauchen kann; dazu soll man
            auch die Wagen nicht zu eng ineinander fahren, damit die
            Hauptbüchsenschützen nicht zu hoch darüber schießen müssen, sondern
            auf die Pferde des Feindes an den Buggelenken zielen und schießen
            sollen.
          </li>
          <li>
            Man soll auch in der Wagenburg Gassen durch die Reihen machen, damit
            die Haufen zusammenkommen können und einer dem anderen zu Hilfe und
            auch zum Sturm reiten kann.
            <br />
            <i>
              Wenn man gerne darin wäre, wie man sich eilends dazu bei Nacht
              oder Tag schicken soll.
            </i>
          </li>
          <li>
            Dann wendet sich der Fuhrmann auf die linke Seite, der andere auf
            die rechte Seite auf den Platz; verstehe und merke es recht: die
            drei Reihen auf der rechten Hand wenden sich auf die linke Seite,
            und die zur linken Seite wenden sich auf die rechte Hand, so wie sie
            im Lager stehen, damit sie aus dem Lager auf den Platz fahren
            können, auf welche Seite sie wollen.
            <br />
            <i>
              Wie man von den Feinden an einen besseren Zufluchtsort ziehen
              muss, wenn man von den Feinden im Lager zu sehr bedrängt wird.
            </i>
          </li>
          <li>
            Der Wagenburgmeister soll einige Wagen in der äußersten Reihe, die
            leer sind, den Feinden zu Gesicht in der Nacht oder am Tag stehen
            lassen; und muss man durch eine Enge fahren, so soll der
            Wagenburgmeister vier Reihen führen und sie vorne kurz lassen und
            still halten lassen. Dadurch lässt man langsam die gesamte
            Ausrüstung und dazu die Wagenburg durch; und wenn alles hinüber ist,
            schließe vorne, bis auch der hintere Teil nachkommt; dann geht die
            Wagenburg so, wie zuvor beschrieben.
          </li>
          <li>
            Wäre es aber so, dass du mit der Wagenburg durch einen Wald musst,
            der ungefähr eine halbe Tagesreise breit ist, so schicke die
            Wagenburg so eng wie möglich in vier Reihen zusammen, und so viele
            Fußknechte dazu mit Hauen oder Hacken, wie du haben kannst, damit
            sie den Wagenreihen neben dem Weg Platz machen; und wenn man dann
            über den Wald kommt, ordne und richte die Wagenburg wieder zum
            Marsch über Land mit so vielen Reihen, wie man wegen der Feinde
            braucht.
            <br />
            <i>
              Wenn du mit dem Heer aufbrechen und von den Feinden oder sonst an
              einen anderen Ort ziehen willst.
            </i>
          </li>
          <li>
            Zuallererst, bevor man aufbricht, soll der Feldhauptmann oder der
            Fürst, wenn er selbst im Feld ist, durch die Heerrufer bei Leib und
            Gut gebieten lassen, dass jedermann seine Feuerstelle und sein Feuer
            löscht, damit kein Feuer auskommt, das dem Heer Brand und Schaden
            brächte.
          </li>
          <li>
            Ist dann das Feld eng, so teile das Volk zu Ross und zu Fuß, wie das
            Feld es zulässt, wenn sie nicht in der Wagenburg ziehen können.
          </li>
          <li>
            Wenn du aufbrichst und die Wagenburg über Land mit acht Reihen geht,
            und du daraus sechzehn Reihen machen willst, so stelle auf der
            rechten Seite die vier Reihen mit vier roten Bannern auf, und beim
            Aufbruch mache vier gelbe Banner, und auf der rechten Hand eine
            Farbe; desgleichen mache auf der linken Seite beim Aufbruch auch
            eine Farbe, und auf der linken Seite zwischen den Reihen auch vier
            Banner, die weiß sein sollen, und vorne beim Aufbruch vier Banner
            ebenfalls einer Farbe.
            <br />
            <i>
              So hast du die Ordnung eigentlich, wie und was aus Notdurft zu
              einer Wagenburg gehört.
            </i>
          </li>
        </ol>
        <ol>
          <li>
            Wie du mit wenigen Wagen eine Wagenburg machen sollst, um dich
            danach mit einer größeren einzurichten.
          </li>
          <li>
            Wenn jemand dreihundert Wagen hat und daraus eine Wagenburg machen
            will, so soll er anordnen:
          </li>
          <li>
            Fünfundvierzig Wagen in die erste Reihe, fünfundzwanzig Wagen in die
            zweite Reihe, fünfzehn Wagen in die dritte Reihe, fünfzehn Wagen in
            die vierte Reihe, fünfundzwanzig Wagen in die fünfte Reihe.
          </li>
          <li>Fünfundvierzig Wagen dann in die äußere Reihe.</li>
          <li>
            Danach soll er zwei Schließflügel machen, von denen jeder Flügel
            fünfzehn oder vierzehn Wagen haben soll.
          </li>
          <li>
            Er soll auch zwei lange Rennflügel haben, von denen jeder, wie
            hiernach folgt, fünfzig oder etwas weniger Wagen haben soll.
          </li>
          <li>
            Dieselben sollen auf jeder Seite einer am alleräußersten sein, und
            wo es not tut, sollen sie voranschlagen und zu Hilfe kommen; dies
            alles kann ein verständiger, geübter Hauptmann wohl verbessern.
          </li>
        </ol>
      </Col>
    </Row>
  </>
)
