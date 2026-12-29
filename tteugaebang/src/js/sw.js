// 인터넷이 없어도 열리게. 새 버전은 인터넷이 될 때 먼저 받아온다.
const L=new URL(location).searchParams.get('l')||'ko',
X=L=='ko'?'':'.'+L,
C='tteugaebang-v90',
// 미리 받아 두는 수업 그림. 여기 없는 그림은 볼 때 받는다. 번호는 tools/build.py가 붙인다
PICS='tk1 tk2 tk2b tk3 tk3b tk4 tk5 tk6 tk7 tk7b tk8a tk8 tk9 tk9b tk10 tl1 tl2 tl3 tl4 tl5 tl6 tl7 tl8 tl8b tl8c tl9 tl9b tl10 tm1 tm2 tm2b tm3 tm4 tm5 tm6 tm7 tm7b tm8 tm8a tm8b tm9 tm10a tm10 tm11 tm11b tm12a tm12 tm13a tm13 tm13b tm14 tm15a tm15b tm15c tm15 tm16 tm17a tm17b tm17 tm18 tn1 tn2 tn3 tn4 tn5 tn6a tn6 tn7a tn7 tn8 tn8a tn8b tn9 tn10 tn10b tn11a tn11 tn12a tn12 tn12b tn13 tn14 tn15 ta1 ta2 ta3 ta3a ta4 ta4a ta4w ta4x ta5 ta5b ta6 tb1 tb10 tb11 tb12 tb13 tb2 tb2a tb2b tb3 tb4 tb5 tb6 tb7 tb8 tb9 tc2 tc4 tc4b tc5 tc5b tc6 tc7 td1 td1x td1y td2 td3 td3b td3c td4 td5 td5a td5b td5c td6 td6n te0 te0a te0b te0x te1 te1m te2 te2a te2b te2i te2x te3 te3a te3b te3x te4 te4b te4c te5 tf0a tf0b tf0c tf0x tf1 tf1c tf1m tf1u tf1v tf1y tf2 tf2a tf2b tf2i tf2x tf3 tf3a tf3b tf4 tf4b tf4c tf5 tg0a tg0b tg0c tg0d tg0e tg0f tg0x tg0y tg1 tg1c tg1m tg4 tg4b tg4c tg5 tg5b tg5c tg6 th1 th1b th1c th2 th3 th3b th3c th4 th4c th5 ti1 ti1a ti1b ti2 ti2b ti2c ti3 ti4 ti5 ti6 ti7 ti8 tj1 tj2 tq1u tq1v tq1y tq2 tq2a tq2b tq2i tq2x tq3 tq3a tq3b ts1 ts2 ts2a ts2b ts2f ts2x q1 q2 q3 q4 q5 q6 tc6b tf2p tg2p tn6p tm15d tm15e tm15f tm15g tm15h tm17n tk3c tn16 tn17 tn18 tn19 tn20 tn20b tn21',
F=[
 './',
 'index.html',
 'style.css?v=@판@',
 'boot.js?v=@판@',
 'hello.js?v=@판@',
 'load.js?v=@판@',
 'roomart.js?v=@판@',
 ...['art','doodle','work','stash','draw','nap','town','room','tree','dex','mini','camp','live','app','more','ham','nat','coco','alarm','learn','share','help'].map(n=>n+X+'.js?v=@판@'),
 'manifest'+X+'.webmanifest',
 X?'hello'+X+'.jpg?v=@판@':'hello.jpg?v=66',
 ...PICS.split(' ').map(n=>(n=n.split('.'),'h-'+n[0]+'.webp?v='+n[1])),
 'icon-192.png?v=@판@',
 'icon-192.png',
 'icon-512.png',
 'icon-mask.png',
 'knit.m4a?v=@소리:knit@',
 'fire.m4a?v=@소리:fire@'
],
MH='@움직임번호@',
HD=/\.(webp|m4a)$/;
// 그림과 소리는 주소에 내용 번호가 붙는다. 이미 받은 것은 다시 받지 않는다
const full=u=>new URL(u,location),ok=u=>HD.test(full(u).pathname);
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{const N=[];for(const u of F)if(!ok(u)||!await c.match(u))N.push(u);await c.addAll(N)}).then(()=>self.skipWaiting())));
// 지난 판의 파일은 폰에서 지운다
const old=async()=>{
 const c=await caches.open(C),K=new Set(F.map(u=>full(u).href));
 for(const r of await c.keys()){
  const u=new URL(r.url),v=u.searchParams.get('v'),m=/\/m-(\w+)-\d+\.webp$/.exec(u.pathname);
  if(u.origin==location.origin&&v&&!K.has(u.href)&&!(m&&MH[m[1]]==v))await c.delete(r)
 }
};
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tteugaebang-')&&x!=C).map(x=>caches.delete(x)))).then(old).catch(()=>{}).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!='GET'||u.pathname.startsWith('/api/'))return;
 const mine=u.origin==location.origin,lib=/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host);
 if(!mine&&!lib)return;
 const net=()=>fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x});
 if(mine&&HD.test(u.pathname)&&u.searchParams.has('v'))return e.respondWith(caches.match(r).then(x=>x||net()));
 e.respondWith(mine?net().catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))):caches.match(r).then(x=>x||net()))
});
// 알람: 신호만 오면 이 폰에 적어둔 알람에서 지금 것을 찾아 보여준다
self.addEventListener('push',e=>e.waitUntil((async()=>{
 let a,B=[];
 try{
  const l=await(await(await caches.open('tteu-al')).match('al.json')).json(),
  n=Date.now(),
  d=q=>{if(q.du)return Math.abs(q.at-n)/6e4;const t=new Date(),v=Math.abs(t.getHours()*60+t.getMinutes()-q.m);return Math.min(v,1440-v)};
  const c=l.filter(q=>d(q)<16).sort((x,y)=>d(x)-d(y));
  a=c[0];
  if(a?.du)B=c.slice(1).filter(q=>q.du)
 }catch(x){}const h=a?Math.floor(a.m/60):0;
 const mm=a?String(a.m%60).padStart(2,'0'):'',
 W=L=='en'?["Ding! Time's up",a&&`Your ${h%12||12}:${mm} ${h<12?'AM':'PM'} alarm`,'Knitwood alarm']:L=='ja'?['チリン、時間ですよ',a&&`${h<12?'午前':'午後'}${h%12}時${a.m%60?a.m%60+'分':''}のアラームです`,'あみもりのアラームです']:['따르릉, 시간 됐어요',a&&`${h<12?'오전':'오후'} ${h%12||12}시${a.m%60?` ${a.m%60}분`:''} 알람이에요`,'뜨숲 알람이에요'];
 for(const q of B)await self.registration.showNotification(q.n,{tag:'du'+q.n,icon:'icon-192.png',body:L=='en'?'From Knitwood':L=='ja'?'あみもりからのお知らせです':'뜨숲에서 알려 드려요'});
 await self.registration.showNotification(a?.n||W[0],{
  tag:'al',
  renotify:true,
  requireInteraction:true,
  vibrate:[300,150,300,150,300,150,600],
  icon:'icon-192.png',
  body:a?.du?L=='en'?'From Knitwood':L=='ja'?'あみもりからのお知らせです':'뜨숲에서 알려 드려요':W[1]||W[2]
 })
})()));
// 상단 알림을 누르면 앱으로, 단추를 누르면 그 일까지
self.addEventListener('notificationclick',e=>{
 const a=e.action;
 if(!a)e.notification.close();
 e.waitUntil((async()=>{
  const l=await self.clients.matchAll({type:'window',includeUncontrolled:true}),
  c=l.find(c=>new URL(c.url).pathname.startsWith(new URL(self.registration.scope).pathname));
  if(c){
   /* 한 단은 앱을 열지 않고 센다 */if(a=='row'&&c.visibilityState!='visible'){c.postMessage({tm:a});return}try{await c.focus()}catch(x){}if(a)c.postMessage({tm:a});
   return
  }
  await self.clients.openWindow('./'+(a?'#tm='+a:''))
 })())
});
