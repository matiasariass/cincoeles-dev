/* cincoELES.dev · efecto navideño
   Nieve pixelada de fondo y, cada tanto, Papá Noel cruza el cielo en su trineo diciendo "JO JO JO".
   El trineo pasa por encima del título y por detrás de las cartas; no se puede tocar ni tapa botones. Para sacarlo: borrar el <script> de navidad. */
(function () {
  var P = { K:'#1a1020', R:'#d62c3a', r:'#8e1b2a', W:'#f4f1ea', S:'#f2c29b', B:'#8a5630', b:'#54321c',
            G:'#ffd166', g:'#2f8f4e', N:'#ff3b3b', s:'#a06e3c', y:'#785028' };
  var SLEIGH = [
    "..........WW......................",
    ".........RRRW.....................",
    "...yy...RRRRR.....................",
    "..ysgy.RRRRRRR....................",
    ".yssgsyWWWWWWWW...................",
    ".ysssggSSKSSKSW...................",
    ".ysssssSSSSSSSS...................",
    ".yssssWWWSSWWWW...................",
    ".ysssWWWWWWWWWWW..................",
    "..yyRRWWWWWWWWWRR.................",
    "....RRRWWWWWWWRRRR.....RR.........",
    "KRRRRRRRRRGGGRRRRRRRRRRRRR........",
    "KRRRRRRRRRRGRRRRRRRRRRRRRK........",
    ".KRRRRRRRRRRRRRRRRRRRRRRK.........",
    "..KrrrrrrrrrrrrrrrrrrrrK..........",
    "...KKKKKKKKKKKKKKKKKKKK...........",
    "....G.....G.........G.........G...",
    "..GGGGGGGGGGGGGGGGGGGGGGGGGGGGG...",
    "...........................GG....."
  ];
  var DEER = [
    "..............b.b.",
    ".............bb.b.",
    "..............bBB.",
    ".............BBBBN",
    ".............BKBB.",
    "...........BBBB...",
    "...BBBBBBBBBBB....",
    "..BBBBBBBBBBBB....",
    ".bBWWBBBBBBBB.....",
    "..BBBBBBBBBB......"
  ];
  var LEGS = [
    ["..B.B.....B.B.....", "..B..B...B..B.....", "..b..b...b..b....."],
    ["...BB.....BB......", "...B.B...B.B......", "..b..b...b..b....."]
  ];

  function sprite(rows, sc) {
    var w = 0; rows.forEach(function (r) { w = Math.max(w, r.length); });
    var c = document.createElement('canvas'); c.width = w * sc; c.height = rows.length * sc;
    var x = c.getContext('2d');
    rows.forEach(function (r, j) { for (var i = 0; i < r.length; i++) { var col = P[r[i]]; if (col) { x.fillStyle = col; x.fillRect(i * sc, j * sc, sc, sc); } } });
    return c;
  }

  function start() {
    var st = document.createElement('style');
    st.textContent =
      'body>header{position:relative;z-index:1}body>main,body>footer{position:relative;z-index:3}' +
      '#navNieve,#navCielo{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0}#navCielo{z-index:2}' +
      '#navJo{position:fixed;left:0;top:0;z-index:2;pointer-events:none;font-family:"Press Start 2P",monospace;font-size:12px;letter-spacing:1px;' +
      'color:#d62c3a;background:#fff8ec;padding:7px 9px 6px;border:3px solid #1a1020;box-shadow:3px 3px 0 #0007;white-space:nowrap;opacity:0;transition:opacity .25s}' +
      '#navJo::after{content:"";position:absolute;left:14px;bottom:-9px;width:9px;height:9px;background:#fff8ec;border-right:3px solid #1a1020;border-bottom:3px solid #1a1020;transform:rotate(45deg)}' +
      '#navJo.on{opacity:1}';
    document.head.appendChild(st);

    var nieve = document.createElement('canvas'); nieve.id = 'navNieve';
    var cielo = document.createElement('canvas'); cielo.id = 'navCielo';
    var jo = document.createElement('div'); jo.id = 'navJo'; jo.textContent = 'JO JO JO';
    document.body.prepend(jo); document.body.prepend(cielo); document.body.prepend(nieve);
    var nx = nieve.getContext('2d'), cx = cielo.getContext('2d');

    var W, H, dpr, sc, sleigh, deer = [], flakes = [];
    function resize() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = innerWidth; H = innerHeight;
      [nieve, cielo].forEach(function (c) { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); });
      nx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nx.imageSmoothingEnabled = cx.imageSmoothingEnabled = false;
      sc = Math.max(2, Math.min(4, Math.round(W / 420)));
      sleigh = sprite(SLEIGH, sc);
      deer = [sprite(DEER.concat(LEGS[0]), sc), sprite(DEER.concat(LEGS[1]), sc)];
      var n = Math.round(Math.min(160, W * H / 12000));
      while (flakes.length < n) flakes.push(flake(true));
      flakes.length = n;
    }
    function flake(any) {
      var z = Math.random();
      return { x: Math.random() * W, y: any ? Math.random() * H : -6, s: z < .6 ? 2 : z < .9 ? 3 : 4,
               v: 18 + z * 38, d: Math.random() * 6.28, a: .35 + z * .5 };
    }

    // Papá Noel: cruza de izquierda a derecha cada ~30 s
    var trip = null, nextTrip = performance.now() + 2500, sparks = [];
    function newTrip(t) {
      var trainW = sleigh.width + 3 * sc + deer[0].width * 2 + 4 * sc;
      trip = { t0: t, dur: Math.max(9000, Math.min(15000, W * 9)), y: 46 + Math.random() * H * 0.08, w: trainW };
    }

    var last = performance.now();
    function frame(t) {
      var dt = Math.min(0.05, (t - last) / 1000); last = t;
      // nieve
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

      // trineo
      cx.clearRect(0, 0, W, H);
      if (!trip && t > nextTrip) newTrip(t);
      if (trip) {
        var p = (t - trip.t0) / trip.dur;
        if (p >= 1) { trip = null; nextTrip = t + 22000 + Math.random() * 12000; jo.classList.remove('on'); }
        else {
          var x = -trip.w + p * (W + trip.w * 2), y = trip.y + Math.sin(p * 9) * 10 - p * H * 0.04;
          var leg = Math.floor(t / 130) % 2;
          // estela dorada
          if (Math.random() < 0.7) sparks.push({ x: x + 2 * sc, y: y + sleigh.height - 2 * sc + Math.random() * 3 * sc, l: 1 });
          // riendas
          var dx = x + sleigh.width + 2 * sc, d1x = dx, d2x = dx + deer[0].width + 3 * sc;
          var dy = y + sleigh.height - deer[0].height - 3 * sc;
          cx.fillStyle = '#ffd166';
          cx.fillRect(x + 22 * sc, y + 10 * sc, d1x + 13 * sc - (x + 22 * sc), Math.max(1, sc / 2));
          cx.fillRect(d1x + 13 * sc, dy + 7 * sc, d2x + 2 * sc - (d1x + 13 * sc), Math.max(1, sc / 2));
          cx.drawImage(sleigh, Math.round(x), Math.round(y));
          cx.drawImage(deer[leg], Math.round(d1x), Math.round(dy + (leg ? sc : 0)));
          cx.drawImage(deer[1 - leg], Math.round(d2x), Math.round(dy + (leg ? 0 : sc)));
          // globo "JO JO JO" en la mitad del viaje
          var hablando = p > 0.2 && p < 0.75;
          jo.classList.toggle('on', hablando);
          if (hablando) jo.style.transform = 'translate(' + Math.round(x + 4 * sc) + 'px,' + Math.round(y - jo.offsetHeight - 10) + 'px)';
        }
      }
      for (var k = sparks.length - 1; k >= 0; k--) {
        var s = sparks[k]; s.l -= dt * 1.4; s.y += dt * 14;
        if (s.l <= 0) { sparks.splice(k, 1); continue; }
        cx.globalAlpha = s.l; cx.fillStyle = s.l > .5 ? '#ffd166' : '#ffffff';
        cx.fillRect(Math.round(s.x), Math.round(s.y), sc, sc);
      }
      cx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }
    resize(); addEventListener('resize', resize);
    requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
