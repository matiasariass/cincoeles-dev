// ===================== DIBUJO DE LA PARTIDA Y HUD =====================
const CHC = {}, GUNC = {};
function charImg(id, b, blink){ if (blink === undefined) blink = typeof heroBlink === 'function' && heroBlink(id.length*.37); const cs = cosOf(id), k = id + JSON.stringify(cs) + b + (blink ? 'B' : ''); return CHC[k] || (CHC[k] = charSprite(id, cs, b, 1, false, blink)); }
function gunImg(kind, who, skin){ if (who === 'sydney') kind = 'sydney'; const t = skin !== undefined ? skin : (cosOf(who).arma && COSMETICS.some(c => c.id === cosOf(who).arma) ? cosOf(who).arma : null), k = kind + t + (GUN_HI ? 'H' : ''); return GUNC[k] || (GUNC[k] = gunSprite(kind, t, GUN_HI)); }

function drawBarricade(){ const k = R.wallHitT != null ? 1 - (now - R.wallHitT)/.35 : 0; if (k > 0 && k <= 1){ g.save(); g.translate(Math.sin(now*95)*2.2*k, Math.cos(now*71)*.6*k); drawBarricade0(); g.restore(); } else drawBarricade0(); } // vibra cada vez que recibe daño
function drawBarricade0(){ const full = R.fullWall, y0 = full ? 0 : R.lane[0] - 16, y1 = full ? BOT : R.lane[1] + 6, x = R.wallX, f = R.wall.hp/R.wall.max;
  if (R.map && !full && WALL_THEME[R.map.name]){ drawThemedWall(WALL_THEME[R.map.name], x, y0, y1, f); return; }
  drawErizos(x, y0, y1, f); }
// El Barrio: erizos de acero (vigas en cruz) unidos por un hilo de púas; con el daño se corta el alambre y se caen erizos
function drawErizos(X, y0, y1, f){ const since = now - R.wall.touch, sh = since < .12 ? (Math.random() < .5 ? -1 : 1) : 0; X += sh;
  const barb = (x, y) => { rect(x-1,y-1,1,1,'#7d838a'); rect(x+1,y+1,1,1,'#7d838a'); rect(x+1,y-1,1,1,'#d6dade'); rect(x-1,y+1,1,1,'#d6dade'); rect(x,y,1,1,'#f2f4f6'); };
  const cut = y => f < .66 && ((Math.floor(y/28) * 7) % 5) < (f < .33 ? 3 : 1) && (y % 28) > 14;
  for (let y = y0; y < y1; y++){ if (cut(y)) continue; const px = X + Math.round(Math.sin(y*.2)*2); rect(px, y, 1, 1, '#8c9399'); if (y % 9 === 4) barb(px, y); }
  for (let y = y0 + 12, i = 0; y < y1; y += 28, i++){ const down = f < .33 && i % 2 === 1, tilt = f < .66 && i % 3 === 2;
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(X-7, y+4, 16, 4);
    if (down){ for (let i2 = -6; i2 <= 6; i2++){ rect(X + i2, y + 2, 2, 2, '#2c3035'); rect(X + i2, y + 2, 1, 1, '#646b72'); } rect(X - 4, y - 2, 2, 5, '#2c3035'); continue; }
    const k = tilt ? .4 : .65;
    for (let i2 = -7; i2 <= 7; i2++){ const a = Math.round(i2*k); rect(X+i2, y+a, 2, 2, '#2c3035'); rect(X+i2, y-a, 2, 2, '#2c3035'); rect(X+i2, y+a, 1, 1, '#8b939b'); rect(X+i2, y-a, 1, 1, '#646b72'); }
    rect(X-1, y-1, 3, 3, '#1c1f22'); rect(X-7, y-5, 2, 1, '#8a4a2a'); rect(X+6, y+4, 2, 1, '#8a4a2a'); } }

// ---------- barricadas propias de cada mapa ----------
// vivero: tarimas, bolsas de tierra y macetas · desierto: chapas oxidadas y arena · puente: bloques de hormigón y conos
// subte: persianas metálicas, bancos y tachos · microcentro: vallas de contención, puertas y pilas de diarios
const WALL_THEME = {VIVERO:'vivero', DESIERTO:'d_tambores', PUENTE:'p_plaza', SUBTE:'subte', MICROCENTRO:'centro'};
const WALLS = {};
function wallSprite(theme, h, st){ const key = theme+'_'+h+'_'+st; if (WALLS[key]) return WALLS[key]; const c = cnv(30*4, (h + 8)*4), x = c.getContext('2d'); x.scale(4, 4);
  let a = 77 + st*13 + theme.length*101; const r = () => (a = (a*16807) % 2147483647)/2147483647;
  const R_ = (px,py,w,hh,col) => { x.fillStyle = col; x.fillRect(Math.round(px), Math.round(py), Math.round(w), Math.round(hh)); };
  const rr = (px,py,w,hh,rad,col) => { x.fillStyle = col; x.beginPath(); x.roundRect(px, py, w, hh, rad); x.fill(); };
  const SEG = {
    vivero:[
      (y) => { const sh = 26; for (let i=0;i<5;i++){ const px = 4 + i*4.4, br = st >= 1 && r() < .18*st; R_(px, y + (br ? 6 : 0), 3.4, sh - (br ? 6 : 0), i%2 ? '#9a7048' : '#a87a4e'); R_(px, y, 1, sh, '#c49a6a'); R_(px + 3, y, .6, sh, '#5a3e24'); }
        for (const yy of [3, sh - 6]){ R_(3, y + yy, 24, 4, '#7a5434'); R_(3, y + yy, 24, 1, '#a07a50'); R_(3, y + yy + 3, 24, 1, '#4a3420'); for (let i=0;i<5;i++) R_(5.5 + i*4.4, y + yy + 1.5, 1, 1, '#2a2a2a'); } return sh; },
      (y) => { for (let i=0;i<3;i++){ const by = y + i*7, o = i%2 ? 2 : -1; rr(3 + o, by + 1, 25, 8, 3, '#5e4a32'); rr(3 + o, by, 24, 7, 3, i%2 ? '#d8c49a' : '#cdb88c'); R_(5 + o, by + 1, 20, 1, 'rgba(255,255,240,0.45)'); R_(10 + o, by + 2, 9, 2.4, i === 1 ? '#3e8a3a' : '#a8402e');
          if (st >= 1 && i === 1) for (let k=0;k<5;k++) R_(27 + o + r()*2, by + 5 + k, 1, 1, '#5a3e26'); } return 23; },
      (y) => { for (let i=0;i<3;i++){ const py = y + i*6; for (const px of [4, 16]){ x.fillStyle = '#b8653c'; x.beginPath(); x.moveTo(px + 1.5, py); x.lineTo(px + 9.5, py); x.lineTo(px + 11, py + 6); x.lineTo(px, py + 6); x.fill(); R_(px - .5, py + 5, 12, 2, '#d8875a'); R_(px + 8, py + 1, 2, 4, '#8a4a2c'); if (st >= 1 && r() < .25*st){ R_(px + 4, py + 1, 1, 3, '#4a2414'); } } } return 20; } ],
    desierto:[
      (y) => { const sh = 30; for (let i=0;i<13;i++){ const px = 3 + i*2, ridge = i%2 === 0; R_(px, y, 2, sh, ridge ? '#a85a2e' : '#7a3e1e'); if (ridge) R_(px, y, 1, sh, '#c8784a'); }
        for (let k=0;k<14;k++) R_(3 + r()*24, y + r()*sh, 1 + r()*2, 1 + r()*2, ['#5a2a12','#c88a4a','#8a4a22'][k%3]); // óxido
        R_(3, y, 26, 1, '#d8905a'); for (const yy of [4, sh - 5]) for (let i=0;i<5;i++) R_(5 + i*5, y + yy, 1, 1, '#2a2a2a');
        if (st >= 1){ x.fillStyle = '#3a1a0a'; x.beginPath(); x.moveTo(20, y + 8); x.lineTo(26, y + 6); x.lineTo(24, y + 14); x.fill(); } if (st >= 2){ R_(10, y + 18, 6, 4, '#3a1a0a'); } return sh; },
      (y) => { R_(13, y, 4, 16, '#7a5434'); R_(13, y, 1, 16, '#a07a50'); R_(4, y + 5, 22, 3, '#8a6440'); R_(4, y + 5, 22, 1, '#b08a5a'); R_(6, y + 11, 18, 3, '#7a5434'); return 16; },
      (y) => { for (let i=0;i<2;i++){ const by = y + i*8, o = i ? 2 : 0; rr(3 + o, by + 1, 24, 8, 3, '#8a7448'); rr(3 + o, by, 23, 7, 3, '#d8c08a'); R_(5 + o, by + 1, 19, 1, 'rgba(255,250,220,0.5)'); for (let k=0;k<4;k++) R_(5 + o + k*6, by + 5, 1, 1, '#a08a5a'); } return 17; } ],
    puente:[
      (y) => { const bh = 15; x.fillStyle = '#5a5a60'; x.beginPath(); x.moveTo(3, y + bh); x.lineTo(27, y + bh); x.lineTo(23, y + 6); x.lineTo(20, y); x.lineTo(10, y); x.lineTo(7, y + 6); x.fill();
        x.fillStyle = '#8a8a90'; x.beginPath(); x.moveTo(4, y + bh - 1); x.lineTo(12, y + bh - 1); x.lineTo(10, y + 6); x.lineTo(11, y + 1); x.lineTo(10, y + 1); x.lineTo(8, y + 6); x.fill(); R_(10, y, 10, 1, '#a8a8ae');
        for (let i=0;i<4;i++) R_(9 + i*3.4, y + 8, 2, 3, i%2 ? '#d8d8d8' : '#c83a2a'); // franja reflectiva
        for (let k=0;k<8;k++) R_(5 + r()*20, y + 2 + r()*12, 1, 1, 'rgba(30,30,30,0.5)'); if (st >= 1){ R_(18, y + 3, 1, 5, '#2a2a2e'); R_(19, y + 7, 1, 4, '#2a2a2e'); } if (st >= 2) R_(22, y + bh - 5, 5, 5, '#2a2a30'); return bh + 1; },
      (y) => { x.fillStyle = '#e8601a'; x.beginPath(); x.moveTo(15, y); x.lineTo(19, y + 13); x.lineTo(11, y + 13); x.fill(); R_(12, y + 5, 6, 2, '#f0f0f0'); R_(9, y + 13, 12, 2, '#2a2a2a'); R_(16, y + 1, 1, 11, 'rgba(255,255,255,0.25)');
        R_(3, y + 9, 6, 6, '#6a6a70'); R_(21, y + 9, 6, 6, '#6a6a70'); return 16; } ],
    subte:[
      (y) => { const sh = 28; R_(3, y, 24, sh, '#7a7e86'); for (let yy=1; yy<sh; yy+=3){ R_(3, y + yy, 24, 1, '#a8acb4'); R_(3, y + yy + 1, 24, 1, '#5a5e66'); } R_(13, y + sh - 6, 4, 2, '#3a3a3e'); R_(3, y, 1, sh, '#c8ccd2');
        x.fillStyle = 'rgba(40,40,40,0.5)'; x.font = '700 5px monospace'; x.fillText('ZK', 6, y + 10); if (st >= 1){ R_(18, y + 6, 6, 1, '#2a2a2e'); R_(20, y + 7, 2, 6, '#2a2a2e'); } if (st >= 2) R_(6, y + 16, 8, 5, '#1a1a1e'); return sh; },
      (y) => { R_(4, y + 2, 22, 3, '#8a5a34'); R_(4, y + 6, 22, 3, '#9a6a3e'); R_(4, y + 2, 22, 1, '#b8885a'); R_(6, y + 9, 2, 6, '#3a3a3e'); R_(22, y + 9, 2, 6, '#3a3a3e'); R_(4, y + 14, 22, 1, '#2a2a2e'); return 16; },
      (y) => { rr(6, y, 18, 14, 2, '#2a6a4a'); R_(6, y + 2, 18, 1, '#3a8a62'); R_(6, y + 8, 18, 1, '#1e4e36'); R_(8, y + 3, 3, 9, '#3a8a62'); R_(5, y - 1, 20, 2, '#1e4e36'); return 15; } ],
    d_fardos:[ // fardos de pasto seco y rueda de carreta
      (y) => { const bh = 12; R_(3, y, 25, bh, '#c8a858'); R_(3, y, 25, 1, '#e8cc78'); R_(3, y + bh - 2, 25, 2, '#8a7034'); for (let k=0;k<30;k++) R_(3 + r()*24, y + 1 + r()*(bh - 2), 2, 1, ['#e0c070','#a88a40','#d8b860'][k%3]); R_(9, y, 1, bh, '#6a5a3a'); R_(21, y, 1, bh, '#6a5a3a'); if (st >= 1) for (let k=0;k<6;k++) R_(26 + r()*3, y + r()*bh, 2, 1, '#d8b860'); return bh + 1; },
      (y) => { const cx = 15, cy = y + 11; x.strokeStyle = '#6a4a2c'; x.lineWidth = 2.2; x.beginPath(); x.arc(cx, cy, 10, 0, 7); x.stroke(); x.lineWidth = 1.2; for (let k=0;k<8;k++){ const a = k*Math.PI/4; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a)*10, cy + Math.sin(a)*10); x.stroke(); } R_(cx - 2, cy - 2, 4, 4, '#4a3a2a'); x.strokeStyle = '#8a8a8a'; x.lineWidth = .8; x.beginPath(); x.arc(cx, cy, 11, 0, 7); x.stroke(); return 23; },
      (y) => { const bh = 12; R_(5, y, 22, bh, '#bca050'); R_(5, y, 22, 1, '#dcc070'); for (let k=0;k<24;k++) R_(5 + r()*21, y + 1 + r()*(bh - 2), 2, 1, ['#d8b860','#9a7e3a'][k%2]); R_(12, y, 1, bh, '#6a5a3a'); return bh + 1; } ],
    d_tranquera:[ // tranquera de estancia, postes y alambre de púas
      (y) => { const sh = 26; R_(3, y, 4, sh, '#6a4a2c'); R_(23, y, 4, sh, '#6a4a2c'); for (let k=0;k<5;k++) R_(3, y + 3 + k*5, 24, 2, k%2 ? '#9a7448' : '#8a6440'); x.strokeStyle = '#7a5634'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(5, y + sh - 2); x.lineTo(25, y + 2); x.stroke();
        R_(3, y, 24, 1, '#b08a5e'); if (st >= 1){ R_(14, y + 8, 6, 2, '#3a2a1a'); } return sh; },
      (y) => { R_(13, y, 4, 18, '#7a5634'); R_(13, y, 1, 18, '#9a7448'); x.strokeStyle = '#7a7a7a'; x.lineWidth = .6; for (const yy of [4, 9, 14]){ x.beginPath(); x.moveTo(1, y + yy); x.lineTo(29, y + yy + 1); x.stroke(); for (let k=3;k<29;k+=5){ R_(k, y + yy - 1, 1, 3, '#9a9a9a'); } } return 18; },
      (y) => { for (let i=0;i<2;i++){ const by = y + i*8, o = i ? 2 : 0; rr(3 + o, by + 1, 24, 8, 3, '#8a7448'); rr(3 + o, by, 23, 7, 3, '#d8c08a'); R_(5 + o, by + 1, 19, 1, 'rgba(255,250,220,0.5)'); } return 17; } ],
    d_tambores:[ // tambores de 200 litros apilados y tablones
      (y) => { for (const [px, col] of [[3, '#2a5a8a'], [16, '#a83a2a']]){ R_(px, y, 12, 16, col); R_(px, y, 2, 16, 'rgba(255,255,255,0.25)'); R_(px + 9, y, 3, 16, 'rgba(0,0,0,0.3)'); for (const yy of [0, 5, 10, 15]) R_(px, y + yy, 12, 1, 'rgba(0,0,0,0.35)'); for (let k=0;k<5;k++) R_(px + r()*11, y + r()*15, 2, 2, 'rgba(140,80,30,0.7)'); if (st >= 1){ R_(px + 2 + r()*6, y + 3 + r()*8, 3, 2, 'rgba(0,0,0,0.45)'); if (px === 16 || st >= 2){ R_(px + 4, y + 6, 3, 3, '#1a1a1a'); R_(px + 5, y + 9, 1, 7, '#1a1410'); } } } return 17; },
      (y) => { if (st >= 1){ x.save(); x.translate(15, y + 4); x.rotate(.12*st); R_(-13, -4, 27, 4, '#8a6440'); R_(-13, -4, 27, 1, '#b08a5e'); R_(-11, 1, 24, 3, '#7a5634'); x.restore(); } else { R_(2, y, 27, 4, '#8a6440'); R_(2, y, 27, 1, '#b08a5e'); R_(4, y + 5, 24, 3, '#7a5634'); } return 9; },
      (y) => { R_(8, y, 14, 16, '#d8a828'); R_(8, y, 2, 16, 'rgba(255,255,255,0.3)'); R_(19, y, 3, 16, 'rgba(0,0,0,0.3)'); for (const yy of [0, 5, 10, 15]) R_(8, y + yy, 14, 1, 'rgba(0,0,0,0.35)'); R_(11, y + 6, 8, 4, '#1a1a1a'); R_(12, y + 7, 6, 1, '#d8a828'); if (st >= 1){ R_(9, y + 11, 4, 2, 'rgba(0,0,0,0.45)'); R_(18, y + 2, 2, 3, 'rgba(0,0,0,0.4)'); } return 17; } ],
    d_pirca:[ // pirca de piedras encimadas con troncos de cardón
      (y) => { const sh = 24; for (let row=0; row<4; row++){ let px = 2 + (row%2)*4; while (px < 28){ const w = 5 + r()*5, hh = 5 + r()*2; x.fillStyle = ['#a8784e','#9a6a44','#b8885a','#8a5e3a'][(px|0)%4]; x.beginPath(); x.ellipse(px + w/2, y + row*6 + 3, w/2, hh/2, 0, 0, 7); x.fill();
          x.fillStyle = 'rgba(255,230,190,0.35)'; x.fillRect(px + 1, y + row*6 + 1, w*.5, 1); x.fillStyle = 'rgba(60,30,15,0.35)'; x.fillRect(px + 1, y + row*6 + 5, w - 2, 1); px += w + .5; } }
        if (st >= 1) R_(18, y + 2, 7, 6, 'rgba(60,30,15,0.6)'); return sh; },
      (y) => { for (let k=0;k<3;k++){ R_(3, y + k*5, 25, 4, '#a89070'); R_(3, y + k*5, 25, 1, '#c8b090'); for (let j=4;j<26;j+=4) R_(j, y + k*5 + 1, 1, 2, '#6a5a40'); } return 15; } ],
    p_vallas:[ // barreras plásticas de obra rellenas de agua, naranjas y blancas, con cartel de desvío
      (y) => { const bh = 14, col = Math.floor(y/33) % 2 ? '#e8601a' : '#f0f0ec'; x.fillStyle = col; x.beginPath(); x.moveTo(3, y + bh); x.lineTo(27, y + bh); x.lineTo(24, y + 5); x.lineTo(21, y); x.lineTo(9, y); x.lineTo(6, y + 5); x.fill();
        x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(9, y + 1, 4, bh - 3); x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(20, y + 2, 4, bh - 3); R_(11, y + 4, 8, 2, 'rgba(0,0,0,0.25)'); R_(13, y - 1, 4, 2, '#4a4a4a');
        if (st >= 1){ R_(16, y + 8, 4, 3, 'rgba(0,0,0,0.45)'); R_(18, y + 11, 1, 3, 'rgba(150,190,255,0.7)'); } return bh + 1; },
      (y) => { R_(4, y, 22, 11, '#f0f0ec'); R_(5, y + 1, 20, 9, '#e8601a'); x.fillStyle = '#f0f0ec'; x.font = '700 5px monospace'; x.fillText('DESVÍO', 6, y + 7); R_(8, y + 11, 2, 6, '#8a8a90'); R_(20, y + 11, 2, 6, '#8a8a90'); R_(6, y + 16, 18, 2, '#3a3a40'); return 18; } ],
    p_botes:[ // botes de remo dados vuelta, salvavidas y sogas
      (y) => { x.fillStyle = '#e8ecf0'; x.beginPath(); x.moveTo(3, y + 4); x.quadraticCurveTo(15, y - 3, 27, y + 4); x.lineTo(27, y + 22); x.quadraticCurveTo(15, y + 29, 3, y + 22); x.fill(); x.fillStyle = '#2a5a9a'; x.fillRect(3, y + 10, 24, 3);
        x.fillStyle = 'rgba(0,0,0,0.2)'; x.fillRect(20, y + 3, 6, 20); x.fillStyle = 'rgba(255,255,255,0.5)'; x.fillRect(6, y + 4, 2, 17); if (st >= 1){ R_(12, y + 15, 5, 4, '#3a3a40'); R_(13, y + 16, 3, 1, '#8a6a4a'); } return 27; },
      (y) => { x.strokeStyle = '#e8401a'; x.lineWidth = 3; x.beginPath(); x.arc(15, y + 8, 6, 0, 7); x.stroke(); x.strokeStyle = '#f0f0ec'; x.lineWidth = 3; for (let k=0;k<4;k++){ x.beginPath(); x.arc(15, y + 8, 6, k*Math.PI/2 + .3, k*Math.PI/2 + .7); x.stroke(); }
        x.strokeStyle = '#c8a870'; x.lineWidth = 1; x.beginPath(); x.moveTo(2, y + 16); x.quadraticCurveTo(15, y + 20, 28, y + 15); x.stroke(); return 19; } ],
    p_cajones:[ // cajones de madera del puerto, pallets y red de pesca
      (y) => { const bh = 18; R_(3, y, 24, bh, '#9a7048'); R_(3, y, 24, 2, '#c49a6a'); R_(3, y + bh - 2, 24, 2, '#5a3e24'); R_(3, y, 2, bh, '#6a4a2c'); R_(25, y, 2, bh, '#6a4a2c');
        x.strokeStyle = '#6a4a2c'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(5, y + 2); x.lineTo(25, y + bh - 2); x.stroke(); x.fillStyle = 'rgba(30,30,30,0.6)'; x.font = '700 4px monospace'; x.fillText('FRÁGIL', 6, y + 9);
        if (st >= 1){ R_(15, y + 4, 6, 3, '#2a1a10'); R_(17, y + 7, 2, 3, '#2a1a10'); } return bh + 1; },
      (y) => { for (let k=0;k<3;k++){ R_(2, y + k*4, 27, 2, '#a07a50'); R_(2, y + k*4, 27, 1, '#c49a6a'); } for (const px of [3, 14, 25]) R_(px, y, 3, 11, '#7a5634'); x.strokeStyle = 'rgba(60,90,70,0.8)'; x.lineWidth = .5; for (let k=0;k<6;k++){ x.beginPath(); x.moveTo(2 + k*5, y + 11); x.lineTo(5 + k*5, y + 16); x.lineTo(8 + k*5, y + 11); x.stroke(); } return 17; } ],
    p_plaza:[ // macetones de hormigón, bancos y bicis amarillas
      (y) => { R_(4, y + 6, 22, 12, '#8a8e96'); R_(4, y + 6, 22, 2, '#b0b4bc'); R_(4, y + 16, 22, 2, '#5a5e68'); for (let k=0;k<6;k++) R_(5 + r()*20, y + 8 + r()*8, 1, 1, 'rgba(40,40,50,0.35)');
        const leaves = st === 0 ? ['#2e6428','#3f8a3a','#244e1e'] : st === 1 ? ['#5a6a2a','#7a7a34','#3a5a24'] : ['#7a5a2a','#8a6a3a','#5a4220']; // la planta se marchita
        for (let k=0;k<(st === 2 ? 7 : 14);k++){ const a = r()*6.28, d = r()*8; x.fillStyle = leaves[k%3]; x.beginPath(); x.arc(15 + Math.cos(a)*d, y + 4 + Math.sin(a)*d*.5 + st, 2 + r()*2, 0, 7); x.fill(); }
        if (st >= 1){ x.strokeStyle = '#3a3e48'; x.lineWidth = .8; x.beginPath(); x.moveTo(17, y + 6); x.lineTo(19, y + 11); x.lineTo(17, y + 14); x.lineTo(20, y + 18); x.stroke(); R_(4, y + 17, 3, 2, '#6a4a2c'); }
        if (st >= 2){ x.clearRect(21, y + 6, 6, 6); R_(22, y + 18, 4, 2, '#8a8e96'); R_(2, y + 17, 5, 2, '#5a3e26'); } return 19; },
      (y) => { if (st >= 1){ x.save(); x.translate(15, y + 6); x.rotate(.1*st); R_(-12, -4, 24, 3, '#8a5a34'); if (st < 2) R_(-12, 0, 24, 3, '#9a6a3e'); else R_(-12, 0, 13, 3, '#9a6a3e'); R_(-12, -4, 24, 1, '#b8885a'); x.restore(); } else { R_(3, y + 2, 24, 3, '#8a5a34'); R_(3, y + 6, 24, 3, '#9a6a3e'); R_(3, y + 2, 24, 1, '#b8885a'); }
        R_(5, y + 9, 2, 6, '#2a2e36'); R_(23, y + 9 + st, 2, 6 - st*2, '#2a2e36'); return 16; },
      (y) => { x.strokeStyle = '#2a2a2a'; x.lineWidth = 1.2; x.beginPath(); x.arc(8, y + 10, 5, 0, 7); if (st >= 1){ x.stroke(); x.beginPath(); x.ellipse(22, y + 10, 5, 3.5, .5, 0, 7); } else x.arc(22, y + 10, 5, 0, 7); x.stroke(); x.strokeStyle = '#f0c020'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(8, y + 10); x.lineTo(14, y + 3); x.lineTo(22, y + 10); x.moveTo(14, y + 3); x.lineTo(14, y + 10); x.lineTo(8, y + 10); x.moveTo(12, y + 2); x.lineTo(16, y + 2); x.stroke(); R_(20, y + 1, 4, 2, '#2a2a2a'); return 16; } ],
    centro:[
      (y) => { const sh = 22; R_(3, y, 24, 2, '#8a929c'); R_(3, y + sh - 2, 24, 2, '#8a929c'); R_(3, y, 2, sh, '#6a727c'); R_(25, y, 2, sh, '#6a727c'); for (let i=0;i<6;i++) R_(7 + i*3.3, y + 2, 1, sh - 4, '#aab2bc');
        R_(3, y, 24, 1, '#c8d0d8'); R_(10, y + 7, 10, 5, '#d8d040'); R_(11, y + 8, 8, 1, '#2a2a2a'); R_(11, y + 10, 6, 1, '#2a2a2a'); if (st >= 1){ R_(14, y + 13, 1, 7, 'rgba(0,0,0,0)'); x.clearRect(14, y + 13, 3, 7); } return sh + 1; },
      (y) => { const sh = 24; R_(4, y, 22, sh, '#6a3e22'); R_(4, y, 22, 1, '#8a5a34'); R_(6, y + 2, 8, 9, '#5a321a'); R_(16, y + 2, 8, 9, '#5a321a'); R_(6, y + 13, 8, 9, '#5a321a'); R_(16, y + 13, 8, 9, '#5a321a'); R_(22, y + 12, 2, 2, '#d8b040');
        if (st >= 1){ R_(8, y + 4, 4, 1, '#2a1408'); R_(9, y + 5, 1, 4, '#2a1408'); } return sh; },
      (y) => { for (let i=0;i<3;i++){ const by = y + i*5, o = i%2 ? 2 : 0; R_(4 + o, by, 22, 5, '#d8d4c4'); R_(4 + o, by, 22, 1, '#f0ece0'); R_(4 + o, by + 2, 22, 1, '#a8a498'); R_(14 + o, by, 1, 5, '#8a4a2a'); } return 16; } ]
  }[theme];
  let y = 0, seg = 0;
  while (y < h){ const gone = st === 2 && seg > 0 && (seg === 2 || seg === 4 || r() < .2), fn = SEG[seg % SEG.length];
    if (gone){ x.save(); x.globalAlpha = 0; const dh = fn(y); x.restore(); R_(6, y + 2, 18, 3, 'rgba(0,0,0,0.35)'); R_(9, y + dh - 4, 4, 2, '#7a6a5a'); R_(18, y + dh - 6, 3, 2, '#5a5a5a'); y += dh; }
    else y += fn(y);
    seg++; }
  if (theme === 'vivero'){ x.strokeStyle = 'rgba(200,205,200,0.55)'; x.lineWidth = .5; for (let yy=-30; yy<h; yy+=4){ x.beginPath(); x.moveTo(1, yy); x.lineTo(29, yy + 14); x.stroke(); x.beginPath(); x.moveTo(29, yy); x.lineTo(1, yy + 14); x.stroke(); } }
  if (theme === 'desierto' || theme === 'd_tranquera'){ x.strokeStyle = '#6a6a6a'; x.lineWidth = .6; x.beginPath(); for (let px=1; px<29; px+=2) x.lineTo(px, (px%4 ? 1 : 3)); x.stroke(); for (let px=3; px<29; px+=6){ R_(px, 0, 1, 4, '#8a8a8a'); } }
  if (theme === 'vivero' || theme === 'desierto' || theme === 'centro' || theme === 'd_tranquera'){ const pc = theme === 'desierto' ? '#6a4a2a' : '#5a5e62'; R_(1, 0, 1, h, pc); R_(28, 0, 1, h, pc); }
  WALLS[key] = c; return c; }
function drawThemedWall(theme, x, y0, y1, f){ const st = f > .66 ? 0 : f > .33 ? 1 : 2, since = now - R.wall.touch, sh = since < .12 ? (Math.random() < .5 ? -1 : 1) : 0, h = Math.round(y1 - y0);
  g.fillStyle = 'rgba(0,0,0,0.25)'; g.fillRect(x - 13, y1 - 2, 30, 4); g.fillRect(x + 15, y0 + 4, 3, h - 2);
  if (theme === 'desierto' || theme.startsWith('d_')){ g.fillStyle = '#d8b070'; g.beginPath(); g.ellipse(x + 2, y1, 18, 4, 0, 0, 7); g.fill(); } // médano al pie
  if (theme === 'd_tambores' && st >= 1){ g.fillStyle = 'rgba(30,22,16,0.55)'; g.beginPath(); g.ellipse(x + 10, y1 + 1, 6 + st*5, 2 + st, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(120,140,200,0.25)'; g.fillRect(x + 6, y1, 4, 1); }
  g.drawImage(wallSprite(theme, h, st), Math.round(x - 15 + sh), Math.round(y0), 30, h + 8);
  if (theme === 'p_plaza' && st >= 1){ g.fillStyle = 'rgba(70,50,30,0.6)'; g.beginPath(); g.ellipse(x + 8, y1 + 1, 5 + st*4, 1.5 + st, 0, 0, 7); g.fill(); } // tierra desparramada
  if (theme === 'p_plaza' && st >= 2){ const fx = x + 18, fy = y1 - 3; g.strokeStyle = '#2a2a2a'; g.lineWidth = 1; g.beginPath(); g.ellipse(fx + 3, fy, 4, 1.6, 0, 0, 7); g.ellipse(fx + 13, fy + 1, 4, 1.6, 0, 0, 7); g.stroke(); g.strokeStyle = '#f0c020'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(fx + 3, fy); g.lineTo(fx + 8, fy - 2); g.lineTo(fx + 13, fy + 1); g.stroke(); } // bici tirada
  if (theme === 'd_tambores' && st >= 2){ const fx = x + 16, fy = y1 - 6; rect(fx, fy, 16, 9, '#a83a2a'); rect(fx, fy, 16, 2, 'rgba(255,255,255,0.25)'); rect(fx, fy + 7, 16, 2, 'rgba(0,0,0,0.3)'); for (const k of [0, 5, 10, 15]) rect(fx + k, fy, 1, 9, 'rgba(0,0,0,0.35)'); rect(fx + 15, fy + 1, 3, 7, '#7a2a1e'); rect(fx + 16, fy + 3, 1, 3, '#1a1a1a'); }
  if (st >= 1){ const deb = {p_vallas:['#e8601a','#f0f0ec'], p_botes:['#e8ecf0','#2a5a9a'], p_cajones:['#9a7048','#5a3e24'], p_plaza:['#8a8e96','#3f8a3a'], vivero:['#b8653c','#cdb88c'], desierto:['#a85a2e','#d8c08a'], d_fardos:['#d8b860','#6a4a2c'], d_tranquera:['#8a6440','#d8c08a'], d_tambores:['#a83a2a','#2a5a8a'], d_pirca:['#a8784e','#8a5e3a'], puente:['#8a8a90','#5a5a60'], subte:['#7a7e86','#2a6a4a'], centro:['#8a929c','#d8d4c4']}[theme];
    for (let i=0;i<st*4;i++) rect(x - 12 + ((i*37) % 30), y1 + 1 - (i % 3), 2, 1, deb[i%2]); }
 }

const TRAD = {mina:195*PX, molotov:120*PX, descarga:110*PX, barril:165*PX};
function flames(x, y, r, n){ for (let i=0;i<n;i++){ const a = rnd(0, 6.28), d = Math.sqrt(Math.random())*r; rect(x + Math.cos(a)*d, y + Math.sin(a)*d*.6 - rnd(0,3), 2, rnd(2,4), i%3 ? C.amber : '#ff5a2a'); } }

// ---------- efectos visuales nuevos ----------
// rayo quebrado con brillo: se vuelve a quebrar en cada cuadro para que chisporrotee
function boltPath(x1, y1, x2, y2, jag, segs){ const pts = [[x1, y1]], dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, nx = -dy/len, ny = dx/len;
  for (let i=1;i<segs;i++){ const t = i/segs, o = (Math.random()*2 - 1)*jag*(1 - Math.abs(t - .5)); pts.push([x1 + dx*t + nx*o, y1 + dy*t + ny*o]); } pts.push([x2, y2]); return pts; }
function strokePts(pts, col, w){ g.strokeStyle = col; g.lineWidth = w; g.lineJoin = 'miter'; g.beginPath(); pts.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.stroke(); }
function drawBolt(p, a){ const len = Math.hypot(p.x2 - p.x, p.y2 - p.y), segs = Math.max(4, Math.round(len/6)), pts = boltPath(p.x, p.y, p.x2, p.y2, Math.min(8, 2 + len*.12), segs);
  g.globalAlpha = a*.35; strokePts(pts, p.glow, 4); g.globalAlpha = a*.8; strokePts(pts, p.glow, 2); g.globalAlpha = a; strokePts(pts, p.col, 1);
  if (Math.random() < .6){ const k = 1 + Math.floor(Math.random()*(pts.length - 2)), [bx, by] = pts[k]; strokePts(boltPath(bx, by, bx + rnd(-7, 7), by + rnd(-7, 7), 2, 3), p.glow, 1); } }
function drawStrike(p, a){ const segs = Math.max(8, Math.round((p.y2 - p.y)/7)), pts = boltPath(p.x, p.y, p.x2, p.y2, 7, segs), w = p.w || 1;
  g.globalAlpha = a*.25; strokePts(pts, p.glow, 6*w); g.globalAlpha = a*.7; strokePts(pts, p.glow, 2.5*w); g.globalAlpha = a; strokePts(pts, p.col, 1*w);
  if (p.branches) for (let b=0;b<3;b++){ const k = 2 + Math.floor(Math.random()*(pts.length - 4)), [bx, by] = pts[k], br = boltPath(bx, by, bx + rnd(-26, 26), by + rnd(14, 34), 4, 5); g.globalAlpha = a*.6; strokePts(br, p.glow, 1.5); g.globalAlpha = a; strokePts(br, p.col, .7); }
  g.globalAlpha = a*.6; g.fillStyle = p.glow; g.beginPath(); g.ellipse(p.x2, p.y2 + 2, 8*w, 3*w, 0, 0, 7); g.fill(); g.globalAlpha = a; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(p.x2, p.y2 + 1, 3*w, 1.5*w, 0, 0, 7); g.fill(); }
function drawBoom(p){ const k = 1 - p.t/p.l, r = p.r; // 0 → 1
  if (k < .18){ g.globalAlpha = 1 - k/.18; g.fillStyle = '#fffbe0'; g.beginPath(); g.arc(p.x, p.y, r*.5 + k*r*2, 0, 7); g.fill(); }
  const fr = r*(.35 + k*.75), gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, fr); gr.addColorStop(0, `rgba(255,250,200,${1 - k})`); gr.addColorStop(.35, `rgba(255,190,70,${.95*(1 - k)})`); gr.addColorStop(.7, `rgba(240,90,30,${.8*(1 - k)})`); gr.addColorStop(1, 'rgba(120,30,10,0)');
  g.globalAlpha = 1; g.fillStyle = gr; g.beginPath(); g.arc(p.x, p.y, fr, 0, 7); g.fill();
  for (let i=0;i<7;i++){ const an = p.seed + i*.9, d = fr*(.5 + .4*Math.sin(p.seed + i)); g.globalAlpha = .8*(1 - k); g.fillStyle = i%2 ? '#ff8a2a' : '#ffd27a'; g.beginPath(); g.arc(p.x + Math.cos(an)*d, p.y + Math.sin(an)*d*.8, fr*.3, 0, 7); g.fill(); }
  g.globalAlpha = Math.max(0, .9 - k*1.2); g.strokeStyle = '#fff2c0'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(p.x, p.y + 2, r*(.4 + k*1.1), r*(.4 + k*1.1)*.45, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }
function drawSmoke(p){ const k = 1 - p.t/p.l; g.globalAlpha = .45*(1 - k); g.fillStyle = k < .3 ? '#6a6058' : '#4a4a4e'; g.beginPath(); g.arc(p.x, p.y, p.r*(1 + k*1.4), 0, 7); g.fill(); g.globalAlpha = 1; }
function drawSpark(p, a){ g.globalAlpha = a; g.strokeStyle = p.col; g.lineWidth = 1; for (let i=0;i<6;i++){ const an = i*1.047 + now*9, d = 2 + (1 - a)*5; g.beginPath(); g.moveTo(p.x + Math.cos(an)*1.5, p.y + Math.sin(an)*1.5); g.lineTo(p.x + Math.cos(an)*d, p.y + Math.sin(an)*d); g.stroke(); } rect(p.x - 1, p.y - 1, 2, 2, '#fff'); g.globalAlpha = 1; }
function drawRicochet(p, a){ g.globalAlpha = a; g.strokeStyle = '#ffe9a0'; g.lineWidth = 1; g.beginPath(); g.moveTo(p.x - Math.cos(p.a1)*9, p.y - Math.sin(p.a1)*9); g.lineTo(p.x, p.y); g.lineTo(p.x + Math.cos(p.a2)*12, p.y + Math.sin(p.a2)*12); g.stroke();
  g.strokeStyle = '#ffffff'; g.beginPath(); g.arc(p.x, p.y, 2 + (1 - a)*5, 0, 7); g.stroke(); g.globalAlpha = 1; }
// copo de nieve de 7x7, para lentos (escarcha) y congelados (congelar)
function snowflake(x, y, col){ x = Math.round(x); y = Math.round(y); for (let i=-3;i<=3;i++){ rect(x + i, y, 1, 1, col); rect(x, y + i, 1, 1, col); if (Math.abs(i) < 3){ rect(x + i, y + i, 1, 1, col); rect(x + i, y - i, 1, 1, col); } }
  for (const [a, b] of [[-3,-1],[-3,1],[3,-1],[3,1],[-1,-3],[1,-3],[-1,3],[1,3]]) rect(x + a, y + b, 1, 1, col); rect(x, y, 1, 1, '#ffffff'); }
const ICEC = new Map(); function iceImg(img){ let c = ICEC.get(img); if (!c){ c = cnv(img.width, img.height); const x = c.getContext('2d'); x.drawImage(img, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(80,170,255,0.55)'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = 'rgba(255,255,255,0.18)'; x.fillRect(0, 0, c.width, 2); ICEC.set(img, c); } return c; }
// fuego más real para la Ceniza: lenguas con núcleo amarillo, humo y brasas
function realFire(x, y, r, life){ const t = now, n = 5;
  g.globalAlpha = .35; const gl = g.createRadialGradient(x, y, 0, x, y, r*1.6); gl.addColorStop(0, 'rgba(255,140,40,0.8)'); gl.addColorStop(1, 'rgba(255,80,20,0)'); g.fillStyle = gl; g.beginPath(); g.ellipse(x, y, r*1.6, r*.8, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  rect(x - r*.7, y - 1, r*1.4, 2, '#2a1810'); for (let i=0;i<3;i++) rect(x - r*.6 + i*r*.5, y - 1, 2, 1, Math.sin(t*20 + i) > 0 ? '#ff6a1a' : '#ffb547');
  for (let i=0;i<n;i++){ const fx = x - r*.6 + i*(r*1.2/(n - 1)), fh = (6 + 4*Math.sin(t*9 + i*2.1) + 2*Math.sin(t*23 + i))*Math.min(1, life*1.2), fw = 2.6 + (i%2);
    g.fillStyle = '#c82a10'; g.beginPath(); g.moveTo(fx - fw, y); g.quadraticCurveTo(fx - fw*.6, y - fh*.6, fx + Math.sin(t*7 + i)*1.5, y - fh); g.quadraticCurveTo(fx + fw*.6, y - fh*.6, fx + fw, y); g.fill();
    g.fillStyle = '#ff8a1a'; g.beginPath(); g.moveTo(fx - fw*.65, y); g.quadraticCurveTo(fx - fw*.4, y - fh*.45, fx + Math.sin(t*7 + i)*1.1, y - fh*.75); g.quadraticCurveTo(fx + fw*.4, y - fh*.45, fx + fw*.65, y); g.fill();
    g.fillStyle = '#ffe27a'; g.beginPath(); g.moveTo(fx - fw*.3, y); g.quadraticCurveTo(fx, y - fh*.35, fx + Math.sin(t*7 + i)*.6, y - fh*.45); g.quadraticCurveTo(fx + fw*.25, y - fh*.2, fx + fw*.3, y); g.fill(); }
  for (let i=0;i<3;i++){ const ph = (t*.9 + i*.33) % 1; g.globalAlpha = .35*(1 - ph); g.fillStyle = '#4a4440'; g.beginPath(); g.arc(x + Math.sin(t + i)*3, y - 10 - ph*14, 2 + ph*3, 0, 7); g.fill(); }
  g.globalAlpha = 1; for (let i=0;i<3;i++){ const ph = (t*1.6 + i*.37) % 1; rect(x + Math.sin(i*4 + t*3)*r*.6, y - 4 - ph*16, 1, 1, ph < .5 ? '#ffe27a' : '#ff6a1a'); } }
// misil y cohete con forma, aletas, fuego y humo
function drawMissile(p, big){ const a = p.lx != null ? Math.atan2(p.cy - p.ly, p.cx - p.lx) : Math.atan2(p.ty - p.y, p.tx - p.x), s = big ? 1.5 : 1; g.save(); g.translate(p.cx, p.cy); g.rotate(a); g.scale(s, s);
  const fl = 3 + Math.random()*3; g.fillStyle = '#ffd27a'; g.beginPath(); g.moveTo(-5, -1.2); g.lineTo(-5 - fl, 0); g.lineTo(-5, 1.2); g.fill(); g.fillStyle = '#ff6a1a'; g.beginPath(); g.moveTo(-5, -.7); g.lineTo(-5 - fl*.6, 0); g.lineTo(-5, .7); g.fill();
  rect(-5, -1.5, 8, 3, big ? '#5a6a3a' : '#e8e8ec'); rect(-5, -1.5, 8, 1, big ? '#7a8a4a' : '#ffffff'); rect(-5, .5, 8, 1, big ? '#3a4a28' : '#a8acb4');
  g.fillStyle = '#d83a2a'; g.beginPath(); g.moveTo(3, -1.5); g.lineTo(6, 0); g.lineTo(3, 1.5); g.fill(); rect(-1, -1.5, 1, 3, big ? '#e8c040' : '#d83a2a');
  g.fillStyle = big ? '#3a4a28' : '#6a6e78'; g.beginPath(); g.moveTo(-5, -1.5); g.lineTo(-6.5, -3.5); g.lineTo(-3, -1.5); g.fill(); g.beginPath(); g.moveTo(-5, 1.5); g.lineTo(-6.5, 3.5); g.lineTo(-3, 1.5); g.fill(); g.restore(); }
// trampa de cadáver: cuerpo tirado con cartuchos atados y una luz que titila
function drawCorpseTrap(tr){ const x = Math.round(tr.x), y = Math.round(tr.y), bl = Math.sin(now*8) > 0;
  g.globalAlpha = .55 + .25*Math.sin(now*6); g.strokeStyle = '#ff3a2a'; g.lineWidth = 1; g.beginPath(); g.ellipse(x, y + 1, 11, 4, 0, 0, 7); g.stroke(); g.globalAlpha = 1;
  rect(x - 8, y - 3, 14, 5, '#3e5a2c'); rect(x - 8, y - 3, 14, 1, '#5a7a3e'); rect(x + 5, y - 4, 4, 5, '#4a6a34'); rect(x + 6, y - 3, 1, 1, '#e0402a'); rect(x - 10, y - 1, 3, 2, '#3e5a2c');
  for (let i=0;i<3;i++){ rect(x - 5 + i*3, y - 6, 2, 5, '#c83a2a'); rect(x - 5 + i*3, y - 6, 2, 1, '#ff6a4a'); } rect(x - 6, y - 4, 10, 1, '#2a2a2a');
  rect(x - 1, y - 9, 1, 3, '#888'); rect(x - 2, y - 10, 3, 2, bl ? '#ff2a1a' : '#5a1410'); if (bl){ g.globalAlpha = .4; g.fillStyle = '#ff2a1a'; g.beginPath(); g.arc(x - .5, y - 9, 4, 0, 7); g.fill(); g.globalAlpha = 1; } }
// carta en miniatura (8x19): marco y fondo según la rareza, la abreviatura en vertical y los niveles abajo
const MINI = {comun:['#4a4c44','#22251f','#3a3e34'], poco:['#3f7a36','#1a2618','#2f5a2a'], raro:['#2f7aa8','#132632','#22506a'], legendario:['#e0b838','#2a240e','#8a7420']}; const MINI0 = JSON.parse(JSON.stringify(MINI)); if (typeof applyLangData === 'function') applyLangData();
function miniCard(id, n, x, y, hot){ const a = AUGS[id], [ed, bg, ln] = MINI[a.rar] || MINI.comun;
  rect(x, y, 8, 19, hot ? '#ffffff' : a.risk ? '#c83a2a' : ed); rect(x + 1, y + 1, 6, 17, bg);
  g.save(); g.beginPath(); g.rect(x + 1, y + 1, 6, 17); g.clip(); g.strokeStyle = ln; g.lineWidth = a.rar === 'legendario' ? 1.4 : .8; g.beginPath(); g.moveTo(x + 7, y + 2); g.lineTo(x + 1, y + 12); g.moveTo(x + 7, y + 9); g.lineTo(x + 3, y + 18); g.stroke(); g.restore();
  const sh = [...a.short].slice(0, 3); sh.forEach((c, k) => txt(c, x + 4, y + 3.6 + k*4, a.rar === 'legendario' ? '#fff2b0' : '#e8dcae', 4.6, 'center', true));
  for (let k=0; k<Math.min(3, n); k++) rect(x + 1.5 + k*1.7, y + 16.2, 1, 1, '#e8c547'); }

// ---------- íconos de sinergia: uno por elemento o personaje, dibujados en un cuadro de 12x12 ----------
function synIcon(c, k, x, y, s, al = 1){ const u = s/12; c.save(); c.translate(x, y); c.scale(u, u); c.globalAlpha *= al; const P = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath(); c.fill(); }, E = (cx, cy, rx, ry, col) => { c.fillStyle = col; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 7); c.fill(); }, Rc = (a, b, w, h, col) => { c.fillStyle = col; c.fillRect(a, b, w, h); };
  if (k === 'fuego'){ c.fillStyle = '#ff5a1a'; c.beginPath(); c.moveTo(6, .5); c.quadraticCurveTo(11.5, 5.5, 9.6, 9.4); c.quadraticCurveTo(6, 12.4, 2.4, 9.4); c.quadraticCurveTo(.8, 6, 4, 4.2); c.quadraticCurveTo(4.6, 6.2, 6, .5); c.fill(); E(6, 8.6, 2, 2.6, '#ffd040'); E(6, 9.4, 1, 1.3, '#fff6c0'); }
  else if (k === 'hielo'){ c.strokeStyle = '#9ae4ff'; c.lineWidth = 1.3; c.lineCap = 'round'; for (let i = 0; i < 3; i++){ const a = i*Math.PI/3 + Math.PI/2; c.beginPath(); c.moveTo(6 - Math.cos(a)*5, 6 - Math.sin(a)*5); c.lineTo(6 + Math.cos(a)*5, 6 + Math.sin(a)*5); c.stroke(); for (const sg of [-1, 1]){ const bx = 6 + Math.cos(a)*3.4*sg, by = 6 + Math.sin(a)*3.4*sg; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + Math.cos(a + 2.4*sg)*1.6, by + Math.sin(a + 2.4*sg)*1.6); c.moveTo(bx, by); c.lineTo(bx + Math.cos(a - 2.4*sg)*1.6, by + Math.sin(a - 2.4*sg)*1.6); c.stroke(); } } E(6, 6, 1.1, 1.1, '#ffffff'); }
  else if (k === 'elec'){ P([[7.5, .5],[2, 7],[5.6, 7],[4.2, 11.5],[10, 4.6],[6.4, 4.6]], '#ffe14a'); P([[7.5, .5],[5.4, 4.6],[6.4, 4.6]], '#fff8c8'); }
  else if (k === 'expl'){ E(5.4, 7.2, 4.2, 4.2, '#2a2a30'); E(4.2, 6, 1.3, 1.3, '#5a5a66'); Rc(7.2, 2.4, 2, 2, '#4a4a54'); c.strokeStyle = '#c8a060'; c.lineWidth = .9; c.beginPath(); c.moveTo(8.4, 2.6); c.quadraticCurveTo(9.6, .8, 10.6, 1.6); c.stroke(); P([[10.6, -.2],[11.2, 1.2],[12.4, 1.6],[11.2, 2.1],[10.6, 3.4],[10, 2.1],[8.8, 1.6],[10, 1.2]], '#ffd040'); }
  else if (k === 'prec'){ c.strokeStyle = '#f4f4f4'; c.lineWidth = 1.1; c.beginPath(); c.arc(6, 6, 4.2, 0, 7); c.stroke(); for (const [a, b, cc, d] of [[6, 0, 6, 3.4],[6, 8.6, 6, 12],[0, 6, 3.4, 6],[8.6, 6, 12, 6]]){ c.beginPath(); c.moveTo(a, b); c.lineTo(cc, d); c.stroke(); } E(6, 6, 1.1, 1.1, '#ff4a4a'); }
  else if (k === 'ritmo'){ Rc(7.4, 1.2, 1.3, 7.6, '#c88aff'); Rc(3.2, 2.6, 1.3, 7.6, '#c88aff'); P([[3.2, 1.6],[8.7, .2],[8.7, 2.4],[3.2, 3.8]], '#c88aff'); E(2.6, 10, 2, 1.5, '#c88aff'); E(6.8, 8.8, 2, 1.5, '#c88aff'); E(2.2, 9.6, .6, .4, '#f0dcff'); }
  else if (k === 'rober'){ c.save(); c.translate(6, 6.6); c.rotate(-.5); Rc(-2.2, -4.2, 4.4, 8.6, '#c8282a'); Rc(-2.2, -4.2, 1.3, 8.6, '#e85a4a'); Rc(-2.2, -1, 4.4, 1, '#2a1a10'); Rc(-2.2, 1.6, 4.4, 1, '#2a1a10'); c.restore(); c.strokeStyle = '#c8a060'; c.lineWidth = .9; c.beginPath(); c.moveTo(7.6, 2.2); c.quadraticCurveTo(9, .4, 10.4, 1); c.stroke(); E(10.6, 1, 1.3, 1.3, '#ffd040'); E(10.6, 1, .6, .6, '#ffffff'); }
  else if (k === 'sydney'){ const st = []; for (let i = 0; i < 10; i++){ const a = -Math.PI/2 + i*Math.PI/5, rr = i % 2 ? 2.4 : 5.6; st.push([6 + Math.cos(a)*rr, 6.4 + Math.sin(a)*rr]); } P(st, '#ff7ac8'); E(6, 6.4, 1.6, 1.6, '#ffd0ec'); for (let i = 0; i < 5; i++){ const a = -Math.PI/2 + i*Math.PI*2/5; E(6 + Math.cos(a)*5.6, 6.4 + Math.sin(a)*5.6, .7, .7, '#ffffff'); } }
  else if (k === 'bombero'){ for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++){ const bx = q*4 - (r % 2 ? 2 : 0), by = 1.6 + r*2.6; Rc(Math.max(0, bx) + .3, by, Math.min(3.4, 3.4 + Math.min(0, bx)), 2.2, r % 2 ? '#c87a2a' : '#e8a040'); } Rc(0, 1, 12, .6, '#f4d090'); }
  else if (k === 'guerrillero'){ E(6, 7.4, 3.8, 4.2, '#6a8a3a'); for (let i = 0; i < 3; i++) Rc(2.4, 5.4 + i*1.6, 7.2, .5, '#3a5020'); Rc(4.6, 1.6, 2.8, 2, '#5a5e66'); Rc(7.2, 1.2, 3, 1, '#8a8e96'); c.strokeStyle = '#c8ccd4'; c.lineWidth = .8; c.beginPath(); c.arc(4.2, 2.4, 1.4, 0, 7); c.stroke(); E(4.6, 6, 1, 1.2, '#9ac84a'); }
  else if (k === 'doc'){ E(6, 6, 5.6, 5.6, '#f4f4f0'); Rc(4.6, 2.2, 2.8, 7.6, '#e0303a'); Rc(2.2, 4.6, 7.6, 2.8, '#e0303a'); c.strokeStyle = '#4ad0c8'; c.lineWidth = .9; c.beginPath(); c.arc(6, 6, 5.6, 0, 7); c.stroke(); }
  c.restore(); }
const SYNURL = {}; function synIconURL(k){ if (SYNURL[k]) return SYNURL[k]; const cv = document.createElement('canvas'); cv.width = cv.height = 36; synIcon(cv.getContext('2d'), k, 2, 2, 32); return SYNURL[k] = cv.toDataURL(); }
// animación de las cartas "cargadas" en el HUD: cada sinergia brilla según lo que es (fuego que lame, escarcha que trepa, chispas, mira que fija, pulso de ritmo...)
const SFX_H = (a, b) => { let h = (a*374761393 + b*668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0)/4294967296; };
function synAura(x, y, c, a, d = 1){ g.globalAlpha = a; rect(x - d, y - d, 8 + d*2, 1, c); rect(x - d, y + 18 + d, 8 + d*2, 1, c); rect(x - d, y - d, 1, 19 + d*2, c); rect(x + 7 + d, y - d, 1, 19 + d*2, c); g.globalAlpha = 1; }
function synFx(k, x, y, i){ const col = SYN[k].col, t = now + i*.41, H = SFX_H, px = (a, b, c, al = 1) => { g.globalAlpha = al; rect(a, b, 1, 1, c); g.globalAlpha = 1; };
  if (k === 'fuego'){ // llamas que lamen el borde de arriba, calor abajo y brasas que suben
    synAura(x, y, '#ff6a1a', .55 + .25*Math.sin(t*11)); g.globalAlpha = .22 + .08*Math.sin(t*7); rect(x + 1, y + 12, 6, 6, '#ff8a2a'); g.globalAlpha = 1;
    for (let f = 0; f < 4; f++){ const fx = x + f*2, hgt = 2 + Math.round(2.5*(.5 + .5*Math.sin(t*14 + f*1.9)) + H(Math.floor(t*12), f + i*5)*1.5); for (let k2 = 0; k2 < hgt; k2++) px(fx + (k2 > 1 ? Math.round(Math.sin(t*9 + f)) * .6 : 0), y - 1 - k2, k2 === hgt - 1 ? '#ffd040' : k2 > hgt/2 ? '#ff9a2a' : '#ff5a1a', .9); }
    for (let e = 0; e < 3; e++){ const ph = (t*.9 + e/3) % 1; px(x + 1 + Math.floor(H(Math.floor(t*.9 + e/3), e + i)*6), y - 3 - ph*12, ph < .4 ? '#ffe070' : '#ff6a1a', 1 - ph); } }
  else if (k === 'hielo'){ // escarcha que crece desde las esquinas y copitos que caen
    synAura(x, y, '#9ae4ff', .45 + .2*Math.sin(t*2.2)); g.globalAlpha = .16 + .06*Math.sin(t*2.2); rect(x + 1, y + 1, 6, 17, '#d8f6ff'); g.globalAlpha = 1; const gr = .5 + .5*Math.sin(t*1.4);
    for (const [cx, cy, sx, sy] of [[x - 1, y - 1, 1, 1], [x + 8, y - 1, -1, 1], [x - 1, y + 19, 1, -1], [x + 8, y + 19, -1, -1]]){ const L = 1 + Math.round(gr*3); for (let q = 0; q < L; q++){ px(cx + q*sx, cy, '#e8faff'); px(cx, cy + q*sy, '#e8faff'); } px(cx + sx, cy + sy, '#ffffff'); }
    for (let e = 0; e < 2; e++){ const ph = (t*.35 + e*.5) % 1; px(x + 2 + e*3 + Math.round(Math.sin(t*3 + e)), y + 1 + ph*17, '#ffffff', .9); } }
  else if (k === 'elec'){ // borde que chisporrotea y rayitos sobre la carta
    const fr = Math.floor(t*6); for (let s2 = 0; s2 < 10; s2++){ if (H(fr, s2 + i*11) < .55) continue; const per = H(fr + 5, s2)*54, side = per < 8 ? 0 : per < 27 ? 1 : per < 35 ? 2 : 3, o = side === 0 ? per : side === 1 ? per - 8 : side === 2 ? per - 27 : per - 35; const pX = side === 0 ? x + o : side === 1 ? x + 8 : side === 2 ? x + 8 - o : x - 1, pY = side === 0 ? y - 1 : side === 1 ? y + o : side === 2 ? y + 19 : y + 19 - o; px(pX, pY, H(fr, s2) < .8 ? '#ffe14a' : '#ffffff'); }
    if (H(fr, i + 70) < .3){ let bx = x + 4, by = y; for (let s2 = 0; s2 < 6; s2++){ bx += H(fr, s2 + 20) < .5 ? -1 : 1; by += 3; px(Math.max(x, Math.min(x + 7, bx)), by, '#ffffff'); px(Math.max(x, Math.min(x + 7, bx)), by + 1, '#7ac8ff'); } g.globalAlpha = .18; rect(x, y, 8, 19, '#fff6a0'); g.globalAlpha = 1; } }
  else if (k === 'expl'){ // adentro de la carta: mecha que se consume, fogonazo, bola de fuego, esquirlas y humo
    const per = 2.2, p = ((t + i*.35) % per)/per, cx = x + 4, cy = y + 11; synAura(x, y, '#ff5a3a', .45 + (p > .3 && p < .45 ? .5 : 0));
    g.save(); g.beginPath(); g.rect(x, y, 8, 19); g.clip();
    if (p < .3){ const q = p/.3; rect(cx - 1, cy - 1, 3, 4, '#2a2a30'); rect(cx - 1, cy - 1, 1, 4, '#4a4a54'); const fl = 6 - q*5; rect(cx, cy - 1 - fl, 1, fl, '#c8a060'); px(cx + (Math.random() < .5 ? 0 : 1), cy - 2 - fl, Math.random() < .5 ? '#ffffff' : '#ffd040'); px(cx - 1 + Math.round(Math.random()*2), cy - 3 - fl, '#ffb040', .8); }
    else if (p < .55){ const q = (p - .3)/.25, r = 1 + q*6; g.globalAlpha = 1 - q*.3; g.fillStyle = '#ff6a1a'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.fillStyle = '#ffc040'; g.beginPath(); g.arc(cx, cy, r*.65, 0, 7); g.fill(); g.fillStyle = '#fff6d0'; g.beginPath(); g.arc(cx, cy, r*.3*(1 - q), 0, 7); g.fill(); if (q < .3){ g.globalAlpha = .6*(1 - q/.3); rect(x, y, 8, 19, '#fff0c0'); } g.globalAlpha = 1; }
    else { const q = (p - .55)/.45; for (let e = 0; e < 4; e++){ const r = 1.4 + q*3 + e*.4; g.globalAlpha = (1 - q)*.5; g.fillStyle = e % 2 ? '#5a5a60' : '#7a7a80'; g.beginPath(); g.arc(cx + (e - 1.5)*1.6, cy - q*8 - e, r, 0, 7); g.fill(); } g.globalAlpha = 1; if (q < .35){ g.globalAlpha = .7*(1 - q/.35); g.fillStyle = '#ff6a1a'; g.beginPath(); g.arc(cx, cy, 2.5, 0, 7); g.fill(); g.globalAlpha = 1; } }
    g.restore(); if (p > .3 && p < .6){ const q = (p - .3)/.3; for (let e = 0; e < 5; e++){ const a = e*1.26 + i, d = 3 + q*9; px(cx + Math.cos(a)*d, cy + Math.sin(a)*d*1.3, e % 2 ? '#ffd040' : '#ff8a2a', 1 - q); } } }
  else if (k === 'prec'){ synAura(x, y, '#f4f4f4', .35); const sy2 = y + 1 + ((t*9) % 17); g.globalAlpha = .35; rect(x + 1, sy2, 6, 1, '#ffffff'); g.globalAlpha = 1; }
  else if (k === 'ritmo'){ // ecualizador al compás y notitas que flotan
    const bt = Math.max(0, 1 - ((now*2) % 1)*3); synAura(x, y, '#c88aff', .3 + .6*bt, bt > .5 ? 2 : 1); for (let b2 = 0; b2 < 3; b2++){ const hh = 1 + Math.round((2 + 3*Math.abs(Math.sin(now*4 + b2*1.7 + i)))*(.5 + bt*.5)); g.globalAlpha = .85; rect(x + 1 + b2*2, y + 18 - hh, 1, hh, b2 === 1 ? '#f0dcff' : '#c88aff'); } g.globalAlpha = 1;
    const ph = (t*.55) % 1; if (ph < .8){ const nx = x + 6 + Math.sin(ph*6)*1.5, ny = y - 1 - ph*8; px(nx, ny, '#e0c0ff', 1 - ph); px(nx + 1, ny - 1, '#e0c0ff', 1 - ph); px(nx + 1, ny - 2, '#e0c0ff', 1 - ph); } }
  else if (k === 'rober'){ // dinamitero: la chispa de una mecha recorre el borde
    synAura(x, y, '#ff6a4a', .45); const per = ((t*18) % 54), side = per < 8 ? 0 : per < 27 ? 1 : per < 35 ? 2 : 3, o = side === 0 ? per : side === 1 ? per - 8 : side === 2 ? per - 27 : per - 35, pX = side === 0 ? x + o : side === 1 ? x + 8 : side === 2 ? x + 8 - o : x - 1, pY = side === 0 ? y - 1 : side === 1 ? y + o : side === 2 ? y + 19 : y + 19 - o;
    g.globalAlpha = .5; rect(pX - 1, pY - 1, 3, 3, '#ffb040'); g.globalAlpha = 1; px(pX, pY, '#ffffff'); for (let e = 0; e < 3; e++) px(pX + (H(Math.floor(t*20), e) - .5)*5, pY + (H(Math.floor(t*20) + 2, e) - .5)*5, '#ffd040', .8); }
  else if (k === 'sydney'){ // pistolera: brillos de estrella alrededor y un destello que cruza
    synAura(x, y, '#ff7ac8', .45 + .2*Math.sin(t*4)); for (let e = 0; e < 3; e++){ const ph = (t*.7 + e/3) % 1, a = ph < .5 ? ph*2 : (1 - ph)*2, sx = x - 1 + H(Math.floor(t*.7 + e/3), e + i)*10, sy = y + H(Math.floor(t*.7 + e/3) + 7, e)*19; px(sx, sy, '#ffffff', a); px(sx - 1, sy, '#ff9ad8', a*.8); px(sx + 1, sy, '#ff9ad8', a*.8); px(sx, sy - 1, '#ff9ad8', a*.8); px(sx, sy + 1, '#ff9ad8', a*.8); }
    const sw = ((t*.8) % 1.8) - .4; g.save(); g.beginPath(); g.rect(x, y, 8, 19); g.clip(); g.globalAlpha = .5; g.strokeStyle = '#ffd0ec'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x + sw*12 - 5, y + 19); g.lineTo(x + sw*12 + 5, y); g.stroke(); g.restore(); g.globalAlpha = 1; }
  else if (k === 'bombero'){ // muralla: marco de ladrillos y un escudo que late
    const pl = .5 + .5*Math.sin(t*3); for (let q = 0; q < 10; q++){ const by = y - 1 + q*2; rect(q % 2 ? x - 2 : x - 1, by, 1, 1, q % 2 ? '#c87a2a' : '#e8a040'); rect(q % 2 ? x + 9 : x + 8, by, 1, 1, q % 2 ? '#e8a040' : '#c87a2a'); } rect(x - 1, y - 2, 10, 1, '#e8a040'); rect(x - 1, y + 19, 10, 1, '#e8a040');
    g.globalAlpha = .15 + .2*pl; rect(x + 1, y + 1, 6, 17, '#f4d090'); g.globalAlpha = 1; }
  else if (k === 'guerrillero'){ // humo de verdad: bocanadas blandas que suben, se abren, se tuercen con el viento y se apagan
    synAura(x, y, '#6a8a3a', .4); g.save(); g.beginPath(); g.rect(x - 6, y - 16, 20, 36); g.clip();
    for (let e = 0; e < 7; e++){ const per = 2.6, ph = ((t + e*per/7) % per)/per, sd = Math.floor((t + e*per/7)/per)*7 + e + i*13, sx = x + 1.5 + H(sd, 1)*5, rise = ph*26, r = .8 + ph*3.6, drift = Math.sin(ph*3 + H(sd, 2)*6)*2 + ph*2.2;
      const a = (ph < .15 ? ph/.15 : 1 - (ph - .15)/.85)*.42, cx = sx + drift, cy = y + 18 - rise;
      g.globalAlpha = a*.7; g.fillStyle = '#6e7468'; g.beginPath(); g.arc(cx + .6, cy + .6, r, 0, 7); g.fill(); g.globalAlpha = a; g.fillStyle = '#a8ae9c'; g.beginPath(); g.arc(cx, cy, r*.85, 0, 7); g.fill(); g.globalAlpha = a*.6; g.fillStyle = '#d4d8ca'; g.beginPath(); g.arc(cx - r*.3, cy - r*.3, r*.45, 0, 7); g.fill(); }
    g.restore(); g.globalAlpha = 1; }
  else if (k === 'doc'){ // quirófano: cruz que late con el corazón
    const hb = (now*1.2) % 1, beat = hb < .12 ? 1 - hb/.12 : hb > .22 && hb < .3 ? .6 : 0; synAura(x, y, '#4ad0c8', .35 + .55*beat, beat > .5 ? 2 : 1); g.globalAlpha = .25 + .6*beat; rect(x + 3, y + 7, 2, 5, '#ff5a64'); rect(x + 2, y + 8.5, 4, 2, '#ff5a64'); g.globalAlpha = 1; } }
// efectos que cruzan todo el grupo: arcos entre cartas (electricidad) y el electro del quirófano
function synGroupFx(k, x0, x1, y){ const H = SFX_H;
  if (k === 'prec'){ const n = Math.max(1, Math.round((x1 - x0 + 1)/9)), per = 1.6, ph = now/per, a = Math.floor(ph) % n, b2 = (a + 1) % n, q = ph % 1, mv = q < .55 ? 0 : (q - .55)/.45, e = mv*mv*(3 - 2*mv);
    const ax = x0 + 4 + a*(x1 - x0 - 8)/Math.max(1, n - 1), bx = x0 + 4 + b2*(x1 - x0 - 8)/Math.max(1, n - 1), cx = n > 1 ? ax + (bx - ax)*e : x0 + (x1 - x0)/2, cy = y + 9.5 + Math.sin(now*2.1)*3*(mv > 0 ? 1 : .3), lock = mv === 0 && q > .12;
    g.strokeStyle = lock ? '#ff4a4a' : '#f4f4f4'; g.lineWidth = .7; g.globalAlpha = .95; g.beginPath(); g.arc(cx, cy, 3.4, 0, 7); g.stroke();
    for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]){ g.beginPath(); g.moveTo(cx + dx*2, cy + dy*2); g.lineTo(cx + dx*5, cy + dy*5); g.stroke(); } g.globalAlpha = 1; if (lock && Math.sin(now*14) > 0) rect(cx - .5, cy - .5, 1, 1, '#ff3a3a'); }
  if (k === 'elec'){ const fr = Math.floor(now*5); for (let a = x0 + 8; a < x1 - 8; a += 9){ if (H(fr, a) < .45) continue; let yy = y + 4 + H(fr, a + 1)*10; g.globalAlpha = .9; for (let s2 = 0; s2 < 4; s2++){ const yn = yy + (H(fr, a + s2) - .5)*4; g.strokeStyle = s2 % 2 ? '#ffffff' : '#ffe14a'; g.lineWidth = .7; g.beginPath(); g.moveTo(a - 2 + s2*1.2, yy); g.lineTo(a - 2 + (s2 + 1)*1.2, yn); g.stroke(); yy = yn; } } g.globalAlpha = 1; }
  if (k === 'doc'){ const w = x1 - x0, hb = (now*.7) % 1, head = x0 + hb*w; g.strokeStyle = '#4af0e0'; g.lineWidth = .8; g.beginPath(); for (let a = 0; a <= w; a += .5){ const xx = x0 + a, d = (head - xx), tr2 = d >= 0 && d < 14 ? 1 - d/14 : 0; if (tr2 <= 0) continue; const ph = (a % 18)/18, yy = y + 9.5 + (ph > .45 && ph < .5 ? -6 : ph > .5 && ph < .55 ? 4 : ph > .6 && ph < .66 ? -1.5 : 0); g.globalAlpha = tr2; g.lineTo(xx, yy); } g.stroke(); g.globalAlpha = 1; } }
function drawGas(){ if (!R.gas) return; for (const gz of R.gas){ const a = Math.min(1, gz.t/1)*.5; for (let k = 0; k < 5; k++){ const ang = now*.8 + k*1.26, rr = gz.r*(.45 + .2*Math.sin(now*2 + k)); g.globalAlpha = a*(.5 + .2*Math.sin(now*3 + k)); g.fillStyle = k % 2 ? '#7ad06a' : '#a8e080'; g.beginPath(); g.ellipse(gz.x + Math.cos(ang)*rr*.6, gz.y + Math.sin(ang)*rr*.25, rr*.7, rr*.35, 0, 0, 7); g.fill(); } } g.globalAlpha = 1; }
// monedas de pesos tiradas en el piso; al terminar la oleada vuelan al contador de arriba a la derecha
function pesosPos(){ const sw = (W - 24)/6; return [12 + sw*5 + sw/2, 7]; }
function drawCoins(){ for (const c of (R.coins || [])){ let x = c.x, y = c.y; if (c.fly != null && c.fly > 0){ const k = Math.min(1, c.fly/.3), [tx, ty] = pesosPos(), e = k*k; x = c.x + (tx - c.x)*e; y = c.y + (ty - c.y)*e - Math.sin(k*Math.PI)*20; }
    const sp = Math.floor(now*6 + c.x) % 4, w = sp === 1 || sp === 3 ? 2 : sp === 2 ? 1 : 3; rect(x - w/2, y - 3, w, 3, '#c8901a'); rect(x - w/2, y - 3, Math.max(1, w - 1), 2, '#ffd23a'); if (sp === 0) rect(x - .5, y - 3, 1, 1, '#fff2b0'); } }
function ffOverlay(){ const f = R.ff, w = f.wave || 1, k = Math.min(1, f.t/f.dur), bl = Math.sin(now*8) > 0;
  g.globalAlpha = .45; rect(0, TOP, W, 46, '#000'); g.globalAlpha = 1;
  txt((bl ? '▶▶ ' : '▷▷ ') + tr('AVANCE RÁPIDO','FAST FORWARD'), W/2, TOP + 8, '#ffffff', 9, 'center', true);
  txt(tr('OLEADA ','WAVE ') + w, W/2, TOP + 21, '#ffd23a', 14, 'center', true); txt(tr('EN VIVO DESDE LA OLEADA ','LIVE FROM WAVE ') + (f.n + 1), W/2, TOP + 32, '#cfe8c0', 7, 'center', true);
  if (f.last && f.lastT > 0){ g.globalAlpha = Math.min(1, f.lastT*2); txt('+ ' + AUGS[f.last].name, W/2, TOP + 41, '#7bd36a', 8, 'center', true); g.globalAlpha = 1; }
  const n = f.n, sw = Math.min(10, 150/n); for (let i=0;i<n;i++){ const x0 = W/2 - n*sw/2 + i*sw; rect(x0, BOT - 10, sw - 1, 3, i < w ? (i + 1) % 5 === 0 ? '#5ab0e8' : '#e8c547' : '#3a3e44'); }
  txt('▶ ' + tr('OLEADA ','WAVE ') + (n + 1), W/2 + n*sw/2 + 4, BOT - 8.5, '#7bd36a', 7, 'left', true); }
function drawTrap(tr, ghost){ const {x, y} = tr, k = tr.kind; if (ghost) g.globalAlpha = .6;
  if (ghost && TRAD[k]){ g.strokeStyle = '#ffffff88'; g.lineWidth = 1; g.beginPath(); g.ellipse(x, y, TRAD[k], TRAD[k]*.6, 0, 0, 7); g.stroke(); }
  if (k === 'cadaver'){ drawCorpseTrap(tr); if (ghost) g.globalAlpha = 1; return; }
  if (k === 'mina'){ trapHD(tr, 'boom');
    if (tr.st === 'fuse'){ g.strokeStyle = '#ff3a2a66'; g.beginPath(); g.ellipse(x, y, TRAD.mina, TRAD.mina*.6, 0, 0, 7); g.stroke(); } }
  else if (k === 'molotov'){ if (tr.st === 'live'){ g.globalAlpha = .18; g.fillStyle = '#ff6a2a'; g.beginPath(); g.ellipse(x, y, tr.r, tr.r*.6, 0, 0, 7); g.fill(); g.globalAlpha = 1; flames(x, y, tr.r, 26); }
    else { trapHD(tr, 'fire'); if (tr.st === 'fuse') flames(x, y-6, 3, 5); } }
  else if (k === 'fuego' && tr.ash){ realFire(x, y, tr.r, tr.t); }
  else if (k === 'fuego'){ g.globalAlpha = .16; g.fillStyle = '#ff6a2a'; g.beginPath(); g.ellipse(x, y, tr.r, tr.r*.6, 0, 0, 7); g.fill(); g.globalAlpha = 1; flames(x, y, tr.r, 34); }
  else if (k === 'descarga'){ trapHD(tr, 'zap');
    if (tr.st === 'live'){ g.strokeStyle = Math.sin(now*20) > 0 ? '#5aa9ff' : '#2a6ab0'; g.beginPath(); g.ellipse(x, y, 27.5, 16.5, 0, 0, 7); g.stroke(); for (let i=0;i<3;i++){ const a = rnd(0,6.28); rect(x + Math.cos(a)*rnd(4,26), y + Math.sin(a)*rnd(2,15), 2, 1, '#bff0ff'); } } }
  else if (k === 'senuelo'){ trapHD(tr, 'lure'); if (ghost || tr.st === 'live'){ g.strokeStyle = '#9ad8ff44'; g.beginPath(); g.ellipse(x, y, 40, 24, 0, 0, 7); g.stroke(); } }
  else if (k === 'barril'){ const sh = tr.boom != null ? rnd(-.6,.6) : 0; trapHD({x:x + sh, y, st:tr.st}, 'barrel'); }
  else if (k === 'alambre'){ const h = tr.h; wireHD(tr);
    if (!ghost && !tr.nobar) bar(x - 4, y + h/2 + 4, 8, 1.5, tr.bites/14, '#e0c860', '#1a1020'); }
  else if (k === 'sacos'){ drawSandbags(tr);
    if (!ghost && !tr.nobar && tr.touch && now - tr.touch < 5) bar(x - 5, y - tr.h/2 - 5, 10, 1.5, tr.hp/60, '#d8b878', '#1a1020'); }
  else if (k === 'granada' || k === 'botella'){ const f = 1 - tr.t/tr.l, sx = R.px, sy = R.py - 10, px = sx + (x - sx)*f, py = sy + (y - sy)*f - Math.sin(f*Math.PI)*30;
    rect(px-1, py-1, 3, 3, k === 'granada' ? '#5a7a3a' : '#c87a2a'); if (k === 'botella') rect(px, py-3, 1, 2, C.amber); }
  g.globalAlpha = 1; }
// ---- muro de sacos y torretas con más detalle (medio píxel: el lienzo se escala ~3x) ----
const hfr = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
const hrr = (x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); g.fill(); };
const hel = (x, y, rx, ry, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
function drawSandbags(tr){ const {x, y} = tr, h = tr.h, hp = clamp((tr.hp ?? 60)/60, 0, 1), n = Math.max(2, Math.round(h/4.4)), st = h/n, y0 = y - h/2, alpha = g.globalAlpha;
  hel(x - 1.5, y + .6, 7, h/2 + 2.5, 'rgba(0,0,0,.3)');
  const bag = (bx, by, w, hh, i, lit) => { const base = ['#b39563','#a8895a','#bea06c','#ae905e'][i % 4];
    hrr(bx - .3, by + .6, w + .6, hh, 1.6, 'rgba(40,28,14,.55)'); hrr(bx, by, w, hh, 1.5, base);
    hrr(bx + .5, by + .35, w - 1.1, hh*.38, 1, lit ? 'rgba(255,238,196,.42)' : 'rgba(255,238,196,.25)'); hfr(bx + .5, by + hh - 1.1, w - 1, .6, 'rgba(80,58,28,.45)');
    hfr(bx + .2, by + hh*.28, .55, hh*.44, 'rgba(70,50,24,.55)'); hfr(bx + w - .75, by + hh*.3, .5, hh*.4, 'rgba(70,50,24,.4)'); // costuras atadas
    for (let k = 0; k < 3; k++) hfr(bx + .8 + ((i*13 + k*7) % 9)/9*(w - 1.8), by + .9 + ((i*7 + k*5) % 7)/7*(hh - 2), .45, .45, 'rgba(70,48,22,.35)'); };
  for (let i = 0; i < n; i++){ const by = y0 + i*st; bag(x - 4.6, by + .4, 4.6, st + .3, i, false); bag(x - .2, by + st*.5 - .2, 4.6, st + .3, i + 1, false); }
  for (let i = 0; i < n - (hp < .5 ? 1 : 0); i++){ if (hp < .35 && i % 3 === 1) continue; const by = y0 + i*st + st*.25 - 2.6; bag(x - 2.6, by, 4.8, st + .2, i + 2, true); }
  if (hp < .75){ for (let i = 0; i < n; i += 2){ const sy = y0 + i*st + st*.6; hel(x + 4.6, sy, 1.6 + (1 - hp)*1.5, .9, '#c4a670'); hfr(x + 4, sy - .4, .5, .5, '#e0c690'); } }
  if (hp < .5){ for (let i = 1; i < n; i += 3){ const by = y0 + i*st + st*.2; hfr(x - 1.4, by, 1.6, .5, '#3a2a16'); hfr(x - .6, by + .5, .5, 1.2, '#3a2a16'); } }
  g.globalAlpha = alpha; }
// ---- trampas con el dibujo de la vista previa (escala de la partida: 1/2.75) ----
function trapHD(tr, kind){ if (typeof pvObj !== 'function') return; const a0 = g.globalAlpha; g.save(); g.translate(tr.x, tr.y); g.scale(1/2.75, 1/2.75);
  pvObj(g, {game:1, ga:a0, k:kind, obj:{x:0, y:0, gone:-1}, e:{arm:tr.st === 'fuse', boom:false}}, now); g.restore(); g.globalAlpha = a0; }
function wireHD(tr){ const {x, y} = tr, h = tr.h, k = 1/2.75, a0 = g.globalAlpha;
  for (const cx of [x - 3.6, x + 3.6]){ for (const yy of [y - h/2, y + h/2]){ hfr(cx - .35, yy - 4.4, .7, 4.4, '#5a3c22'); hfr(cx - .35, yy - 4.4, .35, 4.4, '#7a5432'); } }
  for (let pass = 0; pass < 2; pass++) for (const cx of [x - 3.6, x + 3.6]) for (let yy = y - h/2 + 1; yy <= y + h/2 + .5; yy += 1.25){ if ((Math.floor(yy/1.25) % 2 === 0) !== (pass === 1)) continue;
    let jg = 0; if (R && R.zs) for (const z of R.zs) if (z.hp > 0 && Math.abs(z.y - yy) < 2.5 && Math.abs(z.x - cx) < 4){ jg = Math.sin(now*40 + yy)*.45; break; }
    g.globalAlpha = a0; g.strokeStyle = pass ? 'rgba(190,196,204,.8)' : '#7c838a'; g.lineWidth = .32; g.beginPath(); g.ellipse(cx + jg, yy - 1.8, 8*k, 4.5*k, 0, pass ? 0 : Math.PI, pass ? Math.PI : Math.PI*2); g.stroke();
    hfr(cx - 2.9 + jg, yy - 1.8, .4, .4, '#d8dce0'); hfr(cx + 2.2 + jg, yy - 1.1, .4, .4, '#d8dce0'); } g.globalAlpha = a0; }
function drawTurretHD(t){ const x = t.x, y = t.y, id = t.id, n = now;
  hel(x, y + .9, 6.5, 1.7, 'rgba(0,0,0,.38)');
  g.strokeStyle = '#25292e'; g.lineWidth = .9; g.beginPath(); g.moveTo(x, y - 5); g.lineTo(x - 5.2, y + .6); g.moveTo(x, y - 5); g.lineTo(x + 5.2, y + .6); g.moveTo(x, y - 5); g.lineTo(x + .6, y + 1.6); g.stroke();
  g.strokeStyle = '#59606a'; g.lineWidth = .35; g.beginPath(); g.moveTo(x - .3, y - 5); g.lineTo(x - 5.4, y + .4); g.moveTo(x + .3, y - 5); g.lineTo(x + 5, y + .4); g.stroke();
  hfr(x - 5.8, y + .3, 1.4, .6, '#1c1f23'); hfr(x + 4.5, y + .3, 1.4, .6, '#1c1f23'); hfr(x - .9, y - 7.2, 1.8, 3, '#3a3f46'); hfr(x - .9, y - 7.2, .5, 3, '#5c636c'); hel(x, y - 4.6, 1.6, .6, '#2b2f35');
  g.save(); g.translate(x, y - 7); g.rotate(t.aim || 0);
  if (id === 't_kit'){ const rk = t.shot != null ? Math.max(0, 1 - (n - t.shot)/.13) : 0; g.translate(-rk*1.3, 0); /* retroceso en cada bala */ hfr(-3.6, 2, 4, 3, '#3a4428'); hfr(-3.6, 2, 4, .55, '#5a6a3c'); hfr(-3, 3.2, 2.4, .55, '#c8b04a'); for (let i = 0; i < 3; i++) hfr(.5 + i*.85, 1.7 - i*.25, .5, .8, '#d8b048');
    hfr(-5.2, -.9, 1.2, 1.8, '#202327'); hrr(-4.2, -2.3, 7.4, 4.6, .8, '#454c3a'); hfr(-4, -2.3, 7, .8, '#6c785a'); hfr(-4, 1.5, 7, .8, '#30352a'); hfr(-1, -3.5, 1.8, 1.3, '#23272b'); hfr(-.6, -4, .5, .6, '#23272b');
    hfr(2.4, -3.3, .9, 6.6, '#56604a'); hfr(2.4, -3.3, .35, 6.6, '#7c8a68');
    hfr(3.2, -1.15, 6, 2.3, '#24282d'); hfr(3.2, -1.15, 6, .5, '#4a5058'); for (let i = 0; i < 4; i++) hfr(3.8 + i*1.35, -.3, .6, .7, '#0e1012'); hfr(9.1, -1.5, 1.7, 3, '#3a3f46'); hfr(9.6, -1.5, .4, 3, '#14161a'); hfr(10.3, -1.5, .4, 3, '#14161a'); if (rk > .55){ g.globalAlpha = (rk - .55)*2; hel(12, 0, 1.6, 1, '#ffe08a'); hel(11.6, 0, .8, .5, '#ffffff'); g.globalAlpha = 1; } }
  else if (id === 't_hielo'){ hrr(-7, -2.2, 2.6, 4.4, 1, '#e8f3f9'); hfr(-7, -2.2, .6, 4.4, '#ffffff'); hfr(-7, -1, 2.6, .5, '#4aa6e6'); hfr(-7, .8, 2.6, .5, '#4aa6e6'); hfr(-6.4, -2.8, 1.4, .6, '#8aa0b0');
    g.strokeStyle = '#7f9aae'; g.lineWidth = .5; g.beginPath(); g.moveTo(-4.5, 1.6); g.quadraticCurveTo(-1, 4, 3.5, 1); g.stroke();
    hrr(-4.4, -2.7, 8, 5.4, 1.3, '#bcd6e6'); hrr(-4.1, -2.5, 7.4, 1.6, 1, '#f2fbff'); hfr(-4.2, 1.6, 7.6, .9, '#7f9fb4'); hfr(-1.5, -1, 2.4, 1.6, '#5a7a90'); hfr(-1.2, -.7, 1.8, 1, (Math.sin(n*3) > 0 ? '#9ae0ff' : '#5ac0f0'));
    hfr(3.4, -1.05, 6.2, 2.1, '#4c5d6c'); hfr(3.4, -1.05, 6.2, .5, '#6f8496'); for (let i = 0; i < 4; i++){ g.globalAlpha = .55 + .45*Math.sin(n*7 - i*1.2); hfr(4 + i*1.4, -1.6, .7, 3.2, '#6ac8ff'); } g.globalAlpha = 1;
    hfr(9.6, -.9, 1.3, 1.8, '#d8f6ff'); g.globalAlpha = .35 + .15*Math.sin(n*9); hel(10.3, 0, 2.2, 2.2, '#8ad8ff'); g.globalAlpha = 1;
    for (let k = 0; k < 3; k++){ const q = (n*1.6 + k/3) % 1; g.globalAlpha = (1 - q)*.7; hfr(10.5 + q*3, -1.2 - q*3 + Math.sin(n*4 + k)*.5, .6, .6, '#ffffff'); } g.globalAlpha = 1; }
  else if (id === 't_fuego'){ hrr(-7.6, -2.8, 2.3, 5.6, 1, '#962519'); hfr(-7.6, -2.8, .55, 5.6, '#d04a34'); hfr(-7.2, -3.4, 1.4, .7, '#6a6d72'); hrr(-5.4, -2.3, 2, 4.6, .9, '#7e1e15'); hfr(-5.4, -2.3, .45, 4.6, '#b23a28'); hfr(-7.4, -.5, 1.9, 1.1, '#e8c547'); hfr(-6.9, -.3, .9, .6, '#1a1a1a');
    g.strokeStyle = '#1e1e20'; g.lineWidth = .7; g.beginPath(); g.moveTo(-5, 2.2); g.quadraticCurveTo(-1, 4.6, 3, 1); g.stroke();
    hrr(-3.4, -2.1, 6.2, 4.2, .9, '#3a3d42'); hfr(-3.2, -2.1, 5.8, .7, '#62666e'); hfr(-3.2, 1.4, 5.8, .7, '#26282c'); hfr(-1.4, -.6, 1.6, 1.2, '#a8302a');
    const ht = clamp(t.heat || 0, 0, 1), mixc = (c1, c2, k) => { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = p(c1), B = p(c2); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v)*k)).join(',')})`; };
    hfr(2.8, -.95, 5.2, 1.9, mixc('#585b62', '#b8381a', ht*.75)); hfr(2.8, -.95, 5.2, .45, mixc('#80848c', '#ff8a3a', ht*.8)); hfr(5.2, -1.45, .6, 2.9, mixc('#7a7d84', '#c8501e', ht*.6)); hfr(7.8, -1.15, 2.2, 2.3, mixc('#2c2420', '#e2501a', ht)); hfr(9.6, -.8, .5, 1.6, mixc('#141010', '#ffb060', ht));
    if (ht > .05){ g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = ht*(.45 + .1*Math.sin(n*6)); hel(7.5, 0, 3.6*ht + 1, 1.6 + ht, '#ff5a1a'); g.globalAlpha = ht*.5; hel(9, 0, 1.4, 1, '#ffb050'); g.restore(); if (ht > .5) for (let k = 0; k < 2; k++){ const q = (n*1.2 + k/2) % 1; g.globalAlpha = (1 - q)*.35*ht; hel(6 + k*2.5, -1.5 - q*3, .7 + q, .7 + q, '#8a8a8a'); } g.globalAlpha = 1; }
    const fl = .5 + .5*Math.sin(n*31) * Math.sin(n*13); g.globalAlpha = .9; hel(10.5, 0, .7 + fl*.3, .55, '#5a9cff'); g.globalAlpha = .75; hel(11 + fl*.4, -.2, .9 + fl*.6, .5, '#ffa040'); g.globalAlpha = 1; }
  else if (id === 't_tormenta'){ const ch = t.charge != null ? t.charge : clamp(1 - (t.cd || 0)/(t.cdMax || t.s.every || 1), 0, 1);
    hrr(-7.4, -2.9, 2.2, 5.8, .9, '#2c3a52'); hfr(-7.4, -2.9, .5, 5.8, '#4d6488'); hfr(-7.2, -3.4, 1.8, .6, '#b8c0c8'); hrr(-5.2, -2.4, 1.8, 4.8, .8, '#25324a'); hfr(-5.2, -2.4, .4, 4.8, '#40567a'); hfr(-5, -3, 1.4, .6, '#b8c0c8');
    hfr(-7, .9, 1.4, .6, ch > .98 ? '#7aff9a' : '#ffb040');
    g.strokeStyle = '#1c1d20'; g.lineWidth = .6; g.beginPath(); g.moveTo(-5.5, 2.4); g.quadraticCurveTo(-1, 4.4, 3.2, 1.6); g.stroke();
    hrr(-3.6, -2.6, 7, 5.2, 1, '#3a4658'); hfr(-3.4, -2.6, 6.6, .8, '#62728c'); hfr(-3.4, 1.8, 6.6, .8, '#252e3a'); for (let i = 0; i < 3; i++) hfr(-2.6 + i*1.6, -.9, .9, 1.8, '#1b222c');
    for (let i = 0; i < 4; i++){ const ix = 3.4 + i*1.7; hfr(ix + .7, -1, 1, 2, '#c8783a'); hfr(ix + .7, -1, 1, .4, '#f0a860'); hrr(ix, -1.9, .8, 3.8, .3, '#dcd6c8'); hfr(ix, -1.9, .3, 3.8, '#fffaf0'); hfr(ix + .5, -1.9, .3, 3.8, '#a8a294'); }
    hfr(10.2, -.6, .8, 1.2, '#6a7480'); hel(11.4, 0, 1.4, 1.4, '#8a96a6'); hel(11, -.45, .55, .55, '#e8f0f8');
    if (ch > .02){ g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .2 + ch*.55; hel(11.4, 0, 1.6 + ch*2.6, 1.6 + ch*2.6, '#4a8cff'); g.globalAlpha = ch*.8; hel(11.4, 0, 1.2, 1.2, '#cfe6ff');
      if (ch > .6 && Math.sin(n*47) > 0){ g.strokeStyle = '#bfe0ff'; g.lineWidth = .35; g.globalAlpha = 1; for (let k = 0; k < 2; k++){ const an = n*23 + k*2.4; g.beginPath(); g.moveTo(11.4, 0); g.lineTo(11.4 + Math.cos(an)*2.2, Math.sin(an)*1.8); g.lineTo(11.4 + Math.cos(an + .5)*3.4, Math.sin(an + .4)*2.6); g.stroke(); } } g.restore(); } }
  g.restore(); }
// ---- quemadura: el cuerpo se tiñe y se ennegrece, llamas que suben, brillo y humo (igual que en la vista previa de la torreta de fuego) ----
let BURN_GLOW = null; const burnGlow = () => { if (!BURN_GLOW){ const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,130,50,.32)'); gr.addColorStop(1, 'rgba(255,130,50,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); BURN_GLOW = c; } return BURN_GLOW; };
function burnFx(z, img, x0, y0, w, h, cx, bottom, bh, flip){ const age = z.burnAge || 0, a0 = g.globalAlpha, u = bh/24, ph = z.ph || 0;
  const tint = (col, al) => { if (al <= .01 || typeof pvTint !== 'function') return; g.globalAlpha = Math.min(1, al)*a0; if (flip){ g.save(); g.translate(cx, 0); g.scale(-1, 1); g.drawImage(pvTint(img, col), x0 - cx, y0, w, h); g.restore(); } else g.drawImage(pvTint(img, col), x0, y0, w, h); };
  tint('#ff8a2a', .28 + .18*Math.sin(now*38 + ph)); tint('#2a1408', Math.min(.55, age*.5));
  const my = bottom - bh*.5;
  g.save(); g.globalAlpha = a0; g.globalCompositeOperation = 'lighter'; g.drawImage(burnGlow(), cx - bh*.9, my - bh*.9, bh*1.8, bh*1.8);
  const nF = Math.max(3, Math.min(18, 7 + Math.floor(bh/10), Math.floor(170/Math.max(1, R._burnN || 1)))), /* muchas quemaduras a la vez: menos llamitas por zombi, mismo efecto */ uk = bh > 30 ? u*.5 : u; for (let i = 0; i < nF; i++){ const tt = now*1.9 + i/nF + ph*.37, q = tt % 1, sd = Math.floor(tt)*13 + i*37, hx = ((sd % 17)/17 - .5)*bh*(bh > 30 ? .35 : .55), px = cx + hx + Math.sin(now*12 + i)*.6*uk, py = bottom - bh*(.12 + q*.85), sz = (1.3 + ((sd % 7)/7)*1.4)*(1 - q*.55)*uk;
    const c = q < .08 ? '255,236,180' : q < .3 ? '255,180,70' : q < .6 ? '240,100,30' : '170,45,18', al = (1 - q)**.8*.7;
    g.fillStyle = `rgb(${c})`; g.globalAlpha = al*.3*a0; g.beginPath(); g.ellipse(px, py, sz*1.3, sz*2.4, 0, 0, 7); g.fill(); g.globalAlpha = al*.75*a0; g.beginPath(); g.ellipse(px, py + sz*.2, sz*.55, sz*1.05, 0, 0, 7); g.fill(); }
  g.restore(); g.save();
  for (let i = 0; i < 3; i++){ const q = (now*.7 + i/3 + ph*.21) % 1, gv = Math.round(38 + q*38); g.globalAlpha = .4*(1 - q)*Math.min(1, q*5)*a0; g.fillStyle = `rgb(${gv},${gv - 2},${gv - 4})`; g.beginPath(); g.arc(cx + (q*5 + Math.sin(i*2.1)*2)*(bh > 30 ? u*.5 : u), bottom - bh*(1 + q*.3), (1.6 + q*3.5)*(bh > 30 ? u*.5 : u), 0, 7); g.fill(); }
  g.restore(); g.globalAlpha = a0; }
const TCOL = {t_kit:['#5a6a7a','#c8ccd2'], t_hielo:['#3a7aa8','#bff0ff'], t_fuego:['#a8302a','#ffb547'], t_tormenta:['#2a5aa8','#9ad8ff']};
function drawTurret(t, ghost){ const s = t.s, [c1, c2] = TCOL[t.id];
  const dk = t.drop != null ? clamp((now - t.drop)/.1, 0, 1) : 1; if (dk < 1){ g.save(); g.translate(0, -(1 - dk)*(1 - dk)*14); } /* cae desde arriba */
  drawTurretHD(t); if (dk < 1) g.restore();
  if (t.flame){ const z = t.flame, a = t.aim; for (let i=0;i<10;i++){ const k = i/10, d = Math.hypot(z.x - t.x, z.y - t.y)*k; rect(t.x + Math.cos(a)*(8+d) + rnd(-1.5,1.5), t.y - 7 + Math.sin(a)*(8+d) + rnd(-1.5,1.5), 3 - k*1.5, 3 - k*1.5, i%2 ? C.amber : '#ff5a2a'); } }
  if (!ghost && !t.nobar){ const lab = t.id === 't_fuego' ? Math.max(0, Math.ceil(100*t.fuel/s.fuel)) + '%' : String(Math.max(0, t.ammo)); txt(lab, t.x + .5, t.y - 16.5, 'rgba(0,0,0,.7)', 7, 'center', true); txt(lab, t.x, t.y - 17, '#f4f4f0', 7, 'center', true); } } /* balas (o % de combustible) arriba de la torreta, como en el video */
// Cuadrante de torreta: marcas de esquina permanentes en el campo
function footMarks(id, x, y){ const f = tFoot(id, x, y), L = 4; g.globalAlpha = .06; rect(f.x, f.y, f.w, f.h, '#e8ecf0'); g.globalAlpha = .4; g.strokeStyle = '#c4c8ce'; g.lineWidth = 1; g.setLineDash([3, 3]); g.strokeRect(Math.round(f.x) + .5, Math.round(f.y) + .5, Math.round(f.w) - 1, Math.round(f.h) - 1); g.setLineDash([]); g.globalAlpha = .9; /* el cuadrante queda bien visible: relleno suave, borde punteado y esquinas */
  for (const [cx, cy, sx, sy] of [[f.x, f.y, 1, 1], [f.x + f.w, f.y, -1, 1], [f.x, f.y + f.h, 1, -1], [f.x + f.w, f.y + f.h, -1, -1]]){ const X = Math.round(cx) + (sx > 0 ? .5 : -.5), Y = Math.round(cy) + (sy > 0 ? .5 : -.5); g.beginPath(); g.moveTo(X, Y + L*sy); g.lineTo(X, Y); g.lineTo(X + L*sx, Y); g.stroke(); } g.globalAlpha = 1; }
// Rectángulo al colocar: verde si se puede, rojo si no (con el motivo arriba)
function footGhost(id, x, y, bad, why){ const f = tFoot(id, x, y), X = Math.round(f.x), Y = Math.round(f.y), w = Math.round(f.w), h = Math.round(f.h), col = bad ? '#e8604a' : '#86d06e';
  const gr = g.createRadialGradient(X + w/2, Y + h/2, 2, X + w/2, Y + h/2, w*.62); gr.addColorStop(0, bad ? 'rgba(150,50,40,.28)' : 'rgba(60,110,50,.26)'); gr.addColorStop(1, bad ? 'rgba(210,90,70,.42)' : 'rgba(120,190,100,.36)'); g.fillStyle = gr; g.fillRect(X, Y, w, h);
  g.globalAlpha = .55; g.strokeStyle = col; g.lineWidth = 1; g.strokeRect(X + .5, Y + .5, w - 1, h - 1); g.globalAlpha = 1;
  const ax = Math.round(w*.13), ay = Math.round(h*.16); g.fillStyle = col;
  for (const [cx, cy, sx, sy] of [[X, Y, 1, 1], [X + w, Y, -1, 1], [X, Y + h, 1, -1], [X + w, Y + h, -1, -1]]){ g.fillRect(sx > 0 ? cx : cx - ax, sy > 0 ? cy : cy - 2, ax, 2); g.fillRect(sx > 0 ? cx : cx - 2, sy > 0 ? cy : cy - ay, 2, ay); }
  if (bad && why){ txt(why, X + .5, Y - 4.5, 'rgba(0,0,0,.7)', 7, 'left', true); txt(why, X, Y - 5, col, 7, 'left', true); } }
let TGC = null; function ghostTurret(id, x, y, bad){ if (!bad){ g.globalAlpha = .85; drawTurret({id, x, y, s:ITEM[id].turret, aim:0, nobar:1}, true); g.globalAlpha = 1; return; }
  if (!TGC){ TGC = document.createElement('canvas'); TGC.width = 160; TGC.height = 120; } const X = TGC.getContext('2d'), keep = g; X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, 160, 120); X.setTransform(4, 0, 0, 4, 80, 76);
  g = X; try { drawTurret({id, x:0, y:0, s:ITEM[id].turret, aim:0, nobar:1}, true); } finally { g = keep; } X.setTransform(1, 0, 0, 1, 0, 0); X.globalCompositeOperation = 'source-atop'; X.fillStyle = 'rgba(214,60,44,.62)'; X.fillRect(0, 0, 160, 120); X.globalCompositeOperation = 'source-over';
  g.globalAlpha = .9; g.drawImage(TGC, x - 20, y - 19, 40, 30); g.globalAlpha = 1; }
// Al caer: polvo que sale a los costados por el piso y esquinas celestes que se cierran sobre la torreta
function drawPlaceFx(p){ const e = p.l - p.t;
  if (p.tsnap){ const k = clamp(e/.18, 0, 1), sw = 15 - 4*k, sh = 12 - 3*k, L = 2; if (e > .3 && Math.floor(e*16) % 2) return; g.globalAlpha = Math.min(1, p.t/.15); g.fillStyle = '#a8dcf4';
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]){ const cx = Math.round(p.x + sx*sw), cy = Math.round(p.y + sy*sh); g.fillRect(sx < 0 ? cx : cx - L, cy, L, 1); g.fillRect(cx, sy < 0 ? cy : cy - L, 1, L); } g.globalAlpha = 1; return; }
  const e2 = e - .09; if (e2 < 0) return; const fa = clamp(1 - e2/.85, 0, 1);
  g.globalAlpha = fa*.35; hel(p.x, p.y + .5, 6 + e2*34, 1.6 + e2*5, '#a8987a'); /* nube baja que se abre */
  for (const q of p.ps){ const tt = e2 - q.d; if (tt < 0) continue; const k = 3.2, m = (1 - Math.exp(-k*tt))/k, px = p.x + Math.cos(q.a)*q.v*m, py = p.y - 1 + Math.sin(q.a)*q.v*m*.35 - q.up*Math.sin(Math.min(1, tt/.5)*Math.PI)*.6, s = q.s*(1 + tt*1.4);
    g.globalAlpha = fa*.8; rect(Math.round(px - s/2), Math.round(py - s/2), Math.max(1, Math.round(s)), Math.max(1, Math.round(s*.8)), q.c); if (s > 2){ g.globalAlpha = fa*.45; rect(Math.round(px - s/2) + 1, Math.round(py - s/2) - 1, Math.round(s*.6), 1, '#d8c8a4'); } }
  g.globalAlpha = 1; }
function drawShieldPrompt(z, h){ const d = z.drop; if (!d) return; const sp = z.id === 'escupidor', K = sp ? {dot:'#8a2f2a', bg:'#2a1414', bgW:'#3a1c18', ed:'#b8483a', edW:'#ffb0a0', gl:'#ff7a6a'} : {dot:'#2f5d8a', bg:'#121a24', bgW:'#1c2a3a', ed:'#3f7fb8', edW:'#9fd0ff', gl:'#5aa9ff'}; /* el del Escupidor es rojizo */ const bx = Math.round(z.x) - 5, by = Math.round(z.y - h - 16), sel = !!(R.shMode && R.shMode !== true ? R.shMode === z : R.shMode), top = by - 34;
  if (d.st === 'miss'){ rect(bx, by, 10, 10, '#3a1414'); g.strokeStyle = '#e04848'; g.lineWidth = 1; g.strokeRect(bx + .5, by + .5, 9, 9); g.beginPath(); g.moveTo(bx + 2, by + 2); g.lineTo(bx + 8, by + 8); g.moveTo(bx + 8, by + 2); g.lineTo(bx + 2, by + 8); g.stroke(); return; }
  const f = Math.min(1, d.t/SH_FALL), ly = top + (by + 5 - top)*f, inWin = d.t >= SH_FALL*(1 - SH_WIN);
  for (let yy = ly + 6; yy < by - 1; yy += 3) rect(bx + 4.5, yy, 1, 1, K.dot);
  rect(bx, by, 10, 10, inWin ? K.bgW : K.bg); g.strokeStyle = inWin ? K.edW : K.ed; g.lineWidth = 1; g.strokeRect(bx + .5, by + .5, 9, 9);
  if (sel){ g.strokeStyle = '#ffffff'; for (const [cx, cy, sx, sy] of [[bx-2, by-2, 1, 1],[bx+12, by-2, -1, 1],[bx-2, by+12, 1, -1],[bx+12, by+12, -1, -1]]){ g.beginPath(); g.moveTo(cx, cy + 3*sy); g.lineTo(cx, cy); g.lineTo(cx + 3*sx, cy); g.stroke(); } }
  drawGlyph(d.ch, bx + 2.5, ly, 7, sp ? (inWin ? '#ff4a3a' : '#ffffff') : inWin ? '#ffffff' : K.gl); /* Escupidor: letra blanca que se pone roja al llegar al cuadrado */
  if (sp && d.st === 'fall'){ g.strokeStyle = inWin ? K.edW : K.ed; const fx0 = Math.round(z.x) - 6, fy = Math.round(z.y) + 1; for (const [cx, sx] of [[fx0, 1], [fx0 + 12, -1]]){ g.beginPath(); g.moveTo(cx, fy - 3); g.lineTo(cx, fy); g.lineTo(cx + 3*sx, fy); g.stroke(); } } /* corchetes a los pies, como en el escudo */
  if (sp && (SAVE.spitKills||0) < 2 && R.zs.find(q => q.id === 'escupidor' && q.drop) === z) fitTxt(tr('TAB o ESPACIO y acertá la letra roja: el Escupidor muere en el acto.','TAB or SPACE and hit the red letter: the Spitter dies instantly.'), clamp(z.x, 100, W - 100), z.y + 8, 200, '#ffd0c8', 7);
  else if (!sp && (SAVE.shieldsBroken||0) < 3 && R.zs.find(q => q.shield > 0 && q.drop) === z) fitTxt(tr('TAB cuando se abre el aviso: acertá la letra y el escudo cae.','TAB when the prompt opens: hit the letter and the shield drops.'), clamp(z.x, 100, W - 100), z.y + 8, 200, '#e8e2d0', 7); }
function drawZ(z){ if (z.air){ if (z.air.delay > 0) return; const y0 = z.y; z.y = y0 - z.air.h; g.save(); g.translate(z.x, z.y); g.rotate(Math.sin(now*14 + z.ph)*.5); g.translate(-z.x, -z.y); drawZ2(z); g.restore(); z.y = y0; g.globalAlpha = .3; g.fillStyle = '#000'; g.beginPath(); g.ellipse(z.x, y0, 5, 1.5, 0, 0, 7); g.fill(); g.globalAlpha = 1; return; } drawZ2(z); }
function plagaAura(z){ const r = 40; g.save(); g.globalAlpha = .7; g.strokeStyle = '#c8322a'; g.lineWidth = 1; g.setLineDash([9, 13]); g.lineDashOffset = -now*6; g.beginPath(); g.arc(z.x, z.y - 4, r, 0, 7); g.stroke(); g.restore(); } // alcance del aura de la Plaga, como la foto
function drawZ2(z){ const boss = isBoss(z); if (z.id === 'plaga' && z.hp > 0 && !z.air) plagaAura(z); let spr = boss ? BSPR[z.boss.id] : ZSPR[z.id]; if (!boss && z.id === 'escudo' && !(z.shield > 0) && ZSPR.escudo0) spr = ZSPR.escudo0;
  const nf = spr.f.length; let fr = z.stun > 0 ? 0 : nf > 2 ? Math.floor(now*10 + z.ph*3) % nf : Math.floor(now*6 + z.ph) % 2;
  if (spr.giant){ const mv = Math.abs(z.x - (z.lx ?? z.x)) > .001; z.lx = z.x; if (mv && !(R && R.paused)){ const o = Math.floor(z.wf || 0); z.wf = (z.wf || 0) + (z.st === 'rush' ? .5 : .16); const nw = Math.floor(z.wf); if (nw !== o && nw % (nf/2) === 0 && R && R.mode){ R.shake = Math.max(R.shake || 0, .12); tone(55, .09, 'sine', .05); } } fr = Math.floor(z.wf || 0) % nf; z.still = mv ? 0 : (z.still || 0) + (R && R.paused ? 0 : 1/60); } // el gigante solo da pasos cuando avanza
  const growl = spr.growl && ((z.boss && z.boss.id === 'sirena' && R.prompt && R.prompt.kind === 'palabra') || (z.boss && z.boss.id === 'ciruja' && z.burn > 0));
  const idle = spr.giant && spr.fi && z.still > .12 && z.st !== 'rush' && z.st !== 'back'; // parado: respira (más rápido y hondo si está aturdido)
  if (idle){ const per = z.st === 'exposed' || z.stun > 0 ? 1.5 : z.st === 'charge' ? 2.2 : 3.6; z.brT = (z.brT || 0) + (R && R.paused ? 0 : 1/60)/per; fr = Math.floor(((z.brT + (z.ph || 0)*.37) % 1)*spr.fi.length); }
  let img = (idle ? (z.torn > 0 && spr.tornI ? (z.hit > 0 ? spr.tornWI : spr.tornI) : growl && spr.growlI ? (z.hit > 0 ? spr.growlWI : spr.growlI) : (z.hit > 0 ? spr.wi : spr.fi)) : z.torn > 0 && spr.torn ? (z.hit > 0 ? spr.tornW : spr.torn) : growl ? (z.hit > 0 ? spr.growlW : spr.growl) : (z.hit > 0 ? spr.w : spr.f))[fr];
  if (boss && z.acid && z.acid.length) img = acidStains(z, img); // manchas de ácido pintadas sobre el propio sprite
  const sc = boss ? (spr.sc || 1.4) : spr.ax != null ? zsc(z) : z.sz, w = img.width*sc, h = (spr.ax != null ? spr.body.h + 4 : img.height)*sc;
  g.globalAlpha = .3; g.fillStyle = '#000'; g.beginPath(); g.ellipse(z.x, z.y, (spr.ax != null ? spr.body.w*.6 : w*.35)*sc*(spr.ax != null ? 1 : 1/sc), 2*sc, 0, 0, 7); g.fill(); g.globalAlpha = 1;
  if (spr.ax != null){ g.drawImage(img, z.x - spr.ax*sc, z.y + 1 - spr.ay*sc, w, img.height*sc); if (z.burn > 0) burnFx(z, img, z.x - spr.ax*sc, z.y + 1 - spr.ay*sc, w, img.height*sc, z.x - 1*sc, z.y + 1, Math.max(6, h*.95), false); if (!R || !R.paused) walkFx(z, spr, fr, sc); }
  else if (spr.giant){ const dx = z.x - (z.fx0 ?? z.x); if (Math.abs(dx) > .02) z.faceR = dx > 0; z.fx0 = z.x; const sx = z.shakeT > 0 ? (Math.random() - .5)*4 : 0; // el gigante mira hacia donde camina
    if (z.faceR){ g.save(); g.translate(Math.round(z.x + sx), 0); g.scale(-1, 1); g.drawImage(img, Math.round(-w/2), Math.round(z.y - h + 1), Math.round(w), Math.round(h)); g.restore(); } else g.drawImage(img, Math.round(z.x - w/2 + sx), Math.round(z.y - h + 1), Math.round(w), Math.round(h));
    if (z.burn > 0) burnFx(z, img, Math.round(z.x - w/2 + sx), Math.round(z.y - h + 1), Math.round(w), Math.round(h), z.x + sx, z.y + 1, h, !!z.faceR); }
  else { g.drawImage(img, Math.round(z.x - w/2), Math.round(z.y - h + 1), Math.round(w), Math.round(h)); if (z.burn > 0) burnFx(z, img, Math.round(z.x - w/2), Math.round(z.y - h + 1), Math.round(w), Math.round(h), z.x, z.y + 1, h, false); }
  if (!boss && (z.buff > 0 || z.yell > 0 || z.mouth > 0)){ // gritado: el cuerpo se tiñe de rojo; el Gritón brilla amarillo en la boca mientras carga y grita
    const bx = spr.ax != null ? z.x - spr.ax*sc : Math.round(z.x - w/2), by = spr.ax != null ? z.y + 1 - spr.ay*sc : Math.round(z.y - h + 1), bw = spr.ax != null ? w : Math.round(w), bh = spr.ax != null ? img.height*sc : Math.round(h);
    if (z.buff > 0){ g.globalAlpha = .55*Math.min(1, z.buff/.4); g.drawImage(pvTint(img, '#b8402a'), bx, by, bw, bh); g.globalAlpha = 1; }
    if (z.yell > 0 || z.mouth > 0){ const hy = spr.ax != null ? z.y - (spr.body ? spr.body.h*.78 : 14)*sc : z.y - h*.72, hx = z.x - (spr.body ? spr.body.w*.42 : w*.3)*(spr.ax != null ? sc : 1), pul = z.yell > 0 ? .55 + .45*Math.sin(now*40) : 1, s2 = Math.max(3.2, (spr.body ? spr.body.w*.34 : w*.22)*(spr.ax != null ? sc : 1));
      g.globalAlpha = pul; rect(hx - s2, hy - s2*.6, s2*1.4, s2*1.2, '#f4f070'); rect(hx - s2 + 1, hy - s2*.6 + 1, s2*.6, s2*.5, '#fffcc0'); g.globalAlpha = 1; } }
  if (z.shield > 0){ if (spr.ax == null){ const sh = 14*sc; rect(z.x - w/2 - 1, z.y - sh - 3, 3*sc, sh, '#7a8490'); rect(z.x - w/2 - 1, z.y - sh - 3, 3*sc, 1, '#c8d0d8'); rect(z.x - w/2, z.y - sh*.6, 2*sc, 2, '#3a4250'); } z._shH = h; }
  if (z.id === 'escupidor') z._shH = h;
  if (z.frozen && !(z.stun > 0)) z.frozen = false; if (z.frost && !(z.slow > 0)) z.frost = false;
  if ((z.frozen || z.frost) && spr.ax != null){ g.globalAlpha = z.frozen ? 1 : .7; g.drawImage(iceImg(img), z.x - spr.ax*sc, z.y + 1 - spr.ay*sc, w, img.height*sc); g.globalAlpha = 1; }
  if (z.frozen || z.frost){ const pul = .5 + .5*Math.sin(now*5 + z.ph); snowflake(z.x, z.y - h - 7 - pul, z.frozen ? '#e8f6ff' : '#7ac8ff'); }
  else if (z.stun > 0) txt('✶', z.x, z.y - h - 3, '#9ad0ff', 8, 'center');
  if (z.herd) rect(z.x + 3, z.y - h - 4, 2, 2, '#c8a040'); if (z.aura) rect(z.x - 5, z.y - h - 4, 2, 2, '#ffe03a');
  if (!boss && z.hp < z.max) bar(z.x - 5, z.y - h - 2, 10, 1, z.hp/z.max, C.red, '#300');
  if (boss && z.boss.id === 'topadora') drawPlates(z, sc);
  if (boss && z.st === 'exposed') dizzyBirds(z.x - 4, z.y - 92*sc);
  if (boss && z.boss.id === 'quimico' && z.stream > 0 && z.x <= 330) drawAcidJet(z);
  if (boss && z.boss.id === 'sirena' && R.prompt && R.prompt.kind === 'palabra'){ const ax = z.x + 12, ay = z.y - 92; for (let i = 0; i < 3; i++){ const r = ((now*30 + i*9) % 27) + 3; g.globalAlpha = 1 - r/30; g.strokeStyle = '#9ad8ff'; g.lineWidth = 1; g.beginPath(); g.arc(ax, ay, r, Math.PI*.6, Math.PI*1.4); g.stroke(); g.beginPath(); g.arc(ax, ay, r, -Math.PI*.4, Math.PI*.4); g.stroke(); } g.globalAlpha = 1; } }
// placas de la Topadora: cuadros oscuros con borde celeste sobre el blindaje; la letra llega volando desde afuera
// y cuando entra al cuadro se pone blanca con esquinas (ese es el momento de tipearla). Si se escapa, cruz roja.
const PLATES = [[-9, -62], [7, -66], [-4, -47], [9, -46], [-9, -29], [6, -20]];
const PLATE_FROM = [[-46, 34], [44, -30], [-48, 18], [46, 26], [-40, 40], [44, 30]];
function drawPlates(z, sc){ if (!z.pl) return; const dr = z.drop, act = R.prompt && R.prompt.kind === 'embestida';
  const mir = z.faceR ? -1 : 1; z.pl.forEach((on, i) => { const [ox0, oy] = PLATES[i], ox = ox0*mir, cx = Math.round(z.x + ox*sc), cy = Math.round(z.y + oy*sc), x = cx - 5, y = cy - 5;
    if (!on){ rect(x + 2, y + 3, 6, 1, 'rgba(30,20,20,0.6)'); rect(x + 4, y + 5, 3, 1, 'rgba(30,20,20,0.6)'); return; }
    rect(x - 2, y - 2, 14, 14, '#1a1c20'); rect(x - 1, y - 1, 12, 12, '#7c828a'); rect(x - 1, y - 1, 12, 1, '#b4bcc4'); rect(x + 10, y, 1, 11, '#4a5058'); rect(x - 1, y + 10, 12, 1, '#4a5058');
    rect(x, y, 1, 1, '#d8d0b0'); rect(x + 9, y, 1, 1, '#d8d0b0'); rect(x, y + 9, 1, 1, '#d8d0b0'); rect(x + 9, y + 9, 1, 1, '#d8d0b0');
    g.globalAlpha = .9; rect(x + 1, y + 1, 8, 8, '#14171c'); g.globalAlpha = 1; g.strokeStyle = 'rgba(90,169,255,0.75)'; g.lineWidth = 1; g.strokeRect(x + .5, y + .5, 9, 9);
    if (!(act && dr && dr.pi === i)) return;
    if (dr.st === 'miss'){ g.strokeStyle = '#e04848'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x + 2, y + 2); g.lineTo(x + 8, y + 8); g.moveTo(x + 8, y + 2); g.lineTo(x + 2, y + 8); g.stroke(); return; }
    const arrive = SH_FALL*(1 - SH_WIN), f = Math.min(1, dr.t/arrive), e = 1 - Math.pow(1 - f, 2.2), fx = PLATE_FROM[i][0]*mir, fy = PLATE_FROM[i][1];
    if (f < 1){ const lx = cx + fx*(1 - e), ly = cy + fy*(1 - e) - Math.sin(Math.PI*e)*8; g.globalAlpha = .35; for (let k = 1; k < 4; k++){ const e2 = Math.max(0, e - k*.06); rect(cx + fx*(1 - e2) - .5, cy + fy*(1 - e2) - Math.sin(Math.PI*e2)*8, 1, 1, '#5aa9ff'); } g.globalAlpha = 1;
      drawGlyph(dr.ch, lx - 3, ly, 8, '#5aa9ff', true); return; }
    drawGlyph(dr.ch, cx - 3, cy, 8, '#ffffff', true); g.strokeStyle = '#ffffff'; g.lineWidth = 1;
    for (const [qx, qy, sx, sy] of [[x - 1, y - 1, 1, 1], [x + 11, y - 1, -1, 1], [x - 1, y + 11, 1, -1], [x + 11, y + 11, -1, -1]]){ g.beginPath(); g.moveTo(qx + .5, qy + .5 + sy*3); g.lineTo(qx + .5, qy + .5); g.lineTo(qx + .5 + sx*3, qy + .5); g.stroke(); } }); }
// fuego sobre el cuerpo del gigante: lenguas de llama que trepan, brasas y humo
function bossFire(z, sc){ const k = Math.min(1, z.burn/2), dir = z.faceR ? -1 : 1, pts = [[-6, -24, 7], [5, -38, 8], [-3, -52, 7], [7, -62, 6], [-8, -70, 5], [2, -12, 6]];
  g.globalAlpha = .28*k; const gl = g.createRadialGradient(z.x, z.y - 40, 4, z.x, z.y - 40, 46); gl.addColorStop(0, 'rgba(255,150,50,0.9)'); gl.addColorStop(1, 'rgba(255,80,20,0)'); g.fillStyle = gl; g.fillRect(z.x - 50, z.y - 95, 100, 100); g.globalAlpha = 1;
  pts.forEach(([ox, oy, r], i) => { const x = z.x + ox*sc*dir, y = z.y + oy*sc, fh = (r + 4*Math.sin(now*11 + i*1.7) + 2*Math.sin(now*27 + i))*k*1.4;
    for (let j = 0; j < 3; j++){ const fx = x - r*.4 + j*r*.4, fw = 2 + (j % 2), sway = Math.sin(now*8 + i + j)*2;
      g.fillStyle = '#c82a10'; g.beginPath(); g.moveTo(fx - fw, y); g.quadraticCurveTo(fx - fw*.5, y - fh*.6, fx + sway, y - fh); g.quadraticCurveTo(fx + fw*.5, y - fh*.6, fx + fw, y); g.fill();
      g.fillStyle = '#ff8a1a'; g.beginPath(); g.moveTo(fx - fw*.6, y); g.quadraticCurveTo(fx - fw*.3, y - fh*.45, fx + sway*.7, y - fh*.72); g.quadraticCurveTo(fx + fw*.3, y - fh*.45, fx + fw*.6, y); g.fill();
      g.fillStyle = '#ffe27a'; g.beginPath(); g.moveTo(fx - fw*.25, y); g.quadraticCurveTo(fx, y - fh*.3, fx + sway*.4, y - fh*.42); g.quadraticCurveTo(fx + fw*.2, y - fh*.2, fx + fw*.25, y); g.fill(); } });
  for (let i = 0; i < 6; i++){ const ph = (now*1.2 + i*.17) % 1; rect(z.x + Math.sin(i*5 + now*2)*12*sc, z.y - 30 - ph*60, 1, 1, ph < .5 ? '#ffe27a' : '#ff6a1a'); } // brasas
  for (let i = 0; i < 4; i++){ const ph = (now*.7 + i*.25) % 1; g.globalAlpha = .3*(1 - ph)*k; g.fillStyle = '#3a3430'; g.beginPath(); g.arc(z.x + Math.sin(now + i)*6, z.y - 80 - ph*30, 4 + ph*7, 0, 7); g.fill(); } g.globalAlpha = 1; } // humo
// aturdido: pajaritos y estrellitas girando arriba de la cabeza
function dizzyBirds(x, y){ g.globalAlpha = .55; g.strokeStyle = '#f2d24a'; g.lineWidth = .8; g.beginPath(); g.ellipse(x, y, 17, 5, 0, 0, 7); g.stroke(); g.globalAlpha = 1;
  for (let i = 0; i < 5; i++){ const a = now*4 + i*Math.PI*2/5, bx = Math.round(x + Math.cos(a)*17), by = Math.round(y + Math.sin(a)*5), front = Math.sin(a) > 0, fl = Math.floor(now*12 + i) % 2; g.globalAlpha = front ? 1 : .5;
    if (i % 2 === 0){ rect(bx - 3, by - 2, 6, 4, '#f2d24a'); rect(bx - 3, by + 1, 6, 1, '#c89a20'); rect(bx + 3, by - 1, 2, 1, '#e8862a'); rect(bx + 1, by - 1, 1, 1, '#1a1a1a'); rect(bx - 2, by - 3 - fl, 3, 1, '#ffe27a'); rect(bx - 1, by - 4 - fl, 1, 1, '#ffe27a'); } // pajarito
    else { rect(bx, by - 3, 1, 7, '#fff6c8'); rect(bx - 3, by, 7, 1, '#fff6c8'); rect(bx - 1, by - 1, 3, 3, '#ffd84a'); } } // estrellita
  g.globalAlpha = 1; }
// chorro de ácido: un arco de líquido que sale de la lanza, se afina, se deshace en gotas y salpica al caer
// manchas de ácido sobre el Químico: aparecen fuertes, chorrean y se desvanecen cuando se termina el daño
function acidStains(z, img){ const c = z._acidC && z._acidC.width === img.width && z._acidC.height === img.height ? z._acidC : (z._acidC = cnv(img.width, img.height)), x = c.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0); x.globalCompositeOperation = 'source-atop'; // solo se pinta donde hay químico
  const W2 = img.width, H2 = img.height, hs = n => { let h = n*2654435761 >>> 0; h ^= h >>> 15; return (h >>> 0)/4294967296; };
  for (const a of z.acid){ const al = Math.min(1, a.t/1.1)*Math.min(1, (a.max - a.t)/.15 + .25), grow = Math.min(1, (a.max - a.t)/.35);
    for (const s of a.sp){ const cx = s.u*W2, cy = s.v*H2, r = s.r*(.55 + .45*grow);
      for (let yy = Math.floor(cy - r - 1); yy <= cy + r + 1; yy++) for (let xx = Math.floor(cx - r - 1); xx <= cx + r + 1; xx++){ // mancha pixelada e irregular, como el resto del sprite
        const ang = Math.atan2(yy - cy, xx - cx), edge = r*(.7 + .45*hs(s.s + Math.round((ang + 3.2)*2.2))), d = Math.hypot(xx + .5 - cx, (yy + .5 - cy)*1.15)/edge; if (d > 1) continue;
        x.globalAlpha = al*(d > .78 ? .55 : .72); x.fillStyle = d > .78 ? '#3f7a22' : d > .4 ? '#6cb83a' : '#8fd352'; x.fillRect(xx, yy, 1, 1); }
      if (s.d){ const dl = s.d*Math.min(1, (a.max - a.t)/1.4); x.globalAlpha = .8*al; x.fillStyle = '#5ac030'; x.fillRect(Math.round(cx + r*.2), Math.round(cy), 1, Math.round(dl)); x.fillStyle = '#8ae850'; x.fillRect(Math.round(cx + r*.2), Math.round(cy + dl), 1, 1); }
      x.globalAlpha = .7*al; x.fillStyle = '#d8ffb0'; x.fillRect(Math.round(cx - r*.3), Math.round(cy - r*.3), 1, 1); if (((now*6 + s.s) | 0) % 5 === 0){ x.fillStyle = '#eaffd0'; x.fillRect(Math.round(cx + r*.3), Math.round(cy - r*.1), 1, 1); } } }
  x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; return c; }
function drawAcidJet(z){ const F = z.first ? 1 : 0, x0 = z.x - 35.4, y0 = z.y - 44.4, /* sale de la punta de la lanza de la manguera */ x1 = x0 - (x0 - R.wallX - 8)*z.stream, y1 = z.y - 1, n = Math.max(8, Math.round((x0 - x1)/1.2));
  const P = t => [x0 + (x1 - x0)*t, y0 - (10 - F*7)*Math.sin(Math.PI*t)*Math.min(1, z.stream*2) + (y1 - y0)*Math.pow(t, F ? 2.6 : 2)];
  if (F){ /* primer chorro: sale a presión, más grueso, más recto y con rocío */ for (let k = 0; k < 14; k++){ const ph = ((now*4 + k*.071) % 1), [px, py] = P(Math.min(1, ph*1.05)); g.globalAlpha = .7*(1 - ph*.6); rect(px + Math.sin(k*3 + now*20)*2.4, py + Math.cos(k*5 + now*17)*2.4, 1, 1, k % 3 ? '#c8ff7a' : '#ffffff'); }
    for (let k = 0; k < 4; k++){ const ph = ((now*5 + k*.25) % 1); g.globalAlpha = (1 - ph)*.7; g.strokeStyle = '#d8ff9a'; g.lineWidth = .8; g.beginPath(); g.arc(x0, y0, 2 + ph*6, Math.PI*.6, Math.PI*1.4); g.stroke(); } g.globalAlpha = 1; }
  for (let i = 0; i < n; i++){ const t = i/n, [px, py] = P(t), wob = Math.sin(t*30 - now*22)*(.5 - F*.3), w = (2.6 - t*1.2 + Math.sin(t*50 + now*30)*.4)*(1 + F*.9);
    if (t > .55 && ((i*7 + Math.floor(now*30)) % 9) < 2) continue;
    g.globalAlpha = .55; rect(px, py + wob - w/2 - .5, 1.5, w + 1, F ? '#3a9a20' : '#2e7a18'); g.globalAlpha = .9; rect(px, py + wob - w/2, 1.5, w, F ? '#a8f050' : '#7ad83a'); g.globalAlpha = 1; rect(px, py + wob - .5 - F*.5, 1.5, 1 + F, (i + Math.floor(now*40)) % 6 ? (F ? '#eaffc0' : '#b8f070') : '#ffffff'); }
  for (let k = 0; k < 9; k++){ const t = ((now*1.3 + k*.137) % 1), [px, py] = P(.25 + t*.75), dy = ((now*60 + k*13) % 10); g.globalAlpha = .85; rect(px + Math.sin(k)*2, py + dy, 1, 1 + (k % 2), '#8ae048'); g.globalAlpha = 1; }
  for (let k = 0; k < 10; k++){ const a = Math.PI + (k/9)*Math.PI, ph = ((now*3 + k*.31) % 1), r = 2 + ph*9; g.globalAlpha = 1 - ph; rect(x1 + Math.cos(a)*r, y1 + Math.sin(a)*r*.6, 1, 1, k % 3 ? '#9aef50' : '#e8ffc8'); } g.globalAlpha = 1;
  g.globalAlpha = .55; g.fillStyle = '#4aa024'; g.beginPath(); g.ellipse(x1, y1 + 1, 6, 1.8, 0, 0, 7); g.fill(); g.globalAlpha = .7; rect(x1 - 3, y1, 3, 1, '#c8ff8a'); g.globalAlpha = 1;
  for (let k = 0; k < 3; k++){ const ph = ((now*.9 + k*.33) % 1); g.globalAlpha = (1 - ph)*.35; g.fillStyle = '#9ad860'; g.beginPath(); g.arc(x1 + 2 + k*2, y1 - 3 - ph*12, 2 + ph*3, 0, 7); g.fill(); } g.globalAlpha = 1; }
// charcos corrosivos: mancha irregular con borde oscuro, brillo y burbujas que revientan
function puddleImg(p){ if (p.img) return p.img; const c = cnv(36, 16), x = c.getContext('2d'); let a = ((p.x*7 + p.y*13) | 0) + 11; const r = () => (a = (a*16807 + 7) % 2147483647)/2147483647;
  const blobs = [[18, 8, 13, 5.5]]; for (let i = 0; i < 6; i++) blobs.push([8 + r()*20, 5 + r()*6, 3 + r()*6, 2 + r()*2.5]);
  const fill = (grow, col) => { x.fillStyle = col; for (const [bx, by, rx, ry] of blobs){ x.beginPath(); x.ellipse(bx, by, rx + grow, Math.max(.5, ry + grow*.5), 0, 0, 7); x.fill(); } };
  fill(1, '#1e3a10'); fill(0, '#3e8a1e'); fill(-1.4, '#5ab82c'); x.fillStyle = '#7ad83a'; x.beginPath(); x.ellipse(16, 7, 6, 2, 0, 0, 7); x.fill();
  x.fillStyle = 'rgba(230,255,200,0.75)'; x.fillRect(11, 6, 4, 1); x.fillRect(21, 8, 2, 1); x.fillRect(14, 9, 1, 1);
  for (let i = 0; i < 5; i++){ x.fillStyle = '#1e3a10'; x.fillRect(Math.round(4 + r()*28), Math.round(3 + r()*10), 2, 1); } return p.img = c; }
function drawPuddle(p){ const im = puddleImg(p); g.globalAlpha = .9; g.drawImage(im, Math.round(p.x - 18), Math.round(p.y - 8)); g.globalAlpha = 1;
  for (let k = 0; k < 3; k++){ const ph = ((now*1.4 + k*.37 + p.x*.01) % 1), bx = p.x - 8 + ((k*11 + Math.floor(p.y)) % 16), by = p.y - 1 + (k % 2); if (ph < .8){ g.strokeStyle = 'rgba(200,255,150,' + (.9 - ph) + ')'; g.lineWidth = .8; g.beginPath(); g.arc(bx, by - ph*1.5, .6 + ph*1.6, 0, 7); g.stroke(); } }
}
function drawPuddleKey(p){ const tab = R.prompt && R.prompt.kind === 'charcos' && R.prompt.tabbed; rect(p.x - 5, p.y - 19, 10, 10, tab ? '#eaffc0' : 'rgba(10,20,8,0.85)'); g.strokeStyle = '#7ad83a'; g.lineWidth = 1; g.strokeRect(p.x - 4.5, p.y - 18.5, 9, 9); drawGlyph(p.key, p.x - 3, p.y - 14, 7, tab ? '#1a3a10' : '#b8f070', true); rect(p.x, p.y - 9, 1, 3, '#7ad83a'); }

// muerte de los zombis (como el video): golpe con destello, cae hacia adelante acelerando, rebota contra el piso, la sangre sale en arco
// y forma un charco; el cuerpo se aplasta contra el suelo, se oscurece y queda tirado (al final se estampa en el piso)
function deathBlood(d){ if (!d.bl){ const px = [], w = 4 + Math.floor(Math.random()*3), h = 7 + Math.floor(Math.random()*4);
    for (let yy = 0; yy < h; yy++){ const off = Math.round((Math.random() - .5)*2), ww = Math.max(2, Math.round(w*(1 - Math.abs(yy - h*.45)/(h*.8)) + (Math.random() - .5)*2)); for (let xx = 0; xx < ww; xx++) px.push([xx - Math.floor(ww/2) + off, yy, Math.random() < .35 ? '#4e0707' : Math.random() < .5 ? '#7a0e0e' : '#640a0a']); }
    for (let k = 0; k < 4; k++) px.push([Math.round((Math.random() - .5)*9), Math.round(Math.random()*h), '#5a0808']); d.bl = {px, h}; } return d.bl; }
function deathPose(c, d, t, final){ const spr = d.spr, img = spr.f[0], sc = d.sc, S = spr.ax != null ? {ox:spr.ax*sc, oy:spr.ay*sc - 1, w:img.width*sc, h:img.height*sc, bw:spr.body ? spr.body.w*sc : img.width*sc*.5, bh:spr.body ? (spr.body.h + 4)*sc : img.height*sc}
      : {ox:img.width*sc/2, oy:img.height*sc - 1, w:img.width*sc, h:img.height*sc, bw:img.width*sc*.5, bh:img.height*sc};
  const gx = Math.round(d.x), gy = Math.round(d.y), bh = Math.max(6, S.bh), ease = v => v*v*(3 - 2*v), F0 = .08, F1 = .26, LD = .34, S0 = .55, S1 = .85;
  let ang = 0, sq = 1, dx = 0, dark = 0;
  if (t < F0) dx = 1.2*(t/F0); else if (t < F1){ const v = (t - F0)/(F1 - F0); ang = -(Math.PI/2)*v*v; dx = 1.2 + v*1.5; }
  else if (t < LD){ const v = (t - F1)/(LD - F1); ang = -Math.PI/2 + Math.sin(v*Math.PI)*.16; sq = 1 - .18*Math.sin(v*Math.PI); dx = 2.7; }
  else { ang = -Math.PI/2; dx = 2.7; const v = clamp((t - S0)/(S1 - S0), 0, 1); sq = 1 - .8*ease(v); dark = .45*ease(v); }
  const B = SAVE.opts.blood ? deathBlood(d) : null, bk = clamp((t - .3)/.45, 0, 1);
  if (B && bk > 0) for (const [px, py, col] of B.px){ if (py > B.h*bk + 1) continue; c.fillStyle = col; c.fillRect(gx + 5 + px, gy - 2 + py, 1, 1); } // charco a los pies
  if (B && !final && t > .05 && t < .5){ c.fillStyle = '#8a1010'; for (let k = 0; k < 7; k++){ const tt = t - .05 - k*.025; if (tt <= 0) continue; const px = gx + 2 + (18 + k*5)*tt, py = gy - bh*.55 + (-26 + k*3)*tt + 140*tt*tt; if (py < gy - 1) c.fillRect(Math.round(px), Math.round(py), 1, 1); } }
  c.save(); c.beginPath(); c.rect(gx - 60, gy - 80, 140, 81); c.clip(); const lift = -S.bw*.5*Math.min(1, -ang/(Math.PI/2));
  c.translate(gx + dx, gy + lift*(t >= F1 ? sq : 1)); c.rotate(ang); if (t >= F1) c.scale(sq, 1); c.drawImage(img, -S.ox, -S.oy, S.w, S.h);
  if (t < .1){ c.globalAlpha = .35*(1 - t/.1); c.drawImage(pvTint(img, '#ffffff'), -S.ox, -S.oy, S.w, S.h); }
  if (dark > 0){ c.globalAlpha = dark; c.drawImage(pvTint(img, '#1c120c'), -S.ox, -S.oy, S.w, S.h); }
  c.globalAlpha = 1; c.restore();
  if (t >= F1){ const L = bh, fl = t < S0 ? Math.sin((t - F1)*30)*1.2 : 0; c.globalAlpha = .55; c.fillStyle = '#000'; c.fillRect(Math.round(gx + dx - L), gy + 1, Math.round(L) + 3, 1);
    c.globalAlpha = 1 - dark*.6; c.fillStyle = '#6a9a5a'; c.fillRect(Math.round(gx + dx - L - 3), Math.round(gy - 1 + fl*.5), 3, 1); c.fillStyle = '#4a6a3a'; c.fillRect(Math.round(gx + dx - L - 4), Math.round(gy - 2 + fl), 1, 2);
    c.globalAlpha = 1; c.fillStyle = '#8a8a8a'; c.fillRect(Math.round(gx + dx + 3), gy - 2, 1, 1); } }
function drawDying(d){ if (!d.boss) return deathPose(g, d, d.t, false); const img = d.spr.f[0], w = img.width*d.sc, h = img.height*d.sc, t = d.t;
  // 1) cae de costado con un rebote  2) queda tirado entero  3) se aplasta y oscurece hasta ser parte del piso
  const fall = Math.min(1, t/.14), ease = 1 - Math.pow(1 - fall, 3), bounce = t > .14 && t < .26 ? Math.sin((t - .14)/.12*Math.PI)*1.2 : 0;
  const flat = clamp((t - .62)/(DIE_T - .62), 0, 1), sy = 1 - flat*.68;
  g.save(); g.translate(Math.round(d.x), Math.round(d.y - bounce)); g.rotate(-ease*Math.PI/2);
  if (t < .14 + .03){ g.drawImage(d.spr.w[0], -w/2, -h, w, h); } // destello blanco del impacto
  else { g.scale(sy, 1); g.drawImage(img, -w/2, -h, w, h); if (flat > 0){ g.globalAlpha = flat*.6; g.drawImage(d.spr.dead, -w/2, -h, w, h); } }
  g.restore(); g.globalAlpha = 1; }

function drawAlly(){ if (!R || !R.ally) return; const b = Math.sin(now*2.4 + 1) > 0 ? 1 : 0, [ax, ay] = allyPos(); drawArmed(g, R.ally.ch, ax, ay, b, R.ally.aim || 0, 1, 0, 0, now - (R.ally.shotT ?? -9)); }
function drawPlayer(){ const b = Math.sin(now*2.4) > 0 ? 1 : 0; const pet = cosOf(R.ch.id).animal; if (pet) PET.draw(g, pet, R.px - 19, R.py + 3, now, 'back'); drawArmed(g, R.ch, R.px, R.py, b, R.aim, .7, R.recoil, R.flash, now - (R.shotT ?? -9)); if (pet) PET.draw(g, pet, R.px - 19, R.py + 3, now); } // la mascota va a la izquierda, sin tocar al personaje

const BACKD = {}; function backdrop(m){ const k = m.name + cv.width + 'x' + cv.height; if (!BACKD[k]){ const c = cnv(Math.max(1, cv.width >> 2), Math.max(1, cv.height >> 2)), x = c.getContext('2d'), s = Math.max(c.width/W, c.height/(BOT - TOP)) * 1.08;
    x.filter = 'blur(3px) brightness(.45) saturate(.8)'; x.drawImage(mapCanvas(m), 0, TOP*MAPK, W*MAPK, (BOT - TOP)*MAPK, (c.width - W*s)/2, (c.height - (BOT - TOP)*s)/2, W*s, (BOT - TOP)*s); BACKD[k] = c; } return BACKD[k]; }
function drawScene(dt){ if (R && R.zs){ let n = 0; for (const z of R.zs) if (z.burn > 0 && z.hp > 0) n++; R._burnN = n; }
  if (g._cl){ g.restore(); g._cl = false; }
  g.setTransform(1,0,0,1,0,0); g.imageSmoothingEnabled = true; g.fillStyle = '#0c0817'; g.fillRect(0, 0, cv.width, cv.height);
  if (R && R.map && (OX > 0 || OY > 0)) g.drawImage(backdrop(R.map), 0, 0, cv.width, cv.height); // alrededor, el mismo mapa desenfocado: nada de barras negras
  g.setTransform(SCALE,0,0,SCALEY,OX,OY); g.textRendering = 'geometricPrecision'; g.imageSmoothingEnabled = false;
  if (R && (OX > 0 || OY > 0)){ g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip(); g._cl = true; } /* nada del juego se dibuja fuera de su recuadro (en el celu, abajo va la barra táctil) */
  if (!R){ const s = H/(BOT - TOP); g.save(); g.translate(-(W*s - W)/2, -TOP*s); g.scale(s, s); drawMenuBg(dt); g.restore(); return; } // el mapa entero (sin la franja del HUD) ocupando toda la pantalla
  g.save(); if (R.shake > 0 && !R.paused){ R.shake -= 1/60; g.translate((Math.random() - .5)*4*R.shake/.35, (Math.random() - .5)*4*R.shake/.35); }
  g.save(); g.scale(1, WK); // el mapa se estira hasta el borde del panel (sin repetir el suelo)
  drawMapBg(R.map);
  if (R.boss && R.boss.puddles) for (const p of R.boss.puddles) drawPuddle(p); drawGas();
  if (R.alambre > 0){ for (let y=R.lane[0]; y<R.lane[1]; y+=6){ rect(R.wallX + 10, y, 30, 1, '#8a8a8a'); rect(R.wallX + 12 + (y%12), y-1, 2, 3, '#bcbcbc'); } }
  for (const tr of R.traps) drawTrap(tr, false);
  if (R.senuelo){ rect(R.wallX + 60, R.senuelo.y - 6, 6, 6, '#3a3a3a'); if (Math.sin(now*10) > 0) rect(R.wallX + 62, R.senuelo.y - 8, 2, 2, C.red); }
  for (const t of R.turrets) footMarks(t.id, t.x, t.y);
  for (const p of R.fx) if (p.tdust) drawPlaceFx(p);
  for (const t of R.turrets) drawTurret(t, false);
  for (const p of R.fx) if (p.tsnap) drawPlaceFx(p);
  if (R.placing != null && R.ghost && R.inv[R.placing] && ITEM[R.inv[R.placing].id].turret){ const id = R.inv[R.placing].id, gh = R.ghost, far = gh.x > PLACE_MAX, clash = !far && turretClash(id, gh.x, gh.y);
    footGhost(id, gh.x, gh.y, far || clash, far ? tr('DEMASIADO LEJOS','TOO FAR') : clash ? tr('YA HAY ALGO AHÍ','SOMETHING IS THERE') : ''); ghostTurret(id, gh.x, gh.y, far || clash); }
  else if (R.placing != null && R.ghost && R.inv[R.placing]){ const id = R.inv[R.placing].id, it = ITEM[id], gh = R.ghost, far = gh.x > PLACE_MAX;
    g.globalAlpha = .5; for (let y = R.lane[0] - 8; y < R.lane[1] + 4; y += 6) rect(PLACE_MAX, y, 1, 3, far ? '#ff4a4a' : '#ffffff'); g.globalAlpha = .07; rect(PLACE_MAX, R.lane[0] - 8, W - PLACE_MAX, R.lane[1] - R.lane[0] + 12, '#ff2a2a'); g.globalAlpha = 1;
    if (far){ g.save(); g.globalAlpha = .4; } /* antes usaba un filtro de color sobre todo el lienzo: congelaba el juego */
    if (it.turret) drawTurret({id, x:gh.x, y:gh.y, s:it.turret, aim:0}, true); else drawTrap({kind:id, x:gh.x, y:gh.y, st:'armed', h:id === 'sacos' || id === 'alambre' ? sacosH() : it.strip ? it.strip*PX : 0, hp:60}, true);
    if (far){ g.restore(); g.globalAlpha = 1; g.strokeStyle = '#ff4a4a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(gh.x - 5, gh.y - 5); g.lineTo(gh.x + 5, gh.y + 5); g.moveTo(gh.x + 5, gh.y - 5); g.lineTo(gh.x - 5, gh.y + 5); g.stroke();
 } }
  if (R.mode === 'classic') drawBarricade(); else { for (let y=R.lane[0]-10; y<R.lane[1]+4; y+=6) rect(R.wallX + 6, y, 2, 3, R.wire > 30 ? '#8a94a3' : C.red); }
  const ents = R.zs.filter(z => !isBoss(z)).map(z => ({y:z.y, z})); for (const d of R.dying) ents.push({y:d.y - .5, d}); for (const pr of (R.map.props || [])) ents.push({y:pr.baseY, pr});
  ents.sort((a,b) => a.y-b.y); for (const e of ents){ if (e.z) drawZ(e.z); else if (e.d) drawDying(e.d); else DK_DRAWPROP(g, e.pr, now); }
  drawWalkFx();
  if (R.map.fg) R.map.fg(g, now);
  drawAlly(); drawPlayer();
  for (const z of R.zs) if (isBoss(z)) drawZ(z); // los jefes gigantes van por encima de todo
  if (R.flame) drawFlame(R.flame);
  for (const p of R.fx) if (p.nuke){ g.globalAlpha = 1; drawNukeFx(p); g.globalAlpha = 1; } // la bomba que cae y el hongo tapan árboles y objetos
  for (const z of R.zs) if ((z.shield > 0 || (z.id === 'escupidor' && z.drop)) && z.hp > 0 && !z.air && z._shH) drawShieldPrompt(z, z._shH); // el cuadro azul y su letra nunca quedan tapados por árboles u objetos
  for (const b of R.bullets) if (b.bounced){ g.strokeStyle = 'rgba(255,240,160,0.9)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(b.x - b.vx*.03, b.y - b.vy*.03); g.lineTo(b.x, b.y); g.stroke(); rect(b.x - 1, b.y - 1, 2, 2, '#ffffff'); }
  for (const b of R.bullets){ if (b.kind === 'perdigon' && R.ch.id === 'bombero'){ shellTracer(b); continue; } const a = Math.atan2(b.vy, b.vx), l = b.kind === 'perdigon' ? 2 : b.red ? 6 : 4; g.strokeStyle = b.red ? 'rgba(255,60,40,0.8)' : 'rgba(255,220,140,0.45)'; g.lineWidth = b.red ? 1.6 : 1; g.beginPath(); g.moveTo(b.x - Math.cos(a)*l*2, b.y - Math.sin(a)*l*2); g.lineTo(b.x, b.y); g.stroke(); rect(b.x - 1, b.y - .5, 2, 1.5, b.red ? '#ff3a2a' : b.ice ? '#bff0ff' : b.kind === 'perdigon' ? '#ffd27a' : '#fff4c0'); }
  for (const p of R.projs){ if (p.cx === undefined) continue; if (p.kind === 'cohete'){ drawMissile(p, true); } else if (p.kind === 'misil'){ drawMissile(p, false); } else if (p.kind === 'granada'){ drawStunGrenade(p); } else rect(p.cx-2, p.cy-1, 4, 3, '#9ad13a'); }
  for (const p of R.fx){ const a = clamp(p.t/p.l, 0, 1); g.globalAlpha = a;
    if (p.bolt){ drawBolt(p, a); continue; } if (p.strike){ drawStrike(p, a); continue; } if (p.boom){ drawBoom(p); continue; } if (p.smoke){ drawSmoke(p); continue; } if (p.spark){ drawSpark(p, a); continue; } if (p.ricochet){ drawRicochet(p, a); continue; }
    if (p.ring){ g.strokeStyle = p.col; g.lineWidth = 1.5; g.beginPath(); g.arc(p.x, p.y, p.r*(1 - a*.6), 0, 7); g.stroke(); }
    if (p.stunfx){ drawStunFx(p); continue; }
    if (p.tdust || p.tsnap) continue;
    if (p.nuke) continue; // la bomba nuclear se dibuja arriba de todo (más abajo)
    if (p.quar){ const e = p.l - p.t, f = e/p.l; // nube verde: destello pálido, bocanadas con luz y sombra, y al final se rompe en manchas de bloques
      const blob = (cx, cy, rr, col, sd, holes) => { const ry = rr*.82; for (let yy = -Math.ceil(ry); yy <= Math.ceil(ry); yy++){ const row = Math.round(cy) + yy, w0 = rr*Math.sqrt(Math.max(0, 1 - (yy/ry)**2)); if (w0 < .5) continue;
          const j0 = ((sd*131 + row*17) % 7)/7 - .5, xl = Math.round(cx - w0 - j0*1.5), xr = Math.round(cx + w0 + j0*1.2); g.fillStyle = col;
          if (!holes){ g.fillRect(xl, row - .2, xr - xl, 1.4); continue; }
          for (let xx = xl; xx < xr; xx += 3){ const h = ((Math.floor(xx/4)*73856093) ^ (Math.floor(row/3)*19349663) ^ sd) >>> 0; if ((h % 1000)/1000 > holes) g.fillRect(xx, row - .2, 3, 1.4); } } };
      if (e < .07){ g.globalAlpha = 1; for (const q of p.P.slice(0, 7)) blob(p.x + q.ox*.45, p.y + q.oy*.45, q.r*.75, '#e6ffcc', q.sd, 0); }
      else { const k = Math.min(1, (e - .04)/.22), grow = 1 - Math.pow(1 - k, 2.5), late = Math.max(0, (f - .45)/.55), drift = e;
        const flash = Math.max(0, 1 - (e - .07)/.12);
        g.globalAlpha = Math.max(0, .9 - late*.9);
        for (const q of p.P){ if (e < q.dl) continue; const cx = p.x + q.ox*(.6 + .4*grow) + q.vx*drift, cy = p.y + q.oy*(.6 + .4*grow) + q.vy*drift, rr = q.r*(.55 + .45*grow)*(1 + late*.25);
          blob(cx + 1, cy + 1.5, rr, '#1f4a16', q.sd, late*.9); }
        for (const q of p.P){ if (e < q.dl) continue; const cx = p.x + q.ox*(.6 + .4*grow) + q.vx*drift, cy = p.y + q.oy*(.6 + .4*grow) + q.vy*drift, rr = q.r*(.55 + .45*grow)*(1 + late*.25);
          blob(cx, cy, rr*.92, flash > 0 ? (flash > .5 ? '#c8f0a0' : '#6ab846') : late > .3 ? '#3f8a2c' : '#4a9a32', q.sd + 1, late*.95);
          if (late < .7){ g.globalAlpha = Math.max(0, .8 - late*1.2); blob(cx - rr*.28, cy - rr*.3, rr*.42, late > .2 ? '#6aba48' : '#9ae070', q.sd + 2, late); g.globalAlpha = Math.max(0, .9 - late*.9); } }
        g.globalAlpha = Math.max(0, 1 - f*1.3); for (const d of p.D){ const tt = Math.min(e, .5); rect(Math.round(p.x + d.vx*tt), Math.round(p.y + d.vy*tt + 60*tt*tt), d.s, d.s, '#7ad04e'); } }
      g.globalAlpha = 1; }
    if (p.yell){ const k = 1 - a, rr = 5 + p.r*(1 - Math.pow(1 - k, 2.2)), n = Math.max(40, Math.round(rr*4.2)); g.globalAlpha = Math.min(1, a*1.6)*.85; // onda del grito: aro de cuadraditos amarillos que se agranda y se apaga
      for (let i = 0; i < n; i++){ const t = i/n*Math.PI*2; rect(Math.round(p.x + Math.cos(t)*rr) - 1, Math.round(p.y + Math.sin(t)*rr*.72) - 1, 2.5, 2.5, k < .35 ? '#f0f070' : '#c8c85a'); } }
    else if (p.line){ g.strokeStyle = p.col; g.lineWidth = 1; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x2, p.y2); g.stroke(); }
    else if (p.text){ txt(p.text, p.x, p.y, p.col, 9, 'center'); } else rect(p.x, p.y, p.s, p.s, p.col); }
  g.globalAlpha = 1;

  if (R.staticT > 0){ for (let i=0;i<500;i++){ g.fillStyle = Math.random() < .5 ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.3)'; g.fillRect(Math.random()*W, TOP + Math.random()*(BOT-TOP), 2, 1); } }
  if (R.flashT > 0){ g.fillStyle = `rgba(220,235,255,${Math.min(.35, R.flashT*2.5)})`; g.fillRect(0, 0, W, H); }
  if (R.hurt > 0){ g.fillStyle = 'rgba(200,30,30,'+(R.hurt*.4)+')'; g.fillRect(0,0,W,H); }
  if (R.boss && R.boss.puddles) for (const p of R.boss.puddles) drawPuddleKey(p); /* las letras de los charcos del Químico van arriba de todo: nada las tapa */
  if (R.shMode || (R.prompt && R.prompt.tabbed)) tabModeFx();
  if (R.placing != null && R.ghost && R.ghost.x > PLACE_MAX && !(R.inv[R.placing] && ITEM[R.inv[R.placing].id].turret)){ const gh = R.ghost, ty = Math.max(TOP + 8, gh.y - 22); rect(gh.x - 54, ty - 7, 108, 13, 'rgba(60,0,0,.85)'); g.strokeStyle = '#ff4a4a'; g.lineWidth = 1; g.strokeRect(gh.x - 53.5, ty - 6.5, 107, 12); fitTxt(tr('MUY LEJOS PARA COLOCARLO','TOO FAR TO PLACE IT'), gh.x, ty, 100, '#ff7a7a', 8, true); }
  g.restore(); g.restore(); hud();
}

// MODO TAB: el campo se tiñe de celeste, un marco que late y un cartel arriba, para que se note siempre que estás en ese modo
function tabModeFx(){ const a = .6 + .3*Math.sin(now*7), y0 = TOP + 1, h = BOT - TOP - 2; g.save();
  g.globalAlpha = .13; g.fillStyle = '#2ad8ff'; g.fillRect(0, y0, W, h); g.globalAlpha = a; g.strokeStyle = '#5ae8ff'; g.lineWidth = 2; g.strokeRect(2, y0 + 1, W - 4, h - 2);
  g.fillStyle = '#5ae8ff'; for (const [cx, cy, sx, sy] of [[2, y0 + 1, 1, 1], [W - 2, y0 + 1, -1, 1], [2, y0 + h - 1, 1, -1], [W - 2, y0 + h - 1, -1, -1]]){ g.fillRect(cx, cy, 14*sx, 3*sy); g.fillRect(cx, cy, 3*sx, 14*sy); }
  g.globalAlpha = .9; const lab = tr('MODO TAB','TAB MODE') + (R.shMode ? tr(' · ESCUDOS',' · SHIELDS') : ''), sub = tr('TAB o ESPACIO para salir','TAB or SPACE to leave'), w = Math.max(tw(lab, 9, true), tw(sub, 6)) + 16;
  rect(W/2 - w/2, y0 + 4, w, 21, '#06222c'); g.globalAlpha = a; g.strokeStyle = '#5ae8ff'; g.lineWidth = 1; g.strokeRect(W/2 - w/2 + .5, y0 + 4.5, w - 1, 20); g.globalAlpha = 1;
  txt(lab, W/2, y0 + 11, '#9af4ff', 9, 'center', true); txt(sub, W/2, y0 + 20, '#c8f4ff', 6, 'center'); g.restore(); }
function hud(){
  if (R.mode !== 'classic'){ endlessHud(); return; }
  g.fillStyle = 'rgba(12,8,23,0.55)'; g.fillRect(0, 0, W, TOP);
  const items = R.mode === 'classic' ? [[tr('OLEADA ','WAVE ')+(R.ff ? (R.ff.wave || 1) : R.gate ? R.wave + 1 : R.wave), C.ink],['COMBO '+R.combo+'X', C.ink],[tr('PPM ','WPM ')+wpm(), C.ink],[tr('PRECISIÓN ','ACCURACY ')+acc()+'%', C.ink],[tr('PUNTOS ','SCORE ')+R.score, C.ink],[tr('ZOMBIS ','ZOMBIES ')+Math.min(R.waveTotal || 0, R.queue.length + R.zs.filter(z => z.hp > 0 && !isBoss(z)).length)+'/'+(R.waveTotal || 0), '#d86a5a'],['$ '+R.pesos+' PESOS', C.gold]]
    : [[tr('TIEMPO ','TIME ')+fmtT(R.time), C.ink],['COMBO '+R.combo+'X', C.ink],[tr('PPM ','WPM ')+wpm(), C.ink],[tr('PRECISIÓN ','ACCURACY ')+acc()+'%', C.ink],[tr('PUNTOS ','SCORE ')+R.score, C.ink],[tr('GIRO ','SPIN ')+(R.spin < .25 ? tr('FRÍO','COLD') : R.spin < .5 ? tr('TIBIO','WARM') : R.spin < .8 ? tr('CALIENTE','HOT') : tr('MÁXIMO','MAX')), R.spin < .25 ? '#7ac8ff' : C.amber]];
  const sw = (W - 24)/items.length; items.forEach((it,i) => fitTxt(it[0], 12 + sw*i + sw/2, 7, sw - 6, it[1], 11));
  txt(tr('ESC · PAUSA','ESC · PAUSE'), W-4, TOP+6, '#ffffff66', 8, 'right');
  if (R.mode === 'classic'){ const arm = [R.baliza && 'BALIZA', R.adren > 0 && 'ADRENALINA '+Math.ceil(R.adren)+'s', R.generador && 'GENERADOR', R.blindaje && 'BLINDAJE', R.sirena && 'SIRENA', R.engineer && 'ZAPADOR'].filter(Boolean); if (arm.length) txt(arm.join(' · '), 4, TOP+6, C.teal, 8); }
  if (R.boss) bossPanel();
  if (R.ff && !R.loading) ffOverlay();
  if (R.gate && !R.loading){ const a = .75 + .25*Math.sin(performance.now()/260); g.globalAlpha = .55; rect(0, 70, W, 40, '#000'); g.globalAlpha = a; fitTxt(tr('ESCRIBÍ','TYPE')+' '+R.gate.w.join(''), W/2, 86, 300, C.gold, 18, true); g.globalAlpha = 1; fitTxt(R.gate.after ? tr('para la próxima oleada','for the next wave') : tr('para empezar la partida','to start the run'), W/2, 101, 300, C.ink, 10);
    if (R.mode === 'classic'){ if (!R.gate.warn) R.gate.warn = gateWarn(); const wn = R.gate.warn; g.globalAlpha = .55; rect(0, 112, W, 16, '#000'); g.globalAlpha = 1; fitTxt(wn.t, W/2, 123, 300, wn.col, 10, true); } }
  if (R.banner){ g.globalAlpha = clamp(R.banner.t, 0, 1); fitTxt(R.banner.text, W/2, 84, 300, R.banner.col, 18, true); if (R.banner.sub) fitTxt(R.banner.sub, W/2, 98, 380, C.ink, 10); g.globalAlpha = 1; }
  drawCoins();
  g.save(); g.translate(W/2, H); g.scale(HK, HK); g.translate(-W/2, -H); hudBottom(); g.restore(); }
// panel inferior (se dibuja achicado, pegado abajo): marco oliva, barras planas y la palabra suelta en el centro
const PLACE_MAX = W*.5, HK = .8, WK = (H - (H - BOT)*.8)/BOT, fromHud = (x, y) => ({x:(x - W/2)*HK + W/2, y:(y - H)*HK + H}), toHud = (x, y) => ({x:(x - W/2)/HK + W/2, y:(y - H)/HK + H});
function hudBottom(){
  const OL = '#8a8468', IN = '#24272c', br = Math.sin(now*2.4) > 0 ? 1 : 0;
  rect(-W, BOT, W*3, H, '#16191d'); rect(-W, BOT, W*3, 1, '#2d3138');
  rect(3, BOT+3, 152, 33, OL); rect(4, BOT+4, 150, 31, IN);
  drawChar(g, charImg(R.ch.id, br), 6, BOT+6, 22, 27);
  bar(31, BOT+6, 100, 8, R.wall.hp/R.wall.max, '#c0503e', '#5a2018'); fitTxt(tr('BARRICADA ','BARRICADE ')+Math.max(0,Math.ceil(R.wall.hp))+'/'+R.wall.max, 81, BOT+10, 96, '#fff', 8);
  const pips = R.ch.id === 'rober' ? [3, R.charged ? 3 : Math.min(3, R.clean)] : R.ch.id === 'sydney' ? [1, R.afterReload ? 1 : 0] : R.ch.id === 'bombero' ? [1, R.bomOn ? 1 : 0] : R.ch.id === 'guerrillero' ? [8, R.gCount] : null;
  const pOn = (R.ch.id === 'rober' && (R.charged || R.nextCharged)) || (R.ch.id === 'sydney' && R.afterReload) || (R.ch.id === 'bombero' && R.bomOn), pName = pOn && R.ch.id === 'rober' ? tr('PULSO DE ACERO','STEEL PULSE') : R.ch.passive; // Rober: al completarse la pasiva cambia de nombre (como en el video) hasta que se gasta ese cargador
  const pas = fitSize(pName, pips ? 52 : 98, 8), fl = pOn ? Math.max(0, 1 - (now - (R.pasFlash || -9))/.5) : 0;
  if (pOn){ g.globalAlpha = .18 + .1*Math.sin(now*5); rect(30, BOT+15, tw(pName, pas) + 6 + pips[0]*5, 8, '#e8c547'); g.globalAlpha = 1; }
  txt(pName, 31, BOT+19, fl > 0 ? mixHex('#ffe890', '#ffffff', fl) : pOn ? '#ffe070' : '#e0c56a', pas);
  if (pips){ const px0 = 31 + tw(pName, pas) + 4; for (let i=0;i<pips[0];i++){ rect(Math.round(px0) + i*5, BOT+17, 4, 4, i < pips[1] ? (fl > 0 ? '#ffffff' : '#e8c547') : '#4a4430'); if (pOn && i < pips[1]) rect(Math.round(px0) + i*5, BOT+17, 4, 1, '#fff6c0'); } }
  const full = R.charge >= 1; rect(31, BOT+24, 84, 9, full ? '#bfe9f2' : '#8f9aa1'); rect(32, BOT+25, 82, 7, '#2a3036'); rect(32, BOT+25, 82*R.charge, 7, full ? '#7fd3e4' : '#6a9fae');
  const an = R.mode === 'classic' ? R.ch.active : 'MINIGUN'; txt(an, 34.6, BOT+28.9, '#00000088', fitSize(an, 50, 7)); txt(an, 34, BOT+28.5, '#f2f6f7', fitSize(an, 50, 7));
  const pct = R.activeT > 0 ? Math.ceil(R.activeT)+'S' : full && R.mode === 'classic' ? tr('LISTO','READY') : Math.floor(R.charge*100)+'%'; txt(pct, 112, BOT+28.5, full ? '#163038' : '#f2f6f7', 7, 'right');
  const gun = gunImg(R.ch.weapon, R.ch.id), gk = Math.min(1.4, 30/gun.width); g.drawImage(gun, 135 - gun.width*gk/2, BOT+25 - gun.height*gk/2, gun.width*gk, gun.height*gk);
  // atajos sobre el campo, como en la referencia
  const hints = []; if (R.mode === 'classic'){ hints.push(['ALT/SHIFT', tr('HABILIDAD','ABILITY')]); if (R.traps.some(t => t.kind === 'barril')) hints.push(['CTRL D', tr('DETONAR','DETONATE')]); }
  const SH = {mina:'MINA', molotov:'MOLOTOV', descarga:'DESCARGA', barril:'BARRIL', alambre:'ALAMBRE', sacos:'SACOS', granadas:'GRANADAS', molotovs:'MOLOTOVS', adrenalina:'ADRENALINA', senuelo:'RADIO', t_kit:'TORRETA', t_hielo:'HIELO', t_fuego:'FUEGO', t_tormenta:'TORMENTA'};
  (R.teams || []).forEach((t, k) => { if (t.uses > 0) hints.push([String((k + 6) % 10), t.word+' ×'+t.uses, R.cmd && R.cmdTxt === t.word]); });
  /* ranuras y atajos arriba del panel de la barricada (abajo a la izquierda, encima del HUD) */
  let lx = 4; if (R.mode === 'classic'){ drawBuffs(4, BOT - 35); lx = itemSlots(4); }
  const lines = []; if (R.mode === 'classic') lines.push([R.placing != null ? tr('CLIC PARA PONERLO · SU NÚMERO CANCELA','CLICK TO PLACE · ITS NUMBER CANCELS') : tr('1 A 5 USAN TUS OBJETOS','1 TO 5 USE YOUR ITEMS'), R.placing != null]); for (const [k, l, on] of hints) lines.push([k + ' ' + l, on]);
  const ly0 = BOT - 4 - (lines.length - 1)*8.5; lines.forEach(([s2, on], i) => { const yy = ly0 + i*8.5; txt(s2, lx + .7, yy + .7, '#000000aa', 8, 'left', true); txt(s2, lx, yy, on ? C.teal : '#e8c547', 8, 'left', true); });
  if (R.mode !== 'classic'){ endlessPanel(); return; }
  // palabra
  const bx = 160, bw = 152, cx = bx + bw/2; if (R.cmd && !R.jam){ g.globalAlpha = .18; rect(bx, BOT+3, bw, 24, C.teal); g.globalAlpha = 1; }
  if (R.jam){ const j = R.jam, ok = j.ok > 0, jl = tr('ATASCO','JAMMED'), ty = BOT + 9.5, lw = tw(jl, 12, true), bs = 15, gx0 = cx - (lw + 6 + bs)/2; // como el video: ATASCO + cuadro con la letra; abajo la barra con la zona dorada y el cursor que va y viene
    if (j.miss > 0) j.miss -= 1/60;
    txt(jl, gx0, ty, '#f0583a', 12, 'left', true);
    const kx = Math.round(gx0 + lw + 6), ky = Math.round(ty - bs/2); rect(kx, ky, bs, bs, ok ? '#5a4a1a' : '#262b33'); g.strokeStyle = ok ? '#f4d24a' : j.miss > 0 ? '#ff2a2a' : '#e0583a'; g.lineWidth = 1; g.strokeRect(kx + .5, ky + .5, bs - 1, bs - 1); drawGlyph(j.key, kx + 4, ky + bs/2 + .5, 9, ok ? '#f4d24a' : '#ffffff');
    const x0 = bx + 5, ww = bw - 10, by = BOT + 20; g.globalAlpha = .55; rect(x0, by, ww, 5, '#5a2a22'); g.globalAlpha = 1;
    const za = x0 + ww*j.a, zw = ww*j.w; rect(za, by, zw, 5, ok ? '#f4d24a' : '#a88a48'); rect(za, by - 2, 1, 9, '#f0d070'); rect(za + zw - 1, by - 2, 1, 9, '#f0d070');
    rect(Math.round(x0 + ww*j.pos) - 1, by - 3, 2, 11, '#ffffff'); }
  else if (R.ff){ const f = R.ff, k = Math.min(1, f.t/f.dur); fitTxt(tr('AVANCE RÁPIDO','FAST FORWARD'), cx, BOT+10, bw - 10, '#e9e3d0', 13, true); rect(bx + 14, BOT + 20, bw - 28, 3, '#2a3036'); rect(bx + 14, BOT + 20, (bw - 28)*k, 3, '#9ad8a0'); }
  else if (R.shMode){ g.globalAlpha = .18; rect(bx, BOT+3, bw, 24, '#5aa9ff'); g.globalAlpha = 1; fitTxt(tr('MODO ESCUDO','SHIELD MODE'), cx, BOT+10, bw - 10, '#9fd0ff', 12, true); fitTxt(tr('tipeá la letra del cuadro · TAB vuelve','type the box letter · TAB goes back'), cx, BOT+22, bw - 10, '#e8e2d0', 8); }
  else if (R.gate) drawWord(R.gate.w, R.gate.i, -1, -1, cx, bw - 12, '#e9e3d0');
  else if (R.cmd) drawWord([...(R.cmdTxt || actWord())], R.cmdIdx, -1, -1, cx, bw - 12, C.teal);
  else if (R.reload > 0){ fitTxt(tr('RECARGANDO','RELOADING'), cx, BOT+10, bw-10, C.grey, 14, true); bar(bx+10, BOT+19, bw-20, 3, 1 - R.reload/R.reloadMax, '#5ad07a'); fitTxt(tr('sigue: ','next: ')+R.word.join('').toLowerCase(), cx, BOT+24.5, bw-10, C.dim, 9); }
  else if (R.nextW && (L('prevision') || (R.notas && R.wave <= 5))){ drawWord(R.word, R.idx, R.power, R.stolen, cx, bw - 12, C.ink, BOT + 10, 11); /* Previsión: la palabra actual más chica arriba y la siguiente abajo, sin pisarse */
    const nw = norm(R.nextW).toLowerCase(), ns = fitSize(nw, bw - 30, 8.5); g.fillStyle = '#e8c547'; g.beginPath(); g.moveTo(cx - tw(nw, ns)/2 - 9, BOT + 21); g.lineTo(cx - tw(nw, ns)/2 - 4, BOT + 23.5); g.lineTo(cx - tw(nw, ns)/2 - 9, BOT + 26); g.fill(); txt(nw, cx, BOT + 23.5, '#a8a294', ns, 'center'); }
  else drawWord(R.word, R.idx, R.power, R.stolen, cx, bw - 12, C.ink);
  fitTxt(R.wp.name+' · '+(R.reload > 0 ? 0 : R.mag)+tr(' DE ',' OF ')+Math.max(R.mag, R.magNext || (R.wp.mag + L('tambor')))+tr(' PALABRAS',' WORDS') /* el total real del cargador, con todas las mejoras */, cx, BOT+32, bw, '#8f949b', 8);
  mejorasCached();
}
// las cartas de MEJORAS con sus efectos se redibujan 30 veces por segundo en un lienzo aparte y se copian cada cuadro: los efectos píxel a píxel eran lo más caro del HUD
let MJC = null, MJT = -9, MJK = '';
function mejorasCached(){ const cvs = g.canvas, T = g.getTransform();
  if (!MJC || MJC.width !== cvs.width || MJC.height !== cvs.height){ MJC = document.createElement('canvas'); MJC.width = cvs.width; MJC.height = cvs.height; MJT = -9; }
  const p0 = T.transformPoint({x:300, y:BOT - 16}), p1 = T.transformPoint({x:W + 80, y:H + 2}), rx = Math.max(0, Math.floor(p0.x)), ry = Math.max(0, Math.floor(p0.y)), rw = Math.min(cvs.width, Math.ceil(p1.x)) - rx, rh = Math.min(cvs.height, Math.ceil(p1.y)) - ry;
  if (rw <= 0 || rh <= 0) return;
  const key = rx + ',' + ry + ',' + rw + ',' + rh + '|' + R.tipId + '|' + R.synHot + '|' + Object.keys(R.aug).length + '|' + SAVE.opts.lang;
  if (key !== MJK || now - MJT >= 1/30 || now < MJT){ const x = MJC.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(rx, ry, rw, rh); x.setTransform(T); x.imageSmoothingEnabled = g.imageSmoothingEnabled; const og = g; g = x; try { drawMejoras(); } finally { g = og; } MJT = now; MJK = key; }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(MJC, rx, ry, rw, rh, rx, ry, rw, rh); g.restore(); }
function drawMejoras(){
  // mejoras e inventario
  // MEJORAS: sin recuadro, sobre el fondo del HUD. Primero (a la izquierda) los grupos con sinergia activa, cada uno con su ícono arriba; después las sueltas, apiladas como antes
  const LBL = tr('MEJORAS','UPGRADES'), LX = 321, LY = BOT + 8, LEND = LX + tw(LBL, 8, true); txt(LBL, LX, LY, '#e0c56a', 8, 'left', true);
  const ids0 = Object.keys(R.aug).filter(id => R.aug[id]).slice(0, AUG_MAX), grpOf = id => { const k = SYN_OF[id]; return k && synCount(k) >= 2 ? k : null; }, ids = [], done = new Set();
  for (const id of ids0){ const k = grpOf(id); if (!k || done.has(id)) continue; for (const j of ids0){ if (SYN_OF[j] === k && !done.has(j)){ ids.push(j); done.add(j); } } } /* grupos con sinergia, en el orden en que se activaron */
  for (const id of ids0) if (!done.has(id)){ ids.push(id); done.add(id); } /* después, las sueltas */
  /* tramos: cada sinergia activa es un grupo; las sueltas van juntas. Ninguna carta pisa a otra: entre sueltas 2 px, dentro de una sinergia 3 px y entre grupos 7 px.
     Si no entran en una fila, se achican parejas; si quedarían muy chicas, pasan a dos filas con el ícono de cada sinergia a su izquierda */
  const GS = 7, PS = 10, SS = 11, ICW = 11, CY = BOT + 13, segs = [];
  for (const id of ids){ const k = grpOf(id), last = segs[segs.length - 1]; if (last && last.k === k) last.L.push(id); else segs.push({k, L:[id]}); }
  const segW = (sg, inl) => (inl && sg.k ? ICW : 0) + 8 + (sg.L.length - 1)*(sg.k ? SS : PS), rowW = (row, inl) => row.reduce((a, sg, q) => a + (q ? GS : 0) + segW(sg, inl), 0);
  const anyS = segs.some(sg => sg.k), XR = Math.min(528, toHud(W - 6, 0).x); let X0 = anyS ? Math.ceil(LEND) + 4 : 320, sc = 1, rows = [segs], two = false;
  const W1 = rowW(segs, false);
  if (W1 > XR - X0 && (XR - X0)/W1 < .7 && ids.length > 1){ two = true; X0 = 320; let best = null;
    for (let c = 1; c < ids.length; c++){ const r1 = [], r2 = []; let n = 0; for (const sg of segs){ const a = sg.L.filter((_, q) => n + q < c), b = sg.L.filter((_, q) => n + q >= c); n += sg.L.length; if (a.length) r1.push({k:sg.k, L:a}); if (b.length) r2.push({k:sg.k, L:b}); }
      const m = Math.max(rowW(r1, true), rowW(r2, true)) + (r1.length && r2.length && r1[r1.length - 1].k && r1[r1.length - 1].k === r2[0].k ? 1 : 0); if (!best || m < best.m) best = {m, rows:[r1, r2]}; }
    rows = best.rows; sc = Math.min(.66, (XR - X0)/best.m); }
  else if (W1 > XR - X0) sc = (XR - X0)/W1;
  R.synRects = []; R.augRects = []; const icons = []; let ci = 0;
  const synIco = (k, ix, iy, S, gi2, below) => { const lv = R.syn && R.syn[k] || 0; R.synRects.push({k, x:ix - 2, y:iy - 2, w:S + (below ? 4 : 16), h:S + (below ? 8 : 4)}); if (R.synHot === k) rect(ix - 2, iy - 2, S + 4, S + 4, '#ffffff');
    g.globalAlpha = .22 + .18*Math.sin(now*4 + gi2); g.fillStyle = SYN[k].col; g.fillRect(ix - 1.2, iy - 1.2, S + 2.4, S + 2.4); g.globalAlpha = 1; g.fillStyle = '#14171b'; g.fillRect(ix - .4, iy - .4, S + .8, S + .8); /* marco parejo en los 4 lados */ synIcon(g, k, ix, iy, S);
    const T = SYN[k].tiers, rn = synCount(k) + '/' + T[T.length - 1][0]; /* cartas que tenés / cartas para completarla */ if (below) txt(rn, ix + S/2, iy + S + 3, SYN[k].col, 4.2, 'center', true); else txt(rn, ix + S + 3, iy + S/2 + .3, SYN[k].col, 4.6, 'left', true); };
  rows.forEach((row, ri) => { const oy = two ? BOT + 12.5 + ri*13 : CY, ox = X0; let x = 0;
    row.forEach((sg, si) => { if (si) x += GS;
      if (two && sg.k){ icons.push([sg.k, ox + (x + 1)*sc, oy + .5, 5.5, si + ri*7, true]); x += ICW; }
      const gx0 = x;
      sg.L.forEach((id, j) => { if (j) x += sg.k ? SS : PS; const ax = ox + x*sc;
        g.save(); g.translate(ox, oy); g.scale(sc, sc); miniCard(id, R.aug[id], x, 0, R.tipId === id);
        if (sg.k){ g.beginPath(); g.rect(x - 1.5, two ? -2 : -9, 11, two ? 22.5 : 40); g.clip(); synFx(sg.k, x, 0, ci); }
        g.restore(); R.augRects.push({id, x:ax, y:oy, w:8*sc, h:19*sc}); ci++; });
      x += 8;
      if (sg.k){ g.save(); g.translate(ox, oy); g.scale(sc, sc); rect(gx0, 20, x - gx0, 1, SYN[sg.k].col); g.beginPath(); g.rect(gx0 - 2, two ? -2 : -9, x - gx0 + 4, two ? 22.5 : 40); g.clip(); synGroupFx(sg.k, gx0, x, 0); g.restore();
        if (!two){ const S = 5.5, a0 = ox + gx0*sc, a1 = ox + x*sc; icons.push([sg.k, Math.max(LEND + 2, Math.round((a0 + a1)/2 - S/2 - 5)), BOT + 3.5, S, si, false]); } } }); });
  for (const ic of icons) synIco(...ic);
}

// 5 ranuras de objetos comprados en el banco: Q las activa, 1-5 elige y clic coloca
const IIMG = {}; const itemImg = id => { if (!IIMG[id]){ IIMG[id] = new Image(); IIMG[id].src = itemIcon(id); } return IIMG[id]; };
// buffs arriba de las ranuras: temporales (con cuenta regresiva), de esta oleada y permanentes; al pasar el mouse se lee qué hacen
function buffList(){ const B = [], it = id => ITEM[id], cons = R.pk ? R.pk.cons : 1;
  if (R.adren > 0) B.push({icon:'adrenalina', name:it('adrenalina').name, desc:it('adrenalina').desc, t:R.adren, max:40*cons, col:'#5fd06a'});
  if (R.activeT > 0) B.push({glyph:'act', name:R.activeKind || R.ch.active, desc:tr('Tu habilidad está activa.','Your ability is active.'), t:R.activeT, max:({DOBLES:6, 'CAÑONES':8*(L('retorno') ? 1.3 : 1), ESTERILIZAR:3.5})[R.activeKind] || Math.max(R.activeT, 6), col:'#7fd3e4'});
  if (R.sobreT > 0) B.push({card:'sobrecarga', name:AUGS.sobrecarga.name, sub:AUGS.sobrecarga.sub, desc:AUGS.sobrecarga.desc, t:R.sobreT, max:5, col:'#5aa9ff'});
  if (R.turboT > 0) B.push({glyph:'turbo', name:'TURBO', desc:tr('Disparás más rápido por unos segundos.','You fire faster for a few seconds.'), t:R.turboT, max:8, col:'#7fd3e4'});
  if (R.killbox > 0) B.push({glyph:'kill', name:tr('MATADERO','KILLING FLOOR'), desc:tr('La zona frente a la barricada castiga a la horda.','The area in front of the barricade punishes the horde.'), t:R.killbox, max:4.5, col:'#e8503a'});
  for (const id of ['baliza','generador','blindaje','sirena']){ if (R[id]) B.push({icon:id, name:it(id).name, desc:it(id).desc, wave:true, col:'#e8c547'}); else if (R[id + 'Pending']) B.push({icon:id, name:it(id).name, desc:it(id).desc, pending:true, col:'#a8a294'}); }
  for (const id in R.bought){ const x = ITEM[id]; if (!x || x.inv || ['reparar','baliza','generador','blindaje','sirena'].includes(id)) continue; B.push({icon:id, name:x.name, desc:x.desc, n:R.bought[id], col:'#d8d0c0'}); }
  for (const k in SYN){ const n = synCount(k), lv = synLv(k), T = SYN[k].tiers; if (n < 2) continue; const nx = T.find(t => n < t[0]), ow = SYN[k].own ? CHARS.find(c => c.id === SYN[k].own) : null;
    B.push({synk:k, name:tr('SINERGIA DE ','SYNERGY: ')+SYN[k].name+' · '+n+' '+tr('CARTAS','CARDS'), desc:T.map(t => (n >= t[0] ? '✔ ' : '· ')+t[0]+' '+tr('cartas','cards')+' · '+t[1]+': '+t[2]).join('\n')+(ow ? '\n'+(R.ch.id === ow.id ? '✔ ' : '· ')+SYN[k].ownTxt : '')+(nx ? '\n'+tr('Te falta','You need')+' '+(nx[0] - n)+' '+tr('para','for')+' '+nx[1]+'.' : ''), col:SYN[k].col, n:0, syn:lv}); }
  for (const id in (R.pas || {})) if (R.pas[id]){ const a = AUGS[id]; B.push({card:id, name:a.name, sub:a.sub, desc:a.desc, n:R.pas[id], col:(RARITY[a.rar] || {}).col || '#ccc'}); }
  return B; }
// estado del jefe en su barra: cuánto daño está bloqueando ahora
function bossState(b){ if (b.boss.id === 'topadora' && b.plates > 0 && b.st !== 'exposed') return tr('BLINDADA ','ARMORED ')+Math.round((1 - [1, .75, .55, .4, .25, .12, .01][b.plates])*100)+'%'; if (b.boss.id === 'sirena') return b.vuln && b.spec > 1 ? tr('¡VULNERABLE!','VULNERABLE!') : tr('PROTEGIDA 80%','SHIELDED 80%'); return b.boss.sub.toUpperCase(); }
function drawBuffs(x0, y0){ const B = R.buffs = buffList(), sz = 12, gap = 2; R.buffRects = []; if (!B.length) return;
  B.forEach((b, i) => { const x = x0 + (i % 9)*(sz + gap), y = y0 - Math.floor(i/9)*(sz + gap + 3), hot = R.buffHot === i, timed = b.t != null; /* filas de 9 */ g.globalAlpha = b.pending ? .5 : 1;
    rect(x - .5, y - .5, sz + 1, sz + 1, hot ? '#ffffff' : timed ? '#7fd3e4' : b.wave ? '#e8c547' : '#5a5e66'); rect(x, y, sz, sz, '#14171b');
    if (b.icon){ const im = itemImg(b.icon); if (im && im.complete) g.drawImage(im, x + 1, y + 1, sz - 2, sz - 2); }
    else if (b.card){ const [ed, bg] = MINI[(AUGS[b.card] || {}).rar] || MINI.comun; rect(x + 2, y + 1, sz - 4, sz - 2, ed); rect(x + 3, y + 2, sz - 6, sz - 4, bg); txt((AUGS[b.card].short || '').slice(0, 2), x + sz/2, y + sz/2 + .3, '#f0e8d6', 5, 'center', true); }
    else { const c = b.col; if (b.glyph === 'act'){ g.fillStyle = c; g.beginPath(); g.moveTo(x + 7, y + 1.5); g.lineTo(x + 3, y + 7); g.lineTo(x + 6, y + 7); g.lineTo(x + 5, y + 10.5); g.lineTo(x + 9, y + 5); g.lineTo(x + 6, y + 5); g.closePath(); g.fill(); }
      else if (b.synk){ synIcon(g, b.synk, x + 1.5, y + 1.5, 9); { const T = SYN[b.synk].tiers; txt(synCount(b.synk) + '/' + T[T.length - 1][0], x + sz, y - 1, b.col, 5, 'right', true); } }
      else if (b.glyph === 'syn_fuego'){ g.globalAlpha = b.syn ? 1 : .55; g.fillStyle = '#ff6a1a'; g.beginPath(); g.moveTo(x + 6, y + 1.5); g.quadraticCurveTo(x + 10.5, y + 6, x + 9, y + 9); g.quadraticCurveTo(x + 6, y + 11.5, x + 3, y + 9); g.quadraticCurveTo(x + 1.5, y + 6, x + 4.5, y + 4.5); g.quadraticCurveTo(x + 5, y + 6, x + 6, y + 1.5); g.fill(); g.fillStyle = '#ffd040'; g.beginPath(); g.ellipse(x + 6, y + 8.3, 1.6, 2.2, 0, 0, 7); g.fill(); if (b.syn) txt(b.syn === 2 ? 'II' : 'I', x + sz, y - 1, '#ffb060', 5, 'right', true); g.globalAlpha = 1; }
      else if (b.glyph === 'syn_hielo'){ g.globalAlpha = b.syn ? 1 : .55; g.strokeStyle = '#9ae4ff'; g.lineWidth = 1; for (let k = 0; k < 3; k++){ const a = k*Math.PI/3; g.beginPath(); g.moveTo(x + 6 - Math.cos(a)*4.5, y + 6 - Math.sin(a)*4.5); g.lineTo(x + 6 + Math.cos(a)*4.5, y + 6 + Math.sin(a)*4.5); g.stroke(); } rect(x + 5.5, y + 5.5, 1, 1, '#ffffff'); if (b.syn) txt(b.syn === 2 ? 'II' : 'I', x + sz, y - 1, '#9ae4ff', 5, 'right', true); g.globalAlpha = 1; }
      else if (b.glyph === 'turbo'){ for (let k = 0; k < 3; k++){ g.fillStyle = c; g.beginPath(); g.moveTo(x + 2 + k*3, y + 3); g.lineTo(x + 5 + k*3, y + 6); g.lineTo(x + 2 + k*3, y + 9); g.closePath(); g.fill(); } }
      else { g.fillStyle = c; g.beginPath(); g.arc(x + 6, y + 6, 3.5, 0, 7); g.fill(); rect(x + 5.5, y + 2, 1, 8, '#14171b'); rect(x + 2, y + 5.5, 8, 1, '#14171b'); } }
    if (timed){ const k = Math.max(0, Math.min(1, b.t/b.max)); rect(x, y + sz - 1.5, sz, 1.5, '#0a0c0f'); rect(x, y + sz - 1.5, sz*k, 1.5, b.col); const s = String(Math.ceil(b.t)); txt(s, x + sz + .4, y - .6, '#000000aa', 5, 'right', true); txt(s, x + sz, y - 1, '#ffffff', 5, 'right', true); }
    else if (b.n > 1){ txt('×' + b.n, x + sz, y - 1, '#e8c547', 5, 'right', true); }
    else if (b.pending){ txt('+1', x + sz, y - 1, '#e8c547', 5, 'right', true); }
    g.globalAlpha = 1; R.buffRects.push({x, y, w:sz, h:sz, i}); }); }
function itemSlots(left){ const sz = 15, gap = 3, n = INV_SLOTS, x0 = left, y = BOT - 19, on = R.itemMode; R.slotRects = [];
  for (let i = 0; i < n; i++){ if (R.inv[i] && !(R.inv[i].n > 0) && R.inv[i].id !== 'barril'){ R.inv[i] = null; if (R.placing === i) R.placing = null; } /* un objeto gastado nunca queda con números negativos */
    const x = x0 + i*(sz + gap), e = R.inv[i], sel = R.placing === i;
    g.globalAlpha = .85; rect(x - 1, y - 1, sz + 2, sz + 2, sel ? C.teal : on ? '#e8c547' : '#000'); rect(x, y, sz, sz, e ? '#1e232a' : '#14171c'); g.globalAlpha = 1;
    if (e){ const im = itemImg(e.id); if (im.complete) g.drawImage(im, x + 1.5, y + 1.5, 12, 12); const lbl = e.id === 'barril' && e.n <= 0 ? '!' : String(e.n); txt(lbl, x + sz - 1, y + sz - 2.5, '#ffffff', 6, 'right', true); }
    if (e && e.id === 'atomica'){ const l = nukeLeft(); if (l > 0 && (R.queue.length || R.zs.some(z => z.hp > 0 && !isBoss(z)))){ g.globalAlpha = .7; rect(x, y + sz*(1 - l/NUKE_WAIT), sz, sz*l/NUKE_WAIT, '#000'); g.globalAlpha = 1; txt(String(Math.ceil(l)), x + sz/2, y + sz/2, '#ff6a4a', 7, 'center', true); } }
    txt(String(i + 1), x + 2.5, y + 2.5, on || e ? '#e8c547' : '#e8c54766', 6, 'left', true); R.slotRects.push({x, y, w:sz, h:sz, i}); }
  return x0 + n*(sz + gap) + 4; }
// ---------- letras propias para escribir: 5x7 dibujadas a mano, con B W H C M bien distintas ----------
const GLY = {
A:['.###.','#...#','#...#','#####','#...#','#...#','#...#'], B:['####.','#...#','#...#','####.','#...#','#...#','####.'],
C:['.####','#....','#....','#....','#....','#....','.####'], D:['###..','#..#.','#...#','#...#','#...#','#..#.','###..'],
E:['#####','#....','#....','####.','#....','#....','#####'], F:['#####','#....','#....','####.','#....','#....','#....'],
G:['.####','#....','#....','#.###','#...#','#...#','.###.'], H:['#...#','#...#','#...#','#####','#...#','#...#','#...#'],
I:['#####','..#..','..#..','..#..','..#..','..#..','#####'], J:['..###','...#.','...#.','...#.','#..#.','#..#.','.##..'],
K:['#...#','#..#.','#.#..','##...','#.#..','#..#.','#...#'], L:['#....','#....','#....','#....','#....','#....','#####'],
M:['#...#','##.##','#.#.#','#.#.#','#...#','#...#','#...#'], N:['#...#','##..#','#.#.#','#.#.#','#..##','#...#','#...#'],
O:['.###.','#...#','#...#','#...#','#...#','#...#','.###.'], P:['####.','#...#','#...#','####.','#....','#....','#....'],
Q:['.###.','#...#','#...#','#...#','#.#.#','#..#.','.##.#'], R:['####.','#...#','#...#','####.','#.#..','#..#.','#...#'],
S:['.####','#....','#....','.###.','....#','....#','####.'], T:['#####','..#..','..#..','..#..','..#..','..#..','..#..'],
U:['#...#','#...#','#...#','#...#','#...#','#...#','.###.'], V:['#...#','#...#','#...#','#...#','.#.#.','.#.#.','..#..'],
W:['#...#','#...#','#...#','#.#.#','#.#.#','##.##','#...#'], X:['#...#','.#.#.','..#..','..#..','..#..','.#.#.','#...#'],
Y:['#...#','.#.#.','..#..','..#..','..#..','..#..','..#..'], Z:['#####','....#','...#.','..#..','.#...','#....','#####'],
'?':['.###.','#...#','....#','..##.','..#..','.....','..#..'] };
const ACC = {'Á':'A','É':'E','Í':'I','Ó':'O','Ú':'U','Ü':'U','Ñ':'N'};
const glyW = h => h/7*6; // avance de una letra para un alto dado
const GCACHE = new Map();
function glyphImg(ch, col){ const key = ch+col; if (GCACHE.has(key)) return GCACHE.get(key); const base = ACC[ch] || ch, rows = GLY[base], c = cnv(5, 10), x = c.getContext('2d'); x.fillStyle = col;
  for (let r=0;r<7;r++) for (let k=0;k<5;k++) if (rows[r][k] === '#') x.fillRect(k, r + 3, 1, 1);
  if (ch === 'Ñ'){ x.fillRect(1, 1, 1, 1); x.fillRect(2, 0, 1, 1); x.fillRect(3, 1, 1, 1); x.fillRect(4, 0, 1, 1); }
  else if (ch === 'Ü'){ x.fillRect(1, 1, 1, 1); x.fillRect(3, 1, 1, 1); }
  else if (ACC[ch]){ x.fillRect(2, 1, 1, 1); x.fillRect(3, 0, 1, 1); }
  GCACHE.set(key, c); return c; }
function drawGlyph(ch, x, yc, h, col, shadow = true){ ch = ch.toUpperCase(); const base = ACC[ch] || ch; if (!GLY[base]){ txt(ch, x, yc, col, h*1.4, 'left', true); return; }
  const u = h/7, y0 = yc - h/2 - 3*u, bo = GLY_BOLD ? u*.45 : 0; if (shadow){ g.drawImage(glyphImg(ch, '#000000aa'), x + u*.5, y0 + u*.5, 5*u, 10*u); if (bo) g.drawImage(glyphImg(ch, '#000000aa'), x + u*.5 + bo, y0 + u*.5, 5*u, 10*u); } g.drawImage(glyphImg(ch, col), x, y0, 5*u, 10*u); if (bo) g.drawImage(glyphImg(ch, col), x + bo, y0, 5*u, 10*u); } // GLY_BOLD: trazo más grueso (palabras para escribir)
let GLY_BOLD = false;
// letras especiales: cada una tiene su baldosa de color y su efecto (hielo, rayo, fuego, eco, tartamudeo, oculta)
const LFX = {ice:['#1e4a8a','#bfe6ff','#e8f6ff'], volt:['#1a3a7a','#7ac8ff','#ffffff'], fire:['#8a2a14','#ff8a3a','#ffd27a'], eco:['#0e5a5a','#5ee6c9','#d8fff4'], tart:['#4a2a6a','#c88aff','#f0e0ff'], hid:['#2a2e36','#8a929c','#ffffff'], power:['#6a4a10','#ffc23a','#fff0b0']};
function letterKind(i){ if (!R || R.cmd) return null; if (i === R.hidden) return 'hid'; if (i === R.ecoIdx && L('eco')) return 'eco'; if (i === R.tartIdx && L('tartamudeo')) return 'tart'; if (i === R.power2 && L('chispas')) return 'fire';
  if (i === R.power){ if (L('voltio') || L('conducto')) return 'volt'; if (L('escarcha')) return 'ice'; if (L('brasa')) return 'power'; } return null; }
function drawLetterTile(kind, x, y, w, h, active){ const [bg, edge, hi] = LFX[kind], t = now, pad = h*.18, tx = x - pad*.6, ty = y - h/2 - pad, tw2 = w - h/7 + pad*1.2, th = h + pad*2;
  const box = (col) => { rect(tx, ty, tw2, 1, col); rect(tx, ty + th - 1, tw2, 1, col); rect(tx, ty, 1, th, col); rect(tx + tw2 - 1, ty, 1, th, col); };
  const per = 2*(tw2 + th), onEdge = d => { d = ((d % per) + per) % per; if (d < tw2) return [tx + d, ty]; d -= tw2; if (d < th) return [tx + tw2 - 1, ty + d]; d -= th; if (d < tw2) return [tx + tw2 - d, ty + th - 1]; d -= tw2; return [tx, ty + th - d]; };
  if (R && R.tileRect) R.tileRect[kind + ':' + Math.round(x)] = [tx, ty, tw2, th];
  g.save(); g.beginPath(); g.rect(tx, ty, tw2, th); g.clip(); // todo lo de adentro queda en el cuadro
  if (kind === 'ice'){ const gr = g.createLinearGradient(0, ty, 0, ty + th); gr.addColorStop(0, '#5aa8e8'); gr.addColorStop(1, '#1e4a8a'); g.fillStyle = gr; g.fillRect(tx, ty, tw2, th);
    for (const [cx, cy, sx, sy] of [[tx, ty, 1, 1], [tx + tw2 - 1, ty, -1, 1], [tx, ty + th - 1, 1, -1], [tx + tw2 - 1, ty + th - 1, -1, -1]]){ for (let k=0;k<3;k++){ rect(cx + sx*k, cy, 1, 1, hi); rect(cx, cy + sy*k, 1, 1, hi); } rect(cx + sx, cy + sy, 1, 1, '#ffffff'); }
    for (let k=0;k<2;k++){ const ph = (t*.7 + k*.5) % 1; g.globalAlpha = Math.sin(ph*Math.PI); rect(tx + 2 + ((k*7 + 3) % Math.max(1, tw2 - 4)), ty + 2 + ((k*5 + 2) % Math.max(1, th - 4)), 1, 1, '#ffffff'); } g.globalAlpha = 1;
    const sx = tx + ((t*10) % (tw2 + th)) - th; g.globalAlpha = .35; g.strokeStyle = '#ffffff'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(sx, ty + th); g.lineTo(sx + th, ty); g.stroke(); g.globalAlpha = 1; }
  else if (kind === 'volt'){ rect(tx, ty, tw2, th, bg); if (Math.random() < .5){ const yy = ty + 2 + Math.random()*(th - 4); g.strokeStyle = '#7ac8ff'; g.lineWidth = .7; g.beginPath(); g.moveTo(tx, yy); let xx = tx; while (xx < tx + tw2){ xx += 2; g.lineTo(xx, yy + (Math.random()*2 - 1)*2); } g.globalAlpha = .6; g.stroke(); g.globalAlpha = 1; } }
  else if (kind === 'fire'){ const gr = g.createLinearGradient(0, ty, 0, ty + th); gr.addColorStop(0, '#c83a14'); gr.addColorStop(1, '#5a1a0a'); g.fillStyle = gr; g.fillRect(tx, ty, tw2, th); g.globalAlpha = .35 + .2*Math.sin(t*12); rect(tx, ty + th*.6, tw2, th*.4, '#ffb547'); g.globalAlpha = 1; }
  else if (kind === 'eco'){ rect(tx, ty, tw2, th, bg); for (let k=0;k<2;k++){ const ph = (t*1.4 + k*.5) % 1, ins = ph*Math.min(tw2, th)*.45; g.globalAlpha = 1 - ph; g.strokeStyle = edge; g.lineWidth = 1; g.strokeRect(tx + ins + .5, ty + ins + .5, tw2 - ins*2 - 1, th - ins*2 - 1); } g.globalAlpha = 1; }
  else if (kind === 'tart'){ rect(tx, ty, tw2, th, bg); const j = Math.floor(t*12) % 2; g.globalAlpha = .5; rect(tx + 1 + j, ty + 1, tw2 - 2, th - 2, '#6a3a9a'); g.globalAlpha = 1; for (let k=0;k<tw2;k+=3) if ((k/3 + Math.floor(t*10)) % 2 === 0){ rect(tx + k, ty + 1, 2, 1, hi); rect(tx + k, ty + th - 2, 2, 1, hi); } }
  else if (kind === 'hid'){ rect(tx, ty, tw2, th, bg); const sy = ty + ((t*14) % (th + 4)) - 2; g.globalAlpha = .45; rect(tx, sy, tw2, 2, '#c8d0d8'); g.globalAlpha = .2; rect(tx, sy - 3, tw2, 3, '#c8d0d8'); g.globalAlpha = 1; for (let k=0;k<4;k++) rect(tx + 1 + Math.random()*(tw2 - 2), ty + 1 + Math.random()*(th - 2), 1, 1, '#5a626c'); }
  else if (kind === 'power'){ const gr = g.createRadialGradient(tx + tw2/2, ty + th/2, 0, tx + tw2/2, ty + th/2, th); gr.addColorStop(0, '#c88a1a'); gr.addColorStop(1, '#4a2e08'); g.fillStyle = gr; g.fillRect(tx, ty, tw2, th);
    for (let k=0;k<3;k++){ const ph = (t*.9 + k*.33) % 1; rect(tx + 2 + ((k*5) % Math.max(1, tw2 - 4)), ty + th - 2 - ph*(th - 3), 1, 1, ph < .5 ? '#fff0b0' : '#ff8a2a'); } }
  g.restore();
  // borde: también es parte del efecto y no se sale del cuadro
  if (kind === 'volt'){ box('#2a5aa8'); for (let k=0;k<3;k++){ const [ex, ey] = onEdge(t*60 + k*per/3); rect(ex - .5, ey - .5, 2, 2, '#ffffff'); const [fx, fy] = onEdge(t*60 + k*per/3 - 3); rect(fx, fy, 1, 1, '#7ac8ff'); } }
  else if (kind === 'ice') box(Math.sin(t*3) > 0 ? '#e8f6ff' : '#bfe6ff');
  else if (kind === 'eco') box(edge);
  else if (kind === 'tart') box(Math.floor(t*12) % 2 ? hi : edge);
  else if (kind === 'hid') box('#8a929c');
  else if (kind === 'power'){ box(Math.sin(t*6) > 0 ? '#ffd23a' : '#ff8a1a'); const [ex, ey] = onEdge(t*40); rect(ex - .5, ey - .5, 2, 2, '#fff0b0'); }
  else if (kind === 'fire'){ box('#ff8a3a'); // las llamas van arriba, como antes, pero con forma de llama
    for (let k=0;k<4;k++){ const fx = tx + (k + .5)*tw2/4, fh = 3 + (Math.sin(t*14 + k*1.7) + 1)*1.6, fw = tw2/8; g.fillStyle = k%2 ? '#ff5a2a' : '#ff8a1a'; g.beginPath(); g.moveTo(fx - fw, ty); g.quadraticCurveTo(fx - fw*.5, ty - fh*.6, fx + Math.sin(t*9 + k)*.8, ty - fh); g.quadraticCurveTo(fx + fw*.5, ty - fh*.6, fx + fw, ty); g.fill();
      g.fillStyle = '#ffe27a'; g.beginPath(); g.moveTo(fx - fw*.4, ty); g.quadraticCurveTo(fx, ty - fh*.4, fx + Math.sin(t*9 + k)*.4, ty - fh*.5); g.quadraticCurveTo(fx + fw*.3, ty - fh*.2, fx + fw*.4, ty); g.fill(); } }
  return [tx + tw2/2, ty + th/2]; }
function drawWord(arr, idx, power, stolen, cx, maxW, col, yy, hmax){
  let h = hmax || 15; const disp = arr.map((c,i) => ((i === stolen && i >= idx) || (R && i === R.hidden && i >= idx && !R.cmd)) ? '?' : c); /* la oculta sigue con ? aunque llegues a ella, hasta 3 errores */
  const widths = () => disp.map(c => c === ' ' ? h*.6 : glyW(h)); while (h > 6 && widths().reduce((a,b) => a+b, 0) > maxW) h -= .5;
  const ws = widths(), total = ws.reduce((a,b) => a+b, 0) - h/7; let x = cx - total/2; const y = yy || BOT + 14; if (R){ R.letterPos = []; R.letterX = []; R.tileRect = {}; }
  for (let i=0;i<disp.length;i++){ const c = disp[i], w = ws[i], kind = col === C.ink ? letterKind(i) : null;
    if (R){ R.letterPos[i] = [x + w/2, y]; R.letterX[i] = x; }
    let dy = 0; if (i === idx){ if (R && R._lastIdx !== idx + '|' + arr.join('')){ R._lastIdx = idx + '|' + arr.join(''); R.idxT = now; } const k = R ? Math.min(1, (now - (R.idxT || 0))/.09) : 1; dy = -h*.13*(1 - Math.pow(1 - k, 2)); // la tecla que toca se levanta un poquito, como en el video
      if (c !== ' '){ const kx = x - h/7, kw = w + h/14, ky = y - h/2 - h*.1 + dy, kh = h + h*.24; rect(kx, ky + 1, kw, kh, '#0e1116'); rect(kx, ky, kw, kh, '#2a313c'); rect(kx, ky, kw, 1, '#3e4756'); }
      rect(x - h/7, y + h/2 + 1.6, w + h/14, 1.3, '#e8c547'); }
    if (c === ' '){ if (i >= idx) rect(x + 1, y + h/2, w - 2, 1, '#ffffff40'); x += w; continue; }
    if (kind && i >= idx) drawLetterTile(kind, x, y, w, h, i === idx);
    GLY_BOLD = true; drawGlyph(c, x, y + dy, h, i < idx ? '#e8c547' : kind && i >= idx ? LFX[kind][2] : i === idx ? '#ffffff' : i === stolen ? C.teal : col === C.ink ? '#b9bcc0' : col);
    GLY_BOLD = false; x += w; }
  drawHudFx(); }
// chispas de la letra especial cuando la escribís
function letterBurst(i){ const k = letterKind(i), pos = R.letterPos && R.letterPos[i]; if (!k || !pos) return; const [px, py] = pos, cols = LFX[k], tr = R.tileRect && R.tileRect[k + ':' + Math.round(R.letterX && R.letterX[i])];
  R.hfx = R.hfx || []; const box = tr || [px - 6, py - 9, 12, 18]; R.hfx.push({tile:true, k, box, t:.35, l:.35, col:cols[2], edge:cols[1]});
  if (k === 'fire') for (let n=0;n<10;n++) R.hfx.push({x:box[0] + Math.random()*box[2], y:box[1], vx:rnd(-10, 10), vy:-rnd(30, 70), t:.45, l:.45, col:n%2 ? '#ffb547' : '#ff5a2a', s:1, up:true}); }
function drawHudFx(){ if (!R || !R.hfx) return; const dt = 1/60; R.hfx = R.hfx.filter(p => (p.t -= dt) > 0);
  for (const p of R.hfx){ const a = p.t/p.l; g.globalAlpha = a; if (p.tile){ const [bx, by, bw, bh] = p.box, k = 1 - a; g.globalAlpha = a*.8; rect(bx, by, bw, bh, p.col); g.globalAlpha = a; g.strokeStyle = p.edge; g.lineWidth = 1; g.strokeRect(bx + .5 + k*2, by + .5 + k*2, bw - 1 - k*4, bh - 1 - k*4); continue; } if (p.up){ p.x += p.vx*dt; p.y += p.vy*dt; rect(p.x, p.y, p.s, p.s, p.col); continue; } if (p.ring){ g.strokeStyle = p.col; g.lineWidth = 1; g.beginPath(); g.arc(p.x, p.y, p.r*(1.4 - a), 0, 7); g.stroke(); } else { p.x += p.vx*dt; p.y += p.vy*dt; p.vy += 120*dt; rect(p.x, p.y, p.s, p.s, p.col); } } g.globalAlpha = 1; }
// sin fin: solo la oración actual, la que sigue (chica y opaca, con una flechita amarilla) y cuánto avanzó la horda
// HUD del sin fin: arriba tres datos centrados; abajo un panel a lo ancho con la frase, la siguiente y la barra de la alambrada
let EHUD_TEX = null;
function ehudTex(){ if (EHUD_TEX) return EHUD_TEX; const c = cnv(W, 60), x = c.getContext('2d'); x.fillStyle = '#1e242e'; x.fillRect(0, 0, W, 60); let a = 7; const r = () => (a = (a*16807) % 2147483647)/2147483647;
  for (let i = 0; i < 1400; i++){ x.fillStyle = r() < .5 ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.08)'; x.fillRect(Math.floor(r()*W), Math.floor(r()*60), 2, 2); } return EHUD_TEX = c; }
function endlessHud(){
  // ---- arriba: SOBREVIVIDO · PALABRAS POR MIN · PRECISIÓN ----
  g.globalAlpha = .8; rect(-W, -20, W*3, 44, '#05060a'); g.globalAlpha = 1; rect(-W, 24, W*3, 1, 'rgba(0,0,0,0.5)');
  const best = R.mode === 'endless' ? SAVE.endlessBest : ((SAVE.daily || {})[today()] || 0), rec = R.time > best && best > 0;
  const col = (cx, label, val, vc) => { txt(label, cx, 3.2, '#c9c6b8', 5, 'center', true); txt(val, cx, 10.5, vc, 10, 'center', true); };
  col(W*.3, tr('SOBREVIVIDO','SURVIVED'), fmtT(R.time), '#f2efe4'); col(W/2, tr('PALABRAS POR MIN','WORDS PER MIN'), String(wpm()), '#f0c040'); col(W*.69, tr('PRECISIÓN','ACCURACY'), acc()+'%', '#f2efe4');
  txt(rec ? tr('NUEVO RÉCORD','NEW RECORD') : best > 0 ? tr('MEJOR ','BEST ')+fmtT(best) : '', W*.3, 19, rec ? '#e8c050' : '#9a978a', 5, 'center', true);
  const lv = R.spin < .25 ? 0 : R.spin < .5 ? 1 : R.spin < .8 ? 2 : 3, LB = [tr('FRÍO','COLD'), tr('TIBIO','WARM'), tr('CALIENTE','HOT'), tr('AL ROJO','RED HOT')], SC = ['#8ac8f0', '#f0c040', '#f08a3a', '#f04a3a'];
  txt(LB[lv], W/2 - 12, 19, SC[lv], 5, 'right', true); for (let i = 0; i < 4; i++) rect(W/2 - 9 + i*7, 18.2, 6, 1.6, i <= lv ? SC[i] : '#3a3c44');
  // ---- abajo: panel ----
  const y0 = 229; g.drawImage(ehudTex(), 0, 0, W, H - y0, 0, y0, W, H - y0); rect(-W, y0, W, H - y0, '#1e242e'); rect(W, y0, W, H - y0, '#1e242e');
  rect(-W, y0 - 3, W*3, 3, 'rgba(0,0,0,0.55)'); rect(-W, y0, W*3, 1, '#8a8258');
  // frase actual: lo escrito en dorado apagado, los errores en rojo subrayados, la letra que toca resaltada
  const s = R.sent || [], errs = R.errs || new Set(); let h = 8.5; const tot = () => s.reduce((a, c) => a + (c === ' ' ? h*.75 : glyW(h)), 0); while (tot() > W - 40 && h > 5.5) h -= .5;
  const x0 = W/2 - tot()/2, yy = y0 + 11; let x = x0;
  for (let i = 0; i < s.length; i++){ const c = s[i], w = c === ' ' ? h*.75 : glyW(h), cur = i === R.idx, bad = errs.has(i);
    if (cur){ rect(x - 1, yy - h*.7, w + .5, h*1.4, '#e8e4d8'); rect(x - 1, yy + h*.85, w + .5, 1, '#e8c040'); }
    if (bad && i < R.idx){ rect(x, yy + h*.85, w - 1, 1, '#e04040'); if (c === ' ') rect(x, yy - h*.2, w - 1, h*.5, 'rgba(224,64,64,0.45)'); }
    if (c !== ' ') drawGlyph(c, x, yy, h, cur ? '#1a1c22' : i < R.idx ? (bad ? '#e84a4a' : '#c2ad62') : '#dcd8cc', !cur);
    x += w; }
  // la frase que viene
  const nx = R.pool[R.pi % R.pool.length], ns = (Array.isArray(nx) ? nx.join('') : String(nx)).toLowerCase(), sz = fitSize('> '+ns, W - x0 - 10, 6);
  txt('>', x0, y0 + 22.5, '#c2ad62', sz, 'left', true); txt(ns, x0 + tw('> ', sz), y0 + 22.5, '#8f8c82', sz, 'left');
  // barra de la alambrada: negro hasta el zombi más cercano, rojo oscuro detrás; rojo vivo lo que ya cedió
  const bx = 70, bw = W - bx - 6, by = y0 + 31.5, bh = 3;
  let front = 1, atW = 0; for (const z of R.zs) if (z.hp > 0){ front = Math.min(front, clamp((z.x - R.wallX - 6)/(W - R.wallX), 0, 1)); if (z.x <= R.wallX + 6 + 4*(z.sz || 1) + 1) atW++; }
  R.mk = R.mk == null ? front : R.mk + (front - R.mk)*.15; const dmg = clamp(1 - R.wire/100, 0, 1), cede = R.wire < 25;
  rect(bx - 1, by - 1, bw + 2, bh + 2, '#3a3428'); rect(bx, by, bw, bh, '#3a1414'); rect(bx, by, bw*R.mk, bh, '#0a0b0e');
  if (dmg > 0) rect(bx, by, bw*dmg, bh, cede ? '#c0201c' : '#8e2a20'); rect(bx + bw*R.mk - .5, by - 2, 1.2, bh + 4, '#ff6a40');
  txt(cede ? tr('ALAMBRADA CEDE','FENCE GIVING WAY') : atW ? atW + tr(' EN LA ALAMBRADA',' AT THE FENCE') : tr('ALAMBRADA LIBRE','FENCE CLEAR'), 5, by + 1.5, cede ? '#e84a3a' : atW ? '#d8d0b8' : '#9aa08a', 5, 'left', true); }
function endlessPanel(){ const bx = 160, bw = 314; frame(bx, BOT+3, bw, 22, '#140e26', '#6a5aa0');
  const s = R.sent, h = 9; const start = Math.max(0, R.idx - 22); let x = bx + 8;
  for (let i=start; i<s.length && x < bx + bw - 10; i++){ const c = s[i], w = c === ' ' ? h*.6 : glyW(h);
    if (i === R.idx){ rect(x - 1, BOT+7, w + .5, 14, C.amber); } if (c === ' '){ if (i === R.idx) rect(x+1, BOT+18, w-2, 1, '#0c0817'); x += w; continue; }
    drawGlyph(c, x, BOT+14, h, i < R.idx ? C.dim : i === R.idx ? '#0c0817' : C.ink, i !== R.idx); x += w; }
  txt('EL ALAMBRE', bx + 4, BOT+31, C.grey, 9); bar(bx + 60, BOT+29, bw - 66, 4, R.wire/100, R.wire > 30 ? '#c9b48a' : C.red); }
function bossPanel(){ const b = R.boss, p = R.prompt, x = 130, w = 220, y = TOP + 2;
  if (b.boss.id === 'topadora') return topadoraPanel(b, p, x, w, y); const h = p ? 44 : 20;
  frame(x, y, w, h, 'rgba(12,8,23,0.92)', '#a0405a'); fitTxt(b.boss.name+' · '+bossState(b), x + w/2, y + 6, w - 10, C.ink, 10); bar(x+6, y+12, w-12, 3, b.hp/b.max, C.red, '#3a1414');
  if (!p) return; const tabbed = p.tabbed, tc = tabbed ? C.teal : C.gold;
  const label = p.kind === 'placas' ? '¡TOMA CARRERILLA! TAB Y LAS LETRAS DE LOS CÍRCULOS' : p.kind === 'palabra' ? 'GRUÑE POR RADIO · TAB Y ESCRIBÍ · PERFECTAS '+(b.perf || 0)+'/3 = GOLPE x2' : p.kind === 'quemar' ? 'LEVANTA LA CARGA · TAB Y ESCRIBÍ '+p.text+(p.text === 'INCENDIAR' ? ' (DAÑO x2)' : ' · '+(2 - p.count % 3)+' MÁS Y VIENE INCENDIAR') : p.kind === 'charcos' ? 'CHARCOS CORROSIVOS · TAB Y LA TECLA DEL CHARCO' : (p.errs ? 'CARGO CON ERROR · '+((b.errSt || 0) >= 1 ? '¡OTRO ERROR Y EMBISTE!' : 'YA NO DUPLICA') : 'TE LEVANTA UN CARGO · TAB Y ESCRIBILO'+((b.errSt || 0) >= 1 ? ' · SI FALLÁS, EMBISTE' : ''));
  fitTxt((tabbed ? '' : '[TAB] ')+label, x + w/2, y + 21, w - 10, tc, 9);
  if (p.text){ const t = p.text, total = tw(t, 13); let cx = x + w/2 - Math.min(total, w-12)/2; const sz = fitSize(t, w - 12, 13); for (let i=0;i<t.length;i++){ const c = t[i]; txt(c, cx, y + 31, i < p.idx ? C.gold : C.ink, sz); cx += tw(c, sz); } }
  if (p.letters) fitTxt(p.letters.map((l,i) => i < p.idx ? '·' : l).join('  '), x + w/2, y + 31, w - 12, C.ink, 13);
  if (p.kind === 'charcos') fitTxt(b.puddles.map(q => q.key).join('  '), x + w/2, y + 31, w - 12, '#8af07a', 13);
  if (p.max < 90) bar(x+6, y + 39, w-12, 2, p.t/p.max, C.gold); }

function topadoraPanel(b, p, x, w, y){ const st = b.st || 'walk', left = (b.pl || []).filter(Boolean).length, h = 30;
  frame(x, y, w, h, 'rgba(12,8,23,0.92)', '#a0405a'); fitTxt(b.boss.name+' · '+bossState(b), x + w/2, y + 6, w - 10, C.ink, 10); bar(x+6, y+12, w-12, 3, b.hp/b.max, C.red, '#3a1414');
  let l1 = '', col = C.gold;
  if (p && p.kind === 'embestida'){ l1 = tr('EMBESTIDA INMINENTE','CHARGE INCOMING'); bar(x + 6, y + 24, w - 12, 2, 1 - p.t/p.max, '#e06a3a', '#2a1a14'); fitTxt(p.tabbed ? tr('MODO OBJETIVO · TIPEÁ LA LETRA DE LA PLACA','TARGET MODE · TYPE THE PLATE LETTER') : tr('TAB: MODO OBJETIVO','TAB: TARGET MODE'), x + w/2, y + 19, w - 10, p.tabbed ? C.teal : C.gold, 8); return; }
  if (st === 'rush') { l1 = tr('¡EMBISTE!','CHARGING!'); col = C.red; }
  else if (st === 'exposed') { l1 = tr('EXPUESTO TRAS EL IMPACTO · DAÑO DOBLE','EXPOSED AFTER IMPACT · DOUBLE DAMAGE'); col = C.teal; }
  else if (st === 'back') l1 = tr('RECUPERANDO · BLINDAJE ARRANCADO ','RECOVERING · ARMOR TORN ')+(6 - left)+'/6';
  else l1 = left < 6 ? tr('AVANZANDO · BLINDAJE ARRANCADO ','ADVANCING · ARMOR TORN ')+(6 - left)+'/6' : tr('AVANZANDO · BLINDADO','ADVANCING · ARMORED');
  fitTxt(l1, x + w/2, y + 21, w - 10, col, 8); }
// ---------- fondo del menú ----------
const MENU = {zs:null};
const MENU_MAPS = () => Object.keys(DK_MAPS).filter(k => k !== 'centro');
function drawMenuBg(dt){ const m = DK_MAPS[MENU_MAPS()[MENU.mi || 0]] || DK_MAPS.barrio; g.drawImage(mapCanvas(m), 0, 0, W, H); drawAnim(m);
  if (!MENU.zs){ MENU.zs = []; for (let i=0;i<10;i++){ const z = ZOMBIES[i % 9]; MENU.zs.push({id:z.id, d:z, x:rnd(90,480), y:rnd(m.lane[0]+6, m.lane[1]-2), sz:z.sz, ph:Math.random()*6, hit:0, stun:0, burn:0, shield:0, hp:1, max:1, spd:z.spd*PX*.4}); } }
  const ents = MENU.zs.map(z => ({y:z.y, z})); for (const pr of (m.props||[])) ents.push({y:pr.baseY, pr}); ents.sort((a,b) => a.y-b.y);
  for (const e of ents){ if (e.z){ const z = e.z; z.x -= z.spd*dt; if (z.x < 70) z.x = 490; const spr = ZSPR[z.id], img = spr.f[Math.floor(now*10 + z.ph*3) % spr.f.length], sc = zsc(z); g.drawImage(img, z.x - spr.ax*sc, z.y + 1 - spr.ay*sc, img.width*sc, img.height*sc); } else DK_DRAWPROP(g, e.pr, now); }
  if (m.fg) m.fg(g, now); drawChar(g, charImg(SAVE.char, Math.sin(now*2.4) > 0 ? 1 : 0), m.player.x - 8, m.player.y - 19);
  if (SAVE.opts.clima !== 'despejado') nightRain(dt); }
function nightRain(dt){ g.fillStyle = '#0a1024b8'; g.fillRect(0, 0, W, H);
  g.save(); g.globalCompositeOperation = 'lighter'; for (const [lx, ly, r, a] of [[372, 96, 70, .22], [300, 205, 55, .14], [455, 160, 40, .1]]){ const fl = a*(1 + .08*Math.sin(now*9 + lx)); const gr = g.createRadialGradient(lx, ly, 2, lx, ly, r); gr.addColorStop(0, `rgba(255,200,110,${fl})`); gr.addColorStop(1, 'rgba(255,200,110,0)'); g.fillStyle = gr; g.fillRect(lx - r, ly - r, r*2, r*2); }
  g.restore();
  if (!MENU.rain) MENU.rain = Array.from({length:150}, () => ({x:Math.random()*W, y:Math.random()*H, v:rnd(220, 320), l:rnd(4, 8)}));
  g.fillStyle = '#9fb4d655'; for (const d of MENU.rain){ d.y += d.v*dt; d.x -= d.v*.12*dt; if (d.y > H){ d.y = -8; d.x = Math.random()*W + 20; } g.fillRect(d.x, d.y, .6, d.l); }
  if (Math.random() < dt*.08){ MENU.flash = .25; } if (MENU.flash > 0){ g.fillStyle = `rgba(200,215,255,${MENU.flash*.5})`; g.fillRect(0, 0, W, H); MENU.flash -= dt; } }

// ---------- escena chica con el mismo motor del juego: vistas previas de mapas y el PROBALO del manual ----------
function sceneDraw(ctx, mapId, st){ const m = DK_MAPS[mapId], og = g, oR = R; g = ctx;
  try { R = {map:m, mode:'classic', lane:[m.lane[0]+6, m.lane[1]-2], wallX:m.wallX, wall:{hp:100, max:100, touch:-99}, fullWall:mapId === 'barrio', zs:st.zs, paused:true, px:m.player.x, py:m.player.y, shMode:st.shSel || null, ch:CHARS.find(c => c.id === SAVE.char) || CHARS[0]};
    g.imageSmoothingEnabled = false; g.drawImage(mapCanvas(m), 0, 0, W, H); drawAnim(m); drawBarricade();
    const ents = st.zs.map(z => ({y:z.y, z})); for (const pr of (m.props || [])) ents.push({y:pr.baseY, pr}); ents.sort((a, b) => a.y - b.y);
    for (const e of ents){ if (e.z) drawZ(e.z); else DK_DRAWPROP(g, e.pr, now); } if (m.fg) m.fg(g, now);
    const b = Math.sin(now*2.4) > 0 ? 1 : 0; drawArmed(g, R.ch, R.px, R.py, b, st.aim || 0, 1, st.flash > 0 ? .06 : 0, st.flash || 0, st.flash > 0 ? 0 : 9);
    for (const q of (st.shots || [])){ g.globalAlpha = Math.max(0, q.t/.12); g.strokeStyle = '#ffe2a0'; g.lineWidth = 1; g.beginPath(); g.moveTo(q.x0, q.y0); g.lineTo(q.x1, q.y1); g.stroke(); g.globalAlpha = 1; }
    if (st.hud){ R = null; st.hud(); }
  } finally { g = og; R = oR; } }

// ---------- bomba nuclear táctica: cae una bomba en el medio del campo y explota (hongo en bloques, como el video) ----------
const NUKE_FALL = 1.0, NUKE_LEN = 2.5;
function nukeRng(seed){ let s = seed >>> 0 || 1; return () => (s = (s*16807) % 2147483647)/2147483647; }
function drawNukeBomb(x, y, k){ // bomba de verdad, cayendo con la punta hacia abajo; k = 0..1 avance de la caída. Detalles amarillos para que resalte
  const wob = Math.sin(k*28)*.06*(1 - k); g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(wob); g.scale(1.7, 1.7);
  rect(-6, -12, 3, 5, '#3a4628'); rect(3, -12, 3, 5, '#3a4628'); rect(-1, -13, 2, 6, '#3a4628'); rect(-6, -12, 3, 1, '#f4d03a'); rect(3, -12, 3, 1, '#f4d03a'); rect(-1, -13, 2, 1, '#f4d03a'); // aletas con puntas amarillas
  rect(-5, -9, 10, 2, '#2e3622'); rect(-5, -9, 10, .7, '#f4d03a');
  rect(-4, -8, 8, 15, '#55643a'); rect(-4, -8, 2, 15, '#6e7f4a'); rect(2, -8, 2, 15, '#3e4a2a'); // cuerpo
  rect(-4, -3, 8, 3, '#f4d03a'); for (let i = -4; i < 4; i += 2) rect(i, -3, 1, 3, '#1a1a14'); // franja de peligro
  rect(-4, 4, 8, 1, '#f4d03a'); // segunda franja amarilla
  rect(-1.5, 0.6, 3, 3, '#f4d03a'); rect(-.5, 1.6, 1, 1, '#1a1a14'); rect(-1.5, .6, 1, 1, '#1a1a14'); rect(.5, .6, 1, 1, '#1a1a14'); rect(-.5, 2.6, 1, 1, '#1a1a14'); // símbolo nuclear
  rect(-3, 7, 6, 2, '#3e4a2a'); rect(-3, 7, 6, .8, '#f4d03a'); rect(-2, 9, 4, 1.4, '#f4d03a'); rect(-1, 10.2, 2, .8, '#c8a020'); // punta con anillo y espoleta amarilla
  g.restore(); }
const mixHex = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v)*k).toString(16).padStart(2, '0')).join(''); };
// réplica del video: núcleo y domo pálidos con aro blanco desparejo, domo naranja, burbujas con chorritos, racimo de bolas con aro amarillo en la base,
// capas de fuego (marrón, rojo, naranja) con base pálida, capas rojas, y humo rosado-marrón que se abre en el medio; esquirlas por toda la pantalla
function nukeBlob(cx, cy, rx, ry, col, seed, jag = 1){ const r = nukeRng(seed); g.fillStyle = col; for (let yy = -Math.ceil(ry); yy <= Math.ceil(ry); yy++){ const w0 = rx*Math.sqrt(Math.max(0, 1 - (yy/ry)**2)); if (w0 < .5) continue; const j = Math.round((r() - .5)*jag*2); g.fillRect(Math.round(cx - w0 + j), Math.round(cy + yy), Math.round(w0*2 - j*.5), 1); } }
function nukeRing(cx, cy, rr, ry, col, th, seed, keep){ const r = nukeRng(seed), n = Math.max(40, Math.round(rr*1.6)); g.fillStyle = col; for (let i = 0; i < n; i++){ const t = i/n*6.2832, on = r() < keep, jit = (r() - .5)*th*1.6, w = th + (r() < .4 ? 2 : 0), h = th + (r() < .3 ? 1 : 0); if (on) g.fillRect(Math.round(cx + Math.cos(t)*(rr + jit) - w/2), Math.round(cy + Math.sin(t)*(ry + jit) - h/2), w, h); } }
// bola de fuego con volumen: sombra rojiza abajo, cuerpo naranja, luces amarillas arriba y textura de llamas, con borde desparejo
function fireBall(cx, cy, rx, ry, seed){ const r = nukeRng(seed + 900), j = Math.max(.5, rx*.025);
  nukeBlob(cx + rx*.06, cy + ry*.1, rx, ry, '#b8401a', seed, j*1.4);
  nukeBlob(cx - rx*.02, cy - ry*.03, rx*.9, ry*.86, '#e8781c', seed + 1, j*1.2);
  nukeBlob(cx - rx*.1, cy - ry*.14, rx*.72, ry*.66, '#f0a028', seed + 2, j);
  nukeBlob(cx - rx*.28, cy - ry*.34, rx*.38, ry*.3, '#ffc848', seed + 3, j*.8);
  nukeBlob(cx - rx*.34, cy - ry*.42, rx*.16, ry*.12, '#fff0b0', seed + 4, .3);
  for (let i = 0; i < Math.max(3, rx*.5); i++){ const a = r()*6.28, d = Math.sqrt(r())*.8, x = cx + Math.cos(a)*rx*d, y = cy + Math.sin(a)*ry*d; g.fillStyle = r() < .5 ? '#c8501a' : '#ffd060'; g.fillRect(Math.round(x), Math.round(y), 2 + Math.round(r()*2), 1 + Math.round(r())); } }
function nukeStripes(cx, base, V, e, k2, seed, mode){ // franjas horizontales en bloques, como el video
  const sr = nukeRng(seed), spread = 1 + k2*.7, top = base - V*1.3*(1 + k2*.06), rows = Math.round((base - top)/5);
  for (let i = 0; i < rows; i++){ const y = top + i*5, f = i/rows, prof = Math.sin(Math.PI*Math.min(1, f*1.04 + .02)), w0 = V*(.5 + .58*prof)*spread*(.85 + sr()*.3), off = (sr() - .5)*V*.22;
    if (mode === 2 && Math.abs(f - .55) < .06 + .14*k2){ sr(); sr(); continue; } // el humo se abre en el medio
    let col; const z = sr();
    if (mode === 0) col = f > .86 ? (z < .6 ? '#fff0a8' : '#f0a028') : z < .4 ? '#e83a10' : z < .75 ? '#5a1206' : '#f0a028';
    else if (mode === 1) col = f > .9 ? '#7a1a08' : z < .7 ? '#e83a10' : z < .9 ? '#c02a0a' : '#5a1206';
    else col = z < .45 ? '#a85a48' : z < .8 ? '#7a3a2e' : '#c07a64';
    const segs = 1 + Math.floor(sr()*3); let x = cx - w0 + off; const end = cx + w0 + off;
    for (let s = 0; s < segs; s++){ const len = (end - x)/(segs - s)*(.75 + sr()*.5), sw = Math.max(3, Math.round(len - (s < segs - 1 ? 3 + sr()*6 : 0))); g.fillStyle = col;
      g.fillRect(Math.round(x), Math.round(y), sw, 5); // bloque principal
      if (sr() < .6) g.fillRect(Math.round(x + sr()*sw*.5), Math.round(y) - 2, Math.round(sw*(.2 + sr()*.4)), 2); // escalón arriba
      if (sr() < .5) g.fillRect(Math.round(x + sr()*sw*.6), Math.round(y) + 5, Math.round(sw*(.15 + sr()*.3)), 2); // escalón abajo
      x += len; } } }
function drawNukeFx(p){ const t = p.l - p.t, V = p.v || 86, cx = p.x, cy = p.y, base = cy + V*.5, sd = p.seed;
  if (t < NUKE_FALL){ const k = t/NUKE_FALL, y0 = TOP - 30, by = y0 + (cy - 17 - y0)*k*k;
    g.globalAlpha = .25 + .45*k; g.fillStyle = '#000'; g.beginPath(); g.ellipse(cx, cy, 3 + 9*k, 1.2 + 2.5*k, 0, 0, 7); g.fill(); g.globalAlpha = 1;
    if (k > .55 && Math.sin(t*40) > 0){ g.globalAlpha = (k - .55)*1.6; rect(cx - 6, cy - .5, 4, 1, '#ff4a2a'); rect(cx + 2, cy - .5, 4, 1, '#ff4a2a'); rect(cx - .5, cy - 3, 1, 2, '#ff4a2a'); rect(cx - .5, cy + 1, 1, 2, '#ff4a2a'); g.globalAlpha = 1; }
    drawNukeBomb(cx, by, k); return; }
  const e = t - NUKE_FALL, L = NUKE_LEN;
  if (e < .2){ g.globalAlpha = .55*(1 - e/.2); g.fillStyle = '#d8d8d4'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; } // la pantalla se pone gris clara
  if (e < 1.4){ fitTxt(tr('BOMBA NUCLEAR TÁCTICA','TACTICAL NUKE'), cx, Math.max(TOP + 14, cy - V*.95), 200, '#7af0d0', 9, true); }
  // esquirlas amarillas pálidas que vuelan por toda la pantalla
  { const pr = nukeRng(sd + 3); for (let i = 0; i < 90; i++){ const a = pr()*6.2832, sp = 80 + pr()*300, tt = Math.min(e, 1.8), d = sp*tt*(1 - tt*.22); if (e > 1.8) break; g.globalAlpha = Math.max(0, 1 - e/1.8); const px = cx + Math.cos(a)*d, py = cy + Math.sin(a)*d*.85; g.fillStyle = '#e8dc98'; g.fillRect(Math.round(px), Math.round(py), pr() < .5 ? 2 : 3, pr() < .5 ? 3 : 4); } g.globalAlpha = 1; }
  // aro blanco desparejo que se agranda y se rompe en cuadraditos amarillos
  if (e < 1.1){ const k = e/1.1, rr = V*(.42 + 2.2*k), keep = e < .3 ? .95 : Math.max(.12, .85 - k*.8); g.globalAlpha = 1 - k*.5; nukeRing(cx, cy, rr, rr*.92, e < .3 ? '#f4f4f0' : '#e8dc98', e < .3 ? 5 : 3, sd + Math.floor(e*16), keep); g.globalAlpha = 1; }
  if (e < .1){ nukeBlob(cx, cy - V*.02, V*.34, V*.32, '#d8d8d4', sd + 1, .3); nukeBlob(cx, base, V*.46, V*.27, '#fff0c0', sd + 2, .3); return; }
  if (e < .24){ fireBall(cx, base, V*.62, V*.38, sd + 4); return; }
  if (e < .44){ const k = (e - .24)/.2; fireBall(cx, base - V*.04, V*.66, V*.42, sd + 5); // burbujas que suben con chorritos
    const br = nukeRng(sd + 6); for (let i = 0; i < 8; i++){ const ox = (br() - .5)*V*1.15, rise = V*(.45 + br()*.6)*(.4 + .6*k), rad = V*(.07 + br()*.08)*(.7 + .5*k); g.fillStyle = '#c8601a'; g.fillRect(Math.round(cx + ox), Math.round(base - rise), 3, Math.round(rise*.7)); g.fillStyle = '#f0a028'; g.fillRect(Math.round(cx + ox - 1), Math.round(base - rise), 2, Math.round(rise*.7)); fireBall(cx + ox, base - rise, rad, rad, sd + 20 + i); } return; }
  if (e < .66){ const k = (e - .44)/.22, br = nukeRng(sd + 7); // racimo de bolas naranjas, aro amarillo achatado en la base y núcleo pálido
    for (let i = 0; i < 10; i++){ const ox = (br() - .5)*V*1.4, oy = V*(.1 + br()*1.05), rad = V*(.17 + br()*.15)*(.85 + .3*k); fireBall(cx + ox, base - oy, rad, rad*.92, sd + 30 + i); }
    nukeBlob(cx, base + 3, V*.46, V*.22, '#fff0b0', sd + 8, .3); for (let i = 0; i < 6; i++) rect(Math.round(cx + (br() - .5)*V*.9), Math.round(base - br()*V*.3), 4, 3, br() < .5 ? '#fff0b0' : '#ffd060');
    nukeRing(cx, base + 3, V*1.1, V*.14, '#f8e070', 2, sd + 11, 1); return; }
  const k2 = Math.min(1, (e - .66)/(L - .66));
  if (e < 1.05){ nukeStripes(cx, base, V, e, k2, sd + 12 + Math.floor(e*6), 0); nukeBlob(cx, base + 3, V*.42, V*.12, '#fff0b0', sd + 14, .4); nukeRing(cx, base + 3, V*1.15*(1 + k2*.3), V*.14, '#f8e070', 2, sd + 13, 1); return; } // capas de fuego
  if (e < 1.35){ nukeStripes(cx, base, V, e, k2, sd + 15 + Math.floor(e*6), 1); g.globalAlpha = (1.35 - e)/.3; nukeRing(cx, base + 3, V*1.3*(1 + k2*.3), V*.14, '#c0503a', 2, sd + 16, .6); g.globalAlpha = 1; return; } // capas rojas
  g.globalAlpha = e < 1.9 ? 1 : Math.max(0, 1 - (e - 1.9)/(L - 1.9)); nukeStripes(cx, base - k2*V*.15, V, e, k2, sd + 17 + Math.floor(e*4), 2); g.globalAlpha = 1; } // humo rosado-marrón que se abre

// lanzallamas del Doc (opción 2 de la vista previa): chorro pálido, lenguas con punta en capas rojo/naranja/amarillo y brasas
function flBlob(cx, cy, r, col){ g.fillStyle = col; const ry = r*.8; for (let yy = -Math.ceil(ry); yy <= Math.ceil(ry); yy++){ const w = r*Math.sqrt(Math.max(0, 1 - (yy/ry)**2)); if (w < .5) continue; g.fillRect(Math.round(cx - w), Math.round(cy + yy), Math.max(1, Math.round(w*2)), 1); } }
// Bombero: perdigones como trazadoras largas y finas que salen en abanico (copiado del video)
function shellTracer(b){ const v = Math.hypot(b.vx, b.vy) || 1, ux = b.vx/v, uy = b.vy/v, trav = Math.hypot(b.x - b.x0, b.y - (b.y0 != null ? b.y0 : b.y)), L = Math.min(90, Math.max(8, trav));
  const tx = b.x - ux*L, ty = b.y - uy*L, gr = g.createLinearGradient(tx, ty, b.x, b.y); gr.addColorStop(0, 'rgba(240,170,80,0)'); gr.addColorStop(.6, 'rgba(250,215,140,0.55)'); gr.addColorStop(1, 'rgba(255,240,190,0.95)');
  g.strokeStyle = gr; g.lineWidth = .9; g.beginPath(); g.moveTo(tx, ty); g.lineTo(b.x, b.y); g.stroke(); rect(b.x - .5, b.y - .5, 1.5, 1, '#fff6d8'); }
function drawFlame(F){ const o = FL, cols = ['#fff8d0','#ffd84a','#f8a028','#e8601a','#b8280e'], st = o.start, on = R.activeKind === 'ESTERILIZAR' && R.activeT > 0, t = F.t, dt = 1/60;
  g.save(); g.imageSmoothingEnabled = false;
  const rad = (p, f, mul, fd) => (1 - fd*f)*(1.2 + o.grow*.8*Math.pow(Math.max(0, f - st)/(1 - st), .85))*mul*(1 - Math.max(0, f - .82)*3);
  const tongue = (col, mul, fd) => { g.fillStyle = col; for (const p of F.P){ const f = p.age/p.life; if (f < st + .04) continue; const r = rad(p, f, mul, fd); if (r < 1) continue;
      const sp = Math.hypot(p.vx, p.vy) || 1, dx = p.vx/sp, dy = p.vy/sp, px = -dy, py = dx, fl = .7 + .5*Math.sin(t*22 + p.ph*7), len = r*(1.6 + 1.4*f)*fl, up = r*(.8 + 1.4*f)*fl, wob = Math.sin(t*15 + p.ph*4)*r*.5, tx = p.x - dx*len + px*wob, ty = p.y - dy*len - up + py*wob;
      g.beginPath(); g.moveTo(p.x + px*r, p.y + py*r); g.quadraticCurveTo(p.x + px*r*.4 - dx*len*.5, p.y + py*r*.4 - dy*len*.5 - up*.3, tx, ty); g.quadraticCurveTo(p.x - px*r*.6 - dx*len*.4, p.y - py*r*.6 - dy*len*.4 - up*.6, p.x - px*r, p.y - py*r); g.closePath(); g.fill(); } };
  const layer = (col, mul, minf, fd = 0) => { for (const p of F.P){ const f = p.age/p.life; if (f < minf) continue; const r = rad(p, f, mul, fd); if (r <= .4) continue; const sp = Math.hypot(p.vx, p.vy), n = 1 + Math.min(3, Math.floor(sp*.015));
      for (let q = 0; q < n; q++){ const u = q/n; flBlob(p.x - p.vx*dt*u*2.2 + (fd ? Math.cos(p.ph*3)*r*.5 : 0), p.y - p.vy*dt*u*2.2 + Math.sin(p.ph + f*9)*f*o.turb*.6 + (fd ? Math.sin(p.ph*5)*r*.6 : 0), r*(1 - u*.25), col); } } };
  tongue(cols[4], 1.05, 0); layer(cols[4], 1.15, st); tongue(cols[3], .9, 0); layer(cols[3], 1.0, st); tongue(cols[2], .7, .2); layer(cols[2], .78, st); tongue(cols[1], .32, .7); layer(cols[1], .36, st, .8);
  for (const p of F.P){ const f = p.age/p.life; if (f > .62) continue; flBlob(p.x, p.y, (1 + o.grow*.25*f)*.5, cols[0]); }
  for (const e of F.E){ g.globalAlpha = 1 - e.age/e.life; g.fillStyle = '#f08a2a'; g.fillRect(Math.round(e.x), Math.round(e.y), 1, 1); }
  g.restore(); g.globalAlpha = 1; }

// granada aturdidora del Guerrillero (como el video): cápsula azul que gira en el aire; al caer, fogonazo blanco, disco azul con grietas,
// aro azul grueso con núcleo cian y rayo blanco en zigzag, y un aro gris que se abre mientras se rompen los pedazos azules
function drawStunGrenade(p){ const s = (p.small || p.half ? .75 : 1)*1.15, a = (p.t || 0)*12; g.save(); g.translate(Math.round(p.cx), Math.round(p.cy)); g.rotate(a); g.scale(s, s); // granada de mano azul: cuerpo cuadriculado, capuchón, palanca y anilla
  rect(-3, -2, 6, 7, '#0e2a5a'); rect(-2, -3, 4, 9, '#0e2a5a'); // silueta (cuerpo ovalado)
  rect(-2, -2, 4, 7, '#1a4a9a'); rect(-2.5, -1, 5, 5, '#1a4a9a'); rect(-2, -2, 1, 6, '#3a7ae0'); rect(-1, -2, 1, 1, '#5aa0ff'); // volumen y brillo
  rect(-2.5, 0.5, 5, .7, '#0a1e44'); rect(-2.5, 2.5, 5, .7, '#0a1e44'); rect(-.4, -2, .8, 7, '#0a1e44'); // cuadriculado
  rect(-1.5, -4.5, 3, 2, '#2a5ab8'); rect(-1.5, -4.5, 3, .7, '#6ab0ff'); // capuchón
  rect(1.2, -4.8, 1, 5.5, '#4a8ae8'); rect(1.2, -4.8, 1, 1, '#9acaff'); // palanca
  g.strokeStyle = '#7ab8ff'; g.lineWidth = .7; g.beginPath(); g.arc(-2.6, -4.6, 1.2, 0, 7); g.stroke(); // anilla
  g.restore(); }
function pxCircle(cx, cy, r, col, fill){ g.fillStyle = col; const R0 = Math.ceil(r); for (let y = -R0; y <= R0; y++){ const w = Math.sqrt(Math.max(0, r*r - y*y)); if (w < .5) continue; if (fill) g.fillRect(Math.round(cx - w), Math.round(cy + y), Math.round(w*2), 1); } }
function pxRing(cx, cy, r, th, col, keep = 1, seed = 1){ g.fillStyle = col; const n = Math.max(24, Math.round(r*3.2)), rr = nukeRng(seed); for (let i = 0; i < n; i++){ const t = i/n*6.2832; if (rr() > keep) continue; g.fillRect(Math.round(cx + Math.cos(t)*r - th/2), Math.round(cy + Math.sin(t)*r - th/2), th, th); } }
function drawStunFx(p){ const e = (p.l - p.t)*.76, r = p.r, x = p.x, y = p.y, sd = p.seed; g.save();
  if (e < .06){ pxCircle(x, y, r*.5, '#f4fffc', true); pxCircle(x, y, r*.5 - 1.5, '#ffffff', true); }
  else if (e < .17){ pxCircle(x, y, r*.68, '#1a7ae0', true); pxCircle(x, y, r*.6, '#2a98f4', true); pxCircle(x - 1, y - 1, r*.42, '#e8fff8', true); pxCircle(x - 1, y - 1, r*.3, '#ffffff', true);
    g.strokeStyle = '#d8fff8'; g.lineWidth = 1.2; const cr = nukeRng(sd); for (let i = 0; i < 3; i++){ const a = i*2.09 + cr()*.6; g.beginPath(); g.moveTo(x + Math.cos(a)*r*.3, y + Math.sin(a)*r*.3); g.lineTo(x + Math.cos(a + .15)*r*.5, y + Math.sin(a + .15)*r*.5); g.lineTo(x + Math.cos(a - .05)*r*.66, y + Math.sin(a - .05)*r*.66); g.stroke(); } }
  else if (e < .36){ const k = (e - .17)/.19, R1 = r*(.72 + .1*k); pxRing(x, y, R1, 3.5, '#1a8af0'); pxRing(x, y, R1 - 2.5, 1.5, '#4ab8ff'); pxRing(x, y, R1*.82, 1, '#8a9aaa', .8, sd + 3);
    const dz = r*.18; g.fillStyle = '#2ad8b8'; g.beginPath(); g.moveTo(x, y - dz*1.4); g.lineTo(x + dz, y); g.lineTo(x, y + dz*1.4); g.lineTo(x - dz, y); g.closePath(); g.fill(); pxCircle(x, y, dz*.45, '#e8fff8', true);
    const zr = nukeRng(sd + Math.floor(e*30)), ang = -.6 + zr()*.3; g.strokeStyle = '#ffffff'; g.lineWidth = 1.6; g.beginPath(); for (let i = 0; i <= 6; i++){ const u = i/6*2 - 1, off = (i % 2 ? 1 : -1)*r*.16; const px = x + Math.cos(ang)*u*R1*.85 - Math.sin(ang)*off, py = y + Math.sin(ang)*u*R1*.85 + Math.cos(ang)*off; i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke();
    g.strokeStyle = '#7af8e0'; g.lineWidth = .8; g.stroke(); }
  else { const k = (e - .36)/(p.l - .36), a = 1 - k; g.globalAlpha = a*.8; pxRing(x, y, r*(1 + .25*k), 1, '#7a8a9a', 1, sd + 5);
    g.globalAlpha = a; pxRing(x, y, r*(.6 + .15*k), 2.5, '#1a6ac8', .45 - k*.3, sd + 7); pxRing(x, y, r*.4*(1 - k*.4), 1.5, '#8a9aaa', .7, sd + 9);
    if (k < .5){ pxRing(x, y, r*.28, 2.5, '#1a8af0', 1, sd + 11); pxCircle(x, y, r*.14, '#2ad8b8', true); }
    const br = nukeRng(sd + 13); for (let i = 0; i < 10; i++){ const t = br()*6.28, d = r*(.3 + br()*.7)*(1 + k*.3); rect(Math.round(x + Math.cos(t)*d), Math.round(y + Math.sin(t)*d), 2, 1, br() < .5 ? '#2ad8b8' : '#1a7ae0'); } }
  g.restore(); g.globalAlpha = 1; }
