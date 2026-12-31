self.addEventListener('fetch',e=>{e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
self.addEventListener('install',e=>{e.waitUntil(caches.open('bible-game').then(c=>c.addAll(['./','./index.html','./manifest.json'])))});
