// Scénář pohybu skupin pro taktické situace Vlčkova řádu. Čistý JS.
// Kus nese skupina (jméno). Kroky jdou za sebou: { trvani (s), popis, cile: { skupina: [dx, dz] } } – cíl je posun
// skupiny vůči jejímu výchozímu postavení; během kroku se skupina posouvá rovnoměrně z dosavadního posunu do cíle.
// Skupina, která v kroku není, stojí. Kdo se hýbe, hledí po směru pohybu (rot = atan2(−dz, dx)) a kroky nohou běží podle
// ujeté dráhy (kus otočený na začátku jinam nese zakladRot); kdo stojí, hledí, kam naposledy šel a stojí v klidu
// (k.stoji – pěší bez stojícího modelu nohy u sebe, ne zastavení v kroku). Na konci scénář chvíli stojí a začne znovu.
// Krok může mít strelba: { skupiny: [jména], salvy: n } – každý pěší s píšťalou (USTI) a jezdec s kuší (KUSE) z těch
// skupin vystřelí n-krát v náhodné chvíli své salvy; výstřely se sbírají v this.vystrely ({ t, typ, px, py, pz, prot,
// s, ujeto, faze0, kus } – střelec v čase výstřelu), stránka k nim přidá kouř u ústí, resp. šipku.
// Všechno je funkce času scény (poloha, natočení, dráha nohou, výstřely), takže jde přetáčet i zpět (update s dt < 0).
// Krok může mít dron: { faze, hlavni: [jména skupin], okoli?: [jména skupin], min?, sklon?, smer?, obeh? } – co je
// v kroku důležité pro kameru dron (dron.js, Martin 2026-12-22); situace ho pak má v registru jako dron: dronScenare.

import { USTI, KUSE } from "./usti.js";

// nápověda dronu (dron.js) ze scénáře: skupiny kroku v čase t s jejich živými kusy; krok bez nápovědy – kdo se v něm
// hýbe (cile), jinak všichni. Nic nemění.
export function dronScenare(st, t, p) {
  if (!p?.kroky?.length || !p.skupiny) return null;
  const i = p.indexKroku(Math.min(Math.max(t, 0), p.delka)), krok = p.kroky[i], d = krok.dron || {};
  const kusy = (jm) => p.skupiny.get(jm)?.kusy || [];
  const hlavni = (d.hlavni || Object.keys(krok.cile || {})).flatMap(kusy);
  return { ...d, faze: d.faze || `krok ${i + 1}`, hlavni: hlavni.length ? hlavni : p.kusy, okoli: (d.okoli || []).flatMap(kusy) };
}

export class Scenar {
  constructor(stavba, kroky, { pauza = 4 } = {}) {
    this.vlastni = true;
    this.zpet = true;                                 // umí jít v čase zpátky (update s dt < 0)
    this.ujetoZCasu = true;                           // ujetou dráhu kusů počítá z času (stránka ji při přetáčení nemění)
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
    // pro čas t napřímo (přetáčení zpět, Martin 2026-12-18): kam skupina v kroku jde (null = stojí), kam naposledy šla
    // (smerDo) a kolik ušla do začátku kroku (drahaDo) – směr i dráha nohou jsou pak funkce času, ne dosavadních snímků
    this.t0Kroku = [];
    let tk = 0;
    for (const krok of kroky) { this.t0Kroku.push(tk); tk += krok.trvani; }
    for (const [jm, s] of this.skupiny) {
      s.smerKroku = []; s.smerDo = []; s.drahaDo = [];
      let smer = null, draha = 0;
      kroky.forEach((krok, i) => {
        const a = this.zacatky[i].get(jm), b = (krok.cile && krok.cile[jm]) || a, dx = b[0] - a[0], dz = b[1] - a[1], d = Math.hypot(dx, dz);
        const jde = d > 1e-9 && krok.trvani > 0;
        s.smerKroku.push(jde ? Math.atan2(-dz, dx) : null);
        if (jde) smer = s.smerKroku[i];
        s.smerDo.push(smer);
        s.drahaDo.push(draha);
        if (krok.trvani > 0) draha += d;
      });
      s.drahaKonec = draha;
    }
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
    for (const k of this.kusy) { k.ujeto = 0; k.px = k.x; k.pz = k.z; k.prot = k.rot; if (this.vyska) k.py = this.vyska(k.px, k.pz); }
    this.popis = this.kroky[0]?.popis || "";
  }
  // index kroku v čase t (po konci poslední krok)
  indexKroku(t) {
    for (let i = 0; i < this.kroky.length; i++) if (t < this.t0Kroku[i] + this.kroky[i].trvani) return i;
    return this.kroky.length - 1;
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
  // skupina v čase t: posun, kam hledí (null = jak stála na začátku), ušlá dráha, jde-li
  stav(jm, t) {
    const s = this.skupiny.get(jm), [x, z] = this.posun(jm, t);
    if (t >= this.delka) return { x, z, smer: s.smerDo[s.smerDo.length - 1] ?? null, draha: s.drahaKonec, jde: false };
    const i = this.indexKroku(t), krok = this.kroky[i], u = krok.trvani > 0 ? Math.max(0, (t - this.t0Kroku[i]) / krok.trvani) : 1;
    const a = this.zacatky[i].get(jm), b = (krok.cile && krok.cile[jm]) || a;
    return { x, z, smer: s.smerDo[i], draha: s.drahaDo[i] + Math.hypot(b[0] - a[0], b[1] - a[1]) * u, jde: s.smerKroku[i] !== null };
  }
  krokV(t) {
    let t0 = 0;
    for (const krok of this.kroky) { if (t < t0 + krok.trvani) return krok; t0 += krok.trvani; }
    return this.kroky[this.kroky.length - 1];
  }
  // kus k skupiny ve stavu q (stav) → [x, z, natočení]; zakladRot: kam kus hledí na začátku (nepřítel π)
  poloha(k, q) {
    return [k.x + q.x, k.z + q.z, q.smer === null ? k.rot : q.smer + k.rot - (k.zakladRot || 0)];
  }
  // dt < 0: přetáčení zpět (Martin 2026-12-18) – všechno je funkce času, takže stačí jiný čas; výstřely se nevracejí
  // (dým a šipky stránka zahodí sama), další výstřel je pak první po novém čase
  update(dt) {
    if (this.t > this.delka + this.pauza) this.restart();
    const t1 = Math.max(0, this.t + dt);
    for (const [jm, s] of this.skupiny) {
      const q = this.stav(jm, t1);
      for (const k of s.kusy) {
        const [x, z, rot] = this.poloha(k, q), pohnul = Math.abs(x - k.px) + Math.abs(z - k.pz) > 1e-9;
        k.px = x; k.pz = z; k.prot = rot;
        k.ujeto = q.draha;                            // dráha nohou z času (restart: 0)
        k.stoji = !q.jde;                             // kdo stojí, stojí v klidu (pěší nohy u sebe – Dav)
        if (this.vyska && pohnul) k.py = this.vyska(x, z);
      }
    }
    this.t = t1;
    const plan = this.planVystrelu;
    if (dt < 0) while (this.dalsiVystrel > 0 && plan[this.dalsiVystrel - 1].t > this.t) this.dalsiVystrel--;
    while (this.dalsiVystrel < plan.length && plan[this.dalsiVystrel].t <= this.t) {
      // výstřel s polohou střelce v čase výstřelu (dým u ústí stejně při každé rychlosti přehrávání)
      const { t, kus: k } = plan[this.dalsiVystrel++], q = this.stav(k.skupina || "", t), [px, pz, prot] = this.poloha(k, q);
      this.vystrely.push({ t, typ: k.typ, s: k.s, faze0: k.faze0, px, pz, prot, py: this.vyska ? this.vyska(px, pz) : k.py, ujeto: q.draha, kus: k });
    }
    if (this.vystrely.length > 5000) this.vystrely.splice(0, this.vystrely.length - 5000);   // stránka je nečte (test)
    this.popis = this.krokV(Math.min(this.t, this.delka - 1e-6)).popis;
  }
}
