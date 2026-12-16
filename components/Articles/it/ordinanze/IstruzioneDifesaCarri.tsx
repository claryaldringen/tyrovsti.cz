import { Col, Row } from 'reactstrap'
import React from 'react'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const IstruzioneDifesaCarri = () => (
  <>
    <Row>
      <Col>
        <div
          className="anchor"
          id="istruzione-del-margravio-sulla-difesa-del-forte-dei-carri"
        />
        <h4>
          Istruzione del margravio Albrecht del 1475 sulla difesa del forte dei
          carri
          <OdkazNaClanek id="istruzione-del-margravio-sulla-difesa-del-forte-dei-carri" />
        </h4>
        <p>La traduzione si basa su quella di PhDr. Zdeňka Kopková.</p>
        <p>
          L&apos;istruzione risale al periodo in cui l&apos;esercito imperiale
          marciava in soccorso di Neuss, assediata dal duca di Borgogna Carlo il
          Temerario, e il margravio Albrecht Achille era tra i suoi principali
          comandanti. Stabilisce come l&apos;esercito debba prepararsi alla
          battaglia allo spuntare del giorno: quelli di Lubecca e
          l&apos;esercito di Münster devono attestarsi sul colle, da Colonia
          devono arrivare rinforzi, il forte dei carri va rafforzato, fanti e
          cavalieri vengono distribuiti ai carri, alle porte, agli angoli e
          sulla piazza, e i tiratori devono tirare a quarti. Il margravio
          Albrecht vi è menzionato in terza persona, come maestri dei carri sono
          nominati Lutz Schott e Köckeritz e l&apos;istruzione tiene conto anche
          del tiro dalla città di Zons sul Reno.
        </p>
        <p>
          Il testo originale fu pubblicato da Felix Priebatsch sulla base di una
          copia conservata nell&apos;archivio cittadino di Strasburgo. Lo
          collocò, senza data, tra gli ordini che aggiunse al consiglio di
          guerra del 25&nbsp;aprile 1475 e che, secondo lui, risalgono in parte
          a giorni successivi. Il consiglio di guerra stesso lo riporta solo in
          sunto.
          <Qt
            publication={PUBLICATIONS.PRIEBATSCH2}
            href="https://archive.org/details/politischecorres02albr/page/141/mode/1up"
            note="N. 101, pp. 141–142"
          />
          <Qt
            publication={PUBLICATIONS.PRIEBATSCH2}
            href="https://archive.org/details/politischecorres02albr/page/143/mode/1up"
            note="pp. 143–144"
          />
        </p>
        <p>
          Toman riprese l&apos;istruzione da Joseph Würdinger.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:d9b9294a-9488-4e4f-961e-1984eba3e4fd"
          />{' '}
          Würdinger la datò al 15&nbsp;maggio 1475 citando l&apos;archivio di
          Norimberga e non la riporta nella formulazione originale, ma in una
          rielaborazione nel tedesco del XIX secolo.
          <Qt
            publication={PUBLICATIONS.WURDINGER2}
            href="https://www.digitale-sammlungen.de/de/view/bsb11684126?page=411"
          />{' '}
          I suoi otto punti coprono solo circa un terzo dell&apos;ordine.
          Tralascia tutto ciò che riguarda quelli di Lubecca e l&apos;esercito
          di Münster, le navi, Colonia, Zons, i capi delle schiere, i
          foraggiatori, le baracche, i fuochi e i cavalli da tiro, e accorpa
          alcuni punti. In alcuni passi si discosta dall&apos;originale: i
          cannoni non vanno distribuiti sui quattro lati, ma nel forte dei
          carri; un quarto dei cavalieri non deve restare davanti ai carri, ma
          smontare presso i carri, e gli altri cavalieri devono venire a piedi
          sulla piazza; a girare intorno non devono essere il comandante supremo
          e quattro capitani, ma il margravio Albrecht e quelli a lui assegnati,
          ciascuno con non più di due o tre uomini. Il punto sui reparti
          speciali per l&apos;inseguimento del nemico manca nella copia di
          Strasburgo.
        </p>
        <p>
          La traduzione di PhDr. Zdeňka Kopková fu condotta sulla versione di
          Würdinger. Dove corrisponde all&apos;originale la mantengo, altrimenti
          la adeguo al testo di Priebatsch. I punti tralasciati da Würdinger li
          traduco ex novo.
        </p>
        <p>
          Note di traduzione: <Cit>zeyl</Cit> è la fila di carri,{' '}
          <Cit>platz</Cit> la piazza libera nell&apos;accampamento,{' '}
          <Cit>gereisig zeug</Cit> i cavalieri e <Cit>wartleut</Cit> le
          sentinelle. I numeri sono scritti nell&apos;originale in cifre romane:{' '}
          I<sup>m</sup> = 1000, V<sup>c</sup> = 500, II<sup>m</sup> = 2000.
          <br />
          Le sestine del punto 17 (<Cit>den sechsen</Cit>) sono gli uomini che,
          secondo il punto 7, devono restare a sei a sei presso i carri nella
          fila esterna. Nel punto 16 Priebatsch stampa <Cit>deu</Cit>,
          evidentemente un refuso per <Cit>den</Cit>.
          <br />
          <Cit>Zoentz</Cit> è Zons sul Reno. Secondo l&apos;indice di
          Priebatsch, <Cit>Gockeritz</Cit> è Köckeritz. Come nota Priebatsch,
          Max Jähns menziona Lutz Schott von Schottenstein come maestro dei
          carri del margravio.
          <Qt
            publication={PUBLICATIONS.PRIEBATSCH2}
            href="https://archive.org/details/politischecorres02albr/page/144/mode/1up"
          />
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <ol>
          <li>
            Item das die von Lubeck zu stund an aufbrechen und sich uf den berg
            slahen und vergraben und das man in büchssen und zeug leyh.
          </li>
          <li>
            item das der von Münster mit seinem here sich auch an ein ort des
            bergs slah und das man im auch zeug leyh.
          </li>
          <li>
            item das man die schiff hinuber fure an jhenes land, damit alles
            volck buchssen und ander zeug herauf kom von den schiffen in das
            here.
          </li>
          <li>
            item das man von stund an gein Colen bestell, das die geßt und
            ander, so in der stat sind, eylends heraus kommen zum streit mit
            ganzer macht.
          </li>
          <li>
            item das man den graben und polwerck allenthalben besser und die
            buchsen und ander geschoß in die wagenburg teyl und die grüben
            inwendig des heres einwerf, auch die pferd von der eussersten zeyl
            thü, das man sich geweren moge.
          </li>
          <li>
            item alles, das in der stat ist von buchsen und gezeug, das man das
            von stund an heraus bring und in die wagenburg teyl.
          </li>
          <li>
            item wie die haufen des füßvolcks gar geordent sein, also sollen sie
            all auf dem platz kommen, so es tagt, das man es in die wagenburg
            teyl und schick, doch das gleichwol yedermann sechs bey seinen wagen
            in der eussern zeyl laß.
          </li>
          <li>
            item das man den gereisigen zeug ein viertail bey den wagen laß
            absteen und darein teyl.
          </li>
          <li>
            item das man alle hütten fallen laß und die inneren wegen also
            orden, das man geraum in der wagenburg habe.
          </li>
          <li>
            item das der uberig gereisig zeug auch auf den platz komm,
            yeglicher, als er geschickt ist, zu füssen und das die pferd alle
            gesattelt und gezaumt sein.
          </li>
          <li>
            item das die rottmaister von den fursten von stund an benennt werden
            und yeder sein vier zu im forder, die er haben soll, so er auf den
            platz kom, das es resch zugee.
          </li>
          <li>
            item das man frue mitsambt dem tag an allen thoren halt und verhütt,
            das kein futtrer außfare, reit oder gee.
          </li>
          <li>
            item das von der were aus der stat Zoentz dem here mit dem geschoß
            kein schad geschee.
          </li>
          <li>
            item das man auch in den vier tailn gereisig hauptleut gebe und die
            benenn.
          </li>
          <li>
            item das marggrave Albrecht und die, so im zugeben sein, auf den
            pferden sein, und ir keiner uber zwen oder drey bey im habe, die
            allenthalben umbrennen, die leut zu der were zu bringen, wo es nott
            ist.
          </li>
          <li>
            item das man zu den zweyen thoren zu yeglichem thor I<sup>m</sup>{' '}
            schick, auch darunder etlich gereisig.
          </li>
          <li>
            item das man in yegliche eusser eck der wagenburg V<sup>c</sup>{' '}
            schick, die do helfen den sechsen weren auf bed seiten, do es nott
            ist, auf das ander eck, das gegen in herauf dient und bey yedem
            etlich gereisig.
          </li>
          <li>
            item das II<sup>m</sup> mitten auf dem platz bleyben.
          </li>
          <li>
            item das die andern haufen all auf dem platz bleyben und das die
            trumeter all auf dem platz sind, wenn ein hauf zu der sterckung, wo
            es nott ist, zu wirt tretten, das sie die trumeter bey in haben.
          </li>
          <li>
            item das man die wartleut, so es tagt, ablose und die bevelh, wie
            sie sich in den dingen halten sollen.
          </li>
          <li>
            item das die wagenburgmaister her Lucz Schott und Gockeritz bey den
            sind, die zu marggrave Albrecht geordent sein auf den platz.
          </li>
          <li>item das man yederman munter und aufweck.</li>
          <li>item das die wartleut kein scharmitzel anfahen.</li>
          <li>
            item das man alle feur abthu und was in der wagenburg ist, von stro
            oder holzhütten, das man die abreise ausserhalb des keisers feur und
            hutten.
          </li>
          <li>item das man die wagenpferd alle hinder die stat thu.</li>
          <li>
            item das man bestell, das die buchsen und armbrostschutzen nit
            vergebens schiessen und wenn ein viertail abscheußt, das sich die
            andern dieweyl enthalten, bis die so abgeschossen haben und geladen
            und die armbrost gespannt sein, damit allwegen auf das mynst die
            helft vom geschoß gerüst sey.
          </li>
          <li>
            item in yedes virtail ist der obgeschriben zettel eine gegeben.
            <Qt
              publication={PUBLICATIONS.PRIEBATSCH2}
              href="https://archive.org/details/politischecorres02albr/page/143/mode/1up"
              note="pp. 143–144"
            />
          </li>
        </ol>
      </Col>
      <Col md={6}>
        <ol>
          <li>
            Che quelli di Lubecca levino subito il campo, si attestino sul colle
            e si trincerino, e che si prestino loro cannoni ed equipaggiamento.
          </li>
          <li>
            Che quello di Münster con il suo esercito si attesti anch&apos;egli
            a un&apos;estremità del colle e che si presti equipaggiamento anche
            a lui.
          </li>
          <li>
            Che si portino le navi sull&apos;altra riva, affinché tutta la
            gente, i cannoni e l&apos;altro equipaggiamento salgano dalle navi
            nell&apos;esercito.
          </li>
          <li>
            Che si mandi subito a dire a Colonia che gli ospiti e gli altri che
            sono in città escano in fretta al combattimento con tutte le forze.
          </li>
          <li>
            Che si migliorino ovunque il fossato e la fortificazione (bastione),
            si distribuiscano i cannoni e le altre armi da tiro nel forte dei
            carri e si colmino le buche all&apos;interno dell&apos;esercito; e
            anche che si tolgano i cavalli dalla fila esterna, affinché ci si
            possa difendere.
          </li>
          <li>
            Che tutto ciò che c&apos;è in città di cannoni ed equipaggiamento
            sia subito portato fuori e distribuito nel forte dei carri.
          </li>
          <li>
            Come le schiere dei fanti sono ordinate, così vengano tutte sulla
            piazza allo spuntare del giorno, affinché le si distribuisca e le si
            mandi nel forte dei carri, in modo però che ciascuno lasci comunque
            sei uomini presso i suoi carri nella fila esterna.
          </li>
          <li>
            Che si faccia smontare un quarto dei cavalieri presso i carri e lo
            si distribuisca tra di essi.
          </li>
          <li>
            Che si abbattano tutte le baracche e si dispongano i carri interni
            in modo che nel forte dei carri ci sia spazio.
          </li>
          <li>
            Che anche gli altri cavalieri vengano sulla piazza, ciascuno così
            come è equipaggiato, a piedi, e che i cavalli siano tutti sellati e
            imbrigliati.
          </li>
          <li>
            Che i capi delle schiere dei principi siano nominati subito e che
            ciascuno chiami a sé i suoi quattro che deve avere, quando verrà
            sulla piazza, affinché tutto proceda in fretta.
          </li>
          <li>
            Che di buon mattino, allo spuntare del giorno, si monti la guardia a
            tutte le porte e si impedisca che alcun foraggiatore esca con il
            carro, a cavallo o a piedi.
          </li>
          <li>
            Che dalla difesa della città di Zons non venga recato
            all&apos;esercito alcun danno con il tiro.
          </li>
          <li>
            Che si diano anche capitani a cavallo nelle quattro parti e li si
            nomini.
          </li>
          <li>
            Che il margravio Albrecht e quelli a lui assegnati siano a cavallo e
            nessuno di loro abbia con sé più di due o tre uomini, i quali girino
            dappertutto e portino la gente alla difesa dove ce n&apos;è bisogno.
          </li>
          <li>
            Che a ciascuna delle due porte si mandino 1000 uomini, tra cui anche
            alcuni cavalieri.
          </li>
          <li>
            Che in ogni angolo esterno del forte dei carri si mandino 500
            uomini, che lì aiutino le sestine a difendere da entrambi i lati,
            dove sia necessario, fino all&apos;altro angolo che serve di fronte
            a loro in alto, e presso ciascuno alcuni cavalieri.
          </li>
          <li>Che duemila restino in mezzo alla piazza.</li>
          <li>
            Che le altre schiere restino tutte sulla piazza e i trombettieri
            siano tutti sulla piazza, affinché una schiera, quando avanza a
            rinforzo dove ce n&apos;è bisogno, abbia con sé i trombettieri.
          </li>
          <li>
            Che allo spuntare del giorno si diano il cambio alle sentinelle e si
            ordini loro come comportarsi in queste cose.
          </li>
          <li>
            Che i maestri dei carri messer Lutz Schott e Köckeritz siano sulla
            piazza presso quelli assegnati al margravio Albrecht.
          </li>
          <li>Che si svegli e si desti ognuno.</li>
          <li>Che le sentinelle non comincino alcuna scaramuccia.</li>
          <li>
            Che si spengano tutti i fuochi e si abbatta ciò che nel forte dei
            carri c&apos;è di baracche di paglia o di legno, eccetto il fuoco e
            le baracche dell&apos;imperatore.
          </li>
          <li>Che si mettano tutti i cavalli da tiro dietro la città.</li>
          <li>
            Che si disponga che gli archibugieri e i balestrieri non tirino
            invano e, quando un quarto ha tirato, gli altri si trattengano nel
            frattempo finché quelli che hanno tirato non abbiano ricaricato e
            teso le balestre, affinché sia sempre pronta almeno la metà del
            tiro.
          </li>
          <li>
            In ciascun quarto è stata data una copia del foglio sopra scritto.
          </li>
        </ol>
      </Col>
    </Row>
  </>
)
