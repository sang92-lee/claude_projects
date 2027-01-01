/* ---------- 모임터: 같이 모여 앉아 뜨는 곳. 곳마다 소리와 분위기가 다르다 ---------- */
const CAMPS=[
 {n:'Campfire circle',m:'Crackling firewood',s:'fire',sky:['#2B2752','#6E4A78'],hill:'#3D3A5E',gr:'#5A6A50',mat:'#B98463',dark:1},
 {n:'Blossom shade',m:'Birdsong and petals',s:'birds',sky:['#BFE0EC','#FBE3E6'],hill:'#C9DFB0',gr:'#CFE0A8',mat:'#F7C6D0'},
 {n:'Parasol shade',m:'Ocean waves',s:'lake',sky:['#F2A98C','#FBE0B4'],hill:'#B98A86',gr:'#E3CF9C',mat:'#F3BFA4'},
 {n:'Snowy yard',m:'Soft, cozy wind',s:'snow',sky:['#8FA6C6','#DCE6EF'],hill:'#C3D2E0',gr:'#F1F5F9',mat:'#E58A7A'},
 {n:'Rainy eaves',m:'Rain',s:'rain',sky:['#6F8396','#A9B8BA'],hill:'#7C9484',gr:'#8FA684',mat:'#C99368'},
 {n:'Starry hill',m:'Crickets and stars',s:'night',sky:['#15173C','#46407E'],hill:'#2A2C58',gr:'#3B5570',mat:'#8F82C4',dark:1},
 {n:'Tangerine deck',m:'Crackling brazier',s:'fire',mat:FOREST.mat[0]},
 {n:'Sheep meadow',m:'Breeze and sheep bells',s:'bell',mat:FOREST.mat[1]}
];
const campNow=()=>T.camp!=null?CAMPS[T.camp].s:T.amb,EMO=['Hello','So pretty','You\'ve got this','I\'m sleepy','All done'];
// 곳마다 다른 소리를 직접 만든다: 물결, 풀벌레, 새
function placeS(c,v){
 const sr=c.sampleRate,L=sr*26,f=sr*2,a=new Float32Array(L+f),b=c.createBuffer(1,L,sr),y=b.getChannelData(0),W=2*Math.PI;
 let l=0,q=0;
 for(let i=0;i<L+f;i++){
  const w=Math.random()*2-1,t=i/sr;
  l=(l+.02*w)/1.02;
  q+=(w-q)*.18;
  if(v=='lake'){const s=(p,o)=>Math.max(0,Math.sin(W*(t/p+o)))**2.2;a[i]=l*.5+q*(.04+.34*s(6.5,0)+.22*s(8.7,.4))}else a[i]=v=='bell'?l*(.42+.2*Math.sin(W*t/11)+.1*Math.sin(W*t/4.3+1))+q*(.008+.006*Math.sin(W*t/7.1)):l*(v=='night'?.35:.5)
 }
 const ring=(at,len,fn)=>{const o=at*sr|0;for(let i=0;i<len*sr&&o+i<L;i++)a[o+i]+=fn(i/sr)};
 if(v=='night')for(const[hz,p,g]of[[3900,1.15,.03],[4350,1.7,.02],[3350,2.6,.018]])for(let s=Math.random();s<25;s+=p*(.85+Math.random()*.4))for(let j=0;j<3;j++)ring(s+j*.075,.055,t=>Math.sin(W*hz*t)*Math.sin(Math.PI*t/.055)**2*g);
 // 양마다 방울 소리가 다르다. 고개를 들고 내릴 때처럼 두세 번 고르지 않게
 if(v=='bell')for(let s=.6;s<24;s+=1.8+Math.random()*3.6){const hz=[655,790,905,1040][Math.random()*4|0],n=1+(Math.random()*3|0),g=.016+Math.random()*.026;for(let j=0,o=0;j<n;j++,o+=.16+Math.random()*.22)ring(s+o,.8,t=>(Math.sin(W*hz*t)*Math.exp(-t*7)+.55*Math.sin(W*hz*1.51*t)*Math.exp(-t*10)+.3*Math.sin(W*hz*2.47*t)*Math.exp(-t*17))*Math.min(1,t/.004)*g*(j?.7:1))}
 if(v=='birds')for(let s=.8;s<24;s+=1.6+Math.random()*3.4){
  const hz=2300+Math.random()*1500,n=2+(Math.random()*4|0),g=.022+Math.random()*.03;
  for(let j=0;j<n;j++){
   const d=.07+Math.random()*.06,up=Math.random()<.5?900:-700;
   let p=0;
   ring(s+j*.14,d,t=>{p+=W*(hz+up*t/d+120*Math.sin(t*180))/sr;return Math.sin(p)*Math.sin(Math.PI*t/d)**1.5*g})
  }
 }
 for(let i=0;i<L;i++)y[i]=a[i];
 for(let i=0;i<f;i++){const k=i/f*Math.PI/2;y[i]=a[i]*Math.sin(k)+a[L+i]*Math.cos(k)}
 return b
}
/* 앉기, 같이 있는 사람 */
let campT=0,campB=0,campA=null;
async function campPing(e){
 if(T.camp==null||!S.town)return;
 if(campB){campA=[e];return}campB=1;
 campT=Date.now();
 const r=T.camp;
 try{
  const p=cur(),
  d=await api('camp',{
   r,
   on:S.timer?1:0,
   tm:S.timer?Math.floor(running()):0,
   k:p?.kind||'',
   y:pcol(p),
   h:/코바늘|crochet|かぎ針/i.test(p?.needle||'')?1:0,
   ...(e!=null?{e}:{})
  });
  if(T.camp===r){
   T.pp=d.l;
   T.pg=d.g;
   fireSet(d.f,d.l);
   const q=$('.tw1 small');
   if(q)q.innerHTML=`<i></i>${d.l.length+1} here`;
   for(const h of d.l)h.t0=Date.now()-(h.tm||0)*1e3;
   T.cerr=0
  }
 }catch(x){if(x.message=='join'){S.town=null;save();campOut();oops(x)}else if(!T.cerr){T.cerr=1;oops(x)}}finally{campB=0;const a=campA;campA=null;if(T.camp==null&&S.town)api('camp',{r:-1}).catch(()=>{});else if(a)campPing(...a)}
}
setInterval(()=>{if(!document.hidden&&T.camp!=null&&Date.now()-campT>24000)campPing()},3000);
// 마을을 걷는 동안: 누가 앉아 있는지 보이고, 가까이 갈수록 소리가 커지고, 자리에 들어서면 그대로 앉는다
// 누가 앉거나 일어나면 서버가 바로 알려 준다(live.js 의 d.c). 그 알림을 받을 수 있는 동안(같은 연결이 이어지고, 내 자리를 알렸고, 뜨숲 탭을 안 떠남: campsLv)에는
// 가만히 지켜볼 때 묻는 것(lazy)을 줄인다: 5초마다 살피는 타이머(lazy 1)는 쉬고(150초가 지나야 묻는다), 그 대신 연결 확인 박자(lazy 2, live.js 의 lvTick, 45초)에 맞춰 묻는다.
// 박자마다 묻는 까닭: 자리가 시간이 지나 비워지는 것(앱을 내려놓은 사람은 70초 뒤, 코코 주민은 시각에 맞춰)은 서버가 알려 주지 않는다. 박자 때는 통신 칩이 이미 깨어 있어 더 깨우지 않는다.
// 알림을 못 받는 때와, 사람이 보러 온 때(뜨숲 탭에 들어옴·뜨친 창·서버 알림: lazy 없음)는 예전처럼 20초가 지났으면 묻는다.
// 알림을 못 받는 때에는 연결이 소리 없이 죽은 때도 든다: 연결 확인(ping, LV.pg)을 보내고 8초 넘게 아무것도 안 왔으면(LV.po: 마지막으로 무엇이든 받은 때) 열려 있어도 믿지 않는다
const campsLv=w=>!!w&&w.readyState==1&&LV.ok&&LV.sy>0&&!(LV.pg>(LV.po||0)&&Date.now()-LV.pg>8000);
async function campsGet(lazy){
 const w=LV.ws,a=Date.now()-T.campsT,lv=campsLv(w);
 // 박자에 맞춰 묻는 것(lazy 2)은 5초만 지났으면 묻는다: 박자를 건너뛰면 다음 박자(45초 뒤)까지 조용히 나간 사람이 앉아 보인다
 if(T.campsB||(lazy==1&&T.campsW===w&&lv?a<150000:a<(lazy==2?5000:20000)))return;
 T.campsB=1;
 T.campsT=Date.now();
 try{const q=await api('camps');for(const l of q.l)for(const h of l)h.t0=Date.now()-(h.tm||0)*1e3;T.camps=q;T.campsW=lv&&LV.ws===w&&campsLv(w)?w:null}catch(e){T.campsW=null}finally{T.campsB=0}
}
setInterval(()=>{if(typeof tab!='undefined'&&tab=='town'&&T.camp==null&&!document.hidden&&!$('#sheet').open)campsGet(1)},5000);
function campNear(q,m){
 const a=q&&q[0]<230?Math.min(1,(230-q[0])/140):0,s=a>0?CAMPS[q[1]].s:null;
 if(s!=T.amb){T.amb=s;T.amp=a;sound()}else if(s&&Math.abs(a-T.amp)>.04){T.amp=a;ambVol()}if(!q)return;
 if(q[0]>118)T.arm=1;
 else if(T.arm&&q[0]<78){if(S.town)campIn(q[1],q[2]);else{T.arm=0;toast('Move in and you can sit here with us')}}
}
const ambVol=()=>{const p=play.amb;if(p)p.g.gain.setTargetAtTime((p.v0||.5)*(T.camp==null&&T.amb?T.amp**1.6:1),ac().currentTime,.25)};
function campIn(i,d){
 i=+i;
 if(S.town)fireNew();
 if(!S.town){joinSheet();return toast('Once you have a home, you can sit in a circle')}
 close();
 hap('sit');
 d||=landAt(i+1);
 T.back=d;
 T.amb=CAMPS[i].s;
 T.amp=1;
 T.mc=i;
 T.me={x:d.x,y:d.y+70,walk:0};
 T.camp=i;
 LV.sy=0;
 T.pp=T.camps.l[i]||[];
 T.eb=null;
 T.hold=T.joy?1:0;
 T.joy=null;
 {const q=$('.twj i');if(q)q.style.transform=''}
 T.path=[];
 T.then=null;
 T.follow=1;
 T.vx=T.vy=0;
 tab='town';
 nav();
 campUI();
 sound();
 ambVol();
 campPing()
}
function campOut(){
 if(T.camp==null)return;
 const r=T.camp;
 T.camp=null;
 T.pp=[];
 T.campsT=0;
 T.arm=0;
 T.follow=1;
 if(S.town)api('camp',{r:-1}).catch(()=>{});
 sound();
 if(tab=='town'&&$('.town'))campOff();
 nav()
}
// 앉으면 화면은 그대로, 단추만 바뀐다. 걷기 동그라미를 밀면 일어난다
const campBits=(top,gear,bot)=>{const b=$('.town');for(const[q,s]of[['.tw1',top],['.gear',gear],['.twb',bot]]){const e=b.querySelector(q);if(e)e.outerHTML=s}};
let tBits=null;
function campUI(){
 const C=CAMPS[T.camp],p=cur(),on=!!S.timer,b=$('.town');
 if(!b)return townTab();
 if(!b.querySelector('.cbar'))tBits=['.tw1','.gear','.twb'].map(q=>b.querySelector(q).outerHTML);
 b.classList.add('sit');
 campBits(`<div class="tw1"><b>${C.n}</b><small><i></i>${(T.pp?.length||0)+1} around the fire</small></div>`,`<button class="gear" data-a="cMute" aria-label="Turn circle sound ${S.opt.cq?'On':'Off'}"><svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10z"/>${S.opt.cq?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 9q3 3 0 6M19.500 6.500q5 5.500 0 11"/>'}</svg></button>`,
 `<div class="twb cbar">${p?`<button class="tg${on?' on':''}" data-a="timer" aria-label="${on?'Rest':'Start knitting'}">${ic(on?'stop':'play')}${on?`<span class="tm">${clock(running())}</span>`:'Start'}</button><button class="rw" data-a="pickP"><small>${esc(p.name)}</small><b>${Math.round(p.rows*10)/10}${(Math.round(p.rows*10)/10)==1&&U(p)!='cm'?' row':U(p)}</b></button><button class="pm" data-a="cDec" aria-label="Remove one">${ic('minus')}</button><button class="pm pl1" data-a="cRow" aria-label="Add one">${ic('plus')}</button>`:'<button class="btn main" data-a="editP" style="flex:1">Pick a project to knit</button>'}</div>`);
 b.querySelector('.cside')?.remove();
 b.insertAdjacentHTML('beforeend',`<div class="cside"><div class="emo" ${T.emo?'':'hidden'}>${EMO.map((e,i)=>`<button data-a="cEmo" data-id="${i}">${e}</button>`).join('')}</div><button class="rb" data-a="tkOpen" aria-label="Talk">${ic('talk')}<i class="dot tkn" ${TK.nw?'':'hidden'}></i></button><button class="rb" data-a="cSay" aria-label="Say something" aria-expanded="${!!T.emo}">${ic('smile')}</button><button class="rb" data-a="cOut" aria-label="Stand up">${ic('up')}</button></div>`);
 const e=$('.twe');
 if(e){e.hidden=true;e.dataset.k=''}
}
function campOff(){
 const b=$('.town');
 b.classList.remove('sit');
 b.querySelector('.cside')?.remove();
 if(tBits)campBits(...tBits);
 tBits=null;
 T.f=0;
 T.emo=0;
 if(T.gift!=null)twDot(T.gift);
 palN(T.rq)
}
const teaS='<path d="M-20-8Q-22-30 0-30T20-8Q20 2 0 2T-20-8Z" fill="#8FBAD6" stroke="#4D7594" stroke-width="3"/><path d="M19-18Q32-24 34-30M-20-20Q-34-20-30-8Q-26-2-19-6" fill="none" stroke="#4D7594" stroke-width="5"/><path d="M-13-29Q0-38 13-29" fill="#8FBAD6" stroke="#4D7594" stroke-width="3"/><circle cy="-36" r="4" fill="#4D7594"/><path d="M34-4H52V6Q52 12 43 12T34 6Z" fill="#FFF6E6" stroke="#8A5F78" stroke-width="2.6"/><path d="M-52 0H-34V8Q-34 14-43 14T-52 8Z" fill="#FFF6E6" stroke="#8A5F78" stroke-width="2.6"/>',
lampS='<path d="M-16-6H16L12-38H-12Z" fill="#FFE08A" stroke="#5A3650" stroke-width="3"/><path d="M-20-6H20V3H-20ZM-14-38L0-50L14-38Z" fill="#8A5A34" stroke="#5A3650" stroke-width="3"/><path d="M0-14q-7-6 0-15q7 9 0 15Z" fill="#F2914A"/>';
const tags=[],KN={scarf:'Scarf',hat:'Hat',mitten:'Mittens',sock:'Socks',sweater:'Sweater',vest:'Vest',bag:'Bag',blanket:'Blanket',shawl:'Shawl',toy:'Toy',coaster:'Coaster'};
// 이름표: 이름, 뜨는 중이면 초록 점과 시간
function tagDraw(x,k){
 for(const[h,X,Y,me]of tags){
  const on=h.on,
  s=me?S.timer?running():0:on&&h.t0?(Date.now()-h.t0)/1e3:0,
  sub=(/^cocofolk/.test(h.i||h.id||'')&&typeof FKN=='string'?FKN+' ':'')+(on?clock(s):'On a break'),
  F='"Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif',
  f1=`700 ${11.5*k}px ${F}`,
  f2=`600 ${10*k}px ${F}`;
  x.font=f1;
  const n=h.n+'',a=x.measureText(n).width;
  x.font=f2;
  const b=x.measureText(sub).width+9*k,w=Math.max(a,b)+18*k,H=31*k,L=X*k-w/2,U=(Y-5)*k;
  x.fillStyle='#3a203322';
  x.beginPath();
  x.roundRect(L,U+1.500*k,w,H,10*k);
  x.fill();
  x.fillStyle=me?'#C24D6B':'#FFFFFF';
  x.beginPath();
  x.roundRect(L,U,w,H,10*k);
  x.fill();
  x.textBaseline='middle';
  x.textAlign='center';
  x.font=f1;
  x.fillStyle=me?'#fff':'#3B2A36';
  x.fillText(n,X*k,U+11*k);
  x.font=f2;
  x.fillStyle=me?'#FFE3EA':on?'#5B4A56':'#7F6874';
  x.fillText(sub,X*k+4.500*k,U+22.500*k);
  x.fillStyle=on?'#4CB071':me?'#E8A9B9':'#C9B8C0';
  x.beginPath();
  x.arc(X*k-b/2+2.500*k,U+22*k,2.800*k,0,7);
  x.fill()
 }
 tags.length=0
}
const SEAT=[[-58,-62],[58,-62],[-138,-34],[138,-34],[-86,58],[86,58]],BACKZ=[0,1.15,1.05,.82,1.1,1.05,...FOREST.z];
// 숲길 옆에 펼쳐진 자리. 뒤에 큰 나무나 연못, 가운데 불이나 주전자, 둘레에 앉은 사람들
const cpSt={};
function cpSeat(ci,l,now){
 const M=cpSt[ci]||=new Map(),K=h=>h.id||h.i||h.n;
 for(const h of l){const q=M.get(K(h));if(q)q.t=now}
 for(const h of l)if(!M.has(K(h))){
  let s=0;
  for(;s<6;s++)if(![...M.values()].some(q=>q.s==s))break;
  if(s>5){const o=[...M].filter(q=>q[1].t<now).sort((a,b)=>a[1].t-b[1].t)[0];if(!o)break;s=o[1].s;M.delete(o[0])}
  M.set(K(h),{s,t:now})
 }
 for(const[k,q]of M)if(now-q.t>3e4)M.delete(k);
 return l.map((h,i)=>M.get(K(h))?.s??i)
}
function campLay(x,ci,d,f,{I,lab,img,t,now}){
 const C=CAMPS[ci],
 here=T.camp===ci&&T.back===d,
 l0=T.camp===ci?T.pp||[]:T.camps.l[ci]||[],
 gone=h=>{const i=h.id||h.i;return LV.m.has(i)||i===S.town?.id},
 l=l0.filter(h=>!gone(h)).slice(0,6),
 nn=T.camp===ci?l.length+1:Math.max(l.length,(T.camps.n[ci]||0)-l0.filter(gone).length),
 cx=d.x,
 cy=d.y;
 I.push([
  -1e9+cy,
  ()=>{
   const M=hwMap().mat,c=C.mat,l=mix(c,'#ffffff',.5);
   x.save();
   x.translate(cx,cy);
   x.fillStyle=l;
   x.fill(M.o);
   x.fillStyle=mix(c,'#4a3040',.18);
   x.fill(M.s);
   x.fillStyle=c;
   x.fill(M.t);
   crPut(x,M.i,{I:mix(l,DINK,.6)});
   x.strokeStyle=l;
   x.lineWidth=4;
   x.stroke(M.st);
   crPut(x,M.n,{N:mix(c,'#ffffff',.3)});
   x.restore()
  }
 ]);
 if(ci)I.push([cy-100,()=>img(art('bk'+ci,()=>`<svg viewBox="-86 -114 172 126">${LAND[ci]()}</svg>`,172,126),cx,cy-100,-86,-114,172,126,BACKZ[ci])]);
 I.push([
  cy,
  ()=>{
   const fl=ci?1:1+Math.sin(t*9)*.03+Math.sin(t*14.3)*.03;
   if(here)fireFx(x,cx,cy,t,now,lab);
   x.save();
   x.translate(cx,cy);
   x.scale(1,fl);
   img(art('ce'+ci,()=>`<svg viewBox="-86 -114 172 134">${ci==0?LAND[0]():ci>5?FOREST.mid[ci-6]():ci>3?lampS:teaS}</svg>`,172,134),0,0,-86,-114,172,134,(ci?.62:.95)*(here?fireZ(now):1));
   x.restore();
   if(here)fireSp(x,cx,cy,now)
  }
 ]);
 const Z=.6,
 who=(h,X,Y,me,s)=>{
  const ph=s*1.7,sd=X<cx||me?-1:1,tn=Math.abs(X-cx)>12&&sdTurn(h.k,cx-X);/* 옆모습 아이는 불 쪽을 본다 */
  I.push([
   Y,
   ()=>{
    const cu=['#F3B7B0','#BFD8C2','#F6D58E','#C9BCE4','#A9CCE3','#F0A98C','#E9C9A6'][s%7];
    // 방석
    x.fillStyle='#3a203326';
    x.beginPath();
    x.ellipse(X,Y+5,37,12,0,0,7);
    x.fill();
    const U=hwMap().cu[s%3];
    x.save();
    x.translate(X,Y+3);
    x.fillStyle=mix(cu,'#4a3040',.25);
    x.fill(U.b);
    x.translate(0,-3);
    x.fillStyle=cu;
    x.fill(U.b);
    crPut(x,U.i,{I:mix(cu,DINK,.6)});
    x.strokeStyle='#ffffff88';
    x.lineWidth=1.4;
    x.stroke(U.s);
    x.restore();
    const a=art('p6'+h.k+h.c+h.cl+h.ac+h.y+h.hk+(me?1:0),()=>sheet6(h.k,h.c,{cloth:h.cl,acc:ACCS[h.ac]?h.ac:'',yarn:h.y,len:16,knit:true,hook:!!h.hk,sz:me?S.me.sz:{}}),BOX[2]*6*Z,BOX[3]*Z);
    if(!a)return;
    // 뜨는 박자: 손이 오가고, 고개가 까딱하고, 가끔 멈춰서 들여다본다
    const bt=t*(2+s%3*.3)+ph,
    gc=((t+ph*3)%14+14)%14,
    gk=!h.on?'':gc<5.2||gc>=6.6&&gc<11.2?'k':gc<6.6?'tug':gc<12.8?'cnt':'look',
    gu=gk=='tug'?(gc-5.2)/1.4:gk=='cnt'?(gc-11.2)/1.6:gk=='look'?(gc-12.8)/1.2:0,
    ge=Math.sin(Math.min(1,Math.max(0,gu))*Math.PI),
    go=gk=='k',
    b=a.width/6,
    nz=me?napMe():napOf(s,true),
    // 원화 아이의 바늘 자리. 실뭉치는 뜨개가 있는 쪽에, 가운데서 뜨면 실이 걸린 오른 바늘 쪽에 둔다
    kt=dPic(h.k)?.kit,
    m1=tn?-1:1,
    kc=kt?(kt.lp[0]+kt.lp[2])/2*m1*Z:0,
    ys=kt?Math.abs(kc)>8?Math.sign(kc):m1:sd,
    fr=napFr(nz,t,ph,(t*.29+ph*.37)%1<.045?2:go?Math.floor(bt)%2:gk=='tug'&&ge>.25?(kt||sd>0?5:4):gk=='look'&&ge>.3?3:0),
    nod=go?Math.sin(bt*Math.PI)*.8:gk=='look'?0:gk=='cnt'?Math.abs(Math.sin(gu*Math.PI*4))*2.8*Math.min(1,ge*3):0,
    lean=nz?0:gk=='tug'?-ys*ge*.085:gk=='look'?ys*ge*.05:0,
    br=1+Math.sin(t*1.5+ph)*.008,
    hop=me&&T.bump&&now-T.bump<360?Math.sin((now-T.bump)/360*Math.PI)*9:0,
    m0=kt&&x.getTransform();
    x.save();
    x.translate(X,Y-2-hop-(here?fireHop(now,s):0));
    x.rotate(Math.sin(t*.8+ph)*.012+lean);
    x.scale(tn?-1:1,br);
    napPose(x,nz,t,ph);
    x.drawImage(a,b*fr,0,b,a.height,BOX[0]*Z,BOX[1]*Z+nod,BOX[2]*Z,BOX[3]*Z);
    const mt=kt&&m0.invertSelf().multiplySelf(x.getTransform());
    x.restore();
    napFx(x,nz,X+10,Y-68,t,ph,1.1);
    // 실뭉치에서 손까지 이어진 실. 한 번 당길 때마다 실뭉치가 구른다
    const pull=go?Math.max(0,Math.sin(bt*Math.PI/2))**6:gk=='tug'?Math.abs(Math.sin(gu*Math.PI*2))*ge*1.7:0,
    bx=X+ys*Math.max(31,Math.abs(kc)+10)+pull*ys*-2,
    by=Y+3-pull*2,
    tg=gk=='tug'&&ge>.25&&!nz;
    let hx=X+sd*(tg?30:9)*Z,hy=Y-(tg?38:34)*Z,wx=0,wy=0;
    if(kt){
     const e=kitEnd(kt,h.hk,['L','R','b','U','TL','TR'][fr]),at=(u,v)=>[mt.a*u*Z+mt.c*(v*Z+nod)+mt.e,mt.b*u*Z+mt.d*(v*Z+nod)+mt.f];
     [hx,hy]=at(e[0],e[1]);
     // 바늘을 가로질러 한 번 감는다
     if(e[2]||e[3]){const[a1,a2]=at(e[0]-e[3]*5,e[1]+e[2]*5);wx=a1-hx;wy=a2-hy;if(wy<0){wx=-wx;wy=-wy}}
    }
    for(const[c,w]of[[mix(h.y,'#3a1a28',.45),2.6],[h.y,1.5]]){
     x.strokeStyle=c;
     x.lineWidth=w;
     x.beginPath();
     x.moveTo(bx-ys*3,by-6);
     if(kt){x.quadraticCurveTo((bx+hx)/2+ys*4,Math.max(hy+9,(by+hy)/2+3)-pull*6+Math.sin(t*1.2+ph),hx+wx,hy+wy);x.lineTo(hx-wx,hy-wy)}
     else x.quadraticCurveTo(X+sd*25,Y-8-pull*9+Math.sin(t*1.2+ph),hx,hy);
     x.stroke()
    }
    x.save();
    x.translate(bx,by);
    x.rotate((go||gk=='tug'?Math.floor(bt/2)*.5+pull*.5:ph)*ys);
    yarnCv(x,yarnL(h.y,[],0,{s:1}),0,0,8.8);
    x.restore()
   }
  ]);
  if(here)FR.at.set(me?'me':h.id||h.i,[X,Y-30,h.y]);
  tags.push([h,X,Y+17,me]);
  tkSeat(me?S.town?.id:h.id||h.i,X,Y-(isD(h.k)?92:86));
  const e=me?T.eb&&now-T.eb.t<9000?T.eb.e:null:h.e;
  if(e!=null&&EMO[e]&&!TK.b.has(me?S.town?.id:h.id||h.i))lab.push([EMO[e],X,Y-(isD(h.k)?98:92)+Math.sin(t*2+s)*2,14.5,'#FFFFFF','#4B3345'])
 };
 {const Q=cpSeat(ci,l,now);l.forEach((h,i)=>{const s=Q[i];who(h,cx+SEAT[s][0],cy+SEAT[s][1],0,s+1)})}
 if(here){
  const p=cur();
  who({k:S.me.kind,c:S.me.color,cl:S.me.cloth,ac:S.me.acc,y:pcol(p),hk:/코바늘|crochet|かぎ針/i.test(p?.needle||''),on:!!knOn(),n:S.town?.n||'Me'},cx,cy+70,1,0)
 }
 if(T.camp==null)lab.push([C.n+(nn?` ${nn} here`:''),cx,cy+(l.length>4?124:112),15,'#FFE9B0'])
}
// 가까이 갈수록 그곳의 공기가 번진다: 노을, 별, 눈, 비, 꽃잎
const MOOD=['#8E86C4','#FFF1F2','#FFDDBE','#EDF2FA','#B9C6D0','#767ABF',...FOREST.mood],
// 낮에 물들이는 빛깔, 먼 곳의 세기, 가운데의 세기. 풀빛이 죽지 않는 맑은 빛깔만 쓴다(보랏빛을 통째로 덮으면 풀밭이 뿌옇게 된다). 별 언덕만 별이 보이게 가운데도 어둡다
MOODV=[['#F0BE8E',.5,0],['#FFD9E2',.5,0],['#FFD2A6',.5,0],['#D5E3F7',.6,0],['#A9C3D8',.5,0],['#767ABF',.66,.5],['#FFDDA8',.5,0],['#E2F0C8',.5,0]],
rgbs=(c,a)=>c+Math.round(Math.max(0,Math.min(1,a))*255).toString(16).padStart(2,'0');
function campMood(x,q,t,dt){
 const want=T.camp!=null?1:q&&T.amb?T.amp:0;
 if(q&&want)T.mc=T.camp??q[1];
 T.md=(T.md||0)+(want-(T.md||0))*Math.min(1,dt*3);
 const A=T.md;
 if(A<.02)return;
 const i=T.mc,k=T.u*T.d,W=T.vw,H=T.vh,R=rnd(5),X0=T.cx,Y0=T.cy,d=q?.[2],night=skyHour()==22;
 x.setTransform(k,0,0,k,0,0);
 if(!night){
  // 모임터 둘레는 원래 색 그대로 맑고, 화면 가장자리만 그곳 빛깔로 살짝 물든다
  const cx=d?d.x-X0:W/2,cy=d?d.y-Y0-14:H/2,g=x.createRadialGradient(cx,cy,170,cx,cy,620);
  g.addColorStop(0,mix('#ffffff',MOODV[i][0],A*MOODV[i][2]));
  g.addColorStop(1,mix('#ffffff',MOODV[i][0],A*MOODV[i][1]));
  x.globalCompositeOperation='multiply';
  x.fillStyle=g;
  x.fillRect(0,0,W,H);
  x.globalCompositeOperation='source-over'
 }
 const dot=(X,Y,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(X,Y,r,0,7);x.fill()};
 if(d&&(i==0||i>3&&i<7)){
  const cx=d.x-X0,
  cy=d.y-Y0-14,
  r=(i==0?330:150)*(1+(i?0:Math.sin(t*9)*.025+Math.sin(t*14.3)*.02)),
  g=x.createRadialGradient(cx,cy,4,cx,cy,r),
  c=i==0?'#FFB65A':'#FFE08A';
  g.addColorStop(0,rgbs(c,(i?.42:.46)*A));
  g.addColorStop(.4,rgbs(c,(i?.17:.2)*A));
  if(!i)g.addColorStop(.72,rgbs(c,.07*A));
  g.addColorStop(1,rgbs(c,0));
  x.fillStyle=g;
  x.fillRect(cx-r,cy-r,r*2,r*2)
 }
 if(!t)return;
 const N=[18,30,3,64,80,70,16,26][i];
 for(let s=0;s<N;s++){
  const a=R(),b=R(),v=R(),w=(z,n)=>((z%n)+n)%n;
  if(i==0){if(!d)continue;const p=(t*(.2+v*.22)+a)%1;x.globalAlpha=(1-p)*A;dot(d.x-X0+(b-.5)*34+Math.sin(t*2+s)*9,d.y-Y0-34-p*150,1.5+v,'#FFD08A')}
  else if(i==1){
   const p=(t*(.05+v*.05)+a)%1;
   x.globalAlpha=.95*A;
   x.fillStyle=s%3?'#F79DB0':'#FFE3EA';
   x.beginPath();
   x.ellipse(w(b*W+Math.sin(t+s)*26+p*70-X0*.6,W),p*H,4.6,2.7,t*1.3+s,0,7);
   x.fill()
  }
  else if(i==2){
   const p=(t*(.025+v*.012)+a)%1,X=p*(W+120)-60,Y=60+b*H*.3+Math.sin(t*.8+s)*12,z=8+v*4,u=Math.sin(t*3+s*2)*3;
   x.globalAlpha=.9*A;
   for(const[c,w]of[['#7A6A78',5],['#ffffff',2.6]]){
    x.strokeStyle=c;
    x.lineWidth=w;
    x.beginPath();
    x.moveTo(X-z,Y-u);
    x.quadraticCurveTo(X-z*.45,Y-6,X,Y);
    x.quadraticCurveTo(X+z*.45,Y-6,X+z,Y-u);
    x.stroke()
   }
  }
  else if(i==3){const p=(t*(.05+v*.07)+a)%1;x.globalAlpha=.95*A;dot(w(b*W+Math.sin(t*.8+s)*14-X0*.6,W),p*H,1.5+v*2.4,'#ffffff')}
  else if(i==4){
   const p=(t*(1+v*.4)+a)%1,X=b*W,Y=p*H;
   x.globalAlpha=.5*A;
   x.strokeStyle='#F1F7FA';
   x.lineWidth=1.7;
   x.beginPath();
   x.moveTo(X,Y);
   x.lineTo(X-3,Y+15);
   x.stroke();
   if(s%4==0){const e=(t*1.4+v)%1;x.globalAlpha=(1-e)*.5*A;x.beginPath();x.ellipse(a*W,b*H,3+e*8,1.5+e*4,0,0,7);x.stroke()}
  }
  else if(i==6){if(!d)continue;const p=(t*(.16+v*.16)+a)%1;x.globalAlpha=(1-p)*.8*A;dot(d.x-X0+(b-.5)*30+Math.sin(t*1.6+s)*7,d.y-Y0-22-p*90,1.3+v*.8,'#FFC97A')}
  else if(i==7){
   // 솜털과 민들레 씨가 바람에 난다
   const p=(t*(.035+v*.04)+a)%1;
   x.globalAlpha=.9*A;
   dot(w(p*(W+80)-40+b*W-X0*.6,W),w(a*H+Math.sin(t*.7+s*2)*20-Y0*.6,H),1.6+v*2,'#ffffff')
  }
  else if(s<54){
   const u=Math.sin(t*(.5+v)+s*2);
   x.globalAlpha=(.35+.6*Math.max(0,u))*A;
   const X=w(b*W*1.0-X0*.25,W),Y=w(a*H-Y0*.25,H);
   dot(X,Y,.9+v*1.5,'#FFF3CF');
   if(v>.86&&u>.4){x.strokeStyle='#FFF3CF';x.lineWidth=1.2;x.beginPath();x.moveTo(X-6,Y);x.lineTo(X+6,Y);x.moveTo(X,Y-6);x.lineTo(X,Y+6);x.stroke()}
  }
  else{
   const u=Math.sin(t*(.5+v)+s*2);
   x.globalAlpha=Math.max(0,u)*A;
   dot(w(b*W+Math.sin(t*.3+s)*30-X0,W),w(a*H+Math.cos(t*.4+s)*18-Y0,H),2.5,'#E9F59A')
  }
 }
 if(i==5){
  const p=t%8;
  if(p<.9){
   const X=W*(.1+.5*((t/8|0)*.37%1))+p*170,Y=90+p*80;
   x.globalAlpha=(1-p/.9)*A;
   x.strokeStyle='#FFF6D8';
   x.lineWidth=2.4;
   x.lineCap='round';
   x.beginPath();
   x.moveTo(X,Y);
   x.lineTo(X-46,Y-21);
   x.stroke()
  }
 }
 x.globalAlpha=1
}
/* 집 열쇠: 비밀번호 대신 쓰는 계정 */
const keyShow=()=>sheet(`<h2>My home key</h2><p class="muted">If you change phones or reinstall the app, enter this key to come back to your home. Anyone who knows the key can change your home, so please keep it to yourself.</p><textarea id="ktx" readonly rows="2" aria-label="My home key">${S.fk}</textarea><button class="btn main" style="width:100%;margin-top:12px" data-a="kCopy">Copy key</button><p class="muted" style="margin-top:14px">The key only brings back your home and Wiggly. To protect your knitting records too, please create an account.</p>`),
keyAsk=()=>sheet(`<h2>Return with home key</h2><form data-tw="key"><p class="muted">On your old phone, open Knitwood and tap My home, then See home key.</p><textarea name="k" rows="2" aria-label="Home key" autocomplete="off" required></textarea><button class="btn main" style="width:100%;margin-top:12px">Return to my home</button></form>`);
document.addEventListener('submit',async e=>{
 if(e.target.dataset?.tw!='key')return;
 e.preventDefault();
 const k=new FormData(e.target).get('k').replace(/\s/g,'').toLowerCase(),was=S.fk;
 if(!/^[0-9a-f]{48}$/.test(k))return toast('That key isn\'t quite right. Please paste all of it, start to end');
 S.fk=k;
 try{const r=await api('me');S.acct='';comeHome(r)}catch(x){S.fk=was;x.message=='net'?oops(x):toast('Couldn\'t find a home built with this key')}
});
Object.assign(WA,{
 cOut:campOut,
 cMute(){S.opt.cq=S.opt.cq?0:1;save();sound();campUI()},
 cSay(){T.emo=!T.emo;$('.emo').hidden=!T.emo;$('[data-a=cSay]').setAttribute('aria-expanded',T.emo)},
 cDec(){A.dec();campUI()},
 cEmo(e){T.emo=0;$('.emo').hidden=true;T.eb={e:+e,t:performance.now()};campPing(+e)},
 cRow(){if(!cur())return;const o=okS().n;A.inc();T.bump=performance.now();if(okS().n>o)fireAdd('me',1);campUI()},
 kShow:keyShow,
 kAsk:keyAsk,
 async kCopy(){try{await navigator.clipboard.writeText(S.fk);toast('Copied. Please paste it somewhere safe')}catch(e){$('#ktx').select()}}
});
// 첫 화면 카드 그림 (디자인팀)
// 처음 온 사람이 고르는 카드 그림 세 장. viewBox 0 0 120 100
const OGO={
 learn:'<svg viewBox="0 0 120 100"><g transform="translate(0 -7)"><ellipse cx="22" cy="92" rx="17" ry="3.5" fill="#5b3a4e" opacity=".13"/><circle cx="20" cy="77" r="15" fill="#EDB43F" stroke="#8A5F1E" stroke-width="2"/><g fill="none" stroke-linecap="round" stroke="#B97F22" stroke-width="1.5"><path d="M7.1 74Q18.5 65.8 31.2 70.7M8 80.8Q20 71.8 33.2 77M13.2 88.2Q14.8 77.8 25.2 75.5M20 90.2Q20.8 82.2 30.5 81.5"/></g><path d="M11.8 67.7Q17 63.8 23 65" fill="none" stroke="#FBD98A" stroke-width="2" stroke-linecap="round"/><defs><clipPath id="ogcA"><path d="M40.5 0H64V100H40.5Z"/></clipPath><clipPath id="ogcB"><path d="M60 0H78.5V100H60Z"/></clipPath></defs><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 69C2 53 3 28 12.5 26C21 24 20 44 28 45C36 46 35 38 36.5 34C38.5 28.5 45 29 45 36C45 46 44 53 49 60C56 69 66 74 74 86" stroke="#8A5F1E" stroke-width="8.4"/><path d="M12 69C2 53 3 28 12.5 26C21 24 20 44 28 45C36 46 35 38 36.5 34C38.5 28.5 45 29 45 36C45 46 44 53 49 60C56 69 66 74 74 86" stroke="#EDB43F" stroke-width="6"/><path d="M12 69C2 53 3 28 12.5 26C21 24 20 44 28 45C36 46 35 38 36.5 34C38.5 28.5 45 29 45 36C45 46 44 53 49 60C56 69 66 74 74 86" stroke="#B97F22" stroke-width="6" stroke-linecap="butt" stroke-dasharray=".9 4.3" opacity=".6"/><path d="M12 69C2 53 3 28 12.5 26C21 24 20 44 28 45C36 46 35 38 36.5 34C38.5 28.5 45 29 45 36C45 46 44 53 49 60C56 69 66 74 74 86" stroke="#FBD98A" stroke-width="1.4" opacity=".75"/></g><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M78 86C87 72 88.5 46 85 34C82 23.5 73.5 24.5 71.5 34C68.5 48 68 66 74 86" stroke="#8A5F1E" stroke-width="8.4"/><path d="M78 86C87 72 88.5 46 85 34C82 23.5 73.5 24.5 71.5 34C68.5 48 68 66 74 86" stroke="#EDB43F" stroke-width="6"/><path d="M78 86C87 72 88.5 46 85 34C82 23.5 73.5 24.5 71.5 34C68.5 48 68 66 74 86" stroke="#B97F22" stroke-width="6" stroke-linecap="butt" stroke-dasharray=".9 4.3" opacity=".6"/><path d="M78 86C87 72 88.5 46 85 34C82 23.5 73.5 24.5 71.5 34C68.5 48 68 66 74 86" stroke="#FBD98A" stroke-width="1.4" opacity=".75"/></g><g transform="rotate(-9 60 42)"><path d="M112 34H57C50 34 48 37.5 42 37.2C35 32.5 24 32.5 19 39.5C14.5 47 19.5 55 29 55L37.5 54.6C41.5 54.2 41.5 50.3 38 49.7C32.5 48.9 32.5 45.4 38 45.2C46 44.8 50 48 57 48H112C120 48 120 34 112 34Z" fill="#CBBFEA" stroke="#6E5C96" stroke-width="2.2" stroke-linejoin="round"/><path d="M58 37.8H111M22.5 41C26 36.5 32 36.3 36 38.6" fill="none" stroke="#F1ECFC" stroke-width="2.4" stroke-linecap="round"/><path d="M58 45.3H111" fill="none" stroke="#A897D2" stroke-width="2.6" stroke-linecap="round"/></g><g clip-path="url(#ogcA)"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 69C2 53 3 28 12.5 26C21 24 20 44 28 45C36 46 35 38 36.5 34C38.5 28.5 45 29 45 36C45 46 44 53 49 60C56 69 66 74 74 86" stroke="#8A5F1E" stroke-width="8.4"/><path d="M12 69C2 53 3 28 12.5 26C21 24 20 44 28 45C36 46 35 38 36.5 34C38.5 28.5 45 29 45 36C45 46 44 53 49 60C56 69 66 74 74 86" stroke="#EDB43F" stroke-width="6"/><path d="M12 69C2 53 3 28 12.5 26C21 24 20 44 28 45C36 46 35 38 36.5 34C38.5 28.5 45 29 45 36C45 46 44 53 49 60C56 69 66 74 74 86" stroke="#B97F22" stroke-width="6" stroke-linecap="butt" stroke-dasharray=".9 4.3" opacity=".6"/><path d="M12 69C2 53 3 28 12.5 26C21 24 20 44 28 45C36 46 35 38 36.5 34C38.5 28.5 45 29 45 36C45 46 44 53 49 60C56 69 66 74 74 86" stroke="#FBD98A" stroke-width="1.4" opacity=".75"/></g></g><g transform="rotate(-9 60 42)"><path d="M19.6 47.5C21.5 52.5 25 55 29 55L37.5 54.6C41.5 54.2 41.5 50.3 38 49.7C35 49.2 33.3 48 33.2 47Z" fill="#CBBFEA"/><path d="M19.6 47.5C21.5 52.5 25 55 29 55L37.5 54.6C41.5 54.2 41.5 50.3 38 49.7C35 49.2 33.3 48 33.2 47" fill="none" stroke="#6E5C96" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g><g clip-path="url(#ogcB)"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M78 86C87 72 88.5 46 85 34C82 23.5 73.5 24.5 71.5 34C68.5 48 68 66 74 86" stroke="#8A5F1E" stroke-width="8.4"/><path d="M78 86C87 72 88.5 46 85 34C82 23.5 73.5 24.5 71.5 34C68.5 48 68 66 74 86" stroke="#EDB43F" stroke-width="6"/><path d="M78 86C87 72 88.5 46 85 34C82 23.5 73.5 24.5 71.5 34C68.5 48 68 66 74 86" stroke="#B97F22" stroke-width="6" stroke-linecap="butt" stroke-dasharray=".9 4.3" opacity=".6"/><path d="M78 86C87 72 88.5 46 85 34C82 23.5 73.5 24.5 71.5 34C68.5 48 68 66 74 86" stroke="#FBD98A" stroke-width="1.4" opacity=".75"/></g></g><path d="M115 84C112.1 89.7 102.4 92.9 98.8 89.1C96.3 85.1 107 80.3 115 84Z" fill="#EDB43F" stroke="#8A5F1E" stroke-width="1.9" stroke-linejoin="round"/><path d="M110.5 86.8Q105.9 89.4 101.4 89.2" fill="none" stroke="#FBD98A" stroke-width="1.3" stroke-linecap="round"/><path d="M115 84C108.9 85.6 100 80.6 100.3 75.4C101.7 70.8 112.4 75.5 115 84Z" fill="#EDB43F" stroke="#8A5F1E" stroke-width="1.9" stroke-linejoin="round"/><path d="M109.9 82.5Q104.9 80.9 102.1 77.4" fill="none" stroke="#FBD98A" stroke-width="1.3" stroke-linecap="round"/><path d="M102.5 86C99.6 91.7 89.9 94.9 86.3 91.1C83.8 87.1 94.5 82.3 102.5 86Z" fill="#EDB43F" stroke="#8A5F1E" stroke-width="1.9" stroke-linejoin="round"/><path d="M98 88.8Q93.4 91.4 88.9 91.2" fill="none" stroke="#FBD98A" stroke-width="1.3" stroke-linecap="round"/><path d="M102.5 86C96.4 87.6 87.5 82.6 87.8 77.4C89.2 72.8 99.9 77.5 102.5 86Z" fill="#EDB43F" stroke="#8A5F1E" stroke-width="1.9" stroke-linejoin="round"/><path d="M97.4 84.5Q92.4 82.9 89.6 79.4" fill="none" stroke="#FBD98A" stroke-width="1.3" stroke-linecap="round"/><path d="M90 88C87.1 93.7 77.4 96.9 73.8 93.1C71.3 89.1 82 84.3 90 88Z" fill="#EDB43F" stroke="#8A5F1E" stroke-width="1.9" stroke-linejoin="round"/><path d="M85.5 90.8Q80.9 93.4 76.4 93.2" fill="none" stroke="#FBD98A" stroke-width="1.3" stroke-linecap="round"/><path d="M90 88C83.9 89.6 75 84.6 75.3 79.4C76.7 74.8 87.4 79.5 90 88Z" fill="#EDB43F" stroke="#8A5F1E" stroke-width="1.9" stroke-linejoin="round"/><path d="M84.9 86.5Q79.9 84.9 77.1 81.4" fill="none" stroke="#FBD98A" stroke-width="1.3" stroke-linecap="round"/></g></svg>',
 knit:'<svg viewBox="0 0 120 100"><ellipse cx="46" cy="95" rx="38" ry="3.5" fill="#5b3a4e" opacity=".13"/><path d="M15 24H77V84H15Z" fill="#CF6F86" stroke="#8E4458" stroke-width="2.2" stroke-linejoin="round"/><path d="M21 84v8" stroke="#8E4458" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M21 84v8" stroke="#EC93A5" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M31 84v8" stroke="#8E4458" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M31 84v8" stroke="#EC93A5" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M41 84v8" stroke="#8E4458" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M41 84v8" stroke="#EC93A5" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M51 84v8" stroke="#8E4458" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M51 84v8" stroke="#EC93A5" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M61 84v8" stroke="#8E4458" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M61 84v8" stroke="#EC93A5" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M71 84v8" stroke="#8E4458" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M71 84v8" stroke="#EC93A5" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M21 83.4C16.4 81 15.8 77 17 75C20 76 21 79 21 83.4C21 79 22 76 25 75C26.2 77 25.6 81 21 83.4ZM31 83.4C26.4 81 25.8 77 27 75C30 76 31 79 31 83.4C31 79 32 76 35 75C36.2 77 35.6 81 31 83.4ZM41 83.4C36.4 81 35.8 77 37 75C40 76 41 79 41 83.4C41 79 42 76 45 75C46.2 77 45.6 81 41 83.4ZM51 83.4C46.4 81 45.8 77 47 75C50 76 51 79 51 83.4C51 79 52 76 55 75C56.2 77 55.6 81 51 83.4ZM61 83.4C56.4 81 55.8 77 57 75C60 76 61 79 61 83.4C61 79 62 76 65 75C66.2 77 65.6 81 61 83.4ZM71 83.4C66.4 81 65.8 77 67 75C70 76 71 79 71 83.4C71 79 72 76 75 75C76.2 77 75.6 81 71 83.4Z" fill="#EC93A5"/><path d="M21 75C16.4 72.6 15.8 68.6 17 66.6C20 67.6 21 70.6 21 75C21 70.6 22 67.6 25 66.6C26.2 68.6 25.6 72.6 21 75ZM31 75C26.4 72.6 25.8 68.6 27 66.6C30 67.6 31 70.6 31 75C31 70.6 32 67.6 35 66.6C36.2 68.6 35.6 72.6 31 75ZM41 75C36.4 72.6 35.8 68.6 37 66.6C40 67.6 41 70.6 41 75C41 70.6 42 67.6 45 66.6C46.2 68.6 45.6 72.6 41 75ZM51 75C46.4 72.6 45.8 68.6 47 66.6C50 67.6 51 70.6 51 75C51 70.6 52 67.6 55 66.6C56.2 68.6 55.6 72.6 51 75ZM61 75C56.4 72.6 55.8 68.6 57 66.6C60 67.6 61 70.6 61 75C61 70.6 62 67.6 65 66.6C66.2 68.6 65.6 72.6 61 75ZM71 75C66.4 72.6 65.8 68.6 67 66.6C70 67.6 71 70.6 71 75C71 70.6 72 67.6 75 66.6C76.2 68.6 75.6 72.6 71 75Z" fill="#FFF1DC"/><path d="M21 66.6C16.4 64.2 15.8 60.2 17 58.2C20 59.2 21 62.2 21 66.6C21 62.2 22 59.2 25 58.2C26.2 60.2 25.6 64.2 21 66.6ZM31 66.6C26.4 64.2 25.8 60.2 27 58.2C30 59.2 31 62.2 31 66.6C31 62.2 32 59.2 35 58.2C36.2 60.2 35.6 64.2 31 66.6ZM41 66.6C36.4 64.2 35.8 60.2 37 58.2C40 59.2 41 62.2 41 66.6C41 62.2 42 59.2 45 58.2C46.2 60.2 45.6 64.2 41 66.6ZM51 66.6C46.4 64.2 45.8 60.2 47 58.2C50 59.2 51 62.2 51 66.6C51 62.2 52 59.2 55 58.2C56.2 60.2 55.6 64.2 51 66.6ZM61 66.6C56.4 64.2 55.8 60.2 57 58.2C60 59.2 61 62.2 61 66.6C61 62.2 62 59.2 65 58.2C66.2 60.2 65.6 64.2 61 66.6ZM71 66.6C66.4 64.2 65.8 60.2 67 58.2C70 59.2 71 62.2 71 66.6C71 62.2 72 59.2 75 58.2C76.2 60.2 75.6 64.2 71 66.6Z" fill="#EC93A5"/><path d="M21 58.2C16.4 55.8 15.8 51.8 17 49.8C20 50.8 21 53.8 21 58.2C21 53.8 22 50.8 25 49.8C26.2 51.8 25.6 55.8 21 58.2ZM31 58.2C26.4 55.8 25.8 51.8 27 49.8C30 50.8 31 53.8 31 58.2C31 53.8 32 50.8 35 49.8C36.2 51.8 35.6 55.8 31 58.2ZM41 58.2C36.4 55.8 35.8 51.8 37 49.8C40 50.8 41 53.8 41 58.2C41 53.8 42 50.8 45 49.8C46.2 51.8 45.6 55.8 41 58.2ZM51 58.2C46.4 55.8 45.8 51.8 47 49.8C50 50.8 51 53.8 51 58.2C51 53.8 52 50.8 55 49.8C56.2 51.8 55.6 55.8 51 58.2ZM61 58.2C56.4 55.8 55.8 51.8 57 49.8C60 50.8 61 53.8 61 58.2C61 53.8 62 50.8 65 49.8C66.2 51.8 65.6 55.8 61 58.2ZM71 58.2C66.4 55.8 65.8 51.8 67 49.8C70 50.8 71 53.8 71 58.2C71 53.8 72 50.8 75 49.8C76.2 51.8 75.6 55.8 71 58.2Z" fill="#FFF1DC"/><path d="M21 49.8C16.4 47.4 15.8 43.4 17 41.4C20 42.4 21 45.4 21 49.8C21 45.4 22 42.4 25 41.4C26.2 43.4 25.6 47.4 21 49.8ZM31 49.8C26.4 47.4 25.8 43.4 27 41.4C30 42.4 31 45.4 31 49.8C31 45.4 32 42.4 35 41.4C36.2 43.4 35.6 47.4 31 49.8ZM41 49.8C36.4 47.4 35.8 43.4 37 41.4C40 42.4 41 45.4 41 49.8C41 45.4 42 42.4 45 41.4C46.2 43.4 45.6 47.4 41 49.8ZM51 49.8C46.4 47.4 45.8 43.4 47 41.4C50 42.4 51 45.4 51 49.8C51 45.4 52 42.4 55 41.4C56.2 43.4 55.6 47.4 51 49.8ZM61 49.8C56.4 47.4 55.8 43.4 57 41.4C60 42.4 61 45.4 61 49.8C61 45.4 62 42.4 65 41.4C66.2 43.4 65.6 47.4 61 49.8ZM71 49.8C66.4 47.4 65.8 43.4 67 41.4C70 42.4 71 45.4 71 49.8C71 45.4 72 42.4 75 41.4C76.2 43.4 75.6 47.4 71 49.8Z" fill="#EC93A5"/><path d="M21 41.4C16.4 39 15.8 35 17 33C20 34 21 37 21 41.4C21 37 22 34 25 33C26.2 35 25.6 39 21 41.4ZM31 41.4C26.4 39 25.8 35 27 33C30 34 31 37 31 41.4C31 37 32 34 35 33C36.2 35 35.6 39 31 41.4ZM41 41.4C36.4 39 35.8 35 37 33C40 34 41 37 41 41.4C41 37 42 34 45 33C46.2 35 45.6 39 41 41.4ZM51 41.4C46.4 39 45.8 35 47 33C50 34 51 37 51 41.4C51 37 52 34 55 33C56.2 35 55.6 39 51 41.4ZM61 41.4C56.4 39 55.8 35 57 33C60 34 61 37 61 41.4C61 37 62 34 65 33C66.2 35 65.6 39 61 41.4ZM71 41.4C66.4 39 65.8 35 67 33C70 34 71 37 71 41.4C71 37 72 34 75 33C76.2 35 75.6 39 71 41.4Z" fill="#EC93A5"/><path d="M21 33C16.4 30.6 15.8 26.6 17 24.6C20 25.6 21 28.6 21 33C21 28.6 22 25.6 25 24.6C26.2 26.6 25.6 30.6 21 33ZM31 33C26.4 30.6 25.8 26.6 27 24.6C30 25.6 31 28.6 31 33C31 28.6 32 25.6 35 24.6C36.2 26.6 35.6 30.6 31 33ZM41 33C36.4 30.6 35.8 26.6 37 24.6C40 25.6 41 28.6 41 33C41 28.6 42 25.6 45 24.6C46.2 26.6 45.6 30.6 41 33ZM51 33C46.4 30.6 45.8 26.6 47 24.6C50 25.6 51 28.6 51 33C51 28.6 52 25.6 55 24.6C56.2 26.6 55.6 30.6 51 33ZM61 33C56.4 30.6 55.8 26.6 57 24.6C60 25.6 61 28.6 61 33C61 28.6 62 25.6 65 24.6C66.2 26.6 65.6 30.6 61 33ZM71 33C66.4 30.6 65.8 26.6 67 24.6C70 25.6 71 28.6 71 33C71 28.6 72 25.6 75 24.6C76.2 26.6 75.6 30.6 71 33Z" fill="#EC93A5"/><path d="M18.6 30C17.4 22 18.6 16 21.4 16C24.2 16 25 22 23.6 30M28.6 30C27.4 22 28.6 16 31.4 16C34.2 16 35 22 33.6 30M38.6 30C37.4 22 38.6 16 41.4 16C44.2 16 45 22 43.6 30M48.6 30C47.4 22 48.6 16 51.4 16C54.2 16 55 22 53.6 30M58.6 30C57.4 22 58.6 16 61.4 16C64.2 16 65 22 63.6 30M68.6 30C67.4 22 68.6 16 71.4 16C74.2 16 75 22 73.6 30" fill="none" stroke="#8E4458" stroke-width="5"/><path d="M18.6 30C17.4 22 18.6 16 21.4 16C24.2 16 25 22 23.6 30M28.6 30C27.4 22 28.6 16 31.4 16C34.2 16 35 22 33.6 30M38.6 30C37.4 22 38.6 16 41.4 16C44.2 16 45 22 43.6 30M48.6 30C47.4 22 48.6 16 51.4 16C54.2 16 55 22 53.6 30M58.6 30C57.4 22 58.6 16 61.4 16C64.2 16 65 22 63.6 30M68.6 30C67.4 22 68.6 16 71.4 16C74.2 16 75 22 73.6 30" fill="none" stroke="#EC93A5" stroke-width="3"/><path d="M7 20H98L105 22L98 24H7Z" fill="#E6BE8E" stroke="#7A5236" stroke-width="2" stroke-linejoin="round"/><path d="M10 21.2H96" stroke="#FBE3C0" stroke-width="1.2" stroke-linecap="round"/><circle cx="7" cy="22" r="5" fill="#F2C25B" stroke="#7A5236" stroke-width="2"/><path d="M18.6 30C17.4 22 18.6 16 21.4 16M28.6 30C27.4 22 28.6 16 31.4 16M38.6 30C37.4 22 38.6 16 41.4 16M48.6 30C47.4 22 48.6 16 51.4 16M58.6 30C57.4 22 58.6 16 61.4 16M68.6 30C67.4 22 68.6 16 71.4 16" fill="none" stroke="#8E4458" stroke-width="5"/><path d="M18.6 30C17.4 22 18.6 16 21.4 16M28.6 30C27.4 22 28.6 16 31.4 16M38.6 30C37.4 22 38.6 16 41.4 16M48.6 30C47.4 22 48.6 16 51.4 16M58.6 30C57.4 22 58.6 16 61.4 16M68.6 30C67.4 22 68.6 16 71.4 16" fill="none" stroke="#EC93A5" stroke-width="3"/><g stroke-linejoin="round" stroke-linecap="round"><path d="M89 37H107Q115 37 115 45V67Q115 75 107 75H89Q81 75 81 67V52L74 46L82 42.5Q83.5 37 89 37Z" fill="#FFFDF6" stroke="#6B4636" stroke-width="2.2"/><path d="M83.5 69Q85 72.6 89 72.6H107Q111.5 72.6 112.6 68" fill="none" stroke="#F2D9B8" stroke-width="2.4"/><path d="M86.5 50.5C87.5 44.5 96 44.5 96 50.5C96 55 89.5 58.5 86.5 64.5H96.5M108.5 64.5V46L101 59H111.5" fill="none" stroke="#C24D6B" stroke-width="3.4"/></g></svg>',
 town:'<svg viewBox="0 0 120 100"><ellipse cx="60" cy="89" rx="57" ry="9" fill="#A9CF8B"/><path d="M12 88Q14 84 13 81M17 88Q18 85 20 83M107 91Q108 87 107 84M112 89Q113 86 115 85" fill="none" stroke="#6F9A55" stroke-width="2" stroke-linecap="round"/><g transform="translate(46 86) scale(.6)" stroke-linejoin="round" stroke-linecap="round"><path d="M-50-24C-58-96-30-124 0-124S58-96 50-24Z" fill="#F2A9B4"/><path d="M50-24C58-96 30-124 0-124C24-112 38-84 30-24Z" fill="#DE8797" opacity=".45"/><path d="M-34-34C-40-84-22-112-10-118M-14-32C-16-80-8-108-3-120M14-32C16-80 8-108 3-120M34-34C40-84 22-112 10-118" fill="none" stroke="#FBD9DF" stroke-width="5" opacity=".85"/><path d="M-50-24C-58-96-30-124 0-124S58-96 50-24Z" fill="none" stroke="#9C5468" stroke-width="3.6"/><path d="M-46-36H46Q60-36 60-19T46-2H-46Q-60-2-60-19T-46-36Z" fill="#FFF1DC" stroke="#9C5468" stroke-width="3.6"/><path d="M-46-28v18M-34-28v18M34-28v18M46-28v18" fill="none" stroke="#D9A98F" stroke-width="3.4"/><path d="M15 -126Q20.3 -120.6 13 -118.5Q14.8 -111.2 7.5 -113Q5.4 -105.7 0 -111Q-5.4 -105.7 -7.5 -113Q-14.8 -111.2 -13 -118.5Q-20.3 -120.6 -15 -126Q-20.3 -131.4 -13 -133.5Q-14.8 -140.8 -7.5 -139Q-5.4 -146.3 -0 -141Q5.4 -146.3 7.5 -139Q14.8 -140.8 13 -133.5Q20.3 -131.4 15 -126Z" fill="#FFF1DC" stroke="#9C5468" stroke-width="3.6"/><circle cx="0" cy="-76" r="15" fill="#FFE08A" stroke="#9C5468" stroke-width="3.6"/><path d="M0-90v28M-14-76h28" fill="none" stroke="#9C5468" stroke-width="2.8"/><path d="M-18 0V-26Q-18-48 0-48T18-26V0Z" fill="#B97F55" stroke="#7A4A33" stroke-width="3.6"/><circle cx="9" cy="-20" r="3" fill="#FFE9B0"/></g><g transform="translate(94 90) scale(.42)" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="2" cy="4" rx="40" ry="7" fill="#4d5a3a" opacity=".28"/><path d="M15-69Q15-67 20-65Q33-58 37-44Q41-29 35-17Q28-4 13 2Q0 7-13 2Q-28-4-35-17Q-41-29-37-44Q-33-58-20-65Q-15-67-15-69Q-24-78-26-90Q-28-108-15-116Q0-124 15-116Q28-108 26-90Q24-77 15-69Z" fill="#FFFDF8"/><path d="M26-90Q24-77 15-69Q15-67 20-65Q33-58 37-44Q41-29 35-17Q28-4 13 2Q0 7-13 2Q12-4 20-22Q27-44 9-62Q18-76 18-94Q17-108 10-118Q28-110 26-90Z" fill="#EBDDE2"/><path d="M15-69Q15-67 20-65Q33-58 37-44Q41-29 35-17Q28-4 13 2Q0 7-13 2Q-28-4-35-17Q-41-29-37-44Q-33-58-20-65Q-15-67-15-69Q-24-78-26-90Q-28-108-15-116Q0-124 15-116Q28-108 26-90Q24-77 15-69Z" fill="none" stroke="#2B2226" stroke-width="5.5"/><circle cx="-9" cy="-95" r="3.8" fill="#2B2226"/><circle cx="10" cy="-95" r="3.8" fill="#2B2226"/><path d="M-5-86Q0-81 6-86" fill="none" stroke="#2B2226" stroke-width="3.8"/><circle cx="-17" cy="-87" r="4.5" fill="#F7A6AE"/><circle cx="18" cy="-87" r="4.5" fill="#F7A6AE"/><path d="M-16-31H16V-10Q0-6-16-10Z" fill="#F2C25B" stroke="#2B2226" stroke-width="4"/><path d="M-9-24l4 5l4-5M1-24l4 5l4-5M-9-16l4 5l4-5M1-16l4 5l4-5" fill="none" stroke="#B97F22" stroke-width="2.4"/><path d="M-28-20L15-45M28-20L-15-45" stroke="#2B2226" stroke-width="7.6"/><path d="M-28-20L15-45M28-20L-15-45" stroke="#E9C98E" stroke-width="3.4"/><circle cx="-22" cy="-30" r="8" fill="#FFFDF8" stroke="#2B2226" stroke-width="4"/><circle cx="22" cy="-30" r="8" fill="#FFFDF8" stroke="#2B2226" stroke-width="4"/></g></svg>'
};
/* ---------- 처음 온 날: 이름을 짓고, 꼬물이를 그리고, 집을 골라 마을로 ---------- */
// 계정: 비밀번호는 이 폰에서 열쇠로 바꾼 뒤에만 쓰고, 서버에는 보내지 않는다
const acKey=async(id,pw)=>{
 const E=new TextEncoder(),
 b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:E.encode('tteusup:'+id),iterations:250000},await crypto.subtle.importKey('raw',E.encode(pw.normalize('NFC')),'PBKDF2',false,['deriveBits']),192);
 return[...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,'0')).join('')
},
acId=v=>String(v||'').normalize('NFC').replace(/\s+/g,'').toLowerCase();
// 너무 쉬운 비밀번호는 받지 않는다
const pwBad=(id,pw)=>pw.length<8?'Please use a password of at least 8 characters':acId(pw).includes(id)&&pw.length-id.length<5?'Your password contains your ID. Please choose a different one':new Set(pw).size<4||/^(?:0?123456789?0?|12345678|87654321|password\d*|qwer(?:ty|1234)\w*|asdf1234|1q2w3e4r\w*|abcd1234|a1234567\d*)$/i.test(pw)?'That password is too easy. Please choose one that\'s hard to guess':'';
const pwEye='<label class="eye"><input type="checkbox" data-pw> Show password</label>';
document.addEventListener('change',e=>{
 if(e.target.matches('[data-pw]'))for(const i of e.target.form.querySelectorAll('input[name^=pw]'))i.type=e.target.checked?'text':'password'
});
// 다른 폰에서 비밀번호를 바꾸면 이 폰은 로그아웃된다. 이 폰의 뜨개 기록은 그대로 둔다
function acLost(){
 if(!S.acct)return;
 S.acct='';
 S.fk='';
 S.town=null;
 dvHide();
 BX={};
 bxKeep();
 LV.hi=null;
 T.rq=0;
 save();
 if(typeof tab!='undefined'&&!$('#sheet').open)render();
 toast('Your account password was changed or the account was deleted, so you\'ve been logged out. Please log in again')
}
const acMan=()=>sheet(`<h2>Manage account</h2><p class="muted">Logged in as ${esc(S.acct)}.</p><div class="grp">${bxRow(1)}${gon('acIdS','Change ID','The name you log in with')}${gon('acPw','Change password','This logs you out on your other phones')}${gon('rcNew','Get a new recovery code','For when you forget your password')}${gon('acOut','Log out','Saves your records first')}</div><button type="button" class="lkp del" data-i="bin" data-a="acDel">Delete account</button>`);
const acPw=()=>sheet(`<h2>Change password</h2><form data-tw="repw"><p class="muted">Changing it logs you out on all your other phones.</p><input name="id" value="${esc(S.acct)}" autocomplete="username" hidden><label class="dn"><span class="pl">Current password</span><input name="pw0" type="password" maxlength="64" autocomplete="current-password" required></label><label class="dn"><span class="pl">New password</span><input name="pw1" type="password" maxlength="64" autocomplete="new-password" placeholder="At least 8 characters" required></label>${pwEye}<p class="ace" role="alert"></p><button class="btn main" style="width:100%">Replace</button></form>`);
document.addEventListener('submit',async e=>{
 const F=e.target;
 if(F.dataset?.tw!='repw')return;
 e.preventDefault();
 const D=new FormData(F),
 a=D.get('pw0')||'',
 n=D.get('pw1')||'',
 er=t=>{F.querySelector('.ace').textContent=t},
 b=F.querySelector('.btn'),
 x=pwBad(S.acct,n);
 if(x)return er(x);
 if(a==n)return er('That\'s the same as your current password');
 er('');
 b.disabled=true;
 b.textContent='One moment';
 try{
  if(await acKey(S.acct,a)!=S.fk)throw Error('login');
  const k=await acKey(S.acct,n);
  await api('acct',{m:'pw',id:S.acct,k});
  S.fk=k;
  save();
  await flush();
  LV.hi=null;
  close();
  hap('ok');
  toast('Password changed. Please log in again on your other phones')
 }catch(q){
  b.disabled=false;
  b.textContent='Replace';
  er({login:'The current password isn\'t right',slow:'Too many tries, so let\'s take a short break. Please try again in 10 minutes'}[q.message]||'Please check your internet connection and tap again')
 }
});
const acIdS=()=>sheet(`<h2>Change ID</h2><form data-tw="reid"><p class="muted">This is the ID you log in with. It is separate from your house name. Your records and friends stay, and other phones are logged out.</p><p>Your ID now: <b>${esc(S.acct)}</b></p><label class="dn"><span class="pl">New ID</span><input name="id" maxlength="16" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="2–12 letters or numbers" required></label><label class="dn"><span class="pl">Current password</span><input name="pw" type="password" maxlength="64" autocomplete="current-password" required></label>${pwEye}<p class="ace" role="alert"></p><button class="btn main" style="width:100%">Replace</button></form>`);
document.addEventListener('submit',async e=>{
 const F=e.target;
 if(F.dataset?.tw!='reid')return;
 e.preventDefault();
 const D=new FormData(F),id=acId(D.get('id')),pw=D.get('pw')||'',er=t=>{F.querySelector('.ace').textContent=t},b=F.querySelector('.btn');
 if(!/^[0-9a-z가-힣ぁ-んァ-ヶー一-龠_]{2,12}$/.test(id))return er('Your ID should be 2–12 letters or numbers');
 if(id==S.acct)return er('That\'s already your ID');
 er('');
 b.disabled=true;
 b.textContent='One moment';
 try{
  if(await acKey(S.acct,pw)!=S.fk)throw Error('login');
  const x=pwBad(id,pw);
  if(x)throw Error('weak');
  for(let i=0;i<30&&bxB;i++)await new Promise(r=>setTimeout(r,200));
  const k=await acKey(id,pw);
  await api('acct',{m:'id',o:S.acct,id,k});
  S.fk=k;
  S.acct=id;
  if(BX.u){BX.u=id;try{await put('kv','bxu',bxL())}catch(e){}}
  bxKeep();
  save();
  await flush();
  LV.hi=null;
  close();
  hap('ok');
  toast(`You now log in as ${id}`)
 }catch(q){
  b.disabled=false;
  b.textContent='Replace';
  er({
   login:'The current password isn\'t right',
   taken:'Someone already uses that ID. Want to try another?',
   bad:'This ID can\'t be used. Please choose another',
   weak:'Your password contains the new ID. Change your password first',
   slow:'Too many tries, so let\'s take a short break. Please try again in 10 minutes'
  }[q.message]||'Please check your internet connection and tap again')
 }
});
const acOut=()=>sheet(`<h2>Log out?</h2><p>We'll save your current records to your account first. Even if you clear them from this phone, they'll come back when you log in again.</p><button class="btn main" style="width:100%;margin-bottom:12px" data-a="acOut2" data-id="keep">Log out, keep records on phone</button><button class="btn" style="width:100%;margin-bottom:12px" data-a="acOut2" data-id="wipe">Log out and clear this phone</button><button type="button" class="lkp" data-a="close">Cancel</button>`);
async function acOut2(m,e,el){
 el.disabled=true;
 el.textContent='Saving';
 // 재던 시간은 계정에 안 올라가므로, 지우기 전에 기록에 적는다
 if(m=='wipe'&&S.timer){commit();wake(0);sound();save()}
 let ok=0;
 try{
  for(let i=0;i<30&&bxB;i++)await new Promise(r=>setTimeout(r,200));
  if(!bxOn())BX={u:S.acct,on:1,v:0,ok:0,up:[]};
  for(let i=0;i<20;i++){ok=await bxSync(1);if(!ok||!BX.more)break}
 }catch(x){ok=0}
 if(!ok||m=='wipe'&&(BX.more||BX.full||BX.nst||!BX.at)){
  el.disabled=false;
  el.textContent=m=='wipe'?'Log out and clear this phone':'Log out, keep records on phone';
  return toast(!ok?'Couldn\'t save everything to your account. Please check your internet':BX.full?'You have so many photos that they didn\'t all fit in your account. Please log out with records kept on this phone':BX.nst?'You have so many marks on your patterns that they didn\'t all fit in your account. Please log out with records kept on this phone':'Couldn\'t save everything to your account. Please check your internet')
 }
 if(m=='wipe'){
  for(const k of await keys('blob'))await del('blob',k);
  for(const k of await keys('kv'))await del('kv',k);
  const o=S.opt;
  S={...fresh(),opt:{...o,ob:0,lg:1}}
 }
 S.acct='';
 S.fk='';
 S.town=null;
 dvHide();
 S.fr=[];
 S.pn=0;
 BX={};
 bxKeep();
 LV.hi=null;
 T.rq=0;
 T.gift=0;
 T.woods.clear();
 T.ask={};
 sent='';
 save();
 await flush();
 close();
 if(m=='wipe')return location.reload();
 tab='home';
 render();
 nav();
 toast('Logged out')
}
const acDel=()=>sheet(`<h2>Delete your account?</h2><p>Your home, knit pals, gifts, and the records and photos saved to your account will all be deleted from the server. This can't be undone. Records on this phone will stay.</p><button class="btn bad" style="width:100%" data-a="twLeave">Delete account</button><button type="button" class="lkp" data-a="close">Cancel</button>`);
Object.assign(WA,{acMan,acIdS,acPw,acOut,acOut2,acDel});
const acSheet=(m,id='')=>sheet(`<h2>${m=='new'?S.town?'Create an account for my home':'Create account':'Log in'}</h2><form data-tw="acct" data-m="${m}"><p class="muted">${m=='new'?(bxEmpty(S)?'Even if you change phones, this ID brings back your home and records.':'Your current records stay as they are and are saved to your account too. They\'ll come back even if you change phones.'):'Enter the ID and password you signed up with. An ID can be used in one place at a time, so logging in here will close it everywhere else.'}</p><label class="dn"><span class="pl">ID</span><input name="id" maxlength="16" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="${m=='new'?'2–12 letters or numbers':''}" value="${esc(id)}" required></label><label class="dn"><span class="pl">Password</span><input name="pw" type="password" maxlength="64" autocomplete="${m=='new'?'new':'current'}-password" placeholder="${m=='new'?'At least 8 characters':''}" required></label>${pwEye}<p class="ace" role="alert"></p><button class="btn main" style="width:100%">${m=='new'?'Create account':'Log in'}</button></form>${m=='new'?'<p class="muted" style="margin-top:12px">You\'ll get a recovery code when you make your account. You\'ll need it if you forget your password. Your knitting records, photos and patterns are saved to your account too, and other people can\'t see them. <button type="button" class="lk" data-a="prv">Privacy</button></p>':''}${m=='new'?'<button type="button" class="lkp" data-a="acIn">I already have an account</button>':'<div class="grp lks"><button type="button" class="gr lkr" data-i="lock" data-a="rcAsk">I forgot my password</button><button type="button" class="gr lkr" data-i="plus" data-a="acNew">I don\'t have an account</button><button type="button" class="gr lkr" data-i="key" data-a="kAsk">Return with home key</button></div>'}`);
// 복구 번호: 비밀번호를 잊었을 때 새로 정하는 번호. 폰에서 만들고, 서버에는 알아볼 수 없게 바꾼 값만 둔다. 한 번 쓰면 새로 나온다
let rcAft=0;
const RC='23456789ABCDEFGHJKMNPQRSTUVWXYZ',
rcN=v=>String(v||'').normalize('NFKC').toUpperCase().replace(/[^0-9A-Z]/g,''),
rcKey=v=>acKey('rc:',rcN(v));
function rcCode(){let s='';while(s.length<16)for(const b of crypto.getRandomValues(new Uint8Array(24)))if(b<248&&s.length<16)s+=RC[b%31];return s.match(/.{4}/g).join('-')}
let rcP='',rcNet='';
async function rcMake(c){
 c=typeof c=='string'&&c?c:rcCode();
 // 번호 창이 뜰 때까지 큰 공지가 끼어들지 않게 한다
 window.RCB=1;
 setTimeout(()=>{window.RCB=0},9000);
 try{await api('acct',{m:'rc',id:S.acct,k:await rcKey(c)})}catch(x){
  if(x.message=='slow')return toast('Please try again in a moment');
  // 같은 번호로 다시 보낸다. 서버에는 저장됐는데 답만 끊겼어도 번호가 어긋나지 않는다
  rcP=c;
  return sheet('<h2>Couldn\'t save your recovery code</h2><p>Check your internet connection and tap again. Until it\'s saved, your old code may not work.</p><button class="btn main wd" data-a="rcAgain">Try again</button>')
 }
 rcP='';
 sheet(`<h2>Write down your recovery code</h2><p>If you forget your password, you can reset it with this code.<br>We show it only once.</p><p class="rcc" translate="no">${c}</p><p class="muted">Take a screenshot or write it on paper. Don't share it with anyone.</p><button class="btn wd" data-a="rcCp" data-id="${c}">Copy</button><button class="btn main wd" data-a="close">I wrote it down</button>`)
}
const rcNew=()=>sheet('<h2>Get a new recovery code?</h2><p>A new code makes the old one stop working.</p><form data-tw="rcn"><label class="dn"><span class="pl">Current password</span><input name="pw0" type="password" maxlength="64" autocomplete="current-password" required></label><p class="ace" role="alert"></p><button class="btn main" style="width:100%">Get a new code</button></form><button type="button" class="lkp" data-a="acMan">Cancel</button>');
document.addEventListener('submit',async e=>{
 const F=e.target;
 if(F.dataset?.tw!='rcn')return;
 e.preventDefault();
 if(await acKey(S.acct,new FormData(F).get('pw0')||'')!=S.fk)return void(F.querySelector('.ace').textContent='The current password isn\'t right');
 rcMake()
});
const rcAsk=()=>sheet(`<h2>Reset your password</h2><form data-tw="rcv"><p class="muted">You need the recovery code you got when you made your account.</p><label class="dn"><span class="pl">ID</span><input name="id" maxlength="16" autocomplete="username" autocapitalize="none" spellcheck="false" required></label><label class="dn"><span class="pl">Recovery code</span><input name="rc" maxlength="24" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-2345-EFGH-6789" required></label><label class="dn"><span class="pl">New password</span><input name="pw1" type="password" maxlength="64" autocomplete="new-password" placeholder="At least 8 characters" required></label>${pwEye}<p class="ace" role="alert"></p><button class="btn main" style="width:100%">Set new password</button></form><button type="button" class="lkp" data-a="acIn">Back to log in</button>`);
document.addEventListener('submit',async e=>{
 const F=e.target;
 if(F.dataset?.tw!='rcv')return;
 e.preventDefault();
 const D=new FormData(F),id=acId(D.get('id')),n=D.get('pw1')||'',c=D.get('rc'),er=t=>{F.querySelector('.ace').textContent=t},b=F.querySelector('.btn'),x=pwBad(id,n);
 if(rcN(c).length!=16)return er('The recovery code has 16 letters and numbers');
 if(x)return er(x);
 er('');
 b.disabled=true;
 const tx=b.textContent;
 b.textContent='One moment';
 try{
  fkey();
  await api('acct',{m:'re',id,k:await acKey(id,n),r:await rcKey(c)});
  acSheet('in',id);
  rcAft=id;
  const f=$('form[data-tw=acct]');
  f.elements.pw.value=n;
  toast('Password changed');
  f.requestSubmit()
 }catch(q){
  b.disabled=false;
  b.textContent=tx;
  const m=q.message;
  if(m!='login'&&m!='slow')rcNet=id;
  er(m=='login'&&rcNet==id?'It may have just been changed. Try logging in with your new password':{login:'That ID or recovery code doesn\'t match',slow:'Too many tries, so let\'s take a short break. Please try again in 10 minutes'}[q.message]||'Please check your internet connection and tap again')
 }
});
// 개인정보 안내: 실제로 저장하고 보내는 것만 적는다. 저장하는 것이 바뀌면 여기도 고친다
const prv=()=>sheet(`<h2>Privacy</h2><h3>What stays on this phone</h3><p>Without an account, your knitting records, photos and patterns are saved only on this phone.</p><h3>If you make an account</h3><p>Your knitting records, photos and patterns are saved on the server. Other users can't see them. Your password is never sent to the server, and your ID and recovery code are kept only in scrambled form. We don't ask for an email or phone number.</p><h3>If you move into the village</h3><p>Other people can see your nickname, Wiggly, house, the pieces you hang up, and whether you're knitting now. Notes, posts and photos you share are saved on the server. What you say in the village isn't saved; only the last few lines are kept briefly so reports can be checked.</p><h3>What goes to other companies</h3><p>Our server runs on Cloudflare. When you add yarn from a photo, Anthropic's AI reads that one photo, and we don't save it on our server. For the weather outside the window, we send Open-Meteo the city you picked or a location rounded to about 10 km. Notifications go through your phone maker's service.</p><h3>When you want it deleted</h3><p>Delete your account or move out in Account and settings, and your house, records and photos are removed from the server. We don't use them for ads or sell them.</p><h3>If you're under 14</h3><p>Please ask a parent or guardian first and use it together.</p><p class="muted">If you have questions, use Send feedback. In effect from December 30, 2026</p>`);
Object.assign(WA,{prv,rcNew,rcAsk,rcAgain:()=>rcMake(rcP),async rcCp(c){try{await navigator.clipboard.writeText(c);toast('Copied. Please paste it somewhere safe')}catch(e){toast('Couldn\'t copy. Take a screenshot instead')}}});
Object.assign(WA,{acNew:()=>acSheet('new'),acIn:()=>acSheet('in')});
// 서버에 있는 내 집으로 들어간다 (열쇠, 로그인 둘 다)
function comeHome(r){
 S.town={id:r.id,f:r.f,s:r.s,n:r.n,gs:0};
 if(r.o)S.roof=r.o;
 S.me={...S.me,kind:r.k,color:r.c,cloth:r.cl,acc:r.ac};
 sent=JSON.stringify(putOut());
 sentT=Date.now();
 LV.hi=null;
 save();
 close();
 T.woods.clear();
 T.ask={};
 T.last=Math.max(T.last,r.f);
 tab='town';
 render();
 jump(r.f,r.s);
 onbEnd();
 toast(`Welcome, ${r.n}`)
}
document.addEventListener('submit',async e=>{
 const F=e.target;
 if(F.dataset?.tw!='acct')return;
 e.preventDefault();
 const D=new FormData(F),
 id=acId(D.get('id')),
 pw=D.get('pw')||'',
 nw=F.dataset.m=='new',
 er=t=>{F.querySelector('.ace').textContent=t},
 b=F.querySelector('.btn');
 if(!/^[0-9a-z가-힣ぁ-んァ-ヶー一-龠_]{2,12}$/.test(id))return er('Your ID should be 2–12 letters or numbers');
 if(nw&&pwBad(id,pw))return er(pwBad(id,pw));
 er('');
 b.disabled=true;
 const tx=b.textContent;
 b.textContent='One moment';
 const was=S.fk;
 try{
  const k=await acKey(id,pw);
  if(!nw&&S.town&&!S.acct&&!F.dataset.ok){F.dataset.ok=1;b.disabled=false;b.textContent='Log in anyway';return er('The home on this phone has no account. If you log in, you\'ll need its home key to return to it.')}
  fkey();
  const r=await api('acct',{m:nw?'new':'in',id,k});
  S.fk=k;
  S.acct=id;
  save();
  await dvAsk(1);
  const rc=nw||rcAft===id;
  rcAft=0;
  if(r.id&&!nw){comeHome(await api('me'));if(await bxStart()&&!bxEmpty(S))toast('Everything is back, records and all');if(rc)rcMake();return}
  if(!nw)S.town=null;
  await bxStart();
  if(!nw){LV.hi=null;save()}close();
  if(obx&&!obx.again){obx.s=9;onbDraw();if(rc)rcMake();return}if(obx)onbEnd();
  render();
  if(rc)rcMake();
  toast(nw?'Account created. Now you can come in from any phone':'Logged in. Now try building a home')
 }
 catch(x){
  if(S.fk!=was&&!S.acct)S.fk=was;
  b.disabled=false;
  b.textContent=tx;
  er({taken:'Someone already uses that ID. Want to try another?',login:'The ID or password isn\'t right',slow:'Too many tries, so let\'s take a short break. Please try again in 10 minutes',has:'This home already has an account',bad:'This ID can\'t be used. Please choose another'}[x.message]||'Please check your internet connection and tap again')
 }
});
let obx=null;
function needOnb(){return!S.opt.ob&&!S.town&&!S.projects.length&&!S.yarns.length}
// 앱을 지웠다 깔아도 기록이 폰에 남아 있으면 처음 화면을 건너뛰므로, 계정이 없는 사람에게는 한 번 로그인 화면을 보여준다
function needLg(){return!needOnb()&&!S.acct&&!S.opt.lg}
function onbEnd(){S.opt.ob=S.opt.lg=1;save();obx=null;if(typeof nav=='function')nav();const e=$('#onb');if(e){e.classList.add('bye');setTimeout(()=>e.remove(),320)}}
function onb(){
 const again=needLg();
 if(!needOnb()&&!again)return;
 obx={s:0,n:'',again};
 if(!isD(S.me.kind))S.me.kind=DOOS[0][0];
 const e=document.createElement('section');
 e.id='onb';
 e.setAttribute('aria-label','Start Knitwood');
 document.body.append(e);
 onbDraw()
}
function onbDraw(){
 const e=$('#onb');
 if(typeof nav=='function')setTimeout(nav);
 if(!e||!obx)return;
 const s=obx.s,
 me=()=>`<svg viewBox="-68 -162 136 178">${critter(S.me.kind,S.me.color,{knit:true,yarn:'#8FB3CC',len:20})}</svg>`,
 l=[...S.doos.slice(0,1).map(d=>[d.k,d.n]),...DOOS].slice(0,8);
 e.className='s'+s;
 e.innerHTML=s==0?`<canvas class="oh" aria-hidden="true"></canvas><div class="olg" role="group" aria-label="Language">${LANGS.map(([k,n])=>`<button data-a="lang" data-id="${k}" lang="${k}" aria-pressed="${k==LANG}">${n}</button>`).join('')}</div><div class="ob"><p class="owh">Learn, count rows, knit together</p>${obx.again?'<button class="btn main" data-a="acNew">Create account to protect records</button><button class="btn obl" data-a="acIn">Log in</button><button class="ol" data-a="oNext">Continue without account</button>':'<button class="btn main" data-a="oNext">Start</button><button class="btn obl" data-a="acIn">Log in</button>'}${isApp()?'':'<button class="oin" data-a="install">Install app</button>'}</div>`:
 s==9?`<header><button class="obk" data-a="oBack" aria-label="Behind"><svg viewBox="0 0 24 24"><path d="M14.500 5.500L8 12l6.500 6.500"/></svg></button></header><div class="oc ogc"><h1>Welcome to Knitwood</h1><p>What shall we do first?</p><div class="ogl">${OGL.map(([k,a,b])=>`<button class="ogo" data-a="oGo" data-id="${k}"><span class="ogi">${OGO[k]}</span><span class="ogt"><b>${a}</b><small>${b}</small></span></button>`).join('')}</div><p class="ogn">You can find the rest in the tabs below anytime</p></div>`:
 `<header><button class="obk" data-a="oBack" aria-label="Behind"><svg viewBox="0 0 24 24"><path d="M14.500 5.500L8 12l6.500 6.500"/></svg></button><div class="odot" role="img" aria-label="Step ${s} of 3">${[1,2,3].map(i=>`<i class="${i<=s?'on':''}"></i>`).join('')}</div></header><div class="oc">${
 s==1?`<h1>Choose your name<br>for Knitwood</h1><p>A nickname is better than your real name. You can change it once later.</p><input id="on" maxlength="8" autocomplete="off" enterkeyhint="next" placeholder="e.g. Yarnball" value="${esc(obx.n)}" aria-label="Name"><small id="onc">${obx.n.length}/8</small><p class="nmm" id="nmm" role="status"></p>`:
 s==2?`<h1>Let's make<br>${esc(obx.n)}'s Wiggly</h1><p>Wobbly lines are fine. We'll smooth them out for you.</p><div class="ome">${me()}</div><button class="btn on" data-a="oDraw">${S.doos.some(d=>d.k==S.me.kind)?'Edit drawing':'Draw my own'}</button><p class="opl">Or pick one here</p><div class="opk">${l.map(([k,n])=>`<button data-a="oPick" data-id="${esc(k)}" aria-label="${esc(n)}" aria-pressed="${k==dMap(S.me.kind)}">${dFace(k)}</button>`).join('')}</div>`:
 `<h1>Pick the hat house<br>you'd like to live in</h1><p>You can decorate the inside after you move in.</p><div class="oho"><svg viewBox="-70 -156 140 172">${hutS(S.roof||ROOF[0],1).replace(/<\/?svg[^>]*>/g,'')}</svg>${me()}</div><div id="oroof">${ROOF.map(c=>`<button data-a="oRoof" data-id="${c}" aria-label="Home color" aria-pressed="${c==(S.roof||ROOF[0])}"><canvas width="4" height="4" data-c="${c}"></canvas></button>`).join('')}</div><p class="onote">Once you move in, people in Knitwood can see your nickname, Wiggly, displayed projects, and whether you're knitting now. Photos stay hidden until you turn them on, and you can move out anytime.</p>`}</div><div class="ob"><button class="btn main" data-a="oNext" ${s==1&&!obx.n.trim()?'disabled':''}>${s==3?'Enter Knitwood':'Next'}</button>${s==3?'<button class="ol" data-a="oAlone">Try it on my own first</button>':''}</div>`;
 for(const c of e.querySelectorAll('#oroof canvas')){const x=c.getContext('2d');x.fillStyle=c.dataset.c;x.fillRect(0,0,4,4)}
 if(s==0){
  const c=e.querySelector('.oh'),i=new Image();
  i.onload=()=>{
   const d=dpr(),W=c.clientWidth,H=c.clientHeight,x=c.getContext('2d');
   c.width=W*d;
   c.height=H*d;
   x.fillStyle='#C9DFA6';
   x.fillRect(0,0,c.width,c.height);
   const w=Math.min(W,460,H*i.width/i.height)*d;
   x.drawImage(i,(c.width-w)/2,(c.height-w*i.height/i.width)/2,w,w*i.height/i.width)
  };
  i.src=LANG=='ko'?'hello.jpg?v=225':'hello.'+LANG+'.jpg?v=225'
 }else fillImgs(e)
}
document.addEventListener('input',e=>{
 if(e.target.id=='on'&&obx){obx.n=e.target.value;$('#nmm').textContent='';$('#onc').textContent=obx.n.length+'/8';$('#onb [data-a=oNext]').disabled=!obx.n.trim()}
});
document.addEventListener('keydown',e=>{if(e.target.id=='on'&&e.key=='Enter'&&!e.isComposing&&obx?.n.trim())WA.oNext()});
const OGL=[['learn','I\'m new to this','Follow the pictures one move at a time'],['knit','I\'m making something','Count rows and note your time and yarn'],['town','I want to knit with others','Make a Wiggly and a house, then go visiting']];
Object.assign(WA,{
 oBack(){obx.s=obx.s==1?9:obx.s==9?0:obx.s-1;onbDraw()},
 // 배우러 온 사람은 이름과 집을 묻지 않고 바로 첫 수업으로 간다. 마을은 나중에 뜨숲 탭에서
 oGo(k){
  hap('tick');
  if(k=='town'){obx.s=1;return onbDraw()}
  onbEnd();
  tab='home';
  render();
  k=='learn'?A.edGo(0):A.editP()
 },
 oPick(k){S.me.kind=k;save();onbDraw()},
 oRoof(c){S.roof=c;save();onbDraw()},
 oDraw(){const i=S.doos.findIndex(d=>d.k==S.me.kind);i>=0?dOpen(dDec(S.me.kind)||[],S.doos[i].n,i):dOpen([],obx.n)},
 oAlone(){S.me.name=obx.n;onbEnd();tab='home';render()},
 async oNext(){
  if(obx.again)return onbEnd();
  if(!obx.s){obx.s=9;return onbDraw()}
  if(obx.s<3){
   obx.n=obx.n.trim();
   if(obx.s==1){
    const b=$('#onb [data-a=oNext]');
    b.disabled=true;
    let r;
    try{r=await api('name?q='+encodeURIComponent(obx.n))}catch(e){}if(!obx||obx.s!=1)return;
    b.disabled=!1;
    if(r?.bad||r?.taken){hap('no');$('#nmm').textContent=r.bad?'This name can\'t be used. Please try another':takenT(r);return $('#on').focus()}
    if(r?.n)obx.n=r.n
   }
   obx.s++;
   return onbDraw()
  }
  const b=$('#onb [data-a=oNext]');
  b.disabled=true;
  b.textContent='Moving in';
  try{await moveIn(obx.n,S.roof);onbEnd()}catch(x){b.disabled=false;b.textContent='Enter Knitwood';if(x.message=='name'){obx.s=1;onbDraw()}oops(x)}
 }
});
/* ---------- 모임터 온기: 같이 뜬 단수만큼 가운데가 밝아진다. 자리의 것이라 누가 일어나도 줄지 않는다 ---------- */
const FR={n:0,v:0,sp:[],at:new Map(),pt:0,hop:0,ok:0},FRM=[10,30,60,100];
function fireNew(){FR.n=FR.v=0;FR.sp=[];FR.at.clear();FR.pt=FR.hop=0;FR.ok=0}
const fireLv=()=>Math.min(1,FR.v/100),
fireZ=now=>1+fireLv()*.22+(now-FR.pt<420?Math.sin((now-FR.pt)/420*Math.PI)*.07:0),
fireHop=(now,s)=>{const u=now-FR.hop-s*70;return FR.hop&&u>0&&u<760?Math.abs(Math.sin(u/380*Math.PI))*9:0};
// 고비를 넘으면 한 줄로 알린다. 100단부터는 100단마다 다 같이 뛴다
function fireStep(a,b){
 if(b<=a)return;
 const m=FRM.filter(q=>a<q&&b>=q).pop(),h=Math.floor(b/100)>Math.floor(a/100);
 if(h){FR.hop=performance.now();hap('win')}
 if(!m&&!h)return;
 toast(m==10?'10 rows together. It\'s warming up':m==30?'30 rows together. Getting cozy':m==60?'60 rows together. It\'s glowing all around':`${Math.floor(b/100)*100} row${(Math.floor(b/100)*100)==1?'':'s'} together. Everybody hop!`)
}
function fireAdd(id,k){
 const a=FR.at.get(id),now=performance.now();
 for(let i=0;i<Math.min(3,k);i++)FR.sp.push({a:a?[a[0],a[1]]:null,c:a?.[2]||'#FFD98A',t:now+i*130});
 if(id=='me'){const o=FR.n;FR.n+=k;fireStep(o,FR.n)}
}
// 서버가 알려 준 값이 맞는 값이다. 처음 앉았을 때는 이미 쌓인 만큼 조용히 받는다
function fireSet(n,l){
 if(n==null)return;
 if(!FR.ok){FR.ok=1;FR.n=FR.v=n;return}if(n>FR.n){const b=(l||[]).filter(h=>String(h.id).startsWith('cocofolk')&&h.on);if(b.length)fireAdd(b[0].id,n-FR.n)}
 const o=FR.n;
 FR.n=n;
 fireStep(o,n)
}
function fireGet(q){
 if(T.camp==null||!Array.isArray(q))return;
 const[id,n,d]=q,mine=id==S.town?.id;
 if(d>0&&!mine)fireAdd(id,d);
 if(!FR.ok){FR.ok=1;FR.v=n}const o=FR.n;
 FR.n=n;
 if(!mine||n<o)fireStep(o,n);
 else fireStep(Math.min(o,n),n)
}
function fireFx(x,cx,cy,t,now,lab){
 FR.v+=(FR.n-FR.v)*.08;
 const L=fireLv(),R=70+L*120,g=x.createRadialGradient(cx,cy-34,4,cx,cy-34,R),A=.1+L*.3+(now-FR.pt<420?.08:0);
 g.addColorStop(0,rgbs('#FFE2A0',A));
 g.addColorStop(.55,rgbs('#FFC37A',A*.45));
 g.addColorStop(1,'#FFC37A00');
 x.fillStyle=g;
 x.beginPath();
 x.ellipse(cx,cy-20,R*1.25,R*.8,0,0,7);
 x.fill();
 if(FR.n>0)lab.push([`${FR.n} row${(FR.n)==1?'':'s'} together`,cx,cy-122-L*18,13.5,'#FFE9B0','#4B3345'])
}
function fireSp(x,cx,cy,now){
 const tx=cx,ty=cy-30;
 FR.sp=FR.sp.filter(q=>now-q.t<700);
 for(const q of FR.sp){
  const u=(now-q.t)/620;
  if(u<0)continue;
  if(u>=1){if(!q.d){q.d=1;FR.pt=now}continue}
  const a=q.a||[cx,cy+40],e=u*u*(3-2*u),X=a[0]+(tx-a[0])*e,Y=a[1]+(ty-a[1])*e-Math.sin(u*Math.PI)*34;
  x.fillStyle=rgbs('#FFE9A8',.35);
  x.beginPath();
  x.arc(X,Y,7,0,7);
  x.fill();
  x.fillStyle=mix(q.c,'#ffffff',.35);
  x.beginPath();
  x.arc(X,Y,3.6,0,7);
  x.fill();
  x.fillStyle='#FFFBE6';
  x.beginPath();
  x.arc(X-1,Y-1,1.5,0,7);
  x.fill()
 }
 if(FR.hop&&now-FR.hop<1600){
  const u=(now-FR.hop)/1600;
  for(let i=0;i<14;i++){
   const k=i*2.4,X=cx+Math.sin(k)*(18+u*70)*(.5+i%3*.3),Y=ty-u*(60+i%5*14)+Math.cos(k)*6;
   x.fillStyle=rgbs(i%2?'#FFD36B':'#FFF1C4',1-u);
   x.beginPath();
   x.arc(X,Y,2.6-u*1.4,0,7);
   x.fill()
  }
 }
}
