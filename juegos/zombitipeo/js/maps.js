// Mapas originales del proyecto. Cada mapa tiene una capa fija (bake, se dibuja una vez) y una capa animada (anim, cada cuadro).
// Coordenadas en el lienzo de 480x270. El campo de juego va de y=14 a y=232.
(function(){
const W = 480, H = 270, TOP = 14, BOT = 232;
function mul(seed){ let a = seed>>>0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a>>>15, 1 | a); t = t + Math.imul(t ^ t>>>7, 61 | t) ^ t; return ((t ^ t>>>14)>>>0)/4294967296; }; }
const P = (x) => ({ _x:x,
  R:(a,b,w,h,c) => { x.fillStyle = c; x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h)); },
  C:(a,b,r,c) => { x.fillStyle = c; x.beginPath(); x.arc(a,b,r,0,7); x.fill(); },
  G:(y0,y1,c0,c1,x0=0,w=W) => { const g = x.createLinearGradient(0,y0,0,y1); g.addColorStop(0,c0); g.addColorStop(1,c1); x.fillStyle = g; x.fillRect(x0,y0,w,y1-y0); },
  T:(s,a,b,c,size=6) => { x.fillStyle = c; x.font = '700 '+size+'px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s,a,b); }
});
const sway = (t, ph=0, amp=1) => Math.sin(t*1.6 + ph) * amp;

// ---------- utilidades de dibujo compartidas ----------
function tree(p, x, y, t, r, big=1){ // árbol con copa que se mece
  p.R(x-2*big, y-22*big, 4*big, 24*big, '#6b4a2e'); p.R(x-2*big, y-22*big, 1*big, 24*big, '#8a6440');
  const s = sway(t, x*.1, 1.6*big);
  p.C(x+s, y-30*big, 13*big, '#2f7a34'); p.C(x-8*big+s*.8, y-24*big, 9*big, '#2a6a2e'); p.C(x+9*big+s*.9, y-25*big, 9*big, '#2a6a2e');
  p.C(x-3*big+s, y-35*big, 8*big, '#3f9442'); p.C(x+4*big+s*1.1, y-31*big, 6*big, '#52a84e');
}
function plant(p, x, y, kind, t, ph){
  const s = sway(t, ph, .8);
  p.R(x-5, y-6, 10, 7, '#b8603a'); p.R(x-5, y-6, 10, 2, '#d47a4e'); p.R(x-4, y+1, 8, 1, '#7a3a22');
  if (kind === 0){ for (let i=-2;i<=2;i++){ p.R(x+i*2+s*(1-Math.abs(i)*.2), y-14+Math.abs(i)*2, 2, 9-Math.abs(i)*2, i%2 ? '#3e9a46' : '#57b85a'); } }
  else if (kind === 1){ p.C(x+s, y-11, 6, '#2e8a3c'); p.C(x-3+s, y-13, 3, '#4fb05a'); p.C(x+2+s, y-15, 2, '#e05a7a'); p.C(x-2+s, y-9, 2, '#f0c040'); }
  else { p.R(x-1, y-18, 2, 13, '#3a7a2e'); p.C(x+s*1.5, y-19, 4, '#5fbf4a'); p.C(x-4+s, y-14, 3, '#3e9a46'); p.C(x+4+s, y-13, 3, '#3e9a46'); }
}

const MAPS = {};

// ===== 1. EL BARRIO (día nublado, vista cenital): barrio abandonado comido por la vegetación =====
function canopy(p, x, y, r, t, ph, light){ const s = Math.sin(t*1.3 + ph)*0.8;
  p.C(x+3, y+r*.55, r*1.05, 'rgba(0,0,0,0.28)');
  p.C(x+s, y, r, light ? '#3f8a3a' : '#2f6e2e'); p.C(x-r*.45+s, y+r*.2, r*.6, light ? '#367e33' : '#2a6228'); p.C(x+r*.45+s, y+r*.15, r*.62, light ? '#367e33' : '#2a6228');
  p.C(x-r*.2+s*1.2, y-r*.35, r*.55, light ? '#5aa84a' : '#438a3c'); p.C(x+r*.25+s*1.2, y-r*.2, r*.4, light ? '#6cbc56' : '#4f9a44');
  for (let i=0;i<6;i++) p.R(x - r*.6 + i*r*.25 + s, y - r*.5 + (i%3)*r*.3, 2, 2, light ? '#86d06a' : '#66b052'); }
function canopySprite(R, seed, light){ const r = mul(seed), S = R*2 + 16, c = document.createElement('canvas'); c.width = S; c.height = S; const x = c.getContext('2d'), p = P(x), m = S/2;
  const blob = (n, rad, dx, dy, col, spread) => { for (let i=0;i<n;i++){ const a = r()*6.28, d = Math.sqrt(r())*R*spread; p.C(m + dx + Math.cos(a)*d, m + dy + Math.sin(a)*d*.9, rad[0] + r()*(rad[1]-rad[0]), col); } };
  const pal = light ? ['#2a5e26','#3c7e33','#58a246','#7cc460','#a2dc80'] : ['#1c4a1c','#2c6628','#3f8636','#5aa648','#82c866'];
  blob(46, [5,9], 0, 2, pal[0], .82); blob(40, [5,8], -1, 0, pal[1], .74); blob(30, [4,7], -3, -3, pal[2], .6); blob(22, [2,5], -5, -6, pal[3], .45); blob(10, [1,2.5], -7, -8, pal[4], .35);
  x.globalCompositeOperation = 'source-atop';
  for (let i=0;i<700;i++){ const px = r()*S, py = r()*S; x.fillStyle = r() < .55 ? 'rgba(10,30,10,0.35)' : 'rgba(170,230,140,0.25)'; x.fillRect(px|0, py|0, 1, 1); }
  for (let i=0;i<60;i++){ const a = r()*6.28, d = R*(.5 + r()*.4); p.R(m + Math.cos(a)*d, m + Math.sin(a)*d, 2, 1, 'rgba(0,0,0,0.25)'); } // huecos entre hojas
  const gr = x.createLinearGradient(0, m - R, 0, m + R); gr.addColorStop(0, 'rgba(255,255,220,0.10)'); gr.addColorStop(.55, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,20,0,0.45)'); x.fillStyle = gr; x.fillRect(0,0,S,S);
  x.globalCompositeOperation = 'source-over'; return c; }
const TREE_SPR = {};
function trunk(p, x, y){ p.C(x+6, y-6, 26, 'rgba(0,10,0,0.16)'); p.C(x+4, y+4, 14, 'rgba(0,0,0,0.18)'); p.R(x-4, y-6, 8, 15, '#5a3a22'); p.R(x-4, y-6, 3, 15, '#7a5232'); p.R(x+2, y-6, 1, 15, '#3e2816');
  p.R(x-9, y+6, 6, 3, '#5a3a22'); p.R(x-12, y+8, 4, 2, '#4a2e1a'); p.R(x+3, y+6, 7, 3, '#5a3a22'); p.R(x+9, y+8, 4, 2, '#4a2e1a'); p.R(x-2, y+8, 3, 3, '#4a2e1a');
  for (let i=0;i<9;i++){ p.R(x - 12 + i*3, y + 7 + (i%3), 1, 3 + (i%2)*2, i%2 ? '#4f8a38' : '#2e5a24'); } }
function stump(p, x, y){ p.C(x+1, y+4, 6, 'rgba(0,0,0,0.25)'); p.R(x-5, y-3, 10, 7, '#6a4a2c'); p.C(x, y-3, 5, '#a07a4e'); p.C(x, y-3, 3, '#8a6440'); p.R(x-7, y+2, 3, 2, '#5a3a22'); p.R(x+4, y+2, 3, 2, '#5a3a22'); }
function tuft(p, x, y, t, ph, c){ const s = Math.sin(t*2 + ph)*0.8; p.R(x+s, y-4, 1, 4, c); p.R(x-2+s*.6, y-3, 1, 3, c); p.R(x+2+s*.7, y-3, 1, 3, c); p.R(x-1, y, 3, 1, 'rgba(0,0,0,0.15)'); }
function fern(p, x, y, sz, c1, c2){ for (let k=0;k<7;k++){ const a = -Math.PI*0.95 + k*Math.PI*0.95/6*2; const L = sz*(k%2 ? .8 : 1);
    for (let j=1;j<=L;j++){ const px = x + Math.cos(a)*j, py = y + Math.sin(a)*j*0.75; p.R(px, py, 1.5, 1.5, j > L*.6 ? c2 : c1); if (j % 2 === 0) p.R(px + Math.cos(a+1.4)*1.5, py + Math.sin(a+1.4)*1.2, 1, 1, c2); } } p.R(x-1, y-1, 2, 2, c1); }
function vine(p, x, y, len, r){ let vx = x, vy = y; for (let i=0;i<len;i++){ vx += (r()-.5)*1.6; vy += 1; p.R(vx, vy, 1, 1, '#2e6428'); if (i % 3 === 0) p.R(vx + (r()<.5?-2:1), vy, 2, 2, i%2 ? '#4f9a44' : '#3f8a3a'); } }
function pot(p, x, y, c){ p.R(x-4, y-3, 8, 6, c || '#9a5a3a'); p.R(x-4, y-3, 8, 1, '#c07a50'); }
function flowers(p, x, y, c){ for (let i=0;i<4;i++){ p.R(x + (i%2)*4 - 2, y + Math.floor(i/2)*3 - 3, 2, 2, c); } p.R(x-1, y, 1, 3, '#2e6428'); p.R(x+1, y-1, 1, 3, '#2e6428'); }
function blades(p, x, y, n, h, r, cols){ for (let i=0;i<n;i++){ const bx = x + (r()-.5)*n*1.2, bh = h*(.5 + r()*.6), lean = (r()-.5)*3; for (let k=0;k<bh;k++) p.R(bx + lean*k/bh, y - k, 1, 1, cols[(k > bh*.6 ? 1 : 0) + (i%2 ? 0 : 0)] ); } }
function bulbBush(p, x, y, r){ // mata alta con capullos rojos/naranjas
  p.C(x+1, y+1, 9, 'rgba(0,0,0,0.25)'); blades(p, x, y, 14, 12, r, ['#2a5a22','#4f9a3a']); blades(p, x, y, 8, 8, r, ['#3a7a2e','#6cbc4e']);
  for (let i=0;i<5;i++){ const sx = x - 7 + i*3.5 + (r()-.5)*2, sh = 12 + r()*6; p.R(sx, y - sh, 1, sh - 4, '#3a6a2a'); p.R(sx-1, y - sh - 2, 3, 3, ['#c0402a','#d8602e','#a8301e'][i%3]); p.R(sx, y - sh - 2, 1, 1, '#f09060'); } }
function flowerPatch(p, x, y, r){ // macizo de hojas oscuras con flores violetas y rosas
  p.C(x+1, y+2, 10, 'rgba(0,0,0,0.25)'); p.C(x, y, 9, '#244e1e'); for (let i=0;i<14;i++){ const a = r()*6.28, d = r()*8; p.R(x + Math.cos(a)*d - 1, y + Math.sin(a)*d*.8 - 1, 3, 2, ['#2e6428','#3f8a3a','#1e4418'][i%3]); }
  const fl = (fx, fy, c, cc) => { p.R(fx-2, fy, 5, 1, c); p.R(fx, fy-2, 1, 5, c); p.R(fx-1, fy-1, 3, 3, c); p.R(fx, fy, 1, 1, cc); };
  fl(x-4, y-3, '#8a4ad8', '#f0d050'); fl(x+3, y-1, '#d0407a', '#f0a0c0'); fl(x+1, y+4, '#d0407a', '#f0a0c0'); fl(x-5, y+3, '#b05ae0', '#f0d050'); }
function leafCarpet(p, x0, y0, w, h, r, n){ for (let i=0;i<n;i++){ const lx = x0 + r()*w, ly = y0 + r()*h; p.R(lx, ly, 2 + (r()*2|0), 2, ['#2e6428','#3f8a3a','#4f9a44','#1e4418','#5aa84a'][i%5]); if (i % 7 === 0){ let vx = lx, vy = ly; for (let k=0;k<8;k++){ vx += r()*2-.6; vy += r()*2-1; p.R(vx, vy, 1, 1, '#24501e'); } } } }
// camión cisterna abandonado (diseño propio). Mismo lienzo (130x60) y lugar que el camión anterior; el suelo del lienzo es y = 48
function wreckTruck(p0, x, y, r){ const X = p0._x, G = 48, p = Object.assign({}, p0, {
    poly:(pts, c) => { X.fillStyle = c; X.beginPath(); X.moveTo(pts[0][0], pts[0][1]); for (const q of pts.slice(1)) X.lineTo(q[0], q[1]); X.closePath(); X.fill(); },
    line:(a, b, c2, d, c, w=1) => { X.strokeStyle = c; X.lineWidth = w; X.beginPath(); X.moveTo(a, b); X.lineTo(c2, d); X.stroke(); },
    E:(cx, cy, rx, ry, c) => { X.fillStyle = c; X.beginPath(); X.ellipse(cx, cy, rx, ry, 0, 0, 7); X.fill(); },
    V:(x0, y0, w, h, a, b) => { const g = X.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, a); g.addColorStop(1, b); X.fillStyle = g; X.fillRect(x0, y0, w, h); } });
  // sombra realista: una mancha blanda que se corre hacia abajo a la derecha y sombras de contacto bien oscuras bajo las ruedas y el chasis
  { const g = X.createRadialGradient(72, G + 2, 6, 72, G + 2, 62); g.addColorStop(0, 'rgba(0,0,0,0.5)'); g.addColorStop(.55, 'rgba(0,0,0,0.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); X.save(); X.translate(72, G + 2); X.scale(1, .11); X.translate(-72, -(G + 2)); X.fillStyle = g; X.beginPath(); X.arc(72, G + 2, 62, 0, 7); X.fill(); X.restore(); }
  p.E(78, G - 1, 44, 2.2, 'rgba(0,0,0,0.35)');
  // charco de agua (azul) con brillo
  p.E(76, G + 2.5, 15, 2.6, 'rgba(40,90,150,0.55)'); p.E(76, G + 2.3, 11, 1.8, 'rgba(70,140,210,0.6)'); p.E(73, G + 2, 5, .9, 'rgba(190,225,255,0.55)'); p.R(82, G + 2, 3, 1, 'rgba(220,240,255,0.5)');
  const rust = (x0, y0, w, h, n) => { for (let i=0;i<n;i++){ const rx = x0 + r()*w, ry = y0 + r()*h, k = 2 + (r()*5|0); for (let j=0;j<k;j++) p.R(rx + (r()-.5)*4, ry + (r()-.5)*3, 1 + (r()<.3), 1, ['rgba(122,68,38,0.75)','rgba(142,85,48,0.7)','rgba(100,55,30,0.8)','rgba(160,100,58,0.6)'][(i+j)%4]); if (r() < .35) p.R(rx, ry + 1, 1, 2 + r()*4, 'rgba(110,60,30,0.4)'); } };
  const streaks = (x0, y0, w, h, n) => { for (let i=0;i<n;i++) p.R(x0 + r()*w, y0 + r()*3, 1, 3 + r()*h, 'rgba(90,50,25,0.42)'); };
  const wheel = (cx, rr) => { const cy = G - rr; p.E(cx, G - .5, rr + 1.8, 1.7, 'rgba(0,0,0,0.6)'); p.C(cx, cy, rr, '#141414'); for (let i=0;i<12;i++){ const a = i/12*6.283; p.R(cx + Math.cos(a)*(rr-.6) - .5, cy + Math.sin(a)*(rr-.6) - .5, 1, 1, '#2a2a2a'); }
    p.C(cx, cy, rr*.58, '#6a6a64'); p.C(cx, cy, rr*.58 - 1, '#4a4a46'); p.C(cx - .6, cy - .6, rr*.3, '#8a8a82'); p.C(cx, cy, 1.2, '#222'); for (let i=0;i<5;i++){ const a = i/5*6.283; p.R(cx + Math.cos(a)*rr*.4 - .5, cy + Math.sin(a)*rr*.4 - .5, 1, 1, '#9a9a90'); }
    p.E(cx + rr*.3, cy + rr*.6, rr*.5, rr*.25, 'rgba(90,70,40,0.45)'); };
  const glass = (x0, y0, w, h, broken) => { p.V(x0, y0, w, h, '#2a3a46', '#141c22'); p.line(x0 + 1, y0 + h - 1, x0 + w*.6, y0 + 1, 'rgba(170,200,220,0.35)'); p.line(x0 + 3, y0 + h - 1, x0 + w*.8, y0 + 2, 'rgba(170,200,220,0.18)');
    if (broken){ const cx = x0 + w*.4, cy = y0 + h*.45; for (let i=0;i<6;i++){ const a = i*1.05 + .3; p.line(cx, cy, cx + Math.cos(a)*w*.6, cy + Math.sin(a)*h*.6, 'rgba(220,230,235,0.5)'); } p.C(cx, cy, 1, 'rgba(230,240,245,0.7)'); } };
  const moss = (x0, y0, w, n) => { for (let i=0;i<n;i++){ const mx = x0 + r()*w; p.R(mx, y0 - 1 - r()*2, 2 + r()*3, 2, ['#2e6428','#3f8a3a','#4f9a44','#24501e','#5aa84a'][i%5]); if (i%5===0) p.R(mx, y0 - 3, 1, 1, '#86c86a'); } };
  const hang = (x0, y0, L) => { let vx = x0, vy = y0; for (let i=0;i<L;i++){ vx += (r()-.5)*1.3; vy += 1; p.R(vx, vy, 1, 1, '#24501e'); if (i%3===0) p.R(vx - (r()<.5?1:0), vy, 2, 2, i%2 ? '#4f9a44' : '#3f8a3a'); if (i%7===3) p.R(vx + 1, vy - 1, 2, 1, '#6cbc4e'); } };
  const weeds = (x0, n, hmax) => { for (let i=0;i<n;i++){ const bx = x0 + (r()-.5)*14, bh = 3 + r()*(hmax || 7), lean = (r()-.5)*3; for (let k=0;k<bh;k++) p.R(bx + lean*k/bh, G - k, 1, 1, k > bh*.6 ? '#5a9a40' : '#2e5a24'); } };
  // chasis y cisterna
  p.R(42, G - 9, 74, 4, '#1e1e1c');
  const tx = 44, ty = 14, tw = 72, th = 26;
  p.R(tx + 6, ty + th - 2, 6, 7, '#2a2a28'); p.R(tx + 56, ty + th - 2, 6, 7, '#2a2a28');
  { const g = X.createLinearGradient(0, ty, 0, ty + th); g.addColorStop(0, '#d8dad6'); g.addColorStop(.25, '#f2f4f0'); g.addColorStop(.6, '#a6aaa4'); g.addColorStop(1, '#5e625e'); X.fillStyle = g;
    X.beginPath(); X.moveTo(tx + 5, ty); X.lineTo(tx + tw - 5, ty); X.quadraticCurveTo(tx + tw + 2, ty + th/2, tx + tw - 5, ty + th); X.lineTo(tx + 5, ty + th); X.quadraticCurveTo(tx - 2, ty + th/2, tx + 5, ty); X.fill(); }
  for (let k=1;k<4;k++){ p.R(tx + k*18, ty, 2, th, 'rgba(60,64,60,0.45)'); p.R(tx + k*18 + 2, ty + 1, 1, th - 2, 'rgba(255,255,255,0.35)'); }
  p.R(tx + 10, ty + 11, 50, 4, 'rgba(200,110,40,0.65)'); p.R(tx + 10, ty + 11, 50, 1, 'rgba(255,200,140,0.5)');
  p.poly([[tx + 40, ty + 4], [tx + 45, ty + 9], [tx + 40, ty + 14], [tx + 35, ty + 9]], '#e07a24'); p.poly([[tx + 40, ty + 6], [tx + 43, ty + 9], [tx + 40, ty + 12], [tx + 37, ty + 9]], '#f0a040'); p.R(tx + 39.5, ty + 7, 1, 3, '#2a1a10'); p.R(tx + 39.5, ty + 11, 1, 1, '#2a1a10');
  p.R(tx + 22, ty - 3, 10, 3, '#8a8e8a'); p.R(tx + 22, ty - 3, 10, 1, '#c0c4c0'); p.R(tx + 50, ty - 2, 6, 2, '#8a8e8a');
  for (let i=0;i<7;i++) p.R(tx + tw - 4, ty + 4 + i*3, 3, 1, '#4a4e4a'); p.R(tx + tw - 4, ty + 3, 1, 22, '#4a4e4a'); p.R(tx + tw - 1, ty + 3, 1, 22, '#4a4e4a');
  p.E(tx + 30, ty + 20, 5, 3, 'rgba(0,0,0,0.18)'); p.E(tx + 29, ty + 19, 3, 2, 'rgba(255,255,255,0.25)'); p.E(tx + 58, ty + 7, 3, 2, 'rgba(0,0,0,0.18)');
  streaks(tx + 4, ty + 2, tw - 8, 18, 22); rust(tx + 2, ty + th - 8, tw - 4, 7, 20); rust(tx + 8, ty + 1, 24, 6, 6);
  // agujero con pérdida de agua: mancha húmeda que baja por el costado hasta el borde de abajo (de ahí cae la gota)
  p.C(tx + 32, ty + 17, 1.3, '#1a1e22'); p.R(tx + 31, ty + 18, 3, 1, 'rgba(60,110,170,0.6)'); for (let k=0;k<8;k++) p.R(tx + 32 + (k%2 ? 0 : .5), ty + 18 + k, 1, 1, k%2 ? 'rgba(80,140,210,0.55)' : 'rgba(150,200,240,0.5)'); p.R(tx + 31, ty + 25, 3, 1, 'rgba(100,160,220,0.6)');
  // cabina
  const L = 16, top = 21;
  p.poly([[L+4, top], [42, top], [42, G-6], [L, G-6], [L, top+9]], '#8e3a2c'); p.V(L, top, 42 - L, 3, '#b85a44', '#8e3a2c'); p.R(40, top, 2, G - 6 - top, '#5e2418'); p.R(L, G - 10, 42 - L, 4, '#5e2418');
  p.poly([[L+5, top+2], [L+13, top+2], [L+13, top+10], [L+1.5, top+10]], '#1a242c'); glass(L+5, top+2, 8, 8, true); p.poly([[L+1.5, top+10], [L+5, top+2], [L+5.5, top+2], [L+2.2, top+10]], 'rgba(0,0,0,0.25)');
  glass(L+15, top+2, 8, 8, false); p.R(L+14, top+2, 1, 10, '#5e2418'); p.R(L+14, top+12, 10, 1, 'rgba(0,0,0,0.35)'); p.R(L+14, top+13, 1, G - 19 - top, 'rgba(0,0,0,0.3)'); p.R(L+21, top+15, 3, 1, '#8a8a82');
  p.R(L+12, top-1, 1, 3, '#2a2a2a'); p.R(L+10, top+1, 3, 4, '#2a2a2a'); p.R(L+10, top+1, 1, 4, '#5a5a56'); p.R(L-1, G-10, 3, 6, '#6a6a64'); p.R(L-1, G-10, 3, 1, '#9a9a92');
  p.R(L+1, top+12, 2, 8, '#2a2a28'); for (let i=0;i<4;i++) p.R(L+1, top+13 + i*2, 2, 1, '#55554e'); p.R(L+1, top+20, 2, 2, '#2a2a28'); p.R(L+3, G - 6, 22, 2, '#1e1e1c');
  rust(18, 26, 22, 16, 12); streaks(18, 22, 22, 10, 8);
  wheel(24, 6); wheel(84, 6); wheel(98, 6);
  // deterioro: musgo y pasto encima, enredaderas que caen, una mata que creció sobre la cisterna, yuyos que tapan las ruedas
  moss(tx + 6, ty, 40, 30); moss(L + 3, top, 20, 12); moss(tx + 2, ty + th, 60, 10);
  for (let i=0;i<16;i++){ const bx = tx + 12 + r()*14, bh = 2 + r()*6; for (let k=0;k<bh;k++) p.R(bx + (r()-.5), ty - 1 - k, 1, 1, k > bh*.5 ? '#6cbc4e' : '#2e6428'); } p.C(tx + 18, ty - 3, 3, '#2e6428'); p.C(tx + 21, ty - 4, 2.5, '#3f8a3a'); p.R(tx + 19, ty - 7, 2, 2, '#c0402a'); p.R(tx + 23, ty - 6, 1, 1, '#f0d050');
  hang(tx + 8, ty + 1, 14); hang(tx + 20, ty + 1, 18); hang(tx + 47, ty + 1, 10); hang(tx + 60, ty + 2, 15); hang(L + 6, top, 9); hang(L + 18, top, 7);
  for (let k=0;k<3;k++){ let vx = 28 + k*30, vy = G - 1; for (let i=0;i<10;i++){ vx += (r()-.3); vy -= 1; p.R(vx, vy, 1, 1, '#24501e'); if (i%3===1) p.R(vx, vy, 2, 2, '#4f9a44'); } } // trepadoras desde el suelo
  weeds(24, 16, 9); weeds(84, 14, 8); weeds(98, 12, 8); weeds(50, 12, 6); weeds(112, 10, 7); weeds(14, 8, 6);
}
// gota que cae del agujero de la cisterna al charco y salpica (se dibuja encima del camión)
function truckDrip(c, pr, t){ const L = (t % 1.25)/1.25, X0 = pr.x + 76.5, Y0 = pr.y + 40.5, Y1 = pr.y + 50; c.save();
  if (L < .28){ const k = L/.28, sw = 1 + k*.6; c.fillStyle = 'rgba(140,200,255,0.9)'; c.fillRect(X0 - .5, Y0 - .5, 1, sw); } // la gota se junta en el borde
  else if (L < .5){ const k = (L - .28)/.22, yy = Y0 + (Y1 - Y0)*k*k; c.fillStyle = 'rgba(150,210,255,0.95)'; c.fillRect(X0 - .5, yy - 1, 1, 2); c.fillStyle = 'rgba(220,240,255,0.9)'; c.fillRect(X0 - .5, yy - 1, 1, 1); } // cae acelerando
  else if (L < .85){ const k = (L - .5)/.35, a = 1 - k; c.globalAlpha = a; c.strokeStyle = 'rgba(170,215,255,0.9)'; c.lineWidth = .7; c.beginPath(); c.ellipse(X0, Y1, 1 + k*5, .4 + k*1.3, 0, 0, 7); c.stroke(); // anillo
    c.fillStyle = 'rgba(190,230,255,0.95)'; for (const [dx, up] of [[-1, 1], [1, 1], [-.5, 1.4], [.6, 1.2]]){ const px = X0 + dx*k*4, py = Y1 - Math.sin(Math.min(1, k*1.6)*Math.PI)*2.6*up; c.fillRect(px - .5, py - .5, 1, 1); } } // salpicadura
  c.restore(); }
function x2(p, x, y, w, h){ p.R(x, y + h/2, w, 1, 'rgba(0,0,0,0.25)'); }
// --- tres arbustos nuevos (diseño propio) ---
function tallGrass(p, x, y, r){ p.C(x, y, 8, 'rgba(0,0,0,0.22)'); for (let i=0;i<16;i++){ const bx = x - 8 + i, bh = 10 + r()*12, lean = (i-8)*.35 + (r()-.5)*2; for (let k=0;k<bh;k++) p.R(bx + lean*k/bh, y - k, 1, 1, k < bh*.35 ? '#24481c' : k < bh*.75 ? '#3f7a30' : '#5a9a40'); } }
function fanFern(p, x, y, r){ p.C(x, y, 8, 'rgba(0,0,0,0.22)'); for (let i=0;i<11;i++){ const a = -Math.PI/2 + (i-5)*.22, L = 9 + r()*6; for (let k=0;k<L;k++){ const px = x + Math.cos(a)*k, py = y + Math.sin(a)*k; p.R(px, py, 1, 1, k < L*.4 ? '#3a7a30' : '#6cb85a'); if (k > 2 && k%2===0){ p.R(px-1, py, 1, 1, '#4f9a44'); p.R(px+1, py, 1, 1, '#8ad070'); } } } }
function roundBush(p, x, y, r){ p.C(x+1, y-5, 10, 'rgba(0,0,0,0.25)'); p.C(x, y-7, 9, '#244e1e'); p.C(x-3, y-9, 6, '#2e6428'); p.C(x+3, y-8, 6, '#2e6428'); p.C(x-1, y-11, 5, '#3f8a3a');
  for (let i=0;i<40;i++){ const a = r()*6.28, d = r()*8; p.R(x + Math.cos(a)*d, y - 7 + Math.sin(a)*d, 1, 1, ['#1a3c16','#4f9a44','#2a5a24','#66b052'][i%4]); } p.R(x-4, y-14, 2, 1, '#86c86a'); }
function plantSprite(fn, seed){ const c = document.createElement('canvas'); c.width = 36; c.height = 36; fn(P(c.getContext('2d')), 18, 32, mul(seed)); return c; }
MAPS.barrio = { name:'EL BARRIO', lane:[52, 226], bossY:212, player:{x:30, y:130}, wallX:56, tufts:[],
  bake(x){ const p = P(x), r = mul(11);
    // pasto base con manchas
    p.R(0, TOP, W, BOT-TOP, '#3b6a2c');
    for (let i=0;i<260;i++) p.C(60 + r()*W, TOP + r()*(BOT-TOP), 2 + r()*5, ['#3a682b','#3e6e2d','#386629','#40712e'][i%4]);
    for (let i=0;i<3200;i++) p.R(60 + r()*W, TOP + r()*(BOT-TOP), 1, 1 + (r()*2|0), ['#4f8a38','#2e5a24','#5a9840','#2a5020'][i%4]);
    for (let i=0;i<260;i++){ const gx = 62 + r()*W, gy = 48 + r()*(BOT-48); if (gy > 74 && gy < 110) continue; blades(p, gx, gy, 4 + (r()*4|0), 4 + r()*5, r, [['#2a5020','#4f8a38'],['#2e5a24','#5a9840'],['#24481c','#3f7a30']][i%3]); }
    // hilera superior: fachadas arruinadas (quedan detrás del HUD) y un muro bajo con jardineras
    for (let i=0;i<10;i++){ const bx = 58 + i*44, bw = 43, col = ['#8a807a','#7a5e52','#6a707a','#7e7a68','#8a6e60','#5e6268'][i%6];
      p.R(bx, 0, bw, 30, col); p.R(bx, 0, bw, 2, 'rgba(255,255,255,0.12)'); for (let k=0;k<26;k++) p.R(bx + r()*bw, r()*28, 2, 1, 'rgba(0,0,0,0.12)');
      if (i%3 === 1) for (let yy=2; yy<28; yy+=4) for (let xx=bx; xx<bx+bw; xx+=8) p.R(xx + (yy%8?4:0), yy, 7, 3, 'rgba(120,50,40,0.35)'); // ladrillo
      const kind = i % 4;
      if (kind === 0){ for (let k=0;k<2;k++){ p.R(bx+5+k*20, 6, 12, 14, '#2a3440'); p.R(bx+5+k*20, 6, 12, 2, '#9ab0c0'); p.R(bx+10+k*20, 6, 1, 14, '#5a6a7a'); } }
      if (kind === 1){ p.R(bx+14, 8, 14, 20, '#4a3424'); p.R(bx+16, 10, 10, 18, '#5e4430'); p.R(bx+23, 18, 2, 2, '#c8a050'); p.R(bx+4, 8, 8, 8, '#2a3440'); p.R(bx+31, 8, 8, 8, '#2a3440'); }
      if (kind === 2){ p.R(bx+4, 4, 34, 10, '#4a2626'); p.R(bx+5, 5, 32, 8, '#5e2e2e'); p.T(['BAR','KIOSCO','ALMACÉN','TALLER'][(i>>1)%4], bx+21, 9, '#d88a7a', 6); p.R(bx+6, 16, 30, 12, '#1a2028'); p.R(bx+6, 16, 30, 1, '#7a8a9a'); for (let k=0;k<4;k++) p.R(bx+8+k*8, 20, 4, 3, 'rgba(160,190,210,0.25)'); }
      if (kind === 3){ p.R(bx+6, 6, 14, 12, '#0e0e10'); p.R(bx+8, 8, 3, 6, '#3a4a5a'); p.R(bx+14, 10, 4, 3, '#3a4a5a'); p.R(bx+26, 6, 12, 12, '#2a3440'); p.R(bx+26, 6, 12, 2, '#9ab0c0'); } // ventana rota
      vine(p, bx + 3 + r()*36, 0, 12 + r()*14, r); if (r() < .5) vine(p, bx + 10 + r()*24, 0, 8 + r()*10, r);
      p.R(bx + bw, 0, 1, 30, 'rgba(0,0,0,0.35)');
    }
    p.R(58, 30, W, 3, '#3a3632'); // sombra al pie de las fachadas
    for (let i=0;i<12;i++){ const mx = 58 + i*36; p.R(mx, 31, 34, 14, '#8a8a7e'); p.R(mx, 31, 34, 2, '#a8a89a'); p.R(mx, 43, 34, 2, '#5e5e54'); p.R(mx+34, 31, 2, 14, '#4a4a42');
      for (let k=0;k<6;k++) p.R(mx + r()*32, 33 + r()*9, 2, 1, ['#6a6a5e','#4f8a38'][k%2]);
      p.R(mx+3, 33, 28, 5, '#4a3e2e'); fern(p, mx+10, 35, 6, '#2e6428', '#56a046'); fern(p, mx+24, 35, 5, '#3f8a3a', '#6cbc56'); if (i%3 === 0) flowers(p, mx+17, 37, '#9a5ae0');
      if (i%2) vine(p, mx + 6 + r()*20, 38, 6 + r()*5, r); }
    p.R(58, 45, W, 2, 'rgba(0,0,0,0.25)');
    // calle rota con pasto en las grietas
    p.R(60, 77, W, 30, '#2b2e30'); p.R(60, 77, W, 2, '#4a4e50'); p.R(60, 105, W, 2, '#4a4e50');
    for (let xx=70; xx<W; xx+=22) p.R(xx, 91, 11, 1, '#5a5e60');
    for (let i=0;i<34;i++){ let cx = 64 + r()*W, cy = 79 + r()*26; x.strokeStyle = '#1a1c1e'; x.lineWidth = 1; x.beginPath(); x.moveTo(cx, cy); for (let k=0;k<3;k++){ cx += r()*8-2; cy += r()*6-3; x.lineTo(cx, cy); } x.stroke(); }
    for (let i=0;i<40;i++) p.R(64 + r()*W, 78 + r()*28, 2, 2, ['#3f7a34','#4f8a3a'][i%2]);
    for (let i=0;i<60;i++) p.R(444 + r()*36, 78 + r()*28, 2, 2, ['#3f7a34','#4f8a3a','#2e6428'][i%3]); // pasto que invade la calle a la derecha
    for (let i=0;i<90;i++){ const k = r(), vx = 58 + Math.pow(k, 1.6)*80, vy = 76 + r()*32, edge = vy < 82 || vy > 101; if (!edge && vx > 96 && r() < .6) continue;
      p.C(vx, vy, 2 + (1-k)*3, ['#1e4418','#24501e','#2e6428'][i%3]); }
    for (let i=0;i<160;i++){ const k = r(), vx = 58 + Math.pow(k, 1.6)*80, vy = 76 + r()*32; p.R(vx, vy, 2, 2, ['#3f8a3a','#4f9a44','#5aa84a','#2e6428'][i%4]); if (i%9===0) p.R(vx, vy, 1, 1, '#86c86a'); }
    for (let k=0;k<6;k++){ let vx = 100 + r()*20, vy = 77 + r()*30; for (let i=0;i<18;i++){ vx += 1; vy += (r()-.5)*2; p.R(vx, vy, 1, 1, '#24501e'); if (i%4===0) p.R(vx, vy-1, 2, 2, '#4f9a44'); } } // zarcillos sobre el asfalto
    { const c = document.createElement('canvas'); c.width = 130; c.height = 60; wreckTruck(P(c.getContext('2d')), 46, 14, mul(77)); MAPS.barrio.props = [{img:c, x:314, y:64, baseY:112, after:truckDrip}]; }
    MAPS.barrio.truckProp = MAPS.barrio.props[0];
    // columna izquierda, vista desde arriba: casa, techo de tablas, calle con auto, terraza del jugador, frente con cajero, galpón
    p.R(0, 0, 54, BOT, '#4a4640');
    const tile = (x0, y0, w, h, c, e) => { p.R(x0, y0, w, h, c); p.R(x0, y0, w, 1, e); p.R(x0, y0+h-1, w, 1, 'rgba(0,0,0,0.3)'); };
    // casa gris clara
    tile(0, 0, 50, 26, '#b8b0b0', '#d4ccca'); for (let k=0;k<3;k++){ p.R(4+k*15, 4, 10, 12, '#3a4654'); p.R(4+k*15, 4, 10, 2, '#a8bccc'); p.R(8+k*15, 4, 1, 12, '#5a6a7a'); p.R(4+k*15, 16, 10, 2, '#8a8080'); }
    for (let k=0;k<30;k++) p.R(r()*50, r()*24, 1, 1, 'rgba(0,0,0,0.15)'); p.R(0, 24, 50, 3, '#6a6260'); fern(p, 6, 26, 6, '#2e6428', '#56a046');
    // techo de tablas de madera con enredadera y macetas
    tile(0, 27, 50, 30, '#7a5636', '#9a7048'); for (let k=0;k<7;k++) p.R(0, 30 + k*4, 50, 1, '#5a3e26'); for (let k=0;k<18;k++) p.R(r()*48, 29 + r()*26, 3, 1, '#8a6440');
    p.R(4, 40, 16, 10, '#5a3e26'); p.R(5, 41, 14, 8, '#2a2018'); p.R(10, 44, 4, 2, '#e0a040'); // claraboya rota
    vine(p, 22, 27, 26, r); vine(p, 28, 27, 22, r); vine(p, 25, 27, 24, r);
    fern(p, 42, 50, 8, '#2e6428', '#56a046'); pot(p, 8, 54); flowers(p, 8, 50, '#c05ae0');
    // jardineras sobre la vereda
    tile(0, 58, 50, 18, '#6e6a5e', '#8a867a'); for (let k=0;k<3;k++){ p.R(2+k*16, 60, 14, 14, '#4a3e2e'); p.R(2+k*16, 60, 14, 1, '#7a6e5e'); } fern(p, 9, 66, 5, '#3f8a3a', '#6cbc56'); fern(p, 41, 66, 6, '#2e6428', '#56a046'); flowers(p, 25, 68, '#e07a3a');
    // tramo de calle con auto rojo abandonado y cartel
    p.R(0, 77, 54, 30, '#2b2e30'); p.R(0, 77, 54, 2, '#4a4e50'); p.R(0, 105, 54, 2, '#4a4e50'); for (let xx=6; xx<54; xx+=18) p.R(xx, 91, 9, 1, '#5a5e60');
    p.R(2, 82, 20, 12, 'rgba(0,0,0,0.3)'); p.R(0, 80, 20, 12, '#8a2e22'); p.R(0, 80, 20, 2, '#a84a3a'); p.R(4, 82, 10, 4, '#2a3640'); p.R(4, 88, 10, 3, '#5a1e16'); p.C(10, 84, 3, '#3f8a3a'); p.C(16, 88, 2, '#9a5ae0');
    x.strokeStyle = '#1a1c1e'; x.beginPath(); x.moveTo(24, 79); x.lineTo(28, 86); x.lineTo(26, 94); x.stroke();
    p.R(43, 92, 1, 14, '#7a7a7a'); p.R(36, 92, 16, 5, '#2e7a4e'); p.R(36, 92, 16, 1, '#4a9a6a'); p.T('MAZA', 44, 94.5, '#e8f0e8', 4);
    // terraza del jugador
    tile(0, 108, 50, 38, '#857c72', '#a39a8e'); for (let k=0;k<5;k++) p.R(k*11, 109, 1, 36, '#736a60'); for (let k=0;k<3;k++) p.R(0, 118 + k*10, 50, 1, '#736a60');
    p.R(0, 108, 3, 38, '#5e564e'); p.R(47, 108, 3, 38, '#5e564e'); for (let k=0;k<20;k++) p.R(r()*48, 110 + r()*34, 2, 1, 'rgba(60,110,50,0.35)');
    fern(p, 10, 114, 7, '#2e6428', '#56a046'); fern(p, 24, 113, 5, '#3f8a3a', '#6cbc56'); p.R(36, 112, 10, 7, '#6a6a6a'); p.R(37, 113, 8, 2, '#8a8a8a'); // caja de herramientas
    fern(p, 6, 140, 6, '#2e6428', '#56a046'); flowers(p, 16, 142, '#e04a6a'); vine(p, 2, 108, 30, r);
    // frente con cajero y ventana rota
    tile(0, 147, 50, 32, '#c4b48a', '#dccca2'); for (let k=0;k<5;k++) p.R(0, 150 + k*6, 50, 1, '#b0a078');
    p.R(4, 152, 14, 18, '#3a3e44'); p.R(6, 154, 10, 6, '#2a5a6a'); p.R(7, 162, 8, 4, '#5a5e64'); p.R(9, 167, 4, 1, '#1a1a1a'); // cajero
    p.R(24, 152, 22, 14, '#1a1c1e'); p.R(24, 152, 22, 2, '#7a8a9a'); p.R(28, 156, 6, 6, '#4a5a6a'); x.strokeStyle = '#7a8a9a'; x.beginPath(); x.moveTo(34, 154); x.lineTo(40, 162); x.lineTo(44, 156); x.stroke();
    fern(p, 22, 176, 7, '#2e6428', '#56a046'); flowers(p, 6, 176, '#f0d050'); flowers(p, 44, 176, '#e07a3a');
    // patio: poste de luz con cables, galpón de chapa, matas
    tile(0, 180, 50, 52, '#9a8a62', '#b2a276'); for (let k=0;k<26;k++) p.R(r()*48, 182 + r()*48, 2, 2, ['#8a7a52','#a8986c','#4f8a38'][k%3]);
    p.R(20, 182, 2, 22, '#6a5236'); p.R(14, 186, 14, 2, '#6a5236'); x.strokeStyle = 'rgba(20,20,20,0.6)'; x.beginPath(); x.moveTo(14,187); x.quadraticCurveTo(30,196,54,190); x.moveTo(28,187); x.quadraticCurveTo(40,194,54,186); x.stroke();
    p.R(18, 206, 26, 22, '#6a6e72'); p.R(18, 206, 26, 3, '#8a8e92'); for (let k=0;k<6;k++) p.R(18 + k*4, 209, 1, 19, '#5a5e62'); p.R(26, 216, 8, 12, '#3a2e24'); p.R(30, 220, 1, 2, '#c8a050'); // galpón
    p.R(20, 210, 6, 4, '#8a3a2a');
    fern(p, 6, 196, 7, '#3f8a3a', '#6cbc56'); fern(p, 8, 222, 8, '#2e6428', '#56a046'); flowers(p, 46, 200, '#9a5ae0'); flowers(p, 12, 210, '#e04a6a');
    p.R(50, 0, 4, BOT, '#3a3630'); // cordón contra la barricada
    // tocones, flores, arbustos y matas
    for (const [sx,sy] of [[119,134],[234,132],[291,200],[182,226]]) stump(p, sx, sy);
    for (let i=0;i<24;i++){ const fx = 70 + r()*400, fy = 110 + r()*118; if (fy > 76 && fy < 108) continue; const c = ['#9a5ae0','#e07a3a','#e04a6a','#f0d050'][i%4]; p.R(fx, fy, 2, 2, c); p.R(fx+3, fy+1, 2, 2, c); p.R(fx+1, fy+3, 1, 2, '#2e5a24'); }
    // plantas que se mueven con el viento: sprites propios, se ordenan en profundidad con los zombis
    const kinds = [bulbBush, flowerPatch, tallGrass, fanFern, roundBush], sprites = kinds.map((k,i) => [0,1,2].map(v => plantSprite(k, 100 + i*10 + v)));
    const spots = [[96,62,0],[250,64,0],[310,214,0],[460,58,0],[284,114,0],
      [150,124,1],[372,196,1],[452,128,1],[228,60,1],
      [200,120,2],[380,226,2],[470,190,2],[340,64,2],
      [240,226,3],[420,140,3],[76,170,3],
      [190,62,4],[360,160,4],[100,230,4]];
    MAPS.barrio.props = MAPS.barrio.truckProp ? [MAPS.barrio.truckProp] : [];
    for (const [px,py,k] of spots) MAPS.barrio.props.push({img:sprites[k][(px+py)%3], x:px-18, y:py-32, baseY:py, sway:true, ph:px*.035});
    MAPS.barrio.tufts = []; for (let i=0;i<150;i++){ const ty = 36 + r()*196; if (ty > 74 && ty < 110) continue; MAPS.barrio.tufts.push([66 + r()*410, TOP + ty - 14, r()*6, ['#5a9840','#6aa84a','#4f8a38'][i%3]]); }
    trunk(p, 293, 62); trunk(p, 135, 194); trunk(p, 420, 224);
  },
  anim(x, t){ const p = P(x);
    for (const [tx,ty,ph,c] of MAPS.barrio.tufts) tuft(p, tx, ty, t, ph, c);
    x.strokeStyle = 'rgba(190,210,230,0.35)'; x.lineWidth = 1; x.beginPath();
    for (let i=0;i<60;i++){ const ry = (i*53 + t*170) % (BOT-TOP) + TOP, rx = (i*97 - t*30) % W; const xx = rx < 0 ? rx + W : rx; x.moveTo(xx, ry); x.lineTo(xx+1, ry-4); } x.stroke();
    for (let i=0;i<3;i++){ const lx = 293 + Math.sin(t*.8 + i*2)*30 + i*10, ly = TOP + 40 + ((t*12 + i*25) % 60); p.R(lx, ly, 2, 1, '#4f9a44'); }
  },
  fg(x, t){ const p = P(x); // capa delantera: las copas tapan a los zombis que pasan por detrás
    for (const [tx, ty, R, ph, light, seed] of [[293,40,25,0,false,901],[135,172,24,2,false,902],[420,200,26,4,true,903]]){
      const k = seed, spr = TREE_SPR[k] || (TREE_SPR[k] = canopySprite(R, seed, light)); const sw = Math.sin(t*1.1 + ph)*1.2 + Math.sin(t*2.6 + ph)*.4;
      x.drawImage(spr, Math.round(tx - spr.width/2 + sw), Math.round(ty - spr.height/2)); }
    x.fillStyle = 'rgba(20,40,30,0.16)'; x.fillRect(0, TOP, W, BOT-TOP); // luz de día nublado
  }
};

// ===== 2. VIVERO (día) =====
// nube esponjosa: base plana y gris azulada, copos redondos que suben hacia el centro, luz arriba a la izquierda y bordes suaves
function vivCloud(x, cx, cy, seed){ let s0 = seed; const q = () => (s0 = (s0*16807) % 2147483647)/2147483647; const w = 26 + q()*22, n = 9 + (q()*6|0), puffs = [];
  for (let i = 0; i < n; i++){ const t = i/(n - 1), px = cx - w/2 + t*w + (q() - .5)*4, mid = 1 - Math.abs(t - .5)*2, rad = 4 + mid*7 + q()*3, py = cy - mid*6 - q()*2.5; puffs.push([px, py, rad]); }
  for (let i = 0; i < 3; i++){ const px = cx + (q() - .5)*w*.5, rad = 6 + q()*4; puffs.push([px, cy - 8 - q()*4, rad]); }
  const base = cy + 3.5;
  x.save(); x.beginPath(); x.rect(cx - w, cy - 40, w*2, base - (cy - 40)); x.clip(); // base plana
  // sombra de la panza
  for (const [px, py, rad] of puffs){ const g2 = x.createRadialGradient(px, py + rad*.35, 0, px, py + rad*.35, rad*1.15); g2.addColorStop(0, 'rgba(190,205,222,0.85)'); g2.addColorStop(.75, 'rgba(196,210,226,0.55)'); g2.addColorStop(1, 'rgba(200,214,230,0)'); x.fillStyle = g2; x.beginPath(); x.arc(px, py + rad*.35, rad*1.15, 0, 7); x.fill(); }
  // cuerpo blanco
  for (const [px, py, rad] of puffs){ const g2 = x.createRadialGradient(px - rad*.3, py - rad*.35, rad*.1, px, py, rad); g2.addColorStop(0, 'rgba(255,255,255,0.98)'); g2.addColorStop(.6, 'rgba(246,249,252,0.9)'); g2.addColorStop(1, 'rgba(232,240,248,0)'); x.fillStyle = g2; x.beginPath(); x.arc(px, py, rad, 0, 7); x.fill(); }
  // brillo del sol en los copos de arriba
  for (const [px, py, rad] of puffs) if (py < cy - 3){ x.fillStyle = 'rgba(255,255,250,0.5)'; x.beginPath(); x.arc(px - rad*.3, py - rad*.4, rad*.45, 0, 7); x.fill(); }
  x.restore();
  // borde inferior suave
  const gb = x.createLinearGradient(0, base - 3, 0, base + 1); gb.addColorStop(0, 'rgba(180,196,214,0.35)'); gb.addColorStop(1, 'rgba(180,196,214,0)'); x.fillStyle = gb; x.fillRect(cx - w*.55, base - 3, w*1.1, 4); }

// plantas con hojas sombreadas (nervadura, luz arriba, sombra abajo) y vidrios que dejan ver el patio de atrás
function leafPath(x, cx, cy, ang, len, wid){ const ca = Math.cos(ang), sa = Math.sin(ang), px = -sa, py = ca;
  x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo(cx + ca*len*.45 + px*wid, cy + sa*len*.45 + py*wid, cx + ca*len, cy + sa*len); x.quadraticCurveTo(cx + ca*len*.45 - px*wid, cy + sa*len*.45 - py*wid, cx, cy); }
function leaf(x, cx, cy, ang, len, wid, c){ // c: [sombra, medio, luz, nervio]
  leafPath(x, cx, cy, ang, len, wid); x.fillStyle = c[1]; x.fill();
  const ca = Math.cos(ang), sa = Math.sin(ang), px = -sa, py = ca, side = py > 0 ? -1 : 1; // la mitad de abajo va más oscura
  x.save(); leafPath(x, cx, cy, ang, len, wid); x.clip(); x.fillStyle = c[0]; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + ca*len, cy + sa*len); x.lineTo(cx + ca*len*.5 - px*wid*side*2, cy + sa*len*.5 - py*wid*side*2); x.fill();
  x.fillStyle = c[2]; x.globalAlpha = .55; x.beginPath(); x.ellipse(cx + ca*len*.38 + px*wid*.35*side, cy + sa*len*.38 + py*wid*.35*side, len*.22, wid*.28, ang, 0, 7); x.fill(); x.globalAlpha = 1; x.restore();
  x.strokeStyle = c[3]; x.lineWidth = .6; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + ca*len*.92, cy + sa*len*.92); x.stroke(); }
const LV = {dark:['#1b3d1a','#2d5f27','#5f9a46','#4f8a3c'], mid:['#245020','#3c7a30','#7cbc58','#6aa84a'], lime:['#3a6a22','#5c9a34','#a8d870','#8ac454'], sage:['#2c4a34','#4a7058','#8ab494','#6a9878'], red:['#5a1c24','#8a2e38','#c86a6a','#a84a50']};
function tPot(x, cx, by, w, h, c){ const p = P(x); c = c || ['#8a4a2c','#b8653c','#d8875a','#6a3420'];
  x.fillStyle = 'rgba(0,0,0,0.28)'; x.beginPath(); x.ellipse(cx + 2, by + 1, w*.7, 2.2, 0, 0, 7); x.fill();
  x.fillStyle = c[1]; x.beginPath(); x.moveTo(cx - w/2, by - h); x.lineTo(cx + w/2, by - h); x.lineTo(cx + w*.36, by); x.lineTo(cx - w*.36, by); x.fill();
  x.fillStyle = c[3]; x.beginPath(); x.moveTo(cx + w*.12, by - h); x.lineTo(cx + w/2, by - h); x.lineTo(cx + w*.36, by); x.lineTo(cx + w*.06, by); x.fill();
  x.fillStyle = c[2]; x.fillRect(Math.round(cx - w*.38), by - h + 2, 1, h - 3); p.R(cx - w/2 - 1, by - h - 2, w + 2, 3, c[2]); p.R(cx - w/2 - 1, by - h, w + 2, 1, c[3]); p.R(cx - w/2 + 1, by - h - 2, w - 2, 1, '#3a2a1c'); }
function monstera(x, cx, by, s, r){ x.strokeStyle = '#2e5a24'; x.lineWidth = 1; const L = [[-2.2,1],[-1.75,1.15],[-1.35,1.05],[-1.0,1.2],[-0.6,1],[-2.6,.8],[-0.25,.85]];
  for (const [a, k] of L){ const ln = s*k*(.85 + r()*.3), ex = cx + Math.cos(a)*ln*.6, ey = by - 4 + Math.sin(a)*ln*.6; x.beginPath(); x.moveTo(cx, by - 3); x.quadraticCurveTo(cx + Math.cos(a)*ln*.2, ey + 4, ex, ey); x.stroke();
    leaf(x, ex, ey, a + (r()-.5)*.4, ln*.75, ln*.34, r() < .5 ? LV.dark : LV.mid);
    x.fillStyle = 'rgba(20,40,20,0.55)'; for (let i=0;i<3;i++){ const d = ln*(.25 + i*.16); x.fillRect(Math.round(ex + Math.cos(a)*d + Math.cos(a+1.57)*ln*.12), Math.round(ey + Math.sin(a)*d + Math.sin(a+1.57)*ln*.12), 1, 2); } } }
function palm(x, cx, by, s, r){ for (let f=0; f<7; f++){ const a0 = -Math.PI/2 + (f-3)*.36 + (r()-.5)*.1, ln = s*(.8 + r()*.35); let px = cx, py = by - 3, a = a0;
    x.strokeStyle = '#4a6a2a'; x.lineWidth = .8; x.beginPath(); x.moveTo(px, py); const pts = [];
    for (let k=0;k<12;k++){ a += (a0 < -Math.PI/2 ? -1 : 1)*.055; px += Math.cos(a)*ln/12; py += Math.sin(a)*ln/12 + k*.05; x.lineTo(px, py); pts.push([px, py, a]); } x.stroke();
    pts.forEach(([qx, qy, qa], k) => { if (k < 2) return; const ll = 3.8*(1 - k/16); for (const sd of [-1, 1]) leaf(x, qx, qy, qa + sd*1.05 + .35, ll, .9, k % 2 ? LV.mid : LV.lime); }); } }
function snake(x, cx, by, s, r){ for (let i=0;i<7;i++){ const bx = cx - 6 + i*2 + (r()-.5)*1.5, h = s*(.65 + r()*.45), lean = (i - 3)*.6; x.fillStyle = i%2 ? '#2e5a2e' : '#3c6e34';
    x.beginPath(); x.moveTo(bx - 1.3, by - 3); x.quadraticCurveTo(bx + lean*.5 - 1.6, by - h*.6, bx + lean, by - h); x.quadraticCurveTo(bx + lean*.5 + 1.8, by - h*.6, bx + 1.3, by - 3); x.fill();
    x.fillStyle = '#c8c870'; x.fillRect(Math.round(bx + lean*.5 + 1), Math.round(by - h*.75), 1, Math.round(h*.6)); x.fillStyle = 'rgba(160,200,140,0.5)'; for (let k=4;k<h-2;k+=3) x.fillRect(Math.round(bx + lean*k/h - .5), Math.round(by - k), 2, 1); } }
function rosette(x, cx, by, s, r, c){ c = c || LV.sage; for (let ring=0; ring<3; ring++){ const n = 9 - ring*2, ln = s*(1 - ring*.28); for (let i=0;i<n;i++){ const a = -Math.PI + (i + .5)*Math.PI/n + (r()-.5)*.1; leaf(x, cx, by - 3 - ring, a, ln, ln*.42, c); } } x.fillStyle = '#c8e0b0'; x.fillRect(cx - 1, by - 6, 2, 2); }
function bushy(x, cx, by, s, r, pal, flowers){ /* mata que nace de la tierra: tallos desde la base y hojas en cúpula apoyada sobre el borde */ x.strokeStyle = '#3e6a2a'; x.lineWidth = .8; for (let k = -2; k <= 2; k++){ x.beginPath(); x.moveTo(cx + k*.8, by - 2); x.quadraticCurveTo(cx + k*2, by - s*.3, cx + k*3.2, by - s*.5); x.stroke(); }
  for (let i=0;i<34;i++){ const a = -Math.PI + r()*Math.PI, d = r()*s*.75, lx = cx + Math.cos(a)*d*.9, ly = by - 2.5 + Math.sin(a)*d*.85; leaf(x, lx, ly, a + (r()-.5)*1.4, 2.5 + r()*3.5, 1.4 + r()*1.2, i < 12 ? LV.dark : pal); }
  if (flowers) for (let i=0;i<7;i++){ const fx = cx + (r()-.5)*s*1.1, fy = by - 4 - s*.15 - r()*s*.45; x.fillStyle = flowers[0]; x.beginPath(); x.arc(fx, fy, 1.6, 0, 7); x.fill(); x.fillStyle = flowers[1]; x.fillRect(Math.round(fx - .5), Math.round(fy - .5), 1, 1); } }
function fernReal(x, cx, by, s, r){ /* mata baja en la base para que el helecho salga de la tierra */ for (let k = 0; k < 9; k++){ const a = -Math.PI + .3 + k*(Math.PI - .6)/8; leaf(x, cx + Math.cos(a)*1.5, by - 2, a, 3.2, 1.1, k % 2 ? LV.mid : LV.dark); }
  for (let f=0; f<9; f++){ const a = -Math.PI + .25 + f*(Math.PI - .5)/8 + (r()-.5)*.1, ln = s*(.7 + r()*.4); let px = cx, py = by - 3;
    for (let k=0;k<10;k++){ const qa = a + k*.03*(a < -Math.PI/2 ? -1 : 1); px += Math.cos(qa)*ln/10; py += Math.sin(qa)*ln/10 + k*.06; const ll = 3.2*(1 - k/12); leaf(x, px, py, qa - 1.1, ll, .8, k%2 ? LV.mid : LV.lime); leaf(x, px, py, qa + 1.1, ll, .8, LV.mid); } } }
const VIV_PLANTS = [monstera, palm, snake, (x,cx,by,s,r) => rosette(x,cx,by,s*.55,r), (x,cx,by,s,r) => bushy(x,cx,by,s,r,LV.mid,['#d8364a','#ffd0d8']), fernReal, (x,cx,by,s,r) => bushy(x,cx,by,s*.9,r,LV.lime,['#f0c030','#fff0a0']), (x,cx,by,s,r) => rosette(x,cx,by,s*.5,r,LV.red)];
function vivPlant(x, kind, cx, by, s, r, pot){ if (pot !== false) tPot(x, cx, by, Math.max(8, s*.62), Math.max(6, s*.42)); /* la planta nace de la tierra: las funciones dibujan desde by-3, así que se baja 3 px para que no flote */ VIV_PLANTS[kind % VIV_PLANTS.length](x, cx, by - (pot !== false ? Math.max(6, s*.42) - 1 : 0) + 3, s, r); }
MAPS.vivero = { name:'VIVERO', lane:[146, 222], player:{x:34, y:160}, wallX:80,
  bake(x){ const p = P(x), r = mul(22);
    // --- afuera, del otro lado del vidrio: cielo, nubes, arboleda y un cerco ---
    p.G(TOP, 128, '#8fc2de', '#d6ecef');
    for (let i=0;i<9;i++){ const cx = r()*W, cy = 26 + r()*28; vivCloud(x, cx, cy, 900 + i*37); }
    for (let i=0;i<26;i++){ const tx = i*20 + r()*14, ty = 98 + r()*10, rr = 10 + r()*9; x.globalAlpha = .75; x.drawImage(canopySprite(rr|0, 900 + i, i % 3 === 0), tx - rr - 8, ty - rr - 8); x.globalAlpha = 1; }
    x.fillStyle = 'rgba(150,190,200,0.35)'; x.fillRect(0, 84, W, 44); // bruma de distancia
    for (let i=0;i<W;i+=9){ p.R(i, 112, 2, 16, '#a89a80'); } p.R(0, 115, W, 1, '#a89a80'); p.R(0, 122, W, 1, '#a89a80');
    // --- el vidrio: tinte, suciedad abajo, reflejos en diagonal, gotas, un panel rajado y uno roto ---
    const cols = 12, pw = W/cols, rows = [[TOP+2, 46],[48, 88],[90, 128]], broken = '7,1', cracked = ['3,0','10,2','5,2'];
    rows.forEach(([y0, y1], ri) => { for (let c=0;c<cols;c++){ const gx = c*pw, key = c+','+ri; if (key === broken) continue;
        x.fillStyle = `rgba(${206 + (c*7 % 20)},${236 - (c*5 % 14)},${240},${0.20 + ((c+ri)%3)*0.05})`; x.fillRect(gx, y0, pw, y1 - y0);
        const dg = x.createLinearGradient(0, y0, 0, y1); dg.addColorStop(0, 'rgba(255,255,255,0)'); dg.addColorStop(.75, 'rgba(255,255,255,0)'); dg.addColorStop(1, 'rgba(120,112,80,0.28)'); x.fillStyle = dg; x.fillRect(gx, y0, pw, y1 - y0);
        x.save(); x.beginPath(); x.rect(gx, y0, pw, y1 - y0); x.clip(); x.fillStyle = 'rgba(255,255,255,0.22)'; x.beginPath(); x.moveTo(gx + 6, y1); x.lineTo(gx + 14, y1); x.lineTo(gx + 14 + (y1-y0)*.7, y0); x.lineTo(gx + 6 + (y1-y0)*.7, y0); x.fill();
          x.fillStyle = 'rgba(255,255,255,0.10)'; x.beginPath(); x.moveTo(gx + 18, y1); x.lineTo(gx + 21, y1); x.lineTo(gx + 21 + (y1-y0)*.7, y0); x.lineTo(gx + 18 + (y1-y0)*.7, y0); x.fill(); x.restore();
        for (let k=0;k<10;k++){ const dx = gx + 2 + r()*(pw-4), dy = y1 - 2 - r()*12; p.R(dx, dy, 1, 1, 'rgba(255,255,255,0.55)'); if (r() < .3) p.R(dx, dy + 1, 1, 2 + r()*4, 'rgba(255,255,255,0.25)'); }
        if (cracked.includes(key)){ x.strokeStyle = 'rgba(255,255,255,0.8)'; x.lineWidth = .7; const ox = gx + pw*.5, oy = (y0+y1)/2; for (let k=0;k<6;k++){ x.beginPath(); x.moveTo(ox, oy); let qx = ox, qy = oy; const a = k*1.05 + r()*.4; for (let s=0;s<4;s++){ qx += Math.cos(a + (r()-.5)*.6)*5; qy += Math.sin(a + (r()-.5)*.6)*5; x.lineTo(qx, qy); } x.stroke(); } }
      } });
    { const [bc, br] = broken.split(',').map(Number), gx = bc*pw, [y0, y1] = rows[br]; x.fillStyle = 'rgba(210,240,245,0.25)'; // vidrios rotos que quedaron en el marco
      x.beginPath(); x.moveTo(gx, y0); x.lineTo(gx + pw, y0); x.lineTo(gx + pw*.7, y0 + 9); x.lineTo(gx + pw*.45, y0 + 4); x.lineTo(gx + pw*.2, y0 + 12); x.lineTo(gx, y0 + 6); x.fill();
      x.beginPath(); x.moveTo(gx, y1); x.lineTo(gx + pw, y1); x.lineTo(gx + pw, y1 - 7); x.lineTo(gx + pw*.6, y1 - 3); x.lineTo(gx + pw*.3, y1 - 10); x.lineTo(gx, y1 - 5); x.fill(); }
    // --- estructura: perfiles blancos con su sombra, cabriadas del techo ---
    for (let c=0;c<=cols;c++){ const gx = Math.round(c*pw); p.R(gx - 1, TOP, 3, 116, '#eef2ee'); p.R(gx + 2, TOP, 1, 116, 'rgba(60,80,80,0.35)'); p.R(gx - 1, TOP, 1, 116, '#ffffff'); }
    for (const yy of [TOP, 46, 88]){ p.R(0, yy, W, 3, '#eef2ee'); p.R(0, yy + 3, W, 1, 'rgba(60,80,80,0.3)'); }
    p.R(0, 126, W, 6, '#d8dcd4'); p.R(0, 126, W, 1, '#ffffff'); p.R(0, 131, W, 1, '#9aa09a'); // zócalo
    // --- mesada escalonada con macetas ---
    for (let s=0;s<2;s++){ const sy = 100 + s*16; p.R(90, sy + 8, 390, 3, '#7a5434'); p.R(90, sy + 8, 390, 1, '#a07a50'); p.R(90, sy + 11, 390, 1, 'rgba(0,0,0,0.3)'); for (let lx=96; lx<W; lx+=64) p.R(lx, sy + 11, 2, 20 - s*6, '#5a3e26');
      for (let i=0;i<17;i++){ const cx = 100 + i*22 + (r()-.5)*4; vivPlant(x, (i*3 + s*5) % 8, cx, sy + 8, 11 + r()*5, r); } }
    // --- piso de cemento con juntas, tierra, hojas caídas y un charco ---
    p.G(132, BOT, '#b9b2a2', '#a39c8a'); for (let yy=140; yy<BOT; yy+=18) p.R(0, yy, W, 1, 'rgba(70,60,50,0.25)'); for (let xx=0; xx<W; xx+=36) p.R(xx + ((xx/36)%2)*18, 132, 1, BOT-132, 'rgba(70,60,50,0.18)');
    for (let i=0;i<900;i++) p.R(r()*W, 133 + r()*(BOT-133), 1, 1, ['rgba(80,70,55,0.35)','rgba(255,250,235,0.25)','rgba(110,90,60,0.3)'][i%3]);
    for (let i=0;i<14;i++){ x.fillStyle = 'rgba(90,64,40,0.35)'; x.beginPath(); x.ellipse(100 + r()*370, 140 + r()*80, 6 + r()*10, 2 + r()*3, 0, 0, 7); x.fill(); }
    for (let i=0;i<40;i++) leaf(x, 90 + r()*390, 136 + r()*90, r()*6.28, 2.5 + r()*2, 1.2, [LV.lime, LV.mid, ['#6a5a2a','#8a7a3a','#b8a050','#7a6a30']][i%3]);
    x.fillStyle = 'rgba(140,170,180,0.45)'; x.beginPath(); x.ellipse(330, 196, 22, 5, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(318, 194, 10, 1); x.fillRect(336, 197, 6, 1);
    p.R(80, 132, 400, 3, 'rgba(0,0,0,0.18)');
    // --- tarima de madera del jugador, con plantas grandes ---
    p.R(0, 150, 60, BOT-150, '#8a6440'); for (let i=0;i<60;i+=8){ p.R(i, 150, 1, BOT-150, '#6a4a2c'); p.R(i+1, 150, 1, BOT-150, '#a07a52'); } p.R(0, 150, 60, 3, '#b8885a'); p.R(0, 153, 60, 1, '#5a3e24'); p.R(60, 150, 2, BOT-150, '#4a321c');
    for (let yy=160; yy<BOT; yy+=26) for (let i=0;i<60;i+=8) p.R(i + 3, yy, 1, 1, '#3a2a1a'); // clavos
    vivPlant(x, 1, 14, 156, 20, r); vivPlant(x, 2, 44, 152, 14, r); vivPlant(x, 5, 12, 230, 16, r); vivPlant(x, 4, 44, 230, 14, r);
    // --- jardineras del frente ---
    for (let i=0;i<9;i++){ const bx = 104 + i*42; p.R(bx, 222, 38, 10, '#5a3e26'); p.R(bx, 222, 38, 2, '#7a5634'); p.R(bx + 36, 222, 2, 10, '#3e2a18'); p.R(bx + 2, 221, 34, 2, '#3a2a1a');
      const k = [4, 6, 5, 3, 4, 6, 7, 5, 4][i]; vivPlant(x, k, bx + 11, 223, 16 + r()*5, r, false); vivPlant(x, (k + 3) % 8, bx + 27, 223, 15 + r()*5, r, false); }
  },
  anim(x, t){ const p = P(x);
    // brillo que recorre los vidrios
    const sx = ((t*28) % (W + 160)) - 80; x.save(); x.beginPath(); x.rect(0, TOP, W, 112); x.clip(); x.fillStyle = 'rgba(255,255,255,0.12)'; x.beginPath(); x.moveTo(sx, 128); x.lineTo(sx + 26, 128); x.lineTo(sx + 26 + 80, TOP); x.lineTo(sx + 80, TOP); x.fill(); x.restore();
    // gotas de condensación que bajan por el vidrio
    for (let i=0;i<9;i++){ const dx = 14 + i*53, dy = TOP + 4 + ((t*9 + i*31) % 108); p.R(dx, dy, 1, 3, 'rgba(255,255,255,0.45)'); p.R(dx, dy - 4, 1, 4, 'rgba(255,255,255,0.12)'); }
    // macetas colgantes que se mecen, con potus que cuelgan
    for (let i=0;i<6;i++){ const hx = 120 + i*62, s = Math.sin(t*1.3 + i)*2; x.strokeStyle = '#5a5a5a'; x.lineWidth = .7; x.beginPath(); x.moveTo(hx, TOP); x.lineTo(hx + s - 5, TOP + 16); x.moveTo(hx, TOP); x.lineTo(hx + s + 5, TOP + 16); x.stroke();
      p.R(hx - 6 + s, TOP + 15, 12, 6, '#8a5a34'); p.R(hx - 6 + s, TOP + 15, 12, 1, '#b07a4a'); p.R(hx + 3 + s, TOP + 16, 3, 5, '#6a4024');
      for (let v=0; v<4; v++){ let vx = hx - 5 + v*3.4 + s, vy = TOP + 19; for (let k=0;k<6 + v%2*3;k++){ vx += Math.sin(t*1.3 + i + k*.6 + v)*.5; vy += 2.4; leaf(x, vx, vy, 1.2 + (k%2 ? .9 : -.9), 3.2, 1.6, k%3 ? LV.mid : LV.lime); } } }
    // mariposas
    for (let i=0;i<3;i++){ const bx = 160 + i*100 + Math.sin(t*1.7+i*2)*24, by = 150 + Math.cos(t*2.3+i)*12, f = Math.sin(t*18+i) > 0; p.R(bx-(f?2:1), by, f?2:1, 2, ['#f0a040','#ffffff','#f070b0'][i]); p.R(bx+1, by, f?2:1, 2, ['#f0a040','#ffffff','#f070b0'][i]); }
    // haz de luz que entra por el techo
    x.fillStyle = 'rgba(255,250,220,' + (0.07 + 0.03*Math.sin(t)) + ')'; x.beginPath(); x.moveTo(300, TOP); x.lineTo(360, TOP); x.lineTo(240, BOT); x.lineTo(170, BOT); x.fill();
  }
};

// ===== 3. DESIERTO (día) =====
// mesetas con estratos, médanos con ondas, ruta vieja, cardones, tunas, jarilla, molino, cráneo, postes de telégrafo
function saguaro(x, cx, by, h, r){ const body = (x0, y0, w, hh) => { const g = x.createLinearGradient(x0, 0, x0 + w, 0); g.addColorStop(0, '#6a9a4a'); g.addColorStop(.35, '#4e8038'); g.addColorStop(1, '#2c5424'); x.fillStyle = g; x.beginPath(); x.roundRect(x0, y0, w, hh, w/2); x.fill();
    x.fillStyle = 'rgba(20,50,20,0.45)'; for (let k=1;k<w-1;k+=2) x.fillRect(Math.round(x0 + k), Math.round(y0 + w/2), 1, Math.round(hh - w/2 - 1)); x.fillStyle = '#e8e0b0'; for (let k=0;k<hh;k+=3) x.fillRect(Math.round(x0 + (k%2 ? 0 : w - 1)), Math.round(y0 + k + 2), 1, 1); };
  x.fillStyle = 'rgba(120,70,30,0.3)'; x.beginPath(); x.ellipse(cx + h*.3, by, h*.45, 2.5, 0, 0, 7); x.fill();
  body(cx - 3, by - h, 6, h); const a1 = by - h*.62, a2 = by - h*.5; body(cx - 11, a1 - 10, 4, 14); x.fillStyle = '#4e8038'; x.fillRect(cx - 9, a1 + 1, 7, 3); body(cx + 5, a2 - 13, 4, 16); x.fillStyle = '#3e6c30'; x.fillRect(cx + 2, a2 + 1, 6, 3);
  if (r() < .6){ x.fillStyle = '#f0e8c0'; x.fillRect(cx - 1, by - h - 1, 2, 2); x.fillStyle = '#e8506a'; x.fillRect(cx, by - h - 2, 1, 1); } }
function tuna(x, cx, by, r){ const pad = (px, py, w, hh, a) => { x.save(); x.translate(px, py); x.rotate(a); const g = x.createLinearGradient(-w/2, 0, w/2, 0); g.addColorStop(0, '#7aa85a'); g.addColorStop(1, '#3e6a34'); x.fillStyle = g; x.beginPath(); x.ellipse(0, 0, w/2, hh/2, 0, 0, 7); x.fill();
    x.fillStyle = '#efe6b8'; for (let k=0;k<5;k++) x.fillRect(Math.round((r()-.5)*w*.7), Math.round((r()-.5)*hh*.7), 1, 1); x.restore(); };
  x.fillStyle = 'rgba(120,70,30,0.3)'; x.beginPath(); x.ellipse(cx + 3, by, 9, 2, 0, 0, 7); x.fill();
  pad(cx, by - 5, 8, 10, 0); pad(cx - 5, by - 12, 7, 9, -.5); pad(cx + 5, by - 13, 7, 9, .4); pad(cx + 1, by - 19, 6, 8, .1); for (const [fx, fy] of [[cx - 7, by - 17], [cx + 7, by - 18], [cx + 2, by - 23]]){ x.fillStyle = '#c8284a'; x.fillRect(fx, fy, 2, 2); } }
function barrel(x, cx, by){ const g = x.createLinearGradient(cx - 5, 0, cx + 5, 0); g.addColorStop(0, '#6a9a4a'); g.addColorStop(1, '#2c5424'); x.fillStyle = 'rgba(120,70,30,0.3)'; x.beginPath(); x.ellipse(cx + 2, by, 7, 2, 0, 0, 7); x.fill();
  x.fillStyle = g; x.beginPath(); x.ellipse(cx, by - 4, 5, 5, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(20,50,20,0.5)'; for (let k=-3;k<=3;k+=2) x.fillRect(cx + k, by - 8, 1, 8); x.fillStyle = '#f0c030'; x.fillRect(cx - 2, by - 9, 4, 1); x.fillStyle = '#e88a30'; x.fillRect(cx - 1, by - 10, 2, 1); }
function jarilla(x, cx, by, r, s=1){ x.fillStyle = 'rgba(120,70,30,0.25)'; x.beginPath(); x.ellipse(cx + 2, by, 9*s, 2, 0, 0, 7); x.fill();
  for (let i=0;i<22*s;i++){ const a = -Math.PI + r()*Math.PI, ln = (4 + r()*8)*s; x.strokeStyle = r() < .5 ? '#7a6a3a' : '#8a7a4a'; x.lineWidth = .7; x.beginPath(); x.moveTo(cx, by); x.lineTo(cx + Math.cos(a)*ln, by + Math.sin(a)*ln*.8); x.stroke();
    if (r() < .7){ x.fillStyle = ['#8a8a3a','#a0a050','#6a7a30'][i%3]; x.fillRect(Math.round(cx + Math.cos(a)*ln), Math.round(by + Math.sin(a)*ln*.8), 2, 1); } } }
function rock(x, cx, by, w, h, r){ x.fillStyle = 'rgba(110,60,25,0.35)'; x.beginPath(); x.ellipse(cx + w*.25, by, w*.65, 2.5, 0, 0, 7); x.fill();
  x.fillStyle = '#9a6a48'; x.beginPath(); x.moveTo(cx - w/2, by); x.lineTo(cx - w*.4, by - h*.7); x.lineTo(cx - w*.1, by - h); x.lineTo(cx + w*.35, by - h*.8); x.lineTo(cx + w/2, by); x.fill();
  x.fillStyle = '#c8946a'; x.beginPath(); x.moveTo(cx - w*.4, by - h*.7); x.lineTo(cx - w*.1, by - h); x.lineTo(cx + w*.05, by - h*.55); x.lineTo(cx - w*.3, by - h*.3); x.fill();
  x.fillStyle = '#6a4630'; x.beginPath(); x.moveTo(cx + w*.35, by - h*.8); x.lineTo(cx + w/2, by); x.lineTo(cx + w*.1, by); x.lineTo(cx + w*.15, by - h*.4); x.fill(); }
function skull(x, cx, by){ const P_ = (a,b,w,h,c) => { x.fillStyle = c; x.fillRect(a,b,w,h); }; x.fillStyle = 'rgba(110,60,25,0.3)'; x.beginPath(); x.ellipse(cx + 1, by + 1, 7, 1.6, 0, 0, 7); x.fill();
  P_(cx - 3, by - 5, 6, 5, '#efe8d8'); P_(cx - 2, by, 4, 2, '#e0d8c4'); P_(cx - 2, by - 3, 1, 1, '#3a2a1a'); P_(cx + 1, by - 3, 1, 1, '#3a2a1a'); P_(cx - 1, by, 2, 1, '#8a7a6a');
  P_(cx - 7, by - 6, 4, 1, '#e8e0cc'); P_(cx - 8, by - 8, 1, 2, '#e8e0cc'); P_(cx + 3, by - 6, 4, 1, '#e8e0cc'); P_(cx + 7, by - 8, 1, 2, '#e8e0cc'); P_(cx + 3, by - 5, 1, 1, '#b8ae98'); }
function routeSign(x, p, r){
  { // escudo de la Ruta Nacional 40: ARGENTINA, cóndor y bandera, RUTA 40
      const sx = 422, sy = 122; x.save(); x.translate(sx, 172); x.scale(.66, .66); x.translate(-sx, -172); /* cartel más chico, apoyado en el mismo lugar */ x.fillStyle = 'rgba(80,50,20,0.25)'; x.beginPath(); x.ellipse(sx + 6, 172, 10, 2, 0, 0, 7); x.fill();
      p.R(sx - 1, 150, 3, 22, '#7a7a78'); p.R(sx - 1, 150, 1, 22, '#a8a8a4'); p.R(sx + 1, 150, 1, 22, '#4a4a48');
      const shield = (k) => { x.beginPath(); x.moveTo(sx - 12 + k, sy + k); x.lineTo(sx + 12 - k, sy + k); x.lineTo(sx + 12 - k, sy + 22 - k*.4); x.lineTo(sx, sy + 30 - k*1.2); x.lineTo(sx - 12 + k, sy + 22 - k*.4); x.closePath(); };
      x.fillStyle = 'rgba(0,0,0,0.3)'; x.save(); x.translate(1.2, 1.2); shield(0); x.fill(); x.restore();
      x.fillStyle = '#141414'; shield(0); x.fill(); x.fillStyle = '#f4f2ea'; shield(1.1); x.fill();
      x.fillStyle = '#141414'; x.fillRect(sx - 11, sy + 7.4, 22, .7); x.fillRect(sx - 11, sy + 13.2, 22, .7);
      x.fillStyle = '#141414'; x.font = '700 3.9px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('ARGENTINA', sx, sy + 4.3);
      // bandera a la derecha y cóndor a la izquierda
      x.fillStyle = '#74acdf'; x.fillRect(sx + .4, sy + 8.1, 10.4, 1.7); x.fillRect(sx + .4, sy + 11.5, 10.4, 1.7); x.fillStyle = '#ffffff'; x.fillRect(sx + .4, sy + 9.8, 10.4, 1.7); x.fillStyle = '#141414'; x.fillRect(sx, sy + 8.1, .5, 5.1);
      { const cx0 = sx - 5.6, cy0 = sy + 10.6; x.beginPath(); // cóndor planeando: alas abiertas con las plumas de las puntas separadas
        x.moveTo(cx0 - 4.6, cy0 - .2); x.lineTo(cx0 - 3.6, cy0 - 1.6); x.lineTo(cx0 - 3.3, cy0 - .9); x.lineTo(cx0 - 2.4, cy0 - 1.9); x.lineTo(cx0 - 2.2, cy0 - 1.1); x.lineTo(cx0 - 1, cy0 - 1.6); x.lineTo(cx0, cy0 - .9);
        x.lineTo(cx0 + 1.2, cy0 - 1.4); x.lineTo(cx0 + 2.4, cy0 - 2.2); x.lineTo(cx0 + 2.5, cy0 - 1.2); x.lineTo(cx0 + 3.6, cy0 - 2.1); x.lineTo(cx0 + 3.5, cy0 - 1); x.lineTo(cx0 + 4.6, cy0 - 1.4); x.lineTo(cx0 + 3.6, cy0 + .1);
        x.lineTo(cx0 + 1.2, cy0 + .5); x.lineTo(cx0 + .6, cy0 + 1.6); x.lineTo(cx0 - .4, cy0 + 1.6); x.lineTo(cx0 - .8, cy0 + .5); x.closePath(); x.fill(); x.fillRect(cx0 - .5, cy0 - 1.9, 1, 1.1); }
      x.font = '700 4.6px monospace'; x.fillText('RUTA', sx, sy + 16.6); x.font = '900 9.5px monospace'; x.fillText('40', sx, sy + 23.4);
      for (let k=0;k<6;k++){ const dx = r()*20, dy = r()*11; if (k < 3) p.R(sx - 10 + dx, sy + 14 + dy, 1, 1, 'rgba(140,100,50,0.35)'); } // un poco de polvo del desierto
      x.restore(); }
}
MAPS.desierto = { name:'DESIERTO', lane:[128, 226], player:{x:46, y:150}, wallX:76,
  bake(x){ const p = P(x), r = mul(33);
    // cielo con calima y sol
    p.G(TOP, 104, '#e8a860', '#fbe2b0'); const sg = x.createRadialGradient(392, 40, 4, 392, 40, 70); sg.addColorStop(0, 'rgba(255,250,220,0.9)'); sg.addColorStop(.25, 'rgba(255,240,190,0.45)'); sg.addColorStop(1, 'rgba(255,230,170,0)'); x.fillStyle = sg; x.fillRect(320, TOP, 160, 100); p.C(392, 40, 11, '#fffbe8');
    for (let i=0;i<5;i++){ x.fillStyle = 'rgba(255,240,215,0.35)'; x.beginPath(); x.ellipse(40 + i*95 + r()*30, 30 + r()*20, 26 + r()*20, 2.5, 0, 0, 7); x.fill(); } // nubes finitas
    // mesetas lejanas con estratos
    const mesa = (x0, x1, top, base, col, dark, light) => { x.fillStyle = col; x.beginPath(); x.moveTo(x0, base); x.lineTo(x0 + 14, top + 6); x.lineTo(x0 + 18, top); x.lineTo(x1 - 16, top); x.lineTo(x1 - 10, top + 8); x.lineTo(x1, base); x.fill();
      for (let yy = top + 4; yy < base; yy += 5){ x.fillStyle = (yy/5|0) % 2 ? dark : light; x.globalAlpha = .35; x.fillRect(x0 + 10, yy, x1 - x0 - 20, 1.5); } x.globalAlpha = 1;
      x.fillStyle = dark; x.globalAlpha = .45; x.beginPath(); x.moveTo(x1 - 16, top); x.lineTo(x1 - 10, top + 8); x.lineTo(x1, base); x.lineTo(x1 - 22, base); x.fill(); x.globalAlpha = 1; p.R(x0 + 18, top, x1 - x0 - 34, 1.5, light); };
    mesa(250, 410, 74, 100, '#d49a70', '#a86a48', '#ecb890'); mesa(60, 200, 66, 100, '#c4835a', '#94583a', '#e0a07a'); mesa(170, 250, 84, 100, '#d8a07a', '#b07a58', '#f0c098');
    x.fillStyle = 'rgba(250,225,180,0.45)'; x.fillRect(0, 84, W, 20); // calima sobre el horizonte
    // médanos en capas
    const dune = (y0, amp, f, ph, c1, c2) => { const g = x.createLinearGradient(0, y0 - amp, 0, y0 + 30); g.addColorStop(0, c1); g.addColorStop(1, c2); x.fillStyle = g; x.beginPath(); x.moveTo(0, BOT); for (let i=0;i<=W;i+=4) x.lineTo(i, y0 + Math.sin(i*f + ph)*amp + Math.sin(i*f*2.7 + ph)*amp*.3); x.lineTo(W, BOT); x.fill(); };
    dune(100, 4, .02, 1, '#ecc488', '#e2b274'); dune(110, 3, .028, 3, '#f0cc90', '#e6ba7c');
    // piso: arena con ondas, tierra agrietada y piedritas
    p.G(116, BOT, '#efc888', '#dcac6a');
    for (let i=0;i<46;i++){ const ry = 120 + i*2.4; x.strokeStyle = i%2 ? 'rgba(180,120,60,0.22)' : 'rgba(255,240,200,0.25)'; x.lineWidth = .8; x.beginPath(); x.moveTo(-4, ry); for (let k=0;k<=W+8;k+=6) x.lineTo(k, ry + Math.sin(k*.045 + i*.7)*1.6); x.stroke(); }
    for (const [cx, cy, w] of [[180, 200, 44], [360, 150, 36], [420, 214, 30]]){ x.fillStyle = 'rgba(150,95,50,0.25)'; x.beginPath(); x.ellipse(cx, cy, w, w*.28, 0, 0, 7); x.fill(); x.strokeStyle = 'rgba(110,65,30,0.55)'; x.lineWidth = .6; // suelo agrietado
      for (let k=0;k<14;k++){ let qx = cx + (r()-.5)*w*1.4, qy = cy + (r()-.5)*w*.4; x.beginPath(); x.moveTo(qx, qy); for (let s=0;s<3;s++){ qx += (r()-.5)*10; qy += (r()-.5)*4; x.lineTo(qx, qy); } x.stroke(); } }
    for (let i=0;i<500;i++) p.R(r()*W, 118 + r()*(BOT-118), 1, 1, ['rgba(140,90,50,0.45)','rgba(255,250,230,0.5)','rgba(120,80,50,0.4)','rgba(200,140,90,0.5)'][i%4]);
    // ruta vieja medio tapada por la arena
    x.fillStyle = '#7a6a5a'; x.beginPath(); x.moveTo(100, 132); x.lineTo(W, 120); x.lineTo(W, 136); x.lineTo(100, 146); x.fill(); for (let i=0;i<70;i++){ const ax = 100 + r()*380, ay = 132 - (ax-100)*.033 + r()*13; x.fillStyle = `rgba(236,196,136,${0.25 + r()*0.45})`; x.beginPath(); x.ellipse(ax, ay, 2 + r()*9, .8 + r()*1.8, -.04, 0, 7); x.fill(); } // arena que tapa el asfalto
    for (let i=0;i<14;i++){ x.fillStyle = `rgba(236,198,138,${0.6 + r()*0.4})`; x.beginPath(); x.ellipse(96 + r()*34, 130 + r()*18, 6 + r()*10, 2 + r()*3, 0, 0, 7); x.fill(); } // la ruta se pierde bajo un médano
    for (let i=0;i<9;i++) p.R(130 + i*40, 138 - i*1.2, 12, 1, '#e8dca0'); x.strokeStyle = 'rgba(40,30,20,0.5)'; x.lineWidth = .5; for (let k=0;k<12;k++){ const qx = 120 + r()*340; x.beginPath(); x.moveTo(qx, 134 + r()*6); x.lineTo(qx + 4 + r()*6, 136 + r()*6); x.stroke(); }
    // postes de telégrafo con cables caídos
    for (const tx of [140, 260, 380]){ p.R(tx, 84, 2, 38, '#6a4a2e'); p.R(tx, 84, 1, 38, '#8a6a46'); p.R(tx - 6, 88, 14, 2, '#6a4a2e'); p.R(tx - 5, 87, 1, 1, '#c8d0d8'); p.R(tx + 6, 87, 1, 1, '#c8d0d8'); }
    x.strokeStyle = 'rgba(40,30,30,0.6)'; x.lineWidth = .5; for (const [a, b] of [[140, 260], [260, 380], [380, 490], [20, 140]]) for (const o of [-5, 6]){ x.beginPath(); x.moveTo(a + o, 87); x.quadraticCurveTo((a + b)/2, 95, b + o, 87); x.stroke(); }
    // molino viejo a lo lejos
    p.R(446, 60, 2, 50, '#5a4a3a'); x.strokeStyle = '#5a4a3a'; x.lineWidth = 1; x.beginPath(); x.moveTo(438, 110); x.lineTo(447, 64); x.lineTo(456, 110); x.moveTo(440, 96); x.lineTo(454, 96); x.moveTo(442, 82); x.lineTo(452, 82); x.stroke(); p.R(436, 106, 22, 6, '#7a8a96'); p.R(436, 106, 22, 1, '#9aaab6');
    // cartel de ruta oxidado
    for (let k=0;k<12;k++) r(); // (el cartel ahora es un objeto aparte; se consumen sus números al azar para que el resto del mapa quede igual)
    { const K = typeof MAPK !== 'undefined' ? MAPK : 3, c = document.createElement('canvas'); c.width = 44*K; c.height = 42*K; const sx_ = c.getContext('2d'); sx_.scale(K, K); sx_.translate(-400, -134); routeSign(sx_, P(sx_), mul(91));
      MAPS.desierto.props = [{img:c, x:400, y:134, w:44, h:42, baseY:172}]; } // el cartel de la Ruta 40 tapa a los zombis que pasan por detrás
    // vegetación: cardones, tunas, jarilla, cactus bola, piedras, cráneo
    saguaro(x, 236, 134, 30, r); saguaro(x, 466, 140, 34, r); saguaro(x, 132, 126, 20, r);
    tuna(x, 300, 222, r); tuna(x, 454, 196, r); barrel(x, 214, 224); barrel(x, 380, 226); barrel(x, 160, 170);
    for (const [jx, jy, js] of [[110, 216, 1], [270, 172, 1.2], [340, 228, 1], [470, 228, .9], [200, 150, .8], [400, 182, .8]]) jarilla(x, jx, jy, r, js);
    rock(x, 330, 160, 18, 9, r); rock(x, 346, 162, 9, 5, r); rock(x, 120, 192, 10, 6, r); rock(x, 440, 226, 14, 7, r); rock(x, 250, 212, 7, 4, r);
    skull(x, 280, 198); for (let k=0;k<3;k++) p.R(292 + k*5, 200 + k, 4, 1, '#e8e0cc'); // costillas sueltas
    // mangrullo: torre de troncos con riendas en X y escalera; arriba el tanque de agua (la base del jugador)
    { const D = 152; x.fillStyle = 'rgba(110,60,25,0.35)'; x.beginPath(); x.ellipse(32, BOT - 4, 34, 5, 0, 0, 7); x.fill();
      for (const px of [4, 50]){ p.R(px, D, 5, BOT - D, '#7a5634'); p.R(px, D, 2, BOT - D, '#9a7448'); for (let yy = D + 6; yy < BOT; yy += 9) p.R(px + 1, yy, 3, 1, '#5a3e24'); }
      x.strokeStyle = '#6a4a2c'; x.lineWidth = 2; for (const [y0, y1] of [[D + 4, D + 38], [D + 38, BOT - 2]]){ x.beginPath(); x.moveTo(8, y0); x.lineTo(52, y1); x.moveTo(52, y0); x.lineTo(8, y1); x.stroke(); }
      p.R(4, D + 38, 51, 3, '#7a5634'); p.R(4, D + 38, 51, 1, '#9a7448'); x.strokeStyle = '#d8c8a0'; x.lineWidth = 1; for (const a of [7, 53]){ x.beginPath(); x.arc(a, D + 4, 1.5, 0, 7); x.stroke(); x.beginPath(); x.arc(a, D + 38, 1.5, 0, 7); x.stroke(); }
      p.R(54, D + 2, 2, BOT - D, '#8a6440'); p.R(59, D + 2, 2, BOT - D, '#8a6440'); for (let yy = D + 8; yy < BOT; yy += 7) p.R(54, yy, 7, 1.5, '#a07a50'); // escalera
      p.R(0, D - 4, 58, 6, '#8a6a46'); for (let i = 0; i < 58; i += 6) p.R(i, D - 4, 1, 6, '#6a4e34'); p.R(0, D - 4, 58, 1, '#b08a5e'); p.R(0, D + 2, 58, 2, '#5a4430');
      for (let i=0;i<12;i++) p.R(r()*54, D - 3 + r()*4, 2, 1, 'rgba(230,190,130,0.7)'); // arena sobre las tablas
      p.R(0, D - 18, 2, 14, '#7a5634'); p.R(0, D - 18, 58, 2, '#8a6440'); p.R(0, D - 11, 58, 1, '#8a6440');
      p.R(6, 76, 40, 62, '#7a8a96'); p.R(6, 76, 40, 4, '#9aaab6'); for (let i=0;i<5;i++) p.R(6, 86+i*10, 40, 1, '#5a6a76'); p.R(36, 80, 8, 56, 'rgba(40,50,60,0.25)'); for (let k=0;k<8;k++) p.R(8 + r()*36, 82 + r()*50, 2, 3, 'rgba(140,80,40,0.45)');
      p.R(9, 138, 3, D - 142, '#5a4a3a'); p.R(40, 138, 3, D - 142, '#5a4a3a'); } // tanque de agua con óxido, sobre el mangrullo
  },
  anim(x, t){ const p = P(x);
    // calor que ondula sobre el horizonte
    for (let i=0;i<7;i++){ const y = 98 + i*4; x.fillStyle = 'rgba(255,245,220,0.07)'; x.fillRect(0, y + Math.sin(t*4 + i)*1.5, W, 1); }
    // molino que gira
    const ma = t*2.2; x.strokeStyle = '#4a3a2e'; x.lineWidth = 1; for (let k=0;k<6;k++){ const a = ma + k*Math.PI/3; x.beginPath(); x.moveTo(447, 62); x.lineTo(447 + Math.cos(a)*9, 62 + Math.sin(a)*9); x.stroke(); } p.R(446, 61, 3, 3, '#3a2a1e'); p.R(449, 61, 8, 2, '#6a5a4a');
    // planta rodadora
    const tx = 500 - ((t*40) % 620), tyb = 200 + Math.abs(Math.sin(t*5))*-6; x.strokeStyle = '#9a7a4a'; x.lineWidth = 1; for (let k=0;k<7;k++){ x.beginPath(); x.arc(tx, tyb, 5, t*6 + k, t*6 + k + 1.4); x.stroke(); } x.strokeStyle = '#6a5a3a'; x.beginPath(); x.arc(tx, tyb, 3, -t*6, -t*6 + 2); x.stroke();
    // jotes que planean en círculos
    for (let i=0;i<2;i++){ const a = t*.5 + i*3, vx = 300 + Math.cos(a)*(50 + i*20), vy = 34 + Math.sin(a)*8 + i*6, fl = Math.sin(t*3 + i) > .6 ? 1 : 0; p.R(vx - 5, vy - fl, 4, 1, '#3a2a2a'); p.R(vx + 1, vy - fl, 4, 1, '#3a2a2a'); p.R(vx - 1, vy, 2, 2, '#2a1a1a'); }
    // lagartija que corre de piedra en piedra
    const lc = (t*.4) % 1, lx = 120 + lc*220, ly = 190 - Math.sin(lc*Math.PI)*24; if (lc < .9){ p.R(lx, ly, 5, 1, '#6a7a3a'); p.R(lx + 5, ly, 2, 1, '#8a9a4a'); p.R(lx - 3, ly, 3, 1, '#5a6a30'); const st = Math.floor(t*14) % 2; p.R(lx + 1, ly + (st ? 1 : -1), 1, 1, '#5a6a30'); p.R(lx + 4, ly + (st ? -1 : 1), 1, 1, '#5a6a30'); }
    // arena que vuela con el viento y un remolino de polvo
    for (let i=0;i<14;i++){ const dx = (t*55 + i*37) % W, dy = 124 + (i*13 % 100) + Math.sin(t*2+i)*3; p.R(W-dx, dy, 2, 1, 'rgba(180,130,70,0.5)'); }
    const dd = 360 + Math.sin(t*.3)*60; for (let k=0;k<10;k++){ const yy = 200 - k*3, rr = 2 + k*.8; x.strokeStyle = 'rgba(200,150,90,' + (0.25 - k*.02) + ')'; x.lineWidth = 1; x.beginPath(); x.ellipse(dd + Math.sin(t*3 + k)*2, yy, rr, rr*.3, 0, t*5 + k, t*5 + k + 4); x.stroke(); }
  }
};

// ===== 4. PUENTE DE LA MUJER, Puerto Madero (noche con luna) =====
// al fondo: obelisco, Kavanagh, Palacio Barolo, torres de Puerto Madero, grúas y docks de ladrillo; abajo el dique con reflejos
// nube nocturna esponjosa: copos con volumen, panza oscura azulada y bordes de arriba iluminados por la luna
function nightCloud(x, cx, cy, seed){ let s0 = seed; const q = () => (s0 = (s0*16807) % 2147483647)/2147483647; const w = 40 + q()*30, n = 10 + (q()*6|0), puffs = [];
  for (let i = 0; i < n; i++){ const t = i/(n - 1), px = cx - w/2 + t*w + (q() - .5)*5, mid = 1 - Math.abs(t - .5)*2, rad = 4 + mid*7 + q()*3, py = cy - mid*5 - q()*2.5; puffs.push([px, py, rad]); }
  for (let i = 0; i < 4; i++) puffs.push([cx + (q() - .5)*w*.55, cy - 7 - q()*4, 5 + q()*4]);
  const base = cy + 3; x.save(); x.beginPath(); x.rect(cx - w, cy - 40, w*2, base - (cy - 40)); x.clip();
  for (const [px, py, rad] of puffs){ const g2 = x.createRadialGradient(px, py + rad*.3, 0, px, py + rad*.3, rad*1.2); g2.addColorStop(0, 'rgba(46,52,92,0.9)'); g2.addColorStop(.75, 'rgba(50,56,98,0.6)'); g2.addColorStop(1, 'rgba(50,56,98,0)'); x.fillStyle = g2; x.beginPath(); x.arc(px, py + rad*.3, rad*1.2, 0, 7); x.fill(); }
  for (const [px, py, rad] of puffs){ const g2 = x.createRadialGradient(px + rad*.35, py - rad*.4, rad*.1, px, py, rad); g2.addColorStop(0, 'rgba(150,162,205,0.85)'); g2.addColorStop(.55, 'rgba(92,102,150,0.75)'); g2.addColorStop(1, 'rgba(70,78,124,0)'); x.fillStyle = g2; x.beginPath(); x.arc(px, py, rad, 0, 7); x.fill(); }
  for (const [px, py, rad] of puffs) if (py < cy - 2){ x.fillStyle = 'rgba(210,220,250,0.35)'; x.beginPath(); x.arc(px + rad*.3, py - rad*.45, rad*.45, 0, 7); x.fill(); }
  x.restore(); const gb = x.createLinearGradient(0, base - 3, 0, base + 1); gb.addColorStop(0, 'rgba(30,34,66,0.45)'); gb.addColorStop(1, 'rgba(30,34,66,0)'); x.fillStyle = gb; x.fillRect(cx - w*.55, base - 3, w*1.1, 4); }
MAPS.puente = { name:'PUENTE', lane:[124, 196], player:{x:30, y:150}, wallX:70,
  bake(x){ const p = P(x), r = mul(44);
    // cielo nocturno, estrellas y luna
    p.G(TOP, 112, '#070a1c', '#2a2c52'); for (let i=0;i<90;i++) p.R(r()*W, TOP + r()*70, 1, 1, `rgba(255,255,240,${0.25 + r()*0.6})`);
    const mg = x.createRadialGradient(400, 38, 6, 400, 38, 46); mg.addColorStop(0, 'rgba(230,235,255,0.55)'); mg.addColorStop(.35, 'rgba(180,195,240,0.18)'); mg.addColorStop(1, 'rgba(160,180,240,0)'); x.fillStyle = mg; x.fillRect(340, TOP, 120, 90);
    p.C(400, 38, 12, '#eef0f6'); p.C(397, 35, 3, '#d4d8e4'); p.C(404, 41, 2.2, '#d0d4e0'); p.C(395, 43, 1.6, '#d8dce6'); p.C(406, 33, 1.3, '#d8dce6'); x.fillStyle = 'rgba(150,160,190,0.35)'; x.beginPath(); x.arc(400, 38, 12, -.4, 1.6); x.arc(397, 38, 10, 1.6, -.4, true); x.fill();
    // nubes: se dibujan una vez en su propio lienzo y en anim se desplazan despacio con el viento
    MAPS.puente.clouds = []; for (let i=0;i<4;i++){ const cx = 60 + i*110 + r()*30, cy = 26 + r()*20, cc = document.createElement('canvas'); cc.width = 120*4; cc.height = 50*4; const cx2 = cc.getContext('2d'); cx2.scale(4, 4); nightCloud(cx2, 60, 36, 700 + i*53);
      MAPS.puente.clouds.push({img:cc, x:cx, y:27 + (i % 2), spd:1.4 + (i % 3)*.7, ph:i*1.7, sc:.68 + (i % 2)*.12}); }
    MAPS.puente.wins = [];
    const tower = (bx, bw, top, col, lit = .4, cols = 4) => { p.R(bx, top, bw, 106 - top, col); p.R(bx, top, 1, 106 - top, 'rgba(255,255,255,0.08)'); p.R(bx + bw - 2, top, 2, 106 - top, 'rgba(0,0,0,0.25)');
      for (let wy = top + 3; wy < 102; wy += 4) for (let wx = bx + 2; wx < bx + bw - 2; wx += Math.max(2, bw/cols)) if (r() < lit) MAPS.puente.wins.push([wx, wy, r()]); };
    // capa lejana: ciudad genérica
    let bx = 0; while (bx < W){ const bw = 10 + r()*16, top = 62 + r()*26; p.R(bx, top, bw, 106 - top, '#1a1c34'); for (let wy = top + 3; wy < 102; wy += 4) for (let wx = bx + 2; wx < bx + bw - 2; wx += 3) if (r() < .18) MAPS.puente.wins.push([wx, wy, r(), 1]); bx += bw; }
    // obelisco con su luz
    x.fillStyle = '#d8d4c8'; x.beginPath(); x.moveTo(152, 106); x.lineTo(155, 32); x.lineTo(157, 26); x.lineTo(159, 32); x.lineTo(162, 106); x.fill(); x.fillStyle = 'rgba(80,80,100,0.45)'; x.beginPath(); x.moveTo(157, 26); x.lineTo(159, 32); x.lineTo(162, 106); x.lineTo(157.5, 106); x.fill();
    const og = x.createRadialGradient(157, 90, 2, 157, 90, 26); og.addColorStop(0, 'rgba(255,240,200,0.18)'); og.addColorStop(1, 'rgba(255,240,200,0)'); x.fillStyle = og; x.fillRect(130, 60, 54, 50); p.R(156, 29, 2, 2, '#ff4a3a');
    // edificio Kavanagh: escalonado, art déco
    x.fillStyle = '#2a2a3e'; const kv = [[96, 36, 48], [100, 28, 40], [104, 20, 32], [107, 14, 26], [110, 8, 20]]; for (const [kx, kw, ky] of kv) x.fillRect(kx, ky + 24, kw, 106 - ky - 24); p.R(113, 38, 2, 6, '#2a2a3e');
    for (const [kx, kw, ky] of kv) for (let wy = ky + 27; wy < 104; wy += 4) for (let wx = kx + 2; wx < kx + kw - 2; wx += 4) if (r() < .22) MAPS.puente.wins.push([wx, wy, r()]);
    // Palacio Barolo: cuerpo con cúpula y faro arriba
    p.R(196, 58, 26, 48, '#2e2a40'); p.R(203, 46, 12, 12, '#2e2a40'); x.fillStyle = '#2e2a40'; x.beginPath(); x.arc(209, 46, 6, Math.PI, 0); x.fill(); p.R(208, 32, 2, 10, '#2e2a40'); x.beginPath(); x.moveTo(206, 34); x.lineTo(209, 27); x.lineTo(212, 34); x.fill();
    for (let wy = 61; wy < 104; wy += 4) for (let wx = 198; wx < 220; wx += 3) if (r() < .35) MAPS.puente.wins.push([wx, wy, r()]); MAPS.puente.barolo = [209, 30];
    // torres de Puerto Madero (vidriadas, más cerca)
    tower(244, 18, 34, '#24304a', .45, 5); tower(266, 14, 44, '#2a3450', .4); tower(318, 20, 28, '#1e2a44', .5, 5); tower(344, 16, 40, '#26324c', .4); tower(430, 22, 36, '#22304a', .45, 5); tower(456, 14, 52, '#2a3450', .4);
    x.fillStyle = '#1e2a44'; x.beginPath(); x.moveTo(318, 28); x.lineTo(328, 20); x.lineTo(338, 28); x.fill(); p.R(327, 12, 1, 9, '#5a6a8a'); // torre con remate
    for (const tx of [244, 318, 430]) p.R(tx, 64, 2, 40, 'rgba(120,180,255,0.12)'); // reflejos en el vidrio
    // grúas portuarias rojas y docks de ladrillo
    for (const [gx, s] of [[30, 1], [372, -1]]){ x.strokeStyle = '#8a2a22'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(gx, 104); x.lineTo(gx + 4*s, 66); x.lineTo(gx + 8*s, 104); x.moveTo(gx + 4*s, 66); x.lineTo(gx + 26*s, 58); x.moveTo(gx + 4*s, 72); x.lineTo(gx + 18*s, 60); x.stroke(); p.R(gx + 24*s - 1, 58, 2, 14, '#5a1a14'); }
    for (let i=0;i<5;i++){ const dx = 40 + i*92; p.R(dx, 90, 66, 16, '#6a3428'); p.R(dx, 90, 66, 2, '#8a4a38'); for (let k=0;k<6;k++){ x.fillStyle = r() < .5 ? '#f0b860' : '#2a1a14'; x.beginPath(); x.arc(dx + 6 + k*10, 99, 3, Math.PI, 0); x.fill(); x.fillRect(dx + 3 + k*10, 99, 6, 4); } for (let k=0;k<66;k+=3) p.R(dx + k, 95, 1, 1, 'rgba(0,0,0,0.25)'); }
    // agua del dique (fondo) con reflejos
    p.G(106, 120, '#16203a', '#0e1428'); for (let i=0;i<60;i++) p.R(r()*W, 107 + r()*12, 3 + r()*8, 1, `rgba(${r()<.5?'255,210,140':'160,190,255'},${0.15 + r()*0.25})`);

    // calzada del puente: piso claro con juntas, bordes con luces azules y barandas
    p.G(120, 202, '#c8ccd2', '#a8acb4'); for (let i=0;i<W;i+=24) p.R(i, 122, 1, 78, 'rgba(60,70,80,0.18)'); p.R(0, 158, W, 1, 'rgba(60,70,80,0.15)');
    for (let i=0;i<500;i++) p.R(r()*W, 122 + r()*78, 1, 1, ['rgba(40,40,50,0.18)','rgba(255,255,255,0.25)'][i%2]);
    x.fillStyle = 'rgba(10,14,40,0.52)'; x.fillRect(0, 120, W, 82); // es de noche
    MAPS.puente.lamps = [90, 190, 290, 390]; for (const lx of MAPS.puente.lamps){ const lg = x.createRadialGradient(lx, 150, 2, lx, 150, 40); lg.addColorStop(0, 'rgba(255,230,180,0.22)'); lg.addColorStop(1, 'rgba(255,230,180,0)'); x.fillStyle = lg; x.fillRect(lx - 44, 120, 88, 80); p.R(lx, 88, 2, 30, '#d8dce2'); p.R(lx - 3, 87, 8, 2, '#e8ecf0'); }
    const mgl = x.createRadialGradient(400, 160, 4, 400, 160, 80); mgl.addColorStop(0, 'rgba(200,210,255,0.12)'); mgl.addColorStop(1, 'rgba(200,210,255,0)'); x.fillStyle = mgl; x.fillRect(320, 120, 160, 82);
    p.R(0, 118, W, 3, '#e8ecf0'); p.R(0, 121, W, 1, '#7a8090'); for (let i=4;i<W;i+=10) p.R(i, 108, 1, 10, '#d8dce2'); p.R(0, 108, W, 1, '#f0f2f4'); x.fillStyle = 'rgba(180,220,255,0.12)'; x.fillRect(0, 109, W, 9); // baranda de vidrio
    p.G(199, 216, '#1a2440', '#18223e');
    p.R(0, 199, W, 4, '#e8ecf0'); p.R(0, 203, W, 2, '#6a7080'); for (let i=4;i<W;i+=10) p.R(i, 204, 1, 10, '#d8dce2'); p.R(0, 213, W, 1, '#f0f2f4'); x.fillStyle = 'rgba(180,220,255,0.10)'; x.fillRect(0, 204, W, 9);
    MAPS.puente.leds = []; for (let i=12;i<W;i+=26){ MAPS.puente.leds.push(i); }



    // Puente de la Mujer: pilón apoyado sobre el borde superior del puente, anclajes en ese borde y sombra suave proyectada por la luna
    { const bx0 = 352, by0 = 121, ay = 120; MAPS.puente.tip = [232, 18];
      // sombras proyectadas por la LUNA (arriba a la derecha): cada punto de la estructura se proyecta sobre el piso hacia abajo y a la izquierda, más difusa cuanto más lejos
      const KX = .5, KY = .34, mxT = 232, myT = 18, H0 = 121, shp = (px, py) => { const h = H0 - py, gx = px; return [gx - h*KX, H0 + h*KY]; };
      const mp = f => [bx0 + (mxT - bx0)*f, by0 + (myT - by0)*f];
      x.save(); x.beginPath(); x.rect(54, 121, 480, 78); x.clip(); // la sombra solo cae sobre la calzada
      for (const [blur, al, wd] of [[4, .22, 7], [1.5, .3, 4]]){ x.filter = `blur(${blur}px)`; x.fillStyle = `rgba(8,10,26,${al})`; x.beginPath();
        const N = 14, L = [], Rr = []; for (let i = 0; i <= N; i++){ const f = i/N, [px, py] = mp(f), [sx, sy] = shp(px, py), w = wd*(1 - f*.6) + f*3; L.push([sx - w*.5, sy - w*.25]); Rr.push([sx + w*.5, sy + w*.25]); }
        x.moveTo(L[0][0], L[0][1]); for (const q of L) x.lineTo(q[0], q[1]); for (const q of Rr.reverse()) x.lineTo(q[0], q[1]); x.closePath(); x.fill(); }
      x.filter = 'blur(1px)'; for (let k=0;k<12;k++){ const f = .1 + k*.07, [px, py] = mp(f), [sx, sy] = shp(px, py), ax = bx0 - 24 - k*15; x.strokeStyle = `rgba(8,10,26,${0.2 - k*.008})`; x.lineWidth = .9; x.beginPath(); x.moveTo(ax, ay + 1); x.lineTo(sx, sy); x.stroke(); }
      x.filter = 'none'; x.restore();
      // anclajes: placas sobre el borde de la calzada
      for (let k=0;k<12;k++){ const ax = bx0 - 24 - k*15; p.R(ax - 2, ay - 1, 5, 3, '#b8bec8'); p.R(ax - 2, ay - 1, 5, 1, '#f4f6f8'); p.R(ax - 1, ay + 2, 3, 1, 'rgba(0,0,0,0.25)'); }
    }
    // agua del frente con reflejo de la luna
    p.G(214, BOT, '#141c34', '#0a0e20'); for (let i=0;i<70;i++) p.R(r()*W, 215 + r()*16, 2 + r()*6, 1, `rgba(${r()<.5?'255,210,140':'160,190,255'},${0.12 + r()*0.2})`);
    // cabecera del puente: plataforma de hormigón con bolardos (base del jugador)
    p.R(0, 120, 52, 84, '#8a8e96'); p.R(0, 120, 52, 2, '#b0b4bc'); for (let yy=130; yy<200; yy+=12) p.R(0, yy, 52, 1, 'rgba(40,40,50,0.3)'); for (let xx=10; xx<52; xx+=14) p.R(xx, 122, 1, 80, 'rgba(40,40,50,0.2)'); p.R(52, 120, 2, 84, '#4a4e58');
    x.fillStyle = 'rgba(10,12,30,0.3)'; x.fillRect(0, 120, 54, 84);
    for (const by of [128, 190]){ p.R(44, by, 6, 6, '#2a2e36'); p.R(43, by - 1, 8, 2, '#3a3e48'); p.R(45, by, 1, 5, '#5a5e68'); } // bolardos
    p.R(4, 123, 3, 71, '#3a3e48'); p.R(4, 123, 1, 71, '#4a4e58'); p.R(3, 192, 5, 3, '#2a2e36'); // poste del farol
  },
  anim(x, t){ const p = P(x);
    for (const c of MAPS.puente.clouds || []){ const span = W + 140, px = ((c.x + t*c.spd + 70) % span + span) % span - 70, py = c.y + Math.sin(t*.09 + c.ph)*1.2 + Math.sin(t*.031 + c.ph*2)*.8, br = 1 + Math.sin(t*.12 + c.ph)*.025;
      x.save(); x.globalAlpha = .92 + Math.sin(t*.07 + c.ph)*.06; x.translate(px, py); x.scale(c.sc*br, c.sc*(2 - br)); x.drawImage(c.img, -60, -36, 120, 50); x.restore(); } // deriva lenta, cada una a su velocidad, con un leve vaivén y respiración
    for (const [wx, wy, ph, far] of MAPS.puente.wins){ const on = Math.sin(t*.6 + ph*40) > -.7; if (on) p.R(wx, wy, far ? 1 : 2, 2, ph < .25 ? '#ffe2a0' : ph < .5 ? '#ffd27a' : far ? '#8a9ac8' : '#bcd8ff'); }
    const blink = Math.sin(t*3) > .3; p.C(MAPS.puente.tip[0], MAPS.puente.tip[1], 1.5, blink ? '#ff3a3a' : '#5a1a1a'); p.C(MAPS.puente.barolo[0], MAPS.puente.barolo[1] - 1, 1.6, Math.sin(t*1.5) > 0 ? '#fff2c0' : '#8a7a50');
    for (const lx of MAPS.puente.leds){ const a = .55 + .25*Math.sin(t*2 + lx); p.R(lx, 119, 3, 1, `rgba(120,200,255,${a})`); p.R(lx, 200, 3, 1, `rgba(120,200,255,${a})`); x.fillStyle = `rgba(120,200,255,${a*0.12})`; x.fillRect(lx - 4, 121, 11, 6); }
    // agua viva: ondas que corren a distinto ritmo, reflejos de luces estirados y la luna partida por las olas
    const water = (y0, y1, near) => { const h = y1 - y0, g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, near ? '#18223e' : '#1a2440'); g.addColorStop(1, near ? '#080c1c' : '#0e1428'); x.fillStyle = g; x.fillRect(0, y0, W, h);
      for (let row=0; row<h; row+=2){ const yy = y0 + row + .5, k = row/h, sp = (near ? 9 : 5)*(1 + k), amp = near ? 1.2 + k*1.4 : .8;
        for (let i=0;i<14;i++){ const ph = i*37.3 + row*11.7, xx = ((ph*13 + t*sp*(i%2 ? 1 : -.6)) % (W + 40)) - 20, w = (near ? 6 : 4) + (i*7 % 9)*(.6 + k), wob = Math.sin(t*1.8 + ph)*amp;
          x.fillStyle = `rgba(130,160,220,${(near ? .2 : .1) + .08*Math.sin(t*2.3 + ph)})`; x.fillRect(xx + wob, yy, w, 1); } }
      // reflejos de las luces de la ciudad: columnas cortadas por las ondas
      for (let i=0;i<16;i++){ const rx = 18 + i*29 + (i*13 % 11), warm = i%3 !== 0; for (let row=0; row<h; row+=2){ const k = row/h, a = (near ? .42 : .3)*(1 - k*.6)*(.55 + .45*Math.sin(t*3.1 + row*.7 + i));
          if (a < .05) continue; x.fillStyle = warm ? `rgba(255,205,130,${a})` : `rgba(150,190,255,${a})`; x.fillRect(rx + Math.sin(t*2.2 + row*.9 + i)*(1 + k*2), y0 + row, 2 + k*2, 1); } }
      if (near){ for (let row=0; row<h; row+=2){ const k = row/h, w = 30 - k*8 + Math.sin(t*2.6 + row)*4, a = .7 - k*.3; x.fillStyle = `rgba(230,236,255,${a})`; // la luna
          for (let seg=0; seg<3; seg++){ const sx = 400 - w/2 + seg*w/3 + Math.sin(t*3 + row*1.3 + seg)*2.5; x.fillRect(sx, y0 + row, w/3 - 1.5 + Math.sin(t*4 + seg + row)*1.2, 1); } } }
      x.fillStyle = 'rgba(255,255,255,0.10)'; for (let i=0;i<8;i++){ const sx = (i*61 + t*14) % W, sy = y0 + 1 + (i*5 % (h - 2)); if (Math.sin(t*5 + i*2) > .6) x.fillRect(sx, sy, 2, 1); } }; // destellos
    water(106, 120, false); water(214, BOT, true);
    for (const lx of MAPS.puente.lamps){ for (let row=0; row<14; row+=2){ const a = .28 - row*.018; if (a > 0){ x.fillStyle = `rgba(255,225,160,${a})`; x.fillRect(lx - 1 + Math.sin(t*2.4 + row)*1.6, 216 + row, 3, 1); } } } // reflejo de los faroles
    for (const [ix, iy] of [[56, 104], [150, 104], [244, 104], [338, 104], [432, 104]]){ x.fillStyle = 'rgba(255,190,120,0.18)'; for (let row=0; row<10; row+=2) x.fillRect(ix + Math.sin(t*2 + row + ix)*1.5, iy + 3 + row, 40 - row*2, 1); } // los docks iluminados en el agua
    // un velero que cruza el dique de fondo
    const vx = ((t*10) % 560) - 40; x.fillStyle = '#c8ccd8'; x.beginPath(); x.moveTo(vx, 113); x.lineTo(vx + 6, 113); x.lineTo(vx + 3, 102); x.fill(); p.R(vx - 1, 113, 9, 2, '#2a2e40'); p.R(vx + 3, 111, 1, 1, '#ffd27a');
    // farol de la cabecera
    { // luz cálida y suave: titila apenas, ilumina el muelle debajo y tiene su cono de luz
      const fl = .9 + .05*Math.sin(t*1.7) + .03*Math.sin(t*7.3 + 1) + .02*Math.sin(t*13.1) - (Math.sin(t*.37) > .985 ? .25 : 0), lx = 5.5, ly = 120.5;
      x.save(); x.globalCompositeOperation = 'lighter';
      const cone = x.createLinearGradient(0, ly, 0, 198); cone.addColorStop(0, `rgba(255,205,130,${.16*fl})`); cone.addColorStop(1, 'rgba(255,205,130,0)'); x.fillStyle = cone; x.beginPath(); x.moveTo(lx - 2, ly + 2); x.lineTo(lx + 2, ly + 2); x.lineTo(lx + 30, 198); x.lineTo(lx - 18, 198); x.closePath(); x.fill();
      const pool = x.createRadialGradient(lx + 6, 192, 1, lx + 6, 192, 30); pool.addColorStop(0, `rgba(255,200,120,${.2*fl})`); pool.addColorStop(.6, `rgba(255,190,110,${.07*fl})`); pool.addColorStop(1, 'rgba(255,190,110,0)'); x.fillStyle = pool; x.beginPath(); x.ellipse(lx + 6, 192, 30, 9, 0, 0, 7); x.fill();
      const halo = x.createRadialGradient(lx, ly, 1, lx, ly, 38); halo.addColorStop(0, `rgba(255,226,170,${.5*fl})`); halo.addColorStop(.15, `rgba(255,210,140,${.22*fl})`); halo.addColorStop(.5, `rgba(255,190,120,${.07*fl})`); halo.addColorStop(1, 'rgba(255,190,120,0)'); x.fillStyle = halo; x.beginPath(); x.arc(lx, ly, 38, 0, 7); x.fill();
      x.fillStyle = `rgba(255,214,150,${.12*fl})`; x.fillRect(4, 124, 3, 70); x.restore(); // el poste toma luz de arriba
      p.R(1, 116, 9, 2, '#2a2e36'); p.R(2, 115, 7, 1, '#3a3e48'); p.R(5, 113, 1, 2, '#3a3e48'); p.R(2, 118, 1, 4, '#2a2e36'); p.R(8, 118, 1, 4, '#2a2e36'); // capuchón y armazón
      p.R(3, 118, 5, 4, `rgba(255,${Math.round(220 + 20*fl)},170,1)`); p.R(4, 119, 3, 2, '#fffbe8'); p.R(1, 122, 9, 1, '#3a3e48');
      for (let k = 0; k < 3; k++){ const ang = t*(1.6 + k*.4) + k*2.1, mx = lx + Math.cos(ang)*(5 + k*2), my = ly + Math.sin(ang*1.3)*(4 + k); x.fillStyle = 'rgba(255,240,210,0.75)'; x.fillRect(mx, my, 1, 1); } } // bichitos alrededor de la luz
    { const bx0 = 352, by0 = 119, mx1 = 232, my1 = 18, ay = 120; // la aguja se dibuja al final: nada la tapa
      for (let k=0;k<12;k++){ const f = .1 + k*.07, cx = bx0 + (mx1 - bx0)*f, cy = by0 + (my1 - by0)*f, ax = bx0 - 24 - k*15; x.strokeStyle = 'rgba(240,244,248,0.95)'; x.lineWidth = .8; x.beginPath(); x.moveTo(cx, cy); x.lineTo(ax, ay - 1); x.stroke(); }
      x.fillStyle = '#f2f4f6'; x.beginPath(); x.moveTo(bx0 - 8, by0 + 2); x.lineTo(bx0 + 9, by0 + 2); x.quadraticCurveTo((bx0 + mx1)/2 + 8, (by0 + my1)/2, mx1 + 2, my1); x.lineTo(mx1 - 1, my1 + 2); x.quadraticCurveTo((bx0 + mx1)/2 - 6, (by0 + my1)/2 + 6, bx0 - 8, by0 + 2); x.fill();
      x.fillStyle = 'rgba(110,120,150,0.6)'; x.beginPath(); x.moveTo(bx0 - 8, by0 + 2); x.lineTo(bx0 - 2, by0 + 2); x.lineTo(mx1 - .5, my1 + 1.5); x.fill(); x.fillStyle = 'rgba(255,255,255,0.85)'; x.beginPath(); x.moveTo(bx0 + 5, by0 + 2); x.lineTo(bx0 + 9, by0 + 2); x.lineTo(mx1 + 2, my1); x.fill(); /* lado iluminado por la luna (derecha) */
      { const lg = x.createRadialGradient(bx0 - 20, 60, 2, bx0 - 20, 60, 70); lg.addColorStop(0, 'rgba(200,215,255,0.10)'); lg.addColorStop(1, 'rgba(200,215,255,0)'); x.fillStyle = lg; x.fillRect(bx0 - 90, 0, 140, 130); }
      { /* base anterior: losa baja sobre el borde del puente, con el pie de la aguja metido adentro */ p.R(bx0 - 18, 119, 38, 5, '#dfe3e8'); p.R(bx0 - 18, 119, 38, 1, '#ffffff'); p.R(bx0 - 18, 123, 38, 1, '#7a808a'); p.R(bx0 + 18, 119, 2, 5, '#a8aeb8'); x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(bx0 - 18, 124, 38, 2); }
      MAPS.puente.tip = [mx1, my1]; const blink = Math.sin(t*3) > .3; p.C(mx1, my1, 1.5, blink ? '#ff3a3a' : '#5a1a1a'); }
  }
};

// ===== 5. SUBTE: ver js/subte.js =====

// ===== 6. MICROCENTRO (noche) =====
MAPS.centro = { name:'MICROCENTRO', lane:[132, 214], player:{x:32, y:150}, wallX:72,
  bake(x){ const p = P(x), r = mul(66);
    p.G(TOP, 100, '#06070f', '#1a1630');
    x.fillStyle = '#1c1a2c'; x.beginPath(); x.moveTo(236, 100); x.lineTo(240, 30); x.lineTo(244, 100); x.fill(); x.beginPath(); x.moveTo(237,34); x.lineTo(240,24); x.lineTo(243,34); x.fill(); // obelisco al fondo
    MAPS.centro.wins = []; let bx = 0;
    while (bx < W){ const bw = 22 + r()*30, bh = 50 + r()*50; if (bx > 200 && bx < 270){ bx = 272; continue; } p.R(bx, 112-bh, bw, bh, ['#1e2030','#24263a','#1a1c2a'][Math.floor(r()*3)]);
      for (let wy=112-bh+5; wy<106; wy+=6) for (let wx=bx+3; wx<bx+bw-4; wx+=5) MAPS.centro.wins.push([wx, wy, r()]); bx += bw + 1; }
    p.R(0, 108, W, 14, '#3a3a44'); p.R(0, 108, W, 1, '#5a5a66'); // vereda
    p.R(0, 122, W, 96, '#1a1c22'); for (let i=0;i<220;i++) p.R(r()*W, 124+r()*92, 2, 1, 'rgba(120,140,200,0.06)'); for (let i=20;i<W;i+=40) p.R(i, 168, 20, 2, '#d8d8c8');
    p.R(0, 218, W, BOT-218, '#3a3a44');
    p.R(320, 112, 46, 12, '#141414'); p.R(326, 104, 30, 10, '#141414'); p.R(320, 112, 46, 4, '#f2c230'); p.R(328, 106, 12, 6, '#5a7090'); p.R(342, 106, 12, 6, '#5a7090'); p.R(324, 122, 7, 5, '#0a0a0a'); p.R(356, 122, 7, 5, '#0a0a0a'); // taxi negro y amarillo
    p.R(0, 112, 52, 106, '#2a5a3a'); p.R(0, 112, 52, 4, '#3a7a4e'); p.R(4, 120, 44, 22, '#e8e0c8'); p.T('DIARIOS', 26, 131, '#2a2a2a', 7); p.R(4, 146, 44, 40, '#1e4a2e'); // kiosco de diarios
    p.R(150, 196, 22, 3, '#4a4a52'); for (let i=0;i<5;i++) p.R(151+i*4, 196, 2, 3, '#2a2a30'); // rejilla
  },
  anim(x, t){ const p = P(x);
    for (const [wx,wy,ph] of MAPS.centro.wins){ const on = ph < .45 && Math.sin(t*.5 + ph*60) > -.8; if (on) p.R(wx, wy, 2, 3, ph < .2 ? '#ffd27a' : '#bcd8ff'); }
    const neon = [[90,'FARMACIA','#3aff9a',3],[300,'CAMBIO','#ff4a8a',7],[400,'KIOSCO','#4ad8ff',11]];
    for (const [nx, s, c, ph] of neon){ const on = !(Math.sin(t*13 + ph) > .85 && Math.sin(t*2 + ph) > 0); p.R(nx-22, 76, 44, 12, '#0a0a12'); p.T(s, nx, 82, on ? c : '#2a2a34', 7); if (on){ x.fillStyle = c + '22'; x.fillRect(nx-26, 72, 52, 20); const rg = x.createRadialGradient(nx, 150, 2, nx, 150, 28); rg.addColorStop(0, c + '30'); rg.addColorStop(1, c + '00'); x.fillStyle = rg; x.fillRect(nx-30, 124, 60, 54); } }
    const ph = Math.floor(t/2) % 3; p.R(200, 92, 4, 26, '#2a2a2a'); p.R(197, 82, 10, 12, '#111'); p.C(202, 85, 1.5, ph===0 ? '#ff3a3a' : '#3a1414'); p.C(202, 88, 1.5, ph===1 ? '#ffc23a' : '#3a2e14'); p.C(202, 91, 1.5, ph===2 ? '#3aff6a' : '#143a1c');
    for (let i=0;i<5;i++){ const sy = 194 - ((t*14 + i*6) % 30); x.fillStyle = 'rgba(220,220,230,' + (0.18*(1-(194-sy)/30)) + ')'; x.beginPath(); x.arc(161 + Math.sin(t*2+i)*3, sy, 4 + (194-sy)*.15, 0, 7); x.fill(); }
    const pxp = (t*60) % 560 - 40, pyp = 160 + Math.sin(t*3)*8; p.R(pxp, pyp, 4, 3, '#e8e4d8'); p.R(pxp+1, pyp+1, 2, 1, '#9a9a9a');
  }
};

function drawProp(x, pr, t){ if (!pr.sway){ if (pr.w) x.drawImage(pr.img, pr.x, pr.y, pr.w, pr.h); else x.drawImage(pr.img, pr.x, pr.y); if (pr.after) pr.after(x, pr, t); return; }
  const gust = Math.sin(t*1.1 + pr.ph) * .5 + Math.sin(t*2.3 + pr.ph*1.7) * .2; // ráfagas que recorren el campo
  // el vaivén se pre-dibuja en 9 inclinaciones (a 3x) y se elige la más cercana: mucho más barato que deformar cada cuadro
  const lv = Math.max(-4, Math.min(4, Math.round(gust*.32/.045))); pr.sk = pr.sk || {}; let c = pr.sk[lv];
  if (!c){ const k = lv*.045, S = 3, hgt = pr.img.height, pad = Math.ceil(Math.abs(k)*32) + 2; c = document.createElement('canvas'); c.width = (pr.img.width + pad*2)*S; c.height = hgt*S; const cx = c.getContext('2d'); cx.imageSmoothingEnabled = false;
    cx.setTransform(S, 0, k*S, S, (18 + pad)*S, 32*S); cx.drawImage(pr.img, -18, -32); c.pad = pad; pr.sk[lv] = c; }
  x.drawImage(c, pr.x - c.pad, pr.baseY - 32, c.width/3, c.height/3); }
// ---------- campo igual de alto que en el Barrio (carril 52..226) en todos los niveles ----------
// No se redibuja nada: lo de arriba del piso (cielo, vidrio, skyline) se corre hacia arriba, lo de abajo (baranda, agua) hacia abajo,
// y el hueco que queda se completa repitiendo una franja del mismo piso. Es como alejar la cámara sobre el piso sin tocar los detalles.
function stretchMap(M, cut, dT, cutB, dB, band, keep){ const ob = M.bake, oa = M.anim, of = M.fg, B = 232, SK = 4, WX = M.wallX;
  const my = y => y < cut ? y - dT : y >= cutB ? y + dB : band === 'stretch' ? cut - dT + (y - cut)*(cutB - cut + dT + dB)/(cutB - cut) : y; // dónde termina cada punto del mapa original
  M.lane = [M.lane[0] - dT, M.lane[1] + dB]; M.player = {x:M.player.x, y:keep && M.player.x < keep[0] ? M.player.y : my(M.player.y)}; if (M.bossY) M.bossY = my(M.bossY);
  M.bake = function(x){ const o = document.createElement('canvas'); o.width = W*SK; o.height = H*SK; const ox = o.getContext('2d'); ox.scale(SK, SK); ob.call(M, ox);
    const cp = (sx, sy, w, h, dx, dy) => { if (w > 0 && h > 0) x.drawImage(o, sx*SK, sy*SK, w*SK, h*SK, dx, dy, w, h); };
    const seg = (sy, sh, dy) => cp(0, sy, W, sh, 0, dy);
    // franja de piso repetida: la parte de la izquierda (pared/estructura) igual, y el campo corrido en ronda para que no se note la repetición
    const fill = (y0, y1, b0, b1) => { let k = 0; for (let y = y0; y < y1; y += b1 - b0, k++){ const h = Math.min(b1 - b0, y1 - y), sh = [0, 157, 83, 229][k % 4], fw = W - WX;
      cp(0, b0, WX, h, 0, y); cp(WX + sh, b0, fw - sh, h, WX, y); cp(WX, b0, sh, h, WX + fw - sh, y); } };
    seg(dT, cut - dT, 0);
    if (band === 'stretch') x.drawImage(o, 0, cut*SK, W*SK, (cutB - cut)*SK, 0, cut - dT, W, cutB - cut + dT + dB); // piso liso (puente): se estira parejo, sin costuras
    else { fill(cut - dT, cut, band[0], band[1]); seg(cut, cutB - cut, cut); if (dB > 0) fill(cutB, cutB + dB, band[2], band[3]); }
    if (dB > 0) seg(cutB, B - cutB - dB, cutB + dB);
    seg(B, H - B, B);
    if (keep){ const kw = keep[0], ky = keep[1]; cp(0, 0, kw, cut - dT, 0, 0); for (let y = cut - dT; y < ky; y += band[1] - band[0]) cp(kw, band[0], kw, Math.min(band[1] - band[0], ky - y), 0, y); cp(0, ky, kw, B - ky, 0, ky); } // la estructura de la izquierda (torre, estante) queda entera
    if (M.props && !M.props._st){ for (const pr of M.props){ const d = (pr.baseY || pr.y) < cut ? -dT : pr.y >= cutB ? dB : 0; pr.y += d; if (pr.baseY != null) pr.baseY += d; } M.props._st = 1; } };
  const st = band === 'stretch', k = (cutB - cut + dT + dB)/(cutB - cut);
  const three = f => f && function(x, t){ for (const [y0, y1, d] of [[0, cut - dT, -dT], st ? [cut - dT, cutB + dB, 'S'] : [cut, cutB, 0], [cutB + dB, B, dB]]){ if (y1 <= y0) continue; x.save(); x.beginPath(); x.rect(keep && d < 0 ? keep[0] : 0, y0, W, y1 - y0); x.clip(); if (d === 'S'){ x.translate(0, cut - dT); x.scale(1, k); x.translate(0, -cut); } else x.translate(0, d); f.call(M, x, t); x.restore(); } if (B < H){ x.save(); x.beginPath(); x.rect(0, B, W, H - B); x.clip(); f.call(M, x, t); x.restore(); } };
  if (oa) M.anim = three(oa); if (of) M.fg = three(of); }
window.DK_DRAWPROP = drawProp;
window.DK_MAPS = MAPS;
})();
