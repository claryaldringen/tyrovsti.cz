// Skutečný reliéf pro situaci Vlčkova řádu (krajina.js ho vloží místo základní krajiny, scéna po něm vede vozy).
// Martin 2026-12-18 – Položení u vrchu na hřbetu Vydřiduch (513 m) u Svojkovic mezi Rokycany a Mýtem, místo bitvy
// u Rokycan / Mýta 1450. Data: teren/<jméno>.json (síť, cesta a potoky ve světových souřadnicích scény) a
// teren/<jméno>-vysky.bin (výšky v decimetrech nad h0 jako Int16 – zbytky po 2D předpovědi a + b − c, gzip).
// Připravuje je skript scripts/relief-vydriduch.py z DMR 5G (ČÚZK) a OpenStreetMap: novodobé náspy a zářezy (D5,
// železnice, II/605) a lomy vyhlazené, potoky v korytě po dně údolí.
// Výška mezi uzly sítě je po trojúhelnících stejně jako síť terénu v krajina.js (úhlopříčka z (i+1, j) do (i, j+1)),
// takže vozy stojí přesně na vykresleném terénu. Okraj (OKRAJ) přechází plynule do okolní krajiny (vaha).
// Čistý JS – v prohlížeči fetch, v Node (testy) soubor z disku.

const OKRAJ = 600;                                         // m – pás u kraje sítě, kde reliéf přechází do krajiny
const hladce = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));

export class Relief {
  constructor(jmeno) {
    this.jmeno = jmeno;
    this.H = null;                                         // výšky uzlů (m nad h0, Float32Array nz × nx)
  }
  toJSON() { return this.jmeno; }                          // krajina.js porovnává situace přes JSON.stringify
  get nacteno() { return !!this.H; }

  async nacti() {
    if (this.H) return;
    this.cekani ||= this.nactiData();
    await this.cekani;
  }
  async nactiData() {
    const url = (pripona) => new URL(`./teren/${this.jmeno}${pripona}`, import.meta.url);
    let meta, buf;
    if (typeof window === "undefined") {                   // Node (testy)
      const fs = await import("node:fs"), zlib = await import("node:zlib");
      meta = JSON.parse(fs.readFileSync(url(".json"), "utf8"));
      buf = new Uint8Array(fs.readFileSync(url("-vysky.bin")));
      if (buf[0] === 0x1f && buf[1] === 0x8b) buf = new Uint8Array(zlib.gunzipSync(buf));
    } else {
      const [m, b] = await Promise.all([fetch(url(".json")), fetch(url("-vysky.bin"))]);
      if (!m.ok || !b.ok) throw new Error(`reliéf ${this.jmeno}: ${m.status} / ${b.status}`);
      meta = await m.json();
      buf = new Uint8Array(await b.arrayBuffer());
      // server mohl gzip rozbalit sám (Content-Encoding) – rozbalit jen, když data začínají hlavičkou gzipu
      if (buf[0] === 0x1f && buf[1] === 0x8b) {
        buf = new Uint8Array(await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
      }
    }
    const { nx, nz } = meta;
    if (buf.byteLength !== nx * nz * 2) throw new Error(`reliéf ${this.jmeno}: ${buf.byteLength} B místo ${nx * nz * 2}`);
    const zb = new Int16Array(buf.buffer, buf.byteOffset, nx * nz), dm = new Int32Array(nx * nz), H = new Float32Array(nx * nz);
    for (let j = 0; j < nz; j++) {
      for (let i = 0; i < nx; i++) {
        const k = j * nx + i;
        const p = j === 0 ? (i === 0 ? 0 : dm[k - 1]) : i === 0 ? dm[k - nx] : dm[k - 1] + dm[k - nx] - dm[k - nx - 1];
        dm[k] = zb[k] + p;
        H[k] = dm[k] / 10;
      }
    }
    Object.assign(this, {
      zdroj: meta.zdroj, krok: meta.krok, nx, nz, h0: meta.h0,
      x0: meta.x0, z0: meta.z0, x1: meta.x0 + (nx - 1) * meta.krok, z1: meta.z0 + (nz - 1) * meta.krok,
      // osa světa (scripts/relief-vydriduch.py): x proti azimutu osa.azimut (° od severu), z o 90° vlevo od něj
      vrchol: meta.vrchol, osa: meta.osa, cesty: [
        { druh: "cesta", body: meta.cesta },
        { druh: "potok", body: meta.potok },
        ...(meta.potok2 ? [{ druh: "potok", body: meta.potok2 }] : []),
      ],
    });
    this.mrizkaCest();
    this.H = H;
  }

  // směr k severu a k východu ve světě scény ([x, z], jednotkové) – podle osy z dat (síťový sever UTM)
  get sever() { const a = (this.osa.azimut * Math.PI) / 180; return [-Math.cos(a), Math.sin(a)]; }
  get vychod() { const a = (this.osa.azimut * Math.PI) / 180; return [-Math.sin(a), -Math.cos(a)]; }

  // výška (m nad h0) po trojúhelnících sítě; mimo síť výška okraje
  vyska(x, z) {
    const { krok, nx, nz, H } = this;
    let fx = (x - this.x0) / krok, fz = (z - this.z0) / krok;
    fx = fx < 0 ? 0 : fx > nx - 1.000001 ? nx - 1.000001 : fx;
    fz = fz < 0 ? 0 : fz > nz - 1.000001 ? nz - 1.000001 : fz;
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, k = j * nx + i;
    const a = H[k], b = H[k + 1], c = H[k + nx], e = H[k + nx + 1];
    return u + v <= 1 ? a + u * (b - a) + v * (c - a) : e + (1 - u) * (c - e) + (1 - v) * (b - e);
  }
  // váha reliéfu proti okolní krajině: 1 uvnitř, k okraji sítě plynule 0
  vaha(x, z) {
    if (x <= this.x0 || x >= this.x1 || z <= this.z0 || z >= this.z1) return 0;
    return hladce((x - this.x0) / OKRAJ) * hladce((this.x1 - x) / OKRAJ) * hladce((z - this.z0) / OKRAJ) * hladce((this.z1 - z) / OKRAJ);
  }

  // úseky cest a potoků v mřížce 50 m (keře a kameny ne na cestě a v potoce)
  mrizkaCest() {
    this.mriz = new Map();
    for (const c of this.cesty) {
      for (let n = 0; n + 1 < c.body.length; n++) {
        const [ax, az] = c.body[n], [bx, bz] = c.body[n + 1];
        const kl = `${Math.floor((ax + bx) / 100)},${Math.floor((az + bz) / 100)}`;
        if (!this.mriz.has(kl)) this.mriz.set(kl, []);
        this.mriz.get(kl).push([ax, az, bx, bz]);
      }
    }
  }
  // vzdálenost od nejbližší cesty nebo potoka (do ~50 m, dál Infinity)
  odCesty(x, z) {
    let d = Infinity;
    const cx = Math.floor(x / 50), cz = Math.floor(z / 50);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (const [ax, az, bx, bz] of this.mriz.get(`${cx + a},${cz + b}`) || []) {
      const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
      const t = l2 ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)) : 0;
      d = Math.min(d, Math.hypot(x - ax - t * dx, z - az - t * dz));
    }
    return d;
  }
  // bez keřů a kamenů: do r od úsečky hřbetu (osa: [[x, z], [x, z]]) a u cest a potoků
  volno(x, z, r, osa) {
    if (osa) {
      const [[ax, az], [bx, bz]] = osa, dx = bx - ax, dz = bz - az;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
      if (Math.hypot(x - ax - t * dx, z - az - t * dz) < r) return true;
    }
    return this.odCesty(x, z) < 8;
  }
}

export const VYDRIDUCH = new Relief("vydriduch");
