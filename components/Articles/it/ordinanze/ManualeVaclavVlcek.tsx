import { Col, Row } from 'reactstrap'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { UkazkaSceny } from '../../../Animace/UkazkaSceny'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

// odkaz „animazione“ na 3D scénu Vlčkova řádu v italštině na konci odstavce, který ukazuje (jako „ukázka“ v českém
// článku); návštěvníci vidí jen schválené scény
const Demo = ({ scena }: { scena: number | string }) => (
  <UkazkaSceny scena={scena} jazyk="it" />
)

export const ManualeVaclavVlcek = () => (
  <>
    <Row>
      <Col>
        <div
          className="anchor"
          id="manuale-di-vaclav-vlcek-di-cenov-per-il-re-vladislao-come-disporre-formazioni-di-cavalleria-fanteria-e-carri"
        />
        <h4>
          Manuale di Václav Vlček di Čenov per il re Vladislao, su come disporre
          le formazioni di cavalleria, fanteria e carri
          <OdkazNaClanek id="manuale-di-vaclav-vlcek-di-cenov-per-il-re-vladislao-come-disporre-formazioni-di-cavalleria-fanteria-e-carri" />
        </h4>
        <p>
          Trascrizione in ceco moderno a cura di: Martin &ldquo;Clary
          Aldringen&rdquo; Zadražil
          <br />
          <b>
            Traduzione dal ceco moderno all&apos;inglese a cura di: Kryštof
            Šámal
          </b>
        </p>
        <p>
          Václav Vlček di Čenov (1425? - 1501?) fu un mercenario boemo -
          condottiero. Prese parte a numerosi conflitti, come gli scontri tra
          l&apos;imperatore Federico III d&apos;Asburgo e il fratello minore, il
          duca Albrecht, e successivamente durante le lotte tra Jiří di
          Poděbrady e Mattia Corvino, e nel 1470 fu nominato hauptmann delle
          forze delle città di Žatec e Rakovník nella Boemia nord-occidentale.
          Verso la fine degli anni Settanta possedeva il castello sudboemo di
          Helfenburg e da lì proseguiva le sue incursioni contro i sostenitori
          di Corvino. Nel 1490 redasse un&apos;ampia opera sulla tattica
          militare, indirizzata all&apos;allora re di Boemia, Vladislao II
          Jagellone. &ldquo;L&apos;istruzione per il re Vladislao, su come
          disporre le formazioni di cavalleria, fanteria e carri&rdquo; presenta
          varie tattiche, spesso volte ad affrontare diversi tipi di nemici: i
          Tedeschi, gli Svizzeri, gli Ungheresi o i Turchi.
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h3>Takto máš šikovati jízdné, pěší i vozy.</h3>
        <p>
          Sto koní takto máš šikovati: 20 koní v honcích a 30 v posilcích a 50 v
          haufci za nimi. Každý haufec má jmíti jedoho staršieho, aby je vedl; a
          v těch padesáti koní v haufě s každé strany dva střelce v stracencích,
          dva kopinníky na špici, tři za nimi, po čtyřech ať jedú za nimi.{' '}
          <Demo scena={100} />
        </p>
        <p>
          Dvě stě koní takto máš šikovati: aby v posilcích bylo tomuto prvnímu
          haufci sto koní, dvoje stracence, v jedněch 25 koní, v druhých 35, a v
          baufě 140 koní. První stracence dva na špici, tři za nimi a po čtyřech
          ať jedú; a v druhých stracencích ať jedú tři na špici, čtyři za nimi a
          po pěti ať jedú v šiku. <Demo scena={200} />
        </p>
        <p>
          Tři sta koní takto máš šikovati: 32 koní v stracencích, a druhé
          stracence 42, v haufě 226 koní. V jedněch stracencích tři na špici,
          člyři za nimi, a po pěti ať jedú v šiku. Každý haufec ať jeden vede, a
          v haufě pět na špici, šest za nimi, po sedmi (ať jedú v šiku.){' '}
          <Demo scena={300} />
        </p>
        <p>
          Čtyři sta koní takto máš šikovati: 50 koní v jedněch stracencích, 3 na
          špici, 4 za nimi, po čtyřech ať jedú v šiku. V druhém haufci sto koní,
          pět na špici, šest za nimi, po šesti ať jedú v šiku za nimi; a v haufě
          ať je 250 koní, 5 na špici, 6 za nimi, po 7 ať jedú za nimi a po 8 ať
          jedú v šiku za nimi; a každý haufec ať jeden vede.{' '}
          <Demo scena={400} />
        </p>
        <p>
          Pět set koní takto máš šikovati : 80 koní v jedněch stracencích, a v
          druhých tolikéž koní, na špici 4, a po 5 za nimi, a po 6 ať jedú v
          šiku; v haufě 350 koní, 5 na špici, 6 za nimi, po 8 ať jedú v šiku.{' '}
          <Demo scena={500} />
        </p>
        <p>
          Šest set koní taklo máš šikovati: 100 V jedněch stracencích a v
          druhých také 100; po 5 na špici, po 6 za nimi, po 7 ať jedú v šiku;
          400 v haufě, 7 na špici, 9 za nimi a po 11 ať jedú v šiku za nimi.{' '}
          <Demo scena={600} />
        </p>
        <p>
          Sedm set koní takto máš šikovati: po 125 koní ve dvoje stracence, po 5
          na špici, po 6 za nimi, po 7 ať jedú v šiku, 450 koní v haufē, 7 na
          špici, 9 za nimi, po 11 ať jedú v šiku za nimi. <Demo scena={700} />
        </p>
        <p>
          Osm set koní takto máš šikovati: dvoje stracence po 150 koní, 5 na
          špici, 6 za nimi, po 7 ať v šicích jedú za nimi; 500 v haufě, 9 na
          špici, 10 za nimi, po 11 ať v šicích jedú za nimi.{' '}
          <Demo scena={800} />
        </p>
        <p>
          Devět set koní takto máš šikovati: dvoje stracence po 150 koní, po 5
          na špicích, 6 za nimi, po 7 v šicích ať jedú za nimi. V haufě 600, 9
          na špici, 11 za nimi a 14 v šicích ať jedú za nimi. Haufy ať dva vedú,
          každé stracence ať jeden vede. <Demo scena={900} />
        </p>
        <p>
          Tisíc koní takto máš šikovati: 150 v jedněch stracencích a 200 v
          druhých stracencích a v haufě 650. Jedny stracence 5 na špici, 6 za
          nimi, po 7 ať v šicích jedú za nimi. V druhých stracencích, ve dvú set
          koní, 7 na špici a po 9 ať jedú za nimi. 650 v haufě, 10 na špici, 11
          za nimi, po 14 ať jedú v šicích za nimi. Hauf ať vedú dva, každé
          stracence ať jeden vede. <Demo scena={1000} />
        </p>
        <p>
          Tisíc pět set koní takto máš šikovati: dvoje stracence, každých 250
          koní, 7 na špici, po 9 za nimi v šicích. V haufě tisíc koní, 11 na
          špici, 13 za nimi, po 15 ať jedú v šicích za nimi. hauf ať vedú dva, a
          každé stracence ať jeden vede. <Demo scena={1500} />
        </p>
        <p>
          Dva tisíce koní takto máš šikovati : dvoje stracence po 400 koní s
          každé strany, 7 na špicích, po 8 za nimi, po 9 ať jedú za nimi. V
          haufe 12 set koní, na špici 14, za nimi po 16 ať jedú v šiku za nimi.
          Hauf ať dva vedú a každé stracence ať vede jeden.{' '}
          <Demo scena={2000} />
        </p>
        <p>
          Tři tisíce koní takto máš šikovati: dvoje stracence po 500 na každú
          stranu, po 9 na špici, po 10 za nimi, po 12 ať jedú v šicích. V haufě
          2000 koní, 18 na špici, 20 za nimi, po 22 ať jedú v šicích.{' '}
          <Demo scena={3000} />
        </p>
        <p>
          Čtyry tisíce koní takto máš šikovati: po 700 ve dvojích stracencích s
          každé strany haufu, po 9 na špicích, po 10 za nimi, po 12 v šicích ať
          jedú za nimi; v haufě 2600, 20 na špicích, 23 za nimi, po 25 ať jedú v
          šicích za nimi. <Demo scena={4000} />
        </p>
        <p>
          Pět tisíc koní takto máš šikovati: po tisíci ve dvoje stracence podlé
          haufuov - s každé strany; po 9 na špicích, po 11 za nimi a po 15 ať
          jedú v šicích za nimi. V haufě 3000 koní, po 25 na špici, 27 za nimi,
          28 ať jedú v šicích za nimi. <Demo scena={5000} />
        </p>
        <p>
          Šest tisíc koní takto máš šikovati: po 12 stech v stracencích s každé
          strany, 12 na špici, 14 za nimi, po 16 at jedú v šicích. V haufě 3600
          koní, 28 na špici, 31 za nimi, 33 ať jedú v šicích; tři ať vedú hauf,
          a ty každé stracence ať dva vedú. <Demo scena={6000} />
        </p>
        <p>
          Sedm tisíc koní takto máš šikovati: po 1500 v stracencích s každé
          strany haufu, po 11 na špicích, po 15 za nimi, po 18 v šicích at jedú,
          3000 v haufě, 35 na špici, 37 za nimi, 39 ať jedú v šicích; tři ať
          vedú hauf, a ty dvoje stracence každý ať dva vedeta.{' '}
          <Demo scena={7000} />
        </p>
        <p>
          Osm tisíc koní takto máš šikovati: po 1500 ve dvoje stracence s každé
          strany, 35 na špici, 37 za nimi, po 40 v šicích. Pět tisíc v haufě, 38
          na špici, 41 za nimi, po 44 at jedú v šicích. Ten ať tři vedú, a každý
          hauf v stracencích ať dva vedeta. <Demo scena={8000} />
        </p>
        <p>V těch všech haufích učiní summa 40.000 koní.</p>
        <p>
          Ty dva haufy poslední nebo i tři aby opeřil pěšími oděnými a pavézníky
          i těmi sudličníky a cepníky, a mezi ně s ručnicemi. A ti haufové tři
          ať stojí pohotově u vozích na placu, a z vozuo jich nevypúštěli, leč
          by toho potřeba kázala. Jeden z těch aby byl napřed vozuov vuokřídlí,
          a jeden z zadu vuokřídlí, a ten a najvětší u vozich v prostředku na
          placu. A ostatek pěších v krajních vozích s obú stran vojska, a na
          každém krajním voze ať jsú dvě hákovnice; a napřed před okřídlím ať
          jest najméň 10 haufnic, a 10 harcovnic, a nazad vojska rovně též ; a
          na bociech vojska vně po několiko haufnicích, aby je zvláště vozili,
          kdeby potřebí bylo, a zvláště proti Turkóm. A tak má napraveno vojsko
          býti. <Demo scena="vozy" />
        </p>
        <p>
          Králi milý! Tato šikování jsú proti Turkóm; proto veliké stracence
          mají býti, aby trojnásob haufové mohli jíti. Pak ti velicí haufové v
          stracencích mohú sobě jiné stracence opět zdělati; a tak by mohli
          haufové zpraveni býti pateronásob, proti těm silným Turkóm. A což
          byste Rácuov měli a Vlachuov, té zběři, ježto by se k šikování
          nehodili, ty pusťte všecky na harc, a jednomu je poručte rozumnému,
          aby jimi potiskal nepřátel a zase aby jimi postupovati uměl; a to aby
          jim návěští dal po trubačích, kdyby měli honili, a po bubních také
          abyste jim dali znáti, aby dále nehonili. A to jim rozkázati, aby toho
          pilně poslúchali, kdyby zatrúbili, aby chutně tiskli, a kdyžby
          bubnovali, aby chutně stáli a dále nehonili. A s vozy vždy za nimi
          potiskati i s jinými haufy, a bohdá je polomíte, byť jich bylo
          najviec. <Demo scena="harc" /> Pakli byste se jměli biti bez vozuov,
          tak na ně trhněte s milým Buohem, šikujíce tak jakož tuto psáno stojí.
          A k bitvě mievajle heslo: &bdquo;Pán Buoh s námi a svatý
          Michal!&ldquo; uzřite buohdá, žeť před vámi nic neostojí.
        </p>
        <p>
          Do valního haufu dajte korúhev Uherskú, kdež osm tisíc koní; před
          valným haufem do toho haufu, kdež sedm tisíc koní, dajte Českú
          korúhev; do toho haufa, kdež šest tisíc, dajte Moravskú korúhev; do
          toho, kde pět tisíc, Slezskú korúhev; do toho haufu, kde čtyři tisíce,
          dajte hončí korúhev; do toho, kde tři tisíce, dajte Bozenského krále
          korúhev; do toho haufu, kde dva tisíce, dajte některého knížetstvie
          korúhev; do toho haufu, kdež 15 set koní, dajte některého pána
          korúhev, který má počátek bitvy mieti činiti; do toho haufu, který má
          tisíc koní v honcích, dajte některého hajtmana korúhev, at jest hned
          za harcovníky; poručeni komu budú, dajte jemu nějakú korúhev, ať se
          harcovníci znají. <Demo scena="vse" />
        </p>
        <p>
          U valním haufě, v kterém král JMť bude, ráčí-li býti v tom šiku před
          korúhvemi, dajte jeden šik s nahými mečmi a palcáty, a za nimi v ten
          šik, kdež korúhev bude. Pakli ráčí svuoj haufec jmíti, padesát koní
          neb sto, aby ho hlédali při haufu, to také muož býti. A tak v jiných
          dvúch húfích před královským haufem mají býti dva šiky s nahými mečmi
          a palcáty při korúhvi, a pěší s obúch stran, jakož psáno stojí. A
          střelci, kteříž před pacholaty pojedau, kdyžby k potkání bylo, mají
          býti v stracencích z bokuov s obúch stran vedle špice; a mají
          vystřeliti na nepřátely, než se hauf potká, a najlépe v koně, aby jim
          koni jsúc raněni šik jich zrušili; a ti střelci mají (býti) vedle
          špice; a tak u všech haufuov aby jim rozkázáno bylo. A jest-li žeby
          naši přední haufové potiskáni aneb rozraženi byli, jehož Buože nedaj!
          má jim povědieno býti, aby dále neběželi než k valniemu haufu, a tu
          konečně aby se postavili, a vedlé valního haufu aby tak učinili, jako
          na dobré lidi sluší; a to má povědieno býti každému haufu. A u každého
          valního haufu má býti nazad v stracencích dva šiky kopinníkuov a tři
          šiky střeleuov dobrých. Tak budú buohdá haufové opatřeni dobře.{' '}
          <Demo scena="kral" />
        </p>
        <p>
          Králi milý! Teď VMti posielám spis k šikování. Daj Buoh, aby VMti i
          vší České koruně ke cti bylo. Jest-li že mnoho lidí budete míti, tak
          máte zpraviti; pakli bude tisíc, dva, tři, nebo koní sto, dvě stě, tu
          všecko najdete, od sta až do tisíce, od tisíce až do 40 tisíc.
        </p>
        <p>
          Králi mily! Jest-li že kde budete proti sobě lidí míti a vojska proti
          sobě lehnú, takto je buohdá sklamáte: hleďte vždy zištného místa,
          položiti se při vrchu nebo při stráni nevysoké, aby se mohl při tom
          vrchu položiti, aby krajné vozy nahoře na vrchu byly a vojsko při
          strani doluov. Jest-li žeby proti vám táhli, poživete jich dobře z
          děl; vy budete moci k nim bíti, ale oni k vám nic; a v rovné dolině
          rovně též. Pakli by byli vám silní, a chtěli okolo k vám, tehdy muožte
          hned odtáhnúti okolo toho vrchu a též se opet položiti jako prvé okolo
          vrchu a krajné vozy na vrch; a vy k nim budete opět moci bíti, ale oni
          k vám nic. Tak vždy, kolikkrát by vám potřebí bylo.{' '}
          <Demo scena="vrch" />
        </p>
        <p>
          Králi milý! To druhý kus: jest-li že byšte viděli, žel jsau silně na
          picování z vojska vytáhli, trhněte svým vojskem mezi ně v prostřed;
          jedni druhých nebudú moci retovati, některé vždy ztepete, nebo ty z
          vojska, ježto budú chtíti picovníky retovati, aneb ježto by picovníci
          chtěli zase do vojska přibyti. <Demo scena="picovnici" />
        </p>
        <p>
          Králi milý! Opět zištný kus tuto třetí: kdež proti vám vytáhnú na pole
          v několika haufích, chtie vás shledávati aneb harcovati, nebo proti
          vám na stráži stáli, šikujte se za vrchem anebo u vojště, což
          najtajněji budete moci, s svými haufy. Bude-li jich tisíc, pošlete k
          nim koní sto nebo dvě; oniť nepoběhnú před vašimi, neb se jich nebudú
          báti. A když již blízko budú, ať vaši stojí a zastaví se s tím haufkem
          jako by chtěli s nimi rokovati. Poženú-liť vaše, přivedúť je vaši na
          vás; pakliť vaši blízko stanú a nepoženú jich, hned rychle pusťte hauf
          po haufu svým na pomoc. Tak když nepřátelé uzří, a vy rychle táhnete s
          svými haufy tomu svému haufci na pomoc, nepřátelé budú chtíti utíkati
          před vámi, i obrátí se chtíc domuov táhnúti. A ten haufek váš vskočí
          jim hned ve hřbet, budú je biti, zbádati, a vy zatím a svými
          přibudete, a tak je buohdá zčesáte a porazíte. <Demo scena="lest" />
        </p>
        <p>
          A také každému haufu menšímu račte dáti jednoho, ať vede hauf, a
          každému valnímu dajte dva, a to ať jsau srdce dobrého, aby vedli a
          před haufem se potkali mužsky. A nehodili-li by se rotmistři k tomu,
          ale jiné dajte, vyberúce z haufuov jiných. Také což se tkne vozuov
          zpravovati, má míti počet vozuov, a kdož klade, ten je má zpraviti;
          ale hajtman má rozkazovati, kde je má položiti proti nepřátelóm v
          zištních místech, aby vždy nějaký fortel měli. Když vojsko proti
          vojsku leží, aby hleděl vrchu a strání, aby mohli k svým nepřátelóm z
          děl bíti a oni k tobě nic. A jsú-li po rovni doliny jaké, také dobře,
          aby všeho vojska nemohli viděti, ani k němu mohli biti. Ten hleď toho
          vždy, aby měl jeden krajní řad nad tú dolinú, buď rovně neb při vrchu;
          i nebudúť se moci přiložiti k tobě bez škody; neb vy k nim budete moci
          bíti a oni k vám nic. Pakli by silni byli vám a chtěli se položiti
          proti vám z duolu, poživete jich z děl a muožete se hned za vrch
          položiti, že opět nebudú moci k vám bíti a vy k nim budete moci. Než
          vždy hleďte toho, aby na vrchu byl jeden řad vozuov, a to kolikkrát by
          toho potřebí bylo, a jiní za vrchem. A pěší ať jsú v krajných vozích
          všudy vuokol, a jiní pěší u bran, a jiní haufové na placu jízdní i
          pěší při králi, a odtud posilovati, kdeby bylo potřebí. A prostě když
          bude deset kop vozuov a u každého vozu šestnácte lidí, to také bude
          9600 lidu; a když bude dvakrát více vozuov, tedy bude 19.200 lidu.
        </p>
        <p>
          Každému řadu dajte rozumného, ať vedú trefně, aby nevedli úzce ani
          široce; a dva opět každému řadu, aby dorazili a rozkazovali trefně
          vozy v hromadu strhovati; a zavierku ať dva vedú, každý jeden řad. A
          napřed výkřídlí aby jeden vedl s pravé strany, a druhý s levé, aby se
          ohlédaťi jeden na druhého, aby nesužovali ani šířili, než cožby bylo v
          tref, aby zároveň vojsko táhlo. A korouhvice at jsú při každém předním
          voze, aby rovně zajedno šli vozové. A kdyžby rovno nebylo, a musely by
          vozy jíti přes rokle, přes potoky, přes lesy, z každého řadu ať dadí
          lidi s motykami a rýče s sekyrami, aby hned udělali cesty, aby se vozy
          nemeškaly, bud po pěti nebo deseti; kdežby bylo horší táhnúti, tu
          více. A jeden ať těm každý den hotovu býti káže, a pomněti nebo
          napsati, kdo ten den dadí, aby vždy druhý den jiným rozkázal; a tak
          aby se jednomu pravda dála jako druhému. A na taženi vojska aby
          rozdelili všecky jízdné i pěší na tré, kteří nejsú v krajných vozích,
          jedni jeden den ať jsau napřed, a druzí druhý den a třetí třetí den. A
          tak ať je vždycky; lečby nepřátelé tu hned byli, tehdy ať táhnú, jak
          se k bitvě šikují, jakož napřed psáno stojí. A kdyžby bylo ku potřebě,
          měj děla vně vedle krajních vozuov s obú stran vojska po několiko
          haufnicech, a k nim koně zvláštní, aby mohli těmi děly sem i tam
          potrhovati, kdežby toho potřebí bylo, i pozuostaviti. A na krajních
          vozích ať jsú na každém dvě hakovnice, aby nemohli blízko
          přiharcovati.
        </p>
        <p>
          Haufy jizdné ať táhnú na placu, jakož se šikovalo ; a zbytní někteří
          haufové vnitř vedlé krajných vozuov, aby je mohl bokem ven vypúštěti
          ku potřebě a zase do řaduov.
        </p>
        <p>
          Kdyžby bez vozuov k bitvě táhl, máš-li pěších dosti, opeř ten hauf
          jimi, kteří před valním haufem, a valní hauf též, a jiných nie, než ať
          táhnú vedlé zřízení před se. <Demo scena="bezvozu" />
        </p>
        <p>
          Když vojsko veliké táhne, pust dvě stě koní napřed; a ti ať koněberky
          z sebe vyšlí a stráže drží a hlédají. Item pusť za nimi puoltřetiho
          sta koní v honcích. It. pusť za nimi pět set v posilcích. It. za těmi
          tisíc. It. za těmi dva tisíce; a tak dále jiné haufy zprav jeden po
          druhém, jakož prvé psáno stojí.
        </p>
        <p>
          Bude-li vojsko větší, více daj ve všecky ty haufy; a bude-li menší,
          tehdy méně. <Demo scena="tazeni" /> A zavrú-liť se Švajcari nebo Němci
          kteří kolivěk pěšky v své šiky, nechť tak stojí, takéť žádného
          neztepú, stojíc v jednom mistě. A vy třete jedno vždy před se na
          jízdné, když jste již nad nimi silní, a uzříte, že je od pěších
          odtržete a bohdá ztepete i polámete; a potom s pěšími naložíte, jakž
          sami chcete, svezúce děla na ně. <Demo scena="tazeni" /> A jest-li žeť
          vás dočekají v zákopách, nestřelte na ně; uhlédajíc sobě zištné místo,
          položte se podle nich nevelmi blízko, ať vám z děl neuškodí. A když na
          picování potáhnú, aneb když se z toho místa hýbati budú, buďte jich
          pilni, a budete na nich na hýbání; a shledáte buohdá že bude dobře, a
          vyhráte a je polomite. Amen, tak buohdá se stane.
        </p>
        <p>
          A když již k bitvě puojdete, poklekněte a proste milého pána Boha, at
          vám ráčí pomoci svítěziti. A tak se buohdá stane.
          <Qt
            publication={PUBLICATIONS.ERBEN}
            href="https://kramerius5.nkp.cz/view/uuid:3d010e30-967d-11dc-a3f5-000d606f5dc6?page=uuid:ff375890-2e1c-11e9-9da6-5ef3fc9bb22f"
          />
        </p>
      </Col>
      <Col md={6}>
        <h3>
          Ecco come si devono disporre le formazioni di cavalleria, fanteria e
          carri.
        </h3>
        <p>
          Cento cavalieri devono essere disposti in questo modo: 20 cavalieri
          nell&apos;avanguardia, 30 nei rinforzi e 50 nel corpo principale
          dietro di essi. Ciascun corpo deve avere un anziano che lo conduca, e
          in quella formazione di 50 cavalieri vi devono essere due tiratori (a
          cavallo) su ciascun lato, due lancieri (a cavallo) in punta, tre
          dietro di essi e poi procedano in file di quattro.{' '}
          <Demo scena={100} />
        </p>
        <p>
          Duecento cavalieri devono essere disposti in questo modo: 100
          cavalieri devono essere assegnati come rinforzi al primo contingente,
          due ali laterali, 25 cavalieri su un lato, 35 sull&apos;altro, e 140
          cavalieri nel corpo principale. Nella prima ala laterale, due in
          punta, tre dietro di essi, poi procedano in file di quattro. E nella
          seconda ala laterale, tre in punta, quattro dietro di essi, poi
          procedano in file di cinque. <Demo scena={200} />
        </p>
        <p>
          Trecento cavalieri devono essere disposti in questo modo: su un lato
          un distaccamento di 32 cavalieri, sull&apos;altro un distaccamento di
          42 cavalieri, e nel corpo principale 226 cavalieri. Su un lato tre in
          punta, quattro dietro di essi, e poi cinque in fila. Ciascun corpo sia
          condotto da uno, e nel corpo principale cinque in testa, sei dietro di
          essi, e poi procedano in file di sette. <Demo scena={300} />
        </p>
        <p>
          Quattrocento cavalieri devono essere disposti in questo modo: un
          gruppo di 50 cavalieri su un lato - 3 in punta, 4 dietro di essi, e
          poi in file di quattro. Nel gruppo dell&apos;altro lato, cento
          cavalieri - cinque in punta, sei dietro di essi, e sei in fila. Nel
          corpo principale vi siano 250 cavalieri - 5 in punta, 6 dietro di
          essi, 7 dietro a questi, e poi procedano in file di otto. E ciascun
          corpo sia condotto da uno. <Demo scena={400} />
        </p>
        <p>
          Cinquecento cavalieri devono essere disposti in questo modo: su
          entrambi i lati un distaccamento di 80 cavalieri - 4 in punta, 5
          dietro di essi, e poi in file di sei. Vi sono 350 cavalieri nel corpo
          principale, 5 in punta, 6 dietro di essi, e poi procedano in file di
          otto. <Demo scena={500} />
        </p>
        <p>
          Seicento cavalieri devono essere disposti in questo modo: 100
          cavalieri nei settori su ciascun lato - 5 in punta, 6 dietro di essi,
          e poi 7 in fila. 400 cavalieri nel corpo principale, 7 in punta, 9
          dietro di essi, e poi in file di 11. <Demo scena={600} />
        </p>
        <p>
          Settecento cavalieri devono essere disposti in questo modo: 125
          cavalieri in ciascuno dei due settori estremi, 5 in punta, 6 dietro di
          essi, e poi 7 in fila. 450 cavalieri nel corpo principale, 7 in punta,
          9 dietro di essi, e poi procedano in formazione di 11 in fila.{' '}
          <Demo scena={700} />
        </p>
        <p>
          Ottocento cavalieri devono essere disposti in questo modo: due squadre
          laterali di 150 cavalieri, cinque in punta, sei dietro di essi, e
          sette in fila. 500 cavalieri nel corpo principale, 9 in punta, 10
          dietro di essi, e poi procedano in formazione di 11 in fila.{' '}
          <Demo scena={800} />
        </p>
        <p>
          Novecento cavalieri devono essere disposti in questo modo: due squadre
          sui lati di 150 cavalieri, 5 in prima fila, 6 dietro di essi, e poi 7
          nelle file. Nel corpo principale 600, 9 in punta, 11 dietro di essi e
          poi procedano in file di 14. Due conducano i corpi, e uno conduca
          ciascuna squadra laterale. <Demo scena={900} />
        </p>
        <p>
          Mille cavalieri devono essere disposti in questo modo: 150 in un
          settore estremo e 200 nell&apos;altro settore estremo e 650 nel corpo
          principale. In uno dei settori laterali 5 in punta, 6 dietro di essi e
          poi procedano in file di 7. Nel secondo settore laterale - 7 in punta
          e poi procedano in file di 9. 650 nel corpo principale, 10 in punta,
          11 dietro di essi, e poi procedano in file di 14. Due conducano il
          corpo principale, e uno conduca ciascuna delle squadre laterali.{' '}
          <Demo scena={1000} />
        </p>
        <p>
          Millecinquecento cavalieri devono essere disposti in questo modo: due
          squadre, ciascuna di 250 cavalieri, 7 in punta, poi 9 dietro di essi
          nelle file. Nel corpo principale mille cavalieri, 11 in punta, 13
          dietro di essi, poi procedano in file di 15. Due conducano il corpo
          principale, e uno conduca ciascuna squadra. <Demo scena={1500} />
        </p>
        <p>
          Duemila cavalieri devono essere disposti in questo modo: due squadre
          di 400 cavalieri su ciascun lato, 7 in punta, 8 dietro di essi, e poi
          procedano in file di 9. Nel corpo principale 1200 cavalieri, 14 in
          punta e 16 in fila dietro di essi. Due conducano il corpo principale,
          e uno conduca ciascuna delle squadre laterali. <Demo scena={2000} />
        </p>
        <p>
          Tremila cavalieri devono essere disposti in questo modo: due squadre
          sui lati di 500 cavalieri, 9 in prima fila, 10 dietro di essi, e poi
          12 nelle file. Nel corpo principale 2000 cavalieri, 18 in punta, 20
          dietro di essi, e poi in formazione in file di 22.{' '}
          <Demo scena={3000} />
        </p>
        <p>
          Quattromila cavalieri devono essere disposti in questo modo: 700 nelle
          due squadre su ciascun lato del corpo principale, 9 in punta, 10
          dietro di essi, e poi procedano in file di 12. Nel corpo principale
          2600 cavalieri, 20 in punta, 23 dietro di essi, e poi in formazione in
          file di 25. <Demo scena={4000} />
        </p>
        <p>
          Cinquemila cavalieri devono essere disposti in questo modo: mille in
          ciascuna delle due squadre - su ciascun lato. 9 in punta, 11 dietro di
          essi, e poi in file di 15. Nel corpo principale 3000 cavalieri, 25 in
          punta, 27 dietro di essi, e poi in formazione in file di 28.{' '}
          <Demo scena={5000} />
        </p>
        <p>
          Seimila cavalieri devono essere disposti in questo modo: 1200 nelle
          squadre su ciascun lato, 12 in punta, 14 dietro di essi, e poi 16
          nelle file. Nel corpo principale 3600 cavalieri, 28 in punta, 31
          dietro di essi, e poi in file di 33. Tre conducano il corpo
          principale, e due conducano ciascuna delle squadre laterali.{' '}
          <Demo scena={6000} />
        </p>
        <p>
          Settemila cavalieri devono essere disposti in questo modo: 1500 in
          ciascuna delle squadre sui lati, 11 in punta, 15 dietro di essi, e poi
          procedano in file di 18. 3000 nel corpo principale (nota del
          trascrittore - probabilmente un errore nella trascrizione - il numero
          corretto dovrebbe verosimilmente essere 4000), 35 in prima fila, 37
          dietro di essi, e poi procedano nelle file di 39. Tre conducano il
          corpo principale, e due conducano ciascuna delle squadre laterali.{' '}
          <Demo scena={7000} />
        </p>
        <p>
          Ottomila cavalieri devono essere disposti in questo modo: 1500 in
          ciascuna delle squadre sui lati, 35 in prima fila, 37 dietro di essi,
          e poi in file di 40. Cinquemila nel corpo principale, 38 in prima
          fila, 41 dietro di essi, e poi procedano nelle file di 44. Tre
          conducano il corpo principale, e due conducano ciascuna delle squadre
          laterali. <Demo scena={8000} />
        </p>
        <p>In tutti questi corpi, la somma dei cavalieri è 40.000.</p>
        <p>
          Gli ultimi due o anche tre corpi — fiancheggiateli con fanteria
          completamente armata, pavesari e uomini con alabarde e correggiati, e
          tra di essi collocate gli archibugieri. E questi tre corpi dovranno
          stare pronti nello spazio aperto presso i carri, e non inviateli
          lontano dai carri, salvo che la necessità lo imponga. Uno di questi
          corpi si trovi davanti ai carri sulle ali, un altro dietro sulle ali e
          il più grande nello spazio aperto tra i carri. Il resto della fanteria
          si trovi nei carri laterali su entrambi i lati dell&apos;esercito, e
          su ciascun carro laterale vi siano due archibugi a gancio. E davanti
          all&apos;ala vi siano almeno 10 obici e 10 cannoni più piccoli, e
          dietro l&apos;esercito parimenti; e sui fianchi dell&apos;esercito,
          all&apos;esterno, diversi obici, che dovranno essere trasportati
          soprattutto dove siano necessari, e in particolar modo contro i
          Turchi. E così un esercito deve essere schierato.{' '}
          <Demo scena="vozy" />
        </p>
        <p>
          Caro re! Queste disposizioni di formazione sono da usarsi contro i
          Turchi. Per questo le squadre laterali devono essere grandi, cosicché
          i corpi possano procedere in gruppi di tre. Dalle grandi squadre
          laterali possono essere selezionati ulteriori settori, e così cinque
          squadre possono essere inviate contro questi forti Turchi. E se aveste
          nel vostro esercito Serbi e Valacchi, quella feccia inadatta alle
          formazioni, inviateli tutti a scaramucciare, e abbiate qualcuno
          ragionevole a comandarli, cosicché possa premere contro il nemico con
          essi, e sia anche capace di ritirarsi di nuovo, e per far ciò,
          segnalate con il corno per l&apos;attacco, e con il tamburo per la
          ritirata. E comandate loro di ascoltare attentamente, e se odono il
          corno, che attacchino vigorosamente, e se odono i tamburi, che si
          fermino e non inseguano oltre il nemico. E dietro di essi, avanzate
          con i carri e anche con gli altri corpi, e Dio conceda che prevarrete
          anche contro i nemici più numerosi. <Demo scena="harc" /> Se doveste
          combattere senza i carri, allora attaccateli, e con l&apos;aiuto di
          Dio, disponete il vostro esercito come qui sta scritto. E per la
          battaglia usate il motto: &rdquo;Dio con noi! E San Michele!&rdquo; E
          vedrete, Dio conceda, che nulla resisterà davanti a voi.
        </p>
        <p>
          Nel corpo principale, dove vi sono ottomila cavalieri, ponete lo
          stendardo ungherese. Nel corpo davanti al corpo principale, dove vi
          sono settemila cavalieri, ponete lo stendardo boemo. Nel corpo dove vi
          sono seimila cavalieri, ponete lo stendardo moravo. In quello dove ve
          ne sono cinquemila, ponete lo stendardo slesiano, e dove quattromila,
          ponete lo stendardo degli esploratori. Dove vi sono tremila cavalieri,
          ponete lo stendardo del re di Bosnia. In quello dove ve ne sono
          duemila, ponete lo stendardo di qualche principato. E in quello dove
          vi sono millecinquecento cavalieri, ponete lo stendardo di qualche
          signore che darà inizio alla battaglia. E nel corpo che ha mille
          cavalieri nell&apos;avanguardia, ponete lo stendardo di qualche
          hauptmann, e che egli proceda subito dopo gli scaramucciatori. Chi
          sarà al comando, dovrà avere qualche stendardo riconoscibile dagli
          scaramucciatori. <Demo scena="vse" />
        </p>
        <p>
          Se il re desidera trovarsi nel corpo principale, dovrà essere davanti
          agli stendardi, e ponetegli una fila di cavalieri con spade e mazze
          sguainate, e un&apos;altra nella fila dove si trova lo stendardo. Se
          desidera avere il proprio corpo, cinquanta o cento cavalieri dovranno
          custodirlo. Anche così si può fare. E poi in due ulteriori squadre
          davanti al corpo reale vi devono essere due file di uomini con spade e
          mazze sguainate, e presso lo stendardo. E la fanteria da entrambi i
          lati, come è stato scritto. E se la battaglia è imminente, i tiratori,
          che cavalcano davanti agli scudieri, dovranno trovarsi su entrambi i
          lati della punta, e sparare al nemico prima che gli eserciti si
          scontrino, e preferibilmente mirare ai cavalli, cosicché i cavalli
          feriti scompaginino le loro file. E se i nostri ranghi avanzati
          vengono respinti, o si disperdono, cosa che Dio non consenta, dovrà
          essere loro ordinato di non arretrare oltre il corpo principale, e lì
          fermarsi infine, e accanto al corpo principale agire come si addice a
          uomini valorosi. E questo dovrà essere detto a ciascun corpo. E presso
          ciascun corpo principale vi dovranno essere in retroguardia, nelle
          squadre laterali, due file di lancieri e tre file di tiratori esperti.
          Così, Dio conceda, i vostri corpi saranno ben protetti.{' '}
          <Demo scena="kral" />
        </p>
        <p>
          Caro re! Ora vi invio questo scritto sulle formazioni
          dell&apos;esercito. Dio conceda che sia ad onore di Vostra Maestà e
          dell&apos;intera Corona Boema. Come dovete organizzare i vostri
          armigeri, anche se ne aveste mille, due, tre, o cavalieri cento,
          duecento, tutto troverete qui, da cento a mille, da mille a 40 mila.
        </p>
        <p>
          Caro re! Se i nemici marceranno contro di voi, e gli eserciti si
          disporranno l&apos;uno contro l&apos;altro, in questo modo, Dio
          conceda, li ingannerete: cercate sempre una posizione migliore, una
          collina o almeno un pendio, cosicché possiate disporre il vostro
          esercito con i carri laterali sulla cima e poi il resto
          dell&apos;esercito in discesa. Se marciano contro di voi, nutriteli a
          dovere con i vostri cannoni. Così potrete colpirli, ma essi non
          potranno colpire voi. E lo stesso in una valle pianeggiante. Se sono
          più numerosi e vogliono girarvi intorno, potete marciare con il vostro
          esercito attorno alla collina, come la prima volta, solo
          sull&apos;altro versante, con i carri laterali nuovamente in cima. Di
          nuovo, potrete colpirli, ma essi non potranno colpire voi. Fate questo
          quante volte sia necessario. <Demo scena="vrch" />
        </p>
        <p>
          Caro re! Questo è il secondo espediente: se vedete che una gran parte
          dell&apos;esercito è uscita a saccheggiare per vettovaglie, caricate
          con il vostro esercito nel mezzo tra i saccheggiatori e il corpo
          principale. In questo modo non potranno aiutarsi a vicenda, ne
          sconfiggerete alcuni, sia quelli che vorranno soccorrere i
          saccheggiatori, sia i saccheggiatori che vorranno ritornare al corpo
          principale. <Demo scena="picovnici" />
        </p>
        <p>
          Caro re! Ancora un espediente vantaggioso, il terzo: se marciano
          contro di voi in più corpi, per cercarvi, per scaramucciare, o per
          sorvegliarvi, disponetevi il più segretamente possibile dietro una
          collina vicino al campo di battaglia. Se sono mille, inviate contro di
          loro cento o duecento cavalieri. Non fuggiranno davanti a voi, poiché
          non vi temeranno. Così i vostri cavalieri si fermeranno davanti a
          loro, piuttosto vicini, come se volessero parlamentare con essi. Se
          caricano contro i vostri cavalieri, questi li condurranno verso il
          vostro esercito. Se non caricano, inviate rapidamente un corpo dopo
          l&apos;altro in aiuto ai vostri. Così quando i nemici vedranno che
          state rapidamente marciando con i vostri corpi in aiuto della vostra
          squadra, vorranno fuggire e si volteranno per tornare a casa. E in
          quel momento, la vostra squadra li attaccherà alle spalle, nel
          frattempo arriverete con i vostri rinforzi. E, Dio conceda, li
          disperderete e sconfiggerete. <Demo scena="lest" />
        </p>
        <p>
          E così ponete a ciascun corpo piccolo o squadra uno che comandi il
          corpo, e a ciascun grande corpo ponetene due. E dovranno essere
          coraggiosi, per stare in prima fila del corpo e scontrarsi
          valorosamente con il nemico. Se i capi delle schiere non sono adatti a
          ciò, scegliete qualcun altro dagli altri corpi. Riguardo
          all&apos;organizzazione dei carri, dovrete averne molti, e colui che
          li ha costruiti dovrà organizzarli, ma è l&apos;hauptmann che comanda
          dove posizionarli in postazioni vantaggiose contro i nemici, cosicché
          abbiano sempre qualche vantaggio. Se un esercito è disposto contro un
          altro, dovrete prestare attenzione a colline e pendii, cosicché
          possiate colpire i vostri nemici con i cannoni ed essi non possano
          colpire voi. Se vi sono valli nelle pianure, è anche un bene, cosicché
          non possano vedere l&apos;intero esercito, né attaccarlo. Ma curate
          sempre di avere una fila di carri sul crinale sopra quella valle, sia
          in piano che in cima; cosicché non possano avvicinarsi a voi in
          sicurezza, poiché potrete colpirli, ma essi non potranno colpire voi.
          Se sono più numerosi e vogliono disporsi contro di voi dal basso,
          nutriteli con i cannoni e potete poi disporvi dietro la cima, cosicché
          di nuovo non potranno colpirvi, ma voi potrete colpire loro. Ma curate
          sempre che vi sia una fila di carri in cima, e quante volte sia
          necessario, e il resto dietro la collina. La fanteria si trovi attorno
          ai carri laterali, e altri fanti alle porte, e altri corpi, cavalleria
          e fanteria, nello spazio aperto presso il re, e da quel luogo
          rinforzino la difesa, ove necessario. E se avete 600 carri, e a
          ciascun carro 16 uomini, saranno 9.600 uomini. Se avete il doppio dei
          carri, saranno 19.200 uomini.
        </p>
        <p>
          A ciascuna fila di carri, date qualcuno di ragionevole, che li guidi
          accuratamente, non troppo stretti, non troppo larghi, e due altri, che
          cavalchino lungo la fila e aiutino a mantenerla unita. E
          l&apos;ultimo, due debbano condurlo, uno per ciascuna fila. E nelle
          ali anteriori, uno conduca da destra e l&apos;altro da sinistra,
          cosicché si guardino l&apos;un l&apos;altro e non restringano né
          allarghino le file, ma che si incontrino al punto giusto. E a ciascun
          carro di testa vi sia uno stendardo, cosicché i carri procedano
          allineati. E se i carri devono attraversare dirupi, ruscelli, foreste,
          da ciascuna fila si prendano da 5 a 10 uomini, e se il terreno è
          peggiore, anche di più, con pale, asce e zappe, cosicché facciano
          subito le strade e i carri non subiscano ritardi. E uno dovrà essere
          pronto a comandarli ogni giorno, e dovrà ricordare, o annotare, chi è
          stato selezionato per questi lavori ogni giorno, cosicché il giorno
          dopo possa comandare altri, e così questo lavoro sia diviso equamente.
          Per la campagna, dividete tutta la fanteria e la cavalleria, che non
          appartiene ai carri laterali, in tre gruppi. Il primo proceda un
          giorno avanti, il secondo il secondo giorno e il terzo il terzo
          giorno. E così sia sempre, salvo che i nemici siano vicini, nel qual
          caso marchiate come se vi disponeste per la battaglia, come sta
          scritto sopra. E abbiate i cannoni fuori dai carri laterali, in caso
          siano necessari. Da entrambi i lati dell&apos;esercito abbiate diversi
          obici e alcuni cavalli per essi, cosicché i cannoni possano essere
          spostati e posizionati dove necessario. E sui carri laterali vi siano
          due archibugi a gancio per ciascun carro, cosicché i nemici non
          possano avvicinarsi.
        </p>
        <p>
          I corpi di cavalleria cavalchino nello spazio aperto, come quando
          messi in formazione, e alcuni dei corpi liberi marchino
          all&apos;interno accanto ai carri, cosicché possano essere fatti
          uscire dai lati e rientrare se necessario.
        </p>
        <p>
          Se avete abbastanza fanteria, e state marciando alla battaglia senza
          carri, fiancheggiate con essa il corpo principale e il corpo davanti
          al corpo principale, ma non gli altri corpi, e marchino come comandato
          in avanti. <Demo scena="bezvozu" />
        </p>
        <p>
          Quando un grande esercito è in marcia, lasciate 200 cavalieri in
          avanti, cosicché facciano ricognizione, sorveglino e cerchino il
          nemico. Dietro di essi lasciate 250 cavalieri come scaramucciatori, e
          poi 500 cavalieri come rinforzi, dietro di essi mille, e dopo duemila,
          e così lasciateli procedere uno dopo l&apos;altro, come scritto sopra.
        </p>
        <p>
          Se il vostro esercito è più grande, ingrandite i vostri corpi, e se
          più piccolo, rimpiccoliteli. <Demo scena="tazeni" /> E se gli Svizzeri
          o i Tedeschi formano le loro file di fanteria, lasciateli stare - non
          faranno male a nessuno, restando fermi in un posto. Attaccate sempre
          prima i cavalieri, se siete più forti, e vedrete, li separerete dalla
          fanteria, e Dio conceda, li abbatterete. E poi puntate i vostri
          cannoni sulla fanteria e trattateli come vi aggrada.{' '}
          <Demo scena="tazeni" /> E se vi attendono nelle trincee, disponete il
          vostro esercito accanto a loro - non troppo vicino, cosicché i loro
          cannoni non vi danneggino. E se vanno a saccheggiare, o se si muovono
          da quel luogo, attaccateli, e Dio conceda, andrà bene e vincerete e li
          disperderete. Amen, come Dio concederà, così avverrà.
        </p>
        <p>
          E se andrete in battaglia, inginocchiatevi e pregate il nostro buon
          Signore, affinché vi aiuti a vincere. E così, se Dio vuole, avverrà.
        </p>
      </Col>
    </Row>
    <Row>
      <Link href="/images/battle_of_orsha.jpg" target="_blank">
        <Image
          src="/images/orsha.jpg"
          width={1397}
          height={1124}
          className="fit"
          alt="Battle of Orsha"
        />
      </Link>
      <p>&nbsp;</p>
    </Row>
    <Row>
      <Col md={6}>
        <h3>Co se pak tkne pěších šikování bez vuzuov</h3>
        <p>
          Když máš sto pěších zpraviti, dej šest s pavézkami napřed v
          stracencích s ručnicemi, kdyžby ručnic neměli, ale s kušemi. Dej po
          nich tři pavezníky napřed a tři sudličníky za nimi; pak sedm
          pavézníkuov za nimi podál jako přes jizbu. Opět za nimi sudličníky; a
          za nimi dříví praporečné má býti pochýleno přes pavézníky, aby na ně
          jízdní nemohli dojíti bez škody. It. týmž obyčejem tři sta nebo čtyři
          sta. <Demo scena="pesi100" /> It. pět set týmž během: vezmi 20 pěších
          v stracence s ručnicemi, nemají-li ručnic, ale s kušemi; deset
          pavézníkuov před valním haufem, a za nimi deset sudličníkuov ; a za
          těmi podále přes jizbu 15 pavézníkuov, a za nimi opět tolikéž
          sudličníkuov, anebo s oštípy, a dřěví praporcčué holé bez praporcuov
          ať též přes pavézniky pochýleno jest a tuze v temi drží, pro jízdné,
          kdyby na pěší třeli, aby jim tím dřívím odepřeli. Než ať se nepotýkají
          jdúce s jízdnými, než ať se zatnú, aby se oni ustrčili a mohli pevně
          státi. A kdyžby již nemohli rozraziti, teprve předse na ně šikem, ažby
          pak jízdní prchli. A ostatek pavézníkuov ať se zastrú s boku jakž
          mohú. A kdyžby jízdní nemohli na ně doraziti a prchli, teprv za nimi
          aby hnuli. A ti střelci, kteříž budú za pavézníky, aby jim stříleli
          koně před potkáním i po potkání. A tak více-li bude pěších, více dávaj
          v stracence, tiem během jakož napřed psáno stojí.{' '}
          <Demo scena="pesi500" />
        </p>
        <p>
          A když máš pěších při jízdných, tehdy je šikuj s každé strany jízdného
          haufu týmž během; <Demo scena="pesijizda" /> pakli chceš, muožeš je
          prostřed jízdných jmíti, aby jim s každé strany jízdný houf byl a oni
          u prostředku. A před nimi dva šiky střelcuov na koních, ty kteříš mají
          býti v stracencích u jízdných, aby jimi pěší zakryl. A když bude ku
          potkání, aby ti jízdní před pěšími před se tiskli a na nepřátely
          vystřelili; a pěší tak budú odkryti; a tak at se zatnů jízdní i pěší,
          kdyžby bylo ku potkání, ať pěší prvé vystúpí před jízdné, a na
          nepřátely ať trú a střélejí; a ti jízdní s obú stran at také táhnú
          předse na nepřátely; neb jim pěší šiky zruší, a jízdní na ně tu chvíli
          doskočte s obú stran. <Demo scena="pesimezi" />
        </p>
        <p>
          A tak když pak nebudete jmíti na ně hajtmanuov rozumných, šikujte
          sami, aneb rozkažte leckomus rozumnému, když budete jmíti toto
          sepsání, nahlédnúce toto písmo, každý to bude uměti. A tak jest konec
          toho šikování, a buohdá vám k dobrému puojde. A když bude tak
          šikováno, jakož tuto stojí, shledáte to bohdá, žeť proti vám nic
          neostojí.
        </p>
        <p>
          Když VMť potáhnete s vojskem velikým, jako na mocného pána sluší,
          mějte vojsko malé jedno, a v tom vojště mějte děla svá veliká, pušek
          čtyři anebo pět, srubnic, haufnic, tarasnic, což potřebí k tém věcem,
          a najméně sto vozuov, a tak bude k těm dělóm, a druhých sto vozov o k
          jiné potřebě, ať vezú totiž prachy, hakovnice, šípy ohnivé, kule
          ohnivé, řebříky, sekyry, motyky, rýče, aby mohli koše nasypovati a
          příkopy dělati a cesty k těm dělóm a tomu vojsku. A přidajte jim čtyři
          anebo šest řaduov vozuov, a (u) těch vozuov ať jest pět nebo šest
          tisíc pěších. A tomu malému vojsku dajte hejtmana k těm věcem
          rozumného, ať zřízeně táhnú; a k dělom druhého, aby kladl, kdežby toho
          potřebí bylo, a zase bral a klidil, kdyžby čas byl. A to vojsko malé
          ať napřed táhne, ať hledí toho hajtmané, ať se přiblíží vratami k
          městu skrze předměstí. A tu hned ať kladau děla a položí v těch
          miestech, kdežby mohli ke zdem biti, ať hned tepú, ať se práší prvé
          ještě než vojsko veliké za nimi se položí, ať se strojí k šturmu, ať
          haufové pohotově stojí, kdyžby se již zeď bořila, aby hned nemohli
          zase v městě tarasovati, přistúpiti hned s Bohem k šturmu, a tak
          dobudete buohdá beze vší obrany. Než když byšte z děl bili a nešli
          hned, oni by v noci hned se zatarasovali zase, a zdělali by snad lépe
          než jest první zeď byla. A vždy některých haufuov nechte u vojště při
          vozích, a některých, ať stojí nad šturmem, jest-li žeby nepřátelé
          jezdecky anebo pěšky s města doluov stekli na ty, kteříž přistúpí k
          šturmu, anebo na ty, kterých u vozuov necháte, aby ti haufové vaši těm
          odepřeli, a tito jiní ať před se šturmují. A když tak buohdá šturm
          zpravíte, uzříte bohdá, že všeho dobudete, a že proti vám nic
          neostojí. A tak se buohdá stane, Amen.
          <Qt
            publication={PUBLICATIONS.ERBEN}
            href="https://kramerius5.nkp.cz/view/uuid:3d010e30-967d-11dc-a3f5-000d606f5dc6?page=uuid:001bc520-2e1d-11e9-9da6-5ef3fc9bb22f"
          />
        </p>
      </Col>
      <Col md={6}>
        <h3>Per quanto riguarda le formazioni della fanteria, senza carri.</h3>
        <p>
          Se dovete schierare cento fanti, ponete innanzitutto sei pavesari sui
          lati, insieme a tiratori di archibugi o balestre. Poi ponete tre
          pavesari in punta e tre alabardieri dietro di essi. Dietro di loro vi
          sono sette pavesari, a una distanza come attraverso una stanza. Dietro
          di essi, ancora una volta, gli alabardieri, e dietro di essi le lunghe
          aste su cui solitamente si portano gli stendardi, dovranno essere
          inclinate sopra i pavesi cosicché i cavalieri non li raggiungano
          indenni. Con la stessa formula, formate anche trecento o quattrocento
          fanti. <Demo scena="pesi100" /> 500 fanti nella stessa maniera: ponete
          20 fanti con archibugi o balestre sui loro lati, 10 pavesi davanti al
          corpo principale e 10 alabardieri dietro di essi, e 15 pavesari dietro
          di quelli a una distanza di una stanza e lo stesso numero di
          alabardieri o lancieri dietro di essi, e lasciate che le aste
          portastendardo senza stendardi siano piegate sopra i pavesi e
          fermamente piantate nel terreno, cosicché possano respingere gli
          attacchi della cavalleria. Ma non lasciate che avanzino a combattere
          con la cavalleria, bensì che stiano fermi cosicché la cavalleria si
          infranga contro di essi. E quando la cavalleria non potrà più
          sfondare, solo allora caricate contro di essa in formazione cosicché i
          cavalieri fuggano. E lasciate che il resto dei pavesari si copra dai
          fianchi come meglio possono. E quando i cavalieri sono in fuga e non
          possono più minacciarli, solo allora lasciateli inseguire. E quei
          tiratori che si troveranno dietro i pavesari, sparino ai cavalli dei
          cavalieri prima e dopo lo scontro. E quando vi sono più fanti,
          ponetene di più sui lati nella stessa maniera sopra descritta.{' '}
          <Demo scena="pesi500" />
        </p>
        <p>
          Se avete fanteria con cavalleria, allora disponetela da ciascun lato
          della cavalleria nella stessa maniera. <Demo scena="pesijizda" /> Se
          volete, potete averla al centro della cavalleria cosicché abbiano
          un&apos;unità di cavalleria su ciascun lato e si trovino essi stessi
          al centro. E davanti a essi due file di tiratori a cavallo, quelli che
          devono trovarsi sui lati dei cavalieri per essere coperti dalla
          fanteria. E quando lo scontro è imminente, lasciate che i cavalieri si
          raccolgano davanti alla fanteria e sparino al nemico. La fanteria sarà
          così scoperta. E così la cavalleria e la fanteria si fermeranno e
          quando sembra che vi sarà uno scontro, lasciate che la fanteria avanzi
          davanti alla cavalleria e colpisca i nemici e spari contro di essi. E
          quei tiratori montati da entrambi i lati dovranno anch&apos;essi
          avanzare contro il nemico poiché scompagineranno le loro file di
          fanteria e in quel momento siano attaccati dalla cavalleria pesante da
          entrambi i lati. <Demo scena="pesimezi" />
        </p>
        <p>
          E se non avete hauptmann ragionevoli per i vostri soldati, potete
          comandarli voi stessi oppure ordinate a chiunque di ragionevole. E se
          avete questo scritto, chiunque lo legga sarà in grado di formare tali
          formazioni. E questo è tutto per queste formazioni, e Dio conceda che
          vi sarà di utilità. E se le formazioni sono come qui scritte, Dio
          concederà che nulla resisterà davanti a voi.
        </p>
        <p>
          Se marciate con un grande esercito, come si addice a un signore
          potente, abbiate un piccolo esercito, e in esso abbiate i vostri
          cannoni d&apos;assedio, quattro o cinque pezzi d&apos;artiglieria
          campale, cannoni srubnice, obici, cannoni tarasnice, e tutto ciò che
          serve per essi. E non meno di cento carri, e altri cento carretti per
          altre necessità, che possano trasportare polvere, archibugi, frecce
          incendiarie e palle di fuoco, e scale, e asce, e zappe, e pale, per
          riempire cesti e scavare trincee e fare strade per i cannoni e per
          l&apos;esercito. E aggiungete ad essi quattro o sei file di carri, e
          con questi carri cinque o seimila fanti. E a questo piccolo esercito
          assegnate un hauptmann esperto di queste cose, affinché marchino
          ordinatamente, e ai cannoni un altro, che li piazzi dove necessario e
          li ritiri e riordini quando sia il momento. E lasciate che questo
          piccolo esercito proceda in avanti, e che gli hauptmann si curino di
          avvicinarsi alla città attraverso le porte dei sobborghi. E
          immediatamente piazzino i cannoni così da poter sparare alle mura,
          anche prima che il corpo principale dell&apos;esercito arrivi, e che
          immediatamente aprano il fuoco e i reparti di fanteria siano pronti
          con Dio ad attaccare non appena il muro crolli, cosicché i difensori
          non possano barricarsi nella città e così, Dio volendo, li
          conquisterete prima che organizzino la difesa. Ma se vi limitaste a
          sparare con i cannoni senza attaccare subito, si sarebbero barricati
          durante la notte, e avrebbero forse reso quelle barricate ancora più
          forti del muro originale. E lasciate sempre alcune truppe sul campo di
          battaglia presso i carri, e altre sopra le unità d&apos;assalto, nel
          caso i nemici facciano una sortita dalla città, a piedi o a cavallo,
          sia contro le unità d&apos;assalto che contro i carri, cosicché
          possano impedirlo. E se, Dio volendo, organizzerete così il vostro
          assalto, vedrete, Dio conceda, che conquisterete tutto e che nulla
          resisterà davanti a voi. E così, se Dio vuole, avverrà. Amen.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h3>Jiné šikování vuzuov</h3>
        <p>
          Jest-li žeby VMti bylo potřebí k boji s nepřátely vašimi, takto se rač
          kázati připraviti a boj postaviti, aby k tisíci vozuov dvadceti tisíc
          branných lidí bylo.
        </p>
        <p>
          Což bude vozuov v prostředních řadech počtem, aby puoldruhéhokrát v
          krajných řadech tolikéž bylo na pravé i na levé ruce, aby se zavříti
          mohl předek i zadek.
        </p>
        <p>
          Osm korúhví znamenitých neb zřetedlných k tomu má býti; a najlépe jest
          bílých a černých. Jedna korúhev aby byla na předním voze na pravé
          ruce, a druhá korúhev též má býti na předním voze na levé ruce. A to
          proto, ktož povede který ruku pravú nebo levú, aby jeden na druhého
          korúhev hleděl, aby vozuov nesužovali, aby lidé pro těsnost vozuov ven
          nebyli vytištění. It. pro zavření vozuov, aby jeden na druhého hleděl,
          aby rovně vozy zavřeli.
        </p>
        <p>
          Druhé dvě korúhve máte býti, kdež plac koňóm bude zuostaven prostřed
          vozuov, na krajních vozích na každém řadu jedna, a to proto, kdyžby
          již nepřátelé prchli, aby lidé mohli uhoditi k svým vozóm; a to lidem
          má býti oznámeno před bojem.
        </p>
        <p>
          Opět jiné dvě korúhvi mají býti na najkrajnějším řadu, jedna na pravé
          ruce a druhá na najkrajnějším řadu na levé ruce, a to na najzadnějším
          vozu, a to proto, aby viděl, které vozy nazad k zavření zastavíš, aby
          viděl, kterým řadem má přitrhnúti, aby pravě zadek zavřel.
        </p>
        <p>
          Ostatní dvě korúhvi mají býti na krajních vozích, kteříž nazad
          ostaveni k zavření budú, aby chutně uměl uhoditi k těm vouom, kterými
          zavříti má.
        </p>
        <p>
          Z těch tisíce vozuov má býti vybráno na pravú i na levú ruku najlepší
          vozové s fasunky, a šperlochové všichni mají býti sebráni s nich k
          boji; a v každém voze jedné čtyři vozníci mají býti a víc nic. A
          vozataji na ty koně mají vsazeni býti nestrašliví s lebkami a
          pavézami; a také má býti k každému vozu jiný šikován proto, jest-li
          žeby který zabit byl, aby miesto něho jiný na ty kone vsedl. A u
          desíti vozuov u krajních řaduov má býti jeden desátník, aby dorážeti
          kázal.
        </p>
        <p>
          Což bude na pravé i na levé ruce, má býti na krajnich řadech taras s
          berlú a s děrú ; a pod každým vozem má viseti prkno, aby lidí nemohli
          raniti a koní též. Což bude u vojště píšťal a šípuov, k každému vozu
          mají dvě píštadle býti šikovány, dvě libře prachu, kopa kulek a dvě
          kopě šípuov a dvoje cepy železné a dva háky železné.
        </p>
        <p>
          Do vozuov má býti, z čehož koně krmí, žlab na dél přivázán býti, a
          kameni do toho naklásti, jest-li žeby k vozóm prilnuli, aby přes vozy
          bili.
        </p>
        <p>
          K těm vozóm napřed haufnic deset; pakli víc, a lépe. It. nazad u
          vozuov haufnice čtyři, pakli víc, a lép.
        </p>
        <p>
          Na každém boce v krajních řadech vozích na pravé i na levé ruce po
          čtyřech haufnicích; a to právě dosti.
        </p>
        <p>
          Před každým řadem vozuov, což koli jich bude, aby bylo dvadceti pěších
          s motykami, s lopalami a s sekyrami, aby cesty opravovali.
        </p>
        <p>
          Pak takto mají lidé do těch vozuov šikováni býti: což bude jízdních,
          aby s koní ssedali, ostrohy vypínali, škorně zúvali, lehce se v své
          odění ubrali; a koni jejich mají na plac u prostřed vozuov uvedeni
          býti, k oněm dvěma korúhvem; a ty mají pacholata a lidé nebranní
          držeti.
        </p>
        <p>
          Lidé pak do vozuov takto rozděleni býti mají: což jich napřed šikuješ,
          aby polovice také tolikéž v zadek šikoval, a to proto, jest-li žeby se
          haufové jezdecky obořili a chtěli v zadek vskočiti.
        </p>
        <p>
          Pak na pravé ruce i na levé v krajních řadech mají býti haufci
          zděláni, jako po stu branných, uvedeni za ty řady, aby bránili vozuov
          jako zdí.
        </p>
        <p>
          Pak máta dva haufce zuostavena a rozdělena býti, a hauf má každý jmíti
          svého hajtmana a jeden praporec anebo jednu korúhev a více nic. A ti
          haufové mají býti uvedeni na ten plac, kdež koně stojí: jest-li žeby
          bylo těžko předku, aby jeden hauf posílil; pakli by v zadek vskočili,
          aby druhý hauf zadku posílil, <Demo scena="hradba" />
        </p>
        <p>
          Kdyžby k boji táhl, tohoto fortele aby hleděl, by se pak neměl den,
          dva nebo tři nebiti: vítr aby na ně šel; a to proto, že hluk, jek,
          prach z pušek, všecko na ne puojde, a tak že strach na ně přijde. A
          hleděti vždy fortele, aby (po) jedné ruce měl rokle nebo bahna nebo
          příkopy, kteréžby se ruce zdařily. Pakli by se událo, žeby s nimi boje
          neměl, ale polož se od nich čtvrt míle anebo puol; tak rozkáže svým
          lidem tajně a šikuje je, rozkažiž ať každý u svého vozu oheň což
          najvětší muože udělá; tiehniž k nim šiky, a stráž svú silně napřed
          jezdecky vyprav, aťby nemohli sezříti, by na ně s vozy táhl. A tak
          jest-li žeby se přihodilo, byť jměli dvadceti na jeden, nebudúť
          věděti, co mají činiti.
          <Qt
            publication={PUBLICATIONS.ERBEN}
            href="https://kramerius5.nkp.cz/view/uuid:3d010e30-967d-11dc-a3f5-000d606f5dc6?page=uuid:0060e470-2e1d-11e9-9da6-5ef3fc9bb22f"
          />
        </p>
      </Col>
      <Col md={6}>
        <h3>Un altro modo di disporre i carri</h3>
        <p>
          Se vi fosse necessario combattere i vostri nemici, date ordine di
          prepararvi e schierarvi per la battaglia in questo modo: che vi siano
          20.000 uomini armati con mille carri.
        </p>
        <p>
          Cosicché vi siano una volta e mezza più carri sui lati che nelle file
          centrali, cosicché sia il fronte che il retro possano essere chiusi.
        </p>
        <p>
          Otto stendardi vistosi e distinti, preferibilmente neri e bianchi,
          sono destinati a questo scopo. Uno stendardo dovrà essere sul carro di
          testa alla mano destra e l&apos;altro stendardo dovrà essere parimenti
          sul carro di testa alla mano sinistra. E questo affinché colui che
          conduce le file, sia alla mano sinistra che destra, guardi lo
          stendardo dell&apos;altro cosicché lo spazio tra i carri non si
          restringa e le persone non vengano spinte fuori dalle file e anche per
          la chiusura dei carri, cosicché si guardino l&apos;un l&apos;altro e
          chiudano i carri drittamente.
        </p>
        <p>
          Gli altri due stendardi devono essere posti al centro dei carri, dove
          sarà allestita una piazza per i cavalli, uno su ciascuna fila
          laterale, cosicché le truppe possano ritrovare la via verso i propri
          carri quando i nemici siano già fuggiti. Questo — dove ciascuno
          appartiene — è ciò che dovrà essere comunicato alle truppe prima della
          battaglia.
        </p>
        <p>
          Di nuovo altri due stendardi devono essere sulla fila più lontana, uno
          alla mano destra e l&apos;altro sulla fila più lontana alla mano
          sinistra e sull&apos;ultimo carro in fondo, e questo per vedere quale
          carro posteriore chiudere e per vedere quale fila muovere per chiudere
          il retro drittamente.
        </p>
        <p>
          I rimanenti due stendardi devono essere sui carri laterali, che
          saranno lasciati indietro per la chiusura, cosicché si raggiunga
          rapidamente i carri destinati alla chiusura del muro.
        </p>
        <p>
          Di questi mille carri, per il lato destro e per il sinistro, dovranno
          essere selezionati i carri migliori con struttura robusta, e prima
          della battaglia, qualsiasi copertura dovrà essere rimossa da essi.
          Quattro cavalli dovranno essere aggiogati a ciascun carro e non di
          più. E su quei cavalli dovranno essere montati cavalieri coraggiosi
          con elmi e pavesi. Ciascun carro dovrà essere dotato di un secondo
          cavaliere da montare a cavallo nel caso il primo cada. E per ogni
          dieci carri nelle file laterali, vi dovrà essere un caporale che
          comandi di colmare i varchi.
        </p>
        <p>
          Ciò che sarà alla mano destra lo sarà anche alla sinistra: su ciascuna
          fila laterale vi dovrà essere una copertura con un sostegno e un foro
          (&quot;taras s berlú a ďerů&quot;), e sotto ciascun carro dovrà
          pendere un&apos;asse, cosicché le persone e i cavalli non possano
          essere feriti. Due archibugi portatili, due libbre di polvere, una
          sessantina (&quot;kopa&quot;/&quot;schock&quot;=60 pezzi) di
          proiettili e due sessantine di frecce, due correggiati forgiati e due
          lance con gancio dovranno essere assegnati a ciascun carro.
        </p>
        <p>
          A ciascun carro, la mangiatoia dalla quale i cavalli vengono
          alimentati, dovrà essere legata per il lungo e riempita di pietre, nel
          caso essi (i nemici) si aggrappino ai carri cosicché possiate gettarle
          al di là dei carri.
        </p>
        <p>
          Ai carri di testa, ponete almeno dieci obici, più ve ne sono e meglio
          è. Ai carri posteriori, almeno quattro obici, più ve ne sono e meglio
          è.
        </p>
        <p>
          Su ciascun lato nelle file laterali dei carri, quattro obici. Questo è
          il numero giusto.
        </p>
        <p>
          Davanti a ciascuna fila di carri, e non importa quante ve ne siano, vi
          dovranno essere venti fanti con zappe, pale e asce per sistemare e
          livellare i sentieri.
        </p>
        <p>
          Poi gli uomini dovranno essere armati per questi carri come segue:
          tutti i cavalieri dovranno smontare, togliersi gli speroni, i calzari,
          e vestirsi (in armatura) leggermente. E i loro cavalli dovranno essere
          condotti sulla piazza al centro dei carri, presso gli stendardi sopra
          menzionati, e qui dovranno essere tenuti dai disarmati e dai giovani.
        </p>
        <p>
          Ecco come gli uomini armati dovranno essere ripartiti nei carri: lo
          stesso numero che ponete davanti, ponetelo anche dietro, e questo
          perché se il nemico improvvisamente volesse attaccare con la
          cavalleria alle vostre spalle.
        </p>
        <p>
          Poi alla mano destra e sinistra, nelle file laterali, dovranno essere
          formati reparti di cento combattenti ciascuno, condotti dietro quelle
          file per difendere i carri come mura.
        </p>
        <p>
          Poi due reparti dovranno essere costituiti, ciascuno con il proprio
          hauptmann, e uno stendardo o un vessillo. Questi due reparti dovranno
          essere condotti sulla piazza dove stanno i cavalli. Se la situazione
          fosse critica al fronte, un reparto dovrà rinforzarlo, e similmente,
          se il nemico attaccasse le retrovie, il secondo reparto dovrà
          rinforzarle. <Demo scena="hradba" />
        </p>
        <p>
          Se doveste andare in battaglia avendo un giorno, due o tre di
          anticipo, impiegate questo stratagemma: procedete (verso il nemico)
          sottovento, e questo perché il rumore, le grida e il fumo degli
          archibugi e dei cannoni, tutto andrà su di loro, e così il timore
          verrà su di essi. E curate inoltre di avere dirupi, paludi o fossati
          artificiali su un lato. Se dovessero evitare lo scontro, disponetevi a
          un quarto o mezzo miglio da essi, cosicché possiate comandare e
          manovrare in segreto, e comandate a ciascun uomo di accendere il fuoco
          più grande possibile presso il proprio carro. Procedete verso di essi
          con i reparti e inviate per prima una forte guardia a cavallo cosicché
          non possano vedere se state portando i carri con voi. Così anche se si
          trovassero a superarvi in numero di venti a uno, non sapranno cosa
          fare.
        </p>
      </Col>
    </Row>
  </>
)
