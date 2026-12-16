import { Col, Row } from 'reactstrap'
import { ImageWithTitle } from '../../../ImageWithTitle/ImageWithTitle'
import React from 'react'
import { Qt } from '../../../Quote/Qt'
import { Cit } from '../../../Citation'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const Calzature = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="calzature" />
        <h3>
          Calzature
          <OdkazNaClanek id="calzature" />
        </h3>
        <p>
          Le calzature in Boemia nella seconda metà del XV secolo si possono
          suddividere in basse, di media altezza e alte. Le scarpe erano
          realizzate più comunemente in cuoio cucendo la suola al tomaio e poi
          rivoltando la scarpa al contrario (la cosiddetta costruzione a scarpa
          rovesciata). Una striscia di cuoio, chiamata guardolo, veniva inserita
          tra la suola e il tomaio. L&apos;obiettivo della costruzione di una
          scarpa medievale era nascondere tutte le cuciture importanti
          all&apos;interno. Mentre in Germania la moda delle scarpe a punta
          arrotondata stava già prendendo piede — una tendenza che sarebbe
          culminata nella prima metà del XVI secolo con scarpe chiamate
          &quot;bocca di mucca&quot; — in Boemia si manteneva ancora una punta
          conservativa moderatamente appuntita all&apos;inizio del XVI secolo.
        </p>
        <p>
          Accanto a questa punta moderata, negli anni Sessanta ricomparvero a
          Praga anche i lunghi becchi che un secolo prima si portavano sulle
          scarpe di tipo <i>poulaine</i>. Il 2 settembre 1464 Giorgio di
          Poděbrady ordinò ai borgomastri e ai consigli di tutte e tre le città
          di Praga:{' '}
          <Cit>
            Přikazujem vám, abyste všem ševcuom přikázali, aby špicuov u třevíc
            i u škoren nedělali, a také žádnému svému nedopúštějte v špici
            choditi; v tom naši vuoli naplníte.
          </Cit>
          (Vi comandiamo di ordinare a tutti i calzolai di non fare punte alle
          scarpe e agli stivali, e di non permettere a nessuno dei vostri di
          andare in giro con le punte; in ciò adempirete la nostra volontà.)
          <Qt
            publication={PUBLICATIONS.ARCHIV14}
            href="https://kramerius5.nkp.cz/view/uuid:a286ef70-8dd6-11e8-9588-5ef3fc9bb22f?page=uuid:fc3acae9-d484-4432-a28d-24c18c153d79"
            note="p. 477"
          />{' '}
          Tomek aggiunge dai libri cittadini di Praga che{' '}
          <Cit>
            za času krále Jiřího smyslili si ševci Pražští dělati zase střevíce
            a škorně špičaté jako kdysi o sto let předtím
          </Cit>{' '}
          (al tempo di re Giorgio i calzolai di Praga si misero in testa di fare
          di nuovo scarpe e stivali appuntiti come un secolo prima), e giudica
          che il divieto <Cit>nejspíš mělo svůj účinek</Cit> (ebbe probabilmente
          il suo effetto). I lunghi becchi tornarono dunque in Boemia solo per
          breve tempo; tredici anni dopo, nel 1477, i consiglieri della Città
          Vecchia, dirimendo una lite tra calzolai, descrivono già un&apos;altra
          tendenza:{' '}
          <Cit>obuv dělala nižší a škorně jezdecké ostřejší než jindy</Cit> (le
          calzature si facevano più basse e gli stivali da cavallerizzo più
          appuntiti di prima).
          <Qt
            publication={PUBLICATIONS.TOMEK8}
            href="https://kramerius5.nkp.cz/view/uuid:38c064d0-106f-11dd-b330-000d606f5dc6?page=uuid:5e2a2492-3eef-4067-a1b7-4c6e1f5056e6"
            note="p. 367, 497"
          />
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        src="fig5g.png"
        width={400}
        height={360}
        title="Metodo di cucitura del tomaio alla suola nel XV secolo (Goubitz)."
      />
    </Row>
    <Row>
      <Col>
        <p>
          Oltre al tomaio, alla suola e al guardolo, una scarpa conteneva
          generalmente diversi altri componenti: un rinforzo del tallone, una
          bordatura e qualche variante di chiusura o allacciatura.
        </p>
        <p>
          Nelle città di Praga il mestiere del calzolaio era diviso in due: i{' '}
          <i>novinníci</i>, che facevano calzature nuove, e i <i>vetešníci</i>,
          che le riparavano. Dove passasse esattamente il confine lo stabilirono
          il 12 luglio 1441 i consiglieri di tutte e tre le città: i ciabattini{' '}
          <Cit>
            nové nártie a podešvy nové k starým ochozeným holenom budú moci
            přišívati a dvoje škorně dobře ochozené do krámu na prodaj každý trh
            vykládati, jakož jich práva svědčie, ale červených ani bielých šáróv
            k vetché obuvi nemají okládati
          </Cit>
          (potranno cucire tomaie nuove e suole nuove a vecchi gambali consumati
          ed esporre in bottega per la vendita, ogni giorno di mercato, due paia
          di stivali ben consumati, come attestano i loro diritti, ma non devono
          applicare a calzature vecchie <i>šáry</i> rossi o bianchi). Se ne
          ricava che cosa si consumava per primo in uno stivale – la tomaia e la
          suola – e che cosa il cliente faceva fare solo nuovo: gli <i>šáry</i>{' '}
          colorati, cioè i gambali. I consiglieri della Città Nuova rinnovarono
          la sentenza nel 1456 e aggiunsero la condizione che chi volesse
          stabilirsi come maestro in uno dei due mestieri dovesse concordare con
          la comunità{' '}
          <Cit>
            ve věcech slavné svátosti těla a krve pána našeho Jhesu Crista pod
            obojím způsobem
          </Cit>{' '}
          (nelle cose del glorioso sacramento del corpo e del sangue di nostro
          Signore Gesù Cristo sotto le due specie).
          <Qt
            publication={PUBLICATIONS.ARCHIV14}
            href="https://kramerius5.nkp.cz/view/uuid:a286ef70-8dd6-11e8-9588-5ef3fc9bb22f?page=uuid:002e8c18-a4ee-489d-b0d0-aec88c18c1b5"
            note="p. 440–441, 470–471"
          />
        </p>
        <p>
          I calzolai ingrassavano e annerivano il cuoio da sé. Quando nel 1453
          litigarono con i conciatori di Podskalí e Vyšehrad, il conciatore
          Jakub Kavka testimoniò che{' '}
          <Cit>
            obojí koželuzi nemazali … ale byli štumfaři; potom se srotili ševci,
            a tak počali mazati, a tak štumfařské řemeslo sešlo
          </Cit>{' '}
          (nessuno dei due gruppi di conciatori ingrassava … erano{' '}
          <i>štumfaři</i>; poi i calzolai si coalizzarono e cominciarono a
          ingrassare, e così il mestiere degli <i>štumfaři</i> scomparve), e i
          calzolai Beneš e Mařík Lichva confermarono che i conciatori avevano{' '}
          <Cit>
            naučili mazati od tovařišuov ševcovských zlehka od čtyřidceti let
          </Cit>{' '}
          (imparato a ingrassare dai garzoni calzolai circa quarant&apos;anni
          prima).
          <Qt
            publication={PUBLICATIONS.ARCHIV14}
            href="https://kramerius5.nkp.cz/view/uuid:a286ef70-8dd6-11e8-9588-5ef3fc9bb22f?page=uuid:8c5aded7-667e-4c4f-8b87-966f49281f28"
            note="p. 465–466"
          />
        </p>
        <h4>Chiusura a sovrapposizione</h4>
        <p>
          La chiusura a sovrapposizione significa che una parte del cuoio sul
          tomaio si sovrappone alla sezione aperta della scarpa e viene fissata
          lateralmente con un bottone o una fibbia. La sua funzione è molto
          simile alla chiusura a patta; tuttavia, la differenza principale è che
          la patta è cucita separatamente sulla scarpa. Ciononostante, non è
          facile distinguere questi due tipi nei ritrovamenti e nelle
          raffigurazioni, e spesso si fondono insieme. Questo tipo di chiusura
          era più popolare tra l&apos;VIII e il XIII secolo; nel XV secolo
          appariva solo molto sporadicamente (ad esempio un ritrovamento da
          Friburgo in Svizzera, dove la sovrapposizione è dotata di due cinghie
          che si allacciano alle caviglie tramite due fibbie).
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        src="fig16.png"
        width={400}
        height={360}
        title="Criblet, Friburgo, Svizzera. Una scarpa con chiusura a sovrapposizione e fibbie. XIV-XV secolo (Volken & Bourgarel 2001)."
      />
    </Row>
    <Row>
      <Col>
        <h4>Chiusura a risvolto</h4>
        <p>
          Il principio di chiusura è molto simile a quello a sovrapposizione, ma
          la scarpa è completamente priva di una sezione aperta sul collo del
          piede. Al suo posto vi è un grande risvolto che viene fissato
          lateralmente tramite bottoni, fibbie o ganci. Questo tipo di chiusura
          era molto popolare nel XIV, XV e XVI secolo, specialmente per gli
          stivali alti.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={4}
        src="fig6.png"
        width={540}
        height={800}
        title="Dordrecht, Paesi Bassi. Uno stivaletto con chiusura a risvolto, mostrato aperto e chiuso. XV secolo. (Goubitz)"
      />
      <ImageWithTitle
        md={4}
        src="fig7.png"
        width={520}
        height={466}
        title="Vevey, Svizzera. Uno stivale con chiusura a risvolto. XIV-XV secolo. (Goubitz)"
      />
      <ImageWithTitle
        md={4}
        src="fig14.png"
        width={520}
        height={466}
        title="Coventry, Inghilterra, XV secolo. (Goubitz)"
      />
    </Row>
    <Row>
      <ImageWithTitle
        md={3}
        src="zahyb-jensky.jpg"
        width={600}
        height={800}
        title="Uno stivale alto da equitazione con chiusura a risvolto, estratto dal Codice di Jena (1490-1510)."
      />
      <ImageWithTitle
        md={3}
        src="zahyb-richental1.jpg"
        width={600}
        height={800}
        title="Uno stivale alto da equitazione con chiusura a risvolto, estratto dalla Cronaca di Richental (1470-1480)."
      />
      <ImageWithTitle
        md={3}
        src="zahyb-richental2.jpg"
        width={600}
        height={800}
        title="Uno stivaletto con chiusura a risvolto, estratto dalla Cronaca di Richental (1470-1480)."
      />
      <ImageWithTitle
        md={3}
        src="zahyb-durer.jpg"
        width={600}
        height={800}
        title="Uno stivale alto da equitazione con chiusura a risvolto, estratto dalla Pala Paumgartner (1500)."
      />
    </Row>
    <Row>
      <Col>
        <h4>Chiusura con cinghia sul collo del piede su scarpe aperte</h4>
        <p>
          Questo tipo di chiusura si trova su scarpe basse e aperte dal XIV al
          XVI secolo. È caratterizzato da una cinghia che corre attraverso il
          collo del piede e viene fissata con un bottone, una fibbia o annodata.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={6}
        src="fig5abc.png"
        width={400}
        height={720}
        title={
          <>
            <br />
            Tre esempi di scarpe con cinghia sul collo del piede fissata con
            fibbia del XV secolo.
            <br />
            In alto: Dordrecht, Paesi Bassi. (Goubitz, 2001)
            <br />
            Al centro: Schleswig, Germania. (Schnack, 1992)
            <br />
            In basso: Londra, Inghilterra. (Grew &amp; De&nbsp;Neergaard, 1988)
          </>
        }
      />
      <ImageWithTitle
        md={6}
        src="reminek-nart-durer.jpg"
        width={1200}
        height={1600}
        title="Questo stivaletto non corrisponde esattamente al tipo descritto, poiché non è una scarpa aperta, ma il principio di chiusura con cinghia sul collo del piede con fibbia è qui chiaramente visibile. L'estratto proviene dal dipinto di Albrecht Dürer Lot e le sue figlie (1496-1499)."
      />
    </Row>
    <Row>
      <Col>
        <h4>Allacciatura laterale</h4>
        <p>
          Questo tipo presenta un&apos;apertura sul fianco della scarpa, che
          viene allacciata con un cordone o una cinghia di cuoio. Si trova su
          scarpe basse e di altezza alla caviglia dal XIII al XV secolo. Può
          essere combinato con la chiusura a cinghia sul collo del piede.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={4}
        src="fig11fig12.png"
        width={480}
        height={864}
        title={
          <>
            {' '}
            In alto: Dordrecht, Paesi Bassi. Un modello molto insolito con
            allacciatura laterale e cinghia sul collo del piede con fibbia.
            Tardo Medioevo. (Goubitz)
            <br />
            In basso: Oslo, Norvegia. Uno stivale con asole di allacciatura.
            Tardo Medioevo. (Schia, 1977)
          </>
        }
      />
      <ImageWithTitle
        md={4}
        src="fig17.png"
        width={520}
        height={468}
        title="Oud-Turnhout, Belgio. Una scarpa con allacciatura laterale diagonale. XV secolo. (Goubitz)"
      />
      <ImageWithTitle
        md={4}
        src="bocni-richental.jpg"
        width={390}
        height={520}
        title="Una scarpa con allacciatura laterale in un estratto dalla Cronaca di Richental (1470-1480)."
      />
    </Row>
    <Row>
      <Col>
        <h4>Lacci</h4>
        <p>
          Questo tipo di calzatura presenta una, due o tre coppie di fori sulla
          parte anteriore, attraverso i quali veniva infilato un laccio, in modo
          simile a un farsetto. Alcuni esemplari, tuttavia, potevano essere
          allacciati con un unico laccio lungo, il che è simile alle calzature
          moderne. I ritrovamenti sono generalmente datati tra il 1350 e il
          1530.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={4}
        src="fig7a.png"
        width={520}
        height={720}
        title={
          <>
            In alto: Dordrecht, Paesi Bassi. Uno stivale con linguetta,
            attraverso la quale i lacci passano su entrambi i lati. XIV secolo.
            (Goubitz)
            <br />
            In basso: Delft, Paesi Bassi. Uno stivale con due cuciture laterali
            e una cucitura posteriore. La linguetta è mancante. XV secolo.
            (Goubitz)
          </>
        }
      />
      <ImageWithTitle
        md={4}
        src="fig7fig8.png"
        width={480}
        height={540}
        title={
          <>
            In alto: Dordrecht, Paesi Bassi. Una scarpa con coppie di lacci.
            Tardo Medioevo. (Goubitz)
            <br />
            In basso: Dordrecht, Paesi Bassi. Una scarpa con tre coppie di fori
            per un unico laccio passante, come lo conosciamo oggi. Tardo
            Medioevo. (Goubitz)
          </>
        }
      />
      <ImageWithTitle
        md={4}
        src="fig5ab.png"
        width={520}
        height={540}
        title={
          <>
            {' '}
            In alto: Tiel, Paesi Bassi. Uno stivaletto con cuciture laterali
            curve. Tardo Medioevo. (Goubitz)
            <br />
            In basso: Delft, Paesi Bassi. Una scarpa con punta alla moda
            appuntita e cucitura del tallone diagonale. Tardo Medioevo.
            (Goubitz)
          </>
        }
      />
    </Row>
    <Row>
      <ImageWithTitle
        md={4}
        src="fig6bolsward.png"
        width={480}
        height={360}
        title="Bolsward, Paesi Bassi. Una scarpa dal taglio alla moda con una coppia di fori per lacci. Tardo Medioevo. (Goubitz)"
      />
      <ImageWithTitle
        md={4}
        src="fig8leiden.png"
        width={600}
        height={540}
        title="Leida, Paesi Bassi. Uno stivale con lacci annodati a coppie, similmente ai farsetti. XV secolo. (Goubitz)"
      />
      <ImageWithTitle
        md={4}
        src="fig9.png"
        width={400}
        height={360}
        title="Dokkum, Paesi Bassi. Una scarpa dal taglio molto alla moda con tre coppie di fori per lacci. Tardo Medioevo. (Goubitz)"
      />
    </Row>
    <Row>
      <ImageWithTitle
        md={4}
        src="tkanicky-jensky1.jpg"
        width={600}
        height={800}
        title="Uno stivaletto con chiusura a lacci o bottoni a olivetta, estratto dal Codice di Jena (1490-1510)."
      />
      <ImageWithTitle
        md={4}
        src="tkanicky-jensky2.jpg"
        width={600}
        height={800}
        title="Uno stivaletto con chiusura a lacci o bottoni a olivetta, estratto dal Codice di Jena (1490-1510)."
      />
      <ImageWithTitle
        md={4}
        src="tkanicky-jensky3.jpg"
        width={600}
        height={800}
        title="Uno stivaletto con chiusura a lacci o bottoni a olivetta, estratto dal Codice di Jena (1490-1510)."
      />
    </Row>
    <Row>
      <Col>
        <h5>Ricostruzione</h5>
        <p>
          Per la ricostruzione sono stati scelti stivaletti con allacciatura a
          laccio singolo, simili alle scarpe moderne, poiché il requisito era
          uno stivale robusto che il proprietario potesse indossare con
          un&apos;armatura a piastre per le gambe (cioè la parte dalla caviglia
          in su sarebbe stata coperta dallo schiniere a piastre) e al contempo
          sostenere lunghe marce. Questo tipo di stivale è ampiamente
          rappresentato nelle raffigurazioni ceche d&apos;epoca, vedi sotto.
        </p>
        <p>
          Che cosa dovesse saper fare un comune calzolaio boemo lo dice la più
          antica descrizione conservata di un capolavoro, lo statuto della
          corporazione dei calzolai di Pardubice del 17 dicembre 1515: il
          candidato{' '}
          <Cit>
            aby vokázal nejprv škorni příční, druhú škorni telecí, od té škorně
            střevíc zadní, a k tomu také punčoch veliký
          </Cit>{' '}
          (deve mostrare prima uno stivale <i>příčná</i>, poi uno stivale di
          vitello, da quello stivale una scarpa posteriore e inoltre un grande{' '}
          <i>punčoch</i>) – cioè due tipi di stivali alti, una scarpa bassa e
          una ghetta di cuoio. Per questo pagava{' '}
          <Cit>čtyři groše bílé a libru vosku</Cit> (quattro grossi bianchi e
          una libbra di cera) e offriva alla corporazione una merenda{' '}
          <Cit>každý podle svěj možnosti</Cit> (ciascuno secondo le proprie
          possibilità).
          <Qt
            publication={PUBLICATIONS.AC17}
            href="https://kramerius5.nkp.cz/view/uuid:2cf61550-8dd7-11e8-9588-5ef3fc9bb22f?page=uuid:c2b13f00-9bb2-11e8-8b19-005056825209"
            note="p. 226, n. 1011"
          />
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={4}
        src="kabat5.jpg"
        width={466}
        height={512}
        title="Il coniatore. Il tipo di chiusura non è determinabile qui, ma è evidente che la calzatura è di altezza alla caviglia. Estratto dall'affresco nella Cappella del Maestro di Zecca della Cattedrale di Santa Barbara a Kutná Hora (1460-1470)."
      />
      <ImageWithTitle
        md={4}
        src="vaclav-z-jihlavy.jpg"
        width={249}
        height={320}
        title="Lo scrivano indossa stivaletti scuri. Il tipo di chiusura non è determinabile. Estratto dal Libro giuridico di Brno di Václav di Jihlava (1446)."
      />
      <ImageWithTitle
        md={4}
        src="tkanicky-jensky2.jpg"
        width={600}
        height={800}
        title="Uno stivaletto con chiusura a lacci o bottoni a olivetta, estratto dal Codice di Jena (1490-1510)."
      />
    </Row>
    <Row>
      <p>
        Nella costruzione della replica sono stati applicati tutti gli elementi
        utilizzati nella costruzione delle scarpe nel XV secolo, ovvero una
        bordatura, un guardolo e un rinforzo del tallone. La scarpa è cucita a
        mano e successivamente rivoltata in modo che tutte le cuciture siano
        nascoste all&apos;interno. La ricostruzione è stata realizzata da Josef
        &bdquo;Halflung&ldquo; Novák.
      </p>
    </Row>
    <Row>
      <ImageWithTitle
        md={4}
        src="bota0.jpg"
        width={720}
        height={960}
        title="Il rinforzo del tallone cucito"
      />
      <ImageWithTitle
        md={4}
        src="bota1.jpg"
        width={720}
        height={960}
        title="La bordatura cucita"
      />
      <ImageWithTitle
        md={4}
        src="bota4.jpg"
        width={960}
        height={720}
        title="Il tomaio e la suola sono preparati per la cucitura"
      />
    </Row>
    <Row>
      <ImageWithTitle
        md={4}
        src="bota2.jpg"
        width={960}
        height={720}
        title="Cucitura delle parti superiori dello stivale"
      />
      <ImageWithTitle
        md={4}
        src="bota5.jpg"
        width={960}
        height={720}
        title="Cucitura della suola al tomaio"
      />
      <ImageWithTitle
        md={4}
        src="bota9.jpg"
        width={960}
        height={720}
        title="Lo stivale completamente cucito"
      />
    </Row>
    <Row>
      <ImageWithTitle md={4} src="bota6.jpg" width={720} height={960} />
      <ImageWithTitle md={4} src="bota7.jpg" width={720} height={960} />
      <ImageWithTitle md={4} src="bota8.jpg" width={720} height={960} />
    </Row>

    <Row>
      <Col>
        <h4>Bottoni a olivetta</h4>
        <p>
          In questo tipo, l&apos;apertura di chiusura si trova sul davanti, sul
          collo del piede. Su un lato vi sono i cosiddetti bottoni a olivetta.
          Questi vengono creati annodando un nodo in un laccio di cuoio. Questo
          nodo funge poi da bottone e viene infilato attraverso i fori
          corrispondenti. Questo tipo di chiusura era utilizzato nel XIV e XV
          secolo e raggiunse il suo apice tra il 1350 e il 1450.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={4}
        src="fig1.png"
        width={400}
        height={396}
        title="Costruzione di un bottone a olivetta. (Goubitz)"
      />
      <ImageWithTitle
        md={4}
        src="fig8ddt674.png"
        width={520}
        height={396}
        title="Dordrecht, Paesi Bassi. Uno stivaletto in cui la chiusura a lacci è stata sostituita da tre bottoni a olivetta. XIV-XV secolo. (Goubitz)"
      />

      <ImageWithTitle
        md={4}
        src="fig4.png"
        width={400}
        height={360}
        title="Dordrecht, Paesi Bassi. Uno stivaletto. XIV-XV secolo. (Goubitz)"
      />
    </Row>
    <Row>
      <ImageWithTitle
        md={4}
        src="fig7addt1031.png"
        width={400}
        height={602}
        title={
          <>
            In alto: Gand, Belgio. Uno stivale con due bottoni a olivetta e una
            linguetta. XIV-XV secolo. (Goubitz)
            <br />
            In basso: Dordrecht, Paesi Bassi. Uno stivale per bambini con
            quattro bottoni a olivetta. XIV-XV secolo. (Goubitz)
          </>
        }
      />
      <ImageWithTitle
        md={4}
        src="fig9a.png"
        width={400}
        height={648}
        title={
          <>
            In alto: Dordrecht, Paesi Bassi. Uno stivale con due bottoni a
            olivetta e due bottoni arrotolati. XIV-XV secolo. (Goubitz)
            <br />
            In basso: Uno stivale con chiusura combinata — i primi due fori sul
            collo del piede sono legati con un laccio, il resto è fissato con
            bottoni a olivetta. XIV-XV secolo. (Goubitz)
          </>
        }
      />
      <ImageWithTitle
        md={4}
        src="fig10ab.png"
        width={440}
        height={648}
        title={
          <>
            In alto: Dordrecht, Paesi Bassi. Uno stivale con cinghie, una
            estremità delle quali è annodata a bottone a olivetta e l&apos;altra
            ha un foro per fissare questo bottone. XIV-XV secolo. (Goubitz)
            <br />
            In basso: Nijkerk, Paesi Bassi. Uno stivale con patta fissata con
            bottoni a olivetta. XIV-XV secolo. (Goubitz)
          </>
        }
      />
    </Row>
    <Row>
      <ImageWithTitle
        src="fig5abddt535.png"
        width={400}
        height={466}
        title={
          <>
            Dordrecht, Paesi Bassi. Scarpe per bambini del XIV-XV secolo.
            (Goubitz)
            <br />
            In alto: Una scarpa per bambini. <br />
            In basso: Una scarpa per neonati. <br />
          </>
        }
      />
    </Row>
    <Row>
      <Col>
        <h4>Chiusura a patta</h4>
        <p>
          È essenzialmente lo stesso principio della chiusura a sovrapposizione
          descritta sopra, ma la patta non è parte integrante della scarpa;
          viene piuttosto cucita in aggiunta. Questo tipo di chiusura si trova
          più comunemente nelle calzature del XIV e XV secolo.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        src="fig10b.png"
        width={400}
        height={360}
        title="Nijkerk, Paesi Bassi. Uno stivale con patta fissata con bottoni a olivetta. XIV-XV secolo. (Goubitz)"
      />
    </Row>
    <Row>
      <Col>
        <h4>Scarpe con colletto</h4>
        <p>
          Queste scarpe hanno un colletto di cuoio al posto della bordatura.
          Dopo aver calzato la scarpa, il colletto viene ripiegato verso il
          basso, il che chiude leggermente la scarpa intorno alla caviglia.
          Questo tipo di scarpa era popolare a cavallo tra il XV e il XVI
          secolo.
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        md={3}
        src="fig18.png"
        width={480}
        height={360}
        title="Edam, Paesi Bassi. Una scarpa con colletto. Intorno al 1480. (Van Heeringen & Meffert 1996)"
      />
      <ImageWithTitle
        md={3}
        src="limec-jensky.jpg"
        width={300}
        height={400}
        title="Scarpe con colletto, estratto dal Codice di Jena (1490-1510)."
      />
      <ImageWithTitle
        md={3}
        src="limec-hasplirska.jpg"
        width={600}
        height={800}
        title="Scarpe con colletto, affresco nella Cappella di Hašplíř della Cattedrale di Santa Barbara a Kutná Hora. (fine XV secolo)"
      />
      <ImageWithTitle
        md={3}
        src="limec-richental.jpg"
        width={600}
        height={800}
        title="Scarpe con colletto in un estratto dalla Cronaca di Richental (1470-1480)."
      />
    </Row>
    <Row>
      <Col>
        <h4>Chiusura a cinghia</h4>
        <p>
          Un tipo di chiusura molto arcaico, in cui il piede sopra la caviglia
          veniva avvolto tutt&apos;intorno da una o più cinghie. Questo tipo si
          può suddividere in due sottotipi:
        </p>
        <ol>
          <li>
            La cinghia che avvolge il piede corre orizzontalmente e viene
            infilata attraverso diverse coppie di fessure verticali praticate
            direttamente nel tomaio della scarpa. Utilizzato principalmente tra
            il 600 e il 1000 d.C.
          </li>
          <li>
            La cinghia che avvolge il piede corre orizzontalmente e viene
            infilata attraverso asole create infilando un&apos;altra cinghia
            verticalmente attraverso coppie di fessure orizzontali nel tomaio
            della scarpa. Utilizzato principalmente tra il 1000 e il 1300 d.C.
          </li>
        </ol>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        src="all-richental.jpg"
        width={900}
        height={1200}
        title={
          <>
            {' '}
            Diversi tipi di calzature. Dal primo piano allo sfondo:
            <ul>
              <li>Stivali con chiusura a cinghia avvolta sopra le caviglie.</li>
              <li>Scarpe con colletto ripiegabile.</li>
              <li>Calze con suola di cuoio.</li>
              <li>Stivali alti da equitazione con chiusura a risvolto.</li>
            </ul>
          </>
        }
      />
    </Row>
  </>
)
