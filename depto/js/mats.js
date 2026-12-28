// Materiales PBR y geometrías con UV en metros
import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeVertices, mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const tl = new T.TextureLoader(); const cache = {}; export const loading = { n: 0, done: 0, cb: null };
export const settings = { aniso: 8 };
const bump = () => loading.cb && loading.cb(loading);
export function tex(name, size, srgb, sy) {
  const k = name + size + '/' + (sy || ''); if (cache[k]) return cache[k]; loading.n++;
  const t = tl.load('tex/' + name + '.webp', () => { loading.done++; bump(); }, undefined, () => { loading.done++; bump(); });
  t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(1 / size, 1 / (sy || size)); t.anisotropy = settings.aniso; if (srgb) t.colorSpace = T.SRGBColorSpace; return cache[k] = t;
}
const nrm = (m, name, size, k = 1, sy) => { m.normalMap = tex(name, size, false, sy); m.normalScale = new T.Vector2(k, k); return m; };
const lit = (c, k) => new T.Color(c).multiplyScalar(k);
const P = o => new T.MeshPhysicalMaterial(o);
const lienzo = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t; }; const lz = {};
// metal desplegado (rombos) y calado de impresión 3D (agujeritos)
const rombos = () => lz.r ||= lienzo(64, 128, g => { g.fillStyle = '#000'; g.fillRect(0, 0, 64, 128); g.strokeStyle = '#fff'; g.lineWidth = 11; for (const [x, y] of [[32, 64], [0, 0], [64, 0], [0, 128], [64, 128]]) { g.beginPath(); g.moveTo(x, y - 64); g.lineTo(x + 32, y); g.lineTo(x, y + 64); g.lineTo(x - 32, y); g.closePath(); g.stroke(); } });
const puntos = () => { if (lz.p) return lz.p; const f = (a, b) => g => { g.fillStyle = a; g.fillRect(0, 0, 64, 64); g.fillStyle = b; for (const [x, y] of [[16, 16], [48, 48]]) { g.beginPath(); g.ellipse(x, y, 11, 9, 0, 0, 7); g.fill(); } }; const m = lienzo(64, 64, f('#ffffff', '#b9a08c')), e = lienzo(64, 64, f('#8a5a3a', '#ffffff')); m.colorSpace = e.colorSpace = T.SRGBColorSpace; for (const t of [m, e]) t.repeat.set(1 / .0088, 1 / .0088); return lz.p = [m, e]; };
// arcoíris que se desplaza: el motor corre la textura mientras haya algo con esta luz a la vista
export const arcoiris = () => lz.a ||= (() => { const t = lienzo(512, 4, g => { const q = g.createLinearGradient(0, 0, 512, 0); for (let i = 0; i <= 12; i++) q.addColorStop(i / 12, `hsl(${i * 30 % 360},100%,50%)`); g.fillStyle = q; g.fillRect(0, 0, 512, 4); }); t.colorSpace = T.SRGBColorSpace; return t; })();
export const MATS = {
  olargb: c => { const m = P({ color: '#101010', roughness: .5, emissive: c || '#ffffff', emissiveMap: arcoiris(), emissiveIntensity: 2 }); m.userData.glow = 2.1; m.userData.day = 1.3; return m; },
  rojo: c => { const m = P({ color: '#b3140b', roughness: .28, clearcoat: .6, emissive: '#ff1a08', emissiveIntensity: .7 }); m.userData.glow = .7; return m; },
  led: c => { const m = P({ color: '#ffffff', roughness: .5, emissive: c || '#ffd9a6', emissiveIntensity: .02 }); m.userData.glow = 6; return m; },
  acrilico: c => P({ color: c || '#dfe8ea', roughness: .05, transparent: true, opacity: .16, side: T.DoubleSide, depthWrite: false }),
  malla: c => P({ color: c || '#f4f4f2', roughness: .45, alphaMap: rombos(), alphaTest: .32, side: T.DoubleSide }),
  tulipamalla: c => { const [m, e] = puntos(), k = P({ map: m, color: c || '#e0702c', roughness: .75, side: T.DoubleSide, emissive: new T.Color(c || '#e0702c').lerp(new T.Color('#ffb060'), .35), emissiveMap: e, emissiveIntensity: 0 }); k.userData.glow = 1.5; return k; },
  roble: c => nrm(P({ map: tex('wood_oak', 1.9, true, .8), color: c || '#ffffff', roughness: .52 }), 'wood_n', 1.9, .35, .8),
  nogal: c => nrm(P({ map: tex('wood_walnut', 1.9, true, .8), color: c || '#ffffff', roughness: .46 }), 'wood_n', 1.9, .3, .8),
  roblecocina: c => P({ map: tex('robleclaro', 1.5, true, .75), color: c || '#f1ede9', roughness: .55 }),
  calacata: c => P({ map: tex('calacata', 2.4, true), color: c || '#ffffff', roughness: .13, clearcoat: .4, clearcoatRoughness: .05 }),
  terciado: c => nrm(P({ map: tex('terciado', 1.7, true, .95), color: c || '#c9ad9c', roughness: .42, clearcoat: .25, clearcoatRoughness: .3 }), 'wood_n', 1.7, .25, .95),
  granito: c => P({ map: tex('granito', 1, true), color: c || '#ffffff', roughness: .16, clearcoat: .5, clearcoatRoughness: .06 }),
  granitor: c => P({ map: tex('granitor', .55, true), color: c || '#ffffff', roughness: .2, clearcoat: .45, clearcoatRoughness: .08 }),
  piedra: c => nrm(P({ map: tex('piedra', 1.3, true, .85), color: c || '#ffffff', roughness: .92 }), 'piedra_n', 1.3, 1.1, .85),
  azulejob: c => P({ map: tex('azulejob', 1.2, true, 1), color: c || '#ffffff', roughness: .28 }),
  mosaicom: c => nrm(P({ map: tex('mosaicom', 1, true, .9), color: c || '#ffffff', roughness: .5 }), 'mosaicom_n', 1, .8, .9),
  chapas: c => P({ map: tex('chapas', 1.16, true), color: c || '#ffffff', roughness: .3, clearcoat: .5, clearcoatRoughness: .1 }),
  venecita: c => nrm(P({ map: tex('venecita', .8, true), color: c || '#ffffff', roughness: .2 }), 'venecita_n', .8, .7),
  ceramadera: c => P({ map: tex('floor_ceramadera', 1.2, true), color: c || '#ffffff', roughness: .42 }),
  cristal: c => P({ color: c || '#f4f8f8', roughness: .03, metalness: .15, transparent: true, opacity: .55, side: T.DoubleSide, flatShading: true }),
  laca: c => P({ color: c || '#f4f3f0', roughness: .38, clearcoat: .25, clearcoatRoughness: .35 }),
  mate: c => P({ color: c || '#eeeeea', roughness: .85 }),
  lino: c => nrm(P({ map: tex('lino', .16, true), color: lit(c || '#d9d2c5', 1.5), roughness: .95, sheen: .25, sheenRoughness: .7, sheenColor: new T.Color(c || '#d9d2c5') }), 'lino_n', .16, .8),
  lana: c => nrm(P({ map: tex('lana', .3, true), color: lit(c || '#cfc6b6', 1.45), roughness: 1 }), 'lana_n', .3, 1),
  boucle: c => nrm(P({ map: tex('boucle', .28, true), color: lit(c || '#efe9dd', 1.35), roughness: 1, sheen: .3, sheenRoughness: .9, sheenColor: new T.Color(c || '#efe9dd') }), 'boucle_n', .28, 1.2),
  pana: c => P({ map: tex('pana', .7, true), color: lit(c || '#2f5d50', 1.65), roughness: .8, sheen: 1, sheenRoughness: .35, sheenColor: new T.Color(c || '#2f5d50').lerp(new T.Color('#fff'), .25) }),
  cuero: c => nrm(P({ map: tex('cuero', .3, true), color: lit(c || '#a5623a', 1.7), roughness: .48, clearcoat: .15, clearcoatRoughness: .5 }), 'cuero_n', .3, .5),
  algodon: c => nrm(P({ color: c || '#f3f1ec', roughness: .95, sheen: .2, sheenRoughness: .8 }), 'lino_n', .12, .3),
  negro: c => P({ color: c || '#1b1b1c', roughness: .45, metalness: .6 }),
  laton: c => P({ color: c || '#c39a55', roughness: .26, metalness: 1 }),
  cromo: c => P({ color: c || '#d9dcdf', roughness: .14, metalness: 1 }),
  acero: c => P({ color: c || '#b4b7ba', roughness: .34, metalness: 1 }),
  marmol: c => P({ map: tex('marble', 1.3, true), color: c || '#ffffff', roughness: .16, clearcoat: .4, clearcoatRoughness: .08 }),
  travertino: c => P({ map: tex('travertine', 1.1, true), color: c || '#ffffff', roughness: .45 }),
  cemento: c => nrm(P({ map: tex('concrete', 1.6, true), color: c || '#ffffff', roughness: .75 }), 'concrete_n', 1.6, .6),
  ceramica: c => P({ color: c || '#f2efe8', roughness: .22, clearcoat: .6, clearcoatRoughness: .1 }),
  barro: c => nrm(P({ color: c || '#b9694a', roughness: .9 }), 'plaster_n', .3, 1),
  plastico: c => P({ color: c || '#e8e8e8', roughness: .4 }),
  pantalla: c => P({ color: c || '#08090b', roughness: .08, metalness: 0, clearcoat: 1, clearcoatRoughness: .04 }),
  vidrio: c => P({ color: c || '#0d1211', roughness: .04, transparent: true, opacity: .13, metalness: 0, side: T.DoubleSide, depthWrite: false }),
  visillo: c => nrm(P({ color: c || '#fbfaf6', roughness: 1, transparent: true, opacity: .5, side: T.DoubleSide, depthWrite: false }), 'lino_n', .12, .5),
  espejo: c => P({ color: c || '#f4f6f6', roughness: .02, metalness: 1 }),
  mimbre: c => nrm(P({ map: tex('mimbre', .28, true), color: c || '#ffffff', roughness: .8 }), 'mimbre_n', .28, .9),
  hoja: c => P({ color: c || '#3f6b34', roughness: .5, side: T.DoubleSide, sheen: .2, clearcoat: .2, clearcoatRoughness: .5 }),
  tierra: c => P({ color: c || '#3a2a1f', roughness: 1 }),
  papel: c => P({ color: c || '#f2eee4', roughness: .95 }),
  tulipa: c => { const m = P({ color: c || '#f3ead9', roughness: .9, side: T.DoubleSide, emissive: '#ffcf96', emissiveIntensity: 0 }); m.userData.glow = 1.1; return m; },
  foco: c => { const m = P({ color: '#fff7ea', roughness: .3, emissive: c || '#ffd9a6', emissiveIntensity: .05 }); m.userData.glow = 7; return m; },
  neon: c => { const m = P({ color: '#ffffff', emissive: c || '#ff5a78', emissiveIntensity: 2 }); m.userData.glow = 5; m.userData.day = 2; return m; },
  fuego: c => P({ color: '#ffb347', emissive: '#ff9a2e', emissiveIntensity: 5 }),
};
export function mat(key, color) { // 'lino', 'lino:#aabbcc', '@lino' (principal, toma el color elegido)
  const main = key[0] === '@'; if (main) key = key.slice(1); let [t, c] = key.split(':');
  if (main && color) c = color; const m = (MATS[t] || MATS.mate)(c); m.userData.t = t; m.userData.main = main; return m;
}
// ---------- geometrías
export function boxUV(g, grain) {
  if (!g.attributes.normal) g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  if (grain == null) { g.computeBoundingBox(); const s = g.boundingBox.getSize(new T.Vector3()); grain = s.x >= s.y && s.x >= s.z ? 0 : s.y >= s.z ? 1 : 2; }
  const get = (a, i, k) => k === 0 ? a.getX(i) : k === 1 ? a.getY(i) : a.getZ(i);
  for (let i = 0; i < p.count; i++) { const x = Math.abs(n.getX(i)), y = Math.abs(n.getY(i)), z = Math.abs(n.getZ(i)); let a, b; if (x >= y && x >= z) { a = 2; b = 1; } else if (y >= z) { a = 0; b = 2; } else { a = 0; b = 1; } if (b === grain) { const q = a; a = b; b = q; } uv[i * 2] = get(p, i, a); uv[i * 2 + 1] = get(p, i, b); }
  g.setAttribute('uv', new T.BufferAttribute(uv, 2)); return g;
}
export const LOD = { k: 1 };
export const box = (w, h, d, r = .006, grain) => LOD.k < 1 ? boxUV(r > .0025 && Math.max(w, h, d) > .14 && Math.min(w, h, d) > .012 ? new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w / 2.05, h / 2.05, d / 2.05)) : new T.BoxGeometry(w, h, d), grain) : boxUV(r > 0 ? new RoundedBoxGeometry(w, h, d, Math.min(w, h, d) > .03 ? 3 : 2, Math.min(r, w / 2.05, h / 2.05, d / 2.05)) : new T.BoxGeometry(w, h, d), grain);
export function cyl(r, h, r2 = r, seg = 40, open = false) { if (LOD.k < 1) seg = Math.max(6, Math.min(seg, Math.round(Math.max(r, r2) < .012 ? 7 : Math.max(r, r2) < .05 ? 14 : seg * .62))); const g = new T.CylinderGeometry(r, r2, h, seg, 1, open); const u = g.attributes.uv, n = g.attributes.normal, p = g.attributes.position; for (let i = 0; i < u.count; i++) if (Math.abs(n.getY(i)) < .9) u.setXY(i, u.getY(i) * h, u.getX(i) * 6.283 * r); else u.setXY(i, p.getX(i), p.getZ(i)); return g; }
export function lathe(pts, seg = 48) { if (LOD.k < 1) seg = Math.max(12, Math.round(seg * .55)); const g = new T.LatheGeometry(pts.map(a => new T.Vector2(a[0], a[1])), seg), u = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 1.2, p.getY(i)); return g; }
export function tube(pts, r, seg = 40, rs = 10) { if (LOD.k < 1) { seg = Math.max(6, Math.round(seg * .5)); rs = Math.max(5, Math.min(rs, 7)); } const c = new T.CatmullRomCurve3(pts.map(a => new T.Vector3(...a)), false, 'catmullrom', .5), g = new T.TubeGeometry(c, seg, r, rs), l = c.getLength(), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * l, u.getY(i) * 6.283 * r); return g; }
export const sph = (r, a = 1, b = 1, c = 1) => boxUV(new T.SphereGeometry(r, LOD.k < 1 ? 18 : 36, LOD.k < 1 ? 12 : 24).scale(a, b, c));
let seed = 1; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; export const reseed = s => { seed = s || 1; }; export { rnd };
// almohadón: caja redondeada que se infla y se arruga
export function puff(w, h, d, o = {}) {
  const r = Math.min(o.r ?? Math.min(w, h, d) * .42, w / 2.02, h / 2.02, d / 2.02), k = o.k ?? .03, wr = o.wr ?? .004, n = (o.n || 16) * (LOD.k < 1 ? .62 : 1); const q = a => Math.max(4, Math.min(n * 2, Math.round(a / Math.max(w, h, d) * n * 1.4)));
  let g = new T.BoxGeometry(1, 1, 1, q(w), q(h), q(d)); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4); const p = g.attributes.position, H = [w / 2, h / 2, d / 2], v = [0, 0, 0], s0 = rnd() * 50;
  for (let i = 0; i < p.count; i++) {
    const u = [p.getX(i) * 2, p.getY(i) * 2, p.getZ(i) * 2]; for (let a = 0; a < 3; a++) v[a] = u[a] * H[a];
    const c = v.map((x, a) => Math.max(-H[a] + r, Math.min(H[a] - r, x))), e = v.map((x, a) => x - c[a]), l = Math.hypot(...e); if (l > 1e-6) for (let a = 0; a < 3; a++) v[a] = c[a] + e[a] / l * r;
    const f = [(1 - u[1] ** 2) * (1 - u[2] ** 2), (1 - u[0] ** 2) * (1 - u[2] ** 2), (1 - u[0] ** 2) * (1 - u[1] ** 2)];
    for (let a = 0; a < 3; a++) { v[a] += Math.sign(u[a]) * (Math.abs(u[a]) > .98 ? 1 : Math.abs(u[a]) ** 3) * Math.sqrt(Math.max(0, f[a])) * k * (a === 1 ? 1 : .55); }
    const ns = Math.sin(v[0] * 21 + s0 + Math.sin(v[2] * 13)) * Math.sin(v[2] * 17 + s0 * 2 + v[1] * 9) + .5 * Math.sin(v[0] * 43 + v[2] * 31 + s0); if (l > 1e-6 || true) { const m = Math.hypot(...v) || 1; for (let a = 0; a < 3; a++) v[a] += v[a] / m * ns * wr; }
    p.setXYZ(i, v[0], v[1], v[2]);
  }
  g.computeVertexNormals(); g = g.toNonIndexed(); return boxUV(g);
}
// almohadón decorativo cuadrado con puntas
export function cojin(w, h, t) { const N = LOD.k < 1 ? 12 : 22, g = new T.BoxGeometry(1, 1, 1, N, N, 2); g.deleteAttribute('uv'); g.deleteAttribute('normal'); const m = mergeVertices(g, 1e-4), p = m.attributes.position, s = rnd() * 40; for (let i = 0; i < p.count; i++) { const x = p.getX(i) * 2, y = p.getY(i) * 2, z = p.getZ(i) * 2, b = Math.max(0, (1 - x ** 4) * (1 - y ** 4)) ** .5, sx = 1 - .07 * (1 - y * y) * Math.abs(x), sy = 1 - .07 * (1 - x * x) * Math.abs(y); const wr = Math.sin(x * 5 + s) * Math.sin(y * 6 + s * 2) * .006 * b; p.setXYZ(i, x * w / 2 * sx, y * h / 2 * sy, z * (t / 2 * b + .003) + wr); } m.computeVertexNormals(); return boxUV(m.toNonIndexed()); }
export function hojaGeo(L, W, bend = .3, lobes = 0) { // hoja con nervadura y curvatura
  const nx = LOD.k < 1 ? 2 : 6, ny = LOD.k < 1 ? 5 : 12, pos = [], ix = []; for (let j = 0; j <= ny; j++) { const t = j / ny; let hw = W / 2 * Math.sin(Math.PI * Math.min(1, t ** .75 * 1.0)) ** .8; if (lobes) hw = W / 2 * Math.sqrt(Math.sin(Math.PI * Math.min(1, .06 + t * .94))) * (1 - .42 * Math.abs(Math.sin(t * Math.PI * lobes)) ** 6); if (j === ny) hw = 0; for (let i = 0; i <= nx; i++) { const u = i / nx * 2 - 1, y = -bend * L * t * t * .9 + .22 * Math.abs(u) * hw; pos.push(u * hw, y, t * L * (1 - bend * .3 * t)); } }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(ix); g.computeVertexNormals(); return boxUV(g.toNonIndexed());
}
export class Builder {
  constructor(color) { this.color = color; this.parts = new Map(); this.occ = []; this.lights = []; this.mats = {}; this.movs = []; this.aguas = []; }
  // pieza que se abre: puerta, cajón, tapa, hoja corrediza. p = eje, m = manija (en coordenadas de la pieza)
  movil(o, f) { const b = new Builder(this.color); f(b); this.movs.push({ ry: 0, s: 1, max: 1.75, r: .075, lo: 0, hi: 1, ...o, b }); return this; }
  capa(o) { this.movs.push({ p: [0, 0, 0], ry: 0, lo: 0, hi: 1, max: 1, r: .12, capa: 1, ...o }); return this; } // paño que cambia de forma con la apertura
  canilla(o) { this.aguas.push({ r: .055, ...o }); return this; }
  add(key, g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, occ = true) {
    if (g.index) g = g.toNonIndexed(); else g = g.clone(); const M = new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz)).setPosition(x, y, z); g.applyMatrix4(M); for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a);
    const k = typeof key === 'string' ? key : key.uuid; if (typeof key !== 'string') this.mats[k] = key; (this.parts.get(k) || this.parts.set(k, []).get(k)).push(g);
    if (occ && !/vidrio|acrilico|cristal|visillo|foco|fuego|hoja/.test(k)) { g.computeBoundingBox(); const b = g.boundingBox, s = b.getSize(new T.Vector3()); if (s.x * s.y + s.y * s.z + s.x * s.z > .035) this.occ.push({ b: b.clone().expandByVector(s.clone().multiplyScalar(-.03)), k }); } return this;
  }
  light(o) { this.lights.push(o); return this; }
  done() { const G = new T.Group(); for (const [k, l] of this.parts) { const m = new T.Mesh(mergeGeometries(l), this.mats[k] || mat(k, this.color)); m.castShadow = !/vidrio|acrilico|cristal|visillo|foco|tulipa|neon|fuego/.test(k); m.receiveShadow = true; G.add(m); } for (const o of this.movs) { if (o.capa) { const g = o.g = new T.Group(); o.fija = o.hacer(g, k => mat(k, this.color)); o.fija.call(o, 0); G.add(g); continue; } const n = o.b.done(), g = new T.Group(); g.position.set(...o.p); g.rotation.order = 'YXZ'; g.rotation.y = o.ry; g.add(n); g.updateMatrix(); G.add(g); o.g = g; for (const q of n.userData.occ) this.occ.push({ b: q.b.clone().applyMatrix4(g.matrix), k: q.k }); } G.userData.mov = this.movs; G.userData.agua = this.aguas; G.userData.sw = this.sw; G.userData.rojo = this.rojo;
    G.userData.vivo = [...this.parts.keys()].some(k => /^olargb/.test(k)); G.userData.occ = this.occ; G.userData.lights = this.lights; G.userData.mirror = this.mirror; return G; }
}
