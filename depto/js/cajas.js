// Cajas de luz del depto, relevadas de las fotos: llaves a la altura del pecho, enchufes abajo y tapas ciegas arriba.
import * as T from 'three';
import { Builder, box, cyl, tube } from './mats.js';
const P0 = [.04, .52], TV = [.4839, .8751], M = 2.84, W = a => [P0[0] + TV[0] * a, P0[1] + TV[1] * a], FX = 6;
const en = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], ENT = en([1.041, -.14], [1.8, 1.17], .16);
// t: llave | toma | ciega | portero.  ri = ambiente al que da la pared. v = vertical
export const CAJAS = [
  // llaves
  { id: 'l-hall', t: 'llave', ri: 1, p: ENT, y: 1.25, v: 1, te: [['hall', 'Switch de la entrada'], ['bano0', 'Switch del baño de abajo']] },
  { id: 'l-cocina', t: 'llave', ri: 1, p: [3.82, .98], y: 1.22, v: 1, te: [['cocina', 'Switch de la cocina']] },
  { id: 'l-escalera', t: 'llave', ri: 0, p: W(7.4), y: 1.25, v: 1, te: [['arana', 'Switch de la araña'], ['pasarela', 'Switch de los spots de la pasarela']] },
  { id: 'l-arriba', t: 'llave', ri: 3, p: [2.24, 3.22], y: M + 1.15, v: 1, te: [['entrepiso', 'Switch del entrepiso'], ['arana', 'Switch de la araña']] },
  { id: 'l-bano1', t: 'llave', ri: 5, p: [2.13, 1.26], y: M + 1.24, v: 1, te: [['bano1', 'Switch del baño de arriba']] },
  { id: 'l-bano2', t: 'llave', ri: 5, p: [2.13, 1.385], y: M + 1.24, v: 1, te: [['bano2', 'Segundo switch del baño']] },
  { id: 'l-bano0', t: 'llave', ri: 4, p: [2.04, 1.06], y: 1.25, v: 1, te: [['bano0', 'Switch del baño de abajo']] },
  // enchufes
  { id: 'e-bano0', t: 'toma', ri: 4, p: [1.83, .904], y: 1.25, v: 1 },
  { id: 'e-hall', t: 'toma', ri: 1, p: W(1.72), y: .4, v: 1 },
  { id: 'e-living1', t: 'toma', ri: 0, p: W(3.68), y: .4 }, { id: 'e-living2', t: 'toma', ri: 0, p: W(3.84), y: .4 },
  { id: 'e-escalera', t: 'toma', ri: 0, p: W(8.2), y: .4 },
  { id: 'e-ventana1', t: 'toma', ri: 0, p: [FX, 4.02], y: .4 }, { id: 'e-ventana2', t: 'toma', ri: 0, p: [FX, 7.03], y: .4 }, { id: 'e-escalon', t: 'toma', ri: 0, p: [FX, 7.8], y: .62, v: 1 },
  { id: 'e-cocina', t: 'toma', ri: 1, p: [4.2, -.24], y: 1.45 },
  { id: 'e-arriba1', t: 'toma', ri: 3, p: [2.24, 2.4], y: M + .4 }, { id: 'e-arriba2', t: 'toma', ri: 3, p: [2.24, 2.26], y: M + .4 },
  // tapas ciegas
  { id: 'c-pasarela', t: 'ciega', ri: 0, p: W(7.34), y: 2.55 }, { id: 'c-medianera', t: 'ciega', ri: 0, p: W(5.75), y: M + 1.55, blanca: 1 },
  { id: 'c-arriba', t: 'ciega', ri: 3, p: [2.24, 2.02], y: M + 1.93 }, { id: 'c-bano', t: 'ciega', ri: 5, p: [2.13, 1.43], y: M + 2.175, v: 1 },
  { id: 'c-ventana1', t: 'ciega', ri: 2, p: [FX, 2.88], y: 4.4, v: 1, ch: 1 }, { id: 'c-ventana2', t: 'ciega', ri: 0, p: [FX, 6.72], y: 4.4, v: 1, ch: 1 },
  { id: 'c-entrada', t: 'ciega', ri: 1, p: W(-.02), y: 2.2, v: 1, ch: 1, blanca: 1 }, { id: 'portero', t: 'portero', ri: 1, p: W(-.02), y: 1.42 },
];
const N1 = 'plastico:#1d1e21', N2 = 'plastico:#292b2f', N3 = 'plastico:#0b0b0c';
// cada caja mira a +z y está centrada en el origen
export function caja(c) {
  const b = new Builder(), w = c.ch ? .05 : c.v ? .08 : .12, h = c.ch ? .075 : c.v ? .12 : .08, A = (k, g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => b.add(k, g, x, y, z, rx, ry, rz, false), k1 = c.blanca ? 'plastico:#eeeeea' : N1, k2 = c.blanca ? 'plastico:#f6f6f3' : N2; const R = { teclas: [] };
  if (c.t === 'portero') { A('plastico:#f3f3f0', box(.085, .21, .03, .008), 0, 0, .015); A('plastico:#fafaf8', box(.05, .19, .03, .012), -.012, .002, .045); for (const y of [-.07, .075]) A('plastico:#fafaf8', box(.05, .045, .022, .01), -.012, y, .034); A('plastico:#c9c9c4', cyl(.008, .004, .008, 16), .03, -.05, .031, Math.PI / 2); A('plastico:#e2e2dd', tube([[-.012, -.09, .045], [-.02, -.16, .03], [.012, -.2, .026], [.022, -.13, .024], [.02, -.095, .02]], .0025, 40, 8)); }
  else { A(k1, box(w, h, .009, .0035), 0, 0, .0045);
    if (c.t === 'ciega') { A(k2, box(w - .014, h - .014, .003, .0012), 0, 0, .0098); for (const s of [-1, 1]) A('acero:#8d9093', cyl(.0028, .0015, .0028, 12), c.v ? 0 : s * (w / 2 - .018), c.v ? s * (h / 2 - .018) : 0, .0118, Math.PI / 2); }
    if (c.t === 'llave') { const n = c.te.length, H = .074, g = H / n; A(N3, box(.046, H + .003, .002, .0005), 0, 0, .0095); c.te.forEach((t, i) => { const q = new Builder(); q.add(N2, box(.043, g - .002, .007, .0018), 0, 0, 0, .06, 0, 0, false); q.add('led:#ffb43a', box(.009, .0022, .001, 0), 0, -g / 2 + .008, .0042, .06, 0, 0, false); const G = q.done(); G.position.set(0, H / 2 - g * (i + .5), .0125); R.teclas.push(G); }); }
    if (c.t === 'toma') { const e = .026, X = c.v ? [[0, e], [0, -e]] : [[-e, 0], [e, 0]]; A(k2, box(c.v ? .046 : .096, c.v ? .096 : .046, .003, .0012), 0, 0, .0098); for (const [x, y] of X) { A(N3, cyl(.0195, .0022, .0195, 32), x, y, .0108, Math.PI / 2); A('plastico:#3b3e44', cyl(.0178, .0024, .0178, 32), x, y, .0109, Math.PI / 2); for (const s of [-1, 1]) A('plastico:#000000', box(.0022, .0085, .0006, 0), x + s * .0068, y + .004, .0123, 0, 0, s * .52); A('plastico:#000000', box(.0022, .0085, .0006, 0), x, y - .0085, .0123); }
      const q = new Builder(), [x, y] = X[0]; q.add('plastico:#f0f0ec', cyl(.0165, .022, .0155, 28), x, y, .022, Math.PI / 2, 0, 0, false); q.add('plastico:#f0f0ec', tube([[x, y, .03], [x, y - .012, .042], [x + .004, y - .06, .03], [x + .006, y - .16, .012], [x + .006, -c.alto + .075, .012], [x + .03, -c.alto + .012, .03], [x + .16, -c.alto + .006, .035]], .003, 48, 8), 0, 0, 0, 0, 0, 0, false); R.ficha = q.done(); } }
  R.g = b.done(); for (const t of R.teclas) R.g.add(t); if (R.ficha) { R.ficha.visible = false; R.g.add(R.ficha); } return R;
}
// a qué llave responde una luz de techo o de pared
export function zona(it, ri, m, k) { const x = it.x / k, z = it.z / k; if (m !== 'wall' && m !== 'ceiling') return null; if (m === 'wall') return it.uid === 'db0' ? 'bano0' : !/^d\d+$/.test(it.uid) ? null : ri === 5 ? 'bano1' : ri === 3 || ri === 0 && z < 3.5 ? 'entrepiso' : null; return ri === 0 ? it.y > 4 ? 'arana' : 'pasarela' : ri === 1 ? z < 1.2 && x < 2 || x < 2 ? 'hall' : 'cocina' : ri === 2 ? 'cocina' : ri === 4 ? 'bano0' : ri === 3 ? 'entrepiso' : ri === 5 ? 'bano2' : null; }
