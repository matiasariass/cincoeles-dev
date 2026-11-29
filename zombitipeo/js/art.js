// ===================== ARTE PROPIO (sprites dibujados por código) =====================
function cnv(w, h){ const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function painter(c){ const x = c.getContext('2d'); return (a,b,w,h,col) => { x.fillStyle = col; x.fillRect(a,b,w,h); }; }

// ---------- Zombis: 14 diseños, base verde, mirando a la izquierda. 16x20 por cuadro ----------
const ZW = 16, ZH = 20;
const SK = {s:'#7fae5a', S:'#5f8a42', d:'#466e30', e:'#e0402a'};
function zombieFrame(id, f){
  const c = cnv(ZW, ZH), R = painter(c), leg = f ? 1 : -1;
  let skin = SK.s, shade = SK.S, shirt = '#5a5e52', shirt2 = '#44473e', pants = '#33363d', hair = '#2b2a22';
  const legs = (y=15, col=pants) => { R(6, y, 2, 4 + (leg>0?0:-1), col); R(9, y, 2, 4 + (leg>0?-1:0), col); R(5 + (leg>0?0:1), y+4, 3, 1, '#1a1818'); R(9 + (leg>0?1:0), y+3+(leg>0?0:1), 3, 1, '#1a1818'); };
  const head = (hx=5, hy=2, col=skin) => { R(hx, hy, 6, 6, col); R(hx, hy+4, 6, 2, shade); R(hx+1, hy+2, 1, 1, SK.e); R(hx+1, hy+5, 3, 1, '#2a1a12'); };
  const arms = (y=9, col=skin) => { R(1, y + (f?0:1), 5, 2, col); R(1, y + 3 + (f?1:0), 4, 2, shade); };
  const torso = (col=shirt, col2=shirt2, y=8, h=7) => { R(5, y, 7, h, col); R(10, y, 2, h, col2); };
  switch (id){
    case 'caminante': legs(); torso('#6a6a5e','#55554a'); R(7,10,2,2,'#7a1414'); arms(); head(); R(5,1,6,2,hair); break;
    case 'bombero': legs(15,'#2a2e3a'); torso('#2c3446','#1e2432'); R(5,11,7,1,'#c8c050'); arms(9,skin); R(1,9,2,4,'#3a3e4a'); head(); R(4,1,8,3,'#1e2a40'); R(4,3,2,4,'#3a5a7a'); R(4,3,2,1,'#8ab0d0'); break; // casco y visera
    case 'corredor': legs(15,'#2c3a52'); R(4,8,7,6,'#a03a2e'); R(9,8,2,6,'#7a2c22'); R(0,8+(f?0:1),5,2,skin); R(1,11,4,2,shade); R(3,1,6,6,skin); R(3,5,6,2,shade); R(4,3,1,1,SK.e); R(3,0,6,2,'#4a2a1a'); break; // inclinado hacia adelante
    case 'griton': legs(); torso('#5a3a6a','#462e54'); R(2,3+(f?0:1),3,6,skin); R(11,3+(f?1:0),3,6,skin); R(5,2,6,7,skin); R(5,6,6,2,shade); R(6,4,1,1,SK.e); R(6,6,4,3,'#1a0808'); R(7,7,2,1,'#8a1a1a'); R(4,0,8,2,'#8a8a8a'); R(3,1,2,2,'#8a8a8a'); break; // boca abierta, brazos arriba
    case 'cuarentena': legs(15,'#c8a820'); R(4,7,9,9,'#e0c030'); R(11,7,2,9,'#b89a20'); for (let i=0;i<3;i++) R(5+i*3,12,2,1,'#141414'); arms(9,'#e0c030'); R(5,1,7,7,'#e0c030'); R(6,3,5,3,'#2a3a3a'); R(7,4,1,1,'#7ad0d0'); R(6,6,3,2,'#3a3a3a'); break; // traje y máscara
    case 'tanque': R(5,15,3,4,'#2a2622'); R(9,15,3,4,'#2a2622'); R(3,6,11,10,skin); R(11,6,3,10,shade); R(6,9,4,1,SK.d); R(5,12,5,1,SK.d); R(0,7+(f?0:1),4,4,skin); R(0,12,3,3,shade); R(5,1,6,6,skin); R(5,5,6,2,shade); R(6,3,1,1,SK.e); R(6,6,3,1,'#2a1a12'); R(4,8,1,5,'#8a2020'); break; // enorme
    case 'lider': legs(); R(3,7,10,9,'#8ab86a'); R(11,7,2,9,'#6a9a4e'); for (const [a,b] of [[5,9],[8,11],[6,13],[10,10]]) R(a,b,2,2,'#c8e090'); arms(8); head(5,1); R(5,0,6,1,hair); break; // panza hinchada con pústulas
    case 'pequeno': R(6,14,2,4+(leg>0?0:-1),'#3a3a40'); R(9,14,2,4+(leg>0?-1:0),'#3a3a40'); R(5,9,6,5,'#6a8ab0'); R(2,10+(f?0:1),4,2,skin); R(4,2,8,7,skin); R(4,7,8,2,shade); R(5,4,2,2,SK.e); R(5,7,3,1,'#2a1a12'); R(4,1,8,2,'#5a3a2a'); break; // cabezón diminuto
    case 'escupidor': legs(); torso('#4a5a2e','#3a4a24'); arms(10); R(5,4,6,5,'#c8e060'); R(6,5,4,3,'#a8c040'); R(4,0,6,5,skin); R(5,1,1,1,SK.e); R(3,4,2,2,'#c8e060'); R(2,6,1,2,'#c8e060'); break; // saco en el cuello
    case 'escudo': legs(15,'#262a30'); torso('#3a4250','#2a3038'); R(6,1,6,7,'#2a3446'); R(6,3,2,3,'#5a7a9a'); R(4,8,3,3,skin); break; // escudo se dibuja aparte
    case 'curador': legs(15,'#4a4a50'); torso('#d8d8cc','#b8b8ac'); R(6,10,3,3,'#8a1a1a'); R(9,12,2,2,'#8a1a1a'); arms(9,skin); R(0,9,2,1,'#c8c8d8'); R(0,10,1,1,'#c8c8d8'); head(); R(5,1,6,2,'#e8e8e0'); R(5,3,6,1,'#e8e8e0'); break; // guardapolvo, vendas y aguja
    case 'entrometido': legs(); torso('#3a3a4a','#2a2a38'); arms(); head(); R(4,2,1,4,'#141414'); R(11,2,1,4,'#141414'); R(4,1,8,1,'#141414'); R(11,0,1,2,'#8a8a8a'); R(11,0,1,1,f?'#ff3a3a':'#5a1a1a'); R(f?2:13,6,2,1,'#3ae0ff'); R(f?13:2,10,2,1,'#ff3ae0'); break; // auriculares, antena y glitch
    case 'pastor': R(5,15,3,4,'#3a2a1e'); R(9,15,3,4,'#3a2a1e'); R(4,6,9,10,'#5a4030'); R(11,6,2,10,'#46321e'); R(4,1,8,7,'#5a4030'); R(5,3,5,5,skin); R(6,4,1,1,'#ffd23a'); R(1,2,1,17,'#7a5a3a'); R(0,2,3,2,'#c8a040'); R(2,9+(f?0:1),3,2,skin); break; // capa, cayado con campana
    case 'plaga': legs(15,'#1e1e1a'); R(5,8,7,7,'#2e3a22'); R(10,8,2,7,'#1e2816'); for (let i=0;i<3;i++) R(11,6+i*3,3,1,'#5a6a3a'); R(1,9+(f?0:1),5,2,'#4a6a32'); R(5,2,6,6,'#3e5a2c'); R(5,6,6,2,'#2e4420'); R(6,4,2,1,'#ffe03a'); R(9,4,1,1,'#ffe03a'); break; // oscura, ojos que brillan, espinas
  }
  return c;
}
function whiteOf(src){ const c = cnv(src.width, src.height), x = c.getContext('2d'); x.drawImage(src,0,0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = '#fff'; x.fillRect(0,0,c.width,c.height); return c; }
function darkOf(src, a=.45){ const c = cnv(src.width, src.height), x = c.getContext('2d'); x.drawImage(src,0,0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(20,10,10,'+a+')'; x.fillRect(0,0,c.width,c.height); return c; }
const ZSPR = {};
for (const z of ZOMBIES){ const f = [zombieFrame(z.id,0), zombieFrame(z.id,1)]; ZSPR[z.id] = {f, w:f.map(whiteOf), dead:darkOf(f[0])}; }

// ---------- Jefes: diseños grandes propios, 34x40 por cuadro ----------
const BW = 34, BH = 40;
function bossFrame(id, f){
  const c = cnv(BW, BH), R = painter(c), lg = f ? 1 : 0, s = '#6c9a4e', S = '#4e7a38';
  const legs = (col) => { R(10, 32, 6, 7-lg, col); R(19, 32, 6, 6+lg, col); R(9, 38-lg, 8, 2, '#141414'); R(18, 37+lg, 8, 2, '#141414'); };
  switch (id){
    case 'topadora': legs('#3a3e44');
      R(6,10,24,23,'#5e646c'); for (let i=0;i<3;i++) for (let k=0;k<3;k++){ R(8+k*7, 12+i*7, 6, 6, '#7a8088'); R(8+k*7, 12+i*7, 6, 1, '#9aa0a8'); R(9+k*7, 13+i*7, 1, 1, '#3a3e44'); }
      R(0,14,8,12,'#8a9098'); R(0,14,2,12,'#c8ccd2'); R(2,18,3,4,'#5a5e64'); // ariete
      R(11,2,13,10,s); R(11,8,13,4,S); R(12,5,3,2,'#ff3a1a'); R(10,1,15,3,'#5e646c'); break;
    case 'sirena': legs('#2a2a38');
      R(11,14,13,19,'#3a3a52'); R(21,14,3,19,'#2a2a40'); R(13,20,9,6,'#1a1a24'); for (let i=0;i<3;i++) R(14+i*3,21,2,4,'#5a5a7a'); // parlante en el pecho
      R(4,13+lg,8,3,s); R(24,12-lg,7,3,s); R(13,2,10,10,s); R(13,9,10,3,S); R(15,5,2,2,'#ff3a3a');
      R(9,8,8,8,f ? '#e070a8' : '#c05a8a'); R(10,9,6,6,f ? '#f090c0' : '#d070a0'); // garganta que se hincha
      R(14,0,1,3,'#8a8a8a'); R(21,0,1,3,'#8a8a8a'); R(14,0,1,1,'#ff3a3a'); R(21,0,1,1,'#ff3a3a'); break;
    case 'ciruja': legs('#3a3020');
      R(14,4,19,22,'#7a5a3a'); R(16,2,15,6,'#8a6a46'); R(18,10,12,8,'#6a4a2e'); R(20,0,8,4,'#9a7a52'); for (let i=0;i<5;i++) R(15+i*3, 6+i*4, 2, 2, '#5a3e24'); // montaña de bolsas
      R(8,14,12,18,'#4a4a3a'); R(2,16+lg,8,3,s); R(6,7,9,9,s); R(6,13,9,3,S); R(7,10,2,1,'#ff3a1a'); R(5,5,11,3,'#3a3a2a'); break;
    case 'quimico': legs('#2a3a2a');
      R(18,8,14,22,'#5a6a5a'); R(20,10,10,18,'#3ad04a'); R(20,10,10,4,'#8af07a'); R(19,8,12,2,'#7a8a7a'); // tanque de ácido
      R(8,12,14,20,'#c8c050'); R(18,12,4,20,'#a8a040'); R(0,18,10,3,'#3a3a3a'); R(0,17,3,5,'#5a5a5a'); R(0,19,1,1,'#3ad04a'); // manguera
      R(9,2,11,11,'#c8c050'); R(10,5,9,5,'#2a3a3a'); R(11,6,2,2,'#7ad0d0'); R(16,6,2,2,'#7ad0d0'); R(12,10,5,3,'#3a3a3a'); break;
    case 'fiscal': legs('#141418');
      R(9,11,17,22,'#1a1a22'); R(23,11,3,22,'#101016'); R(15,11,5,10,'#e8e8e0'); R(17,12,1,9,'#8a1a1a'); // traje y corbata
      R(2,14+lg,8,3,s); R(0,10+lg,6,7,'#f0f0e0'); R(1,12+lg,4,1,'#9a9a9a'); R(1,14+lg,4,1,'#9a9a9a'); // papeles
      R(26,14-lg,6,3,s); R(29,8-lg,3,8,'#6a4a2a'); R(27,7-lg,7,3,'#8a6a3a'); // martillo
      R(12,1,11,11,s); R(12,9,11,3,S); R(14,5,2,2,'#ffe03a'); R(19,5,2,2,'#ffe03a'); R(11,0,13,3,'#141418'); break;
  }
  return c;
}
const BSPR = {};
for (const k in BOSSES){ const id = BOSSES[k].id; const f = [bossFrame(id,0), bossFrame(id,1)]; BSPR[id] = {f, w:f.map(whiteOf), dead:darkOf(f[0])}; }

// ---------- Personajes: 14x18 mirando a la derecha, con cosméticos ----------
// ===================== PERSONAJES CUBO (misma estética que los zombis: bloque sombreado, contorno oscuro, pixel art) =====================
// Lienzo 48x60 (se dibuja a 16x20 en el mundo). Miran a la derecha. Dos brazos y dos manos que agarran el arma.
const HERO = (function(){
const hx = h => [1,3,5].map(i => parseInt(h.slice(i, i + 2), 16)), toh = a => '#' + a.map(v => Math.max(0, Math.min(255, v|0)).toString(16).padStart(2, '0')).join('');
const L = (h, t) => toh(hx(h).map(v => v + (255 - v)*t)), D = (h, t) => toh(hx(h).map(v => v*(1 - t)));
let g, seed = 1; const RN = () => (seed = (seed*16807) % 2147483647)/2147483647;
const p = (x, y, c) => { g.fillStyle = c; g.fillRect(x, y, 1, 1); }, r = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
// bloque con luz arriba y la espalda (izquierda) más oscura: el espejo de los zombis, que miran a la izquierda
function block(x, y, w, h, c, o = {}){ const tp = o.top ?? 2, bk = o.back ?? 3; r(x, y, w, h, c); r(x, y, w, tp, L(c, .22)); r(x + w - 1, y + tp, 1, h - tp, L(c, .1)); r(x, y + tp, bk, h - tp, D(c, .2)); r(x, y + h - 1, w, 1, D(c, .32)); r(x + bk - 1, y, 1, tp, L(c, .1));
  if (o.spots !== false) for (let i = 0; i < (o.n ?? 8); i++){ const sx = x + 2 + (RN()*(w - 3)|0), sy = y + 3 + (RN()*(h - 4)|0); p(sx, sy, RN() < .6 ? D(c, .1) : L(c, .08)); } }
function outline(ctx, W, H, col = '#120d0c', skip){ const im = ctx.getImageData(0, 0, W, H), d = im.data, o = new Uint8ClampedArray(d), a = (x, y) => x >= 0 && y >= 0 && x < W && y < H && d[(y*W + x)*4 + 3] > 0, c = hx(col);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++){ if (a(x, y) || (skip && skip(x, y))) continue; if (a(x - 1, y) || a(x + 1, y) || a(x, y - 1) || a(x, y + 1)){ const i = (y*W + x)*4; o[i] = c[0]; o[i + 1] = c[1]; o[i + 2] = c[2]; o[i + 3] = 255; } } im.data.set(o); ctx.putImageData(im, 0, 0); }
function foot(x, y, c){ r(x, y, 7, 3, c); r(x, y, 7, 1, L(c, .2)); r(x, y + 2, 7, 1, D(c, .3)); r(x + 6, y, 1, 3, L(c, .08)); }
let EYE_MODE = 'open', EYE_SKIN = '#c98f68';
function eye(x, y, iris = '#3a2414', lid = '#2a1a10'){ if (EYE_MODE === 'closed'){ r(x - 1, y - 1, 4, 1, D(EYE_SKIN, .12)); r(x, y, 3, 3, EYE_SKIN); r(x - 1, y + 1, 4, 1, lid); p(x + 2, y + 2, D(EYE_SKIN, .2)); return; }
  r(x - 1, y - 1, 4, 1, lid); r(x, y, 3, 3, '#f4efe4'); r(x + 1, y, 2, 2, iris); p(x + 2, y, '#0e0806'); p(x + 1, y, L(iris, .35)); p(x, y + 2, '#d8cfc0'); if (EYE_MODE === 'squint'){ r(x - 1, y - 1, 4, 1, EYE_SKIN); r(x, y, 3, 1, lid); r(x, y + 2, 3, 1, D(EYE_SKIN, .1)); } }
// colores de cada personaje: piel, ropa del brazo (manga), mano
const LOOK = {rober:{sk:'#c98f68', sl:null, hd:null, aw:4}, sydney:{sk:'#f0c6a6', sl:null, hd:null, aw:3}, bombero:{sk:'#d6a07c', sl:'#a8843c', hd:'#2a2018', band:'#dce84a', aw:4}, guerrillero:{sk:'#b98260', sl:'#4e6238', hd:null, aw:4}, doc:{sk:'#ecc4a4', sl:'#f2f2ee', hd:'#7ab8d8', aw:4}};
const BODY = {x:14, w:20, h:25, bot:54};
function hero(id, cos, b, blink, pose){ const Lk = LOOK[id] || LOOK.rober, sk = Lk.sk, bo = pose === 'kick' ? 1 : b ? -1 : 0;
  EYE_SKIN = sk; EYE_MODE = blink ? 'closed' : (pose === 'aim' || pose === 'kick') ? 'squint' : 'open'; const x = BODY.x, w = BODY.w, y = BODY.bot - BODY.h + bo, h = BODY.h - bo;
  const hatC = cos && cos.gorro ? COSMETICS.find(q => q.id === cos.gorro) : null, ropa = cos && cos.ropa ? COSMETICS.find(q => q.id === cos.ropa) : null, acc = cos && cos.accesorio ? COSMETICS.find(q => q.id === cos.accesorio) : null;
  const cloth = c => c; seed = 300 + id.length*77;
  const ex = x + w - 6, ey = y + 6, API = {r, p, L, D}, C = {id, x, y, w, h, ex, ey, b, pants:{rober:'#3c5a7a', sydney:'#2e3a5a', bombero:'#a8843c', guerrillero:'#4e6238', doc:'#4a8a96'}[id] || '#3a3a40'};
  if (acc && COSART.isBack(acc.id)) COSART.accBack(API, acc, C);
  // pie de atrás, cuerpo y pie de adelante
  const shoe = {rober:'#e8e8e4', sydney:'#4a2a18', bombero:'#1b1b1b', guerrillero:'#1e1a16', doc:'#e8e8e4'}[id] || '#3b3633';
  foot(x + 9, BODY.bot, D(shoe, .25)); block(x, y, w, h, sk, {n:6});
  if (id === 'rober'){ // musculosa blanca, short de jean, barba tupida en punta
    if (ropa) COSART.ropa(API, ropa, C); else { const tk = '#f2f0ea'; block(x, y + 12, w, h - 16, tk, {spots:false, top:1}); r(x + 4, y + 12, 3, 2, sk); r(x + w - 7, y + 12, 3, 2, sk); r(x + 7, y + 12, 6, 1, D(tk, .12));
    block(x, y + h - 4, w, 4, '#3c5a7a', {spots:false, top:1}); r(x, y + h - 4, w, 1, '#3a2a1c'); p(x + 10, y + h - 4, '#c8a040'); }
    r(x, y, w, 3, '#2a1a10'); r(x, y + 3, 3, 4, '#2a1a10'); r(x + 3, y + 3, 2, 1, '#2a1a10'); p(x + 6, y + 3, '#3a2618'); p(x + 12, y + 3, '#3a2618');
    eye(ex, ey); r(ex - 2, ey - 2, 6, 1, '#2a1a10'); r(x + w, y + 8, 1, 2, D(sk, .15));
    const bd = '#3a2416'; r(x + w - 11, y + 10, 11, 4, bd); r(x + w - 10, y + 14, 9, 2, bd); r(x + w - 8, y + 16, 6, 2, bd); r(x + w - 6, y + 18, 3, 2, bd); p(x + w - 5, y + 20, bd); r(x + w - 13, y + 9, 2, 3, bd);
    for (let i = 0; i < 9; i++) p(x + w - 11 + (i*5) % 10, y + 11 + (i*3) % 8, i % 2 ? '#4e3220' : '#24160c'); r(x + w - 6, y + 10, 4, 1, '#2a1a10'); r(x + w - 5, y + 11, 3, 1, '#7a3a2e'); }
  if (id === 'sydney'){ // rubia de pelo largo, top rojo que marca el busto, jean
    const hr = '#e4c060', top = '#b0322c'; if (ropa) COSART.ropa(API, ropa, C); else { block(x, y + 12, w, 7, top, {spots:false, top:1}); r(x + w, y + 13, 2, 4, top); r(x + w, y + 13, 2, 1, L(top, .25)); r(x + w + 1, y + 16, 1, 1, D(top, .3)); r(x + w - 4, y + 16, 4, 1, D(top, .25)); r(x + w - 9, y + 12, 3, 2, sk); p(x + w - 8, y + 14, sk);
    block(x, y + 19, w, h - 19, '#2e3a5a', {spots:false, top:1}); r(x, y + 19, w, 1, '#2a2018'); p(x + 12, y + 19, '#d8b050'); }
    r(x - 1, y - 2, w + 1, 4, hr); r(x - 1, y - 2, w + 1, 1, L(hr, .3)); r(x - 2, y, 6, 17, hr); r(x - 2, y + 2, 1, 14, D(hr, .25)); r(x + 1, y + 3, 1, 12, L(hr, .25)); r(x + 4, y + 2, 2, 5, hr); r(x + w - 7, y + 2, 7, 2, hr); p(x + w - 1, y + 4, hr); for (let i = 0; i < 4; i++) p(x + 6 + i*3, y - 1, D(hr, .2));
    eye(ex, ey, '#2a6a9a', '#1a1008'); p(ex + 3, ey - 1, '#1a1008'); r(x + w - 5, y + 11, 3, 1, '#c8404a'); p(x + w - 6, y + 9, '#e89a90'); r(x + w, y + 8, 1, 2, D(sk, .12)); }
  if (id === 'bombero'){ // traje con bandas reflectivas, casco rojo con escudo, tubo de aire
    r(x - 4, y + 10, 4, 11, '#c8c8c8'); r(x - 4, y + 10, 1, 11, '#e8e8e8'); r(x - 3, y + 8, 2, 2, '#8a8a8a');
    if (ropa) COSART.ropa(API, ropa, C); else { const ct = '#a8843c'; block(x, y + 12, w, h - 12, ct, {spots:false, top:1}); r(x, y + 15, w, 2, '#dce84a'); r(x, y + 16, w, 1, '#cfd3d6'); r(x, y + h - 6, w, 2, '#dce84a'); r(x, y + h - 5, w, 1, '#cfd3d6'); r(x + w - 8, y + 12, 1, h - 12, D(ct, .35)); for (let i = 0; i < 3; i++) r(x + w - 7, y + 18 + i*3, 2, 1, '#2a2a2a'); }
    eye(ex, ey); r(ex - 2, ey - 2, 5, 1, '#2a1a10'); r(x + w, y + 8, 1, 2, D(sk, .15)); r(x + w - 5, y + 11, 3, 1, '#7a3a2e'); for (let i = 0; i < 6; i++) p(x + w - 9 + (i*3) % 8, y + 9 + (i % 3), D(sk, .3));
    if (hatC) COSART.hairUnder(API, id, C); else { const hc = '#c9271b'; r(x - 2, y, w + 6, 2, D(hc, .3)); r(x - 2, y, w + 6, 1, hc); r(x + 2, y - 5, w - 5, 5, hc); r(x + 2, y - 5, w - 5, 1, L(hc, .3)); r(x + 4, y - 6, w - 9, 1, hc); r(x + 2, y - 4, 2, 4, D(hc, .25)); r(x + w - 8, y - 4, 4, 4, '#e9c14a'); p(x + w - 7, y - 3, hc); p(x + w - 6, y - 2, hc); } }
  if (id === 'guerrillero'){ // uniforme oliva, canana, pañuelo rojo, barba negra y boina con estrella
    if (ropa) COSART.ropa(API, ropa, C); else { const un = '#4e6238'; block(x, y + 12, w, h - 12, un, {spots:false, top:1}); for (let i = 0; i < 10; i++) r(x + 1 + (i*7) % (w - 3), y + 14 + (i*5) % (h - 15), 2, 1, i % 2 ? D(un, .25) : L(un, .15));
    for (let i = 0; i < 9; i++){ const bx = x + 2 + i*2, by = y + 12 + i; r(bx, by, 2, 2, '#5a3a1e'); p(bx + 1, by - 1, '#d8b048'); } r(x, y + h - 5, w, 1, '#2a2418'); }
    r(x + w - 9, y + 11, 9, 2, '#b82a22'); r(x + w - 9, y + 11, 9, 1, '#e04a3a');
    eye(ex, ey, '#2a1a10', '#1a120c'); r(ex - 2, ey - 2, 6, 1, '#1a120c'); r(x + w, y + 7, 1, 2, D(sk, .15));
    const bd = '#1e1610'; r(x + w - 10, y + 9, 10, 2, bd); r(x + w - 9, y + 11, 8, 1, bd); r(x + w - 13, y + 7, 3, 4, bd); r(x + w - 6, y + 9, 4, 1, '#2a1a10'); r(x + w - 5, y + 10, 3, 1, '#6a3026'); for (let i = 0; i < 5; i++) p(x + w - 10 + i*2, y + 10, '#3a2a1c');
    if (hatC) COSART.hairUnder(API, id, C); else { const bc = '#1c1c1e'; r(x - 1, y - 2, w - 1, 4, bc); r(x + 1, y - 3, w - 6, 1, bc); r(x - 2, y, 3, 2, bc); r(x - 1, y - 2, w - 1, 1, L(bc, .2)); r(x - 1, y + 1, w - 1, 1, D(bc, .4)); const sx = x + w - 6, sy = y - 1; p(sx, sy - 1, '#e8c040'); r(sx - 1, sy, 3, 1, '#e8c040'); p(sx - 1, sy + 1, '#e8c040'); p(sx + 1, sy + 1, '#e8c040'); } }
  if (id === 'doc'){ // guardapolvo blanco, ambo, estetoscopio, cofia, barbijo y anteojos
    if (ropa) COSART.ropa(API, ropa, C); else { const co = '#f2f2ee'; block(x, y + 12, w, h - 12, co, {spots:false, top:1}); r(x + w - 9, y + 12, 5, 5, '#4a8a96'); r(x + w - 8, y + 17, 3, 1, '#4a8a96'); r(x + w - 10, y + 12, 1, 7, D(co, .2)); r(x + w - 4, y + 12, 1, 7, D(co, .2)); r(x + w - 9, y + 19, 1, h - 20, D(co, .15));
    r(x + w - 11, y + 12, 1, 4, '#2a2a2e'); r(x + w - 3, y + 12, 1, 4, '#2a2a2e'); r(x + w - 10, y + 16, 2, 1, '#2a2a2e'); r(x + w - 5, y + 16, 2, 1, '#2a2a2e'); r(x + w - 8, y + 17, 3, 1, '#2a2a2e'); r(x + w - 7, y + 18, 2, 2, '#b8bcc4'); p(x + w - 7, y + 18, '#ffffff');
    r(x + 3, y + 17, 4, 1, D(co, .15)); p(x + 4, y + 15, '#2a4a9a'); p(x + 5, y + 15, '#c82a2a'); p(x + 4, y + 16, '#2a4a9a'); p(x + 5, y + 16, '#c82a2a'); }
    eye(ex, ey, '#3a2a1a', '#2a2a30'); r(ex - 1, ey - 1, 5, 1, '#2a2a2e'); r(ex - 1, ey + 3, 5, 1, '#2a2a2e'); r(ex - 1, ey, 1, 3, '#2a2a2e'); r(ex + 3, ey, 1, 3, '#2a2a2e'); r(x + 4, ey + 1, ex - x - 5, 1, '#2a2a2e'); r(x + w, y + 7, 1, 2, D(sk, .15));
    r(x + w - 10, y + 9, 10, 5, '#a8d8e0'); r(x + w - 10, y + 9, 10, 1, '#d8f0f4'); r(x + w - 9, y + 11, 8, 1, D('#a8d8e0', .15)); r(x + 4, y + 10, x + w - 10 - (x + 4), 1, '#e8f4f6');
    if (hatC) COSART.hairUnder(API, id, C); else { const cc = '#4a8a96'; r(x, y - 2, w, 5, cc); r(x, y - 2, w, 1, L(cc, .25)); r(x, y + 2, w, 1, D(cc, .25)); for (let i = 0; i < 4; i++) p(x + 3 + i*4, y, D(cc, .2)); } }
  const top = hatC && COSART.TOP.has(hatC.id);
  if (hatC && !top) COSART.hat(API, hatC, C);
  if (top && hatC.id !== 'espacial') COSART.hatTop(API, hatC, C);
  if (acc && !COSART.isBack(acc.id)) COSART.accFront(API, acc, C);
  if (top && hatC.id === 'espacial') COSART.hatTop(API, hatC, C);
  foot(x + 2, BODY.bot, shoe); }
// un brazo cuadrado de dos tramos (hombro → codo → mano) con la mano que agarra
function limbPx(ctx, id, cos, sh, tg, front, handOnly){ g = ctx; const Lk = LOOK[id] || LOOK.rober, ropa = cos && cos.ropa ? COSMETICS.find(q => q.id === cos.ropa) : null, dk = c => front ? c : D(c, .25), RI = ropa ? COSART.ropaInfo(ropa.id) : null;
  const sl = RI ? (RI.sl || RI.up || Lk.sk) : Lk.sl ? Lk.sl : Lk.sk, hd = Lk.hd || Lk.sk, t = Lk.aw, L1 = 7.5, L2 = 7.5;
  let [sx, sy] = sh, [tx, ty] = tg, dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy); if (d > L1 + L2 - .1){ const k = (L1 + L2 - .1)/d; tx = sx + dx*k; ty = sy + dy*k; dx = tx - sx; dy = ty - sy; d = L1 + L2 - .1; } d = Math.max(d, .5);
  const bs = Math.atan2(dy, dx), a = Math.acos(Math.max(-1, Math.min(1, (L1*L1 + d*d - L2*L2)/(2*L1*d)))); let ex = sx + Math.cos(bs + a)*L1, ey = sy + Math.sin(bs + a)*L1; const e2x = sx + Math.cos(bs - a)*L1, e2y = sy + Math.sin(bs - a)*L1; if (e2y > ey){ ex = e2x; ey = e2y; }
  const stamp = (ax, ay, bx, by, w, c, hi) => { const n = Math.ceil(Math.hypot(bx - ax, by - ay)*2) + 1; for (let i = 0; i <= n; i++){ const qx = Math.round(ax + (bx - ax)*i/n - w/2), qy = Math.round(ay + (by - ay)*i/n - w/2); r(qx, qy, w, w, c); } if (hi) for (let i = 0; i <= n; i++){ const qx = Math.round(ax + (bx - ax)*i/n - w/2), qy = Math.round(ay + (by - ay)*i/n - w/2); r(qx + 1, qy, Math.max(1, w - 2), 1, hi); } };
  if (handOnly){ const hx2 = Math.round(tx), hy2 = Math.round(ty), hc = dk(hd); r(hx2 - 2, hy2 - 2, 5, 4, hc); r(hx2 - 2, hy2 - 2, 5, 1, L(hc, .2)); r(hx2 + 2, hy2 - 1, 1, 3, D(hc, .25)); p(hx2 + 1, hy2, D(hc, .4)); return; }
  const upC = sl, foC = RI ? (RI.sl || Lk.sk) : id === 'guerrillero' ? Lk.sk : sl;
  stamp(sx, sy, ex, ey, t, dk(upC), L(dk(upC), .14)); if (id === 'rober' && upC === Lk.sk){ const mx = (sx + ex)/2, my = (sy + ey)/2; r(Math.round(mx - 2), Math.round(my - 3), 4, 2, dk(Lk.sk)); p(Math.round(mx - 1), Math.round(my - 3), L(dk(Lk.sk), .22)); }
  r(Math.round(ex - t/2), Math.round(ey - t/2), t, t, dk(upC)); stamp(ex, ey, tx, ty, t, dk(foC), L(dk(foC), .12)); if (id === 'guerrillero') r(Math.round(ex - t/2 - .5), Math.round(ey - t/2 - .5), t + 1, t + 1, dk(D(sl, .1)));
  if (RI && RI.bone){ stamp(sx, sy, ex, ey, 1, dk(RI.bone)); stamp(ex, ey, tx, ty, 1, dk(RI.bone)); }
  if (RI && RI.cuff){ const bx = ex + (tx - ex)*.78, by = ey + (ty - ey)*.78; r(Math.round(bx - t/2), Math.round(by - t/2), t, t, dk(RI.cuff)); }
  if (Lk.band && !RI){ const bx = ex + (tx - ex)*.65, by = ey + (ty - ey)*.65; r(Math.round(bx - t/2), Math.round(by - t/2), t, t, '#dce84a'); }
  if (id === 'sydney'){ const bx = ex + (tx - ex)*.82, by = ey + (ty - ey)*.82; r(Math.round(bx - 1), Math.round(by - 1), 3, 2, '#e8c040'); }
  const hx2 = Math.round(tx), hy2 = Math.round(ty), hc = dk(hd); r(hx2 - 2, hy2 - 2, 5, 4, hc); r(hx2 - 2, hy2 - 2, 5, 1, L(hc, .2)); r(hx2 + 2, hy2 - 1, 1, 3, D(hc, .25)); r(hx2 - 1, hy2 - 3, 2, 1, L(hc, .1)); p(hx2 + 1, hy2, D(hc, .4)); p(hx2 + 1, hy2 + 1, D(hc, .4)); }
function sprite(id, cos, b, noArms, blink, pose){ const W = 48, H = 60, c = document.createElement('canvas'); c.width = W; c.height = H; g = c.getContext('2d'); const bo = pose === 'kick' ? 1 : b ? -1 : 0;
  if (!noArms) limbPx(g, id, cos, [20, 46 + bo], [39, 47 + bo], false);
  hero(id, cos, b, blink, pose);
  outline(g, W, H);
  if (!noArms){ const a2 = document.createElement('canvas'); a2.width = W; a2.height = H; const og = g; g = a2.getContext('2d'); limbPx(g, id, cos, [31, 46 + bo], [43, 46 + bo], true); const top = BODY.bot - BODY.h + bo; outline(g, W, H, '#120d0c', (x, y) => x >= BODY.x && x < BODY.x + BODY.w && y >= top && y < BODY.bot); og.drawImage(a2, 0, 0); g = og; }
  return c; }
function arms(id, cos, shB, hB, shF, hF, which, bo){ const W = 72, H = 64, c = document.createElement('canvas'); c.width = W; c.height = H; g = c.getContext('2d'); g.translate(8, 0);
  if (which === 'back') limbPx(g, id, cos, shB, hB, false); else if (which === 'backhand') limbPx(g, id, cos, shB, hB, false, true); else limbPx(g, id, cos, shF, hF, true); g.setTransform(1, 0, 0, 1, 0, 0); const top = BODY.bot - BODY.h + bo; outline(g, W, H, '#120d0c', (x, y) => x - 8 >= BODY.x && x - 8 < BODY.x + BODY.w && y >= top && y < BODY.bot); return c; }
return {sprite, arms};
})();
function charSprite(id, cos, breath, k = 1, noArms = false, blink = false, pose = 'idle'){ const s = HERO.sprite(id, cos, breath, noArms, blink, pose); if (k === 1) return s; const c = cnv(48*k, 60*k), x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(s, 0, 0, 48*k, 60*k); return c; }
// agarre según el arma: puntos en píxeles del dibujo del arma, relativos a la empuñadura (main = mano que dispara, sup = mano de apoyo)
const GRIPS = {revolver:{main:[-1.5, 4], sup:[-2.6, 7.4]}, syd:{main:[-1, 3.6]}, escopeta:{main:[1, 3.4], sup:[14, 2]}, uzi:{main:[0, 4.2], sup:[8, 5.6]}, rifle:{main:[0, 3.4], sup:[13, 2.2]}};
const gripKind = (weapon, who) => who === 'sydney' ? 'syd' : (typeof GUN_OF !== 'undefined' && GUN_OF[weapon]) || weapon;
const GUN_HY = 3.6; // altura del arma sobre los pies (en unidades del mundo)
// personaje armado: brazo de atrás, cuerpo, arma(s) y brazo de adelante, con las dos manos en el arma
const heroBlink = (seed = 0) => ((now + seed) % 3.9) < .14 || ((now + seed) % 11.7 > 11.38 && (now + seed) % 11.7 < 11.5); // parpadeo según el reloj: disparar no lo reinicia
const ARM_CACHE = new Map();
function drawArmed(ctx, ch, px, py, b, aim, gs, recoil, flash, shotAge = 9){ const pose = shotAge < .09 ? 'kick' : shotAge < .5 ? 'aim' : 'idle'; if (pose !== 'idle') b = 0; const blink = heroBlink(ch.id.length*.37), img = charSprite2(ch.id, b, blink, pose), gun = gunImg(ch.weapon, ch.id), kk = gun.ww/gun.width, hx = px + 6, hy = py - GUN_HY - b*.33, gk = gripKind(ch.weapon, ch.id), G = GRIPS[gk] || GRIPS.revolver;
  const toSpr = (wx, wy) => [(wx - (px - 8))*3, (wy - (py - 19))*3];
  const gp = (ox, oy, off) => { const lx = gs*(off[0]*kk - recoil*20), ly = gs*off[1]*kk, c = Math.cos(aim), s = Math.sin(aim); return toSpr(hx + ox + lx*c - ly*s, hy + oy + lx*s + ly*c); };
  const bo = pose === 'kick' ? 1 : b ? -1 : 0, shF = [31 - (pose === 'kick' ? 1 : 0), 46 + bo], shB = [20, 46 + bo];
  const sm = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = false;
  const armImg = (which, hB, hF) => { const r3 = v => Math.round(v*2)/2, co = cosOf(ch.id), key = ch.id + '|' + which + '|' + bo + '|' + shB + '|' + shF + '|' + r3(hB[0]) + ',' + r3(hB[1]) + '|' + r3(hF[0]) + ',' + r3(hF[1]) + '|' + JSON.stringify(co);
      let im = ARM_CACHE.get(key); if (!im){ im = HERO.arms(ch.id, co, shB, [r3(hB[0]), r3(hB[1])], shF, [r3(hF[0]), r3(hF[1])], which, bo); if (ARM_CACHE.size > 600) ARM_CACHE.delete(ARM_CACHE.keys().next().value); ARM_CACHE.set(key, im); } return im; }, /* los brazos se dibujan una vez por posición y se reutilizan: antes se rehacían 3 por cuadro */ put = im => ctx.drawImage(im, Math.round((px - 8 - 8/3)*3)/3, Math.round((py - 19)*3)/3, 24, 64/3);
  const fAge = flash > 0 && shotAge > .2 ? 0 : shotAge, seed = Math.floor((now - fAge)*977) + ch.id.length;
  const drawGun = (ox, oy, sd = 0) => { ctx.save(); ctx.translate(hx + ox, hy + oy); ctx.rotate(aim); ctx.scale(gs, gs); ctx.translate(-recoil*20, 0); ctx.drawImage(gun, -gun.ox, -gun.by, gun.ww, gun.hh); muzzleFx(ctx, gk, gun, fAge, seed + sd); ctx.restore(); };
  const hF = gp(0, 0, G.main), hB = gk === 'syd' ? gp(-1, 3, G.main) : gp(0, 0, G.sup);
  put(armImg('back', hB, hF)); if (gk === 'syd') drawGun(-1, 3, 7); ctx.drawImage(img, Math.round((px - 8)*3)/3 - (pose === 'kick' ? 1/3 : 0), Math.round((py - 19)*3)/3, 16, 20); drawGun(0, 0); if (gk !== 'syd') put(armImg('backhand', hB, hF)); put(armImg('front', hB, hF));
  ctx.imageSmoothingEnabled = sm; }
// ---------- fogonazos: uno distinto por arma (en el espacio del arma: x hacia adelante, origen = empuñadura) ----------
const MUZ = {revolver:{y:-5}, syd:{y:-4}, escopeta:{y:-4}, uzi:{y:-3.2}, rifle:{y:-3}};
function muzzleFx(ctx, gk, gun, age, seed){ if (age > .55) return; const kk = gun.ww/gun.width, mx = gun.ww - gun.ox, my = (MUZ[gk] || MUZ.revolver).y*kk, u = kk*1.6;
  let s0 = seed*9301 + 49297; const rn = () => (s0 = (s0*9301 + 49297) % 233280)/233280;
  const f = Math.max(0, 1 - age/.06), e = Math.max(0, 1 - age/.1); // fogonazo muy corto; el humo dura más
  const E = (x, y, rx, ry, col, a, rot = 0) => { if (a <= .01) return; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, Math.max(.01, rx), Math.max(.01, ry), rot, 0, 6.283); ctx.fill(); };
  const spike = (x, y, ang, len, w, col, a) => { if (a <= .01) return; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + Math.cos(ang + 1.57)*w, y + Math.sin(ang + 1.57)*w); ctx.lineTo(x + Math.cos(ang)*len, y + Math.sin(ang)*len); ctx.lineTo(x + Math.cos(ang - 1.57)*w, y + Math.sin(ang - 1.57)*w); ctx.closePath(); ctx.fill(); };
  const glow = (x, y, r, rgb, a) => { if (a <= .01) return; const gr = ctx.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(.35, `rgba(${rgb},${a*.4})`); gr.addColorStop(1, `rgba(${rgb},0)`); ctx.globalAlpha = 1; ctx.fillStyle = gr; ctx.fillRect(x - r, y - r, r*2, r*2); };
  ctx.save();
  // humo que queda flotando (detrás del fuego)
  const sm = Math.min(1, age/.05)*Math.max(0, 1 - age/.55), smk = {escopeta:1.6, rifle:1.4, revolver:1.1, uzi:.6, syd:.5}[gk] || 1;
  for (let i = 0; i < 4; i++){ const q = age/.55, sx = mx + (2 + i*3.2 + q*8)*u*smk*.6, sy = my - q*(5 + i*1.5)*u + Math.sin(i*2.3 + age*6)*u; E(sx, sy, (1.4 + q*4 + i*.4)*u*smk*.7, (1.2 + q*3.4)*u*smk*.7, i % 2 ? '#8a8a88' : '#6e6e6c', .28*sm*(1 - i*.15)); }
  ctx.globalCompositeOperation = 'lighter';
  // llama suave: elipse con degradé radial (sin bordes marcados), estirada y girada
  const soft = (x, y, rx, ry, rot, rgb, a) => { if (a <= .01 || rx <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, ry/rx); const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(.45, `rgba(${rgb},${a*.55})`); gr.addColorStop(1, `rgba(${rgb},0)`); ctx.globalAlpha = 1; ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.283); ctx.fill(); ctx.restore(); };
  if (gk === 'revolver'){ // estallido irregular: lenguas de fuego de largo distinto, núcleo blanco difuso y escape por el tambor
    glow(mx + 3*u, my, 20*u, '255,160,60', .5*e); const grow = 1 + (1 - f)*.5;
    for (let i = 0; i < 12; i++){ const a = (rn() - .5)*2.4, len = (5 + rn()*8)*u*grow*(1 - Math.abs(a)*.22), cx = mx + Math.cos(a)*len*.55, cy = my + Math.sin(a)*len*.55; soft(cx, cy, len*.7, (1.3 + rn()*1.5)*u, a, rn() < .5 ? '255,120,30' : '255,160,50', (.6 + rn()*.35)*f); }
    soft(mx + 4*u, my, 7*u*grow, 4.6*u, 0, '255,180,70', .75*f); soft(mx + 3.4*u, my, 4.6*u, 3*u, 0, '255,215,120', .8*f); soft(mx + 2.6*u, my, 3.6*u, 2.4*u, 0, '255,240,200', .95*f); soft(mx + 1.8*u, my, 2*u, 1.4*u, 0, '255,255,255', f);
    for (let i = 0; i < 5; i++){ const a = (rn() - .5)*1.6, d = (4 + rn()*8)*u*(1 + (1 - e)); ctx.globalAlpha = .8*e; ctx.fillStyle = '#ffd890'; ctx.fillRect(mx + Math.cos(a)*d, my + Math.sin(a)*d, .5*u, .5*u); }
    const cx = (14 - gun.ox/kk)*kk; soft(cx, my - 2.4*u, 2.6*u, 1*u, -1.57, '255,170,70', .55*f); soft(cx, my + 2*u, 2*u, .8*u, 1.57, '255,170,70', .4*f); }
  if (gk === 'syd'){ // fogonazo compacto de tres puntas, rápido
    glow(mx + 2*u, my, 13*u, '255,200,110', .5*e); spike(mx, my, 0, 9*u*(.8 + rn()*.4), 1.6*u, '#ffcf6a', .9*f); spike(mx, my, -.75, 4.6*u, 1*u, '#ffb050', .8*f); spike(mx, my, .75, 4.6*u, 1*u, '#ffb050', .8*f); E(mx + 1.6*u, my, 2.4*u, 1.6*u, '#fff8e0', f); }
  if (gk === 'escopeta'){ // nube de fuego que se abre en abanico: muchas lenguas suaves, sin bordes rectos, perdigones encendidos y humo
    glow(mx + 6*u, my, 28*u, '255,140,50', .55*e); const grow = 1 + (1 - f)*.6;
    for (let i = 0; i < 16; i++){ const a = (rn() - .5)*.9, len = (5 + rn()*11)*u*grow, cx = mx + Math.cos(a)*len*.6, cy = my + Math.sin(a)*len*.6; soft(cx, cy, len*.55, (1.4 + rn()*1.8)*u, a, ['255,110,25','255,140,40','255,170,60'][i % 3], (.35 + rn()*.35)*f); }
    for (let i = 0; i < 5; i++){ const d = (2 + i*2.4)*u*grow; soft(mx + d, my + (rn() - .5)*1.6*u, (3.2 - i*.3)*u, (2 - i*.15)*u, 0, '255,200,100', (.6 - i*.08)*f); }
    soft(mx + 2.6*u, my, 3.2*u, 1.9*u, 0, '255,245,215', .95*f); soft(mx + 1.4*u, my, 1.6*u, 1*u, 0, '255,255,255', f);
    for (let i = 0; i < 10; i++){ const a = (rn() - .5)*.6, d = (7 + rn()*14 + (1 - e)*22)*u, l2 = (1.5 + rn()*2.5)*u; ctx.globalAlpha = (.6 + rn()*.4)*e; ctx.strokeStyle = rn() < .5 ? '#ffe0a0' : '#ffb860'; ctx.lineWidth = .4*u; ctx.beginPath(); ctx.moveTo(mx + Math.cos(a)*d, my + Math.sin(a)*d); ctx.lineTo(mx + Math.cos(a)*(d + l2), my + Math.sin(a)*(d + l2)); ctx.stroke(); } }
  if (gk === 'uzi'){ // llama alargada que cambia de forma en cada tiro, con chispas laterales
    glow(mx + 3*u, my, 15*u, '255,180,80', .5*e); const L1 = (8 + rn()*6)*u, w1 = (1.6 + rn()*.8)*u; spike(mx, my, (rn() - .5)*.12, L1, w1, '#ff9a3a', .85*f); spike(mx, my, (rn() - .5)*.1, L1*.65, w1*.6, '#ffe08a', .95*f);
    if (rn() < .7){ spike(mx + 1*u, my, -1.2 - rn()*.4, 3.4*u, .7*u, '#ffb050', .7*f); spike(mx + 1*u, my, 1.2 + rn()*.4, 3.4*u, .7*u, '#ffb050', .7*f); } E(mx + 1.4*u, my, 1.8*u, 1.3*u, '#fff8e0', f); }
  if (gk === 'rifle'){ // freno de boca: chorros hacia los costados, rombo adelante y anillo de polvo
    glow(mx + 2*u, my, 26*u, '255,190,110', .55*e); const bx = mx - 1.4*u;
    for (const sgn of [-1, 1]){ spike(bx, my, sgn*1.95, 9*u, 1.6*u, '#ff9a3a', .8*f); spike(bx, my, sgn*1.75, 6*u, .9*u, '#ffe08a', .9*f); }
    ctx.globalAlpha = .85*f; ctx.fillStyle = '#ffc04a'; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx + 6*u, my - 2.4*u); ctx.lineTo(mx + 16*u, my); ctx.lineTo(mx + 6*u, my + 2.4*u); ctx.closePath(); ctx.fill(); E(mx + 3*u, my, 2.6*u, 1.4*u, '#fffaf0', f);
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = .35*Math.min(1, age/.03)*Math.max(0, 1 - age/.4); ctx.strokeStyle = '#b8b0a0'; ctx.lineWidth = .8*u; ctx.beginPath(); ctx.ellipse(bx, my, (2 + age*40)*u, (4 + age*60)*u, 0, 0, 6.283); ctx.stroke(); }
  ctx.restore(); }
const CHC2 = {}; function charSprite2(id, b, blink = false, pose = 'idle'){ const cs = cosOf(id), k = id + JSON.stringify(cs) + b + (blink ? 'B' : '') + pose; return CHC2[k] || (CHC2[k] = charSprite(id, cs, b, 1, true, blink, pose)); }
function drawChar(ctx, img, dx, dy, w = 16, h = 20){ const sm = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = false; ctx.drawImage(img, dx, dy, w, h); ctx.imageSmoothingEnabled = sm; }

// ---------- Armas: arte de detalle, apuntando a la derecha. Origen = empuñadura ----------
// armas en pixel art, inspiradas en un revólver, una escopeta de corredera, una uzi y un rifle con mira
const GPAL = {k:'#141418', d:'#34363c', m:'#5c6068', n:'#7c828a', l:'#a8aeb6', w:'#e2e6ea', b:'#4a2810', o:'#7e4418', y:'#b06a28', z:'#d08a3a', g:'#c8a040', s:'#2a2a2e', r:'#9a2a20'};
const GUNS = {
revolver:[
".....kk.............",
"....kmmk.kkkkkkkkkkk",
"...kmwlkkwwllllllllk",
"..kdmlkdmnnnnnnnnnmk",
"..kdkllllkkkkkkkkkk.",
".kddklwwlk..........",
".kdmklllldk.........",
"kyzkdkkkkdk.........",
"kyzokdkkdk..........",
"kzyok.kkk...........",
"kozok...............",
"kozbk...............",
".kbbk...............",
"..kk................"],
escopeta:[
"...................kkkkkkkkkkkkkkkkk",
"kkkk...........kkkkdwwlllllllllllllk",
"kzzykk......kkkdmmmnnnnnnnnnnnnnnnmk",
"kyzyyykkkkkkkddddkkkkkkkkkkkkkkkkkkk",
"kyyyooookdddkkdk.kzzzyyyyyyyyyok....",
"koooooobbkddk.kk.kyooooooooooobk....",
"kbbbbbbbkkkk......kkkkkkkkkkkkk.....",
".kkkkkkk............................"],
uzi:[
".................kk.",
"...kkkkkkkkkkkkkkkk.",
"..kmwwlllllllllllmk.",
"kkkdkdkdkdkdkdkdmmkk",
"kdkdmmmmmmmmmmmmmmdk",
"kkkkdddkkkkkkdddkkk.",
"....kkk..kdmmdk.....",
"........kkdmmdk.....",
"........kdmmmdk.....",
"........kdmmmdk.....",
"........kdmmmdk.....",
"........kkkkkkk....."],
rifle:[
"........kkkkkkkkkkkk..............",
".......kdlwwllllllldk.............",
"........kkkk.kk.kkkk..............",
"kkkk........kk.kk.................",
"kzzykkkkkkkkdmlllmdkkkkkkkkkkkkkkkk",
"kyzyyzzzzzkdmmmmmmdnnnnnnnnnnnnnnnk",
"kyyyyyyyyyzkkkkkkkkkkkkkkkkkkkkkkkk",
"koooooooooookdk.kkzzyyyyyyyyk......",
"kbbooooooobbkkk.kyooooooooobk......",
".kkkbbbbbbbk.....kkkkkkkkkkk.......",
"....kkkkkkk........................"]
};
const GUN_OF = {pistola:'revolver', escopeta:'escopeta', subfusil:'uzi', bmg:'rifle'}, GUN_BY = {revolver:3, escopeta:2.5, uzi:3, rifle:5};
// ---------- armas nuevas (elegidas por el jugador): Rober revólver niquelado, Sydney cromadas de cañón largo,
// Bombero escopeta de corredera con madera, Guerrillero uzi clásica, Doc rifle antimaterial con bípode ----------
const GUN2 = (function(){
const GW=60,GH=26;let x, TINT=null;
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const toh=a=>'#'+a.map(v=>Math.max(0,Math.min(255,v|0)).toString(16).padStart(2,'0')).join('');
const L=(h,t)=>toh(hx(h).map(v=>v+(255-v)*t)),D=(h,t)=>toh(hx(h).map(v=>v*(1-t)));
const r=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};const p=(a,b,c)=>r(a,b,1,1,c);
// bloque con luz arriba y sombra abajo
function blk(a,b,w,h,c,o={}){r(a,b,w,h,c);r(a,b,w,1,L(c,.3));if(h>2)r(a,b+h-1,w,1,D(c,.35));if(o.sh)r(a,b+1,w,1,L(c,.12));}
function grip(a,b,w,h,c,sl=2){for(let i=0;i<h;i++){r(a-Math.round(i*sl/h),b+i,w,1,i%3==1?D(c,.2):c);}r(a,b,w,1,L(c,.25));for(let i=1;i<h;i+=2)p(a+1-Math.round(i*sl/h),b+i,L(c,.25));}
function trig(a,b,c){r(a,b,1,3,c);r(a+3,b,1,3,c);r(a,b+3,4,1,c);p(a+2,b+1,'#222');}
function outline(){const im=x.getImageData(0,0,GW,GH),d=im.data,o=new Uint8ClampedArray(d);const A=(i,j)=>i>=0&&j>=0&&i<GW&&j<GH&&d[(j*GW+i)*4+3]>0;
 for(let j=0;j<GH;j++)for(let i=0;i<GW;i++){if(A(i,j))continue;if(A(i-1,j)||A(i+1,j)||A(i,j-1)||A(i,j+1)){const k=(j*GW+i)*4;o[k]=16;o[k+1]=12;o[k+2]=12;o[k+3]=255;}}im.data.set(o);x.putImageData(im,0,0);}
// ---------- revólveres (Rober) ----------
function revolver(v){const S0={1:['#b8bcc4','#7a4a2a','#d0d4da'],2:['#3a3c42','#2a1e18','#8a8e96'],3:['#c8a050','#8a4a22','#e8d090'],4:['#5a5e66','#2a2a2a','#9aa0a8'],5:['#2e3036','#5a2018','#e8c040']}[v];let [m,w,hi]=S0;if(TINT)m=TINT;
 const bl=v==4?14:v==2?24:20,bx=16;
 blk(bx,8,bl,4,m);if(v==2){r(bx,7,bl,1,D(m,.2));p(bx+bl-2,6,m);}if(v==5){blk(bx+bl,7,5,6,'#e8c040');p(bx+bl+2,8,'#222');p(bx+bl+2,10,'#222');}
 r(bx+bl-1,7,1,1,hi);r(bx,11,bl-4,1,D(m,.3));if(v!=4)r(bx+2,12,bl-8,2,D(m,.15));
 blk(10,6,8,9,m);for(let i=0;i<3;i++)r(11+i*2,7,1,7,D(m,.3));p(12,8,hi);p(14,8,hi);
 blk(5,6,6,4,m);p(5,5,m);p(6,4,D(m,.2));trig(9,15,D(m,.2));
 grip(5,10,6,10,w,3);if(v==3){for(let i=11;i<19;i+=3)p(5,i,'#e8d090');}if(v==5){p(4,13,'#e8c040');p(4,16,'#e8c040');}}
// ---------- pistolas dobles (Sydney) ----------
function pistol(ox,oy,v,back){const S0={1:['#2a2c30','#1a1a1c','#5a5e66'],2:['#c8ccd2','#f0e8e0','#ffffff'],3:['#3a3e44','#2a2a2a','#7a8088'],4:['#2a2c30','#2a2a2a','#f0c020'],5:['#d8dce4','#3a2a20','#ffffff']}[v];let [m,w,hi]=S0;if(TINT)m=TINT;if(back){m=D(m,.3);w=D(w,.3);hi=D(hi,.3);}
 const bl=v==5?22:17;blk(ox,oy,bl,4,m);r(ox+1,oy+1,bl-3,1,L(m,.1));for(let i=ox+bl-8;i<ox+bl-2;i+=2)p(i,oy+1,D(m,.35));
 if(v==4){r(ox+2,oy+2,bl-4,1,hi);} if(v==3){blk(ox+bl-6,oy+4,6,3,'#4a4e54');p(ox+bl,oy+5,'#fff8c0');p(ox+bl,oy+4,'#fff8c0');}
 r(ox+bl-1,oy-1,1,1,hi);r(ox+1,oy-1,2,1,m);
 blk(ox,oy+4,bl-6,2,D(m,.1));trig(ox+5,oy+5,D(m,.2));grip(ox+2,oy+5,5,9,w,2);if(v==2){p(ox+1,oy+8,'#d8c8e8');p(ox+1,oy+10,'#d8c8e8');}if(v==5)p(ox+1,oy+9,'#e8c040');}
// ---------- escopetas (Bombero) ----------
function shotgun(v){const S0={1:['#4a4e56','#8a5428','#2a2c30'],2:['#26282c','#2a2a2a','#3a3c40'],3:['#5a5e66','#6a3a1a','#2a2c30'],4:['#3a3c42','#5a3a22','#2a2c30'],5:['#8a5a3a','#7a4a22','#5a3a28']}[v];let [m,w,dk]=S0;if(TINT)m=TINT;
 const len=v==3?24:34;
 if(v==2){r(2,11,10,2,'#3a3c40');r(2,9,2,6,'#3a3c40');r(4,14,8,1,'#3a3c40');}
 else{for(let i=0;i<6;i++)r(2+i,11-Math.round(i*.3),1,5+Math.round(i*.4),i==0?D(w,.3):w);blk(2,10,12,4,w);r(2,13,12,1,D(w,.3));}
 blk(12,8,12,5,m);trig(15,13,D(m,.3));
 blk(22,8,len-10,2,m);if(v==3){blk(22,10,len-10,2,m);}else blk(22,10,len-14,2,dk);
 if(v==1||v==4||v==5){blk(26,11,10,3,v==5?'#6a4a2a':w);for(let i=27;i<36;i+=2)p(i,12,D(v==5?'#6a4a2a':w,.3));}
 if(v==2){blk(26,11,10,3,'#3a3c40');r(36,7,4,1,'#ff3a2a');r(20,6,6,2,'#3a3c40');}
 if(v==4){blk(17,13,7,6,'#2a2c30');r(18,14,5,4,'#4a4e56');}
 if(v==5){r(28,9,2,3,'#c8b088');r(40,9,2,3,'#c8b088');}
 p(22+len-11,7,L(m,.4));}
// ---------- subfusiles (Guerrillero) ----------
function smg(v){const S0={1:['#3a3c42','#26282c'],2:['#2a2c30','#1e2024'],3:['#3a3e44','#2a2a2a'],4:['#3a3c42','#8a5428'],5:['#5a6a3a','#3a4a28']}[v];let [m,dk]=S0;if(TINT)m=TINT;
 if(v==4){for(let i=0;i<7;i++)r(1+i,10,1,5+Math.round(i*.3),'#8a5428');blk(1,10,9,4,'#8a5428');}
 else if(v!=5){r(2,10,9,1,dk);r(2,10,1,4,dk);}
 blk(9,8,16,6,m);r(10,9,14,1,L(m,.12));for(let i=12;i<24;i+=3)p(i,12,D(m,.35));
 blk(25,9,v==2?14:6,3,v==2?'#1e2024':dk);if(v==2)for(let i=27;i<38;i+=3)p(i,10,'#3a3c42');
 if(v==4){blk(26,10,6,2,m);r(31,8,1,2,m);blk(14,14,10,6,'#2a2a2a');r(15,15,8,4,'#3a3a3a');r(18,17,2,1,'#5a5a5a');blk(27,12,4,4,'#8a5428');}
 else{grip(12,14,4,7,dk,1);blk(19,14,4,v==3?13:9,dk);if(v==3)blk(15,14,4,11,dk);}
 trig(15,14,D(m,.2));r(9,7,3,1,m);r(22,7,2,1,m);
 if(v==3){blk(14,5,6,3,'#2a2a2a');p(15,6,'#ff2a2a');p(16,6,'#ff8a8a');}
 if(v==5){for(let k=0;k<10;k++)p(10+((k*7)%15),9+((k*3)%4),k%2?'#3a4a28':'#7a8a4a');r(4,11,6,2,dk);}}
// ---------- rifles (Doc, BMG) ----------
function rifle(v){const S0={1:['#2a2c30','#1e2024','#3a3e44'],2:['#3a3c42','#7a4a22','#26282c'],3:['#c8a878','#a8885a','#8a7050'],4:['#26282c','#2a2a2a','#1a1c1e'],5:['#3a4a2a','#2a3a20','#5a6a3a']}[v];let [m,st,dk]=S0;if(TINT)m=TINT;
 for(let i=0;i<8;i++)r(1+i,9,1,5+Math.round(i*.4),st);blk(1,9,12,4,st);r(1,12,12,1,D(st,.3));p(3,8,st);r(1,8,3,1,D(st,.2));
 blk(12,8,14,5,m);trig(16,13,D(m,.3));grip(14,13,4,6,dk,1);blk(21,13,4,7,dk);
 const bl=v==4?24:28;blk(26,9,bl,2,m);r(26,11,10,1,dk);
 if(v==1){blk(26+bl,8,4,4,'#3a3e44');p(27+bl,9,'#222');p(27+bl,10,'#222');}
 if(v==4){blk(26+bl,8,7,4,'#1a1c1e');r(27+bl,9,5,1,'#3a3c42');}
 // mira
 const sc=v==4?'#2a3a2a':v==3?'#7a6a50':'#1a1c1e';blk(14,4,12,3,sc);r(13,3,2,5,sc);r(25,3,2,5,sc);p(26,5,v==4?'#5aff6a':'#7ac8ff');r(17,7,1,1,dk);r(22,7,1,1,dk);
 if(v==1||v==3||v==5){r(36,11,1,6,dk);r(38,11,1,6,dk);p(35,17,dk);p(39,17,dk);}
 if(v==5){for(let k=0;k<12;k++)p(2+((k*11)%40),9+((k*5)%4),k%2?'#2a3a20':'#6a7a4a');}
 if(v==2){r(4,10,6,1,L(st,.2));}}

  // [dibujo, pivote de la empuñadura en el lienzo de 60x26, escala en el mundo]
  const DEF = {revolver:[() => revolver(1), 8, 11, .62], syd:[() => pistol(8, 10, 5, false), 10, 15, .62], escopeta:[() => shotgun(1), 15, 12, .6], uzi:[() => smg(1), 13, 13, .56], rifle:[() => rifle(1), 15, 12, .58]};
  return function(name, skin, hi){ const d = DEF[name]; const mk = t => { const c = document.createElement('canvas'); c.width = GW; c.height = GH; x = c.getContext('2d'); TINT = t; d[0](); outline(); TINT = null; return c; };
    let c = mk(null), F = 1; if (skin && typeof COSART !== 'undefined'){ F = hi ? 4 : 1; c = COSART.skinGun(c, mk('#808080'), skin, F); }
    const CW = c.width, CH = c.height, im = c.getContext('2d').getImageData(0, 0, CW, CH).data; let x0 = CW, y0 = CH, x1 = 0, y1 = 0; for (let j=0;j<CH;j++) for (let i=0;i<CW;i++) if (im[(j*CW+i)*4+3]){ if (i<x0) x0=i; if (i>x1) x1=i; if (j<y0) y0=j; if (j>y1) y1=j; }
    const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1; o.getContext('2d').drawImage(c, -x0, -y0); const k = d[3];
    o.ww = o.width/F*k; o.hh = o.height/F*k; o.ox = (d[1] - x0/F)*k; o.by = (d[2] - y0/F)*k; return o; }; })();
function gunSprite(kind, skin, hi){ return GUN2(kind === 'sydney' ? 'syd' : (GUN_OF[kind] || kind), skin, hi); }
