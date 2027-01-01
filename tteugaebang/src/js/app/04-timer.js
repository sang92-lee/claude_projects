/* ---------- 타이머: 시작한 시각만 기억해서 앱을 꺼도 이어진다 ---------- */
// bank: 지금까지 잰 시간을 날짜와 작품에 적는다
function bank(end=Date.now()){
 const t=S.timer;
 let a=t.start;
 const p=P(t.pid),tot=Math.max(0,(end-a)/1000);
 while(a<end){const n=new Date(a);n.setHours(24,0,0,0);const b=Math.min(end,+n);day(dk(a)).sec+=(b-a)/1000;if(p)dayP(dk(a),p).s+=(b-a)/1000;a=b}
 if(p)p.sec=(p.sec||0)+tot;
 return tot
}
/* ---------- 뜨기 페이스: 시간을 재며 뜬 단으로 한 단에 걸린 시간을 적는다. 남과 견주지 않고 내 지난 기록만 보여 준다 ---------- */
const pcT=v=>{const m=Math.floor(v/60),s=v%60;return m?s?`${m}분 ${s}초`:`${m}분`:`${s}초`},
// 보여 줄 기록. 코 수를 적은 작품은 100코에 걸린 초로 바꾼다(그때 코 수가 넷째 값, 없으면 지금 코 수)
pcL=p=>p.co>0?(p.pc||[]).map(q=>[q[0],Math.max(1,Math.round(q[1]*100/(q[3]||p.co))),q[2]]):p.pc||[],
pcC=(p,v)=>v&&p.co>0?Math.max(1,Math.round(v*100/p.co)):v,
pcAvg=p=>{const l=pcL(p).slice(-5),d=l.reduce((a,q)=>a+q[2],0);return d?Math.round(l.reduce((a,q)=>a+q[1]*q[2],0)/d):0};
function pcAdd(p,s,d){
 if(!p||U(p)=='cm'||!(d>=1)||s<60)return 0;
 const v=Math.round(s/d);
 if(v<3||v>3600)return 0;
 (p.pc||=[]).push([Date.now(),v,Math.round(d),...p.co?[p.co]:[]]);
 p.pc=p.pc.slice(-80);
 delete p.pq;
 return v
}
// 한 주 넘게 전의 내 기록보다 빨라졌을 때만 말한다. 느려진 날은 아무 말도 안 한다
function pcCmp(p){
 const l=pcL(p),n=l.at(-1);
 if(!n)return'';
 const q=l.find(x=>n[0]-x[0]>=6.5*864e5&&n[0]-x[0]<100*864e5);
 if(!q||q[1]-n[1]<Math.max(3,q[1]*.05))return'';
 const w=Math.round((n[0]-q[0])/6048e5),g=pcT(q[1]-n[1]);
 if(p.co>0)return w<=1?`지난주보다 100코에 ${g} 빨라졌어요`:w<4?`${w}주 전보다 100코에 ${g} 빨라졌어요`:w<8?`한 달 전보다 100코에 ${g} 빨라졌어요`:`${Math.round(w/4.3)}달 전보다 100코에 ${g} 빨라졌어요`;
 return w<=1?`지난주보다 한 단에 ${g} 빨라졌어요`:w<4?`${w}주 전보다 한 단에 ${g} 빨라졌어요`:w<8?`한 달 전보다 한 단에 ${g} 빨라졌어요`:`${Math.round(w/4.3)}달 전보다 한 단에 ${g} 빨라졌어요`
}
// 달리기 시계처럼 2'05" 꼴. 재는 중이면 지금 페이스, 아니면 지난 기록
const pcM=v=>`${Math.floor(v/60)}'${String(v%60).padStart(2,'0')}"`,
pcNow=p=>pcC(p,pcN1(p)),
pcN1=p=>{if(U(p)=='cm')return 0;const t=S.timer;if(t&&t.pid==p.id&&t.r0!=null){const d=p.rows-t.r0,s=(Date.now()-t.start)/1000;if(d>=1&&s>=60)return Math.round(s/d)}return p.pc?.at(-1)?.[1]||0};
const pcU=p=>p?.co>0?'/100코':'/단';
/* ---------- 페이스 모양 ----------
   04-timer.js 의 pcT, pcM, pcAvg, pcNow, pcCmp 를 그대로 쓴다. pcRow 는 아래 것으로 바꿔 넣는다 */
// 지금 이 작품의 페이스를 재고 있고, 보이는 숫자가 지금 것인지
const pcOn=p=>{const t=S.timer;return!!(t&&t.pid==p.id&&t.r0!=null&&p.rows-t.r0>=1&&Date.now()-t.start>=6e4)},
// 실뭉치 시계: 꼭지 달린 실뭉치에 바늘이 돈다
pcIc=()=>`<svg class="pci" viewBox="0 0 32 32" aria-hidden="true"><path d="M13 3.500h6M16 4v4M25 8l2-2" fill="none" stroke="#6B3346" stroke-width="2.600" stroke-linecap="round"/><circle cx="16" cy="18.500" r="11" fill="#EE93A6" stroke="#6B3346" stroke-width="2.200"/><path d="M7 14.500Q14 8.500 24.500 13M5.800 20Q9 16.500 13 15.500M9 26Q9.500 22.500 12 21M15 28.500Q17 24.500 26 21" fill="none" stroke="#C4607A" stroke-width="1.700" stroke-linecap="round"/><circle cx="16" cy="18.500" r="6.800" fill="#FFF9EF"/><g class="pch"><path d="M16 18.500V13.800" stroke="#6B3346" stroke-width="2.400" stroke-linecap="round"/></g><circle cx="16" cy="18.500" r="1.500" fill="#6B3346"/></svg>`,
/* 뜨기 화면: 카드 맨 아래 단(밑단)처럼 붙는 줄. 없으면 빈 글. 누르면 작품 자세히로 간다 */
// 재는 동안 숫자만 바꾼다. 버튼을 통째로 다시 만들지 않아 바늘이 안 튄다
pcTick=()=>{
 const p=cur(),e=document.querySelector('.now .pcv');
 if(!p||!e||!S.timer||e.classList.contains('wt')||e.classList.contains('nw'))return;
 const b=e.querySelector('b'),v=pcM(pcNow(p)),on=pcOn(p);
 if(b.textContent!=v)b.textContent=v;
 if(e.classList.contains('on')!=on){e.classList.toggle('on',on);e.querySelector('em').textContent=on?'재는 중':'지난 기록'}
},
// 시계 바늘: 재는 동안 0.5초에 한 칸(45도). 방 그리는 박자(rmLoop)가 부른다. 시각으로 정하므로 카드를 다시 그려도 안 튄다.
// 장면마다 화면을 뒤지면 그게 더 비싸서, 0.5초 칸이 바뀌었거나 카드가 새로 그려졌을(기억한 바늘이 떨어져 나갔을) 때만 찾는다.
// 카드를 새로 끼운 자리(panel)에서는 pcHand(1) 로 바로 맞춰, 새 바늘이 12시로 한 번 번쩍이지 않게 한다
pcHand=f=>{const n=Math.floor(Date.now()/500),o=pcHand.e;if(!f&&n==pcHand.n&&(!o||o.isConnected))return;pcHand.n=n;const e=pcHand.e=document.querySelector('.now .pcv .pch');if(!e)return;const k=e.closest('.pcv').classList.contains('on')?n%8:0;if(e._k!==k){e._k=k;e.style.transform=k?`rotate(${k*45}deg)`:''}},
// 카드 위쪽: 대바늘에 걸린 코와 그 아래로 뜬 두 단. y 는 실 색
pcNd=y=>{
 const O='#6B3346',v=u=>`M7 ${u+11}C2 ${u+8} 1 ${u+3} 2 ${u-1}C5 ${u} 7 ${u+4} 7 ${u+11}C7 ${u+4} 9 ${u} 12 ${u-1}C13 ${u+3} 12 ${u+8} 7 ${u+11}Z`,
 f=`M3.500 24C1.500 14 3 5 7 5`,g=f+`S12.500 14 10.500 24`,l=(d,w,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`,
 pt=(i,h,q)=>`<pattern id="${i}" width="14" height="${h}" patternUnits="userSpaceOnUse">${q}</pattern>`,
 dk=mix(y,'#4B1F33',.42);
 return`<svg class="pcw" aria-hidden="true"><defs>${pt('pcwp',50,l(g,5.6,O)+l(g,3.2,y)+`<rect y="22" width="14" height="28" fill="${dk}"/><path d="${v(24)}${v(36)}" fill="${y}"/>`)}${pt('pcwq',50,l(f,5.6,O)+l(f,3.2,y))}</defs><rect width="100%" height="50" fill="url(#pcwp)"/><rect class="pcw1" x="-12" y="11" height="7" rx="3.500" fill="#E6BE8E" stroke="#6B4636" stroke-width="2"/><rect width="100%" height="21" fill="url(#pcwq)"/><circle cx="-13" cy="14.500" r="5.500" fill="#F2C25B" stroke="#6B4636" stroke-width="2"/></svg>`
};
/* 쉴 때 카드. s 뜬 초, d 뜬 단, v 페이스(pcAdd 가 돌려준 값) */
/* 작품 자세히: 지난 열 번을 실 한 가닥으로 잇는다. 위로 갈수록 빠르다 */
// 쉴 때 카드: 8초 뒤나 아무 데나 누르면 사라진다
let pcZt=0;
function pcHide(){clearTimeout(pcZt);const e=document.querySelector('.pcz');if(!e)return;e.classList.add('bye');setTimeout(()=>e.remove(),200)}
function pcShow(p,s,d,v){
 document.querySelector('.pcz')?.remove();clearTimeout(pcZt);
 document.body.insertAdjacentHTML('beforeend',pcEnd(p,s,d,v));
 const e=document.querySelector('.pcz');
 try{e.popover='manual';e.showPopover()}catch(x){}
 pcZt=setTimeout(pcHide,8000);
 setTimeout(()=>addEventListener('pointerdown',pcHide,{once:true}),400)
}
function commit(end=Date.now()){if(!S.timer)return 0;const tot=bank(end);okTime(end);htKeep(tot,end);S.lst={p:S.timer.pid,s:tot,t:end};S.timer=null;S.rst=end;rsOff();if(!BC)wake(0);tmNote();twSoon();window.mdOff?.();return tot}
const running=()=>S.timer?(Date.now()-S.timer.start)/1000:0;
// 화면 켜 두기는 하나만 잡는다. 겹쳐 잡으면 놓아도 화면이 안 꺼진다
let lock,wkOn=0;
// 쉬는 화면(21-rest.js)이 쓰는 값. 앞쪽 파일에서도 읽어서 여기 둔다. RS 쉬는 화면 조각, rsAt 마지막으로 만지거나 단을 센 때, rsFree 화면을 놓아 줬는지, rsWn 놓기 전에 알렸는지
let RS=null,rsAt=Date.now(),rsFree=0,rsWn=0;
async function wake(on){
 if(on&&typeof mdOn=='function'&&mdOn()&&!VO.on)on=0;
 wkOn=on;
 try{
  if(on){
   if(lock&&!lock.released)return;
   const l=await navigator.wakeLock?.request('screen');
   if(!wkOn||lock&&!lock.released)return void l?.release();
   lock=l
  }else{const l=lock;lock=null;await l?.release()}
 }catch(e){}
}
// 앱 밖에서도 폰 맨 위 알림에 '뜨는 중'이 남는다. 지난 시간은 폰이 시작 시각으로 센다
let tmA=0;
// 알림에 적는 지금 단수. 남은 단수와 헷갈리지 않게 이름표를 붙인다: "현재 23단째", cm면 "현재 23cm", 아직 0이면 "아직 0단"
const tmAt=p=>{const r=Math.round(p.rows*10)/10,u=U(p);return r<=0?`아직 ${r}${u}`:u=='cm'?`현재 ${r}cm`:`현재 ${r}${u}째`};
async function tmNote(ask,mn){
 const id=++tmA;
 try{
  if(!('Notification'in window)||!navigator.serviceWorker)return;
  if(ask&&S.timer&&Notification.permission=='default')await Notification.requestPermission();
  if(Notification.permission!='granted')return;
  const g=await navigator.serviceWorker.getRegistration();
  if(!g||id!=tmA)return;
  const t=S.timer,p=t&&P(t.pid);
  if(!p){for(const n of await g.getNotifications({tag:'tm'}))n.close();return}// 아이폰은 알림을 바꿔 끼우지 못하고 쌓는다. 그래서 한 번 뜨기 시작할 때 하나만 보낸다
  const ap=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;
  if(ap&&!mn){if(t.nt)return;t.nt=1;save()}const d=new Date(t.start),h=d.getHours(),wh=`${h<12?'오전':'오후'} ${h%12||12}시 ${d.getMinutes()}분`;
  await g.showNotification(mn?`집중 ${mn}분째…`:`${p.name} 뜨는 중`,{
   tag:'tm',
   renotify:!!mn,
   body:ap?`${wh}에 뜨기 시작했어요`:`${wh}부터 뜨고 있어요. ${tmAt(p)}`,
   icon:'icon-192.png',
   timestamp:t.start,
   silent:!mn,
   requireInteraction:true,
   actions:[{action:'row',title:U(p)=='cm'?'길이 더하기':'한 단'},{action:'stop',title:'쉬기'}]
  });
  if(!S.timer)tmNote()
 }catch(e){}
}
function tmAct(a){
 if(!S.timer)return;
 if(a=='row'){const p=P(S.timer.pid);if(view&&view.id!=p.id)A.closeV();if(!view)tab='home';S.cur=p.id;render();bump(p,1);tmNote()}else if(a=='stop')stop()
}
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.tm)tmAct(e.data.tm)});
function start(p){
 S.timer={pid:p.id,start:Date.now(),last:Date.now(),brk:Date.now(),r0:p.rows};
 twSoon();
 window.mdAuto?.(p);
 wake(1);
 tmNote(1);
 sound();
 save();
 render();
 if(!solo())say('me','시작! 천천히 떠요')
}
function stop(){
 const t=S.timer,p=P(t.pid),s=commit(),pd=p?r1(p.rows-(t.r0??p.rows)):0,pc=pcAdd(p,s,pd);
 if(p&&!pc&&s>=60&&U(p)!='cm')p.pq={s,t:Date.now()};
 ttlLong(s);
 // 화면을 끈 채 알림에서 쉬었으면 서버에도 그만 뜬다고 알린다
 if(document.hidden&&S.acct&&dvTm){dvTm=0;api('dev',{h:1,tm:0}).catch(()=>{})}
 wake(0);
 sound();
 save();
 render();/* 뜨면서 계속 셌으면 다시 묻지 않는다 */if(s>=60&&p&&p.id==S.cur&&!(p.lt>t.start&&Date.now()-p.lt<9e5))return rowsSheet('얼마나 떴어요?',`${hm(s)} 떴어요. ${U(p)=='cm'?'길이':'단수'}만 적고 푹 쉬어요.`,p.id);
 if(pc)return pcShow(p,s,pd,pc);
 toast(s<60?s>2?`${Math.round(s)}초 떴어요. 잘 쉬어요!`:'잘 쉬어요':`${hm(s)} 떴어요. 잘 쉬어요!`)
}
function comeback(){
 const t=S.timer;
 if(!t)return;
 rsSeen();
 // 앱을 30분 넘게 나가 있다 돌아왔으면 그 길이를 적어 둔다. "몇 단 떴어요?" 창이 "앱을 나가 있던 N분 빼기"를 보여 준다
 if(t.hid){const a=t.hid;delete t.hid;if(Date.now()-a>=18e5)t.aw=[a,Date.now()]}
 wake(1);
 if(Date.now()-t.last>12*3600e3)sheet(`<h2>아직 뜨는 중이에요?</h2><p>타이머가 ${hm(running())}째 돌고 있어요. 마지막으로 단을 센 건 ${hm((Date.now()-t.last)/1000)} 전이에요.</p><div class="row"><button class="btn" data-a="keep">계속 떴어요</button><button class="btn main" data-a="trim">마지막 단까지만</button></div><button type="button" class="lkp" data-i="clock" data-a="secS" data-id="${t.pid}">시간을 직접 고칠게요</button>`)
}
// 바늘 글에서 찾는 말(코바늘·crochet·かぎ針 / 대바늘·줄바늘·장갑바늘·knitting·circular·棒針·輪針). 번역기가 건드리지 않게 부호로 적는다
const PCKC=new RegExp('\\ucf54\\ubc14\\ub298|crochet|\\u304b\\u304e\\u91dd','i'),PCKK=new RegExp('\\ub300\\ubc14\\ub298|\\uc904\\ubc14\\ub298|\\uc7a5\\uac11\\ubc14\\ub298|knitting|circular|\\u68d2\\u91dd|\\u8f2a\\u91dd','i');
// 이 작품이 코바늘('c')인지 대바늘('k')인지. 바늘통에서 고른 바늘을 먼저 보고, 없으면 적어 둔 바늘 글에서 읽는다. 모르면 ''
const pcK=p=>{
 const n=p?.nd&&(S.ndl||[]).find(q=>q.id==p.nd),t=p?.needle||'';
 return n?(n.t=='c'?'c':'k'):PCKC.test(t)?'c':PCKK.test(t)?'k':''
},
// 종류마다 내 평균(초). 작품마다 지난 다섯 번을 단수로 무게를 줘서 모은다. 섞은 평균은 만들지 않는다
pcKA=u=>{
 const o={c:[0,0],k:[0,0]};
 for(const p of S.projects){const k=pcK(p);if(!k||U(p)=='cm'||!(p.co>0)!=!u)continue;for(const q of pcL(p).slice(-5)){o[k][0]+=q[1]*q[2];o[k][1]+=q[2]}}
 return{c:o.c[1]?Math.round(o.c[0]/o.c[1]):0,k:o.k[1]?Math.round(o.k[0]/o.k[1]):0}
};
/* 페이스에 바늘 종류 보이기. 04-timer.js 의 pcBar, pcEnd, pcRow 를 아래 것으로 바꾼다. 나머지 pc… 는 그대로 쓴다
   밖에서 받는 것: pcK(p) → 'c' 코바늘, 'k' 대바늘, '' 모름 / pcKA() → {c:초 또는 0, k:초 또는 0} */
const pcKn=k=>k=='c'?'코바늘':'대바늘',
// 바늘 그림과 이름. 모르면 빈 글. 그림은 바늘 창 ndIc 와 같은 선
pcKi=k=>k?`<i class="pck"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${k=='c'?'M7 21L12 8C13.400 3.400 19 4.600 17.600 9.200':'M5 20.500L16 7.500M17.200 4.600a1.500 1.500 0 1 0 .01 0'}"/></svg>${pcKn(k)}</i>`:'',
// 내 평균: 종류마다 한 칸. 지금 작품의 종류(k)를 돋보이게. 기록이 없는 종류는 빼고, 둘 다 없으면 빈 글
pcKr=(k,p)=>{
 const a=pcKA(p.co>0),l=['c','k'].filter(q=>a[q]);
 return l.length?`<div class="pcka"><p>내 평균</p><div>${l.map(q=>`<span${q==k?' class="on"':''}>${pcKi(q)}<b>${pcM(a[q])}<small>${pcU(p)}</small></b></span>`).join('')}</div></div>`:''
},
/* 쉴 때 카드. s 뜬 초, d 뜬 단, v 페이스 */
pcEnd=(p,s,d,v)=>{
 const c=pcCmp(p);
 return`<div class="pcz" role="status">${pcNd(pcol(p))}<button type="button" class="pcx" data-a="pcX" aria-label="닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button><p class="pch1">잘 떴어요, 푹 쉬어요</p><dl><div class="m"><dt>페이스${pcKi(pcK(p))}</dt><dd>${pcM(pcC(p,v))}<small>${pcU(p)}</small></dd></div><div><dt>뜬 시간</dt><dd>${hm(s)}</dd></div><div><dt>뜬 만큼</dt><dd>${r1(d)}${U(p)}</dd></div></dl>${c?`<p class="pcup">${c}</p>`:''}</div>`
};
// 모든 작품의 페이스 기록을 시간순으로. cm 로 세는 작품은 뺀다
const pcAll=u=>S.projects.filter(p=>U(p)!='cm'&&(!u||p.co>0)).flatMap(p=>(u?pcL(p):p.pc||[]).map(q=>({t:q[0],v:q[1],n:q[2],k:pcK(p),id:p.id,name:p.name}))).sort((a,b)=>a.t-b.t);
/* 페이스를 볼 수 있는 곳. 04-timer.js 의 pcBar, pcRow 를 아래 것으로 바꾸고 pcFl, pcSheet 를 더한다
   누르면 A.pcS(id) → sheet(pcSheet(P(id))) */
/* 뜨기 화면: 카드 맨 아래 띠. cm 작품만 없다. 아직 기록이 없으면 연하게(nw) 재는 법을 알려 준다 */
const pcBar=p=>{
 if(U(p)=='cm')return'';
 const v=pcNow(p),on=pcOn(p),w=!v&&S.timer?.pid==p.id;
 return`<button type="button" class="pcv${on||w?' on':''}${v?'':w?' wt':' nw'}" data-a="pcS" data-id="${p.id}">${pcIc()}<span class="pcn">페이스${pcKi(pcK(p))}</span>${v?`<b>${pcM(v)}</b><small>${pcU(p)}</small>`:''}<em>${v?p.co>0?`한 단 ${pcM(pcN1(p))}`:on?'재는 중':'지난 기록':w?'한 단 뜨면 나와요':'재생을 누르면 재요'}</em></button>`
},
// 흐름 한 줄: 최근 세 번을 그 앞 다섯 번까지와 견준다. 느려져도 나쁘게 말하지 않는다
pcFl=p=>{
 const l=pcL(p),m=q=>q.reduce((a,x)=>a+x[1]*x[2],0)/q.reduce((a,x)=>a+x[2],0),c=pcCmp(p);
 if(c)return c;
 if(l.length<4)return'몇 번 더 재면 흐름이 보여요';
 const r=m(l.slice(-3))/m(l.slice(-8,-3));
 return r<=.95?'요즘 조금씩 빨라지고 있어요':r>=1.05?'요즘은 느긋하게 뜨고 있어요':'늘 비슷하게 뜨고 있어요'
},
/* 페이스 창. sheet() 에 넣을 글 */
pcSheet=p=>{
 const l=pcL(p).slice(-10),n=l.length,k=pcK(p),on=pcOn(p),w=S.timer?.pid==p.id,v=pcNow(p),a=pcAvg(p),W=320,H=168,
 q=l.map(x=>x[1]),mn=Math.min(...q,a),mx=Math.max(...q,a),r=Math.max(mx-mn,a*.25,4),m0=(mn+mx)/2,
 Y=s=>+(90+(s-m0)/r*84).toFixed(1),X=i=>+(n>1?20+i*(W-44)/(n-1):40).toFixed(1),
 day=t=>{const d=new Date(t);return dk(t)==dk()?'오늘':dayTxt(dk(t)).replace(/ [^ ]+$/,'')},
 clk=t=>{const d=new Date(t);return`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`},
 L=l.map((x,i)=>[X(i),Y(x[1])]),
 path=L.map(([x,y],i)=>{if(!i)return`M${x} ${y}`;const[a0,b0]=L[i-1],h=(x-a0)*.42;return`C${(a0+h).toFixed(1)} ${b0} ${(x-h).toFixed(1)} ${y} ${x} ${y}`}).join(''),
 ball=(x,y)=>`<g transform="translate(${x} ${y}) scale(.62)" fill="none" stroke-linecap="round" stroke-linejoin="round">${yarnSvg(yarnL('#EE93A6',[],0,{s:1,i:'#6B3346',d:'#B4506B'}))}</g>`,
 // 숫자는 점 위. 천장에 닿거나 실이 위에서 내려오면 아래
 tx=(x,y,s,an,dn)=>`<text x="${x}" y="${dn||y<34?y+29:y-17}" text-anchor="${an}">${pcM(s)}</text>`,
 g=n>1?`<svg class="pcgs" viewBox="0 0 ${W} ${H}" role="img" aria-label="지난 ${n}번 페이스: ${q.map(pcM).join(', ')}"><path class="av" d="M4 ${Y(a)}H${W-4}"/><path class="y1" d="${path}"/><path class="y2" d="${path}"/>${L.slice(0,-1).map(([x,y])=>`<circle class="dt" cx="${x}" cy="${y}" r="4.600"/>`).join('')}${ball(...L[n-1])}${tx(4,L[0][1],q[0],'start')}${tx(W-4,L[n-1][1],q[n-1],'end',L[n-2][1]<L[n-1][1])}</svg><div class="pcgx"><span>${day(l[0][0])}</span><span>위로 갈수록 빨라요</span><span>${day(l[n-1][0])}</span></div>`
  :`<svg class="pcgs" viewBox="0 0 ${W} 112" aria-hidden="true"><path class="av" d="M${n?60:40} 62C110 62 120 36 170 40S250 26 292 22"/>${n?ball(40,62)+tx(40,62,q[0],'middle'):'<circle class="em" cx="24" cy="62" r="12"/>'}<circle class="em" cx="112" cy="55" r="4.600"/><circle class="em" cx="170" cy="40" r="4.600"/><circle class="em" cx="232" cy="33" r="4.600"/><circle class="em" cx="292" cy="22" r="4.600"/></svg>`;
 return`<h2>페이스</h2><p class="pcs1"><b>${esc(p.name)}</b>${pcKi(k)}</p><div class="pcg pcsg"><div class="pcgt"><span class="pcgv${v?'':' no'}">${v?pcM(v):`-'--"`}<small>${pcU(p)}</small></span>${v?`<span class="pcsd${on?' on':''}">${on?'재는 중':day(l[n-1][0])}</span>`:''}</div>${v&&p.co>0?`<p class="pcfl">한 단(${p.co}코)에 ${pcT(pcN1(p))}</p>`:''}${n?`<p class="pcfl">${pcFl(p)}</p>`:''}${g}${n>1?`<p class="pcav"><svg viewBox="0 0 22 6" aria-hidden="true"><path d="M2 3H20"/></svg>지난 ${Math.min(5,n)}번 평균 <b>${pcM(a)}</b></p>`:`<p class="pcg1">${n?'다음에 재면 여기서 실이 이어져요':w?'한 단 넘게 뜨고 쉬면 첫 점이 찍혀요':'뜨기 시작을 누르고, 한 단 넘게 뜬 뒤 쉬면 첫 점이 찍혀요'}</p>`}${pcKr(k,p)}${p.co>0?'':'<p class="pcnk">작품 고치기에 전체 코 수를 적으면 100코 페이스로 보여 줘요</p>'}${k?'':'<p class="pcnk">작품에 바늘을 적어 두면 코바늘과 대바늘 평균을 따로 보여 줘요</p>'}</div>${n?`<h3>잰 기록</h3><ul class="grp pcl">${l.slice().reverse().map(x=>`<li><span>${day(x[0])}<small>${clk(x[0])}</small></span><b>${pcM(x[1])}<small>${pcU(p)}</small></b><em>${r1(x[2])}${U(p)}</em></li>`).join('')}</ul>`:''}<button type="button" class="btn pcsa" data-a="pcCal">달력에서 전체 보기</button>`
},
/* 작품 자세히: 전과 같고 '크게 보기'만 붙었다 */
pcRow=p=>{
 const l=pcL(p).slice(-10),n=l.length;
 if(!n||U(p)=='cm')return'';
 const v=l.at(-1)[1],a=pcAvg(p),c=pcCmp(p),W=300,H=92,q=l.map(x=>x[1]),mn=Math.min(...q,a),mx=Math.max(...q,a),r=Math.max(mx-mn,a*.25,4),m0=(mn+mx)/2,
 Y=s=>+(H/2+(s-m0)/r*56).toFixed(1),X=i=>+(n>1?16+i*(W-36)/(n-1):W/2).toFixed(1),
 day=t=>{const d=new Date(t);return dk(t)==dk()?'오늘':dayTxt(dk(t)).replace(/ [^ ]+$/,'')},
 L=l.map((x,i)=>[X(i),Y(x[1])]),
 path=L.map(([x,y],i)=>{if(!i)return`M${x} ${y}`;const[a0,b0]=L[i-1],h=(x-a0)*.42;return`C${(a0+h).toFixed(1)} ${b0} ${(x-h).toFixed(1)} ${y} ${x} ${y}`}).join(''),
 [ex,ey]=L[n-1];
 return`<div class="sec pcsc"><span>페이스</span><button type="button" data-a="pcS" data-id="${p.id}">크게 보기</button></div><div class="pcg"><div class="pcgt"><span class="pcgv">${pcM(v)}<small>${pcU(p)}</small></span>${n>1?`<span class="pcga"><small>지난 ${Math.min(5,n)}번 평균</small>${pcM(a)}</span>`:''}</div>${n>1?`<svg class="pcgs" viewBox="0 0 ${W} ${H}" role="img" aria-label="지난 ${n}번 페이스: ${q.map(pcM).join(', ')}"><path class="av" d="M4 ${Y(a)}H${W-4}"/><path class="y1" d="${path}"/><path class="y2" d="${path}"/>${L.slice(0,-1).map(([x,y])=>`<circle class="dt" cx="${x}" cy="${y}" r="4.200"/>`).join('')}<g transform="translate(${ex} ${ey})"><circle r="10" fill="#EE93A6" stroke="#6B3346" stroke-width="2.200"/><path d="M-7-3Q0-9 7.500-4M-8.500 2Q0-4 9 1M-4 8Q-2 3 6 4" fill="none" stroke="#B4506B" stroke-width="1.700" stroke-linecap="round"/></g></svg><div class="pcgx"><span>${day(l[0][0])}</span><span>위로 갈수록 빨라요</span><span>${day(l.at(-1)[0])}</span></div>`:'<p class="pcg1">시간을 재며 뜰 때마다 실이 한 칸씩 이어져요</p>'}${pcKr(pcK(p),p)}${c?`<p class="pcup">${c}</p>`:''}</div>`
};
/* 달력 탭의 "내 페이스". cal() 에서 #dyl 다음, peek 앞에 ${calPace(y,m)} 로 넣는다 (m 은 0~11)
   밖에서 받는 것: pcAll() → [{t 시각, v 초/단, n 단수, k 'c'|'k'|'', id, name}] 시간순 */
let calU=null;
const CLPK=['c','k',''],
// 종류마다 실 색(바깥, 안)과 점 모양. 색을 못 가려도 점 모양으로 갈린다
CLPC={c:['#B4506B','#F2A5B5'],k:['#3F7396','#A3CBE3'],'':['#7D6A76','#CDBFC8']},
clpDt=(k,x,y,r=4.6)=>k=='k'?`<rect class="dt" x="${(x-r*.9).toFixed(1)}" y="${(y-r*.9).toFixed(1)}" width="${(r*1.8).toFixed(1)}" height="${(r*1.8).toFixed(1)}" rx="1" transform="rotate(45 ${x} ${y})" style="stroke:${CLPC[k][0]}"/>`:`<circle class="dt" cx="${x}" cy="${y}" r="${r}" style="stroke:${CLPC[k][0]}${k?'':';fill:'+CLPC[k][1]}"/>`,
clpNm=k=>k?pcKi(k):'<i class="pck">바늘 안 적음</i>',
clpAv=l=>{const n=l.reduce((a,q)=>a+q.n,0);return n?Math.round(l.reduce((a,q)=>a+q.v*q.n,0)/n):0},
clpIn=(L,y,m)=>{const a=+new Date(y,m,1),b=+new Date(y,m+1,1);return L.filter(q=>q.t>=a&&q.t<b)},
// 부드럽게 잇되 점 밖으로 넘치지 않는 실
clpLn=(k,P)=>{
 const d=P.map(([x,y],i)=>{if(!i)return`M${x} ${y}`;const[a,b]=P[i-1],h=(x-a)*.42;return`C${(a+h).toFixed(1)} ${b} ${(x-h).toFixed(1)} ${y} ${x} ${y}`}).join('');
 return P.length>1?`<path d="${d}" stroke="${CLPC[k][0]}" stroke-width="5.400"/><path d="${d}" stroke="${CLPC[k][1]}" stroke-width="2.800"/>`:''
},
// 눈금 두 줄에 쓸 보기 좋은 초
clpTk=(a,b)=>{const s=[5,10,15,30,60,120,300,600].find(s=>(b-a)/s<=3)||900,o=[];for(let v=Math.ceil(a/s)*s;v<=b;v+=s)if(v>0)o.push(v);return o.length>2?[o[0],o.at(-1)]:o},
// 그래프 한 장. G 는 [[종류,[[가로,초]…]]…], xs 는 [[가로,글자,굵게]…]
clpG=(G,xs,H,al)=>{
 const W=320,q=G.flatMap(g=>g[1].map(p=>p[1])),mn=Math.min(...q),mx=Math.max(...q),pd=Math.max(mx-mn,mn*.2,8)*.18,a=mn-pd,b=mx+pd,T=12,B=H-26,Y=s=>+(T+(s-a)/(b-a)*(B-T)).toFixed(1);
 return`<svg class="clpg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${al}">${clpTk(a,b).map(s=>`<path class="gl" d="M44 ${Y(s)}H${W}"/><text x="0" y="${Y(s)+4.5}">${pcM(s)}</text>`).join('')}${G.map(([k,l])=>{const P=l.map(([x,s])=>[+x.toFixed(1),Y(s)]);return clpLn(k,P)+P.map(p=>clpDt(k,...p)).join('')}).join('')}${xs.map(([x,t,on])=>`<text class="x${on?' on':''}" x="${x}" y="${H-4}" text-anchor="middle">${t}</text>`).join('')}</svg>`
},
calPace=(y,m)=>{
 const A0=pcAll(),L0=clpIn(A0,y,m),has=A0.some(q=>P(q.id)?.co>0),u=has&&(calU!=null?calU:L0.every(q=>P(q.id)?.co>0)),uq=u?{co:1}:{},A=u?pcAll(1):A0,L=clpIn(A,y,m),pm=new Date(y,m-1,1),B=clpIn(A,pm.getFullYear(),pm.getMonth()),mo=i=>LANG=='en'?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i]:`${i+1}월`,hd='<h2>내 페이스</h2>'+(has?`<div class="ezt" role="tablist">${[[1,'100코'],[0,'한 단']].map(([k,n])=>`<button type="button" role="tab" data-a="calU" data-id="${k}" aria-selected="${!!k==!!u}">${n}</button>`).join('')}</div>`:''),
 box=h=>`<section id="calp">${hd}<div class="grp clpb">${h}</div></section>`;
 if(!A.length)return box(`<svg class="pcgs" viewBox="0 0 320 88" aria-hidden="true"><path class="av" d="M40 62C110 62 120 38 170 42S250 28 292 24"/><circle class="em" cx="24" cy="62" r="11"/><circle class="em" cx="112" cy="54" r="4.600"/><circle class="em" cx="170" cy="42" r="4.600"/><circle class="em" cx="232" cy="33" r="4.600"/><circle class="em" cx="292" cy="24" r="4.600"/></svg><p class="clp0">뜨기 시작을 누르고, 한 단 넘게 뜬 뒤 쉬면 여기에 페이스가 쌓여요</p>`);
 const t0=+new Date(y,m,1),t1=+new Date(y,m+1,1),dn=new Date(y,m+1,0).getDate(),X=t=>56+(t-t0)/(t1-t0)*254,dx=d=>56+(d-.5)/dn*254,
 by=l=>CLPK.map(k=>[k,l.filter(q=>q.k==k)]).filter(g=>g[1].length),K=by(L),
 // 지난달과 견주는 말. 조금(3초나 3%) 다른 것은 비슷하다고 한다
 cmp=(k,v)=>{const o=clpAv(B.filter(q=>q.k==k)),d=o-v,w=mo(pm.getMonth());return!o?'':Math.abs(d)<Math.max(3,o*.03)?`${w}과 비슷하게 떴어요`:d>0?u?`${w}보다 100코에 ${pcT(d)} 빨라졌어요`:`${w}보다 한 단에 ${pcT(d)} 빨라졌어요`:u?`${w}보다 100코에 ${pcT(-d)} 느긋해졌어요`:`${w}보다 한 단에 ${pcT(-d)} 느긋해졌어요`},
 // 여섯 달 평균
 M=[...Array(6)].map((_,i)=>{const d=new Date(y,m-5+i,1);return[d.getMonth(),clpIn(A,d.getFullYear(),d.getMonth())]}),mx=i=>66+i*47,
 mg=CLPK.map(k=>[k,M.map((q,i)=>[mx(i),clpAv(q[1].filter(z=>z.k==k))]).filter(q=>q[1])]).filter(g=>g[1].length),
 mh=M.filter(q=>q[1].length).length>1?`<h3>달마다 평균</h3>${clpG(mg,M.map((q,i)=>[mx(i),mo(q[0]),i==5]),104,'여섯 달 평균 페이스')}`:'',
 J=[...new Set(L.map(q=>q.id).reverse())].map(i=>L.filter(q=>q.id==i));
 return box((L.length?`${clpG(K.map(([k,l])=>[k,l.map(q=>[X(q.t),q.v])]),[1,10,20,dn].map(d=>[dx(d),d]),176,`${mo(m)} 페이스`)}<p class="clph">위로 갈수록 빨라요</p><ul class="clpk">${K.map(([k,l])=>{const v=clpAv(l),c=cmp(k,v);return`<li><svg viewBox="0 0 26 14" aria-hidden="true"><path d="M2 7H24" stroke="${CLPC[k][0]}" stroke-width="5.400"/><path d="M2 7H24" stroke="${CLPC[k][1]}" stroke-width="2.800"/>${clpDt(k,13,7,4.2)}</svg>${clpNm(k)}<b><i>평균</i>${pcM(v)}<small>${pcU(uq)}</small></b>${c?`<p>${c}</p>`:''}</li>`}).join('')}</ul>`:`<p class="clp0 clp1">이 달엔 잰 기록이 없어요</p>`)+mh)
  .replace('</div></section>',J.length?`</div><div class="grp clpj">${J.map(l=>`<button type="button" class="gr" data-a="pcS" data-id="${l[0].id}"><span><b>${esc(l[0].name)}</b><small>${l.length}번 쟀어요</small></span><strong>${pcM(clpAv(l))}<small>${pcU(uq)}</small></strong><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`).join('')}</div></section>`:'</div></section>')
};
