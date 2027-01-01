/* ---------- 알람: 벽시계를 누르면 맞춘다. 앱이 열려 있으면 앱이, 닫혀 있으면 서버가 폰을 깨워서 울린다 ---------- */
// 알람은 폰마다 따로다. 이름은 이 폰에만 두고, 서버에는 울릴 시각만 보낸다
let AL=(()=>{try{const a=JSON.parse(localStorage.getItem('tteu-al'));if(Array.isArray(a?.l))return a}catch(e){}return{l:[],p:0}})(),
alR=null,
alE=0,
alS=0,
alL=0,  // 지금 가락을 되풀이하는 중인가(1분). 끝나면 알람 창은 남아도 소리 장치는 놓아준다
alQ=0;
const alT=m=>{const h=Math.floor(m/60);return m%60?`${h%12||12}:${String(m%60).padStart(2,'0')} ${h<12?'AM':'PM'}`:`${h%12||12} ${h<12?'AM':'PM'}`},
alM=t=>{const d=new Date(t);return d.getHours()*60+d.getMinutes()};
const alNext=(m,n=Date.now())=>{const d=new Date(n);d.setHours(Math.floor(m/60),m%60,0,0);if(d<=n)d.setDate(d.getDate()+1);return+d};
const alOns=()=>AL.l.filter(a=>a.on).sort((a,b)=>a.at-b.at),
alNat=()=>!!window.TteuNative?.due,
alCan=()=>alNat()||'Notification'in window&&'PushManager'in window&&!!navigator.serviceWorker;
const alIn=t=>{const m=Math.max(1,Math.round((t-Date.now())/6e4)),h=Math.floor(m/60);return h?`${h} hr${m%60?` ${m%60} min`:''}`:`${m} min`};
function alSave(){
 try{localStorage.setItem('tteu-al',JSON.stringify(AL))}catch(e){}caches?.open('tteu-al').then(c=>c.put('al.json',new Response(JSON.stringify([...AL.l,...dueAl()])))).catch(()=>{})
}
const b64u=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
// 서버에 울릴 시각을 맡긴다. 허락이 없거나 안 되는 폰이면 앱이 열려 있을 때만 울린다
async function alSync(ask){
 const id=++alQ;
 try{
  if(!alCan())return AL.p=0;/* 안드로이드 앱은 폰 알람에 맡긴다 */if(alNat()){
   if(ask&&!TteuNative.canNotify()&&(alOns().length||dueAl().length)){alAk=1;TteuNative.askNotify()}
   TteuNative.due(JSON.stringify([...alOns().map(a=>({at:a.at,n:a.n||'Ring ring, it\'s time',b:alT(a.m),k:1,r:a.r?1:0})),...dueAl().map(a=>({at:a.at,n:a.n}))].sort((a,b)=>a.at-b.at).slice(0,20)));
   return AL.p=TteuNative.canNotify()?1:0
  }
  if(ask&&Notification.permission=='default')await Notification.requestPermission();
  if(Notification.permission!='granted')return AL.p=0;
  fkey();
  const g=await navigator.serviceWorker.ready,l=[...alOns(),...dueAl()].sort((a,b)=>a.at-b.at).slice(0,20);
  let s=await g.pushManager.getSubscription();
  if(!s){if(!l.length)return 0;s=await g.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u((await api('vapid')).k)})}
  if(id!=alQ)return AL.p;
  await api('alarm',{ep:s.endpoint,l:l.map(a=>[a.at,a.r?1:0])});
  AL.p=1;
  return 1
 }catch(e){return AL.p=0}finally{alSave();const n=$('#alw');if(n&&id==alQ)n.innerHTML=alWhy()}
}
let alAk=0;
const alWhy=()=>AL.p?'Rings even when the app is closed. If your phone is on silent, you\'ll only see the notification.':alNat()?alAk>1?'Turn on Knitwood notifications in your phone settings and it\'ll ring even when closed. For now it only rings while open.':'<button type="button" class="lkp" data-i="bell" data-a="alAsk">Ring even when closed</button>':window.TteuNative?'For now it only rings while Knitwood is open. <button type="button" class="lk" data-a="apk">Get the new app and</button> it rings even when closed.':!alCan()?/iPhone|iPad/.test(navigator.userAgent)&&!isApp()?'For now it only rings while Knitwood is open. Add it to your home screen and it\'ll ring when closed too.':'In this app, alarms only ring while Knitwood is open.':Notification.permission=='denied'?'Turn on Knitwood notifications in your phone settings and it\'ll ring even when closed. For now it only rings while open.':'<button type="button" class="lkp" data-i="bell" data-a="alAsk">Ring even when closed</button>';
const alRow=a=>`<div class="gr alr"><button type="button" class="alx" data-a="alDel" data-id="${a.id}" aria-label="Delete ${alT(a.m)} alarm"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></button><span><b>${alT(a.m)}</b><small>${a.r?'Every day':a.on?`In ${alIn(a.at)}`:'Once, off'}${a.n?`, ${esc(a.n)}`:''}</small></span><button type="button" class="als" role="switch" aria-checked="${!!a.on}" aria-label="${alT(a.m)} alarm" data-a="alTg" data-id="${a.id}"><i></i></button></div>`;
const alList=()=>AL.l.length?`<h3>Your alarms</h3><div class="grp">${[...AL.l].sort((a,b)=>b.on-a.on||a.at-b.at).map(alRow).join('')}</div>`:'';
function alSheet(){
 const d=new Date(),m=alM(d);
 sheet(`<h2>Alarm</h2><p class="muted">It's ${alT(m)} now.</p><h3>In a little while</h3><div class="alq">${[[10,'10 min'],[20,'20 min'],[30,'30 min'],[60,'1 hour']].map(([n,t])=>`<button type="button" class="btn" data-a="alAft" data-id="${n}">${t}</button>`).join('')}</div>
 <h3>Pick a time</h3><form data-al="1" class="alf"><div class="alt"><input type="time" name="t" required aria-label="Alarm time" value="${String(Math.floor((m+60)/60)%24).padStart(2,'0')}:00">${pick('alr',0,[[0,'Once'],[1,'Every day']])}</div><input name="n" maxlength="16" autocomplete="off" aria-label="What's this alarm for" placeholder="What's it for? (optional)"><button class="btn main wd">Set alarm</button></form><div id="all">${alList()}</div><p class="muted" id="alw">${alWhy()}</p>`)
}
const alUI=()=>{const e=$('#all');if(e)e.innerHTML=alList()};
function alAdd(m,r,n,at){
 if(AL.l.length>=10){const o=AL.l.findIndex(a=>!a.on);if(o<0)return toast('You can have up to ten alarms. Please delete one you don\'t use');AL.l.splice(o,1)}
 const a={id:Math.random().toString(36).slice(2,8),m,r,n,on:1,at:at||alNext(m)};
 AL.l=AL.l.filter(q=>q.m!=m||q.r!=r||q.n!=n);
 AL.l.push(a);
 alSave();
 alUI();
 hap('ok');
 ac();
 toast(`Rings in ${alIn(a.at)}, at ${alT(m)}`);
 alSync(1)
}
document.addEventListener('submit',e=>{
 if(!e.target.dataset?.al)return;
 e.preventDefault();
 const f=e.target,[h,m]=f.t.value.split(':').map(Number);
 if(!(h>=0&&m>=0))return toast('Please pick a time');
 alAdd(h*60+m,+f.querySelector('[data-n=alr] [aria-pressed=true]').dataset.v,f.n.value.trim());
 f.n.value=''
});
Object.assign(A,{
 alSheet,
 alAsk:()=>alSync(1),
 alAft(n){const t=Date.now()+n*6e4;alAdd(alM(t),0,'',t)},
 alTg(id){
  const a=AL.l.find(a=>a.id==id);
  if(!a)return;
  a.on=a.on?0:1;
  if(a.on)a.at=alNext(a.m);
  alSave();
  alUI();
  hap(a.on?'ok':'tick');
  if(a.on)toast(`Rings in ${alIn(a.at)}`);
  alSync(a.on)
 },
 alDel(id,e,el){if(el&&!el.dataset.y){el.dataset.y=1;setTimeout(()=>delete el.dataset.y,4000);hap(8);return toast('Tap again to delete the alarm')}AL.l=AL.l.filter(a=>a.id!=id);alSave();alUI();hap('tick');toast('Alarm deleted');alSync()},
 alOff(){alStop()},
 alZz(){const a=alR;alStop();const t=Date.now()+6e5;if(a)alAdd(alM(t),0,a.n,t)}
});
// 오르골 같은 짧은 가락을 1분까지 되풀이한다
function alTune(){
 const N=[659,784,988,784,880,784,659,0];
 alE=performance.now()+3200;  // 마지막 음이 끝나는 때(2.7초 + 쉬던 소리 장치가 깨는 시간). 그때까지는 소리 장치를 쉬게 하지 않는다(alBusy)
 try{
  const c=ac(),t=c.currentTime+.03,l=c.createGain();
  l.gain.value=.16;
  l.connect(c.destination);
  N.forEach((f,i)=>{
   if(!f)return;
   for(const[k,v]of[[1,1],[2,.28],[4,.08]]){
    const o=c.createOscillator(),g=c.createGain(),s=t+i*.24;
    o.frequency.value=f*k;
    g.gain.setValueAtTime(0,s);
    g.gain.linearRampToValueAtTime(v,s+.008);
    g.gain.exponentialRampToValueAtTime(.001,s+1.100);
    o.connect(g).connect(l);
    o.start(s);
    o.stop(s+1.200)
   }
  })
 }catch(e){}
}
function alRing(a){
 alR=a;
 let d=$('#ring');
 if(!d){d=document.createElement('dialog');d.id='ring';d.addEventListener('cancel',e=>{e.preventDefault();alStop()});document.body.append(d)}
 d.innerHTML=`<svg viewBox="-40 -44 80 84" aria-hidden="true"><g class="rgb"><path d="M-22 26L-28 35M22 26L28 35" stroke="#8A5A34" stroke-width="6" stroke-linecap="round"/><circle cx="-19" cy="-27" r="10" fill="#F2B84B" stroke="#8A5A34" stroke-width="3"/><circle cx="19" cy="-27" r="10" fill="#F2B84B" stroke="#8A5A34" stroke-width="3"/><circle r="29" fill="#FFFAF5" stroke="#8A5A34" stroke-width="5"/><circle cx="-10" cy="-3" r="2.600" fill="#4B2E42"/><circle cx="10" cy="-3" r="2.600" fill="#4B2E42"/><path d="M-5 4q5 6 10 0" fill="none" stroke="#4B2E42" stroke-width="2.600" stroke-linecap="round"/><circle cx="-16" cy="5" r="4" fill="#F29AA5"/><circle cx="16" cy="5" r="4" fill="#F29AA5"/></g></svg><h2>${a.n?esc(a.n):'Ring ring, it\'s time'}</h2><p class="muted">${alT(a.m)}</p><button class="btn main wd" data-a="alOff">Stop</button><button class="btn wd" data-a="alZz">Again in 10 min</button>`;
 if(!d.open)d.showModal();
 nav();
 paint(d);
 backs();
 const go=n=>{if(alR!=a)return;if(n>=26)return void(alL=0);alL=1;alTune();hap([90,70,90,70,160]);alS=setTimeout(go,2300,n+1)};
 clearTimeout(alS);
 go(0);
 const shut=()=>navigator.serviceWorker?.getRegistration().then(async g=>{for(const n of await g?.getNotifications({tag:'al'})||[])n.close()}).catch(()=>{});
 shut();
 setTimeout(shut,4000)
}
function alStop(){alR=null;alL=0;clearTimeout(alS);const d=$('#ring');if(d?.open)d.close();nav();if('vibrate'in navigator)navigator.vibrate(0)}
function alTick(){
 const n=Date.now();
 let f=0;
 for(const a of AL.l){
  if(!a.on||a.at>n)continue;
  const late=n-a.at;
  f=1;
  if(a.r)a.at=alNext(a.m,n);
  else a.on=0;
  if(late<3e5)alRing(a);
  else if(!AL.p)toast(`You missed your ${alT(a.m)} alarm`)
 }
 if(f){alSave();alUI();alSync()}
}
setInterval(()=>{if(alOns()[0]?.at<=Date.now()&&document.visibilityState=='visible')alTick()},1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)alTick()});
// 시간대가 바뀌었거나 며칠 만에 열면 매일 알람을 다시 맞춘다
setTimeout(()=>{
 let c=0;
 for(const a of AL.l)if(a.on&&a.r&&a.at>Date.now()){const t=alNext(a.m);if(t!=a.at){a.at=t;c=1}}
 alTick();
 if(alOns().length||c)alSync()
},2500);
