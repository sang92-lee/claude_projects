/* ---------- 꼬물이: 손으로 대충 그린 애들 ----------
   그림 하나를 글자 한 줄('d:...')로 담아서 털 종류(me.kind) 자리에 그대로 쓴다. 링크로도 보낸다 */
const isD=k=>typeof k=='string'&&k.startsWith('d:'),
DPAL=['#2B2226','#FFFFFF','#F7A6AE','#F2C25B','#A9CF8B','#9CC4E4','#C8A2DC','#E8694F','#A9744F','#FFF1CF'];
// 획: {t:b 몸 / p 선 / f 칠, c 색 번호, w 굵기 1~9, p [[x,y]...]}
const dEnc=S=>'d:'+S.map(s=>s.t+s.c+s.w+s.p.map(([x,y])=>[x*2+140,y*2+340].map(v=>Math.max(0,Math.min(1295,Math.round(v))).toString(36).padStart(2,'0')).join('')).join('')).join('.');
const DMAP=new Map,dMap=k=>DMAP.get(k)||k,dDec=k=>dDec0(dMap(k));
// dDec0: 글자 그대로 풀기. dDec: 옛 기본 13종이면 여섯 아이로 바꿔 풀기
const dDec0=k=>{
 if(!isD(k)||k.length>9000||!/^d:[0-9a-z.]+$/.test(k))return null;
 const o=[];
 for(const q of k.slice(2).split('.')){
  const m=/^([bpf])([0-9])([1-9])((?:[0-9a-z]{4})+)$/.exec(q);
  if(!m)return null;
  o.push({t:m[1],c:+m[2],w:+m[3],p:m[4].match(/.{4}/g).map(a=>[(parseInt(a.slice(0,2),36)-140)/2,(parseInt(a.slice(2),36)-340)/2])})
 }
 return o.length<=80&&o[0].t=='b'&&o[0].p.length>3?o:null
};
const f1=n=>n.toFixed(1);
// 점들을 부드럽게 잇기. 살짝 떨리게 해서 손그림처럼
function dPath(p,z,r,am){
 const q=p.map(([x,y])=>[x+(r()-.5)*am,y+(r()-.5)*am]),n=q.length,m=(a,b)=>`${f1((a[0]+b[0])/2)} ${f1((a[1]+b[1])/2)}`;
 if(n<3&&!z)return`M${f1(q[0][0])} ${f1(q[0][1])}L${f1(q[n-1][0])} ${f1(q[n-1][1])}`;
 if(z){let d='M'+m(q[n-1],q[0]);for(let i=0;i<n;i++)d+=`Q${f1(q[i][0])} ${f1(q[i][1])} ${m(q[i],q[(i+1)%n])}`;return d+'Z'}
 let d=`M${f1(q[0][0])} ${f1(q[0][1])}`;
 for(let i=1;i<n-1;i++)d+=`Q${f1(q[i][0])} ${f1(q[i][1])} ${i==n-2?f1(q[n-1][0])+' '+f1(q[n-1][1]):m(q[i],q[i+1])}`;
 return d
}
const dW=w=>1.1+w*.62+Math.max(0,w-5)**2*.5;  // 끝으로 갈수록 확 굵어진다
/* ---------- 크레용 손맛 ----------
   저장된 획은 그대로 두고 그릴 때만 입힌다. 난수는 획 데이터에서만 나오므로 같은 그림은 어디서든, 어느 자세든 똑같다.
   만드는 것은 path 뿐이고 오려 내기(clip)도 안 쓴다: 빗금은 칠한 모양과 만나는 데를 계산해 그 안에만 긋는다 */
const CRI=DPAL[0],
crS=p=>{let h=p.length*7919;for(const q of p)h=Math.imul(h^Math.round(q[0]*4)*31+Math.round(q[1]*4),16777619);return h|0},
cr1=v=>Math.round(v*10)/10,
crD=(L,z)=>{let d='';for(let i=0;i<L.length;i++)d+=(i?' ':'M')+cr1(L[i][0])+' '+cr1(L[i][1]);return d+(z?'Z':'')};
// 점들을 부드럽게 이어 st 간격으로 고르게 편다
function crL(p,z,st){
 const n=p.length,O=[],m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 let l=null;
 const put=(q,e)=>{if(!l||e||Math.hypot(q[0]-l[0],q[1]-l[1])>=st)O.push(l=q)},
 quad=(a,c,b)=>{const k=Math.max(1,Math.ceil((Math.hypot(c[0]-a[0],c[1]-a[1])+Math.hypot(b[0]-c[0],b[1]-c[1]))/st*1.6));for(let j=1;j<=k;j++){const t=j/k,u=1-t;put([u*u*a[0]+2*u*t*c[0]+t*t*b[0],u*u*a[1]+2*u*t*c[1]+t*t*b[1]])}};
 if(z){let a=m(p[n-1],p[0]);put(a);for(let i=0;i<n;i++){const b=m(p[i],p[(i+1)%n]);quad(a,p[i],b);a=b}
  if(O.length>3&&Math.hypot(l[0]-O[0][0],l[1]-O[0][1])<st*.7)O.pop();return O}
 put(p[0]);
 if(n<3)quad(p[0],m(p[0],p[n-1]),p[n-1]);
 else{let a=p[0];for(let i=1;i<n-1;i++){const b=i==n-2?p[n-1]:m(p[i],p[i+1]);quad(a,p[i],b);a=b}}
 const e=p[n-1];
 if(Math.hypot(l[0]-e[0],l[1]-e[1])>.05){if(O.length>1&&Math.hypot(l[0]-e[0],l[1]-e[1])<st*.5)O.pop();put(e,1)}
 return O
}
// 천천히 흔들리는 값: g 칸마다 새 값을 뽑고 사이는 부드럽게. z면 처음과 끝이 이어진다
function crW(n,g,r,z){
 const k=Math.max(2,Math.round(n/g)),V=Array.from({length:k+1},()=>r()*2-1);
 if(z)V[k]=V[0];
 return i=>{const t=Math.min(i/n,.9999)*k,j=Math.floor(t),f=t-j,s=f*f*(3-2*f);return V[j]+(V[j+1]-V[j])*s}
}
// 크레용 선 하나. w 굵기, a 흔들림. 가운데를 잇는 선(이음새가 안 벌어진다) 위에 거친 가장자리를 얹는다
function crInkD(p,z,w,r,a=.4,st=1.7,hq=0){
 const Q=crL(p,z,st),n=Q.length;
 if(n<2)return['',''];
 const W=crW(n,11/st,r,z),B=crW(n,8/st,r,z),V=hq?crW(n,27/st,r,z):null,U=hq?crW(n,4.2/st,r,z):null,bv=hq?.3:.17,e=Math.min(.42,w*.12),L=[],R=[],C=[],N=i=>{const u=Q[z?(i+n-1)%n:Math.max(0,i-1)],v=Q[z?(i+1)%n:Math.min(n-1,i+1)],x=v[0]-u[0],y=v[1]-u[1],l=Math.hypot(x,y)||1;return[-y/l,x/l]};
 for(let i=0;i<n;i++){
  const[x,y]=N(i),o=W(i)*a+(V?V(i)*hq+U(i)*hq*.4:0),h=w*.5*(1+B(i)*bv),q=[Q[i][0]+x*o,Q[i][1]+y*o],g=h+(r()*2-1)*e,k=h+(r()*2-1)*e;
  C.push(q);L.push([q[0]+x*g,q[1]+y*g]);R.push([q[0]-x*k,q[1]-y*k])
 }
 let d;
 if(z)d=crD(L,1)+crD(R.reverse(),1);
 else{
  // 양 끝은 뭉툭하고 조금 비뚤게
  const cap=(q,m,s)=>{const x=m[1]*s,y=-m[0]*s,h=w*.5;return[[q[0]+x*h*(.62+r()*.2)+m[0]*h*.62*s,q[1]+y*h*(.62+r()*.2)+m[1]*h*.62*s],[q[0]+x*h*(.86+r()*.2),q[1]+y*h*(.86+r()*.2)],[q[0]+x*h*(.62+r()*.2)-m[0]*h*.62*s,q[1]+y*h*(.62+r()*.2)-m[1]*h*.62*s]]};
  d=crD([...L,...cap(C[n-1],N(n-1),1),...R.reverse(),...cap(C[0],N(0),-1)],1)
 }
 return[crD(C,z),d]
}
const crInk=(p,z,w,c,r,a,st,g)=>{const[C,d]=crInkD(p,z,w,r,a,st,g);return C&&`<path d="${C}" fill="none" stroke="${c}" stroke-width="${f1(w*.8)}"/><path d="${d}" fill="${c}" stroke="none"/>`};
// 칠한 면의 거친 테두리 점
const crA=(p,r,e=.3,st=2.4)=>{const Q=crL(p,true,st),n=Q.length,W=crW(n,9/st,r,1);return Q.map(([x,y],i)=>{const u=Q[(i+n-1)%n],v=Q[(i+1)%n],a=v[0]-u[0],b=v[1]-u[1],l=Math.hypot(a,b)||1,o=W(i)*e*1.3+(r()*2-1)*e;return[x-b/l*o,y+a/l*o]})};
// 빗금: 모양 P 안에만, 드문드문 끊기며 가늘게
function crHatD(P,r,u,gap=10){
 const A=-.72,co=Math.cos(A),si=Math.sin(A),T=P.map(([x,y])=>[x*co+y*si,y*co-x*si]),n=T.length;
 let lo=1e9,hi=-1e9,d='',D='';
 for(const t of T){lo=Math.min(lo,t[1]);hi=Math.max(hi,t[1])}
 for(let b=lo+(2+r()*gap*.6)*u;b<hi-1.5*u;b+=(gap*.45+r()*gap*1.2)*u){
  const X=[];
  for(let i=0,j=n-1;i<n;j=i++){const p=T[i],q=T[j];if(p[1]>b!=q[1]>b)X.push(p[0]+(b-p[1])/(q[1]-p[1])*(q[0]-p[0]))}
  X.sort((a,b)=>a-b);
  const thin=r()<.68,sl=(r()-.5)*.09;
  for(let i=0;i+1<X.length;i+=2){
   let a=X[i]+(.6+r()*(r()<.3?22:4))*u;const e=X[i+1]-(.6+r()*(r()<.5?34:6))*u;
   while(a<e-3*u){
    const z=Math.min(e,a+(7+r()*24)*u);let s='',f=0;
    for(let q=a;;q=Math.min(z,q+3.6*u)){const y=b+sl*(q-a)+(r()-.5)*.8*u;s+=(f++?' ':'M')+cr1(q*co-y*si)+' '+cr1(q*si+y*co);if(q>=z)break}
    if(thin)d+=s;else D+=s;
    a=z+(1+r()*4)*u
   }
  }
 }
 return[d,D]
}
const crHat=(P,c,r,u,g)=>crHatD(P,r,u,g).map((d,i)=>d&&`<path d="${d}" fill="none" stroke="${c}" stroke-width="${f1((i?.8:.5)*u)}"/>`).join('');
// 화면에 바로 그리는 것(찻잔·탁자·실뭉치)용: 한 번 만들어 두고 계속 쓴다. 한 켜 = [길, 색, 선 굵기(0이면 칠)]
const crCv=(p,z,w,c,r,a=.2,st=1.4)=>{const[C,d]=crInkD(p,z,w,r,a,st);return[[new Path2D(C),c,w*.8],[new Path2D(d),c,0]]},
crPut=(x,L,C)=>{x.lineCap=x.lineJoin='round';for(const[p,c,w]of L){const q=C?.[c]||c;if(w){x.lineWidth=w;x.strokeStyle=q;x.stroke(p)}else{x.fillStyle=q;x.fill(p)}}},
crRing=(X,Y,a,b,n=14)=>Array.from({length:n},(_,i)=>{const t=i/n*6.2832;return[X+Math.cos(t)*a,Y+Math.sin(t)*b]});
const crWh=c=>/^#f[f-]/i.test(c),
crBase=c=>crWh(c)?mix(c,'#FFF4E2',.5):mix(c,'#FFF1DC',.06),
crLt=c=>{const l=(parseInt(c.slice(1,3),16)*3+parseInt(c.slice(3,5),16)*6+parseInt(c.slice(5,7),16))/2550;return crWh(c)||l>.93?mix(c,'#C9A58A',.17):mix(c,'#FFF9EE',l<.3?.16:.42)};
// 몸 색칠: 납작한 칠을 선에서 오른쪽 아래로 조금 어긋나게, 그 위에 옅은 빗금
function dPaint(s,S,r){
 const X=s.p.map(p=>p[0]),
 Y=s.p.map(p=>p[1]),
 x0=Math.min(...X),
 x1=Math.max(...X),
 y0=Math.min(...Y),
 y1=Math.max(...Y),
 u=Math.max(.35,Math.min(x1-x0,y1-y0)/80),
 base=crBase(DPAL[s.c]),
 o=Math.min(2.9,dW(s.w)*.38+1.25)*Math.min(1,u*1.25),
 A=crA(s.p,r,.12),
 F=crA(s.p,r).map(([x,y])=>[x+o,y+o*.62]),
 eyes=S.filter(q=>q.t=='p'&&q.p.length==1&&q.p[0][1]<(y0+y1)/2+6),
 pink=S.some(q=>q.t!='b'&&(q.c==2)),
 mid=eyes.reduce((a,q)=>a+q.p[0][0],0)/(eyes.length||1),
 bl=!pink&&eyes.length==2&&s.c!=2&&s.c!=0?eyes.map(q=>{
  // 볼: 여섯 아이처럼 지그재그로 쓱쓱. 몸 밖으로 나가지 않게 당긴다
  const g=Math.sign(q.p[0][0]-mid)||1,y=q.p[0][1]+10*u,C=[];
  A.forEach((a,i)=>{const b=A[(i+1)%A.length];if(a[1]>y!=b[1]>y)C.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0]))});
  let x=q.p[0][0]+g*8*u;
  if(C.length>1)x=g>0?Math.min(x,Math.max(...C)-6.5*u):Math.max(x,Math.min(...C)+6.5*u);
  return crInk([-5.5,-3.4,-1.6,.6,2.2,4.2,5.6].map((v,i)=>[x+v*u,y+(i%2?-2.5:2.3)*u+(r()-.5)*u*.8]).flatMap((v,i,a)=>i&&i<6?[v,v]:[v]),false,1.7*u,'#FF93A4',r,.1,1)
 }).join(''):'';
 return`<path d="${crD(A,1)}" fill="${mix(base,'#FFFAF0',s.c?.72:.3)}" stroke="none"/><path d="${crD(F,1)}" fill="${base}" stroke="none"/>${crHat(F,crLt(base),r,Math.max(.55,u))}${bl}`
}
const crEl=(x,y,a,b,r,e=.16,n=22)=>crD(Array.from({length:n},(_,i)=>{const t=i/n*6.2832,k=(r()*2-1)*Math.min(e,a*.07);return[x+Math.cos(t)*(a+k),y+Math.sin(t)*(b+k)]}),1);
const crBw=w=>dW(w)*.85;   // 몸 테두리는 여섯 아이 먹선과 굵기를 맞춘다
const crSz=p=>{let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const[x,y]of p){a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y)}return[b-a,d-c]},
crRim=s=>{const k=Math.min(1,Math.min(...crSz(s.p))/70);return crInk(s.p,true,crBw(s.w),CRI,rnd(crS(s.p)^91),.42+.25*k,1.8,1.6*k)};
function dStroke(s,blink,S){
 const c=DPAL[s.c],r=rnd(crS(s.p)+s.c*77+s.w);
 if(s.p.length==1){
  const[x,y]=s.p[0],q=dW(s.w)*.95;
  return blink&&s.c==0?crInk([[x-q*1.5,y],[x,y+q*.12],[x+q*1.5,y]],false,q*.95,c,r,.1,1.2):`<path d="${crEl(x,y,q,q*1.12,r,.34,14)}" fill="${c}" stroke="none"/>`
 }
 if(s.t=='b')return dPaint(s,S,r)+crRim(s);
 const X=s.p.map(p=>p[0]),Y=s.p.map(p=>p[1]),m=Math.min(Math.max(...X)-Math.min(...X),Math.max(...Y)-Math.min(...Y));
 if(s.t=='f'){const A=crA(s.p,r,Math.min(.3,m*.025),Math.max(.9,Math.min(2,m*.12)));return`<path d="${crD(A,1)}" fill="${c}" stroke="none"/>${m>13?crHat(A,crLt(c),r,.7,9):''}`}
 const ex=Math.max(...X)-Math.min(...X)+Math.max(...Y)-Math.min(...Y);return crInk(s.p,false,dW(s.w)*.97,c,r,Math.min(.32,ex*.02),s.p.length>90?2.4:1.8,Math.min(.8,ex*.012))
}
// 다 그린 몸(뜨는 것과 손은 빼고)은 자세마다 같다. 한 번 만든 글을 다시 쓴다
const crM=new Map,crK=(k,f)=>{let v=crM.get(k);if(v==null){v=f();crM.set(k,v);if(crM.size>80)crM.delete(crM.keys().next().value)}return v};
// 몸이 공중에 뜨거나 너무 작거나 옆으로 치우친 그림은 손이 놓일 자리에 맞춰 준다
function fitS(S){
 const p=S[0].p,
 X=p.map(q=>q[0]),
 Y=p.map(q=>q[1]),
 a=Math.min(...X),
 b=Math.max(...X),
 c=Math.min(...Y),
 d=Math.max(...Y),
 w=b-a||1,
 h=d-c||1,
 m=(a+b)/2;
 if(!(h>=74&&w>=50&&Math.abs(m)<7&&d>-5&&d<12)){
  const k=Math.min(Math.max(1,82/h,58/w),128/w,152/h),v=Math.min(152/h,Math.max(k,Math.min(k*1.45,82/h)));
  S=S.map(s=>({...s,p:s.p.map(([x,y])=>[(x-m)*k,(y-d)*v+2])}))
 }
 // 눈이나 입이 손에 가려지면 그 아래 배를 늘려 얼굴을 올린다
 const T=Math.min(...S[0].p.map(q=>q[1])),
 fs=S.slice(1).filter(s=>s.t=='p').map(s=>{
  const X=s.p.map(q=>q[0]),Y=s.p.map(q=>q[1]);
  return{x:(Math.min(...X)+Math.max(...X))/2,w:Math.max(...X)-Math.min(...X),y:Math.max(...Y),h:Math.max(...Y)-Math.min(...Y),o:s.p.length==1}
 }).filter(f=>Math.abs(f.x)<40&&f.w<46&&f.h<18&&f.y<T*.22&&f.y>T);
 if(!fs.length)return S;
 const fy=Math.max(...fs.map(f=>f.y)),to=Math.max(fy-T-152,fs.every(f=>f.o)?-60:-52),up=fy-to;
 if(up<9)return S;
 const g=(2-to)/(2-fy);
 return S.map(s=>({...s,p:s.p.map(([x,y])=>[x,y<=fy?y-up:2-(2-y)*g])}))
}
const dFill=k=>DPAL[dDec(k)?.[0].c??1];
function dHand(s,c,seed){
 const r=rnd(61+s*7),p=[];
 for(let i=0;i<9;i++){const a=i/9*6.283;p.push([s*21+Math.cos(a)*8.2+(r()-.5)*1.2,-31+Math.sin(a)*7+(r()-.5)*1.2])}
 return`<path d="${crD(crA(p,r,.2,1.6),1)}" fill="${crBase(c)}" stroke="none"/>${crInk(p,true,2.7,CRI,r,.2,1.5)}`
}
// 뜨는 것: 조각·코 무늬·바늘. 고리 셋이 앞 바늘을 감고 내려와 조각 윗단에 이어진다
function crKnit(yarn,len,hook,pose){
 const h=Math.max(5,len),r=rnd(17),
 // 바늘과 고리는 자잘해서 떨리는 줄 하나로 긋는다(빠르게)
 I=(a,w,c)=>`<path d="${crD(crL(a,false,2.1).map(([x,y])=>[x+(r()-.5)*.5,y+(r()-.5)*.5]))}" fill="none" stroke="${c}" stroke-width="${w}"/>`,lum=(c=>(parseInt(c.slice(1,3),16)*3+parseInt(c.slice(3,5),16)*6+parseInt(c.slice(5,7),16))/2550)(yarn),dk=lum>.3?mix(yarn,CRI,.3):mix(yarn,'#ffffff',.38),
 // 모서리는 점을 겹쳐 각을 살린다
 B=[[-16,-31],[-16,-31],[16,-31],[16,-31],[16.3,-31+h*.5],[15.8,-31+h],[15.8,-31+h],[0,-30.4+h],[-16.1,-31+h],[-16.1,-31+h],[-15.7,-31+h*.5]];
 let v='',o=`<path d="${crD(crA(B,r,.15,1.6),1)}" fill="${yarn}" stroke="none"/>`,n=0;
 for(let y=-27.4;y<-32.6+h;y+=5,n++)for(let x=-13+(n%2)*1.2;x<11;x+=6)v+=`M${f1(x+(r()-.5)*.5)} ${f1(y+(r()-.5)*.5)}l2.6 3l2.6-3`;
 if(v)o+=`<path d="${v}" fill="none" stroke="${dk}" stroke-width="1.4" opacity=".8"/>`;
 o+=crInk(B,true,2.4,CRI,r,.22,1.9);
 if(hook){
  // 코바늘: 윗단 고리에 바늘 끝이 걸리고, 왼손에서 온 실이 바늘 끝을 감는다
  const X=pose=='R'?6:pose=='L'?-5:0,Y=pose=='R'?-3:0,q=(...p)=>p.map(([x,y])=>[x+X,y+Y]),s=q([32,-24.6],[14,-31.2],[-5,-38]),e=q([-5,-38],[-9,-39.5],[-8.4,-36]),H=q([33,-24],[21,-29]),lp=q([1.4,-30],[1,-37],[4,-41],[7,-37],[6.6,-30]);
  return o+I(s,4.8,CRI)+I(e,3.8,CRI)+`<path d="${crD(s)}" fill="none" stroke="#C6DCEA" stroke-width="2.2"/>`+I(H,7.4,CRI)+`<path d="${crD(H)}" fill="none" stroke="#E58A9A" stroke-width="4.4"/>`+I(lp,4.6,CRI)+I(lp,2.3,yarn)+(y=>I(y,3.8,CRI)+I(y,1.9,yarn))([[-21,-34],[-16,-42],[-10+X,-42+Y],[-6+X,-38.6+Y]])
 }
 const st=(a,b,k)=>I([a,b],5.4,CRI)+`<path d="${crD([a,[(a[0]+b[0])/2+(r()-.5)*.6,(a[1]+b[1])/2+(r()-.5)*.6],b])}" fill="none" stroke="#EDB45C" stroke-width="2.7"/><path d="${crEl(a[0],a[1],4.1,4.1,r,.2,12)}" fill="${CRI}" stroke="none"/><path d="${crEl(a[0],a[1],2.4,2.4,r,.16,10)}" fill="${k}" stroke="none"/>`;
 o+=st([-28,-21.5],[14,-43],'#E4575F')+st([28,-21.5],[-14,-43],'#FFD35C');
 for(const[x,y]of[[-7.4,-32],[7.4,-32],[0,-35.8]]){const l=[[x-2.7,-29.8],[x-3.2,y-1.4],[x-.1,y-7.6],[x+3.1,y-1.4],[x+2.6,-29.8]];o+=I(l,4.7,CRI)+I(l,2.4,yarn)}
 return o
}
function doodle(k,{yarn='#AE3A5B',len=12,knit=true,pose='',paws=true,hook=false,home=false}={}){
 const P=dPic(k);if(P)return knit?picS(P,'kb')+picKnit(P,{yarn,len,pose,hook}):home?picH(P,pose=='b'||pose=='U'?'hb':'h'):picS(P,picN[pose]||'s');
 const S=fitS(dDec(k)||dDec(DOOS[0][0])),
 c=DPAL[S[0].c],
 bk=pose=='b'||pose=='U',
 up=s=>pose=='U'?-8:pose==(s<0?'TL':'TR')?-7:pose==(s<0?'L':'R')?-4:0,
 ox=s=>pose==(s<0?'TL':'TR')?s*9:0,
 lf=pose=='U'?-8:0;
 const x0=Math.max(...S[0].p.map(p=>Math.abs(p[0]))),hw=s=>Math.max(0,...S[0].p.filter(p=>p[1]>-62&&p[1]<0).map(p=>p[0]*s));
 return`<g class="breathe"><ellipse cx="4" cy="6" rx="${f1(Math.min(58,x0*.95))}" ry="6" fill="#2b2018" opacity=".17"/><g fill="none" stroke-linecap="round" stroke-linejoin="round">${crK(k+bk,()=>S.map((s,i)=>dStroke(s,bk,S)+(i&&i==dLastU(S)?crRim(S[0]):'')).join(''))}</g>
 ${knit?`<g fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 ${lf})">${crK([yarn,len,hook,hook&&/^[LR]$/.test(pose)?pose:''].join(),()=>crKnit(yarn,len,hook,pose))}</g>`:''}
 <g fill="none" stroke-linecap="round" stroke-linejoin="round">${[-1,1].map(s=>`<g transform="translate(${ox(s)} ${up(s)})">${hw(s)<37?'':crK('arm'+s,()=>{const r=rnd(5+s);return crInk([[s*33,-37],[s*30,-39],[s*26,-37]],false,2.6,CRI,r,.2)+crInk([[s*34,-26],[s*30,-24],[s*26,-26]],false,2.6,CRI,r,.2)})}${paws?crK(c+s,()=>dHand(s,c)):''}</g>`).join('')}</g></g>`
}
/* 옛 기본 13종. 고르는 목록에는 안 나오고, 대응표와 쉬운 만들기의 몸 틀로만 쓴다 */
const DOO0=(()=>{
 const T=Math.PI*2,
 el=(cx,cy,rx,ry,g=()=>1,n=20,a0=0,a1=T)=>Array.from({length:n},(_,i)=>{const a=a0+(a1-a0)*i/(a1-a0==T?n:n-1),q=g(a);return[cx+Math.cos(a)*rx*q,cy+Math.sin(a)*ry*q]}),
 xy=t=>t.split(' ').map(q=>q.split(',').map(Number)),
 D=Math.PI/180;
 const b=(p,c=1,w=4)=>({t:'b',c,w,p}),
 l=(t,w=3,c=0)=>({t:'p',c,w,p:xy(t)}),
 f=(p,c)=>({t:'f',c,w:3,p:typeof p=='string'?xy(p):p}),
 e=(x1,y1,x2,y2,w=3)=>[l(`${x1},${y1}`,w),l(`${x2},${y2}`,w)],
 ck=(x,y,c=2,r=6)=>[f(el(-x,y,r,r*.6,undefined,8),c),f(el(x,y+1,r,r*.6,undefined,8),c)];
 return[
  [
   [
    b([...el(0,-33,39,38,undefined,18,-68*D,248*D),...el(0,-93,27,28,undefined,13,122*D,418*D)]),
    ...e(-10,-97,11,-94),
    l('-4,-84 0,-81 5,-85'),
    ...ck(18,-86)
   ],
   'Figure-8'
  ],
  [
   [
    b(el(-1,-50,42,54,a=>1+.06*Math.sin(2*a+1)+.045*Math.sin(3*a)),3),
    ...e(-15,-72,17,-76),
    l('-7,-60 -2,-63 4,-59 9,-62'),
    l('-22,-86',2,8),
    l('8,-92',2,8),
    l('32,-62',2,8)
   ],
   'Potato'
  ],
  [
   [b(el(0,-31,57,36,a=>1+.03*Math.cos(4*a)),1),...e(-22,-50,24,-50),l('-3,-44 4,-44'),l('-6,-66 -8,-76 -2,-72 0,-82 5,-72 10,-77 8,-66',2)],
   'Steamed bun'
  ],
  [
   [
    b(Array.from({length:22},(_,i)=>{const t=i/22*T;return[44*Math.sin(t)*Math.pow(Math.sin(t/2),1.15)+2*Math.cos(t),-61-61*Math.cos(t)]}),6),
    l('2,-120 0,-132 -8,-140',4,4),
    l('0,-130 10,-138',4,4),
    ...e(-13,-66,14,-66,4),
    l('-5,-54 0,-50 5,-54')
   ],
   'Onion'
  ],
  [
   [
    b(xy('0,-108 14,-100 32,-66 50,-24 48,-2 24,2 -24,2 -48,-2 -50,-24 -32,-66 -14,-100')),
    f('-18,2 -19,-30 -10,-34 12,-34 19,-30 18,2',0),
    ...e(-12,-68,13,-70),
    l('-4,-56 1,-60 5,-55'),
    ...ck(23,-58,7,4)
   ],
   'Rice ball'
  ],
  [
   [
    b(xy('-38,2 -39,-28 -40,-60 -54,-72 -52,-96 -34,-108 0,-106 34,-109 52,-96 54,-74 40,-60 39,-28 38,2 0,4'),9),
    l('-30,-66 -40,-78 -36,-94 0,-96 36,-95 41,-78 31,-66',2,8),
    ...e(-16,-74,15,-74,4),
    l('-8,-60 -2,-55 5,-56 9,-61')
   ],
   'Toast'
  ],
  [
   [
    b([...el(0,-24,28,27,undefined,8,0,Math.PI),[-28,-60],[-26,-100],...el(1,-122,26,26,undefined,8,Math.PI,T),[28,-100],[27,-60]],5),
    ...e(-9,-128,12,-125),
    l('-2,-114 4,-114 4,-109 -2,-109 -2,-114',2),
    l('-3,-147 -5,-156',2),
    l('3,-147 6,-155',2)
   ],
   'Longy'
  ],
  [
   [b(el(0,-48,40,52,a=>1+.16*Math.cos(2*a-1.4)),7),...e(-8,-76,15,-75),l('4,-64 10,-61 15,-65'),l('-13,-88 -3,-85',3),l('11,-84 19,-85',3)],
   'Sweet potato'
  ],
  [
   [
    b(xy('0,-122 8,-112 16,-84 48,-86 58,-78 30,-52 46,-12 38,2 0,-14 -36,4 -46,-6 -30,-50 -58,-76 -50,-86 -17,-83 -9,-112'),3),
    ...e(-10,-70,12,-68),
    l('-6,-56 0,-51 7,-57'),
    ...ck(22,-62,7,4.5)
   ],
   'Shooting star'
  ],
  [
   [
    b(el(0,-46,49,44,a=>1+.13*Math.abs(Math.sin(3.5*a+.4)),36),1),
    l('-22,-64 -12,-64'),
    l('11,-65 21,-65'),
    l('-3,-53 0,-50 4,-53'),
    l('-3,-53 -4,-47',2,5)
   ],
   'Cloudy'
  ],
  [
   [
    b(xy('-46,-4 -52,-34 -44,-68 -44,-104 -36,-106 -18,-86 18,-87 38,-110 45,-104 46,-66 53,-34 46,-3 0,5'),9),
    f('14,-86 38,-106 44,-102 45,-68 30,-60 14,-70',8),
    ...e(-18,-66,20,-66,4),
    l('-2,-58 3,-58',3,2),
    l('-8,-50 -4,-47 0,-52 5,-47 9,-51',2),
    l('-36,-58 -58,-62',2),
    l('-36,-53 -57,-51',2),
    l('36,-58 59,-63',2),
    l('36,-53 58,-52',2)
   ],
   'Kitty'
  ],
  [
   [
    b(xy('-40,-2 -46,-32 -34,-66 -26,-78 -36,-118 -34,-146 -22,-148 -12,-118 -8,-84 6,-84 14,-112 34,-130 52,-122 40,-106 24,-78 36,-62 46,-32 40,-2 0,5'),1),
    l('-25,-136 -20,-108',5,2),
    l('38,-121 26,-104',5,2),
    ...e(-14,-64,14,-62),
    l('-4,-54 0,-51 0,-56 0,-51 5,-54',2),
    ...ck(26,-54)
   ],
   'Bunny'
  ],
  [
   [
    b(xy('-40,2 -50,-22 -44,-46 -26,-56 -30,-84 -14,-106 10,-106 26,-90 26,-60 42,-48 58,-56 52,-24 40,2 0,6'),3),
    f('-12,-80 4,-84 18,-79 24,-73 4,-68 -16,-72',7),
    l('-16,-74 4,-76 24,-73',2),
    ...e(-12,-91,14,-92),
    l('-4,-106 -6,-116 0,-112 4,-119 5,-106',2)
   ],
   'Platyduck'
  ]
 ].map(([s,n])=>[dEnc(s),n])
})();
/* 처음부터 있는 애들: 일곱. 글자('d:…')는 손그림 획이고, 글자가 이것과 똑같을 때만 원화 그림(PNG)으로 나온다.
   그림을 아직 못 받았거나 못 받으면 같은 글자의 손그림 획으로 나온다 */
const DOOS=[
 ['d:b453w9m2o9m1w9k1m9g1i5y1m4s1u4m203u2g3u2n4q2u3u3a3u3h4q3o3u443u4b4q4i3u4y3u554q5c3u5s3u5y4m664s6a5y669g5w9k549m.p44604c6o4k765k7a6s727s.f037j8c7f8n768u6u8u6l8n6h8c6l816u7u767u7f81.f437e8c7b8l728q6t8o6n8h6n876t80727y7b83.p916q8870827a8a.p9226542e5e2m54.p9258585g5i5o58.p923q523y5c4652.p92208o288y2g8o.p925c8s5k925s8s.p05345y.p054o5y.f03426k416q3w6s3r6q3q6k3r6e3w6c416e.f232r6i2n6o2e6q256o216i256c2e6a2n6c.f235r6i5n6o5e6q556o516i556c5e6a5n6c.p076w3u0o4g.p346w3u0o4g.f03134g0z4q0r4v0h4t0a4l0a4b0h430r410z46.f730y4g0v4n0o4q0h4n0e4g0h490o460v49.p04349k349y.p044o9k4o9y','Half-Knit'],
 ['d:b353w9o2s9c22881u701u6414600w5k12501c4s1g3o242o34264826582k603g6c4c6g4s6q506w5k6o605y645y705q88509c.f231a501g3o242o34264826582k603g6c4c6i50.f93104y6s4y6y5k6q6212620u5k.p05124y2s4u504u6q4y.p0514622s5y505y6o62.p031s521s5s.p032g522g5s.p033652365s.p033w523w5s.p034m524m5s.p035c525c5s.p036052605s.f833g4s3g403o3m443m4c404c4s.p043g4q3g403o3m443m4c404c4q.f33484a464d424d404a42474647.f334s325m325m3w4s3w.p034s325m32.p035m325m3w.p035m3w4s3w.p034s3w4s32.p025732573w.p024s3h5m3h.f93401q3w223m293a2930222w1q301e3a173m173w1e.p05401q3w223m293a2930222w1q301e3a173m173w1e401q3w22.p02381i3e1s.p023m1g3o1q.p246q5w76607c6g726s6s6k6y6a.p042q6e326m3e6e.p044e6e4q6m526e.p033o6u3w6y446u.f232q6w2m712e732671226w266r2e6p2m6r.f235q6w5m715e735671526w566r5e6p5m6r.p043e9m3ea0.p044e9m4ea0','Hat-House Acorn'],
 ['d:b553w9m349m2i9i2e8o267m1y8o1q9k179o0q9k0p8w128m1a7k1r6g285u2i5m2c582i4u2o4o2q3s2u303c2q3w2o4g2q4y30523s544o5a4u5g585a5m5k5u616g6i7k6q8m738w729k6l9o629k5u8o5m7m5e8o5a9i4o9m.f832m4s2q3s2u2y3c2o4g2o4y2y523s564s.f934w344r3c4e3h3w3j3e3h313c2w34312x3e2r3w2p4e2r4r2x.p034w344r3c4e3h3w3j3e3h313c2w34312x3e2r3w2p4e2r4r2x4w344r3c.p824i344e39433c3p3c3e393a343e2z3p2w432w4e2z4i34.p823q343w3142343w373q34.p022w3o2y42.p024w3k4u3w.p02304e324k.p03422q4626441q.f4346224k1g581i4y22.p0346224k1g581i4y2246224k1g.f43441s3o18361g3k1w.p03441s3o18361g3k1w441s3o18.f932e4q5e4q5k585c5q2g5q2858.p052i4q3w4m5a4q.p052g5q3w5s5c5q.p03324u325k.p033m4u3m5k.p03464u465k.p034q4u4q5k.p04343u3k3u.p04483u4o3u.p033s484048.f233b46394a324c2v4a2t462v4232403942.f234z464x4a4q4c4j4a4h464j424q404x42.f9328685k685k6q286q.p222e6k2s6c366k3k6c3y6k4c6c4q6k546c5g6k.p04267m286w2e64.p045m7m5k6w5e64.p04108m1794199m.p046s8m6l946j9m.p020v8y0z9g.p026x8y6t9g.p023096309k.p023k963k9k.p024896489k.p024s964s9k','Sleevie'],
 ['d:b853w9g349m1y9m2c8o2k7k2o6c2u5o2u5n2d59204q1u441v3i232x2h2f2z223l1v471v4t225b2f5p2x5x3i5y445s4q5f594y5n4y5o546c587k5g8o5u9m4o9m.p073c34281m.p343c34281m.p074k345q1m.p344k345q1m.f032n1m2j1w2b21211z1u1r1u1h21192b172j1c.f732i1m2f1t281w211t1y1m211f281c2f1f.f03651m611w5t215j1z5c1r5c1h5j195t17611c.f53601m5x1t5q1w5j1t5g1m5j1f5q1c5x1f.f435x3w5t4j5j53535j4j5t3w5x395t2p5j29531z4j1v3w1z39292p2p29391z3w1v4j1z53295j2p5t39.p05515l4p5s4b5x3w5y3h5x335s2r5l.p12223k2w3244365g2s.p121y46323o4i3u5s3e.p12244u3a4c4m4i5s44.p122o5e3o504o565g4u.p122o2g3i264i2c.p445m54645k686g5w765e7i.p043e6e.p044e6e.p033m6u3r6y3w6u416y466u.f23396u376y30702t6y2r6u2t6q306o376q.f23516u4z6y4s704l6y4j6u4l6q4s6o4z6q.p913c8c3a94.p914c844e90','Yarn Tree'],
 ['d:b953w9m2k9m1c9m0e9i0e9g1i5y265c38504g4y5k586g5w7074708g6o9g609m509m.p074c583w24.p344c583w24.p075658521m.p345658521m.p075y5k681y.p345y5k681y.p076i64742y.p346i64742y.f034b24472e3z2j3p2h3i293i1z3p1r3z1p471u.f734624432b3w2e3p2b3m243p1x3w1u431x.f035h1m5d1w55214v1z4o1r4o1h4v1955175d1c.f335c1m591t521w4v1t4s1m4v1f521c591f.f036n1y6j286b2d612b5u235u1t611l6b1j6j1o.f536i1y6f25682861255y1y611r681o6f1r.f037j2y7f38773d6x3b6q336q2t6x2l772j7f2o.f437e2y7b3574386x356u2y6x2r742o7b2r.p635k4g5w465k3w5w3m5m3c.f63384y4g4w5k566i5w7274728g6q9g609o2q9o32902i8g327s2k74366g2q5s3a5c.p042q9m32902i8g327s2k74366g2q5s3a5c3850.f633x583u5g3m5l3e5j385c38543e4x3m4v3u50.p043x583u5g3m5l3e5j385c38543e4x3m4v3u503x583u5g.p12485k4g5u4o5k.p125c5q5k605s5q.p124c6k4k6u4s6k.p12646m6c6w6k6m.p12648k6c8u6k8k.p123k8u3s94408u.p12647k6c7u6k7k.f030u9c0s9i0m9m0f9l0b9f0b990f930m920s96.p05166c265w.f03226q206x1u6z1o6x1m6q1o6j1u6h206j.p030q8o108c1c8i.f231t7g1q7l1i7n1a7l177g1a7b1i791q7b.p04289m28a0.p045c9m5ca0','Needlehog'],
 ['d:b153w9m289m1c980w88107c2074286c285c2s4g3g444c44504g5k5c5k6c5s746s7c6w886g985k9m.f830y7a28723w785k726u7a6y886i985k9o289o1a980u88.p05107a28723w785k726s7a.p23167u2k7k3w7w587k6m7u.p53128i2s8a4g8m6g8a.p331k923c9a50906c96.p921s8s3g8o5c8w.p24127g0i700q6i.p546q7g7a72766i.p346m8w7a8y7e8k.p44148s0g8s.p233w443m3k40384c3k423u.p043i5e.p044m5c.f034a604865446840653y60405v445s485v.f23375w34612w632o612l5w2o5r2w5p345r.f235h5u5e5z56614y5z4v5u4y5p565n5e5p','Scrap'],
 ['d:b95496e3u5j36542g4z1r55165j0r660n6u0r7j13851n8k258s1s9017940u9a189j209n389m4o9n649l6t9a748k777k726q6p65645t5f5p4r5y.f732g4z1r55165j0r660n6u0r7j13851n8k2c8r328m3q88457l4b6y47693u5j3654.p82135v1s632i6i38754080.p821m5e2b5l2z5z3n6k4b7d.p822i56325g3k5r3z654c6k.p821s6b1a6q107c17801v8c2o8d38803g7j.p822f6s1v6v1j7c1p7w2b832s7r2q782c72207b247n2f7l.p05496e4c6z457n3q88328m2c8s258t.p062f5c2a4p2f442u3t3d3s3n453i4k354m314c.p722f5c2a4p2f442u3t3d3s3n453i4k354m314c.p06505x4w5e4o4x.p92505x4w5e4o4x.f034w4o4u4v4o4y4g4x4c4r4c4k4g4f4o4d4u4h.f734t4o4r4t4m4v4h4t4f4o4h4j4m4h4r4j.p06655u6a5d6k4y.p92655u6a5d6k4y.f036y4p6w4w6p506i4y6e4t6e4m6i4g6p4f6w4i.f736v4p6t4u6o4w6j4u6h4p6j4k6o4i6t4k.p045c7d.p046c7b.p035l7n5p7t5u7p5z7t637n.f23567t537x4w7z4p7x4m7t4p7o4w7n537o.f23727q6z7u6s7w6l7u6i7q6l7m6s7k6z7m','Dawdle']
];
/* 옛 기본 13종(감자·식빵…)은 저장된 글자를 고치지 않고, 그릴 때만 여섯 중 하나로 바꿔 보인다. 이 표를 비우면 옛 모습으로 돌아간다 */
[0,1,2,3,4,5,0,1,2,3,4,5,0].forEach((j,i)=>DMAP.set(DOO0[i][0],DOOS[j][0]));
/* 원화 아이의 뜨개 조각: 편물(지금 작품의 실 색·길이)·바늘·코·손을 코드로 그려 몸 그림(kb) 위에 얹는다.
   자리 값은 원화(art213m/gen5.py)의 뜨개 자리를 앱 단위로 옮긴 것. A·B=바늘 [손잡이x,y,끝x,y], q=편물 [위왼,위오,아래왼,아래오 x], fl=바닥 y, lp=코 x 셋,
   z=굵기 배율, u=먹선 배율, hc=손 색, h=[왼손,오른손] 자리(없으면 null). 쓰는 요소는 g·path·circle·ellipse 뿐이라 bake() 가 그대로 그린다 */
const PKIT={'deol':{'A':[-61.55,-27.5,-36.89,-32.62],'B':[-33.16,-26.1,-48.98,-34.71],'q':[-55.96,-39.68,-57.36,-37.82],'fl':-1.5,'lp':[-53.64,-47.59,-41.54],'z':0.233,'u':0.352,'hc':'#9FD06E','h':[null,[-36.89,-28.66]]},'doto':{'A':[-59.85,-24.65,-25.41,-31.8],'B':[-20.21,-22.7,-42.31,-34.73],'q':[-52.05,-29.31,-54.0,-26.71],'fl':-1.16,'lp':[-48.8,-40.36,-31.91],'z':0.325,'u':0.342,'hc':'#F6DE9E','h':[null,[-25.41,-26.28]]},'somae':{'A':[-19.8,-28.98,15.18,-36.24],'B':[20.46,-27.0,-1.98,-39.21],'q':[-11.88,11.22,-13.86,13.86],'fl':-6.6,'lp':[-8.58,0.0,8.58],'z':0.33,'u':0.3,'hc':'#7DB9EA','h':[[-14.52,-30.38],[15.18,-30.63]]},'namu':{'A':[16.38,-27.09,52.55,-34.6],'B':[58.01,-25.05,34.81,-37.67],'q':[24.57,48.46,22.52,51.19],'fl':-1.5,'lp':[27.98,36.86,45.73],'z':0.341,'u':0.341,'hc':'#A9744E','h':[[21.84,-28.57],null]},'jatu':{'A':[-18.27,-36.46,15.12,-43.39],'B':[20.16,-34.57,-1.26,-46.23],'q':[-10.71,11.34,-12.6,13.86],'fl':-4.65,'lp':[-7.56,0.63,8.82],'z':0.315,'u':0.315,'hc':'#FFF7E8','h':[[-13.23,-37.83],[15.12,-38.04]]},'dochi':{'A':[-59.4,-10.5,-33.0,-17.76],'B':[-23.76,-5.22,-42.9,-21.06],'q':[-56.1,-34.98,-58.74,-32.34],'fl':-1.59,'lp':[-52.8,-45.54,-38.28],'z':0.238,'u':0.33,'hc':'#FFEBCB','h':[[-32.67,-16.77],[-26.73,-8.19]]},'neurin':{'A':[16.5,-16.22,46.23,-22.39],'B':[50.72,-14.54,31.65,-24.91],'q':[23.23,42.87,21.55,45.11],'fl':-1.5,'lp':[26.04,33.33,40.62],'z':0.28,'u':0.33,'hc':'#FDEAC6','h':[[20.99,-17.48],[46.23,-17.62]]}},
pkM={L:[0,0,0,0,0,0],R:[2,-6,-4,5,-5,0],b:[-4,6,5,-3,5,0],U:[1,-9,-2,-4,-8,-4],TL:[0,-2,0,1,-2,-6],TR:[3,-10,-5,6,-9,0]};
function picKnit(P,{yarn='#AE3A5B',len=12,pose='',hook=false}={}){
 const K=P.kit,z=K.z,u=K.u,O='#2A2422',M=(pkM[pose]||pkM.L).map(v=>v*z),r=rnd((Object.keys(pkM).indexOf(pose)+2)*53),j=a=>(r()-.5)*a,n1=v=>Math.round(v*10)/10,
 [ax,ay0,bx,by0]=K.A,ay=ay0+M[5],by=by0+M[5]*.5,yA=x=>ay+(x-ax)*(by-ay)/(bx-ax),L=Math.hypot(bx-ax,by-ay),ux=(bx-ax)/L,uy=(by-ay)/L,
 lum=(c=>(parseInt(c.slice(1,3),16)*299+parseInt(c.slice(3,5),16)*587+parseInt(c.slice(5,7),16)*114)/255000)(yarn),sh=lum>.42?mix(yarn,O,.34):mix(yarn,'#ffffff',.45),
 t=Math.max(0,Math.min(1,(len-4)/26)),tl=[K.q[0],yA(K.q[0])+1.2],tr=[K.q[1],yA(K.q[1])+1.2],av=K.fl-Math.max(tl[1],tr[1]),f=.4+.6*t,
 bl=[tl[0]+(K.q[2]-tl[0])*f,Math.max(tl[1],tr[1])+av*f],br=[tr[0]+(K.q[3]-tr[0])*f,bl[1]],
 ln=(a,b,w,c)=>`<path d="M${n1(a[0])} ${n1(a[1])}Q${n1((a[0]+b[0])/2+j(1.6*z/.3))} ${n1((a[1]+b[1])/2+j(1.6*z/.3))} ${n1(b[0])} ${n1(b[1])}" fill="none" stroke="${c}" stroke-width="${n1(w)}"/>`,
 stick=(a,b,kc)=>ln(a,b,9*z+8*u,O)+ln(a,b,9*z,'#EDB45C')+`<circle cx="${n1(a[0])}" cy="${n1(a[1])}" r="${n1(11*z)}" fill="${kc}" stroke="${O}" stroke-width="${n1(7*u)}"/>`,
 hand=(p,dy=0)=>p?`<ellipse cx="${n1(p[0])}" cy="${n1(p[1]+dy)}" rx="${n1(12*z)}" ry="${n1(10*z)}" fill="${K.hc}" stroke="${O}" stroke-width="${n1(7*u)}"/>`:'';
 let o=`<path d="M${n1(tl[0])} ${n1(tl[1])}L${n1(tr[0])} ${n1(tr[1])}Q${n1((tr[0]+br[0])/2+j(2))} ${n1((tr[1]+br[1])/2)} ${n1(br[0])} ${n1(br[1])}Q${n1((bl[0]+br[0])/2)} ${n1(bl[1]+1+j(1.4))} ${n1(bl[0])} ${n1(bl[1])}Q${n1((tl[0]+bl[0])/2+j(2))} ${n1((tl[1]+bl[1])/2)} ${n1(tl[0])} ${n1(tl[1])}Z" fill="${yarn}" stroke="${O}" stroke-width="${n1(9*u)}"/>`;
 // 코 무늬: 실 색보다 어둡거나(밝은 실) 밝은(어두운 실) V 를 줄마다 어긋나게
 const rs=7.2*z/.3,vw=2.7*z/.3,vh=1.5*z/.3;let v='',row=0;
 for(let y=tl[1]+rs*.95;y<bl[1]-vh-1;y+=rs,row++){const g=(y-tl[1])/Math.max(1,bl[1]-tl[1]),x0=tl[0]+(bl[0]-tl[0])*g,x1=tr[0]+(br[0]-tr[0])*g,n=row%2?2:3;
  for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+(row%2?1:.5))/3,yy=y+(x-x0)/(x1-x0)*(tr[1]-tl[1])*(1-g);v+=`M${n1(x-vw)} ${n1(yy-vh)}L${n1(x+j(.6))} ${n1(yy+vh)}L${n1(x+vw)} ${n1(yy-vh)}`}}
 if(v)o+=`<path d="${v}" fill="none" stroke="${sh}" stroke-width="${n1(5*u)}"/>`;
 const B=[K.B[0]+M[0],K.B[1]+M[1],K.B[2]+M[2],K.B[3]+M[3]],rh=K.h[1]&&[K.h[1][0],K.h[1][1]+M[4]],lh=K.h[0]&&[K.h[0][0],K.h[0][1]+M[5]];
 if(hook){
  // 코바늘 하나: 편물 위 오른쪽 모서리의 고리에 바늘 끝이 걸리고, 고리에서 나온 실이 오른손(없으면 손잡이) 쪽으로 간다
  const T=[tr[0]-1.5*z/.3+M[2]*.4,tr[1]-2.2*z/.3+M[3]*.4],G=[B[0],B[1]],mid=[G[0]+(T[0]-G[0])*.38,G[1]+(T[1]-G[1])*.38],
  lp=(x,y,a)=>`<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(a)}" ry="${n1(a*.8)}" fill="${yarn}" stroke="${O}" stroke-width="${n1(6*u)}"/>`;
  for(const x of K.lp)o+=lp(x,yA(x)+1.2,5.5*z);
  o+=lp(tr[0]-1,tr[1]-.6,7*z);
  o+=ln(T,[G[0]-3*z/.3,G[1]-9*z/.3],4*z+7*u,O)+ln(T,[G[0]-3*z/.3,G[1]-9*z/.3],4*z,yarn);
  o+=ln(G,T,6*z+8*u,O)+ln(G,T,6*z,'#C6DCEA')+ln(G,mid,10*z+8*u,O)+ln(G,mid,10*z,'#E58A9A');
  o+=`<path d="M${n1(T[0])} ${n1(T[1])}q${n1(-4*z)} ${n1(-1*z)} ${n1(-3*z)} ${n1(5*z)}" fill="none" stroke="${O}" stroke-width="${n1(5*z+3*u)}"/>`;
 }else{
  o+=stick([B[0],B[1]],[B[2],B[3]],'#FFD35C')+stick([ax,ay],[bx,by],'#E4575F');
  // 코 셋: 바늘을 감고 내려와 편물 윗단에 이어진다
  for(const x of K.lp){const y=yA(x),hw=7*z,lg=17*z,nx=-uy,ny=ux,d=`M${n1(x-ux*hw+nx*lg)} ${n1(y-uy*hw+ny*lg)}C${n1(x-ux*hw*1.35-nx*(lg+u))} ${n1(y-uy*hw*1.35-ny*(lg+u))} ${n1(x+ux*hw*1.35-nx*(lg+u))} ${n1(y+uy*hw*1.35-ny*(lg+u))} ${n1(x+ux*hw+nx*lg)} ${n1(y+uy*hw+ny*lg)}`;
   o+=`<path d="${d}" fill="none" stroke="${O}" stroke-width="${n1(8*z+8*u)}"/><path d="${d}" fill="none" stroke="${yarn}" stroke-width="${n1(8*z)}"/>`}
 }
 return`<g stroke-linecap="round" stroke-linejoin="round">${o}${hand(lh)}${hand(rh)}</g>`
}
// 실이 걸릴 자리: 오른 바늘 끝 가까이(코바늘이면 고리에서 나온 실의 끝). [x, y, 바늘 방향 x, y]. 자세(q)마다 바늘이 움직이는 만큼 따라간다
function kitEnd(K,hook,q){
 const M=(pkM[q]||pkM.L).map(v=>v*K.z),x0=K.B[0]+M[0],y0=K.B[1]+M[1],x1=K.B[2]+M[2],y1=K.B[3]+M[3],L=Math.hypot(x0-x1,y0-y1);
 return hook?[x0-10*K.z,y0-30*K.z,0,0]:[x1+(x0-x1)*.3,y1+(y0-y1)*.3,(x0-x1)/L,(y0-y1)/L]
}
// 원화 그림이 도착하면: 임시 그림으로 구워 둔 것을 버리고 뜨기 화면(같이 있기)을 다시 그린다
let picFT=0;
const picFresh=()=>{clearTimeout(picFT);picFT=setTimeout(()=>{try{if(typeof cache!='undefined')cache.clear();if(typeof room=='function')room()}catch(e){}},80)};
/* 원화 그림. f=파일 이름 앞머리, 정사각 그림(352px, 도장만 240px)을 x -66, y -126 에 한 변 132 로 놓는다(발끝이 y=0) */
const PICQ=['s','kb','b','r','st','l','h','hb'],PICV=2,
PICF=new Map(['deol','doto','somae','namu','dochi','jatu','neurin'].map((f,i)=>[DOOS[i][0],{f:'f-'+f,kit:PKIT[f],ok:0,u(q){return`${this.f}-${q}.png?v=${PICV}`}}])),
dPic=k=>{const P=PICF.get(dMap(k));return P&&P.ok?P:null},
picS=(P,q,sh=1)=>`${sh?'<ellipse cx="2" cy="5" rx="42" ry="6" fill="#2b2018" opacity=".17"/>':''}<image href="${P.u(q)}" x="-66" y="-126" width="132" height="132"/>`,
/* 홈·집중 화면용: 방석에 앉은 그림(330×485)을 x -66, y -168 에 폭 132 높이 194 로. 얼굴이 손뜨개(y -50 아래)보다 위에 있다 */
picH=(P,q)=>`<ellipse cx="2" cy="5" rx="44" ry="6" fill="#2b2018" opacity=".17"/><image href="${P.u(q)}" x="-66" y="-168" width="132" height="194"/>`,
/* 아이마다: 홈 그림의 눈높이, 손 색, 손 크기, 컵이 가운데에서 비켜 갈 만큼(입이 옆에 있는 아이만), 얼굴 옆 글자가 비켜 설 만큼 */
PICM={deol:[-73,'#9FD06E',1],doto:[-69,'#F6DE9E',.92],somae:[-71,'#7DB9EA',1],namu:[-66,'#A9744E',.92],dochi:[-69,'#FFEBCB',.85,[-26,-6]],jatu:[-73,'#FFF7E8',.92],neurin:[-67,'#FDEAC6',.9,[34,-4],30]},
/* 옆모습인 아이가 그림에서 보는 쪽(-1 왼쪽, 1 오른쪽). 앞을 보는 아이와 직접 그린 아이는 0. sdTurn: d 쪽을 보게 하려면 뒤집어야 하는가 */
SDW={dochi:-1,neurin:1},
sdOf=k=>{const P=PICF.get(dMap(k));return P?SDW[P.f.slice(2)]||0:0},
sdTurn=(k,d)=>{const s=sdOf(k);return!!(s&&d&&s!=(d<0?-1:1))},
picM=k=>{const P=PICF.get(dMap(k));return P&&P.ok?PICM[P.f.slice(2)]:null},
picN={b:'b',U:'b',F:'l'};
for(const P of PICF.values()){let n=0;for(const q of PICQ){const i=new Image;i.onload=()=>{if(++n==PICQ.length){P.ok=1;typeof tArt!='undefined'&&tArt.clear();picFresh()}};i.src=P.u(q)}}

const dUnd=s=>s.t=='f'||s.t=='p'&&s.w==9&&s.p.length>1,
dLastU=S=>{let k=0;S.forEach((s,i)=>{if(i&&dUnd(s))k=i});return k};
