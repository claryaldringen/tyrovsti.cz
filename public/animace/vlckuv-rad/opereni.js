// Opeření haufu jízdy pěšími – jediné místo pro všechny scény s opeřenou jízdou (Haufy u vozů, Bez vozů k bitvě,
// Valní hauf s králem); varianty se zkoušejí tady, aby byly všude stejné. Čistý JS.
//
// Martin 2026-12-13: jízda obklopená ze všech stran řadou pěších je špatně. Pěší jdou jen po levém a pravém boku
// jízdy (jízda může vyrazit dopředu), po hloučcích po stovce. Hlouček jde seřazený jako šik Pěší 100 (pesi.js), jen
// čelem ven do boku: pavézníci napřed vně, za nimi sudličníci, valný hauf blíž k jízdě, stracence s ručnicemi na
// předním a zadním konci hloučku. Při útoku z boku se hlouček otočí ven a šik stojí. Vlček: „A když máš pěších při
// jízdných, tehdy je šikuj s každé strany jízdného haufu týmž během“.

import { rng } from "../vlckuv-heerzug/vojsko.js";
import { postavPesi } from "./pesi.js";

export const OPERENI = {
  sestava: "pesi100",                     // hlouček = šik pěších podle Vlčka (pesi100 / pesi500)
  mezera: 6,                              // m od boku jízdy k hloučku – odhad (jako pěší při jízdných)
  rozestup: 80,                           // m – asi tak daleko od sebe jdou hloučky podél haufu – odhad
  paveznik: "pechota_halapartnik_N_paveza",   // pavézník na pochodu (šik Pěší 100 stojí se štítem před sebou)
};

// hlouček v šiku: čelo k +x (pavézníci napřed v x = 0, valný hauf vzadu), napříč z kolem 0
const hloucek = (data, r) => postavPesi(OPERENI.sestava, data, 0, { r, paveznik: OPERENI.paveznik }).kusy;

// rozměry hloučku na pochodu: délka podél haufu, hloubka do boku (od valného haufu po pavézníky)
export function rozmeryHloucku(data) {
  const ks = hloucek(data, rng(1));
  const xs = ks.map((k) => k.x), zs = ks.map((k) => k.z);
  return { delka: Math.max(...zs) - Math.min(...zs), hloubka: Math.max(...xs) - Math.min(...xs) };
}
// jak široký pás zabere opeření od boku jízdy (pro rozestavení vozů kolem haufu)
export const sirkaOpereni = (data) => OPERENI.mezera + rozmeryHloucku(data).hloubka;

// q = { pocet, x0, x1, z0, z1 } – obdélník haufu jízdy (x0 čelo, táhne k +x); data = { rozvrh }; pridej(k) dá kus
// do scény; r = náhoda. Kusy dostanou opereni = q.pocet, hloucek = číslo hloučku a cast = místo v šiku. Vrací kusy.
export function operit(q, data, pridej, r) {
  const delka = q.x0 - q.x1, n = Math.max(1, Math.round(delka / OPERENI.rozestup)), vse = [];
  let cislo = 0;
  for (const sg of [-1, 1]) {
    const bok = sg > 0 ? q.z1 : q.z0;
    for (let i = 0; i < n; i++) {
      const ks = hloucek(data, r), fxMin = Math.min(...ks.map((k) => k.x));
      const cx = q.x0 - ((i + 0.5) * delka) / n;                 // hloučky rovnoměrně podél haufu
      for (const k of ks) {
        // šik otočený čelem ven: hloubka šiku → do boku, šíře šiku → podél haufu; jdou dopředu (natočení zůstane)
        const x = cx - sg * k.z, z = bok + sg * (OPERENI.mezera + k.x - fxMin);
        k.x = k.px = x; k.z = k.pz = z;
        k.opereni = q.pocet; k.hloucek = `${q.pocet}/${cislo}`;
        delete k.skupina;
        pridej(k);
        vse.push(k);
      }
      cislo++;
    }
  }
  return vse;
}
