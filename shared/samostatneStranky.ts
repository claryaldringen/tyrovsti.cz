// Vygeneroval scripts/samostatne-stranky.mjs (spouští ho yarn dev i yarn build) – ručně neupravovat.
// Jazyk → id kotvy článku na složené stránce → adresa samostatné stránky článku. Bere ji ikonka OdkazNaClanek.
import { Language } from '../types'

export const SAMOSTATNE_STRANKY: Record<Language, Record<string, string>> = {
  cs: {
    'adam-jindrich-tyrovsky-z-einsiedlu':
      '/tyrovsti-z-einsiedlu/adam-jindrich-tyrovsky-z-einsiedlu',
    'badensko-falcka-valka': '/prehled-vojenskych-akci/badensko-falcka-valka',
    'bavorska-valka': '/prehled-vojenskych-akci/bavorska-valka',
    'berlichingenova-zasti': '/prehled-vojenskych-akci/berlichingenova-zasti',
    'bitva-na-krbavskem-poli':
      '/prehled-vojenskych-akci/bitva-na-krbavskem-poli',
    'bitva-u-domazlic-1466': '/prehled-vojenskych-akci/bitva-u-domazlic-1466',
    'bitva-u-kleckeho': '/prehled-vojenskych-akci/bitva-u-kleckeho',
    'bitva-u-mohace': '/prehled-vojenskych-akci/bitva-u-mohace',
    'bitva-u-nyrska-1468': '/prehled-vojenskych-akci/bitva-u-nyrska-1468',
    'bitva-u-varny': '/prehled-vojenskych-akci/bitva-u-varny',
    'bocklerska-valka': '/prehled-vojenskych-akci/bocklerska-valka',
    'boj-o-leno-ostroh-seeberg-1474-1475':
      '/prehled-vojenskych-akci/boj-o-leno-ostroh-seeberg-1474-1475',
    'boj-o-loket-1471': '/prehled-vojenskych-akci/boj-o-loket-1471',
    'boje-o-cesky-trun-po-albrechtovi':
      '/prehled-vojenskych-akci/boje-o-cesky-trun-po-albrechtovi',
    'boje-o-uhersky-trun-1440':
      '/prehled-vojenskych-akci/boje-o-uhersky-trun-1440',
    'boje-u-nyrska-1467': '/prehled-vojenskych-akci/boje-u-nyrska-1467',
    'borsengrunska-zasti': '/prehled-vojenskych-akci/borsengrunska-zasti',
    'bukovinska-vyprava': '/prehled-vojenskych-akci/bukovinska-vyprava',
    'cerne-vojsko': '/prehled-vojenskych-akci/cerne-vojsko',
    'ctvrta-litevsko-moskevska':
      '/prehled-vojenskych-akci/ctvrta-litevsko-moskevska',
    'dobyti-degenberga-1468': '/prehled-vojenskych-akci/dobyti-degenberga-1468',
    'dobyti-noveho-herstejna-1475':
      '/prehled-vojenskych-akci/dobyti-noveho-herstejna-1475',
    'dobyti-pajreka-1471-1472':
      '/prehled-vojenskych-akci/dobyti-pajreka-1471-1472',
    'dobyti-pusperka-1473': '/prehled-vojenskych-akci/dobyti-pusperka-1473',
    'dobyti-tepelskeho-klastera-1467':
      '/prehled-vojenskych-akci/dobyti-tepelskeho-klastera-1467',
    'dobyti-vimperka-vlachova-brezi-budkova-1468':
      '/prehled-vojenskych-akci/dobyti-vimperka-vlachova-brezi-budkova-1468',
    'doznivani-husitskych-valek':
      '/prehled-vojenskych-akci/doznivani-husitskych-valek',
    'dozsovo-povstani': '/prehled-vojenskych-akci/dozsovo-povstani',
    'druha-bitva-na-kosove-poli':
      '/prehled-vojenskych-akci/druha-bitva-na-kosove-poli',
    'druha-litevsko-moskevska':
      '/prehled-vojenskych-akci/druha-litevsko-moskevska',
    erb: '/tyrovsti-z-einsiedlu/erb',
    'falcka-valka-fridricha-vitezneho':
      '/prehled-vojenskych-akci/falcka-valka-fridricha-vitezneho',
    'filipa-seldenecka-rad-vozovy':
      '/nemecke-vojenske-rady-a-spisy/filipa-seldenecka-rad-vozovy',
    'filipa-seldenecka-spisy-o-sikovani-vojsk':
      '/nemecke-vojenske-rady-a-spisy/filipa-seldenecka-spisy-o-sikovani-vojsk',
    'glatzska-valka': '/prehled-vojenskych-akci/glatzska-valka',
    'hildesheimska-kolegiatni-zasti':
      '/prehled-vojenskych-akci/hildesheimska-kolegiatni-zasti',
    'hlohovsky-dedicky-spor': '/prehled-vojenskych-akci/hlohovsky-dedicky-spor',
    'hornicke-povstani-jachymov':
      '/prehled-vojenskych-akci/hornicke-povstani-jachymov',
    'hunyadiho-dlouhe-tazeni':
      '/prehled-vojenskych-akci/hunyadiho-dlouhe-tazeni',
    'husitske-vpady-spis': '/prehled-vojenskych-akci/husitske-vpady-spis',
    'instrukce-markrabi-albrechta-o-hajeni-vozoveho-siku':
      '/nemecke-vojenske-rady-a-spisy/instrukce-markrabi-albrechta-o-hajeni-vozoveho-siku',
    'jan-tyrovsky-z-einsiedlu':
      '/tyrovsti-z-einsiedlu/jan-tyrovsky-z-einsiedlu',
    'jana-hajka-z-hodetina-rad-vojensky':
      '/ceske-vojenske-rady-a-spisy/jana-hajka-z-hodetina-rad-vojensky',
    'jihonemecka-mestska-valka':
      '/prehled-vojenskych-akci/jihonemecka-mestska-valka',
    'jindrich-jakub-tyrovsky-z-einsiedlu':
      '/tyrovsti-z-einsiedlu/jindrich-jakub-tyrovsky-z-einsiedlu',
    'jindrich-tyrovsky-z-einsiedlu':
      '/tyrovsti-z-einsiedlu/jindrich-tyrovsky-z-einsiedlu',
    'jiskrova-vojska-na-slovensku':
      '/prehled-vojenskych-akci/jiskrova-vojska-na-slovensku',
    'jost-z-einsiedlu': '/tyrovsti-z-einsiedlu/jost-z-einsiedlu',
    kabat: '/muzsky-odev/kabat',
    'kaplirovo-zasti-pasov': '/prehled-vojenskych-akci/kaplirovo-zasti-pasov',
    'knezska-valka': '/prehled-vojenskych-akci/knezska-valka',
    'konec-rodu': '/tyrovsti-z-einsiedlu/posledni-tyrovsti',
    'kopidlanska-valka-1507-1517':
      '/prehled-vojenskych-akci/kopidlanska-valka-1507-1517',
    'ktoz-jsu-bozi-bojovnici':
      '/ceske-vojenske-rady-a-spisy/ktoz-jsu-bozi-bojovnici',
    'kutnohorska-bourka': '/prehled-vojenskych-akci/kutnohorska-bourka',
    'landshutska-dedicka-valka':
      '/prehled-vojenskych-akci/landshutska-dedicka-valka',
    lipany: '/prehled-vojenskych-akci/lipany',
    'litevska-obcanska-valka':
      '/prehled-vojenskych-akci/litevska-obcanska-valka',
    'mobilizacni-plan-kurfirsta-albrechta-1477':
      '/nemecke-vojenske-rady-a-spisy/mobilizacni-plan-kurfirsta-albrechta-1477',
    'mohucska-zasti': '/prehled-vojenskych-akci/mohucska-zasti',
    'navrhy-kurfirstu-1426':
      '/nemecke-vojenske-rady-a-spisy/navrhy-kurfirstu-1426',
    'nemecka-selska-valka': '/prehled-vojenskych-akci/nemecka-selska-valka',
    'norimberske-navrhy-1430':
      '/nemecke-vojenske-rady-a-spisy/norimberske-navrhy-1430',
    'norimbersky-rad-vozovy':
      '/nemecke-vojenske-rady-a-spisy/norimbersky-rad-vozovy',
    'oblehani-belehradu-1456':
      '/prehled-vojenskych-akci/oblehani-belehradu-1456',
    'oblehani-loket-sliky-1471':
      '/prehled-vojenskych-akci/oblehani-loket-sliky',
    'oblehani-sionu': '/prehled-vojenskych-akci/oblehani-sionu',
    'oblehani-smedereva-1439':
      '/prehled-vojenskych-akci/oblehani-smedereva-1439',
    'oblezeni-veseli-a-horazdovic-1477-1478':
      '/prehled-vojenskych-akci/oblezeni-veseli-a-horazdovic-1477-1478',
    obuv: '/muzsky-odev/obuv',
    'odboj-podebradskych-vs-korvin':
      '/prehled-vojenskych-akci/odboj-podebradskych-vs-korvin',
    'osmanske-dobyti-bosny': '/prehled-vojenskych-akci/osmanske-dobyti-bosny',
    'osmanske-dobyti-srbska': '/prehled-vojenskych-akci/osmanske-dobyti-srbska',
    'osmanske-tazeni-do-sedmihradska-1438':
      '/prehled-vojenskych-akci/osmanske-tazeni-do-sedmihradska-1438',
    'osmansko-uherska-valka-1463-1483':
      '/prehled-vojenskych-akci/osmansko-uherska-valka-1463-1483',
    'osmansko-uherska-valka-1492-1495':
      '/prehled-vojenskych-akci/osmansko-uherska-valka-1492-1495',
    'osmansko-uherska-valka-1521-1526':
      '/prehled-vojenskych-akci/osmansko-uherska-valka-1521-1526',
    plast: '/muzsky-odev/plast',
    'pokryvky-hlavy': '/muzsky-odev/pokryvky-hlavy',
    'polsko-turecka-valka': '/prehled-vojenskych-akci/polsko-turecka-valka',
    'polsko-uherska-valka-1474':
      '/prehled-vojenskych-akci/polsko-uherska-valka-1474',
    'poprava-jana-smirickeho':
      '/prehled-vojenskych-akci/poprava-jana-smirickeho',
    'porazka-gutstejna-u-plzne-1478':
      '/prehled-vojenskych-akci/porazka-gutstejna-u-plzne-1478',
    'povstani-1517': '/prehled-vojenskych-akci/povstani-1517',
    'povstani-magnatu-proti-matyasovi-1459':
      '/prehled-vojenskych-akci/povstani-magnatu-proti-matyasovi-1459',
    'povstani-slovenskych-hornich-mest':
      '/prehled-vojenskych-akci/povstani-slovenskych-hornich-mest',
    'povstani-szekelyu-1492': '/prehled-vojenskych-akci/povstani-szekelyu-1492',
    'prazska-defenestrace-1483':
      '/prehled-vojenskych-akci/prazska-defenestrace-1483',
    'pruske-povstani': '/prehled-vojenskych-akci/pruske-povstani',
    'prvni-litevsko-moskevska':
      '/prehled-vojenskych-akci/prvni-litevsko-moskevska',
    'prvni-markrabska-valka': '/prehled-vojenskych-akci/prvni-markrabska-valka',
    'prvni-oblehani-belehradu-1440':
      '/prehled-vojenskych-akci/prvni-oblehani-belehradu-1440',
    'rad-a-prisahy-svycarskych-sprisezencu':
      '/nemecke-vojenske-rady-a-spisy/rad-a-prisahy-svycarskych-sprisezencu',
    'rad-vojensky-markrabi-albrechta':
      '/nemecke-vojenske-rady-a-spisy/rad-vojensky-markrabi-albrechta',
    'rad-vojensky-vevody-albrechta-rakouskeho':
      '/nemecke-vojenske-rady-a-spisy/rad-vojensky-vevody-albrechta-rakouskeho',
    'rad-vozovy-rytiru-nemeckych':
      '/nemecke-vojenske-rady-a-spisy/rad-vozovy-rytiru-nemeckych',
    'rakousko-uherska-valka-1446':
      '/prehled-vojenskych-akci/rakousko-uherska-valka-1446',
    'rakousky-bratrovrazedny-valka':
      '/prehled-vojenskych-akci/rakousky-bratrovrazedny-valka',
    'razie-albrechta-iv-na-lupice-1470':
      '/prehled-vojenskych-akci/razie-albrechta-iv-na-lupice-1470',
    reiterkrieg: '/prehled-vojenskych-akci/reiterkrieg',
    'rezenska-valka': '/prehled-vojenskych-akci/rezenska-valka',
    'rezenska-zasti-zaunruda-gutstejna-svamberku-1475-1479':
      '/prehled-vojenskych-akci/rezenska-zasti-zaunruda-gutstejna-svamberku-1475-1479',
    rozrod: '/tyrovsti-z-einsiedlu/rozrod',
    'rytirska-valka': '/prehled-vojenskych-akci/rytirska-valka',
    'sasky-bratrovrazedny-valka':
      '/prehled-vojenskych-akci/saska-bratrovrazedna-valka',
    'sekularizace-pruska': '/prehled-vojenskych-akci/sekularizace-pruska',
    'snemovni-zapis-o-hotovosti':
      '/ceske-vojenske-rady-a-spisy/snemovni-zapis-o-hotovosti',
    'soesterska-zasti': '/prehled-vojenskych-akci/soesterska-zasti',
    'spiknuti-vitez-janus-pannonius':
      '/prehled-vojenskych-akci/spiknuti-vitez-janus-pannonius',
    'spodni-odev': '/muzsky-odev/spodni-odev',
    'spor-o-ladislava-pohrobka':
      '/prehled-vojenskych-akci/spor-o-ladislava-pohrobka',
    'spor-z-plavna-vladislav':
      '/prehled-vojenskych-akci/spor-z-plavna-vladislav',
    'stetinska-dedicka-valka':
      '/prehled-vojenskych-akci/stetinska-dedicka-valka',
    sukne: '/muzsky-odev/sukne',
    'svabska-valka': '/prehled-vojenskych-akci/svabska-valka',
    'synove-jindrichovi': '/tyrovsti-z-einsiedlu/synove-jindrichovi',
    tarce: '/vyzbroj-a-vystroj/tarce',
    'tatarske-vpady-1500': '/prehled-vojenskych-akci/tatarske-vpady-1500',
    'tatarsky-vpad-1482': '/prehled-vojenskych-akci/tatarsky-vpad-1482',
    'tatarsky-vpad-lopuszno': '/prehled-vojenskych-akci/tatarsky-vpad-lopuszno',
    'tazeni-gutstejna-plavna-cheb-1469':
      '/prehled-vojenskych-akci/tazeni-gutstejna-plavna-cheb-1469',
    'tazeni-jiriho-na-prahu': '/prehled-vojenskych-akci/tazeni-jiriho-na-prahu',
    'tazeni-pluha-tachov-plzen-1468':
      '/prehled-vojenskych-akci/tazeni-pluha-tachov-plzen-1468',
    'tazeni-podebrad-proti-plavnu-1469':
      '/prehled-vojenskych-akci/tazeni-podebrad-proti-plavnu-1469',
    'tazeni-sestimesti-proti-vartemberkum':
      '/prehled-vojenskych-akci/tazeni-sestimesti-proti-vartemberkum',
    'tazeni-waldekara-na-klatovsko-1473':
      '/prehled-vojenskych-akci/tazeni-waldekara-na-klatovsko-1473',
    'trestne-tazeni-chebu-proti-hyncikovi-pluhovi-1477':
      '/prehled-vojenskych-akci/trestne-tazeni-chebu-proti-hyncikovi-pluhovi-1477',
    'trestne-tazeni-vevodu-proti-bocklerum':
      '/prehled-vojenskych-akci/trestne-tazeni-vevodu-proti-bocklerum',
    'treti-litevsko-moskevska':
      '/prehled-vojenskych-akci/treti-litevsko-moskevska',
    'trinactileta-valka': '/prehled-vojenskych-akci/trinactileta-valka',
    'umluva-v-grotkove': '/nemecke-vojenske-rady-a-spisy/umluva-v-grotkove',
    'usneseni-frankfurtske-1427':
      '/nemecke-vojenske-rady-a-spisy/usneseni-frankfurtske-1427',
    'usneseni-norimberske':
      '/nemecke-vojenske-rady-a-spisy/usneseni-norimberske',
    'usneseni-norimberske-o-radu-pro-tazeni-do-cech':
      '/nemecke-vojenske-rady-a-spisy/usneseni-norimberske-o-radu-pro-tazeni-do-cech',
    'usneseni-slezske-1429':
      '/nemecke-vojenske-rady-a-spisy/usneseni-slezske-1429',
    'utok-kolovratsko-volfstejnskeho-klanu-na-chebsko-1471':
      '/prehled-vojenskych-akci/utok-kolovratsko-volfstejnskeho-klanu-na-chebsko-1471',
    uvod: '/vyzbroj-a-vystroj/zbroj',
    'vaclava-vlcka-z-cenova-nauceni-ku-krali-vladislavi-kterak-se-maji-sikovati-jizdni-pesi-i-vozy':
      '/ceske-vojenske-rady-a-spisy/nauceni-vaclava-vlcka-z-cenova',
    'valka-jiriho-proti-strakonicke-jednote':
      '/prehled-vojenskych-akci/valka-jiriho-proti-strakonicke-jednote',
    'valka-o-uhersky-trun-1490-1492':
      '/prehled-vojenskych-akci/valka-o-uhersky-trun-1490-1492',
    'valka-proti-zelenohorske-jednote':
      '/prehled-vojenskych-akci/valka-proti-zelenohorske-jednote',
    'valka-se-sliky-1501': '/prehled-vojenskych-akci/valka-se-sliky-1501',
    'vegetius-o-vozove-hradbe-cgm-356':
      '/nemecke-vojenske-rady-a-spisy/vegetius-o-vozove-hradbe-cgm-356',
    'vojtech-ignac-tyrovsky-z-einsiedlu':
      '/tyrovsti-z-einsiedlu/vojtech-ignac-tyrovsky-z-einsiedlu',
    'vozovy-rad-frankfurtsky':
      '/nemecke-vojenske-rady-a-spisy/vozovy-rad-frankfurtsky',
    'vpady-bratriku': '/prehled-vojenskych-akci/vpady-bratriku',
    waldshuterkrieg: '/prehled-vojenskych-akci/waldshuterkrieg',
    'wurttemberska-valka': '/prehled-vojenskych-akci/wurttemberska-valka',
    'zasti-bronska-kocovskeho-s-wittelsbachy-1475-1476':
      '/prehled-vojenskych-akci/zasti-bronska-kocovskeho-s-wittelsbachy-1475-1476',
    'zasti-elsenbergu-nothaftu-proti-virspekum-1471':
      '/prehled-vojenskych-akci/zasti-elsenbergu-nothaftu-proti-virspekum-1471',
    'zasti-volfstejna-na-trebli':
      '/prehled-vojenskych-akci/zasti-volfstejna-na-trebli',
    'zizkovo-tazeni-do-uher':
      '/ceske-vojenske-rady-a-spisy/zizkovo-tazeni-do-uher',
    'zizkuv-vojensky-rad': '/ceske-vojenske-rady-a-spisy/zizkuv-vojensky-rad',
  },
  en: {
    'adalbert-ignatius-of-einsiedl':
      '/tyrovsky-of-einsiedl/adalbert-ignatius-of-einsiedl',
    'adam-henry-of-einsiedl': '/tyrovsky-of-einsiedl/adam-henry-of-einsiedl',
    armour: '/arms-and-armour/armour',
    'bavarian-war': '/military-campaigns/bavarian-war',
    'black-army': '/military-campaigns/black-army',
    cloak: '/mens-clothing/cloak',
    'coat-of-arms': '/tyrovsky-of-einsiedl/coat-of-arms',
    doublet: '/mens-clothing/doublet',
    'duke-albrecht-of-austrias-military-order':
      '/german-military-orders-and-writings/duke-albrecht-of-austrias-military-order',
    'elector-albrechts-mobilisation-plan-1477':
      '/german-military-orders-and-writings/elector-albrechts-mobilisation-plan-1477',
    'electors-proposals-1426':
      '/german-military-orders-and-writings/electors-proposals-1426',
    'family-tree': '/tyrovsky-of-einsiedl/family-tree',
    footwear: '/mens-clothing/footwear',
    'frankfurt-resolution-1427':
      '/german-military-orders-and-writings/frankfurt-resolution-1427',
    'frankfurt-wagon-order':
      '/german-military-orders-and-writings/frankfurt-wagon-order',
    gown: '/mens-clothing/gown',
    'grottkau-agreement':
      '/german-military-orders-and-writings/grottkau-agreement',
    headwear: '/mens-clothing/headwear',
    'henry-jacob-of-einsiedl': '/tyrovsky-of-einsiedl/henry-jacob-of-einsiedl',
    'henry-of-einsiedl': '/tyrovsky-of-einsiedl/henry-of-einsiedl',
    'jobst-of-einsiedl': '/tyrovsky-of-einsiedl/jobst-of-einsiedl',
    'john-of-einsiedl': '/tyrovsky-of-einsiedl/john-of-einsiedl',
    'margrave-albrechts-military-order':
      '/german-military-orders-and-writings/margrave-albrechts-military-order',
    'margraves-instruction-on-defending-the-wagon-fort':
      '/german-military-orders-and-writings/margraves-instruction-on-defending-the-wagon-fort',
    'nuremberg-proposals-1430':
      '/german-military-orders-and-writings/nuremberg-proposals-1430',
    'nuremberg-resolution':
      '/german-military-orders-and-writings/nuremberg-resolution',
    'nuremberg-resolution-on-the-order-for-the-campaign-into-bohemia':
      '/german-military-orders-and-writings/nuremberg-order-for-the-bohemian-campaign-1431',
    'nuremberg-wagon-order':
      '/german-military-orders-and-writings/nuremberg-wagon-order',
    'order-and-oaths-of-the-swiss-confederates':
      '/german-military-orders-and-writings/order-and-oaths-of-the-swiss-confederates',
    'philip-of-seldenecks-wagon-order':
      '/german-military-orders-and-writings/philip-of-seldenecks-wagon-order',
    'philip-of-seldenecks-writings-on-battle-order':
      '/german-military-orders-and-writings/philip-of-seldenecks-writings-on-battle-order',
    'silesian-resolution-1429':
      '/german-military-orders-and-writings/silesian-resolution-1429',
    'sons-of-henry': '/tyrovsky-of-einsiedl/sons-of-henry',
    targe: '/arms-and-armour/targe',
    'the-bohemian-diets-protocol-about-soldiers-contingents-in-regions':
      '/czech-military-orders-and-writings/bohemian-diets-protocol-1470',
    'the-last-tyrovsky': '/tyrovsky-of-einsiedl/the-last-tyrovsky',
    'the-so-called-military-order-of-jan-hajek-of-hodetin':
      '/czech-military-orders-and-writings/the-so-called-military-order-of-jan-hajek-of-hodetin',
    'the-so-called-zizkas-military-order':
      '/czech-military-orders-and-writings/the-so-called-zizkas-military-order',
    undergarments: '/mens-clothing/undergarments',
    'vaclav-vlcek-of-cenov-handbook-to-king-vladislaus-how-to-make-formations-of-cavalry-infantry-and-wagons':
      '/czech-military-orders-and-writings/handbook-of-vaclav-vlcek-of-cenov',
    'vegetius-on-the-wagon-fort-cgm-356':
      '/german-military-orders-and-writings/vegetius-on-the-wagon-fort-cgm-356',
    'wagon-order-of-german-knights':
      '/german-military-orders-and-writings/wagon-order-of-german-knights',
    'waldshut-war': '/military-campaigns/waldshut-war',
    'ye-who-are-warriors-of-god':
      '/czech-military-orders-and-writings/ye-who-are-warriors-of-god',
    'zizkas-military-campaign-to-hungary':
      '/czech-military-orders-and-writings/zizkas-military-campaign-to-hungary',
  },
  de: {
    'adalbert-ignaz-von-einsiedl':
      '/tyrovsky-von-einsiedl/adalbert-ignaz-von-einsiedl',
    'adam-heinrich-von-einsiedl':
      '/tyrovsky-von-einsiedl/adam-heinrich-von-einsiedl',
    armour: '/waffen-und-ruestung/ruestung',
    'bavarian-war': '/feldzuege/bayerischer-krieg',
    cloak: '/herrenkleidung/mantel',
    'coat-of-arms': '/tyrovsky-von-einsiedl/wappen',
    'die-letzten-tyrovsky': '/tyrovsky-von-einsiedl/die-letzten-tyrovsky',
    doublet: '/herrenkleidung/wams',
    'duke-albrecht-of-austrias-military-order':
      '/deutsche-militaerordnungen/militaerordnung-herzog-albrechts-von-oesterreich',
    'einung-zu-grottkau': '/deutsche-militaerordnungen/einung-zu-grottkau',
    'family-tree': '/tyrovsky-von-einsiedl/stammbaum',
    footwear: '/herrenkleidung/schuhwerk',
    'frankfurt-resolution-1427':
      '/deutsche-militaerordnungen/frankfurter-beschluss-1427',
    'frankfurt-wagon-order':
      '/deutsche-militaerordnungen/frankfurter-wagenordnung',
    gown: '/herrenkleidung/rock',
    headwear: '/herrenkleidung/kopfbedeckungen',
    'heinrich-jakob-von-einsiedl':
      '/tyrovsky-von-einsiedl/heinrich-jakob-von-einsiedl',
    'henry-of-einsiedl': '/tyrovsky-von-einsiedl/heinrich-von-einsiedl',
    'jobst-of-einsiedl': '/tyrovsky-von-einsiedl/jobst-von-einsiedl',
    'johann-von-einsiedl': '/tyrovsky-von-einsiedl/johann-von-einsiedl',
    'margrave-albrechts-military-order':
      '/deutsche-militaerordnungen/militaerordnung-des-markgrafen-albrecht',
    'margraves-instruction-on-defending-the-wagon-fort':
      '/deutsche-militaerordnungen/instruktion-zur-verteidigung-der-wagenburg',
    'mobilmachungsplan-des-kurfuersten-albrecht-1477':
      '/deutsche-militaerordnungen/mobilmachungsplan-des-kurfuersten-albrecht-1477',
    'nuernberger-vorschlaege-1430':
      '/deutsche-militaerordnungen/nuernberger-vorschlaege-1430',
    'nuremberg-resolution': '/deutsche-militaerordnungen/nuernberger-beschluss',
    'nuremberg-resolution-on-the-order-for-the-campaign-into-bohemia':
      '/deutsche-militaerordnungen/nuernberger-ordnung-boehmenzug-1431',
    'nuremberg-wagon-order':
      '/deutsche-militaerordnungen/nuernberger-wagenordnung',
    'ordnung-und-eide-der-eidgenossen':
      '/deutsche-militaerordnungen/ordnung-und-eide-der-eidgenossen',
    'philip-of-seldenecks-wagon-order':
      '/deutsche-militaerordnungen/wagenordnung-philipps-von-seldeneck',
    'philipp-von-seldenecks-schriften-ueber-die-schlachtordnung':
      '/deutsche-militaerordnungen/philipp-von-seldenecks-schriften-ueber-die-schlachtordnung',
    'silesian-resolution-1429':
      '/deutsche-militaerordnungen/schlesischer-beschluss-1429',
    'soehne-heinrichs': '/tyrovsky-von-einsiedl/soehne-heinrichs',
    targe: '/waffen-und-ruestung/tartsche',
    'the-bohemian-diets-protocol-about-soldiers-contingents-in-regions':
      '/boehmische-militaerordnungen/landtagsbeschluss-1470',
    'the-so-called-military-order-of-jan-hajek-of-hodetin':
      '/boehmische-militaerordnungen/militaerordnung-des-jan-hajek-von-hodetin',
    'the-so-called-zizkas-military-order':
      '/boehmische-militaerordnungen/zizka-militaerordnung',
    undergarments: '/herrenkleidung/unterkleidung',
    'vaclav-vlcek-of-cenov-handbook-to-king-vladislaus-how-to-make-formations-of-cavalry-infantry-and-wagons':
      '/boehmische-militaerordnungen/handbuch-des-vaclav-vlcek-von-cenov',
    'vegetius-ueber-die-wagenburg-cgm-356':
      '/deutsche-militaerordnungen/vegetius-ueber-die-wagenburg-cgm-356',
    'vorschlaege-der-kurfuersten-1426':
      '/deutsche-militaerordnungen/vorschlaege-der-kurfuersten-1426',
    'wagon-order-of-german-knights':
      '/deutsche-militaerordnungen/wagenordnung-des-deutschen-ordens',
    'waldshut-war': '/feldzuege/waldshuterkrieg',
    'ye-who-are-warriors-of-god':
      '/boehmische-militaerordnungen/ihr-die-ihr-gottes-krieger-seid',
    'zizkas-military-campaign-to-hungary':
      '/boehmische-militaerordnungen/zizkas-feldzug-nach-ungarn',
  },
  it: {
    'accordo-di-grottkau': '/ordinanze-militari-tedesche/accordo-di-grottkau',
    'adalberto-ignazio-di-einsiedl':
      '/tyrovsky-di-einsiedl/adalberto-ignazio-di-einsiedl',
    'adamo-enrico-di-einsiedl':
      '/tyrovsky-di-einsiedl/adamo-enrico-di-einsiedl',
    'albero-genealogico': '/tyrovsky-di-einsiedl/albero-genealogico',
    'bavarian-war': '/campagne-militari/guerra-bavarese',
    'biancheria-intima': '/abbigliamento-maschile/biancheria-intima',
    calzature: '/abbigliamento-maschile/calzature',
    copricapo: '/abbigliamento-maschile/copricapo',
    'enrico-di-einsiedl': '/tyrovsky-di-einsiedl/enrico-di-einsiedl',
    'enrico-giacomo-di-einsiedl':
      '/tyrovsky-di-einsiedl/enrico-giacomo-di-einsiedl',
    farsetto: '/abbigliamento-maschile/farsetto',
    'figli-di-enrico': '/tyrovsky-di-einsiedl/figli-di-enrico',
    'giovanni-di-einsiedl': '/tyrovsky-di-einsiedl/giovanni-di-einsiedl',
    'gli-ultimi-tyrovsky': '/tyrovsky-di-einsiedl/gli-ultimi-tyrovsky',
    introduzione: '/armi-e-armature/armatura',
    'istruzione-del-margravio-sulla-difesa-del-forte-dei-carri':
      '/ordinanze-militari-tedesche/istruzione-del-margravio-sulla-difesa-del-forte-dei-carri',
    'jobst-di-einsiedl': '/tyrovsky-di-einsiedl/jobst-di-einsiedl',
    'la-cosiddetta-ordinanza-militare-di-jan-hajek-di-hodetin':
      '/ordinanze-militari-ceche/la-cosiddetta-ordinanza-militare-di-jan-hajek-di-hodetin',
    mantello: '/abbigliamento-maschile/mantello',
    'manuale-di-vaclav-vlcek-di-cenov-per-il-re-vladislao-come-disporre-formazioni-di-cavalleria-fanteria-e-carri':
      '/ordinanze-militari-ceche/manuale-di-vaclav-vlcek-di-cenov',
    'ordinanza-dei-carri-dei-cavalieri-teutonici':
      '/ordinanze-militari-tedesche/ordinanza-dei-carri-dei-cavalieri-teutonici',
    'ordinanza-dei-carri-di-francoforte':
      '/ordinanze-militari-tedesche/ordinanza-dei-carri-di-francoforte',
    'ordinanza-dei-carri-di-norimberga':
      '/ordinanze-militari-tedesche/ordinanza-dei-carri-di-norimberga',
    'ordinanza-dei-carri-di-seldeneck':
      '/ordinanze-militari-tedesche/ordinanza-dei-carri-di-seldeneck',
    'ordinanza-e-giuramenti-dei-confederati-svizzeri':
      '/ordinanze-militari-tedesche/ordinanza-e-giuramenti-dei-confederati-svizzeri',
    'ordinanza-militare-del-duca-albrecht-d-austria':
      '/ordinanze-militari-tedesche/ordinanza-militare-del-duca-albrecht-d-austria',
    'ordinanza-militare-del-margravio-albrecht':
      '/ordinanze-militari-tedesche/ordinanza-militare-del-margravio-albrecht',
    'piano-di-mobilitazione-dell-elettore-albrecht-1477':
      '/ordinanze-militari-tedesche/piano-di-mobilitazione-dell-elettore-albrecht-1477',
    'proposte-dei-principi-elettori-1426':
      '/ordinanze-militari-tedesche/proposte-dei-principi-elettori-1426',
    'proposte-di-norimberga-1430':
      '/ordinanze-militari-tedesche/proposte-di-norimberga-1430',
    'risoluzione-di-francoforte-1427':
      '/ordinanze-militari-tedesche/risoluzione-di-francoforte-1427',
    'risoluzione-di-norimberga':
      '/ordinanze-militari-tedesche/risoluzione-di-norimberga',
    'risoluzione-di-norimberga-sull-ordinanza-per-la-campagna-in-boemia':
      '/ordinanze-militari-tedesche/ordinanza-per-la-campagna-in-boemia-1431',
    'risoluzione-slesiana-1429':
      '/ordinanze-militari-tedesche/risoluzione-slesiana-1429',
    'scritti-di-seldeneck-sull-ordinamento-delle-truppe':
      '/ordinanze-militari-tedesche/scritti-di-seldeneck-sull-ordinamento-delle-truppe',
    stemma: '/tyrovsky-di-einsiedl/stemma',
    targa: '/armi-e-armature/targa',
    'the-bohemian-diets-protocol-about-soldiers-contingents-in-regions':
      '/ordinanze-militari-ceche/protocollo-della-dieta-boema-1470',
    'the-so-called-zizkas-military-order':
      '/ordinanze-militari-ceche/ordinanza-militare-di-zizka',
    'vegezio-sul-forte-dei-carri-cgm-356':
      '/ordinanze-militari-tedesche/vegezio-sul-forte-dei-carri-cgm-356',
    veste: '/abbigliamento-maschile/veste',
    'voi-che-siete-guerrieri-di-dio':
      '/ordinanze-militari-ceche/voi-che-siete-guerrieri-di-dio',
    'waldshut-war': '/campagne-militari/guerra-di-waldshut',
    'zizkas-military-campaign-to-hungary':
      '/ordinanze-militari-ceche/campagna-di-zizka-in-ungheria',
  },
}
