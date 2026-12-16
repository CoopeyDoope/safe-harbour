// Network first so updates arrive, cache when offline. Journal data is never touched here.
const C='safe-harbour-v1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('safe-harbour-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))return e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)));return x})));
 if(u.origin!==location.origin)return;
 const k=r.mode==='navigate'?'./':r,q=new Promise((ok,no)=>{const t=setTimeout(no,3000);fetch(r).then(x=>{clearTimeout(t);if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(k,y)))}ok(x)},no)});
 e.respondWith(q.catch(()=>caches.match(k).then(h=>h||fetch(r))))});
