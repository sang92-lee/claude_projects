/* ---------- 코코: 마을을 굴러다니는 안내 실뭉치 (사람 아님, 준비해 둔 답만 한다) ---------- */
// 폰마다 한 명씩 따로 나온다. 서버로 보내는 것은 없다
const CO={x:0,y:0,on:0,path:[],sp:80,next:0,dir:1,tr:[],say:'',st:0,q:[],gap:0,key:'',was:[],tour:null,log:[]};
/* 코코: 노란 실뭉치 몸, 머리 고리, 웃는 눈과 볼. z 는 눈 감은 얼굴 */
const coM=[];
function coS(z=0){
 return coM[z]||=(()=>{
  const r=rnd(220+z),Y='#F5CB6B',I=(p,w,c,a=.2)=>crInk(p,false,w,c,r,a,1.3),
  // 고리: 몸 안쪽에서 시작해서 한 바퀴 감기고 제 줄 위에서 끝난다
  lp=[[.5,-39],[-.5,-45],[-3,-50],[-3.6,-55],[0,-58.9],[5,-58.6],[7.7,-54.5],[5.6,-50],[1,-48.5],[-2.6,-50.6]],
  ck=u=>crInk([-3.6,-2.1,-.8,.6,1.8,3,3.9].map((v,i)=>[u*13.6+v,-15.2+(i%2?-1.8:1.6)+(r()-.5)*.6]).flatMap((v,i)=>i&&i<6?[v,v]:[v]),false,1.5,'#FF93A4',r,.1,1),
  eye=z?[-1,1].map(u=>I([[u*8-3.2,-19.8],[u*8,-17.6],[u*8+3.2,-19.8]],2,CRI,.1)).join(''):[-1,1].map(u=>`<path d="${crEl(u*8,-20,2.9,3.4,r)}" fill="${CRI}" stroke="none"/>`).join('');
  return`<svg viewBox="-32 -62 64 70"><g data-cr="1" fill="none" stroke-linecap="round" stroke-linejoin="round">${I(lp,4.3,CRI)}${I(lp,2.1,Y,.1)}<g transform="translate(0 -21) scale(1.1)">${yarnSvg(yarnL(Y,[],0,{d:'#D79A2E',face:1,w:1.75}))}</g>${ck(-1)}${ck(1)}${eye}${I([[-3,-16.4],[-1.2,-14.2],[1.2,-14.2],[3,-16.4]],1.8,CRI,.08)}</g></svg>`
 })()
}
const coOn=()=>S.opt.co!==false;
function coSay(...l){CO.q=l.filter(Boolean);CO.say=CO.q.shift()||'';CO.st=performance.now();CO.gap=CO.st}
const coLen=s=>2200+s.length*95;
// 다닐 수 있는 자리: 집과 물을 피하고, 모임터 한가운데로는 들어가지 않는다
function coFree(x,y){
 if(x<20||y<rowLo()*CH+40||x>COLS*CW-20||y>(rowHi()+1)*CH-20||blocked(x,y))return false;
 const f=cellAt(x,y),c=cell(f),w=T.woods.get(f);
 if(f<0)return Math.hypot((x-TX)/1.3,y-TY)>70&&!(Math.abs(x-TX)<170&&y<TY&&y>90)&&!PKB.some(b=>Math.abs(x-b.x)<100&&y>b.y-160&&y<b.y+34);
 if(lotsOf(f).some(([a,b],i)=>w?.m.has(i)&&Math.abs(x-c.x-a)<84&&y-c.y>b-150&&y-c.y<b+24||Math.abs(x-c.x-a)<72&&y-c.y>b-66&&y-c.y<b+58))return false;
 if(Math.abs(x-c.x-262)<80&&y-c.y>410&&y-c.y<540)return false;
 if(wbAt(f).some(b=>Math.abs(x-b.x)<62&&y>b.y-40&&y<b.y+34))return false;
 return Math.hypot((x-c.x-645)/1.65,y-c.y-395)>105
}
// 코코는 집주인 위에도 겹쳐 서지 않는다
const coFolk=(x,y)=>[...T.ap?.values()||[]].some(([X,Y,n])=>performance.now()-n<400&&Math.abs(X-x)<46&&Math.abs(Y-y)<44);
function coSpot(a,b){
 const m=T.me,
 hid=(x,y)=>cellAt(x,y)<0?PKD.some(([k,X,Y])=>k!='fl'&&Math.abs(X-x)<48&&y<Y+4&&y>Y-88):decoOf(cellAt(x,y)).some(d=>d.t=='tree'&&Math.abs(d.x-x)<44&&y<d.y+4&&y>d.y-84);/* 나무 뒤에 숨지 않게 */for(let i=0;i<24;i++){
  const q=Math.random()*6.283,r=a+Math.random()*(b-a),x=m.x+Math.cos(q)*r,y=m.y+Math.sin(q)*r*.8;
  if(coFree(x,y)&&(i>20||(Math.abs(x-m.x)>62||y<m.y-118)&&!hid(x,y)&&!coFolk(x,y)))return{x,y}
 }
 return null
}
function coTo(p,sp){if(!p)return;CO.path=route(CO,p);CO.sp=sp}
function coPut(){const p=coSpot(70,110)||{x:T.me.x+66,y:T.me.y+10};Object.assign(CO,p,{path:[],tr:[],on:1,next:performance.now()+2500})}
// 지금 서 있는 곳을 보고 할 말을 고른다. 같은 곳에서는 되풀이하지 않는다
function coTalk(){
 const m=T.me,f=cellAt(m.x,m.y),n=T.near2;
 if(f<0){if(CO.f==f)return null;CO.f=f;return['f'+f,'여기는 중앙나무공원!','다 같이 옷을 입히는 중앙코코나무가 있어요']}
 if(!isWood(f))return null;
 if(!S.opt.coHi){S.opt.coHi=1;save();return['hi','안녕하세요, 저는 코코예요!','길을 따라 걸으면 이웃집과 모임터가 나와요','배우고 싶거나 궁금하면 저를 톡 눌러 주세요']}
 {const y=new Date();if(!y.getMonth()&&y.getDate()<4&&S.opt.ny!=y.getFullYear()){S.opt.ny=y.getFullYear();save();return['ny'+S.opt.ny,'새해 복 많이 받으세요!','올해도 한 단씩 같이 떠요']}}
 {const w=f==S.town?.f&&nbL().find(w=>!w.k);if(w){w.k=1;save();return['nb'+w.i,'새 이웃이 이사 왔어요!',`${w.n} 님이에요. 저를 누르면 데려다 드려요`]}}
 if(n&&n[2]=='q'){if(CO.f=='q'+f)return null;CO.f='q'+f;return['q'+f,'퀴즈 팻말이에요!','사진 속 코와 단을 세어 맞히는 놀이예요']}
 if(n&&n[2]!='c'&&n[2]!='b'){
  const h=n[3];
  if(!h)return['lot'+f+n[2],'여긴 빈 터예요',S.town?'마음에 들면 이사 올 수 있어요':'여기에 내 집을 지을 수 있어요'];
  if(h.id==S.town?.id)return['me','우리 집이다!','꾸미기는 집 안에서 할 수 있어요'];
  const w=h.nw||h.w?.length||0;
  const nz=h.on?'':napOf(n[2]*7+n[1]);
  return[
   'h'+h.id+nz,
   h.on?`${fkN(h)}네는 지금 뜨는 중이에요`:nz=='zz'?`쉿, ${fkN(h)}네 꼬물이는 자고 있어요`:nz=='sl'?`${fkN(h)}네 꼬물이는 졸린가 봐요`:nz=='up'?`${fkN(h)}네 꼬물이는 막 일어났어요`:`여긴 ${fkN(h)}네 집이에요`,
   w?`작품이 ${w}개 걸려 있어요. 구경해 볼까요?`:'아직 걸어둔 작품은 없대요'
  ]
 }
 const l=landAt(f),i=thk(f);
 if(l&&Math.hypot((m.x-l.x)/1.65,m.y-l.y)<230){const c=(T.camps.l[i]||[]).length;return['c'+f,`여기는 ${CAMPS[i].n}`,c?`지금 ${c}명이 앉아 있어요`:'가까이 가면 앉아서 뜰 수 있어요']}
 if(f==(S.town?.f||1)&&uqL().length&&CO.uq!=uqL()[0]){CO.uq=uqL()[0];return['uq'+CO.uq,'어디선가 반짝반짝!','길가에 드문 보물이 있어요']}
 if(CO.f!=f){CO.f=f;return['f'+f,`여기는 ${woodN(f)}!`,'집이 열두 채까지 모이는 숲이에요']}
 return null
}
function coChat(){
 if(cellAt(T.me.x,T.me.y)<0){
  const v=TR.v,l=[['중앙코코나무는 모두가 같이 입혀요','단을 세면 실 방울도 그 색으로 피어요'],['가지에 걸린 건 다 진짜 뜬 거예요','하나씩 눌러서 구경해 봐요'],['완성한 작품이 있으면 걸어봐요']];
  if(v)l.push(v.d?['다 같이 옷 한 벌을 다 떴어요!']:[`이번엔 ${jo(trNm(v),'을','를')} 입는 중이에요`]);
  return coSay(...l[Math.random()*l.length|0])
 }
 const h=new Date().getHours(),s=dayN(dk()).sec,L=[],D={밤:['반딧불이 나왔어요','창문 불빛이 예뻐요'],새벽:['안개 낀 새벽이에요','조용한 새벽이 좋아요'],아침:['햇살이 따뜻해요'],낮:['구름이 지나가요'],노을:['노을 좀 보세요!'],땅거미:['하나둘 불이 켜져요']}[dayTone().n];
 L.push(...D);
 if(S.timer)L.push('뜨는 중이네요. 천천히 해요','손목 한번 돌려볼까요?');
 else L.push('오늘은 뭐 뜰 거예요?','한 단만 뜨고 갈까요?');
 if(s>=600)L.push(`오늘 ${hm(s)} 떴네요. 멋져요!`);
 if(h<5||h>22)L.push('밤이 깊었어요. 눈 좀 쉬어요','다들 자네요. 살금살금 다녀요');
 if(h>5&&h<9)L.push('좋은 아침이에요!','하암, 다들 일어나고 있어요');
 if(LV.n>1)L.push(`지금 뜨숲에 ${LV.n}명 있어요`);
 if(T.rq>0)L.push('뜨친 요청이 와 있어요!');
 if(T.gift>(S.town?.gs||0))L.push('집에 선물이 온 것 같아요!');
 if(!S.town)L.push('빈 터에 집을 지어볼까요?');
 L.push('코가 빠져도 괜찮아요. 저한테 물어봐요','실 라벨은 버리지 말고 모아둬요','두 손가락으로 벌리면 크게 보여요','길을 모르면 저를 톡 눌러요','뜨다 만 것도 예뻐요','열 코마다 표시하면 세기 쉬워요','게이지는 꼭 떠보고 시작해요','데굴데굴, 산책하기 좋네요');
 const N=L.filter(q=>!CO.was.includes(q)),r=(N.length?N:L)[Math.random()*(N.length||L.length)|0];
 CO.was.push(r);
 if(CO.was.length>6)CO.was.shift();
 return r
}
/* 앞장서서 마을을 보여준다 */
function coTour(){
 close();
 if(T.camp!=null)campOut();
 if(!coOn()){S.opt.co=true;save()}const f=cellAt(T.me.x,T.me.y),c=cell(f),w=T.woods.get(f),A=[];
 if(f<0){if(!CO.on)coPut();return coSay('여기는 중앙나무공원이에요','저 나무는 제 이름을 딴 중앙코코나무예요')}
 if(!isWood(f))return;
 if(!CO.on)coPut();
 A.push([{x:c.x+vx(CH/2)+44,y:c.y+hy(CW/2)+22},'여기가 숲 한가운데예요','길을 따라가면 옆 숲으로 이어져요']);
 const i=thk(f);
 A.push([{x:c.x+585,y:c.y+546},`저기가 ${CAMPS[i].n}${(CAMPS[i].n.charCodeAt(CAMPS[i].n.length-1)-44032)%28?'이에요':'예요'}`,'가까이 가면 같이 앉아서 뜰 수 있어요']);
 const at=s=>{const l=lot(f,s);return{x:l.x+34,y:Math.min(l.y+92,c.y+CH-24)}},
 H=w?[...w.m].filter(([,h])=>h.id!=S.town?.id&&!h.hid):[],
 near=(a,b)=>Math.hypot(lot(f,a).x-c.x-420,lot(f,a).y-c.y-560)-Math.hypot(lot(f,b).x-c.x-420,lot(f,b).y-c.y-560);
 if(H.length){const[s,h]=H.sort((a,b)=>near(a[0],b[0]))[0];A.push([at(s),`여긴 ${fkN(h)}네 집이에요`,'들어가면 작품을 보고 선물도 둘 수 있어요'])}
 if(w){
  const e=[...Array(12).keys()].filter(s=>!w.m.has(s)&&!lotShut(f,w).has(s)).sort(near);
  if(S.town?.f==f)A.push([at(S.town.s),'여기가 우리 집!','작품을 걸면 놀러 온 사람이 볼 수 있어요']);
  else if(e.length)A.push([at(e[0]),'여긴 빈 터예요','마음에 들면 집을 지을 수 있어요'])
 }
 CO.tour={A,i:0,f,s:0,t:0};
 coSay('좋아요, 저를 따라오세요!');
 coTo(A[0][0],165)
}
function coEnd(t){CO.tour=null;CO.next=performance.now()+9000;if(t)coSay(...t)}
function coStep(dt,now){
 const m=T.me;
 if(!CO.on)coPut();
 const nz=napOf(0),wz=CO.nz;
 CO.nz=nz=='zz'?!m.walk&&napIdle()>12000&&!CO.tour&&!CO.say&&!CO.path.length?'zz':'sl':nz;
 if(!CO.tour&&T.camp==null&&!CO.path.length&&!(now<CO.rt)&&!coFree(CO.x,CO.y)){CO.rt=now+900;coTo(coSpot(50,120),150);if(CO.path.length&&CO.nz=='zz')CO.nz='sl'}
 if(CO.nz=='zz'){CO.next=now+2000;CO.gap=now;return}
 if(wz=='zz'&&T.camp==null&&!CO.say)coSay(...(nz=='up'?['하암, 잘 잤다!']:['음냐… 깜빡 졸았어요','어디 갈까요?']));
 const d=Math.hypot(m.x-CO.x,m.y-CO.y),R=CO.tour;
 if(CO.say&&now-CO.st>coLen(CO.say)){CO.say=CO.q.shift()||'';CO.st=now;CO.gap=now}
 if(R){
  // 알아서 따라가기: 코코와 멀어지면 내 아이가 코코 옆으로 걸어간다. 조이스틱을 잡고 있으면 맡긴다
  if(T.camp==null&&!T.joy&&d>96&&!(now<R.fw)&&typeof go=='function'){R.fw=now+650;const u=Math.atan2(m.y-CO.y,m.x-CO.x);go(CO.x+Math.cos(u)*58,CO.y+Math.sin(u)*40+8)}
  if(T.camp!=null||cellAt(m.x,m.y)!=R.f)coEnd(['구경은 다음에 이어서 해요']);
  else if(!CO.path.length){
   if(R.s==0&&d<125){const a=R.A[R.i];coSay(a[1],a[2]);R.s=1}else if(R.s==1&&!CO.say){R.i++;R.s=0;if(R.i>=R.A.length)coEnd(['구경 끝! 이제 마음껏 다녀요','궁금하면 언제든 톡 눌러요']);else{coSay('다음은 이쪽이에요!');coTo(R.A[R.i][0],165)}}else if(R.s==0&&!CO.say&&now-CO.gap>7000)coSay('저 여기 있어요!')
  }
 }
 else if(T.camp==null){
  if(d>900)coPut();
  else if(d>240&&!(now<CO.rt)){CO.rt=now+900;coTo(coSpot(50,95),270)}else if(!CO.path.length&&now>CO.next){CO.next=now+3500+Math.random()*5500;if(!calm.matches&&!CO.say)coTo(coSpot(55,150),62)}
  // 말 걸기: 새로운 곳이면 금방, 아니면 한참 만에 한마디
  if(!CO.say&&d<190&&now-CO.gap>5000){const k=m.walk?null:coTalk();if(k&&k[0]!=CO.key){CO.key=k[0];coSay(...k.slice(1))}else if(now-CO.gap>32000)coSay(coChat())}
 }
 // 구경시켜 줄 때는 너무 앞서가지 않고 기다린다
 CO.w=0;
 if(CO.path.length&&!(R&&d>270)){
  let left=CO.sp*dt;
  if(calm.matches&&!R)left=1e9;
  while(left>0&&CO.path.length){
   const p=CO.path[0],q=Math.hypot(p.x-CO.x,p.y-CO.y);
   if(Math.abs(p.x-CO.x)>2)CO.dir=p.x<CO.x?-1:1;
   if(q<=left){CO.x=p.x;CO.y=p.y;left-=q;CO.path.shift()}else{CO.x+=(p.x-CO.x)/q*left;CO.y+=(p.y-CO.y)/q*left;left=0}
  }
  CO.w=1;
  const e=CO.tr.at(-1);
  if(!e||Math.hypot(e[0]-CO.x,e[1]-CO.y)>8){CO.tr.push([CO.x,CO.y]);if(CO.tr.length>13)CO.tr.shift()}
 }
}
function coDraw(x,I,lab,see,t,dt,now){
 if(!coOn()||!T.me)return;
 coStep(dt,now);
 if(!T.me.walk&&!CO.path.length&&!CO.tour&&now-(CO.sd||0)>900&&(Math.abs(CO.x-T.me.x)<52&&CO.y-T.me.y<44&&CO.y-T.me.y>-112||coFolk(CO.x,CO.y))){CO.sd=now;const p=coSpot(62,105);p&&coTo(p,90)}/* 겹쳐 서면 비켜 준다 */if(!see(CO.x,CO.y,60,80))return;
 const j=CO.w&&t?Math.abs(Math.sin(now/110))*7:t?Math.abs(Math.sin(t*1.7))*1.6:0;
 I.push([
  CO.y,
  ()=>{
   // 뒤로 풀리는 실 한 가닥
   const P=CO.tr;
   if(P.length>1){
    x.strokeStyle=CRI;
    x.lineWidth=5.2;
    for(let z=0;z<2;z++){
     x.beginPath();
     P.forEach(([a,b],i)=>{const o=Math.sin(i*1.3)*3.5;i?x.lineTo(a,b+o):x.moveTo(a,b+o)});
     x.lineTo(CO.x-CO.dir*8,CO.y-4-j);
     x.stroke();
     x.strokeStyle='#F5CB6B';
     x.lineWidth=2.6
    }
   }
   x.fillStyle='#4d3a4a44';
   x.beginPath();
   x.ellipse(CO.x,CO.y+1,19-j*.6,5.5,0,0,7);
   x.fill();
   const nz=CO.w||CO.say?'':CO.nz,z=napFr(nz,t,0,(t*.23)%1<.035?2:0)==2,a=art('co',()=>coS(),64,70),b=art('coz',()=>coS(1),64,70),c=z&&b||a;
   if(!c)return;
   x.save();
   x.translate(CO.x,CO.y-j);
   x.rotate(CO.w&&t?Math.sin(now/110)*.16:0);
   napPose(x,nz,t,0);
   x.drawImage(c,-32,-62,64,70);
   x.restore();
   napFx(x,nz,CO.x+10,CO.y-46,t,1)
  }
 ]);
 if(Math.abs(CO.x-T.me.x)>64||Math.abs(CO.y-T.me.y)>46)lab.push(['코코 안내',CO.x,CO.y+15,11.5,'#F9DB92','#5A3650'])
}
// 말풍선은 확대해도 늘 읽기 좋은 크기로
function coBub(x){
 if(!coOn()||!CO.say||TK.b.size||T.camp!=null||$('#sheet').open)return;
 const d=T.d,W=T.vw*T.u,X=(CO.x-T.cx)*T.u,Y=(CO.y-66-T.cy)*T.u;
 if(X<-20||X>W+20||Y<70||Y>T.vh*T.u+40)return;
 x.setTransform(d,0,0,d,0,0);
 const f=Math.max(11,Math.min(14,12.47*T.u)),lh=f*1.38;
 x.font='700 '+f+'px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif';
 const L=[];
 let s='';
 for(const w of CO.say.split(' ')){const q=s?s+' '+w:w;if(s&&x.measureText(q).width>f*12.8){L.push(s);s=w}else s=q}
 L.push(s);
 if(L.length==2){
  const A=CO.say.split(' '),z=q=>x.measureText(q).width;
  let b=1e9;
  for(let i=1;i<A.length;i++){const p=A.slice(0,i).join(' '),q=A.slice(i).join(' '),v=Math.max(z(p),z(q));if(v<b){b=v;L[0]=p;L[1]=q}}
 }
 const w=Math.max(...L.map(q=>x.measureText(q).width))+f*1.44,h=L.length*lh+f*.44,rr=Math.min(h/2,f*.93),u=Y-h-4,mX=(T.me.x-T.cx)*T.u,mY=(T.me.y-T.cy)*T.u,hit=u<mY+4&&u+h>mY-84*T.u,l=Math.max(8,Math.min(W-w-8,hit?X<mX?Math.min(X-w/2,mX-34*T.u-w):Math.max(X-w/2,mX+34*T.u):X-w/2)),tx=Math.max(l+18,Math.min(l+w-18,X));
 x.fillStyle='#3a203326';
 x.beginPath();
 x.roundRect(l,u+2,w,h,rr);
 x.fill();
 x.fillStyle='#FFFFFF';
 x.beginPath();
 x.roundRect(l,u,w,h,rr);
 x.fill();
 x.fillStyle='#4B2E42';
 x.textAlign='center';
 x.textBaseline='middle';
 L.forEach((q,i)=>x.fillText(q,l+w/2,u+h/2+(i-(L.length-1)/2)*lh))
}
const coHit=(X,Y)=>coOn()&&CO.on&&Math.abs(X-CO.x)<30&&Y<CO.y+20&&Y>CO.y-64;
/* ---------- 물어보기: 미리 써둔 답에서 찾는다 ---------- */
// [대표 질문, 알아듣는 말들, 답, 바로 가기]
const COQ=[
 [
  '드문 보물은 뭐예요?',
  [/드문|보물|유니크|희귀|네잎|별똥별|반짝/],
  '많이 뜨거나 뜨숲에 자주 들르면 숲 길가에 반짝이며 나타나요. 나한테만 보이고, 주울 때까지 기다려 줘요. 네 가지를 모으면 털실 성을 지을 수 있어요.',
  ['dxS','도감 보기']
 ],
 [
  '떨어진 건 뭐예요?',
  [/줍|주워|주운|도감|떨어(진|져)|도토리|조개|모으|집.*바꾸|바뀌/],
  '가까이 가면 저절로 주워요. 낮에는 도토리, 해변엔 조개, 아침엔 버섯, 밤엔 별조각이 있어요. 다섯 가지를 다 모으면 집 모양을 바꿀 수 있어요.',
  ['dxS','도감 보기']
 ],
 [
  '중앙코코나무는 뭐예요?',
  [/한올|큰나무|나무(에|는|가|옷|를|의)|옷입히|줄무늬/],
  '중앙나무공원에 있는, 뜨숲에 한 그루뿐인 나무예요. 단을 세면 내 실 색 줄무늬가 저절로 옷에 붙어요. 길이로 세면 1cm를 3단으로 쳐요. 완성한 작품은 가지에 걸 수 있어요.',
  ['trGo','중앙코코나무로 가기']
 ],
 ['마을 구경시켜 줘',[/구경|투어|한바퀴|안내해|뭐가있|여기(는|가)?(어디|뭐)|마을(이|은)?뭐/],'제가 앞장설게요. 알아서 따라가니 구경만 하세요.',['coTour','따라가기']],
 [
  '뜨숲이 뭐예요?',
  [/뜨숲(이|은)?(뭐|무)|뭐하는(곳|앱|데)|사용법|어떻게써|처음/],
  '뜬 만큼 단을 적고, 그걸 마을에서 같이 보는 앱이에요. 뜨기 탭에서 한 단 뜰 때마다 가운데 실뭉치를 누르면 돼요.',
  ['coTab','뜨기로 가기','home']
 ],
 ['모임터는 어디예요?',[/모임터|모닥불|같이앉|앉(는|을|고|아)/],'숲마다 하나씩 있어요. 가까이 가면 자리에 앉고, 나까지 일곱 명이 같이 떠요.',['coCamp','모임터로 걸어가기']],
 ['함께 뜨기는 뭐예요?',[/함께뜨|함뜨|같이뜨|친구랑/],'친구랑 같은 걸 각자 집에서 뜨면서 서로 얼마나 떴는지 보는 방이에요. 작품 탭 맨 위에 있어요.',['hamS','함께 뜨기 열기']],
 ['집은 어떻게 지어요?',[/이사|빈터|집(을|은)?(어떻|짓|지|만|옮)|내집/],'빈 터 앞에 서면 단추가 나와요. 이름과 집 색만 고르면 끝이에요. 나중에 다른 터로 옮길 수도 있어요.'],
 ['뜨친은 어떻게 맺어요?',[/뜨친|친구(추가|요청|맺|찾)/],'아래 뜨친 단추에서 이름으로 찾아 요청을 보내요. 상대가 수락하면 뜨친이 돼요.',['twPals','뜨친 열기']],
 ['다른 숲은 어떻게 가요?',[/지도|다른숲|다른마을|멀리/],'길을 따라 걸어가도 되고, 지도에서 숲을 누르면 바로 가요.',['twMap','지도 열기']],
 ['코바늘은 어떻게 배워요?',[/코바늘|배우|교실|견습|초보|사슬|짧은뜨기/],'중앙나무공원 왼쪽 코코 교실에서 첫 고리부터 컵받침까지 따라 할 수 있어요.',['edu','코코 교실 열기']],
 ['뜨개 정보는 어디서 나눠요?',[/나눔터|정보원|정보|질문|물어|게시/],'중앙나무공원 오른쪽 코코 정보원에 써 본 물건, 뜨는 요령, 파는 곳, 빨래 이야기가 모여 있어요.',['bd','정보원 열기']],
 ['이달의 물건은 뭐예요?',[/이달|달마다|매달|복주머니/],'그 달에 한 단만 떠도 방에 놓을 물건이 하나 생겨요. 달마다 다른 물건이 와요. 놓쳐도 이듬해 그 달에 또 와요. 달력의 달 이름 옆 그림을 누르면 열두 달 물건이 다 보여요.'],
 ['선물은 뭐예요?',[/선물|쿠키/],'다른 집에 들어가면 실 한 뭉치나 쿠키 같은 걸 두고 올 수 있어요. 내 집에 온 선물은 집 안에서 보여요.'],
 ['걷기나 확대는 어떻게 해요?',[/걷|움직|이동|확대|축소|조이스틱/],'화면을 누른 채 끌면 그쪽으로 걸어가요. 한 번 톡 누르면 거기까지 가고, 두 손가락으로 벌리면 커져요.'],
 ['꼬물이를 바꾸고 싶어요',[/꼬물이|캐릭터|꾸미|그리(기|고|는)/],'꾸미기에서 새로 그리거나 색을 바꿀 수 있어요. 이미 그린 아이도 다시 고칠 수 있어요.',['deco','꾸미기 열기','me']],
 ['실은 어떻게 넣어요?',[/실(을|은|도)?(어떻게|사진|넣|등록|추가)|사진으로/],'꾸러미 탭에서 사진을 찍으면 실뭉치를 찾아서 넣어줘요. 잘못 찾으면 손가락으로 실 둘레를 그려주세요.',['coTab','꾸러미 탭으로 가기','yarn']],
 ['소매나 앞판을 따로 세고 싶어요',[/부위|소매|앞판|뒤판|따로세/],'작품을 열면 부위를 나눌 수 있어요. 부위마다 단수를 따로 세요.',['coTab','작품으로 가기','work']],
 ['지운 작품을 되살릴 수 있어요?',[/지운|삭제|되살|실수로|복구/],'작품은 지우고 30일 안에는 되살릴 수 있어요. 작품 탭 아래쪽 지운 작품에 있어요.',['coTab','작품으로 가기','work']],
 ['기록이 안 날아가게 하려면?',[/계정|로그인|비밀번호|백업|날아|날라|기록.*(저장|지키)|폰.*바꾸/],'계정을 만들어 두면 폰을 바꿔도 기록이 돌아와요. 비밀번호를 잊었을 때 쓰는 복구 번호는 꼭 적어두세요.',['set','계정과 설정 열기']],
 ['위젯이 있어요?',[/위젯|홈화면|아이폰|갤럭시|안드로이드|설치/],'안드로이드는 시험판 앱에 위젯이 있어요. 아이폰은 위젯은 아직 없고, 홈 화면에 추가해서 앱처럼 쓸 수 있어요.',['set','설정 열기']],
 ['소리를 바꾸고 싶어요',[/소리|음악|시끄|볼륨|조용/],'음악, 배경 소리, 바늘 소리를 따로 켜고 끌 수 있어요.',['snd','소리 열기']],
 ['뜨다가 막혔어요',[/막혔|막혀|막힌|안돼|안되|모르겠/],'코코 교실 수업마다 막힐 때 보는 답이 있어요. 먼저 뜬 사람들이 남긴 방법도 같이 볼 수 있어요.',['edu','코코 교실 열기']],
 [
  '코가 빠졌어요',
  [/코(가|를)?.{0,3}(빠|떨어|놓쳤|놓친)|빠진코|빠뜨/],
  '당기지 말고 먼저 빠진 코에 옷핀이나 마커를 걸어요. 겉면을 보고 코바늘을 빠진 코 앞에서 뒤로 넣은 뒤, 바로 위 가로 실을 걸어 빼내요. 한 단에 한 번씩 올라와 왼쪽 바늘에 걸면 돼요.'
 ],
 [
  '코 줄이기',
  [/줄이|줄임|줄여|모아뜨|k2tog|ssk|코줄/],
  '대바늘은 두 코에 바늘을 함께 넣어 겉뜨기 한 번이면 한 코가 줄어요. 오른쪽으로 기울어요. 왼쪽으로 기울이려면 두 코를 겉뜨기하듯 하나씩 옮긴 다음 뒤쪽 고리로 같이 떠요. 코바늘은 두 코에서 실을 끌어온 뒤 한꺼번에 빼내요.'
 ],
 [
  '코 늘리기',
  [/늘리(기|는|려)|늘림|코를늘|kfb|m1/],
  '한 코에 앞쪽으로 한 번, 빼지 않고 뒤쪽 고리로 한 번 더 뜨면 한 코가 늘어요. 바늘에 실을 거는 방법도 있는데, 그건 구멍이 생겨서 무늬로 많이 써요. 코바늘은 같은 코에 두 번 뜨면 돼요.'
 ],
 [
  '코가 자꾸 늘어나요',
  [/코(가|수가)?.{0,4}(자꾸|왜|저절로).{0,4}늘|코수.{0,4}(안맞|달라|틀려)|코가많아/],
  '실이 바늘 앞에 있는 채로 겉뜨기를 하면 한 코가 더 생겨요. 단의 첫 코에서 실을 위로 넘겨 당겨도 한 코가 두 코처럼 보여요. 단 끝마다 코를 세면 빨리 찾아요.'
 ],
 [
  '잘못 떴어요, 어떻게 풀어요?',
  [/풀(어|기|고|려)|푸르시오|잘못(떴|뜬)|틀렸|되돌/],
  '몇 코 전이면 왼쪽 바늘을 아래 코에 넣고 한 코씩 되돌려 풀어요. 여러 단이면 남길 단의 코에 얇은 바늘이나 실을 먼저 끼우고 풀면 안전해요. 푸는 것도 뜨개예요.'
 ],
 ['겉뜨기와 안뜨기',[/겉뜨기|안뜨기|겉면|안면|메리야스/],'겉뜨기는 실을 뒤에 두고 바늘을 코 앞에서 뒤로 넣어요. 안뜨기는 실을 앞에 두고 바늘을 뒤에서 앞으로 넣어요. 둘은 같은 코의 앞모습과 뒷모습이에요.'],
 [
  '바늘은 몇 mm로 해요?',
  [/바늘.{0,8}(mm|미리|밀리|몇|굵기|호수|크기|추천)|몇(mm|미리|밀리|호)/],
  '실 라벨에 적힌 굵기가 제일 정확해요. 라벨이 없으면 얇은 실은 2.5~3.5mm, 중간 실은 4~5mm, 굵은 실은 6~8mm부터 떠보세요. 뻣뻣하면 굵게, 헐렁하면 얇게 바꿔요.'
 ],
 [
  '게이지는 어떻게 재요?',
  [/게이지|10cm|스와치|시험뜨/],
  '본 작품과 같은 바늘로 가로세로 15cm쯤 떠서, 가운데 10cm 안에 몇 코 몇 단인지 세요. 빨 옷이면 한 번 빨아 말린 뒤에 재요. 도안보다 코가 많으면 굵은 바늘로, 적으면 얇은 바늘로 바꿔요.'
 ],
 ['목도리는 몇 코로 시작해요?',[/몇코|코수|시작코|코잡기|코.{0,3}몇개/],'게이지에 폭을 곱하면 돼요. 10cm에 20코이고 폭 20cm를 원하면 40코예요. 무늬가 몇 코씩 되풀이되면 그 수에 맞춰 조금 더하거나 빼요.'],
 ['가장자리가 말려요',[/말려|말리(는|고)|돌돌|가장자리/],'겉뜨기 면만 보이게 뜨는 메리야스뜨기는 원래 말려요. 가장자리 몇 코를 가터뜨기나 고무뜨기로 하면 덜해요. 다 뜬 뒤 적셔서 펴 말리면 나아지지만 완전히 펴지지는 않아요.'],
 ['코막음이 너무 쪼여요',[/코막음|마무리(가|는|를)?|쪼여|덮어씌/],'한두 치수 굵은 바늘로 막으면 훨씬 부드러워요. 두 코를 뜨고 먼저 뜬 코를 뒤 코 위로 덮어씌우기를 되풀이해요. 마지막엔 실을 끊어 고리 사이로 빼요.'],
 [
  '새 실은 어떻게 이어요?',
  [/실(을|이)?.{0,4}(잇|이어|끝났|모자라|바꾸|연결)|새실.*|새볼.*/],
  '되도록 단이 시작하는 곳에서 바꿔요. 두 실 모두 10~15cm쯤 남기고 새 실로 그냥 뜨기 시작하면 돼요. 남긴 끝은 나중에 돗바늘로 안쪽에 숨겨요.'
 ],
 ['실 끝은 어떻게 정리해요?',[/실끝|꼬리|돗바늘|숨기|실정리/],'돗바늘에 꿰어 안쪽 면의 코를 따라 5cm쯤 지나가고, 방향을 바꿔 한 번 더 지나가요. 살짝 늘려 본 다음 바짝 잘라요.'],
 [
  '실이 얼마나 필요해요?',
  [/(실|몇).{0,6}(얼마나|몇볼|몇뭉|필요)|몇볼|몇그램/],
  '도안에 적힌 길이(m)를 보고 맞추는 게 제일 정확해요. 어른 목도리는 중간 굵기로 대략 150~250g이 많이 쓰여요. 같은 LOT 번호로 한 볼 넉넉히 사두면 마음이 편해요.'
 ],
 ['LOT 번호가 뭐예요?',[/lot|로트|번호가/],'같은 통에서 물들인 실끼리 붙는 번호예요. 번호가 다르면 같은 색 이름이라도 조금 달라 보일 수 있어요. 실 고치기에 적어둘 수 있어요.'],
 ['어떻게 빨아요?',[/세탁|빨(아|래|면)|드라이|말릴/],'라벨이 먼저예요. 울이라면 찬물에 중성세제로 살살 눌러 빨고, 비틀지 말고 수건에 말아 물기를 빼요. 옷걸이에 걸면 늘어나니 뉘어서 말려요.'],
 [
  '도안 약자가 어려워요',
  [/도안|약자|기호|영문|서술/],
  '대바늘은 K 겉뜨기, P 안뜨기, YO 바늘에 실 걸기, K2tog 두 코 모아뜨기예요. 코바늘 미국식은 ch 사슬, sc 짧은뜨기, hdc 긴뜨기, dc 한길긴뜨기예요. 영국식은 같은 글자가 다른 뜻이니 도안 앞쪽을 먼저 봐요.'
 ],
 ['처음엔 뭘 뜨면 좋아요?',[/초보|입문|첫작품|뭐(를|뜰|뜨)|뭘뜨|추천/],'코 늘리고 줄일 일이 없는 목도리나 네모난 컵받침이 좋아요. 밝은 색의 매끈한 중간 굵기 실이면 코가 잘 보여요. 복슬복슬한 실은 풀기 어려워서 다음에 해요.'],
 ['대바늘과 코바늘은 뭐가 달라요?',[/대바늘|코바늘/],'대바늘은 많은 코를 걸고 떠서 얇고 잘 늘어나요. 옷에 많이 써요. 코바늘은 한 코씩 떠서 도톰하고, 풀려도 금방 다시 잡아요. 인형과 가방에 많이 써요.'],
 ['손목이 아파요',[/손목|아파|어깨|저려|통증/],'오늘은 여기까지 하고 쉬어요. 30분마다 손을 풀고, 실을 꽉 쥐지 않게 해보세요. 며칠 쉬어도 아프거나 저리면 병원에 가보는 게 좋아요.',['set','쉬기 알림 켜기']],
 ['코코는 누구예요?',[/코코|너(는|가)?누구|누구(야|세요|예요)|ai|에이아이|사람이/],'뜨숲을 굴러다니는 안내 실뭉치예요. 사람은 아니고, 미리 준비한 답 안에서만 말해요. 여기 적은 말은 어디에도 보내지 않아요.'],
 ['고마워요',[/고마|감사|땡큐|최고|귀여/],'헤헤, 저도 고마워요. 한 단 더 뜨러 갈까요?'],
 ['이름은 어떻게 바꿔요?',[/이름|별명|닉네임/],'설정 맨 위에서 한 번 바꿀 수 있어요. 다른 사람이 쓰고 있는 이름은 고를 수 없어요.'],
 ['알람은 어떻게 맞춰요?',[/알람|시계|깨워|타이머/],'뜨기 화면의 벽시계를 눌러 보세요. 몇 분 뒤나 정한 시각에 울려 드려요.',['alSheet','알람 맞추기']],
 ['안녕!',[/안녕|하이|hello|ㅎㅇ/],'안녕하세요! 오늘은 뭐 뜨고 있어요?']
];
const COT=['마을 구경시켜 줘','코바늘은 어떻게 배워요?','뜨다가 막혔어요','코가 빠졌어요','바늘은 몇 mm로 해요?','코 줄이기','모임터는 어디예요?','함께 뜨기는 뭐예요?'];
function coFind(s){
 const q=s.toLowerCase().replace(/[\s\u200b?!.,~]/g,''),e=COQ.find(e=>e[0].toLowerCase().replace(/[\s\u200b?!.,~]/g,'')==q);
 if(e)return e;
 let b=null,n=0;
 for(const e of COQ){let v=0;for(const r of e[1])for(const m of q.matchAll(new RegExp(r.source,'g')))v+=m[0].length;if(v>n){n=v;b=e}}
 return b
}
const coRow=o=>o.me?`<p class="coq">${esc(o.t)}</p>`:`<div class="coa"><p>${esc(o.t)}</p>${o.b?`<button class="btn" data-a="${o.b[0]}" ${o.b[2]?`data-id="${o.b[2]}"`:''}>${o.b[1]}</button>`:''}</div>`;
const coMore=()=>{
 const u=CO.log.filter(o=>o.me).map(o=>o.t),
 l=[...COT,...COQ.map(e=>e[0]).filter(t=>!COT.includes(t)&&!/^(고마|안녕|thank|hello|hi\b|ありがと|こんにち)/i.test(t))].filter(t=>!u.includes(t));
 return l.slice(0,6).map(t=>`<button type="button" data-a="coAsk" data-id="${esc(t)}">${t}</button>`).join('')
};
function coSheet(){
 CO.say='';
 CO.q=[];
 CO.gap=performance.now();
 sheet(`<div class="coh">${coS()}<span><h2>코코</h2><small>뜨숲 안내 실뭉치</small></span></div><div class="col" role="log" aria-live="polite">${nbL().map(w=>({t:`우리 숲에 ${w.n} 님이 이사 왔어요. 인사하러 가 볼까요?`,b:['nbGo',`${esc(w.n)}네 가기`,w.i]})).map(coRow).join('')}${(CO.log.length?CO.log:[{t:'무엇이든 물어보세요. 뜨개질도, 뜨숲 쓰는 법도 좋아요.'}]).map(coRow).join('')}</div><div class="pick cop">${coMore()}</div><form class="cf cof" data-co="1"><input name="q" maxlength="60" autocomplete="off" placeholder="코코에게 물어보기" aria-label="코코에게 물어보기"><button class="btn main">묻기</button></form><button type="button" class="lkp" data-a="coHide">${coOn()?'코코 쉬게 하기':'코코 다시 부르기'}</button>`);
 if(CO.log.length)coEndS()
}
function coEndS(){const a=[...document.querySelectorAll('.col .coq')].at(-1);if(a)a.scrollIntoView({block:'start',behavior:calm.matches?'auto':'smooth'})}
function coAsk(s){
 s=s.trim();
 if(!s)return;
 const e=coFind(s);
 CO.log.push({me:1,t:s},e?{t:e[2],b:e[3]}:{t:'음, 그건 아직 몰라요. 짧은 말로 다시 물어봐 주시거나 아래에서 골라주세요.'});
 while(CO.log.length>24)CO.log.shift();
 const l=$('.col');
 if(!l)return coSheet();
 l.innerHTML=CO.log.map(coRow).join('');
 $('.cop').innerHTML=coMore();
 backs();
 hap(6);
 coEndS()
}
document.addEventListener('submit',e=>{if(!e.target.dataset.co)return;e.preventDefault();const i=e.target.q;coAsk(i.value);i.value=''});
Object.assign(A,{
 coS:()=>coSheet(),
 coAsk:s=>coAsk(s),
 coTour:()=>coTour(),
 coTab(k){close();A.tab(k)},
 coCamp(){close();if(T.camp!=null)return;let f=cellAt(T.me.x,T.me.y);if(!isWood(f))f=T.me.y<CH/2?2:5;/* 공원에서는 가까운 위 숲이나 아래 숲으로 */const c=cell(f);walkTo(c.x+645,c.y+470,()=>enter(f,'c'))},
 coHide(){
  S.opt.co=!coOn();
  save();
  close();
  if(!coOn()){coEnd();CO.on=0;toast('코코는 쉬러 갔어요. 오른쪽 위 단추로 다시 부를 수 있어요')}else{CO.on=0;coPut();coSay('다녀왔어요!')}
 }
});
