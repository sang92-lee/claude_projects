/* ---------- 코코 주민 쪽지: 봇 주민이 우편함에 넣고 가는 짧은 쪽지 ----------
   오랜만에 오면 반기고, 하루에 한 번 몇 단만 같이 뜨자고 한다. 다 뜨면 고맙다는 쪽지가 온다.
   안 해도 아무 일 없고, 다음 날 새 쪽지가 온다. 서버를 쓰지 않고 폰에만 적는다(S.fm) */
const FMN=[['보풀이','sheep','#F3E9DA','#8FBAD6','muff'],['또롱이','fox','#E5956A','#93B08C','beret'],['알록이','chick','#F2C25B','#B79CCB','ribbon'],['꾸벅이','koala','#B9B4C4','#F3E3C8','hat'],['첫코','hog','#C9A98A','#F09A9F','flower']],
FMA=[3,5,4,6,5,3,8],
fmDn=d=>Math.round(new Date(d+'T00:00:00').getTime()/864e5),
// cm로 세는 작품은 앱의 다른 곳처럼 1cm를 3단으로 친다
fmRows=()=>{const d=S.days?.[dk()];return Math.floor((d?.rows||0)+(d?.cm||0)*3)},
fmNew=()=>(S.fm?.l||[]).filter(q=>q.nw).length,
fmFace=b=>`<svg class="fmf" viewBox="-68 -162 136 178" aria-hidden="true">${critter(FMN[b][1],FMN[b][2],{cloth:FMN[b][3],acc:FMN[b][4],knit:false})}</svg>`;
function fmPut(k,a,b){
 const f=S.fm;
 f.l.unshift({i:Date.now().toString(36)+k,t:Date.now(),k,a,b,nw:1});
 f.l=f.l.slice(0,10)
}
// 쪽지 글: 볼 때 만든다. 그래야 고른 말로 나온다
function fmT(q){
 const[n,m]=q.a;
 if(q.k=='hi')return`${n}일 만이에요! 그동안 저는 목도리를 ${m}단 더 떴어요. 우편함 앞을 지날 때마다 생각났어요. 오늘은 한 단만 떠도 충분해요.`;
 if(q.k=='ty')return`오늘 ${n}단을 같이 떠 줘서 고마워요. 덕분에 저도 끝까지 떴어요. 같이 뜬 날이 ${m}일이 됐어요.`;
 const a=S.fm.ask,on=a&&a.i==q.i&&a.d==dk()&&!a.done;
 return`오늘 저랑 ${n}단만 같이 뜰래요? 저도 지금 뜨고 있어요. 못 떠도 괜찮아요.`+(on?` (${Math.min(n,Math.max(0,fmRows()-a.r0))}/${n}단)`:'')
}
const fmList=()=>{
 const l=S.fm?.l||[];
 if(!l.length)return'';
 const h=`<h3 class="fmh">코코 주민이 넣고 간 쪽지</h3>${l.map(q=>`<div class="mlr fmr${q.nw?' nw':''}">${fmFace(q.b)}<b>${FMN[q.b][0]}</b><small>${mlDay(q.t)}</small>${q.nw?'<i class="mln" role="img" aria-label="새 쪽지">N</i>':''}<p>${fmT(q)}</p></div>`).join('')}${S.fm.n?`<p class="muted fmc">코코 주민과 같이 뜬 날 ${S.fm.n}일</p>`:''}`;
 for(const q of l)q.nw=0;
 save();
 return h
};
// 앱을 열 때와 마을에 들어갈 때 본다
function fmTick(){
 if(typeof S=='undefined'||!S.town||!S.days)return;
 const f=S.fm||={l:[],seen:'',ask:null,n:0},d=dk(),dn=fmDn(d);
 let put=0;
 if(f.seen&&f.seen!=d){const g=dn-fmDn(f.seen);if(g>=3){fmPut('hi',[g,4+g*3%17],(dn+2)%5);put=1}}
 if(f.ask?.d!=d){
  const b=dn%5,n=FMA[dn%7];
  fmPut('ask',[n],b);
  f.ask={d,b,n,r0:fmRows(),done:0,i:f.l[0].i};
  put=1
 }
 if(f.seen!=d||put){f.seen=d;save()}
 if(put&&typeof T!='undefined'){T.ml=(T.ml||0)+1}
 return put
}
// 오늘 부탁한 만큼 떴는지 본다
function fmCheck(){
 const a=typeof S!='undefined'&&S.fm?.ask;
 if(!a||a.done||document.hidden)return;
 if(a.d!=dk())return void fmTick();
 if(fmRows()<a.r0)a.r0=fmRows();
 if(fmRows()-a.r0<a.n)return;
 a.done=1;
 S.fm.n=(S.fm.n||0)+1;
 fmPut('ty',[a.n,S.fm.n],a.b);
 save();
 if(typeof T!='undefined')T.ml=(T.ml||0)+1;
 fx('mail');
 hap('ok');
 toast(`${FMN[a.b][0]}가 고맙다는 쪽지를 우편함에 넣었어요`)
}
setTimeout(()=>{fmTick();setInterval(fmCheck,4000)},3000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fmTick()});
