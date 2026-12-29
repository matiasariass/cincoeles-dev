// "azu": planta baja armada con el recorrido en video. x va hacia la izquierda mirando la casa desde la vereda, z va de la calle al fondo.
// Medidas aproximadas. Sin dirección, nombres, números ni carteles.
import * as T from 'three';
import { D, puerta } from './catalog.js';
import { box, cyl, tube, boxUV, tex } from './mats.js';
import { barra } from './hogar.js';
import { malla } from './cosasvarias.js';
const PI = Math.PI, P2 = PI / 2, F = (id, n, build) => D.push({ id, n, cat: 'Fijo', mount: 'fijo', dim: [8.7, 3, 7.7], build, fijo: 1 });
const G = 'laca:#77828b', CAO = 'terciado:#bd6a42', W = 'mate:#f2f0ea', N = 'negro:#17181a', CR = 'cromo', H = 2.7;
const A = (b, k, g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => b.add(k, g, x, y, z, rx, ry, rz, false), caja = (b, k, x0, x1, y0, y1, z0, z1, r = 0) => b.add(k, box(x1 - x0, y1 - y0, z1 - z0, r), (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
const AB = new T.MeshPhysicalMaterial({ map: tex('azulejoblanco', 1.2, true), roughness: .2 }), mez = (a, b, t) => a + (b - a) * t, doble = m => { m.side = T.DoubleSide; return m; };
F('azuliving', 'Estante alto y persiana', b => {
  // hueco sobre el baño, con los libros
  caja(b, W, 4.31, 4.66, 2.16, 2.2, .2, 1.72); caja(b, W, 4.62, 4.66, 2.2, 2.7, .2, 1.72); for (const z of [.2, 1.7]) caja(b, W, 4.33, 4.66, 2.2, 2.7, z, z + .02);
  // la persiana de enrollar marrón que da a la calle
  b.capa({ id: 'per', n: 'Persiana de la calle', tipo: 'cortina', v0: .72, z: .23, seg: [.95, 1.95], ms: [{ x: 2.3, s: 1 }], hacer(Q, mt) { const m = doble(mt('mate:#7a5238')), g = new T.BoxGeometry(1.66, 1, .02), q = new T.Mesh(g, m), li = []; q.castShadow = q.receiveShadow = true; Q.add(q); for (let i = 0; i < 28; i++) { const l = new T.Mesh(new T.BoxGeometry(1.66, .006, .026), mt('mate:#4f3322')); Q.add(l); li.push(l); } const c = new T.Mesh(new T.BoxGeometry(.018, 1.1, .003), mt('algodon:#b9b2a2')); c.position.set(2.3, 1.45, .215); Q.add(c); const s = new T.Mesh(new T.BoxGeometry(.05, .16, .012), mt('laca:#e9e6dc')); s.position.set(2.3, .86, .21); Q.add(s); return function (v) { const y1 = 2.14, L = Math.max(.05, 1.22 * (1 - v)); q.scale.y = L; q.position.set(3.35, y1 - L / 2, .02); li.forEach((l, i) => { const y = y1 - .045 * i - .02; l.visible = y > y1 - L; l.position.set(3.35, y, .02); }); }; } });
});
F('azubanio', 'Ducha con cortina y revestimiento', b => {
  // pintura blanca arriba de la cerámica y panza del techo junto a la puerta
  caja(b, W, 4.412, 5.858, 2.0, H, .201, .207); caja(b, W, 4.412, 5.858, 2.0, H, 1.593, 1.599); caja(b, W, 5.853, 5.859, 2.0, H, .2, 1.6); caja(b, W, 4.411, 4.417, 2.0, 2.16, .2, 1.6); caja(b, W, 4.64, 4.72, 2.16, H, .2, 1.6); caja(b, W, 4.411, 4.72, 2.13, 2.16, .2, 1.6);
  // receptáculo con cordón revestido
  caja(b, 'ceramica:#efece6', 5.1, 5.86, 0, .015, .2, 1.0); b.add('ceramica:#cdbba6', box(.09, .11, .86, .006), 5.1, .055, .63); b.add('ceramica:#cdbba6', box(.8, .11, .09, .006), 5.46, .055, 1.02); A(b, 'cromo', cyl(.045, .004, .045, 24), 5.5, .018, .6);
  // barral rojo en ele, colgado del techo
  const R = 'laca:#8f1f26'; A(b, R, tube([[5.1, 1.98, .2], [5.1, 1.98, .86], [5.115, 1.98, .97], [5.2, 1.98, 1.02], [5.86, 1.98, 1.02]], .013, 60, 12)); A(b, CR, cyl(.003, .7, .003, 6), 5.13, 2.33, .97); A(b, CR, cyl(.03, .006, .03, 18), 5.13, 2.695, .97);
  const curva = new T.CatmullRomCurve3([[5.1, .24], [5.1, .55], [5.1, .86], [5.115, .97], [5.2, 1.02], [5.5, 1.02], [5.82, 1.02]].map(p => new T.Vector3(p[0], 0, p[1])), false, 'catmullrom', .3);
  b.capa({ id: 'cor', n: 'Cortina de la ducha', tipo: 'cortina', v0: 0, z: 1.02, seg: [.4, 1.7], ms: [{ x: 5.75, s: -1 }], hacer(Q) { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#f3f3f1'; g.fillRect(0, 0, 512, 512); const flor = (x, y, r, a, k) => { g.save(); g.translate(x, y); g.strokeStyle = g.fillStyle = a; for (let q = 3; q > 0; q--) { const n = 6 + q * 3; for (let i = 0; i < n; i++) { g.save(); g.rotate(i / n * 6.283 + q); g.globalAlpha = .35 + q * .15; g.beginPath(); g.ellipse(0, -r * q / 3 * .78, r * .13, r * .24, 0, 0, 7); q % 2 ? g.fill() : (g.lineWidth = 3, g.stroke()); g.restore(); } } g.globalAlpha = 1; g.fillStyle = k; g.beginPath(); g.arc(0, 0, r * .16, 0, 7); g.fill(); g.restore(); }; for (const [x, y, r, a] of [[90, 100, 78, '#2f62ae'], [270, 60, 50, '#58a6b8'], [420, 130, 84, '#3a78c0'], [230, 230, 74, '#4a8fc8'], [70, 330, 54, '#6ab4bc'], [390, 330, 66, '#2f56a0'], [200, 420, 80, '#3568b4'], [470, 460, 48, '#58a6b8'], [60, 480, 40, '#4a8fc8']]) for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) flor(x + dx, y + dy, r, a, '#f3f3f1');
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; t.repeat.set(1 / .72, 1 / .72); const m = new T.MeshPhysicalMaterial({ map: t, roughness: .55, side: T.DoubleSide }), nx = 150, ge = malla(nx, 8), q = new T.Mesh(ge, m); q.castShadow = q.receiveShadow = true; Q.add(q); const an = Array.from({ length: 12 }, () => { const a = new T.Mesh(new T.TorusGeometry(.019, .0025, 6, 16), new T.MeshStandardMaterial({ color: '#dfe2e4', metalness: 1, roughness: .2 })); Q.add(a); return a; }), L = curva.getLength(), P = new T.Vector3(), Tn = new T.Vector3();
    return function (v) { const a = ge.attributes.position, uv = ge.attributes.uv, lar = mez(L * .985, .3, v); let k = 0; for (let j = 0; j <= 8; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, s = u * lar / L; curva.getPointAt(Math.min(1, s), P); curva.getTangentAt(Math.min(1, s), Tn); const am = mez(.022, .05, v) * (.7 + .3 * j / 8), d = Math.sin(u * 2 * PI * 13 + Math.sin(u * 9) * .5) * am; a.setXYZ(k, P.x - Tn.z * d, 1.94 - j / 8 * 1.8, P.z + Tn.x * d); uv.setXY(k, u * L * 1.15, 1 - j / 8 * 1.8); k++; } a.needsUpdate = uv.needsUpdate = true; ge.computeVertexNormals(); ge.computeBoundingSphere(); an.forEach((r, i) => { const s = Math.min(1, (i + .3) / 12 * lar / L); curva.getPointAt(s, P); curva.getTangentAt(s, Tn); r.position.set(P.x, 1.968, P.z); r.rotation.y = Math.atan2(Tn.x, Tn.z); }); curva.getPointAt(Math.min(1, lar / L), P); this.ms[0].x = P.x; this.z = P.z; }; } });
  // ducha y llaves
  A(b, CR, tube([[5.85, 1.15, .6], [5.835, 1.2, .6], [5.835, 1.95, .6], [5.8, 2.06, .6], [5.62, 2.08, .6]], .009, 40, 10)); A(b, CR, cyl(.07, .018, .05, 30), 5.6, 2.06, .6); for (const z of [.5, .7]) { A(b, CR, cyl(.026, .02, .026, 22), 5.848, 1.15, z, 0, 0, P2); for (const r of [0, P2]) A(b, CR, box(.014, .06, .014, .005), 5.825, 1.15, z, r + .4); } A(b, CR, cyl(.012, .2, .012, 12), 5.838, 1.15, .6, P2); b.canilla({ id: 'dc', n: 'Ducha caliente', m: [5.82, 1.15, .5], r: .07, s: [5.6, 2.05, .6], h: 2.02, lluvia: .1 }); b.canilla({ id: 'df', n: 'Ducha fría', m: [5.82, 1.15, .7], r: .07, s: [5.6, 2.05, .6], h: 2.02, lluvia: .11 });
  // tapa blanca con perilla y caño junto al inodoro
  A(b, 'laca:#f4f3ef', box(.26, .34, .02, .004), 4.86, .98, .21); A(b, N, cyl(.014, .02, .014, 16), 4.95, .98, .23, P2); A(b, 'laca:#f1f0ec', cyl(.022, .9, .022, 14), 4.5, .45, .235);
  A(b, 'laca:#e9e7e0', box(.3, .2, .012, .003), 5.0, 2.42, .209); for (let i = 0; i < 6; i++) A(b, 'laca:#c9c7c0', box(.27, .008, .014, 0), 5.0, 2.35 + i * .028, .216, .5);
});
F('azucocina', 'Ventana de paños, azulejos y viga', b => {
  // azulejos blancos con moldura sobre la mesada
  caja(b, AB, 2.95, 4.655, .86, 1.5, 2.751, 2.757); caja(b, 'laca:#f6f6f4', 2.95, 4.655, 1.5, 1.53, 2.751, 2.768); caja(b, AB, 4.653, 4.659, .86, 1.5, 2.75, 3.28);
  // ventana de hierro con cinco paños que basculan
  const x = 4.71, z0 = 3.93, z1 = 4.55, y0 = .98, y1 = 2.22, n = 5, h = (y1 - y0) / n; for (const z of [z0, z1]) b.add(G, box(.09, y1 - y0 + .06, .04, .003), x, (y0 + y1) / 2, z); for (let i = 0; i <= n; i++) b.add(G, box(i % n ? .05 : .09, .03, z1 - z0, .003), x, y0 + i * h, (z0 + z1) / 2); b.add('cemento:#8a7a6a', box(.2, .03, z1 - z0 + .06, .004), x + .05, y0 - .03, (z0 + z1) / 2);
  for (let i = 0; i < n; i++) b.movil({ id: 'v' + i, n: 'Paño de la ventana', tipo: 'tapa', p: [x + .012, y0 + (i + 1) * h - .018, (z0 + z1) / 2], ry: P2, max: -.75, m: [0, -h * .6, .02], r: .13, v0: i > 2 ? .85 : 0 }, q => { const w = z1 - z0 - .045, a = h - .035; for (const s of [-1, 1]) q.add(G, box(.02, a, .016, .002), s * (w / 2 - .01), -a / 2, 0, 0, 0, 0, false); for (const y of [-.01, -a + .01]) q.add(G, box(w, .02, .016, .002), 0, y, 0, 0, 0, 0, false); q.add('vidrio', box(w - .03, a - .03, .004, 0), 0, -a / 2, 0, 0, 0, 0, false); q.add(G, box(.02, .035, .02, .003), 0, -a + .02, -.014, 0, 0, 0, false); });
  // viga del lavadero y azulejos verdes con guarda negra
  caja(b, W, 3.65, 4.66, 2.42, H, 4.56, 4.72); const V = 'ceramica:#2f6a54', J = 'mate:#a9b5a8', T0 = .15; caja(b, J, 3.65, 4.66, .9, 1.52, 5.543, 5.549); for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) { const a = 3.655 + i * T0, z = Math.min(4.655, a + T0 - .004); if (z > a + .02) caja(b, V, a, z, .92 + j * T0, .92 + (j + 1) * T0 - .004, 5.538, 5.545); } caja(b, J, 4.652, 4.658, .9, 1.52, 5.04, 5.55); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const z = 5.55 - i * T0; caja(b, V, 4.646, 4.654, .92 + j * T0, .92 + (j + 1) * T0 - .004, Math.max(5.06, z - T0 + .004), z); } caja(b, N, 3.655, 4.655, 1.52, 1.54, 5.536, 5.546); caja(b, N, 4.645, 4.655, 1.52, 1.54, 5.04, 5.55); caja(b, N, 4.645, 4.655, .92, 1.54, 5.035, 5.055);
  // caños y cables a la vista
  A(b, 'laca:#f1f0ec', tube([[2.2, 2.62, 2.77], [4.2, 2.62, 2.77], [4.64, 2.6, 2.77]], .012, 12, 8)); A(b, N, box(.05, 1.9, .025, .004), 2.86, .95, 4.585); A(b, 'laca:#e9e7e0', cyl(.014, 1.9, .014, 10), 2.035, 1.0, 4.585);
});
F('azupatio', 'Techo corredizo del patio', b => {
  const V = 'roble:#d9c7ab', C = 'mate:#a58a6c', x0 = 4.76, x1 = 8.16, z0 = 2.75, z1 = 5.1, y = 2.86;
  // tirantes a lo largo, y entre ellos el tramo que se corre
  for (const z of [2.79, 3.42, 4.52, 5.06]) b.add(V, box(x1 - x0, .15, .075, .006), (x0 + x1) / 2, y, z); for (const [a, z] of [[2.75, 3.42], [4.52, 5.1]]) caja(b, C, x0, x1, y + .075, y + .095, a, z); caja(b, C, x0, 5.75, y + .075, y + .095, 3.42, 4.52); caja(b, C, 7.9, x1, y + .075, y + .095, 3.42, 4.52); for (let i = 0; i < 7; i++) b.add(V, box(.03, .045, 1.1, .004), 5.75 + i * .358, y + .045, 3.97); for (let i = 1; i < 6; i++) for (const z of [3.1, 4.78]) b.add('mate:#7e6248', box(.012, .012, .62, 0), x0 + i * .57, y + .07, z, 0, 0, 0, false);
  for (const z of [3.44, 4.5]) A(b, 'acero:#8a8d90', box(2.9, .02, .02, 0), 6.4, y + .115, z);
  b.capa({ id: 'techo', n: 'Manija: abrir o cerrar el techo', tipo: 'cortina', giro: 1, v0: .8, z: 3.215, r: .1, ms: [{ x: 4.85, y: .85, s: 1 }], hacer(Q, mt) { const p = new T.Group(), k = mt('mate:#a8845f'), pa = new T.Mesh(new T.BoxGeometry(2.18, .025, 1.08), k); pa.castShadow = pa.receiveShadow = true; p.add(pa); for (const x of [-1.07, 0, 1.07]) { const r = new T.Mesh(new T.BoxGeometry(.04, .035, 1.08), mt(V)); r.position.set(x, .028, 0); p.add(r); } Q.add(p); // varilla con manija
    const m = new T.Group(), f = mt('mate:#6a4a34'), c = (r, h, x, y, z, rz) => { const q = new T.Mesh(new T.CylinderGeometry(r, r, h, 10), f); q.position.set(x, y, z); q.rotation.z = rz || 0; q.castShadow = true; m.add(q); }; c(.011, 1.95, 0, .02, 0); c(.009, .14, .07, -.95, 0, P2); c(.013, .13, .14, -1.01, 0); m.position.set(4.85, 1.86, 3.215); Q.add(m); const so = new T.Mesh(new T.BoxGeometry(.1, .03, .03), f); so.position.set(4.81, 2.5, 3.215); Q.add(so);
    return v => { p.position.set(6.83 + 0 - v * 1.98, y + .135, 3.97); m.rotation.y = v * PI * 10; }; } });
  // caño de lluvia, zócalo gris y cables con enchufe
  A(b, 'laca:#efeee9', cyl(.05, 2.75, .05, 20), 8.09, 1.38, 5.03); for (const q of [.5, 1.7]) A(b, 'acero', cyl(.053, .02, .053, 20), 8.09, q, 5.03); A(b, N, tube([[5.0, 2.55, 2.762], [5.05, 2.1, 2.765], [5.0, 1.7, 2.77], [5.03, 1.45, 2.765]], .006, 30, 6)); A(b, 'plastico:#1d1e21', box(.05, .09, .04, .008), 5.03, 1.42, 2.775);
  // ventilete de la pared del dormitorio pintado, marcas de humedad no
});
F('azuhall', 'Entrada del edificio', b => {
  // arco al corredor
  const s = new T.Shape(); s.moveTo(-.52, 0); s.lineTo(-.52, .76); s.lineTo(.52, .76); s.lineTo(.52, 0); s.lineTo(.5, 0); s.absarc(0, 0, .5, 0, PI, false); s.lineTo(-.52, 0); b.add(W, boxUV(new T.ExtrudeGeometry(s, { depth: .12, bevelEnabled: false, curveSegments: 26 })), 1.1, 1.74, 2.915);
  caja(b, 'granitor:#6a625c', .6, 1.6, 0, .012, 2.86, 3.08);
  // placard marrón de dos puertas con los medidores
  const M = 'terciado:#5a3828'; b.add('laca:#4a4f55', box(.03, 2.12, .05, .002), 1.835, 1.06, 2.03); b.add('laca:#4a4f55', box(.03, 2.12, .05, .002), 1.835, 1.06, 2.87); b.add('laca:#4a4f55', box(.03, .05, .89, .002), 1.835, 2.12, 2.45); caja(b, 'mate:#2f2c2a', 1.838, 1.846, 0, 2.1, 2.05, 2.85); for (let i = 0; i < 6; i++) { const z = 2.18 + i % 3 * .27, y = 1.1 + (i / 3 | 0) * .45; A(b, 'plastico:#cfd2d4', box(.012, .22, .16, .004), 1.832, y, z); A(b, 'pantalla', cyl(.045, .004, .045, 20), 1.825, y + .03, z, 0, 0, P2); } for (const q of [-1, 1]) puerta(b, { id: 'm' + q, n: 'Placard de la entrada', w: .4, h: 2.08, x: 1.812, y: .01, z: 2.45 - q * .202, ry: -P2, k: M, s: q, my: 1.0, kt: 'laton', t: .022 });
  // puertas del corredor
  for (const [x, z, r] of [[1.1, 7.59, PI], [.612, 5.2, P2]]) { const c = Math.cos(r), q = Math.sin(r), P = (k, g, a, y, d) => A(b, k, g.clone().rotateY(r), x + a * c + d * q, y, z - a * q + d * c); P(CAO, box(.8, 2.0, .03, .003), 0, 1.0, .012); for (const t of [-1, 1]) P(G, box(.05, 2.05, .05, .002), t * .425, 1.025, .012); P(G, box(.9, .05, .05, .002), 0, 2.03, .012); P(CR, box(.12, .018, .016, .006), .3, 1.02, .06); P(CR, cyl(.022, .012, .022, 18).rotateX(P2), .33, 1.02, .034); P('laton', cyl(.012, .006, .012, 14).rotateX(P2), 0, 1.5, .03); }
  // zócalo de la entrada y vidrio con ladrillos arriba de la puerta
  for (let i = 0; i < 7; i++) { b.add('cristal:#cfe0dc', box(.165, .3, .06, .01), .6 + i * .174, 2.36, .875); } caja(b, N, .5, 1.75, 2.13, 2.19, .83, .93); caja(b, N, .5, 1.75, 2.52, 2.57, .83, .93); caja(b, 'laca:#efeee9', .37, .39, 1.95, 2.1, 1.2, 1.42);
});
const rect = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], P = c => ({ c }), TX = (t, c = '#ffffff') => ({ t, c });
export function azu() {
  const cr = P('#f3efe4'), esp = { floor: 'espiga', floorTint: '#dd9270', zoc: '#7a4428' }, rooms = [
    { name: 'Living', poly: [[2.01, .2], [4.31, .2], [4.31, 1.72], [4.66, 1.72], [4.66, 2.6], [2.01, 2.6]], h: H, wall: P('#f3f0e8'), ...esp },
    { name: 'Dormitorio', poly: rect(5.96, .2, 8.46, 2.65), h: H, wall: P('#efe7d9'), ...esp },
    { name: 'Pasillo', poly: rect(4.76, 1.72, 5.86, 2.5), h: H, wall: P('#f3e6cc'), ...esp },
    { name: 'Baño', poly: rect(4.41, .2, 5.86, 1.6), h: H, floor: 'porcelanato', floorTint: '#ece8e2', wall: TX('azulejobeige'), zoc: '' },
    { name: 'Cocina', poly: [[2.01, 2.75], [4.66, 2.75], [4.66, 5.55], [3.65, 5.55], [3.65, 4.6], [2.01, 4.6]], h: H, floor: 'terrazo', wall: P('#f3f3f1'), zoc: '#8a8580' },
    { name: 'Patio', poly: rect(4.76, 2.75, 8.16, 5.1), h: 2.94, floor: 'terrazo', floorTint: '#f3e4d2', wall: P('#f1efea'), walls: { 3: P('#f2d9ba') }, zoc: '#8f8a84', abierto: [5.75, 3.45, 7.9, 4.5] },
    { name: 'Entrada del edificio', corto: 'Entrada', poly: rect(.35, .95, 1.85, 2.9), h: H, floor: 'terrazo', floorTint: '#8d8884', wall: P('#e9ebea'), zoc: '#6a6865' },
    { name: 'Corredor del edificio', corto: 'Corredor', poly: rect(.6, 3.05, 1.6, 7.6), h: 2.5, floor: 'terrazo', floorTint: '#ff7a5a', wall: P('#ece4da'), zoc: '#5a4a42' },
  ];
  const pu = { type: 'door', h: 2.05, marco: '#77828b', hoja: CAO }, v = (a, b, sill, h, o = {}) => ({ type: 'window', a, b, sill, h, ...o });
  const openings = [
    { ...pu, a: [1.93, 1.08], b: [1.93, 1.9], open: 0, mirilla: 1, cerrojo: 1 }, // entrada al departamento
    { ...pu, a: [4.71, 1.78], b: [4.71, 2.46], open: -84, bis: 1 }, { ...pu, a: [4.36, .86], b: [4.36, 1.54], open: -84, h: 2.0 }, { ...pu, a: [5.91, 1.78], b: [5.91, 2.46], open: -84, bis: 1 },
    { ...pu, a: [2.1, 2.675], b: [2.86, 2.675], open: -86 }, { ...pu, hoja: undefined, color: '#77828b', a: [4.71, 3.29], b: [4.71, 3.91], h: 2.2, open: -82, vid: [.75], zoca: .7 },
    v([4.71, 3.93], [4.71, 4.55], .98, 1.24, { aire: 1 }),
    v([6.2, .1], [7.4, .1], .92, 1.12, { panes: 2, paneW: [.5, .5], hojas: [0, 'corre'] }), v([2.52, .1], [4.18, .1], .92, 1.22, { panes: 2, paneW: [.5, .5], hojas: [0, 'corre'] }), v([5.3, .1], [5.68, .1], 2.12, .32, { panes: 1 }),
    { type: 'pass', a: [4.31, .22], b: [4.31, 1.7], y: 2.2, h: .5, solo: [0, 3] },
    { type: 'door', a: [.5, .87], b: [1.12, .87], h: 2.54, hh: 2.12, color: '#1b1c1e', marco: '#1b1c1e', vid: [.62], open: 0, buzon: 1, pomo: 'laton' }, { type: 'door', a: [1.13, .87], b: [1.75, .87], h: 2.54, hh: 2.12, color: '#1b1c1e', marco: '#1b1c1e', vid: [.62], open: 0, bis: 1, pomo: 'laton' },
    { type: 'pass', a: [.52, .87], b: [1.73, .87], h: 2.5 }, { type: 'pass', a: [.6, 2.975], b: [1.6, 2.975], h: 2.3 },
  ];
  let n = 0; const I = (id, x, z, r = 0, o = {}) => ({ uid: 'z' + n++, id, x, y: 0, z, r, ...o });
  const items = ['azuliving', 'azubanio', 'azucocina', 'azupatio', 'azuhall'].map(id => ({ uid: 'f-' + id, id, x: 0, y: 0, z: 0, r: 0, lock: true })).concat([
    // living
    I('lamparitatecho', 3.2, 1.5, 0, { y: H }), I('visillo', 3.38, .31, 0, { y: .35, w: 1.8, h: 1.95, ab: { c0: .12 } }), I('mesaclara', 3.2, .72, 0), I('notebook', 3.05, .7, 15, { y: .75 }), I('pilapapeles', 3.55, .66, 20, { y: .75, s: [.9, .25, .9] }), I('hojanotas', 2.8, .6, 0, { y: -9 }), I('sillatulip', 2.3, .7, 90), I('sillatulip', 3.95, 1.12, -150), I('sillablancatapizada', 2.95, 1.72, -160), I('gatonaranja', 2.95, 1.69, 25, { y: .49 }),
    I('bibliotecacurva', 4.15, .52, -90), I('librosycasco', 4.47, .95, -90, { y: 2.2 }), I('cuadrogirasoles', 2.016, 2.32, 90, { y: 1.4 }), I('llaveluz', 2.016, 2.03, 90, { y: 1.18 }), I('trabapuerta', 2.02, 1.97, 90, { y: 1.42 }), I('platosgato', 2.14, 2.3, 90), I('zapatillas', 4.1, 1.62, -60), I('enchufedoble', 4.654, 2.53, -90, { y: .35 }), I('pelotagym', 4.55, 2.5, 0, { y: -9 }),
    // pasillo
    I('lamparitatecho', 5.3, 2.1, 0, { y: H, tono: '#ff9a3a' }), I('llaveluz', 5.3, 2.494, 180, { y: 1.15 }),
    // dormitorio
    I('lamparitatecho', 7.2, 1.55, 0, { y: H }), I('camadesarmada', 6.96, .93, 90), I('gatobicolor', 7.35, 1.0, 30, { y: .6 }), I('cortinatabla', 6.85, .31, 0, { y: .3, w: 1.75, h: 1.85, c: '#7d6b58', ab: { c0: 0 } }), I('aireportatil', 8.2, .5, -80), I('cajaconsola', 8.24, .98, -85), I('tvbrazo', 8.454, 1.3, -90, { y: 1.12 }), I('pelucheazul', 8.36, 1.78, -90, { y: -9 }), I('repisazigzag', 8.454, 1.55, -90, { y: 1.86 }), I('estante', 8.454, .72, -90, { y: 1.3, s: [.32, 1, .6] }), I('modem', 8.38, .77, -90, { y: 1.335, s: [.8, .8, .8] }), I('pelucheamarillo', 8.38, .64, -90, { y: 1.335, s: [.55, .55, .55] }), I('peluchescolgados', 7.95, .206, 0, { y: 1.7 }), I('peluchescolgados', 6.05, .206, 0, { y: 1.75, s: [.8, .8, .8] }), I('espejopieapoyado', 8.42, 2.08, -90, { w: .48, h: 1.55, borde: 'nogal:#3a2418' }), I('roperotela', 7.42, 2.42, 180), I('enchufedoble', 5.966, 1.68, 90, { y: .5 }), I('pelucheazul', 8.36, .9, -90, { y: 1.75, s: [.01, .01, .01] }),
    // baño
    I('inodoro', 4.75, .54, 0), I('portarrollo', 4.62, .205, 0, { y: .72 }), I('lavatoriopie', 5.62, 1.32, -90, { s: [.92, 1, .92] }), I('estantebanio', 5.852, 1.32, -90, { y: 1.1, s: [.9, 1, 1] }), I('espejoarco', 5.85, 1.32, -90, { y: 1.3 }), I('apliquetubo', 5.852, 1.32, -90, { y: 2.1 }), I('enchufedoble', 5.3, 1.594, 180, { y: 1.25 }), I('carritobanio', 4.95, 1.46, 180, { s: [.85, 1, .85] }), I('camaragas', 4.8, 1.0, 0, { y: -9 }),
    // cocina
    I('apliquetubo', 3.35, 2.76, 0, { y: 1.98 }), I('mesadainox', 4.16, 3.0, 0), I('grifopared', 4.02, 2.758, 0, { y: 1.06 }), I('botellasmesada', 3.93, 2.84, 0, { y: .895, s: [.8, 1, .6] }), I('cuencosrosas', 4.45, 2.92, 20, { y: .895 }), I('rollococina', 4.56, 2.83, 0, { y: .895 }), I('termotanquepared', 4.38, 2.758, 0, { y: 1.72 }), I('repasadorcolgado', 4.65, 3.12, -90, { y: 1.12 }), I('cocinablanca', 3.36, 3.03, 0), I('llaveluz', 3.0, 2.758, 0, { y: 1.15 }), I('enchufedoble', 3.62, 2.758, 0, { y: 1.25 }),
    I('heladerablanca', 2.4, 4.27, 180), I('pavatermos', 2.42, 4.3, 180, { y: 1.725 }), I('estanteazul', 3.2, 4.594, 180, { y: 1.42 }), I('enchufedoble', 3.42, 4.594, 180, { y: 1.1 }), I('aspiradoranegra', 3.5, 4.45, 180), I('tachobolsa', 3.28, 4.32, 0), I('arenero', 2.98, 4.27, 180), I('bidonesagua', 3.98, 4.38, 0, { s: [.9, .9, .9] }),
    // lavadero: el rincón de la izquierda
    I('lavacargasuperior', 3.93, 4.86, 180), I('piletalavar', 4.155, 5.3, 180), I('alacenaazul', 4.155, 5.548, 180, { y: 1.62 }), I('cestoropa', 4.47, 4.86, 0), I('lucesventana', 4.654, 4.28, -90, { y: .72, on: true }),
    // patio
    I('guirnaldapatio', 6.46, 3.925, 0, { y: 2.88, on: true }), I('tortugaredonda', 6.5, 5.094, 180, { y: 1.95, on: true }), I('tendertorre', 7.75, 3.2, 0), I('ventiladorpiso', 7.95, 3.85, -90), I('arenero', 7.8, 4.3, -100), I('bolsatela', 8.154, 3.95, -90, { y: .95 }), I('escobas', 7.98, 4.82, -90, { s: [.8, 1, .8] }), I('mesaredondaplegable', 6.35, 4.6, 20), I('cosasmesa', 6.35, 4.6, 200, { y: .72 }), I('banquitocuadrado', 6.98, 4.86, 5), I('banquitocuadrado', 5.72, 4.72, 10, { c: '#8a4a28', s: [.95, .9, .95] }), I('cajonfruta', 5.12, 4.84, 90), I('estantepotus', 5.02, 5.094, 180, { y: .95 }), I('cuadrocolores', 5.75, 5.094, 180, { y: 1.55 }), I('arbolpared', 5.3, 2.756, 0, { y: 1.62 }), I('cuadrorama', 5.75, 2.756, 0, { y: 1.05, s: [.8, .8, 1] }), I('fuenton', 6.5, 3.0, 0, { y: -9 }),
    // entrada del edificio
    I('plafonvidrio', 1.1, 1.9, 0, { y: H, on: true }), I('plafonvidrio', 1.1, 4.4, 0, { y: 2.5, on: true }), I('plafonvidrio', 1.1, 6.6, 0, { y: 2.5, on: true }), I('felpudo', 1.45, 1.49, 90, { c: '#4a4038' }), I('llaveluz', 1.846, 1.97, -90, { y: 1.15 }), I('felpudo', 1.1, 7.2, 0, { c: '#4a5568' }),
  ].filter(i => i.y > -5 && !(i.s && i.s[0] < .05)));
  const sec = (nm, r, eye, f = []) => ({ n: nm, rooms: r, fijos: f, eye, view: 24 });
  return { id: 'azu', name: 'azu', hour: 20.75, t: 0, spec: { casa: 4, cuadra: 'azu', azu: 1, geo: { lat: -34.6, lon: -58.4, tz: -3 }, expo: .74, expoN: .8, height: H, north: 0, view: 24, frame: '#77828b', vista: 'cielo', eye: [7.6, 4.0, 90, -4, 0], rooms, openings, main: [0, 1, 4, 5], sections: [{ n: 'Todo el departamento' }, { n: 'La vereda y la cuadra', calle: 1, eye: [4.6, -9.6, 180, 4, -.48] }, sec('Patio con techo corredizo', [5], [7.6, 4.0, 90, -4, 0], ['azupatio']), sec('Cocina', [4], [2.75, 3.6, 250, -12, 0], ['azucocina']), sec('Lavadero', [4], [4.3, 4.1, 170, -14, 0], ['azucocina']), sec('Living', [0], [4.3, 2.3, 55, -8, 0], ['azuliving']), sec('Pasillo', [2], [4.95, 2.1, 270, -4, 0]), sec('Baño', [3], [4.6, 1.2, 260, -14, 0], ['azubanio']), sec('Dormitorio', [1], [6.15, 2.0, 285, -10, 0]), sec('Entrada del edificio', [6, 7], [1.1, 2.6, 0, -4, 0], ['azuhall'])] }, items };
}
export const azuAlDia = p => p && p.spec && p.spec.azu ? p : null;
