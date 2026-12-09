/* cincoELES.dev · aviso "Instalá la app" para celulares.
   - Android (Chrome, Edge, Samsung): botón INSTALAR que abre el diálogo del sistema.
   - iPhone / iPad: explica cómo agregarla con Compartir › Agregar a inicio (Apple no deja instalar con un botón).
   - Aparece en cada visita desde el celular; si la cerrás, no vuelve hasta la próxima visita.
   - No aparece si ya estás usando la app instalada ni en la compu. */
(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
  }

  var LS = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
             set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var SS = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
             set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };

  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  if (standalone) { LS.set('cinco_app', '1'); return; }

  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(ua);
  var mobile = ios || android || /Mobi/i.test(ua);
  var forzar = /[?&]instalar=1/.test(location.search);   // para probar desde la compu
  if (!mobile && !forzar) return;
  if (SS.get('cinco_app_cerrado') && !forzar) return;

  var deferred = null, shown = false, box = null;

  function css() {
    var s = document.createElement('style');
    s.textContent =
      '#cincoApp{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translate(-50%,140%);' +
      'width:min(440px,calc(100vw - 20px));z-index:9000;background:#1c1438;border:3px solid #0a0614;' +
      'box-shadow:0 0 0 3px #ffd166,6px 6px 0 3px #0008;color:#efeaff;font-family:"VT323",monospace;' +
      'display:flex;gap:12px;align-items:center;padding:12px 12px 12px 12px;transition:transform .35s steps(6)}' +
      '#cincoApp.on{transform:translate(-50%,0)}' +
      '#cincoApp img{width:56px;height:56px;flex:none;image-rendering:pixelated;border:3px solid #0a0614}' +
      '#cincoApp .tx{flex:1;min-width:0}' +
      '#cincoApp b{display:block;font-family:"Press Start 2P",monospace;font-size:11px;color:#ffd166;letter-spacing:1px;line-height:1.4;text-shadow:2px 2px 0 #8a3a1a}' +
      '#cincoApp p{margin:4px 0 0;font-size:18px;line-height:1.05;color:#cfc8f0}' +
      '#cincoApp .bt{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}' +
      '#cincoApp button{font-family:"Silkscreen",monospace;font-size:12px;letter-spacing:2px;border:0;cursor:pointer;padding:8px 12px;box-shadow:inset 0 -4px 0 #0004}' +
      '#cincoApp .si{background:#7ddc5a;color:#14092a}' +
      '#cincoApp .no{background:#33275a;color:#efeaff}' +
      '#cincoApp .x{position:absolute;top:2px;right:6px;background:none;box-shadow:none;color:#9b92c4;font-size:16px;padding:4px}' +
      '#cincoApp .ico{display:inline-block;padding:0 4px;background:#33275a;color:#74acdf;font-family:"Silkscreen",monospace;font-size:13px}';
    document.head.appendChild(s);
  }

  function cerrar() {
    SS.set('cinco_app_cerrado', '1');
    if (box) { box.classList.remove('on'); setTimeout(function () { box && box.remove(); }, 400); }
  }

  function mostrar(modo) {
    if (shown) return; shown = true; css();
    box = document.createElement('div'); box.id = 'cincoApp'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Instalar la app');
    var txt, botones;
    if (modo === 'prompt') {
      txt = 'Tené todos los juegos de cincoELES en tu celu, a un toque y a pantalla completa.';
      botones = '<button class="si">INSTALAR</button><button class="no">AHORA NO</button>';
    } else if (modo === 'ios') {
      txt = 'Tocá <span class="ico">COMPARTIR ⬆</span> abajo y elegí <span class="ico">AGREGAR A INICIO</span>.';
      botones = '<button class="no">ENTENDIDO</button>';
    } else {
      txt = 'Abrí el menú <span class="ico">⋮</span> del navegador y elegí <span class="ico">INSTALAR APP</span> o <span class="ico">AGREGAR A INICIO</span>.';
      botones = '<button class="no">ENTENDIDO</button>';
    }
    box.innerHTML = '<img src="/img/icon-192.png" alt="">' +
      '<div class="tx"><b>BAJÁ LA APP</b><p>' + txt + '</p><div class="bt">' + botones + '</div></div>' +
      '<button class="x" aria-label="Cerrar">✕</button>';
    document.body.appendChild(box);
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('on'); }); });
    box.querySelector('.x').onclick = cerrar;
    box.querySelector('.no').onclick = cerrar;
    var si = box.querySelector('.si');
    if (si) si.onclick = function () {
      if (!deferred) { cerrar(); return; }
      deferred.prompt();
      deferred.userChoice.then(function (r) { if (r && r.outcome === 'accepted') LS.set('cinco_app', '1'); }).catch(function () {});
      deferred = null; cerrar();
    };
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e;
    LS.set('cinco_app', '');               // si el navegador ofrece instalar, es que no está instalada
    if (document.body) mostrar('prompt'); else window.addEventListener('DOMContentLoaded', function () { mostrar('prompt'); });
  });
  window.addEventListener('appinstalled', function () { LS.set('cinco_app', '1'); cerrar(); });

  // Si el navegador no ofrece el botón (iPhone, Firefox…), mostramos cómo hacerlo a mano.
  window.addEventListener('load', function () {
    setTimeout(function () {
      if (shown || deferred) return;
      if (LS.get('cinco_app') === '1' && !forzar) return;   // ya la instaló antes
      mostrar(ios ? 'ios' : 'manual');
    }, ios ? 1200 : 3500);
  });
})();
