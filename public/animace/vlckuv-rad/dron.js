// Dron – kamera bitevních scén Vlčkova řádu. Martin 2026-12-22: „Šlo by udělat, aby u těch bitevních scén bylo místo
// tlačítek Celek, Plán, Špice, jedno tlačítko, které by hýbalo s kamerou tak, aby bylo vidět, kde se zrovna něco
// děje? Asi jako kdybych to natáčel dronem.“ Scéna napovídá, dron létá: scéna ze svého plánu řekne, co je v čase t
// důležité, a dron k tomu plynule letí, pomalu krouží a výšku i vzdálenost přizpůsobí tomu, co má být v záběru – bez
// střihů a skoků (omezená rychlost i zrychlení, plynulé zatáčky), nad terénem a jen ve volné části obrazu (panel
// s ovládáním kryje kus obrazu – index.html, kryto()). Bitevní scéna = situace s funkcí dron (situace.js); ostatní
// scény mají dál tlačítka Celek, Plán, Špice. Čistý JS (bez three.js) – bere ho index.html a test overit_dron.mjs.
//
// NÁPOVĚDA SCÉNY – situace.dron(stavba, t, pochod) → nápověda | null
//   Čas fází bere scéna ze svého plánu (stavba.plan.T_*, časy pochodu, kroky scénáře – nikdy natvrdo v sekundách),
//   polohy ze živého stavu (kusy: px, pz, py – kde jednotky v čase přehrávání právě jsou). Dron se ptá i na čas
//   dopředu (při rychlém přehrávání o kus napřed po směru přehrávání – co bude brzy důležité, je tam, kde to je teď),
//   funkce proto nesmí nic měnit (pochod ani kusy) a má být levná (volá se několikrát za sekundu).
//   nápověda = {
//     faze: "salva",              jméno fáze (ladění, test overit_dron.mjs – fáze jdou podle plánu scény)
//     hlavni: [kus | [x, z], …],  co musí být v záběru: kusy (čte se px, pz, py; skryté k.skryt se vynechají) nebo
//                                 pevná místa [x, z] (výška z terénu)
//     okoli?: [kus | [x, z], …],  kontext – přibere se, jen když záběr moc nezvětší (plynule do OKOLI_MAX ×)
//     min?: 40,                   m – nejmenší půlšířka záběru (malá skupina se nepřiblíží na jednoho koně)
//     sklon?: 30,                 ° nad vodorovnou (jinak podle velikosti záběru, DRON.SKLON)
//     smer?: [dx, dz],            odkud se dívat (vodorovně od cíle ke kameře); jinak strana výchozího pohledu scény
//     obeh?: 20,                  ° – jak daleko se kamera kolem cíle pomalu kývá (0 = drží směr)
//     orez?: 0.05,                podíl krajních bodů, které se smí vynechat (rozptýlená skupina, opozdilci)
//   }
//   Kde scéna nenapoví (null, prázdná nápověda), dron ukáže celou scénu (záloha – obrys scény) a pomalu krouží.
//   Scény se scénářem (Scenar) dávají nápovědu krokům scénáře (krok.dron – scenar.js, dronScenare).
//
// LET: střed záběru, vzdálenost (logaritmicky), sklon a azimut se každý blíží svému cíli s omezenou rychlostí
// a zrychlením (rychlost středu i zrychlení úměrné vzdálenosti kamery – na obrazovce se tedy pohybuje stejně zblízka
// i zdaleka); zrychlení se mění plynule. Když je nový cíl daleko, dron se při přeletu oddálí (vidí odkud i kam)
// a u cíle zase přiblíží. Dívá se ze strany výchozího pohledu scény (nebo smer z nápovědy); bez směru od scény z toho
// z několika směrů kolem ní (SMERY), odkud je záběr nejblíž, a kolem něj se pomalu kývá (OBEH, PERIODA). Sklon podle
// velikosti záběru, ale vždy tak, aby kamera byla nad terénem, okraj terénu nebyl v popředí (ctx.meze – za ním je jen
// obloha; napřed o kus výš, pak jiný směr) a cíl nezakrýval kopec. Všechno v čase diváka (ne
// scény): při 64× ani při přetáčení zpět neškube, jen se dívá dál dopředu po směru přehrávání (NAPRED × rychlost)
// a rámuje i to, co přijde. Při pauze a na konci scény se dál pomalu kývá kolem cíle; s dronem se scéna opakuje dokola
// (index.html) – před opakováním rámuje i začátek, ke kterému pak plynule přeletí.
// Stránka (index.html) dron vede jen v bitevních scénách, dokud divák kamerou nepohne sám (pak tlačítko Dron zhasne).

const RAD = Math.PI / 180;
export const DRON = {
  KV: 0.32,              // 1/s – nejvyšší rychlost středu záběru (podíl vzdálenosti kamery za sekundu)
  KA: 0.22,              // 1/s² – nejvyšší zrychlení středu záběru (podíl vzdálenosti)
  VD: 0.3, AD: 0.25,     // 1/s, 1/s² – přibližování a oddalování (ln vzdálenosti)
  VS: 6 * RAD, AS: 5 * RAD,   // rad/s, rad/s² – sklon
  VA: 8 * RAD, AA: 4 * RAD,   // rad/s, rad/s² – azimut (kroužení)
  T_V: 0.6,              // s – časová konstanta, kterou se rychlost blíží žádané (pak plynulé zrychlení)
  T_A: 0.3,              // s – zrychlení se mění plynule (vyhlazení)
  T_CIL: 0.4,            // s – vyhlazení cíle (nápověda se počítá jen ZAMER × za sekundu)
  ZAMER: 10,             // 1/s – jak často se ptá scény a počítá záběr
  OBEH: 20,              // ° – výchozí kývání kolem cíle
  PERIODA: 80,           // s (čas diváka) – perioda kývání
  NAPRED: 2.5,           // s času diváka – na kolik dopředu se dron dívá (v čase scény × rychlost přehrávání)
  PRESUN: 0.75,          // při přeletu se dron oddálí aspoň na tolik × vzdálenost k novému cíli
  OKOLI_MAX: 1.6,        // kontext se přibírá, dokud nezvětší záběr víc než tolikrát (plynule od 1,25 ×)
  SKLON: [15, 48],       // ° – sklon podle velikosti záběru (malý blíž k zemi, velký víc shora)
  SMERY: [-45, -20, 0, 20, 45],   // ° od výchozí strany – odkud se dá dívat (vybere se, odkud je záběr nejblíž)
  SMER_LEPSI: 0.8,       // jiný směr se vezme, až když je záběr z něj aspoň o tolik bližší (jinak by se kamera točila sem a tam)
  MIN: 30,               // m – nejmenší půlšířka záběru
  OKRAJ: 6,              // m – kolem bodů (velikost jezdce)
  VOLNO: [0.95, 0.92],   // podíl volné části obrazu (vodorovně, svisle), do kterého se záběr vejde
  NAD: 12, NAD_D: 0.03,  // m – kamera nejméně tak vysoko nad terénem (+ podíl vzdálenosti)
  PRUHLED: 3,            // m – pohled na cíl nad terénem (kopec mezi kamerou a cílem)
  OKRAJ_TERENU: 50,      // m – popředí záběru nejméně tak daleko od okraje terénu (ctx.meze)
  D_MIN: 25, D_MAX: 9000,
};

const obal = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const omez = (x, a, b) => Math.min(b, Math.max(a, x));

// Osa: hodnota (číslo nebo vektor) se blíží cíli s omezenou rychlostí a zrychlením. Žádaná rychlost = rychlost cíle +
// přiblížení po brzdné dráze (zblízka úměrně vzdálenosti); zrychlení k ní je omezené a mění se plynule.
class Osa {
  constructor(x) {
    this.x = Array.isArray(x) ? [...x] : [x];
    this.v = this.x.map(() => 0);
    this.a = this.x.map(() => 0);
  }
  krok(dt, cil, vCil, vmax, amax, uhel = false) {
    const n = this.x.length, e = new Array(n);
    let dist = 0;
    for (let i = 0; i < n; i++) { e[i] = cil[i] - this.x[i]; if (uhel) e[i] = obal(e[i]); dist += e[i] * e[i]; }
    dist = Math.sqrt(dist);
    const rych = Math.min(vmax, Math.sqrt(2 * amax * dist) * 0.85, dist / DRON.T_V);
    const vd = new Array(n);
    let vn = 0;
    for (let i = 0; i < n; i++) { vd[i] = (vCil ? vCil[i] : 0) + (dist > 1e-12 ? (e[i] / dist) * rych : 0); vn += vd[i] * vd[i]; }
    vn = Math.sqrt(vn);
    if (vn > 1.5 * vmax) for (let i = 0; i < n; i++) vd[i] *= (1.5 * vmax) / vn;
    const ad = new Array(n);
    let an = 0;
    for (let i = 0; i < n; i++) { ad[i] = (vd[i] - this.v[i]) / DRON.T_V; an += ad[i] * ad[i]; }
    an = Math.sqrt(an);
    if (an > amax) for (let i = 0; i < n; i++) ad[i] *= amax / an;
    const f = 1 - Math.exp(-dt / DRON.T_A);
    for (let i = 0; i < n; i++) {
      this.a[i] += (ad[i] - this.a[i]) * f;
      this.v[i] += this.a[i] * dt;
      this.x[i] += this.v[i] * dt;
      if (uhel) this.x[i] = obal(this.x[i]);
    }
  }
}

// body nápovědy → [x, y, z]; skryté kusy se vynechají, body bez výšky dostanou výšku terénu
function body(seznam, vyska, ven) {
  if (!seznam) return ven;
  for (const p of seznam) {
    if (!p) continue;
    if (Array.isArray(p)) {
      const [x, z] = p;
      if (Number.isFinite(x) && Number.isFinite(z)) ven.push([x, p.length > 2 ? p[2] : vyska(x, z), z]);
      continue;
    }
    if (p.skryt || !Number.isFinite(p.px) || !Number.isFinite(p.pz)) continue;
    ven.push([p.px, Number.isFinite(p.py) ? p.py : vyska(p.px, p.pz), p.pz]);
  }
  return ven;
}
// rozsah hodnot s vynecháním podílu orez krajních (u malých skupin celý)
function rozsah(h, orez) {
  if (!orez || h.length < 20) {
    let a = Infinity, b = -Infinity;
    for (const v of h) { if (v < a) a = v; if (v > b) b = v; }
    return [a, b];
  }
  const s = Float64Array.from(h).sort(), k = Math.floor((s.length - 1) * orez);
  return [s[k], s[s.length - 1 - k]];
}

// směr od cíle ke kameře: azimut a (rad, v rovině x–z: [cos a, sin a]) a sklon e (rad nad vodorovnou)
export const smerKamery = (a, e) => [Math.cos(e) * Math.cos(a), Math.sin(e), Math.cos(e) * Math.sin(a)];
// bod q v pohledu kamery (cíl c, vzdálenost d, azimut a, sklon e) → [vpravo / hloubka, nahoru / hloubka, hloubka]
export function promitni(q, c, d, a, e) {
  const w = smerKamery(a, e), k = [c[0] + d * w[0], c[1] + d * w[1], c[2] + d * w[2]];
  const v = [q[0] - k[0], q[1] - k[1], q[2] - k[2]];
  const f = [-w[0], -w[1], -w[2]], r = [Math.sin(a), 0, -Math.cos(a)];
  const u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];   // r × f
  const hl = v[0] * f[0] + v[1] * f[1] + v[2] * f[2];
  return [(v[0] * r[0] + v[2] * r[2]) / hl, (v[0] * u[0] + v[1] * u[1] + v[2] * u[2]) / hl, hl];
}

// záběr bodů ze směru a se sklonem e (nebo podle velikosti) → { c, d, e, r }; okno = { pulH, pulV } volné části obrazu
function zaber(B, a, n, okno, orez) {
  const sa = Math.sin(a), ca = Math.cos(a), H = [], U = [], Y = [];
  for (const [x, y, z] of B) { H.push(x * sa - z * ca); U.push(x * ca + z * sa); Y.push(y); }
  const [h0, h1] = rozsah(H, orez), [u0, u1] = rozsah(U, orez), [y0, y1] = rozsah(Y, orez);
  const hm = (h0 + h1) / 2, um = (u0 + u1) / 2, ym = (y0 + y1) / 2;
  const min = n.min ?? DRON.MIN;
  const W = Math.max((h1 - h0) / 2 + DRON.OKRAJ, min), D = Math.max((u1 - u0) / 2 + DRON.OKRAJ, min * 0.6), Hy = (y1 - y0) / 2 + 2;
  const c = [hm * sa + um * ca, ym, -hm * ca + um * sa];
  const r = Math.max(W, D);
  const e = (n.sklon ?? omez(DRON.SKLON[0] + 2 + 11 * Math.log10(Math.max(r, 30) / 30), DRON.SKLON[0], DRON.SKLON[1])) * RAD;
  // nejmenší vzdálenost, kdy se rohy kvádru bodů vejdou do volné části obrazu
  const tH = Math.tan(okno.pulH) * DRON.VOLNO[0], tV = Math.tan(okno.pulV) * DRON.VOLNO[1];
  const rohy = [];
  for (const sh of [-1, 1]) for (const su of [-1, 1]) for (const sy of [-1, 1]) {
    const ph = hm + sh * W, pu = um + su * D;
    rohy.push([ph * sa + pu * ca, ym + sy * Hy, -ph * ca + pu * sa]);
  }
  const vejde = (d) => rohy.every((q) => { const p = promitni(q, c, d, a, e); return p[2] > 1 && Math.abs(p[0]) <= tH && Math.abs(p[1]) <= tV; });
  let od = DRON.D_MIN, doo = DRON.D_MAX;
  if (vejde(od)) doo = od;
  else for (let i = 0; i < 40 && doo - od > 0.5; i++) { const m = Math.sqrt(od * doo); if (vejde(m)) doo = m; else od = m; }
  return { c, d: doo, e, r };
}

export class Dron {
  // vyska(x, z) – terén (krajina.js, i s reliéfem scény)
  constructor(vyska) {
    this.vyska = vyska;
    this.tau = 0;                                        // čas diváka (kývání)
    this.osy = null;
    this.cil = null;                                     // vyhlazený cíl { c, d, e, a }
    this.vCil = [0, 0, 0];
    this.posledni = null;                                // poslední nápověda (ladění, test)
  }
  // převezme kameru tam, kde je (kde, cil – [x, y, z]): dál z ní poletí plynule (klik na Dron po ručním ovládání,
  // nová stavba téže scény)
  prevezmi(kde, cil) {
    const dx = kde[0] - cil[0], dy = kde[1] - cil[1], dz = kde[2] - cil[2], d = Math.max(Math.hypot(dx, dy, dz), 1);
    this.osy = { c: new Osa(cil), d: new Osa(Math.log(d)), e: new Osa(Math.asin(omez(dy / d, -1, 1))), a: new Osa(Math.atan2(dz, dx)) };
    this.cil = null;
    this.g = null;
    this.vCil = [0, 0, 0];
  }
  // kamera rovnou na záběr nápovědy (scéna se právě otevřela)
  postav(ctx) {
    const g = this.zamer(ctx);
    this.osy = { c: new Osa(g.c), d: new Osa(Math.log(g.d)), e: new Osa(g.e), a: new Osa(g.a) };
    this.cil = { ...g, c: [...g.c] };
    this.g = g;
    this.tG = this.tau;
    this.zbyva = 1 / DRON.ZAMER;
    this.vCil = [0, 0, 0];
    return this.poloha();
  }
  // kde je kamera a kam se dívá → { kde, cil } ([x, y, z])
  poloha() {
    const { c, d, e, a } = this.osy, w = smerKamery(a.x[0], e.x[0]), D = Math.exp(d.x[0]);
    return { kde: [c.x[0] + D * w[0], c.x[1] + D * w[1], c.x[2] + D * w[2]], cil: [...c.x] };
  }
  // nápovědy pro čas přehrávání a o kus dopředu po směru přehrávání (ctx.rychlost: s scény za s diváka, < 0 zpět,
  // 0 = pauza) → { n: nápověda v čase t, hlavni: body, okoli: body }
  napovedy(ctx) {
    const { t, rychlost = 0, delka = Infinity } = ctx;
    const n = ctx.napoveda(t) || null, hlavni = body(n?.hlavni, this.vyska, []);
    if (rychlost) {
      const T = Number.isFinite(delka) ? delka : Infinity;
      for (const k of [1 / 3, 2 / 3, 1]) {
        let tk = t + rychlost * DRON.NAPRED * k;
        tk = ctx.smycka && tk > T ? (tk - T) % T : omez(tk, 0, T);   // scéna se opakuje: za koncem zase začátek
        if (Math.abs(tk - t) < 1e-6) continue;
        body(ctx.napoveda(tk)?.hlavni, this.vyska, hlavni);
      }
    }
    for (const tk of ctx.navic || []) body(ctx.napoveda(tk)?.hlavni, this.vyska, hlavni);   // čas, kam se brzy skočí
    const okoli = body(n?.okoli, this.vyska, []);
    if (!hlavni.length) body(ctx.zaloha || [], this.vyska, hlavni);   // scéna nenapověděla: celá scéna
    return { n, hlavni, okoli };
  }
  // cíl záběru → { c, d, e, a } (azimut s kýváním, sklon nad terénem)
  zamer(ctx) {
    const { n, hlavni, okoli } = this.napovedy(ctx);
    this.posledni = n;
    const q = n || {}, okno = ctx.okno;
    const zaklad = q.smer ? Math.atan2(q.smer[1], q.smer[0]) : ctx.smer0 ?? -Math.PI / 4;
    // bez směru od scény: z několika směrů kolem výchozí strany ten, odkud je záběr nejblíž (dlouhá strana napříč
    // volnou částí obrazu); drží se, dokud jiný není výrazně lepší
    if (q.smer || !hlavni.length) this.odklon = 0;
    else {
      const d = (o) => zaber(hlavni, obal(zaklad + o), q, okno, q.orez).d * (1 + (0.15 * Math.abs(o)) / (30 * RAD));
      let nej = this.odklon ?? 0, dNej = d(nej);
      const dTed = dNej;
      for (const o of DRON.SMERY) { const x = d(o * RAD); if (x < dNej) { nej = o * RAD; dNej = x; } }
      if (dNej < DRON.SMER_LEPSI * dTed) this.odklon = nej;
    }
    const a = obal(zaklad + (this.odklon ?? 0) + (q.obeh ?? DRON.OBEH) * RAD * Math.sin((2 * Math.PI * this.tau) / DRON.PERIODA));
    if (!hlavni.length) return this.cil ? { ...this.cil, a } : { c: [0, 0, 0], d: 500, e: 35 * RAD, a };
    let g = zaber(hlavni, a, q, okno, q.orez);
    if (okoli.length) {                                  // kontext, jen když záběr moc nezvětší (plynule)
      const g2 = zaber([...hlavni, ...okoli], a, q, okno, q.orez), m = g2.d / g.d;
      const w = omez((DRON.OKOLI_MAX - m) / (DRON.OKOLI_MAX - 1.25), 0, 1);
      if (w > 0) g = { c: g.c.map((v, i) => v + (g2.c[i] - v) * w), d: g.d * Math.pow(m, w), e: g.e + (g2.e - g.e) * w, r: g.r };
    }
    // okraj terénu (za ním je jen obloha) nesmí být v záběru: napřed o kus výš ze zvoleného směru, pak ze směru co
    // nejbližšího zvolenému (s rezervou – kamera k cíli dolétá se zpožděním)
    this.meze = ctx.meze || null;
    this.okno = okno;
    let az = a, ez = g.e;
    if (!this.vMezich(g.c, 1.15 * g.d, a, g.e)) {
      najdi: for (let o = 0; o <= 180; o += 10) {
        for (const b of o ? [a + o * RAD, a - o * RAD] : [a]) {
          for (let s = g.e; s <= g.e + 25 * RAD; s += 5 * RAD) if (this.vMezich(g.c, 1.15 * g.d, b, s)) { az = obal(b); ez = s; break najdi; }
        }
      }
    }
    return { c: g.c, d: g.d, e: this.nadTerenem(g.c, g.d, az, ez), a: az };
  }
  // nejmenší sklon od e výš, při kterém je kamera nad terénem a cíl vidět (bez kopce mezi nimi); smeze – i uvnitř terénu
  nadTerenem(c, d, a, e, smeze = true) {
    for (let s = e; s < 80 * RAD; s += 2 * RAD) if (this.volno(c, d, a, s) && (!smeze || this.vMezich(c, d, a, s))) return s;
    return 80 * RAD;
  }
  // okraj terénu mimo popředí záběru: dolní rohy volné části obrazu dopadnou na zem uvnitř terénu (meze = { x0, x1, z0,
  // z1 } z kontextu, chybějící = bez meze; s okrajem OKRAJ_TERENU). Vzadu u obzoru okraj být smí – u Vozů k boji z něj
  // vyjíždějí Turci; kamera sama může být i za okrajem, když se dívá dovnitř.
  vMezich(c, d, a, e) {
    const m = this.meze, okno = this.okno;
    if (!m || !okno) return true;
    const w = smerKamery(a, e), k = [c[0] + d * w[0], c[1] + d * w[1], c[2] + d * w[2]];
    const f = [-w[0], -w[1], -w[2]], r = [Math.sin(a), 0, -Math.cos(a)];
    const u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
    const tH = Math.tan(okno.pulH), tV = Math.tan(okno.pulV), M = DRON.OKRAJ_TERENU;
    for (const sx of [-1, 1]) {
      const dx = f[0] + sx * tH * r[0] - tV * u[0], dy = f[1] + sx * tH * r[1] - tV * u[1], dz = f[2] + sx * tH * r[2] - tV * u[2];
      if (dy >= -1e-6) continue;                          // nad obzorem
      const s = (c[1] - k[1]) / dy, x = k[0] + s * dx, z = k[2] + s * dz;
      if (x < (m.x0 ?? -Infinity) + M || x > (m.x1 ?? Infinity) - M || z < (m.z0 ?? -Infinity) + M || z > (m.z1 ?? Infinity) - M) return false;
    }
    return true;
  }
  volno(c, d, a, e) {
    const w = smerKamery(a, e), nad = DRON.NAD + DRON.NAD_D * d;
    const k = [c[0] + d * w[0], c[1] + d * w[1], c[2] + d * w[2]];
    if (k[1] < this.vyska(k[0], k[2]) + nad) return false;
    for (let i = 2; i < 12; i++) {                        // pohled od kamery k cíli (blízko cíle může být terén výš)
      const u = i / 12, x = c[0] + u * d * w[0], y = c[1] + u * d * w[1], z = c[2] + u * d * w[2];
      if (y < this.vyska(x, z) + DRON.PRUHLED) return false;
    }
    return true;
  }
  // krok letu o dt (s diváka) → { kde, cil }; ctx = { napoveda(t), t, rychlost, delka, okno, smer0, zaloha, meze,
  // navic – další časy, jejichž hlavní nápověda patří do záběru (konec scény před opakováním: i začátek), smycka – scéna
  // se na konci opakuje (pohled dopředu za konec míří na začátek) }
  krok(dt, ctx) {
    if (!this.osy) return this.postav(ctx);
    dt = Math.min(Math.max(dt, 0), 0.1);
    this.tau += dt;
    const { c, d, e, a } = this.osy, D = Math.exp(d.x[0]);
    // cíl se počítá DRON.ZAMER krát za sekundu (nápověda a záběr); jak rychle se hýbe, z jeho posunů – skok (jiná fáze,
    // přetočení) se nepočítá, k tomu dron přeletí
    this.zbyva = (this.zbyva ?? 0) - dt;
    if (!this.g || this.zbyva <= 0) {
      const g = this.zamer(ctx);
      if (this.g && this.tau > this.tG) {
        const dg = g.c.map((v, i) => v - this.g.c[i]), skok = Math.hypot(...dg) > 0.25 * D || Math.abs(Math.log(g.d / this.g.d)) > 0.3;
        const v = skok ? [0, 0, 0] : dg.map((x) => x / (this.tau - this.tG)), f = 1 - Math.exp(-(this.tau - this.tG) / DRON.T_CIL);
        this.vCil = this.vCil.map((x, i) => x + (v[i] - x) * f);
      }
      this.g = g;
      this.tG = this.tau;
      this.zbyva = 1 / DRON.ZAMER;
    }
    const g = this.g;
    // cíl vyhladit (nápověda se mění po krocích) – rychlost cíle se k vyhlazenému cíli přičítá
    if (!this.cil) this.cil = { ...g, c: [...g.c] };
    else {
      const f = 1 - Math.exp(-dt / DRON.T_CIL);
      this.cil.c = this.cil.c.map((v, i) => v + (g.c[i] + this.vCil[i] * (this.tau - this.tG) - v) * f);
      this.cil.d *= Math.pow(g.d / this.cil.d, f);
      this.cil.e += (g.e - this.cil.e) * f;
      this.cil.a = obal(this.cil.a + obal(g.a - this.cil.a) * f);
    }
    // přelet: daleko od nového cíle se dron oddálí (vidí odkud i kam), u něj zase přiblíží
    const k = this.cil.c, daleko = Math.hypot(k[0] - c.x[0], k[2] - c.x[2]);
    const dCil = Math.min(DRON.D_MAX, Math.max(this.cil.d, DRON.PRESUN * daleko));
    const vmax = DRON.KV * D, amax = DRON.KA * D;
    const vc = Math.hypot(...this.vCil), vCil = vc > vmax ? this.vCil.map((v) => (v * vmax) / vc) : this.vCil;
    c.krok(dt, k, vCil, vmax, amax);
    d.krok(dt, [Math.log(dCil)], null, DRON.VD, DRON.AD);
    a.krok(dt, [this.cil.a], null, DRON.VA, DRON.AA, true);
    // sklon: aspoň tolik, aby byla kamera nad terénem, uvnitř něj a cíl vidět (počítá se pro skutečnou polohu); pod
    // touto podlahou (terén nebo okraj se blíží rychleji, než sklon stačí) stoupá rychleji, ale pořád plynule
    const D1 = Math.exp(d.x[0]), od = Math.max(0, Math.min(e.x[0], this.cil.e) - 6 * RAD);
    const eMin = this.nadTerenem(c.x, D1, a.x[0], od), pod = eMin - e.x[0] > 2 * RAD;
    e.krok(dt, [Math.max(this.cil.e, eMin)], null, pod ? 3 * DRON.VS : DRON.VS, pod ? 4 * DRON.AS : DRON.AS);
    const w = smerKamery(a.x[0], e.x[0]), kam = [c.x[0] + D1 * w[0], c.x[1] + D1 * w[1], c.x[2] + D1 * w[2]];
    if (kam[1] < this.vyska(kam[0], kam[2]) + 2) {       // pojistka: kamera by vjela do terénu – zvednout hned
      e.x[0] = this.nadTerenem(c.x, D1, a.x[0], e.x[0], false);
      e.v[0] = Math.max(e.v[0], 0);
    }
    this.eMin = eMin;
    return this.poloha();
  }
}
