// Italština stránky Vlčkova řádu (?lang=it) – viz texty.js. Citáty Vlčka jsou doslova z italského článku
// (components/Articles/it/ordinanze/ManualeVaclavVlcek.tsx, italská verze anglického překladu Kryštofa Šámala),
// vynechaná místa „ … “; stejné úryvky jako v texty-en.js. Úryvky Vlčka v titulcích a popisech kroků jsou také z článku.
// Pojmy jako v článku (který ale pojmy nesjednocuje – stracence jsou v něm i „ali laterali“, „distaccamento“, „settori“):
// voj, valný hauf i hlavní voj = corpo principale, hauf/haufec = corpo, haufek = squadra, stracence = squadre laterali,
// honci (i hončí korouhev, předvoj) = avanguardia, posilci = rinforzi, harcovníci = scaramucciatori, koněberci =
// esploratori (článek má jen „facciano ricognizione“), picovníci = saccheggiatori, pavézník = pavesaro, sudličník =
// alabardiere, kopiník = lanciere, střelci = tiratori, korouhev = stendardo, praporec = pennone (jako „venlein“ ve
// švýcarských řádech), hejtman = hauptmann, vozová hradba = forte dei carri (ustálené na italském webu), plac = piazza,
// krajní/prostřední řada = fila laterale/centrale, houfnice = obice, šik = schiera. Čísla it-IT: 1000, 20.000.

export default {
  // podle klíče scény (?scena=): nazev (nabídka) a titulek (záložka, og) mají jen situace, šiky je skládají z počtu
  sceny: {
    100: { citat: "Cento cavalieri devono essere disposti in questo modo: 20 cavalieri nell'avanguardia, 30 nei rinforzi e 50 nel corpo principale dietro di essi. Ciascun corpo deve avere un anziano che lo conduca, e in quella formazione di 50 cavalieri vi devono essere due tiratori (a cavallo) su ciascun lato, due lancieri (a cavallo) in punta, tre dietro di essi e poi procedano in file di quattro." },
    200: { citat: "Duecento cavalieri devono essere disposti in questo modo: 100 cavalieri devono essere assegnati come rinforzi al primo contingente, due ali laterali, 25 cavalieri su un lato, 35 sull'altro, e 140 cavalieri nel corpo principale. Nella prima ala laterale, due in punta, tre dietro di essi, poi procedano in file di quattro. E nella seconda ala laterale, tre in punta, quattro dietro di essi, poi procedano in file di cinque." },
    300: { citat: "Trecento cavalieri devono essere disposti in questo modo: su un lato un distaccamento di 32 cavalieri, sull'altro un distaccamento di 42 cavalieri, e nel corpo principale 226 cavalieri. Su un lato tre in punta, quattro dietro di essi, e poi cinque in fila. Ciascun corpo sia condotto da uno, e nel corpo principale cinque in testa, sei dietro di essi, e poi procedano in file di sette." },
    400: { citat: "Quattrocento cavalieri devono essere disposti in questo modo: un gruppo di 50 cavalieri su un lato - 3 in punta, 4 dietro di essi, e poi in file di quattro. Nel gruppo dell'altro lato, cento cavalieri - cinque in punta, sei dietro di essi, e sei in fila. Nel corpo principale vi siano 250 cavalieri - 5 in punta, 6 dietro di essi, 7 dietro a questi, e poi procedano in file di otto. E ciascun corpo sia condotto da uno." },
    500: { citat: "Cinquecento cavalieri devono essere disposti in questo modo: su entrambi i lati un distaccamento di 80 cavalieri - 4 in punta, 5 dietro di essi, e poi in file di sei. Vi sono 350 cavalieri nel corpo principale, 5 in punta, 6 dietro di essi, e poi procedano in file di otto." },
    600: { citat: "Seicento cavalieri devono essere disposti in questo modo: 100 cavalieri nei settori su ciascun lato - 5 in punta, 6 dietro di essi, e poi 7 in fila. 400 cavalieri nel corpo principale, 7 in punta, 9 dietro di essi, e poi in file di 11." },
    700: { citat: "Settecento cavalieri devono essere disposti in questo modo: 125 cavalieri in ciascuno dei due settori estremi, 5 in punta, 6 dietro di essi, e poi 7 in fila. 450 cavalieri nel corpo principale, 7 in punta, 9 dietro di essi, e poi procedano in formazione di 11 in fila." },
    800: { citat: "Ottocento cavalieri devono essere disposti in questo modo: due squadre laterali di 150 cavalieri, cinque in punta, sei dietro di essi, e sette in fila. 500 cavalieri nel corpo principale, 9 in punta, 10 dietro di essi, e poi procedano in formazione di 11 in fila." },
    900: { citat: "Novecento cavalieri devono essere disposti in questo modo: due squadre sui lati di 150 cavalieri, 5 in prima fila, 6 dietro di essi, e poi 7 nelle file. Nel corpo principale 600, 9 in punta, 11 dietro di essi e poi procedano in file di 14. Due conducano i corpi, e uno conduca ciascuna squadra laterale." },
    1000: { citat: "Mille cavalieri devono essere disposti in questo modo: 150 in un settore estremo e 200 nell'altro settore estremo e 650 nel corpo principale. In uno dei settori laterali 5 in punta, 6 dietro di essi e poi procedano in file di 7. Nel secondo settore laterale - 7 in punta e poi procedano in file di 9. 650 nel corpo principale, 10 in punta, 11 dietro di essi, e poi procedano in file di 14. Due conducano il corpo principale, e uno conduca ciascuna delle squadre laterali." },
    1500: { citat: "Millecinquecento cavalieri devono essere disposti in questo modo: due squadre, ciascuna di 250 cavalieri, 7 in punta, poi 9 dietro di essi nelle file. Nel corpo principale mille cavalieri, 11 in punta, 13 dietro di essi, poi procedano in file di 15. Due conducano il corpo principale, e uno conduca ciascuna squadra." },
    2000: { citat: "Duemila cavalieri devono essere disposti in questo modo: due squadre di 400 cavalieri su ciascun lato, 7 in punta, 8 dietro di essi, e poi procedano in file di 9. Nel corpo principale 1200 cavalieri, 14 in punta e 16 in fila dietro di essi. Due conducano il corpo principale, e uno conduca ciascuna delle squadre laterali." },
    3000: { citat: "Tremila cavalieri devono essere disposti in questo modo: due squadre sui lati di 500 cavalieri, 9 in prima fila, 10 dietro di essi, e poi 12 nelle file. Nel corpo principale 2000 cavalieri, 18 in punta, 20 dietro di essi, e poi in formazione in file di 22." },
    4000: { citat: "Quattromila cavalieri devono essere disposti in questo modo: 700 nelle due squadre su ciascun lato del corpo principale, 9 in punta, 10 dietro di essi, e poi procedano in file di 12. Nel corpo principale 2600 cavalieri, 20 in punta, 23 dietro di essi, e poi in formazione in file di 25." },
    5000: { citat: "Cinquemila cavalieri devono essere disposti in questo modo: mille in ciascuna delle due squadre - su ciascun lato. 9 in punta, 11 dietro di essi, e poi in file di 15. Nel corpo principale 3000 cavalieri, 25 in punta, 27 dietro di essi, e poi in formazione in file di 28." },
    6000: { citat: "Seimila cavalieri devono essere disposti in questo modo: 1200 nelle squadre su ciascun lato, 12 in punta, 14 dietro di essi, e poi 16 nelle file. Nel corpo principale 3600 cavalieri, 28 in punta, 31 dietro di essi, e poi in file di 33. Tre conducano il corpo principale, e due conducano ciascuna delle squadre laterali." },
    // poznámka přepisovatele k „3000“ vynechaná – česká stránka ukazuje Vlčkův text také bez ní
    7000: { citat: "Settemila cavalieri devono essere disposti in questo modo: 1500 in ciascuna delle squadre sui lati, 11 in punta, 15 dietro di essi, e poi procedano in file di 18. 3000 nel corpo principale … 35 in prima fila, 37 dietro di essi, e poi procedano nelle file di 39. Tre conducano il corpo principale, e due conducano ciascuna delle squadre laterali." },
    8000: { citat: "Ottomila cavalieri devono essere disposti in questo modo: 1500 in ciascuna delle squadre sui lati, 35 in prima fila, 37 dietro di essi, e poi in file di 40. Cinquemila nel corpo principale, 38 in prima fila, 41 dietro di essi, e poi procedano nelle file di 44. Tre conducano il corpo principale, e due conducano ciascuna delle squadre laterali." },
    vse: { citat: "Nel corpo principale, dove vi sono ottomila cavalieri, ponete lo stendardo ungherese. Nel corpo davanti al corpo principale, dove vi sono settemila cavalieri, ponete lo stendardo boemo. Nel corpo dove vi sono seimila cavalieri, ponete lo stendardo moravo. In quello dove ve ne sono cinquemila, ponete lo stendardo slesiano, e dove quattromila, ponete lo stendardo degli esploratori. Dove vi sono tremila cavalieri, ponete lo stendardo del re di Bosnia. In quello dove ve ne sono duemila, ponete lo stendardo di qualche principato. E in quello dove vi sono millecinquecento cavalieri, ponete lo stendardo di qualche signore che darà inizio alla battaglia. E nel corpo che ha mille cavalieri nell'avanguardia, ponete lo stendardo di qualche hauptmann, e che egli proceda subito dopo gli scaramucciatori. Chi sarà al comando, dovrà avere qualche stendardo riconoscibile dagli scaramucciatori." },
    vozy: {
      nazev: "Corpi presso i carri",
      titulek: "“E così un esercito deve essere schierato” – tre corpi con la fanteria tra i carri",
      citat: "Gli ultimi due o anche tre corpi — fiancheggiateli con fanteria completamente armata, pavesari e uomini con alabarde e correggiati, e tra di essi collocate gli archibugieri. E questi tre corpi dovranno stare pronti nello spazio aperto presso i carri, e non inviateli lontano dai carri, salvo che la necessità lo imponga. Uno di questi corpi si trovi davanti ai carri sulle ali, un altro dietro sulle ali e il più grande nello spazio aperto tra i carri. Il resto della fanteria si trovi nei carri laterali su entrambi i lati dell'esercito, e su ciascun carro laterale vi siano due archibugi a gancio. E davanti all'ala vi siano almeno 10 obici e 10 cannoni più piccoli, e dietro l'esercito parimenti; e sui fianchi dell'esercito, all'esterno, diversi obici, che dovranno essere trasportati soprattutto dove siano necessari, e in particolar modo contro i Turchi. E così un esercito deve essere schierato.",
    },
    bezvozu: {
      nazev: "In battaglia senza carri",
      titulek: "“State marciando alla battaglia senza carri” – fanteria sui fianchi del corpo da 7000 e del corpo principale",
      citat: "Se avete abbastanza fanteria, e state marciando alla battaglia senza carri, fiancheggiate con essa il corpo principale e il corpo davanti al corpo principale, ma non gli altri corpi, e marchino come comandato in avanti.",
    },
    pesi100: {
      nazev: "Fanteria 100",
      titulek: "“Se dovete schierare cento fanti” – interpretazioni della formazione affiancate, squadre laterali 3 + 3 e 6 + 6",
      citat: "Se dovete schierare cento fanti, ponete innanzitutto sei pavesari sui lati, insieme a tiratori di archibugi o balestre. Poi ponete tre pavesari in punta e tre alabardieri dietro di essi. Dietro di loro vi sono sette pavesari, a una distanza come attraverso una stanza. Dietro di essi, ancora una volta, gli alabardieri, e dietro di essi le lunghe aste su cui solitamente si portano gli stendardi, dovranno essere inclinate sopra i pavesi cosicché i cavalieri non li raggiungano indenni. Con la stessa formula, formate anche trecento o quattrocento fanti.",
    },
    pesi500: {
      nazev: "Fanteria 500",
      titulek: "“500 fanti nella stessa maniera” – interpretazioni della formazione affiancate, squadre laterali 10 + 10 e 20 + 20",
      citat: "500 fanti nella stessa maniera: ponete 20 fanti con archibugi o balestre sui loro lati, 10 pavesi davanti al corpo principale e 10 alabardieri dietro di essi, e 15 pavesari dietro di quelli a una distanza di una stanza e lo stesso numero di alabardieri o lancieri dietro di essi, e lasciate che le aste portastendardo senza stendardi siano piegate sopra i pavesi e fermamente piantate nel terreno, cosicché possano respingere gli attacchi della cavalleria. Ma non lasciate che avanzino a combattere con la cavalleria, bensì che stiano fermi cosicché la cavalleria si infranga contro di essi. E quando la cavalleria non potrà più sfondare, solo allora caricate contro di essa in formazione cosicché i cavalieri fuggano. E lasciate che il resto dei pavesari si copra dai fianchi come meglio possono. E quando i cavalieri sono in fuga e non possono più minacciarli, solo allora lasciateli inseguire. E quei tiratori che si troveranno dietro i pavesari, sparino ai cavalli dei cavalieri prima e dopo lo scontro. E quando vi sono più fanti, ponetene di più sui lati nella stessa maniera sopra descritta.",
    },
    pesijizda: {
      nazev: "Fanteria accanto alla cavalleria",
      titulek: "“Disponetela da ciascun lato della cavalleria nella stessa maniera” – fanteria su entrambi i lati del corpo",
      citat: "Se avete fanteria con cavalleria, allora disponetela da ciascun lato della cavalleria nella stessa maniera.",
    },
    pesimezi: {
      nazev: "Fanteria in mezzo alla cavalleria",
      titulek: "“Potete averla al centro della cavalleria” – i tiratori a cavallo coprono la fanteria, allo scontro la fanteria avanza",
      citat: "Se volete, potete averla al centro della cavalleria cosicché abbiano un'unità di cavalleria su ciascun lato e si trovino essi stessi al centro. E davanti a essi due file di tiratori a cavallo, quelli che devono trovarsi sui lati dei cavalieri per essere coperti dalla fanteria. E quando lo scontro è imminente, lasciate che i cavalieri si raccolgano davanti alla fanteria e sparino al nemico. La fanteria sarà così scoperta. E così la cavalleria e la fanteria si fermeranno e quando sembra che vi sarà uno scontro, lasciate che la fanteria avanzi davanti alla cavalleria e colpisca i nemici e spari contro di essi. E quei tiratori montati da entrambi i lati dovranno anch'essi avanzare contro il nemico poiché scompagineranno le loro file di fanteria e in quel momento siano attaccati dalla cavalleria pesante da entrambi i lati.",
    },
    tazeni: {
      nazev: "Un grande esercito contro gli Svizzeri",
      titulek: "“Quando un grande esercito è in marcia” e gli Svizzeri “formano le loro file di fanteria” – separare i cavalieri dalla fanteria, puntare i cannoni sulle schiere",
      citat: "Quando un grande esercito è in marcia, lasciate 200 cavalieri in avanti, cosicché facciano ricognizione, sorveglino e cerchino il nemico. Dietro di essi lasciate 250 cavalieri come scaramucciatori, e poi 500 cavalieri come rinforzi, dietro di essi mille, … E se gli Svizzeri o i Tedeschi formano le loro file di fanteria, lasciateli stare - non faranno male a nessuno, restando fermi in un posto. Attaccate sempre prima i cavalieri, se siete più forti, e vedrete, li separerete dalla fanteria, e Dio conceda, li abbatterete. E poi puntate i vostri cannoni sulla fanteria e trattateli come vi aggrada.",
    },
    kral: {
      nazev: "Corpo principale con il re",
      titulek: "“Se il re desidera trovarsi nel corpo principale” – file con spade sguainate, il re presso lo stendardo, fanteria da entrambi i lati",
      citat: "Se il re desidera trovarsi nel corpo principale, dovrà essere davanti agli stendardi, e ponetegli una fila di cavalieri con spade e mazze sguainate, e un'altra nella fila dove si trova lo stendardo. Se desidera avere il proprio corpo, cinquanta o cento cavalieri dovranno custodirlo. Anche così si può fare. E poi in due ulteriori squadre davanti al corpo reale vi devono essere due file di uomini con spade e mazze sguainate, e presso lo stendardo. E la fanteria da entrambi i lati, come è stato scritto. E se la battaglia è imminente, i tiratori, che cavalcano davanti agli scudieri, dovranno trovarsi su entrambi i lati della punta, e sparare al nemico prima che gli eserciti si scontrino, e preferibilmente mirare ai cavalli, cosicché i cavalli feriti scompaginino le loro file. E se i nostri ranghi avanzati vengono respinti, o si disperdono, cosa che Dio non consenta, dovrà essere loro ordinato di non arretrare oltre il corpo principale, e lì fermarsi infine, e accanto al corpo principale agire come si addice a uomini valorosi. E questo dovrà essere detto a ciascun corpo. E presso ciascun corpo principale vi dovranno essere in retroguardia, nelle squadre laterali, due file di lancieri e tre file di tiratori esperti. Così, Dio conceda, i vostri corpi saranno ben protetti.",
    },
    hradba: {
      nazev: "Carri per la battaglia",
      titulek: "“Un altro modo di disporre i carri” – mille carri si chiudono in un forte e respingono una formazione di 8000 cavalieri",
      citat: "Se vi fosse necessario combattere i vostri nemici, date ordine di prepararvi e schierarvi per la battaglia in questo modo: che vi siano 20.000 uomini armati con mille carri. Cosicché vi siano una volta e mezza più carri sui lati che nelle file centrali, cosicché sia il fronte che il retro possano essere chiusi. … Ai carri di testa, ponete almeno dieci obici, più ve ne sono e meglio è. Ai carri posteriori, almeno quattro obici, più ve ne sono e meglio è. Su ciascun lato nelle file laterali dei carri, quattro obici. Questo è il numero giusto.",
    },
    lest: {
      nazev: "Stratagemma con una squadra",
      titulek: "“Ancora un espediente vantaggioso, il terzo” – la squadra attira il nemico, i corpi accorrono in aiuto, il nemico fugge",
      citat: "Ancora un espediente vantaggioso, il terzo: se marciano contro di voi in più corpi, per cercarvi, per scaramucciare, o per sorvegliarvi, disponetevi il più segretamente possibile dietro una collina vicino al campo di battaglia. Se sono mille, inviate contro di loro cento o duecento cavalieri. Non fuggiranno davanti a voi, poiché non vi temeranno. Così i vostri cavalieri si fermeranno davanti a loro, piuttosto vicini, come se volessero parlamentare con essi. Se caricano contro i vostri cavalieri, questi li condurranno verso il vostro esercito. Se non caricano, inviate rapidamente un corpo dopo l'altro in aiuto ai vostri. Così quando i nemici vedranno che state rapidamente marciando con i vostri corpi in aiuto della vostra squadra, vorranno fuggire e si volteranno per tornare a casa. E in quel momento, la vostra squadra li attaccherà alle spalle, nel frattempo arriverete con i vostri rinforzi. E, Dio conceda, li disperderete e sconfiggerete.",
    },
    picovnici: {
      nazev: "Contro i saccheggiatori",
      titulek: "“Questo è il secondo espediente” – irrompere tra l’accampamento nemico e i suoi saccheggiatori",
      citat: "Questo è il secondo espediente: se vedete che una gran parte dell'esercito è uscita a saccheggiare per vettovaglie, caricate con il vostro esercito nel mezzo tra i saccheggiatori e il corpo principale. In questo modo non potranno aiutarsi a vicenda, ne sconfiggerete alcuni, sia quelli che vorranno soccorrere i saccheggiatori, sia i saccheggiatori che vorranno ritornare al corpo principale.",
    },
    harc: {
      nazev: "Scaramuccia",
      titulek: "“Inviateli tutti a scaramucciare” – al corno premono, al tamburo si fermano, dietro di loro carri e corpi",
      citat: "E se aveste nel vostro esercito Serbi e Valacchi, quella feccia inadatta alle formazioni, inviateli tutti a scaramucciare, e abbiate qualcuno ragionevole a comandarli, cosicché possa premere contro il nemico con essi, e sia anche capace di ritirarsi di nuovo, e per far ciò, segnalate con il corno per l'attacco, e con il tamburo per la ritirata. E comandate loro di ascoltare attentamente, e se odono il corno, che attacchino vigorosamente, e se odono i tamburi, che si fermino e non inseguano oltre il nemico. E dietro di essi, avanzate con i carri e anche con gli altri corpi, e Dio conceda che prevarrete anche contro i nemici più numerosi.",
    },
    vrch: {
      nazev: "Schieramento presso una collina",
      titulek: "“I carri laterali sulla cima e poi il resto dell’esercito in discesa” – 200 carri sul crinale del Vydřiduch contro 226 dal basso",
      citat: "Se i nemici marceranno contro di voi, e gli eserciti si disporranno l'uno contro l'altro, in questo modo, Dio conceda, li ingannerete: cercate sempre una posizione migliore, una collina o almeno un pendio, cosicché possiate disporre il vostro esercito con i carri laterali sulla cima e poi il resto dell'esercito in discesa. Se marciano contro di voi, nutriteli a dovere con i vostri cannoni. Così potrete colpirli, ma essi non potranno colpire voi. E lo stesso in una valle pianeggiante. Se sono più numerosi e vogliono girarvi intorno, potete marciare con il vostro esercito attorno alla collina, come la prima volta, solo sull'altro versante, con i carri laterali nuovamente in cima. Di nuovo, potrete colpirli, ma essi non potranno colpire voi. Fate questo quante volte sia necessario. … Ma curate sempre che vi sia una fila di carri in cima, e quante volte sia necessario, e il resto dietro la collina.",
    },
  },

  // český text (klíč) → italský; {0}, {1}… = hodnoty
  texty: {
    // stránka (index.html); titulek a popis z hlavičky jen pro obecnou italskou stránku s og tagy (og-sceny.mjs)
    "Vlčkův řád – {0}": "Ordinanza di Vlček – {0}",
    "Vlčkův řád – šikování jízdy": "Ordinanza di Vlček – formazioni di cavalleria",
    "Šikování jízdy podle Václava Vlčka z Čenova: voj a stracence pro 100 až 8000 jezdců, jak je popisuje Naučení ku králi Vladislavovi.":
      "Formazioni di cavalleria secondo Václav Vlček di Čenov: corpo principale e squadre laterali da 100 a 8000 cavalieri, come le descrive il suo manuale per il re Vladislao.",
    "<b>V</b>lčkův řád": "<b>O</b>rdinanza di Vlček",
    "Skrýt ovládání": "Nascondi i comandi",
    "Ovládání": "Comandi",
    "Počet jezdců": "Numero di cavalieri",
    "Počet pěších": "Numero di fanti",
    "{0} jezdců": "{0} cavalieri",
    "Všechny haufy": "Tutti i corpi",
    "Celek": "Panoramica",
    "Plán": "Pianta",
    "Špice": "Punta",
    "Dron": "Drone",
    "Kamera létá jako dron tam, kde se právě něco děje (tažením obrazu se ovládá ručně)":
      "La telecamera vola come un drone dove sta succedendo qualcosa (trascinando l’immagine la si guida a mano)",
    "Přehrávání": "Riproduzione",
    "Na začátek": "Torna all’inizio",
    "Přetočit zpět (1×, 4×, 16×, 64×)": "Riavvolgi (1×, 4×, 16×, 64×)",
    "Přetočit zpět {0}× (1×, 4×, 16×, 64×)": "Riavvolgi {0}× (1×, 4×, 16×, 64×)",
    "Přehrát": "Riproduci",
    "Pozastavit": "Pausa",
    "Vypnout zvuk": "Disattiva l’audio",
    "Zapnout zvuk": "Attiva l’audio",
    "Rychlost přehrávání (1×, 4×, 16×, 64×)": "Velocità di riproduzione (1×, 4×, 16×, 64×)",
    "Rychlost přehrávání {0}× (1×, 4×, 16×, 64×)": "Velocità di riproduzione {0}× (1×, 4×, 16×, 64×)",
    "Vývojový režim: tuto scénu návštěvníci nevidí. Vypnout: ?vse=0":
      "Modalità di sviluppo: i visitatori non vedono questa scena. Disattiva: ?vse=0",
    "Krajina:": "Paesaggio:",
    "Načítám jízdu…": "Caricamento della cavalleria…",
    "Načítám modely…": "Caricamento dei modelli…",
    "Načítám modely… {0} / {1}": "Caricamento dei modelli… {0} / {1}",
    "Připravuji {0}… {1} / {2}": "Preparazione dei modelli… {1} / {2}",
    "Stavím vojsko…": "Schieramento dell’esercito…",
    "Situaci se nepodařilo načíst: {0}": "Impossibile caricare la situazione: {0}",
    "Jízdu se nepodařilo načíst: {0}": "Impossibile caricare la cavalleria: {0}",
    "Nepodařilo se načíst popisy jezdců.": "Impossibile caricare le descrizioni dei cavalieri.",
    "Nepodařilo se načíst rozvrh Heerzugu.": "Impossibile caricare la disposizione dell’Heerzug.",
    "{0} vozů": "{0} carri",
    "{0} pěších": "{0} fanti",
    "{0} jezdců na koních": "{0} uomini a cavallo",
    "{0} · {1} mil. troj. · {2} fps": "{0} · {1} mln triangoli · {2} fps",

    // šiky (rad.js): oddíly, tvar, korouhve haufů
    "levé stracence": "squadra laterale sinistra",
    "pravé stracence": "squadra laterale destra",
    "voj": "corpo principale",
    "haufec": "corpo",
    "honci": "avanguardia",
    "posilci": "rinforzi",
    "rozptýleně": "in ordine sparso",
    "v chumlu": "in gruppo compatto",
    "po {0}": "in file di {0}",
    "hejtman": "hauptmann",
    "pán, začíná bitvu": "signore, dà inizio alla battaglia",
    "knížectví": "principato",
    "bosenský král": "re di Bosnia",
    "hončí": "avanguardia",
    "slezská": "slesiano",
    "moravská": "moravo",
    "česká": "boemo",
    "uherská – valný hauf": "ungherese – corpo principale",

    // situace
    "<b>{0}</b> řada · {1} vozů": "fila <b>{0}</b> · {1} carri",
    "krajní levá": "laterale sinistra",
    "prostřední levá": "centrale sinistra",
    "prostřední pravá": "centrale destra",
    "krajní pravá": "laterale destra",
    "s pěšími": "con fanteria",
    "stracence napřed": "squadre laterali davanti",
    "pavézník před střelcem": "un pavesaro davanti a ogni tiratore",
    "hrot 45°": "punta a 45°",
    "<b>hauf jízdy</b> {0}": "<b>corpo di cavalleria</b> {0}",
    "<b>pěší</b> vlevo": "<b>fanteria</b> a sinistra",
    "<b>pěší</b> vpravo": "<b>fanteria</b> a destra",
    "<b>pěší</b> u posilců": "<b>fanteria</b> con i rinforzi",
    "<b>pěší</b> u valného haufu": "<b>fanteria</b> con il corpo principale",
    "<b>pěší</b> uprostřed": "<b>fanteria</b> al centro",
    "<b>hauf</b> {0}": "<b>corpo</b> {0}",
    "<b>střelci</b> na koních": "<b>tiratori</b> a cavallo",
    "koněberci": "esploratori",
    "v honcích": "nell’avanguardia",
    "<b>král</b> u korouhve": "<b>il re</b> presso lo stendardo",
    "<b>kopiníci a střelci</b>": "<b>lancieri e tiratori</b>",
    "<b>k zavření</b> zadku": "<b>per chiudere</b> il retro",
    "<b>houfnice</b>": "<b>obice</b>",
    "<b>Turci</b> {0} jezdců": "<b>Turchi</b> {0} cavalieri",
    "<b>nepřítel</b>": "<b>nemico</b>",
    "<b>nepřítel</b> 1 000": "<b>nemico</b> 1000",
    "<b>haufek</b> 200": "<b>squadra</b> 200",
    "<b>hauf</b> 1 000": "<b>corpo</b> 1000",
    "<b>hauf</b> 1 500": "<b>corpo</b> 1500",
    "<b>ležení</b> nepřítele": "<b>accampamento</b> nemico",
    "<b>picovníci</b>": "<b>saccheggiatori</b>",
    "<b>z ležení</b> na pomoc": "<b>dall’accampamento</b> in aiuto",
    "<b>vaše vojsko</b>": "<b>il vostro esercito</b>",
    "<b>harcovníci</b>": "<b>scaramucciatori</b>",
    "<b>vozy</b> a haufy": "<b>carri</b> e corpi",
    "v posilcích": "come rinforzi",
    "valný hauf": "corpo principale",
    "<b>Švýcaři</b> – {0}": "<b>Svizzeri</b> – {0}",
    "předvoj": "avanguardia",
    "hlavní voj": "corpo principale",
    "zadní voj": "retroguardia",
    "korouhev předvoje": "stendardo dell’avanguardia",
    "praporec sv. Adriána": "pennone di Sant’Adriano",
    'Výškopis © <a href="https://geoportal.cuzk.cz/" target="_blank" rel="noopener">ČÚZK</a> (DMR 5G), cesta a potok © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">přispěvatelé OpenStreetMap</a>':
      'Altimetria © <a href="https://geoportal.cuzk.cz/" target="_blank" rel="noopener">ČÚZK</a> (DMR 5G), strada e ruscello © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">contributori di OpenStreetMap</a>',

    // popisy kroků scén (na stránce se neukazují)
    "Obě vojska jsou ještě na cestě a táhnou proti sobě ve čtyřech řadách na šíři hradby přes pole, silnici mají mezi prostředními řadami: naše od Mýta podél jihovýchodní paty Vydřiduchu, nepřítel od Rokycan. U jihozápadního konce hřbetu naše řady odbočí od silnice, stoupají na lavici nad Chejlavou a obracejí se k potoku.":
      "Entrambi gli eserciti sono ancora in marcia e avanzano l'uno verso l'altro in quattro file alla larghezza della fortezza di carri attraverso i campi, con la strada tra le file centrali: il nostro da Mýto lungo i piedi sud-orientali del Vydřiduch, il nemico da Rokycany. All'estremità sud-occidentale del crinale le nostre file lasciano la strada, salgono sul ripiano sopra la Chejlava e si voltano verso il torrente.",
    "„Jest-li žeby proti vám táhli, poživete jich dobře z děl; vy budete moci k nim bíti, ale oni k vám nic.“ Naše houfnice stojí nad potokem asi o 13 m výš a dostřelí asi 115 m, nepřátelské ani ne 90 m.":
      "“Se marciano contro di voi, nutriteli a dovere con i vostri cannoni. Così potrete colpirli, ma essi non potranno colpire voi.” Sopra il torrente i nostri obici stanno circa 13 m più in alto e tirano a circa 115 m, quelli nemici nemmeno a 90 m.",
    "Hradba se zavírá čelem k Chejlavě: řady přijely už na šíři hradby, takže jen stočí čela k sobě; přední řada stojí kousek nad srázem k potoku, tělo hradby jde do svahu a zadek stojí na rovné terase. Vozy zavírají jako ve Vozech k boji: vůz dojede se zápřahem, koně jdou na plac a vůz dotlačí jeho lidé.":
      "La fortezza di carri si chiude con la fronte verso la Chejlava: le file sono arrivate già alla larghezza della fortezza e piegano solo le teste l'una verso l'altra; la fila anteriore sta poco sopra la scarpata verso il torrente, il corpo della fortezza sale lungo il pendio e la retroguardia sta su un ripiano pianeggiante. I carri si chiudono come in Carri per la battaglia: un carro arriva con il suo tiro, i cavalli vanno nella piazza e la sua gente spinge il carro al suo posto.",
    "Nepřítel táhne od Rokycan ve čtyřech řadách na šíři hradby přes pole, silnici má mezi prostředními řadami; před Chejlavou od ní odbočí a zavírá se za potokem, čelem rovnoběžně s naším čelem.":
      "Il nemico marcia da Rokycany in quattro file alla larghezza della fortezza di carri attraverso i campi, con la strada tra le sue file centrali; prima della Chejlava la lascia e si chiude oltre il torrente, con la fronte parallela alla nostra.",
    "Nepřítel se položil za potokem, asi 100 m od našeho čela – jeho koule padají před naše vozy do svahu nad potokem, naše do jeho hradby: tu a tam rozbijí vůz, zabijí lidi i koně.":
      "Il nemico si è accampato oltre il torrente, a circa 100 m dalla nostra fronte – le sue palle cadono davanti ai nostri carri nel pendio sopra il torrente, le nostre nella sua fortezza di carri: qua e là sfasciano un carro e uccidono uomini e cavalli.",
    "Nepřítel chce táhnout okolo: otevírá hradbu a řadí se za ní k pochodu. Rozbité vozy a vozy, jejichž spřežení přišla o koně, nechává stát na místě; jejich lidé se přidají k sousedním vozům. Naše houfnice střílí, dokud je v dostřelu.":
      "Il nemico vuole girarci intorno: apre la fortezza di carri e si schiera dietro di essa per la marcia. Lascia fermi al loro posto i carri sfasciati e quelli i cui tiri hanno perso dei cavalli; i loro uomini si uniscono ai carri vicini. I nostri obici sparano finché è a tiro.",
    "Nepřítel táhne se zbylými vozy kolem po druhém břehu Chejlavy, podél potoka a mimo dostřel naší hradby. Naši otevírají hradbu.":
      "Con i carri rimasti il nemico gira intorno lungo l'altra sponda della Chejlava, seguendo il torrente e fuori tiro dalla nostra fortezza di carri. I nostri aprono la fortezza di carri.",
    "Nepřítel naproti nám přebrodí Chejlavu (čtyři řady vedle sebe) a zavírá se pod námi mezi úpatím a potokem, čelem rovnoběžně s naším čelem – hradba je menší o vozy, které nechal stát na prvním místě.":
      "Di fronte a noi il nemico guada la Chejlava (quattro file affiancate) e si chiude sotto di noi tra il piede del pendio e il torrente, con la fronte parallela alla nostra – la fortezza di carri è più piccola, senza i carri lasciati fermi al primo posto.",
    "„… a vy k nim budete opět moci bíti, ale oni k vám nic.“ Z hřebene stojí naše houfnice asi o 30 m výš a dostřelí asi 125 m, nepřátelské jen asi 65 m.":
      "“Di nuovo, potrete colpirli, ma essi non potranno colpire voi.” Sulla cresta i nostri obici stanno circa 30 m più in alto e tirano a circa 125 m, quelli nemici solo a circa 65 m.",
    "Nepřítel se položil asi 100 m pod naším čelem – jeho koule padají do svahu pod námi, naše mu zase rozbíjejí vozy a zabíjejí lidi i koně.":
      "Il nemico si è accampato circa 100 m sotto la nostra fronte – le sue palle cadono nel pendio sotto di noi, le nostre di nuovo gli sfasciano carri e uccidono uomini e cavalli.",
    "Nepřítel to vzdává: otevírá hradbu a řadí se za ní k odtahu. Rozbité vozy a vozy bez koní zase nechává stát.":
      "Il nemico desiste: apre la fortezza di carri e si schiera dietro di essa per ritirarsi. Di nuovo lascia fermi i carri sfasciati e quelli senza cavalli.",
    "Nepřítel odtahuje ve čtyřech řadách na šíři hradby, aby se mohl kdykoli zavřít: zpátky přes brod a podél Chejlavy k cestě na Rokycany a k Plzni. Na obou místech, kde stál, zůstaly vraky jeho vozů. Naše hradba stojí zavřená na hřebeni.":
      "Il nemico si ritira in quattro file alla larghezza della fortezza di carri, per potersi chiudere in qualsiasi momento: di nuovo attraverso il guado e lungo la Chejlava verso la strada per Rokycany e Pilsen. In entrambi i luoghi dove si era fermato restano i rottami dei suoi carri. La nostra fortezza di carri resta chiusa sulla cresta.",
    "„Pakli by byli vám silní, a chtěli okolo k vám, tehdy muožte hned odtáhnúti okolo toho vrchu“ – naši táhnou po lavici pod jihovýchodní stranou hřbetu k druhému vršku.":
      "“Se sono più numerosi e vogliono girarvi intorno, potete marciare con il vostro esercito attorno alla collina” – i nostri marciano lungo il ripiano sotto il lato sud-orientale del crinale verso la seconda gobba.",
    "„… a též se opet položiti jako prvé okolo vrchu a krajné vozy na vrch“ – hradba se zavírá s čelem na hřebeni u druhého vršku, tělo jde dolů po jihovýchodní stráni.":
      "“… come la prima volta, solo sull'altro versante, con i carri laterali nuovamente in cima” – la fortezza di carri si chiude con la fronte sulla cresta presso la seconda gobba, il suo corpo scende lungo il pendio sud-orientale.",
    "Velké vojsko táhne: dvě stě napřed s koněberci, za nimi 250 v honcích, 500 v posilcích a tisíc. Hned za každým stracencem posilců jdou dva šiky pěších, za každým stracencem tisíce tři – stracence je zakrývají. Za vojem tisíce jdou tři šiky vedle sebe, 40 děl v pěti řadách po osmi a zase tři šiky vedle sebe – celkem 16 šiků po 500. Proti nim táhnou Švýcaři ve třech šicích – po obvodu píky, uvnitř halapartny –, před nimi jejich jízda: korouhev předvoje se 400 koňmi a daleko v poli vedle ní praporec sv. Adriána se 200.":
      "Un grande esercito in marcia: duecento in testa con gli esploratori, dietro di loro 250 nell’avanguardia, 500 come rinforzi e mille. Subito dietro ogni squadra laterale dei rinforzi marciano due schiere di fanteria, dietro ogni squadra laterale dei mille tre – le squadre laterali le coprono. Dietro al corpo principale dei mille marciano tre schiere affiancate, 40 cannoni in cinque file da otto e di nuovo tre schiere affiancate – in tutto 16 schiere da 500. Contro di loro marciano gli Svizzeri in tre schiere – picche lungo il bordo, alabarde all’interno –, davanti a loro la loro cavalleria: lo stendardo dell’avanguardia con 400 cavalli e, lontano nel campo accanto a esso, il pennone di Sant’Adriano con 200.",
    "Koněberci Švýcary našli. Dvě stě – samí jízdní střelci – se rozjedou proti oběma švýcarským houfům, honci se stahují do chumlu, posilci jdou krokem za nimi. Pěší a tisíc se nezastaví – pochodují krokem dál: pěší posilců za posilci, tisíc se svými pěšími a děly rovně za nimi.":
      "Gli esploratori hanno trovato gli Svizzeri. I duecento – tutti tiratori a cavallo – si lanciano contro entrambi i corpi svizzeri, l’avanguardia si raccoglie in un gruppo compatto, i rinforzi la seguono al passo. La fanteria e i mille non si fermano – proseguono al passo: la fanteria dei rinforzi dietro ai rinforzi, i mille con la loro fanteria e i cannoni dritti dietro di loro.",
    "Tisíc a pěší se rozvinou: stracence tisíce z sebe udělají dva šiky střelců před křídly, valný hauf jde do linie mezi ně, pěší po obou stranách a děla do mezer mezi šiky.":
      "Il mille e la fanteria si dispiegano: le squadre laterali del mille formano due schiere di tiratori davanti alle ali, il corpo principale si dispone in linea tra di esse, la fanteria su entrambi i lati e i cannoni negli intervalli tra le schiere.",
    "Koněberci před nimi uhýbají do stran a z kuší jim dotírají do boků: každý sám přicválá na 25–35 m – blíž to proti jízdě s kopím nejde –, vystřelí za jízdy, odcválá do bezpečí, v kroku natáhne kuši a jede znovu.":
      "Gli esploratori si scostano di lato davanti a loro e li molestano ai fianchi con le balestre: ciascuno da solo si avvicina al galoppo a 25–35 m – più vicino non si può contro una cavalleria con le lance –, tira in corsa, si allontana al galoppo al sicuro, al passo ricarica la balestra e torna di nuovo.",
    "Střelba šiky rozvrací: po padlých zůstávají mezery, zasažení a splašení koně vybočují a vzpínají se, sousedé uhýbají, řady se vlní, šik se rozvolňuje a protahuje.":
      "Il tiro scompagina le schiere: i caduti lasciano vuoti, i cavalli colpiti e imbizzarriti scartano e si impennano, i vicini si scostano, le file ondeggiano, la schiera si allenta e si allunga.",
    "Krajní koněberci jízdu objeli a střílejí i na pěší.":
      "Gli esploratori più esterni hanno aggirato la cavalleria e tirano anche sulla fanteria.",
    "Pěší Švýcaři vidí, že jejich jízda prchá – zastaví se a „zavrú … v své šiky“.":
      "I fanti svizzeri vedono la loro cavalleria in fuga – si fermano e “formano le loro file di fanteria”.",
    "Zadní voj se pak řadí proti posilcům: napřed do strany, pak šikmo dopředu – ani on na své místo do konce nedojde.":
      "Poi la retroguardia svizzera si schiera contro i rinforzi: prima di lato, poi di sbieco in avanti – neanche lei raggiunge il suo posto fino alla fine.",
    "Hlavní voj Švýcarů uviděl náš tisíc a řadí se proti němu: šikmo do strany a dopředu, naproti tisíci – stejným pomalým krokem jako předvoj, takže na své místo do konce nedojde. Cestou ho na chvíli zastavují klamné útoky kopiníků a skupiny střelců zezadu ho zpomalují.":
      "Il corpo principale svizzero ha avvistato i nostri mille e si schiera contro di loro: di sbieco di lato e in avanti, di fronte ai mille – allo stesso passo lento dell’avanguardia, così che fino alla fine non raggiunge il suo posto. Lungo la strada i finti attacchi dei lancieri lo fermano per un momento e i gruppi di tiratori da dietro lo rallentano.",
    "Skupina dvaceti koněberců najede předvoji do týla a každý za jízdy vystřelí do zadní řady: zadní řady se otočí čelem k ní, aby nedostávaly rány do zad, a čtverec jde dál, jen pomaleji. Skupinky kopiníků se srazí, vyrazí na čtverec jako do útoku, 12–15 m před ním se otočí a odcválají: na tu chvíli čtverec zastaví, krajní zástupy na té straně se obrátí proti jízdě a sklopí píky – a hned jde zase dál krokem.":
      "Un gruppo di venti esploratori piomba alle spalle dell’avanguardia svizzera e ciascuno tira in corsa nell’ultima fila: le file posteriori si girano verso di loro per non prendere colpi nella schiena, e il quadrato avanza, solo più lentamente. Piccoli gruppi di lancieri si serrano, partono contro il quadrato come all’attacco, a 12–15 m da esso girano e si allontanano al galoppo: per quel momento il quadrato si ferma, le colonne esterne su quel lato si voltano contro i cavalieri e abbassano le picche – e subito riprende il passo.",
    "Sevřené čtverce jdou dál proti našemu vojsku pomalým krokem, asi 0,45 m/s – všechny tři stejně: předvoj napřed, hlavní a zadní voj za ním v zástupu.":
      "I quadrati serrati avanzano verso il nostro esercito a passo lento, circa 0,45 m/s – tutti e tre uguali: l’avanguardia in testa, il corpo principale e la retroguardia dietro in colonna.",
    "Koněberci se na jízdu rozjeli – a jakmile to Švýcaři vidí, korouhev předvoje i praporec sv. Adriána hned vyrazí cvalem a vzdalují se od svých pěších: korouhev jede na honce, praporec daleko v poli kolem nich k jejich týlu.":
      "Gli esploratori si sono lanciati contro i cavalieri – e appena gli Svizzeri lo vedono, lo stendardo dell’avanguardia e il pennone di Sant’Adriano partono subito al galoppo e si allontanano dalla loro fanteria: lo stendardo carica la nostra avanguardia, il pennone, lontano nel campo, le gira intorno verso le sue spalle.",
    "Honci se sevřeli do chumlu – a hned z něj vyrazí cvalem na korouhev.":
      "L’avanguardia si è serrata nel suo gruppo compatto – e da lì carica subito lo stendardo al galoppo.",
    "Srážka: první řady spolu bojují ve dvojicích a hloučcích – točí se, uhýbají, přešlapují, ale drží místo. Další řady je objíždějí zleva i zprava a vpadají do boje na kraji: linie střetu se roztahuje do šířky, obě strany se snaží obklíčit protivníka. Ve srážce čelem proti čelu padne jeden z dvojice, oba se stejnou šancí – honců i Švýcarů padá zhruba stejně; kdo dostane ránu z boku nebo zezadu, padne on, útočník jen asi v jednom případě z pěti.":
      "Lo scontro: le prime file combattono tra loro a coppie e in piccoli gruppi – girano, schivano, si spostano, ma tengono la posizione. Le file successive le aggirano a sinistra e a destra e si gettano nella mischia ai margini: la linea dello scontro si allarga, entrambe le parti cercano di accerchiare l’avversario. In uno scontro frontale cade uno dei due, ciascuno con la stessa probabilità – dell’avanguardia ne cadono più o meno quanti degli Svizzeri; chi viene colpito di fianco o alle spalle cade lui, l’attaccante solo in circa un caso su cinque.",
    "Praporec začal oblouk do týla honců – posilci vidí šanci vpadnout mu do boku a hned vyrazí cvalem tam, kde praporec bude. Krokem k němu nejdou, ve cvalu se jim řady rozvolní – vedle svých pěších až za nimi.":
      "Il pennone ha iniziato la curva verso le spalle dell’avanguardia – i rinforzi vedono l’occasione di piombargli sul fianco e caricano subito al galoppo là dove il pennone sarà. Non gli vanno incontro al passo; al galoppo le loro file si allargano – accanto alla propria fanteria solo dopo averla superata.",
    "Praporec sv. Adriána vjíždí honcům do týla.":
      "Il pennone di Sant’Adriano piomba alle spalle dell’avanguardia.",
    "Posilci mu cvalem udeří do boku: „A vy třete jedno vždy před se na jízdné, když jste již nad nimi silní.“ Při nárazu se jim šik rozpadne: první řady se s praporcem srazí a bojují, zadní je objíždějí a každý si jde pro svého Švýcara. Praporec napadený z boku není připravený – padá ve velkém, z posilců jen málokdo.":
      "I rinforzi lo colpiscono al galoppo sul fianco: “Attaccate sempre prima i cavalieri, se siete più forti.” All’urto la loro schiera si scompone: le prime file si scontrano con il pennone e combattono, quelle dietro le aggirano e ognuno cerca il suo Svizzero. Attaccato di fianco, il pennone non è pronto – cade in gran numero, dei rinforzi quasi nessuno.",
    "Praporec napadený z boku se brzy rozpadne. Posilci objíždějí za honci a obkličují korouhev předvoje.":
      "Colpito sul fianco, il pennone presto si sfalda. I rinforzi aggirano l’avanguardia alle spalle e stringono lo stendardo dell’avanguardia.",
    "Rozpadne se i korouhev předvoje: „Uzříte, že je od pěších odtržete a bohdá ztepete i polámete.“ Jednotliví jízdní prchají všemi směry. Naši je honí, doženou a srážejí zezadu: kdo prchá, není připravený – padá, z útočníků jen asi každý desátý.":
      "Si sfalda anche lo stendardo dell’avanguardia: “Vedrete, li separerete dalla fanteria, e Dio conceda, li abbatterete.” I cavalieri fuggono uno per uno in tutte le direzioni. I nostri li inseguono, li raggiungono e li abbattono alle spalle: chi fugge non è pronto – cade, degli attaccanti solo uno su dieci circa.",
    "Posilci se sbírají: každý se vrací na své místo v šiku – kus jižněji, než udeřili. Jejich pěší mezitím pochodují za místo, kde budou stát stracence posilců.":
      "I rinforzi si radunano: ognuno torna al suo posto nella schiera – un po’ più a sud di dove hanno colpito. Intanto la loro fanteria marcia verso il punto dietro a dove staranno le squadre laterali dei rinforzi.",
    "Polovina koněberců a třetina honců zůstane u švýcarských pěších a obtěžuje je až do konce: koněberci ve skupinách po dvaceti najíždějí do týla šiků a každý vystřelí za jízdy z 10–15 m, honci – kopiníci – ve skupinkách po pěti až osmi dělají klamné útoky. Ostatní honci a koněberci jízdné honí, aby se znovu nesešli: prchající utíkají dál a naši za nimi, až všichni zmizí za okrajem krajiny.":
      "Metà degli esploratori e un terzo dell’avanguardia restano presso la fanteria svizzera e la molestano fino alla fine: gli esploratori in gruppi di venti piombano alle spalle delle schiere e ciascuno tira in corsa da 10–15 m, l’avanguardia – lancieri – fa finti attacchi in piccoli gruppi da cinque a otto. Il resto dell’avanguardia e degli esploratori insegue i cavalieri perché non si riuniscano: i fuggiaschi continuano a fuggire e i nostri dietro di loro, finché tutti scompaiono oltre il margine del paesaggio.",
    "Po jízdním boji se děla a šest šiků, kteří šli za vojem tisíce, oddělí a jdou plynulým obloukem šikmo k jihu – na místo mezi posilci a tisícem. Tisíc se svými šesti šiky jim uhne obloukem k severu.":
      "Dopo lo scontro di cavalleria, i cannoni e le sei schiere che marciavano dietro al corpo principale dei mille si staccano e procedono con un’ampia curva in diagonale verso sud – al loro posto tra i rinforzi e i mille. I mille con le loro sei schiere si scostano con una curva verso nord per fare loro posto.",
    "Všichni jsou na místě, řady se dorazí a posilci stojí zase v šiku jako na začátku. Pomalu popojdou, než k nim dojdou jejich pěší – za každý stracenec dva šiky, po obou stranách voje.":
      "Tutti sono al loro posto, le file si serrano e i rinforzi stanno di nuovo nella loro schiera come all’inizio. Avanzano lentamente finché non arriva la loro fanteria – due schiere dietro ogni squadra laterale, ai due lati del corpo principale.",
    "Po potyčce se šik posilců semkne: kdo stojí za dírou po padlém, postoupí na jeho místo, a šik je zase pravidelný. Tisíc se svými pěšími hned traverzuje k severu na své křídlo – šikmo vpřed, čelem ke Švýcarům –, aby uvolnil střed pěchotě a dělům. Jeho jižní stracenec se přitom rozvíjí do dvou řad: přední dvě řady jdou s vojem, každé další zůstanou kus za ním vedle předchozích – stracenec se za vojem rozvine jako opona.":
      "Dopo la scaramuccia lo schieramento dei rinforzi si serra: chi sta dietro al vuoto lasciato da un caduto avanza al suo posto, e lo schieramento torna regolare. I mille con la loro fanteria traversano subito verso nord sulla loro ala – in diagonale in avanti, col fronte verso gli Svizzeri – per lasciare libero il centro alla fanteria e ai cannoni. Intanto la loro squadra laterale meridionale si dispiega su due file: le due file di testa avanzano con il corpo principale, ogni coppia successiva resta un po’ indietro accanto alle precedenti – la squadra laterale si apre dietro il corpo principale come un sipario.",
    "Vnější stracence – jižní u posilců a severní u tisíce – vyrazí proti Švýcarům: rozvolní se, klusem vyjedou ven kolem kraje fronty (před její čelo ne) a cvalem za šik na své straně – jižní za zadní voj, severní za hlavní. Jejich pěší zpomalí, nechají voj přejít a za ním přejdou na jeho vnitřní stranu – jdou za děla.":
      "Le squadre laterali esterne – quella meridionale dei rinforzi e quella settentrionale dei mille – partono contro gli Svizzeri: si diradano, escono al trotto oltre il bordo del fronte (mai davanti a esso) e galoppano dietro la schiera svizzera dal loro lato – quella meridionale dietro la retroguardia, quella settentrionale dietro il corpo principale. La loro fanteria rallenta, lascia passare il corpo principale e dietro di esso passa sul suo lato interno – va dietro i cannoni.",
    "Střelci vnějších stracenců střílejí ve skupinách po dvaceti zezadu jako koněberci – na voj na své straně a do výpadu clony i na předvoj. U každého šiku najíždějí nejvýš dvě skupiny najednou, ostatní čekají stranou z dostřelu a střídají se: skupina najede do týla, každý vystřelí za jízdy z 10–15 m, odcválá zpátky a nabije.":
      "I tiratori delle squadre laterali esterne tirano da dietro in gruppi di venti come gli esploratori – sul corpo dalla loro parte e, fino alla sortita dello schermo, anche sull’avanguardia. A ogni schiera piombano al massimo due gruppi alla volta, gli altri aspettano di lato fuori tiro e si danno il cambio: il gruppo piomba alle spalle, ciascuno tira in corsa da 10–15 m, torna indietro al galoppo e ricarica.",
    "Pěší posilců došli a stracence je zase zakrývají. Posilci s nimi hned traverzují daleko k jihu na své křídlo – ještě dál než tisíc k severu, aby se mezi ně vešla řada děl. Jejich severní stracenec se přitom rozvíjí do dvou řad: přední dvě řady jdou s vojem, každé další zůstanou kus za ním vedle předchozích.":
      "La fanteria dei rinforzi è arrivata e le squadre laterali la coprono di nuovo. Con essa i rinforzi traversano subito lontano verso sud sulla loro ala – ancora più dei mille verso nord, perché tra loro ci stia la fila dei cannoni. Intanto la loro squadra laterale settentrionale si dispiega su due file: le due file di testa avanzano con il corpo principale, ogni coppia successiva resta un po’ indietro accanto alle precedenti.",
    "Vnitřní pěší se rozestavují hned se stracenci: každý šik jde do svého pruhu za budoucí řadou děl – na jih pěší posilců a jižní šik z konce kolony, na sever pěší tisíce – a mezi sebou nechávají průjezdy, kudy projede dělo se spřežením. Tři přední šiky kolony jdou doprostřed, dva zadní za děla hned vedle nich, po jednom na každou stranu – naproti bokům předvoje. Děla jdou v osmi zástupech po pěti, každý zástup do pruhu svého průjezdu.":
      "La fanteria interna prende posizione subito, insieme alle squadre laterali: ogni schiera va nella propria corsia dietro la futura fila dei cannoni – a sud la fanteria dei rinforzi e la schiera meridionale di coda della colonna, a nord la fanteria dei mille – e tra di loro lascia dei varchi abbastanza larghi per un cannone col suo tiro. Le tre schiere di testa della colonna vanno al centro, le due di coda dietro i cannoni subito accanto a esse, una per lato – di fronte ai fianchi dell’avanguardia. I cannoni procedono in otto file da cinque, ogni fila nella corsia del proprio varco.",
    "Zástupy děl projíždějí průjezdy mezi šiky a za nimi se rozjíždějí na svá místa v řadě – napřed ta, která mají nejdál, střídavě na obě strany. Šiky za děly dojdou do řady za nimi, tři šiky naproti předvoji stojí uprostřed řady děl.":
      "Le file di cannoni passano per i varchi tra le schiere e, superatele, si allargano ai loro posti nella fila – prima quelli che vanno più lontano, alternatamente da entrambi i lati. Le schiere dietro i cannoni si allineano dietro di essi; le tre schiere di fronte all’avanguardia stanno al centro della fila dei cannoni.",
    "Clona je hotová: dvě řady střelců na koních od voje posilců k voji tisíce. Je širší než dřív – druhá řada stojí proti mezerám první a obě zakrývají celou řadu děl.":
      "Lo schermo è pronto: due file di tiratori a cavallo dal corpo principale dei rinforzi a quello dei mille. È più largo di prima – la seconda fila sta davanti ai varchi della prima e insieme coprono l’intera fila dei cannoni.",
    "Vojsko stojí asi 300 m před švýcarským předvojem – z dostřelu děl. Od jihu voj posilců, clona dvou řad střelců na koních a voj tisíce. Za clonou naproti švýcarskému předvoji tři šiky pěších vedle sebe, po jejich stranách po 20 dělech v řadě, za děly šiky s průjezdy mezi sebou. Koně se od děl vypřahají a mezerami couvnou za děla. Obsluha – čtyři muži u každého děla – počká, až se dělo otočí, a postaví se po dvou z každé strany vedle lafety a šikmo za ní, mimo dráhu zpětného rázu. Clona zatím stojí před vojskem jako opona.":
      "L’esercito sta a circa 300 m dall’avanguardia svizzera – fuori dalla portata dei cannoni. Da sud il corpo principale dei rinforzi, uno schermo di due file di tiratori a cavallo e il corpo principale dei mille. Dietro lo schermo, di fronte all’avanguardia svizzera, tre schiere di fanteria affiancate, ai loro lati 20 cannoni in fila per parte, dietro i cannoni schiere con varchi tra loro. I cavalli vengono staccati dai cannoni e indietreggiano attraverso i varchi dietro i cannoni. I serventi – quattro uomini per ogni cannone – aspettano che il cannone sia girato e poi si mettono, due per lato, accanto all’affusto e di sbieco dietro di esso, fuori dalla corsa del rinculo. Lo schermo intanto sta davanti all’esercito come un sipario.",
    "Za clonou je všechno zformované: děla vypřažená a natočená, koně odvedení průjezdy za šiky a šiky za děly těsně za děly. Teprve teď clona vyjede – obě řady naráz – cvalem přes pole k švýcarskému předvoji a cestou se rozvine: každá polovina do dvou širokých řad kolem své půlky předvoje, po celé šíři čela i po celé délce boku. Jezdci u čela jedou rovně, jezdci u boku se stočí jako kolo kolem společného středu a najedou na bok kolmo. Každý jede na své místo v řadě; kdo to má blíž, jede pomaleji, ať řada drží.":
      "Dietro lo schermo tutto è schierato: i cannoni staccati e girati, i cavalli ricondotti per i varchi dietro le schiere e le schiere dietro i cannoni subito dietro i pezzi. Solo ora lo schermo esce – entrambe le file insieme – al galoppo attraverso il campo verso l’avanguardia svizzera e strada facendo si dispiega: ogni metà in due ampie file attorno alla propria metà dell’avanguardia, per tutta la larghezza del fronte e tutta la lunghezza del fianco. I cavalieri davanti al fronte procedono dritti, quelli sul fianco ruotano come una ruota attorno a un centro comune e investono il fianco di fronte. Ognuno va al proprio posto nella fila; chi ha meno strada va più piano, perché la fila tenga.",
    "Vozatajové odvádějí vypřažená spřežení zpátky průjezdem, kterým jejich dělo přijelo: kus rovně dozadu, uličkou před šiky ke středu průjezdu a průjezdem za šiky, kde zůstanou stát v zástupu. Prostředkem nikdo nejde – šikům za děly nikdo nestojí v ráně.":
      "I carrettieri riconducono i tiri staccati indietro per il varco da cui è arrivato il loro cannone: un tratto dritto all’indietro, lungo il corridoio davanti alle schiere fino al centro del varco e attraverso di esso dietro le schiere, dove restano fermi in fila. Nessuno passa per il centro – nessuno sta sulla linea di tiro delle schiere dietro i cannoni.",
    "Celá clona je naráz na svých místech: přední řada 17 m od krajních mužů předvoje, zadní 25 m, sousedé v řadě střídavě o kus hlouběji – zadní řada střílí mezerami přední. Za jízdy vystřelí všichni naráz, každý na muže v čele nebo v boku přímo před sebou. Hned se obrátí ke svému kraji – od čela k rohu, od boku k týlu –, odjedou ven a obloukem šikmo zpátky k nám, mimo dráhy děl, a dál do boku nabíjet.":
      "Tutto lo schermo è nello stesso momento ai suoi posti: la fila anteriore a 17 m dagli uomini più esterni dell’avanguardia, quella posteriore a 25 m, i vicini nella fila alternativamente un po’ più indietro – la fila posteriore tira attraverso i varchi di quella anteriore. Tutti tirano in corsa nello stesso istante, ciascuno su un uomo del fronte o del fianco proprio davanti a sé. Subito girano verso la propria estremità – dal fronte verso l’angolo, dal fianco verso il retro –, escono e con un arco tornano di sbieco verso di noi, fuori dalle traiettorie dei cannoni, e poi verso il fianco a ricaricare.",
    "Clona odcválá do boku – jižní polovina za jižní kraj fronty, severní za severní, z dosahu palby děl. Tam krokem natáhne kuši.":
      "Lo schermo se ne va al galoppo sul fianco – la metà meridionale oltre l’estremità sud del fronte, quella settentrionale oltre l’estremità nord, fuori dalla linea di tiro dei cannoni. Lì i tiratori ricaricano la balestra al passo.",
    "Kdo z clony nabil, přidá se ke skupině na své straně a jede s ní hned na nejbližší Švýcary, kam nestřílejí děla – do týla hlavního nebo zadního voje. Předvoj nechává dělům.":
      "Chi nello schermo ha ricaricato si unisce al gruppo dal suo lato e con esso va subito contro gli Svizzeri più vicini dove non sparano i cannoni – alle spalle del corpo principale o della retroguardia. Lascia l’avanguardia ai cannoni.",
    "„A potom s pěšími naložíte, jakž sami chcete, svezúce děla na ně.“ Vypřažená děla, otočená ústím na švýcarský předvoj, střílejí, jakmile ho mají na dostřel – asi 260 m – a volnou dráhu: dokud koule letí, není v ose výstřelu nikdo z našich, ani jezdec clony, který odjíždí. Každé míří na střed čtverce, jen s malým rozptylem – koule vletí do čtverce a letí jím napříč ke středu. Pak střílejí a nabíjejí pořád dokola. Do hustého čtverce koule skoro vždy trefí – i na 260 m devět ran z deseti, blíž ještě víc – a proletí několika řadami: srazí tři až šest mužů v čáře za sebou.":
      "“E poi puntate i vostri cannoni sulla fanteria e trattateli come vi aggrada.” I cannoni staccati, girati con la bocca verso l’avanguardia svizzera, sparano appena l’hanno a tiro – circa 260 m – e la traiettoria è libera: finché la palla vola, nessuno dei nostri è sulla sua linea di tiro, nemmeno un cavaliere dello schermo che si allontana. Ognuno mira al centro del quadrato, con una dispersione minima – la palla entra nel quadrato e lo attraversa verso il centro. Poi sparano e ricaricano di continuo. La palla colpisce quasi sempre il quadrato fitto – nove colpi su dieci anche a 260 m, più vicino ancora di più – e attraversa diverse file: abbatte da tre a sei uomini in fila uno dietro l’altro.",
    "Za děly stojí osm šiků s průjezdy mezi sebou: hned vedle tří šiků naproti předvoji po jednom šiku z konce kolony – naproti bokům předvoje –, dál na jihu jižní šik z konce kolony a vnitřní pěší posilců, na severu vnitřní pěší tisíce. Vnější pěší zůstávají po bocích své jízdy. Jakmile šikům za děly odejdou zpředu poslední koně, postoupí až těsně za děla – místo pro obsluhu a zpětný ráz nechají.":
      "Dietro i cannoni stanno otto schiere con varchi tra loro: subito accanto alle tre schiere di fronte all’avanguardia una schiera di coda della colonna per lato – di fronte ai fianchi dell’avanguardia –, più in fuori a sud la schiera meridionale di coda della colonna e la fanteria interna dei rinforzi, a nord la fanteria interna dei mille. La fanteria esterna resta ai fianchi della propria cavalleria. Appena gli ultimi cavalli hanno lasciato lo spazio davanti alle schiere dietro i cannoni, queste avanzano fin subito dietro i pezzi – lasciando spazio ai serventi e al rinculo.",
    "Clona předvoj zpředu i z boků zasypala šipkami – vyprovokovaný předvoj vyrazí do útoku na naše vojsko, i když je zatím z dostřelu děl, a clona mu uhne z cesty. Než se rozběhne, sevře se: krokem vpřed se srovná do pravidelného čtverce – užšího a mělčího než předtím, každá řada plná, bez děr – a padlé ze svých řad přitom překračuje. Tři šiky naproti mu vyjdou krokem 15 m vstříc, před řadu děl: až se o ně zasekne, budou ho mít děla z obou stran z boku.":
      "Lo schermo ha tirato sull’avanguardia dal fronte e da entrambi i fianchi – provocata, l’avanguardia lancia l’attacco contro il nostro esercito, anche se è ancora fuori dalla portata dei cannoni, e lo schermo le si toglie di mezzo. Prima di lanciarsi di corsa si serra: avanzando al passo si riordina in un quadrato regolare – più stretto e meno profondo di prima, ogni fila piena, senza vuoti – scavalcando i propri caduti. Le tre schiere di fronte le vanno incontro al passo per 15 m, davanti alla linea dei cannoni: quando vi resterà incastrata, i cannoni di entrambi i lati l’avranno sul fianco.",
    "Sevřený čtverec se rozběhne proti třem šikům naproti a drží tvar, pět předních řad sklopí píky: přes padlé překračuje, nikdo nezůstává pozadu. Jakmile je na dostřel, děla střílejí na jeho střed – čím je blíž, tím ničivěji: pod 30 m srazí koule až dvakrát víc mužů; kde koule někoho srazí, zadní za ním postoupí na jeho místo. Dělo, kterému by rána na střed šla těsně kolem našich šiků, jezdců nebo sousedních děl, zamíří na nejbližší místo vedle středu, kam má volno.":
      "Il quadrato serrato si lancia di corsa contro le tre schiere di fronte e mantiene la forma, le cinque file davanti abbassano le picche: scavalca i caduti e nessuno resta indietro. Appena è a tiro, i cannoni sparano al suo centro – più si avvicina, più sono devastanti: sotto i 30 m una palla abbatte fino al doppio degli uomini; dove una palla abbatte un uomo, quello dietro di lui avanza al suo posto. Un cannone il cui colpo al centro passerebbe a ridosso delle nostre schiere, dei cavalieri o dei cannoni vicini mira al punto più vicino accanto al centro dove la traiettoria è libera.",
    "Předvoj je asi 50 m od tří šiků naproti – salva: všichni střelci z ručnic za pavézami, kdo ho mají volně v ráně, vystřelí naráz – tři šiky naproti i šiky za děly, ti přes děla a šikmo na jeho boky – a podél celé řady se zakouří. Do hustého čtverce se skoro nemíjí: kdo netrefí muže, na kterého mířil, trefí jiného za ním – na 50 m srazí asi sedm ran z deseti, blíž víc – a v čele předvoje padne najednou celá vrstva. Zasažený padne, kde stojí, a zadní ho překročí. Ručnice v haufech by střílely mezerou mezi svými, ale žádnou nemají: stojí rameno na rameni, řada těsně za řadou – a přes hlavy svých se nestřílí.":
      "L’avanguardia è a circa 50 m dalle tre schiere di fronte – una salva: tutti i tiratori con lo schioppo dietro i pavesi che la hanno libera sulla linea di tiro sparano insieme – le tre schiere di fronte e le schiere dietro i cannoni, queste sopra i cannoni e di sbieco sui suoi fianchi – e lungo tutta la linea si leva il fumo. Nel quadrato fitto quasi nessun colpo va a vuoto: chi manca l’uomo che mirava colpisce un altro dietro di lui – a 50 m circa sette colpi su dieci abbattono un uomo, più vicino ancora di più – e in testa all’avanguardia cade di colpo un intero strato. Chi è colpito cade dove si trova e quelli dietro lo scavalcano. Gli schioppi nei corpi sparerebbero attraverso un varco tra i propri, ma non ce n’è nessuno: stanno spalla a spalla, fila subito dietro fila – e sopra le teste dei propri non si spara.",
    "Chvíli po nárazu se hrot každého ze tří šiků stáhne – střelci a pavézníci z křídel i pavézníci a sudličníci z čela –, aby jim nehrozil boj zblízka: každá polovina hrotu jako had po své čáře, přes konec křídla a podél boku svého šiku dozadu; kdo stojí mezi šiky, do mezery k sousednímu šiku, krajní ven vedle děl, nikdo skrz šik. Každá polovina stojí ve dvou zástupech podél boku. Předvoj se natlačí za nimi a srazí se se samotnými šiky; z mezer střílí dál, kdo má volnou ránu.":
      "Un attimo dopo l’urto la punta di ciascuna delle tre schiere si ritira – i tiratori e i pavesari delle ali e i pavesari e gli alabardieri della fronte – per non finire nel corpo a corpo: ogni metà della punta come un serpente lungo la propria linea, oltre l’estremità dell’ala e indietro lungo il fianco della propria schiera; chi sta tra le schiere nel varco verso la schiera vicina, quelli esterni fuori accanto ai cannoni, nessuno attraverso la schiera. Ogni metà si dispone in due file lungo il fianco. L’avanguardia preme dietro di loro e si scontra con le schiere stesse; dai varchi continua a sparare chi ha la linea di tiro libera.",
    "Předvoj se srazil se samotnými šiky a v tlačenici se bojuje zblízka: čelo proti čelu se bijí dvojice – v každé padne jeden z nich, zhruba jednou za 30–60 s, takže obě strany ztrácejí zhruba stejně; kdo druhému vpadne do boku nebo do zad, srazí ho a sám padne jen asi v jednom případě z pěti. Padlý Švýcar sklesne a zadní mu vkročí na místo, za našeho padlého vkročí muž za ním.":
      "L’avanguardia si è scontrata con le schiere stesse e nella calca si combatte corpo a corpo: fronte contro fronte si battono coppie – in ciascuna cade uno dei due, all’incirca una volta ogni 30–60 s, così entrambe le parti perdono più o meno lo stesso; chi coglie l’altro sul fianco o alle spalle lo abbatte e cade a sua volta solo in circa un caso su cinque. Lo svizzero caduto si accascia e l’uomo dietro di lui ne prende il posto; al posto di uno dei nostri caduti avanza l’uomo dietro di lui.",
    "Zadní řady předvoje v tlačenici nemají s kým bojovat – nečekají a valí se po obou stranách tří šiků dopředu na děla: napřed naráz bokem ven za bok čtverce, pak každý nejkratší cestou k dělům na své straně. Děla do nich pálí zblízka, šiky za děly a střelci od boků tří šiků také.":
      "Le file posteriori dell’avanguardia nella calca non hanno nessuno con cui combattere – non aspettano e si riversano in avanti lungo entrambi i lati delle tre schiere verso i cannoni: prima tutte insieme di lato fuori dal fianco del quadrato, poi ciascuno per la via più breve verso i cannoni dalla sua parte. I cannoni sparano su di loro da vicino, e così pure le schiere dietro i cannoni e i tiratori ai fianchi delle tre schiere.",
    "Švýcaři doběhli k dělům: obsluha uteče za děla k šikům a Švýcaři se u děl zastaví – zabírají je.":
      "Gli svizzeri hanno raggiunto i cannoni: i serventi fuggono dietro i cannoni verso le schiere e gli svizzeri si fermano presso i cannoni – se ne impadroniscono.",
    "Střelci mezitím nabili – ručnice trvá asi 30–40 s – a střílejí znovu, každý zvlášť, jakmile má nabito a předvoj volně v ráně: tři šiky naproti zblízka, šiky za děly přes děla, i šikmo. Do hustého čtverce se dál skoro nemíjí; v tlačenici, kde zasažený nemá kam padnout, sklesne k zemi a muž za ním mu vkročí na místo. Kdo v salvě ránu neměl, vystřelí, jakmile ji má.":
      "Intanto i tiratori hanno ricaricato – uno schioppo richiede circa 30–40 s – e sparano di nuovo, ognuno per conto suo, appena è carico e ha l’avanguardia libera sulla linea di tiro: le tre schiere di fronte a bruciapelo, le schiere dietro i cannoni sopra i cannoni, anche di sbieco. Nel quadrato fitto quasi nessun colpo va ancora a vuoto; nella mischia, dove il colpito non ha spazio per cadere, si accascia a terra e l’uomo dietro di lui prende il suo posto. Chi nella salva non aveva un tiro libero spara appena ne ha uno.",
    "Předvoj narazí do tří šiků před řadou děl a tlačí se s nimi: přední řady proti sobě, zadní se natlačí za ně a šiky se dají o kus zatlačit. Zaseknutý předvoj mají děla z obou stran z boku: ke středu by koule šla přes naše šiky, a tak každé, jakmile nabije, míří na nejbližší místo ke středu, kam koule nejde těsně kolem našich šiků ani sousedních děl – do boku. Střelci za pavézami střílejí dál zblízka.":
      "L’avanguardia si scontra con le tre schiere davanti alla linea dei cannoni e si spingono a vicenda: le file di testa l’una contro l’altra, quelle di coda premono dietro, e le schiere vengono respinte un poco. L’avanguardia incastrata è sul fianco dei cannoni di entrambi i lati: verso il centro la palla passerebbe tra le nostre schiere, così ognuno, appena ha ricaricato, mira al punto più vicino al centro dove la palla non passa a ridosso delle nostre schiere né dei cannoni vicini – nel fianco. I tiratori dietro i pavesi continuano a sparare a bruciapelo.",
    "Tady scéna zatím končí.":
      "Qui la scena per ora finisce.",
    "Předvoj ztratil přes 30 % mužů – a každá jednotka, jejíž ztráty přesáhnou 30 %, se dá na ústup. Než rozkaz projde čtvercem, běží ještě kus, pak zabrzdí; kdo to nestihne před našimi šiky, ještě narazí a z tlačenice se odlepí až po chvíli.":
      "L’avanguardia ha perso oltre il 30 % degli uomini – e ogni unità le cui perdite superano il 30 % si ritira. Prima che l’ordine attraversi il quadrato, corre ancora un tratto, poi frena; se non ce la fa prima delle nostre schiere, le urta comunque e si stacca dalla mischia solo dopo un po’.",
    "Předvoj ustupuje spořádaně ve formě: všichni se otočí ke své straně a celý čtverec jde krokem zpátky, přes své padlé překračuje. Vnitřní děla i střelci za pavézami ho bijí dál, dokud ho mají na dostřel. Krajní čtverce zatím běží na naše houfy a vnější děla do nich střílejí, kam dostřelí.":
      "L’avanguardia si ritira in buon ordine, mantenendo la formazione: tutti si voltano verso la propria parte e l’intero quadrato torna indietro al passo, scavalcando i suoi caduti. I cannoni interni e i tiratori dietro i pavesi continuano a colpirla finché è a tiro. Intanto i quadrati esterni corrono contro i nostri corpi a cavallo, e i cannoni esterni vi sparano dove arrivano.",
    "Hlavní a zadní voj vidí, že se předvoj žene do útoku, a vrhnou se také – každý během rovnou na houf, proti kterému se řadil: hlavní voj na tisíc, zadní na posilce. Naše houfy stojí na svých místech; vnější děla střílejí na krajní čtverce, jakmile je mají na dostřel.":
      "Il corpo principale e la retroguardia svizzeri vedono l’avanguardia lanciarsi all’attacco e attaccano anch’essi – ciascuno di corsa dritto contro il corpo a cavallo contro cui si stava schierando: il corpo principale contro i mille, la retroguardia contro i rinforzi. I nostri corpi a cavallo restano fermi ai loro posti; i cannoni esterni sparano sui quadrati esterni appena li hanno a tiro.",
    "Hlavní voj doběhl až těsně k tisíci – asi 10 m před jeho čelo – a zastavil: tady by narazil. Srážku scéna zatím neukazuje.":
      "Il corpo principale è arrivato di corsa fin quasi ai mille – circa 10 m davanti al loro fronte – e si è fermato: qui li urterebbe. Lo scontro la scena non lo mostra ancora.",
    "Zadní voj doběhl až těsně k posilcům – asi 10 m před jejich čelo – a zastavil: tady by narazil. Tady scéna zatím končí.":
      "La retroguardia è arrivata di corsa fin quasi ai rinforzi – circa 10 m davanti al loro fronte – e si è fermata: qui li urterebbe. Per ora la scena finisce qui.",
    "Jakmile se krajní čtverce vrhnou, vyrazí proti nim naše houfy – tisíc proti hlavnímu voji, posilci proti zadnímu –, aby je udržely daleko od pěchoty a děl: každý jede jako proud – jezdec za jezdcem po stopě čela, každý na svém místě v řadě – a stočí se na čáru podél boku svého čtverce. Vnější děla střílejí na krajní čtverce, jakmile je mají na dostřel.":
      "Appena i quadrati esterni si lanciano, i nostri corpi a cavallo partono contro di loro – i mille contro il corpo principale, i rinforzi contro la retroguardia – per trattenerli lontano dalla fanteria e dai cannoni: ciascuno cavalca come una corrente – cavaliere dietro cavaliere sulla traccia della testa, ognuno al suo posto nella fila – e piega su una linea lungo il fianco del proprio quadrato. I cannoni esterni sparano sui quadrati esterni appena li hanno a tiro.",
    "Tisíc projíždí hlavnímu voji podél boku na dotek a vnitřní řada se s krajními muži sráží. Čtverec jde a jeho krajní zástupy k jízdě nemíří: každý jezdec srazí jednoho až tři muže, kůň padne jen asi v jednom případě z pěti. Za chvíli čtverec zastaví, krajní zástupy se obrátí proti jízdě a sklopí píky – zbytek houfu do nich už nenajíždí: uhne a projede kolem jen klamně, 15 m od nich. Posilci totéž dělají zadnímu voji.":
      "I mille passano lungo il fianco del corpo principale svizzero a contatto e la loro fila interna si scontra con gli uomini più esterni. Il quadrato è in marcia e le sue colonne esterne non sono rivolte ai cavalieri: ogni cavaliere abbatte da uno a tre uomini, un cavallo cade solo in circa un caso su cinque. Presto il quadrato si ferma, le colonne esterne si voltano contro i cavalieri e abbassano le picche – il resto del corpo non vi carica più: devia e passa solo per finta, a 15 m. I rinforzi fanno lo stesso con la retroguardia svizzera.",
    "Posilci dojeli zadní voj ještě na cestě a projíždějí mu podél boku: dokud jde, srazí každý jednoho až tři muže; jakmile zastaví a bok sklopí píky, uhnou a jedou kolem jen klamně.":
      "I rinforzi hanno raggiunto la retroguardia svizzera ancora in marcia e passano lungo il suo fianco: finché marcia, ognuno abbatte da uno a tre uomini; appena si ferma e il fianco abbassa le picche, deviano e passano solo per finta.",
    "Krajní čtverce stojí. Houfy kolem nich krouží ve smyčkách a podél boku se sklopenými píkami projíždějí jen klamně. Když je chvíli žádná jízda nablízku, čtverec zkusí jít dál k našemu vojsku – houf si najetí načasuje, zastihne ho v pohybu a udeří mu do boku, kde píky sklopené nejsou. Čtverec zase zastaví, houf uhne a krouží dál.":
      "I quadrati esterni sono fermi. I corpi a cavallo girano loro intorno ad anello e passano lungo il fianco con le picche abbassate solo per finta. Quando per un po’ non c’è cavalleria vicina, un quadrato tenta di avanzare verso il nostro esercito – il corpo calcola la carica, lo coglie in marcia e colpisce il fianco dove le picche non sono abbassate. Il quadrato si ferma di nuovo, il corpo devia e continua a girare.",
  },
};
