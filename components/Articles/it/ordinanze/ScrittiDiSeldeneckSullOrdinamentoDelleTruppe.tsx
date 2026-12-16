import { Col, Row } from 'reactstrap'
import React from 'react'
import Link from 'next/link'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { ImageWithTitle } from '../../../ImageWithTitle/ImageWithTitle'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const ScrittiDiSeldeneckSullOrdinamentoDelleTruppe = () => (
  <>
    <Row>
      <Col>
        <div
          className="anchor"
          id="scritti-di-seldeneck-sull-ordinamento-delle-truppe"
        />
        <h4>
          Gli scritti di Filippo di Seldeneck sull’ordinamento delle truppe,
          fine del XV secolo
          <OdkazNaClanek id="scritti-di-seldeneck-sull-ordinamento-delle-truppe" />
        </h4>
        <p>
          Dopo l’ordinanza dei carri di Seldeneck, nel codice Cod. Durlach 18
          furono scritti altri testi militari. Ai fogli 87v–91r si trovano
          l’ordinanza e i giuramenti dei Confederati svizzeri, ai fogli 91v–93v
          il giuramento comune che principi, signori e città fanno prestare ai
          loro fanti (tradotti entrambi{' '}
          <Link href="/ordinanze-militari-tedesche#ordinanza-e-giuramenti-dei-confederati-svizzeri">
            sopra
          </Link>
          ), ai fogli 94r–96r un’ordinanza dei fanti per una battaglia campale
          con tre schizzi e ai fogli 101r–116r una lettera di Filippo di
          Seldeneck al figlio Federico su come ordinare un esercito in campo. I
          fogli 96v–100v e 116v–122v sono rimasti bianchi; dal foglio 123r
          seguono le figure del Vegezio.
          <Qt
            publication={PUBLICATIONS.DURLACH18}
            href="https://digital.blb-karlsruhe.de/blbhs/content/structure/1609781"
          />
          <Qt publication={PUBLICATIONS.KDIH} /> Qui sono tradotti l’ordinanza
          dei fanti e l’intera lettera a Federico. Kurt Neubauer, che ha
          pubblicato l’edizione critica del «libro di guerra» di Seldeneck,
          divide la lettera in due trattati: l’ordinamento della cavalleria in
          campo (fogli 101r–111r) e un’ordinanza per grandi eserciti e battaglie
          (fogli 111v–116r).
          <Qt publication={PUBLICATIONS.MRFH} />
        </p>
        <p>
          Toman riteneva che questi trattati li avesse scritti per i figli negli
          spazi vuoti lo stesso Seldeneck da vecchio, e ne pubblicò soltanto
          l’ordinanza dei carri.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:93623095-6ff0-44b0-b4cd-e22e76c52925"
          />{' '}
          Al foglio 111v, però, Seldeneck scrive degli schieramenti usati ai
          suoi tempi in Boemia, Polonia, Prussia e Austria che non vi fu
          presente di persona e li conosce dai racconti dei vecchi, e al foglio
          115v ricorda ciò che in gioventù sentiva spesso dai vecchi guerrieri e
          aggiunge di essere stato presente quando fu fatta una tale
          disposizione, ma che quella volta non si giunse a battaglia. Max Jähns
          distinse dopo l’ordinanza dei carri prima la mano accurata di uno
          scrivano che scrisse anche l’ordinanza svizzera, e poi una mano più
          rozza, secondo lui con ogni probabilità quella del proprietario
          stesso, le cui annotazioni erano separate da lunghe pause. Come
          l’ordinanza dei carri, considerava l’ordinanza svizzera e il
          giuramento dei fanti piuttosto testi ripresi, l’ordinanza dei fanti e
          la lettera al figlio invece senz’altro opera di Seldeneck, e datava
          l’ultimo di questi testi al più tardi al 1480.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/324/mode/1up"
            note="pp. 324–325"
          />{' '}
          Neubauer attribuì le annotazioni dei fogli 91v–116r al figlio maggiore
          di Seldeneck, Hans, che secondo lui le scrisse sotto dettatura del
          padre o da una sua minuta. Si basa sulla frase del foglio 114v,
          secondo cui il padre non aveva confidato il suo consiglio a nessuno
          tranne Hans, fratello di Federico, «der dirs geschriben hott, als du
          siechst».
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/21/"
            note="pp. 17–18"
          />{' '}
          La descrizione più recente del manoscritto riprende questa mano, ma
          afferma che il rinvio al foglio 114v non è stato possibile
          verificarlo.
          <Qt publication={PUBLICATIONS.KDIH} /> La frase si trova
          effettivamente al foglio 114v del manoscritto, si veda la trascrizione
          qui sotto.
        </p>
        <p>
          Neubauer data l’ordinanza dei fanti con ogni probabilità agli anni
          1487–1490, con certezza agli anni 1485–1493.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/53/"
            note="p. 49"
          />{' '}
          Secondo lui la lettera a Federico fu scritta prima del 1494: Federico
          si trovava allora nel «nyder lanndt», cioè nei Paesi Bassi borgognoni,
          e il padre gli consiglia come grido di battaglia «Burgund».
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/54/"
            note="p. 50"
          />{' '}
          Data l’intero libro agli anni 1480–1493.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/62/"
            note="p. 58"
          />{' '}
          Secondo la descrizione più recente, la filigrana della carta rimanda
          all’ultimo quarto del XV secolo.
          <Qt publication={PUBLICATIONS.KDIH} />
        </p>
        <p>
          L’ordinanza dei fanti descrive uno schieramento quadrato, uno
          schieramento rivolto su due fronti, uno schieramento appoggiato a un
          ostacolo del terreno e uno schieramento di marcia che all’allarme si
          trasforma in schieramento di battaglia. Jähns lesse al foglio 94r
          «Zihen 1000 knecht» e interpretò lo schieramento come un rettangolo
          quattro volte più largo che profondo.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/325/mode/1up"
            note="pp. 325–326"
          />{' '}
          Il manoscritto ha «zehen tausent», cioè diecimila fanti, cento per
          fila, come aveva già osservato Hermann Escher.
          <Qt
            publication={PUBLICATIONS.NEUBAUER1963}
            href="https://ds.ub.uni-bielefeld.de/viewer/image/1037994/52/"
            note="p. 48"
          />{' '}
          Nella lettera a Federico, Seldeneck spiega prima come nella sua terra
          si fa il «bestellen ein feld», cioè come si dispone la cavalleria a
          cuneo intorno alla bandiera, dove stanno i tiratori e i ragazzi, come
          si cavalca, come si osserva il nemico, come si attacca, si insegue e
          si divide il bottino. Nel secondo trattato descrive l’ordinamento dei
          grandi eserciti come lo si usava ai suoi tempi in Boemia, Polonia e
          Prussia e da ultimo in Austria, e alla fine aggiunge consigli su come
          scacciare in campo la fame e la sete.
          <Qt
            publication={PUBLICATIONS.JAHNS1889}
            href="https://archive.org/details/geschichtederkr00jhgoog/page/328/mode/1up"
            note="pp. 328–333"
          />
        </p>
        <p>
          Note sulla trascrizione e sulla traduzione: il testo è trascritto dal
          manoscritto digitalizzato. Le abbreviazioni sono sciolte e la grafia
          del manoscritto è mantenuta; soltanto <i>u</i> e <i>v</i>, <i>i</i> e{' '}
          <i>j</i> sono scritte secondo la pronuncia, maiuscole e punteggiatura
          sono adattate. Il piccolo arco con cui lo scrivano distingue la{' '}
          <i>u</i> dalla <i>n</i> non è riprodotto. Le letture dubbie sono state
          controllate sull’edizione di Neubauer. Le letture incerte sono segnate
          [?], i passi illeggibili [...], le lettere integrate secondo il senso
          sono tra parentesi quadre. Le aggiunte sopra la riga e a margine sono
          inserite nel testo, le cancellature sono omesse. I paragrafi lunghi
          dell’ordinanza dei fanti ai fogli 94r–94v sono divisi secondo il
          senso.
          <br />
          La parola <Cit>spies</Cit> (<i>spis</i>) indica sia la picca o lancia
          sia chi la porta, <Cit>helmparten</Cit> sia le alabarde sia gli
          alabardieri; <Cit>schuczen</Cit> sono i tiratori, <Cit>glitt</Cit> (
          <i>glid, gelit</i>) una fila dello schieramento, <Cit>banner</Cit> (
          <i>panier</i>) la bandiera, <Cit>felen</Cit> (<i>fenlein</i>) un
          pennone e <Cit>hauff</Cit> una schiera. <Cit>Gefirde ordenung</Cit> è
          tradotto con schieramento quadrato, <Cit>veltgeschucz</Cit> con pezzo
          da campo e <Cit>reysiger zewck</Cit> con cavalleria. <Cit>Spicz</Cit>{' '}
          è la punta del cuneo della cavalleria, cioè la prima fila e le file
          davanti alla bandiera; <Cit>knaben</Cit> sono i ragazzi che cavalcano
          con i cavalieri, e <Cit>verlorn schuczen</Cit> i tiratori perduti, il
          cui nome Seldeneck spiega al foglio 112v. Il grido di battaglia e le
          parole d’ordine del foglio 104r restano nell’originale, come i nomi{' '}
          <i>rennfelein</i>, <i>brennfelein</i>, <i>örtterer</i>,{' '}
          <i>renn kue</i>, <i>flug</i> e <i>Berchtumb</i>, per i quali non c’è
          una traduzione sicura.
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>

    <Row>
      <Col>
        <h5>Ordinanza dei fanti per una battaglia campale (ff. 94r–96r)</h5>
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
            note="f. 94r"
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
            note="f. 94v"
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
            note="f. 95r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Ora io, Filippo di Seldeneck, voglio scrivere per i miei figli ed
          eredi, a memoria e perché la migliorino, un’ordinanza dei fanti per
          una battaglia campale in un campo piano o largo, come farla con
          cavalieri e fanti; e i fanti si devono comportare come segue.
        </p>
        <p>
          Uno schieramento quadrato deve essere così: se nel campo ci sono
          diecimila fanti, conviene mettere cento uomini in una fila, uno in
          meno o in più, perché in una fila deve esserci sempre un numero
          dispari. Se poi si hanno molti tiratori, si possono mettere metà
          picchieri e metà tiratori uno accanto all’altro, ma i tiratori sul
          lato sinistro. Se però i tiratori non sono tanti quanti i picchieri,
          li si può restringere e fare tante file quante si può, e mescolare tra
          loro i balestrieri o gli arcieri, oppure metterli da soli nel mezzo. E
          quando ciò è fatto, si devono mettere nel mezzo la bandiera e i
          pennoni, e un pennone nell’avanguardia alla decima fila, nella
          retroguardia lo stesso, e davanti alla bandiera tre file con alabarde
          e anche tre dietro di essa, e dal lato dei tiratori un’ala con
          picchieri, otto file da cinque, come trappola, presso le bandiere, per
          le armi corte (?). E poi gli alabardieri rimanenti si devono
          distribuire sempre nella seconda o terza fila, secondo che se ne
          abbiano molti o pochi, tra i picchieri e i tiratori, finché siano
          tutti distribuiti e pareggiati. Così lo schieramento è chiuso.
        </p>
        <p>
          Se però non ci fossero tanti tiratori, lo schieramento si deve fare
          tutto di picchieri e alabardieri, come sta scritto sopra, e dei
          tiratori si devono fare due gruppi, un gruppo davanti sul lato
          sinistro accanto ai picchieri e l’altra parte dietro sul lato destro.
          Se si volesse attaccare il gruppo posteriore, affinché non ci si debba
          più voltare, i tiratori sono sempre sul lato sinistro. E le picche
          devono restare sempre alzate finché non si vede da dove li si vuole
          attaccare. E quando li si attacca davanti al gruppo, abbassano le
          picche davanti alla bandiera, e quelli dietro devono tenere le picche
          alzate e restare fermi. E se poi li si attacca da dietro, si voltano,
          e le picche di dietro si abbassano e quelle davanti si rialzano.
        </p>
        <p>
          Se poi si ha un pezzo da campo e lo si vuole portare nascosto, lo si
          deve portare nello schieramento, nel mezzo, davanti alla bandiera;
          anche questo mi sembra il meglio. Se invece non si vuole portare il
          pezzo nascosto, deve stare anch’esso dal lato dei tiratori.
        </p>
        <p>
          Se c’è poi della cavalleria, essa sa bene ordinarsi da sola secondo il
          campo o il luogo, e mantenere sempre lo schieramento.
        </p>
        <p>
          Che la gente sia di meno o di più, i capitani devono sempre fare il
          conto del numero, perché sappiano come riuscire con le file nello
          schieramento, in modo da poterlo chiudere.
        </p>
        <p>
          Qui di seguito voglio mostrare con una breve descrizione e con figure
          come si deve fare e disporre lo schieramento dei fanti. Picchieri e
          alabardieri devono essere distribuiti mescolati tra loro, come sta
          scritto sopra con precisione.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={6}
        src="seldeneck/durlach18-95r.jpg"
        width={1000}
        height={1000}
        title={<>Schizzo del foglio 95r</>}
        href="seldeneck/durlach18-95r.jpg"
      />
      <Col md={6}>
        <p>
          Schizzo del foglio 95r: in alto a sinistra tiratori (<i>schuczen</i>),
          in alto e in basso al centro un pennone (<i>felen</i>), sopra e sotto
          la bandiera tre file di alabardieri ciascuna (<i>helmparten</i>),
          accanto alla bandiera (<i>banner</i>) da ogni lato due cerchietti con
          l’abbreviazione del pennone, a sinistra e a destra della bandiera
          un’ala con picchieri (<i>flugel mit spiessen</i>), in basso a destra
          tiratori (<i>schuczen</i>).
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
            note="f. 95v"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Se un corpo di fanti ha un vantaggio nel campo, sia acqua, fossato,
          altura o bosco, deve fare il suo schieramento così: i picchieri sul
          lato destro e i tiratori sul lato sinistro, per tutta la lunghezza
          dello schieramento, e dal lato dei tiratori, verso la bandiera, un’ala
          con picchieri per l’arma più corta (?), come sta lo schieramento,
          affinché possano sempre voltarsi e coprire i loro tiratori con le
          picche.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={6}
        src="seldeneck/durlach18-95v.jpg"
        width={1000}
        height={905}
        title={<>Schizzo del foglio 95v</>}
        href="seldeneck/durlach18-95v.jpg"
      />
      <Col md={6}>
        <p>
          Schizzo del foglio 95v: sopra le colonne tiratori (<i>schuczen</i>) e
          picchieri (<i>spis</i>), a sinistra un’ala con picchieri (
          <i>flugell mit spiessen</i>), al centro la bandiera (<i>banner</i>)
          tra quattro cerchietti vuoti, a destra in alto e in basso alabardieri
          (<i>helmparth</i>).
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
            note="f. 96r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Quando i fanti marciano in ordine, devono fare le file secondo quanti
          sono: se sono cinquecento, fa’ cinque uomini per fila. Se però sono
          mille, fa’ e ordina nove o undici uomini per fila. E secondo quanti
          sono e anche secondo il campo o la strada, si devono fare lo
          schieramento e la marcia. E i tiratori devono essere divisi, metà in
          testa, l’altra metà in coda, e dietro ai tiratori di testa metà dei
          picchieri, poi gli alabardieri, e la bandiera e i pennoni in mezzo
          agli alabardieri, poi l’altra metà dei picchieri e per ultimi di nuovo
          tiratori. E quando viene l’allarme, si devono condurre le due parti
          dei picchieri l’una accanto all’altra e spingere nel mezzo gli
          alabardieri e la bandiera, e i tiratori di testa si devono tenere
          anch’essi davanti e mettere sul lato sinistro, i tiratori di coda allo
          stesso modo. E così lo schieramento è fatto direttamente dalla marcia,
          come sta scritto sopra.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={6}
        src="seldeneck/durlach18-96r.jpg"
        width={1000}
        height={313}
        title={<>Schizzo del foglio 96r</>}
        href="seldeneck/durlach18-96r.jpg"
      />
      <Col md={6}>
        <p>
          Schizzo del foglio 96r, lo schieramento di marcia: tiratori (
          <i>schuczen</i>), picchieri (<i>spis</i>), alabardieri (
          <i>helmparth</i>), una bandiera disegnata tra gli alabardieri,
          alabardieri, picchieri, tiratori.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>
          Lettera al figlio Federico: l’ordinamento della cavalleria in campo
          (ff. 101r–111r)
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
            note="f. 101r"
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
            note="f. 101v"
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
            note="f. 102r"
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
            note="f. 102v"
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
            note="f. 103r"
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
            note="f. 103v"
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
            note="f. 104r"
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
            note="f. 104v"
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
            note="f. 105r"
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
            note="f. 105v"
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
            note="f. 106r"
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
            note="f. 106v"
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
            note="f. 107r"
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
            note="f. 107v"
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
            note="f. 108r"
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
            note="f. 108v"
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
            note="f. 109r"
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
            note="f. 109v"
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
            note="f. 110r"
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
            note="f. 110v"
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
            note="f. 111r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Federico di Seldeneck, poiché hai scritto a tuo fratello e hai
          desiderato ricevere da me, come tuo padre, istruzione, dicendo che ti
          è necessario sapere come ordinare il campo e, per prima cosa, se si
          conquistasse un bottino, a chi il cavallo, la spada e l’armatura
          migliori, anche con quali parole il pennone, anche a chi sia più
          giusto affidare il campo, e che cosa si debba dire ai compagni prima e
          poi, tutti insieme o separatamente, e a chi debbano badare, e come
          ciascuno si debba comportare, e con quali parole tutto ciò si debba
          fare nel modo più conveniente: su questo vorresti soprattutto ricevere
          istruzione da me. Tuo fratello mi ha fatto leggere questo biglietto.
          Ne ho anche preso conoscenza e avrei gioia (?) di poter insegnare e
          dare istruzione a te e ai tuoi fratelli e sorelle, e a ciascuno in
          particolare, su ciò che vi si addicesse fare e da cui riceveste molto
          onore e utilità, e che aveste tale grazia da Dio, e l’indicazione di
          ciò che vi si addice, da me e da nessun altro che ve l’avesse fatto e
          volesse essere lodato da voi per avervelo insegnato, e averne anche da
          voi ringraziamento (?). A questo sarei obbligato verso di voi e tenuto
          a farlo, e voglio quindi darti risposta e chiarimento su questa tua
          domanda, per quanto ne so. E per prima cosa voglio istruirti, come
          scrivi, su come si debba ordinare il campo, secondo l’uso che vige nel
          costume di questi paesi. Ma come sia presso di te nei Paesi Bassi,
          meno bene o meglio, devi vederlo tu stesso lì, e quale sia da ritenere
          il migliore, e regolarti di conseguenza.
        </p>
        <p>
          Per prima cosa, quando la cavalleria arriva tutta (?) nel campo, se
          spetta a te ordinare il campo, il primo discorso è questo: «Cari
          signori, amici e compagni, ecc., accostatevi; fate uscire tutti i
          ragazzi e spostarsi da una parte.» E se vuoi che anche gli armati
          escano a parte, lo devi anche chiedere. E se nella schiera ci sono
          persone onorevoli, mandate a servire, allora bisogna cominciare con
          discorsi cortesi, che altrimenti verso la gente del paese e la gente
          di corte non sarebbero così necessari; e se c’è da aspettarsi che si
          farà qualcosa contro i nemici, bisogna annunciarlo cortesemente, e i
          due punti appena toccati, così:
        </p>
        <p>
          «Cari signori, amici e compagni, ecc. Ci toccherà passare per un luogo
          o un paese, o fermarci per un po’, dove c’è da aspettarsi che i nemici
          ci osserveranno e che avremo a che fare con loro.»
        </p>
        <p>
          Oppure, se non ci fosse nessuna delle due cose, o se si deve passare
          per un paese o un luogo che sia pericoloso, e tuttavia per prudenza
          vuoi fare e ordinare uno schieramento, puoi dirne il motivo: «Cari
          signori e amici, poiché intendiamo cavalcare verso un luogo o una
          località, sarebbe bene che avessimo il nostro schieramento e lo
          mantenessimo. Perché anche altra gente cavalca di là: se qualcuno si
          imbattesse in noi, che non ci trovi senza ordine e scompaginati, a
          nostra onta o derisione. Per prevenire questo o provvedervi, voglio
          fare uno schieramento.»
        </p>
        <p>
          «Perciò, cari signori e amici, vi prego da parte del mio grazioso
          signore: a chi venga affidato qualcosa, lo faccia e lo accetti di buon
          grado. Il mio grazioso signore ne renderà merito a ciascuno secondo il
          suo stato, lo ripagherà e lo riconoscerà benignamente, e io stesso,
          per parte mia, ne renderò merito volentieri.»
        </p>
        <p>
          E quando hai fatto questo discorso, puoi aspettare un poco prima di
          parlare oltre, se qualcuno volesse rispondere a questo tuo discorso,
          in questo senso o in altro simile: «Siamo qui e vogliamo fare ciò che
          è bene, ecc.»
        </p>
        <p>
          E se ritieni che nella schiera ci siano di quelli che potrebbero avere
          qualche contesa l’uno con l’altro, allora di’: «Cari signori, amici e
          compagni, ecc. Poiché ci aspettiamo di dover agire contro i nemici, se
          qualcuno avesse qualche contesa con un altro, lo prego di lasciarla
          stare in pace e di non intraprendere nulla di ostile l’uno contro
          l’altro, finché ciascuno sia di nuovo al sicuro (?), affinché non ci
          danneggiamo a vicenda e non rallegriamo così i nostri nemici, e
          affinché anche il nostro intento non possa essere guastato. Ma chi non
          volesse farlo, cosa che non credo, lo faccia sapere ora, affinché ci
          si possa regolare e agire di conseguenza.» Che a ciò rispondano o no
          quelli che avessero malanimo l’uno contro l’altro, devi regolarti e
          agire di conseguenza. Poi passa all’ordinamento, per fare il tuo
          schieramento.
        </p>
        <p>
          E allora, a colui al quale vuoi dare e affidare la bandiera e che ti
          sembra adatto a ciò, parla così o in modo simile: «Grazioso o caro N.,
          vi affido la bandiera e vi prego di farvi avanti; io ordinerò accanto
          a voi e davanti a voi, come si conviene.»
        </p>
        <p>
          E se costui, o un altro a cui fosse affidato qualcosa di simile, si
          schermisse con parole cortesi dall’accettarlo, così: «Trovi qui molte
          persone prodi e buone, che ne sono più degne e più capaci di me; a uno
          di loro vorrai affidarlo, ecc.»
        </p>
        <p>
          A ciò rispondi con tali o simili discorsi cortesi: «Caro N., non
          vogliate rifiutarvi di farlo, perché la bandiera con voi è senza
          dubbio ben custodita, ecc.»
        </p>
        <p>
          E se vuoi dargli subito la bandiera, puoi farlo. Se invece vuoi
          tenerla finché il campo sia ordinato, va pure bene. Ma dove c’è una
          grande cavalleria, conviene dare subito la bandiera a costui; la si
          può anche lasciar sventolare o lasciarla avvolta attorno alla lancia,
          come a ciascuno sembra bene secondo il momento, ecc.
        </p>
        <p>
          E se colui che ha la bandiera è così elevato o così degno d’onore che
          vuoi dargli tu stesso la bandiera in mano, fallo con parole cortesi
          come queste: «Prendete questa bandiera. Dio voglia dare a voi e a
          tutti noi con essa molta fortuna, onore e vittoria, ecc.»
        </p>
        <p>
          Questa bandiera puoi darla tu stesso a colui al quale è o sarà
          affidata, oppure ordinare a uno dei tuoi o a un altro di farlo,
          secondo quanto la persona è degna d’onore o quanto tu le sei benevolo.
        </p>
        <p>
          Poi chiama uno dopo l’altro, ciascuno con il suo nome: «N., accostati
          alla bandiera, il più vicino, sul lato destro.» «N., accostati dopo di
          lui sul lato destro.» «N., accostati dopo di lui sul lato destro.»
        </p>
        <p>
          E poi: «N., accostati il più vicino alla bandiera sul lato sinistro.»
          E ancora: «N., accostati dopo di lui sul lato sinistro della
          bandiera.» Fa’ così (?) finché non hai completato il numero su ciascun
          lato della bandiera nella stessa fila, ecc.
        </p>
        <p>
          Poi ordina a uno di mettersi davanti alla bandiera, e accanto a quei
          due (?) anche su ciascun lato il suo numero, come hai appreso appena
          sopra. Fa’ così via via fino alla punta.
        </p>
        <p>
          E se nel campo c’è un principe che non ha o non vuole avere alcun
          incarico, ordinalo il più vicino dietro la bandiera, e accanto a lui
          due in più di quanti sono nella fila presso la bandiera, e dietro di
          lui anche una fila o due, secondo che tu abbia molta o poca gente.
        </p>
        <p>
          Poi, se c’è un <i>rennfelein</i> o un <i>brennfelein</i> o altre
          piccole schiere, ordinale, la schiera più grande per prima, ciascuna
          secondo il suo numero, oppure fa’ in modo che siano ordinate così,
          come sta scritto sopra, ecc.
        </p>
        <p>
          Poi chiama colui o coloro ai quali vuoi affidare i tiratori; e se
          tutti costoro, con i loro armati (?), hanno lance, non importa, anzi è
          bene. E di’ loro così: «Caro N., vi affido il comando dei tiratori, e
          vogliate dividere i tiratori in due o tre parti o schiere e dare a
          ciascuna parte un capitano, affinché, se avessi bisogno di una parte e
          mandassi a chiederla a voi, possiate mandarmi quel numero tanto più
          rapidamente, ecc.»
        </p>
        <p>
          Poi da’ anche ai ragazzi un capitano a parte, due, tre o più, con
          l’ordine che, se si venisse al fatto e a uno scontro e a una
          battaglia, si mettano allora in coda alla schiera e badino se qualcuno
          degli amici venga disarcionato nello scontro o in altro modo privato
          del cavallo, perché lo aiutino a salire sul cavallo di un ragazzo
          vicino a lui, affinché costui possa tornare a combattere e venire in
          aiuto degli amici nella battaglia; e ordina anche ai ragazzi di badare
          ai capitani e di non allontanarsi da loro, ecc.
        </p>
        <p>
          E tali capitani dei ragazzi devono essere almeno un nobile e alcuni
          armati che abbiano già visto la cosa più volte. Se per
          l’equipaggiamento o per l’età non sono tenuti in grande
          considerazione, lì non importa; costoro sono comunque buoni per
          questo. Perché accade assai spesso che per colpa dei ragazzi si
          produca una fuga, dove con loro non ci sono capitani esperti, ecc.
        </p>
        <p>
          Quando hai così ordinato tutto il campo e disposto ognuno a tuo
          piacimento o come è indicato sopra, allora ordina a tutti di
          accostarsi di nuovo a te, e così: «Cari signori, ecc., accostatevi
          tutti qui e ognuno badi al suo cavallo, perché nessuno faccia danno a
          un altro, ecc.»
        </p>
        <p>
          E poi parla di nuovo ad alta voce così: «Cari signori e amici e N.,
          ecc., abbiamo intenzione di fare o intraprendere qualcosa contro il
          nemico, oppure passeremo per il paese dei nemici, o anche accanto ai
          borghi dei nemici o di quelli che non ci vogliono bene, oppure ci
          fermeremo o indugeremo per un po’ in un luogo. Perciò c’è da
          aspettarsi che i nemici ci osserveranno e forse avranno a che fare con
          noi, o forse tenteranno di danneggiarci o di battersi con noi.»
          Secondo come ti pare che le cose ti stiano davanti agli occhi, così
          devi disporre le parole in modo conforme e dirle, ecc.
        </p>
        <p>
          «Perciò, cari signori e amici, ecc., vi prego tutti e ciascuno di
          stare quieti e obbedienti, e che ciascuno presti attenzione e badi al
          capitano al quale è assegnato, a ciò che vi ordinano di fare, e che
          nessuno intraprenda, tratti o faccia nulla per conto proprio. Se però
          qualcuno, nonostante ciò, intraprendesse qualcosa per conto proprio
          senza ordine del suo capitano o del capitano supremo, anche se gli
          riuscisse bene, avrà comunque agito male e ingiustamente, ecc.»
        </p>
        <p>
          Poi, se la schiera o la gente è numerosa e viene da molti luoghi, c’è
          da considerare bene che non tutti si conoscono l’un l’altro; è quindi
          necessario darsi un segno e stabilire una parola d’ordine. Perciò si
          deve parlare e fare così:
        </p>
        <p>
          «Cari signori e amici, ecc. Poiché siamo venuti insieme in parecchi, e
          da più di un luogo, e non ci siamo potuti riconoscere così presto gli
          uni con gli altri, se con i nostri nemici si arrivasse a una battaglia
          e a una mischia, potremmo ferirci tra noi stessi e subirne grande
          danno. Perciò è necessario che abbiamo un segno particolare, un grido
          e anche una parola d’ordine segreta. Perciò ognuno prenda e stacchi
          foglie di quercia e le infili sul suo cavallo e anche su di sé, e il
          nostro grido sia “Burgunde” ecc., la nostra parola d’ordine “Unser
          Liebe Fraw” e la nostra parola d’ordine segreta “der tegen” (?) o “das
          schwertt”. E se uno nella battaglia si imbattesse in un altro e non
          vedesse il segno, o gli sembrasse che fosse un nemico (?) e avesse
          preso il segno, deve chiedergli la parola d’ordine, e l’interrogato
          gliela deve dire, e quello a sua volta chiedere quale sia la parola
          d’ordine segreta, e neppure questa gli deve tacere, affinché un amico
          non ferisca l’altro, il che tornerebbe a nostro danno e a vantaggio
          dei nemici.»
        </p>
        <p>
          Poi parla del bottino, cosa che nella tua richiesta e nel tuo scritto
          hai indicato di voler sapere da me, e così:
        </p>
        <p>
          «Cari signori e amici e compagni, ecc. Se veniamo alle prese con il
          nemico, ecc., e irrompiamo attraverso di loro, allora, appena avrete
          fatto irruzione attraverso i nemici, voltatevi subito di nuovo a
          destra contro i nemici, e ciascuno faccia come un buon compagno; e se
          poi l’Onnipotente ci facesse la grazia di ottenere la vittoria sui
          nemici, di tenere il campo e di conquistare beni dei cavalieri, allora
          alla Madonna spetti il cavallo migliore e al caro cavaliere san
          Giorgio l’armatura migliore, ai capitani il loro antico (?) diritto e
          poi il bottino in parti uguali.»
        </p>
        <p>
          Con l’ultima parola appena detta, quando dici «il bottino in parti
          uguali», alzi il braccio tu e ciascuno il suo, come se queste cose gli
          piacessero, e con animo lieto.
        </p>
        <p>
          Poi chiama quelli che devono trottare davanti e dietro, e accanto alla
          cavalleria, sul fianco, due, tre o quattro, che si chiamano{' '}
          <i>örtterer</i> e procedono accanto alla cavalleria, e badano anche
          (?) a quelli che trottano davanti e dietro, se si accorgono dei nemici
          o di qualcos’altro che sia necessario, per riferirlo al capitano.
          Questo devi ordinarlo prima di tutto e dare istruzioni a ciascuno:
        </p>
        <p>
          Poi, se hai un <i>rennfenlein</i>, ordina loro di avanzare davanti
          alla cavalleria.
        </p>
        <p>
          Poi i tiratori devono procedere sulla destra della schiera, talvolta
          anche davanti o dietro la schiera, secondo il campo e anche le
          circostanze, secondo che se ne abbia bisogno davanti alla cavalleria o
          dietro.
        </p>
        <p>
          Quando poi hai ordinato del tutto lo schieramento in questo modo e hai
          fatto cavalcare (?) le schiere, se vuoi lasciar cavalcare per un po’
          lo schieramento, o la cavalleria nello schieramento, così disposta,
          allora lascia i ragazzi davanti alla cavalleria uno accanto all’altro,
          quanti si conviene. Ordina il loro capitano, lasciali disporre così e
          procedere davanti alla cavalleria (?), e poi ordina alla cavalleria di
          mettersi anch’essa in marcia nel nome di san Giorgio: questo è parlare
          con cortesia.
        </p>
        <p>
          Questo ordinamento te l’ho indicato nel modo più breve, come è l’uso
          nel costume di questi paesi.
        </p>
        <p>
          Ora nel tuo scritto fai una domanda: a chi siano assegnati cavallo,
          armatura e spada, e come si debba disporre per dare un bottino comune,
          e quale discorso (?) convenga a ciascuna cosa.
        </p>
        <p>
          Ora hai già sopra la mia spiegazione dell’ordinamento e dello
          schieramento, come si usa fare nel costume di questi paesi. Ma secondo
          certi costumi si dà al caro cavaliere san Giorgio, e gli si promette,
          la spada e non l’armatura. Ma dove non si conquistano molte spade o
          cavalli e tuttavia si vince, di solito si dà comunque alla Madonna e
          al caro cavaliere san Giorgio una parte di bottino a ciascuno, se si
          arriva a spartire il bottino, ecc.
        </p>
        <p>
          Ora voglio darti ancora un’istruzione sul perché, nel costume di
          questi paesi, quando si ordina il campo e si stabilisce un bottino, si
          riservi e si nomini ai capitani il loro antico diritto, perché ciò
          avvenga e che cosa si intenda con ciò, ecc.
        </p>
        <p>
          Quando nel bottino si nomina il capitano, con ciò si intende colui al
          quale appartengono la cavalcata (?) e la causa, e che in
          quell’occasione ha mantenuto la cavalleria. A lui spettano tutti i
          prigionieri che si catturano in quell’occasione, e inoltre mucche,
          vitelli, buoi, pecore e maiali. Tuttavia da ogni mandria di mucche o
          di maiali un bue intero non castrato e un verro non castrato spettano
          ai tiratori. E se in una mandria ci fossero più capi interi non
          castrati, comunque da ogni mandria di mucche o di maiali non ne spetta
          ai tiratori più di uno. Allo stesso modo gli arieti o i montoni interi
          tra le pecore, che sono anch’essi non castrati. Tuttavia anche questo
          ha una misura, sulla quale ora non sono informato. Ma la cosa sta
          così: i pastori sanno quante pecore richiedano un ariete o montone, e
          del gregge non spetta ai tiratori più di questo. Questo l’ho sentito
          pronunciare come sentenza, in una controversia tra nobili e non nobili
          contro i tiratori alla quale fui presente, da coloro che erano
          ritenuti i più esperti nella milizia a cavallo e in simili faccende,
          quali erano a quel tempo in tutto l’Impero; e credo anche che oggi non
          viva nessuno che abbia mai udito una tale sentenza in simili cause.
          Perciò, se presso di te si arrivasse a una simile causa, potresti
          regolarti in base a ciò. Ma per il resto tutti i cavalli, le armature
          e la roba appartengono al bottino comune.
        </p>
        <p>
          Inoltre, nel costume di questi paesi, è consuetudine dei cavalieri
          che, quando si ordina il campo e si promette un bottino, o anche se
          non si promette alcun bottino, e si prendono mucche o buoi, il capo
          migliore tra le mucche o i buoi spetti a colui che ha la bandiera o il
          pennone, purché si prendano mucche o buoi in campo e anche la bandiera
          sia stata lì in campo.
        </p>
        <p>
          Una mucca si dà anche a colui che ha conosciuto e indicato la strada
          verso la preda e ha fatto da esploratore.
        </p>
        <p>
          Una mucca si dà talvolta, e non sempre, ma quando la si concede, a
          colui che arriva per primo alla mandria di mucche, prima degli altri,
          e toglie al pastore il suo bastone come contrassegno, e batte la
          mandria e comincia a spingerla: questa si chiama <i>renn kue</i>. E il
          nome viene da questo: quando il pastore mette in fuga la mandria di
          mucche verso il villaggio davanti ai nemici, a colui che per primo
          corre davanti alle mucche e alla mandria, perché non entrino nel
          villaggio, e le fa voltare, si dà una mucca: questa si chiama{' '}
          <i>renn kue</i>, ecc.
        </p>
        <p>
          Ma nei paesi romanzi (welschi) e laggiù nel paese ritengo che, se non
          si dà il mantenimento, con i prigionieri e con la preda, di cui sopra,
          ci sia un altro modo o consuetudine; questo lo devi ben imparare, ecc.
        </p>
        <p>
          Ora ti ho esposto sopra come devi far cavalcare i ragazzi davanti allo
          schieramento e alla cavalleria; ciò è perché sta bene ed è cortese.
        </p>
        <p>
          Ma ho visto, e ne ho anche sentito parlare e lo ritengo buono, che
          ciascuno nello schieramento che è ordinato in una fila debba avere il
          suo ragazzo che cavalca subito davanti a lui, per questo motivo:
          quando ci si accorge dei nemici, ciascuno può prendere dal suo ragazzo
          l’elmo e la lancia senza fatica e in fretta, e anche senza grandi
          grida, e poi ordinare al ragazzo di uscire dalla cavalleria, cosa che
          allora avviene molto tranquillamente (?).
        </p>
        <p>
          Perché dove i ragazzi cavalcano tutti insieme davanti alla cavalleria,
          come sta scritto sopra, e ciascuno nello schieramento, quando ce n’è
          bisogno, ha necessità dal suo ragazzo del suo elmo e della sua lancia,
          allora ciascuno, il nobile e l’armato, grida al suo ragazzo. E alcuni
          ragazzi sono piccoli, altri grandi, e ciascuno vuole essere il primo
          dal suo signore, e allora i ragazzi si aggrovigliano tra loro e non
          riescono a districarsi. Inoltre alcuni ragazzi tra loro hanno cavalli
          indocili. Allora si leva un grande grido e un disordine in tutta la
          cavalleria, e ciascuno riceve comunque tardi dal suo ragazzo l’elmo e
          la lancia, ecc.
        </p>
        <p>
          Ho visto anche che ciascuno di quelli ordinati nelle file faceva
          procedere dietro di sé uno dei suoi armati, per portare la lancia del
          suo signore, e che questi, quando si veniva alla battaglia, badava al
          suo signore. Questo l’ho sentito lodare e anche non lodare.
        </p>
        <p>
          Desideri anche sapere a chi si debba affidare la bandiera o il
          pennone.
        </p>
        <p>
          La bandiera o il pennone spetta a un uomo d’onore, al quale si concede
          l’onore di affidarlo; ciò è anche per costui un grande onore.
        </p>
        <p>
          Ciascuno che viene ordinato, e particolarmente in ogni fila, e
          soprattutto quello di mezzo in ciascuna, ne ha onore.
        </p>
        <p>
          Quelli nella punta devono essere sempre i più arditi e i meglio
          equipaggiati di cavallo e armatura, perché da loro dipende molto, ed è
          per loro anche il massimo pericolo e il massimo onore.
        </p>
        <p>
          Ogni capitano, sia della bandiera, del pennone, dei tiratori o
          d’altro, ha onore dal suo comando e dal suo incarico, perché lo si
          ritiene così abile e prode da sapere e potere svolgere questo suo
          comando e incarico.
        </p>
        <p>
          Perciò si ordina a ciascuno di badare al capitano che gli è assegnato,
          di tenere gli occhi su di lui e di obbedirgli.
        </p>
        <p>
          Quando ti accorgi dei nemici, provvedi con uomini prodi, o fallo tu
          stesso, a osservare i nemici, affinché si possano scoprire e conoscere
          la loro forza, e anche la loro disposizione e il loro schieramento, e
          anche la loro abilità: quante schiere hanno fatto, quanto è forte
          ciascuna schiera e come marciano con esse, affinché dalla tua parte ci
          si possa regolare di conseguenza.
        </p>
        <p>
          Per tale osservazione, quando un nemico osserva l’altro, ci vogliono
          molta abilità e cautela, perché in tale osservazione si guadagna e si
          perde molto.
        </p>
        <p>
          Perciò si conviene bene a ogni capitano supremo osservare, esplorare e
          conoscere egli stesso con prudenza tutte le cose nel campo e negli
          accampamenti, le schiere, gli ordinamenti, l’abilità e le azioni dei
          nemici, e in ciò non fidarsi né credere a nessuno più che a se stesso,
          poiché tutte le cose e le azioni sono poste e caricate su di lui.
          Perciò a un capitano importa più che a chiunque, soprattutto per il
          suo onore.
        </p>
        <p>
          Ora hai la risposta completa a tutta la tua domanda, per quanto ne so.
        </p>
        <p>
          E poiché qui sopra ti ho indicato come devi ordinare e disporre le
          schiere, se però hai da ordinare più di una schiera, puoi prendere un
          uomo prode di cui ti fidi e che ritieni capace di ciò che gli ordini o
          di fare lo schieramento, e dargli l’incarico di predisporre, ordinare
          e disporre una parte delle altre schiere, quante gliene assegni,
          affinché ti vada tanto più rapido e spedito. Perché ordinare molte
          schiere è una grande fatica e procede lentamente, e ognuno si
          infastidirebbe di questo prolungamento intempestivo, ecc.
        </p>
        <p>
          Ora voglio istruirti ancora su quante file, secondo il numero o la
          quantità della gente, devi ordinare davanti alla bandiera e dopo la
          bandiera, e in ogni fila, quando hai da ordinare una schiera grande o
          una piccola.
        </p>
        <p>
          Se in una schiera si dovessero ordinare mille cavalli, senza i
          tiratori, fa’ almeno che sette siano ordinati nella punta e sette file
          davanti alla bandiera. Se però la schiera è più numerosa, puoi
          dividere la schiera oppure mettere di più nella punta, e dietro la
          bandiera, di conseguenza, anche tre o quattro file, secondo quanto è
          grande la schiera, come sta scritto sopra. E ciascuna delle file
          posteriori deve avere due armati in più, una dopo l’altra, come si è
          cominciato dalla punta: sempre la fila più vicina dietro la bandiera
          due in più di quella presso la bandiera, e poi di nuovo la fila
          successiva due in più di quella subito davanti a lei. Così fa’
          dall’inizio fino all’ultima fila. E secondo la quantità delle file, e
          così anche la forma, la cavalleria prende una giusta disposizione e
          figura. E se le file posteriori, che sono dietro la bandiera, non
          possono essere occupate tutte da nobili, perché i nobili mancano,
          prendi armati prodi che siano ben montati e abbiano una buona
          armatura. Perché dove anche dietro la bandiera non si è provveduto,
          c’è una grande falla e non è bene. E quando hai ordinato anche queste
          file, fa’ ordinare poi gli altri cavalieri rimanenti, che sono dietro
          o nelle ultime file, anch’essi uno accanto all’altro a modo di file,
          in ogni fila due in più, come sta scritto sopra [come vedi, prende una
          giusta figura]: ciò è utile e sta bene e non si ingarbuglia, e quando
          si viene al fatto non si intralciano nemmeno a vicenda, e la schiera
          prende una figura bella e regolare, dalla punta fino in fondo sempre
          più larga, e non prende una lunga coda, che sembra assai sgraziata,
          quando lì dietro nella schiera c’è una coda lunga e disordinata.
        </p>
        <p>
          Se invece hai da ordinare duecento cavalli, metti cinque nella punta e
          quattro file con la bandiera.
        </p>
        <p>
          Se invece ne hai cento da ordinare, metti tre nella punta e anche
          quattro file, così è giusto. Tuttavia fallo allo stesso modo via via
          verso il fondo (?), come sta scritto sopra per la schiera grande, così
          sta bene ed è buono, ecc.
        </p>
        <p>
          Se presso di te nel campo ci fossero grandi principi, o colui al quale
          appartiene la causa ed è capitano della guerra, non lasciarli in alcun
          modo ordinare nella sua schiera, ma da’ a costoro buoni uomini,
          secondo quanti ne hai nel campo e quanti ne puoi risparmiare nello
          schieramento; secondo ciò dagliene molti o pochi, e fa’ che questo
          principe o signore, dal quale tanto dipende, abbia presso di sé un
          proprio seguito e una propria schiera. Questo principe o capitano deve
          fermarsi dietro la schiera grande o vicino accanto ad essa, con un
          tale vantaggio da poter vedere, con i suoi che ha presso di sé, dentro
          tutte le schiere, quando e come si attacca e come ci si comporta nella
          battaglia; e, se dalla sua parte fosse ordinata più di una schiera,
          abbia cura di tutte; e se una o più schiere volessero colpire troppo
          presto o troppo lentamente o non nel punto giusto, là dove vedesse
          come o dove ciò fosse bene o necessario, mandi allora qualcuno da
          loro, oppure, se gli sembrasse necessario, vada lui stesso da loro e
          dia loro ordini e istruzioni su chi, dove e come debbano colpire.
          Tuttavia con ogni schiera e con ogni capitano si deve sempre parlare e
          stabilire che, se il signore o il capitano supremo gli manda questo o
          quello di quelli che ha presso di sé, egli debba indicargli e
          nominargli colui o coloro che vuole mandare loro, e che, quando per
          mezzo di questi desse un ordine o un’istruzione, essi vi si attengano
          e lo eseguano.
        </p>
        <p>
          Con ciò si previene che uno dei capitani o delle schiere voglia
          scusarsi, se ha agito male, dicendo che non aveva capito meglio,
          oppure che era venuto qualcuno e gli aveva ordinato di fare così, ma
          lui non sapeva chi fosse costui e aveva creduto che fosse stato
          mandato dal signore supremo o dal capitano e incaricato di fare così,
          ecc.
        </p>
        <p>
          Il signore o capitano supremo deve anche sorvegliare le schiere e la
          battaglia, e dove vedesse dalla sua parte, nella schiera e nella
          battaglia, mancanza o necessità o bisogno di aiuto, se potesse
          rimediarvi, vi si disponga e lo faccia; e dove gli sembrasse bene o
          necessario, potrebbe egli stesso con il suo seguito, che sono sempre
          riposati, entrare nella battaglia nel punto dove gli sembra necessario
          e bene, e dare aiuto ai suoi. E quando poi gli sembrasse che le cose
          fossero di nuovo a posto, potrebbe uscire di nuovo dalla schiera con i
          suoi, con ordine e con calma. Potrebbe anche lasciarne una parte nella
          schiera, se gli sembrasse bene, perché deve sempre anche tenere presso
          di sé alcuni, in un certo numero, che stiano ai suoi ordini, affinché,
          se egli ordinasse loro qualcosa, di entrare nella battaglia con quelli
          che fossero assegnati a loro o di fare altro, ciò venga così eseguito
          da loro.
        </p>
        <p>
          E quando il signore o capitano si è così ritirato di nuovo dalla
          battaglia, deve di nuovo sorvegliare i suoi e fare come sta scritto
          sopra.
        </p>
        <p>
          E in particolare è anche necessario sorvegliare se qualcuno della
          schiera, di quelli ordinati nella sua schiera, volesse togliersi dalla
          schiera, o tirarsi indietro (?), o esitare, o sottrarsi e non entrare
          nella battaglia, o se qualcuno volesse fuggire, da cui viene poi gran
          danno; e che allora questo signore o capitano che sorveglia mandi
          qualcuno davanti a loro, o vada egli stesso da loro o davanti a loro,
          e li riporti contro i nemici.
        </p>
        <p>
          Tutto ciò spetta al supremo, sia egli signore o capitano di campo, ed
          è buono e utile. Perché nella schiera e nella battaglia ognuno ha
          tanto da badare a se stesso e tanto da fare con sé, che nessuno può
          vedere, riconoscere o rimediare alla necessità della schiera o degli
          altri, o a ciò che sarebbe meglio. Perciò non approvo che un capitano
          si ordini nella schiera.
        </p>
        <p>
          Ma in verità è un grave peso da caricarsi addosso, per un capitano,
          quando il signore stesso fa e tratta tali cose. Ma deve avere
          anzitutto buoni uomini presso di sé, se si assume tale compito.
        </p>
        <p>
          È anche utile e buono che questo signore o capitano abbia presso di sé
          un’altra bandiera, uguale alla bandiera che è nella schiera, e che sia
          avvolta attorno alla lancia e non sventoli. Se si arrivasse al punto,
          come è accaduto spesso, che colui che ha la bandiera subisce un danno,
          o che i nemici gli strappano la bandiera di mano, o che il cavallo
          sotto di lui viene trafitto o cade, per cui la bandiera va giù, allora
          la fuga è subito imminente; e allora subito, quando il signore o
          capitano vedesse ciò, lasci sventolare quella sua bandiera e con essa
          si porti verso la sua schiera e prevenga la fuga degli amici.
        </p>
        <p>
          E sebbene tutto ciò, come sta scritto sopra, oggi nessuno lo usi o sia
          solito farlo, è tuttavia buono e utile; e in parte l’ho visto io
          stesso, in parte l’ho sentito dagli esperti, e così lo ritengo, ecc.
        </p>
        <p>
          Ora voglio darti un’indicazione affinché, con una piccola cavalleria
          in un campo, quando sei inseguito dai nemici o insegui i nemici, tu
          abbia fatto molto presto uno schieramento, così nell’inseguimento e
          nella fuga, quando non hai uno schieramento e vorresti averne uno, con
          l’intenzione di fare con esso qualcosa di buono: fa’ così.
        </p>
        <p>
          Chiama uno dei tuoi compagni, al quale vuoi affidare i tiratori,
          perché esca e prenda con sé i tiratori, e grida ai tiratori che badino
          a lui; e se i tiratori sono molti, puoi dar loro due capitani; e se
          non sono nobili (?), in parte o del tutto, purché siano per il resto
          abili, non importa nulla. E al capitano dei tiratori che hai chiamato
          per primo puoi dire così: «Esci e fa’ venire da te N., e voi due
          prendete con voi i tiratori e divideteli, così che ciascuno abbia un
          numero.» E se tu insegui, puoi gridare ai capitani dei tiratori, a
          entrambi o a uno, e dire: «Attaccatevi ai nemici.» Allo stesso modo,
          se ti inseguono, puoi dirgli: «Restate indietro, in parte o tutti», e
          manda sempre presso i tiratori tre o quattro ben montati con lance
          (?), che sono utili presso di loro, purché siano per il resto abili ed
          esperti. Altrimenti non lasciare mai i tiratori nella schiera, perché
          lì non possono fare nulla; intralciano se stessi e gli altri.
        </p>
        <p>
          Poi chiama uno e affidagli il pennone. Se non hai un pennone, metti un
          cappello o la sua (?) fascia o un guanto su una lancia; questo perché
          ci si tenga presso il pennone o al segno, e ci si raduni e si resti
          insieme.
        </p>
        <p>
          E di’ così a colui al quale hai affidato il pennone: «Chiama e nomina
          presso di te nobili o armati che vuoi avere con te, tre o quattro per
          ciascun lato», secondo quanta gente hai.
        </p>
        <p>
          Poi chiama di nuovo uno e ordinagli di mettersi davanti al pennone e
          di chiamare accanto a sé, su ciascun lato, N.; fa’ così fino alla
          punta. Così ciascuno si dispone da sé, senza tua fatica e molto
          presto. Allora puoi gridare a quelli più indietro, che sono dietro il
          pennone, che si mettano e si ordinino a modo di file dietro il
          pennone, come hai avuto indicazione sopra per la schiera grande. E se
          hai una piccola cavalleria, come cinquanta, sessanta cavalli o meno,
          di’ loro che, quando si scontrano con i nemici, appena ciascuno è
          passato attraverso i nemici, si volti subito di nuovo verso il lato o
          la mano sinistra contro i nemici e li colpisca e si comporti da buon
          compagno, ecc.
        </p>
        <p>
          Perché in questo modo, quando uno, appena è passato oltre il nemico,
          si volta di nuovo a sinistra contro i nemici, gli è comunque arrivato
          alle spalle, sebbene si trovi sul lato destro del nemico. Con poca
          gente questo è il modo migliore di voltarsi. Ma con grandi schiere non
          è il migliore, bensì a destra, perché una grande schiera deve voltarsi
          tutta insieme. Questo viene fatto così da poca gente, perché non puoi
          voltarti verso il nemico a destra così presto come lo fai a sinistra.
        </p>
        <p>
          Questo schieramento, con una piccola cavalleria, lo puoi fare molto
          presto trottando, senza che tu debba fermarti per farlo. E ti verrà
          considerato un’abilità, come se tu fossi molto bene istruito a fare
          queste cose. E credo che non lo vedrai più fare così da nessuno.
        </p>
        <p>
          Quando ci si vuole scontrare con le schiere, i tiratori devono tenersi
          accanto alla loro schiera, sul lato destro, ben a un tiro di sasso o
          più lontano, e un poco davanti alla loro schiera, verso i nemici. E
          appena le schiere stanno per scontrarsi e quasi si toccano, i tiratori
          devono lanciarsi dietro la bandiera dei nemici e colpire, per spingere
          via dalla loro bandiera quelli che stanno dietro la bandiera dei
          nemici, affinché alla loro disposizione possa venire tanto meno aiuto,
          e affinché quelli che dovrebbero seguire la loro bandiera vengano
          respinti dalla loro schiera dai tuoi che sfondano (?), e alla tua
          parte non venga da loro alcun danno. Ma appena i tiratori fossero
          passati di traverso, devono voltarsi subito di nuovo contro i nemici e
          non impegnarsi in altro né attardarsi finché possano di nuovo
          prepararsi (?), perché ciò sarebbe troppo lento, e prima che si
          fossero di nuovo preparati sarebbe già avvenuta, per l’una o l’altra
          parte, la vittoria o la fuga. E sarebbe bene che i tiratori si
          voltassero verso sinistra dentro i nemici e verso la bandiera dei
          nemici e lì facessero irruzione dal fianco, per vedere se potessero
          scompaginare le file presso la bandiera e abbattere la bandiera. Ma
          questo non viene fatto così da nessuno che io ora conosca, ecc.
        </p>
        <p>
          Ora voglio darti un consiglio: dove cavalchi con una cavalleria,
          piccola o grande che sia, non credere che ti si tema tanto, o che il
          paese sia così pacifico che nessuno osi farti nulla, ma abbi sempre
          prudenza e cura delle tue cose e fa’ il tuo schieramento come se
          stessi aspettando i nemici, perché nessuno conosce le cose future,
          quando l’avversità gli sia vicina. Perciò non disprezzare nulla,
          perché dal disprezzo vengono vergogna e danno, e il più sicuro è chi
          bada alle sue cose e si protegge bene, e resta più a lungo senza onta
          o indisturbato, quando si sa che non lo si trova senza ordine. Spesso
          anche degli amici si imbattono in qualcuno, e che siano più forti o
          più deboli, dicono comunque: «Lo avremmo battuto prima che mettesse
          mano alle armi.» Questo è allora un discorso infamante, e lo si
          previene se si è schierati.
        </p>
        <p>
          E anche se non è necessario cavalcare in schieramento o mantenere lo
          schieramento, è tuttavia bene, quando hai fatto lo schieramento, che
          ciascuno che è ordinato resti vicino alla schiera e a portata di mano,
          e quando c’è bisogno, che ci si accorga di qualcuno e si gridi: «Nello
          schieramento!», allora ciascuno lo faccia in fretta, sapendo dove deve
          andare e che cosa gli è affidato. Con ciò nessuno irrompe su un altro,
          e chi volentieri si getterebbe su di loro non lo fa, perché sa che non
          li coglierà senza ordine (?).
        </p>
        <p>
          Ora voglio istruirti ancora: dove c’è molta gente che deve essere
          ordinata, per il capitano che deve fare lo schieramento, e anche se
          fossero più d’uno, ciò non è fattibile se non con tale preparazione,
          perché i capitani non possono conoscere tutti e disporli secondo il
          loro valore, come si conviene. Perciò si deve prima, nell’alloggio,
          prendere consiglio e decidere e annotare con precisione come deve
          essere lo schieramento, che cosa si deve affidare a ciascuno e dove
          ciascuno deve essere ordinato, mettendo tutto per iscritto con
          precisione, con i nomi. E quando si arriva nel campo, il capitano che
          deve ordinare il campo ha l’elenco e [...] può trarne e ordinare come
          è stato deciso; così invece si fa presto, ecc.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>
          Lettera al figlio Federico: l’ordinamento dei grandi eserciti (ff.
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
            note="f. 111v"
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
            note="f. 112r"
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
            note="f. 112v"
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
            note="f. 113r"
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
            note="f. 113v"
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
            note="f. 114r"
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
            note="f. 114v"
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
            note="f. 115r"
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
            note="f. 115v"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Ora voglio inoltre istruirti su molti modi di ordinare il campo e su
          disposizioni che al mio tempo sono stati usati in Boemia, in Polonia e
          in Prussia e da ultimo in Austria. Ma nel costume di questi paesi non
          è mai stato usato, e anche da cinquant’anni nei paesi che ti ho
          nominato sopra non è stato usato né praticato, e credo anche che oggi
          viva poca gente o nessuno che sia stato presente a un tale
          schieramento e l’abbia visto. Anch’io non vi sono stato presente e non
          l’ho visto, ma al mio tempo ne ho sentito parlare moltissimo dai
          vecchi. Perciò voglio nominarti ciascuna cosa, come si chiama, e dirti
          la ragione per cui si chiama così, nel caso in cui si arrivasse mai a
          che tu possa fare o tralasciare un tale ordinamento, oppure trarne ciò
          che ti sembra buono. Ma ho sentito dai vecchi che moltissime battaglie
          sono state vinte grazie a questo schieramento e a questa disposizione,
          e anche a me sembra che tutto e ciascuna cosa sia buona, come
          sentirai. E anche se non si usano tutti i pezzi, ciascuno è buono di
          per sé. Ma ci deve essere sempre molta gente per poterlo mettere in
          atto e ordinare, e per una grande battaglia concordata sarebbe
          eccellente (?). E anche se non lo userai mai, ti è comunque utile per
          questo: dove si parla di tali cose, saprai dire anche qualcosa di
          quest’uso e di questo modo di fare, che non molti sanno o di cui non
          hanno sentito parlare. Così si crederà che tu sia più saggio e più
          esperto di quanto sei.
        </p>
        <p>
          Per prima cosa, dove c’è molta gente e ci sono grandi schiere, la cosa
          migliore per il combattimento serio e per la battaglia è fare molte
          schiere e molti scontri contro il nemico, ma con un tale ordine che
          faccia ai nemici il peggio possibile e scompigli e spezzi nel modo
          migliore e più presto la loro disposizione e il loro schieramento.
        </p>
        <p>
          E devi sempre riflettere su come puoi proteggere e custodire nel modo
          migliore la tua schiera più grande, e come potresti causare alla
          schiera più grande del tuo avversario molto scompiglio e confusione,
          prima che tocchino la tua schiera o si scontrino con essa. Perché
          nella tua schiera più grande sta la tua vittoria. E se questa tua
          schiera resta in piedi, hai vinto. Perciò devi curare questa tua
          schiera nel modo migliore di tutti e assegnarle, provvederla e
          disporla con buoni uomini.
        </p>
        <p>
          Ora non puoi proteggere o custodire meglio la tua schiera, quando è
          ben fornita di gente, se non pensando e facendo in modo che la grande
          schiera del tuo avversario, che deve scontrarsi con la tua grande
          schiera, abbia molta confusione e subisca molti scontri, prima che
          tocchi la tua schiera o si scontri con essa, così che ne vengano
          scompaginati; questa confusione e questi scontri contro i tuoi nemici,
          falli e disponili così, ecc.
        </p>
        <p>
          Quando hai ordinato e disposto tutto il tuo schieramento e tutte le
          schiere secondo il tuo miglior giudizio, allora fa’ a parte queste
          schiere descritte qui di seguito e disponile così.
        </p>
        <p>
          Per prima cosa ordina anzitutto tanti tiratori, uomini prodi e arditi,
          quanti ritieni che siano ordinati nella punta dei tuoi nemici. Questi
          tiratori ordinali accanto alla tua punta, sul lato sinistro. E appena
          vedono che la schiera nemica muove per scontrarsi con la tua schiera e
          tutti hanno abbassato le lance, allora i tiratori appena ordinati si
          lancino subito contro la punta dei tuoi nemici, sul lato destro dei
          nemici, di fianco, sotto le loro lance, e tirino su di loro, e vedano
          se possono strappare ai nemici le lance dai pugni o abbattere le
          lance, per renderli senza difesa, e poi si lancino subito dentro la
          loro punta e spingano e cerchino di aprirsi la strada combattendo
          attraverso di loro. Con ciò la punta dei nemici sarebbe spezzata e
          resa senza difesa, ecc.
        </p>
        <p>
          Questi tiratori si chiamano i tiratori perduti, e il loro nome è
          giusto così, perché affrontano i rischi più grandi. Davanti si
          scontrano con i nemici, con la loro punta, e gli amici con il loro
          scontro premono loro alle spalle; perciò davanti e dietro, tra le due
          schiere, devono correre un pericolo non piccolo, ecc.
        </p>
        <p>
          Ancora, uno schieramento e una schiera falli così: prendi buoni
          compagni prodi, venti, trenta, quaranta, meno o più, secondo che tu
          abbia molta o poca gente, che abbiano tutti lance. Ordinali in file,
          in ogni fila anzitutto tanti quanti ritieni che siano ordinati nella
          punta dei tuoi nemici, presso i tuoi tiratori sul lato sinistro,
          oppure accanto alla tua punta a destra, oppure dietro la bandiera
          accanto alla schiera. Tuttavia ciò che ordini a parte accanto alla tua
          schiera, stringilo così vicino ad essa e in linea (?), che i tuoi
          nemici non possano accorgersi che da quella parte qualcosa è ordinato
          contro di loro. E ordina a questi appena detti che, appena i tiratori
          perduti hanno colpito, come sta scritto sopra, si lancino subito verso
          la punta dei nemici e colpiscano nella punta accanto ai nemici sul
          lato sinistro, e penetrino nella punta dei nemici dietro ai
          sopraddetti tiratori perduti, loro compagni, a conforto e aiuto dei
          loro compagni sopraddetti. Questi così ordinati si chiamano «quelli
          che corrono sotto lo scudo», perché il loro scontro con il nemico
          avviene sul lato sinistro, dove pende lo scudo e nessuna arma può ben
          difendere (?) contro di loro; ma da ciò può venire molto bene alla tua
          parte e molto male al tuo avversario.
        </p>
        <p>
          E sarebbe molto meglio che i tiratori perduti sopraddetti avessero
          tutti archibugi e ci sapessero fare e con buon giudizio sparassero
          sulla punta dei nemici. Puoi capire che qualunque cosa colpiscano,
          uomo o cavallo, cadrebbe a terra, e senza dubbio la punta del tuo
          avversario ne sarebbe spezzata. Ma bisogna tenere molto segreto un
          tale ordinamento, affinché né i nemici né nessuno ne venga a sapere
          nulla.
        </p>
        <p>
          Ora hai ancora da ordinare una schiera per colpire in mezzo ai tuoi
          nemici con la loro punta (?), prima che i tuoi nemici tocchino la tua
          schiera, così che tu
        </p>
        <p>
          Ordina trenta, quaranta, cinquanta o cento, tutto secondo quanta gente
          hai, e anche questi devono essere buoni compagni, tutti con lance, sul
          lato destro della tua schiera. Allo stesso modo, se vuoi e ritieni che
          sia necessario, puoi ordinarne altrettanti, meno o più, anche sul lato
          sinistro della tua schiera, per l’intento che capirai più avanti.
        </p>
        <p>
          Per prima cosa, che quelli che hai ordinato sul lato destro della tua
          schiera, subito dopo quelli che sono corsi sotto lo scudo, come sta
          scritto sopra, immediatamente dietro di loro, si scontrino con la
          punta del tuo avversario e poi seguano gli altri nella schiera dei
          nemici, come si è detto sopra. Così senza dubbio il tuo nemico, con la
          sua disposizione, è stato reso dai tuoi molteplici scontri del tutto
          fiacco e scompigliato, e la tua schiera può poi assai facilmente
          penetrare attraverso di loro. Ma la tua schiera deve subito seguire
          quelli che ho ora nominato e scontrarsi con i nemici.
        </p>
        <p>
          E gli altri che hai ordinato sul lato sinistro della tua schiera, che
          questi allora si scontrino con i tiratori dell’avversario; con ciò
          essi respingono i tiratori dei nemici dalla tua schiera, così che la
          tua schiera venga tanto meno danneggiata da loro e resti tanto più
          integra, ecc.
        </p>
        <p>
          Devi anche dare disposizioni a ciascun capitano e a ciascuno
          schieramento e dire in particolare che cosa deve fare e compiere.
        </p>
        <p>
          Questi due così ordinati, uno su ciascun lato, si chiamano ali o{' '}
          <i>flug</i>, perché stanno su entrambi i lati della schiera, e al
          tempo loro stabilito si muovono o volano via di fianco dalla loro
          schiera e fanno ciò per cui sono ordinati; per questo fu dato loro il
          nome, le ali o i <i>flug</i>.
        </p>
        <p>
          E se temi che anche il tuo avversario abbia tiratori perduti, o quelli
          che corrono sotto lo scudo, o che con le ali sia disposto e anche
          ordinato per agire contro di te, allora ordina, come sta scritto
          sopra, tante schiere in più dei tre suddetti ordinati (?), là dove
          simili ordinati del tuo avversario volessero tentare qualcosa contro
          le tue schiere, proprio come devi fare tu, come ti ho esposto prima,
          così che tu abbia allora disposto contro di loro altrettanti, per
          impedire loro il loro intento contro la tua schiera; con ciò avrai
          fermato l’intento del tuo avversario e il tuo schieramento andrebbe
          nondimeno avanti, ecc.
        </p>
        <p>
          Ma devi parlare con molta precisione e assennatezza con i tuoi che hai
          ordinato in tali schiere suddette, e dare loro istruzioni e lodare la
          loro azione e il loro schieramento: a quale onore e gloria ciò
          tornerebbe loro; questo dà cuore e animo, ecc.
        </p>
        <p>
          E io ritengo pienamente che questi schieramenti, tutti e ciascuno,
          siano buoni e servano alla vittoria, perché dove ci sono molte schiere
          ordinate, lì anche molta gente deve difendersi; perché dove ci sono
          grandi schiere e battaglie, lì si vince e si perde, e in quelle stesse
          schiere rimane sempre molta gente, di cui nessuno oppone alcuna difesa
          né riceve mai alcun colpo; perciò quelli che devono vincere la
          battaglia sono sempre quelli che stanno davanti e all’estremità e
          anche allo scontro: loro devono portarla a compimento.
        </p>
        <p>
          Da tutto ciò hai da leggere e da prendere, e da ciò che vedrai ancora
          presso di te, che cosa è buono e serve a queste cose (?). Grazie a
          questa mia istruzione puoi anche, in ciò che vedrai d’ora in poi,
          farvi attenzione tanto prima e capire; e hai da valutare in che cosa,
          in tali azioni, la mia istruzione sia buona da seguire, da ridurre o
          da accrescere, ecc.
        </p>
        <p>
          Ritengo che tu, laggiù nel paese dove ti trovi, conoscerai bene e
          imparerai a praticare l’abilità e i discorsi cortesi: come si ordina
          il campo, e anche come si danno alla gente onore (?) e parole di
          conforto.
        </p>
        <p>
          Perché quando si è ordinato il campo, o quando ci si ferma davanti ai
          nemici e si vuole scontrarsi con loro, allora per ciascuno occorre che
          un capitano dica parole coraggiose e di conforto, e anche che il
          capitano di ciascuna rotta lodi e onori grandemente la sua causa, il
          tutto e ciascuna cosa secondo le circostanze.
        </p>
        <p>
          E quando si intende venire alle prese con i nemici e combattere, un
          capitano deve gridare alla sua schiera, per confortarla, parole come
          queste o simili:
        </p>
        <p>
          «Cari signori e amici, ecc. Confido in Dio onnipotente e non ho alcun
          dubbio che l’Onnipotente ci darà grazia e vittoria contro i nostri
          nemici, perché vedo tanti nobili principi d’alto lignaggio, conti,
          signori, cavalieri e armati con animo così onorato, prode, valoroso e
          ardito, che vedo senza timore che ciascuno non risparmierà la propria
          vita contro il nemico, ma combatterà con onore, e così la vittoria
          sarà nostra. Ci aiuti in questo Dio onnipotente; e assaliamo con onore
          i nostri nemici, e con animo libero lanciamoci in mezzo a loro,
          penetriamo attraverso di loro e rendiamoli molli e vili (?), ecc.»
        </p>
        <p>
          Ora voglio insegnarti ancora una cosa, che è particolarmente
          opportuna, utile e buona da disporre contro i nemici per una schiera
          grande e per una piccola, e non è bene che molta gente la sappia. Non
          l’ho neppure rivelata a nessuno, se non ora a Hans, tuo fratello, che
          te l’ha scritta, come vedi, ecc.
        </p>
        <p>
          Ed è che tu sappia che ogni schiera, a cavallo e a piedi, dietro è del
          tutto sguarnita e indifesa, e che i meno prodi di tutti stanno sempre
          lì dietro nella schiera.
        </p>
        <p>
          Perciò, quando in campo sei presente a un’azione o sei capitano
          dell’azione, e puoi ordinare una schiera, per quanto pochi siano,
          purché vi siano dentro buoni uomini, in modo che, quando lo scontro
          avviene davanti con la schiera e anche i tiratori si sono scontrati e
          le schiere si sono mescolate l’una nell’altra, allora la schiera che
          hai ordinato a questo scopo colpisca da dietro dentro la schiera dei
          nemici: ciò è terribile per i nemici e con ciò li rende del tutto
          scompigliati e smarriti, perché lì dietro li si trova senza difesa e
          così li si mette presto in fuga. Se non puoi nascondere quella tua
          schiera, allora disponila dietro la tua schiera grande, finché non
          avvengano gli scontri, in modo che poi da dietro colpisca subito
          dentro la schiera dei nemici con grande grido, come devi istruirla a
          gridare secondo il grido del tuo principe o del tuo paese, come sta
          scritto sopra.
        </p>
        <p>
          E se temi anche che una tale cosa, come è appena scritto sopra,
          avvenga dietro la tua schiera, allora fa’ ancora uno schieramento
          dietro la tua schiera con punte e file, affinché, se uno schieramento
          volesse colpire da dietro dentro la tua schiera, questo tuo
          schieramento ora disposto e ordinato vi badi, e quando si accorgesse
          che quello vuole colpirli da dietro, si volti allora contro di lui con
          la sua punta e il suo schieramento e si scontri. Con ciò anche
          all’avversario viene spezzato per strada il suo intento contro di te.
        </p>
        <p>
          Per tutte queste schiere e disposizioni sopra descritte ci vuole molta
          gente, ma si potrebbe anche fare con pochi in ciascuna schiera (?), e
          anche eseguire, ma con fatica per quelli che vi fossero ordinati.
        </p>
        <p>
          Quindi chiedi che ciascuno reciti cinque Padrenostri e cinque Avemarie
          e un Credo all’Onnipotente, a lode e onore della sua santa passione,
          con la quale ci ha redenti dal nostro grande nemico, affinché anche
          noi non dimentichiamo questa sua grande grazia, e con ciò chieda che
          egli voglia concederci una vittoria onorevole contro questo nostro
          nemico, ecc. Prega e offri (?).
        </p>
        <p>
          Ho anche sentito dire molto, nella mia giovinezza, dai vecchi che
          avevano visto guerre e vi erano esperti, che sarebbe bene fare con
          buoni uomini, dietro alla cavalleria e alla schiera o al pennone,
          ancora uno schieramento con punte e file, affinché, se i nemici
          sfondassero la schiera degli amici, dovessero prima di tutto
          rimettersi in una disposizione e in uno schieramento, il quale
          verrebbe poi impegnato con un nuovo scontro.
        </p>
        <p>
          Inoltre nessuno, per via della disposizione più arretrata, potrebbe
          darsi alla fuga dalla grande schiera dei tuoi amici, ma questo
          schieramento li farebbe voltare; e ritenevano che fosse una buona
          cosa, ecc.
        </p>
        <p>
          E io sono stato presente quando una tale disposizione è stata fatta,
          ma quella volta non ci fu battaglia.
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <h5>
          Lettera al figlio Federico: consigli contro la fame e la sete (ff.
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
            note="f. 116r"
          />
        </p>
      </Col>
      <Col md={6}>
        <p>
          Quando prevedi di dover cavalcare giorno e notte, non farti trovare
          senza pane da portare con te, per poco che sia, con cui tu possa
          placare la fame a te e ai tuoi armati, perché la fame rende malati e
          senza forze.
        </p>
        <p>
          Se in campo hai sete, bevi della tua urina, ma lascia scorrere la
          prima urina e bevi l’altra: ciò è sano e ti conserva le forze. Ma bere
          acqua, vino o birra in campo indebolisce molto e spinge a bere di più.
        </p>
        <p>
          Se vuoi cavalcare un giorno o una notte, abbrustolisci fette di pane,
          quante ne vuoi, e tagliale (?) così calde in una scodella e versaci
          sopra acquavite, e mangia di quel pane due, tre o quattro fette,
          quante ti pare bene: ciò ti mantiene lo stomaco in sesto, così che per
          un giorno intero non hai fame, o assai poca. Ma non bere l’acquavite,
          mangiane (?) invece come sta scritto sopra.
        </p>
        <p>
          Se mangi una noce moscata intera, ti dà molta forza e ti rafforza lo
          stomaco, e ti preserva anche dalla fame (?).
        </p>
        <p>
          Le cubebe rafforzano il capo e lo preservano dalle vertigini; giovano
          anche contro la mancanza di forza, se uno l’avesse perduta per
          stanchezza.
        </p>
        <p>
          Perciò non farti trovare senza noce moscata e cubebe, ma tienile con
          te, e troverai che ti possono essere utili.
        </p>
        <p>Anche l’aglio respinge la sete e il calore smodato, ecc.</p>
        <p>
          Un pezzetto della radice <i>Berchtumb</i> (?), preso in bocca,
          protegge e giova contro il bruciore di stomaco: ciò è certo e vero;
          serve anche contro la sete.
        </p>
      </Col>
    </Row>
  </>
)
