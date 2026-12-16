import { Col, Row } from 'reactstrap'
import React from 'react'
import { Cit } from '../../../Citation'
import { ImageWithTitle } from '../../../ImageWithTitle'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const JostTyrovsky = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="jost-z-einsiedlu" />
        <h4>
          Jošt z Einsiedlu (asi 1420 - 1474)
          <OdkazNaClanek id="jost-z-einsiedlu" />
        </h4>
        <h5>Rodina a mládí</h5>
        <p>
          Jošt se narodil do měšťanské rodiny v městečku Einsiedl, dnešním
          Mnichově v okrese Cheb, pravděpodobně kolem roku 1420, který tehdy
          náležel tepelskému klášteru.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 80" /> S velkou
          pravděpodobností pocházel z rodiny Tullingerů. V listině ze{' '}
          <b>16. června 1346</b> věnuje opat tepelského kláštera Beneda a celý
          konvent Alžbětě a jejím bratrům Oldřichovi a Bohuslavovi, potomkům
          Jindřicha Tullingera, statky spadlé na klášter po smrti tepelského
          rychtáře Jana Puchelbergera, zejména cínové doly mezi řekou Oušou a
          potokem zvaným Goltwasser.
          <Qt publication={PUBLICATIONS.NOVOTNA} />V listině z{' '}
          <b>25. května 1397</b> uzavírají tepelský opat Bohuš a služebník
          kláštera Bohuslav Tullinger z Mnichova o cínových dolech u Mnichova. V
          dispozici uzavírají oba vydavatelé dohodu, že Bohuslav Tullinger drží
          veškerá práva k vsi Mnichov a že mu připadne každý třetí peníz (orig.
          „pfannig“) vytěženého kovu.
          <Qt publication={PUBLICATIONS.NOVOTNA} /> Jestli se jedná o stejného
          Bohuslava, který je zmíněn v první listině, nemohu říci. Stejně tak
          nemohu dovodit, jestli se jedná o Joštova otce, dědečka, či jestli je
          příbuzenský vztah ještě jiný, nicméně jeho erbovní znamení (tři pera)
          známe i z pozdějšího Joštova erbu.{' '}
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 80" /> K městu Cheb
          je v blízkém vztahu a jeví se nám jako příbuzný vážených chebských
          rodin Schmidelů a Puchelbergerů tím, že nazývá Jorga Schmidela svým
          bratrem a Klementa Puchelbergera svým strýcem, přičemž Puchelberger
          byl pozdějším chebským purkmistrem.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 81" /> Sám Jošt
          uvádí, že když později pobýval v Chebu, zdržoval se v domě svého
          bratra Jorga. Příbuzenství Tullingerů a Puchelbergerů ostatně
          naznačuje i výše zmíněná listina.
        </p>
        <p>
          Vzdělání mohl Jošt získat buď ve škole v Chebu, nebo pravděpodobněji v
          tepelském klášteře. Právě zde se mohl naučit číst a psát česky,
          německy i latinsky, díky čemuž byl jedním z nemnoha multilingvních
          písařů v pozdně středověkých Čechách.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 81" />
        </p>
        <h5>Počátky kariéry</h5>
        <p>
          Díky svému vzdělání se obzvláště hodil za tajemníka a písaře, zejména
          v době interregna (1439 - 1453), kdy čeští velmožové prováděli
          politiku na vlastní pěst. Písaři, kteří rozuměli oběma zemským
          jazykům, se doporučovali především těm českým pánům, kteří neovládali
          němčinu, ačkoli ji nemohli při svém častém kontaktu se sousedními
          německými oblastmi postrádat. Takto např. omlouvá pan Jan z Házmburka
          svůj dopis městu Cheb sepsaný v českém jazyce tím, že momentálně nemá
          svého německého písaře po ruce. V této funkci se také Jošt skutečně
          objevuje ve službách pánů Aleše a Petra Holických ze Šternberka, kteří
          v té době byli majiteli nedalekého Bečova nad Teplou.
          <Qt
            publication={PUBLICATIONS.KURSCHNER}
            href="https://sources.cms.flu.cas.cz/src/index.php?s=v&cat=50&bookid=488&page=4"
          />
        </p>
        <p>
          V únoru 1447 se vévoda Vilém Saský obrátil na Petra Holického ze
          Šternberka, aby pro něj v Čechách naverboval vojsko do Saské
          bratrovražedné války (1446 - 1451). Vojsko se mělo shromáždit u Chebu,
          přičemž Joštovi byly svěřeny administrativní a organizační
          záležitosti, když v dopise ze <b>13. února 1447</b> vévoda Vilém
          píše:&nbsp;
          <Cit>
            Wir bedorffen wol eins endlichen diners, der dutschs und behemisch
            kan, uff den wir glauben gesetzen (...), dorzu uns Jobst, uwer
            diener, wol fuglich were.
          </Cit>{' '}
          (Potřebujeme bezpodmínečně asi jednoho sluhu, který umí německy a
          česky, kterému budeme důvěřovat (…), k&nbsp;tomu by se nám asi hodil
          Jošt, Váš služebník.)
          <Qt
            publication={PUBLICATIONS.TRESP}
            href="https://digi20.digitale-sammlungen.de/en/fs1/object/display/bsb00045259_00258.html?context=%22Jobst+von+Einsiedel%22&leftTab=PER_ent"
          />
        </p>
        <p></p>
        <p>
          Tito čeští žoldnéři již kvůli nastalému příměří nestačili do Saské
          bratrovražedné války zasáhnout a plynule přešli do služeb kolínského
          arcibiskupa Dětřicha II. v tzv. Soestském sporu. Protože vrchním
          velitelem celého českého sboru byl Petr Holický ze Šternberka, lze
          předpokládat, že se Jošt zúčastnil celého soestského tažení jako
          Petrova pravá ruka.
        </p>
        <p>
          Joštův další významný výstup spadá do roku 1450, když Jiří z Poděbrad
          podniknul po porážce Strakonické jednoty v bitvě u Mýta&nbsp;
          <b>4.&nbsp;června&nbsp;1450</b>
          <Qt publication={PUBLICATIONS.MACEK} /> v čele své strany tažení proti
          jejím spojencům, zejména vévodovi Friedrichu Saskému, přičemž bylo
          dobyto město Gera a den na to&nbsp;
          <b>23.&nbsp;října&nbsp;1450</b> (některé zdroje uvádějí&nbsp;
          <b>16. října 1450</b>) uzavřeno příměří. Jošt z Einsiedlu, který se
          účastnil tohoto tažení v družině pána Petra Holického ze Šternberka,
          napsal&nbsp;
          <b>25.&nbsp;října&nbsp;1450</b> z polního tábora u Salzy, nedaleko
          Plavna, první, dosud dochovaný, dopis městu Cheb.
          <Qt
            publication={PUBLICATIONS.KURSCHNER}
            href="https://sources.cms.flu.cas.cz/src/index.php?s=v&cat=50&bookid=488&page=5"
          />{' '}
          Cheb byl totiž ohrožován vracejícím se českým vojskem, neboť v březnu
          1450 odmítla chebská rada vpustit do města Jiřího z Poděbrad a jeho
          straníky na jednání s německými knížaty, které se tak muselo konat ve
          Wunsiedelu. V dopise Jošt měšťany varoval a nabádal je, aby se
          pokusili o dohodu. Zprostředkování se ujali Aleš a Petr Holičtí ze
          Šternberka, kteří se svým sekretářem Joštem z Einsidle zajistili
          chebským poslům bezpečný glejt. Jednání se konalo na hradě Skalné
          (Vildštejně). Cestou na schůzku však byli chebští diplomaté, nesoucí
          mj. dary pro Jiřího z Poděbrad, přepadeni a oloupeni. S nimi byl
          přepaden rovněž Jošt z Einsidle, který si zachránil život slibem, že
          pachatele neprozradí.
          <Qt publication={PUBLICATIONS.JANSKY} />
        </p>
        <p>
          Na základě vildštejnských jednání se město nakonec vykoupilo 1000
          zlatými výpalného:&nbsp;
          <Cit>
            Item wir haben geben vnd ausgerichthern Girziken tousent guldein,
            die jn der rat zu pranttschaczgeben musst.
          </Cit>{' '}
          (Panu Jiříkovi jsme dali 1000 zlatých, které musí být dány radou jako
          výpalné.)
          <br />
          Petr ze Šternberka obdržel za zprostředkování dohody 200 zlatých a
          rovněž další zprostředkovatelé nezůstali bez odměny:&nbsp;
          <Cit>
            Geben dem Endresen I schock XXIII gr. zerung fur Hans von Kocza vnd
            fur den Jobst des von Sternbergs schreiber, als er zwischen eyn rat
            vnd den Behmen teidigat.
          </Cit>{' '}
          (Dejte uvedenému 1 kopu 23 grošů pro Hanse z Kotzau a pro Jošta,
          písaře Šternberků, který se podílel na jednání mezi radními a Čechy.)
          <Qt
            publication={PUBLICATIONS.KURSCHNER}
            href="https://sources.cms.flu.cas.cz/src/index.php?s=v&cat=50&bookid=488&page=5"
          />
        </p>
        <p>
          V roce 1452 se Jošt objevuje v souvislosti se spory mezi norimberskou
          měšťankou Margaretou Vogel a Alešem Holickým ze Šternberka, kdy psal
          norimberským děkovný dopis za vyřešení této záležitosti. K ukončení
          sporu vyzýval Fridrich III. již patrně od počátku předchozího roku.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 82" /> V tzv.
          boršengrýnském záští (<i>Borschengrüner Fehde</i>), válce mezi Chebem
          a fojty z Plavna v letech 1452–1454, se výrazně angažovali někteří
          představitelé české šlechty, včetně Holických ze Šternberka. Aleši
          Holickému vadilo, že se jakožto zprostředkovatel smíru mezi Chebem a
          Plavenskými přihlásil Fridrich Saský. Toho většina českých šlechticů
          po zkušenostech ze soestské války považovala za nepřítele země. Aleš
          rovněž vyvíjel tlak na Matese Šliku, aby Cheb přesvědčil o tom, že má
          přestat válčit s Plavenskými. Aleš během tohoto konfliktu využíval
          Jošta často coby svého vyjednavače se Šliky a s Chebem. Ve službách
          Šternberků setrval Jošt až do konce roku 1453 či počátku roku 1454,
          načež vstoupil do služeb Jiřího z Poděbrad.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 82" />
        </p>
        <h5>Ve službách Jiřího z Poděbrad</h5>
        <p>
          Do konce roku 1453 či snad do počátku roku 1454 zůstal Jošt z
          Einsiedlu u pánů ze Šternberka neboť <b>24. června 1453</b> píše Jošt
          ještě z příkazu pána Aleše ze Šternberka. Poté vstoupil do služeb
          správce Jiřího z Poděbrad, k čemuž se v případě příbuzenských vztahů
          posledně jmenovaného k rodu Šternberků zřejmě nabízel popud sám od
          sebe.&nbsp;
          <b>28. října 1454</b> adresuje již jako tajemník Jiřího zhořeleckému
          písaři dopis, ve kterém oznamuje blížící se příchod správce s králem
          Ladislavem a nabádá k zamluvení potřebných obydlí. S tím také
          koresponduje, že reskript Jiřího starostovi a radě Chebu
          datovaný&nbsp;
          <b>30. ledna 1455</b> ve Vratislavi je již sepsán Joštem.
          <Qt
            publication={PUBLICATIONS.KURSCHNER}
            href="https://sources.cms.flu.cas.cz/src/index.php?s=v&cat=50&bookid=488&page=6"
          />
        </p>
        <p>
          Někdy v této době také Jošt získává od krále Ladislava Pohrobka k
          užívání erb, který mu byl&nbsp;<b>23. listopadu 1455</b>
          &nbsp;povýšen císařem Fridrichem III.
          <Qt publication={PUBLICATIONS.PELANT} />
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        src="polepseni.jpg"
        width={1920}
        height={1252}
        title="Originální latinský zápis o polepšení Joštova erbu učiněný 23. listopadu 1455 v Gratzu."
      />
    </Row>
    <Row>
      <Col>
        <p>
          Ve službách správce se Joštovi otevřelo široké a významné pole
          působnosti. Jelikož Jiří německy vůbec neuměl, užíval Joštovy
          dvojjazyčnosti zejména při komunikaci s převážně německojazyčnými
          městy. Sám Jiří posílal až na výjimky do Chebu listy v češtině, z
          pozdějších dob se však dochovaly listy výhradně v němčině, za čímž lze
          tušit aktivitu jeho nového služebníka.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 83" /> Jiří si
          Joštových služeb vážil a je tudíž pravděpodobné, že se u krále
          Ladislava přimluvil za udělení manství, vsi Jeschedorf, dnes Jaśkowice
          Legnickie, v lednu 1455, které Jošt držel spolu s Hyncem Dehrawem,
          nebo stál v pozadí polepšení Joštova erbu Fridrichem III. dne{' '}
          <b>23. listopadu</b> téhož roku.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 83" /> Zápis o
          Jeschkendorfu je datován na den svatých Tří králů, tedy{' '}
          <b>6. ledna 1455</b>, a je zachován ve výpisech z knih Vratislavského
          knížectví.
          <Qt
            publication={PUBLICATIONS.ZBYTKY}
            href="https://kramerius5.nkp.cz/view/uuid:4a255040-84f9-11e4-9d8c-005056827e51?page=uuid:36ae89b0-b3dd-11e4-9a04-5ef3fc9bb22f"
            note="Str. 236, č. 1689"
          />
          Jako tajný písař byl pro něho doslova nepostradatelný. Proto ho
          najdeme, pokud nebyl nepřítomen z důvodu vykonávání nějakého poslání,
          stále na straně zemského správce, kterého doprovází na jeho velkých
          taženích na Moravě, ve Slezsku a Rakousku, přičemž nezřídka, jako
          např. v Brně, vystupuje obchodně, a informuje své přátelé v Chebu se
          zřejmou spokojeností o šťastných úspěších místodržícího. Jakkoli
          katolík a bezvýhradně oddán římské církvi zachovával v každé době
          svému utrakvistickému pánu nezlomnou věrnost tím, že - což se tehdy
          vyskytovalo jen zřídka - dokázal správnou úvahou přesně oddělit
          náboženské přesvědčení od věrnosti službě. Proto také požíval plnou
          měrou důvěru a přízeň Jiřího a byl často pověřován příkazy, které
          vyžadovaly zcela zvláštní péči a spolehlivost.
          <Qt
            publication={PUBLICATIONS.KURSCHNER}
            href="https://sources.cms.flu.cas.cz/src/index.php?s=v&cat=50&bookid=488&page=7"
          />
        </p>
        <p>
          Jiřího doprovázel Jošt i na daleké cesty, jako například do Uher v
          roce 1456, o čemž neváhal zpravit své chebské příbuzenstvo.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 83" />
        </p>
        <p>
          Po smrti krále Ladislava Pohrobka <b>23.&nbsp;listopadu&nbsp;1457</b>{' '}
          se začaly šířit pomluvy, dle nichž měl být mladý král otráven Jiřím z
          Poděbrad. Proti tomuto nařčení se Jošt z Einsidle na sněmu ve Vídni{' '}
          <b>21.&nbsp;ledna&nbsp;1458</b> ostře ohradil. Jošt tvrdil, že se
          nikdy v dějinách nestalo, aby Češi otrávili krále. Češi byli dle něj
          královými věrnými poddanými a dobrovolně se mu podvolili ve všem, čeho
          chtěli králové Zikmund a Albrecht dobýt násilím (restituce královských
          statků, berně, pomoc proti Turkům). Sněm nakonec na základě Joštových
          argumentů uznal, že král sešel ze světa z Boží vůle.
          <Qt publication={PUBLICATIONS.PAPAJIK} note="str. 224" />
        </p>
        <p>
          Jak bylo řečeno výše, Jošt byl často pověřován příkazy, které
          vyžadovaly zvláštní péči a spolehlivost. Jeden takový případ nastal
          bezprostředně po zvolení Jiřího králem. Když se totiž na velkém
          volebním sněmu v Praze&nbsp;
          <b>1. března 1458</b>&nbsp; vyslanci vévody Viléma Saského z důvodu
          lepšího prokázání nároků jeho choti na nástupnictví v Čechách odvolali
          na staré listiny, které byly uchovávány na Karlštejně, vyslal správce
          ihned svého komořího a Jošta z Einsiedlu, svého písaře, s odpovídající
          družinou na Karlštejn, aby vyzvedli příslušné listiny, které byly již
          následujícího dne předloženy shromážděným stavům. A když byl ještě
          téhož dne provolán Jiří z Poděbrad králem, přivítal Jošt tuto
          významnou událost s neskrývanou radostí a sdělil to ihned do Chebu,
          kde byla tato zpráva radostně přijata (zachovala se pouze odpověď z
          Chebu). Protože se Jiří proslavil již v dřívějších letech horlivou
          péčí o udržení míru, muselo být pro město jako Cheb, které leželo na
          hranicích různých oblastí a provozovalo čilý obchod, jeho zvolení
          obzvláště žádoucí. Nadto ujistil Jošt chebské měšťany královou přízní
          a napomínal je, aby ani trochu nedbali pomluv a hrozeb svých sousedů,
          nýbrž zůstali pevní a neochvějní. Pro Jošta samotného mělo zvolení
          Jiřího i další důsledek, a sice ten, že ho nový král ještě v létě
          korunovačního roku pozvedl do rytířského stavu, jak dokládá gratulace
          Chebských z&nbsp;
          <b>29. července 1458</b>
          <Qt
            publication={PUBLICATIONS.KURSCHNER}
            href="https://sources.cms.flu.cas.cz/src/index.php?s=v&cat=50&bookid=488&page=7"
          />{' '}
          nebo transumpt buly papeže Pia II. z března 1459, v němž je Jošt
          jmenován jako <Cit>Jodocus de Eynsedil, milites Pragensis</Cit>.
          <Qt publication={PUBLICATIONS.BOUKAL1} /> Vidimus pořídili{' '}
          <b>12. března 1459</b> v Kladsku opat kamenecký Mikuláš a probošt
          kladský Michael na žádost kladského hejtmana Jana z Warnsdorfu a
          Jošta, kteří bulu předložili jménem krále Jiřího.
          <Qt
            publication={PUBLICATIONS.AC15}
            href="https://kramerius5.nkp.cz/view/uuid:c2007dd0-8dd6-11e8-9588-5ef3fc9bb22f?page=uuid:41335510-9b8c-11e8-b814-5ef3fc9bb22f"
            note="Str. 221, č. 113"
          />
          Chebští byli o volbě neoficiálně zpraveni již listem od Jošta,
          oficiálně pak byli informováni velkým listem s mnoha pečetěmi, jehož
          tvůrcem mohl být rovněž Jošt.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 84" />
        </p>
        <p>
          Během holdovací jízdy Jiřího z Poděbrad doprovázel Jošt svého krále, o
          čemž svědčí jeho zpravodajství odesílané do Chebu. Zvláštní úlohu
          sehrál zejména v Brně, které před Jiříkovým příjezdem uzavřelo své
          brány, a Jošt byl vyslán jako vyjednavač s představiteli města. Na
          podzim 1458 doprovázel Jošt Jiříka během jeho tažení do Rakous.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 84" />
        </p>
        <p>
          Zároveň s povýšením do rytířského stavu dostává dědictví v hodnotě 500
          kop grošů na statku makotřaském. Někdy v této době také získává vsi
          Skryje a Tytry. Aby však král mohl splatit svůj dluh pražskému
          purkrabímu Zdeňkovi ze Šternberka, vrátil mu Jošt výše zmíněné
          dědictví a k tomu půjčil ještě hotově 500 kop grošů, za které zapsal
          mu král <b>2. července 1460</b> hrad Týřov s městečkem Kožlany, vsi
          Mlečice, Chmelištnou, Zavidov, Týřovice, Broumy, Kouřimec, Újezdec,
          Hudlice se všemi požitky a berni v Novosedlech; podle výtahu z
          královských register byla celá zástavní suma 1050 kop grošů.
          <Qt
            publication={PUBLICATIONS.ZBYTKY}
            href="https://kramerius5.nkp.cz/view/uuid:4a255040-84f9-11e4-9d8c-005056827e51?page=uuid:379c9330-b3dd-11e4-9a04-5ef3fc9bb22f"
            note="Str. 245, č. 1732"
          />{' '}
          Při tom bylo stanoveno, že Jošt nesmí býti do své smrti vyplacen a po
          jeho smrti může statky odkoupit zpět pouze sám král a to za 600 kop
          grošů. Podle usnesení musí hrad Týřov zůstat po všechny časy otevřen a
          kdyby král na něj kvůli válkám dal náklad, stane se tak Joštovi beze
          škody. S lesy nemá Jošt ani jeho dědici co činiti ani dříví prodávati,
          než toliko bez překážky bráti k palivu a na opravy hradu. V lovu
          drobné zvěře a ptáků měl Jošt svobodu, kdežto z vysoké zvěře směl
          štvát 3 jeleny a 10 srn do roka s vědomím křivoklátského purkrabího,
          který mu byl povinen půjčit psy a tenata. Poněvadž hrad potřeboval
          opravy hradeb, podsebití i budov, připsal král Joštovi na opravu 100
          kop grošů. Kdyby byl hrad Joštovi dobyt, jsou králové povinni mu
          pomoci dobýt hrad zpět nebo jej do dvou let vyplatit.
          <Qt publication={PUBLICATIONS.KOCKA} />
        </p>
      </Col>
    </Row>
    <Row>
      <ImageWithTitle
        src="tyrov.jpg"
        width={797}
        height={600}
        title="Zřícenina Týřova, rytina Václava A. Bergera (1800) podle kresby F. K. Wolfa (1797)"
      />
    </Row>
    <Row>
      <Col>
        <p>
          Jako královský tajemník měl Jošt příležitost prokázat městu Cheb
          mnohou službu radou nebo přímluvou u krále. To již vyplynulo z
          královských reskriptů městu Cheb, z nichž je mnoho označeno dodatkem
          <Cit>ad relationem Jodoci de Eynsedel secr.</Cit> Město potřebovalo
          asi také ohledy krále, protože v důsledku své exponované polohy bylo
          osočováno jednou z té, podruhé z oné strany. Takže mělo kromě častých
          přespolních sporů také hádky s vlastními poddanými, kteří chtěli
          uvolnit právní svazek s městem, jakož i problémy s opatem z
          Waldsassenu kvůli soudní pravomoci v několika vesnicích, které byly
          stejně jako Albenreuth (dnes Mýtina, část obce Lipová) obydleny
          klášterními i městskými poddanými. Jošt byl tedy často žádán o
          přímluvu. Ten byl ochotný podat informace, pokud se nejednalo o úřední
          tajemství, které vždy rozhodně zachovával. Ale také jinak jedná s
          velkou opatrností, a jakkoli je tato rovněž chvályhodná, překvapí
          nepříjemně čtenáře, když např. uprostřed zajímavého dopisu
          stojí:&nbsp;
          <Cit>
            Vnd so ir der selben sachen allen wolt ein grunt erfaren, so müget
            ir ewr rats frewnden einen, damit ich bekant pin, herein schiken da
            wurdt ir gruntlich all sache erfaren.
          </Cit>{' '}
          (A jakkoli se sami chcete dovědět důvod téže záležitosti, můžete sem
          poslat jednoho z přátel rady, který je mi znám, a dozvíte se celou věc
          důkladně.) Naproti tomu nechybělo městu uznání. Při různých
          příležitostech dávalo svému příteli peněžní dar, jak dokládá chebská
          kniha výdajů. Například o Vánocích 1458:&nbsp;
          <Cit>
            Item so haben wir desmals durch Paul Ruduschen hern Jobst von
            Aynsidel awszgericht XII guldein, damit jn der rat vereret.
          </Cit>{' '}
          (Tak jsme tehdy skrze Pavla Ruduschena předali panu Joštovi z
          Einsiedlu 12 zlatých, aby ho rada uctila.) Rovněž v následujícím
          roce:&nbsp;
          <Cit>
            Item geben hern Jobsten von Aynsidel X gulde. r. damit jn unser hern
            verereten, als er jn das wortt redt ken vnsern hern konig von des
            abtes von Waltsassen wegen.
          </Cit>{' '}
          (Také jsme dali panu Joštu z Einsiedlu deset zlatých, aby ho naši páni
          poctili, protože mluvil za našeho pána krále ohledně záležitostí s
          opatem z Waldsassenu.) A když městská rada uctila krále několika sudy
          tehdy oblíbené chebské medoviny, připadl jeden soudek také Joštovi s
          přáním, aby{' '}
          <Cit>
            es mit seiner Gemalin in Fröhlichkeit und Gesundheit auszutrinken
          </Cit>{' '}
          (ho vypil se svou chotí v radosti a zdraví).
          <Qt
            publication={PUBLICATIONS.KURSCHNER}
            href="https://sources.cms.flu.cas.cz/src/index.php?s=v&cat=50&bookid=488&page=8"
          />
        </p>
      </Col>
    </Row>
    <Row>
      <Col>
        <p>
          Intenzivní organizační činnost vyvíjel Jošt ohledně sněmu v Chebu na
          jaře roku 1459, kde, jak známo, měly být díky zprostředkování
          politicky bystrého markraběte Albrechta z Brandenburgu urovnány spory
          mezi Čechami a Saskem. Již o Velikonocích&nbsp;<b>25. března 1459</b>{' '}
          přišel Jošt do Chebu, aby oznámil příjezd krále o postní neděli&nbsp;
          <b>8. dubna 1459</b> a informoval radní o všech podrobnostech,
          požadavcích a dalších záležitostech ohledně návštěvy. Město tak mělo
          mít dostatek času, aby se mohlo na vše dopředu připravit. Král Jiří
          přijel do Chebu <b>7. dubna 1459</b> s manželkou Johanou z Rožmitálu,
          synem Viktorinem a dcerou Zdenou. Kromě rodinných příslušníků
          doprovázel krále i početný doprovod, který netvořilo jen velmi hojně
          zastoupené služebnictvo starající se o pohodlí a bezpečnost krále, ale
          i významní zástupci české a moravské šlechty. Celkem čítal jeho
          doprovod 43 šlechticů a 16 rytířů. Jeho družina celkem čítala na 900
          jezdců a 100 vozů. Mimo jiné jej doprovázeli: Jan II. z Rožmberka,
          Zdeněk ze Šternberka, Zdeněk Zajíc z Hazmburka, Jindřich ze Stráže,
          Jindřich z Lipé, Jan Zajíc, Lev z Rožmitálu, Vilém mladší z Ryzmberka,
          Dětřich z Janovic, Jan z Vartenberka, Jindřich z Plavna, Jindřich z
          Gery, Bohuslav ze Švamberka, Bohuslav ze Žeberka, Jan z Cimburka, Jan,
          Jindřich a Albrecht z Kolovrat, Ješek z Boskovic, Jan z Valdštejna,
          Jindřich z Roštoku, dále rytíři Jan Calta, Vilém z Krásného Dvora,
          Hynek z Kroupova, Burkhard Kamaret z Žirovnic a Beneš z Veitmile.2
          Všichni přirozeně přijeli, stejně jako král, s bohatým doprovodem.
          <Qt publication={PUBLICATIONS.POSPISIL} />
        </p>
      </Col>
      <ImageWithTitle
        src="spalicek.jpg"
        width={516}
        height={568}
        title="Chebské náměstí na vyobrazení z roku 1472"
      />
    </Row>
    <Row>
      <Col>
        <p>
          Při vjezdu do města připravili měšťané králi slavnostní uvítání a
          doprovodili ho, s baldachýnem nad hlavou, až do domu přímo na náměstí,
          kde jej ubytovali. Majitelem domu na náměstí, ve kterém byl král
          ubytován, byl radní Kašpar Junker, který byl jedním z nejvýznamnějších
          osob tehdejšího patriciátu města a několikrát za sebou byl zvolen i
          jako starosta obce. Vzhledem k tomu, že byl Jiří z Poděbrad ubytován
          právě v jeho domě, dá se předpokládat, že tento dům patřil k těm vůbec
          nejlépe zařízeným ve městě.
          <Qt publication={PUBLICATIONS.POSPISIL} />
        </p>
        <p>
          <b>8. dubna 1459</b> přijeli do Chebu i zástupci říšské šlechty:
          Albrecht Braniborský přijel den po Jiřím tedy 8. dubna a kurfiřt
          Fridrich Falcký 9. dubna. Dále je doprovázeli další urození páni a
          také různí rádci. (Mezi rádci je třeba bezpodmínečně zmínit v té době
          mezinárodně uznávaného diplomata Martina Mayera.) Později se dostavili
          také čtyři vévodové ze Saska, jmenovitě sasko-míšeňský kurfiřt
          Fridrich s oběma svými syny Ernstem a Albrechtem a také se svým
          bratrem Vilémem Saským. Společně s nimi přijelo dalších 13 říšských
          hrabat i se svými ženami. Dále přijel bavorský vévoda Oto, arcibiskup
          magdeburský, rádci vévody Ludvíka Landshutského, vyslanci biskupa
          würzburgského, rádci mnichovského vévody Albrechta a rádci rakouského
          vévody Albrechta. Opět každý z nich přijel s velmi početným
          doprovodem, který čítal desítky až stovky členů.
          <Qt publication={PUBLICATIONS.POSPISIL} />
        </p>
        <p>
          Na jednáních, která byla oficiálně zahájena <b>10. dubna 1459</b>
          <Qt publication={PUBLICATIONS.POSPISIL} /> se Jošt objevuje jako
          mnohonásobně zainteresován tím, že z příkazu a s pokyny krále se často
          stýkal s markrabětem Albrechtem z Brandenburgu. Takto jednal s
          markrabětem&nbsp;
          <b>9. dubna 1459</b> ještě pozdě večer a vyslovoval se při této
          příležitosti horlivě pro vyrovnání se Saskem tím, že zastával správný
          názor, že pokud by dotyčná záležitost byla postoupena císaři nebo
          kurfiřtům, byl by <Cit>konec v nedohlednu</Cit>. A když se příštího
          dne objevil markrabě se saskými poradci u krále v jeho obydlí u
          Kašpara Junkera ohledně bližšího jednání, fungoval Jošt z Einsiedlu
          jako tlumočník. Když se po ukončení jednání odcházelo z Chebu, převzal
          dar 100 kop grošů od města pro krále:{' '}
          <Cit>
            Item wir haben awszgericht vnserm hern konygk au newen groschen 1
            <sup>e</sup>
            schok gr., domit jn der rat vererat - hub auf her Jobst von Aynsidel
          </Cit>{' '}
          (Tím jsme poukázali našemu panu králi opět 100 kop grošů, aby ho rada
          uctila - předáno pánu Joštu z Einsiedlu) .
          <Qt
            publication={PUBLICATIONS.KURSCHNER}
            href="https://sources.cms.flu.cas.cz/src/index.php?s=v&cat=50&bookid=488&page=9"
          />
        </p>
        <div className="anchor" id="1" />
        <p>
          Podobnou agendu nejspíš také zastával na sněmu pořádaném rovněž v
          Chebu na hromnice roku 1461. Joštovi byla i tentokrát přisouzena
          pravděpodobně významná role, což vyplývá z jeho dopisu ze &nbsp;
          <b>14. prosince 1460</b> starostovi a radě Chebu, ve kterém prosí,{' '}
          <Cit>
            aby mu poskytl ubytování u svého bratra (Jorg Smidel), protože
            potřebuje pohodlné místo k odpočinku tím spíše, že beztoho nebude
            moci mnoho spát, jelikož má spoustu práce a stále bude muset dlít v
            blízkosti krále.
          </Cit>
          <Qt
            publication={PUBLICATIONS.KURSCHNER}
            href="https://sources.cms.flu.cas.cz/src/index.php?s=v&cat=50&bookid=488&page=9"
          />
          Během tohoto sněmu ještě poskytl advokátní službu ve sporu Chebu s
          waldsasským opatem o Albenreuth. Za tuto a jiné služby mu bylo kromě
          deseti zlatých věnována ještě jedna tarasnice a 4 ručnice, vše
          vyrobeno v Norimberku.
          <Qt publication={PUBLICATIONS.JANSKY} />
        </p>
        <p>
          Koncem února 1461 byl Jošt vyslán jako doprovod Zbyňka Zajíce z
          Házmburka na říšský sjezd do Norimberka. V létě téhož roku vyjel jako
          člen českého poselstva do Vídně. Za zásluhy, které pro město Zhořelec
          vykonal roku 1461, získal od místních 6 kop a 21 grošů.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 87" /> Na počátku
          září 1461 uzavřeli u Laxenburgu Zbyněk Zajíc z Házmburka, Vilém z
          Rýzmberka, Burian Trčka z Lípy a Jošt z Einsiedlu příměří s Albrechtem
          Rakouským až do června 1462. Jošt se poté na přelomu září a října
          zúčastnil dalších jednání v Leobenu, odkud posléze vyrazil do
          Vídeňského Nového Města za císařovnou Eleonorou, aby zde dohodl
          setkání mezi Jiřím a Fridrichem III.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 87" />
        </p>
        <p>
          V listopadu 1462 se Jošt objevil s Jiříkovým vojskem u Vídně, kde se
          proti Fridrichovi III. vzbouřili místní měšťané a povolali si na pomoc
          Fridrichovy nepřátele, včetně Albrechta Rakouského. Fridrich,
          obklíčený ve vídeňském hradě, požádal Jiřího o prolomení obležení,
          avšak český útok na Vídeňské Nové Město nebyl úspěšný, takže nedlouho
          poté se Fridrich svým oblehatelům vzdal a uzavřel s nimi za
          nevýhodných podmínek mírovou smlouvu.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 87-88" />
        </p>
        <p>
          Protože císař Fridrich III. povýšil <b>7. prosince 1462</b> v
          Korneuburgu Jiřího syny Viktorina, Jindřicha a Hynka do stavu říšských
          knížat, byli Jošt, Zdeněk ze Šternberka a Prokop z Rabštejna vysláni k
          císaři aby přivezli knížecí pláště a klobouky, které{' '}
          <b>21. února 1463</b> slavnostně odevzdali v Králově dvoře v Praze.
          <Qt publication={PUBLICATIONS.FELCMAN} />
        </p>
        <p>
          V březnu 1463 se Jošt z pověření Jiřího z Poděbrad angažoval ve věci
          přijetí židů Smahela, Gumprechta, Josefa a Sáry a jejich dětí v Chebu
          na šest let za roční plat 150 rýnských zlatých. V této záležitosti
          jednal Jošt s chebskými měšťany Kašparem Junkerem, Pavlem Rudušem a
          Franzem Schellerem.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 88" /> Počátkem léta
          1463 pověřil Jiří Jošta jednáním s Hilariem Litoměřickým. Jeho
          výsledkem byla dne <b>11. června</b> vidimace Jiříkovy dřívější
          smlouvy s kněžnou Hedvikou Lehnickou o Lehnici.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 88" /> V srpnu 1463
          Jiří písemně královská města k trvalé věrnosti napomínal. Tvůrcem
          tohoto textu však mohl být, jak usuzuje Urbánek, právě Jošt.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 88" />
        </p>
        <p>
          V důsledku této diplomatické činnosti získal Jošt z Einsiedlu široký
          vliv a udržoval písemný styk s cizími knížaty. To platí hlavně o
          markraběti Albrechtu z Brandenburgu. Zde máme na mysli zejména důvěrné
          psaní, které poslal markrabě Joštovi v roce 1463, aby ho informoval o
          snahách papežského legáta zaměřených proti králi.
          <Cit>Dast wollest</Cit> (To můžete), pokračuje dopis,{' '}
          <Cit>
            in grosser geheim vnnsern herrn dem konig sagen, dann es warlich
            also ist
          </Cit>{' '}
          (ve velké tajnosti říci našemu pánu králi, neboť je to skutečně tak).
          Také Jošt sděloval markraběti opakovaně zprávy z českého dvora.{' '}
          (dochoval se dopis z&nbsp;<b>4. července 1464</b> a tři dopisy z roku
          1469).
          <Qt
            publication={PUBLICATIONS.KURSCHNER}
            href="https://sources.cms.flu.cas.cz/src/index.php?s=v&cat=50&bookid=488&page=10"
          />
        </p>
        <p>
          Vliv královského tajného písaře se projevoval při různých
          příležitostech. Z velké dálky vyhledávali jeho přímluvu, jako
          například počátkem roku 1463 město Zhořelec. V roce 1464 vystupoval
          Jošt spolu s kancléřem Prokopem z Rabštejna a Jindřichem, pánem z
          Gery, z příkazu krále jako prostředník ve sporu mezi Jindřichem z
          Plavna a Günterem z Bünau. Když mezitím založený panský spolek
          opakovaně nastolil otázku, komu vlastně přísluší dohled nad říšskými
          insigniemi, bylo nakonec pověřeno několik pánů a rytířů, mezi nimi
          také Jošt z Einsiedlu na Týřově, přenosem státních listin uchovávaných
          na Karlštejně do Prahy a jejich kontrolou. Jedním z příznaků stále
          více se vyostřujících sporů v církevní a politické oblasti byly
          naboženské zmatky, které vedly ke vzniku mnohých sekt. Jednu takovou
          má na mysli Jošt ve svém zajímavém dopise ze &nbsp;
          <b>17. září 1466</b>. Ten je spojen se jmény Liwina a Janka z
          Wirsbergu, františkánských apokalyptických kazatelů působících na
          Chebsku a ovlivněných kázáními Jana Kapistrána a kázáním Jana Rokycany
          v Chebu roku 1451. Z obavy před interdiktem a také kvůli tomu, že se
          proti učení Wirsbergů vymezil i král Jiří, zakázala městská rada
          Wirsbergům vstup do města. Jošt se jeví ve svém dopise jako horlivý
          katolík a z jeho zajímavých vyjádření v něm poznáváme dogmatizujícího
          laika, jakých bylo tehdy, zvláště v Čechách, mnoho. Úpadek víry si
          bere hluboce k srdci a nechává ho vyústit do stížnosti,
          <Cit>
            das die werlt so falscher list ime mer ist, vnd nicht ansicht vnd
            betracht den gemein rechten cristen glawben
          </Cit>{' '}
          (že svět je čím dál horší a nevidí obecně pravou víru) - stížnost,
          kterou s ním sdílejí přemítající duše jeho doby. Nakonec však propukly
          v nezadržitelném sledu události, kvůli kterým vyhasla klesající hvězda
          Jiřího. Klatba, která ho potkala, zachvátila také jeho věrné, a celé
          kraje úpěly pod tíží interdiktu. Také město Cheb, které svému králi
          zachovalo chvályhodnou věrnost, propadlo církevnímu trestu. Nehledě na
          sympatie, které mělo k osobě krále (již <b>4. září 1461</b> mu
          přísahalo věrnost), převážily zde rozhodně politické důvody. Od roku
          1315 bylo město Cheb se svou oblastí zástavním majetkem české koruny.
          Opíraje se o svá privilegia, která mu vymezila výhodné zvláštní
          postavení, drželo se stranou všech hnutí v Čechách a skládalo přísahu
          a vzdávalo hold pouze korunovanému králi. Vzdát hold králi, který jako
          Matyáš neměl korunu, by mohlo mít lehce za následek nebezpečný
          precedens. Proto město, bez ohledu na opakovaná napomenutí, odepřelo
          vzdorokráli hold a nechalo spíše nad sebou vyhlásit interdikt. Že ani
          Jošt nezakolísal, je po všem, co bylo již řečeno, snadno pochopitelné.
          Jako muž se svědomím a charakterem zachoval věrnost svému králi, aniž
          by také jen v nejmenším porušil ponižující poslušnost vůči trestající
          církvi. Přes jeho rty neprojde ani slovo výčitky, přesto musí vytrpět
          všechny obtíže; neboť jako katolík má za nepřátele utrakvisty a jako
          přívrženec exkomunikovaného krále vlastní souvěrce, z jejichž
          společenství ho přece církev vyloučila. Jeho statky jsou pustošeny,
          jeho poddané vesnice páleny a ničeny (svou škodu vyčísluje na 300 kop
          grošů). Král Jiří škodu uznává a majestátem z <b>21. října 1466</b> mu
          připisuje 100 kop grošů na stavbu rybníků a uděluje milost, že ani on,
          ani jeho nejstarší syn nesmějí být do své smrti z Týřova vyplaceni.
          <Qt
            publication={PUBLICATIONS.ZBYTKY}
            href="https://kramerius5.nkp.cz/view/uuid:4a255040-84f9-11e4-9d8c-005056827e51?page=uuid:39f6d6e0-b3dd-11e4-9a04-5ef3fc9bb22f"
            note="Str. 266, č. 1806"
          />
          <Qt
            publication={PUBLICATIONS.TEIGE_LISTAR}
            href="https://kramerius5.nkp.cz/view/uuid:8e3d4b30-7bb8-11e7-8b50-001018b5eb5c"
            note="Str. 19, č. 24"
          />
          Tváří v tvář této devastaci svádí Jošt těžký boj sám se sebou; neboť
          svědomí a víra, církevní přikázání a přísahaná věrnost jsou bez
          přestání v konfliktu: ostrý boj, který hýbal celou dobou, se odráží v
          prsou tohoto muže, který se s rozhodností přidržuje toho, co ve své
          prosté duši považuje za správné a dobré. Nakonec se rozhodne pro
          trpící poslušnost, protože mu jde o víru, kterou nechce vzdorovitostí{' '}
          <Cit>nicht schwächen helfen</Cit> (pomoci oslabit). Takto sdílí stejný
          osud se spřáteleným městem Cheb, které se snaží utěšovat a posilovat v
          poslušnosti. Teprve když vidí, že jeho protivníkům nejde ani tolik o
          víru jako spíše o kořist, chopí se meče a sjedná si klid.
          <Qt
            publication={PUBLICATIONS.KURSCHNER}
            href="https://sources.cms.flu.cas.cz/src/index.php?s=v&cat=50&bookid=488&page=12"
          />
        </p>
        <p>
          Po smrti krále Jiřího z Poděbrad (<b>22. března 1471</b>) se na
          počátku května 1471 Jošt úspěšně angažuje v urovnání sporu mezi Chebem
          a nejvyšším pražským purkrabím Janem Jencem z Janovic na Petršpurce.
          Pán z Janovic měl ostatně mnoho jiných starostí, než bylo válčení s
          Chebem, jelikož jej více trápil boj se šternberskou posádkou hradu
          Ostromeč. V průběhu téhož roku se Jošt snažil chebským měšťanům rovněž
          pomoci v mírových jednáních s Vilémem z Volfštejna a Benešem z
          Kolovrat, ovšem bez valných úspěchů.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 90" /> Po nástupu
          Vladislava II. Jagellonského na trůn <b>27.&nbsp;května&nbsp;1471</b>{' '}
          setrval Jošt v úřadu sekretáře.
          <Qt publication={PUBLICATIONS.JANSKY} />
        </p>
        <p>
          Roku 1472 získává od krále Vladislava pro Kožlany městská práva stejná
          jako má Rakovník, erb a povolení vystavět v Kožlanech pivovar. Od
          června 1472 také projednával komorní soud spor mezi Joštem a
          Fridrichem ze Šumburka. Jošt obvinil služebníky Fridricha ze Šumburka
          z pobrání jeho krav, posléze nahnaných{' '}
          <Cit>na jeho páně Šumburkuov zámek</Cit>. V případě, že by se Šumburk
          k soudu s Joštem nedostavil, měl za pobrané krávy Joštovi zaplatit.
          <Qt publication={PUBLICATIONS.KOCKA} /> Registra komorního soudu
          zachycují oba nálezy – z 20. června a z 3. října 1472 – a Jošta v nich
          důsledně titulují jako královského sekretáře.
          <Qt
            publication={PUBLICATIONS.AC7}
            href="https://kramerius5.nkp.cz/view/uuid:597c2280-8dd8-11e8-9588-5ef3fc9bb22f?page=uuid:668ce0c0-9bb3-11e8-9b22-5ef3fc9ae867"
            note="Str. 453 a 457–458, č. 114 a 125"
          />
        </p>
        <p>
          Chebským nadále sloužil jako jejich informátor o dění v království. Od
          konce roku 1464 do jara 1465 řešil například případ zabaveného
          dobytku, který byl špatně proclen, a tak jej chebskému měšťanu Jobstu
          Lochnerovi uzmul šlechtic Jeneč z Janovic na Petršpurku.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 88" /> K významným
          misím, jichž se Jošt ve službách Vladislava účastnil, patřilo
          například jednání s Fridrichem III. v letech 1473–1474, jehož se
          zúčastnil společně s Burianem II. z Gutštejna a Benešem Libštejnským z
          Kolovrat. Jednání, která se odehrála v Norimberku a Augsburku,
          předcházelo ještě několik dalších jednání s Albrechtem Braniborským,
          jejichž hlavním výsledkem bylo uznání Vladislava jako právoplatného
          českého krále. Dále došlo k dohodě na vojenských operacích v Rakousích
          za účelem bojů s Korvínem a vzpurnou rakouskou šlechtou. V červenci
          1474 je Jošt doložen jako přísedící komorního soudu.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 90" />
          <Qt publication={PUBLICATIONS.JANSKY} />
        </p>
        <p>
          Roku 1473 postoupil mu král Vladislav právem odúmrtním dvůr v Hlincích
          a téhož roku mu potvrdil všechny výsady udělené mu králem Jiřím a mimo
          to mu dovolil ještě navíc 4 jeleny nebo laně v lesích zabíti a na
          opravu hradu připsal ještě zvlášť 50 kop grošů. Listina o Hlincích je
          datována v Praze <b>18. června 1473</b>: král dal Joštovi, svému
          sekretáři, právo odúmrti po Kateřině z Radkova na kmetcí dvůr, na němž
          seděl Matěj řečený Žižák. Držitelé dvora – Jan z Miletínka a z Újezda,
          Jan Vrš ze Všetat a Matěj z Hlinců – byli vyzváni, aby se do dvou
          neděl ohradili, a komorník Valentin uvedl Jošta v držení dvora
          odhadnutého na 20 kop grošů <b>4. července 1474</b>.
          <Qt
            publication={PUBLICATIONS.AC37}
            href="https://kramerius5.nkp.cz/view/uuid:ecb030a0-9567-11e8-87bd-005056827e52?page=uuid:cfac4800-b5e6-11e8-98a3-5ef3fc9bb22f"
            note="Str. 632–633, č. 60"
          />{' '}
          Dalších 100 kop na prostavění Týřova připsal král Vladislav Joštovi v
          Kladsku <b>21. srpna 1473</b> a všechny majestáty na Týřov mu potvrdil{' '}
          <b>7. března 1474</b>.
          <Qt
            publication={PUBLICATIONS.ZBYTKY}
            href="https://kramerius5.nkp.cz/view/uuid:4a255040-84f9-11e4-9d8c-005056827e51?page=uuid:3ca6dbb0-b3dd-11e4-9a04-5ef3fc9bb22f"
            note="Str. 291, č. 25–26"
          />{' '}
          Následující rok však Jošt umírá. Ještě <b>11. června</b> a{' '}
          <b>15. července 1474</b> sedí <Cit>Jodocus de Eynzidl</Cit> mezi pány
          rady u komorního soudu vedle nejvyššího komorníka Viléma z Rýzmberka a
          nejvyššího purkrabího Jana z Janovic,
          <Qt
            publication={PUBLICATIONS.AC4}
            href="https://kramerius5.nkp.cz/view/uuid:d1ba97d0-8dd4-11e8-9588-5ef3fc9bb22f?page=uuid:d8048ad0-9cff-11e8-99aa-005056827e51"
            note="Str. 288–289, č. 44–45"
          />
          <Qt
            publication={PUBLICATIONS.AC7}
            href="https://kramerius5.nkp.cz/view/uuid:597c2280-8dd8-11e8-9588-5ef3fc9bb22f?page=uuid:6b4ade00-9bb3-11e8-9b22-5ef3fc9ae867"
            note="Str. 484, č. 197"
          />{' '}
          ale rok 1476 ho již nezastihnul mezi živými, jak stojí v dopise ze
          &nbsp;<b>17. dubna 1476</b>:
          <Cit>Wie etwen herre Jobst vom Eynsidel, demegot gnade</Cit> (Jako
          pánu Joštu z Einsiedlu buď mu bůh milostiv).
          <Qt
            publication={PUBLICATIONS.KURSCHNER}
            href="https://sources.cms.flu.cas.cz/src/index.php?s=v&cat=50&bookid=488&page=12"
          />
          <Qt publication={PUBLICATIONS.KOCKA} /> Jošt po sobě zanechal kšaft,
          který byl vložen do zemských desk. Jeho znění se nám bohužel
          nedochovalo, víme však, že byl zneplatněn, neboť byl učiněn{' '}
          <Cit>po smrti pečetín</Cit>.
          <Qt publication={PUBLICATIONS.BOUKAL} note="str. 90" /> Knížky nálezů
          zemského soudu z toho učinily obecné pravidlo:{' '}
          <Cit>
            Kšaft podle práva na list mocný královský učiněný, ve dsky vložený,
            král zase s pány vyzdvihli a odvolali, protože jest byl po smrti
            pečetín. O tom nález Septimo Plana D. XXX, kdež Jošt z Eynsydle
            kšaft dělá.
          </Cit>
          <Qt
            publication={PUBLICATIONS.AC19}
            href="https://kramerius5.nkp.cz/view/uuid:4d1a50b0-8dd9-11e8-9588-5ef3fc9bb22f?page=uuid:e8041af0-9b8c-11e8-8b19-005056825209"
            note="Str. 510, nález 46"
          />
        </p>
      </Col>
    </Row>
  </>
)
