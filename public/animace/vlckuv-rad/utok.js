// Vozy k boji – útok na zavřenou hradbu (Martin 2026-12-14). Nepřítel je šik 8000 jezdců, jak ho stavějí scény šiků
// (rad.js, sikPro(8000): voj 5000 a dvoje stracence po 1500 – tři tělesa) pod tureckou korouhví. Vyjede zpoza okraje
// terénu před hradbou (okraj.js) ještě během zavírání; čas výjezdu je spočítaný tak, aby stracence dorazily k zadku
// REZERVA_ZADKU s po jeho zavření (předběžný průběh útoku v konstruktoru – dráhy závisejí na palbě).
// Martin 2026-12-18: „Ten výjezd turků jsi pochopil špatně. Ty turecké stracence se začnou rozjíždět do stran až ve
// chvíli kdy spatří hradbu – teď jsou hrozně daleko. A nerozjíždí se tak, že udělají obloučky, ale že postupně
// postupně se od hlavního haufu vzdalují – ti na vnějších stranách méně, ti na vnitřních více a pokud jsou zasaženi
// palbou tak ještě více – jsou v dostřelu a nelíbí se jim to. Tím dojde k určitému chausu, narušení těch formací atd.
// Ten hlavní houf by se měl začít dělit až po té, co jeho přední čelo dostane salvu, která ty přední řady
// zabije/zastaví. Zadní řáady se však stále budou hnát dopředu, musí ty přední řady objet a tím dojde k tomu
// rozdělení.“ A dál: „Až budou ty koně hradbu objíždět, tak ať se nechovají jako dementi, tj. snaží se hradbu objet
// po co nejmenším obvodu, aby mohli co nejrychleji vpadnout do zadku, ale když zjišťují, že jsou v dostřelu, snaží se
// dostat mimo dostřel.“ Předtím (2026-12-18): „ať ty turecké stracence začnou objíždět hradbu hned, jak ji uvidí. Cílem
// je, aby turecký hlavní houf nestál jak dementi a nenechal do sebe střílet.“ (2026-12-16: „dělí se až po první salvě“.)
// Proto:
// - šik jede sevřeně klusem rovnou na čelo hradby; za okrajem terénu ani daleko od hradby se nic nedělí;
// - stracence se začnou rozjíždět, až když hradbu spatří zblízka (čelo SPATRI m od vozů, kraj dostřelu): od voje se
//   postupně vzdalují do stran (ROZJ – vnitřní jezdci víc, vnější méně, stracence se tím stlačí), kdo je pod palbou, a
//   jeho sousedé uhýbají ještě víc (STRACH) – formace se rozpadá. Čelo haufu přitom jede dál dopředu a pak podél boků;
// - voj jede dál rovně, dokud jeho čelo nedostane salvu houfnic z čela (100 m). Přední řady (ZASTAV) se zastaví, vzpínají
//   a točí, zadní se ženou dál a objedou je zleva i zprava (ROZDEL) – tím se voj rozdělí na dva proudy; zastavení se
//   po chvíli přidají k proudům. Při objíždění jedou jezdci voje každý sám (agenti: drží své místo v proudu, nejedou
//   skrz sebe ani skrz ležící), dokud se proud neusadí; pak zase jako kolona;
// - všichni objíždějí hradbu po co nejmenším obvodu (TLAK): kde se po nich nestřílí, stáčejí se k hradbě, kde se po nich
//   střílí (výstřely a zásahy na hauf), stáčejí se ven z dostřelu – čím víc ran, tím víc. Dostřel neznají, dráha se vlní
//   podél jeho kraje. Proudy voje jedou za stracenci (ODSTUP), nepředjíždějí je;
// - stracence za zadkem zjistí, že je zavřený (ZJISTI s), a všichni odtáhnou tryskem zpátky za okraj terénu (NAVRAT).
// Jakmile je kterýkoli jezdec u vozů blíž než 50 m, střílí se po něm z hradby na té straně: střelci na krajních vozech
// (střílny ve stěně vozu) a hákovnice (střílny boudy); houfnice v mezerách střílejí už na 100 m. Střílí se jen ze
// stojících vozů a z houfnic na místě. Zasažený kůň padne na bok, jezdec vedle něj na záda, ležící zůstanou a živí je
// objíždějí (OBJEZD_PADLYCH). Palba hauf rozvolňuje – čím déle je pod palbou, tím větší rozestupy a neuspořádanější
// pohyb. Čistý JS.
//
// Pohyb: čelo každého haufu (dvě půlky voje – do salvy vedle sebe jako jeden voj –, dvoje stracence) se řídí v pevném
// kroku (KROK) podle palby a jeho skutečná dráha se ukládá (Stopa). Jezdec drží své místo v šiku (hloubka d za čelem,
// stranou l) vůči bodu stopy, kde bylo čelo o jeho hloubku dřív, takže zatáčí, kde zatočilo čelo. Palba, ztráty,
// rozvolnění, uhýbání a agenti se počítají v pevném kroku, takže při každé rychlosti přehrávání dopadnou stejně;
// polohy mezi kroky se počítají přímo ze stopy (agenti mezi dvěma kroky rovnoměrně).

import { rng } from "../vlckuv-heerzug/vojsko.js";
import { sikPro, postavSik } from "./rad.js";
import { KABAT_NEPRITELE } from "./jizda.js";

// znak turecké korouhve (znaky/turecko.png, zdroj v korouhve.js); null = jen červená korouhev
export const ZNAK_TURECKY = "turecko";
export const BARVA_TURECKA = "#a8231c";
export const DOSAH = 50;                       // m – „jakmile se kterýkoli hauf přiblíží k vozům na méně než 50 m“
const KROK = 0.5;                              // s – pevný krok čel, palby, rozvolnění a agentů
const SNIMEK_KROKU = 4;                        // snímek stavu po tolika krocích (přetáčení zpět)
const V_KLUS = 4, V_OBJEZD = 5.4, V_PROUD = 5.2, V_CEKA = 3, V_ODTAH = 7;   // m/s – příjezd (klus), objíždění (cval),
//                                                proud těsně u stracenců (klus), odtah (trysk) – odhad
const A_CELA = 0.6;                            // m/s² – zrychlení čela haufu
const V_MAX = 15;                              // m/s – víc jezdec neujede (agent 8,5, trysk 7 + uhýbání a kličky)
const PREPOCET = 4, POKRYTI = 25;              // s, m – úspora při hledání cílů palby (pokryti)
export const REZERVA_ZADKU = 20;               // s – stracence dorazí k zadku tolik po jeho zavření
export const SPATRI = 150;                     // m – stracence hradbu spatří zblízka, když je jejich čelo tak blízko vozů
const T_ODHAD = 619;                            // s – odhad, kdy jsou stracence za zadkem (první výpočet začátku útoku)
const ZJISTI = 25;                             // s – stracence za zadkem zjistí, že je zavřený; pak odtáhnou všichni
const T_ZPET = 435;                            // s – na odtah za okraj terénu stačí
// rozjíždění stracenců: jezdec na vnitřní straně (u voje) se vzdálí o .dovnitr m, na vnější o .ven m, za .tau s ze dvou třetin
const ROZJ = { dovnitr: 50, ven: 20, tau: 10 };
// strach: výstřel / zásah na jezdce odstrčí ven jeho a sousedy (o .vystrel / .zasah m, v hloubce ± .sd, do šířky ± .sl m,
// nejvýš .max m celkem), uhýbá se nejvýš .v m/s
const STRACH = { vystrel: 2, zasah: 4, sd: 10, sl: 10, v: 3, max: 15 };
// tlak palby na čelo haufu: rány (výstřely i zásahy) se sčítají a slábnou s časovou konstantou .tau s; od .p0 ran se čelo
// stáčí ven z dostřelu o .ven, bez palby k hradbě o .dovnitr (rad), dokud nejbližší jezdci nejsou .dMin m od vozů
const TLAK = { tau: 5, p0: 3, ven: (55 * Math.PI) / 180, dovnitr: (25 * Math.PI) / 180, dMin: 35, pasmo: 20 };
// m – nejmenší poloměr zatáčky čela, aby se kolona nepřekládala: ven (vnější jezdci stracenců jsou až 90 m od stopy),
// k hradbě (vnější jezdci na vnější straně zatáčky by jinak letěli), proud voje
const R_OTOC = { ven: 95, dovnitr: 80, proud: 65 };
// proud voje nevjede do stracenců: blíž než .plno m od nich jede souběžně s nimi, od .min m klusem (V_CEKA)
const ODSTUP = { min: 20, plno: 70 };
// tlak palby řídí čelo: rány do jezdců do .plno m za čelem plně, od .nic m vůbec (konec kolony jede, kudy jelo čelo)
const VAHA_CELA = { plno: 40, nic: 100 };
const STENA = 6, UHNI_STENA = 12;              // m – blíž k vozům nikdo nevjede; objíždění ležících k nim nestrčí blíž
const CELO_MIN = 20;                           // m – střed čela haufu se blíž k vozům stáčí ven
// salva na čelo voje: zastaví se přední řady do .hloubka m a do .sirka m od středu voje; vzpínají se a točí .t s (od–do),
// jedou nejvýš .v m/s, pak se přidají k proudu
const ZASTAV = { hloubka: 7, sirka: 15, t: [2.5, 5], v: 1.2 };
const ROZDEL = { posun: 20, delka: 80 };       // m – proudy objedou zastavené: posun ven a délka esíčka před nimi
// agenti: nejvyšší rychlost (m/s), zrychlení (m/s²), oprava místa (m/s), nejmenší rozestup jezdců a od ležícího koně /
// jezdce (m)
const AGENT = { v: 8.5, a: 4, oprava: 8, r: 1.6, kun: 1.7, jezdec: 1.3 };
const LEZICI = { kun: 1.7, jezdec: 1.3 };      // m – živý kůň nejblíž k ležícímu koni / jezdci
const NAVRAT = { str: 400, voj: 200 };         // m – stopa odtahu od boků (stracence vně, proudy blíž)
// ležící objíždějí (uhni): okraj = m volno kolem ležícího koně a jezdce, pokles = m, na které slábne uhnutí sousedů (víc
// než potřebné uhnutí, aby se pořadí v řadě nepřehodilo), pred / za = m před a za ležícím, kde se uhýbá a vrací,
// nabeh = s od pádu, než ho objíždějí naplno; v = m/s – rychleji (zhruba) se stranou neuhýbá: o víc metrů se uhýbá
// dřív a pozvolněji (pred, za, nabeh se prodlouží; daleko = m, dál se ležící neřeší; max = m, víc se neuhne); shluk = ležící blíž než .shluk.delka m po cestě, mezi kterými do strany
// není 2·okraj + .shluk.mezera volna (pohodlně se mezi nimi neprojede), jsou jeden shluk nejvýš .shluk.sirka m široký;
// ležící zabírá na cestě ±DELKA_LEZICIHO m
const OBJEZD_PADLYCH = { okraj: 1.6, pokles: 9, pred: 10, za: 6, nabeh: 1, v: 3, daleko: 40, max: 15,
  shluk: { delka: 10, sirka: 16, mezera: 2.5 } };
const DELKA_LEZICIHO = 3;
// palba: dosah (m), přebití (s, od–do) a pravděpodobnost zásahu jezdce (odhad); Martin 2026-12-14: houfnice už na 100 m
export const ZBRANE = {
  "ručnice": { dosah: DOSAH, prebiti: [35, 60] },
  "hákovnice": { dosah: DOSAH, prebiti: [55, 90] },
  "houfnice": { dosah: 100, prebiti: [100, 150], zasah: 0.4, broky: 4 },   // broky: každý jezdec do 4 m od cíle s pravděpodobností
};
// Martin 2026-12-27: ruční zbraně trefují jako ve Velkém vojsku proti Švýcarům (tazeni.js – ZASAH_RUCNICE): [m, šance]
const ZASAH_RUCNI = [[10, 0.9], [50, 0.5]];
const zasahRucni = (d) => { const [[a, p], [b, q]] = ZASAH_RUCNI; return p + (q - p) * Math.max(0, Math.min(1, (d - a) / (b - a))); };
// Martin 2026-12-27: turečtí jezdci s kuší střílejí na hradbu – cestou kolem ní, kdo je na dostřel, a když ostatní
// od zavřeného zadku odtáhnou, zůstanou a krouží v jednom kruhu kolem celé hradby: .kruh m od vozů (mimo dostřel
// ručnic, .pruh m široký) natahují kuši, po jednom najedou na .strel m, vystřelí a odjedou. Každý má .sipu šipek; kdo
// je vystřílí, odjíždí, a když jich v kruhu padne .prah nebo krouží .nejdel s, prchají všichni. „Ta turecká střelba
// nebude příliš účinná, protože naši se kryjí za vozy“ – většina šipek skončí ve vozech, .zasah z nich někoho za vozem
// srazí. .miri s – tak dlouho musí být jezdec z kruhu na dostřel, než na něj střelec ve voze zamíří
const KUSE = { typ: "jezdec_ZA_kuse_na_zadech", sipu: 16, strel: 36, kruh: 56, pruh: 14, v: 6.5, vNajezd: 8.3, vStrel: 5.5, nabiti: [18, 32], prvni: [18, 50], zasah: 0.02, pres: 0.2,
  prah: 0.3, nejdel: 240, miri: 6.8, vUtek: 7 };
// na proud, který kolem hradby cválá, trefí jen tolikrát tolik (víc padlých by si jezdci nestihli objet)
const ZASAH_CVAL = 0.5;
const DOSAH_MAX = Math.max(...Object.values(ZBRANE).map((w) => w.dosah));
// rozvolnění: f = 1 + ROZ·(1 − e^(−E/TAU)), E = s pod palbou; hloubka se rozestupuje víc než šířka, jezdci kličkují
const ROZ = 1.0, TAU = 45, POD_PALBOU = 8;
const NAHODA_MAX = 7;                          // m – kličkování jezdce při plném rozvolnění
const HLOUBKA_ROZ = 120;                       // m – do hloubky se rozestupuje jen tolik prvních metrů (konec dlouhé kolony
//                                                by jinak couval)
const ODDELENI = 150;                          // m – za esíčkem se půlky voje přestanou rozestupovat od středu voje
// pád: kůň se vzepne (zadní kopyta), pak padne na bok; jezdec spadne vedle něj na záda
const T_VZEP = 0.45, T_PAD = 0.8, VZEP = 0.4, PATA = -0.65, BOK_KONE = 0.32, ZADA = 0.17;

// vykreslení (Martin 2026-12-30: koně nesmějí přeskakovat): místo v koloně se mění i skokem (rozvolnění po kroku, nový
// ležící, sousedé), kůň na ně dojede se setrvačností – pružina .w (1/s), zrychlení nejvýš .a m/s², rychlost .v m/s, otočení
// .otoc rad/s; po delším skoku v čase než .skok s (a při přetáčení zpět) rovnou na místo; .pad s – padlý doklouže na své místo
const JIZDA = { w: 1.6, a: 7, v: V_MAX, otoc: 2.2, skok: 0.6, pad: 0.9 };

const plynule = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));

// --- cesta: lomená čára se zaoblenými rohy; poz(s) → [x, z, tx, tz] (bod a jednotková tečna), mimo cestu rovně dál ---
export class Cesta {
  constructor(body, polomery) {
    this.u = [];
    let d = 0, p = body[0];
    const pridej = (u) => { u.d0 = d; this.u.push(u); d += u.l; };
    const smer = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l, l]; };
    // poloměr rohu nejvýš takový, aby se oblouky vešly na úsečky (polovina úsečky na každý roh)
    const tecna = (i) => { if (i <= 0 || i >= body.length - 1) return 0; const [ax, az] = smer(body[i - 1], body[i]), [bx, bz] = smer(body[i], body[i + 1]); return Math.tan(Math.abs(Math.atan2(ax * bz - az * bx, ax * bx + az * bz)) / 2); };
    for (let i = 1; i < body.length; i++) {
      const b = body[i], c = body[i + 1], [ux, uz] = smer(p, b);
      if (!c) { pridej({ a: p, t: [ux, uz], l: Math.hypot(b[0] - p[0], b[1] - p[1]) }); break; }
      const [vx, vz, l2] = smer(b, c), fi = Math.atan2(ux * vz - uz * vx, ux * vx + uz * vz), sg = Math.sign(fi) || 1;
      const tg = tecna(i), zbytek1 = Math.hypot(b[0] - p[0], b[1] - p[1]);
      const R = Math.min(polomery[i - 1] ?? 60, zbytek1 / Math.max(tg, 1e-6), (l2 / 2) / Math.max(tg, 1e-6), l2 / Math.max(tg + tecna(i + 1), 1e-6));
      const tl = R * tg, e1 = [b[0] - ux * tl, b[1] - uz * tl], e2 = [b[0] + vx * tl, b[1] + vz * tl];
      pridej({ a: p, t: [ux, uz], l: Math.hypot(e1[0] - p[0], e1[1] - p[1]) });
      const st = [e1[0] - sg * uz * R, e1[1] + sg * ux * R];
      if (R * Math.abs(fi) > 1e-6) pridej({ st, R, sg, a0: Math.atan2(e1[1] - st[1], e1[0] - st[0]), l: R * Math.abs(fi) });
      p = e2;
    }
    this.delka = d;
    this.konec = this.poz(d);
  }
  poz(s) {
    const U = this.u;
    if (s <= 0) { const u = U[0]; return [u.a[0] + u.t[0] * s, u.a[1] + u.t[1] * s, u.t[0], u.t[1]]; }
    if (s >= this.delka && this.konec) { const k = this.konec, e = s - this.delka; return [k[0] + k[2] * e, k[1] + k[3] * e, k[2], k[3]]; }
    let lo = 0, hi = U.length - 1;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (U[m].d0 <= s) lo = m; else hi = m - 1; }
    const u = U[lo], l = s - u.d0;
    if (u.t) return [u.a[0] + u.t[0] * l, u.a[1] + u.t[1] * l, u.t[0], u.t[1]];
    const al = u.a0 + (u.sg * l) / u.R, c = Math.cos(al), sn = Math.sin(al);
    return [u.st[0] + u.R * c, u.st[1] + u.R * sn, -u.sg * sn, u.sg * c];
  }
}


// --- stopa: dráha, kterou čelo haufu skutečně projelo (bod po každém kroku); poz(s) → [x, z, tx, tz] jako Cesta, před
// začátkem a za koncem rovně dál. Tečna se po úseku prolíná ze směru předchozího úseku do jeho směru, aby se jezdci
// na lomech neotáčeli skokem (a nemění se, když přibude další bod).
class Stopa {
  constructor(x, z, dx, dz) { this.X = [x]; this.Z = [z]; this.S = [0]; this.D = []; this.d0 = [dx, dz]; }
  get delka() { return this.S[this.S.length - 1]; }
  pridej(x, z) {
    const n = this.X.length, l = Math.hypot(x - this.X[n - 1], z - this.Z[n - 1]);
    if (l < 1e-9) return;
    this.D.push([(x - this.X[n - 1]) / l, (z - this.Z[n - 1]) / l]);
    this.X.push(x); this.Z.push(z); this.S.push(this.S[n - 1] + l);
  }
  // zahodí stopu za s (bod v s zůstane jako poslední); nová pole – snímky stavu (přetáčení) drží ta stará
  orizni(s) {
    const [x, z] = this.poz(s);
    let n = this.S.length;
    while (n > 1 && this.S[n - 1] >= s - 1e-9) n--;
    this.X = this.X.slice(0, n); this.Z = this.Z.slice(0, n); this.S = this.S.slice(0, n); this.D = this.D.slice(0, n - 1);
    this.pridej(x, z);
  }
  poz(s) {
    const S = this.S, n = S.length;
    if (s <= 0 || n === 1) { const [dx, dz] = this.d0; return [this.X[0] + dx * s, this.Z[0] + dz * s, dx, dz]; }
    if (s >= S[n - 1]) { const [dx, dz] = this.D[n - 2], e = s - S[n - 1]; return [this.X[n - 1] + dx * e, this.Z[n - 1] + dz * e, dx, dz]; }
    let lo = 0, hi = n - 2;
    while (lo < hi) { const m = (lo + hi + 1) >> 1; if (S[m] <= s) lo = m; else hi = m - 1; }
    const u = (s - S[lo]) / (S[lo + 1] - S[lo]), a = this.D[lo - 1] || this.d0, b = this.D[lo];
    const tx = a[0] + (b[0] - a[0]) * u, tz = a[1] + (b[1] - a[1]) * u, l = Math.hypot(tx, tz) || 1;
    return [this.X[lo] + (this.X[lo + 1] - this.X[lo]) * u, this.Z[lo] + (this.Z[lo + 1] - this.Z[lo]) * u, tx / l, tz / l];
  }
  // nejbližší místo stopy k bodu (x, z) od úseku i0, za koncem nejvýš napred m → [s, stranou l, vzdálenost]
  najdi(x, z, i0 = 0, napred = 0) {
    let nej = Infinity, sN = 0, lN = 0;
    const n = this.D.length;
    for (let i = Math.max(0, i0); i < n; i++) {
      const [dx, dz] = this.D[i], ax = x - this.X[i], az = z - this.Z[i], L = this.S[i + 1] - this.S[i] + (i === n - 1 ? napred : 0);
      const u = Math.max(0, Math.min(L, ax * dx + az * dz)), ex = ax - dx * u, ez = az - dz * u, e = ex * ex + ez * ez;
      if (e < nej) { nej = e; sN = this.S[i] + u; lN = -ax * dz + az * dx; }
    }
    return [sN, lN, Math.sqrt(nej)];
  }
}

// --- nepřítel: šik 8000 jako ve scénách šiků, otočený čelem k hradbě, čelo na okraji terénu (xOkraj) ----------------
// Kusy jsou schované (k.skryt), dokud nevyjedou zpoza okraje. Jednotka nese oddil (voj / levé / pravé stracence).
export function postavNepritele(jezdci, xOkraj, seed = 1490) {
  const sik = sikPro(8000), st = postavSik(sik, jezdci, seed + 77);
  const r = rng(seed + 8000);
  const x0 = xOkraj;
  for (const j of st.jednotky) {
    j.nepritel = true;
    if (j.role === "korouhev") { j.znak = ZNAK_TURECKY || undefined; if (!ZNAK_TURECKY) j.barva = BARVA_TURECKA; }
    const jz = j.kusy.jezdec;
    if (jz.barvy !== null || !/J\d|Z1|Z4|Z6|Z7/.test(jz.typ)) jz.barvy = { kabat: KABAT_NEPRITELE[Math.floor(r() * 3)], nohavice: [0.22, 0.17, 0.13] };
    for (const k of Object.values(j.kusy)) {
      j.x0 = k.x; j.z0 = k.z;                  // poloha v šiku (čelo k +x), z ní místo v koloně
      k.x = x0 - k.x; k.z = -k.z; k.rot += Math.PI;   // otočený o 180°: čelo k −x, na okraji terénu
      k.px = k.x; k.pz = k.z; k.prot = k.rot; k.nep = true; k.skryt = true;
    }
  }
  return { kusy: st.kusy, jednotky: st.jednotky, x0 };
}

// --- útok ----------------------------------------------------------------------------------------------------------
// hradba = { x0, x1, z } (vnější líce: čelo, zadek, boky), zdroje = [{ zdroj, bod: [x, y, z], smer, od, vuz, strelec? }]
// (střílny vozů a houfnice; smer = natočení ven, od = odkdy stojí na místě – čas scénáře, vuz = index jednotky),
// okraj = x, kde před hradbou končí terén, tZadek = kdy je zavřený zadek hradby, vyska(x, z) = terén.
// Začátek útoku (tA, čas scénáře) se spočítá tak, aby stracence dorazily k zadku REZERVA_ZADKU s po jeho zavření:
// útok se předem projede (predbezne) – kdy jsou stracence za zadkem, záleží na palbě.
export class Utok {
  constructor(nep, hradba, zdroje, { okraj, tZadek, vyska = null, obranci = new Map() }) {
    this.nep = nep;
    this.H = hradba;
    this.zdroje = zdroje;
    this.okraj = okraj;
    this.vyska = vyska;
    this.obranci = obranci;                    // vůz (index jednotky) → lidé, kteří stojí za ním
    this.skupiny = this.postavSkupiny();
    this.kusinici = this.skupiny.flatMap((g) => g.jezdci.filter((q) => q.jezdec.typ === KUSE.typ).map((q) => [g, q]));
    for (const [, q] of this.kusinici) q.kuse = true;
    this.strilny = zdroje.filter((z) => z.zdroj === "ručnice");
    // zdroje zadku stojí nejpozději v tZadek, stracence jsou u nich až po něm – výsledek na tA nezávisí, stačí jeden
    // průchod (druhý, jen když se odhad netrefil)
    this.tA = tZadek + REZERVA_ZADKU - T_ODHAD;
    for (let i = 0; i < 4; i++) {
      const tA = tZadek + REZERVA_ZADKU - this.predbezne();
      if (Math.abs(tA - this.tA) < 1e-6) break;
      this.tA = tA;
    }
    this.delka = this.tOdtah + KUSE.nejdel + T_ZPET;
    this.kroky = this.popisKroku();
    this.restart();
  }
  // průběh útoku bez vykreslování (jen pevné kroky), dokud nejsou stracence za zadkem → s od začátku útoku
  predbezne() {
    this.restart();
    while (this.tZadekStr === null && this.tKrok < 3000) { this.tKrok += KROK; this.krok(this.tKrok); }
    return this.tZadekStr ?? 0;
  }

  // skupiny: dvě půlky voje a dvoje stracence; jezdec drží místo v šiku – hloubka d za čelem skupiny, stranou l
  // (vpravo od směru jízdy), poloha v šiku z postavSik (čelo k +x, vpravo +z). Čelo šiku vyjíždí z okraje terénu.
  postavSkupiny() {
    const voj = this.nep.jednotky.filter((j) => j.oddil === "voj");
    const zStred = (js) => js.reduce((a, j) => a + j.z0, 0) / js.length;
    const xCela = (js) => Math.max(...js.filter((j) => j.role !== "vudce").map((j) => j.x0));
    const skupiny = [];
    // stracence: v šiku vlevo (z < 0) jsou po otočení vpravo (+z)
    for (const [oddil, sg] of [["levé stracence", 1], ["pravé stracence", -1]]) {
      const js = this.nep.jednotky.filter((j) => j.oddil === oddil);
      skupiny.push({ jm: sg > 0 ? "strP" : "strL", oddil, sg, js, zc: zStred(js), xc: xCela(js) });
    }
    // voj ve dvou půlkách podle strany (po otočení), korouhevník a středový zástup střídavě. Martin 2026-12-14: na
    // příjezdu je to jeden voj (tři tělesa, ne čtyři) – půlky jedou vedle sebe a rozdělí se až objížděním čela po salvě
    const pul = [[], []];
    voj.forEach((j, i) => { const z = -j.z0; (z > 1e-6 || (Math.abs(z) <= 1e-6 && i % 2)) ? pul[1].push(j) : pul[0].push(j); });
    for (const [js, sg] of [[pul[1], 1], [pul[0], -1]]) skupiny.push({ jm: sg > 0 ? "vojP" : "vojL", oddil: "voj", sg, js, zc: zStred(js), xc: xCela(voj) });
    // místa v koloně
    for (const g of skupiny) {
      g.l0 = g.oddil === "voj" ? -g.zc : 0;    // střed voje (šev mezi půlkami) vůči středu půlky
      g.jezdci = g.js.map((j, i) => {
        const h = (i * 2654435761) >>> 0, n = (q) => (((h >>> q) & 1023) / 1023);
        return { j, kun: j.kusy.kun, jezdec: j.kusy.jezdec, d: g.xc - j.x0, l: j.z0 - g.zc,
          w1: 0.05 + 0.1 * n(0), w2: 0.04 + 0.09 * n(10), f1: 6.28 * n(5), f2: 6.28 * n(15), f3: 6.28 * n(20) };
      });
      // vnější strana je −sg·l (pro obě strany a celou cestu kolem hradby); lam = 0 u voje, 1 vně
      const nu = g.jezdci.map((q) => -g.sg * q.l), a = Math.min(...nu), b = Math.max(...nu);
      for (const q of g.jezdci) q.lam = (-g.sg * q.l - a) / Math.max(b - a, 1e-9);
      g.qVnitrni = g.jezdci.reduce((x, q) => (q.lam < x.lam ? q : x));
      g.hloubka = Math.max(...g.jezdci.map((q) => q.d));
      g.sirka = Math.max(...g.jezdci.map((q) => Math.abs(q.l) + Math.abs(g.l0))) * (1 + 0.6 * ROZ) + NAHODA_MAX +
        STRACH.max + (g.oddil === "voj" ? ROZDEL.posun : ROZJ.dovnitr);   // půlšířka rozvolněného (i s uhýbáním)
      // obvod šiku (stačí na vzdálenost od hradby): první a poslední řady a krajní jezdec v každé řadě
      const rady = new Map();
      for (const q of g.jezdci) { const k = Math.round(q.d * 2); if (!rady.has(k)) rady.set(k, []); rady.get(k).push(q); }
      const okraj = new Set(g.jezdci.filter((q) => q.d < 1 || q.d > g.hloubka - 4));
      for (const r of rady.values()) { r.sort((a, b) => a.l - b.l); okraj.add(r[0]); okraj.add(r[r.length - 1]); }
      g.okraj = [...okraj];
    }
    return skupiny;
  }

  popisKroku() {
    const t1 = this.tSpatri, t2 = this.tSalva, t3 = this.tZadekStr, t4 = this.tOdtah;
    return [
      { trvani: t1, popis: "Zatímco se zavírá zadek, zpoza okraje krajiny vyjede nepřítel – šik 8000 jezdců pod tureckou korouhví (voj 5000, dvoje stracence po 1500). Jede sevřeně klusem rovnou na čelo hradby." },
      { trvani: t2 - t1, popis: "Na kraji dostřelu stracence hradbu spatří a začnou se rozjíždět do stran: od voje se postupně vzdalují, jezdci u voje víc než ti vně, a kdo je pod palbou, uhýbá i se sousedy ještě víc – stracence se mačkají a rozpadají. Voj jede dál rovně na čelo." },
      { trvani: t3 - t2, popis: "Salva houfnic z čela (100 m) pobije a zastaví přední řady voje. Zadní řady se ženou dál a musí je objet zleva i zprava – tím se voj rozdělí na dva proudy, zastavení se k nim po chvíli přidají. Všichni objíždějí hradbu co nejblíž, aby byli co nejdřív u zadku; kde se po nich střílí, stáčejí se ven z dostřelu, kde je klid, zase se přiblíží." },
      { trvani: t4 - t3, popis: "Stracence chtějí vskočit v zadek – je už zavřený a střílí se po nich i odtud." },
      { trvani: this.delka - t4, popis: "Hradba je zavřená i vzadu – nepřátelé odtáhnou tryskem zpátky za okraj krajiny. Jezdci s kušemi ještě krouží kolem hradby a střílejí, lidé se kryjí za vozy; pak odjedou také." },
    ];
  }

  restart() {
    this.snimky ??= new Map();                 // krok → stav simulace po něm (přetáčení zpět; platí i po restartu)
    this.r = rng(4410);
    this.tKrok = 0;                            // poslední pevný krok (s od začátku útoku)
    this.tVyk = 0;                             // kdy byly naposledy spočítané polohy kusů
    this.udalosti = [];                        // čekající výstřely a zásahy { t, ... } podle času
    this.pocetRan = 0;
    this.agenti = [];                          // [skupina, jezdec] – jezdci voje, kteří jedou každý sám
    this.lezici = [];                          // padlí { q, kun: [x, z], jezdec: [x, z] }
    this.mrizLez = null;                       // mřížka ležících (odLezicich)
    this.tSpatri = this.tSalva = this.tZadekStr = null;
    this.tOdtah = Infinity;
    this.kruh = null;                          // { n, padlo, utek } – kruh kušiníků (od tOdtah)
    for (const p of this.padliObranci || []) this.vstanObrance(p);
    this.srazeni = new Set();                  // obránci, které už šipka srazí (i ta, co ještě letí)
    this.padliObranci = [];                    // [{ k, t, y }]
    this.krytT = undefined;                    // pokrytí dosahem nabitých zbraní se spočítá znovu
    for (const g of this.skupiny) {
      Object.assign(g, { E: 0, f: 1, palba: -Infinity, P: 0, prekazky: [], rozpeti: 0, registr: new Set(), sDel: Infinity,
        rezim: "pristup", tSp: Infinity, dCelo: Infinity, dStr: Infinity, body: null, iBod: 0, strach: new Set() });
      g.h = { x: this.okraj, z: -g.zc, dx: -1, dz: 0, v: V_KLUS };
      g.stopa = new Stopa(this.okraj, -g.zc, -1, 0);
      g.hs = [0];                              // dráha čela po stopě v časech k·KROK
      g.plan = { s_: (t) => this.sCela(g, t) };
      for (const q of g.jezdci) { delete q.cil; delete q.pad; delete q.kT; q.ag = null; q.zast = null; q.F0 = q.F1 = q.Fc = 0; if (q.kuse) { q.sipu = KUSE.sipu; q.nab = 0; } }
    }
    for (const z of this.zdroje) z.pripraven = z.od - this.tA;   // střílí, až vůz stojí (houfnice je na místě)
    for (const g of this.skupiny) this.posunCela(g, 0);
    // do začátku útoku schovaní na svém místě v koloně za okrajem terénu
    for (const g of this.skupiny) for (const q of g.jezdci) {
      const [x, z, rot] = this.misto(g, q, 0);
      for (const k of [q.kun, q.jezdec]) {
        k.px = x; k.pz = z; k.prot = rot; k.ujeto = 0; k.py = this.vyska ? this.vyska(x, z) : 0;
        k.skryt = true; k.stoji = false;
        delete k.padl; delete k.naklon; delete k.sklon; delete k.rana;
      }
    }
  }

  // dráha čela po stopě v čase t (s od začátku útoku)
  sCela(g, t) {
    const hs = g.hs, n = hs.length - 1, i = Math.floor(t / KROK);
    if (t <= 0) return V_KLUS * t;
    if (i >= n) return hs[n] + (n > 0 ? (hs[n] - hs[n - 1]) / KROK : V_KLUS) * (t - n * KROK);
    return hs[i] + (hs[i + 1] - hs[i]) * (t / KROK - i);
  }
  // vzdálenost bodu od vnějšího líce hradby (obdélník vozů)
  kHradbe(x, z) {
    const H = this.H;
    return Math.hypot(Math.max(H.x1 - x, 0, x - H.x0), Math.max(Math.abs(z) - H.z, 0));
  }
  // jednotková normála ven z hradby v bodě (x, z) – od nejbližšího místa líce
  normala(x, z) {
    const H = this.H, cx = Math.max(H.x1, Math.min(H.x0, x)), cz = Math.max(-H.z, Math.min(H.z, z)), l = Math.hypot(x - cx, z - cz);
    return l > 1e-6 ? [(x - cx) / l, (z - cz) / l] : [1, 0];
  }
  // bod (x, z) nejblíž STENA m od vozů – kdo by se k nim dostal blíž (kličky, objíždění ležících), zůstane u nich;
  // ven stěnou nejbližší k místu (rx, rz) venku (stopa čela, předchozí poloha), ať se nepřeskakuje mezi stěnami
  venOdVozu(x, z, rx, rz) {
    const H = this.H;
    if (this.kHradbe(x, z) >= STENA) return [x, z];
    const cx = Math.max(H.x1, Math.min(H.x0, rx)), cz = Math.max(-H.z, Math.min(H.z, rz));
    const roh = (cx === H.x0 || cx === H.x1) && Math.abs(cz) === H.z, vx = cx === H.x0 ? 1 : cx === H.x1 ? -1 : 0, vz = Math.abs(cz) === H.z ? Math.sign(cz) : 0;
    if (roh) {                                 // za rohem: od rohu ven, vedle rohu stěnou, u které je
      const dx = x - cx, dz = z - cz, l = Math.hypot(dx, dz);
      if (l > 1e-6 && dx * vx >= 0 && dz * vz >= 0) return [cx + (dx / l) * STENA, cz + (dz / l) * STENA];
      if (dx * vx < 0) return [x, vz > 0 ? Math.max(z, H.z + STENA) : Math.min(z, -H.z - STENA)];
      return [vx > 0 ? Math.max(x, H.x0 + STENA) : Math.min(x, H.x1 - STENA), z];
    }
    if (vx) return [vx > 0 ? Math.max(x, H.x0 + STENA) : Math.min(x, H.x1 - STENA), z];
    if (vz) return [x, vz > 0 ? Math.max(z, H.z + STENA) : Math.min(z, -H.z - STENA)];
    return [x, z];
  }

  // čelo haufu g z času T do T + KROK: příjezd rovně; objíždění – tečně k hradbě dozadu, bez palby k hradbě, pod palbou
  // ven (TLAK); proud voje za stracenci (ODSTUP); odtah po bodech NAVRAT. Zatáčí nejvýš po R_OTOC.
  posunCela(g, T) {
    const h = g.h, sg = g.sg, str = g.oddil !== "voj";
    if (T >= this.tOdtah && g.rezim !== "odtah") this.zacniOdtah(g);
    if (g.rezim === "pristup" && str && this.kHradbe(h.x, h.z) <= SPATRI) { g.rezim = "objezd"; g.tSp = T; this.tSpatri ??= T; }
    let cx = h.dx, cz = h.dz, v = V_KLUS, R = null;
    if (g.rezim === "objezd") {
      const [nx, nz] = this.normala(h.x, h.z), tx = -sg * nz, tz = sg * nx;
      const fi = Math.min(1, g.P / TLAK.p0), dC = g.dCelo === Infinity ? this.kHradbe(h.x, h.z) - 40 : g.dCelo;
      let a = fi * TLAK.ven - (1 - fi) * TLAK.dovnitr * plynule((dC - TLAK.dMin) / TLAK.pasmo);
      const blizko = plynule((CELO_MIN + 15 - this.kHradbe(h.x, h.z)) / 15);   // střed čela u vozů: ven
      if (blizko > 0) a = Math.max(a, TLAK.ven * blizko);
      v = str ? V_OBJEZD : V_PROUD;
      // proud nevjede do stracenců: blízko nich jede pomaleji souběžně s nimi (směr jejich stopy u něj), ne k vozům
      const k = str ? 1 : plynule((g.dStr - ODSTUP.min) / (ODSTUP.plno - ODSTUP.min));
      if (k < 1) a = Math.max(a, 0);
      cx = tx * Math.cos(a) + nx * Math.sin(a); cz = tz * Math.cos(a) + nz * Math.sin(a);
      if (!str) {
        R = R_OTOC.proud;
        v = V_CEKA + (v - V_CEKA) * k;
        if (k < 1) {
          // směr stopy stracenců u proudu – jen v jejich části od konce (za koncem už nejsou)
          const s = this.skupiny.find((x) => x.oddil !== "voj" && x.sg === sg), st = s.stopa, fd = 1 + (s.f - 1) * 0.8;
          const sK = this.sCela(s, T) - s.hloubka - Math.min(s.hloubka, HLOUBKA_ROZ) * (fd - 1) - NAHODA_MAX;
          let i0 = 0;
          while (i0 < st.S.length - 2 && st.S[i0 + 1] < sK) i0++;
          const [, , px, pz] = st.poz(Math.max(sK, st.najdi(h.x, h.z, i0)[0])), kn = Math.min(0, px * nx + pz * nz);
          const ux = px - kn * nx, uz = pz - kn * nz, w = (1 - k) * (1 - fi);   // k vozům ne; pod palbou ven z dostřelu
          cx = cx * (1 - w) + ux * w; cz = cz * (1 - w) + uz * w;
          const l = Math.hypot(cx, cz) || 1; cx /= l; cz /= l;
        }
      }
    } else if (g.rezim === "odtah") {
      v = V_ODTAH; R = str ? R_OTOC.ven : R_OTOC.proud;
      while (g.iBod < g.body.length - 1 && Math.hypot(g.body[g.iBod][0] - h.x, g.body[g.iBod][1] - h.z) < 80) g.iBod++;
      const W = g.body[g.iBod], l = Math.hypot(W[0] - h.x, W[1] - h.z) || 1;
      cx = (W[0] - h.x) / l; cz = (W[1] - h.z) / l;
    }
    let da = Math.atan2(h.dx * cz - h.dz * cx, h.dx * cx + h.dz * cz);
    R ??= sg * da < 0 ? R_OTOC.ven : R_OTOC.dovnitr;        // ven (−sg) je ostřejší zatáčka pro vnější jezdce
    const v1 = h.v + Math.max(-A_CELA * KROK, Math.min(A_CELA * KROK, v - h.v)), m = (Math.max(v1, 1) * KROK) / R;
    da = Math.max(-m, Math.min(m, da));
    const otoc = (u) => { const c = Math.cos(u), s = Math.sin(u), x = h.dx * c - h.dz * s; h.dz = h.dx * s + h.dz * c; h.dx = x; };
    otoc(da / 2);
    h.x += h.dx * v1 * KROK; h.z += h.dz * v1 * KROK; h.v = v1;
    otoc(da / 2);
    g.stopa.pridej(h.x, h.z);
    g.hs.push(g.stopa.delka);
    // ležící, ke kterým čelo právě dojelo, se objíždějí (pokud ještě nejsou na stopě)
    for (const L of this.lezici) if (!g.registr.has(L.q) && Math.hypot(L.kun[0] - h.x, L.kun[1] - h.z) < g.sirka + 40) this.pridejLeziciho(L.q, [g], 8);
  }
  // odtah: stracence od zadku napřed ven, pak podél boku daleko od hradby (NAVRAT) a za okraj; proudy blíž
  zacniOdtah(g) {
    const H = this.H, sg = g.sg, Z = H.z, h = g.h, N = sg * (Z + (g.oddil === "voj" ? NAVRAT.voj : NAVRAT.str));
    g.rezim = "odtah"; g.iBod = 0;
    g.body = g.oddil === "voj"
      ? [[h.x + 100, N], [H.x0 + 250, N], [this.okraj + 600, N - sg * 100]]
      : [...(h.x < H.x1 + 50 ? [[Math.min(h.x, H.x1) - 220, sg * (Z + 60)]] : []), [Math.min(h.x, H.x1) - 60, N], [H.x0 + 300, N], [this.okraj + 600, N - sg * 150]];
  }

  // salva na čelo voje (čas T, čela už jsou v T + KROK): přední řady uprostřed se zastaví, všichni živí jezdci voje
  // jedou dál každý sám (agenti) a stopy půlek se před zastavenými stočí ven (esíčko) – zadní řady je objedou
  rozdel(T) {
    this.tSalva = T;
    const r = this.r;
    for (const g of this.skupiny) if (g.oddil === "voj") for (const q of g.jezdci) {
      if (q.pad && q.pad.ts + 0.15 <= T) continue;      // už leží (podle zásahu, ne podle vykreslení)
      const [x0, z0, r0] = this.misto(g, q, T), [x1, z1, r1] = this.misto(g, q, T + KROK);
      q.ag = { t: T, x0, z0, r0, x1, z1, r1, vx: (x1 - x0) / KROK, vz: (z1 - z0) / KROK, e: Infinity, cx1: x1, cz1: z1 };
      this.agenti.push([g, q]);
      if (!q.cil && q.d < ZASTAV.hloubka && Math.abs(q.l - g.l0) < ZASTAV.sirka)
        q.zast = { t0: T, t1: T + ZASTAV.t[0] + r() * (ZASTAV.t[1] - ZASTAV.t[0]), hd: Math.atan2(q.ag.vz, q.ag.vx) + (r() - 0.5) * 1.2,
          v0: Math.hypot(q.ag.vx, q.ag.vz), w: 1.5 + r() * 1.5, f: r() * 6.28, sp: (r() < 0.5 ? -1 : 1) * (0.5 + r() * 0.6) };
    }
    for (const g of this.skupiny) if (g.oddil === "voj") {
      const sH = g.stopa.delka, sF = sH - ZASTAV.hloubka - 2 - ROZDEL.delka;
      this.esicko(g, sF, sH);
      g.sDel = sF; g.rezim = "objezd";
      g.prekazky = []; g.rozpeti = 0; g.registr = new Set();
      for (const L of this.lezici) this.pridejLeziciho(L.q, [g], 0);
    }
  }
  // stopa půlky voje od sF stočená ven o ROZDEL.posun na délce ROZDEL.delka, dál rovně až k čelu (dráha čela sH zůstane)
  esicko(g, sF, sH) {
    const st = g.stopa, [x0, z0, ax, az] = st.poz(sF), nx = g.sg * az, nz = -g.sg * ax, Y = ROZDEL.posun, L = ROZDEL.delka;
    const bod = (u) => { const y = Y * plynule(u / L); return [x0 + ax * u + nx * y, z0 + az * u + nz * y]; };
    st.orizni(sF);
    let u = 0, a = 0, [px, pz] = bod(0), posl = 0;
    const cil = sH - sF;
    while (a < cil - 1e-9) {
      const [qx, qz] = bod(u + 0.25), d = Math.hypot(qx - px, qz - pz);
      if (a + d >= cil) { const k = (cil - a) / d; px += (qx - px) * k; pz += (qz - pz) * k; u += 0.25 * k; a = cil; st.pridej(px, pz); break; }
      u += 0.25; a += d; px = qx; pz = qz;
      if (a - posl >= 2) { st.pridej(px, pz); posl = a; }
    }
    const w = u < L ? (6 * Y * (u / L) * (1 - u / L)) / L : 0, dx = ax + nx * w, dz = az + nz * w, l = Math.hypot(dx, dz);
    Object.assign(g.h, { x: px, z: pz, dx: dx / l, dz: dz / l });
    g.hs[g.hs.length - 1] = st.delka;
  }

  // agenti z T do T + KROK: zastavení se vzpínají a točí (pomalu, ne pozpátku), pak a ostatní jedou ke svému místu
  // v proudu (rychlost nejvýš AGENT.v, zrychlení AGENT.a), nejedou skrz sebe ani skrz ležící (rozestup). Kdo je na svém
  // místě, jede zase jako kolona.
  krokAgentu(T) {
    const A = this.agenti, K = KROK;
    for (const [g, q] of A) {
      const a = q.ag;
      a.x0 = a.x1; a.z0 = a.z1; a.r0 = a.r1; a.t = T;
      if (q.cil) { a.x1 = a.x0 + a.vx * K; a.z1 = a.z0 + a.vz * K; continue; }
      let dvx, dvz;
      const z = q.zast;
      if (a.kr) [dvx, dvz] = this.vKruhu(q, a, T);
      else if (z && T < z.t1) {
        const u = T - z.t0, vm = ZASTAV.v + Math.max(0, z.v0 - ZASTAV.v) * Math.exp(-u / 0.8), hd = z.hd + 0.5 * Math.sin(z.w * 0.5 * u + z.f);
        dvx = Math.cos(hd) * vm; dvz = Math.sin(hd) * vm;
      } else {
        const [cx, cz] = a.e === Infinity ? this.misto(g, q, T) : [a.cx1, a.cz1], [cx1, cz1] = this.misto(g, q, T + K);
        const ex = cx - a.x0, ez = cz - a.z0, e = Math.hypot(ex, ez), k = e > 1e-9 ? Math.min(1 / K, Math.sqrt((2 * AGENT.a) / e), AGENT.oprava / e) : 0;
        dvx = (cx1 - cx) / K + ex * k; dvz = (cz1 - cz) / K + ez * k;
        a.e = e; a.cx1 = cx1; a.cz1 = cz1;
      }
      const vd = Math.hypot(dvx, dvz);
      if (vd > AGENT.v) { dvx *= AGENT.v / vd; dvz *= AGENT.v / vd; }
      let ax = dvx - a.vx, az = dvz - a.vz;
      const am = Math.hypot(ax, az), lim = AGENT.a * K;
      if (am > lim) { ax *= lim / am; az *= lim / am; }
      a.vx += ax; a.vz += az;
      a.x1 = a.x0 + a.vx * K; a.z1 = a.z0 + a.vz * K;
    }
    this.rozestup();
    for (const [, q] of A) {
      const a = q.ag;
      [a.x1, a.z1] = this.venOdVozu(a.x1, a.z1, a.x0, a.z0);
      a.vx = (a.x1 - a.x0) / K; a.vz = (a.z1 - a.z0) / K;
      a.r1 = Math.hypot(a.vx, a.vz) > 0.4 ? Math.atan2(-a.vz, a.vx) : a.r0;
      if (q.zast && T + K >= q.zast.t1) q.zast = null;
      if (!a.kr && !q.zast && !q.cil && T > this.tSalva + 6 && a.e < 0.05 && Math.hypot(a.x1 - a.cx1, a.z1 - a.cz1) < 0.05) q.ag = null;
    }
    this.agenti = A.filter(([, q]) => q.ag && !(q.pad && q.pad.ts + 0.15 <= T + K));
  }
  // --- kruh kušiníků (KUSE) ---------------------------------------------------------------------------------------
  // od T krouží každý živý kušiník sám (agent s .kr); kdo ještě jede v koloně daleko, dojede do kruhu
  zacniKruh(T) {
    const r = this.r;
    let n = 0;
    for (const [g, q] of this.kusinici) {
      if (q.cil || q.sipu <= 0) continue;
      // (krokAgentu v tomtéž kroku začne z x1 – poloha v čase T)
      const [x1, z1, r1] = this.poloha(g, q, T), [xd, zd] = q.ag ? [x1 + q.ag.vx * KROK, z1 + q.ag.vz * KROK] : this.misto(g, q, T + KROK), x0 = x1, z0 = z1, r0 = r1;
      if (!q.ag) this.agenti.push([g, q]);
      q.zast = null;
      q.ag = { t: T, x0, z0, r0, x1, z1, r1, vx: (xd - x1) / KROK, vz: (zd - z1) / KROK, e: Infinity, cx1: x1, cz1: z1, kr: true, R: KUSE.kruh + r() * KUSE.pruh, najezd: false, ut: false, tBliz: Infinity };
      q.nab = Math.fround(Math.max(q.nab, T + KUSE.prvni[0] + r() * (KUSE.prvni[1] - KUSE.prvni[0])));
      n++;
    }
    // rozprostřou se po celém obvodu: každý má v kruhu své místo (.misto m po obvodu), za kterým přidá nebo zpomalí
    const A = this.agenti.filter(([, q]) => q.ag.kr).map(([, q]) => [q.ag, this.poObvodu(q.ag.x0, q.ag.z0)]).sort((a, b) => a[1] - b[1]), O = this.obvod();
    const posun = A.map(([, s], i) => s - (i * O) / A.length).sort((a, b) => a - b)[A.length >> 1] ?? 0;
    A.forEach(([a], i) => { a.misto = (i * O) / A.length + posun; });
    this.kruh = { n, padlo: 0, utek: false, od: T };
  }
  obvod() { const H = this.H; return 2 * (H.x0 - H.x1) + 4 * H.z; }
  // místo po obvodu hradby (m) ve směru kruhu – od předního rohu na straně −z
  poObvodu(x, z) {
    const H = this.H, L = H.x0 - H.x1, cx = Math.max(H.x1, Math.min(H.x0, x)), cz = Math.max(-H.z, Math.min(H.z, z)), dx = Math.abs(x - cx), dz = Math.abs(z - cz);
    if (dx >= dz) return cx === H.x0 ? cz + H.z : 2 * H.z + L + H.z - cz;
    return z > 0 ? 2 * H.z + H.x0 - cx : 4 * H.z + L + cx - H.x1;
  }
  // kam jede kušiník z kruhu (rychlost): podél hradby ve vzdálenosti R, při nájezdu na dostřel, na útěku k okraji
  vKruhu(q, a, T) {
    const H = this.H, x = a.x0, z = a.z0, d = this.kHradbe(x, z), [nx, nz] = this.normala(x, z), K = KUSE;
    a.tBliz = d < DOSAH ? Math.min(a.tBliz, T) : Infinity;
    if (!a.ut && (this.kruh.utek || q.sipu <= 0)) { a.ut = true; a.najezd = false; }
    if (a.ut) {
      const sg = z < 0 ? -1 : 1, bok = Math.abs(z) - H.z, B = 90 + 7 * (a.R - K.kruh);   // (každý prchá v jiné vzdálenosti od boku)
      let ux = 1, uz = 0;
      if (x < H.x1 && bok < 60) { ux = -0.25; uz = sg; }                         // za zadkem: napřed do strany
      else if (x < H.x0 + 60 && bok < B) { ux = 1; uz = sg * 0.7 * (1 - Math.max(0, bok) / B); }
      if (d < 40) { ux += nx; uz += nz; }
      const l = Math.hypot(ux, uz) || 1;
      return [(ux / l) * K.vUtek, (uz / l) * K.vUtek];
    }
    if (!a.najezd && T >= q.nab && Math.abs(d - a.R) < 12) a.najezd = true;
    const R = a.najezd ? K.strel - 3 : a.R, s = Math.max(-0.85, Math.min(0.85, (R - d) / 14)), c = Math.sqrt(1 - s * s);
    const v = d > 100 ? 8 : a.najezd ? (d < K.strel + 3 ? K.vStrel : K.vNajezd) : d < DOSAH ? K.vNajezd : this.vRozestupu(a, x, z, T);
    return [(-nz * c + nx * s) * v, (nx * c + nz * s) * v];
  }
  // rychlost v kruhu podle toho, o kolik je za svým místem
  vRozestupu(a, x, z, T) {
    const O = this.obvod(), e = a.misto + KUSE.v * (T - this.kruh.od) - this.poObvodu(x, z);
    return Math.max(4, Math.min(8.5, KUSE.v + 0.05 * (e - O * Math.round(e / O))));
  }
  // ostatní jezdci u hradby, dokud odtahují kolem kruhu: kušiníci do nich nevjedou
  kolony() {
    const T = this.tKrok, out = [];
    if (T > this.kruh.od + 150) return out;
    for (const g of this.skupiny) for (const q of g.jezdci) {
      if (q.cil || q.ag) continue;
      const [x, z] = this.misto(g, q, T + KROK);
      if (this.kHradbe(x, z) < 140) out.push([x, z]);
    }
    return out;
  }
  // kušiník q na (x, z) vystřelí na střílnu vozu poblíž; šipka skončí ve voze, nebo přeletí a málokdy někoho srazí
  vystrelKuse(q, x, z, T) {
    const r = this.r, S = this.strilny;
    let nej = Infinity, i = -1;
    for (let j = 0; j < S.length; j++) { const b = S[j].bod, d = (b[0] - x) ** 2 + (b[2] - z) ** 2; if (d < nej && S[j].od - this.tA <= T) { nej = d; i = j; } }
    if (i < 0) return;
    const c = S[i], bx = c.bod[0] + (r() - 0.5) * 3, bz = c.bod[2] + (r() - 0.5) * 3, D = Math.hypot(bx - x, bz - z), ts = T + r() * KROK * 0.9;
    const u = r(), zasah = u < KUSE.zasah, pres = u < KUSE.pres, kdo = r(), nab = r(), dal = r();
    q.sipu--;
    q.nab = Math.fround(T + KUSE.nabiti[0] + nab * (KUSE.nabiti[1] - KUSE.nabiti[0]));
    this.udalosti.push({ t: ts, sipka: { typ: q.jezdec.typ, s: q.jezdec.s, px: x, pz: z, py: this.vyska ? this.vyska(x, z) : 0, prot: Math.atan2(-(bz - z), bx - x), dolet: Math.max(5, D + (pres ? 3 + 7 * dal : -0.8)) } });
    if (!zasah) return;
    const lide = (this.obranci.get(c.vuz) || []).filter((k) => !this.srazeni.has(k));
    if (!lide.length) return;
    const k = lide[Math.floor(kdo * lide.length)];
    this.srazeni.add(k);
    this.udalosti.push({ t: ts + D / 45, obrance: k });
  }
  vstanObrance({ k, y }) { delete k.padl; delete k.rana; k.sklon = 0; k.stoji = true; k.py = y; }

  // agenti se od sebe odstrčí na AGENT.r, od ležících koní a jezdců (stojí) na AGENT.kun / .jezdec
  rozestup() {
    const A = this.agenti, n = A.length, C = 2;
    if (!n) return;
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const [, q] of A) { const a = q.ag; x0 = Math.min(x0, a.x1); x1 = Math.max(x1, a.x1); z0 = Math.min(z0, a.z1); z1 = Math.max(z1, a.z1); }
    x0 -= 4; z0 -= 4;
    const nx = Math.ceil((x1 - x0) / C) + 2, nz = Math.ceil((z1 - z0) / C) + 2;
    if (nx * nz > 4e6) return;
    const hlava = new Int32Array(nx * nz), dalsi = new Int32Array(n), lez = [];
    for (const L of this.lezici) for (const [p, r] of [[L.kun, AGENT.kun], [L.jezdec, AGENT.jezdec]])
      if (p[0] > x0 - 2 && p[0] < x1 + 2 && p[1] > z0 - 2 && p[1] < z1 + 2) lez.push([p[0], p[1], r]);
    if (this.kruh) for (const [x, z] of this.kolony()) if (x > x0 - 2 && x < x1 + 2 && z > z0 - 2 && z < z1 + 2) lez.push([x, z, AGENT.r]);
    for (let it = 0; it < 2; it++) {
      hlava.fill(-1);
      A.forEach(([, q], i) => { const a = q.ag, c = Math.floor((a.x1 - x0) / C) * nz + Math.floor((a.z1 - z0) / C); if (c >= 0 && c < hlava.length) { dalsi[i] = hlava[c]; hlava[c] = i; } else dalsi[i] = -1; });
      for (let i = 0; i < n; i++) {
        const a = A[i][1].ag, cx = Math.floor((a.x1 - x0) / C), cz = Math.floor((a.z1 - z0) / C);
        for (let p = -1; p <= 1; p++) for (let s = -1; s <= 1; s++) {
          if (cx + p < 0 || cx + p >= nx || cz + s < 0 || cz + s >= nz) continue;
          for (let j = hlava[(cx + p) * nz + cz + s]; j >= 0; j = dalsi[j]) {
            if (j <= i) continue;
            const b = A[j][1].ag, dx = b.x1 - a.x1, dz = b.z1 - a.z1, d = Math.hypot(dx, dz);
            if (d >= AGENT.r) continue;
            const k = d > 1e-6 ? (AGENT.r - d) / (2 * d) : 0, ux = d > 1e-6 ? dx * k : AGENT.r / 2, uz = d > 1e-6 ? dz * k : 0;
            a.x1 -= ux; a.z1 -= uz; b.x1 += ux; b.z1 += uz;
          }
        }
      }
      for (const [lx, lz, r] of lez) {
        const cx = Math.floor((lx - x0) / C), cz = Math.floor((lz - z0) / C);
        for (let p = -1; p <= 1; p++) for (let s = -1; s <= 1; s++) {
          if (cx + p < 0 || cx + p >= nx || cz + s < 0 || cz + s >= nz) continue;
          for (let j = hlava[(cx + p) * nz + cz + s]; j >= 0; j = dalsi[j]) {
            const b = A[j][1].ag, dx = b.x1 - lx, dz = b.z1 - lz, d = Math.hypot(dx, dz);
            if (d >= r || d < 1e-6) continue;
            b.x1 += (dx * (r - d)) / d; b.z1 += (dz * (r - d)) / d;
          }
        }
      }
    }
  }

  // buňky (POKRYTI m) v dosahu nabitých zbraní i s rezervou na pohyb jezdce (V_MAX · PREPOCET); počty se mění jen při
  // výstřelu a nabití zbraně → (x, z) → může tam být v dosahu nabité zbraně
  pokryti(T) {
    const H = this.H, C = POKRYTI, M = V_MAX * PREPOCET;
    if (!this.kryt) {
      const x0 = H.x1 - 400, z0 = -H.z - 400, nx = Math.ceil((H.x0 - H.x1 + 800) / C), nz = Math.ceil((2 * H.z + 800) / C);
      this.kryt = { x0, z0, nx, nz, n: new Int32Array(nx * nz) };
    }
    const K = this.kryt, zmen = (zd, o) => {
      const cx = Math.floor((zd.bod[0] - K.x0) / C), cz = Math.floor((zd.bod[2] - K.z0) / C), r = Math.ceil((ZBRANE[zd.zdroj].dosah + M) / C) + 1;
      for (let i = Math.max(0, cx - r); i <= Math.min(K.nx - 1, cx + r); i++) for (let j = Math.max(0, cz - r); j <= Math.min(K.nz - 1, cz + r); j++) K.n[i * K.nz + j] += o;
    };
    if (T === 0 || this.krytT === undefined || T < this.krytT) { K.n.fill(0); for (const zd of this.zdroje) zd.kryje = false; }
    this.krytT = T;
    for (const zd of this.zdroje) {
      const nabita = zd.pripraven <= T;
      if (nabita !== zd.kryje) { zmen(zd, nabita ? 1 : -1); zd.kryje = nabita; }
    }
    return (x, z) => {
      const i = Math.floor((x - K.x0) / C), j = Math.floor((z - K.z0) / C);
      return i < 0 || j < 0 || i >= K.nx || j >= K.nz || K.n[i * K.nz + j] > 0;
    };
  }
  // jak moc rána do jezdce q řídí čelo haufu (TLAK) – podle hloubky za čelem
  vahaCela(g, q) { return 1 - plynule((q.d * (1 + (g.f - 1) * 0.8) - VAHA_CELA.plno) / (VAHA_CELA.nic - VAHA_CELA.plno)); }
  // rozjíždění stracenců od voje (od tSp) → [uhnutí ven (m), jeho rychlost (m/s)]
  rozjezd(g, q, t) {
    if (t <= g.tSp) return [0, 0];
    const m = ROZJ.dovnitr * (1 - q.lam) + ROZJ.ven * q.lam, e = Math.exp(-(t - g.tSp) / ROZJ.tau);
    return [m * (1 - e), (m * e) / ROZJ.tau];
  }
  // uhnutí ze strachu v čase t (mezi kroky rovnoměrně)
  strach(q, t) { return q.F0 + (q.F1 - q.F0) * Math.max(0, Math.min(1, (t - this.tKrok) / KROK)); }
  // výstřel nebo zásah na jezdce q0 skupiny g: on a sousedé (v šiku) uhnou ven o nejvýš A m
  vystrasit(g, q0, A) {
    const S = STRACH;
    for (const q of g.jezdci) {
      const dd = (q.d - q0.d) / S.sd, dl = (q.l - q0.l) / S.sl, e = dd * dd + dl * dl;
      if (e > 9) continue;
      const c = Math.min(S.max, q.Fc + A * Math.exp(-e));
      if (c > q.Fc) { q.Fc = c; g.strach.add(q); }
    }
  }

  // místo jezdce q skupiny g v čase t (s od začátku útoku) → [x, z, natočení] – v koloně po stopě čela
  misto(g, q, t) {
    const f = g.f, fd = 1 + (f - 1) * 0.8, fl = 1 + (f - 1) * 0.6, a = ((f - 1) / ROZ) * NAHODA_MAX;
    const sf = this.sCela(g, t), s = sf - q.d - Math.min(q.d, HLOUBKA_ROZ) * (fd - 1) - a * Math.sin(q.w1 * t + q.f1);
    // do šířky se rozestupuje od středu svého tělesa – půlky voje, dokud jedou vedle sebe, od středu voje (ne do sebe),
    // za esíčkem pozvolna (ODDELENI m) od svého; stracence se rozjíždějí a pod palbou uhýbají ven (−sg)
    const l0 = g.l0 * plynule((g.sDel + ODDELENI - s) / ODDELENI), [U, dU] = this.rozjezd(g, q, t);
    const ln = l0 + (q.l - l0) * fl - g.sg * (U + this.strach(q, t));
    // ležící objede (posun dl), a dokud je u nich (w), nekličkuje
    let [dl, w] = g.prekazky.length ? this.uhni(g, q, s, ln, fl, a, t) : [0, 0];
    // kličky do strany; u voje jen ven, ať nevjedou přes šev do druhé půlky
    const kl = g.oddil === "voj" ? -g.sg * 0.5 * a * (1 + Math.sin(q.w2 * t + q.f2)) : a * Math.sin(q.w2 * t + q.f2);
    const [x, z, tx, tz] = g.stopa.poz(s);
    if (g.sg * dl > 0) {                       // k hradbě (+sg·l) uhne nejvýš tak, aby zůstal UHNI_STENA m od vozů
      const l1 = ln + (1 - w) * kl, k = this.kHradbe(x - tz * l1, z + tx * l1);
      dl = g.sg * Math.min(g.sg * dl, Math.max(0, k - UHNI_STENA));
    }
    const l = ln + dl + (1 - w) * kl;
    // natočení podle směru jízdy: po stopě a stranou (rozjíždění, uhýbání)
    const vl = -g.sg * (dU + (q.F1 - q.F0) / KROK), vh = Math.max(1, g.h.v), vx = tx * vh - tz * vl, vz = tz * vh + tx * vl;
    const [px, pz] = this.odLezicich(...this.venOdVozu(x - tz * l, z + tx * l, x, z), t);
    return [px, pz, Math.atan2(-vz, vx) + (1 - w) * ((f - 1) / ROZ) * 0.35 * Math.sin(q.w1 * 1.7 * t + q.f3)];
  }
  // bod (x, z) v čase t odsunutý od ležících (kůň LEZICI.kun, jezdec .jezdec m; nový ležící se odsouvá postupně) – kdo by
  // ležícího neobjel (objíždění uhni), sklouzne kolem něj
  odLezicich(x, z, t) {
    const M = this.mrizLez;
    if (!M) return [x, z];
    const ci = Math.floor((x - M.x0) / M.C), cj = Math.floor((z - M.z0) / M.C);
    for (let opak = 0; opak < 2; opak++) for (let i = ci - 1; i <= ci + 1; i++) for (let j = cj - 1; j <= cj + 1; j++) {
      if (i < 0 || j < 0 || i >= M.nx || j >= M.nz) continue;
      for (let k = M.hl[i * M.nz + j]; k >= 0; k = M.dal[k]) {
        const [bx, bz, r, ts] = M.b[k], R = r * plynule((t - ts - 0.3) / 1.2);
        if (R <= 0) continue;
        const dx = x - bx, dz = z - bz, d = Math.hypot(dx, dz);
        if (d >= R) continue;
        if (d < 1e-6) x += R; else { x = bx + (dx / d) * R; z = bz + (dz / d) * R; }
      }
    }
    return [x, z];
  }
  // vykreslená poloha jezdce q, jehož místo je v čase T v (x, z, rot): dojíždí na ně plynule (JIZDA), hledí po směru
  // jízdy; dt = čas od minulého vykreslení (null = rovnou na místo). Simulaci neovlivní.
  dojed(q, x, z, rot, dt) {
    let k = q.jz;
    if (dt === null || !k) return (q.jz = { x, z, rot, vx: 0, vz: 0, tx: x, tz: z, ux: 0, uz: 0, novy: true });
    if (!(dt > 0)) return k;
    let ux = (x - k.tx) / dt, uz = (z - k.tz) / dt;       // rychlost místa, vyhlazená (skoky místa ji nerozhodí)
    const u = Math.hypot(ux, uz), J = JIZDA;
    if (u > J.v) { ux *= J.v / u; uz *= J.v / u; }
    if (k.novy) { k.ux = k.vx = ux; k.uz = k.vz = uz; k.novy = false; }
    else { const e = 1 - Math.exp(-dt / 0.6); k.ux += (ux - k.ux) * e; k.uz += (uz - k.uz) * e; }
    const n = Math.ceil(dt / 0.1), h = dt / n, x0 = k.tx, z0 = k.tz;
    for (let i = 1; i <= n; i++) {
      const cx = x0 + ((x - x0) * i) / n, cz = z0 + ((z - z0) * i) / n;
      let ax = J.w * J.w * (cx - k.x) + 2 * J.w * (k.ux - k.vx), az = J.w * J.w * (cz - k.z) + 2 * J.w * (k.uz - k.vz);
      const a = Math.hypot(ax, az);
      if (a > J.a) { ax *= J.a / a; az *= J.a / a; }
      k.vx += ax * h; k.vz += az * h;
      const v = Math.hypot(k.vx, k.vz);
      if (v > J.v) { k.vx *= J.v / v; k.vz *= J.v / v; }
      k.x += k.vx * h; k.z += k.vz * h;
    }
    k.tx = x; k.tz = z;
    const uhel = (a) => Math.atan2(Math.sin(a), Math.cos(a)), v = Math.hypot(k.vx, k.vz);
    const cil = rot + uhel(Math.atan2(-k.vz, k.vx) - rot) * plynule((v - 1) / 2), d = uhel(cil - k.rot), m = J.otoc * dt;
    k.rot += Math.max(-m, Math.min(m, d * (1 - Math.exp(-dt / 0.25))));
    return k;
  }
  // místo jezdce v čase t – agent mezi dvěma kroky rovnoměrně, jinak v koloně
  poloha(g, q, t) {
    const A = q.ag;
    if (!A) return this.misto(g, q, t);
    const u = Math.max(0, Math.min(1, (t - A.t) / KROK)), dr = Math.atan2(Math.sin(A.r1 - A.r0), Math.cos(A.r1 - A.r0));
    return [A.x0 + (A.x1 - A.x0) * u, A.z0 + (A.z1 - A.z0) * u, A.r0 + dr * u];
  }
  // posun jezdce q stranou od ležících na cestě skupiny g: jezdec v místě s, stranou ln (bez kliček, šik rozvolněný
  // do šířky fl, kličky a m), v čase t → [dl, w]. Ležící blízko u sebe jsou jeden shluk (pridejLeziciho); každý ležící zabírá na
  // cestě úsek s0–s1 (± DELKA_LEZICIHO) a stranou lo–hi (± okraj). Hranice stran shluku je soubor šiku, který byl při
  // pádu prvního z nich přímo za jeho středem (K.lam, teď stranou h) – kdo je v šiku vpravo od něj, objede celý shluk
  // vpravo, ostatní vlevo; strana se nikdy nepřehodí, ani když se šik dál rozvolňuje. Každý shluk posouvá jezdce od své
  // hranice o P·e^(−|v|/L) na svou stranu (v = jezdec od hranice) – P tak velké, aby soubor na hranici minul všechny
  // ležící shluku, sousedé méně, pořadí v řadě zůstane (L > P); posuny od víc shluků se sčítají. Uhýbat začne .pred m
  // před ležícím a vrátí se .za m za ním, nový ležící přibude postupně (.nabeh s od pádu) – posun se mění plynule, o víc
  // metrů pozvolněji (.v). Kdo je u ležícího (w) – uhýbá nebo by ho na něj zanesly kličky –, nekličkuje.
  uhni(g, q, s, ln, fl, a, t) {
    const P = g.prekazky, O = OBJEZD_PADLYCH, D = DELKA_LEZICIHO, od = s - D - O.daleko - g.rozpeti;
    let lo = 0, hi = P.length;
    while (lo < hi) { const m = (lo + hi) >> 1; if (P[m].s0 < od) lo = m + 1; else hi = m; }
    let dl = 0, w = 0;
    for (let i = lo; i < P.length && P[i].s0 <= s + D + O.daleko; i++) {
      // strana podle místa v šiku (nepřehodí se), vzdálenost od hranice podle skutečné polohy jezdce qLam
      const K = P[i], Q = K.qLam, l0 = g.l0 * plynule((g.sDel + ODDELENI - K.s0) / ODDELENI);
      const h = l0 + (Q.l - l0) * fl - g.sg * (this.rozjezd(g, Q, t)[0] + this.strach(Q, t)), v = (q.l >= K.lam ? 1 : -1) * Math.abs(ln - h);
      let e = 0;
      for (const p of K.casti) {
        // o kolik uhnout, aby jezdec na hranici minul tohoto ležícího; čím víc, tím dřív a pozvolněji (nejvýš .v m/s)
        // (nejvýš .max m – pak .pred i .za zůstanou pod .daleko a uhnutí nezačne skokem)
        const kolik = Math.min(O.max, Math.max(0, v >= 0 ? p.hi + O.okraj - h : h - p.lo + O.okraj));
        // kličky (a m) by jezdce na ležícího zanesly, je-li od něj stranou blíž než okraj + a
        const blizko = plynule((O.okraj + a + 2 - Math.max(p.lo - ln, ln - p.hi, 0)) / 2);
        if (kolik <= 0 && blizko <= 0) continue;
        const pred = Math.max(O.pred, (kolik * V_OBJEZD) / O.v), za = Math.max(O.za, (kolik * V_OBJEZD) / O.v);
        const ws = s < p.s0 - D ? plynule((s - p.s0 + D + pred) / pred) : s > p.s1 + D ? plynule((p.s1 + D + za - s) / za) : 1;
        const wi = ws * plynule((t - p.ts) / Math.max(O.nabeh, kolik / O.v));
        if (wi <= 0) continue;
        w = Math.max(w, wi * Math.max(plynule(kolik / O.okraj), blizko));   // kličky tlumí plynule
        e = Math.max(e, wi * kolik);
      }
      if (e > 0) dl += (v >= 0 ? e : -e) * Math.exp(-Math.abs(v) / Math.max(O.pokles, 1.25 * e));
    }
    return [dl, w];
  }
  // padlý jezdec q (pad = q.pad) se stane překážkou na stopách skupin, kterým leží v cestě: kůň a jezdec vedle něj.
  // Na stopu, která k němu ještě nedojela, se přidá, až k němu dojede čelo (napred m před ním; posunCela). Přidá se do
  // shluku, jehož ležící jsou na cestě blízko a mezi nimi se do strany neprojede, pokud shluk nebude širší než
  // .shluk.sirka (padlí jedné rány jsou vždy jeden shluk). Je-li takových shluků víc, přidá se k nejstaršímu; shluky se
  // neslučují – jezdcům, kteří už objíždějí, by se přehodila strana.
  pridejLeziciho(q, skupiny = this.skupiny, napred = 0) {
    const p = q.pad, c = Math.cos(p.rot), sn = Math.sin(p.rot), O = OBJEZD_PADLYCH;
    const body = [[p.x, p.z], [p.x + p.dx * c + p.strana * p.dz * sn, p.z - p.dx * sn + p.strana * p.dz * c]];
    for (const g of skupiny) {
      if (g.registr.has(q)) continue;
      const st = g.stopa, i0 = napred ? Math.max(0, st.D.length - 40) : 0;
      const [a, b] = body.map(([x, z]) => st.najdi(x, z, i0, napred));
      if (Math.min(a[2], b[2]) > g.sirka + O.okraj || Math.abs(a[0] - b[0]) > 10) continue;
      g.registr.add(q);
      const cast = { s0: Math.min(a[0], b[0]), s1: Math.max(a[0], b[0]), lo: Math.min(a[1], b[1]), hi: Math.max(a[1], b[1]), ts: Math.max(p.ts, this.tKrok), rana: p.rana };
      const sirka = (K) => Math.max(cast.hi, ...K.casti.map((x) => x.hi)) - Math.min(cast.lo, ...K.casti.map((x) => x.lo));
      const blizko = (K) => K.casti.some((x) => x.rana === cast.rana) || (sirka(K) <= O.shluk.sirka && K.casti.some((x) =>
        x.s0 - cast.s1 < O.shluk.delka && cast.s0 - x.s1 < O.shluk.delka && x.lo - cast.hi < 2 * O.okraj + O.shluk.mezera &&
        cast.lo - x.hi < 2 * O.okraj + O.shluk.mezera));
      const P = g.prekazky, spojit = P.filter(blizko);
      let K;
      if (spojit.length) {
        K = spojit.reduce((a, b) => (a.ts0 <= b.ts0 ? a : b));          // k nejstaršímu blízkému (hranice stran zůstane)
        P.splice(P.indexOf(K), 1);
        K.casti.push(cast);
      } else {
        // hranice stran: jezdec (qLam), který je teď stranou nejblíž středu ležícího (i s rozjížděním a uhýbáním); kdo
        // je v šiku vpravo od něj (q.l), objede vpravo. Leží-li za vnitřním krajem haufu (u voje, u hradby), objedou ho
        // všichni zvenku – nikoho to nestrčí k vozům ani do druhé půlky voje
        const fl = 1 + (g.f - 1) * 0.6, l0 = g.l0 * plynule((g.sDel + ODDELENI - (cast.s0 + cast.s1) / 2) / ODDELENI), c0 = (cast.lo + cast.hi) / 2;
        const bok = (j) => l0 + (j.l - l0) * fl - g.sg * (this.rozjezd(g, j, p.ts)[0] + j.F1);
        let qLam = g.jezdci[0], nej = Infinity;
        for (const j of g.jezdci) { const e = Math.abs(bok(j) - c0); if (e < nej) { nej = e; qLam = j; } }
        K = g.sg * (c0 - bok(g.qVnitrni)) >= 0 ? { casti: [cast], ts0: cast.ts, lam: g.sg > 0 ? g.qVnitrni.l + 1 : g.qVnitrni.l - 1, qLam: g.qVnitrni }
          : { casti: [cast], ts0: cast.ts, lam: qLam.l, qLam };
      }
      K.s0 = Math.min(...K.casti.map((x) => x.s0)); K.s1 = Math.max(...K.casti.map((x) => x.s1));
      g.rozpeti = Math.max(g.rozpeti, K.s1 - K.s0);
      let i = P.length;
      while (i > 0 && P[i - 1].s0 > K.s0) i--;
      P.splice(i, 0, K);
    }
  }

  // pevný krok v čase T (s od začátku útoku): čela a agenti do T + KROK, uhýbání; kdo je blízko, palba, zásahy,
  // rozvolnění a tlak palby; salva na voj ho rozdělí
  krok(T) {
    for (const g of this.skupiny) this.posunCela(g, T);
    for (const g of this.skupiny) for (const q of g.strach) {
      q.F0 = q.F1;
      const m = STRACH.v * KROK;
      q.F1 += Math.max(-m, Math.min(m, q.Fc - q.F1));
      if (q.F0 === q.F1) g.strach.delete(q);
    }
    if (T >= this.tOdtah && !this.kruh) this.zacniKruh(T);
    if (this.agenti.length) this.krokAgentu(T);
    const r = this.r, kandidati = [];
    // úspora (na výsledku nic nemění, stejné při každé rychlosti přehrávání): poloha jezdce se počítá, jen když může být
    // u hradby a v dosahu nabité zbraně – podle poslední spočítané polohy (q.kT), nejvýš PREPOCET s staré, a rychlosti
    // V_MAX (pokryti: buňky v dosahu nabitých zbraní i s tím, kam se jezdec mezitím mohl dostat)
    const kryti = this.pokryti(T);
    const mozna = (q) => q.kT === undefined || (this.kHradbe(q.kx, q.kz) < DOSAH_MAX + 2 + V_MAX * (T - q.kT) &&
      (T - q.kT > PREPOCET || kryti(q.kx, q.kz)));
    const kde = (g, q) => {
      if (q.kT === T) return [q.kx, q.kz];
      const p = this.poloha(g, q, T); q.kx = p[0]; q.kz = p[1]; q.kT = T; return p;
    };
    const naMuske = new Set();                 // skupiny, po kterých se v tomto kroku střílí
    const obrys = new Map();                   // okraj haufu v čase T (řízení proudů)
    for (const g of this.skupiny) {
      // nejbližší jezdci k vozům (čelo haufu) – řízení čela; okraj stracenců – proudy do nich nevjedou, za zadkem
      let dC = Infinity;
      const body = [];
      // celý okraj stracenců, jen když je u nich proud voje nebo jsou u zadku
      const cely = g.oddil !== "voj" && (g.h.x < this.H.x1 + 400 || this.skupiny.some((v) => v.oddil === "voj" && v.sg === g.sg &&
        v.rezim === "objezd" && Math.hypot(v.h.x - g.h.x, v.h.z - g.h.z) < 700));
      if (g.rezim !== "pristup") for (const q of g.okraj) {
        if (q.cil || q.d >= (cely ? Infinity : g.oddil === "voj" ? 60 : 40)) continue;
        const [x, z] = kde(g, q), k = this.kHradbe(x, z);
        if (q.d < 40) dC = Math.min(dC, k);
        if (g.oddil !== "voj" || q.d < 60) body.push(x, z);
        if (g.oddil !== "voj" && x < this.H.x1 && this.tZadekStr === null) { this.tZadekStr = T; this.tOdtah = T + ZJISTI; }
      }
      obrys.set(g, body);
      Object.assign(g, { dCelo: dC, rany: 0 });
      // jezdci v dosahu nejdalší zbraně (houfnice): živí jezdci skupiny u hradby (na příjezdu je čelo vpředu)
      if (g.rezim === "pristup" && this.kHradbe(g.h.x, g.h.z) > DOSAH_MAX + 20) continue;
      for (const q of g.jezdci) {
        if (q.cil || q.j.role === "korouhev" || !mozna(q)) continue;
        const [x, z] = kde(g, q);
        if (this.kHradbe(x, z) < DOSAH_MAX) kandidati.push({ q, g, x, z });
      }
    }
    // kušiníci: z kruhu při nájezdu, ostatní cestou kolem hradby, jakmile jsou na dostřel a mají nataženo
    for (const { q, x, z } of kandidati) if (q.kuse && !q.ag?.kr && q.sipu > 0 && T >= q.nab && this.kHradbe(x, z) <= KUSE.strel) this.vystrelKuse(q, x, z, T);
    if (this.kruh) {
      const K = this.kruh;
      for (const [, q] of this.agenti) if (q.ag.kr && q.ag.najezd && !q.cil && this.kHradbe(q.ag.x0, q.ag.z0) <= KUSE.strel) { this.vystrelKuse(q, q.ag.x0, q.ag.z0, T); q.ag.najezd = false; }
      if (!K.utek && (K.padlo >= KUSE.prah * K.n || T > K.od + KUSE.nejdel)) { K.utek = true; K.tUtek = T; }
    }
    // proudy voje: vzdálenost čela od stracenců své strany
    for (const g of this.skupiny) if (g.oddil === "voj" && g.rezim === "objezd") {
      const a = obrys.get(g), b = obrys.get(this.skupiny.find((x) => x.oddil !== "voj" && x.sg === g.sg)), R = ODSTUP.plno + 5;
      const ram = (p) => { let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity; for (let i = 0; i < p.length; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); z0 = Math.min(z0, p[i + 1]); z1 = Math.max(z1, p[i + 1]); } return [x0, x1, z0, z1]; };
      const [ax0, ax1, az0, az1] = ram(a), [bx0, bx1, bz0, bz1] = ram(b);
      let nej = Infinity;
      if (Math.max(ax0 - bx1, bx0 - ax1, az0 - bz1, bz0 - az1) < R) for (let i = 0; i < a.length; i += 2) for (let j = 0; j < b.length; j += 2) {
        const dx = a[i] - b[j], dz = a[i + 1] - b[j + 1], d = dx * dx + dz * dz;
        if (d < nej) nej = d;
      }
      nej = Math.sqrt(nej);
      g.dStr = nej;
    }
    // pod palbou je hauf, po kterém se střílelo v posledních POD_PALBOU s – tak dlouho se rozvolňuje; rány (výstřely
    // i zásahy) tlačí čelo ven z dostřelu (TLAK)
    const rozvolni = () => {
      for (const g of this.skupiny) {
        if (naMuske.has(g)) g.palba = T;
        if (T - g.palba <= POD_PALBOU) g.E += KROK;
        g.f = 1 + ROZ * (1 - Math.exp(-g.E / TAU));
        g.P = g.P * Math.exp(-KROK / TLAK.tau) + g.rany;
      }
    };
    if (!kandidati.length) { this.udalosti.sort((a, b) => a.t - b.t); rozvolni(); return; }
    // mřížka kandidátů (buňky pokrytí, POKRYTI m); obdélník kolem nich (zdroje dál než DOSAH nestřílí)
    const K = this.kryt, C = POKRYTI, hl = (this.hlKand ??= new Int32Array(K.nx * K.nz).fill(-1)), dal = new Int32Array(kandidati.length), dotcene = [];
    let bx0 = Infinity, bx1 = -Infinity, bz0 = Infinity, bz1 = -Infinity;
    const poc = (this.pocKand ??= new Int32Array(K.nx * K.nz)), W = K.nz + 1, S = (this.satKand ??= new Int32Array((K.nx + 1) * W));
    kandidati.forEach((c, i) => {
      const k = Math.floor((c.x - K.x0) / C) * K.nz + Math.floor((c.z - K.z0) / C);
      if (hl[k] < 0) dotcene.push(k);
      dal[i] = hl[k]; hl[k] = i; poc[k]++;
      bx0 = Math.min(bx0, c.x); bx1 = Math.max(bx1, c.x); bz0 = Math.min(bz0, c.z); bz1 = Math.max(bz1, c.z);
    });
    // součty kandidátů po obdélnících buněk – zdroj bez kandidátů v dosahu se přeskočí hned
    for (let i = 0; i < K.nx; i++) { let rad = 0; for (let j = 0; j < K.nz; j++) { rad += poc[i * K.nz + j]; S[(i + 1) * W + j + 1] = S[i * W + j + 1] + rad; } }
    const nekdo = (x, z, D) => {
      const cx = Math.floor((x - K.x0) / C), cz = Math.floor((z - K.z0) / C), n = Math.ceil(D / C);
      const a0 = Math.max(0, cx - n), a1 = Math.min(K.nx - 1, cx + n), b0 = Math.max(0, cz - n), b1 = Math.min(K.nz - 1, cz + n);
      return a0 <= a1 && b0 <= b1 && S[(a1 + 1) * W + b1 + 1] - S[a0 * W + b1 + 1] - S[(a1 + 1) * W + b0] + S[a0 * W + b0] > 0;
    };
    const vDosahu = (x, z, D) => {
      const out = [], cx = Math.floor((x - K.x0) / C), cz = Math.floor((z - K.z0) / C), n = Math.ceil(D / C);
      for (let a = Math.max(0, cx - n); a <= Math.min(K.nx - 1, cx + n); a++) for (let b = Math.max(0, cz - n); b <= Math.min(K.nz - 1, cz + n); b++)
        for (let i = hl[a * K.nz + b]; i >= 0; i = dal[i]) { const c = kandidati[i]; if (!c.q.cil && !(D === DOSAH && c.q.ag?.kr && T - c.q.ag.tBliz < KUSE.miri) && Math.hypot(c.x - x, c.z - z) < D) out.push(c); }
      return out;
    };
    let salva = false;
    for (const zd of this.zdroje) {
      if (zd.pripraven > T) continue;
      const [x, , z] = zd.bod, w = ZBRANE[zd.zdroj], D = w.dosah;
      if (x < bx0 - D || x > bx1 + D || z < bz0 - D || z > bz1 + D || !nekdo(x, z, D)) continue;
      const v = vDosahu(zd.bod[0], zd.bod[2], D);
      if (!v.length) continue;
      const cil = v[Math.floor(r() * v.length)], ts = T + r() * KROK, rana = ++this.pocetRan;
      naMuske.add(cil.g); cil.g.rany += this.vahaCela(cil.g, cil.q);
      if (zd.zdroj === "houfnice" && cil.g.oddil === "voj" && this.tSalva === null) salva = true;
      zd.pripraven = ts + w.prebiti[0] + r() * (w.prebiti[1] - w.prebiti[0]);
      this.udalosti.push({ t: ts, vystrel: { bod: zd.bod, smer: zd.smer, zdroj: zd.zdroj, vuz: zd.vuz, strelec: zd.strelec, cil: cil.q.kun, vzdalenost: Math.hypot(cil.x - zd.bod[0], cil.z - zd.bod[2]), rana } });
      this.vystrasit(cil.g, cil.q, STRACH.vystrel);
      const zasazeni = [];
      if (w.broky) { for (const c of vDosahu(cil.x, cil.z, 4)) if (zasazeni.length < 3 && r() < w.zasah) zasazeni.push(c); }
      else if (r() < zasahRucni(Math.hypot(cil.x - x, cil.z - z)) * (cil.q.ag?.kr ? 1 : ZASAH_CVAL)) zasazeni.push(cil);
      // zásah: jezdec padne o chvilku později; všechno náhodné se určí hned (stejně při každé rychlosti přehrávání)
      for (const c of zasazeni) {
        c.q.cil = true; if (c.q.ag?.kr && !c.q.ag.ut) this.kruh.padlo++; c.g.rany += this.vahaCela(c.g, c.q);
        this.vystrasit(c.g, c.q, STRACH.zasah);
        this.pripravPad(c, ts + 0.15, rana);
        this.udalosti.push({ t: ts + 0.15, zasah: c.q });
      }
    }
    for (const k of dotcene) { hl[k] = -1; poc[k] = 0; }
    this.udalosti.sort((a, b) => a.t - b.t);
    rozvolni();
    if (salva) this.rozdel(T);
  }

  // stav v čase scénáře t; výstřely (k dýmu) přidá do vystrely. Čas může jít i zpátky (přetáčení, Martin 2026-12-18):
  // obnoví se poslední snímek stavu do T a kroky se dopočítají
  update(t, vystrely) {
    const T = t - this.tA;
    let zpet = false;
    if (T < this.tKrok - 1e-9 || (T < 0 && this.tVyk > 0)) { this.obnovDo(T); zpet = true; }
    if (T < 0) return;
    while (this.tKrok + KROK <= T + 1e-9) {
      this.tKrok += KROK;
      this.krok(this.tKrok);
      const n = Math.round(this.tKrok / KROK);
      if (n % SNIMEK_KROKU === 0 && !this.snimky.has(n)) this.snimky.set(n, this.ulozStav());
    }
    while (this.udalosti.length && this.udalosti[0].t <= T) {
      const u = this.udalosti.shift();
      if (u.vystrel) vystrely.push({ ...u.vystrel, t: this.tA + u.t });
      else if (u.sipka) vystrely.push({ ...u.sipka, t: this.tA + u.t });
      else if (u.obrance) { const k = u.obrance; this.padliObranci.push({ k, t: u.t, y: k.py }); k.padl = this.tA + u.t; k.stoji = true; }
      else { u.zasah.kun.padl = u.zasah.jezdec.padl = this.tA + u.t; u.zasah.kun.rana = u.zasah.jezdec.rana = u.zasah.pad.rana; }
    }
    const vy = this.vyska, dT = T - this.tVyk, dt = !zpet && this.tVyk > 0 && dT >= 0 && dT <= JIZDA.skok ? dT : null;   // (dojed)
    for (const p of this.padliObranci) { const e = plynule((T - p.t) / T_PAD); p.k.sklon = (Math.PI / 2) * e; p.k.py = p.y + ZADA * e; }
    for (const g of this.skupiny) for (const q of g.jezdci) {
      const kun = q.kun, jz = q.jezdec;
      if (kun.padl !== undefined) { this.pad(q, T, dt === null); continue; }
      let { x, z, rot } = this.dojed(q, ...this.poloha(g, q, T), dt), b = 0;
      const zs = q.zast;
      if (zs) {                                // zastavený po salvě se točí a vzpíná, ke konci stání to dozní
        const u = T - zs.t0, k = plynule(u / 0.4) * (1 - plynule((u - (zs.t1 - zs.t0) + 1.3) / 0.8));
        rot += k * zs.sp * Math.sin(zs.w * u + zs.f);
        b = k * VZEP * Math.max(0, Math.sin(zs.w * 1.3 * u + zs.f)) ** 2;
      }
      const d = Math.hypot(x - kun.px, z - kun.pz) * (kun.skryt ? 0 : 1);
      const skryt = x > this.okraj;           // za okrajem terénu (před vyjetím a po odjezdu) není vidět
      kun.px = jz.px = x; kun.pz = jz.pz = z; kun.prot = jz.prot = rot;
      kun.py = jz.py = (vy ? vy(x, z) : 0) - PATA * Math.sin(b);
      if (b || kun.sklon) kun.sklon = jz.sklon = b;
      kun.ujeto += d; jz.ujeto += d;
      kun.skryt = jz.skryt = skryt;
    }
    this.tVyk = T;
  }

  // --- přetáčení zpět (Martin 2026-12-18): snímek stavu simulace po každých SNIMEK_KROKU krocích (deterministické,
  // platí i po restartu). Kdo přidá do simulace nový stav (pole Utoku, skupiny g nebo jezdce q, který se mění během
  // útoku), musí ho přidat i sem – overit_rewind.mjs porovnává stav po přetočení se stavem po přehrávání dopředu.
  // Úspornost: stopa a dráhy čel přibývají jen na konci (stačí délka), uhýbání jezdců (F0, F1, Fc) se ukládá jen jako
  // změny proti předchozímu snímku (celé po FULL snímcích); poslední spočítaná poloha jezdců (kT, kx, kz) se neukládá –
  // je to jen úspora hledání cílů (mozna), po obnově se polohy jednou spočítají všem.
  get zpet() { return true; }
  ulozStav() {
    const Q = (this._Q ??= this.skupiny.flatMap((g) => g.jezdci)), n = Q.length, FULL = 16;
    const F = new Float64Array(3 * n);
    Q.forEach((q, i) => { F[3 * i] = q.F0; F[3 * i + 1] = q.F1; F[3 * i + 2] = q.Fc; });
    const zrc = this._zrcadloF, cislo = Math.round(this.tKrok / KROK);
    let uh;
    if (!zrc || ++this._odCelych >= FULL) { uh = { cele: F }; this._odCelych = 0; }
    else {
      const zm = [];
      for (let i = 0; i < 3 * n; i++) if (!Object.is(F[i], zrc.F[i])) zm.push(i, F[i]);
      uh = { pred: zrc.cislo, zmeny: Float64Array.from(zm) };
    }
    this._zrcadloF = { F, cislo };
    const zas = [], ag = [], zast = [];
    for (const q of Q) {
      if (q.cil) zas.push([q, q.pad, q.kun.padl, q.kun.rana]);
      if (q.ag) ag.push([q, { ...q.ag }]);       // ag se mění na místě – kopie
      if (q.zast) zast.push([q, q.zast]);
    }
    return {
      tKrok: this.tKrok, tVyk: this.tVyk, r: this.r.stav(), pocetRan: this.pocetRan, udalosti: this.udalosti.slice(), agenti: this.agenti.slice(),
      lezici: this.lezici.length, mriz: this.mrizLez ? this.mrizLez.b.length : -1, uh, zas, ag, zast,
      sipu: Uint8Array.from(this.kusinici, ([, q]) => q.sipu), nab: Float32Array.from(this.kusinici, ([, q]) => q.nab),
      kruh: this.kruh && { ...this.kruh }, srazeni: [...this.srazeni], padliObranci: this.padliObranci.length,
      casy: [this.tSpatri, this.tSalva, this.tZadekStr, this.tOdtah], zdroje: this.zdroje.map((z) => z.pripraven),
      skupiny: this.skupiny.map((g) => ({
        E: g.E, f: g.f, palba: g.palba, P: g.P, rozpeti: g.rozpeti, sDel: g.sDel, rezim: g.rezim, tSp: g.tSp, dCelo: g.dCelo, dStr: g.dStr,
        body: g.body, iBod: g.iBod, h: { ...g.h }, hs: g.hs, nhs: g.hs.length, registr: new Set(g.registr), strach: new Set(g.strach),
        prekazky: g.prekazky.map((K) => ({ ...K, casti: K.casti.slice() })),
        stopa: { X: g.stopa.X, Z: g.stopa.Z, S: g.stopa.S, D: g.stopa.D, n: g.stopa.X.length } })),
    };
  }
  // uhýbání jezdců ve snímku (od posledních celých přes změny)
  uhybaniVe(s) {
    const retez = [];
    while (!s.uh.cele) { retez.push(s.uh.zmeny); s = this.snimky.get(s.uh.pred); }
    const F = s.uh.cele.slice();
    for (let j = retez.length - 1; j >= 0; j--) { const z = retez[j]; for (let i = 0; i < z.length; i += 2) F[z[i]] = z[i + 1]; }
    return F;
  }
  // stav po posledním snímku do času T (s od začátku útoku); před prvním snímkem jako na začátku
  obnovDo(T) {
    let n = Math.floor((T + 1e-9) / KROK);
    n -= n % SNIMEK_KROKU;
    while (n > 0 && !this.snimky.has(n)) n -= SNIMEK_KROKU;
    const s = n > 0 ? this.snimky.get(n) : null;
    if (!s) { this.restart(); return; }
    const Q = (this._Q ??= this.skupiny.flatMap((g) => g.jezdci)), F = this.uhybaniVe(s);
    const vstan = (k) => { delete k.padl; delete k.rana; delete k.naklon; delete k.sklon; k.stoji = false; };
    const zas = new Map(s.zas.map((x) => [x[0], x])), ag = new Map(s.ag), zast = new Map(s.zast);
    Q.forEach((q, i) => {
      const z = zas.get(q);
      if (z) {
        q.cil = true; q.pad = z[1];
        for (const k of [q.kun, q.jezdec]) { if (z[2] === undefined) vstan(k); else { k.padl = z[2]; k.rana = z[3]; } }
      } else if (q.cil) { delete q.cil; delete q.pad; vstan(q.kun); vstan(q.jezdec); }
      const a = ag.get(q);
      q.ag = a ? { ...a } : null;
      q.zast = zast.get(q) ?? null;
      q.F0 = F[3 * i]; q.F1 = F[3 * i + 1]; q.Fc = F[3 * i + 2];
      delete q.kT;                             // poloha z pozdějška – v dalším kroku se spočítá znovu (mozna)
    });
    Object.assign(this, { tKrok: s.tKrok, tVyk: s.tVyk, pocetRan: s.pocetRan, udalosti: s.udalosti.slice(), agenti: s.agenti.slice() });
    [this.tSpatri, this.tSalva, this.tZadekStr, this.tOdtah] = s.casy;
    this.r.nastav(s.r);
    this.kusinici.forEach(([, q], i) => { q.sipu = s.sipu[i]; q.nab = s.nab[i]; });
    this.kruh = s.kruh && { ...s.kruh };
    this.srazeni = new Set(s.srazeni);
    for (const p of this.padliObranci.splice(s.padliObranci)) this.vstanObrance(p);
    this.lezici.length = s.lezici;
    const M = this.mrizLez;
    if (s.mriz < 0) this.mrizLez = null;
    else if (M) {                              // mřížka ležících: jen prvních s.mriz bodů, seznamy v buňkách znovu
      M.b.length = M.dal.length = s.mriz;
      M.hl.fill(-1);
      M.b.forEach(([bx, bz], k) => { const c = Math.floor((bx - M.x0) / M.C) * M.nz + Math.floor((bz - M.z0) / M.C); M.dal[k] = M.hl[c]; M.hl[c] = k; });
    }
    this.zdroje.forEach((z, i) => { z.pripraven = s.zdroje[i]; });
    this.krytT = undefined;                    // pokrytí dosahem nabitých zbraní se spočítá znovu
    this.skupiny.forEach((g, i) => {
      const x = s.skupiny[i], st = g.stopa, m = x.stopa.n;
      Object.assign(g, { E: x.E, f: x.f, palba: x.palba, P: x.P, rozpeti: x.rozpeti, sDel: x.sDel, rezim: x.rezim, tSp: x.tSp, dCelo: x.dCelo,
        dStr: x.dStr, body: x.body, iBod: x.iBod, h: { ...x.h }, hs: x.hs.slice(0, x.nhs), registr: new Set(x.registr), strach: new Set(x.strach),
        prekazky: x.prekazky.map((K) => ({ ...K, casti: K.casti.slice() })) });
      st.X = x.stopa.X.slice(0, m); st.Z = x.stopa.Z.slice(0, m); st.S = x.stopa.S.slice(0, m); st.D = x.stopa.D.slice(0, m - 1);
    });
  }

  // zásah: jezdec padne v čase ts; místo pádu podle šiku v tom okamžiku
  pripravPad(c, ts, rana) {
    const q = c.q, [x, z, rot] = this.poloha(c.g, q, ts), r = this.r;
    q.pad = { ts, x, z, rot, rana, strana: r() < 0.5 ? 1 : -1, otoc: (r() - 0.5) * 0.5, dx: 1.1 + 0.6 * r(), dz: 2.5 + 0.4 * r() };
    const p = q.pad, cs = Math.cos(rot), sn = Math.sin(rot);
    const L = { q, kun: [x, z], jezdec: [x + p.dx * cs + p.strana * p.dz * sn, z - p.dx * sn + p.strana * p.dz * cs] };
    this.lezici.push(L);
    if (!this.mrizLez) {
      const H = this.H, C = 4, x0 = H.x1 - 300, z0 = -H.z - 300, nx = Math.ceil((H.x0 - H.x1 + 600) / C), nz = Math.ceil((2 * H.z + 600) / C);
      this.mrizLez = { C, x0, z0, nx, nz, hl: new Int32Array(nx * nz).fill(-1), dal: [], b: [] };
    }
    const M = this.mrizLez;
    for (const [bx, bz, r] of [[...L.kun, LEZICI.kun], [...L.jezdec, LEZICI.jezdec]]) {
      const i = Math.floor((bx - M.x0) / M.C), j = Math.floor((bz - M.z0) / M.C);
      if (i < 0 || j < 0 || i >= M.nx || j >= M.nz) continue;
      M.dal.push(M.hl[i * M.nz + j]); M.hl[i * M.nz + j] = M.b.length; M.b.push([bx, bz, r, ts]);
    }
    this.pridejLeziciho(q);
  }
  // kůň se vzepne a padne na bok, jezdec spadne vedle na záda (v čase T od začátku útoku)
  // (vykreslený kůň může být od svého místa kousek vedle – cestou k zemi na ně doklouže; hned = rovnou na místo)
  pad(q, T, hned) {
    const p = q.pad, u = T - p.ts, kun = q.kun, jz = q.jezdec, vy = this.vyska;
    const c = Math.cos(p.rot), s = Math.sin(p.rot);
    const svet = (lx, lz) => [p.x + lx * c + lz * s, p.z - lx * s + lz * c];
    const zem = vy ? vy(p.x, p.z) : 0;
    // vzepětí kolem zadních kopyt, pak pád na bok
    const b = u < T_VZEP ? VZEP * plynule(u / T_VZEP) : VZEP * (1 - plynule((u - T_VZEP) / T_PAD));
    const e = plynule((u - T_VZEP) / T_PAD);
    const [kx, kz] = svet(PATA * (1 - Math.cos(b)), 0);
    kun.px = kx; kun.pz = kz; kun.prot = p.rot; kun.py = zem - PATA * Math.sin(b) + BOK_KONE * e;
    kun.sklon = b; kun.naklon = p.strana * (Math.PI / 2) * e; kun.stoji = true; kun.skryt = false;
    // jezdec: při vzepětí v sedle, pak na záda vedle koně (za jeho hřbetem – nohy koně jsou na druhé straně)
    const [lx, lz] = svet(p.dx, p.strana * p.dz);
    jz.px = kx + (lx - kx) * e; jz.pz = kz + (lz - kz) * e;
    jz.prot = p.rot + p.otoc * e;
    jz.py = kun.py * (1 - e) + (zem + ZADA) * e - (u < T_VZEP ? 0 : BOK_KONE * e * (1 - e));
    jz.sklon = b + (Math.PI / 2 - b) * e; jz.naklon = 0; jz.stoji = true; jz.skryt = false;
    const k = q.jz, o = k && !hned ? 1 - plynule(u / JIZDA.pad) : 0;
    if (o > 0) {
      const ox = (k.x - p.x) * o, oz = (k.z - p.z) * o, or = Math.atan2(Math.sin(k.rot - p.rot), Math.cos(k.rot - p.rot)) * o;
      kun.px += ox; kun.pz += oz; kun.prot += or; jz.px += ox; jz.pz += oz; jz.prot += or;
    }
    if (u >= T_VZEP + T_PAD) { kun.sklon = 0; jz.sklon = Math.PI / 2; kun.naklon = p.strana * (Math.PI / 2); jz.py = zem + ZADA; kun.py = zem + BOK_KONE; }
  }
}
