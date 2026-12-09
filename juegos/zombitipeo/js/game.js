// ===================== MOTOR DEL JUEGO =====================
const cv = document.getElementById('c'); let g = cv.getContext('2d'); // let: las vistas previas dibujan con el mismo motor en otro lienzo
let SCALE = 2, SCALEY = 2, OX = 0, OY = 0; cv.width = W*SCALE; cv.height = H*SCALE; // se recalcula en fit(): el lienzo va 1:1 con la pantalla, así el texto sale nítido
const C = {ink:'#f3ead7', dim:'#6a7280', grey:'#9aa4b0', gold:'#ffd166', amber:'#ffb547', red:'#ff5a5a', green:'#7bd36a', teal:'#5ee6c9', panel:'#140e26', edge:'#33275a', blood:'#6b0d0d'};
const FONT = '"PxNum", "Pixelify Sans", "Trebuchet MS", sans-serif', FONTD = FONT; // su M tiene la V marcada: no se confunde con la H
const clamp = (v,a,b) => v<a?a:v>b?b:v, rnd = (a,b) => a + Math.random()*(b-a), pick = a => a[Math.floor(Math.random()*a.length)];
const norm = c => String(c).normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase();
function mulberry(seed){ let a = seed>>>0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a>>>15, 1 | a); t = t + Math.imul(t ^ t>>>7, 61 | t) ^ t; return ((t ^ t>>>14)>>>0)/4294967296; }; }
function hashStr(s){ let h = 2166136261; for (const ch of s){ h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h>>>0; }
const today = () => { const d = new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
const fmtT = s => Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');

// ---------- dibujo ----------
function rect(x,y,w,h,col){ g.fillStyle = col; g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h)); }
function txt(s, x, y, col=C.ink, size=10, align='left', disp=false){ g.font = (disp ? '700 '+size*.8 : '600 '+size*.76)+'px '+FONT; g.textAlign = align; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, x, y); }
function tw(s, size=10, disp=false){ g.font = (disp ? '700 '+size*.8 : '600 '+size*.76)+'px '+FONT; return g.measureText(s).width; }
function fitSize(s, maxW, size, disp){ while (size > 6 && tw(s, size, disp) > maxW) size -= .5; return size; }
function fitTxt(s, cx, y, maxW, col, size, disp){ txt(s, cx, y, col, fitSize(s, maxW, size, disp), 'center', disp); }
function frame(x,y,w,h,fill,edge){ rect(x,y,w,h,edge); rect(x+1,y+1,w-2,h-2,fill); }
function bar(x,y,w,h,f,col,bg='#2a223e'){ rect(x,y,w,h,bg); rect(x,y,w*clamp(f,0,1),h,col); }

// ---------- audio sintetizado ----------
let ac = null, voices = 0, BUS = null;
function au(){ if (!SAVE.opts.sound) return null; if (!ac){ try { ac = new (window.AudioContext||window.webkitAudioContext)(); } catch(e){ return null; } } if (ac.state === 'suspended') ac.resume(); if (!BUS) makeBus(); return ac; }
function makeBus(){ const m = ac.createGain(), fx = ac.createGain(), amb = ac.createGain(), mus = ac.createGain(); fx.connect(m); amb.connect(m); mus.connect(m); m.connect(ac.destination); BUS = {m, fx, amb, mus}; applyAudio(); }
function applyAudio(){ if (!BUS) return; const o = SAVE.opts, t = ac.currentTime; BUS.m.gain.setTargetAtTime(o.sound ? o.vol : 0, t, .05); BUS.fx.gain.setTargetAtTime(o.sfx, t, .05); BUS.amb.gain.setTargetAtTime(o.amb, t, .2); BUS.mus.gain.setTargetAtTime(o.music ? o.musVol : 0, t, .2); }
function tone(f,d,type='square',v=.035,slide=0,out){ const a = au(); if (!a || voices > 24) return; voices++; const o = a.createOscillator(), gn = a.createGain(); o.type = type; o.frequency.value = f;
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide), a.currentTime+d); gn.gain.value = v; gn.gain.exponentialRampToValueAtTime(.0001, a.currentTime+d); o.connect(gn); gn.connect(out || BUS.fx); o.start(); o.stop(a.currentTime+d); o.onended = () => voices--; }
// ruido grave (pasa-bajos) para el estampido de la escopeta del Bombero
function boomLP(d, v, lp){ const a = au(); if (!a || voices > 24) return; voices++; const n = Math.max(1, Math.floor(a.sampleRate*d)), b = a.createBuffer(1, n, a.sampleRate), ch = b.getChannelData(0);
  for (let i = 0; i < n; i++) ch[i] = (Math.random()*2 - 1)*Math.pow(1 - i/n, 2.2); const s = a.createBufferSource(); s.buffer = b; const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; f.frequency.exponentialRampToValueAtTime(Math.max(80, lp*.25), a.currentTime + d); const gn = a.createGain(); gn.gain.value = v; s.connect(f); f.connect(gn); gn.connect(BUS.fx); s.start(); s.onended = () => voices--; }
// reproducir un sonido grabado (se decodifica una sola vez)
const SND_BUF = {}; function playRec(k, v = .6){ const a = au(); if (!a || typeof SND_B64 === 'undefined' || !SND_B64[k]) return false; const go = b => { const s = a.createBufferSource(), gn = a.createGain(); s.buffer = b; gn.gain.value = v; s.connect(gn); gn.connect(BUS.fx); s.start(); };
  if (SND_BUF[k] instanceof AudioBuffer){ go(SND_BUF[k]); return true; } if (!SND_BUF[k]){ const bin = atob(SND_B64[k]), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); SND_BUF[k] = 'loading'; a.decodeAudioData(u.buffer).then(b => { SND_BUF[k] = b; go(b); }).catch(() => { SND_BUF[k] = null; }); return true; } return true; }
function noise(d,v=.05,hp=800){ const a = au(); if (!a || voices > 24) return; voices++; const n = Math.max(1, Math.floor(a.sampleRate*d)), b = a.createBuffer(1,n,a.sampleRate), ch = b.getChannelData(0);
  for (let i=0;i<n;i++) ch[i] = (Math.random()*2-1)*(1-i/n); const s = a.createBufferSource(); s.buffer = b; const f = a.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; const gn = a.createGain(); gn.gain.value = v; s.connect(f); f.connect(gn); gn.connect(BUS.fx); s.start(); s.onended = () => voices--; }
// ambiente: lluvia en el menú, viento y ciudad en partida (ruido filtrado en bucle)
let AMB = null;
function ambience(kind){ const a = au(); if (!a) return; if (AMB && AMB.kind === kind) return; if (AMB){ const old = AMB; old.g.gain.setTargetAtTime(0, a.currentTime, .4); setTimeout(() => { try { old.s.stop(); } catch(e){} }, 1500); } if (!kind){ AMB = null; return; }
  const n = a.sampleRate*3, b = a.createBuffer(1, n, a.sampleRate), ch = b.getChannelData(0); let last = 0; for (let i=0;i<n;i++){ const w = Math.random()*2-1; last = kind === 'lluvia' ? w : (last + .03*w)/1.03; ch[i] = kind === 'lluvia' ? w : last*3.5; }
  const s = a.createBufferSource(); s.buffer = b; s.loop = true; const f = a.createBiquadFilter(); f.type = kind === 'lluvia' ? 'bandpass' : 'lowpass'; f.frequency.value = kind === 'lluvia' ? 2400 : 500; f.Q.value = .6;
  const g2 = a.createGain(); g2.gain.value = 0; g2.gain.setTargetAtTime(kind === 'lluvia' ? .07 : .05, a.currentTime, .8); s.connect(f); f.connect(g2); g2.connect(BUS.amb); s.start(); AMB = {kind, s, g:g2}; }
// música: temas muy tranquilos generados en vivo (pad suave, piano eléctrico, bajo redondo y eco). Uno para el menú y uno por nivel
const MUS = {on:false, step:0, next:0, timer:null, song:null, out:null};
const mf = n => 440*Math.pow(2, (n-69)/12);
const SONGS = {
  menu:     {bpm:62, cut:1400, prog:[[50,57,62,65,69],[46,53,58,62,65],[43,50,55,58,62],[45,52,57,61,64]], ep:[0,-1,-1,2,-1,-1,3,-1,-1,-1,1,-1,4,-1,-1,-1], brush:0},
  barrio:   {bpm:70, cut:1700, prog:[[48,55,60,64,67],[45,52,57,60,64],[41,48,53,57,60],[43,50,55,59,62]], ep:[1,-1,2,-1,-1,3,-1,-1,0,-1,-1,2,-1,4,-1,-1], brush:1},
  vivero:   {bpm:64, cut:1500, prog:[[53,60,64,67,72],[50,57,60,64,69],[46,53,57,62,65],[48,55,58,62,67]], ep:[2,-1,-1,-1,4,-1,3,-1,-1,-1,2,-1,-1,1,-1,-1], brush:0, bell:1},
  desierto: {bpm:58, cut:1200, prog:[[45,52,57,60,64],[43,50,55,59,62],[41,48,53,57,64],[40,47,52,56,59]], ep:[0,-1,-1,-1,-1,-1,2,-1,-1,-1,-1,-1,1,-1,3,-1], brush:0, drone:1},
  puente:   {bpm:68, cut:1600, prog:[[51,58,62,65,70],[48,55,58,63,67],[44,51,55,60,63],[46,53,56,60,65]], ep:[1,-1,-1,3,-1,2,-1,-1,4,-1,-1,-1,2,-1,1,-1], brush:1},
  subte:    {bpm:66, cut:1300, prog:[[49,56,61,64,68],[47,54,57,61,66],[45,52,56,59,64],[44,51,56,59,63]], ep:[0,-1,2,-1,-1,-1,3,-1,1,-1,-1,4,-1,-1,-1,-1], brush:1},
  daily:    {bpm:60, cut:1500, prog:[[55,62,66,69,74],[52,59,62,66,71],[48,55,59,64,67],[50,57,60,64,69]], ep:[2,-1,-1,4,-1,-1,-1,3,-1,-1,1,-1,-1,-1,2,-1], brush:0, bell:1}
};
const songFor = () => !R ? 'menu' : R.mode === 'classic' ? (R.lvMap || 'barrio') : R.mode === 'daily' ? 'daily' : 'subte';
function musOut(){ if (MUS.out) return MUS.out; const a = ac, inp = a.createGain(), lp = a.createBiquadFilter(), dl = a.createDelay(1.5), fb = a.createGain(), dlf = a.createBiquadFilter(), wet = a.createGain();
  lp.type = 'lowpass'; lp.frequency.value = 1500; lp.Q.value = .3; dl.delayTime.value = .48; fb.gain.value = .38; dlf.type = 'lowpass'; dlf.frequency.value = 1100; wet.gain.value = .45;
  inp.connect(lp); lp.connect(BUS.mus); lp.connect(dl); dl.connect(dlf); dlf.connect(fb); fb.connect(dl); dlf.connect(wet); wet.connect(BUS.mus); return MUS.out = {inp, lp}; }
function musicTick(){ const a = ac; if (!a || !BUS) return; const out = musOut();
  while (MUS.next < a.currentTime + .3){ { const want = songFor(); if (want !== MUS.song){ MUS.song = want; MUS.step = 0; out.lp.frequency.setTargetAtTime(SONGS[want].cut, a.currentTime, 1); } } /* cambia de tema apenas cambia la escena */
    const S = SONGS[MUS.song] || SONGS.menu, spb = 60/S.bpm/2, st = MUS.step, ch = S.prog[Math.floor(st/16) % S.prog.length], t = MUS.next, chordLen = spb*16;
    const note = (f, start, att, dur, rel, type, v) => { const o = a.createOscillator(), gn = a.createGain(); o.type = type; o.frequency.value = f; gn.gain.setValueAtTime(0, start); gn.gain.linearRampToValueAtTime(v, start + att); gn.gain.setValueAtTime(v, start + att + dur); gn.gain.exponentialRampToValueAtTime(.0001, start + att + dur + rel); o.connect(gn); gn.connect(out.inp); o.start(start); o.stop(start + att + dur + rel + .05); };
    const pluck = (f, start, v, d) => { const o = a.createOscillator(), o2 = a.createOscillator(), gn = a.createGain(), g2 = a.createGain(); o.type = 'sine'; o2.type = 'sine'; o.frequency.value = f; o2.frequency.value = f*2.001; gn.gain.setValueAtTime(0, start); gn.gain.linearRampToValueAtTime(v, start + .012); gn.gain.exponentialRampToValueAtTime(.0001, start + d); g2.gain.value = .22; o.connect(gn); o2.connect(g2); g2.connect(gn); gn.connect(out.inp); o.start(start); o2.start(start); o.stop(start + d + .05); o2.stop(start + d + .05); };
    if (st % 16 === 0){ for (let k = 1; k < ch.length; k++){ note(mf(ch[k]), t, 1.4, chordLen - 1.6, 2.2, 'sine', .016); note(mf(ch[k])*1.003, t, 1.6, chordLen - 1.8, 2.2, 'triangle', .007); } // pad
      note(mf(ch[0] - 12), t, .25, chordLen*.55, 1.6, 'sine', .07); if (S.drone) note(mf(ch[0] - 24), t, 2, chordLen - 2, 2, 'sine', .035); }
    if (st % 16 === 10) note(mf(ch[0] - 5), t, .2, spb*3, 1.2, 'sine', .035); // bajo: la quinta, suave
    const e = S.ep[st % 16]; if (e >= 0 && (Math.floor(st/16) % 2 === 0 || e !== 4)) pluck(mf(ch[Math.min(ch.length - 1, e)] + 12), t, .028, 2.4); // piano eléctrico
    if (S.bell && st % 32 === 22) pluck(mf(ch[2] + 24), t, .012, 3.2);
    if (S.brush && st % 4 === 2){ const n = a.createBufferSource(), len = Math.floor(a.sampleRate*.08), buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random()*2 - 1)*(1 - i/len); n.buffer = buf; const hp = a.createBiquadFilter(), gn = a.createGain(); hp.type = 'highpass'; hp.frequency.value = 5000; gn.gain.value = .006; n.connect(hp); hp.connect(gn); gn.connect(out.inp); n.start(t); }
    MUS.step++; MUS.next += spb; } }
function music(on){ const a = au(); if (!a) return; if (on && !MUS.on){ MUS.on = true; MUS.next = a.currentTime + .1; MUS.timer = setInterval(musicTick, 100); } if (!on && MUS.on){ MUS.on = false; clearInterval(MUS.timer); } }
const SEQ = notes => notes.forEach(([ms, f, d, ty, v, sl]) => setTimeout(() => tone(f, d, ty, v, sl || 0), ms));
const sfx = { victory(){ SEQ([[0,523,.14,'square',.03],[120,659,.14,'square',.03],[240,784,.14,'square',.03],[360,1047,.5,'square',.032],[360,523,.5,'triangle',.05],[360,784,.5,'triangle',.035],[620,1047,.12,'square',.025],[720,1175,.12,'square',.025],[820,1319,.7,'square',.03],[820,659,.7,'triangle',.05],[820,988,.7,'triangle',.03]]); },
  defeat(){ SEQ([[0,392,.3,'sawtooth',.03],[300,311,.3,'sawtooth',.03],[600,262,.45,'sawtooth',.03],[1000,196,1.1,'sawtooth',.035,.5],[1000,98,1.1,'triangle',.06,.6]]); },
  shopOpen(){ SEQ([[0,1568,.5,'sine',.05],[140,2093,.8,'sine',.045],[0,784,.3,'triangle',.02]]); setTimeout(() => { noise(.08,.05,3000); tone(2637,.25,'triangle',.02); }, 420); },
  shot(){ noise(.04,.04,1800); tone(190,.03,'square',.018,.5); }, shotgun(){ noise(.12,.09,500); tone(90,.1,'square',.04,.4); },
  bomberoShot(){ // escopeta del Bombero: chasquido seco, estampido grave con cola y el bombeo de la corredera
    noise(.03, .09, 2400); boomLP(.42, .32, 1600); tone(70, .22, 'sine', .07, .5); tone(140, .08, 'square', .025, .45);
    setTimeout(() => { noise(.025, .04, 1500); tone(300, .03, 'square', .018, -200); }, 260); setTimeout(() => { noise(.03, .05, 1000); tone(210, .04, 'square', .022); }, 340); },
  bomberoReload(n){ // carga cartucho por cartucho y al final bombea
    const k = Math.max(2, Math.min(5, n || 4)); for (let i = 0; i < k; i++) setTimeout(() => { noise(.02, .045, 2800); tone(520, .025, 'square', .016, -300); setTimeout(() => { noise(.04, .04, 700); tone(170, .05, 'triangle', .04); }, 45); }, i*150);
    setTimeout(() => { noise(.03, .05, 1600); tone(260, .04, 'square', .024, -180); setTimeout(() => { noise(.04, .06, 900); tone(190, .06, 'square', .03); }, 110); }, k*150 + 90); }, bad(){ tone(110,.08,'sawtooth',.03); },
  jam(){ tone(95,.2,'square',.05,.6); noise(.1,.04,300); }, unjam(){ tone(620,.05,'square',.03); setTimeout(()=>tone(940,.06,'square',.03),50); }, reload(){ tone(300,.05,'square',.025); },
  magReload(){ // recarga de pistola (Rober y Sydney): suelta el cargador, entra el nuevo y se monta la corredera
    noise(.025, .05, 2600); tone(820, .03, 'square', .02, -300);
    setTimeout(() => { noise(.05, .035, 600); tone(150, .07, 'triangle', .05, -40); }, 170);
    setTimeout(() => { noise(.03, .05, 1800); tone(240, .04, 'square', .03); }, 300);
    setTimeout(() => { noise(.02, .045, 3200); tone(1500, .02, 'square', .018, -500); }, 470);
    setTimeout(() => { noise(.035, .05, 1400); tone(420, .05, 'square', .028, -150); }, 540); }, reloaded(){ tone(520,.05,'square',.025); },
  kill(){ }, boom(){ }, /* el sonido de explosión se sacó de todo el juego */ pick(){ tone(520,.05,'square',.035); setTimeout(()=>tone(780,.07,'square',.035),60); }, hit(){ tone(70,.08,'square',.045); },
  word(){ tone(880,.03,'triangle',.022); }, tick(){ const a = au(); if (!a || !BUS) return; const t = a.currentTime, o = a.createOscillator(), g2 = a.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(2300, t); o.frequency.exponentialRampToValueAtTime(1500, t + .02); g2.gain.setValueAtTime(.012, t); g2.gain.exponentialRampToValueAtTime(.0001, t + .035); o.connect(g2); g2.connect(BUS.fx); o.start(t); o.stop(t + .04); }, zap(){ tone(1200,.08,'sawtooth',.025,.4); }, alarm(){ tone(440,.14,'square',.035); setTimeout(()=>tone(330,.14,'square',.035),150); }, coin(){ tone(1320,.05,'square',.02); } };

// ---------- guardado ----------
const SAVE = (() => { const d = {opts:{sound:true, diff:'INTERMEDIO', vol:.8, sfx:.9, amb:.6, music:true, musVol:.5, display:'ventana', res:'auto', vsync:true, fps:0, showFps:false, lang:'es', blood:true}, wallet:0, owned:[], cos:{}, last:null, newRecords:0, wallet:0, owned:[], cos:{}, char:'rober', unlocked:1, perks:{}, kits:[], kitEq:[], startCards:{}, seen:[], billetes:0, bestWave:0, peakWpm:0, endlessBest:0, daily:{}, runs:0};
  let o = d; try { o = Object.assign(d, JSON.parse(localStorage.getItem('dk2') || '{}')); } catch(e){}
  o.opts = Object.assign({sound:true, diff:'INTERMEDIO', vol:.8, sfx:.9, amb:.6, music:true, musVol:.5, display:'ventana', res:'auto', vsync:true, fps:0, showFps:false, lang:'es', blood:true}, o.opts || {});
  if (!DIFF[o.opts.diff]) o.opts.diff = 'INTERMEDIO';
  if (!o.diegote && ((o.codesUsed || []).includes('DIEGOTE') || (o.owned || []).length >= COSMETICS.length)) o.diegote = true; // quien ya usó DIEGOTE antes queda con el pase completo
  if (!o.maps){ const old = o.unlocked || 1; o.maps = [1, 2, 3, 4].filter(n => [1, 11, 21, 31][n - 1] <= old); } o.starts = o.starts || {};
  o.cos = o.cos || {}; if (o.cos.accesorio === 'perro'){ o.cos.accesorio = null; o.cos.animal = 'perro'; } if (o.cos.accesorio === 'murcielago') o.cos.accesorio = null; // el murciélago volvió como ANIMAL (si ya lo tenías, lo conservás); el perro pasó a ANIMALES
  o.cos = o.cos || {}; for (const s in o.cos) if (o.cos[s] && !COSMETICS.some(c => c.id === o.cos[s])) o.cos[s] = null;
  if (!o.cosWipe1){ o.cosWipe1 = 1; o.owned = []; o.cos = {}; o.cosBy = {}; } // reinicio único (v2.6.1): todos pierden los cosméticos y skins comprados
  if (!o.cosBy){ o.cosBy = {}; for (const ch of CHARS) o.cosBy[ch.id] = Object.assign({}, o.cos); } // cosméticos por personaje: cada uno arranca con lo que tenía puesto antes
  for (const id in o.cosBy){ const q = o.cosBy[id] || (o.cosBy[id] = {}); for (const s in q) if (q[s] && !COSMETICS.some(c => c.id === q[s])) q[s] = null; }
  if (o.diegote){ o.owned = COSMETICS.map(c => c.id); o.maps = [1, 2, 3, 4]; for (const n of o.maps) o.starts[n] = 41; }
  return o; })();
const tr = (es, en) => SAVE.opts.lang === 'en' ? en : es;
function persist(){ try { localStorage.setItem('dk2', JSON.stringify(SAVE)); } catch(e){} }

// ---------- mapa, piso (sangre y cadáveres) y geometría ----------
const FK = 3; let now = 0, R = null, floorC = cnv(W*FK, H*FK), floorX = floorC.getContext('2d'); floorX.scale(FK, FK); /* el piso (sangre y cuerpos) a 3x: detalles finos en vez de manchas pixeladas */
const MAPC = {};
// el fondo se hornea a 4x: las curvas (hojas, aguja, obelisco) quedan nítidas y los píxeles siguen siendo bloques
const MAPK = 4;
function mapCanvas(m){ return MAPC[m.name] || (MAPC[m.name] = (() => { const k = cnv(W*MAPK, H*MAPK), x = k.getContext('2d'); x.scale(MAPK, MAPK); m.bake(x); return k; })()); }
// la capa animada del mapa se dibuja a media resolución y a 30 por segundo: se ve igual y cuesta mucho menos
const ANIMC = document.createElement('canvas'); ANIMC.width = W*2; ANIMC.height = H*2; const ANIMX = ANIMC.getContext('2d'); let animT = -1, animM = null;
function drawAnim(m){ if (m !== animM || now - animT >= 1/30 || now < animT){ animT = now; animM = m; ANIMX.setTransform(1,0,0,1,0,0); ANIMX.clearRect(0, 0, ANIMC.width, ANIMC.height); ANIMX.setTransform(2,0,0,2,0,0); ANIMX.imageSmoothingEnabled = false; m.anim(ANIMX, now); }
  g.drawImage(ANIMC, 0, 0, W, H); }
function drawMapBg(m){ g.drawImage(mapCanvas(m), 0, 0, W, H); drawAnim(m); g.drawImage(floorC, 0, 0, W, H); }
function clearFloor(){ floorX.clearRect(0, 0, W, H); }
function fadeFloor(a){ floorX.globalCompositeOperation = 'destination-out'; floorX.fillStyle = 'rgba(0,0,0,'+a+')'; floorX.fillRect(0,0,W,H); floorX.globalCompositeOperation = 'source-over'; }
function stampBlood(x, y, size, dirX=0){ if (!SAVE.opts.blood) return; const f = floorX; // manchita suave y un par de gotas: un detalle en el piso, no un charco sucio
  f.save(); f.imageSmoothingEnabled = true;
  for (let i=0;i<2 + Math.min(3, Math.round(size));i++){ const a = Math.random()*6.28, d = Math.random()*size*1.2; f.globalAlpha = .26 + Math.random()*.14; f.fillStyle = i%2 ? '#5a0a0a' : '#6e1010';
    f.beginPath(); f.ellipse(x + Math.cos(a)*d + dirX*d*.6, y + Math.sin(a)*d*.35, size*(.7 + Math.random()*.5), size*(.25 + Math.random()*.15), 0, 0, 7); f.fill(); }
  for (let i=0;i<2 + Math.round(size);i++){ const a = Math.random()*6.28, d = size*1.6 + Math.random()*size*2; f.globalAlpha = .45; f.fillStyle = '#5a0a0a'; f.beginPath(); f.arc(x + Math.cos(a)*d + dirX*d, y + Math.sin(a)*d*.4, .35 + Math.random()*.3, 0, 7); f.fill(); }
  f.restore(); }
const DIE_T = .95, CORPSE = new Map();
function corpseImg(spr){ if (!CORPSE.has(spr)){ const c = cnv(spr.width, spr.height), x = c.getContext('2d'); x.drawImage(spr, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(38,22,18,.62)'; x.fillRect(0, 0, c.width, c.height); CORPSE.set(spr, c); } return CORPSE.get(spr); }
function stampCorpse(spr, x, y, sc){ const f = floorX, w = spr.width*sc*.85, h = spr.height*sc*.85; stampBlood(x - 2, y + .5, 1.6*sc, -.4);
  // tirado de costado, chico y apagado: un detalle sobre el piso con sombra suave, dibujado en alta resolución
  f.save(); f.imageSmoothingEnabled = true; f.globalAlpha = .22; f.fillStyle = '#000'; f.beginPath(); f.ellipse(x - h*.42, y + .6, h*.5, Math.max(1.2, w*.14), 0, 0, 7); f.fill();
  f.translate(x, y); f.rotate(-Math.PI/2); f.scale(.36, 1); f.globalAlpha = .62; f.drawImage(corpseImg(spr), -w/2, -h, w, h); f.restore(); f.globalAlpha = 1; }
function stampDeath(d){ if (d.boss) return stampCorpse(d.spr.f[0], d.x, d.y, d.sc); deathPose(floorX, d, 9, true); } // el zombi queda tirado y aplastado en el piso, con su charco
function gibs(x, y, n){ const skin = SAVE.opts.blood ? ['#8fd16a','#6aa84f','#a03030','#7a1414','#5e0a0a'] : ['#8fd16a','#6aa84f','#4a6a3a'];
  for (let i=0;i<n;i++) R.fx.push({x, y, vx:rnd(-30, 70), vy:rnd(-90, -30), g:260, gy:y + rnd(6, 12), t:.9, l:.9, col:skin[i % skin.length], s:i < 2 ? 3 : 2});
  if (SAVE.opts.blood) for (let i=0;i<8;i++) R.fx.push({x, y:y + 3, vx:rnd(10, 80), vy:rnd(-60, 10), g:240, gy:y + rnd(7, 11), t:.6, l:.6, col:i%2 ? '#7a1010' : '#a01818', s:1}); }

// ---------- entidades ----------
const LD = () => LVDIFF[1]; // los 4 niveles tienen la misma dificultad: solo cambia según PRINCIPIANTE / INTERMEDIO / EXPERTO
function mkZombie(id, x, y, wave){ const d = ZBY[id], dk = DIFF[SAVE.opts.diff], lh = LD().hp; const wv = wave || 1, hs = dk.hpScale || 0, wf = 1 + hs*Math.pow(clamp((wv - 1)/49, 0, 1), 1.2) + hs*.02*Math.max(0, wv - 50); /* vida que crece con las oleadas según la dificultad: leve en Principiante, notoria en Experto */ const hp = zHp(d, wave) * dk.hp * wf * (1 + lh[0] + (lh[1] - lh[0])*clamp(wv/50, 0, 1)); /* niveles 2 a 4: más vida, que crece con las oleadas */
  return {id, d, x, y, hp, max:hp, spd:d.spd*PX*dk.speed*rnd(.92,1.08)*(R && R.opt && R.opt.weekly === 'rapidos' ? 1.2 : 1), dmg:d.dmg*LD().dmg, sz:d.sz, ph:Math.random()*6, hit:0, stun:0, burn:0, burnT:0, burnDps:1,
    shield: id === 'escudo' ? hp*.8 : 0, shieldMax: id === 'escudo' ? hp*.8 : 0, atk:0, spec:rnd(1,4), stopX: id === 'escupidor' ? rnd(372, 440) : 0, /* el Escupidor se planta en un lugar al azar cerca de donde aparece */ buff:0, herd:false, aura:false}; }
function mkBoss(wave){ const b = BOSSES[wave], dk = DIFF[SAVE.opts.diff]; const z = mkZombie('tanque', W+30, R.map.bossY || (R.lane[0]+R.lane[1])/2, wave);
  Object.assign(z, {boss:b, id:b.id, hp:b.hp*dk.hp*LD().boss, max:b.hp*dk.hp*LD().boss, spd:b.spd*PX*dk.speed*(R && R.opt && R.opt.weekly === 'rapidos' ? 1.2 : 1), dmg:b.dmg, sz:1, shield:0, plates: b.id === 'topadora' ? 6 : 0, pl: b.id === 'topadora' ? [1,1,1,1,1,1].map(Boolean) : null, st:'walk', spec:5, stream:0, puddles:[]});
  return z; }
const isBoss = z => !!z.boss;
function zBox(z){ if (isBoss(z)) return {w:30, h:64}; const s = isBoss(z) ? 1 : z.sz, w = (isBoss(z) ? BW : ZW)*s, h = (isBoss(z) ? BH : ZH)*s; return {w, h}; }

// ---------- mercado permanente: ventajas, kits y cartas iniciales ----------
const PL = id => ((SAVE.perks || {})[id] || 0);
// código DIEGOTE: todo el mercado comprado y aplicado (ventajas al máximo, kits, cartas iniciales, cosméticos y mapas)
if (typeof SAVE !== 'undefined' && SAVE.diegote && !SAVE.armaFix){ SAVE.armaFix = 1; if (SAVE.cos) delete SAVE.cos.arma; for (const id in SAVE.cosBy || {}) delete SAVE.cosBy[id].arma; try { persist(); } catch(e){} }
// cosméticos de cada personaje (COS_TRY: lo que te estás probando en la vista previa, sin guardarlo)
let COS_TRY = null; function cosOf(id){ if (COS_TRY && COS_TRY.id === id) return COS_TRY.o; if (!id) return {}; const b = SAVE.cosBy || (SAVE.cosBy = {}); return b[id] || (b[id] = {}); }
function grantAll(){ SAVE.diegote = true; SAVE.perks = Object.fromEntries(PERKS.flatMap(g => g.items).map(p => [p.id, p.max])); SAVE.kits = KITS.map(k => k.id);
  SAVE.kitEq = ['carpeta','archivo','ultima','prototipo','asedio']; SAVE.seen = [...AUG_IDS]; /* las cartas iniciales ya no vienen compradas: se eligen 3 en MERCADO > MEJORAS */
  SAVE.owned = COSMETICS.map(x => x.id); for (const ch of CHARS){ const q = cosOf(ch.id); for (const s of ['gorro','ropa','accesorio']) if (!q[s]) q[s] = COSMETICS.filter(c => c.slot === s).sort((a, b) => b.cost - a.cost)[0].id; }
  SAVE.maps = LEVELS.map(l => l.n); SAVE.starts = SAVE.starts || {}; for (const l of LEVELS) SAVE.starts[l.n] = 41; }
const mapOpen = n => (SAVE.maps || [1]).includes(n), startOpen = (n, w) => w === 1 || (mapOpen(n) && ((SAVE.starts || {})[n] || 1) >= w);
// Experiencia: 6 niveles. DIEGOTE = nivel máximo.
const xpNow = () => SAVE.diegote ? KIT_TIERS[KIT_TIERS.length - 1].xp : (SAVE.xp || 0);
const xpLevel = () => { const x = xpNow(); let n = 1; KIT_TIERS.forEach((t, i) => { if (x >= t.xp) n = i + 1; }); return n; };
const tierOpen = t => SAVE.diegote || xpNow() >= t.xp;
if (typeof SAVE !== 'undefined' && SAVE.xp == null){ let x = 0; for (const t of KIT_TIERS) if ((SAVE.bestWave || 0) >= t.wave) x = Math.max(x, t.xp); SAVE.xp = x; } // quien ya tenía rango por oleada arranca con esa experiencia
function kitSlots(){ return Math.max(...KIT_TIERS.filter(tierOpen).map(t => t.slots)); }
function eqKits(){ return (SAVE.kitEq || []).filter(id => (SAVE.kits || []).includes(id) && KIT[id]).slice(0, kitSlots()); }
const cardsOwned = () => Object.keys(SAVE.startCards || {}).filter(id => AUGS[id]).reduce((s, id) => s + Math.max(0, SAVE.startCards[id] || 0), 0); // compras hechas: cada nivel cuenta como una
// cartas compradas para empezar la partida: todas las que compraste (hasta 3; algunos kits suman lugares)
const cardCap = () => startCap(); // 4 compras de cartas, más las que sumen tus kits equipados (Estuche +1, Archivo +2, Carpeta +3)
function cardEq(){ const own = SAVE.startCards || {}; return AUG_IDS.filter(id => own[id] > 0); }
const cardBuys = () => { const own = SAVE.startCards || {}, L = SAVE.cardOrder = (SAVE.cardOrder || []).filter(id => AUGS[id]); const cnt = {}; const out = []; for (const id of L){ cnt[id] = (cnt[id] || 0) + 1; if (cnt[id] <= (own[id] || 0)) out.push([id, cnt[id]]); } for (const id of AUG_IDS) for (let n = (cnt[id] || 0) + 1; n <= (own[id] || 0); n++) out.push([id, n]); return out; }; // una entrada por compra, en orden
if (typeof SAVE !== 'undefined' && !SAVE.cards315){ SAVE.cards315 = 1; const own = SAVE.startCards || {};
  if (SAVE.diegote) SAVE.startCards = {}; /* DIEGOTE ya no trae todas las cartas compradas */
  else { const keep = (Array.isArray(SAVE.cardEq) ? SAVE.cardEq : []).filter(id => own[id] > 0); for (const id of AUG_IDS) if (own[id] > 0 && !keep.includes(id)) keep.push(id); const k3 = keep.slice(0, START_CAP); for (const id in own) if (!k3.includes(id) && AUGS[id]){ for (let n = own[id]; n > 0; n--) SAVE.wallet = (SAVE.wallet || 0) + cardPrice(id, n - 1); delete own[id]; } } /* lo que pasaba de 3 cartas se devuelve en pesos */
  delete SAVE.cardEq; try { persist(); } catch(e){} }
if (typeof SAVE !== 'undefined' && !SAVE.ids320){ SAVE.ids320 = 1; const RN = {engrasado:'k_engrasado', reserva:'k_reserva'}; /* nombres internos únicos: kits y ventajas ya no comparten nombre con cartas */
  for (const k of ['kits', 'kitEq']) if (Array.isArray(SAVE[k])) SAVE[k] = SAVE[k].map(id => RN[id] || id);
  if (SAVE.perks && SAVE.perks.pesado != null){ SAVE.perks.armamento = SAVE.perks.pesado; delete SAVE.perks.pesado; } try { persist(); } catch(e){} }
if (typeof SAVE !== 'undefined' && !SAVE.cards317){ SAVE.cards317 = 1; const own = SAVE.startCards || {}; for (const id in own) if (AUGS[id] && AUGS[id].who){ for (let n = own[id]; n > 0; n--) SAVE.wallet = (SAVE.wallet || 0) + cardPrice(id, n - 1); delete own[id]; } SAVE.cardOrder = (SAVE.cardOrder || []).filter(id => own[id] > 0); try { persist(); } catch(e){} } // las exclusivas de personaje no se venden: se devuelve lo pagado
if (typeof SAVE !== 'undefined' && !SAVE.cards316){ SAVE.cards316 = 1; const own = SAVE.startCards || {}; let tot = 0; for (const id of AUG_IDS){ while ((own[id] || 0) > 0 && tot + own[id] > START_CAP){ SAVE.wallet = (SAVE.wallet || 0) + cardPrice(id, own[id] - 1); own[id]--; } if (!own[id]) delete own[id]; else tot += own[id]; } try { persist(); } catch(e){} } // más de 4 compras: se devuelve lo que sobra
function startCap(){ const e = eqKits(); return START_CAP + (e.includes('estuche') ? 1 : 0) + (e.includes('archivo') ? 2 : 0) + (e.includes('carpeta') ? 3 : 0); }
function addInv(id, n){ const e = R.inv.find(x => x && x.id === id); if (e){ e.n = Math.min(INV_MAX, e.n + n); return; } let i = R.inv.findIndex(x => !x); if (i < 0 && R.inv.length < INV_SLOTS) i = R.inv.length; if (i >= 0 && i < INV_SLOTS) R.inv[i] = {id, n:Math.min(INV_MAX, n)}; } // cada objeto se queda en su ranura: al gastarse, la ranura queda vacía
const INV_SLOTS = 5, INV_MAX = 5; // 5 ranuras en el HUD y hasta 5 del mismo objeto
// objetos que te dan los kits iniciales equipados (para mostrarlos antes de arrancar)
const KIT_ITEMS = {k_ingeniero:[['alambre',1]], k_medico:[['adrenalina',1]], demolicion:[['mina',2],['barril',4]], artillero:[['granadas',1]], senales:[['senuelo',1]], fortificacion:[['sacos',1],['alambre',1]], asedio:[['t_kit',1]], prototipo:[['granadas',1]]};
function kitGear(){ const m = {}; for (const k of eqKits()) for (const [id, n] of (KIT_ITEMS[k] || [])) m[id] = Math.min(INV_MAX, (m[id] || 0) + n); return m; }
function wallUp(n){ R.wall.max += n; R.wall.hp += n; }
function applyMarket(mode){ const wp = R.wp, ch = R.ch;
  wp.dmg *= 1 + .02*PL('carga'); wp.reload *= 1 - .02*PL('manos'); wp.jam *= 1 - .02*PL('cierre');
  R.ch = Object.assign({}, ch, {charge: ch.charge*(1 + .06*PL('entrenado'))}); R.charge = Math.min(1, .03*PL('entrenado'));
  R.pk = {pow:1 + .06*PL('armamento'), dur:1 + .05*PL('mechal'), aug:1 + .04*PL('municion'), fire:1 + .05*PL('acelerante'), trap:1 + .08*PL('ingeniero'), block:1 + .08*PL('ingeniero'), turret:1 + .12*PL('armero'), cons:1 + .06*PL('medico'), loot:1 + .03*PL('carronero')};
  wallUp(6*PL('muro')); R.teams = [];
  if (mode !== 'classic') return;
  R.pesos += 4*PL('bolsillos');
  for (const id of eqKits()){
    if (id === 'k_engrasado') wp.reload *= .92; if (id === 'alimentacion') wp.jam *= .88;
    if (id === 'k_ingeniero'){ addInv('alambre', 1); R.pesos += 20; } if (id === 'k_medico'){ addInv('adrenalina', 1); wallUp(18); }
    if (id === 'vendaje') wallUp(15); if (id === 'k_reserva') R.pesos += 25; if (id === 'demolicion'){ addInv('mina', 2); addInv('barril', 4); }
    if (id === 'artillero'){ addInv('granadas', 1); R.charge += .25; } if (id === 'celula') R.charge += .2; if (id === 'notas') R.notas = true;
    if (id === 'senales'){ addInv('senuelo', 1); R.ch.charge *= 1.12; } if (id === 'k_carronero'){ R.mods.iman = true; R.pesos += 40; R.pk.loot *= 1.1; }
    if (id === 'placa') R.placa = true; if (id === 'contacto') R.contacto = true;
    if (id === 'fortificacion'){ addInv('sacos', 1); addInv('alambre', 1); wallUp(30); R.pk.block *= 1.15; }
    if (id === 'k_armero'){ R.bought.banco = (R.bought.banco || 0) + 1; wp.jam *= .8; }
    if (id === 'asedio'){ addInv('t_kit', 1); wallUp(75); R.bought.armazon = 1; }
    if (id === 'prototipo'){ R.blindaje = true; addInv('granadas', 1); R.protoSave = true; } if (id === 'ultima'){ R.sirena = true; R.charge = 1; wp.dmg *= 1.08; }
    if (KIT[id].team) R.teams.push({id, word:KIT[id].team, uses:1}); }
  if (R.teams.length && !SAVE.cmdTip){ SAVE.cmdTip = 1; R.cmdTipT = 1; } /* primera vez con un comando: se explica al empezar */ /* 1 uso por subnivel: se recarga en las oleadas 11, 21, 31 y 41 */
  R.charge = Math.min(1, R.charge);
  // cartas iniciales compradas, hasta la capacidad
  // mejoras del mercado: pasivas, no son cartas (no se muestran ni ocupan lugar entre las 20)
  R.pas = {}; const PS = R.opt && R.opt.pas ? R.opt.pas : (SAVE.startCards || {}); for (const id of Object.keys(PS)){ const n = PS[id] || 0, a = AUGS[id]; if (!n || !a || !augOk(id, R.ch.id)) continue; R.pas[id] = Math.min(a.max, n); } } // solo las cartas equipadas, con las pilas que compraste
// el aliado: en el barrio va en el techo, detrás y en diagonal al jugador; en los demás mapas, debajo
const allyPos = () => R.map && R.map.name === 'EL BARRIO' ? [R.px - 9, R.py - 7] : R.map && R.map.name === 'DESIERTO' ? [R.px - 34, R.py] /* en la torre: misma línea, más atrás */ : [R.px + 2, R.py + 26];
// comandos de los kits de equipo: se escriben como la habilidad
function teamCmd(i){ const t = R.teams && R.teams[i]; if (!t){ sfx.bad(); return; } if (t.uses <= 0){ sfx.bad(); UI.toast(tr('Ese comando ya no tiene usos','No uses left')); return; }
  if (R.cmd && R.cmdTxt === t.word){ R.cmd = false; R.cmdTxt = null; return; } R.cmd = true; R.cmdIdx = 0; R.cmdTxt = t.word; R.cmdFn = () => { t.uses--; teamFx(t.id); }; sfx.pick(); }
function teamFx(id){ const zone = R.wallX + 130, pw = R.pk.pow;
  if (id === 'doctrina'){ R.killbox = 4.5; R.kbT = 0; fxText(R.wallX + 60, R.lane[0] + 6, '¡MATADERO!', C.red); }
  if (id === 'requisicion'){ const y = sacosY((R.lane[0] + R.lane[1])/2), s = ITEM.t_kit.turret;
    if (R.turrets.length < TURRET_FIELD && R.opt.weekly !== 'sinTorretas'){ let ty = null; for (const cy of [y, R.lane[0] + 30, R.lane[1] - 30, y - 50, y + 50]) if (cy >= R.lane[0] && cy <= R.lane[1] && !turretClash('t_kit', R.wallX + 40, cy)){ ty = cy; break; } if (ty != null){ const nt = {id:'t_kit', x:R.wallX + 40, y:ty, s, cd:0, ammo:s.ammo, fuel:0, tick:0, aim:0}; R.turrets.push(nt); turretLand(nt); } } /* respeta cuadrantes y tope de torretas */
    for (const dy of [-14, 14]) R.traps.push({kind:'mina', x:R.wallX + 95, y:y + dy, st:'armed', t:0, h:0, bites:14, hp:60}); R.traps.push({kind:'sacos', x:R.wallX + 120, y, st:'armed', t:0, h:sacosH(), bites:14, hp:60*R.pk.block}); /* el muro se encastra en un tercio, como los que colocás vos */
    for (const z of R.zs) if (z.x < zone + 30) shove(z, 30, true); fxText(R.wallX + 60, R.lane[0] + 6, '¡FORTIFICAR!', C.gold); sfx.boom(); }
  if (id === 'llave'){ for (const z of R.zs){ if (isBoss(z)){ z.stun = Math.max(z.stun, 1); if (R.prompt) R.prompt = null; continue; } z.stun = Math.max(z.stun, 1.8); z.slow = Math.max(z.slow || 0, 5.4); z.slowK = .35; }
    R.fx.push({ring:true, x:W/2, y:(R.lane[0]+R.lane[1])/2, r:260, t:.6, l:.6, col:'#7ac8ff'}); fxText(W/2, R.lane[0] + 6, '¡APAGÓN!', '#7ac8ff'); sfx.zap(); }
  if (id === 'radios'){ R.turboT = 8; fxText(R.px + 20, R.py - 24, '¡TURBO!', C.teal); } }
// efecto de un objeto de la tienda (compras en la partida o en el banco de trabajo antes de desplegar)
function applyBuy(id, now){ const it = ITEM[id];
  if (it.inv) addInv(id, it.inv.n);
  if (id === 'reparar') for (const t of R.traps) if (t.kind === 'sacos') t.hp = 60*R.pk.block;
  if (id === 'generador'){ if (now) R.generador = true; else R.generadorPending = true; } if (id === 'baliza'){ if (now) R.baliza = true; else R.balizaPending = true; }
  if (it.slot) R.slots[it.slot] = id; if (id === 'iman') R.mods.iman = true; R.bought[id] = (R.bought[id]||0) + 1; R.visitBuys = R.visitBuys || {}; R.visitBuys[id] = (R.visitBuys[id]||0) + 1;
  if (id === 'kit'){ if (R.wall.hp < R.wall.max) R.wall.hp = Math.min(R.wall.max, R.wall.hp + 35*R.pk.cons); else { R.wall.max += 4; R.wall.hp = R.wall.max; } } /* dañada: cura; llena: +4 de máximo */ if (id === 'armazon'){ R.wall.max += 30; R.wall.hp = Math.min(R.wall.max, R.wall.hp + 15*R.pk.cons); } if (id === 'zapador') R.engineer = true;
  if (id === 'blindaje'){ if (now) R.blindaje = true; else R.blindajePending = true; } if (id === 'sirena'){ if (now) R.sirena = true; else R.sirenaPending = true; } }
function newRun(mode, opt={}){ SAVE.lastChar = SAVE.char; /* el menú muestra al último personaje jugado */
  const ch = CHARS.find(c => c.id === SAVE.char) || CHARS[0], wp = Object.assign({}, WEAPONS[opt.weekly === 'escopeta' ? 'escopeta' : ch.weapon]);
  R = {mode, opt, lvMap:(LEVELS[(opt.level || 1) - 1] || LEVELS[0]).map, ch, wp, wave:(opt.start||1)-1, time:0, zs:[], dying:[], bullets:[], fx:[], traps:[], projs:[], corpses:[], queue:[], spawnT:1,
    wall:{hp:DIFF[SAVE.opts.diff].base || 100, max:DIFF[SAVE.opts.diff].base || 100, touch:-99}, hp:100, maxHp:100, pesos:0, earned:0, score:0, combo:0, best:0, ok:0, bad:0, words:0, kills:0, keyTimes:[], peak:0,
    aug:{}, mods:{}, bought:{}, slots:{}, cleanShots:0, inv:[], turrets:[], adren:0, generador:false, placing:null, ghost:null, word:[], idx:0, power:-1, mag:wp.mag, reload:0, reloadMax:1, jam:null, charge:0, cmd:false, cmdIdx:0, activeT:0, activeKind:null,
    boss:null, prompt:null, banner:null, msg:null, staticT:0, stolen:-1, aim:0, recoil:0, flash:0, hurt:0, clean:0, charged:false, chargedWord:0, afterReload:false, gCount:0,
    over:false, dmgSrc:{}, cleared:0, spin:0, wire:100, lastKey:0, sent:null, rng:Math.random, senuelo:null, alambre:0, paused:false};
  if (opt.aug) R.aug = Object.assign({}, opt.aug); // build armado antes de arrancar en un subnivel
  applyMarket(mode);
  if (opt.weekly === 'carton'){ R.wall.max = Math.round(R.wall.max*.6); R.wall.hp = Math.min(R.wall.hp, R.wall.max); R.pk.loot *= 1.5; } /* desafío semanal */
  if (mode === 'classic'){ if (R.wave > 0){ if (!opt.aug) for (let i=1;i<=R.wave;i++){ if (i % 5 === 0) continue; if (augCount() >= AUG_MAX) break; const id = rollAug(); if (id) R.aug[id] = (R.aug[id]||0)+1; } R.pesos += 30*R.wave; } setMap(mapForWave(R.wave + 1));
    if (opt.kitSold){ for (const id in opt.kitSold){ const e = R.inv.find(x => x && x.id === id); if (e){ e.n -= opt.kitSold[id]; if (e.n <= 0) R.inv[R.inv.indexOf(e)] = null; } } } if (opt.bonus) R.pesos += opt.bonus; /* objetos de kit vendidos en el banco del armado */
    if (opt.buys){ for (const id of opt.buys) applyBuy(id, true); R.visitBuys = {}; } /* lo del banco del armado no se descuenta: arrancás con todos tus pesos */
    // subnivel: avance rápido por las oleadas salteadas (5 s como mucho) y recién después EMPEZAR
    if (R.wave > 0 && opt.aug){ const full = R.aug, order = (opt.order || Object.keys(opt.aug)).slice(), n = R.wave; R.aug = {}; for (const id in full) if (!opt.aug[id]) R.aug[id] = full[id]; else if (full[id] > opt.aug[id]) R.aug[id] = full[id] - opt.aug[id];
      const waves = []; for (let w=1; w<=n; w++) if (w % 5) waves.push(w); const drops = order.map((id, j) => [waves[Math.min(waves.length - 1, Math.max(0, Math.round((j + 1)*waves.length/order.length) - 1))], id]);
      R.ff = {n, t:0, dur:Math.min(5, .35*n + 1), drops, full, shot:0, spawn:0, pesos:R.pesos}; }
    else R.gate = {w:[...tr('EMPEZAR','START')], i:0}; }
  else { const seed = mode === 'daily' ? hashStr('dk-daily-'+today()) : (Math.random()*1e9)>>>0; R.rng = mulberry(seed); R.srng = mulberry(seed ^ 0x9e3779b9); setMap(mode === 'daily' ? 'puente' : 'subte'); R.pool = shuffle([...sentences()], R.rng); R.pi = 0; nextSentence(); R.spawnT = 1.5; }
  clearFloor();
}
function shuffle(a, r=Math.random){ for (let i=a.length-1;i>0;i--){ const j = Math.floor(r()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; }
function setMap(id){ const m = DK_MAPS[id]; if (R.mapId !== id) clearFloor(); R.mapId = id; R.map = m; R.lane = [m.lane[0]+6, m.lane[1]-2]; R.wallX = m.wallX; R.px = m.player.x; R.py = m.player.y; R.night = !!NIGHT[id]; R.fullWall = id === 'barrio'; }

// ---------- palabras ----------
const L = id => R ? Math.min(AUGS[id] ? AUGS[id].max : 99, ((R.aug && R.aug[id]) || 0) + ((R.pas && R.pas[id]) || 0)) : 0;
const VOW = 'AEIOU';
function wordPool(){ const w = R.wp, cut = (hasMod('corto') ? 1 : 0) + L('rociar') - L('rezar'); let mn = clamp(w.minW - cut, 3, 12), mx = clamp(w.maxW - cut, mn, 12);
  if (R.forceLong){ mn = Math.max(mn, 7); mx = Math.max(mx, mn); } else if (R.forceShort){ R.forceShort = false; mn = 3; mx = 5; }
  let pool = words().filter(x => [...x].length >= mn && [...x].length <= mx); if (!pool.length) pool = words().filter(x => [...x].length >= 3); return pool; }
function newWord(){ const pool = wordPool(); R.forceLong = false; let s = R.nextW && pool.includes(R.nextW) ? R.nextW : null; if (!s) do { s = pick(pool); } while (s === R.lastWord && pool.length > 1);
  let nx; do { nx = pick(pool); } while (nx === s && pool.length > 1); R.nextW = nx;
  R.lastWord = s; R.base = s; R.word = [...s]; R.idx = 0; R.stolen = -1; R.hidden = -1; R.hidMiss = 0; R.ecoIdx = -1; R.tartIdx = -1; R.power2 = -1; R.cut = false; R.wordErrs = 0; R.wordStart = null;
  if (L('recorte') && R.word.length > 3 && Math.random() < .5){ R.word.splice(1 + Math.floor(Math.random()*(R.word.length - 2)), 1); R.cut = true; }
  if (L('eco') && Math.random() < .5){ const vs = R.word.map((c,i) => VOW.includes(norm(c)) ? i : -1).filter(i => i >= 0); if (vs.length){ const i = pick(vs); R.word.splice(i + 1, 0, R.word[i]); R.ecoIdx = i + 1; } }
  if (L('tartamudeo') && Math.random() < .5){ const cs = R.word.map((c,i) => /[A-ZÑ]/.test(norm(c)) && !VOW.includes(norm(c)) && i !== R.ecoIdx ? i : -1).filter(i => i >= 0); if (cs.length){ const i = pick(cs); R.word.splice(i + 1, 0, R.word[i]); R.tartIdx = i + 1; if (R.ecoIdx > i) R.ecoIdx++; } }
  R.power = 1 + Math.floor(Math.random()*(R.word.length-1));
  if (L('chispas') && R.word.length > 2){ do { R.power2 = 1 + Math.floor(Math.random()*(R.word.length-1)); } while (R.power2 === R.power); }
  if (L('que') && R.word.length > 1) R.hidden = 1 + Math.floor(Math.random()*(R.word.length-1)); }
function nextSentence(){ R.sent = [...R.pool[R.pi % R.pool.length]]; R.pi++; R.idx = 0; R.errs = new Set(); }

// ---------- oleadas ----------
// ---------- misiones diarias: 3 por día, se renuevan a las 14:00 y pagan billetes ----------
const MISSIONS = [
  {id:'jefes', kind:'add', goals:[1, 2], bill:[2, 3], txt:g => tr('Vencé a '+g+(g > 1 ? ' jefes' : ' jefe'), 'Defeat '+g+(g > 1 ? ' bosses' : ' boss'))},
  {id:'oleada', kind:'max', goals:[10, 15, 20], bill:[1, 2, 3], txt:g => tr('Llegá a la oleada '+g+' en Clásico', 'Reach wave '+g+' in Classic')},
  {id:'ppm', kind:'max', goals:[60, 75, 90], bill:[1, 2, 3], txt:g => tr('Alcanzá '+g+' PPM de pico en una partida', 'Hit '+g+' peak WPM in a run')},
  {id:'perfectas', kind:'add', goals:[40, 80, 120], bill:[1, 2, 3], txt:g => tr('Escribí '+g+' palabras sin errores', 'Type '+g+' flawless words')},
  {id:'bajas', kind:'add', goals:[250, 500, 800], bill:[1, 2, 3], txt:g => tr('Matá '+g+' zombis', 'Kill '+g+' zombies')},
  {id:'limpia', kind:'add', goals:[1, 3], bill:[2, 3], txt:g => tr(g > 1 ? 'Terminá '+g+' oleadas sin errores' : 'Terminá una oleada sin errores', g > 1 ? 'Clear '+g+' waves with no mistakes' : 'Clear a wave with no mistakes')},
  {id:'sinfin', kind:'max', goals:[2, 3, 5], bill:[1, 2, 3], txt:g => tr('Aguantá '+g+' minutos en Sin fin', 'Survive '+g+' minutes in Endless')},
  {id:'diaria', kind:'add', goals:[1], bill:[1], txt:() => tr('Jugá la partida diaria', 'Play the daily run')},
  {id:'cartas', kind:'max', goals:[8, 12], bill:[1, 2], txt:g => tr('Juntá '+g+' cartas en una partida', 'Hold '+g+' cards in one run')},
  {id:'precision', kind:'max', goals:[1], bill:[2], txt:() => tr('Llegá a la oleada 5 con 95% de precisión', 'Reach wave 5 with 95% accuracy')}];
const MIS = Object.fromEntries(MISSIONS.map(m => [m.id, m]));
const misDay = () => { const d = new Date(Date.now() - 14*3.6e6); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }; // el día de las misiones arranca a las 14:00
const misLeft = () => { const n = new Date(), t = new Date(n); t.setHours(14, 0, 0, 0); if (t <= n) t.setDate(t.getDate() + 1); return t - n; };
function missions(){ const day = misDay(); if (!SAVE.mis || SAVE.mis.day !== day){ let h = 0; for (const c of day) h = (h*31 + c.charCodeAt(0)) >>> 0; const rn = () => (h = (h*1103515245 + 12345) >>> 0)/4294967296, pool = MISSIONS.slice(), list = [];
    while (list.length < 3){ const m = pool.splice(Math.floor(rn()*pool.length), 1)[0], k = Math.floor(rn()*m.goals.length); list.push({id:m.id, goal:m.goals[k], bill:m.bill[k], prog:0, done:false}); }
    SAVE.mis = {day, list}; try { persist(); } catch(e){} } return SAVE.mis.list; }
function misProg(id, v, max){ if (typeof SAVE === 'undefined') return; for (const m of missions()){ if (m.id !== id || m.done) continue; m.prog = max ? Math.max(m.prog, v) : m.prog + v;
    if (m.prog >= m.goal){ m.prog = m.goal; m.done = true; SAVE.billetes = (SAVE.billetes || 0) + m.bill; const t = MIS[id].txt(m.goal); if (R && !R.over){ R.banner = {t:2.6, text:tr('¡MISIÓN CUMPLIDA!','MISSION COMPLETE!'), sub:t+' · +▣ '+m.bill, col:'#7bd36a'}; } else if (typeof UI !== 'undefined') UI.toast(tr('Misión cumplida: ','Mission complete: ')+t+' · +▣ '+m.bill); sfx.coin(); persist(); } } }
function missionRun(win){ if (R.mode === 'classic'){ misProg('oleada', R.wave, true); misProg('cartas', augCount(), true); if (R.wave >= 5 && acc() >= 95) misProg('precision', 1, true); }
  misProg('ppm', R.peak, true); if (R.mode === 'endless') misProg('sinfin', Math.floor(R.time/60), true); if (R.mode === 'daily') misProg('diaria', 1); }
// ---------- historial: lo que pasó en cada tramo de la partida ----------
// teclas problemáticas: aciertos y errores por letra esperada, y qué tecla se apretó en su lugar
function keyStat(exp, typed){ if (!exp || exp === ' ') return; const k = norm(exp).toUpperCase(); if (!/^[A-ZÑ]$/.test(k)) return; const T = typed.toUpperCase(), S = R.kst = R.kst || {}; const e = S[k] = S[k] || [0, 0]; if (T === k) e[0]++; else { e[1]++; if (/^[A-ZÑ]$/.test(T)){ const sk = k + '>' + T; (R.subs = R.subs || {})[sk] = (R.subs[sk] || 0) + 1; } } }
function keyReport(kst, subs, n = 5){ const L = Object.entries(kst || {}).filter(([, v]) => v[0] + v[1] >= 5 && v[1] > 0).map(([k, v]) => ({k, acc:v[0]/(v[0] + v[1])*100, miss:v[1], tot:v[0] + v[1]})).sort((a, b) => b.miss - a.miss || a.acc - b.acc).slice(0, n) /* de la que más errores tiene a la que menos */, top = Object.entries(subs || {}).sort((a, b) => b[1] - a[1])[0]; return {keys:L, common:top ? {from:top[0].split('>')[0], to:top[0].split('>')[1], n:top[1]} : null}; }
function mergeKeyStats(){ const G = SAVE.keyStats = SAVE.keyStats || {kst:{}, subs:{}}; for (const k in R.kst || {}){ const a = G.kst[k] = G.kst[k] || [0, 0]; a[0] += R.kst[k][0]; a[1] += R.kst[k][1]; } for (const k in R.subs || {}) G.subs[k] = (G.subs[k] || 0) + R.subs[k]; }
function missLetter(c){ if (!c || c === ' ') return; const k = norm(c).toUpperCase(); if (!/^[A-ZÑ]$/.test(k)) return; (R.miss = R.miss || {})[k] = (R.miss[k] || 0) + 1; }
function waveSnap(label){ const dtm = R.time - (R.wt0 || 0), ok = R.ok - (R.wok0 || 0), bad = R.bad - (R.wbad0 || 0); if (R.mode === 'classic' && typeof label === 'number' && label === R.wave && !R.over && ok >= 20 && !bad) misProg('limpia', 1); if (dtm > 2 && ok + bad > 0) (R.wstat = R.wstat || []).push({w:label, ppm:Math.round(ok/5/(dtm/60)), acc:Math.round(ok/Math.max(1, ok + bad)*100)}); R.wt0 = R.time; R.wok0 = R.ok; R.wbad0 = R.bad; }
function saveHist(win){ const mapN = R.mode === 'classic' ? (LVINFO[(R.opt && R.opt.level) || 1] || ['?'])[0] : R.mode === 'endless' ? tr('EL SUBTE','THE SUBWAY') : tr('PARTIDA DIARIA','DAILY RUN');
  const e = {t:Date.now(), mode:R.mode, map:mapN, ch:R.ch.id, win:!!win, wave:R.wave, start:(R.opt && R.opt.start) || 1, kills:R.kills, peak:R.peak, acc:acc(), time:Math.round(R.time), score:R.score, gain:R.gain || 0, diff:SAVE.opts.diff,
    cards:Object.keys(R.aug || {}).filter(id => R.aug[id] > 0).map(id => [id, R.aug[id]]), bosses:(R.bossList || []).slice(), ppm:(R.wstat || []).slice(-50), miss:Object.entries(R.miss || {}).sort((a, b) => b[1] - a[1]).slice(0, 8), words:R.words || 0, keys:keyReport(R.kst, R.subs)};
  SAVE.hist = [e, ...(SAVE.hist || [])].slice(0, 5); }
function rollQueue(w, night){ const dk = DIFF[SAVE.opts.diff];
  const ld = LD(), n = Math.round((12 + w*4) * dk.spawn * (R.baliza ? 1.1 : 1) * ld.n * (ld === LVDIFF[1] ? 1 : 1 + .006*(w - 1))), /* niveles 2 a 4: +0,6% de zombis por cada oleada */ /* cada oleada trae una cantidad fija de zombis y suma 4 más por oleada; los niveles 2 a 4 traen más */ pool = ZOMBIES.filter(z => z.first <= w + ld.ahead && z.id !== 'pequeno' && (!z.night || night)), wt = z => z.w * (z.id === 'cuarentena' && L('toxico') ? 1.25 : 1) * (SPECIALS.includes(z.id) ? ld.spec*(dk.spec || 1) : 1), tot = pool.reduce((s,z) => s+wt(z), 0);
  const q = []; let sp = 0; const cap = w < 30 ? 2 : 3;
  for (let i=0;i<n;i++){ let r = Math.random()*tot, t = pool[0]; for (const z of pool){ r -= wt(z); if (r <= 0){ t = z; break; } } if (t.id === 'escupidor'){ if (sp >= cap) t = ZBY.caminante; else sp++; } q.push(t.id); }
  return q; }
function gateWarn(){ const w = R.wave + 1; if (BOSSES[w]) return {t:tr('LLEGA UN JEFE: ','A BOSS IS COMING: ')+BOSSES[w].name, col:C.red};
  const q = rollQueue(w, !!NIGHT[mapForWave(w)]); R.preQ = {w, q}; const cnt = {}; for (const id of q) cnt[id] = (cnt[id] || 0) + 1;
  const nu = w > 1 ? ZOMBIES.filter(z => z.first === w && cnt[z.id]) : []; if (nu.length) return {t:tr('NUEVO ZOMBI: ','NEW ZOMBIE: ')+nu.map(z => z.name).join(' Y '), col:C.gold};
  const PL = {escudo:['ESCUDOS','SHIELDS'], escupidor:['ESCUPIDORES','SPITTERS'], tanque:['TANQUES','TANKS'], curador:['CURADORES','HEALERS'], plaga:['PLAGAS','PLAGUES'], lider:['LÍDERES','LEADERS'], pastor:['PASTORES','SHEPHERDS'], entrometido:['ENTROMETIDOS','MEDDLERS'], corredor:['CORREDORES','RUNNERS']};
  const top = Object.keys(PL).filter(id => cnt[id] >= (id === 'corredor' ? 8 : 3)).sort((a, b) => cnt[b] - cnt[a]).slice(0, 2);
  return top.length ? {t:tr('SE VIENEN ','INCOMING: ')+top.map(id => cnt[id]+' '+tr(PL[id][0], PL[id][1])).join(tr(' Y ',' AND ')), col:'#ff9a3c'} : {t:tr('OLEADA ','WAVE ')+w+': '+q.length+tr(' ZOMBIS',' ZOMBIES'), col:C.ink}; } /* aviso de la próxima oleada mientras esperás para EMPEZAR */
function nextWave(){ R.waveT0 = now;
  if (R.wave > 0) waveSnap(R.wave); else { R.wt0 = R.time; R.wok0 = R.ok; R.wbad0 = R.bad; }
  if (R.wave > 0 && L('tablones')){ const h = [0, 8, 14][L('tablones')]*(R.ch.id === 'bombero' ? 1.5 : 1); R.wall.hp = Math.min(R.wall.max, R.wall.hp + h); }
  R.bastUsed = false; R.bastT = 0; if (R.syn && R.syn.guerrillero > 1) R.sorpT = 3.5;
  R.wave++; const w = R.wave, dk = DIFF[SAVE.opts.diff]; setMap(mapForWave(w));
  if (R.mode === 'classic' && START_WAVES.includes(w) && w > 1 && (R.teams || []).length){ for (const t of R.teams) t.uses = 1; fxText(W/2, R.lane[0] + 18, tr('COMANDOS DE KIT RECARGADOS','KIT COMMANDS RECHARGED'), C.teal); }
  if (R.mode === 'classic' && START_WAVES.includes(w)) UI.lastCP = {wave:w, aug:JSON.parse(JSON.stringify(R.aug || {}))}; /* checkpoint: oleada y cartas de ese momento */
  if (R.reload > 0){ R.reload = 0; R.mag = R.magNext || (R.wp.mag + L('tambor')); } /* si quedó recargando entre oleadas (cartas), arranca con el cargador lleno */
  const q = R.preQ && R.preQ.w === w ? R.preQ.q : rollQueue(w, R.night); R.preQ = null; /* si el cartel de EMPEZAR ya la anticipó, es esa misma */
  R.queue = q; R.spawnT = .5; R.cleared = 0; R.prompt = null; R.boss = null; R.waveTotal = q.length; if (w > ((R.opt && R.opt.start) || 1) && R.word) newWord(); /* oleada nueva, palabra nueva: no se sigue con la que quedó a medias */
  if (R.mode === 'classic' && START_WAVES.includes(w) && w > 1 && !R.ff && !R.debugBoss){ R.codeAt = w; R.codeShow = !R.bossShown; R.bossShown = false; /* si el cartel del jefe ya mostró este código, no se repite */ }
  if (BOSSES[w]){ R.boss = mkBoss(w); R.zs.push(R.boss); R.queue = q.slice(0, Math.ceil(q.length*.5)); R.waveQ = R.queue.slice(); /* la Topadora la repite al perder placas */ sfx.alarm(); R.banner = {t:3, text:BOSSES[w].name, sub:BOSSES[w].how, col:C.red}; }
  else R.banner = {t:2, text:'OLEADA '+w, col:C.gold};
}

// ---------- códigos de progreso (oleadas 11, 21, 31 y 41): 4 palabras que guardan nivel, oleada inicial y pesos ----------
const SAVEWORDS = 'MATE SOL PAN GATO PERRO LUNA RIO MAR TREN AUTO CASA FLOR PATO VACA TORO OSO LOBO ROSA PERA UVA KIWI COCO NUEZ MIEL LECHE QUESO TORTA PIZZA FIDEO ARROZ DULCE TANGO BOMBO GOL PELO BOTA GORRA SACO RED PALO COPA VASO TAZA OLLA SILLA MESA CAMA PUNTO LAPIZ LIBRO NUBE LLUVIA NIEVE VIENTO HUMO FUEGO PIEDRA ARENA BARCO AVION MOTO TAXI BICI ROJO AZUL VERDE GRIS NEGRO BLANCO DIA NOCHE TARDE HOY ASADO CHORI EMPA LOCRO FARO PUERTO PLAZA BANCO CALLE ESQUINA BARRIO CANCHA PIBE CHE AMIGO TIO ABUELO NENE PUMA YACARE CARPINCHO TERO HORNERO OMBU CEIBO PAMPA ANDES'.split(' ');
function progCode(lvl, start, pesos){ const ls = (lvl - 1)*4 + Math.max(0, START_WAVES.indexOf(start) - 1), p = Math.max(0, Math.min(694000, Math.floor(pesos))), chk = (p + ls*3) % 9;
  let N = (p*16 + ls)*9 + chk; const out = []; for (let i = 0; i < 4; i++){ out.push(SAVEWORDS[N % 100]); N = Math.floor(N/100); } return out.join(' '); }
function readProgCode(txt){ const t = txt.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Z]/g, ''), memo = {};
  const go = i => { if (i === t.length) return []; if (i in memo) return memo[i]; for (let k = 0; k < SAVEWORDS.length; k++){ const w = SAVEWORDS[k]; if (t.startsWith(w, i)){ const r = go(i + w.length); if (r){ return memo[i] = [k, ...r]; } } } return memo[i] = null; };
  const ks = go(0); if (!ks || ks.length !== 4) return null; let N = 0; for (let i = 3; i >= 0; i--) N = N*100 + ks[i];
  const chk = N % 9, rest = Math.floor(N/9), ls = rest % 16, p = Math.floor(rest/16); if ((p + ls*3) % 9 !== chk) return null; return {lvl:Math.floor(ls/4) + 1, start:START_WAVES[ls % 4 + 1], pesos:p}; }

// probabilidad de cada rareza según la oleada: al principio dominan las comunes; desde la 10 las poco comunes, desde la 20 las raras y desde la 30 las legendarias (ninguna es imposible)
const RAR_ODDS = [[0, {comun:70, poco:22, raro:7, legendario:1}], [10, {comun:40, poco:40, raro:16, legendario:4}], [20, {comun:25, poco:33, raro:32, legendario:10}], [30, {comun:15, poco:25, raro:35, legendario:25}]];
const rarW = () => { const w = R ? R.wave : 1; let o = RAR_ODDS[0][1]; for (const [from, v] of RAR_ODDS) if (w >= from) o = v; return o; };
const ownW = (id, ch) => { const a = AUGS[id], o = a.own; let w = !o ? 1 : o === ch ? 2.4 : .75; if (a.who) w *= 1.4; /* las exclusivas de personaje salen más seguido */
  const k = SYN_OF[id]; if (k && typeof R !== 'undefined' && R && R.aug){ const lv = synLv(k); if (lv > 0) w *= 1 + .35*lv; } /* cada nivel de sinergia que tenés sube la chance de sus cartas */ return w; };
function rollAug(){ const pool = AUG_IDS.filter(id => L(id) < AUGS[id].max && augOk(id, R.ch.id)); if (!pool.length) return null; const RW = rarW(), w = id => RW[AUGS[id].rar]*ownW(id, R.ch.id); const tot = pool.reduce((s,id) => s + w(id), 0); let r = Math.random()*tot; for (const id of pool){ r -= w(id); if (r <= 0) return id; } return pool[0]; }
const AUG_MAX = 20; // máximo de cartas en el build
const augCount = () => Object.values(R.aug).filter(v => v > 0).length; // cartas distintas: subir de nivel no ocupa lugar
function cardChoices(){ const out = []; let guard = 0; while (out.length < 3 && guard++ < 50){ const id = rollAug(); if (id && !out.includes(id)) out.push(id); } return out; }

// ---------- disparo con balas reales ----------
const hasMod = id => R && Object.values(R.slots || {}).includes(id);
const muzzle = () => ({x: R.px + 6 + Math.cos(R.aim)*10, y: R.py - 3.6 + Math.sin(R.aim)*10});
// Cuadrantes de torreta: cada una ocupa un rectángulo propio, centrado en su cuerpo; no se pueden pisar entre sí
const tFoot = (id, x, y) => { const f = ITEM[id].turret.foot || [140, 72]; return {x:x - f[0]/2, y:y - 4 - f[1]/2, w:f[0], h:f[1]}; };
function turretClash(id, x, y){ const a = tFoot(id, x, y); for (const t of R.turrets){ const b = tFoot(t.id, t.x, t.y); if (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h) return true; } return false; }
function turretLand(t){ t.drop = now; R.shake = Math.max(R.shake || 0, .16); const ps = []; for (let i = 0; i < 18; i++){ const side = i % 2 ? 1 : -1, a = side > 0 ? rnd(-.5, .35) : Math.PI + rnd(-.35, .5); ps.push({a, v:rnd(28, 70), up:rnd(4, 16), s:rnd(1, 2.6), c:pick(['#a8987a','#8f8068','#bfae8c','#766a56']), d:rnd(0, .06)}); }
  R.fx.push({tdust:true, x:t.x, y:t.y, t:1, l:1, ps}, {tsnap:true, x:t.x, y:t.y - 4, t:.55, l:.55});
  setTimeout(() => { noise(.18, .07, 120); tone(58, .16, 'sine', .09, -20); }, 90); /* golpe sordo: algo pesado cae al piso */ }
function target(){ let best = null; for (const z of R.zs) if (z.hp > 0 && z.x < W-2 && (!best || (z.shield > 0) < (best.shield > 0) || ((z.shield > 0) === (best.shield > 0) && z.x < best.x))) best = z; if (R.boss && R.boss.hp > 0 && R.boss.x < W-2 && R.zs.length < 2) best = R.boss; return best; }
function aimAt(z){ const m = {x:R.px+6, y:R.py-8}; const tx = z.x - z.spd*.08, ty = z.y - zBox(z).h*.45; R.aim = Math.atan2(ty - m.y, tx - m.x); return R.aim; }
const ACT_WORD = {rober:'LANZAR', sydney:'DOBLES', bombero:'CAÑONES', guerrillero:'GRANADA', doc:'ESTERILIZAR'}; const actWord = () => ACT_WORD[R.ch.id] || 'LANZAR';
const sterR = () => 180*(L('purga') ? 1.25 : 1); // alcance del cono de ESTERILIZAR (PURGA lo agranda)
function shoot(z, opts={}){ let push = opts.push || 0; if (L('manguera') && !opts.free){ if (R.mgFlag == null){ R.mgN = (R.mgN || 0) + 1; if (R.mgN % 2 === 0) push = [0, 7, 12][L('manguera')]*(R.ch.id === 'bombero' ? 1.5 : 1); } else if (R.mgFlag) push = [0, 7, 12][L('manguera')]*(R.ch.id === 'bombero' ? 1.5 : 1); }
  const wp = R.wp, mz = muzzle(), base = aimAt(z || {x:W, y:R.py, spd:0, sz:1, boss:null});
  const ang = base + (opts.spread || 0) + rnd(-.02,.02), sp = 520;
  let rec = 1; if (R.recamaraShot && !opts.free){ rec = [1,2,3][L('recamara')]; R.recamaraShot = false; }
  let dmg = (opts.dmg || wp.dmg) * weaponBonus() * rec * (opts.mul || 1) * (hasMod('corto') ? .9 : 1) * (R.adren > 0 ? 1.15 : 1) * (hasMod('ahuecado') ? 1.35 : 1) * (opts.crit ? 2 : 1);
  const mira = hasMod('mira'); R.bullets.push({x:mz.x, y:mz.y, vx:Math.cos(ang)*sp, vy:Math.sin(ang)*sp, dmg, pierce:(opts.pierce || wp.pierce) + (mira ? 1 : 0) + (R.ch.id === 'doc' && !opts.free ? L('diseccion') : 0), hit:new Set(), x0:mz.x, y0:mz.y, kind:opts.kind || 'bala', splash:opts.splash, player:true, fire:opts.fire, noTrig:opts.noTrig, half: R.ch.id === 'doc' || mira, crit:opts.crit, push, red:opts.red});
  R.flash = .05; R.recoil = .08; R.shotT = now; }
function fireLetter(accent){ const wp = R.wp; if (wp.mode !== 'letter') return; const z = target();
  let shots = wp.shots * (accent ? 2 : 1), dmgMul = 1, pierce = wp.pierce, red = 0;
  if (R.ch.id === 'sydney' && R.afterReload){ shots++; red = 1; R.afterReload = false; R.pasFlash = now; } // DESENFUNDE RÁPIDO: el tiro de más sale rojo
  else if (R.ch.id === 'sydney' && R.bisN > 0){ shots++; R.bisN--; }
  if (R.ch.id === 'rober' && R.charged && (R.chargedWord % 2 === 1 || L('diana') >= 2)){ dmgMul = 2; pierce = Math.max(pierce, 2); if (L('diana')){ R.deN = (R.deN || 0) + 1; if (L('diana') >= 2 || R.deN % 2 === 0) dmgMul = 3; } } // DIANA: letras de precisión x3
  R.cleanShots++; const crit = R.cleanShots >= (hasMod('competicion') ? 4 : 6); if (crit){ R.cleanShots = 0; const tz = target(); fxText(tz ? tz.x : R.px + 30, tz ? tz.y - 26 : R.py - 22, 'CRÍTICO', C.amber, .5); }
  for (let i=0;i<shots;i++) shoot(z, {spread:(i - (shots-1)/2)*.05, dmg:wp.dmg*dmgMul, pierce, crit, mul:R.letterMul || 1, red:i >= shots - red});
  if (R.activeKind === 'DOBLES' && R.activeT > 0){ const others = R.zs.filter(q => q !== z && q.hp > 0); for (let i=0;i<3;i++) shoot(others.length ? pick(others) : z, {dmg:wp.dmg}); }
  if (R.ch.id === 'guerrillero'){ R.gCount++; if (R.gCount >= [8, 6, 4][L('calor')]){ /* CALOR acorta la racha */ R.gCount = 0; for (let i=0;i<3;i++) setTimeout(() => R && shoot(target(), {spread:rnd(-.08,.08)}), i*45); /* ráfaga de 3 balas */ } }
  if (!(R.ch && R.ch.id === 'guerrillero' && playRec('subTiro', .22))) sfx.shot(); }
function fireShotgun(){ const wp = R.wp, z = target(); let n = Math.round(rnd(wp.pellets[0], wp.pellets[1])); if (R.activeKind === 'CAÑONES' && R.activeT > 0) n *= 2;
  const sp = wp.spread * Math.PI/180; if (L('manguera')){ R.mgN = (R.mgN || 0) + 1; R.mgFlag = R.mgN % 2 === 0; } const bomb = R.ch.id === 'bombero', bOn = bomb && R.bomOn; if (bOn){ R.bomOn = false; R.bomK = 0; } // ANIMADOR DE MASAS: cada 5 bajas, el próximo tiro estalla
  const spl = !bomb ? wp.splash : bOn ? {dmg:wp.splash.dmg*1.5, r:wp.splash.r} : null;
  let tg = null; if (bomb){ /* cada perdigón va dirigido a un zombi: primero el objetivo, después los más cercanos */ tg = R.zs.filter(q => q.hp > 0 && q.x < W-2 && q !== z); if (R.boss && R.boss.hp > 0 && R.boss.x < W-2 && R.boss !== z && !tg.includes(R.boss)) tg.push(R.boss); tg.sort((a,c) => Math.hypot(a.x-R.px,a.y-R.py) - Math.hypot(c.x-R.px,c.y-R.py)); if (z) tg.unshift(z); if (!tg.length) tg = null; }
  for (let i=0;i<n;i++){ if (tg) shoot(tg[i % tg.length], {spread:rnd(-.012, .012), kind:'perdigon', splash:spl}); else shoot(z, {spread:rnd(-sp/2, sp/2), kind:'perdigon', splash:spl}); } R.mgFlag = null;
  if (R.activeKind === 'CAÑONES' && R.activeT > 0) for (const q of R.zs) if (!isBoss(q) && q.x < R.wallX + 120) q.x += 10;
  if (!(R.ch && R.ch.id === 'bombero' && playRec('escopetaTiro', .55))) sfx.shotgun(); }

const NOPUSH = ['escupidor','tanque','plaga','escudo','curador','lider']; // estos especiales nunca se empujan
const canPush = z => z && z.hp > 0 && !isBoss(z) && !NOPUSH.includes(z.id) && !(z.d && z.d.heavy);
function shove(z, dx, force){ if (!canPush(z) || (!force && now - (z.pushT ?? -99) < 5.5)) return; z.pushT = now; z.x = Math.min(W - 6, z.x + dx*.35); } // empujones cortos; cada zombi se puede empujar una vez cada 5,5 s
let DSRC = null; // fuente del golpe en curso (arma, torreta o aliado)
function damage(z, d, src, bx){ if (R && R.pk){ if (['volt','fuego','hielo','llamarada','venganza','splash'].includes(src)) d *= R.pk.aug; if (src === 'fuego' || src === 'llamarada' || src === 'burn') d *= R.pk.fire; }
  if (z.hp <= 0) return;
  if (src === 'volt' && L('conducto')) d *= 1.5;
  if (isBoss(z)){ if (z.boss.id === 'ciruja' && !['molotov','fuego','llamarada','burn'].includes(src)){ d *= .25; if (now - (z.immT||0) > 1.5){ z.immT = now; fxText(z.x, z.y - 40, tr('-75%: QUEMALO','-75%: BURN HIM'), C.grey); } } /* el fuego le pega entero; lo demás, 75% menos */ if (z.boss.id === 'topadora' && z.st === 'exposed') d *= 2; else if (z.boss.id === 'topadora' && z.plates > 0) d *= [1, .75, .55, .4, .25, .12, .01][z.plates]; /* con las 6 placas puestas recibe 99% menos; cada placa que cae lo deja más expuesto */
    if (z.boss.id === 'sirena' && !(z.vuln && z.spec > 1)) d *= .2; /* la Sirena recibe 80% menos, salvo un rato después de callarla */ }
  if (z.herd) d *= .5; if (z.aura) d *= .7; if (z.id === 'escupidor') d *= .3; /* el Escupidor recibe 70% menos: se lo baja con TAB */
  if (z.shield > 0 && (src === 'bala' || src === 'perdigon')){ burst(z.x - 6*z.sz, z.y - 10*z.sz, '#cfd6de', 2, 30, .2); return 'blocked'; }
  if (z.shield > 0 && !isBoss(z)) d *= .15; // con el escudo puesto: las balas no entran y todo lo de área (explosiones, fuego, rayos, trampas) hace 85% menos
  if (R && R.syn && (src === 'bala' || src === 'perdigon')){ if (SL('fuego') >= 3 && z.burn > 0) d *= SL('fuego') >= 5 ? 1.3 : 1.15; if (SL('hielo') >= 3 && (z.slow > 0 || z.frozen)) d *= SL('hielo') >= 5 ? 1.35 : 1.2; if (z.markT > now) d *= 1.2; if (R.syn.guerrillero && z.stun > 0) d *= 1.15; }
  if (R && R.syn && (src === 'volt' || src === 'volt2')){ const e = SL('elec'); if (e) d *= e >= 5 ? 2 : e >= 2 ? 1.5 : 1.25; if (e >= 3 && !isBoss(z)) z.stun = Math.max(z.stun || 0, e >= 5 ? .7 : .4);
    if (e >= 4 && src === 'volt' && Math.random() < .3){ const nx = R.zs.filter(q => q.hp > 0 && q !== z && Math.hypot(q.x - z.x, q.y - z.y) < 50).sort((a, c) => Math.hypot(a.x - z.x, a.y - z.y) - Math.hypot(c.x - z.x, c.y - z.y))[0]; if (nx){ R.fx.push({bolt:true, x:z.x, y:z.y - 8, x2:nx.x, y2:nx.y - 8, t:.2, l:.2, col:'#fff4a0', glow:'#ffd02a'}); damage(nx, d*.5, 'volt2'); } } } /* ARCO VOLTAICO: salta a otro */
  if (R && SPECIALS.includes(z.id) && !isBoss(z) && ['bala','perdigon','boom','volt','esquirla','gas'].includes(src)){ if (R.syn && R.syn.doc) d *= 1.15 + (R.ch.id === 'doc' ? .1 : 0); if (L('autopsia') && (src === 'bala' || src === 'perdigon')) d *= 1 + .15*L('autopsia'); }
  if (R.dmgSrc && d > 0){ const k = DSRC || (src === 'bala' || src === 'perdigon' ? 'arma' : ['trap','puas','esquirla','gas','molotov','alambre'].includes(src) ? 'trampas' : src === 'boom' || src === 'toxico' ? 'explosiones' : ['volt','volt2','fuego','hielo','llamarada','venganza','splash','burn','acid'].includes(src) ? 'cartas' : 'otros'); R.dmgSrc[k] = (R.dmgSrc[k] || 0) + Math.min(d, Math.max(0, z.hp)); } /* daño por fuente, para el informe final */
  z.hp -= d; if (src !== 'acid') z.hit = .07; if (src === 'bala' || src === 'perdigon') stampBlood(z.x + 2, z.y - 1, .7, 1);
  if (z.hp <= 0) kill(z, -z.hp, src);
}
function kill(z, over = 0, src = ''){
  R.kills++; if (R.ch && R.ch.id === 'bombero' && !R.bomOn){ R.bomK = (R.bomK || 0) + 1; if (R.bomK >= 5){ R.bomOn = true; R.pasFlash = now; } }
  if (R.mode !== 'practice') misProg('bajas', 1); const k = (R.mods.iman ? 1.35 : 1) * (R.baliza ? 1.35 : 1); const p = isBoss(z) ? 150 : Math.round(z.d.pesos * k * (R.pk ? R.pk.loot : 1)); if (R.mode === 'classic'){ (R.coins = R.coins || []).push({x:z.x, y:z.y, v:p}); } else R.pesos += p; R.earned += p; R.score += 10*Math.max(1,R.wave)*(isBoss(z)?30:1); R.charge = Math.min(1, R.charge + .02*R.ch.charge*(R.generador ? 1.2 : 1));
  if (p) fxText(z.x, z.y - 16, '+$'+p, C.gold, .7); sfx.kill();
  const spr = isBoss(z) ? BSPR[z.boss.id] : ZSPR[z.id]; R.dying.push({spr, x:z.x, y:z.y, sc: isBoss(z) ? (spr.sc || 1) : spr.ax != null ? zsc(z) : z.sz, t:0, boss:isBoss(z)}); if (isBoss(z)) gibs(z.x, z.y - 16, 14); /* los zombis comunes ya largan su propia sangre al caer */
  R.corpses.push({id:z.id, x:z.x, y:z.y, t:now}); if (R.corpses.length > 60) R.corpses.shift();
  if (z.id === 'cuarentena' && src !== 'toxico'){ if (L('toxico')){ R.toxBoom = true; explode(z.x, z.y - 6, 70*PX, 8, false); R.toxBoom = false; R.fx.push({ring:true, x:z.x, y:z.y - 6, r:70*PX, t:.4, l:.4, col:'#9be04a'}); } else { R.quarBoom = true; explode(z.x, z.y - 6, 12, 5, false); R.quarBoom = false; } }
  if (z.id === 'lider') for (let i=0;i<3;i++) R.zs.push(mkZombie('pequeno', z.x + rnd(-6,6), clamp(z.y + rnd(-8,8), R.lane[0], R.lane[1]), R.wave || 1));
  if (SL('fuego') >= 4 && z.burn > 0) for (const q of R.zs.filter(q => q !== z && q.hp > 0 && Math.hypot(q.x - z.x, q.y - z.y) < 45).sort((a, c) => Math.hypot(a.x - z.x, a.y - z.y) - Math.hypot(c.x - z.x, c.y - z.y)).slice(0, 2)){ q.burn = Math.max(q.burn, 3); q.burnDps = Math.max(q.burnDps || 1, z.burnDps || 1); burst(q.x, q.y - 10, '#ff8a2a', 4, 30, .3); } /* PROPAGACIÓN */
  if (SL('hielo') >= 4 && z.slow > 0){ for (const q of R.zs) if (q !== z && q.hp > 0 && Math.hypot(q.x - z.x, q.y - z.y) < 45){ q.slow = Math.max(q.slow || 0, 2); } burst(z.x, z.y - 8, '#bfefff', 8, 60, .35); } /* QUIEBRE */
  onKill(z, over, src);
  if (isBoss(z)){ R.boss = null; R.prompt = null; sfx.boom(); R.bossBeaten = z.boss; misProg('jefes', 1); (R.bossList = R.bossList || []).push(z.boss.name); }
}
// explosión de la Cuarentena: destello verde pálido, bola verde, aro que se abre y manchas verdes en bloques que se deshacen
function quarFx(x, y, r){ const P = [], D = []; // nube tóxica: bocanadas irregulares que se inflan, se corren un poco y se deshacen en bloques
  for (let i = 0; i < 18; i++){ const a = Math.random()*6.28, d = Math.sqrt(Math.random())*r*.62; P.push({ox:Math.cos(a)*d, oy:Math.sin(a)*d*.72 - rnd(0, 4), vx:Math.cos(a)*rnd(4, 12), vy:Math.sin(a)*rnd(2, 6) - rnd(3, 9), r:rnd(.3, .52)*r*(1 - d/r*.45), dl:Math.random()*.08, sd:Math.floor(Math.random()*9999)}); }
  for (let i = 0; i < 14; i++){ const a = Math.random()*6.28, sp = rnd(30, 75); D.push({vx:Math.cos(a)*sp, vy:Math.sin(a)*sp*.7 - 25, s:Math.random() < .4 ? 2 : 1}); }
  return {quar:true, x, y, r, t:.95, l:.95, P, D}; }
function explode(x, y, r, dmg, hurtsPlayer){ if (!hurtsPlayer && R.syn){ const e = SL('expl'); if (e) r *= e >= 5 ? 1.4 : 1.2; if (e >= 2) dmg *= e >= 5 ? 1.4 : 1.2; if (R.syn.rober > 1) r *= 1.25;
    if (e >= 3) for (const q of R.zs) if (q.hp > 0 && Math.hypot(q.x - x, q.y - y) < r) shove(q, 12*(1 - Math.hypot(q.x - x, q.y - y)/r) + 4); /* ONDA EXPANSIVA */
    if (e >= 4 && !R.replicaBoom && Math.random() < .25){ const rr = r*.6, dd = dmg*.5; setTimeout(() => { if (!R || R.over) return; R.replicaBoom = true; explode(x + rnd(-8, 8), y + rnd(-5, 5), rr/(e >= 5 ? 1.4 : 1.2), dd/(e >= 5 ? 1.4 : 1.2), false); R.replicaBoom = false; }, 350); } } if (R.quarBoom){ R.fx.push(quarFx(x, y, Math.max(r, 28))); } else { R.fx.push({boom:true, x, y, r, t:.55, l:.55, seed:Math.random()*99}); for (let i=0;i<16;i++){ const a = Math.random()*6.28, sp = rnd(40, 110); R.fx.push({x, y, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp - 30, t:rnd(.3,.6), l:.6, col:i%3 ? '#ffb547' : i%2 ? '#fff2b0' : '#ff5a2a', s:i%4 ? 1.5 : 2.5, grav:true}); } for (let i=0;i<5;i++) R.fx.push({smoke:true, x:x + rnd(-r*.4, r*.4), y:y + rnd(-4, 2), vx:rnd(-6, 6), vy:-14, r:rnd(3, 6), t:.9, l:.9}); }
  for (const q of R.zs) if (q.hp > 0 && Math.hypot(q.x - x, q.y - y) < r){ damage(q, dmg, R.toxBoom ? 'toxico' : 'boom'); if (L('replica') && !isBoss(q)){ q.slow = Math.max(q.slow||0, 2); q.slowK = .55; }
    if (!hurtsPlayer && L('onda') && q.hp > 0 && !isBoss(q)){ shove(q, [0, 10, 18][L('onda')]); if (R.ch.id === 'rober') q.stun = Math.max(q.stun || 0, .5); } }
  if (!hurtsPlayer && R.syn && R.syn.rober){ const near = R.zs.filter(q => q.hp > 0 && Math.hypot(q.x - x, q.y - y) < r + 26).sort(() => Math.random() - .5).slice(0, 3); for (const q of near){ damage(q, R.ch.id === 'rober' ? 3 : 2, 'esquirla'); R.fx.push({line:true, x, y, x2:q.x, y2:q.y - 6, t:.12, l:.12, col:'#ffd27a'}); } }
  if (hurtsPlayer){ hitWall(8); R.hurt = .3; } sfx.boom(); }
function burst(x,y,col,n=6,sp=40,life=.4){ for (let i=0;i<n;i++) R.fx.push({x,y,vx:rnd(-sp,sp),vy:rnd(-sp,sp),t:life,l:life,col,s:1.5}); }
function fxText(x, y, s, col, life=.9){ R.fx.push({text:s, x, y, t:life, l:life, col}); }

// ---------- habilidades activas ----------
function activate(){ const k = R.ch.active; R.charge = 0; sfx.pick(); if (L('sobrecarga')) R.sobreT = 5; ganzua();
  if (k === 'COHETE'){ const z = target() || {x:300, y:(R.lane[0]+R.lane[1])/2}; let best = z, bc = -1; for (const q of R.zs){ const c = R.zs.filter(o => Math.hypot(o.x-q.x, o.y-q.y) < 30).length; if (c > bc){ bc = c; best = q; } }
    R.projs.push({kind:'cohete', x:R.px+8, y:R.py-8, tx:best.x, ty:best.y - 6, t:0});
    if (L('salva')){ const used = [best]; for (let s=0;s<L('salva');s++){ let b2 = null, c2 = -1; for (const q of R.zs){ if (used.some(u => Math.hypot(u.x-q.x, u.y-q.y) < 30)) continue; const c = R.zs.filter(o => Math.hypot(o.x-q.x, o.y-q.y) < 30).length; if (c > c2){ c2 = c; b2 = q; } } if (!b2) b2 = best; used.push(b2); R.projs.push({kind:'cohete', extra:true, x:R.px+8, y:R.py-8, tx:b2.x, ty:b2.y - 6, t:-.12*(s+1)}); } } }
  else if (k === 'DOBLES'){ R.activeKind = k; R.activeT = 6 + (R.syn && R.syn.sydney ? 2 : 0); R.duoExt = 0; }
  else if (k === 'CAÑONES'){ R.activeKind = k; R.activeT = 8*(L('retorno') ? 1.3 : 1); }
  else if (k === 'GRANADAS'){ const ts = [...R.zs].sort((a,b) => a.x-b.x); for (let i=0;i<3;i++){ const z = ts[Math.floor(i*ts.length/3)] || {x:200 + i*60, y:R.py}; R.projs.push({kind:'granada', x:R.px+6, y:R.py-8, tx:z.x, ty:z.y, t:-i*.15}); } }
  else if (k === 'ESTERILIZAR'){ R.activeKind = k; R.activeT = 3.5*(L('cuarentena_t') ? 1.5 : 1) + (R.syn && R.syn.doc ? 1 : 0); R.flame = {P:[], E:[], acc:0, hit:0, t:0}; } // lanzallamas que sigue al mouse
  if (R.activeKind && R.activeT > 0) R.activeT *= R.pk.dur;
}

// ---------- entrada de texto ----------
function typeChar(raw){ // raw: tecla tal cual (puede traer tilde)
  if (!R || R.over || R.paused) return;
  const ch = raw.toUpperCase(), n = norm(raw); if (raw !== ' ' && !playRec('tecla', .32)) sfx.tick(); // golpe de máquina de escribir en cada tecla (si no carga, el tick de antes)
  if (R.shMode) return typeShield(n); // modo escudo (TAB): las letras van al escudo, la frase no se toca
  if (R.mode !== 'classic') return typeEndless(raw);
  if (R.gate){ const gt = R.gate; if (n === norm(gt.w[gt.i])){ gt.i++; sfx.word(); if (gt.i >= gt.w.length){ R.gate = null; nextWave(); newWord(); if (R.cmdTipT){ R.cmdTipT = 0; const t = R.teams[0]; UI.toast(tr('Tenés un comando de kit: tocá ','You have a kit command: press ')+'6'+tr(' y escribí ',' and type ')+t.word+tr('. 1 uso por subnivel.','. 1 use per sub-level.'), 6000); } } } else { sfx.bad(); gt.i = n === norm(gt.w[0]) ? 1 : 0; } return; } // escribí EMPEZAR para arrancar
  if (R.prompt && R.prompt.tabbed) return typePrompt(ch, n); // el modo objetivo del jefe va antes que el atasco
  if (R.jam){ const j = R.jam; if (n === j.key){ if (j.pos >= j.a - .05 && j.pos <= j.a + j.w + .05){ R.jam = null; R.jamOk = .25; sfx.unjam(); fxText(R.px + 20, R.py - 20, '¡DESTRABADA!', C.green); venganza(); if (L('unico')){ const n = [0,2,3,5][L('unico')], ts = frontZ(6); for (let i=0;i<n;i++){ const t = ts[i % Math.max(1, ts.length)]; if (t) R.projs.push({kind:'misil', x:R.px + 6, y:R.py - 12, tx:t.x, ty:t.y - 6, t:-i*.08, tgt:t}); } } } else { jamMiss(j); sfx.bad(); } } else { jamMiss(j); sfx.bad(); } return; }
  if (R.shMode) return typeShield(n);
  if (R.cmd){ const t = [...(R.cmdTxt || actWord())]; /* la habilidad se lanza escribiendo su palabra */ if (n === norm(t[R.cmdIdx])){ R.cmdIdx++; sfx.word(); if (R.cmdIdx >= t.length){ R.cmd = false; if (R.cmdTxt){ const f = R.cmdFn; R.cmdTxt = null; R.cmdFn = null; if (f) f(); } else activate(); } } else sfx.bad(); return; }
  if (R.reload > 0){ tone(200,.02,'square',.01); return; }
  const tgt = R.word[R.idx]; if (tgt === undefined) return; keyStat(tgt, n);
  if (n === norm(tgt)){
    const accent = ch === tgt.toUpperCase() && norm(tgt) !== tgt.toUpperCase(); // tilde opcional: si la ponés, dispara doble
    R.ok++; R.combo++; R.best = Math.max(R.best, R.combo); R.keyTimes.push(R.tk || 0); R.charge = Math.min(1, R.charge + .006*R.ch.charge*(R.generador ? 1.2 : 1));
    if (R.idx === 0) R.wordStart = now; if (R.idx === R.stolen) ganzua();
    R.letterMul = (R.idx === 0 && L('apertura') ? [1,3,4][L('apertura')] : 1) * (L('pesado') ? 1 + .2*Math.max(0, R.word.length - 5) : 1) * (R.idx === R.word.length - 1 && L('rematar') ? [1,2.5,4][L('rematar')] : 1) * (L('borrar') && R.wordErrs > 0 ? .8 : 1) * (R.cut ? .85 : 1);
    if (R.wp.mode === 'letter') fireLetter(accent); else if (accent) fxText(R.px+18, R.py-18, 'TILDE x2', C.teal, .5);
    if (typeof letterBurst === 'function') letterBurst(R.idx);
    onLetter(n);
    if (L('coreografia')){ R.coreoN = (R.coreoN || 0) + 1; if (R.coreoN >= [0, 12, 9][L('coreografia')] - (R.ch.id === 'sydney' ? 3 : 0)){ R.coreoN = 0; const sp = R.zs.filter(q => q.hp > 0 && SPECIALS.includes(q.id) && q.x < W - 4).sort((a, c) => a.x - c.x)[0] || target(); if (sp){ shoot(sp, {free:true, noTrig:true}); fxText(R.px + 14, R.py - 20, tr('¡PASO!','STEP!'), '#ff7ac8', .5); } } }
    if (L('supresion')){ R.supN = (R.supN || 0) + 1; if (R.supN >= [0, 10, 8][L('supresion')] - (R.ch.id === 'guerrillero' ? 2 : 0)){ R.supN = 0; const tz = target(); for (let k = 0; k < 3; k++) setTimeout(() => R && shoot(tz && tz.hp > 0 ? tz : target(), {free:true, noTrig:true, push:4, spread:(k - 1)*.04}), k*45); } }
    if (accent) R.accentWord = true;
    if (R.idx === R.power) powerLetter();
    R.idx++; if (R.stolen >= 0 && R.idx > R.stolen) R.stolen = -1;
    if (R.idx >= R.word.length) completeWord();
  } else {
    const keepCombo = L('cortina') && ((R.wordErrs || 0) === 0 || (R.ch.id === 'sydney' && R.activeKind === 'DOBLES' && R.activeT > 0)) ? R.combo : 0; R.coreoN = 0;
    missLetter(R.word[R.idx]); R.bad++; R.bisN = 0; R.combo = keepCombo; R.cleanShots = 0; R.calorN = 0; sfx.bad(); R.wordErrs = (R.wordErrs||0) + 1; if (R.idx === R.hidden && ++R.hidMiss >= 3){ R.hidden = -1; fxText(R.px + 30, R.py - 20, tr('¡SE DEVELA LA LETRA!','LETTER REVEALED!'), C.gold); } /* QUÉ: tras 3 errores en la letra oculta, se muestra */ R.perfStreak = 0; if (L('fiel')) R.fiel = L('fiel') >= 3 ? 0 : (R.fiel||0)/2; if (R.ch.id === 'rober'){ R.clean = Math.max(0, R.clean-1); } if (R.ch.id === 'guerrillero') R.gCount = 0; R.wordErr = true;
    const jc = (L('borrar') && R.wordErrs === 1 ? 0 : 1) * R.wp.jam * DIFF[SAVE.opts.diff].jam * (L('pulido') ? .7 : 1) * (hasMod('corredera') ? .6 : 1) * [1,1.15,1.35,1.6][L('unico')];
    if (Math.random() < jc){ const LT = 'ABCDEFGHIJKLMNOPRSTUVZ'; R.jam = {key:LT[Math.floor(Math.random()*LT.length)], pos:0, dir:1, w:(DIFF[SAVE.opts.diff].jamWin || .4)*.68, a:0, ok:0, miss:0, nerv:1}; R.jam.a = rnd(.05, 1 - R.jam.w - .05); sfx.jam(); if (L('limite')){ hitWall(1); fxText(R.wallX + 10, R.lane[0] + 6, '-1', C.red); } }
  }
}
function completeWord(){ R.words++; R.score += 5*R.word.length*(R.accentWord?2:1); sfx.word();
  if (R.wp.mode === 'word') fireShotgun();
  if (R.ch.id === 'rober'){ if (!R.wordErr){ R.clean++; if (R.clean >= 3 && !R.charged && !R.nextCharged){ R.nextCharged = true; R.pasFlash = now; fxText(R.px+14, R.py-22, 'CARGADOR CARGADO', C.gold); } } if (R.charged) R.chargedWord++; }
  onWord(!R.wordErr);
  if (L('mecha') && [...(R.base||R.word.join(''))].length <= 5){ const f = frontZ(1)[0]; if (f){ const lv = L('mecha'); explode(f.x, f.y - 6, [0,10,13,16][lv], [0,3,4.5,6][lv], false); } if (L('mecha') >= 2 && Math.random() < .5) R.forceShort = true; }
  R.wordErr = false; R.accentWord = false;
  const magMax = R.wp.mag + L('tambor') + (R.syn && R.syn.sydney > 1 ? 1 : 0), wasCut = R.cut;
  R.mag--; newWord();
  if (R.mag <= 0 && wasCut){ R.mag = magMax; fxText(R.px + 16, R.py - 22, tr('¡SIN RECARGA!','NO RELOAD!'), C.teal, .6); }
  if (R.mag <= 0){ let t = R.wp.reload * DIFF[SAVE.opts.diff].reload * (L('engrasado') ? .8 : 1) * (L('pesado') ? 1.1 : 1) * (1 + .1*L('diseccion')) * (SL('ritmo') >= 3 && ppm4() >= 70 ? .85 : 1) * (R.carrCharge ? .75 : 1) * (hasMod('ahuecado') ? 1.35 : 1) * (R.adren > 0 ? .75 : 1) * Math.pow(.85, R.bought.banco || 0) * (R.syn && R.syn.sydney ? .85 : 1); if (R.activeKind === 'CAÑONES' && R.activeT > 0) t /= 2; R.carrCharge = false; R.reload = R.reloadMax = t; R.magNext = magMax; if (R.ch && (R.ch.id === 'rober' || R.ch.id === 'sydney')){ if (!playRec('pistola', .22)) sfx.magReload(); /* al nivel del disparo de pistola */ } else if (R.ch && R.ch.id === 'bombero'){ if (!playRec('escopeta', .55)) sfx.reload(); } else if (R.ch && R.ch.id === 'guerrillero'){ if (!playRec('subRecarga', .22)) sfx.reload(); } else sfx.reload(); }
}
function powerLetter(){ const z = target(); if (!z) return; const front = () => R.zs.filter(q => q.hp > 0 && q.x < W - 4).sort((a,b) => a.x - b.x);
  if (L('brasa')){ const f = front().slice(0, 4), q = f.length ? pick(f) : null; if (q) explode(q.x, q.y - 6, [0,10,12.5][L('brasa')], [0,3,5][L('brasa')], false); }
  if (L('escarcha')){ front().filter(q => q !== z && !isBoss(q)).slice(0, [0,3,5][L('escarcha')]).forEach(q => { q.slow = [0,2,3][L('escarcha')]; q.slowK = .35; q.frost = true; burst(q.x, q.y - 8, '#bff0ff', 4, 25, .4); }); }
  const vl = L('voltio') || (L('conducto') ? 1 : 0); for (let rep = 0; rep < (vl ? (L('conducto') ? 2 : 1) : 0); rep++){ let prev = z; const hit = [z]; for (let i=0;i<2 + vl + L('conducto');i++){ const nx = R.zs.filter(q => q.hp > 0 && !hit.includes(q)).sort((a,b) => Math.hypot(a.x-prev.x,a.y-prev.y) - Math.hypot(b.x-prev.x,b.y-prev.y))[0]; if (!nx) break; hit.push(nx); prev = nx; }
    for (let i=0;i<hit.length;i++){ const a = i ? hit[i-1] : muzzle(); R.fx.push({bolt:true, x:a.x, y:a.y-(i?8:0), x2:hit[i].x, y2:hit[i].y-8, t:.25, l:.25, col:'#bfe8ff', glow:'#2a7aff'}); R.fx.push({spark:true, x:hit[i].x, y:hit[i].y-8, t:.2, l:.2, col:'#7ac8ff'}); damage(hit[i], R.wp.dmg*.5, 'volt'); } sfx.zap(); }
}

// ---------- cartas: efectos ----------
const YELL_WIND = .8, YELL_R = 66; // el Gritón: cuánto tarda en cargar el grito y hasta dónde llega
const SPECIALS = ['tanque','griton','cuarentena','lider','escupidor','escudo','curador','entrometido','pastor','plaga'];
const ppm4 = () => { const c = (R.tk || 0) - 4; return R.keyTimes.filter(t => t > c).length/5*15; };
function weaponBonus(){ let b = (SL('ritmo') && ppm4() >= 70 ? (SL('ritmo') >= 4 ? .2 : .1) : 0) + .2*L('hueco') + (R.charge >= 1 ? .1*L('reserva') : 0) + (R.fiel||0)/100 + (L('que') ? .25 : 0) + (L('limite') ? .5 : 0);
  if (L('tempo')){ const c = (R.tk || 0) - 4, n = R.keyTimes.filter(t => t > c).length; b += Math.min(1, (n/5*15)/70) * .1*L('tempo'); }
  if (L('multitud')){ const v = R.zs.filter(q => q.hp > 0 && q.x < W - 4).length; b += Math.min(1, v/26) * .15*L('multitud'); }
  return 1 + b; }
function headChance(){ const o = .015*PL('ojo'); return Math.min(.85 + o, .12 + .10*L('cazador') + o + (SL('prec') ? .1 : 0) + Math.min(R.pulso || 0, (L('pulso') ? [0, .15, .25][L('pulso')] + (R.ch.id === 'rober' ? .1 : 0) : 0)) + (SL('prec') >= 4 ? .1 : 0)); }
function targetMul(z, b){ if (!b.player) return 1; let m = 1; if (L('criba') && SPECIALS.includes(z.id) && !isBoss(z)) m += .25*L('criba'); if (L('helada') && (z.slow > 0 || z.stun > 0 || z.wireSlow > 0)) m += .2*L('helada'); return m; }
function ignite(z, t = 3, dps = 1){ if (!z || z.hp <= 0) return; if (L('incendio')){ t *= 1.5; dps *= 1.5; } z.burn = Math.max(z.burn || 0, t); z.burnDps = Math.max(z.burnDps || 0, dps); z.burnT = z.burnT || .5; }
function frontZ(n){ return R.zs.filter(q => q.hp > 0 && q.x < W - 4).sort((a,b) => a.x - b.x).slice(0, n); }
function onLetter(n){ const isV = VOW.includes(n), isC = /[A-ZÑ]/.test(n) && !isV, z = target(), i = R.idx;
  if (L('rapido') && Math.random() < .25*L('rapido')) shoot(z, {free:true, noTrig:true});
  if (isC && L('arco')){ R.arcN = (R.arcN||0) + 1; if (R.arcN >= 5 - L('arco')){ R.arcN = 0; if (z){ const nx = R.zs.filter(q => q.hp > 0 && q !== z).sort((a,b) => Math.hypot(a.x-z.x,a.y-z.y) - Math.hypot(b.x-z.x,b.y-z.y))[0]; if (L('conducto')){ const n2 = R.zs.filter(q => q.hp > 0 && q !== z && q !== nx).sort((a,b) => Math.hypot(a.x-z.x,a.y-z.y) - Math.hypot(b.x-z.x,b.y-z.y))[0]; if (n2 && Math.hypot(n2.x-z.x, n2.y-z.y) < 60){ R.fx.push({bolt:true, x:z.x, y:z.y-8, x2:n2.x, y2:n2.y-8, t:.22, l:.22, col:'#ffe23a', glow:'#ffb000'}); damage(n2, R.wp.dmg*.45, 'volt'); } } if (nx && Math.hypot(nx.x-z.x, nx.y-z.y) < 50){ R.fx.push({bolt:true, x:z.x, y:z.y-8, x2:nx.x, y2:nx.y-8, t:.22, l:.22, col:'#ffe23a', glow:'#ffb000'}); damage(nx, R.wp.dmg*.45*weaponBonus(), 'volt'); } } } }
  if (isC && L('taladro')){ R.talN = (R.talN||0) + 1; if (R.talN >= 4 - L('taladro')){ R.talN = 0; shoot(z, {pierce:4, noTrig:true, free:true}); } }
  if (isV && L('vocales')){ R.vocN = (R.vocN||0) + 1; if (R.vocN >= 3 + L('vocales')){ R.vocN = 0; const k = knots(1, 20)[0]; if (k) explode(k.x, k.y - 4, 10 + 4*L('vocales'), 2 + 3*L('vocales'), false); } }
  if (L('yesca')){ R.yesN = (R.yesN||0) + 1; if (R.yesN >= 10 - 2*L('yesca')){ R.yesN = 0; frontZ(2 + L('yesca')).forEach(q => { ignite(q, 3, 1); burst(q.x, q.y - 8, C.amber, 4, 30, .3); }); } }
  if (i === R.ecoIdx && L('eco')){ R.charge = Math.min(1, R.charge + .05); fxText(R.px + 18, R.py - 20, '+5%', C.teal, .5); }
  if (i === R.tartIdx && L('tartamudeo')) shoot(z, {mul:.5, free:true, noTrig:true});
  if (i === R.power2 && L('chispas')){ frontZ(2 + 2*L('chispas')).forEach(q => { shoot(q, {fire:true, free:true, noTrig:true}); ignite(q, 3, 1.5); }); }
}
function onWord(perfect){ const len = [...(R.base||'')].length, z = target(); R.wordN = (R.wordN||0) + 1;
  if (L('estatica') && R.wordN % 4 === 0){ const f = frontZ(1)[0]; if (f){ const lv = L('estatica'), reach = [0,24,32,42][lv], st = [0,1,1.4,1.8][lv]*(L('permafrost') ? 1.4 : 1);
      for (const q of R.zs) if (q.hp > 0 && !isBoss(q) && q.x < f.x + reach && q.x < W - 4){ q.stun = Math.max(q.stun, st); if (L('conducto')) damage(q, 1, 'volt'); R.fx.push({strike:true, x:q.x + rnd(-10,10), y:TOP, x2:q.x, y2:q.y - 6, t:.28, l:.28, col:'#d8f0ff', glow:'#4a9aff', w:1}); } R.flashT = .08; sfx.zap(); } }
  if (L('incendio') && R.wordN % 4 === 0){ const b = R.zs.filter(q => q.hp > 0 && q.burn > 0).sort((a,c) => a.x - c.x)[0]; if (b) R.zs.filter(q => q.hp > 0 && q !== b && !(q.burn > 0)).sort((a,c) => Math.hypot(a.x-b.x,a.y-b.y) - Math.hypot(c.x-b.x,c.y-b.y)).slice(0, 4).forEach(q => { ignite(q, 3, 1); R.fx.push({line:true, x:b.x, y:b.y - 8, x2:q.x, y2:q.y - 8, t:.2, l:.2, col:C.amber}); }); }
  if (L('pulso')){ R.pulso = perfect ? (R.pulso || 0) + .05 : 0; }
  if (L('percutor') && R.wordN % 6 === 0){ const f = frontZ(3); const q = f.length ? pick(f) : null; if (q) R.projs.push({kind:'granada', small:true, x:R.px+6, y:R.py-8, tx:q.x, ty:q.y, t:0}); }
  if (perfect && L('zurda')){ const t0 = target(), others = R.zs.filter(q => q.hp > 0 && q !== t0 && q.x < W - 4).sort((a, c) => a.x - c.x); for (let k = 0; k < (R.ch.id === 'sydney' ? 2 : 1) && others[k]; k++) shoot(others[k], {free:true, noTrig:true}); }
  if (perfect && SL('ritmo') > 1 && ppm4() >= 70) R.charge = Math.min(1, R.charge + (SL('ritmo') >= 4 ? .05 : .03));
  if (perfect){ R.perfStreak = (R.perfStreak||0) + 1; R.perfN = (R.perfN||0) + 1; misProg('perfectas', 1);
    if (R.turboT > 0) shoot(target(), {dmg:R.wp.dmg, free:true});
    if (L('duo') && R.activeKind === 'DOBLES' && R.activeT > 0){ const lv = L('duo'), add = [0,.15,.25][lv], cap = [0,1.4,2.1][lv], k = Math.min(add, cap - (R.duoExt||0)); if (k > 0){ R.activeT += k; R.duoExt = (R.duoExt||0) + k; } }
    if (L('remiendo') && R.perfStreak % [0,10,8,6][L('remiendo')] === 0){ R.wall.hp = Math.min(R.wall.max, R.wall.hp + 3); fxText(R.wallX + 10, R.lane[0], '+3', C.green); }
    if (L('fiel')){ const lv = L('fiel'); R.fiel = Math.min(lv >= 3 ? 1e9 : [0,35,60][lv], (R.fiel||0) + [0,.6,1,1.5][lv]); }
    if (L('congelar') && R.perfN % 3 === 0){ frontZ(1 + 2*L('congelar')).filter(q => !isBoss(q)).forEach(q => { q.stun = Math.max(q.stun, 1.6*(L('permafrost') ? 1.4 : 1)); q.frozen = true; q.slow = 3.5; q.slowK = .5; burst(q.x, q.y - 8, '#bff0ff', 8, 40, .5); }); sfx.unjam(); }
    if (L('perfecto')){ const n = [0,2,3,3][L('perfecto')], ts = frontZ(6); for (let i=0;i<n;i++){ const t = ts[i % Math.max(1, ts.length)]; if (t) R.projs.push({kind:'misil', x:R.px + 6, y:R.py - 12, tx:t.x, ty:t.y - 6, t:-i*.08, tgt:t, boom:L('perfecto') >= 3}); } } }
  if (L('largo') && len >= 7){ for (let i=0;i<1 + L('largo');i++) setTimeout(() => R && shoot(target(), {pierce:5, spread:(i-1)*.03, free:true, noTrig:true}), i*60); if (L('largo') >= 2 && Math.random() < .5) R.forceLong = true; }
  if (L('memoria')){ R.seen = R.seen || new Set(); if (R.seen.has(R.base)) for (let i=0;i<L('memoria');i++) shoot(z, {mul:.75, spread:(i-1)*.04, free:true, noTrig:true}); else R.seen.add(R.base); }
  if (L('plazo') && R.wordStart != null && now - R.wordStart <= clamp(.35*R.word.length, 1.5, 3)) shoot(z, {free:true, noTrig:true});
  if (L('pira') && R.wordN % 2 === 0){ const r = 12 + 5*L('pira'); for (const b of R.zs.filter(q => q.burn > 0 && q.hp > 0)) for (const q of R.zs) if (q !== b && q.hp > 0 && !(q.burn > 0) && Math.hypot(q.x-b.x, q.y-b.y) < r){ ignite(q, 3, 1); R.fx.push({line:true, x:b.x, y:b.y-6, x2:q.x, y2:q.y-6, t:.12, l:.12, col:C.amber}); } }
}
function onKill(z, over, src){ const spc = SPECIALS.includes(z.id) && !isBoss(z);
  if (L('artilleria')){ R.artN = (R.artN || 0) + 1; if (R.artN >= (R.ch.id === 'rober' ? 12 : 20)){ R.artN = 0; let best = null, bc = -1; for (const q of R.zs){ if (q.hp <= 0 || q === z) continue; const c = R.zs.filter(o => o.hp > 0 && Math.hypot(o.x - q.x, o.y - q.y) < 30).length; if (c > bc){ bc = c; best = q; } } if (best){ R.projs.push({kind:'cohete', extra:true, x:R.px + 8, y:-20, tx:best.x, ty:best.y - 6, t:0}); fxText(R.px + 16, R.py - 24, tr('¡ARTILLERÍA!','ARTILLERY!'), '#ff6a4a', .7); } } }
  if (spc && L('triaje')){ const h = [0, 2, 3][L('triaje')]*(R.ch.id === 'doc' ? 2 : 1); R.wall.hp = Math.min(R.wall.max, R.wall.hp + h); fxText(R.wallX + 12, R.lane[0] + 4, '+'+h, '#4ad0c8', .7); }
  if (L('cuarentena_t') && (spc || (R.ch.id === 'doc' && R.activeKind === 'ESTERILIZAR' && R.activeT > 0 && z.x < R.wallX + sterR()))) (R.gas = R.gas || []).push({x:z.x, y:z.y - 4, t:3, tick:0, r:20}); if (L('permafrost') && src !== 'hielo' && (z.slow > 0 || z.stun > 0 || z.wireSlow > 0)){ burst(z.x, z.y - 8, '#bff0ff', 12, 60, .5); for (const q of R.zs) if (q.hp > 0 && q !== z && Math.hypot(q.x - z.x, q.y - z.y) < 18) damage(q, 3, 'hielo'); }
  const lv = L, every = (id, arr, key) => { if (!lv(id)) return false; R[key] = (R[key]||0) + 1; if (R[key] >= arr[lv(id)]){ R[key] = 0; return true; } return false; };
  if (every('destajo', [0,6,5,4], 'dstN')){ R.pesos += 1; R.earned += 1; }
  if (every('ceniza', [0,6,5,4], 'cnzN')) R.traps.push({kind:'fuego', ash:true, x:z.x, y:z.y, st:'live', t:3 + lv('ceniza'), l:3 + lv('ceniza'), tick:0, r:10, dmg:1});
  if (every('cadaver', [0,10,8,6], 'cdvN')) R.traps.push({kind:'cadaver', x:z.x, y:z.y, st:'armed', t:0, h:0, delay:.6});
  if (lv('carroneo') && !R.carrCharge && every('carroneo', [0,20], 'crrN')){ R.carrCharge = true; fxText(R.px + 14, R.py - 22, tr('CARGA GUARDADA','CHARGE STORED'), C.teal, .7); }
  if (lv('llamarada') && z.burn > 0 && now - (R.llamT||-9) >= 1.2){ R.llamT = now; const r = 12 + 4*lv('llamarada'); for (const q of R.zs) if (q.hp > 0 && q !== z && Math.hypot(q.x-z.x, q.y-z.y) < r){ damage(q, 1 + lv('llamarada'), 'fuego'); ignite(q, 3, 1); } R.fx.push({ring:true, x:z.x, y:z.y-6, r, t:.3, l:.3, col:'#ff6a2a'}); }
  if (lv('exceso') && over > 0 && (src === 'bala' || src === 'perdigon') && !R.excBusy){ R.excBusy = true; explode(z.x, z.y - 6, [0,10,14,18][lv('exceso')], over*(.5 + .25*lv('exceso')), false); R.excBusy = false; }
  if (lv('trofeo') && z.lastHead) R.charge = Math.min(1, R.charge + .05*lv('trofeo'));
}
function ganzua(){ if (!L('ganzua') || !R || now - (R.gnzT||-9) < 2) return; R.gnzT = now; if (R.reload > 0) R.reload = .001; else R.mag = R.wp.mag + L('tambor'); R.charge = Math.min(1, R.charge + .04*L('ganzua')); fxText(R.px + 16, R.py - 24, tr('¡GANZÚA!','LOCKPICK!'), C.gold, .6); }
function venganza(){ if (!L('venganza')) return; const r = 30 + 15*L('venganza'); for (const q of R.zs) if (q.hp > 0 && q.x < R.wallX + r){ damage(q, 2 + L('venganza'), 'boom'); if (!isBoss(q)){ q.slow = 1 + L('venganza'); q.slowK = .4; } }
  R.fx.push({ring:true, x:R.wallX, y:(R.lane[0]+R.lane[1])/2, r, t:.35, l:.35, col:'#e8c547'}); sfx.boom(); }
function cardsTick(dt){ if (R.sobreT > 0) R.sobreT -= dt;
  if (L('tormenta')){ R.stormT = (R.stormT == null ? 4 : R.stormT) - dt; if (R.stormT <= 0){ R.stormT = 7.5 - 1.5*L('tormenta'); const vs = R.zs.filter(q => q.hp > 0 && q.x < W - 6); if (vs.length){ const q = pick(vs);
    R.fx.push({line:true, x:q.x + rnd(-6,6), y:0, x2:q.x, y2:q.y - 8, t:.18, l:.18, col:'#e6f4ff'}); damage(q, 10, 'volt'); for (const o of R.zs) if (o !== q && o.hp > 0 && Math.hypot(o.x-q.x, o.y-q.y) < 21) damage(o, 6, 'volt'); R.fx.push({strike:true, branches:true, x:q.x + rnd(-24,24), y:TOP - 4, x2:q.x, y2:q.y - 2, t:.4, l:.4, col:'#ffffff', glow:'#7ab8ff', w:2}); R.fx.push({ring:true, x:q.x, y:q.y - 2, r:21, t:.3, l:.3, col:'#bfe2ff'}); for (let k=0;k<10;k++){ const a = Math.random()*6.28, sp = rnd(30, 80); R.fx.push({x:q.x, y:q.y - 2, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp - 40, t:.4, l:.4, col:k%2 ? '#ffffff' : '#9ad8ff', s:1.5, grav:true}); } R.flashT = .14; sfx.zap(); } } } }

// DIEGOTE: trae un jefe al instante, saca a todos los demás zombis y frena la horda (solo queda el jefe)
function debugBoss(id){ const w = {topadora:10, sirena:20, ciruja:30, quimico:40, fiscal:50}[id]; if (UI.inPause || R.loading) return; UI.hide(); R.paused = false;
  R.zs = []; R.dying = []; R.queue = []; R.prompt = null; R.shMode = false; R.gate = null; R.ff = null; R.cleared = 0; R.debugBoss = true; R.wave = w;
  R.boss = mkBoss(w); R.boss.x = W - 40; R.zs.push(R.boss); if (!R.word || !R.word.length) newWord(); sfx.alarm(); R.banner = {t:3, text:BOSSES[w].name, sub:BOSSES[w].how, col:C.red}; }
// El Fiscal: dos cargos seguidos con errores y embiste la barricada como la Topadora; después vuelve despacio
function fiscalErr(b){ b.errSt = (b.errSt || 0) + 1; if (b.errSt < 2){ fxText(b.x, b.y - 100, tr('¡PRIMER ERROR! UNO MÁS Y EMBISTE','FIRST MISTAKE! ONE MORE AND HE CHARGES'), '#ffb040'); return; } b.errSt = 0; R.prompt = null; b.st = 'rush'; b.home = b.x; fxText(b.x, b.y - 100, tr('¡DOS ERRORES: EMBISTE!','TWO MISTAKES: CHARGE!'), C.red); sfx.alarm(); }
function fiscalCall(b){ b.wallHits = (b.wallHits || 0) + 1; const n = Math.min(40, 8 + 6*(b.wallHits - 1)); for (let i = 0; i < n; i++) R.zs.push(mkZombie(pick(['caminante','bombero','corredor','cuarentena']), b.x + rnd(14, 60), clamp(b.y + rnd(-40, 40), R.lane[0], R.lane[1]), R.wave)); fxText(b.x, b.y - 118, tr('¡LLAMA A ','CALLS ')+n+tr(' ZOMBIS!',' ZOMBIES!'), C.red); }
function fiscalRush(b, dt){
  if (b.st === 'rush'){ b.x -= 160*dt; if (Math.random() < .5) burst(b.x + 8, b.y - 2, '#8a7058', 2, 30, .4); if (b.x <= R.wallX + 26){ b.x = R.wallX + 26; hitWall(b.boss.dmg*4); R.hurt = .45; R.shake = .35; sfx.boom(); burst(R.wallX + 4, b.y - 20, '#a07850', 24, 90, .6); fxText(R.wallX + 60, b.y - 70, tr('¡BARRICADA GOLPEADA!','BARRICADE HIT!'), C.red); fiscalCall(b); b.st = 'exposed'; b.t = 1.5; } return; }
  if (b.st === 'exposed'){ b.t -= dt; if (b.t <= 0){ b.st = 'back'; b.backV = ((b.home || 300) - b.x)/3; } return; } /* vuelve a su lugar en 3 segundos */
  if (b.st === 'back'){ b.x += (b.backV || 60)*dt; if (b.x >= (b.home || 300)){ b.x = b.home || 300; b.st = 'walk'; b.spec = 2; } } }
// El Ciruja descarga: la bolsa se raja y los zombis caen de adentro al piso, quedan medio segundo aturdidos y arrancan
function ripSack(b){ const sx = b.x + 11, sy = b.y - 60; b.torn = 5; sfx.boom(); fxText(b.x, b.y - 96, tr('¡SE ROMPIÓ LA BOLSA!','THE SACK TORE!'), C.red);
  for (let i = 0; i < 26; i++) R.fx.push({x:sx + rnd(-6, 6), y:sy + rnd(-8, 8), vx:rnd(-60, 40), vy:rnd(-70, 10), g:220, gy:b.y + rnd(-25, 15), s:2, col:pick(['#c8bea0','#a89a78','#8a7a58','#7a1a14']), t:1.4, l:1.4});
  // cada bolsa que rompe trae zombis más duros: más vida, más daño a la barricada, más rápidos y, desde la 2.ª, con mecánicas
  const n = b.drops = (b.drops || 0) + 1, t = n - 1, pool = [['caminante','corredor','bombero','griton'], ['bombero','griton','cuarentena','corredor'], ['cuarentena','griton','tanque','entrometido'], ['tanque','lider','entrometido','cuarentena','curador']] /* nunca saca zombis con mecánica de TAB (escudo, escupidor) */[Math.min(3, t)];
  if (t > 0) fxText(b.x, b.y - 108, tr('BOLSA ','SACK ')+n+tr(': MÁS FUERTES',': STRONGER'), C.amber);
  for (let i = 0; i < 6; i++){ const ty = clamp(b.y + rnd(-34, 22), R.lane[0], R.lane[1]), z = mkZombie(pick(pool), sx + rnd(-4, 4), ty, R.wave);
    z.hp = z.max = z.max*(1 + .3*t); z.dmg *= 1 + .2*t; z.spd *= Math.min(1.6, 1 + .08*t); z.sack = n;
    z.air = {h:(b.y - ty) + 58 + rnd(-6, 6), vh:rnd(30, 70), vx:rnd(-70, -15), delay:i*.07}; R.zs.push(z); } }
// cada 5 s vuelve a romper la bolsa, pero solo cuando de la tanda anterior quedan 2 zombis o menos
function cirujaSack(b, dt){ if (b.x > 330 && b.ang == null) return; const left = R.zs.filter(z => z.sack && z.sack === b.drops && z.hp > 0).length; if (b.drops && left > 2){ b.sackT = 0; return; }
  b.sackT = (b.sackT || 0) + dt; if (b.sackT >= 5){ b.sackT = 0; ripSack(b); } }
function airTick(z, dt){ const a = z.air; if (a.delay > 0){ a.delay -= dt; return; } a.vh -= 330*dt; a.h += a.vh*dt; z.x += a.vx*dt;
  if (a.h <= 0){ z.air = null; z.stun = .5; burst(z.x, z.y, '#8a7058', 8, 40, .35); for (let i = 0; i < 5; i++) R.fx.push({x:z.x + rnd(-5, 5), y:z.y - 1, s:1, col:'#5a4430', t:.5, l:.5}); tone(70, .06, 'sine', .04); } }
// ---------- La Topadora: frena, carga la embestida y hay que arrancarle las placas (TAB + la letra que cae en cada placa) ----------
function plateDrop(b){ const on = b.pl.map((v, i) => v ? i : -1).filter(i => i >= 0); if (!on.length){ b.drop = null; return; } b.drop = {pi:pick(on), ch:SH_LET[Math.floor(Math.random()*SH_LET.length)], t:0, st:'fall', wait:0}; }
function breakPlate(b, i){ b.pl[i] = false; b.plates = b.pl.filter(Boolean).length; topadoraRepeat(b); const [ox, oy] = PLATES[i]; burst(b.x + ox*.92, b.y + oy*.92, '#c8ccd2', 16, 80, .5); for (let k = 0; k < 6; k++) R.fx.push({x:b.x + ox*.92, y:b.y + oy*.92, vx:rnd(-50, 50), vy:rnd(-60, -10), g:240, gy:b.y + rnd(-6, 6), s:2, col:'#8a9098', t:.6, l:.6});
  damage(b, b.max*.03, 'boom'); fxText(b.x, b.y - 72, tr('¡PLACA ARRANCADA!','PLATE TORN OFF!'), C.gold); sfx.unjam(); R.score += 40;
  if (!b.plates){ R.prompt = null; b.drop = null; b.st = 'exposed'; b.t = 4.5; b.stun = 0; fxText(b.x, b.y - 84, tr('SIN BLINDAJE','NO ARMOR'), C.teal); } else plateDrop(b); }
// cada 2 placas rotas, vuelve la oleada: a las 2 la misma, a las 4 la misma con 5 zombis más
function topadoraRepeat(b){ const broken = 6 - b.plates, base = (R.waveQ || []).filter(id => ZBY[id]); if (!base.length) return;
  if (broken >= 2 && !b.rep2){ b.rep2 = true; R.queue.push(...base); R.spawnT = Math.min(R.spawnT, .4); fxText(W/2, R.lane[0] + 10, tr('¡VUELVE LA OLEADA!','THE WAVE RETURNS!'), C.red); sfx.alarm(); }
  if (broken >= 4 && !b.rep4){ b.rep4 = true; const extra = Array.from({length:5}, () => base[Math.floor(Math.random()*base.length)]); R.queue.push(...base, ...extra); R.spawnT = Math.min(R.spawnT, .4); fxText(W/2, R.lane[0] + 10, tr('¡VUELVE LA OLEADA, MÁS GRANDE!','THE WAVE RETURNS, BIGGER!'), C.red); sfx.alarm(); } }
function topadoraTick(b, dt){ const p = R.prompt; if (b.shakeT > 0) b.shakeT -= dt;
  if (b.st === 'walk'){ if (b.plates > 0 && b.x <= 300){ b.spec -= dt; if (b.spec > 0) return; R.prompt = {kind:'embestida', t:7, max:7, tabbed:false}; b.st = 'charge'; plateDrop(b); sfx.alarm(); } return; }
  if (b.st === 'charge'){ if (!p || p.kind !== 'embestida'){ b.st = 'walk'; return; } p.t -= dt; const d = b.drop;
    if (d){ if (d.st === 'fall'){ d.t += dt; if (d.t > SH_FALL + .12){ d.st = 'miss'; d.wait = .6; } } else if ((d.wait -= dt) <= 0) plateDrop(b); }
    b.shakeT = .1; /* tiembla en el lugar mientras junta envión, sin moverse ni darse vuelta */
    if (p.t <= 0){ R.prompt = null; b.drop = null; b.st = 'rush'; fxText(b.x, b.y - 74, tr('¡EMBESTIDA!','CHARGE!'), C.red); sfx.alarm(); } return; }
  if (b.st === 'rush'){ b.x -= 170*dt; if (Math.random() < .5) burst(b.x + 8, b.y - 2, '#8a7058', 2, 30, .4);
    if (b.x <= R.wallX + 26){ b.x = R.wallX + 26; { const base = b.boss.heavy*(1 + .2*b.plates), broken = 6 - b.plates; let d = base*Math.max(.1, .5 - .06*Math.max(0, broken)); if (!isFinite(d) || d <= 0) d = base; hitWall(d); } /* el topetazo arranca a -50% y baja un poco más por cada placa rota (si algo falla, daño normal) */ R.hurt = .45; R.shake = .35; sfx.boom(); burst(R.wallX + 4, b.y - 20, '#a07850', 24, 90, .6); fxText(R.wallX + 60, b.y - 70, tr('¡BARRICADA GOLPEADA!','BARRICADE HIT!'), C.red); b.st = 'exposed'; b.t = 2; b.rushes = (b.rushes || 0) + 1; } return; }
  if (b.st === 'exposed'){ b.t -= dt; if (b.t <= 0){ b.st = 'back'; b.backV = (310 - b.x)/Math.max(2, 4.5 - .5*(b.rushes - 1)); } return; } /* aturdido con pajaritos; la vuelta tarda 4,5 s y 0,5 s menos por cada embestida */
  if (b.st === 'back'){ b.x += (b.backV || 60)*dt; if (b.x >= 310){ b.x = 310; b.st = 'walk'; b.spec = .6; } return; } }
// ---------- jefes: avisos con TAB ----------
// la Sirena llama a la horda en oleadas: cada 6 s sale una nueva, pero solo si ya limpiaste la anterior
function sirenaHorde(b, dt){ b.mwT = (b.mwT || 0) + dt; if (b.mwT < 6 || R.queue.length || R.zs.some(z => !isBoss(z) && z.hp > 0)) return; b.mwT = 0;
  const w = R.wave + LD().ahead, pool = ZOMBIES.filter(z => z.first <= w && z.id !== 'pequeno' && z.id !== 'escupidor' && (!z.night || R.night)), tot = pool.reduce((s, z) => s + z.w, 0), n = Math.round(9*LD().n);
  for (let i = 0; i < n; i++){ let r = Math.random()*tot, t = pool[0]; for (const z of pool){ r -= z.w; if (r <= 0){ t = z; break; } } R.queue.push(t.id); } R.spawnT = Math.min(R.spawnT, .3); b.hordes = (b.hordes || 0) + 1; fxText(b.x, b.y - 100, tr('¡LLAMA A LA HORDA!','CALLS THE HORDE!'), C.red); }
// red de seguridad para que ninguna oleada (con o sin jefe) quede trabada:
// zombis con posición rota se descartan; los que quedan fuera de la pantalla o sin cambiar nada por mucho tiempo también; la cola siempre sigue saliendo
function waveWatchdog(dt){ if (!isFinite(R.spawnT)) R.spawnT = .5;
  for (const z of R.zs) if (z.hp > 0 && (!isFinite(z.x) || !isFinite(z.y) || !isFinite(z.hp))){ if (isBoss(z)){ if (!isFinite(z.x)) z.x = W - 60; if (!isFinite(z.y)) z.y = (R.lane[0] + R.lane[1])/2; if (!isFinite(z.hp)) z.hp = 1; } else z.hp = 0; }
  const alive = R.zs.filter(z => z.hp > 0), onField = alive.filter(z => z.x <= W - 2 && z.x >= R.wallX - 20 && z.y >= TOP - 10 && z.y <= BOT + 10);
  if (R.queue.length && !onField.length){ R.qWait = (R.qWait || 0) + dt; if (R.qWait > 4){ R.spawnT = 0; R.qWait = 0; } } else R.qWait = 0;
  if (R.queue.length || (R.boss && R.boss.hp > 0)){ R.wdT = 0; R.wdSig = null; return; }
  for (const z of alive) if (!isBoss(z) && z.x > W + 150) z.hp = 0; /* nadie aparece tan lejos: se perdió fuera del mapa */
  const sig = alive.map(z => Math.round(z.x) + ':' + Math.round(z.y) + ':' + Math.round(z.hp*10)).join('|') + '|' + Math.round(R.wall.hp*10) + '|' + R.traps.map(t => Math.round((t.hp || 0)*10)).join(',');
  if (alive.length && sig === R.wdSig){ R.wdT = (R.wdT || 0) + dt; if (R.wdT > 12){ R.zs = []; R.wdT = 0; } } else { R.wdT = 0; R.wdSig = sig; } }
function bossTick(dt){ const b = R.boss; if (!b || b.hp <= 0 || b.x > W - 30) return; const id = b.boss.id; if (id === 'topadora') return topadoraTick(b, dt);
  if (b.shakeT > 0) b.shakeT -= dt;
  if (id === 'sirena') sirenaHorde(b, dt);
  if (id === 'ciruja') cirujaSack(b, dt);
  if (id === 'fiscal' && (b.st === 'rush' || b.st === 'exposed' || b.st === 'back')) return fiscalRush(b, dt);
  if (!R.prompt){ b.spec -= dt; if (b.spec > 0) return;
    if (id === 'sirena'){ b.vuln = false; R.prompt = {kind:'palabra', text:pick(SIRENA_WORDS), idx:0, t:3.8, max:3.8, errs:0}; b.spec = 8; }
    if (id === 'ciruja'){ R.prompt = {kind:'quemar', text:'QUEMAR', idx:0, t:6, max:6, count:0}; b.spec = 10; }
    if (id === 'quimico'){ R.prompt = {kind:'charcos', t:99, max:99}; b.spec = 99; }
    if (id === 'fiscal'){ const tx = pick(FISCAL_WORDS); R.prompt = {kind:'cargo', text:tx, idx:0, t:2.6 + tx.length*.32, max:2.6 + tx.length*.32, errs:0}; b.spec = 6; }
    sfx.alarm(); return; }
  const p = R.prompt; if (p.kind === 'charcos') return; p.t -= dt; if (p.t > 0) return;
  // se terminó el tiempo: falla
  if (p.kind === 'placas'){ hitWall(b.boss.heavy); R.hurt = .3; sfx.hit(); burst(R.wallX, b.y-10, '#a07850', 14, 60, .5); b.x = Math.min(W-40, b.x + 40); fxText(b.x, b.y-50, '¡EMBESTIDA!', C.red); }
  if (p.kind === 'palabra'){ b.perf = 0; R.word = shuffle([...R.base]); R.idx = 0; /* se reinicia la palabra entera y se mezclan todas sus letras */ R.power = -1; for (const q of R.zs) if (!isBoss(q)) q.pull = b; R.staticT = 1; fxText(b.x, b.y-50, 'ESTÁTICA', C.teal); }
  if (p.kind === 'quemar' && !p.count) ripSack(b);
  if (p.kind === 'cargo'){ fxText(b.x, b.y-50, tr('CARGO ARCHIVADO','CHARGE FILED'), C.red); R.prompt = null; fiscalErr(b); return; }
  R.prompt = null; }
function typePrompt(ch, n){ const p = R.prompt, b = R.boss; if (!p || !b) return;
  if (p.kind === 'embestida'){ const d = b.drop; if (d && d.st === 'fall' && n === d.ch){ breakPlate(b, d.pi); for (const q of shList()) if (q.drop && q.drop.st === 'fall' && q.drop.ch === n && q.drop.t >= SH_FALL*(1 - SH_WIN) && q.drop.t <= SH_FALL + .12){ q.shield = 0; q.drop = null; burst(q.x - 6*q.sz, q.y - 10*q.sz, '#cfd6de', 14, 70, .5); fxText(q.x, q.y - 34*q.sz, tr('¡ESCUDO ROTO!','SHIELD DOWN!'), C.teal); R.score += 25; } } /* con TAB activo alcanza con tocar la letra, esté donde esté */ else { if (d && d.st === 'fall'){ d.st = 'miss'; d.wait = .6; } sfx.bad(); } return; }
  if (p.kind === 'placas'){ if (n === p.letters[p.idx]){ p.idx++; b.plates = Math.max(0, b.plates - 1); topadoraRepeat(b); burst(b.x - 10, b.y - 24, '#c8ccd2', 10, 60, .4); sfx.pick(); if (p.idx >= p.letters.length){ R.prompt = null; b.stun = 1.2; fxText(b.x, b.y-50, 'PLACAS ROTAS', C.gold); } } else sfx.bad(); return; }
  if (p.kind === 'charcos'){ const i = b.puddles.findIndex(q => q.key === n); if (i >= 0){ const q = b.puddles.splice(i,1)[0]; burst(q.x, q.y, '#8af07a', 12, 50, .4); sfx.pick(); acidOn(b); if (!b.puddles.length){ R.prompt = null; } } else sfx.bad(); return; }
  const t = [...p.text]; if (t[p.idx] === ' '){ if (ch === ' ') { p.idx++; } return; }
  if (n === norm(t[p.idx])){ p.idx++; sfx.word(); if (p.idx < t.length && t[p.idx] === ' ') {}
    if (p.idx >= t.length){
      if (p.kind === 'palabra'){ b.stun = 2; b.perf = p.errs ? 0 : (b.perf || 0) + 1; b.vuln = true; fxText(b.x, b.y - 112, tr('¡VULNERABLE!','VULNERABLE!'), C.teal);
        if (b.perf >= 3){ b.perf = 0; damage(b, b.max*.16, 'boom'); b.shakeT = .8; R.shake = .35; sfx.boom(); burst(b.x, b.y - 60, '#9ad8ff', 30, 110, .6); fxText(b.x, b.y - 100, tr('¡GOLPE PERFECTO! x2','PERFECT HIT! x2'), C.gold); }
        else { damage(b, b.max*.08, 'boom'); fxText(b.x, b.y - 96, p.errs ? '¡CALLADA!' : tr('¡CALLADA! PERFECTAS ','SILENCED! PERFECT ')+b.perf+'/3', C.gold); }
        R.prompt = null; }
      if (p.kind === 'quemar'){ const inc = p.text === 'INCENDIAR'; p.count++; p.idx = 0; p.werr = 0; p.text = p.count % 3 === 2 ? 'INCENDIAR' : 'QUEMAR'; b.burn = inc ? 5 : 4; b.burnDps = b.boss.burn/4*(inc ? 2 : 1); if (inc){ fxText(b.x, b.y - 100, tr('¡INCENDIADO! x2','ABLAZE! x2'), C.red); R.shake = .25; } R.fx.push({ring:true, x:b.x, y:b.y-20, r:20, t:.4, l:.4, col:C.amber}); for (let i=0;i<10;i++) burst(b.x, b.y-20, i%2?C.amber:'#ff6a2a', 1, 50, .5); sfx.boom(); }
      if (p.kind === 'cargo'){ damage(b, b.max*(p.errs ? .04 : .08), 'boom'); fxText(b.x, b.y - 96, p.errs ? tr('CARGO RECHAZADO · CON ERROR','CHARGE DENIED · WITH ERROR') : tr('¡CARGO RECHAZADO!','CHARGE DENIED!'), C.gold); if (!p.errs) b.errSt = 0; R.prompt = null; }
    } }
  else { sfx.bad(); if (p.kind === 'cargo' || p.kind === 'palabra') p.errs++;
    if (p.kind === 'cargo'){ fiscalErr(b); if (!R.prompt) return; }
    if (p.kind === 'quemar'){ p.werr = (p.werr || 0) + 1; if (p.werr >= 2){ R.prompt = null; fxText(b.x, b.y - 110, tr('¡DOS ERRORES!','TWO MISTAKES!'), C.red); ripSack(b); } } }
}

// ---------- Sin fin / Diario ----------
function typeEndless(raw){ const n = norm(raw), t = R.sent[R.idx]; if (t === undefined) return; keyStat(t, n);
  const ok = t === ' ' ? raw === ' ' : n === norm(t);
  if (ok){ R.ok++; R.combo++; R.best = Math.max(R.best, R.combo); R.keyTimes.push(R.tk || 0); R.lastKey = now; R.spin = Math.min(1, R.spin + .03);
    if (t !== ' '){ const shots = 1 + Math.floor(R.spin*3); for (let i=0;i<shots;i++) shoot(R.zs.length ? R.zs[i % R.zs.length] : null, {spread:rnd(-.04,.04), dmg:1}); sfx.shot(); }
  } else { missLetter(t); R.bad++; R.combo = 0; R.spin = 0; sfx.bad(); (R.errs = R.errs || new Set()).add(R.idx); } // el error queda marcado en rojo y se sigue
  R.idx++; if (R.idx >= R.sent.length){ R.words++; R.score += 50; sfx.word(); nextSentence(); }
}

// ---------- actualización ----------
// PPM: reloj propio que solo corre mientras se juega (se congela en pausa, tienda y elección de cartas); ventana de 12 s y número suavizado que sube y baja despacio
// ---------- lanzallamas del Doc (ESTERILIZAR): el chorro va hacia el mouse; más cerca, más corto; quema todo lo que toca ----------
const FL = {drag:.3, life:.85, start:.02, spread:.07, turb:8, rise:12, grow:12};
function flameTick(dt){ const F = R.flame; if (!F) return; const on = R.activeKind === 'ESTERILIZAR' && R.activeT > 0; F.t += dt;
  const px0 = R.px + 6, py0 = R.py - 3.6, m0 = R.mouse || (target() ? {x:target().x, y:target().y - 6} : {x:R.px + 150, y:R.py}), m = {x:Math.max(m0.x, R.wallX + 60), y:clamp(m0.y, R.lane[0] - 10, R.lane[1] + 4)}, /* nunca apunta detrás de la barricada: siempre al campo */ ang = clamp(Math.atan2(m.y - py0, m.x - px0), -.6, .6), mx = px0 + Math.cos(ang)*13, my = py0 + Math.sin(ang)*13, /* sale de la boca del cañón */ reach = clamp(Math.hypot(m.x - mx, m.y - my), 40, sterR()*1.15);
  F.ang = ang; F.reach = reach; F.mx = mx; F.my = my; if (on) R.aim = ang;
  const k = (1 - Math.pow(FL.drag, FL.life))/(-Math.log(FL.drag)), speed = reach/k;
  if (on){ F.acc += dt*170; while (F.acc >= 1){ F.acc--; const a = ang + rnd(-FL.spread, FL.spread), sp = speed*rnd(.85, 1.1); F.P.push({x:mx, y:my, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp, age:0, life:FL.life*rnd(.8, 1.15), ph:Math.random()*9}); } }
  const drag = Math.pow(FL.drag, dt); for (const p of F.P){ p.age += dt; const f = p.age/p.life; p.vx *= drag; p.vy *= drag; if (f > .3) p.vy -= FL.rise*dt; p.vy += Math.sin(F.t*14 + p.ph)*FL.turb*dt*6*f; p.x += p.vx*dt; p.y += p.vy*dt; }
  F.P = F.P.filter(p => p.age < p.life);
  if (Math.random() < dt*30*1.8 && F.P.length){ const p = F.P[Math.floor(Math.random()*F.P.length)]; if (p.age/p.life > FL.start) F.E.push({x:p.x, y:p.y, vx:rnd(-20, 20), vy:rnd(-30, 5), age:0, life:rnd(.6, 1.4)}); }
  for (const e of F.E){ e.age += dt; e.x += e.vx*dt; e.y += e.vy*dt; e.vy += 10*dt; } F.E = F.E.filter(e => e.age < e.life);
  if (on && (F.hit -= dt) <= 0){ F.hit = .2; const cos = Math.cos(ang), sin = Math.sin(ang), x0 = reach*FL.start*.8;
    for (const z of R.zs){ if (z.hp <= 0 || z.x > W) continue; const dx = z.x - mx, dy = (z.y - 6) - my, along = dx*cos + dy*sin, side = Math.abs(-dx*sin + dy*cos); if (along < x0 || along > reach + 12) continue; const wdt = 5 + 14*(along/reach)*(L('purga') ? 1.3 : 1);
      if (side < wdt){ ignite(z, 4, 2); damage(z, isBoss(z) ? 2.5 : 4, 'fuego'); } } } /* daño por tic (5 por segundo) además de la quemadura */
  if (!on && !F.P.length && !F.E.length) R.flame = null; }
function wpmRaw(){ const c = (R.tk || 0) - 12; R.keyTimes = R.keyTimes.filter(t => t > c); const span = Math.min(12, Math.max(4, R.tk || 0)); return R.keyTimes.length/5*(60/span); }
function wpmTick(dt){ const tgt = wpmRaw(), cur = R.wpmShow || 0, k = 1 - Math.exp(-dt/(tgt > cur ? 1.6 : 2.4)); R.wpmShow = cur + (tgt - cur)*k; }
function wpm(){ return Math.round(R.wpmShow || 0); }
function acc(){ const t = R.ok + R.bad; return t ? Math.round(R.ok/t*100) : 100; }
// avance rápido de un subnivel: las oleadas pasan solas y se van sumando las cartas del build
function ffTick(dt){ const f = R.ff; f.t += dt; const k = Math.min(1, f.t/f.dur), w = Math.max(1, Math.ceil(k*f.n));
  if (w !== f.wave){ f.wave = w; for (const [dw, id] of f.drops) if (dw === w){ R.aug[id] = (R.aug[id]||0) + 1; f.last = id; f.lastT = 1.2; } }
  if (f.lastT > 0) f.lastT -= dt;
  f.spawn -= dt; if (f.spawn <= 0 && R.zs.length < 9){ f.spawn = .12; const ids = ['caminante','bombero','corredor','griton']; const z = mkZombie(ids[Math.floor(Math.random()*4)], W + 6, rnd(R.lane[0] + 6, R.lane[1] - 4), w); z.spd *= 2.2; R.zs.push(z); }
  for (const z of R.zs){ z.x -= z.spd*dt; if (z.hit > 0) z.hit -= dt; }
  f.shot -= dt; const tz = R.zs.filter(z => z.hp > 0 && z.x < W - 50 - Math.random()*120).sort((a, b) => a.x - b.x)[0];
  if (tz && f.shot <= 0){ f.shot = .07; R.aim = Math.atan2(tz.y - 8 - (R.py - 8), tz.x - R.px); R.flash = .04; tz.hp = 0; R.dying.push({spr:ZSPR[tz.id], x:tz.x, y:tz.y, sc:zsc(tz), t:0, boss:false}); R.fx.push({line:true, x:R.px + 10, y:R.py - 9, x2:tz.x, y2:tz.y - 6, t:.08, l:.08, col:'#ffe2a0'}); }
  R.zs = R.zs.filter(z => z.hp > 0 && z.x > R.wallX + 6); R.flash -= dt; for (const d of R.dying){ d.t += dt; if (d.t >= DIE_T){ stampDeath(d); d.done = true; } } R.dying = R.dying.filter(d => !d.done);
  for (const p of R.fx) p.t -= dt; R.fx = R.fx.filter(p => p.t > 0);
  if (k >= 1){ for (const id in f.full) R.aug[id] = f.full[id]; R.zs = []; R.dying = []; R.fx = []; R.pesos = f.pesos; R.ff = null; R.wall.hp = R.wall.max; /* el subnivel arranca con la barricada entera */ R.gate = {w:[...tr('EMPEZAR','START')], i:0}; sfx.pick(); } }
// efectos por tiempo de las cartas de personaje: bastión, emboscada, sorpresa y gas
function densest(){ let best = null, bc = -1; for (const q of R.zs){ if (q.hp <= 0 || q.x > W - 4) continue; const c = R.zs.filter(o => o.hp > 0 && Math.hypot(o.x - q.x, o.y - q.y) < 30).length; if (c > bc){ bc = c; best = q; } } return best; }
function synTick(dt){ if (R.mode !== 'classic' || R.gate || R.ff) return;
  if (SL('hielo') >= 5){ R.ceroT = (R.ceroT || 0) + dt; if (R.ceroT >= 8){ const z = R.zs.filter(q => q.hp > 0 && !isBoss(q) && q.x < W - 6).sort((a, c) => a.x - c.x)[0]; if (z){ R.ceroT = 0; z.stun = Math.max(z.stun || 0, 2); z.slow = Math.max(z.slow || 0, 3); R.fx.push({ring:true, x:z.x, y:z.y - 8, r:16, t:.5, l:.5, col:'#bfefff'}); fxText(z.x, z.y - 24, tr('¡CONGELADO!','FROZEN!'), '#9ae4ff'); } } } /* CERO ABSOLUTO */ const alive = R.zs.filter(q => q.hp > 0 && q.x < W - 4).length;
  if (L('bastion') && !R.bastUsed){ if (alive >= 5){ R.bastT = (R.bastT || 0) + dt; if (R.bastT > 2 && Math.random() < dt*.5){ R.bastUsed = true; for (const q of R.zs) if (q.hp > 0 && q.x < R.wallX + 110 && !isBoss(q)){ q.x += 34; q.stun = Math.max(q.stun || 0, 1.5); }
      R.wall.hp = Math.min(R.wall.max, R.wall.hp + 15); R.fx.push({ring:true, x:R.wallX, y:(R.lane[0] + R.lane[1])/2, r:110, t:.6, l:.6, col:'#e8a040'}); R.shake = .3; sfx.boom(); fxText(R.wallX + 50, R.lane[0] + 2, tr('¡ÚLTIMO BASTIÓN!','LAST STAND!'), '#e8a040', 1.1);
      if (R.ch.id === 'bombero'){ R.activeKind = 'CAÑONES'; R.activeT = 8*R.pk.dur*(L('retorno') ? 1.3 : 1); } } } else R.bastT = 0; }
  if (L('emboscada')){ R.embT = (R.embT == null ? 4 : R.embT) - dt; if (R.embT <= 0){ R.embT = R.ch.id === 'guerrillero' ? 8 : 12; if (alive >= 10){ const q = densest(); if (q){ R.projs.push({kind:'granada', x:R.px + 6, y:-10, tx:q.x, ty:q.y, t:0}); fxText(q.x, q.y - 30, tr('¡EMBOSCADA!','AMBUSH!'), '#9ac84a', .7); } } } }
  if (R.sorpT > 0){ R.sorpT -= dt; if (R.sorpT <= 0){ const q = densest(); if (q){ R.projs.push({kind:'granada', x:R.px + 6, y:-10, tx:q.x, ty:q.y, t:0}); fxText(q.x, q.y - 30, tr('¡SORPRESA!','SURPRISE!'), '#9ac84a', .7); } } }
  if (R.gas && R.gas.length){ for (const gz of R.gas){ gz.t -= dt; gz.tick -= dt; if (gz.tick <= 0){ gz.tick = .5; for (const q of R.zs) if (q.hp > 0 && Math.hypot(q.x - gz.x, q.y - gz.y) < gz.r) damage(q, 1.2, 'gas'); } } R.gas = R.gas.filter(gz => gz.t > 0); } }
// nivel de sinergia (0, 1 o 2) según cuántas cartas del elemento tenés
function synCount(k){ return R && R.aug ? SYN[k].cards.filter(id => (R.aug[id] || 0) > 0).length : 0; } // las cartas compradas en el mercado del menú no suman sinergia
function synLv(k){ const n = synCount(k); return SYN[k].tiers.filter(t => n >= t[0]).length; } // nivel = cuántos escalones de la sinergia alcanzaste
const SL = k => (R && R.syn && R.syn[k]) || 0;
function synCheck(){ if (!R || !R.aug) return; R.syn = R.syn || {}; for (const k in SYN){ const lv = synLv(k), was = R.syn[k] || 0; if (lv > was){ if (k === 'bombero' && !R.murUp){ R.murUp = true; wallUp(20); } if (k === 'rober' && R.ch.id === 'rober' && !R.robUp){ R.robUp = true; R.ch = Object.assign({}, R.ch, {charge:R.ch.charge*1.25}); } const t = SYN[k].tiers[lv - 1]; R.banner = {t:2.6, text:tr('SINERGIA: ','SYNERGY: ')+t[1], sub:t[2], col:SYN[k].col}; sfx.unjam && sfx.unjam(); } R.syn[k] = lv; } }
function update(dt){
  if (!R || R.over || R.paused) return;
  synCheck(); synTick(dt); if (R.mode !== 'classic' && R.time - (R.wt0 || 0) >= 15) waveSnap(Math.round(R.time));
  const ovOn = document.getElementById('ovl') && !document.getElementById('ovl').classList.contains('hidden'); if (!ovOn && !R.loading){ R.tk = (R.tk || 0) + dt; wpmTick(dt); }
  nukeTick(dt); flameTick(dt); R.time += dt; R.flash -= dt; R.hurt -= dt; R.recoil = Math.max(0, R.recoil - dt); R.staticT -= dt; R.peak = Math.max(R.peak, wpm());
  if (R.banner){ R.banner.t -= dt; if (R.banner.t <= 0) R.banner = null; }
  if (R.loading){ for (const z of R.zs) z.x -= z.spd*dt*.6; if (R.zs.length < 10 && Math.random() < .08){ const ids = ['caminante','bombero','corredor','griton','lider']; const z = mkZombie(ids[Math.floor(Math.random()*5)], W + 6, rnd(R.lane[0] + 6, R.lane[1] - 4), 1); R.zs.push(z); } R.zs = R.zs.filter(z => z.x > R.wallX + 30); return; }
  if (R.ff){ ffTick(dt); return; }
  if (R.gate) return; // la partida espera a que escribas EMPEZAR
  if (R.turboT > 0) R.turboT -= dt;
  if (R.killbox > 0){ R.killbox -= dt; R.kbT -= dt; if (R.kbT <= 0){ R.kbT = .5; let bossHit = false; for (const z of R.zs){ if (z.hp <= 0 || z.x > R.wallX + 130) continue; if (isBoss(z)){ if (!bossHit){ bossHit = true; damage(z, R.wp.dmg*.5, 'trap'); } continue; } damage(z, R.wp.dmg*1.2, 'trap'); if (z.hp > 0){ shove(z, 5, true); z.stun = Math.max(z.stun, .25); } }
    R.fx.push({line:true, x:R.px + 6, y:R.py - 8, x2:R.wallX + 130, y2:R.lane[0] + Math.random()*(R.lane[1]-R.lane[0]), t:.12, l:.12, col:'#ffb02a'}); R.fx.push({line:true, x:R.px + 6, y:R.py - 8, x2:R.wallX + 130, y2:R.lane[0] + Math.random()*(R.lane[1]-R.lane[0]), t:.12, l:.12, col:'#ffb02a'}); sfx.shot(); } }
  if (L('aliado')){ if (!R.ally){ const o = CHARS.filter(c => c.id !== R.ch.id); R.ally = {ch:pick(o), t:1}; } R.ally.t -= dt; const tz = target();
    if (R.ally.t <= 0 && tz && R.queue !== undefined){ R.ally.t = 2.2; R.ally.shotT = now; const wp = WEAPONS[R.ally.ch.weapon], [ax, ay] = allyPos(), ang = Math.atan2(tz.y - zBox(tz).h*.45 - ay, tz.x - ax); R.ally.aim = ang;
      const n = wp.mode === 'word' ? 3 : wp.shots; for (let i=0;i<n;i++){ const a2 = ang + (i - (n-1)/2)*.05; R.bullets.push({x:ax + 8, y:ay - 8, vx:Math.cos(a2)*520, vy:Math.sin(a2)*520, dmg:wp.dmg, pierce:wp.pierce, hit:new Set(), x0:ax, kind:'bala', player:true, noTrig:true, ally:true}); } sfx.shot(); } }
  if (R.activeT > 0){ R.activeT -= dt; if (R.activeT <= 0) R.activeKind = null; }
  if (R.jam){ const j = R.jam; if (j.ok > 0){ j.ok -= dt; if (j.ok <= 0) R.jam = null; } else { const nz = R.zs.filter(z => z.hp > 0 && !isBoss(z) && z.x < W).length; j.nerv = Math.min(2.6, 1 + .05*nz); /* nervios: cada zombi en el campo acelera la barrita */ j.pos += j.dir*dt*.7*j.nerv; } if (j.pos > 1){ j.pos = 1; j.dir = -1; } if (j.pos < 0){ j.pos = 0; j.dir = 1; } }
  if (R.reload > 0){ R.reload -= dt * (R.sobreT > 0 ? 1 + .2*L('sobrecarga') : 1); if (R.reload <= 0){ R.reload = 0; R.mag = R.magNext || (R.wp.mag + L('tambor')); sfx.reloaded(); R.afterReload = true; R.bisN = [0,1,3][L('bis')]; if (L('recamara')) R.recamaraShot = true; if (R.ch.id === 'rober'){ R.charged = !!R.nextCharged; R.nextCharged = false; R.chargedWord = 0; if (R.charged) R.clean = 0; } } }
  // aparición de zombis
  if (R.mode === 'classic'){ if (R.codeShow && !R.paused && !R.gate && !R.loading){ R.codeShow = false; UI.progCode(); return; } if (R.queue.length){ R.spawnT -= dt; if (R.spawnT <= 0){ const pack = Math.min(R.queue.length, 2 + Math.floor(R.wave/6) + Math.floor(Math.random()*3)) /* grupos más grandes a medida que avanzan las oleadas */, py = rnd(R.lane[0], R.lane[1]); for (let k=0;k<pack;k++) R.zs.push(mkZombie(R.queue.shift(), W + 8 + k*7, clamp(py + rnd(-10,10), R.lane[0], R.lane[1]), R.wave)); R.spawnT = Math.max(.35, 1.6 - R.wave*.025) / DIFF[SAVE.opts.diff].spawn * LD().gap * rnd(.75,1.25); /* el próximo grupo sale enseguida, sin importar su tamaño */ } if (R.zs.filter(z => z.hp > 0).length < 3 + Math.floor(R.wave/5)) R.spawnT = Math.min(R.spawnT, .12); /* sin tiempo muerto: si quedan pocos en pantalla, entra el próximo grupo */ } bossTick(dt); }
  else { if (now - R.lastKey > .7) R.spin = Math.max(0, R.spin - dt*.5); R.spawnT -= dt; if (R.spawnT <= 0){ const ew = 1 + Math.floor(R.time/20), pool = ZOMBIES.filter(z => z.first <= ew && z.id !== 'pequeno' && z.id !== 'escupidor' && (!z.night || R.night)); const t = pool[Math.floor(R.srng()*pool.length)];
      R.zs.push(mkZombie(t.id, W + 8, R.lane[0] + R.srng()*(R.lane[1]-R.lane[0]), ew)); R.spawnT = Math.max(.22, 1.5 - R.time*.009) * (.6 + R.srng()*.8); } }
  // auras de especiales
  for (const z of R.zs){ z.herd = false; z.aura = false; }
  for (const s of R.zs){ if (s.hp <= 0) continue;
    if (s.id === 'pastor') for (const z of R.zs) if (z !== s && Math.hypot(z.x-s.x, z.y-s.y) < 40){ z.herd = true; z.y += (s.y - z.y)*.6*dt; }
    if (s.id === 'plaga') for (const z of R.zs) if (z !== s && Math.hypot(z.x-s.x, z.y-s.y) < 40) z.aura = true;
    if (s.id === 'griton'){ s.spec -= dt; // carga el grito (abre la boca, brilla amarilla) y grita: onda amarilla y los de alrededor se ponen rojos y corren más
      if (s.spec <= YELL_WIND && !s.yell){ s.yell = YELL_WIND; }
      if (s.yell > 0){ s.yell -= dt; if (s.yell <= 0){ s.yell = 0; s.spec = 5 + Math.random()*1.5; s.mouth = .45; tone(520, .12, 'square', .03); tone(380, .18, 'sawtooth', .025);
        R.fx.push({yell:true, x:s.x - 2, y:s.y - 10*s.sz, r:YELL_R, t:.75, l:.75});
        for (const z of R.zs) if (z !== s && z.hp > 0 && !isBoss(z) && Math.hypot(z.x - s.x, (z.y - s.y)*1.4) < YELL_R) z.buff = 4.5; } }
      if (s.mouth > 0) s.mouth -= dt; }
    if (s.id === 'curador' && (s.revN || 0) < 3){ s.spec -= dt; if (s.spec <= 0){ /* cada curador revive como mucho 3 cadáveres */ const c = R.corpses.find(c => c.id !== 'curador' && !BOSSES_ID[c.id] && Math.abs(c.x - s.x) < 8 && Math.abs(c.y - s.y) < 8); if (c) s.spec = {PRINCIPIANTE:1.5, INTERMEDIO:1, EXPERTO:.5}[SAVE.opts.diff] || 1; /* al pasar por encima de un cadáver lo revive (cada 1,5 / 1 / 0,5 s según la dificultad) */ if (c){ s.revN = (s.revN || 0) + 1; R.corpses.splice(R.corpses.indexOf(c),1); const z = mkZombie(c.id, c.x, c.y, R.wave||1); z.hp *= .5; R.zs.push(z); R.fx.push({ring:true, x:c.x, y:c.y-6, r:12, t:.5, l:.5, col:'#7affa0'}); } } }
    if (s.id === 'entrometido' && R.mode === 'classic' && s.x < W - 10){ s.spec -= dt; if (s.spec <= 0){ s.spec = 6; R.staticT = 1.2; const free = R.word.map((c,i) => i).filter(i => i > R.idx); if (free.length) R.stolen = pick(free); } }
  }
  // movimiento y ataque
  const wallX = R.wallX;
  for (const z of R.zs){ if (z.hp <= 0) continue; z.hit -= dt; if (z.air){ airTick(z, dt); continue; } if (isBoss(z) && z.torn > 0) z.torn -= dt; if (z.stun > 0){ z.stun -= dt; continue; } if (z.buff > 0) z.buff -= dt;
    z.burnAge = z.burn > 0 ? (z.burnAge || 0) + dt : Math.max(0, (z.burnAge || 0) - dt*.5);
    if (z.burn > 0){ z.burn -= dt*(R.syn && R.syn.fuego ? .77 : 1); z.burnT -= dt; if (z.burnT <= 0){ z.burnT = .5; damage(z, z.burnDps*.5*2*(SL('fuego') >= 5 ? 1.5 : SL('fuego') > 1 ? 1.25 : 1), isBoss(z) && z.boss.id === 'ciruja' ? 'molotov' : 'fuego'); } if (z.hp <= 0) continue; }
    if (z.slow > 0){ z.slow -= dt*(R.syn && R.syn.hielo ? .77 : 1); if (R.syn && R.syn.hielo > 1 && !z.synSl){ z.synSl = true; z.slowK = Math.max(.2, (z.slowK ?? .5)*.85); } if (z.slow <= 0){ z.slowK = .5; z.synSl = false; } } if (z.wireSlow > 0) z.wireSlow -= dt;
    let sp = z.spd * (z.buff > 0 ? 1.5 : 1) * (z.yell > 0 ? .35 : 1) * (z.aura ? 1.3 : 1) * (z.slow > 0 ? (z.slowK || .5) : 1);
    for (const tr of R.traps){ if (tr.kind === 'descarga' && tr.st === 'live' && Math.hypot(tr.x-z.x, tr.y-z.y) < 27.5) sp *= .4;
      if (tr.kind === 'alambre' && tr.st !== 'done' && Math.abs(z.x - tr.x) < 6 && Math.abs(z.y - tr.y) < tr.h/2){ z.wireT = (z.wireT||0) - dt; if (z.wireT <= 0){ z.wireT = .7; damage(z, 2, 'trap'); z.wireSlow = 1.2; if (--tr.bites <= 0) tr.st = 'done'; } } }
    if (z.wireSlow > 0) sp *= .45;
    if (z.pull && z.pull.hp > 0) z.y += (z.pull.y - z.y)*.8*dt;
    const rad = !isBoss(z) && R.traps.find(t => t.kind === 'senuelo' && t.st === 'live' && Math.hypot(t.x - z.x, t.y - z.y) < 160*PX);
    if (rad){ const d = Math.hypot(rad.x - z.x, rad.y - z.y); if (d > 8){ z.x += (rad.x - z.x)/d*sp*dt; z.y += (rad.y - z.y)/d*sp*dt; } continue; }
    if (z.id === 'escupidor' && z.x <= z.stopX){ z.x = Math.min(z.x, z.stopX); continue; } // plantado: escupe con el aviso rojo (shieldTick)
    if (isBoss(z) && z.boss.id === 'quimico' && z.x <= 330){ quimico(z, dt); continue; }
    if (isBoss(z) && z.boss.id === 'topadora' && (z.st !== 'walk' || (z.plates > 0 && z.x <= 300))) continue; // la Topadora maneja su propio movimiento (carga, embestida, vuelta)
    if (isBoss(z) && z.boss.id === 'sirena' && (z.x <= 360 || z.patrol)){ z.patrol = true; if (z.tx == null || Math.abs(z.x - z.tx) < 2){ let t; do t = rnd(R.wallX + 120, W - 60); while (Math.abs(t - z.x) < 35); z.tx = t; } z.x += Math.sign(z.tx - z.x)*Math.min(Math.abs(z.tx - z.x), z.spd*1.1*dt); continue; } // la Sirena va y viene en tramos
    if (isBoss(z) && z.boss.id === 'ciruja' && (z.x <= 330 || z.ang != null)){ if (z.ang == null){ z.ang = 0; z.cx = z.x - 34; z.cy = Math.min(z.y, R.lane[1] - 20); } z.ang += z.spd/40*dt; z.x = z.cx + Math.cos(z.ang)*34; z.y = z.cy + Math.sin(z.ang)*18; continue; } // el Ciruja da vueltas en círculo
    if (isBoss(z) && z.boss.id === 'fiscal' && z.st && z.st !== 'walk') continue;
    if (isBoss(z) && (z.boss.id === 'sirena' || z.boss.id === 'ciruja' || z.boss.id === 'fiscal') && z.x <= 300) continue;
    let blk = null;
    for (const tr of R.traps) if (tr.kind === 'sacos' && tr.st !== 'done' && Math.abs(z.y - tr.y) < tr.h/2 + 2){ const front = tr.x + 4 + 3*(isBoss(z) ? 3 : z.sz);
      if (breaker(z)){ if (z.x > tr.x - 6 && z.x < front + 2){ sp *= .35; tr.hp -= z.dmg*.25*dt; tr.touch = now; } } else if (z.x >= front - 1 && z.x - sp*dt <= front) blk = {tr, front}; }
    if (blk){ z.x = blk.front; z.atk -= dt; if (z.atk <= 0){ z.atk = 1; blk.tr.hp -= z.dmg*(z.aura ? 1.3 : 1); blk.tr.touch = now; burst(blk.tr.x + 3, z.y - 6, '#c8a66a', 3, 30, .3); } continue; }
    const stop = wallX + 5 + 4*(isBoss(z) ? 3 : z.sz);
    if (R.map && R.map.blockers) for (const bk of R.map.blockers){ const ah = z.x - bk.x, dy = z.y - bk.y; if (ah > -bk.w - 2 && ah < bk.w + 26 && Math.abs(dy) < bk.h + 4){ const dir = dy >= 0 ? 1 : -1; z.y += dir*Math.max(sp, 14)*1.6*dt; if (Math.abs(z.y - bk.y) < bk.h && Math.abs(ah) < bk.w) z.y = bk.y + dir*bk.h; z.y = clamp(z.y, R.lane[0], R.lane[1]); } } /* objetos que no se pisan (columnas del subte): los rodean */
    if (z.x > stop){ z.x -= sp*dt; continue; }
    if (z.id === 'cuarentena'){ z.hp = 0; R.quarBoom = true; explode(z.x, z.y-6, 12, 5, true); R.quarBoom = false; R.zs.splice(R.zs.indexOf(z),1); continue; }
    z.atk -= dt; if (z.atk <= 0){ z.atk = 1; const dmg = z.dmg * (z.aura ? 1.3 : 1); if (R.syn && R.syn.bombero > 1 && R.mode === 'classic'){ damage(z, 3, 'puas'); burst(z.x - 4, z.y - 8, '#e8a040', 2, 20, .2); } if (R.mode === 'classic') hitWall(dmg); else R.wire -= Math.max(.4, dmg*.35); /* sin fin: cada zombi pegado a la alambrada la va venciendo */ burst(wallX + 4, z.y - 8, '#a07850', 3, 30, .3); R.hurt = .15; }
  }
  R.zs = R.zs.filter(z => z.hp > 0);
  // balas
  for (const b of R.bullets){ for (let s=0;s<2;s++){ b.x += b.vx*dt/2; b.y += b.vy*dt/2;
      for (const z of R.zs){ if (z.hp <= 0 || b.hit.has(z) || b.pierce <= 0) continue; const bx = zBox(z), hx = isBoss(z) ? bx.w*.35 : 3.5*z.sz, cy = z.y - bx.h*.45;
        if (Math.abs(b.x - z.x) < hx && Math.abs(b.y - cy) < bx.h*.5){ b.hit.add(z);
          let d = b.dmg; if (R.ch.id === 'bombero' && b.kind === 'perdigon'){ const dist = Math.hypot(z.x - b.x0, 0); const bj = L('bocajarro'), near = bj ? (W - b.x0)*[0, .35, .5][bj] : 90; d *= dist < near ? 1.5*[1, 1.25, 1.5][bj] : dist < near + 70 ? 1.2 : 1; }
          const head = Math.random() < headChance(); if (head){ d *= (2 + .2*L('enfocado') + .15*PL('verdugo'))*(SL('prec') > 1 ? 1.25 : 1); if (SL('prec') >= 3) z.markT = now + 3; if (SL('prec') >= 4 && !isBoss(z) && z.hp - d < z.max*.25) d = Math.max(d, z.hp + 1); } d *= targetMul(z, b); z.lastHead = head;
          if (b.fire) ignite(z, 3, 1.5);
          if (b.player && !b.noTrig && L('rebote') && !b.bounced && Math.random() < .15*L('rebote')){ const nx = R.zs.filter(q => q.hp > 0 && q !== z && !b.hit.has(q)).sort((a,c) => Math.hypot(a.x-z.x,a.y-z.y) - Math.hypot(c.x-z.x,c.y-z.y))[0]; if (nx){ const an = Math.atan2(nx.y - 8 - b.y, nx.x - b.x); R.bullets.push({...b, dmg:b.dmg*[0, .5, .75, 1][L('rebote')], x:b.x, y:b.y, vx:Math.cos(an)*480, vy:Math.sin(an)*480, hit:new Set([z]), pierce:1, bounced:true, trail:[]}); /* REBOTE: 50% / 75% / 100% del daño según el nivel */ R.fx.push({spark:true, x:b.x, y:b.y, t:.18, l:.18, col:'#fff2b0'}); R.fx.push({ricochet:true, x:b.x, y:b.y, a1:Math.atan2(b.vy, b.vx), a2:an, t:.3, l:.3}); } }
          DSRC = b.tur ? 'torretas' : b.ally ? 'cartas' : b.player ? 'arma' : null; const res = damage(z, d, b.kind); DSRC = null; if (head && res !== 'blocked') burst(z.x, z.y - bx.h*.85, '#ff6060', 3, 30, .2);
          if (b.splash){ for (const q of R.zs) if (q !== z && Math.hypot(q.x - z.x, q.y - z.y) < b.splash.r + 6) damage(q, b.splash.dmg, 'splash'); R.fx.push({ring:true, x:z.x, y:z.y-6, r:b.splash.r+6, t:.15, l:.15, col:C.amber}); }
          if (b.slow && res !== 'blocked') z.slow = b.slow;
          if (b.push && res !== 'blocked' && canPush(z)){ shove(z, b.push); burst(z.x - 3, z.y - 8, '#bfe8ff', 2, 20, .2); }
          if (res === 'blocked') b.pierce = 0; else { if (!(R.syn && R.syn.doc > 1 && SPECIALS.includes(z.id))) b.pierce--; if (b.half && !(R.ch.id === 'doc' && L('autopsia'))) b.dmg *= .5; } } } }
    if (b.x > W + 10 || b.x < -10 || b.y < -10 || b.y > H) b.pierce = 0; }
  R.bullets = R.bullets.filter(b => b.pierce > 0);
  // proyectiles (cohete, granada, ácido)
  for (const p of R.projs){ p.t += dt; if (p.t < 0) continue; const dur = p.kind === 'acido' ? .7 : p.kind === 'cohete' || p.kind === 'misil' ? .6 : .45, k = Math.min(1, p.t/dur); p.lx = p.cx; p.ly = p.cy; p.cx = p.x + (p.tx-p.x)*k; if (p.kind === 'misil' && p.tgt && p.tgt.hp > 0){ p.tx = p.tgt.x; p.ty = p.tgt.y - 6; } p.cy = p.y + (p.ty-p.y)*k - Math.sin(k*Math.PI)*(p.kind === 'cohete' || p.kind === 'misil' ? 6 : 24);
    if ((p.kind === 'cohete' || p.kind === 'misil') && p.lx != null) R.fx.push({smoke:true, x:p.lx, y:p.ly, vx:rnd(-4,4), vy:-6, r:p.kind === 'cohete' ? 2.2 : 1.4, t:.55, l:.55}); if (k >= 1){ p.done = true;
      if (p.kind === 'cohete') explode(p.tx, p.ty, 30, (p.extra ? 18 : 30)*R.pk.pow, false);
      if (p.kind === 'misil'){ const t = p.tgt && p.tgt.hp > 0 ? p.tgt : null; if (p.boom) explode(p.tx, p.ty, 12, R.wp.dmg*1.5, false); else if (t) damage(t, Math.max(2, R.wp.dmg*2), 'boom'); burst(p.tx, p.ty, '#ffd27a', 6, 40, .3); }
      if (p.kind === 'granada'){ const gk = (p.small ? .48 : 1)*(p.half ? .5 : 1), gst = (p.small ? 1.2 : (L('racimo') ? 3.125 : 2.5)*R.pk.pow)*(R.syn && R.syn.guerrillero && R.ch.id === 'guerrillero' ? 1.3 : 1); for (const q of R.zs) if (Math.hypot(q.x-p.tx, q.y-p.ty) < 24*(p.small ? .8 : 1)){ q.stun = Math.max(q.stun, gst); damage(q, 4*R.pk.pow*gk, 'boom'); }
        if (L('percutor') && R.ch.id === 'guerrillero' && !p.small && !p.half) R.projs.push({kind:'granada', half:true, x:p.tx, y:p.ty - 2, tx:p.tx + rnd(-6, 6), ty:p.ty + rnd(-4, 4), t:-.35}); R.fx.push({stunfx:true, x:p.tx, y:p.ty - 4, r:32*(p.small ? .7 : 1)*(p.half ? .7 : 1), t:.95, l:.95, seed:Math.floor(Math.random()*9999)}); sfx.boom(); tone(1400, .18, 'square', .02, .3); }
      if (p.kind === 'acido'){ hitWall(6); burst(p.tx, p.ty, '#9ad13a', 8, 40, .4); } } }
  R.projs = R.projs.filter(p => !p.done);
  // trampas
  for (const tr of R.traps) trapTick(tr, dt);
  shieldTick(dt);
  for (const tr of R.traps) if (tr.kind === 'sacos' && tr.hp <= 0 && tr.st !== 'done'){ tr.st = 'done'; burst(tr.x, tr.y, '#c8a66a', 16, 60, .6); }
  R.traps = R.traps.filter(t => t.st !== 'done');
  R.inv = R.inv.map(e => e && (e.n > 0 || (e.id === 'barril' && R.traps.some(t => t.kind === 'barril'))) ? e : null);
  if (R.adren > 0) R.adren -= dt;
  if (R.alambre > 0) R.alambre -= dt; if (R.senuelo){ R.senuelo.t -= dt; if (R.senuelo.t <= 0) R.senuelo = null; }
  // torretas
  for (const t of R.turrets){ const s = t.s, rg = s.range || s.foot || [140, 72], f = {x:t.x - rg[0]/2, y:t.y - 4 - rg[1]/2, w:rg[0], h:rg[1]}, M = 18; /* alcance: el de antes de achicar el cuadrante, y un poquito más */
    const inZone = R.zs.filter(z => z.hp > 0 && z.x >= t.x && z.x <= f.x + f.w + M && z.y >= f.y - M*.6 && z.y <= f.y + f.h + M*.6).sort((a,b) => Math.hypot(a.x-t.x,a.y-t.y) - Math.hypot(b.x-t.x,b.y-t.y));
    const z = inZone[0]; if (z) t.aim = Math.atan2(z.y - 6 - (t.y - 7), z.x - t.x);
    if (t.id === 't_fuego'){ t.flame = false; t.heat = clamp((t.heat || 0) + (z && t.fuel > 0 && Math.hypot(z.x - t.x, z.y - t.y) <= s.reach*PX ? dt*.2 : -dt*.25), 0, 1); /* el caño se calienta mientras escupe fuego */ if (z && t.fuel > 0 && Math.hypot(z.x - t.x, z.y - t.y) <= s.reach*PX){ t.fuel -= dt; t.flame = z; t.tick -= dt;
        if (t.tick <= 0){ t.tick = .2; for (const q of inZone) if (Math.hypot(q.x - t.x, q.y - t.y) <= s.reach*PX && Math.abs(Math.atan2(q.y - t.y, q.x - t.x) - t.aim) < .35){ damage(q, 1, 'fuego'); q.burn = Math.max(q.burn, 3); q.burnDps = 1.25; } } }
      if (t.fuel <= 0) t.empty = true; continue; }
    t.cd -= dt; if (!z || t.cd > 0 || t.ammo <= 0){ if (t.ammo <= 0) t.empty = true; continue; } t.cd = s.every / (R.pk ? R.pk.turret : 1); t.cdMax = t.cd; t.ammo--; t.shot = now;
    if (t.id === 't_tormenta'){ const hit = [z]; damage(z, s.dmg, 'volt'); let prev = z; for (let i=0;i<s.chain;i++){ const nx = R.zs.filter(q => q.hp > 0 && !hit.includes(q) && Math.hypot(q.x-prev.x, q.y-prev.y) < 45).sort((a,b) => Math.hypot(a.x-prev.x,a.y-prev.y) - Math.hypot(b.x-prev.x,b.y-prev.y))[0]; if (!nx) break; hit.push(nx); damage(nx, s.chainDmg, 'volt'); prev = nx; }
      for (let i=0;i<hit.length;i++){ const a = i ? hit[i-1] : {x:t.x + 5, y:t.y - 1}; R.fx.push({line:true, x:a.x, y:a.y - (i ? 6 : 6), x2:hit[i].x, y2:hit[i].y - 6, t:.15, l:.15, col:'#9ad8ff'}); } sfx.zap(); continue; }
    const a = t.aim, sp = 480; R.bullets.push({x:t.x + Math.cos(a)*6, y:t.y - 7 + Math.sin(a)*6, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp, dmg:s.dmg, pierce:1, hit:new Set(), x0:t.x, kind:'bala', slow:s.slow, ice:!!s.slow, tur:true}); tone(s.slow ? 900 : 300, .03, 'square', .012); }
  R.turrets = R.turrets.filter(t => !t.empty);
  cardsTick(dt);
  // muertes animadas
  for (const d of R.dying){ d.t += dt; if (d.t >= DIE_T){ stampDeath(d); d.done = true; } } R.dying = R.dying.filter(d => !d.done);
  if (R.flashT > 0) R.flashT -= dt;
  for (const p of R.fx){ p.t -= dt; if (p.vx != null){ if (p.grav) p.vy += 220*dt; p.x += p.vx*dt; p.y += p.vy*dt; if (p.g){ p.vy += p.g*dt; if (p.y >= p.gy){ p.y = p.gy; p.vx *= .5; p.vy = 0; if (!p.landed){ p.landed = true; floorX.fillStyle = p.col; floorX.globalAlpha = .55; floorX.fillRect(Math.round(p.x), Math.round(p.y), p.s, Math.max(1, p.s-1)); floorX.globalAlpha = 1; } } } } if (p.text) p.y -= 14*dt; } R.fx = R.fx.filter(p => p.t > 0);
  // fin de oleada / partida
  if (R.mode === 'classic'){
    waveWatchdog(dt);
    if (!R.queue.length && !R.zs.length){ R.debugBoss = false; /* también después de traer un jefe con DIEGOTE: se sigue a la oleada siguiente */ if (R.cleared === 0) (R.coins || []).forEach((c, i) => c.fly = -Math.min(.15, i*.012)); R.cleared += dt; if (R.cleared > .5){ R.cleared = -99; for (const c of (R.coins || [])) R.pesos += c.v; R.coins = []; UI.waveCleared(); } }
    for (const c of (R.coins || [])) if (c.fly != null){ c.fly += dt; if (c.fly >= .3 && !c.got){ c.got = true; R.pesos += c.v; c.v = 0; if (Math.random() < .5) tone(1400 + Math.random()*300, .03, 'square', .012); } }
    if (R.coins && R.coins.some(c => c.got)) R.coins = R.coins.filter(c => !c.got);
    if (R.wall.hp <= 0 && L('rescate') && !R.rescUsed){ R.rescUsed = true; R.wall.hp = R.wall.max*.5; fxText(R.wallX + 30, R.lane[0] + 10, tr('¡RESCATE!','RESCUE!'), C.green); R.fx.push({ring:true, x:R.wallX, y:(R.lane[0]+R.lane[1])/2, r:90, t:.6, l:.6, col:C.green}); sfx.coin(); }
    if (R.wall.hp <= 0 && R.protoSave){ R.protoSave = false; R.wall.hp = R.wall.max*.25; fxText(R.wallX + 30, R.lane[0] + 10, tr('¡PROTOTIPO!','PROTOTYPE!'), C.gold); }
    if (R.wall.hp <= 0){ R.wall.hp = 0; endRun(false); }
  } else { for (const z of R.zs) if (z.x < R.wallX + 6){ z.hp = 0; R.wire -= 6; sfx.hit(); burst(R.wallX + 4, z.y - 6, '#a07850', 6, 40, .3); } R.zs = R.zs.filter(z => z.hp > 0); if (R.wire <= 0) endRun(false); }
}
const breaker = z => isBoss(z) || ['tanque','escudo','plaga'].includes(z.id);
const near = (tr, r) => R.zs.some(z => z.hp > 0 && Math.hypot(z.x - tr.x, z.y - tr.y) < r);
function burnZone(x, y, r, dmg){ for (const z of R.zs) if (z.hp > 0 && Math.hypot(z.x - x, z.y - y) < r){ damage(z, dmg, 'fuego'); z.burn = Math.max(z.burn, 2); z.burnDps = z.burnDps || 1; } }
function trapTick(tr, dt){ const k = tr.kind;
  if (k === 'mina'){ if (tr.st === 'armed' && near(tr, 7)){ tr.st = 'fuse'; tr.t = 1.8; tone(1500,.03,'square',.02); } else if (tr.st === 'fuse' && (tr.t -= dt) <= 0){ explode(tr.x, tr.y, 195*PX*R.pk.trap, 14, false); tr.st = 'done'; } }
  else if (k === 'molotov'){ if (tr.st === 'armed' && near(tr, 7)){ tr.st = 'fuse'; tr.t = .9; } else if (tr.st === 'fuse' && (tr.t -= dt) <= 0){ tr.st = 'live'; tr.t = 8; tr.tick = 0; tr.r = 120*PX*R.pk.trap; }
    else if (tr.st === 'live'){ tr.t -= dt; if ((tr.tick -= dt) <= 0){ tr.tick = .5; burnZone(tr.x, tr.y, tr.r, 4); } if (tr.t <= 0) tr.st = 'done'; } }
  else if (k === 'cadaver'){ if ((tr.delay -= dt) <= 0 && near(tr, 8)){ explode(tr.x, tr.y - 3, 16, 4 + 2*L('cadaver'), false); tr.st = 'done'; } }
  else if (k === 'fuego'){ tr.t -= dt; if ((tr.tick -= dt) <= 0){ tr.tick = .5; burnZone(tr.x, tr.y, tr.r, tr.dmg || 2); } if (tr.t <= 0) tr.st = 'done'; }
  else if (k === 'descarga'){ if (tr.st === 'armed' && near(tr, 7)){ tr.st = 'live'; tr.t = 6; tr.tick = 0; for (const z of R.zs) if (!isBoss(z) && Math.hypot(z.x-tr.x, z.y-tr.y) < 27.5*R.pk.trap) z.stun = Math.max(z.stun, 2.5); sfx.zap(); }
    else if (tr.st === 'live'){ tr.t -= dt; if ((tr.tick -= dt) <= 0){ tr.tick = .6; for (const z of R.zs) if (Math.hypot(z.x-tr.x, z.y-tr.y) < 27.5*R.pk.trap) damage(z, 3, 'trap'); } if (tr.t <= 0) tr.st = 'done'; } }
  else if (k === 'senuelo'){ if (tr.st === 'armed'){ tr.st = 'live'; tr.t = 6; } else if ((tr.t -= dt) <= 0){ tr.st = 'done'; burst(tr.x, tr.y - 4, '#5a5a5a', 10, 40, .4); } }
  else if (k === 'barril'){ if (tr.boom != null && (tr.boom -= dt) <= 0) blowBarrel(tr); }
  else if (k === 'granada' || k === 'botella'){ if ((tr.t -= dt) <= 0){ tr.st = 'done';
    if (k === 'granada'){ for (const z of R.zs) if (z.hp > 0 && Math.hypot(z.x - tr.x, z.y - tr.y) < 50){ damage(z, 2, 'boom'); if (!isBoss(z)) z.stun = Math.max(z.stun, 4.5); } R.fx.push({ring:true, x:tr.x, y:tr.y, r:50, t:.5, l:.5, col:'#bff0ff'}); burst(tr.x, tr.y, '#dcdcdc', 14, 70, .5); tone(160,.15,'sawtooth',.04,.3); }
    else R.traps.push({kind:'fuego', x:tr.x, y:tr.y, st:'live', t:16, tick:0, r:150*PX}); } } }
function blowBarrel(tr){ if (tr.st === 'done') return; tr.st = 'done'; const r = 165*PX; explode(tr.x, tr.y, r, 26, false);
  for (const o of R.traps) if (o.kind === 'barril' && o.st !== 'done' && o.boom == null && Math.hypot(o.x - tr.x, o.y - tr.y) < r) o.boom = .12; }
function detonateNearest(){ const bs = R.traps.filter(t => t.kind === 'barril' && t.st !== 'done' && t.boom == null).sort((a,b) => Math.hypot(a.x-R.px, a.y-R.py) - Math.hypot(b.x-R.px, b.y-R.py));
  if (!bs.length){ sfx.bad(); return false; } blowBarrel(bs[0]); return true; }
function knots(n, r){ const alive = R.zs.filter(z => z.hp > 0), out = [];
  for (let i=0;i<n;i++){ let best = null, bc = -1; for (const z of alive){ if (out.some(o => Math.hypot(o.x - z.x, o.y - z.y) < r)) continue; const c = alive.filter(q => Math.hypot(q.x - z.x, q.y - z.y) < r).length; if (c > bc){ bc = c; best = z; } }
    if (!best) best = alive[i % Math.max(1, alive.length)]; if (best) out.push({x:best.x, y:best.y}); } return out; }
const NUKE_WAIT = 10;
const nukeLeft = () => Math.max(0, NUKE_WAIT - (now - (R.waveT0 ?? -99)));
// bomba atómica: destello, onda y todos los zombis (no los jefes) mueren; la cola de la oleada se vacía
const NUKE_R = 420*PX, COMMON = ['caminante','bombero','corredor','pequeno'];
// bomba nuclear táctica: cae sobre el grupo más denso; borra a los comunes en 420 px, destripa a pesados y especiales, 40 a un jefe atrapado y deja el suelo ardiendo
// tirar la bomba: cae en el medio del campo (sobre el grupo más denso) y recién al tocar el piso explota
function nuke(){ const k = knots(1, NUKE_R*.5)[0], cx = clamp(k ? k.x : (R.wallX + W)/2, R.wallX + 70, W - 60), cy = clamp(k ? k.y : (R.lane[0] + R.lane[1])/2, R.lane[0] + 10, R.lane[1] - 10), V = 96;
  R.fx.push({nuke:true, x:cx, y:cy - V*.5, v:V, t:NUKE_FALL + NUKE_LEN, l:NUKE_FALL + NUKE_LEN, seed:Math.floor(Math.random()*99999)}); tone(900, .9, 'sine', .03, .25); /* silbido de caída */
  R.nukeT = {t:NUKE_FALL, x:cx, y:cy}; return 1; }
function nukeTick(dt){ const q = R.nukeT; if (!q) return; q.t -= dt; if (q.t > 0) return; R.nukeT = null; nukeBoom(q.x, q.y); }
function nukeBoom(cx, cy){ let n = 0;
  R.shake = 1.2; sfx.boom(); setTimeout(() => sfx.boom(), 180); setTimeout(() => sfx.boom(), 420);
  for (const z of R.zs){ if (z.hp <= 0 || Math.hypot(z.x - cx, z.y - cy) > NUKE_R) continue;
    if (isBoss(z)){ damage(z, 40, 'boom'); fxText(z.x, z.y - 80, '-40', C.red); continue; }
    n++; if (COMMON.includes(z.id)){ z.hp = 0; kill(z); } else { z.shield = 0; z.drop = null; damage(z, z.max*.85 + 10, 'boom'); if (z.hp > 0){ z.stun = Math.max(z.stun || 0, 2.5); ignite(z, 6, 2); } } } /* destripa: casi toda la vida, sin escudo, aturdido y prendido */
  R.traps.push({kind:'fuego', x:cx, y:cy, st:'live', t:10, tick:0, r:NUKE_R*.55, dmg:3}); // el suelo queda ardiendo
  return n; }
function throwItem(id){ if (!R.zs.some(z => z.hp > 0) && !(id === 'atomica' && R.queue.length)) return false;
  if (id === 'granadas' || id === 'molotovs') knots(3, id === 'granadas' ? 50 : 37.5).forEach((p, i) => R.traps.push({kind:id === 'granadas' ? 'granada' : 'botella', x:p.x, y:p.y, st:'fly', t:.45 + i*.12, l:.45 + i*.12}));
  if (id === 'adrenalina'){ R.adren = 40*R.pk.cons; fxText(R.px, R.py - 26, '¡ADRENALINA!', C.amber); }
  if (id === 'senuelo'){ const z = target(); R.senuelo = {y: z ? z.y : (R.lane[0]+R.lane[1])/2, t:8}; }
  sfx.pick(); return true; }
// ---------- escudos: TAB para elegir al de escudo y acertar la letra que cae ----------
const SH_LET = 'ABCDEFGIJKLNOPRSTUVXYZ', SH_FALL = 2.4, SH_WIN = .3; // tiempo de caída y franja final en la que vale
function newDrop(z){ let ch = SH_LET[Math.floor(Math.random()*SH_LET.length)];
  if (z.shield > 0){ const sh = R.zs.filter(q => q !== z && q.hp > 0 && q.shield > 0 && q.x <= W - 14), n = sh.length + 1, used = sh.filter(q => q.drop && q.drop.st === 'fall').map(q => q.drop.ch); /* 4 o más con escudo: más chance de repetir letra (sube con cada uno) */
    if (n >= 4 && used.length && Math.random() < Math.min(.85, .25 + .12*(n - 4))) ch = used[Math.floor(Math.random()*used.length)]; }
  z.drop = {ch, t:0, st:'fall', wait:0}; }
const isSpit = z => z.id === 'escupidor' && z.hp > 0 && z.x <= z.stopX + .5 && !(z.stun > 0);
const JAM_LT = 'ABCDEFGHIJKLMNOPRSTUVZ'; function jamMiss(j){ let k; do { k = JAM_LT[Math.floor(Math.random()*JAM_LT.length)]; } while (k === j.key); j.key = k; j.a = rnd(.05, 1 - j.w - .05); j.miss = .2; } // errar: cambia la letra y la zona dorada se mueve
function shieldTick(dt){ for (const z of R.zs){ if (!(z.shield > 0 || isSpit(z)) || z.hp <= 0 || z.x > W - 14) continue; if (!z.drop) newDrop(z); const d = z.drop;
    if (d.st === 'fall'){ d.t += dt; if (d.t > SH_FALL + .12){ d.st = 'miss'; d.wait = .7; if (R.shMode) sfx.bad(); if (z.id === 'escupidor'){ R.projs.push({kind:'acido', x:z.x - 6, y:z.y - 10, tx:R.wallX + 4, ty:z.y - 10, t:0}); z.spat = .3; } } } /* no le acertaste: escupe ácido a la barricada */
    else if (d.st === 'miss'){ if ((d.wait -= dt) <= 0) newDrop(z); } }
  if (R.shMode && !shList().length) R.shMode = false; }
// TAB activa el modo escudo (sin elegir objetivo): la letra rompe al escudo cuyo cuadro la muestra; al romper uno se vuelve solo a las palabras
const shList = () => R.zs.filter(z => z.hp > 0 && (z.shield > 0 || isSpit(z)) && z.x < W - 14);
function shieldTab(){ if (R.shMode){ R.shMode = false; sfx.pick(); return; } if (!shList().length){ sfx.bad(); return; } R.shMode = true; sfx.pick(); }
function typeShield(n){ const live = shList().filter(q => q.drop && q.drop.st === 'fall'), inW = q => q.drop.t >= SH_FALL*(1 - SH_WIN) && q.drop.t <= SH_FALL + .12;
  const hits = live.filter(q => q.drop.ch === n && inW(q)), b = R.boss, bd = b && b.boss.id === 'topadora' && b.drop && b.drop.st === 'fall' && b.drop.ch === n ? b.drop : null; const z = hits[0];
  if (bd) breakPlate(b, bd.pi); /* si la placa de la Topadora trae la misma letra, cae junto con los escudos */
  if (!z && bd){ R.shMode = false; return; }
  if (!z){ for (const q of live) if (inW(q) || q.drop.ch === n){ q.drop.st = 'miss'; q.drop.wait = .7; } R.combo = 0; sfx.bad(); return; }
  for (const z of hits.filter(q => q.id === 'escupidor')){ z.drop = null; burst(z.x, z.y - 10, '#a8e04a', 12, 60, .5); fxText(z.x, z.y - 30, tr('¡ESCUPIDOR ABATIDO!','SPITTER DOWN!'), C.red); R.score += 30; SAVE.spitKills = (SAVE.spitKills||0) + 1; z.hp = 0; kill(z); } /* el Escupidor muere en el acto */
  for (const z of hits.filter(q => q.id !== 'escupidor')){ z.shield = 0; z.drop = null; SAVE.shieldsBroken = (SAVE.shieldsBroken||0) + 1; burst(z.x - 6*z.sz, z.y - 10*z.sz, '#cfd6de', 14, 70, .5); fxText(z.x, z.y - 34*z.sz, hits.filter(q => q.id !== 'escupidor').length > 1 ? tr('¡DOBLE ESCUDO!','DOUBLE SHIELD!') : tr('¡ESCUDO ROTO!','SHIELD DOWN!'), C.teal); R.score += 25; } /* si dos escudos traen la misma letra a la vez, una tecla rompe los dos */
  R.shMode = false; sfx.unjam(); if (hits.length > 1) R.score += 25*hits.length;
}
function hitWall(d){ if (R.syn && R.syn.bombero && R.ch.id === 'bombero') d *= .85; if (R.placa){ R.placa = false; d *= .5; fxText(R.wallX + 10, R.lane[0] + 2, tr('PLACA','PLATE'), '#c8d0d8'); } R.wall.hp -= d * (R.blindaje ? .8 : 1); R.wall.touch = now; if (d > 0) R.wallHitT = now; if (L('alerta') && now - (R.alertT||-9) >= 8){ R.alertT = now; R.charge = Math.min(1, R.charge + .1); }
  if (R.sirena && R.wall.hp < R.wall.max*.25){ R.sirena = false; for (const z of R.zs) if (!isBoss(z)) z.stun = Math.max(z.stun, 3); R.fx.push({ring:true, x:R.wallX, y:(R.lane[0]+R.lane[1])/2, r:140, t:.6, l:.6, col:C.red}); fxText(R.wallX + 40, R.lane[0] + 10, '¡SIRENA!', C.red); sfx.alarm(); } }
const BOSSES_ID = Object.fromEntries(Object.values(BOSSES).map(b => [b.id, 1]));
// cada charco evaporado le devuelve el ácido al Químico: 2% de su vida en 3,5 s y manchas verdes que se van con el daño
function acidOn(b){ const sp = []; for (let i = 0; i < 5; i++) sp.push({u:rnd(.32, .7), v:rnd(.16, .76), r:rnd(1.6, 3.2), d:Math.random() < .7 ? rnd(4, 11) : 0, s:Math.floor(Math.random()*9999)}); (b.acid = b.acid || []).push({t:3.5, max:3.5, dmg:b.max*.02, sp}); fxText(b.x, b.y - 104, tr('¡ÁCIDO DE VUELTA!','ACID BACKFIRE!'), C.green); for (let i = 0; i < 10; i++) R.fx.push({x:b.x + rnd(-10, 10), y:b.y - rnd(20, 70), vx:rnd(-30, 30), vy:rnd(-40, 0), g:120, gy:b.y, s:2, col:pick(['#8af07a','#5ac04a','#b8f8a0']), t:.6, l:.6}); }
function acidTick(b, dt){ if (!b.acid || !b.acid.length) return; for (const a of b.acid){ const st = Math.min(dt, a.t); a.t -= dt; if (st > 0) damage(b, a.dmg*st/a.max, 'acid'); } b.acid = b.acid.filter(a => a.t > 0); if (Math.random() < dt*6) R.fx.push({x:b.x + rnd(-8, 8), y:b.y - rnd(15, 70), vx:0, vy:-12, s:1, col:'#a8f090', t:.5, l:.5}); }
function quimico(b, dt){ // el chorro avanza hacia el muro; cada palabra lo empuja atrás
  acidTick(b, dt);
  if (b.pause > 0){ b.pause -= dt; if (b.pause <= 0) fxText(b.x, b.y - 96, tr('¡VUELVE MÁS FUERTE!','BACK STRONGER!'), C.green); if (b.puddles.length) hitWall(.8*b.puddles.length*dt); return; }
  b.first = !b.hits; b.stream = Math.min(1, b.stream + dt/(b.hits ? 7.5 : 1.6)); if (R._lastWords !== R.words){ if (b.hits) b.stream = Math.max(0, b.stream - .1*(R.words - (R._lastWords||R.words))); R._lastWords = R.words; }
  if (R._lastOk !== R.ok){ if (b.hits) b.stream = Math.max(0, b.stream - .012*Math.max(0, R.ok - (R._lastOk ?? R.ok))); R._lastOk = R.ok; } /* el primer chorro sale disparado y siempre llega; después cada letra y cada palabra lo frenan */
  let firstJet = false; if (b.stream >= 1){ b.stream = 0; firstJet = !b.hits; b.hits = (b.hits || 0) + 1; hitWall(b.boss.dmg*(1 + .35*(b.cycle || 0))); if (firstJet) R.wall.hp = Math.max(1, R.wall.hp); /* el primer chorro siempre pega, pero nunca te mata: te deja como mínimo en 1 */ sfx.hit(); if (b.hits % 2 === 0){ b.pause = 4; b.cycle = (b.cycle || 0) + 1; fxText(b.x, b.y - 110, tr('RECARGANDO EL TANQUE…','REFILLING THE TANK…'), C.grey); } const L = 'ASDFGHJKL'; for (let i=0;i<3;i++) b.puddles.push({x:R.wallX + 20 + rnd(0,90), y:rnd(R.lane[0], R.lane[1]), key:L[Math.floor(Math.random()*L.length)]}); R.prompt = {kind:'charcos', t:99, max:99}; fxText(b.x, b.y-50, 'OLEADA CORROSIVA', C.green); }
  if (b.puddles.length){ hitWall(.8*b.puddles.length*dt); } if (firstJet) R.wall.hp = Math.max(1, R.wall.hp); }
function endRun(win){ if (R.over) return; R.over = true; R.win = win; if (R.mode === 'classic' && R.opt && R.opt.pas && Object.keys(R.opt.pas).length && Object.keys(SAVE.startCards || {}).length){ R.usedCards = Object.keys(SAVE.startCards); SAVE.startCards = {}; SAVE.cardOrder = []; } /* las cartas compradas en el mercado se gastan al terminar una partida de Clásico */ waveSnap(R.mode === 'classic' ? R.wave : Math.round(R.time)); if (!win) sfx.defeat(); else if (!R.vicPlayed) sfx.victory(); const gain = Math.floor(R.earned/2); SAVE.wallet += gain; R.gain = gain; SAVE.runs++; if (R.mode === 'classic'){ if (R.wave > SAVE.bestWave || R.score > (SAVE.bestScore||0)) SAVE.newRecords = (SAVE.newRecords||0) + 1; SAVE.last = {win:!!win, wave:R.wave}; } SAVE.bestScore = Math.max(SAVE.bestScore||0, R.score); if (win) SAVE.wins = (SAVE.wins||0) + 1; SAVE.peakWpm = Math.max(SAVE.peakWpm, R.peak);
  if (R.mode === 'classic') SAVE.bestWave = Math.max(SAVE.bestWave, R.wave);
  if (R.mode === 'classic'){ const s0 = (R.opt && R.opt.start) || 1, done = win ? R.wave : R.wave - 1; let xp = Math.max(0, done - s0 + 1); for (let w = s0; w <= done; w++) if (BOSSES[w]) xp += 5; R.lvBefore = xpLevel(); SAVE.xp = (SAVE.xp || 0) + xp; R.xpGain = xp; R.lvAfter = xpLevel(); }
  if ((R.mode === 'endless' || R.mode === 'daily') && !R.practice){ const xp = Math.floor(R.time/80); R.lvBefore = xpLevel(); SAVE.xp = (SAVE.xp || 0) + xp; R.xpGain = xp; R.lvAfter = xpLevel(); } /* Infinito, Diario y Semanal dan experiencia a la mitad del ritmo del Clásico (1 cada 80 s) */
  if (R.mode === 'classic' && R.opt && R.opt.weekly){ const k = weekKey(), wv = win ? R.wave : R.wave - 1; SAVE.weekly = SAVE.weekly || {}; R.newBest = wv > (SAVE.weekly[k] || 0); SAVE.weekly[k] = Math.max(SAVE.weekly[k] || 0, wv); }
  if (R.mode === 'endless'){ R.newBest = R.time > SAVE.endlessBest; SAVE.endlessBest = Math.max(SAVE.endlessBest, R.time); }
  if (R.mode === 'daily'){ const d = today(); R.newBest = R.time > (SAVE.daily[d]||0); SAVE.daily[d] = Math.max(SAVE.daily[d]||0, R.time); }
  try { mergeKeyStats(); if (R.time >= 120) saveHist(win); } catch(e){} missionRun(win); persist(); UI.results(); }
// DIEGOTE: pesos y billetes infinitos (dentro y fuera de la partida)
setInterval(() => { if (!SAVE.diegote) return; if ((SAVE.wallet || 0) < 9999999) SAVE.wallet = 9999999; if ((SAVE.billetes || 0) < 9999) SAVE.billetes = 9999; if (R && R.pesos < 999999) R.pesos = 999999; }, 150);
// las cartas cambian de idioma junto con el resto del juego
let _augLang = null; const syncAugLang = () => { const l = SAVE.opts.lang + (SAVE.opts.cb ? 'cb' : ''); if (l !== _augLang){ _augLang = l; applyLangData(); } }; syncAugLang(); setInterval(syncAugLang, 250);
