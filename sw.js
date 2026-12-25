// Red primero; si no hay conexión, usa la última copia guardada.
const CACHE='fotoconejo-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith('https')&&!e.request.url.startsWith('http://localhost'))return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,k)).catch(()=>{}));return r}).catch(()=>caches.match(e.request).then(r=>r||Response.error())))});
