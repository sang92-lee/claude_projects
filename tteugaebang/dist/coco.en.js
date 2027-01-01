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
 if(f<0){if(CO.f==f)return null;CO.f=f;return['f'+f,'This is Tree Park!','Home of the Coco Tree, which we all dress together']}
 if(!isWood(f))return null;
 if(!S.opt.coHi){S.opt.coHi=1;save();return['hi','Hello, I\'m Coco!','Walk along the path to find neighbors and a campfire circle','Tap me to learn or ask anything']}
 {const y=new Date();if(!y.getMonth()&&y.getDate()<4&&S.opt.ny!=y.getFullYear()){S.opt.ny=y.getFullYear();save();return['ny'+S.opt.ny,'Happy New Year!','Row by row again this year']}}
 {const w=f==S.town?.f&&nbL().find(w=>!w.k);if(w){w.k=1;save();return['nb'+w.i,'A new neighbour moved in!',`It's ${w.n}. Tap me and I'll take you there`]}}
 if(n&&n[2]=='q'){if(CO.f=='q'+f)return null;CO.f='q'+f;return['q'+f,'It\'s the quiz sign!','Count the stitches and rows in a photo and guess']}
 if(n&&n[2]!='c'&&n[2]!='b'){
  const h=n[3];
  if(!h)return['lot'+f+n[2],'This lot is empty',S.town?'If you like it, you can move in':'You can build your home here'];
  if(h.id==S.town?.id)return['me','It\'s our home!','You can decorate from inside your home'];
  const w=h.nw||h.w?.length||0;
  const nz=h.on?'':napOf(n[2]*7+n[1]);
  return[
   'h'+h.id+nz,
   h.on?`${fkN(h)} is knitting right now`:nz=='zz'?`Shh, ${fkN(h)}'s Wiggly is asleep`:nz=='sl'?`${fkN(h)}'s Wiggly looks sleepy`:nz=='up'?`${fkN(h)}'s Wiggly just woke up`:`This is ${fkN(h)}'s home`,
   w?`${w} project${(w)==1?'':'s'} are on display. Want to take a look?`:'No projects on display yet'
  ]
 }
 const l=landAt(f),i=thk(f);
 if(l&&Math.hypot((m.x-l.x)/1.65,m.y-l.y)<230){const c=(T.camps.l[i]||[]).length;return['c'+f,`This is ${CAMPS[i].n}`,c?`${c} sitting here now`:'Come closer and you can sit and knit']}
 if(f==(S.town?.f||1)&&uqL().length&&CO.uq!=uqL()[0]){CO.uq=uqL()[0];return['uq'+CO.uq,'Something is sparkling!','There\'s a rare treasure by the path']}
 if(CO.f!=f){CO.f=f;return['f'+f,`This is ${woodN(f)}!`,'Up to twelve homes gather in each forest']}
 return null
}
function coChat(){
 if(cellAt(T.me.x,T.me.y)<0){
  const v=TR.v,l=[['We all dress the Coco Tree together','Count your rows and yarn puffs bloom in your color'],['Everything on the branches was really handmade','Tap them one by one to take a look'],['If you\'ve finished a project, try hanging it up']];
  if(v)l.push(v.d?['Together we finished a whole outfit!']:[`Now it's getting dressed in this: ${jo(trNm(v),'','')}`]);
  return coSay(...l[Math.random()*l.length|0])
 }
 const h=new Date().getHours(),s=dayN(dk()).sec,L=[],D={밤:['The fireflies are out','The window lights are so pretty'],새벽:['It\'s a misty dawn','I love how quiet dawn is'],아침:['The sunshine feels warm'],낮:['Clouds are drifting by'],노을:['Look at that sunset!'],땅거미:['The lights are coming on, one by one']}[dayTone().n];
 L.push(...D);
 if(S.timer)L.push('You\'re knitting. Take it slow','Shall we roll our wrists?');
 else L.push('What will you make today?','How about one row before you go?');
 if(s>=600)L.push(`You've knitted for ${hm(s)} today. Lovely!`);
 if(h<5||h>22)L.push('It\'s late. Rest your eyes a little','Everyone\'s asleep. Let\'s tiptoe around');
 if(h>5&&h<9)L.push('Good morning!','Yawn, everyone\'s waking up');
 if(LV.n>1)L.push(`${LV.n} in Knitwood right now`);
 if(T.rq>0)L.push('You have a knit pal request!');
 if(T.gift>(S.town?.gs||0))L.push('I think a gift came to your home!');
 if(!S.town)L.push('Shall we build a home on an empty lot?');
 L.push('It\'s okay to drop a stitch. Just ask me','Keep your yarn labels, don\'t throw them out','Spread two fingers to zoom in','If you get lost, just tap me','Unfinished projects are pretty too','Mark every ten stitches and counting gets easy','Always knit a gauge swatch before you start','Rolling, rolling, what a nice day for a walk');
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
 if(f<0){if(!CO.on)coPut();return coSay('This is Tree Park','That tree is the Coco Tree, named after me')}
 if(!isWood(f))return;
 if(!CO.on)coPut();
 A.push([{x:c.x+vx(CH/2)+44,y:c.y+hy(CW/2)+22},'This is the very middle of the forest','Follow the path and you\'ll reach the next forest']);
 const i=thk(f);
 A.push([{x:c.x+585,y:c.y+546},`Over there is ${CAMPS[i].n}${(CAMPS[i].n.charCodeAt(CAMPS[i].n.length-1)-44032)%28?'':''}`,'Come closer and we can sit and knit together']);
 const at=s=>{const l=lot(f,s);return{x:l.x+34,y:Math.min(l.y+92,c.y+CH-24)}},
 H=w?[...w.m].filter(([,h])=>h.id!=S.town?.id&&!h.hid):[],
 near=(a,b)=>Math.hypot(lot(f,a).x-c.x-420,lot(f,a).y-c.y-560)-Math.hypot(lot(f,b).x-c.x-420,lot(f,b).y-c.y-560);
 if(H.length){const[s,h]=H.sort((a,b)=>near(a[0],b[0]))[0];A.push([at(s),`This is ${fkN(h)}'s home`,'Go in to see projects and leave a gift'])}
 if(w){
  const e=[...Array(12).keys()].filter(s=>!w.m.has(s)&&!lotShut(f,w).has(s)).sort(near);
  if(S.town?.f==f)A.push([at(S.town.s),'This is our home!','Hang up your projects and visitors can see them']);
  else if(e.length)A.push([at(e[0]),'This lot is empty','If you like it, you can build a home here'])
 }
 CO.tour={A,i:0,f,s:0,t:0};
 coSay('Great, follow me!');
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
 if(wz=='zz'&&T.camp==null&&!CO.say)coSay(...(nz=='up'?['Yawn, what a good nap!']:['Mmm… I dozed off for a second','Where shall we go?']));
 const d=Math.hypot(m.x-CO.x,m.y-CO.y),R=CO.tour;
 if(CO.say&&now-CO.st>coLen(CO.say)){CO.say=CO.q.shift()||'';CO.st=now;CO.gap=now}
 if(R){
  // 알아서 따라가기: 코코와 멀어지면 내 아이가 코코 옆으로 걸어간다. 조이스틱을 잡고 있으면 맡긴다
  if(T.camp==null&&!T.joy&&d>96&&!(now<R.fw)&&typeof go=='function'){R.fw=now+650;const u=Math.atan2(m.y-CO.y,m.x-CO.x);go(CO.x+Math.cos(u)*58,CO.y+Math.sin(u)*40+8)}
  if(T.camp!=null||cellAt(m.x,m.y)!=R.f)coEnd(['Let\'s finish the tour another time']);
  else if(!CO.path.length){
   if(R.s==0&&d<125){const a=R.A[R.i];coSay(a[1],a[2]);R.s=1}else if(R.s==1&&!CO.say){R.i++;R.s=0;if(R.i>=R.A.length)coEnd(['That\'s the tour! Now wander as you like','Tap me anytime you\'re curious']);else{coSay('Next is this way!');coTo(R.A[R.i][0],165)}}else if(R.s==0&&!CO.say&&now-CO.gap>7000)coSay('I\'m over here!')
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
 if(Math.abs(CO.x-T.me.x)>64||Math.abs(CO.y-T.me.y)>46)lab.push(['Coco, your guide',CO.x,CO.y+15,11.5,'#F9DB92','#5A3650'])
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
  'What are rare treasures?',
  [/(?:드문|보물|유니크|희귀|네잎|별똥별|반짝)|rare|treasure|clover|shooting star|sparkl/i],
  'They appear sparkling by the path when you knit a lot or visit often. Only you can see them, and they wait until you pick them up. Collect four to build the Yarn Castle.',
  ['dxS','See collection']
 ],
 [
  'What are the things on the ground?',
  [/(?:줍|주워|주운|도감|떨어(진|져)|도토리|조개|모으|집.*바꾸|바뀌)|pickup|pickedup|collect|ontheground|acorn|seashell|mushroom|houseshape|changemyhouse|changehouse/i],
  'Walk close and you\'ll pick them up on your own. There are acorns by day, shells at the beach, mushrooms in the morning, and star pieces at night. Collect all five of a set and you can change the shape of your house.',
  ['dxS','See collection']
 ],
 [
  'What is the Coco Tree?',
  [/(?:한올|큰나무|나무(에|는|가|옷|를|의)|옷입히|줄무늬)|cocotree|bigtree|thetree|treeoutfit|dressthetree|stripes/i],
  'It\'s a one-of-a-kind tree in Tree Park. When you count rows, stripes in your yarn color join its outfit on their own. If you count by length, 1cm counts as 3 rows. You can hang finished projects on its branches.',
  ['trGo','Go to the Coco Tree']
 ],
 ['Show me around the village',[/(?:구경|투어|한바퀴|안내해|뭐가있|여기(는|가)?(어디|뭐)|마을(이|은)?뭐)|showmearound|lookaround|tour|guideme|whereami|whatishere|what'shere|aroundthevillage/i],'I’ll lead the way. You’ll follow on your own, so just enjoy the view.',['coTour','Follow Coco']],
 [
  'What is Knitwood?',
  [/(?:뜨숲(이|은)?(뭐|무)|뭐하는(곳|앱|데)|사용법|어떻게써|처음)|whatisknitwood|what'sknitwood|whatistteusup|what'stteusup|whatisthisapp|howtouse|howdoiuse|howdoesthiswork|gettingstarted/i],
  'It\'s an app where you log each row you knit and share your progress in a little village. On the Knit tab, tap the ball of yarn in the middle every time you finish a row.',
  ['coTab','Go to Knit','home']
 ],
 ['Where is the campfire circle?',[/(?:모임터|모닥불|같이앉|앉(는|을|고|아))|circles|campfire|sittogether|wheretosit|canisit|sitdown/i],'There\'s one in every forest. Walk up to it to take a seat, and up to seven of you can knit together.',['coCamp','Walk to the campfire circle']],
 ['What is a knit-along?',[/(?:함께뜨|함뜨|같이뜨|친구랑)|knit-along|knitalong|knittogether|withfriends|withafriend|withmyfriend/i],'It\'s a room where you and your friends make the same thing at your own homes and see how far everyone\'s come. It\'s at the top of the Projects tab.',['hamS','Open knit-alongs']],
 ['How do I build a home?',[/(?:이사|빈터|집(을|은)?(어떻|짓|지|만|옮)|내집)|movein|moving|emptylot|buildahome|buildahouse|buildhome|buildmy|myhome|myhouse/i],'Stand in front of an empty lot and a button will appear. Just pick a name and a home color, and you\'re done. You can move to another lot later.'],
 ['How do I make knit pals?',[/(?:뜨친|친구(추가|요청|맺|찾))|knitpal|addfriend|addafriend|friendrequest|findfriend|findafriend|makefriends/i],'Tap the Pals button below, search by name, and send a request. Once they accept, you\'re knit pals.',['twPals','Open knit pals']],
 ['How do I get to other forests?',[/(?:지도|다른숲|다른마을|멀리)|otherforest|anotherforest|nextforest|othervillage|openmap|themap|faraway/i],'You can walk along the path, or tap a forest on the map to go straight there.',['twMap','Open map']],
 ['How do I learn crochet?',[/(?:코바늘|배우|교실|견습|초보|사슬|짧은뜨기)|crochet|learn|class|workshop|beginner|chainstitch|singlecrochet/i],'In Coco\'s Class, on the left side of Tree Park, you can go from your first loop to a coaster.',['edu','Open Coco\'s Class']],
 ['Where do people share tips?',[/(?:나눔터|정보원|정보|질문|물어|게시)|infodesk|board|tips|ask|question|share/i],'At Coco\'s Info Desk, on the right side of Tree Park, you’ll find notes on things people have used, knitting tips, shops and washing.',['bd','Open the Info Desk']],
 ['What\'s this month\'s item?',[/(?:이달|달마다|매달|복주머니)|thismonth|everymonth|monthly/i],'Knit one row in a month and you get an item for your room. Each month brings a different one. If you miss it, it comes back the same month next year. Tap the picture next to the month in your calendar to see all twelve.'],
 ['What are gifts?',[/(?:선물|쿠키)|gifts|agift|present|cookie/i],'When you visit another home, you can leave a ball of yarn, cookies, and other little things. Gifts left for you show up inside your home.'],
 ['How do I walk or zoom?',[/(?:걷|움직|이동|확대|축소|조이스틱)|walk|move|moving|zoom|joystick|getaround/i],'Press and drag on the screen to walk that way. Tap once to walk to that spot, and spread two fingers to zoom in.'],
 ['I want to change my Wiggly',[/(?:꼬물이|캐릭터|꾸미|그리(기|고|는))|wiggly|character|avatar|decorate|drawing|redraw/i],'In Decorate you can draw a new one or change its colors. You can also edit ones you\'ve already drawn.',['deco','Open Decorate','me']],
 ['How do I add yarn?',[/(?:실(을|은|도)?(어떻게|사진|넣|등록|추가)|사진으로)|addyarn|addmyyarn|addingyarn|yarnphoto|photoofyarn|photoofmyyarn|fromaphoto|registeryarn/i],'Take a photo on the Yarn tab and I\'ll find the balls of yarn and add them. If something\'s off, draw around the yarn with your finger.',['coTab','Go to Yarn tab','yarn']],
 ['I want to count sleeves or fronts separately',[/(?:부위|소매|앞판|뒤판|따로세)|sleeve|frontpiece|backpiece|separately|parts|bodypart/i],'Open a project and you can split it into parts. Each part keeps its own row count.',['coTab','Go to Projects','work']],
 ['Can I restore a deleted project?',[/(?:지운|삭제|되살|실수로|복구)|deleted|delete|restore|recover|undelete|byaccident|accidentally/i],'You can restore a project within 30 days of deleting it. Look under Deleted projects at the bottom of the Projects tab.',['coTab','Go to Projects','work']],
 ['How do I keep my records safe?',[/(?:계정|로그인|비밀번호|백업|날아|날라|기록.*(저장|지키)|폰.*바꾸)|account|login|password|backup|losemyrecords|losemydata|savemyrecords|recordssafe|newphone|changephone/i],'Make an account and your records come back even on a new phone. Be sure to write down the recovery code in case you forget your password.',['set','Open Account and settings']],
 ['Are there widgets?',[/(?:위젯|홈화면|아이폰|갤럭시|안드로이드|설치)|widget|homescreen|iphone|galaxy|android|install/i],'On Android, the test version of the app has widgets. There\'s no widget for iPhone yet, but you can add Knitwood to your home screen and use it like an app.',['set','Open settings']],
 ['I want to change the sounds',[/(?:소리|음악|시끄|볼륨|조용)|sounds|thesound|music|noisy|tooloud|volume|quiet|mute/i],'You can turn music, background sounds, and needle sounds on and off separately.',['snd','Open sounds']],
 ['I\'m stuck on a row',[/(?:막혔|막혀|막힌|안돼|안되|모르겠)|stuck|can'?t|cannot|don'?t (get|know|understand)|confus/i],'Every lesson in Coco\'s Class has answers for when you\'re stuck. You can also see what worked for people who knitted it before you.',['edu','Open Coco\'s Class']],
 [
  'I dropped a stitch',
  [/(?:코(가|를)?.{0,3}(빠|떨어|놓쳤|놓친)|빠진코|빠뜨)|droppedastitch|dropastitch|droppedstitch|dropped|felloff|slippedoff|missedastitch/i],
  'Don\'t pull. First, secure the dropped stitch with a safety pin or marker. With the right side facing you, insert a crochet hook into the dropped stitch from front to back, catch the horizontal strand just above it, and pull it through. Work up one row at a time, then place the stitch on your left needle.'
 ],
 [
  'How to decrease',
  [/(?:줄이|줄임|줄여|모아뜨|k2tog|ssk|코줄)|decrease|decreasing|k2tog|ssk|fewerstitches/i],
  'With needles, insert the right needle into two stitches together and knit them as one. That takes away one stitch and leans right. To lean left, slip two stitches one at a time as if to knit, then knit them together through the back loops. In crochet, pull up a loop in each of two stitches, then pull through all the loops at once.'
 ],
 [
  'How to increase',
  [/(?:늘리(기|는|려)|늘림|코를늘|kfb|m1)|increase|increasing|kfb|makeone|m1l|m1r|addastitch|addstitches/i],
  'Knit into the front of a stitch, and before slipping it off, knit into its back loop too. That adds one stitch. You can also make a yarn over, but it leaves a hole, so it\'s mostly used for lace. In crochet, just work twice into the same stitch.'
 ],
 [
  'I keep getting extra stitches',
  [/(?:코(가|수가)?.{0,4}(자꾸|왜|저절로).{0,4}늘|코수.{0,4}(안맞|달라|틀려)|코가많아)|extrastitch|toomanystitches|stitchcount|wrongnumberofstitches|gainingstitches/i],
  'If you knit with the yarn sitting in front of the needle, you\'ll make an extra stitch. Pulling the yarn up and over the needle at the first stitch of a row can also make one stitch look like two. Count your stitches at the end of each row to catch it early.'
 ],
 [
  'I made a mistake, how do I undo it?',
  [/(?:풀(어|기|고|려)|푸르시오|잘못(떴|뜬)|틀렸|되돌)|mistake|frogging|frogit|unravel|ripout|undo|tink|messedup|wentwrong/i],
  'If it\'s just a few stitches back, put the left needle into the stitch below and undo one stitch at a time. For several rows, first run a thin needle or a strand of yarn through the stitches of the row you want to keep, then pull out the rest safely. Undoing is part of knitting too.'
 ],
 ['Knit and purl',[/(?:겉뜨기|안뜨기|겉면|안면|메리야스)|knitandpurl|knitstitch|purl|rightside|wrongside|stockinette/i],'For a knit stitch, hold the yarn in back and insert the needle from front to back. For a purl stitch, hold the yarn in front and insert the needle from back to front. They\'re the front and back of the same stitch.'],
 [
  'What size needles should I use?',
  [/(?:바늘.{0,8}(mm|미리|밀리|몇|굵기|호수|크기|추천)|몇(mm|미리|밀리|호))|needlesize|sizeneedle|whatsize|whichsize|whichneedle|hooksize|howmanymm/i],
  'The size on the yarn label is the best guide. If there\'s no label, start with 2.5–3.5mm for thin yarn, 4–5mm for medium, and 6–8mm for thick. If the fabric feels stiff, go up a size. If it\'s loose, go down.'
 ],
 [
  'How do I measure gauge?',
  [/(?:게이지|10cm|스와치|시험뜨)|gauge|10cm|swatch|testknit/i],
  'With the same needles as your project, knit a swatch about 15cm square, then count the stitches and rows in the middle 10cm. If you\'ll be washing the finished piece, wash and dry the swatch before measuring. If you have more stitches than the pattern, use thicker needles. If you have fewer, use thinner ones.'
 ],
 ['How many stitches for a scarf?',[/(?:몇코|코수|시작코|코잡기|코.{0,3}몇개)|howmanystitches|caston|castingon|startingstitches|stitchesforascarf/i],'Multiply your gauge by the width. With 20 stitches per 10cm and a 20cm width, that\'s 40 stitches. If your stitch pattern repeats, add or take away a few to match the repeat.'],
 ['My edges are curling',[/(?:말려|말리(는|고)|돌돌|가장자리)|curling|curls|curlup|edges|rolling/i],'Stockinette, where only knit stitches show on the front, curls by nature. Working a few edge stitches in garter or ribbing helps. Wetting the finished piece and drying it flat helps too, but it won\'t lie perfectly flat.'],
 ['My bind-off is too tight',[/(?:코막음|마무리(가|는|를)?|쪼여|덮어씌)|bind-off|bindoff|bindingoff|castoff|castingoff|tootight|finishing/i],'Bind off with needles one or two sizes larger and it\'ll be much softer. Knit two stitches, then lift the first one over the second, and repeat. At the end, cut the yarn and pull it through the last loop.'],
 [
  'How do I join new yarn?',
  [/(?:실(을|이)?.{0,4}(잇|이어|끝났|모자라|바꾸|연결)|새실.*|새볼.*)|newyarn|newball|joinyarn|joiningyarn|joinnew|ranoutofyarn|runoutofyarn|changeyarn|switchyarn/i],
  'Change at the start of a row if you can. Leave a tail of about 10–15cm on both yarns and simply start knitting with the new one. Weave the tails into the back with a yarn needle later.'
 ],
 ['How do I deal with yarn ends?',[/(?:실끝|꼬리|돗바늘|숨기|실정리)|yarnends|yarntail|tails|looseends|weavein|weavingin|tapestryneedle|yarnneedle/i],'Thread the end onto a yarn needle and follow the stitches on the back for about 5cm, then turn and go back the other way. Give it a gentle stretch, then trim it close.'],
 [
  'How much yarn do I need?',
  [/(?:(실|몇).{0,6}(얼마나|몇볼|몇뭉|필요)|몇볼|몇그램)|howmuchyarn|howmanyballs|howmanyskeins|howmanygrams|enoughyarn|yarndoineed/i],
  'Matching the length (in meters) given in the pattern is most accurate. An adult scarf in medium yarn often takes around 150–250g. Getting one extra ball with the same lot number will give you peace of mind.'
 ],
 ['What is a lot number?',[/(?:lot|로트|번호가)|lotnumber|dyelot|numberonthelabel/i],'It\'s a number shared by yarn dyed in the same batch. With different numbers, even the same color name can look slightly different. You can note it in Edit yarn.'],
 ['How do I wash it?',[/(?:세탁|빨(아|래|면)|드라이|말릴)|wash|laundry|dryclean|drying|detergent/i],'Check the label first. For wool, press gently in cold water with a mild detergent, and roll it in a towel to take out the water instead of wringing it. It\'ll stretch on a hanger, so dry it flat.'],
 [
  'Pattern abbreviations are hard',
  [/(?:도안|약자|기호|영문|서술)|abbreviation|readapattern|readpattern|readingpattern|patterns|symbols|chartsymbol|whatdoesthepattern/i],
  'For needles, K is knit, P is purl, YO is yarn over, and K2tog is knit two together. In US crochet terms, ch is chain, sc is single crochet, hdc is half double crochet, and dc is double crochet. UK patterns use the same letters for different stitches, so check the front of the pattern first.'
 ],
 ['What should I make first?',[/(?:초보|입문|첫작품|뭐(를|뜰|뜨)|뭘뜨|추천)|beginner|firstproject|makefirst|knitfirst|startwith|recommend|whatshouldi|newtoknitting/i],'A scarf or a square coaster is great, since there\'s no increasing or decreasing. Smooth, medium yarn in a light color makes your stitches easy to see. Fuzzy yarn is hard to undo, so save it for later.'],
 ['Needles or crochet, what\'s the difference?',[/(?:대바늘|코바늘)|needlesor|knittingneedle|crochethook|knittingorcrochet|crochetorknitting|differencebetween/i],'With needles you hold many stitches at once, so the fabric is thin and stretchy. It\'s often used for clothes. With a crochet hook you work one stitch at a time, so the fabric is thicker, and if it comes undone it\'s quick to pick up again. It\'s often used for toys and bags.'],
 ['My wrist hurts',[/(?:손목|아파|어깨|저려|통증)|wrist|hurts|shoulder|numb|painful|handpain|sore|aching/i],'Let\'s stop here and rest for today. Loosen up your hands every 30 minutes, and try not to grip the yarn tightly. If it still hurts or feels numb after a few days of rest, it\'s a good idea to see a doctor.',['set','Turn on break reminders']],
 ['Who is Coco?',[/(?:코코|너(는|가)?누구|누구(야|세요|예요)|ai|에이아이|사람이)|whoiscoco|who'scoco|whoareyou|areyouhuman|areyouai|areyouanai|areyouarobot|chatbot|arealperson/i],'I\'m the ball of yarn who rolls around Knitwood showing people the way. I\'m not a person, and I can only give answers prepared ahead of time. What you type here isn\'t sent anywhere.'],
 ['Thank you',[/(?:고마|감사|땡큐|최고|귀여)|thankyou|thanks|you'rethebest|yourethebest|socute|youarecute/i],'Hehe, thank you too. Shall we go knit one more row?'],
 ['How do I change my name?',[/(?:이름|별명|닉네임)|name|nickname/i],'You can change it once, at the top of Settings. You can\'t pick a name someone else is using.'],
 ['How do I set an alarm?',[/(?:알람|시계|깨워|타이머)|alarm|clock|wakeme|timer|remind/i],'Tap the wall clock on the Knit screen. It can ring in a few minutes or at a time you pick.',['alSheet','Set alarm']],
 ['Hello!',[/(?:안녕|하이|hello|ㅎㅇ)|hello|hithere|heythere|hicoco|heycoco|goodmorning|goodevening/i],'Hello! What are you making today?']
];
const COT=['Show me around the village','How do I learn crochet?','I\'m stuck on a row','I dropped a stitch','What size needles should I use?','How to decrease','Where is the campfire circle?','What is a knit-along?'];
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
 sheet(`<div class="coh">${coS()}<span><h2>Coco</h2><small>The yarn ball who shows you around Knitwood</small></span></div><div class="col" role="log" aria-live="polite">${nbL().map(w=>({t:`${w.n} moved into our forest. Shall we go and say hello?`,b:['nbGo',`Visit ${esc(w.n)}`,w.i]})).map(coRow).join('')}${(CO.log.length?CO.log:[{t:'Ask me anything, about knitting or using Knitwood.'}]).map(coRow).join('')}</div><div class="pick cop">${coMore()}</div><form class="cf cof" data-co="1"><input name="q" maxlength="60" autocomplete="off" placeholder="Ask Coco" aria-label="Ask Coco"><button class="btn main">Ask</button></form><button type="button" class="lkp" data-a="coHide">${coOn()?'Let Coco rest':'Call Coco back'}</button>`);
 if(CO.log.length)coEndS()
}
function coEndS(){const a=[...document.querySelectorAll('.col .coq')].at(-1);if(a)a.scrollIntoView({block:'start',behavior:calm.matches?'auto':'smooth'})}
function coAsk(s){
 s=s.trim();
 if(!s)return;
 const e=coFind(s);
 CO.log.push({me:1,t:s},e?{t:e[2],b:e[3]}:{t:'Hmm, I don\'t know that one yet. Try asking again in fewer words, or pick one below.'});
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
  if(!coOn()){coEnd();CO.on=0;toast('Coco went off to rest. You can call Coco back with the button at the top right')}else{CO.on=0;coPut();coSay('I\'m back!')}
 }
});
