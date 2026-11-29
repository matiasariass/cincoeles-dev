// SUBTE (versión nueva): andenes arriba y abajo, vías en el medio, pasarela a la izquierda y el túnel a la derecha
(function(){
const W = 480, TOP = 14, BOT = 232;
function mul(seed){ let a = seed>>>0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a>>>15, 1 | a); t = t + Math.imul(t ^ t>>>7, 61 | t) ^ t; return ((t ^ t>>>14)>>>0)/4294967296; }; }
const P = (x) => ({
  R:(a,b,w,h,c) => { x.fillStyle = c; x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h)); },
  C:(a,b,r,c) => { x.fillStyle = c; x.beginPath(); x.arc(a,b,r,0,7); x.fill(); },
  G:(y0,y1,c0,c1,x0=0,w=W) => { const g = x.createLinearGradient(0,y0,0,y1); g.addColorStop(0,c0); g.addColorStop(1,c1); x.fillStyle = g; x.fillRect(x0,y0,w,y1-y0); },
  T:(s,a,b,c,size=6,al='center') => { x.fillStyle = c; x.font = '700 '+size+'px monospace'; x.textAlign = al; x.textBaseline = 'middle'; x.fillText(s,a,b); }
});
// medidas
const WALL0 = TOP, WALL1 = 40;          // pared de azulejos del fondo
const PA0 = 40, PA1 = 98;               // andén de arriba
const TR0 = 98, TR1 = 150;              // foso de vías
const PB0 = 150, PB1 = BOT;             // andén de abajo
const BR0 = 0, BR1 = 50;                // pasarela (puente peatonal)
const TUN = 430;                        // empieza la boca del túnel

function tiles(p, x0, y0, w, h, base, joint){ p.R(x0, y0, w, h, base); for (let yy = y0; yy < y0 + h; yy += 4) p.R(x0, yy, w, 1, joint); for (let yy = y0, k = 0; yy < y0 + h; yy += 4, k++) for (let xx = x0 + (k % 2 ? 4 : 0); xx < x0 + w; xx += 8) p.R(xx, yy, 1, 4, joint); }
function floorTiles(p, x0, y0, w, h, r){ p.R(x0, y0, w, h, '#9c958a'); for (let yy = y0; yy < y0 + h; yy += 10) p.R(x0, yy, w, 1, '#8a8378'); for (let xx = x0; xx < x0 + w; xx += 10) p.R(xx, y0, 1, h, '#8a8378');
  for (let i = 0; i < w*h/60; i++){ const a = r(); p.R(x0 + r()*w, y0 + r()*h, 1 + (a < .2 ? 1 : 0), 1, a < .5 ? 'rgba(60,50,40,0.18)' : 'rgba(255,255,240,0.12)'); }
  for (let i = 0; i < w*h/2500; i++){ const cx = x0 + r()*w, cy = y0 + r()*h; p.C(cx, cy, 3 + r()*5, 'rgba(50,40,30,0.12)'); } }
function column(p, x, y){ // columna alta de hierro remachado (vista en 3/4)
  const hh = 48; p.C(x + 4, y + 3, 8, 'rgba(0,0,0,0.3)'); p.R(x - 5, y - hh + 4, 10, hh, '#3c4a5a'); p.R(x - 5, y - hh + 4, 3, hh, '#5a6c80'); p.R(x + 3, y - hh + 4, 2, hh, '#28323e'); p.R(x - 6, y + 2, 12, 3, '#28323e'); p.R(x - 7, y - hh + 2, 14, 3, '#28323e'); p.R(x - 7, y - hh + 2, 14, 1, '#5a6c80');
  for (let k = 0; k < 6; k++){ p.R(x - 4, y - hh + 8 + k*7, 1, 1, '#8aa0b4'); p.R(x + 2, y - hh + 8 + k*7, 1, 1, '#8aa0b4'); } }
function bench(p, x, y){ p.R(x - 13, y + 3, 28, 3, 'rgba(0,0,0,0.3)'); p.R(x - 12, y - 4, 24, 6, '#6a4428'); p.R(x - 12, y - 4, 24, 1, '#9a6a40'); for (let i = 0; i < 4; i++) p.R(x - 11 + i*6, y - 3, 5, 1, '#83552f'); p.R(x - 11, y + 2, 2, 3, '#2a2a2a'); p.R(x + 9, y + 2, 2, 3, '#2a2a2a'); }
function bin(p, x, y){ p.C(x + 1, y + 2, 4, 'rgba(0,0,0,0.3)'); p.R(x - 3, y - 6, 7, 8, '#6a6e72'); p.R(x - 3, y - 6, 7, 1, '#9ca0a4'); p.R(x - 2, y - 5, 5, 1, '#2a2c2e'); }
function edge(p, y, up){ // borde del andén: cordón de hormigón y franja amarilla con botones podotáctiles
  const sy = up ? y - 6 : y + 1; p.R(0, sy, TUN, 5, '#e2b83a'); for (let xx = 1; xx < TUN; xx += 3) for (let k = 0; k < 2; k++) p.R(xx, sy + 1 + k*2, 1, 1, '#b08a1e');
  p.R(0, up ? y - 1 : y, TUN, 1, '#d8d4c8'); p.R(0, up ? y : y - 1, TUN, 1, '#4a4640'); }
function rails(p, r){ // foso: balasto, durmientes, rieles y tercer riel
  p.R(0, TR0, W, TR1 - TR0, '#1c1a17'); p.G(TR0, TR0 + 8, 'rgba(0,0,0,0.6)', 'rgba(0,0,0,0)');
  for (let i = 0; i < 1600; i++) p.R(r()*W, TR0 + 4 + r()*(TR1 - TR0 - 6), 1, 1, ['#3a352e','#2a2621','#4a443b','#55504a'][i % 4]);
  for (let xx = 2; xx < W; xx += 12){ p.R(xx, TR0 + 10, 6, 32, '#3a2c22'); p.R(xx, TR0 + 10, 6, 1, '#55402e'); p.R(xx + 5, TR0 + 10, 1, 32, '#251b14'); }
  for (const ry of [TR0 + 14, TR0 + 36]){ p.R(0, ry, W, 3, '#5a5a62'); p.R(0, ry, W, 1, '#d0d4dc'); p.R(0, ry + 3, W, 1, '#1a1a1e'); for (let xx = 4; xx < W; xx += 12) p.R(xx, ry - 1, 2, 5, '#2e2e34'); }
  p.R(0, TR0 + 46, W, 2, '#6a5a3a'); p.R(0, TR0 + 46, W, 1, '#8a7a50'); for (let xx = 20; xx < W; xx += 40) p.R(xx, TR0 + 45, 3, 4, '#3a3a40'); // tercer riel con aisladores
  for (let i = 0; i < 18; i++){ const cx = r()*W, cy = TR0 + 6 + r()*40; p.R(cx, cy, 2 + r()*3, 1, ['#b8b0a0','#7a8a9a','#a04030','#e8e0c8'][i % 4]); } // basura entre las vías
  p.R(0, TR0, W, 1, 'rgba(0,0,0,0.8)'); }
function sign(p, x, y, txt){ p.R(x - 1, y - 1, 46, 10, '#101010'); p.R(x, y, 44, 8, '#1d3e8a'); p.R(x, y, 44, 1, '#3e64b8'); p.T(txt, x + 22, y + 4.5, '#ffffff', 5); }
function poster(p, x, y, c1, c2, r){ p.R(x, y, 18, 14, '#1a1a1a'); p.R(x + 1, y + 1, 16, 12, c1); p.R(x + 2, y + 2, 12, 3, c2); for (let i = 0; i < 3; i++) p.R(x + 2, y + 7 + i*2, 6 + r()*8, 1, 'rgba(0,0,0,0.45)'); if (r() < .6) p.R(x + 10, y + 1, 7, 5, 'rgba(230,220,200,0.55)'); } // afiche medio arrancado
function lineMap(p, x, y){ p.R(x, y, 34, 16, '#f0ece0'); p.R(x, y, 34, 1, '#ffffff'); const col = ['#00a0d0','#e2231a','#0067b1','#008c45','#6d3f98','#ffd200'];
  col.forEach((c, i) => { p.R(x + 3, y + 3 + i*2, 22 + (i % 3)*3, 1, c); }); p.R(x - 1, y - 1, 36, 1, '#2a2a2a'); p.R(x - 1, y + 16, 36, 1, '#2a2a2a'); }

function bake(x){ const p = P(x), r = mul(91);
  tiles(p, 0, WALL0, W, WALL1 - WALL0, '#ebe6d6', '#cfc8b4');
  p.R(0, 19, W, 4, '#1d6e8a'); p.R(0, 19, W, 1, '#2e92b4'); p.R(0, 22, W, 1, '#124a5e'); for (let xx = 0; xx < W; xx += 16) p.R(xx + 6, 20, 4, 2, '#e8c040'); // guarda
  for (let i = 0; i < 80; i++){ const tx = r()*W, ty = WALL0 + r()*26; p.R(tx, ty, 3, 1, 'rgba(70,60,40,0.18)'); } for (let i = 0; i < 6; i++){ const tx = 60 + r()*360; p.R(tx, WALL0 + 2 + r()*20, 1, 6 + r()*6, 'rgba(70,60,40,0.25)'); } // hollín y grietas
  sign(p, 100, 27, 'SAN JUAN'); sign(p, 330, 27, 'SAN JUAN');
  poster(p, 162, 24, '#c84030', '#f0d040', r); poster(p, 290, 24, '#2a6a9a', '#f0f0f0', r); lineMap(p, 388, 23); poster(p, 70, 24, '#3a8a4a', '#f0e0a0', r);
  p.R(0, WALL1 - 2, W, 2, '#5a5448'); p.R(0, WALL1, W, 2, 'rgba(0,0,0,0.35)'); // zócalo
  floorTiles(p, 0, PA0, W, PA1 - PA0, r); floorTiles(p, 0, PB0, W, PB1 - PB0, r);
  edge(p, PA1, true); edge(p, PB0, false);
  rails(p, r);
  bench(p, 118, 56); bench(p, 238, 56); bench(p, 352, 56); bin(p, 176, 58); bin(p, 298, 58);
  // las columnas con farol ya no van pintadas en el piso: son objetos (tapan a quien pasa por detrás y nadie las pisa)
  bench(p, 160, PB0 + 50); bench(p, 280, PB0 + 50); bin(p, 395, PB0 + 50);
  p.R(388, PB0 + 18, 4, 7, '#c8281e'); p.R(388, PB0 + 18, 4, 1, '#f05a40'); p.R(389, PB0 + 16, 2, 2, '#2a2a2a'); // matafuego
  p.R(150, PB0 + 25, 10, 6, '#3a5a8a'); p.R(150, PB0 + 25, 10, 1, '#5a7aaa'); p.R(154, PB0 + 23, 3, 2, '#2a2a2a'); // valija
  for (let i = 0; i < 7; i++){ p.R(60 + r()*350, PB0 + 8 + r()*68, 4, 3, '#e8e0c8'); p.R(60 + r()*350, PA0 + 4 + r()*40, 4, 3, '#d8d0b8'); } // diarios
  const pin = y => Math.sin(Math.PI*(y - TOP)/(BOT - TOP)), xl = y => Math.round(BR0 + 1 + 12*pin(y)), xr = y => Math.round(BR1 + 4 - 12*pin(y));
  for (let y = TOP; y < BOT; y++){ const a = xl(y), b = xr(y); p.R(b, y, 5, 1, 'rgba(0,0,0,0.45)'); p.R(a - 3, y, 3, 1, 'rgba(0,0,0,0.3)'); p.R(a, y, b - a, 1, (y - TOP) % 6 ? '#7c8088' : '#6a6e76'); }
  for (let i = 0; i < 400; i++){ const y = TOP + r()*(BOT - TOP), a = xl(y), b = xr(y); p.R(a + 3 + r()*(b - a - 6), y, 1, 1, i % 2 ? '#8e929a' : '#646870'); }
  for (let y = TOP; y < BOT; y++){ for (const bx of [xl(y), xr(y) - 2]){ p.R(bx, y, 2, 1, '#3a3e46'); p.R(bx, y, 1, 1, '#a8acb4'); } } // barandas que siguen la curva
  for (let y = TOP + 4; y < BOT; y += 14){ p.R(xl(y) - 1, y, 4, 3, '#2a2e34'); p.R(xr(y) - 3, y, 4, 3, '#2a2e34'); } // postes
  for (const sy of [40, 216]){ const a = xl(sy) + 5, b = xr(sy) - 5; p.R(a, sy, b - a, 4, '#e2b83a'); for (let xx = a; xx < b; xx += 4) p.R(xx, sy, 2, 4, '#2a2a2a'); } // bordes de escalera
  // boca del túnel a la derecha: pared de cabecera y portal oscuro
  p.R(TUN, TOP, W - TUN, BOT - TOP, '#3e3a34'); tiles(p, TUN, TOP, W - TUN, BOT - TOP, '#4a453d', '#3a362f');
  x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(TUN - 4, TOP, 4, BOT - TOP);
  p.R(TUN + 8, TR0 - 26, W - TUN - 8, TR1 - TR0 + 30, '#070605'); x.fillStyle = '#070605'; x.beginPath(); x.ellipse(TUN + 8, (TR0 + TR1)/2 - 10, 10, (TR1 - TR0 + 30)/2, 0, 0, 7); x.fill();
  p.R(TUN + 8, TR0 - 28, W - TUN - 8, 2, '#6a645a');
  const g = x.createLinearGradient(TUN + 8, 0, W, 0); g.addColorStop(0, 'rgba(7,6,5,0)'); g.addColorStop(1, 'rgba(0,0,0,0.6)'); x.fillStyle = g; x.fillRect(TUN + 8, TR0 - 26, W - TUN - 8, TR1 - TR0 + 30);
  for (const ry of [TR0 + 14, TR0 + 36]) { p.R(TUN, ry, 30, 1, '#4a4a52'); } // los rieles se pierden en la oscuridad
  p.R(TUN + 14, TR0 - 18, 3, 3, '#3a0a0a'); p.R(TUN + 14, TR0 - 12, 3, 3, '#0a3a0a'); p.R(TUN + 13, TR0 - 20, 5, 12, 'rgba(40,40,40,0.6)'); // semáforo
  p.T('ANDÉN 1', 470, 60, 'rgba(230,220,200,0.6)', 5, 'right'); p.T('ANDÉN 2', 470, 200, 'rgba(230,220,200,0.6)', 5, 'right');
  // un poco de oscuridad hacia los bordes (luz de tubos solo en el centro)
}
function anim(x, t){ const p = P(x);
  // goteras del techo y chispas en el tercer riel
  for (let i = 0; i < 3; i++){ const dx = 150 + i*110, dy = PA0 + ((t*50 + i*37) % 50); p.R(dx, dy, 1, 2, 'rgba(160,190,220,0.7)'); }
  if (Math.sin(t*5.3) > .96){ for (let k = 0; k < 6; k++) p.R(260 + k*2 + Math.random()*3, TR0 + 46 - k*1.5, 1, 1, k % 2 ? '#fff2a0' : '#9ad8ff'); }
}
// faroles: la estación está a oscuras salvo donde alumbran (se dibuja encima de todo, zombis incluidos)
const LAMPS = [[90, 38, 1], [210, 38, 1], [330, 38, .3], [100, PB0 - 20, 1], [220, PB0 - 20, 1], [340, PB0 - 20, 1], [26, 60, .8], [26, 200, .8], [404, 52, .7]];
let DARK = null;
function darkLayer(){ if (DARK) return DARK; const k = 2, c = document.createElement('canvas'); c.width = W*k; c.height = 270*k; const x = c.getContext('2d'); x.scale(k, k);
  x.fillStyle = 'rgba(4,5,12,0.84)'; x.fillRect(0, TOP, W, BOT - TOP + 40); x.globalCompositeOperation = 'destination-out';
  for (const [lx, ly, s] of LAMPS){ const fy = ly + 26, g = x.createRadialGradient(lx, fy, 4, lx, fy, 44*s + 14); g.addColorStop(0, 'rgba(0,0,0,0.95)'); g.addColorStop(.55, 'rgba(0,0,0,0.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(lx - 90, fy - 90, 180, 180); }
  const t = x.createRadialGradient(26, 128, 4, 26, 128, 40); t.addColorStop(0, 'rgba(0,0,0,0.85)'); t.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = t; x.fillRect(0, 80, 80, 100); // el jugador queda bajo un farol
  return DARK = c; }
function fg(x, t){ const p = P(x); x.save(); x.imageSmoothingEnabled = true; x.drawImage(darkLayer(), 0, 0, W, 270);
  x.globalCompositeOperation = 'lighter';
  for (const [lx, ly, s] of LAMPS){ const fl = s < .5 ? (Math.sin(t*23) > .2 || Math.sin(t*2.7) > .7 ? .15 : 1) : 1 + Math.sin(t*9 + lx)*.03, fy = ly + 26, g = x.createRadialGradient(lx, fy, 2, lx, fy, 42*Math.max(s, .5));
    g.addColorStop(0, 'rgba(255,170,90,'+(.13*fl)+')'); g.addColorStop(1, 'rgba(255,170,90,0)'); x.fillStyle = g; x.fillRect(lx - 70, fy - 70, 140, 140);
    const h = x.createRadialGradient(lx, ly, 0, lx, ly, 9); h.addColorStop(0, 'rgba(255,220,150,'+(.6*fl)+')'); h.addColorStop(1, 'rgba(255,200,120,0)'); x.fillStyle = h; x.fillRect(lx - 10, ly - 10, 20, 20); }
  x.globalCompositeOperation = 'source-over';
  for (const [lx, ly, s] of LAMPS){ const on = s >= .5 || !(Math.sin(t*23) > .2 || Math.sin(t*2.7) > .7); // farol de hierro con vidrio
    p.R(lx - 1, ly - 7, 2, 3, '#1a1a1a'); p.R(lx - 3, ly - 4, 6, 1, '#1a1a1a'); p.R(lx - 3, ly - 3, 6, 6, '#141414'); p.R(lx - 2, ly - 2, 4, 4, on ? '#ffd98a' : '#5a4a30'); p.R(lx - 2, ly - 2, 1, 4, on ? '#fff2c8' : '#6a5a40'); p.R(lx - 4, ly + 3, 8, 1, '#1a1a1a'); }
  // cartel LED, semáforo y el tren que se acerca brillan por encima de la oscuridad
  const msg = '  PRÓXIMO TREN: SIN SERVICIO  ·  NO CRUCE LAS VÍAS  ·', n = 25, off = Math.floor(t*6) % msg.length, s2 = (msg + msg).slice(off, off + n);
  p.R(196, 28, 82, 8, '#0a0a0a'); p.R(196, 28, 82, 1, '#3a3a3a'); p.T(s2, 237, 32, '#ff9a20', 5);
  if (Math.sin(t*3) > 0){ p.R(TUN + 14, TR0 - 18, 3, 3, '#ff3a2a'); x.fillStyle = 'rgba(255,60,40,0.18)'; x.beginPath(); x.arc(TUN + 15, TR0 - 16, 3.5, 0, 7); x.fill(); }
  const cyc = t % 9; if (cyc > 6){ const a = Math.sin((cyc - 6)/3*Math.PI); const gr = x.createRadialGradient(W - 6, (TR0 + TR1)/2, 2, W - 6, (TR0 + TR1)/2, 60); gr.addColorStop(0, 'rgba(255,240,190,'+(.5*a)+')'); gr.addColorStop(1, 'rgba(255,240,190,0)'); x.fillStyle = gr; x.fillRect(TUN - 20, TR0 - 40, W - TUN + 20, TR1 - TR0 + 80); p.R(W - 8, TR0 + 18, 3, 3, 'rgba(255,250,220,'+a+')'); p.R(W - 8, TR0 + 32, 3, 3, 'rgba(255,250,220,'+a+')'); }
  x.restore(); }
const COLS = [[90, 84], [210, 84], [330, 84], [100, PB0 + 26], [220, PB0 + 26], [340, PB0 + 26]];
const colProps = COLS.map(([cx, cy]) => { const c = document.createElement('canvas'); c.width = 28; c.height = 64; column(P(c.getContext('2d')), 12, 56); return {img:c, x:cx - 12, y:cy - 56, baseY:cy + 3}; });
window.DK_MAPS.subte = { name:'SUBTE', lane:[48, 222], player:{x:26, y:128}, wallX:62, bake, anim, fg, props:colProps, blockers:COLS.map(([cx, cy]) => ({x:cx, y:cy + 2, w:8, h:5})) };
})();
