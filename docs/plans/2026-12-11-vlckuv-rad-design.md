# Vlčkův řád – šikování jízdy podle počtu (návrh)

Schváleno Martinem 2026-12-11 („Ano, postav to a pak to budeme ladit“).

## Záměr

Samostatná stránka `/animace/vlckuv-rad` (původně `/vlckuv-rad`, 2026-12-11 přesunuto do `/animace` kvůli možné kolizi se starší adresou) na hraní s Vlčkovým šikováním jízdy z Naučení ku králi Vladislavovi
(„Takto máš šikovati jízdné, pěší i vozy“). V ovládání jsou tlačítka s počty jezdců. Po kliknutí se ve scéně
objeví jezdci sešikovaní tak, jak to Vlček pro daný počet popisuje. Potom se bude ladit podle textu.

## Co Vlček dává

Vlček popisuje 18 šiků: 100, 200 … 1000 po stovkách, pak 1500, 2000, 3000 … 8000 („summa 40.000 koní“).

- Od 200 výš má každý šik voj (hauf) a dvoje stracence (krajní oddíly) a ke každému napíše
  „N na špici, M za nimi, po K v šiku“. U 200, 300, 400 a 1000 jsou stracence nestejné.
- 100 je jiný: 20 v honcích, 30 v posilcích, 50 v haufci. V haufci jsou 2 kopiníci na špici, za nimi 3, pak po 4
  a s každé strany 2 střelci „v stracencích“.
- Vůdci: „každý haufec ať jeden vede“. Od 900 vedou voj dva, od 6000 tři a stracence po dvou.
- Korouhve od 1000 výš: hejtmanova (1000), pána, který začíná bitvu (1500), knížectví (2000),
  bosenského krále (3000), hončí (4000), slezská (5000), moravská (6000), česká (7000), uherská (8000).
- Mezery a chyby v textu:
  - u 200 chybí tvar voje (celé „na špici, za nimi, po“), u 300 tvar druhých stracenců;
  - u 1000 a 1500 chybí řada „za nimi“;
  - u 2000 má voj jen „na špici 14, za nimi po 16“;
  - 500 dává 510 (80 + 80 + 350);
  - 7000 dává 6000 (2 × 1500 + 3000; překladatel má za to, že voj má mít 4000).

## Postup

Jediný rozumný: stejný engine jako Vlčkův Heerzug (`/vlckuv-heerzug/dav.js` – instancování, zapečené animace,
LOD) a modely jezdců a koní z `/heerzug`. Jiná knihovna nebo vlastní renderer by jen opakovaly hotovou práci.

## Návrh

- Nová složka `public/vlckuv-rad/`:
  - `rad.js`: čistý JS, data šiků přepsaná z originálu (Erben) a stavba jezdců, ověřitelná v Node;
  - `index.html`: stránka ve stylu Heerzugu.
  - `dav.js` a `krajina.js` se importují z `/vlckuv-heerzug/`.
- `dav.postav()` jde volat opakovaně: staré instance uklidí. Modely se připraví jednou při načtení, tlačítko
  šik jen postaví znovu.
- Tlačítka pro všech 18 počtů, `?jezdcu=300` nebo `#300` otevře rovnou daný šik.
- Geometrie:
  - řada má 1,7 m mezi jezdci a 3,2 m mezi řadami (jako jízda ve Vlčkově Heerzugu);
  - řady jsou na střed;
  - stracence jdou po stranách voje s mezerou 4 m a špice mají zarovnané se špicí voje („vedle špice“);
  - první jmenované stracence jsou vlevo.
- Vůdci (jezdci J z Heerzugu) jsou jen tam, kde je Vlček jmenuje („ať jeden vede“, „hauf ať dva vedú“), jedou
  4 m před špicí a počítají se do jeho čísla (řady jsou o ně kratší). Opraveno 2026-12-11 po Martinově
  připomínce: první verze je dávala před každý oddíl a navíc. Korouhev je uprostřed druhé řady voje.
- Typy jezdců:
  - na špici a v řadě za ní jsou kopiníci (ZA, ZB);
  - krajní jezdci dvou řad za špicí jsou střelci (kuše na zádech, píšťala u boku);
  - zbytek je namíchaný jako ve Vlčkově Heerzugu.
- 100 jezdců (moje volba, text tvar neurčuje): honci 20 ve dvou volných řadách po 10 asi 70 m před haufcem,
  posilci 30 v šesti řadách po 5 asi 30 m před haufcem.
- Šik jede krokem (0,9 m/s), kamera jede s ním, Pauza ho zastaví.
- Pohledy: Celek, Plán (shora), Špice. Kamera se nastaví podle rozměrů šiku.
- Panel ukazuje:
  - citát z originálu pro zvolený počet;
  - řádek s tím, co je postaveno (voj a stracence: počty, špice, šířka řad, vůdci);
  - součet jezdců a korouhev;
  - poznámky k mezerám („doplněno podle …“) a k chybám v součtu.
- Mezery se doplní z nejbližšího podobného šiku a v popisu se označí. Chyby v součtu zůstávají, jak jsou v textu.
- Nad každým oddílem je ve scéně popisek (počet a tvar).

## Mimo rozsah (zatím)

Heraldika korouhví, král a jeho šik s „nahými mečmi a palcáty“ u valního haufu, kopiníci a střelci „nazad
v stracencích“ u valních haufů, pěší okolo posledních haufů a sestava všech haufů za sebou (40 000).

## Výsledek první verze (2026-12-11)

- Šiků je 18, ne 17: 100–1000 po stovkách (10) a 1500, 2000, 3000 … 8000 (8).
- Ověření v Node (`postavSik` pro všech 18): počty v oddílech, řady podle textu, vůdci, korouhev ve voji, mezera
  stracenců ≥ 4 m, zarovnané špice, u 100 pořadí honci → posilci → haufec a 4 střelci.
- Prohlížeč (M1 Pro, 1440×900):
  - 46–98 fps, 8000 jezdců ≈ 50 fps;
  - přestavba šiku 8000 trvá ~12 ms;
  - opakované přepínání nemění počet instancí ani geometrií.
- Změny proti návrhu:
  - Krajina má vlastní kopii s rovinou do ±130 m a bez vyšlapaného pásu. Šik 8000 je široký ±110 m a stál
    by na vlnách terénu Heerzugu.
  - Pohledy rámují šik do části obrazu, kterou nekryje panel: vpravo od něj, na mobilu pod ním.
  - Popisky, které by se překryly, se skryjí.
  - Půdorys má stejnou orientaci jako Vlčkův Heerzug: divák stojí vlevo od šiku, takže na šířku jede šik
    zprava doleva.
