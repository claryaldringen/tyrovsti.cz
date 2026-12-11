# Vlčkův řád – „A tak má napraveno vojsko býti“ (návrh)

## Proč

Martin chce na stránce Vlčkova řádu zobrazit i odstavec o haufech u vozů. Má to být další odstavec na téže stránce, ne nová scéna. Vozy, řady a plac se půjčí z Vlčkova Heerzugu. Výsledek se bude dál ladit.

## Pramen (Erben, Naučení ku králi Vladislavovi)

> Ty dva haufy poslední nebo i tři aby opeřil pěšími oděnými a pavézníky i těmi sudličníky a cepníky, a mezi ně s ručnicemi. A ti haufové tři ať stojí pohotově u vozích na placu, a z vozuo jich nevypúštěli, leč by toho potřeba kázala. Jeden z těch aby byl napřed vozuov vuokřídlí, a jeden z zadu vuokřídlí, a ten a najvětší u vozich v prostředku na placu. A ostatek pěších v krajních vozích s obú stran vojska, a na každém krajním voze ať jsú dvě hákovnice; a napřed před okřídlím ať jest najméň 10 haufnic, a 10 harcovnic, a nazad vojska rovně též; a na bociech vojska vně po několiko haufnicích, aby je zvláště vozili, kdeby potřebí bylo, a zvláště proti Turkóm. A tak má napraveno vojsko býti.

„Opeřiti“ podle Staročeského slovníku znamená pobít nebo pokrýt něco něčím ochranným, tedy zajistit a krýt. U Vlčka je to doloženo právě tímto místem.

## Co se postaví

- **Odstavec na stránce Vlčkova řádu.** Na stránce `/animace/vlckuv-rad` přibude tlačítko „Haufy u vozů“ s adresou `?jezdcu=vozy`. V článku přibude odkaz „ukázka“ za větou „A tak má napraveno vojsko býti“, v originálu i v překladu.
- **Vozy** jsou jako ve Vlčkově Heerzugu.
  - Čtyři řady po 180, 120, 120 a 180 vozech. Krajní řady o 30 vozů přesahují vpředu (okřídlí) i vzadu.
  - Krajní vozy jsou bedněné, prostřední vyplétané. Vozka je u každého vozu.
- **Tři haufy jízdy** jsou poslední tři šiky z výčtu (6000, 7000 a 8000), postavené funkcí `postavSik` z `rad.js` i s vůdci a korouhvemi.
  - **Rozmístění:** 8000 (valný hauf) stojí uprostřed placu mezi prostředními řadami. 7000 stojí vpředu v okřídlí, protože Vlček dává českou korouhev 7000 „před valným haufem“. 6000 stojí vzadu v okřídlí.
  - Každý hauf je ve svém úseku vycentrovaný (odhad).
- **Opeření:** pěší stojí kolem každého haufu po celém obvodu v jedné řadě, 2,5 m od haufu, rozestup 1,2 m (odhad).
  - Pořadí v řadě se opakuje: pavézník, sudličník, pavézník, sudličník, ručničář. Ručničáři jsou „mezi ně“, poměr je odhad.
  - Pavézník je pochodová varianta s pavézou u levého boku.
- **Pěší „v krajních vozích“:** houfce 16–20 mužů podle vzorů z Heerzugu, jen u krajních vozů. U prostředních vozů pěší nejsou, odstavec o nich nemluví.
- **Rozestup řad:** Vlček ho neuvádí („aby nevedli úzce ani široce“).
  - Prostřední řady jsou tak daleko od sebe, aby se mezi ně vešel valný hauf i s opeřením a 10 m volna na každé straně.
  - Krajní řady jsou 12 m vně od prostředních, jako v Heerzugu.
- **Pohyb:** vojsko táhne jako ostatní šiky na stránce. Vlček: „lečby nepřátelé tu hned byli, tehdy ať táhnú, jak se k bitvě šikují“.

## Co zatím chybí (uvede se v poznámkách na stránce)

- Modely: pěší oděnci, cepníci, hákovnice (dvě na každém krajním voze), haufnice a harcovnice (nejméně 10 + 10 vpředu, stejně vzadu, několik haufnic na bocích).
- Každý se doplní podle vlastního vzoru. Do té doby ve scéně nejsou a na stránce jsou uvedené jako chybějící.

## Mimo rozsah

- Velitelé řad, kopáči, psi a 200 jezdců z Heerzugu: odstavec je nezmiňuje.
- Stání na místě: chodící modely by zamrzly v kroku.
- Mobil se neladí.

## Přístupy

1. **Nový režim na stránce Vlčkova řádu, který si půjčí vozy z Heerzugu (zvoleno, Martin).** Vozy, zápřahy a pěší se načtou až při volbě odstavce, výchozí stránka se nezpomalí.
2. Rozšířit Vlčkův Heerzug o tento odstavec – zamítnuto, Martin chce všechno na jedné stránce.
3. Upravit `postavVojsko` z `vojsko.js` přepínači – zamítnuto. Změnilo by se pořadí náhodných čísel a tím vzhled nasazeného Heerzugu. Řady vozů se proto staví v novém modulu, se stejnými vzory a šablonami.

## Technicky

- Nový `public/animace/vlckuv-rad/napraveni.js` (čistý JS) exportuje:
  - `VOZY = "vozy"`, `NAPRAVENI` (citát a poznámky) a konstanty;
  - `postavNapraveni({ rozvrh, sablonyVozu, jezdci, pesi }, seed)`, která vrací `{ kusy, jednotky, pocty, oddily, haufy, rady, obrys }`.
- `rad.js`: `sikPro("vozy")` vrací `NAPRAVENI`.
- `index.html`:
  - při první volbě odstavce donačte šablony a modely vozů a pěších a připraví je v Davu;
  - popisky: tři haufy a čtyři řady;
  - pohledy podle `stavba.obrys`;
  - stavový řádek s počty vozů, pěších a jezdců.
