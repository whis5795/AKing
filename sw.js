// Siempre intenta la versión nueva; la copia guardada solo se usa sin conexión
const C='aking-6',BASE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const q=e.request;
  if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
  e.respondWith(fetch(q).then(r=>{if(r.ok){const copia=r.clone();caches.open(C).then(c=>c.put(q,copia));}return r;}).catch(()=>caches.match(q,{ignoreSearch:true})));
});
