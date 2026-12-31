// 인터넷이 없어도 열리게. 판 번호가 붙은 파일은 깔 때 내용을 확인해 두고 폰에서 바로 꺼낸다(켤 때마다 다시 묻지 않는다).
// 첫 문서만 인터넷에서 먼저 받는다. 그래서 새 판은 여전히 먼저 온다. 1초 안에 안 오면 폰에 있는 것으로 연다.
const L=new URL(location).searchParams.get('l')||'ko',
X=L=='ko'?'':'.'+L,
C='tteugaebang-v90',
// 수업 그림. 처음 깔 때는 받지 않고 수업을 열 때 받는다(첫 데이터를 7MB쯤 아낀다). 새 판이 나와도 여기 있는 번호 그대로면 지우지 않는다. 번호는 tools/build.py가 붙인다
PICS='@그림목록@',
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
 'hello-bg.jpg?v=1','hello-h1.png?v=1','hello-h2.png?v=1','hello-h3.png?v=1','hello-h4.png?v=1','hello-h5.png?v=1','hello-h6.png?v=1','hello-h7.png?v=1','hello-k1.png?v=1','hello-k2.png?v=1','hello-k3.png?v=1','hello-k4.png?v=1','hello-k5.png?v=1','hello-k6.png?v=1','hello-k7.png?v=1','hello-s'+(X||'.ko')+'.png?v=1','hello-t'+(X||'.ko')+'.png?v=1',
 'icon-192.png?v=@판@',
 'icon-192.png',
 'icon-512.png',
 'icon-mask.png',
 ...['deol','doto','somae','namu','dochi','jatu','neurin'].flatMap(n=>['s','kb','b','r','st','l','h','hb'].map(q=>`f-${n}-${q}.png?v=2`))
],
// 수업 그림과 소리는 쓸 때 받는다. 받은 뒤에는 번호가 바뀔 때까지 폰에 둔다
LZ=['knit.m4a?v=@소리:knit@','fire.m4a?v=@소리:fire@',...PICS.split(' ').map(n=>(n=n.split('.'),'h-'+n[0]+'.webp?v='+n[1]))],
MH='@움직임번호@',
HD=/\.(webp|m4a)$/,
// 이 판 파일들의 내용 번호. tools/build.py 가 넣는다. 받아 온 것이 이 번호와 다르면(서버가 판을 바꾸는 몇 초 사이에 옛 파일이 섞여 오면) 깔지 않고 다음에 다시 받는다
SUM='@내용번호@',
WAIT=1000;
const sum=async x=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',await x.clone().arrayBuffer()))].slice(0,5).map(b=>b.toString(16).padStart(2,'0')).join('');
// 그림과 소리는 주소에 내용 번호가 붙는다. 이미 받은 것은 다시 받지 않는다
const full=u=>new URL(u,location),ok=u=>HD.test(full(u).pathname);
// 새 판에서 바뀐 수업 그림: 이 폰에 있던 것만 새로 받아 둔다. 그래야 인터넷 없이도 보던 수업이 그대로 열린다
const redo=async c=>{
 const Q=[];
 for(const r of await c.keys()){
  const m=/\/(h-\w+\.webp)$/.exec(new URL(r.url).pathname),n=m&&LZ.find(x=>x.startsWith(m[1]+'?'));
  if(n&&!Q.includes(n)&&!await c.match(n))Q.push(n);
  const q=/\/m-(\w+)-(\d+)\.webp$/.exec(new URL(r.url).pathname),w=q&&MH[q[1]]&&`m-${q[1]}-${q[2]}.webp?v=${MH[q[1]]}`;
  if(w&&!Q.includes(w)&&!await c.match(w))Q.push(w)
 }
 for(const n of Q)await c.add(n).catch(()=>{})
};
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{const N=[];for(const u of F)if(!ok(u)||!await c.match(u))N.push(u);const G=await Promise.all(N.map(async u=>{const x=await fetch(u,{cache:'no-cache'}),n=u.split('?')[0],k=SUM[n];if(!x.ok)throw Error(u);if(k&&await sum(x)!=k)throw Error('mix '+u);if((n=='./'||n=='index.html')&&!(await x.clone().text()).includes('load.js?v=@판@'))throw Error('mix '+u);return[u,x]}));for(const[u,x]of G)await c.put(u,x);await redo(c).catch(()=>{})}).then(()=>self.skipWaiting())));
// 지난 판의 파일은 폰에서 지운다. 새 그림을 아직 못 받았으면 옛 그림을 남겨 둔다
const old=async()=>{
 const c=await caches.open(C),K=new Set([...F,...LZ].map(u=>full(u).href));
 for(const r of await c.keys()){
  const u=new URL(r.url),v=u.searchParams.get('v'),m=/\/m-(\w+)-(\d+)\.webp$/.exec(u.pathname),h=/\/(h-\w+\.webp)$/.exec(u.pathname),n=h?LZ.find(x=>x.startsWith(h[1]+'?')):m&&MH[m[1]]&&`m-${m[1]}-${m[2]}.webp?v=${MH[m[1]]}`;
  if(u.origin==location.origin&&v&&!K.has(u.href)&&!(m&&MH[m[1]]==v)&&!(n&&!await c.match(n)))await c.delete(r)
 }
};
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tteugaebang-')&&x!=C).map(x=>caches.delete(x)))).then(old).catch(()=>{}).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!='GET'||u.pathname.startsWith('/api/'))return;
 const mine=u.origin==location.origin,lib=/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host);
 if(!mine&&!lib)return;
 const net=()=>fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x});
 if(mine&&HD.test(u.pathname)&&u.searchParams.has('v'))return e.respondWith(caches.match(r).then(x=>x||net().catch(z=>caches.match(r,{ignoreSearch:true}).then(y=>{if(y)return y;throw z}))));
 // 판 번호가 붙은 내 파일: 깔 때 확인해 둔 것을 바로 준다. 없으면(새 판이 막 나온 때) 인터넷에서 받는다. 코드 파일은 여기서 담지 않는다(확인은 깔 때만 한다)
 if(mine&&u.searchParams.has('v'))return e.respondWith(caches.match(r).then(x=>x||(SUM[u.pathname.split('/').pop()]?fetch(r):net()).then(x=>{if(x.status>=500)throw x;return x}).catch(z=>caches.match(r,{ignoreSearch:true}).then(y=>{if(y)return y;if(z instanceof Response)return z;throw z}))));
 const back=()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'));
 // 첫 문서: 인터넷이 먼저. WAIT 안에 안 오면 폰에 있는 것으로 열고, 늦게 온 것은 다음을 위해 담아 둔다. 서버가 고장 답(500번대)을 줘도 폰에 있는 것으로 연다
 if(mine&&r.mode=='navigate')return e.respondWith(new Promise((ok,no)=>{
  let d=0;
  const p=net().then(x=>{if(x.status>=500)throw x;return x}),t=setTimeout(()=>back().then(x=>{if(x&&!d){d=1;ok(x)}}),WAIT);
  e.waitUntil(p.catch(()=>{}));
  p.then(x=>{clearTimeout(t);if(!d){d=1;ok(x)}},z=>{clearTimeout(t);if(!d)back().then(x=>{d=1;x?ok(x):z instanceof Response?ok(z):no(z)})})
 }));
 e.respondWith(mine?net().catch(back):caches.match(r).then(x=>x||net()))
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
