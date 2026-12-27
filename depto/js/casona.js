// "Mi casa": planta armada con el recorrido en video y la vista de arriba. x va del estudio al pasillo lateral, z va de la calle al fondo.
// Las medidas son aproximadas hasta tener fotos y cinta métrica. Sin dirección ni nombres de calles.
import { D, puerta, cajon, pileta } from './catalog.js';
import { box, cyl, tube, lathe } from './mats.js';
import { barra } from './hogar.js';
const PI = Math.PI, F = (id, n, build) => D.push({ id, n, cat: 'Fijo', mount: 'fijo', dim: [8, 3, 20], build, fijo: 1 });
const N = 'negro:#17181a', BL = 'laca:#eeeeec', PI2 = PI / 2, H = 2.75;
// zócalo alto de piedra blanca con moldura, por tramos: [eje, fijo, desde, hasta, lado]
const revest = (b, L, h = .98) => { for (const [e, c, a, z, s] of L) { const l = z - a, m = (a + z) / 2, P = (k, w, y, t, d) => e === 'x' ? b.add(k, box(w, t, d, k === 'piedra' ? 0 : .006), m, y, c + s * d / 2) : b.add(k, box(d, t, w, k === 'piedra' ? 0 : .006), c + s * d / 2, y, m); P('piedra', l, h / 2, h, .022); P('laca:#f7f7f5', l, h + .025, .055, .036); P('nogal:#8a4a2a', l, .04, .08, .03); } };
const tubo = (b, k, P, r) => b.add(k, tube(P, r, 40, 10), 0, 0, 0, 0, 0, 0, false);
F('casaliving', 'Revestimiento y molduras', b => {
  revest(b, [['x', 3.45, 3.86, 6.35, 1], ['z', 6.35, 3.45, 9.9, -1], ['x', 9.9, 3.82, 6.35, -1], ['x', 9.9, 2.85, 2.93, -1], ['z', 2.85, 3.45, 8.93, 1], ['z', 2.85, 9.76, 9.9, 1]]);
  revest(b, [['z', 2.7, 4.75, 8.93, -1], ['x', 9.9, 0, 1.38, -1], ['x', 9.9, 2.2, 2.7, -1], ['z', 0, 8.9, 9.9, 1], ['z', 1.95, 4.75, 8.9, 1], ['x', 8.9, 0, .9, 1], ['x', 8.9, 1.72, 1.95, 1]]);
  for (const s of [-1, 1]) { b.add('laca:#a9b0b8', box(.2, 2.12, .06, .004), 2.775, 1.06, 9.35 + s * .42); b.add('laca:#a9b0b8', box(.06, 2.12, .2, .004), 3.375 + s * .44, 1.06, 9.975); } b.add('laca:#a9b0b8', box(.2, .06, .9, .004), 2.775, 2.13, 9.35); b.add('laca:#a9b0b8', box(.94, .06, .2, .004), 3.375, 2.13, 9.975);
  for (const [x, y] of [[3.98, 1.25], [4.06, 1.62]]) { b.add('plastico:#e9dfbd', box(.075, .11, .03, .004), x, y, 3.466, 0, 0, 0, false); b.add('plastico:#f4efdc', box(.03, .05, .012, .003), x, y, 3.485, 0, 0, 0, false); }
  b.add('espejo:#c9cfd2', box(.004, .4, .95, 0), 2.676, 1.55, 6.5, 0, 0, 0, false); tubo(b, 'acero:#b9bcbf', [[2.66, 1.1, 5.4], [2.6, 1.1, 5.4], [2.6, 1.1, 5.75], [2.66, 1.1, 5.75]], .014);
});
F('casacocina', 'Cocina de madera y gris azulado', b => {
  const M = 'roble:#d08e3f', G = 'laca:#7d8a9e', gr = 'granito:#b3a896', fr = (w, h) => (B, x) => { B.add(G, box(w - .1, h - .1, .004, .001), x, h / 2, .0105, 0, 0, 0, false); }, X = 6.35, Z = 10.05;
  // bajomesada contra la pared del fondo y vuelta contra el living
  const cj = [[10.62, 11.02], [11.02, 11.47], [11.47, 11.92], [11.92, 12.34]]; b.add(M, box(.5, .03, 1.75, .002), X - .27, .12, 11.47); b.add(M, box(.012, .76, 2.3, 0), X - .01, .47, 11.2); b.add('mate:#5b4a38', box(.42, .1, 2.3, 0), X - .22, .05, 11.2);
  cj.forEach(([a, z], i) => { if (i === 3) { for (const [q, y, h] of [[0, .12, .5], [1, .63, .2]]) cajon(b, { id: 'c' + q, w: z - a, h, d: .46, x: X - .545, y, z: (a + z) / 2, ry: -PI2, k: M, tir: null }); } else puerta(b, { id: 'b' + i, w: z - a, h: .72, x: X - .545, y: .12, z: (a + z) / 2, ry: -PI2, k: M, s: i % 2 ? 1 : -1, my: .6, kt: 'acero', deco: fr(z - a, .72) }); });
  puerta(b, { id: 'e0', w: .5, h: .72, x: 5.5, y: .12, z: Z + .545, k: M, s: 1, my: .6, kt: 'acero', deco: fr(.5, .72) }); puerta(b, { id: 'e1', w: .5, h: .72, x: 5.0, y: .12, z: Z + .545, k: M, s: -1, my: .6, kt: 'acero', deco: fr(.5, .72) }); b.add('mate:#5b4a38', box(1.5, .1, .42, 0), 5.55, .05, Z + .22); b.add(M, box(.02, .76, .54, .002), 4.74, .47, Z + .27);
  const enc = (x0, x1, z0, z1) => b.add(gr, box(x1 - x0, .035, z1 - z0, .004), (x0 + x1) / 2, .875, (z0 + z1) / 2); enc(4.73, X, Z, Z + .58); enc(X - .58, X, Z + .58, 11.08); enc(X - .58, X - .5, 11.08, 11.62); enc(X - .1, X, 11.08, 11.62); enc(X - .58, X, 11.62, 12.36); pileta(b, X - .3, .888, 11.35, .38, .52, .17); b.canilla({ id: 'pc', m: [X - .07, 1.05, 11.35], s: [X - .26, 1.12, 11.35], h: .38 }); b.add('cromo', cyl(.02, .06, .024, 24), X - .06, .92, 11.35, 0, 0, 0, false); tubo(b, 'cromo', [[X - .06, .92, 11.35], [X - .06, 1.2, 11.35], [X - .14, 1.28, 11.35], [X - .24, 1.24, 11.35], [X - .26, 1.13, 11.35]], .011);
  b.add('mosaicom', box(.008, .07, 3.2, 0), X - .004, 1.18, 11.65); b.add('mosaicom', box(3.6, .07, .008, 0), 4.55, 1.18, 13.296);
  // cocina, campana y alacenas
  const kx = X - .3, kz = 12.68; b.add('acero:#3a3c3f', box(.58, .84, .58, .006), kx, .44, kz); b.add('negro', box(.6, .02, .6, .004), kx, .875, kz); b.movil({ id: 'h', n: 'Horno', tipo: 'tapa', p: [kx - .295, .16, kz], ry: -PI2, max: 1.35, m: [0, .46, .03] }, B => { B.add('acero:#5a5d61', box(.54, .5, .022, .005), 0, .25, 0, 0, 0, 0, false); B.add('pantalla', box(.4, .3, .004, .002), 0, .23, .013, 0, 0, 0, false); B.add('cromo', cyl(.009, .46, .009, 16), 0, .45, .04, 0, 0, PI2, false); }); for (const x of [-1, 1]) for (const z of [-1, 1]) { b.add('mate:#161617', cyl(.05, .015, .05, 28), kx + x * .14, .89, kz + z * .14, 0, 0, 0, false); for (const r of [0, PI2]) b.add('mate:#111', box(.2, .01, .012, .002), kx + x * .14, .91, kz + z * .14, 0, r, 0, false); } for (let i = 0; i < 5; i++) b.add('cromo', cyl(.018, .02, .018, 22), kx - .3, .79, kz - .2 + i * .1, 0, 0, PI2, false);
  b.add('laca:#e8e4d6', box(.48, .1, .6, .01), X - .25, 1.56, kz); b.add(N, box(.01, .03, .5, .002), X - .492, 1.55, kz, 0, 0, 0, false);
  for (const [z0, z1, y] of [[12.36, 13.0, 1.63]]) { b.add(M, box(.3, .55, z1 - z0, .003), X - .15, y + .275, (z0 + z1) / 2); for (const s of [-1, 1]) puerta(b, { id: 'a' + s, w: .318, h: .54, x: X - .312, y: y + .005, z: (z0 + z1) / 2 + s * .16, ry: -PI2, k: M, s: -s, my: .08, kt: 'acero', deco: fr(.318, .54) }); }
  b.add(M, box(.24, .03, .36, .002), X - .12, 2.16, 12.16); b.add(M, box(.24, .03, .36, .002), X - .12, 1.42, 12.16); b.add(M, box(.24, .02, .36, .002), X - .12, 1.8, 12.16); for (const s of [-1, 1]) b.add(M, box(.24, .74, .02, .002), X - .12, 1.79, 12.16 + s * .17); b.add(M, box(.3, .55, .7, .003), X - .15, 1.905, 10.42); puerta(b, { id: 'a3', w: .5, h: .54, x: X - .312, y: 1.635, z: 10.55, ry: -PI2, k: M, s: -1, my: .08, kt: 'acero', deco: fr(.5, .54) });
  b.add(M, box(.24, .028, 1.3, .003), X - .12, 1.82, 11.3); b.add('acero:#d3d6d8', box(.2, .2, .32, .01), X - .13, 1.94, 11.2); b.add('cromo', cyl(.006, 1.1, .006, 12), X - .05, 1.56, 11.3, PI2, 0, 0, false); const K = ['#c23b2c', '#e9d9b0', '#4f8d5a', '#2c2d30', '#dcdcd8', '#b5722f', '#7a8aa5', '#e2a03a']; for (let i = 0; i < 13; i++) { const h = .08 + (i * 37 % 11) * .009; b.add('plastico:' + K[i % 8], cyl(.028, h, .03, 20), X - .1, 1.834 + h / 2, 10.72 + i * .035 + (i > 6 ? .6 : 0), 0, 0, 0, false); b.add('plastico:' + K[(i * 3 + 1) % 8], cyl(.024, h, .026, 18), X - .1, 1.81 + h / 2 * .9, 12.04 + (i % 6) * .045, 0, 0, 0, false); } for (let i = 0; i < 11; i++) { const L = .16 + (i * 29 % 7) * .02; b.add(i % 3 ? 'acero:#c6c9cb' : 'plastico:' + K[i % 8], box(.006, L, .022 + (i % 4) * .008, .002), X - .045, 1.55 - L / 2, 10.8 + i * .095, 0, 0, 0, false); }
  b.add('plastico:#1d1e20', box(.34, .26, .44, .012), 5.95, 1.025, 10.32); b.add('pantalla', box(.25, .18, .004, .002), 5.93, 1.03, 10.542, 0, 0, 0, false); for (let i = 0; i < 8; i++) b.add('plastico:' + K[(i * 5 + 2) % 8], cyl(.035, .16 + (i % 3) * .05, .037, 22), X - .14, .97 + (i % 3) * .025, 11.72 + i * .075, 0, 0, 0, false);
});
F('casabanio', 'Baño con ducha y mesada', b => {
  const m = 'azulejob', z1 = 11.55; b.add(m, box(1.25, .04, .52, .003), 1.62, .84, z1 - .26); b.add('laca:#2a2320', box(1.2, .68, .46, .003), 1.62, .48, z1 - .24); for (let i = 0; i < 3; i++) puerta(b, { id: 'v' + i, w: .4, h: .64, x: 1.22 + i * .4, y: .16, z: z1 - .475, ry: PI, k: 'laca:#2a2320', s: i % 2 ? 1 : -1, my: .5, kt: 'cromo' });
  b.add('ceramica', lathe([[0, -.11], [.1, -.1], [.19, -.02], [.215, .012], [.235, .014], [.24, 0]], 56).scale(1.1, 1, .85), 1.62, .862, z1 - .27, 0, 0, 0, false); b.canilla({ id: 'pb', m: [1.62, .99, z1 - .07], s: [1.62, .95, z1 - .2], h: .16 }); b.add('cromo', cyl(.02, .12, .024, 24), 1.62, .92, z1 - .07, 0, 0, 0, false); b.add('cromo', box(.035, .022, .15, .008), 1.62, .965, z1 - .13, 0, 0, 0, false);
  b.add('espejo', box(.95, .85, .004, 0), 1.6, 1.62, z1 - .012, 0, 0, 0, false); for (const s of [-1, 1]) b.add('nogal:#2b2326', box(.07, .97, .03, .004), 1.6 + s * .5, 1.62, z1 - .015); for (const y of [1.16, 2.08]) b.add('nogal:#2b2326', box(.95, .07, .03, .004), 1.6, y, z1 - .015); b.add('mosaicom', box(1.3, .06, .008, 0), 1.6, .99, z1 - .004);
  b.add(m, box(.08, .08, 1.5, .004), .86, .04, 10.8); b.add('vidrio:#a9b9b6', box(.008, 1.9, .78, 0), .86, 1.03, 11.16, 0, 0, 0, false); b.add('cromo', cyl(.012, 1.5, .012, 18), .86, 2.0, 10.8, PI2, 0, 0, false); b.add('cromo', box(.02, 1.9, .02, .002), .86, 1.03, 10.78, 0, 0, 0, false);
  b.canilla({ id: 'du', m: [.5, 1.15, 10.09], s: [.45, 2.02, 10.32], h: 1.98, lluvia: .16 }); b.add('cromo', cyl(.03, .03, .03, 26), .5, 1.15, 10.07, PI2, 0, 0, false); tubo(b, 'cromo', [[.45, 1.1, 10.07], [.45, 2.05, 10.07], [.45, 2.1, 10.16], [.45, 2.09, 10.32]], .01); b.add('cromo', cyl(.09, .014, .06, 32), .45, 2.06, 10.32, 0, 0, 0, false); tubo(b, 'acero:#b9bcbf', [[.02, 1.0, 10.55], [.07, 1.0, 10.55], [.07, 1.12, 10.95], [.02, 1.12, 10.95]], .015);
  b.add('algodon:#2f9c8c', box(.5, .014, .75, .006), 1.2, .012, 10.55, 0, 0, 0, false);
});
F('casapatio', 'Patio techado, rejas y aberturas', b => {
  const R = 'laca:#efefed', Y = 3.05;
  // vigas y correas del techo de chapa
  for (const x of [.06, 2.05, 4.1, 5.38]) b.add(N, box(.08, .12, 8.6, .003), x, Y - .08, 17.8); for (let z = 13.9; z < 22.1; z += .9) b.add(N, box(z > 20.4 ? 8.2 : 5.4, .05, .05, .002), z > 20.4 ? 4.15 : 2.72, Y - .165, z); for (const z of [16.9, 21.9]) b.add('laca:#b5562c', box(.07, 2.95, .07, .003), .05, 1.47, z);
  // reja alta sobre las medianeras
  for (let x = .1; x < 8.3; x += .11) barra(b, N, [x, 2.2, 22.24], [x, 2.85, 22.24], .005, 6); for (const y of [2.24, 2.82]) b.add(N, box(8.3, .03, .03, .002), 4.15, y, 22.24, 0, 0, 0, false); for (let z = 13.5; z < 22.2; z += .11) barra(b, N, [-.04, 2.2, z], [-.04, 2.85, z], .005, 6); for (const y of [2.24, 2.82]) b.add(N, box(.03, .03, 8.7, .002), -.04, y, 17.8, 0, 0, 0, false);
  // cajas ciegas en fila, como en las paredes nuevas
  const fila = (x, z, ry, n) => { const c = Math.cos(ry), s = Math.sin(ry); for (let i = 0; i < n; i++) { const u = (i - (n - 1) / 2) * .135; b.add('plastico:#2b2c2f', box(.11, .11, .012, .003), x + c * u, 1.05, z - s * u, 0, ry, 0, false); } }; fila(2.2, 22.19, PI, 5); fila(5.4, 22.19, PI, 5); fila(.008, 20.6, PI2, 5); fila(.008, 18.2, PI2, 5);
  // alero de tejas sobre las aberturas
  const alero = (x, z0, z1, y) => { const n = Math.round((z1 - z0) / .14); for (let i = 0; i < n; i++) b.add('laca:#c2503a', cyl(.07, .5, .07, 14, true).scale(1, 1, .55), x - .2, y, z0 + (i + .5) * (z1 - z0) / n, 0, 0, PI2 - .38, i % 6 === 0); b.add(N, box(.03, .03, z1 - z0, .002), x - .42, y - .11, (z0 + z1) / 2, 0, 0, 0, false); }; alero(6.15, 13.5, 16.05, 2.5); alero(5.45, 16.2, 18.1, 2.5);
  // puerta mosquitera blanca de la pieza, abierta
  const hoja = (x, y, z, ry, w, h, vid, mx) => { const c = Math.cos(ry), s = Math.sin(ry), P = (k, g, u, v, d = 0) => b.add(k, g.rotateY(ry), x + c * u + s * d, y + v, z - s * u + c * d, 0, 0, 0, false); for (const u of [.03, w - .03]) P(R, box(.06, h, .035, .004), u, h / 2); for (const v of [.04, ...mx, h - .04]) P(R, box(w, .07, .035, .004), w / 2, v); P(vid, box(w - .1, h - .1, .004, 0), w / 2, h / 2); P(N, box(.03, .16, .05, .008), w - .05, 1.02, .03); }; hoja(5.44, .01, 17.02, PI2 + .35, .78, 2.05, 'vidrio:#3a3a3a', [.55, 1.08, 1.6]); hoja(3.34, .01, 13.47, -PI2 + .25, .78, 2.05, 'vidrio:#dfe8e8', [.45, .8, 1.05]);
  // postigo negro de la pieza
  b.add(N, box(.03, 1.1, .06, .003), 5.43, 1.6, 18.4); b.add(N, box(.03, 1.1, .06, .003), 5.43, 1.6, 19.3); for (let i = 0; i < 15; i++) b.add(N, box(.035, .05, .86, .002), 5.43, 1.1 + i * .072, 18.85, 0, 0, .5, false);
  // enrejado con trepadora
  for (const z of [19.75, 20.3]) b.add(N, box(.025, 2.4, .025, .002), 5.2, 1.2, z); for (let i = 0; i < 9; i++) b.add(N, box(.015, .015, .55, 0), 5.2, .3 + i * .26, 20.02, 0, 0, 0, false);
  // frente de hierro negro del paso
  for (const z of [13.62, 14.8, 15.32, 15.95]) b.add(N, box(.07, 2.3, .06, .003), 6.225, 1.15, z); for (const y of [.04, 2.28]) b.add(N, box(.07, .08, 2.4, .003), 6.225, y, 14.8); for (let i = 0; i < 9; i++) b.add(N, box(.04, .02, .46, 0), 6.225, .25 + i * .24, 15.06, 0, 0, 0, false); b.add('vidrio:#b9a58f', box(.012, 2.1, .58, 0), 6.225, 1.16, 15.63, 0, 0, 0, false); b.add('vidrio:#b9a58f', box(.012, 2.1, .46, 0), 6.225, 1.16, 15.06, 0, 0, 0, false);
  // felpudos y reflectores
  b.add('mate:#4b443d', box(.5, .014, .8, .006), 5.8, .008, 14.2, 0, 0, 0, false); b.add('mate:#2f2f31', cyl(.42, .014, .42, 40), 5.0, .008, 17.4, 0, 0, 0, false);
});
F('casafrente', 'Portones y reja del garaje', b => {
  const x0 = 2.95, x1 = 8.2, z = -.08; for (let i = 0; i <= 5; i++) b.add(N, box(.07, 2.35, .07, .003), x0 + (x1 - x0) * i / 5, 1.17, z); for (const y of [.06, .95, 1.6, 2.32]) b.add(N, box(x1 - x0, .06, .05, .003), (x0 + x1) / 2, y, z); for (let x = x0 + .1; x < x1; x += .12) barra(b, N, [x, .06, z], [x, 2.32, z], .007, 6); b.add(N, box(x1 - x0, .85, .012, .001), (x0 + x1) / 2, .5, z + .01);
  // reja del ventanal del living
  for (let x = 4.42; x < 6.1; x += .17) barra(b, N, [x, .9, 3.24], [x, 2.2, 3.24], .007, 6); for (const y of [1.0, 1.55, 2.1]) b.add(N, box(1.72, .025, .012, 0), 5.225, y, 3.24, 0, 0, 0, false);
  // vitral de colores en el vidrio
  const K = ['#9fd24a', '#e8c98a', '#7ab648', '#e39a9a', '#c9e08a']; for (let i = 0; i < 5; i++) b.add('acrilico:' + K[i], cyl(.16 + (i % 2) * .05, .004, .16 + (i % 2) * .05, 26), 4.62 + i * .3, 1.1 + (i % 2) * .16, 3.32, PI2, 0, 0, false);
});
// ---------- planta
const rect = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], P = c => ({ c }), W = (t, c = '#ffffff') => ({ t, c });
export function miCasa() {
  const gris = P('#e1e7ec'), ter = W('terracota'), bei = W('ladbeige'), rooms = [
    { name: 'Living comedor', poly: rect(2.85, 3.45, 6.35, 9.9), h: H, floor: 'cerarojo', wall: gris, zoc: '' },
    { name: 'Estudio', poly: rect(0, 4.8, 1.8, 8.75), h: 2.6, floor: 'cerarojo', wall: P('#e6e3dd') },
    { name: 'Pasillo de los cuartos', corto: 'Pasillo', c: [1.2, 9.4], poly: [[0, 8.9], [1.95, 8.9], [1.95, 4.75], [2.7, 4.75], [2.7, 9.9], [0, 9.9]], h: 2.6, floor: 'cerarojo', wall: gris, zoc: '' },
    { name: 'Dormitorio de adelante', corto: 'Dormitorio', poly: rect(0, .6, 2.7, 4.6), h: 2.6, floor: 'cerarojo', wall: P('#e6e3dd') },
    { name: 'Baño', poly: rect(0, 10.05, 2.25, 11.55), h: 2.5, floor: 'cemento', floorTint: '#d9c79c', wall: W('azulejob'), walls: { 3: W('mosaicom') }, zoc: '' },
    { name: 'Lavadero', poly: rect(0, 11.7, 2.25, 13.3), h: 2.6, floor: 'lajas', wall: P('#e9e4da') },
    { name: 'Cocina', poly: rect(2.4, 10.05, 6.35, 13.3), h: 2.95, floor: 'brecha', wall: W('azulejob'), walls: { 3: W('listones') }, zoc: '' },
    { name: 'Garaje', poly: rect(2.85, 0, 8.3, 3.3), h: 2.55, cielo: '#cdb79a', floor: 'lajas', wall: W('ladrojo', '#d9a08c') },
    { name: 'Pasillo lateral', poly: rect(6.5, 3.45, 8.3, 13.0), h: 2.6, floor: 'lajas', wall: P('#e7dfd0') },
    { name: 'Paso con heladeras', corto: 'Paso', poly: rect(6.3, 13.15, 8.3, 16.0), h: 2.5, floor: 'porcelanato', wall: P('#e9e4da') },
    { name: 'Mi pieza', poly: rect(5.6, 16.15, 8.3, 20.2), h: 2.6, floor: 'cerarojo', wall: P('#e8ddd2') },
    { name: 'Patio techado', c: [2.7, 17.8], poly: [[0, 13.45], [6.15, 13.45], [6.15, 16.1], [5.45, 16.1], [5.45, 20.35], [8.3, 20.35], [8.3, 22.2], [0, 22.2]], h: 3.05, cielo: '#5d6368', floor: 'lajas', wall: bei, walls: { 0: ter, 1: ter, 2: ter, 3: ter, 4: ter }, zoc: '#6d655f' },
  ];
  const d = (a, b, o = {}) => ({ type: 'door', a, b, h: 2.05, color: '#f1f0ec', ...o }), v = (a, b, sill, h, o = {}) => ({ type: 'window', a, b, sill, h, ...o }), aire = (a, b, sill, h) => ({ type: 'window', a, b, sill, h, aire: 1 });
  const openings = [
    d([2.98, 3.375], [3.82, 3.375], { color: '#a8602c', lisa: true, open: 0 }), v([4.35, 3.375], [6.1, 3.375], .95, 1.25, { panes: 2 }), v([6.425, 7.75], [6.425, 9.25], 1.05, 1.25, { panes: 2 }),
    { type: 'pass', a: [2.775, 8.96], b: [2.775, 9.74], h: 2.1 }, { type: 'pass', a: [2.96, 9.975], b: [3.79, 9.975], h: 2.1 }, { type: 'pass', a: [6.6, 3.375], b: [8.2, 3.375], h: 2.4 },
    d([.95, 8.825], [1.7, 8.825], { open: 80 }), d([2.0, 4.675], [2.66, 4.675], { open: 75 }), d([1.42, 9.975], [2.17, 9.975], { open: 80 }),
    v([.6, .5], [2.1, .5], 1.0, 1.15, { panes: 2 }), v([-.1, 5.5], [-.1, 7.0], 1.05, 1.15, { panes: 2 }),
    d([2.55, 13.375], [3.35, 13.375], { color: '#b0702f', open: -85 }), v([4.3, 13.375], [5.6, 13.375], 1.1, 1.05, { panes: 2 }), d([1.15, 13.375], [1.95, 13.375], { color: '#eeeeec', open: 85 }),
    aire([2.95, -.08], [8.2, -.08], 0, 2.35), d([6.9, 13.075], [7.7, 13.075], { color: '#1c1d1f', lisa: true, open: 80 }), d([6.225, 13.68], [6.225, 14.5], { color: '#1c1d1f', lisa: true, open: 82, h: 2.15 }), aire([6.225, 14.84], [6.225, 15.93], .08, 2.15),
    d([5.525, 17.05], [5.525, 17.85], { color: '#a8602c', lisa: true, open: -80 }), v([5.525, 18.42], [5.525, 19.28], 1.1, 1.05, { panes: 2 }), aire([.05, 22.3], [8.25, 22.3], 2.2, .7), aire([-.1, 13.5], [-.1, 22.15], 2.2, .7),
  ];
  let n = 0; const I = (id, x, z, r = 0, o = {}) => ({ uid: 'c' + n++, id, x, y: 0, z, r, ...o }), L = (id, x, y, z, o = {}) => I(id, x, z, 0, { y, ...o });
  const items = ['casaliving', 'casacocina', 'casabanio', 'casapatio', 'casafrente'].map(id => ({ uid: 'f-' + id, id, x: 0, y: 0, z: 0, r: 0, lock: true })).concat([
    // living: pared del televisor, hogar, comedor y gimnasio
    I('garganta', 4.6, 6.675, 0, { y: H, w: 3.5, h: 6.45, on: true }), I('repisatv', 6.325, 5.1, -90, { y: .5 }), I('tvgrande', 6.325, 5.05, -90, { y: 1.05 }), I('parlantetorre', 6.18, 6.33, -90), I('subwoofer', 6.12, 5.75, -90), I('chimenea', 6.1, 7.05, -90), I('parachispas', 5.62, 7.05, -90), I('cuadroazul', 6.324, 7.05, -90, { y: 1.3 }), I('cortinarollerblack', 6.344, 8.5, -90, { y: .9, w: 1.62, h: 1.55 }), I('cortinarollerblack', 5.22, 3.456, 0, { y: .82, w: 1.86, h: 1.55 }),
    I('cintacorrer', 5.35, 4.35, 90), I('torchere', 6.1, 3.72), I('mesachapas', 4.75, 5.35, 90), I('sofacapitone', 3.36, 5.5, 90), I('cuadropropio', 2.876, 5.6, 90, { y: 1.06, w: 1.15, h: 1.5 }), I('vibradora', 5.45, 6.35, -110), I('bancopesas', 4.95, 7.65, 80), I('mesavidrio', 5.2, 9.05), I('sillaazul', 4.75, 8.42, 0), I('sillaazul', 5.4, 8.42, 5), I('sillaazul', 4.2, 9.0, 90), I('sillaazul', 5.2, 9.62, 180), I('remadora', 3.5, 8.2, 172), I('cuadroamapolas', 4.85, 9.874, 180, { y: 1.35 }), I('pajaros', 5.95, 9.874, 180, { y: 1.75 }), I('airesplit', 4.95, 9.89, 180, { y: 2.08 }), I('arco', 6.0, 9.35, -130), I('espejopieapoyado', 6.0, 9.86, 180, { w: .5, h: 1.6, borde: 'laca:#f3f1ec' }), I('monstera', 5.55, 9.1, 0, { y: .75, s: [.38, .38, .38], mount: 'top' }), I('jarronalto', 4.02, 9.7),
    // estudio
    I('mueblebajo', .26, 6.25, 90), I('tvmesa', .3, 6.3, 90, { y: .885 }), I('rackfilamentos', 1.12, 4.96, 0), I('estanteblanco', .32, 4.804, 0, { y: 1.75, w: 1 }), I('escritorio', 1.44, 7.0, -90, { c: '#2a2a2b' }), I('oficina', .95, 7.0, 90, { c: '#1f2022' }), I('notebook', 1.46, 7.0, -90, { y: .75 }), I('cuadrorama', 1.796, 6.95, -90, { y: 1.35 }), I('reloj', .55, 4.804, 0, { y: 2.12 }), I('plafon', .9, 6.8, 0, { y: 2.6 }),
    I('plafon', 1.35, 9.4, 0, { y: 2.6 }), I('plafon', 1.35, 2.6, 0, { y: 2.6 }), I('cama2', 1.35, 3.5, 180, { c: '#4a4f58' }),
    // baño y lavadero
    I('inodoro', 1.92, 10.42, 0), I('plafon', 1.2, 10.8, 0, { y: 2.5 }), I('placardmetal', .3, 12.5, 90, { s: [1.2, 1.1, 1] }), I('termotanque', 1.0, 11.98), I('lavarropas', 1.72, 12.02), I('plafon', 1.1, 12.5, 0, { y: 2.6 }),
    // cocina
    I('mesapartitura', 5.0, 12.55), I('sillacurva', 4.75, 11.95, 0), I('sillacurva', 5.35, 11.95, 0), I('sillacurva', 4.15, 12.55, 90), I('heladeradoble', 4.33, 10.42, 0), I('tv', 2.404, 11.55, 90, { y: 1.35, s: [.8, .8, 1] }), I('repisatv', 2.402, 11.5, 90, { y: .92, w: 1.3 }), I('mesitatallada', 2.64, 12.25, 90), I('cortinapana', 4.95, 13.29, 180, { y: .02, w: 1.6, h: 2.35, c: '#7a6f9e' }), I('plafon', 4.2, 11.5, 0, { y: 2.95, c: '#ffe3b0' }),
    // paso, garaje y pasillo
    I('heladeradoble', 7.94, 14.05, -90), I('heladeradoble', 7.94, 14.8, -90), I('plafon', 7.2, 14.6, 0, { y: 2.5 }), I('tiraled', 5.5, 1.7, 0, { y: 2.55 }), I('plafon', 7.4, 8.2, 0, { y: 2.6 }),
    // patio
    I('mesaplegable', 2.9, 16.4, 90), I('licuadora', 2.9, 16.05, 0, { y: .76 }), I('monstera', 2.9, 16.75, 0, { y: .76, s: [.3, .3, .3], mount: 'top', c: '#24364f' }), I('hbancojardin', 3.75, 16.5, -90, { c: '#5a231d' }), I('tejas', 2.0, 16.5, 90), I('estufahongo', 1.9, 18.2), I('fundaparrilla', 3.0, 18.9, 20), I('fundaparrilla', .75, 19.4, 60), I('placardmetal', .25, 17.55, 90), I('placardmetal', .25, 16.6, 90), I('farolglobo', .9, 15.6), I('tendedero', 1.0, 14.5, 90), I('pelotagym', 4.5, 21.8), I('escaleraaluminio', 2.4, 22.13, 180), I('hbanco', 5.4, 21.95, 180, { s: [.7, 1, 1] }), I('ficus', 5.1, 19.35, 0, { s: [.6, .55, .6], c: '#8a4530' }), I('sansevieria', 5.85, 15.75, 0, { c: '#8a4530' }), I('estatua', 5.85, 15.25, -90), I('tacho', 2.1, 13.68), I('cuadropropio', .03, 14.8, 90, { y: -9 }),
    I('guirnalda', 2.7, 15.2, 0, { y: 2.9, w: 5.2, on: true }), I('guirnalda', 2.7, 17.4, 0, { y: 2.9, w: 5.2, on: true }), I('guirnalda', 2.7, 19.6, 0, { y: 2.9, w: 5.2, on: true }), I('tiraled', 2.7, 14.3, 0, { y: 2.98, w: 4.6 }), I('tiraled', 2.7, 18.5, 0, { y: 2.98, w: 4.6 }),
    // mi pieza
    I('escritoriou', 7.88, 18.3, -90, { c: '#8a3f22' }), I('sillaauto', 7.1, 18.3, 90), I('monitorbrillo', 8.0, 18.05, -90, { y: .76 }), I('monitorbarra', 8.0, 18.75, -90, { y: .76 }), I('padgrande', 7.72, 18.25, -90, { y: .76 }), I('tecladorgb', 7.72, 18.15, -90, { y: .765 }), I('mouseblanco', 7.72, 18.6, -90, { y: .765 }), I('placardoscuro', 6.4, 19.9, 180, { c: '#b9aa9a' }), I('cama1', 6.3, 16.72, 90, { c: '#5a6068' }), I('plafon', 6.9, 18.2, 0, { y: 2.6 }),
  ].filter(i => i.y > -5));
  const sec = (nm, r, eye, f = [], o = {}) => ({ n: nm, rooms: r, fijos: f, eye, view: 24, ...o });
  return { id: 'casa', name: 'Mi casa', hour: 20.5, t: 0, spec: { casa: 1, geo: { lat: -34.7, lon: -58.4, tz: -3 }, expo: .74, expoN: .42, height: H, north: 32, view: 24, frame: '#e9eaea', vista: 'cielo', eye: [3.5, 4.0, 215, -8, 0], rooms, openings, main: [0, 6, 11], sections: [{ n: 'Casa completa' }, sec('Living comedor', [0], [3.35, 3.9, 212, -8, 0], ['casaliving']), sec('Estudio', [1], [1.3, 8.4, 20, -8, 0]), sec('Pasillo de los cuartos', [2], [1.0, 9.4, -90, -4, 0], ['casaliving']), sec('Dormitorio de adelante', [3], [2.3, 1.0, 150, -10, 0]), sec('Baño', [4], [2.0, 10.6, 90, -10, 0], ['casabanio']), sec('Cocina', [6], [2.8, 10.6, 235, -8, 0], ['casacocina']), sec('Lavadero', [5], [1.6, 13.0, 30, -8, 0]), sec('Garaje y pasillo', [7, 8], [3.4, .6, 230, -6, 0], ['casafrente']), sec('Paso con heladeras', [9], [6.75, 15.7, 35, -6, 0]), sec('Patio techado', [11], [3.0, 13.9, 170, -4, 0], ['casapatio']), sec('Mi pieza', [10], [5.95, 17.6, -100, -8, 0])] }, items };
}
export const casaAlDia = p => p && p.spec && p.spec.casa ? p : null;
