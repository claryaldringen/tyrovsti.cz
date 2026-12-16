import { Col, Row } from 'reactstrap'
import React from 'react'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const InstrukceMarkrabiAlbrechtaOHajeniVozovehoSiku = () => (
  <>
    <Row>
      <Col>
        <div
          className="anchor"
          id="instrukce-markrabi-albrechta-o-hajeni-vozoveho-siku"
        />
        <h4>
          Instrukce markrabí Albrechta z roku 1475 o hájení vozového šiku
          <OdkazNaClanek id="instrukce-markrabi-albrechta-o-hajeni-vozoveho-siku" />
        </h4>
        <p>Překlad vychází z překladu PhDr. Zdeňky Kopkové.</p>
        <p>
          Instrukce pochází z doby, kdy říšské vojsko táhlo na pomoc Neussu
          obléhanému burgundským vévodou Karlem Smělým a markrabě Albrecht
          Achilles patřil k jeho předním velitelům. Určuje, jak se má vojsko
          připravit k boji, až se rozední: Lübečtí a münsterské vojsko se mají
          položit na vrchu, z Kolína mají přijít posily, vozová hradba se má
          opevnit, pěší i jezdci se rozdělí k vozům, branám a rohům hradby a na
          plac a střelci mají střílet po čtvrtinách. Markrabě Albrecht je v ní
          zmíněn ve třetí osobě, jako vozoví mistři jsou jmenováni Lutz Schott a
          Köckeritz a instrukce počítá i se střelbou z města Zonsu na Rýně.
        </p>
        <p>
          Původní znění otiskl Felix Priebatsch podle opisu ve štrasburském
          městském archivu. Zařadil ho bez data mezi rozkazy, které připojil k
          válečné poradě z 25.&nbsp;dubna 1475 a které podle něj zčásti
          pocházejí z pozdějších dnů. Samotnou poradu podává jen ve výtahu.
          <Qt
            publication={PUBLICATIONS.PRIEBATSCH2}
            href="https://archive.org/details/politischecorres02albr/page/141/mode/1up"
            note="Č. 101, str. 141–142"
          />
          <Qt
            publication={PUBLICATIONS.PRIEBATSCH2}
            href="https://archive.org/details/politischecorres02albr/page/143/mode/1up"
            note="Str. 143–144"
          />
        </p>
        <p>
          Toman instrukci převzal od Josepha Würdingera.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:d9b9294a-9488-4e4f-961e-1984eba3e4fd"
          />{' '}
          Würdinger ji s odkazem na norimberský archiv datoval k 15.&nbsp;květnu
          1475 a nepodává ji v původním znění, ale v převyprávění do němčiny 19.
          století.
          <Qt
            publication={PUBLICATIONS.WURDINGER2}
            href="https://www.digitale-sammlungen.de/de/view/bsb11684126?page=411"
          />{' '}
          Jeho osm bodů pokrývá jen asi třetinu rozkazu. Vynechává vše, co se
          týká Lübeckých a münsterského vojska, lodí, Kolína, Zonsu, rotmistrů,
          píceníků, bud, ohňů a vozových koní, a některé body slučuje. Místy se
          od originálu liší: děla se nemají rozdělit na čtyři strany, ale do
          vozové hradby; čtvrtina jezdců nemá zůstat před vozy, ale sesednout u
          vozů, a ostatní jezdci mají přijít pěšky na plac; objíždět nemá vrchní
          hejtman se čtyřmi hejtmany, ale markrabě Albrecht a ti, kdo jsou mu
          přiděleni, každý nanejvýš se dvěma nebo třemi lidmi. Bod o zvláštních
          oddílech k pronásledování nepřítele štrasburský opis nemá.
        </p>
        <p>
          Překlad PhDr. Zdeňky Kopkové vznikl podle Würdingerovy verze. Tam, kde
          odpovídá originálu, ho ponechávám, jinak ho upravuji podle
          Priebatschova textu. Body, které Würdinger vynechal, překládám nově.
        </p>
        <p>
          Poznámky k překladu: <Cit>Wagenburg</Cit> překládám jako vozovou
          hradbu, <Cit>zeyl</Cit> jako řadu vozů a <Cit>platz</Cit> jako plac,
          tedy volné prostranství v ležení. <Cit>Gereisig zeug</Cit> jsou
          jezdci, <Cit>wartleut</Cit> hlídky. Počty jsou v předloze psány
          římskými číslicemi: I<sup>m</sup> = 1000, V<sup>c</sup> = 500, II
          <sup>m</sup> = 2000.
          <br />
          Šestice v bodě 17 (<Cit>den sechsen</Cit>) jsou muži, kteří mají podle
          bodu 7 zůstat po šesti u vozů ve vnější řadě. V bodě 16 tiskne
          Priebatsch <Cit>deu</Cit>, zřejmě tiskovou chybou za <Cit>den</Cit>.
          <br />
          <Cit>Zoentz</Cit> je Zons na Rýně. <Cit>Gockeritz</Cit> je podle
          Priebatschova rejstříku Köckeritz. Lutze Schotta ze Schottensteinu
          uvádí podle Priebatschovy poznámky Max Jähns jako vozového mistra
          markraběte.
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
              note="Str. 143–144"
            />
          </li>
        </ol>
      </Col>
      <Col md={6}>
        <ol>
          <li>
            Item aby Lübečtí ihned vyrazili, položili se na vrchu a zakopali a
            aby se jim půjčila děla a výstroj.
          </li>
          <li>
            Aby se ten z Münsteru se svým vojskem také položil na jednom konci
            vrchu a aby se i jemu půjčila výstroj.
          </li>
          <li>
            Aby se lodě převezly k onomu břehu, aby se všechen lid, děla a jiná
            výstroj dostaly z lodí nahoru do vojska.
          </li>
          <li>
            Aby se ihned vzkázalo do Kolína, aby hosté a jiní, kdo jsou ve
            městě, rychle vyšli s celou mocí do boje.
          </li>
          <li>
            Aby se všude zlepšil příkop a opevnění (bašta), děla a jiná střelba
            se rozdělily do vozové hradby a jámy uvnitř vojska se zasypaly; také
            aby se odstranili koně z vnější řady, aby se dalo bránit.
          </li>
          <li>
            Aby se všechno, co je ve městě děl a výstroje, ihned vyneslo ven a
            rozdělilo do vozové hradby.
          </li>
          <li>
            Jak jsou houfy pěších uspořádány, tak ať všichni přijdou na plac,
            jakmile se rozední, aby se rozdělili a poslali do vozové hradby,
            avšak tak, aby každý přesto nechal u svých vozů ve vnější řadě šest
            mužů.
          </li>
          <li>
            Aby se čtvrtina jezdců nechala u vozů sesednout a rozdělila se mezi
            ně.
          </li>
          <li>
            Aby se všechny boudy strhly a vnitřní vozy se uspořádaly tak, aby
            bylo ve vozové hradbě místo.
          </li>
          <li>
            Aby ostatní jezdci také přišli na plac, každý, jak je vystrojen,
            pěšky, a aby koně byli všichni osedlaní a uzdění.
          </li>
          <li>
            Aby se ihned jmenovali rotmistři od knížat a aby si každý povolal
            své čtyři, které má mít, až přijde na plac, aby to šlo rychle.
          </li>
          <li>
            Aby se časně za úsvitu u všech bran drželo stráž a hlídalo, aby
            žádný píceník nevyjel vozem, nevyjel na koni ani nevyšel pěšky.
          </li>
          <li>
            Aby z obrany města Zonsu nebyla vojsku střelbou způsobena žádná
            škoda.
          </li>
          <li>
            Aby se také ve čtyřech dílech ustanovili jízdní hejtmani a jmenovali
            se.
          </li>
          <li>
            Aby markrabě Albrecht a ti, kdo jsou mu přiděleni, byli na koních a
            nikdo z nich neměl u sebe víc než dva nebo tři, kteří budou všude
            objíždět a přimějí lidi k obraně, kde je toho potřeba.
          </li>
          <li>
            Aby se ke každé z obou bran poslalo 1000 mužů a mezi nimi i několik
            jezdců.
          </li>
          <li>
            Aby se do každého vnějšího rohu vozové hradby poslalo 500 mužů,
            kteří tam pomohou šesticím bránit na obou stranách, kde je to nutné,
            až do druhého rohu, který slouží nahoře naproti nim, a u každého
            několik jezdců.
          </li>
          <li>Aby dva tisíce zůstaly uprostřed na placu.</li>
          <li>
            Aby ostatní houfy všechny zůstaly na placu a trubači byli všichni na
            placu, aby měli trubače u sebe, když některý houf vykročí k posile
            tam, kde je toho potřeba.
          </li>
          <li>
            Aby se hlídky za úsvitu vystřídaly a dostaly rozkaz, jak se mají v
            těch věcech chovat.
          </li>
          <li>
            Aby vozoví mistři pan Lutz Schott a Köckeritz byli na placu u těch,
            kdo jsou přiděleni k markraběti Albrechtovi.
          </li>
          <li>Aby se všichni zburcovali a probudili.</li>
          <li>Aby hlídky nezačínaly žádnou šarvátku.</li>
          <li>
            Aby se uhasily všechny ohně a aby se strhlo, co je ve vozové hradbě
            bud ze slámy nebo ze dřeva, kromě císařova ohně a bud.
          </li>
          <li>Aby se všichni vozoví koně dali za město.</li>
          <li>
            Aby se zařídilo, aby střelci s ručnicemi a kušemi nestříleli
            nadarmo, a jestliže odstřílí jedna čtvrtina, aby ostatní mezitím
            počkali, až ti, kdo odstříleli, opět nabijí a napnou kuše, aby byla
            vždy připravena aspoň polovina střelby.
          </li>
          <li>Do každé čtvrti je dán jeden opis výše psaného lístku.</li>
        </ol>
      </Col>
    </Row>
  </>
)
