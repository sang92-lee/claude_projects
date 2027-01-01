// 인터넷이 없어도 열리게. 판 번호가 붙은 파일은 깔 때 내용을 확인해 두고 폰에서 바로 꺼낸다(켤 때마다 다시 묻지 않는다).
// 첫 문서만 인터넷에서 먼저 받는다. 그래서 새 판은 여전히 먼저 온다. 1초 안에 안 오면 폰에 있는 것으로 연다.
const L=new URL(location).searchParams.get('l')||'ko',
X=L=='ko'?'':'.'+L,
C='tteugaebang-v90',
// 수업 그림. 처음 깔 때는 받지 않고 수업을 열 때 받는다(첫 데이터를 7MB쯤 아낀다). 새 판이 나와도 여기 있는 번호 그대로면 지우지 않는다. 번호는 tools/build.py가 붙인다
PICS='q1.bd0f4 q2.c5fb1 q3.c7621 q4.b9dc2 q5.ac3cf q6.bddb0 ta1.f9d9b ta2.3b40e ta3.cf474 ta3a.4a5f1 ta4.899c8 ta4a.28729 ta4w.597a6 ta4x.705ff ta4y.a2e03 ta5.6f224 ta5b.18050 ta6.e5b37 tb1.6458f tb10.ec676 tb11.71b08 tb12.ff036 tb13.3c2bc tb2.0eb8b tb2a.f16c5 tb2c.e73c8 tb2d.98067 tb2e.ad299 tb3.c110f tb4.989b5 tb4a.a800f tb5.90b7d tb6.c3c52 tb7.c3c52 tb8.9e8cf tb9.5cee5 tc2.62c40 tc4.a03ae tc4b.805a6 tc5.783f1 tc5b.69c36 tc6.b1fe1 tc6b.6da86 tc7.3568c td1.772c7 td10.38eed td1x.4e501 td1y.5dbb7 td2.59b72 td3.9672b td3b.2aaea td3c.7772c td4.6093b td5.818d7 td5a.4d0c2 td5b.97144 td5c.7ee10 td6.2636e td6n.2636e td7.01ca9 td8.cb993 td9.6e351 td9a.e8565 td9b.29347 td9c.1c5b3 td9d.cf361 td9e.579fc td9f.88603 td9g.081ac td9h.75f08 te0.fd1f7 te0a.105c1 te0b.6c76e te0x.81699 te1.a3aa6 te1g.5049d te1m.03ba8 te2.f7958 te2a.be5bc te2b.4056a te2h.d1558 te2i.7296f te2x.81ce7 te2y.d98c4 te3.6aaf8 te3a.b2c29 te3b.802bf te3x.34e1b te4.217ee te4b.3bdfc te4c.a00b2 te5.b620e tf0a.c6980 tf0b.2974e tf0c.51014 tf0x.64e2c tf1.c868b tf1c.cccbe tf1g.a2aa0 tf1m.8f462 tf1u.272ca tf1v.15ef0 tf1y.8160c tf2.3ea1e tf2a.20d0f tf2b.ca25c tf2h.0a69c tf2i.86032 tf2p.94328 tf2x.aaae5 tf2y.621d9 tf3.c8b2c tf3a.fb51b tf3b.b09ab tf3w.a6a3d tf4.6142b tf4b.b1977 tf4c.e5fda tf5.76693 tf6.0387a tf7.5dfb3 tf8.c786c tf8a.b2e14 tf8b.e6b22 tf8c.8ac17 tf8d.1c7ea tf8e.3a675 tf8f.af81c tf8g.c8efb tf8h.ed47d tf8w.ef4dc tg0a.40589 tg0b.8af0a tg0c.0559f tg0d.24510 tg0e.31c70 tg0f.cb6f3 tg0x.d5ba0 tg0y.edb0d tg1.ed7f7 tg10.3b8d8 tg1c.2e513 tg1g.8bb5d tg1m.8c252 tg2h.40c51 tg2p.2d434 tg2y.a2879 tg4.60c8b tg4b.7b1bb tg4c.d1528 tg4x.5d7b8 tg5.eb313 tg5b.b14b2 tg5c.3f7fb tg6.8c308 tg7.a0af8 tg8.176a3 tg9.c8c7a tg9a.77b34 tg9b.f963f tg9c.d43e9 tg9d.24ceb tg9e.fbedf tg9f.54cf4 tg9g.9cf73 tg9h.3a827 tg9i.2076b tg9j.a6209 tg9k.4334f tg9l.d7780 tg9w.6d74b th0a.e625f th0b.f15b1 th0c.8af55 th1.b5358 th1b.c4067 th1c.94e63 th2.cbdd2 th3.f175a th3b.76e9b th3c.d4048 th4.b7feb th4c.e65fe th5.ed386 ti1.8c322 ti1a.d0eea ti1b.d517b ti2.e3484 ti2b.21f9d ti2c.930f8 ti3.45919 ti4.b462b ti5.e47be ti5a.104a8 ti5b.a9286 ti6.3a1f3 ti6a.0b55e ti6b.52b5e ti7.da513 ti7b.4dd7d ti8.dcab7 ti9a.3461a ti9b.68975 ti9c.0387f ti9d.827c0 ti9e.bef39 ti9g.10ba0 tj1.635d1 tj1a.a5ff7 tj1b.d2a99 tj1c.3aaa8 tj1d.32c63 tj1e.cd58a tj1f.66424 tj1g.ef059 tj1h.6b438 tj1i.e4d31 tj1j.ad13c tj1k.f5473 tj1l.85eb1 tj1m.c6db3 tj1n.4a3c8 tj1o.3ea1f tj1p.22c79 tj1q.95171 tj1r.8eeb2 tj1r2.909da tj1s.84380 tj1t.7cfbe tj1u.d370f tj2.3915a tj2a.f0f8f tk1.f0bec tk10.9c3d4 tk2.f0bec tk2b.d85eb tk3.e9aa6 tk3b.2a195 tk3c.1daa4 tk4.4286b tk5.a9d5b tk6.d2c99 tk7.84d47 tk7b.db8b2 tk8.be8af tk8a.b6a87 tk9.8c56f tk9b.c8f80 tl1.7513f tl10.f25c4 tl2.f2c5c tl3.f4ffa tl4.4f5a9 tl5.4cb02 tl6.21c30 tl7.d905a tl8.43d5f tl8b.3f444 tl8c.da736 tl9.7e2b9 tl9b.830fb tm1.60ca3 tm10.ee3b0 tm10a.623f8 tm11.070b4 tm11b.1a669 tm12.13e84 tm12a.2e66d tm13.9d718 tm13a.06ff4 tm13b.ad3f0 tm14.31332 tm15.77cdd tm15a.4e689 tm15b.c0080 tm15c.9d17a tm15d.3c516 tm15e.6f1b4 tm15f.eb880 tm15g.cb984 tm15h.1ded5 tm16.2b35e tm17.7f73a tm17a.aabde tm17b.57121 tm17c.3877e tm17d.f5c98 tm17e.b9036 tm17n.c5b54 tm17x.e40c2 tm18.d9251 tm2.7b7ae tm2b.ef9a2 tm3.4d978 tm4.deed9 tm5.1e971 tm6.1eee0 tm7.e646f tm7b.763e2 tm8.dd9d6 tm8a.caa04 tm8b.4d238 tm8h.0b8b4 tm9.9ade2 tm9h.727dc tn0a.3a35b tn0b.20adf tn1.13664 tn10.542dd tn10b.9ccc9 tn11.1bb13 tn11a.f4198 tn12.1ec6c tn12a.2503b tn12b.76ff7 tn13.8674e tn14.10b0b tn15.7cfe8 tn16.6bc28 tn17.59820 tn18.93eb8 tn19.05914 tn2.bf80a tn20.46dc3 tn20b.6d25e tn21.71f02 tn22a.a85e7 tn22b.cab89 tn22c.30fbc tn22d.92511 tn3.82117 tn4.99cb5 tn5.e9117 tn6.0e978 tn6a.35137 tn6p.7f046 tn7.0b282 tn7a.89368 tn8.b4081 tn8a.151c3 tn8b.ebf31 tn9.12e77 tq1u.06902 tq1v.3fb11 tq1y.89ada tq2.5e922 tq2a.4e6be tq2b.f074c tq2i.d88dd tq2x.e8072 tq3.cc62a tq3a.73df4 tq3b.ca953 tq3w.cbb8a ts1.a4e65 ts1a.46808 ts1b.4002a ts1c.d654c ts1d.979a8 ts1e.c88d2 ts1f.7b00c ts1g.69672 ts1h.8caa7 ts2.8119e ts2a.40ca9 ts2b.e99d6 ts2f.8119e ts2x.6c4a1',
F=[
 './',
 'index.html',
 'style.css?v=238',
 'boot.js?v=238',
 'hello.js?v=238',
 'load.js?v=238',
 'roomart.js?v=238',
 ...['art','doodle','work','stash','draw','nap','town','room','tree','dex','mini','camp','live','app','more','ham','nat','coco','alarm','learn','share','help'].map(n=>n+X+'.js?v=238'),
 'manifest'+X+'.webmanifest',
 'hello-bg.jpg?v=1','hello-h1.png?v=1','hello-h2.png?v=1','hello-h3.png?v=1','hello-h4.png?v=1','hello-h5.png?v=1','hello-h6.png?v=1','hello-h7.png?v=1','hello-k1.png?v=1','hello-k2.png?v=1','hello-k3.png?v=1','hello-k4.png?v=1','hello-k5.png?v=1','hello-k6.png?v=1','hello-k7.png?v=1','hello-s'+(X||'.ko')+'.png?v=1','hello-t'+(X||'.ko')+'.png?v=1',
 'icon-192.png?v=238',
 'icon-192.png',
 'icon-512.png',
 'icon-mask.png',
 ...['deol','doto','somae','namu','dochi','jatu','neurin'].flatMap(n=>['s','kb','b','r','st','l','h','hb'].map(q=>`f-${n}-${q}.png?v=2`))
],
// 수업 그림과 소리는 쓸 때 받는다. 받은 뒤에는 번호가 바뀔 때까지 폰에 둔다
LZ=['knit.m4a?v=a737e','fire.m4a?v=5fabc',...PICS.split(' ').map(n=>(n=n.split('.'),'h-'+n[0]+'.webp?v='+n[1]))],
MH={ta3:'17107',ta4:'17b53',ta5:'fe6d2',td2:'815fa',tb5:'bef29',td5b:'7f767',td3:'07ed3',th4:'f51ba',tf4:'c6aef',tg4:'96fcf',tg5:'12da4',ti2:'41948',tj1d:'25db1',tc4:'87cca',te1:'94639',tb2:'6b87b',te2a:'8df9e',te3:'d0010',te4:'36dbd',tf2a:'530dd',tf2s:'f05bb',tf3:'88e06',tq2s:'e57de',tq2a:'d35a1',tq3:'13ff7',tk7:'1d26e',tl6:'e3530',tm9:'0aa85',tm12:'47015',tm14:'0012f',tn7:'e4df4'},
HD=/\.(webp|m4a)$/,
// 이 판 파일들의 내용 번호. tools/build.py 가 넣는다. 받아 온 것이 이 번호와 다르면(서버가 판을 바꾸는 몇 초 사이에 옛 파일이 섞여 오면) 깔지 않고 다음에 다시 받는다
SUM={"alarm.en.js":"4a046d47a9","alarm.ja.js":"f736d2e034","alarm.js":"a662c83dae","app.en.js":"5b77d1f05e","app.ja.js":"9e938e278d","app.js":"23877faedd","art.en.js":"e34e4c0631","art.ja.js":"065f4295e0","art.js":"eab085a109","boot.js":"d91a04f028","camp.en.js":"658eeb1ab8","camp.ja.js":"7a4e0bfecf","camp.js":"5aa702559e","coco.en.js":"05b49e2999","coco.ja.js":"fd80b2dfb1","coco.js":"5ba9dbdd41","dex.en.js":"36ee543a70","dex.ja.js":"86d8446e07","dex.js":"ccd6f5e5ea","doodle.en.js":"2637dc46cf","doodle.ja.js":"6fb13d4f80","doodle.js":"4dc81934a6","draw.en.js":"99c666c46c","draw.ja.js":"6ebae14363","draw.js":"486c01ae8d","ham.en.js":"5c32213e11","ham.ja.js":"3d776b72b2","ham.js":"104214c989","hello.js":"364020a911","help.en.js":"98975c2e90","help.ja.js":"3c5bafffa6","help.js":"a0c4ab7cb9","learn.en.js":"9f870c199c","learn.ja.js":"82f69c7dec","learn.js":"5300add403","live.en.js":"3a10e0b355","live.ja.js":"6cd955f608","live.js":"3cf8a8c80d","load.js":"1f4057de34","mini.en.js":"ca8102ce6e","mini.ja.js":"ca8102ce6e","mini.js":"ca8102ce6e","more.en.js":"223353af73","more.ja.js":"d414f97e94","more.js":"9b3f90764e","nap.en.js":"7c4c223f3c","nap.ja.js":"20181b6978","nap.js":"387f0b5798","nat.en.js":"f4b59e2510","nat.ja.js":"4107867a19","nat.js":"cc461217d6","room.en.js":"468833326b","room.ja.js":"8418a486e0","room.js":"3e91113f8a","roomart.js":"6104c1c7b3","share.en.js":"fd6951a2b5","share.ja.js":"437ac669e3","share.js":"9363650844","stash.en.js":"3941a439f3","stash.ja.js":"ba913a2939","stash.js":"9c5c5b8ab1","style.css":"1d2650238a","town.en.js":"0df9055838","town.ja.js":"e2a090a9e0","town.js":"a7c12a32d9","tree.en.js":"ddcd0d77e3","tree.ja.js":"679c90aadc","tree.js":"7b206c618c","work.en.js":"e07e8c5c41","work.ja.js":"cb110170a8","work.js":"cc88352b00"},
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
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{const N=[];for(const u of F)if(!ok(u)||!await c.match(u))N.push(u);const G=await Promise.all(N.map(async u=>{const x=await fetch(u,{cache:'no-cache'}),n=u.split('?')[0],k=SUM[n];if(!x.ok)throw Error(u);if(k&&await sum(x)!=k)throw Error('mix '+u);if((n=='./'||n=='index.html')&&!(await x.clone().text()).includes('load.js?v=238'))throw Error('mix '+u);return[u,x]}));for(const[u,x]of G)await c.put(u,x);await redo(c).catch(()=>{})}).then(()=>self.skipWaiting())));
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
