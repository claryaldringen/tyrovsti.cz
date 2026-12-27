// Hromadné vykreslování vozového vojska (tisíce vozů, koní a postav z /heerzug) – three.js, WebGL 2.
//
// Každý typ (soubor GLB z /heerzug/modely) se kreslí po dávkách: jedna InstancedMesh na každou síť (primitiv) typu
// a úroveň detailu. Animace kroku se při načtení zapeče z klipu GLB do textury matic kostí (kosti × snímky smyčky)
// a přehrává ji vertex shader podle fáze kusu – bez koster a mixerů na CPU. Jednodušší úrovně detailu počítá
// meshoptimizer (jen nový index, vrcholy i váhy kostí zůstávají), takže jedna textura kostí slouží všem úrovním.
// Srst koní a barvy oděvů jsou atributy instance (jako konskyMaterial a prebarvenyMaterial v /heerzug).
//
// Chody (Martin 2026-12-17: „A útočící koně ať cválají“): jezdecký kůň a jezdec mají v textuře za smyčkou kroku
// i smyčky klusu, cvalu a trysku (klipy jen s kostrou koně z web_chody_kone.py; jezdec sedí tuhý na kosti hřbetu,
// jeho smyčky se odvodí z pohybu té kosti). Chod kusu se volí podle rychlosti (posun za snímek v čase scény,
// vyhlazený, s hysterezí), nebo ho scéna vynutí vlastností kusu `k.chod = "krok" | "klus" | "cval" | "trysk"`
// (jezdci i koni zvlášť).
// Fáze každého chodu = ujetá dráha / délka kroku chodu; při změně chodu se oba chody krátce prolnou.
import * as THREE from "three";
import { MeshoptSimplifier } from "https://cdn.jsdelivr.net/npm/meshoptimizer@0.22.0/meshopt_simplifier.module.js";
import { SRSTI } from "/animace/heerzug/heerzug.js?v=2";

export const MODELY = "/animace/heerzug/modely/";
const FPS = 30;                                      // snímků zapečené smyčky za sekundu
// úrovně detailu: hranice vzdálenosti (m) a podíl trojúhelníků; postava je ~1,8 m vysoká, při fov 30° a 1000 px
// výšky obrazu má ve 140 m ~24 px a v 500 m ~7 px. Úroveň 1 zjednoduší meshoptimizer (drží švy barev a UV, na
// modelech z Heerzugu se zastaví asi na polovině), úrovně 2 a 3 shlukují vrcholy do mřížky (vertex clustering).
export const LOD_HRANICE = [45, 140, 500];
const LOD1 = [0.3, 0.02];                            // podíl, chyba (meshoptimizer)
const LOD_SHLUK = [0.06, 0.015];                     // podíl pro úrovně 2 a 3
const D_OTEZE = 70;                                  // m – otěže jen zblízka (tenké řemeny v dálce nejsou vidět)
const MAX_OTEZI = 480;                               // řemenů v jedné dávce (vůz 4 + zápřah 12–16, jezdec 4)
// chody: 0 krok (klip modelu), 1 klus, 2 cval, 3 trysk. Klus od 2,5 m/s, cval od 4,6 m/s, trysk od 6,3 m/s; zpět
// až pod 2, 4,2 a 5,8 m/s (hystereze). Scény: klus 4 m/s zůstane klusem, objíždění 5 m/s a koněberci 6 m/s cválají,
// útok „tryskem“ 6,5 m/s, odtah 7 m/s a honba 8–9 m/s je trysk. Cval (horse.canter) má kopyta v opoře čistá,
// trysk (horse.gallop, 10 snímků) je natažený, ale kopyta v něm trochu kloužou – proto až pro nejrychlejší jízdu.
export const CHODY = ["krok", "klus", "cval", "trysk"];
const CHOD_NAHORU = [2.5, 4.6, 6.3];                 // m/s: krok → klus, klus → cval, cval → trysk
const CHOD_DOLU = [2.0, 4.2, 5.8];                   // m/s: klus → krok, cval → klus, trysk → cval
const V_TAU = 0.15;                                  // s – vyhlazení rychlosti (čas scény)
const V_MAX = 25;                                    // m/s – rychlejší posun je skok (restart scény), ne jízda
const PRECHOD = 0.25;                                // s – prolnutí dvou chodů při změně (čas scény)
const MIN_RADKU_CHODU = 20;                          // řádků textury na smyčku dalšího chodu (aspoň)

// --- smyčka klipu (jako /heerzug): posun na nulu, délka = perioda, závěrečný klíč rovný prvnímu ----------------
const upraveneKlipy = new WeakSet();
function smycka(klip, perioda) {
  if (upraveneKlipy.has(klip)) return klip;
  upraveneKlipy.add(klip);
  const t0 = Math.min(...klip.tracks.map((t) => t.times[0]));
  if (t0 > 0 && t0 < 0.2) for (const p of new Set(klip.tracks.map((t) => t.times))) for (let i = 0; i < p.length; i++) p[i] -= t0;
  klip.duration = perioda;
  klip.tracks = klip.tracks.map((t) => {
    const n = t.times.length, k = t.getValueSize();
    if (n < 2 || t.times[n - 1] >= perioda - 1e-4) return t;
    const casy = new Float32Array(n + 1), hodnoty = new Float32Array(t.values.length + k);
    casy.set(t.times); casy[n] = perioda;
    hodnoty.set(t.values); hodnoty.set(t.values.subarray(0, k), t.values.length);
    return new t.constructor(t.name, casy, hodnoty, t.getInterpolation());
  });
  return klip;
}

// --- barvy vrcholů: druh látky a srst v průhlednosti barvy (web_export.web_materialy) ---------------------------
const druhLatky = (a) => (a > 0.62 && a < 0.88 ? 1 : a > 0.37 && a <= 0.62 ? 2 : 0);
function maDruhy(g) {
  const c = g.attributes.color;
  if (!c || c.itemSize < 4) return false;
  for (let i = 0; i < c.count; i += 7) if (druhLatky(c.getW(i))) return true;
  return false;
}
function prumerBarvy(g) {                            // průměrná barva kabátce a nohavic vzoru
  const c = g.attributes.color, s = [[0, 0, 0, 0], [0, 0, 0, 0]];
  for (let i = 0; i < c.count; i++) {
    const d = druhLatky(c.getW(i)) - 1;
    if (d === 0 || d === 1) { s[d][0] += c.getX(i); s[d][1] += c.getY(i); s[d][2] += c.getZ(i); s[d][3]++; }
  }
  return s.map((a) => (a[3] ? [a[0] / a[3], a[1] / a[3], a[2] / a[3]] : [1, 1, 1]));
}
const kodSrsti = (a) => (a > 0.18 && a < 0.32 ? Math.round((a - 0.2) * 100) : a > 0.36 && a < 0.44 ? 100 : -1);
function maSrst(g) {
  const c = g.attributes.color;
  if (!c || c.itemSize < 4) return false;
  for (let i = 0; i < c.count; i += 5) if (kodSrsti(c.getW(i)) >= 0) return true;
  return false;
}
// barva vrcholu srsti → poměr jasu k průměru vrcholů se stejným kódem (heerzug.js variaceSrsti)
const _variace = new WeakSet();
function variaceSrsti(g) {
  const c = g.attributes.color;
  if (_variace.has(c)) return;
  _variace.add(c);
  const jas = (i) => 0.2126 * c.getX(i) + 0.7152 * c.getY(i) + 0.0722 * c.getZ(i);
  const soucet = new Map(), pocet = new Map();
  for (let i = 0; i < c.count; i++) {
    const k = kodSrsti(c.getW(i));
    if (k < 0) continue;
    soucet.set(k, (soucet.get(k) || 0) + jas(i));
    pocet.set(k, (pocet.get(k) || 0) + 1);
  }
  for (let i = 0; i < c.count; i++) {
    const k = kodSrsti(c.getW(i));
    if (k < 0) continue;
    const v = Math.min(1.9, Math.max(0.3, jas(i) / Math.max(1e-4, soucet.get(k) / pocet.get(k))));
    c.setXYZ(i, v / 2, v / 2, v / 2);
  }
  c.needsUpdate = true;
}

// --- shlukování vrcholů: vrcholy v jedné buňce mřížky se slijí do prvního z nich, zdegenerované a zdvojené
// trojúhelníky odpadnou. Velikost buňky se hledá půlením, aby trojúhelníků zbylo nejvýš cil.
function shlukni(idx, P, h, min) {
  const rep = new Map(), out = [], videno = new Set();
  const bunka = (v) => {
    const k = Math.floor((P[v * 3] - min[0]) / h) + 4096 * (Math.floor((P[v * 3 + 1] - min[1]) / h) + 4096 * Math.floor((P[v * 3 + 2] - min[2]) / h));
    let r = rep.get(k);
    if (r === undefined) rep.set(k, (r = v));
    return r;
  };
  for (let i = 0; i < idx.length; i += 3) {
    const a = bunka(idx[i]), b = bunka(idx[i + 1]), c = bunka(idx[i + 2]);
    if (a === b || b === c || a === c) continue;
    // stejný trojúhelník (i otočený začátkem) jen jednou
    const m = Math.min(a, b, c), k = m === a ? `${a},${b},${c}` : m === b ? `${b},${c},${a}` : `${c},${a},${b}`;
    if (videno.has(k)) continue;
    videno.add(k);
    out.push(a, b, c);
  }
  return out;
}
function shluky(idx, P, cil) {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < idx.length; i++) {
    for (let a = 0; a < 3; a++) { const x = P[idx[i] * 3 + a]; if (x < min[a]) min[a] = x; if (x > max[a]) max[a] = x; }
  }
  const rozmer = Math.max(max[0] - min[0], max[1] - min[1], max[2] - min[2], 1e-3);
  let lo = rozmer / 4000, hi = rozmer / 2, nej = null;
  for (let it = 0; it < 16; it++) {
    const h = Math.sqrt(lo * hi), r = shlukni(idx, P, h, min);
    if (r.length / 3 > cil) lo = h;
    else { nej = r; hi = h; }
  }
  return nej || shlukni(idx, P, hi, min);
}

// --- dřevo (heerzug.js pripravitDrevo – textury s absolutní cestou) ----------------------------------------
let TEXTURY_DREVA = null;
function texturyDreva() {
  if (!TEXTURY_DREVA) {
    const tl = new THREE.TextureLoader();
    const t = (f) => {
      const x = tl.load(MODELY + f);
      x.wrapS = x.wrapT = THREE.RepeatWrapping;
      x.flipY = false;
      x.colorSpace = THREE.NoColorSpace;
      x.anisotropy = 8;
      return x;
    };
    TEXTURY_DREVA = { kresba: t("drevo_kresba.jpg"), relief: t("drevo_relief.jpg") };
  }
  return TEXTURY_DREVA;
}

// --- shadery ---------------------------------------------------------------------------------------------------
const VS_DEKLARACE = /* glsl */ `
#ifdef DAV_CHODY
attribute vec3 aFaze;                  // chod + fáze (0–1), předchozí chod + fáze, váha předchozího (prolnutí)
uniform vec2 uChody[4];                // první řádek a počet řádků smyčky chodu v textuře kostí
#else
attribute float aFaze;
#endif
#ifdef DAV_LOCAL
uniform mat4 uLocal; uniform mat3 uLocalN;
#endif
#ifdef DAV_BARVY
attribute vec4 aB1; attribute vec4 aB2; varying vec4 vB1; varying vec4 vB2;
#endif
#ifdef DAV_KOSTI
uniform highp sampler2D uKosti; uniform float uSnimku;
attribute vec4 skinIndex; attribute vec4 skinWeight;
mat4 davKost(int b, int f) {
  int x = b * 4;
  return mat4(texelFetch(uKosti, ivec2(x, f), 0), texelFetch(uKosti, ivec2(x + 1, f), 0),
              texelFetch(uKosti, ivec2(x + 2, f), 0), texelFetch(uKosti, ivec2(x + 3, f), 0));
}
mat4 davSkinRadky(int f0, int f1, float w) {   // vážený součet matic kostí, lineárně mezi dvěma řádky
  mat4 S = mat4(0.0);
  for (int k = 0; k < 4; k++) {
    float wk = skinWeight[k];
    if (wk > 0.0) { int b = int(skinIndex[k] + 0.5); S += wk * ((1.0 - w) * davKost(b, f0) + w * davKost(b, f1)); }
  }
  return S;
}
#ifdef DAV_CHODY
mat4 davSkinChod(float x) {            // x = chod + fáze; smyčka chodu od řádku uChody[chod].x, uChody[chod].y řádků
  float g = floor(x);
  vec2 ch = uChody[int(g + 0.5)];
  float fz = (x - g) * ch.y, f0f = floor(fz);
  int f0 = int(ch.x + f0f + 0.5);
  int f1 = f0f + 1.5 > ch.y ? int(ch.x + 0.5) : f0 + 1;
  return davSkinRadky(f0, f1, fz - f0f);
}
mat4 davSkin() {
  mat4 S = davSkinChod(aFaze.x);
  if (aFaze.z > 0.0) S = (1.0 - aFaze.z) * S + aFaze.z * davSkinChod(aFaze.y);   // prolnutí s předchozím chodem
  return S;
}
#else
mat4 davSkin() {                       // lineárně mezi dvěma snímky smyčky
  int f0, f1; float w;
  if (aFaze < -0.5) { f0 = int(uSnimku + 0.5); f1 = f0; w = 0.0; }   // klidový snímek za smyčkou (kus stojí)
  else {
    float fz = fract(aFaze) * uSnimku, f0f = floor(fz);
    w = fz - f0f; f0 = int(f0f); f1 = f0 + 1;
    if (f1 >= int(uSnimku + 0.5)) f1 = 0;
  }
  return davSkinRadky(f0, f1, w);
}
#endif
#endif
`;
const FS_SRST = /* glsl */ `
#ifdef USE_COLOR_ALPHA
if (vColor.a > 0.18 && vColor.a < 0.32) {
  float noha = clamp((0.3 - vColor.a) / 0.1, 0.0, 1.0);
  diffuseColor.rgb = 2.0 * vColor.rgb * mix(vB1.rgb, vec3(0.012, 0.01, 0.009), noha * vB1.a);
} else if (vColor.a > 0.36 && vColor.a < 0.44) diffuseColor.rgb = 2.0 * vColor.rgb * vB2.rgb;
#endif
`;
const FS_LATKA = /* glsl */ `
#ifdef USE_COLOR_ALPHA
if (vColor.a > 0.62 && vColor.a < 0.88) { if (vB1.a > 0.5) diffuseColor.rgb *= vB1.rgb / max(uPrumKabat, vec3(0.02)); }
else if (vColor.a > 0.37 && vColor.a <= 0.62) { if (vB2.a > 0.5) diffuseColor.rgb *= vB2.rgb / max(uPrumNohavice, vec3(0.02)); }
#endif
`;
const uniformyDilu = (kosti, local) => {
  const u = {};
  if (kosti) Object.assign(u, { uKosti: { value: kosti.tex }, uSnimku: { value: kosti.n } });
  if (kosti?.chody) u.uChody = { value: kosti.chody };
  if (local) Object.assign(u, { uLocal: { value: local }, uLocalN: { value: new THREE.Matrix3().getNormalMatrix(local) } });
  return u;
};
function upravitMaterial(mat, varianta, kosti, local, prumer) {
  mat.defines = { ...(mat.defines || {}) };
  if (kosti) mat.defines.DAV_KOSTI = "";
  if (kosti?.chody) mat.defines.DAV_CHODY = "";
  if (local) mat.defines.DAV_LOCAL = "";
  if (varianta === "srst" || varianta === "latka") mat.defines.DAV_BARVY = "";
  const u = uniformyDilu(kosti, local);
  if (varianta === "latka") Object.assign(u, { uPrumKabat: { value: new THREE.Vector3(...prumer[0]) }, uPrumNohavice: { value: new THREE.Vector3(...prumer[1]) } });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\n" + VS_DEKLARACE)
      .replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
#ifdef DAV_BARVY
vB1 = aB1; vB2 = aB2;
#endif
#ifdef DAV_KOSTI
mat4 davS = davSkin();
objectNormal = normalize(mat3(davS) * objectNormal);
#endif
#ifdef DAV_LOCAL
objectNormal = normalize(uLocalN * objectNormal);
#endif`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
#ifdef DAV_KOSTI
transformed = (davS * vec4(transformed, 1.0)).xyz;
#endif
#ifdef DAV_LOCAL
transformed = (uLocal * vec4(transformed, 1.0)).xyz;
#endif`);
    let fs = "";
    if (varianta === "srst") fs = FS_SRST;
    else if (varianta === "latka") fs = FS_LATKA;
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", `#include <common>
#ifdef DAV_BARVY
varying vec4 vB1; varying vec4 vB2;
#endif
${varianta === "latka" ? "uniform vec3 uPrumKabat; uniform vec3 uPrumNohavice;" : ""}`)
      .replace("#include <color_fragment>", `#include <color_fragment>\n${fs}\ndiffuseColor.a = opacity;`);
  };
  mat.customProgramCacheKey = () => `dav_${varianta}_${kosti ? (kosti.chody ? 2 : 1) : 0}_${local ? 1 : 0}_${mat.map ? 1 : 0}`;
  return mat;
}
function materialStinu(kosti, local) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  m.defines = {};
  if (kosti) m.defines.DAV_KOSTI = "";
  if (kosti?.chody) m.defines.DAV_CHODY = "";
  if (local) m.defines.DAV_LOCAL = "";
  const u = uniformyDilu(kosti, local);
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\n" + VS_DEKLARACE)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
#ifdef DAV_KOSTI
transformed = (davSkin() * vec4(transformed, 1.0)).xyz;
#endif
#ifdef DAV_LOCAL
transformed = (uLocal * vec4(transformed, 1.0)).xyz;
#endif`);
  };
  m.customProgramCacheKey = () => `davstin_${kosti ? (kosti.chody ? 2 : 1) : 0}_${local ? 1 : 0}`;
  return m;
}

// --- pomocné ---------------------------------------------------------------------------------------------------
const _m = new THREE.Matrix4(), _k = new THREE.Matrix4(), _pre = new THREE.Matrix4(), _root = new THREE.Matrix4(),
  _rz = new THREE.Matrix4(), _v = new THREE.Vector3(), _projekce = new THREE.Matrix4();
const _frustum = new THREE.Frustum(), _koule = new THREE.Sphere();
const _e = new THREE.Euler(), _q = new THREE.Quaternion(), _s3 = new THREE.Vector3();
const stejne = (a, b) => a.length === b.length && a.every((x, i) => Math.abs(x - b[i]) < 1e-5);
const NOHY = /^(upperleg|lowerleg)\d*[LR]\.|^Pesak\.position/;   // stopy klipu chůze: nohy a zdvih těla
function klipSNohama(stoj, chuze) {
  const k = chuze.animations[0], nohy = k.tracks.filter((t) => NOHY.test(t.name)).map((t) => t.clone()), jm = new Set(nohy.map((t) => t.name));
  const chodidla = ["footL", "footR"].map((b) => chuze.scene.getObjectByName(b)).filter(Boolean).map((o) => new THREE.QuaternionKeyframeTrack(`${o.name}.quaternion`, [0], o.quaternion.toArray()));
  for (const t of chodidla) jm.add(t.name);
  return new THREE.AnimationClip("chuze", k.duration, [...nohy, ...chodidla, ...stoj.animations[0].tracks.filter((t) => !jm.has(t.name)).map((t) => t.clone())]);
}
const PRAVA_NOHA = /^(pelvis|upperleg\d*|lowerleg\d*|foot|toe[\d-]*)\.R$/;   // kosti pravé nohy pěšáka (web_pesak.py)

// klip chodu na kořeni jiného souboru (kůň z kun_jezdecky*.glb): jen stopy uzlů, které tam jsou (jinak hlásí chybu)
function klipPro(root, klip) {
  const tracks = klip.tracks.filter((tr) => root.getObjectByName(THREE.PropertyBinding.parseTrackName(tr.name).nodeName));
  return new THREE.AnimationClip(klip.name, klip.duration, tracks);
}
const stavUzlu = (root) => { const a = []; root.traverse((o) => a.push([o, o.position.clone(), o.quaternion.clone(), o.scale.clone()])); return a; };
const obnovUzly = (a) => { for (const [o, p, q, s] of a) { o.position.copy(p); o.quaternion.copy(q); o.scale.copy(s); } };
// světové matice kosti `kost` koně (gltf) po n snímcích smyčky klipu – kost hřbetu, na které sedí jezdec
const _drahyKosti = new WeakMap();
function drahaKosti(gltf, klip, perioda, n, kost) {
  let c = _drahyKosti.get(klip);
  if (!c) _drahyKosti.set(klip, (c = new Map()));
  const kl = `${n}|${perioda}|${kost}|${gltf.scene.uuid}`;
  if (c.has(kl)) return c.get(kl);
  const root = gltf.scene, puvodni = stavUzlu(root);
  root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.set(1, 1, 1);
  const b = root.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(kost));
  const mixer = new THREE.AnimationMixer(root);
  mixer.clipAction(klipPro(root, klip)).play();
  const out = [];
  for (let f = 0; f < n; f++) {
    mixer.setTime((f / n) * perioda);
    root.updateMatrixWorld(true);
    out.push(b ? b.matrixWorld.clone() : null);
  }
  mixer.stopAllAction(); mixer.uncacheRoot(root);
  obnovUzly(puvodni);
  root.updateMatrixWorld(true);
  const vysl = b ? out : null;
  c.set(kl, vysl);
  return vysl;
}

// fáze kusu k v chodu ch (0–1; těsně pod 1, aby chod + fáze ve float32 nepřetekl do dalšího chodu)
function fazeChodu(ch, k) {
  const x = k.ujeto / ch.krok + k.faze0;
  return Math.min(x - Math.floor(x), 0.9999);
}
// poloha kotvy (souřadnice typu) v chodu + fázi x
const _K = new THREE.Vector3();
function kotvaChodu(t, d, x, out) {
  const g = Math.floor(x), ch = t.chody[g], fz = (x - g) * ch.n, f0 = Math.floor(fz), w = fz - f0;
  const r0 = (ch.od + f0) * 3, r1 = (ch.od + ((f0 + 1) % ch.n)) * 3;
  return out.set(d[r0] * (1 - w) + d[r1] * w, d[r0 + 1] * (1 - w) + d[r1 + 1] * w, d[r0 + 2] * (1 - w) + d[r1 + 2] * w);
}

function textura(data, sirka, vyska) {
  const t = new THREE.DataTexture(data, sirka, vyska, THREE.RGBAFormat, THREE.FloatType);
  t.magFilter = t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.needsUpdate = true;
  return t;
}

// --- dav ---------------------------------------------------------------------------------------------------------
export class Dav {
  constructor(scene) {
    this.koren = new THREE.Group();
    this.koren.name = "dav";
    scene.add(this.koren);
    this.scene = scene;
    this.typy = new Map();                           // klíč (soubor) → typ
    this.lodNasobek = 1;                             // na mobilu < 1 (dřív do jednodušších úrovní)
    this.stiny = true;
    this.trojuhelniku = 0;
    this.kreslenych = 0;
    this.jednotky = [];
    this.oteze = new OtezeDavka(scene, MAX_OTEZI);
    this.cas = 0;                                    // čas scény (s) – rychlost kusů pro chody
  }

  // cfg: { perioda (s smyčky), krok (m za cyklus), prebarvit, srst: "kun" | "tym" | null, kola: {uzel: r}, kotvy: [jména],
  // klid (pěšák z web_pesak.py: zapéct i klidový postoj – kus s k.stoji pak stojí, ne zastavený v kroku),
  // chody: { klus, cval, trysk: { klip, perioda, krok } } (jezdecký kůň – klipy kostry koně; jezdec s nasedl),
  // nasedl: { gltf (kůň jezdce), kost } – jezdec sedí tuhý na kosti koně, smyčky jeho chodů se odvodí z pohybu kosti }
  async pripravTyp(klic, gltf, cfg = {}) {
    await MeshoptSimplifier.ready;
    const root = gltf.scene;
    root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.set(1, 1, 1);
    root.updateMatrixWorld(true);
    const meshe = [];
    root.traverse((o) => { if (o.isMesh) meshe.push(o); });

    // zapečení animace: snímek f v čase f / n periody
    // (cfg.chuze – chodící model na téže kostře: postoj bez chůze (sklopená píka) dostane jeho nohy, stojí svým postojem)
    const klip = cfg.perioda && gltf.animations.length ? smycka(cfg.chuze ? klipSNohama(gltf, cfg.chuze) : gltf.animations[0], cfg.perioda) : null;
    const n = klip ? Math.max(2, Math.round(cfg.perioda * FPS)) : 1;
    // Martin 2026-12-14: stojící pěší mají stát, ne být zastavení uprostřed kroku. Pěšák z web_pesak.py má ve fázi 1/4
    // levou a ve fázi 3/4 pravou nohu na zemi pod pánví (nohy se míjejí, ruce nekmitají, pánev stejně vysoko), druhá
    // noha je ve vzduchu. Klidový postoj = horní polovina a levá noha z 1/4, pravá noha z 3/4 – nohy u sebe, obě na
    // zemi. Uloží se jako snímek n za smyčkou (řádek textury navíc); kreslí ho kus s k.stoji (aFaze = −1).
    const klid = !!(klip && cfg.klid), nr = n + (klid ? 1 : 0);
    // jezdec: tělo (uzel pod kořenem, který klip kroku posouvá) = kost hřbetu koně × stálý posun z prvního snímku kroku
    const telo = klip && cfg.chody && cfg.nasedl ? root.children.find((o) => klip.tracks.some((tr) => tr.name.startsWith(o.name + "."))) : null;
    const hrbetKroku = telo ? drahaKosti(cfg.nasedl.gltf, smycka(cfg.nasedl.gltf.animations[0], cfg.perioda), cfg.perioda, n, cfg.nasedl.kost) : null;
    // chody (klus, cval, trysk): smyčky za krokem (a klidovým snímkem), každá s vlastním počtem řádků; jezdec jen
    // když ví, na které kosti koně sedí
    const chodyTypu = [{ od: 0, n, krok: cfg.krok || 1 }];
    let radky = nr;
    if (klip && cfg.chody && (!cfg.nasedl || hrbetKroku)) {
      for (const jm of CHODY.slice(1)) {
        const ch = cfg.chody[jm];
        if (!ch?.klip) { chodyTypu.push(null); continue; }
        const ng = Math.max(MIN_RADKU_CHODU, Math.round(ch.perioda * FPS));
        chodyTypu.push({ od: radky, n: ng, krok: ch.krok, perioda: ch.perioda, klip: smycka(ch.klip, ch.perioda) });
        radky += ng;
      }
    }
    const sChody = radky > nr;
    const vychozi = sChody ? stavUzlu(root) : null;   // uzly před animací (chod koně začíná z klidové pózy souboru)
    const mixer = klip ? new THREE.AnimationMixer(root) : null;
    if (mixer) mixer.clipAction(klip).play();
    const kostry = new Map();                        // klíč kostry → {data, nb, meshe}
    const klicKostry = (m) => `${m.skeleton.bones[0].uuid}|${m.skeleton.bones.length}|${m.bindMatrix.elements.map((x) => x.toFixed(5)).join()}|${m.matrixWorld.elements.map((x) => x.toFixed(5)).join()}`;
    const kostraMeshe = new Map();
    for (const m of meshe) {
      if (!m.isSkinnedMesh) continue;
      const kk = klicKostry(m);
      if (!kostry.has(kk)) kostry.set(kk, { nb: m.skeleton.bones.length, data: new Float32Array(m.skeleton.bones.length * 16 * radky), m });
      kostraMeshe.set(m, kostry.get(kk));
    }
    const pevne = new Map();                         // síť bez kostry → matice po snímcích
    for (const m of meshe) if (!m.isSkinnedMesh) pevne.set(m, new Float32Array(16 * radky));
    const kotvy = (cfg.kotvy || []).map((jm) => [jm, root.getObjectByName(jm)]).filter(([, o]) => o);
    const kotvyData = new Map(kotvy.map(([jm]) => [jm, new Float32Array(3 * radky)]));
    // matice kostí v čase cas do řádku f (jenNoha: jen kosti pravé nohy – klidový snímek; cas null: póza už nastavená)
    const zapec = (cas, f, jenNoha = false) => {
      if (mixer && cas !== null) mixer.setTime(cas);
      root.updateMatrixWorld(true);
      for (const K of kostry.values()) {
        const m = K.m, sk = m.skeleton;
        _pre.multiplyMatrices(m.matrixWorld, m.bindMatrixInverse);
        for (let b = 0; b < K.nb; b++) {
          if (jenNoha && !PRAVA_NOHA.test(sk.bones[b].name)) continue;
          _k.multiplyMatrices(_pre, sk.bones[b].matrixWorld).multiply(sk.boneInverses[b]).multiply(m.bindMatrix);
          _k.toArray(K.data, (f * K.nb + b) * 16);
        }
      }
      if (jenNoha) return;
      for (const [m, a] of pevne) m.matrixWorld.toArray(a, f * 16);
    };
    const zapecKotvy = (f) => { for (const [jm, o] of kotvy) o.getWorldPosition(_v).toArray(kotvyData.get(jm), f * 3); };
    let posun = null;
    for (let f = 0; f < n; f++) {
      zapec((f / n) * cfg.perioda, f);
      zapecKotvy(f);
      if (f === 0 && sChody && hrbetKroku) posun = hrbetKroku[0].clone().invert().multiply(telo.matrixWorld);
    }
    if (klid && cfg.chuze) { mixer.stopAllAction(); mixer.clipAction(gltf.animations[0]).play(); mixer.setTime(0); zapec(null, n); }
    else if (klid) { zapec(0.25 * cfg.perioda, n); zapec(0.75 * cfg.perioda, n, true); }
    if (mixer) { mixer.stopAllAction(); mixer.uncacheRoot(root); }
    if (sChody) {
      const poKroku = stavUzlu(root);
      for (const ch of chodyTypu.slice(1)) {
        if (!ch) continue;
        if (posun) {                               // jezdec jede s koněm: tělo na kosti hřbetu v chodu koně
          const hrbet = drahaKosti(cfg.nasedl.gltf, ch.klip, ch.perioda, ch.n, cfg.nasedl.kost);
          for (let f = 0; f < ch.n; f++) {
            _m.multiplyMatrices(hrbet[f], posun).decompose(telo.position, telo.quaternion, telo.scale);
            zapec(null, ch.od + f);
            zapecKotvy(ch.od + f);
          }
        } else {                                   // kůň: klip chodu na kostře z klidové pózy
          obnovUzly(vychozi);
          const m2 = new THREE.AnimationMixer(root);
          m2.clipAction(klipPro(root, ch.klip)).play();
          for (let f = 0; f < ch.n; f++) {
            m2.setTime((f / ch.n) * ch.perioda);
            zapec(null, ch.od + f);
            zapecKotvy(ch.od + f);
          }
          m2.stopAllAction(); m2.uncacheRoot(root);
        }
      }
      obnovUzly(poKroku);                          // dál (úrovně detailu, pevné díly) jako bez chodů
      root.updateMatrixWorld(true);
    }
    for (const K of kostry.values()) K.tex = textura(K.data, K.nb * 4, radky);
    // uniform uChody: (první řádek, řádků) pro krok, klus, cval a trysk; chybějící chod = krok (nevybere se)
    const uChody = sChody ? chodyTypu.map((ch) => new THREE.Vector2((ch || chodyTypu[0]).od, (ch || chodyTypu[0]).n)) : null;

    const typ = { klic, cfg, n, klid, krok: cfg.krok || 1, chody: sChody ? chodyTypu : null, casti: [], kusy: [], kotvy: kotvyData,
      stred: new THREE.Vector3(), polomer: 1 };
    const obal = new THREE.Box3();
    for (const m of meshe) {
      const g0 = m.geometry;
      if (!g0.index) continue;
      const g = new THREE.BufferGeometry();
      for (const jm of ["position", "normal", "color", "uv", "skinIndex", "skinWeight"]) if (g0.attributes[jm]) g.setAttribute(jm, g0.attributes[jm]);
      let kosti = null, local = null, kolo = null;
      if (m.isSkinnedMesh) {
        const K = kostraMeshe.get(m);
        kosti = { tex: K.tex, n, chody: uChody };
      } else {
        const a = pevne.get(m);
        let pohybliva = false;
        for (let f = 1; f < radky && !pohybliva; f++) pohybliva = !stejne(a.subarray(0, 16), a.subarray(f * 16, f * 16 + 16));
        if (pohybliva) {                             // tuhý díl na animovaném uzlu → jedna „kost“
          kosti = { tex: textura(a, 4, radky), n, chody: uChody };
          const nv = g0.attributes.position.count;
          g.setAttribute("skinIndex", new THREE.BufferAttribute(new Uint8Array(nv * 4), 4));
          const w = new Float32Array(nv * 4);
          for (let i = 0; i < nv; i++) w[i * 4] = 1;
          g.setAttribute("skinWeight", new THREE.BufferAttribute(w, 4));
        } else {
          local = m.matrixWorld.clone();
          // kolo: předek uzlu v cfg.kola se otáčí kolem své osy z (jako uzel.rotation.z v /heerzug)
          for (let a2 = m.parent; a2 && a2 !== root; a2 = a2.parent) {
            if (cfg.kola && cfg.kola[a2.name]) {
              kolo = { r: cfg.kola[a2.name], A: a2.matrixWorld.clone(), B: a2.matrixWorld.clone().invert().multiply(m.matrixWorld) };
              local = null;
              break;
            }
          }
          if (local && local.equals(new THREE.Matrix4())) local = null;
        }
      }
      // varianta materiálu
      const mat0 = m.material;
      let varianta = "zaklad", barvaKlic = null, prumer = null;
      if (mat0.name === "web_drevo" && g.attributes.uv) varianta = "drevo";
      else if (cfg.srst && maSrst(g)) {
        varianta = "srst";
        variaceSrsti(g);
        if (cfg.srst === "tym") {
          for (let a2 = m; a2 && a2 !== root; a2 = a2.parent) {
            const x = /^(Kun_(?:zadni|predni)_[LP])/.exec(a2.name || "");
            if (x) { barvaKlic = x[1]; break; }
          }
        } else barvaKlic = "kun";
      } else if (cfg.prebarvit && maDruhy(g)) {
        varianta = "latka";
        barvaKlic = "latka";
        prumer = prumerBarvy(g);
      }
      const mat = mat0.clone();
      if (varianta === "drevo") {
        const tx = texturyDreva();
        mat.map = tx.kresba; mat.bumpMap = tx.relief; mat.bumpScale = 1.5; mat.color.setScalar(2);
      }
      upravitMaterial(mat, varianta, kosti, local, prumer);

      // úrovně detailu: poloha vrcholů v klidové póze vůči kořeni typu
      const pa = g.attributes.position, P = new Float32Array(pa.count * 3);
      const ref = local || m.matrixWorld;
      for (let i = 0; i < pa.count; i++) {
        _v.fromBufferAttribute(pa, i).applyMatrix4(ref).toArray(P, i * 3);
        obal.expandByPoint(_v);
      }
      const idx0 = g0.index.array, n0 = idx0.length / 3;
      let idx1 = idx0;
      try { [idx1] = MeshoptSimplifier.simplify(idx0, P, 3, Math.floor(n0 * LOD1[0]) * 3, LOD1[1]); } catch (e) { idx1 = idx0; }
      if (!idx1.length) idx1 = idx0;
      const typIdx = (a) => (pa.count < 65536 ? new Uint16Array(a) : new Uint32Array(a));
      const indexy = [idx0, typIdx(idx1)];
      let pred = idx1;
      for (const podil of LOD_SHLUK) {
        const vysl = shluky(pred, P, Math.max(4, Math.floor(n0 * podil)));
        indexy.push(typIdx(vysl));
        pred = vysl;
      }
      typ.casti.push({
        g, mat, stin: materialStinu(kosti, local), kosti, local, kolo, varianta, barvaKlic, indexy,
        troj: indexy.map((x) => x.length / 3), lods: [],
      });
    }
    typ.kola = typ.casti.filter((c) => c.kolo);
    obal.getCenter(typ.stred);
    typ.polomer = obal.getSize(_v).length() / 2 + 0.6;   // + rezerva na pohyb končetin
    this.typy.set(klic, typ);
    return typ;
  }

  // rozdělí kusy podle typu a vytvoří dávky s kapacitou podle počtu kusů. Díly typu na jedné úrovni detailu sdílejí
  // atributy instancí (matice kusu, fáze, barvy) – nahrávají se na GPU jednou za snímek; vlastní matici mají jen kola.
  postav(vojsko) {
    // jde volat opakovaně (Vlčkův řád přestavuje šik): instance minulé stavby pryč. Geometrie úrovní sdílejí
    // atributy modelu – dispose je z GPU uvolní a při dalším kreslení se nahrají znovu.
    for (const t of this.typy.values()) {
      for (const c of t.casti) {
        for (const im of c.lods || []) { this.koren.remove(im); im.geometry.dispose(); im.dispose(); }
        c.lods = null;
      }
    }
    for (const t of this.typy.values()) t.kusy = [];
    for (const k of vojsko.kusy) {
      const t = this.typy.get(k.typ);
      if (t) { t.kusy.push(k); k._typ = t; }
    }
    const atribut = (n, sz) => new THREE.InstancedBufferAttribute(new Float32Array(n * sz), sz).setUsage(THREE.DynamicDrawUsage);
    for (const t of this.typy.values()) {
      const kap = t.kusy.length;
      t.pocty = [0, 0, 0, 0];
      if (!kap) continue;
      const klice = [...new Set(t.casti.map((c) => c.barvaKlic).filter(Boolean))];
      t.sdilene = [0, 1, 2, 3].map(() => ({
        matice: atribut(kap, 16), faze: atribut(kap, t.chody ? 3 : 1),
        barvy: Object.fromEntries(klice.map((kl) => [kl, { b1: atribut(kap, 4), b2: atribut(kap, 4) }])),
      }));
      // barvy kusů předem: klíč → [b1 rgba, b2 rgba] na kus
      t.barvyKusu = {};
      for (const kl of klice) {
        const a = (t.barvyKusu[kl] = new Float32Array(kap * 8));
        t.kusy.forEach((k, j) => {
          const o = j * 8;
          if (kl === "latka") {
            const kb = k.barvy?.kabat, nb = k.barvy?.nohavice;
            a.set(kb ? [...kb, 1] : [1, 1, 1, 0], o);
            a.set(nb ? [...nb, 1] : [1, 1, 1, 0], o + 4);
          } else {
            const z = kl === "kun" ? k.barvy : k.barvy?.[kl];
            const [telo, nohy, hriva] = SRSTI[z?.srst] || SRSTI["hnědák"];
            const j1 = 1 + (z?.jas || 0);
            a.set([telo[0] * j1, telo[1] * j1, telo[2] * j1, nohy], o);
            a.set([hriva[0], hriva[1], hriva[2], 1], o + 4);
          }
        });
      }
      for (const c of t.casti) {
        c.lods = c.indexy.map((idx, l) => {
          const sd = t.sdilene[l];
          const g = new THREE.BufferGeometry();
          for (const [jm, a] of Object.entries(c.g.attributes)) g.setAttribute(jm, a);
          g.setIndex(new THREE.BufferAttribute(idx, 1));
          if (c.kosti) g.setAttribute("aFaze", sd.faze);
          if (c.barvaKlic) { g.setAttribute("aB1", sd.barvy[c.barvaKlic].b1); g.setAttribute("aB2", sd.barvy[c.barvaKlic].b2); }
          const im = new THREE.InstancedMesh(g, c.mat, 0);
          im.instanceMatrix = c.kolo ? atribut(kap, 16) : sd.matice;
          im.frustumCulled = false;                  // ořez po kusech v update()
          im.visible = false;
          im.castShadow = l === 0 && t.cfg.stin !== false;
          im.receiveShadow = false;
          im.customDepthMaterial = c.stin;
          im.name = `${t.klic}#${l}`;
          this.koren.add(im);
          return im;
        });
      }
    }
    this.jednotky = vojsko.jednotky.filter((j) => j.popisOtezi?.length);
  }

  // chod kusu: podle rychlosti (posun od minulého výpočtu v čase scény, vyhlazený) s hysterezí, nebo vynucený k.chod.
  // Počítá se jen pro kreslené kusy – schovaný nebo mimo záběr dostane po návratu průměrnou rychlost za tu dobu.
  // Výsledek pro shader: k._chA = chod + fáze, k._chB = předchozí chod + fáze, k._chW = váha předchozího (prolnutí)
  chodKusu(t, k, dt, alfa) {
    const cas = this.cas;
    if (k._chU === undefined) { k._chU = k.ujeto; k._chC = cas; k._chV = -1; k._ch = 0; k._chP = 0; k._chT = -1e9; }
    const dtk = cas - k._chC;
    if (dtk > 1e-4) {
      const v = Math.abs(k.ujeto - k._chU) / dtk;
      k._chU = k.ujeto; k._chC = cas;
      if (v > V_MAX) k._chV = -1;                    // skok (restart scény, přesazení) – rychlost zatím neznámá
      else if (k._chV < 0) k._chV = v;
      else k._chV += (v - k._chV) * (Math.abs(dtk - dt) < 1e-6 ? alfa : 1 - Math.exp(-dtk / V_TAU));
    }
    let g = k._ch;
    const vynuceny = k.chod ? CHODY.indexOf(k.chod) : -1;
    if (vynuceny >= 0) g = vynuceny;
    else if (k._chV >= 0) {
      const v = k._chV;
      while (g < CHOD_NAHORU.length && v > CHOD_NAHORU[g]) g++;
      while (g > 0 && v < CHOD_DOLU[g - 1]) g--;
    }
    while (g > 0 && !t.chody[g]) g--;
    if (g !== k._ch) { k._chP = k._ch; k._ch = g; k._chT = this.cas; }
    const w = k._chP !== g ? 1 - (this.cas - k._chT) / PRECHOD : 0;
    k._chA = g + fazeChodu(t.chody[g], k);
    if (w > 0) { k._chB = k._chP + fazeChodu(t.chody[k._chP], k); k._chW = w; } else { k._chB = 0; k._chW = 0; }
  }

  // každý snímek: ořez pohledem, úroveň detailu podle vzdálenosti, matice a fáze kusů do dávek. dt = krok času scény
  // (s; 0 při pauze) – z něj rychlost kusů pro chody; bez něj (natáčení videa) skutečný čas mezi snímky.
  // Přetáčení zpět: dt < 0 – hodiny chodů běží dál dopředu o |dt| (rychlost je velikost posunu za ten čas, chod se
  // volí stejně jako dopředu); ujetá dráha kusů při přetáčení ubývá, takže fáze nohou i kola jdou pozpátku
  update(camera, dt) {
    if (dt === undefined) {
      const ted = performance.now() / 1000;
      dt = this._ted === undefined ? 0 : Math.min(ted - this._ted, 0.1);
      this._ted = ted;
    }
    dt = Math.abs(dt);
    this.cas += dt;
    const alfa = 1 - Math.exp(-dt / V_TAU);          // vyhlazení rychlosti za tento snímek
    camera.updateMatrixWorld();
    _projekce.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    _frustum.setFromProjectionMatrix(_projekce);
    const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z;
    const [h0, h1, h2] = LOD_HRANICE.map((h) => (h * this.lodNasobek) ** 2);
    let troj = 0, kresl = 0;
    for (const t of this.typy.values()) {
      const kusy = t.kusy;
      if (!kusy.length) continue;
      const c = t.pocty;
      c[0] = c[1] = c[2] = c[3] = 0;
      const sx0 = t.stred.x, sy0 = t.stred.y, sz0 = t.stred.z, chody = t.chody;
      for (let j = 0; j < kusy.length; j++) {
        const k = kusy[j];
        if (k.skryt || k.zastoupen) continue;        // schovaný kus (nepřítel před příjezdem, za obzorem); zastoupený jinou postavou (Vlčkův řád – sklopená píka)
        const s = k.s, co = Math.cos(k.prot), si = Math.sin(k.prot);
        const sx = k.px + (sx0 * co + sz0 * si) * s, sy = k.py + sy0 * s, sz = k.pz + (-sx0 * si + sz0 * co) * s;
        _koule.center.set(sx, sy, sz);
        _koule.radius = t.polomer * s;
        if (!_frustum.intersectsSphere(_koule)) continue;
        const dx = sx - cx, dy = sy - cy, dz = sz - cz, d2 = dx * dx + dy * dy + dz * dz;
        const l = d2 < h0 ? 0 : d2 < h1 ? 1 : d2 < h2 ? 2 : 3;
        const i = c[l]++, sd = t.sdilene[l];
        const arr = sd.matice.array, o16 = i * 16;
        arr[o16] = co * s; arr[o16 + 1] = 0; arr[o16 + 2] = -si * s; arr[o16 + 3] = 0;
        arr[o16 + 4] = 0; arr[o16 + 5] = s; arr[o16 + 6] = 0; arr[o16 + 7] = 0;
        arr[o16 + 8] = si * s; arr[o16 + 9] = 0; arr[o16 + 10] = co * s; arr[o16 + 11] = 0;
        arr[o16 + 12] = k.px; arr[o16 + 13] = k.py; arr[o16 + 14] = k.pz; arr[o16 + 15] = 1;
        if (k.naklon || k.sklon) {                   // kus nakloněný kolem své osy x (kůň na boku) a z (jezdec na zádech)
          _e.set(k.naklon || 0, k.prot, k.sklon || 0, "YXZ");
          _m.compose(_v.set(k.px, k.py, k.pz), _q.setFromEuler(_e), _s3.setScalar(s)).toArray(arr, o16);
        }
        if (chody) {
          this.chodKusu(t, k, dt, alfa);
          const fa = sd.faze.array;
          fa[i * 3] = k._chA; fa[i * 3 + 1] = k._chB; fa[i * 3 + 2] = k._chW;
        }
        else { const f = k.ujeto / t.krok + k.faze0; sd.faze.array[i] = k.stoji && t.klid ? -1 : f < 0 ? f - Math.floor(f) : f; }   // stojí: klidový snímek (kdo couvá, má dráhu zápornou)
        for (const kl in sd.barvy) {
          const src = t.barvyKusu[kl], o = j * 8, b1 = sd.barvy[kl].b1.array, b2 = sd.barvy[kl].b2.array;
          for (let q = 0; q < 4; q++) { b1[i * 4 + q] = src[o + q]; b2[i * 4 + q] = src[o + 4 + q]; }
        }
        for (let p = 0; p < t.kola.length; p++) {
          const cast = t.kola[p];
          _root.fromArray(arr, o16);
          _rz.makeRotationZ(-k.ujeto / cast.kolo.r);
          _m.multiplyMatrices(_root, cast.kolo.A).multiply(_rz).multiply(cast.kolo.B).toArray(cast.lods[l].instanceMatrix.array, o16);
        }
      }
      const obnov = (a, n, sz) => { a.clearUpdateRanges(); a.addUpdateRange(0, n * sz); a.needsUpdate = true; };
      for (let l = 0; l < 4; l++) {
        const n = c[l], sd = t.sdilene[l];
        if (n) {
          obnov(sd.matice, n, 16);
          obnov(sd.faze, n, chody ? 3 : 1);
          for (const kl in sd.barvy) { obnov(sd.barvy[kl].b1, n, 4); obnov(sd.barvy[kl].b2, n, 4); }
        }
        for (const cast of t.casti) {
          const im = cast.lods[l];
          im.count = n;
          im.visible = n > 0;
          im.castShadow = l === 0 && this.stiny && t.cfg.stin !== false;
          if (!n) continue;
          troj += n * cast.troj[l];
          if (cast.kolo) obnov(im.instanceMatrix, n, 16);
        }
      }
      kresl += c[0] + c[1] + c[2] + c[3];
    }
    this.trojuhelniku = troj;
    this.kreslenych = kresl;
    this.otezeUpdate(camera);
  }

  // --- otěže zblízka: řemen stálé délky mezi zapečenými kotvami (Otez z /heerzug) ---------------------------
  kotva(t, jm, k, out) {                             // poloha kotvy typu t v čase kusu k (svět)
    const d = t.kotvy.get(jm);
    if (!d) return false;
    if (t.chody && k._chA !== undefined) {           // chod kusu (a prolnutí s předchozím) jako v shaderu
      kotvaChodu(t, d, k._chA, out);
      if (k._chW > 0) out.lerp(kotvaChodu(t, d, k._chB, _K), k._chW);
    } else {
      const fz = (((k.ujeto / t.krok + k.faze0) % 1) + 1) % 1 * t.n, f0 = Math.floor(fz), w = fz - f0, f1 = (f0 + 1) % t.n;
      out.set(d[f0 * 3] * (1 - w) + d[f1 * 3] * w, d[f0 * 3 + 1] * (1 - w) + d[f1 * 3 + 1] * w, d[f0 * 3 + 2] * (1 - w) + d[f1 * 3 + 2] * w);
    }
    if (k.svah) {                                    // náklon podle svahu (Vlčkův řád – vrch): kotva natočená s kusem
      out.multiplyScalar(k.s).applyQuaternion(_q.setFromEuler(_e.set(k.naklon || 0, k.prot, k.sklon || 0, "YXZ")));
      out.set(k.px + out.x, k.py + out.y, k.pz + out.z);
      return true;
    }
    const co = Math.cos(k.prot), si = Math.sin(k.prot), x = out.x * k.s, z = out.z * k.s;
    out.set(k.px + x * co + z * si, k.py + out.y * k.s, k.pz - x * si + z * co);
    return true;
  }
  otezeUpdate(camera) {
    const cx = camera.position.x, cz = camera.position.z, cy = camera.position.y;
    const blizke = [];
    for (const j of this.jednotky) {
      const k = j.druh === "vuz" ? j.kusy.tym : j.kusy.kun;
      if (k.skryt || ((k.naklon || k.sklon) && !k.svah)) continue;   // schovaný nebo padlý (otěže by visely ve vzduchu); na svahu ano
      const d2 = (k.px + 3 - cx) ** 2 + (k.pz - cz) ** 2 + (k.py + 1.5 - cy) ** 2;
      if (d2 < D_OTEZE * D_OTEZE) blizke.push([d2, j]);
    }
    blizke.sort((a, b) => a[0] - b[0]);
    const o = this.oteze;
    o.zacni();
    for (const [, j] of blizke) {
      if (o.plno(j.popisOtezi.length)) break;
      for (const p of j.popisOtezi) {
        const ka = j.kusy[p.a_soubor], kb = j.kusy[p.b_soubor];
        if (ka?._typ && kb?._typ && this.kotva(ka._typ, p.a, ka, _A) && this.kotva(kb._typ, p.b, kb, _B)) o.pridej(_A, _B, p.delka, p.sirka || 0.014);
      }
    }
    o.dokonci(this.stiny);
    this.otezi = o.n;
  }
}

// Otěže stálé délky (jako Otez v /heerzug/heerzug.js), ale všechny v jedné síti: řemen mezi dvěma kotvami
// s průvěsem paraboly podle délky oblouku L ≈ d + 8 s² / (3 d), šířka svisle (je vidět z boku).
const KUZE = new THREE.MeshStandardMaterial({ color: new THREE.Color().setRGB(0.07, 0.04, 0.022), roughness: 0.6, side: THREE.DoubleSide });
const N_OTEZ = 10;
const _A = new THREE.Vector3(), _B = new THREE.Vector3(), _t = new THREE.Vector3(), _l = new THREE.Vector3(), _s = new THREE.Vector3(),
  _p = new THREE.Vector3();
const NAHORU = new THREE.Vector3(0, 1, 0);
class OtezeDavka {
  constructor(scene, kapacita) {
    this.kap = kapacita;
    const nv = (N_OTEZ + 1) * 2, g = new THREE.BufferGeometry();
    this.pos = new THREE.BufferAttribute(new Float32Array(kapacita * nv * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.nor = new THREE.BufferAttribute(new Float32Array(kapacita * nv * 3), 3).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute("position", this.pos);
    g.setAttribute("normal", this.nor);
    const idx = new Uint32Array(kapacita * N_OTEZ * 6);
    for (let r = 0, q = 0; r < kapacita; r++) {
      for (let i = 0; i < N_OTEZ; i++) {
        const k = r * nv + 2 * i;
        idx.set([k, k + 1, k + 2, k + 1, k + 3, k + 2], q);
        q += 6;
      }
    }
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    this.mesh = new THREE.Mesh(g, KUZE);
    this.mesh.frustumCulled = false;
    this.mesh.name = "oteze";
    scene.add(this.mesh);
    this.n = 0;
  }
  zacni() { this.n = 0; }
  plno(kolik) { return this.n + kolik > this.kap; }
  pridej(a, b, delka, sirka) {
    const nv = (N_OTEZ + 1) * 2, P = this.pos.array, Nn = this.nor.array;
    _t.subVectors(b, a);
    const d = _t.length();
    if (d < 1e-4) return;
    const pruves = Math.sqrt(Math.max(0, (3 * d * (delka - d)) / 8));
    _t.multiplyScalar(1 / d);
    _l.crossVectors(_t, NAHORU).normalize();
    _s.crossVectors(_l, _t).normalize().multiplyScalar(sirka / 2);
    let o = this.n * nv * 3;
    for (let i = 0; i <= N_OTEZ; i++) {
      const u = i / N_OTEZ;
      _p.lerpVectors(a, b, u);
      _p.y -= 4 * pruves * u * (1 - u);
      P[o] = _p.x + _s.x; P[o + 1] = _p.y + _s.y; P[o + 2] = _p.z + _s.z;
      P[o + 3] = _p.x - _s.x; P[o + 4] = _p.y - _s.y; P[o + 5] = _p.z - _s.z;
      Nn[o] = Nn[o + 3] = _l.x; Nn[o + 1] = Nn[o + 4] = _l.y; Nn[o + 2] = Nn[o + 5] = _l.z;
      o += 6;
    }
    this.n++;
  }
  dokonci(stiny) {
    const nv = (N_OTEZ + 1) * 2;
    this.mesh.visible = this.n > 0;
    this.mesh.castShadow = stiny;
    this.mesh.geometry.setDrawRange(0, this.n * N_OTEZ * 6);
    for (const a of [this.pos, this.nor]) {
      a.clearUpdateRanges();
      a.addUpdateRange(0, this.n * nv * 3);
      a.needsUpdate = true;
    }
  }
}
