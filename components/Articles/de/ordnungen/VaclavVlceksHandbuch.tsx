import { Col, Row } from 'reactstrap'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { UkazkaSceny } from '../../../Animace/UkazkaSceny'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

// odkaz „Animation“ na 3D scénu Vlčkova řádu v němčině na konci odstavce, který ukazuje (jako „ukázka“ v českém
// článku); návštěvníci vidí jen schválené scény
const Demo = ({ scena }: { scena: number | string }) => (
  <UkazkaSceny scena={scena} jazyk="de" />
)

export const VaclavVlceksHandbuch = () => (
  <>
    <Row>
      <Col>
        <div
          className="anchor"
          id="vaclav-vlcek-of-cenov-handbook-to-king-vladislaus-how-to-make-formations-of-cavalry-infantry-and-wagons"
        />
        <h4>
          Václav Vlčeks von Čenov Handbuch für König Vladislav, wie man
          Formationen von Reiterei, Fußvolk und Wagen aufstellt
          <OdkazNaClanek id="vaclav-vlcek-of-cenov-handbook-to-king-vladislaus-how-to-make-formations-of-cavalry-infantry-and-wagons" />
        </h4>
        <p>
          Transkription ins moderne Tschechisch: Martin &ldquo;Clary
          Aldringen&rdquo; Zadražil
          <br />
          <b>Übersetzung vom modernen Tschechisch ins Deutsche: Claude AI</b>
        </p>
        <p>
          Václav Vlček von Čenov (1425? - 1501?) war ein böhmischer Söldner -
          Condottiere. Er nahm an zahlreichen Konflikten teil, wie den
          Auseinandersetzungen zwischen Kaiser Friedrich III. von Habsburg und
          seinem jüngeren Bruder, Herzog Albrecht, und später während der Kämpfe
          zwischen Jiří von Poděbrady und Matthias Corvinus. 1470 wurde er zum
          Hauptmann der Streitkräfte der Städte Žatec und Rakovník in
          Nordwestböhmen ernannt. In den späten 1470er Jahren besaß er die
          südböhmische Burg Helfenburg und setzte von dort seine Überfälle gegen
          die Anhänger des Corvinus fort. Im Jahre 1490 verfasste er eine
          umfangreiche Schrift über Militärtaktik, gerichtet an den damaligen
          König von Böhmen, Vladislav II. Jagiello. &ldquo;Das Handbuch für
          König Vladislav, wie man Formationen von Reiterei, Fußvolk und Wagen
          aufstellt&rdquo; enthält verschiedene Taktiken, häufig auf
          unterschiedliche Arten von Feinden abgestimmt - die Deutschen, die
          Schweizer, die Ungarn oder die Türken.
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
        <h3>So sollst du Reiterei, Fußvolk und Wagen aufstellen.</h3>
        <p>
          Hundert Reiter sollen folgendermaßen aufgestellt werden: 20 Reiter in
          der ersten Vorhut, 30 in der zweiten Vorhut und 50 im Haufen dahinter.
          Jeder Haufen soll einen Älteren haben, der ihn führt, und in jenem
          Fünfziger-Haufen sollen auf jeder Seite zwei (berittene) Schützen
          stehen, zwei (berittene) Speerträger an der Spitze, drei hinter ihnen
          und dann sollen sie zu viert folgen. <Demo scena={100} />
        </p>
        <p>
          Zweihundert Reiter sollen folgendermaßen aufgestellt werden: 100
          Reiter als Verstärkung für den ersten Haufen, zwei Flankenabteilungen,
          25 Reiter in der einen, 35 in der anderen und 140 Reiter im
          Haupthaufen. In der ersten Flankenabteilung zwei an der Spitze, drei
          hinter ihnen, dann zu viert. In der zweiten Flankenabteilung drei an
          der Spitze, vier hinter ihnen, dann zu fünft in den Reihen.{' '}
          <Demo scena={200} />
        </p>
        <p>
          Dreihundert Reiter sollen folgendermaßen aufgestellt werden: eine
          Flankenabteilung von 32 Reitern, die andere von 42 Reitern und im
          Haupthaufen 226 Reiter. In einer Flankenabteilung drei an der Spitze,
          vier hinter ihnen, dann zu fünft in der Reihe. Jeden Haufen soll einer
          führen, und im Haupthaufen fünf an der Spitze, sechs hinter ihnen,
          dann zu siebent in den Reihen. <Demo scena={300} />
        </p>
        <p>
          Vierhundert Reiter sollen folgendermaßen aufgestellt werden: eine
          Flankenabteilung von 50 Reitern - 3 an der Spitze, 4 hinter ihnen,
          dann zu viert in der Formation. In der anderen Flankenabteilung
          hundert Reiter - fünf an der Spitze, sechs hinter ihnen, dann zu
          sechst in der Reihe. Im Haupthaufen sollen 250 Reiter sein - 5 an der
          Spitze, 6 hinter ihnen, 7 hinter diesen, dann zu acht in den Reihen.
          Und jeden Haufen soll einer führen. <Demo scena={400} />
        </p>
        <p>
          Fünfhundert Reiter sollen folgendermaßen aufgestellt werden: auf
          beiden Seiten je eine Flankenabteilung von 80 Reitern - 4 an der
          Spitze, 5 hinter ihnen, dann zu sechst in der Reihe. Im Haupthaufen
          350 Reiter, 5 an der Spitze, 6 hinter ihnen, dann zu acht in den
          Reihen. <Demo scena={500} />
        </p>
        <p>
          Sechshundert Reiter sollen folgendermaßen aufgestellt werden: je 100
          Reiter in den Flankenabteilungen auf jeder Seite - 5 an der Spitze, 6
          hinter ihnen, dann zu siebent in der Reihe. 400 Reiter im Haupthaufen,
          7 an der Spitze, 9 hinter ihnen, dann zu elft in den Reihen.{' '}
          <Demo scena={600} />
        </p>
        <p>
          Siebenhundert Reiter sollen folgendermaßen aufgestellt werden: je 125
          Reiter in den zwei Flankenabteilungen, 5 an der Spitze, 6 hinter
          ihnen, dann zu siebent in der Reihe. 450 Reiter im Haupthaufen, 7 an
          der Spitze, 9 hinter ihnen, dann zu elft in den Reihen.{' '}
          <Demo scena={700} />
        </p>
        <p>
          Achthundert Reiter sollen folgendermaßen aufgestellt werden: zwei
          Flankenabteilungen zu je 150 Reitern, fünf an der Spitze, sechs hinter
          ihnen, zu siebent in der Reihe. 500 Reiter im Haupthaufen, 9 an der
          Spitze, 10 hinter ihnen, dann zu elft in den Reihen.{' '}
          <Demo scena={800} />
        </p>
        <p>
          Neunhundert Reiter sollen folgendermaßen aufgestellt werden: zwei
          Flankenabteilungen zu je 150 Reitern, 5 an der Spitze, 6 hinter ihnen,
          dann zu siebent in den Reihen. Im Haupthaufen 600, 9 an der Spitze, 11
          hinter ihnen, dann zu vierzehnt in den Reihen. Zwei sollen den Haufen
          führen und je einer jede Flankenabteilung. <Demo scena={900} />
        </p>
        <p>
          Tausend Reiter sollst du folgendermaßen aufstellen: 150 in einer
          Flankenabteilung und 200 in der anderen und 650 im Haupthaufen. In der
          einen Flankenabteilung 5 an der Spitze, 6 hinter ihnen, dann zu
          siebent in den Reihen. In der zweiten Flankenabteilung 7 an der
          Spitze, dann zu neunt in den Reihen. 650 im Haupthaufen, 10 an der
          Spitze, 11 hinter ihnen, dann zu vierzehnt in den Reihen. Zwei sollen
          den Haufen führen, je einer jede Flankenabteilung.{' '}
          <Demo scena={1000} />
        </p>
        <p>
          Fünfzehnhundert Reiter sollen folgendermaßen aufgestellt werden: zwei
          Flankenabteilungen zu je 250 Reitern, 7 an der Spitze, dann zu neunt
          in den Reihen dahinter. Im Haupthaufen tausend Reiter, 11 an der
          Spitze, 13 hinter ihnen, dann zu fünfzehnt in den Reihen. Zwei sollen
          den Haufen führen, je einer jede Flankenabteilung.{' '}
          <Demo scena={1500} />
        </p>
        <p>
          Zweitausend Reiter sollen folgendermaßen aufgestellt werden: zwei
          Flankenabteilungen zu je 400 Reitern auf den Seiten, 7 an den Spitzen,
          8 hinter ihnen, dann zu neunt in den Reihen. Im Haupthaufen 1200
          Reiter, 14 an der Spitze und zu sechzehnt in den Reihen dahinter. Zwei
          sollen den Haufen führen und je einer jede Flankenabteilung.{' '}
          <Demo scena={2000} />
        </p>
        <p>
          Dreitausend Reiter sollen folgendermaßen aufgestellt werden: zwei
          Flankenabteilungen zu je 500 Reitern auf den Seiten, 9 an der Spitze,
          10 hinter ihnen, dann zu zwölft in den Reihen. Im Haupthaufen 2000
          Reiter, 18 an der Spitze, 20 hinter ihnen, dann zu zweiundzwanzigst in
          den Reihen. <Demo scena={3000} />
        </p>
        <p>
          Viertausend Reiter sollen folgendermaßen aufgestellt werden: je 700 in
          den zwei Flankenabteilungen auf jeder Seite des Haufens, 9 an den
          Spitzen, 10 hinter ihnen, dann zu zwölft in den Reihen. Im Haupthaufen
          2600 Reiter, 20 an den Spitzen, 23 hinter ihnen, dann zu
          fünfundzwanzigst in den Reihen. <Demo scena={4000} />
        </p>
        <p>
          Fünftausend Reiter sollen folgendermaßen aufgestellt werden: je
          tausend in den zwei Flankenabteilungen - auf jeder Seite. 9 an der
          Spitze, 11 hinter ihnen, dann zu fünfzehnt in den Reihen. Im
          Haupthaufen 3000 Reiter, 25 an der Spitze, 27 hinter ihnen, dann zu
          achtundzwanzigst in den Reihen. <Demo scena={5000} />
        </p>
        <p>
          Sechstausend Reiter sollen folgendermaßen aufgestellt werden: je 1200
          in den Flankenabteilungen auf jeder Seite, 12 an der Spitze, 14 hinter
          ihnen, dann zu sechzehnt in den Reihen. Im Haupthaufen 3600 Reiter, 28
          an der Spitze, 31 hinter ihnen, dann zu dreiunddreißigst in den
          Reihen. Drei sollen den Haufen führen und je zwei jede
          Flankenabteilung. <Demo scena={6000} />
        </p>
        <p>
          Siebentausend Reiter sollen folgendermaßen aufgestellt werden: je 1500
          in den Flankenabteilungen auf den Seiten, 11 an der Spitze, 15 hinter
          ihnen, dann zu achtzehnt in den Reihen. 3000 im Haupthaufen (Anmerkung
          des Transkribenten - wahrscheinlich ein Fehler in der Abschrift - die
          richtige Zahl sollte höchstwahrscheinlich 4000 sein), 35 an der
          Spitze, 37 hinter ihnen, dann zu neununddreißigst in den Reihen. Drei
          sollen den Haufen führen und je zwei jede Flankenabteilung.{' '}
          <Demo scena={7000} />
        </p>
        <p>
          Achttausend Reiter sollen folgendermaßen aufgestellt werden: je 1500
          in den Flankenabteilungen auf den Seiten, 35 an der Spitze, 37 hinter
          ihnen, dann zu vierzigst in den Reihen. Fünftausend im Haupthaufen, 38
          an der Spitze, 41 hinter ihnen, dann zu vierundvierzigst in den
          Reihen. Drei sollen den Haufen führen und je zwei jede
          Flankenabteilung. <Demo scena={8000} />
        </p>
        <p>In all diesen Haufen beträgt die Gesamtzahl der Reiter 40.000.</p>
        <p>
          Die letzten zwei oder sogar drei Haufen - umgebt sie mit gepanzertem
          Fußvolk, Pavesenträgern und Leuten mit Hellebarden und Dreschflegeln,
          und dazwischen setzt die Schützen mit Handbüchsen. Und diese drei
          Haufen sollen bereit auf dem Platz bei den Wagen stehen, und schickt
          sie nicht von den Wagen fort, es sei denn die Not erfordert es. Einer
          davon soll vorn an den Flügeln der Wagen stehen, einer hinten an den
          Flügeln und der größte in der Mitte auf dem Platz bei den Wagen. Der
          Rest des Fußvolks soll in den Seitenwagen auf beiden Seiten des Heeres
          sein, und auf jedem Seitenwagen sollen zwei Hakenbüchsen sein. Und
          vorn am Flügel sollen mindestens 10 Haufnitzen (Haubitze) und 10
          kleinere Geschütze stehen, und hinten am Heer ebenso. Und an den
          Seiten des Heeres außen mehrere Haufnitzen, die besonders dorthin
          gefahren werden sollen, wo sie gebraucht werden, und insbesondere
          gegen die Türken. So soll ein Heer aufgestellt sein.{' '}
          <Demo scena="vozy" />
        </p>
        <p>
          Lieber König! Diese Aufstellungen sind gegen die Türken gedacht;
          deshalb müssen die Flankenabteilungen groß sein, damit die Haufen in
          Dreiergruppen marschieren können. Aus den großen Flankenabteilungen
          können weitere Abteilungen gebildet werden; so könnten fünf Haufen
          gegen diese mächtigen Türken aufgestellt werden. Und wenn Ihr Serben
          und Walachen in Eurem Heer habt, das Gesindel, das sich nicht für
          Formationen eignet, schickt sie alle zum Plänkeln, und setzt einen
          Vernünftigen über sie, damit er mit ihnen gegen den Feind vordringen
          und sich auch wieder zurückziehen kann, und zwar durch Hornzeichen zum
          Angriff und durch Trommelschlag zum Rückzug. Und befehlt ihnen, genau
          zuzuhören: wenn das Horn ertönt, sollen sie kräftig vorstoßen, und
          wenn die Trommel ertönt, sollen sie stehen bleiben und nicht weiter
          verfolgen. Und mit den Wagen rückt stets hinter ihnen nach, auch mit
          den anderen Haufen, und so Gott will, werdet ihr sie besiegen, selbst
          wenn sie noch so zahlreich sind. <Demo scena="harc" /> Wenn ihr ohne
          Wagen kämpfen müsst, greift sie an mit dem lieben Gott, und stellt
          euch auf, wie hier geschrieben steht. Und zur Schlacht habt die
          Losung: &bdquo;Gott mit uns und der heilige Michael!&ldquo; Und ihr
          werdet sehen, so Gott will, dass nichts vor euch bestehen wird.
        </p>
        <p>
          In den Haupthaufen, wo achttausend Reiter sind, gebt die ungarische
          Fahne. In den Haufen vor dem Haupthaufen, wo siebentausend Reiter
          sind, gebt die böhmische Fahne. In den Haufen, wo sechstausend Reiter
          sind, gebt die mährische Fahne. In den mit fünftausend die schlesische
          Fahne, und wo viertausend sind, die Plänklerfahne. Wo dreitausend
          Reiter sind, gebt die Fahne des bosnischen Königs. In den mit
          zweitausend gebt die Fahne eines Fürstentums. Und in den mit
          fünfzehnhundert Reitern gebt die Fahne eines Herrn, der die Schlacht
          eröffnen soll. Und in den Haufen mit tausend Reitern in der Vorhut
          gebt die Fahne eines Hauptmanns, und er soll direkt hinter den
          Plänklern reiten. Wem sie anvertraut werden, dem gebt eine erkennbare
          Fahne für die Plänkler. <Demo scena="vse" />
        </p>
        <p>
          Wenn der König in dem Haupthaufen sein will, vor den Fahnen, so stellt
          eine Reihe mit blanken Schwertern und Streitkolben vor ihn, und hinter
          ihnen in die Reihe, wo die Fahne steht. Will er seinen eigenen Haufen
          haben, fünfzig oder hundert Reiter, die ihn beim Haufen bewachen, so
          kann auch das sein. Und ebenso in den anderen zwei Haufen vor dem
          königlichen Haufen sollen zwei Reihen mit blanken Schwertern und
          Streitkolben bei der Fahne stehen, und Fußvolk auf beiden Seiten, wie
          geschrieben steht. Und die Schützen, die vor den Knappen reiten,
          sollen, wenn es zum Zusammenstoß kommt, in den Flankenabteilungen auf
          beiden Seiten neben der Spitze sein; und sie sollen auf die Feinde
          schießen, bevor die Haufen zusammenprallen, und am besten auf die
          Pferde, damit die verwundeten Pferde deren Reihen sprengen. Und wenn
          unsere vorderen Haufen zurückgedrängt oder zerstreut werden, was Gott
          verhüte, soll ihnen gesagt werden, nicht weiter zu laufen als bis zum
          Haupthaufen und sich dort endgültig aufzustellen und neben dem
          Haupthaufen zu tun, was guten Leuten geziemt; und dies soll jedem
          Haufen gesagt werden. Und bei jedem Haupthaufen sollen hinten in den
          Flankenabteilungen zwei Reihen Speerträger und drei Reihen guter
          Schützen stehen. So werden die Haufen, so Gott will, gut gesichert
          sein. <Demo scena="kral" />
        </p>
        <p>
          Lieber König! Hiermit sende ich Eurer Majestät die Schrift über das
          Aufstellen von Formationen. Gott gebe, dass es Eurer Majestät und der
          ganzen böhmischen Krone zur Ehre gereiche. Wenn Ihr viele Leute habt,
          so sollt Ihr sie so aufstellen; und wenn es tausend sind, zwei, drei,
          oder hundert Reiter, zweihundert, hier findet Ihr alles, von hundert
          bis tausend, von tausend bis 40.000.
        </p>
        <p>
          Lieber König! Wenn die Feinde gegen Euch marschieren und die Heere
          einander gegenüberliegen, so werdet Ihr sie, so Gott will,
          folgendermaßen überlisten: Sucht stets einen vorteilhaften Platz,
          lagert Euch an einem Hügel oder wenigstens an einem Hang, sodass die
          Seitenwagen oben auf dem Hügel stehen und das Heer hangabwärts liegt.
          Wenn sie gegen Euch marschieren, empfangt sie tüchtig mit Euren
          Geschützen. Ihr könnt auf sie schießen, aber sie nicht auf Euch; und
          ebenso in einem flachen Tal. Wenn sie zahlreicher sind und Euch
          umgehen wollen, könnt Ihr um den Hügel herum abmarschieren und Euch
          ebenso wie zuvor auf der anderen Seite des Hügels lagern, mit den
          Seitenwagen wieder oben. Wieder könnt Ihr auf sie schießen, aber sie
          nicht auf Euch. Dies tut, so oft es nötig ist. <Demo scena="vrch" />
        </p>
        <p>
          Lieber König! Dies ist das zweite Stück: Wenn Ihr seht, dass ein
          großer Teil des Heeres zum Fouragieren ausgezogen ist, stoßt mit Eurem
          Heer zwischen sie und das feindliche Hauptheer. So können sie einander
          nicht helfen, und Ihr werdet einige von ihnen schlagen - entweder die,
          die den Fourageuren zu Hilfe kommen wollen, oder die, die ins
          Hauptheer zurückkehren wollen. <Demo scena="picovnici" />
        </p>
        <p>
          Lieber König! Noch ein vorteilhaftes Stück, schon das dritte: Wenn sie
          in mehreren Haufen gegen Euch ausrücken, um Euch aufzuspüren, zu
          plänkeln oder gegen Euch Wache zu stehen, so stellt Euch so geheim wie
          möglich hinter einem Hügel oder beim Heerlager mit Euren Haufen auf.
          Sind es tausend, schickt hundert oder zweihundert Reiter gegen sie.
          Sie werden vor den Euren nicht fliehen, denn sie werden sich nicht
          fürchten. Eure Reiter sollen ganz nahe vor ihnen stehen bleiben, als
          wollten sie mit ihnen verhandeln. Wenn sie die Euren verfolgen, führen
          die Euren sie zu Eurem Heer. Wenn sie nicht verfolgen, schickt schnell
          Haufen um Haufen den Euren zu Hilfe. Wenn die Feinde sehen, dass Ihr
          schnell mit Euren Haufen dem Euren zu Hilfe eilt, werden sie fliehen
          und sich umwenden wollen. Und jener Eure Haufen wird ihnen sofort in
          den Rücken fallen, sie schlagen und bedrängen, und Ihr werdet
          unterdessen mit Euren Verstärkungen eintreffen. Und so werdet Ihr sie,
          so Gott will, aufreiben und besiegen. <Demo scena="lest" />
        </p>
        <p>
          Und so gebt jedem kleineren Haufen einen, der ihn führt, und jedem
          Haupthaufen zwei, und diese sollen beherzt sein, um zu führen und vor
          dem Haufen mannhaft zu kämpfen. Wenn die Rottmeister dazu nicht
          taugen, so wählt andere aus den übrigen Haufen. Was die Ordnung der
          Wagen betrifft, so soll man viele davon haben, und wer sie baut, soll
          sie aufstellen; aber der Hauptmann soll befehlen, wo man sie gegen die
          Feinde an vorteilhaften Stellen aufstellt, damit man stets einen
          Vorteil hat. Wenn Heer gegen Heer lagert, soll man auf Hügel und Hänge
          achten, damit man auf die Feinde mit Geschützen schießen kann, sie
          aber nicht auf Euch. Und wenn es Täler in der Ebene gibt, ist es auch
          gut, damit sie nicht das ganze Heer sehen oder beschießen können.
          Achtet stets darauf, dass Ihr eine Seitenreihe über jenem Tal habt,
          sei es gerade oder am Hügel; so können sie sich Euch nicht ohne
          Schaden nähern; denn Ihr könnt auf sie schießen, aber sie nicht auf
          Euch. Wenn sie zahlreicher sind und sich von unten gegen Euch lagern
          wollen, empfangt sie mit Geschützen und lagert Euch sogleich hinter
          dem Hügel, sodass sie wieder nicht auf Euch schießen können, aber Ihr
          auf sie. Achtet aber stets darauf, dass eine Reihe Wagen oben auf dem
          Hügel steht, und dies so oft wie nötig, und die übrigen hinter dem
          Hügel. Und das Fußvolk soll ringsum in den Seitenwagen sein, anderes
          Fußvolk an den Toren, und andere Haufen, Reiterei und Fußvolk, auf dem
          Platz beim König, und von dort aus verstärken, wo es nötig ist. Und
          wenn man 600 Wagen hat und bei jedem Wagen 16 Mann, so sind es 9600
          Mann. Hat man doppelt so viele Wagen, sind es 19.200 Mann.
        </p>
        <p>
          Für jede Wagenreihe gebt einen Vernünftigen, der sie genau führt,
          nicht zu eng und nicht zu weit, und zwei weitere für jede Reihe, die
          mitreiten und befehlen, die Wagen treffsicher zusammenzuhalten. Und
          die Nachhut sollen zwei führen, je einer pro Reihe. Und vorn an den
          Flügeln soll einer von rechts führen und einer von links, damit sie
          aufeinander achten und die Reihen weder verengen noch verbreitern,
          sondern genau treffen, damit das Heer gleichmäßig marschiert. Und an
          jedem vorderen Wagen sollen Fähnlein sein, damit die Wagen gleichmäßig
          fahren. Und wenn der Weg uneben ist und die Wagen über Schluchten,
          Bäche, Wälder fahren müssen, sollen aus jeder Reihe fünf bis zehn
          Leute mit Hacken, Schaufeln und Äxten vorangehen, um sogleich Wege
          anzulegen, damit die Wagen nicht aufgehalten werden; wo der Weg
          schlechter ist, mehr Leute. Und einer soll ihnen täglich Bereitschaft
          befehlen und sich merken oder aufschreiben, wer an jenem Tag dran war,
          damit er am nächsten Tag anderen befehlen kann; so wird einem
          Gerechtigkeit widerfahren wie dem anderen. Und auf dem Marsch sollen
          alle Reiter und Fußsoldaten, die nicht in den Seitenwagen sind, in
          drei Gruppen geteilt werden: die ersten marschieren einen Tag voraus,
          die zweiten am zweiten Tag und die dritten am dritten Tag. Und so soll
          es stets sein; es sei denn, der Feind ist nahe, dann soll man
          marschieren, wie man sich zur Schlacht aufstellt, wie oben geschrieben
          steht. Und wenn es nötig ist, haltet die Geschütze außen neben den
          Seitenwagen auf beiden Seiten des Heeres, mehrere Haufnitzen, und
          eigene Pferde dazu, damit man die Geschütze hierhin und dorthin
          bewegen und aufstellen kann, wo sie gebraucht werden. Und auf den
          Seitenwagen sollen auf jedem zwei Hakenbüchsen sein, damit die Feinde
          nicht nahekommen können.
        </p>
        <p>
          Die Reiterhaufen sollen auf dem Platz marschieren, wie sie aufgestellt
          wurden; und einige übrige Haufen sollen innen neben den Seitenwagen
          marschieren, damit man sie seitlich hinauslassen und wieder in die
          Reihen zurückführen kann.
        </p>
        <p>
          Wenn Ihr ohne Wagen in die Schlacht zieht und genug Fußvolk habt, so
          umgebt den Haufen vor dem Haupthaufen damit, und den Haupthaufen
          ebenso, aber die anderen nicht, sondern sie sollen in der angeordneten
          Aufstellung vorwärts marschieren. <Demo scena="bezvozu" />
        </p>
        <p>
          Wenn ein großes Heer marschiert, lasst 200 Reiter vorausreiten, damit
          sie fouragieren, Wache halten und nach dem Feind Ausschau halten.
          Hinter ihnen lasst 250 Reiter als Plänkler, dann 500 als Verstärkung,
          dahinter tausend, und danach zweitausend, und so weiter einen Haufen
          nach dem anderen, wie oben geschrieben steht.
        </p>
        <p>
          Ist Euer Heer größer, vergrößert Eure Haufen; ist es kleiner,
          verkleinert sie. <Demo scena="tazeni" /> Und wenn die Schweizer oder
          Deutschen ihre Fußvolk-Reihen schließen, lasst sie stehen - sie werden
          niemanden besiegen, wenn sie an einem Ort stehen bleiben. Greift stets
          zuerst die Reiter an, wenn Ihr stärker seid, und Ihr werdet sehen,
          dass Ihr sie vom Fußvolk trennt und, so Gott will, sie schlagt und
          brecht. Dann richtet die Geschütze auf das Fußvolk und verfahrt mit
          ihm, wie Ihr wollt. <Demo scena="tazeni" /> Und wenn sie Euch in
          Gräben erwarten, lagert Euer Heer neben ihnen - nicht zu nahe, damit
          Euch ihre Geschütze nicht schaden. Und wenn sie fouragieren gehen oder
          ihren Platz verlassen, seid auf der Hut und greift sie beim Aufbruch
          an, und so Gott will, wird es gut ausgehen, und Ihr werdet siegen und
          sie zerstreuen. Amen, so Gott will, wird es geschehen.
        </p>
        <p>
          Und wenn Ihr in die Schlacht zieht, kniet nieder und bittet den lieben
          Herrn Gott, dass Er Euch zum Siege verhelfen möge. Und so wird es, so
          Gott will, geschehen.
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
        <h3>Was die Aufstellung des Fußvolks ohne Wagen betrifft.</h3>
        <p>
          Wenn du hundert Fußsoldaten aufstellen sollst, setze zuerst sechs
          Pavesenträger mit Handbüchsen oder Armbrüsten an die Flanken. Dann
          stelle drei Pavesenträger an die Spitze und drei Hellebardiere hinter
          sie. Dahinter sieben Pavesenträger, im Abstand einer Stube. Hinter
          diesen wiederum die Hellebardiere, und hinter ihnen sollen die langen
          Fahnenstangen über die Pavesen geneigt werden, damit die Reiterei
          nicht unversehrt an sie herankommt. Auf die gleiche Weise stelle
          dreihundert oder vierhundert Fußsoldaten auf. <Demo scena="pesi100" />{' '}
          Fünfhundert auf die gleiche Art: setze 20 Fußsoldaten mit Handbüchsen
          oder Armbrüsten an die Flanken, 10 Pavesenträger vor den Haupthaufen
          und 10 Hellebardiere hinter sie, und 15 Pavesenträger dahinter im
          Abstand einer Stube und ebenso viele Hellebardiere oder Speerträger
          hinter ihnen, und die blanken Fahnenstangen ohne Fahnen sollen
          ebenfalls über die Pavesen geneigt und fest im Boden verankert werden,
          damit sie bei einem Reiterangriff die Pferde abwehren können. Doch
          soll das Fußvolk nicht im Vormarsch gegen die Reiterei kämpfen,
          sondern sich festsetzen, damit die Reiterei sich an ihnen bricht und
          sie fest stehen können. Und wenn die Reiterei sie nicht mehr brechen
          kann, erst dann in Formation gegen sie vorrücken, bis die Reiter
          fliehen. Und die übrigen Pavesenträger sollen sich so gut es geht von
          den Seiten decken. Und wenn die Reiter nicht mehr angreifen können und
          fliehen, erst dann ihnen nachsetzen. Und jene Schützen hinter den
          Pavesenträgern sollen auf die Pferde der Reiter schießen, vor und nach
          dem Zusammenstoß. Und je mehr Fußvolk da ist, desto mehr setzt an die
          Flanken, auf dieselbe Weise wie oben beschrieben.{' '}
          <Demo scena="pesi500" />
        </p>
        <p>
          Wenn du Fußvolk mit Reiterei hast, dann stelle es auf jeder Seite des
          Reiterhaufens auf die gleiche Weise auf. <Demo scena="pesijizda" />{' '}
          Wenn du willst, kannst du es auch in die Mitte der Reiterei setzen,
          sodass auf jeder Seite ein Reiterhaufen steht und das Fußvolk in der
          Mitte. Und vor ihnen zwei Reihen berittener Schützen, jene, die an den
          Flanken der Reiterei stehen sollen, um das Fußvolk zu verdecken. Und
          wenn es zum Zusammenstoß kommt, sollen die Reiter vor dem Fußvolk
          vorstoßen und auf den Feind schießen. So wird das Fußvolk aufgedeckt;
          und so sollen Reiterei und Fußvolk Stellung beziehen, und wenn der
          Zusammenstoß bevorsteht, soll das Fußvolk vor die Reiterei treten und
          auf die Feinde schlagen und schießen. Und die Reiter sollen von beiden
          Seiten ebenfalls gegen den Feind vorrücken; denn das Fußvolk wird
          deren Reihen sprengen, und in diesem Moment soll die schwere Reiterei
          von beiden Seiten angreifen. <Demo scena="pesimezi" />
        </p>
        <p>
          Und wenn ihr keine vernünftigen Hauptleute dafür habt, stellt selbst
          auf, oder befehlt es irgendeinem Vernünftigen. Und wenn ihr diese
          Schrift habt, wird jeder, der sie liest, es können. Und das ist alles
          zu diesen Formationen, und so Gott will, wird es Euch zum Guten
          gereichen. Und wenn die Formationen so aufgestellt sind, wie hier
          geschrieben steht, so werdet Ihr sehen, so Gott will, dass nichts
          gegen Euch bestehen wird.
        </p>
        <p>
          Wenn Eure Majestät mit einem großen Heer auszieht, wie es einem
          mächtigen Herrn geziemt, so habt ein kleines Heer dabei, und in diesem
          Heer habt Eure großen Belagerungsgeschütze, vier oder fünf
          Feldgeschütze, Srubnice-Geschütze, Haufnitzen, Tarasnice-Geschütze und
          alles, was man dafür braucht. Und nicht weniger als hundert Wagen
          dafür, und weitere hundert Wagen für andere Bedürfnisse, nämlich
          Pulver, Hakenbüchsen, Brandpfeile und Brandkugeln, Leitern, Äxte,
          Hacken, Spaten, damit man Körbe füllen, Gräben ausheben und Wege für
          die Geschütze und das Heer anlegen kann. Und fügt dem vier oder sechs
          Reihen Wagen hinzu, und bei diesen Wagen fünf- oder sechstausend
          Fußsoldaten. Und diesem kleinen Heer gebt einen Hauptmann, der diese
          Dinge versteht, damit sie geordnet marschieren, und für die Geschütze
          einen anderen, der sie aufstellt, wo es nötig ist, und sie wieder
          einzieht, wenn die Zeit gekommen ist. Und dieses kleine Heer soll
          vorausmarschieren, und die Hauptleute sollen darauf achten, dass sie
          sich durch die Vorstädte dem Stadttore nähern. Und sogleich sollen sie
          die Geschütze aufstellen und in Position bringen, wo sie gegen die
          Mauern schießen können, und sogleich das Feuer eröffnen, noch bevor
          das große Heer hinter ihnen lagert, und die Fußtruppen sollen bereit
          zum Sturm stehen, sobald die Mauer einstürzt, damit die Verteidiger
          die Stadt nicht verbarrikadieren können, und mit Gott sogleich zum
          Sturm antreten. So werdet Ihr, so Gott will, siegen, bevor sie die
          Verteidigung organisieren. Denn wenn Ihr nur aus den Geschützen
          schössen und nicht sogleich angriffet, würden sie sich über Nacht
          verbarrikadieren und die Barrikaden vielleicht stärker machen als die
          ursprüngliche Mauer. Und lasst stets einige Haufen beim Heerlager bei
          den Wagen, und andere sollen über den angreifenden Einheiten stehen,
          falls die Feinde zu Fuß oder zu Pferd aus der Stadt einen Ausfall
          gegen die Sturmtruppen oder die Wagen machen, damit jene Haufen sie
          daran hindern. Und wenn Ihr, so Gott will, Euren Sturm so aufstellt,
          werdet Ihr sehen, dass Ihr alles erobert und nichts gegen Euch
          bestehen wird. Und so wird es, so Gott will, geschehen. Amen.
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
        <h3>Eine andere Art der Wagenaufstellung</h3>
        <p>
          Wenn es für Euch nötig sein sollte, gegen Eure Feinde zu kämpfen, so
          lasst die Vorbereitungen treffen und die Schlachtordnung
          folgendermaßen aufstellen: auf tausend Wagen sollen 20.000 bewaffnete
          Männer kommen.
        </p>
        <p>
          Es sollen anderthalbmal so viele Wagen in den Seitenreihen wie in den
          mittleren Reihen sein, damit sowohl die Vorder- als auch die Rückseite
          geschlossen werden können.
        </p>
        <p>
          Acht auffällige und deutliche Fahnen, am besten schwarze und weiße,
          sind dafür vorgesehen. Eine Fahne soll am vorderen Wagen auf der
          rechten Seite stehen und die andere ebenso am vorderen Wagen auf der
          linken Seite. Und dies deshalb, damit derjenige, der die rechte oder
          linke Reihe führt, auf die Fahne des anderen blickt, sodass der
          Abstand zwischen den Wagen nicht zu eng wird und die Leute nicht aus
          den Reihen gedrängt werden, und auch zum Schließen der Wagen, damit
          sie aufeinander achten und die Wagen gerade schließen.
        </p>
        <p>
          Die nächsten zwei Fahnen sollen in der Mitte der Wagen stehen, wo der
          Platz für die Pferde angelegt wird, eine auf jeder Seitenreihe, damit
          die Leute nach der Flucht der Feinde zu ihren Wagen finden können.
          Dies - wo jeder hingehört - soll den Leuten vor der Schlacht
          mitgeteilt werden.
        </p>
        <p>
          Wiederum zwei andere Fahnen sollen auf der äußersten Reihe stehen,
          eine auf der rechten Seite und die andere auf der äußersten Reihe auf
          der linken Seite, und zwar auf dem hintersten Wagen, damit man sieht,
          welche Wagen zum Schließen hinten stehen bleiben und in welcher Reihe
          man heranrücken muss, um das Heck gerade zu schließen.
        </p>
        <p>
          Die verbleibenden zwei Fahnen sollen auf den Seitenwagen stehen, die
          hinten zum Schließen zurückgelassen werden, damit man schnell zu den
          Wagen gelangt, die zum Schließen der Wand dienen.
        </p>
        <p>
          Von diesen tausend Wagen sollen für die rechte und linke Seite die
          besten Wagen mit festem Aufbau ausgewählt werden, und vor der Schlacht
          sollen alle Planen von ihnen entfernt werden. In jedem Wagen sollen
          vier Pferde eingespannt sein und nicht mehr. Auf diese Pferde sollen
          unerschrockene Fahrer mit Helmen und Pavesen gesetzt werden. Für jeden
          Wagen soll ein zweiter Fahrer eingeteilt werden, der im Falle des
          Todes des ersten aufsatteln kann. Und bei je zehn Wagen in den
          Seitenreihen soll ein Zehner sein, der befiehlt, die Lücken zu füllen.
        </p>
        <p>
          Was auf der rechten und linken Seite sein wird: an den Seitenreihen
          soll eine Schutzwand mit Stütze und Schießscharte sein (&bdquo;taras s
          berlú a děrú&ldquo;), und unter jedem Wagen soll ein Brett hängen,
          damit weder Leute noch Pferde verwundet werden können. Für jeden Wagen
          sollen zwei Handbüchsen, zwei Pfund Pulver, ein Schock (60 Stück)
          Kugeln und zwei Schock Pfeile, zwei eiserne Dreschflegel und zwei
          eiserne Hakenspeere eingeteilt werden.
        </p>
        <p>
          An jeden Wagen soll der Trog, aus dem die Pferde gefüttert werden, der
          Länge nach angebunden und mit Steinen gefüllt werden, damit man sie
          über die Wagen werfen kann, wenn sich die Feinde an die Wagen drängen.
        </p>
        <p>
          An die vorderen Wagen mindestens zehn Haufnitzen; je mehr, desto
          besser. An die hinteren Wagen mindestens vier Haufnitzen; je mehr,
          desto besser.
        </p>
        <p>
          Auf jeder Seite in den Seitenreihen je vier Haufnitzen. Das ist genau
          richtig.
        </p>
        <p>
          Vor jeder Wagenreihe, gleich wie viele es sind, sollen zwanzig
          Fußsoldaten mit Hacken, Schaufeln und Äxten stehen, um die Wege
          auszubessern und zu ebnen.
        </p>
        <p>
          Dann sollen die Bewaffneten folgendermaßen in die Wagen eingeteilt
          werden: alle Reiter sollen absitzen, die Sporen abnehmen, die
          Reitstiefel ausziehen und sich leicht in ihre Rüstung kleiden. Und
          ihre Pferde sollen auf den Platz in der Mitte der Wagen geführt
          werden, zu den oben genannten Fahnen, und dort sollen sie von den
          Unbewaffneten und den Jungen gehalten werden.
        </p>
        <p>
          So sollen die Bewaffneten in die Wagen eingeteilt werden: so viele du
          vorn aufstellst, die gleiche Anzahl stelle auch hinten auf, denn falls
          der Feind plötzlich mit Reiterei im Rücken angreift.
        </p>
        <p>
          Dann auf der rechten und linken Seite in den Seitenreihen sollen
          Haufen von je hundert Bewaffneten gebildet und hinter diese Reihen
          gestellt werden, um die Wagen wie Mauern zu verteidigen.
        </p>
        <p>
          Dann sollen zwei Haufen zurückgehalten und gebildet werden, jeder mit
          seinem eigenen Hauptmann und einer Fahne oder einem Fähnlein. Diese
          zwei Haufen sollen auf den Platz geführt werden, wo die Pferde stehen.
          Wenn die Lage vorn schwierig wird, soll ein Haufen verstärken; und
          wenn der Feind den Rücken angreift, soll der zweite Haufen das Heck
          verstärken. <Demo scena="hradba" />
        </p>
        <p>
          Wenn du in die Schlacht ziehst, nutze folgenden Vorteil, auch wenn du
          ein, zwei oder drei Tage nicht kämpfen solltest: der Wind soll auf sie
          wehen; denn der Lärm, das Geschrei, der Rauch der Geschütze, alles
          geht auf sie zu, und so wird Furcht über sie kommen. Und achte stets
          auf den Vorteil, auf einer Seite Schluchten, Sümpfe oder Gräben zu
          haben. Wenn es dazu käme, dass du nicht mit ihnen kämpfst, lagere dich
          eine Viertel- oder eine halbe Meile von ihnen entfernt, befiehl deinen
          Leuten heimlich und stelle sie auf; befiehl, dass jeder bei seinem
          Wagen ein so großes Feuer wie möglich mache. Rücke mit den Einheiten
          auf sie vor und entsende eine starke Kavallerievorhut, damit sie nicht
          sehen, dass du mit den Wagen auf sie zuziehst. Und sollte es
          geschehen, dass sie zwanzig gegen einen haben, werden sie nicht
          wissen, was sie tun sollen.
        </p>
      </Col>
    </Row>
  </>
)
