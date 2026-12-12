// Ústí hlavně píšťal pěších: poloha vůči počátku postavy v souřadnicích modelu three.js (x vpřed, y nahoru,
// z vpravo), pro 8 fází kroku (Blender _f0–_f7). Změřeno v ~/Projects/blender/pochod/modely/pechota_<typ>.blend:
// konec železa hlavně nejdál od středu tyče (11. 12. 2026). Čistý JS.

const RAMENO_VZHURU = [[-0.482, 2.237, -0.21], [-0.495, 2.231, -0.256], [-0.482, 2.262, -0.21], [-0.495, 2.231, -0.256], [-0.482, 2.237, -0.21], [-0.495, 2.231, -0.256], [-0.482, 2.262, -0.21], [-0.495, 2.231, -0.256]];
const USTI_C = [[-0.032, 1.561, -0.159], [-0.032, 1.568, -0.159], [-0.032, 1.586, -0.159], [-0.032, 1.568, -0.159], [-0.032, 1.561, -0.159], [-0.032, 1.568, -0.159], [-0.032, 1.586, -0.159], [-0.032, 1.568, -0.159]];
export const USTI = {
  pechota_strelec_C_pistala_rameno_vzhuru: RAMENO_VZHURU,
  pechota_strelec_L_pistala_rameno_vzhuru: RAMENO_VZHURU,
  pechota_kusinik_pistala_rameno_vzhuru: RAMENO_VZHURU,
  pechota_strelec_B: [[-0.289, 1.489, -0.441], [-0.289, 1.496, -0.441], [-0.289, 1.514, -0.441], [-0.289, 1.496, -0.441], [-0.289, 1.489, -0.441], [-0.289, 1.496, -0.441], [-0.289, 1.514, -0.441], [-0.289, 1.496, -0.441]],
  pechota_strelec_C: USTI_C,
  pechota_strelec_L: USTI_C,
  pechota_strelec_F: [[0.407, 1.836, 0.105], [0.407, 1.843, 0.105], [0.407, 1.861, 0.105], [0.407, 1.843, 0.105], [0.407, 1.836, 0.105], [0.407, 1.843, 0.105], [0.407, 1.861, 0.105], [0.407, 1.843, 0.105]],
  pechota_strelec_G: [[0.428, 1.855, 0.105], [0.428, 1.862, 0.105], [0.428, 1.88, 0.105], [0.428, 1.862, 0.105], [0.428, 1.855, 0.105], [0.428, 1.862, 0.105], [0.428, 1.88, 0.105], [0.428, 1.862, 0.105]],
  pechota_strelec_B_pistala_rameno_vzhuru: RAMENO_VZHURU,
};

// Jízdní střelci s kuší (Martin 2026-12-12): šipka vylétá u ramene jezdce (odhad z modelu; kuše je na zádech)
export const KUSE = { jezdec_ZA_kuse_na_zadech: [0.35, 2.25, 0.15] };
// světová poloha, odkud vylétá šipka kusu k → [x, y, z], nebo null
export function sipkaKusu(k) {
  const o = KUSE[k.typ];
  if (!o) return null;
  const c = Math.cos(k.prot || 0), s = Math.sin(k.prot || 0), m = k.s || 1;
  return [k.px + m * (o[0] * c + o[2] * s), (k.py || 0) + m * o[1], k.pz + m * (-o[0] * s + o[2] * c)];
}

// světová poloha ústí kusu k (px, py, pz, prot, s, ujeto, faze0) pro typ s krokem krok (m za cyklus) → [x, y, z]
export function ustiKusu(k, krok = 1.36) {
  const f = USTI[k.typ];
  if (!f) return null;
  const faze = ((((k.ujeto || 0) / krok + (k.faze0 || 0)) % 1) + 1) % 1;
  const [x, y, z] = f[Math.floor(faze * f.length) % f.length];
  const c = Math.cos(k.prot || 0), s = Math.sin(k.prot || 0), m = k.s || 1;
  return [k.px + m * (x * c + z * s), (k.py || 0) + m * y, k.pz + m * (-x * s + z * c)];
}
