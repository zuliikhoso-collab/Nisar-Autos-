const F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('nisar-v8').then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(Promise.all(['nisar-v1','nisar-v2','nisar-v3','nisar-v4','nisar-v5','nisar-v6','nisar-v7'].map(n=>caches.delete(n))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open('nisar-v8').then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request))));
