// Scénář pohybu skupin pro taktické situace Vlčkova řádu. Čistý JS.
// Kus nese skupina (jméno). Kroky jdou za sebou: { trvani (s), popis, cile: { skupina: [dx, dz] } } – cíl je posun
// skupiny vůči jejímu výchozímu postavení; během kroku se skupina posouvá rovnoměrně z dosavadního posunu do cíle.
// Skupina, která v kroku není, stojí. Kdo se hýbe, hledí po směru pohybu (rot = atan2(−dz, dx)) a kroky nohou běží podle
// ujeté dráhy; kdo stojí, hledí, kam naposledy šel. Na konci scénář chvíli stojí a začne znovu.

export class Scenar {
  constructor(stavba, kroky, { pauza = 4 } = {}) {
    this.vlastni = true;
    this.ujeto = 0;                                   // kamera stojí
    this.kroky = kroky;
    this.pauza = pauza;
    this.delka = kroky.reduce((a, k) => a + k.trvani, 0);
    this.kusy = stavba.kusy;
    this.skupiny = new Map();                         // jméno → { kusy, posun [x, z], smer }
    for (const k of this.kusy) {
      const jm = k.skupina || "";
      if (!this.skupiny.has(jm)) this.skupiny.set(jm, { kusy: [], smer: null });
      this.skupiny.get(jm).kusy.push(k);
    }
    // posuny skupin na začátku každého kroku
    this.zacatky = [];
    let stav = new Map([...this.skupiny.keys()].map((jm) => [jm, [0, 0]]));
    for (const krok of kroky) {
      this.zacatky.push(stav);
      stav = new Map(stav);
      for (const [jm, cil] of Object.entries(krok.cile || {})) stav.set(jm, cil);
    }
    this.konec = stav;
    this.restart();
  }
  restart() {
    this.t = 0;
    for (const s of this.skupiny.values()) s.smer = null;
    for (const k of this.kusy) { k.ujeto = 0; k.px = k.x; k.pz = k.z; k.prot = k.rot; }
    this.popis = this.kroky[0]?.popis || "";
  }
  // posun skupiny v čase t → [dx, dz]
  posun(jm, t) {
    let t0 = 0;
    for (let i = 0; i < this.kroky.length; i++) {
      const krok = this.kroky[i], a = this.zacatky[i].get(jm), b = (krok.cile && krok.cile[jm]) || a;
      if (t < t0 + krok.trvani) {
        const u = krok.trvani > 0 ? (t - t0) / krok.trvani : 1;
        return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
      }
      t0 += krok.trvani;
    }
    return this.konec.get(jm);
  }
  krokV(t) {
    let t0 = 0;
    for (const krok of this.kroky) { if (t < t0 + krok.trvani) return krok; t0 += krok.trvani; }
    return this.kroky[this.kroky.length - 1];
  }
  update(dt) {
    if (this.t > this.delka + this.pauza) this.restart();
    const t1 = this.t + dt;
    for (const [jm, s] of this.skupiny) {
      const [x0, z0] = this.posun(jm, this.t), [x1, z1] = this.posun(jm, t1);
      const dx = x1 - x0, dz = z1 - z0, draha = Math.hypot(dx, dz);
      if (draha > 1e-6) s.smer = Math.atan2(-dz, dx);
      for (const k of s.kusy) {
        k.px = k.x + x1;
        k.pz = k.z + z1;
        k.prot = s.smer === null ? k.rot : k.rot + s.smer;
        k.ujeto += draha;
      }
    }
    this.t = t1;
    this.popis = this.krokV(Math.min(this.t, this.delka - 1e-6)).popis;
  }
}
