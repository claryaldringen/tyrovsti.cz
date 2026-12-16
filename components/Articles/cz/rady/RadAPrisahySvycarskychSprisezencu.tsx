import { Col, Row } from 'reactstrap'
import React from 'react'
import Link from 'next/link'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const RadAPrisahySvycarskychSprisezencu = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="rad-a-prisahy-svycarskych-sprisezencu" />
        <h4>
          Řád a přísahy švýcarských spříseženců a přísaha pacholků ze
          Seldeneckova kodexu
          <OdkazNaClanek id="rad-a-prisahy-svycarskych-sprisezencu" />
        </h4>
        <p>
          V kodexu Cod. Durlach 18 následují za Seldeneckovým řádem vozovým dva
          texty o přísahách a kázni ve vojsku. Na listech 87v–91r je řád a
          přísahy švýcarských spříseženců, nadepsaný „Die ordenung unnd der eyde
          der eydegenossenn unnd der gemeinenn schweytzer“, na listech 91v–93v
          „der gemaynn ayd“, obecná přísaha, kterou knížata, páni nebo města
          dávají přísahat svým pacholkům, s kázeňskými články a sazbami žoldu.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/structure/1609781"
          />
          <Qt publication={PUBLICATIONS.KDIH} /> Za nimi jsou zapsány řád pěších
          a list Filipa ze Seldenecku synovi Fridrichovi, přeložené{' '}
          <Link href="/nemecke-vojenske-rady-a-spisy#filipa-seldenecka-spisy-o-sikovani-vojsk">
            níže
          </Link>
          .
        </p>
        <p>
          Švýcarský řád zapsal úhlednou kurzívou týž písař jako řád vozový.
          Novější popis rukopisu ho vede jako ruku II, která psala listy
          78r–91r.
          <Qt publication={PUBLICATIONS.KDIH} /> Kurt Neubauer ho označuje jako
          písaře B, který do knihy zapsal oba tyto texty.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/20/"
            note="Str. 16"
          />{' '}
          Obecnou přísahu zapsala už jiná, hrubší ruka, která pak pokračuje
          řádem pěších a listem Fridrichovi. Novější popis ji vede jako ruku IV
          (listy 91v–116r),
          <Qt publication={PUBLICATIONS.KDIH} /> Neubauer jako písaře D a
          ztotožňuje ho se Seldeneckovým nejstarším synem Hansem.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/21/"
            note="Str. 17"
          />{' '}
          Max Jähns tuto ruku pokládal za ruku samotného majitele knihy.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/324/mode/1up"
            note="Str. 324"
          />
        </p>
        <p>
          Švýcarský řád není Seldeneckův vlastní text. Neubauer v něm poznal
          válečný řád, na kterém se spříseženci usnesli na sněmu v Lucernu 18.
          března 1476, krátce po bitvě u Grandsonu, a který dostali písemně s
          sebou do pole. Jedno z tehdejších vyhotovení se dochovalo ve Státním
          archivu v Basileji (Politisches G 1,3, fol. 110–112), připojené k
          basilejskému vyhotovení zápisu z lucernského sněmu, a podle Neubauera
          ho spolehlivě vydal Gottlieb Friedrich Ochsenbein v knize{' '}
          <i>Die Urkunden der Belagerung und Schlacht von Murten</i> (Fribourg
          1876, str. 46–48).
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/43/"
            note="Str. 39–40"
          />{' '}
          Další znění, místy od originálu značně odlišné, otiskl roku 1580
          Christian Wurstisen ve své Basilejské kronice; s verzí v Seldeneckově
          kodexu podle Neubauera nijak nesouvisí.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/18/"
            note="Str. 14"
          />{' '}
          Wurstisenovo znění znovu otiskl Eugen von Frauenholz v knize{' '}
          <i>Das Heerwesen der Schweizer Eidgenossenschaft</i> (1936, příloha 9,
          str. 137 n.).
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/66/"
            note="Str. 62, pozn. 102"
          />
        </p>
        <p>
          Verze v kodexu je podle Neubauera spíše úprava než opis. Originál z
          velké části doslova přejímá, ale doplňuje ho tak, aby se dal použít i
          pro německé žoldnéře: přidává přísahy podpraporečníka, hejtmana
          střelců, praporečníka střelců, střelců a vozových mistrů, které v
          basilejském originálu nejsou, vedle korouhve jmenuje vždy i praporec,
          vynechává počty mužů přidělených ke korouhvi a postavených před ni a
          za ni a připojuje tresty za porušení míru mezi tovaryši. Místo zákazu
          brát v boji zajatce stojí v kodexu „niemants zu zusehn“. Neubauer
          soudí, že písař už měl před sebou takto upravený text, a dokládá to
          opravenou chybou na listu 88r, kde písař napsal a hned přeškrtl slova
          „vnnder jn das“. Zápis klade kolem roku 1480.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/45/"
            note="Str. 41–43"
          />{' '}
          Úprava ponechává i to, co se na žoldnéřské vojsko nehodí, například
          rádce, bez jejichž vědomí hejtman nemá nic podnikat. Podle Neubauera
          jde o švýcarské válečné rady, které landsknechtské vojsko neznalo.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/48/"
            note="Str. 44"
          />{' '}
          Jähns oba texty vykládal jako protějšky: ukazují podle něj, jak se
          uspořádání švýcarských válečných obcí stalo vzorem pro žoldnéřské
          oddíly knížat a měst, a zároveň rozdíl mezi pacholky, které ve
          Švýcarsku odváděl zákon, a svobodně najatými žoldnéři v ostatních
          částech říše. Některá obecná kázeňská ustanovení na konci švýcarského
          řádu podle něj v podstatě odpovídají starému Sempašskému listu.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/311/mode/1up"
            note="Str. 311"
          />{' '}
          Švýcarský řád i obecnou přísahu pokládal stejně jako vozový řád spíše
          za převzaté texty.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/325/mode/1up"
            note="Str. 325"
          />
        </p>
        <p>
          Autor obecné přísahy uveden není. Neubauer ji připsal Filipu ze
          Seldenecku. Na listu 93r mají pacholci chránit „nochrichter von
          Badenn“, tedy kata z Bádenu, jako obyčejného měšťana „auß meins
          gnedigen herren land“, a Seldeneck vstoupil do bádenských služeb roku
          1484, kdy od markraběte Kryštofa Bádenského dostal spolu se švagrem
          Kraftem z Großweieru v léno hrad a ves Großweier. Neubauer proto
          přísahu klade do doby kolem roku 1484 nebo po něm.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/48/"
            note="Str. 44–45"
          />{' '}
          Poznámku o výzbroji na listu 93v Jähns pokládal za nejmladší zápis v
          knize a viděl v ní vliv švýcarského vzoru.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/312/mode/1up"
            note="Str. 312"
          />{' '}
          Místo „zu hundert person“ však četl „sto kopí“; v rukopisu stojí
          zkratka „pson“, tedy „person“.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/94/"
            note="Str. 90"
          />{' '}
          Neubauer tuto poznámku nazývá nejasnou: takovou převahu palných zbraní
          nad kopími pokládá za nepravděpodobnou a nechává otevřené, co se myslí
          slovy <i>bussen</i> a <i>streytbussen</i>.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/49/"
            note="Str. 45–46"
          />
        </p>
        <p>
          Poznámky k přepisu a překladu: Text přepisuji z digitalizátu rukopisu
          stejně jako spisy o šikování. Zkratky rozepisuji, pravopis ponechávám
          podle rukopisu, jen <i>u</i> a <i>v</i>, <i>i</i> a <i>j</i> píšu
          podle výslovnosti, velká písmena a interpunkci upravuji. Zkratku{' '}
          <i>Jt</i>, kterou písař švýcarského řádu začíná články, rozepisuji
          jako <i>Item</i>. Nadpisy přísah, které oba písaři odsazují, uvádím
          kurzívou. Sporná čtení jsem ověřoval podle Neubauerovy edice. Nejistá
          čtení označuji [?], písmena doplněná podle smyslu jsou v hranatých
          závorkách, škrty vynechávám. Na listu 88r čtu „auffrecht habenn“,
          Neubauer „hebenn“; na listu 93v čtu nejistě „sunnen“, Neubauer
          „sumen“. V nadpisu na listu 91v čtu se zkratkou „fursten“ jako
          Neubauer, Jähns četl „furstlichen“. Na listu 90r stojí „welcher hinaus
          oder erheim“, patrně omylem místo „weder“; překládám podle smyslu.
          Místo jména hejtmana stojí v rukopisu N.
          <br />
          <Cit>Haubtman</Cit> (<i>hauptman</i>) je hejtman, <Cit>fenderich</Cit>{' '}
          (<i>venderich, fennerich</i>) praporečník a <Cit>underfenerich</Cit>{' '}
          podpraporečník, <Cit>banner</Cit> korouhev, <Cit>venlein</Cit> (
          <i>venlen, felen</i>) praporec, <Cit>rottmeister</Cit> rotmistr,{' '}
          <Cit>wagenmeister</Cit> vozový mistr, <Cit>gesellen</Cit> tovaryši a{' '}
          <Cit>nochrichter</Cit> kat. <Cit>Reth</Cit> překládám jako rádce,{' '}
          <Cit>gemein</Cit> jako obec, v přísaze pacholků jako shromáždění,{' '}
          <Cit>ufflauff</Cit> jako pozdvižení a ustálenou formuli{' '}
          <Cit>getreulich unnd ongeverlich</Cit> jako „věrně a bez lsti“.{' '}
          <Cit>Hockennbussen</Cit> jsou hákovnice, <Cit>streytbussen</Cit>{' '}
          překládám doslova jako bitevní pušky. Hodnost <i>waybel</i> ponechávám
          v originále. Smysl výrazu „niemants zu zusehn“ na listu 91r a věty
          „sol der fridt unnd alle sach geben werden“ na listu 90v není jistý.
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>

    <Row>
      <Col>
        <h5>Řád a přísahy švýcarských spříseženců (listy 87v–91r)</h5>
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
            note="List 87v"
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
            note="List 88r"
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
            note="List 88v"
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
            note="List 89r"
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
            note="List 89v"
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
            note="List 90r"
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
            note="List 90v"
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
            note="List 91r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          <i>
            Řád a přísaha spříseženců a obecných Švýcarů, když táhnou do pole
            nebo posílají své hejtmany do pole
          </i>
        </p>
        <p>
          Item hejtman musí nejprve přísahat, že bude podporovat užitek a čest
          obecného lidu pod sebou a odvracet jeho škodu, že lid nikam nezavede
          ani nepodnikne žádné tažení sám za sebe bez vědomí a vůle rádců, kteří
          mu mají být dáni, a že v tom učiní to nejlepší, vše věrně a bez lsti.
        </p>
        <p>
          <i>Praporečník musí přísahat</i>
        </p>
        <p>
          Item že bude jak s korouhví, tak s praporcem zacházet věrně a
          pravdivě, bez vědomí a vůle hejtmana nikam netáhne, u korouhve i u
          praporce zemře i přežije a učiní v tom to nejlepší a nejprospěšnější,
          dokud mu tělo a život stačí, věrně a bez lsti.
        </p>
        <p>
          <i>Tak musí přísahat také podpraporečník</i>
        </p>
        <p>
          Item že bude s korouhví a praporcem zacházet věrně a pravdivě, dokud
          mu tělo a život stačí, bez vědomí hejtmana a praporečníka s korouhví a
          s praporcem nikam netáhne a učiní v tom to nejlepší a nejprospěšnější,
          věrně a bez lsti.
        </p>
        <p>
          <i>
            Ti, kdo jsou přiděleni ke korouhvi a praporci, musí všichni přísahat
          </i>
        </p>
        <p>
          Item že budou obě, korouhev i praporec, doprovázet a také na ně dávat
          pozor, a kdyby praporečník onemocněl nebo jinak nemohl konat nebo
          utrpěl škodu, že se pak chopí korouhve nebo praporce a budou je držet
          vztyčené, také že je jeden druhému podá, a u nich zemřou i přežijí,
          vše věrně a bez lsti.
        </p>
        <p>
          <i>Hejtman střelců musí přísahat takto</i>
        </p>
        <p>
          Item že bude podporovat užitek a čest obecného lidu, varovat před jeho
          škodou a odvracet ji a činit v tom to nejlepší, střelce pod sebou
          nezavede ani s nimi nepodnikne a nevykoná žádné zvláštní tažení bez
          vědomí a vůle hejtmana, vše věrně a bez lsti.
        </p>
        <p>
          <i>Stejně tak musí přísahat i všichni ostatní, kdo mají velení</i>
        </p>
        <p>
          Item praporečník střelců přísahá stejně jako vlastní praporečník a k
          tomu ještě, že bude hejtmanovi střelců poslušný v jeho tažení a také
          bez jeho vědomí a vůle s praporcem nikam netáhne atd.
        </p>
        <p>
          <i>
            Ti, kdo jsou postaveni před korouhví a praporcem a za nimi,
            přísahají takto
          </i>
        </p>
        <p>
          Item že zůstanou před korouhví a praporcem a za nimi, jak je kdo
          postaven, a pomohou je chránit, dokud jim tělo a život stačí.
        </p>
        <p>
          Item střelci přísahají, že nikam neodběhnou bez vědomí a vůle svého
          hejtmana.
        </p>
        <p>
          Item vozoví mistři přísahají, že každou noc, kdy se stojí u nepřátel,
          obhlédnou stráž a dohlédnou na to, aby byla dobře obsazená a opatřená,
          a učiní v tom to nejlepší, věrně a bez lsti.
        </p>
        <p>
          Item dále ke chvále a cti Boha všemohoucího a jeho důstojné matky a
          panny ustanovují a nařizují, a to musí také každý přísahat, že nikdo z
          nich nemá svévolně vbíhat a vcházet do žádného kostela, aby jej
          znesvětil; a zvláště co ke kostelu patří a je kostelním statkem, to z
          kostela neodnášet ani odtamtud nezcizovat; také důstojné kněžstvo, k
          tomu ženy a děti nehanět ani na ně svévolně nevztahovat ruku, také je
          nezneuctívat ani jim nečinit nic zlého.
        </p>
        <p>
          Item říkají k tomu také toto: Kdo by to přestoupil, toho mají
          potrestat na těle i na statku.
        </p>
        <p>
          Item také ať nikdo neutíká ani se nedá na útěk; a kdo by to
          přestoupil, ať ho ten, kdo je nejblíž a kdo to zpozoruje, pokud může,
          jako uprchlíka připraví o život; za to nemá být ani právem, ani žádnou
          pokutou nebo obtížením potrestán, ani tím propadnout soudu.
        </p>
        <p>
          Item a kdyby takový uprchlík unikl a byl pak později zajat, má se nad
          ním soudit jako nad křivopřísežným šelmou a ničemou.
        </p>
        <p>
          Item dá-li Bůh to štěstí, že bitvu vyhrajeme, ať pak nikdo druhého
          nesvléká ani neplení, dokud bitva zcela neskončí a dokud zcela
          nezvítězíme a neudržíme pole. Potom mají být padlí po poradě svlečeni,
          a až bude i to dokončeno, má se to všechno snést dohromady a pak to
          rovným dílem a věrně rozdělit každému podle počtu.
        </p>
        <p>
          Item říkají k tomuto bodu toto: Neboť z takového svlékání a plenění,
          děje-li se během boje, by často vznikla v té věci velká škoda a hanba.
        </p>
        <p>
          Item každý má zůstat ve svém šiku, jak mu bylo přikázáno táhnout, a
          nerušit jej ani z něj bez dovolení neutíkat; zůstat před korouhví a
          praporcem a za nimi, jak to který šik ukazuje.
        </p>
        <p>
          Item a když se také vezme nebo získá lup, ať je to dobytek nebo něco
          jiného, nemá jej nikdo bez dovolení svého hejtmana a rádců vyvážet z
          pole, a to proto, aby se z toho obec tím lépe nasytila, a také aby se
          to obci dávalo za rovnou, slušnou cenu, ne předraženě.
        </p>
        <p>
          Item také nikdo nemá pálit bez dovolení hejtmana a rádců, a ani pak se
          to nemá dělat, nýbrž tomu bránit a čekat tak dlouho, až lid projde
          napřed nebo skrz, aby zadní voj a zásoby nebyly zdrženy.
        </p>
        <p>
          Item také nikdo nemá hrát žádnou hru, ať se jmenuje či nazývá jakkoli,
          docela žádnou nevyjímaje ani nevynechávaje, bez vůle a dovolení
          hejtmana.
        </p>
        <p>
          Item říkají k tomu také tuto řeč: Neboť ze hry může vzejít mnoho
          nepřátelství a rozbrojů.
        </p>
        <p>Item také nikdo nemá zle přísahat.</p>
        <p>
          Item také má každý v nepřátelské zemi v poli mít na sobě svou zbroj a
          nosit u sebe svou zbraň, ve dne i v noci, ať jde do kostela nebo na
          cestu.
        </p>
        <p>
          Item také nikdo nemá odejít z pole nebo jinak od korouhve nebo od
          praporce bez vědomí a dovolení hejtmana, ani ven, ani domů; kdo by to
          však udělal, ten ztratil žold, který si na tom tažení vysloužil.
        </p>
        <p>
          Item dojde-li k bitvě, nemá nikdo dělat žádný křik ani povyk, nýbrž
          vzývat Boha a jeho důstojnou matku Marii, mít je před očima a s tím
          mužně a rytířsky bojovat a také si dobře vést, jak naši předkové vždy
          a odjakživa dobře činili.
        </p>
        <p>
          Item kdyby se také tovaryši mezi sebou pohádali, jeden nebo více, má
          tomu každý zabránit a rozdělit je a nestranit, nepostrkovat jednu
          stranu kupředu ani jí nepřispívat nebo nepomáhat a druhé zlovolně
          nedávat rány ani ji nesekat, nýbrž má se bez lsti přijmout mír a má
          být dán mír i celá věc (?) a nikdo nemá druhému mír odepřít, nýbrž mír
          dávat slovem i skutkem. A kdo poruší mír kletbou nebo nadávkou, toho
          mají hejtmani při svých přísahách potrestat na cti nebo na těle a
          statku.
        </p>
        <p>Item kdo však poruší mír skutky, tomu se utne hlava.</p>
        <p>
          Item zabije-li však někdo druhého v míru, je vrah a má být bez milosti
          dán na kolo, při přísaze.
        </p>
        <p>
          Item nikdo nemá na druhém mstít smrtelné nepřátelství po dobu, co se
          je v poli; a kdo to přestoupí, nad jeho tělem a statkem se má soudit
          podle práva.
        </p>
        <p>
          Item především se má každý vystříhat, aby nedělal žádné pozdvižení ani
          nevytrhl, a zvláště když by byli přítomni nepřátelé, leda by se to
          stalo s dovolením hejtmanů a v pořádku, jak to také užívali a zavedli
          naši předchůdci.
        </p>
        <p>
          Item také nikdo nemá rozbíjet žádný mlýn ani odnášet žádné nářadí,
          které k mlýnu patří, bez vědomí a vůle hejtmana.
        </p>
        <p>
          Item každý má přísahat, že bude škodit našim nepřátelům na těle i na
          statku, pokud tělo a statek nás všech i každého jednotlivého stačí, že
          bude poslušen hejtmana a jeho rozkazů, také nepodnikne žádné tažení
          ani přepad bez vědomí a vůle hejtmana a rádců a přitom nebude škodit
          našim přátelům, ani na těle, ani na statku, a že při naší odpřisáhnuté
          přísaze v boji nebo bitvě nikoho nebude šetřit (?), nýbrž každý, pokud
          může, bude škodit našim nepřátelům a zabíjet je.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>Obecná přísaha pacholků (listy 91v–93v)</h5>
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
            note="List 91v"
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
            note="List 92r"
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
            note="List 92v"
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
            note="List 93r"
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
            note="List 93v"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          <i>
            Toto níže psané je obecná přísaha, kterou knížata, páni nebo města
            dávají přísahat svým pacholkům, které najímají a vysílají
          </i>
        </p>
        <p>
          <i>Nejprve mají rotmistři a praporečníci přísahat takto</i>
        </p>
        <p>
          Kdyby mezi pacholky vzniklo nějaké pozdvižení nebo něco jiného, co by
          příslušelo trestat hejtmanovi, že se pak všichni rotmistři svými těly
          a vším, co zmohou, postaví ke svému hejtmanovi jménem N., dokud
          nebudou takové věci znovu utišeny a potrestány, jak se sluší nebo jak
          si to jmenovaný hejtman žádá.
        </p>
        <p>
          <i>Rovněž mají titíž rotmistři také slíbit a přísahat takto</i>
        </p>
        <p>
          Že budou svému jmenovanému hejtmanovi namísto a jménem mého
          milostivého pána atd. věrní, oddaní a poslušní a budou činit vše, co
          se v poli i jinak jménem téhož mého milostivého pána naskytne, a jak
          jim to jejich výše jmenovaný hejtman kdykoli nařídí.
        </p>
        <p>
          <i>Pak mají pacholci společně slíbit a přísahat</i>
        </p>
        <p>
          Že budou výše jmenovanému svému nejvyššímu hejtmanovi především a
          potom také svým rotmistrům věrní, poslušní a ochotní a budou činit
          vše, co se jménem mého milostivého pána v poli i jinak naskytne a bude
          příslušet činit, a jak a co jim jejich hejtman a rotmistr přikáže nebo
          nařídí, vše bez lsti.
        </p>
        <p>
          Kdo by však z pacholků byl v jednom nebo více bodech neposlušný nebo
          by se jinak nepatřičně choval nebo jednal, toho nebo ty mají rotmistři
          při svých přísahách oznámit hejtmanovi a ten proti němu nebo proti nim
          má zakročit trestem, jak se jemu a těm, které k sobě přibere, bude
          podle povahy každé věci zdát přiměřené a spravedlivé.
        </p>
        <p>
          Také nemají ani rotmistři, ani pacholci při svých přísahách konat
          žádné shromáždění, leda by se to stalo s vědomím, vůlí a dovolením
          výše jmenovaného hejtmana.
        </p>
        <p>
          Kdyby vzniklo nějaké pozdvižení, ať proti nepřátelům nebo přátelům,
          nebo mezi nimi samými, má každý rotmistr a pacholek při své
          odpřisáhnuté přísaze přiběhnout k praporci a odtamtud bez dovolení
          hejtmana neodstoupit.
        </p>
        <p>
          Ani rotmistři, ani pacholci nemají přátelům, stejně tak ani kuchařům,
          hostinským nebo svobodným dovozcům na trh brát ani krást, co je
          jejich, ani jim škodit, a mají také platit jejich stravu a jiné, aby
          si proto nikdo nestěžoval.
        </p>
        <p>
          Kdyby však někdo někomu něco vzal nebo mu zůstal dlužen, takže by
          přišla stížnost, má hejtman zařídit, aby to bylo zaplaceno z jeho
          žoldu a strženo mu, a má ho nicméně k tomu podle povahy jeho provinění
          také potrestat.
        </p>
        <p>
          Pacholci také nemají vycházet ze svého šiku ani na nepřátele, ani
          jinak za loupeží bez dovolení svého hejtmana.
        </p>
        <p>
          Rovněž nemá nikdo táhnout zpět domů bez vědomí a dovolení hejtmana,
          při své přísaze a k tomu také pod trestem na těle a statku.
        </p>
        <p>
          Pacholci se mají vystříhat, aby se navzájem sami nebili nebo
          nezraňovali; neboť kdo by byl z vlastní příčiny zraněn, takže by nebyl
          k potřebě, tomu se po tu dobu také nemá dostat žádný žold, a takové
          uvedené příčiny mají být ponechány na uvážení hejtmana a těch, které k
          sobě přibere.
        </p>
        <p>
          Každý pacholek má svou zbraň a zbroj, když se vrátí domů, odevzdat
          tam, kde je přijal, a při své přísaze nic z toho nenechat vzadu, leda
          by mu to nepřátelé nebo někdo jiný násilím odňali.
        </p>
        <p>
          A kdo by se, ať rotmistr nebo pacholek, svévolně rouhal Bohu nebo zle
          přísahal, toho má hejtman se svými přidělenými přísně potrestat, jak
          se mu podle zneužití zdá přiměřené.
        </p>
        <p>
          Pacholci také nemají při svých přísahách ubližovat katovi z Bádenu,
          který je určen, aby táhl s nimi k trestání zločinců, ani slovy, ani
          skutky; a kdyby proti němu někdo, z nich nebo z jiných, chtěl
          podniknout nějaké násilné nebo nepatřičné jednání, mají se k němu
          věrně postavit, podle svých sil ho chránit a hájit, stejně jako by byl
          obyčejným měšťanem ze země mého milostivého pána.
        </p>
        <p>
          <i>Žold jednoho každého</i>
        </p>
        <p>
          N., hejtmanovi, se má dát žold na jeho osobu dvanáct zlatých měsíčně,
          to je trojnásobný žold, a jeho pacholkovi čtyři zlaté každý měsíc,
          měsíc počítán za třicet dní.
        </p>
        <p>
          Každému rotmistrovi a praporečníkovi šest zlatých měsíčně, to je
          půldruhého žoldu.
        </p>
        <p>
          Každému <i>waybelovi</i>, pištci a bubeníkovi pět zlatých měsíčně a
          každému obecnému pacholkovi čtyři zlaté měsíčně.
        </p>
        <p>
          Kdyby však podnik netrval celý měsíc, nemá se všem výše psaným dlužit
          nic dalšího, než dát výše psaný žold podle poměru doby, kterou
          odsloužili, jak se ukáže, nebo jak by to přibližně vyšlo přes měsíc.
        </p>
        <p>
          Item k osmi kopím patří jedna puška a jedna halapartna. Item dvě
          bitevní pušky a deset hákovnic. Item na sto osob určen jeden vůz.
        </p>
        <p>
          Také nikdo nemá svévolně přísahat při Božím utrpení nebo jeho božských
          údech ani při slunci (?), nebi, hvězdách, zemi nebo tvorech.
        </p>
        <p>
          Nikdo nemá vloupat do kostela ani v něm brát nebo poškozovat, co
          náleží Bohu nebo kostelu.
        </p>
        <p>Nikdo se nemá dopustit násilí na kněžstvu ani brát, co je jeho.</p>
        <p>
          Nikdo nemá znásilňovat panny nebo ženy ani je hanět nebo zneuctívat.
        </p>
      </Col>
    </Row>
  </>
)
