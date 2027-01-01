/* ---------- 단 세기 ---------- */
let AC;
// 앱이 안 보일 때 소리 장치를 쉬게 해도 되는가: 알람이 켜져 있거나 화면 끄고 세기·말로 세기 중이면 안 된다
// 알람이 켜져 있는 동안 소리 장치를 붙잡아 둬야 하는가(alHold). 아이폰·컴퓨터는 손짓 없이는 쉬던 소리 장치를 다시 켤 수 없어서, 울릴 때를 위해 붙잡아 둔다.
// 안드로이드(앱·크롬)는 울리는 순간 바로 다시 켤 수 있고(ac), 앱이 안 보일 때는 앱이 아니라 폰 알람·알림이 울리므로 붙잡지 않는다.
// 날마다 울리는 알람 하나 때문에 소리 장치가 내내 켜져 있던 것을 막는다
const acAnd=/Android/i.test(navigator.userAgent)||!!window.TteuNative?.due,
alHold=()=>!acAnd&&typeof AL!='undefined'&&!!AL.l?.some(a=>a.on);
// 알람 가락은 2.7초치 음을 미리 걸어 둔다(alTune 이 끝나는 때를 alE 에 적는다). 그 음이 다 울리기 전에 소리 장치를 쉬게 하면
// 남은 음이 얼어 있다가 다음 소리가 날 때 튀어나오므로, 그때까지는 쉬게 하지 않는다(끄기를 누른 직후·앱을 내려놓은 직후 포함)
const alBusy=()=>typeof alE!='undefined'&&performance.now()<alE;
const acRest=()=>document.hidden&&!(typeof alL!='undefined'&&alL)&&!alBusy()&&!alHold()&&!(typeof MD!='undefined'&&MD.on)&&!(typeof VO!='undefined'&&VO.on);
const ac=()=>{AC||=new(window.AudioContext||webkitAudioContext)();if(AC.state!='running'&&!acRest())AC.resume();return AC};
// 앱이 안 보이면 배경 소리와 음악을 멈춘다. 폰이 쉬고 덜 뜨거워진다. 돌아오면 아래 acBack 이 잇는다
document.addEventListener('visibilitychange',()=>{if(AC&&AC.state=='running'&&acRest())AC.suspend().catch(()=>{})});
// 아이폰: 전화나 다른 앱 때문에 끊긴 소리는 돌아와서 화면을 만지면 다시 잇는다
const acBack=()=>{if(AC&&AC.state!='running'&&!document.hidden)AC.resume().catch(()=>{})};
for(const q of['touchend','click','pageshow'])addEventListener(q,acBack,{capture:true,passive:true});
document.addEventListener('visibilitychange',acBack);
// 아이폰 무음 스위치: 켜 두면 무음이어도 들린다. 말을 듣는 동안은 마이크가 막히지 않게 원래대로 둔다
const aud=()=>{const s=navigator.audioSession,v=S.opt.loud&&!(typeof VO!='undefined'&&VO.on)?'playback':'auto';if(s&&s.type!=v)try{s.type=v}catch(e){}};
let tkL=0;
function tick(up){
 if(!S.opt.tick)return;
 tkL=performance.now();
 try{
  const c=ac(),o=c.createOscillator(),g=c.createGain();
  o.frequency.value=up?660:420;
  o.type='triangle';
  g.gain.setValueAtTime(.035,c.currentTime);
  g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.09);
  o.connect(g).connect(c.destination);
  o.start();
  o.stop(c.currentTime+.1)
 }catch(e){}
}
/* 보상에 들어가는 단: 시간이 흐른 만큼만 모인다. 기록(p.rows, S.days)은 건드리지 않는다
 n 센 단, m 재고 아직 안 쓴 시간(초), c 안 재고도 셀 수 있는 단, x 못 들어간 단, d [오늘, 오늘 센 단, 오늘 못 들어간 단], s 마지막으로 본 날짜별 합 */
const OKD=200,OKB=60,okSum=(q=S)=>Math.round(Object.values(q.days||{}).reduce((a,d)=>a+(d?.rows||0)+(d?.cm||0)*3,0));
// 처음에는 지금까지 적은 단을 모두 센 것으로 친다
const okOf=(q,t)=>{
 const s=okSum(q),k=dk(t||Date.now()),d=q.days?.[k];
 return{n:s,x:0,m:0,c:OKB,t,d:[k,Math.min(500,Math.round((d?.rows||0)+(d?.cm||0)*3)),0],s}
};
const okS=()=>S.ok||=okOf(S,Date.now());
// 한 단에 드는 시간: 이 작품에서 잰 빠르기의 두 배 반까지는 믿는다. 아직 못 쟀으면 20초. p.rows 는 이번에 더한 단까지 든 값이다
const okNeed=p=>{const m=p?.sec>=600&&p.rows>=10?p.sec/p.rows/(U(p)=='cm'?3:1):0;return m?Math.min(60,Math.max(15,m*.4)):20};
// 잰 시간은 그대로, 안 잰 시간은 하루에 60단 뜰 만큼까지 모인다
function okTime(now=Date.now()){
 const o=okS();
 // 시계가 앞서 있던 폰에서 온 앞날 시각은 지금으로 되돌린다
 if(o.t>now+36e5){o.t=now;if(o.d[0]>dk(now))o.d=[dk(now),0,0]}
 const dt=Math.max(0,(now-o.t)/1000),
 tm=S.timer?Math.min(dt,Math.max(0,(now-Math.max(o.t,S.timer.start))/1000)):0,
 b=Math.min(OKD,OKB*Math.max(1,dt/86400));
 o.m=Math.min(14400,(o.m||0)+tm);
 o.c=Math.max(o.c,Math.min(b,o.c+(dt-tm)/20));
 o.t=Math.max(o.t,now);
 const k=dk(now);
 if(k>o.d[0])o.d=[k,0,0];
}
// 못 들어간 단 수를 돌려준다. 뺄 때는 못 들어간 것, 오늘 센 것, 지난날 것 차례로 되돌린다
function okAdd(p,d,now){
 okTime(now);
 const o=okS(),q=okNeed(p),r=Math.abs(d)*(U(p||{})=='cm'?3:1);
 if(d<0){
  const e=Math.min(o.d[2],r),k=Math.min(o.d[1],r-e),y=Math.min(Math.max(0,o.x-e),r-e-k),b=r-e-k-y;
  o.d[2]-=e;
  o.x-=e+y;
  o.d[1]-=k;
  o.n-=k;
  o.c=Math.min(OKD,o.c+k);
  if(b>0)S.tru=Math.min(500,(S.tru||0)+Math.round(b));
  return 0
 }
 const v=o.m/q+o.c+1e-6,k=Math.max(0,Math.min(r<=v?r:Math.floor(v),OKD-o.d[1])),j=Math.min(k,o.m/q);
 o.n+=k;
 o.m-=j*q;
 o.c=Math.max(0,o.c-k+j);
 o.d[1]+=k;
 o.d[2]+=r-k;
 o.x+=r-k;
 return r-k
}
// 예전 판을 쓰는 다른 폰에서 늘어난 단도 같은 규칙으로 받는다
function okFix(){const o=okS(),z=okSum()-(o.s??okSum());if(z>.5)okAdd(null,z);o.s=okSum()}
const okN=()=>Math.round(okS().n),okT=()=>{const o=okS();return o.d[0]==dk()?Math.round(o.d[1]):0};
const okMix=(A,B,C,days)=>{
 const a=A.ok||okOf(A,A.t||0),
 b=B.ok||okOf(B,B.t||0),
 c=C&&(C.ok||okOf(C,C.t||0)),
 s=okSum({days}),
 l=a.t>=b.t?a:b,
 x=c?Math.max(0,a.x+b.x-c.x):Math.max(a.x,b.x),
 dd=a.d[0]==b.d[0]?[a.d[0],...[1,2].map(i=>c?.d[0]==a.d[0]?Math.max(a.d[i],b.d[i],a.d[i]+b.d[i]-c.d[i]):Math.max(a.d[i],b.d[i]))]:a.d[0]>b.d[0]?a.d:b.d;
 return{...l,n:c?Math.max(a.n,b.n,a.n+b.n-c.n):Math.max(a.n,b.n,s-a.x-b.x),x,d:[...dd],s}
};
let okL=0,okQ=0,okP=0;
function okTap(d,l){
 const n=performance.now();
 okQ=n-okP<1500?okQ+1:1;
 okP=n;
 const o=S.ok;
 if(l>0&&o.w!=dk()){
  o.w=dk();
  setTimeout(()=>toast(o.d[1]>=OKD?'오늘은 200단까지 셌어요. 그 뒤로는 기록에만 남아요. 손목도 쉬어 가요':'바늘이 날아다녀요! 기록에는 다 남지만, 보물과 방 가구에는 뜰 만한 시간만큼만 세요'),900)
 }
 else if(okQ==8&&!S.opt.qt&&!BC&&!view&&tab=='home'){S.opt.qt=1;toast('한꺼번에 적을 때는 가운데 숫자를 눌러요')}
}
const mkQ=(p,m)=>m.pt&&(p.parts||[]).find(q=>q.id==m.pt),
mkR=(p,m)=>{if(!m.pt)return m.row;const q=mkQ(p,m);return q&&q.id==p.part?r1(m.row-q.v+p.rows):1e9},
mkN=(p,m)=>{const q=mkQ(p,m);return(q?q.n+' ':'')+m.row+U(p)},
// 어느 단수로 셀지 고르는 칸. 부위가 없으면 안 보인다
mkSel=p=>p.parts?.length?`<label class="f mkp">어느 단수로 셀까요<select name="pt">${[...p.parts].sort((a,b)=>(b.id==p.part)-(a.id==p.part)).map(q=>`<option value="${q.id}">${esc(q.n)} (지금 ${q.v}${U(p)})</option>`).join('')}<option value=""${p.part&&p.parts.some(q=>q.id==p.part)?'':' selected'}>전체 (지금 ${p.rows}${U(p)})</option></select></label>`:'';
function bump(p,d){
 if(!p||p.rows+d<0)return;
 p.lt=Date.now();
 rsSeen();
 ttlMark(d);
 if(!S.timer&&!sentOn)twSoon();
 const was=p.rows;
 p.rows=r1(p.rows+d);
 rowsUp(p,d);
 const k=day(dk());
 const uk=U(p)=='cm'?'cm':'rows';
 okFix();
 okL=okAdd(p,d);
 k[uk]=Math.max(0,r1((k[uk]||0)+d));
 if(d>0&&typeof fmCheck=='function')setTimeout(fmCheck,900);
 S.ok.s=okSum();
 if(d==1)okTap(d,okL);
 if(d<0)twSoon();
 {const w=dayP(dk(),p);w.r=Math.max(0,r1(w.r+d))}
 if(S.timer)S.timer.last=Date.now();
 const g=p.guide;
 if(g?.on&&p.pages?.length)g.y=Math.min(1-g.h,Math.max(0,g.y+(g.up?-1:1)*d*g.h));
 if(d>0&&p.goal&&was<p.goal&&p.rows>=p.goal)hap('win');
 else if(d>0&&(p.marks||[]).some(m=>mkR(p,m)>was&&mkR(p,m)<=p.rows))hap('mark');
 else if(d==1&&p.rows%10==0)hap('ten');
 else if(Math.abs(d)==1)hap(d>0?'row':'back');
 if(Math.abs(d)==1)tick(d>0);
 useYarn(p,d);
 save();
 if(d>0)dxKnit();
 const m=d>0?(p.marks||[]).filter(m=>mkR(p,m)>was&&mkR(p,m)<=p.rows):[];
 if(m.length)setTimeout(()=>toast(m.map(m=>`${mkN(p,m)}: ${m.text}`).join(', ')),d>1?2700:0);
 if(d>0&&p.goal&&was<p.goal&&p.rows>=p.goal){say('me','뜨숲 강림!');hearts();setTimeout(()=>gsay(near(),'우와! 다 떴어요? 축하해요!'),1800)}
 else if(d>0&&!m.length&&Math.floor(p.rows/10)>Math.floor(was/10)){
  const n=Math.floor(p.rows/10)*10,w=[`벌써 ${n}${U(p)}!`,'우와, 많이 길어졌다',`${n}${U(p)} 축하해!`];
  const g=near();
  g?gsay(g,w[n/10%3|0]):say('me',w[0]);
  hearts()
 }
 panel();
 if(view)vbar()
}
