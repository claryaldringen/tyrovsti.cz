import { Col, Row } from 'reactstrap'
import React from 'react'
import Link from 'next/link'
import { Qt } from '../../../Quote/Qt'
import { Cit } from '../../../Citation'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const MobilizacniPlanKurfirstaAlbrechta1477 = () => (
  <>
    <Row>
      <Col>
        <div
          className="anchor"
          id="mobilizacni-plan-kurfirsta-albrechta-1477"
        />
        <div
          className="anchor"
          id="instrukce-markrabi-albrechta-o-sikovani-vozu"
        />
        <h4>
          Mobilizační plán kurfiřta Albrechta z roku 1477
          <OdkazNaClanek id="mobilizacni-plan-kurfirsta-albrechta-1477" />
        </h4>
        <p>
          Dokument je písemná odpověď kurfiřta Albrechta Achilla Braniborského
          poselstvu, které za ním koncem roku 1477 přišlo z Braniborska do
          Frank. Vyslal ho kurfiřtův syn markrabě Jan, který za otce od roku
          1473 spravoval Braniborsko jako místodržící a válčil s vévodou Janem
          Zaháňským o dědictví své sestry Barbory, vdovy po hlohovském vévodovi
          Jindřichovi XI. (viz{' '}
          <Link href="/prehled-vojenskych-akci/hlohovsky-dedicky-spor">
            Hlohovský dědický spor
          </Link>
          ). Válka se pro Braniborské nevyvíjela dobře a poselstvo – biskup
          Arnold Braniborský, opat Gallus z Lehnína, rytíř Mikuláš Pfuel,
          Baltazar ze Schlieben, braniborský radní Valentin Görzke a radní z
          Berlína – mělo kurfiřta požádat, aby přišel osobně.
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=10"
          />
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=11"
          />
        </p>
        <p>
          Po úvodu, ve kterém kurfiřt shrnuje dosavadní průběh sporu, následují
          stručné pokyny ke všemu, co bylo pro tažení třeba připravit: peníze,
          zásoby a válečné potřeby, počty vozů, jízdy a pěších včetně podílů
          spojenců, výzbroj pěších a výbava vozů, obrana hranic do příchodu
          kurfiřta, strava a nakonec bitevní řád. Vydavatelé proto dokument
          nazvali mobilizačním plánem pro tažení roku 1478.
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=7"
          />{' '}
          Kurfiřt přijel do Berlína koncem června 1478 a s vojskem, které
          sebral, odrazil nejprve Pomořany a potom vévodu Jana.
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=11"
          />
        </p>
        <p>
          Dokument se dochoval v pruském Tajném státním archivu v Berlíně a celý
          ho poprvé vydal roku 1884 Velký generální štáb. Nadpis mu podle
          vydavatelů připsal kancelářský úředník až v polovině 17. století.
          Kurfiřt text nepsal vlastní rukou, vystřídali se v něm čtyři písaři;
          vznikl nejspíš v Ansbachu a je psán franským nářečím. Vydavatelé
          zachovali pravopis originálu, doplnili jen interpunkci a vedle
          originálu otiskli převod do tehdejší němčiny.
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=12"
          />
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=13"
          />{' '}
          Poslední část od nadpisu{' '}
          <i>Ordenung vnd anschlagk Eines Herzoges vnd felt schlan</i> napsala
          nová ruka. Oslovuje kurfiřta a pisatel se v ní odvolává na vlastní
          zkušenost. Vydavatelé předpokládají, že jde o pokyny sepsané na
          kurfiřtův rozkaz, které kurfiřt schválil a které pak byly připojeny k
          ostatnímu textu.
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=27"
          />
        </p>
        <p>
          Dřív z dokumentu otiskl ukázky Max Jähns
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:2a1d4620-d125-4949-af67-612a2c5573ed"
          />{' '}
          a jeho znění se podle vydavatelů edice z roku 1884 od originálu v
          podrobnostech liší.
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=35"
          />{' '}
          Toman od Jähnse převzal jen pasáže o vozech a o vozové hradbě na
          pochodu, tu druhou pod nadpisem <i>Ordenung eines heerzoges</i>.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:1a5fff7e-12a4-4ef8-9374-71fcfbdf16cd"
          />{' '}
          Zde je celý text podle edice z roku 1884, vlevo původní znění, vpravo
          překlad; nadpisy oddílů jsou z originálu. Pasáže, které otiskl Toman,
          přeložila PhDr. Zdeňka Kopková. Kde je edice z roku 1884 úplnější nebo
          se od Tomana liší, je její překlad doplněn.
        </p>
        <p>
          Poznámky k překladu: <Cit>Trabanten</Cit> jsou podle vydavatelů pěší,
          nikdy jízda; byli vyzbrojeni puškami, kušemi nebo kopími.
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=35"
          />{' '}
          <Cit>Basesen</Cit> byly podlouhlé štíty na šířku muže, dole s bodcem k
          zaražení do země, <Cit>setz tartschen</Cit> ještě větší štíty na výšku
          muže a na šířku dvou; překládám je jako pavézy a stavěcí pavézy.{' '}
          <Cit>Täglicher krieg</Cit>, každodenní válka, je podle vydavatelů
          ochrana ohrožené hranice před nepřátelskými nájezdy.
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=37"
          />{' '}
          Vozovou hradbou (<Cit>wagenburg</Cit>) se v textu myslí všechny vozy
          vojska, ať stojí v hradbě, nebo jsou na pochodu; <Cit>zeil</Cit> je
          řada vozů a <Cit>platz</Cit> plac, prostor mezi řadami.{' '}
          <Cit>Spieß</Cit> (kopí) znamená zbraň i jezdce s kopím jako počítací
          jednotku: hlavní korouhev o 700 kopích má podle vydavatelů 700 koní.
          Korouhev předvoje (<Cit>Rennbanner</Cit>) tvoří první ze tří šiků
          jízdy, korouhev sv. Jiří druhý a hlavní korouhev třetí.
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=38"
          />{' '}
          <Cit>Vorlorn schucczen</Cit> a <Cit>vorlorn spysser</Cit> jsou podle
          vydavatelů jednotlivě bojující střelci a kopiníci po stranách šiku;
          překládám je slovem stracenci, které užívá i Václav Vlček z Čenova.
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=28"
          />{' '}
          <Cit>Telitz</Cit> je podle vydavatelů zbraň, jejíž podoba není známa,
          nejspíš nůž podobný dýce; nechávám ji nepřeloženou.
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=29"
          />{' '}
          Míry <Cit>fuder</Cit>, <Cit>Simer</Cit> a <Cit>wißpel</Cit> nechávám v
          původní podobě, <Cit>Simer</Cit> je podle vydavatelů dutá míra.
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=26"
          />
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>
          Präparatoria zum Feldzug Churfürst Alberti wider Herzog Hansen von
          Sagan.
        </h5>
        <p>
          Vnnser Marggrave Albrechts etc. antwort vnd einfurung des Handels vff
          Vnser Rete vnd lieb getrewen, des Bischoffs von Brandemburg, des Abts
          von Lehnyn, Nyckel Pfuls ritters, Baltassers von Slieben, vnnd der
          zweyer Ratsfrund von Brandemburg vnnd Berlin, von vnsers Sons
          Marggraue Johannsen, Auch prelaten, hern mannen vnd Stet wegen, itzund
          an Vns gescheen, ist wie hernachuolget.
        </p>
      </Col>
      <Col md={6}>
        <h5>
          Přípravy k tažení kurfiřta Albrechta proti vévodovi Janovi Zaháňskému
        </h5>
        <p>
          Naše, markraběte Albrechta atd., odpověď a výklad věci, kterou nám
          nyní jménem našeho syna markraběte Jana a také prelátů, pánů, manů a
          měst přednesli naši radové a milí věrní, biskup braniborský, opat z
          Lehnína, rytíř Mikuláš Pfuel, Baltazar ze Schlieben a dva radní z
          Braniborska a Berlína, zní takto.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          Item Vnnser Son Marggraue Johanns hat hieuor Vrsprunglich zu Vns
          geschickt, vnd vns berichten lassenn, das sein lieb prelatenn hern
          mannen vnd Stet vff einem Landtag zu Berlin gehabt, vnd sie rats
          gefraget habe, wie er sich In vnnser dochter sach halten soll, die
          haben gerattenn Er solle sein schwester nit Verlassenn, Hab er sie
          daruff gebeten hilff vnd rats, haben sie Im Hilff Zugesagt, vnd
          gerattenn, es sej besser sie hencken Ire pferd an ander lewt Zewn,
          dann ander lewt Ire pferd an Ire Zewn hencken solltenn, vnd vns rats
          gefraget, Haben wir gesagt man kond vnnser dochter nit Verlassenn,
          nachdem es so weit kommen sei, vnd man soll schicken, zu der Ko. wird
          gein Beheim, vnd dieselben, sein wird ersuchenn, zu den dingen zuthun
          vnd sich hilff erbieten, damit die purd vff dem Konig als ein Haubtman
          gieng, vnd nicht vff vns, anders dann als einen helffer,
        </p>
      </Col>
      <Col md={6}>
        <p>
          Item náš syn markrabě Jan k nám předtím poslal a dal nám oznámit, že
          svolal své preláty, pány, many a města na zemský sněm do Berlína a
          ptal se jich na radu, jak se má zachovat ve věci naší dcery. Ti mu
          poradili, aby svou sestru neopouštěl. Když je pak požádal o pomoc a
          radu, slíbili mu pomoc a radili, že je lepší, aby oni uvazovali své
          koně k cizím plotům, než aby cizí lidé uvazovali své koně k jejich
          plotům. A když se ptali na radu nás, odpověděli jsme, že naši dceru
          nelze opustit, když už to došlo tak daleko, a že se má poslat ke
          královské Milosti do Čech a požádat ji, aby se věci ujala a nabídla
          pomoc, aby břemeno leželo na králi jako na hejtmanovi, a ne na nás,
          leda jako na pomocníkovi.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          Solches ist gescheen, vnd als man die Ko. wird hat ersucht, ist sein
          antwort gewest, Er wolle zu der Ko. M. ziehenn, vnd vor sein
          widerkunfft weder kriegen oder rechtenn, Wollenn wir aber kriegen oder
          rechtenn, wolle er Uns getrewe hilff vnd beistandt thon, nach laut der
          eynung, daruff habenn wir gerattenn, man soll sich Krossenn, die Weil
          man sichs vnderfangenn hab, mit hilff prelaten hern, mannen vnd stet
          bewaren, Vnd ob man dafur ziehen wölt, das entschütten, dann der Krieg
          stund dieselbenn zeit nit anders, dann vff den von Crossenn, sie zu
          dringenn zu huldigung dem hertzogen zuthun, die andern hetten es alle
          gethan, vnschedlich vnnser dochter an Ir gerechtigkeit, In des hat
          sich begebenn, das die land des merern teils vmbgeschlagenn sind, vnd
          die von der freyenstat das Sloss daselbst haben helffen sturmen, das
          Von Vnser dochter wegen besetzt was, sannde vnnser Son marggraue
          Johanns als er Vns bericht hat, an rat, der, so die Zeit bey Im warn,
          die zu entschütten, vnd In zu hilff zu komen, mit der eyl, als vns
          nicht vnbillich bedunckt, nach gestalt der sach, vff die Zeit, daraus
          ist der Krieg erwachssenn, vnd In friden gestalt, In solchem friden zu
          Cotbus tag zu besuchenn, das vnser son gethan habenn wollt, vnd hat
          mitsambt vns den Konig zu Beheim getrewlich ersuchet, solchen tag auch
          mit besuchenn zulassenn,
        </p>
      </Col>
      <Col md={6}>
        <p>
          To se stalo, a když byl král požádán, odpověděl, že chce jet ke
          královskému majestátu a před svým návratem nebude válčit ani se
          soudit; budeme-li však válčit nebo se soudit my, poskytne nám věrnou
          pomoc a podporu podle znění úmluvy. Nato jsme poradili, aby se Krosno,
          když už se ho ujali, s pomocí prelátů, pánů, manů a měst ubránilo, a
          kdyby proti němu někdo táhl, aby se vysvobodilo z obležení; neboť
          válka se tehdy netýkala ničeho jiného než Krosenských, které chtěl
          vévoda donutit, aby mu holdovali – všichni ostatní to už udělali, bez
          újmy na právech naší dcery. Mezitím se stalo, že země z větší části
          odpadly a měšťané z Freystadtu (Kożuchów) pomohli dobývat tamní hrad,
          který byl obsazen jménem naší dcery. Náš syn markrabě Jan, jak nám
          oznámil, poslal na pomoc ty, kdo byli tehdy u něho, aby hrad
          vysvobodili a přišli mu na pomoc, a to ve spěchu, což se nám podle
          tehdejších okolností nezdá nepřiměřené. Z toho vznikla válka a bylo
          uzavřeno příměří a za tohoto příměří se měl konat sjezd v Chotěbuzi,
          na který chtěl náš syn jet, a spolu s námi věrně žádal krále českého,
          aby sjezd také obeslal.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          In des, hat Hertzog Hanns den frid geprochenn, vnnd vnnser Dochter
          noch zwey Sloss vnnd Stet trewlich gemacht, hat die eingenommen, Vnd
          ist vnnsers sonns Vnnd vnnsers lannd veind worden, die im friden
          beschediget, auch treffenlich nach vnnsern stetten vnd Slossen
          gestanndenn, Vnnd noch teglich tut, vnd die beschedigt, wo er kan,
        </p>
      </Col>
      <Col md={6}>
        <p>
          Mezitím vévoda Jan příměří porušil, odvrátil od naší dcery ještě dva
          hrady a města a obsadil je a stal se nepřítelem našeho syna a našich
          zemí, škodil jim za příměří, také usilovně šel po našich městech a
          hradech a dělá to dosud denně a škodí jim, kde může.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          Daruff seitt ir zu vnns geschickt, von vnnsen Son vnnd tochter, auch
          von prelaten herrnn mann vnd Stett wegen, vnnd habt ewr werbung an
          Vnns gethan, Vnnd vnns vnndertenigclich gebetten, vnd ersucht, nachdem
          vnnser Son und tochter vnnd die lannd vnns gewanndt sind, vnns
          personlich hinein zufugen, zu hellffen, zu ratten vnnd furtzunemenn,
          des kriegs halb dort Inn gegen Hertzog Johannsen mit antzaigung
          sorgueltigkeit der hillff des Königs von Hungern, auch mit seinen
          Innhabenden lannden, an dem ordt, nemlich die Slesy, die sechs stett
          vnnd das lannd zu lawsitz, der sie sich entsitzen, das sie vonn des
          Konigs wegen in die hillff kommen müsten, vnnd wie wol wir mainen das
          Hertzog Johanns den krieg die lenng nit vermoge, auch die
          vorbestimbten angetzaigten lannd villeicht sich nit allweg von hertzog
          Johannsen wegen, ernstlich angreiffenn, oder verderben wollen lassen,
          So sein doch die lanndtleuft des Konigs von Hungern, das er mit den
          solldnern krieget, die möcht er hertzog Hannsen zuschicken, oder das
          gellt, darumb er sie bestellet, So sey es auch vnns vnd den lannden
          swer Denn was wir verlüren, das were verlorn. Was wir gewynnen
          vermeint villeicht der Konig von Beheim es wer sein oder gehordte zu
          der Cron, sollt man dann Vnnsre tochter verlassen, nach dem man In die
          sach komen ist, were auch swer So sey auch hertzog Hanns Vnnsers Sons
          vnd vnnser lannd veind, das man sich gleichwol sein weren, vnnd krigen
          müst, mit den vorangetzaigten, als die lenng zu besorgen ist, Wo man
          sich nit recht darzu schicke, des bittet ir hillff vnnd rats.
        </p>
      </Col>
      <Col md={6}>
        <p>
          Nato jste byli k nám vysláni jménem našeho syna a dcery a také
          prelátů, pánů, manů a měst, přednesli jste nám své poselství a poddaně
          nás prosili a žádali, protože náš syn a dcera i ty země jsou nám
          blízké, abychom se tam osobně vypravili, pomohli, poradili a ujali se
          války proti vévodovi Janovi. Přitom jste ukázali obavu z pomoci
          uherského krále a jeho zemí, které v tom kraji drží, totiž Slezska,
          Šesti měst a Lužice, jichž se obávají, že by z královy vůle musely
          přijít na pomoc. A ačkoli soudíme, že vévoda Jan válku dlouho nevydrží
          a že výše jmenované země se kvůli vévodovi Janovi nejspíš nedají vždy
          vážně napadat nebo hubit, je přece zvykem uherského krále, že válčí se
          žoldnéři, a ty by mohl vévodovi Janovi poslat, nebo peníze, za které
          je najímá. Proto je to těžké i pro nás a naše země, neboť co bychom
          ztratili, bylo by ztraceno, a o tom, co bychom získali, by si snad
          král český myslel, že je jeho nebo že patří ke koruně. Opustit naši
          dceru, když už jsme se do věci vložili, by však bylo také těžké.
          Vévoda Jan je také nepřítelem našeho syna a našich zemí, takže je
          stejně třeba se mu bránit a válčit s výše uvedenými, a je se čeho
          obávat nadlouho, nepřipraví-li se na to člověk pořádně. Proto prosíte
          o pomoc a radu.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          Daruff ist vnnser anttvordt, Als Hernachuolgt, Wir sein willig, Wiewol
          mit vnstatten, mit vnnser selbst leib zu früen Wettertagen persönlich
          zu kommen, mit sechs hunndert geraisigen pferden, dann ye ee man den
          zug zu Wettertagen angeheben mag, ye lennger man die Ding mit gots
          hillff zuarbeiten hat, zu loblichen ennd zubringen, Vff das man des
          teglichen kriegs darnach mit der hillff gots dester ee mog vbrig sein,
          so man ein loblich richtigung erlanngt, doch allso das man sich dort
          Inn mit costen zewg Wagenburg vnnd lewtten dartzu schick, das
          hoffenlich sey den veinden ein tröstlicher widerstand zuthon.
        </p>
      </Col>
      <Col md={6}>
        <p>
          Naše odpověď na to je tato: Jsme ochotni, ač nám to nepřichází vhod,
          přijít osobně, vlastním tělem, časně zjara se šesti sty jízdními
          koňmi, neboť čím dříve zjara lze tažení začít, tím déle se dá s boží
          pomocí na věcech pracovat a přivést je k chvályhodnému konci, abychom
          pak s boží pomocí byli tím dříve zbaveni každodenní války, až
          dosáhneme chvályhodného narovnání; ale tak, aby se tam připravili
          zásobami, válečnými potřebami, vozovou hradbou a lidmi, aby byla
          naděje úspěšně se nepřátelům postavit na odpor.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Bestellung des costenn vnd Zeugs.</h5>
        <p>
          Item das man bestell für xxx<sup>m</sup> guldin costen vnd zeug vff
          das myndst, iij<sup>c</sup> Zennttner puluers vnd souil Stein als
          notturft ist zu dem großen Zeug.
        </p>
        <p>
          Dartzu wollen wir hellffen vnnd rattenn, vnnd die hellft der xxx
          <sup>m</sup> guldin vorangetzaigt mit vnns bringen, vnnd die auff die
          vj<sup>m</sup> guldin die wir hinaus gelihen haben, dargeben, das es
          die hellft eruollet, allso das die anndern xv<sup>m</sup> guldin
          mitsambt den vj<sup>m</sup> guldin die wir vor dargelihen haben, auch
          vorhannden sind, oder dafur cost, vnnd Zeug, vnnd das man das nit
          angreiff oder nichtz dauon nem, annders dann das man es gebrauch zum
          herzug, Vff die, die vnnser son vnnd wir verlegen mussen, Getrawenn
          wir es sollen wol dauon x<sup>m</sup> guldin werdt überbleibenn, ob es
          sich lenngen wurd, das man solichs nach dem herzug zu teglichem krieg
          gebrauchen mocht, So wollen wir noch v<sup>m</sup> guldin mitbringen
          zu zubuß der vnnsren, die wir mitbringen auch aus vnd ein unns
          zuuerzeren, Man bringe dort Inn auch funftausend guldin zu zubuß in
          das Velld, Getrawen wir so man den costen hab man bedörff im Velld
          nicht vil zubuß, Was sein dann vberbleibt, hat man auch zu dem
          teglichen krieg, Solichs trift sich alles in einer Somm xl<sup>m</sup>{' '}
          guldin, Vnns hie aus xx<sup>m</sup> guldin, vnnd dort Inn xx
          <sup>m</sup> guldin, Wollen wir yeden getrawen haben, es sollen vff
          das myndst xv<sup>m</sup> guldin vberbleiben, nemlich x<sup>m</sup>{' '}
          guldin an fruchten, vnd v<sup>m</sup> guldin an gellt, die man hienach
          ob es not tut da got vor sey, zu den teglichen krieg zugebrauchn hat,
          wo man das annders recht vnnd ordenlich bestellt, damit vmbget, vnnd
          außgibt.
        </p>
      </Col>
      <Col md={6}>
        <h5>Opatření zásob a válečných potřeb</h5>
        <p>
          Item opatřit nejméně za 30 000 zlatých zásob a válečných potřeb, 300
          centnéřů prachu a tolik kamenných koulí, kolik je třeba pro velká
          děla.
        </p>
        <p>
          K tomu chceme pomoci a poradit a přivézt s sebou polovinu zmíněných 30
          000 zlatých a dát ji k 6000 zlatých, které jsme tam už půjčili, aby se
          tím doplnila polovina, takže i zbývajících 15 000 zlatých spolu s 6000
          zlatých, které jsme předtím půjčili, bude po ruce, nebo za ně zásoby a
          válečné potřeby. A ať se na to nesahá ani se z toho nic nebere, leda k
          použití na tažení pro ty, které musíme vydržovat my a náš syn. Věříme,
          že z toho zbude v hodnotě dobrých 10 000 zlatých, aby se to, kdyby se
          věc protáhla, dalo po tažení použít na každodenní válku. Dále chceme
          přivézt ještě 5000 zlatých jako přídavek pro naše lidi, které
          přivedeme, a také na naši útratu cestou tam i zpět. Ať se tam také
          vezme do pole 5000 zlatých jako přídavek. Věříme, že budou-li zásoby,
          nebude v poli třeba mnoho přídavků. Co z nich zbude, bude také na
          každodenní válku. To vše dělá dohromady 40 000 zlatých, 20 000 zlatých
          od nás odsud a 20 000 zlatých tam. Pevně věříme, že nejméně 15 000
          zlatých zbude, totiž 10 000 zlatých v obilí a 5000 zlatých v penězích,
          které se pak budou moci, bude-li potřeba, chraň Bůh, použít na
          každodenní válku, jestliže se to jinak dobře a řádně opatří, tak se s
          tím zachází a tak se to vydává.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Anschlag des herzugs.</h5>
        <p>
          Item zu der macht des herzugs muß man habenn tausent Wagenn dort Inn,
          vnd zu yedem Wagen x man die geschickt sein, wie hernach angezaiget
          wurdt.
        </p>
        <p>
          Item ij<sup>m</sup> pferd dort Inn, ausserhalb der frundt vnnd der,
          die Wir mit bringenn, als auch hernachuolget.
        </p>
        <p>
          Item den Kon. von Beheim zu bittenn, umb ij<sup>m</sup> trabanten vns
          die zu einem herzug zuschickenn, vnd das er jene hern petter Töllnitz
          darunter mit zwayn hundert pferdenn zu einem Haubtmann geb, also das
          sie alle zu ross vnd zu fusz ij<sup>m</sup> gewynnen die wirdet er
          selbst versoldenn nach seiner gewonhait,
        </p>
        <p>
          Item hertzog Wilhelm zway hundert pferdt, viij<sup>c</sup>{' '}
          trabanntenn,
        </p>
        <p>
          Item so will mein her haben tausent zu roß vnd zu fuß vnd der merer
          teyl darvnter geraisig mit wagen dartzu, souil der sein gnad
          notturfftig wurdet.
        </p>
        <p>
          Item hertzog Buxlaff von Stettin personlich mit drewhundert pferdenn.
        </p>
        <p>
          Item hertzog mangnus von meckelnburg personlich fur sich vnd sein
          bruder drew hundert pferdt.
        </p>
        <p>
          Item hertzog friderich von Brawnschweigk personlich von seiner vnd
          ander von Brawnschweig wegen iij<sup>c</sup> pferd.
        </p>
        <p>
          Item hertzog Johanns von der Laumburg personlich mit hundert pferden.
        </p>
        <p>Item der postulat von Maidpurg, zway hundert pferd.</p>
      </Col>
      <Col md={6}>
        <h5>Rozvrh tažení</h5>
        <p>
          Item k síle vojenského tažení je třeba mít tam tisíc vozů a ke každému
          vozu X mužů, kteří mají být vypraveni, jak bude ukázáno dále.
        </p>
        <p>
          Item 2000 koní tam, mimo přátele a mimo ty, které přivedeme my, jak
          také následuje.
        </p>
        <p>
          Item požádat krále českého, aby nám na tažení poslal 2000 trabantů a
          aby jim dal za hejtmana onoho pana Petra Kdulince [z Ostroměře]
          <Qt
            publication={PUBLICATIONS.PRIEBATSCH2}
            href="https://archive.org/details/politischecorres02albr/page/341/mode/1up"
            note="Str. 341, pozn. 1"
          />{' '}
          s dvěma sty koňmi, takže by jich na koni i pěšky bylo dohromady 2000;
          ty zaplatí sám podle svého zvyku.
        </p>
        <p>Item vévoda Vilém [saský] 200 koní a 800 trabantů.</p>
        <p>
          Item můj pán chce mít 1000 na koni i pěšky, z nich větší část
          jízdních, a k tomu vozů, kolik jich bude jeho Milost potřebovat.
        </p>
        <p>Item vévoda Bogislav Štětínský osobně se třemi sty koňmi.</p>
        <p>
          Item vévoda Magnus Meklenburský osobně za sebe a za svého bratra 300
          koní.
        </p>
        <p>
          Item vévoda Fridrich Brunšvický osobně za sebe a za ostatní Brunšvické
          300 koní.
        </p>
        <p>Item vévoda Jan Lauenburský osobně se stem koní.</p>
        <p>Item magdeburský postulát [arcibiskup] 200 koní.</p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Ordnung der Trabanntenn.</h5>
        <p>
          Item die Trabannten sollen getailt werden jn drey hauffen, Nemlich ein
          Viertel, die sollen buchssenn schutzenn sein, ein Virteil armbroß
          schutzenn, vnd der halb teyl sollen habenn Streitaxt oder
          hellenpartenn, die mit den Streitaxtenn vnnd hellenpartten sollen
          habenn von harnasch, eisenhut, pantzer goller prust krebsz oder
          schurtz, vnnd zu der streit axt oder hellenparten ein gut werlich
          messer oder schwert.
        </p>
        <p>
          Item die buchssen vnd armbrost schutzenn, soll iglicher habenn ein
          gute basesen ein eisen hut ein guts tuglichs messer oder schwerdt.
        </p>
        <p>
          Item die pasesen sollen als lang sein das man kaum mit einem eisen hut
          daruber sicht vnd sollen geen vber die knye vff das mynst einer
          zwerchenn hand langk, vnd als brait, das sich ein man darhinder decken
          mög, mochten sie auch pantzer gehaben, so were den schutzenn das
          harnasch genug.
        </p>
        <p>
          Item man muß haben vil setz tartschen, da man mit keinen armbrost
          durch schießen mag, vnd möcht man der hundert gehabenn, die ein spann
          vber ein man außgengenn, vnd das sich Zwen neben einander wol
          darhinder bergenn mochten.
        </p>
        <p>
          Item zu den tausent wegenn, solln zu iglichem Wagen x mann geordent
          werden, das macht x tausent man; nemlich tausent Wagenknecht, tausent
          scheuffler die da graben zu beuestigung vnd notturfft des hers, vnd
          gewynnung der Sloß, vnd viij<sup>m</sup> guter geruster drabanten, das
          ist die ausztailung der zehner die zu einem yeden wagen gehörn, die
          bleiben halb bej den Wagenn, vnnd halbe vff dem platz.
        </p>
      </Col>
      <Col md={6}>
        <h5>Řád trabantů</h5>
        <p>
          Item trabanti se mají rozdělit do tří houfů: čtvrtina mají být střelci
          z pušek, čtvrtina střelci z kuší a polovina mají mít válečné sekery
          nebo halapartny. Ti s válečnými sekerami a halapartnami mají mít ze
          zbroje železný klobouk, pancíř, obojek, prsní plát nebo šos a k
          válečné sekeře nebo halapartně dobrý bojový tesák nebo meč.
        </p>
        <p>
          Item střelci z pušek a z kuší, každý má mít dobrou pavézu, železný
          klobouk a dobrý, způsobilý tesák nebo meč.
        </p>
        <p>
          Item pavézy mají být tak dlouhé, že přes ně člověk v železném klobouku
          sotva vidí, mají sahat pod kolena nejméně na šířku dlaně a být tak
          široké, aby se za nimi muž mohl krýt. Kdyby k nim střelci mohli mít i
          pancíř, bylo by to pro ně zbroje dost.
        </p>
        <p>
          Item je třeba mít mnoho stavěcích pavéz, které kuše neprostřelí, a
          mohlo by jich být sto, o píď vyšších než muž, aby se za nimi dva muži
          vedle sebe dobře ukryli.
        </p>
        <p>
          Item k tisícům vozů musí být ke každému vozu přiřazeno X mužů, tj. X
          tisíc mužů, tedy tisíc vozových pacholků, tisíc kopáčů, kteří kopají
          zeminu pro opevnění a potřebu vojska a dobytí zámku a 8000 dobře
          vyzbrojených trabantů; to je rozdělení do desítek, které patří ke
          každému vozu a ti zůstanou z poloviny u vozů a z poloviny na placu.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Zugehorung der Wagenn.</h5>
        <p>
          Item ein iglicher wagen muß habenn zwu schawfel, einen bickel, ein
          beyhel vnd ein hawenn.
        </p>
        <p>
          Item zwu zain gegen einander vnd daruber ein höbelin vff das geringst,
          mit eener, groben leinwat vberdeckt.
        </p>
        <p>
          Item vnder den tausent wegenn mussen iiij<sup>c</sup> wegen sein, die
          zu der ewssersten Zeyl, die man beschliessen muß, dienen, der yeder
          muß habenn ein brytt, das man vff der ewssernn seiten anhenckt zu
          notturfft der Wagenpurg, das zu oberst an den laiter pawm gehenckt
          werden vnd herabraichen soll, biß zu halbem rad, vnnd vnden an den
          Wagen zwischen den redern ein angehangen pritt, Es mussen auch
          dieselben iiij<sup>c</sup> Wegen habenn, ketten, damit man sie zusamen
          schlewsset, vnnd die andern vj<sup>c</sup> wegen sollen habenn sayl,
          damit man sie sperret, als ander Wegenn, vnd mussen alle sein Nach dem
          muster, das Wir zu Berlin gelassen haben, man must auch haben bej
          hundert stein buchsen vnd tharraßbuchssen, groß vnd klein, die man mog
          geprauchenn vor den schlossen, auch eyn teil in die Wagenpurg.
        </p>
        <p>
          Item hundert Hackenpuchssenn, die auch notturfftig sind, In dem Here
          vnd vor den Schlossen zugeprauchenn.
        </p>
        <p>
          Item hundert laitern zu dem sturm, davon der halbteil zwifach, vnd der
          ander Halb teyl einfach sind, die sein besser zu langk, dann zukurtz,
          dann ob sie zu langk weren, hat man sie bald abgenomen.
        </p>
      </Col>
      <Col md={6}>
        <h5>Příslušenství vozů</h5>
        <p>
          Item každý vůz musí mít dvě lopaty, jeden krumpáč, jednu sekeru a
          jednu motyku.
        </p>
        <p>
          Item dva ploty proti sobě a nad tím víko překryté nejméně jedním
          hrubým plátnem.
        </p>
        <p>
          Item mezi tisíci vozy musí být 400 vozů, které slouží pro nejkrajnější
          řadu, kterou je třeba uzavřít; každý musí mít jedno prkno, které v
          případě nutnosti zavěsí na vnější stranu vozové hradby, které se
          zavěsí úplně nahoru na štafle a musí sahat dolů až do poloviny kola a
          dole na voze mezi koly zavěšené prkno. Také těchto 400 vozů musí mít
          řetězy, aby se společně svázaly. A ostatních 600 vozů musí mít provaz,
          aby se zavřely jako jiné vozy, a všechny musí být podle vzoru, který
          jsme nechali v Berlíně. Je také třeba mít asi sto kamenných děl a
          tarasnic, velkých i malých, které lze použít před hrady, a část také
          ve vozové hradbě.
        </p>
        <p>
          Item sto hákovnic, které jsou také potřeba k použití ve vojsku a před
          hrady.
        </p>
        <p>
          Item sto žebříků ke šturmu, z nich polovina dvojitých a druhá polovina
          jednoduchých; lepší jsou příliš dlouhé než příliš krátké, neboť kdyby
          byly příliš dlouhé, rychle se zkrátí.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          Item wenn das volck vnd der Zeug wie vorgeschrieben ist, also komet,
          vnd vorhanden ist, so möcht man als hoffelich wer, mit zwayen
          Wagenburgen wol getziehen, wo man die außteilen würde, als Ir
          vernommen habt, So möcht man mit gots hilff bald erlichen sig vnd
          richtigung erlangen, Vnd man were zu streiten oder zu stürmen, so es
          sein müst, nach gewonheit der land wol gerüst, Vnd were gein den
          veinden Im feld wol ordelich zuschicken, Inen tröstlichen widerstant
          zuthun, mit gots hilff an dem der sig leit, vnd nit In der Menig des
          volcks, vnd ist on zweifel, So man also köm, vnd von vnser macht zu
          reden swig, man vberslug uns zwirnt als hoch, so man geschickt zug mit
          der wagenburg, den gereisigen vnd trabanten.
        </p>
        <p>
          Item zu ordenen, das sechs von den prelaten, zwelf von den herrn vnd
          der Ritterschafft, vnd sechs von den steten, zu vns geordent werden,
          So wollen wir vnnsre frenckischen vnd merckischen Rete, In zymlicher
          zal, auch zu vns nemen, die stetigs Im feld vnd sünst bej vns sein,
          vnd was wir handeln In der herschafft vnd land besten, das man dem
          volgethü, vnd vns die leut gehorsam sein.
        </p>
      </Col>
      <Col md={6}>
        <p>
          Item přijde-li a bude-li tu lid a válečné potřeby, jak je výše psáno,
          mohlo by se, jak doufáme, dobře táhnout se dvěma vozovými hradbami,
          rozdělí-li se, jak jste slyšeli. Tak by se s boží pomocí brzy dosáhlo
          čestného vítězství a narovnání a bylo by se dobře vyzbrojeno k boji
          nebo ke šturmu, bude-li třeba, podle zvyku země, a dalo by se dobře a
          řádně vypravit proti nepřátelům v poli a úspěšně jim vzdorovat s
          pomocí Boha, na němž leží vítězství, a ne na množství lidu. A není
          pochyb, že kdybychom takto přišli a o naší síle mlčeli, odhadovali by
          nás dvakrát výš, potáhne-li se obratně s vozovou hradbou, jízdou a
          trabanty.
        </p>
        <p>
          Item nařídit, aby k nám bylo přiděleno šest prelátů, dvanáct pánů a
          rytířstva a šest z měst. Vezmeme k sobě také naše franské a
          braniborské rady v přiměřeném počtu, kteří budou stále v poli i jinak
          u nás, a co projednáme k dobru panství a země, aby se tím řídilo a
          lidé nás poslouchali.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>
          Ratslag wie man dieweil den teglichen krieg furnemen vnd halten soll.
        </h5>
        <p>
          Item das vnser Son marggraff Johanns mit ij<sup>c</sup> pferde zu
          franckfort sej.
        </p>
        <p>
          Item das man zu Crossen ij<sup>c</sup> pferde hab, vnd vnsere Stet
          darzu iiij<sup>c</sup> trabanten dahin legen.
        </p>
        <p>
          Item zu Cottbus j<sup>c</sup> pferde.
        </p>
        <p>
          Item j<sup>c</sup> pferde In den landen zu Sternberg vnd lubus; das
          obge schrieben weren j<sup>m</sup> man zu Roß vnd zu fuß.
        </p>
        <p>
          Item, So ist man darzu nottorfftig j<sup>c</sup> wegen, So getrawen
          wir das die land cottbus lubus vnd sternberg mitsambt denen von
          franckfort vnd andern steten, dorumb gelegen, die es In einem tag
          erreichen mögen, wol ij<sup>m</sup> zu roß vnd zu fuß auch sollen
          bringen, In die wegen, das weren ye x zu einem wegen, das treff sich j
          <sup>m</sup>, die andern ij<sup>m</sup> zu roß vnd zu fuß weren vff
          dem platz, zwuschen den Zeilen, dann die sum alle treff iij
          <sup>m</sup> man zu roß vnd zu fuß vnd j<sup>c</sup> wegen, wie vor
          angetzaigt ist, doch so muß man kuntschafft haben, das man allweg zwen
          oder drei tag vor erfurt, wenn hertzog Hanns außzihen wolt, domit man
          die leut gewerlich vnd starck zu einander brecht.
        </p>
        <p>
          Es ist auch ein nootturfft, das man die vj<sup>c</sup> pferde vnd die
          iiij<sup>c</sup> trabantten, was man der zu dem hofgesind haben müst,
          nem von den ferresten örtern, vnd ließ die nachparenn all doheim, das
          man dest statlicher die drewtausend man gehaben mocht.
        </p>
        <p>
          Item wolt man denn auch ein herzüglein thun, das sich vff einen montag
          anhüb, vnd vff einen Sambstag mit gots hilff endet, so wer man als wir
          meynen, starck gnug, mit i<sup>m</sup> pferd vnd iij<sup>m</sup>{' '}
          trabantten, vnd ij<sup>c</sup> wegen. So bej iglichem wagen In der
          ewsseren Zeil sechs blibenn, vnd In der Innersten vier, vnd so man mit
          zweyen zeilen züg, bliben dennoch iij<sup>m</sup> vff dem platz, dann
          so man zwe zeil hat, bedarff man die wegen nit so starck besetzen, als
          so man ein zeil hat, Auch wenn man so starck ist, mag man sich allweg
          stercken von dem platz.
        </p>
      </Col>
      <Col md={6}>
        <h5>Rada, jak mezitím vést a udržovat každodenní válku</h5>
        <p>Item náš syn markrabě Jan ať je s 200 koňmi ve Frankfurtu.</p>
        <p>
          Item v Krosnu ať je 200 koní a naše města tam k tomu ať položí 400
          trabantů.
        </p>
        <p>Item v Chotěbuzi 100 koní.</p>
        <p>
          Item 100 koní v zemích Sternberské a Lubušské; to výše psané by bylo
          1000 mužů na koni i pěšky.
        </p>
        <p>
          Item k tomu je potřeba 100 vozů. Věříme, že země Chotěbuzská, Lubušská
          a Sternberská spolu s Frankfurtskými a dalšími městy okolo, které to
          mohou stihnout za den, mají přivést také dobrých 2000 na koni i pěšky.
          Do vozů by to bylo po deseti na vůz, to dělá 1000; ostatních 2000 na
          koni i pěšky by bylo na placu mezi řadami. Celkem by to tedy bylo 3000
          mužů na koni i pěšky a 100 vozů, jak je výše uvedeno. Je však třeba
          mít zprávy, aby se vždy dva nebo tři dny předem zvědělo, kdy chce
          vévoda Jan vytáhnout, aby se lidé dali dohromady ozbrojení a v síle.
        </p>
        <p>
          Je také potřeba vzít těch 600 koní a 400 trabantů, a koho z nich je
          třeba mít u dvora, z nejvzdálenějších míst a sousedy nechat všechny
          doma, aby se tím spolehlivěji dalo sehnat těch tři tisíce mužů.
        </p>
        <p>
          Item kdyby se pak chtělo podniknout i malé tažení, které by začalo v
          pondělí a s boží pomocí skončilo v sobotu, bylo by se, jak soudíme,
          dost silný s 1000 koní, 3000 trabantů a 200 vozy. Kdyby u každého vozu
          ve vnější řadě zůstalo šest a ve vnitřní čtyři a táhlo by se ve dvou
          řadách, zůstalo by přece 3000 na placu, neboť když se mají dvě řady,
          není třeba vozy obsazovat tak silně, jako když se má jedna řada. A
          když je člověk takto silný, může se vždycky posílit z placu.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          Item das man zur stund ein herntag mache vnd vns antwort wissen las
          vor weihennachten, vns darnach haben zu richten, den on solchs
          zusagen, vnd volziehung vnnßers sons, Auch prelaten hern mann vnd
          stet, komen wir nicht, noch schicken nicht, Geben oder leihen auch
          nichts dar, denn got von dem menschen nit mer begert, denn er vermag,
          des müssen die leut auch gesettigt sein. Angesehen, das wir vns
          stetlicher erboten haben, mit vnnserm leib vnd gut, denn wir am leib
          vermögen, vnd mit der land verwilligung hie auß wol gethun konnen.
        </p>
        <p>
          Solch vnser erbieten begeren wir vnnserm Son vnd der landschafft zu
          entdecken, als von irem gnedigen hern, vnd sie zu ermanen vnd an
          zuruffen, sich bej vnnserm Son vnd den landen gesamelt zu haltten, Als
          getrewe vnderthan, die den fußstapfen Irer fromen elteren gern
          nachvolgen, als vns an Inen nicht zweiffelt, des wollen wir, zusambt
          dem, das sie das was den landen vnd In selbst, zuthun schuldig sein,
          mit gnaden gern vnd gunstlichen gein In erkennen.
        </p>
      </Col>
      <Col md={6}>
        <p>
          Item aby se hned svolal sněm pánů a dali nám odpověď před Vánoci,
          abychom se podle toho mohli zařídit. Neboť bez takového přislíbení a
          provedení ze strany našeho syna a také prelátů, pánů, manů a měst
          nepřijdeme ani nepošleme, ani nic nedáme ani nepůjčíme, neboť Bůh od
          člověka nežádá víc, než zmůže, a s tím se lidé musí spokojit. Uvažte,
          že jsme se nabídli víc, tělem i statkem, než tělem zmůžeme a než
          můžeme se svolením zemí odsud dobře učinit.
        </p>
        <p>
          Tuto naši nabídku žádáme oznámit našemu synovi a zemi jako od jejich
          milostivého pána a napomenout je a vyzvat, aby se drželi pospolu při
          našem synovi a při zemích jako věrní poddaní, kteří rádi kráčejí ve
          šlépějích svých zbožných předků, o čemž u nich nepochybujeme. To jim
          spolu s tím, co jsou povinni učinit pro země i pro sebe, chceme
          milostivě, rádi a laskavě uznat.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Antzaigen des Costen.</h5>
        <p>
          Item was man Costens bestellet, oder die lantschafft für sich selbs
          Costen haben wollen, das man den acht gein franckfort, do man sich des
          Im feld erholen mög, vnd das er allert vor ostern gein franckfort kom,
          vnd do von nichts genommen werde.
        </p>
        <p>
          Item wir wollen gern eins werden der speisung, wie man die geben soll
          den Ienen, den mans zugeben pfleg ist.
        </p>
      </Col>
      <Col md={6}>
        <h5>Zpráva o zásobách</h5>
        <p>
          Item co se zásob objedná nebo co si země chce zásob opatřit sama, ať
          se dopraví do Frankfurtu, odkud se tím lze v poli zásobit, a ať to tam
          dorazí ještě před Velikonocemi a nic se z toho nebere.
        </p>
        <p>
          Item se rádi dohodneme o stravě, jak ji dávat těm, jimž se dávat má.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Ein beilaufftiger anslag der Speisung.</h5>
        <p>
          Item vff j<sup>m</sup> man muß man haben ein tag 1½ fuder trancks vnd
          iij<sup>m</sup> brot, der man vj<sup>c</sup> becht von einen
          Nurmberger Simer, treffen sich, nach den wißpel zurechen, funff
          Nürmberger Simer, zwei wißpel.
        </p>
        <p>Item das bir muß ligen In maltz weiß, es verdurb sunst.</p>
        <p>
          Item fleisch vnd fütrung nymbt man Im feld, doch muß man auch zubuß
          haben, do mag man ein Ratslag vff machen.
        </p>
        <p>
          Item buttern vnd Saltz, das muß man gnug haben, dann es ist wolfeil.
        </p>
        <p>
          Item Thurrer fisch, der bestellet man vil vmb j<sup>m</sup> gulden,
          desgleichen habermel.
        </p>
        <p>
          Item das pulfer ist vor angetzaigt, das mag man bekommen bej hertzog
          Wilhelmen, vnd dem von manßfelt.
        </p>
        <p>
          Item xxx<sup>m</sup> pfeil.
        </p>
        <p>
          Item xxx<sup>m</sup> huff eysen vnd ein nottorfft hufnegel dor zu.
        </p>
      </Col>
      <Col md={6}>
        <h5>Přibližný rozpočet stravy</h5>
        <p>
          Item na 1000 mužů je třeba mít na den 1½ fuder nápoje a 3000 chlebů,
          kterých se 600 upeče z jednoho norimberského Simeru; počítáno na
          wißpel dělá pět norimberských Simerů dva wißpely.
        </p>
        <p>Item pivo musí být uloženo jako slad, jinak by se zkazilo.</p>
        <p>
          Item maso a píci se bere v poli, je však třeba mít i přídavek; o tom
          se může poradit.
        </p>
        <p>Item másla a soli je třeba mít dost, neboť je laciné.</p>
        <p>
          Item sušených ryb se objedná hodně za 1000 zlatých, stejně tak ovesné
          mouky.
        </p>
        <p>
          Item prach je uveden výše, ten lze dostat u vévody Viléma a u pána z
          Mansfeldu.
        </p>
        <p>Item 30 000 šípů.</p>
        <p>Item 30 000 podkov a k tomu dost hřebíků do podkov.</p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Ordenung vnd anschlagk Eines Herzoges vnd felt schlan.</h5>
        <p>
          Durcluchter gnediger furst vnd her, hat E. f. g. iij tusent fperde vnd
          xij tusent fuß knecht Sampt einer wagenborgk jns felt zu brenchen
          myner oder mer, wil mich beduncken auff E. f. g. vnd ander ewer gnaden
          hemptleutht vor besser auff dieße nachfolgende artickel vnd meining
          als ichs den vormals vil gesehen zum Ernst zu gebrauchen vnd ordenug
          zu machen.
        </p>
      </Col>
      <Col md={6}>
        <h5>Řád a rozvrh tažení a polní bitvy</h5>
        <p>
          Osvícený milostivý kníže a pane, má-li Vaše knížecí Milost vyvést do
          pole 3000 koní a 12 000 pěších spolu s vozovou hradbou, méně nebo
          více, zdá se mi, s výhradou Vaší knížecí Milosti a ostatních hejtmanů
          Vaší Milosti, že bude lepší podle následujících článků a mínění, jak
          jsem to dříve mnohokrát viděl, si počínat ve vážném boji a udělat řád.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Der Schützenfenlyn.</h5>
        <p>
          Item dy Schucczen yn zwen oder iij hauffen glich zu teyllen dar nach
          ir vil ist, ein ittzlichem hauffen ein vorSuchten gesellen, der emals
          vor fynden gewest vnd fortel erkennen kan, vor einen Hemptman zugeben,
          doch dy syndt nicht an Zu gryffen den der ober hemptman heyßeß. Ein
          ittlich hauffen der schucczen Sal ein fenlyn haben mit seyner
          besundern farbe; auff ittlicher Seytthenn Sollen lx spyße Seyn auff
          die schucczen acht zu haben, wen Sie abgeschoßen dy zu enthsetzen,
          doch sollen dy Schucczen nicht Zu glich an dy fynde rijnen vnd
          abschyßen alwe yn ein ratgen lassen vmb her gehen wen ein teyl
          abgeschossen das der ander hauffe wyder wort hawe vnd mit schyssen
          gereydt. Der ein hauff schucczen sollen j rothfewr banner haben.
        </p>
      </Col>
      <Col md={6}>
        <h5>Praporce střelců</h5>
        <p>
          Item střelce rozdělit na dva nebo tři stejné houfy podle toho, kolik
          jich je, a každému houfu dát za hejtmana zkušeného tovaryše, který už
          byl před nepřítelem a umí poznat výhodu; ti však nesmějí zaútočit,
          dokud jim to nepřikáže nejvyšší hejtman. Každý houf střelců má mít
          praporec své zvláštní barvy; po každé straně má být 60 kopiníků, aby
          dávali na střelce pozor a když vystřílejí, ochránili je. Střelci však
          nemají všichni najednou vyrazit na nepřítele a vystřílet, nýbrž nechat
          to obcházet jako v kolečku: když jedna část vystřílí, aby druhý houf
          zase nastoupil a byl připraven ke střelbě. Jeden houf střelců má mít
          ohnivě rudou korouhev.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Rynnenbanner.</h5>
        <p>
          Dar nach sal folgen dy Rynbanner mit iiij hundert sperden vnd sollen
          iren eygen hemptman vnd furer haben der vor stedt vnd weis wo wen auff
          welchen seytten Er yn dy fynde treffen sal. Dy glydt der ordenung synt
          iij dy spitcze, dar nach v, dar nach vij, dar nach ix, dar nach xj, ym
          xj gelytthe Sal das banner Sy vnd dy zwen dy nehest neben dem banner
          halden dy Sollen kein spysse haben allein auf den der das banner furet
          mit swerten vnd kolben acht zu haben ab er wundt worde oder mit Seynem
          gule feylle ym zu helffen vnd daß banner wyder auf zu rucken, vnd auf
          ittlicher Seytten neben dem rynnbanner forn neben der Spitze Sollen
          Sehen vj vorlorn Schucczen vnd vj vorlorn sphysser.
        </p>
      </Col>
      <Col md={6}>
        <h5>Korouhev předvoje</h5>
        <p>
          Potom má následovat korouhev předvoje se 400 koňmi a má mít vlastního
          hejtmana a vůdce, který rozumí a ví, kde, kdy a z které strany má na
          nepřítele udeřit. Řady šiku jsou: 3 ve špici, potom 5, potom 7, potom
          9, potom 11. V 11. řadě má být korouhev a ti dva, kteří jedou nejblíž
          vedle korouhve, nemají mít kopí, nýbrž jen meče a palcáty, aby dávali
          pozor na toho, kdo nese korouhev, kdyby byl raněn nebo padl s koněm,
          aby mu pomohli a korouhev opět zvedli. A po každé straně vedle
          korouhve předvoje, vpředu vedle špice, má být šest střelců a šest
          kopiníků jako stracenci.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Sant adrianus fenlyn.</h5>
        <p>
          Item ij hundert sperde mit Sant adrianus fenlyn Sal auf der offen
          Seyten neben der rijnbanner veyt ym felde her gehen yn yre geschigten
          ordenug vnd mit Errn furern vnd hemptman wy yn dene andern hauffen
          angetzeyget vnd wen dy rynbanner mit den fynden vntter augen
          getroffen, Szo sal dis fenlyn weyt herumbe schweyffen vnd hynden jn
          der fynde hauffen treffen.
        </p>
      </Col>
      <Col md={6}>
        <h5>Praporec sv. Adriána</h5>
        <p>
          Item 200 koní s praporcem sv. Adriána má jet na otevřené straně vedle
          korouhve předvoje daleko v poli ve svém šikovaném řádu a se svými
          vůdci a hejtmanem, jak je uvedeno u ostatních houfů. A když se
          korouhev předvoje střetne s nepřítelem tváří v tvář, má tento praporec
          široce objet a udeřit na nepřátelský houf zezadu.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Sant Jorgen Banner.</h5>
        <p>
          Dar nach folget Sant Jorgen banner das sal haben v hundert mit
          sphyssen vnd v dy spitze, dar nach vij, dar nach ix, dar nach xj, dar
          nach xiij, In dem xiij gelyde Sal das banner seyn mit ordenug wy an
          der Rynnebanner an geczeiget vnd alle wege xiii durch aus als weyt als
          dy v hundert sperde wenden vnd sollen auff ittlicher Seyten xij
          vorlorn schucczen vnd xij vorlorn spysser haben, das heißen dy flogel,
          Sollen vor der banner auf beyden Sythen in yndy ffynde kegen der
          ffynde banner auf der Seytthen yn dy hauffen treffen vnd zu trenner,
          Sant Jorgen banner Sal auch ein gutten hemptman vnd furer haben der
          mit fortel weis wo vnd wen Er treffen Sal vnd den hauffen aynfurren.
        </p>
      </Col>
      <Col md={6}>
        <h5>Korouhev sv. Jiří</h5>
        <p>
          Potom následuje korouhev sv. Jiří, ta má mít 500 s kopími: 5 ve špici,
          potom 7, potom 9, potom 11, potom 13. Ve 13. řadě má být korouhev s
          řádem, jak je ukázáno u korouhve předvoje, a dál pořád po 13, kam až
          500 koní sahá. A po každé straně má mít 12 střelců a 12 kopiníků jako
          stracenci, těm se říká křídla. Mají před korouhví z obou stran
          vpadnout do nepřátel proti nepřátelské korouhvi, z boku udeřit do
          houfů a roztrhnout je. Korouhev sv. Jiří má mít také dobrého hejtmana
          a vůdce, který ví, kde a kdy má s výhodou udeřit a uvést houf do boje.
        </p>
        <p>
          <i>Pozn.:</i> Vydavatelé edice z roku 1884 vyložili slova{' '}
          <Cit>a dál pořád po 13, kam až 500 koní sahá</Cit> jako 13 koní, kteří
          zůstávají u korouhve jako její stráž,
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=29"
          />{' '}
          a šiky korouhví jízdy si představovali jako trojúhelníky, které se od
          špice rozšiřují dozadu.
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=38"
          />
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=39"
          />
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Das heupt banner.</h5>
        <p>
          Dar nach folget dy hemptbanner dy Sal haben vij hundert sphysse vnd
          vij oder ix sollen die spytze Seyn, dar nach ix oder xi etc., dar nach
          xj oder xiij, dar nach xiij, dar nach xv, dar nach xvij, dar nach xix.
          In dem xix gelyde sal das hemptbanner Sey vnd wy fort gesaget die
          nehesten zwen auf ittlichere Seytten neben dem hemptbanner Sollen
          nicht sphysse, allein kolben, Telitz vnd swert haben dem der das
          banner furreth holffe zu thune vnd off yn acht zu han. Es were auch
          gut das der nesthe ym andern gelyde hynder der banner auch kein sphiße
          hetten allein kolben vnd swert vnd offem banner acht zu haben. Der
          hempt hauffen sal mit gar einen gutten retlichen hemptman vnd furer
          vorsehen Seyn der do weis wo vnd wilchenn orten er seyn fortel yn dy
          fynde zu treffen Erkennet; auff Ittlicher Sytten neben vnd vor der
          Spitzen des hempthawffens sollen xxv vorlorn schucczen vnd lxx
          sphysser zu flogeln seyn auff dy Seytthen allent halben auf der fyndt
          hemptbanner vor Ewer gnaden hemptbanner treffen vnd dy fyndt trennen
          Szo blibzt E. g. hemptbanner vnd hauffen bey einander vnzutrendt das
          sal mit den Ersten besthalten hawffen alle alzo gehalden werden.
        </p>
      </Col>
      <Col md={6}>
        <h5>Hlavní korouhev</h5>
        <p>
          Potom následuje hlavní korouhev, ta má mít 700 kopí, a 7 nebo 9 má být
          ve špici, potom 9 nebo 11 atd., potom 11 nebo 13, potom 13, potom 15,
          potom 17, potom 19. V 19. řadě má být hlavní korouhev, a jak bylo
          řečeno, ti dva nejbližší po každé straně vedle hlavní korouhve nemají
          mít kopí, jen palcáty, telitz a meče, aby pomáhali tomu, kdo korouhev
          vede, a dávali na něj pozor. Bylo by také dobré, aby ti nejbližší ve
          druhé řadě za korouhví také neměli kopí, jen palcáty a meče, a dávali
          na korouhev pozor. Hlavní houf má mít opravdu dobrého a poctivého
          hejtmana a vůdce, který ví, kde a v kterých místech pozná svou výhodu,
          aby udeřil na nepřítele. Po každé straně vedle špice hlavního houfu a
          před ní má být 25 střelců jako stracenci a 70 kopiníků jako křídla,
          aby ze stran všude udeřili na nepřátelskou hlavní korouhev dřív než
          hlavní korouhev Vaší Milosti a nepřítele roztrhli. Tak zůstane hlavní
          korouhev Vaší Milosti a houf pohromadě, nerozdělený. Tak se to má
          zachovávat u všech předchozích šikovaných houfů.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Auff dy walstadt zu rucken.</h5>
        <p>
          Noch iij hundert sperde Sollen hynder der hemptbanner yn yrer ordenug
          sthyl halden mit einem brunen fenlyn als lang wis alle hawffen
          gedraffen vnd sich wol durch ein ander gemysst Sollen den Sanftes
          trabens yn gutter ordenug wol bey einander vnberockt blyben vnd mit
          dem felt geschrey vnd lossung was dy zeyt seyn wyrt auff dy wallestatt
          rucken dy yne behalden den abgeschlaghen frunde zu helffen vnd dy
          abgeschlaghen fynde zu bestrigken vnd beleydigen; bey dyssenn iij
          hundert sperden mocht Sich der furst selbest auff der walsthat fynden
          las, Szo het E. g. erren vnd lob gnunck Erlangetht.
        </p>
      </Col>
      <Col md={6}>
        <h5>Postup na bojiště</h5>
        <p>
          Ještě 300 koní má s hnědým praporcem stát za hlavní korouhví ve svém
          řádu v klidu tak dlouho, dokud se všechny houfy nestřetnou a dobře se
          navzájem nepromísí. Pak mají mírným klusem v dobrém pořádku, pevně
          pohromadě a nerozptýleni, s polním pokřikem a heslem, jaké toho dne
          bude, postoupit na bojiště a udržet ho, pomoci odraženým přátelům a
          odražené nepřátele obklíčit a poškodit. U těchto 300 koní by se mohl
          kníže sám na bojišti zdržovat; tak by Vaše Milost získala cti a chvály
          dost.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Fus knecht vnd buchsen.</h5>
        <p>
          Item hat E. g. x oder xij tusent sus knecht Szo vor ordent yn den
          Ersten hauffen vij hundert, dar nach tusent, In dem iij xv hundert, In
          dem iiij iij tusent, In dem v, vnd hempt haufen iiij Tusent, vnd dar
          nach dy andern neben allen hauffen zu flogel vnd bey dy buchßen dy
          neben den geordent vnd bestalten hauffen her ghen als sich das gehoret
          Zu felt schlagen ausenthalben der Wagenborgk neben Ittlichem hauffen
          Etliche buchßen gezungn Dar neben ij oder iij hundert Zu fus mit
          hawen, schuppen, sphaten vnd arßen alle graben vnd holtze dar vber
          zuczehen slecht vnd Eben Zu machen.
        </p>
      </Col>
      <Col md={6}>
        <h5>Pěší a děla</h5>
        <p>
          Item má-li Vaše Milost 10 nebo 12 000 pěších, ať se rozvrhnou do
          prvního houfu 700, potom 1000, do třetího 1500, do čtvrtého 3000, do
          pátého a hlavního houfu 4000 a potom ostatní vedle všech houfů jako
          křídla a k dělům, která jdou vedle šikovaných a postavených houfů, jak
          se to při polní bitvě mimo vozovou hradbu patří, vedle každého houfu
          několik děl; vedle toho 200 nebo 300 pěších s motykami, lopatami, rýči
          a sekerami, aby všechny příkopy a lesy, přes které se má táhnout,
          srovnali a urovnali.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Hemptleuth vnd buchsen meister.</h5>
        <p>
          Item vor allen Dingen gutte hemptleuth vnd buchsen meister wern lib zu
          haben, vff vil bestalten hauffen stedt gewynst, vnd dy leut komen zum
          treffen vnd Zum schlaen kommen vnd alles anrynen mit geschrey Sy komen
          auch auff der Sytthen forn vnd hynden yn dy synde zu Treffen komen.
        </p>
      </Col>
      <Col md={6}>
        <h5>Hejtmané a puškaři</h5>
        <p>
          Item především by bylo milé mít dobré hejtmany a puškaře; na mnoha
          dobře postavených houfech stojí vítězství. A až lidé přijdou k boji a
          k bitvě, ať na všechno vyrazí s pokřikem, ať se s nepřáteli střetnou z
          boku, zpředu nebo zezadu.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Wagenborgk.</h5>
        <p>
          Item czeüet E. g. mit einer großen wagenborgk vnd Sunderlich wen dy
          wanborgk ym czoge ist, Szo bestelle E. g. dy warthe gar wol vnd forn
          hynder vnd fordern wanborgk vnd blibzt mit allem folck yn der mytthe
          neben der wagenborgk ab sy hynden odern forn an gegrijffen worden das
          me kan Zu holffe komen Den ich wol Eyr schaden vnd Schande dar an
          gesehen habe. Ein wagenborgk kan nicht an allen orten vber wasser
          graben Tale berchgh vnd holtz yn yrn iiij zylen vy sich das gehoretht
          geghen vnd alzo sy ij zylicht gehet, müssen sy sich gar lang er
          Shtregcken dar vmb kan man zu czeyten hynden oder forn ein radt ab
          gezehenn Sunderlich als ich gehort, E. f. g. habe vber Tawsent
          herwaghen, ane futterwaghen nestht mals ym felde gehabt.
        </p>
      </Col>
      <Col md={6}>
        <h5>Vozová hradba</h5>
        <p>
          Item E.G. táhne s velkou vozovou hradbou a postaví stráž velmi dobře
          vpředu, vzadu i před vozovou hradbou a zůstane s veškerým lidem
          uprostřed vedle vozové hradby, aby mohli přijít na pomoc, když budou
          napadeni zepředu nebo zezadu, neboť jsem z toho už dříve viděl škodu a
          hanbu. Jedna vozová hradba nemůže jet na všech místech přes vodu,
          příkop, údolí, hory a lesy ve IV řadách, jak se patří, a jde-li ve
          dvou řadách, musí se tedy roztáhnout do délky, proto se může občas
          vzadu nebo vpředu odklonit jedno kolo, obzvláště (když) jak jsem
          slyšel, měl E.F.G v poli přes tisíc vojenských vozů, bez vozů s
          proviantem.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:1a5fff7e-12a4-4ef8-9374-71fcfbdf16cd"
          />
          <Qt
            publication={PUBLICATIONS.MOBILMACHUNG1477}
            href="https://www.digitale-sammlungen.de/de/view/bsb11655625?page=31"
          />
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Brandt Schatzen.</h5>
        <p>
          Item E. f. G. Zuuor yedern ist brandt schatzen besser den abgebrandt
          yn der fynde lande an vil ortthen festung vnd besetzungen zu machen
          wer Ser gut, den hempt schlossen vnd stethen das zufurren zu wern wen
          mit Schantzen, schyssen, schüren vnd graben kan mern alzo balt nicht
          gewynen den es kosth vil leuth doch an welcher stat E. f. g. groß
          macht gelehen muste fleis vnd Erbeydt nicht gesphart Seyn dy fus
          knecht dar vor zu bezalen.
        </p>
      </Col>
      <Col md={6}>
        <h5>Výpalné</h5>
        <p>
          Item Vaší knížecí Milosti především: výpalné je lepší než vypálit.
          Bylo by velmi dobré zřídit v nepřátelské zemi na mnoha místech
          opevnění a posádky a zamezit přívozu do hlavních hradů a měst, neboť
          šancemi, střelbou, podkopy a kopáním se tak rychle dobýt nedají a
          stojí to mnoho lidí. Na kterém místě by však Vaší knížecí Milosti
          mnoho záleželo, tam se nesmí šetřit pílí a prací a pěší je třeba za to
          zaplatit.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Der furst selbest vnd hemptleuth dy fynde zu vberschlaen.</h5>
        <p>
          Ist E. f. G. selbest ym felde so nemet der obern hemptleuth j oder ij
          zu euch, besehet vnd vber schlaget dy fynde selbest wye sthargk sy
          synt merckt eygintlich ir ordenug wyfel sy haüffen haben vnd ab E. g.
          nicht alzo sthargk weren als dy fynde vnd sy hetten grosse breydt vnd
          doch wynnig hauffen das last euch nicht erschrecken vnd sehet das ir
          ij oder iij hauffen mit irn fenlyn mer den sy haben bestalt, last den
          buchsen geczeugk von erst vntter sy gehn vnd Erbeyt sy mit dem
          schyssen, ab sy yn dij flucht gedechten, dar nach hynden vnd forn yn
          sy gedraffen vnd an gegryffen das dy trumeter vnd das feltgeschrey ym
          anrynen nicht vorgessen werde, got wils dan nicht, so wyrt E. f. g.
          dyser meinug nach vngezweyfeldt gewynen vnd nicht vorlyffen, last
          denne dy rutter mit den armesten auch yn sy redlich Erbeyten dar nach
          mit allen hauffen getraffen.
        </p>
      </Col>
      <Col md={6}>
        <h5>Kníže sám a hejtmané mají nepřítele odhadnout</h5>
        <p>
          Je-li Vaše knížecí Milost sama v poli, vezměte k sobě jednoho nebo dva
          z nejvyšších hejtmanů, prohlédněte a odhadněte nepřítele sami, jak je
          silný, všimněte si přesně jeho řádu, kolik má houfů. A kdyby Vaše
          Milost nebyla tak silná jako nepřítel a on měl velkou šíři, a přece
          málo houfů, ať vás to neleká, a hleďte, abyste postavili o dva nebo
          tři houfy s jejich praporci víc, než má on. Nechte na něj nejprve jít
          děla a pracujte na něm střelbou, kdyby pomýšlel na útěk; potom do něj
          udeřte zezadu i zpředu a zaútočte a ať se při útoku nezapomene na
          trubače a polní pokřik. Nechce-li Bůh jinak, Vaše knížecí Milost podle
          tohoto mínění nepochybně zvítězí a neprohraje. Nechte pak do něj
          poctivě pracovat i jezdce s kušemi a potom udeřte všemi houfy.
        </p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <h5>Auf das felt achtung zu han.</h5>
        <p>
          Item E. g. hemptleut den geboret gros achtung zu haben auff
          gelegenheyt des feldes dy hoen vnd dy warten eyn nemen das E. g. teyl
          nicht berge holtz wasser vnd Tal ym czoge ererdar hab ich er grossen
          schaden vnd versumnis von geschehen etc.
        </p>
        <p>
          Item yn sthetten vnd feldt schlaen Zu gewynnen das plündern auff das
          aller hertess zu vorbitthen, dy schlacht sy dan gantz Eroberth.
        </p>
        <p>
          Item dy schart wache alle nacht mit einem newen lossung weyt vmb daß
          her forsichtigk zu bestellen vnd wo man vor grossen stetten leydt hart
          vor den Thorn die schartwache zu bestellen.
        </p>
        <p>
          Item vber der futterung zu halden vnd mit gutterer vorsichtigheyt dy
          futter waghen bey ein ander zu behalden vnd alle wege auff allen orten
          wen sich dy futterwaghen geteylt Trumeter dar bey Zu haben, abß notht
          sy dy sy moghen zusamen ruffen.
        </p>
        <p>
          Item ym her vorsichtigk zu seyn das mit harter straff dy auff leufft
          vor warth werden vnd dy Schart wache ym hehr auff dem blatze sthargk
          gnungk alle nacht mit ernewen offenberlichen lossung auch ein
          sunderlichen hymlichen lossung bestalt werden.
        </p>
        <p>
          Item das zufurn frijdlich gehant habt, vnd das dy thor an der
          Wagenborgk tagk vnd nacht wol bestalt werden; beffel mich hyrmit E.
          gnaden. Wil E. f. g. mencherley sthuchke auff kryges leufft Erfarn Sal
          ewer f. g. von mir vnvorborgen blyben, Es sey von mancherleyn
          fewrwercken zu machen von stygen von brogken thorn, schrancken an
          schlossen, sthette zuvorspernn vnd auff zu machen vnd ander manchley
          heymlicher sthuchke etc.
        </p>
      </Col>
      <Col md={6}>
        <h5>Dávat pozor na terén</h5>
        <p>
          Item hejtmanům Vaší Milosti náleží dávat velký pozor na povahu terénu,
          obsazovat výšiny a strážní místa, aby vojsko Vaší Milosti na pochodu
          nerozdělily hory, lesy, vody a údolí; z toho jsem už dříve viděl
          velkou škodu a zdržení atd.
        </p>
        <p>
          Item při dobývání měst a v polních bitvách co nejpřísněji zakázat
          plenění, dokud není bitva zcela vyhrána.
        </p>
        <p>
          Item noční stráž stavět každou noc s novým heslem obezřetně daleko
          kolem vojska, a leží-li se před velkými městy, stavět noční stráž
          těsně před brány.
        </p>
        <p>
          Item dohlížet na pícování a s dobrou obezřetností držet vozy s pící
          pohromadě, a když se vozy s pící rozdělí, mít u nich vždy a všude
          trubače, aby je mohli v nouzi svolat dohromady.
        </p>
        <p>
          Item ve vojsku být obezřetný, aby se tvrdými tresty zabránilo srocením
          a aby se noční stráž v ležení na placu stavěla dost silná, každou noc
          s novým veřejným heslem a také se zvláštním tajným heslem.
        </p>
        <p>
          Item přívoz pokojně chránit a brány ve vozové hradbě dnem i nocí dobře
          obsazovat. Tímto se poroučím Vaší Milosti. Bude-li chtít Vaše knížecí
          Milost poznat rozličné válečné kusy, nezůstanou Vaší knížecí Milosti
          ode mne utajeny, ať jde o dělání rozličných ohňostrojů, o výstupy,
          mosty, brány, závory u hradů, o zatarasení a otevření měst a jiné
          rozličné tajné kusy atd.
        </p>
      </Col>
    </Row>
  </>
)
