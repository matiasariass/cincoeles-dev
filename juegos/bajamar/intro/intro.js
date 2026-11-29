/* cincoELES.dev · intro del farol
   <script src="intro/intro.js" data-auto="1"></script>  → se muestra al abrir el juego
   cualquier elemento con data-cinco-intro                → al hacer click vuelve a mostrar la intro
   Cualquier tecla, click o toque la cierra con un fundido y deja ver el juego. */
(function () {
  if (window.cincoIntro) return;
  var me = document.currentScript;
  var base = me && me.src ? me.src.replace(/[^\/]*$/, '') : 'intro/';
  var auto = me && me.getAttribute('data-auto') === '1';
  var BG = '#05040d';

  var css = document.createElement('style');
  css.textContent =
    '#cinco-intro{position:fixed;inset:0;z-index:2147483000;background:' + BG + ';display:flex;align-items:center;justify-content:center;' +
    'opacity:1;transition:opacity 1.2s ease,filter 1.2s ease,transform 1.2s ease;will-change:opacity,filter,transform;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#cinco-intro.out{opacity:0;filter:blur(10px) brightness(1.25);transform:scale(1.06);pointer-events:none}' +
    '#cinco-intro,#cinco-intro.out{transition-duration:1.2s!important}' +   // que el fundido no lo anule ningún "reducir movimiento" del juego
    '#cinco-intro video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;image-rendering:pixelated;background:' + BG + '}' +
    '#cinco-intro .snd{position:absolute;right:14px;bottom:14px;z-index:2;font:12px/1 monospace;letter-spacing:1px;color:#e8e4d8;background:#18183a;' +
    'border:2px solid #e8e4d8;padding:7px 10px;cursor:pointer;image-rendering:pixelated;box-shadow:3px 3px 0 #000}' +
    '[data-cinco-intro]{cursor:pointer!important;pointer-events:auto!important}' +
    '[data-cinco-intro]:hover{text-decoration:underline;text-decoration-style:dotted;text-underline-offset:3px}';
  (document.head || document.documentElement).appendChild(css);

  var active = null;

  function play() {
    if (active) return;
    var t0 = performance.now();
    var ov = document.createElement('div'); ov.id = 'cinco-intro';
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Intro de cincoELES.dev. Tocá cualquier tecla para seguir.');
    var main = document.createElement('video'), loop = document.createElement('video');
    [main, loop].forEach(function (v) { v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.disablePictureInPicture = true; });
    main.src = base + 'intro.mp4?v=3';
    loop.src = base + 'loop.mp4?v=3'; loop.muted = true; loop.loop = true; loop.style.visibility = 'hidden';
    ov.appendChild(loop); ov.appendChild(main);
    (document.body || document.documentElement).appendChild(ov);

    // hay que ver la intro entera: recién cuando aparece el cartel de "tocá cualquier tecla" se puede saltear
    var ready = false, unlock = function () { ready = true; };
    main.addEventListener('error', unlock);
    main.addEventListener('loadedmetadata', function () { if (isFinite(main.duration)) setTimeout(unlock, main.duration * 1000 + 1500); });
    main.addEventListener('ended', function () {
      unlock();
      loop.style.visibility = 'visible'; loop.currentTime = 0;
      var p = loop.play(); if (p && p.catch) p.catch(function () {});
      main.style.visibility = 'hidden';
    });
    main.volume = 0.8;   // intro un 20% más baja
    main.muted = false;
    var pr = main.play();
    if (pr && pr.catch) pr.catch(function () {
      // el navegador no deja arrancar con sonido sin un toque: sigue muda y ofrece activarlo
      main.muted = true; main.play().catch(function () {});
      var b = document.createElement('button'); b.className = 'snd'; b.type = 'button'; b.textContent = '🔇 ACTIVAR SONIDO';
      b.addEventListener('pointerdown', function (e) { e.stopPropagation(); }, true);
      b.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); main.muted = false; b.remove(); }, true);
      ov.appendChild(b);
    });

    var closing = false;
    function swallow(e) { e.preventDefault(); e.stopImmediatePropagation(); }
    function go(e) {
      if (e && e.target && e.target.closest && e.target.closest('#cinco-intro .snd')) return;
      if (e) swallow(e);
      if (closing || !ready || performance.now() - t0 < 300) return;
      closing = true;
      var v0 = main.volume, s = performance.now();
      (function fade() { var k = Math.min(1, (performance.now() - s) / 1100); main.volume = v0 * (1 - k); if (k < 1) requestAnimationFrame(fade); })();
      ov.classList.add('out');
      setTimeout(function () {
        ['keydown', 'keyup', 'keypress'].forEach(function (n) { window.removeEventListener(n, onKey, true); });
        window.removeEventListener('pointerdown', go, true); window.removeEventListener('touchstart', go, true);
        try { main.pause(); loop.pause(); } catch (_) {}
        ov.remove(); active = null;
        try { window.dispatchEvent(new CustomEvent('cinco-intro-done')); } catch (_) {}
      }, 1250);
    }
    function onKey(e) { if (e.type === 'keydown') go(e); else swallow(e); }
    ['keydown', 'keyup', 'keypress'].forEach(function (n) { window.addEventListener(n, onKey, true); });
    window.addEventListener('pointerdown', go, true);
    window.addEventListener('touchstart', go, { capture: true, passive: false });
    ov.addEventListener('click', function (e) { e.stopPropagation(); }, true);
    active = ov;
  }

  window.cincoIntro = play;
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest && e.target.closest('[data-cinco-intro]');
    if (!el) return;
    e.preventDefault(); e.stopPropagation(); play();
  }, true);
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.hasAttribute && document.activeElement.hasAttribute('data-cinco-intro')) { e.preventDefault(); play(); }
  });
  if (auto) play();
})();
