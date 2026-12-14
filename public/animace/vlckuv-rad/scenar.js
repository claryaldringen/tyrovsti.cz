// Scénář pohybu skupin pro taktické situace Vlčkova řádu. Čistý JS.
// Kus nese skupina (jméno). Kroky jdou za sebou: { trvani (s), popis, cile: { skupina: [dx, dz] } } – cíl je posun
// skupiny vůči jejímu výchozímu postavení; během kroku se skupina posouvá rovnoměrně z dosavadního posunu do cíle.
// Skupina, která v kroku není, stojí. Kdo se hýbe, hledí po směru pohybu (rot = atan2(−dz, dx)) a kroky nohou běží podle
// ujeté dráhy (kus otočený na začátku jinam nese zakladRot); kdo stojí, hledí, kam naposledy šel a stojí v klidu
// (k.stoji – pěší bez stojícího modelu nohy u sebe, ne zastavení v kroku). Na konci scénář chvíli stojí a začne znovu.
// Krok může mít strelba: { skupiny: [jména], salvy: n } – každý pěší s píšťalou (USTI) a jezdec s kuší (KUSE) z těch
// skupin vystřelí n-krát v náhodné chvíli své salvy; výstřely se sbírají v this.vystrely (kusy), stránka k nim přidá
// kouř u ústí, resp. šipku.

import { USTI, KUSE } from "./usti.js";

export class Scenar {
  constructor(stavba, kroky, { pauza = 4 } = {}) {
    this.vlastni = true;
    this.ujeto = 0;                                   // kamera stojí
    this.kroky = kroky;
    this.pauza = pauza;
    this.delka = kroky.reduce((a, k) => a + k.trvani, 0);
    this.kusy = stavba.kusy;
    this.vyska = stavba.vyska || null;                // výška terénu (x, z) – kusy pak jedou po zemi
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
    // plán výstřelů: { t, kus } podle času
    let a = 2024 >>> 0;
    const nahoda = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    this.planVystrelu = [];
    let t0 = 0;
    for (const krok of kroky) {
      const sb = krok.strelba;
      if (sb) {
        const n = sb.salvy || 1, dt = krok.trvani / n;
        for (const jm of sb.skupiny) for (const k of this.skupiny.get(jm)?.kusy || []) {
          if (!USTI[k.typ] && !KUSE[k.typ]) continue;
          for (let i = 0; i < n; i++) this.planVystrelu.push({ t: t0 + (i + 0.1 + 0.6 * nahoda()) * dt, kus: k });
        }
      }
      t0 += krok.trvani;
    }
    this.planVystrelu.sort((p, q) => p.t - q.t);
    this.restart();
  }
  restart() {
    this.t = 0;
    this.dalsiVystrel = 0;
    this.vystrely = [];
    for (const s of this.skupiny.values()) s.smer = null;
    for (const k of this.kusy) { k.ujeto = 0; k.px = k.x; k.pz = k.z; k.prot = k.rot; if (this.vyska) k.py = this.vyska(k.px, k.pz); }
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
        k.prot = s.smer === null ? k.rot : s.smer + k.rot - (k.zakladRot || 0);   // zakladRot: kam kus hledí na začátku (nepřítel π)
        k.ujeto += draha;
        k.stoji = draha <= 1e-6;
        if (this.vyska && draha > 1e-6) k.py = this.vyska(k.px, k.pz);
      }
    }
    this.t = t1;
    while (this.dalsiVystrel < this.planVystrelu.length && this.planVystrelu[this.dalsiVystrel].t <= this.t) {
      this.vystrely.push(this.planVystrelu[this.dalsiVystrel++].kus);
    }
    if (this.vystrely.length > 5000) this.vystrely.splice(0, this.vystrely.length - 5000);   // stránka je nečte (test)
    this.popis = this.krokV(Math.min(this.t, this.delka - 1e-6)).popis;
  }
}
