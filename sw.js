const N='ws-v2',CORE=['./','index.html','app.js','jszip.min.js','manifest.json','data/上.json'];
self.oninstall=e=>e.waitUntil(caches.open(N).then(c=>c.addAll(CORE)).then(()=>skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.open(N).then(async n=>{for(const k of await caches.keys())if(k!==N){const o=await caches.open(k);for(const r of await o.keys())if(!await n.match(r))await n.put(r,await o.match(r));await caches.delete(k)}}).then(()=>clients.claim()));
self.onfetch=e=>e.respondWith(caches.open(N).then(c=>c.match(e.request)).then(h=>h||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(N).then(c=>c.put(e.request,k))}return r})));
