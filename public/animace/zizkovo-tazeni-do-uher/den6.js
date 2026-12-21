// Žižkovo tažení do Uher, 6. den – Staré letopisy české, rukopis M (components/Articles/cz/rady/ZizkovoTazeniDoUher.tsx):
// „Šesté taženie Žižkovo, když se hnul od té stráně … až jimi všemi vytáhl ven.“
// Martin 2026-12-21: 600 vozů ve čtyřech řadách (180 | 120 | 120 | 180), Čechů 9 000 (15 na vůz), z toho 1 000 jezdců;
// Uhrů 30 000 jezdců a 40 děl; krajina obecná podle textu.
//
// Scéna (souřadnice: x k horám – lesní cestou, z napříč, divák na straně −z; vozy v kroku 0,9 m/s):
// 1. Ležení těsně před lesem (okraj lesa x = 0, les do x = F) pod vrškem vlevo od ústí cesty, 16 děl na vršku.
// 2. Koně z pícních vozů vypřažené, na nich 160 lidí se sekyrami: záseky na bočních cestách, oprava hlavní cesty,
//    dvě nové cesty asi 200 m (půl druhého honu) před koncem lesa – vpravo a vlevo od staré; pak se vrátí.
// 3. Ze čtyř řad dva (prostřední řady se přitáhnou ke krajním), pícní vozy (20 z čela každé prostřední řady) se
//    protrhnou z řad a postaví pod vrškem do zdi: 10 řad po čtyřech vedle sebe, podélně, na šíři lesní cesty.
// 4. Do lesa: napřed 8 děl, pěší, 50 vozů zprava, pěší, 50 zleva, … (poslední po 30), v lese jeden řad.
// 5. Při posledních vozech udeří Uhři na děla na vršku; ta odtáhnou za pícní vozy, pícní vozy zavřou vstup do lesa,
//    pěší se z nich brání, děla a pěší odejdou do lesa a za sebou zasekají cestu.
// 6. Část Uhrů táhne kolem lesa napřed na pole u výjezdu, ostatní domů (s děly).
// 7. Výjezd: první skupina novou pravou cestou podél pravé stráně, druhá novou levou podél levé, děla starou cestou na
//    pole – vystřílí Uhry; pak vozy vyjíždějí po padesáti střídavě do obou řadů, dokud nejsou všechny venku.
// Délky jsou skutečné (kolona v jednom řadu je přes 7 km, les přes 8 km) – přesuny zrychluje tempo přehrávání (tempo).
// Všechno je funkcí času scény (dráhy, toky kolon, výstřely, zásahy a padlí jsou spočítané předem), takže přetáčení
// zpět dá totéž co přehrávání. Čistý JS.

import { rng, nahodnaSrst, vzoryHoufcu, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT, RYCHLOST } from "../vlckuv-heerzug/vojsko.js";
import { vyrobce } from "../vlckuv-rad/rad.js";
import { KABAT_NEPRITELE } from "../vlckuv-rad/jizda.js";
import { CESKY } from "../vlckuv-rad/texty.js";
import { CESI, UHRI } from "./den1.js";

// ===== 1. pomocné ====================================================================================================
const plynule = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const plynuleInt = (u) => (u <= 0 ? 0 : u >= 1 ? u - 0.5 : u * u * u - (u * u * u * u) / 2);
const mezi = (a, b, x) => plynule((x - a) / (b - a));
const V = RYCHLOST;                                       // 0,9 m/s – krok
const RAMPA = 5;                                          // s – rozjezd a zastavení
// ujetá dráha: rozjezd v t0, cesta ds rychlostí v, zastavení (obojí rampa R)
function pohyb(t, t0, ds, v, R = RAMPA) {
  if (ds <= 0 || t <= t0) return 0;
  const T = ds / v + R;
  if (t >= t0 + T) return ds;
  return v * (R * plynuleInt((t - t0) / R) - R * plynuleInt((t - t0 - T + R) / R));
}
const konecPohybu = (t0, ds, v, R = RAMPA) => (ds <= 0 ? t0 : t0 + ds / v + R);
// tabulka y(t) z kroku y' = f(t, y) – průchod časem po dt (čistá funkce času, přetáčení dá totéž); inv(y) pro rostoucí
function tabulka(t0, t1, dt, y0, krok) {
  const n = Math.max(1, Math.ceil((t1 - t0) / dt)), h = new Float64Array(n + 1);
  h[0] = y0;
  for (let i = 1; i <= n; i++) h[i] = krok(t0 + (i - 1) * dt, h[i - 1], dt);
  const f = (t) => { const u = (t - t0) / dt; if (u <= 0) return h[0]; if (u >= n) return h[n]; const i = Math.floor(u); return h[i] + (h[i + 1] - h[i]) * (u - i); };
  f.inv = (y) => {
    if (y <= h[0]) return t0;
    if (y > h[n]) return Infinity;
    let a = 0, b = n;
    while (b - a > 1) { const m = (a + b) >> 1; if (h[m] < y) a = m; else b = m; }
    return t0 + (a + (y - h[a]) / Math.max(1e-12, h[b] - h[a])) * dt;
  };
  return f;
}

// dráha: lomená čára se zaoblenými rohy (poloměr R), parametr = délka; za koncem i před začátkem rovně dál
class Draha {
  constructor(body0, R0 = 0) {
    // stejné body za sebou vynechat (i s jejich poloměrem)
    const body = [], Rs = [];
    body0.forEach((p, i) => { if (!body.length || Math.hypot(p[0] - body[body.length - 1][0], p[1] - body[body.length - 1][1]) > 1e-6) { body.push(p); Rs.push(Array.isArray(R0) ? R0[i] : R0); } });
    const R = Rs;
    const n = body.length, cut = new Float64Array(n), rr = new Float64Array(n), smer = [];
    for (let i = 0; i + 1 < n; i++) {
      const dx = body[i + 1][0] - body[i][0], dz = body[i + 1][1] - body[i][1], l = Math.hypot(dx, dz);
      smer.push([dx / l, dz / l, l]);
    }
    for (let i = 1; i + 1 < n; i++) {
      const [ax, az, l1] = smer[i - 1], [bx, bz, l2] = smer[i];
      const th = Math.acos(Math.max(-1, Math.min(1, ax * bx + az * bz)));
      if (th < 1e-6) continue;
      let r = R[i] ?? 0, t = r * Math.tan(th / 2);
      const tmax = Math.min(l1, l2) / 2;
      if (t > tmax) { t = tmax; r = t / Math.tan(th / 2); }
      cut[i] = t; rr[i] = r;
    }
    this.k = [];
    let s = 0, px = body[0][0], pz = body[0][1];
    for (let i = 1; i < n; i++) {
      const [tx, tz] = smer[i - 1];
      const ex = body[i][0] - tx * cut[i], ez = body[i][1] - tz * cut[i], l = Math.hypot(ex - px, ez - pz);
      if (l > 1e-9) { this.k.push({ o: false, s0: s, l, ax: px, az: pz, tx, tz }); s += l; }
      if (i + 1 < n && cut[i] > 0) {
        const [ux, uz] = smer[i], sg = tx * uz - tz * ux > 0 ? 1 : -1, r = rr[i];
        const cx = ex - sg * r * tz, cz = ez + sg * r * tx;
        const th = Math.acos(Math.max(-1, Math.min(1, tx * ux + tz * uz)));
        this.k.push({ o: true, s0: s, l: r * th, cx, cz, r, a0: Math.atan2(ez - cz, ex - cx), sg });
        s += r * th;
        px = body[i][0] + ux * cut[i]; pz = body[i][1] + uz * cut[i];
      } else { px = ex; pz = ez; }
    }
    this.L = s;
  }
  kus(q, u) {
    if (!q.o) return [q.ax + q.tx * u, q.az + q.tz * u, q.tx, q.tz];
    const a = q.a0 + (q.sg * u) / q.r;
    return [q.cx + q.r * Math.cos(a), q.cz + q.r * Math.sin(a), -Math.sin(a) * q.sg, Math.cos(a) * q.sg];
  }
  // [x, z, tx, tz] v délce s
  poz(s) {
    const k = this.k;
    if (s <= 0) { const [x, z, tx, tz] = this.kus(k[0], 0); return [x + tx * s, z + tz * s, tx, tz]; }
    if (s >= this.L) { const q = k[k.length - 1], [x, z, tx, tz] = this.kus(q, q.l); const d = s - this.L; return [x + tx * d, z + tz * d, tx, tz]; }
    let a = 0, b = k.length - 1;
    while (a < b) { const m = (a + b + 1) >> 1; if (k[m].s0 <= s) a = m; else b = m - 1; }
    return this.kus(k[a], s - k[a].s0);
  }
  // bod v délce s posunutý o b vpravo (vpravo od směru = (−tz, tx)) → [x, z, natočení]
  bod(s, b = 0) {
    const [x, z, tx, tz] = this.poz(s);
    return [x - b * tz, z + b * tx, Math.atan2(-tz, tx)];
  }
  // délka nejbližšího bodu k (x, z) (vzorkováním po 0,5 m v okolí odhadu)
  delkaK(x, z, od = 0, doo = this.L) {
    let best = od, bd = Infinity;
    for (let s = od; s <= doo; s += 2) { const [px, pz] = this.poz(s), d = Math.hypot(px - x, pz - z); if (d < bd) { bd = d; best = s; } }
    for (let s = best - 2; s <= best + 2; s += 0.05) { const [px, pz] = this.poz(s), d = Math.hypot(px - x, pz - z); if (d < bd) { bd = d; best = s; } }
    return best;
  }
}
// po úsecích po d m (pro mřížky bez stromů)
function vzorkuj(dr, d = 2) { const out = []; for (let s = 0; s <= dr.L; s += d) out.push(dr.poz(s)); return out; }

// ===== 2. čísla a tvar =================================================================================================
const ROZ = 12.4;                                         // m na vůz (dělo) v řadu – natěsno jako v 1. dni
const P = 3.4;                                            // m – vozy vedle sebe (vůz s koly 2,8 m)
const KORBA = { delovy: 2.4, proutenny: 2.025 }, KONE = 7.3;
const CESTA = 14;                                         // m – lesní cesta (zeď ze 4 vozů vedle sebe 13,6 m)
const PRUSEK = 9.5;                                       // m od osy bez stromů (cesta a krajnice – uličky podél zdi)
const W_LESA = 220;                                       // les napříč do ±220 m
const X_HLAVA = -420;                                     // čela řad v ležení
const Z0 = { "krajní levá": -45, "prostřední levá": -15, "prostřední pravá": 15, "krajní pravá": 45 };
const POSUN_Z = 20, POSUN_X = 40;                         // ze čtyř řad dva: prostřední řady k krajním
const AX = -30;                                           // ústí: odtud jeden řad lesní cestou (z = 0)
const XM = -130;                                          // trychtýř – řady se sbíhají na ose
const VRSEK = { x: -120, z: -150, h: 14, r0: 40, r1: 110 };   // vršek (plošina r0, svah do r1)
const PICNICH = 20;                                       // pícních vozů z čela každé prostřední řady
const DELA = { G1: 8, G2: 8 };                            // děl napřed / na vršku do konce (pramen počet neuvádí)
const VEDLE = 10;                                         // pěších vedle vozu v řadu
const RAD = 1.2, VZOR = 1.3, BLOK = 6;                    // pěší: řady za sebou, vedle sebe, v bloku vedle sebe
const Z_RAD = 125, POLE = 105;                            // řady podél strání na z = ±125; pole mezi stráněmi ±105
const V_KLUS = 3.2, V_CVAL = 5.2, V_DELO = 1.2;
const VYRAZ = 15;                                         // m – nové cesty odbočují 15 m za rozcestím
const VYRAZ_O = 60;                                       // m – děla a pěší staré cesty popojedou, než první skupina zahne
const UVOLNI = 40;                                        // m – řad za svou skupinou uvolní odbočku
const NAVIC = 340;                                        // m – po posledním voze se oba řady ještě vytáhnou z lesa

// jezdci: 1 000 na 360 vozech krajních řad (střídavě vpravo a vlevo) po 2 nebo 3
const jezdcuNa = (strana, i) => { const g = 2 * i + (strana === "R" ? 0 : 1); return Math.floor(((g + 1) * CESI.jezdcu) / 360) - Math.floor((g * CESI.jezdcu) / 360); };
const NA_VUZ = CESI.lidi / CESI.rady.reduce((a, b) => a + b, 0);   // 15

// ===== 3. složení kolony ===============================================================================================
// pravý řad = krajní pravá (180) a za ní prostřední pravá bez pícních (100); skupiny po 50 (poslední 30)
const SKUPINY = [];
for (const strana of ["R", "L"]) {
  const rad = [];
  for (let i = 0; i < CESI.rady[0]; i++) rad.push({ strana, fronta: "O", i });
  for (let i = PICNICH; i < CESI.rady[1]; i++) rad.push({ strana, fronta: "M", i });
  for (let g = 0; g * 50 < rad.length; g++) SKUPINY.push({ jm: `${strana}${g + 1}`, strana, g, vozy: rad.slice(g * 50, g * 50 + 50) });
}
for (const sk of SKUPINY) sk.pesich = sk.vozy.reduce((a, v) => a + NA_VUZ - VEDLE - (v.fronta === "O" ? jezdcuNa(v.strana, v.i) : 0), 0);
const PORADI = [];                                        // v lese: R1, L1, R2, L2, …
for (let g = 0; g < 6; g++) for (const s of ["R", "L"]) PORADI.push(SKUPINY.find((q) => q.jm === `${s}${g + 1}`));
// členové kolony v pořadí: q = vzdálenost za čelem (vůz a dělo: počátek; pěší: první řada)
const KOLONA = [];
{
  let posl = null;
  const dalsi = (druh, delka = 0) => {
    const q = !posl ? 0 : posl.druh === "blok" ? posl.q + posl.delka + 9 : druh === "blok" ? posl.q + 5 : posl.q + ROZ;
    const m = { druh, q, delka, i: KOLONA.length };
    KOLONA.push(m); posl = m;
    return m;
  };
  for (let k = 0; k < DELA.G1; k++) Object.assign(dalsi("delo"), { k, vetev: "O" });
  for (const sk of PORADI) {
    const radu = Math.ceil(sk.pesich / BLOK);
    Object.assign(dalsi("blok", (radu - 1) * RAD), { sk, radu, vetev: sk.jm === "R1" ? "O" : sk.strana });
    for (const v of sk.vozy) Object.assign(dalsi("vuz", 0), { v, sk, vetev: sk.strana });
  }
}
const Q_KONEC = KOLONA[KOLONA.length - 1].q + ROZ;        // za posledním vozem
const L_KOL = KOLONA[KOLONA.length - 1].q + 2.4;          // délka kolony (záď posledního vozu)
const Q_R1 = KOLONA.find((m) => m.druh === "vuz").q;
const Q_BR2 = KOLONA.find((m) => m.druh === "blok" && m.sk.jm === "R2").q;
for (let i = 0; i < KOLONA.length; i++) KOLONA[i].roz = (i + 1 < KOLONA.length ? KOLONA[i + 1].q : Q_KONEC) - KOLONA[i].q;

// ===== 4. les a cesty ==================================================================================================
export const F = Math.ceil((L_KOL + 820) / 100) * 100;    // les tak dlouhý, aby se do něj vešla celá kolona i zadní voj
const XJ = F - 200;                                       // odbočky nových cest (půl druhého honu před koncem)
const U_J = XJ - AX;                                      // od ústí k odbočkám
const vetevR = (sg) => new Draha([[XJ, 0], [XJ + VYRAZ, 0], [F - 30, sg * (Z_RAD - 10)], [F + 60, sg * Z_RAD], [F + 6000, sg * Z_RAD]], 60);
const VETVE = { R: vetevR(1), L: vetevR(-1), O: new Draha([[XJ, 0], [F + 6000, 0]]) };
// boční cesty (lesní průseky k okraji lesa) střídavě vpravo a vlevo
const BOCNI = [0, 1, 2, 3, 4, 5].map((k) => ({ x: Math.round(900 + (k * (XJ - 500 - 900)) / 5), strana: k % 2 ? -1 : 1 }));
const Z_ZASEKU = 44;                                      // m od osy – zásek boční cesty

// ===== 5. trychtýř a fronty ležení ======================================================================================
// cesta fronty: (daleko vzadu) → trychtýř → ústí → lesní cesta → větev
const ZBYTEK = {
  O: [[XJ, 0], [F + 6000, 0]],
  R: [[XJ, 0], [XJ + VYRAZ, 0], [F - 30, Z_RAD - 10], [F + 60, Z_RAD], [F + 6000, Z_RAD]],
  L: [[XJ, 0], [XJ + VYRAZ, 0], [F - 30, -(Z_RAD - 10)], [F + 60, -Z_RAD], [F + 6000, -Z_RAD]],
};
const cestaFronty = (pred, vetev, R = 60) => new Draha([...pred, [AX, 0], ...ZBYTEK[vetev]], R);
const sA = (dr) => dr.delkaK(AX, 0);                       // délka dráhy v ústí
const FRONTY = {};
for (const [jm, z] of [["RO", 45], ["RM", 35], ["LO", -45], ["LM", -35]]) {
  const sg = Math.sign(z), dr = new Draha([[-4000, z], [-300, z], [XM, 0], [AX, 0], [XJ, 0], [XJ + VYRAZ, 0], [F - 30, sg * (Z_RAD - 10)], [F + 60, sg * Z_RAD], [F + 6000, sg * Z_RAD]], [0, 120, 120, 0, 0, 60, 60, 60, 0]);
  FRONTY[jm] = { dr, sA: sA(dr), z };
}
const X_BLOKU = -440;                                     // čelo prvního bloku pěších na ose
const drBloku = (vetev) => cestaFronty([[-4000, 0]], vetev);
const DR_BLOK = { O: drBloku("O"), R: drBloku("R"), L: drBloku("L") };

// děla na vršku: G1 v řadu po oblouku r 30 (čelem po směru), G2 v kruhu r 45 na straně Uhrů ústím ven
const C = [VRSEK.x, VRSEK.z];
const dirUhel = (a) => [Math.cos(a), Math.sin(a)];
const PHI_MG = Math.atan2(-VRSEK.z, AX - VRSEK.x);         // ke ústí
const MG = [C[0] + 62 * Math.cos(PHI_MG), C[1] + 62 * Math.sin(PHI_MG)];
const drG1 = (() => {
  const th0 = PHI_MG - Math.PI / 2, body = [];
  const rozsah = (DELA.G1 * ROZ + 30) / 30;
  for (let a = th0 - rozsah; a <= th0 + 1e-9; a += 0.05) body.push([C[0] + 30 * Math.cos(a), C[1] + 30 * Math.sin(a)]);
  const [ex, ez] = body[body.length - 1], [tx, tz] = dirUhel(th0 + Math.PI / 2);
  body.push([ex + 30 * tx, ez + 30 * tz], MG, [-50, 0]);
  return cestaFronty(body, "O", 20);
})();
const sA_G1 = sA(drG1);
const S_G1_CELO = drG1.delkaK(C[0] + 30 * Math.cos(PHI_MG - Math.PI / 2), C[1] + 30 * Math.sin(PHI_MG - Math.PI / 2));
const G2_UHLY = Array.from({ length: DELA.G2 }, (_, k) => ((195 + (60 * k) / (DELA.G2 - 1)) * Math.PI) / 180);

// ===== 6. dělníci (fáze 2) ==============================================================================================
export const CASY = {};
const T = CASY;
T.P2 = 240;
// místa dělníků: u pícního vozu w (0–19) prostřední řady na straně sg čtyři místa v uličce z = ±11,2
const Z_ULICE = 11.2;
const MISTA_D = [4.5, 1.5, -1.5, -4.5];
const xPicniho = (w) => X_HLAVA - ROZ * w;                // pícní vozy před výměnou řad (čelo prostřední řady)
const mistaDelniku = [];                                  // podle x sestupně: [x]
for (let w = 0; w < PICNICH; w++) for (const a of MISTA_D) mistaDelniku.push(xPicniho(w) + a);
// pořadí v souboru (od čela) a úkoly: R soubor vpravo (z = +1,5), L vlevo
const UKOLY = {
  R: [["oprava", 8, 450], ["bocni", 16, 0], ["bocni", 16, 2], ["bocni", 16, 4], ["nova", 24]],
  L: [["bocni", 16, 1], ["oprava", 8, Math.round((BOCNI[1].x + BOCNI[3].x) / 2)], ["bocni", 16, 3], ["bocni", 16, 5], ["nova", 24]],
};
const PRACE = 600;                                        // s – práce na místě
const DELNICI = [];                                       // { sg, i (v souboru), ukol, misto: [x, z], tam: Draha, tPrijezd, zpet: Draha, tZpet }
const ZASEKY = [], NOVE_CESTY = [], OPRAVY = [];
{
  const zZpet = { R: 4.5, L: -4.5 };
  for (const strana of ["R", "L"]) {
    const sg = strana === "R" ? 1 : -1;
    let i = 0;
    for (const [druh, n, arg] of UKOLY[strana]) {
      const cleni = [];
      for (let j = 0; j < n; j++, i++) {
        const x0 = mistaDelniku[i], start = [x0, sg * Z_ULICE];
        let cil, pred, sNova = 0;
        if (druh === "bocni") {
          const b = BOCNI[arg], rank = Math.floor(j / 2), lr = j % 2 ? 1.2 : -1.2;
          cil = [b.x + lr, b.strana * (14 + 3.2 * (7 - rank))];
          pred = [[b.x - 30, sg * 1.5], [b.x, sg * 1.5], [b.x + lr, b.strana * 9], cil];
        } else if (druh === "oprava") {
          cil = [arg - 3.06 * j, sg * 6.5];
          pred = [[arg - 3.06 * j - 40, sg * 1.5], [arg - 3.06 * j - 15, sg * 1.5], cil];
        } else {
          const vt = VETVE[strana], s = 70 + 6.12 * (n / 2 - 1 - Math.floor(j / 2)), [x, z, tx, tz] = vt.poz(s);   // první dojede nejdál
          sNova = s;
          const lr = j % 2 ? 1.6 : -1.6;
          cil = [x - lr * tz, z + lr * tx];
          const [x1, z1] = vt.poz(s - 25);
          pred = [[XJ - 30, sg * 1.5], [XJ + 15, sg * 1.5], [x1 - lr * tz, z1 + lr * tx], cil];
        }
        const tam = new Draha([[start[0] - 50, start[1]], start, [-300, sg * Z_ULICE], [XM, sg * 1.5], [AX, sg * 1.5], ...pred], 6);
        const s0 = tam.delkaK(start[0], start[1], 0, 80);
        cleni.push({ sg, strana, i, druh, arg, j, start, cil, tam, s0, L: tam.L - s0, sNova });
      }
      // všichni souboru vyrazí naráz (pevný soubor), každý zastaví na svém místě
      for (const d of cleni) { d.t0 = T.P2 + 8; d.tPrijezd = konecPohybu(d.t0, d.L, V_KLUS, 4); }
      const tHotovo = Math.max(...cleni.map((d) => d.tPrijezd)) + PRACE;
      if (druh === "bocni") ZASEKY.push({ x: BOCNI[arg].x, z: BOCNI[arg].strana * Z_ZASEKU, rot: 0, delka: 18, t: tHotovo - PRACE / 2, druh: "boční", strom: 0 });
      if (druh === "oprava") OPRAVY.push({ x: arg, z: sg * 6.5, t: tHotovo - PRACE / 2 });
      if (druh === "nova") NOVE_CESTY.push({ strana, t: tHotovo - 60 });
      // zpátky: kdo je nejblíž hlavní cestě, jede první (po 1 s)
      // zpátky (k −x): napřed ti, kdo jsou blíž hlavní cestě, u opravy ti víc vzadu (menší x)
      cleni.sort((a, b) => (druh === "oprava" ? a.cil[0] - b.cil[0] : druh === "nova" ? a.sNova - b.sNova || a.j - b.j : Math.abs(a.cil[1]) - Math.abs(b.cil[1]) || a.j - b.j));
      cleni.forEach((d, k) => { d.tZpet = tHotovo + k * 1.1; });
      DELNICI.push(...cleni);
    }
  }
  // cesty zpátky: z místa na hlavní cestu (z = ±4,5), k ústí a do uličky; místa v uličce podle pořadí příjezdu (nejhlubší první)
  for (const strana of ["R", "L"]) {
    const sg = strana === "R" ? 1 : -1, cleni = DELNICI.filter((d) => d.strana === strana);
    for (const d of cleni) {
      let ven;
      if (d.druh === "bocni") { const b = BOCNI[d.arg]; ven = [d.cil, [b.x + (d.cil[0] - b.x), b.strana * 9], [b.x - 6, zZpet[strana]]]; }
      else if (d.druh === "oprava") ven = [d.cil, [d.cil[0] - 8, zZpet[strana]]];
      else {
        // nová cesta: na její osu a po ní zpátky k rozcestí
        const vt = VETVE[strana];
        ven = [d.cil];
        for (let s = d.sNova - 6; s > 24; s -= 8) { const [x, z] = vt.poz(s); ven.push([x, z]); }
        ven.push([XJ + 8, zZpet[strana]], [XJ - 20, zZpet[strana]]);   // každý soubor svým pruhem (vpravo +4,5, vlevo −4,5)
      }
      d.ven = ven;
      d.zpetTmp = new Draha([...ven, [AX, zZpet[strana]], [XM, zZpet[strana]], [-300, sg * Z_ULICE], [-4000, sg * Z_ULICE]], 6);
      d.tVUlici = d.tZpet + (d.zpetTmp.delkaK(-300, sg * Z_ULICE, 0, d.zpetTmp.L)) / V_KLUS;
    }
    const poradi = [...cleni].sort((a, b) => a.tVUlici - b.tVUlici);
    const mista = [...mistaDelniku].sort((a, b) => a - b);      // nejhlubší (nejmenší x) první
    poradi.forEach((d, k) => {
      d.konec = [mista[k], sg * Z_ULICE];
      d.zpet = new Draha([...d.ven, [AX, zZpet[strana]], [XM, zZpet[strana]], [-300, sg * Z_ULICE], [mista[k] - 0.001, sg * Z_ULICE], [mista[k] - 60, sg * Z_ULICE]], 6);
      d.Lzpet = d.zpet.delkaK(mista[k], sg * Z_ULICE, d.zpet.L - 70, d.zpet.L);
      d.tDoma = konecPohybu(d.tZpet, d.Lzpet, V_KLUS, 4);
    });
  }
}
// spřežení pícního vozu se zapřáhne, až jsou na jeho místech všichni čtyři
T.P3 = Math.max(...DELNICI.map((d) => d.tDoma)) + 10;

// ===== 7. ze čtyř řad dva, zeď z pícních vozů (fáze 3) ===================================================================
const DR_POSUN = new Draha([[0, 0], [10, 0], [30, POSUN_Z], [POSUN_X, POSUN_Z]], 12);   // prostřední vůz k krajní řadě
const T_POSUN = T.P3 + 5, T_POSUN_KONEC = konecPohybu(T_POSUN, DR_POSUN.L, V);
const ZED = { x0: -100, z: -40, rady: 10 };                 // přední řada zdi (počátky vozů), osa zdi
const zLane = (c) => ZED.z + (c - 1.5) * P;
const xRadyZdi = (r) => ZED.x0 - ROZ * r;
const PICNI = [];                                         // { strana, w, rada, lane, dr, t0, L }
{
  for (const strana of ["L", "R"]) {
    const sg = strana === "R" ? 1 : -1;
    for (let w = 0; w < PICNICH; w++) {
      const k = (strana === "L" ? 0 : PICNICH) + w, rada = Math.floor(k / 4), c = k % 4, zc = zLane(c);
      const x0 = xPicniho(w) + POSUN_X, z0 = sg * (15 + POSUN_Z);
      const body = strana === "L"
        ? [[x0 - 100, z0], [x0, z0], [-300, z0], [-262, zc], [xRadyZdi(rada) + 100, zc]]
        : [[x0 - 100, z0], [x0, z0], [-360, z0], [-292, -38], [-256, zc], [xRadyZdi(rada) + 100, zc]];
      const dr = new Draha(body, strana === "L" ? 20 : [0, 0, 30, 30, 16, 0]);
      const s0 = dr.delkaK(x0, z0, 0, 120), sK = dr.delkaK(xRadyZdi(rada), zc, dr.L - 200, dr.L);
      PICNI.push({ strana, w, k, rada, lane: c, dr, s0, L: sK - s0 });
    }
  }
  const tL = T_POSUN_KONEC + 3;
  for (const p of PICNI) if (p.strana === "L") p.t0 = tL;
  // pravé pícní vozy vyrazí tak, aby jejich čelo přejelo osu až za posledním levým
  const posledniL = PICNI.find((p) => p.strana === "L" && p.w === PICNICH - 1);
  const tLprejede = tL + RAMPA / 2 + (posledniL.dr.delkaK(-300, -35, 0, posledniL.dr.L) - posledniL.s0 + 25) / V;
  const prvniR = PICNI.find((p) => p.strana === "R" && p.w === 0);
  const tR = tLprejede - (prvniR.dr.delkaK(-300, -35, 0, prvniR.dr.L) - prvniR.s0) / V - RAMPA / 2;
  for (const p of PICNI) if (p.strana === "R") p.t0 = Math.max(tL, tR);
  for (const p of PICNI) p.t1 = konecPohybu(p.t0, p.L, V);
}
const T_ZED = Math.max(...PICNI.map((p) => p.t1));
// obránci: čtyři u každého pícního vozu (za korbou ±1 m, vpravo u spřežení), v zdi mezi řadami a mezi spřeženími
const MISTA_OBR = [[-2.95, -1.0], [-2.95, 1.0], [4.3, 1.7], [6.3, 1.7]];
T.P4 = T_ZED + 15;

// ===== 8. tok kolony Σ(t) (čelo za ústím) ==============================================================================
// členové stojí na svých místech, dokud je tok nezavolá (Σ ≥ q − D), pak jedou krokem; za ústím u = Σ − q
// stání členů: bloky pěších na ose za sebou od X_BLOKU, vozy v řadách (prostřední po výměně o POSUN_X dál), děla po oblouku
{
  let x = X_BLOKU;
  for (const m of KOLONA) if (m.druh === "blok") { m.xPark = x; x -= m.delka + 4; m.dr = DR_BLOK[m.vetev]; m.sA = sA(m.dr); m.D = m.sA - (m.xPark + 4000); }
  for (const m of KOLONA) if (m.druh === "vuz") {
    const fr = FRONTY[m.v.strana + m.v.fronta], x0 = X_HLAVA - ROZ * m.v.i + (m.v.fronta === "M" ? POSUN_X : 0);
    m.dr = fr.dr; m.sA = fr.sA; m.D = fr.sA - (x0 + 4000);
  }
  for (const m of KOLONA) if (m.druh === "delo") { m.dr = drG1; m.sA = sA_G1; m.D = sA_G1 - (S_G1_CELO - ROZ * m.k); }
}
const S0 = Math.min(...KOLONA.map((m) => m.q - m.D));     // tok začne tak, aby nikdo nestál před svým místem
function sestavTok(udalosti) {                            // [[t, +1 jede | −1 zastaví (začátek rampy)]]
  return (t) => { let s = S0; for (const [tk, sg] of udalosti) s += sg * V * RAMPA * plynuleInt((t - tk) / RAMPA); return s; };
}
const tok = { ud: [[T.P4, 1]] };
const zastavNa = (ud, sCil) => {                          // přidá zastavení tak, aby tok stál na sCil
  const tGo = ud[ud.length - 1][0], sGo = sestavTok(ud.slice(0, -1))(tGo + 1e6);   // tok stojí před rozjezdem
  ud.push([tGo + (sCil - sGo) / V, -1]);
};
const S_STOJ1 = U_J + Q_R1 + VYRAZ_O;                       // čelo staré cesty a první skupina u odbočky – čeká se na Uhry
zastavNa(tok.ud, S_STOJ1);
let SIG = sestavTok(tok.ud);
const tPri = (sCil, od, do_) => { let a = od, b = do_; for (let i = 0; i < 70; i++) { const m = (a + b) / 2; if (SIG(m) < sCil) a = m; else b = m; } return b; };
const T_OCAS = tPri(L_KOL, T.P4, T.P4 + 1e5);            // poslední vůz za ústím
const T_STOJ1 = tok.ud[1][0] + RAMPA;
T.UTOK = T_OCAS - 150;                                    // když pouští poslední vozy, Uhři udeří

// toky větví za odbočkou: ρ_b(c) – kolik větve projelo odbočkou, když je u ní místo kolony c = Σ − U_J
function tokVetve(intervaly) {
  intervaly.sort((a, b) => a[0] - b[0]);
  const cum = []; let s = 0;
  for (const [a, b] of intervaly) { cum.push(s); s += b - a; }
  return (c) => {
    let lo = 0, hi = intervaly.length - 1;
    if (!intervaly.length || c <= intervaly[0][0]) return 0;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (intervaly[m][0] <= c) lo = m; else hi = m - 1; }
    return cum[lo] + Math.min(c, intervaly[lo][1]) - intervaly[lo][0];
  };
}
const RHO = {};
{
  const iv = { O: [[-1e6, Q_R1 + VYRAZ_O]], R: [], L: [] };
  // za poslední skupinou řadu jede větev ještě 40 m, ať odbočku uvolní pro druhý řad
  KOLONA.forEach((m, i) => {
    if (m.vetev === "O") return;
    iv[m.vetev].push([m.q, m.q + m.roz]);
    const dalsi = KOLONA[i + 1];
    if (dalsi && dalsi.vetev !== m.vetev) iv[m.vetev].push([m.q + m.roz, m.q + m.roz + UVOLNI]);
  });
  iv.R.push([Q_KONEC, Q_KONEC + NAVIC]); iv.L.push([Q_KONEC, Q_KONEC + NAVIC]);
  for (const b of ["O", "R", "L"]) RHO[b] = tokVetve(iv[b]);
}

// ===== 9. zadní voj (dělníci, děla z vršku, pěší, obránci ze zdi) ==========================================================
// tok zadního voje Σ_Z(t): za ocasem kolony (dokud je na lesní cestě), na konci na poli vlevo od děl (z = −90)
const Z_ZADNI = -90, X_ZADNI_KONEC = F + 700, X_RG1 = -92;   // pěší zadního voje stojí na z = −72 od x = −92 dozadu
const drZadni = (pred, b = 0, R = 60) => new Draha([...pred, [AX, b], [F + 60, b], [F + 160, Z_ZADNI + b], [F + 6000, Z_ZADNI + b]], R);
const ZADNI = [];                                         // členové: { druh, q, dr, D (k ústí), b, ... }
{
  // dělníci pěšky v uličkách (dva soubory → dvojice), místa podle x
  const mista = [...mistaDelniku].sort((a, b) => b - a), x0 = mista[0];
  for (const strana of ["L", "R"]) {
    const sg = strana === "R" ? 1 : -1, dr = new Draha([[-4000, sg * Z_ULICE], [-300, sg * Z_ULICE], [XM, sg * 1.5], [AX, sg * 1.5], [F + 60, sg * 1.5], [F + 160, Z_ZADNI + sg * 1.5], [F + 6000, Z_ZADNI + sg * 1.5]], [0, 60, 60, 0, 60, 60, 0]);
    const sAu = dr.delkaK(AX, sg * 1.5);
    mista.forEach((x, k) => ZADNI.push({ druh: "dělník", strana, q: x0 - x, dr, sA: sAu, sPark: x + 4000, k }));
  }
  let q = x0 - mista[mista.length - 1] + 9;
  // děla z vršku: z místa v kruhu dovnitř přes střed k MG a k ústí
  G2_UHLY.forEach((a, k) => {
    const [cx, cz] = dirUhel(a), spot = [C[0] + 45 * cx, C[1] + 45 * cz];
    const dr = drZadni([[spot[0] + 20 * cx, spot[1] + 20 * cz], spot, [C[0] + 8 * Math.cos(PHI_MG), C[1] + 8 * Math.sin(PHI_MG)], MG, [-50, 0]], 0, [0, 0, 20, 20, 20, 0, 60, 60, 0]);
    ZADNI.push({ druh: "dělo", k, q, dr, sA: dr.delkaK(AX, 0), sPark: dr.delkaK(spot[0], spot[1], 0, 40), spot, uhel: a });
    q += ROZ;
  });
  q += 5 - ROZ;
  // pěší zadního voje (248) v bloku po šesti u zdi (stanoviště z = −62)
  const nPesich = 600 - DELA.G1 * 2 - DELA.G2 * 2 - 160 - 4 * 2 * PICNICH;
  const radu = Math.ceil(nPesich / BLOK), dr = drZadni([[-4000, -72], [-85, -72], [-62, -18], [-45, 0]], 0, [0, 30, 20, 10, 0, 60, 60, 0]);
  ZADNI.push({ druh: "pěší", q, dr, sA: dr.delkaK(AX, 0), sPark: X_RG1 + 4000, radu, n: nPesich });
  q += (radu - 1) * RAD;
  for (const m of ZADNI) m.D = m.sA - m.sPark;
}
const Q_ZADNI_KONEC = ZADNI[ZADNI.length - 1].q;          // poslední řada pěších zadního voje
const U_ZADNI_KONEC = drZadni([]).delkaK(X_ZADNI_KONEC, Z_ZADNI, 0, 1e4) - drZadni([]).delkaK(AX, 0);
const T_Z0 = T_OCAS - 420;                                // dělníci vyrazí za ocasem kolony
function tokZadni(sig) {
  const SL = Math.min(...ZADNI.map((m) => m.q - m.D));
  return tabulka(T_Z0, T_Z0 + 40000, 0.1, SL, (t, y, dt) => {
    const kolona = sig(t) - L_KOL;                        // záď kolony za ústím
    const strop = kolona < U_J + 25 ? kolona - 8 : Infinity;
    const v = Math.min(V * plynule((t - T_Z0) / RAMPA), Math.max(0, (Math.min(strop, U_ZADNI_KONEC) - y) / 1.5));
    return y + v * dt;
  });
}
let SZ = tokZadni(SIG);

// zeď do ústí: pícní vozy (řady) po dráze zdi, přední řada až na x = 12 + 9 řad (počátek), zadní na x = 12
const DR_ZED = new Draha([[-600, ZED.z], [-70, ZED.z], [-25, 0], [F + 6000, 0]], 70);
const S_ZED_KLID = DR_ZED.delkaK(ZED.x0, ZED.z, 0, 700), X_ZED_ZADNI = 12;
const S_ZED_CIL = DR_ZED.delkaK(X_ZED_ZADNI + ROZ * (ZED.rady - 1), 0, 500, 1000);
const posledniPesi = ZADNI[ZADNI.length - 1];
let T_ZED0, T_ZAVRENO;
function rozvrhZdi() {
  // zeď vyrazí tak, aby přední řada (koně) vjela do ústí 12 m za poslední řadou pěších
  // zeď vyrazí, až poslední řada pěších zadního voje přešla přes její dráhu k ústí (10 m před ústím)
  T_ZED0 = SZ.inv(Q_ZADNI_KONEC - 10) - 10;
  T_ZAVRENO = konecPohybu(T_ZED0, S_ZED_CIL - S_ZED_KLID, V);
}
rozvrhZdi();
T.ZAVRENO = T_ZAVRENO;

// obránci: místa ve zdi (řada r, dráha posunutá o lane), odchod dopředu bočními uličkami (z = ±7,75) před zeď
const Z_ULICKA = 7.75, X_PRIPOJ = X_ZED_ZADNI + ROZ * (ZED.rady - 1) + KONE + 9;   // před přední řadou zdi
const OBRANCI = [];
{
  const xZ = (r) => X_ZED_ZADNI + ROZ * (ZED.rady - 1 - r);   // počátek vozu řady r v zavřené zdi
  for (const p of PICNI) {
    const zc = (p.lane - 1.5) * P;
    MISTA_OBR.forEach(([a, b], m) => {
      const x = xZ(p.rada) + a, z = zc + b;
      // kam vstoupí do uličky: z mezery za korbou rovnou do strany; od spřežení dopředu do mezery před ním
      const xMezera = m < 2 ? x : xZ(p.rada) + ROZ - 2.4 - 1.55;
      const strana = m < 2 ? (z < 0 ? -1 : 1) : (z > 0 ? 1 : -1);
      OBRANCI.push({ p, m, a, b, x, z, xMezera, strana, zUlicka: strana * Z_ULICKA, vUlici: Math.abs(z) > Z_ULICKA - 1.3 });
    });
  }
  // pořadí v souboru strany: kdo vstupuje do uličky víc vpředu, jde první; v mezeře blíž k uličce první
  for (const s of [-1, 1]) {
    const cleni = OBRANCI.filter((o) => o.strana === s);
    cleni.sort((a, b) => (b.vUlici ? b.x : b.xMezera) - (a.vUlici ? a.x : a.xMezera) || Math.abs(a.z - a.zUlicka) - Math.abs(b.z - b.zUlicka) || b.x - a.x);
    cleni.forEach((o, k) => { o.k = k; });
  }
  // vyrovnat soubory (stejně dvojic) – přebytek přejde na druhou stranu jako poslední
  const nL = OBRANCI.filter((o) => o.strana < 0).length, nP = OBRANCI.length - nL;
  if (nL !== nP) {
    const vic = nL > nP ? -1 : 1, kolik = Math.abs(nL - nP) / 2;
    const presun = OBRANCI.filter((o) => o.strana === vic).sort((a, b) => b.k - a.k).slice(0, kolik);
    const kMax = Math.max(...OBRANCI.filter((o) => o.strana === -vic).map((o) => o.k));
    presun.forEach((o, i) => { o.strana = -vic; o.zUlicka = -vic * Z_ULICKA; o.k = kMax + 1 + i; });
  }
  for (const o of OBRANCI) {
    const body = [[o.x, o.z]];
    if (!o.vUlici) {
      if (o.m >= 2) body.push([o.xMezera, o.z]);
      body.push([o.xMezera, o.zUlicka]);
    } else body.push([o.x + 0.01, o.zUlicka]);
    const nPred = body.length;
    body.push([X_PRIPOJ - 6, o.zUlicka], [X_PRIPOJ, o.strana * 1.5], [F + 60, o.strana * 1.5], [F + 160, Z_ZADNI + o.strana * 1.5], [F + 6000, Z_ZADNI + o.strana * 1.5]);
    const R = body.map((_, i) => (i === 0 || i === body.length - 1 ? 0 : i < nPred ? 0.5 : i < nPred + 2 ? 3 : 60));
    o.dr = new Draha(body, R);
    o.sPripoj = o.dr.delkaK(X_PRIPOJ, o.strana * 1.5, 0, 200);
    o.q = 1.3 * o.k;
  }
}
// tok obránců Σ_O(t) = u (za ústím) první dvojice; za posledními pěšími zadního voje
const U_PRIPOJ = X_PRIPOJ - AX, T_OBR0 = T.ZAVRENO + 400;
function tokObrancu(sz) {
  return tabulka(T_OBR0, T_OBR0 + 40000, 0.1, U_PRIPOJ - 1e-6, (t, y, dt) => {
    const strop = sz(t) - Q_ZADNI_KONEC - 5;
    const v = Math.min(V * plynule((t - T_OBR0) / RAMPA), Math.max(0, (strop - y) / 1.5));
    return y + v * dt;
  });
}
let SO = tokObrancu(SZ);
const casyObrancu = (so) => { for (const o of OBRANCI) { o.tPripoj = so.inv(U_PRIPOJ + o.q); o.t0 = o.tPripoj - o.sPripoj / V; } };
casyObrancu(SO);
const N_OBR_RAD = Math.max(...OBRANCI.map((o) => o.k)) + 1;
// záseky na cestě za posledními obránci
const X_ZASEKY = [X_PRIPOJ + 14, X_PRIPOJ + 70];
const T_ODCHOD = Math.max(...OBRANCI.map((o) => o.tPripoj));
for (const [i, x] of X_ZASEKY.entries()) {
  const t = SO.inv(x + 25 - AX + 1.3 * (N_OBR_RAD - 1)) + 20;
  ZASEKY.push({ x, z: 0, rot: Math.PI / 2 + (i ? -0.25 : 0.2), delka: 22, t, druh: "hlavní", strom: 1 });
}

// ===== 10. útok Uhrů u vršku a u zdi =========================================================================================
// oddíly jízdních střelců (25 × 10, po 3 m vedle sebe a 4 m za sebou) dotírají: přicválají, zpomalí, vystřelí, odcválají
const ODDIL = { sirka: 25, hloubka: 10, ROZ_B: 3.6, ROZ_A: 4.0 };
const BLIZKO = 35;
function vyrobNajezd(L1, dleProdleva = 0) {                 // dráha oddílu ve vlastní soustavě: [podél, k cíli]
  const RU = 6, OB = Math.PI * RU, S1 = L1, S2 = L1 + OB, S3 = S2 + L1, L = S3 + 2 * RU;
  const poz = (s) => {
    if (s <= S1) return [0, s];
    if (s <= S2) { const fi = (s - S1) / RU; return [RU - RU * Math.cos(fi), L1 + RU * Math.sin(fi)]; }
    if (s <= S3) return [2 * RU, L1 - (s - S2)];
    return [2 * RU - (s - S3), 0];
  };
  const v = (s) => {
    if (s <= S1) return Math.min(0.4 + 5.1 * plynule(s / 15), 1.4 + 4.1 * plynule((S1 - s) / 22));
    if (s <= S2) return dleProdleva ? 0.35 : 1.4;
    if (s <= S3) return Math.min(1.4 + 4.1 * plynule((s - S2) / 12), 0.4 + 5.1 * plynule((S3 - s) / 18));
    return 0.4;
  };
  const ds = 0.05, n = Math.ceil(L / ds), tau = new Float64Array(n + 1);
  for (let i = 1; i <= n; i++) tau[i] = tau[i - 1] + ds / v((i - 0.5) * ds);
  const sZ = (t) => {
    if (t <= 0) return 0;
    if (t >= tau[n]) return L;
    let a = 0, b = n;
    while (b - a > 1) { const m = (a + b) >> 1; if (tau[m] <= t) a = m; else b = m; }
    return (a + (t - tau[a]) / (tau[b] - tau[a])) * ds;
  };
  return { poz, sZ, T: tau[n], apex: tau[Math.round((S1 + OB / 2) / ds)], L1 };
}
// stanoviště: o0, o1 na vršek (ve dne mimo dostřel děl), pak k ústí; o0 se nakonec dobude k zadní řadě zdi
const UHEL_O = { o0: (265 / 180) * Math.PI, o1: (185 / 180) * Math.PI };   // odkud dotírají na vršek (o0 od jihu, o1 od západu)
const STAN = { o0: [C[0] + 340 * Math.cos(UHEL_O.o0), C[1] + 340 * Math.sin(UHEL_O.o0)], o1: [C[0] + 340 * Math.cos(UHEL_O.o1), C[1] + 340 * Math.sin(UHEL_O.o1)] };
const STAN_USTI = { o1: [-420, 70], o0: [-330, -30] };   // o1 dotírá na zeď z boku, o0 se pak dobude k zadní řadě
const CIL_VRSEK = { o0: [C[0] + 45 * Math.cos(UHEL_O.o0), C[1] + 45 * Math.sin(UHEL_O.o0)], o1: [C[0] + 45 * Math.cos(UHEL_O.o1), C[1] + 45 * Math.sin(UHEL_O.o1)] };
const X_ZADNI_RADA = X_ZED_ZADNI - 2.4;                   // záď zadní řady zavřené zdi
// časy: dva nájezdy na vršek, přesun k ústí, nájezdy o1 na zeď, o0 až po odchodu obránců
const NAJEZDY = { o0: [], o1: [] };                        // { t0, N, stan, smer (k cíli), bok }
{
  const najezd = (jm, t0, stan, cil, apexDist, prodleva = 0) => {
    const dx = cil[0] - stan[0], dz = cil[1] - stan[1], d = Math.hypot(dx, dz), smer = [dx / d, dz / d];
    const L1 = d - apexDist - 6;                          // vrchol U-otočky (L1 + 6) je apexDist od cíle
    const N = vyrobNajezd(L1, prodleva);
    NAJEZDY[jm].push({ t0, N, stan, smer, cil, prodleva });
    return t0 + N.T;
  };
  najezd("o0", T.UTOK + 10, STAN.o0, CIL_VRSEK.o0, BLIZKO);
  najezd("o1", T.UTOK + 60, STAN.o1, CIL_VRSEK.o1, BLIZKO);
}
const PRESUN = { o0: null, o1: null };                    // přesun mezi stanovišti (rovně, klusem)
{
  const t1 = T.ZAVRENO - 60;
  for (const jm of ["o0", "o1"]) {
    const n = NAJEZDY[jm][NAJEZDY[jm].length - 1], tKonec = n.t0 + n.N.T;
    const a = STAN[jm], b = STAN_USTI[jm], d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    PRESUN[jm] = { t0: Math.max(tKonec + 20, t1 - d / V_KLUS - 20 + (jm === "o0" ? 120 : 0)), a, b, d };
  }
}
{
  const cilZdi = (z) => [X_ZADNI_RADA, z];
  let t = T.ZAVRENO + 20;
  for (let i = 0; i < 3; i++) {
    const n = vyrobNajezd(Math.hypot(cilZdi(70)[0] - STAN_USTI.o1[0], 0) - 40 - 6);
    NAJEZDY.o1.push({ t0: t, N: n, stan: STAN_USTI.o1, smer: [1, 0], cil: cilZdi(70) });
    t += n.T + 15;
  }
  const n = vyrobNajezd(Math.hypot(STAN_USTI.o0[0] - (-8), 0) - 6, true);
  NAJEZDY.o0.push({ t0: Math.max(T_ODCHOD + 30, PRESUN.o0.t0 + PRESUN.o0.d / V_KLUS + 30), N: n, stan: STAN_USTI.o0, smer: [1, 0], cil: [-8, -30], dobyti: true });
}
const DOBYTI = NAJEZDY.o0[NAJEZDY.o0.length - 1];
T.P6 = Math.max(DOBYTI.t0 + DOBYTI.N.T, ...NAJEZDY.o1.map((n) => n.t0 + n.N.T)) + 20;

// ===== 11. Uhři napřed a domů ================================================================================================
// houfy jako kolony po 20 vedle sebe; napřed jedou h8, h0, h1 (po 2,6 m vedle sebe – na poli se otáčejí na místě)
const HOUF = { sloupec: 20, ROZ_R: 3.2 };
const HOUFY = [
  { jm: "h8", x: -150, z: -600, roz: 2.6, napred: -56 }, { jm: "h0", x: -600, z: -800, roz: 2.6, napred: 0 }, { jm: "h1", x: -1200, z: -1000, roz: 2.6, napred: 56 },
  { jm: "h2", x: -1800, z: -1200, roz: 1.7, ven: -1 }, { jm: "h9", x: -150, z: 300, roz: 1.7, ven: 1 }, { jm: "h3", x: -600, z: 500, roz: 1.7, ven: 1 },
  { jm: "h4", x: -1200, z: 700, roz: 1.7, ven: 1 }, { jm: "h5", x: -1800, z: 900, roz: 1.7, ven: 1 }, { jm: "h6", x: -3300, z: -150, roz: 1.7, ven: -1 },
  { jm: "h7", x: -3300, z: 150, roz: 1.7, ven: 1 },
];
const ODDILY = [
  { jm: "o0", ...xz(STAN.o0) }, { jm: "o1", ...xz(STAN.o1) }, { jm: "o2", x: -1000, z: 220 }, { jm: "o3", x: -1900, z: 220 },
  { jm: "o4", x: -3100, z: -380 }, { jm: "o5", x: -3100, z: 380 },
];
function xz(p) { return { x: p[0], z: p[1] }; }
const X_SKRYT = -4400;
const X_OTOCKA = F + 1100, X_CELO_POLE = F + 520;
for (const h of HOUFY) {
  if (h.napred !== undefined) {
    const R = (h.napred - h.z) / 2, xc = X_OTOCKA, body = [[h.x - 600, h.z], [h.x, h.z], [xc, h.z]];
    for (let a = -Math.PI / 2; a <= Math.PI / 2 + 1e-9; a += Math.PI / 24) body.push([xc + R * Math.cos(a), h.z + R + R * Math.sin(a)]);
    body.push([xc, h.napred], [X_CELO_POLE - 2000, h.napred]);
    h.dr = new Draha(body, 1000);   // oblouk z lomené čáry – zaoblení až do poloměru oblouku (vnitřní soubory kolony)
    h.s0 = h.dr.delkaK(h.x, h.z, 0, 700);
    h.sCil = h.dr.delkaK(X_CELO_POLE, h.napred, h.dr.L - 2100, h.dr.L);
  } else {
    const R = 70, body = [[h.x - 600, h.z], [h.x, h.z], [h.x + 20, h.z]];
    for (let a = -Math.PI / 2; a <= Math.PI / 2 + 1e-9; a += Math.PI / 24) body.push([h.x + 20 + R * Math.cos(a), h.z + h.ven * (R + R * Math.sin(a))]);
    body.push([h.x + 20, h.z + h.ven * 2 * R], [-20000, h.z + h.ven * 2 * R]);
    h.dr = new Draha(body, 1000);   // oblouk z lomené čáry – zaoblení až do poloměru oblouku (vnitřní soubory kolony)
    h.s0 = h.dr.delkaK(h.x, h.z, 0, 700);
  }
}
const T_ODJEZD = T.P6 + 30;
for (const h of HOUFY) {
  if (h.napred !== undefined) h.tCil = konecPohybu(T_ODJEZD, h.sCil - h.s0, V_CVAL, 12);
}
T.VYJEZD = Math.max(...HOUFY.filter((h) => h.napred !== undefined).map((h) => h.tCil)) + 60;

// ===== 12. výjezd ==============================================================================================================
tok.ud.push([T.VYJEZD, 1]);
const S_STOJ2 = U_J + Q_BR2;                              // první dvě skupiny venku – stojí, než děla vyčistí pole
zastavNa(tok.ud, S_STOJ2);
SIG = sestavTok(tok.ud);
const T_STOJ2 = tok.ud[tok.ud.length - 1][0] + RAMPA;
T.DELA_VEN = T_STOJ2 + 10;
// děla G1 a pěší R1 (stojí na staré cestě) vyjedou na pole: děla se rozvinou do řady napříč ústím k Uhrům
const Z_DELA = [77, -77, 55, -55, 33, -33, 11, -11];
const X_DELA = F + 270;
const VYJEZD_DEL = [];
{
  for (let k = 0; k < DELA.G1; k++) {
    const m = KOLONA[k], uStop = U_J + RHO.O(S_STOJ1 - U_J) - RHO.O(m.q), x = AX + uStop;
    const zf = Z_DELA[k], sg = Math.sign(zf), za = zf + 12 * sg;
    const dr = new Draha([[x - 50, 0], [x, 0], [F + 40, 0], [F + 160, za], [X_DELA + 14, za], [X_DELA + 26, za], [X_DELA + 26, zf], [X_DELA, zf], [X_DELA - 50, zf]], [0, 0, 60, 60, 0, 6, 6, 0, 0]);
    const s0 = dr.delkaK(x, 0, 0, 100), sK = dr.delkaK(X_DELA, zf, dr.L - 80, dr.L);
    VYJEZD_DEL.push({ k, dr, s0, L: sK - s0, t0: T.DELA_VEN, t1: konecPohybu(T.DELA_VEN, sK - s0, V_DELO) });
  }
}
const BLOK_R1 = KOLONA[DELA.G1];
const VYJEZD_R1 = (() => {
  const uStop = U_J + RHO.O(S_STOJ1 - U_J) - RHO.O(BLOK_R1.q), x = AX + uStop;
  const L = F + 228 - x;
  return { x, L, t0: T.DELA_VEN + 14, t1: konecPohybu(T.DELA_VEN + 14, L, V) };
})();
const T_PRIPRAVENA = Math.max(...VYJEZD_DEL.map((d) => d.t1)) + 8;
T.POLE = T_PRIPRAVENA + 75;                              // po druhé ráně Uhři prchají
T.X2 = T.POLE + 60;
tok.ud.push([T.X2, 1]);
zastavNa(tok.ud, U_J + Q_KONEC + NAVIC);
SIG = sestavTok(tok.ud);
const T_STOJ3 = tok.ud[tok.ud.length - 1][0] + RAMPA;
// tok zadního voje a obránců s celým tokem kolony (do odchodu obránců stejné jako dřív)
SZ = tokZadni(SIG);
SO = tokObrancu(SZ);
T.KONEC = Math.max(T_STOJ3, SZ.inv(U_ZADNI_KONEC - 0.05), SO.inv(SZ(T_Z0 + 39000) - Q_ZADNI_KONEC - 5.05)) + 40;
// tempo přehrávání: přesuny rychle, klíčové chvíle pomalu
const TEMPO = [
  [0, 4], [T.P2 + 40, 64], [T.P3 - 20, 16], [T.P4 - 5, 4], [T.P4 + 420, 64], [T.UTOK - 80, 4], [T.P6 + 20, 16],
  [T.P6 + 400, 64], [T.VYJEZD - 20, 16], [T.DELA_VEN - 10, 4], [T.X2 + 60, 16], [T.X2 + 500, 64],
];
// kamera: u ústí, při jízdě Uhrů napřed k poli za lesem
const U_POLE = F + 790;                                   // cíl celku 490 m za lesem: výjezd i Uhři na poli
const ujetoV = (t) => U_POLE * plynule((t - (T.P6 + 200)) / 2000);

// ===== 13. reliéf a les pro krajinu ==========================================================================================
function vyskaLesa(x, z) {
  let h = 0;
  const dx = x - VRSEK.x, dz = z - VRSEK.z, r = Math.sqrt(dx * dx + dz * dz);
  if (r < VRSEK.r1) h += VRSEK.h * (1 - mezi(VRSEK.r0, VRSEK.r1, r));
  if (x > F - 160 && x < F + 7000) {
    const fx = mezi(F - 160, F + 120, x) * (1 - mezi(F + 6000, F + 7000, x)), a = Math.abs(z);
    h += fx * (30 * mezi(150, 270, a) - 14 * mezi(650, 1000, a));
  }
  return h + 20 * mezi(900, 1500, Math.abs(z));
}
const lesVaha = (x, z) => (x < 0 || x > F || Math.abs(z) > W_LESA + 15 ? 0 : (1 - mezi(-2, 14, -x) * 0) * mezi(-8, 12, Math.min(x, F - x)) * (1 - mezi(W_LESA - 5, W_LESA + 15, Math.abs(z))) * mezi(PRUSEK - 3, PRUSEK + 3, Math.abs(z)));
// průseky bez stromů: hlavní cesta, boční cesty, nové cesty (vzorky drah)
const PRUSEKY = (() => {
  const body = [];
  for (const b of ["R", "L"]) for (const [x, z] of vzorkuj(VETVE[b], 1.5)) if (x < F + 5) body.push([x, z]);
  return body;
})();
const bunkyPruseku = new Map();
for (const [x, z] of PRUSEKY) { const k = `${Math.floor(x / 20)},${Math.floor(z / 20)}`; if (!bunkyPruseku.has(k)) bunkyPruseku.set(k, []); bunkyPruseku.get(k).push([x, z]); }
function volnoOdStromu(x, z) {
  if (Math.abs(z) < PRUSEK + 0.1) return false;
  for (const b of BOCNI) if (Math.abs(x - b.x) < 4.6 && Math.sign(z) === b.strana) return false;
  for (let i = Math.floor((x - 10) / 20); i <= Math.floor((x + 10) / 20); i++) for (let j = Math.floor((z - 10) / 20); j <= Math.floor((z + 10) / 20); j++) {
    for (const [a, c] of bunkyPruseku.get(`${i},${j}`) || []) if (Math.hypot(a - x, c - z) < PRUSEK + 0.1) return false;
  }
  return true;
}
const STROMY = (() => {
  const r = rng(611), out = [];
  const druh = () => { const u = r(); return u < 0.55 ? 0 : u < 0.7 ? 1 : u < 0.9 ? 2 : 3; };
  const VYSKY = [[20, 27], [18, 24], [22, 30], [15, 21]];
  for (let gx = 0; gx < F; gx += 10) for (let gz = -W_LESA; gz < W_LESA; gz += 10) {
    const cx = gx + 5, cz = gz + 5, a = Math.abs(cz);
    const husto = a < 45 || gx < 500 || gx > F - 650 || a > W_LESA - 28;
    if (!husto && ((Math.floor(gx / 10) + Math.floor((gz + 1000) / 10)) % 5 !== 0)) continue;
    const x = cx + (r() - 0.5) * 7, z = cz + (r() - 0.5) * 7;
    if (x < 1.5 || x > F - 1.5 || Math.abs(z) > W_LESA) continue;
    if (!volnoOdStromu(x, z)) continue;
    const d = druh(), [h0, h1] = VYSKY[d];
    out.push([x, z, r() * Math.PI * 2, h0 + (h1 - h0) * r(), d]);
  }
  return out;
})();
const PROFIL_CESTY = [[-2.6, 0.05], [-1.3, 0.07], [0, 0.07], [1.3, 0.07], [2.6, 0.05]];   // jako krajina.js (polní cesta)
const ZACATEK_RELIEFU = -5200, KONEC_RELIEFU = F + 5200, OKRAJ_R = 600;
export const LES6 = {
  jmeno: "uhry6-les",
  toJSON() { return this.jmeno; },
  nacteno: true,
  nacti: async () => {},
  krok: 10,
  x0: ZACATEK_RELIEFU, x1: KONEC_RELIEFU, z0: -1600, z1: 1600,
  vyska: vyskaLesa,
  vaha(x, z) {
    if (x <= this.x0 || x >= this.x1 || z <= this.z0 || z >= this.z1) return 0;
    return plynule((x - this.x0) / OKRAJ_R) * plynule((this.x1 - x) / OKRAJ_R) * plynule((z - this.z0) / OKRAJ_R) * plynule((this.z1 - z) / OKRAJ_R);
  },
  volno(x, z) { return x > this.x0 && x < this.x1 && z > this.z0 && z < this.z1; },   // v celém reliéfu bez keřů a kamenů
  lesVaha,
  les: { stromy: STROMY, zaseky: ZASEKY },                // krajina.js – postavLes (stromy a záseky od svého času)
  cesty: [
    { druh: "cesta", body: [[X_HLAVA - 2400, 0], [F + 5000, 0]] },
    ...BOCNI.map((b) => ({ druh: "cesta", body: [[b.x, b.strana * 6], [b.x, b.strana * (W_LESA + 20)]] })),
    // nové cesty: pás s časem (krajina.js – vidět až od dokončení)
    ...NOVE_CESTY.map((c) => ({ druh: "cesta", nova: c.strana, od: c.t, profil: PROFIL_CESTY, cas: () => [c.t, 1e9], body: vzorkuj(VETVE[c.strana], 4).map(([x, z]) => [x, z]).filter(([x]) => x < F + 140) })),
  ],
  F, W_LESA,
};
export const KOPEC6 = { teren: LES6, volno: 1 };

// ===== 14. stavba ============================================================================================================
const SLOTY_PESICH = [[5.6, 2.3], [5.6, -2.3], [3.4, 2.3], [3.4, -2.3], [1.2, 2.3], [1.2, -2.3], [-1.0, 2.3], [-1.0, -2.3], [-3.0, 2.3], [-3.0, -2.3]];
const SLOTY_JEZDCU = [[3.0, 3.8], [1.0, -3.8], [-2.0, 3.8]];
export function postavDen6({ rozvrh, sablonyVozu, jezdci }, seed = 1426) {
  const r = rng(seed);
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const kusy = [], jednotky = [];
  const kus = (typ, x, z, rot = 0, s = 1, faze0 = 0, barvy = null) => {
    const k = { typ, x, y: 0, z, rot, s, faze0, barvy, px: x, py: 0, pz: z, prot: rot, ujeto: 0 };
    kusy.push(k);
    return k;
  };
  const pestre = (typ) => (NEPREBARVOVAT.test(typ) ? null : { kabat: r() < 0.35 ? null : vyber(PALETA_KABAT), nohavice: r() < 0.35 ? null : vyber(PALETA_NOHAVICE) });
  const pesak = (typ) => kus(typ, 0, 0, 0, 0.97 + 0.06 * r(), r(), pestre(typ));
  const sablony = { delovy: sablonyVozu.filter((s) => s.typ === "delovy"), proutenny: sablonyVozu.filter((s) => s.typ === "proutenny") };
  const vzory = vzoryHoufcu(rozvrh);
  const typyPesich = [...new Set(vzory.flat().map((p) => p.typ))];
  const vyrC = vyrobce(jezdci, r);
  const srsti = () => { const o = {}; for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) o[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 }; return o; };
  const jezdecC = () => { vyrC.jezdec("jezdec", null, -1, 0, 0, 0); const j = vyrC.jednotky[vyrC.jednotky.length - 1]; return j; };

  // 1. vozy: čtyři řady (krajní 180 dělové, prostřední 120 proutěné); pícní = prvních 20 prostřední řady
  const RADY = [
    { jm: "krajní levá", vozu: CESI.rady[0], druh: "delovy", strana: "L", fronta: "O" },
    { jm: "prostřední levá", vozu: CESI.rady[1], druh: "proutenny", strana: "L", fronta: "M" },
    { jm: "prostřední pravá", vozu: CESI.rady[2], druh: "proutenny", strana: "R", fronta: "M" },
    { jm: "krajní pravá", vozu: CESI.rady[3], druh: "delovy", strana: "R", fronta: "O" },
  ];
  const vozy = [], lide = [];
  const clovek = (vi, role, k, extra = {}) => { const l = { k, vuz: vi, role, ...extra }; lide.push(l); return l; };
  for (const rada of RADY) for (let i = 0; i < rada.vozu; i++) {
    const sab = vyber(sablony[rada.druh]), faze = r();
    const x = X_HLAVA - ROZ * i, z = Z0[rada.jm];
    const j = { druh: "vuz", rada: rada.jm, kusy: { vuz: kus(sab.vuz, x, z, 0, 1, faze), tym: kus(sab.tym, x, z, 0, 1, faze, srsti()), vozka: kus(sab.vozka_soubor, x, z, 0, 1, faze) }, oteze: sab.oteze || [], otezeTymu: sab.tym };
    jednotky.push(j);
    const picni = rada.fronta === "M" && i < PICNICH;
    const v = { j, rada: rada.jm, strana: rada.strana, fronta: rada.fronta, i, picni, korba: KORBA[rada.druh], lide: [] };
    if (!picni) {
      v.skupina = SKUPINY.find((sk) => sk.vozy.some((q) => q.strana === v.strana && q.fronta === v.fronta && q.i === i)).jm;
      v.clen = KOLONA.find((m) => m.druh === "vuz" && m.v.strana === v.strana && m.v.fronta === v.fronta && m.v.i === i);
      v.clen.vuz = vozy.length;
    } else v.picniInfo = PICNI.find((p) => p.strana === v.strana && p.w === i);
    vozy.push(v);
  }
  const vuzQ = (strana, fronta, i) => vozy.findIndex((v) => v.strana === strana && v.fronta === fronta && v.i === i);

  // 2. lidé u vozů kolony: jezdci (krajní), deset pěších vedle vozu, ostatní do bloku před skupinou
  const bloky = new Map();
  for (const m of KOLONA) if (m.druh === "blok") bloky.set(m.sk.jm, { clen: m, lide: [] });
  vozy.forEach((v, vi) => {
    if (v.picni) return;
    const jezdcu = v.fronta === "O" ? jezdcuNa(v.strana, v.i) : 0;
    for (let n = 0; n < jezdcu; n++) {
      const j = jezdecC(), [a, b] = SLOTY_JEZDCU[n];
      const l = clovek(vi, "jezdec", j.kusy.jezdec, { kun: j.kusy.kun, a, b: v.strana === "L" ? -b : b });
      v.lide.push(l);
    }
    for (let n = 0; n < VEDLE; n++) {
      const [a, b] = SLOTY_PESICH[n], l = clovek(vi, "u vozu", pesak(vyber(typyPesich)), { a, b });
      v.lide.push(l);
    }
    const blok = bloky.get(v.skupina);
    for (let n = jezdcu + VEDLE; n < NA_VUZ; n++) blok.lide.push(clovek(vi, "pěší", pesak(vyber(typyPesich)), { skupina: v.skupina }));
  });
  for (const { clen, lide: ll } of bloky.values()) ll.forEach((l, n) => { l.blok = clen; l.rad = Math.floor(n / BLOK); l.b = ((n % BLOK) - (BLOK - 1) / 2) * VZOR; });

  // 3. pícní vozy: čtyři obránci u vozu, dělníci (4 na vůz, jezdí na koních spřežení), obsluha děl a pěší zadního voje
  const picniVozy = vozy.map((v, vi) => [v, vi]).filter(([v]) => v.picni);
  const sPicnich = [...picniVozy];                            // pořadí: L w 0–19, R w 0–19
  sPicnich.sort((a, b) => (a[0].strana === b[0].strana ? a[0].i - b[0].i : a[0].strana === "L" ? -1 : 1));
  const obranci = [], dela = [], delnici = [], zadniPesi = [];
  let kp = 0;
  const dalsiPicni = () => sPicnich[Math.floor(kp++ / (NA_VUZ - MISTA_OBR.length)) % sPicnich.length][1];
  for (const [v, vi] of sPicnich) {
    MISTA_OBR.forEach(([a, b], m) => {
      const o = OBRANCI.find((q) => q.p === v.picniInfo && q.m === m);
      const typ = m === 3 && o.k >= N_OBR_RAD - 4 ? "pechota_sekernik_O3" : vyber(typyPesich);
      const l = clovek(vi, "obránce", pesak(typ), { a, b, o });
      obranci.push(l); v.lide.push(l);
    });
  }
  // dělníci: místa v uličkách podle DELNICI (soubor, pořadí) – každý patří k pícnímu vozu (bookkeeping)
  for (const d of DELNICI) {
    const j = jezdecC(), vi = dalsiPicni();
    const l = clovek(vi, "dělník", pesak("pechota_sekernik_O3"), { kun: j.kusy.kun, jezdec: j.kusy.jezdec, d });
    delnici.push(l);
  }
  // děla (houfnice se spřežením a vozkou, dva obsluhy)
  const SAB_DELA = sablony.delovy;
  const novaDela = (n, skupina) => {
    for (let k = 0; k < n; k++) {
      const sab = vyber(SAB_DELA), faze = r();
      const houfnice = kus("houfnice", 0, 0, Math.PI), tym = kus(sab.tym, 0, 0, 0, 1, faze, srsti()), vozka = kus(sab.vozka_soubor, 0, 0, 0, 1, faze);
      houfnice.vzad = true;
      const j = { druh: "houfnice", kusy: { houfnice, tym, vozka }, oteze: [] };
      jednotky.push(j);
      const d = { j, skupina, k, obsluha: [] };
      for (const b of [-2.3, 2.3]) d.obsluha.push(clovek(dalsiPicni(), "obsluha", pesak(vyber(typyPesich)), { b, delo: d }));
      dela.push(d);
    }
  };
  novaDela(DELA.G1, "G1");
  novaDela(DELA.G2, "G2");
  const zp = ZADNI.find((m) => m.druh === "pěší");
  for (let n = 0; n < zp.n; n++) zadniPesi.push(clovek(dalsiPicni(), "zadní", pesak(vyber(typyPesich)), { rad: Math.floor(n / BLOK), b: ((n % BLOK) - (BLOK - 1) / 2) * VZOR }));

  kusy.push(...vyrC.kusy);
  jednotky.push(...vyrC.jednotky);

  // 4. Uhři: houfy (kolony po 20), oddíly jízdních střelců (bloky 25 × 10), děla (v řadu)
  const vyrU = vyrobce(jezdci, r);
  const jedenU = (role) => { vyrU.jezdec(role, null, -1, 0, 0, 0); return vyrU.jednotky[vyrU.jednotky.length - 1]; };
  const naHouf = (UHRI.jezdcu - UHRI.oddilu * UHRI.vOddile) / UHRI.houfu;
  const houfy = HOUFY.map((h, hi) => {
    const o = { ...h, hi, jezdci: [], faze: r() * 2 * Math.PI, skupina: h.napred !== undefined ? "napřed" : "domů" };
    for (let n = 0; n < naHouf; n++) {
      const j = jedenU("jezdec");
      j.skupina = o.skupina;
      o.jezdci.push({ j, rank: Math.floor(n / HOUF.sloupec), file: n % HOUF.sloupec, jit: [r() - 0.5, r() - 0.5] });
    }
    return o;
  });
  const oddily = ODDILY.map((h, oi) => {
    const o = { ...h, oi, jezdci: [], faze: r() * 2 * Math.PI, skupina: "domů" };
    for (let n = 0; n < UHRI.vOddile; n++) {
      const j = jedenU("strelec");
      j.skupina = "domů";
      const a = r() * 2 * Math.PI, m = Math.sqrt(r());
      o.jezdci.push({ j, rank: Math.floor(n / ODDIL.sirka), file: n % ODDIL.sirka, jit: [Math.cos(a) * m * 0.35, Math.sin(a) * m * 0.35] });
    }
    return o;
  });
  const delaU = [];
  {
    const body = [[-4000, -1380], [-1500, -1380], [-1480, -1380]];
    for (let a = Math.PI / 2; a >= -Math.PI / 2 - 1e-9; a -= Math.PI / 16) body.push([-1480 + 15 * Math.cos(a), -1395 + 15 * Math.sin(a)]);
    body.push([-1480, -1410], [-20000, -1410]);
    const dr = new Draha(body, 1000), s0 = dr.delkaK(-1500, -1380, 0, 3000);
    for (let i = 0; i < UHRI.del; i++) {
      const sab = vyber(SAB_DELA), faze = r();
      const houfnice = kus("houfnice", 0, 0, Math.PI), tym = kus(sab.tym, 0, 0, 0, 1, faze, srsti()), vozka = kus(sab.vozka_soubor, 0, 0, 0, 1, faze);
      houfnice.vzad = true;
      const j = { druh: "houfnice", kusy: { houfnice, tym, vozka }, oteze: [], nepritel: true };
      jednotky.push(j);
      const obsluha = [-2.3, 2.3].map((b) => ({ b, k: kus("pechota_halapartnik_M", 0, 0, 0, 0.97 + 0.06 * r(), r(), { kabat: KABAT_NEPRITELE[Math.floor(r() * 3)], nohavice: [0.22, 0.17, 0.13] }) }));
      delaU.push({ j, i, dr, s: s0 - 14 * i, obsluha });
    }
  }
  for (const j of vyrU.jednotky) {
    j.nepritel = true;
    const jz = j.kusy.jezdec;
    if (jz.barvy !== null || !/J\d|Z1|Z4|Z6|Z7/.test(jz.typ)) jz.barvy = { kabat: KABAT_NEPRITELE[Math.floor(r() * 3)], nohavice: [0.22, 0.17, 0.13] };
  }
  for (const d of delaU) for (const k of [...Object.values(d.j.kusy), ...d.obsluha.map((o) => o.k)]) k.nep = true;
  for (const j of vyrU.jednotky) for (const k of Object.values(j.kusy)) k.nep = true;
  kusy.push(...vyrU.kusy);
  jednotky.push(...vyrU.jednotky);

  const pocty = {
    vozu: vozy.length, picnich: vozy.filter((v) => v.picni).length, cechu: lide.length, jezdcu: lide.filter((l) => l.role === "jezdec").length,
    del: dela.length, uhru: vyrU.jednotky.length, delUhru: delaU.length, delniku: delnici.length,
  };
  return {
    kusy, jednotky, vozy, lide, dela, delnici, obranci, zadniPesi, bloky: [...bloky.values()],
    rady: RADY.map(({ jm, vozu, druh }) => ({ jm, vozu, druh })),
    uhri: { houfy, oddily, dela: delaU }, pocty, vyska: vyskaLesa, T: CASY,
    les: { stromy: STROMY, zaseky: ZASEKY, bocni: BOCNI, opravy: OPRAVY, cesty: LES6.cesty },
    G: { F, XJ, VRSEK, CESTA, W_LESA, POLE, Z_RAD, AX },
    obrys: { x0: 260, x1: -760, z0: -430, z1: 330 },
  };
}

// ===== 15. scénář ============================================================================================================
const T_VZEP = 0.45, T_PAD = 0.8, VZEP = 0.4, PATA = -0.65, BOK_KONE = 0.32, ZADA = 0.17;   // pád koně a jezdce (utok.js)
const LET = 0.7, DOSTREL = 280;
const KROKY = [
  [0, "Položil se těsně před lesem pod vrškem, s děly na vršku"],
  [T.P2, "Lidé se sekyrami na vypřažených koních: záseky na bočních cestách, oprava cesty, dvě nové cesty"],
  [T.P3, "Ze čtyř řad dva, pícní vozy do zdi po čtyřech"],
  [T.P4, "Do lesa: děla, pěší, 50 vozů zprava, pěší, 50 zleva …"],
  [T.UTOK, "Uhři udeří na děla – pícní vozy zavřou vstup do lesa"],
  [T_ODCHOD, "Děla a pěší odešli do lesa a zasekali cestu"],
  [T.P6, "Část Uhrů táhne napřed k výjezdu z lesa, část domů"],
  [T.VYJEZD, "První padesátka novou cestou vpravo, druhá vlevo"],
  [T.DELA_VEN, "Děla starou cestou na pole – vystřílí Uhry"],
  [T.X2, "Vozy vyjíždějí po padesáti do dvou řadů"],
];

class Den6 {
  constructor(st) {
    this.st = st;
    this.vlastni = true;
    this.zpet = true;
    this.vystrely = [];
    this.T = { ...CASY };
    this.tempo = TEMPO.filter(([t]) => t < T.KONEC);
    this.kroky = KROKY.map(([t, popis]) => ({ t, popis }));
    this.delka = T.KONEC;
    this.vy = vyskaLesa;
    this.rozvrhni();
    this.restart();
  }
  get den() { return 1; }
  get ujeto() { return ujetoV(this.t); }
  get popis() { let p = this.kroky[0].popis; for (const k of this.kroky) if (k.t <= this.t) p = k.popis; return p; }
  restart() {
    this.t = 0;
    for (const k of this.st.kusy) { k.ujeto = 0; k.stoji = false; }
    this.vystrely.length = 0;
    this.nastav(0, false);
  }
  update(dt) {
    const t0 = this.t, t1 = Math.max(0, Math.min(this.delka, t0 + dt));
    this.t = t1;
    this.nastav(t1, t1 > t0);
    if (t1 > t0) this.vypust(t0, t1);
  }

  // --- poloha člena kolony (vozu, děla, bloku) v čase t: [dráha, s] ------------------------------------------------
  // před ústím: d = min(D, q − Σ) před ústím po dráze fronty; za ústím u = Σ − q po lesní cestě, za odbočkou po větvi
  polohaClena(m, dr, sAm, D, t) {
    const sig = SIG(t);
    if (sig < m.q) return [dr, sAm - Math.min(D, m.q - sig)];
    const c = sig - U_J;
    if (c <= m.q) return [dr, sAm + sig - m.q];
    const za = RHO[m.vetev](c) - RHO[m.vetev](m.q);
    return [dr, sAm + U_J + za];
  }

  rozvrhni() {
    const st = this.st, r = rng(91), U = (a, b) => a + (b - a) * r();
    const ud = [], ztraty = [];
    // dráhy členů kolony (spočítané v modulu)
    for (const v of st.vozy) if (!v.picni) { v.dr = v.clen.dr; v.sA = v.clen.sA; v.D = v.clen.D; }
    for (const l of st.delnici) { const d = l.d; l.sStart = d.start[0] + 4000; l.zadni = ZADNI.find((m) => m.druh === "dělník" && m.strana === d.strana && Math.abs(m.sPark - (d.konec[0] + 4000)) < 0.01); }
    st.dela.forEach((d) => {
      if (d.skupina === "G1") { d.clen = KOLONA[d.k]; d.dr = drG1; d.sA = sA_G1; d.D = d.clen.D; }
      else d.zadni = ZADNI.find((m) => m.druh === "dělo" && m.k === d.k);
    });
    // a) děla G2 na vršku střílí na oddíly, které dotírají (zásah jen ve vrcholu nájezdu – přední řada)
    this.najezdy = NAJEZDY;
    const odd = Object.fromEntries(st.uhri.oddily.map((o) => [o.jm, o]));
    const g2 = st.dela.filter((d) => d.skupina === "G2");
    const odchodG2 = (d) => SZ.inv(d.zadni.q - d.zadni.D) - 2;
    for (const jm of ["o0", "o1"]) {
      const n = NAJEZDY[jm][0], o = odd[jm], tA = n.t0 + n.N.apex;
      // kuše z prvních řad ve vrcholu
      for (const q of o.jezdci) if (q.rank < 3) ud.push({ t: tA + U(-0.8, 0.8) + q.rank * 0.2, druh: "kuše", oddil: o, q, dolet: BLIZKO + q.rank * ODDIL.ROZ_A });
      // rány z děl: každé dělo jednou při příjezdu (vedle) a jednou ve vrcholu
      g2.forEach((d, i) => {
        const [sx, sz] = d.zadni.spot, ven = Math.atan2(-(sz - C[1]), sx - C[0]);
        const bod = [sx + 2.4 * Math.cos(ven), vyskaLesa(sx, sz) + 1.1, sz - 2.4 * Math.sin(ven)];
        const tR = tA - LET + U(-0.25, 0.25);
        if (tR >= odchodG2(d)) return;
        ud.push({ t: tR, druh: "houfnice", bod, smer: ven });
        const zasah = (i + (jm === "o0" ? 0 : 1)) % 2 === 0;
        // cíl: soubor oddílu nejblíž k dělu
        const pz = this.polohaOddilu(o, tR + LET);
        const kand = o.jezdci.filter((q) => !q.padl && q.rank === 0);
        let cil = kand[0], best = Infinity;
        for (const q of kand) { const [x, z] = this.poziceVOddilu(o, q, tR + LET, pz); const dd = Math.hypot(x - sx, z - sz) + r() * 6; if (dd < best) { best = dd; cil = q; } }
        const [cx, cz] = this.poziceVOddilu(o, cil, tR + LET, pz);
        const ux = (cx - sx) / Math.hypot(cx - sx, cz - sz), uz = (cz - sz) / Math.hypot(cx - sx, cz - sz);
        const dop = zasah ? [cx, cz] : [cx - ux * U(12, 40), cz - uz * U(12, 40)];
        ud.push({ t: tR + LET, druh: "dopad", bod: [dop[0], vyskaLesa(dop[0], dop[1]), dop[1]] });
        if (!zasah) return;
        // koule srazí jezdce přední řady (a souseda) – za nimi nikdo, kudy by se pak jezdilo přes padlé
        const zas = o.jezdci.filter((q) => q.rank === 0 && !q.padl && Math.abs(q.file - cil.file) <= (r() < 0.5 ? 0 : 1));
        for (const q of zas) this.padniUhr(o, q, tR + LET, n.smer, ztraty);
      });
    }
    // b) obránci ze zdi střílí na o1 ve vrcholu nájezdů u ústí (rány z mezer zadních řad)
    const strelci = st.obranci.filter((l) => l.o.m < 2 && l.o.p.rada >= 7);
    for (const n of NAJEZDY.o1.slice(1)) {
      const o = odd.o1, tA = n.t0 + n.N.apex;
      for (const q of o.jezdci) if (q.rank < 3 && !q.padl) ud.push({ t: tA + U(-0.8, 0.8) + q.rank * 0.2, druh: "kuše", oddil: o, q, dolet: 40 + q.rank * ODDIL.ROZ_A });
      for (const l of strelci) {
        if (tA + 1 > l.o.t0) continue;
        const t = tA - U(0.3, 2.5);
        (l.rany ??= []).push(t);
        ud.push({ t, druh: "ručnice", l });
      }
      const predni = o.jezdci.filter((q) => q.rank === 0 && !q.padl);
      const nPad = Math.round(predni.length * U(0.12, 0.2));
      for (let i = 0; i < nPad && predni.length; i++) this.padniUhr(o, predni.splice(Math.floor(r() * predni.length), 1)[0], tA + U(-0.2, 0.3), n.smer, ztraty);
    }
    // c) děla na poli střílí do čel houfů (průsek souborem od čela), dvakrát každé
    const napred = st.uhri.houfy.filter((h) => h.napred !== undefined);
    VYJEZD_DEL.forEach((vd, k) => {
      const zf = Z_DELA[k], bx = X_DELA + 2.4, bod = [bx, vyskaLesa(bx, zf) + 1.1, zf];
      for (const tR of [T_PRIPRAVENA + k * 1.3 + U(0, 2), T_PRIPRAVENA + 42 + k * 1.1 + U(0, 3)]) {
        ud.push({ t: tR, druh: "houfnice", bod, smer: 0 });
        const h = napred.reduce((a, b) => (Math.abs(b.napred - zf) < Math.abs(a.napred - zf) ? b : a));
        const zasah = r() < 0.72;
        const file = Math.max(0, Math.min(HOUF.sloupec - 1, Math.round((zf - h.napred) / h.roz + (HOUF.sloupec - 1) / 2 + U(-3, 3))));
        const zz = h.napred + (file - (HOUF.sloupec - 1) / 2) * h.roz;
        if (!zasah) { const dx = U(20, 60) * (r() < 0.5 ? -1 : 1); ud.push({ t: tR + LET, druh: "dopad", bod: [X_CELO_POLE + dx, vyskaLesa(X_CELO_POLE + dx, zz), zz] }); continue; }
        ud.push({ t: tR + LET, druh: "dopad", bod: [X_CELO_POLE + 1, vyskaLesa(X_CELO_POLE, zz), zz] });
        const zivi = h.jezdci.filter((q) => q.file === file && !q.padl).sort((a, b) => a.rank - b.rank);
        const n = 4 + Math.floor(r() * 5);
        for (const q of zivi.slice(0, n)) {
          if (q.rank > 16) break;
          this.padniHouf(h, q, tR + LET + q.rank * 0.02, ztraty);
        }
      }
    });
    ud.sort((a, b) => a.t - b.t);
    this.udalosti = ud;
    this.ztraty = ztraty.sort((a, b) => a.t - b.t);
  }
  // zasažený jezdec oddílu: kůň se vzepne a padne o 1,6 m blíž k cíli (sem už nikdo z nájezdu nedojede)
  padniUhr(o, q, t, smer, ztraty) {
    const [x, z, rot] = this.poziceVOddilu(o, q, t);
    q.padl = { t, x0: x, z0: z, x: x + smer[0] * 2.5, z: z + smer[1] * 2.5, rot, strana: r2(q) };
    ztraty.push({ t, kdo: "uhri", kusy: [q.j.kusy.jezdec, q.j.kusy.kun] });
  }
  padniHouf(h, q, t, ztraty) {
    const [x, z, rot] = this.poziceVHoufu(h, q, t);
    q.padl = { t, x0: x, z0: z, x: x - 1.6, z, rot, strana: q.file % 2 ? 1 : -1 };
    ztraty.push({ t, kdo: "uhri", kusy: [q.j.kusy.jezdec, q.j.kusy.kun] });
  }

  // --- Uhři: houf (kolona po dráze) ----------------------------------------------------------------------------------
  sHoufu(h, t) {
    if (h.napred !== undefined) {
      if (t < T.POLE) return h.s0 + pohyb(t, T_ODJEZD, h.sCil - h.s0, V_CVAL, 12);
      return h.sCil - pohyb(t, T.POLE + 3, 4000, V_CVAL + 0.8, 6);
    }
    return h.s0 + pohyb(t, T_ODJEZD, 30000, V_CVAL, 12);
  }
  poziceVHoufu(h, q, t) {
    const s = this.sHoufu(h, t), sq = s - q.rank * HOUF.ROZ_R, b = (q.file - (HOUF.sloupec - 1) / 2) * h.roz;
    let [x, z, rot] = h.dr.bod(sq, b);
    // koně nestojí: kolona krokem po malém kruhu, dokud nevyrazí
    const stoji = 1 - plynule((t - T_ODJEZD) / 12);
    if (stoji > 0) { const w = (2 * Math.PI) / 90, a = h.faze + w * t; x += stoji * 2 * Math.cos(a); z += stoji * 2 * Math.sin(a); rot += stoji * 0.25 * Math.sin(a + q.file); }
    // pod palbou na poli se kolona rozvlní; na útěku se jezdci otočí na místě
    if (h.napred !== undefined) {
      const e = plynule((t - T_PRIPRAVENA) / 6) * (1 - plynule((t - T.POLE - 40) / 20));
      x += e * q.jit[0] * 0.7; z += e * q.jit[1] * 0.7;
      rot += Math.PI * plynule((t - T.POLE) / 3);
    }
    return [x, z, rot];
  }
  // --- Uhři: oddíl (blok, posunuje se celý) --------------------------------------------------------------------------
  polohaOddilu(o, t) {                                    // → { x, z, vx, vz, smer, K }
    const jm = o.jm, utok = jm === "o0" || jm === "o1";
    const zakl = (tt) => {
      let base;
      if (utok) {
        for (const n of NAJEZDY[jm]) if (tt >= n.t0 && tt <= n.t0 + n.N.T) {
          const [p, k] = n.N.poz(n.N.sZ(tt - n.t0)), sm = n.smer;
          return [n.stan[0] + k * sm[0] - p * sm[1], n.stan[1] + k * sm[1] + p * sm[0]];
        }
        const p = PRESUN[jm];
        if (tt < p.t0) base = STAN[jm];
        else { const u = pohyb(tt, p.t0, p.d, V_KLUS, 6) / p.d; base = [p.a[0] + (p.b[0] - p.a[0]) * u, p.a[1] + (p.b[1] - p.a[1]) * u]; }
      } else base = [o.x, o.z];
      return [base[0] - pohyb(tt, T_ODJEZD, 30000, V_CVAL, 12), base[1]];
    };
    const [x, z] = zakl(t), [x1, z1] = zakl(t - 0.1);
    // natočení bloku: oddíly u Čechů čelem k nim; útočící k vršku, při přesunu k ústí se otočí k lesu
    let smer;
    if (utok) {
      const p = PRESUN[jm], u = plynule((t - p.t0) / (p.d / V_KLUS + 6)), a0 = NAJEZDY[jm][0].smer;
      const sx = a0[0] + (1 - a0[0]) * u, sz = a0[1] * (1 - u), l = Math.hypot(sx, sz);
      smer = [sx / l, sz / l];
    } else smer = [0, -Math.sign(o.z)];
    // koně nestojí: kde blok nejede, krokem po malém kruhu (K – plynule mizí 8 s před jízdou a vrací se po ní)
    let K = 1 - plynule((t - T_ODJEZD + 8) / 8);
    if (utok) {
      for (const n of NAJEZDY[jm]) K *= 1 - plynule((t - n.t0 + 8) / 8) * (1 - plynule((t - n.t0 - n.N.T) / 8));
      const p = PRESUN[jm]; K *= 1 - plynule((t - p.t0 + 8) / 8) * (1 - plynule((t - p.t0 - p.d / V_KLUS - 6) / 8));
    }
    return { x, z, vx: (x - x1) / 0.1, vz: (z - z1) / 0.1, smer, K };
  }
  poziceVOddilu(o, q, t, poz = null) {
    const p = poz || this.polohaOddilu(o, t), [sx, sz] = p.smer;
    const a = -q.rank * ODDIL.ROZ_A, b = (q.file - (ODDIL.sirka - 1) / 2) * ODDIL.ROZ_B;
    const w = (2 * Math.PI) / 70, aa = o.faze + w * t;
    const x = p.x + a * sx - b * sz + q.jit[0] + p.K * 3 * Math.cos(aa), z = p.z + a * sz + b * sx + q.jit[1] + p.K * 3 * Math.sin(aa);
    const vx = p.vx - p.K * 3 * w * Math.sin(aa), vz = p.vz + p.K * 3 * w * Math.cos(aa);
    const rot = Math.hypot(vx, vz) < 0.03 ? Math.atan2(-sz, sx) : Math.atan2(-vz, vx);
    return [x, z, rot];
  }

  // --- výstřely (t0, t1] pro přehrávač ----------------------------------------------------------------------------------
  vypust(t0, t1) {
    const ud = this.udalosti;
    let a = 0, b = ud.length;
    while (a < b) { const m = (a + b) >> 1; if (ud[m].t <= t0) a = m + 1; else b = m; }
    for (let i = a; i < ud.length && ud[i].t <= t1; i++) {
      const e = ud[i];
      if (e.druh === "dopad") this.vystrely.push({ t: e.t, dopad: true, bod: [...e.bod] });
      else if (e.druh === "houfnice") this.vystrely.push({ t: e.t, bod: [...e.bod], smer: e.smer, zdroj: "houfnice" });
      else if (e.druh === "ručnice") {
        const k = e.l.k;
        this.vystrely.push({ t: e.t, bod: [k.px + 0.8 * Math.cos(k.prot), k.py + 1.45, k.pz - 0.8 * Math.sin(k.prot)], smer: k.prot, zdroj: "ručnice" });
      } else if (e.druh === "kuše") {
        const [x, z, rot] = this.poziceVOddilu(e.oddil, e.q, e.t), k = e.q.j.kusy.jezdec;
        this.vystrely.push({ t: e.t, typ: k.typ, s: k.s, px: x, py: this.vy(x, z), pz: z, prot: rot, dolet: e.dolet });
      }
    }
  }

  // --- stav v čase t -----------------------------------------------------------------------------------------------------
  nastav(t, dopredu) {
    const st = this.st, vy = this.vy;
    const posun = (k, px, pz, rot, py = vy(px, pz)) => {
      if (dopredu) { const d = Math.hypot(px - k.px, pz - k.pz); k.ujeto += k.vzad ? -d : d; k.stoji = d < 1e-5; }
      k.px = px; k.py = py; k.pz = pz; k.prot = rot;
    };
    const skryj = (k, s) => { k.skryt = s; };
    // 1. vozy a lidé u nich
    for (const v of st.vozy) {
      let dr, s, b0 = 0;
      if (v.picni) {
        const p = v.picniInfo;
        const zc = (p.lane - 1.5) * P;
        if (t >= p.t0 + 0 && t < T_ZED0) { dr = p.dr; s = p.s0 + pohyb(t, p.t0, p.L, V); }
        else if (t >= T_ZED0) { dr = DR_ZED; s = S_ZED_KLID + pohyb(t, T_ZED0, S_ZED_CIL - S_ZED_KLID, V) - ROZ * p.rada; b0 = zc; }
        if (!dr) {
          // v řadě: před výměnou na z = ±15, při výměně po oblouku k krajní řadě
          const sg = v.strana === "R" ? 1 : -1, x0 = X_HLAVA - ROZ * v.i;
          const sp = pohyb(t, T_POSUN, DR_POSUN.L, V);
          this.vuzNaDraze(v, { bod: (ss, bb) => { const [x, z, rot] = DR_POSUN.bod(ss, bb * sg); return [x0 + x, sg * (15 + z), sg > 0 ? rot : -rot]; } }, sp, 0, posun, t);
          v.j.kusy.tym.skryt = t >= T.P2 && t < this.zapriahnuto(v);
          continue;
        }
        this.vuzNaDraze(v, dr, s, b0, posun, t);
        v.j.kusy.tym.skryt = false;
        continue;
      }
      if (v.fronta === "M" && t < T_POSUN_KONEC + 0.5) {
        const sg = v.strana === "R" ? 1 : -1, x0 = X_HLAVA - ROZ * v.i;
        const sp = pohyb(t, T_POSUN, DR_POSUN.L, V);
        this.vuzNaDraze(v, { bod: (ss, bb) => { const [x, z, rot] = DR_POSUN.bod(ss, bb * sg); return [x0 + x, sg * (15 + z), sg > 0 ? rot : -rot]; } }, sp, 0, posun, t);
        continue;
      }
      const [dr2, s2] = this.polohaClena(v.clen, v.dr, v.sA, v.D, t);
      this.vuzNaDraze(v, dr2, s2, 0, posun, t);
    }
    // 2. bloky pěších kolony
    for (const B of st.bloky) {
      const m = B.clen;
      let [dr, s] = this.polohaClena(m, m.dr, m.sA, m.D, t);
      if (m === BLOK_R1) s += pohyb(t, VYJEZD_R1.t0, VYJEZD_R1.L, V);
      for (const l of B.lide) { const [x, z, rot] = dr.bod(s - l.rad * RAD, l.b); posun(l.k, x, z, rot); }
    }
    // 3. děla
    for (const d of st.dela) {
      let x, z, rot, nasaz = 0;
      if (d.skupina === "G1") {
        const vd = VYJEZD_DEL[d.k];
        if (t >= vd.t0) { [x, z, rot] = vd.dr.bod(vd.s0 + pohyb(t, vd.t0, vd.L, V_DELO)); nasaz = plynule((t - vd.t1) / 3); }
        else { const [dr, s] = this.polohaClena(d.clen, d.dr, d.sA, d.D, t); [x, z, rot] = dr.bod(s); }
      } else {
        const m = d.zadni, u = SZ(t) - m.q, sp = m.sA + Math.max(-m.D, u);
        [x, z, rot] = m.dr.bod(sp);
        nasaz = 1 - plynule((t - SZ.inv(m.q - m.D) + 8) / 6);
      }
      const { houfnice, tym, vozka } = d.j.kusy;
      posun(houfnice, x, z, rot + Math.PI); posun(tym, x, z, rot); posun(vozka, x, z, rot);
      d.obsluha.forEach((l, i) => {
        const b = l.b, ox = x - b * Math.sin(-rot) * 0 + b * Math.sin(rot), oz = z + b * Math.cos(rot);
        posun(l.k, ox, oz, rot + Math.PI * nasaz);
      });
    }
    // 4. zadní voj: dělníci (pěšky / na koních), pěší u zdi
    for (const l of st.delnici) {
      const d = l.d;
      const jede = t >= T.P2 && t < d.tDoma;
      skryj(l.k, jede); skryj(l.jezdec, !jede); skryj(l.kun, !jede);
      if (jede) {
        let x, z, rot;
        if (t < d.tZpet) [x, z, rot] = d.tam.bod(d.s0 + pohyb(t, d.t0, d.L, V_KLUS, 4));
        else [x, z, rot] = d.zpet.bod(pohyb(t, d.tZpet, d.Lzpet, V_KLUS, 4));
        posun(l.kun, x, z, rot); posun(l.jezdec, x, z, rot);
        // pěšák zůstane tam, kde nasedl (neviditelný)
      } else {
        const m = l.zadni;
        const u = SZ(t) - m.q, sp = t < T_Z0 ? m.sA - m.D : m.sA + Math.max(-m.D, u);
        const [x, z, rot] = m.dr.bod(t < T.P2 ? l.sStart : sp);
        posun(l.k, x, z, rot);
        posun(l.kun, x, z, rot); posun(l.jezdec, x, z, rot);
      }
    }
    {
      const m = ZADNI.find((q) => q.druh === "pěší"), u = SZ(t) - m.q, sp = m.sA + Math.max(-m.D, u);
      for (const l of st.zadniPesi) { const [x, z, rot] = m.dr.bod(sp - l.rad * RAD, l.b); posun(l.k, x, z, rot); }
    }
    // 5. Uhři: houfy, oddíly, děla
    for (const h of st.uhri.houfy) {
      for (const q of h.jezdci) {
        const kun = q.j.kusy.kun, jz = q.j.kusy.jezdec;
        if (q.padl && t >= q.padl.t) { this.pad(q, t); continue; }
        if (q.padl) for (const k of [kun, jz]) { k.sklon = 0; k.naklon = 0; }
        const [x, z, rot] = this.poziceVHoufu(h, q, t);
        posun(kun, x, z, rot); posun(jz, x, z, rot);
        kun.skryt = jz.skryt = x < X_SKRYT || (h.napred !== undefined && t > T.POLE && x < F - 1500);
      }
    }
    for (const o of st.uhri.oddily) {
      const p = this.polohaOddilu(o, t);
      for (const q of o.jezdci) {
        const kun = q.j.kusy.kun, jz = q.j.kusy.jezdec;
        if (q.padl && t >= q.padl.t) { this.pad(q, t); continue; }
        if (q.padl) for (const k of [kun, jz]) { k.sklon = 0; k.naklon = 0; }
        const [x, z, rot] = this.poziceVOddilu(o, q, t, p);
        posun(kun, x, z, rot); posun(jz, x, z, rot);
        kun.skryt = jz.skryt = x < X_SKRYT;
      }
    }
    for (const d of st.uhri.dela) {
      const s = d.s + pohyb(t, T_ODJEZD + 20, 30000, 2.6, 8), [x, z, rot] = d.dr.bod(s);
      const { houfnice, tym, vozka } = d.j.kusy;
      posun(houfnice, x, z, rot + Math.PI); posun(tym, x, z, rot); posun(vozka, x, z, rot);
      d.obsluha.forEach((o) => posun(o.k, x + o.b * Math.sin(rot), z + o.b * Math.cos(rot), rot));
      for (const k of [houfnice, tym, vozka, ...d.obsluha.map((o) => o.k)]) k.skryt = x < X_SKRYT;
    }
  }
  // kdy je pícní vůz znovu zapřažený: až jsou na jeho čtyřech místech dělníci zpátky
  zapriahnuto(v) {
    if (v._zapr !== undefined) return v._zapr;
    const sg = v.strana === "R" ? 1 : -1, x0 = xPicniho(v.i);
    const ts = this.st.delnici.filter((l) => l.d.sg === sg && Math.abs(l.d.konec[0] - x0) < 6).map((l) => l.d.tDoma);
    v._zapr = ts.length ? Math.max(...ts) : T.P2;
    return v._zapr;
  }

  // vůz (spřežení, vozka) a jeho lidé na dráze (dráha.bod(s, b)), b0 – posun dráhy do strany (řady zdi)
  vuzNaDraze(v, dr, s, b0, posun, t) {
    const [x, z, rot] = dr.bod(s, b0);
    const { vuz, tym, vozka } = v.j.kusy;
    posun(vuz, x, z, rot); posun(tym, x, z, rot); posun(vozka, x, z, rot);
    for (const l of v.lide) {
      if (l.role === "obránce" && t >= l.o.t0) {
        const o = l.o, so = Math.max(0, Math.min(o.dr.L + 5000, (t - o.t0) * V));
        let sx;
        if (t < o.tPripoj) sx = so;
        else sx = o.sPripoj + SO(t) - U_PRIPOJ - o.q;
        const [ox, oz, orot] = o.dr.bod(sx);
        posun(l.k, ox, oz, orot);
        continue;
      }
      const c = Math.cos(rot), sn = Math.sin(rot), lx = x + l.a * c + l.b * sn, lz = z - l.a * sn + l.b * c, lrot = rot;
      let rr = lrot;
      if (l.rany) for (const tr of l.rany) rr = rr + (Math.PI) * plynule((t - tr + 2.2) / 1.2) * (1 - plynule((t - tr - 1) / 1.2));
      posun(l.k, lx, lz, rr);
      if (l.kun) posun(l.kun, lx, lz, lrot);
    }
  }
  // padlý jezdec: kůň se vzepne a padne na bok, jezdec spadne vedle na záda (jako 1. den)
  pad(q, t) {
    const p = q.padl, u = t - p.t, kun = q.j.kusy.kun, jz = q.j.kusy.jezdec, c = Math.cos(p.rot), s = Math.sin(p.rot);
    const e0 = plynule(u / (T_VZEP + T_PAD)), x = p.x0 + (p.x - p.x0) * e0, z = p.z0 + (p.z - p.z0) * e0;
    const svet = (lx, lz) => [x + lx * c + lz * s, z - lx * s + lz * c], zem = this.vy(x, z);
    const b = u < T_VZEP ? VZEP * plynule(u / T_VZEP) : VZEP * (1 - plynule((u - T_VZEP) / T_PAD)), e = plynule((u - T_VZEP) / T_PAD);
    const [kx, kz] = svet(PATA * (1 - Math.cos(b)), 0);
    Object.assign(kun, { px: kx, pz: kz, prot: p.rot, py: zem - PATA * Math.sin(b) + BOK_KONE * e, sklon: b, naklon: p.strana * (Math.PI / 2) * e, stoji: true, skryt: false });
    const [lx, lz] = svet(-0.3, p.strana * 1.1);
    Object.assign(jz, { px: kx + (lx - kx) * e, pz: kz + (lz - kz) * e, prot: p.rot + 0.4 * p.strana * e,
      py: kun.py * (1 - e) + (zem + ZADA) * e - (u < T_VZEP ? 0 : BOK_KONE * e * (1 - e)), sklon: b + (Math.PI / 2 - b) * e, naklon: 0, stoji: true, skryt: false });
  }
}
const r2 = (q) => (q.file % 2 ? 1 : -1);

// ===== 16. položka registru ==================================================================================================
export const DEN6 = {
  pocet: "uhry6",
  nazev: "6. den",
  titulek: "6. den – lesem v jednom řadu, zeď z pícních vozů a výjezd na pole",
  citat: "Šesté taženie Žižkovo, když se hnul od té stráně, kdež se jemu dostalo táhnúti k horám, i kdež mu ten den na jeden řad vozuov přišlo k tažení, že jináč táhnúti nemohl. Tehdá Uhři vidúce to, táhli naň velmi silně, nadějíce se, že již jeho zpráva ani jeho šikové nic jemu neprospějí, že ven z vozuov musejí. A on takto proti tomu strojil, bráně se toho: položil se u samých lesov pod jedním vrškem, a to pro tu příčinu, budú-li k němu z děl bíti, aby jej přestřelovali; a sám s svými děly utekl se k tomu vršku. A potom kázal koně z vozuov vypřahati, a na ně s sekyrami, s lopatami a s rejči vsedati, aby cesty zohledovali, jest-li žeby jemu kde zarubali; a to z té příčiny, aby po stranách na ně na vozy jiní udeřiti nemohli, cesty velmi dobře kázal opraviti. A když měl z lesuov ven vytáhnúti, as za puoldruhých honuov, kázal s jedné strany cesty staré novú cestu dělati, a s druhé strany druhú; a to z té příčiny, aby předtáhnú-li jej nepřátelé, aby tú starú cestú děla a pěší sobě obrátil; a to proto, jest-li žeby mu chtěli toho pole brániti, kudyž jest z lesu měl vyjeti, aby je tudy vystřílel a vybil; jakož se jest pak stalo tak. I takto s oné strany lesuov vozy sobě zpravili: udělal sobě z těch čtyř řaduov, v kterýchž táhl, dva; a pojav sobě pícovní vozy, i protrhl sobě vozy, i udělal sobě z nich řady čtyřmi jakožto zeď, aneb jakožto baštu od jednoho konce lesu až k druhému. A kázal je húžvemi svírati v hromadu, aby mu jich roztrhnúti aneb převraceli tak snadně nemohli. A to udělal proto, jest-li žeby chtěli jemu do vozuov skočiti, aneb děla z zadu pobrati, aby oni tu se bránili za těmi vozy jako za zdí; jakož se pak tak stalo. I takto jest púštěl do lesu, najprvé děla, což mu se zdálo, i pustil něco pěších, a potom padesát vozuov po pravé ruce. A když těch padesát vozuov vyšlo jest, opět dal mezi ně něco pěších, což mu se zdálo; i pustil opět druhých padesát vozuov z levé strany, a opět mezi ně dal něco pěších. A tak vždycky dával, pokudž mu těch vozuov stačilo, po padesáti; a mezi ně pěší dával, pokudž ta potřeba kázala. A to z té příčiny, jest-li žeby mu chtěli na lesích vozataje zbíti, aneb vozy také vybrati, aby ti pěší, kteří jdú mezi vozy, toho bránili. Tehdy kdy poslední vozy púštěl na zad, tehdy obořili se Uhři, chtiec mu děla pobrati. Tehdy oni s toho vršku utáhli za ty pícovní vozy, kdež jest sobě z nich řady zdělal; tu se v těch vozích zavřeli, a pěší se z nich bránili, tak až oni s děly do lesa ujeli, i pěší potom za nimi táhli. A tak se Uhruov nic nebáli; než sú se oni do těch vozuov dobyli, až oni něco i cesty zarubali, aby za nimi jezdecky táhnúti nemohli. To vidúce Uhři, že jemu žádné škody udělati nemohli, i někteří táhli předeň, chtiec mu z lesuov brániti; a někteří táhli domuov, praviec tak, že nenie člověk, než že je čert, že mu ty rozumy dává, neb že se nám ničímž užiti nedá. I takto se jest z lesa vypravoval ven, kdež sú byla nějaká pole mezi nějakými stráněmi: když přitáhl k těm cestám, kdež sobě nové zdělal, najprvé těm padesáti vozuom kázal hnúti tú novú cestu, kterú sobě novú udělal po pravé ruce; i když sú na pole vytáhli, podlé samé stráně, a to z té příčiny, že od pole měli pěší vozy, a za sebú stráně, a tak tudy se jiezdných nebáli. A z druhého řadu po levé straně též kázal hnúti podlé druhé stráně; a tú starú cestú vypustil děla ven z lesa, i byl opanoval sobě to pole. A tak pomalu vždy vozy těmi ven vytahoval; neb sobě byl též také vozy zpravil všecky v jeden řad, že je zprovíjel jako věnec. A to proto udělal, aby oba řady sobě pojednú dělal, aby je sobě z toho pole vytiskl mocnú rukú. Neb tak jemu těch vozuov vždy přibývalo ven, až jimi všemi vytáhl ven.",
  // vnitřní dokumentace odhadů (na stránce se nezobrazuje)
  poznamky: [
    "Pícních vozů je 40 (20 z čela každé prostřední řady) – zeď 10 řad po 4; počet pramen neuvádí.",
    "Děl je 16: 8 jede do lesa napřed, 8 zůstane na vršku do útoku – počet pramen neuvádí.",
    "Dělníků je 160 na koních ze spřežení pícních vozů; boční cesty, místa oprav a délka lesa jsou odhad.",
    "Napřed táhnou 3 houfy (8 550 jezdců), ostatní Uhři i s děly domů.",
  ],
  kopec: KOPEC6,
  // Celek: ze strany diváka (−z) šikmo shora na ústí lesa, vršek a čelo ležení (u výjezdu totéž na pole za lesem –
  // přehrávač přičte ujetou dráhu kamery)
  kameraCelku: () => { const cil = [-300, 0, -20]; return { cil, kde: [cil[0] + 80, 560, cil[2] - 940] }; },
  postav: (data) => postavDen6(data),
  pohyb: (st) => new Den6(st),
  vypis: (st, fmt, tr = CESKY) => [
    tr("<b>Vozy:</b> {0} ve čtyřech řadách ({1}), z toho {2} pícních", fmt(st.pocty.vozu), st.rady.map((q) => q.vozu).join(" · "), fmt(st.pocty.picnich)),
    tr("<b>Češi:</b> {0}, z toho {1} jezdců; {2} děl na vršku", fmt(st.pocty.cechu), fmt(st.pocty.jezdcu), fmt(st.pocty.del)),
    tr("<b>Uhři:</b> {0} jezdců a {1} děl", fmt(st.pocty.uhru), fmt(st.pocty.delUhru)),
  ],
  popisky: (st, fmt, tr = CESKY) => [
    { html: tr("<b>Žižka</b> · {0} vozů", fmt(st.pocty.vozu)), x: 0, z: 0, kus: st.dela[0].j.kusy.houfnice },
    { html: tr("<b>Uhři</b> · {0} jezdců", fmt(st.pocty.uhru)), x: 0, z: 0, kus: st.uhri.houfy[0].jezdci[0].j.kusy.kun },
  ],
};
