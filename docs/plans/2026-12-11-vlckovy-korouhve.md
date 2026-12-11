# Vlčkův řád – všechny haufy s korouhvemi: implementační plán

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Postavit ve `/animace/vlckuv-rad` režim „Všechny haufy“ (`?jezdcu=vse`): devět haufů 1000–8000 za sebou
s korouhvemi podle Vlčkovy pasáže.

**Architecture:**
- `rad.js` dostane `postavVse()`: postaví devět šiků stávajícím `postavSik`, posune je po ose x za sebe
  a přidá velitele harcovníků.
- `index.html` dostane nové tlačítko, panel pro režim „vse“, popisky po haufech a rámování dlouhého proudu.
- Dav, Pochod ani krajina se nemění.

**Tech Stack:** čistý JS (ES moduly), three.js 0.170, ověření v Node (skripty mimo repozitář) a Playwright.

**Spec:** `docs/plans/2026-12-11-vlckovy-korouhve-design.md`

## Global Constraints

- **Jen co pramen říká.** Doplněné věci (pořadí 1500–6000, mezery 30 m, harcovníci jen jako velitel, stejný vzhled
  korouhví) musí být vypsané v poznámkách panelu.
- **Hauf 7000:** voj 4000 (Martin, podle poznámky překladatele). Citát zůstává Vlčkův („3000 v haufě“).
- **Čeština:** pomlčka „–“ s mezerami, nikdy „—“.
- **Kontroly:**
  - Node: `/private/tmp/claude-503/s/440952806655/scratchpad/rad/overit_rad.mjs` a nový `…/rad/overit_vse.mjs`;
  - `npm run build`, mezi buildy úklid sitemap.
- **Nasazení:** push do main; commity končí `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **Přepínání `vse` ↔ jeden šik ↔ `vse`:** počet instancí a geometrií v Davu se nesmí zdvojovat (test v úkolu 2).
2. **Načtení `?jezdcu=vse`:** rovnou postaví všechny haufy. Neznámá hodnota (`?jezdcu=VSE`, `?jezdcu=abc`)
   spadne na 200 (test v úkolu 1 pro `sikPro`, v úkolu 2 v prohlížeči).
3. **Celek a Plán:** musí zarámovat celý proud (~2,9 km). Kamera nesmí narazit na `maxDistance` (test v úkolu 2).
4. **Popisky:** musí být čitelné. Jeden štítek na hauf, ne 27 štítků oddílů (test v úkolu 2).
5. **Rychlost:** 37 501 jezdců na desktopu změřit ve všech třech pohledech. Pod 20 fps ubrat na vzdálených LOD
   (úkol 2).

---

### Task 1: `postavVse` a hauf 7000 v `rad.js`

**Files:**
- Modify: `public/animace/vlckuv-rad/rad.js` (SIKY 7000, `sikPro`, nové exporty)
- Test: `…/scratchpad/rad/overit_rad.mjs` (7000 → voj 4000), nový `…/scratchpad/rad/overit_vse.mjs`

**Interfaces – Produces:**
- `VSE = "vse"`, `MEZERA_HAUFU = 30`, `PRED_HAUFEM = 30` (velitel harcovníků před haufem 1000).
- `PORADI_HAUFU = [1000, 1500, 2000, 3000, 4000, 5000, 6000, 7000, 8000]`, zepředu dozadu.
- `VSECHNY`:
  - `{ pocet: "vse", vse: true, summa: 40000, citat, korouhevHarcovniku, poznamky: string[] }`;
  - `citat` je celá pasáž „Do valního haufu dajte korúhev Uherskú, … ať se harcovníci znají.“ z Erbena;
  - `korouhevHarcovniku = "korouhev toho, komu budú harcovníci poručeni, „ať se harcovníci znají“"`.
- `sikPro("vse") === VSECHNY`, jinak beze změny (neznámé → 200).
- `postavVse(jezdci, seed = 1490)` vrací:
  - `{ kusy, jednotky, pocty: { jezdcu, vudcu, vOddilech, vHaufech }, oddily, haufy, harcovnici }`;
  - `haufy[i] = { pocet, korouhev, x0, x1, z0, z1 }` v pořadí `PORADI_HAUFU`;
  - `harcovnici = { x, z }`;
  - oddíly nesou navíc `hauf: pocet`.
- Šik jede k +x, takže hauf 1000 je vpředu (největší x). Hauf 1000 má `x0 = 0`.

- [ ] **Krok 1: Testy (RED)**
  - V `overit_rad.mjs` u 7000 voj `[4000, [35, 37], 39]`.
  - `overit_vse.mjs`:
    - `sikPro("vse").vse === true`, `sikPro("abc").pocet === 200`, `sikPro("VSE").pocet === 200`;
    - citát obsahuje „Do valního haufu dajte korúhev Uherskú“ i „ať se harcovníci znají“;
    - `haufy.map(h => h.pocet)` je rovno `PORADI_HAUFU`, `haufy[0].x0 === 0`;
    - pro každé i platí `haufy[i].x1 - haufy[i+1].x0 === 30` (±1e-9);
    - jezdci každého haufu (podle `oddily[].hauf` / jednotek) = jeho počet, u 7000 je to 7000;
    - `pocty.vHaufech === 37500`, `pocty.jezdcu === 37501`, `kusy.length === 2 * jednotky.length`;
    - korouhví (`role === "korouhev"`) je přesně 10: jedna ve voji každého haufu a jedna u harcovníků;
    - velitel harcovníků (`oddil === "harcovníci"`) je jen jeden a jeho x ≈ `haufy[0].x0 + 30`;
    - poznámky `VSECHNY` zmiňují: pořadí podle výčtu, 30 m, počet harcovníků, vzhled korouhví,
      „40 000“ i „37 500“.
- [ ] **Krok 2:** spustit obě kontroly. Očekávání: FAIL (chybí `postavVse`, 7000 má 3000).
- [ ] **Krok 3: Implementace**
  - SIKY 7000: `V(4000, …)` a poznámku přepsat na „Vlček píše „3000 v haufě“ (součet 6000); podle poznámky
    překladatele postaveno 4000.“
  - `postavVse`:
    - každý hauf postaví přes `postavSik(sikPro(p), jezdci, seed)`;
    - posune jeho kusy (`x`, `px`) a oddíly o offset tak, aby `x0` haufu = `x1` předchozího − 30;
    - oddíly sloučí do `oddily`;
    - velitel harcovníků je `jezdec_ZA_korouhev` (role „korouhev“, oddíl „harcovníci“) v `z = 0`.
  - Kus velitele vyrobit stejně jako ostatní kusy (kůň + jezdec, otěže). Kvůli tomu vytáhnout z `postavSik`
    pomocnou funkci, nebo velitele postavit jako jednoprvkový šik. Volba je na implementátorovi, rozhraní platí.
- [ ] **Krok 4:** obě kontroly → `KONTROLA OK`.
- [ ] **Krok 5:** commit „feat(heerzug): Vlčkův řád – postavení všech haufů s korouhvemi (data)“.

### Task 2: režim „Všechny haufy“ v `index.html`

**Files:** Modify `public/animace/vlckuv-rad/index.html` (import `rad.js?v=4`)

**Interfaces – Consumes:** `VSE`, `VSECHNY`, `postavVse`, `sikPro` z úkolu 1.

- [ ] **Krok 1: Tlačítko a stavba**
  - Za tlačítka počtů přidat tlačítko „Všechny haufy“ (`data-pocet="vse"`).
  - `zvolSik`: `stavba = sik.vse ? postavVse(jezdci) : postavSik(sik, jezdci)`, adresa `?jezdcu=vse`.
  - Aktivní tlačítko porovnávat jako řetězec.
- [ ] **Krok 2: Panel pro `vse`**
  - citát pasáže;
  - řádky „velitel harcovníků – `korouhevHarcovniku`“ a pro každý hauf „**1 000** – korouhev některého hejtmana…“;
  - řádek „**Celkem 37 500 jezdců v haufech** + velitel harcovníků · Vlček: summa 40 000“;
  - poznámky z `VSECHNY.poznamky`.
- [ ] **Krok 3: Popisky a kamera**
  - Pro `vse` jeden štítek na hauf nad špicí jeho voje („**1 000** · hejtman“, „**8 000** · uherská – valný hauf“)
    a štítek „harcovníci – počet Vlček neuvádí“ nad velitelem. Krátké názvy korouhví stačí.
  - `controls.maxDistance = 8000`.
  - Pohled Špice u `vse` míří na voj haufu 1000.
- [ ] **Krok 4: Ověření v Playwright** (lokální server bez cache)
  - `?jezdcu=vse`: `LADENI.stavba.pocty.jezdcu === 37501`;
  - Celek i Plán ukážou celý proud (oba konce na obrazovce);
  - fps ve třech pohledech zapsat; pod 20 fps ubrat LOD (`dav.lodNasobek`) jen pro `vse`;
  - přepnout vse → 300 → vse: instance a geometrie stejné jako poprvé;
  - `?jezdcu=abc` → 200;
  - konzole bez chyb;
  - mobil 390×844: panel a popisky čitelné.
- [ ] **Krok 5:** commit „feat(heerzug): Vlčkův řád – všechny haufy s korouhvemi“.

### Task 3: Uzavření

- [ ] Do návrhu doplnit „Výsledek“ (fps, rozměry, co se doplnilo).
- [ ] `npm run build` (EXIT 0), úklid sitemap, commit, push do main.
- [ ] Po ~2 min ověřit `https://tyrovsti.cz/animace/vlckuv-rad?jezdcu=vse` (37 501 jezdců, bez chyb v konzoli).
