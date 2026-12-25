// Němčina stránky Vlčkova řádu (?lang=de) – viz texty.js. Citáty Vlčka jsou doslova z německého článku
// (components/Articles/de/ordnungen/VaclavVlceksHandbuch.tsx), vynechaná místa „ … “; z něj jsou i úryvky Vlčka
// v titulcích situací a v popisech kroků (německé uvozovky „…“).
// Pojmy jako v článku (sjednocené 2026-12-18): voj (hauf šiku) i valný hauf = Haupthaufen, hauf/haufec = Haufen,
// haufek = Häuflein (jako v Seldeneckovi), stracence = Flankenabteilung, honci = Vorhut, posilci = Verstärkung,
// harcovníci = Plänkler, picovníci = Fourageure, pavézník = Pavesenträger, sudličník = Hellebardier,
// kopiník = Speerträger, střelci = Schützen, korouhev = Fahne, praporec = Fähnlein, hejtman = Hauptmann, plac = Platz,
// krajní/prostřední řada = Seitenreihe/mittlere Reihe, houfnice = Haufnitze, ručnice = Handbüchse, děla = Geschütze,
// šik = Formation. Článek je nemá: koněberci = Streifreiter (článek je mylně překládá „fouragieren“), vozová hradba =
// Wagenburg (ostatní německé články), švýcarský předvoj/hlavní/zadní voj = Vorhut/Gewalthaufen/Nachhut.
// Čísla v klíčích po německu (1.000), stránka je formátuje toLocaleString("de-DE").

export default {
  // podle klíče scény (?scena=): nazev (nabídka) a titulek (záložka, og) mají jen situace, šiky je skládají z počtu
  sceny: {
    100: { citat: "Hundert Reiter sollen folgendermaßen aufgestellt werden: 20 Reiter in der ersten Vorhut, 30 in der zweiten Vorhut und 50 im Haufen dahinter. Jeder Haufen soll einen Älteren haben, der ihn führt, und in jenem Fünfziger-Haufen sollen auf jeder Seite zwei (berittene) Schützen stehen, zwei (berittene) Speerträger an der Spitze, drei hinter ihnen und dann sollen sie zu viert folgen." },
    200: { citat: "Zweihundert Reiter sollen folgendermaßen aufgestellt werden: 100 Reiter als Verstärkung für den ersten Haufen, zwei Flankenabteilungen, 25 Reiter in der einen, 35 in der anderen und 140 Reiter im Haupthaufen. In der ersten Flankenabteilung zwei an der Spitze, drei hinter ihnen, dann zu viert. In der zweiten Flankenabteilung drei an der Spitze, vier hinter ihnen, dann zu fünft in den Reihen." },
    300: { citat: "Dreihundert Reiter sollen folgendermaßen aufgestellt werden: eine Flankenabteilung von 32 Reitern, die andere von 42 Reitern und im Haupthaufen 226 Reiter. In einer Flankenabteilung drei an der Spitze, vier hinter ihnen, dann zu fünft in der Reihe. Jeden Haufen soll einer führen, und im Haupthaufen fünf an der Spitze, sechs hinter ihnen, dann zu siebent in den Reihen." },
    400: { citat: "Vierhundert Reiter sollen folgendermaßen aufgestellt werden: eine Flankenabteilung von 50 Reitern - 3 an der Spitze, 4 hinter ihnen, dann zu viert in der Formation. In der anderen Flankenabteilung hundert Reiter - fünf an der Spitze, sechs hinter ihnen, dann zu sechst in der Reihe. Im Haupthaufen sollen 250 Reiter sein - 5 an der Spitze, 6 hinter ihnen, 7 hinter diesen, dann zu acht in den Reihen. Und jeden Haufen soll einer führen." },
    500: { citat: "Fünfhundert Reiter sollen folgendermaßen aufgestellt werden: auf beiden Seiten je eine Flankenabteilung von 80 Reitern - 4 an der Spitze, 5 hinter ihnen, dann zu sechst in der Reihe. Im Haupthaufen 350 Reiter, 5 an der Spitze, 6 hinter ihnen, dann zu acht in den Reihen." },
    600: { citat: "Sechshundert Reiter sollen folgendermaßen aufgestellt werden: je 100 Reiter in den Flankenabteilungen auf jeder Seite - 5 an der Spitze, 6 hinter ihnen, dann zu siebent in der Reihe. 400 Reiter im Haupthaufen, 7 an der Spitze, 9 hinter ihnen, dann zu elft in den Reihen." },
    700: { citat: "Siebenhundert Reiter sollen folgendermaßen aufgestellt werden: je 125 Reiter in den zwei Flankenabteilungen, 5 an der Spitze, 6 hinter ihnen, dann zu siebent in der Reihe. 450 Reiter im Haupthaufen, 7 an der Spitze, 9 hinter ihnen, dann zu elft in den Reihen." },
    800: { citat: "Achthundert Reiter sollen folgendermaßen aufgestellt werden: zwei Flankenabteilungen zu je 150 Reitern, fünf an der Spitze, sechs hinter ihnen, zu siebent in der Reihe. 500 Reiter im Haupthaufen, 9 an der Spitze, 10 hinter ihnen, dann zu elft in den Reihen." },
    900: { citat: "Neunhundert Reiter sollen folgendermaßen aufgestellt werden: zwei Flankenabteilungen zu je 150 Reitern, 5 an der Spitze, 6 hinter ihnen, dann zu siebent in den Reihen. Im Haupthaufen 600, 9 an der Spitze, 11 hinter ihnen, dann zu vierzehnt in den Reihen. Zwei sollen den Haufen führen und je einer jede Flankenabteilung." },
    1000: { citat: "Tausend Reiter sollst du folgendermaßen aufstellen: 150 in einer Flankenabteilung und 200 in der anderen und 650 im Haupthaufen. In der einen Flankenabteilung 5 an der Spitze, 6 hinter ihnen, dann zu siebent in den Reihen. In der zweiten Flankenabteilung 7 an der Spitze, dann zu neunt in den Reihen. 650 im Haupthaufen, 10 an der Spitze, 11 hinter ihnen, dann zu vierzehnt in den Reihen. Zwei sollen den Haufen führen, je einer jede Flankenabteilung." },
    1500: { citat: "Fünfzehnhundert Reiter sollen folgendermaßen aufgestellt werden: zwei Flankenabteilungen zu je 250 Reitern, 7 an der Spitze, dann zu neunt in den Reihen dahinter. Im Haupthaufen tausend Reiter, 11 an der Spitze, 13 hinter ihnen, dann zu fünfzehnt in den Reihen. Zwei sollen den Haufen führen, je einer jede Flankenabteilung." },
    2000: { citat: "Zweitausend Reiter sollen folgendermaßen aufgestellt werden: zwei Flankenabteilungen zu je 400 Reitern auf den Seiten, 7 an den Spitzen, 8 hinter ihnen, dann zu neunt in den Reihen. Im Haupthaufen 1200 Reiter, 14 an der Spitze und zu sechzehnt in den Reihen dahinter. Zwei sollen den Haufen führen und je einer jede Flankenabteilung." },
    3000: { citat: "Dreitausend Reiter sollen folgendermaßen aufgestellt werden: zwei Flankenabteilungen zu je 500 Reitern auf den Seiten, 9 an der Spitze, 10 hinter ihnen, dann zu zwölft in den Reihen. Im Haupthaufen 2000 Reiter, 18 an der Spitze, 20 hinter ihnen, dann zu zweiundzwanzigst in den Reihen." },
    4000: { citat: "Viertausend Reiter sollen folgendermaßen aufgestellt werden: je 700 in den zwei Flankenabteilungen auf jeder Seite des Haufens, 9 an den Spitzen, 10 hinter ihnen, dann zu zwölft in den Reihen. Im Haupthaufen 2600 Reiter, 20 an den Spitzen, 23 hinter ihnen, dann zu fünfundzwanzigst in den Reihen." },
    5000: { citat: "Fünftausend Reiter sollen folgendermaßen aufgestellt werden: je tausend in den zwei Flankenabteilungen - auf jeder Seite. 9 an der Spitze, 11 hinter ihnen, dann zu fünfzehnt in den Reihen. Im Haupthaufen 3000 Reiter, 25 an der Spitze, 27 hinter ihnen, dann zu achtundzwanzigst in den Reihen." },
    6000: { citat: "Sechstausend Reiter sollen folgendermaßen aufgestellt werden: je 1200 in den Flankenabteilungen auf jeder Seite, 12 an der Spitze, 14 hinter ihnen, dann zu sechzehnt in den Reihen. Im Haupthaufen 3600 Reiter, 28 an der Spitze, 31 hinter ihnen, dann zu dreiunddreißigst in den Reihen. Drei sollen den Haufen führen und je zwei jede Flankenabteilung." },
    // poznámka transkriptora k „3000“ vynechaná – česká stránka ukazuje Vlčkův text také bez ní
    7000: { citat: "Siebentausend Reiter sollen folgendermaßen aufgestellt werden: je 1500 in den Flankenabteilungen auf den Seiten, 11 an der Spitze, 15 hinter ihnen, dann zu achtzehnt in den Reihen. 3000 im Haupthaufen … 35 an der Spitze, 37 hinter ihnen, dann zu neununddreißigst in den Reihen. Drei sollen den Haufen führen und je zwei jede Flankenabteilung." },
    8000: { citat: "Achttausend Reiter sollen folgendermaßen aufgestellt werden: je 1500 in den Flankenabteilungen auf den Seiten, 35 an der Spitze, 37 hinter ihnen, dann zu vierzigst in den Reihen. Fünftausend im Haupthaufen, 38 an der Spitze, 41 hinter ihnen, dann zu vierundvierzigst in den Reihen. Drei sollen den Haufen führen und je zwei jede Flankenabteilung." },
    vse: { citat: "In den Haupthaufen, wo achttausend Reiter sind, gebt die ungarische Fahne. In den Haufen vor dem Haupthaufen, wo siebentausend Reiter sind, gebt die böhmische Fahne. In den Haufen, wo sechstausend Reiter sind, gebt die mährische Fahne. In den mit fünftausend die schlesische Fahne, und wo viertausend sind, die Plänklerfahne. Wo dreitausend Reiter sind, gebt die Fahne des bosnischen Königs. In den mit zweitausend gebt die Fahne eines Fürstentums. Und in den mit fünfzehnhundert Reitern gebt die Fahne eines Herrn, der die Schlacht eröffnen soll. Und in den Haufen mit tausend Reitern in der Vorhut gebt die Fahne eines Hauptmanns, und er soll direkt hinter den Plänklern reiten. Wem sie anvertraut werden, dem gebt eine erkennbare Fahne für die Plänkler." },
    vozy: {
      nazev: "Haufen bei den Wagen",
      titulek: "„So soll ein Heer aufgestellt sein“ – drei Haufen mit Fußvolk zwischen den Wagen",
      citat: "Die letzten zwei oder sogar drei Haufen - umgebt sie mit gepanzertem Fußvolk, Pavesenträgern und Leuten mit Hellebarden und Dreschflegeln, und dazwischen setzt die Schützen mit Handbüchsen. Und diese drei Haufen sollen bereit auf dem Platz bei den Wagen stehen, und schickt sie nicht von den Wagen fort, es sei denn die Not erfordert es. Einer davon soll vorn an den Flügeln der Wagen stehen, einer hinten an den Flügeln und der größte in der Mitte auf dem Platz bei den Wagen. Der Rest des Fußvolks soll in den Seitenwagen auf beiden Seiten des Heeres sein, und auf jedem Seitenwagen sollen zwei Hakenbüchsen sein. Und vorn am Flügel sollen mindestens 10 Haufnitzen (Haubitze) und 10 kleinere Geschütze stehen, und hinten am Heer ebenso. Und an den Seiten des Heeres außen mehrere Haufnitzen, die besonders dorthin gefahren werden sollen, wo sie gebraucht werden, und insbesondere gegen die Türken. So soll ein Heer aufgestellt sein.",
    },
    bezvozu: {
      nazev: "Ohne Wagen in die Schlacht",
      titulek: "„Wenn Ihr ohne Wagen in die Schlacht zieht“ – Fußvolk an den Seiten des Haufens 7000 und des Haupthaufens",
      citat: "Wenn Ihr ohne Wagen in die Schlacht zieht und genug Fußvolk habt, so umgebt den Haufen vor dem Haupthaufen damit, und den Haupthaufen ebenso, aber die anderen nicht, sondern sie sollen in der angeordneten Aufstellung vorwärts marschieren.",
    },
    pesi100: {
      nazev: "Fußvolk 100",
      titulek: "„Wenn du hundert Fußsoldaten aufstellen sollst“ – Deutungen der Formation nebeneinander, Flankenabteilungen 3 + 3 und 6 + 6",
      citat: "Wenn du hundert Fußsoldaten aufstellen sollst, setze zuerst sechs Pavesenträger mit Handbüchsen oder Armbrüsten an die Flanken. Dann stelle drei Pavesenträger an die Spitze und drei Hellebardiere hinter sie. Dahinter sieben Pavesenträger, im Abstand einer Stube. Hinter diesen wiederum die Hellebardiere, und hinter ihnen sollen die langen Fahnenstangen über die Pavesen geneigt werden, damit die Reiterei nicht unversehrt an sie herankommt. Auf die gleiche Weise stelle dreihundert oder vierhundert Fußsoldaten auf.",
    },
    pesi500: {
      nazev: "Fußvolk 500",
      titulek: "„Fünfhundert auf die gleiche Art“ – Deutungen der Formation nebeneinander, Flankenabteilungen 10 + 10 und 20 + 20",
      citat: "Fünfhundert auf die gleiche Art: setze 20 Fußsoldaten mit Handbüchsen oder Armbrüsten an die Flanken, 10 Pavesenträger vor den Haupthaufen und 10 Hellebardiere hinter sie, und 15 Pavesenträger dahinter im Abstand einer Stube und ebenso viele Hellebardiere oder Speerträger hinter ihnen, und die blanken Fahnenstangen ohne Fahnen sollen ebenfalls über die Pavesen geneigt und fest im Boden verankert werden, damit sie bei einem Reiterangriff die Pferde abwehren können. Doch soll das Fußvolk nicht im Vormarsch gegen die Reiterei kämpfen, sondern sich festsetzen, damit die Reiterei sich an ihnen bricht und sie fest stehen können. Und wenn die Reiterei sie nicht mehr brechen kann, erst dann in Formation gegen sie vorrücken, bis die Reiter fliehen. Und die übrigen Pavesenträger sollen sich so gut es geht von den Seiten decken. Und wenn die Reiter nicht mehr angreifen können und fliehen, erst dann ihnen nachsetzen. Und jene Schützen hinter den Pavesenträgern sollen auf die Pferde der Reiter schießen, vor und nach dem Zusammenstoß. Und je mehr Fußvolk da ist, desto mehr setzt an die Flanken, auf dieselbe Weise wie oben beschrieben.",
    },
    pesijizda: {
      nazev: "Fußvolk neben der Reiterei",
      titulek: "„Stelle es auf jeder Seite des Reiterhaufens auf die gleiche Weise auf“ – Fußvolk auf beiden Seiten des Haufens",
      citat: "Wenn du Fußvolk mit Reiterei hast, dann stelle es auf jeder Seite des Reiterhaufens auf die gleiche Weise auf.",
    },
    pesimezi: {
      nazev: "Fußvolk inmitten der Reiterei",
      titulek: "„Wenn du willst, kannst du es auch in die Mitte der Reiterei setzen“ – berittene Schützen verdecken das Fußvolk, beim Zusammenstoß tritt das Fußvolk vor",
      citat: "Wenn du willst, kannst du es auch in die Mitte der Reiterei setzen, sodass auf jeder Seite ein Reiterhaufen steht und das Fußvolk in der Mitte. Und vor ihnen zwei Reihen berittener Schützen, jene, die an den Flanken der Reiterei stehen sollen, um das Fußvolk zu verdecken. Und wenn es zum Zusammenstoß kommt, sollen die Reiter vor dem Fußvolk vorstoßen und auf den Feind schießen. So wird das Fußvolk aufgedeckt; und so sollen Reiterei und Fußvolk Stellung beziehen, und wenn der Zusammenstoß bevorsteht, soll das Fußvolk vor die Reiterei treten und auf die Feinde schlagen und schießen. Und die Reiter sollen von beiden Seiten ebenfalls gegen den Feind vorrücken; denn das Fußvolk wird deren Reihen sprengen, und in diesem Moment soll die schwere Reiterei von beiden Seiten angreifen.",
    },
    tazeni: {
      nazev: "Großes Heer gegen die Schweizer",
      titulek: "„Wenn ein großes Heer marschiert“ und die Schweizer „ihre Fußvolk-Reihen schließen“ – die Reiter vom Fußvolk trennen, die Geschütze auf die Formationen richten",
      citat: "Wenn ein großes Heer marschiert, lasst 200 Reiter vorausreiten, damit sie fouragieren, Wache halten und nach dem Feind Ausschau halten. Hinter ihnen lasst 250 Reiter als Plänkler, dann 500 als Verstärkung, dahinter tausend, … Und wenn die Schweizer oder Deutschen ihre Fußvolk-Reihen schließen, lasst sie stehen - sie werden niemanden besiegen, wenn sie an einem Ort stehen bleiben. Greift stets zuerst die Reiter an, wenn Ihr stärker seid, und Ihr werdet sehen, dass Ihr sie vom Fußvolk trennt und, so Gott will, sie schlagt und brecht. Dann richtet die Geschütze auf das Fußvolk und verfahrt mit ihm, wie Ihr wollt.",
    },
    kral: {
      nazev: "Haupthaufen mit dem König",
      titulek: "„Wenn der König in dem Haupthaufen sein will“ – Reihen mit blanken Schwertern, der König bei der Fahne, Fußvolk auf beiden Seiten",
      citat: "Wenn der König in dem Haupthaufen sein will, vor den Fahnen, so stellt eine Reihe mit blanken Schwertern und Streitkolben vor ihn, und hinter ihnen in die Reihe, wo die Fahne steht. Will er seinen eigenen Haufen haben, fünfzig oder hundert Reiter, die ihn beim Haufen bewachen, so kann auch das sein. Und ebenso in den anderen zwei Haufen vor dem königlichen Haufen sollen zwei Reihen mit blanken Schwertern und Streitkolben bei der Fahne stehen, und Fußvolk auf beiden Seiten, wie geschrieben steht. Und die Schützen, die vor den Knappen reiten, sollen, wenn es zum Zusammenstoß kommt, in den Flankenabteilungen auf beiden Seiten neben der Spitze sein; und sie sollen auf die Feinde schießen, bevor die Haufen zusammenprallen, und am besten auf die Pferde, damit die verwundeten Pferde deren Reihen sprengen. Und wenn unsere vorderen Haufen zurückgedrängt oder zerstreut werden, was Gott verhüte, soll ihnen gesagt werden, nicht weiter zu laufen als bis zum Haupthaufen und sich dort endgültig aufzustellen und neben dem Haupthaufen zu tun, was guten Leuten geziemt; und dies soll jedem Haufen gesagt werden. Und bei jedem Haupthaufen sollen hinten in den Flankenabteilungen zwei Reihen Speerträger und drei Reihen guter Schützen stehen. So werden die Haufen, so Gott will, gut gesichert sein.",
    },
    hradba: {
      nazev: "Wagen zum Kampf",
      titulek: "„Eine andere Art der Wagenaufstellung“ – tausend Wagen schließen sich zur Wagenburg und halten einer Formation von 8000 Reitern stand",
      citat: "Wenn es für Euch nötig sein sollte, gegen Eure Feinde zu kämpfen, so lasst die Vorbereitungen treffen und die Schlachtordnung folgendermaßen aufstellen: auf tausend Wagen sollen 20.000 bewaffnete Männer kommen. Es sollen anderthalbmal so viele Wagen in den Seitenreihen wie in den mittleren Reihen sein, damit sowohl die Vorder- als auch die Rückseite geschlossen werden können. … An die vorderen Wagen mindestens zehn Haufnitzen; je mehr, desto besser. An die hinteren Wagen mindestens vier Haufnitzen; je mehr, desto besser. Auf jeder Seite in den Seitenreihen je vier Haufnitzen. Das ist genau richtig.",
    },
    lest: {
      nazev: "List mit dem Häuflein",
      titulek: "„Noch ein vorteilhaftes Stück, schon das dritte“ – das Häuflein lockt, die Haufen eilen zu Hilfe, der Feind flieht",
      citat: "Noch ein vorteilhaftes Stück, schon das dritte: Wenn sie in mehreren Haufen gegen Euch ausrücken, um Euch aufzuspüren, zu plänkeln oder gegen Euch Wache zu stehen, so stellt Euch so geheim wie möglich hinter einem Hügel oder beim Heerlager mit Euren Haufen auf. Sind es tausend, schickt hundert oder zweihundert Reiter gegen sie. Sie werden vor den Euren nicht fliehen, denn sie werden sich nicht fürchten. Eure Reiter sollen ganz nahe vor ihnen stehen bleiben, als wollten sie mit ihnen verhandeln. Wenn sie die Euren verfolgen, führen die Euren sie zu Eurem Heer. Wenn sie nicht verfolgen, schickt schnell Haufen um Haufen den Euren zu Hilfe. Wenn die Feinde sehen, dass Ihr schnell mit Euren Haufen dem Euren zu Hilfe eilt, werden sie fliehen und sich umwenden wollen. Und jener Eure Haufen wird ihnen sofort in den Rücken fallen, sie schlagen und bedrängen, und Ihr werdet unterdessen mit Euren Verstärkungen eintreffen. Und so werdet Ihr sie, so Gott will, aufreiben und besiegen.",
    },
    picovnici: {
      nazev: "Gegen die Fourageure",
      titulek: "„Dies ist das zweite Stück“ – zwischen das feindliche Lager und seine Fourageure stoßen",
      citat: "Dies ist das zweite Stück: Wenn Ihr seht, dass ein großer Teil des Heeres zum Fouragieren ausgezogen ist, stoßt mit Eurem Heer zwischen sie und das feindliche Hauptheer. So können sie einander nicht helfen, und Ihr werdet einige von ihnen schlagen - entweder die, die den Fourageuren zu Hilfe kommen wollen, oder die, die ins Hauptheer zurückkehren wollen.",
    },
    harc: {
      nazev: "Plänkeln",
      titulek: "„Schickt sie alle zum Plänkeln“ – auf Hornsignal stoßen sie vor, auf Trommelschlag bleiben sie stehen, Wagen und Haufen hinter ihnen",
      citat: "Und wenn Ihr Serben und Walachen in Eurem Heer habt, das Gesindel, das sich nicht für Formationen eignet, schickt sie alle zum Plänkeln, und setzt einen Vernünftigen über sie, damit er mit ihnen gegen den Feind vordringen und sich auch wieder zurückziehen kann, und zwar durch Hornzeichen zum Angriff und durch Trommelschlag zum Rückzug. Und befehlt ihnen, genau zuzuhören: wenn das Horn ertönt, sollen sie kräftig vorstoßen, und wenn die Trommel ertönt, sollen sie stehen bleiben und nicht weiter verfolgen. Und mit den Wagen rückt stets hinter ihnen nach, auch mit den anderen Haufen, und so Gott will, werdet ihr sie besiegen, selbst wenn sie noch so zahlreich sind.",
    },
    vrch: {
      nazev: "Aufstellung am Hügel",
      titulek: "„Die Seitenwagen oben auf dem Hügel und das Heer hangabwärts“ – 200 Wagen auf dem Rücken des Vydřiduch gegen 226 von unten",
      citat: "Wenn die Feinde gegen Euch marschieren und die Heere einander gegenüberliegen, so werdet Ihr sie, so Gott will, folgendermaßen überlisten: Sucht stets einen vorteilhaften Platz, lagert Euch an einem Hügel oder wenigstens an einem Hang, sodass die Seitenwagen oben auf dem Hügel stehen und das Heer hangabwärts liegt. Wenn sie gegen Euch marschieren, empfangt sie tüchtig mit Euren Geschützen. Ihr könnt auf sie schießen, aber sie nicht auf Euch; und ebenso in einem flachen Tal. Wenn sie zahlreicher sind und Euch umgehen wollen, könnt Ihr um den Hügel herum abmarschieren und Euch ebenso wie zuvor auf der anderen Seite des Hügels lagern, mit den Seitenwagen wieder oben. Wieder könnt Ihr auf sie schießen, aber sie nicht auf Euch. Dies tut, so oft es nötig ist. … Achtet aber stets darauf, dass eine Reihe Wagen oben auf dem Hügel steht, und dies so oft wie nötig, und die übrigen hinter dem Hügel.",
    },
  },

  // český text (klíč) → německý; {0}, {1}… = hodnoty
  texty: {
    // stránka (index.html); titulek a popis z hlavičky jen pro obecnou německou stránku s og tagy (og-sceny.mjs)
    "Vlčkův řád – {0}": "Vlčeks Ordnung – {0}",
    "Vlčkův řád – šikování jízdy": "Vlčeks Ordnung – Aufstellung der Reiterei",
    "Šikování jízdy podle Václava Vlčka z Čenova: voj a stracence pro 100 až 8000 jezdců, jak je popisuje Naučení ku králi Vladislavovi.":
      "Aufstellung der Reiterei nach Václav Vlček von Čenov: Haupthaufen und Flankenabteilungen für 100 bis 8000 Reiter, wie sie sein Handbuch für König Vladislav beschreibt.",
    "<b>V</b>lčkův řád": "<b>V</b>lčeks Ordnung",
    "Skrýt ovládání": "Steuerung ausblenden",
    "Ovládání": "Steuerung",
    "Počet jezdců": "Anzahl der Reiter",
    "Počet pěších": "Anzahl der Fußsoldaten",
    "{0} jezdců": "{0} Reiter",
    "Všechny haufy": "Alle Haufen",
    "Celek": "Gesamtansicht",
    "Plán": "Draufsicht",
    "Špice": "Spitze",
    "Dron": "Drohne",
    "Kamera létá jako dron tam, kde se právě něco děje (tažením obrazu se ovládá ručně)":
      "Die Kamera fliegt wie eine Drohne dorthin, wo gerade etwas geschieht (durch Ziehen des Bildes steuert man sie selbst)",
    "Přehrávání": "Wiedergabe",
    "Na začátek": "Zum Anfang",
    "Přetočit zpět (1×, 4×, 16×, 64×)": "Zurückspulen (1×, 4×, 16×, 64×)",
    "Přetočit zpět {0}× (1×, 4×, 16×, 64×)": "Zurückspulen {0}× (1×, 4×, 16×, 64×)",
    "Přehrát": "Abspielen",
    "Pozastavit": "Pause",
    "Vypnout zvuk": "Ton aus",
    "Zapnout zvuk": "Ton an",
    "Rychlost přehrávání (1×, 4×, 16×, 64×)": "Wiedergabegeschwindigkeit (1×, 4×, 16×, 64×)",
    "Rychlost přehrávání {0}× (1×, 4×, 16×, 64×)": "Wiedergabegeschwindigkeit {0}× (1×, 4×, 16×, 64×)",
    "Vývojový režim: tuto scénu návštěvníci nevidí. Vypnout: ?vse=0":
      "Entwicklungsmodus: Besucher sehen diese Szene nicht. Ausschalten: ?vse=0",
    "Krajina:": "Landschaft:",
    "Načítám jízdu…": "Reiterei wird geladen…",
    "Načítám modely…": "Modelle werden geladen…",
    "Načítám modely… {0} / {1}": "Modelle werden geladen… {0} / {1}",
    "Připravuji {0}… {1} / {2}": "Modelle werden vorbereitet… {1} / {2}",
    "Stavím vojsko…": "Heer wird aufgestellt…",
    "Situaci se nepodařilo načíst: {0}": "Die Situation konnte nicht geladen werden: {0}",
    "Jízdu se nepodařilo načíst: {0}": "Die Reiterei konnte nicht geladen werden: {0}",
    "Nepodařilo se načíst popisy jezdců.": "Die Reiter konnten nicht geladen werden.",
    "Nepodařilo se načíst rozvrh Heerzugu.": "Die Aufstellung des Heerzugs konnte nicht geladen werden.",
    "{0} vozů": "{0} Wagen",
    "{0} pěších": "{0} Fußsoldaten",
    "{0} jezdců na koních": "{0} Reiter zu Pferd",
    "{0} · {1} mil. troj. · {2} fps": "{0} · {1} Mio. Dreiecke · {2} fps",

    // šiky (rad.js): oddíly, tvar, korouhve haufů
    "levé stracence": "linke Flankenabteilung",
    "pravé stracence": "rechte Flankenabteilung",
    "voj": "Haupthaufen",
    "haufec": "Haufen",
    "honci": "Vorhut",
    "posilci": "Verstärkung",
    "rozptýleně": "verstreut",
    "v chumlu": "im Pulk",
    "po {0}": "Reihen zu {0}",
    "hejtman": "Hauptmann",
    "pán, začíná bitvu": "Herr, eröffnet die Schlacht",
    "knížectví": "Fürstentum",
    "bosenský král": "bosnischer König",
    "hončí": "Vorhut",
    "slezská": "schlesische",
    "moravská": "mährische",
    "česká": "böhmische",
    "uherská – valný hauf": "ungarische – Haupthaufen",

    // situace
    "<b>{0}</b> řada · {1} vozů": "<b>{0}</b> · {1} Wagen",
    "krajní levá": "linke Seitenreihe",
    "prostřední levá": "linke mittlere Reihe",
    "prostřední pravá": "rechte mittlere Reihe",
    "krajní pravá": "rechte Seitenreihe",
    "s pěšími": "mit Fußvolk",
    "stracence napřed": "Flankenabteilungen vorn",
    "pavézník před střelcem": "Pavesenträger vor jedem Schützen",
    "hrot 45°": "45°-Spitze",
    "<b>hauf jízdy</b> {0}": "<b>Reiterhaufen</b> {0}",
    "<b>pěší</b> vlevo": "<b>Fußvolk</b> links",
    "<b>pěší</b> vpravo": "<b>Fußvolk</b> rechts",
    "<b>pěší</b> u posilců": "<b>Fußvolk</b> bei der Verstärkung",
    "<b>pěší</b> u valného haufu": "<b>Fußvolk</b> beim Haupthaufen",
    "<b>pěší</b> uprostřed": "<b>Fußvolk</b> in der Mitte",
    "<b>hauf</b> {0}": "<b>Haufen</b> {0}",
    "<b>střelci</b> na koních": "<b>Schützen</b> zu Pferd",
    "koněberci": "Streifreiter",
    "v honcích": "in der Vorhut",
    "<b>král</b> u korouhve": "<b>König</b> bei der Fahne",
    "<b>kopiníci a střelci</b>": "<b>Speerträger und Schützen</b>",
    "<b>k zavření</b> zadku": "<b>zum Schließen</b> des Hecks",
    "<b>houfnice</b>": "<b>Haufnitze</b>",
    "<b>Turci</b> {0} jezdců": "<b>Türken</b> {0} Reiter",
    "<b>nepřítel</b>": "<b>Feind</b>",
    "<b>nepřítel</b> 1 000": "<b>Feind</b> 1.000",
    "<b>haufek</b> 200": "<b>Häuflein</b> 200",
    "<b>hauf</b> 1 000": "<b>Haufen</b> 1.000",
    "<b>hauf</b> 1 500": "<b>Haufen</b> 1.500",
    "<b>ležení</b> nepřítele": "<b>Lager</b> des Feindes",
    "<b>picovníci</b>": "<b>Fourageure</b>",
    "<b>z ležení</b> na pomoc": "<b>aus dem Lager</b> zu Hilfe",
    "<b>vaše vojsko</b>": "<b>Euer Heer</b>",
    "<b>harcovníci</b>": "<b>Plänkler</b>",
    "<b>vozy</b> a haufy": "<b>Wagen</b> und Haufen",
    "v posilcích": "als Verstärkung",
    "valný hauf": "Haupthaufen",
    "<b>Švýcaři</b> – {0}": "<b>Schweizer</b> – {0}",
    "předvoj": "Vorhut",
    "hlavní voj": "Gewalthaufen",
    "zadní voj": "Nachhut",
    "korouhev předvoje": "Fahne der Vorhut",
    "praporec sv. Adriána": "Fähnlein des hl. Adrian",
    'Výškopis © <a href="https://geoportal.cuzk.cz/" target="_blank" rel="noopener">ČÚZK</a> (DMR 5G), cesta a potok © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">přispěvatelé OpenStreetMap</a>':
      'Höhendaten © <a href="https://geoportal.cuzk.cz/" target="_blank" rel="noopener">ČÚZK</a> (DMR 5G), Weg und Bach © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap-Mitwirkende</a>',

    // popisy kroků scén (na stránce se neukazují)
    "Obě vojska jsou ještě na cestě a táhnou proti sobě ve čtyřech řadách na šíři hradby přes pole, silnici mají mezi prostředními řadami: naše od Mýta podél jihovýchodní paty Vydřiduchu, nepřítel od Rokycan. U jihozápadního konce hřbetu naše řady odbočí od silnice, stoupají na lavici nad Chejlavou a obracejí se k potoku.":
      "Beide Heere sind noch unterwegs und ziehen einander in vier Reihen in der Breite der Wagenburg über das Feld entgegen, die Straße verläuft zwischen ihren mittleren Reihen: unseres von Mýto am südöstlichen Fuß des Vydřiduch entlang, der Feind von Rokycany. Am südwestlichen Ende des Rückens biegen unsere Reihen von der Straße ab, steigen auf die Terrasse über der Chejlava und wenden sich zum Bach.",
    "„Jest-li žeby proti vám táhli, poživete jich dobře z děl; vy budete moci k nim bíti, ale oni k vám nic.“ Naše houfnice stojí nad potokem asi o 13 m výš a dostřelí asi 115 m, nepřátelské ani ne 90 m.":
      "„Wenn sie gegen Euch marschieren, empfangt sie tüchtig mit Euren Geschützen. Ihr könnt auf sie schießen, aber sie nicht auf Euch.“ Unsere Haufnitzen stehen über dem Bach etwa 13 m höher und reichen etwa 115 m weit, die feindlichen nicht einmal 90 m.",
    "Hradba se zavírá čelem k Chejlavě: řady přijely už na šíři hradby, takže jen stočí čela k sobě; přední řada stojí kousek nad srázem k potoku, tělo hradby jde do svahu a zadek stojí na rovné terase. Vozy zavírají jako ve Vozech k boji: vůz dojede se zápřahem, koně jdou na plac a vůz dotlačí jeho lidé.":
      "Die Wagenburg schließt sich mit der Stirn zur Chejlava: Die Reihen kamen schon in der Breite der Wagenburg an und schwenken nur die Spitzen zueinander; die vordere Reihe steht ein Stück oberhalb des Steilhangs zum Bach, der Körper der Wagenburg geht den Hang hinauf und das Ende steht auf einer ebenen Terrasse. Die Wagen schließen wie in Wagen zum Kampf: Ein Wagen fährt mit seinem Gespann heran, die Pferde gehen auf den Platz, und seine Leute schieben den Wagen an seinen Platz.",
    "Nepřítel táhne od Rokycan ve čtyřech řadách na šíři hradby přes pole, silnici má mezi prostředními řadami; před Chejlavou od ní odbočí a zavírá se za potokem, čelem rovnoběžně s naším čelem.":
      "Der Feind zieht von Rokycany in vier Reihen in der Breite der Wagenburg über das Feld, die Straße zwischen seinen mittleren Reihen; vor der Chejlava biegt er von ihr ab und schließt sich jenseits des Baches, mit der Stirn parallel zu unserer Stirn.",
    "Nepřítel se položil za potokem, asi 100 m od našeho čela – jeho koule padají před naše vozy do svahu nad potokem, naše do jeho hradby: tu a tam rozbijí vůz, zabijí lidi i koně.":
      "Der Feind hat sich jenseits des Baches gelagert, etwa 100 m vor unserer Stirn – seine Kugeln fallen vor unseren Wagen in den Hang über dem Bach, unsere in seine Wagenburg: Hier und da zerschlagen sie einen Wagen und töten Leute und Pferde.",
    "Nepřítel chce táhnout okolo: otevírá hradbu a řadí se za ní k pochodu. Rozbité vozy a vozy, jejichž spřežení přišla o koně, nechává stát na místě; jejich lidé se přidají k sousedním vozům. Naše houfnice střílí, dokud je v dostřelu.":
      "Der Feind will uns umgehen: Er öffnet die Wagenburg und stellt sich dahinter zum Marsch auf. Die zerschlagenen Wagen und die Wagen, deren Gespanne Pferde verloren haben, lässt er an ihrem Platz stehen; ihre Leute schließen sich den benachbarten Wagen an. Unsere Haufnitzen schießen, solange er in Reichweite ist.",
    "Nepřítel táhne se zbylými vozy kolem po druhém břehu Chejlavy, podél potoka a mimo dostřel naší hradby. Naši otevírají hradbu.":
      "Mit den übrigen Wagen zieht der Feind am anderen Ufer der Chejlava herum, den Bach entlang und außer Reichweite unserer Wagenburg. Die Unseren öffnen die Wagenburg.",
    "Nepřítel naproti nám přebrodí Chejlavu (čtyři řady vedle sebe) a zavírá se pod námi mezi úpatím a potokem, čelem rovnoběžně s naším čelem – hradba je menší o vozy, které nechal stát na prvním místě.":
      "Uns gegenüber durchwatet der Feind die Chejlava (vier Reihen nebeneinander) und schließt sich unter uns zwischen dem Hangfuß und dem Bach, mit der Stirn parallel zu unserer Stirn – die Wagenburg ist um die Wagen kleiner, die er am ersten Platz stehen ließ.",
    "„… a vy k nim budete opět moci bíti, ale oni k vám nic.“ Z hřebene stojí naše houfnice asi o 30 m výš a dostřelí asi 125 m, nepřátelské jen asi 65 m.":
      "„Wieder könnt Ihr auf sie schießen, aber sie nicht auf Euch.“ Auf dem Kamm stehen unsere Haufnitzen etwa 30 m höher und reichen etwa 125 m weit, die feindlichen nur etwa 65 m.",
    "Nepřítel se položil asi 100 m pod naším čelem – jeho koule padají do svahu pod námi, naše mu zase rozbíjejí vozy a zabíjejí lidi i koně.":
      "Der Feind hat sich etwa 100 m unter unserer Stirn gelagert – seine Kugeln fallen in den Hang unter uns, unsere zerschlagen ihm wieder Wagen und töten Leute und Pferde.",
    "Nepřítel to vzdává: otevírá hradbu a řadí se za ní k odtahu. Rozbité vozy a vozy bez koní zase nechává stát.":
      "Der Feind gibt auf: Er öffnet die Wagenburg und stellt sich dahinter zum Abzug auf. Die zerschlagenen Wagen und die Wagen ohne Pferde lässt er wieder stehen.",
    "Nepřítel odtahuje ve čtyřech řadách na šíři hradby, aby se mohl kdykoli zavřít: zpátky přes brod a podél Chejlavy k cestě na Rokycany a k Plzni. Na obou místech, kde stál, zůstaly vraky jeho vozů. Naše hradba stojí zavřená na hřebeni.":
      "Der Feind zieht in vier Reihen in der Breite der Wagenburg ab, damit er sich jederzeit schließen kann: zurück über die Furt und die Chejlava entlang zur Straße nach Rokycany und Pilsen. An beiden Stellen, wo er stand, bleiben die Wracks seiner Wagen zurück. Unsere Wagenburg steht geschlossen auf dem Kamm.",
    "„Pakli by byli vám silní, a chtěli okolo k vám, tehdy muožte hned odtáhnúti okolo toho vrchu“ – naši táhnou po lavici pod jihovýchodní stranou hřbetu k druhému vršku.":
      "„Wenn sie zahlreicher sind und Euch umgehen wollen, könnt Ihr um den Hügel herum abmarschieren“ – die Unseren ziehen auf der Terrasse unter der Südostseite des Rückens zur zweiten Kuppe.",
    "„… a též se opet položiti jako prvé okolo vrchu a krajné vozy na vrch“ – hradba se zavírá s čelem na hřebeni u druhého vršku, tělo jde dolů po jihovýchodní stráni.":
      "„… und Euch ebenso wie zuvor auf der anderen Seite des Hügels lagern, mit den Seitenwagen wieder oben“ – die Wagenburg schließt sich mit der Stirn auf dem Kamm bei der zweiten Kuppe, ihr Körper geht den südöstlichen Hang hinab.",
    "Velké vojsko táhne: dvě stě napřed s koněberci, za nimi 250 v honcích, 500 v posilcích a tisíc. Hned za každým stracencem posilců jdou dva šiky pěších, za každým stracencem tisíce tři – stracence je zakrývají. Za vojem tisíce jdou tři šiky vedle sebe, 40 děl v pěti řadách po osmi a zase tři šiky vedle sebe – celkem 16 šiků po 500. Proti nim táhnou Švýcaři ve třech šicích – po obvodu píky, uvnitř halapartny –, před nimi jejich jízda: korouhev předvoje se 400 koňmi a daleko v poli vedle ní praporec sv. Adriána se 200.":
      "Ein großes Heer marschiert: zweihundert vorweg mit den Streifreitern, hinter ihnen 250 in der Vorhut, 500 als Verstärkung und tausend. Unmittelbar hinter jeder Flankenabteilung der Verstärkung ziehen zwei Formationen des Fußvolks, hinter jeder Flankenabteilung der Tausend drei – die Flankenabteilungen decken sie. Hinter dem Haupthaufen der Tausend ziehen drei Formationen nebeneinander, 40 Geschütze in fünf Reihen zu acht und wieder drei Formationen nebeneinander – insgesamt 16 Formationen zu 500. Gegen sie ziehen die Schweizer in drei Formationen – außen Spieße, innen Hellebarden –, vor ihnen ihre Reiterei: die Fahne der Vorhut mit 400 Pferden und weit draußen im Feld neben ihr das Fähnlein des hl. Adrian mit 200.",
    "Koněberci Švýcary našli. Dvě stě – samí jízdní střelci – se rozjedou proti oběma švýcarským houfům, honci se stahují do chumlu, posilci jdou krokem za nimi. Pěší a tisíc se nezastaví – pochodují krokem dál: pěší posilců za posilci, tisíc se svými pěšími a děly rovně za nimi.":
      "Die Streifreiter haben die Schweizer gefunden. Die Zweihundert – lauter berittene Schützen – schwärmen gegen beide Schweizer Haufen aus, die Vorhut zieht sich zu einem Pulk zusammen, die Verstärkung folgt ihr im Schritt. Das Fußvolk und die Tausend halten nicht an – sie marschieren im Schritt weiter: das Fußvolk der Verstärkung hinter der Verstärkung her, die Tausend mit ihrem Fußvolk und den Geschützen geradeaus hinter ihnen.",
    "Tisíc a pěší se rozvinou: stracence tisíce z sebe udělají dva šiky střelců před křídly, valný hauf jde do linie mezi ně, pěší po obou stranách a děla do mezer mezi šiky.":
      "Die Tausend und das Fußvolk entfalten sich: die Flankenabteilungen der Tausend bilden zwei Formationen von Schützen vor den Flügeln, der Haupthaufen rückt zwischen sie in die Linie, das Fußvolk auf beiden Seiten und die Geschütze in die Lücken zwischen den Formationen.",
    "Koněberci před nimi uhýbají do stran a z kuší jim dotírají do boků: každý sám přicválá na 25–35 m – blíž to proti jízdě s kopím nejde –, vystřelí za jízdy, odcválá do bezpečí, v kroku natáhne kuši a jede znovu.":
      "Die Streifreiter weichen ihnen zu den Seiten aus und bedrängen ihre Flanken mit Armbrüsten: jeder galoppiert allein auf 25–35 m heran – näher geht es gegen Reiterei mit Lanzen nicht –, schießt aus dem Ritt, galoppiert in Sicherheit zurück, spannt im Schritt die Armbrust und reitet erneut an.",
    "Střelba šiky rozvrací: po padlých zůstávají mezery, zasažení a splašení koně vybočují a vzpínají se, sousedé uhýbají, řady se vlní, šik se rozvolňuje a protahuje.":
      "Der Beschuss bringt die Formationen in Unordnung: wo Reiter gefallen sind, bleiben Lücken, getroffene und scheuende Pferde brechen aus und bäumen sich auf, die Nachbarn weichen aus, die Reihen geraten ins Wanken, die Formation lockert sich und zieht sich in die Länge.",
    "Krajní koněberci jízdu objeli a střílejí i na pěší.":
      "Die äußersten Streifreiter haben die Reiterei umritten und schießen auch auf das Fußvolk.",
    "Pěší Švýcaři vidí, že jejich jízda prchá – zastaví se a „zavrú … v své šiky“.":
      "Die Schweizer Fußsoldaten sehen ihre Reiterei fliehen – sie bleiben stehen und schließen „ihre Fußvolk-Reihen“.",
    "Zadní voj se pak řadí proti posilcům: napřed do strany, pak šikmo dopředu – ani on na své místo do konce nedojde.":
      "Dann stellt sich die Schweizer Nachhut gegen die Verstärkung auf: zuerst zur Seite, dann schräg vorwärts – auch sie erreicht ihren Platz bis zum Ende nicht.",
    "Hlavní voj Švýcarů uviděl náš tisíc a řadí se proti němu: šikmo do strany a dopředu, naproti tisíci – stejným pomalým krokem jako předvoj, takže na své místo do konce nedojde. Cestou ho na chvíli zastavují klamné útoky kopiníků a skupiny střelců zezadu ho zpomalují.":
      "Der Schweizer Haupthaufen hat unsere Tausend erblickt und stellt sich gegen sie auf: schräg zur Seite und vorwärts, gegenüber den Tausend – im selben langsamen Schritt wie die Vorhut, sodass er seinen Platz bis zum Ende nicht erreicht. Unterwegs halten ihn die Scheinangriffe der Speerträger kurz an und die Schützengruppen von hinten bremsen ihn.",
    "Skupina dvaceti koněberců najede předvoji do týla a každý za jízdy vystřelí do zadní řady: zadní řady se otočí čelem k ní, aby nedostávaly rány do zad, a čtverec jde dál, jen pomaleji. Skupinky kopiníků se srazí, vyrazí na čtverec jako do útoku, 12–15 m před ním se otočí a odcválají: na tu chvíli čtverec zastaví, krajní zástupy na té straně se obrátí proti jízdě a sklopí píky – a hned jde zase dál krokem.":
      "Eine Gruppe von zwanzig Streifreitern reitet der Schweizer Vorhut in den Rücken und jeder schießt aus dem Ritt in die hinterste Reihe: die hinteren Reihen drehen sich ihr zu, um keine Schüsse in den Rücken zu bekommen, und das Viereck zieht weiter, nur langsamer. Kleine Gruppen von Speerträgern schließen sich zusammen, reiten wie zum Angriff auf das Viereck los, wenden 12–15 m davor und galoppieren davon: für diesen Augenblick bleibt das Viereck stehen, die äußeren Rotten auf dieser Seite wenden sich gegen die Reiter und senken die Spieße – und gleich zieht es weiter.",
    "Sevřené čtverce jdou dál proti našemu vojsku pomalým krokem, asi 0,45 m/s – všechny tři stejně: předvoj napřed, hlavní a zadní voj za ním v zástupu.":
      "Die geschlossenen Vierecke ziehen langsamen Schrittes weiter gegen unser Heer, etwa 0,45 m/s – alle drei gleich: die Vorhut voran, Haupthaufen und Nachhut in der Kolonne dahinter.",
    "Koněberci se na jízdu rozjeli – a jakmile to Švýcaři vidí, korouhev předvoje i praporec sv. Adriána hned vyrazí cvalem a vzdalují se od svých pěších: korouhev jede na honce, praporec daleko v poli kolem nich k jejich týlu.":
      "Die Streifreiter sind auf die Reiter losgeritten – und sobald die Schweizer das sehen, brechen die Fahne der Vorhut und das Fähnlein des hl. Adrian sofort im Galopp auf und entfernen sich von ihrem Fußvolk: die Fahne reitet auf unsere Vorhut los, das Fähnlein weit draußen im Feld um sie herum in ihren Rücken.",
    "Honci se sevřeli do chumlu – a hned z něj vyrazí cvalem na korouhev.":
      "Die Vorhut hat sich zum Pulk geschlossen – und greift aus ihm sofort die Fahne im Galopp an.",
    "Srážka: první řady spolu bojují ve dvojicích a hloučcích – točí se, uhýbají, přešlapují, ale drží místo. Další řady je objíždějí zleva i zprava a vpadají do boje na kraji: linie střetu se roztahuje do šířky, obě strany se snaží obklíčit protivníka. Ve srážce čelem proti čelu padne jeden z dvojice, oba se stejnou šancí – honců i Švýcarů padá zhruba stejně; kdo dostane ránu z boku nebo zezadu, padne on, útočník jen asi v jednom případě z pěti.":
      "Der Zusammenstoß: die vorderen Reihen kämpfen paarweise und in kleinen Gruppen – sie drehen sich, weichen aus, treten auf der Stelle, halten aber ihren Platz. Die folgenden Reihen umreiten sie links und rechts und greifen an den Rändern in den Kampf ein: die Kampflinie zieht sich in die Breite, beide Seiten versuchen, den Gegner zu umfassen. Beim Zusammenstoß Stirn gegen Stirn fällt einer der beiden, jeder mit der gleichen Wahrscheinlichkeit – von der Vorhut fallen etwa so viele wie von den Schweizern; wer von der Flanke oder von hinten getroffen wird, fällt selbst, der Angreifer nur etwa in einem von fünf Fällen.",
    "Praporec začal oblouk do týla honců – posilci vidí šanci vpadnout mu do boku a hned vyrazí cvalem tam, kde praporec bude. Krokem k němu nejdou, ve cvalu se jim řady rozvolní – vedle svých pěších až za nimi.":
      "Das Fähnlein hat den Bogen in den Rücken der Vorhut begonnen – die Verstärkung sieht ihre Chance, ihm in die Flanke zu fallen, und greift sofort im Galopp an, dorthin, wo das Fähnlein sein wird. Im Schritt reitet sie nicht auf es zu, im Galopp lockern sich ihre Reihen – neben dem eigenen Fußvolk erst, wenn sie es hinter sich haben.",
    "Praporec sv. Adriána vjíždí honcům do týla.":
      "Das Fähnlein des hl. Adrian reitet der Vorhut in den Rücken.",
    "Posilci mu cvalem udeří do boku: „A vy třete jedno vždy před se na jízdné, když jste již nad nimi silní.“ Při nárazu se jim šik rozpadne: první řady se s praporcem srazí a bojují, zadní je objíždějí a každý si jde pro svého Švýcara. Praporec napadený z boku není připravený – padá ve velkém, z posilců jen málokdo.":
      "Die Verstärkung fällt ihm im Galopp in die Flanke: „Greift stets zuerst die Reiter an, wenn Ihr stärker seid.“ Beim Aufprall löst sich ihre Formation auf: die vorderen Reihen prallen auf das Fähnlein und kämpfen, die hinteren reiten um sie herum, und jeder sucht sich seinen Schweizer. Das von der Flanke angegriffene Fähnlein ist nicht bereit – es fällt in großer Zahl, von der Verstärkung kaum einer.",
    "Praporec napadený z boku se brzy rozpadne. Posilci objíždějí za honci a obkličují korouhev předvoje.":
      "In der Flanke getroffen, zerfällt das Fähnlein bald. Die Verstärkung reitet hinter der Vorhut herum und umfasst die Fahne der Vorhut.",
    "Rozpadne se i korouhev předvoje: „Uzříte, že je od pěších odtržete a bohdá ztepete i polámete.“ Jednotliví jízdní prchají všemi směry. Naši je honí, doženou a srážejí zezadu: kdo prchá, není připravený – padá, z útočníků jen asi každý desátý.":
      "Auch die Fahne der Vorhut zerfällt: „Ihr werdet sehen, dass Ihr sie vom Fußvolk trennt und, so Gott will, sie schlagt und brecht.“ Einzelne Reiter fliehen in alle Richtungen. Die Unseren jagen sie, holen sie ein und hauen sie von hinten nieder: wer flieht, ist nicht bereit – er fällt, von den Angreifern nur etwa jeder zehnte.",
    "Posilci se sbírají: každý se vrací na své místo v šiku – kus jižněji, než udeřili. Jejich pěší mezitím pochodují za místo, kde budou stát stracence posilců.":
      "Die Verstärkung sammelt sich: jeder reitet zurück an seinen Platz in der Formation – ein Stück weiter südlich, als sie angegriffen hat. Unterdessen marschiert ihr Fußvolk hinter den Platz, an dem die Flankenabteilungen der Verstärkung stehen werden.",
    "Polovina koněberců a třetina honců zůstane u švýcarských pěších a obtěžuje je až do konce: koněberci ve skupinách po dvaceti najíždějí do týla šiků a každý vystřelí za jízdy z 10–15 m, honci – kopiníci – ve skupinkách po pěti až osmi dělají klamné útoky. Ostatní honci a koněberci jízdné honí, aby se znovu nesešli: prchající utíkají dál a naši za nimi, až všichni zmizí za okrajem krajiny.":
      "Die Hälfte der Streifreiter und ein Drittel der Vorhut bleiben beim Schweizer Fußvolk und bedrängen es bis zum Schluss: die Streifreiter reiten in Gruppen zu zwanzig den Formationen in den Rücken und jeder schießt aus dem Ritt auf 10–15 m, die Vorhut – Speerträger – macht in kleinen Gruppen zu fünf bis acht Scheinangriffe. Die übrige Vorhut und die übrigen Streifreiter jagen den Reitern nach, damit sie sich nicht wieder sammeln: die Fliehenden reiten weiter davon und die Unseren hinter ihnen her, bis alle hinter dem Rand der Landschaft verschwinden.",
    "Po jízdním boji se děla a šest šiků, kteří šli za vojem tisíce, oddělí a jdou plynulým obloukem šikmo k jihu – na místo mezi posilci a tisícem. Tisíc se svými šesti šiky jim uhne obloukem k severu.":
      "Nach dem Reitergefecht lösen sich die Geschütze und die sechs Formationen, die hinter dem Haupthaufen der Tausend zogen, und ziehen in einem sanften Bogen schräg nach Süden – an ihren Platz zwischen der Verstärkung und den Tausend. Die Tausend mit ihren sechs Formationen weichen ihnen in einem Bogen nach Norden aus.",
    "Všichni jsou na místě, řady se dorazí a posilci stojí zase v šiku jako na začátku. Pomalu popojdou, než k nim dojdou jejich pěší – za každý stracenec dva šiky, po obou stranách voje.":
      "Alle sind an ihrem Platz, die Reihen schließen auf, und die Verstärkung steht wieder in ihrer Formation wie am Anfang. Sie rückt langsam weiter, bis ihr Fußvolk heran ist – zwei Formationen hinter jeder Flankenabteilung, zu beiden Seiten des Haupthaufens.",
    "Po potyčce se šik posilců semkne: kdo stojí za dírou po padlém, postoupí na jeho místo, a šik je zase pravidelný. Tisíc se svými pěšími hned traverzuje k severu na své křídlo – šikmo vpřed, čelem ke Švýcarům –, aby uvolnil střed pěchotě a dělům. Jeho jižní stracenec se přitom rozvíjí do dvou řad: přední dvě řady jdou s vojem, každé další zůstanou kus za ním vedle předchozích – stracenec se za vojem rozvine jako opona.":
      "Nach dem Gefecht schließt die Verstärkung ihre Ordnung: wer hinter der Lücke eines Gefallenen steht, rückt an seinen Platz vor, und die Ordnung ist wieder regelmäßig. Die Tausend mit ihrem Fußvolk traversiert sogleich nach Norden auf ihren Flügel – schräg vorwärts, mit der Front zu den Schweizern –, um die Mitte für Fußvolk und Geschütze freizumachen. Ihre südliche Flankenabteilung entfaltet sich dabei in zwei Reihen: die beiden vorderen Reihen ziehen mit dem Haupthaufen, jedes weitere Paar bleibt ein Stück hinter ihm neben den vorigen – die Flankenabteilung entfaltet sich hinter dem Haupthaufen wie ein Vorhang.",
    "Vnější stracence – jižní u posilců a severní u tisíce – vyrazí proti Švýcarům: rozvolní se, klusem vyjedou ven kolem kraje fronty (před její čelo ne) a cvalem za šik na své straně – jižní za zadní voj, severní za hlavní. Jejich pěší zpomalí, nechají voj přejít a za ním přejdou na jeho vnitřní stranu – jdou za děla.":
      "Die äußeren Flankenabteilungen – die südliche der Verstärkung und die nördliche der Tausend – brechen gegen die Schweizer auf: sie lockern sich, traben um den Rand der Front hinaus (nie vor ihre Spitze) und galoppieren hinter die Schweizer Formation auf ihrer Seite – die südliche hinter die Nachhut, die nördliche hinter den Haupthaufen. Ihr Fußvolk wird langsamer, lässt den Haupthaufen vorbeiziehen und wechselt hinter ihm auf seine Innenseite – es geht hinter die Geschütze.",
    "Střelci vnějších stracenců střílejí ve skupinách po dvaceti zezadu jako koněberci – na voj na své straně a do výpadu clony i na předvoj. U každého šiku najíždějí nejvýš dvě skupiny najednou, ostatní čekají stranou z dostřelu a střídají se: skupina najede do týla, každý vystřelí za jízdy z 10–15 m, odcválá zpátky a nabije.":
      "Die Schützen der äußeren Flankenabteilungen schießen wie die Streifreiter in Gruppen zu zwanzig von hinten – auf den Haufen auf ihrer Seite und bis zum Ausfall des Schirms auch auf die Vorhut. An jeder Formation reiten höchstens zwei Gruppen zugleich an, die anderen warten seitlich außer Schussweite und wechseln sich ab: die Gruppe reitet in den Rücken, jeder schießt aus dem Ritt auf 10–15 m, galoppiert zurück und spannt.",
    "Pěší posilců došli a stracence je zase zakrývají. Posilci s nimi hned traverzují daleko k jihu na své křídlo – ještě dál než tisíc k severu, aby se mezi ně vešla řada děl. Jejich severní stracenec se přitom rozvíjí do dvou řad: přední dvě řady jdou s vojem, každé další zůstanou kus za ním vedle předchozích.":
      "Das Fußvolk der Verstärkung ist heran, und die Flankenabteilungen decken es wieder. Mit ihm traversiert die Verstärkung sogleich weit nach Süden auf ihren Flügel – noch weiter als die Tausend nach Norden, damit die Reihe der Geschütze zwischen sie passt. Ihre nördliche Flankenabteilung entfaltet sich dabei in zwei Reihen: die beiden vorderen Reihen ziehen mit dem Haupthaufen, jedes weitere Paar bleibt ein Stück hinter ihm neben den vorigen.",
    "Vnitřní pěší se rozestavují hned se stracenci: každý šik jde do svého pruhu za budoucí řadou děl – na jih pěší posilců a jižní šik z konce kolony, na sever pěší tisíce – a mezi sebou nechávají průjezdy, kudy projede dělo se spřežením. Tři přední šiky kolony jdou doprostřed, dva zadní za děla hned vedle nich, po jednom na každou stranu – naproti bokům předvoje. Děla jdou v osmi zástupech po pěti, každý zástup do pruhu svého průjezdu.":
      "Das innere Fußvolk stellt sich sofort auf, zugleich mit den Flankenabteilungen: jede Formation zieht in ihre eigene Gasse hinter der künftigen Geschützreihe – nach Süden das Fußvolk der Verstärkung und die südliche Formation vom Ende der Kolonne, nach Norden das Fußvolk der Tausend – und zwischen ihnen bleiben Durchfahrten, breit genug für ein Geschütz mit Gespann. Die drei vorderen Formationen der Kolonne gehen in die Mitte, die zwei hinteren hinter die Geschütze gleich neben ihnen, je eine auf jeder Seite – gegenüber den Flanken der Vorhut. Die Geschütze ziehen in acht Reihen zu fünft, jede Reihe in die Gasse ihrer Durchfahrt.",
    "Zástupy děl projíždějí průjezdy mezi šiky a za nimi se rozjíždějí na svá místa v řadě – napřed ta, která mají nejdál, střídavě na obě strany. Šiky za děly dojdou do řady za nimi, tři šiky naproti předvoji stojí uprostřed řady děl.":
      "Die Geschützreihen fahren durch die Durchfahrten zwischen den Formationen und verteilen sich dahinter auf ihre Plätze in der Reihe – zuerst die mit dem weitesten Weg, abwechselnd nach beiden Seiten. Die Formationen hinter den Geschützen rücken in eine Linie hinter ihnen; die drei Formationen gegenüber der Vorhut stehen in der Mitte der Geschützreihe.",
    "Clona je hotová: dvě řady střelců na koních od voje posilců k voji tisíce. Je širší než dřív – druhá řada stojí proti mezerám první a obě zakrývají celou řadu děl.":
      "Der Schirm steht: zwei Reihen berittener Schützen vom Haupthaufen der Verstärkung bis zum Haupthaufen der Tausend. Er ist breiter als zuvor – die zweite Reihe steht vor den Lücken der ersten, und zusammen decken sie die ganze Reihe der Geschütze.",
    "Vojsko stojí asi 300 m před švýcarským předvojem – z dostřelu děl. Od jihu voj posilců, clona dvou řad střelců na koních a voj tisíce. Za clonou naproti švýcarskému předvoji tři šiky pěších vedle sebe, po jejich stranách po 20 dělech v řadě, za děly šiky s průjezdy mezi sebou. Koně se od děl vypřahají a mezerami couvnou za děla. Obsluha – čtyři muži u každého děla – počká, až se dělo otočí, a postaví se po dvou z každé strany vedle lafety a šikmo za ní, mimo dráhu zpětného rázu. Clona zatím stojí před vojskem jako opona.":
      "Das Heer steht etwa 300 m vor der Schweizer Vorhut – außer Reichweite der Geschütze. Von Süden der Haupthaufen der Verstärkung, ein Schirm aus zwei Reihen berittener Schützen und der Haupthaufen der Tausend. Hinter dem Schirm, gegenüber der Schweizer Vorhut, drei Formationen des Fußvolks nebeneinander, zu beiden Seiten je 20 Geschütze in einer Reihe, hinter den Geschützen Formationen mit Durchfahrten dazwischen. Die Pferde werden von den Geschützen abgespannt und weichen durch die Lücken hinter die Geschütze zurück. Die Bedienung – vier Mann an jedem Geschütz – wartet, bis das Geschütz gewendet ist, und stellt sich dann zu zweit auf jeder Seite neben die Lafette und schräg dahinter, außerhalb der Rücklaufbahn. Der Schirm steht vorerst wie ein Vorhang vor dem Heer.",
    "Za clonou je všechno zformované: děla vypřažená a natočená, koně odvedení průjezdy za šiky a šiky za děly těsně za děly. Teprve teď clona vyjede – obě řady naráz – cvalem přes pole k švýcarskému předvoji a cestou se rozvine: každá polovina do dvou širokých řad kolem své půlky předvoje, po celé šíři čela i po celé délce boku. Jezdci u čela jedou rovně, jezdci u boku se stočí jako kolo kolem společného středu a najedou na bok kolmo. Každý jede na své místo v řadě; kdo to má blíž, jede pomaleji, ať řada drží.":
      "Hinter dem Schirm ist alles aufgestellt: die Geschütze abgespannt und gerichtet, die Pferde durch die Durchfahrten hinter die Formationen geführt und die Formationen hinter den Geschützen dicht hinter den Geschützen. Erst jetzt reitet der Schirm aus – beide Reihen zugleich – im Galopp über das Feld auf die Schweizer Vorhut zu und entfaltet sich unterwegs: jede Hälfte zu zwei breiten Reihen um ihre Hälfte der Vorhut, über die ganze Breite der Front und die ganze Länge der Flanke. Die Reiter vor der Front reiten geradeaus, die an der Flanke schwenken wie ein Rad um einen gemeinsamen Mittelpunkt und reiten die Flanke senkrecht an. Jeder reitet an seinen Platz in der Reihe; wer es näher hat, reitet langsamer, damit die Reihe hält.",
    "Vozatajové odvádějí vypřažená spřežení zpátky průjezdem, kterým jejich dělo přijelo: kus rovně dozadu, uličkou před šiky ke středu průjezdu a průjezdem za šiky, kde zůstanou stát v zástupu. Prostředkem nikdo nejde – šikům za děly nikdo nestojí v ráně.":
      "Die Fuhrknechte führen die abgespannten Gespanne durch die Durchfahrt zurück, durch die ihr Geschütz gekommen ist: ein Stück gerade zurück, durch die Gasse vor den Formationen zur Mitte der Durchfahrt und durch sie hinter die Formationen, wo sie hintereinander stehen bleiben. Durch die Mitte geht niemand – niemand steht den Formationen hinter den Geschützen in der Schusslinie.",
    "Celá clona je naráz na svých místech: přední řada 17 m od krajních mužů předvoje, zadní 25 m, sousedé v řadě střídavě o kus hlouběji – zadní řada střílí mezerami přední. Za jízdy vystřelí všichni naráz, každý na muže v čele nebo v boku přímo před sebou. Hned se obrátí ke svému kraji – od čela k rohu, od boku k týlu –, odjedou ven a obloukem šikmo zpátky k nám, mimo dráhy děl, a dál do boku nabíjet.":
      "Der ganze Schirm ist zugleich an seinen Plätzen: die vordere Reihe 17 m von den äußersten Männern der Vorhut, die hintere 25 m, Nachbarn in der Reihe abwechselnd ein Stück tiefer – die hintere Reihe schießt durch die Lücken der vorderen. Alle schießen im Ritt im selben Augenblick, jeder auf einen Mann in der Front oder in der Flanke gerade vor sich. Sofort wenden sie zu ihrem eigenen Ende – von der Front zur Ecke, von der Flanke zur Rückseite –, reiten hinaus und im Bogen schräg zu uns zurück, außerhalb der Schussbahnen der Geschütze, und weiter in die Flanke zum Nachladen.",
    "Clona odcválá do boku – jižní polovina za jižní kraj fronty, severní za severní, z dosahu palby děl. Tam krokem natáhne kuši.":
      "Der Schirm galoppiert in die Flanke – die südliche Hälfte über das südliche Ende der Front hinaus, die nördliche über das nördliche, aus der Schusslinie der Geschütze. Dort spannen die Schützen im Schritt die Armbrust.",
    "Kdo z clony nabil, přidá se ke skupině na své straně a jede s ní hned na nejbližší Švýcary, kam nestřílejí děla – do týla hlavního nebo zadního voje. Předvoj nechává dělům.":
      "Wer im Schirm gespannt hat, schließt sich der Gruppe auf seiner Seite an und reitet mit ihr sofort auf die nächsten Schweizer, wohin die Geschütze nicht schießen – in den Rücken des Haupthaufens oder der Nachhut. Die Vorhut überlässt er den Geschützen.",
    "„A potom s pěšími naložíte, jakž sami chcete, svezúce děla na ně.“ Vypřažená děla, otočená ústím na švýcarský předvoj, střílejí, jakmile ho mají na dostřel – asi 260 m – a volnou dráhu: dokud koule letí, není v ose výstřelu nikdo z našich, ani jezdec clony, který odjíždí. Každé míří na střed čtverce, jen s malým rozptylem – koule vletí do čtverce a letí jím napříč ke středu. Pak střílejí a nabíjejí pořád dokola. Do hustého čtverce koule skoro vždy trefí – i na 260 m devět ran z deseti, blíž ještě víc – a proletí několika řadami: srazí tři až šest mužů v čáře za sebou.":
      "„Dann richtet die Geschütze auf das Fußvolk und verfahrt mit ihm, wie Ihr wollt.“ Die abgespannten Geschütze, mit der Mündung zur Schweizer Vorhut gedreht, schießen, sobald sie sie in Reichweite haben – etwa 260 m – und ihre Bahn frei ist: solange die Kugel fliegt, ist keiner der Unseren in ihrer Schusslinie, auch kein Reiter des Schirms, der abzieht. Jedes zielt auf die Mitte des Vierecks, nur mit kleiner Streuung – die Kugel fliegt ins Viereck und quer hindurch auf seine Mitte zu. Danach schießen und laden sie immer wieder. Eine Kugel trifft das dichte Viereck fast immer – selbst auf 260 m neun Schüsse von zehn, näher noch mehr – und sie fliegt durch mehrere Reihen: sie reißt drei bis sechs Männer in einer Linie hintereinander nieder.",
    "Za děly stojí osm šiků s průjezdy mezi sebou: hned vedle tří šiků naproti předvoji po jednom šiku z konce kolony – naproti bokům předvoje –, dál na jihu jižní šik z konce kolony a vnitřní pěší posilců, na severu vnitřní pěší tisíce. Vnější pěší zůstávají po bocích své jízdy. Jakmile šikům za děly odejdou zpředu poslední koně, postoupí až těsně za děla – místo pro obsluhu a zpětný ráz nechají.":
      "Hinter den Geschützen stehen acht Formationen mit Durchfahrten dazwischen: gleich neben den drei Formationen gegenüber der Vorhut je eine Formation vom Ende der Kolonne auf jeder Seite – gegenüber den Flanken der Vorhut –, weiter außen im Süden die südliche Formation vom Ende der Kolonne und das innere Fußvolk der Verstärkung, im Norden das innere Fußvolk der Tausend. Das äußere Fußvolk bleibt an den Flanken seiner Reiterei. Sobald die letzten Pferde den Raum vor den Formationen hinter den Geschützen verlassen haben, rücken diese bis dicht hinter die Geschütze vor – Platz für die Bedienung und den Rückstoß lassen sie frei.",
    "Clona předvoj zpředu i z boků zasypala šipkami – vyprovokovaný předvoj vyrazí do útoku na naše vojsko, i když je zatím z dostřelu děl, a clona mu uhne z cesty. Než se rozběhne, sevře se: krokem vpřed se srovná do pravidelného čtverce – užšího a mělčího než předtím, každá řada plná, bez děr – a padlé ze svých řad přitom překračuje. Tři šiky naproti mu vyjdou krokem 15 m vstříc, před řadu děl: až se o ně zasekne, budou ho mít děla z obou stran z boku.":
      "Der Schirm hat von vorn und von beiden Flanken in die Vorhut geschossen – herausgefordert geht die Vorhut zum Angriff auf unser Heer über, obwohl sie noch außer Reichweite der Geschütze ist, und der Schirm weicht ihr aus. Bevor sie anläuft, schließt sie sich zusammen: im Schritt vorwärts ordnet sie sich zu einem regelmäßigen Viereck – schmaler und flacher als vorher, jede Reihe voll, ohne Lücken – und steigt dabei über ihre eigenen Gefallenen. Die drei Formationen gegenüber gehen ihr im Schritt 15 m entgegen, vor die Geschützreihe: bleibt sie an ihnen hängen, haben die Geschütze beider Seiten sie in der Flanke.",
    "Sevřený čtverec se rozběhne proti třem šikům naproti a drží tvar, pět předních řad sklopí píky: přes padlé překračuje, nikdo nezůstává pozadu. Jakmile je na dostřel, děla střílejí na jeho střed – čím je blíž, tím ničivěji: pod 30 m srazí koule až dvakrát víc mužů; kde koule někoho srazí, zadní za ním postoupí na jeho místo. Dělo, kterému by rána na střed šla těsně kolem našich šiků, jezdců nebo sousedních děl, zamíří na nejbližší místo vedle středu, kam má volno.":
      "Das geschlossene Viereck läuft gegen die drei Formationen gegenüber an und hält seine Form, die fünf vorderen Reihen fällen die Spieße: es steigt über die Gefallenen, niemand bleibt zurück. Sobald es in Reichweite ist, schießen die Geschütze auf seine Mitte – je näher es kommt, desto verheerender: unter 30 m reißt eine Kugel bis zu doppelt so viele Männer nieder; wo eine Kugel einen Mann niederreißt, rückt der Hintermann an seinen Platz nach. Ein Geschütz, dessen Schuss auf die Mitte dicht an unseren Formationen, Reitern oder den Nachbargeschützen vorbeiginge, zielt auf die nächste Stelle neben der Mitte, wo seine Bahn frei ist.",
    "Předvoj je asi 50 m od tří šiků naproti – salva: všichni střelci z ručnic za pavézami, kdo ho mají volně v ráně, vystřelí naráz – tři šiky naproti i šiky za děly, ti přes děla a šikmo na jeho boky – a podél celé řady se zakouří. Do hustého čtverce se skoro nemíjí: kdo netrefí muže, na kterého mířil, trefí jiného za ním – na 50 m srazí asi sedm ran z deseti, blíž víc – a v čele předvoje padne najednou celá vrstva. Zasažený padne, kde stojí, a zadní ho překročí. Ručnice v haufech by střílely mezerou mezi svými, ale žádnou nemají: stojí rameno na rameni, řada těsně za řadou – a přes hlavy svých se nestřílí.":
      "Die Vorhut ist etwa 50 m von den drei Formationen gegenüber entfernt – eine Salve: alle Handbüchsenschützen hinter den Pavesen, die sie frei in der Schusslinie haben, feuern zugleich – die drei Formationen gegenüber und die Formationen hinter den Geschützen, diese über die Geschütze und schräg auf ihre Flanken – und entlang der ganzen Reihe steigt Rauch auf. Ins dichte Viereck geht kaum ein Schuss fehl: wer den Mann, auf den er zielte, verfehlt, trifft einen anderen hinter ihm – auf 50 m reißen etwa sieben Schüsse von zehn einen Mann nieder, näher noch mehr – und an der Front der Vorhut fällt auf einmal eine ganze Schicht. Wer getroffen ist, fällt, wo er steht, und die Hinteren steigen über ihn. Die Handbüchsen in den Haufen würden durch eine Lücke zwischen den eigenen Leuten schießen, doch es gibt keine: sie stehen Schulter an Schulter, Reihe dicht hinter Reihe – und über die Köpfe der eigenen Leute wird nicht geschossen.",
    "Střelci mezitím nabili – ručnice trvá asi 30–40 s – a střílejí znovu, každý zvlášť, jakmile má nabito a předvoj volně v ráně: tři šiky naproti zblízka, šiky za děly přes děla, i šikmo. Do hustého čtverce se dál skoro nemíjí; v tlačenici, kde zasažený nemá kam padnout, sklesne k zemi a muž za ním mu vkročí na místo. Kdo v salvě ránu neměl, vystřelí, jakmile ji má.":
      "Inzwischen haben die Schützen nachgeladen – eine Handbüchse braucht etwa 30–40 s – und schießen wieder, jeder für sich, sobald er geladen und die Vorhut frei in der Schusslinie hat: die drei Formationen gegenüber aus nächster Nähe, die Formationen hinter den Geschützen über die Geschütze, auch schräg. Ins dichte Viereck geht weiterhin kaum ein Schuss fehl; im Gedränge, wo der Getroffene keinen Platz zum Fallen hat, sinkt er zu Boden und der Mann hinter ihm tritt an seine Stelle. Wer bei der Salve keinen freien Schuss hatte, schießt, sobald er einen hat.",
    "Předvoj narazí do tří šiků před řadou děl a tlačí se s nimi: přední řady proti sobě, zadní se natlačí za ně a šiky se dají o kus zatlačit. Zaseknutý předvoj mají děla z obou stran z boku: ke středu by koule šla přes naše šiky, a tak každé, jakmile nabije, míří na nejbližší místo ke středu, kam koule nejde těsně kolem našich šiků ani sousedních děl – do boku. Střelci za pavézami střílejí dál zblízka.":
      "Die Vorhut prallt vor der Geschützreihe auf die drei Formationen, und sie drängen gegeneinander: die vorderen Reihen gegeneinander, die hinteren drängen nach, und die Formationen werden ein Stück zurückgeschoben. Die festgefahrene Vorhut haben die Geschütze beider Seiten in der Flanke: zur Mitte flöge die Kugel durch unsere Formationen, also zielt jedes, sobald es geladen hat, auf die Stelle, die der Mitte am nächsten liegt und an der die Kugel nicht dicht an unseren Formationen oder den Nachbargeschützen vorbeifliegt – in die Flanke. Die Schützen hinter den Pavesen schießen aus nächster Nähe weiter.",
    "Tady scéna zatím končí.":
      "Hier endet die Szene vorerst.",
    "Předvoj ztratil přes 30 % mužů – a každá jednotka, jejíž ztráty přesáhnou 30 %, se dá na ústup. Než rozkaz projde čtvercem, běží ještě kus, pak zabrzdí; kdo to nestihne před našimi šiky, ještě narazí a z tlačenice se odlepí až po chvíli.":
      "Die Vorhut hat über 30 % ihrer Männer verloren – und jede Einheit, deren Verluste 30 % übersteigen, tritt den Rückzug an. Bis der Befehl durch das Viereck geht, läuft es noch ein Stück, dann bremst es; wer es vor unseren Formationen nicht mehr schafft, prallt noch auf sie und löst sich erst nach einer Weile aus dem Gedränge.",
    "Předvoj ustupuje spořádaně ve formě: všichni se otočí ke své straně a celý čtverec jde krokem zpátky, přes své padlé překračuje. Vnitřní děla i střelci za pavézami ho bijí dál, dokud ho mají na dostřel. Krajní čtverce zatím běží na naše houfy a vnější děla do nich střílejí, kam dostřelí.":
      "Die Vorhut zieht sich geordnet in Formation zurück: alle wenden sich ihrer eigenen Seite zu, und das ganze Viereck geht im Schritt zurück und steigt über seine Gefallenen. Die inneren Geschütze und die Schützen hinter den Pavesen treffen es weiter, solange es in Schussweite ist. Die äußeren Vierecke laufen derweil auf unsere Reiterhaufen zu, und die äußeren Geschütze feuern in sie, soweit sie reichen.",
    "Hlavní a zadní voj vidí, že se předvoj žene do útoku, a vrhnou se také – každý během rovnou na houf, proti kterému se řadil: hlavní voj na tisíc, zadní na posilce. Naše houfy stojí na svých místech; vnější děla střílejí na krajní čtverce, jakmile je mají na dostřel.":
      "Haupthaufen und Nachhut der Schweizer sehen die Vorhut zum Angriff stürmen und stürmen ebenfalls – jeder im Lauf geradewegs auf den Reiterhaufen, gegen den er sich aufgestellt hat: der Haupthaufen auf die Tausend, die Nachhut auf die Verstärkung. Unsere Reiterhaufen bleiben an ihren Plätzen stehen; die äußeren Geschütze feuern auf die äußeren Vierecke, sobald sie sie in Reichweite haben.",
    "Hlavní voj doběhl až těsně k tisíci – asi 10 m před jeho čelo – a zastavil: tady by narazil. Srážku scéna zatím neukazuje.":
      "Der Haupthaufen ist bis dicht an die Tausend herangelaufen – etwa 10 m vor ihre Front – und hält an: hier würde er aufprallen. Den Zusammenstoß zeigt die Szene noch nicht.",
    "Zadní voj doběhl až těsně k posilcům – asi 10 m před jejich čelo – a zastavil: tady by narazil. Tady scéna zatím končí.":
      "Die Nachhut ist bis dicht an die Verstärkung herangelaufen – etwa 10 m vor ihre Front – und hält an: hier würde sie aufprallen. Hier endet die Szene vorerst.",
    "Jakmile se krajní čtverce vrhnou, vyrazí proti nim naše houfy – tisíc proti hlavnímu voji, posilci proti zadnímu –, aby je udržely daleko od pěchoty a děl: každý jede jako proud – jezdec za jezdcem po stopě čela, každý na svém místě v řadě – a stočí se na čáru podél boku svého čtverce. Vnější děla střílejí na krajní čtverce, jakmile je mají na dostřel.":
      "Sobald die äußeren Vierecke losstürmen, reiten unsere Reiterhaufen gegen sie los – die Tausend gegen den Haupthaufen, die Verstärkung gegen die Nachhut –, um sie fern von Fußvolk und Geschützen festzuhalten: jeder reitet als Strom – Reiter hinter Reiter in der Spur seiner Spitze, jeder an seinem Platz in der Reihe – und schwenkt auf eine Linie entlang der Flanke seines Vierecks. Die äußeren Geschütze feuern auf die äußeren Vierecke, sobald sie sie in Schussweite haben.",
    "Tisíc projíždí hlavnímu voji podél boku na dotek a vnitřní řada se s krajními muži sráží. Čtverec jde a jeho krajní zástupy k jízdě nemíří: každý jezdec srazí jednoho až tři muže, kůň padne jen asi v jednom případě z pěti. Za chvíli čtverec zastaví, krajní zástupy se obrátí proti jízdě a sklopí píky – zbytek houfu do nich už nenajíždí: uhne a projede kolem jen klamně, 15 m od nich. Posilci totéž dělají zadnímu voji.":
      "Die Tausend reiten auf Tuchfühlung an der Flanke des Schweizer Haupthaufens entlang, und ihre innere Reihe prallt auf die äußersten Männer. Das Viereck ist im Marsch und seine äußeren Rotten sind den Reitern nicht zugewandt: jeder Reiter haut ein bis drei Mann nieder, ein Pferd fällt nur etwa in einem von fünf Fällen. Bald bleibt das Viereck stehen, die äußeren Rotten wenden sich gegen die Reiter und senken die Spieße – der Rest des Haufens reitet nicht mehr hinein: er schwenkt ab und zieht nur zum Schein vorbei, 15 m davon entfernt. Die Verstärkung tut dasselbe mit der Schweizer Nachhut.",
    "Posilci dojeli zadní voj ještě na cestě a projíždějí mu podél boku: dokud jde, srazí každý jednoho až tři muže; jakmile zastaví a bok sklopí píky, uhnou a jedou kolem jen klamně.":
      "Die Verstärkung hat die Schweizer Nachhut noch im Marsch eingeholt und reitet an ihrer Flanke entlang: solange sie marschiert, haut jeder ein bis drei Mann nieder; sobald sie stehen bleibt und die Flanke die Spieße senkt, schwenken sie ab und ziehen nur zum Schein vorbei.",
    "Krajní čtverce stojí. Houfy kolem nich krouží ve smyčkách a podél boku se sklopenými píkami projíždějí jen klamně. Když je chvíli žádná jízda nablízku, čtverec zkusí jít dál k našemu vojsku – houf si najetí načasuje, zastihne ho v pohybu a udeří mu do boku, kde píky sklopené nejsou. Čtverec zase zastaví, houf uhne a krouží dál.":
      "Die äußeren Vierecke stehen. Die Reiterhaufen umkreisen sie in Schleifen und ziehen an der Flanke mit gesenkten Spießen nur zum Schein vorbei. Ist eine Weile keine Reiterei in der Nähe, versucht ein Viereck, gegen unser Heer weiterzuziehen – der Haufen passt den Anritt ab, erwischt es im Marsch und stößt in die Flanke, wo die Spieße nicht gesenkt sind. Das Viereck bleibt wieder stehen, der Haufen schwenkt ab und kreist weiter.",
  },
};
