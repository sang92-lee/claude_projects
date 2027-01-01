/* ---------- 모임터: 같이 모여 앉아 뜨는 곳. 곳마다 소리와 분위기가 다르다 ---------- */
const CAMPS=[
 {n:'모닥불 모임터',m:'장작 타는 소리',s:'fire',sky:['#2B2752','#6E4A78'],hill:'#3D3A5E',gr:'#5A6A50',mat:'#B98463',dark:1},
 {n:'벚꽃 그늘',m:'새소리와 꽃잎',s:'birds',sky:['#BFE0EC','#FBE3E6'],hill:'#C9DFB0',gr:'#CFE0A8',mat:'#F7C6D0'},
 {n:'파라솔 그늘',m:'파도 소리',s:'lake',sky:['#F2A98C','#FBE0B4'],hill:'#B98A86',gr:'#E3CF9C',mat:'#F3BFA4'},
 {n:'눈 오는 마당',m:'포근한 바람 소리',s:'snow',sky:['#8FA6C6','#DCE6EF'],hill:'#C3D2E0',gr:'#F1F5F9',mat:'#E58A7A'},
 {n:'비 오는 처마',m:'빗소리',s:'rain',sky:['#6F8396','#A9B8BA'],hill:'#7C9484',gr:'#8FA684',mat:'#C99368'},
 {n:'별 언덕',m:'풀벌레와 별',s:'night',sky:['#15173C','#46407E'],hill:'#2A2C58',gr:'#3B5570',mat:'#8F82C4',dark:1},
 {n:'귤 평상',m:'화로 타는 소리',s:'fire',mat:FOREST.mat[0]},
 {n:'양떼 쉼터',m:'바람과 방울 소리',s:'bell',mat:FOREST.mat[1]}
];
const campNow=()=>T.camp!=null?CAMPS[T.camp].s:T.amb,EMO=['안녕하세요','예뻐요','힘내요','졸려요','다 떴어요'];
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
   if(q)q.innerHTML=`<i></i>${d.l.length+1}명`;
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
 else if(T.arm&&q[0]<78){if(S.town)campIn(q[1],q[2]);else{T.arm=0;toast('이사 오면 여기 같이 앉을 수 있어요')}}
}
const ambVol=()=>{const p=play.amb;if(p)p.g.gain.setTargetAtTime((p.v0||.5)*(T.camp==null&&T.amb?T.amp**1.6:1),ac().currentTime,.25)};
function campIn(i,d){
 i=+i;
 if(S.town)fireNew();
 if(!S.town){joinSheet();return toast('집이 생기면 모임터에 앉을 수 있어요')}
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
 campBits(`<div class="tw1"><b>${C.n}</b><small><i></i>둘러앉은 ${(T.pp?.length||0)+1}명</small></div>`,`<button class="gear" data-a="cMute" aria-label="모임터 소리 ${S.opt.cq?'켜기':'끄기'}"><svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10z"/>${S.opt.cq?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 9q3 3 0 6M19.500 6.500q5 5.500 0 11"/>'}</svg></button>`,
 `<div class="twb cbar">${p?`<button class="tg${on?' on':''}" data-a="timer" aria-label="${on?'쉬기':'뜨기 시작'}">${ic(on?'stop':'play')}${on?`<span class="tm">${clock(running())}</span>`:'시작'}</button><button class="rw" data-a="pickP"><small>${esc(p.name)}</small><b>${Math.round(p.rows*10)/10}${U(p)}</b></button><button class="pm" data-a="cDec" aria-label="하나 빼기">${ic('minus')}</button><button class="pm pl1" data-a="cRow" aria-label="하나 더하기">${ic('plus')}</button>`:'<button class="btn main" data-a="editP" style="flex:1">뜰 작품 고르기</button>'}</div>`);
 b.querySelector('.cside')?.remove();
 b.insertAdjacentHTML('beforeend',`<div class="cside"><div class="emo" ${T.emo?'':'hidden'}>${EMO.map((e,i)=>`<button data-a="cEmo" data-id="${i}">${e}</button>`).join('')}</div><button class="rb" data-a="tkOpen" aria-label="말하기">${ic('talk')}<i class="dot tkn" ${TK.nw?'':'hidden'}></i></button><button class="rb" data-a="cSay" aria-label="한마디 하기" aria-expanded="${!!T.emo}">${ic('smile')}</button><button class="rb" data-a="cOut" aria-label="일어나기">${ic('up')}</button></div>`);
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
const tags=[],KN={scarf:'목도리',hat:'모자',mitten:'장갑',sock:'양말',sweater:'스웨터',vest:'조끼',bag:'가방',blanket:'담요',shawl:'숄',toy:'인형',coaster:'코스터'};
// 이름표: 이름, 뜨는 중이면 초록 점과 시간
function tagDraw(x,k){
 for(const[h,X,Y,me]of tags){
  const on=h.on,
  s=me?S.timer?running():0:on&&h.t0?(Date.now()-h.t0)/1e3:0,
  sub=(/^cocofolk/.test(h.i||h.id||'')&&typeof FKN=='string'?FKN+' ':'')+(on?clock(s):'쉬는 중'),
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
  who({k:S.me.kind,c:S.me.color,cl:S.me.cloth,ac:S.me.acc,y:pcol(p),hk:/코바늘|crochet|かぎ針/i.test(p?.needle||''),on:!!knOn(),n:S.town?.n||'나'},cx,cy+70,1,0)
 }
 if(T.camp==null)lab.push([C.n+(nn?` ${nn}명`:''),cx,cy+(l.length>4?124:112),15,'#FFE9B0'])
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
const keyShow=()=>sheet(`<h2>내 집 열쇠</h2><p class="muted">폰을 바꾸거나 앱을 다시 깔았을 때 이 열쇠를 넣으면 내 집으로 돌아올 수 있어요. 열쇠를 아는 사람은 내 집을 바꿀 수 있으니 혼자만 간직해 주세요.</p><textarea id="ktx" readonly rows="2" aria-label="내 집 열쇠">${S.fk}</textarea><button class="btn main" style="width:100%;margin-top:12px" data-a="kCopy">열쇠 복사하기</button><p class="muted" style="margin-top:14px">열쇠로는 집과 꼬물이만 돌아와요. 뜨개 기록까지 지키려면 계정을 만들어 주세요.</p>`),
keyAsk=()=>sheet(`<h2>집 열쇠로 돌아가기</h2><form data-tw="key"><p class="muted">예전 폰의 뜨숲에서 내 집, 집 열쇠 보기를 누르면 나와요.</p><textarea name="k" rows="2" aria-label="집 열쇠" autocomplete="off" required></textarea><button class="btn main" style="width:100%;margin-top:12px">내 집으로 돌아가기</button></form>`);
document.addEventListener('submit',async e=>{
 if(e.target.dataset?.tw!='key')return;
 e.preventDefault();
 const k=new FormData(e.target).get('k').replace(/\s/g,'').toLowerCase(),was=S.fk;
 if(!/^[0-9a-f]{48}$/.test(k))return toast('열쇠가 조금 달라요. 처음부터 끝까지 붙여넣어 주세요');
 S.fk=k;
 try{const r=await api('me');S.acct='';comeHome(r)}catch(x){S.fk=was;x.message=='net'?oops(x):toast('이 열쇠로 지은 집을 못 찾았어요')}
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
 async kCopy(){try{await navigator.clipboard.writeText(S.fk);toast('복사했어요. 안전한 곳에 붙여 두세요')}catch(e){$('#ktx').select()}}
});
