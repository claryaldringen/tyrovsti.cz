# Vlčkův řád – haufy u vozů: plán

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans.

**Cíl:** přidat na stránku Vlčkova řádu odstavec „A tak má napraveno vojsko býti“: vozy, tři haufy obklopené pěšími a pěší u krajních vozů.

**Spec:** `docs/plans/2026-12-11-napravene-vojsko-design.md`

**Tech:**
- čistý JS (ES moduly) a three.js 0.170;
- ověření v Node: `/private/tmp/claude-503/s/440952806655/scratchpad/rad/overit_vozy.mjs`, mimo repozitář jako u ostatních testů řádu;
- ověření v prohlížeči přes Playwright.

## Globální omezení

- Citace jsou doslovné z Erbena v článku, kontroluje to test.
- Pomlčka „–“, nikdy „—“.
- Nic se nevymýšlí: každý odhad je v poznámkách na stránce.
- Nasazuje se rovnou do main.

## Na co se zaměřit při kontrole

1. Přepnutí z vozů na jeden šik a zpět nesmí zdvojit typy ani instance v Davu. Donačtené typy se připravují jen jednou.
2. Výchozí stránka (200 jezdců) nesmí načítat vozy.
3. Celek a Plán musí zarámovat celé vojsko (~2,7 km × ~270 m).
4. Opeření nesmí zasahovat do haufu ani do vozů.

## Úkol 1: data – `napraveni.js`

**Soubory:** nový `public/animace/vlckuv-rad/napraveni.js`, úprava `rad.js` (`sikPro`), test `scratchpad/rad/overit_vozy.mjs`.

**Rozhraní:** `postavNapraveni({ rozvrh, sablonyVozu, jezdci, pesi }, seed = 1490)` vrací `{ kusy, jednotky, pocty, oddily, haufy, rady, obrys }`.
- `haufy`: `[{ pocet, korouhev, kde: "vpředu v okřídlí" | "uprostřed na placu" | "vzadu v okřídlí", x0, x1, z0, z1 }]`.
- `rady`: `[{ jm, z, vozu, x0, x1 }]`.
- `pocty`: `{ vozu, pesichUVozu, pesichOkolo, jezdcu }`.
- `obrys`: `{ x0, x1, z0, z1 }`.

- [ ] **Krok 1: test (RED)**
  - `sikPro("vozy") === NAPRAVENI`, citát doslovně od „Ty dva haufy poslední“ po „napraveno vojsko býti.“.
  - Poznámky zmiňují:
    - chybějící oděnce, cepníky, hákovnice, haufnice a harcovnice;
    - rozestup řad (odhad);
    - že pořadí 7000 vpředu je odvozené z „před valným haufem“;
    - poměr pěších (odhad).
  - Citace v poznámkách jsou doslovné.
  - Haufy jsou v pořadí 7000, 8000, 6000 (zepředu dozadu). Počty jezdců v nich jsou 7000, 8000 a 6000 (voj 7000 = 4000).
  - Hauf 7000 leží celý v předním okřídlí: x mezi čelem krajních řad a čelem prostředních, z mezi krajními řadami. Hauf 6000 leží v zadním okřídlí. Hauf 8000 leží mezi prostředními řadami, x v jejich rozsahu.
  - Opeření:
    - každý pěšák je od obdélníku svého haufu 2–3,5 m;
    - kolem každého haufu je víc než 90 % obvodu / 1,2 pěších;
    - typy se opakují v pořadí P S P S R;
    - žádný pěšák opeření není blíž než 3 m k vozu.
  - Houfce:
    - jsou jen u krajních řad (každý pěšák u vozu je blíž ke krajní řadě než k prostřední);
    - mají 16–20 mužů na vůz.
  - Vozy: 180, 120, 120, 180; krajní bedněné, prostřední vyplétané.
  - Kusů je 2 × jezdců + 3 × vozů + pěších.
- [ ] **Krok 2:** spustit, čekám `KONTROLA SELHALA` (chybí modul).
- [ ] **Krok 3:** napsat `napraveni.js` a `sikPro`.
- [ ] **Krok 4:** spustit, čekám `KONTROLA OK`. Spustit i `overit_rad.mjs` a `overit_vse.mjs` (beze změny OK).
- [ ] **Krok 5:** commit.

## Úkol 2: stránka a článek

**Soubory:** `public/animace/vlckuv-rad/index.html`, `components/Articles/cz/rady/NauceniKuKraliVladislavovi.tsx`.

- [ ] **Krok 1:** v `index.html`:
  - tlačítko „Haufy u vozů“;
  - donačtení vozů a pěších při první volbě;
  - výpis v panelu, popisky, obrys pro pohledy, stavový řádek;
  - `rad.js?v=6` a `napraveni.js?v=1`.
- [ ] **Krok 2:** v článku `<Animace pocet="vozy" />` za „A tak má napraveno vojsko býti.“ a za „A tak má být vojsko zorganizováno.“. Typ propu rozšířit na `'vozy'`.
- [ ] **Krok 3:** ověřit v prohlížeči (Playwright, lokální server):
  - bez chyb v konzoli;
  - Celek, Plán a Špice;
  - přepnutí vozy → 200 → vozy bez zdvojení typů a instancí;
  - výchozí stránka nenačte `vuz_*`;
  - snímek pro kontrolu.
- [ ] **Krok 4:** `npx eslint` článku, `npm run build`, úklid sitemap, commit a push do main, ověření produkce.
