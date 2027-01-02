/* cincoELES.dev · fuegos artificiales por el cambio de año
   Cohetes pixelados que suben desde abajo y estallan en el cielo; cada tanto uno dibuja "2027".
   Pasan por delante de las cartas (que llenan casi toda la pantalla), pero no frenan los clics.
   Para sacarlos: borrar el <script> de anio-nuevo en index.html. */
(function () {
  var PAL = [['#74acdf', '#d8ecff'], ['#ffffff', '#74acdf'], ['#ffd166', '#fff4c8'], ['#ff5a7a', '#ffc2cf'], ['#7ddc5a', '#dcffc8'], ['#b48cff', '#ead9ff'], ['#ff9a3c', '#ffe0b0']];
  var NUM = { 2: ['1111', '0001', '0001', '1111', '1000', '1000', '1111'], 0: ['1111', '1001', '1001', '1001', '1001', '1001', '1111'], 7: ['1111', '0001', '0001', '0010', '0010', '0100', '0100'] };
  var R = Math.random;

  function start() {
    var st = document.createElement('style');
    st.textContent = '#fuegos{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:4;mix-blend-mode:screen}';
    document.head.appendChild(st);
    var c = document.createElement('canvas'); c.id = 'fuegos'; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var x = c.getContext('2d'), W, H, dpr, px, cohetes = [], chispas = [], luces = [], prox = 0, proxAnio = 0, lado = 0;

    function resize() {
      dpr = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); x.setTransform(dpr, 0, 0, dpr, 0, 0);
      px = W < 700 ? 2 : 3;
    }
    function lanzar(anio) {
      // alterna izquierda, derecha y centro para que el cielo no quede vacío de un lado
      var z = [0.17, 0.83, 0.5][lado++ % 3], tx = anio ? W / 2 : W * (z + (R() - 0.5) * 0.26);
      var ty = anio ? H * (W < 700 ? 0.8 : 0.62) : H * (0.1 + R() * 0.38), dur = 0.9 + R() * 0.45;
      cohetes.push({ x0: tx + (R() - 0.5) * 90, x1: tx, y1: ty, t: 0, d: dur, anio: anio, p: PAL[Math.floor(R() * PAL.length)], ol: 0 });
    }
    function chispa(px0, py, vx, vy, vida, col, g, roce) { if (chispas.length < 900) chispas.push({ x: px0, y: py, vx: vx, vy: vy, l: vida, v: vida, c: col, g: g, k: roce, h: [] }); }
    function estallar(k) {
      var i, a, v, n, r = Math.min(W, H) * (W < 700 ? 0.3 : 0.25);
      luces.push({ x: k.x1, y: k.y1, r: r * 1.5, l: 1, c: k.p[0] });
      if (k.anio) {
        var q = Math.max(6, Math.min(15, W / 42)), an = 19 * q;   // 4 números de 4 cuadros + 3 espacios
        '2027'.split('').forEach(function (d, m) {
          NUM[d].forEach(function (f, j) { for (var u = 0; u < 4; u++) if (f[u] === '1') {
            var dx = (m * 5 + u) * q - an / 2 + q / 2, dy = (j - 3) * q;
            // con este roce la chispa frena justo en su lugar: recorrido total = velocidad / roce
            chispa(k.x1, k.y1, dx * 3.2, dy * 3.2, 3 + R() * 0.5, m % 2 ? ['#ffffff', '#d8ecff'] : ['#74acdf', '#ffffff'], 1.5, 3.2);
            chispas[chispas.length - 1].big = Math.round(q * 0.62);
          } });
        });
        return;
      }
      var tipo = R(), rot = R() * 6.28;
      n = W < 700 ? 42 : 64;
      if (tipo < 0.4) {            // esfera
        for (i = 0; i < n; i++) { a = rot + i / n * 6.283; v = r * (0.35 + 0.65 * Math.sqrt(R())) * 2; chispa(k.x1, k.y1, Math.cos(a) * v, Math.sin(a) * v, 1.3 + R() * 0.7, k.p, 42, 2); }
      } else if (tipo < 0.65) {    // dos anillos
        for (i = 0; i < n; i++) { a = rot + i / (n / 2) * 6.283; v = r * (i < n / 2 ? 1.9 : 1.05); chispa(k.x1, k.y1, Math.cos(a) * v, Math.sin(a) * v, 1.5 + R() * 0.3, i < n / 2 ? k.p : ['#ffffff', k.p[0]], 36, 2); }
      } else if (tipo < 0.85) {    // sauce dorado: cae despacio
        for (i = 0; i < n; i++) { a = rot + i / n * 6.283; v = r * (0.4 + R() * 0.9) * 1.6; chispa(k.x1, k.y1, Math.cos(a) * v, Math.sin(a) * v - 20, 2 + R() * 0.9, ['#ffd166', '#fff4c8'], 62, 1.7); }
      } else {                     // estrella de ocho puntas
        for (i = 0; i < n; i++) { a = rot + (i % 8) / 8 * 6.283; v = r * (0.25 + Math.floor(i / 8) / (n / 8) * 1.9); chispa(k.x1, k.y1, Math.cos(a) * v, Math.sin(a) * v, 1.3 + R() * 0.5, k.p, 36, 2); }
      }
    }
    function punto(a, b, s) { x.fillRect(Math.round(a / px) * px, Math.round(b / px) * px, s, s); }

    function dibujar(dt, t) {
      x.clearRect(0, 0, W, H);
      var i, j, s, k;
      for (i = luces.length - 1; i >= 0; i--) {   // resplandor del estallido
        k = luces[i]; k.l -= dt * 1.7; if (k.l <= 0) { luces.splice(i, 1); continue; }
        var g = x.createRadialGradient(k.x, k.y, 0, k.x, k.y, k.r); g.addColorStop(0, k.c); g.addColorStop(1, 'rgba(18,12,36,0)');
        x.globalAlpha = k.l * 0.22; x.fillStyle = g; x.fillRect(k.x - k.r, k.y - k.r, k.r * 2, k.r * 2);
      }
      for (i = cohetes.length - 1; i >= 0; i--) {
        k = cohetes[i]; k.t += dt / k.d;
        if (k.t >= 1) { cohetes.splice(i, 1); estallar(k); continue; }
        var e = 1 - (1 - k.t) * (1 - k.t), cx = k.x0 + (k.x1 - k.x0) * e + Math.sin(k.t * 22) * 1.5, cy = H + 10 + (k.y1 - H - 10) * e;
        x.globalAlpha = 1; x.fillStyle = '#fff4c8'; punto(cx, cy, px + 1);
        k.ol += dt; if (k.ol > 0.025) { k.ol = 0; chispa(cx, cy + 5, (R() - 0.5) * 16, 26 + R() * 24, 0.35 + R() * 0.25, ['#ffb04a', '#ffd166'], 20, 1); }
      }
      for (i = chispas.length - 1; i >= 0; i--) {
        s = chispas[i]; s.l -= dt; if (s.l <= 0) { chispas.splice(i, 1); continue; }
        var f = Math.exp(-s.k * dt); s.h.push(s.x, s.y); if (s.h.length > 8) s.h.splice(0, 2);
        s.x += s.vx * (1 - f) / s.k; s.y += s.vy * (1 - f) / s.k + s.g * dt * (1 - s.l / s.v); s.vx *= f; s.vy *= f;
        var u = s.l / s.v, al = Math.min(1, u * 2.2); if (u < 0.45 && R() < 0.25) al *= 0.3;   // titila antes de apagarse
        x.fillStyle = s.c[0];
        if (!s.big || u > 0.8) for (j = 0; j < s.h.length; j += 2) { x.globalAlpha = al * 0.12 * (j / 2 + 1); punto(s.h[j], s.h[j + 1], px); }
        x.globalAlpha = al; if (u > 0.72) x.fillStyle = s.c[1]; punto(s.x, s.y, s.big || px);
      }
      x.globalAlpha = 1;
    }

    resize(); addEventListener('resize', resize);

    // con "reducir movimiento" activado: una sola imagen quieta
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var quieto = function () {
        chispas = []; luces = [];
        [[0.1, 0.1, 0], [0.9, 0.1, 2]].forEach(function (q) { estallar({ x1: W * q[0], y1: H * q[1], p: PAL[q[2]], anio: q[3] }); });
        for (var n = 0; n < 40; n++) dibujar(0.02, 0);
      };
      quieto(); addEventListener('resize', quieto); return;
    }

    var last = performance.now(); prox = last + 500; proxAnio = last + 3200;
    function cuadro(t) {
      var dt = Math.min(0.04, (t - last) / 1000); last = t;
      if (t > proxAnio) { lanzar(true); proxAnio = t + 17000 + R() * 5000; prox = Math.max(prox, t + 2600); }
      else if (t > prox) {
        lanzar(false); if (R() < 0.35) setTimeout(function () { if (!document.hidden) lanzar(false); }, 220);
        prox = t + 900 + R() * 1300;
      }
      dibujar(dt, t); requestAnimationFrame(cuadro);
    }
    requestAnimationFrame(cuadro);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
