// Počty živých nad jednotkami scény Velké vojsko proti Švýcarům (tazeni.js). Martin 2026-12-23: „můžeš dát nad každou
// jednotku label, kolik v ní je lidí, ať vidím ztráty?“ – jen dočasně pro něj: štítky jsou jen s ?pocty v adrese
// (index.html), divák o nich neví (žádné tlačítko ani text v panelu), jen v téhle scéně a jen počet živých (žádné
// názvy ani ztráty). Čistý JS – bere ho stránka a testy (overit_pocty.mjs).
//
// Jednotka = původní oddíl stavby (st.telesa), ať jsou jeho lidé kdekoli: tři švýcarské čtverce, korouhev předvoje,
// praporec sv. Adriána, koněberci (těleso „koněberci“ – ti vyslaní napřed – a „dvě stě“ dohromady), honci, posilci
// a valný hauf (voje šiků pro 500 a 1000), každý stracenec zvlášť (posilců vlevo a vpravo; tisíce vlevo a vpravo –
// šik střelců jedné strany je ve stavbě po skupinách, tady zase jeden) a každý pěší šik. Děla a vozatajové jednotkou
// nejsou. U jízdy se počítá jezdec (lidé, ne koně).
//
// Kdo padl: kus s padTs <= t – stejně jako ho klade PohybTazeni.poloz (pěší i jezdec; čas pádu stavba určí napevno).
// Počet živých = členů − pádů do t (binárně v seřazených časech pádů), takže sedí s časem scény i při přetáčení zpět
// a skocích. Štítek visí nad těžištěm živých: když se jednotka rozptýlí, nad největším hloučkem (mřížka po HLOUCEK m,
// sousední buňky = jeden hlouček) – dokud ho jiný hlouček jasně nepřeroste (PREROSTE), zůstane nad tím svým, aby
// mezi dvěma podobnými nepřeskakoval. Kdo ujel za okraj mapy (skryt), do štítku se nepočítá – když jsou za
// okrajem všichni, štítek zmizí. Hloučky se počítají pár× za sekundu (PREPOCET_MS; po skoku v čase hned a znovu od
// největšího), mezi tím štítek jede se vzorkem členů hloučku (VZOREK), takže se pohybuje plynule a snímek stojí jen
// pár desítek čtení na jednotku. Když štítek přejde k jinému hloučku (nebo se jeho hlouček rozdělí či spojí s jiným),
// nepřeskočí, ale do PRECHOD_MS (skutečného času) dojede.

export const HLOUCEK = 40;            // m – buňka mřížky hloučků (živí v sousedních buňkách jsou jeden hlouček)
export const VZOREK = 24;             // členů hloučku, se kterými štítek jede mezi přepočty
export const PREPOCET_MS = 250;       // ms – jak často (skutečného času) se hloučky přepočítají, když běží čas scény
export const SKOK = 30;               // s – skok v čase scény (na začátek, smyčka dronu): hloučky hned a od největšího
export const PREROSTE = 2;            // štítek přejde k jinému hloučku, až je tolikrát větší než ten jeho
export const PRECHOD_MS = 150;        // ms – časová konstanta dojetí štítku k novému hloučku (za 3× tolik je skoro tam)

// jméno jednotky tělesa (koněberci napřed a zbylé dvě stě jsou jeden oddíl; šik střelců tisíce po skupinách)
const jmenoJednotky = (T) => (T.jm === "dvě stě" ? "koněberci" : T.jm.replace(/^(střelci 1000 \S+) \d+$/, "$1"));
// pořadí = přednost štítku, když se překrývají: Švýcaři, naše jízda, stracence, pěší šiky
const prednost = (T) => (T.nep ? 0 : T.pesi ? 3 : T.strelci ? 2 : 1);

// jednotky stavby: [{ jm, clenove: [kus], pady: Float64Array (časy pádů vzestupně) }] v pořadí přednosti
export function jednotkyTazeni(st) {
  const m = new Map();
  const telesa = st.telesa.map((T, i) => [T, i]).sort((a, b) => prednost(a[0]) - prednost(b[0]) || a[1] - b[1]);
  for (const [T] of telesa) {
    const jm = jmenoJednotky(T);
    if (!m.has(jm)) m.set(jm, { jm, clenove: [] });
    // jízda: jezdec jednotky (kůň jede s ním, padá s ním), pěší: kus
    m.get(jm).clenove.push(...(T.jednotky.length ? T.jednotky.map((u) => u.kusy.jezdec) : T.kusy));
  }
  // písmeno jednotky (2026-12-26: „ať víme, o kterém houfu se bavíme“): čtverce A–C, naše jízda, stracence, pěší šiky, za Z
  // AA, AB …; švýcarská jízda a kdo zbyl z potyčky až na konec
  const L = [...m.values()], pozdeji = (j) => (/korouhev|Adrián|praporec/i.test(j.jm) ? 2 : /^(koněberci|honci)$/.test(j.jm) ? 1 : 0);
  const pismena = new Map(L.map((j, i) => [j, i]).sort((p, r) => pozdeji(p[0]) - pozdeji(r[0]) || p[1] - r[1]).map(([j], i) => [j, i < 26 ? String.fromCharCode(65 + i) : "A" + String.fromCharCode(39 + i)]));
  return L.map((j) => {
    const pady = Float64Array.from(j.clenove.map((k) => k.padTs).filter(Number.isFinite)).sort();
    return { ...j, pady, pismeno: pismena.get(j) };
  });
}

// kolik pádů je do času t (padTs <= t): binárně
const padluDo = (pady, t) => {
  let a = 0, b = pady.length;
  while (a < b) { const c = (a + b) >> 1; if (pady[c] <= t) a = c + 1; else b = c; }
  return a;
};
export const zivychVCase = (j, t) => j.clenove.length - padluDo(j.pady, t);

// hloučky živých a viditelných členů v čase t (kusy stojí v t) → [{ clenove, x, y, z }] (těžiště), od největšího
export function hloucky(clenove, t) {
  const bunky = new Map(), kl = (ix, iz) => (ix + 32768) * 65536 + iz + 32768;
  for (const k of clenove) {
    if (k.padTs <= t || k.skryt) continue;
    const ix = Math.floor(k.px / HLOUCEK), iz = Math.floor(k.pz / HLOUCEK), q = kl(ix, iz);
    let b = bunky.get(q);
    if (!b) bunky.set(q, (b = { ix, iz, ks: [], hotovo: false }));
    b.ks.push(k);
  }
  const vysledek = [];
  for (const b0 of bunky.values()) {
    if (b0.hotovo) continue;
    b0.hotovo = true;
    const fronta = [b0], ks = [];
    while (fronta.length) {
      const b = fronta.pop();
      for (const k of b.ks) ks.push(k);
      for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) {
        const s = bunky.get(kl(b.ix + dx, b.iz + dz));
        if (s && !s.hotovo) { s.hotovo = true; fronta.push(s); }
      }
    }
    let x = 0, y = 0, z = 0;
    for (const k of ks) { x += k.px; y += k.py || 0; z += k.pz; }
    vysledek.push({ clenove: ks, x: x / ks.length, y: y / ks.length, z: z / ks.length });
  }
  return vysledek.sort((a, b) => b.clenove.length - a.clenove.length);
}

// štítky: update(t, nyni) dá každé jednotce n (živých v čase t), x, y, z (kde visí) a vidim
export class Pocty {
  constructor(st) {
    // dx, dy, dz – od těžiště vzorku k těžišti hloučku; cx, cy, cz – kolik štítku ještě zbývá dojet k novému hloučku
    this.jednotky = jednotkyTazeni(st).map((j) => Object.assign(j, { n: j.clenove.length, hloucek: [], vzorek: [], dx: 0, dy: 0, dz: 0, cx: 0, cy: 0, cz: 0, x: 0, y: 0, z: 0, vidim: false }));
    this.tH = undefined;                               // čas scény a skutečný čas posledního přepočtu hloučků
    this.nyniH = -Infinity;
    this.nyniS = undefined;                            // skutečný čas minulého snímku
  }
  // hloučky znovu: hlouček štítku (navaz – ten, ve kterém je nejvíc z dosavadního vzorku, dokud ho jiný nepřeroste),
  // vzorek jeho členů a posun od těžiště vzorku k těžišti hloučku
  prepocet(t, navaz) {
    for (const j of this.jednotky) {
      const hl = hloucky(j.clenove, t);
      if (!hl.length) { j.hloucek = []; j.vzorek = []; continue; }
      let h = hl[0];
      if (navaz && j.vzorek.length && hl.length > 1) {
        const byl = new Set(j.vzorek);
        let nej = 0, moje = null;
        for (const q of hl) { let c = 0; for (const k of q.clenove) if (byl.has(k)) c++; if (c > nej) { nej = c; moje = q; } }
        if (moje && hl[0].clenove.length <= PREROSTE * moje.clenove.length) h = moje;
      }
      const n = h.clenove.length, m = Math.min(VZOREK, n);
      j.hloucek = h.clenove;
      j.vzorek = Array.from({ length: m }, (_, i) => h.clenove[Math.floor(((i + 0.5) * n) / m)]);
      const s = this.tezisteVzorku(j);
      j.dx = h.x - s[0]; j.dy = h.y - s[1]; j.dz = h.z - s[2];
    }
  }
  tezisteVzorku(j) {
    let x = 0, y = 0, z = 0;
    for (const k of j.vzorek) { x += k.px; y += k.py || 0; z += k.pz; }
    const m = j.vzorek.length;
    return [x / m, y / m, z / m];
  }
  // kde by štítek visel podle hloučku (vzorek v čase, kde právě stojí, a posun k těžišti hloučku)
  cil(j) {
    const [x, y, z] = this.tezisteVzorku(j);
    return [x + j.dx, y + j.dy, z + j.dz];
  }
  // t – čas scény (kusy už v něm stojí), nyni – skutečný čas v ms; cerstve – hloučky hned a od největšího, štítky bez
  // dojíždění (testy)
  update(t, nyni = 0, cerstve = false) {
    const utlum = this.nyniS === undefined ? 0 : Math.exp(-Math.max(0, nyni - this.nyniS) / PRECHOD_MS);
    this.nyniS = nyni;
    for (const j of this.jednotky) { j.cx *= utlum; j.cy *= utlum; j.cz *= utlum; }
    const skok = this.tH === undefined || Math.abs(t - this.tH) > SKOK;
    if (cerstve || skok || (t !== this.tH && nyni - this.nyniH >= PREPOCET_MS)) {
      const navaz = !cerstve && !skok;
      // navazuje: štítek zůstane, kde je (dosavadní hlouček v tomhle čase), a k novému hloučku dojede
      const byl = this.jednotky.map((j) => (navaz && j.vidim && j.vzorek.length ? this.cil(j).map((v, i) => v + [j.cx, j.cy, j.cz][i]) : null));
      this.prepocet(t, navaz);
      this.tH = t; this.nyniH = nyni;
      this.jednotky.forEach((j, i) => {
        const c = byl[i] && j.vzorek.length ? this.cil(j).map((v, k) => byl[i][k] - v) : [0, 0, 0];
        [j.cx, j.cy, j.cz] = c;
      });
    }
    for (const j of this.jednotky) {
      // (jen kdo je na mapě; kdo z ní ujel, se do štítku nepočítá)
      j.n = zivychVCase(j, t); for (const k of j.clenove) if (k.skryt && !(k.padTs <= t)) j.n--;
      j.vidim = j.n > 0 && j.vzorek.length > 0;
      if (!j.vidim) { j.cx = j.cy = j.cz = 0; continue; }
      const [x, y, z] = this.cil(j);
      j.x = x + j.cx; j.y = y + j.cy; j.z = z + j.cz;
    }
  }
}
