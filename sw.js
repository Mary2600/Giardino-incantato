var C='giardino',F=['./','index.html','manifest.webmanifest','icona-192.png','icona-512.png','icona-m192.png','icona-m512.png','https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,700&family=Quicksand:wght@500;700&display=swap'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return Promise.all(F.map(function(u){return c.add(u).catch(function(){})}))}))});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
// prima la rete (così arrivano gli aggiornamenti), senza rete la copia salvata
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;e.respondWith(fetch(r).then(function(a){if(a.ok||a.type==='opaque'){var b=a.clone();caches.open(C).then(function(c){c.put(r,b)})}return a}).catch(function(){return caches.match(r,{ignoreSearch:r.mode==='navigate'}).then(function(m){return m||caches.match('index.html')})}))});
