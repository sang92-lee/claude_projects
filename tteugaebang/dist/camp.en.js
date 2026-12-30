/* ---------- 모임터: 같이 모여 앉아 뜨는 곳. 곳마다 소리와 분위기가 다르다 ---------- */
const CAMPS=[
 {n:'Campfire circle',m:'Crackling firewood',s:'fire',sky:['#2B2752','#6E4A78'],hill:'#3D3A5E',gr:'#5A6A50',mat:'#B98463',dark:1},
 {n:'Blossom shade',m:'Birdsong and petals',s:'birds',sky:['#BFE0EC','#FBE3E6'],hill:'#C9DFB0',gr:'#CFE0A8',mat:'#F7C6D0'},
 {n:'Parasol shade',m:'Ocean waves',s:'lake',sky:['#F2A98C','#FBE0B4'],hill:'#B98A86',gr:'#E3CF9C',mat:'#F3BFA4'},
 {n:'Snowy yard',m:'Soft, cozy wind',s:'snow',sky:['#8FA6C6','#DCE6EF'],hill:'#C3D2E0',gr:'#F1F5F9',mat:'#E58A7A'},
 {n:'Rainy eaves',m:'Rain',s:'rain',sky:['#6F8396','#A9B8BA'],hill:'#7C9484',gr:'#8FA684',mat:'#C99368'},
 {n:'Starry hill',m:'Crickets and stars',s:'night',sky:['#15173C','#46407E'],hill:'#2A2C58',gr:'#3B5570',mat:'#8F82C4',dark:1}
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
  if(v=='lake'){const s=(p,o)=>Math.max(0,Math.sin(W*(t/p+o)))**2.2;a[i]=l*.5+q*(.04+.34*s(6.5,0)+.22*s(8.7,.4))}else a[i]=l*(v=='night'?.35:.5)
 }
 const ring=(at,len,fn)=>{const o=at*sr|0;for(let i=0;i<len*sr&&o+i<L;i++)a[o+i]+=fn(i/sr)};
 if(v=='night')for(const[hz,p,g]of[[3900,1.15,.03],[4350,1.7,.02],[3350,2.6,.018]])for(let s=Math.random();s<25;s+=p*(.85+Math.random()*.4))for(let j=0;j<3;j++)ring(s+j*.075,.055,t=>Math.sin(W*hz*t)*Math.sin(Math.PI*t/.055)**2*g);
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
async function campsGet(){
 if(T.campsB||Date.now()-T.campsT<20000)return;
 T.campsB=1;
 T.campsT=Date.now();
 try{const q=await api('camps');for(const l of q.l)for(const h of l)h.t0=Date.now()-(h.tm||0)*1e3;T.camps=q}catch(e){}finally{T.campsB=0}
}
setInterval(()=>{if(typeof tab!='undefined'&&tab=='town'&&T.camp==null&&!document.hidden&&!$('#sheet').open)campsGet()},5000);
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
 campBits(`<div class="tw1"><b>${C.n}</b><small><i></i>${(T.pp?.length||0)+1} here</small></div>`,`<button class="gear" data-a="cMute" aria-label="Turn circle sound ${S.opt.cq?'On':'Off'}"><svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10z"/>${S.opt.cq?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 9q3 3 0 6M19.500 6.500q5 5.500 0 11"/>'}</svg></button>`,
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
const SEAT=[[-58,-62],[58,-62],[-138,-34],[138,-34],[-86,58],[86,58]],BACKZ=[0,1.15,1.05,.82,1.1,1.05];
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
   const e=(rx,ry,c,Y=0)=>{x.fillStyle=c;x.beginPath();x.ellipse(cx,cy-5+Y,rx,ry,0,0,7);x.fill()};
   e(186,118,mix(C.mat,'#ffffff',.5));
   e(174,107,mix(C.mat,'#4a3040',.18),4);
   e(174,106,C.mat);
   x.strokeStyle=mix(C.mat,'#ffffff',.5);
   x.lineWidth=4;
   x.setLineDash([9,8]);
   x.beginPath();
   x.ellipse(cx,cy-5,163,96,0,0,7);
   x.stroke();
   x.setLineDash([]);
   x.strokeStyle=mix(C.mat,'#ffffff',.3);
   x.lineWidth=3;
   x.beginPath();
   x.ellipse(cx,cy-5,66,36,0,0,7);
   x.stroke()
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
   img(art('ce'+ci,()=>`<svg viewBox="-86 -114 172 134">${ci==0?LAND[0]():ci>3?lampS:teaS}</svg>`,172,134),0,0,-86,-114,172,134,(ci?.62:.95)*(here?fireZ(now):1));
   x.restore();
   if(here)fireSp(x,cx,cy,now)
  }
 ]);
 const Z=.6,
 who=(h,X,Y,me,s)=>{
  const ph=s*1.7,sd=X<cx||me?-1:1;
  I.push([
   Y,
   ()=>{
    const cu=['#F3B7B0','#BFD8C2','#F6D58E','#C9BCE4','#A9CCE3','#F0A98C','#E9C9A6'][s%7];
    // 방석
    x.fillStyle='#3a203326';
    x.beginPath();
    x.ellipse(X,Y+5,37,12,0,0,7);
    x.fill();
    x.fillStyle=mix(cu,'#4a3040',.25);
    x.beginPath();
    x.ellipse(X,Y+2,34,11,0,0,7);
    x.fill();
    x.fillStyle=cu;
    x.beginPath();
    x.ellipse(X,Y-1,34,10.5,0,0,7);
    x.fill();
    x.strokeStyle='#ffffff88';
    x.lineWidth=1.4;
    x.setLineDash([3,3]);
    x.beginPath();
    x.ellipse(X,Y-1,29,7.6,0,0,7);
    x.stroke();
    x.setLineDash([]);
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
    fr=napFr(nz,t,ph,(t*.29+ph*.37)%1<.045?2:go?Math.floor(bt)%2:gk=='tug'&&ge>.25?(sd<0?4:5):gk=='look'&&ge>.3?3:0),
    nod=go?Math.sin(bt*Math.PI)*.8:gk=='look'?0:gk=='cnt'?Math.abs(Math.sin(gu*Math.PI*4))*2.8*Math.min(1,ge*3):0,
    lean=nz?0:gk=='tug'?-sd*ge*.085:gk=='look'?sd*ge*.05:0,
    br=1+Math.sin(t*1.5+ph)*.008,
    hop=me&&T.bump&&now-T.bump<360?Math.sin((now-T.bump)/360*Math.PI)*9:0;
    x.save();
    x.translate(X,Y-2-hop-(here?fireHop(now,s):0));
    x.rotate(Math.sin(t*.8+ph)*.012+lean);
    x.scale(1,br);
    napPose(x,nz,t,ph);
    x.drawImage(a,b*fr,0,b,a.height,BOX[0]*Z,BOX[1]*Z+nod,BOX[2]*Z,BOX[3]*Z);
    x.restore();
    napFx(x,nz,X+10,Y-68,t,ph,1.1);
    // 실뭉치에서 손까지 이어진 실. 한 번 당길 때마다 실뭉치가 구른다
    const pull=go?Math.max(0,Math.sin(bt*Math.PI/2))**6:gk=='tug'?Math.abs(Math.sin(gu*Math.PI*2))*ge*1.7:0,
    bx=X+sd*31+pull*sd*-2,
    by=Y+3-pull*2,
    tg=gk=='tug'&&ge>.25&&!nz,
    hx=X+sd*(tg?30:9)*Z,
    hy=Y-(tg?38:34)*Z;
    for(const[c,w]of[[mix(h.y,'#3a1a28',.45),2.6],[h.y,1.5]]){
     x.strokeStyle=c;
     x.lineWidth=w;
     x.beginPath();
     x.moveTo(bx-sd*3,by-6);
     x.quadraticCurveTo(X+sd*25,Y-8-pull*9+Math.sin(t*1.2+ph),hx,hy);
     x.stroke()
    }
    x.save();
    x.translate(bx,by);
    x.rotate((go||gk=='tug'?Math.floor(bt/2)*.5+pull*.5:ph)*sd);
    x.fillStyle=h.y;
    x.beginPath();
    x.arc(0,0,8.500,0,7);
    x.fill();
    x.strokeStyle=mix(h.y,'#3a1a28',.4);
    x.lineWidth=1.500;
    x.stroke();
    x.lineWidth=1;
    for(const q of[-4,0,4]){x.beginPath();x.moveTo(-6.500,q-2);x.quadraticCurveTo(0,q-5,6.500,q);x.stroke()}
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
const MOOD=['#8E86C4','#FFF1F2','#FFDDBE','#EDF2FA','#B9C6D0','#767ABF'],
rgbs=(c,a)=>c+Math.round(Math.max(0,Math.min(1,a))*255).toString(16).padStart(2,'0');
function campMood(x,q,t,dt){
 const want=T.camp!=null?1:q&&T.amb?T.amp:0;
 if(q&&want)T.mc=T.camp??q[1];
 T.md=(T.md||0)+(want-(T.md||0))*Math.min(1,dt*3);
 const A=T.md;
 if(A<.02)return;
 const i=T.mc,k=T.u*T.d,W=T.vw,H=T.vh,R=rnd(5),X0=T.cx,Y0=T.cy,d=q?.[2],night=skyHour()==22;
 x.setTransform(k,0,0,k,0,0);
 if(!night){x.globalCompositeOperation='multiply';x.fillStyle=mix('#ffffff',MOOD[i],A*.3);x.fillRect(0,0,W,H);x.globalCompositeOperation='source-over'}
 const dot=(X,Y,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(X,Y,r,0,7);x.fill()};
 if(d&&(i==0||i>3)){
  const cx=d.x-X0,
  cy=d.y-Y0-14,
  r=(i==0?215:150)*(1+(i?0:Math.sin(t*9)*.025+Math.sin(t*14.3)*.02)),
  g=x.createRadialGradient(cx,cy,4,cx,cy,r),
  c=i==0?'#FFB65A':'#FFE08A';
  g.addColorStop(0,rgbs(c,.42*A));
  g.addColorStop(.4,rgbs(c,.17*A));
  g.addColorStop(1,rgbs(c,0));
  x.fillStyle=g;
  x.fillRect(cx-r,cy-r,r*2,r*2)
 }
 if(!t)return;
 const N=[18,30,3,64,80,70][i];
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
const acMan=()=>sheet(`<h2>Manage account</h2><p class="muted">Logged in as ${esc(S.acct)}.</p><div class="grp">${bxRow(1)}${gon('acIdS','Change ID','The name you log in with')}${gon('acPw','Change password','This logs you out on your other phones')}${gon('acOut','Log out','Saves your records first')}</div><button class="lk" data-a="acDel" style="display:block">Delete account</button>`);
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
const acOut=()=>sheet(`<h2>Log out?</h2><p>We'll save your current records to your account first. Even if you clear them from this phone, they'll come back when you log in again.</p><button class="btn main" style="width:100%;margin-bottom:12px" data-a="acOut2" data-id="keep">Log out, keep records on phone</button><button class="btn" style="width:100%;margin-bottom:12px" data-a="acOut2" data-id="wipe">Log out and clear this phone</button><button class="lk" data-a="close" style="display:block">Cancel</button>`);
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
const acDel=()=>sheet(`<h2>Delete your account?</h2><p>Your home, knit pals, gifts, and the records and photos saved to your account will all be deleted from the server. This can't be undone. Records on this phone will stay.</p><button class="btn bad" style="width:100%" data-a="twLeave">Delete account</button><button class="lk" data-a="close" style="display:block">Cancel</button>`);
Object.assign(WA,{acMan,acIdS,acPw,acOut,acOut2,acDel});
const acSheet=(m,id='')=>sheet(`<h2>${m=='new'?S.town?'Create an account for my home':'Create account':'Log in'}</h2><form data-tw="acct" data-m="${m}"><p class="muted">${m=='new'?(bxEmpty(S)?'Even if you change phones, this ID brings back your home and records.':'Your current records stay as they are and are saved to your account too. They\'ll come back even if you change phones.'):'Enter the ID and password you signed up with. An ID can be used in one place at a time, so logging in here will close it everywhere else.'}</p><label class="dn"><span class="pl">ID</span><input name="id" maxlength="16" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="${m=='new'?'2–12 letters or numbers':''}" value="${esc(id)}" required></label><label class="dn"><span class="pl">Password</span><input name="pw" type="password" maxlength="64" autocomplete="${m=='new'?'new':'current'}-password" placeholder="${m=='new'?'At least 8 characters':''}" required></label>${pwEye}<p class="ace" role="alert"></p><button class="btn main" style="width:100%">${m=='new'?'Create account':'Log in'}</button></form>${m=='new'?'<p class="muted" style="margin-top:12px">If you forget your password, we can\'t recover it. Please choose one you don\'t use anywhere else. Your knitting records, photos, and patterns are saved to your account too, and only you can see them.</p>':''}<button class="lk" data-a="${m=='new'?'acIn':'acNew'}" style="display:block">${m=='new'?'I already have an account':'I don\'t have an account'}</button>${m=='new'?'':'<button class="lk" data-a="kAsk" style="display:block">Return with home key</button>'}`);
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
  if(r.id&&!nw){comeHome(await api('me'));if(await bxStart()&&!bxEmpty(S))toast('Everything is back, records and all');return}
  if(!nw)S.town=null;
  await bxStart();
  if(!nw){LV.hi=null;save()}close();
  if(obx&&!obx.again){obx.s=1;return onbDraw()}if(obx)onbEnd();
  render();
  toast(nw?'Account created. Now you can come in from any phone':'Logged in. Now try building a home')
 }
 catch(x){
  if(S.fk!=was&&!S.acct)S.fk=was;
  b.disabled=false;
  b.textContent=tx;
  er({taken:'Someone already uses that ID. Want to try another?',login:'The ID or password isn\'t right',slow:'Too many tries, so let\'s take a short break. Please try again in 10 minutes',has:'This home already has an account'}[x.message]||'Please check your internet connection and tap again')
 }
});
let obx=null;
function needOnb(){return!S.opt.ob&&!S.town&&!S.projects.length&&!S.yarns.length}
// 앱을 지웠다 깔아도 기록이 폰에 남아 있으면 처음 화면을 건너뛰므로, 계정이 없는 사람에게는 한 번 로그인 화면을 보여준다
function needLg(){return!needOnb()&&!S.acct&&!S.opt.lg}
function onbEnd(){S.opt.ob=S.opt.lg=1;save();obx=null;const e=$('#onb');if(e){e.classList.add('bye');setTimeout(()=>e.remove(),320)}}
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
 if(!e||!obx)return;
 const s=obx.s,
 me=()=>`<svg viewBox="-68 -162 136 178">${critter(S.me.kind,S.me.color,{knit:true,yarn:'#8FB3CC',len:20})}</svg>`,
 l=[...S.doos.slice(0,1).map(d=>[d.k,d.n]),...DOOS].slice(0,8);
 e.className='s'+s;
 e.innerHTML=s==0?`<canvas class="oh" aria-hidden="true"></canvas><div class="olg" role="group" aria-label="Language">${LANGS.map(([k,n])=>`<button data-a="lang" data-id="${k}" lang="${k}" aria-pressed="${k==LANG}">${n}</button>`).join('')}</div><div class="ob"><button class="btn main" data-a="acNew">${obx.again?'Create account to protect records':'Create account and start'}</button><button class="btn obl" data-a="acIn">Log in</button><button class="ol" data-a="oNext">${obx.again?'Continue without account':'Start without account'}</button>${isApp()?'':'<button class="oin" data-a="install">Install app</button>'}</div>`:
 `<header><button class="obk" data-a="oBack" aria-label="Behind"><svg viewBox="0 0 24 24"><path d="M14.500 5.500L8 12l6.500 6.500"/></svg></button><div class="odot" role="img" aria-label="Step ${s} of 3">${[1,2,3].map(i=>`<i class="${i<=s?'on':''}"></i>`).join('')}</div></header><div class="oc">${
 s==1?`<h1>Choose your name<br>for Knitwood</h1><p>A nickname is better than your real name. You can change it once later.</p><input id="on" maxlength="8" autocomplete="off" enterkeyhint="next" placeholder="e.g. Yarnball" value="${esc(obx.n)}" aria-label="Name"><small id="onc">${obx.n.length}/8</small><p class="nmm" id="nmm" role="status"></p>`:
 s==2?`<h1>Let's make<br>${esc(obx.n)}'s Wiggly</h1><p>Wobbly lines are fine. We'll smooth them out for you.</p><div class="ome">${me()}</div><button class="btn on" data-a="oDraw">${S.doos.some(d=>d.k==S.me.kind)?'Edit drawing':'Draw my own'}</button><p class="opl">Or pick one here</p><div class="opk">${l.map(([k,n])=>`<button data-a="oPick" data-id="${esc(k)}" aria-label="${esc(n)}" aria-pressed="${k==S.me.kind}">${dFace(k)}</button>`).join('')}</div>`:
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
  i.src=LANG=='ko'?'hello.jpg?v=66':'hello.'+LANG+'.jpg?v=67'
 }else fillImgs(e)
}
document.addEventListener('input',e=>{
 if(e.target.id=='on'&&obx){obx.n=e.target.value;$('#nmm').textContent='';$('#onc').textContent=obx.n.length+'/8';$('#onb [data-a=oNext]').disabled=!obx.n.trim()}
});
document.addEventListener('keydown',e=>{if(e.target.id=='on'&&e.key=='Enter'&&!e.isComposing&&obx?.n.trim())WA.oNext()});
Object.assign(WA,{
 oBack(){obx.s=Math.max(0,obx.s-1);onbDraw()},
 oPick(k){S.me.kind=k;save();onbDraw()},
 oRoof(c){S.roof=c;save();onbDraw()},
 oDraw(){const i=S.doos.findIndex(d=>d.k==S.me.kind);i>=0?dOpen(dDec(S.me.kind)||[],S.doos[i].n,i):dOpen([],obx.n)},
 oAlone(){S.me.name=obx.n;onbEnd();tab='home';render()},
 async oNext(){
  if(obx.again)return onbEnd();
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
