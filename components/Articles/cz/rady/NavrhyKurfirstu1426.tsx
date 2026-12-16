import { Col, Row } from 'reactstrap'
import React from 'react'
import { Cit } from '../../../Citation'
import { Qt } from '../../../Quote/Qt'
import { PUBLICATIONS } from '../../../../shared/constants'
import { OdkazNaClanek } from '../../../OdkazNaClanek'

export const NavrhyKurfirstu1426 = () => (
  <>
    <Row>
      <Col>
        <div className="anchor" id="navrhy-kurfirstu-1426" />
        <h4>
          Návrhy kurfiřtů z Norimberku z června 1426
          <OdkazNaClanek id="navrhy-kurfirstu-1426" />
        </h4>
        <p>
          Návrhy sepsali kurfiřti na sjezdu v Norimberku mezi 7. a
          10.&nbsp;červnem 1426. Řeší v nich, jak připravit a vést tažení proti
          husitům: kdo má najmout kolik lidí, kde se mají jednotlivé voje
          položit a kdo jim velí, jak je zásobovat a chránit jim cesty, jak
          dělit kořist, koho dalšího obeslat o pomoc, jak chránit ty, kdo jedou
          proti kacířům, a jaký řád má platit ve vojsku. Pravidla vojenské kázně
          obsahuje jen 17. článek, a i ten podle Tomana jen ve výtahu bez
          podrobností.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:8b817ac0-57b2-408e-83e4-6a2585b6ccc2"
          />
        </p>
        <p>
          Úplné znění otiskují <i>Deutsche Reichstagsakten</i> pod číslem 391.
          Text se dochoval jen v papírovém opisu z 18. století ve vratislavském
          státním archivu, který neuvádí svou předlohu, a vydavatel v něm
          opravoval četné chyby ve čtení. Starší soupis hornolužických listin i
          Grünhagen jej kladli do roku 1422.
          <Qt
            publication={PUBLICATIONS.DRA8}
            href="https://www.digitale-sammlungen.de/de/view/bsb11833356?page=483"
            note="Č. 391, str. 467–470"
          />{' '}
          Články očísloval vydavatel. Další články, které v opisu začínají
          slovem <Cit>item</Cit> uvnitř odstavce, označil písmeny (10a, 10b,
          13a–c, 16a, 17a, 17b).
        </p>
        <p>
          Toman otiskl jen článek 17, převzal ho z{' '}
          <i>Deutsche Reichstagsakten</i> a sám ho rozdělil na odstavce a–g.
          <Qt
            publication={PUBLICATIONS.TOMAN}
            href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:b36b7bcb-2d06-43ab-b8f8-a51501e7fe19"
          />{' '}
          Jeho přepis se od edice liší hlavně pravopisem. Věcně se liší jen v
          odstavci b), kde Toman čte <Cit>fährde</Cit> a edice <Cit>vehede</Cit>
          , tedy svár. Zde je otištěno znění edice. Zákaz brát s vojskem
          nevěstky obsahuje podle vydavatele i frankfurtský řád z roku 1427.
          <Qt
            publication={PUBLICATIONS.DRA8}
            href="https://www.digitale-sammlungen.de/de/view/bsb11833356?page=486"
          />
        </p>
        <p>
          Poznámky k překladu: Slovo <Cit>frunde</Cit> překládám doslova jako
          přátelé. V textu tak označuje rádce, zmocněnce i vyslané lidi krále a
          kurfiřtů. <Cit>Anslag</Cit> překládám jako rozpis, tedy určený počet
          lidí, který má kdo vypravit.
          <br />
          Slovo <Cit>meisten</Cit> v článku 2 má vydavatel za chybu ve čtení,
          pro kterou nenachází vysvětlení. Protějškem je <Cit>neste anslag</Cit>
          , nejbližší rozpis. Překládám doslova. Lesem se myslí Český les,{' '}
          <Cit>Munchen</Cit> je podle vydavatele Waldmünchen a <Cit>Mieß</Cit>{' '}
          je Stříbro.
          <Qt
            publication={PUBLICATIONS.DRA8}
            href="https://www.digitale-sammlungen.de/de/view/bsb11833356?page=483"
          />
          <br />
          Města a hrady, které patří králi (čl. 3), jsou podle vydavatele
          nejspíš místa v Čechách, která mu zůstala věrná. Článek 4 vydavatel
          vykládá tak, že kdykoli husité vpadnou a pustoší, mají lidem, které
          kurfiřti pošlou do pole, pomoci knížata a města nejblíže u české
          hranice. <Cit>Geschicke</Cit> v článku 6 vykládá jako událost a{' '}
          <Cit>vordingen</Cit> v článku 7 jako zajistit smlouvou. Překládám je
          jako u frankfurtského usnesení z roku 1427 „brát ve smluvní ochranu“.
          Slovo <Cit>einen</Cit> v článku 10a vykládá jako usnesení, dohodu, má
          ho však také za chybu ve čtení.
          <Qt
            publication={PUBLICATIONS.DRA8}
            href="https://www.digitale-sammlungen.de/de/view/bsb11833356?page=484"
          />
          <br />
          Syna Zikmund neměl. Synem v článku 11 je nejspíš míněn jeho zeť
          Albrecht Rakouský. <Cit>Tegelicher krieg</Cit> v článku 14 překládám
          jako každodenní válku.
          <br />
          Slova <Cit>wenn die Hussen zusamenkomen werden</Cit> v článku 17
          překládám doslova. Lze je však chápat i volněji jako shromáždění vojsk
          proti husitům. Obrat <Cit>umme nimands willen vorsehen</Cit> vykládá
          vydavatel jako prominout, odpustit. Překládám tedy „nikomu k vůli
          prominut“.
          <Qt
            publication={PUBLICATIONS.DRA8}
            href="https://www.digitale-sammlungen.de/de/view/bsb11833356?page=486"
          />
        </p>
        <p>&nbsp;</p>
      </Col>
    </Row>
    <Row>
      <Col md={6}>
        <p>
          <b>
            Ratslagunge und obirkomen unßer herrn der korfůrsten die iczunt zu
            Nůrnberg sein gewest.
          </b>
        </p>
        <ol>
          <li>
            Zum ersten das unsers herrn des koniges frunde schriben den steten A
            B C etc. und den andern, sich zu verkosten zu als vil luthen zu
            bestellen als denne der beschiedin sien; und das den ouch die sloße
            und stete do sie liegen sollen in erbern wirden mit phorten thormen
            und andirn sachin en gehorsam zu sein und veilen kouf zu geben
            alslange sie denne da ligen werden, ane geverde.
          </li>
          <li>
            Item dunket unsere herrn und ire frunde: das die in dem meisten
            anslage begriffen, wenn der wenig ist, bliben diesseit des Waldes in
            dem slosse Kam (daz herzogen Hanses ist) und zu Munchen (das des
            Phluges ist) ouch vor dem Walde, da zu harren bis das di andern in
            dem nestin anslage zukomen werden. und denne sullen sie semptlichen
            in den leger rucken dar sie beschiedin sein, besundern zu der Mieß
            und andern.
          </li>
          <li>
            Item das unsers hern des koniges frunde schreiben allen steten und
            sloßen die denne unßerm hern dem konige zugehoren und im gehorsam
            sein: unße herrn frunde die sie dorzu schicken werden in- und
            uszulaßen, und auch den hauptleuten als dicke sich daz gebort und en
            veilen kauf zu geben, und en ouch zu fulgen ob sie das gesinnen
            werden.
          </li>
          <li>
            Item das der herzoge von Sachsen und herzoge Hanns von Beyern und
            die andern herrn von Beyern und das Nydirland von Beyern der
            marggrafe von Brandenburg die von Babenberg Nurenberg Regispurg die
            sechse stete in dem Lusaczer lande und andere die doran stossen
            sullen unser heren frunden, icht uft die viende wusten, zueilen noch
            rathe der den also soliches enpholin ist.
          </li>
          <li>
            Item allin heren und steten die an die leger stossen das unsers
            heren des koniges frunde von siner gnade wegin schriben: daz sie dem
            leger zufuren was denne not ist, und das die hern ouch die strossin
            schirmen, und iczlicher ouch, die also zufuren werden, strack
            geleite haben und geleit werden von den hern die das zu tun habin.
            und wer daz geleite obirfure und breche, das man das ane gnade
            straffe.
          </li>
          <li>
            Item ob man icht gewinnen wurde von reisiger habe adir sust: wie man
            das halden sulle das zu stellen zu redlichkeit nach anzal der
            gewopneten lute und reisige und redelicher schutzen die bi dem
            geschicke weren.
          </li>
          <li>
            Item daz keiner der hauptmann wurde nichtes das der Hußen ist
            vordingen sal noch keinerlei vortedingen.
          </li>
          <li>
            Item das unße herr der konig hefticlichen gebiete under grossen und
            sweren pinen alles das in den notiln, die man den angeschlagen
            schriben sal, stet, das dem begriffen ansloge nachgegangen werde.
          </li>
          <li>
            Item das nimands, wer der sei, soliches dinstes noch luthe des
            begriffen anslages durch gelt gnade ader einiger andern sachen
            willen in keinir weiße uberlaßen und uberhaben werde.
          </li>
          <li>
            Item das solichen, die denne der vorgnannten lande Miessen und
            Beyern zu staden und stuwer geleget werden, von den herzogen und
            herrn von Mießen und Beyern mit iren kundigen und trefflichen
            frunden mechticlichen zugeschicket und gegeben werden, die auch
            anweisen und vorrichten mugen ko̊nnen und wissen was daran nuczlich
            zu thun sei.
            <ol type="a">
              <li>
                item sal auch niemands sunder der obgenanneten heren adir die
                sie darzu bescheiden werden rat wissen und gutdunken einegen
                trefflichen einen ader sache undirstehn zu thun sunder noch
                bequomlichen rathe alle sachin handiln.
              </li>
              <li>
                item des harstes, der gelegit wirt gen Meyßin werts, sal der
                herzoge von Sachsin durch sich und di sinen ein heuptmann sein
                dem vorstehin und besorgen und was zu thun unde zu laßin si, die
                beschieden, und den ouch die alzo geschicket werden gehorsam
                sein sullin. und in glicher maße sal herzoge Hanns von Beyern
                den andern die gein den orte sines landis bescheidin sin ein
                hauptman sein und thun.
              </li>
            </ol>
          </li>
          <li>
            Item daz unßer herr der konig, als wir von sinen frunden und auch us
            siner schrift die uns sine gnade an dem leczten alher gein Nurmberg
            gethan hat vorstanden haben das sine gnade lip und gut nit sparen
            wulle, mit seinem sone und den andern von Osteriche und ouch mit den
            getrewen von Merhern und andern der sinen ein mechtig legir
            denselben landen zu Merhern und Osterich zu schirme thun und
            schigken wolle, die ouch die keczer zu tilgen und ußzuroten allin
            iren fliß irzeigen.
          </li>
          <li>
            Item das der konig von Dennemarck, die Prussen, die hern us der
            Sleßye, und die sechse stete von Lusaczer lande sich auch
            mechticlichen legern an bequemliche stete gein den keczern, also
            doch das sie unserm volke, ab is einege not anginge, zu entrettunge
            hůlfe und troste komen mogen.
          </li>
          <li>
            Item dieweile sich der konig von Polan dicke irboten had zu den
            sachen zu thun, das stellen wir zu unßerm herrn dem konige ab man en
            auch schriben sulle adir nicht.
            <ol type="a">
              <li>
                item das unßer herr der ko̊nig dem herzogen von Burgundie, von
                Soffoy, von Schalun, und den steten von Braband, und andern, daz
                sie der cristenheit zu stewir ouch komen und schicken wollen,
                schriben und irmanen sal.
              </li>
              <li>
                item dem konige von Engelland zu schribin, mit dem unßer herre
                der konig in einunge ist, das her nach luthe der einunge dem
                cristinglowben mit den seinen und besundern mit schutzen zu
                staden und zu hulfe zu komen. so hoffen unsere herrn, das sie in
                sachin ouch trostlichen thun werden.
              </li>
              <li>
                item das unser herre der cardinal den obgenannten allen ouch von
                unsers heiligen vatir des babists wegin schribin umme sulche
                stuwer zu thun vormanen wolle.
              </li>
            </ol>
          </li>
          <li>
            Item so hoffen unsere herren, wenn unßer here der konig den
            obgnannten gůnstlichen vorschriben irmanen und frundlichen irsuchen
            werden, das sulche summe, die sine konigliche gnade zu Wiehenne vor
            sich genomen had, und mehir zu tegelichen krige wol kommen sollen.
          </li>
          <li>
            Item wenn die obgenannten harste in die legir komen werden, dornoch
            man denne merken wirdet das sich die sachen mit dem krige anlegin
            und handeln werden, so mag man darin rathen und zu rathe werden die
            sache zu meren und zu minnern und zu åndern an dem legir nach
            gelegenheit, darzu unsere heren nach ir vormogen umme alle zeit
            willig sin wollin.
          </li>
          <li>
            Item wer&apos; imands der umme gotis adir ritterschaft willen dem
            heiligen werke widder die ketzir zu stewir riten wulde, der sal
            durch aller heren lande geleite habin. und wer alsolichin angriffen
            odir beschedigen wurde, den sullin alle heren und stete verfulgen
            und vind sein und alsolche obirgreifen sunder alle gnade strafen.
            und sullin auch alsoliche, die riten werden von unßer hern wegin
            adir sust uf iren eigenen pfennig geriten, den cristenluthen, durch
            der land sie zihen werdin, keinen schadin zufůgen.
            <ol type="a">
              <li>
                item wurde auch imande, die zuriten wulden widder die keczer,
                nedirgezogen adir das sine genomen, dorzu sal der herre, in des
                lande das gescheen ist, von stund mit ganzir siner macht thun
                den ledigen und sine habe widder schaffen.
              </li>
            </ol>
          </li>
          <li>
            Item das man ausruffen sal, wenn die Hussen zusamenkomen werden: daz
            iczlicher den houptluthen an den enden do sie beschieden worden
            gehorsam zu sein und fridelichen unter enander zu leben. und
            wer&apos; einige vehede adir unwille zwischen imands, die sal
            genzlichen gestillet und gefredit sien bis igliche parteie widder zu
            sinen landen und heimwerts kummet. und wer ouch eine missetat tete,
            den sal der heuptmann, under dem her ist, strafen nach gelegenheit
            der sachen. und sal auch keinir, under des bevelniße solicher
            missetetiger were, ihn beschirmen, sunder behulfen darzu sein das
            der gestraffet werde.
            <ol type="a">
              <li>
                item sal man kein wurfilspiel gestatin, und keine gemeine frawen
                besundern auch wenne man zu velde zihet in das heer laßen. were
                auch das einige frawe magt adir juncfrawe genotzeigit wirde, wer
                das tete, den sal man strafen an alle gnade als sich das
                geburet.
              </li>
              <li>
                so sal auch nimand den andern die sulchen zog riten, sie weren
                von steten adir andern, schmehen mit worten adir werken. wer das
                darobir tete, der sulde gestraft werden als sich geborit. und
                soliche strafunge sal umme nimands willen vorsehen werden.
                <Qt
                  publication={PUBLICATIONS.TOMAN}
                  href="https://kramerius5.nkp.cz/view/uuid:0723c370-14ea-11dd-959f-000d606f5dc6?page=uuid:b36b7bcb-2d06-43ab-b8f8-a51501e7fe19"
                />
              </li>
            </ol>
          </li>
          <li>
            Item das unßer herr der cardinal von unsers heiligen vaters des
            babists wegin hefticlichen gebiete allen geistlichen fursten
            erzbischofin bischofin und prelaten den alsolichs zustet: das sie in
            iren geistlichen herlichkeiten bestellen wullen, das allewege in
            allen stiften clostern und kirchen eine meße peculial umme der
            keczerei willen geschee und das volg ouch dorzu erwecket wurde zu
            komen, und in allin predigin die luthe drmanit wurden das si
            inneclichen betin disse sache zum besten zu komen, und menneclichen
            ouch dorzu exhortiret werden zu deßin sachin zu thun, und ablas
            darzu verkundiget werde.
            <Qt
              publication={PUBLICATIONS.DRA8}
              href="https://www.digitale-sammlungen.de/de/view/bsb11833356?page=483"
              note="Č. 391, str. 467–470"
            />
          </li>
        </ol>
      </Col>
      <Col md={6}>
        <p>
          <b>
            Porady a usnesení našich pánů kurfiřtů, kteří nyní byli v
            Norimberku.
          </b>
        </p>
        <ol>
          <li>
            Předně aby přátelé našeho pána krále napsali městům A, B, C atd. i
            ostatním, aby na svůj náklad najala tolik lidí, kolik jim bylo
            určeno; a aby jim také hrady a města, kde mají ležet, byly ve vší
            počestnosti poslušny branami, věžemi i jinými věcmi a prodávaly jim
            potřeby, dokud tam budou ležet, bez úskoku.
          </li>
          <li>
            Item se našim pánům a jejich přátelům zdá, že ti, kdo jsou zahrnuti
            v největším rozpisu, jelikož je malý, mají zůstat na této straně
            Lesa na hradě Chamu (který patří vévodovi Hansovi) a ve Waldmünchenu
            (který patří Pflugovi), rovněž před Lesem, a tam čekat, dokud
            nepřijdou ostatní z nejbližšího rozpisu. A potom mají společně
            vtáhnout do ležení, kam jsou určeni, zvláště ke Stříbru a jinam.
          </li>
          <li>
            Item aby přátelé našeho pána krále napsali všem městům a hradům,
            které patří našemu pánu králi a jsou mu poslušny, aby vpouštěli a
            vypouštěli přátele našich pánů, které tam pošlou, a také hejtmany,
            kdykoli bude třeba, a prodávali jim potřeby a také je následovali,
            budou-li to žádat.
          </li>
          <li>
            Item aby vévoda saský a vévoda Hans bavorský a ostatní páni bavorští
            a Dolní Bavorsko, markrabě braniborský, ti z Bamberka, Norimberka a
            Řezna, Šestiměstí v Lužici a jiní, kdo s nimi sousedí, přispěchali
            přátelům našich pánů, kdykoli by nepřátelé pustošili, podle rady
            těch, jimž je to svěřeno.
          </li>
          <li>
            Item aby přátelé našeho pána krále jménem jeho milosti napsali všem
            pánům a městům, kteří sousedí s ležením, aby do ležení dováželi,
            čeho je třeba, a aby páni také chránili silnice, a aby každý, kdo
            bude takto dovážet, měl přímý glejt a byl provázen pány, jimž to
            přísluší. A kdo by glejt přestoupil a porušil, ať se to bez milosti
            trestá.
          </li>
          <li>
            Item kdyby se získalo něco z koní a výzbroje nebo jinak: jak se s
            tím má naložit – rozdělit to spravedlivě podle počtu ozbrojenců,
            jezdců a řádných střelců, kteří byli při té události.
          </li>
          <li>
            Item aby nikdo, kdo by se stal hejtmanem, nebral ve smluvní ochranu
            nic, co patří husitům, ani se toho nijak nezastával.
          </li>
          <li>
            Item aby náš pán král pod velkými a těžkými tresty přísně přikázal
            všechno, co stojí v listech, které se mají napsat těm, kdo jsou v
            rozpisu, totiž aby se ustanovený rozpis dodržel.
          </li>
          <li>
            Item aby nikdo, ať je kdokoli, nebyl pro peníze, přízeň ani pro nic
            jiného nijak zproštěn a osvobozen od takové služby a od lidí podle
            ustanoveného rozpisu.
          </li>
          <li>
            Item aby k těm, kdo budou položeni na pomoc a podporu výše
            jmenovaným zemím, Míšni a Bavorům, vévodové a páni z Míšně a Bavor
            mocně poslali a dali své znalé a přední přátele, kteří by také
            dovedli a věděli ukázat a zařídit, co je tam užitečné učinit.
            <ol type="a">
              <li>
                Také se nikdo nemá bez rady, vědomí a souhlasu výše jmenovaných
                pánů nebo těch, které k tomu určí, odvážit podniknout nějaké
                závažné usnesení (?) nebo věc, nýbrž má všechny věci vyřizovat
                podle náležité rady.
              </li>
              <li>
                Nad vojem, který bude položen směrem k Míšni, má být hejtmanem
                vévoda saský sám a skrze své lidi, má ho řídit a opatrovat a
                určovat, co se má činit a čeho nechat, a ti, kdo tam budou takto
                posláni, mu mají být poslušni. A stejně má vévoda Hans bavorský
                být hejtmanem ostatním, kteří budou určeni do končin jeho země,
                a tak činit.
              </li>
            </ol>
          </li>
          <li>
            Item aby náš pán král – jak jsme porozuměli od jeho přátel i z jeho
            listu, který nám jeho milost naposledy poslala sem do Norimberka, že
            jeho milost nechce šetřit životem ani statkem – se svým synem a
            ostatními z Rakous a také s věrnými z Moravy a dalšími svými zřídil
            a poslal mocné ležení na ochranu týchž zemí, Moravy a Rakous, a ti
            ať také vynaloží všechno úsilí, aby kacíře vyhladili a vykořenili.
          </li>
          <li>
            Item aby se král dánský, Prusové, páni ze Slezska a Šestiměstí z
            Lužice také mocně položili na vhodných místech proti kacířům, avšak
            tak, aby mohli našemu lidu, kdyby nastala nějaká nouze, přijít na
            záchranu, pomoc a útěchu.
          </li>
          <li>
            Item protože se král polský často nabízel, že v té věci pomůže,
            ponecháváme na našem pánu králi, zda se má psát i jemu, nebo ne.
            <ol type="a">
              <li>
                Aby náš pán král napsal a vyzval vévodu burgundského,
                savojského, ze Schalunu a města brabantská i jiné, aby také
                přišli a poslali na pomoc křesťanstvu.
              </li>
              <li>
                Napsat králi anglickému, s nímž je náš pán král ve spolku, aby
                podle znění spolku přišel se svými lidmi a zvláště se střelci
                křesťanské víře na pomoc a podporu. Naši páni doufají, že i oni
                budou v těch věcech nápomocni.
              </li>
              <li>
                Aby náš pán kardinál jménem našeho svatého otce papeže také
                napsal všem výše jmenovaným a napomenul je, aby takovou pomoc
                poskytli.
              </li>
            </ol>
          </li>
          <li>
            Item naši páni doufají, že když náš pán král výše jmenované laskavě
            obešle, vyzve a přátelsky požádá, přijde ke každodenní válce jistě
            takový počet, jaký si jeho královská milost předsevzala ve Vídni, i
            více.
          </li>
          <li>
            Item až výše jmenované voje přijdou do ležení a potom se uvidí, jak
            se věci války vyvíjejí a jak se vedou, může se o tom radit a usnést,
            zda věc v ležení podle okolností rozšířit, zmenšit nebo změnit, k
            čemuž chtějí být naši páni podle svých možností vždy ochotni.
          </li>
          <li>
            Item kdyby někdo chtěl pro Boha nebo pro rytířství jet na pomoc
            svatému dílu proti kacířům, má mít glejt zeměmi všech pánů. A kdo by
            takového napadl nebo poškodil, toho mají všichni páni a města stíhat
            a být mu nepřáteli a takové přestupky bez vší milosti trestat. A ti,
            kdo pojedou za naše pány nebo jinak na vlastní groš, nemají
            křesťanům, jejichž zeměmi potáhnou, působit žádnou škodu.
            <ol type="a">
              <li>
                Kdyby byl někdo z těch, kdo chtějí jet proti kacířům, zajat nebo
                oloupen o své, má pán, v jehož zemi se to stalo, ihned vší svou
                mocí učinit, aby ho vysvobodil a vrátil mu jeho jmění.
              </li>
            </ol>
          </li>
          <li>
            Item má se vyhlásit, až se husité shromáždí, aby byl každý poslušen
            hejtmanů v místech, kam byli určeni, a aby spolu žili v míru; a
            kdyby mezi kýmkoli byl nějaký svár nebo nevole, ať je zcela utišen a
            urovnán, dokud se každá strana nevrátí zpět do svých zemí a domů. A
            kdo by se dopustil nějakého zločinu, toho ať potrestá hejtman, pod
            nímž slouží, podle povahy věci; a nikdo, pod jehož velením by takový
            provinilec byl, ho nemá chránit, nýbrž má pomoci k tomu, aby byl
            potrestán.
            <ol type="a">
              <li>
                Nemá se dovolovat hra v kostky a nemají se do vojska pouštět
                nevěstky, zvláště když se táhne do pole. Kdyby byla znásilněna
                nějaká žena, děvečka nebo panna, kdo by to učinil, ať je bez
                milosti potrestán, jak se sluší.
              </li>
              <li>
                Také nikdo nemá tupit slovy ani skutky ostatní, kteří jedou na
                takové tažení, ať jsou z měst, nebo odjinud; kdo by to přesto
                učinil, má být potrestán, jak se sluší, a takový trest nemá být
                nikomu k vůli prominut.
              </li>
            </ol>
          </li>
          <li>
            Item aby náš pán kardinál jménem našeho svatého otce papeže přísně
            přikázal všem duchovním knížatům, arcibiskupům, biskupům a prelátům,
            jimž to přísluší, aby ve svých duchovních panstvích zařídili, aby se
            ve všech kapitulách, klášterech a kostelích stále sloužila zvláštní
            mše kvůli kacířství a aby byl lid také povzbuzen, aby na ni chodil,
            a aby byli lidé ve všech kázáních napomínáni, aby se vroucně
            modlili, aby tato věc dospěla k dobrému, a aby byl také každý
            vybízen, aby k těmto věcem přispěl, a aby se k tomu vyhlásily
            odpustky.
          </li>
        </ol>
      </Col>
    </Row>
  </>
)
