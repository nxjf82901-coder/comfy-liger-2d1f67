// Offline fallback for Moonfall Guild: app files only, no player data uploaded.
const CACHE_NAME = 'moonfall-dressup-trap-rates-v16';
const FILES = ['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./assets/cg/emma_attack.webp','./assets/cg/emma_normal.webp','./assets/cg/emma_special.webp','./assets/cg/emma_story.webp','./assets/cg/emma_token.webp','./assets/cg/mio_attack.webp','./assets/cg/mio_normal.webp','./assets/cg/mio_special.webp','./assets/cg/mio_story.webp','./assets/cg/mio_token.webp','./assets/cg/noir_attack.webp','./assets/cg/noir_normal.webp','./assets/cg/noir_special.webp','./assets/cg/noir_story.webp','./assets/cg/noir_token.webp','./assets/cg/reina_attack.webp','./assets/cg/reina_normal.webp','./assets/cg/reina_special.webp','./assets/cg/reina_story.webp','./assets/cg/reina_token.webp','./assets/cg/serena_attack.webp','./assets/cg/serena_normal.webp','./assets/cg/serena_special.webp','./assets/cg/serena_story.webp','./assets/cg/serena_token.webp','./assets/dressup/mirror_1.webp','./assets/dressup/mirror_2.webp','./assets/dressup/mirror_3.webp','./assets/dressup/school_1.webp','./assets/dressup/school_2.webp','./assets/dressup/school_3.webp','./assets/dressup/pink_1.webp','./assets/dressup/pink_2.webp','./assets/dressup/pink_3.webp','./assets/dressup/fluffy_1.webp','./assets/dressup/fluffy_2.webp','./assets/dressup/fluffy_3.webp','./assets/dressup/outing_1.webp','./assets/dressup/outing_2.webp','./assets/dressup/outing_3.webp','./assets/dressup/idol_1.webp','./assets/dressup/idol_2.webp','./assets/dressup/idol_3.webp'] ;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('moonfall-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => {
      if (response.ok) { const clone=response.clone(); caches.open(CACHE_NAME).then(cache=>cache.put('./index.html',clone)); }
      return response;
    }).catch(async () => (await caches.match('./index.html')) || Response.error()));
  } else {
    event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
  }
});
