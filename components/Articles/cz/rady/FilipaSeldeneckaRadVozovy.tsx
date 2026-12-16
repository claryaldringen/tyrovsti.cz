import { Col, Row } from 'reactstrap'
import React from 'react'
import Link from 'next/link'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const FilipaSeldeneckaRadVozovy = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="filipa-seldenecka-rad-vozovy" />
        <h4>
          Tzv. Filipa Seldenecka řád vozový z konce 15. století
          <OdkazNaClanek id="filipa-seldenecka-rad-vozovy" />
        </h4>
        <p>
          Tento vozový řád se dochoval v kodexu, který si nechal pořídit franský
          šlechtic Filip Seldeneck. Rukopis je dnes uložen v Badische
          Landesbibliothek v Karlsruhe (dříve velkovévodská knihovna) pod
          signaturou Cod. Durlach 18 a je celý digitalizovaný.
          <Qt publication={PUBLICATIONS.DURLACH18} /> Obsahuje německý překlad
          Vegetia a za ním na listech 78r–87r řád{' '}
          <i>Ordnung und geschick der wagenburg</i> o 76 odstavcích. Na listu
          87r na něj navazuje přídavek o 7 odstavcích{' '}
          <i>Wie du mit wenig wägen ein wagenburg machen sollt</i>, určený pro
          malé poměry. Na další listy byly vepsány různé stati o šikování vojsk
          a o vojenství vůbec, určené Seldeneckovým synům. Řád pěších a list
          synovi Fridrichovi jsou přeloženy{' '}
          <Link href="/nemecke-vojenske-rady-a-spisy#filipa-seldenecka-spisy-o-sikovani-vojsk">
            níže
          </Link>
          . Z poznámek na listech 111b a 115b vyplývá, že je pisatel pořizoval
          již jako stařec, který vzpomíná na války v Čechách, Polsku a Prusku
          jako na události svého mládí.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:93623095-6ff0-44b0-b4cd-e22e76c52925"
          />{' '}
          Toman soudil, že tyto přípisky i přídavek k vozovému řádu psal
          Seldeneck vlastní rukou. Novější popis rukopisu však řád i přídavek
          připisuje jednomu písaři a pozdější přípisky podle Kurta Neubauera
          Seldeneckovu synu Hansovi.
          <Qt publication={PUBLICATIONS.KDIH} /> Liší se i datace: Max Jähns
          kladl vznik přípisků nejpozději do roku 1480,
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/325/mode/1up"
          />{' '}
          Neubauer rukopis datuje do let 1480–1493
          <Qt publication={PUBLICATIONS.MRFH} /> a vodoznak papíru ukazuje na
          poslední čtvrtinu 15. století.
          <Qt publication={PUBLICATIONS.KDIH} /> Jähns navíc pochyboval, že by
          Seldeneck vozový řád sám sepsal, a pokládal ho spíše za převzatý text.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/325/mode/1up"
          />{' '}
          Tento řád je významný zejména proto, že vykládá z velké části způsob
          manévrování s vozy a šikem vozovým jak při pochodu, tak v boji.
          Bohužel jsou však někdy jeho výklady nesrozumitelné.
        </p>
        <p>Přeložila PhDr. Zdeňka Kopková</p>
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
            K zapamatování potřeby, uspořádání a obratnosti vozové hradby
            v&nbsp;jednom poli k&nbsp;nepřátelům a od nepřátel.
          </i>
          <br />
          Za prvé.
        </p>
        <ol>
          <li>
            Dobrý velitel vozové hradby, kterému lze důvěřovat, který zná
            veškerou sounáležitost a umí dát rozhodnou odpověď na otázku, co
            udržuje vozová hradba uvnitř.
            <br />
            <i>Jak musí být cestovní vozy uspořádány.</i>
          </li>
          <li>
            Každý cestovní vůz je třeba připevnit k&nbsp;vozové hradbě řetězy.
          </li>
          <li>
            Ke každému cestovnímu vozu náleží tři poctiví pacholci zcela vpředu,
            aby jeden mohl řídit, a dva musí být vyzbrojeni svými zbraněmi a se
            svými štíty čekat na stranách a pomáhat nabíjet.
          </li>
          <li>
            Každý vůz musí mít dvě lopaty a dvě motyky a dvoje hrábě nebo
            krumpáče a dva mutterlein (srpy na dlouhé násadě a malým háčkem na
            zadní straně) a několik zbylých provazů, také jedno nebo dvě zbylá
            sedla, která jsou vybavena řemeny a třmeny.
          </li>
          <li>Každý vůz musí mít dobrý soudek, který může udržet vodu.</li>
          <li>
            Každá vozová hradba musí mít šestnáct velkých vlajek ve dvou
            barvách, červené a bílé, kvůli viditelnosti.
          </li>
          <li>
            K&nbsp;tomu čtyři velké vlajky pro potřebu velitele hradby, které
            mají čtyři barvy; na jedné je nakreslena houfnice, na druhé
            samostříl (kuše), na třetí podbradí a na čtvrté kopí, aby mohl být
            lid informován.
          </li>
          <li>
            Navíc k&nbsp;tomu náleží to, že velitel vozové hradby má u sebe
            poctivého hejtmana, se kterým může obstarávat potřeby vozové hradby.
          </li>
          <li>
            Navíc musí mít velitel vozové hradby šibenici ze dřeva a k&nbsp;ní
            kata, to vše se musí vézt na jednom voze s&nbsp;vozovou hradbou.
          </li>
          <li>
            Na šibenici musí také viset meč, karabáč, oprátka, sekera a koště.
            <br />
            <i>Nyní si zapamatuj označení jmenovaných předmětů u šibenice</i>
          </li>
          <li>Item za prvé, kdo loupí, bude popraven mečem.</li>
          <li>Kdo krade ve vojsku, musí viset na oprátce.</li>
          <li>
            Kdo násilím vyvolá vzpouru ve vojsku nebo jedná proti vůli maršálka
            a hejtmanů, musí mu být useknuta sekerou ruka.
          </li>
          <li>
            Kdo roznáší lži o nepříteli, musí být ztrestán výpraskem nebo
            v&nbsp;nemilosti hnán karabáčem řadou nebo uličkou vozové hradby.
          </li>
          <li>
            Dvacet čtyři zručných a poctivých pacholků musí počkat na velitele
            vozové hradby; ten jim musí dát pokyny, jak vést řadu vozové hradby.
          </li>
          <li>Také deset vozů musí mít jednoho popoháněče.</li>
          <li>
            Vůdci vozové hradby musí být rozvážní a udatní a znát cestu zeměmi,
            rovinami, horami a údolími.
          </li>
          <li>
            Velký počet komorových pušek (rychlic), které jedou s&nbsp;vozovou
            hradbou a střílí kameny velké jako koule.
          </li>
          <li>Velký počet děl, které střílí olovo velké jako vejce.</li>
          <li>
            Ale více houfnic, které se nazývají vozové houfnice a váží šest
            centů.
          </li>
          <li>
            Z takových houfnic je třeba uspořádat k&nbsp;jízdním vozům: arkebuzy
            se dvěma velkými houfnicemi a dvěma malými houfnicemi, jak jsou
            předem uváděny.
          </li>
          <li>
            K&nbsp;veškeré této zbroji musí znalci houfnic, kteří s&nbsp;nimi
            umí střílet, učinit vše, co v&nbsp;případě potřeby k&nbsp;houfnicím
            náleží, a s&nbsp;oněmi houfnicemi vozit.
          </li>
          <li>
            K&nbsp;tomu se musí vyrobit a uspořádat také několik set tyčových
            praků (Stabschlinge) k&nbsp;házení kamenů, což je nutné k&nbsp;útoku
            a také k&nbsp;tlučení proti koním a mužům.
            <br />
            <i>Mosty</i>
          </li>
          <li>
            Postaveny čtyři mosty s&nbsp;nosníky nebo trámy a s&nbsp;deskami,
            aby každý jeden vůz mohl nést jeden most, a tam, kde je potřeba, se
            mohla vést řada vozů přes příkopy nebo močály.
          </li>
          <li>
            Několik set okovaných s&nbsp;hroty a kruhy, nazývané cepy, které
            slouží k&nbsp;mlácení.
          </li>
          <li>
            Také několik set šídel, která slouží k&nbsp;útoku ve vozové hradbě.
            <br />
            <i>
              Jak se musí šikovat s&nbsp;vozovou hradbou přes příkopy a bažiny
              s&nbsp;oněmi mosty, které jsou předepsány.
            </i>
          </li>
          <li>
            Nejpřednější vozy musí nést mosty a položit je v&nbsp;případě
            potřeby tak, a jak vojsko projde, položí se mosty opět na své vozy a
            tytéž vozy musí být v&nbsp;případě potřeby opět na svém místě.
          </li>
          <li>
            Velitel vozové hradby musí s&nbsp;několika lidmi, kteří na něho
            čekají, předtím, než dorazí vojsko, vykonat obhlídku příkopů a
            bažin, kde jsou nejužší a nejlepší k&nbsp;přejezdu; a zda u bažin a
            příkopů najde dřevo, nebo dříve, než by k&nbsp;tomu přišel, musí to
            vše prohlédnout a nechat udělat chomáče („wellen“) nebo trsy svázané
            třemi pruty a položit do příkopů a na bažiny, aby se vytvořila cesta
            a vozy a věci přes ně mohly přejet; pokud by ale houštiny byly
            příliš daleko od příkopů, pak položí na několik vozů dva, tři nebo
            čtyři chomáče, také svázané, a zaveze až k&nbsp;příkopu nebo bažině.
            Nyní si zapamatuj, jak je třeba převést vozovou hradbu přes hory,
            když by bylo vojsko zahnáno nepřáteli na vysoký kopec a nemohlo
            z&nbsp;hor sejít.
          </li>
          <li>
            Tehdy musí velitel vozové hradby rozdělit pěší lid a přidělit
            každému vozu deset nebo dvacet a každý musí vynést svou část nahoru
            na kopec a opět naložit na vůz.
          </li>
          <li>
            Rovněž je třeba koně zapřáhnout do postraňků a k&nbsp;prvním na
            strany ke koni přidat dva nebo tři, a také u hlavy pomáhat koně
            pohánět nebo táhnout, a to vše musí probíhat zcela tajně, bez křiku
            a co nejtišeji v&nbsp;noci, aby nepřítel nevěděl, co se činí nebo
            podniká.
          </li>
          <li>
            Velitel vozové hradby musí nejprve dát vyklidit vnější řadu vozů,
            která je obrácena k&nbsp;nepříteli, a zboží, které tyto vozy řady
            nesou, zda by bylo ztraceno, to je třeba zvážit, a k&nbsp;téže řadě
            uvnitř vozové hradby musí velitel vyslat ztracenou četu lidí, aby
            tito v&nbsp;oné řadě vytvořili hodně dýmu a kouře z&nbsp;vlhké slámy
            nebo sena, nebo čehokoli jiného, čím by se dalo oslepit nepřátele,
            ale přesto při tom postavit stráže, aby, pokud by nepřítel chtěl
            něco podniknout, o tom bylo možné se dovědět.
          </li>
          <li>
            Tentýž lid a tovaryši a ostatní lid musí celou noc bdít a celou noc
            tesařit, sekat, pracovat a bušit, jako by chtěli nepřítele na místě
            potřít; s&nbsp;tím se vozová hradba a lid mezi nimi pohnou na horu;
            a když se dostane na horu, může se pak dát troubení, pokud se tak
            chce. Toto je umění převedení vozové hradby přes hory.
          </li>
          <li>
            Nyní si zapamatuj, jak se mají při útoku tajně použít dlouhá kopí
            s&nbsp;háky z&nbsp;předchozího bodu.
          </li>
          <li>
            Nyní si zapamatuj o vozové hradbě: chceš-li ji opevnit příkopem,
            udělej příkop tři kroky za koly vozů.
          </li>
          <li>
            K&nbsp;tomu nezapomeň na tajný příkop, který veřejně není třeba
            jmenovat.
            <br />
            <i>
              Velitel vozové hradby musí poznat, co k&nbsp;vozové hradbě
              a&nbsp;ležení náleží.
            </i>
          </li>
          <li>
            Najít dřevo, vodu a krmivo náleží vozové hradbě a lidu v&nbsp;ní;
            podle toho musí velitel vozové hradby rozložit hradbu, a je-li to
            třeba, každou noc okolo ní zarazit zábrany.
          </li>
          <li>
            Velitel vozové hradby musí sám prohlížet všechna ležení, k&nbsp;tomu
            cesty, také hory a údolí ve dne i v&nbsp;noci, a&nbsp;nikomu jinému
            než sobě samému v&nbsp;tom nedůvěřovat.
            <br />
            <i>Chce-li se začít stavět a uspořádat vozovou hradbu.</i>
          </li>
          <li>
            Tehdy musí velitel vozové hradby odhadnout lid na koních i pěšky, a
            podle toho, kolik vozů má mít, si spočítat celkový počet
            a&nbsp;určit, čeho je zapotřebí a co musí mít v&nbsp;poli.
          </li>
          <li>
            Když velitel vozové hradby spočítá vozy a provede rozdělení podle
            množství lidu na koních i pěšky, jak je toho zapotřebí:
          </li>
          <li>
            Tehdy musí dvanáct tisíc pěších pacholků mít přibližně pět set
            padesát vozů.
          </li>
          <li>K&nbsp;třem tisícům koní je třeba mít tři sta vozů.</li>
          <li>
            K&nbsp;výše zmíněnému počtu lidu činí osm set padesát vozů, které je
            třeba mít pro jejich potřebu.
          </li>
          <li>Z&nbsp;tohoto počtu si můžeš vzít rozdělení.</li>
          <li>
            Prostřední dvě řady, na nichž má být náměstí, mají mít sto vozů, a
            v&nbsp;každé řadě padesát vozů.
          </li>
          <li>
            Následující dvě řady po obou stranách mají mít rovněž sto vozů.
          </li>
          <li>
            Poté nejzevnější dvě řady mají mít tři sta vozů, a ty tři sta vozů
            se mají roztáhnout do pole, šest řad přes pole tak, jak se chce
            táhnout.
          </li>
          <li>
            Chtěl-li by z&nbsp;toho někdo udělat osm řad, tak rozpoj uprostřed
            vnější řadu po obou stranách a zaveď je vpřed k&nbsp;přednímu
            praporu, tak bude řad osm, když budou všechny stejně jet; a chtěl-li
            by někdo udělat více řad, učiň tak, jak je předepsáno.
            <br />
            <i>Když se přijde z&nbsp;domova k&nbsp;nočnímu ležení.</i>
          </li>
          <li>
            Tehdy se má zastavit na pastvině a znovu utvořit nejzevnější řadu u
            ležení s&nbsp;vozovou hradbou, a ta nemá být zcela okrouhlá, nýbrž
            protáhlá po délce, a mít čtverhranný tvar a široké, prostorné
            náměstí.
          </li>
          <li>
            Když se vjede do ležení a některé vozy přebývají, tak sesuň řadu
            vozů těsně k&nbsp;sobě nebo na hromadu, a pak se vejdou i zbylé
            vozy; pokud by ale v&nbsp;řadách bylo vozů příliš málo, natáhni vozy
            dozadu a řada se zcelí.
          </li>
          <li>
            Tam, kde v&nbsp;uličkách nejsou brány, mají vzadu i vpředu
            z&nbsp;každé strany zůstat tři vozy se vším, co k&nbsp;nim náleží, a
            tytéž mají hlídat, aby jim přes délku nepřítel ulice nezískal.
          </li>
          <li>
            Každou noc má každý velitel řady přijít před stan nejvyššího
            hejtmana a má žádat sdělení hesla a toho, co se chce činit ráno, a
            vyslechnout to, a poté, pokud mu to přísluší, oznámit své řadě.
          </li>
          <li>
            Když je třeba mít vozy a vyslat je pro zásoby nebo jiné potřeby,
            tytéž vozy máš odebrat ze všech řad, z&nbsp;každé část, a mezery,
            odkud jsi vozy odebral, znovu uzavři a zcel. A tak posuň tyto řady
            dozadu i dopředu, a tak je opět zcelíš; a když se vozy vrátí, posuň
            tytéž řady tam, kam náleží, zpět, jak je předepsáno, a vozy se opět
            dostanou na své místo.
          </li>
          <li>
            Uprostřed náměstí má ležet kníže, a na pravé straně mají ležet
            knížecí komorníci, a nikdo jiný nemá na náměstí ležet než kníže se
            svými příslušnostmi, koňmi, boudami, stany, kancelářemi, kuchyněmi,
            kostely, sklepy, a nikdo jiný, než koho by si Jeho Milost chtěla na
            náměstí pozvat.
          </li>
          <li>
            V&nbsp;nejbližší řadě na okruhu po obou stranách mají ležet hrabata,
            svobodní páni, rytíři a šlechtici.
          </li>
          <li>
            V&nbsp;nejzevnějších dvou řadách mají ležet prostí dobří lidé
            z&nbsp;kraje.
          </li>
          <li>
            Nejlepší z&nbsp;měst mají ležet na čtyřech rozích u bran, tito mají
            hlídat brány a trhy.
          </li>
          <li>
            Trh před branou vozové hradby, na němž se má nabízet víno
            a&nbsp;chléb, má být po obou stranách vzadu u vozové hradby.
          </li>
          <li>
            Musí se také mít jeden vojenský vyvolávač, který vyhlašuje doprovod
            a ochranu vozové hradby a jiné věci, které vojsko potřebuje.
          </li>
          <li>
            Houfnice na vozech a kárách, také prach, olovo a jiné příslušenství,
            které k&nbsp;vozové hradbě náleží, k&nbsp;tomu se má dát zvláštní
            hejtman, tentýž hejtman má přes den ležet před vozy, uzavřen ve
            zvláštním domku.
            <br />
            <i>Chce-li se vyrazit z&nbsp;ležení.</i>
          </li>
          <li>
            Kolik řad leží, tak se vyvedou ven přední vozy, a ty, které leží
            v&nbsp;záhybu, se mají natáhnout vpřed, to jest na pravou stranu; a
            na levé straně ven, pokud lze řadu natáhnout. Poté má zastavit tak
            dlouho, dokud druhá řada s&nbsp;praporem nepřijde vpřed
            a&nbsp;nebude stát vpředu rovně.
            <br />
            <i>
              Tak je dán řád přes zemi a aby každý věděl, jak se má chovat podle
              správného řádu, tak poslouchej a dávej pozor.
            </i>
          </li>
          <li>
            Item v&nbsp;čase, kdy se poprvé ve vojsku zatroubí, má každý napojit
            a&nbsp;nakrmit svého koně; a když se zatroubí podruhé, má každý
            zapřáhnout; a když se zatroubí potřetí, má každý být na koních
            a&nbsp;čekat, kdy se jim přikáže vyrazit nebo táhnout.
            <br />
            <i>Zvláštní dělníci s&nbsp;lopatami k&nbsp;vozům.</i>
          </li>
          <li>
            Sto lopat se musí mít ke všem ostatním předepsaným věcem ve vozové
            hradbě, a k&nbsp;těmto lopatám se musí dát vlastní hejtman, který je
            pokaždé přivede veliteli vozové hradby, když si jich vyžádá
            a&nbsp;potřebuje je, aby s&nbsp;nimi upravoval a uklízel cesty
            v&nbsp;řadách, vyházel příkopy, a co jiného potřeba vyžaduje.
            <br />
            <i>Jak se má šikovat vozová hradba k&nbsp;boji, očekává-li se.</i>
          </li>
          <li>
            Velitel vozové hradby musí bedlivě sledovat nepřítelovu vozovou
            hradbu, a na rovině sledovat hrot nepřítelovy vozové hradby,
            a&nbsp;opracovávat jeho hradbu střelbou na pravé straně,
            a&nbsp;bedlivě sledovat nepřítelovu vozovou hradbu a jejího
            velitele, aby ti nezískali výhodu, proto používej včas střelbu
            houfnic proti nim, ale s&nbsp;pravou mírou, a způsob jim zmatek
            střelbou, aby se ti velitel vozové hradby se svou obratností
            a&nbsp;výhodou nepřiblížil příliš, dříve než lid přistoupí
            k&nbsp;boji.
            <br />
            <i>
              Kdyby obě vojska přišla na rovinách nebo u hor proti sobě nebo
              k&nbsp;sobě.
            </i>
          </li>
          <li>
            Velitel vozové hradby musí být vážný a pilný, aby svou vozovou
            hradbou jako první obsadil daleké a vysoké výšiny před nepřáteli,
            aby mohl se svou vozovou hradbou klesnout proti nepříteli do údolí,
            a může-li zabránit, aby nepřátelé takovou výhodu před ním nezabrali,
            ať tak učiní; pokud by ale bylo tak, že ležíš ve své výhodě mezi
            nepřáteli, a hejtman nebo velitel vozové hradby by nemohl dospět
            k&nbsp;jiné výhodě, tak setrvej ve své výhodě a&nbsp;nevzdávej se
            jí, a nech nepřátele, ať tě hledají a přijdou k&nbsp;tobě, a nenech
            se žádným způsobem z&nbsp;výhody vytrhnout.
            <br />
            <i>Vozovou hradbu k&nbsp;boji proti nepříteli vést učiň takto:</i>
          </li>
          <li>
            Udělej obecně osm řad vozové hradby; pokud by ale jízdního vojska a
            pěšáků bylo tolik, můžeš z&nbsp;toho udělat dvanáct nebo čtrnáct; a
            aby vozová hradba stála rovně do čtverce, pak se z ní nebo v&nbsp;ní
            může bojovat a také mít pro lid bezpečnější noční ležení; vozová
            hradba má také stát a jít se třemi náměstími proti nepříteli.
          </li>
          <li>
            Také musí velitel vozové hradby zařídit, aby vnější řady byly vždy
            proloženy dělostřeleckými vozy a kárami, po jednom mezi pěti vozy,
            pokud je možné jich tolik mít.
            <br />
            <i>
              Nyní si zapamatuj, jak se má šikovat vozová hradba, aby se rychle
              a brzy mohlo bojovat.
            </i>
          </li>
          <li>
            Když jde přes zemi, tak ať velitel vozové hradby odebere
            z&nbsp;vnitřních řad pouze část vozů a přidělí je k&nbsp;vnější řadě
            na čtyři rohy, vzadu i vpředu; a když se vozová hradba pohne, tak
            uzavře těmito rohy vozovou hradbu, a pak se v&nbsp;ní může šikovat
            lid.
            <br />
            <i>
              Jak se má rozložit vozová hradba, chce-li se v&nbsp;ní čekat na
              útok.
            </i>
          </li>
          <li>
            Velitel vozové hradby má šikovat vozovou hradbu v&nbsp;osmi nebo
            deseti řadách, nebo v&nbsp;tolika, kolik je zapotřebí pro výzbroj, a
            má rozložit vozovou hradbu do čtverce, aby ležela rovně na délku i
            na šířku. Velitel má také dobře zásobit vnější dvě řady
            dělostřelectvem na kárách a vozech na čtyřech rozích vozové hradby a
            mezi nimi dle potřeby.
          </li>
          <li>
            Musí se také odebrat koně z&nbsp;nejzevnější řady vozů
            a&nbsp;přivázat je dovnitř do vnitřních řad, aby lid u vozů nebyl
            při útoku ničím rušen.
          </li>
          <li>
            Musí se také vozová hradba nestahovat příliš těsně, aby se z ní
            mohly houfnice používat proti nepříteli; k&nbsp;tomu se také nemají
            vozy příliš těsně za sebe řadit, aby hlavní střelci z&nbsp;houfnic
            nemuseli střílet příliš vysoko, nýbrž aby mohli mířit a střílet
            nepřítelovy koně do plecí.
          </li>
          <li>
            Musí se také ve vozové hradbě udělat ulice skrze řady, aby se houfy
            mohly sejít a jeden druhému přijít na pomoc a také přijet
            k&nbsp;útoku.
            <br />
            <i>
              Když by se chtělo být uvnitř, jak se k&nbsp;tomu má rychle
              přichystat v&nbsp;noci nebo ve dne.
            </i>
          </li>
          <li>
            Pak se vozka otočí na levou stranu, druhý na pravou stranu na
            náměstí; rozuměj a zapamatuj si správně: tři řady po pravé ruce se
            otáčejí na levou stranu, a ty na levé straně se otáčejí na pravou
            ruku, právě tak, jak stojí v&nbsp;ležení, aby mohly z&nbsp;ležení
            vyjet na náměstí, na kteroukoli stranu chtějí.
            <br />
            <i>
              Jak se musí od nepřátel táhnout na bezpečnější místo, pokud by byl
              od nepřátel v&nbsp;ležení příliš tísněn.
            </i>
          </li>
          <li>
            Velitel vozové hradby má nechat stát některé vozy v&nbsp;nejzevnější
            řadě, které jsou prázdné, nepřátelům na očích v&nbsp;noci nebo ve
            dne; a musí-li se projet úžinou, má velitel vozové hradby vést čtyři
            řady a nechat je vpředu krátké a nechat je tiše stát. Tím se nechá
            pomalu projet celá výzbroj a&nbsp;k&nbsp;tomu vozová hradba; a když
            to vše projede, uzavři vpředu, dokud i zadní díl nepřijde; poté jede
            vozová hradba tak, jak bylo předem ukázáno.
          </li>
          <li>
            Pokud by ale bylo tak, že musíš s&nbsp;vozovou hradbou projet lesem,
            který je asi půl dne cesty široký, tak sešikuj vozovou hradbu co
            nejtěsněji do čtyř řad, a tolik pěších pacholků k&nbsp;tomu
            s&nbsp;motykami nebo sekerami, kolik můžeš mít, aby řadám vozů
            udělali místo vedle cesty; a když se pak dostane přes les, sešikuj a
            zařiď vozovou hradbu opět k&nbsp;cestě přes zemi s&nbsp;tolika
            řadami, kolik je jich zapotřebí kvůli nepřátelům.
            <br />
            <i>
              Chceš-li vyrazit s&nbsp;vojskem a táhnout od nepřátel nebo jinam
              na jiné místo.
            </i>
          </li>
          <li>
            Předně, než se vyrazí, má polní hejtman nebo kníže, je-li sám
            v&nbsp;poli, dát skrze vojenské vyvolávače přikázat pod hrdlem
            a&nbsp;statkem, aby každý uhasil svá ohniště a oheň, aby nevypukl
            požár, který by vojsku přinesl zkázu a škodu.
          </li>
          <li>
            Je-li pak pole úzké, rozděl lid na koních i pěšky, jak pole
            dovoluje, nemohou-li táhnout ve vozové hradbě.
          </li>
          <li>
            Když vyrazíš a vozová hradba jde přes zemi v&nbsp;osmi řadách
            a&nbsp;chceš z&nbsp;toho udělat šestnáct řad, tak na pravé straně
            zařiď čtyři řady se čtyřmi červenými prapory a při odjezdu udělej
            čtyři žluté prapory a na pravé ruce jednu barvu; rovněž udělej na
            levé straně při odjezdu také jednu barvu a na levé straně mezi
            řadami rovněž čtyři prapory, které jsou bílé, a vpředu při odjezdu
            čtyři prapory také jedné barvy.
            <br />
            <i>
              Tak máš řád skutečně, jak a co z&nbsp;potřeby k&nbsp;vozové hradbě
              náleží.
            </i>
          </li>
        </ol>
        <ol>
          <li>
            Item jak máš s&nbsp;málo vozy zřídit vozovou hradbu, abys se podle
            toho mohl řídit i s&nbsp;větším počtem.
          </li>
          <li>
            Item když má někdo tři sta vozů a chce z&nbsp;nich udělat vozovou
            hradbu, má uspořádat:
          </li>
          <li>
            Item XLV vozů do první řady, XXV vozů do druhé řady, XV vozů do
            třetí řady, XV vozů do čtvrté řady, XXV vozů do páté řady.
          </li>
          <li>Item XLV vozů pak do vnější řady.</li>
          <li>
            Item poté má udělat dvě uzavírací křídla, z&nbsp;nichž každé jedno
            křídlo má mít XV nebo XIIII vozů.
          </li>
          <li>
            Item má také mít dvě dlouhá přední křídla, z&nbsp;nichž každé jedno
            má mít, jak následuje, XXXXX nebo o něco méně vozů.
          </li>
          <li>
            Item tato mají být na každé straně jedno zcela na vnějšku, a kde to
            je třeba, mají zasáhnout a přijít na pomoc, to vše může rozumný
            a&nbsp;zkušený hejtman dobře vylepšit.
          </li>
        </ol>
      </Col>
    </Row>
  </>
)
