/* ---------- 마감: 하루에 몇 단이면 되는지, 3일 전과 하루 전 아침 10시에 알림 ---------- */
const duDay=p=>{const d=dueN(p);return p.goal>p.rows&&d>0?Math.ceil((p.goal-p.rows)/d):0};
const duWords=(p,d)=>d==0?`${p.name}, 오늘이 마감이에요`:d==1?`${p.name}, 내일이 마감이에요`:`${p.name}, 마감이 ${d}일 남았어요`;
function dueAl(){
 const o=[],n=Date.now();
 for(const p of S.projects)if(p.due&&!p.duq&&p.status!='done')for(const d of[3,1]){
  const t=new Date(p.due+'T10:00');
  t.setDate(t.getDate()-d);
  if(+t>n&&+t<n+58*864e5)o.push({at:+t,m:600,du:1,on:1,r:0,n:duWords(p,d),id:p.id})
 }
 return o.sort((a,b)=>a.at-b.at).slice(0,10)
}
const duPush=()=>window.TteuNative?!!TteuNative.due&&TteuNative.canNotify():alCan()&&Notification.permission=='granted',
duAsk=()=>window.TteuNative?!!TteuNative.due&&!TteuNative.canNotify():alCan()&&Notification.permission=='default';
let duK='',duT=0,duId='';
window.nvPerm=()=>{
 if(alAk){alAk=TteuNative.canNotify()?0:2;alSync()}
 const id=duId;
 duId='';
 if(!id)return;
 duSync(1);
 toast(TteuNative.canNotify()?'3일 전과 하루 전 아침에 알려 줄게요':'폰 설정에서 뜨숲 알림을 켜 주세요');
 if(P(id))openP(id)
};
window.nvPic=ok=>toast(ok?'사진으로 저장했어요':'저장하지 못했어요. 다시 해 주세요');
function duSync(ask){
 clearTimeout(duT);
 duT=setTimeout(()=>{
  const l=dueAl(),k=JSON.stringify(l);
  if(k==duK&&!ask)return;
  duK=k;
  if(window.TteuNative)return alSync();
  if(l.length||localStorage.getItem('tteu-du')){localStorage.setItem('tteu-du',l.length?'1':'');alSync(ask)}
 },ask?0:1500)
}
Object.assign(A,{
 async duA(id){
  const p=P(id);
  if(p?.duq){delete p.duq;save()}
  if(duPush()){duSync(1);toast('3일 전과 하루 전 아침에 알려 줄게요');return openP(id)}
  if(window.TteuNative){duId=id;return TteuNative.askNotify()}
  try{await Notification.requestPermission()}catch(e){}if(Notification.permission=='granted'){duSync(1);toast('3일 전과 하루 전 아침에 알려 줄게요')}else toast('폰 설정에서 뜨숲 알림을 켜 주세요');
  openP(id)
 },
 // 이 작품만 알림 끄기
 duO(id){
  const p=P(id);
  if(!p)return;
  p.duq=1;
  save();
  duSync(1);
  toast('이 작품은 알리지 않을게요');
  openP(id)
 }
});
{const sv=save;save=()=>{sv();duSync()}}
// 하루에 한 번, 마감이 가까운 작품을 앱을 열 때 알려 준다
const duSay=()=>{
 duSync();
 if(S.opt.duT==dk()||$('#sheet').open||document.hidden)return;
 const l=S.projects.filter(p=>p.due&&!p.duq&&p.status!='done'&&[0,1,3].includes(dueN(p))).sort((a,b)=>dueN(a)-dueN(b));
 if(!l.length)return;
 S.opt.duT=dk();
 save();
 toast(duWords(l[0],dueN(l[0])))
};
setTimeout(duSay,4200);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(duSay,1500)});
