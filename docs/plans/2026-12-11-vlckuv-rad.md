# Vlčkův řád – plán

> Provedení: nativně v jedné session (Martin: „postav to a pak to budeme ladit“).

**Cíl:** stránka `/vlckuv-rad` se 18 tlačítky (100 … 8000 jezdců), každé postaví šik jízdy podle Vlčka.

**Architektura:**
- `rad.js` je čistý JS bez three.js: data šiků a stavba kusů ve stejném formátu jako `vojsko.js` z `/vlckuv-heerzug`.
- `index.html` převezme renderer, krajinu, touchpad a smyčku z `/vlckuv-heerzug/index.html`.
- `Dav` z `/vlckuv-heerzug/dav.js` se jen naučí přestavět instance.

**Technologie:** three.js 0.170 z CDN, statické soubory v `public/`, Next.js rewrite.

**Návrh:** `docs/plans/2026-12-11-vlckuv-rad-design.md`

## Globální omezení

- Čeština, krátká pomlčka „–“, žádné „—“.
- Rozestupy 1,7 m v řadě a 3,2 m mezi řadami, mezera stracenců 4 m, rychlost 0,9 m/s.
- Data šiků podle originálu (Erben), ne podle překladu (překlad u 400 vynechává „po 7“).
- Chyby v součtu (500 → 510, 7000 → 6000) zůstávají, jak jsou v textu.
- Nesmí se rozbít `/vlckuv-heerzug` (sdílí `dav.js`).

## Na co se zaměřit při kontrole

1. Rychlé přepínání šiků: staré instance nesmí zůstat ve scéně a paměť nesmí růst.
2. 8000 jezdců (16 000 kusů) musí být plynulé jako Heerzug a kamera musí šik pokrýt.
3. Přepnutí šiku za jízdy: kamera se přesune na nový šik, nezůstane u staré ujeté dráhy.
4. Úzký mobilní displej: 17 tlačítek nesmí zakrýt scénu a panel se musí dát sbalit.
5. Neznámý `?jezdcu=` musí spadnout na 200.

---

### Úkol 1: `public/vlckuv-rad/rad.js` – data a stavba

**Rozhraní:**
- `export const SIKY`: pole 17 objektů tvaru `{ pocet, citat, oddily: [{ jm, pocet, rady: [..], pak, vudcu, doplneno? }], honci?, posilci?, korouhev?, poznamky: [] }`.
- `export function postavSik(sik, jezdci, seed = 1490)` vrací `{ kusy, jednotky, pocty, oddily: [{ jm, x0, x1, z0, z1, pocet }] }`.
- Kusy a jednotky mají stejný tvar jako ve `vojsko.js`.
- `export class Pochod`: `update(dt)` nastaví `px, pz, prot, ujeto`.

- [ ] Kontrola v `scratchpad/overit_rad.mjs` (Node, falešná `jezdci` meta). Pro každý šik musí platit:
  - jezdců = součet oddílů + vůdci;
  - 500 → 510 v oddílech a 7000 → 6000;
  - každý oddíl má řady přesně podle `rady` a `pak` (poslední řada může být neúplná);
  - stracence nepřekrývají voj (mezera ≥ 4 m);
  - špice oddílů mají stejné x.
- [ ] Spustit kontrolu. Má selhat, dokud `rad.js` neexistuje.
- [ ] Napsat `rad.js`.
- [ ] Kontrola musí vypsat `KONTROLA OK`.

### Úkol 2: opakovatelný `Dav.postav()`

**Soubor:** `public/vlckuv-heerzug/dav.js`, `postav()`.

- [ ] Na začátku `postav()` pro každou část každého typu: odebrat `c.lods` z `koren`, `geometry.dispose()` a `im.dispose()`, pak `c.lods = null`.
- [ ] Zvednout import ve `vlckuv-heerzug/index.html` na `dav.js?v=2` a ověřit, že `/vlckuv-heerzug` jde jako dřív (fps, bez chyb v konzoli).

### Úkol 3: stránka `public/vlckuv-rad/index.html` a rewrite

- [ ] Panel:
  - 18 tlačítek ve čtyřech řádcích;
  - pohledy Celek, Plán, Špice;
  - Pauza a Popisky;
  - citát, „postaveno“, poznámky, autoři, stav.
- [ ] Načtení: meta všech jezdců → kotvy otěží → modely jezdců a koní → `pripravTyp` → `postavSik(200)`.
- [ ] Přepnutí šiku: `postavSik` → `dav.postav` → nový `Pochod` → `nastavPohled`. Popisky oddílů jsou HTML štítky promítnuté nad oddíly.
- [ ] `next.config.js`: rewrite `/vlckuv-rad` → `/vlckuv-rad/index.html`.
- [ ] Ověřit v prohlížeči (Playwright, no-cache server):
  - všech 18 šiků, každý pohled;
  - rychlé proklikání 100 → 8000 → 100;
  - fps u 8000;
  - mobil 390×844;
  - konzole bez chyb.

### Úkol 4: build a nasazení

- [ ] `npx eslint next.config.js` a `npm run build`. Potom uklidit sitemap (`rm -f public/sitemap.xml public/sitemap-0.xml && git checkout -- public/robots.txt`).
- [ ] Commit, push do main, ověřit produkci.
