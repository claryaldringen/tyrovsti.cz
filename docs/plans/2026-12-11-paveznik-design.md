# Pavézník – návrh

Schváleno Martinem 2026-12-11.

## Záměr

Model pěšáka s pavézou pro připravované animace Vlčkových šiků pěších. Vlček má pavézníky jen v šiku pěších:
stojí vpředu, za nimi sudličníci, přes ně je nakloněné dřevce („Když máš sto pěších zpraviti, dej šest s pavézkami
napřed…“; „ostatek pavézníkuov ať se zastrú s boku“). Pavézu tedy drží před sebou, nestojí s ní v pochodu.

## Cíle a meze

- Jedna postava: **halapartník N** z Heerzugu (Hausbuch 51v–52r, houf P2). Má zelený kabátec, železný klobouk
  a žádnou zbroj. Místo sudlice drží pavézu. Vlček odlišuje pavézníky od „pěších oděných“, proto ne obrněný M.
- Pavéza je podle **Met 29.158.595** (Bohemian, possibly Chomutov, ca. 1450). Rozměry z katalogu Met:
  - výška 107,95 cm, šířka 52,07 cm;
  - výška vyklenutí 12,7 cm, tloušťka asi 2,54 cm;
  - váha 7,57 kg.
- Tvar podle fotografií Met (líc DP111254, rub sfsb29.158.595s2):
  - nahoře oblouk, uprostřed svislý žlab po celé výšce, který nahoře vybíhá v krátký výstupek;
  - spodní hrana rovná;
  - na rubu ve žlabu dřevěné držadlo ovinuté provazem, asi v třetině výšky od horní hrany.
- Pavéza je **jednobarevná bez malby**: líc světlý (křída), rub tmavá kůže. Je to obdoba korouhví bez erbů.
- **Póza:** stojí, nedělá krok. Pavéza stojí spodní hranou na zemi před ním, žlabem vpřed. Levou rukou drží
  držadlo. Jinou zbraň nemá, protože Vlček u pavézníků žádnou neuvádí.
- Nic, co pramen ani vzor neříká, se nepřidává: žádná podpěra, hřeby ani malba.

## Co je doplněné (rozhodl jsem já)

- Pravá ruka leží na horní hraně pavézy vpravo od výstupku a přidržuje ji. Kresba ani Vlček nic neříkají,
  postava ale nemůže mít ruku ve vzduchu.
- Pavéza je mírně nakloněná k postavě (asi 8°). Spodní hrana stojí asi 0,35 m před špičkami.
- Na webu je pavézník statický: nemá smyčku kroku, protože stojí. Dav (`dav.js`) model bez animace umí.

## Přístupy

1. **Zvolený:** stávající postava N + nová zbraň „paveza“ + nová stojící póza v `pechota.pesak`. Tímhle způsobem
   už vznikly varianty jako `kusinik_halapartna` a celé zapékání i export pro web zůstávají stejné.
2. Nová postava se vším vlastním: zbytečné, žádná kresba pavézníka v Hausbuchu není (Heerzug ani Heerlager).

## Výstupy

- Blender: `pechota.paveza(...)` (geometrie), póza `paveza` a stání v `pechota.pesak`,
  `modely/pechota_halapartnik_N_paveza.blend` (zapečená, jedna fáze).
- Web: `web/modely/pechota_halapartnik_N_paveza.glb` + `.json`. Zkopírují se jen tyto dva soubory do
  `tyrovsti.cz/public/animace/heerzug/modely/`. `web_nasadit_tyrovsti.sh` se nespouští.
- Vzor: fotky Met v `pochod/predlohy/paveza_met_29.158.595_lic.jpg` a `…_rub.jpg`.
- Náhled: jeden popsaný přehled (datum a čas v nadpisu) s modelem z boku a 3/4 a zezadu na držadlo, vedle výřezu
  postavy N a fotek pavézy.
- `CHYBI.md`: řádek „Pavézníci“ ve Vlčkově části.

## Výsledek (2026-12-11)

- Pavéza má rozměry podle Met: 1,0795 m podél desky a 0,5207 m na šířku. Deska má 850 vrcholů a s držadlem to je pod 1 500. Na webu se nedecimuje: po decimaci na 400 vrcholů se barva tmavé spodní hrany slila do líce.
- **Na pochodu** (Martin): pavézu nese v levé ruce u levého boku, lícem ven, takže mu kryje levý bok.
  - Rovina desky vede podél směru pochodu.
  - Pavéza visí z držadla za rubem, horní hranou o 4° ven. S náklonem 8° k tělu zajela do ramene.
  - Loket je vzadu u těla, protože venku by předloktí prošlo deskou.
  - Pravá ruka kmitá volně, bez zbraně: Vlček pavézníkům jinou zbraň nedává.
- **Ve stoji: pavéza je štít, drží se v ruce** (Martin). Postava stojí rovně a levou pěstí drží pavézu za držadlo, zvednutou před sebou. Loket je u boku, předloktí míří vpřed a spodní hrana je asi 0,3 m nad zemí. Pravá ruka visí volně.
  - Tím se ruší původní návrh: pavéza na zemi, ruka na horní hraně a přikrčená postava. Ten byl domyšlený bez pramene.
  - Rukojeť je 7 cm za rubem, na fotce jsou nožky kratší: s 3 cm by levý rukáv procházel deskou.
- Pavéza je v obou případech na kosti levého zápěstí, takže na webu jde s rukou i ve smyčce kroku. Ve webovém modelu jsou to vrcholy s vahou jen na `wrist.L`, stejně jako u kuše.
- **Kůže pod nohavicemi** je u stojící postavy skrytá maskou, stejně jako pod botami a svrchníkem. Na webu bez Subsurf a po decimaci by prostupovala.
- **Web:** `pechota_halapartnik_N_paveza.glb` je pochod (smyčka kroku, 194 kB) a `pechota_halapartnik_N_paveza_stoji.glb` stání (188 kB).
  - JSON stání má krok 0 a periodu 0,083 s, tedy smyčku ze dvou stejných snímků. Póza je jen v animaci, uzly kostí mají klidovou.
  - S periodou 0 by Dav ukázal klidovou pózu. Na to upozornila závěrečná kontrola.
  - Přebarvování houfů pavézu neobarví.
- Testy:
  - `~/Projects/blender/pochod/testy/test_paveza.py` hlídá:
    - míry podle Met a náklon;
    - pavézu v levé ruce nad zemí: ve stoji i o ±3 cm blíž nebo dál, na pochodu u levého boku lícem ven ve dvou fázích kroku;
    - volnou pravou ruku;
    - vzpřímený postoj;
    - že tělo neprochází deskou;
    - kůži pod nohavicemi;
    - otisk chůze šesti chodících typů proti stavu před pavézníkem.
  - `testy/test_paveza_web.mjs` načte GLB jako Dav a hlídá:
    - pózu;
    - že se pavéza nepřebarví ani nedecimuje.
- Náhled: `renders/PAVEZNIK_prehled.jpg`.
