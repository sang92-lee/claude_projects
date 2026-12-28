// 인터넷이 없어도 열리게. 새 버전은 인터넷이 될 때 먼저 받아온다.
const C='tteugaebang-v38',F=['./','index.html','style.css?v=38','boot.js?v=38','hello.js?v=38','art.js?v=38','doodle.js?v=38','draw.js?v=38','nap.js?v=38','town.js?v=38','camp.js?v=38','work.js?v=38','stash.js?v=38','app.js?v=38','live.js?v=38','more.js?v=38','ham.js?v=38','nat.js?v=38','coco.js?v=38','manifest.webmanifest','hello.jpg?v=38','icon-192.png?v=38','icon-192.png','icon-512.png','icon-mask.png','knit.m4a?v=38','fire.m4a?v=38'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tteugaebang-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.pathname.startsWith('/api/'))return;const mine=u.origin==location.origin,lib=/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host);if(!mine&&!lib)return;
 const net=()=>fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x});
 e.respondWith(mine?net().catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))):caches.match(r).then(x=>x||net()))});
// 상단 알림을 누르면 앱으로, 단추를 누르면 그 일까지
self.addEventListener('notificationclick',e=>{const a=e.action;if(!a)e.notification.close();e.waitUntil((async()=>{const l=await self.clients.matchAll({type:'window',includeUncontrolled:true}),c=l.find(c=>new URL(c.url).pathname.startsWith(new URL(self.registration.scope).pathname));if(c){try{await c.focus()}catch(x){}if(a)c.postMessage({tm:a});return}await self.clients.openWindow('./'+(a?'#tm='+a:''))})())});
