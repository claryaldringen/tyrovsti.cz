// „Jiné šikování vuzuov“: tisíc vozů ve čtyřech řadách (krajní 300, prostřední 200 – „puoldruhéhokrát“), u každého
// vozu 16–22 lidí (jako ve Vlčkově Heerzugu). Martin 2026-12-13: napřed mechanika stavění hradby – koně jízdních
// zatím ve scéně nejsou; Martin 2026-12-16: osm korouhví na vozech, desátníci u krajních řad, haufci po stu za boky
// krajních řad a dva haufy na placu z lidí od placních vozů. Hradba se zavírá (Martin 2026-12-12, odvozeno z Vlčka): čela krajních řad se stočí k sobě
// a zavřou předek, posledních 50 vozů krajních řad „nazad ostavených k zavření“ zavře zadek. Vůz dojede se zápřahem,
// kam to jde, koně se vypřáhnou a na místo vůz dotlačí jeho lidé – vozy stojí korba ke korbě, kola se nepřekrývají.
// Prostřední řady se stejně zavřou do placu a koně od všech vozů se odvedou na plac – stojí v ohradě z vozů (Martin
// podle Heerlageru v Hausbuchu). Zadek placu zůstane otevřený, dokud jím koně neprojdou. Martin 2026-12-14: jakmile
// vůz stojí, jeho lidé stojí čelem ven, z každého krajního vozu vylezou dva střelci na vůz; ještě během zavírání zadku
// vyjede zpoza okraje terénu šik 8000 pod tureckou korouhví (utok.js) – z hradby se po něm střílí, do hradby se
// nedostane a odjede zpátky za okraj. Čistý JS.

import { rng, nahodnaSrst, SESTAVA, RYCHLOST, PALETA_KABAT, PALETA_NOHAVICE, NEPREBARVOVAT, vzoryHoufcu } from "../vlckuv-heerzug/vojsko.js";
import { CESKY } from "./texty.js";
import { USTI } from "./usti.js";
import { RUCNICE, ROZ, RAD } from "./pesi.js";
import { postavNepritele, Utok } from "./utok.js";
import { rozsahX } from "./okraj.js";
import { vyrobce } from "./rad.js";

const R = SESTAVA.rozestup;                               // 15 m na vůz na pochodu (jako Vlčkův Heerzug)
const LIDI = [16, 22];                                    // lidí u vozu (Martin: jako v Heerzugu)

// --- tvar hradby a placu ----------------------------------------------------------------------------------------
// Martin 2026-12-12: kola se nepřekrývají, jinak vozy natěsno – korba ke korbě. Dělový vůz má korbu ±2,4 m,
// proutěný ±2,025 m (po vnější okraj kol), půlšířka i s koly asi 1,4 m.
const KORBA = { delovy: 2.4, proutenny: 2.025 }, SIRKA = 1.4, SPARA = 0.05;
const R_KRAJ = 2 * KORBA.delovy + SPARA;
// Martin 2026-12-13: houfnice stojí v hradbě v mezeře mezi konci dvou vozů, ústím ven (Hausbuch, fol. 53r). Vlček:
// „napřed haufnic deset … nazad u vozuov haufnice čtyři … Na každém boce v krajních řadech … po čtyřech“; na
// pochodu jedou „vně vedle krajních vozuov“ s vlastními koňmi. Mezery rozložené rovnoměrně (odhad); číslo vozu
// hned za mezerou (od středu čela, od začátku boku, od středu zadku).
const MEZERA = 3.2;                                       // m – mezera mezi korbami (houfnice přes osy 2,73 m)
const HOUFNICE = { predek: [8, 16, 24, 32, 40], bok: [90, 130, 170, 210], zadek: [17, 33] };
const ULICKA_H = 8;                                       // m – houfnice jedou vně krajní řady
// Krajní řada má o 100 vozů víc než prostřední: 50 vpředu a 50 vzadu z každé strany zavře předek i zadek, takže
// krajní řady stojí 50 vozů (a dvě mezery pro houfnice zadku) od středu. Prostřední řady v třetinách (odhad).
const W2 = 50 * R_KRAJ + HOUFNICE.zadek.length * MEZERA;  // m – krajní řady od středu
const ZM = W2 / 3;                                        // m – prostřední řady od středu (odhad)
// řady táhnou rovnou v rozestupech, v jakých se hradba zavře (Martin 2026-12-12: nerozjíždět se)
export const RADY = [
  { jm: "krajní levá", z: -W2, vozu: 300, druh: "delovy", posun: 0 },
  { jm: "prostřední levá", z: -ZM, vozu: 200, druh: "proutenny", posun: 50 },
  { jm: "prostřední pravá", z: ZM, vozu: 200, druh: "proutenny", posun: 50 },
  { jm: "krajní pravá", z: W2, vozu: 300, druh: "delovy", posun: 0 },
];
const OBLOUK = 8;                                         // m – poloměr zatáčky v rohu
const XR = OBLOUK + 8;                                    // roh předku hradby (krajní čela v x = 0)
const S_POTAHEM = 10.5;                                   // m – kam vůz dojede se zápřahem (koně až k zádi vozu před ním)
// Martin 2026-12-12: v kroku jako pochod v „Haufech u vozů“, zapřažené vozy v pochodových rozestupech (R) a k vozu
// před sebou dojedou, až ten stojí; celé zavření trvá skoro hodinu, zrychlit jde tlačítkem
const V_JIZDA = RYCHLOST, V_KONE = RYCHLOST, V_TLAK = RYCHLOST; // m/s
const T_VYPREZ = 3, T_LIDE = 3;                           // s – vypřažení, přeskupení lidí
const T_STOJI = 6, T_HOTOVO = 10;
// Martin 2026-12-14: obrana – jakmile vůz stojí na svém místě, jeho lidé se otočí čelem ven z hradby (v obloucích rohů
// ven podle oblouku). Z hloučku každého vozu krajních řad odejdou dva střelci na vůz: dělový vůz má na podlaze korby
// (1,035 m nad zemí, ±0,96 m) uprostřed stěnu (líc 0,105 m od osy, ±2,025 m, výška 1,8 m) se dvěma střílnami
// (±1,35 m, 1,27 m nad podlahou) a uprostřed boudu na dělo (±0,863 m) se šikmými zavěšenými prkny a kulatými
// střílnami (±0,43 m, 0,83 m nad podlahou, 0,55 m od osy). Střelec stojí na vnitřní polovině podlahy u střílny ve
// stěně, čelem ven ke stěně, 0,6 m od osy – stěnou, prkny boudy ani hlavní ručnice stříškou neprojde (změřeno v modelu
// vuz_delovy.glb).
const VUZ = { podlaha: 1.035, strilna: [1.35, 1.27, 0.12], bouda: [0.43, 0.825, 0.6], strelec: 0.6, kraj: 0.96 };
const T_OTOC_VEN = 1.5, T_VYLEZ = 1.6;
const UHNI = { a: 2.3, b: 1.25, nabeh: 1 };              // m – kolem spřežení (půl délky + člověk, půl šířky + člověk), náběh
const TLAK_VZAD = 1.4;                                   // m – o kolik dozadu od středu vozu stojí lidé, kteří ho tlačí                    // s – otočení čelem ven, výstup na vůz
// Martin 2026-12-14: Turci vyjedou zpoza okraje terénu a zase za něj odjedou – krajina scény se proto s kamerou
// neposouvá (díly terénu kolem KRAJINA_X: x od −6400 do 1600, pochod i hradba na nich); okraj před hradbou je OKRAJ
const KRAJINA_X = -2400, OKRAJ = rozsahX(KRAJINA_X)[1];
const TELO = 5.3;                                         // m – střed spřežení před počátkem modelu (koně x 3,3–7,3)
const T_OTOC = 4;                                         // s – spřežení se otočí
const ROZ_TYMU = 6;                                       // m – spřežení za sebou v proudu na plac
const plynule = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const otoc = (a, b, u) => a + ((((b - a + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) - Math.PI) * plynule(u);
// dráha v rohu: po z = Z ke +x, v rohu xr oblouk o poloměru OBLOUK dovnitř (ke středu), pak rovně ke středu;
// s = 0 na začátku oblouku → [x, z, natočení]; sg = strana (+1 vpravo, −1 vlevo)
function naDraze(s, xr, Z, sg) {
  const r = OBLOUK, A = (Math.PI / 2) * r;
  if (s <= 0) return [xr - r + s, Z, 0];
  if (s < A) { const f = s / r; return [xr - r + r * Math.sin(f), Z - sg * r + sg * r * Math.cos(f), sg * f]; }
  return [xr, Z - sg * r - sg * (s - A), (sg * Math.PI) / 2];
}
// Martin 2026-12-14: zadní roh hradby zaoblený jako přední – oblouk zrcadlově k přednímu rohu, střed oblouku uvnitř
// hradby; s jako u naDraze (0 u boku, (π/2)·OBLOUK u zadku), natočení podél oblouku k zadku
function vZadnimRohu(s, xz, Z, sg) {
  const r = OBLOUK, f = Math.max(0, Math.min(s / r, Math.PI / 2));
  return [xz + r - r * Math.sin(f), Z - sg * r + sg * r * Math.cos(f), sg * (Math.PI - f)];
}
// bod v místních souřadnicích vozu (lx podél vozu, lz vpravo) na pozici [x, z, natočení] → [x, z]
const svetVozu = (p, lx, lz) => { const c = Math.cos(p[2]), s = Math.sin(p[2]); return [p[0] + lx * c + lz * s, p[1] - lx * s + lz * c]; };
// obdélník vozu (pul = půldélka korby i s půlkou spáry) a mezera mezi dvěma obdélníky (< 0 = v sobě)
const obd = ([x, z, th], pul) => ({ x, z, u: [Math.cos(th), -Math.sin(th)], v: [Math.sin(th), Math.cos(th)], a: pul, b: SIRKA });
function mezera(p, q) {
  let max = -Infinity;
  for (const n of [p.u, p.v, q.u, q.v]) {
    const d = Math.abs((q.x - p.x) * n[0] + (q.z - p.z) * n[1]);
    const rp = p.a * Math.abs(p.u[0] * n[0] + p.u[1] * n[1]) + p.b * Math.abs(p.v[0] * n[0] + p.v[1] * n[1]);
    const rq = q.a * Math.abs(q.u[0] * n[0] + q.u[1] * n[1]) + q.b * Math.abs(q.v[0] * n[0] + q.v[1] * n[1]);
    max = Math.max(max, d - rp - rq);
  }
  return max;
}
// kruh jedné řady: kde na dráze skončí vozy (od středu ven, natěsno i v oblouku) a roh zadku (zadní vozy těsně
// k poslednímu vozu boku); zadní vozy stojí jako přední, jen na dráze od rohu zadku. Před vozy v mezPred / mezZad
// zůstane mezera pro houfnici. Zaoblený zadní roh: vozy v oblouku zadku stojí zrcadlově k přednímu rohu.
function kruh(Z, korba, predni, zadni, xr, mezPred = [], mezZad = [], zaobleny = false) {
  const pul = korba + SPARA / 2, Rv = 2 * pul;
  const rozestav = (Z, n, mez) => {
    const s = [(Math.PI / 2) * OBLOUK + Z - OBLOUK - Rv / 2];   // čela obou stran se potkají uprostřed
    for (let i = 1; i < n; i++) {
      const p = obd(naDraze(s[i - 1], 0, Z, 1), pul);
      let x = s[i - 1] - Rv - (mez.includes(i) ? MEZERA : 0);
      while (mezera(obd(naDraze(x, 0, Z, 1), pul), p) < -1e-9) x -= 0.01;
      s.push(x);
    }
    return s;
  };
  const s = rozestav(Z, predni, mezPred), sz = rozestav(Z, zadni, mezZad);
  const bok = [1, 2, 3, 4].map((k) => obd([xr - OBLOUK + s[predni - k], Z, 0], pul));
  const naMiste = (s, roh) => (zaobleny && s < (Math.PI / 2) * OBLOUK ? vZadnimRohu : naDraze)(s, roh, Z, 1);
  const vSobe = (roh) => { for (let k = Math.max(0, zadni - 6); k < zadni; k++) { const q = obd(naMiste(sz[k], roh), pul); if (bok.some((b) => mezera(q, b) < -1e-9)) return true; } return false; };
  let xz = xr - OBLOUK + s[predni - 1] + 2;
  while (vSobe(xz)) xz -= 0.01;
  return { s, sz, xr, xz, R: Rv, predni, zadni };
}
const KRUH_K = kruh(W2, KORBA.delovy, 250, 50, XR, [...HOUFNICE.predek, ...HOUFNICE.bok], HOUFNICE.zadek, true), XZ = KRUH_K.xz;   // roh zadku hradby
// Martin 2026-12-12: plac leží uprostřed hradby – prostřední řady zastaví včas
// (Martin 2026-12-14: zadní rohy placu zaoblené jako u hradby)
const XRP = (XR + XZ - kruh(ZM, KORBA.proutenny, 180, 20, 0, [], [], true).xz) / 2;
const KRUH = { krajni: KRUH_K, prostredni: kruh(ZM, KORBA.proutenny, 180, 20, XRP, [], [], true) };
const XZP = KRUH.prostredni.xz;                           // roh předku a zadku placu
// Martin 2026-12-12: vnější obvod co nejrychleji; prostřední řady se zavřou hned, jen s několika branami pro koně.
// Branní vůz před svým místem uhne o BRANA_BOK dovnitř placu, projede kolem něj a zastaví BRANA_PRED za ním; řada se
// za ním zavře dál a na jeho místě zůstane mezera. Koně jdou mezerou na plac; až projdou, lidé branní vůz dotlačí
// zpátky a mezeru zakryje zevnitř. Brány jsou jen v bocích (Martin: čelem a zadkem placu jdou koně, dokud je otevřený).
const BRANA_BOK = 3, BRANA_PRED = 8, BRANA_UHYB = 16;     // m – stranou, kam za místo, odkud uhýbá (před místem)
const BRANY = [73, 127];                                  // čísla branních vozů v prostřední řadě (třetiny boků)
// Martin 2026-12-13: čelo a zadek placu jsou přirozené vchody. Vnější obvod má ale přednost – kolona placu před
// čelem nečeká; čelem jdou koně od předku, dokud k němu nedojede, pozdější branou v boku placu. Zadek placu
// zůstane celý otevřený: všech 20 vozů zadku placu čeká za rohem vypřažených, lidé je postaví natěsno (ROZ_CEKA –
// i v oblouku se pak nesrazí) a celý zadek zatlačí najednou, až jsou koně na placu.
// Kdo čeká za stojícím vozem (kolona placu, vozy k zavření zadku hradby), dotáhne se z pochodových R na R_FRONTA.
const R_FRONTA = 12;                                      // m
const DRZET = -16, ROZ_CEKA = 5;                          // m – kde za rohem placu čeká první vůz zadku placu, rozestup
// koně krajních řad zadkem placu: stání v uličce, stezka uličkou zezadu (1) a zadní chodbou (0), vstup na plac
const P1 = ZM + 21, XC1 = XZP - 9, WK = [ZM - 15.3, ZM - 11.8], LAT = [XZP + 6, XZP + 9], MC = [XZP + 12, 40];
const XRW = XZ + 14;                                      // stezka koní od zadku hradby (za haufci a za čekajícími vozy)
const ZL = [22, ZM - 21];                                 // |z| – kudy jdou koně od zadku hradby rovně na plac
const EA = [XRP + 4, 17.5];                               // kudy koně od předku vejdou otevřeným čelem placu (|z|)
const XA = XR - 16;                                       // chodba za předkem hradby (za lidmi u vozů čela)
const SW = (W2 + ZM) / 2;                                 // ulička mezi krajní a prostřední řadou (|z|)
// Martin 2026-12-12: koně na placu ve stádu, ne v řadách. Místa na placu: náhodně, aspoň 4,8 m od sebe (spřežení
// se může otočit, jak chce); koně od bran stojí u své brány, koně od prostředních vozů u svého vozu
// náhodná místa (aspoň MIN od sebe) v obdélníku x0..x1 × |z| z0..z1 mimo zakázaná místa
function poissonMista(r, MIN, x0, x1, z0, z1, sg, zakazane = () => false, pokusu = 150000) {
  const body = [], mriz = new Map();
  for (let n = 0; n < pokusu; n++) {
    const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0), i = Math.floor(x / MIN), k = Math.floor(z / MIN);
    if (zakazane(x, z)) continue;
    let ok = true;
    for (let a = -1; a <= 1 && ok; a++) for (let b = -1; b <= 1 && ok; b++) for (const p of mriz.get(`${i + a},${k + b}`) || []) if ((p.x - x) ** 2 + (p.az - z) ** 2 < MIN * MIN) { ok = false; break; }
    if (!ok) continue;
    const p = { x, z: sg * z, az: z, volne: true }, kl = `${i},${k}`;
    body.push(p);
    if (!mriz.has(kl)) mriz.set(kl, []);
    mriz.get(kl).push(p);
  }
  return body;
}
const mistaNaPlacu = (sg) => poissonMista(rng(sg > 0 ? 1597 : 1493), 4.8, XZP + 8, XRP - 8, 2, ZM - 8, sg);
const nahoda = (n) => (((n * 9301 + 49297) % 233280) / 233280);   // stálá „náhoda“ podle čísla

// --- Martin 2026-12-16: korouhve, desátníci a dva haufy na placu podle Vlčka --------------------------------------
// „Osm korúhví znamenitých neb zřetedlných … najlépe jest bílých a černých“: na předním voze krajní řady pravé
// i levé ruky, na krajních vozích placu („na každém řadu jedna“ – první vůz prostřední řady), na nejzadnějším voze
// krajních řad a na krajním voze těch, „kteříž nazad ostaveni k zavření budú“ (první vůz zadního okřídlí). V každé
// dvojici pravá bílá, levá černá (Martin). Korouhev stojí svisle na korbě vzadu uprostřed a jede s vozem od začátku.
const BILA = "#f2efe6", CERNA = "#1f1c1a";
const KOROUHVE_VOZU = [[300, 0], [200, 0], [300, 299], [300, 250]];   // [vozů v řadě (krajní / prostřední), číslo vozu]
const ZERD_NA_VOZE = { delovy: [-2.2, 1.035], proutenny: [-1.8, 1.0] };   // m – pata žerdi: od středu vozu, nad zemí
// „A u desíti vozuov u krajních řaduov má býti jeden desátník, aby dorážeti kázal“: 30 desátníků v každé krajní řadě.
// Martin 2026-12-16: desátníci i hejtmani haufů pěšky (jízdní „s koní ssedali … koni jejich mají na plac“), korouhevníci
// haufů na koni. Pěší velitel = halapartník s kopím z Heerzugu (posádky vozů ho nemají, kopí je vidět nad lidmi), všichni
// v jednom tmavě červeném oděvu z palety. Desátník jde krokem s pátým vozem svého úseku na straně jeho lidí o polovinu
// rozestupu za koňmi; kde vůz zastaví, zůstane – mezi místy, kudy jdou vypřažení koně pátého a šestého vozu (uprostřed
// úseku), zatímco lidé vozy dotlačují; před zastavením poodstoupí od řady (lidé u vozu mají kde čekat), pak odejde
// za lidi (v bocích těsně za haufce) a postaví se čelem k vozům – kudy jdou koně, tam nestojí. Na vnější straně zadní
// zatáčky (desátníci zadku jdou vně řady) nejde rychleji než krokem: zaostane a po zastavení vozu dojde.
const VELITEL_PESKY = "pechota_halapartnik_M_kopi", ODEV_VELITELE = { kabat: [0.5, 0.18, 0.15], nohavice: [0.4, 0.08, 0.07] };
const DESATNIK = { vuz: 4, lz: 5, lzStoji: 7, za: 11.2, zaCelo: 9, zaZadek: 10.5, tOtoc: 1.5, najezd: 8 };
// vůz úseku; m od řady: za chůze, při zastavení, za haufci (v čele jen mezi lidi – u rohu tam jdou koně prvního vozu
// boku; vzadu kousek před cestou koní podél zadku); s otočení, m odstoupení
// „Pak na pravé ruce i na levé v krajních řadech mají býti haufci zděláni, jako po stu branných, uvedeni za ty řady, aby
// bránili vozuov jako zdí“ (Martin 2026-12-16): jen boky krajních řad (vozy 49–249 stojí na rovném boku, 46 vozů čela
// a 3 v oblouku rohu ne, zadek ne); haufec = lidé šesti sousedních vozů bez dvou střelců na každém voze (asi sto),
// první haufec od rohu ze 8 vozů (49–56), poslední ze 7 (243–249). Jakmile stojí všechny vozy haufce a koně jsou
// pryč, přejdou lidé krokem za prostřední vozy do sevřeného bloku čelem ven – 4 řady po 1,1 m, první asi 6 m za
// vozy; mezi sousedními haufci úzká mezera. Bez hejtmana a korouhve (Vlček je neuvádí).
const HAUFCI = { od: 49, do: 249, vozu: 6, prvni: 8, rad: 4, roz: 1.1, lz: 5.8, roh: 17 };   // roh: m od zadku volné
// „Pak máta dva haufce zuostavena … a hauf má každý jmíti svého hajtmana a jeden praporec anebo jednu korúhev a více
// nic. A ti haufové mají býti uvedeni na ten plac, kdež koně stojí“: lidé od placních vozů (předních sto vozů každé
// prostřední řady do předního haufu, zadních sto do zadního) přejdou krokem branou v boku placu, jakmile jí prošli
// koně, a postaví se do haufu u předního, resp. zadního konce placu – sevřeně jako šiky pěších (ROZ, RAD), čelem
// k předku, resp. k zadku, napřed první řada. Venku jdou ve třech zástupech kolem placu (za stojícími lidmi), branou
// a uvnitř placu podél boku (koně tam nestojí). Hejtman a korouhev (na koni jako vůdci a korouhve haufů) stojí před
// haufem. Korouhve haufů jsou modré, aby se lišily od bílých a černých.
const MODRA = "#1f4a8f";
const HAUFY = [
  { jm: "předek", brana: 73, vozy: [0, 100], smer: 1 },    // smer: kam hauf hledí (+x předek, −x zadek)
  { jm: "zadek", brana: 127, vozy: [100, 200], smer: -1 },
];
const HAUF_Z = 47;                                        // m – nejdál od osy placu (stádo koní za pruhem podél boku)
const HAUF_OD_KONCE = { předek: 34, zadek: 125 };         // m – první řada haufu od předku / zadku placu (za ní stádo)
const VELITELE_PRED = 4;                                  // m – hejtman a korouhev před první řadou
const PRUH_VEN = [12.5, 13.4, 14.3];                      // m – tři zástupy venku: od řady placu (za stojícími lidmi)
const PRUH_UVNITR = [55, 54.1, 53.2];                     // |z| – tři zástupy uvnitř placu podél boku
const ZASTUP = 0.9, DT_VUZ = 8;                           // m – zástupy u brány od sebe, s – další vůz vyrazí po

// trasa spřežení: časované body (střed koní), natočení podle směru, otáčí se plynule
class Trasa {
  constructor(t0, x, z, th) { this.k = [{ t: t0, x, z, th, h: th }]; }
  get posledni() { return this.k[this.k.length - 1]; }
  get konec() { return this.posledni.t; }
  jdi(x, z) {
    const p = this.posledni, d = Math.hypot(x - p.x, z - p.z);
    if (d > 1e-6) this.k.push({ t: p.t + d / V_KONE, x, z, th: Math.atan2(-(z - p.z), x - p.x) });
    return this;
  }
  cekej(t) { const p = this.posledni; if (t > p.t) this.k.push({ t, x: p.x, z: p.z, th: p.th }); return this; }
  hotovo(thKonec) {
    for (let j = 1; j < this.k.length; j++) { const a = this.k[j - 1], b = this.k[j]; b.h = otoc(a.h, b.th, (b.t - a.t) / T_OTOC); }
    this.thKonec = thKonec ?? this.posledni.th;
    return this;
  }
  poloha(t) {
    const k = this.k, z = this.posledni;
    if (t >= z.t) return [z.x, z.z, otoc(z.h, this.thKonec, (t - z.t) / T_OTOC)];
    let j = 1;
    while (k[j].t <= t) j++;
    const a = k[j - 1], b = k[j], u = (t - a.t) / (b.t - a.t);
    return [a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u, otoc(a.h, b.th, (t - a.t) / T_OTOC)];
  }
  prechod(X) {                                           // kdy trasa poprvé překročí x = X směrem dopředu
    for (let j = 1; j < this.k.length; j++) { const a = this.k[j - 1], b = this.k[j]; if (a.x < X && b.x >= X) return a.t + ((X - a.x) / (b.x - a.x)) * (b.t - a.t); }
    return -Infinity;
  }
}

// dráha houfnice: lomená čára se zaoblenými rohy; poz(s) → [x, z, natočení], rohy = kde začíná oblouk rohu
const R_HOUF = 6;                                         // m – poloměr zatáčky houfnice se spřežením
class Draha {
  constructor(body) {
    this.u = []; this.rohy = [];
    let p = body[0], d = 0;
    const usecka = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > 1e-9) this.u.push({ a, b, l, d0: d }); d += l; };
    for (let i = 1; i < body.length; i++) {
      const b = body[i], c = body[i + 1];
      const u1 = [(b[0] - p[0]) / Math.hypot(b[0] - p[0], b[1] - p[1]), (b[1] - p[1]) / Math.hypot(b[0] - p[0], b[1] - p[1])];
      if (!c) { usecka(p, b); break; }
      const u2 = [(c[0] - b[0]) / Math.hypot(c[0] - b[0], c[1] - b[1]), (c[1] - b[1]) / Math.hypot(c[0] - b[0], c[1] - b[1])];
      const fi = Math.atan2(u1[0] * u2[1] - u1[1] * u2[0], u1[0] * u2[0] + u1[1] * u2[1]), sg = Math.sign(fi);
      const tl = R_HOUF * Math.tan(Math.abs(fi) / 2), e1 = [b[0] - u1[0] * tl, b[1] - u1[1] * tl], e2 = [b[0] + u2[0] * tl, b[1] + u2[1] * tl];
      usecka(p, e1);
      this.rohy.push(d);
      const st = [e1[0] - sg * u1[1] * R_HOUF, e1[1] + sg * u1[0] * R_HOUF];   // střed oblouku
      this.u.push({ st, a0: Math.atan2(e1[1] - st[1], e1[0] - st[0]), sg, l: Math.abs(fi) * R_HOUF, d0: d });
      d += Math.abs(fi) * R_HOUF;
      p = e2;
    }
    this.delka = d;
  }
  poz(s) {
    const u = this.u.find((u) => s < u.d0 + u.l) || this.u[this.u.length - 1], l = s - u.d0;
    if (u.a) { const f = l / u.l, dx = u.b[0] - u.a[0], dz = u.b[1] - u.a[1]; return [u.a[0] + dx * f, u.a[1] + dz * f, Math.atan2(-dz, dx)]; }
    const al = u.a0 + (u.sg * l) / R_HOUF;
    return [u.st[0] + R_HOUF * Math.cos(al), u.st[1] + R_HOUF * Math.sin(al), Math.atan2(-u.sg * Math.cos(al), -u.sg * Math.sin(al))];
  }
}

class Zavirani {
  constructor(st) {
    this.vlastni = true;
    this.ujeto = 0;                                       // kamera stojí
    this.pauza = 6;
    this.vystrely = [];
    this.vyska = st.vyska || null;
    this.kusy = st.kusy;
    const t2 = (this.t2 = T_STOJI);
    // vozy po řadách (index jednotky → w): přední vozy jedou rohem předku a bokem, zadní rohem zadku
    this.vozy = st.jednotky.map((j, n) => {
      if (j.druh !== "vuz") return null;
      const q = st.rady.find((r) => r.jm === j.rada), sg = Math.sign(q.z), krajni = q.vozu === 300, K = krajni ? KRUH.krajni : KRUH.prostredni;
      const predni = j.i < K.predni, roh = predni ? K.xr : K.xz;
      const w = { n, kusy: j.kusy, x: j.kusy.vuz.x, q, sg, i: j.i, krajni, predni, Z: q.z, roh, R: K.R };
      w.sFin = predni ? K.s[j.i] : K.sz[j.i - K.predni];
      w.s0 = w.x - (roh - OBLOUK);
      w.pre = w.sFin - (S_POTAHEM - K.R);                 // sem dojede se zápřahem, zbytek dotlačí lidé
      return w;
    });
    this.rady = st.rady.map((q) => this.vozy.filter((w) => w && w.q === q).sort((a, b) => a.i - b.i));
    const P0 = KRUH.prostredni.predni;                   // první vůz zadku placu
    for (const rada of this.rady) rada.forEach((w, n) => {
      w.pred = n > 0 ? rada[n - 1] : null;
      if (w.pred && w.pred.roh === w.roh) w.pre = Math.min(w.pred.sFin - S_POTAHEM, w.pre);   // i v oblouku jen po záď předchozího (za mezerou blíž)
      // brána: vůz uhne dovnitř placu a zastaví za svým místem; vůz za ním jede kolem něj až na své místo
      if (!w.krajni && BRANY.includes(w.i)) { w.brana = true; w.pre = w.sFin + BRANA_PRED; w.sH = w.sFin - BRANA_UHYB; w.bokZn = w.predni ? -w.sg : w.sg; }
      if (w.pred && w.pred.brana) w.zaBranou = true;
      // zadek placu: vozy dojedou za roh placu, vypřáhnou se a lidé je postaví natěsno (sCek); celý zadek pak zatlačí
      if (!w.krajni && !w.predni) { const k = w.i - P0; w.drzena = true; w.sCek = DRZET - ROZ_CEKA * k; w.pre = k ? w.sCek + ROZ_CEKA - S_POTAHEM : DRZET; }
    });
    const V = this.vozy.filter(Boolean);
    const F = (w) => (w.krajni && w.predni ? R : R_FRONTA);   // jak blízko za předchozí vůz dojede, když ten stojí
    // vůz jede v kroku za předchozím v pochodovém rozestupu; když předchozího začnou tlačit, dojede až k němu
    // (za branním vozem: jakmile branní vůz zastaví stranou, jede kolem něj rovnou na své místo)
    const volne = (w, t) => (w.tRel !== undefined && t >= w.tRel ? w.sRel + V_JIZDA * (t - w.tRel) : w.s0 + V_JIZDA * (t - t2));
    const kdy = (w, s) => (w.tRel !== undefined ? w.tRel + (s - w.sRel) / V_JIZDA : t2 + (s - w.s0) / V_JIZDA);   // kdy volnou jízdou do s
    const plan = (w) => {
      const p = w.pred;
      let tU = kdy(w, w.pre);
      if (p && p.roh === w.roh) {
        if (w.brana) {                                    // počká před uhnutím, až předchozí stojí na místě
          w.tDoj = p.tFin;
          w.sDoj = Math.min(volne(w, w.tDoj), w.sH);
          tU = Math.max(tU, w.tDoj + (w.pre - w.sDoj) / V_JIZDA);
        } else if (w.zaBranou) {
          w.tDoj = p.tU;
          w.sDoj = Math.min(volne(w, w.tDoj), w.pre, p.pre - F(w));
          tU = Math.max(tU, w.tDoj + (w.pre - w.sDoj) / V_JIZDA);
        } else {
          w.tDoj = p.tTlak - T_VYPREZ;
          w.sDoj = Math.min(volne(w, w.tDoj), w.pre, p.pre - F(w));
          const tTlak = w.pre + S_POTAHEM <= p.pre ? w.tDoj : p.tTlak + (w.pre + S_POTAHEM - p.pre) / V_TLAK;
          tU = Math.max(tU, w.tDoj + (w.pre - w.sDoj) / V_JIZDA, tTlak);
        }
      }
      w.tU = tU;
      w.tTlak = w.tU + T_VYPREZ + (w.pozdejiTlak || 0);   // odkdy ho tlačí lidé
      w.tFin = w.tTlak + Math.abs((w.drzena ? w.sCek : w.sFin) - w.pre) / V_TLAK;
    };
    // první vůz zadku čeká za posledním vozem boku; až ten stojí, jede dál odtud, kde čekal (nepřeskočí)
    const zaBokem = (w, tRel) => {
      const p = w.pred, xp = this.pozNaDraze(p, p.sFin)[0];
      w.sRel = Math.min(volne(w, tRel), w.pre, xp - (w.roh - OBLOUK) - F(w));
      w.tRel = tRel;
    };
    // koně od předku jdou na plac jeho otevřeným čelem (proud v rozestupech), dokud k němu nedojede kolona placu;
    // kdo to nestihne, jde k nejpřednější bráně v boku placu
    for (const rada of this.rady) for (const w of rada) if (w.krajni && w.predni) plan(w);
    // houfnice: jedou vně vedle krajní řady; jakmile stojí oba vozy u mezery, spřežení projede mezerou dovnitř
    // a houfnici vtáhne za sebou ocasem napřed – ústí zůstane ven; koně se vypřáhnou a jdou s ostatními na plac
    const H = (this.houf = st.jednotky.map((j, n) => {
      if (j.druh !== "houfnice") return null;
      const q = st.rady.find((r) => r.jm === j.rada), rada = this.rady[st.rady.indexOf(q)], a = rada[j.i - 1], b = rada[j.i];
      const [ax, az] = this.pozNaDraze(a, a.sFin), [bx, bz] = this.pozNaDraze(b, b.sFin);
      return { n, i: n, kusy: j.kusy, kde: j.kde, sg: Math.sign(q.z), krajni: true, predni: j.kde !== "zadek", houfnice: true, a, b,
        roh: b.roh, Z: b.Z, sFin: (a.sFin + b.sFin) / 2, gx: (ax + bx) / 2, gz: (az + bz) / 2, x0: j.kusy.houfnice.x, zL: j.kusy.houfnice.z };
    }).filter(Boolean));
    const XPH = XR + 12, XZH = XZ - 16;                   // kudy houfnice jedou před čelem a za zadkem hradby
    const drahaHoufnice = (g) => {
      const z0 = [g.x0, g.zL];
      if (g.kde === "predek") g.draha = new Draha([z0, [XPH, g.zL], [XPH, g.gz], [g.gx - 10, g.gz]]);
      else if (g.kde === "bok") g.draha = new Draha([z0, [g.gx, g.zL], [g.gx, g.gz - g.sg * 10]]);
      else g.draha = new Draha([z0, [XZH, g.zL], [XZH, g.gz], [g.gx + 10, g.gz]]);
      g.sKonec = g.draha.delka - 10;                      // náprava v mezeře, koně uvnitř
    };
    const naplanuj = (g, cekani) => {                     // v kroku, na čekacích místech (s) počká do času t
      g.useky = [];
      let t = t2, s = 0;
      for (const c of cekani) { const t1 = t + (c.s - s) / V_JIZDA, td = Math.max(t1, c.t); g.useky.push({ t0: t, s0: s, t1, s1: c.s, td }); t = td; s = c.s; }
      g.tU = t + (g.sKonec - s) / V_JIZDA;
      g.useky.push({ t0: t, s0: s, t1: g.tU, s1: g.sKonec, td: Infinity });
    };
    const mezeraHotova = (g) => Math.max(g.a.tFin, g.b.tFin) + T_LIDE;   // oba vozy stojí, lidé ustoupili
    for (const g of H.filter((g) => g.predni)) { drahaHoufnice(g); naplanuj(g, [{ s: g.draha.rohy[g.kde === "predek" ? 1 : 0] - TELO - 1, t: mezeraHotova(g) }]); }
    const vypreh = (w) => {                               // spřežení se vypřáhne; trasa od středu koní před vozem
      if (w.houfnice) {                                   // koně houfnice napřed rovně dovnitř za lidi u vozů, pak zatáčí
        const [x, z, th] = w.draha.poz(w.sKonec + TELO), [x2, z2] = w.draha.poz(w.sKonec + TELO + 8);
        return new Trasa(w.tU + T_VYPREZ / 2, x, z, th).jdi(x2, z2);
      }
      const [x, z, th] = this.pozNaDraze(w, w.pre + TELO);
      return new Trasa(w.tU + T_VYPREZ / 2, x, z, th);
    };
    const xVozu = (w) => this.pozNaDraze(w, w.sFin)[0];
    const odPredku = (w) => w.krajni && w.predni && (w.sFin >= 0 || xVozu(w) > XRP);
    const dt = ROZ_TYMU / V_KONE, celem = {};
    const tCelo = Math.min(...V.filter((w) => !w.krajni && w.i === 0).map((w) => t2 - w.s0 / V_JIZDA)) - 10;   // čelo začnou zavírat
    for (const sg of [-1, 1]) {
      const proud = [...V, ...H].filter((w) => w.sg === sg && odPredku(w)).map((w) => {
        const tr = (w.trasa = vypreh(w)), c = tr.posledni;
        if (w.sFin >= 0) {                                // z oblouku rohu napřed šikmo ke středu oblouku, pak dovnitř
          if (c.x > XR - OBLOUK && Math.abs(c.z) > W2 - OBLOUK) { const sx = XR - OBLOUK, sz = sg * (W2 - OBLOUK), d = Math.hypot(sx - c.x, sz - c.z); tr.jdi(c.x + ((sx - c.x) * 4) / d, c.z + ((sz - c.z) * 4) / d); }
          const p = tr.posledni, z1 = sg * Math.min(Math.abs(p.z), W2 - 5);   // 5 m za vozy boku (dřív 4 – kolem jejich lidí)
          tr.jdi(p.x, z1).jdi(Math.min(XA, p.x), z1);
        }
        else tr.jdi(c.x, sg * (W2 - 14));                // napřed rovně dovnitř za lidi u vozů boku
        const d = tr.posledni;
        return { w, r: tr.konec, d: Math.hypot(EA[0] - d.x, sg * EA[1] - d.z) };
      }).sort((a, b) => a.r + a.d / V_KONE - (b.r + b.d / V_KONE));
      let volno = 0;
      celem[sg] = [];
      for (const o of proud) {
        const m = Math.max(o.r + o.d / V_KONE, volno);
        if (m + (EA[0] - (XRP - 12)) / V_KONE > tCelo) { o.w.pozde = true; continue; }
        o.m = m; volno = m + dt; celem[sg].push(o);
      }
    }
    // prostřední řady celé (bez čekání, jen brány zůstanou otevřené; vozy zadku placu čekají vypřažené za rohem)
    for (const rada of this.rady) for (const w of rada) {
      if (w.krajni) continue;
      if (!w.predni && w.pred.predni) zaBokem(w, w.pred.tFin);
      plan(w);
    }
    for (const w of V) if (w.drzena) { w.tTlak1 = w.tTlak; w.tCek = w.tFin; }   // postavené natěsno za rohem
    // vozy v oblouku zadního rohu hradby a placu, poslední vůz zadku
    for (const w of V) { const K = w.krajni ? KRUH.krajni : KRUH.prostredni; w.vRohu = !w.predni && w.sFin < (Math.PI / 2) * OBLOUK; w.posledni = w.i === K.predni + K.zadni - 1; }
    // poslední vůz zadku hradby zastaví před obloukem rohu, aby jeho koně měli kudy vyjít; dotlačí ho, až odejdou
    for (const w of V) if (w.krajni && w.posledni) { w.pre = w.sFin - S_POTAHEM; w.pozdejiTlak = 12; }
    // Martin 2026-12-14: zadní rohy hradby i placu krásně kulaté jako přední – rohové vozy stojí na oblouku zrcadlově
    // k přednímu rohu (střed oblouku uvnitř) a natočí je jejich posádka. Vůz v oblouku dotlačí rohem zadku jako
    // ostatní a natočí podél oblouku; poslední vůz dotlačí rovně podél boku až k poslednímu vozu boku a zadkem ho
    // natočí dovnitř (otáčí se kolem přední hrany korby u rohu vozu boku). Dráha s pokračuje za sFin (natočení);
    // u placu se to stane, až lidé zatlačí celý zadek placu
    for (const w of V) if (w.vRohu) {
      const F = vZadnimRohu(w.sFin, w.roh, w.Z, w.sg), sg = w.sg, pul = (w.krajni ? KORBA.delovy : KORBA.proutenny) + SPARA / 2;
      if (w.posledni) {
        F[2] -= sg * Math.PI;                             // čelem k boku – natočí se jen o kus
        const c = Math.cos(F[2]), sn = Math.sin(F[2]), lz = (w.Z - sg * SIRKA - F[1] + pul * sn) / c;   // bod přední hrany u vnitřního líce boku
        const Px = F[0] + pul * c + lz * sn, Pz = F[1] - pul * sn + lz * c;
        const stred = (th) => [Px - pul * Math.cos(th) - lz * Math.sin(th), Pz + pul * Math.sin(th) - lz * Math.cos(th), th];
        const s0 = w.drzena ? w.sCek : w.pre, A = naDraze(s0, w.roh, w.Z, sg), S = stred(0), L1 = Math.hypot(S[0] - A[0], S[1] - A[1]), L2 = 2 * pul * Math.abs(F[2]);
        w.natoc = [
          { s0, s1: s0 + L1, poz: (u) => [A[0] + (S[0] - A[0]) * u, A[1] + (S[1] - A[1]) * u, 0] },
          { s0: s0 + L1, s1: s0 + L1 + L2, poz: (u) => stred(F[2] * plynule(u)) },
        ];
        w.sFin = s0 + L1 + L2;
      } else {
        const H = naDraze(w.sFin, w.roh, w.Z, sg), D = Math.hypot(F[0] - H[0], F[1] - H[1]) + 2 * pul * Math.abs(F[2] - H[2]);
        w.natoc = [{ s0: w.sFin, s1: w.sFin + D, poz: (u) => H.map((h, k) => h + (F[k] - h) * plynule(u)) }];
        w.sFin += D;
      }
    }
    // zadek hradby se zavře, až je celá kolona prostředních řad uvnitř hradby (vozy zadku placu čekají za rohem)
    const tUvnitr = Math.max(...V.filter((w) => w.drzena).map((w) => w.tU)) + 5;
    for (const rada of this.rady) for (const w of rada) {
      if (!w.krajni || w.predni) continue;
      if (w.pred.predni) zaBokem(w, Math.max(w.pred.tFin, tUvnitr));
      plan(w);
    }
    // houfnice zadku jedou za koncem krajní řady; přes její dráhu za roh, až projede poslední vůz, pak za zadkem
    // hradby ke své mezeře (napřed ta, co jede dál ke středu, druhá za ní)
    for (const sg of [-1, 1]) {
      let tKriz = V.find((w) => w.krajni && w.sg === sg && w.i === KRUH.krajni.predni + KRUH.krajni.zadni - 1).tU;
      H.filter((g) => g.kde === "zadek" && g.sg === sg).sort((a, b) => a.b.i - b.b.i).forEach((g, m) => {
        drahaHoufnice(g);
        naplanuj(g, [{ s: g.draha.rohy[0] - TELO - 1 - 15 * m, t: tKriz }, { s: g.draha.rohy[1] - TELO - 1, t: mezeraHotova(g) }]);
        tKriz = g.useky[0].td;
      });
    }

    // --- koně ---------------------------------------------------------------------------------------------------
    const odUsecky = (q, ax, az, bx, bz) => {
      const dx = bx - ax, dz = bz - az, u = Math.max(0, Math.min(1, ((q.x - ax) * dx + (q.z - az) * dz) / (dx * dx + dz * dz || 1)));
      return Math.hypot(q.x - ax - u * dx, q.z - az - u * dz);
    };
    // volné místo nejblíž cíli, k němuž od (gx, gz) vede cesta, kde nikdo nestojí
    const vyber = (pole, cx, cz, gx, gz, smi = () => true) => {
      const kand = pole.filter((p) => p.volne && smi(p)).sort((a, b) => Math.hypot(a.x - cx, a.z - cz) - Math.hypot(b.x - cx, b.z - cz));
      const p = kand.slice(0, 15).find((p) => pole.every((q) => q.volne || q === p || odUsecky(q, gx, gz, p.x, p.z) >= 4)) || kand[0];
      p.volne = false;
      return p;
    };
    // stádo: n volných míst nejblíž středu, obsazují se od nejvzdálenějšího od vstupu
    const stado = (pole, n, [cx, cz], [ex, ez]) => {
      const S = pole.filter((p) => p.volne).sort((p, q) => Math.hypot(p.x - cx, p.z - cz) - Math.hypot(q.x - cx, q.z - cz)).slice(0, n)
        .sort((p, q) => Math.hypot(q.x - ex, q.z - ez) - Math.hypot(p.x - ex, p.z - ez));
      S.forEach((p) => { p.volne = false; });
      return S;
    };
    const naMisto = (tr, p, w) => { p.volne = false; tr.jdi(p.x, p.z).hotovo(tr.posledni.th + (nahoda(w.n) - 0.5) * 1.6); };
    // brány v bocích placu: střed mezery, body před a za mezerou, střed stáda za branou
    const brany = [];
    for (const w of V.filter((w) => w.brana)) {
      const [x, z] = naDraze(w.sFin, w.roh, w.Z, w.sg), sg = w.sg, [sx, sz] = this.pozNaDraze(w, w.pre);
      brany.push({ w, sg, x, z, stoji: [sx, sz], O: [x, z + sg * 7], I: [x, z - sg * 7], stred: [x, sg * (ZM - 34)], kone: [] });
    }
    // Martin 2026-12-16: dva haufy na placu – řady haufu (od první u předku / zadku placu), před nimi hejtman
    // s korouhví; koně nestojí v haufu ani v pruhu podél boku, kudy k němu lidé jdou od brány
    const lidePlacu = st.kusy.filter((k) => k.lide !== undefined && !this.vozy[k.lide].krajni);
    const naRadu = Math.floor((HAUF_Z - ROZ / 2) / ROZ) + 1;
    this.haufy = HAUFY.map((h) => {
      const rad = Math.max(...[-1, 1].map((sg) => Math.ceil(lidePlacu.filter((k) => { const w = this.vozy[k.lide]; return w.sg === sg && w.i >= h.vozy[0] && w.i < h.vozy[1]; }).length / naRadu)));
      const x0 = h.smer > 0 ? XRP - HAUF_OD_KONCE[h.jm] : XZP + HAUF_OD_KONCE[h.jm], x1 = x0 - h.smer * (rad - 1) * RAD, xv = x0 + h.smer * VELITELE_PRED;
      const bx = brany.find((b) => b.w.i === h.brana).x;
      return { ...h, x0, x1, xv, rad, naRadu, zA: Math.min(x1, xv) - 3.5, zB: Math.max(x1, xv) + 3.5, lA: Math.min(bx - 9, x1), lB: Math.max(bx + 9, x1) };
    });
    const mimoHaufy = (p) => p.az >= ZM - 22 || !this.haufy.some((h) => (p.x > h.zA && p.x < h.zB) || (p.az > 50 && p.x > h.lA && p.x < h.lB));
    // místa na placu: u prostředních vozů pruhy podél řad (ne před branami, ne u vstupu zadkem), uprostřed stáda
    const mista = {};
    for (const sg of [-1, 1]) {
      const u = brany.filter((b) => b.sg === sg), o = { D: [], B: [], S: [] };
      for (const p of mistaNaPlacu(sg)) {
        if (u.some((b) => (Math.abs(p.x - b.x) < 9 && p.az > ZM - 30) || Math.hypot(p.x - b.stoji[0], p.z - b.stoji[1]) < 8)) continue;
        if (p.x < XZP + 30 && p.az > 30) continue;      // vstup zadkem placu
        if (!mimoHaufy(p)) continue;
        if (p.x > XRP - 24) o.D.push(p);
        else if (p.az >= ZM - 20) o.B.push(p);
        else if (p.az < ZM - 23) o.S.push(p);
      }
      mista[sg] = o;
    }
    // koně prostředních řad (čela a boků): kousek dovnitř od svého vozu (napřed kolmo od řady)
    for (const w of V.filter((w) => !w.krajni && w.predni)) {
      const tr = (w.trasa = vypreh(w)), b = tr.posledni, M = mista[w.sg];
      if (w.sFin >= 0) {                                  // čelo placu (z oblouku rohu ke středu oblouku)
        if (Math.abs(b.z) > ZM - OBLOUK) tr.jdi(XRP - OBLOUK, w.sg * (ZM - OBLOUK));
        else tr.jdi(XRP - 6, b.z);
        const c = tr.posledni;
        naMisto(tr, vyber(M.D, XRP - 12, w.sg * (2 + 3.2 * w.i), c.x, c.z), w);
      } else {                                            // bok placu
        const z1 = w.sg * (ZM - 4.5);
        tr.jdi(b.x, z1);
        // branní vůz a vozy kousek před branou jen místo před sebou – za nimi jede branní vůz s lidmi na straně placu
        // (Martin 2026-12-16: dřív šli koně zpátky podél řady přes ně); vůz za branou dál za sebe (vpředu stojí lidé brány)
        const uBrany = brany.some((br) => br.sg === w.sg && b.x > br.x - 1 && b.x < br.x + 20);
        naMisto(tr, vyber(M.B, b.x, w.sg * (ZM - 12), b.x, z1, uBrany ? (p) => p.x > b.x - 1 : undefined), w);
      }
    }
    // koně krajních řad – Martin 2026-12-12/13: čelo a zadek placu jsou přirozené vchody, brány jsou pro boky.
    // Od předku a od boku před placem čelem placu, dokud je otevřené (pozdější nejpřednější branou), od boku
    // nejbližší branou v boku placu, od boku za placem, od zadku hradby a od vozů zadku placu jeho otevřeným zadkem
    const C = [];
    for (const sg of [-1, 1]) {
      const boky = brany.filter((b) => b.sg === sg).sort((a, b) => b.x - a.x);
      const hran = [XRP, ...boky.map((b) => b.x), XZP];
      const S = stado(mista[sg].S, celem[sg].length, [this.haufy[0].zA - 30, sg * 32], [EA[0], sg * EA[1]]);   // za předním haufem
      celem[sg].forEach((o, j) => naMisto(o.w.trasa.cekej(o.m - o.d / V_KONE).jdi(EA[0], sg * EA[1]), S[j], o.w));
      for (const w of [...V, ...H].filter((w) => w.sg === sg && w.pozde)) boky[0].kone.push(w);
      for (const w of [...V, ...H].filter((w) => w.krajni && w.sg === sg && !odPredku(w))) {
        if (!w.predni) { w.cesta = "zadek"; C.push(w); continue; }
        const x = xVozu(w);
        let j = 0;
        while (j < boky.length && x < (hran[j + 1] + hran[j + 2]) / 2) j++;
        if (j < boky.length) boky[j].kone.push(w);
        else { w.cesta = "ulicka"; C.push(w); }
      }
    }
    // brány v bocích: koně počkají v uličce před branou a projdou, jakmile je otevřená, jeden za druhým
    for (const b of brany) {
      const w0 = b.w, sg = b.sg, za = this.rady.find((r) => r.includes(w0))[w0.i + 1];
      b.tOtevreno = Math.max(w0.tU + 8, za.tU + T_LIDE + 1);   // branní vůz stojí stranou, vůz za ním na místě
      const cek = poissonMista(rng(Math.round(Math.abs(b.x) * 7 + (sg > 0 ? 1 : 0))), 4.8, b.x - 60, b.x + 60, ZM + 14, ZM + 60, sg, () => false, 20000)
        .sort((p, q) => Math.hypot(p.x - b.O[0], p.z - b.O[1]) - Math.hypot(q.x - b.O[0], q.z - b.O[1]));   // od brány ven
      const k = b.kone.map((w) => {
        const tr = w.pozde ? w.trasa : (w.trasa = vypreh(w)), c = tr.posledni;
        if (w.pozde && w.sFin >= 0) tr.jdi(XRP + 14, sg * (ZM + 14));   // od předku pozdě: kolem rohu placu do uličky
        else if (!w.pozde && !w.houfnice) tr.jdi(c.x, sg * (W2 - 14));   // napřed rovně dovnitř za lidi u vozů
        return { w, r: tr.konec };
      }).sort((a, c) => a.r - c.r);
      const S = stado(mista[sg].S, k.length, b.stred, b.I);
      let volno = b.tOtevreno;
      k.forEach((o, j) => {
        const tr = o.w.trasa, p = cek[j];
        tr.jdi(p.x, p.z);                                 // kdo přijde dřív, stojí blíž bráně a jde dřív
        // k bráně napřed před ni za lidi u prostředních vozů, pak rovně mezerou (nejdou šikmo přes lidi)
        const Q = [b.O[0], b.O[1] + sg * 7], d = Math.hypot(Q[0] - p.x, Q[1] - p.z) + 7, m = Math.max(tr.konec + d / V_KONE, volno);
        volno = m + dt;
        tr.cekej(m - d / V_KONE).jdi(Q[0], Q[1]).jdi(b.O[0], b.O[1]).jdi(b.I[0], b.I[1]);
        naMisto(tr, S[j], o.w);
        b.tZavrit = m + 14 / V_KONE + 2;                  // poslední koně jsou za mezerou
      });
      b.tZavrit = Math.max(b.tZavrit ?? 0, b.tOtevreno);
      w0.tTlak = b.tZavrit;                               // lidé branní vůz dotlačí zpátky před mezeru (zevnitř)
      w0.tFin = w0.tTlak + Math.abs(w0.sFin - w0.pre) / V_TLAK;
    }
    // C: zadkem placu – celý je otevřený, vozy zadku placu čekají vypřažené za rohem. Od boku za placem a od vozů
    // zadku placu jedním proudem rohem placu (přes linii boku placu až za posledním vozem boku), od zadku hradby
    // každé spřežení rovně (krajní obejdou čekající vozy)
    const kx = C.filter((w) => w.cesta === "ulicka").map(xVozu), kx0 = Math.min(...kx), kx1 = Math.max(...kx);
    for (const w of C) {
      const tr = (w.trasa = vypreh(w)), b = tr.posledni;
      if (w.cesta === "zadek") {                          // z řady dovnitř; z oblouku rohu napřed mezi poslední vůz boku a souseda
        const zr = W2 - 3.05;
        if (w.houfnice) { /* koně houfnice jsou už za lidmi u zadku */ }
        // poslední vůz zadku: koně z rohu podél boku a (Martin 2026-12-16) rovně dovnitř až za lidi u zadku, dřív odtud šli
        // šikmo přes ně; dál podél zadku (haufec u rohu nechá cestu volnou)
        else if (Math.abs(b.z) > zr) tr.jdi(b.x, w.sg * zr).jdi(XZ + 7, w.sg * zr).jdi(XRW, w.sg * zr);
        else tr.jdi(XZ + 14, w.sg * Math.min(Math.abs(b.z), W2 - 4.8));   // rovně dovnitř za lidi u zadku
      }
      else {
        const x = XZ + 32 + ((xVozu(w) - kx0) * (XZP - 20 - XZ - 32)) / Math.max(1, kx1 - kx0);
        if (!w.houfnice) tr.jdi(b.x, w.sg * (W2 - 14));    // rovně dovnitř za lidi u vozů (koně houfnice už jsou)
        tr.jdi(x, w.sg * (SW + (w.i % 2 ? 4 : -4)));
      }
    }
    for (const w of V.filter((w) => w.drzena)) { const tr = (w.trasa = vypreh(w)); tr.jdi(tr.posledni.x, w.sg * (ZM - 9)); w.cesta = "drzena"; C.push(w); }
    let tZavrit = 0;
    for (const sg of [-1, 1]) {
      const tBok = V.find((w) => !w.krajni && w.sg === sg && w.i === P0 - 1).tU + 5;   // poslední vůz boku stojí
      const proud = C.filter((w) => w.sg === sg && w.cesta !== "zadek").map((w) => {
        const b = w.trasa.posledni, az = Math.abs(b.z), f = w.cesta === "ulicka" ? 1 : 0, kM = Math.hypot(MC[0] - LAT[f], MC[1] - WK[f]);
        const d = f ? Math.abs(az - P1) + (XC1 - b.x) + (P1 - WK[1]) + (LAT[1] - XC1) + kM : Math.abs(az - WK[0]) + (LAT[0] - b.x) + kM;
        return { w, f, d, e: Math.max(w.trasa.konec, f ? tBok : 0) + d / V_KONE };
      }).sort((a, b) => a.e - b.e);
      let volno = 0;
      for (const o of proud) { o.m = Math.max(o.e, volno); volno = o.m + dt; }
      const vse = proud.map((o) => {
        const { w, f } = o, tr = w.trasa, b = tr.posledni;
        tr.cekej(o.m - o.d / V_KONE);
        if (f) tr.jdi(b.x, sg * P1).jdi(XC1, sg * P1).jdi(XC1, sg * WK[1]);
        else tr.jdi(b.x, sg * WK[0]);
        tr.jdi(LAT[f], sg * WK[f]).jdi(MC[0], sg * MC[1]);
        return { w, t: tr.konec };
      });
      for (const w of C.filter((w) => w.sg === sg && w.cesta === "zadek")) {
        const tr = w.trasa, zl = sg * Math.min(Math.max(Math.abs(tr.posledni.z), ZL[0]), ZL[1]);
        tr.jdi(XRW, zl).jdi(XZP + 6, zl);
        vse.push({ w, t: tr.konec });
      }
      // na plac: kdo přijde dřív, jde dál (místa nejdál od zadku placu)
      const cile = stado(mista[sg].S, vse.length, [XZP + 62, sg * 32], [XZP, sg * 40]);   // za zadním haufem
      vse.sort((a, b) => a.t - b.t).forEach((o, j) => {
        naMisto(o.w.trasa, cile[j], o.w);
        tZavrit = Math.max(tZavrit, o.w.trasa.prechod(XZP + 8));
      });
    }
    // zadek placu: až jsou koně uvnitř, lidé zatlačí čekající vozy (všechny naráz, natěsno) a zavřou plac
    this.tZavrit = tZavrit += 0.5;
    // (poslední vůz jde rovně podél boku – lidé počkají 4 s, ať předchozí vůz mezitím zatočí do zadku)
    for (const w of V) if (w.drzena) { w.tTlak = tZavrit + (w.posledni ? 4 : 0); w.tFin = w.tTlak + (w.sFin - w.sCek) / V_TLAK; }
    this.brany = brany;
    this.tKone = Math.max(...[...V, ...H].map((w) => w.trasa.konec)) + T_OTOC;
    // lidé se postaví za vůz, až jejich koně odejdou z místa za vozem (Martin 2026-12-13: koně nejdou skrz lidi)
    for (const w of V) {
      const [fx, fz] = this.pozVozu(w, w.sFin);
      let t = w.trasa.k[0].t;
      while (t < w.trasa.konec) { const [bx, bz] = w.trasa.poloha(t); if (Math.hypot(bx - fx, bz - fz) > 14) break; t += 0.5; }
      w.tKlid = Math.max(w.tFin, t);
    }

    // --- obrana po zavření: čelem ven, dva střelci na každém krajním voze, palba z hradby -------------------------
    const konecny = V.map((w) => this.pozVozu(w, w.sFin));
    const xs = konecny.map((p) => p[0]), zs = konecny.map((p) => p[1]);
    const stredX = (Math.max(...xs) + Math.min(...xs)) / 2;
    V.forEach((w, i) => {
      const F = (w.F = konecny[i]), n = [Math.sin(F[2]), Math.cos(F[2])];   // místní +z vozu ve světě
      w.ven = Math.sign((F[0] - stredX) * n[0] + F[1] * n[1]) || 1;           // místní strana vozu, která hledí ven
      w.rotVen = Math.atan2(-w.ven * n[1], w.ven * n[0]);                     // natočení čelem ven
    });
    const obrysH = { x0: Math.max(...xs) + SIRKA, x1: Math.min(...xs) - SIRKA, z: Math.max(...zs.map(Math.abs)) + SIRKA };
    // střelci: po T_LIDE od postavení za vozem dojdou k vozu (vnitřní strana, u své střílny) a vylezou na podlahu
    let tStrelci = 0;
    for (const k of st.kusy) {
      if (k.naVuz === undefined) continue;
      const w = this.vozy[k.vazba.w], lx = (k.naVuz ? 1 : -1) * VUZ.strilna[0];
      const odkud = svetVozu(w.F, k.klid.lx, k.klid.lz), pod = svetVozu(w.F, lx, -w.ven * (VUZ.kraj + 0.5));
      k.naVoze = { lx, t0: w.tKlid + T_LIDE + 1.5 + 2 * k.naVuz };
      k.naVoze.t1 = k.naVoze.t0 + Math.hypot(pod[0] - odkud[0], pod[1] - odkud[1]) / V_TLAK;
      k.naVoze.t2 = k.naVoze.t1 + T_VYLEZ;
      tStrelci = Math.max(tStrelci, k.naVoze.t2);
    }
    // zdroje palby: střílny ve stěně (střelci na voze), střílny boudy (hákovnice), houfnice v mezerách ústím ven;
    // od = odkdy střílí – střelec je na voze, vůz stojí na místě, houfnice je v mezeře (Martin 2026-12-14: útok začne
    // ještě během zavírání, střílí se jen ze stojících vozů)
    const vy = (x, z) => (this.vyska ? this.vyska(x, z) : 0);
    const zdroje = [], strelci = new Map();
    for (const k of st.kusy) if (k.naVoze) strelci.set(`${k.vazba.w}|${k.naVuz}`, k);
    for (const w of V.filter((w) => w.krajni)) for (const sg of [-1, 1]) {
      const strelec = strelci.get(`${w.n}|${sg > 0 ? 1 : 0}`);
      for (const [zdroj, [lx, ly, lz]] of [["ručnice", VUZ.strilna], ["hákovnice", VUZ.bouda]]) {
        const [x, z] = svetVozu(w.F, sg * lx, w.ven * lz);
        const z_ = { zdroj, bod: [x, vy(w.F[0], w.F[1]) + VUZ.podlaha + ly, z], smer: w.rotVen, vuz: w.n, od: w.tFin + T_LIDE };
        if (zdroj === "ručnice") Object.assign(z_, { strelec, od: strelec.naVoze.t2 });
        zdroje.push(z_);
      }
    }
    for (const g of H) {
      const [x, z, th] = g.draha.poz(g.sKonec), rot = th + Math.PI;
      zdroje.push({ zdroj: "houfnice", bod: [x + 0.75 * Math.cos(rot), vy(x, z) + 1.2, z - 0.75 * Math.sin(rot)], smer: rot, vuz: g.n, od: g.tU + T_VYPREZ });
    }

    // --- Martin 2026-12-16: desátníci (pěšky) – kde jejich vůz zastaví, odejdou za lidi (v bocích za haufce) ----------
    // kudy půjdou koně, tam desátník nestojí: ve vlastních souřadnicích (u podél řady, v od řady) člověk zvětšený o půl
    // šířky spřežení; když tudy po zastavení vozu půjde kterékoli spřežení, odejde méně daleko, případně se postaví blíž
    // k vozům
    const trasyKoni = [...V, ...H].map((w) => w.trasa).filter(Boolean), CLOVEK = 0.3, KUN_OKRAJ = 1.2;
    const volno = (q, d, v0, v1, t0, t1 = Infinity) => trasyKoni.every((tr) => {
      const c = Math.cos(q[2]), sn = Math.sin(q[2]), mist = (p) => [(p.x - q[0]) * c - (p.z - q[1]) * sn, d * ((p.x - q[0]) * sn + (p.z - q[1]) * c)];
      for (let j = 1; j < tr.k.length; j++) {
        const a = tr.k[j - 1], b = tr.k[j];
        if (b.t < t0 || a.t > t1) continue;
        const [au, av] = mist(a), [bu, bv] = mist(b), U = CLOVEK + KUN_OKRAJ, v0_ = v0 - U, v1_ = v1 + U;
        if (Math.max(au, bu) < -U || Math.min(au, bu) > U || Math.max(av, bv) < v0_ || Math.min(av, bv) > v1_) continue;
        let u0 = 0, u1 = 1;
        const orez = (p, r) => { if (Math.abs(p) < 1e-12) return r >= 0; const x = r / p; if (p < 0) { if (x > u1) return false; u0 = Math.max(u0, x); } else { if (x < u0) return false; u1 = Math.min(u1, x); } return true; };
        if (orez(-(bu - au), au + U) && orez(bu - au, U - au) && orez(-(bv - av), av - v0_) && orez(bv - av, v1_ - av)) return false;
      }
      return true;
    });
    // desátník jde krokem: na vnější straně zadní zatáčky (desátníci zadku jdou vně řady, o DESATNIK.lz) by šel rychleji,
    // proto na oblouku zaostává (dráhu vozu po oblouku ujde pomaleji) a po zastavení vozu dojde
    const r = OBLOUK, lzP = DESATNIK.lz, A = (Math.PI / 2) * r, B = (A * (r + lzP)) / r;
    const vnejsi = (sd) => (sd <= 0 ? sd : sd <= B ? (sd * r) / (r + lzP) : sd - (A * lzP) / r);
    this.desatnici = st.jednotky.filter((j) => j.desatnik).map((j) => {
      const w = this.vozy[j.desatnik.w], d = j.desatnik.d, LX = TELO - w.R / 2, q = this.pozNaDraze(w, w.pre + LX);
      const efekt = w.predni ? (sd) => sd : vnejsi, zaost = w.pre + LX - efekt(w.pre + LX);
      const tC = w.tU + zaost / V_TLAK, tZa = tC + 1;   // dojde na místo, otočí se a jde za lidi
      const konec = (za) => tZa + Math.abs(za - DESATNIK.lzStoji) / V_TLAK;
      // cestou (od zastavení, než dojde) a pak na místě
      const lze = (za) => volno(q, d, Math.min(za, DESATNIK.lzStoji), Math.max(za, DESATNIK.lzStoji), w.tU - 2, konec(za) + 1) && volno(q, d, za, za, konec(za));
      let za = w.i < HAUFCI.od ? DESATNIK.zaCelo : w.predni ? DESATNIK.za : DESATNIK.zaZadek;
      while (za > DESATNIK.lzStoji && !lze(za)) za -= 0.25;
      if (za <= DESATNIK.lzStoji) for (za = DESATNIK.lzStoji; za > 4.5 && !lze(za); za -= 0.25);
      return { kusy: [j.kusy.pesak], w, d, za, LX, efekt, zaost, tC, tZa, tZaKonec: konec(za) };
    });
    // na startu stojí tam, kde jeho vůz vyrazí (vozy pochodové sestavy se v t2 srovnají o kousek – desátník neposkočí)
    const start = this.polohy(this.t2);
    for (const ds of this.desatnici) {
      ds.sStart = Math.min(start[ds.w.n][3], ds.w.pre);
      const q = this.pozNaDraze(ds.w, ds.efekt(ds.sStart + ds.LX)), k = ds.kusy[0];
      k.x = k.px = q[0] + ds.d * DESATNIK.lz * Math.sin(q[2]);
      k.z = k.pz = q[1] + ds.d * DESATNIK.lz * Math.cos(q[2]);
    }

    // --- Martin 2026-12-16: haufci po stu za boky krajních řad -----------------------------------------------------
    this.haufci = this.naplanujHaufce(st, V, H);

    // --- Martin 2026-12-16: dva haufy na placu z lidí od placních vozů ---------------------------------------------
    this.tHaufy = Math.max(this.naplanujHaufy(lidePlacu, V, brany), ...this.haufci.map((h) => h.konec));

    // kroky
    const bezBran = V.filter((w) => !w.brana && !w.drzena);
    const konecBoku = Math.max(...bezBran.filter((w) => w.predni).map((w) => w.tFin));
    const konecZadku = Math.max(konecBoku, ...bezBran.filter((w) => !w.predni).map((w) => w.tFin), ...H.map((g) => g.tU + T_VYPREZ));
    this.tH = Math.max(konecZadku, ...V.map((w) => w.tFin)) + 0.5;
    const zavirani = [
      { trvani: T_STOJI, popis: "Tisíc vozů ve čtyřech řadách, krajní „puoldruhéhokrát“ delší než prostřední, „aby se zavříti mohl předek i zadek“; u každého vozu jeho lidé." },
      { trvani: konecBoku - t2, popis: "Předek: čela krajních řad se stočí k sobě, „aby jeden na druhého korúhev hleděl … aby rovně vozy zavřeli“. Vůz dojede se zápřahem, koně se vypřáhnou a vůz dotlačí jeho lidé. Houfnice jedou vně vedle krajních řad; jakmile stojí oba vozy u mezery, koně houfnici vtáhnou do mezery, ústím ven. Koně jdou na plac jeho otevřeným čelem; až ho prostřední řady zavřou, branami v bocích placu (branní vůz uhne stranou)." },
      { trvani: konecZadku - konecBoku, popis: "Zadek: vozy, „kteříž nazad ostaveni k zavření budú“, zavřou zadek; ostatní za prvním z nich se dotáhnou, než se pohne. Houfnice zadku přejedou za roh, až projede poslední vůz. Vozy zadku placu čekají vypřažené za rohem, koně jdou na plac jeho otevřeným zadkem." },
      { trvani: this.tH - konecZadku, popis: "Lidé dotlačí branní vozy a zatlačí celý zadek placu – koně stojí v ohradě z vozů." },
      { trvani: 0, popis: "Hradba je zavřená. Lidé u vozů stojí čelem ven, z každého krajního vozu vylezou dva střelci na vůz." },
    ];
    const konecZavirani = Math.max(this.tH + T_HOTOVO + Math.max(0, this.tKone - this.tH), tStrelci + 5, this.tHaufy + T_HOTOVO);
    zavirani[zavirani.length - 1].trvani = konecZavirani - this.tH;
    // Martin 2026-12-14: šik 8000 pod tureckou korouhví vyjede zpoza okraje terénu ještě během zavírání, aby stracence
    // dorazily k zadku těsně po jeho zavření (vozy zadku krajních řad a houfnice zadku na místě) – utok.js
    this.tZadek = Math.max(...V.filter((w) => w.krajni && !w.predni).map((w) => w.tFin), ...H.filter((g) => g.kde === "zadek").map((g) => g.tU));
    this.utok = new Utok(st.nepritel, obrysH, zdroje, { okraj: OKRAJ, tZadek: this.tZadek, vyska: this.vyska });
    // Martin 2026-12-16: jakmile začne nepřítel vyjíždět zpoza okraje terénu, kazeťák vrátí rychlost na 1× (index.html)
    this.tZpomalit = this.utok.tA;
    // kroky zavírání a útoku podle času začátku (útok začíná během zavírání zadku)
    const zacatky = [];
    let t0 = 0;
    for (const k of zavirani) { zacatky.push({ t: t0, popis: k.popis }); t0 += k.trvani; }
    t0 = this.utok.tA;
    for (const k of this.utok.kroky) { zacatky.push({ t: t0, popis: k.popis }); t0 += k.trvani; }
    const konec = Math.max(konecZavirani, t0);
    zacatky.sort((a, b) => a.t - b.t);
    this.kroky = zacatky.map((k, i) => ({ trvani: (zacatky[i + 1]?.t ?? konec) - k.t, popis: k.popis }));
    this.delka = konec;
    this.restart();
  }
  restart() {
    this.t = 0;
    this.vystrely = [];
    for (const k of this.kusy) { k.px = k.x; k.pz = k.z; k.prot = k.rot; k.ujeto = 0; k.py = this.vyska ? this.vyska(k.x, k.z) : 0; k.stoji = false; }
    this.utok?.restart();
    this.popis = this.kroky[0].popis;
  }
  // Martin 2026-12-16: haufci po stu za boky krajních řad (HAUFCI). Blok haufce stojí za prostředními vozy svého
  // úseku; lidé (bez střelců, ti jsou na vozech) do něj přejdou, až stojí všechny vozy úseku, jejich lidé se postavili
  // za vozy, střelci odešli na vozy, desátník couvl a žádný kůň už blokem nepůjde (vypřažení koně jdou rovně dovnitř
  // až za haufce a pak do strany). Trasa lidí je k.haufTr; vrací seznam haufců.
  naplanujHaufce(st, V, H) {
    const posadka = new Map(), strelciVozu = new Map();
    for (const k of st.kusy) if (k.lide !== undefined && this.vozy[k.lide]?.krajni) {
      const m = k.naVuz === undefined ? posadka : strelciVozu;
      if (!m.has(k.lide)) m.set(k.lide, []);
      m.get(k.lide).push(k);
    }
    // kdy naposledy jde kterékoli spřežení (koně od vozů i houfnic) obdélníkem x0..x1 × z0..z1 (Liang–Barsky)
    const trasy = [...V, ...H].map((w) => w.trasa).filter(Boolean);
    const posledniPruchod = (x0, x1, z0, z1) => {
      let tMax = -Infinity;
      for (const tr of trasy) for (let j = 1; j < tr.k.length; j++) {
        const a = tr.k[j - 1], b = tr.k[j];
        if (Math.max(a.x, b.x) < x0 || Math.min(a.x, b.x) > x1 || Math.max(a.z, b.z) < z0 || Math.min(a.z, b.z) > z1) continue;
        let u0 = 0, u1 = 1;
        const orez = (p, q) => {
          if (Math.abs(p) < 1e-12) return q >= 0;
          const r = q / p;
          if (p < 0) { if (r > u1) return false; u0 = Math.max(u0, r); } else { if (r < u0) return false; u1 = Math.min(u1, r); }
          return true;
        };
        const dx = b.x - a.x, dz = b.z - a.z;
        if (orez(-dx, a.x - x0) && orez(dx, x1 - a.x) && orez(-dz, a.z - z0) && orez(dz, z1 - a.z)) tMax = Math.max(tMax, a.t + u1 * (b.t - a.t));
      }
      return tMax;
    };
    const desX = this.desatnici.map((ds) => ({ ds, x: this.pozNaDraze(ds.w, ds.w.pre + TELO - ds.w.R / 2)[0] }));
    const haufci = [];
    for (const rada of this.rady.filter((r) => r[0].krajni)) {
      for (let i = HAUFCI.od; i <= HAUFCI.do;) {
        const n = i === HAUFCI.od ? HAUFCI.prvni : HAUFCI.do - i + 1 < 2 * HAUFCI.vozu ? HAUFCI.do - i + 1 : HAUFCI.vozu;
        const vozy = rada.slice(i, i + n), ks = vozy.flatMap((w) => posadka.get(w.n) || []);
        i += n;
        const d = st.jednotky[vozy[0].n].stranaLidi, Z = vozy[0].F[1], xs = vozy.map((w) => w.F[0]);
        // blok za vozy svého úseku (mezi haufci aspoň 1,6 m); u zadního rohu až HAUFCI.roh od zadku – tudy jdou koně
        // posledních vozů zadku rovně dovnitř za lidi. Čtyři řady; větší haufec stojí v souborech o kus blíž, a kdyby
        // byly soubory natěsno (pod 0,9 m), má řadu navíc (haufec u zadního rohu pět)
        const pulVozu = KORBA.delovy + SPARA / 2, lo = Math.max(Math.min(...xs) - pulVozu + 0.8, XZ + HAUFCI.roh), hi = Math.max(...xs) + pulVozu - 0.8;
        let rad = HAUFCI.rad;
        while ((hi - lo) / (Math.ceil(ks.length / rad) - 1) < 0.9) rad++;
        const F = Math.ceil(ks.length / rad), cx = (lo + hi) / 2;
        const roz = Math.min(HAUFCI.roz, (hi - lo) / (F - 1)), pul = ((F - 1) / 2) * roz;
        // obdélník bloku: lidé (0,3 m) a kolem půl spřežení (2,3 m)
        const zA = Z + d * (HAUFCI.lz - 0.3), zB = Z + d * (HAUFCI.lz + (rad - 1) * HAUFCI.roz + 0.3), R = 2.6;
        const tKone = posledniPruchod(cx - pul - 0.3 - R, cx + pul + 0.3 + R, Math.min(zA, zB) - R, Math.max(zA, zB) + R);
        const tDes = Math.max(-Infinity, ...desX.filter((q) => q.ds.w.q === vozy[0].q && Math.abs(q.x - cx) < pul + 2).map((q) => q.ds.tZaKonec));
        const t0 = Math.max(...vozy.map((w) => w.tKlid + T_LIDE + T_OTOC_VEN + 0.5),
          ...vozy.flatMap((w) => (strelciVozu.get(w.n) || []).map((k) => k.naVoze.t1 + 0.5)), tKone + 1, tDes + 0.5);
        // místa: lidé každého vozu dostanou místa v bloku za svým vozem (soubory po čtyřech do hloubky postupně podél
        // řady); ve voze jdou do přednější řady, kdo stojí blíž vozu, a v řadě podle toho, kde stojí podél řady – každý
        // jen kousek, cesty se skoro nekříží
        const smer = Math.sign(xs[xs.length - 1] - xs[0]) || 1;   // podél řady od prvního vozu úseku
        const mista = ks.map((_, n) => ({ x: cx - smer * pul + smer * Math.floor(n / rad) * roz, r: n % rad }));
        let konec = 0, n0 = 0;
        for (const w of vozy) {
          const lid = ks.filter((k) => k.lide === w.n).map((k) => { const [x, z] = svetVozu(w.F, k.klid.lx, k.klid.lz); return { k, x, z, lz: Math.abs(k.klid.lz) }; });
          const m = mista.slice(n0, n0 + lid.length);
          n0 += lid.length;
          lid.sort((a, b) => a.lz - b.lz);
          let i = 0;
          for (let r = 0; r < rad; r++) {
            const mr = m.filter((q) => q.r === r).sort((a, b) => a.x - b.x), lr = lid.slice(i, i + mr.length).sort((a, b) => a.x - b.x);
            i += mr.length;
            lr.forEach((q, j) => {
              const tr = new Trasa(t0, q.x, q.z, w.rotVen + (q.k.venOdchylka || 0));
              tr.jdi(mr[j].x, Z + d * (HAUFCI.lz + r * HAUFCI.roz)).hotovo(w.rotVen + (q.k.venOdchylka || 0) * 0.5);
              q.k.haufTr = tr;
              konec = Math.max(konec, tr.konec + T_OTOC);
            });
          }
        }
        haufci.push({ rada: vozy[0].q.jm, sg: vozy[0].sg, vozy: [vozy[0].i, vozy[vozy.length - 1].i], lidi: ks.length, rad, t0, konec, x0: cx - pul, x1: cx + pul, z: [zA, zB] });
      }
    }
    return haufci;
  }
  // Martin 2026-12-16: lidé od placních vozů přejdou krokem do dvou haufů na placu. Ke svému haufu jdou na každé
  // straně branou v boku placu (přední hauf branou u 73. vozu, zadní u 127.), jakmile jí prošli koně a stojí na
  // místech. Venku ve třech zástupech kolem placu za stojícími lidmi: vůz po voze od brány, celá posádka naráz,
  // zástup vpředu (ve směru k bráně) nejblíž placu, takže se zástupy nekříží; napřed vozy před branou, pak za ní.
  // Branou a uvnitř placu podél boku (tam koně nestojí) k haufu; v haufu napřed první řada, v ní od osy placu ven,
  // podle toho, kdo dojde dřív. Nakonec posádka branního vozu, která mezitím bránu zavřela (vůz dotlačila zpátky).
  // Trasa lidí je k.haufTr; vrací, kdy stojí poslední.
  naplanujHaufy(lidePlacu, V, brany) {
    const V_CHUZE = V_TLAK, rotVen = (k) => this.vozy[k.lide].rotVen + (k.venOdchylka || 0);
    // pruh kolem placu odsazený o vně řady placu – od středu čela po střed zadku strany sg (rohy oblouky po 15°)
    const obvod = (sg, o) => {
      const r = OBLOUK + o, P = [[XRP + o, 0]], N = 6;
      for (let k = 0; k <= N; k++) { const f = (k / N) * (Math.PI / 2); P.push([XRP - OBLOUK + r * Math.cos(f), sg * (ZM - OBLOUK + r * Math.sin(f))]); }
      for (let k = 0; k <= N; k++) { const f = (k / N) * (Math.PI / 2); P.push([XZP + OBLOUK - r * Math.sin(f), sg * (ZM - OBLOUK + r * Math.cos(f))]); }
      P.push([XZP - o, 0]);
      const s = [0];
      for (let k = 1; k < P.length; k++) s.push(s[k - 1] + Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]));
      return { P, s };
    };
    // nejbližší bod pruhu → { s (dráha po pruhu), x, z, tx, tz (směr pruhu) }
    const promitni = (L, x, z) => {
      let nej = null;
      for (let k = 1; k < L.P.length; k++) {
        const [ax, az] = L.P[k - 1], dx = L.P[k][0] - ax, dz = L.P[k][1] - az, l = Math.hypot(dx, dz);
        const u = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (l * l))), px = ax + u * dx, pz = az + u * dz, d = Math.hypot(px - x, pz - z);
        if (!nej || d < nej.d) nej = { d, s: L.s[k - 1] + u * l, x: px, z: pz, tx: dx / l, tz: dz / l };
      }
      return nej;
    };
    // lomy pruhu mezi drahami s0 a s1 (bez krajních), ve směru od s0 k s1
    const mezi = (L, s0, s1) => {
      const idx = L.P.map((_, k) => k).filter((k) => L.s[k] > Math.min(s0, s1) + 1e-6 && L.s[k] < Math.max(s0, s1) - 1e-6);
      return (s1 > s0 ? idx : idx.reverse()).map((k) => L.P[k]);
    };
    const posadka = new Map();
    for (const k of lidePlacu) { if (!posadka.has(k.lide)) posadka.set(k.lide, []); posadka.get(k.lide).push(k); }
    let konec = 0;
    for (const h of this.haufy) for (const sg of [-1, 1]) {
      const b = brany.find((q) => q.sg === sg && q.w.i === h.brana), wb = b.w, L = PRUH_VEN.map((o) => obvod(sg, o));
      const sBrany = promitni(L[1], b.x, sg * (ZM + PRUH_VEN[1])).s;
      const vozy = V.filter((w) => !w.krajni && w.sg === sg && w.i >= h.vozy[0] && w.i < h.vozy[1] && w !== wb)
        .map((w) => { const s = promitni(L[1], w.F[0], w.F[1]).s; return { w, pred: s < sBrany, dal: Math.abs(s - sBrany) }; });
      // branou až stojí její koně na placu; venku u brány až prošli koně, kteří před ní čekali v uličce
      const tKone = Math.max(b.tZavrit, ...b.kone.map((w) => w.trasa.konec)) + 3, tUlicka = b.tZavrit + 2 + 65 / V_CHUZE;
      const lide = [];
      let tProsli = 0;                                    // kdy prošel poslední z předchozího proudu branou do placu
      for (const pred of [true, false]) {
        const tau = pred ? -1 : 1;                        // kudy jdou podél boku k bráně (x)
        let tw = -Infinity, tKonecProudu = tProsli;
        for (const { w } of vozy.filter((o) => o.pred === pred).sort((a, c) => a.dal - c.dal)) {
          const ks = posadka.get(w.n);
          if (!ks) continue;
          // zástup vpředu (ve směru k bráně) jde nejblíž placu
          const p1 = promitni(L[1], w.F[0], w.F[1]), sm = pred ? 1 : -1, ux = Math.cos(w.F[2]), uz = -Math.sin(w.F[2]);
          const vpred = (ux * p1.tx + uz * p1.tz) * sm;
          const zastupy = [...new Set(ks.map((k) => k.klid.lx))].sort((a, c) => (c - a) * vpred);
          const cesty = ks.map((k) => {
            const f = zastupy.indexOf(k.klid.lx), o = PRUH_VEN[f], [kx, kz] = svetVozu(w.F, k.klid.lx, k.klid.lz);
            const xT = b.x + tau * (f - 1) * ZASTUP, g = h.smer * tau > 0 ? 2 - f : f;
            const p0 = promitni(L[f], kx, kz), sT = promitni(L[f], xT, sg * (ZM + o)).s;
            const body = [[p0.x, p0.z], ...mezi(L[f], p0.s, sT), [xT, sg * (ZM + o)]];
            let d = 0, px = kx, pz = kz;
            for (const [x, z] of body) { d += Math.hypot(x - px, z - pz); px = x; pz = z; }
            body.push([xT, sg * PRUH_UVNITR[g]]);         // branou do placu
            return { k, kx, kz, body, g, xT, d };
          });
          const prvni = Math.min(...cesty.map((q) => q.d)) / V_CHUZE;
          const t0 = (tw = Math.max(tw + DT_VUZ, w.tKlid + T_LIDE + T_OTOC_VEN + 0.5, tKone - prvni, tUlicka - prvni, tProsli + 3 - prvni));
          for (const q of cesty) {
            const tr = new Trasa(t0, q.kx, q.kz, rotVen(q.k));
            for (const [x, z] of q.body) tr.jdi(x, z);
            lide.push({ k: q.k, tr, g: q.g, xT: q.xT });
            tKonecProudu = Math.max(tKonecProudu, tr.konec);
          }
        }
        tProsli = tKonecProudu;
      }
      // brána se zavře, až jí prošel poslední: posádka branního vozu ho dotlačí zpátky a jde do haufu za ostatními
      wb.tTlak = b.tZavrit = Math.max(wb.tTlak, tProsli + 1);
      wb.tFin = wb.tTlak + Math.abs(wb.sFin - wb.pre) / V_TLAK;
      wb.tKlid = Math.max(wb.tKlid, wb.tFin);
      const ks = posadka.get(wb.n) || [], t0 = wb.tKlid + T_LIDE + T_OTOC_VEN + 0.5;
      const zastupy = [...new Set(ks.map((k) => k.klid.lx))].map((lx) => [lx, svetVozu(wb.F, lx, 0)[0]]).sort((a, c) => h.smer * (c[1] - a[1]));
      for (const k of ks) {
        const [kx, kz] = svetVozu(wb.F, k.klid.lx, k.klid.lz), g = zastupy.findIndex((q) => q[0] === k.klid.lx);
        lide.push({ k, tr: new Trasa(t0, kx, kz, rotVen(k)).jdi(kx, sg * PRUH_UVNITR[g]), g, xT: kx });
      }
      // místa v haufu: každý zástup plní svůj pás řad – nejvnější (nejdál od osy placu) přední řady, nejvnitřnější
      // zadní; v pásu napřed přední řada, v řadě od osy placu ven, podle toho, kdo k haufu dojde dřív. Kdo odbočí do
      // řady, nepřejde zástup, který jde ještě dál. Řadu na rozhraní pásů dělí dva zástupy: vnitřní místa první lidé
      // dalšího zástupu, vnější poslední lidé předchozího (přijdou později, za ty vnitřní nejdou).
      const prichod = (q) => q.tr.konec + (h.smer * (h.x1 - q.xT)) / V_CHUZE;
      let c = 0, volno = h.naRadu;                        // řada a kolik vnitřních míst v ní je volných
      for (const g of [0, 1, 2]) {
        const P = lide.filter((q) => q.g === g).sort((a, b2) => prichod(a) - prichod(b2)), mista = [];
        const a = Math.min(volno, P.length);
        for (let j = 0; j < a; j++) mista.push([c, j]);
        if (a === volno) { c++; volno = h.naRadu; }
        let zbyva = P.length - a;
        for (; zbyva >= h.naRadu; zbyva -= h.naRadu, c++) for (let j = 0; j < h.naRadu; j++) mista.push([c, j]);
        if (zbyva > 0) {                                  // neúplná řada: vnější místa (poslední pás vnitřní)
          const j0 = g < 2 ? h.naRadu - zbyva : 0;
          for (let j = j0; j < j0 + zbyva; j++) mista.push([c, j]);
          volno = h.naRadu - zbyva;
        }
        P.forEach((q, n) => {
          const [cc, j] = mista[n], xc = h.x0 - h.smer * cc * RAD, zc = sg * (ROZ / 2 + j * ROZ);
          q.tr.jdi(xc, sg * PRUH_UVNITR[q.g]).jdi(xc, zc).hotovo(h.smer > 0 ? 0 : Math.PI);
          q.k.haufTr = q.tr;
          konec = Math.max(konec, q.tr.konec + T_OTOC);
        });
      }
    }
    return konec;
  }
  // poloha na dráze; branní vůz těsně před svým stáním uhne o BRANA_BOK dovnitř placu (a tak ho i dotlačí)
  pozNaDraze(w, s) {
    const [x, z, th] = naDraze(s, w.roh, w.Z, w.sg);
    if (!w.brana) return [x, z, th];
    const u = (s - w.sH) / 12, lat = BRANA_BOK * plynule(u), dlat = u > 0 && u < 1 ? (BRANA_BOK * 6 * u * (1 - u)) / 12 : 0, b = w.bokZn;
    return [x + lat * b * Math.sin(th), z + lat * b * Math.cos(th), th - Math.atan(b * dlat)];
  }
  // poloha vozu na dráze s; rohové vozy zadku hradby za koncem dráhy dotlačí a natočí posádka (w.natoc)
  pozVozu(w, s) {
    const g = w.natoc && s > w.natoc[0].s0 && (w.natoc.find((g) => s <= g.s1) || w.natoc[w.natoc.length - 1]);
    return g ? g.poz(Math.min(1, (s - g.s0) / (g.s1 - g.s0))) : this.pozNaDraze(w, s);
  }
  // dráha houfnice v čase t
  sHouf(g, t) {
    if (t <= this.t2) return 0;
    for (const u of g.useky) { if (t < u.t1) return u.s0 + V_JIZDA * (t - u.t0); if (t < u.td) return u.s1; }
    return g.sKonec;
  }
  // dráha vozu v čase t (sPred: dráha předchozího vozu téže řady ve stejném čase)
  sVozu(w, t, sPred) {
    if (t >= w.tU) {
      if (w.drzena) {                                     // vůz zadku placu: natěsno za roh, pak s celým zadkem na místo
        if (t < w.tTlak) return w.pre + Math.min(w.sCek - w.pre, V_TLAK * Math.max(0, t - w.tTlak1));
        return w.sCek + Math.min(w.sFin - w.sCek, V_TLAK * (t - w.tTlak));
      }
      return t < w.tTlak ? w.pre : w.pre + Math.sign(w.sFin - w.pre) * Math.min(Math.abs(w.sFin - w.pre), V_TLAK * (t - w.tTlak));
    }
    const uvolnen = w.tRel !== undefined && t >= w.tRel, F = w.krajni && w.predni ? R : R_FRONTA;
    let s = Math.min(uvolnen ? w.sRel + V_JIZDA * (t - w.tRel) : w.s0 + V_JIZDA * (t - this.t2), w.pre);
    const p = w.pred;
    if (!uvolnen) {
      if (p && p.roh !== w.roh) s = Math.min(s, this.pozNaDraze(p, sPred)[0] - (w.roh - OBLOUK) - F);   // první vůz zadku za posledním boku
    }
    if (w.brana && p) s = Math.min(s, t < w.tDoj ? Math.min(sPred - F, w.sH) : w.sDoj + V_JIZDA * (t - w.tDoj));
    else if (p && p.roh === w.roh) s = Math.min(s, t < w.tDoj ? sPred - F : w.zaBranou ? w.sDoj + V_JIZDA * (t - w.tDoj) : Math.min(w.sDoj + V_JIZDA * (t - w.tDoj), sPred - S_POTAHEM));
    return s;
  }
  // polohy všech vozů v čase t → pole [x, z, natočení] po indexech jednotek
  polohy(t) {
    const poz = new Array(this.vozy.length).fill(null);
    for (const rada of this.rady) {
      let sPred = 0;
      for (const w of rada) {
        const n = w.n;
        const s = t < this.t2 ? w.s0 : this.sVozu(w, t, sPred);
        poz[n] = t < this.t2 ? [w.x, w.Z, 0, s] : [...this.pozVozu(w, s), s];   // [x, z, natočení, dráha]
        sPred = s;
      }
    }
    return poz;
  }
  posun(k, x, z, rot) {
    const d = Math.hypot(x - k.px, z - k.pz);
    if (d > 1e-6 && this.vyska) k.py = this.vyska(x, z);
    k.ujeto += k.vzad ? -d : d;                           // houfnice jede ocasem napřed – kola se točí pozpátku
    k.px = x; k.pz = z; k.prot = rot;
    k.stoji = d < 1e-6;                                   // kdo stojí, stojí v klidu (pěší nohy u sebe – Dav)
  }
  update(dt) {
    if (this.t > this.delka + this.pauza) this.restart();
    this.t += dt;
    const t = Math.min(this.t, this.delka);
    const poz = this.polohy(t);
    for (let n = 0; n < this.vozy.length; n++) {
      const w = this.vozy[n];
      if (!w) continue;
      const [x, z, th, s] = poz[n];
      this.posun(w.kusy.vuz, x, z, th);
      // koně s vozkou: zapřažení jdou po dráze před vozem (v rohu zatáčí dřív než vůz), vypřažení po své trase
      const [bx, bz, h] = t >= w.trasa.k[0].t ? w.trasa.poloha(t) : t < this.t2 ? [x + TELO, z, 0] : this.pozNaDraze(w, s + TELO);
      const kx = bx - TELO * Math.cos(h), kz = bz + TELO * Math.sin(h), kth = h;
      this.posun(w.kusy.tym, kx, kz, kth);
      this.posun(w.kusy.vozka, kx, kz, kth);
    }
    for (const g of this.houf) {                          // houfnice za spřežením (ústí dozadu), pak koně po své trase
      const sH = this.sHouf(g, t), [x, z, th] = g.draha.poz(sH);
      this.posun(g.kusy.houfnice, x, z, th + Math.PI);
      const [bx, bz, h] = t >= g.trasa.k[0].t ? g.trasa.poloha(t) : g.draha.poz(sH + TELO);
      const kx = bx - TELO * Math.cos(h), kz = bz + TELO * Math.sin(h);
      this.posun(g.kusy.tym, kx, kz, h);
      this.posun(g.kusy.vozka, kx, kz, h);
    }
    const svet = (p, lx, lz) => { const c = Math.cos(p[2]), s = Math.sin(p[2]); return [p[0] + lx * c + lz * s, p[1] - lx * s + lz * c]; };
    for (const k of this.kusy) {
      const v = k.vazba;
      if (!v) continue;
      const p = poz[v.w];
      // lidé u vozu: jdou u zápřahu po dráze vozu (Martin 2026-12-13: v rohu zatáčejí s koňmi, ne rovně podle vozu
      // – jinak jimi koně projdou), když vůz stojí, čekají vedle něj, pak tlačí a zůstanou u vozu
      const w = this.vozy[v.w], ven = p[2] + v.ven, q = this.pozNaDraze(w, p[3] + v.lx);
      let x = q[0] + v.lz * Math.sin(q[2]), z = q[1] + v.lz * Math.cos(q[2]), rot = q[2] + v.lrot;
      if (t > w.tU) {                                      // vůz stojí: čekají vedle něj, mezera před ním zůstane volná
        const [cx, cz] = svet(p, k.ceka.lx, k.ceka.lz), e = plynule((t - w.tU) / T_LIDE);
        x += (cx - x) * e; z += (cz - z) * e; if (e > 0.5) rot = ven;
      }
      const tT = w.drzena && t < w.tTlak - T_VYPREZ ? w.tTlak1 : w.tTlak;   // vozy zadku placu tlačí dvakrát
      if (t > tT - T_VYPREZ) {
        const [tx, tz] = svet(p, k.tlak.lx, k.tlak.lz), e = plynule((t - tT + T_VYPREZ) / T_LIDE);
        x += (tx - x) * e; z += (tz - z) * e; if (e > 0.5) rot = p[2];
      }
      if (w.drzena && t > w.tCek && t < w.tTlak - T_VYPREZ) {   // postavený natěsno: čekají zase vedle vozu
        const [cx, cz] = svet(p, k.ceka.lx, k.ceka.lz), e = plynule((t - w.tCek) / T_LIDE);
        x += (cx - x) * e; z += (cz - z) * e; if (e > 0.5) rot = ven;
      }
      if (t > w.tKlid) {                                   // nakonec stojí za vozem (i v zadním rohu uvnitř hradby)
        const [ax, az] = svet(p, k.tlak.lx, k.tlak.lz), [bx, bz] = svet(p, k.klid.lx, k.klid.lz), e = plynule((t - w.tKlid) / T_LIDE);
        x = ax + (bx - ax) * e; z = az + (bz - az) * e; if (e > 0.5) rot = ven;
        // Martin 2026-12-14: vůz stojí na místě – lidé se otočí čelem ven z hradby (brání ji)
        if (t > w.tKlid + T_LIDE) rot = otoc(ven, w.rotVen + (k.venOdchylka || 0), (t - w.tKlid - T_LIDE) / T_OTOC_VEN);
      }
      // Martin 2026-12-16: kde by je jejich spřežení přejelo (zatáčky, vypřahání v rohu), lidé krokem popojdou stranou
      // mimo tělo spřežení a pak pokračují po své dráze (plynule – čím blíž spřežení, tím dál stranou)
      {
        const tm = w.kusy.tym, c = Math.cos(tm.prot), sn = Math.sin(tm.prot), bx = tm.px + TELO * c, bz = tm.pz - TELO * sn;
        const du = (x - bx) * c - (z - bz) * sn, dv = (x - bx) * sn + (z - bz) * c;
        const kam = UHNI.b * plynule((UHNI.a + UHNI.nabeh - Math.abs(du)) / UHNI.nabeh);
        if (Math.abs(dv) < kam) { const o = (dv < 0 ? -kam : kam) - dv; x += o * sn; z += o * c; }
      }
      let nad = 0;                                         // výška nad zemí (střelec na voze)
      const nv = k.naVoze;
      if (nv && t > nv.t0) {                               // dva střelci krajního vozu: k vozu a na podlahu u střílny
        const odkud = [x, z], pod = svet(p, nv.lx, -w.ven * (VUZ.kraj + 0.5)), na = svet(p, nv.lx, -w.ven * VUZ.strelec);
        if (t < nv.t1) {
          const u = (t - nv.t0) / (nv.t1 - nv.t0);
          x = odkud[0] + (pod[0] - odkud[0]) * u; z = odkud[1] + (pod[1] - odkud[1]) * u;
          rot = Math.atan2(-(pod[1] - odkud[1]), pod[0] - odkud[0]);
        } else {
          const u = plynule((t - nv.t1) / T_VYLEZ);
          x = pod[0] + (na[0] - pod[0]) * u; z = pod[1] + (na[1] - pod[1]) * u;
          nad = VUZ.podlaha * plynule(Math.min(1, (t - nv.t1) / (0.7 * T_VYLEZ)));
          rot = w.rotVen;
        }
      }
      if (k.haufTr && t > k.haufTr.k[0].t) [x, z, rot] = k.haufTr.poloha(t);   // lidé od placních vozů jdou do haufu
      this.posun(k, x, z, rot);
      if (nad > 0) k.py = (this.vyska ? this.vyska(w.kusy.vuz.px, w.kusy.vuz.pz) : 0) + nad;
    }
    // Martin 2026-12-16: desátník (pěšky) jde s pátým vozem úseku (o půl rozestupu za jeho koňmi, na straně jeho lidí);
    // kde vůz zastaví, zůstane (vně zadní zatáčky zaostal – dojde), otočí se a odejde za lidi, tam se postaví čelem k vozům
    for (const ds of this.desatnici) {
      const w = ds.w, s = t < this.t2 ? ds.sStart : Math.min(poz[w.n][3], w.pre);
      const se = t > w.tU ? w.pre + ds.LX - Math.max(0, ds.zaost - V_TLAK * (t - w.tU)) : ds.efekt(s + ds.LX), q = this.pozNaDraze(w, se);
      const lz = ds.d * (t > ds.tZa ? DESATNIK.lzStoji + Math.sign(ds.za - DESATNIK.lzStoji) * Math.min(Math.abs(ds.za - DESATNIK.lzStoji), V_TLAK * (t - ds.tZa))
        : DESATNIK.lz + (DESATNIK.lzStoji - DESATNIK.lz) * plynule((s - w.pre + DESATNIK.najezd) / DESATNIK.najezd));
      const kVozum = q[2] + (ds.d * Math.PI) / 2, chuze = ds.za > DESATNIK.lzStoji ? kVozum + Math.PI : kVozum;
      const rot = t < ds.tC ? q[2] : t < ds.tZaKonec ? otoc(q[2], chuze, t - ds.tC) : otoc(chuze, kVozum, (t - ds.tZaKonec) / DESATNIK.tOtoc);
      for (const k of ds.kusy) this.posun(k, q[0] + lz * Math.sin(q[2]), q[1] + lz * Math.cos(q[2]), rot);
    }
    this.utok.update(t, this.vystrely);
    let a = 0;
    this.popis = this.kroky.find((k) => (a += k.trvani) > Math.min(t, this.delka - 1e-6)).popis;
  }
}

function postavHradbu({ rozvrh, sablonyVozu, jezdci }, seed = 1490) {
  const r = rng(seed + 1000), r2 = rng(seed + 2024);      // r2: střelci na vozech a natočení čelem ven (r beze změny)
  const vyber = (pole) => pole[Math.floor(r() * pole.length)];
  const kusy = [], jednotky = [];
  const kus = (typ, x, z, rot = 0, s = 1, faze0 = 0, barvy = null) => {
    const k = { typ, x, y: 0, z, rot, s, faze0, barvy, px: x, py: 0, pz: z, prot: rot, ujeto: 0 };
    kusy.push(k);
    return k;
  };
  const pestre = (typ) => (NEPREBARVOVAT.test(typ) ? null : {
    kabat: r() < 0.35 ? null : vyber(PALETA_KABAT), nohavice: r() < 0.35 ? null : vyber(PALETA_NOHAVICE) });
  const pesak = (typ, x, z) => kus(typ, x + (r() - 0.5) * 0.3, z + (r() - 0.5) * 0.3, (r() - 0.5) * 0.12, 0.96 + 0.08 * r(), r(), pestre(typ));
  const sablony = { delovy: sablonyVozu.filter((s) => s.typ === "delovy"), proutenny: sablonyVozu.filter((s) => s.typ === "proutenny") };
  const rady = RADY.map((q) => ({ ...q, x0: -q.posun * R, x1: -(q.posun + q.vozu - 1) * R }));
  const dovnitr = (q) => (q.z < 0 ? 1 : -1);
  // lidé krajních řad jdou na vnitřní straně, prostředních na vnější (uvnitř placu budou koně)
  const kLidem = (q) => (q.vozu === 300 ? dovnitr(q) : -dovnitr(q));
  const vzory = vzoryHoufcu(rozvrh);

  // vozy a jejich lidé; vozIndex: (řada, i) → index jednotky vozu (na vozy se váží lidé a korouhve)
  const vozIndex = new Map(), lidiVozu = new Map();
  for (const rada of rady) {
    for (let i = 0; i < rada.vozu; i++) {
      const x = rada.x0 - i * R + (r() - 0.5) * 0.6, z = rada.z;
      const sab = vyber(sablony[rada.druh]), faze = r(), srsti = {};
      for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
      const vuz = kus(sab.vuz, x, z, 0, 1, faze), tym = kus(sab.tym, x, z, 0, 1, faze, srsti), vozka = kus(sab.vozka_soubor, x, z, 0, 1, faze);
      const w = jednotky.length;
      vozIndex.set(`${rada.jm}|${i}`, w);
      jednotky.push({ druh: "vuz", rada: rada.jm, i, kusy: { vuz, tym, vozka }, oteze: sab.oteze || [], otezeTymu: sab.tym });
      // 16–22 lidí u zápřahu (vzor z Heerzugu); při vypřažení se postaví k vozu a tlačí, na konci stojí za vozem.
      // U vozů zadku na opačné straně než u boku – po zatočení do zadku jsou pak uvnitř (u placu vně placu). Poslední
      // vůz zadku do zadku nezatočí (posádka ho v rohu natočí jen o kus), jeho lidé jdou jako u boku
      const K = rada.vozu === 300 ? KRUH.krajni : KRUH.prostredni, zadni = i >= K.predni && i !== K.predni + K.zadni - 1;
      // (u branních vozů prostředních řad uvnitř placu)
      const d = kLidem(rada) * (zadni ? -1 : 1) * (rada.vozu !== 300 && BRANY.includes(i) ? -1 : 1), vzor = vyber(vzory), n = Math.min(LIDI[0] + Math.floor(r() * (LIDI[1] - LIDI[0] + 1)), vzor.length), lidi = [];
      jednotky[w].stranaLidi = d;                          // místní strana vozu, kde jsou jeho lidé (desátník)
      for (let m = 0; m < n; m++) {
        const p = vzor[m], dz = d > 0 ? -p.dz : p.dz, rot = d > 0 ? -p.rot : p.rot;
        const k = kus(p.typ, x + p.dx + (r() - 0.5) * 0.3, z + dz + (r() - 0.5) * 0.2, rot, p.s, (p.faze + 0.13 * r()) % 1, pestre(p.typ));
        k.lide = w;
        k.vazba = { w, lx: k.x - x, lz: k.z - z, lrot: rot, ven: (-d * Math.PI) / 2 };
        k.ceka = { lx: ((m % 6) - 2.5) * 0.75, lz: d * (2.6 + Math.floor(m / 6) * 0.85) };
        // kde jsou lidé na straně, kam jdou vypřažení koně (krajní řady, vozy zadku placu), tlačí kolem prostředku vozu, víc
        // vzadu (Martin 2026-12-16: dřív i od přední části – s vozem pak došli tam, odkud ještě odcházeli jejich koně; víc
        // dozadu nejde, tam přijede spřežení dalšího vozu); u předního rohu (vozy 45–48) jen napůl – cesty koní se
        // v oblouku sbíhají ke středu; poslední vůz zadku se dotlačí, až jsou jeho koně pryč
        const posledni = i === K.predni + K.zadni - 1, naStraneKoni = (rada.vozu === 300 || i >= K.predni) && !posledni;
        const vzad = !naStraneKoni ? 0 : rada.vozu === 300 && i >= 45 && i <= 48 ? TLAK_VZAD / 2 : TLAK_VZAD;
        k.tlak = { lx: ((m % 8) - 3.5) * 0.55 - vzad, lz: d * (1.9 + Math.floor(m / 8) * 0.6) };
        // lidé posledního vozu boku krajní řady stojí o kus dál od zadního rohu – kolem jdou koně posledního vozu zadku
        k.klid = { lx: ((m % 3) - 1) * 1.15 + (rada.vozu === 300 && i === KRUH.krajni.predni - 1 ? 2.5 : 0), lz: d * (3 + Math.floor(m / 3) * 1.1) };
        k.venOdchylka = (r2() - 0.5) * 0.2;              // čelem ven, ne jako podle pravítka
        lidi.push(k);
      }
      // dva střelci na voze krajní řady (Martin 2026-12-14; Vlček: „na každém krajním voze ať jsú dvě hákovnice“) –
      // napřed střelci s ručnicí z hloučku, chybí-li, vezme ručnici jiný; na voze nejvýš velikost 1 (stříška nad stěnou)
      if (rada.vozu === 300) {
        const strelci = lidi.filter((k) => USTI[k.typ]).slice(0, 2);
        for (const k of lidi) { if (strelci.length >= 2) break; if (!strelci.includes(k)) { k.typ = RUCNICE[Math.floor(r2() * RUCNICE.length)]; k.barvy = null; strelci.push(k); } }
        strelci.forEach((k, slot) => { k.naVuz = slot; k.s = Math.min(k.s, 1); });
      }
      lidiVozu.set(w, lidi);
    }
  }
  // houfnice se spřežením: na pochodu vně vedle krajní řady u vozu, před kterým bude jejich mezera; houfnice zadku
  // jedou za koncem řady. Spřežení čtyř koní jako u vozů (odhad)
  for (const q of rady.filter((q) => q.vozu === 300)) {
    const sg = Math.sign(q.z);
    for (const [kde, cisla] of Object.entries(HOUFNICE)) cisla.forEach((c, m) => {
      const i = kde === "zadek" ? KRUH.krajni.predni + c : c, x = kde === "zadek" ? q.x1 - R * (1 + m) : q.x0 - i * R, z = q.z + sg * ULICKA_H;
      const sab = vyber(sablony.delovy), faze = r(), srsti = {};
      for (const kun of ["Kun_zadni_L", "Kun_zadni_P", "Kun_predni_L", "Kun_predni_P"]) srsti[kun] = { srst: nahodnaSrst(r()), jas: 0.4 * r() - 0.2 };
      const houfnice = kus("houfnice", x, z, Math.PI), tym = kus(sab.tym, x, z, 0, 1, faze, srsti), vozka = kus(sab.vozka_soubor, x, z, 0, 1, faze);
      houfnice.vzad = true;
      jednotky.push({ druh: "houfnice", rada: q.jm, kde, i, kusy: { houfnice, tym, vozka } });
    });
  }

  // Martin 2026-12-16: osm korouhví na vozech (bílé vpravo, černé vlevo), jedou s vozem (korouhve.js – naVoze)
  for (const [vozu, i] of KOROUHVE_VOZU) for (const q of rady.filter((q) => q.vozu === vozu)) {
    const w = vozIndex.get(`${q.jm}|${i}`), [lx, ly] = ZERD_NA_VOZE[q.druh];
    jednotky.push({ druh: "korouhev", role: "korouhev", rada: q.jm, i, barva: q.z > 0 ? BILA : CERNA,
      naVoze: { lx, ly, lz: 0 }, kusy: { vuz: jednotky[w].kusy.vuz } });
  }
  // desátníci a hejtmani haufů na placu pěšky, korouhevníci haufů na koni (jako korouhve haufů); vlastní náhoda, ať zbytek
  // scény vypadá jako dřív
  const rV = rng(seed + 1612), v = vyrobce(jezdci, rng(seed + 1613));
  const pesky = (role, x, z, rot, navic) => {
    const j = { druh: "pesak", role, kusy: { pesak: kus(VELITEL_PESKY, x, z, rot, 0.98 + 0.04 * rV(), rV(), ODEV_VELITELE) }, ...navic };
    jednotky.push(j);
    return j;
  };
  for (const q of rady.filter((q) => q.vozu === 300)) for (let usek = 0; usek < q.vozu / 10; usek++) {
    const i = 10 * usek + DESATNIK.vuz, w = vozIndex.get(`${q.jm}|${i}`), vz = jednotky[w].kusy.vuz, d = jednotky[w].stranaLidi;
    pesky("desatnik", vz.x + TELO - KRUH.krajni.R / 2, q.z + d * DESATNIK.lz, 0, { desatnik: { w, d, usek: [10 * usek, 10 * usek + 9] } });
  }
  for (const h of HAUFY) {
    const x = (h.smer > 0 ? XRP - HAUF_OD_KONCE[h.jm] : XZP + HAUF_OD_KONCE[h.jm]) + h.smer * VELITELE_PRED, rot = h.smer > 0 ? 0 : Math.PI;
    pesky("hejtman", x, -2.5, rot, { hauf: h.jm });
    v.jezdec("korouhev", "korouhev", 0, x, 2.5, 0);
    const j = v.jednotky[v.jednotky.length - 1];
    for (const k of Object.values(j.kusy)) { k.rot = k.prot = rot; k.px = k.x; k.pz = k.z; }
    Object.assign(j, { hauf: h.jm, barva: MODRA });
  }
  kusy.push(...v.kusy);
  jednotky.push(...v.jednotky);

  let x0 = -Infinity, x1 = Infinity, z0 = Infinity, z1 = -Infinity;
  for (const k of kusy) { x0 = Math.max(x0, k.x); x1 = Math.min(x1, k.x); z0 = Math.min(z0, k.z); z1 = Math.max(z1, k.z); }
  // Martin 2026-12-14: šik 8000 pod tureckou korouhví – do vyjetí zpoza okraje terénu schovaný (utok.js)
  const nepritel = postavNepritele(jezdci, OKRAJ, seed);
  kusy.push(...nepritel.kusy);
  jednotky.push(...nepritel.jednotky);
  // obrys: sestava i zavřená hradba s cestami nepřítele po bocích (nepřítel na příjezdu do obrysu nepatří)
  return { kusy, jednotky, rady, nepritel,
    obrys: { x0: Math.max(x0, XR + 30) + 10, x1: x1 - 10, z0: Math.min(z0, -W2 - 110) - 10, z1: Math.max(z1, W2 + 110) + 10 } };
}

export const HRADBA = {
  pocet: "hradba",
  nazev: "Vozy k boji",
  titulek: "„Jiné šikování vuzuov“ – tisíc vozů se zavře do hradby a ubrání se šiku 8000 jezdců",
  citat: "Jest-li žeby VMti bylo potřebí k boji s nepřátely vašimi, takto se rač kázati připraviti a boj postaviti, aby k tisíci vozuov dvadceti tisíc branných lidí bylo. Což bude vozuov v prostředních řadech počtem, aby puoldruhéhokrát v krajných řadech tolikéž bylo na pravé i na levé ruce, aby se zavříti mohl předek i zadek. … K těm vozóm napřed haufnic deset; pakli víc, a lépe. It. nazad u vozuov haufnice čtyři, pakli víc, a lép. Na každém boce v krajních řadech vozích na pravé i na levé ruce po čtyřech haufnicích; a to právě dosti",
  poznamky: [
    "Šíři hradby Vlček neuvádí – odvozena z počtů: přebytek krajních řad (50 vozů vpředu a 50 vzadu z každé strany) zavře předek i zadek, krajní řady proto stojí 50 vozů od středu. Vozy stojí korba ke korbě; prostřední řady jsou v třetinách (odhad).",
    "Houfnice stojí v mezeře mezi konci dvou vozů ústím ven, jak je kreslí Heerlager v Hausbuchu (fol. 53r). Na pochodu jedou „vně vedle krajních vozuov“ a mají „koně zvláštní“ (Vlček v hlavním Naučení); do mezery je spřežení vtáhne zvenku. Rozmístění mezer a čtyři koně u houfnice jsou odhad.",
    "Zatím bez modelu: taras s berlou, prkna pod vozy, čtyři vozníci na voze, vozataji s lebkami a pavézami a desátníci (jeden na deset krajních vozů).",
    "U každého vozu jde 16–22 lidí jako ve Vlčkově Heerzugu, dohromady asi „dvadceti tisíc branných“; vůz na místo dotlačí oni.",
    "Vlček posílá na plac jen koně jízdních; tady se tam odvedou i koně od všech vozů a prostřední řady se kolem nich zavřou jako ohrada (podle Heerlageru v Hausbuchu). Koně jdou na plac otevřeným čelem a zadkem placu, jinak branami v bocích placu, které se pak zakryjí vozem zevnitř (odhad).",
    "Vlčkovy další rady k boji – „vítr aby na ně šel“, rokle nebo bahna po jedné ruce, noční lest s ohni u vozů – scéna zatím neukazuje.",
  ],
  krajinaX: KRAJINA_X,                                   // krajina stojí (okraj terénu, za který Turci odjedou)
  postav: postavHradbu,
  pohyb: (st) => new Zavirani(st),
  vypis: (st, fmt) => [
    `<b>Vozy:</b> ${st.rady.map((q) => q.vozu).join(" · ")} = ${fmt(st.rady.reduce((a, q) => a + q.vozu, 0))}`,
    `<b>Houfnice:</b> ${st.jednotky.filter((j) => j.druh === "houfnice").length} – 10 vpředu, 4 vzadu, po 4 v bocích`,
    "<b>Plac:</b> koně od vozů",
    "<b>Na každém krajním voze:</b> dva střelci u střílen",
    `<b>Nepřítel:</b> šik ${fmt(st.nepritel.jednotky.length)} jezdců pod tureckou korouhví – voj 5 000, dvoje stracence po 1 500`,
    `<b>Celkem ${fmt(st.kusy.filter((k) => k.typ.startsWith("pechota_")).length)} pěších a ${fmt(st.rady.reduce((a, q) => a + q.vozu, 0))} vozů</b>`,
  ],
  // popisky jedou s kusy (hradba se zavírá)
  popisky: (st, fmt, tr = CESKY) => {
    const vuz = (q, i) => st.jednotky.find((j) => j.druh === "vuz" && j.rada === q.jm && j.i === i).kusy.vuz;
    const [kl] = st.rady, kor = st.nepritel.jednotky.find((j) => j.role === "korouhev");
    return [
      // nepřítel: štítek jede s korouhevníkem (do zavření hradby schovaný)
      { html: tr("<b>Turci</b> {0} jezdců", fmt(st.nepritel.jednotky.length)), x: kor.kusy.kun.x, z: kor.kusy.kun.z, kus: kor.kusy.kun },
      ...st.rady.map((q) => ({ html: tr("<b>{0}</b> řada · {1} vozů", tr(q.jm), q.vozu), x: q.x0 + 12, z: q.z, kus: vuz(q, 0) })),
      { html: tr("<b>k zavření</b> zadku"), x: kl.x0 - 250 * 15, z: kl.z, kus: vuz(kl, 250) },
      ...[st.jednotky.find((j) => j.druh === "houfnice")].map((j) => ({ html: tr("<b>houfnice</b>"), x: j.kusy.houfnice.x, z: j.kusy.houfnice.z, kus: j.kusy.houfnice })),
    ];
  },
};
