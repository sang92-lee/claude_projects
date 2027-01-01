// 안드로이드 앱(위젯, 상단 알림)과 잇는 곳. 앱 안에서 열렸을 때만 움직인다
const NV=window.TteuNative,NVX=!!NV?.hear;
let nvS='',nvP='',nvT,nvReady=0,nvTi={k:'',u:''};
const nvMe=async p=>{
 const c=await bake(`<svg viewBox="-60 -166 120 184">${critter(S.me.kind,S.me.color,{yarn:p?pcol(p):'#C24D6B',cloth:S.me.cloth,acc:S.me.acc,sz:S.me.sz,len:26,seed:5})}</svg>`,360,552);
 return c.toDataURL('image/png').split(',')[1]
};
function nvPush(){
 if(!NV||!nvReady)return;
 clearTimeout(nvT);
 nvT=setTimeout(async()=>{
  const tk=S.tt?.on;
  if(TTL[tk]&&nvTi.k!=tk&&typeof ttlPng=='function'){nvTi={k:tk,u:''};ttlPng(tk).then(u=>{if(nvTi.k==tk&&u){nvTi.u=u;nvPush()}}).catch(()=>{})}
  const t=S.timer,
  p=t?P(t.pid):cur(),
  o=JSON.stringify(p?{
   p:p.id,
   n:p.name,
   r:Math.round(p.rows*10)/10,
   u:U(p),
   g:p.goal||0,
   st:t&&t.pid==p.id?t.start:0,
   pe:t?0:S.rst||0,
   c:pcol(p),
   mk:(p.marks||[]).map(m=>[mkR(p,m),m.text]).filter(m=>m[0]<1e9&&m[0]>=p.rows-3).sort((a,b)=>a[0]-b[0]).slice(0,20),
   dn:'All done!',
   pc:U(p)=='cm'?0:p.pc?.at(-1)?.[1]||0,
   r0:t&&t.pid==p.id&&t.r0!=null?t.r0:-1,
   pu:pcU(),
   td:Math.round((S.days?.[dk()]?.[U(p)=='cm'?'cm':'rows']||0)*10)/10,
   tk:dk(),
   tt:TTL[S.tt?.on]?.n||'',
   tl:TTL[S.tt?.on]?.t||0,
   ti:TTL[tk]&&nvTi.k==tk?nvTi.u:''
  }:{p:''});
  if(o!=nvS){nvS=o;NV.setState(o)}
  const k=JSON.stringify([S.me,p&&pcol(p)]);
  if(k!=nvP){nvP=k;try{NV.setPic(await nvMe(p))}catch(e){}}
 },200)
}
// 앱을 닫아둔 동안 위젯에서 누른 것을 진짜 기록에 더한다. 누른 그 시각, 그 날짜로 적는다
function nvOps(){
 if(!NV||!nvReady)return;
 let L;
 try{L=JSON.parse(NV.take()||'[]')}catch(e){return}if(!L.length)return;
 okFix();
 let n=0,nm='';
 for(const{k,p:id,t}of L){
  const p=P(id);
  if(!p)continue;
  if(k=='row'){
   p.rows=r1(p.rows+1);
   rowsUp(p,1);
   p.lt=Math.max(p.lt||0,t);
   const q=ptNow(p);
   if(q)q.v=r1(q.v+1);
   const d=dk(t),uk=U(p)=='cm'?'cm':'rows',w=dayP(d,p),x=day(d);
   okAdd(p,1,t);
   x[uk]=r1((x[uk]||0)+1);
   S.ok.s=okSum();
   w.r=r1(w.r+1);
   useYarn(p,1);
   if(S.timer)S.timer.last=t;
   n++;
   nm=p.name
  }
  else if(k=='back'){
   if(p.rows<1)continue;
   p.rows=r1(p.rows-1);
   rowsUp(p,-1);
   const q=ptNow(p);
   if(q)q.v=Math.max(0,r1(q.v-1));
   const d=dk(t),uk=U(p)=='cm'?'cm':'rows',w=dayP(d,p),x=day(d);
   okAdd(p,-1,t);
   x[uk]=Math.max(0,r1((x[uk]||0)-1));
   S.ok.s=okSum();
   w.r=Math.max(0,r1(w.r-1));
   useYarn(p,-1);
   n--
  }
  else if(k=='stop'&&S.timer?.pid==id)commit(Math.max(S.timer.start,t));
  else if(k=='start'){if(S.timer&&S.timer.pid!=id)commit(t);if(!S.timer){S.cur=id;S.timer={pid:id,start:t,last:t,brk:t}}}
 }
 nvS='';
 save();
 if(!$('#sheet').open)render();
 if(BC)bcDraw();
 if(n>0&&!document.hidden)toast(U(P(L.at(-1).p))=='cm'?`Added the ${n}cm you counted while the app was closed`:`Added the ${n} row${(n)==1?'':'s'} you counted while the app was closed`)
}
if(NV){
 document.documentElement.classList.add('nat');
 const sv=save;
 save=()=>{sv();nvPush()};
 wake=on=>NV.awake(!!on);
 tmNote=async ask=>{if(ask&&S.timer)NV.askNotify();nvPush()};
 navigator.share=async o=>NV.share([o.text,o.url].filter(Boolean).join('\n'));
 window.nvInit=()=>{nvReady=1;nvOps();nvPush();setTimeout(nvNew,4000)};
 window.nvSaved=ok=>{if(ok){S.backup=Date.now();save()}toast(ok?'Saved as a file':'Couldn\'t save the file')};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)nvOps()})
}
Object.assign(WA,{nvPin(){NV?.pin?.()}});
// 앱 속 웹 창에는 읽기, 듣기, 복사가 없다. 앱이 가진 것을 같은 이름으로 끼워 두면 나머지 코드는 그대로 쓴다
if(NVX){
 let n=0,q=null;
 window.SpeechSynthesisUtterance=function(t){this.text=t};
 const sp={speak(u){const i='u'+(++n);q={i,u};NV.say(i,String(u.text),u.lang||'ko-KR')},cancel(){q=null;NV.hush()}};
 try{Object.defineProperty(window,'speechSynthesis',{configurable:true,value:sp})}catch(e){}
 window.nvSaid=i=>{if(q&&q.i==i){const u=q.u;q=null;u.onend?.()}};
 let R=null;
 const W={ko:'one row|next row|undo|take back|how many',en:'one row|next row|undo|take back|how many',ja:'一段|次の段|取り消し|戻して|何段'};
 window.SpeechRecognition=class{start(){R=this;this.L=[];NV.hear(this.lang,W[LANG]||W.ko)}abort(){if(R==this){R=null;NV.hearOff()}}};
 // part: 듣는 중 글자, final: 다 들은 글자. 웹 음성 인식이 주는 모양으로 바꿔 넘긴다
 window.nvHear=(k,l)=>{
  const r=R;
  if(!r)return;
  if(k=='ready')return;
  if(k=='part'||k=='final'){
   const i=r.L.length&&!r.L.at(-1).isFinal?r.L.length-1:r.L.length,x=[{transcript:l[0],confidence:.9}];
   x.isFinal=k=='final';
   r.L[i]=x;
   return r.onresult?.({resultIndex:i,results:r.L})
  }
  R=null;
  if(k!='end')r.onerror?.({error:k});
  r.onend?.()
 };
 window.nvKey=d=>mdRow(d);
 window.nvMedia=on=>{if(!on&&MD.on){S.opt.md=false;save();mdOff();toast('Screen-off counting is off')}};
 const cp=async t=>{if(!NV.copy(String(t)))throw 0};
 try{if(navigator.clipboard)navigator.clipboard.writeText=cp;else Object.defineProperty(navigator,'clipboard',{value:{writeText:cp}})}catch(e){}
 // 폰 맨 위 상태 줄을 지금 화면 맨 윗줄 색에 맞춘다
 let bc='',bt=0;
 const hx=c=>{const m=c.match(/[\d.]+/g);return m&&(m.length<4||+m[3]>.95)?'#'+m.slice(0,3).map(v=>(+v|0).toString(16).padStart(2,'0')).join(''):''};
 const bar=()=>{if(document.hidden||typeof BC=='undefined')return;const c=tpCol();if(c&&c!=bc){bc=c;NV.bar(c)}};
 window.nvBar=()=>{clearTimeout(bt);bt=setTimeout(bar,120)};
 new MutationObserver(nvBar).observe(document.body,{childList:true,subtree:false,attributes:true,attributeFilter:['class']});
 setInterval(bar,3000);
 nvBar()
}
// 폰 맨 위 상태 줄에 쓸 색: 뜨기 화면은 방 벽 색, 나머지는 바탕색
// 벽 색은 방 그림에서 점 하나를 읽어 안다. 점 하나를 읽어도 방 그림 전체를 그래픽 칩에서 가져와야 해서(큰 폰은 10MB쯤) 무겁다.
// 그래서 벽 색이 달라질 수 있는 때(방 배경을 새로 구웠거나 타이머 어둡기가 바뀜: rmTopK)와 그림 크기가 바뀐 때만 읽고, 그 밖에는 읽어 둔 색을 쓴다(예전에는 3~4초마다 읽었다)
let tpK=null,tpC='';
const tpX=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
tpX.canvas.width=tpX.canvas.height=1;
function tpCol(){
 const hx=c=>{const m=c.match(/[\d.]+/g);return m&&(m.length<4||+m[3]>.95)?'#'+m.slice(0,3).map(v=>(+v|0).toString(16).padStart(2,'0')).join(''):''};
 if(BC?.classList.contains('dim'))return'#120d10';
 let e=BC||(tab=='town'?$('.town'):document.body),c='';
 const r=!BC&&tab=='home'&&$('.room canvas');
 if(r&&r.width>9){
  const K=rmTopK+'|'+r.width;
  // 아직 안 그려진 그림(투명)은 적어 두지 않는다. 다음에 다시 읽는다
  if(tpK!==K){tpK=null;tpC='';try{tpX.drawImage(r,r.width*.97|0,1,1,1,0,0,1,1);const d=tpX.getImageData(0,0,1,1).data;if(d[3]>240){tpC=hx(`rgb(${d[0]},${d[1]},${d[2]})`);tpK=K}}catch(x){}}
  if(tpC)return tpC
 }
 while(e&&!c){c=hx(getComputedStyle(e).backgroundColor);e=e.parentElement}
 return c
}
if(!window.TteuNative?.bar){
 let c0='';
 const m=$('meta[name="theme-color"]'),f=()=>{if(document.hidden||typeof BC=='undefined')return;const c=tpCol();if(c&&c!=c0)m.content=c0=c};
 let t=0;
 new MutationObserver(()=>{clearTimeout(t);t=setTimeout(f,200)}).observe(document.body,{childList:true,attributes:true,attributeFilter:['class']});
 setInterval(f,4000);
 setTimeout(f,900)
}
// 예전 앱을 쓰고 있으면 새로 받는 길을 알려 준다
const nvOld=t=>sheet(`<h2>Please get the new app</h2><p class="muted">${t} Install it over the current app. Your log stays.</p><button class="btn main wd" data-a="apk">Get the new app</button>`);

// 예전 앱 파일을 쓰는 사람에게 새 앱 파일을 한 번만 알린다 (앱의 위젯 판 번호가 4보다 작을 때. 4부터 알림이 새 모양이고 쉬는 화면에서 밝기를 낮춘다)
function nvNew(){
 if(!NV||(NV.wv?NV.wv():1)>=4||S.opt.wv>=4||!S.projects.length||$('#sheet').open)return;
 S.opt.wv=4;save();
 sheet(`<h2>The notification got a new look</h2><p>The notification that stays at the top of your phone while you knit now shows the time big, and you can tell at a glance whether you're knitting or on a break. Install the new app file to get it. Your records stay as they are.</p><div class="row"><button class="btn main" data-a="apk">Get the new app file</button></div>`)
}
