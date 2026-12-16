import { Col, Row } from 'reactstrap'
import React from 'react'
import Link from 'next/link'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { ImageWithTitle } from '../../../ImageWithTitle/ImageWithTitle'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const FilipaSeldeneckaSpisyOSikovaniVojsk = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="filipa-seldenecka-spisy-o-sikovani-vojsk" />
        <h4>
          Filipa Seldenecka spisy o šikování vojsk z konce 15. století
          <OdkazNaClanek id="filipa-seldenecka-spisy-o-sikovani-vojsk" />
        </h4>
        <p>
          Za Seldeneckovým řádem vozovým jsou v kodexu Cod. Durlach 18 zapsány
          další vojenské texty. Na listech 87v–91r je řád a přísahy švýcarských
          spříseženců, na listech 91v–93v obecná přísaha, kterou knížata, páni a
          města dávají přísahat svým pacholkům (obojí přeloženo{' '}
          <Link href="/nemecke-vojenske-rady-a-spisy#rad-a-prisahy-svycarskych-sprisezencu">
            výše
          </Link>
          ), na listech 94r–96r řád pěších pacholků k polní bitvě se třemi
          nákresy a na listech 101r–116r list Filipa ze Seldenecku synovi
          Fridrichovi o tom, jak uspořádat vojsko v poli. Listy 96v–100v a
          116v–122v zůstaly prázdné, od listu 123r následují obrázky k
          Vegetiovi.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/structure/1609781"
          />
          <Qt publication={PUBLICATIONS.KDIH} /> Zde je přeložen řád pěších
          pacholků a celý list Fridrichovi. Kurt Neubauer, který Seldeneckovu
          „válečnou knihu“ kriticky vydal, list dělí na dvě stati, uspořádání
          jízdy v poli (listy 101r–111r) a řád pro velká vojska a bitvy (listy
          111v–116r).
          <Qt publication={PUBLICATIONS.MRFH} />
        </p>
        <p>
          Toman soudil, že tyto stati vepsal na prázdná místa pro své syny sám
          Seldeneck jako starý muž, a otiskl z nich jen vozový řád.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:93623095-6ff0-44b0-b4cd-e22e76c52925"
          />{' '}
          Na listu 111v ale Seldeneck o šikování užívaném za jeho časů v
          Čechách, Polsku, Prusku a Rakousku píše, že u něj sám nebyl a zná je z
          vyprávění starých, a na listu 115v vzpomíná, co v mládí slýchal od
          starých válečníků, a dodává, že byl u jednoho takového uspořádání, k
          bitvě však tehdy nedošlo. Max Jähns rozeznal za vozovým řádem nejprve
          úhlednou ruku písaře, který zapsal i švýcarský řád, a potom hrubší
          ruku, podle něj nejspíš samotného majitele, jejíž zápisy dělily dlouhé
          přestávky. Švýcarský řád a přísahu pacholků pokládal stejně jako
          vozový řád spíše za převzaté texty, řád pěších a list synovi za
          nepochybně Seldeneckovy a poslední z nich kladl nejpozději do roku
          1480.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/324/mode/1up"
            note="Str. 324–325"
          />{' '}
          Neubauer připsal zápisy na listech 91v–116r Seldeneckovu nejstaršímu
          synu Hansovi, který je podle něj psal podle otcova diktátu nebo
          konceptu. Opírá se o větu na listu 114v, že otec svou radu nikomu
          nesvěřil kromě Hanse, bratra Fridrichova, „der dirs geschriben hott,
          als du siechst“.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/21/"
            note="Str. 17–18"
          />{' '}
          Novější popis rukopisu tuto ruku přebírá, odkaz na list 114v však
          podle něj nelze ověřit.
          <Qt publication={PUBLICATIONS.KDIH} /> Věta na listu 114v v rukopisu
          stojí, viz přepis níže.
        </p>
        <p>
          Neubauer klade řád pěších nejspíše do let 1487–1490, jistě do let
          1485–1493.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/53/"
            note="Str. 49"
          />{' '}
          List Fridrichovi podle něj vznikl před rokem 1494: Fridrich byl tehdy
          v „nyder lanndt“, tedy v burgundském Nizozemí, a otec mu za polní
          pokřik radí „Burgund“.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/54/"
            note="Str. 50"
          />{' '}
          Celou knihu datuje do let 1480–1493.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/62/"
            note="Str. 58"
          />{' '}
          Vodoznak papíru podle novějšího popisu ukazuje na poslední čtvrtinu
          15. století.
          <Qt publication={PUBLICATIONS.KDIH} />
        </p>
        <p>
          Řád pěších popisuje čtverhranný šik, šik obrácený na dvě strany, šik
          opřený o překážku v terénu a pochodový šik, z něhož se při poplachu
          udělá bitevní. Jähns na listu 94r četl „Zihen 1000 knecht“ a šik
          vykládal jako obdélník čtyřikrát širší než hluboký.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/325/mode/1up"
            note="Str. 325–326"
          />{' '}
          V rukopisu stojí „zehen tausent“, tedy deset tisíc pacholků po stu v
          řadě, jak upozornil už Hermann Escher.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/52/"
            note="Str. 48"
          />{' '}
          V listu Fridrichovi Seldeneck nejprve vykládá, jak se v jeho zemi
          „bestellen ein feld“, tedy jak se řadí jízda kolem korouhve do klínu,
          kam patří střelci a pacholíci, jak se jede, jak se nepřítel prohlíží,
          jak se útočí, pronásleduje a dělí kořist. Ve druhé stati popisuje
          šikování velkých vojsk, jak je za jeho časů užívali v Čechách, Polsku
          a Prusku a naposledy v Rakousku, a na konci připojuje rady, jak v poli
          zahnat hlad a žízeň.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/328/mode/1up"
            note="Str. 328–333"
          />
        </p>
        <p>
          Poznámky k přepisu a překladu: Text přepisuji z digitalizátu rukopisu.
          Zkratky rozepisuji, pravopis ponechávám podle rukopisu, jen <i>u</i> a{' '}
          <i>v</i>, <i>i</i> a <i>j</i> píšu podle výslovnosti, velká písmena a
          interpunkci upravuji. Oblouček, kterým písař odlišuje <i>u</i> od{' '}
          <i>n</i>, nepřepisuji. Sporná čtení jsem ověřoval podle Neubauerovy
          edice. Nejistá čtení označuji [?], nečitelná místa [...], písmena
          doplněná podle smyslu jsou v hranatých závorkách. Vpisky nad řádkem a
          na okraji vkládám do textu, škrty vynechávám. Dlouhé odstavce řádu
          pěších na listech 94r–94v dělím podle smyslu.
          <br />
          Slovo <Cit>spies</Cit> (<i>spis</i>) znamená kopí i kopiníka,{' '}
          <Cit>helmparten</Cit> halapartny i halapartníky, <Cit>schuczen</Cit>{' '}
          jsou střelci, <Cit>glitt</Cit> (<i>glid, gelit</i>) řada šiku,{' '}
          <Cit>banner</Cit> (<i>panier</i>) korouhev, <Cit>felen</Cit> (
          <i>fenlein</i>) praporec a <Cit>hauff</Cit> houf.{' '}
          <Cit>Gefirde ordenung</Cit> překládám jako čtverhranný šik,{' '}
          <Cit>veltgeschucz</Cit> jako polní dělo a <Cit>reysiger zewck</Cit>{' '}
          jako jízdu. <Cit>Spicz</Cit> je hrot šiku jízdy, tedy první řada a
          řady před korouhví, <Cit>knaben</Cit> jsou pacholíci, kteří jezdí s
          jezdci, a <Cit>verlorn schuczen</Cit> ztracení střelci, jejichž jméno
          Seldeneck vysvětluje na listu 112v. Pokřik a hesla na listu 104r
          ponechávám v originále, stejně jako názvy <i>rennfelein</i>,{' '}
          <i>brennfelein</i>, <i>örtterer</i>, <i>renn kue</i>, <i>stern</i>,{' '}
          <i>flug</i> a <i>Berchtumb</i>, pro které nemám jistý překlad.
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>

    <Row>
      <Col>
        <h5>Řád pěších pacholků k polní bitvě (listy 94r–96r)</h5>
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
            note="List 94r"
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
            note="List 94v"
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
            note="List 95r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Nyní chci já, Filip ze Seldenecku, svým synům a dědicům pro
          připomenutí a k jejich zlepšení sepsat řád pěších pacholků k polní
          bitvě na rovném nebo širém poli, jak jej udělat s jízdou i pěšími, a
          pěší pacholci se mají chovat tak, jak stojí dále.
        </p>
        <p>
          Item čtverhranný šik má být takto: Je-li v poli deset tisíc pacholků,
          patří se dát sto mužů do jedné řady, o jednoho méně nebo více, neboť v
          řadě má být vždy lichý počet. Má-li se pak mnoho střelců, lze postavit
          napůl kopiníky a napůl střelce vedle sebe, avšak střelce na levou
          stranu. Není-li však střelců tolik jako kopiníků, lze je zúžit a
          udělat tolik řad, kolik lze, a střelce z kuší nebo z luků mezi ně
          vmísit, nebo je dát samotné doprostřed. A když se to stane, má se
          korouhev a praporce dát doprostřed a jeden praporec do předvoje na
          desátou řadu, v zadním voji také tak, a před korouhev tři řady s
          halapartnami a také tři za ni, a na stranu střelců křídlo s kopiníky,
          osm řad po pěti, jako past, ke korouhvím na krátké zbraně (?). A potom
          zbylé halapartníky rozdělit vždy na druhou nebo třetí řadu, podle
          toho, kolik jich je, mnoho nebo málo, mezi kopiníky a střelce, až
          budou všichni rozděleni a vyrovnáni. Tak je šik uzavřen.
        </p>
        <p>
          Není-li však tolik střelců, má se šik udělat celý z kopiníků a
          halapartníků, jak stojí výše, a ze střelců udělat dva houfy a jeden
          houf postavit vpředu na levou stranu vedle kopiníků a vzadu druhou
          část na pravou stranu. Kdyby chtěli napadnout zadní houf, aby se už
          nemuselo obracet, jsou střelci vždy na levé straně. A kopí mají být
          stále vztyčená, dokud se nevidí, odkud je chtějí napadnout. A když je
          napadnou vpředu na houfu, sklopí kopí před korouhví a zadní mají kopí
          držet vztyčená a zůstat stát. A když je pak napadnou vzadu, obrátí se,
          zadní kopí se sklopí a přední kopí se zase zvednou.
        </p>
        <p>
          Má-li se pak polní dělo a chce-li se vézt skrytě, musí se vézt v šiku
          uprostřed před korouhví; to se mi také zdá nejlepší. Nechce-li se však
          dělo vézt skrytě, má být také na straně střelců.
        </p>
        <p>
          Je-li tam pak jízda, ta se dokáže sama dobře seřadit podle toho, jaké
          je pole nebo místo, a šik vždy zachovat.
        </p>
        <p>
          Ať je lidu méně nebo více, mají hejtmani vždy spočítat počet, aby
          věděli, jak s řadami v šiku vyjít, aby jej mohli uzavřít.
        </p>
        <p>
          Dále chci krátkým popisem a obrazci ukázat, jak se má šik pěších
          pacholků udělat a uspořádat. Kopiníci a halapartníci mají být
          rozděleni promíšeně, jak je o tom výše přesně napsáno.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={6}
        src="seldeneck/durlach18-95r.jpg"
        width={1000}
        height={1000}
        title={<>Nákres na listu 95r</>}
        href="seldeneck/durlach18-95r.jpg"
      />
      <Col md={6}>
        <p>
          Nákres na listu 95r: vlevo nahoře střelci (<i>schuczen</i>), uprostřed
          nahoře a dole praporec (<i>felen</i>), nad korouhví a pod ní po třech
          řadách halapartníků (<i>helmparten</i>), vedle korouhve (<i>banner</i>
          ) po dvou kroužcích se zkratkou praporce, vlevo a vpravo od korouhve
          křídlo s kopiníky (<i>flugel mit spiessen</i>), vpravo dole střelci (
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
            note="List 95v"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Má-li pěší lid v poli výhodu, ať je to voda, příkop, vrch nebo les, má
          svůj šik udělat takto: kopiníky na pravou stranu a střelce na levou
          stranu, tak dlouhé, jak dlouhý je šik, a na straně střelců proti
          korouhvi křídlo s kopiníky na nejkratší zbraň (?), jak stojí šik, aby
          se mohli vždy obrátit a krýt své střelce kopími.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={6}
        src="seldeneck/durlach18-95v.jpg"
        width={1000}
        height={905}
        title={<>Nákres na listu 95v</>}
        href="seldeneck/durlach18-95v.jpg"
      />
      <Col md={6}>
        <p>
          Nákres na listu 95v: nahoře nad sloupci střelci (<i>schuczen</i>) a
          kopiníci (<i>spis</i>), vlevo křídlo s kopiníky (
          <i>flugell mit spiessen</i>), uprostřed korouhev (<i>banner</i>) mezi
          čtyřmi prázdnými kroužky, vpravo nahoře a dole halapartníci (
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
            note="List 96r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Když pěší pacholci táhnou v šiku, musí podle toho, kolik jich je,
          udělat řady: je-li jich pět set, udělej pět pacholků do jedné řady.
          Je-li jich však tisíc, udělej a uspořádej devět nebo jedenáct pacholků
          do jedné řady. A podle toho, kolik jich je, a také podle toho, jaké je
          pole nebo cesta, se musí udělat šik a pochod. A střelci mají být
          rozděleni, polovina úplně vpředu, druhá polovina úplně vzadu, a za
          přední střelce polovina kopiníků a potom halapartníci a korouhev a
          praporce uprostřed halapartníků, potom druhá polovina kopiníků a
          nakonec opět střelci. A když nastane poplach, mají se ty dvě části
          kopiníků vést vedle sebe a halapartníky s korouhví vsunout doprostřed
          mezi ně, a přední střelce mají také podržet vpředu a postavit na levou
          stranu, zadní střelce také tak. A tak je šik udělán přímo z pochodu,
          jak stojí výše.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={6}
        src="seldeneck/durlach18-96r.jpg"
        width={1000}
        height={313}
        title={<>Nákres na listu 96r</>}
        href="seldeneck/durlach18-96r.jpg"
      />
      <Col md={6}>
        <p>
          Nákres na listu 96r, pochodový šik: střelci (<i>schuczen</i>),
          kopiníci (<i>spis</i>), halapartníci (<i>helmparth</i>), mezi
          halapartníky nakreslená korouhev, halapartníci, kopiníci, střelci.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>
          List synovi Fridrichovi: uspořádání jízdy v poli (listy 101r–111r)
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
            note="List 101r"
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
            note="List 101v"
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
            note="List 102r"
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
            note="List 102v"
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
            note="List 103r"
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
            note="List 103v"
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
            note="List 104r"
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
            note="List 104v"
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
            note="List 105r"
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
            note="List 105v"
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
            note="List 106r"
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
            note="List 106v"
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
            note="List 107r"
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
            note="List 107v"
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
            note="List 108r"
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
            note="List 108v"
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
            note="List 109r"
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
            note="List 109v"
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
            note="List 110r"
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
            note="List 110v"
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
            note="List 111r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Fridrichu ze Seldenecku, poněvadž jsi napsal svému bratrovi a žádal
          ode mne jako od svého otce poučení, že potřebuješ vědět, jak uspořádat
          pole, a především, získá-li se kořist, komu nejlepší kůň, meč a zbroj,
          také s jakými slovy praporec, také komu je nejpatřičnější svěřit pole,
          a co se má tovaryšům říci nejprve a potom, společně nebo jednotlivě, a
          na koho mají dbát, a čeho se má také každý držet, a s jakými slovy se
          má to vše nejvhodněji učinit, o tom bys ode mne nejraději dostal
          poučení. Ten lístek mi tvůj bratr dal přečíst. Porozuměl jsem mu a měl
          bych radost, kdybych tebe i tvé sourozence, každého zvlášť, mohl učit
          a dát vám poučení, které by vám dobře slušelo konat a z něhož byste
          získali mnoho cti a užitku, a abyste takovou milost od Boha a návod,
          co by vám dobře slušelo, měli ode mne, a ne od nikoho jiného, kdo by
          vám to učinil a chtěl být proslaven, že vás to naučil, a také od vás
          za to mít díky. K tomu bych vám byl zavázán a povinen to učinit, a
          chci ti proto na tuto tvou otázku, pokud o tom vím, dát odpověď a
          výklad. A nejprve, jak píšeš, jak se má uspořádat pole, tě chci
          poučit, jak je to v těchto zemích zvykem. Ale jak je to u tebe v
          Nizozemí, hůře nebo lépe, to máš sám vidět, a co je třeba pokládat za
          nejlepší, a podle toho se řídit.
        </p>
        <p>
          Nejprve, když voj celý (?) přijde do pole, připadne-li pak tobě
          uspořádat pole, je první řeč: Milí páni, přátelé a tovaryši atd.,
          přistupte sem, nechte všechny pacholíky vyjet a odjet na jedno místo.
          A chceš-li, aby také pacholci vyjeli zvlášť, máš o to také požádat. A
          jsou-li tam v houfu čestní lidé, kteří jsou ke službě způsobilí, musí
          se začít dvornými řečmi, čehož by jinak vůči lidem ze země a dvorské
          čeledi nebylo tolik třeba; a dá-li se očekávat, že se proti nepřátelům
          bude něco podnikat, musí se to dvorně oznámit, a obě právě zmíněné
          věci takto:
        </p>
        <p>
          Milí páni, přátelé a tovaryši atd. Připadne nám táhnout nějakým místem
          nebo zemí nebo se nějakou chvíli zdržet, kde se dá očekávat, že nás
          nepřátelé obhlédnou a že s nimi budeme mít co do činění.
        </p>
        <p>
          Nebo kdyby nic z toho nebylo, anebo se má táhnout zemí nebo místem,
          které je nebezpečné, a ty bys přece chtěl z opatrnosti udělat a
          uspořádat šik, můžeš říci důvod: Milí páni a přátelé, poněvadž máme v
          úmyslu jet na nějaké místo nebo do nějakého kraje, bylo by dobré,
          abychom měli svůj šik a drželi ho. Neboť tudy jezdí i jiní lidé; kdyby
          na nás někdo narazil, aby nás nenašel bez šiku a neuspořádané, čímž
          bychom byli k hanbě nebo k posměchu. Abych tomu předešel nebo se před
          tím uchránil, chci udělat šik.
        </p>
        <p>
          Proto, milí páni a přátelé, prosím vás jménem svého milostivého pána,
          aby ten, komu bude něco svěřeno, to ochotně učinil a přijal. To můj
          milostivý pán každému podle jeho stavu odplatí, oplatí a milostivě
          uzná, a já sám za sebe to ochotně odsloužím.
        </p>
        <p>
          A když jsi takovou řeč pronesl, můžeš s další řečí chvíli posečkat,
          zda by někdo chtěl na tuto tvou řeč odpovědět, v tom smyslu nebo jinak
          podobně: Jsme tu a chceme dělat, co je dobré atd.
        </p>
        <p>
          A myslíš-li, že by v houfu byli takoví, kdo by spolu mohli mít něco
          zlého, řekni: Milí páni, přátelé a tovaryši atd. Poněvadž očekáváme,
          že budeme proti nepřátelům něco podnikat, má-li pak někdo s někým něco
          ve zlém, prosím ty, aby to nechali v dobrém být a nepodnikali proti
          sobě nic nevraživého, dokud nebude každý z nich zase v bezpečí,
          abychom jeden druhého neobtěžovali a tím nepotěšili své nepřátele, a
          také by tím mohl být náš záměr rozvrácen. Kdo by to však nechtěl
          učinit, čemuž nevěřím, ať to přece teď dá najevo, aby se podle toho
          dalo řídit a jednat. Ať na to ti, kdo by měli proti sobě nevoli,
          odpovědí, nebo ne, máš se podle toho řídit a jednat. Potom přistup k
          uspořádání a udělej svůj šik.
        </p>
        <p>
          A pak tomu, komu chceš dát a svěřit korouhev a kdo se ti k tomu zdá
          způsobilý, řekni takto nebo podobně: Milostivý nebo milý N., svěřuji
          vám korouhev a prosím vás, abyste vyjeli, a já vedle vás a před vás
          seřadím, jak se sluší.
        </p>
        <p>
          A kdyby se ten nebo jiný, komu by bylo svěřeno něco podobného,
          dvornými slovy zdráhal to přijmout, takto: Najdeš tu mnoho poctivých a
          dobrých lidí, kteří jsou toho hodnější a způsobilejší než já, tomu to
          račiž svěřit atd.
        </p>
        <p>
          Na to odpověz takovými nebo podobnými dvornými řečmi: Milý N.,
          nezdráhejte se to učinit, neboť korouhev je u vás nepochybně dobře
          opatřena atd.
        </p>
        <p>
          A chceš-li mu korouhev dát hned, můžeš. Chceš-li si ji však ponechat,
          dokud nebude pole uspořádáno, také to ujde. Ale kde je velký voj,
          sluší se dát mu korouhev ihned; lze ji také nechat vlát nebo ji nechat
          ovinutou kolem kopí, jak se to podle doby každému zdá dobré atd.
        </p>
        <p>
          A je-li ten, kdo má korouhev, tak vysoko postavený nebo té cti hoden,
          že mu chceš korouhev sám dát do ruky, učiň to takovými dvornými slovy:
          Vezměte tuto korouhev. Bůh vám i nám všem při ní rač dát mnoho štěstí,
          cti a vítězství atd.
        </p>
        <p>
          Takovou korouhev můžeš tomu, komu je nebo bude svěřena, dát sám, nebo
          to nařídit udělat někomu ze svých nebo někomu jinému, podle toho, jaké
          cti je ta osoba hodna nebo co jí přeješ.
        </p>
        <p>
          Potom zavolej jednoho po druhém, každého jeho jménem: N., přistup ke
          korouhvi nejblíže na pravé straně. N., přistup po něm na pravou
          stranu. N., přistup po něm na pravou stranu.
        </p>
        <p>
          A potom: N., přistup ke korouhvi nejblíže na levou stranu. A opět: N.,
          přistup po něm na levou stranu korouhve. To dělej (?), dokud nenaplníš
          počet na každé straně korouhve v téže řadě atd.
        </p>
        <p>
          Potom řekni jednomu, aby přistoupil před korouhev, a vedle něho na
          obou stranách také jeho počet, jak jsi byl poučen právě výše. To dělej
          dál a dál až do hrotu.
        </p>
        <p>
          A je-li v poli kníže, který nemá nebo nechce mít žádné velení, toho
          seřaď nejblíže za korouhev a vedle něho ať jsou v řadě o dva více než
          u korouhve, a za ním také jedna nebo dvě řady, podle toho, máš-li
          mnoho nebo málo lidí.
        </p>
        <p>
          Potom, je-li tam <i>rennfelein</i> nebo <i>brennfelein</i> nebo další
          houfky, seřaď z nich nejprve největší houf, každému podle jeho počtu,
          nebo zařiď, aby byly seřazeny tak, jak stojí výše atd.
        </p>
        <p>
          Potom zavolej toho nebo ty, jimž chceš svěřit střelce, a mají-li tito
          všichni se svými pacholky kopí, to nevadí, nýbrž je to dobré. A řekni
          jim takto: Milý N., svěřuji vám hejtmanství nad střelci, a rozdělte
          střelce na dvě nebo tři části nebo houfy a každé části dejte hejtmana,
          abyste, kdybych jedné části potřeboval a poslal pro ni k vám, mi ten
          počet mohli tím rychleji poslat atd.
        </p>
        <p>
          Potom dej i pacholíkům zvláštního hejtmana, dva, tři nebo více, s
          rozkazem: kdyby došlo k věci a ke střetnutí a bitvě, aby se drželi
          úplně vzadu za houfem a dávali pozor, zda by někdo z přátel nebyl ve
          střetnutí sražen kopím nebo jinak nepřišel o koně, aby mu pomohli na
          koně pacholíka, který je u něho, aby se mohl zase vrátit k boji a do
          bitvy a přijít přátelům na pomoc; a pacholíkům také přikaž, aby dbali
          na hejtmany a neodcházeli od nich atd.
        </p>
        <p>
          A z takových hejtmanů pacholíků má být alespoň jeden urozený a několik
          pacholků, kteří už takové věci dříve víckrát viděli. Nejsou-li pro
          svou výzbroj nebo pro stáří příliš vážení, na tom místě to nevadí, k
          tomu jsou přece dobří. Neboť velmi často se stává, že pacholíci
          způsobí útěk, kde u nich nejsou zkušení hejtmani atd.
        </p>
        <p>
          Když jsi takto pole celé uspořádal a každého postavil podle své
          libosti nebo jak je ukázáno výše, řekni pak všem, aby se zase
          přiblížili k tobě, a to takto: Milí páni atd., pojďte všichni sem a
          každý dávej pozor na svého koně, aby nikdo druhému neublížil atd.
        </p>
        <p>
          A promluv pak nahlas opět takto: Milí páni a přátelé a N. atd., máme v
          úmyslu něco proti nepříteli podniknout nebo vykonat, nebo potáhneme
          nepřátelskou zemí, anebo kolem městeček nepřátel nebo těch, kdo nám
          nepřejí nic dobrého, nebo se na nějakou chvíli někde zastavíme nebo
          zdržíme. Proto se dá očekávat, že nás nepřátelé obhlédnou a snad s
          námi budou něco podnikat, nebo se snad pokusí nám uškodit nebo se s
          námi bít. Podle toho, jak se ti pak věci zdají být před očima, máš
          tomu přizpůsobit slova a tak mluvit atd.
        </p>
        <p>
          Proto, milí páni a přátelé atd., prosím vás všechny i každého, abyste
          byli tiší a poslušní a každý aby dával pozor a hleděl na hejtmana, k
          němuž je přidělen, co vám nařídí dělat, a nikdo aby nic zvlášť sám od
          sebe nepodnikal, nečinil ani nedělal. Kdyby však někdo nad to sám od
          sebe bez rozkazu svého nebo nejvyššího hejtmana něco podnikl, i kdyby
          se mu to dobře podařilo, přesto se má mít za to, že jednal zle a
          neprávem atd.
        </p>
        <p>
          Potom, je-li houf nebo lidí mnoho a z mnoha krajů, je dobře třeba
          uvážit, že ne každý zná druhého, a tak je třeba označit se znamením a
          udělat heslo. Proto se má mluvit a jednat takto:
        </p>
        <p>
          Milí páni a přátelé atd. Poněvadž se nás sešlo dosti mnoho a z více
          než jednoho kraje a nemohli jsme se tak rychle navzájem poznat, a
          kdyby došlo s našimi nepřáteli k bitvě a tlačenici, mohli bychom sami
          sobě ublížit a přijít tím k velké škodě. Proto je třeba, abychom měli
          zvláštní znamení, pokřik a také tajné heslo. Proto ať si každý vezme a
          nalomí dubové listí a připevní si je na koně i na sebe, a „Burgunde“
          atd. ať je naším pokřikem a „Unser Liebe Fraw“ naším heslem a „der
          tegen“ (?) nebo „das schwertt“ naším tajným heslem. A kdyby jeden v
          bitvě narazil na druhého a neviděl znamení nebo by se mu zdálo, že je
          to nepřítel (?) a znamení si vzal, má se ho zeptat na heslo, které mu
          tázaný má říci, a ten se má naopak zeptat, jaké je tajné heslo, a to
          mu také nemá zamlčet, aby přítel neublížil příteli, což by nám bylo ke
          škodě a nepřátelům k užitku.
        </p>
        <p>
          Potom mluv o kořisti, což jsi také ve své žádosti a psaní uvedl, že
          chceš ode mne vědět, a to takto:
        </p>
        <p>
          Milí páni, přátelé a tovaryši atd. Když se pak s nepřítelem dáme do
          boje atd. a prorazíme jimi, máte se hned, jakmile nepřáteli prorazíte,
          zase obrátit na pravou ruku do nepřátel a každý si počínat jako dobrý
          tovaryš; a když nám pak Všemohoucí udělí tu milost, že nad nepřáteli
          dobudeme vítězství a udržíme pole a získáme jezdeckou výbavu, pak ať
          je nejlepší kůň Panny Marie a nejlepší zbroj milého rytíře sv. Jiří,
          hejtmanům jejich staré (?) právo a potom rovná kořist.
        </p>
        <p>
          Při právě pronesených posledních slovech, když říkáš „rovná kořist“,
          zvedneš ty i každý svou paži, jako by se mu ty věci líbily, a s
          veselou myslí.
        </p>
        <p>
          Item potom zavolej ty, kdo mají klusat vpředu a vzadu, a vedle voje po
          straně dva, tři nebo čtyři, kterým se říká <i>örtterer</i> a jedou
          vedle voje a také dávají pozor (?) na ty, kdo klušou vpředu a vzadu,
          aby, zpozorují-li nepřítele nebo jinak něco, co je potřebné, řekli to
          hejtmanovi. To musíš ze všeho nejdřív zařídit a každému dát pokyn:
        </p>
        <p>
          Potom, máš-li <i>rennfenlein</i>, řekni jim, ať vyjedou před voj.
        </p>
        <p>
          Item potom mají střelci táhnout po pravé ruce houfu, občas také před
          houfem nebo za ním, podle toho, jaké je pole a jak se věci mají, a zda
          jich bude třeba před vojem nebo vzadu.
        </p>
        <p>
          Item když jsi pak šik takto celý uspořádal a houfům jsi kázal jet (?),
          chceš-li pak nechat šik nebo voj v šiku chvíli takto uspořádaný jet,
          nech pacholíky před vojem vedle sebe, kolik se sluší. Ustanov jejich
          hejtmana, nech je takto seřadit a táhnout před vojem, a potom voji
          vel, ať ve jménu sv. Jiří také vyrazí; to je dvorně řečeno.
        </p>
        <p>
          Toto uspořádání jsem ti co nejstručněji ukázal, jak je to v těchto
          zemích zvykem.
        </p>
        <p>
          Nyní se ve svém psaní ptáš, komu se přiděluje kůň, zbroj a meč a jak
          se má zařídit, aby se dávala společná kořist, a jaká řeč ke každému
          patří.
        </p>
        <p>
          Nyní máš výše u uspořádání a šiku mé vysvětlení, jak se to v těchto
          zemích obvykle dělá. Ale v některých krajích se milému rytíři sv. Jiří
          dává a slibuje meč, a ne zbroj. Ale kde se nezíská mnoho mečů nebo
          koní, a přece se zvítězí, dává se obvykle přesto Panně Marii a milému
          rytíři sv. Jiří každému jeden díl kořisti, dojde-li vůbec k dělení
          kořisti atd.
        </p>
        <p>
          Nyní ti chci dále vysvětlit, proč se v těchto zemích hejtmanům, když
          se uspořádá pole a určí kořist, vymiňuje a jmenuje jejich staré právo,
          proč se to děje a co se tím míní atd.
        </p>
        <p>
          Item když se při kořisti jmenuje hejtman, míní se tím ten, čí je ta
          výprava (?) a věc a kdo tentokrát voj zaopatřoval. Jemu patří všichni
          zajatci, které se tentokrát získají, k tomu krávy, telata, voli, ovce
          a vepři. Ale z každého stáda krav nebo vepřů jeden celý nevykleštěný
          býk a jeden nevykleštěný kanec, ti patří střelcům. A kdyby bylo ve
          stádě více celého nevykleštěného dobytka, přesto střelcům nepatří víc
          než jeden kus z každého stáda krav nebo vepřů. Stejně tak berani nebo
          celí <i>stern</i> mezi ovcemi, kteří jsou také nevykleštění. I to však
          má svou míru, o níž teď nejsem zpraven. Ale je to takto: ovčáci vědí,
          kolik ovcí potřebuje jeden beran nebo <i>stern</i>, a víc ze stáda
          střelcům nepatří. Tak jsem to slyšel prohlásit za právo ve sporu mezi
          urozenými a neurozenými proti střelcům od těch, kdo byli v jezdectví a
          v podobných věcech pokládáni za nejzkušenější, jací tehdy v celé říši
          byli, a mám také za to, že dnes nežije nikdo, kdo by v podobných
          věcech takový nález kdy slyšel. Kdyby tedy u tebe došlo k podobné
          věci, mohl by ses podle toho řídit. Jinak však všichni koně, zbroj a
          svršky patří do společné kořisti.
        </p>
        <p>
          Dále je v těchto zemích obyčejem jezdců, že kde se uspořádá pole a
          slíbí kořist, nebo i když se žádná kořist neslíbí, a vezmou se krávy
          nebo voli, nejlepší kus z krav nebo volů patří tomu, kdo má korouhev
          nebo praporec, jestliže se ovšem krávy nebo voli vezmou v poli a
          korouhev byla přitom také v poli.
        </p>
        <p>
          Item jednu krávu dávají také tomu, kdo znal a ukázal cestu k lupu a
          dělal zvěda.
        </p>
        <p>
          Item jednu krávu dávají někdy, a ne vždy, nýbrž když ji přejí, tomu,
          kdo ke stádu krav přijde úplně první dříve než ostatní a vezme pastýři
          na znamení jeho hůl a stádo krav pobídne a začne hnát; té se říká{' '}
          <i>renn kue</i>. A to jméno pochází z toho: když pastýř se stádem krav
          před nepřáteli utíká ke vsi, a kdo krávám a stádu první předjede, aby
          se nedostaly do vsi, a obrátí je, tomu dávají krávu; té se říká{' '}
          <i>renn kue</i> atd.
        </p>
        <p>
          Ale v románských (vlašských) zemích a tam dole v zemi mám za to, že
          když se nedává žádné zaopatření, má to se zajatci a s lupem, jak stojí
          výše, jiný způsob nebo obyčej; ten se máš dobře naučit atd.
        </p>
        <p>
          Výše jsem ti vyložil, jak máš nechat pacholíky jet před šikem a vojem;
          to proto, že to dobře vypadá a je to dvorné.
        </p>
        <p>
          Ale viděl jsem a také o tom slyšel mluvit a pokládám za dobré, aby
          každý v šiku, kdo je seřazen do řady, měl svého pacholíka jet nejblíže
          před sebou, z toho důvodu: když se zpozorují nepřátelé, může si každý
          od svého pacholíka vzít přilbu a kopí bez obtíží a rychle, také bez
          velkého pokřiku, a pacholíkovi potom říci, aby od něho vyjel z voje,
          což pak jde velmi hladce (?).
        </p>
        <p>
          Neboť kde pacholíci jedou pospolu před vojem, jak stojí výše, a každý
          v šiku, když je toho pak třeba, potřebuje od svého pacholíka přilbu a
          kopí, tu každý, urozený i pacholek, volá na svého pacholíka. Přitom
          jsou někteří pacholíci malí, někteří velcí, a každý chce být u svého
          pána první, a pacholíci se pak mezi sebou zapletou a nemohou se
          rozplést. K tomu mají někteří pacholíci mezi sebou nezvedené koně. Pak
          nastane velký pokřik a zmatek v celém voji, a přesto se každému od
          jeho pacholíka dostane přilby a kopí pomalu atd.
        </p>
        <p>
          Viděl jsem také, že se každému, kdo byl seřazen do řad, nechalo jet za
          ním jednoho z jeho pacholků, aby vezl kopí svého pána, a když došlo k
          bitvě, dbal na svého pána. To jsem slyšel chválit a také nechválit.
        </p>
        <p>Item chceš také vědět, komu se má svěřit korouhev nebo praporec.</p>
        <p>
          Item korouhev nebo praporec náleží svěřit čestnému muži, jemuž se té
          cti přeje; to je pro něho také velká čest.
        </p>
        <p>
          Item každý, kdo je seřazen, a zvláště do každé řady, a také zvlášť ten
          prostřední v každé, ti z toho mají čest.
        </p>
        <p>
          Item ti na hrotu mají být vždy nejsmělejší a koňmi a zbrojí nejlépe
          vystrojení, neboť na nich mnoho záleží, a je to pro ně také
          nejnebezpečnější a také nejčestnější.
        </p>
        <p>
          Item každý hejtman, ať je u korouhve, praporce, střelců nebo jinde, má
          čest ze svého hejtmanství a velení, neboť se o něm má za to, že je tak
          schopný a poctivý, že své hejtmanství a velení umí a dovede vykonávat.
        </p>
        <p>
          Proto se každému přikazuje, aby dbal na svého hejtmana, který je mu
          přidělen, a hleděl na něho a byl mu poslušen.
        </p>
        <p>
          Item když zpozoruješ nepřátele, zařiď s poctivými lidmi, nebo to
          udělej sám, aby se nepřátelé obhlédli, aby se zjistila a poznala
          jejich síla, také jejich uspořádání a šik, také jejich obratnost,
          kolik udělali houfů a jak silný je každý houf a jak s nimi táhnou, aby
          se podle toho mohlo řídit na tvé straně.
        </p>
        <p>
          K takovému obhlížení, kdy jeden nepřítel obhlíží druhého, patří mnoho
          obratnosti a opatrnosti, neboť při takovém obhlížení se mnoho získá i
          ztratí.
        </p>
        <p>
          Proto se každému nejvyššímu hejtmanovi dobře sluší, aby všechny věci v
          poli a v leženích, houfy nepřátel, jejich uspořádání, obratnost a
          počínání sám opatrně obhlédl, zjistil a poznal a v tom nikomu
          nedůvěřoval a nevěřil více než sám sobě, poněvadž všechny věci a
          všechno jednání jsou postaveny a naloženy na něho. Proto na tom
          hejtmanovi nejvíce záleží, zvláště kvůli jeho cti.
        </p>
        <p>Nyní máš na všechny své otázky úplnou odpověď, pokud o tom vím.</p>
        <p>
          A poněvadž jsem ti výše ukázal, jak máš houfy řadit a uspořádat, ale
          máš-li řadit více než jeden houf, můžeš vzít někoho poctivého, komu
          důvěřuješ a o kom myslíš, že umí to, co mu svěříš nebo jaký šik
          udělat, a tomu dát rozkaz, aby část ostatních houfů, kolik mu jich
          předložíš, zřídil, seřadil a uspořádal, aby ti to šlo tím rychleji a
          obratněji. Neboť řadit mnoho houfů je velká námaha a jde to pomalu, a
          každého pak omrzí to nevčasné zdržování atd.
        </p>
        <p>
          Nyní ti chci dále vyložit, když máš řadit velký nebo malý houf, kolik
          řad podle počtu nebo množství lidí máš řadit před korouhví a za
          korouhví a v každé řadě.
        </p>
        <p>
          Item mají-li se tisíc koní, bez střelců, seřadit do jednoho houfu,
          udělej to nejméně tak, aby bylo sedm seřazeno na hrotu a sedm řad před
          korouhví. Je-li však houf větší, můžeš houf rozdělit nebo udělat na
          hrotu více a za korouhví potom také tři nebo čtyři řady, podle toho,
          jak je houf velký, jak stojí výše. A každá ze zadních řad musí mít o
          dva obrněnce více, jedna po druhé, jak se začalo od hrotu. Vždy
          nejbližší řada za korouhví o dva více než u korouhve, potom opět
          nejbližší řada o dva více než ta nejbližší před ní. Tak to dělej od
          začátku až do poslední řady. A podle množství řad, a tedy i podle
          tvaru, získá voj správné uspořádání a podobu. A nemohou-li být zadní
          řady, které jsou za korouhví, všechny obsazeny urozenými, protože se
          urozených nedostává, vezmi poctivé pacholky, kteří mají silné koně a
          dobrou zbroj. Neboť kde není zajištěno i za korouhví, má to velkou
          vadu a není to dobré. A když jsi seřadil i tyto řady, dej pak ostatní
          zbylé jezdce, kteří jsou vzadu nebo u posledních řad, také seřadit
          vedle sebe do řad, v každé řadě o dva více, jak o tom stojí výše, [jak
          pak vidíš, získá to správnou podobu]; to je užitečné a dobře to vypadá
          a nezaplete se to mezi sebou, a když dojde k věci, nepřekážejí si ani
          navzájem, a houf získá pěknou a úhlednou podobu, od hrotu až dozadu
          stále širší, a nezíská dlouhý ocas, což vypadá velmi nevzhledně, když
          je vzadu v houfu dlouhý a neuspořádaný ocas.
        </p>
        <p>
          Item máš-li však seřadit dvě stě koní, udělej pět na hrot a čtyři řady
          s korouhví.
        </p>
        <p>
          Máš-li však seřadit sto, udělej tři na hrot a také čtyři řady, tak je
          to správné. Avšak udělej to stejně vzadu a vzadu (?), jak stojí výše u
          velkého houfu, tak to dobře vypadá a je to dobré atd.
        </p>
        <p>
          Item kdyby u tebe v poli byla velká knížata nebo ten, koho se věc týká
          a kdo je hejtmanem války, ty nedávej nijak seřadit do houfu, nýbrž jim
          dej dobré lidi, podle toho, kolik jich máš v poli a kolik jich můžeš v
          šiku postrádat, a podle toho mu jich dej mnoho nebo málo, a aby ten
          kníže nebo pán, na němž tolik záleží, měl u sebe vlastní čeleď a houf.
          Ten kníže nebo hejtman má stát vzadu nebo blízko vedle velkého houfu,
          s takovou výhodou, aby se svými, které má u sebe, mohl vidět do všech
          houfů, kdy a jak se udeří a jak se kdo v bitvě drží, a kdyby bylo na
          jeho straně seřazeno více houfů než jeden, aby na všechny dával pozor,
          a kdyby jeden nebo více houfů chtělo udeřit příliš brzy nebo příliš
          pomalu nebo ne na správném místě, aby, jak by viděl, jak nebo kde by
          to bylo dobré nebo nutné, k nim poslal, nebo, zdálo-li by se mu to
          nutné, sám k nim přijel a nařídil jim a poučil je, s kým, kde a jak se
          mají střetnout. Vždy se však má s každým houfem a hejtmanem domluvit a
          ujednat, že pošle-li k němu pán nebo nejvyšší hejtman toho nebo ty z
          těch, které má u sebe, má mu toho nebo ty, které by k nim chtěl
          poslat, ukázat a jmenovat, a kdyby po tom nebo po těch něco nařídil
          nebo vzkázal, aby to splnili a učinili.
        </p>
        <p>
          Tím se předejde tomu, aby se některý z hejtmanů nebo houfů nechtěl
          vymlouvat, kdyby pochybil, že tomu lépe nerozuměl, nebo že přišel
          někdo a nařídil mu to udělat, on však nevěděl, kdo to byl, a měl za
          to, že byl poslán od nejvyššího pána nebo hejtmana a že mu bylo
          nařízeno to udělat atd.
        </p>
        <p>
          Pán nebo nejvyšší hejtman má také dohlížet na houfy a na bitvu, a kde
          by na své straně v houfu a v bitvě viděl nedostatek nebo nouzi nebo že
          potřebují pomoc, a mohl-li by to odvrátit, aby se k tomu připravil a
          učinil to; a kde by se mu to zdálo dobré nebo nutné, mohl by sám se
          svou čeledí, která je vždy připravena (?), vyrazit do bitvy na tom
          místě, kde se mu to zdá nutné a dobré, a svým pomoci. A když by se mu
          pak zdálo, že je to zase v pořádku, mohl by se zase obratně a klidně
          se svými stáhnout z houfu. Mohl by také část z nich nechat v houfu,
          zdá-li se mu to dobré, neboť má vždy u sebe ustanovit také některé s
          určitým počtem lidí, kteří na ně dbají, aby, kdyby jim něco nařídil –
          s těmi, kdo jsou k nim přiděleni, vyrazit do bitvy nebo udělat jinou
          věc –, to pak bylo jimi takto vykonáno.
        </p>
        <p>
          A když se pán nebo hejtman takto zase stáhne z bitvy, má opět dohlížet
          na své a jednat, jak stojí výše.
        </p>
        <p>
          A zvláště je také třeba dávat pozor, zda by se někdo z houfu, z těch,
          kdo jsou seřazeni do jeho houfu, nechtěl uchylovat, zůstávat vzadu
          (?), vyhýbat se nebo uhýbat a nepřišel do bitvy, nebo zda by někdo
          nechtěl utéct, z čehož pak vzejde velký nepořádek, aby pak tentýž pán
          nebo hejtman, který dohlíží, poslal pro ně, nebo sám k nim nebo před
          ně vyjel a přivedl je zase zpátky do nepřátel.
        </p>
        <p>
          To vše přísluší dělat nejvyššímu, ať je to pán nebo polní hejtman, a
          je to dobré a užitečné. Neboť v houfu a v bitvě má každý se sebou
          samým tolik boje (?) a práce, že nikdo nemůže nouzi houfu ani jiných
          nebo to, co je lepší, spatřit, poznat ani odvrátit. Proto nepokládám
          za dobré, aby se hejtman řadil do houfu.
        </p>
        <p>
          Ale vpravdě je to pro hejtmana, s nímž (?) to pán sám dělá a koná,
          těžké břemeno brát na sebe. Ale dobré lidi musí mít především u sebe,
          když se toho ujímá.
        </p>
        <p>
          Je také užitečné a dobré, aby ten pán nebo hejtman měl u sebe ještě
          jednu korouhev, která by byla stejná jako korouhev, jež je v houfu, a
          ta aby byla ovinutá kolem kopí a nevlála. Dojde-li k tomu, jak se
          často stalo, že ten, kdo má korouhev, utrpí škodu, nebo mu nepřátelé
          korouhev vyrvou z rukou, nebo je pod ním kůň proboden nebo padne, čímž
          korouhev klesne k zemi, hned hrozí útěk; aby pak ihned, jakmile by to
          pán nebo hejtman viděl, nechal tu svou korouhev vlát, vyrazil s ní ke
          svému houfu a útěku přátel předešel.
        </p>
        <p>
          A ačkoli toho všeho, jak stojí výše, nyní nikdo nepoužívá a nemá ve
          zvyku to dělat, je to přece dobré a užitečné, a všechno jsem to zčásti
          viděl a zčásti slyšel od zkušených takto hodnotit atd.
        </p>
        <p>
          Nyní ti chci ukázat, jak bys s malým vojem v poli, když tě nepřátelé
          honí nebo ty honíš nepřátele, takto při honbě a útěku velmi rychle
          udělal šik, když žádný šik nemáš a rád bys nějaký měl, v úmyslu tím
          něco dobrého vykonat; tak to udělej takto.
        </p>
        <p>
          Zavolej jednoho ze svých tovaryšů, jemuž chceš svěřit střelce, aby
          vyjel a vzal střelce s sebou, a zavolej na střelce, aby na něho dbali;
          a je-li střelců mnoho, můžeš jim dát dva hejtmany, a nejsou-li
          urození, zčásti nebo vůbec, nezáleží na tom, jsou-li jinak způsobilí.
          A můžeš hejtmanovi střelců, kterého jsi zavolal jako prvního, říci
          takto: Vyjeď a řekni N., ať se k tobě připojí, a vy oba si vezměte
          střelce k sobě a rozdělte je, aby každý měl svůj počet. A honíš-li,
          můžeš na hejtmany střelců, oba nebo na jednoho, zavolat a říci:
          Zavěste se na nepřátele. Stejně tak, honí-li tebe, můžeš mu říci:
          Zůstaňte vzadu, zčásti nebo všichni; a vždy pošli ke střelcům tři nebo
          čtyři, kteří jsou dobře na koni, s glévami (?); ti jsou u nich
          užiteční, jsou-li jinak způsobilí a zkušení. Jinak nikdy nenechávej
          střelce v houfu, neboť v něm nemohou nic vykonat, překážejí sami sobě
          i jiným.
        </p>
        <p>
          Potom zavolej jednoho a svěř mu praporec. Nemáš-li praporec, nastrč
          klobouk nebo svou pásku (?) nebo rukavici na kopí; to proto, aby se
          lidé drželi u praporce nebo u znamení a shromáždili se a zůstali
          pohromadě.
        </p>
        <p>
          A řekni tomu, komu jsi svěřil praporec, takto: Povolej a jmenuj k sobě
          urozené nebo pacholky, které chceš mít u sebe, na každou stranu tři
          nebo čtyři, podle toho, kolik máš lidí.
        </p>
        <p>
          Potom zavolej opět jednoho a řekni mu, ať přistoupí před praporec, a k
          němu zavolej na každou stranu N.; to dělej až k hrotu. Tak se každý
          seřadí sám, bez tvé námahy, a velmi rychle. Potom můžeš zavolat na ty
          nejzadnější, kteří jsou za praporcem, aby se po řadách postavili a
          seřadili za praporec, jak to máš ukázáno výše u velkého houfu. A
          máš-li malý voj, jako padesát, šedesát koní nebo méně, řekni jim, že
          až se střetnou s nepřáteli, jakmile kdo projede nepřáteli, ať se ihned
          obrátí na levou stranu neboli ruku zase do nepřátel a jako dobrý
          tovaryš do nich bije a počíná si atd.
        </p>
        <p>
          Neboť tím, že se člověk obrátí na levou stranu zase do nepřátel,
          jakmile se dostane před nepřítele, dostane se mu přece do zad, ačkoli
          je nepříteli po pravé straně. To je s malým lidem nejlepší obrat. Ale
          s velkými houfy to není nejlepší, nýbrž na pravou ruku, neboť velký
          houf se musí obracet pospolu. Takto to dělá málo lidí (?), neboť se
          nemůžeš na pravou ruku k nepříteli obrátit tak rychle, jako to děláš
          na levou ruku.
        </p>
        <p>
          Tento šik můžeš s malým vojem udělat velmi rychle za klusu, takže se k
          tomu nemusíš zastavit. A bude ti to pokládáno za obratnost, jako bys
          byl v těch věcech velmi dobře poučen. A mám za to, že nikoho jiného
          neuvidíš to takto dělat.
        </p>
        <p>
          Item když se chce s houfy udeřit, mají střelci stát vedle svého houfu
          na pravé straně na dobrý dohoz kamene nebo dál a trochu před svým
          houfem směrem k nepřátelům. A jakmile se houfy chtějí střetnout a už
          se skoro dotýkají, mají střelci vrazit a udeřit za korouhev nepřátel,
          aby ty, kdo jsou za korouhví nepřátel, odtlačili od jejich korouhve,
          aby jejich uspořádání mohlo být tím méně pomoženo, a aby tvým, kteří
          prorážejí, od těch, kdo měli jít za svou korouhví a byli odtlačeni od
          svého houfu, a tedy tvé straně od nich nevznikla žádná škoda (?). Ale
          jakmile střelci napříč prorazí, mají se ihned zase obrátit do nepřátel
          a nezdržovat se ani nečekat, dokud by se zase nesebrali, neboť to by
          bylo příliš pomalé, a než by se zase sebrali, došlo by na jedné či
          druhé straně k vítězství nebo útěku. A dobré by bylo, aby se střelci
          obrátili na levou stranu do nepřátel a ke korouhvi nepřátel a tam na
          té straně vtrhli, zda by mohli rozhodit řady u korouhve a korouhev
          srazit. Ale takto to nedělá nikdo, koho nyní znám atd.
        </p>
        <p>
          Nyní ti chci dát jednu radu: kdekoli jedeš s vojem, ať malým nebo
          velkým, nemysli si, že se tě tak velmi bojí, nebo že je země tak
          pokojná, že by se ti nikdo nic neodvážil udělat, nýbrž buď vždy
          opatrný, pečuj o svou věc a udělej si šik, jako bys očekával
          nepřátele, neboť nikdo nezná budoucí věci, kdy je mu protivenství
          blízko. Proto nic nepodceňuj, neboť z podceňování pochází hanba a
          škoda, a ten je nejbezpečnější, kdo dbá na své věci a dobře se chrání,
          a zůstává nejdéle bez hanby nebo nenapaden, ví-li se, že ho nelze
          zastihnout bez šiku. Často na někoho narazí přátelé, a ať jsou
          silnější nebo slabší, přece řeknou: Byli bychom ho porazili, než by se
          chopil zbraně. To je pak potupná řeč, a tomu se předejde, je-li
          seřazen.
        </p>
        <p>
          A i když není třeba jet v šiku nebo šik držet, je přece dobré, když
          jsi šik udělal, aby každý, kdo je seřazen, zůstal blízko u houfu a po
          ruce, a když nastane nouze, že se někdo zpozoruje a zavolá se: Do
          šiku!, aby to pak každý rychle udělal a věděl, kam má jít a co je mu
          svěřeno. Tím ten, kdo by na ně rád udeřil, nenapadne nikoho jiného a
          neudělá to (?), protože ví, že je nezastihne bez šiku.
        </p>
        <p>
          Nyní tě chci dále poučit: kde je mnoho lidí, kteří mají být seřazeni,
          tu hejtmanovi, který má šik udělat, a i kdyby jich bylo více než
          jeden, to přece nelze udělat jinak než s takovou předchozí poradou,
          neboť hejtmani nemohou znát každého a postavit ho podle jeho hodnosti,
          jak se sluší. Proto se má předem v hospodě poradit a usnést a přesně
          zaznamenat, jaký má být šik a co se má komu svěřit a kam má být kdo
          seřazen, všechny přesně jménem zapsat. A když se přijde do pole, má
          hejtman, který má pole uspořádat, ten seznam a [...] může z něho vzít
          a seřadit, jak bylo usneseno; tak to pak jde rychle atd.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>
          List synovi Fridrichovi: šikování velkých vojsk (listy 111v–115v)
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
            note="List 111v"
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
            note="List 112r"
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
            note="List 112v"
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
            note="List 113r"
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
            note="List 113v"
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
            note="List 114r"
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
            note="List 114v"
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
            note="List 115r"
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
            note="List 115v"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Nyní tě chci opět poučit o jedné věci: o rozličném uspořádání pole a
          obratnosti, jichž se za mé doby užívalo v Čechách, v Polsku a Prusku a
          naposledy v Rakousku. Ale v těchto zemích se to nikdy neužívalo, a ani
          v zemích, které jsem ti jmenoval výše, se to padesát let neužívalo ani
          necvičilo, a mám také za to, že nyní žije málokdo nebo vůbec nikdo,
          kdo by byl při takovém šiku a viděl ho. Ani já jsem při tom nebyl a
          neviděl jsem to, ale od starých jsem za svých časů slyšel o tom velmi
          mnoho mluvit. Proto ti chci každou věc pojmenovat, jak se jmenuje, a
          říci důvod, proč se tak nazývá, kdyby snad někdy došlo k tomu, že bys
          takové uspořádání mohl takto udělat nebo nechat, nebo si z něho vzít,
          co se ti zdá dobré. Ale slyšel jsem od starých, že tímto šikem a
          uspořádáním bylo vyhráno velmi mnoho bitev, a zdá se mi také, že je to
          vše i každá část dobré, jak uslyšíš. A i když se neužívají všechny ty
          kusy, je každý sám o sobě dobrý. Ale vždy musí být mnoho lidí, s nimiž
          se to provádí a uspořádá, a k domluvené velké bitvě by to bylo výborné
          (?). A i kdybys to nikdy nepoužil, je ti to přece k dobru, když se o
          takových věcech mluví, budeš také o tomto zvyku a počínání umět něco
          říci, co málokdo ví nebo o tom slyšel. Tak se bude mít za to, že jsi
          moudřejší a zkušenější, než jsi.
        </p>
        <p>
          Item nejprve je, kde je mnoho lidí a velké houfy, pro vážný boj a pro
          bitvu nejlepší udělat proti nepříteli mnoho houfů a mnoho střetnutí,
          avšak s takovým uspořádáním, aby to nepřátelům co nejvíce uškodilo a
          jejich uspořádání a šik co nejlépe a nejdříve rozvrátilo a roztrhalo.
        </p>
        <p>
          A máš vždy uvážit, jak můžeš svůj největší houf nejlépe chránit a
          střežit a největšímu houfu svého protivníka způsobit mnoho nepokoje a
          zmatku, dříve než se dotknou tvého houfu nebo se s ním střetnou. Neboť
          na tvém největším houfu leží tvé vítězství. A kde ten tvůj houf
          zůstane stát, zvítězil jsi. Proto máš ten svůj houf ze všeho nejlépe
          promyslet a dobrými lidmi obsadit, opatřit a uspořádat.
        </p>
        <p>
          Nyní, svůj houf, je-li dobře opatřen lidmi, nemůžeš lépe chránit a
          střežit, než když pomýšlíš a zařídíš, aby velký houf tvého protivníka,
          který se má střetnout s tvým velkým houfem, měl mnoho zmatku a aby
          proti němu šlo mnoho střetnutí, dříve než se dotkne tvého houfu nebo
          se s ním střetne, čímž budou rozhozeni; tyto zmatky a střetnutí proti
          tvým nepřátelům udělej a uspořádej takto atd.
        </p>
        <p>
          Když jsi svůj šik a všechny houfy seřadil a uspořádal podle svého
          nejlepšího uvážení, udělej pak zvlášť tyto níže zapsané houfy a
          uspořádej je takto.
        </p>
        <p>
          Nejprve seřaď především tolik střelců z poctivých smělých lidí, kolik
          myslíš, že je seřazeno na hrotu tvých nepřátel. Ty střelce seřaď vedle
          svého hrotu na levou stranu. A jakmile uvidí, že houf nepřátel vyráží,
          aby se střetl s tvým houfem, a že všichni sklopili kopí, aby pak tito
          právě seřazení střelci ihned vtrhli proti hrotu tvých nepřátel a na
          pravé straně nepřátel vedle, pod jejich kopí, a stříleli na ně, a zda
          by mohli nepřátelům vyrvat kopí z pěstí nebo kopí srazit, aby je
          učinili bezbrannými, a pak hned vtrhli a vrazili do jejich hrotu a
          pokusili se jimi probít. Tím by byl hrot nepřátel roztržen a bezbranný
          atd.
        </p>
        <p>
          Těmto střelcům se říká ztracení střelci a to jméno nesou právem, neboť
          podstupují největší riziko. Vpředu se střetají s nepřáteli a jejich
          hrotem, a přátelé jim se svým střetnutím tlačí na záda, proto musí
          vpředu i vzadu stát v nemalém nebezpečí mezi dvěma houfy atd.
        </p>
        <p>
          Ale jeden šik a houf udělej takto: vezmi dobré poctivé tovaryše,
          dvacet, třicet, čtyřicet, méně nebo více, podle toho, máš-li mnoho
          nebo málo lidí, kteří všichni mají kopí. Ty seřaď do řad, do každé
          řady především tolik, kolik myslíš, že je seřazeno na hrotu tvých
          nepřátel, u svých střelců na levou stranu nebo vedle svého hrotu na
          pravou ruku, nebo za korouhví vedle houfu. Avšak co zvlášť seřadíš
          vedle svého houfu, to přimkni (?) tak blízko k němu a do jedné čáry
          (?), aby tvoji nepřátelé nemohli zpozorovat, že je na tom místě proti
          nim něco seřazeno. A přikaž těm právě zmíněným, aby, jakmile ztracení
          střelci udeří, jak stojí výše, tito ihned vyrazili na hrot nepřátel a
          vedle nepřátel na levé straně udeřili do hrotu a za výše jmenovanými
          ztracenými střelci, svými tovaryši, vnikli do hrotu nepřátel, svým
          výše jmenovaným tovaryšům k posile a pomoci. Těmto seřazeným se říká
          ti, kdo najeli pod štít, neboť jejich střetnutí s nepřítelem je na
          levé straně, kde visí štít a kde se proti nim žádnou zbraní nelze
          dobře ubránit (?), ale tvé straně z toho může vzejít mnoho dobrého a
          tvému protivníkovi zlého.
        </p>
        <p>
          A mnohem lépe by bylo, kdyby výše jmenovaní ztracení střelci měli
          všichni ruční pušky a uměli jimi s dobrým rozmyslem střílet na hroty
          nepřátel. Můžeš si domyslet, že co zasáhnou, muž nebo kůň, to padne, a
          hrot tvého protivníka by tím byl nepochybně roztržen. Ale takové
          uspořádání se musí držet velmi v tajnosti, aby o něm nepřátelé ani
          nikdo jiný nevěděl.
        </p>
        <p>
          Nyní máš seřadit ještě jeden houf, aby se mezi tvými nepřáteli střetl
          s jejich hrotem dříve, než se tvoji nepřátelé dotknou tvého houfu,
          abys tak
        </p>
        <p>
          Item seřaď třicet, čtyřicet, padesát nebo sto, vše podle toho, kolik
          máš lidí, a ti také musí být dobří tovaryši, všichni s kopími, na
          pravou stranu svého houfu. Stejně tak, chceš-li a myslíš-li, že je
          toho třeba, můžeš i na levou stranu svého houfu seřadit stejně mnoho,
          méně nebo více k tomu záměru, jak se dále dozvíš.
        </p>
        <p>
          Nejprve, aby se ti, které jsi seřadil na pravou stranu svého houfu,
          hned po těch, kdo najeli pod štít, jak stojí výše, hned za nimi
          střetli s hroty tvého protivníka a dále následovali ostatní do houfu
          nepřátel, jak bylo výše řečeno. Tak je tvůj nepřítel i se svým
          uspořádáním od tvých četných střetnutí nepochybně zcela změklý a
          rozvrácený a tvůj houf jimi pak velmi snadno pronikne. Ale tvůj houf
          má ihned následovat ty, které jsem teď jmenoval, a střetnout se s
          nepřáteli.
        </p>
        <p>
          A ti druzí, které jsi seřadil na levou stranu svého houfu, ať se pak
          střetnou se střelci protivníka; tím tito odtlačí střelce nepřátel od
          tvého houfu, takže tvůj houf bude od nich tím méně poškozen a zůstane
          tím celistvější atd.
        </p>
        <p>
          Musíš také každému hejtmanovi a šiku dát pokyn a zvlášť říci, co má
          dělat a vykonat.
        </p>
        <p>
          Oběma těmto seřazeným po každé straně se říká křídla nebo <i>flug</i>,
          neboť jsou na obou stranách houfu a ve svůj určený čas se pohnou nebo
          vyletí od svého houfu stranou pryč a vykonají, k čemu jsou určeni;
          proto jim bylo dáno jméno křídla nebo <i>flug</i>.
        </p>
        <p>
          A obáváš-li se, že by tvůj protivník byl také vybaven a seřazen se
          ztracenými střelci nebo s těmi, kdo najíždějí pod štít, nebo s křídly,
          aby je proti tobě použil, pak seřaď o tolik více houfů z těch tří
          jmenovaných seřazených, jak stojí výše, tam, kde by podobně seřazení
          tvého protivníka chtěli proti tvému houfu podniknout totéž, co máš
          dělat ty, jak jsem ti výše vyložil, abys pak přímo proti nim měl také
          připraven jejich počet, který by jim zabránil v jejich záměru proti
          tvému houfu; tím bys zmařil záměr svého protivníka a tvůj šik by
          přesto šel kupředu atd.
        </p>
        <p>
          Ale musíš se svými, které jsi seřadil do takto jmenovaných houfů,
          velmi důkladně a rozumně mluvit, dát jim poučení a chválit jejich
          počínání a jejich šik, k jaké cti a slávě jim to bude; to dodá srdce a
          odvahu atd.
        </p>
        <p>
          A já mám zcela za to, že všechny tyto šiky i každý z nich je dobrý a
          slouží k vítězství, neboť kde je mnoho seřazených houfů, tam se také
          musí bránit mnoho lidí, neboť kde jsou velké houfy a bitvy, tam se
          vyhrává i prohrává, a v těch houfech vždy zůstává mnoho lidí, z nichž
          se žádný nebrání a také nikdy nedostane žádnou ránu; proto bitvu musí
          vždy vyhrát ti, kdo jsou vpředu a na kraji a také ve střetnutí, ti to
          musí dokonat.
        </p>
        <p>
          Z toho všeho si máš vyčíst a vzít, a z toho, co ještě sám tam u sebe
          uvidíš, co je dobré a slouží k těmto věcem. Z tohoto mého poučení
          můžeš také tím spíše dávat pozor na to, co napříště uvidíš, a
          porozumět, v čem je v takových věcech dobré mé poučení provést, ubrat
          z něho nebo k němu přidat; to máš posoudit atd.
        </p>
        <p>
          Mám za to, že tam dole v zemi, kde jsi, dobře poznáš obratnost a
          dvorné řeči, jak se uspořádává pole a jak se také lidu dává čest (?) a
          povzbudivá slova, a naučíš se to dělat.
        </p>
        <p>
          Neboť když se uspořádá pole nebo když se stojí před nepřáteli a chce
          se s nimi střetnout, tu ke každému patří promluvit statečná a
          povzbudivá slova od hejtmana a také vysoce chválit a ctít věc každého
          hejtmana roty, všechno a každé podle okolností.
        </p>
        <p>
          A když se míní dát se s nepřáteli do boje a bít se, má hejtman ke
          svému houfu volat taková nebo podobná povzbudivá slova:
        </p>
        <p>
          Milí páni a přátelé atd. Důvěřuji všemohoucímu Bohu a vůbec
          nepochybuji, že nám Všemohoucí dá milost a vítězství nad našimi
          nepřáteli, neboť vidím tolik vysoce urozených a vznešených knížat,
          hrabat, pánů, rytířů a pacholků s tak čestnou, poctivou, statečnou a
          smělou myslí, že bez obav vidím, že každý nebude proti nepříteli
          šetřit svého těla, nýbrž bude čestně bojovat, čímž vítězství bude
          naše. K tomu nám pomáhej všemohoucí Bůh, a pojďme čestně najet na své
          nepřátele a se svobodnou myslí do nich vtrhnout, proniknout jimi a
          udělat je měkkými a zbabělými (?) atd.
        </p>
        <p>
          Nyní tě chci poučit ještě o jedné věci, která je zvláště k uspořádání
          velkého i malého houfu proti nepřátelům příhodná, užitečná a dobrá, a
          není dobré, aby to vědělo mnoho lidí. Také jsem to nikomu nesvěřil,
          jen nyní Hansovi, tvému bratrovi, který ti to napsal, jak vidíš atd.
        </p>
        <p>
          A jde o to, abys věděl, že každý houf, jízdní i pěší, je vzadu zcela
          nezajištěný a nechráněný a že ti nejhorší ze všech jsou vždy vzadu v
          houfu.
        </p>
        <p>
          Proto když jsi v poli při nějakém podniku nebo jsi hejtmanem toho
          podniku a můžeš mít houf, ať by jich bylo sebeméně, jen když by v něm
          byli seřazeni dobří lidé, tak aby – až se vpředu stane střetnutí s
          houfem a také střelci se střetnou a houfy se do sebe zamísí – houf,
          který jsi k tomu seřadil, pak udeřil zezadu do houfu nepřátel; to je
          pro nepřátele hrozné a zcela je tím rozhodí a zmate, neboť je tam
          vzadu člověk najde bez obrany a tím je brzy obrátí na útěk. Nemůžeš-li
          ten svůj houf schovat, měl bys ho postavit vzadu za svůj velký houf,
          dokud se nestanou střetnutí, aby pak zezadu ihned s velkým pokřikem –
          jak jim máš uložit volat podle pokřiku svého knížete nebo země –
          udeřil do houfu nepřátel, jak stojí výše.
        </p>
        <p>
          Item a obáváš-li se také, že by se něco takového, jak je teď výše
          popsáno, stalo vzadu tvému houfu, udělej ještě jeden šik vzadu za svým
          houfem s hroty a řadami, aby – kdyby nějaký šik chtěl udeřit zezadu do
          tvého houfu – tito tvoji nyní uspořádaní a seřazení na to dávali
          pozor, a když by zpozorovali, že ten do nich zezadu udeří, aby se pak
          se svým hrotem a šikem proti němu obrátili a udeřili. Tím je
          protivníkovi jeho záměr proti tobě rovněž překažen.
        </p>
        <p>
          Item ke všem těmto výše popsaným houfům a uspořádáním musí být mnoho
          lidí, ale dalo by se to udělat a provést i s nemnoha v každém houfu,
          avšak těžko pro ty, kdo by k tomu byli seřazeni.
        </p>
        <p>
          Item pak požádej, aby se každý pomodlil pět Otčenášů a pět Zdrávasů a
          jedno Věřím ke chvále a cti Všemohoucího, k jeho svatému umučení, jímž
          nás vysvobodil od našeho velkého nepřítele, abychom ani na takovou
          jeho velkou milost nezapomněli, a tím pros, aby nám proti tomuto
          našemu nepříteli ráčil udělit čestné vítězství atd. Modli se a obětuj
          (?).
        </p>
        <p>
          Také jsem v mládí od starých, kteří viděli války a byli v nich zběhlí,
          mnoho slyšel o tom mluvit, že by bylo dobré, aby se z dobrých lidí
          udělal vzadu za vojem a houfem nebo praporcem ještě jeden šik s hroty
          a řadami, aby nepřátelé, kdyby prorazili houfem přátel, se museli
          teprve znovu dostat do uspořádání a šiku, a ti by pak byli zaměstnáni
          novým střetnutím.
        </p>
        <p>
          Kromě toho by nikdo kvůli tomu nejzadnějšímu uspořádání nemohl z
          velkého houfu tvých přátel utéct, nýbrž tento šik by je obrátil, a oni
          měli za to, že by to bylo dobré atd.
        </p>
        <p>
          A byl jsem při tom, když bylo takové uspořádání uděláno, ale tenkrát k
          žádné bitvě nedošlo.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>
          List synovi Fridrichovi: rady proti hladu a žízni (listy 115v–116r)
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
            note="List 116r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Item když očekáváš, že budeš muset jet ve dne v noci, nedopusť, aby
          ses ocitl bez chleba, který povezeš s sebou, ať je ho sebeméně, abys
          jím mohl sobě i svým pacholkům zahnat hlad, neboť hlad činí nemocným a
          bezsilným.
        </p>
        <p>
          Item máš-li v poli žízeň, pij svou moč, ale první část moči nech
          odtéct a tu druhou pij; to je zdravé a udrží ti sílu. Ale pít v poli
          vodu, víno nebo pivo velmi oslabuje a svádí k dalšímu pití.
        </p>
        <p>
          Item chceš-li jet den nebo noc, opeč krajíce chleba, kolik jich chceš,
          a nakrájej (?) je ještě teplé do mísy a polij je páleným vínem a sněz
          dva, tři nebo čtyři krajíce toho chleba, kolik se ti zdá dobré; to ti
          udrží žaludek v pořádku, takže celý den nebudeš hladovět vůbec nebo
          jen velmi málo. Ale to víno nepij, nýbrž ho jez, jak stojí výše.
        </p>
        <p>
          Item sníš-li celý muškátový oříšek, dodá ti mnoho síly a posílí ti
          žaludek, ochrání tě také před hladem.
        </p>
        <p>
          Item kubeby, ty posilují hlavu a chrání ji před závratí; pomáhají také
          proti ztrátě síly, kdyby ji někdo z únavy ztratil.
        </p>
        <p>
          Item proto nedopusť, aby ses ocitl bez muškátových oříšků a kubeb,
          nýbrž je měj u sebe, a shledáš, že ti mohou být k užitku.
        </p>
        <p>Item česnek také brání žízni a nepřiměřenému horku atd.</p>
        <p>
          Item kořen <i>Berchtumb</i> (?), kousek vzatý do úst, brání a pomáhá
          proti pálení žáhy, to je jisté a pravdivé; je také proti žízni.
        </p>
      </Col>
    </Row>
  </>
)
