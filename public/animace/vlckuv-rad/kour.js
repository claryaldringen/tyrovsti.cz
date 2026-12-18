// Prachový dým výstřelů: obláček u ústí hlavně, který se rychle nafoukne, stoupá, vítr ho odnáší a rozplyne se.
// Všechny obláčky jsou jedna instancovaná dávka čtverců natočených ke kameře (jedno kreslení).
//
// Přetáčení zpět (Martin 2026-12-18): dým je čistá funkce času scény. Každá částice nese čas vzniku (čas výstřelu ve
// scéně) a její poloha a vzhled se počítají z věku přímo (brzdění a vítr v uzavřeném tvaru), náhoda je stálá podle
// výstřelu (čas a místo) – při každé rychlosti přehrávání i po přetočení vypadá dým stejně. Částice zůstávají
// i po rozplynutí (přetočí-li se zpět, objeví se znovu); orizni(t) zahodí ty, které vznikly až po čase t (scéna je
// při přehrávání dál vystřelí znovu).

import * as THREE from "three";

const ZIVOT = 7;                        // s
const VITR = [0.6, 0, 0.25];            // m/s
const NA_VYSTREL = 4;                   // částic na výstřel
const BRZDA = 2.5;                      // 1/s – dým rychle ztratí rychlost výstřelu
const STOUPA = 0.15;                    // m/s – teplý dým stoupá aspoň takhle
const SEDA = 1.2;                       // m/s² – prach sedá
const ZIVOT_MAX = ZIVOT * 1.2;          // nejdelší život částice (dým 0,7–1,2 × ZIVOT, prach 0,7–1,2 × 5 s)
const PAMET = 400000;                   // částic v paměti nejvýš (pro přetáčení; nejstarší se zahodí)

// stálá náhoda výstřelu: semínko z času a místa (mulberry32)
function nahoda(t, p, i = 0) {
  let a = (Math.imul(Math.round(t * 1000) | 0, 0x9E3779B1) ^ Math.imul(Math.round(p[0] * 64) | 0, 0x85EBCA77) ^
    Math.imul(Math.round(p[2] * 64) | 0, 0xC2B2AE3D) ^ Math.imul(i + 1, 0x27D4EB2F)) >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let x = a;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function textura() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  // několik měkkých kol přes sebe – nepravidelný chomáč
  const kolo = (x, y, r, a) => {
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(255,255,255,${a})`);
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
  };
  kolo(64, 64, 60, 0.75);
  kolo(48, 58, 34, 0.5);
  kolo(80, 70, 30, 0.45);
  kolo(62, 44, 28, 0.4);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// poloha částice c ve věku a (s) → do out [x, y, z]: rychlost se brzdí k větru (v' = −BRZDA (v − vítr)), dým stoupá
// aspoň STOUPA, prach navíc sedá (v' = −BRZDA v − SEDA)
export function polohaCastice(c, a, out = [0, 0, 0]) {
  const e = Math.exp(-BRZDA * a), f = (1 - e) / BRZDA;
  for (const k of [0, 2]) out[k] = c.p[k] + VITR[k] * a + (c.v[k] - VITR[k]) * f;
  if (c.prach) {
    const w = SEDA / BRZDA;
    out[1] = c.p[1] - w * a + (c.v[1] + w) * f;
  } else {
    const aS = c.v[1] > STOUPA ? Math.log(c.v[1] / STOUPA) / BRZDA : 0;   // od té chvíle stoupá stálou rychlostí
    out[1] = a <= aS ? c.p[1] + c.v[1] * f : c.p[1] + (c.v[1] * (1 - Math.exp(-BRZDA * aS))) / BRZDA + STOUPA * (a - aS);
  }
  return out;
}

export class Kour {
  // barva: dým výstřelů (výchozí) nebo prach dopadů (Položení u vrchu – koule dopadne do stráně)
  constructor(scene, kapacita = 6000, barva = [0.9, 0.89, 0.86]) {
    this.kap = kapacita;
    this.cast = [];                                   // { t0, p: [x,y,z], v: [x,y,z], zivot, r0, r1, rot, prach? } podle t0
    const g = new THREE.InstancedBufferGeometry();
    g.copy(new THREE.PlaneGeometry(1, 1));
    g.instanceCount = 0;
    this.aPos = new THREE.InstancedBufferAttribute(new Float32Array(kapacita * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.aVel = new THREE.InstancedBufferAttribute(new Float32Array(kapacita * 3), 3).setUsage(THREE.DynamicDrawUsage);   // velikost, průhlednost, natočení
    g.setAttribute("iPos", this.aPos);
    g.setAttribute("iVel", this.aVel);
    this.g = g;
    const m = new THREE.ShaderMaterial({
      uniforms: { mapa: { value: textura() }, barva: { value: new THREE.Color(...barva) } },
      vertexShader: `
        attribute vec3 iPos; attribute vec3 iVel; varying vec2 vUv; varying float vA;
        void main() {
          vUv = uv; vA = iVel.y;
          vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
          float c = cos(iVel.z), s = sin(iVel.z);
          mv.xy += vec2(position.x * c - position.y * s, position.x * s + position.y * c) * iVel.x;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform sampler2D mapa; uniform vec3 barva; varying vec2 vUv; varying float vA;
        void main() {
          vec4 t = texture2D(mapa, vUv);
          gl_FragColor = vec4(barva * (0.82 + 0.18 * t.a), t.a * vA);
        }`,
      transparent: true, depthWrite: false,
    });
    this.mesh = new THREE.Mesh(g, m);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    scene.add(this.mesh);
  }
  vycisti() { this.cast = []; this.g.instanceCount = 0; }
  // částice podle času vzniku (výstřely jednoho snímku můžou přijít v jiném pořadí)
  pridej(c) {
    const a = this.cast;
    let i = a.length;
    while (i > 0 && a[i - 1].t0 > c.t0) i--;
    if (i === a.length) a.push(c); else a.splice(i, 0, c);
    if (a.length > PAMET + 20000) a.splice(0, a.length - PAMET);
  }
  // výstřel z ústí p ([x, y, z]) po směru rot (natočení postavy) v čase scény t0; kolik = násobek obláčku (houfnice 3)
  vystrel(p, rot = 0, t0 = 0, kolik = 1) {
    const fx = Math.cos(rot), fz = -Math.sin(rot), r = nahoda(t0, p);
    for (let i = 0; i < NA_VYSTREL * kolik; i++) {
      const rychl = 2.5 + 2 * r();
      this.pridej({ t0, p: [p[0] + (r() - 0.5) * 0.2, p[1] + (r() - 0.5) * 0.2, p[2] + (r() - 0.5) * 0.2],
        v: [fx * rychl + (r() - 0.5), 0.4 + 0.4 * r(), fz * rychl + (r() - 0.5)],
        zivot: ZIVOT * (0.7 + 0.5 * r()), r0: 0.25, r1: 2 + 1.6 * r(), rot: r() * 6.28 });
    }
  }
  // dopad koule do země (p na terénu) v čase scény t0: obláček prachu vyletí nahoru a do stran, pak sedá a rozplyne se
  dopad(p, t0 = 0) {
    const r = nahoda(t0, p, 7);
    for (let i = 0; i < 12; i++) {
      const a = r() * 6.28, v = 1.5 + 2.5 * r();
      this.pridej({ t0, p: [p[0] + (r() - 0.5) * 0.6, p[1] + 0.2, p[2] + (r() - 0.5) * 0.6],
        v: [Math.cos(a) * v, 2.5 + 3 * r(), Math.sin(a) * v],
        zivot: 5 * (0.7 + 0.5 * r()), r0: 0.6, r1: 3 + 3 * r(), rot: r() * 6.28, prach: true });
    }
  }
  // přetočeno zpět do času t: částice vzniklé později pryč (scéna ty výstřely při přehrávání vystřelí znovu)
  orizni(t) {
    const a = this.cast;
    let n = a.length;
    while (n > 0 && a[n - 1].t0 > t + 1e-9) n--;
    a.length = n;
  }
  // částice živé v čase scény t (0 ≤ věk < život), nejvýš kapacita nejnovějších
  zive(t) {
    const a = this.cast, out = [];
    let lo = 0, hi = a.length;
    while (lo < hi) { const m = (lo + hi) >> 1; if (a[m].t0 < t - ZIVOT_MAX) lo = m + 1; else hi = m; }
    for (let i = lo; i < a.length && a[i].t0 <= t + 1e-9; i++) { const c = a[i], u = t - c.t0; if (u < c.zivot) out.push(c); }
    return out.length > this.kap ? out.slice(out.length - this.kap) : out;
  }
  // stav v čase scény t
  update(t) {
    const zive = this.zive(t);
    const pos = this.aPos.array, vel = this.aVel.array, p = [0, 0, 0];
    zive.forEach((c, i) => {
      const a = Math.max(0, t - c.t0), u = a / c.zivot;
      pos.set(polohaCastice(c, a, p), i * 3);
      vel[i * 3] = c.r0 + (c.r1 - c.r0) * (1 - Math.pow(1 - u, 3));
      vel[i * 3 + 1] = Math.min(1, a / 0.06) * 0.85 * Math.pow(1 - u, 1.6);
      vel[i * 3 + 2] = c.rot + 0.2 * a;
    });
    this.g.instanceCount = zive.length;
    this.aPos.needsUpdate = true;
    this.aVel.needsUpdate = true;
  }
}
