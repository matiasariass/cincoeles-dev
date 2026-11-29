// íconos propios de cada objeto de la tienda (16x16, pixel art, todos distintos)
const IICO = {};
function itemIcon(id){ if (IICO[id]) return IICO[id]; const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d');
  const r = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(a, b, w, h); }, px = (a, b, col) => r(a, b, 1, 1, col);
  const D = {
    atomica:() => { r(3,4,10,8,'#3a3e2a'); r(2,5,12,6,'#4a5034'); r(4,5,8,1,'#6a7048'); r(12,3,3,3,'#2a2e20'); r(13,12,2,3,'#2a2e20'); r(5,6,5,4,'#e8c547'); px(7,7,'#1a1a14'); px(6,9,'#1a1a14'); px(8,9,'#1a1a14'); r(1,6,1,4,'#7a7e84'); },
    mina:() => { r(3,9,10,4,'#3a4a2a'); r(2,10,12,2,'#4a5e34'); r(5,7,6,2,'#5a6a40'); r(7,5,2,2,'#a8a8a0'); px(7,4,'#ff3a2a'); r(3,13,10,1,'#1e2618'); },
    molotov:() => { r(6,6,4,8,'#3a7a3a'); r(5,8,6,6,'#2e6a2e'); r(7,3,2,3,'#c8b890'); r(6,1,4,2,'#ffb030'); px(7,0,'#ffe27a'); r(6,9,4,1,'#c8e8c0'); r(3,13,10,1,'#2a2a1a'); r(2,14,12,1,'#ff7a1a'); },
    descarga:() => { r(3,10,10,4,'#2a2e36'); r(4,11,8,2,'#5a6070'); r(9,2,3,5,'#ffe040'); r(6,5,4,3,'#ffe040'); r(5,7,3,3,'#ffe040'); px(4,10,'#fff8c0'); px(12,3,'#fff8c0'); },
    barril:() => { r(4,2,8,12,'#8a4a20'); r(3,4,10,8,'#9a5a28'); r(3,5,10,1,'#3a2a1a'); r(3,10,10,1,'#3a2a1a'); r(6,6,4,3,'#e8c040'); px(7,7,'#1a1a1a'); px(8,7,'#1a1a1a'); r(5,3,1,10,'#b87a40'); },
    alambre:() => { for (let i = 0; i < 16; i += 2){ px(i, 5 + (i % 4 ? 1 : 0), '#a8acb0'); px(i + 1, 10 - (i % 4 ? 1 : 0), '#a8acb0'); } for (const a of [2, 7, 12]){ px(a, 4, '#e8eaec'); px(a + 1, 6, '#e8eaec'); px(a + 2, 9, '#e8eaec'); px(a, 11, '#e8eaec'); } r(1,2,2,12,'#6a4a2a'); r(13,2,2,12,'#6a4a2a'); },
    sacos:() => { for (const [a, b] of [[1,9],[6,9],[11,9],[3,5],[8,5],[5,1]]){ r(a, b, 5, 4, '#b8a070'); r(a, b, 5, 1, '#d8c494'); r(a + 2, b + 1, 1, 2, '#8a7448'); } },
    reparar:() => { r(2,9,8,4,'#b8a070'); r(2,9,8,1,'#d8c494'); r(9,2,2,9,'#a8acb0'); r(8,1,4,3,'#7a7e84'); r(9,11,2,3,'#6a4a2a'); px(13,4,'#7bd36a'); r(12,5,3,1,'#7bd36a'); px(13,6,'#7bd36a'); },
    granadas:() => { for (const [a, b] of [[2,7],[8,7],[5,2]]){ r(a, b, 5, 6, '#4a5a2a'); r(a + 1, b + 1, 1, 4, '#6a7a40'); r(a + 1, b - 1, 3, 1, '#a8a8a0'); px(a + 4, b - 1, '#c8c8c0'); } },
    molotovs:() => { for (const [a, k] of [[1,0],[6,1],[11,0]]){ r(a, 6 + k, 4, 8 - k, '#3a7a3a'); r(a + 1, 3 + k, 2, 3, '#c8b890'); r(a + 1, 1 + k, 2, 2, '#ffb030'); px(a + 1, k, '#ffe27a'); } },
    adrenalina:() => { r(6,1,4,1,'#c8c8c0'); r(7,2,2,2,'#a8a8a0'); r(5,4,6,7,'#e8e8e0'); r(6,5,4,5,'#ff7a2a'); r(7,11,2,3,'#a8a8a0'); px(7,14,'#e8e8e0'); px(10,6,'#ffffff'); },
    generador:() => { r(2,5,12,8,'#c8a020'); r(2,5,12,1,'#f0c840'); r(3,7,4,4,'#3a3a3a'); r(9,7,4,2,'#5a5a5a'); px(10,10,'#7aff60'); px(12,10,'#ff4a2a'); r(3,13,2,2,'#2a2a2a'); r(11,13,2,2,'#2a2a2a'); r(6,2,1,3,'#8a8e92'); px(6,1,'#ff4a2a'); },
    corto:() => { r(2,6,9,3,'#5a5e64'); r(2,6,9,1,'#8a8e94'); r(8,8,3,5,'#3a3e44'); r(8,12,3,1,'#c8a040'); r(11,6,3,2,'#2a2e34'); r(3,9,2,3,'#4a3a2a'); },
    competicion:() => { r(4,4,8,3,'#5a5e64'); r(5,7,3,5,'#4a3a2a'); r(9,7,2,1,'#c82a2a'); r(10,8,1,3,'#c82a2a'); r(8,10,4,1,'#c82a2a'); px(3,5,'#e8e8e0'); r(12,4,2,1,'#e8c040'); },
    corredera:() => { r(2,5,12,4,'#b8c0c8'); r(2,5,12,1,'#e8eef4'); for (let i = 4; i < 12; i += 2) r(i, 6, 1, 2, '#7a8088'); r(3,9,3,4,'#4a3a2a'); px(13,4,'#ffffff'); px(12,3,'#ffffff'); },
    ahuecado:() => { r(1,6,14,4,'#4a4e54'); r(1,6,14,1,'#7a7e84'); for (let i = 3; i < 14; i += 3) r(i, 7, 2, 2, '#1a1c20'); r(14,5,2,6,'#2a2e34'); r(2,10,3,4,'#4a3a2a'); },
    mira:() => { x.strokeStyle = '#c8ccd0'; x.lineWidth = 1; x.beginPath(); x.arc(8, 8, 5.5, 0, 7); x.stroke(); r(7,1,2,5,'#c8ccd0'); r(7,10,2,5,'#c8ccd0'); r(1,7,5,2,'#c8ccd0'); r(10,7,5,2,'#c8ccd0'); px(7,7,'#ff3a2a'); px(8,8,'#ff3a2a'); },
    t_kit:() => { r(4,10,8,4,'#4a4e54'); r(6,7,4,4,'#6a7078'); r(9,7,6,2,'#3a3e44'); r(5,6,6,1,'#8a9098'); r(3,13,10,1,'#2a2a2a'); px(14,7,'#ffd040'); },
    t_hielo:() => { r(4,10,8,4,'#3a5a7a'); r(6,7,4,4,'#5a8ab0'); r(9,7,6,2,'#2a4a6a'); r(5,6,6,1,'#9ad0ff'); px(14,7,'#e8f6ff'); px(15,6,'#9ad0ff'); px(15,8,'#9ad0ff'); r(3,13,10,1,'#1a2a3a'); },
    t_fuego:() => { r(4,10,8,4,'#6a3a2a'); r(6,7,4,4,'#8a4a2a'); r(9,7,4,2,'#3a2a1a'); r(13,6,3,4,'#ff7a1a'); px(14,5,'#ffe27a'); px(15,7,'#ffe27a'); r(3,13,10,1,'#2a1a10'); },
    t_tormenta:() => { r(4,10,8,4,'#3a3a5a'); r(6,7,4,4,'#5a5a8a'); r(7,3,2,4,'#8a8ab0'); px(6,2,'#ffe040'); px(9,1,'#ffe040'); px(10,3,'#fff8c0'); px(5,4,'#fff8c0'); r(3,13,10,1,'#1a1a2a'); },
    banco:() => { r(2,9,12,5,'#6a4a2a'); r(2,9,12,1,'#8a6a40'); r(4,4,3,5,'#c8a040'); r(4,4,3,1,'#f0d060'); r(9,5,3,4,'#c8a040'); r(9,5,3,1,'#f0d060'); px(5,6,'#8a6a20'); px(10,7,'#8a6a20'); },
    senuelo:() => { r(3,5,10,8,'#3a3e44'); r(3,5,10,1,'#6a6e74'); r(4,7,4,4,'#1a1a1a'); for (let i = 0; i < 3; i++) r(5, 8 + i, 2, 1, '#5a5a5a'); r(9,7,3,1,'#7aff60'); r(9,9,3,1,'#5a5a5a'); r(11,1,1,4,'#8a8e92'); px(11,0,'#ff3a2a'); },
    iman:() => { r(3,3,3,9,'#c82a2a'); r(10,3,3,9,'#c82a2a'); r(3,10,10,3,'#c82a2a'); r(3,3,3,2,'#e8e8e0'); r(10,3,3,2,'#e8e8e0'); px(7,1,'#9ad8ff'); px(8,0,'#9ad8ff'); px(2,1,'#9ad8ff'); },
    baliza:() => { r(5,6,6,7,'#c8c8c0'); r(4,12,8,2,'#5a5a5a'); r(6,3,4,4,'#ff7a1a'); px(7,4,'#ffe27a'); r(2,3,2,1,'#ffb030'); r(12,3,2,1,'#ffb030'); px(3,1,'#ffb030'); px(12,1,'#ffb030'); },
    kit:() => { r(2,4,12,9,'#c8a040'); r(2,4,12,2,'#e8c860'); r(6,2,4,2,'#8a6a20'); r(7,6,2,6,'#c82a2a'); r(5,8,6,2,'#c82a2a'); },
    blindaje:() => { r(3,2,10,10,'#7a8088'); r(4,12,8,2,'#7a8088'); r(6,14,4,1,'#7a8088'); r(3,2,10,1,'#b8c0c8'); r(7,4,2,8,'#c8a040'); r(5,6,6,2,'#c8a040'); },
    sirena:() => { r(5,4,6,6,'#c82a2a'); r(6,3,4,1,'#ff6a5a'); px(7,5,'#ffd0c0'); r(3,10,10,3,'#4a4e54'); r(1,5,2,1,'#ff6a5a'); r(13,5,2,1,'#ff6a5a'); px(2,3,'#ff6a5a'); px(13,3,'#ff6a5a'); px(2,8,'#ff6a5a'); px(13,8,'#ff6a5a'); },
    armazon:() => { r(1,3,14,2,'#6a4a2a'); r(1,11,14,2,'#6a4a2a'); r(2,3,2,10,'#8a6a40'); r(12,3,2,10,'#8a6a40'); for (let i = 0; i < 8; i++){ px(4 + i, 5 + i*.75, '#a8acb0'); px(11 - i, 5 + i*.75, '#a8acb0'); } },
    zapador:() => { r(9,1,3,4,'#7a7e84'); r(10,4,1,8,'#6a4a2a'); r(2,8,7,3,'#c8a040'); r(3,7,5,1,'#e8c860'); r(5,11,2,3,'#6a4a2a'); px(12,12,'#7bd36a'); r(11,13,3,1,'#7bd36a'); }
  };
  (D[id] || D.kit)(); return IICO[id] = c.toDataURL(); }
// el artesano del banco: un viejo con delantal detrás de su mesa de trabajo
function benchKeeperImg(){ if (IICO._keeper) return IICO._keeper; const c = document.createElement('canvas'); c.width = 64; c.height = 52; const x = c.getContext('2d'), r = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
  r(0,0,64,52,'#2a2420'); for (let i = 0; i < 64; i += 8) r(i, 0, 1, 34, '#231e1a'); r(0,10,64,1,'#3a322a'); r(0,22,64,1,'#3a322a');
  r(4,4,10,6,'#5a4a3a'); r(5,5,3,4,'#a8acb0'); r(9,5,4,2,'#c8a040'); r(46,3,14,8,'#4a3a2a'); for (let i = 0; i < 4; i++) r(47 + i*3, 4, 2, 6, ['#c82a2a','#3a6a3a','#c8a040','#5a7aa0'][i]);
  r(48,14,10,10,'#3a3e44'); r(50,16,6,3,'#7aff60'); r(5,14,8,8,'#6a4a2a'); r(6,15,2,6,'#c8a040');
  r(24,10,16,16,'#c8a080'); r(24,8,16,4,'#e8e4dc'); r(22,10,3,8,'#e8e4dc'); r(39,10,3,8,'#e8e4dc'); r(27,15,3,2,'#1a1a1a'); r(34,15,3,2,'#1a1a1a'); r(26,13,5,1,'#e8e4dc'); r(33,13,5,1,'#e8e4dc');
  r(26,20,12,5,'#e8e4dc'); r(29,21,6,1,'#7a4a3a'); r(25,14,14,1,'#5a5a5a'); r(26,15,5,3,'rgba(160,200,230,0.35)'); r(33,15,5,3,'rgba(160,200,230,0.35)');
  r(20,26,24,12,'#5a6a7a'); r(26,26,12,12,'#8a6a4a'); r(28,28,8,1,'#6a4a2a'); r(16,30,6,6,'#c8a080'); r(42,30,6,6,'#c8a080');
  r(0,36,64,16,'#6a4a2a'); r(0,36,64,2,'#8a6a40'); r(0,44,64,1,'#4a3020'); r(10,32,10,4,'#7a7e84'); r(12,30,2,2,'#5a5e64'); r(40,31,14,5,'#3a3e44'); r(42,32,4,3,'#c8a040'); r(48,33,4,2,'#7a7e84'); r(23,33,3,3,'#c82a2a');
  return IICO._keeper = c.toDataURL(); }
// ---------- el almacén del Tano: estantes llenos, mostrador con caja registradora y el viejo que respira (sonríe 3 s al comprar) ----------
function drawKeeper(cv, t, smile, spent){ const x = cv.getContext('2d'), W2 = 96, H2 = 80; x.setTransform(cv.width/W2, 0, 0, cv.height/H2, 0, 0); x.imageSmoothingEnabled = false;
  const r = (a, b, w, h, col) => { x.fillStyle = col; x.fillRect(Math.round(a), Math.round(b), w, h); };
  // pared y estantes
  r(0,0,W2,H2,'#3a2c22'); for (let i = 0; i < W2; i += 12) r(i, 0, 1, 52, '#33261d'); r(0,0,W2,3,'#2a1f18');
  const shelf = y => { r(2, y, 92, 2, '#8a5a32'); r(2, y + 2, 92, 1, '#4a301a'); };
  // fila 1: frascos de colores, latas y una radio
  const jar = (a, b, col) => { r(a, b, 5, 7, col); r(a, b, 5, 1, '#ffffff55'); r(a + 1, b - 2, 3, 2, '#c8c8c0'); r(a + 1, b + 2, 1, 3, '#ffffff44'); };
  const can = (a, b, col, lab) => { r(a, b, 4, 6, col); r(a, b + 2, 4, 2, lab); r(a, b, 4, 1, '#d8d8d0'); };
  [[4,'#d84a3a'],[10,'#f0c040'],[16,'#5ab84a'],[22,'#4a8ad8']].forEach(([a, c]) => jar(a, 6, c));
  can(30,7,'#c82a2a','#f0f0e0'); can(35,7,'#c82a2a','#f0f0e0'); can(40,7,'#2a6ab8','#f0d040');
  r(48,5,14,8,'#5a3a22'); r(49,6,7,6,'#2a2a2a'); for (let i = 0; i < 3; i++) r(50, 7 + i*2, 5, 1, '#6a6a6a'); r(58,7,2,2,'#c8a040'); r(58,10,2,2,'#c8a040'); r(60,1,1,4,'#9a9a9a');
  [[66,'#e8e0c8'],[71,'#f08a3a'],[76,'#9a5ad8'],[81,'#5ad8c8'],[86,'#e84a8a']].forEach(([a, c]) => { r(a, 6, 4, 7, c); r(a + 1, 4, 2, 2, '#3a3a3a'); });
  shelf(13);
  // fila 2: cajas de munición, botellas, herramientas
  r(4,20,10,7,'#5a6a2a'); r(4,20,10,1,'#7a8a40'); r(6,22,6,2,'#e8d060'); r(15,21,9,6,'#5a6a2a'); r(17,23,5,1,'#e8d060');
  for (let i = 0; i < 4; i++){ r(27 + i*4, 18, 3, 9, ['#2e6a2e','#6a3a1a','#2e6a2e','#a8e0f0'][i]); r(28 + i*4, 16, 1, 2, '#c8b890'); }
  r(45,19,8,8,'#c8a040'); r(46,20,6,6,'#e8c860'); r(48,22,2,2,'#c82a2a');
  r(56,24,14,3,'#7a7e84'); r(60,19,3,5,'#6a4a2a'); r(72,20,6,7,'#e8e8e0'); r(73,22,4,1,'#c82a2a'); r(74,21,2,3,'#c82a2a');
  r(81,19,11,8,'#8a2a2a'); r(82,20,9,2,'#f0c040'); r(84,23,5,3,'#1a1a1a');
  shelf(27);
  // fila 3: armas colgadas y un cartel
  r(6,33,22,3,'#4a4e54'); r(6,33,22,1,'#7a7e84'); r(12,36,4,5,'#6a4a2a'); r(26,32,3,2,'#2a2a2a');
  { x.fillStyle = '#5a3a22'; x.beginPath(); x.arc(79, 37, 5, 0, 6.283); x.fill(); x.fillStyle = '#efe6d0'; x.beginPath(); x.arc(79, 37, 4, 0, 6.283); x.fill(); x.strokeStyle = '#2a2a2a'; x.lineWidth = .5; x.lineCap = 'round'; const hh = t/600*6.283, mm = t/60*6.283; x.beginPath(); x.moveTo(79, 37); x.lineTo(79 + Math.sin(hh)*2.2, 37 - Math.cos(hh)*2.2); x.moveTo(79, 37); x.lineTo(79 + Math.sin(mm)*3.2, 37 - Math.cos(mm)*3.2); x.stroke(); x.strokeStyle = '#c82a2a'; x.lineWidth = .25; x.beginPath(); x.moveTo(79, 37); x.lineTo(79 + Math.sin(t*6.283/60*10)*3.4, 37 - Math.cos(t*6.283/60*10)*3.4); x.stroke(); x.fillStyle = '#2a2a2a'; for (let i = 0; i < 12; i++) x.fillRect(79 + Math.sin(i/12*6.283)*3.4 - .2, 37 - Math.cos(i/12*6.283)*3.4 - .2, .4, .4); } // reloj de pared
  drawTano(x, t, smile);
  // mostrador con la caja registradora
  r(0,58,W2,22,'#6a4226'); r(0,58,W2,2,'#9a6a3a'); r(0,62,W2,1,'#4a2c18'); for (let i = 6; i < W2; i += 16) r(i, 64, 1, 16, '#5a361e');
  r(62,46,24,12,'#a8a8b0'); r(62,46,24,2,'#d8d8e0'); r(63,48.5,15,7,'#1a241a'); r(63.5,49,14,6,'#223322');
  { const sp = '$' + Math.max(0, Math.round(spent || 0)); let fs = 4.6; x.font = `bold ${fs}px monospace`; while (fs > 2.6 && x.measureText(sp).width > 13) { fs -= .2; x.font = `bold ${fs}px monospace`; } x.fillStyle = 'rgba(122,255,96,.25)'; x.fillText(sp, 77 - x.measureText(sp).width + .3, 55.1); x.fillStyle = '#7aff60'; x.fillText(sp, 77 - x.measureText(sp).width, 54.8); x.font = 'bold 1.7px monospace'; x.fillStyle = '#4a8a3a'; x.fillText('TOTAL', 64.2, 50.6); }
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) r(79 + i*3.2, 48.5 + j*2.4, 2.4, 1.8, ['#e8e8e0','#c8c8c0','#f0c040'][(i + j) % 3]); r(68,42,12,4,'#8a8a92'); r(70,43,8,2,'#2a2a2a'); x.fillStyle = '#ff4a2a'; x.fillRect(71, 43, 2, 1);
  r(60,56,28,2,'#7a7a82'); r(62,57,24,1,'#5a5a62');
  r(8,52,12,6,'#c8a040'); r(8,52,12,1,'#f0d060'); r(22,54,8,4,'#e8e0c8'); r(25,52,2,2,'#c82a2a'); r(15,50,2,2,'#f0d060'); // monedas, papel, herramientas
  // luz cálida de la lamparita
  const lg = x.createRadialGradient(48, 0, 2, 48, 0, 70); lg.addColorStop(0, 'rgba(255,220,150,0.22)'); lg.addColorStop(1, 'rgba(255,220,150,0)'); x.fillStyle = lg; x.fillRect(0, 0, W2, H2); r(47,0,2,4,'#2a2a2a'); r(45,4,6,3,'#ffe8a0'); }
// ---------- vista previa animada de cada objeto de campo ----------
// Simulación determinista (mismo resultado en cada vuelta, sin azar por cuadro): multitudes, física de partículas, luces y humo.
const PREV_KIND = {mina:'boom', barril:'barrel', molotov:'fire', t_fuego:'fireT', descarga:'zap', t_tormenta:'zapT', alambre:'wire', sacos:'wall', t_kit:'gun', t_hielo:'ice', senuelo:'lure'};
const PV_W = 240, PV_H = 96, PV_CYC = 5, PV_DT = 1/60;
const pvRng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0)/4294967296; };
const sstep = (a, b, v) => { const k = Math.max(0, Math.min(1, (v - a)/(b - a))); return k*k*(3 - 2*k); };
const PV_TINT = new Map();
function pvTint(img, col){ let m = PV_TINT.get(img); if (!m){ m = {}; PV_TINT.set(img, m); } if (!m[col]){ const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); m[col] = c; } return m[col]; }
let PV_BG = null;
function pvBg(){ if (PV_BG) return PV_BG; const c = document.createElement('canvas'); c.width = PV_W; c.height = PV_H; const x = c.getContext('2d'), rn = pvRng(77);
  let gr = x.createLinearGradient(0, 0, 0, 44); gr.addColorStop(0, '#171b22'); gr.addColorStop(1, '#262b33'); x.fillStyle = gr; x.fillRect(0, 0, PV_W, 44);
  for (let y = 14, row = 0; y < 42; y += 5, row++) for (let bx = (row % 2)*7 - 7; bx < PV_W; bx += 14){ x.fillStyle = rn() < .5 ? '#2c313a' : '#2a2f37'; x.fillRect(bx + 1, y + 1, 12, 4); }
  for (let i = 0; i < 6; i++){ x.fillStyle = 'rgba(60,40,30,.25)'; x.fillRect(rn()*PV_W|0, 16 + rn()*20|0, 6 + rn()*10|0, 3 + rn()*6|0); }
  gr = x.createLinearGradient(0, 40, 0, PV_H); gr.addColorStop(0, '#1f2818'); gr.addColorStop(.35, '#2b3820'); gr.addColorStop(1, '#3a4a28'); x.fillStyle = gr; x.fillRect(0, 40, PV_W, PV_H - 40);
  x.fillStyle = '#12160f'; x.fillRect(0, 40, PV_W, 2); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(0, 42, PV_W, 3);
  for (let i = 0; i < 9; i++){ x.fillStyle = 'rgba(70,52,30,.22)'; x.beginPath(); x.ellipse(rn()*PV_W, 50 + rn()*44, 8 + rn()*16, 2 + rn()*3, 0, 0, 6.283); x.fill(); }
  for (let i = 0; i < 420; i++){ const px = rn()*PV_W, py = 43 + rn()*53, d = (py - 40)/56; x.fillStyle = rn() < .55 ? `rgba(96,128,58,${.2 + d*.45})` : `rgba(16,22,12,${.25 + d*.3})`; x.fillRect(px|0, py|0, 1 + (rn()*2|0), 1); }
  for (let i = 0; i < 55; i++){ const px = rn()*PV_W|0, py = 46 + rn()*50|0, h = 2 + (rn()*3|0); x.fillStyle = rn() < .5 ? '#4d6a2e' : '#3c5524'; x.fillRect(px, py - h, 1, h); x.fillRect(px + 2, py - h + 1, 1, h - 1); x.fillStyle = '#5e7e38'; x.fillRect(px + 1, py - h - 1, 1, h + 1); }
  return PV_BG = c; }
let PV_ZIDS = null;
const pvTc = z => [z.x - 1, z.y - 12 - z.z];
function pvNew(id){ const k = PREV_KIND[id], rn = pvRng(1234 + id.length*97 + id.charCodeAt(0)*31 + id.charCodeAt(id.length - 1)*7), S = {id, k, rn, t:0, zs:[], P:[], dec:[], fx:[], shake:0, flash:0, obj:{x:150, y:74, gone:-1}, e:{ang:0}};
  if (!PV_ZIDS) PV_ZIDS = ['caminante','bombero','corredor','griton','cuarentena','tanque'].filter(q => typeof ZSPR !== 'undefined' && ZSPR[q]);
  const crowd = (n, x0, gap, y0, y1, sp0, sp1, hp) => { for (let i = 0; i < n; i++) S.zs.push({id:PV_ZIDS[(i*4 + id.length) % PV_ZIDS.length], x:x0 + i*gap + rn()*gap*.7, y:y0 + rn()*(y1 - y0), sp:sp0 + rn()*(sp1 - sp0), ph:rn()*16, walk:0, v:0, hp, dead:-1, how:'', stun:0, slow:1, burn:0, frost:0, flash:0, elec:0, z:0, vz:0, vx:0, rot:0, vr:0, face:-1, atk:0, char:0}); };
  const O = S.obj;
  if (k === 'boom'){ O.x = 150; O.y = 75; crowd(6, 250, 8, 63, 87, 40, 47, 3); }
  if (k === 'barrel'){ O.x = 152; O.y = 74; crowd(7, 250, 8, 60, 89, 40, 47, 3); }
  if (k === 'fire'){ O.x = 176; O.y = 75; crowd(6, 250, 9, 61, 89, 38, 46, 3); }
  if (k === 'zap'){ O.x = 152; O.y = 76; crowd(5, 250, 15, 69, 83, 40, 46, 3); }
  if (k === 'wire'){ S.e.w0 = 114; S.e.w1 = 150; crowd(7, 250, 12, 56, 92, 40, 48, 0); for (const z of S.zs) z.hp = 1.2 + rn()*1.6; }
  if (k === 'wall'){ S.wall = O.x = 118; O.y = 72; S.e.gh = 19; S.e.whp = 60; crowd(9, 250, 8, 56, 92, 42, 50, 99); }
  if (k === 'gun'){ O.x = 26; O.y = 80; crowd(7, 250, 18, 60, 90, 36, 42, 6); }
  if (k === 'ice'){ O.x = 26; O.y = 80; crowd(5, 250, 24, 60, 90, 36, 42, 5); }
  if (k === 'fireT'){ O.x = 26; O.y = 80; crowd(7, 250, 12, 62, 88, 36, 42, 3); }
  if (k === 'zapT'){ O.x = 26; O.y = 82; crowd(8, 250, 11, 56, 92, 38, 44, 3); }
  if (k === 'lure'){ O.x = 140; O.y = 74; crowd(10, 250, 5, 48, 94, 40, 50, 3); S.zs.forEach((z, i) => { const a = (i/10)*6.283 + .4, r = 22 + (i % 3)*8; z.tx = O.x + Math.cos(a)*r*1.15 + 6; z.ty = Math.max(50, Math.min(94, O.y + Math.sin(a)*r*.45 + 1)); }); }
  return S; }
function pvBlast(S, x, y, R, big){ const rn = S.rn; S.flash = 1; S.shake = big ? 1.3 : 1; S.fx.push({ring:1, x, y, t:0, l:.38, R:R*1.3}); S.fx.push({glow:1, x, y:y - 10, t:0, l:.7, R:R*1.6});
  S.dec.push({scorch:1, x, y, r:R*.42, t:S.t});
  for (let i = 0; i < (big ? 30 : 22); i++){ const a = -Math.PI*(.1 + rn()*.8), s = 15 + rn()*60; S.P.push({ty:'fb', x:x + (rn() - .5)*10, y:y - 3 - rn()*8, vx:Math.cos(a)*s*1.3, vy:Math.sin(a)*s - 15, g:-35, drag:.92, l:.45 + rn()*.5, a:0, sz:3 + rn()*4*(big ? 1.3 : 1), gr:9}); }
  for (let i = 0; i < 28; i++) S.P.push({ty:'smoke', x:x + (rn() - .5)*R*.7, y:y - 4 - rn()*18, vx:(rn() - .5)*16, vy:-8 - rn()*16, g:-2, drag:.985, l:1.8 + rn()*1.4, a:-(0.12 + rn()*.4), sz:4 + rn()*4, gr:6, dark:.35 + rn()*.3});
  for (let i = 0; i < 40; i++){ const a = -Math.PI*(.05 + rn()*.9), s = 60 + rn()*170, sp = rn() < .55; S.P.push({ty:sp ? 'spark' : 'dirt', x, y:y - 3, vx:Math.cos(a)*s, vy:Math.sin(a)*s, g:330, drag:.99, l:sp ? .4 + rn()*.6 : 1.6, a:0, sz:1 + (rn()*2|0), gy:y + (rn() - .3)*14}); }
  for (let i = 0; i < 18; i++){ const a = rn()*6.283; S.P.push({ty:'dust', x:x + Math.cos(a)*6, y:y + Math.sin(a)*2, vx:Math.cos(a)*70, vy:Math.sin(a)*12, g:0, drag:.9, l:1 + rn()*.7, a:0, sz:3, gr:8}); }
  for (const z of S.zs){ const [cx] = pvTc(z), dx = cx - x, dy = (z.y - y)*2, d = Math.hypot(dx, dy);
    if (d < R){ const f = 1 - d/R, sg = Math.sign(dx || 1); if (z.dead < 0){ z.dead = 0; z.how = 'blast'; z.char = .45 + .4*f; } else if (z.how !== 'blast'){ z.how = 'blast'; z.rot = Math.PI/2; } z.vx = sg*(25 + 70*f) + (rn() - .5)*14; z.vz = 35 + 65*f + rn()*18; z.vr = sg*(4 + rn()*4); z.air = 1;
      for (let i = 0; i < 7; i++) S.P.push({ty:'blood', x:cx, y:z.y - 12, vx:(rn() - .5)*90 + z.vx*.3, vy:-50 - rn()*70, g:320, drag:.99, l:1.5, a:0, sz:1, gy:z.y + (rn() - .5)*5}); }
    else if (z.dead < 0 && d < R*1.7){ z.stun = .8; z.x += Math.sign(dx)*7; } } }
function pvStep(S){ const dt = PV_DT, rn = S.rn, t = S.t, k = S.k, O = S.obj, e = S.e;
  S.shake = Math.max(0, S.shake - dt*3); S.flash = Math.max(0, S.flash - dt*5);
  const alive = S.zs.filter(z => z.dead < 0 && z.elec <= 0);
  const front = alive.reduce((b, z) => !b || z.x < b.x ? z : b, null);
  if (k === 'boom'){ if (!e.arm && alive.some(z => z.x < O.x + 9)) e.arm = t; if (e.arm && !e.boom && t - e.arm > .5){ e.boom = t; O.gone = t; pvBlast(S, O.x, O.y, 48, false); } }
  if (k === 'barrel' && !e.boom && t > 2.8){ e.boom = t; O.gone = t; pvBlast(S, O.x, O.y - 3, 64, true); for (let i = 0; i < 9; i++){ const a = -Math.PI*(.1 + rn()*.8), s = 70 + rn()*120; S.P.push({ty:'plank', x:O.x, y:O.y - 8, vx:Math.cos(a)*s, vy:Math.sin(a)*s, g:330, drag:.99, l:2.2, a:0, vr:(rn() - .5)*30, gy:O.y + (rn() - .3)*16}); } }
  if (k === 'fire'){
    if (!e.br && alive.some(z => z.x < O.x + 5)){ e.br = t; O.gone = t; for (let i = 0; i < 16; i++){ const a = -Math.PI*rn(), s = 30 + rn()*70; S.P.push({ty:'glass', x:O.x, y:O.y - 4, vx:Math.cos(a)*s, vy:Math.sin(a)*s, g:330, drag:.99, l:1.4, a:0, sz:1, gy:O.y + (rn() - .5)*8}); } for (let i = 0; i < 12; i++){ const a = rn()*6.283, s = 20 + rn()*50; S.P.push({ty:'fuel', x:O.x, y:O.y - 3, vx:Math.cos(a)*s, vy:-30 - rn()*30, g:300, drag:.98, l:1.2, a:0, sz:1, gy:O.y + Math.sin(a)*8}); } }
    if (e.br && !e.ig && t > e.br + .9){ e.ig = t; for (let i = 0; i < 26; i++) S.P.push({ty:'fire', x:O.x + (rn() - .5)*80, y:62 + rn()*28, vx:(rn() - .5)*30, vy:-20 - rn()*30, g:-20, drag:.95, l:.35 + rn()*.35, a:.08, sz:1.6 + rn()*1.8, gr:1}); S.flash = .25; }
    if (e.ig){ const I = sstep(e.ig, e.ig + .25, t)*(1 - sstep(e.ig + 1.6, e.ig + 2.3, t)); e.I = I;
      for (let n = 0; n < I*3.2; n++){ const fy = 58 + rn()*34, dep = .55 + (fy - 58)/34*.6, fx = O.x + (rn() + rn() - 1)*55; S.P.push({ty:'fire', x:fx, y:fy, vx:(rn() - .5)*7, vy:-(16 + rn()*28)*dep, g:-16, drag:.97, l:.3 + rn()*.45, a:0, sz:(1.3 + rn()*2.4)*dep, gr:-.5, sw:rn()*6}); if (rn() < .3) S.P.push({ty:'ember', x:fx, y:fy - 6, vx:(rn() - .5)*10, vy:-25 - rn()*35, g:-4, drag:.99, l:.8 + rn()*1.2, a:0, sz:1, sw:rn()*6}); if (rn() < .22) S.P.push({ty:'smoke', x:fx, y:fy - 12 - rn()*8, vx:(rn() - .5)*6 + 4, vy:-12 - rn()*8, g:-2, drag:.99, l:1.5 + rn(), a:0, sz:2.5, gr:6, dark:.5}); }
      if (I > .3) for (const z of alive) if (!z.burn && Math.abs(z.x - O.x) < 56 && z.y > 56) z.burn = .001; } }
  if (k === 'zap'){ for (const z of alive) if (!z.zp && Math.abs(pvTc(z)[0] - O.x) < 5){ z.zp = t; S.e.z1 = 1; z.stun = 2.5; S.flash = Math.max(S.flash, .3); for (let i = 0; i < 14; i++){ const a = -Math.PI*rn(), s = 40 + rn()*90; S.P.push({ty:'espark', x:O.x, y:O.y - 2, vx:Math.cos(a)*s, vy:Math.sin(a)*s, g:200, drag:.97, l:.25 + rn()*.35, a:0, sz:1}); } }
    for (const z of alive) if (z.stun > 0 && rn() < .12) S.P.push({ty:'espark', x:pvTc(z)[0] + (rn() - .5)*8, y:pvTc(z)[1] + (rn() - .5)*14, vx:(rn() - .5)*60, vy:-20 - rn()*40, g:200, drag:.97, l:.2, a:0, sz:1}); }
  if (k === 'wire') for (const z of alive){ const cx = pvTc(z)[0]; if (cx > S.e.w0 - 2 && cx < S.e.w1 + 2){ z.slow = .3; z.hp -= dt; z.inw = t; if (rn() < dt*5) S.P.push({ty:'blood', x:cx + (rn() - .5)*6, y:z.y - 6 - rn()*10, vx:(rn() - .5)*20, vy:-10 - rn()*20, g:300, drag:.99, l:1, a:0, sz:1, gy:z.y + (rn() - .5)*3}); } }
  if (k === 'gun' || k === 'ice' || k === 'fireT' || k === 'zapT'){ const px = O.x, py = O.y - 7*PV_GK;
    if (front && front.x < 238){ const [tx, ty] = pvTc(front); e.ang += (Math.atan2(ty - py, tx - px) - e.ang)*Math.min(1, dt*14); }
    const mx = px + Math.cos(e.ang)*29, my = py + Math.sin(e.ang)*29; e.mx = mx; e.my = my;
    if (k === 'gun' && front && front.x < 234 && t >= (e.next || 0)){ e.next = t + .17; e.shot = t; const [tx, ty] = pvTc(front), hx = tx + (rn() - .5)*3, hy = ty + (rn() - .5)*8; S.fx.push({muz:1, x:mx, y:my, ang:e.ang, t:0, l:.06}); S.fx.push({tracer:1, x1:mx, y1:my, x2:hx, y2:hy, t:0, l:.07});
      front.hp -= 1; front.flash = .035; front.x += 1.6; for (let i = 0; i < 5; i++) S.P.push({ty:'blood', x:hx, y:hy, vx:20 + rn()*60, vy:-30 - rn()*50, g:320, drag:.98, l:1, a:0, sz:1, gy:front.y + (rn() - .5)*4});
      S.P.push({ty:'casing', x:px - 2, y:py - 1, vx:-15 - rn()*25, vy:-45 - rn()*30, g:330, drag:.99, l:1.6, a:0, vr:(rn() - .5)*40, gy:O.y + 1 + rn()*5}); if (rn() < .5) S.P.push({ty:'smoke', x:mx, y:my, vx:5, vy:-10, g:-2, drag:.98, l:.7, a:0, sz:1.2, gr:4, dark:.25}); }
    if (k === 'ice' && front && front.x < 234 && t >= (e.next || 0)){ e.next = t + .34; S.fx.push({proj:1, x:mx, y:my, z:front, t:0, l:3}); S.fx.push({muz:1, ice:1, x:mx, y:my, ang:e.ang, t:0, l:.08}); for (let i = 0; i < 3; i++) S.P.push({ty:'mist', x:mx, y:my, vx:(rn() - .3)*14, vy:-6 - rn()*6, g:0, drag:.96, l:.8, a:0, sz:1.5, gr:4}); }
    if (k === 'fireT') e.heat = Math.max(0, Math.min(1, (e.heat || 0) + (front && pvTc(front)[0] < O.x + 150 ? dt*.38 : -dt*.25)));
    if (k === 'fireT' && front && pvTc(front)[0] < O.x + 150){ e.on = (e.on || 0) + dt; for (let n = 0; n < 5; n++){ const a = e.ang + (rn() - .5)*.2, s = 150 + rn()*45; S.P.push({ty:'fire', x:mx, y:my, vx:Math.cos(a)*s, vy:Math.sin(a)*s, g:-30, drag:.975, l:.42 + rn()*.28, a:0, sz:1.2, gr:7.5, flame:1}); if (rn() < .2) S.P.push({ty:'smoke', x:mx + Math.cos(a)*80, y:my + Math.sin(a)*80 - 6, vx:Math.cos(a)*40, vy:-14, g:-3, drag:.98, l:1.4, a:0, sz:3, gr:6, dark:.45}); }
      for (const z of alive){ const [cx, cy] = pvTc(z), d = Math.hypot(cx - mx, cy - my), da = Math.abs(Math.atan2(cy - my, cx - mx) - e.ang); if (d < 140 && da < .2 && !z.burn) z.burn = .001; } } else e.on = 0; }
  if (k === 'zapT'){ const top = [e.mx, e.my];
    if (front && front.x < 195 && !e.next) e.next = t + .7;
    if (e.next && t >= e.next){ e.next = t + 1.05; const pts = [top], hit = []; let cur = top; for (let n = 0; n < 4; n++){ let best = null, bd = 1e9; for (const z of alive){ if (hit.includes(z)) continue; const [cx, cy] = pvTc(z), d = Math.hypot(cx - cur[0], cy - cur[1]); if ((n === 0 ? d < 185 : d < 52) && d < bd){ bd = d; best = z; } } if (!best) break; hit.push(best); cur = pvTc(best); pts.push(cur); }
      if (hit.length){ S.fx.push({chain:1, pts, t:0, l:.34, seed:(t*1000)|0}); S.flash = .55; S.shake = .35; for (const z of hit){ z.elec = .38; const [cx, cy] = pvTc(z); for (let i = 0; i < 10; i++){ const a = rn()*6.283, s = 30 + rn()*80; S.P.push({ty:'espark', x:cx, y:cy, vx:Math.cos(a)*s, vy:Math.sin(a)*s - 20, g:220, drag:.96, l:.3 + rn()*.3, a:0, sz:1}); } } } } }
  // zombis
  for (const z of S.zs){
    if (z.dead >= 0){ z.dead += dt; if (z.air){ z.z += z.vz*dt; z.vz -= 330*dt; z.x += z.vx*dt; z.rot += z.vr*dt; if (z.z <= 0 && z.vz < 0){ z.z = 0; z.vz = 0; z.air = 0; z.rot = (z.vr >= 0 ? 1 : -1)*Math.PI/2; z.x += z.vx*.04; for (let i = 0; i < 6; i++) S.P.push({ty:'dust', x:z.x + (rn() - .5)*16, y:z.y, vx:(rn() - .5)*30, vy:-4, g:0, drag:.9, l:.8, a:0, sz:2, gr:5}); } }
      if (z.char > .3 && z.dead < 2 && rn() < .18) S.P.push({ty:'smoke', x:z.x + (rn() - .2)*14, y:z.y - 3, vx:3, vy:-10 - rn()*8, g:-2, drag:.99, l:1.3, a:0, sz:1.5, gr:4, dark:.35});
      if (z.burn > 0 && z.dead < 1.2 && rn() < .5) S.P.push({ty:'fire', x:z.x + rn()*16 - 2, y:z.y - 2, vx:(rn() - .5)*5, vy:-14 - rn()*14, g:-12, drag:.97, l:.3 + rn()*.3, a:0, sz:1 + rn()*1.6, gr:-.5}); continue; }
    z.flash = Math.max(0, z.flash - dt); z.stun = Math.max(0, z.stun - dt);
    if (z.elec > 0){ z.elec -= dt; if (z.elec <= 0){ z.dead = 0; z.how = 'zap'; z.char = .8; } continue; }
    if (z.burn > 0){ z.burn += dt; z.hp -= dt*2.5; const [cx, cy] = pvTc(z); for (let n = 0; n < 2; n++) if (rn() < .7) S.P.push({ty:'fire', x:cx + (rn() - .5)*9, y:cy + 2 + rn()*10, vx:(rn() - .5)*6 + 10, vy:-18 - rn()*20, g:-14, drag:.97, l:.25 + rn()*.3, a:0, sz:1 + rn()*1.8, gr:-.6}); if (rn() < .2) S.P.push({ty:'smoke', x:cx + 4, y:cy - 8, vx:8, vy:-12, g:-2, drag:.99, l:1.2, a:0, sz:2, gr:5, dark:.45}); }
    if (z.hp <= 0){ z.dead = 0; if (z.frost > .7){ z.how = 'ice'; const [cx, cy] = pvTc(z); for (let i = 0; i < 22; i++){ const a = -Math.PI*rn(), s = 30 + rn()*80; S.P.push({ty:'ice', x:cx + (rn() - .5)*8, y:cy + (rn() - .5)*16, vx:Math.cos(a)*s + 20, vy:Math.sin(a)*s, g:330, drag:.98, l:1.6, a:0, sz:1 + (rn()*2|0), gy:z.y + (rn() - .5)*6}); } for (let i = 0; i < 6; i++) S.P.push({ty:'mist', x:cx, y:cy, vx:(rn() - .5)*30, vy:-8 - rn()*10, g:0, drag:.95, l:1, a:0, sz:2, gr:6}); }
      else { z.how = z.burn > 0 ? 'fire' : 'hit'; if (z.burn > 0) z.char = .75; } continue; }
    let v = z.sp*z.slow/(1 + z.frost*1.3)*(z.burn > 0 ? 1.15 : 1); z.slow = 1; z.frost = Math.max(0, z.frost - dt*.12); if (z.stun > 0) v = 0;
    if (z.tx !== undefined){ const dx = z.tx - z.x, dy = z.ty - z.y, d = Math.hypot(dx, dy); if (d < 1.2){ v = 0; z.face = O.x > z.x - 4 ? 1 : -1; z.atk += dt; } else { const m = Math.min(d, v*dt); z.x += dx/d*m; z.y += dy/d*m; z.face = dx < -1 ? -1 : dx > 1 ? 1 : z.face; } z.v = v; z.walk += v*dt; continue; }
    for (const o of S.zs) if (o !== z && o.dead < 0 && o.x < z.x && z.x - o.x < 11 && Math.abs(o.y - z.y) < 6) v = Math.min(v, o.v ?? v);
    if (S.wall !== undefined && z.x - v*dt < S.wall + 15){ z.x = S.wall + 15; v = 0; const before = Math.floor(z.atk/.55); z.atk += dt; if (Math.floor(z.atk/.55) !== before){ e.hit = t; e.hy = z.y; e.whp = Math.max(14, e.whp - 1.3); for (let i = 0; i < 4; i++) S.P.push({ty:'dust', x:S.wall + 12, y:z.y - 4 - rn()*10, vx:-10 - rn()*20, vy:(rn() - .5)*10, g:0, drag:.92, l:.7, a:0, sz:1.5, gr:5}); for (let i = 0; i < 3; i++) S.P.push({ty:'sand', x:S.wall + 11, y:z.y - 6 - rn()*8, vx:-10 - rn()*20, vy:-10 - rn()*10, g:300, drag:.99, l:1, a:0, sz:1, gy:z.y + (rn() - .5)*4}); } }
    else z.x -= v*dt;
    z.v = v; z.walk += v*dt; }
  // efectos con movimiento
  for (const f of S.fx){ f.t += dt; if (f.proj){ const z = f.z, [tx, ty] = pvTc(z), dx = tx - f.x, dy = ty - f.y, d = Math.hypot(dx, dy), m = 280*dt; if (d < m + 2 || z.dead >= 0){ f.t = f.l; if (z.dead < 0){ z.hp -= 1; z.frost = Math.min(2.2, z.frost + .6); z.flash = .05; for (let i = 0; i < 9; i++){ const a = rn()*6.283, s = 20 + rn()*50; S.P.push({ty:'ice', x:tx, y:ty, vx:Math.cos(a)*s + 10, vy:Math.sin(a)*s - 20, g:300, drag:.97, l:.7, a:0, sz:1, gy:z.y + (rn() - .5)*4}); } for (let i = 0; i < 4; i++) S.P.push({ty:'mist', x:tx, y:ty, vx:(rn() - .5)*24, vy:-6 - rn()*8, g:0, drag:.95, l:.9, a:0, sz:2, gr:5}); } } else { f.x += dx/d*m; f.y += dy/d*m; if (rn() < .5) S.P.push({ty:'mist', x:f.x, y:f.y, vx:0, vy:-3, g:0, drag:.95, l:.35, a:0, sz:1, gr:3}); } } }
  S.fx = S.fx.filter(f => f.t < f.l);
  for (const p of S.P){ p.a += dt; if (p.a < 0) continue; const dr = p.drag ?? 1; p.vx *= dr; p.vy *= dr; p.vy += (p.g || 0)*dt; p.x += p.vx*dt; p.y += p.vy*dt; if (p.gr) p.sz = Math.max(.3, p.sz + p.gr*dt);
    if (p.gy !== undefined && p.y > p.gy && p.vy > 0){ p.y = p.gy; if (p.ty === 'blood' || p.ty === 'fuel'){ S.dec.push({drop:1, x:p.x, y:p.y, c:p.ty, s:p.ty === 'fuel' ? 2 : 1}); p.a = p.l; } else { p.vy *= -.3; p.vx *= .5; if (Math.abs(p.vy) < 10){ p.vy = 0; p.g = 0; p.vx *= .3; p.drag = .85; p.vr = 0; } } } }
  S.P = S.P.filter(p => p.a < p.l); }
const PV_C = {};
function pvGet(id, T){ let S = PV_C[id]; if (!S || S.t > T + 1e-6) S = PV_C[id] = pvNew(id); while (S.t + PV_DT <= T + 1e-9){ S.t += PV_DT; pvStep(S); } return S; }
function pvBolt(X, x1, y1, x2, y2, seed, w, al){ const rn = pvRng(seed); let pts = [[x1, y1], [x2, y2]], disp = Math.hypot(x2 - x1, y2 - y1)*.28;
  for (let d = 0; d < 4; d++){ const np = []; for (let i = 0; i < pts.length - 1; i++){ const [ax, ay] = pts[i], [bx, by] = pts[i + 1], nx = -(by - ay), ny = bx - ax, nl = Math.hypot(nx, ny) || 1, o = (rn() - .5)*disp; np.push(pts[i], [(ax + bx)/2 + nx/nl*o, (ay + by)/2 + ny/nl*o]); } np.push(pts[pts.length - 1]); pts = np; disp *= .55; }
  const path = () => { X.beginPath(); X.moveTo(pts[0][0], pts[0][1]); for (const p of pts) X.lineTo(p[0], p[1]); };
  X.save(); X.globalCompositeOperation = 'lighter'; X.lineJoin = 'round'; X.lineCap = 'round'; X.globalAlpha = al ?? 1; X.strokeStyle = 'rgba(70,130,255,.32)'; X.lineWidth = 4.5*w; path(); X.stroke(); X.strokeStyle = 'rgba(150,200,255,.85)'; X.lineWidth = 1.7*w; path(); X.stroke(); X.strokeStyle = '#ffffff'; X.lineWidth = .7*w; path(); X.stroke(); X.restore(); }
function pvLight(X, x, y, r, rgb, i){ if (i <= 0.01) return; const g2 = X.createRadialGradient(x, y, 0, x, y, r); g2.addColorStop(0, `rgba(${rgb},${Math.min(1, i)})`); g2.addColorStop(.4, `rgba(${rgb},${Math.min(1, i)*.35})`); g2.addColorStop(1, `rgba(${rgb},0)`); X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = g2; X.fillRect(x - r, y - r, r*2, r*2); X.restore(); }
function pvZomb(X, S, z, T, fa){ const spr = ZSPR[z.id]; if (!spr || (z.dead >= 0 && z.how === 'ice')) return; const alive = z.dead < 0, n = spr.f.length;
  let img = spr.f[alive ? Math.floor(z.walk/2.2 + z.ph) % n : Math.floor(z.ph) % n]; if (alive && z.atk > 0 && z.v === 0) img = spr.f[Math.floor(z.atk*9 + z.ph) % n];
  X.globalAlpha = .38*fa/(1 + z.z*.06); X.fillStyle = '#000'; X.beginPath(); X.ellipse(alive ? z.x - 1 : z.x + (z.rot < 0 ? -10 : 10), z.y + .5, alive ? 7 : 12, 2.2, 0, 0, 6.283); X.fill();
  let sx = 0, sy = 0; if (alive && (z.stun > 0 || z.elec > 0)) sx = Math.sin(T*95 + z.ph)*1.3; if (alive && z.atk > 0 && z.v === 0) sy = -Math.abs(Math.sin(z.atk*7))*1.2;
  X.save(); X.translate(Math.round(z.x + sx), Math.round(z.y - z.z + sy)); if (z.face > 0) X.scale(-1, 1);
  if (!alive) X.rotate(z.how === 'blast' ? z.rot : Math.min(1, (z.dead/.42)**2)*Math.PI/2);
  const draw = (im, a) => { if (a <= .01) return; X.globalAlpha = Math.min(1, a)*fa; X.drawImage(im, -spr.ax, -spr.ay); };
  draw(img, 1);
  if (!alive) draw(pvTint(img, '#1c120c'), Math.min(.45, z.dead*1.5) + (z.char || 0)*Math.min(1, z.dead*3)*.45);
  if (z.burn > 0 && alive) draw(pvTint(img, '#ff8a2a'), .28 + .18*Math.sin(T*38 + z.ph));
  if (z.burn > 0 && alive) draw(pvTint(img, '#2a1408'), Math.min(.55, z.burn*.5));
  if (z.frost > 0) draw(pvTint(img, '#d8f2ff'), Math.min(.72, z.frost*.38));
  if (z.flash > 0) draw(pvTint(img, '#ffffff'), .5);
  if (alive && z.elec > 0){ draw(pvTint(img, Math.floor(T*28) % 2 ? '#dff0ff' : '#4a8cff'), .5); }
  if (alive && z.stun > 0 && S.k === 'zap') draw(pvTint(img, Math.floor(T*20) % 2 ? '#a8d4ff' : '#ffffff'), .25 + .35*(Math.floor(T*33) % 2));
  X.restore(); X.globalAlpha = 1; }
function pvObj(X, S, T){ const O = S.obj, k = S.k, x = O.x, y = O.y, oa = O.gone >= 0 ? sstep(4.35, 4.9, T) : 1; if (oa <= .01) return;
  const r = (a, b, w, h, c) => { X.fillStyle = c; X.fillRect(Math.round(a), Math.round(b), w, h); }, el = (a, b, rx, ry, c) => { X.fillStyle = c; X.beginPath(); X.ellipse(a, b, rx, ry, 0, 0, 6.283); X.fill(); };
  X.save(); X.globalAlpha = oa*(S.ga ?? 1); if (k === 'lure'){ X.translate(x, y); X.scale(1.5, 1.5); X.translate(-x, -y); }
  if (k === 'boom'){ el(x, y + .5, 9, 2.6, 'rgba(0,0,0,.4)'); el(x, y - 1, 7.5, 2.8, '#2f3a22'); el(x, y - 2, 6.5, 2.2, '#4b5a33'); el(x - 1.5, y - 2.6, 3, .9, '#66784a'); el(x, y - 3, 2.2, .9, '#8a8f86'); r(x - 3, y - 6, 1, 3, '#6a6e66'); r(x + 3, y - 6, 1, 3, '#6a6e66'); r(x, y - 7, 1, 4, '#6a6e66');
    const armed = S.e.arm && !S.e.boom, on = armed ? Math.floor(T*14) % 2 : Math.floor(T*1.4) % 2 && (T*1.4 % 1) < .2; r(x + 3, y - 3, 1, 1, on ? '#ff3a2a' : '#5a1a14'); if (on) pvLight(X, x + 3.5, y - 2.5, armed ? 10 : 5, '255,60,40', armed ? .7 : .4); }
  if (k === 'barrel'){ el(x, y + .5, 9, 2.4, 'rgba(0,0,0,.45)'); const cols = ['#a8642e','#9a5a2a','#8a5024','#7a4520','#6a3c1c','#5a3218']; for (let i = 0; i < 12; i++) r(x - 6 + i, y - 17 + (i === 0 || i === 11 ? 1 : 0), 1, 17 - (i === 0 || i === 11 ? 2 : 0), cols[Math.min(5, Math.abs(i - 3))]); for (let i = 1; i < 12; i += 3) r(x - 6 + i, y - 16, 1, 15, 'rgba(30,15,5,.45)'); [-15, -9, -3].forEach(dy => { r(x - 6, y + dy, 12, 1, '#3a3a3e'); r(x - 5, y + dy, 3, 1, '#6a6a70'); }); el(x, y - 17, 6, 1.6, '#5a3218'); el(x, y - 17, 4.5, 1, '#7a4520'); r(x - 2, y - 13, 4, 3, '#e8e0c8'); r(x - 1, y - 12, 1, 1, '#1a1a1a'); r(x + 1, y - 12, 1, 1, '#1a1a1a'); r(x - 1, y - 10, 3, 1, '#c82a2a');
    if (!S.game && T > 2.2 && T < 3.05){ const kk = sstep(2.2, 2.35, T)*(1 - sstep(2.9, 3.05, T)), pr = T > 2.7 ? 1 : 0; X.globalAlpha = oa*kk*(S.ga ?? 1); r(x - 15, y - 34 + pr, 30, 11, '#0c0e11'); r(x - 14, y - 35 + pr, 28, 10, pr ? '#c8a830' : '#f0d050'); r(x - 14, y - 26 + pr, 28, 1, '#6a5a18'); X.fillStyle = '#1a1408'; X.font = 'bold 7px monospace'; X.textAlign = 'center'; X.fillText('CTRL+D', x, y - 27.5 + pr); X.textAlign = 'left'; } }
  if (k === 'fire'){ r(x - 13, y - 1, 26, 1, 'rgba(180,180,170,.6)'); r(x - 14, y - 4, 1, 4, '#6a4a2a'); r(x + 13, y - 4, 1, 4, '#6a4a2a'); el(x, y + .5, 5, 1.6, 'rgba(0,0,0,.4)'); r(x - 2, y - 10, 5, 10, '#24542e'); r(x - 2, y - 5, 5, 5, '#7a5a1a'); r(x - 1, y - 9, 1, 7, 'rgba(255,255,255,.35)'); r(x - 1, y - 13, 3, 3, '#24542e'); r(x - 1, y - 16, 3, 3, '#d8c8a0'); r(x, y - 17, 1, 1, '#b8a880');
    const fl = 1 + Math.sin(T*31)*.5 + Math.sin(T*17)*.3; X.save(); X.globalCompositeOperation = 'lighter'; el(x + .5, y - 18 - fl*.6, 1.4, 2 + fl*.6, 'rgba(255,140,40,.8)'); el(x + .5, y - 17.5, .8, 1.2, 'rgba(255,240,180,.9)'); X.restore(); pvLight(X, x, y - 18, 9, '255,150,60', .35); }
  if (k === 'zap'){ el(x, y + .8, 11, 3.2, 'rgba(0,0,0,.4)'); el(x, y, 10, 3.2, '#3e444c'); el(x, y - .6, 9, 2.6, '#6a727c'); for (let i = -7; i <= 6; i += 3){ r(x + i, y - 1, 2, 1, '#e8c547'); r(x + i + 1.5, y - 1, 1, 1, '#1a1a1a'); } el(x, y - 1, 3.5, 1, '#9aa4b0');
    r(x + 12, y - 6, 7, 6, '#23272d'); r(x + 12, y - 6, 7, 1, '#4a5058'); r(x + 13, y - 4, 2, 2, Math.floor(T*3) % 2 ? '#5ad8ff' : '#1a4a5a'); r(x + 9, y - 2, 3, 1, '#c87a3a'); r(x + 16, y - 7, 1, 1, '#c82a2a'); r(x + 18, y - 7, 1, 1, '#2a2a2a');
    const sp = (T*1.6) % 1; if (sp < .08) pvBolt(X, x - 5, y - 1, x + 4, y - 3, Math.floor(T*1.6)*7 + 3, .45, .8); }
  if (k === 'lure'){ el(x, y + 1, 9, 2.4, 'rgba(0,0,0,.45)'); r(x - 7, y - 10, 14, 10, '#2e3338'); r(x - 7, y - 10, 14, 1, '#4e555c'); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) r(x - 5 + i*2, y - 8 + j*2, 1, 1, '#14171a'); r(x + 3, y - 8, 3, 3, '#c8a040'); r(x + 4, y - 3, 2, 1, Math.floor(T*4) % 2 ? '#7aff60' : '#1a4a14'); r(x + 5, y - 19, 1, 9, '#9aa0a6');
    const bl = Math.floor(T*2.5) % 2; r(x + 4, y - 20, 3, 2, bl ? '#ff3a2a' : '#6a1a14'); if (bl) pvLight(X, x + 5.5, y - 19, 8, '255,60,40', .5);
    for (let i = 0; i < 3; i++){ const q = ((T*1.1 + i/3) % 1), rr = 4 + q*46; X.strokeStyle = `rgba(150,255,120,${(1 - q)*.55})`; X.lineWidth = 1; X.beginPath(); X.ellipse(x, y - 5, rr, rr*.42, 0, 0, 6.283); X.stroke(); } }
  X.restore(); }
function pvWire(X, S, T, front){ const e = S.e, xs = [e.w0 + 8, e.w1 - 8]; for (const cx of xs){
    if (!front){ for (const yy of [44, 95]){ X.fillStyle = '#5a3c22'; X.fillRect(cx - 1, yy - 12, 2, 12); X.fillStyle = '#7a5432'; X.fillRect(cx - 1, yy - 12, 1, 12); } }
    for (let y = 46; y <= 96; y += 3.4){ if (front !== (Math.floor(y/3.4) % 2 === 0)) continue; let jg = 0; for (const z of S.zs) if (z.dead < 0 && Math.abs(z.y - y) < 6 && Math.abs(pvTc(z)[0] - cx) < 10) jg = Math.sin(T*40 + y)*1.2; X.strokeStyle = front ? 'rgba(190,196,204,.75)' : '#7c838a'; X.lineWidth = .7; X.beginPath(); X.ellipse(cx + jg, y - 5, 8, 4.5, 0, front ? 0 : Math.PI, front ? Math.PI : Math.PI*2); X.stroke(); X.fillStyle = '#d8dce0'; X.fillRect(Math.round(cx - 8 + jg), Math.round(y - 5), 1, 1); X.fillRect(Math.round(cx + 6 + jg), Math.round(y - 3), 1, 1); } } }
const PV_GK = 2.75; // escala del dibujo del juego dentro de la vista previa
function pvGame(X, S, T){ if (['boom','barrel','fire','zap','lure'].includes(S.k)) return pvObj(X, S, T); const O = S.obj, k = S.k, id = S.id, oa = O.gone >= 0 ? sstep(4.35, 4.9, T) : 1; if (oa <= .01) return;
  const g0 = g, n0 = now, r0 = Math.random; g = X; now = T; Math.random = pvRng(Math.floor(T*24)*131 + id.length);
  X.save(); X.translate(O.x, O.y); X.scale(PV_GK, PV_GK);
  try { X.globalAlpha = oa; if (ITEM[id] && ITEM[id].turret) drawTurret({id, x:0, y:0, s:ITEM[id].turret, aim:S.e.ang, ammo:1, fuel:1, nolane:1, nobar:1, shot:S.e.shot, heat:S.e.heat || 0, charge:k === 'zapT' ? (S.e.next ? sstep(S.e.next - .9, S.e.next, T) : 0) : null}, false);
    else { const st = k === 'boom' ? (S.e.arm && !S.e.boom ? 'fuse' : 'armed') : k === 'zap' ? (S.e.z1 ? 'live' : 'armed') : k === 'lure' ? 'live' : 'armed'; X.globalAlpha = oa;
      drawTrap({kind:id, x:0, y:0, st, h:S.e.gh || 0, hp:S.e.whp ?? 60, bites:14, t:0, nobar:1, r:0, boom:null}, false); } }
  finally { X.restore(); g = g0; now = n0; Math.random = r0; X.globalAlpha = 1; }
  if (k === 'barrel' && T > 2.2 && T < 3.05){ const x = O.x, y = O.y - 22, kk = sstep(2.2, 2.35, T)*(1 - sstep(2.9, 3.05, T)), pr = T > 2.7 ? 1 : 0; X.globalAlpha = kk; X.fillStyle = '#0c0e11'; X.fillRect(x - 15, y - 15 + pr, 30, 11); X.fillStyle = pr ? '#c8a830' : '#f0d050'; X.fillRect(x - 14, y - 16 + pr, 28, 10); X.fillStyle = '#6a5a18'; X.fillRect(x - 14, y - 7 + pr, 28, 1); X.fillStyle = '#1a1408'; X.font = 'bold 7px monospace'; X.textAlign = 'center'; X.fillText('CTRL+D', x, y - 8.5 + pr); X.textAlign = 'left'; X.globalAlpha = 1; } }
const PV_LBL = {boom:['EXPLOTA AL CONTACTO','EXPLODES ON CONTACT'], barrel:['DETONALO CON CTRL+D','DETONATE WITH CTRL+D'], fire:['PRENDE FUEGO LA ZONA','SETS THE AREA ON FIRE'], zap:['ATURDE CON DESCARGAS','STUNS WITH SHOCKS'], wire:['FRENA Y LASTIMA','SLOWS AND HURTS'], wall:['FRENA EN SECO','STOPS THEM COLD'], gun:['DISPARA SOLA','FIRES ON ITS OWN'], ice:['DISPARA Y CONGELA','SHOOTS AND FREEZES'], zapT:['RAYOS EN CADENA','CHAIN LIGHTNING'], fireT:['LANZALLAMAS','FLAMETHROWER'], lure:['ATRAE A LA HORDA','LURES THE HORDE']};
function drawItemPreview(cv, id, t){ const X = cv.getContext('2d'); X.setTransform(cv.width/PV_W, 0, 0, cv.height/PV_H, 0, 0); X.imageSmoothingEnabled = false; if (typeof ZSPR === 'undefined') return;
  const T = ((t % PV_CYC) + PV_CYC) % PV_CYC, S = pvGet(id, T), k = S.k, O = S.obj, fa = sstep(0, .35, T)*(1 - sstep(4.3, 4.85, T)), da = 1 - sstep(4.3, 4.85, T);
  X.save(); if (S.shake > 0) X.translate(Math.round(Math.sin(T*97)*S.shake*2.2), Math.round(Math.cos(T*83)*S.shake*1.4));
  X.drawImage(pvBg(), 0, 0);
  // marcas en el suelo
  for (const d of S.dec){ if (d.scorch){ const g2 = X.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r*2); g2.addColorStop(0, `rgba(10,8,6,${.75*da})`); g2.addColorStop(.6, `rgba(20,16,10,${.4*da})`); g2.addColorStop(1, 'rgba(20,16,10,0)'); X.save(); X.translate(d.x, d.y); X.scale(1, .32); X.translate(-d.x, -d.y); X.fillStyle = g2; X.fillRect(d.x - d.r*2, d.y - d.r*2, d.r*4, d.r*4); X.restore(); }
    if (d.drop){ X.globalAlpha = .8*da; X.fillStyle = d.c === 'fuel' ? '#3a2a10' : '#5a0c0c'; X.fillRect(Math.round(d.x), Math.round(d.y), d.s + 1, 1); X.globalAlpha = 1; } }
  if (k === 'fire' && S.e.ig){ const bk = sstep(S.e.ig, S.e.ig + 1.2, T)*da; X.save(); X.globalAlpha = .55*bk; X.fillStyle = '#0e0b08'; X.beginPath(); X.ellipse(O.x, 75, 58, 17, 0, 0, 6.283); X.fill(); X.restore(); }
  for (const z of S.zs) if (z.dead > 0 && (z.how === 'hit' || z.how === 'blast') && !z.air){ const s = Math.min(1, z.dead*.7); X.globalAlpha = .65*fa; X.fillStyle = '#4a0a0a'; X.beginPath(); X.ellipse(z.x + (z.rot < 0 ? -12 : 12), z.y + .5, 2 + s*7, .8 + s*2, 0, 0, 6.283); X.fill(); X.globalAlpha = 1; }
  if (k === 'fire' && S.e.I) pvLight(X, O.x, 72, 70, '255,120,40', S.e.I*.42);
  for (const z of S.zs) if (z.burn > 0 && (z.dead < 0 || z.dead < 1)) pvLight(X, pvTc(z)[0], pvTc(z)[1] + 4, 18, '255,130,50', .3*fa);
  // capa del fondo de cada objeto largo
  if (k === 'wall') pvGame(X, S, T); if (k === 'wire') pvWire(X, S, T, false);
  const ents = S.zs.map(z => ({y:z.y + (z.dead >= 0 ? -.1 : 0), z})); if (k !== 'wall' && k !== 'wire') ents.push({y:O.y, o:1}); ents.sort((a, b) => a.y - b.y);
  for (const en of ents) en.o ? pvGame(X, S, T) : pvZomb(X, S, en.z, T, fa);
  if (k === 'wire') pvWire(X, S, T, true);
  // humo (detrás del fuego)
  for (const p of S.P){ if (p.a < 0) continue; const q = p.a/p.l;
    if (p.ty === 'smoke' || (p.ty === 'fb' && q > .35)){ const al = p.ty === 'fb' ? sstep(.35, .7, q)*(1 - q)*.7 : (p.dark ?? .4)*(1 - q)*Math.min(1, p.a*5), gv = Math.round(38 + q*38); X.globalAlpha = al; X.fillStyle = `rgb(${gv},${gv - 2},${gv - 4})`; X.beginPath(); X.arc(p.x, p.y, p.sz, 0, 6.283); X.fill(); }
    if (p.ty === 'dust'){ X.globalAlpha = .38*(1 - q); X.fillStyle = '#9a8a68'; X.beginPath(); X.arc(p.x, p.y, p.sz, 0, 6.283); X.fill(); }
    if (p.ty === 'mist'){ X.globalAlpha = .3*(1 - q); X.fillStyle = '#e8f6ff'; X.beginPath(); X.arc(p.x, p.y, p.sz, 0, 6.283); X.fill(); } }
  // partículas sólidas
  for (const p of S.P){ if (p.a < 0) continue; const q = p.a/p.l; X.globalAlpha = Math.min(1, (1 - q)*3);
    if (p.ty === 'dirt'){ X.fillStyle = q < .5 ? '#5a4428' : '#4a3820'; X.fillRect(Math.round(p.x), Math.round(p.y), p.sz, p.sz); }
    else if (p.ty === 'blood'){ X.fillStyle = '#8a0e0e'; X.fillRect(Math.round(p.x), Math.round(p.y), 1, 1 + (Math.abs(p.vy) > 40 ? 1 : 0)); }
    else if (p.ty === 'fuel'){ X.fillStyle = '#8a6a20'; X.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }
    else if (p.ty === 'glass'){ X.fillStyle = Math.floor(p.a*20) % 2 ? '#e0fff0' : '#5ab87a'; X.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }
    else if (p.ty === 'ice'){ X.fillStyle = p.sz > 1 ? '#bfe8ff' : '#ffffff'; X.fillRect(Math.round(p.x), Math.round(p.y), p.sz, p.sz); }
    else if (p.ty === 'sand'){ X.fillStyle = '#c8b080'; X.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }
    else if (p.ty === 'casing'){ X.fillStyle = '#e0b850'; X.fillRect(Math.round(p.x), Math.round(p.y), 2, 1); }
    else if (p.ty === 'plank'){ X.save(); X.translate(p.x, p.y); X.rotate(p.a*(p.vr || 0)); X.fillStyle = '#7a4520'; X.fillRect(-3, -1, 6, 2); X.fillStyle = '#a8642e'; X.fillRect(-3, -1, 6, 1); X.restore(); } }
  // fuego, chispas, brasas (luz aditiva)
  X.save(); X.globalCompositeOperation = 'lighter';
  for (const p of S.P){ if (p.a < 0) continue; const q = p.a/p.l;
    if (p.ty === 'fire' || (p.ty === 'fb' && q < .7)){ const qq = p.ty === 'fb' ? q/.7 : q, c = qq < .08 ? '255,236,180' : qq < .3 ? '255,180,70' : qq < .6 ? '240,100,30' : '170,45,18', al = (1 - qq)**.8*(p.flame ? .5 : .7), sw = p.sw !== undefined ? Math.sin(p.a*14 + p.sw)*1.1 : 0;
      const el2 = p.flame || p.ty === 'fb' ? 1 : 1.9; X.fillStyle = `rgb(${c})`; X.globalAlpha = al*.3; X.beginPath(); X.ellipse(p.x + sw, p.y, p.sz*1.3, p.sz*1.3*el2, 0, 0, 6.283); X.fill(); X.globalAlpha = al*.75; X.beginPath(); X.ellipse(p.x + sw, p.y + p.sz*.2, p.sz*.55, p.sz*.55*el2, 0, 0, 6.283); X.fill(); }
    else if (p.ty === 'spark' || p.ty === 'espark'){ X.globalAlpha = 1 - q; X.strokeStyle = p.ty === 'spark' ? '#ffd27a' : '#bfe4ff'; X.lineWidth = 1; X.beginPath(); X.moveTo(p.x, p.y); X.lineTo(p.x - p.vx*.025, p.y - p.vy*.025); X.stroke(); }
    else if (p.ty === 'ember'){ X.globalAlpha = (1 - q)*(.6 + .4*Math.sin(p.a*30)); X.fillStyle = '#ffa040'; X.fillRect(Math.round(p.x + Math.sin(p.a*5 + p.sw)*2), Math.round(p.y), 1, 1); } }
  X.restore(); X.globalAlpha = 1;
  // efectos
  for (const f of S.fx){ const q = f.t/f.l;
    if (f.ring){ X.globalAlpha = (1 - q)*.7; X.strokeStyle = '#fff2c8'; X.lineWidth = 2*(1 - q) + .5; X.beginPath(); X.ellipse(f.x, f.y, f.R*sstep(0, 1, q*1.2) + 2, (f.R*sstep(0, 1, q*1.2) + 2)*.34, 0, 0, 6.283); X.stroke(); X.globalAlpha = 1; }
    if (f.glow) pvLight(X, f.x, f.y, f.R, '255,170,70', (1 - q)**1.5*1.1);
    if (f.tracer){ X.save(); X.globalCompositeOperation = 'lighter'; X.globalAlpha = 1 - q; X.strokeStyle = '#ffe9a0'; X.lineWidth = 1; X.beginPath(); const s0 = Math.min(1, q*1.8), s1 = Math.min(1, q*1.8 + .35); X.moveTo(f.x1 + (f.x2 - f.x1)*s0, f.y1 + (f.y2 - f.y1)*s0); X.lineTo(f.x1 + (f.x2 - f.x1)*s1, f.y1 + (f.y2 - f.y1)*s1); X.stroke(); X.restore(); }
    if (f.muz){ X.save(); X.translate(f.x, f.y); X.rotate(f.ang); X.globalCompositeOperation = 'lighter'; X.globalAlpha = 1 - q; X.fillStyle = f.ice ? '#bfe8ff' : '#fff0b0'; X.beginPath(); X.moveTo(0, -2.5); X.lineTo(7, 0); X.lineTo(0, 2.5); X.lineTo(2, 0); X.fill(); X.fillRect(0, -.5, 9, 1); X.restore(); pvLight(X, f.x, f.y, f.ice ? 10 : 16, f.ice ? '140,210,255' : '255,200,110', (1 - q)*.9); }
    if (f.proj){ X.save(); X.globalCompositeOperation = 'lighter'; X.fillStyle = '#e8f8ff'; X.fillRect(Math.round(f.x) - 2, Math.round(f.y), 4, 1); X.fillStyle = '#8ad0ff'; X.fillRect(Math.round(f.x) - 4, Math.round(f.y), 2, 1); X.restore(); pvLight(X, f.x, f.y, 7, '140,210,255', .5); }
    if (f.chain){ const al = q < .5 ? 1 : 1 - (q - .5)*2, sd = f.seed + Math.floor(f.t*30); for (let i = 0; i < f.pts.length - 1; i++){ pvBolt(X, f.pts[i][0], f.pts[i][1], f.pts[i + 1][0], f.pts[i + 1][1], sd + i*13, 1, al); pvLight(X, f.pts[i + 1][0], f.pts[i + 1][1], 16, '120,170,255', al*.8); } } }
  if (k === 'zap') for (const z of S.zs) if (z.dead < 0 && z.zp !== undefined && S.t - z.zp < 1.4){ const [cx, cy] = pvTc(z), al = Math.min(1, 1.6 - (S.t - z.zp)/.9)*(Math.floor(T*17 + z.ph) % 3 ? 1 : .35); pvBolt(X, O.x, O.y - 1, cx, cy + 3, Math.floor(T*24) + 17, 1.1, al); pvBolt(X, O.x - 4, O.y, cx + 3, cy - 5, Math.floor(T*24) + 91, .7, al*.8); pvBolt(X, cx - 4, cy - 6, cx + 5, cy + 6, Math.floor(T*30) + 5, .5, al*.7); pvLight(X, cx, cy, 20, '120,170,255', al*.7); }
  if (k === 'fireT' && S.e.on > 0){ const a = S.e.ang; pvLight(X, O.x + Math.cos(a)*55, O.y - 19 + Math.sin(a)*55, 55, '255,130,50', .45); }
  if (S.flash > 0){ X.globalAlpha = S.flash*.5; X.fillStyle = k === 'zap' || k === 'zapT' ? '#cfe4ff' : '#fff4d8'; X.fillRect(-4, -4, PV_W + 8, PV_H + 8); X.globalAlpha = 1; }
  X.restore();
  // cartel
  X.fillStyle = 'rgba(10,12,15,.72)'; X.fillRect(0, 0, PV_W, 11); X.fillStyle = '#e8c547'; X.fillRect(0, 11, PV_W, 1); X.fillStyle = '#ece6d4'; X.font = 'bold 7px monospace'; X.textAlign = 'left'; X.fillText(tr(...(PV_LBL[k] || ['', ''])), 4, 8.5); }

// ---------- el Tano, con más detalle (curvas y sombreado en lugar de bloques) ----------
function drawTano(x, t, smile){ const br = Math.sin(t*2.4), by = br*1.1, cx = 48, hy = 21.5 + br*.7, hx = cx + Math.sin(t*.7)*.3;
  const P = (pts, col) => { x.fillStyle = col; x.beginPath(); x.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++){ const p = pts[i]; if (p.length === 4) x.quadraticCurveTo(p[0], p[1], p[2], p[3]); else x.lineTo(p[0], p[1]); } x.closePath(); x.fill(); };
  const E = (ex, ey, rx, ry, col, rot = 0) => { x.fillStyle = col; x.beginPath(); x.ellipse(ex, ey, Math.max(.01, rx), Math.max(.01, ry), rot, 0, 6.283); x.fill(); };
  const L = (pts, col, w) => { x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++){ const p = pts[i]; if (p.length === 4) x.quadraticCurveTo(p[0], p[1], p[2], p[3]); else x.lineTo(p[0], p[1]); } x.stroke(); };
  x.save();
  // camisa leñadora a cuadros
  const sy = 41 + by; P([[cx - 15, 60], [cx - 15.5, sy + 6], [cx - 15, sy + 2, cx - 9, sy], [cx + 9, sy], [cx + 15, sy + 2, cx + 15.5, sy + 6], [cx + 15, 60]], '#7a2620');
  x.save(); x.beginPath(); x.moveTo(cx - 15, 60); x.lineTo(cx - 15.5, sy + 6); x.quadraticCurveTo(cx - 15, sy + 2, cx - 9, sy); x.lineTo(cx + 9, sy); x.quadraticCurveTo(cx + 15, sy + 2, cx + 15.5, sy + 6); x.lineTo(cx + 15, 60); x.closePath(); x.clip();
  for (let i = -16; i < 17; i += 3.2){ x.fillStyle = 'rgba(30,8,6,.45)'; x.fillRect(cx + i, sy - 2, 1.3, 22); x.fillStyle = 'rgba(230,170,150,.12)'; x.fillRect(cx + i + 1.6, sy - 2, .4, 22); }
  for (let j = 0; j < 22; j += 3.2){ x.fillStyle = 'rgba(30,8,6,.4)'; x.fillRect(cx - 16, sy + j, 32, 1.3); x.fillStyle = 'rgba(230,170,150,.1)'; x.fillRect(cx - 16, sy + j + 1.6, 32, .4); }
  const sh = x.createLinearGradient(cx - 16, 0, cx + 16, 0); sh.addColorStop(0, 'rgba(0,0,0,.35)'); sh.addColorStop(.35, 'rgba(0,0,0,0)'); sh.addColorStop(.7, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,.4)'); x.fillStyle = sh; x.fillRect(cx - 16, sy - 2, 32, 22); x.restore();
  // delantal de lona
  P([[cx - 7.5, 60], [cx - 7.8, sy + 5], [cx - 5, sy + 3.2], [cx + 5, sy + 3.2], [cx + 7.8, sy + 5], [cx + 7.5, 60]], '#8c6a44');
  const ag = x.createLinearGradient(cx - 8, 0, cx + 8, 0); ag.addColorStop(0, 'rgba(0,0,0,.25)'); ag.addColorStop(.5, 'rgba(255,230,190,.08)'); ag.addColorStop(1, 'rgba(0,0,0,.3)'); x.fillStyle = ag; x.fillRect(cx - 8, sy + 3, 16, 20);
  L([[cx - 5, sy + 3.4], [cx - 7, sy + .2]], '#5e4428', .9); L([[cx + 5, sy + 3.4], [cx + 7, sy + .2]], '#5e4428', .9);
  E(cx + 3.6, sy + 11.5, 3, 2.3, '#7c5c38'); x.fillStyle = '#7c5c38'; x.fillRect(cx + .6, sy + 9.2, 6, 2.3); L([[cx + .6, sy + 9.2], [cx + 6.6, sy + 9.2]], '#a8865c', .35); L([[cx + 2, sy + 9.4], [cx + 2.6, sy + 6.6]], '#d8b040', .7); E(cx + 2.65, sy + 6.4, .35, .35, '#3a2a1a'); // bolsillo y lápiz
  for (let i = 0; i < 5; i++) E(cx - 5 + i*2.6, sy + 15 + Math.sin(i)*.4, .5, .2, 'rgba(60,40,20,.35)'); // manchas
  // cuello
  P([[cx - 3.6, sy + 1.5], [cx - 3.2, hy + 15], [cx + 3.2, hy + 15], [cx + 3.6, sy + 1.5], [cx, sy + 3.5, cx - 3.6, sy + 1.5]], '#c08e6c');
  x.fillStyle = 'rgba(80,40,20,.35)'; x.fillRect(cx - 3.3, hy + 15, 6.6, 2.2); L([[cx - 1.8, hy + 17.5], [cx - .6, sy + 1.6]], 'rgba(120,70,45,.45)', .3); L([[cx + 1.8, hy + 17.5], [cx + .6, sy + 1.6]], 'rgba(120,70,45,.45)', .3);
  P([[cx - 4.6, sy + .6], [cx, sy + 4], [cx - 1.5, sy + 4.6], [cx - 5.5, sy + 1.6]], '#8e2c24'); P([[cx + 4.6, sy + .6], [cx, sy + 4], [cx + 1.5, sy + 4.6], [cx + 5.5, sy + 1.6]], '#8e2c24'); // cuello de la camisa
  // orejas
  for (const s of [-1, 1]){ E(hx + s*7.4, hy + 9.6, 1.6, 2.6, '#c08868'); E(hx + s*7.5, hy + 9.6, .8, 1.6, '#9a6248'); }
  // cara con degradé de piel
  const fg = x.createRadialGradient(hx - 2, hy + 6, 1, hx, hy + 9, 10); fg.addColorStop(0, '#e6bc98'); fg.addColorStop(.6, '#cf9c78'); fg.addColorStop(1, '#a87052');
  x.fillStyle = fg; x.beginPath(); x.moveTo(hx - 7, hy + 6); x.quadraticCurveTo(hx - 7.4, hy - .6, hx, hy - .8); x.quadraticCurveTo(hx + 7.4, hy - .6, hx + 7, hy + 6); x.quadraticCurveTo(hx + 7.2, hy + 14, hx + 3.5, hy + 17); x.quadraticCurveTo(hx, hy + 18.6, hx - 3.5, hy + 17); x.quadraticCurveTo(hx - 7.2, hy + 14, hx - 7, hy + 6); x.fill();
  E(hx - 2, hy + 1.6, 3.5, 1.6, 'rgba(255,235,210,.28)'); // brillo de la pelada
  for (let i = 0; i < 3; i++) L([[hx - 4, hy + 3 + i*1.1], [hx, hy + 2.4 + i*1.1 - (smile ? .3 : 0), hx + 4, hy + 3 + i*1.1]], 'rgba(120,70,45,.38)', .28); // arrugas de la frente
  for (const s of [-1, 1]) E(hx + s*4.6, hy + 12.3, 2, 1.2, smile ? 'rgba(230,110,100,.42)' : 'rgba(210,110,95,.22)'); // cachetes
  // pelo blanco a los costados y algunos pelos arriba
  for (const s of [-1, 1]){ P([[hx + s*7.4, hy + 9], [hx + s*7.9, hy + 2.5, hx + s*5.6, hy + 1], [hx + s*6.4, hy + 4.2], [hx + s*6.6, hy + 8.4]], '#e8e4dc'); P([[hx + s*7.4, hy + 9], [hx + s*8.3, hy + 5.6], [hx + s*7.2, hy + 3.4], [hx + s*6.9, hy + 7]], '#c8c2b6');
    for (let i = 0; i < 4; i++) L([[hx + s*(5.6 + i*.5), hy + 1.6 + i*1.6], [hx + s*(7.6 + i*.2), hy + 3 + i*1.5]], '#f6f3ec', .25); }
  for (let i = 0; i < 4; i++) L([[hx - 2.5 + i*1.4, hy - .3], [hx - 1.5 + i*1.4, hy - 1.6 + Math.sin(t*1.3 + i)*.15, hx + .2 + i*1.4, hy - .4]], 'rgba(240,236,228,.8)', .22);
  // cejas tupidas
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) L([[hx + s*(1.6 + i*.75), hy + 5.6 - Math.sin(i/5*3)*.5 + (smile ? -.3 : 0)], [hx + s*(2.3 + i*.75), hy + 4.9 - Math.sin(i/5*3)*.6 + (smile ? -.3 : 0)]], i % 2 ? '#d8d4cc' : '#f2efe8', .45);
  // ojos (parpadeo y sonrisa entrecerrada)
  const blink = (t % 4.2) < .13;
  for (const s of [-1, 1]){ const ex = hx + s*3.3, ey = hy + 7.4;
    E(ex, ey + 1.3, 1.9, .7, 'rgba(110,60,40,.3)'); // ojeras
    if (blink){ L([[ex - 1.4, ey], [ex, ey + .5, ex + 1.4, ey]], '#5a3424', .4); }
    else if (smile){ L([[ex - 1.4, ey + .3], [ex, ey - .7, ex + 1.4, ey + .3]], '#3a2018', .5); E(ex, ey, .45, .25, '#2a1a12'); for (let i = 0; i < 3; i++) L([[ex + s*1.8, ey - .4 + i*.6], [ex + s*2.8, ey - .7 + i*.9]], 'rgba(120,70,45,.5)', .22); }
    else { E(ex, ey, 1.35, .8, '#f2ece2'); E(ex + .15, ey, .7, .7, '#5a3a22'); E(ex + .15, ey, .35, .35, '#140c08'); E(ex - .15, ey - .25, .2, .2, '#ffffff'); L([[ex - 1.5, ey - .4], [ex, ey - 1.2, ex + 1.5, ey - .4]], '#7a4a34', .4); } }
  // anteojos
  x.save(); for (const s of [-1, 1]){ const ex = hx + s*3.3, ey = hy + 7.5; x.fillStyle = 'rgba(180,215,235,.16)'; x.beginPath(); x.roundRect ? x.roundRect(ex - 2.4, ey - 1.8, 4.8, 3.5, 1.2) : x.rect(ex - 2.4, ey - 1.8, 4.8, 3.5); x.fill(); x.strokeStyle = '#2e2a28'; x.lineWidth = .45; x.stroke();
    L([[ex - 1.6, ey + 1.2], [ex + .4, ey - 1.4]], 'rgba(255,255,255,.35)', .3); L([[hx + s*5.7, hy + 6.8], [hx + s*7.3, hy + 7.6]], '#2e2a28', .4); } L([[hx - .9, hy + 7], [hx, hy + 6.4, hx + .9, hy + 7]], '#2e2a28', .45); x.restore();
  // nariz grande
  E(hx + .2, hy + 11.2, 1.9, 1.5, '#c98a6a'); E(hx - .4, hy + 10.6, .8, .6, 'rgba(255,225,200,.45)'); L([[hx - .3, hy + 8], [hx - .9, hy + 10.4]], 'rgba(120,70,45,.4)', .35); E(hx - .9, hy + 12.2, .45, .3, '#5a2e22'); E(hx + 1.2, hy + 12.2, .45, .3, '#5a2e22');
  for (const s of [-1, 1]) L([[hx + s*2.3, hy + 11.6], [hx + s*4, hy + 14.2, hx + s*3.6, hy + 16.3]], 'rgba(110,60,40,.4)', .35); // surcos
  // barba corta blanca y bigote tupido
  x.fillStyle = 'rgba(236,232,224,.85)'; x.beginPath(); x.moveTo(hx - 6.6, hy + 11); x.quadraticCurveTo(hx - 6.4, hy + 16, hx - 3.4, hy + 17.4); x.quadraticCurveTo(hx, hy + 19.4, hx + 3.4, hy + 17.4); x.quadraticCurveTo(hx + 6.4, hy + 16, hx + 6.6, hy + 11); x.quadraticCurveTo(hx + 4.5, hy + 15.4, hx, hy + 15.8); x.quadraticCurveTo(hx - 4.5, hy + 15.4, hx - 6.6, hy + 11); x.fill();
  for (let i = 0; i < 26; i++){ const a = i/26, px = hx - 6 + a*12, py = hy + 14.6 + Math.sin(a*Math.PI)*3 + ((i*7) % 3)*.4; E(px, py, .22, .22, i % 3 ? 'rgba(180,172,160,.6)' : 'rgba(255,255,255,.7)'); }
  if (smile){ x.fillStyle = '#5a2018'; x.beginPath(); x.moveTo(hx - 3.2, hy + 13.9); x.quadraticCurveTo(hx, hy + 17.2, hx + 3.2, hy + 13.9); x.closePath(); x.fill(); x.fillStyle = '#f2eee4'; x.beginPath(); x.moveTo(hx - 2.8, hy + 14); x.quadraticCurveTo(hx, hy + 15.3, hx + 2.8, hy + 14); x.closePath(); x.fill(); L([[hx - 1, hy + 14.2], [hx - 1, hy + 14.8]], 'rgba(120,110,100,.4)', .15); L([[hx + 1, hy + 14.2], [hx + 1, hy + 14.8]], 'rgba(120,110,100,.4)', .15); }
  else { L([[hx - 2.2, hy + 15], [hx, hy + 15.4, hx + 2.2, hy + 15]], '#7a3a2c', .5); E(hx, hy + 15.9, 1.4, .45, 'rgba(190,110,90,.6)'); }
  const mu = smile ? -.4 : 0; P([[hx, hy + 12.6 + mu], [hx - 2.6, hy + 12.2 + mu, hx - 4.8, hy + 13.4 + mu], [hx - 5.4, hy + 15.4 + mu], [hx - 3.4, hy + 14.6 + mu, hx, hy + 14.3 + mu], [hx + 3.4, hy + 14.6 + mu, hx + 5.4, hy + 15.4 + mu], [hx + 4.8, hy + 13.4 + mu], [hx + 2.6, hy + 12.2 + mu, hx, hy + 12.6 + mu]], '#e6e2da');
  for (let i = 0; i < 12; i++){ const a = (i/11 - .5)*2, px = hx + a*4.6; L([[px, hy + 12.9 + Math.abs(a)*.6 + mu], [px + a*.6, hy + 14.4 + Math.abs(a)*.9 + mu]], i % 2 ? '#c6c0b4' : '#fbf9f4', .3); }
  x.restore(); }
function drawTanoHands(x, t){ const br = Math.sin(t*2.4)*.25;
  const E = (ex, ey, rx, ry, col) => { x.fillStyle = col; x.beginPath(); x.ellipse(ex, ey, rx, ry, 0, 0, 6.283); x.fill(); };
  for (const [hx, fl] of [[34.5, 1], [57, -1]]){ x.fillStyle = '#7a2620'; x.beginPath(); x.ellipse(hx + fl*2.5, 56.6 + br, 3.6, 2, 0, 0, 6.283); x.fill(); x.fillStyle = 'rgba(30,8,6,.45)'; x.fillRect(hx + fl*2.5 - 3, 56 + br, 6, .6);
    E(hx, 58 + br, 3.4, 1.7, '#c89070'); E(hx - .6, 57.5 + br, 2.2, .8, 'rgba(255,225,200,.35)'); for (let i = 0; i < 4; i++) E(hx - fl*(2.2 - i*1.2) - fl*.6, 59.2 + br, .65, .5, '#b67c5c'); x.strokeStyle = 'rgba(120,70,45,.45)'; x.lineWidth = .2; for (let i = 0; i < 3; i++){ x.beginPath(); x.moveTo(hx - fl*(1.4 - i*1.2), 58.4 + br); x.lineTo(hx - fl*(1.2 - i*1.2), 59.4 + br); x.stroke(); } } }
