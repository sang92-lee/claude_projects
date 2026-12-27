// 인터넷이 없어도 열리게. 새 버전은 인터넷이 될 때 먼저 받아온다.
const C='tteugaebang-v24',F=['./','index.html','style.css?v=24','art.js?v=24','doodle.js?v=24','draw.js?v=24','town.js?v=24','camp.js?v=24','work.js?v=24','stash.js?v=24','app.js?v=24','live.js?v=24','live.js?v=24','live.js?v=24','live.js?v=24','live.js?v=24','live.js?v=24','live.js?v=24','live.js?v=24','manifest.webmanifest','hello.jpg?v=24','icon-192.png?v=24','icon-192.png','icon-512.png','icon-mask.png','knit.m4a?v=24','fire.m4a?v=24'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tteugaebang-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.pathname.startsWith('/api/'))return;const mine=u.origin==location.origin,lib=/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host);if(!mine&&!lib)return;
 const net=()=>fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x});
 e.respondWith(mine?net().catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))):caches.match(r).then(x=>x||net()))});
