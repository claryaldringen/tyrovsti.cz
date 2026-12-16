import { Col, Row } from 'reactstrap'
import React from 'react'
import Link from 'next/link'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { ImageWithTitle } from '../../../ImageWithTitle/ImageWithTitle'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const PhilippVonSeldenecksSchriftenUeberDieSchlachtordnung = () => (
  <>
    <Row>
      <Col>
        <div
          className="anchor"
          id="philipp-von-seldenecks-schriften-ueber-die-schlachtordnung"
        />
        <h4>
          Philipp von Seldenecks Schriften über die Schlachtordnung, Ende des
          15. Jahrhunderts
          <OdkazNaClanek id="philipp-von-seldenecks-schriften-ueber-die-schlachtordnung" />
        </h4>
        <p>
          Nach Seldenecks Wagenburgordnung wurden in den Kodex Cod. Durlach 18
          weitere militärische Texte eingetragen. Auf den Blättern 87v–91r
          stehen die Ordnung und die Eide der Eidgenossen, auf den Blättern
          91v–93v der gemeine Eid, den Fürsten, Herren und Städte ihre Knechte
          schwören lassen (beide{' '}
          <Link href="/deutsche-militaerordnungen#ordnung-und-eide-der-eidgenossen">
            oben
          </Link>{' '}
          wiedergegeben), auf den Blättern 94r–96r eine Ordnung der Fußknechte
          zu einer Feldschlacht mit drei Skizzen und auf den Blättern 101r–116r
          ein Brief Philipps von Seldeneck an seinen Sohn Friedrich darüber, wie
          man ein Heer im Feld ordnet. Die Blätter 96v–100v und 116v–122v
          blieben leer, ab Blatt 123r folgen die Bilder zum Vegetius.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/structure/1609781"
          />
          <Qt publication={PUBLICATIONS.KDIH} /> Hier sind die Ordnung der
          Fußknechte und der ganze Brief an Friedrich wiedergegeben. Kurt
          Neubauer, der Seldenecks „Kriegsbuch“ kritisch herausgegeben hat,
          teilt den Brief in zwei Abhandlungen, die Feldbestellung der Reiterei
          (Blätter 101r–111r) und eine Ordnung für große Heere und Schlachten
          (Blätter 111v–116r).
          <Qt publication={PUBLICATIONS.MRFH} />
        </p>
        <p>
          Toman nahm an, dass Seldeneck diese Abhandlungen als alter Mann selbst
          für seine Söhne auf die leeren Seiten schrieb, und druckte von ihnen
          nur die Wagenburgordnung ab.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:93623095-6ff0-44b0-b4cd-e22e76c52925"
          />{' '}
          Auf Blatt 111v schreibt Seldeneck jedoch über die zu seiner Zeit in
          Böhmen, Polen, Preußen und Österreich gebrauchten Ordnungen, dass er
          selbst nicht dabei gewesen sei und sie aus den Erzählungen der Alten
          kenne, und auf Blatt 115v erinnert er sich, was er in seiner Jugend
          von alten Kriegsleuten oft gehört habe, und fügt hinzu, dass er dabei
          gewesen sei, als eine solche Ordnung gemacht wurde, es damals aber zu
          keiner Schlacht gekommen sei. Max Jähns unterschied nach der
          Wagenburgordnung zuerst die saubere Hand eines Schreibers, der auch
          die Ordnung der Eidgenossen eintrug, und dann eine rohere Hand, nach
          seiner Meinung wahrscheinlich die des Besitzers selbst, deren Einträge
          durch lange Pausen getrennt waren. Die Ordnung der Eidgenossen und den
          Eid der Knechte hielt er wie die Wagenburgordnung eher für
          überliefertes Gut, die Ordnung der Fußknechte und den Brief an den
          Sohn dagegen für unzweifelhaft Seldenecks eigene Werke, und den
          letzten dieser Texte setzte er spätestens in das Jahr 1480.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/324/mode/1up"
            note="S. 324–325"
          />{' '}
          Neubauer schrieb die Einträge auf den Blättern 91v–116r Seldenecks
          ältestem Sohn Hans zu, der sie nach seiner Ansicht nach dem Diktat
          oder Konzept des Vaters schrieb. Er stützt sich auf den Satz auf Blatt
          114v, dass der Vater seinen Rat niemandem anvertraut habe außer Hans,
          Friedrichs Bruder, „der dirs geschriben hott, als du siechst“.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/21/"
            note="S. 17–18"
          />{' '}
          Die neuere Beschreibung der Handschrift übernimmt diese Hand, gibt
          aber an, dass sich der Hinweis auf Blatt 114v nicht nachvollziehen
          ließ.
          <Qt publication={PUBLICATIONS.KDIH} /> Der Satz steht in der
          Handschrift tatsächlich auf Blatt 114v, siehe die Transkription unten.
        </p>
        <p>
          Neubauer datiert die Ordnung der Fußknechte am ehesten auf 1487–1490,
          sicher auf 1485–1493.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/53/"
            note="S. 49"
          />{' '}
          Der Brief an Friedrich entstand nach ihm vor 1494: Friedrich war
          damals im „nyder lanndt“, also in den burgundischen Niederlanden, und
          der Vater rät ihm „Burgund“ als Feldgeschrei.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/54/"
            note="S. 50"
          />{' '}
          Das ganze Buch datiert er auf 1480–1493.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/62/"
            note="S. 58"
          />{' '}
          Das Wasserzeichen des Papiers weist nach der neueren Beschreibung auf
          das letzte Viertel des 15. Jahrhunderts.
          <Qt publication={PUBLICATIONS.KDIH} />
        </p>
        <p>
          Die Ordnung der Fußknechte beschreibt eine gevierte Ordnung, eine nach
          zwei Seiten gewendete Ordnung, eine an ein Hindernis im Gelände
          angelehnte Ordnung und eine Marschordnung, aus der bei Alarm die
          Schlachtordnung gebildet wird. Jähns las auf Blatt 94r „Zihen 1000
          knecht“ und deutete die Ordnung als ein Rechteck, viermal so breit wie
          tief.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/325/mode/1up"
            note="S. 325–326"
          />{' '}
          In der Handschrift steht „zehen tausent“, also zehntausend Knechte zu
          je hundert im Glied, worauf schon Hermann Escher hingewiesen hat.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/52/"
            note="S. 48"
          />{' '}
          Im Brief an Friedrich erklärt Seldeneck zuerst, wie man in seinem Land
          „ein feld bestellt“, also wie die Reiterei keilförmig um das Banner
          geordnet wird, wo die Schützen und die Knaben hingehören, wie man
          reitet, den Feind besichtigt, angreift, verfolgt und die Beute teilt.
          In der zweiten Abhandlung beschreibt er die Ordnung großer Heere, wie
          man sie zu seiner Zeit in Böhmen, Polen und Preußen und zuletzt in
          Österreich gebrauchte, und am Ende fügt er Ratschläge an, wie man im
          Feld Hunger und Durst vertreibt.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/328/mode/1up"
            note="S. 328–333"
          />
        </p>
        <p>
          Hinweise zu Transkription und Übersetzung: Der Text ist nach dem
          Digitalisat der Handschrift transkribiert. Abkürzungen sind aufgelöst,
          die Schreibung der Handschrift ist beibehalten; nur <i>u</i> und{' '}
          <i>v</i>, <i>i</i> und <i>j</i> werden nach der Aussprache
          geschrieben, Groß- und Kleinschreibung und Zeichensetzung sind
          angepasst. Der kleine Bogen, mit dem der Schreiber <i>u</i> von{' '}
          <i>n</i> unterscheidet, wird nicht wiedergegeben. Zweifelhafte
          Lesungen wurden an Neubauers Edition überprüft. Unsichere Lesungen
          sind mit [?] markiert, unleserliche Stellen mit [...], dem Sinn nach
          ergänzte Buchstaben stehen in eckigen Klammern. Einfügungen über der
          Zeile und am Rand sind in den Text gesetzt, Streichungen weggelassen.
          Die langen Absätze der Ordnung der Fußknechte auf den Blättern 94r–94v
          sind nach dem Sinn geteilt. Rechts steht eine Übertragung ins heutige
          Deutsch.
          <br />
          <Cit>Spies</Cit> (<i>spis</i>) bezeichnet sowohl die Waffe als auch
          ihren Träger, ebenso <Cit>helmparten</Cit>; <Cit>glitt</Cit> (
          <i>glid, gelit</i>) ist das Glied, <Cit>felen</Cit> (<i>fenlein</i>)
          das Fähnlein, <Cit>gefirde ordenung</Cit> die gevierte Ordnung und{' '}
          <Cit>veltgeschucz</Cit> das Feldgeschütz. <Cit>Spicz</Cit> ist die
          Spitze der keilförmigen Reiterordnung, also das erste Glied und die
          Glieder vor dem Banner; <Cit>knaben</Cit> sind die Knaben, die mit den
          Reitern reiten, und <Cit>verlorn schuczen</Cit> die verlorenen
          Schützen, deren Namen Seldeneck auf Blatt 112v erklärt. Das Wort{' '}
          <i>Berchtumb</i> auf Blatt 116r bleibt unübertragen, da es keine
          sichere Deutung gibt.
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>

    <Row>
      <Col>
        <h5>Ordnung der Fußknechte zu einer Feldschlacht (Bl. 94r–96r)</h5>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          Nun will ich Philips von Seldenneck meynen sune und erbenn zu
          erinderung uff ire verbesserung eynn ordenung der fusknecht zu einem
          feltschlagenn in einem flachenn oder breittenn felde zu ros und zu fus
          zu machenn schreybenn, und sollenn sich die fusknecht also haltenn,
          wie hirnoch stett.
        </p>
        <p>
          Item ein gefirde ordenung, die soll also sein: Sein zehen tausent
          knecht im feld, so geburt sich hundert mann in eim glitt, eins minder
          oder mehr, dan es soll alwegen in eim glid ungeradt sein. Hott man dan
          vill schuczen, so mag man halb spies und halb schuczen nebeneinander
          stellen, doch die schuczen uff die lincken seitten. Wo aber der
          schuczen nit als vill ist als der spies, so mag man die mindern und so
          vill gelider machen, als man mag, und die armbrust oder bogen schuczen
          dor under mischen oder do mitten hinein allein thun. Und wan das
          geschicht, so soll man die banner und felen entmitten dor ein thun und
          ein felen im vorzuck uff das zehent gelit, in der nochhut auch also,
          und vor dem banner drew glitt mit helmparten und auch drew dorhinder,
          und uff der schuczen seitten ein flugell mit spiessen, acht glitt mit
          funffen, fur ein fallen zu den bannern uff die kurczen gewere. Und
          dornoch die uberigen helparten theylen allwegen am andern oder dritten
          glitt, dornoch man ir vill oder wenig hott, durch die spies und
          schuczen theylen, bis sie alle vertheylt und vergleycht werden. Also
          ist die ordenung beschlossen.
        </p>
        <p>
          Wo aber nit so vill schuczen weren, so soll man die ordenung mit
          spiessen und helmparten
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055376"
            note="Bl. 94r"
          />{' '}
          gancz machen, wie vorstett, und aus den schuczen zwem hauffen machen
          und den ein hauffen do vornen uff die lincken seitt neben die spies
          stellen und do hinden den andern theyl uff die recht seitt. Ob man den
          hindern hauffen wolt angreyffen, das man sich nit mehr bedorfft
          umbkern, so seind die schuczen allwegen uff der lincken seitt. Und
          sollen die spies alwegen uffgricht sein, bis man sicht, wo man sie
          will angreyffen. Und wen man sie angreyfft do vornen am hauffen, so
          legen sie die spies nider vor dem banner, und die hinderen sollen ir
          spies uffricht haben und pleyben. Und so man sie dan do hinden
          angriff, so kern sie sich umb, und die hinderen spies nider gelossen
          und die vordern spies wider uff gehaben.
        </p>
        <p>
          Hott man dan ein veltgeschucz und will das verborgen furen, so muss
          man es in der ordenung enmitten vor dem banner furen, das dunckt mich
          auch das best sein. Wan man aber das geschucz nit verborgen furen
          will, so soll es auch uff der schuczen seitt sein.
        </p>
        <p>
          Ist dan ein reysiger zewck do, der kan sich selbst woll ordenn,
          dornoch das velt ist oder der placz, und die ordenung alwegen
          behalten.
        </p>
        <p>
          Ob des volcks minder oder mehr ist, sollen die hauptleut alweg die
          zall uberslagen, das sie wissen mit den glidern in der ordenung zu zu
          kummen, das sie mogen beschliessen.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055377"
            note="Bl. 94v"
          />
        </p>
        <p>
          Hienoch will ich anzeigen mit einer kurczen verzeichnus und mit
          figuren, wie man der fusknecht ordenung machen und schicken soll. Spis
          und helmparth sollen durcheinander getheylt werden, wie vor do von
          eigentlich geschriben stett.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055378"
            note="Bl. 95r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Nun will ich, Philipp von Seldeneck, meinen Söhnen und Erben zur
          Erinnerung und zu ihrer Verbesserung eine Ordnung der Fußknechte für
          eine Feldschlacht auf einem flachen oder weiten Feld schreiben, wie
          man sie mit Reitern und Fußvolk macht, und die Fußknechte sollen sich
          so verhalten, wie hiernach steht.
        </p>
        <p>
          Eine gevierte Ordnung soll so sein: Sind zehntausend Knechte im Feld,
          so gehören hundert Mann in ein Glied, einer weniger oder mehr, denn in
          einem Glied soll immer eine ungerade Zahl sein. Hat man dann viele
          Schützen, so kann man halb Spieße und halb Schützen nebeneinander
          stellen, doch die Schützen auf die linke Seite. Wo es aber nicht so
          viele Schützen gibt wie Spieße, kann man sie schmäler machen und so
          viele Glieder machen, wie man kann, und die Armbrust- oder
          Bogenschützen darunter mischen oder allein in die Mitte stellen. Und
          wenn das geschieht, soll man das Banner und die Fähnlein in die Mitte
          stellen und ein Fähnlein in den Vorzug auf das zehnte Glied, in der
          Nachhut ebenso, und vor das Banner drei Glieder mit Hellebarden und
          auch drei dahinter, und auf der Seite der Schützen einen Flügel mit
          Spießen, acht Glieder zu fünf, als Falle, zu den Bannern, für die
          kurzen Waffen (?). Und danach die übrigen Hellebarden immer auf das
          zweite oder dritte Glied verteilen, je nachdem man ihrer viel oder
          wenig hat, unter die Spieße und Schützen, bis sie alle verteilt und
          ausgeglichen sind. So ist die Ordnung geschlossen.
        </p>
        <p>
          Wo aber nicht so viele Schützen wären, soll man die Ordnung ganz aus
          Spießen und Hellebarden machen, wie oben steht, und aus den Schützen
          zwei Haufen machen und den einen Haufen vorn auf die linke Seite neben
          die Spieße stellen und hinten den anderen Teil auf die rechte Seite.
          Wollte man den hinteren Haufen angreifen, damit man sich nicht mehr
          umzukehren braucht, so sind die Schützen immer auf der linken Seite.
          Und die Spieße sollen immer aufgerichtet sein, bis man sieht, wo man
          sie angreifen will. Und wenn man sie vorn am Haufen angreift, so legen
          sie die Spieße vor dem Banner nieder, und die hinteren sollen ihre
          Spieße aufrecht halten und stehen bleiben. Und wenn man sie dann
          hinten angreift, so kehren sie sich um, und die hinteren Spieße werden
          niedergelassen und die vorderen wieder aufgehoben.
        </p>
        <p>
          Hat man dann ein Feldgeschütz und will es verborgen führen, so muss
          man es in der Ordnung in der Mitte vor dem Banner führen; das dünkt
          mich auch das Beste. Will man aber das Geschütz nicht verborgen
          führen, so soll es ebenfalls auf der Seite der Schützen sein.
        </p>
        <p>
          Ist dann ein reisiger Zug da, kann er sich selbst gut ordnen, je
          nachdem das Feld oder der Platz ist, und die Ordnung immer behalten.
        </p>
        <p>
          Ob des Volkes weniger oder mehr ist, sollen die Hauptleute immer die
          Zahl überschlagen, damit sie wissen, mit den Gliedern in der Ordnung
          zurechtzukommen, sodass sie sie schließen können.
        </p>
        <p>
          Hiernach will ich mit einer kurzen Beschreibung und mit Figuren
          zeigen, wie man die Ordnung der Fußknechte machen und einrichten soll.
          Spieße und Hellebarden sollen untereinander verteilt werden, wie oben
          genau davon geschrieben steht.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={6}
        src="seldeneck/durlach18-95r.jpg"
        width={1000}
        height={1000}
        title={<>Skizze auf Blatt 95r</>}
        href="seldeneck/durlach18-95r.jpg"
      />
      <Col md={6}>
        <p>
          Skizze auf Blatt 95r: oben links Schützen (<i>schuczen</i>), oben und
          unten in der Mitte ein Fähnlein (<i>felen</i>), über und unter dem
          Banner je drei Glieder Hellebarden (<i>helmparten</i>), neben dem
          Banner (<i>banner</i>) auf jeder Seite zwei Kreise mit der Abkürzung
          für Fähnlein, links und rechts vom Banner ein Flügel mit Spießen (
          <i>flugel mit spiessen</i>), unten rechts Schützen (<i>schuczen</i>).
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          Wan ein fusvolck ein vortheyll im veld hott, es sey wasser oder grabe
          oder berck oder ein holcz, so sollen sie ir ordenung also machen: die
          spis uff die rechten seitten und die schuczen uff die lincken seitten,
          so lang als die ordenung ist, und uff der schuczen seitt gegen dem
          banner ein flugell mit spiessen uff die kurczst gewer, wie die
          ordenung vorstett, do mit sie sich allwegen mogen kern und ir schuczen
          mogen decken mit den spiessen.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055379"
            note="Bl. 95v"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Wenn ein Fußvolk im Feld einen Vorteil hat, sei es Wasser, ein Graben,
          ein Berg oder ein Wald, so soll es seine Ordnung so machen: die Spieße
          auf die rechte Seite und die Schützen auf die linke Seite, so lang wie
          die Ordnung ist, und auf der Seite der Schützen gegen das Banner einen
          Flügel mit Spießen auf die kürzeste Wehr (?), wie die Ordnung steht,
          damit sie sich immer umkehren und ihre Schützen mit den Spießen decken
          können.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={6}
        src="seldeneck/durlach18-95v.jpg"
        width={1000}
        height={905}
        title={<>Skizze auf Blatt 95v</>}
        href="seldeneck/durlach18-95v.jpg"
      />
      <Col md={6}>
        <p>
          Skizze auf Blatt 95v: über den Spalten Schützen (<i>schuczen</i>) und
          Spieße (<i>spis</i>), links ein Flügel mit Spießen (
          <i>flugell mit spiessen</i>), in der Mitte das Banner (<i>banner</i>)
          zwischen vier leeren Kreisen, rechts oben und unten Hellebarden (
          <i>helmparth</i>).
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          Wan fusknecht in der ordenung ziehen, dornoch ir vill ist, so mussen
          ir glitt machen: Funff hundert, sein ir so vill, so mach funff knecht
          in ein glitt. Sein aber tausent knecht, so mach und ordenn newn oder
          eilff knecht in ein glitt. Und dernoch so vill ir ist und dornoch auch
          das velt oder weg ist, dornoch muss man die ordenung und den ganck
          machen. Und sollen die schuczen getheylt sein, halb zu vorderst, die
          anderen halben zu hinderst, und uff die vordern schuczen die halben
          spis und dornoch die helmparth und das banner und felen in der mitt
          der helmparth und dornoch die ander halptheyll der spies und zu letzt
          aber schuczen. Und wan ein geschrey kumpt, so soll man die zwen theyll
          der spis nebeneinander furen und die helmparth und panier mitten dor
          einstossen, und die vorderen schuczen soll man auch do vornen behalten
          und uff die lincken seitt stellen, die hindern schuczen auch also. Und
          so ist die ordenung gleich am geng gemacht, wie vorstett.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055380"
            note="Bl. 96r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Wenn Fußknechte in der Ordnung ziehen, müssen sie die Glieder danach
          machen, wie viele sie sind: Sind sie fünfhundert, so mache fünf
          Knechte in ein Glied. Sind es aber tausend Knechte, so mache und ordne
          neun oder elf Knechte in ein Glied. Und danach, wie viele sie sind,
          und auch danach, wie das Feld oder der Weg ist, muss man die Ordnung
          und den Zug machen. Und die Schützen sollen geteilt sein, die Hälfte
          ganz vorn, die andere Hälfte ganz hinten, und hinter die vorderen
          Schützen die Hälfte der Spieße und danach die Hellebarden und das
          Banner und die Fähnlein in der Mitte der Hellebarden, danach die
          andere Hälfte der Spieße und zuletzt wieder Schützen. Und wenn ein
          Alarm kommt, soll man die zwei Teile der Spieße nebeneinander führen
          und die Hellebarden und das Banner mitten hineinstoßen, und die
          vorderen Schützen soll man ebenfalls vorn behalten und auf die linke
          Seite stellen, die hinteren Schützen ebenso. Und so ist die Ordnung
          gleich aus dem Zug gemacht, wie oben steht.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={6}
        src="seldeneck/durlach18-96r.jpg"
        width={1000}
        height={313}
        title={<>Skizze auf Blatt 96r</>}
        href="seldeneck/durlach18-96r.jpg"
      />
      <Col md={6}>
        <p>
          Skizze auf Blatt 96r, die Marschordnung: Schützen (<i>schuczen</i>),
          Spieße (<i>spis</i>), Hellebarden (<i>helmparth</i>), ein gezeichnetes
          Banner zwischen den Hellebarden, Hellebarden, Spieße, Schützen.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>
          Brief an den Sohn Friedrich: die Feldbestellung der Reiterei (Bl.
          101r–111r)
        </h5>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          Friderich von Seldenneck, noch dem du dein bruder geschriben und
          begert dir von mir als deim vatter bericht zu nemen, dir nott sey zu
          wissen ein felt zu bestellen und am ersten, ob man ein bewtte gewone,
          wem das best pferd, schwert und harnischt, mit was wortt auch das
          fenlein, auch uff wen das velt zu bescheiden am billichsten sey, und
          was den gesellen zum ersten und dornoch zu sagen sey, sammentlich oder
          sunderlich, und uff wenn sie wartten, und wes sich auch yglicher
          halten, und mit was wortt solchs alles am fuglichsten[?] gethon werden
          solle, das wolstu am liebsten von mir bericht nemen. Solchen zettel
          hott mich dein bruder lossen lesen. Den hon ich auch vernomen und
          hette ein freude[?], das ich dich und deine geschwisterich und yglichs
          besunder kunt leren und bericht geben, das euch zu thun wolle anstunde
          und do von vyll ern und nutz empfingt, und das ir solche gnad von Gott
          und die anweysung, was euch wol an stund, von mir hett und sunst von
          niemandt, der euch solchs gethon und von euch dessen gelert berumpt
          sein wolt, auch von euch dor umb danck haben. Des wer ich euch
          verbunden und zu thun schuldig, und weile dor auff dich solcher deyner
          frage, so vill ich do von weyß, antwort und bescheid geben. Und zum
          ersten, als du schreibst, wie man ein felt bestellen solle, wie es dan
          in diser landt artt der gebrauch ist, will ich dich berichten. Aber
          wie es bey dir in nider landt ist, minder oder besser, hostu do selbst
          zu sehen, und welchs das best zu achten[?], und dich dornoch richtest.
        </p>
        <p>
          Zum ersten, so der zeug gar[?] ins felt kumpt, ob dir dan das velt zu
          bestellen geburt, so ist die erste rede: Lieben herren, freund und
          gesellen etc., ruckt herzu, lost die knaben alle aus und uff ein ortt
          rucken. Und ob du gern wolst, das die knecht auch sunder ausruckten,
          host auch zu begern, und sein erlich leutt do im hauffen, die zu dinst
          geschickt sein. So muß man anheben mit hofflichen reden, das sunst
          gegen lantleuden und hoffgesinne nit so gar nott dette, und ist sich
          zu versehen, das man gegen
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055390"
            note="Bl. 101r"
          />{' '}
          den feinden etwas handeln werde, so muß man das selbig hofflich melden
          und die yz berurten beyde stuck also:
        </p>
        <p>
          Lieben herren, freundt und gesellen etc. Uns wird geburen[?] durch ein
          ortt oder land zu ziehen, oder ein weylle zu halten, das sich zu
          versehen ist, die veindt werden uns besehen und wir mit ine zu
          schicken gewinnen.
        </p>
        <p>
          Oder ob der keins wer, oder ist durch ein land zu ziehen oder ortt,
          das sorcklich sey, und doch gern wolst umb fursichtigkeytt willen
          ordenung machen und bestellen, so magstu die ursach sagen: Lieben
          herren und freundt, noch dem wir in willen sein an ein ortt oder ende
          zu ritten, so were es gutt, das wir unser ordenung haben und die
          halten. Dan ander leutt ritten auch do durch, wo jemandt uff uns stiß,
          das man uns nit one ordenung und ungeschickt funde, do durch wir zu
          schimpf oder gespott. Das zu verkomen oder zu versehen, so will ich
          ordenung machen.
        </p>
        <p>
          Dor umb lieben herren und freundt bitt ich euch von meins gnedigen
          herren wegen, wem etwas befollen wurd, das gutlich zu thun und
          anzunemen. Das wird mein gnediger her gegen ein yglichen noch seinem
          stande verdienen, beschulden und gnediglich erkennen, und ich fur mich
          selbst williglich verdienen.
        </p>
        <p>
          Und so du solche rede gethan host, so magstu ferrer zu reden ein
          kleine weil verziehen, ob yemand uff solch dein rede wolt antwortt
          geben, der meynung oder ander der gleichen: Wier sein hie und wollen
          thon, was gutt ist etc.
        </p>
        <p>
          Und ob du do fur host, das under dem hauffen weren, so einer mit dem
          andern args mocht zu schicken haben, so sprich: Lieben herren, freund
          und gesellen etc. Die weyll wir in versehen sein gegen den feinden zu
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055391"
            note="Bl. 101v"
          />{' '}
          handeln, ob dan einer mit dem andern in arges icht zu thon hett, die
          bitt ich in gutt lassen ston und nicht widerwilles gegen einander
          furnemen, bis inn[?] yglichs wider gewarsam, do durch wir einander nit
          beschwerten und unser feindt do mit erfreutten, auch dor durch unser
          furnemen zurutt mocht werden. Welcher des aber nit thon wolt, als ich
          nit getraw, der wolt doch itz zu erkennen geben, das man sich dor noch
          kund richten und handeln. Es werde dor uff von dengenen, so unwillen
          gegen einander hetten, antwort geben oder nit, hostu dich dor noch zu
          richten und zu handeln. Dornoch greiff zu der bestellung dein ordenung
          zu machen.
        </p>
        <p>
          Und als dan welchem du das banner geben und befellen wilt, der dich
          dor zu tuglich bedunckt, zu dem rede also oder der gleichen: Gnediger
          oder lieber N., ich befill euch das banner und bitt euch, ir wolt
          ausrucken, so will ich neben und fur euch orden, als sich geburt.
        </p>
        <p>
          Und ob sich der selbig oder ein ander, dem der gleichen befollen,
          dessen mit hofflichen wortten das an zu nemen weren wurde. Also du
          finst vill redlicher und gutter leutt hie, die dessen bas wert und
          geschickter sein dan ich, dem wollest solchs befellen etc.
        </p>
        <p>
          Dor uff begegen mit solchen oder der gleichen hofflichen reden: Lieber
          N., ir wolt euch solchs zu thun nit widern, dann das banner ist mit
          euch ungezweyfelt woll versehen etc.
        </p>
        <p>
          Und wiltu ime das banner also bald geben, magstu thon. Wiltu es aber
          behalten, bis das felt bestalt wurd, gett auch wol hin. Aber wo ein
          grosser zeug ist, so zimpt sich von stunde an dem selben das banner zu
          geben;
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055392"
            note="Bl. 102r"
          />{' '}
          man mag auch fliegen lossen oder umb den spis gewicklett lossen, wie
          es noch der zeytt yglichem gut bedunckt etc.
        </p>
        <p>
          Und so der selb, der das banner hott, so hoch oder der eren werth
          werd[?], das du ime das banner selbst in die hannt wilt geben, so thu
          es mit solchen hofflichen wortten: Nempt dis banner. Gott woll euch
          und uns allen do bey vill glucks, ern und sigs geben etc.
        </p>
        <p>
          Solchs banner magstu dem es befollen ist oder wurd selbst geben oder
          deyner oder ein anders das heissen zu thun, dor noch die person eren
          wert ist oder du ime gannst.
        </p>
        <p>
          Dornoch ruff eim noch dem andern yglichem mit seinem namen: N., ruck
          zu dem banner zum nechsten uff der rechten seytten. N., ruck dem noch
          uff die rechten seytten. N., ruck dem noch uff die rechten seytten.
        </p>
        <p>
          Und dornoch N., ruck dem banner am nechsten uff die lincken seytten.
          Aber N., ruck dem noch uff die lincke seytten des banners. Das du[?],
          bis du die zall uff yglicher seytten des banners in dem selben glide
          erfult host etc.
        </p>
        <p>
          Dornoch so heyß eim fur das banner rucken, neben den selben beden auch
          uff yglich seytten sein zall, wie du nechst obern bericht host. Das
          thu fur und fur bis in die spitz.
        </p>
        <p>
          Und ist ein furst im feld, der kein befell hott oder haben will, den
          orden uff das nechst hinder die banner, und neben im zweyer mehr dan
          bey dem banner im glide sein, und hinder im auch ein glitt oder zwey,
          dornoch du vill oder wenig leut host.
        </p>
        <p>
          Dornoch ist ein rennfelein oder ein brennfelein oder andere meher
          hauffelein, so orden ynen den grosten hauffen
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055393"
            note="Bl. 102v"
          />{' '}
          zu dem ersten, yglichem noch seiner zall, oder schaff, das sie also
          geordent werden, wie obstott etc.
        </p>
        <p>
          Dornoch so ruff dem oder den, du die schutzen befellen wilt, und ob
          die selben alle mit iren knechten[?] spis haben, das irett nit, sunder
          es ist gutt. Und sag in also: Lieber N., ich befill euch die
          hauptmanschafft der schutzen, und ir wolt die schutzen theylen in zwey
          oder drey theyll oder hauffen und yglichem theyll ein hauptman zu
          geben, ob ich der eins theylß nottürfftig und noch ine zu euch schicke
          würde, das ir die selben zall dester furderlicher mir geschicken mocht
          etc.
        </p>
        <p>
          Dornoch so gib den knaben auch ein sunder hauptman, zwen, drey oder
          mer, mit befelh: wo es zu der sach und ein treffen und schlagen kem
          wurde, das sie sich dan zu hinderst an den hauffen detten und uffsehen
          hetten, ob der freundt yrgent einer im treffen abgestochen oder sunst
          eins pferds entweldigt wurd, das sie dem selben uff eins knaben pferdt
          bey im geholffen hette, do mit der selb wider zu der wer und in das
          schlagen den fründ kunt zu hilff komen, und den knaben auch befellen
          auff die hauptleut zu wartten und nit von in komen etc.
        </p>
        <p>
          Und solch hauptleut der knaben sol zum wenigsten ein edeler sein und
          etlich knecht, die der sach vor meher gesehen haben. Ob sie mit der
          rustung oder vor alter nit zu hoch geacht sein, irt an dem end nit,
          die selben sein doch do hin gutt. Dan es beschicht gar offt, das durch
          die knaben ein fluch gemacht wird, wo nit geupt hauptleut bey inen
          sein etc.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055394"
            note="Bl. 103r"
          />
        </p>
        <p>
          So du das felt also gantz bestalt und yederman geschickt host noch
          deinem gefallen oder wie vor angezeigt ist, so heyß dan yederman wider
          zu dir rucken und also: Lieben herren etc., ruckt alsamen her und hab
          yederman seins pferds acht, das keiner dem andern schaden thu etc.
        </p>
        <p>
          Und rede alsdann lautt aber also: Lieben herren und freund und N.
          etc., wir sein in willens etwas zu handeln oder fur zu nemen gegen den
          feind, oder wir werden durch der feind lantt, oder aber neben der
          feindt, oder die uns nit guts gunden, flecken hinzu ziehen, oder wir
          werden ein weyll an eim ende halten oder verziehen. Dor umb zu
          versehen[?] ist, die feindt werden uns besehen und villeicht mit uns
          handeln, oder villeicht understeen, uns ab zu brechen oder mit uns zu
          schlagen. Dornoch dich dan die ding dunckt vor augen[?] sein, also
          hostu die wort dem selbigen gleich zu sezen und zu reden etc.
        </p>
        <p>
          Dor umb lieben herren und freund etc., bitt ich euch alle und yeden
          still und gehorsam zu sein, und yglicher dem hauptman, dor uff er
          bescheyden, acht und uffsehen haben, wes sie mit euch schaffen zu
          thun, und keiner nicht in sunder fur sich selbst furnemen, handeln
          oder thun. Wo aber keiner uber das fur sich selbst on bevel seins oder
          des obersten hauptmans furnemen, und ob es im woll gerit, so soll er
          doch ubell und unrecht gethon haben etc.
        </p>
        <p>
          Dornoch ist der hauffen oder der leutt vill und von manchen end, so
          ist woll zu bedencken, das nit yglicher den andern kenn, so ist nott
          sich
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055395"
            note="Bl. 103v"
          />{' '}
          zu zeychen und ein losung zu machen. Dor umb ist also zu reden und zu
          thun:
        </p>
        <p>
          Lieben herren und freundt etc. Noch dem unser etwan vill und mehr dan
          von eim ende zusamen komen sindt und wir so bald einander nit haben
          mogen erkennen, und wo es mitt unsern feinden zu einem schlagen und
          getrenge kem, so mocht wir selbst einander beleydigen und dessen zu
          grossem schaden kumen. Dor umb ist nott, das wir ein sunder zeychen,
          geschrey und auch ein heimlichs losung haben. Dor umb so nem yder und
          brech eychen laup und steck das uff sein pferdt, auch an sich selbst,
          und soll Burgunde etc. unser geschrey und Unser Liebe Fraw unser
          losung und der tegen[?] oder das schwertt unser heimlich losung sein.
          Und wo einer den andern im schlagen ankem und das zeychen nit sehe
          oder bedunckt, der wer[?] feint[?] und hett das zeychen angenomen, so
          sol er in fragen noch der losung, das sol imme der gefragt werd sagen,
          und jenner herwider fragen, was die heimlich losung sey, die soll er
          im auch nit verhalten, do mit ein freundt den andern nit beleydigt,
          das uns dan zu abbruch und den feinden zu gutt kem.
        </p>
        <p>
          Dornoch so red von der beutt, das du auch von mir zu wissen in deiner
          begerung und schrifft angezeigt host, und also:
        </p>
        <p>
          Lieben herren und freundt und gesellen etc. Wo wir dan mit dem feind
          zu schaffen gewinnen etc. und durch sie brechen, so solt ir euch von
          stunde, so ir durch die feinde gebrochen hett, wider uff die rechten
          handt in die feindt wenden und yglicher thun als ein gutter gesell,
          und wo uns
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055396"
            note="Bl. 104r"
          />{' '}
          dan der Almechtig die gnad dett, das wir mit den feinden schuffen den
          sig und das felt behilten und reysig hab gewunnen, so soll Unser
          Lieben Frawe das best pferdt sein und der lieben ritter sant Jorgen
          der best harnisch, den hauptleutten ir allte[?] recht und dornoch ein
          gleiche beutt.
        </p>
        <p>
          Mit der yz gethonen letzsten rede, so du sprichst: ein gleiche beutt,
          so wurffstu und ein yglicher sein arm uff, als ob er dyser ding
          wollgefallen hab und mit frolichem gemudt.
        </p>
        <p>
          Item dornoch so ruff denen, die vor und noch sollen traben, und neben
          dem zeuck uff der seytten zwen, drey oder vier, die heyssen örtterer
          und zihen neben dem zeug, und auch acht[?] uff die vor und nochtraber,
          ob sie der feindt oder sunst ychtett, das nott ist, gewar werden, dem
          hauptman zu sagen. Das mustu aller vor bestellen und yglichem bescheid
          geben:
        </p>
        <p>
          Dornoch hostu ein rennfenlein, so heyß sie vor dem zeuck hinrucken.
        </p>
        <p>
          Item dornoch die schutzen sollen auff die rechte handt des hauffen
          zihen, zu zeytten auch vor oder noch dem hauffen, dor noch das felt
          auch die sach seindt, das man ir[?] vorm[?] zeuck oder dohinden
          notturfftig wird.
        </p>
        <p>
          Item so du dan die ordenung also gar bestalt und die hauffen host
          heyssen reytten[?], wiltu dan die ordenung oder den zeuck in der
          ordenung ein weil also geschickt lossen reytten, so los die knaben vor
          dem zeuck neben einander, so vill sich geburt. Orden irn
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055397"
            note="Bl. 104v"
          />{' '}
          hauptman los also schicken und vor dem zeuck hinziehen und dornoch den
          zeuck heyß in sant Jorgen namen auch anziehen, das ist hofflich
          geredt.
        </p>
        <p>
          Dise bestellung hab ich dir zum kurczsten anzeygung gethon, wie es in
          diser landt art der brauch ist.
        </p>
        <p>
          Nun dustu in deyner schrifft ein frag, wem pferdt, harnasch und
          schwert bescheyden und wie man ein gemeyne beutt zu geben bestellen
          soll und was zu yglichem rede[?] gehore.
        </p>
        <p>
          Nun hastu vor zu der bestellung und ordenung mein beschydt, wie man in
          diser lanndt art pflecht zu thon. Aber in etlicher art gibtt man dem
          lieben ritter sant Jorgen und verspricht im das schwert und nit den
          harnasch. Aber wo man nit vill schwertt oder pferd gewindt und doch
          oblitt, so gibtt man gewoniglich dannocht unser lieben frawen und dem
          lieben ritter sant Jorgen yglichem ein beutt, so es anders zu beutten
          kumpt etc.
        </p>
        <p>
          Nun will ich dir ferrer ein bericht geben, war umb in diser land art
          den hauptleutten ir alte recht, so man ein velt bestelt und ein beutt
          bestimpt, den hauptleutten ir alt recht bedinckt und nennt, wor umb
          das beschehe und was man domit gemein etc.
        </p>
        <p>
          Item so man den hauptman in der beutt nennt, so ist do mit gemeint
          der, dess der rutt und die sach ist und der den zeuck uff des mals
          geliffert hott. Des selben sein alle gefangen, die man uff das mall
          erobert, dor zu kue, kelber, ochssen, schoff und schwein. Doch von
          eyner yedem hertt kue oder schwein ein gantzen unverschnitten ochssen
          und ein unverschnitten eber, das ist der schuczen. Und ob mer gantz
          unverschnittens fichs in eyner hertt weren, so ist doch nit mehr dan
          eins aus
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055398"
            note="Bl. 105r"
          />{' '}
          yglicher hert kue oder schwein der schuczen. Des glychen die wider
          oder die gantzen stern under den schoffen, die auch unverschnitten
          sindt. Doch hott das selbig auch ein mos, das ich iz[?] unbericht bin.
          Aber also ist es die gestalt: die schaffer wissen, wie vill zall der
          schaff eins wider oder stern bedorffe, und nit mehr aus der hertt ist
          der schuczen. Das hon ich in eyner irrung zwischen edeln und unedeln
          gegen den schuczen gewesen zu recht horen sprechen von denen, die in
          der reutterey und der glychen handeln die verstendigsten, als sie bey
          der selben zeitt im gantzen reich gewesen sein, geacht woren, und hon
          auch da fur, das uff disem tag keyner leb, der in der glychen sachen
          solch erkentnis nie gehort hab. Dornoch so es zu der glychen sachen
          bey dir keme, hestu dich dornoch kunden richten. Aber sunst ist alle
          pferd, harnasch und plunder an die gemeyne beutt gehorig.
        </p>
        <p>
          Ferrer ist in diser land art der reysigen gewonheytt, wo man ein velt
          bestelt und ein beutt verspricht oder man schon kein beut verspricht,
          und kue nimpt oder ochssen, so ist das best stuck kue oder ochssen
          eins des, der die banner oder das fenlein hott, ob man anders kue oder
          ochssen im feld nimpt und das banner do bey auch im feld gewest ist.
        </p>
        <p>
          Item ein kue geit man auch dem, der den weg zu der nam gewissen und
          gefurt hott und kuntschafften gewest ist.
        </p>
        <p>
          Item ein kue geit man zu zeitten und nit alwegen, sonder so mans gund,
          dem, der zum fordersten zu der hert kue kumpt ehe dan die andern und
          dem hirten sein stap zu worzeichen nimpt und die hertt kue anschlecht
          und anhept zu
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055399"
            note="Bl. 105v"
          />{' '}
          treyben, das nennt man ein renn kue. Und kumpt der nam aus dem: so man
          die hertt kue, der hirt, gegen dem dorff vor den feinden in die flucht
          bringt, und der die kue und hertt am ersten furrennt, das sie nit in
          das dorff komen, und sie umbschlecht, dem geit man ein kue, das nennt
          man ein renn kue etc.
        </p>
        <p>
          Aber in welschen und da nidenn im land hon ich da fur, so man kein
          lifferung geit, so hab es mit den gefangen und mit der nam, wie
          vorstett, ein ander weys oder gewonheit, des hostu woll zu erlernen
          etc.
        </p>
        <p>
          Nun hab ich dir vor gesezt, wie du die knaben vor der ordenung und dem
          zeug reitten solst lossen, das ist aus dem, das es wol stott und
          hofflich ist.
        </p>
        <p>
          Aber ich hon gesehen und auch do von horn reden und fur gutt achten,
          das ein yder in der ordenung, der in ein glidt geordnet ist, sein
          knaben nest vor im reitten sol haben, der ursach: so man der feindt
          gewar wurdt, so kan ein yglicher von seynem knaben sein hauptharnisch
          und spis on beschwerung und behende, auch on gross geschrei nemen und
          den knaben dor noch von im aus dem zeug heissen rucken, das dan gar
          greuglichen[?] zugott.
        </p>
        <p>
          Dan wo die knaben bey einander vor dem zeug reytten, als vorstott, und
          yglicher in der ordenung, als dan so es nott will sein, von seynem
          knaben sein hauptharnasch und spis notturfftig wurd, so schreytt dan
          yglicher, der edell und der knecht, seynem knaben. So sind etlich
          knaben klein, etlich gross, und will yglicher der erst zu seynem
          herren sein, und verwerren sich dan die knaben undereinander und
          kunden nitt auseinander komen. Dor zu haben etlich knaben under inen
          unbeschydene pferd. Als dan wurd ein gross geschrei und ein
          ungeschicklicheitt im gantzen zeug, und wurd dannoch yglichem sein
          hauptharnasch und spis von seinem knaben langsam etc.
        </p>
        <p>
          Ich hon auch gesehen, das eynen yglichen verordenten in dy glider
          seiner knecht eynen hinter ime, seins herren spis zu furen, lis
          ziehen, und so er zum schlagen kem, auff sein herren wart. Das hon ich
          horn loben und auch nit loben.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055400"
            note="Bl. 106r"
          />
        </p>
        <p>
          Item du begerst auch zu wissen, wem man das banner oder fenlein
          befellen soll.
        </p>
        <p>
          Item das banner oder fenlein geburt ein erlichen man, dem man der eren
          gann zu befellen, das ist auch dem selbigen ein grosse ere.
        </p>
        <p>
          Item ein yglicher, der geordent wurdt, und sonderlich in yglich glide
          und auch besunder dem mitteln in eim yglichem, die haben sein ere.
        </p>
        <p>
          Item die in der spitz sollen alwegen die keckmutigsten sein und mit
          pferd und harnasch am basten gerust, dan an den selben leytt vill, und
          ist ine auch am sorcklichsten und auch am erlichsten.
        </p>
        <p>
          Item ein yglicher hauptman, es sey zum banner, fenlein, schuczen oder
          anders, der hott seiner hauptmanschafft und befelchs ere, dan man acht
          ine, das er so geschickt und redlich sey, das er solch sein
          hauptmanschafft und befelh wiß und kund ausrichten.
        </p>
        <p>
          Dor umb so thut man yglichem befellen, uff sein hauptman zu warten,
          der im zugeben ist, und uff ime ein uffsehen haben und ime gehorsam
          sein.
        </p>
        <p>
          Item so du der feindt gewar wirst, so schaff mit redlichen leutten
          oder thu es selbst, die feind zu besehen, do durch man ire macht, auch
          ire geschick und ordenung, auch ire geschicklicheitt mog herfinden und
          erlernen, wie vill hauffen sie gemacht und wie stark ein yder hauff
          sey und wie sie domit ziehen, dor noch man sich uff deiner seitt mog
          richten.
        </p>
        <p>
          Ob der selbigen besichtigung, das ein feind den andern besichtigt, do
          gehort vill schicklicheitt zu und sorg zu, dan ob solcher besichtigung
          gewindt man und verlewrt vill.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055401"
            note="Bl. 106v"
          />
        </p>
        <p>
          Dor umb geburt woll eim yglichen obersten hauptman, alle sachen im
          feld und in legern, der feind hauffen, bestellen, schicklicheitt und
          handelung selbst fursichtiglichen zu besehen, erfaren und zu erlernen,
          uff niemand bas dan im selbst dor in zu getrawen und zu glauben, noch
          dem die ding und handelung alle uff im gestelt und gladen sein. Dor
          umb eym hauptman am meinsten dor an gelegen ist, sunder seiner ere
          halben.
        </p>
        <p>
          Nun hastu deiner frag aller gantzen beschydt, so vill ich dessen
          wissens hab.
        </p>
        <p>
          Und noch dem ich dir hivor angezeygt hab, wie du die hauffen ordnen
          und schicken solt, aber so du mehr dan eyn hauffen zu ordnen host, so
          magstu nemen eyn redlichen, dem du vertrawst und meinst, das er, wes
          du im befilhst oder ordenung zu machen, kunde, dem selbigen befell
          geben, das er der andern hauffen eins theyls, so vill du im furgipst,
          bestell, orden und schick, domit es dir dester schleuniger und
          behender zugeh. Dan vill hauffen zu ordnen ist ein grosse muhe und
          gett langsam zu, des wurd yderman verdrisslich der unzewigen
          verlengerung etc.
        </p>
        <p>
          Nun will ich dir ferrer bericht geben, wan du eyn grossen oder eyn
          kleinen hauffen host zu ordnen, wie vill du glider noch der zall oder
          vile der leutt vor dem banner und noch dem banner in yglichem glid
          ordnen solt.
        </p>
        <p>
          Item so tausent pferd, on die schuczen, in eyn hauffen zu ordnen
          werent, so mach zum minsten, das siben in der spitzen geordent sindt
          und siben glider vor dem banner. Ist aber des hauffe mehr, so magstu
          den hauffen theylen oder in die spitz mehr machen und hinder dem
          banner dor noch auch drey oder vier glider, noch dem der hauff
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055402"
            note="Bl. 107r"
          />{' '}
          als vor stott gross ist. Und der hinderen glider yclichs mus zweyer
          gewopenter[?] mer haben gleich noch einander, wie es von der spitz her
          angefangen ist. Alwegen das nechst glit hinder dem banner zweyer mehr
          dan bey dem banner, dor noch aber das nechst glit zweyer mer dan das
          nest vor im. Also mach es von anfang bis zum hindersten glid hin aus.
          Und noch der glide die menge, auch also die forme, so gewint der zeuck
          ein rechte geschickt und gestalt. Und ob die hindern glider, so hinter
          dem banner seint, nit alle mit edeln bestelt werden, das der edeln
          gebrechen, so nim redlich knecht, die stark beritth seindt und gut
          harnasch haben. Dan wo es hinter dem banner nit auch versorgt ist, so
          hott es ein gross felle und ist nit gut. Und so du die selbigen glider
          auch geordent host, so los dan die andern ubrigen reysigen, die hinten
          oder an den hindersten glider seindt, auch neben einander in glider
          weiß orden, an yglichem glid zweyer mehr, wie vor do von stett, wie du
          dan sigst, ein recht gestalt gewintt, das ist nitzlich und stott woll
          und verwirret sich under[?]einander nit, und so es zu der sach kumpt,
          so irren sie auch einander nitt, und gewinnt der hauff ein feine und
          ein schicklich gestalt von der spitz an bis hinder ie breitter und
          gewint nit ein langen zagell, das scheint dan gar unformlich, so ein
          langer zagell und ungeordent do hinden im hauffen ist.
        </p>
        <p>
          Item hastu aber zwey hundert pferd zu orden, so mach funff in die
          spitz und vier glider mit dem banner.
        </p>
        <p>
          Hastu aber hundert zu orden, so mach drey in die spitz und auch vier
          glider, so ist es recht. Doch mach es gleych hinden und hinden, wie es
          vorstott im grossen hauffen, so stott es woll und ist gutt etc.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055403"
            note="Bl. 107v"
          />
        </p>
        <p>
          Item wo gros fursten oder den die sach an gatt und des kriegs hauptman
          ist bey dir im feld weren, die los gantz keins wegs in sein hauffen
          orden, sunder gib den selbigen zu gut leutt, dornoch du vill im feld
          host und dor zu an der ordenung geratten kanst, in der ordenung,
          dornoch gib im auch vill oder wenig zu, und das der selb furst oder
          her, do so vill angelegen ist, ein eygen gesindt und hauffen bey im
          hab. Der selb furst oder hauptman sall hinten oder nahe neben dem
          grossen hauffen halten, mit solchem vortheill, das er mit den seynen,
          die er bey im hott, in alle hauffen gesehen moge, wan und wie man
          treff und wie man sich im schlagen halt, und ob mehr hauffen dan eyner
          uff seynem theyll geordent were, das er der selbigen aller acht hab,
          und ob sich der hauffen eyner oder mehr zu bald oder zu langsam oder
          nit an das recht ende intreffen wolt, do er sehe, wie oder wo das gut
          oder nott wer, das er dan zu den selbigen schicken dethe, oder ob es
          im nott bedeucht, selber zu in kem und sie heissen dete und bericht
          geb, wem, wo und wie sie treffen sollen[?]. Doch so soll alwegen bey
          yglichem hauffe und hauptman geredt und beschyden werden, wo der her
          oder oberst hauptman zu im schickt den oder den, die er bey im hott,
          und im den oder die, die er zu in schicken wolt, anzeygen und benennen
          soll, und mit dem oder den selbigen die heiß oder beschyd dethen, das
          sie dem selbigen noch kem und deten.
        </p>
        <p>
          Domit ist verkomen, das nit der hauptleut oder der hauffe eyner sich
          entschuldigen wolt, ob er missehandelt, er hett sich nit besser
          verstanden, oder es wer eyner komen und hett im solchs zu thun
          geheissen, er west aber nit, wer der selbig wer, und hett ine da fur
          gehapptt, er wer von dem obersten herren oder hauptman geschickt
          worden und solchs zu thun geheissen etc.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055404"
            note="Bl. 108r"
          />
        </p>
        <p>
          Der her oder oberster hauptman sol auch das uffsehen haben in die
          hauffen und in das schlagen, und wo er uff seinem theill im hauffen
          und schlagens mangel oder nott oder hilff bedorffen weren sehe, wo er
          dan solchs wenden kunt, dass er sich do zu schick und dethe, und wo in
          deucht gut oder nott sein, so mocht er selbst mit seynem gesindt, die
          allwegen gerugt sein, in das schlagen rucken an dem ende, do es in
          nott und gut deucht, und dem seynen hilff thun. Und wan im dan deucht,
          das es wider fug hett, so mocht er wider geschicklich und sittlich aus
          dem hauffen mit den seynen ziehen. Er mocht auch ire eins theyls im
          hauffen lossen, ab ine gutt deucht, dan er soll alwegen auch etlich
          bey im verorden mit einer anzall, die uff den selben warten, ob er den
          selbigen etwas heis thun, mit den die uff den selbigen geordent weren,
          in das schlagen zu rucken oder ander ding zu thun, das solchs dan
          durch den selben also geendt wurd.
        </p>
        <p>
          Und so der her oder hauptman wider aus dem schlagen also gezogen werd,
          so soll er aber uffsehen haben uff die seynen und thun wie vorstett.
        </p>
        <p>
          Und insonder so ist auch nott ein uffsehen zu haben, ob sich aus dem
          hauffe die zu seynem hauffen geordenten yemand thon oder sich
          hinttetzen[?] oder scheuhen oder abweychen und nit ins schlagen kemen
          oder yemand flihen wolten, dar aus dan gross unfug kumpt, das dan der
          selbig her oder hauptman, der das uffsehen hatt, als dan fur die
          selbigen schickt oder selbst zu ine oder fur sie ruckt und sie wider
          umb in die feindt bringen dett.
        </p>
        <p>
          Solchs alles stott dem obersten, er sey her oder felt hauptman, zu
          thun, und ist gut und nutz. Dan im hauffen und schlagen hott yderman
          uff sich selbert so vill
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055405"
            note="Bl. 108v"
          />{' '}
          facht und mit ime zu schaffen, das keyner des hauffen oder andere
          nott, oder das besser ersehen, erkennen oder wenden mag. Dorumb hon
          ichs nit vergut, das sich ein hauptman in dem hauffen ordent.
        </p>
        <p>
          Aber furwor es ist eynem hauptman, domit der her selbert solchs thut
          und handelt, ein schwer burdt[?] uff sich zu laden. Aber gut leut die
          muss er zu forderst bey im haben, so er sich solchs underwinden[?]
          thutt.
        </p>
        <p>
          Es ist auch nucz und gutt, das der selbig her oder hauptman noch ein
          banner bey im hab, das dem banner gleich sey, das in dem hauffen ist,
          und das umb den spiess gewickelt und nit fliegen sey. So es do hin
          kum[?], als offt geschehen ist, das eyner, der banner hott, schaden
          nympt, oder das banner im von den feinden aus den henden gerissen
          wurt, oder das pferd under im erstochen wurd oder velt, dovon das
          banner nider gett, so ist von stunde die flucht an der handt, das dan
          von stundan, so der her oder hauptman solchs also sehe, das er dan das
          selb sein banner liess fliegen und domit zu seinem hauffen ruckt und
          die flucht von den freunden verkem.
        </p>
        <p>
          Und wiewoll solchs alles, wie obstott, yez niemand braucht oder zu
          thun pflicht, so ist es doch gutt und nucz, und hon es alles zum
          theyll gesehen und ein theyll von den erfarnen horen, also achten etc.
        </p>
        <p>
          Nun will ich dir ein anzeygung geben, das du ein kleinen zeuk in eim
          veld, so du von den feinden gejagt wurst oder du die feind jagst, also
          in der jag und flucht gar bald ein ordenung host gemacht, so du kein
          ordenung host und gern ein haben wolt, in der meynung, das du do mit
          wolst guts schaffen, so thu im also.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055406"
            note="Bl. 109r"
          />
        </p>
        <p>
          Ruff deiner gesellen eynem, dem du die schucze wilt befellen, das er
          us ruck und die schuczen mit ime nemen, und ruff den schuczen zu, das
          sie uff den warten, und seind der schuczen vill, so magstu ine zwen
          hauptmener zu geben, und ob[?] sie nit edel[?] sein, ein theyls oder
          gar, so sie anderst sunst geschickt sein, so leytt nichts dor an. Und
          du magst zu dem schuczen hauptman, dem du zum ersten host geruffen,
          also sagen: ruck aus und heyss den N. zu dir rucken, und ire beyd
          nement die schuczen zu euch und theylen die, das yglicher ein zall
          hab. Und jagstu, so magstu zu der schuczen hauptman, beyd oder zu
          einem, ruffen und sagen: hencken euch an die feindt. Desgleychen, jagt
          man dich, so magstu zu im sagen: bleybennt do hinden eins theyls oder
          gar, und schick alwegen zu den schuczen drey oder vier, die woll
          gerittenn seindt mit glenn[?], die sein nucz bey in, wo sie anderst
          geschickt und wissenhafft seyen. Sunst loss die schuczen nymmer im
          hauffen, dan sie konden dor in nichts schaffen, sie irren sich selbst
          und ander.
        </p>
        <p>
          Dornoch so ruff eyn, dem befill das fenlein. Hostu kein fenlein, so
          steck ein hut oder sein[?] binden oder hentschuch an ein spiess, das
          ist dor umb, das man sich bey dem fenlein oder zu dem zeychen halt und
          bey sich hauffe und bey einander bleyben.
        </p>
        <p>
          Und sag also zu dem, du das fenlein befollen host: forder und
          benenn[?] zu dir edel oder knecht, die du wilt bey dir haben, uff
          yglich seytte drey oder vier, dornoch du leut vill host.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055407"
            note="Bl. 109v"
          />
        </p>
        <p>
          Dornoch ruff aber eyn und heiss in fur das fenlein rucken, und zu ime
          ruffen uff ygliche seytten N., das thu bis zu der spicz. Also schickt
          sich yglicher selber one[?] dein muhe und gar bald. Als dan magstu zu
          den hindersten ruffen, so hinter dem fenlein sein, das sie sich in
          glider weyss hinder das fenlein thun und ordnen, wie du vor mit dem
          grossen hauffen anzeygung hast. Und wo du ein kleinen zeuk hest, als
          funffzig, sechczig pferd oder minder, so sag inen, wo sie mit den
          feinden treffen, so bald yglicher durch die feind kem, von stundan
          sich uff die lincken seytten oder handt in die feindt wider wende und
          als ein gut geselle in sie schlug und handelt etc.
        </p>
        <p>
          Dan domit, so sich einer uff die lincke seytten, so bald er fur den
          feint kumpt, wider in die feindt wendt, so hott er im doch den ruck
          angewonnen, wiewoll er dem feinde uff der rechten seytten ist. Das ist
          mit kleinem volck das best wenden. Aber mit grossen hauffen so ist es
          nit das best, sunder uff die rechte hant, dan ein grosser hauff muss
          sich samethafft wenden. Dis wurd von wenig leutten also gehandelt, dan
          du kanst dich nit so bald uff die rechten hand zum feinde gekeren, als
          du zu der lincken hand dust[?].
        </p>
        <p>
          Die ordenung magstu mit eynem kleinen zeuk an eynem hintraben, das du
          nit dor zu darffst stillhalten, machen gar bald. Und wurt dir fur ein
          schicklichkeit geacht, als ob du der ding gar wol seist zu thun
          bericht. Und ich hon da fur, das es von nimants meher also thun sehen
          werdest.
        </p>
        <p>
          Item so man mit den hauffen treffen will, so sollen die schuczen neben
          iren hauffen uff der rechten seytten woll eins steinwurffs weytt oder
          weytter und ein wenig fur iren hauffen
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055408"
            note="Bl. 110r"
          />{' '}
          hinaus gegen den feinden halten. Und so bald die hauffe mit ein ander
          wollen treffen und schir einander an ruren, so sollen die schuczen
          hinder der feind banner insetzen[?] und treffen, domit sie die hinder
          der feind banner seindt von irem banner tringen, domit irem geschick
          dester minder hilff mag beschehen, und die deynen, so durch brechen,
          von denen, die irem banner noch rucken solten, von irem hauffen
          getrungen wurden und deins theyls von ine kein beschedigung geschehe.
          Aber so bald die schuczen uberzwerch durch brochen hetten, so sollen
          sie sich von stund wider in die veind wenden und sich nit underwinden
          oder verharren, bis sie wider uff bringen mochten, dan das wurd zu
          langsam, und wurd ee sie wider uffbracht geschehen zu yglichem theyll
          sig oder flucht. Und gut wer das sich die schuczen uff die lincke
          seytten in die feindt und zu der feind banner einwenten und da uff der
          seytten inbrechen, ob sie die glider bey dem banner mochten
          entschicken und das banner fellen. Aber dis wurt von niemandt also
          gehandelt, den ich iezund weyss etc.
        </p>
        <p>
          Nun will ich dir eins rotten: wo du reyst mit eim zeuk, er sey klein
          oder gross, so los dich nit beduncken, das man dich so ubel forcht,
          oder das das land so fridlich sey, das dir niemandt nichts thun dorff,
          sunder hab alwege fursichtigkeit und dein sach sorg und mach dein
          ordenung, als ob du der feind warten[?] werest, dan niemand weyss
          zukunfftige ding, wan ime widerwertigkeit nahe sey. Dorumb veracht
          nichts, dan aus verachtung kumpt schand und schaden, und der ist am
          sichersten, der sein ding in acht hott und sich wol bewart, und bleypt
          am lengsten ungeschandt
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055409"
            note="Bl. 110v"
          />{' '}
          oder unangefochten. So man weyss, das man ine nit one ordenung fint,
          es stossen offt freundt uff ein, und ob sie sterker oder schwecher
          seindt, so sprechen sie doch: wir wolten den geschlagen haben, ee er
          zu seiner wer kem. Das ist dan ein schmeliche rede, und wurd do mit
          verkomen, so er geordent ist.
        </p>
        <p>
          Und ob nit not ist, in der ordenung zu reytten oder die ordenung zu
          halten, so ist aber doch gut, so du die ordenung gemacht host, das
          yglicher, der geordent ist, nahe bey dem hauffen und bey der han[d]
          pleybt, und so es nott geschicht, das man ymandes[?] gewar wurd, und
          man rufft: in die ordenung!, das dan ein yglicher das schnell thut, in
          die[?] weyss, wo hin er soll und was im befollen ist. Domit bricht
          einer kein andern, der gern under in dett, domit nit thun[?], so er
          weyss, das er ine one ordenung nit trifft[?].
        </p>
        <p>
          Nun will ich dich ferrer berichten: wo vill leut seind, die geordent
          werden sollen, so ist dem hauptman, der die ordenung machen soll, und
          ob er mer dan eyner wer, so ist es doch nit zu thun dan mit solchem
          vorratt, dan die hauptleut kunden nit yderman kenden und noch seim
          wert, wie sich gebure, schicken. Dorumb so soll man vor in der herberg
          zu ratt werden und beschliessen und eygentlichen uff zeychen, wie die
          ordenung sein soll und was man yglichen befellen soll und wo hin
          yglicher geordent werden soll, alle mit namen eygentlichen uff
          schreiben. Und so man in das velt kumpt, so hott der hauptman, der das
          velt bestellen soll, die verzeychenus und [...] kann dor aus nemen und
          orden, wie es beschlossen ist, also gett es aber bald zu etc.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055410"
            note="Bl. 111r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Friedrich von Seldeneck, nachdem du deinem Bruder geschrieben und
          begehrt hast, von mir als deinem Vater Bericht zu erhalten, es sei dir
          nötig zu wissen, wie man ein Feld bestellt, und zum Ersten, wenn man
          eine Beute gewönne, wem das beste Pferd, Schwert und Harnisch, mit
          welchen Worten auch das Fähnlein, auch wem das Feld am angemessensten
          zu unterstellen (?) sei, und was den Gesellen zuerst und danach zu
          sagen sei, allen zusammen oder einzeln, und auf wen sie zu achten
          haben, und woran sich auch ein jeder halten soll, und mit welchen
          Worten das alles am passendsten getan werden soll, darüber wolltest du
          am liebsten von mir Bericht haben. Diesen Zettel hat mich dein Bruder
          lesen lassen. Den habe ich auch vernommen und hätte eine Freude daran,
          dass ich dich und deine Geschwister, jedes besonders, lehren und
          unterrichten könnte, was euch zu tun wohl anstünde und wovon ihr viel
          Ehre und Nutzen empfinget, und dass ihr solche Gnade von Gott und die
          Anweisung, was euch wohl anstünde, von mir hättet und sonst von
          niemandem, der euch solches getan hätte und von euch dafür gerühmt
          sein wollte, euch das gelehrt zu haben, und auch von euch Dank dafür
          haben (?). Dazu wäre ich euch verbunden und schuldig, es zu tun, und
          will dir darauf auf diese deine Frage, soviel ich davon weiß, Antwort
          und Bescheid geben. Und zum Ersten will ich dich, wie du schreibst,
          unterrichten, wie man ein Feld bestellen soll, wie es denn nach der
          Art dieser Lande der Brauch ist. Wie es aber bei dir in den
          Niederlanden ist, schlechter oder besser, hast du dort selbst zu
          sehen, und welches für das Beste zu halten ist, und dich danach zu
          richten.
        </p>
        <p>
          Zum Ersten: Wenn der Zeug ganz ins Feld kommt und es dir dann gebührt,
          das Feld zu bestellen, so ist die erste Rede: Liebe Herren, Freunde
          und Gesellen usw., rückt herzu, lasst die Knaben alle ausrücken und an
          einen Ort rücken. Und wenn du gern wolltest, dass auch die Knechte
          gesondert ausrückten, so hast du auch das zu verlangen. Und sind
          ehrbare Leute dort im Haufen, die zum Dienst geschickt sind, so muss
          man mit höflichen Reden anfangen, was sonst gegenüber Landleuten und
          Hofgesinde nicht so sehr nottäte. Und ist zu erwarten, dass man gegen
          die Feinde etwas unternehmen wird, so muss man dasselbe höflich melden
          und die beiden eben erwähnten Stücke so:
        </p>
        <p>
          Liebe Herren, Freunde und Gesellen usw. Es wird uns gebühren, durch
          einen Ort oder ein Land zu ziehen oder eine Weile zu halten, wo zu
          erwarten ist, dass die Feinde uns besehen und wir mit ihnen zu tun
          bekommen.
        </p>
        <p>
          Oder wenn nichts davon wäre, oder wenn durch ein Land oder einen Ort
          zu ziehen ist, der gefährlich ist, und du doch um der Vorsicht willen
          gern Ordnung machen und bestellen wolltest, so kannst du den Grund
          sagen: Liebe Herren und Freunde, da wir willens sind, an einen Ort
          oder ein Ende zu reiten, so wäre es gut, dass wir unsere Ordnung haben
          und sie halten. Denn auch andere Leute reiten dort durch; wenn jemand
          auf uns stieße, dass man uns nicht ohne Ordnung und unvorbereitet
          fände, wodurch wir in Schimpf oder Gespött kämen. Um dem zuvorzukommen
          und vorzubeugen, will ich Ordnung machen.
        </p>
        <p>
          Darum, liebe Herren und Freunde, bitte ich euch von meines gnädigen
          Herrn wegen, wem etwas anvertraut wird, das gütlich zu tun und
          anzunehmen. Das wird mein gnädiger Herr einem jeden nach seinem Stand
          vergelten, lohnen und gnädig anerkennen, und ich für mich selbst werde
          es willig vergelten.
        </p>
        <p>
          Und wenn du eine solche Rede getan hast, so kannst du mit dem
          Weiterreden eine kleine Weile innehalten, ob jemand auf diese deine
          Rede antworten wollte, in dem Sinn oder dergleichen: Wir sind hier und
          wollen tun, was gut ist usw.
        </p>
        <p>
          Und wenn du meinst, dass unter dem Haufen welche wären, von denen
          einer mit dem anderen etwas Arges auszutragen haben könnte, so sprich:
          Liebe Herren, Freunde und Gesellen usw. Weil wir erwarten, gegen die
          Feinde zu handeln, bitte ich die, von denen einer mit dem anderen im
          Argen etwas zu tun hätte, es im Guten stehen zu lassen und keinen
          Widerwillen gegeneinander vorzunehmen, bis jeder (?) wieder in
          Sicherheit ist, damit wir einander nicht beschwerten und unsere Feinde
          damit erfreuten und auch unser Vorhaben dadurch zerrüttet werden
          könnte. Wer das aber nicht tun wollte, was ich nicht glaube, der wolle
          es doch jetzt zu erkennen geben, damit man sich danach richten und
          handeln könnte. Ob darauf von denen, die Unwillen gegeneinander
          hätten, Antwort gegeben wird oder nicht, du hast dich danach zu
          richten und zu handeln. Danach greife zur Bestellung, um deine Ordnung
          zu machen.
        </p>
        <p>
          Und alsdann: Wem du das Banner geben und anvertrauen willst, wer dich
          dazu tauglich dünkt, zu dem rede so oder dergleichen: Gnädiger oder
          lieber N., ich vertraue euch das Banner an und bitte euch, ihr wollt
          ausrücken, so will ich neben euch und vor euch ordnen, wie es sich
          gebührt.
        </p>
        <p>
          Und wenn sich derselbe oder ein anderer, dem dergleichen anvertraut
          wird, mit höflichen Worten weigern würde, das anzunehmen, etwa so: Du
          findest viele redliche und gute Leute hier, die dessen würdiger und
          geschickter sind als ich, einem solchen wollest du das anvertrauen
          usw.
        </p>
        <p>
          Darauf begegne mit solchen oder dergleichen höflichen Reden: Lieber
          N., wollt euch nicht weigern, solches zu tun, denn das Banner ist bei
          euch ohne Zweifel wohl versehen usw.
        </p>
        <p>
          Und willst du ihm das Banner gleich geben, so kannst du es tun. Willst
          du es aber behalten, bis das Feld bestellt ist, so geht das auch wohl
          an. Wo aber ein großer Zeug ist, da ziemt es sich, demselben das
          Banner sogleich zu geben; man kann es auch fliegen lassen oder um den
          Spieß gewickelt lassen, wie es nach der Zeit einem jeden gut dünkt
          usw.
        </p>
        <p>
          Und wenn derjenige, der das Banner hat, so hoch oder der Ehre so wert
          ist, dass du ihm das Banner selbst in die Hand geben willst, so tu es
          mit solchen höflichen Worten: Nehmt dieses Banner. Gott wolle euch und
          uns allen dabei viel Glück, Ehre und Sieg geben usw.
        </p>
        <p>
          Ein solches Banner kannst du dem, dem es anvertraut ist oder wird,
          selbst geben oder einen der Deinen oder einen anderen heißen, das zu
          tun, je nachdem die Person der Ehre wert ist oder du es ihr gönnst.
        </p>
        <p>
          Danach rufe einen nach dem anderen, jeden mit seinem Namen: N., rück
          zum Banner, am nächsten auf der rechten Seite. N., rück ihm nach auf
          die rechte Seite. N., rück ihm nach auf die rechte Seite.
        </p>
        <p>
          Und danach: N., rück dem Banner am nächsten auf die linke Seite.
          Wieder N., rück ihm nach auf die linke Seite des Banners. Das tu, bis
          du die Zahl auf jeder Seite des Banners in demselben Glied erfüllt
          hast usw.
        </p>
        <p>
          Danach heiße einen vor das Banner rücken und neben ihm zu beiden
          Seiten (?) auch auf jede Seite seine Zahl, wie du es eben oben
          erfahren hast. Das tu fort und fort bis in den Spitz.
        </p>
        <p>
          Und ist ein Fürst im Feld, der keinen Befehl hat oder haben will, den
          ordne als Nächsten hinter das Banner, und neben ihm sollen zwei mehr
          im Glied sein als beim Banner, und hinter ihm auch ein Glied oder
          zwei, je nachdem du viele oder wenige Leute hast.
        </p>
        <p>
          Danach: Ist ein Rennfähnlein oder ein Brennfähnlein oder sind noch
          andere Häuflein da, so ordne ihnen den größten Haufen zuerst, jedem
          nach seiner Zahl, oder schaffe, dass sie so geordnet werden, wie oben
          steht usw.
        </p>
        <p>
          Danach rufe den oder die, denen du die Schützen anvertrauen willst,
          und wenn dieselben alle mit ihren Knechten Spieße haben, das schadet
          nicht, sondern es ist gut. Und sag ihnen so: Lieber N., ich vertraue
          euch die Hauptmannschaft der Schützen an, und ihr wollt die Schützen
          in zwei oder drei Teile oder Haufen teilen und jedem Teil einen
          Hauptmann geben, damit, wenn ich eines Teils davon bedürfte und zu
          euch nach ihnen schicken würde, ihr mir dieselbe Zahl desto rascher
          schicken könntet usw.
        </p>
        <p>
          Danach gib auch den Knaben einen eigenen Hauptmann, zwei, drei oder
          mehr, mit dem Befehl: Wenn es zur Sache und zu einem Treffen und
          Schlagen kommen würde, dass sie sich dann ganz hinten an den Haufen
          begeben und darauf achthaben, ob von den Freunden irgendeiner im
          Treffen vom Pferd gestochen oder sonst seines Pferdes beraubt würde,
          dass sie demselben auf das Pferd eines Knaben bei ihm geholfen hätten,
          damit derselbe wieder zur Wehr und in der Schlacht den Freunden zu
          Hilfe kommen könnte; und den Knaben auch befehlen, auf die Hauptleute
          zu achten und nicht von ihnen wegzukommen usw.
        </p>
        <p>
          Und unter solchen Hauptleuten der Knaben soll wenigstens ein Edler
          sein und etliche Knechte, die die Sache vorher öfter gesehen haben. Ob
          sie wegen der Rüstung oder wegen ihres Alters nicht sehr hoch geachtet
          sind, schadet an dieser Stelle nicht; dieselben sind doch dafür gut.
          Denn es geschieht gar oft, dass durch die Knaben eine Flucht gemacht
          wird, wo nicht geübte Hauptleute bei ihnen sind usw.
        </p>
        <p>
          Wenn du das Feld so ganz bestellt und jedermann nach deinem Gefallen
          oder wie vorher angezeigt ist eingeteilt hast, so heiße dann jedermann
          wieder zu dir rücken, und zwar so: Liebe Herren usw., rückt allesamt
          her, und jedermann habe auf sein Pferd acht, damit keiner dem anderen
          Schaden tue usw.
        </p>
        <p>
          Und rede alsdann laut wiederum so: Liebe Herren und Freunde und N.
          usw., wir sind willens, gegen die Feinde etwas zu handeln oder
          vorzunehmen, oder wir werden durch das Land der Feinde oder aber an
          den Flecken der Feinde oder derer, die uns nichts Gutes gönnen,
          vorbeiziehen, oder wir werden eine Weile an einem Ende halten oder
          verweilen. Darum ist zu erwarten, dass die Feinde uns besehen und
          vielleicht mit uns handeln oder vielleicht unternehmen werden, uns
          Abbruch zu tun oder mit uns zu schlagen. Je nachdem dich dann dünkt,
          dass die Dinge vor Augen sind, so hast du die Worte dementsprechend zu
          setzen und zu reden usw.
        </p>
        <p>
          Darum, liebe Herren und Freunde usw., bitte ich euch alle und jeden,
          still und gehorsam zu sein, und jeder soll auf den Hauptmann, dem er
          zugewiesen ist, achten und ein Auge darauf haben, was sie euch zu tun
          heißen, und keiner soll für sich selbst gesondert etwas vornehmen,
          handeln oder tun. Wenn aber einer darüber hinaus für sich selbst ohne
          Befehl seines oder des obersten Hauptmanns etwas vornähme, und auch
          wenn es ihm wohl geriete, so soll er doch übel und unrecht getan haben
          usw.
        </p>
        <p>
          Danach: Ist der Haufen groß oder sind der Leute viele und von manchen
          Enden, so ist wohl zu bedenken, dass nicht jeder den anderen kennt; so
          ist es nötig, sich zu kennzeichnen und eine Losung zu machen. Darum
          ist so zu reden und zu tun:
        </p>
        <p>
          Liebe Herren und Freunde usw. Da wir ziemlich viele und von mehr als
          einem Ende zusammengekommen sind und einander nicht so bald haben
          erkennen können, könnten wir, wenn es mit unseren Feinden zu einer
          Schlacht und einem Gedränge käme, selbst einander verletzen und
          dadurch zu großem Schaden kommen. Darum ist es nötig, dass wir ein
          besonderes Zeichen, ein Geschrei und auch eine heimliche Losung haben.
          Darum nehme jeder und breche Eichenlaub und stecke es auf sein Pferd
          und auch an sich selbst, und „Burgund“ usw. soll unser Geschrei,
          „Unsere Liebe Frau“ unsere Losung und „der Degen“ (?) oder „das
          Schwert“ unsere heimliche Losung sein. Und wenn einer im Schlagen an
          einen anderen käme und das Zeichen nicht sähe oder ihn dünkte, der
          wäre ein Feind und hätte das Zeichen angenommen, so soll er ihn nach
          der Losung fragen; die soll ihm der Gefragte sagen, und jener soll
          wiederum fragen, was die heimliche Losung sei; die soll er ihm auch
          nicht vorenthalten, damit nicht ein Freund den anderen verletzt, was
          uns dann zum Abbruch und den Feinden zugute käme.
        </p>
        <p>
          Danach rede von der Beute, worüber du in deinem Begehren und Schreiben
          auch angezeigt hast, von mir Bescheid wissen zu wollen, und zwar so:
        </p>
        <p>
          Liebe Herren und Freunde und Gesellen usw. Wenn wir dann mit den
          Feinden zu tun bekommen usw. und durch sie brechen, so sollt ihr euch
          sogleich, wenn ihr durch die Feinde gebrochen seid, wieder zur rechten
          Hand in die Feinde wenden, und jeder soll tun wie ein guter Geselle;
          und wenn uns dann der Allmächtige die Gnade täte, dass wir gegen die
          Feinde den Sieg errängen und das Feld behielten und reisige Habe
          gewönnen, so soll Unserer Lieben Frau das beste Pferd gehören und dem
          lieben Ritter St. Georg der beste Harnisch, den Hauptleuten ihr altes
          Recht und danach eine gleiche Beute.
        </p>
        <p>
          Bei dieser jetzt getanen letzten Rede, wenn du sprichst: „eine gleiche
          Beute“, wirfst du den Arm hoch und ein jeder den seinen, als ob er an
          diesen Dingen Wohlgefallen habe, und mit fröhlichem Mut.
        </p>
        <p>
          Danach rufe die, die vorn und hinten traben sollen, und neben dem Zeug
          auf der Seite zwei, drei oder vier, die heißen Örterer und ziehen
          neben dem Zeug und haben auch acht auf die Vor- und Nachtraber, ob sie
          den Feind oder sonst etwas, was nötig ist, gewahr werden, um es dem
          Hauptmann zu sagen. Das musst du allem voran bestellen und jedem
          Bescheid geben:
        </p>
        <p>
          Danach, hast du ein Rennfähnlein, so heiße sie vor dem Zeug hinrücken.
        </p>
        <p>
          Danach sollen die Schützen zur rechten Hand des Haufens ziehen,
          zuzeiten auch vor oder hinter dem Haufen, je nachdem das Feld und auch
          die Sache sind, dass man ihrer vor dem Zeug oder dahinten bedarf.
        </p>
        <p>
          Wenn du dann die Ordnung so ganz bestellt und die Haufen hast reiten
          heißen und dann die Ordnung oder den Zeug in der Ordnung eine Weile so
          geordnet reiten lassen willst, so lass die Knaben vor dem Zeug
          nebeneinander reiten, so viele es sich gebührt. Ordne ihren Hauptmann,
          lass sie so ordnen und vor dem Zeug hinziehen, und danach heiße den
          Zeug in St. Georgs Namen auch anziehen; das ist höflich geredet.
        </p>
        <p>
          Diese Bestellung habe ich dir aufs Kürzeste angezeigt, wie es nach der
          Art dieser Lande der Brauch ist.
        </p>
        <p>
          Nun stellst du in deinem Schreiben eine Frage, wem Pferd, Harnisch und
          Schwert zugeteilt werden und wie man eine gemeine Beute zu geben
          bestellen soll und was zu jeder Rede gehöre.
        </p>
        <p>
          Nun hast du vorhin bei der Bestellung und Ordnung meinen Bescheid, wie
          man es nach der Art dieser Lande zu tun pflegt. Aber nach manchem
          Brauch gibt man dem lieben Ritter St. Georg das Schwert und verspricht
          es ihm, und nicht den Harnisch. Wo man aber nicht viele Schwerter oder
          Pferde gewinnt und doch obsiegt, so gibt man gewöhnlich dennoch
          Unserer Lieben Frau und dem lieben Ritter St. Georg jedem eine Beute,
          wenn es denn zum Beuteteilen kommt usw.
        </p>
        <p>
          Nun will ich dir weiter Bericht geben, warum nach der Art dieser Lande
          den Hauptleuten ihr altes Recht, wenn man ein Feld bestellt und eine
          Beute bestimmt, den Hauptleuten ihr altes Recht ausbedungen und
          genannt wird, warum das geschehe und was man damit meine usw.
        </p>
        <p>
          Wenn man bei der Beute den Hauptmann nennt, so ist damit der gemeint,
          dessen der Ritt und die Sache ist und der den Zeug für dieses Mal
          verpflegt hat. Demselben gehören alle Gefangenen, die man bei diesem
          Mal erobert, dazu Kühe, Kälber, Ochsen, Schafe und Schweine. Doch von
          jeder Herde Kühe oder Schweine ein ganzer, unverschnittener Ochse und
          ein unverschnittener Eber, das gehört den Schützen. Und wenn mehr
          ganzes, unverschnittenes Vieh in einer Herde wäre, so gehört doch
          nicht mehr als eines aus jeder Herde Kühe oder Schweine den Schützen.
          Desgleichen die Widder oder die ganzen Böcke unter den Schafen, die
          auch unverschnitten sind. Doch hat dasselbe auch ein Maß, worüber ich
          jetzt nicht unterrichtet bin. Aber so ist es beschaffen: Die Schäfer
          wissen, wie viele Schafe einen Widder oder Bock brauchen, und mehr
          gehört aus der Herde nicht den Schützen. Das habe ich bei einem
          Streit, der zwischen Edlen und Unedlen gegen die Schützen war, als
          Recht sprechen hören von denen, die in der Reiterei und dergleichen
          Sachen für die Verständigsten geachtet wurden, die zu derselben Zeit
          im ganzen Reich gewesen sind, und ich halte auch dafür, dass heute
          keiner lebt, der in dergleichen Sachen je ein solches Urteil gehört
          hätte (?). Wenn es bei dir zu dergleichen Sachen käme, könntest du
          dich danach richten. Sonst aber gehören alle Pferde, Harnische und
          aller Hausrat zur gemeinen Beute.
        </p>
        <p>
          Ferner ist es nach der Art dieser Lande Gewohnheit der Reisigen: Wo
          man ein Feld bestellt und eine Beute verspricht, oder auch wenn man
          keine Beute verspricht, und Kühe oder Ochsen nimmt, so gehört das
          beste Stück, Kuh oder Ochse, dem, der das Banner oder das Fähnlein
          hat, sofern man überhaupt Kühe oder Ochsen im Feld nimmt und das
          Banner dabei auch im Feld gewesen ist.
        </p>
        <p>
          Eine Kuh gibt man auch dem, der den Weg zum Raub gewiesen und geführt
          hat und Kundschafter gewesen ist.
        </p>
        <p>
          Eine Kuh gibt man zuzeiten und nicht immer, sondern wenn man es gönnt,
          dem, der als Vorderster eher als die anderen zu der Herde Kühe kommt
          und dem Hirten seinen Stab zum Wahrzeichen nimmt und die Herde Kühe
          schlägt und anfängt zu treiben; das nennt man eine Rennkuh. Und der
          Name kommt daher: Wenn man, der Hirt, die Herde Kühe vor den Feinden
          zum Dorf hin in die Flucht bringt, und wer den Kühen und der Herde als
          Erster vorrennt, damit sie nicht in das Dorf kommen, und sie umwendet,
          dem gibt man eine Kuh; das nennt man eine Rennkuh usw.
        </p>
        <p>
          Aber in den welschen Ländern und da unten im Land, halte ich dafür,
          wenn man keine Verpflegung gibt, habe es mit den Gefangenen und mit
          dem Raub, wie oben steht, eine andere Weise oder Gewohnheit; das hast
          du wohl zu erlernen usw.
        </p>
        <p>
          Nun habe ich dir vorhin dargelegt, wie du die Knaben vor der Ordnung
          und dem Zeug reiten lassen sollst; das geschieht deshalb, weil es gut
          aussieht und höflich ist.
        </p>
        <p>
          Aber ich habe gesehen und auch davon reden hören und halte es für gut,
          dass jeder in der Ordnung, der in ein Glied geordnet ist, seinen
          Knaben dicht vor sich reiten haben soll, aus dem Grund: Wenn man die
          Feinde gewahr wird, so kann jeder von seinem Knaben seinen
          Hauptharnisch und Spieß ohne Beschwerung und behände, auch ohne großes
          Geschrei nehmen und den Knaben danach von sich aus dem Zeug rücken
          heißen, was dann ganz ruhig (?) zugeht.
        </p>
        <p>
          Denn wo die Knaben beieinander vor dem Zeug reiten, wie oben steht,
          und jeder in der Ordnung, wenn es dann not sein will, von seinem
          Knaben seinen Hauptharnisch und Spieß benötigt, so schreit dann jeder,
          der Edle und der Knecht, nach seinem Knaben. Nun sind etliche Knaben
          klein, etliche groß, und jeder will der Erste bei seinem Herrn sein,
          und dann verwirren sich die Knaben untereinander und können nicht
          auseinanderkommen. Dazu haben etliche Knaben unbändige Pferde unter
          sich. Alsdann entsteht ein großes Geschrei und eine Unordnung im
          ganzen Zeug, und dennoch kommt jedem sein Hauptharnisch und Spieß von
          seinem Knaben nur langsam usw.
        </p>
        <p>
          Ich habe auch gesehen, dass man jeden, der in die Glieder verordnet
          war, einen seiner Knechte hinter sich ziehen ließ, um den Spieß seines
          Herrn zu führen und, wenn es zum Schlagen käme, auf seinen Herrn zu
          warten. Das habe ich loben und auch nicht loben hören.
        </p>
        <p>
          Du begehrst auch zu wissen, wem man das Banner oder Fähnlein
          anvertrauen soll.
        </p>
        <p>
          Das Banner oder Fähnlein gebührt einem ehrbaren Mann, dem man die Ehre
          gönnt, es ihm anzuvertrauen; das ist für denselben auch eine große
          Ehre.
        </p>
        <p>
          Jeder, der geordnet wird, und besonders in jedes Glied, und auch
          besonders der Mittlere in einem jeden, die haben Ehre davon.
        </p>
        <p>
          Die im Spitz sollen immer die Kühnsten sein und mit Pferd und Harnisch
          am besten gerüstet, denn an denselben liegt viel, und es ist für sie
          auch am gefährlichsten und auch am ehrenvollsten.
        </p>
        <p>
          Jeder Hauptmann, sei es beim Banner, beim Fähnlein, bei den Schützen
          oder anderswo, hat Ehre von seiner Hauptmannschaft und seinem Befehl,
          denn man achtet ihn so, dass er so geschickt und redlich sei, dass er
          solche seine Hauptmannschaft und seinen Befehl auszurichten wisse und
          könne.
        </p>
        <p>
          Darum befiehlt man jedem, auf seinen Hauptmann zu achten, der ihm
          zugegeben ist, und ihn im Auge zu behalten und ihm gehorsam zu sein.
        </p>
        <p>
          Wenn du die Feinde gewahr wirst, so sorge mit redlichen Leuten dafür,
          oder tu es selbst, dass die Feinde besehen werden, damit man ihre
          Macht, auch ihr Geschick und ihre Ordnung, auch ihre Geschicklichkeit
          herausfinden und erfahren kann, wie viele Haufen sie gemacht haben und
          wie stark jeder Haufen ist und wie sie damit ziehen, damit man sich
          auf deiner Seite danach richten kann.
        </p>
        <p>
          Zu derselben Besichtigung, bei der ein Feind den anderen besichtigt,
          gehört viel Geschicklichkeit und Sorgfalt, denn bei solcher
          Besichtigung gewinnt und verliert man viel.
        </p>
        <p>
          Darum gebührt es wohl jedem obersten Hauptmann, alle Sachen im Feld
          und in den Lagern, die Haufen, das Bestellen, die Geschicklichkeit und
          die Handlungen der Feinde selbst vorsichtig zu besehen, zu erfahren
          und zu erlernen und darin niemandem besser zu vertrauen und zu glauben
          als sich selbst, da die Dinge und Handlungen alle auf ihn gestellt und
          ihm aufgeladen sind. Darum ist einem Hauptmann am meisten daran
          gelegen, besonders seiner Ehre halber.
        </p>
        <p>
          Nun hast du auf alle deine Fragen ganzen Bescheid, soviel ich davon
          weiß.
        </p>
        <p>
          Und nachdem ich dir hiervor angezeigt habe, wie du die Haufen ordnen
          und schicken sollst: Wenn du aber mehr als einen Haufen zu ordnen
          hast, so kannst du einen Redlichen nehmen, dem du vertraust und von
          dem du meinst, dass er kann, was du ihm befiehlst oder an Ordnung zu
          machen gibst, und demselben Befehl geben, dass er einen Teil der
          anderen Haufen, so viele du ihm vorgibst, bestelle, ordne und schicke,
          damit es dir desto schneller und behänder vonstattengeht. Denn viele
          Haufen zu ordnen ist eine große Mühe und geht langsam vonstatten;
          darüber wird jedermann verdrießlich wegen der unzeitigen Verzögerung
          usw.
        </p>
        <p>
          Nun will ich dir weiter Bericht geben, wenn du einen großen oder einen
          kleinen Haufen zu ordnen hast, wie viele Glieder vor dem Banner und
          hinter dem Banner und wie viele in jedem Glied du nach der Zahl oder
          Menge der Leute ordnen sollst.
        </p>
        <p>
          Wenn tausend Pferde, ohne die Schützen, in einen Haufen zu ordnen
          wären, so mache wenigstens, dass sieben im Spitz geordnet sind und
          sieben Glieder vor dem Banner. Ist es aber ein größerer Haufen, so
          kannst du den Haufen teilen oder mehr in den Spitz machen und hinter
          dem Banner danach auch drei oder vier Glieder, je nachdem der Haufen,
          wie oben steht, groß ist. Und jedes der hinteren Glieder muss zwei
          Gewappnete mehr haben, gleich nacheinander, wie es vom Spitz her
          angefangen ist. Immer das nächste Glied hinter dem Banner zwei mehr
          als beim Banner, danach wieder das nächste Glied zwei mehr als das
          nächste vor ihm. So mache es vom Anfang bis zum hintersten Glied
          hinaus. Und wie die Menge der Glieder, so auch die Form; so gewinnt
          der Zeug ein rechtes Geschick und eine rechte Gestalt. Und wenn die
          hinteren Glieder, die hinter dem Banner sind, nicht alle mit Edlen
          besetzt werden, weil es an Edlen gebricht, so nimm redliche Knechte,
          die stark beritten sind und guten Harnisch haben. Denn wo es hinter
          dem Banner nicht auch versorgt ist, so hat es einen großen Mangel (?)
          und ist nicht gut. Und wenn du dieselben Glieder auch geordnet hast,
          so lass dann die anderen übrigen Reisigen, die hinten oder an den
          hintersten Gliedern sind, auch nebeneinander gliederweise ordnen, an
          jedem Glied zwei mehr, wie oben davon steht, [wie du dann siehst,
          gewinnt es eine rechte Gestalt]; das ist nützlich und sieht gut aus
          und verwirrt sich untereinander nicht, und wenn es zur Sache kommt, so
          behindern sie einander auch nicht, und der Haufen gewinnt eine feine
          und schickliche Gestalt, vom Spitz an bis hinten je breiter, und
          bekommt keinen langen Schwanz; das sieht dann gar unförmig aus, wenn
          ein langer Schwanz und ungeordnet dort hinten im Haufen ist.
        </p>
        <p>
          Hast du aber zweihundert Pferde zu ordnen, so mache fünf in den Spitz
          und vier Glieder mit dem Banner.
        </p>
        <p>
          Hast du aber hundert zu ordnen, so mache drei in den Spitz und auch
          vier Glieder, so ist es recht. Doch mache es hinten und hinten (?)
          ebenso, wie es oben beim großen Haufen steht, so sieht es gut aus und
          ist gut usw.
        </p>
        <p>
          Wo große Fürsten oder der, den die Sache angeht und der des Krieges
          Hauptmann ist, bei dir im Feld wären, die lass keineswegs in den
          Haufen ordnen, sondern gib denselben gute Leute zu, je nachdem du
          viele im Feld hast und dazu in der Ordnung entbehren kannst; danach
          gib ihm auch viele oder wenige zu, damit derselbe Fürst oder Herr, an
          dem so viel gelegen ist, ein eigenes Gesinde und einen eigenen Haufen
          bei sich habe. Derselbe Fürst oder Hauptmann soll hinter oder nahe
          neben dem großen Haufen halten, mit solchem Vorteil, dass er mit den
          Seinen, die er bei sich hat, in alle Haufen sehen kann, wann und wie
          man trifft und wie man sich im Schlagen hält, und wenn mehr Haufen als
          einer auf seiner Seite geordnet wären, dass er auf sie alle achthabe;
          und wenn einer oder mehrere der Haufen zu früh oder zu langsam oder
          nicht an der rechten Stelle treffen wollten, wo er sähe, wie oder wo
          das gut oder nötig wäre, dass er dann zu denselben schickte oder, wenn
          es ihn nötig dünkte, selbst zu ihnen käme und sie hieße und ihnen
          Bericht gäbe, wen, wo und wie sie treffen sollen. Doch soll immer bei
          jedem Haufen und Hauptmann verabredet und bestimmt werden, wenn der
          Herr oder oberste Hauptmann diesen oder jenen von denen, die er bei
          sich hat, zu ihm schickt, und er soll ihm den oder die, die er zu
          ihnen schicken wollte, anzeigen und benennen; und wenn derselbe oder
          dieselben sie etwas hießen oder ihnen Bescheid gäben, dass sie dem
          nachkämen und es täten.
        </p>
        <p>
          Damit ist dem zuvorgekommen, dass sich nicht einer der Hauptleute oder
          der Haufen, wenn er falsch gehandelt hat, entschuldigen wollte, er
          hätte es nicht besser verstanden, oder es wäre einer gekommen und
          hätte ihn solches tun heißen, er wüsste aber nicht, wer derselbe wäre,
          und hätte ihn dafür gehalten, er wäre vom obersten Herrn oder
          Hauptmann geschickt worden und hätte geheißen, solches zu tun usw.
        </p>
        <p>
          Der Herr oder oberste Hauptmann soll auch Aufsicht über die Haufen und
          das Schlagen haben, und wo er auf seiner Seite im Haufen und im
          Schlagen Mangel oder Not sähe oder dass sie Hilfe bedürften, wo er das
          dann wenden könnte, dass er sich dazu anschicke und es tue; und wo es
          ihn gut oder nötig dünkte, so könnte er selbst mit seinem Gesinde, die
          immer ausgeruht (?) sind, an der Stelle in das Schlagen rücken, wo es
          ihn nötig und gut dünkte, und den Seinen Hilfe tun. Und wenn ihn dann
          dünkte, dass es wieder in Ordnung wäre, so könnte er wieder geordnet
          und ruhig mit den Seinen aus dem Haufen ziehen. Er könnte auch einen
          Teil von ihnen im Haufen lassen, wenn es ihn gut dünkte, denn er soll
          immer auch etliche mit einer Anzahl bei sich verordnen, die auf
          denselben achten, damit, wenn er demselben etwas zu tun hieße, mit
          denen, die auf denselben geordnet wären, in das Schlagen zu rücken
          oder andere Dinge zu tun, solches dann durch denselben so ausgeführt
          würde.
        </p>
        <p>
          Und wenn der Herr oder Hauptmann so wieder aus dem Schlagen gezogen
          ist, so soll er wiederum Aufsicht über die Seinen haben und tun, wie
          oben steht.
        </p>
        <p>
          Und insbesondere ist es auch nötig, Aufsicht darüber zu haben, ob sich
          aus dem Haufen jemand von denen, die zu seinem Haufen geordnet sind,
          davonmachen oder sich hinten halten (?) oder scheuen oder abweichen
          und nicht ins Schlagen kommen oder jemand fliehen wollte, woraus dann
          großer Schaden kommt, sodass dann derselbe Herr oder Hauptmann, der
          die Aufsicht hat, alsdann vor dieselben schickt oder selbst zu ihnen
          oder vor sie rückt und sie wieder in die Feinde bringt.
        </p>
        <p>
          All das steht dem Obersten zu tun zu, er sei Herr oder Feldhauptmann,
          und es ist gut und nützlich. Denn im Haufen und im Schlagen hat
          jedermann auf sich selbst so viel achtzuhaben (?) und mit sich zu
          schaffen, dass keiner die Not des Haufens oder der anderen oder das
          Bessere ersehen, erkennen oder wenden kann. Darum halte ich es nicht
          für gut, dass sich ein Hauptmann in den Haufen ordnet.
        </p>
        <p>
          Aber fürwahr, für einen Hauptmann, wenn der Herr selbst solches tut
          und handelt, ist es eine schwere Bürde, das auf sich zu laden. Aber
          gute Leute muss er vor allem bei sich haben, wenn er sich solches
          unterfängt.
        </p>
        <p>
          Es ist auch nützlich und gut, dass derselbe Herr oder Hauptmann noch
          ein Banner bei sich habe, das dem Banner gleich ist, das im Haufen
          ist, und das um den Spieß gewickelt ist und nicht fliegt. Wenn es
          dahin käme, wie es oft geschehen ist, dass einer, der das Banner hat,
          Schaden nimmt oder ihm das Banner von den Feinden aus den Händen
          gerissen wird oder das Pferd unter ihm erstochen wird oder fällt,
          wodurch das Banner niedergeht, so ist sogleich die Flucht nahe; dass
          dann sogleich, wenn der Herr oder Hauptmann solches so sähe, er dann
          dasselbe, sein Banner, fliegen ließe und damit zu seinem Haufen rückte
          und der Flucht der Freunde zuvorkäme.
        </p>
        <p>
          Und obwohl all das, wie oben steht, jetzt niemand gebraucht oder zu
          tun pflegt, so ist es doch gut und nützlich, und ich habe es alles zum
          Teil gesehen und zum Teil von den Erfahrenen so achten hören usw.
        </p>
        <p>
          Nun will ich dir eine Anweisung geben, wie du mit einem kleinen Zeug
          im Feld, wenn du von den Feinden gejagt wirst oder du die Feinde
          jagst, so in der Jagd und Flucht gar bald eine Ordnung gemacht hast,
          wenn du keine Ordnung hast und gern eine haben wolltest, in der
          Meinung, dass du damit Gutes schaffen willst; so mache es so.
        </p>
        <p>
          Rufe einen deiner Gesellen, dem du die Schützen anvertrauen willst,
          dass er ausrücke und die Schützen mit sich nehme, und rufe den
          Schützen zu, dass sie auf ihn achten; und sind der Schützen viele, so
          kannst du ihnen zwei Hauptleute geben, und wenn sie nicht edel sind,
          zum Teil oder ganz, so liegt nichts daran, sofern sie sonst geschickt
          sind. Und du kannst zu dem Hauptmann der Schützen, den du zuerst
          gerufen hast, so sagen: Rück aus und heiß den N. zu dir rücken, und
          ihr beide nehmt die Schützen zu euch und teilt sie, dass jeder eine
          Zahl habe. Und jagst du, so kannst du den Hauptleuten der Schützen,
          beiden oder einem, zurufen und sagen: Hängt euch an die Feinde.
          Desgleichen, jagt man dich, so kannst du zu ihm sagen: Bleibt
          dahinten, zum Teil oder ganz; und schicke immer drei oder vier zu den
          Schützen, die gut beritten sind, mit Glefen (?); die sind bei ihnen
          nützlich, sofern sie sonst geschickt und kundig sind. Sonst lass die
          Schützen nie im Haufen, denn sie können darin nichts schaffen, sie
          behindern sich selbst und andere.
        </p>
        <p>
          Danach rufe einen, dem vertraue das Fähnlein an. Hast du kein
          Fähnlein, so stecke einen Hut oder seine Binde oder einen Handschuh an
          einen Spieß; das ist darum, damit man sich bei dem Fähnlein oder zu
          dem Zeichen hält und sich sammelt und beieinanderbleibt.
        </p>
        <p>
          Und sag so zu dem, dem du das Fähnlein anvertraut hast: Fordere und
          benenne Edle oder Knechte zu dir, die du bei dir haben willst, auf
          jede Seite drei oder vier, je nachdem du viele Leute hast.
        </p>
        <p>
          Danach rufe wieder einen und heiße ihn vor das Fähnlein rücken und zu
          ihm auf jede Seite N. rufen; das tu bis zum Spitz. So schickt sich
          jeder selbst ohne deine Mühe und gar bald. Alsdann kannst du den
          Hintersten, die hinter dem Fähnlein sind, zurufen, dass sie sich
          gliederweise hinter das Fähnlein begeben und ordnen, wie es dir vorhin
          beim großen Haufen angezeigt ist. Und wo du einen kleinen Zeug
          hättest, etwa fünfzig, sechzig Pferde oder weniger, so sag ihnen, wenn
          sie mit den Feinden treffen, dass sich jeder, sobald er durch die
          Feinde käme, sogleich auf die linke Seite oder Hand wieder in die
          Feinde wende und wie ein guter Geselle in sie schlüge und handelte
          usw.
        </p>
        <p>
          Denn wenn sich einer, sobald er am Feind vorbei ist, auf die linke
          Seite wieder in die Feinde wendet, so hat er ihm damit doch den Rücken
          abgewonnen, obwohl er auf der rechten Seite des Feindes ist. Das ist
          mit kleinem Volk das beste Wenden. Aber mit großen Haufen ist es nicht
          das Beste, sondern auf die rechte Hand, denn ein großer Haufen muss
          sich insgesamt wenden. Dies wird von wenigen Leuten so gehandhabt,
          denn du kannst dich nicht so bald auf die rechte Hand zum Feind
          kehren, wie du es zur linken Hand tust.
        </p>
        <p>
          Die Ordnung kannst du mit einem kleinen Zeug im Dahintraben, sodass du
          dazu nicht stillhalten musst, gar bald machen. Und es wird dir als
          Geschicklichkeit angerechnet, als ob du in diesen Dingen gar wohl
          unterrichtet wärst. Und ich halte dafür, dass du es von niemandem mehr
          so tun sehen wirst.
        </p>
        <p>
          Wenn man mit den Haufen treffen will, so sollen die Schützen neben
          ihrem Haufen auf der rechten Seite wohl einen Steinwurf weit oder
          weiter und ein wenig vor ihrem Haufen hinaus gegen die Feinde halten.
          Und sobald die Haufen miteinander treffen wollen und einander schier
          anrühren, so sollen die Schützen hinter dem Banner der Feinde
          einsetzen (?) und treffen, damit sie die, die hinter dem Banner der
          Feinde sind, von ihrem Banner drängen, damit ihrem Geschick desto
          weniger Hilfe geschehen kann, und dass die, die ihrem Banner
          nachrücken sollten, von den Deinen, die durchbrechen, von ihrem Haufen
          gedrängt würden (?) und deinem Teil von ihnen kein Schaden geschähe.
          Sobald aber die Schützen quer durchgebrochen wären, so sollen sie sich
          sogleich wieder in die Feinde wenden und sich nicht unterfangen oder
          verharren, bis sie sich wieder sammeln könnten, denn das würde zu
          langsam, und ehe sie wieder gesammelt wären, wäre auf jeder Seite Sieg
          oder Flucht geschehen. Und gut wäre es, dass sich die Schützen auf der
          linken Seite in die Feinde und zum Banner der Feinde hineinwendeten
          und dort auf der Seite einbrächen, ob sie die Glieder beim Banner in
          Unordnung bringen und das Banner fällen könnten. Aber dies wird von
          niemandem, den ich jetzt kenne, so gehandhabt usw.
        </p>
        <p>
          Nun will ich dir eines raten: Wo du mit einem Zeug reist, er sei klein
          oder groß, so lass dich nicht dünken, dass man dich so sehr fürchte
          oder dass das Land so friedlich sei, dass dir niemand etwas anzutun
          wage, sondern habe immer Vorsicht und Sorge um deine Sache und mache
          deine Ordnung, als ob du die Feinde erwartetest, denn niemand weiß die
          zukünftigen Dinge, wann ihm Widerwärtigkeit nahe sei. Darum verachte
          nichts, denn aus Verachtung kommen Schande und Schaden, und der ist am
          sichersten, der seine Dinge in Acht hat und sich wohl bewahrt, und er
          bleibt am längsten ungeschändet oder unangefochten, wenn man weiß,
          dass man ihn nicht ohne Ordnung findet. Es stoßen oft Freunde auf
          einen, und ob sie stärker oder schwächer sind, so sagen sie doch: Wir
          hätten den geschlagen, ehe er zu seiner Wehr gekommen wäre. Das ist
          dann eine schmähliche Rede, und dem wird damit zuvorgekommen, wenn er
          geordnet ist.
        </p>
        <p>
          Und wenn es auch nicht nötig ist, in der Ordnung zu reiten oder die
          Ordnung zu halten, so ist es doch gut, wenn du die Ordnung gemacht
          hast, dass jeder, der geordnet ist, nahe beim Haufen und bei der Hand
          bleibt, und wenn es nottut, weil man jemanden gewahr wird, und man
          ruft: „In die Ordnung!“, dass dann ein jeder das schnell tut, da er
          weiß (?), wohin er soll und was ihm befohlen ist. Damit bringt einer
          jeden anderen, der ihm gern etwas antäte, davon ab, es zu tun (?), da
          dieser weiß, dass er ihn nicht ohne Ordnung antrifft.
        </p>
        <p>
          Nun will ich dich weiter unterrichten: Wo viele Leute sind, die
          geordnet werden sollen, so ist es für den Hauptmann, der die Ordnung
          machen soll, und wenn es auch mehr als einer wäre, doch nicht zu tun
          außer mit solchem Vorbedacht, denn die Hauptleute können nicht
          jedermann kennen und nach seinem Wert schicken, wie es sich gebührt.
          Darum soll man vorher in der Herberge zu Rat werden und beschließen
          und genau aufzeichnen, wie die Ordnung sein soll und was man jedem
          anvertrauen soll und wohin jeder geordnet werden soll, alle mit Namen
          genau aufschreiben. Und wenn man ins Feld kommt, so hat der Hauptmann,
          der das Feld bestellen soll, das Verzeichnis und [...] kann daraus
          nehmen und ordnen, wie es beschlossen ist; so geht es dann bald
          vonstatten usw.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>
          Brief an den Sohn Friedrich: die Ordnung großer Heere (Bl. 111v–115v)
        </h5>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          Nun will ich dich aber eins berichten mancherley veltbestellung und
          schicklichkeit, so in meiner zeytt zu Behem, zu Polann und Preussen
          und zu letst in Osterreich gebraucht ist worden. Aber in diser land
          art ist es nie gebraucht worden, auch in funffczig jaren in den
          landen, so ich dir oben genant habe, nit gebraucht oder geupt ist
          worden, und hab auch do fur, das yez wenig oder gar keiner leb, der
          bey solchem ordenung gewest sey und die gesehen hab. Ich bin auch nit
          do bey gewest und habe auch nit gesehen, aber von den alten bey mein
          zeytten gar vill do von horen reden. Dorumb will ich dir yglichs
          nennen, wie sein nam ist, und ursach sagen, worumb es also heyst, ob
          es ymer dor zu kem, das du solch bestellung also mochst thun oder
          lassen oder dor aus zu nemen, was dich gut dunckt. Aber ich han von
          den alten gehort, das gar vill schlagen durch dise ordenung und
          geschickt sein gewonnen worden, und dunckt mich auch alles und yglichs
          gutt sein, als du vernemen wurst. Und ob man die stuck nit alle
          brauch, so ist yglichs fur sich selbst gut. Aber es mussen alle mal
          vill leut sein, do mit man es handel und bestell, und zu eins
          versprochen grossen streytt, wer[?] es ausserwelt[?]. Und ob du solchs
          nimmermehr brauchst, so ist es dir doch dor zu gutt, wo man von
          solchen dingen redt, so weystu auch von disem gebrauch und handelung
          etwas zu reden, das nit vill leutt wissen oder do von gehort haben. So
          went man, du seyst weyser und geupter, dan du bist.
        </p>
        <p>
          Item zum ersten so ist, wo vill leut und gross hauffe seindt, das best
          zum ernst und zum schlagen, das man vill hauffen und vill treffens
          gegen den feind mach, doch mit solcher ordenung, do es
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055411"
            note="Bl. 111v"
          />{' '}
          den feinden am wursten thu und ire geschick und ordenung am basten und
          am ersten zu rutt und zertrenn.
        </p>
        <p>
          Und du solt alweg bedencken, wie du dein grosten hauffen am basten
          kanst beschirmen und behutten, und deins wider theyls grosten hauffen
          mochst vill unruch[?] und irrung machen, ehe dan sie deinem hauffen
          rurten oder mit in treffen. Dan an deim grosten hauffen do leydt[?]
          dein sig. Und wo der selbig dein hauff uff recht pleypt, so hostu
          uberwunden. Dorumb soltu[?] den selbigen dein hauffe am aller basten
          bedencken und mit gutten leutten zuorden, versehen und schicken.
        </p>
        <p>
          Nun kanstu dein hauffen, so er woll geschickt ist mit leutten, nit bas
          beschirmen oder behutten, dan das du gedenckst[?] und schaffst, das
          deins wider theyls grosser hauff, der mit deinem grossen hauffen
          treffen soll, vill irrung hab und vill treffens gegen ine gehe, ehe
          dan er deinen hauffen ru[re] oder mit dem treff, dor durch sie
          entschickt werden, die selben irrung und treffen gegen deynen feinden.
          Mach und schick also etc.
        </p>
        <p>
          So du dein ordenung und hauffen alle noch deinem besten bedencken
          geordent und geschickt host, so mach dan in sunder dise hirnoch
          verzeychente hauffe und schick also.
        </p>
        <p>
          Zum ersten so ordenn forderlich so vill schuczen von redlichen keken
          leutt, so vill als du meinst, in deiner feindt spiczen geordent sey.
          Die selben schuczen ordenn neben dein spicz zu der lincken seytten.
          Und so bald sie sehen, das der feind hauff gegen deinem hauffen zu
          treffen anzeucht[?] und die spies alle gesenckt haben, das dan die
          yczgeordente schuczen von stund gegen deiner feindt spiczen und uff
          der feindt rechten seytten neben under ire spis einsprengten und uff
          sie
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055412"
            note="Bl. 112r"
          />{' '}
          abschiessen, und ob sie mochten den feinden die spis aus den
          feusten[?] reyssen oder die spis abschlagen, domit sie werlos[?] zu
          machen, und als dan gleych in ire spicz einsprengten und trengten und
          understunden sich durch sie zu schlagen. Do mit wurd der feind spicz
          getrant[?] und werlos[?] etc.
        </p>
        <p>
          Dise schuczen heyssen die verloren schuczen, und ir nam ist billich
          also, dan sie bestan die grosten[?] obentewer. Sie treffen fornen
          gegen den feinden mit irer spicz, so tringen die freundt mit irem
          treffen ine uff den rucken, dorumb die vorn und hinden[?] nit[?]
          kleine fare stan mussen zwischen den zweien hauffen etc.
        </p>
        <p>
          Aber ein ordenung und hauffen, der mach also: nym gut redlich gesellen
          zweinczig, dreissig, viertzig, minder oder mehr, der noch du vill oder
          wenig leut host, die alle spis haben. Die ordenn in glider, in yglichs
          glid forderlich so vill, als du meinst in deiner feindt spiczen
          geordent sey, bey deinen schuczen zu der lincken[?] seytten oder neben
          deiner spicz zu der rechten handt, oder hinder dem banner neben an den
          hauffen. Doch was du neben dein hauffe besonder ordenst, das
          schmuck[?] so nahe doran und an ein zyll[?], das dein feindt nit
          mercken mogen, das etwas des endes gegen ine geordent sey. Und befille
          den yczgedachten, so bald die verloren schuczen getroffen haben, als
          vor stott, das dan dise von stundan der feindt spiczen zu sprengen und
          neben den feinden uff der lincken[?] seytten in die spicz treffen und
          den vorgenanten verlornen schuczen, iren gesellen, noch in der feind
          spicz eintringen, iren gesellen
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055413"
            note="Bl. 112v"
          />{' '}
          vorgenant zu trost und hilff. Disse geordente die heyssen die under
          den schilt gerennt, dan ir treffen ist dem feind uff der lincke
          seytte, do der schilt hangt und kein were, gegen ine woll
          beschirmen[?] kann, aber vill guts deim[?] theyll und args[?] deynem
          widertheyll do vonn mag beschehen.
        </p>
        <p>
          Und gar vill besser wer es, das die verlorn schuczen vorgenant alle
          hette hantbuchssen und domit kunten und mit gutter vernufft uff der
          veint spiczen abschissen. Kanstu mercken, was die treffen[?], man oder
          ros, das es nider ging, und ungezweyfelt deins widertheyls spiz wurd
          domitt getrennt. Aber gar heimlich muß man solch bestellung halten,
          das die feindt oder nimand dessen weyß wurd.
        </p>
        <p>
          Nun hostu noch ein hauffen zu ordenn, under dein feindt mit irer spiz
          zu treffen, ehe dan dein feindt dein hauffen ruren, das du also
        </p>
        <p>
          Item ordenn dreyssig, vierzig, funffzig oder hundert, alles dornoch du
          vill leut host, und die mussen auch gut gesellen sein, alle mit
          spiessen, an die rechte seytte deins hauffs. Des gleichen, ob du wilt
          und achst, das es nott thu, so magstu uff die lincke seytte deins
          hauffs auch so vill, minder oder mehr ordenn zu dem furnemen, wie du
          hernoch mercken wurst.
        </p>
        <p>
          Zum erst, das die, die uff deins hauffen rechte seytte geordent host,
          von stund dennen, die undern schilt geront haben als vorstott, gleich
          noch inen[?] mit deins widertheyls spiczen treffen und furters den
          andern in der veint hauffen, wie vorgenant ist, noch volgen. So ist
          ungezweyfelt dein feind worden mit irem geschickt von deynen
          manigfeltigen treffen ganz weych und zerrutt und
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055414"
            note="Bl. 113r"
          />{' '}
          furo dein hauff gar leychtiglich hott durch sie zu tringen. Aber dein
          hauff sol von stundan denen, so ich iez genant hon, noch volgen und
          mit den feind treffen.
        </p>
        <p>
          Und die andern, so du uff die lincke seytte deins hauffs geordent
          host, das dan die selben mit des widertheyls schuczen treffen; do mit
          tringen die selben der feind schuczen von deynem hauff, das dein hauff
          dester minder von in beleydigt werd und dest ganzer bleypt etc.
        </p>
        <p>
          Du must auch yglichem hauptman und ordenung bescheytt geben und sunder
          sagen, was er thon und ausrichten soll.
        </p>
        <p>
          Disse beyd geordente uff ygliche seytt, die nent man flugel oder flug,
          dan sie sein uff beder seytten des hauffen, und zu irer geordenter
          zeytt so rucken sie oder fligen von irem hauff nebent dannen und
          schaffen, dor zu sie geordent sein; dorumb wurd in der nam gegeben,
          die flugel oder die flug.
        </p>
        <p>
          Und ob du besorgst, das dein widertheyll auch verlorn schuczen oder
          die under den schilt rennten oder mit den flugen gegen dir zu uben
          geschickt und auch geordent do mit wer, so ordenn so vill mehr hauffen
          der benampten dreyer geordenter[?] als vorstott, wo deins widertheyls
          der gleichen geordenten gegen deynen hauffen wolten furnemen, gleich
          wie du thon solt, als ich dir vor gesezt hon, das du dan gleich gegen
          den selben ire zall auch geschickt hest, die selben zu verhindern ires
          furnemens wider dein hauff; do mit hestu deins widertheyls furnemen
          abgestelt und ging
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055415"
            note="Bl. 113v"
          />{' '}
          nichts dester minder dein ordenung fursich etc.
        </p>
        <p>
          Aber du must gar eygentlichen und vernufftiglichen mit deynen der
          gleichen benanten hauffen geordenten reden und bericht geben und
          rumen[?] ires handels und ordenung, zu welchem eren und rum das in das
          reychen wurd; das gipt ein herz und gemudt etc.
        </p>
        <p>
          Und ich hon[?] ganz do fur, das disse ordenung alle und yglichs gut
          sey und zu sigk dine, dan wo vill geordenter hauffen seind, da mussen
          sich auch vill leut weren, dan do gros hauffen und schlagen seind, do
          wurd gewonnen und verloren, und in den selben hauffen bleiben alwegen
          vill leut, der keiner kein wer thu, auch kein streich nymmer empfecht;
          dorumb so mussen die das schlagen gewynnen alwegen die, die do vorn
          und am ortt seindt und auch am treffen, die mussen es volbringen.
        </p>
        <p>
          Aus dem allen hastu zu lesen und zu nemen und us dem du bey dir noch
          sehen wurdst, was gut ist und dint zu disen dingen[?]. Du magst auch
          solchs aus diser meyner bericht, was du hinfuro sihest, dest eh dor
          uff acht haben und verston, wo mit in solchen handeln mein bericht gut
          zu thon, zu mindern oder zu meren ist, zu achten host etc.
        </p>
        <p>
          Ich hab do fur, das du donyden im landt bey dir die geschicklichheytt
          und hoffeliche rede, wie man das velt bestell, und auch wie man dem
          volck ere[?] und trostlich wort geb, wol vernemen und zu thon lernen
          werdest.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055416"
            note="Bl. 114r"
          />
        </p>
        <p>
          Dan so man ein velt bestelt hott oder das man vor den feind helt und
          mit in treffen will, do gehort zu yglichen dapffer und trostliche wort
          zu thon von ein hauptman und auch eins yglichen rott hauptman sein
          sach hoch rumen und eren, alles und ytlichs noch gestalt.
        </p>
        <p>
          Und so man meint mit den feind zu schaffen gewinnen und zu schlagen,
          so sol ein hauptman gegen dem seym hauffen solch wort oder der
          gleichen trostlich ruffen:
        </p>
        <p>
          Lieben herren und freundt etc. Ich getraw dem almechtigen got und bin
          ganz ungezweyfelt, der almechtig werd uns gnad und sik wider unser
          feindt geben, dan ich sehe so manchen hochgebornen edeln fursten,
          graven, herren, ritter und knecht mit solchen erlichen redlichen
          dapffern und kecken gemudt, das ich on sorg sehe, yglicher werd sein
          leip gegen den feind nit sparn, sonder erlichen fechten, da durch der
          sik unser[?] werd. Das helff uns der almechtig got, und lost uns unser
          feind erlichen an rennen und mit freyem gemudt in sie sprengen und
          durch sie tringen und sie teyg[?] und feyg[?] machen etc.
        </p>
        <p>
          Nun will ich dich noch eins underrichten, das sunder zu grossem und
          kleinem hauff wider die feindt zu schicken schicklich, nuzlich und gut
          ist, und ist nit gut, das vill leut das wissen haben. Ich habs auch
          nimandt eroffent dan inczund Hansen, deinem bruder, der dirs
          geschriben hott, als du siechst etc.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055417"
            note="Bl. 114v"
          />
        </p>
        <p>
          Und ist, das du weyst, das ein ytlicher hauff zu rosse und zu fusse do
          hinten ganz unversorgt und unversehen ist, und sie aller unredlichste
          alwegen do hinten im hauffen sein.
        </p>
        <p>
          Dorumb so du im felde bey ein handel oder des handels ein hauptman
          bist und magst ein hauff, wie wenig der weren, doch des gut leut
          dorinne weren geordent, so das treffen fornen mit dem hauffen gescheh
          und die schuczen auch getroffen hette und die hauffen in einander
          gemengt, das dan der hauff, den du dor zu geordent host, hinten in der
          feind hauffen ein hette troffen, das ist den feind erschrecklich und
          macht sie do mit ganz entschickt und verirrt, dan man fint sie do
          hinten one were und brengt sie do mit bald in die flucht. So du den
          selligen dein hauffen nit konst verstecken, so hest den selbigen
          hinten an dein grossen hauffen geschickt, bis die treffen geschehen,
          das er sich dan hinten von stund in der feind hauffen mit grossem
          geschrey, wie du dan das noch deins fursten oder lands geschrey zu
          thun host zu ruffen bescheyden, ein treff als vorstott.
        </p>
        <p>
          Item und so du eins solchen, wie itz[?] vorgeschriben ist, auch
          forchst, hinten an dein hauffen besche, so mach noch ein ordenung
          hinten an dein hauffen mit spiczen und glider, ob ein ordenung in dein
          hauffen hinten ein treffen wolt, das disse iez dein geschickte und
          geordente acht dor uff hett, und so sie den selligen hinten in sie zu
          treffen gewar wurd, das sie sich dan mit irer spiz und ordenung gegen
          ime wenden und treffen. Do mit ist dem widertheyll sein furnemen gegen
          dir in den weg auch gebrochen.
        </p>
        <p>
          Item zu disem vorgeschriben hauffen und geschick allen mussen vill
          leut sein, aber[?] es wer auch mit wenig yglichen hauffen zu machen,
          auch zu thun, aber der schwerlich, die dor zu geordent weren.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055418"
            note="Bl. 115r"
          />
        </p>
        <p>
          Item dor uff bitt, das ein ytlicher bett funff pater noster und funff
          ave maria und ein glauben dem almechtigen zu lob und eren in sein
          helge marter, do mit er uns von unserm grossen veint erlost hott, das
          wir solcher seiner grossen gnad auch nit vergessen, und do mit bitt,
          das er uns gegen disem unsern veind woll erlichen sik verleyhen etc.
          Bett und opffer[?].
        </p>
        <p>
          Ich hab auch vill in meyner jugent von den alten, die krieg gesehen
          hetten und der geupt waren, do von horen reden, das es gut were, das
          man mit gutten leutten hinten an den zeug und hauffen oder fenlein mit
          spiczen und glider noch ein ordenung gemacht hette, ob die feind durch
          der freundt hauffen brechen, das sie aller erst wider in ein geschick
          und ordenung komen musten, die dan mit ein newen treffen bekomert
          wurd.
        </p>
        <p>
          Dor zu so mocht nimandt vor dem hindersten geschickt aus der deiner
          freundt grossen hauffen zu flucht komen, sunder dise ordenung wurde
          die selben wenden, und sie hetten da fur, es wer gut etc.
        </p>
        <p>
          Und ich bin do bey gewesen, das solch geschickt gemacht ist worden,
          aber des mals kein schlagen geschehen.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055419"
            note="Bl. 115v"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Nun will ich dich wiederum über etwas unterrichten, über mancherlei
          Feldbestellung und Geschicklichkeit, die zu meiner Zeit in Böhmen, in
          Polen und Preußen und zuletzt in Österreich gebraucht worden ist. Aber
          nach der Art dieser Lande ist es nie gebraucht worden, und auch seit
          fünfzig Jahren ist es in den Landen, die ich dir oben genannt habe,
          nicht gebraucht oder geübt worden, und ich halte auch dafür, dass
          jetzt wenige oder gar keiner lebt, der bei einer solchen Ordnung
          gewesen ist und sie gesehen hat. Ich bin auch nicht dabei gewesen und
          habe es auch nicht gesehen, aber von den Alten zu meinen Zeiten gar
          viel davon reden hören. Darum will ich dir jedes nennen, wie sein Name
          ist, und den Grund sagen, warum es so heißt, falls es je dazu käme,
          dass du eine solche Bestellung so machen oder lassen oder daraus
          nehmen könntest, was dich gut dünkt. Aber ich habe von den Alten
          gehört, dass gar viele Schlachten durch diese Ordnung und dieses
          Geschick gewonnen worden sind, und es dünkt mich auch alles und jedes
          gut zu sein, wie du vernehmen wirst. Und wenn man auch nicht alle
          Stücke braucht, so ist doch jedes für sich selbst gut. Aber es müssen
          allemal viele Leute sein, damit man es handhaben und bestellen kann,
          und zu einem verabredeten großen Streit wäre es auserlesen (?). Und
          wenn du solches nimmermehr brauchst, so ist es dir doch dazu gut: Wo
          man von solchen Dingen redet, so weißt du auch von diesem Gebrauch und
          dieser Handlung etwas zu reden, was nicht viele Leute wissen oder
          wovon sie nicht gehört haben. So meint man, du seist weiser und
          geübter, als du bist.
        </p>
        <p>
          Zum Ersten ist es, wo viele Leute und große Haufen sind, für den
          Ernstfall und die Schlacht das Beste, dass man viele Haufen und viele
          Treffen gegen die Feinde macht, doch mit solcher Ordnung, dass es den
          Feinden am schlimmsten tue und ihr Geschick und ihre Ordnung am besten
          und am ehesten zerrütte und zertrenne.
        </p>
        <p>
          Und du sollst immer bedenken, wie du deinen größten Haufen am besten
          beschirmen und behüten kannst und dem größten Haufen deines Widerparts
          viel Unruhe und Verwirrung machen könntest, ehe sie deinen Haufen
          anrühren oder mit ihm treffen. Denn an deinem größten Haufen liegt
          dein Sieg. Und wo dieser dein Haufen aufrecht bleibt, so hast du
          gesiegt. Darum sollst du diesen deinen Haufen am allerbesten bedenken,
          ihm gute Leute zuordnen und ihn damit versehen und schicken.
        </p>
        <p>
          Nun kannst du deinen Haufen, wenn er gut mit Leuten geschickt ist,
          nicht besser beschirmen oder behüten, als dass du bedenkst und
          schaffst, dass der große Haufen deines Widerparts, der mit deinem
          großen Haufen treffen soll, viel Verwirrung habe und viele Treffen
          gegen ihn gehen, ehe er deinen Haufen anrührt oder mit ihm trifft,
          wodurch sie in Unordnung gebracht werden. Dieselbe Verwirrung und
          dieselben Treffen gegen deine Feinde mache und schicke so usw.
        </p>
        <p>
          Wenn du deine Ordnung und alle Haufen nach deinem besten Bedenken
          geordnet und geschickt hast, so mache dann besonders diese hiernach
          verzeichneten Haufen und schicke sie so.
        </p>
        <p>
          Zum Ersten ordne vor allem so viele Schützen aus redlichen, kühnen
          Leuten, wie du meinst, dass im Spitz deiner Feinde geordnet sind.
          Dieselben Schützen ordne neben deinen Spitz zur linken Seite. Und
          sobald sie sehen, dass der Haufen der Feinde gegen deinen Haufen zum
          Treffen anzieht und alle die Spieße gesenkt haben, dass dann die eben
          geordneten Schützen sogleich gegen den Spitz deiner Feinde und auf der
          rechten Seite der Feinde seitlich unter ihre Spieße einsprengten und
          auf sie abschössen, und ob sie den Feinden die Spieße aus den Fäusten
          reißen oder die Spieße abschlagen könnten, um sie damit wehrlos zu
          machen, und dann gleich in ihren Spitz einsprengten und drängten und
          sich unterstünden, sich durch sie zu schlagen. Damit würde der Spitz
          der Feinde getrennt und wehrlos usw.
        </p>
        <p>
          Diese Schützen heißen die verlorenen Schützen, und ihr Name ist zu
          Recht so, denn sie bestehen die größten Wagnisse. Sie treffen vorn
          gegen die Feinde mit ihrem Spitz, und die Freunde drängen ihnen mit
          ihrem Treffen auf den Rücken; darum müssen sie vorn und hinten keine
          kleine Gefahr bestehen zwischen den zwei Haufen usw.
        </p>
        <p>
          Aber eine Ordnung und einen Haufen, den mache so: Nimm gute, redliche
          Gesellen, zwanzig, dreißig, vierzig, weniger oder mehr, je nachdem du
          viele oder wenige Leute hast, die alle Spieße haben. Die ordne in
          Glieder, in jedes Glied vor allem so viele, wie du meinst, dass im
          Spitz deiner Feinde geordnet sind, bei deinen Schützen zur linken
          Seite oder neben deinem Spitz zur rechten Hand oder hinter dem Banner
          neben dem Haufen. Doch was du neben deinem Haufen besonders ordnest,
          das schmiege (?) so nahe daran und an eine Linie (?), dass deine
          Feinde nicht merken können, dass an dieser Stelle etwas gegen sie
          geordnet ist. Und befiehl den eben Genannten, sobald die verlorenen
          Schützen getroffen haben, wie oben steht, dass dann diese sogleich auf
          den Spitz der Feinde zusprengen und neben den Feinden auf der linken
          Seite in den Spitz treffen und den vorgenannten verlorenen Schützen,
          ihren Gesellen, in den Spitz der Feinde nachdringen, ihren
          vorgenannten Gesellen zu Trost und Hilfe. Diese Geordneten heißen die
          unter den Schild Gerannten, denn ihr Treffen geschieht auf der linken
          Seite des Feindes, wo der Schild hängt und wo keine Wehr gut gegen sie
          schirmen (?) kann; aber viel Gutes kann davon deinem Teil und Arges
          deinem Widerpart geschehen.
        </p>
        <p>
          Und weit besser wäre es, wenn die vorgenannten verlorenen Schützen
          alle Handbüchsen hätten und damit umgehen könnten und mit guter
          Vernunft auf die Spitzen der Feinde abschössen. Du kannst dir denken,
          dass, was sie treffen, Mann oder Ross, niederginge, und ohne Zweifel
          würde der Spitz deines Widerparts damit getrennt. Aber ganz heimlich
          muss man eine solche Bestellung halten, sodass weder die Feinde noch
          sonst jemand davon wüssten.
        </p>
        <p>
          Nun hast du noch einen Haufen zu ordnen, um unter deine Feinde mit
          ihrem Spitz zu treffen, ehe deine Feinde deinen Haufen anrühren, dass
          du also
        </p>
        <p>
          Ordne dreißig, vierzig, fünfzig oder hundert, ganz danach, wie viele
          Leute du hast, und das müssen auch gute Gesellen sein, alle mit
          Spießen, an die rechte Seite deines Haufens. Desgleichen kannst du,
          wenn du willst und meinst, dass es nottut, auch auf die linke Seite
          deines Haufens ebenso viele, weniger oder mehr ordnen zu dem Vorhaben,
          wie du hernach merken wirst.
        </p>
        <p>
          Zum Ersten, dass die, die du auf die rechte Seite deines Haufens
          geordnet hast, sogleich nach denen, die unter den Schild gerannt sind,
          wie oben steht, gleich nach ihnen mit den Spitzen deines Widerparts
          treffen und weiter den anderen in den Haufen der Feinde nachfolgen,
          wie vorgenannt ist. So sind ohne Zweifel deine Feinde mit ihrem
          Geschick von deinen mannigfaltigen Treffen ganz weich und zerrüttet
          geworden, und dein Haufen kann fortan ganz leicht durch sie dringen.
          Aber dein Haufen soll denen, die ich jetzt genannt habe, sogleich
          nachfolgen und mit den Feinden treffen.
        </p>
        <p>
          Und die anderen, die du auf die linke Seite deines Haufens geordnet
          hast: dass dann dieselben mit den Schützen des Widerparts treffen;
          damit drängen sie die Schützen der Feinde von deinem Haufen ab, sodass
          dein Haufen desto weniger von ihnen geschädigt wird und desto
          unversehrter bleibt usw.
        </p>
        <p>
          Du musst auch jedem Hauptmann und jeder Ordnung Bescheid geben und
          eigens sagen, was er tun und ausrichten soll.
        </p>
        <p>
          Diese beiden Geordneten auf jeder Seite nennt man Flügel oder Flüge,
          denn sie sind auf beiden Seiten des Haufens, und zu der ihnen
          angeordneten Zeit rücken oder fliegen sie von ihrem Haufen seitwärts
          davon und schaffen, wozu sie geordnet sind; darum wurde ihnen der Name
          gegeben: die Flügel oder die Flüge.
        </p>
        <p>
          Und wenn du befürchtest, dass auch dein Widerpart mit verlorenen
          Schützen oder mit solchen, die unter den Schild rennen, oder mit den
          Flügeln darauf eingerichtet und auch damit geordnet wäre, gegen dich
          vorzugehen, so ordne so viele Haufen mehr von den benannten drei
          Geordneten, wie oben steht, für den Fall, dass solche Geordneten
          deines Widerparts gegen deinen Haufen etwas vornehmen wollten,
          gleichwie du es tun sollst, wie ich es dir vorher dargelegt habe,
          sodass du dann gegen dieselben gleich ihre Zahl ebenfalls geschickt
          hättest, um sie an ihrem Vorhaben gegen deinen Haufen zu hindern;
          damit hättest du das Vorhaben deines Widerparts abgestellt, und deine
          Ordnung ginge nichtsdestoweniger voran usw.
        </p>
        <p>
          Aber du musst mit deinen in solche benannten Haufen Geordneten ganz
          genau und verständig reden und ihnen Bericht geben und ihr Handeln und
          ihre Ordnung rühmen (?), zu welcher Ehre und welchem Ruhm ihnen das
          gereichen würde; das gibt Herz und Mut usw.
        </p>
        <p>
          Und ich halte ganz dafür, dass diese Ordnungen alle und jede einzelne
          gut sind und zum Sieg dienen, denn wo viele geordnete Haufen sind, da
          müssen sich auch viele Leute wehren; denn wo große Haufen und
          Schlachten sind, da wird gewonnen und verloren, und in denselben
          Haufen bleiben immer viele Leute, von denen keiner sich wehrt und auch
          keiner je einen Streich empfängt; darum müssen die Schlacht immer die
          gewinnen, die vorn und am Rand und auch beim Treffen sind; die müssen
          es vollbringen.
        </p>
        <p>
          Aus alledem hast du herauszulesen und zu entnehmen, und aus dem, was
          du bei dir noch sehen wirst, was gut ist und zu diesen Dingen dient.
          Du kannst auch durch diesen meinen Bericht auf solches, was du künftig
          siehst, desto eher achthaben und es verstehen, und du hast darauf zu
          achten, womit in solchen Unternehmungen mein Bericht gut zu befolgen
          (?), zu mindern oder zu mehren ist usw.
        </p>
        <p>
          Ich halte dafür, dass du da unten im Land bei dir die Geschicklichkeit
          und die höfische Rede, wie man das Feld bestellt und auch wie man dem
          Volk Ehre (?) und tröstliche Worte gibt, wohl vernehmen und zu tun
          lernen wirst.
        </p>
        <p>
          Denn wenn man ein Feld bestellt hat oder vor den Feinden hält und mit
          ihnen treffen will, dann gehört dazu, dass ein Hauptmann jedem tapfere
          und tröstliche Worte sagt und auch der Hauptmann einer jeden Rotte
          seine Sache hoch rühmt und ehrt, alles und jedes je nach Lage.
        </p>
        <p>
          Und wenn man meint, es mit den Feinden zu tun zu bekommen und zu
          schlagen, so soll ein Hauptmann seinem Haufen solche oder dergleichen
          tröstliche Worte zurufen:
        </p>
        <p>
          Liebe Herren und Freunde usw. Ich vertraue dem allmächtigen Gott und
          bin ganz ohne Zweifel, der Allmächtige werde uns Gnade und Sieg gegen
          unsere Feinde geben, denn ich sehe so manchen hochgeborenen, edlen
          Fürsten, Grafen, Herrn, Ritter und Knecht mit so ehrenhaftem,
          redlichem, tapferem und kühnem Mut, dass ich ohne Sorge sehe, ein
          jeder werde seinen Leib gegen die Feinde nicht schonen, sondern
          ehrenhaft fechten, wodurch der Sieg unser werde. Dazu helfe uns der
          allmächtige Gott, und lasst uns unsere Feinde ehrenhaft anrennen und
          mit freiem Mut in sie sprengen und durch sie dringen und sie mürbe und
          feige (?) machen usw.
        </p>
        <p>
          Nun will ich dich noch über eines unterrichten, das besonders bei
          großen und kleinen Haufen, um sie gegen die Feinde zu schicken,
          geeignet, nützlich und gut ist, und es ist nicht gut, dass viele Leute
          davon wissen. Ich habe es auch niemandem eröffnet als jetzt Hans,
          deinem Bruder, der es dir geschrieben hat, wie du siehst usw.
        </p>
        <p>
          Und es ist dies, dass du weißt, dass jeder Haufen zu Ross und zu Fuß
          dort hinten ganz unversorgt und ungeschützt ist und die
          Allerunredlichsten immer dort hinten im Haufen sind.
        </p>
        <p>
          Darum, wenn du im Feld bei einer Unternehmung oder Hauptmann der
          Unternehmung bist und einen Haufen aufbringen kannst, wie wenige es
          auch wären, wenn nur gute Leute darin geordnet wären, sodass, wenn das
          Treffen vorn mit dem Haufen geschähe und auch die Schützen getroffen
          hätten und die Haufen ineinander gemengt wären, dann der Haufen, den
          du dazu geordnet hast, hinten in den Haufen der Feinde träfe: das ist
          für die Feinde erschreckend und macht sie damit ganz ungeordnet und
          verwirrt, denn man findet sie dort hinten ohne Wehr und bringt sie
          damit bald in die Flucht. Kannst du diesen deinen Haufen nicht
          verstecken, so schicke ihn hinten an deinen großen Haufen, bis die
          Treffen geschehen sind, sodass er dann von hinten sogleich mit großem
          Geschrei, wie du ihn denn anweisen musst, es nach dem Geschrei deines
          Fürsten oder Landes zu rufen, in den Haufen der Feinde träfe, wie oben
          steht.
        </p>
        <p>
          Und wenn du auch fürchtest, dass dergleichen, wie jetzt vorgeschrieben
          ist, hinten an deinem Haufen geschähe, so mache noch eine Ordnung mit
          Spitzen und Gliedern hinten an deinen Haufen, damit, wenn eine Ordnung
          hinten in deinen Haufen treffen wollte, diese von dir jetzt geschickte
          und geordnete darauf achthätte; und wenn sie gewahr würde, dass jene
          hinten in sie treffen will, dass sie sich dann mit ihrem Spitz und
          ihrer Ordnung gegen jene wende und treffe. Damit ist dem Widerpart
          sein Vorhaben gegen dich auf diese Weise ebenfalls gebrochen.
        </p>
        <p>
          Zu all diesen vorgeschriebenen Haufen und Geschicken müssen viele
          Leute sein, aber es wäre auch jeder Haufen mit wenigen zu machen und
          auch auszuführen, aber schwer für die, die dazu geordnet wären.
        </p>
        <p>
          Darauf bitte, dass ein jeder fünf Paternoster und fünf Ave Maria und
          einen Glauben bete, dem Allmächtigen zu Lob und Ehren in seiner
          heiligen Marter, mit der er uns von unserem großen Feind erlöst hat,
          damit wir auch solche seine große Gnade nicht vergessen, und damit
          bitte, dass er uns gegen diesen unseren Feind ehrenhaften Sieg
          verleihen wolle usw. Bete und opfere (?).
        </p>
        <p>
          Ich habe auch in meiner Jugend von den Alten, die Kriege gesehen
          hatten und darin geübt waren, viel davon reden hören, dass es gut
          wäre, wenn man mit guten Leuten hinten an den Zeug und Haufen oder das
          Fähnlein noch eine Ordnung mit Spitzen und Gliedern gemacht hätte,
          damit, wenn die Feinde durch den Haufen der Freunde brächen, sie
          allererst wieder in ein Geschick und eine Ordnung kommen müssten, die
          dann mit einem neuen Treffen bedrängt würde.
        </p>
        <p>
          Dazu könnte niemand wegen des hintersten Geschicks aus dem großen
          Haufen deiner Freunde zur Flucht kommen, sondern diese Ordnung würde
          dieselben wenden, und sie hielten dafür, es wäre gut usw.
        </p>
        <p>
          Und ich bin dabei gewesen, als ein solches Geschick gemacht worden
          ist, aber damals geschah keine Schlacht.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>
          Brief an den Sohn Friedrich: Ratschläge gegen Hunger und Durst (Bl.
          115v–116r)
        </h5>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          Item wan du dich versichst, das du tag und nacht reytten must, so los
          dich one brott mit dir zu furen nit finden, wie wenig dessen ist, do
          mit du dir und dein knechten magst den hunger bussen, dan hunger macht
          kranck und krafftlos.
        </p>
        <p>
          Item durst dich im feld, so trinck deins harns, doch los das erst vom
          harn schiessen und das ander trinck, das ist gesunt und behelt dir
          krafft. Aber wasser, wein oder byer im feld zu trincken schwecht ser
          und reyst mehr zu trincken.
        </p>
        <p>
          Item wiltu ein tag oder nacht reytten, so bewe ein schnitten brotts,
          so vill du der wilt, und schnyts[?] so warm in ein schussel und schut
          gebranten wein dor uber und iß des brotts zwen, drey oder vier
          schnitten, so vill dich gut dunckt; das behelt dir dein magen
          geschickt, das dich ein ganzen tag nit oder gar wenig hungert. Aber
          trinck des weins nit, sunder iß des[?] wie vor stott.
        </p>
        <p>
          Item so du ein muscot nuß ganz issest, so brengt dir vill krafft und
          sterckt dir dem magen, behelt dich auch vor hunger[?].
        </p>
        <p>
          Item kuweben, die stercken das haupt und behuten das vor schwindeln,
          hilfft auch fur abcraft, so es eyner vor mudigkeitt verlorn hette.
        </p>
        <p>
          Item dor umb so lost dich one muscot und kuweben nit finden, sunder
          hab die bey dir, so wurstu finden, das sie dir zu nuz werden konnen.
        </p>
        <p>Item knoblach wert auch den durst und der ungeschickte hitz etc.</p>
        <p>
          Item Berchtumb[?] die wurtz ein stucklein in mundt genomen, das wert
          und hilfft fur den soth, das ist gewiß und wor, ist auch furn durst.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/pageview/2055420"
            note="Bl. 116r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Wenn du erwartest, dass du Tag und Nacht reiten musst, so lass dich
          nicht ohne mitgeführtes Brot finden, wie wenig es auch sei, womit du
          dir und deinen Knechten den Hunger stillen kannst, denn Hunger macht
          krank und kraftlos.
        </p>
        <p>
          Dürstet dich im Feld, so trink von deinem Harn, doch lass das Erste
          vom Harn weglaufen und trink das andere; das ist gesund und erhält dir
          die Kraft. Aber Wasser, Wein oder Bier im Feld zu trinken schwächt
          sehr und reizt, mehr zu trinken.
        </p>
        <p>
          Willst du einen Tag oder eine Nacht reiten, so röste Brotschnitten, so
          viele du willst, und schneide (?) sie so warm in eine Schüssel und
          schütte Branntwein darüber und iss von dem Brot zwei, drei oder vier
          Schnitten, so viele dir gut dünken; das erhält dir deinen Magen in
          gutem Stand, sodass dich einen ganzen Tag nicht oder gar wenig
          hungert. Aber trink den Wein nicht, sondern iss davon (?), wie oben
          steht.
        </p>
        <p>
          Wenn du eine Muskatnuss ganz isst, so bringt dir das viel Kraft und
          stärkt dir den Magen, bewahrt dich auch vor Hunger (?).
        </p>
        <p>
          Kubeben, die stärken das Haupt und behüten es vor Schwindel, helfen
          auch gegen den Verlust der Kraft, wenn einer sie vor Müdigkeit
          verloren hätte.
        </p>
        <p>
          Darum lass dich nicht ohne Muskat und Kubeben finden, sondern habe sie
          bei dir, so wirst du finden, dass sie dir zunutze werden können.
        </p>
        <p>Knoblauch wehrt auch dem Durst und der unmäßigen Hitze usw.</p>
        <p>
          Von der Wurzel <i>Berchtumb</i> (?) ein Stücklein in den Mund
          genommen, das wehrt und hilft gegen das Sodbrennen, das ist gewiss und
          wahr; es ist auch gegen den Durst.
        </p>
      </Col>
    </Row>
  </>
)
