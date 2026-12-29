// 인터넷이 없어도 열리게. 새 버전은 인터넷이 될 때 먼저 받아온다.
const L=new URL(location).searchParams.get('l')||'ko',
X=L=='ko'?'':'.'+L,
C='tteugaebang-v90',
// 미리 받아 두는 수업 그림. 여기 없는 그림은 볼 때 받는다. 번호는 tools/build.py가 붙인다
PICS='tk1.f0bec tk2.f0bec tk2b.d85eb tk3.e9aa6 tk3b.2a195 tk4.4286b tk5.a9d5b tk6.d2c99 tk7.84d47 tk7b.db8b2 tk8a.b6a87 tk8.be8af tk9.8c56f tk9b.c8f80 tk10.9c3d4 tl1.7513f tl2.f2c5c tl3.b7cc4 tl4.fc805 tl5.4c88c tl6.74dbf tl7.81352 tl8.2f34c tl8b.7561a tl8c.cdb15 tl9.a0a37 tl9b.60051 tl10.57c79 tm1.c881d tm2.85b65 tm2b.948d7 tm3.be0ba tm4.fe802 tm5.e077e tm6.8006d tm7.f4d02 tm7b.f7212 tm8.6083d tm8a.160bb tm8b.db347 tm9.a6f41 tm10a.f8219 tm10.0a25e tm11.95483 tm11b.c79dc tm12a.cf8b5 tm12.3d581 tm13a.58077 tm13.e5bcf tm13b.6b6ae tm14.84290 tm15a.45262 tm15b.4acb0 tm15c.55971 tm15.0476d tm16.7326d tm17a.7b93d tm17b.ecbcf tm17.41760 tm18.ce6ba tn1.13664 tn2.bf80a tn3.82117 tn4.99cb5 tn5.e9117 tn6a.35137 tn6.0e978 tn7a.89368 tn7.0b282 tn8.b4081 tn8a.151c3 tn8b.ebf31 tn9.12e77 tn10.542dd tn10b.9ccc9 tn11a.f4198 tn11.1bb13 tn12a.2503b tn12.1ec6c tn12b.76ff7 tn13.8674e tn14.10b0b tn15.346c5 ta1.f9d9b ta2.3b40e ta3.cf474 ta3a.4a5f1 ta4.899c8 ta4a.28729 ta4w.597a6 ta4x.705ff ta5.6f224 ta5b.18050 ta6.e5b37 tb1.6458f tb10.ec676 tb11.71b08 tb12.ff036 tb13.3c2bc tb2.0eb8b tb2a.f16c5 tb2b.1c926 tb3.c110f tb4.989b5 tb5.90b7d tb6.c3c52 tb7.c3c52 tb8.9e8cf tb9.5cee5 tc2.62c40 tc4.a03ae tc4b.805a6 tc5.783f1 tc5b.69c36 tc6.b1fe1 tc7.3568c td1.772c7 td1x.4e501 td1y.5dbb7 td2.59b72 td3.9672b td3b.2aaea td3c.7772c td4.6093b td5.818d7 td5a.4d0c2 td5b.97144 td5c.7ee10 td6.2636e td6n.2636e te0.fd1f7 te0a.105c1 te0b.6c76e te0x.81699 te1.a3aa6 te1m.4404c te2.f7958 te2a.4ccfa te2b.74d6f te2i.86c0e te2x.a5f85 te3.6aaf8 te3a.80d04 te3b.802bf te3x.e9974 te4.217ee te4b.3bdfc te4c.a00b2 te5.b620e tf0a.c6980 tf0b.2974e tf0c.51014 tf0x.64e2c tf1.c868b tf1c.cccbe tf1m.8f462 tf1u.272ca tf1v.15ef0 tf1y.8160c tf2.3ea1e tf2a.9f5f5 tf2b.d1fe0 tf2i.7b3db tf2x.4ad95 tf3.c8b2c tf3a.d5fe3 tf3b.bf989 tf4.6142b tf4b.b1977 tf4c.e5fda tf5.e5dbe tg0a.40589 tg0b.8af0a tg0c.0559f tg0d.24510 tg0e.31c70 tg0f.cb6f3 tg0x.d5ba0 tg0y.edb0d tg1.ed7f7 tg1c.2e513 tg1m.8c252 tg4.60c8b tg4b.7b1bb tg4c.d1528 tg5.a7feb tg5b.bd4d8 tg5c.2a1fd tg6.1d4b4 th1.b5358 th1b.c4067 th1c.94e63 th2.55f43 th3.0be7c th3b.9ef42 th3c.9af43 th4.c38e5 th4c.bf60c th5.82b2b ti1.eccb3 ti1a.b9f20 ti1b.f96f3 ti2.3c73f ti2b.e9a0c ti2c.f643c ti3.7109d ti4.a137c ti5.6d737 ti6.31ae3 ti7.c7083 ti8.e0070 tj1.27139 tj2.49f66 tq1u.06902 tq1v.3fb11 tq1y.89ada tq2.5e922 tq2a.4e6be tq2b.e58d3 tq2i.d88dd tq2x.967de tq3.cc62a tq3a.68b7d tq3b.6ae10 ts1.37b25 ts2.8119e ts2a.40ca9 ts2b.e99d6 ts2f.8119e ts2x.6c4a1 q1.bd0f4 q2.c5fb1 q3.c7621 q4.b9dc2 q5.ac3cf q6.bddb0 tc6b.6da86 tf2p.94328 tg2p.2d434 tn6p.7f046 tm15d.59f9e tm15e.a73b1 tm15f.ce96b tm15g.fe795 tm15h.6621d tm17n.0517d tk3c.1daa4 tn16.6bc28 tn17.f3086 tn18.93eb8 tn19.05914 tn20.46dc3 tn20b.6d25e tn21.1144c',
F=[
 './',
 'index.html',
 'style.css?v=180',
 'boot.js?v=180',
 'hello.js?v=180',
 'load.js?v=180',
 'roomart.js?v=180',
 ...['art','doodle','work','stash','draw','nap','town','room','tree','dex','mini','camp','live','app','more','ham','nat','coco','alarm','learn','share','help'].map(n=>n+X+'.js?v=180'),
 'manifest'+X+'.webmanifest',
 X?'hello'+X+'.jpg?v=180':'hello.jpg?v=66',
 ...PICS.split(' ').map(n=>(n=n.split('.'),'h-'+n[0]+'.webp?v='+n[1])),
 'icon-192.png?v=180',
 'icon-192.png',
 'icon-512.png',
 'icon-mask.png',
 'knit.m4a?v=a737e',
 'fire.m4a?v=5fabc'
],
MH={ta3:'17107',ta4:'eef20',ta5:'fe6d2',td2:'815fa',tb5:'bef29',td5b:'7f767',td3:'07ed3',th4:'f3b19',tf4:'c6aef',tg4:'96fcf',tg5:'e3140',ti2:'d190f',tc4:'87cca',te1:'94639',tb2:'6b87b',te2a:'125aa',te3:'ae664',te4:'36dbd',tf2a:'8068f',tf2s:'f05bb',tf3:'9efb1',tq2s:'e57de',tq2a:'68325',tq3:'a5e74',tk7:'1d26e',tl6:'34ebd',tm9:'a6e3b',tm12:'c4159',tm14:'36f1a',tn7:'e4df4'},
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
