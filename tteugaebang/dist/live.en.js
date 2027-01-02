'use strict';
/* ---------- 지금 접속한 사람들: 몇 명인지 세고, 숲을 걷는 모습을 서로 본다 ---------- */
// aw: 지금 숲에 있는 사람들(집 안이나 먼 곳이라 눈에 안 보여도). 이 사람들은 집 옆에 쉬는 모습으로 세우지 않는다
const LV={ws:null,n:0,m:new Map(),aw:new Set(),id:'',t:0,wait:0,px:null,sy:0};
const lvUrl=()=>location.origin.replace(/^http/,'ws')+API+'live';
function lvOpen(){
 if(LV.ws||dvOff||document.hidden||!navigator.onLine||Date.now()<LV.t)return;
 let w;
 try{w=new WebSocket(lvUrl())}catch(e){return}LV.ws=w;
 LV.t=Date.now()+(LV.wait=Math.min(9e4,(LV.wait||3000)*2));
 w.onopen=()=>{if(LV.dv)dvAsk();LV.dv=1;twOld();T.ask={};LV.wait=0;LV.px=null;LV.sy=0;lvHi()};
 w.onmessage=e=>{if(LV.ws==w)lvGet(e.data)};
 w.onclose=w.onerror=()=>{if(LV.ws!=w)return;LV.ws=null;LV.n=0;LV.m.clear();LV.aw.clear();lvShow()}
}
const lvSend=o=>{if(LV.ws?.readyState==1)LV.ws.send(JSON.stringify(o))},
lvKey=()=>(S.town?.id||'')+'|'+(S.acct||''),
lvHi=()=>{LV.hi=lvKey();LV.ok=0;lvSend({k:(S.town||S.acct)&&S.fk?S.fk:'',v:S.acct?dvId:''})};
function lvGet(s){
 let d;
 // 무엇이든 받았으면 연결이 살아 있다(연결 확인 ping 의 답 pong 도). campsLv 가 이 시각으로 소리 없이 죽은 연결을 가려낸다
 LV.po=Date.now();
 if(s=='pong')return;
 try{d=JSON.parse(s)}catch(e){return}if(d.out)return void setTimeout(()=>{if(S.acct)api('box?v='+(BX.v||0)).catch(()=>{})},3000);
 if(d.dv===0)return dvKick(0);
 if(d.bx)dvPull();
 if(d.me!=null&&LV.mv){LV.mv=0;dvPull()}
 if(d.q=='ham'||d.q=='cheer'){fx('mail');toast(d.q=='ham'?`${d.w} joined '${d.r}'`:`${d.w} cheered: ${CHR[d.k]?.[0]||'You\'ve got this'}`);hap(12);HL=null;hmB=0;d.q=0}
 if(d.q=='tip'){toast(`Your tip just helped ${d.w}!`);hap('ok');hearts();d.q=0}
 if(d.q){
  if(d.q!='off')fx('mail');
  if(d.q=='ask'){palN((T.rq||0)+1);toast(`${d.w} sent you a knit pal request`);hap(12)}else if(d.q=='pat'){palN((T.rq||0)+1);toast(`${d.w} sent you a pattern. Open Pals to get it`);hap(12)}else if(d.q=='yes')hap('ok'),toast(`You and ${d.w} are now knit pals`);
  else palN(Math.max(0,(T.rq||0)-1));
  if(d.q=='yes')palCnt((S.pn||0)+1);
  palsDraw();
  if(d.i&&typeof HS!='undefined'&&HS?.id==d.i&&!HS.mine&&bkMe?.[0]=='hs'&&$('#sheet').open)house(d.i)
 }
 if(d.gf){twDot(d.gf);if(d.gf>(S.town?.gs||0)){fx('mail');toast('There is a gift at your door');hap(12)}}
 if(d.ml){fx('mail');T.ml=(T.ml||0)+1;toast('A note arrived in your mailbox');hap(12)}
 if(d.wc)twSync(2);
 if(d.rl||d.ri||d.rm||d.ro||d.rx)sqLive(d);
 if(d.t&&typeof SQ!='undefined'&&SQ?.in)sqSay(d.t);
 else if(d.t||d.x)tkGet(d);
 if(d.fr)fireGet(d.fr);
 if(d.me!=null){LV.ok=d.me==(S.town?.id||'');LV.px=null;LV.sy=0;if(LV.ok)tkFlush()}
 if(d.n!=null){LV.n=d.n;lvShow()}if(d.l){const on=new Set(d.l.map(q=>q[0]));for(const i of LV.m.keys())if(!on.has(i))LV.m.delete(i);d.l.forEach(lvPut)}
 if(d.p)lvPut(d.p);
 if(d.b){LV.m.delete(d.b);d.aw?LV.aw.add(d.b):LV.aw.delete(d.b)}else if(d.aw)LV.aw.add(d.aw);
 if(d.u){
  if($('#twl.pals')){clearTimeout(LV.pt);LV.pt=setTimeout(palsDraw,300)}
  const f=d.f,w=T.woods.get(f),o=LV.m.get(d.u);
  if(w)w.at=0;
  T.ask[f]=0;
  if(o)api('house?id='+d.u).then(h=>o.h=h,()=>{})
 }
 // 다른 탭에 있는 동안 온 알림: 돌아오면 바로 다시 묻게 한다(그때 묻는 중이던 답이 늦게 와서 campsW 를 되살려도 campsT 가 0이라 다시 묻는다)
 if(d.c&&tab!='town'){T.campsW=null;T.campsT=0}
 if(d.c&&tab=='town'&&!LV.ct)LV.ct=setTimeout(()=>{LV.ct=0;T.campsT=0;campsGet();if(T.camp!=null)campPing()},250+Math.random()*(T.camp==null&&LV.n>20?8000:500))
}
function lvPut([i,x,y]){
 if(i==S.town?.id)return;
 LV.aw.add(i);
 let o=LV.m.get(i);
 if(!o){o={i,x,y,h:null,at:Date.now()};LV.m.set(i,o);api('house?id='+i).then(h=>o.h=h,()=>{})}else if(Date.now()-o.at>6e5){o.at=Date.now();api('house?id='+i).then(h=>o.h=h,()=>{})}
 o.tx=x;
 o.ty=y;
 const d=Math.hypot(x-o.x,y-o.y);
 if(d>420){o.x=x;o.y=y}o.sp=Math.max(120,d/.42)
}
// 주인만 보는 숲 살림: 집이 몇 채인지, 자리가 얼마나 찼는지, 서버가 얼마나 일했는지
const vcKeep=s=>{
 const n=v=>Math.round(v).toLocaleString(),mb=v=>n(v/1e6);
 return`<h3>Forest upkeep</h3><div class="twr"><span><b>Homes</b><small>${n(s.h)} home${(n(s.h))==1?'':'s'} in all, ${n(s.d)} visited in the last day</small></span></div><div class="twr"><span><b>Photos and records kept</b><small>${mb(s.b)}MB. Past ${mb(s.m)}MB, only photos stop being accepted</small></span></div><div class="twr"><span><b>Server calls today</b><small>About ${n(s.u[0])}, and about ${n(s.u[1])} yesterday. The free plan allows 100,000 a day</small></span></div>`
};
const lvSay=()=>LV.n?`<i></i>${LV.n} here now`:'';
function lvShow(){for(const e of document.querySelectorAll('.lvn')){e.innerHTML=lvSay();e.hidden=!LV.n}}
// 걸으면 0.4초마다 내 자리를 알린다. 가만히 있으면 보내지 않는다.
// 이동통신에서는 신호 한 번에 통신 칩이 10초쯤 깨어 있다. 그래서 가만히 서 있을 때 보낼 것(둘레 다시 맞추기 s, 모임터 묻기)은
// 45초마다 가는 연결 확인(ping) 박자에 같이 보낸다(lvDue 의 b. 박자가 안 오면 100초). 걸을 때의 s 는 9초마다 그대로. 서 있는 동안 남이 오가는 것은 서버가 그때그때 알려 준다. 앱이 안 보이는 동안에는 이 타이머도 쉰다(lvRun)
let lvIv=0;
// 뜨숲 탭에 막 들어온 때(LV.en: 다른 탭에 있다 옴)는 예전처럼 9초만 지났으면 바로 맞춘다. 사람이 보러 온 것이니 기다리게 하지 않는다
const lvDue=(p,n,b)=>{const a=n-LV.sy;return !LV.en&&LV.sp&&Math.hypot(p[0]-LV.sp[0],p[1]-LV.sp[1])<5?b&&a>40000||a>100000:a>9000};
const lvTick=()=>{
 if(document.hidden||typeof tab=='undefined')return;
 if(tab!='town')LV.en=1;
 if(!LV.ws)return lvOpen();
 if(LV.ws.readyState!=1)return;
 if(LV.hi!=lvKey())lvHi();
 const n=Date.now();
 let b=0;
 if(n-(LV.pg||0)>45000){LV.pg=n;LV.ws.send('ping');b=1}if(!LV.ok)return;
 // 박자 때 창이 열려 있었거나 먼저 묻던 중이면 빚(LV.cb)으로 남겼다가, 풀리는 대로 한 번 묻는다
 if(b){T.wb=n;LV.cb=1}
 if(tab!='town')LV.cb=0;
 else if(LV.cb&&T.camp==null&&!T.campsB&&!$('#sheet').open){LV.cb=0;campsGet(2)}
 const on=tab=='town'&&T.camp==null&&T.me&&S.town&&!S.opt.hid;
 if(!on){if(LV.px){LV.px=null;lvSend({p:0})}if(tab=='town'&&T.me){const p=[Math.round(T.me.x),Math.round(T.me.y)];if(lvDue(p,n,b)){LV.sy=n;LV.sp=p;LV.en=0;lvSend({s:p})}}return}
 const p=[Math.round(T.me.x),Math.round(T.me.y)],s=lvDue(p,n,b);
 if(LV.px&&!s&&Math.hypot(p[0]-LV.px[0],p[1]-LV.px[1])<5)return;
 LV.px=p;
 const o={p};
 if(s){LV.sy=n;LV.sp=p;LV.en=0;o.s=p}lvSend(o)
},lvRun=()=>{if(document.hidden){clearInterval(lvIv);lvIv=0}else lvIv||=setInterval(lvTick,400)};
lvRun();
document.addEventListener('visibilitychange',()=>{lvRun();if(document.hidden){const w=LV.ws;LV.ws=null;LV.m.clear();LV.aw.clear();try{w?.close()}catch(e){}}else{LV.t=0;lvOpen()}});
// 숲 그림에 다른 사람들을 세운다
function lvDraw(x,I,lab,see,t,dt,now){
 for(const o of LV.m.values()){
  const dx=o.tx-o.x,dy=o.ty-o.y,d=Math.hypot(dx,dy),w=d>1.5;
  if(w){const q=Math.min(1,o.sp*dt/d);o.x+=dx*q;o.y+=dy*q;o.w=now;if(Math.abs(dx)>3)o.dr=dx<0?-1:1}
  const h=o.h,wk=now-(o.w||-1e9)<140;
  if(!h||!see(o.x,o.y,60,110))continue;
  I.push([
   o.y,
   ()=>{
    const kn=!!h.on,
    a=art('me'+h.k+h.c+h.cl+h.ac+(kn?JSON.stringify(h.w?.[0]||''):''),()=>folkS(h,kn),BOX[2]*3*.5,BOX[3]*.5),
    j=wk&&t?Math.abs(Math.sin(now/95+1))*8:0;
    x.fillStyle='#4d3a4a44';
    x.beginPath();
    x.ellipse(o.x,o.y+1,24-j*.6,7,0,0,7);
    x.fill();
    if(!a)return;
    const b=a.width/3;
    x.save();
    x.translate(o.x,o.y-j-(wk?0:seatUp(o.x,o.y)));
    x.rotate(wk&&t?Math.sin(now/95+1)*.09:0);
    if(sdTurn(h.k,o.dr))x.scale(-1,1);
    const ph=o.i.charCodeAt(0)%9,nz=wk?'':napOf(ph,true);
    napPose(x,nz,t,ph);
    x.drawImage(a,b*napFr(nz,t,ph,((t+o.i.charCodeAt(0))*.31)%1<.05?2:kn&&t?Math.floor(t*2.4+ph)%2:0),0,b,a.height,BOX[0]*.5,BOX[1]*.5,BOX[2]*.5,BOX[3]*.5);
    x.restore()
   }
  ]);
  lab.push([fkN(h),o.x,o.y+17,12.5,'#FFFAF5'])
 }
}
WA.lvHid=()=>{S.opt.hid=S.opt.hid?0:1;save();document.querySelector('.lvh')?.setAttribute('aria-pressed',!S.opt.hid)};

/* ---------- 기록 상자: 뜨개 기록과 사진을 내 계정에 함께 저장한다. 폰을 바꾸거나 앱을 다시 깔아도 돌아온다 ---------- */
let BX={},bxB=0;
try{BX=JSON.parse(localStorage.getItem('tteu-box')||'{}')}catch(e){}
const bxKeep=()=>{try{localStorage.setItem('tteu-box',JSON.stringify(BX))}catch(e){}},bxOn=()=>typeof S!='undefined'&&!!S.acct&&BX.u===S.acct&&!!BX.on;
const bxIds=s=>{
 const t=new Set();
 for(const p of[...s.projects||[],...s.bin||[]]){for(const g of p.pages||[])t.add(g.b);for(const b of p.photos||[])t.add(b);if(p.pic)t.add(p.pic)}
 for(const y of s.yarns||[])if(y.img)t.add(y.img);
 return[...t].filter(i=>/^[a-z0-9]{4,40}$/i.test(i))
};
async function bxPack(){
 const{fk,fko,acct,town,timer,...s}=JSON.parse(JSON.stringify(S)),o={app:'tteugaebang',s,st:{}};
 for(const p of[...s.projects,...s.bin||[]])for(const g of p.pages||[]){const q=await get('kv','st:'+g.b).catch(()=>0);if(Array.isArray(q))o.st[g.b]=q}
 let j=JSON.stringify(o);
 // 다 못 담으면 오래된 작품의 도안 표시부터 빼고, 뺐다는 것을 기억한다
 const q=Object.keys(o.st);
 BX.nst=0;
 while(q.length&&new Blob([j]).size>1.1e6){BX.nst=1;for(const i of q.splice(-Math.ceil(q.length/4)))delete o.st[i];j=JSON.stringify(o)}
 return j
}
// 두 기록(a 이 폰, b 계정)을 합친다. c는 마지막으로 두 쪽이 같았던 기록이다. 어느 쪽에만 있는 것은 모두 남긴다.
// 같은 작품이면 칸마다 본다: 한쪽만 고친 칸은 고친 쪽을, 둘 다 고친 칸은 더 많이 뜬 쪽을 남긴다
const tcE=(a,b,k)=>(a.e||0)==(b.e||0)?Math.max(a[k]||0,b[k]||0):((a.e||0)>(b.e||0)?a:b)[k]||0;
// 하루치 작품별 기록. 한쪽만 단↔센티를 바꿨으면 합친 작품의 단위(U)와 같은 쪽을 남긴다
const dayW=(a,b,U,C)=>{
 const c=C||{},on=(x,y,z,f)=>z==null?f:x==z?y:y==z||x==y?x:f;
 const o={...b,...a};
 for(const i in o)if(a[i]&&b[i]){
  const e=!!a[i].u==!!b[i].u,q=!e&&!!b[i].u==U(i)?b[i]:a[i];
  o[i]={...b[i],...a[i],s:!C||a[i].e!=c[i]?.e&&b[i].e!=c[i]?.e?tcE(a[i],b[i],'s'):on(a[i].s||0,b[i].s||0,c[i]?.s||0,Math.max(0,(a[i].s||0)+(b[i].s||0)-(c[i]?.s||0))),u:e?a[i].u??b[i].u:q.u,r:e?on(a[i].r||0,b[i].r||0,c[i]&&!!c[i].u==!!a[i].u?c[i].r||0:null,Math.max(a[i].r||0,b[i].r||0)):q.r||0}
 }
 return o
};
// 하루 합계에서, 합치며 버린 단위로 적힌 만큼을 뺀다 (u: 0 단, 1 센티)
const odW=(x,W,u)=>(x[u?'cm':'rows']||0)-Object.entries(x.w||{}).reduce((t,[i,e])=>t+(!!e.u!=!!W[i].u&&!!e.u==!!u?e.r||0:0),0);
const eqJ=(x,y)=>JSON.stringify(x)===JSON.stringify(y),nilV=v=>!v||typeof v=='object'&&!Object.keys(v).length;
function bxMix(a,b,c){
 // 사진과 도안 쪽: 새로 넣은 것은 모두 남기고, 한쪽에서 지운 것은 지운다
 const lst=(x=[],y=[],z=[],id=v=>v)=>{
  const X=x.map(id),Y=y.map(id),Z=z.map(id);
  return[...x,...y.filter(v=>!X.includes(id(v)))].filter(v=>{const i=id(v);return!Z.includes(i)||X.includes(i)&&Y.includes(i)})
 },
 // 한쪽만 고친 칸은 고친 쪽 것으로. 단위가 다르면 단수에 딸린 칸은 한 덩어리로 둔다
 fld=(n,p,q,o)=>{
  if(!o)return n;
  n={...n};
  const un=(p.unit||'row')!=(q.unit||'row');
  for(const k of new Set([...Object.keys(p),...Object.keys(q)])){
   if(/^(id|photos|pages)$/.test(k)||un&&/^(rows|unit|goal|marks|parts|cal|bq)$/.test(k))continue;
   const i=eqJ(p[k],o[k]);
   if(i!=eqJ(q[k],o[k]))n[k]=i?q[k]:p[k]
  }
  {const g=x=>JSON.stringify([x.cn||0,x.cz||0]),w=g(p)==g(o)?q:g(q)==g(o)?p:(q.lt||0)>(p.lt||0)?q:p;for(const k of['cn','cz'])if(w[k]==null)delete n[k];else n[k]=w[k]}
  // 한쪽이 단↔센티를 바꿨으면 단수에 딸린 칸은 바꾼 쪽 것을 통째로 쓴다. 같으면 알림, 영상 주소, 조각을 하나씩 합친다
  if(un){
   const G=['rows','unit','goal','marks','parts','cal','bq'],g=x=>JSON.stringify(G.map(k=>x[k]??0)),w=g(p)==g(o)?q:g(q)==g(o)?p:(q.rows||0)>(p.rows||0)?q:p;
   for(const k of G)n[k]=w[k]
  }else{
   for(const k of['marks','links'])if(p[k]||q[k])n[k]=lst(p[k],q[k],o[k],v=>JSON.stringify(v));
   if(p.parts||q.parts)n.parts=lst(p.parts,q.parts,o.parts,g=>g.id).map(g=>{const[x,y,z]=[p,q,o].map(l=>l.parts?.find(v=>v.id==g.id));return x&&y?fld((y.v||0)>(x.v||0)?y:x,x,y,z):g});
   if(n.parts?.length&&!eqJ(p.rows,o.rows)&&!eqJ(q.rows,o.rows)){const g=l=>(l.parts||[]).reduce((t,v)=>t+(v.v||0),0),R=l=>r1((l.rows||0)-g(l));if(R(p)==R(o)&&R(q)==R(o))n.rows=r1(R(o)+g(n))}
  }
  if(p.photos||q.photos)n.photos=lst(p.photos,q.photos,o.photos);
  if(p.pages||q.pages)n.pages=lst(p.pages,q.pages,o.pages,g=>g.b);
  return n
 },
 by=(x=[],y=[],pick,z)=>{
  const m=new Map(x.map(v=>[v.id,v])),o=new Map((z||[]).map(v=>[v.id,v]));
  for(const v of y){const w=m.get(v.id),q=o.get(v.id);if(w)m.set(v.id,q&&eqJ(q,w)?v:q&&eqJ(q,v)?w:fld(pick?pick(w,v):w,w,v,q));else if(!q||!eqJ(q,v))m.set(v.id,v)}
  for(const w of x)if(o.has(w.id)&&eqJ(o.get(w.id),w)&&!y.some(v=>v.id==w.id))m.delete(w.id);
  return[...m.values()]
 },
 un=i=>[a,b].flatMap(s=>[...(s.projects||[]),...(s.bin||[])]).find(p=>p.id==i)?.unit=='cm'?'cm':'row',
 sm=(w,k,u)=>Object.entries(w||{}).reduce((t,[i,x])=>t+(!u||(x.u==null?un(i):x.u?'cm':'row')==u?x[k]||0:0),0);
 const pj=by(a.projects,b.projects,(p,q)=>({
   ...((q.rows||0)>(p.rows||0)?{...p,...q,photos:[...new Set([...(p.photos||[]),...(q.photos||[])])],pages:(q.pages?.length||0)>=(p.pages?.length||0)?q.pages:p.pages}:{...p,photos:[...new Set([...(p.photos||[]),...(q.photos||[])])],pages:p.pages?.length?p.pages:q.pages}),
   ...((p.se||0)!=(q.se||0)?{sec:((p.se||0)>(q.se||0)?p:q).sec||0,se:Math.max(p.se||0,q.se||0)}:{})
  }),c?.projects),
 uc=i=>{const p=pj.find(p=>p.id==i);return(p?p.unit:un(i))=='cm'},
 days={...a.days};
 for(const[k,v]of Object.entries(b.days||{})){
  const w=days[k],W=w&&dayW(w.w||{},v.w||{},uc,c&&(c.days?.[k]?.w||{}));
  days[k]=w?{
   ...v,
   ...w,
   ...(w.w||v.w?{w:W}:{}),
   sec:tcE(w,v,'sec'),
   ...(w.e||v.e?{e:Math.max(w.e||0,v.e||0)}:{}),
   rows:Math.max(odW(w,W,0),odW(v,W,0)),
   ...(w.cm||v.cm?{cm:r1(Math.max(odW(w,W,1),odW(v,W,1)))}:{})
  }:v;
  if(w){
   // 하루 합계는 작품별 기록을 더한 것에, 작품으로 나뉘지 않은 옛 기록을 보탠다
   const d=days[k],re=(f,u,g)=>Math.max(0,...[w,v].map(x=>(x[f]||0)-sm(x.w,g,u)));
   d.rows=r1(sm(d.w,'r','row')+re('rows','row','r'));
   if(w.cm||v.cm)d.cm=r1(sm(d.w,'r','cm')+re('cm','cm','r'));
   d.sec=sm(d.w,'s')+re('sec',0,'s')
  }
 }
 // 두 쪽 다 시간이 바뀐 작품은 합친 하루 기록에서 다시 더한다
 const ts=(D,i)=>Object.values(D||{}).reduce((t,x)=>t+(x?.w?.[i]?.s||0),0);
 for(const p of pj){
  const[x,y,z]=[a,b,c].map(s=>s?.projects?.find(q=>q.id==p.id));
  if(x&&y&&z&&x.sec!==z.sec&&y.sec!==z.sec&&x.sec!==y.sec){
   const[l,m,o]=[[x,a],[y,b],[z,c]].map(([q,s])=>Math.max(0,(q.sec||0)-ts(s.days,p.id)));
   p.sec=ts(days,p.id)+(l==o?m:m==o?l:Math.max(l,m))
  }
 }
 const dk=(x=[],y=[],z=[])=>lst(x,y,z,q=>q.k).map(q=>{const f=l=>l.find(v=>v.k==q.k),X=f(x),Y=f(y),Z=f(z);return X&&Y&&Z&&eqJ(X,Z)?Y:q}).slice(0,24),
 n={
  ...a,
  projects:pj,
  yarns:by(a.yarns,b.yarns,0,c?.yarns),
  days,
  ...(a.dex||b.dex?{dex:[a.dex||{},b.dex||{}].reduce((o,q)=>{for(const k in q)o[k]=Math.max(o[k]||0,q[k]);return o},{})}:{}),
  ho:a.ho||b.ho||0,
  doos:dk(a.doos,b.doos,c?.doos),
  pals:dk(a.pals,b.pals,c?.pals)
 };
 if(a.tog||b.tog){const x=a.tog||{s:0,p:[]},y=b.tog||{s:0,p:[]},z=c?.tog;n.tog={s:c?Math.max(x.s,y.s,x.s+y.s-(z?.s||0)):Math.max(x.s,y.s),p:[...new Set([...x.p,...y.p])].slice(0,20),...(x.f||y.f?{f:1}:{})}}
 if(a.blk||b.blk)n.blk=[...(a.blk||[]),...(b.blk||[]).filter(q=>!(a.blk||[]).some(p=>p.i==q.i))].slice(-200);
 if(a.mvd||b.mvd)n.mvd=[...new Set([...(a.mvd||[]),...(b.mvd||[])])];
 for(const k of new Set([...Object.keys(a),...Object.keys(b)]))if(!/^(projects|yarns|days|dex|ho|doos|pals|blk|mvd|bin|cur|t|ndl|edu|qz|qp|hm|ok|me|rmo|rmz|tog)$/.test(k)&&b[k]!==undefined&&(c?eqJ(a[k],c[k]):nilV(a[k])||eqJ(a[k],fresh()[k])))n[k]=b[k];
 // 설정과 방은 칸마다 본다
 if(c)for(const k of['opt','room'])if(a[k]&&b[k]){
  const o=c[k]||{};
  n[k]={...b[k],...a[k]};
  for(const i in n[k])if(eqJ(a[k][i],o[i])&&b[k][i]!==undefined)n[k][i]=b[k][i]
 }
 if(a.hph||b.hph){const o=c?.hph||{},x=a.hph||{},y=b.hph||{};n.hph={};for(const i in{...y,...x}){const v=eqJ(x[i],o[i])?y[i]:x[i];if(v!==undefined)n.hph[i]=v}}
 if(c)for(const y of n.yarns){
  const q=[a,b,c].map(s=>s.yarns?.find(v=>v.id==y.id)?.qty),us=l=>l.reduce((t,p)=>{const o=c.projects.find(v=>v.id==p.id);return t+(o&&p.yarn==y.id?((p.rows||0)-(o.rows||0))/rateOf(p):0)},0),A=us(a.projects),B=us(b.projects);
  if(q.every(v=>+v>0)&&A&&B&&Math.abs(+q[0]+A-q[2])<.01&&Math.abs(+q[1]+B-q[2])<.01)y.qty=String(r4(Math.max(0,q[2]-us(pj))))
 }
 if(a.ndl||b.ndl)n.ndl=by(a.ndl,b.ndl,0,c?.ndl);
 for(const k of['edu','qz','qp','hm'])if(a[k]||b[k])n[k]={...b[k],...a[k]};
 for(const k in c?.hm||{})if(!a.hm?.[k]||!b.hm?.[k])delete n.hm?.[k];
 n.edc=Math.max(a.edc||0,b.edc||0);
 if(a.rmo||b.rmo){n.rmo={...a.rmo};for(const k in b.rmo||{})n.rmo[k]=Math.max(n.rmo[k]||0,b.rmo[k])}
 if(a.rmz||b.rmz)n.rmz=Math.max(a.rmz||0,b.rmz||0);
 n.ok=okMix(a,b,c,days);
 if((b.vis?.n||0)>(n.vis?.n||0))n.vis={...b.vis};
 n.bin=by(a.bin,b.bin,0,c?.bin).filter(p=>!n.projects.some(q=>q.id==p.id));
 n.cur=n.projects.some(p=>p.id==a.cur)?a.cur:n.projects.some(p=>p.id==b.cur)?b.cur:n.projects.find(p=>p.status=='ing')?.id||null;
 return n
}
const bxEmpty=s=>!s.projects?.length&&!s.yarns?.length&&!Object.keys(s.days||{}).length;
// 도안 표시도 합친다: 새로 그린 것은 모두 남기고, 한쪽에서 지운 것은 지운다. 그리던 선이 맨 뒤에 있어야 해서 받은 것을 앞에 둔다
const stMix=(h,v,c)=>{
 const J=l=>new Set(l.map(q=>JSON.stringify(q))),H=J(h),V=J(v),C=J(c),s=q=>JSON.stringify(q);
 return[...v.filter(q=>!H.has(s(q))&&!C.has(s(q))),...h.filter(q=>V.has(s(q))||!C.has(s(q)))]
};
async function bxPull(){
 const r=await api('box?v='+(BX.v||0));
 if(r.same||!r.v){BX.v=r.v||0;BX.ok=1;BX.sd=0;bxKeep();if(r.same)bxGet();return 0}
 let o;
 try{o=JSON.parse(r.s)}catch(e){throw Error('box')}if(o?.app!='tteugaebang'||!Array.isArray(o.s?.projects))throw Error('box');
 bxUp(r.s);
 let c=null;
 // 보냈는데 답을 못 받은 기록이 서버에 그대로 있으면, 그것이 마지막으로 같았던 기록이다
 try{const q=await get('kv','bxp');c=JSON.parse(q===r.s||BX.sd&&BX.sn&&r.l?.includes(BX.sn)?q:BX.nb==2?'null':await get('kv',BX.nb?'bxn':'bxb'))}catch(e){}
 // 계정을 지우고 새로 만들었으면 예전 짝과 견주지 않는다
 if(c&&!BX.ok){const I=new Set([...o.s.projects,...o.s.bin||[]].map(p=>p.id));if(!c.s.projects.some(p=>I.has(p.id)))c=null}
 if(!(BX.ok&&BX.t===S.t))try{await put('kv',snapAt()+' Before merging',JSON.parse(JSON.stringify(S)))}catch(e){}
 // 실패할 수 있는 저장(도안 표시, 새 짝)을 먼저 하고, 기록은 그 뒤에 한 번에 바꾼다. 중간에 끊겨도 두 번 합치지 않는다
 let mk=0,vc=0,nb=1;
 for(const[k,v]of Object.entries(o.st||{}))if(/^[a-z0-9]+$/i.test(k)&&Array.isArray(v)){
  const l0=await get('kv','st:'+k),l=view&&strokes[k],h=l||l0,m=Array.isArray(h)?stMix(h,v,c?.st?.[k]||[]):v;
  if(!eqJ(m,v))mk=1;
  if(l&&!eqJ(l,m)){strokes[k]=m;for(const q of view.hist)if(q[0]==k)q[2]=stMix(q[2],v,c?.st?.[k]||[]);vc=1}
  await put('kv','st:'+k,m)
 }
 try{await put('kv','bxn',r.s)}catch(e){nb=2}
 const mine={fk:S.fk,fko:S.fko,acct:S.acct,town:S.town,timer:S.timer},clean=BX.ok&&BX.t===S.t,was=S.me;
 let n=bxEmpty(S)||clean?{...o.s}:bxMix(S,o.s,c?.s);
 if(S.town&&!clean)n.me={...o.s.me,...was};
 if(n.projects&&S.timer&&!n.projects.some(p=>p.id==S.timer.pid)){const p=P(S.timer.pid);p?n.projects.push(p):mine.timer=null}
 // 작품은 없어도 수업, 퀴즈, 바늘, 그린 꼬물이가 있으면 계정 것과 합친다
 if(!clean&&bxEmpty(S)){const m=bxMix(S,o.s,c?.s);for(const k of['doos','pals','ndl','edu','edc','qz','qp','dex','blk','mvd'])if(m[k]!=null)n[k]=m[k]}
 const mix=!clean;
 adopt({...n,...mine});
 save();
 BX.v=r.v;
 BX.ok=1;
 BX.sd=0;
 BX.nb=nb;
 // 이 뒤에 센 단은 S.t가 달라져서 다음에 보낸다
 BX.t=mix||mk?0:S.t;
 bxKeep();
 if(view)await vPull(vc);
 await flush();
 try{await put('kv','bxb',r.s);await put('kv','bxu',bxL());BX.nb=0;bxKeep()}catch(e){}
 render();
 bxGet();
 return 1
}
// 창을 열어 둔 채로 사진이 오면 빈 자리에 바로 넣는다
async function bxImgs(){for(const e of document.querySelectorAll('#sheet[open] img[data-b]:not([src])')){const u=await url(e.dataset.b);if(u)e.src=u}}
// 사진은 없는 것만 한 장씩 받고 보낸다
async function bxGet(){
 const h=new Set(await keys('blob'));
 let n=0;
 for(const i of bxIds(S))if(!h.has(i))try{
  const r=await fetch(API+'blob?i='+i,{headers:{'x-yarn':S.fk}});
  if(r.ok){await put('blob',i,await r.blob());(BX.up||=[]).push(i);bxKeep();n++;if(document.querySelector(`#sheet[open] img[data-b="${i}"]:not([src])`))bxImgs()}
 }catch(e){break}if(n&&view)fillImgs($('#viewer'));if(n&&$('#sheet').open)bxImgs();if(n&&!$('#sheet').open)render()
}
// 도안을 열 때 아직 못 받은 쪽이 있으면 다시 받아 본다
async function bxMiss(){
 if(!bxOn()||!navigator.onLine)return;
 const h=new Set(await keys('blob'));
 if(bxIds(S).some(i=>!h.has(i)))bxGet()
}
// 서버는 올라간 기록에 없는 사진을 지운다. 보냈다는 표시도 같이 지워야, 되돌리기로 사진이 돌아왔을 때 다시 보낸다
const bxUp=j=>{BX.up=(BX.up||[]).filter(i=>j.includes('"'+i+'"'))};
async function bxPhotos(){
 const h=new Set(await keys('blob')),up=new Set(BX.up||[]);
 let n=0;
 for(const i of bxIds(S)){
  if(up.has(i)||!h.has(i)||n>=12)continue;
  let b=await get('blob',i);
  for(const m of[1600,1200,900,600]){if(b.size<=480000)break;b=(await shrink(await get('blob',i),m)).b}
  try{await api('blob?i='+i,b,1)}catch(e){if(e.message!='jpeg'&&e.message!='big')throw e;continue}(BX.up||=[]).push(i);
  bxKeep();
  n++
 }
 return n
}
async function bxSync(now){
 if(bxB||!bxOn()||!navigator.onLine)return 0;
 if(!now&&BX.ok&&BX.t===S.t&&!BX.more)return 1;
 bxB=1;
 try{
  if(!BX.ok||BX.sd)await bxPull();
  for(let k=0;k<3;k++){
   const t=S.t,j=await bxPack();
   if(j!==bxJ){
    // 답이 안 올 수도 있으니, 보내기 전에 무엇을 보냈는지 적어 둔다
    BX.sn=uid();
    try{await put('kv','bxp',j)}catch(e){BX.sn=''}
    BX.sd=1;
    bxKeep();
    try{const r=await api('box?v='+(BX.v||0)+'&n='+BX.sn,new Blob([j]),1);BX.v=r.v;BX.sd=0;bxJ=j;bxUp(j);try{await put('kv','bxb',j);BX.nb=0;await put('kv','bxu',bxL())}catch(e){BX.nb=2}}catch(e){if(e.message!='old')throw e;await bxPull();continue}
   }
   BX.t=t;
   BX.at=Date.now();
   bxKeep();
   break
  }
  if(!BX.uq){BX.up=[];BX.uq=1}
  try{BX.more=await bxPhotos()>=12?1:0;if(!BX.more)BX.full=0}catch(e){BX.more=e.message=='full'?0:1;BX.full=e.message=='full'?1:0}
  bxKeep();
  return 1
 }catch(e){if(now)oops(e);return 0}finally{bxB=0}
}
let bxJ='';
// 마지막으로 같았던 기록이 누구 것인지. 아이디를 바꿔도 집은 그대로다
const bxL=()=>[S.acct,S.town?.id||''];
async function bxStart(){BX={u:S.acct,on:1,v:0,ok:0,up:[]};bxKeep();try{const u=[].concat(await get('kv','bxu')||[]);if(!u.some(x=>x&&bxL().includes(x)))await del('kv','bxb')}catch(e){}await bxSync(1);return BX.ok&&BX.at}
setInterval(()=>{if(!document.hidden&&!dvOff)bxSync()},15000);
function bxHi(){if(bxOn()&&BX.ok&&!bxB&&typeof S!='undefined'&&!$('#sheet').open&&!view){bxB=1;bxPull().catch(()=>{}).finally(()=>bxB=0)}}
document.addEventListener('visibilitychange',async()=>{
 if(document.hidden){
  if(dvOff||typeof S=='undefined')return;
  bxSync();
  // 화면을 끄고 뜨는 중이면 서버에 알린다. 그래야 다른 곳에서 열 때 물어본다
  if(S.acct&&dvId&&!!S.timer!=!!dvTm){dvTm=S.timer?1:0;api('dev',{h:1,tm:dvTm}).catch(()=>{})}
  return
 }
 await dvAsk();
 if(!dvOff)bxHi()
});
/* ---------- 한 아이디는 한 곳에서만 쓴다. 다른 곳에서 열면 여기는 멈추고, 누르면 다시 여기서 쓴다 ---------- */
const dvId=(()=>{try{let v=localStorage.getItem('tteu-dev')||'';if(!/^[0-9a-f]{16}$/.test(v)){v=[...crypto.getRandomValues(new Uint8Array(8))].map(b=>b.toString(16).padStart(2,'0')).join('');localStorage.setItem('tteu-dev',v)}return v}catch(e){return''}})();
let dvOff=0,dvB=0,dvTm=0;
// 여기서 써도 되는지 묻는다. f: 다른 곳을 멈추고 여기서 쓰겠다고 눌렀다
async function dvAsk(f){
 if(!dvId||typeof S=='undefined'||!S.acct||!S.fk||!navigator.onLine||document.hidden||dvB)return;
 dvB=1;
 try{
  const r=await api('dev',{f:f?1:0,tm:S.timer?1:0});
  dvTm=S.timer?1:0;
  // 다른 곳에서 열었던 때까지만 시간을 잰 것으로 친다
  if(r.ago!=null)dvCut(r.ago);
  if(!r.on){dvShow(r.tm);dvUp();return}
  const was=dvOff;
  dvHide();
  if(r.mv){if(!was||f)toast('You are using it here now. Everywhere else is closed');LV.hi=null}
  if(was||r.mv){LV.t=0;LV.mv=1;LV.hi=null;lvOpen();dvPull();sent='';twSync(1);sound()}
 }catch(e){
  // 인터넷이 끊겼으면 막지 않는다. 다시 이어지면 그때 묻는다
  if(f){dvHide();oops(e)}
 }finally{dvB=0}
}
function dvCut(ago=0){
 const t=Date.now()-ago;
 if(!S.timer||S.timer.start>=t)return;
 commit(Date.now()-S.timer.last>12*36e5?Math.max(S.timer.start,Math.min(t,S.timer.last)):t);wake(0);sound();save();
 if($('#sheet [data-a=trim]'))close();
 if(typeof BC!='undefined'&&BC)bcOff();else render()
}
async function dvUp(){for(let i=0;i<60&&S.acct&&await bxSync()&&BX.more&&dvOff;i++)await new Promise(r=>setTimeout(r,500))}
async function dvPull(){
 if(!bxOn())return;
 for(let i=0;i<50&&bxB;i++)await new Promise(r=>setTimeout(r,200));
 if(dvOff)return;
 bxB=1;
 try{await bxPull();dvFill()}catch(e){}finally{bxB=0}
 bxSync()
}
// 다른 곳에서 이 아이디를 열었다: 재던 시간을 적고, 남은 기록을 계정에 마저 올리고, 멈춘다
async function dvKick(ago=0){
 if(dvOff||!S.acct)return;
 dvOff=1;
 dvCut(ago);
 dvShow(0,1);
 for(let i=0;i<50&&bxB;i++)await new Promise(r=>setTimeout(r,200));
 await dvUp();
 if(!dvOff)return;
 const w=LV.ws;
 LV.ws=null;
 LV.m.clear();
 try{w?.close()}catch(e){}
}
function dvShow(tm,k){
 if(!S.acct)return dvHide();
 dvOff=1;
 dvCut();
 if(typeof BC!='undefined'&&BC)bcOff();
 sound();
 let d=$('#dvw');
 if(!d){d=document.createElement('dialog');d.id='dvw';d.addEventListener('cancel',e=>e.preventDefault());d.addEventListener('close',()=>{if(dvOff)d.showModal()});document.body.append(d)}
 d.innerHTML=`<h2>${k?'Opened somewhere else':'In use somewhere else'}</h2><p>${k?'An ID can be used in one place at a time, so it is closed here. Your records are not deleted.':tm?'The knitting timer is running somewhere else. If you use it here, the other place will close. The time counted there is kept.':'An ID can be used in one place at a time. If you use it here, the other place will close. Your records carry over.'}</p><button class="btn main wd" data-a="dvUse">Use it here</button>`;
 if(!d.open)d.showModal()
}
function dvHide(){dvOff=0;const d=$('#dvw');if(d?.open)d.close()}
// 쓰던 글이 있는 창은 닫지 않는다. 다시 여기서 쓰면 그 자리에서 이어 쓴다
const dvTyped=e=>/^(TEXTAREA|INPUT)$/.test(e.tagName)&&!e.readOnly&&!/^(hidden|password|file|checkbox|radio|range)$/.test(e.type)&&!e.matches('[data-wq],[data-tq],[data-gg]')&&e.value!==e.defaultValue&&!!e.value.trim(),
dvDraft=()=>[...document.querySelectorAll('#sheet[open] :is(textarea,input)')].some(dvTyped);
// 그동안 다른 폰에서 바뀐 것: 손대지 않은 칸은 새 기록으로 맞춰 둔다. 안 그러면 저장할 때 옛 값으로 덮는다
function dvFill(){
 const f=$('#sheet[open] form:is([data-f=p],[data-f=y])'),o=f?.dataset.id&&(f.dataset.f=='p'?S.projects:S.yarns).find(q=>q.id==f.dataset.id);
 if(o)for(const e of f.elements)if(/^(name|note|size|gs|gr|due|who|brand|lot|memo|qty)$/.test(e.name)&&e.value===e.defaultValue){const v=o[e.name];e.value=e.defaultValue=v==null||v===0?'':v}
}
WA.dvUse=async(q,e,el)=>{
 if(!navigator.onLine){dvHide();return toast('We will check again when you are back online')}
 el.disabled=true;
 dvDraft()||close();
 for(let i=0;i<90&&dvB;i++)await new Promise(r=>setTimeout(r,150));
 await dvAsk(1);
 if(el.isConnected)el.disabled=false
};
addEventListener('online',()=>dvAsk());
const bxTx=()=>{
 const d=new Date(BX.at||0),h=d.getHours();
 return BX.at?`${dk(BX.at)==dk()?'Today':`${d.getMonth()+1}/${d.getDate()}`} ${h%12||12}:${String(d.getMinutes()).padStart(2,'0')} ${h<12?'AM':'PM'}`:''
};
// 저장과 계정 줄. 눌러도 줄은 그대로 두고 글자만 바꾼다 (다시 그리면 단추가 사라져 보인다)
const bxLb=()=>bxOn()&&BX.at?['Save now',`Last saved ${bxTx()}${BX.full?'. You have lots of photos, so some are only on this phone':BX.nst?'. You have lots of pattern marks, so some are only on this phone':''}`]:['Save records to account too','Only you can see them, and they come back when you log in on another phone'];
const bxRow=man=>!S.acct?`<div class="gr bxr"><p class="muted">Your records are only in this app on this phone. Create an account and they'll come back even if you change phones or delete the app.</p><button class="btn main wd" data-a="acNew">Create account to protect records</button><button class="btn wd" data-a="acIn">I have an account, log in</button></div>`:gon('bxNow',...bxLb()).replace('gr gon','gr gon bxr')+(man?'':gon('acMan','Manage account','Password, log out'));
WA.bxNow=async(q,e,el)=>{
 if(el.dataset.b)return;
 el.dataset.b=1;
 const b=el.querySelector('b'),s=el.querySelector('small'),t0=Date.now();
 s.textContent='Saving';
 let ok=0;
 try{
  if(!navigator.onLine)oops(Error('net'));
  else{
   for(let i=0;i<50&&bxB;i++)await new Promise(r=>setTimeout(r,200));
   ok=bxOn()&&BX.ok?await bxSync(1):await bxStart();
   if(ok&&Date.now()-t0<500)await new Promise(r=>setTimeout(r,500))
  }
 }finally{delete el.dataset.b;[b.textContent,s.textContent]=bxLb()}
 if(ok){hap('ok');toast(BX.full||BX.nst?'Your records are saved, but some things are only on this phone, so please don\'t delete the app':BX.more?'Your records are saved. Photos are still being sent':'Saved. Your records will come back even if you delete the app')}
};

/* ---------- 말하기: 근처에 있는 사람에게만 보인다. 서버는 저장하지 않고 전하기만 한다 ---------- */
const TK={l:[],b:new Map(),at:new Map(),nw:0,k:0,iv:0},
tkOn=()=>S.opt.ch!==false,
tkNo=i=>(S.blk||[]).some(q=>q.i==i),
tkSeat=(i,X,Y)=>i&&TK.at.set(i,[X,Y,performance.now()]);
const TKX={slow:'Please slow down a little',far:'Please try again in a moment'};
function tkGet(d){
 if(d.x){
  if(d.x=='mute')tkShut();
  else{const e=$('.chb input');if(e&&!e.value&&TK.o)e.value=TK.o}
  return toast(cocoNo(d.x,d.n,d.d)||TKX[d.x]||TKX.far)
 }
 if(!d.t||!tkOn())return;
 const[i,n,s]=d.t,me=i==S.town?.id;
 if(tkNo(i))return;
 TK.l.push({i,n,s,me,k:++TK.k,t:Date.now()});
 // 말풍선이 보일 때만 소리를 낸다
 if(me||tab=='town'&&!$('#sheet').open&&!view)fx(me?'pop':'popo');
 tkOld();
 if(TK.l.length>30)TK.l.shift();
 TK.b.set(i,{s,t:performance.now()});
 if($('.chb'))tkLog();
 else if(!me&&tab=='town'){TK.nw=1;tkDot()}
}
const tkDot=()=>{for(const e of document.querySelectorAll('.tkn'))e.hidden=!TK.nw};
// 나눈 말은 1분 뒤에 흐려지며 사라진다
const TKL=6e4,tkF=q=>Date.now()-q.t>TKL-900?' style="opacity:0"':'';
function tkOld(){
 const t=Date.now(),n=TK.l.length;
 TK.l=TK.l.filter(q=>t-q.t<TKL);
 if(TK.l.length<n)tkLog();
 for(const q of TK.l)if(tkF(q)){const e=document.querySelector(`.chl [data-id="${q.k}"]`);if(e)e.style.opacity=0}
 if(!TK.l.length){clearInterval(TK.iv);TK.iv=0;if(TK.nw){TK.nw=0;tkDot()}}else if(!TK.iv)TK.iv=setInterval(tkOld,500)
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tkOld()});
const tkLog=()=>{
 const e=$('.chl');
 if(!e)return;
 const l=TK.l.slice(-4);
 e.hidden=!l.length;
 e.innerHTML=l.map(q=>q.me?`<p class="me" data-id="${q.k}"${tkF(q)}><b>${esc(q.n)}</b><span>${esc(q.s)}</span></p>`:`<button type="button" data-a="tkWho" data-id="${q.k}"${tkF(q)}><b>${esc(q.n)}</b><span>${esc(q.s)}</span></button>`).join('')
};
// 자판이 올라오면 그 바로 위로 옮긴다
const tkFit=()=>{
 // 아직 다 켜지지 않았을 때 화면 크기가 바뀌면 넘어간다
 if(typeof $=='undefined')return;
 const e=$('.chb'),v=window.visualViewport;
 if(!e)return;
 const k=v?Math.max(0,innerHeight-v.height-v.offsetTop):0,n=$('.town')?.getBoundingClientRect().bottom;
 // 자판이 한 번에 자리를 바꿔도 줄은 있던 데서 미끄러져 온다. 오는 중에 또 바뀌면 지금 보이는 데서 이어 간다
 const y0=e.an?.playState=='running'?e.getBoundingClientRect().bottom:e.y0;
 e.style.bottom=(k>80?k+8:Math.max(0,innerHeight-(n||innerHeight))+12)+'px';
 e.an?.cancel();
 const y=e.y0=e.getBoundingClientRect().bottom,d=y0==null?0:y0-y;
 if(calm.matches)return;
 if(y0==null)e.an=e.animate([{transform:'translateY(20px)',opacity:0},{transform:'none',opacity:1}],{duration:200,easing:'cubic-bezier(.2,.8,.2,1)'});
 else if(Math.abs(d)>6)e.an=e.animate([{transform:`translateY(${d}px)`},{transform:'none'}],{duration:240,easing:'cubic-bezier(.2,.8,.2,1)'})
};
if(window.visualViewport)for(const q of['resize','scroll'])visualViewport.addEventListener(q,tkFit);
const tkShut=()=>{$('.chb')?.remove();$('.town')?.classList.remove('chat','kb');nav()};
// 글을 쓰는 동안만 걷기 단추를 숨긴다. 마을을 만지면 자판이 접히고 창은 남아서 말하며 걸을 수 있다
// 창 안의 단추를 눌러도 자판이 접히지 않게 한다. 접히면 단추가 내려가서 첫 누름이 빗나간다
document.addEventListener('mousedown',e=>{if(e.target.closest?.('.chb button')&&document.activeElement?.matches('.chb input'))e.preventDefault()});
for(const q of['focusin','focusout'])document.addEventListener(q,e=>{
 if(e.target.matches?.('.chb input')&&!e.relatedTarget?.matches?.('.chb button')){$('.town')?.classList.toggle('kb',q=='focusin');setTimeout(tkFit,60)}
});
document.addEventListener('submit',e=>{
 if(!e.target.matches('.chb'))return;
 e.preventDefault();
 const q=e.target.querySelector('input'),s=q.value.trim();
 q.focus();
 if(!s)return;
 tkPut(s);
 q.value='';
 hap(6)
});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&e.target.closest?.('.chb'))tkShut()});
Object.assign(WA,{
 tkOpen(){
  if(!S.town){joinSheet();return toast('You can talk once you have a house')}
  if(S.opt.hid&&T.camp==null)return toast('You\'re hidden for now. Turn on showing yourself walking in Settings to talk');
  if(!tkOn()){S.opt.ch=true;save()}if($('.chb'))return tkShut();
  TK.nw=0;
  tkDot();
  $('.town').classList.add('chat');
  $('.town').insertAdjacentHTML('beforeend',`<form class="chb"><div class="chl" role="log"></div><div class="chi"><input maxlength="40" enterkeyhint="send" autocomplete="off" aria-label="Message" placeholder="Say hi nearby"><button class="chs">Send</button><button type="button" class="chx" data-a="tkShut" aria-label="Close talk">×</button></div><small${(S.opt.tkh||0)<3?(S.opt.tkh=(S.opt.tkh||0)+1,save(),''):' hidden'}>Only people nearby see this, and it fades after 1 minute. Coco checks it before it is sent.</small></form>`);
  tkLog();
  $('.chb input').focus();
  tkFit();
  nav()
 },
 tkShut,
 tkWho(n){
  const q=TK.l.find(q=>q.k==n)||TK.q?.k==n&&TK.q;
  if(!q)return;
  TK.q=q;
  smk('tkw',()=>A.tkWho(n));
  $('.chb input')?.blur();
  sheet(`<h2>What ${esc(q.n)} said</h2><p class="tkq">${esc(q.s)}</p><div class="grp">${gon('tkHouse','Visit their house')}${gon('tkBlk','Mute this person','You can undo this any time in Settings')}</div>${RPD.has('t'+q.k)?'<p class="muted">You reported this message.</p>':'<button class="btn wd" data-a="tkRep">Report</button>'}`)
 },
 tkHouse(){house(TK.q.i)},
 tkBlk(){
  const{i,n}=TK.q;
  S.blk=[...(S.blk||[]).filter(q=>q.i!=i),{i,n}].slice(-200);
  TK.l=TK.l.filter(q=>q.i!=i);
  TK.b.delete(i);
  save();
  close();
  tkLog();
  toast(`You won't see what ${n} says anymore`)
 },
 tkRep(){const q=TK.q;rpSheet('t'+q.k,`What ${q.n} said`,q.s,r=>api('report',{to:q.i,c:1,x:q.s,...r}))},
 tkList(){
  sheet(`<h2>People you muted</h2>${(S.blk||[]).map(q=>`<div class="twr"><span><b>${esc(q.n)}</b></span><button class="btn" data-a="tkUn" data-id="${q.i}">Unmute</button></div>`).join('')||'<div class="bde"><b>Nobody here</b></div>'}`)
 },
 tkUn(i){S.blk=(S.blk||[]).filter(q=>q.i!=i);save();WA.tkList()},
 /* 의견 보내기 */
 async voc(){
  sheet(`<h2>Send feedback</h2><p class="muted">Anything awkward, anything you wish for, it's all welcome. The maker reads every one.</p><label class="f">Your message<textarea id="vc" maxlength="400" rows="5"></textarea></label><button class="btn main wd" data-a="vocGo">Send</button><div id="vcl"></div>`);
  if(!S.fk)return;
  try{
   const r=await api('voc');
   const e=$('#vcl');
   if(!r.own||!e)return;
   const was=S.opt.vcR||0;
   e.innerHTML=(r.s?vcKeep(r.s):'')+`<h3>${r.l.length} messages received</h3>${r.l.map(q=>`<div class="twr vcr"><span><b>${esc(q.n||'Guest')}${q.k=='r'?' (report)':''}${q.t>was?' <i class="nwn" role="img" aria-label="New message">N</i>':''}</b><small>${new Date(q.t).toLocaleString()}</small><p>${esc(q.x)}</p></span><button class="btn" data-a="vocDel" data-id="${q.i}">Delete</button>${q.hd?`<button class="btn" data-a="vocShow" data-id="${q.id}">Show this home again</button>`:''}</div>`).join('')}`;
   if(r.l[0]?.t>was){S.opt.vcR=r.l[0].t;save();nwDot()}
  }catch(x){}
 },
 async vocGo(q,e,el){
  const v=$('#vc').value.trim();
  if(!v)return $('#vc').focus();
  el.disabled=true;
  try{await api('voc',{x:v});close();toast('Got it. Thank you!');hap('ok')}catch(x){el.disabled=false;x.message=='slow'?toast('Please try again a little later'):oops(x)}
 },
 async vocShow(i,e,el){if(!twice(el,'Tap again'))return;try{await api('voc',{show:i});WA.voc()}catch(x){oops(x)}},
 async vocDel(i,e,el){if(!twice(el,'Tap again'))return;try{await api('voc',{del:i});el.closest('.twr').remove()}catch(x){oops(x)}}
});
// 말풍선: 확대해도 같은 크기. 가까이 겹치면 위로 올린다
function tkDraw(x,now){
 if(!TK.b.size||!tkOn())return;
 const d=T.d,W=T.vw*T.u,H=T.vh*T.u,box=[];
 x.setTransform(d,0,0,d,0,0);
 const f=Math.max(11,Math.min(14,12.47*T.u)),mx=f*12.8,lh=f*1.38;
 x.font='700 '+f+'px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif';
 x.textAlign='center';
 x.textBaseline='middle';
 const z=q=>x.measureText(q).width;
 for(const[i,b]of[...TK.b].reverse()){
  const ag=now-b.t;
  if(ag>4500+b.s.length*110){TK.b.delete(i);continue}const o=LV.m.get(i),s=TK.at.get(i),st=s&&now-s[2]<400;
  let X,Y;
  if(st)[X,Y]=s;
  else if(i==S.town?.id&&T.me&&T.camp==null){X=T.me.x;Y=T.me.y-82-(T.me.walk?0:seatUp(X,T.me.y))}else if(o){X=o.x;Y=o.y-82-seatUp(o.x,o.y)}else continue;
  X=(X-T.cx)*T.u;
  Y=(Y-T.cy)*T.u;
  if(X<-20||X>W+20||Y<30||Y>H+60)continue;
  if(b.f!=f){
   b.f=f;
   const L=[];
   let q='';
   for(let w of b.s.split(' ')){
    if(q&&z(q+' '+w)>mx){L.push(q);q=''}q=q?q+' '+w:w;
    while(z(q)>mx){let k=q.length;while(k>1&&z(q.slice(0,k))>mx)k--;L.push(q.slice(0,k));q=q.slice(k)}
   }
   if(q)L.push(q);
   b.L=L;
   b.w=Math.max(...L.map(z))+f*1.44
  }
  const w=b.w,h=b.L.length*lh+f*.44,rr=Math.min(h/2,f*.93);
  let l=Math.max(8,Math.min(W-w-8,X-w/2)),u=Y-h-6;
  for(let k=0;k<6;k++){const q=box.find(q=>l<q[0]+q[2]&&l+w>q[0]&&u<q[1]+q[3]+4&&u+h+4>q[1]);if(!q)break;u=q[1]-h-6}
  box.push([l,u,w,h]);
  x.globalAlpha=Math.min(1,ag/120+.2);
  x.fillStyle='#3a203326';
  x.beginPath();
  x.roundRect(l,u+2,w,h,rr);
  x.fill();
  x.fillStyle='#FFFFFF';
  x.beginPath();
  x.roundRect(l,u,w,h,rr);
  x.fill();
  x.fillStyle='#4B2E42';
  b.L.forEach((q,k)=>x.fillText(q,l+w/2,u+h/2+(k-(b.L.length-1)/2)*lh));
  x.globalAlpha=1
 }
}

// 말 보내기: 자리를 같이 실어 보내서 막 들어온 참에도 닿는다. 연결 중이면 8초까지 들고 있다가 이어지면 보낸다
const TKQ=[];
function tkOut(s){
 const o={c:s};
 TK.o=s;
 if(T.me){const p=[Math.round(T.me.x),Math.round(T.me.y)];if(T.camp!=null)o.s=p;else if(tab=='town'&&S.town&&!S.opt.hid){o.p=p;LV.px=p}}
 lvSend(o)
}
function tkFlush(){while(TKQ.length)tkOut(TKQ.shift()[0])}
function tkPut(s){
 if(LV.ws?.readyState==1&&LV.ok)return tkOut(s);
 const q=[s,Date.now()];
 TKQ.push(q);
 if(TKQ.length>4)TKQ.shift();
 if(!LV.ws){LV.t=0;lvOpen()}else if(LV.ws.readyState==1&&!LV.ok)lvHi();
 setTimeout(()=>{const i=TKQ.indexOf(q);if(i<0)return;TKQ.splice(i,1);toast(TKX.far);const e=$('.chb input');if(e&&!e.value)e.value=s},8000)
}
