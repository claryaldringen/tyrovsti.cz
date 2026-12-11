# Vlčkův Heerzug – návrh

Datum: 2026-12-10

## Záměr

Zobrazit skutečný Heerzug v plném měřítku, tedy ideální pochodový tvar vozového vojska podle *Naučení* Václava
Vlčka z Čenova (po 1490): 600 vozů ve čtyřech řadách, u každého vozu houfec 16–20 ozbrojenců a 200 jezdců.
Vlček sám počítá „600 vozů a u každého vozu 16 lidí, tak to bude 9600 lidí“
(`components/Articles/cz/rady/NauceniKuKraliVladislavovi.tsx`, překlad ř. 592–593).

Stávající Heerzug (`/heerzug`, kresba z Hausbuchu, 9 vozů, 204 postav) je schematický. Jeho modely vozů, zvířat a
lidí vznikaly právě proto, aby se z nich dalo skládat velké vozové vojsko.

Stránka je **základ pro další animace**: stavění vozové hradby, pohyb vozového vojska v různých typech krajiny a
podobně. Každý vůz, houfec a jezdec proto musí jít rozpohybovat zvlášť, ne jen celek jako jeden pevný obraz.

## Cíle

- Celé vojsko na jedné webové stránce, plynule v pohybu, kamera jede s pochodem (jako `/heerzug`).
- Jen modely z Heerzugu: vozy, zápřahy, vozkové, pěchota, jízda, psi.
- Pohledy: celek, shora, čelo s okřídlím, řada zblízka, plac s jízdou, zavírka.
- Model vojska oddělený od vykreslování, aby další animace přidávaly jen nová pravidla pohybu.

## Mimo rozsah (teď)

- Stavění vozové hradby, jiné krajiny, bitva – další kroky, ale architektura s nimi počítá.
- Nové modely. Chybí hákovnice a houfnice: zatím se vynechají a zapíšou do
  `~/Projects/blender/pochod/CHYBI.md`.
- Úpravy stávajícího `/heerzug` – zůstává, jak je.

## Čemu se vyhnout

- **Prázdné kilometry:** vzdálené vozy a postavy nesmí mizet. V celkovém pohledu musí být vidět celá sestava.
- **Pochodující klony:** postavy nesmí jít v jednom rytmu a ve stejném oblečení. Fáze kroku, typy postav, barvy
  oděvů a srst koní se musí lišit jako v Heerzugu.
- **Zamrzlý nebo spadlý prohlížeč,** minuty načítání.

## Omezení

- three.js 0.170 přes importmap z CDN, WebGL 2, statická stránka bez build kroku – jako `/heerzug`
  (rozhodnuto: zůstat u three.js, ne Babylon ani WebGPU).
- Zdroj stránky žije v `~/Projects/blender/pochod/` (není git), na web se kopíruje skriptem jako
  `web_nasadit_tyrovsti.sh` do `public/<cesta>` repozitáře tyrovsti.cz, přepis cesty v `next.config.js`.
  Push do `main` rovnou nasazuje (Vercel); nasazuje se bez štítků „rozpracováno“.
- Modely se exportují z Blenderu (`pochod/web_export.py`, GLB s meshopt). Dnešní postavy mají ~11–13 tis.
  trojúhelníků a kostru ~165 kostí, zápřah 4 koní ~43 tis. trojúhelníků.
- Krajina `krajina.js`: díly 1 600 m, pás bez stromů |z| < 30 m – pro novou sestavu je úzký.

## Přístupy

1. **Model vojska + hromadné vykreslování v three.js (zvoleno, rozhodnuto dříve v rozhovoru).**
   Každý typ modelu se kreslí v dávkách pro všechny kusy, animace jsou zapečené do textur a přehrávají se na
   grafické kartě, každý typ má několik úrovní detailu.
2. *Rozšířit současný prohlížeč* (každý kus vlastní kostra a mixer) – zamítnuto: ~14 000 animovaných kusů je
   ~45× víc než dnes, ~150 mil. trojúhelníků a ~2 mil. kostí na snímek.
3. *Babylon.js + WebGPU* – zamítnuto Martinem: zůstat u three.js, hotové úpravy shaderů (srst, přebarvení oděvů,
   dřevo) by se musely přepsat.
4. *Video z Blenderu* – neinteraktivní, každá nová animace hodiny renderu; zapečená scéna s 6 houfy už potřebuje
   ~8 GB.

## Sestava

Rozhodl Martin: 600 vozů, 4 řady (2 krajní, 2 prostřední), u každého vozu houfec 16–20 ozbrojenců, 200 jezdců,
všichni pochodují pohromadě. Ostatní body jsou návrh (označené *[návrh]*), Martin je viděl a nenamítal.

- **Řady** *[návrh]*: krajní řady po 180 vozech, prostřední po 120 (poměr 1,5 : 1 z „Jiného šikování“, originál
  ř. 814–816). Krajní řady přesahují prostřední o 30 vozů vpředu (okřídlí) a 30 vzadu (zavírka) – Vlček
  o okřídlí a zavírce píše (překlad ř. 597–601).
- **Vozy** *[návrh]*: krajní řady bedněné vozy (`vuz_delovy` + `tym_delovy`), prostřední vyplétané
  (`vuz_proutenny` + `tym_proutenny`), jako v Hausbuchu. Vozkové z variant `vozka_1`–`vozka_9`, srst koní
  podle `heerzug.js` (`nahodnaSrst`).
- **Rozestupy** *[návrh]*: v řadě ~15 m na vůz (vůz, zápřah a mezera pro houfec – jako v `rozvrh.json`
  Heerzugu) → krajní řada ~2,7 km, prostřední ~1,8 km. Krajní a prostřední řada 12 m od sebe (jako Heerzug),
  mezi prostředními řadami plac pro jízdu ~40 m.
- **Houfec** *[návrh]*: 16–20 mužů (počet podle vozu, deterministicky), jde v mezeře za svým vozem ve stejné
  řadě, jako houfy P1–P6 v Heerzugu. Typy pěchoty z Heerzugu (střelci, kušiníci, halapartníci) v podobném
  poměru jako tam.
- **Jízda** *[návrh]*: 200 jezdců podle Vlčka – voj 140 uprostřed, krajní oddíly 25 a 35 po stranách (překlad
  ř. 362–367); na placu mezi prostředními řadami, uprostřed délky. Krajní oddíl 25: 2 na špici, 3 za nimi, dál
  po 4; oddíl 35: 3, 4, dál po 5; voj 140 Vlček pro tuto velikost nerozepisuje – použít vzor voje
  u 300 jezdců (5, 6, dál po 7).
- **Velení a další podle Vlčka** *[návrh]*: korouhvička na každém předním voze (praporec vyplétaného vozu),
  vůdce v čele každé řady a dva jezdci podél ní, dva vedou okřídlí, dva zavírku (překlad ř. 597–601); před
  každou řadou 5–10 kopáčů (`pechota_sekernik_O3`).
- **Třetina v čele:** Vlček střídá po dnech, která třetina vojska mimo krajní vozy jde vpředu
  (originál ř. 302–306). Obraz jednoho dne to nemění; model s tím nemusí počítat.

Celkem zhruba 10 800 pěších, 600 vozků, 600 zápřahů (2 400 koní), 200 jezdců a desítky velitelů a kopáčů.

## Architektura

1. **Model vojska** (čistý JS, bez three.js): seznam jednotek s identitou, typem a místem v sestavě; poloha
   a směr v čase z trasy pochodu a místa v sestavě. Deterministický (seed), aby stejná stránka vypadala vždy
   stejně. Další animace = další pravidla pro místa v sestavě (stavění hradby) nebo jiné trasy (krajina).
2. **Vykreslování:** každý typ modelu jedna dávka (`InstancedMesh` / `BatchedMesh`), údaje o kusu (poloha,
   fáze a rychlost animace, srst, barvy oděvu) jako atributy instance. Stávající úpravy shaderů (srst koní,
   přebarvení oděvů, dřevo) převzít a doplnit o čtení zapečené animace.
3. **Zapečené animace:** smyčka kroku (koně, pěchota, jezdci, vozkové včetně gesta bičem) zapečená do textur
   polohy a normál vrcholů po snímcích. Otěže zapéct se zápřahem a vozkou – zblízka musí zůstat vidět.
   Kola vozů se točí podle ujeté dráhy.
4. **Úrovně detailu:** plný model jen u kamery, dál zjednodušené verze, v dálce nejjednodušší. Stíny jen nablízku.
5. **Export z Blenderu:** rozšířit `web_export.py` o zapečení animací do textur a o jednodušší verze každého
   typu.
6. **Krajina:** `krajina.js` s širším pásem bez stromů (sestava je ~100 m široká) a mlhou pro ~3 km dohledu.
7. **Stránka:** nová, např. `/vlckuv-heerzug`, ovládání jako `/heerzug` (pohledy, pauza, styl, řádek
   s počtem objektů a fps, ukazatel načítání).

## Ověření

- Počty v modelu: skript spočítá vozy po řadách (180/120/120/180), velikosti houfců (16–20) a jezdce (25/140/35).
- Výkon měřit na řádku stavu stránky v celkovém pohledu i zblízka.
- Zblízka porovnat s `/heerzug` – stejné modely, rozdíl smí být jen v detailu, který zapečení nedovolí.

## Na stavitelovi

Formát textur zapečených animací, úprava shaderů, hranice úrovní detailu a dělení na bloky pro ořez mimo zorné
pole, otáčení kol, technika zapečení otěží, parametry krajiny, rozestavení mužů uvnitř houfce, přesný poměr typů
pěchoty, výběr cesty stránky.

## Doplněno po kontrole stavitelem (rozhodl Claude – Martin: „věci rozhodni sám“)

- **Cíl výkonu:** počítač s Apple Silicon (Chrome i Safari) ≥ 30 fps ve všech pohledech. Mobil: stránka se
  otevře a běží se sníženým detailem (kratší vzdálenosti úrovní detailu, bez stínů), bez cílového fps.
  Styl „kresba“ (obrysy perem) v první verzi není – obrysový průchod by s hromadným vykreslováním nefungoval
  a zdvojnásobil by cenu snímku.
- **Zapečení animací:** místo poloh a normál vrcholů se zapékají **matice kostí** po snímcích (kosti × snímky
  v textuře s plovoucí čárkou), a to **v prohlížeči při načtení** ze stávajících GLB a jejich klipů. Na web
  tedy nepřibude žádný nový soubor modelů, `web_export.py` se nemění a jedna sada matic slouží všem úrovním
  detailu. Jednodušší verze sítí se počítají při načtení (meshoptimizer z CDN).
- **Houfec jde vedle zápřahu svého vozu,** stejně jako houfy P1–P6 v `rozvrh.json` (1–3 m od osy řady,
  ~2,5–10 m před počátkem vozu), vždy na vnitřní straně řady: houfce krajních řad jdou v uličce mezi krajní
  a prostřední řadou, houfce prostředních řad na straně placu. Rozestup 15 m na vůz zůstává.
- **Řady (three.js, pochod k +x, divák na −z):** z = −40 a +40 krajní, −28 a +28 prostřední – plac 56 m,
  aby se jízda (~34 m široká) vešla mezi houfce prostředních řad.
- **Zdroj stránky** je rovnou v repozitáři webu (`public/vlckuv-heerzug/`), modely a krajina se načítají
  z `/heerzug/modely/` (žádná kopie 18 MB).

## Výsledek první verze (2026-12-11)

- **Počty** (`postavVojsko`, ověřeno v Node): vozy 180 + 120 + 120 + 180 = 600, houfce 16–20 (průměr 18,0),
  10 814 pěších v houfcích, jízda 140 + 25 + 35 (+ 14 velitelů – vůdce s korouhví a dva jezdci u každé řady,
  dva zavírající), 32 kopáčů, 12 psů; 13 086 kusů. Pěší jdou u všech řad ~2 m od osy směrem ke středu.
- **Výkon** (Chrome, Apple M1 Pro, 1440 × 900): všechny pohledy 55–110 fps; celek kreslí ~2,5–3 mil.
  trojúhelníků (bez úrovní detailu by to bylo 37 mil. při 17 fps). Ořez, úrovně detailu a zápis instancí
  stojí na CPU ~2 ms za snímek. Příprava po stažení modelů (zapečení a zjednodušení 49 typů) ~1–2 s.
- **Úrovně detailu:** meshoptimizer se na modelech z Heerzugu zastaví asi na polovině trojúhelníků (švy barev,
  UV a oddělené kusy oděvu drží jako okraje, ani svaření vrcholů nepomohlo) – úroveň 1 je proto jeho výsledek
  (~50 %), úrovně 2 a 3 (~6 % a ~1,5 %) vlastní shlukování vrcholů do mřížky (velikost buňky hledaná půlením).
- **Pohledy:** Celek (zepředu zleva nad čelem, řady ubíhají do dálky), Plán (půdorys celé délky, na mobilu
  na výšku), Čelo, Vozy, Jízda, Zavírka. Mobil: bez stínů, kratší vzdálenosti úrovní detailu, pixel ratio ≤ 1,5.
- **Otěže** jen u jednotek do 70 m od kamery, všechny v jedné síti (jeden draw call).
