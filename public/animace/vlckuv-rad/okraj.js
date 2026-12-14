// Rozsah krajiny Vlčkova řádu (krajina.js): terén je DILU dílů dlouhých L v x (kolem kamery, nebo kolem pevného x
// situace – krajinaX) a napříč sahá od Z_OD do Z_DO; za tím je jen obloha (a daleko vzadu pás hor). Čistý JS – bere ho
// krajina, scénář útoku na hradbu (utok.js) a testy.

export const L = 1600;                         // m – délka dílu krajiny
export const DILU = 5;                         // kopií dílu vedle sebe (pochod je 2,7 km dlouhý)
export const Z_OD = -1700, Z_DO = 3000;         // m – terén napříč (strana diváka −z, kopce a hory +z)
// díly terénu kolem x → [kde začíná, kde končí] (v x)
export function rozsahX(x) {
  const k = Math.floor(x / L);
  return [(k - 2) * L, (k + DILU - 2) * L];
}
