// Oddíly jízdy pro taktické situace Vlčkova řádu (čistý JS): obdélník jezdců v řadách podle Vlčkova zápisu
// („N na špici, M za nimi, po K“), každý jezdec i jeho kůň nesou skupinu pro scénář.

import { vyrobce, radyOddilu, volneBody, ROZ_ZAST, ROZ_RAD } from "./rad.js";

export { ROZ_ZAST, ROZ_RAD };

// jezdci: popisy jezdců; r: náhoda. Vrací { kusy, jednotky, oddil(o) }.
// oddil({ pocet, rady, pak, x (špice), z (střed), skupina, role = "jezdec", kopiniciRad = rady.length, roz, rozRad }) → obdélník
// { x0, x1, z0, z1, pocet }; role: kopinik | strelec | jezdec | korouhev | vudce (typy podle rad.js).
export function jizda(jezdci, r) {
  const v = vyrobce(jezdci, r);
  const oddil = ({ pocet, rady = [], pak, x, z, skupina, role = "jezdec", kopiniciRad = rady.length, roz = ROZ_ZAST, rozRad = ROZ_RAD }) => {
    const n0 = v.jednotky.length;
    const rr = radyOddilu(pocet, rady, pak);
    rr.forEach((n, ri) => {
      for (let c = 0; c < n; c++) v.jezdec(ri < kopiniciRad ? "kopinik" : role, skupina, ri, x - ri * rozRad, z + (c - (n - 1) / 2) * roz);
    });
    for (const j of v.jednotky.slice(n0)) { j.kusy.jezdec.skupina = skupina; j.kusy.kun.skupina = skupina; }
    const pul = ((Math.max(...rr) - 1) / 2) * roz;
    return { x0: x, x1: x - (rr.length - 1) * rozRad, z0: z - pul, z1: z + pul, pocet };
  };
  // oddíl bez řad (rozptýleně, v chumlu – HONCI, POSILCI z rad.js): x, z je střed, a, b poloosy plochy
  const volne = ({ pocet, x, z, skupina, a, b, mx, mz, otoc }) => {
    const n0 = v.jednotky.length;
    for (const [dx, dz] of volneBody(pocet, r, { a, b, mx, mz })) v.jezdec("jezdec", skupina, 0, x + dx, z + dz, otoc);
    const nove = v.jednotky.slice(n0);
    for (const j of nove) { j.kusy.jezdec.skupina = skupina; j.kusy.kun.skupina = skupina; }
    const xs = nove.map((j) => j.kusy.jezdec.x), zs = nove.map((j) => j.kusy.jezdec.z);
    return { x0: Math.max(...xs), x1: Math.min(...xs), z0: Math.min(...zs), z1: Math.max(...zs), pocet };
  };
  // jeden jezdec volně (harcovníci, hloučky)
  const jeden = (role, skupina, x, z) => {
    v.jezdec(role, skupina, -1, x, z);
    const j = v.jednotky[v.jednotky.length - 1];
    j.kusy.jezdec.skupina = skupina; j.kusy.kun.skupina = skupina;
    return j;
  };
  return { kusy: v.kusy, jednotky: v.jednotky, oddil, volne, jeden };
}

// nepřítel: jednotné tmavé kabáty (ať je na první pohled poznat) a čelem proti nám (k −x)
export const KABAT_NEPRITELE = [[0.42, 0.09, 0.07], [0.33, 0.07, 0.06], [0.5, 0.12, 0.08]];
// otoceni: o kolik se kusy otočí (π = čelem k −x); zakladRot pak nese, kam hledí na začátku (pro Scenar)
export function nepratelsky(jednotky, r, otoceni = Math.PI) {
  for (const j of jednotky) {
    j.nepritel = true;
    const jz = j.kusy.jezdec;
    if (jz.barvy !== null || !/J\d|Z1|Z4|Z6|Z7/.test(jz.typ)) jz.barvy = { kabat: KABAT_NEPRITELE[Math.floor(r() * 3)], nohavice: [0.22, 0.17, 0.13] };
    for (const k of Object.values(j.kusy)) { k.rot += otoceni; k.prot = k.rot; k.zakladRot = otoceni; k.nep = true; }
  }
}

// obrys stavby z poloh kusů s okrajem
export function obrysKusu(kusy, okraj = 6) {
  let x0 = -Infinity, x1 = Infinity, z0 = Infinity, z1 = -Infinity;
  for (const k of kusy) { x0 = Math.max(x0, k.x); x1 = Math.min(x1, k.x); z0 = Math.min(z0, k.z); z1 = Math.max(z1, k.z); }
  return { x0: x0 + okraj, x1: x1 - okraj, z0: z0 - okraj, z1: z1 + okraj };
}
