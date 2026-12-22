// Garde le jeu sur le téléphone pour jouer hors ligne.
// En ligne, la dernière version est toujours chargée en premier.
const CACHE='lueur-v1',FILES=['./','index.html','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const own=new URL(e.request.url).origin===location.origin;
  e.respondWith((own?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{
    const copy=r.clone();
    if(r.ok||r.type==='opaque')e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)));
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
