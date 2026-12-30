// 같은 주소의 다른 앱(planner) 저장본은 건드리지 않는다
const N='wordnote-v1',A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('wordnote-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),own=u.origin===location.origin;if(e.request.method!=='GET'||!(own||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  e.respondWith((async()=>{const c=await caches.open(N),h=await c.match(e.request,{ignoreSearch:own});
    const n=fetch(e.request,own?{cache:'no-cache'}:{}).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r});
    if(h){e.waitUntil(n.catch(()=>{}));return h}return n})());
});
