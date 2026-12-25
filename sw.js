// Vektor CRM: primero internet; sin conexión, la copia guardada.
const CACHE='crm-v1';
const APP=['./','manifest.json','icon-192.png','icon-512.png'];
const SDK=['app','auth','firestore'].map(n=>'https://www.gstatic.com/firebasejs/12.0.0/firebase-'+n+'.js');
const HOSTS=[location.host,'www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(APP);await Promise.allSettled(SDK.map(u=>c.add(u)))}));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('crm-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||!HOSTS.includes(u.host))return;
 e.respondWith(fetch(r,u.host===location.host?{cache:'no-cache'}:undefined)
  .then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)))}return res})
  .catch(async()=>(await caches.match(r))||(r.mode==='navigate'&&await caches.match('./'))||Response.error()));
});
