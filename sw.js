const C='ozz-v1',PAGE='./index.html';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add(new Request(PAGE,{cache:'reload'}))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;
 const fresh=fetch(PAGE,{cache:'no-cache'}).then(async r=>{if(r.ok)await (await caches.open(C)).put(PAGE,r.clone());return r});
 e.waitUntil(fresh.catch(()=>{}));
 e.respondWith(caches.match(PAGE).then(hit=>hit||fresh))});
