/* Offline: Die Seite kommt aus dem Netz, wenn es schnell geht, sonst aus dem Speicher */
const V='project-you-14283eedb0',D=['./','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(D.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;const u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/post.json'))return;
 e.respondWith((async()=>{const c=await caches.open(V),seite=r.mode==='navigate',k=seite?'./':r,alt=await c.match(k,{ignoreSearch:true});
  const netz=fetch(seite?new Request('./',{cache:'no-cache'}):r).then(a=>{if(a.ok)c.put(k,a.clone());return a});
  if(!alt)return netz;if(!seite){netz.catch(()=>{});return alt}
  return Promise.race([netz.catch(()=>alt),new Promise(f=>setTimeout(()=>f(alt),2500))]).then(a=>a.ok?a:alt)})())});
