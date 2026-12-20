// Volní jezdci ve Velkém vojsku proti Švýcarům (tazeni.js, Martin 2026-12-17/18): koněberci střílejí zblízka v kruhu,
// honci se sevřou do chumlu, v boji zblízka bojují dvojice a ostatní objíždějí, švýcarští jízdní se rozprchnou a naši je
// honí. Každý takový jezdec jede sám za sebe. Jejich pohyb
// spočítá jednou při stavbě jednoduchá simulace s pevným krokem (cílová rychlost podle chování, zrychlení koně,
// odstrčení od sousedů a překážek) a zapíše ho do stopy; při přehrávání je poloha čistá funkce času (lineárně mezi
// klíčovými snímky stopy), takže každá rychlost přehrávání dopadne stejně. Čistý JS.
//
// Jezdec je v simulaci kotouč o poloměru R_JEZDCE: obdélník koně 2,6 × 0,9 m se do něj vejde, ať je natočený
// jakkoli – dva jezdci, jejichž kotouče se nepřekrývají, se tedy nedotknou ani při otáčení na místě.

export const R_JEZDCE = 1.55;           // m (obdélník potřebuje 1,38 m, zbytek je rezerva na nedořešená odstrčení)
const EPS = 0.03, EPS_H = 0.03;         // zjednodušení stopy: nejvýš tolik odchylky (m, rad) od přímky mezi snímky
const MAX_CEKA = 20;                    // vzorků mezi dvěma klíčovými snímky nejvýš
const ZRYCHLENI = 3;                    // m/s² – kůň se rozjede / zastaví (výchozí)
const OTACENI = 2.5;                    // rad/s – nejvýš tak rychle se jezdec otočí
const POMALU = 0.7;                     // m/s – pomaleji jede-li, hledí kam chce (hCil), ne po směru pohybu
const ITERACI = 20;                     // odstrčení: nejvýš tolik průchodů za krok (v hustém boji zblízka je jich třeba víc – i s posilci)
const BUNKA = 4.5;                      // m – mřížka sousedů (≥ největší součet dvou poloměrů s rezervou: stačí 3 × 3 buňky)
const SX0 = -3000, SZ0 = -3000, NX = Math.ceil(7000 / BUNKA), NZ = Math.ceil(6000 / BUNKA);   // kam mřížka sahá (dál = okraj)

const zabal = (a) => a - 2 * Math.PI * Math.round(a / (2 * Math.PI));   // do (−π, π]
export const smerPohybu = (dx, dz) => Math.atan2(-dz, dx);   // natočení kusu (three.js) podle pohybu
const bunkaX = (x) => Math.min(NX - 1, Math.max(0, Math.floor((x - SX0) / BUNKA)));
const bunkaZ = (z) => Math.min(NZ - 1, Math.max(0, Math.floor((z - SZ0) / BUNKA)));

// stopa: klíčové snímky (t, x, z, h); h je spojité (bez skoků o 2π), mezi snímky lineárně
export class Stopa {
  constructor() {
    this.t = []; this.x = []; this.z = []; this.h = []; this.i = 0;
    this.c = new Float64Array(4 * MAX_CEKA); this.nc = 0;   // čekající vzorky (t, x, z, h) od posledního snímku
    this.stoji = null;                                      // stojí-li od posledního snímku: čas posledního vzorku
  }
  snimek(t, x, z, h) { this.t.push(t); this.x.push(x); this.z.push(z); this.h.push(h); }
  // vzorek; vzorky, které leží (do EPS) na úsečce od posledního klíčového snímku k novému, se nezapisují
  zapis(t, x, z, h) {
    const n = this.t.length;
    if (!n) { this.snimek(t, x, z, h); return; }
    const c = this.c, nc = this.nc;
    const lx = nc ? c[4 * nc - 3] : this.x[n - 1], lz = nc ? c[4 * nc - 2] : this.z[n - 1], lh = nc ? c[4 * nc - 1] : this.h[n - 1];
    const hu = lh + zabal(h - lh);
    if (x === lx && z === lz && Math.abs(hu - lh) < 1e-9) {   // stojí: jen zapamatovat do kdy
      if (nc) { this.snimek(c[4 * nc - 4], lx, lz, lh); this.nc = 0; }
      this.stoji = t;
      return;
    }
    if (this.stoji !== null) { this.snimek(this.stoji, this.x[n - 1], this.z[n - 1], this.h[n - 1]); this.stoji = null; this.zapis(t, x, z, h); return; }
    if (nc < MAX_CEKA) {
      const t0 = this.t[n - 1], x0 = this.x[n - 1], z0 = this.z[n - 1], h0 = this.h[n - 1], dt = t - t0;
      let ok = true;
      for (let i = 0; i < nc; i++) {
        const u = (c[4 * i] - t0) / dt;
        if (Math.abs(x0 + (x - x0) * u - c[4 * i + 1]) > EPS || Math.abs(z0 + (z - z0) * u - c[4 * i + 2]) > EPS || Math.abs(h0 + (hu - h0) * u - c[4 * i + 3]) > EPS_H) { ok = false; break; }
      }
      if (ok) { c[4 * nc] = t; c[4 * nc + 1] = x; c[4 * nc + 2] = z; c[4 * nc + 3] = hu; this.nc++; return; }
    }
    this.snimek(c[4 * nc - 4], c[4 * nc - 3], c[4 * nc - 2], c[4 * nc - 1]);
    c[0] = t; c[1] = x; c[2] = z; c[3] = hu; this.nc = 1;
  }
  dokonci() {
    const n = this.t.length, c = this.c, nc = this.nc;
    if (nc) this.snimek(c[4 * nc - 4], c[4 * nc - 3], c[4 * nc - 2], c[4 * nc - 1]);
    else if (this.stoji !== null) this.snimek(this.stoji, this.x[n - 1], this.z[n - 1], this.h[n - 1]);
    this.nc = 0; this.stoji = null; this.c = null;
  }
  get konec() { return this.t[this.t.length - 1]; }
  // → [x, z, h] v čase t (před začátkem první snímek, po konci poslední)
  stav(t) {
    const T = this.t, n = T.length;
    if (t <= T[0]) return [this.x[0], this.z[0], this.h[0]];
    if (t >= T[n - 1]) return [this.x[n - 1], this.z[n - 1], this.h[n - 1]];
    let i = this.i;
    if (i >= n - 1 || T[i] > t || T[i + 1] <= t) {
      if (i < n - 2 && T[i + 1] <= t && T[i + 2] > t) i++;
      else {
        let lo = 0, hi = n - 2;
        while (lo < hi) { const m = (lo + hi + 1) >> 1; if (T[m] <= t) lo = m; else hi = m - 1; }
        i = lo;
      }
    }
    this.i = i;
    const u = (t - T[i]) / (T[i + 1] - T[i]);
    return [this.x[i] + (this.x[i + 1] - this.x[i]) * u, this.z[i] + (this.z[i + 1] - this.z[i]) * u, this.h[i] + (this.h[i + 1] - this.h[i]) * u];
  }
}

// simulace: agent = { x, z, h, t0 (od kdy jede sám), mrtvy (od té chvíle se nepočítá), kin (polohu mu nastavuje volající), cv: [vx, vz] (cílová rychlost),
// hCil (kam hledí, když stojí nebo jede pomaleji než pomalu – výchozí POMALU), zrych (m/s²), bezObd (obdélníky ho nevytlačují),
// hmota (výchozí 1 – při odstrčení se těžší pohne méně) }; krok(t, prekazky, obdelniky) – překážky jsou kotouče { x, z, r }
// (pohyblivá může nést i px, pz – kde byla před krokem, ať se s ní nikdo nemine skrz),
// obdélníky { x0, x1, z0, z1 } (x0 > x1 jako jinde v tazeni.js) a kolem nich drží odstup R_JEZDCE (obdélník s krome –
// jménem vlastnosti – nevytlačuje jezdce, kterému je ta vlastnost pravdivá). Stojící jezdec
// spí (nepočítá se), dokud nechce jet nebo do něj něco nevjede.
export class Simulace {
  constructor(dt) { this.dt = dt; this.ag = []; this.M = null; }
  pridej(a) {
    Object.assign(a, { vx: 0, vz: 0, cv: [0, 0], r: R_JEZDCE, stopa: new Stopa(), dyn: false, spi: false });
    this.ag.push(a);
    return a;
  }
  krok(t, prekazky = [], obdelniky = [], dt = this.dt) {
    const akt = [];
    for (const a of this.ag) if (t >= a.t0 - 1e-9 && a.mrtvy === undefined) akt.push(a);   // padlého zastupuje volající překážkou
    for (const a of akt) {
      a.dyn = !a.kin;
      if (!a.kin && !a.stopa.t.length) a.stopa.zapis(t, a.x, a.z, a.h);   // kde začal (stopa pak zapisuje polohu po kroku)
      a.px = a.x; a.pz = a.z;
      if (a.kin) { a.spi = false; continue; }
      if (a.spi) { if (a.cv[0] || a.cv[1]) a.spi = false; else continue; }   // stojící spí, dokud nechce jet
      let dvx = a.cv[0] - a.vx, dvz = a.cv[1] - a.vz;
      const dv = Math.sqrt(dvx * dvx + dvz * dvz), m = (a.zrych || ZRYCHLENI) * dt;
      if (dv > m) { dvx *= m / dv; dvz *= m / dv; }
      a.vx += dvx; a.vz += dvz;
      a.x += a.vx * dt; a.z += a.vz * dt;
    }
    // odstrčení počítá v polích: poloha, poloměr, stav (0 pevné – překážka nebo vedený volajícím, 1 spí, 2 bdí); v buňce
    // mřížky seznam přes M (hlava) a dalsi; mimo mřížku je M[…] undefined
    const na = akt.length, n = na + prekazky.length, M = (this.M ??= new Int32Array(NX * NZ).fill(-1));
    const X = new Float64Array(n), Z = new Float64Array(n), R = new Float64Array(n), S = new Uint8Array(n), dalsi = new Int32Array(n), bunky = new Int32Array(n);
    const H = new Float64Array(n);                           // hmota – kdo je těžší, odstrčí lehčího víc
    const PX = new Float64Array(n), PZ = new Float64Array(n);   // poloha před krokem (kdo se za krok minul, nesmí skrz)
    for (let i = 0; i < n; i++) {
      const o = i < na ? akt[i] : prekazky[i - na];
      X[i] = o.x; Z[i] = o.z; R[i] = o.r; S[i] = i < na && o.dyn ? (o.spi ? 1 : 2) : 0; H[i] = (i < na && o.hmota) || 1;
      PX[i] = i < na ? o.px : o.px ?? o.x; PZ[i] = i < na ? o.pz : o.pz ?? o.z;   // překážka může nést, kde byla před krokem
      const c = bunkaX(o.x) * NZ + bunkaZ(o.z); bunky[i] = c; dalsi[i] = M[c]; M[c] = i;
    }
    // spícího probudí, co do něj vjíždí (pohyblivá překážka, jezdec vedený volajícím)
    for (let o = 0; o < n; o++) {
      if (S[o]) continue;
      const ci = bunkaX(X[o]), ck = bunkaZ(Z[o]);
      for (let i = ci - 1; i <= ci + 1; i++) for (let k = ck - 1; k <= ck + 1; k++)
        for (let e = M[i * NZ + k]; e >= 0; e = dalsi[e]) {
          if (S[e] !== 1) continue;
          const dx = X[e] - X[o], dz = Z[e] - Z[o], rr = R[e] + R[o] + 0.5;
          if (dx * dx + dz * dz < rr * rr) S[e] = 2;
        }
    }
    // kdo je blízko obdélníku (jen ty se s ním pak porovnávají)
    const uObd = new Uint8Array(na);
    if (obdelniky.length) for (let i = 0; i < na; i++) if (S[i] === 2 && !akt[i].bezObd) uObd[i] = obdelniky.some((q) => !(q.krome && akt[i][q.krome]) && X[i] < q.x0 + R[i] + 6 && X[i] > q.x1 - R[i] - 6 && Z[i] > q.z0 - R[i] - 6 && Z[i] < q.z1 + R[i] + 6) ? 1 : 0;
    // dvojici bdělých řeší ten z nich, kdo je dřív (za průchod jednou)
    for (let it = 0, posun = true; it < ITERACI && posun; it++) {
      posun = false;
      for (let a = 0; a < na; a++) {
        if (S[a] !== 2) continue;
        const ci = bunkaX(X[a]), ck = bunkaZ(Z[a]);
        for (let i = ci - 1; i <= ci + 1; i++) for (let k = ck - 1; k <= ck + 1; k++)
          for (let e = M[i * NZ + k]; e >= 0; e = dalsi[e]) {
            if (e === a || (S[e] === 2 && e < a)) continue;
            const rr = R[a] + R[e], dx = X[a] - X[e], dz = Z[a] - Z[e], d2 = dx * dx + dz * dz;
            if (d2 >= rr * rr) continue;
            let d = Math.sqrt(d2), nx = d > 1e-9 ? dx / d : 1, nz = d > 1e-9 ? dz / d : 0;
            // minuli se za krok (čelně ve cvalu)? pak zpátky na stranu, odkud přijeli – ne skrz
            const qx = PX[a] - PX[e], qz = PZ[a] - PZ[e], q = Math.sqrt(qx * qx + qz * qz);
            if (q > 1e-9 && dx * qx + dz * qz < 0) { nx = qx / q; nz = qz / q; d = dx * nx + dz * nz; }
            const pr = rr - d + 0.005;                       // o kousek dál, ať se to usadí
            if (S[e]) { S[e] = 2; const w = H[e] / (H[a] + H[e]); X[a] += nx * pr * w; Z[a] += nz * pr * w; X[e] -= nx * pr * (1 - w); Z[e] -= nz * pr * (1 - w); }
            else { X[a] += nx * pr; Z[a] += nz * pr; }
            if (pr > 0.05) posun = true;                      // drobné zbytky (kotouč má rezervu) další průchod nepotřebují
          }
        if (uObd[a]) for (const q of obdelniky) {
          if (q.krome && akt[a][q.krome]) continue;
          const r = R[a];
          if (X[a] >= q.x0 + r || X[a] <= q.x1 - r || Z[a] <= q.z0 - r || Z[a] >= q.z1 + r) continue;
          // ven nejkratší cestou
          const px = q.x0 + r - X[a], mx = X[a] - (q.x1 - r), pz = q.z1 + r - Z[a], mz = Z[a] - (q.z0 - r), m = Math.min(px, mx, pz, mz);
          if (m === px) X[a] += px; else if (m === mx) X[a] -= mx; else if (m === pz) Z[a] += pz; else Z[a] -= mz;
          posun = true;
        }
      }
    }
    for (let i = 0; i < n; i++) M[bunky[i]] = -1;
    for (let i = 0; i < na; i++) {
      const a = akt[i];
      if (S[i] === 2) { a.x = X[i]; a.z = Z[i]; a.spi = false; }
      a.vx = (a.x - a.px) / dt; a.vz = (a.z - a.pz) / dt;
      if (!a.kin) {
        const v = Math.sqrt(a.vx * a.vx + a.vz * a.vz), cil = v > (a.pomalu ?? POMALU) ? smerPohybu(a.vx, a.vz) : a.hCil ?? a.h;
        const d = zabal(cil - a.h), m = OTACENI * dt;
        if (Math.abs(d) > 1e-9) a.h += Math.max(-m, Math.min(m, d));
        if (!a.spi && v < 0.01 && !a.cv[0] && !a.cv[1] && Math.abs(d) < 1e-3) { a.spi = true; a.vx = a.vz = 0; a.x = a.px; a.z = a.pz; }
      }
      a.stopa.zapis(a.kin ? t : t + dt, a.x, a.z, a.h);   // poloha v čase, kdy v ní je (vedeného volající staví na t)
    }
  }
  dokonci() { for (const a of this.ag) a.stopa.dokonci(); }

}
