// 인터넷이 없어도 열리게. 새 버전은 인터넷이 될 때 먼저 받아온다.
const C='tteugaebang-v36',F=['./','index.html','style.css?v=36','boot.js?v=36','hello.js?v=36','art.js?v=36','doodle.js?v=36','draw.js?v=36','town.js?v=36','camp.js?v=36','work.js?v=36','stash.js?v=36','app.js?v=36','live.js?v=36','more.js?v=36','ham.js?v=36','nat.js?v=36','manifest.webmanifest','hello.jpg?v=36','icon-192.png?v=36','icon-192.png','icon-512.png','icon-mask.png','knit.m4a?v=36','fire.m4a?v=36'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tteugaebang-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.pathname.startsWith('/api/'))return;const mine=u.origin==location.origin,lib=/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host);if(!mine&&!lib)return;
 const net=()=>fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x});
 e.respondWith(mine?net().catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))):caches.match(r).then(x=>x||net()))});
// 상단 알림을 누르면 앱으로, 단추를 누르면 그 일까지
self.addEventListener('notificationclick',e=>{const a=e.action;if(!a)e.notification.close();e.waitUntil((async()=>{const l=await self.clients.matchAll({type:'window',includeUncontrolled:true}),c=l.find(c=>new URL(c.url).pathname.startsWith(new URL(self.registration.scope).pathname));if(c){try{await c.focus()}catch(x){}if(a)c.postMessage({tm:a});return}await self.clients.openWindow('./'+(a?'#tm='+a:''))})())});
