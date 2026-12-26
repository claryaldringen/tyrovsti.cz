// Záznam spočítané bitvy (Velké vojsko proti Švýcarům). Scéna je pevný scénář – výpočet dá pokaždé totéž –, a tak ji
// jednou spočítá build (scripts/nahravka.mjs) a stránka si hotovou stavbu jen stáhne a rozbalí. Záznam nese otisk
// zdrojových souborů: nesedí-li (nebo záznam chybí), stránka bitvu spočítá sama jako dřív.
//
// Soubor (gzip): délka hlavičky (u32), hlavička JSON { verze, otisk, retezce, tvary, proudy }, proudy bajtů: Z (značky),
// N (celá čísla, varint se znaménkem), F (float64). Objekty jdou po vrstvách od kořene; odkaz na dosud nepoužitý objekt
// je „další nový“, na použitý jeho pořadí – sdílené objekty tak zůstanou sdílené. Čísla se zaokrouhlí na 1/KROK.
const VERZE = 1, KROK = 1e5, KROK_RADKU = 1e3, KROK_STOPY = [1e3, 1e3, 1e3, 1e3];
const Z = { UNDEF: 0, NULL: 1, ANO: 2, NE: 3, INT: 4, KVANT: 5, FLOAT: 6, TEXT: 7, NOVY: 8, ODKAZ: 9, INF: 10, MINF: 11, NAN: 12 };
const D = { OBJEKT: 0, POLE: 1, RADKY: 2, STOPA: 3, MAPA: 4, MNOZINA: 5 };
// třídy (třída → jméno) dodá scéna; co je Stopa, uloží se úsporně: t, x, z, h po sloupcích

class Zapis {
  constructor() { this.b = new Uint8Array(1 << 20); this.n = 0; }
  misto(k) { if (this.n + k > this.b.length) { const c = new Uint8Array(this.b.length * 2); c.set(this.b); this.b = c; } }
  bajt(v) { this.misto(1); this.b[this.n++] = v; }
  cele(v) {                                              // (zigzag varint; i přes 32 bitů)
    let u = v < 0 ? -v * 2 - 1 : v * 2;
    this.misto(8);
    while (u >= 128) { this.b[this.n++] = (u % 128) | 128; u = Math.floor(u / 128); }
    this.b[this.n++] = u;
  }
  float(v) { this.misto(8); new DataView(this.b.buffer).setFloat64(this.n, v, true); this.n += 8; }
  hotovo() { return this.b.slice(0, this.n); }
}

// stopa zjednodušená: snímky, které leží do eps (m, rad) na přímce mezi krajními, vynechá → { t, x, z, h }
export function zjednodus(S, eps = 0.035, epsH = 0.035) {
  const { t, x, z, h } = S, n = t.length, I = [];
  for (let a = 0; a < n; ) {
    I.push(a);
    if (a === n - 1) break;
    let b = a + 1;
    hledej: while (b + 1 < n && b - a < 60) {
      const c = b + 1, dt = t[c] - t[a];
      if (!(dt > 0)) break;
      for (let i = a + 1; i < c; i++) {
        const u = (t[i] - t[a]) / dt;
        if (Math.abs(x[a] + (x[c] - x[a]) * u - x[i]) > eps || Math.abs(z[a] + (z[c] - z[a]) * u - z[i]) > eps || Math.abs(h[a] + (h[c] - h[a]) * u - h[i]) > epsH) break hledej;
      }
      b = c;
    }
    a = b;
  }
  return { t: I.map((i) => t[i]), x: I.map((i) => x[i]), z: I.map((i) => z[i]), h: I.map((i) => h[i]) };
}

export function zabal(koren, tridy, Stopa, otisk) {
  const jmenaTrid = new Map(Object.entries(tridy).map(([j, T]) => [T.prototype, j]));
  const z = new Zapis(), n = new Zapis(), f = new Zapis(), retezce = [], iR = new Map(), tvary = [], iT = new Map();
  const text = (s) => { let i = iR.get(s); if (i === undefined) { i = retezce.length; retezce.push(s); iR.set(s, i); } return i; };
  // kolikrát se na objekt odkazuje – do řádků se smí jen pole, na která nevede jiný odkaz
  const odkazu = new Map(), fronta0 = [koren];
  odkazu.set(koren, 1);
  const deti = function* (o) {
    if (o instanceof Stopa || ArrayBuffer.isView(o)) return;
    if (o instanceof Map) for (const [k, v] of o) { yield k; yield v; }
    else if (o instanceof Set || Array.isArray(o)) yield* o;
    else for (const k of Object.keys(o)) yield o[k];
  };
  for (let i = 0; i < fronta0.length; i++) for (const v of deti(fronta0[i])) if (v && typeof v === "object") { const c = odkazu.get(v); odkazu.set(v, (c || 0) + 1); if (!c) fronta0.push(v); }
  const cislo = (v) => typeof v === "number" && Number.isFinite(v);
  const jakoRadky = (o) => {
    if (o.length < 2 || !Array.isArray(o[0]) || !o[0].length || o[0].length > 8) return false;
    const w = o[0].length;
    return o.every((r) => Array.isArray(r) && r.length === w && odkazu.get(r) === 1 && r.every(cislo));
  };
  const iO = new Map([[koren, 0]]), fronta = [koren];
  const hodnota = (v) => {
    if (v === undefined || typeof v === "function") z.bajt(Z.UNDEF);
    else if (v === null) z.bajt(Z.NULL);
    else if (v === true) z.bajt(Z.ANO);
    else if (v === false) z.bajt(Z.NE);
    else if (typeof v === "number") {
      if (Number.isInteger(v) && Math.abs(v) < 2 ** 50) { z.bajt(Z.INT); n.cele(v); }
      else if (v === Infinity) z.bajt(Z.INF);
      else if (v === -Infinity) z.bajt(Z.MINF);
      else if (Number.isNaN(v)) z.bajt(Z.NAN);
      else if (Math.abs(v) >= 0.01 && Math.abs(v) < 1e7) { z.bajt(Z.KVANT); n.cele(Math.round(v * KROK)); }
      else { z.bajt(Z.FLOAT); f.float(v); }
    } else if (typeof v === "string") { z.bajt(Z.TEXT); n.cele(text(v)); }
    else {
      const i = iO.get(v);
      if (i === undefined) { iO.set(v, fronta.length); fronta.push(v); z.bajt(Z.NOVY); }
      else { z.bajt(Z.ODKAZ); n.cele(i); }
    }
  };
  const sloupec = (a, k) => { let p = 0; for (const v of a) { const q = Math.round(v * k); n.cele(q - p); p = q; } };
  for (let i = 0; i < fronta.length; i++) {
    const o = fronta[i];
    if (o instanceof Stopa) {
      const s = zjednodus(o);
      z.bajt(D.STOPA); n.cele(s.t.length);
      [s.t, s.x, s.z, s.h].forEach((a, j) => sloupec(a, KROK_STOPY[j]));
    } else if (Array.isArray(o)) {
      if (jakoRadky(o)) { z.bajt(D.RADKY); n.cele(o.length); n.cele(o[0].length); for (let j = 0; j < o[0].length; j++) sloupec(o.map((r) => r[j]), KROK_RADKU); }
      else { z.bajt(D.POLE); n.cele(o.length); for (const v of o) hodnota(v); }
    } else if (o instanceof Map) { z.bajt(D.MAPA); n.cele(o.size); for (const [k, v] of o) { hodnota(k); hodnota(v); } }
    else if (o instanceof Set) { z.bajt(D.MNOZINA); n.cele(o.size); for (const v of o) hodnota(v); }
    else {
      const pr = Object.getPrototypeOf(o), tr = pr === Object.prototype || pr === null ? "" : jmenaTrid.get(pr);
      if (tr === undefined) throw new Error(`nahravka: neznámá třída ${o.constructor?.name}`);
      const kl = Object.keys(o).filter((k) => typeof o[k] !== "function"), tv = JSON.stringify([tr, ...kl]);
      let j = iT.get(tv); if (j === undefined) { j = tvary.length; tvary.push([tr, ...kl]); iT.set(tv, j); }
      z.bajt(D.OBJEKT); n.cele(j);
      for (const k of kl) hodnota(o[k]);
    }
  }
  const P = [z, n, f].map((w) => w.hotovo()), hl = new TextEncoder().encode(JSON.stringify({ verze: VERZE, otisk, objektu: fronta.length, retezce, tvary, proudy: P.map((p) => p.length) }));
  const out = new Uint8Array(4 + hl.length + P.reduce((a, p) => a + p.length, 0));
  new DataView(out.buffer).setUint32(0, hl.length, true);
  out.set(hl, 4);
  let k = 4 + hl.length;
  for (const p of P) { out.set(p, k); k += p.length; }
  return out;
}

const hlavicka = (b) => { const d = new DataView(b.buffer, b.byteOffset, b.byteLength).getUint32(0, true); return [JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + d))), 4 + d]; };

// rozbalí stavbu; generátor – vrací podíl 0–1, ať stránka mezitím žije
export function* rozbal(b, tridy, Stopa) {
  const [H, od] = hlavicka(b), pr = Object.fromEntries(Object.entries(tridy).map(([j, T]) => [j, T.prototype]));
  let iz = od, i = od + H.proudy[0], jf = i + H.proudy[1];
  const dv = new DataView(b.buffer, b.byteOffset, b.byteLength), O = [];
  const cele = () => {
    let c = b[i++];
    if (c < 128) return c & 1 ? -(c + 1) / 2 : c / 2;
    let u = c & 127, m = 128;
    do { c = b[i++]; u += (c & 127) * m; m *= 128; } while (c >= 128);
    return u % 2 ? -(u + 1) / 2 : u / 2;
  };
  const cekaji = [];                                     // [kam, klíč, pořadí] odkazy na objekty, které ještě nevznikly
  let novych = 1;
  const hodnota = (kam, kl) => {
    switch (b[iz++]) {
      case Z.UNDEF: return undefined;
      case Z.NULL: return null;
      case Z.ANO: return true;
      case Z.NE: return false;
      case Z.INT: return cele();
      case Z.KVANT: return cele() / KROK;
      case Z.FLOAT: { const v = dv.getFloat64(jf, true); jf += 8; return v; }
      case Z.TEXT: return H.retezce[cele()];
      case Z.NOVY: cekaji.push(kam, kl, novych++); return null;
      case Z.ODKAZ: { const q = cele(); if (O[q] !== undefined) return O[q]; cekaji.push(kam, kl, q); return null; }
      case Z.INF: return Infinity;
      case Z.MINF: return -Infinity;
      default: return NaN;
    }
  };
  const sloupec = (n, k) => { const a = new Array(n); let p = 0; for (let j = 0; j < n; j++) { p += cele(); a[j] = p / k; } return a; };
  const mapy = [];
  for (let q = 0; q < H.objektu; q++) {
    if (q % 20000 === 0) yield 0.9 * (q / H.objektu);
    const druh = b[iz++];
    if (druh === D.OBJEKT) {
      const tv = H.tvary[cele()], o = tv[0] ? Object.create(pr[tv[0]]) : {};
      O[q] = o;
      for (let j = 1; j < tv.length; j++) o[tv[j]] = hodnota(o, tv[j]);
    } else if (druh === D.POLE) {
      const n = cele(), o = []; O[q] = o;
      for (let j = 0; j < n; j++) o.push(hodnota(o, j));
    } else if (druh === D.RADKY) {
      const n = cele(), w = cele(), S = []; for (let j = 0; j < w; j++) S.push(sloupec(n, KROK_RADKU));
      const o = O[q] = [];
      for (let r = 0; r < n; r++) { const a = []; for (let j = 0; j < w; j++) a.push(S[j][r]); o.push(a); }
    } else if (druh === D.STOPA) {
      const n = cele(), o = O[q] = Object.create(Stopa.prototype);
      o.t = sloupec(n, KROK_STOPY[0]); o.x = sloupec(n, KROK_STOPY[1]); o.z = sloupec(n, KROK_STOPY[2]); o.h = sloupec(n, KROK_STOPY[3]);
      o.i = 0; o.c = null; o.nc = 0; o.stoji = null;
    } else {
      const n = cele(), k = druh === D.MAPA ? 2 * n : n, a = []; for (let j = 0; j < k; j++) a.push(hodnota(a, j));
      O[q] = druh === D.MAPA ? new Map() : new Set();
      mapy.push([O[q], a, druh]);
    }
  }
  yield 0.95;
  for (let j = 0; j < cekaji.length; j += 3) cekaji[j][cekaji[j + 1]] = O[cekaji[j + 2]];
  for (const [m, a, druh] of mapy) if (druh === D.MAPA) for (let j = 0; j < a.length; j += 2) m.set(a[j], a[j + 1]); else for (const v of a) m.add(v);
  return O[0];
}

// otisk zdrojových souborů (texty) – stejně v buildu i na stránce
export async function otiskTextu(texty) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texty.join("\n\u0000\n")));
  return [...new Uint8Array(h)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
// soubory, na kterých výpočet závisí (vůči tomuhle)
export const ZDROJE = ["tazeni.js", "nahravka.js", "rad.js", "jizda.js", "hrot.js", "utok.js", "honicka.js", "okraj.js", "../vlckuv-heerzug/vojsko.js", "../heerzug/rozvrh.json"];

// stáhne záznam; null, když není, nejde rozbalit nebo je z jiné verze zdrojů. postup(podíl staženého)
export async function stahni(url, postup = () => {}) {
  try {
    if (typeof DecompressionStream === "undefined" || !globalThis.crypto?.subtle) return null;
    const zdroje = Promise.all(ZDROJE.map((s) => fetch(new URL(s, import.meta.url)).then((r) => { if (!r.ok) throw new Error(s); return r.text(); }))).then(otiskTextu);
    zdroje.catch(() => {});
    const r = await fetch(url);
    if (!r.ok) return null;
    const celkem = +r.headers.get("content-length") || 0, c = r.body.getReader(), casti = [];
    for (let n = 0; ; ) { const { done, value } = await c.read(); if (done) break; casti.push(value); n += value.length; if (celkem) postup(Math.min(1, n / celkem)); }
    const b = new Uint8Array(await new Response(new Blob(casti).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
    const [H] = hlavicka(b);
    return H.verze === VERZE && H.otisk === (await zdroje) ? b : null;
  } catch (e) { console.warn("nahravka:", e.message); return null; }
}
