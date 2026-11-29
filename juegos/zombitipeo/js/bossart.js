// Jefes gigantes humanoides: rig de cápsulas con sombreado por píxel y caminata pesada (se dibujan al cargar)
const BOSSART = (function(){
// Jefes humanoides (propuestas): rig de cápsulas con sombreado por píxel, mirando a la izquierda en 3/4
const SW = 78, SH = 112, OFF = 28;
const hx = h => [1,3,5].map(i => parseInt(h.slice(i, i+2), 16));
const toh = a => '#' + a.map(v => Math.max(0, Math.min(255, v|0)).toString(16).padStart(2, '0')).join('');
const mixc = (a, b, t) => toh(hx(a).map((v, i) => v + (hx(b)[i] - v)*t));
let seed = 1; const RND = () => (seed = (seed*16807) % 2147483647)/2147483647;
// lienzo de trabajo: buffer de colores
let BUF;
function newBuf(){ BUF = new Array(SW*SH).fill(null); }
const put = (x, y, c) => { x |= 0; y = (y|0) + OFF; if (x >= 0 && y >= 0 && x < SW && y < SH) BUF[y*SW + x] = c; };
const get = (x, y) => (y += OFF, x >= 0 && y >= 0 && x < SW && y < SH) ? BUF[y*SW + x] : null;
const rect = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(x + i, y + j, c); };
const LIGHT = [-.62, -.78];
// tono: 5 niveles (pixel art) + un poco de ruido para que parezca tela/piel real
let TA = [0, 0]; const hsh = (x, y) => { let h = (x*374761393 + y*668265263) ^ 0x5bd1e995; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0)/4294967296; };
function tone(base, b, x, y){ const n = ((x === undefined ? RND() : hsh(Math.round(x - TA[0]), Math.round(y - TA[1]))) - .5)*.08; b = Math.max(0, Math.min(1, b + n)); const lv = Math.round(b*5)/5;
  if (lv < .5) return mixc(base, '#0c0a10', (.5 - lv)*1.15); return mixc(base, '#fff6e6', (lv - .5)*.55); }
// cápsula sombreada (miembros, torso, cuello): sin cortes en las uniones porque se superponen
function cap(ax, ay, bx, by, ra, rb, col, o = {}){ TA = [Math.round(ax), Math.round(ay)]; const minx = Math.floor(Math.min(ax - ra, bx - rb)) - 1, maxx = Math.ceil(Math.max(ax + ra, bx + rb)) + 1, miny = Math.floor(Math.min(ay - ra, by - rb)) - 1, maxy = Math.ceil(Math.max(ay + ra, by + rb)) + 1;
  const dx = bx - ax, dy = by - ay, L2 = dx*dx + dy*dy || 1;
  for (let y = miny; y <= maxy; y++) for (let x = minx; x <= maxx; x++){ const px = x + .5, py = y + .5; let t = ((px - ax)*dx + (py - ay)*dy)/L2; t = Math.max(0, Math.min(1, t)); const cx = ax + dx*t, cy = ay + dy*t, r = ra + (rb - ra)*t, ox = px - cx, oy = py - cy, d = Math.hypot(ox, oy);
    if (d > r) continue; const nz = Math.sqrt(Math.max(0, 1 - (d/r)**2)), nx = ox/r, ny = oy/r; let b = .42 + .5*(-(nx*LIGHT[0] + ny*LIGHT[1]))*.9 + .25*nz - (o.dark || 0); if (o.flat) b = .5 - (o.dark || 0);
    put(x, y, tone(col, b, x, y)); } }
function ell(cx, cy, rx, ry, col, o = {}){ TA = [Math.round(cx), Math.round(cy)]; for (let y = Math.floor(cy - ry) - 1; y <= cy + ry + 1; y++) for (let x = Math.floor(cx - rx) - 1; x <= cx + rx + 1; x++){ const nx = (x + .5 - cx)/rx, ny = (y + .5 - cy)/ry, d = nx*nx + ny*ny; if (d > 1) continue;
  const nz = Math.sqrt(1 - d); let b = .42 + .45*(-(nx*LIGHT[0] + ny*LIGHT[1])) + .25*nz - (o.dark || 0); put(x, y, tone(col, b, x, y)); } }
// polígono relleno y sombreado de izquierda (luz) a derecha
function poly(pts, col, o = {}){ TA = [Math.round(pts[0][0]), Math.round(pts[0][1])]; const ys = pts.map(p => p[1]), y0 = Math.floor(Math.min(...ys)), y1 = Math.ceil(Math.max(...ys)); const xs = pts.map(p => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs);
  for (let y = y0; y <= y1; y++){ const py = y + .5, cuts = []; for (let i = 0; i < pts.length; i++){ const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length]; if ((ay <= py && by > py) || (by <= py && ay > py)) cuts.push(ax + (py - ay)/(by - ay)*(bx - ax)); }
    cuts.sort((a, b) => a - b); for (let k = 0; k + 1 < cuts.length; k += 2) for (let x = Math.round(cuts[k]); x < Math.round(cuts[k + 1]); x++){ const u = (x - x0)/Math.max(1, x1 - x0), v = (y - y0)/Math.max(1, y1 - y0); put(x, y, tone(col, (o.b ?? .72) - u*.38 - v*(o.v ?? .12) - (o.dark || 0), x, y)); } } }
function line(ax, ay, bx, by, col, w = 1){ const n = Math.ceil(Math.hypot(bx - ax, by - ay)*2); for (let i = 0; i <= n; i++){ const t = i/n; rect(Math.round(ax + (bx - ax)*t - (w - 1)/2), Math.round(ay + (by - ay)*t - (w - 1)/2), w, w, col); } }
function speck(x0, y0, w, h, cols, n){ for (let i = 0; i < n; i++){ const x = x0 + (RND()*w|0), y = y0 + (RND()*h|0); if (get(x, y)) put(x, y, cols[i % cols.length]); } }
function bloodOn(x0, y0, w, h, n){ for (let i = 0; i < n; i++){ const x = x0 + (RND()*w|0), y = y0 + (RND()*h|0); if (!get(x, y)) continue; const k = RND(); put(x, y, k < .5 ? '#7a1410' : k < .8 ? '#5a0c0a' : '#a8241a'); if (RND() < .5 && get(x, y + 1)) put(x, y + 1, '#5a0c0a'); } }
function drip(x, y, len){ for (let i = 0; i < len; i++) if (get(x, y + i)) put(x, y + i, i === len - 1 ? '#a8241a' : '#6a1010'); }
// contorno oscuro + sombra de piso
function finish(){ const o = BUF.slice(), g2 = (x, y) => (x >= 0 && y >= 0 && x < SW && y < SH) ? BUF[y*SW + x] : null; for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++){ if (BUF[y*SW + x]) continue; if (g2(x - 1, y) || g2(x + 1, y) || g2(x, y - 1) || g2(x, y + 1)) o[y*SW + x] = '#140e0c'; } BUF = o; }

// ---------- rig ----------
// pose: hang (brazos colgando), reach (estirados), hold (mano adelante sosteniendo algo), carry (mano trasera arriba al hombro)
function body(s){ const K = s.k || 1, pose = s.pose || 'hang', sx = s.sx || 0;
  const hipY = 49, shY = 27 + (s.hunch || 0), hipX = 30 + sx, shX = 27 + sx - (s.lean || 0);
  const skin = s.skin, sleeve = s.sleeve || s.shirt, sleeve2 = s.sleeveLow || sleeve, pants = s.pants, pantsLow = s.pantsLow || pants, boot = s.boot || '#2a2420', glove = s.glove || skin;
  const leg = (hx2, kx, ax, toe, dark) => { cap(hx2, hipY, kx, 62, 3.9*K, 3.1*K, pants, {dark}); cap(kx, 62, ax, 73, 3*K, 2.4*K, pantsLow, {dark});
    cap(ax, 70, ax, 74, 2.7*K, 2.9*K, boot, {dark}); poly([[ax + 3*K, 73],[ax + 3*K, 78],[toe - 1, 78],[toe - 1, 76.5],[ax - 2, 73]], boot, {b:.55 - dark, v:.3}); };
  const sh2 = [shX + 5*K, shY + 2], sh1 = [shX - 4*K, shY + 2];
  const arm = (sh, el, ha, dark, front) => { cap(sh[0], sh[1], el[0], el[1], 3*K, 2.5*K, sleeve, {dark}); cap(el[0], el[1], ha[0], ha[1], 2.5*K, 2*K, sleeve2, {dark}); ell(ha[0] + (front ? -.5 : 0), ha[1] + 1.2, 2.2*K, 2.6*K, glove, {dark}); put(ha[0] - 2*K, ha[1] + 3, mixc(glove, '#000', .4)); };
  const P = {hang:[[sh2[0] + 3, shY + 13],[sh2[0] + 1, shY + 22]], reach:[[sh2[0] - 4, shY + 9],[sh2[0] - 12, shY + 10]], carry:[[sh2[0] + 4, shY + 6],[sh2[0], shY - 3]], hold:[[sh2[0] + 2, shY + 12],[sh2[0] - 5, shY + 17]]};
  const F = {hang:[[sh1[0] - 3, shY + 12],[sh1[0] - 4, shY + 21]], reach:[[sh1[0] - 9, shY + 6],[sh1[0] - 18, shY + 5]], carry:[[sh1[0] - 3, shY + 12],[sh1[0] - 5, shY + 20]], hold:[[sh1[0] - 6, shY + 10],[sh1[0] - 13, shY + 13]]};
  const bp = s.backPose || pose, fp = s.frontPose || pose;
  s._h = {hipY, shY, hipX, shX, sh1, sh2, hb:P[bp][1], hf:F[fp][1], eb:P[bp][0], ef:F[fp][0], K};
  if (s.behind) s.behind(s._h);
  arm(sh2, P[bp][0], P[bp][1], .2, false);
  leg(hipX + 2*K, hipX + 6*K, hipX + 6*K, hipX - 1*K, .2);
  // torso: pecho ancho que baja a la cadera, levemente encorvado
  const tw = (s.tw || 7.4)*K, tb = (s.tb || 6.2)*K; cap(shX, shY + 3, hipX, hipY - 3, tw, tb, s.shirt); if (s.belly) ell(hipX - 4*K, hipY - 9, 7*K, 7*K, s.shirt);
  if (s.coat) s.coat(s._h);
  leg(hipX - 2*K, hipX - 7*K, hipX - 5*K, hipX - 12*K, 0);
  if (s.overLegs) s.overLegs(s._h);
  // cuello y cabeza
  const hd = s.head || {}; const hx2 = shX - 4 + (hd.dx || 0), hy = shY - 11 + (hd.dy || 0);
  cap(shX - 1, shY + 1, hx2 + 1, hy + 5, 3*K, 2.6*K, s.neck || skin);
  ell(hx2, hy, (hd.rx || 6.4)*(hd.k || 1), (hd.ry || 7.4)*(hd.k || 1), skin); cap(hx2 - 3, hy + 4, hx2 + 2, hy + 6, 3.4, 3.2, skin); // mandíbula
  s._h.hx = hx2; s._h.hy = hy;
  if (s.torsoDet) s.torsoDet(s._h);
  face(s, hx2, hy);
  if (s.headwear) s.headwear(s._h);
  arm(sh1, F[fp][0], F[fp][1], 0, true);
  if (s.front) s.front(s._h);
}
// cara de zombi en 3/4 a la izquierda: cuenca hundida con brillo, nariz comida, mandíbula con dientes
function face(s, x, y){ if (s.noFace) return; const f = s.faceT || {};
  const skin = s.skin, d1 = mixc(skin, '#000', .45), d2 = mixc(skin, '#000', .7);
  // cejas/frente y cuenca
  rect(x - 6, y - 2, 5, 1, d1); rect(x - 5, y - 1, 4, 3, d2); put(x - 4, y, f.eye || '#ff4a2a'); put(x - 3, y, f.eye2 || '#ffb08a'); put(x - 4, y + 1, '#7a1a10');
  rect(x + 0, y - 1, 2, 2, d2); put(x + 1, y - 1, f.eye || '#ff4a2a');
  // nariz
  put(x - 7, y + 2, d1); put(x - 7, y + 3, d2); put(x - 6, y + 3, d1);
  // boca: labios comidos, dientes
  if (s.growl){ rect(x - 8, y + 5, 7, 7, '#1a0606'); rect(x - 7, y + 6, 5, 5, '#3a0808'); for (let i = 0; i < 4; i++){ put(x - 8 + i*2, y + 5, '#e8dcb8'); put(x - 7 + i*2, y + 11, '#d8cca6'); } put(x - 5, y + 8, '#8a1a14'); put(x - 4, y + 9, '#a02018'); rect(x - 9, y + 4, 1, 1, '#1a0606'); bloodOn(x - 8, y + 9, 7, 6, 8); drip(x - 7, y + 12, 3); return; }
  rect(x - 7, y + 6, 6, 3, '#1a0606'); for (let i = 0; i < 3; i++) put(x - 6 + i*2, y + 6, '#e2d6b0'); put(x - 5, y + 8, '#d8cca6'); put(x - 3, y + 8, '#d8cca6'); put(x - 4, y + 7, '#8a1a14');
  if (!f.clean){ bloodOn(x - 7, y + 6, 6, 6, 6); drip(x - 6, y + 9, 3); }
  // piel podrida
  speck(x - 6, y - 6, 12, 14, [mixc(skin, '#000', .25), mixc(skin, '#6a7a3a', .3), mixc(skin, '#fff', .12)], 18);
  if (f.skull){ ell(x + 2, y - 3, 3, 3, '#d8ccac'); put(x + 2, y - 3, '#b8ab8a'); } }

// ---------- accesorios ----------
function boltRow(x0, y, n, step, c = '#c8c0a0'){ for (let i = 0; i < n; i++) put(x0 + i*step, y, c); }
function plate(x, y, w, h, col){ poly([[x, y],[x + w, y],[x + w - 1, y + h],[x + 1, y + h]], col, {b:.78}); rect(x, y, w, 1, mixc(col, '#fff', .35)); boltRow(x + 1, y + 2, Math.floor(w/3), 3); boltRow(x + 1, y + h - 2, Math.floor(w/3), 3); }
function stick(ax, ay, bx, by, c1, c2, w = 2){ line(ax, ay, bx, by, c1, w); line(ax, ay, bx, by + (w > 1 ? 0 : 0), c1, w); line(ax - .5, ay - .5, bx - .5, by - .5, c2, 1); }
function coatTail(h, col, len = 14, flare = 3){ const {hipX, hipY, K} = h; poly([[hipX - 8*K, hipY - 6],[hipX + 9*K, hipY - 6],[hipX + 10*K + flare, hipY + len],[hipX - 10*K - flare, hipY + len]], col, {b:.66}); }
function skirt(h, col, len = 22, flare = 7){ const {hipX, hipY, K} = h; poly([[hipX - 8*K, hipY - 8],[hipX + 8*K, hipY - 8],[hipX + 9*K + flare, hipY + len],[hipX - 10*K - flare, hipY + len]], col, {b:.7, v:.25}); for (let i = 0; i < 5; i++) line(hipX - 6 + i*4, hipY - 4, hipX - 10 + i*6, hipY + len - 1, mixc(col, '#000', .35)); }
function belt(h, col = '#2a2018', buckle = '#c8a040'){ const {hipX, hipY, K} = h; for (let x = hipX - 8*K; x < hipX + 8*K; x++) if (get(x | 0, hipY - 6)) { put(x, hipY - 6, col); put(x, hipY - 5, mixc(col, '#000', .3)); } rect(hipX - 7*K, hipY - 7, 3, 3, buckle); }
function tear(x, y, w, h, flesh = '#8a2a20'){ for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (get(x + i, y + j) && RND() < .8) put(x + i, y + j, RND() < .5 ? flesh : mixc(flesh, '#000', .3)); put(x + 1, y + 1, '#d8ccac'); }

// ====================== DISEÑOS ======================
const BOSS_OPTS = {
 topadora:[
  {n:'Coracero', k:1.15, skin:'#c9b090', shirt:'#9aa0a8', sleeve:'#3c5470', pants:'#a8acb0', pantsLow:'#9a9ea2', boot:'#1e1c1c', glove:'#c9b090', pose:'hang', frontPose:'hang', faceT:{skull:true},
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; rect(hipX - 9, hipY - 9, 18, 2, '#8a1a1a'); rect(hipX - 9, hipY - 7, 18, 1, '#e8e0d0'); boltRow(hipX - 8, hipY - 10, 6, 3, '#c8a040'); line(shX - 6, shY, shX - 2, shY + 14, '#c8a040'); line(shX + 2, shY, shX + 4, shY + 14, '#c8a040'); bloodOn(shX - 8, shY, 16, 18, 26); tear(shX - 2, shY + 8, 4, 4); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 4, 8, 5, '#2a2c30'); rect(hx - 9, hy - 1, 19, 2, '#1a1c20'); rect(hx - 10, hy - 1, 3, 1, '#3a3c40'); poly([[hx - 2, hy - 8],[hx + 4, hy - 8],[hx + 2, hy - 13],[hx, hy - 13]], '#c8a040'); line(hx + 1, hy - 13, hx + 1, hy - 18, '#2a2c30', 2); put(hx + 1, hy - 19, '#a01818'); put(hx + 2, hy - 18, '#d03020'); line(hx + 6, hy - 4, hx + 7, hy + 6, '#c8a040'); },
   front:h => { const {hf} = h; stick(hf[0] + 8, hf[1] - 10, hf[0] - 16, 77, '#3a3434', '#7a7272', 2); for (let i = 0; i < 4; i++) put(hf[0] + 4 - i*6, hf[1] - 5 + i*8, '#9a1a14'); poly([[hf[0] - 16, 75],[hf[0] - 20, 78],[hf[0] - 14, 78]], '#b8b8c0'); } },
  {n:'Ariete de chapa', k:1.25, skin:'#7a8a62', shirt:'#4a4e52', sleeve:'#4a4e52', pants:'#3a3e42', boot:'#181818', glove:'#2a2a2a', pose:'reach', belly:false,
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; plate(shX - 9, shY - 1, 18, 9, '#6a7078'); plate(hipX - 9, hipY - 14, 17, 8, '#5a6068'); bloodOn(shX - 8, shY, 16, 20, 14); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 3, 8, 6, '#5a6068'); rect(hx - 8, hy - 1, 6, 2, '#1a1a1a'); put(hx - 7, hy - 1, '#ff4a2a'); boltRow(hx - 4, hy - 7, 4, 3); },
   front:h => { const {hf} = h; plate(hf[0] - 9, hf[1] - 13, 7, 26, '#7a8088'); rect(hf[0] - 9, hf[1] - 13, 7, 2, '#c8a040'); for (let i = 0; i < 3; i++) rect(hf[0] - 8, hf[1] - 7 + i*7, 5, 1, '#3a3e42'); } },
  {n:'Pala mecánica', k:1.3, skin:'#8a9a6a', shirt:'#e8a020', sleeve:'#e8a020', sleeveLow:'#7a8a5a', pants:'#3a4a6a', boot:'#3a2a18', glove:'#8a9a6a', pose:'hold', belly:true,
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; rect(shX - 8, shY + 4, 16, 1, '#d8d8d0'); rect(shX - 8, shY + 10, 16, 1, '#d8d8d0'); bloodOn(shX - 8, shY, 18, 22, 22); tear(hipX - 6, hipY - 12, 5, 4, '#9a3a2a'); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 4, 8, 5, '#f0c020'); rect(hx - 9, hy - 1, 19, 2, '#c89a10'); rect(hx - 1, hy - 9, 3, 6, '#f8d850'); },
   front:h => { const {hf} = h; poly([[hf[0] - 6, hf[1] - 20],[hf[0] - 1, hf[1] - 18],[hf[0] - 1, hf[1] + 20],[hf[0] - 6, hf[1] + 24]], '#c8a020', {b:.8}); for (let i = 0; i < 6; i++) put(hf[0] - 4, hf[1] - 16 + i*7, '#3a2a10'); speck(hf[0] - 6, hf[1] - 20, 6, 44, ['#6a4a20', '#8a3a20'], 30); } },
  {n:'Caballero de vereda', k:1.15, skin:'#b8a888', shirt:'#8a9098', sleeve:'#7a8088', pants:'#7a8088', boot:'#4a4e52', glove:'#6a7078', pose:'hang', frontPose:'hold',
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; for (let y = shY; y < hipY - 4; y += 4) rect(shX - 8, y, 16, 1, '#5a6068'); rect(hipX - 2, shY + 2, 2, hipY - shY - 6, '#a01c1c'); bloodOn(shX - 8, shY, 16, 22, 18); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 1, 8, 8.5, '#8a9098'); rect(hx - 8, hy - 1, 10, 1, '#141414'); rect(hx - 8, hy + 2, 8, 1, '#141414'); put(hx - 6, hy, '#ff4a2a'); line(hx + 3, hy - 9, hx + 8, hy - 15, '#a01c1c', 2); line(hx + 5, hy - 9, hx + 10, hy - 13, '#d03020', 1); },
   front:h => { const {hf} = h; stick(hf[0] + 10, hf[1] - 6, hf[0] - 22, hf[1] + 2, '#5a3a20', '#8a6a40', 3); poly([[hf[0] - 22, hf[1] - 1],[hf[0] - 28, hf[1] + 2],[hf[0] - 22, hf[1] + 4]], '#c8ccd0'); } },
  {n:'Demoledor', k:1.3, skin:'#6a7a52', shirt:'#3a3632', sleeve:'#6a7a52', pants:'#2a2a30', boot:'#1a1612', glove:'#2a2420', pose:'carry', frontPose:'hang', belly:true,
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; poly([[shX - 8, shY - 1],[shX + 9, shY - 1],[hipX + 8, hipY - 6],[hipX - 8, hipY - 6]], '#4a3a2a', {b:.6}); rect(shX - 2, shY - 1, 2, hipY - shY - 4, '#2a2018'); bloodOn(shX - 8, shY, 18, 24, 30); tear(shX - 6, shY + 6, 4, 5); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 1, 7.5, 7.5, '#3a3e42'); rect(hx - 8, hy - 2, 7, 4, '#1c3a2a'); rect(hx - 7, hy - 1, 5, 2, '#2a6a4a'); put(hx - 6, hy - 1, '#8affb0'); },
   behind:h => { const {sh2} = h; stick(sh2[0] - 2, sh2[1] - 14, sh2[0] + 12, sh2[1] + 30, '#5a3a20', '#8a6a40', 3); rect(sh2[0] - 7, sh2[1] - 20, 11, 8, '#4a4e52'); rect(sh2[0] - 7, sh2[1] - 20, 11, 2, '#7a8088'); } },
 ],
 sirena:[
  {n:'Cantante de tango', skin:'#a8a890', shirt:'#8a1420', sleeve:'#a8a890', pants:'#8a1420', boot:'#1a1a1a', pose:'hold', frontPose:'hold', k:1.05, tw:7, tb:6,
   coat:h => skirt(h, '#8a1420', 24, 8), torsoDet:h => { const {shX, shY, hx, hy} = h; ell(hx + 1, hy + 9, 4.5, 3.5, '#b8a890'); speck(hx - 2, hy + 6, 7, 6, ['#6a3a5a', '#8a4a6a'], 12); bloodOn(shX - 7, shY, 14, 16, 14); },
   headwear:h => { const {hx, hy} = h; for (let i = 0; i < 14; i++) cap(hx + 2 + i*.3, hy - 6, hx + 7 + i*.5, hy + 8 + (i % 4)*3, 1.4, 1, '#1a1418'); ell(hx + 2, hy - 5, 7, 4, '#241a20'); ell(hx - 1, hy - 7, 2, 2, '#c81830'); },
   front:h => { const {hf} = h; line(hf[0] - 2, hf[1], hf[0] - 2, hf[1] + 30, '#2a2a2a', 1); ell(hf[0] - 2, hf[1] - 2, 2, 3, '#4a4a4a'); } },
  {n:'Cabeza de sirena', skin:'#8a9a7a', shirt:'#1a2a4a', sleeve:'#1a2a4a', pants:'#1a2a4a', boot:'#141414', pose:'hang', faceT:{},
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; rect(shX - 8, shY + 2, 3, 3, '#c8c8c8'); rect(hipX - 8, hipY - 7, 16, 2, '#141414'); bloodOn(shX - 8, shY, 16, 22, 16); },
   headwear:h => { const {hx, hy} = h; rect(hx - 4, hy - 13, 9, 6, '#2a2a2a'); ell(hx, hy - 15, 4, 3, '#2a5ad8'); ell(hx - 1, hy - 16, 2, 1.5, '#9ac0ff'); rect(hx - 4, hy - 9, 9, 2, '#c81818');  },
   front:h => { const {hx, hy} = h; ell(hx - 2, hy + 9, 5, 4, '#a8a890'); speck(hx - 6, hy + 6, 9, 7, ['#6a2a3a', '#4a5a8a'], 16); } },
  {n:'La locutora', skin:'#9aa080', shirt:'#c8c0a8', sleeve:'#c8c0a8', pants:'#3a3a48', boot:'#2a1a14', pose:'hold', frontPose:'carry',
   coat:h => skirt(h, '#3a3a48', 18, 4), torsoDet:h => { const {shX, shY} = h; rect(shX - 2, shY, 2, 14, '#8a1a1a'); bloodOn(shX - 8, shY, 16, 18, 14); },
   headwear:h => { const {hx, hy} = h; for (let i = 0; i < 10; i++) cap(hx + 3, hy - 4, hx + 5 + i*.3, hy + 6 + (i % 3)*2, 1.5, 1.2, '#a86a2a'); ell(hx + 2, hy - 5, 7, 4.5, '#b87a3a'); line(hx - 4, hy - 9, hx + 6, hy - 9, '#1a1a1a', 2); rect(hx + 5, hy - 2, 3, 5, '#2a2a2a'); line(hx + 5, hy + 2, hx - 6, hy + 5, '#2a2a2a'); rect(hx - 8, hy + 4, 3, 2, '#4a4a4a'); },
   front:h => { const {hf} = h; poly([[hf[0] + 2, hf[1] - 4],[hf[0] - 4, hf[1] - 8],[hf[0] - 14, hf[1] - 13],[hf[0] - 14, hf[1] + 5],[hf[0] - 4, hf[1] + 1]], '#d8d0b8', {b:.8}); rect(hf[0] - 15, hf[1] - 13, 2, 18, '#a8a088'); rect(hf[0], hf[1] - 3, 3, 6, '#2a2a2a'); } },
  {n:'La novia', skin:'#b0b4a0', shirt:'#e8e4da', sleeve:'#e8e4da', pants:'#e8e4da', boot:'#d8d4ca', pose:'reach',
   coat:h => skirt(h, '#e8e4da', 25, 10), torsoDet:h => { const {shX, shY, hx, hy, hipX, hipY} = h; ell(hx + 1, hy + 9, 4, 3, '#b8b4a0'); bloodOn(shX - 9, shY, 18, 40, 50); for (let i = 0; i < 4; i++) drip(hipX - 10 + i*6, hipY + 4, 6 + i*2); },
   headwear:h => { const {hx, hy} = h; poly([[hx - 2, hy - 8],[hx + 6, hy - 8],[hx + 14, hy + 22],[hx + 4, hy + 18]], '#f0eee8', {b:.85}); ell(hx + 1, hy - 6, 7, 4, '#2a2018'); rect(hx - 4, hy - 9, 8, 2, '#e8d8a0'); } },
  {n:'Sirena de fábrica', k:1.15, skin:'#7a8a6a', shirt:'#4a5a6a', sleeve:'#4a5a6a', pants:'#4a5a6a', boot:'#2a2a2a', glove:'#3a3a3a', pose:'hang', belly:true,
   torsoDet:h => { const {shX, shY, hipX} = h; for (let i = 0; i < 3; i++) ell(shX - 4 + i*5, shY + 6, 2.6, 2.6, '#c8c0a0'); for (let i = 0; i < 3; i++) put(shX - 4 + i*5, shY + 6, '#1a1a1a'); line(hipX + 6, shY - 2, hipX + 8, shY + 20, '#2a2a2a', 2); bloodOn(shX - 8, shY, 16, 22, 16); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 3, 7.5, 6, '#3a3a3a'); poly([[hx - 9, hy - 4],[hx - 2, hy - 7],[hx - 2, hy + 3],[hx - 9, hy + 1]], '#c8c0a0'); rect(hx - 10, hy - 4, 1, 6, '#1a1a1a'); for (let i = 0; i < 3; i++) put(hx - 13 - i*2, hy - 2 + i, '#ffd060'); } },
 ],
 ciruja:[
  {n:'Cartonero', skin:'#8a8a68', shirt:'#5a4a3a', sleeve:'#4a4a3a', pants:'#3a3a32', boot:'#2a2018', pose:'carry', frontPose:'hang', hunch:2, lean:2,
   behind:h => { const {sh2, shY} = h; ell(sh2[0] + 8, shY + 2, 13, 15, '#d8d0b8'); speck(sh2[0] - 4, shY - 12, 24, 28, ['#a89a78', '#c8bea0', '#8a7a58'], 120); line(sh2[0] - 2, shY - 12, sh2[0] + 18, shY + 14, '#8a7a58'); rect(sh2[0] + 2, shY - 6, 7, 5, '#b88a4a'); rect(sh2[0] + 10, shY + 6, 8, 6, '#c8a060'); },
   torsoDet:h => { const {shX, shY} = h; tear(shX - 6, shY + 6, 5, 5); bloodOn(shX - 8, shY, 16, 22, 14); speck(shX - 8, shY, 16, 22, ['#3a2a1a', '#6a5a40'], 30); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 4, 7.5, 4.5, '#3a4a6a'); rect(hx - 10, hy - 2, 8, 2, '#2a3a5a'); for (let i = 0; i < 8; i++) put(hx + 3 + i % 4, hy + 5 + (i >> 2), '#4a4038'); } },
  {n:'El del changuito', skin:'#7a8a62', shirt:'#6a5a4a', sleeve:'#5a6a4a', pants:'#4a4a3a', boot:'#3a2a1a', pose:'hold', hunch:2, sx:12,
   front:h => { const {hf} = h; const x = hf[0] - 19, y = hf[1] + 5; for (let i = 0; i < 7; i++) line(x, y + i*3, x + 18, y + i*3, '#8a9098'); for (let i = 0; i < 7; i++) line(x + i*3, y, x + i*3, y + 18, '#8a9098'); line(x + 18, y, hf[0], hf[1], '#6a7078', 2); ell(x + 3, y + 22, 2, 2, '#1a1a1a'); ell(x + 16, y + 22, 2, 2, '#1a1a1a');
     for (let i = 0; i < 9; i++){ const bx = x + 1 + (i*4) % 17, by = y - 6 + (i % 3)*3; rect(bx, by, 3, 4, ['#3a6a3a', '#c8b060', '#6a3a2a', '#4a6a8a'][i % 4]); } },
   torsoDet:h => { const {shX, shY} = h; bloodOn(shX - 8, shY, 16, 22, 14); speck(shX - 8, shY, 16, 22, ['#3a2a1a', '#7a6a50'], 40); },
   headwear:h => { const {hx, hy} = h; for (let i = 0; i < 16; i++) cap(hx + 1 + (i % 5), hy - 5, hx + 2 + (i % 6), hy + 10 + (i % 4)*2, 1.3, 1, '#6a6a5a'); ell(hx + 1, hy - 5, 7, 4, '#7a7a68'); } },
  {n:'Linyera', k:1.1, skin:'#8a8462', shirt:'#4a3a2a', sleeve:'#5a4a32', pants:'#3a3228', boot:'#2a1a12', pose:'hang', frontPose:'hold', belly:true,
   coat:h => coatTail(h, '#5a4a32', 18, 5), torsoDet:h => { const {shX, shY, hipX, hipY} = h; rect(shX - 9, shY, 18, 3, '#8a3a2a'); for (let i = 0; i < 5; i++) put(shX - 8 + i*4, shY + 1, '#c8a060'); tear(hipX - 6, hipY - 10, 5, 4); bloodOn(shX - 8, shY, 16, 24, 16); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 5, 7.5, 4, '#2a2a2a'); rect(hx - 7, hy - 9, 14, 4, '#2a2a2a'); rect(hx - 10, hy - 5, 20, 2, '#1a1a1a'); for (let i = 0; i < 14; i++) put(hx - 6 + (i % 7), hy + 5 + (i >> 3)*2 + (i % 2), '#7a7a6a'); },
   front:h => { const {hf} = h; rect(hf[0] - 4, hf[1] - 2, 4, 10, '#3a6a3a'); rect(hf[0] - 3, hf[1] - 6, 2, 4, '#2a4a2a'); put(hf[0] - 3, hf[1] + 1, '#9ad89a'); } },
  {n:'Chatarrero', k:1.2, skin:'#7a7a5a', shirt:'#4a4a3e', sleeve:'#4a4a3e', pants:'#3a3a32', boot:'#2a2018', pose:'hold', frontPose:'hang',
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; plate(shX - 9, shY, 9, 8, '#8a5a3a'); plate(shX + 1, shY + 3, 8, 7, '#6a7078'); plate(hipX - 8, hipY - 13, 10, 6, '#9a7a3a'); line(shX - 9, shY + 9, hipX + 8, hipY - 8, '#8a7a5a'); bloodOn(shX - 8, shY, 16, 22, 16); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 3, 7.5, 6, '#8a5a3a'); speck(hx - 6, hy - 9, 14, 8, ['#6a3a1a', '#a87040'], 30); rect(hx - 8, hy - 1, 5, 2, '#1a1a1a'); put(hx - 7, hy - 1, '#ff6a2a'); },
   behind:h => { const {hb} = h; line(hb[0] - 2, hb[1] - 6, hb[0] + 2, hb[1] + 22, '#5a5e62', 3); rect(hb[0] - 3, hb[1] + 18, 7, 6, '#6a6e72'); } },
  {n:'Bolsero', k:1.25, skin:'#6a7a52', shirt:'#1e1e1e', sleeve:'#2a2a2a', pants:'#1e1e1e', boot:'#141414', pose:'hang', belly:true, hunch:3,
   behind:h => { const {sh2, shY} = h; for (let i = 0; i < 4; i++) ell(sh2[0] + 4 + (i % 2)*7, shY - 6 + i*6, 7, 6, ['#2a2a2a', '#3a4a2a', '#1a1a1a', '#2a3a4a'][i]); },
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; for (let i = 0; i < 6; i++) line(shX - 8 + i*3, shY, hipX - 8 + i*3, hipY - 5, '#3a3a3a'); bloodOn(shX - 8, shY, 16, 22, 12); speck(shX - 8, shY, 16, 22, ['#5a5a5a'], 30); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 1, 8, 8.5, '#242424'); ell(hx - 3, hy + 1, 4, 5, '#7a8a62'); face({skin:'#7a8a62'}, hx + 1, hy); } },
 ],
 quimico:[
  {n:'Traje amarillo', k:1.15, skin:'#e8c020', shirt:'#e8c020', sleeve:'#e8c020', pants:'#e8c020', boot:'#1a1a1a', glove:'#1e1e1e', pose:'hold', noFace:true,
   behind:h => { const {sh2, shY} = h; cap(sh2[0] + 6, shY - 2, sh2[0] + 6, shY + 16, 4, 4, '#5a6a3a'); rect(sh2[0] + 4, shY - 7, 4, 3, '#a8acb0'); },
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; rect(hipX - 8, hipY - 7, 16, 2, '#1e1e1e'); rect(shX - 4, shY + 6, 5, 5, '#1a1a1a'); put(shX - 2, shY + 8, '#ffd21a'); bloodOn(shX - 8, shY, 16, 22, 10); speck(shX - 8, shY, 18, 40, ['#8ab020', '#6a9010'], 30); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 1, 8, 8.5, '#e8c020'); rect(hx - 8, hy - 4, 8, 7, '#1e1e1e'); rect(hx - 7, hy - 3, 6, 4, '#3a6a52'); put(hx - 6, hy - 2, '#a0d0b0'); ell(hx - 5, hy + 6, 3, 3, '#3a3a3a'); put(hx - 6, hy + 6, '#6a6a6a'); },
   front:h => { const {hf} = h; line(hf[0], hf[1], hf[0] - 12, hf[1] - 2, '#2a2a2a', 2); rect(hf[0] - 14, hf[1] - 3, 3, 3, '#8a8a8a'); for (let i = 0; i < 4; i++) put(hf[0] - 16 - i*2, hf[1] - 2 + (i % 2), '#9aff40'); } },
  {n:'Científico', skin:'#8a9a7a', shirt:'#e8e8e0', sleeve:'#e8e8e0', pants:'#3a3a40', boot:'#1a1a1a', pose:'hold', frontPose:'hold',
   coat:h => coatTail(h, '#e0e0d8', 20, 5), torsoDet:h => { const {shX, shY, hipX, hipY} = h; line(shX - 3, shY, hipX - 2, hipY + 12, '#b8b8b0'); rect(shX - 7, shY + 5, 3, 4, '#2a5ad8'); bloodOn(shX - 8, shY, 18, 40, 30); speck(shX - 8, shY, 18, 40, ['#9ad040', '#c8e060'], 24); },
   headwear:h => { const {hx, hy} = h; for (let i = 0; i < 12; i++) cap(hx + 2, hy - 5, hx + 4 + (i % 5), hy - 9 - (i % 4), 1.3, 1, '#d8d8d0'); rect(hx - 8, hy - 2, 8, 3, '#2a2a2a'); rect(hx - 7, hy - 1, 2, 1, '#9ad0ff'); rect(hx - 4, hy - 1, 2, 1, '#9ad0ff'); },
   front:h => { const {hf} = h; poly([[hf[0] - 3, hf[1] - 6],[hf[0] - 1, hf[1] - 6],[hf[0] + 2, hf[1] + 2],[hf[0] - 6, hf[1] + 2]], '#a8d8c0', {b:.85}); rect(hf[0] - 5, hf[1] - 1, 6, 3, '#6aff40'); put(hf[0] - 3, hf[1] - 9, '#9aff60'); } },
  {n:'Fumigador', k:1.1, skin:'#7a8a62', shirt:'#3a5a3a', sleeve:'#3a5a3a', pants:'#3a5a3a', boot:'#1a1a1a', glove:'#c8b040', pose:'hold',
   behind:h => { const {sh2, shY} = h; cap(sh2[0] + 7, shY - 4, sh2[0] + 7, shY + 18, 5.5, 5.5, '#c8c8c0'); rect(sh2[0] + 2, shY + 2, 11, 2, '#c81818'); },
   torsoDet:h => { const {shX, shY} = h; rect(shX - 1, shY - 1, 2, 20, '#2a2a2a'); rect(shX - 6, shY + 4, 5, 2, '#e8e0a0'); bloodOn(shX - 8, shY, 16, 22, 14); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 4, 7.5, 4.5, '#3a5a3a'); rect(hx - 10, hy - 2, 10, 2, '#2a4a2a'); ell(hx - 5, hy + 5, 3.5, 3, '#2a2a2a'); rect(hx - 9, hy + 4, 3, 3, '#5a5a5a'); },
   front:h => { const {hf} = h; line(hf[0] + 2, hf[1] - 2, hf[0] - 18, hf[1] - 6, '#5a5e62', 2); rect(hf[0] - 20, hf[1] - 8, 3, 4, '#2a2a2a'); for (let i = 0; i < 8; i++) put(hf[0] - 22 - i*2, hf[1] - 6 - (i % 3), i % 2 ? '#b8ff60' : '#6ae020'); } },
  {n:'Mutado', k:1.3, skin:'#6a9a3a', shirt:'#6a9a3a', sleeve:'#6a9a3a', pants:'#3a3a32', boot:'#2a2a1a', pose:'reach', belly:true, faceT:{eye:'#c8ff40', eye2:'#f0ffb0'},
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; for (let i = 0; i < 5; i++) ell(shX - 4 + (i * 7) % 14, shY + 4 + i*4, 2.5, 2.5, '#b8ff50'); speck(shX - 8, shY, 18, 26, ['#3a5a1a', '#9ad040', '#4a6a2a'], 60); rect(hipX - 8, hipY - 6, 16, 2, '#2a2a20'); },
   behind:h => { const {sh2, shY} = h; for (let i = 0; i < 2; i++){ cap(sh2[0] + 6 + i*5, shY - 6, sh2[0] + 6 + i*5, shY + 12, 3.5, 3.5, '#4a4e3a'); rect(sh2[0] + 4 + i*5, shY + 2, 5, 3, '#9aff40'); } } },
  {n:'Barrilero', k:1.2, skin:'#7a8a6a', shirt:'#4a4a3a', sleeve:'#4a4a3a', pants:'#4a4a3a', boot:'#1a1a14', glove:'#2a2a2a', pose:'carry', frontPose:'hang',
   behind:h => { const {sh2, shY} = h; cap(sh2[0] + 2, shY - 18, sh2[0] + 2, shY - 4, 7, 7, '#2a6a3a'); rect(sh2[0] - 5, shY - 15, 14, 2, '#1a4a2a'); rect(sh2[0] - 5, shY - 9, 14, 2, '#1a4a2a'); rect(sh2[0] - 1, shY - 13, 5, 3, '#f0d020'); for (let i = 0; i < 4; i++) drip(sh2[0] - 4 + i*3, shY - 4, 4 + i); },
   torsoDet:h => { const {shX, shY} = h; speck(shX - 8, shY, 16, 22, ['#8ad020', '#5a9010'], 40); bloodOn(shX - 8, shY, 16, 22, 10); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 1, 8, 8.5, '#3a3a3a'); ell(hx - 4, hy - 1, 2.5, 2.5, '#5a8a6a'); ell(hx + 1, hy - 1, 2.5, 2.5, '#5a8a6a'); put(hx - 4, hy - 1, '#c8ffd8'); cap(hx - 5, hy + 4, hx - 9, hy + 9, 2.5, 3, '#4a4a4a'); } },
 ],
 fiscal:[
  {n:'Traje y portafolio', k:1.1, skin:'#9aa080', shirt:'#2a2c34', sleeve:'#2a2c34', pants:'#2a2c34', boot:'#141414', pose:'hold', frontPose:'hang',
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; poly([[shX - 5, shY - 1],[shX - 1, shY - 1],[shX - 3, shY + 6]], '#e8e4da'); line(shX - 3, shY + 1, shX - 3, shY + 14, '#8a1418', 2); rect(shX - 2, shY + 16, 1, 6, '#5a5a62'); bloodOn(shX - 8, shY, 18, 24, 18); },
   headwear:h => { const {hx, hy} = h; ell(hx + 2, hy - 5, 7, 4, '#2a2420'); rect(hx - 5, hy - 8, 10, 2, '#3a3430'); },
   behind:h => { const {hb} = h; rect(hb[0] - 6, hb[1] + 1, 13, 9, '#4a2a18'); rect(hb[0] - 6, hb[1] + 1, 13, 1, '#6a4a30'); rect(hb[0] - 1, hb[1] - 1, 4, 2, '#c8a040'); } },
  {n:'El juez', k:1.15, skin:'#a8a890', shirt:'#141418', sleeve:'#141418', pants:'#141418', boot:'#0e0e0e', pose:'hold', frontPose:'carry',
   coat:h => skirt(h, '#18181c', 24, 6), torsoDet:h => { const {shX, shY} = h; rect(shX - 6, shY - 1, 6, 3, '#e8e4da'); bloodOn(shX - 8, shY, 18, 44, 18); },
   headwear:h => { const {hx, hy} = h; for (let i = 0; i < 8; i++) ell(hx + 4, hy - 6 + i*2.5, 4, 2, '#e8e4dc'); ell(hx + 1, hy - 6, 7.5, 4, '#f0ece4'); },
   front:h => { const {hf} = h; line(hf[0], hf[1], hf[0] - 4, hf[1] - 8, '#6a4a2a', 2); rect(hf[0] - 9, hf[1] - 12, 8, 4, '#5a3a20'); rect(hf[0] - 9, hf[1] - 12, 8, 1, '#8a6a40'); } },
  {n:'Gabardina', k:1.1, skin:'#8a9a7a', shirt:'#8a7a5a', sleeve:'#8a7a5a', pants:'#3a3a3a', boot:'#1a1612', pose:'hang', frontPose:'hold',
   coat:h => coatTail(h, '#8a7a5a', 22, 6), torsoDet:h => { const {shX, shY, hipX, hipY} = h; line(shX - 4, shY, hipX - 6, hipY + 14, '#6a5a3a'); for (let i = 0; i < 3; i++) put(shX - 6, shY + 4 + i*5, '#3a2a1a'); rect(hipX - 9, hipY - 7, 18, 2, '#6a5a3a'); bloodOn(shX - 8, shY, 18, 40, 20); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 5, 7, 4, '#3a3a40'); rect(hx - 10, hy - 3, 21, 2, '#2a2a30'); rect(hx - 6, hy - 4, 13, 1, '#7a1a1a'); },
   front:h => { const {hf} = h; rect(hf[0] - 8, hf[1] - 6, 6, 8, '#e8e0c8'); rect(hf[0] - 8, hf[1] - 6, 6, 1, '#fff8e8'); for (let i = 0; i < 3; i++) rect(hf[0] - 7, hf[1] - 4 + i*2, 4, 1, '#6a6a6a'); } },
  {n:'Burócrata', k:1, skin:'#a0a488', shirt:'#d8d4c4', sleeve:'#d8d4c4', pants:'#4a4a52', boot:'#1a1a1a', pose:'carry', frontPose:'hold', tw:7, tb:6,
   behind:h => { const {sh2, shY} = h; for (let i = 0; i < 8; i++) rect(sh2[0] - 6 + (i % 2), shY - 10 - i*2, 13, 2, i % 2 ? '#e8e4d8' : '#c8c4b8'); },
   torsoDet:h => { const {shX, shY} = h; line(shX - 3, shY, shX - 3, shY + 14, '#2a3a6a', 2); rect(shX - 8, shY + 3, 3, 4, '#2a2a2a'); bloodOn(shX - 8, shY, 14, 20, 16); },
   headwear:h => { const {hx, hy} = h; ell(hx + 3, hy - 5, 5, 3.5, '#3a3a3a'); rect(hx - 8, hy - 1, 8, 3, '#1a1a1a'); ell(hx - 7, hy, 1.6, 1.6, '#c8d8e8'); ell(hx - 3, hy, 1.6, 1.6, '#c8d8e8'); },
   front:h => { const {hf} = h; rect(hf[0] - 7, hf[1] - 4, 5, 7, '#c81818'); rect(hf[0] - 7, hf[1] - 4, 5, 1, '#e84a4a'); } },
  {n:'Comisario', k:1.15, skin:'#8a9472', shirt:'#2a3a2a', sleeve:'#2a3a2a', pants:'#2a3a2a', boot:'#0e0e0e', glove:'#1a1a1a', pose:'hang', frontPose:'hold',
   coat:h => coatTail(h, '#2a3a2a', 16, 3), torsoDet:h => { const {shX, shY, hipX, hipY} = h; for (let i = 0; i < 4; i++) put(shX - 5, shY + 2 + i*4, '#c8a040'); rect(shX - 9, shY - 1, 5, 2, '#c8a040'); rect(hipX - 9, hipY - 7, 18, 2, '#3a2a1a'); rect(shX + 2, shY + 4, 5, 3, '#a01818'); bloodOn(shX - 8, shY, 18, 30, 18); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 6, 8, 3.5, '#2a3a2a'); rect(hx - 10, hy - 3, 11, 2, '#1a1a1a'); rect(hx - 5, hy - 5, 10, 2, '#a01818'); put(hx - 2, hy - 7, '#c8a040'); },
   front:h => { const {hf} = h; line(hf[0] + 2, hf[1] + 4, hf[0] - 10, hf[1] - 10, '#1a1a1a', 2); put(hf[0] - 11, hf[1] - 11, '#3a3a3a'); } },
 ],
};
const BOSS_NAMES = {topadora:'LA TOPADORA', sirena:'LA SIRENA', ciruja:'EL CIRUJA', quimico:'EL QUÍMICO', fiscal:'EL FISCAL'};
let FX = []; const putFX = (x, y, c) => FX.push([x|0, (y|0) + OFF, c]);
function renderSprite(s, i){ seed = 1000 + i*77; newBuf(); FX = []; body(s); finish(); for (const [x, y, c] of FX) if (x >= 0 && y >= 0 && x < SW && y < SH) BUF[y*SW + x] = c; const c = document.createElement('canvas'); c.width = SW; c.height = SH; const x = c.getContext('2d');
  for (let y = 0; y < SH; y++) for (let xx = 0; xx < SW; xx++){ const col = BUF[y*SW + xx]; if (col){ x.fillStyle = col; x.fillRect(xx, y, 1, 1); } } return c; }
function sheet(id){ const opts = BOSS_OPTS[id], S = 5, pad = 18, cw = SW*S, ch = SH*S, lab = 56;
  const out = document.createElement('canvas'); out.width = opts.length*(cw + pad) + pad; out.height = ch + lab + pad*2 + 10; const o = out.getContext('2d'); o.imageSmoothingEnabled = false;
  o.fillStyle = '#6e5a4a'; o.fillRect(0, 0, out.width, out.height); o.fillStyle = '#f2e6c8'; o.font = 'bold 26px sans-serif'; o.textAlign = 'left'; o.fillText(BOSS_NAMES[id], pad, 34);
  opts.forEach((s, i) => { const c = renderSprite(s, i), x0 = pad + i*(cw + pad), y0 = lab; o.fillStyle = '#5a4838'; o.fillRect(x0, y0 + ch - 6*S, cw, 8*S); o.fillStyle = 'rgba(0,0,0,0.35)'; o.beginPath(); o.ellipse(x0 + 30*S, y0 + (77.5 + OFF)*S, 15*S, 2*S, 0, 0, 7); o.fill();
    o.drawImage(c, x0, y0, cw, ch); o.fillStyle = '#f2c94c'; o.font = 'bold 18px sans-serif'; o.textAlign = 'center'; o.fillText((i + 1) + ' · ' + s.n.toUpperCase(), x0 + cw/2, y0 + ch + 26); });
  return out.toDataURL('image/png'); }
// ===== Sirena (radio / interferencia): todas con antena y mochila de radio =====
function radioPack(h, o = {}){ const {sh2, shY} = h, x = sh2[0] + 2, y = shY - 4, w = o.w || 11, hh = o.h || 18, col = o.col || '#4a5236';
  poly([[x, y],[x + w, y],[x + w + 1, y + hh],[x - 1, y + hh]], col, {b:.7}); rect(x, y, w, 1, mixc(col, '#fff', .3)); rect(x + 1, y + 3, w - 2, 1, mixc(col, '#000', .4));
  if (o.dials !== false){ ell(x + 3, y + 8, 1.6, 1.6, '#1a1a1a'); put(x + 3, y + 7, '#c8c0a0'); ell(x + 7, y + 8, 1.6, 1.6, '#1a1a1a'); put(x + 8, y + 8, '#c8c0a0'); rect(x + 2, y + 12, w - 4, 2, '#1a2a1a'); rect(x + 3, y + 12, 3, 1, o.lcd || '#7aff60'); }
  if (o.tubes){ for (let i = 0; i < 3; i++){ ell(x + 2 + i*3.5, y - 2, 1.4, 2.2, '#ffb040'); put(x + 2 + i*3.5, y - 3, '#fff0c0'); } }
  rect(x - 1, y + 4, 2, 10, '#2a2018'); rect(x - 1, y + 14, 2, 2, '#c8a040'); /* correa */ }
function antenna(x, y, len, kind = 'whip', col = '#8a8e92'){
  if (kind === 'whip'){ line(x, y, x + len*.25, y - len, col); put(x + len*.25, y - len, '#ff4a2a'); put(x + len*.25 + 1, y - len, '#ffb08a'); }
  if (kind === 'tele'){ for (let i = 0; i < 3; i++) line(x + i*1.5, y - i*len/3, x + (i + 1)*1.5, y - (i + 1)*len/3, i ? col : '#5a5e62', i < 2 ? 2 : 1); ell(x + 4.5, y - len, 1.2, 1.2, '#c8ccd0'); }
  if (kind === 'ears'){ line(x, y, x - 6, y - len, col); line(x, y, x + 6, y - len*.9, col); put(x - 6, y - len, '#d8dce0'); put(x + 6, y - len*.9, '#d8dce0'); ell(x, y, 1.5, 1.5, '#2a2a2a'); }
  if (kind === 'mast'){ line(x, y, x, y - len, col, 2); for (let i = 1; i < 4; i++) line(x - 3 + i*.4, y - len*i/4, x + 3 - i*.4, y - len*i/4, col); put(x, y - len - 1, '#ff3a2a'); }
  if (kind === 'yagi'){ line(x, y, x + 2, y - len, col, 1); for (let i = 0; i < 4; i++) line(x + 2 - i*.3 - 4, y - len + 2 + i*3, x + 2 - i*.3 + 4, y - len + 2 + i*3, col); } }
function staticFx(x, y, n){ for (let i = 0; i < n; i++){ const a = RND()*6.28, d = 3 + RND()*8; put(x + Math.cos(a)*d, y + Math.sin(a)*d, RND() < .5 ? '#9ad8ff' : '#e8f6ff'); } }
function longHair(hx, hy, col, len = 12){ for (let i = 0; i < 14; i++) cap(hx + 2 + (i % 5)*.6, hy - 6, hx + 5 + (i % 6)*.7, hy + len - 4 + (i % 4)*2, 1.4, 1, col); ell(hx + 2, hy - 5, 7, 4, mixc(col, '#fff', .08)); }
BOSS_OPTS.sirena = [
  {n:'Radiooperadora', skin:'#8a9a7a', shirt:'#4a5236', sleeve:'#4a5236', pants:'#3e4430', boot:'#1e1a14', pose:'hold', frontPose:'hold', k:1.05,
   behind:h => { radioPack(h); antenna(h.sh2[0] + 10, h.shY - 4, 30, 'whip'); },
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; belt(h); line(shX + 3, shY - 1, hipX - 6, hipY - 7, '#2a2018', 2); bloodOn(shX - 8, shY, 16, 22, 14); },
   headwear:h => { const {hx, hy} = h; longHair(hx, hy, '#3a2a1e', 10); rect(hx - 3, hy - 9, 8, 2, '#2a2a2a'); ell(hx + 3, hy - 1, 2.2, 2.6, '#2a2a2a'); line(hx + 1, hy + 1, hx - 6, hy + 5, '#2a2a2a'); rect(hx - 8, hy + 5, 2, 1, '#4a4a4a'); },
   front:h => { const {hf} = h; rect(hf[0] - 4, hf[1] - 5, 3, 7, '#2a2a2a'); rect(hf[0] - 5, hf[1] - 6, 2, 2, '#3a3a3a'); line(hf[0] - 1, hf[1] + 1, hf[0] + 10, hf[1] - 12, '#1a1a1a'); } },
  {n:'La locutora', skin:'#9aa080', shirt:'#6a2a3a', sleeve:'#6a2a3a', pants:'#2a2a34', boot:'#1a1414', pose:'hold', frontPose:'hold',
   coat:h => skirt(h, '#2a2a34', 18, 4), behind:h => { radioPack(h, {col:'#7a4a2a', w:12, h:16, lcd:'#ffd060'}); antenna(h.sh2[0] + 11, h.shY - 4, 26, 'tele'); },
   torsoDet:h => { const {shX, shY} = h; bloodOn(shX - 8, shY, 16, 18, 14); },
   headwear:h => { const {hx, hy} = h; longHair(hx, hy, '#a86a2a', 8); line(hx - 4, hy - 9, hx + 6, hy - 9, '#1a1a1a', 2); ell(hx + 4, hy - 1, 2.6, 3.2, '#1e1e1e'); put(hx + 4, hy - 1, '#6a6a6a'); },
   front:h => { const {hf} = h; ell(hf[0] - 3, hf[1] - 5, 2.6, 3.4, '#3a3a3a'); for (let i = 0; i < 3; i++) rect(hf[0] - 5, hf[1] - 7 + i*2, 4, 1, '#6a6a6a'); rect(hf[0] - 3, hf[1] - 2, 2, 5, '#2a2a2a'); staticFx(hf[0] - 8, hf[1] - 6, 8); } },
  {n:'Radioaficionada', skin:'#a8a890', shirt:'#c8b890', sleeve:'#5a6a7a', pants:'#4a4a5a', boot:'#2a1a14', pose:'reach', hunch:2,
   behind:h => { radioPack(h, {col:'#8a8e92', w:12, h:20, lcd:'#40d0ff'}); antenna(h.sh2[0] + 8, h.shY - 4, 22, 'ears'); line(h.sh2[0] + 2, h.shY + 2, h.sh2[0] - 4, h.shY + 18, '#1a1a1a'); },
   torsoDet:h => { const {shX, shY} = h; for (let i = 0; i < 4; i++) line(shX - 7, shY + 2 + i*4, shX + 6, shY + 4 + i*4, '#a89870'); bloodOn(shX - 8, shY, 16, 22, 16); },
   headwear:h => { const {hx, hy} = h; ell(hx + 2, hy - 4, 7, 5, '#b8b4a8'); for (let i = 0; i < 6; i++) ell(hx + 4 + (i % 3)*2, hy - 6 + (i >> 1)*2, 1.5, 1.5, '#d8d4c8'); rect(hx - 8, hy - 1, 8, 3, '#1a1a1a'); ell(hx - 6, hy, 1.6, 1.6, '#9ad0ff'); ell(hx - 2, hy, 1.6, 1.6, '#9ad0ff'); } },
  {n:'Interferencia', k:1.1, skin:'#7a8a6a', shirt:'#2a3036', sleeve:'#7a8a6a', pants:'#2a3036', boot:'#141414', pose:'hang', faceT:{eye:'#40d0ff', eye2:'#c8f0ff'},
   behind:h => { radioPack(h, {col:'#3a3e44', w:13, h:20, tubes:true, lcd:'#40d0ff'}); antenna(h.sh2[0] + 12, h.shY - 6, 18, 'mast'); },
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; for (let i = 0; i < 3; i++) line(shX + 6, shY + 2 + i*5, shX - 4, shY + 6 + i*5, '#c8a040'); tear(shX - 6, shY + 8, 5, 5); bloodOn(shX - 8, shY, 16, 22, 18); staticFx(shX, shY + 6, 10); },
   headwear:h => { const {hx, hy} = h; for (let i = 0; i < 10; i++) cap(hx + 2, hy - 6, hx + 4 + (i % 4), hy + 6 + (i % 3)*2, 1.3, 1, '#2a2a2a'); line(hx + 1, hy - 6, hx - 3, hy - 22, '#8a8e92'); line(hx + 3, hy - 6, hx + 8, hy - 20, '#8a8e92'); put(hx - 3, hy - 22, '#40d0ff'); put(hx + 8, hy - 20, '#40d0ff'); ell(hx + 2, hy - 6, 2.5, 1.5, '#5a3a3a'); staticFx(hx + 2, hy - 18, 12); } },
  {n:'Torrera', k:1.1, skin:'#8a9472', shirt:'#d86a20', sleeve:'#3a4a6a', pants:'#3a4a6a', boot:'#2a1a10', glove:'#2a2a2a', pose:'hold', frontPose:'hold',
   behind:h => { radioPack(h, {col:'#5a5e62', w:12, h:18, lcd:'#ff4a2a'}); antenna(h.sh2[0] + 6, h.shY - 4, 28, 'yagi'); for (let i = 0; i < 4; i++) ell(h.sh2[0] + 4, h.shY + 18 + i*1.5, 4, 1, '#1a1a1a'); },
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; rect(shX - 8, shY + 5, 16, 1, '#e8e8d0'); rect(shX - 8, shY + 11, 16, 1, '#e8e8d0'); belt(h, '#3a3a3a', '#c8c8c8'); bloodOn(shX - 8, shY, 16, 22, 16); },
   headwear:h => { const {hx, hy} = h; longHair(hx, hy, '#4a3020', 6); ell(hx + 1, hy - 4, 7.5, 4.5, '#e8e8e0'); rect(hx - 9, hy - 1, 18, 2, '#c8c8c0'); },
   front:h => { const {hf} = h; rect(hf[0] - 5, hf[1] - 7, 4, 9, '#1e1e1e'); rect(hf[0] - 4, hf[1] - 6, 2, 2, '#7aff60'); line(hf[0] - 4, hf[1] - 7, hf[0] - 5, hf[1] - 13, '#5a5a5a'); staticFx(hf[0] - 6, hf[1] - 14, 6); } },
];
// ===== Fiscal (policía) =====
function badge(x, y){ put(x, y - 1, '#e8c860'); rect(x - 1, y, 3, 1, '#e8c860'); put(x, y + 1, '#c8a040'); }
function cap2(h, col, band, visor = '#141414'){ const {hx, hy} = h; ell(hx + 1, hy - 6, 8, 3.5, col); rect(hx - 6, hy - 5, 13, 2, band); rect(hx - 11, hy - 3, 11, 2, visor); badge(hx - 3, hy - 8); }
BOSS_OPTS.fiscal = [
  {n:'Oficial federal', k:1.1, skin:'#8a9a7a', shirt:'#1e2a44', sleeve:'#1e2a44', pants:'#1e2a44', boot:'#0e0e0e', glove:'#8a9a7a', pose:'hang', frontPose:'hold',
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; badge(shX - 4, shY + 4); for (let i = 0; i < 4; i++) put(shX - 6, shY + 2 + i*4, '#c8c8c8'); belt(h, '#141414', '#c8c8c8'); rect(hipX + 4, hipY - 8, 3, 7, '#1a1a1a'); rect(shX + 2, shY + 1, 5, 2, '#5a6a8a'); bloodOn(shX - 8, shY, 16, 24, 18); },
   headwear:h => cap2(h, '#1e2a44', '#3a5a9a'),
   front:h => { const {hf} = h; rect(hf[0] - 6, hf[1] - 4, 6, 8, '#f0ece0'); rect(hf[0] - 6, hf[1] - 4, 6, 1, '#c81818'); for (let i = 0; i < 3; i++) rect(hf[0] - 5, hf[1] - 2 + i*2, 4, 1, '#5a5a5a'); line(hf[0] - 1, hf[1] - 5, hf[0] + 1, hf[1] + 3, '#c8a040'); } },
  {n:'Antidisturbios', k:1.25, skin:'#7a8a62', shirt:'#1a1c20', sleeve:'#1a1c20', pants:'#1a1c20', boot:'#0e0e0e', glove:'#1a1a1a', pose:'hold', frontPose:'hang',
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; plate(shX - 9, shY - 1, 17, 10, '#2a2e34'); for (let i = 0; i < 6; i++) rect(shX - 7 + i*2.4, shY + 3, 1, 3, '#e8e8e0'); belt(h, '#2a2a2a', '#5a5a5a'); bloodOn(shX - 8, shY, 16, 24, 18); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 2, 8.5, 8, '#22252a'); poly([[hx - 10, hy - 4],[hx - 2, hy - 6],[hx - 2, hy + 6],[hx - 9, hy + 5]], '#6a8aa0', {b:.85}); rect(hx - 10, hy - 4, 1, 9, '#c8d8e0'); rect(hx + 5, hy - 2, 4, 1, '#e8e8e0'); },
   behind:h => { const {hb} = h; line(hb[0], hb[1] - 2, hb[0] - 3, hb[1] + 18, '#1a1a1a', 2); } ,
   front:h => { const {hf} = h; plate(hf[0] - 9, hf[1] - 22, 8, 30, '#8aa0b0'); rect(hf[0] - 8, hf[1] - 12, 6, 2, '#e8e8e0'); } },
  {n:'Tránsito', skin:'#a0a488', shirt:'#2a3a5a', sleeve:'#e8e8e0', pants:'#2a3a5a', boot:'#141414', glove:'#f0f0ea', pose:'reach', frontPose:'reach', backPose:'hang',
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; poly([[shX - 8, shY - 1],[shX + 8, shY - 1],[hipX + 7, hipY - 6],[hipX - 7, hipY - 6]], '#d8e020', {b:.85}); rect(shX - 7, shY + 6, 15, 2, '#e8e8e0'); rect(shX - 7, shY + 12, 15, 2, '#e8e8e0'); belt(h, '#f0f0ea', '#c8c8c8'); bloodOn(shX - 8, shY, 16, 22, 18); },
   headwear:h => { cap2(h, '#f0f0ea', '#2a3a5a'); const {hx, hy} = h; rect(hx - 9, hy + 6, 3, 1, '#c8c8c8'); line(hx - 9, hy + 6, hx - 2, hy + 10, '#1a1a1a'); } },
  {n:'Detective', k:1.1, skin:'#8a9a7a', shirt:'#d8d4c4', sleeve:'#d8d4c4', pants:'#3a3a40', boot:'#1a1612', pose:'hang', frontPose:'hold',
   torsoDet:h => { const {shX, shY, hipX, hipY} = h; poly([[shX - 8, shY],[shX + 8, shY],[hipX + 7, hipY - 7],[hipX - 7, hipY - 7]], '#1a1c20', {b:.6}); rect(shX - 7, shY + 6, 14, 3, '#1a1c20'); for (let i = 0; i < 7; i++) put(shX - 6 + i*2, shY + 7, '#e8c860'); rect(shX + 3, shY + 4, 5, 6, '#2a1a12'); rect(shX + 4, shY + 5, 2, 3, '#5a5a5a'); line(shX - 3, shY - 1, shX - 3, shY + 4, '#8a1418', 2); bloodOn(shX - 8, shY, 16, 22, 16); },
   headwear:h => { const {hx, hy} = h; ell(hx + 3, hy - 5, 5, 3.5, '#3a3a3a'); },
   front:h => { const {hf} = h; rect(hf[0] - 6, hf[1] - 3, 5, 4, '#3a2a1a'); badge(hf[0] - 4, hf[1] - 2); line(hf[0] + 2, hf[1] + 4, hf[0] - 4, hf[1] + 10, '#a8acb0'); ell(hf[0] - 5, hf[1] + 11, 2, 2, '#a8acb0'); ell(hf[0] - 1, hf[1] + 11, 2, 2, '#a8acb0'); } },
  {n:'Motorizado', k:1.15, skin:'#7a8a62', shirt:'#1a1e2a', sleeve:'#1a1e2a', pants:'#2a3a5a', boot:'#0e0e0e', glove:'#1a1a1a', pose:'hang', frontPose:'hold',
   coat:h => coatTail(h, '#1a1e2a', 8, 2), torsoDet:h => { const {shX, shY, hipX, hipY} = h; rect(shX - 7, shY + 3, 14, 2, '#d8e020'); badge(shX - 4, shY + 8); belt(h, '#e8e8e0', '#c8c8c8'); line(hipX - 6, hipY - 6, hipX - 6, hipY + 20, '#c81818'); bloodOn(shX - 8, shY, 16, 24, 18); },
   headwear:h => { const {hx, hy} = h; ell(hx + 1, hy - 2, 8.5, 8, '#f0f0ea'); rect(hx - 9, hy - 3, 6, 4, '#1e1e1e'); rect(hx - 8, hy - 2, 4, 2, '#4a7aa0'); rect(hx - 4, hy - 9, 10, 2, '#2a3a5a'); badge(hx + 1, hy - 6); },
   front:h => { const {hf} = h; rect(hf[0] - 9, hf[1] - 3, 8, 3, '#3a3a3a'); rect(hf[0] - 9, hf[1] - 3, 8, 1, '#6a6a6a'); ell(hf[0] - 10, hf[1] - 2, 2, 2.5, '#c8c8c0'); } },
];
BOSS_NAMES.sirena = 'LA SIRENA · RADIO'; BOSS_NAMES.fiscal = 'EL FISCAL · POLICÍA';

// Caminata pesada: piernas con IK de dos huesos, el cuerpo se hunde en cada pisada, brazos que balancean y polvo al apoyar
let PH = 0, IDLE = null; // IDLE: 0..1 cuánto aire tiene en el pecho (parado, respirando)
function rot(cx, cy, x, y, a){ const dx = x - cx, dy = y - cy, c = Math.cos(a), s = Math.sin(a); return [cx + dx*c - dy*s, cy + dx*s + dy*c]; }
function ik(hx, hy, ax, ay, L1, L2){ let dx = ax - hx, dy = ay - hy, d = Math.hypot(dx, dy); d = Math.min(d, L1 + L2 - .01); const a = Math.atan2(dy, dx), off = Math.acos(Math.max(-1, Math.min(1, (L1*L1 + d*d - L2*L2)/(2*L1*d))));
  const k1 = [hx + Math.cos(a - off)*L1, hy + Math.sin(a - off)*L1], k2 = [hx + Math.cos(a + off)*L1, hy + Math.sin(a + off)*L1]; return k1[0] < k2[0] ? k1 : k2; } // la rodilla va hacia adelante (izquierda)
body = function(s){ const K = s.k || 1, T = s.T || 1.45, pose = s.pose || 'hang', sx = (s.sx || 0) + 12, G = 78; const RS = k => { seed = (s._seed || 99) + k*131; };
  const Lt = 12.5*T, Ls = 11.5*T, aH = 3, S = 10*T;
  const br = IDLE ?? 0, bob = IDLE != null ? 1.1*T - .25*T*br : 2.4*T*(1 + Math.cos(4*Math.PI*PH))/2; // caminando: más abajo al pisar; parado: rodillas apenas flexionadas que se estiran al inhalar
  const hipY = G - aH - (Lt + Ls)*.975 + bob, torso = 21*T*(1 + .045*br), shY = hipY - torso + (s.hunch || 0), hipX = 30 + sx, shX = hipX - 3 - (s.lean || 0) - 1.5*T;
  const skin = s.skin, sleeve = s.sleeve || s.shirt, sleeve2 = s.sleeveLow || sleeve, pants = s.pants, pantsLow = s.pantsLow || pants, boot = s.boot || '#2a2420', glove = s.glove || skin;
  const foot = p => { if (IDLE != null) return [p > .25 ? S*.28 : -S*.22, G - aH, 0]; p = ((p % 1) + 1) % 1; if (p < .62){ const u = p/.62; return [-S/2 + S*u, G - aH, u < .1 ? 1 - u*10 : 0]; } const u = (p - .62)/.38, e = u*u*(3 - 2*u); return [S/2 - S*e, G - aH - 3.5*T*Math.sin(Math.PI*u), 0]; };
  // al pisar: terrones de tierra que saltan y caen, nube de polvo que se abre y una marca en el piso
  const DIRT = ['#5a4430', '#7a5c3e', '#3e2e20', '#9a7a56'], DUST = ['#b8a68a', '#cbb898', '#a8957a'];
  const dust = (x, y, p, dark) => { if (IDLE != null) return; p = ((p % 1) + 1) % 1; if (p > .42) return; const t = p*1.6;
    for (let i = 0; i < 18; i++){ const h1 = hsh(i, 7), h2 = hsh(i, 13), h3 = hsh(i, 29), vx = (h1 - .62)*34, vy = -(9 + 16*h2), px = x + vx*t, py = y + vy*t + 70*t*t; if (py > y + 1) continue; const sz = h3 < .3 ? 2 : 1; for (let a = 0; a < sz; a++) for (let b2 = 0; b2 < sz; b2++) putFX(px + a, py + b2, DIRT[i % 4]); }
    const r = 4 + t*18, fill = Math.max(0, .8 - t*1.2); for (let yy = -5; yy <= 1; yy++) for (let xx = -r; xx <= r; xx++){ const d = (xx/r)**2 + (yy/(5 - t*2))**2; if (d > 1 || hsh(Math.round(x + xx), yy + 50) > fill*(1 - d*.6)) continue; putFX(x + xx, y + yy, DUST[(Math.abs(Math.round(xx)) + yy + 9) % 3]); }
    for (let k = -8; k <= 6; k++) if (hsh(k, 3) < .75) putFX(x + k, y + 1, k % 3 ? '#2e2218' : '#4a3828'); };
  const leg = (hx, p, dark) => { p = ((p % 1) + 1) % 1; const [fx, fy, imp] = foot(p), ax = hx + fx, ay = fy; const [kx, ky] = ik(hx, hipY, ax, ay, Lt, Ls);
    cap(hx, hipY, kx, ky, 4.2*K, 3.3*K, pants, {dark}); cap(kx, ky, ax, ay, 3.2*K, 2.6*K, pantsLow, {dark});
    cap(ax, ay - 2, ax, ay + 1, 2.9*K, 3.1*K, boot, {dark}); poly([[ax + 3*K, ay],[ax + 3*K, ay + 5],[ax - 8*K, ay + 5],[ax - 8*K, ay + 3.5],[ax - 3, ay]], boot, {b:.55 - dark, v:.3}); dust(ax - 2, ay + 5, p, dark); };
  const sh2 = [shX + 5*K, shY + 2], sh1 = [shX - 4*K, shY + 2];
  const arm = (sh, el, ha, dark, front) => { cap(sh[0], sh[1], el[0], el[1], 3.2*K, 2.6*K, sleeve, {dark}); cap(el[0], el[1], ha[0], ha[1], 2.6*K, 2.1*K, sleeve2, {dark}); ell(ha[0] + (front ? -.5 : 0), ha[1] + 1.2, 2.3*K, 2.7*K, glove, {dark}); put(ha[0] - 2*K, ha[1] + 3, mixc(glove, '#000', .4)); };
  const AL = T*1.15; // brazos más largos (gigante)
  const P = {hang:[[sh2[0] + 3, shY + 13*AL],[sh2[0] + 1, shY + 23*AL]], reach:[[sh2[0] - 4, shY + 9],[sh2[0] - 13, shY + 10]], carry:[[sh2[0] + 4, shY + 7],[sh2[0], shY - 3]], hold:[[sh2[0] + 2, shY + 12*AL],[sh2[0] - 5, shY + 17*AL]]};
  const F = {hang:[[sh1[0] - 3, shY + 12*AL],[sh1[0] - 4, shY + 22*AL]], reach:[[sh1[0] - 9, shY + 6],[sh1[0] - 19, shY + 5]], carry:[[sh1[0] - 3, shY + 12*AL],[sh1[0] - 5, shY + 21*AL]], hold:[[sh1[0] - 6, shY + 11*AL],[sh1[0] - 14, shY + 14*AL]]};
  const bp = s.backPose || pose, fp = s.frontPose || pose, amp = {hang:.32, reach:.07, hold:.06, carry:.03};
  const swing = (pts, sh, a) => pts.map(q => rot(sh[0], sh[1], q[0], q[1], a));
  const sw = IDLE != null ? .045*(br - .5) : Math.sin(2*Math.PI*PH), ampI = IDLE != null ? {hang:1, reach:.5, hold:.5, carry:.3} : amp; // parado: los brazos se abren apenas al llenar el pecho
  const eb2 = swing(P[bp], sh2, ampI[bp]*sw), ef2 = swing(F[fp], sh1, -ampI[fp]*sw);
  s._h = {hipY, shY, hipX, shX, sh1, sh2, hb:eb2[1], hf:ef2[1], eb:eb2[0], ef:ef2[0], K};
  RS(1); if (s.behind) s.behind(s._h);
  arm(sh2, eb2[0], eb2[1], .2, false);
  leg(hipX + 2*K, PH + .5, .2);
  const tw = (s.tw || 7.6)*K*(1 + .05*br), tb = (s.tb || 6.4)*K*(1 + .025*br); cap(shX, shY + 3, hipX, hipY - 3, tw, tb, s.shirt); if (s.belly) ell(hipX - 4*K, hipY - 9, 7*K, 7*K, s.shirt);
  RS(2); if (s.coat) s.coat(s._h);
  leg(hipX - 2*K, PH, 0);
  if (s.overLegs) s.overLegs(s._h);
  const hd = s.head || {}; const hx2 = shX - 4 + (hd.dx || 0) - .4*br, hy = shY - 11 + (hd.dy || 0) + .35*br; // al inhalar la cabeza acompaña y se echa un poquito atrás
  cap(shX - 1, shY + 1, hx2 + 1, hy + 5, 3*K, 2.6*K, s.neck || skin);
  ell(hx2, hy, (hd.rx || 6.4)*(hd.k || 1), (hd.ry || 7.4)*(hd.k || 1), skin); cap(hx2 - 3, hy + 4, hx2 + 2, hy + 6, 3.4, 3.2, skin); if (s.growl) cap(hx2 - 4, hy + 8, hx2 + 1, hy + 10, 3, 2.8, skin); // gruñido: la mandíbula cae
  s._h.hx = hx2; s._h.hy = hy;
  RS(3); if (s.torsoDet) s.torsoDet(s._h);
  RS(4); face(s, hx2, hy);
  RS(5); if (s.headwear) s.headwear(s._h);
  arm(sh1, ef2[0], ef2[1], 0, true);
  RS(6); if (s.front) s.front(s._h);
  RS(7); gore(s, s._h, ef2, eb2, hx2, hy);
  if (s.after) s.after(s._h);
};
// sangre y piel rota: desgarros con carne y hueso, sangre que baja de la boca al pecho, salpicaduras en piernas
function wound(x, y, w, h, o = {}){ x = Math.round(x); y = Math.round(y); const ang = hsh(x, y)*.8 - .4;
  for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++){ const u = (i - (w - 1)/2)/(w/2), v = (j - (h - 1)/2)/(h/2), ur = u*Math.cos(ang) - v*Math.sin(ang), vr = u*Math.sin(ang) + v*Math.cos(ang), e = ur*ur + vr*vr*1.3 + (hsh(x + i, y + j) - .5)*.9; if (e > 1 || !get(x + i, y + j)) continue;
    put(x + i, y + j, e > .78 ? '#b8685a' : e > .45 ? (hsh(i, j + y) < .5 ? '#8a2018' : '#a03028') : '#4a0808'); }
  if (o.bone){ const bx = x + (w >> 1), by = y + (h >> 1); put(bx, by, '#e8dcb8'); put(bx + 1, by, '#d0c098'); if (h > 3) put(bx, by + 1, '#c8b890'); }
  if (o.drip) for (let i = 0; i < 2; i++){ const dx = x + 1 + i*(w - 2), L = 2 + Math.round(hsh(dx, y)*6); for (let k = 0; k < L; k++) if (get(dx, y + h + k)) put(dx, y + h + k, k === L - 1 ? '#b02a1e' : '#6a1010'); } }
function gore(s, h, ef, eb, hx, hy){ const {shX, shY, hipX, hipY, K} = h;
  if (!s.noGore){
    // brazo de adelante: antebrazo abierto
    const mx = (ef[0][0] + ef[1][0])/2, my = (ef[0][1] + ef[1][1])/2; if (!s.gloveSleeve) wound(mx - 2, my - 1, 5, 3, {bone:true, drip:true});
    // cuello y mejilla
    wound(hx - 1, hy + 7, 4, 3, {drip:true}); if (!s.noFace) wound(hx - 3, hy + 1, 3, 2);
    // sangre que cae de la boca y empapa el pecho
    for (let i = 0; i < 3; i++){ const x0 = Math.round(hx - 6 + i*2 + hsh(i, 5)*2), L = 3 + Math.round(hsh(i, 41)*9); for (let k = 0; k < L; k++) if (get(x0, hy + 9 + k)) put(x0, hy + 9 + k, k > L - 2 ? '#b02a1e' : hsh(x0, k) < .5 ? '#6a1010' : '#7a1612'); }
    for (let y = shY; y < shY + 14; y++) for (let x = shX - 9; x < shX + 2; x++){ const c = get(x, y); if (c && hsh(x, y) < .22*(1 - (y - shY)/14)) put(x, y, hsh(y, x) < .5 ? '#5a0c0a' : '#7a1612'); }
    // desgarro en el costado del torso con costillas
    wound(hipX - 3, shY + 11, 7, 6, {bone:true}); wound(shX - 7, shY + 15, 4, 3);
    // salpicaduras y chorreaduras en las piernas
    for (let i = 0; i < 26; i++){ const x = Math.round(hipX - 9 + hsh(i, 61)*16), y = Math.round(hipY + 2 + hsh(i, 67)*22); if (get(x, y)) put(x, y, i % 3 ? '#5a0c0a' : '#8a1a14'); }
  } }
// estática en la antena: arcos cortos en zigzag y chispitas que cambian en cada cuadro
function staticArcs(x, y, r, n){ for (let k = 0; k < n; k++){ let px = x, py = y; const a0 = Math.random()*6.28, len = 4 + Math.random()*r; for (let i = 0; i < len; i++){ px += Math.cos(a0) + (Math.random() - .5)*1.8; py += Math.sin(a0) + (Math.random() - .5)*1.8; putFX(px, py, i < 2 ? '#ffffff' : Math.random() < .5 ? '#9ad8ff' : '#5aa8e8'); } }
  for (let i = 0; i < 10; i++){ const a = Math.random()*6.28, d = Math.random()*r*1.3; putFX(x + Math.cos(a)*d, y + Math.sin(a)*d, Math.random() < .5 ? '#e8f6ff' : '#7ac8ff'); } }
// traje roto: agujeros irregulares con la piel podrida asomando y jirones de tela
function suitTear(x, y, w, h, skin){ x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++){ const e = ((i - (w - 1)/2)/(w/2))**2 + ((j - (h - 1)/2)/(h/2))**2 + (hsh(x + i, y + j) - .5)*.5; if (e > 1 || !get(x + i, y + j)) continue;
    put(x + i, y + j, e > .7 ? '#2a2408' : hsh(i + x, j) < .15 ? '#8a1a14' : mixc(skin, '#000', .1 + .25*e)); }
  for (let i = 0; i < w; i += 2){ if (get(x + i, y + h)) { put(x + i, y + h, '#c8a010'); if (hsh(i, y) < .5 && get(x + i, y + h + 1)) put(x + i, y + h + 1, '#a88808'); } } }
// humo verde del tanque: bocanadas que suben, se abren y se deshacen (tramado para que se vea transparente)
function smoke(x, y){ for (let i = 0; i < 6; i++){ const age = ((PH*1.4 + i/6) % 1), cx = x + 2 + age*12 + Math.sin(age*5 + i)*2.5, cy = y - age*24, r = 2.5 + age*8, fill = (1 - age)*.62;
    for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++){ const d = (xx*xx + yy*yy)/(r*r); if (d > 1) continue; const X = Math.round(cx + xx), Y = Math.round(cy + yy); if (hsh(X*3 + i, Y*5) > fill*(1 - d*.7)) continue; putFX(X, Y, d < .25 && age < .3 ? '#b8e890' : hsh(X, Y) < .5 ? '#8ab070' : '#6a9a58'); } } }
// bolsón del cartonero: algo adentro empuja para salir (una cara, después una mano) y la bolsa se sacude
function struggleSack(h){ const {sh2, shY} = h, P2 = PH*Math.PI*2;
  const pulse = (a, b) => { const u = (PH - a)/(b - a); return u <= 0 || u >= 1 ? 0 : Math.sin(Math.PI*u)**.7; };
  const f1 = pulse(.05, .4), f2 = pulse(.5, .85), f3 = pulse(.38, .55)*.6, shake = (f1 + f2)*Math.sin(P2*9)*1.2;
  const cx = sh2[0] + 8 + shake, cy = shY + 2 + Math.abs(shake)*.4, tan = '#d8d0b8';
  ell(cx, cy, 13 - f1*.8, 15 + f2*.6, tan);
  // bultos que empujan la tela desde adentro
  if (f1 > .05){ const bx = cx + 7 + f1*4, by = cy - 8 - f1*2; ell(bx, by, 4 + f1*2.5, 4.5 + f1*2.5, tan); // una cara apretada contra la tela
    if (f1 > .35){ put(bx - 2, by - 1, '#8a7e62'); put(bx + 1, by - 1, '#8a7e62'); rect(bx - 1, by + 2, 3, 1, '#7a6e52'); } }
  if (f2 > .05){ const bx = cx + 10 + f2*5, by = cy + 4; ell(bx, by, 3 + f2*2, 3.5 + f2, tan); for (let i = 0; i < 3; i++) ell(bx + 2 + f2*2.5, by - 3 + i*2.6, 1.3 + f2*.6, 1.1, tan); } // una mano con los dedos marcados
  if (f3 > .05) ell(cx - 6, cy + 9 + f3*2, 3 + f3*2, 3 + f3*1.5, tan); // un codazo abajo
  speck(cx - 15, cy - 17, 34, 34, ['#a89a78', '#c8bea0', '#8a7a58'], 120);
  line(cx - 10, cy - 12, cx + 10, cy + 12, '#8a7a58'); rect(cx - 6, cy - 8, 7, 5, '#b88a4a'); rect(cx + 2, cy + 4, 8, 6, '#c8a060');
  // nudo arriba y sangre que se filtra por abajo
  rect(cx - 3, cy - 16, 6, 2, '#6a5a3a'); line(cx - 1, cy - 16, cx - 3, cy - 20, '#6a5a3a'); line(cx + 1, cy - 16, cx + 3, cy - 19, '#6a5a3a');
  for (let i = 0; i < 9; i++){ const x = Math.round(cx - 4 + hsh(i, 91)*12), y = Math.round(cy + 10 + hsh(i, 97)*4); if (get(x, y)) put(x, y, i % 2 ? '#7a1a14' : '#5a0c0a'); }
  drip(Math.round(cx + 2), Math.round(cy + 14), 3 + Math.round(f2*3)); }
// bolsón roto (después de descargar): la tela vacía cuelga del hombro, rajada, con jirones
function tornSack(h){ const {sh2, shY} = h, cx = sh2[0] + 7, cy = shY + 4, tan = '#c8bea0';
  poly([[cx - 6, cy - 12],[cx + 5, cy - 11],[cx + 8, cy + 6],[cx + 3, cy + 16],[cx - 4, cy + 12],[cx - 8, cy]], tan, {b:.6, v:.3});
  for (let j = -4; j < 10; j++) for (let i = -2; i < 3; i++) if (Math.abs(i) < 2 - j/12 && get(cx + i + Math.round(j*.2), cy + j)) put(cx + i + Math.round(j*.2), cy + j, j % 3 ? '#2a2016' : '#3a2e20'); // la rajadura
  for (let k = 0; k < 4; k++){ const x = cx - 4 + k*3, L = 4 + Math.round(hsh(k, 3)*6); for (let i = 0; i < L; i++) put(x + Math.round(Math.sin(i*.6 + PH*12 + k)*1), cy + 13 + i, i % 2 ? '#a89a78' : '#c8bea0'); } // jirones que cuelgan
  speck(cx - 8, cy - 12, 16, 28, ['#a89a78', '#8a7a58'], 50); rect(cx - 3, cy - 13, 6, 2, '#6a5a3a');
  for (let i = 0; i < 6; i++){ const x = Math.round(cx - 6 + hsh(i, 9)*12), y = Math.round(cy + hsh(i, 11)*14); if (get(x, y)) put(x, y, i % 2 ? '#7a1a14' : '#5a0c0a'); } }
const CHOSEN = [['LA TOPADORA', 'topadora', 4], ['LA SIRENA', 'sirena', 4], ['EL CIRUJA', 'ciruja', 0], ['EL QUÍMICO', 'quimico', 0], ['EL FISCAL', 'fiscal', 2]];

// ---- generador para el juego: cuadros de caminata recortados, anclados en los pies ----
function bossFrames(id, idx, k, N, variant, NI = 0){ const fr = [];
  for (let f = 0; f < N + NI; f++){ IDLE = null; PH = f/N; if (f >= N){ const t = (f - N)/NI; PH = t; IDLE = t < .55 ? Math.sin(t/.55*Math.PI/2)**2 : Math.cos((t - .55)/.45*Math.PI/2)**2; } /* inhala despacio (55%) y suelta el aire más rápido */ const s = Object.assign({}, BOSS_OPTS[id][idx]); s.k = (s.k || 1) + .1; s._seed = 300 + k*1000; s.growl = variant === 'growl';
    if (id === 'ciruja') s.behind = variant === 'torn' ? tornSack : struggleSack;
    if (id === 'sirena') s.after = h => { staticArcs(h.sh2[0] + 8, h.shY - 30, 7, 3); staticArcs(h.hf[0] - 5, h.hf[1] - 13, 4, 1); };
    if (id === 'quimico') s.after = h => { const sk = '#7a9a52'; suitTear(h.shX - 7, h.shY + 2, 8, 6, sk); suitTear(h.hipX - 7, h.hipY + 7, 6, 8, sk); suitTear(h.ef[0] - 3, h.ef[1] - 2, 5, 5, sk); suitTear(h.hipX + 3, h.hipY + 15, 5, 7, sk); suitTear(h.hx - 1, h.hy - 7, 6, 5, sk); suitTear(h.hipX - 2, h.shY + 8, 5, 4, sk); smoke(h.sh2[0] + 6, h.shY - 8); };
    seed = 1000 + k*7*77; newBuf(); FX = []; body(s); finish(); for (const [x, y, c] of FX) if (x >= 0 && y >= 0 && x < SW && y < SH) BUF[y*SW + x] = c; fr.push(BUF.slice()); } IDLE = null;
  // recorte común a todos los cuadros, centrado en los pies (x = 39)
  let x0 = SW, x1 = 0, y0 = SH; for (const B of fr) for (let y = 0; y < SH; y++) for (let x = 0; x < SW; x++) if (B[y*SW + x]){ x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); }
  const ax = 39, half = Math.max(ax - x0, x1 + 1 - ax), cw = half*2, chh = SH - y0, cx0 = ax - half;
  return fr.map(B => { const c = document.createElement('canvas'); c.width = cw; c.height = chh; const x = c.getContext('2d'), im = x.createImageData(cw, chh);
    for (let y = 0; y < chh; y++) for (let xx = 0; xx < cw; xx++){ const sx = cx0 + xx, col = sx >= 0 && sx < SW ? B[(y0 + y)*SW + sx] : null; if (!col) continue; const [r, g, b2] = hx(col), i = (y*cw + xx)*4; im.data[i] = r; im.data[i + 1] = g; im.data[i + 2] = b2; im.data[i + 3] = 255; }
    x.putImageData(im, 0, 0); return c; }).reduce((a, c, i) => { (i < N ? a : a.idle).push(c); return a; }, Object.assign([], {idle:[]})); }
return {bossFrames, CHOSEN};
})();

// los cuadros reemplazan a los jefes viejos (estadísticas iguales, en data.js)
(function(){ const N = 12, NI = 16, ids = {topadora:['topadora', 4], sirena:['sirena', 4], ciruja:['ciruja', 0], quimico:['quimico', 0], fiscal:['fiscal', 2]}; let k = 0;
  for (const id in ids){ const [bid, idx] = ids[id], kk = k++, f = BOSSART.bossFrames(bid, idx, kk, N, undefined, NI); BSPR[id] = {f, w:f.map(whiteOf), fi:f.idle, wi:f.idle.map(whiteOf), dead:darkOf(f[0]), giant:true, sc:.92};
    if (id === 'ciruja'){ const t = BOSSART.bossFrames(bid, idx, kk, N, 'torn', NI); BSPR[id].torn = t; BSPR[id].tornW = t.map(whiteOf); BSPR[id].tornI = t.idle; BSPR[id].tornWI = t.idle.map(whiteOf); }
    if (id === 'ciruja' || id === 'sirena'){ const gr = BOSSART.bossFrames(bid, idx, kk, N, 'growl', NI); BSPR[id].growl = gr; BSPR[id].growlW = gr.map(whiteOf); BSPR[id].growlI = gr.idle; BSPR[id].growlWI = gr.idle.map(whiteOf); } } })();
