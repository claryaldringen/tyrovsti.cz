// Zvuky střelby ve scénách Vlčkova řádu. Martin 2026-12-19: „Můžeš do všech scén, kde je střelba přidat její zvuky?
// Ruční palné zbraně vyšší štěknutí, houfnice hlubší štěknutí.“ a „Cvaknutí kuše by bylo fajn.“
//
// Bez nahrávek: po prvním gestu (klik, klávesa – prohlížeče jinak zvuk nepustí) se každý typ zbraně jednou
// syntetizuje ve Web Audio (OfflineAudioContext: šum přes pásmové a dolní propusti s obálkami, oscilátor s klesající
// výškou) do několika variant. Výstřel pak přehraje náhodnou variantu náhodnou rychlostí (výška a délka ±5 %, s variantou
// dohromady ±10–15 %) přes cestu podle polohy vůči kameře: hlasitost klesá se vzdáleností, dolní propust zdálky
// tlumí výšky (zbude dunění), stereo podle směru a rána přijde se zpožděním podle rychlosti zvuku – 343 m/s v čase
// scény, takže při 4× za čtvrtinu. Ruční zbraně dál než 1,5 km a kuše dál než 300 m nehrají.
//
// Přehrávač (index.html) hlásí výstřely z kroku scény dopředu (vystrel) a pak přehraný úsek času scény (krok). Zvuk
// zazní, když jeho příchod ke kameře padne do přehraného úseku: při pauze se nehraje nic nového (co zní, dozní), při
// přetáčení zpět ticho (ticho), při skoku v čase (na začátek, jiná scéna) se fronta zahodí (vycisti) a výstřel mimo
// právě přehraný úsek se nepřehraje. Při 1× a 4× zazní každý výstřel palné zbraně, při 16× a 64× se prořeďují (méně
// hlasů najednou i za sekundu, houfnice mají přednost). Kuše mají nejnižší přednost a nejvýš pár cvaknutí za sekundu
// při každé rychlosti (u Švýcarů střílí stovky koněberců). Zvuk stav scény nemění (vlastní náhoda podle výstřelu).
// Martin 2026-12-23: „cvakání kuší je moc hlasité. Stiš ho a přidej svist.“ – cvaknutí na třetinu a s každým
// cvaknutím (ve stejném hlase – prořeďování, vzdálenost, propust, stereo, zpoždění i ticho při přetáčení společné)
// hned po lupnutí tětivy svist šipky v letu, hlasitější než cvaknutí: šum přes úzké pásmo s klesající výškou a lehký
// tón, zní po dobu letu (~0,6 s); při 4× jen po dobu letu v čase diváka, při 16× a 64× se nehraje (šipka přeletí za
// pár snímků). Sám se svist nehlásí.
// Čistý JS – test v Node s podvrženým AudioContextem (overit_zvuky.mjs).

export const RYCHLOST_ZVUKU = 343;                  // m/s
// typy zvuků: priorita (vyšší má přednost), hlas (hlasitost zblízka), ref (m – v té vzdálenosti poloviční), max (m –
// dál nehraje), delka (s – zvuk varianty bez dozvuku prostoru), variant (kolik se jich syntetizuje)
export const TYPY = {
  houfnice: { priorita: 3, hlas: 1, ref: 300, max: 8000, delka: 2.6, variant: 4 },
  hákovnice: { priorita: 2, hlas: 0.8, ref: 110, max: 1500, delka: 0.65, variant: 5 },
  ručnice: { priorita: 1, hlas: 0.6, ref: 80, max: 1500, delka: 0.5, variant: 6 },
  kuše: { priorita: 0, hlas: 0.075, ref: 25, max: 300, delka: 0.12, variant: 4 },   // Martin 2026-12-23: dřív 0,22
  svist: { priorita: 0, hlas: 0.09, ref: 25, max: 300, delka: 0.62, variant: 4, doprovod: true },   // jen s cvaknutím
};
// Recepty syntézy (časy v s od výstřelu, frekvence v Hz): složka je šum přes filtr (sum: typ filtru BiquadFilter)
// nebo oscilátor (ton: tvar vlny); f je frekvence filtru nebo tónu, [od, do] klesá exponenciálně za ramp s; obálka:
// od (zpoždění), nabeh (náběh na hlas), drz (do kdy hlas drží, nepovinné), spad (do kdy dozní na tisícinu). Varianta
// posune všechny frekvence o ±10 % a časy o ±12 %.
export const RECEPTY = {
  // ruční palné zbraně: krátké ostré štěknutí – prásknutí šumu vysoko, štěk s klesající výškou, krátký dozvuk
  ručnice: [
    { sum: "bandpass", f: 2600, q: 0.9, nabeh: 0.0008, spad: 0.08, hlas: 1 },           // prásknutí
    { sum: "highpass", f: 4000, q: 0.7, nabeh: 0.0005, spad: 0.025, hlas: 0.5 },        // ostrý okraj
    { ton: "triangle", f: [360, 120], ramp: 0.04, nabeh: 0.002, spad: 0.11, hlas: 0.45 },   // štěk
    { sum: "lowpass", f: 1500, q: 0.6, od: 0.004, nabeh: 0.01, spad: 0.42, hlas: 0.2 },  // dozvuk
  ],
  // hákovnice: totéž plnější a hlubší, delší dozvuk
  hákovnice: [
    { sum: "bandpass", f: 1700, q: 0.8, nabeh: 0.001, spad: 0.11, hlas: 1 },
    { sum: "highpass", f: 3000, q: 0.7, nabeh: 0.0006, spad: 0.03, hlas: 0.35 },
    { ton: "triangle", f: [240, 75], ramp: 0.06, nabeh: 0.002, spad: 0.17, hlas: 0.6 },
    { sum: "lowpass", f: 1000, q: 0.6, od: 0.005, nabeh: 0.015, spad: 0.6, hlas: 0.28 },
  ],
  // houfnice: hlubší štěknutí – nízká rána se sub-basem, dlouhý dozvuk a zadunění (ozvěna od terénu)
  houfnice: [
    { sum: "bandpass", f: 800, q: 0.7, nabeh: 0.0015, spad: 0.14, hlas: 0.8 },          // štěk
    { ton: "sine", f: [90, 32], ramp: 0.35, nabeh: 0.004, spad: 0.95, hlas: 1 },         // sub-bas
    { ton: "triangle", f: [150, 50], ramp: 0.12, nabeh: 0.003, spad: 0.3, hlas: 0.35 },  // tělo rány
    { sum: "lowpass", f: 380, q: 0.7, od: 0.005, nabeh: 0.03, spad: 2, hlas: 0.45 },     // dozvuk
    { sum: "lowpass", f: [260, 140], ramp: 1.2, q: 1, od: 0.18, nabeh: 0.25, spad: 2.4, hlas: 0.3 },   // zadunění
  ],
  // kuše: tiché suché cvaknutí spouště a lupnutí tětivy o dřevo (švih šipky je svist níž)
  kuše: [
    { sum: "bandpass", f: 4500, q: 2.5, nabeh: 0.0004, spad: 0.012, hlas: 0.6 },         // spoušť
    { sum: "bandpass", f: 1600, q: 1.4, od: 0.022, nabeh: 0.0008, spad: 0.05, hlas: 1 }, // tětiva
    { ton: "sine", f: [210, 130], ramp: 0.03, od: 0.022, nabeh: 0.002, spad: 0.06, hlas: 0.35 },   // dřevo
  ],
  // svist šipky v letu: hvízdavý šum přes úzké pásmo s klesající výškou (šipka odlétá), pod ním širší šelest a lehký tón
  svist: [
    { sum: "bandpass", f: [3400, 1500], ramp: 0.55, q: 7, nabeh: 0.07, drz: 0.28, spad: 0.6, hlas: 1 },     // hvízdnutí
    { sum: "bandpass", f: [1300, 650], ramp: 0.55, q: 1.6, nabeh: 0.05, drz: 0.22, spad: 0.55, hlas: 0.3 },  // šelest
    { ton: "sine", f: [2700, 1250], ramp: 0.55, od: 0.02, nabeh: 0.1, drz: 0.24, spad: 0.5, hlas: 0.03 },  // tón
  ],
};
// prořeďování podle rychlosti přehrávání: hlasů najednou nejvýš (z toho houfnic – mají své hlasy, ostatní zbytek),
// nových palných za sekundu skutečného času (null = bez omezení – při 1× a 4× zazní každý výstřel, hlasy jsou jen
// pojistka) a zásoba (kolik jich smí najednou)
const LIMITY = [
  { do: 4, hlasu: 256, houfnic: 256, zaSekundu: null, zasoba: 0 },
  { do: 16, hlasu: 12, houfnic: 5, zaSekundu: 12, zasoba: 3 },
  { do: Infinity, hlasu: 8, houfnic: 3, zaSekundu: 8, zasoba: 2 },
];
export const limitPro = (rychlost) => LIMITY.find((l) => rychlost <= l.do);
const REZERVA = 2;                                   // žetonů, které si houfnice smějí půjčit (přednost)
const PORADI = { houfnice: 2, hákovnice: 1, ručnice: 1, kuše: 0 };   // kdo dřív dostane hlas, když jich je málo
export const KUSE = { zaSekundu: 3, zasoba: 1, rezerva: 4 };   // cvaknutí kuší za sekundu při každé rychlosti
// svist: začne po s po cvaknutí (lupnutí tětivy), zní nejvýš let s času scény (let šipky 25–35 m při 45 m/s, v čase
// diváka let / rychlost, konec dozní za dozneni s), jen do rychlosti doRychlosti
export const SVIST = { po: 0.022, let: 0.65, dozneni: 0.04, doRychlosti: 4 };
const HLASITOST = 0.8;                               // celková
const LATENCE = 0.01;                                // s – rezerva plánování v AudioContextu
const KLIC = "tyrovsti-animace-zvuk";                // localStorage: "0" = vypnuto (výchozí zapnuto)

// hlasitost (0–1 z hlas typu), dolní propust (Hz) a stereo (−1…1) výstřelu ve vzdálenosti d (m)
export const zesileni = (typ, d) => TYPY[typ].hlas * TYPY[typ].ref / (TYPY[typ].ref + d);
export const propust = (d) => Math.max(160, Math.min(20000, 20000 / (1 + d / 50)));

// stálá náhoda (mulberry32)
function nahoda(seme) {
  let a = seme >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let x = a;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}
const semeVystrelu = (t, b) => (Math.imul(Math.round(t * 1000) | 0, 0x9E3779B1) ^ Math.imul(Math.round(b[0] * 64) | 0, 0x85EBCA77) ^
  Math.imul(Math.round(b[2] * 64) | 0, 0xC2B2AE3D)) >>> 0;

// jedna složka receptu do offline kontextu o od času t0 s posunem výšky p a délky l
function slozka(o, sum, c, t0, p, l) {
  const g = o.createGain();
  g.gain.value = 0;
  g.connect(o.destination);
  const od = t0 + (c.od || 0) * l, vrchol = od + c.nabeh * l, konec = od + c.spad * l;
  g.gain.setValueAtTime(0, od);
  g.gain.linearRampToValueAtTime(c.hlas, vrchol);
  if (c.drz) g.gain.setValueAtTime(c.hlas, od + c.drz * l);   // drží, pak dozní
  g.gain.exponentialRampToValueAtTime(c.hlas * 0.001, konec);
  g.gain.setValueAtTime(0, konec + 0.001);
  const f = Array.isArray(c.f) ? c.f : [c.f];
  const ladit = (param) => {
    param.setValueAtTime(f[0] * p, od);
    if (f[1]) param.exponentialRampToValueAtTime(f[1] * p, od + c.ramp * l);
  };
  if (c.ton) {
    const osc = o.createOscillator();
    osc.type = c.ton;
    ladit(osc.frequency);
    osc.connect(g);
    osc.start(od);
    osc.stop(konec + 0.01);
  } else {
    const fl = o.createBiquadFilter();
    fl.type = c.sum;
    fl.Q.value = c.q ?? 1;
    ladit(fl.frequency);
    sum.connect(fl).connect(g);
  }
}

// syntéza typu: varianty za sebou v jednom bufferu (slot s na variantu), každá vyrovnaná na stejnou špičku
export async function syntetizuj(OAC, sampleRate, typ, seme = 1) {
  const T = TYPY[typ], r = nahoda(0x5EED0000 + seme * 7919);
  const slot = Math.ceil(T.delka * 1.15 * sampleRate), n = slot * T.variant;
  const o = new OAC(1, n, sampleRate);
  const sumBuf = o.createBuffer(1, n, sampleRate), d = sumBuf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = r() * 2 - 1;
  const sum = o.createBufferSource();
  sum.buffer = sumBuf;
  sum.start(0);
  for (let v = 0; v < T.variant; v++) {
    const p = 1 + (r() - 0.5) * 0.2, l = 1 + (r() - 0.5) * 0.24;
    for (const c of RECEPTY[typ]) slozka(o, sum, c, (v * slot) / sampleRate + 0.002, p, l);
  }
  const buf = await o.startRendering(), x = buf.getChannelData(0);
  for (let v = 0; v < T.variant; v++) {
    let m = 0;
    for (let i = v * slot; i < (v + 1) * slot; i++) m = Math.max(m, Math.abs(x[i]));
    if (m > 0) for (let i = v * slot; i < (v + 1) * slot; i++) x[i] *= 0.9 / m;
  }
  return { buf, slot: slot / sampleRate, variant: T.variant };
}

export class Zvuky {
  // kamera: { position: {x, y, z}, matrixWorld: { elements } } (THREE.Camera); AC, OAC: konstruktory AudioContext
  // a OfflineAudioContext (v testu podvržené); uloziste: localStorage (volba zapnuto/vypnuto)
  constructor({ kamera, AC = globalThis.AudioContext || globalThis.webkitAudioContext, OAC = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext, uloziste = null } = {}) {
    this.kamera = kamera;
    this.AC = AC;
    this.OAC = OAC;
    this.uloziste = uloziste;
    let z = true;
    try { z = uloziste?.getItem(KLIC) !== "0"; } catch { /* bez úložiště – zapnuto */ }
    this._zapnuto = z && !!AC && !!OAC;
    this.ctx = null;
    this.zvuky = null;                                 // typ → { buf, slot, variant } po syntéze
    this.nove = [];                                    // výstřely nahlášené v tomto snímku
    this.fronta = [];                                  // { typ, bod, t, tPrich, d } čekají na příchod ke kameře
    this.hlasy = [];                                   // { typ, priorita, kdy, konec, g, src, pan, mizi }
    this._znejici = 0;
    this._houfnic = 0;                                 // z toho houfnic
    this.zetony = 0;                                   // palné: žetony za sekundu (16×, 64×)
    this.zetonyKuse = KUSE.zasoba;
    this.posledni = null;                              // čas AudioContextu posledního kroku
    this.naHlas = null;                                // test: (info) při každém přehraném zvuku
    this.naZahozeni = null;                            // test: (info, důvod) při zahozeném výstřelu
    this.casMs = 0;                                    // průměrný čas modulu na snímek (ms)
    this._ms = 0;                                      // čas modulu v tomto snímku
  }

  get zapnuto() { return this._zapnuto; }
  get bezi() { return this.ctx?.state === "running"; }
  get podporovano() { return !!this.AC && !!this.OAC; }   // prohlížeč umí Web Audio

  // po gestu uživatele: vytvoří nebo obnoví AudioContext a syntetizuje zvuky (jednou)
  odemkni() {
    if (!this._zapnuto) return;
    if (!this.ctx) {
      try { this.ctx = new this.AC(); } catch { this._zapnuto = false; return; }
      const komp = this.ctx.createDynamicsCompressor();     // salvy: stovky ran najednou nepřebudí
      komp.threshold.value = -20;
      komp.knee.value = 10;
      komp.ratio.value = 8;
      komp.attack.value = 0.003;
      komp.release.value = 0.3;
      komp.connect(this.ctx.destination);
      this.vystup = this.ctx.createGain();
      this.vystup.gain.value = HLASITOST;
      this.vystup.connect(komp);
      const sr = this.ctx.sampleRate;
      Promise.all(Object.keys(TYPY).map((typ, i) => syntetizuj(this.OAC, sr, typ, i + 1).then((z) => [typ, z])))
        .then((p) => { this.zvuky = Object.fromEntries(p); })
        .catch(() => { this.zvuky = null; });
    }
    if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
  }

  // zapnout / vypnout (z tlačítka – gesto); volba se pamatuje
  nastav(zapnuto) {
    this._zapnuto = !!zapnuto && !!this.AC && !!this.OAC;
    try { this.uloziste?.setItem(KLIC, this._zapnuto ? "1" : "0"); } catch { /* bez úložiště */ }
    if (this._zapnuto) {
      this.odemkni();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      this.vystup.gain.cancelScheduledValues(now);
      this.vystup.gain.setValueAtTime(HLASITOST, now);
    } else if (this.ctx) {
      this.vycisti();
      const ctx = this.ctx, now = ctx.currentTime;
      this.vystup.gain.cancelScheduledValues(now);
      this.vystup.gain.setValueAtTime(this.vystup.gain.value, now);
      this.vystup.gain.linearRampToValueAtTime(0, now + 0.08);
      setTimeout(() => { if (!this._zapnuto && ctx.state === "running") ctx.suspend().catch(() => {}); }, 150);
    }
  }

  // výstřel typu typ z bodu [x, y, z] v čase scény t (z kroku dopředu, který se právě přehrál)
  vystrel(typ, bod, t) {
    if (!this._zapnuto || !this.zvuky || !TYPY[typ] || TYPY[typ].doprovod || !bod) return;
    const z = performance.now();
    const p = this.kamera.position, d = Math.hypot(bod[0] - p.x, bod[1] - p.y, bod[2] - p.z);
    if (d > TYPY[typ].max) this.naZahozeni?.({ typ, t, d }, "daleko");
    else this.nove.push({ typ, bod, t, d, tPrich: t + d / RYCHLOST_ZVUKU });
    this._ms += performance.now() - z;
  }

  // přehraný úsek času scény (t0, t1] za dtReal s skutečného času při rychlosti rychlost: naplánuje zvuky, jejichž
  // příchod ke kameře do úseku padne (úsek se přehraje v AudioContextu o snímek později, se stejnými rozestupy)
  krok(t0, t1, dtReal, rychlost) {
    const z = performance.now();
    if (!this.ctx || !this.zvuky || !this._zapnuto || t0 === undefined || t1 === undefined || !(t1 > t0) || !(dtReal > 0)) {
      if (this.nove.length) this.nove.length = 0;
      this.zmereno(z);
      return;
    }
    const ctx = this.ctx, now = ctx.currentTime;
    for (const v of this.nove) {                       // jen výstřely z právě přehraného úseku (ne dávka po skoku)
      if (v.t >= t0 - 1e-6 && v.t <= t1 + 1e-6) this.fronta.push(v);
      else this.naZahozeni?.(v, "mimo úsek");
    }
    this.nove.length = 0;
    // uplynulý skutečný čas: žetony prořeďování
    const uplynulo = this.posledni === null ? dtReal : Math.max(0, now - this.posledni);
    this.posledni = now;
    const L = limitPro(rychlost);
    this.zetony = L.zaSekundu === null ? 0 : Math.min(L.zasoba, this.zetony + uplynulo * L.zaSekundu);
    this.zetonyKuse = Math.min(KUSE.zasoba, this.zetonyKuse + uplynulo * KUSE.zaSekundu);
    this.uklid(now);
    if (!this.fronta.length) { this.zmereno(z); return; }
    const ted = [];
    this.fronta = this.fronta.filter((v) => (v.tPrich <= t1 + 1e-9 ? (ted.push(v), false) : true));
    // pořadí při prořeďování: houfnice, pak ručnice a hákovnice podle času (střídají se), kuše nakonec
    if (ted.length > 1) ted.sort((a, b) => PORADI[b.typ] - PORADI[a.typ] || a.tPrich - b.tPrich);
    const meritko = dtReal / (t1 - t0);
    for (const v of ted) {
      const kdy = now + LATENCE + Math.max(0, v.tPrich - t0) * meritko;
      const T = TYPY[v.typ];
      const malych = this._znejici - this._houfnic, volnych = L.hlasu - L.houfnic;   // hlasy ručnic, hákovnic a kuší
      if (v.typ === "kuše") {                          // nejnižší přednost: jen pár za sekundu a když zbývají hlasy
        const plno = L.zaSekundu === null ? this._znejici >= L.hlasu - KUSE.rezerva : malych >= volnych - KUSE.rezerva;
        if (this.zetonyKuse < 1 || plno) { this.naZahozeni?.(v, "prořeďování"); continue; }
        this.zetonyKuse--;
      } else if (L.zaSekundu === null) {               // 1×, 4×: každá rána; plno jen v krajním případě – houfnice uvolní hlas
        if (this._znejici >= L.hlasu && !(T.priorita === 3 && this.uvolni(now))) { this.naZahozeni?.(v, "hlasy"); continue; }
      } else if (T.priorita === 3) {                   // 16×, 64×: houfnice mají své hlasy a smějí si půjčit žetony
        if (this.zetony < 1 - REZERVA) { this.naZahozeni?.(v, "prořeďování"); continue; }
        if (this._houfnic >= L.houfnic) { this.naZahozeni?.(v, "hlasy"); continue; }
        this.zetony--;
      } else {
        if (this.zetony < 1) { this.naZahozeni?.(v, "prořeďování"); continue; }
        if (malych >= volnych) { this.naZahozeni?.(v, "hlasy"); continue; }
        this.zetony--;
      }
      this.prehraj(v, kdy, rychlost);
    }
    this.zmereno(z);
  }

  // čas modulu ve snímku (vystrel + krok) do průměru
  zmereno(z) {
    this.casMs = 0.95 * this.casMs + 0.05 * (this._ms + performance.now() - z);
    this._ms = 0;
  }

  // znějící hlasy (bez těch, které právě ztichají)
  get znejici() { return this._znejici; }

  // dohrané hlasy pryč (odpojit od výstupu)
  uklid(now) {
    if (!this.hlasy.length) return;
    let n = 0, nh = 0;
    this.hlasy = this.hlasy.filter((h) => {
      if (h.konec > now) {
        if (!h.mizi) { n++; if (h.priorita === 3) nh++; }
        return true;
      }
      h.pan.disconnect();
      return false;
    });
    this._znejici = n;
    this._houfnic = nh;
  }

  // uvolní hlas pro houfnici (jen v krajním případě při 1× a 4×): nejstarší znějící hlas nižší priority ztlumí → true
  uvolni(now) {
    let j = null;
    for (const h of this.hlasy) if (!h.mizi && h.priorita < 3 && (!j || h.kdy < j.kdy)) j = h;
    if (!j) return false;
    this.ztlum(j, now, 0.03);
    return true;
  }

  prehraj(v, kdy, rychlost) {
    const ctx = this.ctx, Z = this.zvuky[v.typ], r = nahoda(semeVystrelu(v.t, v.bod));
    const varianta = Math.floor(r() * Z.variant) % Z.variant, rate = 1 + (r() - 0.5) * 0.1;
    // poloha vůči kameře teď (při příchodu): vzdálenost, stereo podle pravé osy kamery
    const p = this.kamera.position, e = this.kamera.matrixWorld?.elements;
    const dx = v.bod[0] - p.x, dz = v.bod[2] - p.z, d = Math.hypot(dx, v.bod[1] - p.y, dz), h = Math.hypot(dx, dz);
    let pan = 0;
    if (e && h > 1e-6) {
      const rl = Math.hypot(e[0], e[2]) || 1;
      pan = Math.max(-1, Math.min(1, (dx * e[0] + dz * e[2]) / (h * rl))) * 0.85;
    }
    const zes = zesileni(v.typ, d), fc = propust(d);
    const src = ctx.createBufferSource();
    src.buffer = Z.buf;
    src.playbackRate.value = rate;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = fc;
    lp.Q.value = -3;                                   // bez převýšení u mezní frekvence
    const g = ctx.createGain();
    g.gain.value = zes;
    const st = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
    if (st.pan) st.pan.value = pan;
    src.connect(lp).connect(g).connect(st).connect(this.vystup);
    src.start(kdy, varianta * Z.slot, Z.slot);
    let konec = kdy + Z.slot / rate, svist = null;
    // kuše: svist šipky ve stejném hlase (stejná propust, stereo, ztlumení), hlasitost svistu vůči cvaknutí
    const S = v.typ === "kuše" && rychlost <= SVIST.doRychlosti ? this.zvuky.svist : null;
    if (S) {
      const vs = Math.floor(r() * S.variant) % S.variant, s2 = ctx.createBufferSource(), gs = ctx.createGain();
      const zs = zesileni("svist", d), kdyS = kdy + SVIST.po / rate, cele = S.slot / rate, D = Math.min(cele, SVIST.let / rychlost);
      s2.buffer = S.buf;
      s2.playbackRate.value = rate;
      gs.gain.value = zs / zes;
      if (D < cele) {                                  // zrychleně: jen po dobu letu, konec rychle dozní
        gs.gain.setValueAtTime(zs / zes, kdyS + Math.max(0, D - SVIST.dozneni));
        gs.gain.linearRampToValueAtTime(0, kdyS + D);
      }
      s2.connect(gs).connect(lp);
      s2.start(kdyS, vs * S.slot, D * rate);
      konec = Math.max(konec, kdyS + D);
      svist = { kdy: kdyS, konec: kdyS + D, zesileni: zs, src: s2, g: gs, varianta: vs };
    }
    const hlas = { typ: v.typ, priorita: TYPY[v.typ].priorita, kdy, konec, g, src, svist: svist?.src ?? null, pan: st, mizi: false };
    this.hlasy.push(hlas);
    this._znejici++;
    if (hlas.priorita === 3) this._houfnic++;
    this.naHlas?.({ hlas, typ: v.typ, t: v.t, tPrich: v.tPrich, kdy, konec, d, dVystrel: v.d, zesileni: zes, propust: fc, pan, rate, varianta, rychlost, svist });
  }

  // hlas rychle ztlumit (za s) a zastavit; odpojí se při úklidu
  ztlum(h, now, za = 0.06) {
    if (h.mizi) return;
    h.mizi = true;
    this._znejici--;
    if (h.priorita === 3) this._houfnic--;
    if (h.konec <= now) return;
    try {
      h.g.gain.cancelScheduledValues(now);
      h.g.gain.setValueAtTime(h.kdy > now ? 0 : h.g.gain.value, now);
      h.g.gain.linearRampToValueAtTime(0, now + za);
      h.src.stop(Math.max(now + za + 0.01, h.kdy));
    } catch { /* už dohrál */ }
    try { h.svist?.stop(Math.max(now + za + 0.01, h.kdy)); } catch { /* už dohrál */ }
    h.konec = Math.min(h.konec, Math.max(now + za + 0.02, h.kdy + 0.01));
  }

  // přetáčení zpět: fronta pryč, co zní, rychle ztichne
  ticho() {
    this.nove.length = 0;
    if (this.fronta.length) this.fronta.length = 0;
    if (!this.hlasy.length || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.uklid(now);
    for (const h of this.hlasy) this.ztlum(h, now);
  }

  // skok v čase (na začátek, jiná scéna): fronta pryč; doznit = co zní, nechat doznít (scéna začala znovu ve smyčce)
  vycisti(doznit = false) {
    if (doznit) { this.nove.length = 0; this.fronta.length = 0; } else this.ticho();
  }
}
