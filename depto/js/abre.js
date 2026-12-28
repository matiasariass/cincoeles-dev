// Todo lo que en la casa real se abre, acá se abre: puertas, tapas, cajones y hojas corredizas de muebles y aparatos.
import { D, hueco } from './catalog.js';
import { box, cyl } from './mats.js';
const PI = Math.PI, P2 = PI / 2, NG = 'plastico:#121316';
// toma piezas ya modeladas (por número de orden o por condición) y las pasa a una parte móvil con su eje
function mueve(id, grupos, extra) {
  const d = D.find(x => x.id === id); if (!d || d._abre) return; d._abre = 1; const orig = d.build;
  d.build = (b, it) => { let n = -1; const L = grupos.map(() => []), p = new Proxy(b, { get: (t, k) => k === 'add' ? (...a) => { n++; const i = grupos.findIndex(g => typeof g.q === 'function' ? g.q(n, typeof a[0] === 'string' ? a[0] : '', a) : g.q.includes(n)); if (i < 0) t.add(...a); else if (!grupos[i].saca) L[i].push(a); return p; } : typeof t[k] === 'function' ? t[k].bind(t) : t[k], set: (t, k, v) => { t[k] = v; return true; } }); orig(p, it); grupos.forEach((g, i) => { if (g.saca || !L[i].length) return; const m = typeof g.m === 'function' ? g.m(b, it, L[i]) : g.m; if (!m) return; b.movil(m, B => { for (const [k, q, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0] of L[i]) B.add(k, q, x - m.p[0], y - m.p[1], z - m.p[2], rx, ry, rz, false); g.mas && g.mas(B); }); }); extra && extra(b, it); };
}
const tapa = (id, n, p, m, max = 1.5, o = {}) => ({ id, n, tipo: 'tapa', p, m, max, ...o }), puerta = (id, n, p, s, m, max = 1.7, o = {}) => ({ id, n, tipo: 'puerta', p, s, m, max, ...o }), cajon = (id, n, p, m, max, o = {}) => ({ id, n, tipo: 'cajon', p, m, max, ...o }), corre = (id, n, p, m, lo, hi, o = {}) => ({ id, n, tipo: 'corre', p, m, lo, hi, ...o });
const cajoncito = (w, h, d, k = 'laca:#ece6da') => B => { for (const s of [-1, 1]) B.add(k, box(.01, h, d, 0), s * (w / 2 - .01), 0, -d / 2, 0, 0, 0, false); B.add(k, box(w - .02, .008, d, 0), 0, -h / 2 + .01, -d / 2, 0, 0, 0, false); B.add(k, box(w - .02, h, .01, 0), 0, 0, -d, 0, 0, 0, false); };
const rango = (a, z) => Array.from({ length: z - a + 1 }, (_, i) => a + i);
// living
mueve('bodeguita', [{ q: [1, 17], m: puerta('p', 'Puerta de la cava', [-.2, .07, .216], -1, [.4, .4, .03]) }]);
mueve('impresora', [{ q: [1], m: tapa('t', 'Tapa de la impresora', [0, .14, -.165], [0, .02, .3], 1.2) }]);
mueve('cajanegra', [{ q: [1, 2], m: tapa('t', 'Tapa de la cajita', [0, .074, -.066], [0, .02, .13], 1.7, { r: .06 }) }]);
mueve('latagalletitas', [], null);
mueve('notebook', [{ q: [2, 3], m: tapa('t', 'Tapa de la notebook', [0, .015, -.09], [0, .19, -.02], -1.82, { r: .08 }) }]);
// oficina
mueve('cajoneraroja', rango(0, 3).map(i => ({ q: [2 + 2 * i, 3 + 2 * i], m: cajon('c' + i, 'Cajón', [0, .1 + i * .16, .226], [0, 0, .03], .3), mas: cajoncito(.42, .11, .34) })));
mueve('escritorio', [{ q: [1, 2], m: cajon('c', 'Cajón del escritorio', [.42, .65, 0], [0, 0, .28], .34) }]);
mueve('gabinetepc', [{ q: (n, k) => k === 'acrilico:#aebcc2', m: puerta('v', 'Vidrio del gabinete', [-.107, .08, -.215], -1, [0, .25, .4], 1.5) }]);
mueve('tachorojo', [{ q: [2, 3], m: tapa('t', 'Tapa del tacho', [0, .475, -.125], [0, .08, .16], 1.25) }]);
mueve('cortinahojas', [{ q: [0], m: (b, it) => corre('h', 'Cortina', [0, 0, 0], [0, 1.1, .06], -(it.w || .6) * .8, 0, { r: .14 }) }]);
// dormitorio
mueve('placardluna', [{ q: [0], saca: 1 }, { q: [7], m: corre('i', 'Hoja corrediza', [-.41, 0, 0], [.33, 1.05, .28], 0, .8) }, { q: [9], m: corre('d', 'Hoja corrediza', [.41, 0, 0], [-.33, 1.05, .29], -.8, 0) }], b => { hueco(b, 'laca:#e9e4e0', 1.65, 2.5, .5, 0, .02, -.03, { est: [1.95], div: [0] }); b.add('cromo', cyl(.012, 1.6, .012, 14), 0, 1.86, -.03, 0, 0, P2, false); const C = ['#2b3550', '#7a2f3a', '#e8e2d6', '#4a5a3a', '#1c1d21', '#c9a27a', '#5a6f8a', '#8a8078']; for (let i = 0; i < 16; i++) { const x = -.74 + i * .095 + (i > 7 ? .06 : 0), h = .75 + (i * 7 % 5) * .09; b.add('algodon:' + C[i % 8], box(.055, h, .34, .02), x, 1.8 - h / 2, -.05, 0, 0, 0, false); } for (let i = 0; i < 6; i++) b.add('algodon:' + C[(i * 3 + 2) % 8], box(.3, .1, .32, .03), -.56 + (i % 3) * .38 + (i % 3 > 1 ? .12 : 0), .09 + (i / 3 | 0) * .11, -.05, 0, 0, 0, false); for (let i = 0; i < 4; i++) b.add('papel:' + ['#b98d5c', '#8fa9b8', '#d9d2c4', '#a35a4a'][i], box(.32, .24, .36, .006), -.6 + i * .4, 2.11, -.05, 0, 0, 0, false); });
// baño y lavadero
mueve('inodoro', [{ q: [2], m: tapa('t', 'Tapa del inodoro', [0, .4, -.17], [0, .04, .42], 1.5) }], b => { b.add('ceramica:#cfd6d6', cyl(.12, .002, .12, 30).scale(1, 1, 1.3), 0, .4015, .07, 0, 0, 0, false); });
mueve('lavarropas', [{ q: [1, 2], m: puerta('p', 'Puerta del lavarropas', [-.18, .4, .272], -1, [.34, 0, .03], 1.9) }], b => { b.add(NG, cyl(.145, .004, .145, 36), 0, .4, .2715, P2, 0, 0, false); b.add('acero:#6a6e72', cyl(.12, .003, .12, 32), 0, .4, .274, P2, 0, 0, false); });
mueve('cajoneratransparente', rango(0, 4).map(i => ({ q: rango(4 + 7 * i, 9 + 7 * i), m: cajon('c' + i, 'Cajón transparente', [0, .12 + i * .212, .2], [0, .01, .01], .28) })));
mueve('tacho', [{ q: [1, 2], m: tapa('t', 'Tapa del tacho', [0, .56, -.14], [0, .08, .27], 1.2) }], b => { b.add(NG, box(.29, .004, .23, .03), 0, .582, 0, 0, 0, 0, false); });
// cocina
const comida = (b, w, L) => { const K = ['#c43a2a', '#e8c23a', '#4f8a4a', '#f3f0e8', '#7a4a2a', '#e2772a', '#8fb0c4', '#d9d5c8']; L.forEach((y, j) => { for (let i = 0; i < 5; i++) { const x = -w / 2 + .07 + i * (w - .14) / 4, h = .07 + ((i * 5 + j * 3) % 4) * .035; (i + j) % 3 ? b.add('plastico:' + K[(i * 3 + j) % 8], cyl(.032, h, .034, 14), x, y + h / 2, .06, 0, 0, 0, false) : b.add('papel:' + K[(i + j * 2) % 8], box(.09, h, .16, .006), x, y + h / 2, .02, 0, 0, 0, false); } }); };
mueve('heladeraside', [{ q: [0], saca: 1 }], b => { hueco(b, 'plastico:#eef0f1', .89, 1.72, .6, 0, .05, -.03, { est: [.32, .66, 1.0, 1.34], div: [0] }); for (const q of [-1, 1]) b.add('plastico:#4a4d51', box(.004, 1.74, .6, 0), q * .447, .91, -.03, 0, 0, 0, false); b.add('plastico:#4a4d51', box(.9, .004, .6, 0), 0, 1.775, -.03, 0, 0, 0, false); }); { const d = D.find(x => x.id === 'heladeraside'); if (d) { const o = d.build; d.build = (b, it) => { o(b, it); for (const s of [-1, 1]) { const c = { add: (k, g, x, y, z) => b.add(k, g, x + s * .222, y, z, 0, 0, 0, false) }; comida(c, .4, [.09, .39, .73, 1.07, 1.41]); } }; } }
mueve('heladeradoble', [{ q: [0], saca: 1 }], b => { hueco(b, 'plastico:#eef0f1', .69, 1.74, .58, 0, .03, -.03, { est: [.36, .71, 1.05, 1.4] }); comida(b, .62, [.07, .41, .76, 1.1, 1.45]); });
mueve('mesitatallada', [{ q: [8], m: cajon('c', 'Cajón de la mesita', [0, .545, .17], [0, 0, .03], .22), mas: B => { cajoncito(.28, .06, .26, 'terciado:#a8602c')(B); B.add('laton', cyl(.01, .02, .012, 14), 0, 0, .02, P2, 0, 0, false); } }]);
mueve('microondas', [{ q: [3, 4], m: puerta('p', 'Puerta del microondas', [-.255, .03, .374], -1, [.38, .15, .03], 1.7) }], b => { b.add(NG, box(.36, .24, .004, 0), -.07, .176, .3715, 0, 0, 0, false); b.add('vidrio:#cfd8da', cyl(.13, .006, .13, 30), -.07, .08, .24, 0, 0, 0, false); });
mueve('tostadora', [{ q: [2, 3], m: tapa('t', 'Tapa de la tostadora', [0, .194, -.08], [0, .01, .16], 1.5) }], b => { for (const z of [-.03, .03]) b.add(NG, box(.25, .002, .026, 0), 0, .1955, z, 0, 0, 0, false); });
mueve('capsulera', [{ q: [4], m: tapa('t', 'Palanca de la cafetera', [0, .258, -.01], [0, .01, .06], 1.4, { r: .06 }) }]);
mueve('freidora', [{ q: [1, 2], m: cajon('c', 'Canasto de la freidora', [0, .1, .135], [0, .01, .07], .17), mas: cajoncito(.2, .12, .2, NG) }]);
// taller
for (const id of ['impresoracerrada', 'impresoraluz']) mueve(id, [{ q: (n, k) => k === 'acrilico:#30343a' || k === 'acero', m: puerta('p', 'Puerta de la impresora 3D', [-.167, .07, .182], -1, [.32, .19, .02], 1.8) }]);
mueve('conservadora', [{ q: [1], m: tapa('t', 'Tapa de la conservadora', [0, .236, -.135], [0, .03, .27], 1.5) }], b => { b.add('plastico:#f3f1ec', box(.33, .003, .21, .02), 0, .2405, 0, 0, 0, 0, false); b.add('vidrio:#cfe6ee', box(.32, .003, .2, .02), 0, .2425, 0, 0, 0, 0, false); });
mueve('cajaroja', [{ q: [1, 2], m: tapa('t', 'Tapa de la caja', [0, .162, -.105], [0, .06, .2], 1.6) }], b => { b.add(NG, box(.43, .003, .19, 0), 0, .1605, 0, 0, 0, 0, false); for (let i = 0; i < 5; i++) b.add(['acero:#b9bcbf', 'plastico:#e2b22c', 'acero:#8f9498'][i % 3], cyl(.009, .3 - i * .03, .011, 8), .02 * (i - 2), .168, -.06 + i * .03, 0, 0, P2, false); });
mueve('estanteriataller', rango(0, 15).map(i => { const f = i / 4 | 0, j = i % 4; return { q: [4 + f * 5 + 1 + j], m: cajon('c' + i, 'Cajón de herramientas', [-.32 + j * .213, .17 + f * .45, .01], [0, 0, .14], .22) }; }));
