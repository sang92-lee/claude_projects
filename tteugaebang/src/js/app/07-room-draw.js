/* ---------- 방 ---------- */
/* 손님들: 지금은 앱 속 친구들. 시각에 따라 드나들고 그만큼 떠 나간다.
   나중에 진짜 사람을 앉히려면 guests()가 같은 모양({seat,name,k,c,y,s,acc,what,goal,row,min})을 서버에서 받아 돌려주면 된다 */
const NAMES='두부 보리 콩이 모카 찹쌀 감자 소금 호두 목련 밤톨 구름 유자 여름 판판 삐약 단추 노을 라떼 솜이 도토리 만두 하루 봄이 참깨 우유 버터 자두 메리 꼬물 몽실 연두 달래 쑥이 앵두 치즈 토리 별이 누룽지 젤리 복숭 코코 잔디 새벽 귤이 포포'.split(' ');
const FURK={
 hamster:['#F0C98C','#B9784A','#F6E3C5'],
 cat:['#A0A3B0','#E8A25C','#F6E3C5','#8B5B40'],
 rabbit:['#F8E8D0','#B9A79A','#E9C6A0'],
 bear:['#B9784A','#D9A066','#8B5B40'],
 dog:['#E5B07A','#C48A5A','#F6E3C5'],
 giraffe:['#F0C060'],
 fox:['#E8884A','#DB7340'],
 panda:['#ffffff'],
 chick:['#F9D968','#FBE69A'],
 sheep:['#F8F0E2','#C9A98C'],
 penguin:['#4A5A78'],
 pig:['#F6B3B0'],
 frog:['#93BF66'],
 koala:['#A3A8B8'],
 hog:['#8A6248']
};
const YP=['#E59AA0','#F0C878','#8FB3CC','#A9C09A','#C79BC4','#F0B48C','#FFF3DF','#D9727F'],
CP=['#8FAFC9','#D98891','#93B08C','#E8B968','#B79CCB','#E8A07C','#7FA9A3','#F3E3C8'],
WH=[['아기 담요',180],['꽈배기 목도리',220],['강아지 스웨터',96],['네트백',74],['손가락장갑',60],['곰 인형',110],['버킷햇',52],['코스터 여섯 장',30],['아주 긴 목도리',420],['양말 한 켤레',88],['숄',150],['파우치',44],['레그워머',90],['도시락 가방',64],['미니 모자',28],['조각 담요',240],['카디건',200],['키링',18],['조끼',130],['인형 옷',36]];
const GUESTS=NAMES.map((n,i)=>{
 const ks=Object.keys(FURK),k=ks[i*7%15],r=rnd(i*53+17);
 r();
 return{
  name:n,
  k,
  c:FURK[k][(i/15|0)%FURK[k].length],
  y:YP[r()*8|0],
  s:CP[(i*3+(i/8|0))%8],
  acc:['','hat','','ribbon','muff','','flower','glass','beret',''][(i*3+(i/10|0))%10],
  what:WH[i*3%20][0],
  goal:WH[i*3%20][1]
 }
});
// 뜨친이 먼저 앉고, 남는 자리에는 나와도 뜨친과도 다른 아이가 온다. 한 사람은 84분쯤 앉아 있고, 자리마다 바뀌는 때가 다르다
const SLOT=84*6e4;
const tgN=()=>{const v=S.room.crowd;return Math.min(!v?0:v<9?2:v<13?3:6,tgLow()?4:6)};
function guests(t=Date.now()){
 const N=tgN(),
 me=dMap(kk(S.me.kind)),
 has=new Set,
 pal=[];
 for(const p of S.pals){const k=dMap(p.k);if(!has.has(k)){has.add(k);pal.push({k:p.k,name:p.n,me:k==me})}}
 pal.sort((a,b)=>a.me-b.me);
 const rest=DOOS.filter(d=>d[0]!=me&&!has.has(d[0])).map(d=>({k:d[0],name:d[1]})),
 seats=N==3&&!tgLow()?[0,1,4]:[0,1,2,3,4,5].slice(0,N),
 o=[];
 // L을 R자리에 차례로 앉힌다. 한 명이 일어나면 그 자리에 다음 사람이 온다. 올 사람이 더 없으면 잠깐 비었다가 다시 온다
 const sit=(L,at,gap)=>{
  const R=at.length;
  if(!R||!L.length)return;
  const st=SLOT/R,g0=Math.floor(t/st);
  for(let a=g0;a<g0+R;a++){
   const u=L[a%L.length],m=(t-(a-R+1)*st)/6e4;
   if(a>=g0+L.length||gap&&m<1)continue;
   const s=at[a%R],i=DOOS.findIndex(d=>d[0]==dMap(u.k)),g=GUESTS[i==6?36:(i<0?6+a%7:i)*7%45],/* 느린이(일곱째)는 아주 긴 목도리를 뜬다 */n=Math.floor(a/R),
   row=Math.min(g.goal,8+Math.floor(rnd(n*7+s*31+5)()*g.goal*.55)+Math.floor(m*.45));
   o.push({...g,k:u.k,name:u.name,y:YP[(s*3+(i<0?2:i))%8],seat:s,row,l:10+Math.round(row/g.goal*13)*2,min:Math.floor(m)+1})
  }
 };
 const p=Math.min(N,pal.length);
 sit(pal,seats.slice(0,p),0);
 sit(rest,seats.slice(p),rest.length<=N-p);
 return o.sort((a,b)=>a.seat-b.seat)
}
const near=()=>solo()?null:pickOne(guests());
const LINES=['코 하나 빠뜨린 것 같은데… 아니네','차 식겠다, 한 모금 마셔요','이 실 진짜 폭신해요','조용해서 좋다','한 단만 더 뜨고 자야지','색 참 예쁘다','어깨 한번 돌려볼까요?','아까 뜬 데 다시 풀었어요… 흑','오늘 목표는 열 단!','다들 뭐 떠요?','실 정리하다 하루 다 갔네','여기 앉으니까 잘 떠진다'];
const pickOne=a=>a[Math.random()*a.length|0];
function reply(m){
 m+=' '+m.replace(/\s/g,'');
 const p=cur(),
 R=[
  [/힘들|지쳐|지친|피곤|아파|손목/,['오늘은 한 단만 떠도 충분해요','잠깐 내려놓고 차 마셔요','손목 돌리고 쉬었다 해요']],
  [/틀|풀|빠뜨|망/,['저도 아까 풀었어요. 같이 다시 떠요','다시 뜨면 더 예뻐져요','코 줍는 것도 실력이에요']],
  [/완성|다 떴|끝/,['우와! 완성 축하해요!','사진 벽에 꼭 걸어줘요']],
  [/예쁘|귀여|좋/,['그쵸? 기분 좋아졌어요','헤헤 고마워요']],
  [/잘자|잘 자|갈게|바이|자야/,['잘 가요, 내일 또 봐요','포근하게 자요']],
  [/뭐 ?떠|뭐해/,['저는 @ 뜨는 중이에요','@요! 아직 한참 남았어요']],
  [/안녕|하이|왔|ㅎㅇ/,['어서 와요!','왔어요? 자리 데워놨어요','안녕하세요! 오늘은 뭐 떠요?']],
  [/ㅋ|ㅎㅎ/,['ㅋㅋㅋ','아 웃겨서 코 놓쳤다']]
 ].find(x=>x[0].test(m));
 return pickOne(R?R[1]:[p?`${p.name}, 벌써 ${p.rows}${U(p)}나 됐네요`:'오늘은 뭐 떠볼 거예요?','맞아요 맞아요','오 그렇구나','저도 그 생각 했어요','천천히 떠요, 우리'])
}
// soft: 손님이 지나가며 하는 말(11초마다)은 기록에만 넣고, 저장은 다음 저장 때 같이 한다.
// 예전에는 그 말 한마디마다 기록 전체를 다시 저장했고, 계정이 있으면 서버 백업까지 올라갔다
function chat(who,t,ts=Date.now(),soft){S.chat.push({w:who,t,ts});S.chat=S.chat.slice(-60);if(!soft)save();talk();const b=$('#clog');if(b){b.innerHTML=clog();b.scrollTop=1e6}}
function gsay(g,t,soft){if(!g)return;chat(g.name,t,undefined,soft);say(g.seat,t)}
const clog=()=>S.chat.map(c=>`<div class="c ${c.w=='me'?'me':''}">${c.w=='me'?'':`<b>${esc(c.w)}</b>`}<span>${esc(c.t)}</span></div>`).join('')||'<p class="muted">먼저 인사해 볼까요?</p>';
function talk(){
 const e=$('.talk');
 if(!e)return;
 const q=$('.alone');
 if(q&&q.dataset.s!=solo()){
  q.dataset.s=solo();
  q.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${solo()?'<circle cx="8.500" cy="9" r="3.200"/><circle cx="16.500" cy="10" r="2.600"/><path d="M2.500 19q0-6 6-6t6 6M16 14.500q5-.5 5.500 4.500"/>':'<circle cx="12" cy="9" r="3.500"/><path d="M5 20q0-7 7-7t7 7"/>'}</svg>${solo()?'같이 있기':'혼자 있기'}`;
 }
 if(solo()){e.hidden=false;e.dataset.a='twOut';e.innerHTML=`뜨숲 가기<small class="lvn" ${LV.n?'':'hidden'}>${lvSay()}</small>`;return}
 e.dataset.a='chat';
 const g=guests();
 if(!g.length){e.hidden=true;return}e.hidden=false;
 const l=S.chat.at(-1);
 e.innerHTML='담요 친구들'
}
function catchup(){
 if(solo())return void setTimeout(()=>say('me',pickOne(['왔어요? 한 단 떠볼까요','기다리고 있었어요','오늘도 천천히 떠요'])),1300);
 const g=guests();
 if(!g.length)return;
 const l=S.chat.at(-1)?.ts||0;
 if(Date.now()-l>10*6e4){
  const n=[...LINES].sort(()=>Math.random()-.5);
  for(let i=0;i<Math.min(3,g.length);i++)S.chat.push({w:g[i].name,t:n[i],ts:Date.now()-(4-i)*9e4});
  S.chat=S.chat.slice(-60);
  save()
 }
 setTimeout(()=>{const x=near();if(x)gsay(x,pickOne(['왔어요? 여기 앉아요','어서 와요!','오늘도 왔네요, 반가워요']))},1300)
}
let seatKey;
const sk=()=>guests().map(g=>g.name).join();
const seatOf=w=>w=='me'?solo()?{x:196,y:0,z:soloZ()}:(m=>({...m,y:-6-(tgH()-116)*m.z}))(tgMe()):tgAt(w);
/* 화면 크기에 맞춰 담요 끝선(E)을 정한다: 아래 카드와 버튼이 늘 한 화면에 들어오게 */
const G={k:1,E:384,H:700,T:64};
const landM=matchMedia('(min-width:640px) and (max-height:480px) and (orientation:landscape)');
function fit(){
 const r=$('.room'),L=landM.matches,cw=document.documentElement.clientWidth,W=L?Math.round(Math.max(304,Math.min(400,cw*.44))):Math.min(cw,480),H=Math.min(innerHeight,L?999:1000)-($('#tabs').offsetHeight||66),dh=dkH();
 G.k=W/390;G.H=H;
 // 긴 폰에서 남는 높이(56 까지)는 방을 비워 두지 않고 판에 준다: 방은 그만큼 올라가고 판의 단추가 커진다.
 // 한 줄 더 보일 때(.hx)도 같은 값을 쓴다: 도안 글이 생겨도 −1, 한 단, 쉬기의 크기와 높이가 그대로여야 한다.
 // 그 줄은 늘어난 자리를 먼저 쓰고 모자란 만큼만 판이 커진다(단추가 커진 몫은 ex 의 절반 남짓)
 const ex=L||innerHeight<=700?0:Math.round(Math.max(0,Math.min(56,H-dkB()-456*G.k))),d=ex?Math.max(dkB()+ex,Math.round(dh+ex*.7)):dh;
 // 담요 끝선: 판 위로 이름표와 늘어진 편물이 들어갈 64 를 남긴다
 G.E=L?H/G.k-62:Math.max(150,Math.min(430,(H-d)/G.k-64));
 if(!r)return;
 r.style.height=H+'px';
 r.style.setProperty('--dh',d+'px');
 r.style.setProperty('--ex',ex);
 L?r.style.setProperty('--rw',W+'px'):r.style.removeProperty('--rw');
 const b=r.querySelector('.talk');
 G.T=((b?.offsetHeight?b.offsetTop+b.offsetHeight:54)+5)/G.k;
 wallFit()
}
// 구운 내 그림에서 머리 꼭대기와 오른쪽 끝(그림 단위). 그림마다 한 번만 잰다
const artM=new WeakMap();
function artBox(a){
 let r=artM.get(a);
 if(r)return r;
 const c=document.createElement('canvas'),w=c.width=66,h=c.height=97,x=c.getContext('2d',{willReadFrequently:true});
 x.drawImage(a,0,0,a.width/3,a.height,0,0,w,h);
 const d=x.getImageData(0,0,w,h).data;
 let t=h,R=0;
 for(let y=0;y<h;y++)for(let i=0;i<w;i++)if(d[(y*w+i)*4+3]>40){if(y<t)t=y;if(i>R)R=i}
 r={top:BOX[1]+t*2,right:BOX[0]+R*2};
 artM.set(a,r);
 return r
}
function say(who,txt){
 const r=$('.room');
 if(!r||tab!='home'||view||who==null||who!='me'&&solo())return;
 const old=[...r.querySelectorAll('.bub')];
 old.filter(b=>b.dataset.w==who).forEach(b=>b.remove());
 old.slice(0,-1).forEach(b=>b.remove());
 const b=document.createElement('div');
 b.className='bub';
 b.dataset.w=who;
 b.textContent=txt;
 const s=seatOf(who),k=G.k,W=390*k;
 r.append(b);
 const w=b.offsetWidth,c=Math.min(W-w/2-8,Math.max(w/2+8,s.x*k));
 b.style.left=c+'px';
 b.style.top=Math.max(b.offsetHeight+(solo()?58:8),(G.E+s.y-118*s.z)*k)+'px';
 b.style.setProperty('--tx',Math.max(14,Math.min(w-14,s.x*k-c+w/2))+'px');
 if(solo()&&meArt){
  const m=artBox(meArt.fo),hd=(G.E-6+m.top*s.z*1.02)*k-9,up=G.T*k+2;
  if(hd-b.offsetHeight>=up)b.style.top=hd+'px';
  else{
   const L=(s.x+m.right*s.z+4)*k+6;
   b.classList.add('sd');
   b.style.maxWidth=Math.min(170,W-8-L)+'px';
   b.style.left=L+'px';
   b.style.top=Math.max(up-4,(G.E-6+m.top*s.z*.95)*k)+'px'
  }
 }
 setTimeout(()=>b.remove(),4200)
}
function hearts(w='me'){
 const r=$('.room');
 if(!r||calm.matches)return;
 const s=seatOf(w),k=G.k;
 for(let i=0;i<8;i++){
  const p=document.createElement('span');
  p.className='ht';
  p.textContent='♥';
  p.style.color=['#EE6F8C','#F6A68F','#F3C25A'][i%3];
  r.append(p);
  const x=s.x*k-10+Math.random()*50-25,y=(G.E+s.y-70*s.z)*k;
  p.animate([
   {transform:`translate(${x}px,${y}px) scale(.6)`,opacity:1},
   {transform:`translate(${x+Math.random()*60-30}px,${y-90-Math.random()*50}px) scale(1.4)`,opacity:0}
  ],{duration:1500+i*110,easing:'ease-out'}).onfinish=()=>p.remove()
 }
}
/* 삼성 인터넷 다크 모드는 SVG 그림의 색까지 바꾼다. 그래서 SVG를 이미지로 부르지 않고 선 하나하나를 캔버스에 직접 그린다 */
const INH=['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','stroke-dasharray','fill-opacity'];
async function bake(svg,w,h){
 const root=new DOMParser().parseFromString(svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '),'image/svg+xml').documentElement,
 c=document.createElement('canvas');
 c.width=Math.round(w);
 c.height=Math.round(h);
 const x=c.getContext('2d'),ids={},pics=new Map();
 for(const e of root.querySelectorAll('[id]'))ids[e.id]=e;
 for(const e of root.querySelectorAll('image')){const i=new Image();i.src=e.getAttribute('href');try{await i.decode();pics.set(e,i)}catch(_){}}
 const N=(e,k,d=0)=>{const v=e.getAttribute(k);return v==null?d:+v};
 const shape=e=>{
  const p=new Path2D;
  switch(e.localName){
   case'path':return new Path2D(e.getAttribute('d'));
   case'circle':p.arc(N(e,'cx'),N(e,'cy'),N(e,'r'),0,7);
   return p;
   case'ellipse':p.ellipse(N(e,'cx'),N(e,'cy'),N(e,'rx'),N(e,'ry'),0,0,7);
   return p;
   case'rect':{
    const rx=N(e,'rx');rx?p.roundRect(N(e,'x'),N(e,'y'),N(e,'width'),N(e,'height'),rx):p.rect(N(e,'x'),N(e,'y'),N(e,'width'),N(e,'height'));return p
   }case'polyline':return new Path2D('M'+e.getAttribute('points'))
  }
  return null
 };
 const ref=v=>ids[/#([^)]+)\)/.exec(v)?.[1]];
 const ink=(v,e)=>{
  if(!v.startsWith('url'))return v;
  const g=ref(v);
  if(!g)return'#000';
  const b=e.dataset?.bb||e.getAttribute('data-bb'),
  [X,Y,Q,H]=b?b.split(' ').map(Number):e.localName=='circle'?[N(e,'cx')-N(e,'r'),N(e,'cy')-N(e,'r'),2*N(e,'r'),2*N(e,'r')]:[N(e,'x'),N(e,'y'),N(e,'width'),N(e,'height')],
  q=g.localName=='radialGradient'?x.createRadialGradient(X+Q/2,Y+H/2,0,X+Q/2,Y+H/2,Q/2):x.createLinearGradient(X,Y,X+Q*N(g,'x2',1),Y+H*N(g,'y2',0));
  for(const s of g.children){
   const o=N(s,'stop-opacity',1),k=s.getAttribute('stop-color');
   q.addColorStop(N(s,'offset'),o<1?k+Math.round(o*255).toString(16).padStart(2,'0'):k)
  }
  return q
 };
 const box=(e,X,Y,Q,H)=>{
  const v=(e.getAttribute('viewBox')||`0 0 ${Q} ${H}`).split(/[ ,]+/).map(Number),s=Math.min(Q/v[2],H/v[3]);
  x.beginPath();
  x.rect(X,Y,Q,H);
  x.clip();
  x.translate(X+(Q-v[2]*s)/2-v[0]*s,Y+(H-v[3]*s)/2-v[1]*s);
  x.scale(s,s)
 };
 const go=(e,st,al)=>{
  const t=e.localName;
  if(/^(defs|clipPath|linearGradient|radialGradient|stop)$/.test(t))return;
  const s={...st};
  for(const k of INH){const v=e.getAttribute(k);if(v!=null)s[k]=v}
  al*=N(e,'opacity',1);
  x.save();
  const tf=e.getAttribute('transform');
  if(tf)for(const m of tf.matchAll(/(\w+)\(([^)]*)\)/g)){
   const n=m[2].trim().split(/[ ,]+/).map(Number);
   if(m[1]=='translate')x.translate(n[0],n[1]||0);
   else if(m[1]=='scale')x.scale(n[0],n[1]??n[0]);
   else if(m[1]=='rotate'){x.translate(n[1]||0,n[2]||0);x.rotate(n[0]*Math.PI/180);x.translate(-(n[1]||0),-(n[2]||0))}
  }
  const cp=e.getAttribute('clip-path');
  if(cp){const q=ref(cp);if(q)x.clip(shape(q.firstElementChild))}
  if(t=='svg'){if(e!=root)box(e,N(e,'x'),N(e,'y'),N(e,'width'),N(e,'height'));for(const k of e.children)go(k,s,al)}
  else if(t=='g')for(const k of e.children)go(k,s,al);
  else if(t=='image'){
   const i=pics.get(e);
   if(i){
    const Q=N(e,'width'),H=N(e,'height'),m=Math.min(i.naturalWidth/Q,i.naturalHeight/H);
    x.globalAlpha=al;
    x.drawImage(i,(i.naturalWidth-Q*m)/2,(i.naturalHeight-H*m)/2,Q*m,H*m,N(e,'x'),N(e,'y'),Q,H)
   }
  }
  else{
   const p=shape(e);
   if(p){
    if(s.fill!='none'){x.globalAlpha=al*+(s['fill-opacity']??1);x.fillStyle=ink(s.fill,e);x.fill(p)}
    if(s.stroke!='none'){
     x.globalAlpha=al;
     x.strokeStyle=ink(s.stroke,e);
     x.lineWidth=+s['stroke-width'];
     x.lineCap=s['stroke-linecap'];
     x.lineJoin=s['stroke-linejoin'];
     x.setLineDash(s['stroke-dasharray']?s['stroke-dasharray'].split(/[ ,]+/).map(Number):[]);
     x.stroke(p)
    }
   }
  }
  x.restore()
 };
 box(root,0,0,c.width,c.height);
 go(root,{fill:'#000',stroke:'none','stroke-width':1,'stroke-linecap':'butt','stroke-linejoin':'miter'},1);
 return c
}
// 브라우저가 색을 억지로 바꾸는지 알아본다: 아는 색을 SVG로 그려서 다시 읽어 본다. 바꾸면 처음부터 어두운 화면으로 간다
const isNight=()=>document.documentElement.classList.contains('night');
function setNight(){
 const f=localStorage.getItem('tteu-fd')=='1',w=isNight();
 document.documentElement.classList.toggle('night',f);
 if(w!=isNight()&&tab=='home'&&!view)draw()
}
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>probe());
async function probe(){
 try{
  const i=new Image();
  i.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="8" height="4"><rect width="4" height="4" fill="#2A211F"/><rect x="4" width="4" height="4" fill="#FFF6EA"/></svg>');
  await i.decode();
  const c=document.createElement('canvas');
  c.width=8;
  c.height=4;
  const x=c.getContext('2d',{willReadFrequently:true});
  x.drawImage(i,0,0);
  const p=x.getImageData(2,2,1,1).data,q=x.getImageData(6,2,1,1).data;
  localStorage.setItem('tteu-fd',Math.abs(p[0]-42)>24||Math.abs(q[0]-255)>24?'1':'0');
  setNight()
 }catch(e){}
}
/* 뒤로가기: 창과 도안을 한 겹씩 닫고, 지금 있는 탭의 첫 화면에서 멈춘다. 다른 탭으로 넘어가지 않는다.
   설치한 앱은 바닥에 한 겹(hG)을 늘 깔아 두어 뒤로 가기로 꺼지지 않는다. 브라우저에서는 첫 화면에서 평소처럼 나간다 */
const hG=()=>+isApp();
let hd=0,hWait=null,hBusy=false;
// 교실에서 다른 칸을 보고 있으면 뒤로 가기가 먼저 '준비' 칸으로 돌아온다
const edT=()=>bkMe?.[0]=='edu'?+([...document.querySelectorAll('.edk button')].findIndex(e=>e.getAttribute('aria-selected')=='true')>0):bkUp.some(q=>q[0]=='edu')?+((ED.v?ED.i:Math.max(0,EDU.findIndex(e=>!S.edu?.[e.i])))>=EDC[1][3]):0;
const obOn=()=>typeof obx!='undefined'&&!!obx&&!!obx.s&&!!$('#onb');
const layers=()=>hG()+!!$('#ring')?.open+obOn()+!!$('.chb')+($('#cp').open?1:0)+(tab=='town'&&T.camp!=null)+!!view+($('#sheet').open?1+bkUp.length+edT():0)+(typeof BC!='undefined'&&!!BC);
function nav(){
 $('#app').inert=!!view||typeof BC!='undefined'&&!!BC||!!RS;
 clearTimeout(hWait);
 if(hBusy)return;
 const n=layers();
 while(hd<n)history.pushState({d:++hd},'');
 if(hd>n)hWait=setTimeout(()=>{const m=layers();if(hd>m&&!hBusy){hBusy=true;history.go(m-hd);setTimeout(()=>{if(hBusy){hBusy=false;hd=history.state?.d||0}},600)}},250)
}
addEventListener('popstate',e=>{
 hd=e.state?.d||0;
 if(hBusy){hBusy=false;nav();return}clearTimeout(hWait);
 for(let i=0;i<9&&layers()>hd;i++){
  if($('#ring')?.open)alStop();
  else if($('#cp').open)$('#cp').close();
  else if($('#sheet').open){if(inRm()){shBk();nav();break}if(shBk()===1)break}
  else if(obOn()){WA.oBack();break}
  else if($('.chb'))tkShut();
  else if(BC)bcOff();
  else if(view)A.closeV();
  else if(T.camp!=null)campOut();
  else break
 }
 nav()
});
$('#sheet').addEventListener('close',nav);
addEventListener('keydown',e=>{if(e.key!='Escape'||e.isComposing||e.defaultPrevented||document.querySelector('dialog[open]'))return;if(typeof BC!='undefined'&&BC)bcOff();else if(view)A.closeV()});
/* 손맛: 안드로이드는 진동, 아이폰은 스위치 딸깍임을 빌린다 */
// 뜻마다 느낌이 다르다: 눈금 톡, 한 단 콕, 열 단 콕콕, 메모 도착 길게, 해냈어요, 안 돼요, 자리에 앉기
const HPT={
 tick:9,
 row:24,
 back:14,
 ten:[24,60,30],
 mark:[70,70,30],
 ok:[16,50,28],
 win:[30,60,30,60,80],
 no:[36,50,36],
 sit:[12,40,16,40,24],
 go:30,
 stop:[16,70,16]
};
let sw0,hapT=0;
function hap(p=12){
 if(p=='win'||p=='no'||p=='sit')fx(p);
 if(S.opt.hap===false)return;
 const n=performance.now();
 if(p=='tick'){if(n<hapT)return;hapT=n+45}else hapT=n+90;
 p=HPT[p]??p;
 if(typeof p=='number')p=Math.max(9,p);
 if(navigator.vibrate){navigator.vibrate(p);return}if(!sw0){
  sw0=document.createElement('label');
  sw0.setAttribute('aria-hidden','true');
  sw0.style.cssText='position:fixed;left:-99px;top:0;opacity:0;pointer-events:none';
  sw0.innerHTML='<input type="checkbox" switch tabindex="-1">';
  document.body.append(sw0)
 }
 sw0.click()
}
const dpr=()=>Math.min(3,Math.max(2,devicePixelRatio||1));
async function paint(root){
 for(const s of root.querySelectorAll('svg[viewBox^="-"]')){
  const r=s.getBoundingClientRect();
  if(!r.width)continue;
  // 긴 폰에서는 단추 줄이 커져 있다(zoom). 커진 크기를 그대로 적으면 한 번 더 커지므로 원래 크기로 되돌려 적는다
  let z=1;
  for(let e=s;e&&e.nodeType==1;e=e.parentElement)z*=+getComputedStyle(e).zoom||1;
  try{
   const c=await bake(s.outerHTML.replace(/\sxmlns="[^"]*"/,''),r.width*dpr(),r.height*dpr());
   c.className=s.getAttribute('class')||'';
   c.style.width=r.width/z+'px';
   c.style.height=r.height/z+'px';
   c.setAttribute('aria-hidden','true');
   s.replaceWith(c)
  }catch(e){s.style.visibility='visible'}
 }
}
const wall={};
const len=p=>p?8+Math.min(32,(p.goal?p.rows/p.goal*32:p.rows*.4)):10;
/* 한 담요: 벽 한 장 + 한 마리씩 구운 그림 + 단마다 한 줄씩 길어지는 담요를 매번 겹쳐 그린다 */
let bg=null,bgKey='',folk=[],meArt=null,roomN=0,grown=null;
const cache=new Map(),calm=matchMedia('(prefers-reduced-motion:reduce)');
const keepC=(K,v)=>{cache.set(K,v);if(cache.size>90)cache.delete(cache.keys().next().value);return v};
async function sprite(k,c,o){
 if(o.knit===false)o={...o,home:true};
 const K=[k,c,o.yarn,o.cloth,o.acc,o.len,o.knit,o.hook,o.focus,o.big,G.k,JSON.stringify(o.sz||0),+!!dPic(k)].join();
 if(cache.has(K))return cache.get(K);
 const q=Math.min(3,G.k*dpr())*(o.big?1.8:.95);
 return keepC(K,await bake(sheetOf(k,c,o),BOX[2]*3*q,BOX[3]*q))
}
