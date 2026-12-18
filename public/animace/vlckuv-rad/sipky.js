// Šipky z kuší jízdních střelců (Martin 2026-12-12): letí po balistické dráze ve směru jezdce, kreslí se jako tenká
// čárka podél rychlosti, po dopadu chvíli trčí šikmo v zemi. Martin 2026-12-18: „šly by ty šipky udělat kratší
// a subtilnější?“ – čárka v letu necelý metr, v zemi 0,35 m, světlejší a průsvitná, ať nekřičí.

import * as THREE from "three";

const MAX = 2000;                                   // šipek najednou
const RYCHLOST = 45;                                // m/s – odhad
const DOLET = [25, 35];                             // m – jízdní střílejí zblízka (Martin: pěší pod 50 m, jízdní ještě blíž)
const G = 9.81;
const DELKA_LETU = 0.02;                            // s – délka čárky v letu (rychlost × tento čas: 0,9 m)
const DELKA_V_ZEMI = 0.35;                          // m
const V_ZEMI = 4;                                   // s – jak dlouho trčí po dopadu

export class Sipky {
  constructor(scene, vyska = () => 0) {
    this.vyska = vyska;
    this.sipky = [];                                 // { p: Vector3, v: Vector3, zem: null | čas v zemi }
    this.poz = new Float32Array(MAX * 6);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(this.poz, 3).setUsage(THREE.DynamicDrawUsage));
    g.setDrawRange(0, 0);
    this.cary = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x6e5c46, transparent: true, opacity: 0.55, depthWrite: false }));
    this.cary.frustumCulled = false;
    scene.add(this.cary);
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
    this.cary.geometry.setDrawRange(0, 0);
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
    let i = 0;
    for (const s of zive) {
      const smer = s.v.clone().normalize(), d = s.zem === null ? s.v.length() * DELKA_LETU : DELKA_V_ZEMI;
      this.poz.set([s.p.x, s.p.y, s.p.z, s.p.x - smer.x * d, s.p.y - smer.y * d, s.p.z - smer.z * d], i);
      i += 6;
    }
    this.cary.geometry.attributes.position.needsUpdate = true;
    this.cary.geometry.setDrawRange(0, zive.length * 2);
  }
}
