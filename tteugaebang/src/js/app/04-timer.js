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
 S.timer={pid:p.id,start:Date.now(),last:Date.now(),brk:Date.now()};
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
 const t=S.timer,p=P(t.pid),s=commit();
 // 화면을 끈 채 알림에서 쉬었으면 서버에도 그만 뜬다고 알린다
 if(document.hidden&&S.acct&&dvTm){dvTm=0;api('dev',{h:1,tm:0}).catch(()=>{})}
 wake(0);
 sound();
 save();
 render();/* 뜨면서 계속 셌으면 다시 묻지 않는다 */if(s>=60&&p&&p.id==S.cur&&!(p.lt>t.start&&Date.now()-p.lt<9e5))return rowsSheet('얼마나 떴어요?',`${hm(s)} 떴어요. ${U(p)=='cm'?'길이':'단수'}만 적고 푹 쉬어요.`,p.id);
 toast(s<60?s>2?`${s}초 떴어요. 잘 쉬어요!`:'잘 쉬어요':`${hm(s)} 떴어요. 잘 쉬어요!`)
}
function comeback(){
 const t=S.timer;
 if(!t)return;
 wake(1);
 if(Date.now()-t.last>12*3600e3)sheet(`<h2>아직 뜨는 중이에요?</h2><p>타이머가 ${hm(running())}째 돌고 있어요. 마지막으로 단을 센 건 ${hm((Date.now()-t.last)/1000)} 전이에요.</p><div class="row"><button class="btn" data-a="keep">계속 떴어요</button><button class="btn main" data-a="trim">마지막 단까지만</button></div><button class="tcl" data-a="secS" data-id="${t.pid}">시간을 직접 고칠게요</button>`)
}
