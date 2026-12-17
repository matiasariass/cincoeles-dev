/* cincoELES.dev · efecto navideño
   Nieve pixelada de fondo y, cada tanto, Papá Noel cruza el cielo en su trineo diciendo "JO JO JO".
   El trineo pasa por encima del título y por detrás de las cartas; no se puede tocar ni tapa botones.
   Movimiento: los renos galopan y tiran, el trineo sigue su mismo camino con su propio peso,
   y Papá Noel sacude las riendas con las manos. Para sacarlo: borrar el <script> de navidad. */
(function () {
  var P = { K:'#1a1020', R:'#d62c3a', r:'#8e1b2a', W:'#f4f1ea', w:'#c9c3d6', S:'#f2c29b', p:'#e8907a',
            B:'#8a5630', b:'#54321c', c:'#c9a27a', G:'#ffd166', g:'#2f8f4e', N:'#ff3b3b', s:'#a06e3c',
            y:'#785028', k:'#2a2230' };

  // ---- sprites (mirando a la derecha) ----
  var SACK = [
    "..yy....",
    ".ysgy...",
    "yssgsy..",
    "ysssggy.",
    "ysssssy.",
    "yssssssy",
    "ysssssy.",
    ".yyyyy.."
  ];
  var SANTA = [
    ".WW...........",
    "WWWRR.........",
    "..RRRRR.......",
    "..RRRRRR......",
    ".WWWWWWWW.....",
    "..SSSSSKS.....",
    "..SSSSSSSp....",
    ".WWWWSWWW.....",
    ".WWWWWWWWW....",
    "RRWWWWWWWRR...",
    "RRRRWWWWRRRR..",
    "RRRRRRRRRRRR..",
    "kkkkGkkkkkkk..",
    "RRRRRRRRRRRR.."
  ];
  var SLED = [
    "..........................RR....",
    "KRRRRRRRRRRRRRRRRRRRRRRRRRRRK...",
    "KRRRRRRRRGGGRRRRRRRRRRRRRRRK....",
    "KRRRRRRRRRGRRRRRRRRRRRRRRRK.....",
    ".KRRRRRRRRRRRRRRRRRRRRRRRK......",
    "..KrrrrrrrrrrrrrrrrrrrrrK.......",
    "...KKKKKKKKKKKKKKKKKKKKK........",
    "....G.....G.........G......G....",
    "..GGGGGGGGGGGGGGGGGGGGGGGGGGG...",
    "...........................GGG..",
    "............................G..."
  ];
  var DEER = [
    "..............b.b.",
    ".............bb.b.",
    "..............bBB.",
    ".............BBBBN",
    ".............BKBc.",
    "...........BBBB...",
    "..BBBBBBBBBBBB....",
    ".BBBBBBBBBBBBB....",
    "bBccBBBBBBBBB.....",
    "..BBBBBBBBBB......"
  ];
  var GALLOP = [ // 4 cuadros de galope (3 filas de patas)
    ["..B.B.....B.B.....", "..B.B.....B.B.....", "..b.b.....b.b....."],
    ["..BB......BB......", ".B..B....B..B.....", "b....b..b....b...."],
    ["...BB......BB.....", "...BB......BB.....", "...bb......bb....."],
    ["..B.B......B.B....", ".B...B......B..B..", "b.....b.......b..b"]
  ];
  var BOB = [0, -1, -1, 0];

  function sprite(rows, sc) {
    var w = 0; rows.forEach(function (r) { w = Math.max(w, r.length); });
    var c = document.createElement('canvas'); c.width = w * sc; c.height = rows.length * sc;
    var x = c.getContext('2d');
    rows.forEach(function (r, j) { for (var i = 0; i < r.length; i++) { var col = P[r[i]]; if (col) { x.fillStyle = col; x.fillRect(i * sc, j * sc, sc, sc); } } });
    return c;
  }

  // gorrito navideño sobre la primera E de "ELES" (en diagonal, con un vaivén suave)
  var HAT = [
    ".....KKK.....",
    "....KWWWK....",
    "....KWWwK....",
    ".....KKK.....",
    ".....KRK.....",
    "....KRRrK....",
    "....KRRrK....",
    "...KRRRRrK...",
    "...KRRRRrK...",
    "..KRRRRRRrK..",
    "..KRRRRRRrK..",
    ".KRRRRRRRRrK.",
    "KWWWWWWWWWWWK",
    "KWWWWWWWWWWwK",
    "KwwwwwwwwwwwK",
    ".KKKKKKKKKKK."
  ];
  function gorro() {
    var lg = document.querySelector('h1 .lg');
    if (!lg || document.getElementById('navGorro')) return;
    var g = document.createElement('img'); g.id = 'navGorro'; g.alt = ''; g.setAttribute('aria-hidden', 'true');
    g.src = sprite(HAT, 6).toDataURL();
    lg.appendChild(g);
    // ubica el gorro sobre la parte del logo que realmente se ve (el logo usa object-fit:contain)
    var logo = lg.querySelector('img.logo');
    function ubicar() {
      if (!logo || !logo.naturalWidth) return;
      var bw = logo.clientWidth, bh = logo.clientHeight, k = Math.min(bw / logo.naturalWidth, bh / logo.naturalHeight);
      var iw = logo.naturalWidth * k, ih = logo.naturalHeight * k, ox = logo.offsetLeft + (bw - iw) / 2, oy = logo.offsetTop + (bh - ih) / 2;
      var w = 78 * k;                                   // gorro: 13×16 cuadros de 6 px del logo
      g.style.width = w + 'px';
      g.style.left = (ox + (496 - 39) * k) + 'px';      // centro de la E ≈ x 496
      g.style.top = (oy + 30 * k - 96 * k * 0.92) + 'px'; // el ala apoya en el borde de arriba de la E
    }
    if (logo && !logo.complete) logo.addEventListener('load', ubicar);
    ubicar(); addEventListener('resize', ubicar);
  }

  function start() {
    var st = document.createElement('style');
    st.textContent =
      'body>header{position:relative;z-index:1}body>main,body>footer{position:relative;z-index:3}' +
      '#navNieve,#navCielo{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}#navCielo{z-index:2}' +
      '#navJo{position:fixed;left:0;top:0;z-index:2;pointer-events:none;font-family:"Press Start 2P",monospace;font-size:12px;letter-spacing:1px;' +
      'color:#d62c3a;background:#fff8ec;padding:7px 9px 6px;border:3px solid #1a1020;box-shadow:3px 3px 0 #0007;white-space:nowrap;opacity:0;transition:opacity .3s}' +
      '#navJo::after{content:"";position:absolute;left:14px;bottom:-9px;width:9px;height:9px;background:#fff8ec;border-right:3px solid #1a1020;border-bottom:3px solid #1a1020;transform:rotate(45deg)}' +
      '#navJo.on{opacity:1}' +
      /* el logo mide 1158×126: la E arranca en x=468 y su borde de arriba está en y≈24 */
      '#navGorro{position:absolute;left:0;top:0;height:auto;image-rendering:pixelated;pointer-events:none;z-index:2;' +
      'transform-origin:50% 92%;transform:rotate(24deg);animation:navGorro 4s ease-in-out infinite}' +
      '@keyframes navGorro{0%,100%{transform:rotate(24deg)}50%{transform:rotate(19deg)}}';
    document.head.appendChild(st);
    gorro();

    var nieve = document.createElement('canvas'); nieve.id = 'navNieve';
    var cielo = document.createElement('canvas'); cielo.id = 'navCielo';
    var jo = document.createElement('div'); jo.id = 'navJo'; jo.textContent = 'JO JO JO';
    document.body.prepend(jo); document.body.prepend(cielo); document.body.prepend(nieve);
    var nx = nieve.getContext('2d'), cx = cielo.getContext('2d');

    var W, H, dpr, sc, spr = {}, flakes = [];
    function resize() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = innerWidth; H = innerHeight;
      [nieve, cielo].forEach(function (c) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); });
      nx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sc = Math.max(2, Math.min(4, Math.round(W / 420)));
      spr = { sack: sprite(SACK, sc), santa: sprite(SANTA, sc), sled: sprite(SLED, sc),
              deer: GALLOP.map(function (l) { return sprite(DEER.concat(l), sc); }) };
      var n = Math.round(Math.min(160, W * H / 12000));
      while (flakes.length < n) flakes.push(flake(true));
      flakes.length = n;
    }
    function flake(any) {
      var z = Math.random();
      return { x: Math.random() * W, y: any ? Math.random() * H : -6, s: z < .6 ? 2 : z < .9 ? 3 : 4,
               v: 18 + z * 38, d: Math.random() * 6.28, a: .35 + z * .5 };
    }

    // ---- camino: una curva suave y algo irregular; todos los del combo pasan por el mismo camino ----
    var trip = null, nextTrip = performance.now() + 2500, sparks = [];
    function newTrip(t) {
      var r = Math.random;
      trip = { t0: t, dur: Math.max(10000, Math.min(16000, W * 10)), y0: 104 + r() * H * 0.06,
               a1: 8 + r() * 8, k1: 0.004 + r() * 0.003, f1: r() * 6.3,
               a2: 3 + r() * 4, k2: 0.011 + r() * 0.006, f2: r() * 6.3,
               climb: (r() - 0.5) * H * 0.06, flick: t + 900, flickT: -9e9, tilt: 0 };
    }
    function pathY(x) {
      return trip.y0 + trip.a1 * Math.sin(x * trip.k1 + trip.f1) + trip.a2 * Math.sin(x * trip.k2 + trip.f2) + trip.climb * (x / W);
    }
    function slope(x) { return Math.atan2(pathY(x + 6) - pathY(x - 6), 12); }
    function clampA(a) { return Math.max(-0.2, Math.min(0.2, a)); }

    function drawRot(img, x, y, ang, ox, oy) {
      cx.save(); cx.translate(Math.round(x), Math.round(y)); cx.rotate(ang); cx.drawImage(img, -ox, -oy); cx.restore();
    }
    function toWorld(px, py, x, y, ang, ox, oy) { // punto del sprite → pantalla
      var dx = px - ox, dy = py - oy, c = Math.cos(ang), s = Math.sin(ang);
      return { x: x + dx * c - dy * s, y: y + dx * s + dy * c };
    }
    function rein(a, b, sag, col) { // cuerda pixelada con caída
      var mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + sag, d = Math.hypot(b.x - a.x, b.y - a.y);
      var n = Math.max(6, Math.round(d / Math.max(1, sc * 0.8))), z = Math.max(1, Math.round(sc * 0.6));
      cx.fillStyle = col;
      for (var i = 0; i <= n; i++) {
        var u = i / n, v = 1 - u;
        cx.fillRect(Math.round(v * v * a.x + 2 * v * u * mx + u * u * b.x), Math.round(v * v * a.y + 2 * v * u * my + u * u * b.y), z, z);
      }
    }

    function drawTrip(t, dt) {
      var p = (t - trip.t0) / trip.dur;
      if (p >= 1) { trip = null; nextTrip = t + 22000 + Math.random() * 12000; jo.classList.remove('on'); return; }
      var sled = spr.sled, deerW = spr.deer[0].width, deerH = spr.deer[0].height;
      var gap = 4 * sc, reinLen = 9 * sc;
      var comboW = sled.width + reinLen + deerW * 2 + gap;
      // avance con ritmo no constante (tirones de los renos)
      var q = p + 0.012 * Math.sin(p * Math.PI * 7) + 0.006 * Math.sin(p * Math.PI * 17);
      var lead = -comboW * 0.2 + q * (W + comboW * 1.4);
      var x2 = lead - deerW - gap, xs = x2 - reinLen - sled.width;

      // renos: galope desfasado, cada uno con su rebote y cabeceo
      var fr = t / 95, deer = [];
      [[lead, 0], [x2, 1.6]].forEach(function (d) {
        var f = Math.floor(fr + d[1]) % 4, cxp = d[0] + deerW / 2;
        var y = pathY(cxp) - deerH + BOB[f] * sc + Math.sin(t / 260 + d[1]) * sc * 0.6;
        var ang = clampA(slope(cxp)) + Math.sin(fr * 1.57 + d[1]) * 0.035;
        deer.push({ x: d[0], y: y, ang: ang, f: f });
      });
      // trineo: sigue el camino con inercia y balanceo
      var scx = xs + sled.width / 2;
      var target = clampA(slope(scx)) + Math.sin(t / 420) * 0.03;
      trip.tilt += (target - trip.tilt) * Math.min(1, dt * 4);
      var sOx = sled.width / 2, sOy = sled.height / 2;
      var sxW = scx, syW = pathY(scx) - sled.height + Math.sin(t / 380) * sc * 0.8 + sOy;

      // Papá Noel: rebota dentro del trineo y sacude las riendas cada tanto
      if (t > trip.flick) { trip.flickT = t; trip.flick = t + 1300 + Math.random() * 1500; }
      var ft = (t - trip.flickT) / 380, flick = ft >= 0 && ft < 1 ? Math.sin(ft * Math.PI) : 0;
      var bounce = Math.abs(Math.sin(t / 210)) * sc * 0.7;
      var santaX = 7 * sc, santaY = -11 * sc - bounce;
      var hand = { x: santaX + (12 + flick * 1.5) * sc, y: santaY + (10.5 - flick * 4) * sc + Math.sin(t / 150) * sc * 0.4 };
      var shoulder = { x: santaX + 9 * sc, y: santaY + 9.5 * sc };

      // estela dorada que sale de atrás del trineo
      if (Math.random() < 0.75) {
        var tail = toWorld(1 * sc, sled.height - 2 * sc, sxW, syW, trip.tilt, sOx, sOy);
        sparks.push({ x: tail.x, y: tail.y + (Math.random() - 0.5) * 3 * sc, l: 1, vx: -8 - Math.random() * 10 });
      }

      // riendas: desde las manos hasta el pecho de cada reno, se tensan cuando las sacude
      var hW = toWorld(hand.x + sc, hand.y + sc * 0.5, sxW, syW, trip.tilt, sOx, sOy);
      var h1 = toWorld(13 * sc, 7 * sc, deer[1].x + deerW / 2, deer[1].y + deerH / 2, deer[1].ang, deerW / 2, deerH / 2);
      var h0 = toWorld(13 * sc, 7 * sc, deer[0].x + deerW / 2, deer[0].y + deerH / 2, deer[0].ang, deerW / 2, deerH / 2);
      var sag = sc * (3.5 - flick * 4.5) + Math.sin(t / 230) * sc * 0.8;
      rein({ x: hW.x, y: hW.y + sc * 0.6 }, h0, sag * 1.25, '#c99a3e');
      rein(hW, h1, sag, '#ffd166');
      rein(h1, h0, sc * (2 - flick) + Math.sin(t / 190) * sc * 0.5, '#ffd166');

      // bolsa, Papá Noel, trineo y brazo
      cx.save(); cx.translate(Math.round(sxW), Math.round(syW)); cx.rotate(trip.tilt); cx.translate(-sOx, -sOy);
      cx.drawImage(spr.sack, Math.round(1 * sc), Math.round(-7 * sc - bounce * 0.5));
      cx.drawImage(spr.santa, Math.round(santaX), Math.round(santaY));
      cx.drawImage(sled, 0, 0);
      var n = 5, z = Math.ceil(sc * 1.4);
      cx.fillStyle = P.R;
      for (var i = 0; i <= n; i++) { var u = i / n; cx.fillRect(Math.round(shoulder.x + (hand.x - shoulder.x) * u), Math.round(shoulder.y + (hand.y - shoulder.y) * u), z, z); }
      cx.fillStyle = P.W; cx.fillRect(Math.round(hand.x - sc * 0.6), Math.round(hand.y - sc * 0.2), Math.ceil(sc * 0.8), z);
      cx.fillStyle = P.k; cx.fillRect(Math.round(hand.x), Math.round(hand.y - sc * 0.3), Math.ceil(sc * 1.6), Math.ceil(sc * 1.6));
      cx.restore();

      // renos (el de atrás primero)
      for (var k = 1; k >= 0; k--) { var d = deer[k]; drawRot(spr.deer[d.f], d.x + deerW / 2, d.y + deerH / 2, d.ang, deerW / 2, deerH / 2); }

      // globo "JO JO JO" sobre la cabeza
      var hablando = p > 0.18 && p < 0.72;
      jo.classList.toggle('on', hablando);
      if (hablando) {
        var head = toWorld(santaX + 4 * sc, santaY, sxW, syW, trip.tilt, sOx, sOy);
        jo.style.transform = 'translate(' + Math.round(head.x - 10) + 'px,' + Math.round(head.y - jo.offsetHeight - 12 + Math.sin(t / 300) * 2) + 'px)';
      }
    }

    var last = performance.now();
    function frame(t) {
      var dt = Math.min(0.05, (t - last) / 1000); last = t;
      nx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.v * dt; f.d += dt * 1.2; f.x += Math.sin(f.d) * 12 * dt;
        if (f.y > H + 6) flakes[i] = f = flake(false);
        if (f.x < -6) f.x = W + 4; else if (f.x > W + 6) f.x = -4;
        nx.globalAlpha = f.a; nx.fillStyle = '#ffffff';
        nx.fillRect(Math.round(f.x), Math.round(f.y), f.s, f.s);
      }
      nx.globalAlpha = 1;

      cx.clearRect(0, 0, W, H);
      cx.imageSmoothingEnabled = false;
      if (!trip && t > nextTrip) newTrip(t);
      if (trip) drawTrip(t, dt);
      for (var k = sparks.length - 1; k >= 0; k--) {
        var s = sparks[k]; s.l -= dt * 1.3; s.y += dt * 12; s.x += s.vx * dt;
        if (s.l <= 0) { sparks.splice(k, 1); continue; }
        cx.globalAlpha = s.l; cx.fillStyle = s.l > .5 ? '#ffd166' : '#ffffff';
        cx.fillRect(Math.round(s.x), Math.round(s.y), Math.max(2, sc - 1), Math.max(2, sc - 1));
      }
      cx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }
    resize(); addEventListener('resize', resize);
    requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
