// Korouhve 3 × 3 m na žerdi (Martin 2026-12-12): žerď navazuje na kopí korouhevníka (jezdec_ZA) a jede s ním,
// prapor je rovný obdélník vlající dozadu, žerdí ke špici. Znak podle jednotka.znak, jinak jednobarevná (jednotka.barva).
//
// Znaky (znaky/*.png, 512 × 512, čtvercový výřez):
//   cechy   – Wikimedia Commons „Banner of the Bohemian Coat of Arms.svg“ (Jiří Louda), volné dílo (PD-CzechGov)
//   morava  – „Moravia (red-silver).svg“ (Lukáš Mižoch), volné dílo (PD-CzechGov); štít bez obrysu na modrém poli
//   slezsko – „Banner of arms of Silesia.svg“ (Pavel Fric), volné dílo
//   uhry    – „Flag of Hungary (15th century, rectangular).svg“ (Sir Iain), volné dílo – prapor od Baie 1467
//   bosna   – modré pole, stříbrné břevno, 3 + 3 zlaté lilie (Kotromanićové); lilie z „Banner of King Tvrtko I
//             of Bosnia.svg“ (Mrmw), CC0
//   turecko – osmanská korouhev (Vozy k boji, nepřítel): rumělkově červené pole, tmavý půlměsíc rohy nahoru se
//             zubatou mřížkou, jak ho kreslí Konrad Grünenberg na čtvercových vlajkách osmanské lodi (Beschreibung der
//             Reise von Konstanz nach Jerusalem, kolem 1487, Badische Landesbibliothek Karlsruhe, Cod. St. Peter
//             pap. 32, fol. 50r; Wikimedia Commons, volné dílo); červené praporce s půlměsíci i v Caoursinově
//             Obléhání Rhodu (BnF Lat. 6067, kolem 1483). Překresleno podle skenu, barva pole ze skenu
//             (220, 85, 42). Osmanské obrazy 15. století chybí – půlměsíc je doložen jen západními prameny.

import * as THREE from "three";

const STRANA = 3;                                   // m – prapor 3 × 3 (Martin)
const VRCH = 7.9;                                   // m – vrchol žerdi nad zemí
// kopí jezdce jezdec_ZA (změřeno v Blenderu, three.js: x vpřed, y nahoru, z vpravo): patka a hrot
const PATKA = new THREE.Vector3(0.43, 0.65, 0.18);
const HROT = new THREE.Vector3(0.61, 4.55, 0.28);

export class Korouhve {
  constructor(scene, renderer) {
    this.scene = scene;
    this.skupina = new THREE.Group();
    scene.add(this.skupina);
    this.kusy = [];                                  // [{ obj, kus }]
    this.textury = new Map();
    this.loader = new THREE.TextureLoader();
    this.anizo = renderer.capabilities.getMaxAnisotropy();
    // žerď podél osy kopí, prodloužená nahoru
    const osa = HROT.clone().sub(PATKA).normalize();
    const delka = (VRCH - PATKA.y) / osa.y;
    const zerd = new THREE.CylinderGeometry(0.03, 0.035, delka, 8);
    zerd.translate(0, delka / 2, 0);
    zerd.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), osa));
    zerd.translate(PATKA.x, PATKA.y, PATKA.z);
    this.zerd = zerd;
    this.matZerdi = new THREE.MeshLambertMaterial({ color: 0x5a4632 });
    // prapor: horní okraj 0,1 m pod vrcholem žerdi, žerdí (u = 0) ke špici – zleva při pohledu diváka (od −z)
    const yStred = VRCH - 0.1 - STRANA / 2;
    const u = (yStred - PATKA.y) / osa.y;
    const xZerdi = PATKA.x + osa.x * u, zZerdi = PATKA.z + osa.z * u;
    const prapor = new THREE.PlaneGeometry(STRANA, STRANA);
    prapor.rotateY(Math.PI);
    prapor.translate(xZerdi - STRANA / 2 - 0.03, yStred, zZerdi);
    this.prapor = prapor;
    // praporec (Martin 2026-12-17: praporec sv. Adriána ve Velkém vojsku proti Švýcarům) – menší, 2 × 1,4 m
    const yMaly = VRCH - 0.8, uMaly = (yMaly - PATKA.y) / osa.y;
    this.praporMaly = new THREE.PlaneGeometry(2, 1.4).rotateY(Math.PI).translate(PATKA.x + osa.x * uMaly - 1 - 0.03, yMaly, PATKA.z + osa.z * uMaly);
    // Martin 2026-12-16: korouhev na voze („Jiné šikování vuzuov“) – stejná žerď a prapor, svisle od paty (0, 0, 0)
    this.zerdSvisle = new THREE.CylinderGeometry(0.03, 0.035, delka, 8).translate(0, delka / 2, 0);
    this.praporSvisle = new THREE.PlaneGeometry(STRANA, STRANA).rotateY(Math.PI).translate(-STRANA / 2 - 0.03, delka - 0.1 - STRANA / 2, 0);
  }

  material(znak, barva = "#d8cfb9") {
    const klic = znak || barva;
    if (!this.textury.has(klic)) {
      let mat;
      if (!znak) mat = new THREE.MeshLambertMaterial({ color: new THREE.Color(barva), side: THREE.DoubleSide });
      else {
        const t = this.loader.load(new URL(`./znaky/${znak}.png`, import.meta.url).href);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = this.anizo;
        mat = new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide });
      }
      this.textury.set(klic, mat);
    }
    return this.textury.get(klic);
  }

  // jednotky stavby: korouhev mají ty s rolí „korouhev“ – jezdec, nebo vůz (j.naVoze = { lx, ly, lz }: pata žerdi
  // v souřadnicích vozu, žerď svisle)
  postav(jednotky) {
    this.skupina.clear();
    this.kusy = [];
    for (const j of jednotky) {
      const kus = j.role === "korouhev" && (j.naVoze ? j.kusy?.vuz : j.kusy?.jezdec);
      if (!kus) continue;
      const obj = new THREE.Group(), nv = j.naVoze;
      const z = new THREE.Mesh(nv ? this.zerdSvisle : this.zerd, this.matZerdi), p = new THREE.Mesh(nv ? this.praporSvisle : j.praporec ? this.praporMaly : this.prapor, this.material(j.znak, j.barva));
      z.castShadow = p.castShadow = true;
      if (nv) for (const m of [z, p]) m.position.set(nv.lx, nv.ly, nv.lz);
      obj.add(z, p);
      this.skupina.add(obj);
      this.kusy.push({ obj, kus });
    }
    this.update();
  }

  // poloha a natočení podle kusu (Dav: lokální +x → (cos θ, −sin θ) v xz, tj. rotace kolem y o θ)
  update() {
    for (const { obj, kus } of this.kusy) {
      obj.visible = !kus.skryt;
      obj.position.set(kus.px, kus.py || 0, kus.pz);
      obj.rotation.y = kus.prot;
      obj.scale.setScalar(kus.s || 1);
    }
  }
}
