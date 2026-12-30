const V='ona27-68e6985158',F=['./','manifest.webmanifest','ikona-180.png','ikona-192.png','ikona-512.png','outfit-latin.woff2','outfit-latin-ext.woff2','figtree-latin.woff2','figtree-latin-ext.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ona27-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* strona: najpierw sieć (do 3 s), potem zapisana kopia; reszta: zapisana kopia */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 if(r.mode=='navigate')e.respondWith((async()=>{const c=await caches.open(V),old=await c.match('./');try{const n=await Promise.race([fetch(r),new Promise((_,x)=>setTimeout(x,old?3000:30000))]);if(n.ok&&!n.redirected){await c.put('./',n.clone());return n}return old||n}catch{return old||Response.error()}})());
 else e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))});
