// Offline cache: pehli baar online kholo, uske baad bina net chalega
const C="game-v1";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add("./")))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
  const q=e.request,u=new URL(q.url);
  const asset=/\.(glb|gltf|bin|wasm|tflite|png|jpg|woff2)$/i.test(u.pathname)||u.host==="cdn.jsdelivr.net"||u.host==="www.gstatic.com";
  if(q.method!=="GET"||(!asset&&u.origin!==location.origin))return;
  const net=()=>fetch(q).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(q,copy))}return r});
  e.respondWith(asset?caches.match(q).then(h=>h||net()):net().catch(()=>caches.match(q,{ignoreSearch:true})));
});
