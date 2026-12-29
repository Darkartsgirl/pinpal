// Neueste Fassung aus dem Netz, ohne Internet die zuletzt geladene. Einträge und Fotos liegen woanders und werden hier nie angefasst
const N='pinpal-40dad0b7c9',L=["./", "manifest.webmanifest", "symbol-192.png", "symbol-180.png", "schrift/fredoka-latin-ext-wght-normal.woff2", "schrift/fredoka-latin-wght-normal.woff2", "schrift/nunito-latin-ext-wght-normal.woff2", "schrift/nunito-latin-wght-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pinpal-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 if(q.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(N);try{const a=await Promise.race([fetch(q,{cache:'no-cache'}),new Promise((_,n)=>setTimeout(n,4000))]);if(a.ok)c.put('./',a.clone());return a}catch{return await c.match('./')||fetch(q)}})());return}
 e.respondWith(caches.match(q).then(a=>a||fetch(q)))});
