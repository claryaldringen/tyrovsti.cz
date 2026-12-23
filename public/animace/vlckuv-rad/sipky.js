// Šipky z kuší jízdních střelců (Martin 2026-12-12): letí po balistické dráze ve směru jezdce, kreslí se jako tenká
// čárka podél rychlosti, po dopadu chvíli trčí šikmo v zemi. Martin 2026-12-18: „šly by ty šipky udělat kratší
// a subtilnější?“ – čárka v letu necelý metr, v zemi 0,35 m, světlejší a průsvitná, ať nekřičí.
// Martin 2026-12-23: „nejsou vidět šipky“ – čára WebGL má jeden pixel (na Retině půl bodu) a hnědá průsvitná se v trávě
// ztratí. Šipka je proto tenký proužek se šířkou v bodech obrazovky (zblízka aspoň tloušťka šipky). V letu vpředu
// krátká tmavá šipka (vidět na světlé trávě) a za ní světlá stopa jako rozmazání pohybem, která se dozadu ztrácí
// (vidět na tmavší zemi a zdálky); dlouhá jako dráha šipky za 0,045 s (2 m), při rychlejším přehrávání jako dráha
// za snímek, ať šipka i při 4× letí souvisle a neskáče; zdálky (dron létá i kilometr od boje) aspoň 12 bodů. V zemi
// krátká tmavá šipka se světlým opeřením nahoře, poslední půlsekundu se ztratí. Všechny šipky kreslí jeden instancovaný
// proužek (jedno kreslení i pro 2000 šipek).

import * as THREE from "three";

const MAX = 2000;                                   // šipek najednou
const RYCHLOST = 45;                                // m/s – odhad
const DOLET = [25, 35];                             // m – jízdní střílejí zblízka (Martin: pěší pod 50 m, jízdní ještě blíž)
const G = 9.81;
const STOPA = [0.045, 0.12];                        // s – délka stopy v letu: dráha za tento čas, nejvýš za snímek do 0,12 s
const DELKA_V_ZEMI = 0.35;                          // m
const V_ZEMI = 4;                                   // s – jak dlouho trčí po dopadu
const MIZI = 0.5;                                   // s – posledních tolik se v zemi ztrácí
// vzhled: šířka v bodech obrazovky (hrot, konec stopy; šipka v zemi), tloušťka šipky (m, zblízka), nejkratší stopa
// v letu v bodech (2 m jsou z kilometru 4 body), barvy a průhlednost
const SIRKA = { hrot: 2, stopa: 0.7, zem: 1.1, tloustka: 0.012 };
const DELKA_ZDALKY = 12;
const BARVA = { let: 0xf4ecda, drevo: 0x4a3a2a, peri: 0xe6ddc8 };
const ALFA = { let: 0.9, zem: 0.9 };

const VS = /* glsl */ `
attribute vec3 aHrot;                               // hrot (v zemi konec v zemi)
attribute vec3 aKonec;                              // konec stopy (v zemi opeření)
attribute vec2 aStav;                               // x: 0 v letu, 1 v zemi; y: průhlednost (mizení v zemi)
uniform vec2 uRozliseni;                            // kreslicí plocha (px)
uniform float uPomer;                               // px na bod obrazovky
uniform vec4 uSirka;                                // hrot, stopa, zem (body), tloušťka (m)
uniform float uDelka;                               // nejkratší stopa v letu (body)
varying float vU;
varying vec2 vStav;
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
  // zdálky aspoň uDelka bodů (prodlouží se konec stopy, který se stejně ztrácí); šipka v zemi ne
  float minL = uDelka * uPomer * (1.0 - aStav.x);
  if (l > 0.5 && l < minL) { nb = na + smer * minL * 2.0 / uRozliseni; pb.xy = nb * pb.w; }
  vec4 mvPosition = mix(a, b, position.x);
  vec4 p = mix(pa, pb, position.x);
  float sirka = mix(mix(uSirka.x, uSirka.y, position.x), uSirka.z, aStav.x) * uPomer;
  sirka = max(sirka, uSirka.w * projectionMatrix[1][1] * 0.5 * uRozliseni.y / -mvPosition.z);
  p.xy += vec2(-smer.y, smer.x) * position.y * sirka / uRozliseni * p.w;   // ± půl šířky (NDC 2 / rozlišení na px)
  gl_Position = p;
  vU = position.x;
  vStav = aStav;
  #include <fog_vertex>
}`;
const FS = /* glsl */ `
uniform vec3 uLet;
uniform vec3 uDrevo;
uniform vec3 uPeri;
uniform vec2 uAlfa;                                 // světlá stopa u hrotu; tmavá šipka (v letu vpředu i v zemi)
varying float vU;
varying vec2 vStav;
#include <fog_pars_fragment>
void main() {
  float u = clamp(vU, 0.0, 1.0);
  // v letu vpředu tmavá šipka (na světlé trávě), za ní světlá stopa, která se ztrácí (na tmavé zemi a zdálky)
  float s = smoothstep(0.08, 0.24, u), w = clamp((u - 0.12) / 0.88, 0.0, 1.0);
  vec3 c = vStav.x < 0.5 ? mix(uDrevo, uLet, s) : mix(uDrevo, uPeri, smoothstep(0.55, 0.8, u));
  float a = (vStav.x < 0.5 ? mix(uAlfa.y, uAlfa.x * pow(1.0 - w, 1.2), s) : uAlfa.y) * vStav.y;
  gl_FragColor = vec4(c, a);
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

export class Sipky {
  constructor(scene, vyska = () => 0) {
    this.vyska = vyska;
    this.sipky = [];                                 // { p: Vector3, v: Vector3, zem: null | čas v zemi }
    this.krok = STOPA[0];                            // s – poslední krok letu (délka stopy)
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
      uSirka: { value: new THREE.Vector4(SIRKA.hrot, SIRKA.stopa, SIRKA.zem, SIRKA.tloustka) }, uDelka: { value: DELKA_ZDALKY },
      uLet: { value: new THREE.Color(BARVA.let) }, uDrevo: { value: new THREE.Color(BARVA.drevo) }, uPeri: { value: new THREE.Color(BARVA.peri) },
      uAlfa: { value: new THREE.Vector2(ALFA.let, ALFA.zem) },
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
    if (dt > 0) this.krok = Math.min(STOPA[1], Math.max(STOPA[0], dt));   // pauza: stopa zůstane
    const H = this.hrot.array, K = this.konec.array, S = this.stav.array;
    let i = 0;
    for (const s of zive) {
      const v = s.v, rv = Math.hypot(v.x, v.y, v.z) || 1, letu = s.zem === null;
      // délka podél rychlosti / |v|; stopa nesahá za místo výstřelu
      const d = letu ? Math.min(this.krok, Math.hypot(s.p.x - s.start[0], s.p.z - s.start[1]) / (Math.hypot(v.x, v.z) || 1)) : DELKA_V_ZEMI / rv;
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
