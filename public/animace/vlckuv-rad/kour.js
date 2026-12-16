// Prachový dým výstřelů: obláček u ústí hlavně, který se rychle nafoukne, stoupá, vítr ho odnáší a rozplyne se.
// Všechny obláčky jsou jedna instancovaná dávka čtverců natočených ke kameře (jedno kreslení).

import * as THREE from "three";

const ZIVOT = 7;                        // s
const VITR = [0.6, 0, 0.25];            // m/s
const NA_VYSTREL = 4;                   // částic na výstřel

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

export class Kour {
  // barva: dým výstřelů (výchozí) nebo prach dopadů (Položení u vrchu – koule dopadne do stráně)
  constructor(scene, kapacita = 6000, barva = [0.9, 0.89, 0.86]) {
    this.kap = kapacita;
    this.cast = [];                                   // { p: [x,y,z], v: [x,y,z], t, zivot, r0, r1, rot }
    this.dalsi = 0;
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
  // výstřel z ústí p ([x, y, z]) po směru rot (natočení postavy)
  vystrel(p, rot = 0) {
    const fx = Math.cos(rot), fz = -Math.sin(rot);
    for (let i = 0; i < NA_VYSTREL; i++) {
      const rychl = 2.5 + 2 * Math.random();
      const c = { p: [p[0] + (Math.random() - 0.5) * 0.2, p[1] + (Math.random() - 0.5) * 0.2, p[2] + (Math.random() - 0.5) * 0.2],
        v: [fx * rychl + (Math.random() - 0.5), 0.4 + 0.4 * Math.random(), fz * rychl + (Math.random() - 0.5)],
        t: 0, zivot: ZIVOT * (0.7 + 0.5 * Math.random()), r0: 0.25, r1: 2 + 1.6 * Math.random(), rot: Math.random() * 6.28 };
      if (this.cast.length < this.kap) this.cast.push(c);
      else { this.cast[this.dalsi] = c; this.dalsi = (this.dalsi + 1) % this.kap; }
    }
  }
  // dopad koule do země (p na terénu): obláček prachu vyletí nahoru a do stran, pak sedá a rozplyne se
  dopad(p) {
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * 6.28, v = 1.5 + 2.5 * Math.random();
      const c = { p: [p[0] + (Math.random() - 0.5) * 0.6, p[1] + 0.2, p[2] + (Math.random() - 0.5) * 0.6],
        v: [Math.cos(a) * v, 2.5 + 3 * Math.random(), Math.sin(a) * v],
        t: 0, zivot: 5 * (0.7 + 0.5 * Math.random()), r0: 0.6, r1: 3 + 3 * Math.random(), rot: Math.random() * 6.28, prach: true };
      if (this.cast.length < this.kap) this.cast.push(c);
      else { this.cast[this.dalsi] = c; this.dalsi = (this.dalsi + 1) % this.kap; }
    }
  }
  update(dt) {
    if (!this.cast.length) return;
    const zive = [];
    for (const c of this.cast) {
      c.t += dt;
      if (c.t >= c.zivot) continue;
      const brzda = Math.exp(-2.5 * dt);                // dým rychle ztratí rychlost výstřelu
      for (let k = 0; k < 3; k++) { c.v[k] = c.v[k] * brzda + VITR[k] * (1 - brzda); c.p[k] += c.v[k] * dt; }
      if (c.prach) c.v[1] -= 1.2 * dt;                  // prach sedá
      else c.v[1] = Math.max(c.v[1], 0.15);             // teplý dým stoupá
      zive.push(c);
    }
    this.cast = zive;
    this.dalsi = 0;
    const pos = this.aPos.array, vel = this.aVel.array;
    zive.forEach((c, i) => {
      const u = c.t / c.zivot;
      pos.set(c.p, i * 3);
      vel[i * 3] = c.r0 + (c.r1 - c.r0) * (1 - Math.pow(1 - u, 3));
      vel[i * 3 + 1] = Math.min(1, c.t / 0.06) * 0.85 * Math.pow(1 - u, 1.6);
      vel[i * 3 + 2] = c.rot + 0.2 * c.t;
    });
    this.g.instanceCount = zive.length;
    this.aPos.needsUpdate = true;
    this.aVel.needsUpdate = true;
  }
}
