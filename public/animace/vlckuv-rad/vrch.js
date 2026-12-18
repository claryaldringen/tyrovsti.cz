// „Jest-li že kde budete proti sobě lidí míti a vojska proti sobě lehnú“: krajní vozy nahoře na vrchu, vojsko při stráni
// dolů; nepřítel táhne zespodu – „vy budete moci k nim bíti, ale oni k vám nic“.
// Martin 2026-12-16 (schválený návrh „ve všem podle doporučení“): dvě celé vozové hradby jako ve Vozech k boji (hradba.js –
// stejné zavírání, jen z menších počtů a se širším placem). Naši 2 × 60 krajních a 2 × 40 placních vozů, nepřítel
// 2 × 75 a 2 × 50; houfnice v poměru k Vozům k boji (naši 4, nepřítel 6), u vozu 16–22 lidí, na krajním voze dva
// střelci; bez korouhví, desátníků, haufců a haufů – ta pasáž je nemá, lidé placních vozů zůstanou u svých vozů.
// Martin 2026-12-18: „Uprav položení na vrchu: Použij reliéf z bitvy u Mýta/Rokycan (1450)“ a „Udělej to první
// položení obou vojsk, pak to budeme ladit dál. Do scény umísti cestu i potok.“ – místo umělého kopce skutečný hřbet
// Vydřiduch (513 m) u Svojkovic (relief.js, DMR 5G), cesta II/605 a potok Chejlava (i Holoubkovský potok) z OpenStreetMap.
// Naši přitáhnou od Mýta (od SV) po cestě podél jihovýchodní paty, sjedou z ní, vystoupají šikmo po stráni, velkým
// obloukem se obrátí nahoru na jihozápadní rameno hřbetu a táhnou po něm k vrcholu; hradba se zavře podél hřbetu na
// jeho jihozápadní polovině, čelem u vrcholu: severozápadní krajní řada stojí po hřebeni („aby na vrchu byl jeden řad
// vozuov“), plac s koňmi a jihovýchodní řada za hřebenem na stráni ke cestě („a jiní za vrchem“). Nepřítel přitáhne od
// Rokycan (od JZ), přebrodí Chejlavu u jihozápadního konce hřbetu, táhne jejím údolím podél severozápadní paty a zavře
// se pod naší hřebenovou řadou (DD m od ní, asi 45 m níž), mimo potok. Na pochodu jsou řady stažené k ose cesty
// a lidé, koně a vozka jdou s vozem jako celek (MapaCesty – tuhe). Dostřel houfnic podle převýšení
// D = 100·√(1 + 2Δh/100): naše koule z hřebene nepřítele dostřelí, jejich dopadnou do stráně pod námi (obláček
// prachu). Padají jen lidé, koně v zápřahu ne. Scéna končí po palbě – otevírání, odtah kolem vrchu a druhé položení
// (otevirani.js, DRUHE_POLOZENI) zatím vypnuté, cesty kolem vrchu jsou ještě pro dřívější umělý kopec.
// Čistý JS (bere ho i test overit_vrch.mjs v Node – reliéf načte VRCH.nacti()).

import { rng } from "../vlckuv-heerzug/vojsko.js";
import { geometrie, VOZY_K_BOJI, postavHradbu, postavZastupce, Zavirani, XR } from "./hradba.js";
import { Otevirani, MapaCesty, Tah, polozNaTeren } from "./otevirani.js";
import { KABAT_NEPRITELE } from "./jizda.js";
import { CESKY } from "./texty.js";
import { VYDRIDUCH } from "./relief.js";

// --- reliéf a terén ---------------------------------------------------------------------------------------------------
// svět scény (relief.js): x k JZ, z k SZ, výška nad 430 m n. m.; vrchol Vydřiduchu (513 m) asi v (515, −51)
export const RELIEF = VYDRIDUCH;
const OSA_HRBETU = [[1150, 0], [-350, -250]];             // od JZ konce hřbetu k SV – kolem 650 m bez keřů a kamenů
export const KOPEC = { teren: RELIEF, volno: 650, osa: OSA_HRBETU };   // krajina.js: reliéf místo základní krajiny
// dostřel podle převýšení (Δh > 0 = střelec výš): na rovině zaklad (100 m houfnice)
export const dostrel = (dh, zaklad = 100) => zaklad * Math.sqrt(Math.max(0, 1 + (2 * dh) / zaklad));
const DRUHE_POLOZENI = false;                             // Martin 2026-12-18: zatím jen první položení a palba

// --- hradby ---------------------------------------------------------------------------------------------------------
// plac přes polovinu šířky hradby (ZM = 0,55·W2), stádo hustší (4 m), lidé za krajními vozy ve 4 zástupech (ulička
// mezi krajní a prostřední řadou zůstane volná pro koně); plac posunutý k předku, ať za ním čekají vozy zadku placu
// a zbude chodba pro koně za lidmi u zadku hradby
const VRCH_HRADBA = {
  ...VOZY_K_BOJI, vrch: true, zmDelitel: 1 / 0.55, stadoMin: 4, zastupu: 4, rohTlak: undefined, tlakRoh: -0.5, klidOd: 10, drzet: -4, rozCeka: 4.6,
  // (ZL: koně podél boku placu dál než lidé branního vozu – ti stojí za ním až ve čtyřech řadách)
  kone: ({ W2, ZM, XZ, XRP }) => ({ SW: (W2 + ZM) / 2, XRW: XZ + 11.5, ZL: [5, ZM - 9.5], EA: [XRP + 4, ZM / 2] }),
};
// houfnice: číslo vozu hned za mezerou (od středu čela, od začátku boku, od středu zadku) – 2 vpředu, 1 + 1 v bocích,
// u nepřítele i 1 + 1 vzadu; brány placu v třetinách boků placu
export const NASI = { ...VRCH_HRADBA, krajni: 60, placni: 40, zadniK: 10, houfnice: { predek: [5], bok: [30], zadek: [] }, posunPlacu: 14, brany: [20] };
// (roh předku nepřítele vychází jako ve Vozech k boji – lidé vozů čela ve 3 zástupech jako tam)
export const NEPRITEL = { ...VRCH_HRADBA, krajni: 75, placni: 50, zadniK: 12, houfnice: { predek: [6], bok: [38], zadek: [6] }, posunPlacu: 8, brany: [20, 31],
  zastupuCela: 3 };

// --- položení na hřbetu (Martin 2026-12-18) ---------------------------------------------------------------------------
// Obě hradby podél hřbetu, obě čelem k SV (táhnou od JZ k vrcholu). Naše čelo u vrcholu, SZ krajní řada (místně −z)
// po hřebeni do 5 m pod jeho nejvyšším místem v příčném profilu, spád napříč hradbou kolem 14 %; nepřítel rovnoběžně
// pod ní, DD od naší SZ řady k jeho bližší (JV) řadě, posunutý o POSUN k SV, kde je stráň pod vrcholem mírnější
// (u jihozápadní poloviny spadá hřbet k potoku 40–55 % a mezi úpatím a potokem není pro 123 m širokou hradbu místo).
const SMER = (205 * Math.PI) / 180;                       // směr pochodu ve světě (0 = k +x, tj. k JZ; kladně k +z)
const U = [Math.cos(SMER), Math.sin(SMER)];               // dopředu (k SV)
const K_SZ = [U[1], -U[0]];                               // napříč k SZ (místně −z)
export const CELO_NASI = [525, -66];                      // střed čela naší hradby (místně XR, 0)
export const DD = 120;                                    // m – naše SZ krajní řada → bližší krajní řada nepřítele
const POSUN = 80;                                         // m – nepřítel posunutý k SV
// cesty příchodu (svět): naši po II/605 od SV, z cesty u Q1 šikmo přes stupeň ve stráni (QM, kde je nejnižší) na
// lavici pod hřebenem, po ní k JZ a velkým obloukem (R_OBRAT) nahoru na jihozápadní rameno a po hřbetu k vrcholu;
// nepřítel po II/605 od Rokycan, z cesty u ohybu (E1) rovinou k Chejlavě, brodem (E2) do údolí mezi úpatím a potokem
// (brod u E2, kde je západní břeh údolí Chejlavy mírný; E4 – průchod mezi ostrohem a potokem)
const Q1 = [620, -588], QM = [715, -250];
const E1 = [1942, 213], E2 = [1200, 60], E4 = [1030, 256], E5 = [880, 250];
const K_MIN = 0.5, K_MIN_E = 0.28;                        // řady na pochodu stažené k ose (nepřítel víc – údolí je úzké)
// řady se roztahují na plnou šíři na posledním rovném úseku (PRECHOD m před 40 m za zadkem hradby), poslední zatáčka
// je před tím; zatáčky aspoň R_MIN – na vnitřní straně se kolona zkracuje a lidé jdoucí před vozem by vešli do vozu
// před sebou
const PRECHOD_N = 100, PRECHOD_E = 80, R_MIN = 150, R_OBRAT = 150;
// hlava naší kolony na začátku už HLAVA_Q1 m za sjezdem z cesty (stoupá na rameno, zadek kolony je ještě na cestě),
// hlava nepřítele HLAVA_E1 m za sjezdem z cesty (míří rovinou k brodu)
const HLAVA_Q1 = 300, HLAVA_E1 = 160;

function polozeni(GN, GE) {
  const stred = (G) => XR - (XR + G.XZ) / 2;              // čelo → střed hradby (místně)
  const F = CELO_NASI, cN = stred(GN), cE = stred(GE), dz = GN.W2 + DD + GE.W2;
  const SN = [F[0] - U[0] * cN, F[1] - U[1] * cN];        // střed naší hradby
  const SE = [SN[0] + K_SZ[0] * dz + U[0] * POSUN, SN[1] + K_SZ[1] * dz + U[1] * POSUN];
  return { celoN: F, celoE: [SE[0] + U[0] * cE, SE[1] + U[1] * cE], stredN: SN, stredE: SE };
}
// body cesty po silnici (z dat reliéfu) mezi dvěma body v pořadí od–do, zhruba po 40 m
// (body nejméně KROK_SIL od sebe a od konce – zatáčky na cestě mají místo pro velký poloměr)
const KROK_SIL = 70;
function poSilnici(od, k) {
  const B = RELIEF.cesty.find((c) => c.druh === "cesta").body, d = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);
  const nej = (p) => B.reduce((m, q, i) => (d(q, p) < d(B[m], p) ? i : m), 0);
  const a = nej(od), b = nej(k), krok = a < b ? 1 : -1, out = [B[a]];
  for (let i = a; i !== b; i += krok) if (d(B[i], out[out.length - 1]) >= KROK_SIL && d(B[i], B[b]) >= KROK_SIL) out.push(B[i]);
  out.push(B[b]);
  return out;
}
// mapa místních souřadnic hradby → svět po cestě příchodu (MapaCesty z otevirani.js): poslední úsek rovně přes celou
// hradbu, plná šíře od 40 m za zadkem hradby, před tím řady stažené k ose
function mapaPrichodu(body, polomery, G, kMin, prechod, v, spad) {
  const m = new MapaCesty(body, polomery, { xKonec: XR, kMin, prechod, tuhe: true }, v, spad);
  m.sPlne = m.s(G.XZ - 40);
  return m;
}
// nejbližší místo cesty (s) k bodu
function sBodu(mapa, p) {
  let nej = Infinity, s0 = 0;
  for (let s = 0; s <= mapa.L; s += 2) { const q = mapa.c.poz(s), d = Math.hypot(q[0] - p[0], q[1] - p[1]); if (d < nej) { nej = d; s0 = s; } }
  return s0;
}

function postavVrch({ rozvrh, sablonyVozu, jezdci, vyska }, seed = 1490) {
  if (!RELIEF.nacteno) throw new Error("reliéf Vydřiduchu není načtený (VRCH.nacti)");
  const v = vyska || ((x, z) => RELIEF.vyska(x, z));      // v prohlížeči terén krajiny (s reliéfem), v testu jen reliéf
  const D = 4;                                            // m – náklon vozů z rozdílu výšek na 8 m (plynule po síti)
  const spad = (x, z) => [(v(x + D, z) - v(x - D, z)) / (2 * D), (v(x, z + D) - v(x, z - D)) / (2 * D)];
  const GN = geometrie(NASI), GE = geometrie(NEPRITEL);
  const nasi = postavHradbu({ rozvrh, sablonyVozu, jezdci }, seed, GN);
  const nepr = postavHradbu({ rozvrh, sablonyVozu, jezdci }, seed + 7, GE);
  const pol = polozeni(GN, GE);
  // naši: obrat o ~190° obloukem R_OBRAT, který končí na ose hradby právě tam, kde začíná přechod do plné šíře (T);
  // na oblouk se najede tečnou od QM po lavici pod hřebenem
  const zpet = (F, d) => [F[0] - U[0] * d, F[1] - U[1] * d], psiT = Math.atan2(U[1], U[0]);
  const T = zpet(pol.celoN, XR - (GN.XZ - 40) + PRECHOD_N), C = [T[0] - U[1] * R_OBRAT, T[1] + U[0] * R_OBRAT];
  const naOblouku = (psi) => [C[0] + R_OBRAT * Math.sin(psi), C[1] - R_OBRAT * Math.cos(psi)];
  let psi0 = 0;                                           // tečna z QM na oblouk (směr QM → bod = směr oblouku v bodě)
  for (let n = 0; n < 30; n++) { const A = naOblouku(psi0); psi0 = Math.atan2(A[1] - QM[1], A[0] - QM[0]); }
  const oblouk = [];
  for (let psi = psi0, krok = 15 / R_OBRAT; psi < psiT + 2 * Math.PI * (psiT < psi0) - 1e-6; psi += krok) oblouk.push(naOblouku(psi));
  oblouk.push(T);
  // nepřítel: poslední zatáčka E6 tak daleko před čelem, aby se řady roztáhly až za ní (tečna závisí na poloze rohu)
  const tecna = (A, P, R) => {
    const a = psiT - Math.atan2(A[1] - P[1], A[0] - P[0]);
    return R * Math.tan(Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) / 2);
  };
  const dalE = XR - (GE.XZ - 40) + PRECHOD_E + 2;
  let E6 = zpet(pol.celoE, dalE);
  for (let n = 0; n < 6; n++) E6 = zpet(pol.celoE, dalE + tecna(E6, E5, R_MIN));
  const silN = poSilnici([-1500, -1450], Q1), silE = poSilnici([3150, 590], E1);
  const bodyN = [...silN, QM, ...oblouk, pol.celoN], bodyE = [...silE, E2, E4, E5, E6, pol.celoE];
  const mapaN = mapaPrichodu(bodyN, bodyN.map(() => R_MIN), GN, K_MIN, PRECHOD_N, v, spad);
  const mapaE = mapaPrichodu(bodyE, bodyE.map(() => R_MIN), GE, K_MIN_E, PRECHOD_E, v, spad);
  // hlava kolony (místně x = 0 v postavHradbu) na začátku kousek před sjezdem z cesty
  const sQ1 = sBodu(mapaN, Q1), sE1 = sBodu(mapaE, E1);
  const predstih = { N: XR + mapaN.L - (sQ1 + HLAVA_Q1), E: XR + mapaE.L - (sE1 + HLAVA_E1) };
  const r = rng(seed + 77);
  for (const [st, mapa, nep] of [[nasi, mapaN, false], [nepr, mapaE, true]]) {
    // řada (pas) každého kusu: po ní se na pochodu stahuje k ose cesty (lidé s vozem, houfnice vně krajní řady)
    const pasJ = st.jednotky.map((j) => (j.druh === "vuz" ? st.rady.find((q) => q.jm === j.rada).z : j.kusy.houfnice.z));
    st.jednotky.forEach((j, n) => {
      const kotva = j.kusy.vuz || j.kusy.houfnice;        // koně a vozka jdou v zatáčkách s vozem (houfnicí) jako celek
      for (const k of Object.values(j.kusy)) { k.pas = pasJ[n]; if (k !== kotva) k.kotva = kotva; }
    });
    const pred = nep ? predstih.E : predstih.N;
    for (const k of st.kusy) {
      if (k.lide !== undefined) { k.pas = pasJ[k.lide]; k.kotva = st.jednotky[k.lide].kusy.vuz; }   // lidé s vozem
      k.mx0 = k.x - pred; k.mz0 = k.z; k.mrot0 = k.rot;   // výchozí místní poloha (hradba.js)
      [k.x, k.z, k.rot] = mapa.svet(k.mx0, k.mz0, k.mrot0, k.pas);
      k.px = k.x; k.pz = k.z; k.prot = k.rot; k.py = v(k.x, k.z);
      if (nep) {                                          // tmavé kabáty, ať je nepřítel poznat
        k.nep = true;
        if (k.lide !== undefined && k.barvy) k.barvy = { kabat: KABAT_NEPRITELE[Math.floor(r() * 3)], nohavice: [0.22, 0.17, 0.13] };
      }
    }
    for (const j of st.jednotky) {                        // vozy, spřežení a houfnice se na svahu nakloní
      if (nep) j.nepritel = true;
      for (const [jm, k] of Object.entries(j.kusy)) {
        if (!["vuz", "tym", "vozka", "houfnice"].includes(jm)) continue;
        k.svah = true;
        if (jm !== "vuz" && jm !== "houfnice") k.svahPred = 5.3;
      }
    }
  }
  const kusy = [...nasi.kusy, ...nepr.kusy], jednotky = [...nasi.jednotky, ...nepr.jednotky];
  return { kusy, jednotky, nasi, nepr, mapaN, mapaE, vyska: v, spad, polozeni: pol, smer: U, kSZ: K_SZ, sQ1, sE1,
    vrch: { x: RELIEF.vrchol[0], z: RELIEF.vrchol[1] },
    obrys: { x0: 1120, x1: -560, z0: -1080, z1: 160 } };
}

// --- palba houfnic ----------------------------------------------------------------------------------------------------
// Martin 2026-12-16: „vy budete moci k nim bíti, ale oni k vám nic“ – houfnice střílí na nejbližšího člověka druhé
// strany do HLEDA; koule doletí nejvýš na dostřel podle převýšení. Kdo je do R_ZASAH od dopadu, padne s P_ZASAH.
// Pevný krok (stejně při každé rychlosti přehrávání), stálá náhoda. (2026-12-18: HLEDA 160 m – hradby stojí 120 m
// od sebe a houfnice z hřebene dostřelí až kolem 140 m; koule zdola dopadne nejméně MIN_DOPAD před ústí.)
// Přetáčení zpět (Martin 2026-12-18): kusy, na které se míří a kam dopadá koule, stojí v čase kroku (scéna je postaví,
// poloz) – ne v čase snímku; po každém kroku snímek stavu. Přetočí-li se zpět, obnoví se poslední snímek do toho času
// a kdo padl až potom, vstane.
const KROK = 0.5, HLEDA = 160, PREBITI = [100, 150], LET = 0.6, R_ZASAH = 3, P_ZASAH = 0.5, T_PAD = 0.8, MIN_DOPAD = 15;
const plynule = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
class Palba {
  constructor(strany) {
    this.strany = strany;                                 // [{ zdroje (svět), cile (kusy lidí druhé strany), vyska, okna: [[od, do]] }]
    this.restart();
  }
  restart() {
    this.t = 0;
    this.r = rng(4242);
    this.snimky ??= new Map();                            // krok → stav po něm (deterministické, platí i po restartu)
    this.lety = [];
    this.padli = [];
    this.zaznam = [];                                     // výstřely (test overit_vrch.mjs)
    this.prvni = undefined;
    for (const s of this.strany) s.prvni = undefined;
    for (const s of this.strany) for (const z of s.zdroje) z.dalsi = z.od;
    for (const s of this.strany) for (const k of s.cile) if (k.padl) { k.padl = false; k.sklon = 0; k.stoji = false; }
  }
  // do času t (pevným krokem, i zpátky); vystrely: obláčky u ústí a dopady pro index.html; poloz(ts): kusy do času
  // kroku, když je krok potřebuje (míří se nebo dopadá koule). Vrací čas, do kterého kusy naposledy postavila, nebo null.
  update(t, vystrely, poloz) {
    if (t < this.t - 1e-9) this.obnov(t);
    let polozeno = null;
    while (this.t + KROK <= t + 1e-9) {
      const ts = this.t + KROK;
      if (poloz && this.potrebuje(ts)) { poloz(ts); polozeno = ts; }
      this.t = ts;
      this.krok(ts, vystrely);
      this.uloz();
    }
    return polozeno;
  }
  // padlý na záda (plynule)
  sklonPadlych(t) {
    for (const k of this.padli) k.sklon = (Math.PI / 2) * plynule((t - k.tPad) / T_PAD);
  }
  // čte krok v čase ts polohy kusů? (dopad koule nebo houfnice, která může střílet)
  potrebuje(ts) {
    if (this.lety.some((l) => l.t <= ts)) return true;
    return this.strany.some((s) => s.okna.some(([a, b]) => ts >= a && ts <= b) && s.zdroje.some((z) => ts >= z.dalsi));
  }
  // snímek stavu po kroku v čase this.t
  uloz() {
    const n = Math.round(this.t / KROK);
    if (this.snimky.has(n)) return;
    this.snimky.set(n, { t: this.t, r: this.r.stav(), lety: this.lety.slice(), padlo: this.lety.map((l) => l.zaznam.padlo.length),
      padli: this.padli.length, zaznam: this.zaznam.length, prvni: this.prvni, sPrvni: this.strany.map((s) => s.prvni),
      dalsi: this.strany.map((s) => s.zdroje.map((z) => z.dalsi)) });
  }
  // přetočeno zpět do času t: stav po posledním kroku do t (kdo padl až po něm, vstane)
  obnov(t) {
    let n = Math.floor((t + 1e-9) / KROK);
    while (n > 0 && !this.snimky.has(n)) n--;
    const s = this.snimky.get(n);
    if (!s) { this.restart(); return; }
    for (let i = s.padli; i < this.padli.length; i++) { const k = this.padli[i]; k.padl = false; k.sklon = 0; k.stoji = false; }
    this.padli.length = s.padli;
    this.zaznam.length = s.zaznam;
    this.lety = s.lety.slice();
    s.lety.forEach((l, i) => { l.zaznam.padlo.length = s.padlo[i]; });
    this.r.nastav(s.r);
    this.t = s.t;
    this.prvni = s.prvni;
    this.strany.forEach((q, i) => { q.prvni = s.sPrvni[i]; q.zdroje.forEach((z, j) => { z.dalsi = s.dalsi[i][j]; }); });
  }
  krok(t, vystrely) {
    for (const l of this.lety.filter((l) => l.t <= t)) {  // dopad: obláček prachu, kdo je blízko, padne
      vystrely.push({ t, bod: l.bod, dopad: true });
      for (const k of l.cile) {
        if (k.padl || k.naVoze || (k.px - l.bod[0]) ** 2 + (k.pz - l.bod[2]) ** 2 > R_ZASAH * R_ZASAH || this.r() > P_ZASAH) continue;
        k.padl = true; k.tPad = t; k.stoji = true;
        this.padli.push(k);
        l.zaznam.padlo.push(k);
      }
    }
    this.lety = this.lety.filter((l) => l.t > t);
    for (const s of this.strany) for (const z of s.zdroje) {
      if (t < z.dalsi || !s.okna.some(([a, b]) => t >= a && t <= b)) continue;
      let cil = null, d = HLEDA;
      for (const k of s.cile) {
        if (k.padl || k.skryt) continue;
        const e = Math.hypot(k.px - z.bod[0], k.pz - z.bod[2]);
        if (e < d) { d = e; cil = k; }
      }
      if (!cil) { z.dalsi = t + 5; continue; }
      const D = dostrel(s.vyska(z.bod[0], z.bod[2]) - s.vyska(cil.px, cil.pz)), kam = Math.min(d, Math.max(D, MIN_DOPAD));
      const ux = (cil.px - z.bod[0]) / d, uz = (cil.pz - z.bod[2]) / d, bok = (this.r() - 0.5) * 3, delka = Math.min(Math.max(D, MIN_DOPAD), kam + (this.r() - 0.5) * 3);
      const X = z.bod[0] + ux * delka - uz * bok, Z = z.bod[2] + uz * delka + ux * bok;
      vystrely.push({ t, bod: z.bod, smer: Math.atan2(-uz, ux), zdroj: "houfnice" });
      const zaznam = { t, strana: this.strany.indexOf(s), z, cil, d, D, bod: [X, s.vyska(X, Z), Z], padlo: [] };
      this.zaznam.push(zaznam);
      this.lety.push({ t: t + LET, bod: zaznam.bod, cile: s.cile, zaznam });
      z.dalsi = t + PREBITI[0] + this.r() * (PREBITI[1] - PREBITI[0]);
      if (this.prvni === undefined) this.prvni = t;
      s.prvni ??= t;
    }
  }
}

// --- scéna ------------------------------------------------------------------------------------------------------------
// 1. naši táhnou po cestě, vystoupají na hřbet a zavřou se; nepřítel vyrazí tak, aby došel do dostřelu, až budou naše
//    houfnice na místě, a zavře se pod námi; palba po celou dobu jeho příchodu a ještě PO_ZAVRENI;
// (DRUHE_POLOZENI – zatím vypnuté, cesty jsou pro dřívější umělý kopec v HX:)
// 2. nepřítel otevře hradbu (otevirani.js) a seřadí se za ní k odtahu, my o PO_NEPRITELI později; každá sestava
//    vyrazí, jakmile je celá – nepřítel kolem vrchu severem, my jihem, stejným směrem, takže se kolony nepotkají;
// 3. my se zavřeme zrcadlově na druhé stráni, čelo zase na vrcholu; nepřítel dojde dole do dosahu a zastaví –
//    jakmile jsou naše houfnice čela na místě, je pod palbou PALBA2.
const PO_ZAVRENI = 120;                                   // s – palba ještě po zavření nepřítele
const PO_NEPRITELI = 120;                                 // s – my začneme otevírat po nepříteli
const PALBA2 = 180;                                       // s – druhá palba
const HX = 800;                                           // (druhé položení: vrchol dřívějšího umělého kopce)
const U_TOCI = 130, OKRUH = 420, JIH = 260;               // m – poloměr obratu cesty kolem vrchu, kde se obrací (od vrcholu), jak daleko
const ROVNE = 200;                                        // m – od zadku hradby rovně, než se cesta stočí (za mezerou se tam řadí vozy)
const D_NEPRITELE = 100;                                  // m – (druhé položení) hlava nepřítele pod naším čelem
const PRED_DOSTRELEM = 20;                                // s – nepřítel dojde do dostřelu až tolik po postavení naší první houfnice
class VrchScena {
  constructor(st) {
    this.vlastni = true;
    this.zpet = true;                                     // umí jít v čase zpátky (update s dt < 0)
    this.ujeto = 0;                                       // kamera stojí
    this.pauza = 6;
    this.vystrely = [];
    this.st = st;
    const v = st.vyska, spad = st.spad;
    this.pos = (k, x, z, rot, nad = 0) => {               // kus na místo ve světě (na terén, s náklonem)
      const d = Math.hypot(x - k.px, z - k.pz);
      k.ujeto += k.vzad ? -d : d;
      k.px = x; k.pz = z; k.prot = rot; k.stoji = d < 1e-6;
      polozNaTeren(k, v, spad);
      if (nad) k.py += nad;
    };
    const N = (this.N = new Zavirani(st.nasi, st.nasi.G, st.mapaN));
    const E = (this.E = new Zavirani(st.nepr, st.nepr.G, st.mapaE));
    // --- palba: zdroje (svět), střílí na lidi druhé strany (střelci na vozech ne)
    const zdroje = (Z, mapa, t0) => Z.zdroje.filter((z) => z.zdroj === "houfnice").map((z) => {
      const [X, Zs, smer] = mapa.svet(z.bod[0], z.bod[2], z.smer, z.bod[2]);
      return { bod: [X, v(X, Zs) + 1.2, Zs], smer, od: z.od + t0 };
    });
    const lide = (s) => s.kusy.filter((k) => k.lide !== undefined && k.naVuz === undefined);
    this.zdrojeN = zdroje(N, st.mapaN, 0);
    // nepřítel vyrazí tak, aby do dostřelu našich houfnic došel PRED_DOSTRELEM po postavení první z nich
    this.tE = 0;
    const tDela = Math.min(...this.zdrojeN.map((z) => z.od));
    const tDosah = this.prvniDostrel(this.zdrojeN.map((z) => ({ ...z, od: 0 })), 0, (t) => this.polohyE(t));
    this.tE = Math.max(0, tDela + PRED_DOSTRELEM - tDosah);
    this.zdrojeE = zdroje(E, st.mapaE, this.tE);
    this.tZavrenE = this.tE + E.konecZavirani;
    const T1 = (this.T1 = this.tZavrenE + PO_ZAVRENI);
    this.okna = [[0, T1]];
    this.palba = new Palba([
      { zdroje: this.zdrojeN, cile: lide(st.nepr), vyska: v, okna: [this.okna[0]] },
      { zdroje: this.zdrojeE, cile: lide(st.nasi), vyska: v, okna: [this.okna[0]] },
    ]);
    if (DRUHE_POLOZENI) this.druhePolozeni(st, v, spad, lide, zdroje);
    // Martin 2026-12-16: přehrávání se na začátku první palby vrátí na 1× (index.html)
    this.tZpomalit = this.prvniDostrel(this.zdrojeN, this.tE, (t) => this.polohyE(t));
    this.delka = (DRUHE_POLOZENI ? Math.max(this.konecN2, this.tPalba2 + PALBA2) : T1) + 10;
    // kroky scénáře (na stránce se neukazují): kdy hlava naší kolony sjede z cesty a kdy dojede k zadku hradby
    const V = 0.9;                                        // m/s – v kroku (hradba.js)
    this.tSjezd = 0;
    this.tHreben = Math.max(60, (st.mapaN.s(st.nasi.G.XZ) - (st.sQ1 + HLAVA_Q1)) / V);
    this.tBrod = this.tE + Math.max(0, -HLAVA_E1) / V;
    this.kroky = [
      { t: this.tSjezd, popis: "Naše vojsko přitáhlo od Mýta ve čtyřech řadách po cestě podél jihovýchodní paty Vydřiduchu; vozy sjíždějí z cesty, stoupají šikmo po stráni na jihozápadní rameno hřbetu a táhnou po něm k vrcholu." },
      { t: this.tHreben, popis: "„Aby krajné vozy nahoře na vrchu byly a vojsko při strani doluov“ – hradba se zavírá podél hřbetu: severozápadní krajní řada stojí na hřebeni, plac s koňmi a jihovýchodní řada za hřebenem po stráni dolů. Vozy zavírají jako ve Vozech k boji: vůz dojede se zápřahem, koně jdou na plac a vůz dotlačí jeho lidé." },
      { t: this.tBrod, popis: "Nepřítel táhne od Rokycan, přebrodí Chejlavu u jihozápadního konce hřbetu a jde jejím údolím podél severozápadní paty." },
      { t: this.tZpomalit, popis: "„Jest-li žeby proti vám táhli, poživete jich dobře z děl; vy budete moci k nim bíti, ale oni k vám nic.“ Naše houfnice z hřebene dostřelí asi 140 m, nepřátelské zdola jen asi 40 m." },
      { t: this.tZavrenE, popis: "Nepřítel se položil pod námi na stráni, asi 120 m od naší hřebenové řady a asi 45 m níž – jeho koule padají do stráně pod naše vozy, naše do jeho hradby." },
    ].sort((a, b) => a.t - b.t);
    // pro test (overit_vrch.mjs): kdo patří ke které hradbě, položené hradby
    this.ridi = new Map();
    for (const [Z, t0, h] of [[N, 0, st.nasi], [E, this.tE, st.nepr]]) {
      for (const w of Z.vozy) if (w) this.ridi.set(h.jednotky[w.n], { Z, t0, w });
      for (const g of Z.houf) this.ridi.set(h.jednotky[g.n], { Z, t0, w: g });
    }
    this.polozeni = [
      { jm: "naši na hřbetu", t: this.tZavrenE + 5, Z: N, t0: 0, nasi: true },
      { jm: "nepřítel pod hřbetem", t: this.tZavrenE + 5, Z: E, t0: this.tE },
    ];
    this.restart();
  }
  // Martin 2026-12-17: otevření obou hradeb, odtah kolem vrchu a druhé položení (DRUHE_POLOZENI; cesty kolem vrchu
  // jsou ještě pro dřívější umělý kopec v HX a na reliéf Vydřiduchu se musí předělat)
  druhePolozeni(st, v, spad, lide, zdroje) {
    const N = this.N, E = this.E, T1 = this.T1;
    const oE = (this.oE = new Otevirani(E, st.nepr, st.mapaE, T1, E.delka));
    const oN = (this.oN = new Otevirani(N, st.nasi, st.mapaN, T1 + PO_NEPRITELI, N.delka));
    const GN = st.nasi.G, GE = st.nepr.G;
    // cesty odtahu (svět): začínají za mezerou v zadku hradby (místně XZ − 12) a jdou kolem vrchu
    const S0N = st.mapaN.svet(GN.XZ - 12, 0), S0E = st.mapaE.svet(GE.XZ - 12, 0);
    const mapaN2 = (this.mapaN2 = new MapaCesty([[S0N[0], 0], [S0N[0] - ROVNE, 0], [S0N[0] - ROVNE, JIH], [HX + OKRUH + 100, JIH], [HX + OKRUH + 100, 0], [HX, 0]],
      [U_TOCI, U_TOCI, U_TOCI, U_TOCI], { xKonec: XR, kMin: 0.65, prechod: 140 }, v, spad));
    mapaN2.sPlne = mapaN2.s(GN.XZ - 40);                  // hradba a 40 m za ní v plné šíři
    const mapaE2 = (this.mapaE2 = new MapaCesty([[S0E[0], 0], [S0E[0] + ROVNE, 0], [S0E[0] + ROVNE, -JIH], [HX - OKRUH - 40, -JIH], [HX - OKRUH - 40, 0], [HX + 400, 0]],
      [U_TOCI, U_TOCI, U_TOCI, U_TOCI], { xKonec: 0, kMin: 0.5 }, v, spad));
    // zástupci: role v další sestavě podle pořadí výjezdu; sestava končí kousek za vstupem na cestu (J)
    const zast = (o, G, mapa) => {
      const xJ = mapa.xKonec - mapa.L + 25, prir = o.prirazeni(G);
      const pruh = postavZastupce(o.st1, G, prir, 0);
      const minX = Math.min(...pruh.jednotky.map((j) => (j.kusy.vuz || j.kusy.houfnice).x));
      const st2 = postavZastupce(o.st1, G, prir, minX - (xJ + 12));
      for (const [c, k] of st2.puvod) { c.svah = k.svah; c.svahPred = k.svahPred; }
      o.naplanuj(st2, mapa, xJ);
      return st2;
    };
    this.st2N = zast(oN, GN, mapaN2);
    this.st2E = zast(oE, GE, mapaE2);
    // každá sestava vyrazí, jakmile je celá (tRN naši, tRE nepřítel; tR – první z nich)
    const tRN = (this.tRN = oN.tSestava + 5), tRE = (this.tRE = oE.tSestava + 5), tR = (this.tR = Math.min(tRN, tRE));
    this.N2 = new Zavirani(this.st2N, GN, mapaN2);
    // nepřítel: hlava zastaví asi 100 m pod naším čelem (vozy hlavy 8 m za tím, koně před nimi)
    this.tah = new Tah(this.st2E, mapaE2, tRE, mapaE2.xKonec - (HX + 400 - (HX - D_NEPRITELE - 8)));
    this.tN2 = tRN - this.N2.t2;                          // čas scény = čas N2 + tN2
    this.zdrojeN2 = zdroje(this.N2, mapaN2, this.tN2);
    // druhá palba: jakmile je nepřítel v dosahu a naše houfnice čela stojí
    this.tPalba2 = this.prvniDostrel(this.zdrojeN2, tR, (t) => this.polohyTahu(t));
    this.okna.push([this.tPalba2, this.tPalba2 + PALBA2]);
    this.palba.strany.push({ zdroje: this.zdrojeN2, cile: lide(st.nepr), vyska: v, okna: [this.okna[1]] });
    this.konecN2 = this.tN2 + this.N2.konecZavirani;
    this.otev = new Map();
    for (const o of [oN, oE]) for (const u of o.jedn) this.otev.set(u.j, { o, u });
    this.ridi2 = new Map();
    for (const w of this.N2.vozy) if (w) this.ridi2.set(this.st2N.jednotky[w.n].puvodni, w);
    for (const g of this.N2.houf) this.ridi2.set(this.st2N.jednotky[g.n].puvodni, g);
    this.tahem = new Map(this.st2E.jednotky.map((j2) => [j2.puvodni, j2]));
  }
  // polohy vozů nepřítele (svět) v čase t – 1. položení
  polohyE(t) {
    const tau = t - this.tE;
    if (tau < 0) return [];
    return this.E.polohy(Math.min(tau, this.E.delka)).filter(Boolean).map((p) => this.st.mapaE.svet(p[0], p[1]));
  }
  polohyTahu(t) {
    const out = [];
    for (const rada of this.tah.rady) {
      const sx = this.tah.polohy(rada, t);
      rada.forEach((j, n) => { const c = j.kusy.vuz || j.kusy.houfnice; out.push(this.mapaE2.svet(sx[n], c.z, 0, c.pas)); });
    }
    return out;
  }
  // první čas od t0, kdy je vůz nepřítele do HLEDA od naší houfnice, která je na místě (lidé jdou i před vozem – o kus dál)
  prvniDostrel(zdroje, t0, polohy) {
    for (let t = t0; t < t0 + 9000; t += 2) {
      const z = zdroje.filter((q) => q.od <= t);
      if (!z.length) continue;
      for (const [X, Z] of polohy(t)) if (z.some((q) => Math.hypot(X - q.bod[0], Z - q.bod[2]) < HLEDA + 12)) return t;
    }
    return t0;
  }
  // stav vozu nebo houfnice j (skutečné jednotky) v čase t: zapřažený (koně táhnou), hotový (stojí na místě)
  stavVozu(j, t) {
    const q = this.ridi.get(j);
    if (!DRUHE_POLOZENI || t < this.otev.get(j).o.t0 - 1) {
      const tau = t - q.t0, w = q.w;
      return { zaprazeny: tau < w.trasa.k[0].t, hotovy: w.houfnice ? tau > w.tU + 3 : tau > w.tFin + 0.05 };
    }
    const o = this.otev.get(j);
    if (t < (o.o === this.oN ? this.tRN : this.tRE)) return o.o.stav(o.u, t);
    const w2 = this.ridi2.get(j);
    if (w2) {
      const tau = t - this.tN2;
      return { zaprazeny: tau < w2.trasa.k[0].t, hotovy: w2.houfnice ? tau > w2.tU + 3 : tau > w2.tFin + 0.05 };
    }
    return { zaprazeny: true, hotovy: this.tah.stoji(this.tahem.get(j), t) };
  }
  restart() {
    this.t = 0;
    this.vystrely = [];
    this.N.restart();
    this.E.restart();
    this.N2?.restart();
    this.palba.restart();
    this.nastav(0);
  }
  // stav v čase t (i zpátky): palba v pevném kroku (kusy v čase kroku), pak všichni do času t
  nastav(t) {
    const polozeno = this.palba.update(t, this.vystrely, (ts) => this.poloz(ts));
    if (polozeno === null || Math.abs(polozeno - t) > 1e-9) this.poloz(t);
    this.palba.sklonPadlych(t);
    let p = this.kroky[0].popis;
    for (const k of this.kroky) if (k.t <= t) p = k.popis;
    this.popis = p;
  }
  // polohy všech kusů v čase t
  poloz(t) {
    if (!DRUHE_POLOZENI) {                                // naši a nepřítel: příchod a zavírání (nepřítel vyrazí v tE)
      this.N.krok(Math.min(t, this.N.delka));
      this.E.krok(Math.min(Math.max(0, t - this.tE), this.E.delka));
    } else {
      // naši: zavírání, otevírání, odtah a druhé položení (zástupci → skuteční kusy)
      if (t < this.N.delka) this.N.krok(t);
      else if (t < this.tRN) this.oN.krok(t, this.pos);
      else {
        this.N2.krok(Math.min(t - this.tN2, this.N2.delka));
        for (const [c, k] of this.st2N.puvod) {
          const d = Math.hypot(c.px - k.px, c.pz - k.pz);
          k.ujeto += k.vzad ? -d : d;
          k.px = c.px; k.pz = c.pz; k.py = c.py; k.prot = c.prot; k.stoji = c.stoji; k.naklon = c.naklon; k.sklon = c.sklon;
        }
      }
      // nepřítel: zavírání (vyrazí v tE), otevírání, tah
      if (t - this.tE < this.E.delka) this.E.krok(Math.max(0, t - this.tE));
      else if (t < this.tRE) this.oE.krok(t, this.pos);
      else this.tah.krok(t, this.pos);
    }
  }
  update(dt) {
    if (this.t > this.delka + this.pauza) this.restart();
    this.t = Math.max(0, this.t + dt);
    this.nastav(Math.min(this.t, this.delka));
  }
}

export const VRCH = {
  pocet: "vrch",
  kopec: KOPEC,
  nacti: () => RELIEF.nacti(),                           // index.html (a test): reliéf před postavením scény
  // zdroje dat (index.html – řádek pod autory krajiny)
  atribuce: 'Výškopis © <a href="https://geoportal.cuzk.cz/" target="_blank" rel="noopener">ČÚZK</a> (DMR 5G), cesta a potok © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">přispěvatelé OpenStreetMap</a>',
  krajinaX: 800,                                          // krajina stojí (díly terénu x od −3200 do 4800)
  // Martin 2026-12-18: výchozí pohled z výšky – od jihojihovýchodu přes jihozápadní konec hřbetu: cesta pod hřbetem
  // (vpravo dole), obě hradby, Chejlava kolem konce hřbetu a podél severozápadní paty
  kameraCelku: (st) => {
    const S = st.polozeni.stredN, jv = [-st.kSZ[0], -st.kSZ[1]], jz = [-st.smer[0], -st.smer[1]];
    const cil = [S[0] + jv[0] * 150, 40, S[1] + jv[1] * 150 - 40];
    const d = [jv[0] + 0.8 * jz[0], jv[1] + 0.8 * jz[1]], l = Math.hypot(...d);
    return { cil, kde: [cil[0] + (d[0] / l) * 1000, 900, cil[2] + (d[1] / l) * 1000] };
  },
  nazev: "Položení u vrchu",
  titulek: "„Krajné vozy nahoře na vrchu a vojsko při strani doluov“ – 200 vozů na hřbetu Vydřiduchu proti 250 zdola",
  citat: "Jest-li že kde budete proti sobě lidí míti a vojska proti sobě lehnú, takto je buohdá sklamáte: hleďte vždy zištného místa, položiti se při vrchu nebo při stráni nevysoké, aby se mohl při tom vrchu položiti, aby krajné vozy nahoře na vrchu byly a vojsko při strani doluov. Jest-li žeby proti vám táhli, poživete jich dobře z děl; vy budete moci k nim bíti, ale oni k vám nic; a v rovné dolině rovně též. Pakli by byli vám silní, a chtěli okolo k vám, tehdy muožte hned odtáhnúti okolo toho vrchu a též se opet položiti jako prvé okolo vrchu a krajné vozy na vrch; a vy k nim budete opět moci bíti, ale oni k vám nic. Tak vždy, kolikkrát by vám potřebí bylo. … Než vždy hleďte toho, aby na vrchu byl jeden řad vozuov, a to kolikkrát by toho potřebí bylo, a jiní za vrchem.",
  // (na stránce se neukazují) – odchylky od pramene: místo a terén
  poznamky: [
    "Místo: hřbet Vydřiduch (513 m) u Svojkovic mezi Rokycany a Mýtem, kde se roku 1450 bojovalo u Rokycan; výškopis DMR 5G, cesta II/605 a Chejlava z OpenStreetMap, dálnice D5, železnice a lomy vyhlazené.",
  ],
  postav: postavVrch,
  pohyb: (st) => new VrchScena(st),
  vypis: (st, fmt) => {
    const strana = (s) => {
      const vozy = s.jednotky.filter((j) => j.druh === "vuz").length, houf = s.jednotky.filter((j) => j.druh === "houfnice").length;
      return `${s.rady.map((q) => q.vozu).join(" · ")} = ${fmt(vozy)} vozů, ${houf} houfnic${houf < 5 ? "e" : ""}, ${fmt(s.kusy.filter((k) => k.lide !== undefined).length)} lidí`;
    };
    return [
      `<b>Naši:</b> ${strana(st.nasi)}`,
      `<b>Nepřítel:</b> ${strana(st.nepr)}`,
      `<b>Vrch:</b> Vydřiduch 513 m n. m. u Svojkovic, nepřítel ${DD} m pod naší hřebenovou řadou`,
    ];
  },
  popisky: (st, _fmt, tr = CESKY) => {
    const vuz = (s, rada, i) => s.jednotky.find((j) => j.druh === "vuz" && j.rada === rada && j.i === i).kusy.vuz;
    const sz = (s) => s.rady.find((q) => q.druh === "delovy" && q.z < 0).jm, jv = (s) => s.rady.find((q) => q.druh === "delovy" && q.z > 0).jm;
    return [
      { html: tr("<b>krajní vozy</b> na vrchu"), x: 0, z: 0, kus: vuz(st.nasi, sz(st.nasi), 20) },
      { html: tr("<b>vojsko</b> při stráni"), x: 0, z: 0, kus: vuz(st.nasi, jv(st.nasi), 20) },
      { html: tr("<b>nepřítel</b>"), x: 0, z: 0, kus: vuz(st.nepr, jv(st.nepr), 0) },
    ];
  },
};
