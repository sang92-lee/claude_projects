/* ---------- 소리 ---------- */
// 오르골: 다섯 음으로 만든 느린 자장가 (직접 만든 가락, 48초마다 되풀이)
let ob;
function orgel(c){
 if(ob)return ob;
 const sr=c.sampleRate,
 n=sr*48,
 b=c.createBuffer(1,n,sr),
 a=b.getChannelData(0),
 r=rnd(42),
 sc=[0,2,4,7,9,12,14,16,19],
 ch=[[0,7,16],[-3,4,12],[-7,5,12],[-5,2,11]],
 hz=x=>392*2**(x/12);
 const nt=(t,x,v)=>{
  const s=t*sr|0,w=2*Math.PI*hz(x)/sr;
  for(let i=0;i<sr*2.6;i++){const e=Math.min(1,i/90)*Math.exp(-i/sr*1.9)*v;a[(s+i)%n]+=e*(Math.sin(w*i)+.28*Math.sin(w*3.01*i)*Math.exp(-i/sr*5))}
 };
 let k=4;
 for(let m=0;m<16;m++){
  const c=ch[m%4],t=m*3;
  c.forEach((x,i)=>nt(t+i*.5,x-12,.13));
  for(let q=0;q<4;q++)if(r()<.7){k=Math.max(1,Math.min(8,k+Math.round((r()-.5)*4)));nt(t+q*.75+(r()<.25?.375:0),sc[k],.2)}
 }
 return ob=b
}
// 피아노: 에릭 사티 '짐노페디 1번' 앞부분(1888년, 저작권 끝남). 음원을 쓰지 않고 줄 울림을 직접 만들어 연주한다
let pno;
function strike(m,sr,sec){
 const f=440*2**((m-69)/12),n=sr*sec|0,o=new Float32Array(n),B=.00012*2**((m-60)/14),r=rnd(m*31+7),K=Math.min(14,Math.floor(sr*.42/f));
 // 배음마다 조금씩 높게 어긋나고(줄의 뻣뻣함), 두세 줄이 미세하게 달라 맥놀이가 생기고, 처음엔 빨리 나중엔 천천히 사그라든다
 for(let h=1;h<=K;h++){
  const fh=f*h*Math.sqrt(1+B*h*h),
  am=Math.abs(Math.sin(h*Math.PI*.121))/Math.sin(Math.PI*.121)/h**1.55*Math.exp(-h*(m-38)/330),
  d1=(1.5+h*.55)*2**((m-60)/20),
  d2=d1*.24;
  for(const[c,g]of[[-.35,.52],[.42,.48]]){
   const w=2*Math.PI*fh*2**(c/1200)/sr,co=2*Math.cos(w),ph=r()*6.28;
   let y1=Math.sin(ph-w),y2=Math.sin(ph-2*w),e1=.68,e2=.32;
   const k1=Math.exp(-d1/sr),k2=Math.exp(-d2/sr);
   for(let i=0;i<n;i++){const y=co*y1-y2;y2=y1;y1=y;o[i]+=y*am*g*(e1+e2);e1*=k1;e2*=k2}
  }
 }
 // 해머가 줄을 때리는 짧고 부드러운 소리
 let l=0;
 for(let i=0;i<sr*.045;i++){l+=.09*((r()*2-1)-l);o[i]+=l*.5*Math.exp(-i/sr*95)}
 const at=sr*.0035;
 for(let i=0;i<at;i++)o[i]*=i/at;
 const tl=sr*.5;
 for(let i=0;i<tl;i++)o[n-1-i]*=i/tl;
 return o
}
async function piano(){
 if(pno)return pno;
 const sr=24000,
 q=.86,
 bar=q*3,
 N=36,
 L=bar*N,
 o=new OfflineAudioContext(2,Math.ceil(sr*(L+6)),sr),
 r=rnd(19),
 bus=o.createGain(),
 dry=o.createGain(),
 wet=o.createGain(),
 cv=o.createConvolver(),
 n=sr*2.4|0,
 ir=o.createBuffer(2,n,sr);
 for(let c=0;c<2;c++){
  const y=ir.getChannelData(c);
  let l=0;
  for(let i=0;i<n;i++){const t=i/sr;l+=(.55*Math.exp(-t*1.5)+.05)*((r()*2-1)-l);y[i]=l*Math.exp(-t*2.7)*Math.min(1,t/.012)}
 }
 cv.buffer=ir;
 dry.gain.value=.8;
 wet.gain.value=.34;
 bus.connect(dry).connect(o.destination);
 bus.connect(cv).connect(wet).connect(o.destination);
 const bk=new Map(),
 nt=async(t,m,v,ln)=>{
  if(!bk.has(m)){const s=strike(m,sr,m<50?6:4.6),b=o.createBuffer(1,s.length,sr);b.copyToChannel(s,0);bk.set(m,b);await new Promise(k=>setTimeout(k))}
  t=Math.max(.01,t+(r()-.5)*.028);
  const s=o.createBufferSource(),g=o.createGain(),f=o.createBiquadFilter(),p=o.createStereoPanner();
  s.buffer=bk.get(m);
  f.type='lowpass';
  f.frequency.value=700+v*5200+(m-50)*18;
  f.Q.value=.3;
  p.pan.value=(m-64)/70;
  v*=.92+r()*.16;
  g.gain.setValueAtTime(v,t);
  g.gain.setValueAtTime(v,t+ln);
  g.gain.setTargetAtTime(0,t+ln,.22);
  s.connect(f).connect(g).connect(p).connect(bus);
  s.start(t);
  s.stop(Math.min(t+ln+1.6,L+5.9))
 };
 // 왼손: 첫 박 낮은 음, 둘째 박 화음. 두 화음이 번갈아 나온다
 const MEL={5:[[1,78],[2,81]],6:[[0,79],[1,78],[2,73]],7:[[0,71],[1,73],[2,74]],8:[[0,69,3]],9:[[0,66,11]]};
 for(let b=1;b<=N;b++){
  const T=(b-1)*bar,ph=1+.05*Math.sin(b/4*Math.PI),od=b%2,ls=od?43:38,cd=od?[59,62,66]:[57,61,66];
  await nt(T,ls,.34*ph,bar*1.05);
  for(const[i,m]of cd.entries())await nt(T+q+i*.012,m,.19*ph,bar*.92)
 }
 for(const[s,v]of[[0,.44],[8,.4],[20,.46],[28,.36]])for(const k in MEL)for(const[t,m,ln=1.15]of MEL[k]){const T=(s+ +k-1)*bar+t*q;if(T<L-.1)await nt(T+.012,m,v*(m>78?1.08:1),q*ln)}
 const R=await o.startRendering(),e=Math.round(L*sr),B2=ac().createBuffer(2,e,sr);
 let mx=0;
 for(let c=0;c<2;c++){
  const x=R.getChannelData(c),y=B2.getChannelData(c);
  for(let i=0;i<e;i++)y[i]=x[i];
  for(let i=e;i<x.length;i++)y[i-e]+=x[i];
  for(let i=0;i<e;i++)mx=Math.max(mx,Math.abs(y[i]))
 }
 for(let c=0;c<2;c++){const y=B2.getChannelData(c);for(let i=0;i<e;i++)y[i]*=.62/mx}
 return pno=B2
}
function noise(c,fire){
 const n=c.sampleRate*4,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);
 let l=0;
 for(let i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;a[i]=fire?l*1.6:l*.9+(Math.random()*2-1)*.05}
 if(fire)for(let k=0;k<26;k++){const s=Math.random()*(n-900)|0,v=.15+Math.random()*.4;for(let i=0;i<700;i++)a[s+i]+=(Math.random()*2-1)*v*Math.exp(-i/90)}
 return b
}
// 잔잔한 비: 멀리서 오는 부드러운 빗소리가 천천히 숨 쉬고, 가까이에 작은 물방울이 드문드문, 처마에서 가끔 톡 떨어진다
function rainS(c){
 const sr=c.sampleRate,L=sr*28,f=sr*2,n=L+f,b=c.createBuffer(2,L,sr),R=Math.random;
 const X=[0,1].map(k=>{
  const a=new Float32Array(n);
  let p=0,q=0,h=0;
  for(let i=0;i<n;i++){const w=R()*2-1,t=i/L*Math.PI*2;p+=(w-p)*.13;q+=(p-q)*.13;h+=(q-h)*.012;a[i]=(q-h)*.2*(.8+.13*Math.sin(t*2+k)+.07*Math.sin(t*5+k*2))}
  return a
 });
 const drop=(at,hz,len,v,pan)=>{
  const o=at*sr|0,m=len*6*sr|0;
  let ph=0;
  for(let i=0;i<m&&o+i<n;i++){
   const t=i/sr;
   ph+=Math.PI*2*hz*(1+.25*t/len/6)/sr;
   const s=Math.sin(ph)*Math.exp(-t/len)*Math.min(1,t*700)*v;
   X[0][o+i]+=s*(1-pan);
   X[1][o+i]+=s*pan
  }
 };
 for(let t=.1;t<29.5;t+=.1+R()*.34)drop(t,650+R()*900,.007+R()*.008,.008+R()*.016,.2+R()*.6);
 for(let t=1;t<29;t+=1.5+R()*2.6){const z=430+R()*260,p=.3+R()*.4;drop(t,z,.022,.045+R()*.025,p);if(R()<.4)drop(t+.13,z*1.35,.014,.018,p)}
 for(const k of[0,1]){
  const y=b.getChannelData(k),a=X[k];
  for(let i=0;i<L;i++)y[i]=a[i];
  for(let i=0;i<f;i++){const q=i/f*Math.PI/2;y[i]=a[i]*Math.sin(q)+a[L+i]*Math.cos(q)}
 }
 return b
}
// 배경 소리를 창밖 날씨에 맞춘다
const ambNow=()=>{const v=S.opt.amb||'auto';return v!='auto'?v:({rain:'rain',storm:'storm',clear:'breeze',few:'breeze'}[skyNow()]||'wind')};
function air(c,v){
 const sr=c.sampleRate,L=sr*24,f=sr*2,a=new Float32Array(L+f),b=c.createBuffer(1,L,sr),y=b.getChannelData(0),wet=v=='storm';
 let l=0,q=0,th=0;
 for(let i=0;i<L+f;i++){
  const w=Math.random()*2-1,t=i/sr*Math.PI*2/24;
  l=(l+.02*w)/1.02;
  q+=(w-q)*.12;
  let s=wet?l*.5+q*.075:(l*1.3+q*.12)*(.5+.28*Math.sin(t*2+1)+.2*Math.sin(t*5));
  if(wet){const T=(i/sr)%24-9;if(T>0&&T<7){th+=(w-th)*.012;s+=th*5*Math.min(1,T*5)*Math.exp(-T*.65)*(1+.6*Math.sin(T*9)*Math.sin(T*3.7))}}
  a[i]=s
 }
 for(let i=0;i<L;i++)y[i]=a[i];
 for(let i=0;i<f;i++){const k=i/f*Math.PI/2;y[i]=a[i]*Math.sin(k)+a[L+i]*Math.cos(k)}
 return b
}
/* 몇십 초짜리 배경 소리를 만드는 동안 화면이 멈칫하지 않게, 따로 떨어진 일꾼(Worker)에게 시킨다. 일꾼을 못 쓰는 곳에서는 바로 만든다 */
// 실제 주소의 보안 설정이 eval을 막으므로, 만드는 함수의 글을 일꾼 파일에 통째로 적어 보낸다
let sndW=1;
function sndMk(c,f,v){
 if(f==orgel&&ob)return ob;
 if(!sndW)return f(c,v);
 let u,w;
 return new Promise((ok,no)=>{
  u=URL.createObjectURL(new Blob([`let ob;const rnd=${rnd},f=${f};onmessage=({data:[v,sampleRate]})=>{const b=f({sampleRate,createBuffer:(n,L)=>{const d=Array.from({length:n},()=>new Float32Array(L));return{d,getChannelData:k=>d[k]}}},v);postMessage(b.d,b.d.map(q=>q.buffer))}`],{type:'text/javascript'}));
  w=new Worker(u);
  w.onmessage=e=>ok(e.data);
  w.onerror=no;
  w.postMessage([v,c.sampleRate])
 }).then(d=>{
  const b=c.createBuffer(d.length,d[0].length,c.sampleRate);
  d.forEach((q,i)=>b.copyToChannel(q,i));
  return f==orgel?ob=b:b
 }).catch(()=>{sndW=0;return f(c,v)}).finally(()=>{w?.terminate();URL.revokeObjectURL(u)})
}
let mst,play={},sndN=0,sndQ=0;
// opt.sr: 쉴 때도 음악과 배경을 낸다. 소리를 고르면 켜진다. sndPv: 쉬는 중에 바늘 소리를 켜 보면 창이 열린 동안만 들려준다
let sndPv=0;
const sndPk=()=>!!sndPv&&!!$('#sheet').open&&!!$('#snds');
const sndOn=()=>!!S.timer||!!S.opt.sr||sndPk();
// 앱을 새로 켠 뒤에는 화면을 한 번 눌러야 소리를 낼 수 있다
addEventListener('pointerup',()=>{if(S.opt.sr&&!S.timer)sound()},{once:true});
const setVol=()=>{if(mst)mst.gain.setTargetAtTime((S.opt.vol??60)/60,ac().currentTime,.05)};
// 음악 한 겹, 배경 한 겹을 따로 튼다. 바뀔 때는 부드럽게 겹쳐 넘어간다
// 진짜 녹음 (freesound, CC0). 앞뒤를 겹쳐 이어서 끊김 없이 돈다
const recs={};
let recBad=false;
const rec=(c,n)=>recs[n]||=recGet(c,n).catch(e=>{delete recs[n];throw e});
async function recGet(c,n){
 const x=await(await fetch(n+'.m4a?v='+({knit:'@소리:knit@',fire:'@소리:fire@'}[n]||23))).arrayBuffer(),
 b=await new Promise((ok,no)=>c.decodeAudioData(x,ok,no)),
 d=b.getChannelData(0),
 sr=b.sampleRate,
 h=sr*.12|0,
 f=sr*1.5|0,
 L=d.length-2*h-f,
 o=c.createBuffer(1,L,sr),
 y=o.getChannelData(0);
 y.set(d.subarray(h,h+L));
 for(let i=0;i<f;i++){const k=i/f*Math.PI/2;y[i]=d[h+i]*Math.sin(k)+d[h+L+i]*Math.cos(k)}
 return o
}
async function sound(){
 const my=++sndN,
 on=sndOn()&&!(typeof dvOff!='undefined'&&dvOff),
 want={
  mus:on&&(S.timer||S.opt.sr)?S.opt.mus||'piano':'none',
  amb:typeof dvOff!='undefined'&&dvOff?'none':tab=='town'&&(T.camp!=null||T.amb)?(S.opt.cq?'none':campNow()):on&&(S.timer||S.opt.sr)?ambNow():'none',
  clk:on&&(S.timer||sndPk())&&S.opt.clk!==false?'knit':'none'
 };
 sndQ=want.mus!='none'||want.amb!='none'||want.clk!='none';
 aud();
 if(want.mus=='none'&&want.amb=='none'&&want.clk=='none'&&!play.mus&&!play.amb&&!play.clk)return;
 try{
  const c=ac();
  if(!mst){mst=c.createGain();mst.gain.value=(S.opt.vol??60)/60;mst.connect(c.destination)}
  // 바늘 소리는 받아 와야 해서 맨 뒤. 음악과 배경이 그걸 기다리지 않게
  for(const k of['amb','mus','clk']){
   if(play[k]?.id==want[k])continue;
   if(play[k]){const{s,g}=play[k];g.gain.setTargetAtTime(0,c.currentTime,.25);s.stop(c.currentTime+1.4);play[k]=null}
   const v=want[k];
   if(v=='none')continue;
   let real=v=='knit'||v=='fire',b=null;
   if(real)try{b=await rec(c,v);if(v=='knit')recBad=false}catch(e){real=false;if(v=='knit'){recBad=true;continue}}
   b=b||await(v=='piano'?piano():v=='box'?sndMk(c,orgel):/lake|night|birds|bell/.test(v)?sndMk(c,placeS,v):/breeze|wind|storm|snow/.test(v)?sndMk(c,air,v):v=='rain'?sndMk(c,rainS):sndMk(c,noise,v=='fire'));
   if(my!=sndN)return;
   const s=c.createBufferSource(),g=c.createGain();
   s.buffer=b;
   s.loop=true;
   g.gain.value=0;
   const at=real?Math.random()*b.duration:0;
   g.gain.setTargetAtTime(real?{knit:.42,fire:.75}[v]:{piano:.55,box:.34,rain:.8,fire:.45,storm:.5,wind:.5,breeze:.26,snow:.42,lake:.6,night:.8,birds:.8,bell:.8}[v],c.currentTime,.5);
   if(k=='clk'){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=3200;s.connect(f).connect(g)}else if(k=='amb'&&!real){
    const f=c.createBiquadFilter();
    f.type='lowpass';
    f.frequency.value={fire:2600,wind:900,breeze:700,snow:800,lake:1500,night:9000,birds:9000}[v]||3800;
    s.connect(f).connect(g)
   }else s.connect(g);
   g.connect(mst);
   s.start(0,at);
   play[k]={id:v,s,g,v0:{fire:.75,rain:.8,storm:.5,wind:.5,breeze:.26,snow:.42,lake:.6,night:.8,birds:.8,bell:.8}[v]};
   if(k=='amb')ambVol()
  }
 }catch(e){}
}
// 바늘 소리: 대나무 바늘 두 개가 부딪는 소리와 실이 스치는 소리를 여러 벌 만들어 두고 그때그때 다르게 쓴다
let kit;
function clacks(c){
 if(kit)return kit;
 const sr=c.sampleRate,r=rnd(Date.now()&65535),mk=(sec,fn)=>{const b=c.createBuffer(1,sr*sec|0,sr);fn(b.getChannelData(0));return b};
 const wood=hi=>mk(.12,a=>{
  const bs=(hi?1240:930)*(.94+r()*.12),
  md=[[1,1,30],[2.41,.55,48],[3.9,.3,75],[5.7,.16,110]].map(([k,g,d])=>[2*Math.PI*bs*k*(.985+r()*.03)/sr,g*(.7+r()*.6),d*(.85+r()*.3),r()*6.28]),
  two=r()<.45?(.011+r()*.012)*sr|0:0;
  let l=0;
  const hit=(o,v)=>{
   for(let i=0;i+o<a.length;i++){
    const t=i/sr;
    let y=0;
    for(const[w,g,d,p]of md)y+=Math.sin(w*i+p)*g*Math.exp(-t*d*2.3);
    l+=.5*((r()*2-1)-l);
    y+=l*1.1*Math.exp(-t*900);
    a[i+o]+=y*v*Math.min(1,i/(sr*.0004))*.3
   }
  };
  hit(0,1);
  if(two)hit(two,.45)
 });
 const rub=()=>mk(.32,a=>{
  let l=0,h=0;
  for(let i=0;i<a.length;i++){const u=i/a.length,w=r()*2-1;l+=.35*(w-l);h+=.06*(l-h);a[i]=(l-h)*Math.sin(Math.PI*u)**1.6*(.75+.25*Math.sin(i/sr*2*Math.PI*(23+u*9)))}
 });
 return kit={hi:Array.from({length:7},()=>wood(1)),lo:Array.from({length:7},()=>wood(0)),rub:Array.from({length:4},rub)}
}
function clack(w){
 try{
  const c=ac();
  if(!mst)return;
  const K=clacks(c)[w],s=c.createBufferSource(),g=c.createGain(),p=c.createStereoPanner();
  s.buffer=K[Math.random()*K.length|0];
  s.playbackRate.value=.96+Math.random()*.08;
  g.gain.value=(w=='rub'?.035:.06)*(.6+Math.random()*.55);
  p.pan.value=w=='rub'?.18:(Math.random()-.5)*.25;
  s.connect(g).connect(p).connect(mst);
  s.start(c.currentTime+Math.random()*.02)
 }catch(e){}
}
let lu=0;
// 녹음한 바늘 소리를 못 쓸 때만 필요한 타이머다. 쓸 때만 0.03초마다 돌고, 아닐 때는 0.5초마다 살피기만 한다
let ckLp=0;
function ckLoop(){
 let on=0;
 try{
 on=recBad&&S.opt.clk!==false&&!document.hidden&&(S.timer||sndPk());
 if(on){
 if(!mst){const c=AC;if(!c)return;mst=c.createGain();mst.gain.value=(S.opt.vol??60)/60;mst.connect(c.destination)}
 const u=stitch(performance.now()/1000,!!S.timer).u;
 if(lu<.16&&u>=.16&&u<.5)clack('hi');
 if(lu<.34&&u>=.34&&u<.7)clack('rub');
 if(lu<.8&&u>=.8)clack('lo');
 lu=u
 }
 }finally{ckLp=document.hidden?0:setTimeout(ckLoop,on?30:500)}
}
ckLp=setTimeout(ckLoop,30);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!ckLp)ckLp=setTimeout(ckLoop,0)});
function sndSheet(){
 const o=S.opt;
 // 처음 상태를 적어 둔다. 음악이나 배경을 바꿔도 효과음 스위치가 따라 바뀌지 않게
 o.fx??=fxOn();
 sndPv=0;
 ac();
 sheet(`<div id="snds"><h2>소리</h2><p class="muted sbt">고르면 바로 나오고, 창을 닫아도 계속 나와요.</p><div class="grp">${grw('음악','',pick('opt.mus',o.mus||'piano',[['none','없음'],['piano','피아노'],['box','오르골']]))}${grw('배경 소리','',pick('opt.amb',o.amb||'auto',[['auto','날씨대로'],['rain','빗소리'],['fire','장작불'],['none','없음']]))}${swr('opt.sr',!!o.sr,'쉴 때도 나오기','끄면 뜨는 동안에만 나와요')}</div><div class="grp">${swr('opt.clk',o.clk!==false,'뜨개바늘 소리','뜨는 동안 사각사각 은은하게')}${swr('opt.tick',o.tick,'단 셀 때 톡 소리')}${swr('opt.fx',fxOn(),'작은 효과음','문, 발소리, 줍는 소리, 쪽지 소리')}</div><div class="grp"><label class="gr vol"><b>소리 크기</b><input type="range" min="5" max="120" value="${o.vol??60}" data-vol="1"></label>${navigator.audioSession?swr('opt.loud',o.loud,'무음 모드에서도 듣기','켜면 다른 앱에서 듣던 소리는 멈춰요'):''}</div><button class="btn main wd" data-a="close">좋아요</button></div>`);
 sound()
}
$('#sheet').addEventListener('close',()=>{sndPv=0;sound()});
