/* cincoELES.dev · avisos de actualización.
   - En la app instalada: ofrece activar las notificaciones (una vez; si decís que no, vuelve a preguntar a los 7 días).
   - Con la portada abierta: si sale una versión nueva, muestra el cartel ACTUALIZAR.
   Para probarlo desde la compu: /?avisos=1 */
(function () {
  var LS = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
             set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var app = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  var forzar = /[?&]avisos=1/.test(location.search);
  var puede = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  var info = null, box = null, ultima = 0;

  function pedir() { return fetch('/api/avisos', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }

  function cartel(tit, txt, si, no, onSi, onNo) {
    if (!document.getElementById('cincoAvCss')) {
      var s = document.createElement('style'); s.id = 'cincoAvCss';
      s.textContent =
        '#cincoAv{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translate(-50%,150%);box-sizing:border-box;' +
        'width:min(440px,calc(100vw - 20px));z-index:9001;background:#1c1438;border:3px solid #0a0614;box-shadow:0 0 0 3px #7ddc5a,6px 6px 0 3px #0008;' +
        'color:#efeaff;font-family:"VT323",monospace;display:flex;gap:12px;align-items:center;padding:12px;transition:transform .35s steps(6)}' +
        '#cincoAv.on{transform:translate(-50%,0)}#cincoAv img{width:56px;height:56px;flex:none;image-rendering:pixelated;border:3px solid #0a0614}' +
        '#cincoAv .tx{flex:1;min-width:0}#cincoAv b{display:block;font-family:"Press Start 2P",monospace;font-size:11px;line-height:1.4;color:#7ddc5a;letter-spacing:1px;text-shadow:2px 2px 0 #14401a}' +
        '#cincoAv p{margin:4px 0 0;font-size:18px;line-height:1.05;color:#cfc8f0}#cincoAv .bt{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}' +
        '#cincoAv button{font-family:"Silkscreen",monospace;font-size:12px;letter-spacing:1px;border:0;cursor:pointer;padding:10px 12px;box-shadow:inset 0 -4px 0 #0004}' +
        '#cincoAv .si{background:#7ddc5a;color:#14092a}#cincoAv .no{background:#33275a;color:#efeaff}';
      document.head.appendChild(s);
    }
    if (box) box.remove();
    var inst = document.getElementById('cincoApp'); if (inst) inst.remove();   // que no se encime con "Bajá la app"
    var b = box = document.createElement('div'); b.id = 'cincoAv'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', tit);
    b.innerHTML = '<img src="/img/icon-192.png" alt=""><div class="tx"><b></b><p></p><div class="bt"></div></div>';
    b.querySelector('b').textContent = tit; b.querySelector('p').textContent = txt;
    [[si, 'si', onSi], [no, 'no', onNo]].forEach(function (x) {
      if (!x[0]) return;
      var k = document.createElement('button'); k.className = x[1]; k.textContent = x[0];
      k.onclick = function () { cerrar(b); if (x[2]) x[2](); };
      b.querySelector('.bt').appendChild(k);
    });
    document.body.appendChild(b);
    requestAnimationFrame(function () { requestAnimationFrame(function () { b.classList.add('on'); }); });
    return b;
  }
  function cerrar(b) { b.classList.remove('on'); setTimeout(function () { b.remove(); if (box === b) box = null; }, 400); }

  function bytes(s) {
    s = atob(s.replace(/-/g, '+').replace(/_/g, '/')); var a = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a;
  }
  function suscribir() {
    return navigator.serviceWorker.ready.then(function (reg) {
      var o = { userVisibleOnly: true, applicationServerKey: bytes(info.clave) };
      return reg.pushManager.subscribe(o).catch(function (e) {
        // quedó anotado con una clave vieja: se borra y se anota de nuevo
        return reg.pushManager.getSubscription().then(function (s) { if (!s) throw e; return s.unsubscribe().then(function () { return reg.pushManager.subscribe(o); }); });
      });
    }).then(function (sub) {
      return fetch('/api/avisos', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op: 'alta', sub: sub }) });
    }).then(function (r) { if (!r.ok) throw 0; LS.set('cinco_av_alta', String(Date.now())); });
  }
  function activar() {
    Notification.requestPermission().then(function (p) {
      if (p !== 'granted') { LS.set('cinco_av_no', String(Date.now())); return; }
      return suscribir().then(function () {
        var b = cartel('¡LISTO!', 'Te avisamos cuando haya un juego nuevo o una actualización.', 'DALE');
        setTimeout(function () { if (b.isConnected) cerrar(b); }, 5000);
      });
    }).catch(function () { cartel('NO SE PUDO', 'No pudimos activar los avisos. Probá de nuevo más tarde.', '', 'CERRAR'); });
  }

  function revisar() {   // ¿salió una versión nueva mientras estaba abierta?
    if (!info || Date.now() - ultima < 30000) return;
    ultima = Date.now();
    pedir().then(function (n) {
      if (n.id === info.id) return;
      cartel('HAY UNA VERSIÓN NUEVA', n.texto, 'ACTUALIZAR', 'DESPUÉS', function () { location.reload(); }, function () { info = n; });
    }).catch(function () {});
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) revisar(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) revisar(); });
  setInterval(function () { if (!document.hidden) revisar(); }, 5 * 60000);

  window.addEventListener('load', function () {
    pedir().then(function (n) {
      info = n; ultima = Date.now();
      if (!puede || !(app || forzar)) return;
      if (Notification.permission === 'granted') {
        if (Date.now() - (+LS.get('cinco_av_alta') || 0) > 86400000) suscribir().catch(function () {});
      } else if (Notification.permission === 'default' && (forzar || Date.now() - (+LS.get('cinco_av_no') || 0) > 7 * 86400000)) {
        setTimeout(function () {
          cartel('¿TE AVISAMOS?', 'Activá las notificaciones y enterate cuando haya un juego nuevo o una actualización.', 'ACTIVAR', 'AHORA NO',
            activar, function () { LS.set('cinco_av_no', String(Date.now())); });
        }, 2000);
      }
    }).catch(function () {});
  });
})();
