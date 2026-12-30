// taruh satu folder dengan file game
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).searchParams.has('segar'))return;
 e.respondWith(caches.open('matik-data').then(c=>c.match(q,{ignoreSearch:true})).then(r=>r||fetch(q)))});
