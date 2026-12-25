/* Guarda la app para abrirla sin conexión. Siempre intenta primero la versión nueva */
const C='mesa-2',A=['./','manifest.json','icono-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mesa-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/mesa/'))return;const k=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const z=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(k,z)))}return r}).catch(()=>caches.match(k).then(r=>r||Response.error())))});
