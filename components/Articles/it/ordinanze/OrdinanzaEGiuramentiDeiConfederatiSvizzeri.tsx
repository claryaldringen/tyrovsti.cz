import { Col, Row } from 'reactstrap'
import React from 'react'
import Link from 'next/link'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const OrdinanzaEGiuramentiDeiConfederatiSvizzeri = () => (
  <>
    <Row>
      <Col>
        <div
          className="anchor"
          id="ordinanza-e-giuramenti-dei-confederati-svizzeri"
        />
        <h4>
          L’ordinanza e i giuramenti dei Confederati svizzeri e il giuramento
          dei fanti dal codice di Seldeneck
          <OdkazNaClanek id="ordinanza-e-giuramenti-dei-confederati-svizzeri" />
        </h4>
        <p>
          Nel codice Cod. Durlach 18 l’ordinanza dei carri di Seldeneck è
          seguita da due testi sui giuramenti e sulla disciplina nell’esercito.
          Ai fogli 87v–91r si trovano l’ordinanza e i giuramenti dei Confederati
          svizzeri, intitolati «Die ordenung unnd der eyde der eydegenossenn
          unnd der gemeinenn schweytzer», ai fogli 91v–93v «der gemaynn ayd», il
          giuramento comune che principi, signori o città fanno prestare ai loro
          fanti, con articoli disciplinari e tariffe del soldo.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/structure/1609781"
          />
          <Qt publication={PUBLICATIONS.KDIH} /> Dopo di essi vengono
          l’ordinanza dei fanti e la lettera di Filippo di Seldeneck al figlio
          Federico, tradotte{' '}
          <Link href="/ordinanze-militari-tedesche#scritti-di-seldeneck-sull-ordinamento-delle-truppe">
            più avanti
          </Link>
          .
        </p>
        <p>
          L’ordinanza svizzera fu scritta in una corsiva accurata dallo stesso
          scriba dell’ordinanza dei carri. La descrizione recente del
          manoscritto lo registra come mano II, che scrisse i fogli 78r–91r.
          <Qt publication={PUBLICATIONS.KDIH} /> Kurt Neubauer lo chiama scriba
          B, che inserì nel libro entrambi questi testi.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/20/"
            note="p. 16"
          />{' '}
          Il giuramento comune fu scritto da un’altra mano, più rozza, che
          prosegue poi con l’ordinanza dei fanti e con la lettera a Federico. La
          descrizione recente la registra come mano IV (fogli 91v–116r),
          <Qt publication={PUBLICATIONS.KDIH} /> Neubauer come scriba D, che
          identifica con il figlio maggiore di Seldeneck, Hans.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/21/"
            note="p. 17"
          />{' '}
          Max Jähns riteneva questa mano quella del proprietario stesso del
          libro.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/324/mode/1up"
            note="p. 324"
          />
        </p>
        <p>
          L’ordinanza svizzera non è un testo di Seldeneck. Neubauer vi
          riconobbe l’ordinanza di guerra che i Confederati concordarono alla
          dieta di Lucerna il 18 marzo 1476, poco dopo la battaglia di Grandson,
          e che ricevettero per iscritto da portare in campo. Uno degli
          esemplari di allora si conserva nello Staatsarchiv Basel-Stadt
          (Politisches G 1,3, ff. 110–112), legato all’esemplare basilese del
          verbale della dieta di Lucerna, e secondo Neubauer è stato pubblicato
          in modo affidabile da Gottlieb Friedrich Ochsenbein in{' '}
          <i>Die Urkunden der Belagerung und Schlacht von Murten</i> (Friburgo
          1876, pp. 46–48).
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/43/"
            note="pp. 39–40"
          />{' '}
          Un’altra versione, in alcuni punti molto diversa dall’originale, fu
          stampata nel 1580 da Christian Wurstisen nella sua cronaca di Basilea;
          secondo Neubauer non ha alcun rapporto con la versione del codice di
          Seldeneck.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/18/"
            note="p. 14"
          />{' '}
          Il testo di Wurstisen è stato ristampato da Eugen von Frauenholz in{' '}
          <i>Das Heerwesen der Schweizer Eidgenossenschaft</i> (1936, allegato
          9, pp. 137 sgg.).
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/66/"
            note="p. 62, nota 102"
          />
        </p>
        <p>
          Secondo Neubauer la versione del codice è più un rifacimento che una
          copia. Riprende gran parte dell’originale alla lettera, ma lo integra
          in modo che potesse servire anche per i mercenari tedeschi: aggiunge i
          giuramenti del sottoalfiere, del capitano dei tiratori, dell’alfiere
          dei tiratori, dei tiratori e dei maestri dei carri, che nell’originale
          di Basilea non ci sono, accanto alla bandiera nomina sempre anche il
          pennone, tralascia il numero degli uomini assegnati alla bandiera e
          posti davanti e dietro di essa e aggiunge le pene per la rottura della
          pace tra i compagni. Dove l’originale vieta di fare prigionieri in
          battaglia, il codice ha «niemants zu zusehn». Neubauer conclude che lo
          scriba aveva già davanti a sé il testo rifatto, e lo dimostra con un
          errore corretto al foglio 88r, dove lo scriba scrisse le parole
          «vnnder jn das» e le cancellò subito. Data la trascrizione intorno al
          1480.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/45/"
            note="pp. 41–43"
          />{' '}
          Il rifacimento conserva anche ciò che non si addice a un esercito
          mercenario, per esempio i consiglieri senza la cui conoscenza il
          capitano non deve intraprendere nulla. Secondo Neubauer si tratta dei
          consiglieri di guerra svizzeri, che l’esercito dei lanzichenecchi non
          conosceva.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/48/"
            note="p. 44"
          />{' '}
          Jähns leggeva i due testi come controparti: secondo lui mostrano come
          l’organizzazione delle comunità guerriere svizzere divenne il modello
          per le truppe mercenarie di principi e città, e insieme la differenza
          tra i fanti levati per legge in Svizzera e i mercenari liberamente
          assoldati nelle altre parti dell’Impero. Alcune delle disposizioni
          disciplinari generali alla fine dell’ordinanza svizzera, a suo dire,
          concordano in sostanza con l’antica Lettera di Sempach.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/311/mode/1up"
            note="p. 311"
          />{' '}
          Considerava sia l’ordinanza svizzera sia il giuramento comune, come
          l’ordinanza dei carri, testi ripresi da altrove piuttosto che opere di
          Seldeneck.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/325/mode/1up"
            note="p. 325"
          />
        </p>
        <p>
          L’autore del giuramento comune non è indicato. Neubauer lo attribuì a
          Filippo di Seldeneck. Al foglio 93r i fanti devono proteggere il
          «nochrichter von Badenn», il boia di Baden, come un comune cittadino
          «auß meins gnedigen herren land», e Seldeneck entrò al servizio del
          Baden nel 1484, quando il margravio Cristoforo di Baden gli diede in
          feudo, insieme al cognato Kraft di Großweier, il castello e il
          villaggio di Großweier. Neubauer colloca perciò il giuramento intorno
          al 1484 o dopo.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/48/"
            note="pp. 44–45"
          />{' '}
          Jähns riteneva la nota sull’armamento al foglio 93v l’annotazione più
          recente del libro e vi vedeva l’influsso del modello svizzero.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/312/mode/1up"
            note="p. 312"
          />{' '}
          Al posto di «zu hundert person», però, lesse «cento picche»; nel
          manoscritto c’è l’abbreviazione «pson», cioè «person».
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/94/"
            note="p. 90"
          />{' '}
          Neubauer definisce la nota poco chiara: ritiene improbabile una tale
          prevalenza delle armi da fuoco sulle picche e lascia aperto che cosa
          si intenda con <i>bussen</i> e <i>streytbussen</i>.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/49/"
            note="pp. 45–46"
          />
        </p>
        <p>
          Note sulla trascrizione e sulla traduzione: il testo è trascritto dal
          facsimile digitale del manoscritto come gli scritti sull’ordinamento
          delle truppe. Le abbreviazioni sono sciolte e la grafia del
          manoscritto è mantenuta; solo <i>u</i> e <i>v</i>, <i>i</i> e <i>j</i>{' '}
          sono scritte secondo la pronuncia, maiuscole e punteggiatura sono
          adattate. L’abbreviazione <i>Jt</i>, con cui lo scriba dell’ordinanza
          svizzera inizia gli articoli, è sciolta in <i>Item</i>. I titoli dei
          giuramenti, che entrambi gli scribi rientrano, sono in corsivo. Le
          letture dubbie sono state verificate sull’edizione di Neubauer. Le
          letture incerte sono segnate con [?], le lettere integrate secondo il
          senso sono tra parentesi quadre, le cancellature sono omesse. Al
          foglio 88r leggo «auffrecht habenn», Neubauer «hebenn»; al foglio 93v
          leggo con incertezza «sunnen», Neubauer «sumen». Nel titolo al foglio
          91v leggo l’abbreviazione come «fursten», come Neubauer; Jähns lesse
          «furstlichen». Al foglio 90r si legge «welcher hinaus oder erheim»,
          probabilmente per errore invece di «weder»; la traduzione segue il
          senso. Al posto del nome del capitano il manoscritto ha N.
          <br />
          <Cit>Haubtman</Cit> (<i>hauptman</i>) è il capitano,{' '}
          <Cit>fenderich</Cit> (<i>venderich, fennerich</i>) l’alfiere e{' '}
          <Cit>underfenerich</Cit> il sottoalfiere, <Cit>banner</Cit> la
          bandiera, <Cit>venlein</Cit> (<i>venlen, felen</i>) il pennone,{' '}
          <Cit>rottmeister</Cit> il caposquadra, <Cit>wagenmeister</Cit> il
          maestro dei carri, <Cit>gesellen</Cit> i compagni e{' '}
          <Cit>nochrichter</Cit> il boia. <Cit>Reth</Cit> è tradotto con
          consiglieri, <Cit>gemein</Cit> con comunità, nel giuramento dei fanti
          con assemblea, <Cit>ufflauff</Cit> con tumulto e la formula fissa{' '}
          <Cit>getreulich unnd ongeverlich</Cit> con «fedelmente e senza
          inganno». <Cit>Hockennbussen</Cit> sono archibugi a gancio;{' '}
          <Cit>streytbussen</Cit> è tradotto alla lettera con archibugi da
          battaglia, <Cit>waybell</Cit> con sergente. Il senso di «niemants zu
          zusehn» al foglio 91r e della frase «sol der fridt unnd alle sach
          geben werden» al foglio 90v non è sicuro.
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>

    <Row>
      <Col>
        <h5>
          L’ordinanza e i giuramenti dei Confederati svizzeri (ff. 87v–91r)
        </h5>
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
            note="f. 87v"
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
            note="f. 88r"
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
            note="f. 88v"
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
            note="f. 89r"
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
            note="f. 89v"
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
            note="f. 90r"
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
            note="f. 90v"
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
            note="f. 91r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          <i>
            L’ordinanza e il giuramento dei Confederati e degli Svizzeri comuni
            quando vanno in campo o mandano i loro capitani in un campo
          </i>
        </p>
        <p>
          Anzitutto un capitano deve giurare di promuovere l’utile e l’onore del
          popolo comune sotto di lui e di stornarne il danno, di non condurre il
          popolo da nessuna parte a sua rovina né di intraprendere alcuna
          spedizione per conto proprio senza la conoscenza e la volontà dei
          consiglieri che gli devono essere dati, e di fare in ciò il meglio,
          tutto fedelmente e senza inganno.
        </p>
        <p>
          <i>Un alfiere deve giurare</i>
        </p>
        <p>
          Che tratterà sia la bandiera sia il pennone con fedeltà e verità e
          senza la conoscenza e la volontà di un capitano non andrà da nessuna
          parte, e presso la bandiera come presso il pennone morirà e scamperà,
          e farà in ciò il meglio e il più vantaggioso, fin dove arrivano il suo
          corpo e la sua vita, fedelmente e senza inganno.
        </p>
        <p>
          <i>Così deve giurare anche un sottoalfiere</i>
        </p>
        <p>
          Di trattare la bandiera e il pennone con fedeltà e verità, fin dove
          arrivano il suo corpo e la sua vita, e senza la conoscenza del
          capitano e dell’alfiere di non andare da nessuna parte con la bandiera
          e con il pennone, e di fare in ciò il meglio e il più vantaggioso,
          fedelmente e senza inganno.
        </p>
        <p>
          <i>
            Quelli che sono assegnati alla bandiera e al pennone devono tutti
            giurare
          </i>
        </p>
        <p>
          Che scorteranno entrambi, bandiera e pennone, e vi faranno anche
          attenzione, affinché, se un alfiere si ammalasse o altrimenti non
          potesse agire o subisse danno, essi allora afferrino la bandiera o il
          pennone e lo tengano ritto, e anche che l’uno lo porga all’altro, e
          presso di esso moriranno e scamperanno, tutto fedelmente e senza
          inganno.
        </p>
        <p>
          <i>Il capitano dei tiratori deve giurare così</i>
        </p>
        <p>
          Che promuoverà l’utile e l’onore del popolo comune, ne avvertirà e ne
          stornerà il danno e farà in ciò il meglio, e non condurrà a rovina i
          tiratori sotto di lui né intraprenderà o farà con loro alcuna
          spedizione particolare senza la conoscenza e la volontà di un
          capitano, tutto fedelmente e senza inganno.
        </p>
        <p>
          <i>
            Allo stesso modo devono giurare anche tutti gli altri che hanno un
            comando
          </i>
        </p>
        <p>
          L’alfiere dei tiratori giura come il vero alfiere e in più che sarà
          obbediente al capitano dei tiratori nella sua marcia e anche che senza
          la sua conoscenza e volontà non andrà da nessuna parte con il pennone
          ecc.
        </p>
        <p>
          <i>
            Quelli che sono posti davanti e dietro la bandiera e il pennone
            giurano così
          </i>
        </p>
        <p>
          Che rimarranno davanti e dietro la bandiera e il pennone, come
          ciascuno è posto, e aiuteranno a proteggerli, fin dove arrivano il
          loro corpo e la loro vita.
        </p>
        <p>
          I tiratori giurano di non correre via da nessuna parte senza la
          conoscenza e la volontà del loro capitano.
        </p>
        <p>
          I maestri dei carri giurano che ogni notte, quando si è presso i
          nemici, ispezioneranno la guardia e baderanno che sia ben fornita di
          uomini e provvista, e faranno in ciò il meglio, fedelmente e senza
          inganno.
        </p>
        <p>
          Inoltre, a lode e onore di Dio onnipotente e della sua degna madre e
          vergine, essi stabiliscono e ordinano, e anche questo ciascuno deve
          giurare, che nessuno di loro deve correre ed entrare temerariamente in
          alcuna chiesa per profanarla; e in particolare ciò che appartiene alla
          chiesa ed è bene della chiesa, non portarlo via dalla chiesa né
          alienarlo di là; anche non oltraggiare il degno clero, e inoltre le
          donne e i bambini, né mettere su di loro mano temeraria, né
          disonorarli né far loro alcun male.
        </p>
        <p>
          Dicono anche questo in proposito: chi trasgredisse ciò, lo si deve
          punire nel corpo e nei beni.
        </p>
        <p>
          Anche che nessuno fugga né si dia alla fuga; e chi trasgredisse ciò,
          che allora il più vicino che se ne accorga, per quanto può, porti quel
          fuggitivo dalla vita alla morte; per questo non deve essere punito né
          per legge né con alcuna ammenda o gravame, né essere incorso in alcun
          giudizio.
        </p>
        <p>
          E se un tale fuggitivo scappasse e venisse poi catturato, lo si deve
          giudicare come un furfante spergiuro e scellerato.
        </p>
        <p>
          Se Dio ci dà la fortuna di vincere una battaglia, che allora nessuno
          spogli o saccheggi l’altro finché la battaglia non sia del tutto
          finita e noi non abbiamo del tutto conseguito la vittoria e tenuto il
          campo. Dopo, per decisione presa in consiglio, si devono spogliare i
          caduti, e quando anche questo sarà compiuto, si deve mettere tutto
          insieme e poi spartirlo in parti uguali e fedelmente a ciascuno
          secondo il numero.
        </p>
        <p>
          Su questo punto dicono così: perché da tale spogliare e saccheggiare,
          se avviene durante il combattimento, spesso ne verrebbero alla causa
          gran danno e vergogna.
        </p>
        <p>
          Ciascuno deve rimanere nel suo schieramento, come gli è stato
          comandato di marciare, e non romperlo né allontanarsene correndo senza
          permesso; rimanere davanti e dietro la bandiera e il pennone, come
          indica ciascuno schieramento.
        </p>
        <p>
          E quando si prende o si conquista una preda, sia bestiame o altro,
          nessuno deve portarla fuori dal campo senza il permesso del suo
          capitano e dei consiglieri, e ciò affinché la comunità ne sia tanto
          meglio sfamata, e anche che sia data alla comunità per un prezzo
          uguale e giusto, non maggiorato.
        </p>
        <p>
          Anche nessuno deve appiccare il fuoco senza il permesso di un capitano
          e dei consiglieri, e anche allora non lo si deve fare, ma impedirlo e
          aspettare finché il popolo non sia passato avanti o attraverso,
          affinché la retroguardia e le vettovaglie non siano ostacolate.
        </p>
        <p>
          Anche nessuno deve giocare alcun gioco, comunque si chiami o si
          denomini, nessuno affatto eccettuato o messo da parte, senza la
          volontà e il permesso di un capitano.
        </p>
        <p>
          Dicono anche queste parole in proposito: perché dal gioco possono
          nascere molta inimicizia e discordia.
        </p>
        <p>Anche nessuno deve fare giuramenti malvagi.</p>
        <p>
          Anche ciascuno in terra nemica, in campo, deve avere indosso la sua
          armatura e portare con sé la sua arma, di giorno e di notte, che vada
          in chiesa o per strada.
        </p>
        <p>
          Anche nessuno deve allontanarsi dal campo o altrimenti dalla bandiera
          o dal pennone senza la conoscenza e il permesso di un capitano, né
          fuori né a casa; chi però lo facesse ha perduto il soldo che ha
          guadagnato in quella spedizione.
        </p>
        <p>
          Se si giunge a una battaglia, nessuno deve fare grida né tumulto, ma
          invocare Dio e la sua degna madre Maria e averli davanti agli occhi, e
          con ciò combattere virilmente e cavallerescamente e anche comportarsi
          bene, come i nostri antenati hanno sempre e da sempre fatto bene.
        </p>
        <p>
          Se anche i compagni venissero a lite tra loro, uno o più, allora
          ciascuno deve prevenirlo e separarli e non prendere parte, non
          spingere avanti una parte né darle appoggio o aiuto, né dare
          malignamente colpi all’altra o menare fendenti, ma si deve accettare
          la pace senza inganno, e la pace e tutta la questione devono essere
          date (?), e nessuno deve rifiutare la pace all’altro, ma dare alla
          pace le parole e le opere. E chi rompe la pace con una bestemmia o con
          un’ingiuria, i capitani lo devono punire per i loro giuramenti
          nell’onore oppure nel corpo e nei beni.
        </p>
        <p>Ma chi rompe la pace con i fatti, gli si taglia la testa.</p>
        <p>
          Se però uno uccide l’altro durante la pace, è un assassino, e lo si
          deve mettere sulla ruota senza grazia, per il giuramento.
        </p>
        <p>
          Nessuno deve vendicare sull’altro una faida mortale finché si è in
          campo; e chi trasgredisce ciò, sul suo corpo e sui suoi beni si deve
          giudicare secondo il diritto.
        </p>
        <p>
          Soprattutto ciascuno si deve guardare dal fare alcun tumulto e anche
          alcuna partenza, e specialmente quando i nemici fossero presenti, a
          meno che non avvenga con il permesso dei capitani e in ordine, come
          anche i nostri predecessori hanno usato e tramandato.
        </p>
        <p>
          Anche nessuno deve rompere alcun mulino né portare via alcun attrezzo
          che appartenga al mulino senza la conoscenza e la volontà di un
          capitano.
        </p>
        <p>
          Ciascuno deve giurare di danneggiare i nostri nemici nel corpo e nei
          beni, fin dove arrivano il corpo e i beni di tutti noi e di ciascuno,
          e di essere obbediente a un capitano e ai suoi comandi, anche di non
          fare alcuna spedizione né alcun colpo di mano senza la conoscenza e la
          volontà di un capitano e dei consiglieri, e con ciò di non danneggiare
          i nostri amici, né nel corpo né nei beni, e per il nostro giuramento
          prestato, in un combattimento o in una battaglia, di non risparmiare
          nessuno (?), ma ciascuno, per quanto può, deve danneggiare e uccidere
          i nostri nemici.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>Il giuramento comune dei fanti (ff. 91v–93v)</h5>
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
            note="f. 91v"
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
            note="f. 92r"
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
            note="f. 92v"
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
            note="f. 93r"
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
            note="f. 93v"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          <i>
            Qui di seguito è scritto il giuramento comune che principi, signori
            o città fanno prestare ai fanti che assoldano e mandano
          </i>
        </p>
        <p>
          <i>Anzitutto i capisquadra e gli alfieri devono giurare così</i>
        </p>
        <p>
          Se tra i fanti sorgesse un qualche tumulto o altro che spettasse al
          capitano punire, che allora tutti i capisquadra con i loro corpi e con
          tutto ciò che possono si schierino con il loro capitano, di nome N.,
          finché tali cose non siano di nuovo sedate e punite, come si conviene
          o come il detto capitano richiede.
        </p>
        <p>
          <i>
            Allo stesso modo gli stessi capisquadra devono anche promettere e
            giurare così
          </i>
        </p>
        <p>
          Di essere fedeli, devoti e obbedienti al loro capitano nominato, in
          luogo e per conto del mio grazioso signore ecc., e di fare tutto ciò
          che accadrà in campo e altrove per conto dello stesso mio grazioso
          signore, e come saranno istruiti in ogni tempo dal loro capitano
          suddetto.
        </p>
        <p>
          <i>Poi i fanti devono tutti insieme promettere e giurare</i>
        </p>
        <p>
          Di essere fedeli, obbedienti e volenterosi anzitutto verso il loro
          suddetto capitano supremo e poi anche verso i loro capisquadra, di
          fare tutto ciò che per conto del mio grazioso signore in campo e
          altrove accadrà e spetterà di fare, e come e quanto sarà loro
          comandato o prescritto dal loro capitano e caposquadra, tutto senza
          inganno.
        </p>
        <p>
          Ma chi tra i fanti fosse disobbediente in uno o più punti, o si
          comportasse o agisse altrimenti in modo sconveniente, costui o costoro
          i capisquadra lo devono denunciare per i loro giuramenti al capitano,
          il quale contro di lui o di loro deve procedere con la punizione, come
          a lui e a quelli che prenderà con sé sembrerà conveniente e giusto
          secondo le circostanze di ciascuna cosa.
        </p>
        <p>
          Anche né i capisquadra né i fanti devono, per i loro giuramenti,
          tenere alcuna assemblea, a meno che non avvenga con la conoscenza, la
          volontà e il permesso del suddetto capitano.
        </p>
        <p>
          Se sorgesse un qualche tumulto, sia contro i nemici o gli amici, sia
          tra loro stessi, ogni caposquadra e fante, per il suo giuramento
          prestato, deve accorrere al pennone e non allontanarsene senza il
          permesso del capitano.
        </p>
        <p>
          Né i capisquadra né i fanti devono prendere né rubare ciò che
          appartiene agli amici, così pure ai cuochi, agli osti o a chi porta
          liberamente merci al mercato, né danneggiarli, e devono anche pagare
          il loro vitto e altro, affinché per questo non sorga alcuna lagnanza.
        </p>
        <p>
          Ma se qualcuno prendesse qualcosa a qualcuno o gli restasse debitore,
          sicché venisse una lagnanza, il capitano deve provvedere che ciò sia
          pagato dal soldo di costui e gli sia detratto, e deve nondimeno anche
          punirlo secondo la natura della sua mancanza.
        </p>
        <p>
          I fanti inoltre non devono uscire dal loro schieramento né contro i
          nemici né altrimenti per far bottino senza il permesso del loro
          capitano.
        </p>
        <p>
          Allo stesso modo nessuno deve tornarsene a casa senza la conoscenza e
          il permesso del capitano, per il suo giuramento e inoltre sotto pena
          del corpo e dei beni.
        </p>
        <p>
          I fanti si devono guardare dal colpirsi o ferirsi tra loro; perché chi
          fosse ferito per cause sue proprie, sicché non potesse essere
          impiegato, non deve ricevere alcun soldo per quel tempo, e tali cause
          addotte devono essere rimesse alla valutazione del capitano e di
          quelli che egli prende con sé.
        </p>
        <p>
          Ogni fante, quando torna a casa, deve consegnare la sua arma e la sua
          armatura nel luogo dove le ha ricevute e, per il suo giuramento, non
          lasciarne indietro nulla, a meno che non gli vengano tolte a forza dai
          nemici o altrimenti.
        </p>
        <p>
          E chi, sia caposquadra o fante, bestemmia temerariamente Dio o fa
          giuramenti malvagi, il capitano con i suoi assistenti lo deve punire
          severamente, come secondo l’abuso gli sembra conveniente.
        </p>
        <p>
          I fanti inoltre, per i loro giuramenti, non devono offendere il boia
          di Baden, poiché egli è incaricato di marciare con loro per punire i
          malfattori, né con parole né con opere; e se qualcuno, di loro o di
          altri, volesse intraprendere contro di lui un qualche atto violento o
          sconveniente, devono schierarsi fedelmente con lui e proteggerlo e
          difenderlo secondo le loro forze, proprio come se fosse un comune
          cittadino della terra del mio grazioso signore.
        </p>
        <p>
          <i>Il soldo di ciascuno</i>
        </p>
        <p>
          A N., il capitano, si devono dare come soldo per la sua persona dodici
          fiorini al mese, cioè triplo soldo, e al suo servitore quattro fiorini
          ogni mese, trenta giorni contati per un mese.
        </p>
        <p>
          A ogni caposquadra e alfiere sei fiorini al mese, cioè soldo e mezzo.
        </p>
        <p>
          A ogni sergente, pifferaio e tamburino cinque fiorini al mese, e a
          ogni fante comune quattro fiorini al mese.
        </p>
        <p>
          Ma se l’impresa non durasse un mese intero, non si deve a tutti i
          suddetti nulla di più che dare il soldo suddetto in proporzione al
          tempo che avessero servito, come risulta, o come verrebbe a cadere
          oltre un mese, approssimativamente.
        </p>
        <p>
          A otto picche appartengono un archibugio e un’alabarda. Due archibugi
          da battaglia e dieci archibugi a gancio. A cento persone assegnato un
          carro.
        </p>
        <p>
          Anche nessuno deve giurare temerariamente per la passione di Dio o per
          le sue membra divine, né per il sole (?), il cielo, le stelle, la
          terra o le creature.
        </p>
        <p>
          Nessuno deve fare irruzione nelle chiese, né prendervi o danneggiarvi
          ciò che spetta a Dio o alla chiesa.
        </p>
        <p>
          Nessuno deve usare violenza al clero né prendere ciò che gli
          appartiene.
        </p>
        <p>
          Nessuno deve violentare fanciulle o donne né oltraggiarle o
          disonorarle.
        </p>
      </Col>
    </Row>
  </>
)
