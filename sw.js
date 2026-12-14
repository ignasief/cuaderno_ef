const CACHE='cuaderno-ef-v5-0-13';
const PREFIX='cuaderno-ef-v';
const ASSETS=['./','./index.html','./styles-v4.css?v=5.0.13','./app-v4.js?v=5.0.13','./manifest.webmanifest?v=5.0.13','./icons/icon-192-v382.png','./icons/icon-512-v382.png','./icons/apple-touch-icon-v382.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 const u=new URL(e.request.url);
 const isCore=e.request.mode==='navigate'||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/styles-v4.css')||u.pathname.endsWith('/app-v4.js')||u.pathname.endsWith('/cuaderno_ef/');
 if(isCore){e.respondWith(fetch(e.request,{cache:'no-store'}).then(resp=>{if(resp.ok){const copy=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(console.warn)}return resp}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):caches.match(ASSETS.find(a=>new URL(a,self.location.href).pathname===u.pathname)||e.request)))));}
 else{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{if(resp.ok){const copy=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(console.warn)}return resp})));}
});
