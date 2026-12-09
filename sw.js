/* cincoELES.dev · service worker mínimo para que el sitio se pueda instalar como app.
   No guarda nada en caché: todo (juegos, rankings, /api) se pide siempre a la red,
   así cada redeploy se ve al instante. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
