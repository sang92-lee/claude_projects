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
pcAvg=p=>{const l=(p.pc||[]).slice(-5),d=l.reduce((a,q)=>a+q[2],0);return d?Math.round(l.reduce((a,q)=>a+q[1]*q[2],0)/d):0};
function pcAdd(p,s,d){
 if(!p||U(p)=='cm'||!(d>=1)||s<60)return 0;
 const v=Math.round(s/d);
 if(v<3||v>3600)return 0;
 (p.pc||=[]).push([Date.now(),v,Math.round(d)]);
 p.pc=p.pc.slice(-80);
 delete p.pq;
 return v
}
// 한 주 넘게 전의 내 기록보다 빨라졌을 때만 말한다. 느려진 날은 아무 말도 안 한다
function pcCmp(p){
 const l=p.pc||[],n=l.at(-1);
 if(!n)return'';
 const q=l.find(x=>n[0]-x[0]>=6.5*864e5&&n[0]-x[0]<100*864e5);
 if(!q||q[1]-n[1]<Math.max(3,q[1]*.05))return'';
 const w=Math.round((n[0]-q[0])/6048e5),g=pcT(q[1]-n[1]);
 return w<=1?`지난주보다 한 단에 ${g} 빨라졌어요`:w<4?`${w}주 전보다 한 단에 ${g} 빨라졌어요`:w<8?`한 달 전보다 한 단에 ${g} 빨라졌어요`:`${Math.round(w/4.3)}달 전보다 한 단에 ${g} 빨라졌어요`
}
// 달리기 시계처럼 2'05" 꼴. 재는 중이면 지금 페이스, 아니면 지난 기록
const pcM=v=>`${Math.floor(v/60)}'${String(v%60).padStart(2,'0')}"`,
pcNow=p=>{if(U(p)=='cm')return 0;const t=S.timer;if(t&&t.pid==p.id&&t.r0!=null){const d=p.rows-t.r0,s=(Date.now()-t.start)/1000;if(d>=1&&s>=60)return Math.round(s/d)}return p.pc?.at(-1)?.[1]||0};
const pcU=()=>'/단';
/* ---------- 페이스 모양 ----------
   04-timer.js 의 pcT, pcM, pcAvg, pcNow, pcCmp 를 그대로 쓴다. pcRow 는 아래 것으로 바꿔 넣는다 */
// 지금 이 작품의 페이스를 재고 있고, 보이는 숫자가 지금 것인지
const pcOn=p=>{const t=S.timer;return!!(t&&t.pid==p.id&&t.r0!=null&&p.rows-t.r0>=1&&Date.now()-t.start>=6e4)},
// 실뭉치 시계: 꼭지 달린 실뭉치에 바늘이 돈다
pcIc=()=>`<svg class="pci" viewBox="0 0 32 32" aria-hidden="true"><path d="M13 3.500h6M16 4v4M25 8l2-2" fill="none" stroke="#6B3346" stroke-width="2.600" stroke-linecap="round"/><circle cx="16" cy="18.500" r="11" fill="#EE93A6" stroke="#6B3346" stroke-width="2.200"/><path d="M7 14.500Q14 8.500 24.500 13M5.800 20Q9 16.500 13 15.500M9 26Q9.500 22.500 12 21M15 28.500Q17 24.500 26 21" fill="none" stroke="#C4607A" stroke-width="1.700" stroke-linecap="round"/><circle cx="16" cy="18.500" r="6.800" fill="#FFF9EF"/><g class="pch"><path d="M16 18.500V13.800" stroke="#6B3346" stroke-width="2.400" stroke-linecap="round"/></g><circle cx="16" cy="18.500" r="1.500" fill="#6B3346"/></svg>`,
/* 뜨기 화면: 카드 맨 아래 단(밑단)처럼 붙는 줄. 없으면 빈 글. 누르면 작품 자세히로 간다 */
pcBar=p=>{
 const v=pcNow(p),on=pcOn(p);
 return v?`<button type="button" class="pcv${on?' on':''}" data-a="openP" data-id="${p.id}">${pcIc()}<span class="pcn">페이스</span><b>${pcM(v)}</b><small>${pcU()}</small><em>${on?'재는 중':'지난 기록'}</em></button>`:S.timer?.pid==p.id&&U(p)!='cm'?`<button type="button" class="pcv on wt" data-a="openP" data-id="${p.id}">${pcIc()}<span class="pcn">페이스</span><em>한 단 뜨면 나와요</em></button>`:''
},
// 재는 동안 숫자만 바꾼다. 버튼을 통째로 다시 만들지 않아 바늘이 안 튄다
pcTick=()=>{
 const p=cur(),e=document.querySelector('.now .pcv');
 if(!p||!e||!S.timer||e.classList.contains('wt'))return;
 const b=e.querySelector('b'),v=pcM(pcNow(p)),on=pcOn(p);
 if(b.textContent!=v)b.textContent=v;
 if(e.classList.contains('on')!=on){e.classList.toggle('on',on);e.querySelector('em').textContent=on?'재는 중':'지난 기록'}
},
// 카드 위쪽: 대바늘에 걸린 코와 그 아래로 뜬 두 단. y 는 실 색
pcNd=y=>{
 const O='#6B3346',v=u=>`M7 ${u+11}C2 ${u+8} 1 ${u+3} 2 ${u-1}C5 ${u} 7 ${u+4} 7 ${u+11}C7 ${u+4} 9 ${u} 12 ${u-1}C13 ${u+3} 12 ${u+8} 7 ${u+11}Z`,
 f=`M3.500 24C1.500 14 3 5 7 5`,g=f+`S12.500 14 10.500 24`,l=(d,w,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`,
 pt=(i,h,q)=>`<pattern id="${i}" width="14" height="${h}" patternUnits="userSpaceOnUse">${q}</pattern>`,
 dk=mix(y,'#4B1F33',.42);
 return`<svg class="pcw" aria-hidden="true"><defs>${pt('pcwp',50,l(g,5.6,O)+l(g,3.2,y)+`<rect y="22" width="14" height="28" fill="${dk}"/><path d="${v(24)}${v(36)}" fill="${y}"/>`)}${pt('pcwq',50,l(f,5.6,O)+l(f,3.2,y))}</defs><rect width="100%" height="50" fill="url(#pcwp)"/><rect class="pcw1" x="-12" y="11" height="7" rx="3.500" fill="#E6BE8E" stroke="#6B4636" stroke-width="2"/><rect width="100%" height="21" fill="url(#pcwq)"/><circle cx="-13" cy="14.500" r="5.500" fill="#F2C25B" stroke="#6B4636" stroke-width="2"/></svg>`
},
/* 쉴 때 카드. s 뜬 초, d 뜬 단, v 페이스(pcAdd 가 돌려준 값) */
pcEnd=(p,s,d,v)=>{
 const c=pcCmp(p);
 return`<div class="pcz" role="status">${pcNd(pcol(p))}<button type="button" class="pcx" data-a="pcX" aria-label="닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button><p class="pch1">잘 떴어요, 푹 쉬어요</p><dl><div class="m"><dt>페이스</dt><dd>${pcM(v)}<small>${pcU()}</small></dd></div><div><dt>뜬 시간</dt><dd>${hm(s)}</dd></div><div><dt>뜬 만큼</dt><dd>${r1(d)}${U(p)}</dd></div></dl>${c?`<p class="pcup">${c}</p>`:''}</div>`
},
/* 작품 자세히: 지난 열 번을 실 한 가닥으로 잇는다. 위로 갈수록 빠르다 */
pcRow=p=>{
 const l=(p.pc||[]).slice(-10),n=l.length;
 if(!n||U(p)=='cm')return'';
 const v=l.at(-1)[1],a=pcAvg(p),c=pcCmp(p),W=300,H=92,q=l.map(x=>x[1]),mn=Math.min(...q,a),mx=Math.max(...q,a),r=Math.max(mx-mn,a*.25,4),m0=(mn+mx)/2,
 Y=s=>+(H/2+(s-m0)/r*56).toFixed(1),X=i=>+(n>1?16+i*(W-36)/(n-1):W/2).toFixed(1),
 day=t=>{const d=new Date(t);return dk(t)==dk()?'오늘':`${d.getMonth()+1}.${d.getDate()}`},
 L=l.map((x,i)=>[X(i),Y(x[1])]),
 path=L.map(([x,y],i)=>{if(!i)return`M${x} ${y}`;const[a0,b0]=L[i-1],h=(x-a0)*.42;return`C${(a0+h).toFixed(1)} ${b0} ${(x-h).toFixed(1)} ${y} ${x} ${y}`}).join(''),
 [ex,ey]=L[n-1];
 return`<div class="sec">페이스</div><div class="pcg"><div class="pcgt"><span class="pcgv">${pcM(v)}<small>${pcU()}</small></span>${n>1?`<span class="pcga"><small>지난 ${Math.min(5,n)}번 평균</small>${pcM(a)}</span>`:''}</div>${n>1?`<svg class="pcgs" viewBox="0 0 ${W} ${H}" role="img" aria-label="지난 ${n}번 페이스: ${q.map(pcM).join(', ')}"><path class="av" d="M4 ${Y(a)}H${W-4}"/><path class="y1" d="${path}"/><path class="y2" d="${path}"/>${L.slice(0,-1).map(([x,y])=>`<circle class="dt" cx="${x}" cy="${y}" r="4.200"/>`).join('')}<g transform="translate(${ex} ${ey})"><circle r="10" fill="#EE93A6" stroke="#6B3346" stroke-width="2.200"/><path d="M-7-3Q0-9 7.500-4M-8.500 2Q0-4 9 1M-4 8Q-2 3 6 4" fill="none" stroke="#B4506B" stroke-width="1.700" stroke-linecap="round"/></g></svg><div class="pcgx"><span>${day(l[0][0])}</span><span>위로 갈수록 빨라요</span><span>${day(l.at(-1)[0])}</span></div>`:'<p class="pcg1">시간을 재며 뜰 때마다 실이 한 칸씩 이어져요</p>'}${c?`<p class="pcup">${c}</p>`:''}</div>`
};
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
function commit(end=Date.now()){if(!S.timer)return 0;const tot=bank(end);okTime(end);S.timer=null;S.rst=end;if(!BC)wake(0);tmNote();twSoon();window.mdOff?.();return tot}
const running=()=>S.timer?(Date.now()-S.timer.start)/1000:0;
// 화면 켜 두기는 하나만 잡는다. 겹쳐 잡으면 놓아도 화면이 안 꺼진다
let lock,wkOn=0;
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
   body:ap?`${wh}에 뜨기 시작했어요`:`${wh}부터 뜨고 있어요. ${Math.round(p.rows*10)/10}${U(p)}`,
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
 toast(s<60?s>2?`${s}초 떴어요. 잘 쉬어요!`:'잘 쉬어요':`${hm(s)} 떴어요. 잘 쉬어요!`)
}
function comeback(){
 const t=S.timer;
 if(!t)return;
 wake(1);
 if(Date.now()-t.last>12*3600e3)sheet(`<h2>아직 뜨는 중이에요?</h2><p>타이머가 ${hm(running())}째 돌고 있어요. 마지막으로 단을 센 건 ${hm((Date.now()-t.last)/1000)} 전이에요.</p><div class="row"><button class="btn" data-a="keep">계속 떴어요</button><button class="btn main" data-a="trim">마지막 단까지만</button></div><button class="tcl" data-a="secS" data-id="${t.pid}">시간을 직접 고칠게요</button>`)
}
