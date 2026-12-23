/* cincoELES.dev · service worker: hace que el sitio se pueda instalar como app y recibe los avisos.
   No guarda nada en caché: todo (juegos, rankings, /api) se pide siempre a la red,
   así cada redeploy se ve al instante. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});

// llega un aviso de actualización (viene vacío; el texto se pide al servidor)
self.addEventListener('push', e => e.waitUntil((async () => {
  let body = 'Hay una versión nueva de los juegos. ¡Entrá a verla!';
  try { const r = await fetch('/api/avisos', { cache: 'no-store' }); if (r.ok) body = (await r.json()).texto || body; } catch (_) {}
  await self.registration.showNotification('¡Hay novedades en cincoELES!', {
    body, icon: '/img/icon-192.png', badge: '/img/badge-96.png', tag: 'novedades', lang: 'es-AR'
  });
})()));

// al tocarlo: vuelve a la app si está abierta (sin cortar una partida) o la abre
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const w = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (w.length) { try { return await w[0].focus(); } catch (_) {} }
    return self.clients.openWindow('/?app=1');
  })());
});
