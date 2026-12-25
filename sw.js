// При каждом обновлении приложения меняй номер версии.
const C="put-v1",F=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "img/b.jpg", "img/bg.jpg", "img/e.jpg", "img/k.jpg", "img/m2.jpg", "img/p.jpg", "img/r.jpg", "img/r2.jpg", "img/s.jpg", "img/s2.jpg", "img/t.jpg", "img/v.jpg", "img/v2.jpg", "img/z.jpg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("put-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||(u.origin!==location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
e.respondWith(caches.match(e.request,{ignoreSearch:u.origin===location.origin}).then(h=>h||fetch(e.request).then(r=>{if(r.ok||r.type==="opaque"){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>e.request.mode==="navigate"?caches.match("./"):Response.error())))});
