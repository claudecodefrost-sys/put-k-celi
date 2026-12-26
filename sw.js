// При каждом обновлении приложения меняй номер версии.
const C="put-v3",F=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "img/b.jpg", "img/bg.jpg", "img/e.jpg", "img/k.jpg", "img/m2.jpg", "img/p.jpg", "img/r.jpg", "img/r2.jpg", "img/s.jpg", "img/s2.jpg", "img/t.jpg", "img/v.jpg", "img/v2.jpg", "img/z.jpg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>{const old=k.filter(x=>x.startsWith("put-")&&x!==C);
return Promise.all(old.map(x=>caches.delete(x))).then(()=>self.clients.claim()).then(()=>old.includes("put-v1")?self.clients.matchAll({type:"window"}).then(w=>{w.forEach(c=>{if(c.navigate)c.navigate(c.url).catch(()=>{})})}):null)})));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
const saved=()=>caches.open(C).then(c=>c.match(e.request.mode==="navigate"?"./":e.request,{ignoreSearch:true}));
if(e.request.mode==="navigate"){// сначала свежая версия, но не дольше 3 секунд, потом сохранённая
e.respondWith(new Promise(ok=>{let t=setTimeout(()=>saved().then(r=>{if(r)ok(r)}),3000);
fetch(e.request).then(r=>{clearTimeout(t);if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put("./",k));ok(r)}else saved().then(x=>ok(x||r))}).catch(()=>{clearTimeout(t);saved().then(x=>ok(x||Response.error()))})}));return}
e.respondWith(saved().then(h=>h||fetch(e.request)))});
