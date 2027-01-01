/* ---------- 작은 효과음: 문, 발소리, 줍기, 쪽지, 가구. 음원 없이 직접 만든다 ---------- */
// 음악, 배경, 바늘 소리를 다 꺼 두고 조용히 쓰던 사람에게는 처음부터 꺼져 있다
const fxOn=()=>!!(S.opt.fx??!(S.opt.mus=='none'&&S.opt.amb=='none'&&S.opt.clk===false));
const fxB={},fxT={};
let fxL=0;
// 바람 소리처럼 거친 소리 한 줌: at 시작, d 길이, lo hi 낮은 소리와 높은 소리를 얼마나 남기나, v 크기
function fxN(a,sr,at,d,lo,hi,v,pw=1.4){
 let k=0,l=0,h=0;
 const o=at*sr|0,n=d*sr|0;
 for(let i=0;i<n&&o+i<a.length;i++){const w=Math.random()*2-1;k+=hi*(w-k);l+=hi*(k-l);h+=lo*(l-h);a[o+i]+=(l-h)*Math.sin(Math.PI*(i/n)**.6)**pw*v}
}
// 두드리는 소리: m [높이, 크기, 빨리 사그라드는 정도] 여러 개
function fxM(a,sr,at,m,v){
 const o=at*sr|0,k=.985+Math.random()*.03;
 for(const[f,g,d]of m){const w=2*Math.PI*f*k/sr;for(let i=0;o+i<a.length;i++){const e=Math.exp(-i/sr*d);if(e<.001)break;a[o+i]+=Math.sin(w*i)*g*e*v*Math.min(1,i/(sr*.0008))}}
}
// 오르골 한 음: 배경 음악 오르골과 같은 소리. s 는 솔에서 몇 칸 위인지
function fxO(a,sr,at,s,v){
 const o=at*sr|0,w=2*Math.PI*392*2**(s/12)/sr;
 for(let i=0;o+i<a.length;i++){const t=i/sr;a[o+i]+=Math.min(1,i/90)*Math.exp(-t*4.2)*(Math.sin(w*i)+.28*Math.sin(w*3.01*i)*Math.exp(-t*7))*v}
}
// 물방울처럼 휙 올라가는 소리
function fxG(a,sr,at,d,f0,f1,v){
 const o=at*sr|0,n=d*sr|0;
 let p=0;
 for(let i=0;i<n&&o+i<a.length;i++){const u=i/n;p+=2*Math.PI*(f0+(f1-f0)*u*u)/sr;a[o+i]+=Math.sin(p)*Math.sin(Math.PI*u**.5)*v}
}
// 이름: [길이, 크기, 만드는 법, 다시 나기까지 쉬는 시간]
const FX={
 // 걷기: 풀밭은 사박, 마루는 톡
 step:[.12,.05,(a,r)=>{fxN(a,r,0,.075,.04,.22,1);fxN(a,r,.03,.06,.1,.35,.35)},200],
 floor:[.14,.05,(a,r)=>{fxM(a,r,0,[[150,1,48],[290,.45,75],[640,.16,130]],.7);fxN(a,r,0,.03,.1,.4,.25)},200],
 // 문: 들어갈 때는 빗장과 문종, 나갈 때는 빗장만
 door:[1,.075,(a,r)=>{fxM(a,r,0,[[240,1,40],[610,.5,65],[1320,.2,120]],.6);fxM(a,r,.1,[[190,1,34],[480,.4,60]],.7);fxO(a,r,.2,16,.4);fxO(a,r,.33,12,.34)},900],
 out:[.35,.07,(a,r)=>{fxM(a,r,0,[[230,1,40],[590,.5,65],[1250,.2,120]],.6);fxM(a,r,.13,[[165,1,30],[410,.4,55]],.9)},900],
 bell:[1.2,.07,(a,r)=>{fxO(a,r,0,16,.6);fxO(a,r,.26,12,.55)},3e3],
 // 줍기, 기쁜 일
 pick:[.7,.07,(a,r)=>{fxG(a,r,0,.075,360,860,.8);fxO(a,r,.07,12,.4)},120],
 win:[1.5,.085,(a,r)=>[0,4,7,12].forEach((s,i)=>fxO(a,r,i*.1+(i==3?.03:0),s,.42)),900],
 big:[2.6,.1,(a,r)=>{[0,4,7,12,16,19].forEach((s,i)=>fxO(a,r,i*.11,s,.36));[0,7,12,16].forEach(s=>fxO(a,r,.86,s,.28))},1500],
 // 종이: 수업 장면과 도안을 넘길 때
 page:[.24,.045,(a,r)=>{fxN(a,r,0,.1,.2,.5,.6);fxN(a,r,.06,.16,.14,.4,1,2)},110],
 // 가구: 들 때는 톡, 놓을 때는 턱
 lift:[.12,.045,(a,r)=>{fxM(a,r,0,[[430,1,62],[960,.35,110]],.7);fxN(a,r,.02,.07,.1,.4,.3)},90],
 put:[.2,.08,(a,r)=>{fxM(a,r,0,[[135,1,34],[285,.55,55],[880,.16,130]],.9);fxN(a,r,0,.035,.08,.4,.35)},90],
 away:[.2,.05,(a,r)=>fxN(a,r,0,.18,.1,.34,1,1.8),90],
 // 우편함과 쪽지
 box:[.4,.05,(a,r)=>{fxM(a,r,0,[[640,.8,38],[1210,.7,34],[2310,.35,52]],.6);fxM(a,r,.09,[[520,.6,46],[980,.5,44]],.5)},400],
 post:[.55,.055,(a,r)=>{fxN(a,r,0,.17,.16,.42,.9,2);fxM(a,r,.2,[[600,.8,40],[1150,.6,38],[2200,.25,60]],.6)},400],
 mail:[1,.07,(a,r)=>{fxO(a,r,0,7,.5);fxO(a,r,.14,12,.5)},1500],
 // 말풍선: 내 말은 조금 높게, 다른 사람 말은 낮고 작게
 pop:[.09,.055,(a,r)=>fxG(a,r,0,.07,470,760,1),120],
 popo:[.1,.035,(a,r)=>fxG(a,r,0,.08,330,500,1),350],
 // 안 될 때, 앉을 때, 찻잔
 no:[.5,.06,(a,r)=>{fxM(a,r,0,[[220,1,15],[880,.18,40]],.7);fxM(a,r,.14,[[185,1,13],[740,.16,38]],.7)},700],
 sit:[.26,.075,(a,r)=>{fxN(a,r,0,.22,.01,.07,2.4);fxN(a,r,.03,.12,.08,.3,.25)},300],
 cup:[.5,.03,(a,r)=>{fxM(a,r,0,[[2090,.8,16],[3480,.5,26],[5570,.25,42]],.6);fxM(a,r,.07,[[2150,.4,20],[3560,.25,30]],.5)},250]
};
// 같은 소리를 세 벌 만들어 두고 돌려 쓴다. 크기는 가장 큰 곳을 1로 맞춘다
function fxBuf(c,k){
 const L=fxB[k]||=[];
 if(L.length<3){
  const sr=c.sampleRate,[d,,f]=FX[k],b=c.createBuffer(1,d*sr|0,sr),a=b.getChannelData(0),z=Math.min(a.length,sr*.02|0);
  f(a,sr);
  let m=0;
  for(let i=0;i<z;i++)a[a.length-1-i]*=i/z;
  for(const x of a)m=Math.max(m,Math.abs(x));
  if(m)for(let i=0;i<a.length;i++)a[i]/=m;
  L.push(b);
  return b
 }
 return L[Math.random()*3|0]
}
function fx(k){
 const q=FX[k],n=performance.now();
 // 말로 세는 동안에는 마이크가 듣지 않게, 모임터 소리를 꺼 두면 마을도 조용하게
 if(!q||!fxOn()||document.hidden||typeof VO!='undefined'&&VO.on||S.opt.cq&&tab=='town'&&!$('#sheet').open)return;
 if(n-(fxT[k]??-1e5)<q[3]||k=='win'&&n-(fxT.big??-1e5)<1500)return;
 // 화면을 한 번도 안 만졌으면 폰이 소리를 막는다
 if(!AC&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;
 fxT[k]=fxL=n;
 try{
  const c=ac(),go=()=>{
   // 뒤늦게 켜졌으면 지나간 소리는 내지 않는다
   if(performance.now()-n>600||document.hidden)return;
   if(!mst){mst=c.createGain();mst.gain.value=(S.opt.vol??60)/60;mst.connect(c.destination)}
   const s=c.createBufferSource(),g=c.createGain();
   s.buffer=fxBuf(c,k);
   s.playbackRate.value=q[0]<.4?.95+Math.random()*.1:1;
   g.gain.value=q[1]*(q[0]<.2?.8+Math.random()*.4:1);
   s.connect(g).connect(mst);
   s.start()
  };
  aud();
  c.state=='running'?go():c.resume().then(go).catch(()=>{})
 }catch(e){}
}
// 마을에서 걸을 때: 통통 뛰는 그림이 땅에 닿는 순간마다 사박
let fxK=0;
const fxStep=t=>{const k=Math.floor(t/95/Math.PI);if(k!=fxK){fxK=k;fx('step')}};
// 아무 소리도 안 나면 소리 장치를 쉬게 해서 배터리를 아낀다. 알람 때문에 붙잡아 둬야 하는 폰(alHold: 아이폰·컴퓨터)이면 그대로 둔다
setInterval(()=>{
 if(AC?.state!='running')return;
 // 앱이 안 보이는 동안 쉬어도 되게 바뀌었으면(화면 끄고 세기가 끝남 등) 그때 쉰다
 if(acRest())return void AC.suspend().catch(()=>{});
 if(sndQ||play.mus||play.amb||play.clk||performance.now()-Math.max(fxL,tkL)<9e3||typeof VO!='undefined'&&VO.on||alL||alBusy()||alHold())return;
 AC.suspend().catch(()=>{})
},5e3);
