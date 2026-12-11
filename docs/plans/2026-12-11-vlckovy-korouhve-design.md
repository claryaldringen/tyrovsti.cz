# Vlčkův řád – všechny haufy s korouhvemi (návrh)

Schválil Martin 2026-12-11 („4000 pls. Zkus to postavit, uvidíme, co z toho vzejde“).

## Záměr

Ukázat Vlčkovu pasáž o korouhvích jako jeden šik: všech devět haufů jízdy (1000–8000 koní), každý se svou korouhví,
v pořadí, které pasáž dává. Pramen:

> Do valního haufu dajte korúhev Uherskú, kdež osm tisíc koní; před valným haufem do toho haufu, kdež sedm tisíc koní,
> dajte Českú korúhev; … do toho haufu, který má tisíc koní v honcích, dajte některého hajtmana korúhev, at jest hned
> za harcovníky; poručeni komu budú, dajte jemu nějakú korúhev, ať se harcovníci znají.

Platí [jen co pramen říká]: nic nepřidávat. Co se doplnit musí, je v panelu výslovně označené.

## Co se postaví

- V `/animace/vlckuv-rad` přibude tlačítko „Všechny haufy“ s adresou `?jezdcu=vse`.
- Jeden proud zepředu dozadu:
  1. velitel harcovníků s korouhví,
  2. 1000 – korouhev hejtmana,
  3. 1500 – korouhev pána, který začíná bitvu,
  4. 2000 – korouhev knížectví,
  5. 3000 – korouhev bosenského krále,
  6. 4000 – hončí korouhev,
  7. 5000 – slezská,
  8. 6000 – moravská,
  9. 7000 – česká,
  10. 8000 – uherská, valný hauf.
- Každý hauf má stejný tvar jako jeho samostatný šik a korouhev je ve voji jako dosud.
- Hauf 7000 má ve voji 4000 podle poznámky překladatele (Martin). Vlček píše „3000 v haufě“, takže součet by byl 6000.
  Platí to i pro samostatný šik 7000.

## Co Vlček neříká (doplněno, uvedeno v panelu)

- **Pořadí haufů 1500–6000:** jen podle pořadí výčtu. Výslovně stojí jen „7000 před valným haufem“ a „1000 hned za
  harcovníky“.
- **Mezery mezi haufy:** 30 m.
- **Harcovníci:** počet neuvádí (jinde „Rácové a Vlaši, ta zběř“). Postaví se jen jejich velitel s korouhví 30 m před
  haufem 1000, s popiskem „harcovníci – počet Vlček neuvádí“.
- **Vzhled korouhví:** neuvádí. Všechny mají stejný model, liší se jen popiskem, bez erbů.
- **Součet:** „summa 40 000“ nesedí. Haufy mají 37 500 (s 4000 ve voji haufu 7000). Panel ukáže obojí.

## Přístupy

1. **Režim „vse“ ve stávající stránce (zvoleno).** Využije stavbu šiků, Dav, krajinu, pohledy a panel.
2. Samostatná stránka – zbytečná kopie skoro celého kódu.

## Rizika

- 37 500 jezdců je zhruba 4,7× víc než šik 8000 (~50 fps). Rychlost se musí změřit. Kdyby nestačila, je potřeba
  ubrat na vzdálených LOD, ne na počtu jezdců.
- Proud je dlouhý zhruba 2,9 km. Pohled „Celek“ potřebuje větší `maxDistance` kamery.

## Výsledek (2026-12-11)

- `?jezdcu=vse`: 37 500 jezdců v 9 haufech a velitel harcovníků s korouhví. Proud je dlouhý 2 909 m (od velitele harcovníků po konec haufu 8000), nejširší hauf má 214 m.
- Desktop 1440×900: Celek a Plán 41 fps (14,9 mil. trojúhelníků), Špice 75 fps. Dav nemusel ubírat LOD.
- Štítky: jeden na hauf a jeden u harcovníků. Když se překrývají, štítek uhne o patro nahoru nebo dolů.
- Hauf 7000 má voj 4000, i jako samostatný šik. Vlčkových „3000 v haufě“ uvádí panel v obou režimech.
- Za pasáží o korouhvích (originál i překlad) vede v článku odkaz „ukázka“ na `?jezdcu=vse`.
- Mobil se neladí (Martin).
