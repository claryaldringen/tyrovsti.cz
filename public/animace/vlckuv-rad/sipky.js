// Šipky z kuší jízdních střelců (Martin 2026-12-12): letí po balistické dráze ve směru jezdce, kreslí se jako tenká
// čárka podél rychlosti, po dopadu chvíli trčí šikmo v zemi. Martin 2026-12-18: „šly by ty šipky udělat kratší
// a subtilnější?“ – čárka v letu necelý metr, v zemi 0,35 m.
// Martin 2026-12-23: „nejsou vidět šipky“ – čára WebGL má jeden pixel (na Retině půl bodu) a hnědá průsvitná se
// v trávě ztratí; šipka je proto proužek se šířkou v bodech obrazovky (zblízka aspoň tloušťka šipky). Pak: „Hele ty
// šipky vypadají divně. Ať to jsou jen malé čárky. To, že nejsou z výšky vidět, vůbec nevadí.“ – jen malá tmavá čárka
// skutečné délky (v letu DELKA_LETU, v zemi DELKA_V_ZEMI), bez světlé stopy, bez prodlužování zdálky a bez opeření;
// v zemi se poslední půlsekundu ztratí. Všechny šipky kreslí jeden instancovaný proužek (jedno kreslení i pro 2000).

import * as THREE from "three";

const MAX = 2000;                                   // šipek najednou
const RYCHLOST = 45;                                // m/s – odhad
const DOLET = [25, 35];                             // m – jízdní střílejí zblízka (Martin: pěší pod 50 m, jízdní ještě blíž)
const G = 9.81;
const DELKA_LETU = 0.8;                             // m – čárka v letu
const DELKA_V_ZEMI = 0.35;                          // m
const V_ZEMI = 4;                                   // s – jak dlouho trčí po dopadu
const MIZI = 0.5;                                   // s – posledních tolik se v zemi ztrácí
// vzhled: šířka v bodech obrazovky (v letu, v zemi), tloušťka šipky (m, zblízka), barva a průhlednost
const SIRKA = { let: 1.5, zem: 1.3, tloustka: 0.012 };
const BARVA = 0x3f3226;
const ALFA = 0.9;

const VS = /* glsl */ `
attribute vec3 aHrot;                               // hrot (v zemi konec v zemi)
attribute vec3 aKonec;                              // konec čárky
attribute vec2 aStav;                               // x: 0 v letu, 1 v zemi; y: průhlednost (mizení v zemi)
uniform vec2 uRozliseni;                            // kreslicí plocha (px)
uniform float uPomer;                               // px na bod obrazovky
uniform vec3 uSirka;                                // v letu, v zemi (body), tloušťka (m)
varying float vAlfa;
#include <fog_pars_vertex>
void main() {
  vec4 a = modelViewMatrix * vec4(aHrot, 1.0), b = modelViewMatrix * vec4(aKonec, 1.0);
  // konec před kamerou blíž než přední rovina se k ní přitáhne (jinak by se proužek promítl přes obrazovku)
  float blizko = projectionMatrix[3][2] / (projectionMatrix[2][2] - 1.0) * 1.01;
  if (a.z > -blizko && b.z > -blizko) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  if (a.z > -blizko) a = mix(b, a, (b.z + blizko) / (b.z - a.z));
  if (b.z > -blizko) b = mix(a, b, (a.z + blizko) / (a.z - b.z));
  vec4 pa = projectionMatrix * a, pb = projectionMatrix * b;
  vec2 na = pa.xy / pa.w, nb = pb.xy / pb.w;
  vec2 d = (nb - na) * uRozliseni * 0.5;             // px
  float l = length(d);
  vec2 smer = l > 1e-4 ? d / l : vec2(1.0, 0.0);
  vec4 mvPosition = mix(a, b, position.x);
  vec4 p = mix(pa, pb, position.x);
  float sirka = mix(uSirka.x, uSirka.y, aStav.x) * uPomer;
  sirka = max(sirka, uSirka.z * projectionMatrix[1][1] * 0.5 * uRozliseni.y / -mvPosition.z);
  p.xy += vec2(-smer.y, smer.x) * position.y * sirka / uRozliseni * p.w;   // ± půl šířky (NDC 2 / rozlišení na px)
  gl_Position = p;
  vAlfa = aStav.y;
  #include <fog_vertex>
}`;
const FS = /* glsl */ `
uniform vec3 uBarva;
uniform float uAlfa;
varying float vAlfa;
#include <fog_pars_fragment>
void main() {
  gl_FragColor = vec4(uBarva, uAlfa * vAlfa);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

export class Sipky {
  constructor(scene, vyska = () => 0) {
    this.vyska = vyska;
    this.sipky = [];                                 // { p: Vector3, v: Vector3, zem: null | čas v zemi }
    // proužek: x 0 u hrotu, 1 na konci; y ± půl šířky (dva trojúhelníky)
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([0, -1, 0, 1, -1, 0, 0, 1, 0, 0, 1, 0, 1, -1, 0, 1, 1, 0], 3));
    const atr = (jm, n) => {
      const a = new THREE.InstancedBufferAttribute(new Float32Array(MAX * n), n).setUsage(THREE.DynamicDrawUsage);
      g.setAttribute(jm, a);
      return a;
    };
    this.hrot = atr("aHrot", 3);
    this.konec = atr("aKonec", 3);
    this.stav = atr("aStav", 2);
    g.instanceCount = 0;
    this.geom = g;
    const u = {
      uRozliseni: { value: new THREE.Vector2(1, 1) }, uPomer: { value: 1 },
      uSirka: { value: new THREE.Vector3(SIRKA.let, SIRKA.zem, SIRKA.tloustka) },
      uBarva: { value: new THREE.Color(BARVA) }, uAlfa: { value: ALFA },
      fogColor: { value: new THREE.Color(0xffffff) }, fogNear: { value: 1 }, fogFar: { value: 2000 }, fogDensity: { value: 0.00025 },
    };
    const mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, fog: true });
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    this.mesh.onBeforeRender = (renderer) => {        // šířka v bodech: rozlišení kreslicí plochy a hustota pixelů
      renderer.getDrawingBufferSize(u.uRozliseni.value);
      u.uPomer.value = renderer.getPixelRatio();
    };
    scene.add(this.mesh);
  }

  // výstřel z bodu [x, y, z] po směru prot (Dav: lokální +x → (cos θ, −sin θ)); náměr tak, aby šipka dopadla
  // na zem v doletu dolet (Velké vojsko proti Švýcarům: na cíl), jinak v náhodném z DOLET (t ≈ D / v, výška h nad
  // zemí: sin el = (g t² / 2 − h) / D)
  vystrel([x, y, z], prot, dolet) {
    if (this.sipky.length >= MAX) return;
    const D = dolet ?? DOLET[0] + Math.random() * (DOLET[1] - DOLET[0]), t = D / RYCHLOST, h = y - this.vyska(x, z);
    const smer = prot + (Math.random() - 0.5) * 0.06, el = Math.asin(Math.max(-0.5, Math.min(0.5, (0.5 * G * t * t - h) / D)));
    const vh = RYCHLOST * Math.cos(el);
    this.sipky.push({ start: [x, z], p: new THREE.Vector3(x, y, z), v: new THREE.Vector3(vh * Math.cos(smer), RYCHLOST * Math.sin(el), -vh * Math.sin(smer)), zem: null });
  }

  vycisti() {
    this.sipky = [];
    this.geom.instanceCount = 0;
    this.mesh.visible = false;
  }

  update(dt) {
    const zive = [];
    for (const s of this.sipky) {
      if (s.zem === null) {
        s.v.y -= G * dt;
        s.p.addScaledVector(s.v, dt);
        const h = this.vyska(s.p.x, s.p.z);
        if (s.p.y <= h) { s.p.y = h; s.zem = 0; }
        zive.push(s);
      } else if ((s.zem += dt) < V_ZEMI) zive.push(s);
    }
    this.sipky = zive;
    const H = this.hrot.array, K = this.konec.array, S = this.stav.array;
    let i = 0;
    for (const s of zive) {
      const v = s.v, rv = Math.hypot(v.x, v.y, v.z) || 1, letu = s.zem === null;
      // délka podél rychlosti / |v|; čárka nesahá za místo výstřelu
      const d = letu ? Math.min(DELKA_LETU / rv, Math.hypot(s.p.x - s.start[0], s.p.z - s.start[1]) / (Math.hypot(v.x, v.z) || 1)) : DELKA_V_ZEMI / rv;
      H[3 * i] = s.p.x; H[3 * i + 1] = s.p.y; H[3 * i + 2] = s.p.z;
      K[3 * i] = s.p.x - v.x * d; K[3 * i + 1] = s.p.y - v.y * d; K[3 * i + 2] = s.p.z - v.z * d;
      S[2 * i] = letu ? 0 : 1;
      S[2 * i + 1] = letu ? 1 : Math.min(1, (V_ZEMI - s.zem) / MIZI);
      i++;
    }
    this.hrot.needsUpdate = this.konec.needsUpdate = this.stav.needsUpdate = true;
    this.geom.instanceCount = i;
    this.mesh.visible = i > 0;
  }
}
