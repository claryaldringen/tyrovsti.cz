// Oddíly jízdy pro taktické situace Vlčkova řádu (čistý JS): obdélník jezdců v řadách podle Vlčkova zápisu
// („N na špici, M za nimi, po K“), každý jezdec i jeho kůň nesou skupinu pro scénář.

import { vyrobce, radyOddilu, ROZ_ZAST, ROZ_RAD } from "./rad.js";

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
  return { kusy: v.kusy, jednotky: v.jednotky, oddil };
}

// obrys stavby z poloh kusů s okrajem
export function obrysKusu(kusy, okraj = 6) {
  let x0 = -Infinity, x1 = Infinity, z0 = Infinity, z1 = -Infinity;
  for (const k of kusy) { x0 = Math.max(x0, k.x); x1 = Math.min(x1, k.x); z0 = Math.min(z0, k.z); z1 = Math.max(z1, k.z); }
  return { x0: x0 + okraj, x1: x1 - okraj, z0: z0 - okraj, z1: z1 + okraj };
}
