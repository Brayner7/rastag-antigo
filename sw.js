/* A RASTAG mudou para https://rastag.ao (23/12/2026). Este service worker substitui o antigo
   nos telemóveis que tinham a app em rastag.braynerdomingos.com: apaga as cópias guardadas,
   remove-se a si próprio e abre a mesma página no endereço novo. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.map(k => caches.delete(k)));
    await self.registration.unregister();
    const cs = await self.clients.matchAll({ type: 'window' });
    cs.forEach(c => { const u = new URL(c.url); c.navigate('https://rastag.ao' + u.pathname + u.search + u.hash); });
  })());
});
