# Vlčkův řád – všechny taktické situace (noční práce 11.–12. 12. 2026)

Martin (11. 12. večer): „Zkus přes noc vyrobit všechny taktické situace, co Vlček popisuje. Ráno to budeme ladit.“
Cíl je ukázat divákovi formace a taktické situace z Vlčkova Naučení. Nejde o každou zbraň z textu. Všechno je na stránce `/animace/vlckuv-rad`, každá situace má jedno tlačítko v řádku „Další situace“, svou adresu `?jezdcu=<klíč>` a odkaz „ukázka“ v článku (originál i překlad).

Pravidla:
- Jen co pramen říká, žádné postavy navíc. Doplnění, bez kterého se nedá stavět (počty, rozestupy, nepřítel), je v poznámkách na stránce jako odhad.
- Chybějící modely se neřeší dalšími modely přes noc. Uvedou se v poznámkách.
- Každá situace má test dat v Node (`scratchpad/rad/overit_<klíč>.mjs`), kontrolu v prohlížeči a hned commit s pushem do main.

## Situace a stav

| # | Klíč | Tlačítko | Pasáž (Erben) | Stav |
|---|---|---|---|---|
| 0 | – | registr situací na stránce | – | hotovo |
| 1 | `vozy` | Haufy u vozů | „Ty dva haufy poslední … A tak má napraveno vojsko býti.“ | hotovo 11. 12. |
| 2 | `bezvozu` | Bez vozů k bitvě | „Kdyžby bez vozuov k bitvě táhl, máš-li pěších dosti, opeř ten hauf …“ | hotovo |
| 3 | `pesi100`, `pesi500` | Pěší 100 / 500 | „Co se pak tkne pěších šikování bez vuzuov …“ | hotovo (stojí) |
| 4 | `pesijizda`, `pesimezi` | Pěší u jízdy / Pěší mezi jízdou | „A když máš pěších při jízdných …“ | hotovo (po stranách stojí, uprostřed scénář potkání) |
| 5 | `tazeni` | Táhne-li velké vojsko | „Když vojsko veliké táhne, pust dvě stě koní napřed …“ | hotovo |
| 6 | `kral` | Valný hauf s králem | „U valním haufě, v kterém král JMť bude …“ | hotovo |
| 7 | `hradba` | Vozy k boji | „Jiné šikování vuzuov“ | hotovo – sestava před zavřením; zavírání (stavění hradby) na ráno |
| 8 | `lest` | Lest s haufkem | „Opět zištný kus tuto třetí …“ | hotovo (scénář) |
| 9 | `picovnici` | Na picovníky | „To druhý kus …“ | hotovo (scénář) |
| 10 | `harc` | Harc | „A což byste Rácuov měli a Vlachuov …“ | hotovo (scénář) |
| 11 | `svycari` | Švýcaři v šicích | „A zavrú-liť se Švajcari nebo Němci …“ | hotovo (scénář; zákopy ne) |
| 12 | `vrch` | Položení u vrchu | „Jest-li že kde budete proti sobě lidí míti …“ | hotovo (scénář, kopec přidaný do krajiny jen pro tuto situaci) |
| – | – | šturm města, noční lest s ohni | „Když VMť potáhnete … k šturmu“, „rozkažiž ať každý u svého vozu oheň …“ | nechávám na ráno (potřebuje město) |

Pořadí: nejdřív formace (2–7), potom pohyblivé situace s nepřítelem (8–12).

## Kouř výstřelů (Martin, 11. 12. v noci)

„Pokud někde ve scéně budou pěšáci střílet, ať se jim objeví obláček kouře u hlavně.“
- `usti.js` – ústí hlavně pěších s píšťalou změřené v Blenderu (8 fází kroku).
- `scenar.js` – krok s `strelba: { skupiny, salvy }`, který naplánuje výstřely.
- `kour.js` – obláčky jako jedna instancovaná dávka.

Zatím střílí pěší v „Pěší mezi jízdou“. Jezdci s píšťalou u boku kouř nemají (ústí se v jejich modelech nenašlo).

## Stav ráno (12. 12.)

Všech 12 situací je na stránce (`?jezdcu=<klíč>`) a v článku má každá odkaz „ukázka“ v originálu i v překladu. Každá má test dat v Node a všechny prošly v prohlížeči bez chyb v konzoli. Na desktopu běží 36–120 fps.

Poznámky na stránce vyjmenují všechny odhady (počty, rozestupy, tvar nepřítele, rychlosti). Nepřítel má jednotné tmavé kabáty jen proto, aby byl poznat. Formace stojí nebo táhnou, situace s nepřítelem běží jako scénář s popisem dění a tlačítkem Znovu.

K ladění a rozhodnutí:
- **Vozy k boji:** zavírání hradby (2026-12-12) odvozené z počtů a korouhví: řady se rozestoupí (krajní 50 vozů od středu, prostřední v třetinách – odhad), čela krajních řad se stočí k sobě a zavřou předek, posledních 50 vozů krajních řad dojede a zavře zadek. Podle Martina a Heerlageru (Hausbuch fol. 53r): vůz dojede se zápřahem, kam to jde, koně se vypřáhnou a odvedou doprostřed a vůz dotlačí jeho lidé (16–22 u každého vozu); vozy stojí tak těsně, že se jim překrývají kola (3,8 m na vůz, střídavě o 15 cm vedle sebe). Lidé krajních řad pak tvoří haufce po pěti vozech (asi sto). Zavřená hradba asi 0,76 × 0,38 km.
- **Chybějící modely:**
  - děla (haufnice, harcovnice);
  - (oděnci jsou pěší ve zbroji – ty už scéna má; cepníky zastoupí kdokoli se sudlicí – Martin 2026-12-12)
  - palcáty a vlastní jezdci s meči (teď J3 se šavlí);
  - král (teď J1);
  - trubači;
  - korouhve na vozech (bílé a černé);
  - pavézky stracenců;
  - „dříví praporečné“.
- **Neukázané větve textu:**
  - lest, když nepřítel haufek pronásleduje;
  - Švýcaři čekající v zákopech;
  - ústup předních haufů k valnému haufu;
  - šturm města a noční lest s ohni.
- **Pěší stojí v kroku**, stojící pózu má zatím jen pavézník.
- **Pavézníci na pochodu** mají pavézu vždy vlevo, takže na pravém boku haufu míří dovnitř.
- **Kouř** mají pěší s píšťalou. Jízdní střelci jsou všichni s kuší (Martin 2026-12-12) a kde Vlček píše „vystřelili“ (Pěší mezi jízdou), vystřelí šipky (`sipky.js`).
- **Položení u vrchu:** kopec (asi 22 m) je v krajině přidaný jen pro tuto situaci. Vozy se na svahu nenaklánějí.
