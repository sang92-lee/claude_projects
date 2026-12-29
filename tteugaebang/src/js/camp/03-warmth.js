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
 toast(m==10?'다 같이 10단을 떴어요. 온기가 살아나요':m==30?'다 같이 30단을 떴어요. 자리가 따뜻해져요':m==60?'다 같이 60단을 떴어요. 둘레가 환해져요':`다 같이 ${Math.floor(b/100)*100}단을 떴어요. 모두 폴짝!`)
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
 if(FR.n>0)lab.push([`같이 ${FR.n}단`,cx,cy-122-L*18,13.5,'#FFE9B0','#4B3345'])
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
