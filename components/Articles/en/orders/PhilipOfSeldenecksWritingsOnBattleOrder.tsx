import { Col, Row } from 'reactstrap'
import React from 'react'
import Link from 'next/link'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { ImageWithTitle } from '../../../ImageWithTitle/ImageWithTitle'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const PhilipOfSeldenecksWritingsOnBattleOrder = () => (
  <>
    <Row>
      <Col>
        <div
          className="anchor"
          id="philip-of-seldenecks-writings-on-battle-order"
        />
        <h4>
          Philip of Seldeneck’s Writings on Battle Order, Late 15th Century
          <OdkazNaClanek id="philip-of-seldenecks-writings-on-battle-order" />
        </h4>
        <p>
          After Seldeneck’s wagon order, further military texts were entered in
          the codex Cod. Durlach 18. Folios 87v–91r hold the order and oaths of
          the Swiss Confederates, folios 91v–93v the common oath that princes,
          lords and cities have their soldiers swear (both translated{' '}
          <Link href="/german-military-orders-and-writings#order-and-oaths-of-the-swiss-confederates">
            above
          </Link>
          ), folios 94r–96r an order of the foot soldiers for a field battle
          with three diagrams, and folios 101r–116r a letter from Philip of
          Seldeneck to his son Frederick on how to organise an army in the
          field. Folios 96v–100v and 116v–122v were left blank; from folio 123r
          follow the pictures to Vegetius.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/structure/1609781"
          />
          <Qt publication={PUBLICATIONS.KDIH} /> Translated here are the order
          of the foot soldiers and the whole letter to Frederick. Kurt Neubauer,
          who published a critical edition of Seldeneck’s “war book”, divides
          the letter into two treatises, the ordering of the cavalry in the
          field (folios 101r–111r) and an order for large armies and battles
          (folios 111v–116r).
          <Qt publication={PUBLICATIONS.MRFH} />
        </p>
        <p>
          Toman believed that Seldeneck himself, as an old man, wrote these
          treatises for his sons into the blank pages, and he printed only the
          wagon order.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:93623095-6ff0-44b0-b4cd-e22e76c52925"
          />{' '}
          On folio 111v, however, Seldeneck writes of the battle orders used in
          his time in Bohemia, Poland, Prussia and Austria that he was not
          present at them himself and knows them from what the old men told, and
          on folio 115v he recalls what he often heard in his youth from old
          warriors and adds that he was present when one such arrangement was
          made, though no battle took place that time. Max Jähns distinguished
          after the wagon order first the neat hand of a scribe who also wrote
          the Swiss order, and then a rougher hand, in his opinion most likely
          that of the owner himself, whose entries were separated by long
          pauses. Like the wagon order, he regarded the Swiss order and the
          soldiers’ oath as rather borrowed texts, the order of the foot
          soldiers and the letter to the son as undoubtedly Seldeneck’s own, and
          he dated the last of them to 1480 at the latest.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/324/mode/1up"
            note="pp. 324–325"
          />{' '}
          Neubauer ascribed the entries on folios 91v–116r to Seldeneck’s eldest
          son Hans, who in his view wrote them from his father’s dictation or
          draft. He relies on the sentence on folio 114v that the father had
          confided his advice to no one but Hans, Frederick’s brother, “der dirs
          geschriben hott, als du siechst”.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/21/"
            note="pp. 17–18"
          />{' '}
          The more recent description of the manuscript adopts this hand, but
          states that the reference to folio 114v could not be verified.
          <Qt publication={PUBLICATIONS.KDIH} /> The sentence does stand on
          folio 114v of the manuscript, see the transcription below.
        </p>
        <p>
          Neubauer dates the order of the foot soldiers most likely to
          1487–1490, certainly to 1485–1493.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/53/"
            note="p. 49"
          />{' '}
          In his view the letter to Frederick was written before 1494: Frederick
          was then in the “nyder lanndt”, that is, in the Burgundian
          Netherlands, and his father advises him to use “Burgund” as the battle
          cry.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/54/"
            note="p. 50"
          />{' '}
          He dates the whole book to 1480–1493.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/62/"
            note="p. 58"
          />{' '}
          According to the more recent description, the watermark of the paper
          points to the last quarter of the 15th century.
          <Qt publication={PUBLICATIONS.KDIH} />
        </p>
        <p>
          The order of the foot soldiers describes a square formation, a
          formation facing two ways, a formation leaning on an obstacle in the
          terrain, and a marching formation which is turned into a battle
          formation when the alarm comes. Jähns read “Zihen 1000 knecht” on
          folio 94r and interpreted the formation as a rectangle four times
          wider than deep.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/325/mode/1up"
            note="pp. 325–326"
          />{' '}
          The manuscript has “zehen tausent”, that is, ten thousand soldiers
          with a hundred in a rank, as Hermann Escher had already pointed out.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/52/"
            note="p. 48"
          />{' '}
          In the letter to Frederick, Seldeneck first explains how in his land
          one “bestellen ein feld”, that is, how the cavalry is drawn up in a
          wedge around the banner, where the shooters and the boys belong, how
          one rides, how the enemy is reconnoitred, how one attacks, pursues and
          divides the booty. In the second treatise he describes the ordering of
          large armies as it was used in his time in Bohemia, Poland and Prussia
          and lastly in Austria, and at the end he adds advice on how to keep
          off hunger and thirst in the field.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/328/mode/1up"
            note="pp. 328–333"
          />
        </p>
        <p>
          Notes on the transcription and translation: The text is transcribed
          from the digitised manuscript. Abbreviations are expanded and the
          spelling of the manuscript is kept; only <i>u</i> and <i>v</i>,{' '}
          <i>i</i> and <i>j</i> are written according to pronunciation, and
          capitalisation and punctuation are adjusted. The small bow with which
          the scribe distinguishes <i>u</i> from <i>n</i> is not reproduced.
          Doubtful readings were checked against Neubauer’s edition. Uncertain
          readings are marked [?], illegible places [...], letters supplied from
          the sense are in square brackets. Insertions above the line and in the
          margin are included in the text, deletions are omitted. The long
          paragraphs of the order of the foot soldiers on folios 94r–94v are
          divided according to sense.
          <br />
          The word <Cit>spies</Cit> (<i>spis</i>) means both the spear or lance
          and the man who carries it, <Cit>helmparten</Cit> both halberds and
          halberdiers; <Cit>schuczen</Cit> are shooters, <Cit>glitt</Cit> (
          <i>glid, gelit</i>) is a rank of the formation, <Cit>banner</Cit> (
          <i>panier</i>) the banner, <Cit>felen</Cit> (<i>fenlein</i>) a pennon
          and <Cit>hauff</Cit> a troop. <Cit>Gefirde ordenung</Cit> is
          translated as square formation, <Cit>veltgeschucz</Cit> as field gun
          and <Cit>reysiger zewck</Cit> as mounted force. <Cit>Spicz</Cit> is
          the point of the cavalry wedge, i.e. the first rank and the ranks
          before the banner; <Cit>knaben</Cit> are the boys who ride with the
          horsemen, and <Cit>verlorn schuczen</Cit> the forlorn shooters, whose
          name Seldeneck explains on folio 112v. The battle cry and the
          passwords on folio 104r are left in the original, as are the names{' '}
          <i>rennfelein</i>, <i>brennfelein</i>, <i>örtterer</i>,{' '}
          <i>renn kue</i> and <i>Berchtumb</i>, for which there is no certain
          translation.
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>

    <Row>
      <Col>
        <h5>Order of the foot soldiers for a field battle (fols. 94r–96r)</h5>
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
            note="fol. 94r"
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
            note="fol. 94v"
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
            note="fol. 95r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Now I, Philip of Seldeneck, wish to write for my sons and heirs, as a
          reminder and for their improvement, an order of the foot soldiers for
          a field battle on a flat or broad field, how to make it with horse and
          foot; and the foot soldiers shall conduct themselves as follows.
        </p>
        <p>
          A square formation shall be thus: if there are ten thousand soldiers
          in the field, it is fitting to put a hundred men in one rank, one
          fewer or more, for there shall always be an odd number in a rank. If
          one then has many shooters, one may place half spearmen and half
          shooters side by side, but the shooters on the left side. But if there
          are not as many shooters as spearmen, one may make them narrower and
          make as many ranks as one can, and mix the crossbowmen or bowmen in
          among them, or put them alone into the middle. And when that is done,
          the banner and the pennons shall be put in the middle, and one pennon
          in the vanguard at the tenth rank, in the rearguard likewise, and
          before the banner three ranks with halberds and also three behind it,
          and on the shooters’ side a wing with spearmen, eight ranks of five,
          as a trap, by the banners, for the short weapons (?). And then the
          remaining halberdiers shall be divided always into the second or third
          rank, according to whether one has many or few of them, among the
          spearmen and shooters, until they are all distributed and evened out.
          Thus the formation is closed.
        </p>
        <p>
          But if there were not so many shooters, the formation shall be made
          entirely of spearmen and halberdiers, as stated above, and two groups
          shall be made of the shooters, one group placed in front on the left
          side next to the spearmen and the other part at the rear on the right
          side. If the rear group were to be attacked, so that one need not turn
          about any more, the shooters are always on the left side. And the
          spears shall always be held upright until one sees where they are
          going to be attacked. And when they are attacked at the front of the
          group, they lower the spears before the banner, and those behind shall
          hold their spears upright and stay. And if they are then attacked from
          behind, they turn about, and the rear spears are lowered and the front
          spears raised again.
        </p>
        <p>
          If one then has a field gun and wants to carry it concealed, one must
          carry it in the formation, in the middle, before the banner; that also
          seems to me the best. But if one does not want to carry the gun
          concealed, it shall also be on the shooters’ side.
        </p>
        <p>
          If there is a mounted force, it can well order itself according to the
          field or the place and always keep its formation.
        </p>
        <p>
          Whether there are fewer or more people, the captains shall always
          reckon up the number, so that they know how to come out right with the
          ranks in the formation, so that they can close it.
        </p>
        <p>
          Hereafter I will show with a short description and with figures how
          the formation of the foot soldiers should be made and arranged.
          Spearmen and halberdiers shall be divided in among each other, as is
          written exactly above.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={6}
        src="seldeneck/durlach18-95r.jpg"
        width={1000}
        height={1000}
        title={<>Diagram on fol. 95r</>}
        href="seldeneck/durlach18-95r.jpg"
      />
      <Col md={6}>
        <p>
          Diagram on fol. 95r: top left shooters (<i>schuczen</i>), at the top
          and bottom in the middle a pennon (<i>felen</i>), above and below the
          banner three ranks of halberdiers each (<i>helmparten</i>), beside the
          banner (<i>banner</i>) two small circles on each side with the
          abbreviation for pennon, to the left and right of the banner a wing
          with spearmen (<i>flugel mit spiessen</i>), bottom right shooters (
          <i>schuczen</i>).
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
            note="fol. 95v"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          If a body of foot has an advantage in the field, be it water, a ditch,
          a hill or a wood, they shall make their formation thus: the spearmen
          on the right side and the shooters on the left side, as long as the
          formation is, and on the shooters’ side, towards the banner, a wing
          with spearmen for the shortest weapon (?), as the formation stands, so
          that they can always turn and cover their shooters with the spears.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={6}
        src="seldeneck/durlach18-95v.jpg"
        width={1000}
        height={905}
        title={<>Diagram on fol. 95v</>}
        href="seldeneck/durlach18-95v.jpg"
      />
      <Col md={6}>
        <p>
          Diagram on fol. 95v: above the columns shooters (<i>schuczen</i>) and
          spearmen (<i>spis</i>), on the left a wing with spearmen (
          <i>flugell mit spiessen</i>), in the middle the banner (<i>banner</i>)
          between four empty circles, on the right above and below halberdiers (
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
            note="fol. 96r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          When foot soldiers march in formation, they must make their ranks
          according to how many they are: if they are five hundred, make five
          men in a rank. But if they are a thousand, make and order nine or
          eleven men in a rank. And according to how many they are and also
          according to the field or road, the formation and the march must be
          made. And the shooters shall be divided, half at the very front, the
          other half at the very rear, and behind the front shooters half the
          spearmen, then the halberdiers, and the banner and pennons in the
          middle of the halberdiers, then the other half of the spearmen and
          last again shooters. And when an alarm comes, the two parts of the
          spearmen shall be led side by side and the halberdiers and the banner
          thrust into the middle between them, and the front shooters shall also
          be kept in front and placed on the left side, the rear shooters
          likewise. And so the formation is made straight out of the march, as
          stated above.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={6}
        src="seldeneck/durlach18-96r.jpg"
        width={1000}
        height={313}
        title={<>Diagram on fol. 96r</>}
        href="seldeneck/durlach18-96r.jpg"
      />
      <Col md={6}>
        <p>
          Diagram on fol. 96r, the marching formation: shooters (<i>schuczen</i>
          ), spearmen (<i>spis</i>), halberdiers (<i>helmparth</i>), a banner
          drawn among the halberdiers, halberdiers, spearmen, shooters.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>
          Letter to his son Frederick: the ordering of the cavalry in the field
          (fols. 101r–111r)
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
            note="fol. 101r"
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
            note="fol. 101v"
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
            note="fol. 102r"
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
            note="fol. 102v"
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
            note="fol. 103r"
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
            note="fol. 103v"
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
            note="fol. 104r"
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
            note="fol. 104v"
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
            note="fol. 105r"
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
            note="fol. 105v"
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
            note="fol. 106r"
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
            note="fol. 106v"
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
            note="fol. 107r"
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
            note="fol. 107v"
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
            note="fol. 108r"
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
            note="fol. 108v"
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
            note="fol. 109r"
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
            note="fol. 109v"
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
            note="fol. 110r"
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
            note="fol. 110v"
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
            note="fol. 111r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Frederick of Seldeneck, since you have written to your brother and
          asked to receive instruction from me as your father, that you need to
          know how to organise a field, and first, if booty is won, who is to
          have the best horse, sword and harness, also with what words the
          pennon, also to whom it is most fitting to assign the field, and what
          is to be said to the fellows first and afterwards, all together or
          each separately, and whom they are to attend to, and what each one is
          to keep to, and with what words all this should most fittingly (?) be
          done, on this you would most like to have instruction from me. Your
          brother let me read this note. I have taken it in, and I would be glad
          (?) if I could teach and instruct you and your brothers and sisters,
          each one separately, in what would well become you to do and from
          which you would receive much honour and profit, and that you should
          have such grace from God, and the guidance on what becomes you well,
          from me and from no one else who had done this for you and would want
          to be praised by you for having taught it, and also to have thanks
          from you for it. In this I would be bound to you and obliged to do it,
          and I will therefore give you answer and information on this question
          of yours, as far as I know about it. And first, as you write, I will
          instruct you how a field is to be organised, as is the custom in the
          ways of this land. But how it is where you are in the Netherlands,
          worse or better, you must see there for yourself, and which is to be
          judged (?) the best, and direct yourself accordingly.
        </p>
        <p>
          First, when the mounted force has come fully (?) into the field, if it
          then falls to you to organise the field, the first speech is: Dear
          lords, friends and fellows, etc., move up here, let all the boys move
          out and to one place. And if you would like the men-at-arms also to
          move out separately, you must also ask for that. And if there are
          honourable people in the troop who have been sent to serve, then one
          must begin with courtly speeches, which otherwise would not be so very
          necessary towards countrymen and the court household; and if it is to
          be expected that something will be undertaken against the enemies, one
          must announce that courteously, and the two points just mentioned,
          thus:
        </p>
        <p>
          Dear lords, friends and fellows, etc. It will fall to us (?) to march
          through a place or land, or to halt for a while, so that it is to be
          expected that the enemies will look us over and we will come to grips
          with them.
        </p>
        <p>
          Or if neither of these were the case, or if one is to march through a
          land or place that is dangerous, and you would still like, for
          caution’s sake, to make and arrange a formation, you may state the
          reason: Dear lords and friends, since we intend to ride to a place or
          end, it would be good for us to have our formation and keep it. For
          other people also ride through there; if anyone came upon us, we
          should not be found without formation and in disarray, whereby we
          would come to disgrace or mockery. To prevent or provide against that,
          I will make a formation.
        </p>
        <p>
          Therefore, dear lords and friends, I ask you on behalf of my gracious
          lord, whoever is entrusted with anything, to do it and accept it
          kindly. My gracious lord will requite, repay and graciously
          acknowledge it to each according to his rank, and I for my part will
          willingly requite it.
        </p>
        <p>
          And when you have made such a speech, you may wait a little while
          before speaking further, in case anyone wanted to give an answer to
          your speech, to this effect or another like it: We are here and will
          do what is good, etc.
        </p>
        <p>
          And if you believe that there are some in the troop who might have bad
          business with one another, then say: Dear lords, friends and fellows,
          etc. Since we expect to act against the enemies, if anyone has any bad
          business with another, I ask them to let it rest amicably and to
          undertake no ill will against one another until (?) each is back in
          safety, so that we do not burden one another and thereby delight our
          enemies, nor our undertaking be ruined by it. But whoever would not do
          this, which I do not expect, let him make it known now, so that one
          could direct oneself and act accordingly. Whether or not an answer is
          then given by those who bear ill will towards one another, you have to
          direct yourself and act accordingly. After that, set about the
          arrangement to make your formation.
        </p>
        <p>
          And then, to the one to whom you want to give and entrust the banner,
          who seems to you fit for it, speak thus or the like: Gracious or dear
          N., I entrust the banner to you and ask you to move out, then I will
          do the ordering beside and in front of you, as is fitting.
        </p>
        <p>
          And if that same man, or another to whom such a thing is entrusted,
          were to decline to accept it with courtly words, thus: You find many
          upright and good people here who are more worthy of it and more
          capable than I; to such a one you should entrust it, etc.
        </p>
        <p>
          Answer that with such or similar courtly speeches: Dear N., please do
          not refuse to do this, for the banner is without doubt well provided
          for with you, etc.
        </p>
        <p>
          And if you want to give him the banner straight away, you may do so.
          But if you want to keep it until the field is organised, that is also
          quite all right. But where there is a large mounted force, it is
          fitting to give the banner to him at once; one may also let it fly or
          leave it wound round the lance, as seems good to each according to the
          time, etc.
        </p>
        <p>
          And if the one who has the banner is so high or so worthy of the
          honour that you want to give the banner into his hand yourself, do it
          with such courtly words: Take this banner. May God give you and all of
          us with it much luck, honour and victory, etc.
        </p>
        <p>
          You may give such a banner yourself to the one to whom it is or will
          be entrusted, or order one of your men or someone else to do it,
          according to how worthy of honour the person is or how well you wish
          him.
        </p>
        <p>
          Then call one after the other, each by his name: N., move up to the
          banner, next to it on the right side. N., move up after him on the
          right side. N., move up after him on the right side.
        </p>
        <p>
          And then: N., move up next to the banner on the left side. Again, N.,
          move up after him on the left side of the banner. Do (?) this until
          you have filled the number on each side of the banner in that same
          rank, etc.
        </p>
        <p>
          Then order one man to move up in front of the banner, and beside those
          two (?) also on each side his number, as you have been instructed just
          above. Do this on and on up to the point.
        </p>
        <p>
          And if there is a prince in the field who has no command or does not
          want one, order him immediately behind the banner, and beside him two
          more than there are in the rank by the banner, and behind him also a
          rank or two, according to how many or few people you have.
        </p>
        <p>
          Then, if there is a <i>rennfelein</i> or a <i>brennfelein</i> or more
          small troops besides, order them, the largest troop first, each
          according to its number, or see to it that they are ordered thus, as
          stated above, etc.
        </p>
        <p>
          Then call the one or those to whom you want to entrust the shooters,
          and if they all, with their men-at-arms (?), have lances, that does no
          harm, rather it is good. And say to them thus: Dear N., I entrust to
          you the captaincy of the shooters, and please divide the shooters into
          two or three parts or troops and give each part a captain, so that if
          I needed one part of them and sent to you for them, you could send me
          that number all the more quickly, etc.
        </p>
        <p>
          Then give the boys also a captain of their own, two, three or more,
          with the command: if it came to the matter and to an encounter and
          battle, they should then place themselves at the very rear of the
          troop and watch whether any of the friends was unhorsed in the
          encounter or otherwise deprived of a horse, so that they would help
          that man onto a boy’s horse beside him, so that he could come back to
          arms and in the battle come to the help of the friends; and also
          command the boys to attend to the captains and not to leave them, etc.
        </p>
        <p>
          And of such captains of the boys at least one shall be a noble, and
          some men-at-arms who have seen such things before. If they are not
          held in too high esteem for their equipment or on account of age, that
          does no harm there; they are good enough for that. For it happens very
          often that a flight is caused by the boys where there are no practised
          captains with them, etc.
        </p>
        <p>
          When you have thus entirely organised the field and arranged everyone
          at your pleasure or as shown above, then order everyone to move back
          to you, thus: Dear lords, etc., all move up here, and let everyone
          mind his horse, so that no one does harm to another, etc.
        </p>
        <p>
          And then speak aloud again thus: Dear lords and friends and N., etc.,
          we intend to do or undertake something against the enemy, or we will
          march through the enemies’ land, or else past the places of the
          enemies or of those who wish us no good, or we will halt or tarry for
          a while in one place. Therefore it is to be expected that the enemies
          will look us over and perhaps deal with us, or perhaps attempt to harm
          us or to fight with us. According to how the things then seem to you
          to stand before your eyes (?), you have to set and speak the words to
          match, etc.
        </p>
        <p>
          Therefore, dear lords and friends, etc., I ask you all and each to be
          quiet and obedient, and each to pay attention and heed to the captain
          to whom he is assigned, as to what they order you to do, and that no
          one undertake, act or do anything separately on his own. But if
          anyone, in spite of this, undertakes something on his own without the
          command of his own or of the chief captain, then even if it turns out
          well for him, he shall nevertheless have done ill and wrong, etc.
        </p>
        <p>
          Then, if the troop or the people are many and from many places, it is
          well to consider that not everyone knows the others; so it is
          necessary to mark oneself with a sign and to make a password.
          Therefore one is to speak and act thus:
        </p>
        <p>
          Dear lords and friends, etc. Since a good many of us have come
          together, and from more than one place, and we have not been able to
          get to know one another so quickly, if it came to a battle and a press
          with our enemies, we might harm one another ourselves and come to
          great damage by it. Therefore it is necessary that we have a special
          sign, cry and also a secret password. Therefore let each one take and
          break oak leaves and put them on his horse and also on himself, and
          “Burgunde” etc. shall be our cry, and “Unser Liebe Fraw” our password,
          and “der tegen” (?) or “das schwertt” our secret password. And if one
          came upon another in the battle and did not see the sign, or thought
          he was an enemy (?) who had taken the sign, then he shall ask him for
          the password, which the one asked shall tell him, and the latter shall
          ask in return what the secret password is, which he also shall not
          withhold from him, so that one friend does not harm another, which
          would then be to our loss and to the enemies’ good.
        </p>
        <p>
          Then speak about the booty, which you also indicated in your request
          and letter that you wanted to know from me, thus:
        </p>
        <p>
          Dear lords and friends and fellows, etc. If we then come to grips with
          the enemy, etc., and break through them, then as soon as you have
          broken through the enemies you shall turn back to the right hand into
          the enemies, and each do as a good fellow; and if the Almighty then
          granted us the grace that we won the victory over the enemies and held
          the field and won the horsemen’s goods, then the best horse shall be
          Our Lady’s and the best harness the dear knight St George’s, to the
          captains their old right, and after that an equal share of the booty.
        </p>
        <p>
          With the last words just spoken, when you say: an equal share of the
          booty, you and everyone throw up your arms, as if each were well
          pleased with these things, and with a joyful spirit.
        </p>
        <p>
          Then call those who are to trot ahead and behind, and beside the
          mounted force on the side two, three or four, who are called{' '}
          <i>örtterer</i> and ride beside the mounted force, and also keep watch
          (?) on the trotters ahead and behind, so that if they become aware of
          the enemies or of anything else that is needful, they tell the
          captain. All this you must arrange beforehand and give each one
          instruction:
        </p>
        <p>
          Then, if you have a <i>rennfenlein</i>, order them to move ahead in
          front of the mounted force.
        </p>
        <p>
          Then the shooters shall ride on the right hand of the troop, at times
          also ahead of or behind the troop, according to how the field and the
          matter are, as one comes to need them in front of the mounted force
          (?) or at the rear.
        </p>
        <p>
          When you have thus fully arranged the formation and ordered the troops
          to ride (?), if you then want to let the formation, or the mounted
          force in formation, ride for a while thus arranged, then have the boys
          in front of the mounted force side by side, as many as is fitting.
          Order their captain, have them arranged thus and set off ahead of the
          mounted force, and then order the mounted force too to set off in St
          George’s name; that is courteously spoken.
        </p>
        <p>
          I have shown you this arrangement as briefly as possible, as is the
          custom in the ways of this land.
        </p>
        <p>
          Now in your letter you ask to whom horse, harness and sword are
          allotted, and how one should arrange to give a common booty, and what
          speech (?) belongs to each.
        </p>
        <p>
          Now you have above, with the arrangement and formation, my information
          on how one is accustomed to do it in the ways of this land. But in
          some parts one gives and promises the dear knight St George the sword
          and not the harness. But where one does not win many swords or horses
          and yet prevails, one usually nevertheless gives Our Lady and the dear
          knight St George each a share of booty, if it otherwise comes to
          sharing out booty, etc.
        </p>
        <p>
          Now I will further give you an account of why, in the ways of this
          land, when one organises a field and fixes a booty, the captains’ old
          right is stipulated and named for the captains, why that happens and
          what is meant by it, etc.
        </p>
        <p>
          When the captain is named in the booty, what is meant by it is the one
          whose company (?) and cause it is and who provisioned the mounted
          force on that occasion. To him belong all the prisoners taken on that
          occasion, and also cows, calves, oxen, sheep and pigs. But from each
          herd of cows or pigs one entire, uncastrated ox and one uncastrated
          boar, that belongs to the shooters. And if there were more entire,
          uncastrated beasts in a herd, still no more than one from each herd of
          cows or pigs belongs to the shooters. Likewise the rams or the entire
          tups among the sheep, which are also uncastrated. But this too has a
          measure, of which I am now not informed. But this is how it is: the
          shepherds know how many sheep need one ram or tup, and no more out of
          the flock belongs to the shooters. I heard this pronounced as law, in
          a dispute that there was between nobles and non-nobles against the
          shooters, by those who were reckoned the most knowledgeable in mounted
          warfare and similar matters that there were at that time in the whole
          Empire; and I also believe that there is no one alive today who has
          ever heard such a judgement in similar matters. So if it came to such
          a matter where you are, you could direct yourself by it. But otherwise
          all horses, harness and goods belong to the common booty.
        </p>
        <p>
          Further, it is the custom of the horsemen in the ways of this land
          that where one organises a field and promises booty, or even if one
          promises no booty, and cows or oxen are taken, then the one best head
          of the cows or oxen belongs to the one who has the banner or the
          pennon, provided that cows or oxen are taken in the field and the
          banner was also in the field with it.
        </p>
        <p>
          A cow is also given to the one who knew and led the way to the plunder
          and was the scout.
        </p>
        <p>
          A cow is given at times, and not always, but when it is granted, to
          the one who comes first to the herd of cows before the others and
          takes the herdsman’s staff as a token and strikes the herd of cows and
          begins to drive it; that is called a <i>renn kue</i>. And the name
          comes from this: when the herd of cows is brought in flight by the
          herdsman towards the village before the enemies, whoever first rides
          out in front of the cows and the herd, so that they do not get into
          the village, and turns them round, to him a cow is given; that is
          called a <i>renn kue</i>, etc.
        </p>
        <p>
          But in the Romance lands and down there in the land, I believe, since
          no provisioning is given, there is another way or custom with the
          prisoners and the plunder than stated above; you will have to learn
          that well, etc.
        </p>
        <p>
          Now I have set out for you above how you should let the boys ride in
          front of the formation and the mounted force; that is because it looks
          well and is courtly.
        </p>
        <p>
          But I have seen, and also heard it spoken of, and consider it good,
          that each man in the formation who is ordered in a rank should have
          his boy riding right in front of him, for this reason: when one
          becomes aware of the enemies, each can take his head armour and lance
          from his boy without trouble and quickly, and also without great
          shouting, and then order the boy to move away from him out of the
          mounted force, which then goes very smoothly (?).
        </p>
        <p>
          For where the boys ride together in front of the mounted force, as
          stated above, and each man in the formation, when need arises, comes
          to need his head armour and lance from his boy, then each one, noble
          and man-at-arms, shouts for his boy. Some boys are small, some big,
          and each wants to be the first to his lord, and then the boys get
          tangled up among one another and cannot get apart. Besides, some boys
          among them have unruly horses. Then there is a great shouting and
          disorder in the whole mounted force, and still each gets his head
          armour and lance from his boy slowly, etc.
        </p>
        <p>
          I have also seen that each man ordered into the ranks had one of his
          servants ride behind him to carry his lord’s lance and, when it came
          to battle, to attend on his lord. I have heard this praised and also
          not praised.
        </p>
        <p>
          You also wish to know to whom the banner or pennon should be
          entrusted.
        </p>
        <p>
          The banner or pennon is due to an honourable man to whom one grants
          the honour of having it entrusted to him; that is also a great honour
          for him.
        </p>
        <p>
          Each one who is ordered, and especially in each rank, and also
          particularly the middle one in each, they have honour from it.
        </p>
        <p>
          Those in the point shall always be the boldest and the best equipped
          with horse and harness, for much depends on them, and for them it is
          also the most dangerous and also the most honourable.
        </p>
        <p>
          Every captain, whether for the banner, pennon, shooters or otherwise,
          has honour from his captaincy and command, for he is reckoned to be so
          capable and upright that he knows how and is able to carry out such
          captaincy and command of his.
        </p>
        <p>
          Therefore each one is commanded to attend to his captain who is
          assigned to him, and to keep an eye on him and be obedient to him.
        </p>
        <p>
          When you become aware of the enemies, arrange with upright men, or do
          it yourself, to look over the enemies, so that one may find out and
          learn their strength, also their arrangement and formation, also their
          skill, how many troops they have made and how strong each troop is and
          how they move with them, so that one may direct oneself accordingly on
          your side.
        </p>
        <p>
          For such reconnaissance, when one enemy looks over the other, much
          skill and care is needed, for by such reconnaissance much is won and
          lost.
        </p>
        <p>
          Therefore it well befits every chief captain to look over, find out
          and learn for himself, with foresight, all matters in the field and in
          camps, the enemies’ troops, arrangements, skill and actions, and in
          this to trust and believe no one better than himself, since all the
          things and actions are placed and laden on him. Therefore it matters
          most to a captain, especially for the sake of his honour.
        </p>
        <p>
          Now you have the whole answer to all your questions, as far as I have
          knowledge of it.
        </p>
        <p>
          And since I have shown you above how you should order and arrange the
          troops, but if you have more than one troop to order, you may take an
          upright man whom you trust and believe capable of what you entrust to
          him or of making a formation, and give him the command to organise,
          order and arrange part of the other troops, as many as you assign him,
          so that it goes all the more quickly and nimbly for you. For ordering
          many troops is great labour and goes slowly, and everyone becomes
          vexed at the untimely (?) delay, etc.
        </p>
        <p>
          Now I will give you further instruction, when you have a large or a
          small troop to order, how many ranks you should order in front of the
          banner and behind the banner according to the number or the multitude
          of the people, and in each rank.
        </p>
        <p>
          If a thousand horse, not counting the shooters, were to be ordered in
          one troop, then make it so that at least seven are ordered in the
          point and seven ranks in front of the banner. But if the troop is
          larger, you may divide the troop or put more in the point, and behind
          the banner accordingly also three or four ranks, according to how
          large the troop is, as stated above. And each of the rear ranks must
          have two armoured men (?) more, evenly one after the other, as it was
          begun from the point. Always the next rank behind the banner two more
          than by the banner, and then again the next rank two more than the one
          just in front of it. Do it thus from the beginning out to the rearmost
          rank. And according to the number of the ranks, so also the form; thus
          the mounted force gains a proper arrangement and shape. And if the
          rear ranks that are behind the banner cannot all be filled with
          nobles, because nobles are lacking, then take upright men-at-arms who
          are strongly mounted and have good harness. For where it is not also
          provided for behind the banner, it has a great fault and is not good.
          And when you have ordered those ranks too, then have the other
          remaining horsemen, who are at the back or at the rearmost ranks, also
          ordered side by side in ranks, in each rank two more, as stated above,
          as you will then see, it gains a proper shape; that is useful and
          looks well, and they do not get tangled up with one another, and when
          it comes to the matter they do not hinder one another either, and the
          troop gains a fine and fitting shape from the point to the back, ever
          broader, and does not get a long tail, which then looks quite
          shapeless when there is a long and unordered tail at the back of the
          troop.
        </p>
        <p>
          But if you have two hundred horse to order, put five in the point and
          four ranks with the banner.
        </p>
        <p>
          But if you have a hundred to order, put three in the point and also
          four ranks; then it is right. But make it alike further and further
          back, as stated above for the large troop; then it looks well and is
          good, etc.
        </p>
        <p>
          Where great princes, or he whom the matter concerns and who is captain
          of the war, were with you in the field, by no means let them be
          ordered into his (?) troop; rather assign good people to them in the
          formation, according to how many you have in the field and can spare
          from the formation for this; accordingly give him many or few, so that
          this same prince or lord, on whom so much depends, has his own retinue
          and troop with him. This prince or captain shall halt behind or close
          beside the great troop, with such advantage that he, with his men whom
          he has with him, can see into all the troops, when and how they charge
          and how they conduct themselves in battle; and if more troops than one
          were ordered on his side, that he keeps watch on them all; and if one
          or more of the troops wanted to charge in too soon or too slowly or
          not at the right place, where he saw how or where it was good or
          necessary, that he then sends to them, or, if it seemed necessary to
          him, comes to them himself and commands them and instructs them whom,
          where and how they should charge. But it shall always be agreed and
          settled with each troop and captain, where the lord or chief captain
          sends this one or that one of those he has with him, that he shall
          show and name to him the one or ones whom he would send to them, and
          that whatever is commanded or instructed through that one or those,
          they follow it and do it.
        </p>
        <p>
          This prevents any of the captains or troops from wanting to excuse
          himself, if he did wrong, by saying that he had not understood any
          better, or that someone had come and ordered him to do it, but he did
          not know who that was and had taken him for one sent by the chief lord
          or captain and told to do it, etc.
        </p>
        <p>
          The lord or chief captain shall also keep watch over the troops and
          the battle, and where he saw on his side, in the troop and the battle,
          lack or need, or that help was needed, where he could then avert it,
          he should set about it and do it; and where it seemed to him good or
          necessary, he might himself, with his retinue, who are always rested,
          move into the battle at the place where it seemed to him necessary and
          good, and give help to his own. And when it then seemed to him that
          things were in good order again, he might withdraw from the troop
          again with his men, skilfully and calmly. He might also leave some of
          them in the troop, if it seemed good to him, for he shall always also
          appoint some men with him, with a number who attend on each of them,
          so that if he commanded such a one to do something, to move into the
          battle with those ordered under him or to do other things, it would
          then be carried out thus by him.
        </p>
        <p>
          And when the lord or captain has thus withdrawn from the battle again,
          he shall again keep watch over his men and do as stated above.
        </p>
        <p>
          And in particular it is also necessary to keep watch whether any of
          those ordered to his troop wanted to take themselves out of the troop,
          or hang back (?), or shy away, or turn aside and not come into the
          battle, or wanted to flee, from which great mischief comes, so that
          the same lord or captain who keeps watch then sends to them, or
          himself moves to them or in front of them, and brings them back into
          the enemies.
        </p>
        <p>
          All this befits the chief, be he lord or field captain, to do, and it
          is good and useful. For in the troop and in battle everyone has so
          much fighting (?) on his own account and so much to deal with himself
          that no one can see, recognise or avert the need of the troop or of
          others, or what would be better. Therefore I do not approve of a
          captain ordering himself in the troop.
        </p>
        <p>
          But truly, it is a heavy burden (?) for a captain to take upon
          himself, whereby the lord himself does and handles such things. But he
          must above all have good people with him if he undertakes such a
          thing.
        </p>
        <p>
          It is also useful and good that this lord or captain has another
          banner with him, which is like the banner that is in the troop, and
          that it be wound round the lance and not flying. If it should come to
          this, as has often happened, that the one who has the banner is hurt,
          or the banner is torn from his hands by the enemies, or the horse
          under him is stabbed or falls, so that the banner goes down, then
          flight is at once at hand; so that then at once, when the lord or
          captain saw this, he would let that banner of his fly and move with it
          to his troop and prevent the flight of the friends.
        </p>
        <p>
          And although no one now uses all this, as stated above, or is
          accustomed to do it, it is nevertheless good and useful, and I have
          seen all of it in part, and in part heard the experienced judge it so,
          etc.
        </p>
        <p>
          Now I will show you how, with a small mounted force in a field, when
          you are chased by the enemies or you chase the enemies, you can make a
          formation very quickly in the chase and flight, if you have no
          formation and would like to have one, with the intention of achieving
          something good with it; then do it thus.
        </p>
        <p>
          Call one of your fellows to whom you want to entrust the shooters,
          that he move out and take the shooters with him, and call to the
          shooters that they attend to him; and if there are many shooters, you
          may give them two captains, and if they are not nobles (?), some or
          all of them, as long as they are otherwise capable, it does not
          matter. And you may say to the shooters’ captain whom you called
          first: move out and order N. to move up to you, and the two of you
          take the shooters to you and divide them so that each has a number.
          And if you are chasing, you may call to the shooters’ captains, both
          or one, and say: hang on to the enemies. Likewise, if you are being
          chased, you may say to him: stay at the rear, in part or entirely; and
          always send to the shooters three or four who are well mounted, with
          lances (?); they are useful with them, provided they are otherwise
          capable and experienced. Otherwise never leave the shooters in the
          troop, for they could achieve nothing there; they hinder themselves
          and others.
        </p>
        <p>
          Then call someone and entrust the pennon to him. If you have no
          pennon, put a hat or his scarf or glove on a lance; that is so that
          one keeps to the pennon or to the sign and gathers together and stays
          together.
        </p>
        <p>
          And say thus to the one to whom you have entrusted the pennon: summon
          and name to you nobles or men-at-arms whom you want to have with you,
          three or four on each side, according to how many people you have.
        </p>
        <p>
          Then call another one again and order him to move up in front of the
          pennon, and to call N. to him on each side; do this up to the point.
          Thus each one arranges himself without (?) trouble for you and very
          quickly. Then you may call to the rearmost, who are behind the pennon,
          that they place and order themselves in ranks behind the pennon, as
          you have been shown before with the large troop. And where you have a
          small mounted force, such as fifty, sixty horse or fewer, tell them
          that when they engage the enemies, as soon as each has come through
          the enemies, he should at once turn back into the enemies to the left
          side or hand, and strike into them and act as a good fellow, etc.
        </p>
        <p>
          For thereby, when one turns back into the enemies to the left side as
          soon as he gets past the enemy, he has nevertheless gained the enemy’s
          back, although he is on the enemy’s right side. With a small force
          that is the best turn. But with large troops it is not the best;
          rather to the right hand, for a large troop must turn all together.
          This is done thus by few people, for you cannot turn to the right hand
          towards the enemy as quickly as you do to the left hand.
        </p>
        <p>
          You can make this formation with a small mounted force very quickly
          while trotting along, so that you do not need to halt for it. And it
          will be reckoned to you as skill, as if you were very well instructed
          in doing these things. And I believe you will not see anyone else do
          it this way.
        </p>
        <p>
          When one wants to charge with the troops, the shooters shall halt
          beside their troop on the right side, a good stone’s throw away or
          further, and a little out ahead of their troop towards the enemies.
          And as soon as the troops are about to charge one another and almost
          touch each other, the shooters shall set in (?) behind the enemies’
          banner and charge, so that they push those who are behind the enemies’
          banner away from their banner, so that their arrangement may get the
          less help, and by yours who break through, those who were to follow
          their banner would be pushed away from their troop (?), and your side
          would suffer no harm from them. But as soon as the shooters had broken
          through crosswise, they shall at once turn back into the enemies and
          not undertake or linger until they could rally again, for that would
          be too slow, and before they had rallied, victory or flight would have
          happened on either side. And it would be good if the shooters turned
          into the enemies on the left side and towards the enemies’ banner and
          broke in there on that side, if they might throw the ranks by the
          banner into disorder and bring down the banner. But this is not done
          thus by anyone that I now know of, etc.
        </p>
        <p>
          Now I will advise you one thing: wherever you ride with a mounted
          force, be it small or large, do not let yourself think that you are so
          badly feared, or that the land is so peaceful, that no one would dare
          to do anything to you; but always have foresight and care for your
          affairs and make your formation as if you were awaiting the enemies,
          for no one knows future things, when adversity may be near him.
          Therefore despise nothing, for from contempt come shame and harm, and
          he is safest who keeps his affairs in mind and guards himself well,
          and he remains longest unshamed or unchallenged, as it is known that
          he is not found without formation. Friends often come upon one, and
          whether they are stronger or weaker, they still say: we would have
          beaten him before he got to his weapons. That is then a shameful
          speech, and it is prevented by his being in formation.
        </p>
        <p>
          And even if it is not necessary to ride in formation or to keep the
          formation, it is nevertheless good, when you have made the formation,
          that each one who is ordered stays near the troop and at hand, and
          when need arises, that someone is spotted and the cry is: into
          formation!, that then each does it quickly, as (?) he knows where he
          is to go and what is entrusted to him. Thereby no one breaks into
          another; whoever would gladly get in among them does not do it (?),
          since he knows that he will not catch (?) them without formation.
        </p>
        <p>
          Now I will instruct you further: where there are many people who are
          to be ordered, then for the captain who is to make the formation, and
          even if there were more than one, it cannot be done except with such
          preparation, for the captains cannot know everyone and arrange each
          according to his worth, as is fitting. Therefore one should first, in
          the lodging, take counsel and decide, and note down precisely how the
          formation is to be and what is to be entrusted to each and where each
          is to be ordered, writing them all down precisely by name. And when
          one comes into the field, the captain who is to organise the field has
          the list and [...] can take from it and order as has been decided;
          thus it goes quickly, etc.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>
          Letter to his son Frederick: the battle order of large armies (fols.
          111v–115v)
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
            note="fol. 111v"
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
            note="fol. 112r"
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
            note="fol. 112v"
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
            note="fol. 113r"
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
            note="fol. 113v"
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
            note="fol. 114r"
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
            note="fol. 114v"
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
            note="fol. 115r"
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
            note="fol. 115v"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Now I will further instruct you in one thing, various ways of
          organising the field and skills that were used in my time in Bohemia,
          in Poland and Prussia and lastly in Austria. But in the ways of this
          land it has never been used, nor has it been used or practised for
          fifty years in the lands I have named to you above, and I believe that
          few or none at all are alive now who have been present at such a
          formation and have seen it. I have not been present either and have
          not seen it, but in my time I heard a great deal about it from the old
          men. Therefore I will name each thing to you, what its name is, and
          tell the reason why it is so called, in case it ever came to it that
          you might do or not do such an arrangement, or take from it what seems
          good to you. But I have heard from the old men that a great many
          battles have been won through this formation and arrangement, and all
          and each of it seems good to me too, as you will hear. And even if not
          all the pieces are used, each is good on its own. But there must
          always be many people to handle and arrange it with, and for an
          appointed great battle it would be (?) the choicest (?). And even if
          you never use such things, it is still good for you in that, where
          such things are spoken of, you also know something to say about this
          usage and practice that not many people know or have heard of. Then
          people think you wiser and more practised than you are.
        </p>
        <p>
          First, where there are many people and great troops, the best thing in
          earnest and for battle is to make many troops and many charges against
          the enemy, but with such order that it does the enemies the most harm
          and wrecks and breaks up their arrangement and formation best and
          soonest.
        </p>
        <p>
          And you should always consider how you can best shield and protect
          your largest troop, and cause your adversary’s largest troop much
          unrest (?) and confusion before they touch your troop or engage with
          it. For on your largest troop lies your victory. And where that troop
          of yours stays upright, you have won. Therefore you should consider
          that troop of yours best of all and furnish it with good people,
          provide for it and arrange it.
        </p>
        <p>
          Now, if your troop is well provided with people, you cannot shield or
          protect it better than by considering and seeing to it that your
          adversary’s great troop, which is to engage your great troop, has much
          confusion and that many charges go against it before it touches your
          troop or engages with it, whereby they are thrown into disorder: those
          same confusions and charges against your enemies. Make and arrange it
          thus, etc.
        </p>
        <p>
          When you have ordered and arranged your formation and troops all
          according to your best judgement, then make separately these troops
          recorded below and arrange them thus.
        </p>
        <p>
          First, order first of all as many shooters of upright, bold people as
          you think are ordered in your enemies’ point. Order these shooters
          beside your point on the left side. And as soon as they see that the
          enemies’ troop is advancing to charge your troop and they have all
          lowered their lances, then these shooters just ordered shall at once
          gallop in towards your enemies’ point and on the enemies’ right side,
          alongside, under their lances, and shoot at them, and see if they
          could tear the lances out of the enemies’ fists or strike the lances
          down, so as to make them defenceless, and then at once gallop into
          their point and push and undertake to fight their way through them.
          Thereby the enemies’ point would be broken up and made defenceless,
          etc.
        </p>
        <p>
          These shooters are called the forlorn shooters, and their name is
          rightly so, for they face the greatest peril. They charge in front
          against the enemies with their point, and the friends with their
          charge press upon their backs, so that they must stand in no small
          danger in front and behind (?) between the two troops, etc.
        </p>
        <p>
          But make a formation and troop thus: take good, upright fellows,
          twenty, thirty, forty, fewer or more, according to how many or few
          people you have, who all have lances. Order them in ranks, in each
          rank first of all as many as you think are ordered in your enemies’
          point, by your shooters on the left side, or beside your point on the
          right hand, or behind the banner beside the troop. But whatever you
          order separately beside your troop, press (?) it so close to it and
          into one line (?) that your enemies cannot notice that anything is
          ordered against them at that end. And command those just mentioned
          that, as soon as the forlorn shooters have charged, as stated above,
          these then at once gallop towards the enemies’ point and charge into
          the point beside the enemies on the left side, and push into the
          enemies’ point after the aforementioned forlorn shooters, their
          fellows, for the comfort and help of their aforementioned fellows.
          These ordered groups are called those who ride in under the shield,
          for their charge falls on the enemy on the left side, where the shield
          hangs and no weapon can well protect (?) against them; but much good
          can come of it to your side and harm to your adversary.
        </p>
        <p>
          And it would be far better if the aforementioned forlorn shooters all
          had hand guns and knew how to handle them and with good judgement
          fired at the enemies’ points. You can note that whatever they hit (?),
          man or horse, would go down, and without doubt your adversary’s point
          would be broken up by it. But such an arrangement must be kept very
          secret, so that neither the enemy nor anyone else learns of it.
        </p>
        <p>
          Now you have yet another troop to order, to charge in among your
          enemies, clashing with their point, before your enemies touch your
          troop, so that you thus
        </p>
        <p>
          Order thirty, forty, fifty or a hundred, all according to how many
          people you have, and they must also be good fellows, all with lances,
          on the right side of your troop. Likewise, if you wish and judge that
          it is necessary, you may also order as many, fewer or more on the left
          side of your troop for the purpose, as you will learn hereafter.
        </p>
        <p>
          First, that those whom you have ordered on the right side of your
          troop engage your adversary’s points at once, close behind (?) those
          who have ridden in under the shield as stated above, and then follow
          the others into the enemies’ troop, as said before. Then without doubt
          your enemy, in their arrangement, has become quite soft and shattered
          by your manifold charges, and after that your troop can push through
          them very easily. But your troop shall at once follow those whom I
          have just named and engage the enemy.
        </p>
        <p>
          And the others whom you have ordered on the left side of your troop,
          that they then engage the adversary’s shooters; thereby they drive the
          enemies’ shooters away from your troop, so that your troop is harmed
          all the less by them and stays all the more whole, etc.
        </p>
        <p>
          You must also give each captain and formation instructions and tell
          each separately what he is to do and carry out.
        </p>
        <p>
          These two ordered groups, one on each side, are called wings or
          flights, for they are on both sides of the troop, and at their
          appointed time they move off, or fly away, from their troop to the
          side and do what they are ordered to do; that is why they were given
          the name, the wings or the flights.
        </p>
        <p>
          And if you fear that your adversary is also prepared and ordered with
          forlorn shooters, or with those who ride in under the shield, or with
          the wings, to use against you, then order as many more troops of the
          three named ordered groups (?), as stated above, so that wherever such
          ordered groups of your adversary wanted to make an attempt against
          your troop, just as you are to do, as I have set out for you before,
          you have then likewise sent their number against them, to hinder them
          in their undertaking against your troop; thereby you have stopped your
          adversary’s undertaking, and your formation would go forward none the
          less, etc.
        </p>
        <p>
          But you must speak very precisely and sensibly with your men ordered
          in such named troops, and give them instruction and praise (?) their
          task and order, to what honour and fame it would redound to them; that
          gives heart and spirit, etc.
        </p>
        <p>
          And I firmly hold that these orders, all and each, are good and serve
          victory, for where there are many ordered troops, many people must
          also fight; for where there are great troops and battles, there is
          winning and losing, and in such troops there always remain many
          people, none of whom does any fighting and who never receive a blow
          either; therefore the battle must always be won by those who are at
          the front and at the edge and also in the encounter; they must
          accomplish it.
        </p>
        <p>
          From all this, and from what you will yet see where you are, you have
          to read and take what is good and serves for these things (?). From
          this instruction of mine you may also the sooner pay attention to and
          understand what you see from now on, and you have to consider wherein,
          in such matters, my instruction is good to follow, to be reduced or to
          be added to, etc.
        </p>
        <p>
          I hold that down there in the land where you are you will well
          perceive and learn to practise the skill and courtly speech of how to
          organise the field, and also how to give the people honour (?) and
          comforting words.
        </p>
        <p>
          For when the field has been organised, or when one halts before the
          enemy and wants to engage them, it is proper that bold and comforting
          words be spoken to everyone by a captain, and also that the captain of
          each company praise and honour his cause highly, all and each
          according to the circumstances.
        </p>
        <p>
          And when one intends to come to grips with the enemy and to fight, a
          captain shall call out to his troop such words or similar comforting
          ones:
        </p>
        <p>
          Dear lords and friends, etc. I trust in Almighty God and have no doubt
          at all that the Almighty will give us grace and victory against our
          enemies, for I see so many high-born noble princes, counts, lords,
          knights and men-at-arms of such honourable, upright, bold and valiant
          spirit that I see without worry that each will not spare his body
          against the enemy but fight honourably, whereby the victory will be
          ours (?). May Almighty God help us to it; and let us charge our
          enemies honourably and gallop into them with free spirit and push
          through them and make them soft (?) and cowardly (?), etc.
        </p>
        <p>
          Now I want to instruct you in one more thing, which is especially
          fitting, useful and good for disposing a large and a small troop
          against the enemy, and it is not good that many people know of it. I
          have also revealed it to no one but now to Hans, your brother, who has
          written it down for you, as you see, etc.
        </p>
        <p>
          And it is this: you know that every troop, on horse and on foot, is
          quite unprovided for and unguarded at the rear, and the least worthy
          of all are always at the rear of the troop.
        </p>
        <p>
          Therefore, when you are in the field at an action, or are a captain of
          the action, and can have a troop ordered, however few they were,
          provided there were good men ordered in it, so that when the encounter
          has taken place at the front with the troop, and the shooters have
          also engaged, and the troops are mixed into one another, the troop
          that you have ordered for this would then charge into the enemies’
          troop from behind; that is terrifying to the enemies and makes them
          quite disordered and confused, for one finds them there at the rear
          without defence and so soon puts them to flight. If you cannot hide
          that troop of yours, then have it placed behind your great troop until
          the charges have taken place, so that it then at once charges from
          behind into the enemies’ troop with a great cry, as you are to
          instruct it to call out according to the cry of your prince or land,
          as stated above.
        </p>
        <p>
          And if you also fear that such a thing as has just been described
          might happen at the rear of your troop, then make another formation
          behind your troop with points and ranks, so that, if a formation
          wanted to charge into your troop from behind, this one that you have
          now arranged and ordered would watch for it, and when it became aware
          of that one about to charge into them from behind, it would then turn
          with its point and formation against it and engage. Thereby the
          adversary’s undertaking against you is also broken in this way.
        </p>
        <p>
          For all these troops and arrangements described above there must be
          many people, but (?) it could also be made and done with few in each
          troop, but hard on those who were ordered to it.
        </p>
        <p>
          Thereupon ask that each one pray five Paternosters and five Ave Marias
          and a Creed to the praise and honour of the Almighty in his holy
          passion, by which he redeemed us from our great enemy, so that we do
          not forget such great grace of his either, and with it pray that he
          may grant us honourable victory against this enemy of ours, etc. Pray
          and offer (?).
        </p>
        <p>
          In my youth I also often heard the old men who had seen wars and were
          practised in them speak of it, that it would be good to make yet
          another formation of good men with points and ranks behind the mounted
          force and troop or pennon, so that if the enemies broke through the
          friends’ troop, they would first have to come back into arrangement
          and formation, which would then be troubled by a new charge.
        </p>
        <p>
          Moreover, because of the rearmost arrangement no one could take flight
          out of your friends’ great troop, but this formation would turn them
          back; and they held that it was good, etc.
        </p>
        <p>
          And I was present when such an arrangement was made, but on that
          occasion no battle took place.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>
          Letter to his son Frederick: advice against hunger and thirst (fols.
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
            note="fol. 116r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          When you expect that you must ride day and night, do not let yourself
          be found without bread to take with you, however little of it there
          is, so that you may relieve the hunger of yourself and your
          men-at-arms, for hunger makes you sick and powerless.
        </p>
        <p>
          If you are thirsty in the field, drink your urine, but let the first
          of the urine run off and drink the rest; that is healthy and keeps up
          your strength. But drinking water, wine or beer in the field weakens
          greatly and provokes more drinking.
        </p>
        <p>
          If you want to ride for a day or a night, toast slices of bread, as
          many as you want, and cut (?) them while still warm into a bowl and
          pour brandy over them, and eat two, three or four slices of the bread,
          as many as seems good to you; that keeps your stomach in order, so
          that for a whole day you are not hungry, or very little. But do not
          drink the brandy; rather eat it (?) as stated above.
        </p>
        <p>
          If you eat a nutmeg whole, it gives you much strength and strengthens
          your stomach, and also keeps you from hunger (?).
        </p>
        <p>
          Cubebs strengthen the head and protect it from dizziness; they also
          help against loss of strength, if one had lost it from weariness.
        </p>
        <p>
          Therefore do not let yourself be found without nutmeg and cubebs, but
          have them with you; then you will find that they can be of use to you.
        </p>
        <p>Garlic also wards off thirst and the immoderate heat, etc.</p>
        <p>
          A small piece of the root <i>Berchtumb</i> (?) taken into the mouth
          wards off and helps against heartburn, that is certain and true; it is
          also for thirst.
        </p>
      </Col>
    </Row>
  </>
)
