import { Col, Row } from 'reactstrap'
import React from 'react'
import Link from 'next/link'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const OrderAndOathsOfTheSwissConfederates = () => (
  <>
    <Row>
      <Col>
        <div
          className="anchor"
          id="order-and-oaths-of-the-swiss-confederates"
        />
        <h4>
          The Order and Oaths of the Swiss Confederates and the Soldiers’ Oath
          from Seldeneck’s Codex
          <OdkazNaClanek id="order-and-oaths-of-the-swiss-confederates" />
        </h4>
        <p>
          In the codex Cod. Durlach 18, Seldeneck’s wagon order is followed by
          two texts on oaths and discipline in the army. Folios 87v–91r hold the
          order and oaths of the Swiss Confederates, headed “Die ordenung unnd
          der eyde der eydegenossenn unnd der gemeinenn schweytzer”, and folios
          91v–93v “der gemaynn ayd”, the common oath that princes, lords or
          towns have their soldiers swear, with disciplinary articles and rates
          of pay.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/structure/1609781"
          />
          <Qt publication={PUBLICATIONS.KDIH} /> After them come the order of
          the foot soldiers and Philip of Seldeneck’s letter to his son
          Frederick, translated{' '}
          <Link href="/german-military-orders-and-writings#philip-of-seldenecks-writings-on-battle-order">
            below
          </Link>
          .
        </p>
        <p>
          The Swiss order was written in a neat cursive by the same scribe as
          the wagon order. The recent description of the manuscript lists him as
          hand II, which wrote folios 78r–91r.
          <Qt publication={PUBLICATIONS.KDIH} /> Kurt Neubauer calls him scribe
          B, who entered both these texts in the book.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/20/"
            note="p. 16"
          />{' '}
          The common oath was written by another, rougher hand, which then
          continues with the order of the foot soldiers and the letter to
          Frederick. The recent description lists it as hand IV (folios
          91v–116r),
          <Qt publication={PUBLICATIONS.KDIH} /> Neubauer as scribe D, whom he
          identifies with Seldeneck’s eldest son Hans.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/21/"
            note="p. 17"
          />{' '}
          Max Jähns took this hand to be that of the owner of the book himself.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/324/mode/1up"
            note="p. 324"
          />
        </p>
        <p>
          The Swiss order is not Seldeneck’s own text. Neubauer recognised in it
          the war ordinance that the Confederates agreed on at the diet of
          Lucerne on 18 March 1476, shortly after the battle of Grandson, and
          that they were given in writing to take into the field. One of the
          copies made at the time survives in the Staatsarchiv Basel-Stadt
          (Politisches G 1,3, fols. 110–112), bound with the Basel copy of the
          record of the Lucerne diet, and according to Neubauer it was reliably
          edited by Gottlieb Friedrich Ochsenbein in{' '}
          <i>Die Urkunden der Belagerung und Schlacht von Murten</i> (Fribourg
          1876, pp. 46–48).
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/43/"
            note="pp. 39–40"
          />{' '}
          Another version, in places differing considerably from the original,
          was printed in 1580 by Christian Wurstisen in his Basel chronicle;
          according to Neubauer it has no connection with the version in
          Seldeneck’s codex.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/18/"
            note="p. 14"
          />{' '}
          Wurstisen’s wording was reprinted by Eugen von Frauenholz in{' '}
          <i>Das Heerwesen der Schweizer Eidgenossenschaft</i> (1936, appendix
          9, pp. 137 ff.).
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/66/"
            note="p. 62, n. 102"
          />
        </p>
        <p>
          According to Neubauer, the version in the codex is an adaptation
          rather than a copy. It takes over much of the original word for word
          but supplements it so that it could also be used for German
          mercenaries: it adds the oaths of the under-ensign, the captain of the
          shooters, the ensign of the shooters, the shooters and the wagon
          masters, which are not in the Basel original, always names the pennon
          beside the banner, leaves out the numbers of men assigned to the
          banner and placed before and behind it, and adds penalties for
          breaking the peace among the fellows. Where the original forbids
          taking prisoners in battle, the codex has “niemants zu zusehn”.
          Neubauer concludes that the scribe already had the adapted text in
          front of him, pointing to a corrected error on folio 88r, where the
          scribe wrote the words “vnnder jn das” and struck them out at once. He
          dates the entry to around 1480.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/45/"
            note="pp. 41–43"
          />{' '}
          The adaptation also keeps things that do not suit a mercenary army,
          for example the councillors without whose knowledge the captain may
          undertake nothing. According to Neubauer these are Swiss war
          councillors, unknown in the Landsknecht army.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/48/"
            note="p. 44"
          />{' '}
          Jähns read the two texts as counterparts: in his view they show how
          the organisation of the Swiss war communities became the model for the
          mercenary troops of princes and cities, and at the same time the
          difference between the soldiers levied by law in Switzerland and the
          freely hired mercenaries in the other parts of the Empire. Some of the
          general disciplinary provisions at the end of the Swiss order, he
          says, essentially agree with the old Sempach Letter.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/311/mode/1up"
            note="p. 311"
          />{' '}
          He regarded both the Swiss order and the common oath, like the wagon
          order, as texts taken over from elsewhere rather than Seldeneck’s own.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/325/mode/1up"
            note="p. 325"
          />
        </p>
        <p>
          The author of the common oath is not named. Neubauer attributed it to
          Philip of Seldeneck. On folio 93r the soldiers are to protect the
          “nochrichter von Badenn”, the executioner of Baden, like an ordinary
          burgher “auß meins gnedigen herren land”, and Seldeneck entered the
          service of Baden in 1484, when Margrave Christopher of Baden granted
          him, together with his brother-in-law Kraft of Großweier, the castle
          and village of Großweier as a fief. Neubauer therefore places the oath
          around or after 1484.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/48/"
            note="pp. 44–45"
          />{' '}
          Jähns considered the note on armament on folio 93v to be the latest
          entry in the book and saw in it the influence of the Swiss model.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/312/mode/1up"
            note="p. 312"
          />{' '}
          Instead of “zu hundert person”, however, he read “a hundred spears”;
          the manuscript has the abbreviation “pson”, that is “person”.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/94/"
            note="p. 90"
          />{' '}
          Neubauer calls the note unclear: he finds such a preponderance of
          firearms over spears improbable and leaves open what is meant by{' '}
          <i>bussen</i> and <i>streytbussen</i>.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/49/"
            note="pp. 45–46"
          />
        </p>
        <p>
          Notes on the transcription and translation: The text is transcribed
          from the digitised manuscript in the same way as the writings on
          battle order. Abbreviations are expanded and the spelling of the
          manuscript is kept; only <i>u</i> and <i>v</i>, <i>i</i> and <i>j</i>{' '}
          are written according to pronunciation, and capitalisation and
          punctuation are adjusted. The abbreviation <i>Jt</i>, with which the
          scribe of the Swiss order begins his articles, is expanded as{' '}
          <i>Item</i>. The headings of the oaths, which both scribes indent, are
          given in italics. Doubtful readings were checked against Neubauer’s
          edition. Uncertain readings are marked [?], letters supplied according
          to the sense are in square brackets, deletions are left out. On folio
          88r I read “auffrecht habenn”, Neubauer “hebenn”; on folio 93v I read
          “sunnen” with uncertainty, Neubauer “sumen”. In the heading on folio
          91v I read the abbreviation as “fursten”, like Neubauer; Jähns read
          “furstlichen”. Folio 90r has “welcher hinaus oder erheim”, probably in
          error for “weder”; the translation follows the sense. In place of the
          captain’s name the manuscript has N.
          <br />
          <Cit>Haubtman</Cit> (<i>hauptman</i>) is the captain,{' '}
          <Cit>fenderich</Cit> (<i>venderich, fennerich</i>) the ensign and{' '}
          <Cit>underfenerich</Cit> the under-ensign, <Cit>banner</Cit> the
          banner, <Cit>venlein</Cit> (<i>venlen, felen</i>) the pennon,{' '}
          <Cit>wagenmeister</Cit> the wagon master, <Cit>gesellen</Cit> the
          fellows and <Cit>nochrichter</Cit> the executioner;{' '}
          <Cit>rottmeister</Cit> is left as Rottmeister. <Cit>Reth</Cit> is
          translated as councillors, <Cit>gemein</Cit> as the community, in the
          soldiers’ oath as an assembly, <Cit>ufflauff</Cit> as tumult, and the
          set formula <Cit>getreulich unnd ongeverlich</Cit> as “faithfully and
          without guile”. <Cit>Hockennbussen</Cit> are hook guns;{' '}
          <Cit>streytbussen</Cit> is translated literally as battle guns,{' '}
          <Cit>waybell</Cit> as sergeant. The meaning of “niemants zu zusehn” on
          folio 91r and of the clause “sol der fridt unnd alle sach geben
          werden” on folio 90v is uncertain.
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>

    <Row>
      <Col>
        <h5>The order and oaths of the Swiss Confederates (fols. 87v–91r)</h5>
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
            note="fol. 87v"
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
            note="fol. 88r"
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
            note="fol. 88v"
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
            note="fol. 89r"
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
            note="fol. 89v"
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
            note="fol. 90r"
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
            note="fol. 90v"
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
            note="fol. 91r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          <i>
            The order and the oath of the Confederates and of the common Swiss
            when they go to the field or send their captains into a field
          </i>
        </p>
        <p>
          First, a captain must swear to further the profit and honour of the
          common people under him and to avert their harm, not to lead the
          people astray anywhere nor to undertake any expedition on his own
          without the knowledge and will of the councillors who are to be given
          to him, and to do his best therein, all faithfully and without guile.
        </p>
        <p>
          <i>An ensign must swear</i>
        </p>
        <p>
          That he will deal with the banner as well as with the pennon in faith
          and truth, and without the knowledge and will of a captain will go
          nowhere, and will die and live by the banner as by the pennon, and
          will do the best and most advantageous therein as far as his body and
          life can reach, faithfully and without guile.
        </p>
        <p>
          <i>Thus an under-ensign must also swear</i>
        </p>
        <p>
          To deal with the banner and the pennon in faith and truth as far as
          his body and life can reach, and without the knowledge of the captain
          and the ensign to go nowhere with the banner and with the pennon, and
          to do the best and most advantageous therein, faithfully and without
          guile.
        </p>
        <p>
          <i>Those who are given to the banner and the pennon must all swear</i>
        </p>
        <p>
          That they will escort both, banner and pennon, and also watch over
          them, so that if an ensign fell ill or otherwise could not act or came
          to harm, they will then take hold of the banner or the pennon and hold
          it upright, and also each will hand it to the other, and will die and
          live by it, all faithfully and without guile.
        </p>
        <p>
          <i>The captain of the shooters must swear thus</i>
        </p>
        <p>
          That he will further the profit and honour of the common people and
          warn of and avert their harm and do his best therein, and not lead the
          shooters under him astray nor undertake or carry out any separate
          expedition with them without the knowledge and will of a captain, all
          faithfully and without guile.
        </p>
        <p>
          <i>Likewise all others who hold command must also swear</i>
        </p>
        <p>
          The ensign of the shooters swears the same as the proper ensign, and
          in addition that he will be obedient to the captain of the shooters in
          his march, and also will go nowhere with the pennon without his
          knowledge and will, etc.
        </p>
        <p>
          <i>
            Those who are placed before and behind the banner and the pennon
            swear thus
          </i>
        </p>
        <p>
          That they will stay before and behind the banner and the pennon, as
          each one is placed, and help to protect them as far as their body and
          life can reach.
        </p>
        <p>
          The shooters swear not to run off anywhere without the knowledge and
          will of their captain.
        </p>
        <p>
          The wagon masters swear that every night, when one is near the
          enemies, they will inspect the watch and see to it that it is well
          manned and provided for, and do their best therein, faithfully and
          without guile.
        </p>
        <p>
          Further, to the praise and honour of God almighty and his worthy
          mother and maiden, they ordain and order, and this too everyone must
          swear, that none of them shall wantonly run and go into any church to
          desecrate it; and in particular, whatever belongs to the church and is
          church property, not to carry it away from the church nor to alienate
          it from there; also not to revile the worthy priesthood, and the women
          and children besides, nor to lay a wanton hand on them, also not to
          dishonour them nor to do them any evil.
        </p>
        <p>
          They also say this to it: Whoever transgresses this shall be punished
          in body and goods.
        </p>
        <p>
          Also, that no one shall flee or take to flight; and whoever
          transgresses this, that then the one nearest by who notices it shall,
          as far as he can, bring that fugitive from life to death; for this he
          shall not be punished by law nor by any fine or burden, nor have
          incurred any court.
        </p>
        <p>
          And if such a fugitive escaped, and if he is captured afterwards, he
          shall be judged as a perjured rogue and villain.
        </p>
        <p>
          If God gives the fortune that we win a battle, that then no one shall
          strip or plunder another until the battle is wholly over and we have
          wholly won the victory and held the field. After that the fallen shall
          be stripped by counsel, and when that too is done, all of it shall be
          put together and then shared out equally and faithfully to each by
          number.
        </p>
        <p>
          They say this to this article: For from such stripping and plundering,
          where it happens during the fight, great harm and shame would often be
          done to the cause.
        </p>
        <p>
          Everyone shall stay in his formation as he has been ordered to march,
          and not break it nor run away from it without leave; stay before and
          behind the banner and the pennon, as each formation shows.
        </p>
        <p>
          And when plunder is taken or won, be it cattle or other things, no one
          shall take it out of the field without leave of his captain and the
          councillors, and this so that the community may be the better fed from
          it, and also that it be given to the community for an equal, fair
          price, not overcharged.
        </p>
        <p>
          Also no one shall burn without leave of a captain and the councillors,
          and even then this shall not be done, but prevented, and one shall
          wait until the people have marched ahead or through, so that the
          rearguard and the provisions are not hindered.
        </p>
        <p>
          Also no one shall play any game, whatever it is called or named, none
          at all excepted or set aside, without the will and leave of a captain.
        </p>
        <p>
          They also say these words to it: For much enmity and strife can arise
          from gaming.
        </p>
        <p>Also no one shall swear wickedly.</p>
        <p>
          Also everyone in the enemy’s land in the field shall have his harness
          on and carry his weapon with him, by day and by night, whether he goes
          to church or on the road.
        </p>
        <p>
          Also no one shall go out of the field or otherwise away from the
          banner or the pennon without the knowledge and leave of a captain,
          neither out nor home; whoever does so, however, has lost the pay he
          has earned on that campaign.
        </p>
        <p>
          If it comes to a battle, no one shall raise any cry or uproar, but
          call upon God and his worthy mother Mary and keep them before his
          eyes, and with that fight manfully and knightly and also acquit
          himself well, as our forefathers always and ever did well.
        </p>
        <p>
          If the fellows also fall to quarrelling among themselves, one or more,
          then everyone shall prevent it and part them and not take sides, not
          push one party forward nor give it support or help, nor maliciously
          deal blows to the other or hew at it, but peace shall be taken without
          guile, and the peace and the whole matter shall be given (?), and no
          one shall refuse peace to another, but give the peace in word and
          deed. And whoever breaks the peace with a curse or with an insult, the
          captains shall punish him by their oaths in his honour or in his body
          and goods.
        </p>
        <p>
          But whoever breaks the peace with deeds shall have his head struck
          off.
        </p>
        <p>
          If one kills another during the peace, he is a murderer, and he shall
          be put on a wheel without mercy, by the oath.
        </p>
        <p>
          No one shall avenge a deadly feud on another while one is in the
          field; and whoever transgresses this, his body and goods shall be
          judged according to law.
        </p>
        <p>
          Above all things everyone shall beware of making any tumult or any
          setting out, and especially when the enemies are present, unless it be
          done with the leave of the captains and in order, as our forebears
          also used and handed it down.
        </p>
        <p>
          Also no one shall break any mill nor carry away any gear belonging to
          the mill without the knowledge and will of a captain.
        </p>
        <p>
          Everyone shall swear to damage our enemies in body and goods as far as
          the body and goods of all of us and of each one can reach, and to be
          obedient to a captain and his commands, also to make no expedition or
          raid without the knowledge and will of a captain and the councillors,
          and in doing so not to harm our friends, neither in body nor in goods,
          and by our sworn oath to spare no one (?) in a fight or battle, but
          each, as far as he can, to damage and kill our enemies.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>The common oath of the soldiers (fols. 91v–93v)</h5>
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
            note="fol. 91v"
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
            note="fol. 92r"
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
            note="fol. 92v"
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
            note="fol. 93r"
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
            note="fol. 93v"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          <i>
            Written hereafter is the common oath which princes, lords or towns
            have their soldiers whom they hire and send swear
          </i>
        </p>
        <p>
          <i>First, the Rottmeister and ensigns shall swear thus</i>
        </p>
        <p>
          If any tumult or anything else should arise among the soldiers that it
          would fall to a captain to punish, that then all the Rottmeister will
          stand by their captain, by name N., with their bodies and all their
          power, until such matters are quieted again and punished as is fitting
          or as the said captain desires.
        </p>
        <p>
          <i>Likewise the same Rottmeister shall also promise and swear thus</i>
        </p>
        <p>
          To be faithful, loyal and obedient to their named captain in place and
          on behalf of my gracious lord etc., and to do all that may arise in
          the field and otherwise on behalf of the same my gracious lord, and as
          they are instructed by their aforesaid captain at any time.
        </p>
        <p>
          <i>Then the soldiers shall jointly promise and swear</i>
        </p>
        <p>
          To be faithful, obedient and willing first of all to their aforesaid
          chief captain, and after him also to their Rottmeister, to do
          everything that may arise and be due to be done on behalf of my
          gracious lord in the field and otherwise, and how and what they are
          bidden or instructed by their captain and Rottmeister, all without
          guile.
        </p>
        <p>
          But whoever among the soldiers is disobedient in one or more points,
          or otherwise behaves or acts improperly, him or them the Rottmeister
          shall report by their oaths to the captain, who shall then take
          punishment in hand against him or them as seems fitting and just to
          him and to those whom he takes with him, according to the
          circumstances of each matter.
        </p>
        <p>
          Neither the Rottmeister nor the soldiers shall, by their oaths, hold
          any assembly, unless it be done with the knowledge, will and leave of
          the aforesaid captain.
        </p>
        <p>
          If any tumult should arise, whether against the enemies or friends or
          among themselves, every Rottmeister and soldier shall by his sworn
          oath run to the pennon and not withdraw from there without the
          captain’s leave.
        </p>
        <p>
          Neither Rottmeister nor soldiers shall take or steal what belongs to
          the friends, likewise to cooks, innkeepers or the free suppliers of
          the market, or damage them, and they shall also pay for their fare and
          other things, so that no complaint arises on that account.
        </p>
        <p>
          But if anyone takes anything from someone or remains in his debt, so
          that a complaint comes, the captain shall see to it that this is paid
          from that man’s pay and deducted from him, and shall nonetheless also
          punish him for it according to the nature of his offence.
        </p>
        <p>
          The soldiers also shall not leave their formation, neither against the
          enemies nor otherwise for plunder, without the leave of their captain.
        </p>
        <p>
          Likewise no one shall march home again without the knowledge and leave
          of the captain, by his oath and besides on pain of body and goods.
        </p>
        <p>
          The soldiers shall beware of striking or injuring one another; for
          whoever is wounded through causes of his own, so that he cannot be
          used, shall get no pay for that time, and such stated causes shall be
          left to the judgement of the captain and of those whom he takes with
          him.
        </p>
        <p>
          Every soldier, when he comes home again, shall hand over his weapon
          and harness at the place where he received them, and by his oath leave
          none of it behind, unless it is taken from him by force by the enemies
          or otherwise.
        </p>
        <p>
          And whoever, be he Rottmeister or soldier, wantonly blasphemes God or
          swears wickedly, the captain with those assigned to him shall punish
          him severely, as seems fitting to him according to the abuse.
        </p>
        <p>
          The soldiers also shall not, by their oaths, offend the executioner of
          Baden, since he is appointed to march along for the punishment of
          evildoers, neither with words nor with deeds; and if anyone, of them
          or of others, should attempt any violent or improper act against him,
          they shall faithfully stand by him and protect and uphold him
          according to their power, just as if he were a common burgher from my
          gracious lord’s land.
        </p>
        <p>
          <i>The pay of each</i>
        </p>
        <p>
          To N., the captain, one shall give as pay for his person twelve
          guilders a month, that is threefold pay, and to his servant four
          guilders each month, thirty days reckoned for a month.
        </p>
        <p>
          To every Rottmeister and ensign six guilders a month, that is pay and
          a half.
        </p>
        <p>
          To every sergeant, piper and drummer five guilders a month, and to
          every common soldier four guilders a month.
        </p>
        <p>
          But if the business should not last a whole month, then one shall owe
          all those written above nothing further than to give the pay written
          above in proportion to the time they have served, as it turns out, or
          as it would come to over a month, approximately.
        </p>
        <p>
          To eight spears belong one handgun and one halberd. Two battle guns
          and ten hook guns. To a hundred persons one wagon assigned.
        </p>
        <p>
          Also no one shall wantonly swear by God’s passion or his divine limbs,
          nor by the sun (?), heaven, stars, earth or creatures.
        </p>
        <p>
          No one shall break into churches, nor take or damage anything in them
          that belongs to God or the church.
        </p>
        <p>
          No one shall commit any outrage against the priesthood nor take what
          is theirs.
        </p>
        <p>No one shall rape maidens or women nor revile or dishonour them.</p>
      </Col>
    </Row>
  </>
)
