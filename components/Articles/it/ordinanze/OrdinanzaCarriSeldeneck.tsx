import { Col, Row } from 'reactstrap'
import React from 'react'
import Link from 'next/link'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const OrdinanzaCarriSeldeneck = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="ordinanza-dei-carri-di-seldeneck" />
        <h4>
          La cosiddetta ordinanza dei carri di Filippo di Seldeneck, fine del XV
          secolo
          <OdkazNaClanek id="ordinanza-dei-carri-di-seldeneck" />
        </h4>
        <p>
          Questa ordinanza dei carri si è conservata in un codice fatto
          allestire dal nobile francone Filippo di Seldeneck. Il manoscritto è
          oggi conservato presso la Badische Landesbibliothek di Karlsruhe (già
          Biblioteca Granducale) con la segnatura Cod. Durlach 18 ed è
          interamente digitalizzato.
          <Qt publication={PUBLICATIONS.DURLACH18} /> Contiene una traduzione
          tedesca di Vegezio e, di seguito, ai fogli 78r–87r, l&apos;ordinanza{' '}
          <i>Ordnung und geschick der wagenburg</i> in 76 paragrafi. Al foglio
          87r segue un supplemento di 7 paragrafi,{' '}
          <i>Wie du mit wenig wägen ein wagenburg machen sollt</i>, destinato a
          circostanze più modeste. Sui fogli successivi furono trascritti vari
          trattati sulla formazione dell&apos;esercito e sulle questioni
          militari in generale, destinati ai figli di Seldeneck.
          L&apos;ordinanza dei fanti e la lettera al figlio Federico sono
          tradotte{' '}
          <Link href="/ordinanze-militari-tedesche#scritti-di-seldeneck-sull-ordinamento-delle-truppe">
            più avanti
          </Link>
          . Dalle annotazioni sui fogli 111b e 115b risulta che chi le scrisse
          era ormai anziano e ricordava le guerre in Boemia, Polonia e Prussia
          come eventi della propria giovinezza.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:93623095-6ff0-44b0-b4cd-e22e76c52925"
          />{' '}
          Toman riteneva che queste aggiunte e il supplemento all&apos;ordinanza
          dei carri fossero di mano dello stesso Seldeneck. Una descrizione più
          recente del manoscritto attribuisce invece l&apos;ordinanza e il
          supplemento a un unico copista e, secondo Kurt Neubauer, le aggiunte
          successive al figlio di Seldeneck, Hans.
          <Qt publication={PUBLICATIONS.KDIH} /> Anche la datazione diverge: Max
          Jähns collocava le aggiunte al più tardi nel 1480,
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/325/mode/1up"
          />{' '}
          Neubauer data il manoscritto al 1480–1493
          <Qt publication={PUBLICATIONS.MRFH} /> e la filigrana della carta
          rimanda all&apos;ultimo quarto del XV secolo.
          <Qt publication={PUBLICATIONS.KDIH} /> Jähns dubitava inoltre che
          Seldeneck avesse composto personalmente l&apos;ordinanza dei carri e
          la riteneva piuttosto un testo tramandato.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/325/mode/1up"
          />{' '}
          Questa ordinanza è particolarmente significativa perché spiega in gran
          parte il modo di manovrare con i carri e la formazione dei carri sia
          in marcia che in battaglia. Purtroppo, le sue spiegazioni sono
          talvolta incomprensibili.
        </p>
        <p>Traduzione di PhDr. Zdeňka Kopková.</p>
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
            Da annotare: le necessità, l&apos;ordine e l&apos;arte del forte dei
            carri in campo contro il nemico e lontano dal nemico.
          </i>
          <br />
          Innanzitutto.
        </p>
        <ol>
          <li>
            Un buon comandante del forte dei carri, di cui ci si possa fidare e
            che sappia come dare inizio a tutto ciò che vi attiene, e che sappia
            anche dare una risposta decisiva alla domanda su ciò che il forte
            dei carri contiene al suo interno.
            <br />
            <i>Come devono essere equipaggiati i carri da campagna.</i>
          </li>
          <li>
            Ciascun carro da campagna deve essere agganciato al forte dei carri
            con catene.
          </li>
          <li>
            A ciascun carro da campagna appartengono tre serventi onesti in
            prima fila, cosicché uno sappia guidare bene, e i due dovranno
            essere ben armati con le loro armi e con i loro scudi sui lati,
            sempre pronti presso il carro e pronti ad aiutare nel caricamento.
          </li>
          <li>
            Ciascun carro dovrà avere due pale e due zappe, e due rastrelli o
            picconi, e due roncole (piccole falci su manico lungo con un piccolo
            gancio sul retro), e diverse funi di riserva, nonché una o due selle
            di riserva dotate di cinghie e staffe.
          </li>
          <li>
            Ciascun carro dovrà inoltre avere un buon barile della misura di un
            secchio, ben cerchiato e in grado di contenere acqua.
          </li>
          <li>
            Ciascun forte dei carri dovrà avere sedici grandi stendardi in due
            colori, rosso e bianco, per ragioni di visibilità.
          </li>
          <li>
            Inoltre, il comandante del forte dei carri necessita di quattro
            grandi stendardi in quattro colori; su uno dovrà essere dipinto un
            cannone, sul secondo una balestra, sul terzo un&apos;alabarda e sul
            quarto una lancia, affinché le truppe possano essere istruite.
          </li>
          <li>
            Inoltre, il comandante del forte dei carri deve avere con sé un
            onesto capitano, con il quale possa gestire il forte dei carri e le
            sue necessità.
          </li>
          <li>
            Inoltre, il comandante del forte dei carri deve disporre di una
            forca costruita e di un boia; tutto ciò dovrà essere trasportato su
            un carro con il forte dei carri.
          </li>
          <li>
            Sulla forca dovranno inoltre essere appesi una spada, un randello,
            una corda, un&apos;ascia e una scopa.
            <br />
            <i>
              Si noti ora il significato dei suddetti oggetti appesi alla forca.
            </i>
          </li>
          <li>Innanzitutto, chiunque rapini sarà giustiziato con la spada.</li>
          <li>Chiunque rubi nell&apos;esercito sarà impiccato alla forca.</li>
          <li>
            Chiunque provochi ribellione nell&apos;esercito con violenza o in
            altro modo contro la volontà e la conoscenza del maresciallo o dei
            capitani, gli sarà mozzata la mano con l&apos;ascia.
          </li>
          <li>
            Chiunque diffonda menzogne riguardo al nemico sarà punito con la
            scopa, oppure in disgrazia cacciato con il randello attraverso le
            file o i corridoi del forte dei carri.
          </li>
          <li>
            Ventiquattro serventi abili e onesti dovranno attendere
            specificamente al comandante del forte dei carri; egli dovrà
            istruirli su come condurre le file del forte dei carri.
          </li>
          <li>Inoltre, ogni dieci carri dovranno avere un sorvegliante.</li>
          <li>
            I conduttori del forte dei carri dovranno essere prudenti e audaci,
            e dovranno conoscere le strade del territorio, le pianure, i monti e
            le valli.
          </li>
          <li>
            Un certo numero di cannoni a camera che accompagnano il forte dei
            carri e sparano pietre grandi quanto palle di cannone.
          </li>
          <li>
            Un certo numero di armi da fuoco che sparano piombo grande quanto
            uova.
          </li>
          <li>
            Ma ancora più armi da fuoco, denominate cannoni da carro, ciascuno
            del peso di sei quintali.
          </li>
          <li>
            Di tali armi da fuoco, se ne dovranno disporre per i carri
            d&apos;assalto: gli archibugi a gancio con due cannoni grandi e con
            due cannoni piccoli, come sopra denominati.
          </li>
          <li>
            Per tutte queste artiglierie dovranno essere forniti cannonieri
            capaci di sparare con esse, e tutto ciò che è necessario per i
            cannoni dovrà essere approntato e trasportato con i cannoni.
          </li>
          <li>
            Inoltre, diverse centinaia di fionde a bastone dovranno essere
            fabbricate e predisposte per il lancio di pietre; ciò è necessario
            per l&apos;assalto e inoltre molto utile nel combattimento contro
            cavallo e cavaliere.
            <br />
            <i>Ponti.</i>
          </li>
          <li>
            Quattro ponti costruiti con travi o travicelli e con tavole,
            cosicché ciascun carro possa portarne uno, e dove necessario, la
            fila dei carri possa essere condotta attraverso fossati o paludi.
          </li>
          <li>
            Diverse centinaia di correggiati cerchiati di ferro con punte e
            anelli, chiamati correggiati da trebbiatura, che servono per il
            combattimento.
          </li>
          <li>
            Inoltre diverse centinaia di spiedi ad anguilla, che servono per
            l&apos;assalto nel forte dei carri.
            <br />
            <i>
              Come ci si debba organizzare con il forte dei carri per
              attraversare fossati e paludi con quei ponti sopra prescritti.
            </i>
          </li>
          <li>
            I carri in testa dovranno trasportare i ponti, e quando sorga la
            necessità, tali ponti vengono posati, e quando l&apos;esercito avrà
            attraversato, i ponti vengono riposti sui loro carri, e quegli
            stessi carri dovranno ritornare nella loro posizione originaria in
            caso di ulteriore necessità.
          </li>
          <li>
            Il comandante del forte dei carri dovrà, con alcuni uomini che lo
            assistono, ispezionare le paludi e i fossati prima che
            l&apos;esercito vi giunga, e cercare dove siano più stretti e più
            agevoli da attraversare; e se troverà legname presso le paludi e i
            fossati, o se prima di raggiungerli attraverserà un bosco, dovrà
            ispezionare tutto ciò per tempo e predisporre la fabbricazione di
            fascine o fasci, ciascuno legato con tre vimini, e farli posare nei
            fossati e sulle paludi, creando così un percorso affinché i carri e
            l&apos;equipaggiamento possano attraversare; ma se la boscaglia
            fosse troppo lontana dai fossati, si carichino due, tre o quattro
            fascine, parimenti legate, su ciascun carro e si trasportino fino al
            fossato o alla palude. Si noti ora come il forte dei carri debba
            essere portato oltre le montagne quando l&apos;esercito sia sospinto
            dal nemico su un&apos;altura e non possa discendere dai monti.
          </li>
          <li>
            Allora il comandante del forte dei carri dovrà dividere i fanti e
            assegnarne dieci o venti a ciascun carro, e ciascuno dovrà portare
            la propria parte su per il monte e ricaricarla sul carro.
          </li>
          <li>
            Parimenti, i cavalli dovranno essere imbragati con cinghie
            posteriori, e due o tre uomini dovranno essere assegnati ai lati di
            ciascun cavallo in testa, e anche aiutare alla testa per spingere o
            tirare il cavallo, e tutto ciò dovrà procedere in assoluto segreto,
            senza grida e nel modo più silenzioso possibile di notte, affinché
            il nemico non sappia cosa si stia facendo o intraprendendo.
          </li>
          <li>
            Il comandante del forte dei carri dovrà innanzitutto far sgombrare
            la fila esterna dei carri rivolta verso il nemico, e i beni che
            questi carri della fila trasportano, qualora vadano perduti, devono
            essere valutati, e all&apos;interno di quella stessa fila nel forte
            dei carri il comandante dovrà inviare una banda di uomini
            sacrificabili per creare molto fumo e vapore con paglia o fieno
            umido, o qualsiasi altra cosa possa servire, così da accecare il
            nemico, ma ciononostante disporre le sentinelle, cosicché se il
            nemico volesse intraprendere qualcosa, se ne possa venire a
            conoscenza.
          </li>
          <li>
            Quegli stessi uomini e compagni e tutto il resto delle truppe
            dovranno vegliare tutta la notte e per tutta la notte costruire,
            tagliare, lavorare e battere, come se si volesse attaccare il nemico
            sul posto; nel frattempo il forte dei carri e le truppe nel mezzo
            salgono sul monte; e quando si raggiunge la cima del monte, si
            possono allora suonare le trombe, se lo si desidera. Questa è
            l&apos;arte di portare il forte dei carri oltre le montagne.
          </li>
          <li>
            Si noti ora come le lunghe lance con ganci debbano essere usate
            segretamente nell&apos;assalto sopra descritto.
          </li>
          <li>
            Si noti ora riguardo al forte dei carri: se lo si vuole trincefare,
            si scavi il fossato a tre passi dietro le ruote dei carri.
          </li>
          <li>
            Inoltre non si dimentichi il fossato segreto, che non deve essere
            nominato pubblicamente.
            <br />
            <i>
              Il comandante del forte dei carri dovrà conoscere ciò che
              appartiene al forte dei carri e all&apos;accampamento.
            </i>
          </li>
          <li>
            Trovare legna, acqua e foraggio è compito del forte dei carri e
            delle truppe al suo interno; di conseguenza, il comandante del forte
            dei carri dovrà posizionare il forte dei carri e, se necessario,
            trincerarsi attorno ad esso ogni notte.
          </li>
          <li>
            Il comandante del forte dei carri dovrà ispezionare personalmente
            tutti gli accampamenti, nonché le strade, i monti e le valli di
            giorno e di notte, e non fidarsi di nessun altro se non di se stesso
            in questa materia.
            <br />
            <i>
              Quando si desidera iniziare a costruire e ordinare un forte dei
              carri.
            </i>
          </li>
          <li>
            Allora il comandante del forte dei carri dovrà stimare le truppe a
            cavallo e a piedi, e di conseguenza calcolare quanti carri gli
            serviranno, fare il suo totale e stabilire ciò che è necessario e
            deve essere disponibile in campo.
          </li>
          <li>
            Quando il comandante del forte dei carri conta i carri e fa una
            ripartizione secondo il numero delle truppe a cavallo e a piedi,
            come necessario:
          </li>
          <li>
            Allora dodicimila fanti necessitano di circa cinquecentocinquanta
            carri.
          </li>
          <li>Per tremila cavalli, si devono avere trecento carri.</li>
          <li>
            Per il suddetto numero di truppe, ciò fa ottocentocinquanta carri
            che si devono avere per le loro necessità.
          </li>
          <li>Da questo totale puoi ricavare la ripartizione.</li>
          <li>
            Le due file centrali, sulle quali dovrà trovarsi la piazza, dovranno
            avere cento carri, con cinquanta carri per ciascuna fila.
          </li>
          <li>
            Le due file successive su entrambi i lati dovranno anch&apos;esse
            avere cento carri.
          </li>
          <li>
            Quindi le due file più esterne dovranno avere trecento carri, e
            questi trecento carri dovranno essere distesi in campo, le sei file
            attraverso il campo nella direzione della marcia.
          </li>
          <li>
            Se si volesse poi ricavarne otto file, si divida la fila esterna su
            entrambi i lati a metà e la si conduca in avanti fino allo stendardo
            di testa, così vi saranno otto file quando tutte procedono
            uniformemente; e se si volessero fare più file, si proceda come
            sopra prescritto.
            <br />
            <i>Quando si giunge da casa all&apos;accampamento notturno.</i>
          </li>
          <li>
            Allora ci si dovrà fermare al pascolo e riformare la fila più
            esterna presso l&apos;accampamento con il forte dei carri, e che
            esso non sia del tutto circolare, bensì allungato in lunghezza,
            avendo forma rettangolare e una piazza ampia e spaziosa.
          </li>
          <li>
            Quando si è giunti all&apos;accampamento e rimangono alcuni carri in
            eccesso, si spinga la fila dei carri strettamente insieme o in un
            gruppo, e i carri rimanenti vi troveranno anch&apos;essi posto; ma
            se vi fossero troppo pochi carri nelle file, si distendano i carri
            all&apos;indietro e la fila diverrà completa.
          </li>
          <li>
            Dove non vi siano porte nei corridoi, tre carri con tutto ciò che
            appartiene ad essi dovranno rimanere fermi sul retro e sul fronte di
            ciascun lato, e dovranno sorvegliare che il nemico non guadagni i
            corridoi per tutta la loro lunghezza.
          </li>
          <li>
            Ogni notte ciascun capo fila dovrà presentarsi davanti alla tenda
            del capitano supremo e dovrà richiedere di essere informato della
            parola d&apos;ordine e di ciò che si intende fare al mattino, e
            udirlo, e successivamente, per quanto lo concerne, annunciarlo alla
            propria fila.
          </li>
          <li>
            Se occorrono carri e devono essere inviati per vettovaglie o altre
            necessità, tali carri dovranno essere prelevati da tutte le file,
            una parte da ciascuna, e le lacune dove i carri sono stati rimossi
            dovranno essere richiuse e completate. E così si spostino quelle
            file avanti e indietro, rendendole nuovamente complete; e quando i
            carri ritornano, si riportino quelle file dove appartengono, come
            sopra prescritto, e quegli stessi carri torneranno al loro posto.
          </li>
          <li>
            Al centro della piazza alloggerà il principe, e sul lato destro
            alloggeranno i ciambellani del principe, e nessun altro alloggerà
            sulla piazza se non il principe con il suo seguito, cavalli,
            capanne, tende, cancellerie, cucine, chiese, cantine, e nessun
            altro, eccetto coloro che Sua Grazia desideri avere con sé sulla
            piazza.
          </li>
          <li>
            Nella fila più prossima sull&apos;anello, su entrambi i lati,
            alloggeranno i conti, i baroni liberi, i cavalieri e i nobili.
          </li>
          <li>
            Nelle due file più esterne alloggerà la gente comune e onesta del
            paese.
          </li>
          <li>
            I migliori delle città alloggeranno ai quattro angoli presso le
            porte; essi dovranno custodire le porte e i mercati.
          </li>
          <li>
            Il mercato davanti alla porta del forte dei carri, dove si dovranno
            vendere vino e pane, dovrà trovarsi su entrambi i lati nella parte
            posteriore del forte dei carri.
          </li>
          <li>
            Si dovrà inoltre avere un banditore dell&apos;esercito, che proclami
            il salvacondotto e la protezione del forte dei carri e altre
            questioni di cui l&apos;esercito necessiti.
          </li>
          <li>
            I cannoni sui carri e sui carretti, nonché la polvere, il piombo e
            altro equipaggiamento appartenente al forte dei carri, dovranno
            essere affidati a un capitano speciale; quello stesso capitano di
            giorno dovrà essere posizionato davanti ai carri, chiuso in una
            struttura apposita.
            <br />
            <i>Quando si desidera partire dall&apos;accampamento.</i>
          </li>
          <li>
            Quante file vi siano, le si conduca fuori — i carri in testa — e
            quelle che giacciono nella curva si distendano in avanti, ossia sul
            lato destro; e sul lato sinistro verso l&apos;esterno, fin dove la
            fila possa essere distesa. Quindi ci si fermi fino a che la fila
            successiva con lo stendardo non avanzi e si allinei al fronte.
            <br />
            <i>
              Così si ha l&apos;ordine sul territorio, e affinché ciascuno
              sappia come comportarsi secondo l&apos;ordine corretto, ascolti e
              presti attenzione.
            </i>
          </li>
          <li>
            Al momento in cui la tromba suona per la prima volta
            nell&apos;esercito, ciascuno dovrà abbeverare e nutrire il proprio
            cavallo; e quando suona per la seconda volta, tutti dovranno
            attaccare; e quando suona per la terza volta, tutti dovranno essere
            montati e attendere il comando di muoversi o marciare.
            <br />
            <i>Operai speciali con pale per i carri.</i>
          </li>
          <li>
            Cento pale devono inoltre essere disponibili nel forte dei carri in
            aggiunta a tutti gli altri articoli prescritti, e queste pale devono
            avere un proprio capitano, che le fornisca sempre al comandante del
            forte dei carri quando le richiede e ne necessita, per creare e
            sgombrare i sentieri tra le file, scavare i fossati, e tutto ciò che
            la necessità richiede.
            <br />
            <i>
              Come si debba disporre un forte dei carri per la battaglia quando
              la si attende.
            </i>
          </li>
          <li>
            Il comandante del forte dei carri dovrà prestare attenzione e
            osservare il forte dei carri nemico, e sulla pianura osservare la
            punta del forte dei carri nemico, e colpire il loro forte dei carri
            con le artiglierie sul lato destro, e osservare attentamente il
            forte dei carri nemico e il loro comandante, affinché non guadagnino
            vantaggio su di voi; pertanto usate le vostre artiglierie contro di
            loro tempestivamente, ma con giusta misura, e confondeteli con le
            vostre artiglierie cosicché il comandante nemico del forte dei carri
            non si avvicini troppo con la sua abilità e il suo vantaggio prima
            che le truppe entrino in battaglia.
            <br />
            <i>
              Se entrambi gli eserciti si trovassero in pianura o presso monti
              l&apos;uno contro o verso l&apos;altro.
            </i>
          </li>
          <li>
            Il comandante del forte dei carri dovrà essere serio e diligente
            nell&apos;essere il primo a occupare con il suo forte dei carri le
            alture ampie e grandi prima dei nemici, cosicché possa discendere
            con il suo forte dei carri contro il nemico nella valle, e se può
            impedire al nemico di occupare prima di lui tale vantaggio, lo
            faccia; ma se accadesse che vi trovaste nella vostra posizione
            vantaggiosa tra i nemici, e il capitano o il comandante del forte
            dei carri non potesse raggiungere altro vantaggio, allora rimanete
            nella vostra posizione vantaggiosa e non abbandonatela, e lasciate
            che il nemico vi cerchi e venga a voi, e non lasciatevi in alcun
            modo strappare dal vostro vantaggio.
            <br />
            <i>
              Per condurre il forte dei carri in battaglia contro il nemico,
              procedete così:
            </i>
          </li>
          <li>
            Formate il forte dei carri generalmente con otto file; ma se vi
            fosse molta cavalleria e fanteria, potrete ricavarne dodici o
            quattordici; e cosicché il forte dei carri stia in forma quadrata,
            si potrà combattere da esso o al suo interno e avere anche
            l&apos;accampamento notturno più sicuro per le truppe; il forte dei
            carri dovrà inoltre stare e avanzare con tre piazze contro il
            nemico.
          </li>
          <li>
            Inoltre il comandante del forte dei carri dovrà disporre che le file
            esterne siano sempre intervallate con carri e carretti armati, uno
            ogni cinque carri, se se ne possano avere altrettanti.
            <br />
            <i>
              Si noti ora come si debba disporre un forte dei carri per colpire
              rapidamente e presto.
            </i>
          </li>
          <li>
            Quando procede sul territorio, il comandante del forte dei carri
            dovrà prelevare dalle file interne solo una parte di carri e
            assegnarli alla fila esterna nei quattro angoli, dietro e davanti; e
            quando il forte dei carri si muoverà, chiudetelo con quegli stessi
            angoli, e allora le truppe possono essere disposte all&apos;interno.
            <br />
            <i>
              Come si debba posizionare il forte dei carri quando si intende
              attendere un assalto al suo interno.
            </i>
          </li>
          <li>
            Il comandante del forte dei carri dovrà disporre il forte dei carri
            con otto o dieci file, o tante quante necessarie per
            l&apos;equipaggiamento, e dovrà posizionare il forte dei carri in
            forma quadrata, cosicché giaccia uniformemente in lunghezza e in
            larghezza. Il comandante del forte dei carri dovrà inoltre
            provvedere bene alle due file esterne con artiglieria su carretti e
            carri ai quattro angoli del forte dei carri e nel mezzo secondo
            necessità.
          </li>
          <li>
            I cavalli dovranno inoltre essere rimossi dalla fila più esterna dei
            carri e legati nelle file interne, cosicché le truppe presso i carri
            non siano ostacolate durante l&apos;assalto.
          </li>
          <li>
            Il forte dei carri non dovrà inoltre essere condotto troppo
            strettamente, cosicché i cannoni possano essere usati contro il
            nemico dall&apos;interno; inoltre i carri non dovranno essere
            accostati troppo gli uni agli altri, cosicché i capo cannonieri non
            debbano sparare troppo in alto, ma piuttosto mirare e sparare ai
            cavalli nemici alle spalle.
          </li>
          <li>
            Inoltre dovranno essere creati corridoi attraverso le file nel forte
            dei carri, cosicché le truppe possano riunirsi e uno possa accorrere
            in aiuto dell&apos;altro e anche cavalcare verso l&apos;assalto.
            <br />
            <i>
              Quando si desidera essere al suo interno, come ci si debba
              predisporre rapidamente di notte o di giorno.
            </i>
          </li>
          <li>
            Allora il conducente svolta a sinistra, l&apos;altro a destra sulla
            piazza; comprendete e notatelo bene: le tre file sulla mano destra
            svoltano a sinistra, e quelle a sinistra svoltano a destra, proprio
            come stanno nell&apos;accampamento, cosicché possano uscire
            dall&apos;accampamento sulla piazza, verso qualsiasi lato
            desiderino.
            <br />
            <i>
              Come ci si debba ritirare dal nemico verso un luogo più sicuro, se
              si è troppo pressati dal nemico nell&apos;accampamento.
            </i>
          </li>
          <li>
            Il comandante del forte dei carri dovrà lasciare alcuni carri vuoti
            nella fila più esterna, alla vista del nemico di notte o di giorno;
            e quando si debba passare attraverso uno stretto, il comandante del
            forte dei carri dovrà condurre quattro file e dovrà lasciarle corte
            sul fronte e farle fermare. Attraverso questo, l&apos;intero
            equipaggiamento e il forte dei carri passano lentamente; e quando
            tutto è passato, si chiuda sul fronte fino a che anche la
            retroguardia raggiunga la colonna; quindi il forte dei carri procede
            come indicato in precedenza.
          </li>
          <li>
            Ma se doveste attraversare un bosco con il forte dei carri, largo
            circa mezza giornata di marcia, allora compattate il forte dei carri
            il più strettamente possibile in quattro file, e quanti più fanti
            possibile con zappe o asce, cosicché facciano spazio alle file dei
            carri accanto alla strada; e quando si esce dal bosco, disponete e
            dirigete nuovamente il forte dei carri per marciare sul territorio
            con tante file quante necessarie a causa del nemico.
            <br />
            <i>
              Quando desiderate levare il campo con l&apos;esercito e marciare
              via dal nemico o altrove verso un altro luogo.
            </i>
          </li>
          <li>
            Innanzitutto, prima di levare il campo, il capitano di campo o il
            principe, se egli stesso è in campo, dovrà far ordinare dai
            banditori dell&apos;esercito, pena la vita e i beni, che ciascuno
            spenga il proprio focolare e il fuoco, affinché non divampino
            incendi che possano portare conflagrazione e danno
            all&apos;esercito.
          </li>
          <li>
            Se il campo è stretto, dividete le truppe a cavallo e a piedi come
            il terreno consente, se non possono marciare nel forte dei carri.
          </li>
          <li>
            Quando levate il campo e il forte dei carri marcia sul territorio
            con otto file e desiderate farne sedici, allora disponete sul lato
            destro le quattro file con quattro stendardi rossi, e alla partenza
            fate quattro stendardi gialli, e sulla mano destra un colore;
            parimenti fate sul lato sinistro alla partenza anche un colore, e
            sul lato sinistro tra le file anche quattro stendardi bianchi, e
            davanti alla partenza quattro stendardi anch&apos;essi di un colore.
            <br />
            <i>
              Così avete l&apos;ordinamento completo, come e cosa per necessità
              appartiene a un forte dei carri.
            </i>
          </li>
        </ol>
        <ol>
          <li>
            Come costruire un forte dei carri con pochi carri, per poi regolarsi
            di conseguenza con uno più grande.
          </li>
          <li>
            Quando qualcuno dispone di trecento carri e desidera farne un forte
            dei carri, dovrà disporre:
          </li>
          <li>
            Quarantacinque carri nella prima fila, venticinque carri nella
            seconda fila, quindici carri nella terza fila, quindici carri nella
            quarta fila, venticinque carri nella quinta fila.
          </li>
          <li>Quarantacinque carri poi nella fila esterna.</li>
          <li>
            Successivamente dovrà formare due ali di chiusura, ciascuna ala con
            quindici o quattordici carri.
          </li>
          <li>
            Dovrà inoltre avere due lunghe ali d&apos;inseguimento, ciascuna
            con, come segue appresso, cinquanta o poco meno carri.
          </li>
          <li>
            Queste dovranno trovarsi su ciascun lato, una alla posizione più
            esterna, e dove sia necessario, dovranno avanzare e accorrere in
            aiuto; tutto ciò un capitano prudente e esperto può ben migliorare.
          </li>
        </ol>
      </Col>
    </Row>
  </>
)
