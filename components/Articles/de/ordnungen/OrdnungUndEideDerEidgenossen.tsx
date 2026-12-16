import { Col, Row } from 'reactstrap'
import React from 'react'
import Link from 'next/link'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const OrdnungUndEideDerEidgenossen = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="ordnung-und-eide-der-eidgenossen" />
        <h4>
          Ordnung und Eide der Eidgenossen und der Eid der Knechte aus
          Seldenecks Kodex
          <OdkazNaClanek id="ordnung-und-eide-der-eidgenossen" />
        </h4>
        <p>
          Im Kodex Cod. Durlach 18 folgen auf Seldenecks Wagenburgordnung zwei
          Texte über Eide und Zucht im Heer. Auf den Blättern 87v–91r stehen die
          Ordnung und die Eide der Eidgenossen unter der Überschrift „Die
          ordenung unnd der eyde der eydegenossenn unnd der gemeinenn
          schweytzer“, auf den Blättern 91v–93v „der gemaynn ayd“, der gemeine
          Eid, den Fürsten, Herren oder Städte ihre Knechte schwören lassen, mit
          Disziplinarartikeln und Soldsätzen.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/structure/1609781"
          />
          <Qt publication={PUBLICATIONS.KDIH} /> Danach folgen die Ordnung der
          Fußknechte und der Brief Philipps von Seldeneck an seinen Sohn
          Friedrich, die{' '}
          <Link href="/deutsche-militaerordnungen#philipp-von-seldenecks-schriften-ueber-die-schlachtordnung">
            unten
          </Link>{' '}
          wiedergegeben sind.
        </p>
        <p>
          Die Ordnung der Eidgenossen schrieb in sauberer Kursive derselbe
          Schreiber wie die Wagenburgordnung. Die neuere Beschreibung der
          Handschrift führt ihn als Hand II, die die Blätter 78r–91r schrieb.
          <Qt publication={PUBLICATIONS.KDIH} /> Kurt Neubauer nennt ihn
          Schreiber B, der beide Texte in das Buch eintrug.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/20/"
            note="S. 16"
          />{' '}
          Den gemeinen Eid schrieb eine andere, rohere Hand, die danach mit der
          Ordnung der Fußknechte und dem Brief an Friedrich fortfährt. Die
          neuere Beschreibung führt sie als Hand IV (Blätter 91v–116r),
          <Qt publication={PUBLICATIONS.KDIH} /> Neubauer als Schreiber D, den
          er mit Seldenecks ältestem Sohn Hans gleichsetzt.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/21/"
            note="S. 17"
          />{' '}
          Max Jähns hielt diese Hand für die des Besitzers selbst.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/324/mode/1up"
            note="S. 324"
          />
        </p>
        <p>
          Die Ordnung der Eidgenossen ist kein eigener Text Seldenecks. Neubauer
          erkannte in ihr die Kriegsordnung, die die Eidgenossen am Tag von
          Luzern am 18. März 1476, kurz nach der Schlacht bei Grandson,
          vereinbarten und schriftlich mit ins Feld bekamen. Eines der damaligen
          Exemplare ist im Staatsarchiv Basel-Stadt erhalten (Politisches G 1,3,
          fol. 110–112), dem Basler Abschied des Tages von Luzern beigebunden,
          und wurde nach Neubauer zuverlässig von Gottlieb Friedrich Ochsenbein
          in <i>Die Urkunden der Belagerung und Schlacht von Murten</i>{' '}
          (Freiburg/Schweiz 1876, S. 46–48) herausgegeben.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/43/"
            note="S. 39–40"
          />{' '}
          Eine weitere Fassung, zum Teil mit erheblichen Abweichungen vom
          Original, druckte 1580 Christian Wurstisen in seiner „Bassler
          Chronick“; mit der Fassung in Seldenecks Kodex hat sie nach Neubauer
          keine Beziehung.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/18/"
            note="S. 14"
          />{' '}
          Wurstisens Wortlaut gab Eugen von Frauenholz in{' '}
          <i>Das Heerwesen der Schweizer Eidgenossenschaft</i> (1936, Beilage 9,
          S. 137 ff.) wieder.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/66/"
            note="S. 62, Anm. 102"
          />
        </p>
        <p>
          Die Fassung im Kodex ist nach Neubauer eher eine Bearbeitung als eine
          Abschrift. Sie übernimmt das Original großenteils wörtlich, ergänzt es
          aber so, dass es auch für deutsche Söldner zu gebrauchen war: Sie fügt
          die Eide des Unterfähnrichs, des Schützenhauptmanns, des
          Schützenfähnrichs, der Schützen und der Wagenmeister hinzu, die im
          Basler Original fehlen, nennt neben dem Banner stets auch das
          Fähnlein, lässt die Zahl der Männer weg, die dem Banner beigegeben und
          vor und hinter es gestellt werden, und fügt Strafen für den
          Friedensbruch unter den Gesellen hinzu. Wo das Original verbietet, in
          der Schlacht Gefangene zu machen, steht im Kodex „niemants zu zusehn“.
          Neubauer schließt, dass dem Schreiber bereits der bearbeitete Text
          vorlag, und belegt das mit einem verbesserten Fehler auf Blatt 88r, wo
          der Schreiber die Wörter „vnnder jn das“ schrieb und sogleich strich.
          Den Eintrag setzt er um 1480 an.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/45/"
            note="S. 41–43"
          />{' '}
          Die Bearbeitung behält auch Dinge bei, die zu einem Söldnerheer nicht
          passen, etwa die Räte, ohne deren Wissen der Hauptmann nichts
          unternehmen soll. Nach Neubauer handelt es sich um eidgenössische
          Kriegsräte, die das Landsknechtsheer nicht kannte.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/48/"
            note="S. 44"
          />{' '}
          Jähns verstand die beiden Texte als Gegenstücke: Sie zeigen nach ihm,
          wie die Organisation der eidgenössischen Kriegergemeinden zum Vorbild
          der Söldnertruppen von Fürsten und Städten wurde, und zugleich den
          Unterschied zwischen den in der Schweiz gesetzlich ausgehobenen
          Knechten und den frei geworbenen Söldnern in den anderen Teilen des
          Reiches. Einige allgemeine Bestimmungen über die Mannszucht am Ende
          der eidgenössischen Ordnung stimmen nach ihm im Wesentlichen mit dem
          alten Sempacherbrief überein.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/311/mode/1up"
            note="S. 311"
          />{' '}
          Die Ordnung der Eidgenossen wie den gemeinen Eid hielt er ebenso wie
          die Wagenburgordnung eher für überliefertes Gut.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/325/mode/1up"
            note="S. 325"
          />
        </p>
        <p>
          Der Verfasser des gemeinen Eides ist nicht genannt. Neubauer schrieb
          ihn Philipp von Seldeneck zu. Auf Blatt 93r sollen die Knechte den
          „nochrichter von Badenn“ schützen wie einen gemeinen Bürger „auß meins
          gnedigen herren land“, und Seldeneck trat 1484 in badische Dienste,
          als ihm Markgraf Christoph von Baden zusammen mit seinem Schwager
          Kraft von Großweier Burg und Dorf Großweier zu Lehen gab. Neubauer
          setzt den Eid daher um oder nach 1484 an.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/48/"
            note="S. 44–45"
          />{' '}
          Die Bemerkung zur Bewaffnung auf Blatt 93v hielt Jähns für den
          jüngsten Eintrag des Buches und sah darin den Einfluss des
          schweizerischen Vorbildes.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/312/mode/1up"
            note="S. 312"
          />{' '}
          Statt „zu hundert person“ las er jedoch „zu hundert Spießen“; in der
          Handschrift steht die Abkürzung „pson“, also „person“.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/94/"
            note="S. 90"
          />{' '}
          Neubauer nennt die Bemerkung unklar: Ein solches Übergewicht der
          Feuerwaffen über die Spieße hält er für unwahrscheinlich und lässt
          offen, was mit <i>bussen</i> und <i>streytbussen</i> gemeint ist.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/49/"
            note="S. 45–46"
          />
        </p>
        <p>
          Hinweise zu Transkription und Übertragung: Der Text ist wie die
          Schriften über die Schlachtordnung nach dem Digitalisat der
          Handschrift transkribiert. Abkürzungen sind aufgelöst, die Schreibung
          der Handschrift ist beibehalten; nur <i>u</i> und <i>v</i>, <i>i</i>{' '}
          und <i>j</i> werden nach der Aussprache geschrieben, Groß- und
          Kleinschreibung und Zeichensetzung sind angepasst. Die Abkürzung{' '}
          <i>Jt</i>, mit der der Schreiber der eidgenössischen Ordnung die
          Artikel beginnt, ist als <i>Item</i> aufgelöst. Die Überschriften der
          Eide, die beide Schreiber einrücken, stehen kursiv. Zweifelhafte
          Lesungen wurden an Neubauers Edition überprüft. Unsichere Lesungen
          sind mit [?] markiert, dem Sinn nach ergänzte Buchstaben stehen in
          eckigen Klammern, Streichungen sind weggelassen. Auf Blatt 88r lese
          ich „auffrecht habenn“, Neubauer „hebenn“; auf Blatt 93v lese ich
          unsicher „sunnen“, Neubauer „sumen“. In der Überschrift auf Blatt 91v
          lese ich die Abkürzung wie Neubauer als „fursten“, Jähns las
          „furstlichen“. Auf Blatt 90r steht „welcher hinaus oder erheim“, wohl
          versehentlich für „weder“; die Übertragung folgt dem Sinn. Statt des
          Namens des Hauptmanns steht in der Handschrift N. Rechts steht eine
          Übertragung ins heutige Deutsch.
          <br />
          <Cit>Reth</Cit> sind die Räte, <Cit>gemein</Cit> ist die Gemeinde, im
          Eid der Knechte die Versammlung. Die stehende Formel{' '}
          <Cit>getreulich unnd ongeverlich</Cit> ist beibehalten. Der Sinn von
          „niemants zu zusehn“ auf Blatt 91r und des Satzes „sol der fridt unnd
          alle sach geben werden“ auf Blatt 90v ist unsicher.
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>

    <Row>
      <Col>
        <h5>Ordnung und Eide der Eidgenossen (Bl. 87v–91r)</h5>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          <i>
            Die ordenung unnd der eyde der eydegenossenn unnd der gemeinenn
            schweytzer, so sie zu veldt ziehenn oder ir haubtleut inn ein veldt
            schickenn
          </i>
        </p>
        <p>
          Item ein haubtman muss schwernn zum erstenn, des gemeinen volcks
          unnder ime nutz unnd ere zu furternn unnd schadenn zu wennden unnd das
          volck nirgend zu verfurn, noch kein zug fur sich selbst furzunemen on
          der reth ime zu gebenn sein wissenn und wilenn, unnd darinnen das best
          zu dhun, alles getreulich unnd ongeverlich.
        </p>
        <p>
          <i>Ein fenderich muss schwernn</i>
        </p>
        <p>
          Item das er wol mit dem banner als mit dem venlenn mit trawen unnd
          warheidt umbgenn unnd on eins haubtmans wissenn unnd wilnn nirgennd
          hinzuziehenn unnd bey der banner als bey dem venlein zu sterbenn unnd
          zu genessenn unnd darinne thun das best unnd das wegst, so ver sein
          leib unnd lebenn langenn mag, getreulich unnd ongeverlich.
        </p>
        <p>
          <i>Also muss auch ein underfenerich schwernn</i>
        </p>
        <p>
          Item mit der banner unnd dem venlen mit trewenn unnd warheidt
          umbzugenn, so ver sein leib unnd lebenn langen mag, unnd an des
          haubtmans und venderichs wissenn mit der banner und mit dem venlen
          nirgendt zu ziehenn und darinnen das best und wegst zu thun,
          getreulich unnd ongeverlich.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055363"
            note="Bl. 87v"
          />
        </p>
        <p>
          <i>Die zu der banner unnd venlein gebenn sein, mussen alle schwern</i>
        </p>
        <p>
          Item das sie beyde, banner unnd venlen, geleittenn unnd auch des achte
          habenn woln, ob ein venderich kranck wurd oder sunst nicht dhun mocht
          oder schadenn neme, das sie dann zu der banner oder venlein greiffenn
          unnd das auffrecht habenn[?] woln, auch je einer dem andern das
          bietten, unnd dabey sterben unnd genessenn, alles getreulich unnd
          ungeverlich.
        </p>
        <p>
          <i>Der schutzenn haubtmann muss also schwernn</i>
        </p>
        <p>
          Item das er des gemeinen volcks nutz unnd ere furternn unnd irn
          schadenn warnnen und wendenn woln unnd darin das best zu thun unnd die
          schutzenn unnder ime nit zu verfurnn unnd mit in kein sunderlichen
          zugk furzunem[en] noch zu dhun on eins haubtmans wissenn unnd wilnn,
          alles getreulich unnd ongeverlich.
        </p>
        <p>
          <i>
            Desgleichenn mussen alle andere, die bevel habenn, auch schwernn
          </i>
        </p>
        <p>
          Item der schutzenn venderich schwerdt gleich als der recht venderich
          unnd sovil mer, das er dem schutzenn hawbtmann
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055364"
            note="Bl. 88r"
          />{' '}
          mit seim ziehenn gehorsam sein wol, auch on sein wissenn und willenn
          mit dem venlenn nirgendt hinzuziehenn etc.
        </p>
        <p>
          <i>
            Die fur und hinder die banner unnd venlenn geordennd werden, die
            schwern also
          </i>
        </p>
        <p>
          Item das sie vor unnd hinder der banner unnd dem venlen, wie den
          jeglicher geordent ist, beleibenn wol[n] unnd das helffenn beschirmen,
          so ver ir leib unnd lebenn langen mag.
        </p>
        <p>
          Item die schutzenn schwern, nirgendt hinzulauffenn on irs haubtmans
          wissenn und wiln.
        </p>
        <p>
          Item die wagenn meister schwernn, alle nacht, so man bey den veinden
          ist, die wach zu besehenn unnd darzu lugenn, das die wol besetz[t]
          unnd besorgt sey, und darin das best zu dhun, getreulich unnd
          ungeverlich.
        </p>
        <p>
          Item darnach, got dem almechtigen unnd seiner wirdigenn mutter unnd
          mageth zu loben unnd ernn, so setzenn unnd orden sie, das muss auch
          ein jeglicher schwernn, das ir keiner in kein kirchenn frevenlichn
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055365"
            note="Bl. 88v"
          />{' '}
          lauffenn unnd genn sol, die zu enternn; und mit sunderheidt, was zu
          der kirchenn gehordt unnd kirchenn gut sey, dasselb vonn der kirchenn
          nit zu tragenn noch do dannen nit zu verendern; auch die wirdigen
          bristerschafft, darzu die frawenn unnd kindt nit zu schmehen noch
          frevelhandt an sie zu legenn, auch sie nit zu entern noch nichts args
          zufugenn.
        </p>
        <p>
          Item sie redenn auch darzu also: Wer das ubersehe, denn sol man
          straffen an leib unnd an gut.
        </p>
        <p>
          Item das auch niemant fliehe noch kein flucht mach, unnd wer das
          ubersehe, das dann der nechst dabey, der des inne wurdt, so ver er
          mag, denselbigen fluchtigen vom leben zum tode bringen; darumb sol mit
          recht noch mit keiner buss oder beschwerung derselbig gestrafft
          werdenn noch kein gericht verschuldt habenn.
        </p>
        <p>
          Item unnd ob ein solcher fluchtiger entrun, ob er dann hinnach
          gevangenn wurdt, so sol gegenn ime gericht werdenn als gegenn einem
          meineidigen schelme unnd boswicht.
        </p>
        <p>
          Item ob got das gluck gebe, das wir ein streidt behilten, das dann
          niemandt den andern ausziehe oder plunder, biss das der streidt gantz
          zergeth unnd das wir
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055366"
            note="Bl. 89r"
          />{' '}
          denn sick gantz gewunnen und das velt behalten habenn. Darnach sol[n]
          mit rat, die belibenn sein, ausgezogenn werdenn, unnd das auch
          volende[t] wirdt, so sol man solchs alles zusamenn dhun unnd dan das
          gleich, getrewlich, jeglichem nach marzal mitdheilnn.
        </p>
        <p>
          Item sie redenn zu dem stuck also: Dann von solchem ausziehenn unnd
          plundern, wo das in dem gefecht geschicht, so wurd dick darumb grosser
          schad unnd schandt in der sach zugefugt.
        </p>
        <p>
          Item ein jeglicher sol in seiner ordenung, als ime zu ziehenn
          bevolhenn wurdt, beleibenn unnd die nicht brechenn noch davonn dannen
          on urlobp nit lauffen; vor unnd hinder der banner und venlenn
          beleibenn, wie dann jede ordenung weist.
        </p>
        <p>
          Item wann auch ein raupt genumen oder gewunnen wurdt, es sein viehe
          oder anders, das sol niemant an urlobp seins haubtmans unnd der reth
          aus dem veld furnn, unnd darumb, das ein gemein davonn dester bass
          gespeist werdt, unnd das auch solchs umb ein gleichen billichenn
          pfenning der gemein, nit zu uberschetzenn, gebenn werdt.
        </p>
        <p>
          Item es sol auch niemant brennenn onn eines haubtmans unnd der reth
          erlauben, unnd dannoch sol man das nit dhun,
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055367"
            note="Bl. 89v"
          />{' '}
          sunder verhutten unnd so lang beitten, bis das volck furaus oder
          hindurch gezogen ist, damit die nachhut unnd die speis nit gehindert
          werdt.
        </p>
        <p>
          Item es sol auch niemants spilnn keinerley spil, wie das genendt oder
          geheissenn ist, gantz keins ausgenomen noch hindangesetz[t], on eins
          haubtmans wiln unnd erlaubenn.
        </p>
        <p>
          Item sie redenn auch ein solche redt darzu also: Dann vonn spil vil
          unfreuntschafft unnd auffrur entstenn mag.
        </p>
        <p>Item es sol auch niemant kein bossenn schwur dhun.</p>
        <p>
          Item es sol auch meniglich in der veindt lannd im veldt sein harnisch
          anhaben unnd sein were bey ime tragen, tags unnd nachts, er gen zu
          kirchenn oder zu stross.
        </p>
        <p>
          Item es sol auch niemant aus dem veldt oder sunst vonn der banner oder
          von dem venlenn ziehenn on eines haubtmans wissenn unnd erlaubenn,
          welcher hinaus oder erheim; welcher aber das thet, der hat sein solte,
          so er denn zug verdint hat, verlornn.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055368"
            note="Bl. 90r"
          />
        </p>
        <p>
          Item ob es zu einem streidt komen wurdt, so sol niemant kein geschrey
          noch auffrur machen, sunder got unnd sein wirdige mutter Marie
          anruffenn unnd die vor augenn habenn unnd damit manlichenn unnd
          ritterlichenn vechten unnd auch wol dhun, als unser altvordernn
          alwegenn unnd je wol gethon habenn.
        </p>
        <p>
          Item ob auch die gesellenn undereinander stossig wurden, einer oder
          mer, da sol meniglich vorsein unnd scheidenn und nit parthei machenn,
          einen dheil furschibenn oder beystandt zu thun oder zu helffenn unnd
          dem andernn geverlich die stos gebenn oder hawenn, sunder man sol
          ongeverlich fridt nemenn, unnd sol der fridt unnd alle sach geben
          werden, unnd sol niemant dem andern kein fridt versagenn, sunder denn
          friden die wordt unnd die werck gebenn. Unnd wer den fridt bricht mit
          einem fluch oder mit einem scheltwort, den soln die haubtleut bey irnn
          eidenn ann seinen ernn oder an seinem leib unnd gut straffenn.
        </p>
        <p>
          Item wer aber denn fridenn pricht mit den werckenn, dem schlecht man
          sein haubt ab.
        </p>
        <p>
          Item macht aber einer den andern leiblos im fridenn, der ist einn
          morder, und sol in auff ein rat setzenn on genaden bey dem eydt.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055369"
            note="Bl. 90v"
          />
        </p>
        <p>
          Item es sol keiner gegenn dem andernn kein todefecht rechenn, die
          zeidt man im velt ist; und wer das ubersicht, zu des leib und gut sol
          man richtenn nach recht.
        </p>
        <p>
          Item vorallenn dingen sol sich jeglicher hutten, das er kein ufflauff
          mech, auch kein uffpruch, und besunder, so die veind gegenwertig wern,
          dann mit urlobp der haubtleut unnd mit ordenung beschehe, als dann
          solchs unser vorfarn auch gebraucht und herpracht habenn.
        </p>
        <p>
          Item es sol auch niemant kein muln brechn noch kein geschirr, das zu
          der muln gehordt, unnd hinwecktragen on eins haubtmans wissenn und
          wilnn.
        </p>
        <p>
          Item meniglich sol schwern, unser veind an leib unnd an gut
          beschedigenn, so ver unser aller unnd eins jeglichenn leib unnd gut
          gelangenn mag, und einen haubtman unnd seinenn gebotten gehorsam zu
          sein, auch kein zugk noch anschlack zu thun on eins haubtmans unnd der
          ret wissenn unnd wilnn, unnd dabey unser freundt nit zu schedigenn,
          weder am leib noch am gut, unnd bey unserm geschwornn eide an einem
          gefecht oder streidt niemants zu zusehn, sonder jeglicher, so ver er
          mag, unser veind zu schedigenn unnd todenn.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055370"
            note="Bl. 91r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          <i>
            Die Ordnung und der Eid der Eidgenossen und der gemeinen Schweizer,
            wenn sie zu Feld ziehen oder ihre Hauptleute in ein Feld schicken
          </i>
        </p>
        <p>
          Ein Hauptmann muss zum Ersten schwören, des gemeinen Volkes unter ihm
          Nutzen und Ehre zu fördern und Schaden zu wenden und das Volk
          nirgendwohin zu verführen, noch einen Zug für sich selbst vorzunehmen
          ohne der Räte, die ihm zu geben sind, Wissen und Willen, und darin das
          Beste zu tun, alles getreulich und ungefährlich.
        </p>
        <p>
          <i>Ein Fähnrich muss schwören</i>
        </p>
        <p>
          Dass er sowohl mit dem Banner als mit dem Fähnlein mit Treue und
          Wahrheit umgehen und ohne eines Hauptmanns Wissen und Willen
          nirgendwohin ziehen und beim Banner wie beim Fähnlein sterben und
          genesen und darin das Beste und das Wägste tun will, soweit sein Leib
          und Leben reichen mag, getreulich und ungefährlich.
        </p>
        <p>
          <i>So muss auch ein Unterfähnrich schwören</i>
        </p>
        <p>
          Mit dem Banner und dem Fähnlein mit Treue und Wahrheit umzugehen,
          soweit sein Leib und Leben reichen mag, und ohne des Hauptmanns und
          Fähnrichs Wissen mit dem Banner und mit dem Fähnlein nirgendwohin zu
          ziehen und darin das Beste und Wägste zu tun, getreulich und
          ungefährlich.
        </p>
        <p>
          <i>
            Die dem Banner und Fähnlein beigegeben sind, müssen alle schwören
          </i>
        </p>
        <p>
          Dass sie beide, Banner und Fähnlein, geleiten und auch darauf
          achthaben wollen, ob ein Fähnrich krank würde oder sonst nichts tun
          könnte oder Schaden nähme, dass sie dann zum Banner oder Fähnlein
          greifen und es aufrecht halten wollen, auch einer es dem anderen
          bieten, und dabei sterben und genesen, alles getreulich und
          ungefährlich.
        </p>
        <p>
          <i>Der Schützenhauptmann muss so schwören</i>
        </p>
        <p>
          Dass er des gemeinen Volkes Nutzen und Ehre fördern und vor seinem
          Schaden warnen und ihn wenden will und darin das Beste tun und die
          Schützen unter ihm nicht verführen und mit ihnen keinen besonderen Zug
          vornehmen noch tun ohne eines Hauptmanns Wissen und Willen, alles
          getreulich und ungefährlich.
        </p>
        <p>
          <i>
            Desgleichen müssen alle anderen, die Befehl haben, auch schwören
          </i>
        </p>
        <p>
          Der Schützenfähnrich schwört gleich wie der rechte Fähnrich und dazu
          noch, dass er dem Schützenhauptmann in seinem Ziehen gehorsam sein
          will und auch ohne sein Wissen und Willen mit dem Fähnlein
          nirgendwohin ziehen usw.
        </p>
        <p>
          <i>
            Die vor und hinter das Banner und Fähnlein geordnet werden, die
            schwören so
          </i>
        </p>
        <p>
          Dass sie vor und hinter dem Banner und dem Fähnlein, wie denn jeder
          geordnet ist, bleiben wollen und es beschirmen helfen, soweit ihr Leib
          und Leben reichen mag.
        </p>
        <p>
          Die Schützen schwören, nirgendwohin zu laufen ohne ihres Hauptmanns
          Wissen und Willen.
        </p>
        <p>
          Die Wagenmeister schwören, jede Nacht, wenn man bei den Feinden ist,
          die Wache zu besehen und darauf zu achten, dass sie wohl besetzt und
          versorgt sei, und darin das Beste zu tun, getreulich und ungefährlich.
        </p>
        <p>
          Danach, Gott dem Allmächtigen und seiner würdigen Mutter und Magd zu
          Lob und Ehren, setzen und ordnen sie, und das muss auch ein jeder
          schwören, dass keiner von ihnen freventlich in eine Kirche laufen und
          gehen soll, um sie zu entehren; und besonders, was zur Kirche gehört
          und Kirchengut ist, dasselbe nicht aus der Kirche zu tragen noch von
          dort zu veräußern; auch die würdige Priesterschaft, dazu die Frauen
          und Kinder nicht zu schmähen noch freventlich Hand an sie zu legen,
          auch sie nicht zu entehren noch ihnen etwas Arges zuzufügen.
        </p>
        <p>
          Sie reden auch dazu so: Wer das übertritt, den soll man an Leib und an
          Gut strafen.
        </p>
        <p>
          Auch dass niemand fliehe noch eine Flucht mache; und wer das
          übertritt, dass dann der Nächste dabei, der es gewahr wird, soweit er
          kann, denselben Flüchtigen vom Leben zum Tode bringe; dafür soll
          derselbe weder mit Recht noch mit einer Buße oder Beschwerung gestraft
          werden noch ein Gericht verschuldet haben.
        </p>
        <p>
          Und wenn ein solcher Flüchtiger entrinnt und danach gefangen wird, so
          soll gegen ihn gerichtet werden wie gegen einen meineidigen Schelm und
          Bösewicht.
        </p>
        <p>
          Wenn Gott das Glück gibt, dass wir eine Schlacht gewinnen, dass dann
          niemand den anderen ausziehe oder plündere, bis die Schlacht ganz
          vorüber ist und wir den Sieg ganz gewonnen und das Feld behalten
          haben. Danach sollen mit Rat die Gefallenen ausgezogen werden, und
          wenn auch das vollendet ist, soll man alles zusammentun und es dann
          gleich und getreulich jedem nach der Zahl mitteilen.
        </p>
        <p>
          Sie reden zu diesem Stück so: Denn von solchem Ausziehen und Plündern,
          wo es im Gefecht geschieht, würde der Sache oft großer Schaden und
          Schande zugefügt.
        </p>
        <p>
          Ein jeder soll in seiner Ordnung, wie ihm zu ziehen befohlen wird,
          bleiben und sie nicht brechen noch ohne Urlaub davonlaufen; vor und
          hinter dem Banner und Fähnlein bleiben, wie es denn jede Ordnung
          weist.
        </p>
        <p>
          Wenn auch ein Raub genommen oder gewonnen wird, es sei Vieh oder
          anderes, das soll niemand ohne Urlaub seines Hauptmanns und der Räte
          aus dem Feld führen, und zwar deshalb, damit eine Gemeinde davon desto
          besser gespeist werde, und dass solches auch um einen gleichen,
          billigen Pfennig der Gemeinde gegeben werde, nicht zu überteuern.
        </p>
        <p>
          Es soll auch niemand brennen ohne eines Hauptmanns und der Räte
          Erlaubnis, und dennoch soll man es nicht tun, sondern verhüten und so
          lange warten, bis das Volk voraus oder hindurch gezogen ist, damit die
          Nachhut und die Speise nicht gehindert werden.
        </p>
        <p>
          Es soll auch niemand irgendein Spiel spielen, wie es genannt oder
          geheißen ist, ganz keines ausgenommen noch beiseitegesetzt, ohne eines
          Hauptmanns Willen und Erlaubnis.
        </p>
        <p>
          Sie reden auch eine solche Rede dazu: Denn vom Spiel kann viel
          Unfreundschaft und Aufruhr entstehen.
        </p>
        <p>Es soll auch niemand einen bösen Schwur tun.</p>
        <p>
          Es soll auch jedermann im Land der Feinde im Feld seinen Harnisch
          anhaben und seine Wehr bei sich tragen, tags und nachts, ob er zur
          Kirche oder auf die Straße geht.
        </p>
        <p>
          Es soll auch niemand aus dem Feld oder sonst vom Banner oder vom
          Fähnlein ziehen ohne eines Hauptmanns Wissen und Erlaubnis, weder
          hinaus noch heim; wer das aber täte, der hat seinen Sold, den er auf
          dem Zug verdient hat, verloren.
        </p>
        <p>
          Wenn es zu einer Schlacht kommt, soll niemand Geschrei noch Aufruhr
          machen, sondern Gott und seine würdige Mutter Maria anrufen und sie
          vor Augen haben und damit männlich und ritterlich fechten und sich
          auch wohl halten, wie unsere Altvorderen es allzeit und je wohl getan
          haben.
        </p>
        <p>
          Wenn auch die Gesellen untereinander in Streit gerieten, einer oder
          mehr, dann soll jedermann davor sein und sie scheiden und nicht Partei
          ergreifen, nicht einen Teil vorschieben oder ihm Beistand tun oder
          helfen und dem anderen arglistig die Stöße geben oder hauen, sondern
          man soll ohne Arglist Frieden nehmen, und es soll der Friede und alle
          Sache gegeben werden (?), und niemand soll dem anderen den Frieden
          versagen, sondern dem Frieden die Worte und die Werke geben. Und wer
          den Frieden mit einem Fluch oder einem Scheltwort bricht, den sollen
          die Hauptleute bei ihren Eiden an seiner Ehre oder an seinem Leib und
          Gut strafen.
        </p>
        <p>
          Wer aber den Frieden mit den Werken bricht, dem schlägt man sein Haupt
          ab.
        </p>
        <p>
          Macht aber einer den anderen im Frieden leiblos, der ist ein Mörder,
          und man soll ihn ohne Gnade auf ein Rad setzen, bei dem Eid.
        </p>
        <p>
          Es soll keiner gegen den anderen eine Todfehde rächen, solange man im
          Feld ist; und wer das übertritt, über dessen Leib und Gut soll man
          nach Recht richten.
        </p>
        <p>
          Vor allen Dingen soll sich jeder hüten, dass er keinen Auflauf macht,
          auch keinen Aufbruch, und besonders, wenn die Feinde gegenwärtig
          wären, es geschehe denn mit Urlaub der Hauptleute und mit Ordnung, wie
          es auch unsere Vorfahren gebraucht und hergebracht haben.
        </p>
        <p>
          Es soll auch niemand eine Mühle brechen noch Geschirr, das zur Mühle
          gehört, wegtragen ohne eines Hauptmanns Wissen und Willen.
        </p>
        <p>
          Jedermann soll schwören, unsere Feinde an Leib und an Gut zu
          beschädigen, soweit unser aller und eines jeden Leib und Gut reichen
          mag, und einem Hauptmann und seinen Geboten gehorsam zu sein, auch
          keinen Zug noch Anschlag zu tun ohne eines Hauptmanns und der Räte
          Wissen und Willen, und dabei unsere Freunde nicht zu beschädigen,
          weder am Leib noch am Gut, und bei unserem geschworenen Eid in einem
          Gefecht oder einer Schlacht niemanden zu schonen (?), sondern jeder,
          soweit er kann, unsere Feinde zu beschädigen und zu töten.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>Der gemeine Eid der Knechte (Bl. 91v–93v)</h5>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          <i>
            Dis hernoch geschribenn ist der gemaynn ayd, so die fursten, herrenn
            oder stett irn knechten, die sie bestellenn und schicken, lossenn
            schwern
          </i>
        </p>
        <p>
          <i>Zum ersten die rottmeynster und fenderich sollenn also schwern</i>
        </p>
        <p>
          Ob sich under den knechten enig ufflauff oder anders begebe, das einem
          hauptman zu stroffen geburn wurd, das dan die rottmeinster alle mit
          iren leyben und vermogenn zu irm hauptman mit namen N. seczenn, so
          lang bis solch sachenn wider gestilt und gestrofft werden, wie sich
          geburt oder wie das der genant hauptman begert.
        </p>
        <p>
          <i>
            Desgleychenn sollen dieselbenn rottmeyster auch gelobenn und schwern
            also
          </i>
        </p>
        <p>
          Dem benamtenn irm hauptman anstat und vonwegen meins gnedigen herrenn
          etc. getrew, holt und gehorsam zu sein und zu thun alles das, so sich
          im feld und sunst von desselben meins gnedigen herrenn wegen begebenn
          wurd, und wie sie von irem hauptman vorgenant zu ider zeytt beschayden
          werden.
        </p>
        <p>
          <i>So sollenn die knecht gemeynlich gelobenn und schwernn</i>
        </p>
        <p>
          Dem vorgenantenn irem obersten hauptman zum fordersten und dornoch
          auch iren rottmeynsternn getrew, gehorsam und willig zu sein, zu thun
          alles, das sich von meyns gnedigen herrenn wegen im feld und sunst zu
          thun begeben und geburn wurd, und wie und was sie von irm
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055371"
            note="Bl. 91v"
          />{' '}
          hauptman und rottmeinster gehayssenn oder beschayden werden, allas
          ongeverlich.
        </p>
        <p>
          Welcher aber under den knechten in einem oder meher stucken ungehorsam
          wer oder wurd sich sunst ungeburlich halten oder handelt, den oder
          dieselben sollen die rotmeinster bey irn eyden dem hauptman anbrengen,
          der dorum gegen den oder denselben stroff furnemen soll, wie ine und
          die, so er zu im nemen wurd, gelegenhayt iglicher sachenn zimlich und
          billich beduncken wurd.
        </p>
        <p>
          Es sollenn auch weder die rotmeister noch knecht bey irn ayden kein
          gemein halten, es besche dan mit des obgenanten hauptmans wissenn,
          willen und erlaubung.
        </p>
        <p>
          Ob sich einigerley ufflauff begebe, es wer gegen den veinden oder
          freunden oder under in selbst, so soll ein ider rottmeinster und
          knecht bey seinem geschworn ayd dem felenn zulauffen und do dannen nit
          weychenn on erlaubung des hauptmans.
        </p>
        <p>
          Es sollenn weder rottmeyster noch knecht den freunden, desgleichen
          auch kochenn, den wirten oder den freyenn marckzufurennden das ir nit
          nemen noch steln oder sie beschedigen, auch ir aczung und anders
          bezaln, domit deshalb kein klag besche.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055372"
            note="Bl. 92r"
          />
        </p>
        <p>
          Ob aber eniger imant igts nem oder schuldig wurd, das klag kem, so
          soll der hauptman schaffenn, solchs von desselbenn solt bezolt und ime
          abgezogen werden, und ine nichtdesderminder dorzu noch gestalt seins
          verhandelßm auch stroffen.
        </p>
        <p>
          Die knecht sollenn auch weder auff die veindt noch sunst auff raub auß
          irer ordenung nit gehen on erlaubung irs hauptmans.
        </p>
        <p>
          Desgleychenn soll auch keiner wider haumzihenn on wissenn und
          erlaubung des hauptmans bey seinem ayd, auch dorzu bey stroff leybs
          und guts.
        </p>
        <p>
          Die knecht sollenn sich verhuten, einander selbst zu schlagen oder zu
          leczen; dan welcher auß seinen selbst ursachen wundt wurd, deshalbenn
          er nit zu brauchen wer, dem soll auch dieselbe zeytt kein solt werden,
          und solch angezaygte ursachenn sollen stenn zu ermessung des hauptmans
          und denen, die er zu im nimpt.
        </p>
        <p>
          Ein ider knecht soll sein gewer und harnisch, so er wider haymkumpt,
          uberantworten an die end, do erß hot entpfangen, und bey seinem ayd
          dessenn nichts dohintenn lossenn, es werd im dan von den veinden oder
          sunst abetrungen.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055373"
            note="Bl. 92v"
          />
        </p>
        <p>
          Und welcher, es sey rottmeinster oder knecht, frevelichen got lestert
          oder bos schwur dut, den soll der hauptman mit seinen zugeordenten
          hertiglichen stroffen, wie ine noch dem misbrauch bedunckt gemes sein.
        </p>
        <p>
          Die knecht sollenn auch bey irn ayden den nochrichter von Badenn, als
          der umb stroff willen der ubelltetigen mitzuzihenn geordent ist, nit
          laydigen, weder mit wortenn noch werken; und wo von imant, auß inen
          oder andernn, gegenn ime einig geweltig oder ungeburlich handel
          furgenomen werden wolt, getrewlich zu im seczenn und ine noch irem
          vermogen schirmen und hanthabenn, gleycherweyß, als ob er were ein
          gemayner burger auß meins gnedigen herren land.
        </p>
        <p>
          <i>Eins iglichenn besolldung</i>
        </p>
        <p>
          N., dem hauptman, soll man zu solld gebenn uff sein person zwollff
          gulden ein monat, das ist drivacher solt, und seinem knecht iiij
          gulden iden monet, xxx tag fur ein monat gerechet.
        </p>
        <p>
          Einem idenn rottmeister und fennerich vj gulden den monat, ist
          anderthalber solt.
        </p>
        <p>
          Einem iden waybell, pfeyffer und trumenschlager v gulden des monats,
          und eim iden gemaynen knecht iiij gulden denn monat.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055374"
            note="Bl. 93r"
          />
        </p>
        <p>
          Doch ob die geschefft einen ganczenn monat auß nit wern wurd, so soll
          man allenn obgeschribenn nit weytter schuldig sein, dan zu gebenn den
          obgeschribenn solt noch marczall der zeytt, die sie gedint hetten, wie
          sich die findt, oder uber ein monat ungeverlich treffenn wurd.
        </p>
        <p>
          Item zu acht spissenn gehort ein bussen und ein helmpart. Item ij
          streytbussenn und x hockennbussenn. Item zu hundert person einen wagen
          geordent.
        </p>
        <p>
          Es soll auch keinen bey gottes leiden oder seinen gottlichen glidernn
          noch bey sunnen[?] himels, gestirnn, ertrichenn oder geschopffen nit
          frevelichen schwernn.
        </p>
        <p>
          Es soll keiner in die kirchenn brechenn noch dorin, was gott oder der
          kirchenn zustett, nit nemen noch betrubenn.
        </p>
        <p>
          Es soll keiner keinen frevell an pristerschafft legen noch in das ir
          nemen.
        </p>
        <p>
          Es soll keiner junckfrawen oder frawenn notzuchtgen noch schmehenn
          oder schenden.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055375"
            note="Bl. 93v"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          <i>
            Hiernach geschrieben ist der gemeine Eid, den die Fürsten, Herren
            oder Städte ihren Knechten, die sie bestellen und schicken, schwören
            lassen
          </i>
        </p>
        <p>
          <i>Zum Ersten sollen die Rottmeister und Fähnriche so schwören</i>
        </p>
        <p>
          Wenn sich unter den Knechten ein Auflauf oder anderes begäbe, was
          einem Hauptmann zu strafen gebührte, dass dann die Rottmeister alle
          mit ihren Leibern und ihrem Vermögen zu ihrem Hauptmann namens N.
          setzen, so lange, bis solche Sachen wieder gestillt und bestraft
          werden, wie es sich gebührt oder wie es der genannte Hauptmann
          begehrt.
        </p>
        <p>
          <i>
            Desgleichen sollen dieselben Rottmeister auch so geloben und
            schwören
          </i>
        </p>
        <p>
          Ihrem benannten Hauptmann anstatt und von wegen meines gnädigen Herrn
          usw. getreu, hold und gehorsam zu sein und alles das zu tun, was sich
          im Feld und sonst von wegen desselben meines gnädigen Herrn begeben
          würde, und wie sie von ihrem vorgenannten Hauptmann zu jeder Zeit
          beschieden werden.
        </p>
        <p>
          <i>So sollen die Knechte gemeinsam geloben und schwören</i>
        </p>
        <p>
          Ihrem vorgenannten obersten Hauptmann zuvörderst und danach auch ihren
          Rottmeistern getreu, gehorsam und willig zu sein, alles zu tun, was
          sich von wegen meines gnädigen Herrn im Feld und sonst zu tun begeben
          und gebühren würde, und wie und was sie von ihrem Hauptmann und
          Rottmeister geheißen oder beschieden werden, alles ungefährlich.
        </p>
        <p>
          Wer aber unter den Knechten in einem oder mehr Stücken ungehorsam wäre
          oder sich sonst ungebührlich hielte oder handelte, den oder dieselben
          sollen die Rottmeister bei ihren Eiden dem Hauptmann anbringen, der
          darum gegen den oder dieselben eine Strafe vornehmen soll, wie es ihn
          und die, die er zu sich nehmen wird, nach Gelegenheit jeder Sache
          ziemlich und billig dünken wird.
        </p>
        <p>
          Es sollen auch weder die Rottmeister noch die Knechte bei ihren Eiden
          eine Versammlung halten, es geschehe denn mit des obgenannten
          Hauptmanns Wissen, Willen und Erlaubnis.
        </p>
        <p>
          Wenn sich irgendein Auflauf begäbe, es wäre gegen die Feinde oder
          Freunde oder unter ihnen selbst, so soll ein jeder Rottmeister und
          Knecht bei seinem geschworenen Eid dem Fähnlein zulaufen und von dort
          nicht weichen ohne Erlaubnis des Hauptmanns.
        </p>
        <p>
          Es sollen weder Rottmeister noch Knechte den Freunden, desgleichen
          auch den Köchen, den Wirten oder den freien Marktzuführern das Ihre
          nehmen noch stehlen oder sie beschädigen, auch ihre Atzung und anderes
          bezahlen, damit deshalb keine Klage geschehe.
        </p>
        <p>
          Wenn aber einer jemandem etwas nähme oder schuldig bliebe, sodass
          Klage käme, so soll der Hauptmann schaffen, dass solches von desselben
          Sold bezahlt und ihm abgezogen werde, und ihn nichtsdestoweniger dazu
          nach Gestalt seines Vergehens auch strafen.
        </p>
        <p>
          Die Knechte sollen auch weder auf die Feinde noch sonst auf Raub aus
          ihrer Ordnung gehen ohne Erlaubnis ihres Hauptmanns.
        </p>
        <p>
          Desgleichen soll auch keiner wieder heimziehen ohne Wissen und
          Erlaubnis des Hauptmanns, bei seinem Eid und dazu auch bei Strafe an
          Leib und Gut.
        </p>
        <p>
          Die Knechte sollen sich hüten, einander selbst zu schlagen oder zu
          verletzen; denn wer aus seinen eigenen Ursachen wund würde, sodass er
          deshalb nicht zu gebrauchen wäre, dem soll auch für dieselbe Zeit kein
          Sold werden, und solche angezeigten Ursachen sollen im Ermessen des
          Hauptmanns und derer stehen, die er zu sich nimmt.
        </p>
        <p>
          Ein jeder Knecht soll seine Wehr und seinen Harnisch, wenn er wieder
          heimkommt, an dem Ort überantworten, wo er sie empfangen hat, und bei
          seinem Eid nichts davon zurücklassen, es werde ihm denn von den
          Feinden oder sonst abgedrungen.
        </p>
        <p>
          Und wer, es sei Rottmeister oder Knecht, freventlich Gott lästert oder
          einen bösen Schwur tut, den soll der Hauptmann mit seinen Zugeordneten
          hart strafen, wie es ihn nach dem Missbrauch angemessen dünkt.
        </p>
        <p>
          Die Knechte sollen auch bei ihren Eiden den Nachrichter von Baden, der
          um der Strafe der Übeltäter willen mitzuziehen verordnet ist, nicht
          beleidigen, weder mit Worten noch mit Werken; und wo von jemandem, aus
          ihnen oder anderen, gegen ihn irgendeine gewaltsame oder ungebührliche
          Handlung vorgenommen werden wollte, sich getreulich zu ihm setzen und
          ihn nach ihrem Vermögen schirmen und handhaben, gleicherweise als ob
          er ein gemeiner Bürger aus dem Land meines gnädigen Herrn wäre.
        </p>
        <p>
          <i>Eines jeden Besoldung</i>
        </p>
        <p>
          N., dem Hauptmann, soll man zu Sold geben auf seine Person zwölf
          Gulden im Monat, das ist dreifacher Sold, und seinem Knecht vier
          Gulden jeden Monat, dreißig Tage für einen Monat gerechnet.
        </p>
        <p>
          Einem jeden Rottmeister und Fähnrich sechs Gulden im Monat, ist
          anderthalber Sold.
        </p>
        <p>
          Einem jeden Weibel, Pfeifer und Trommelschläger fünf Gulden im Monat,
          und einem jeden gemeinen Knecht vier Gulden im Monat.
        </p>
        <p>
          Doch wenn das Geschäft keinen ganzen Monat währen würde, so soll man
          allen Obengeschriebenen nicht weiter schuldig sein, als den
          obengeschriebenen Sold nach Anzahl der Zeit zu geben, die sie gedient
          hätten, wie es sich findet, oder wie es ungefähr über einen Monat
          treffen würde.
        </p>
        <p>
          Zu acht Spießen gehören eine Büchse und eine Hellebarde. Zwei
          Streitbüchsen und zehn Hakenbüchsen. Zu hundert Personen ein Wagen
          geordnet.
        </p>
        <p>
          Es soll auch keiner bei Gottes Leiden oder seinen göttlichen Gliedern
          noch bei Sonne (?), Himmel, Gestirn, Erdreich oder Geschöpfen
          freventlich schwören.
        </p>
        <p>
          Es soll keiner in die Kirchen einbrechen noch darin, was Gott oder der
          Kirche zusteht, nehmen oder beschädigen.
        </p>
        <p>
          Es soll keiner einen Frevel an der Priesterschaft begehen noch das
          Ihre nehmen.
        </p>
        <p>
          Es soll keiner Jungfrauen oder Frauen notzüchtigen noch schmähen oder
          schänden.
        </p>
      </Col>
    </Row>
  </>
)
