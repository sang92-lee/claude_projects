/* ---------- 지도 손맛 ----------
   길·풀·팻말·꽃·깔개를 크레용으로 손으로 그린 듯: 선이 살짝 삐뚤고 굵기가 조금씩 다르다.
   모양은 자리와 번호로 정한 씨앗에서 처음 한 번만 만들어 두고(Path2D) 프레임마다 그대로 쓴다. 그래서 선이 떨리지 않고 느려지지도 않는다.
   선과 결은 꼬물이·실뭉치와 같은 도구(crL·crW·crInkD·crCv·crHatD)로 만든다 */
// 점들을 st 간격으로 펴고, g 간격으로 a 만큼 느리게 출렁이게 한다(손이 살짝 빗나간 선)
const hwob=(p,z,r,a,g=24,st=3)=>{
 const Q=crL(p,z,st),n=Q.length;
 if(n<3)return Q;
 const W=crW(n,g/st,r,z),V=crW(n,g*.37/st,r,z);
 return Q.map((q,i)=>{const u=Q[z?(i+n-1)%n:Math.max(0,i-1)],v=Q[z?(i+1)%n:Math.min(n-1,i+1)],x=v[0]-u[0],y=v[1]-u[1],l=Math.hypot(x,y)||1,o=(W(i)+V(i)*.35)*a;return[q[0]-y/l*o,q[1]+x/l*o]})
};
// SVG 길(d)을 촘촘한 점으로 편다: [{p:[[x,y]…],z:닫힘}]. 모르는 글자가 있으면 null
function hFlat(d){
 const T=d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g)||[],S=[];
 let i=0,c='',x=0,y=0,sx=0,sy=0,px=0,py=0,P=null,pc='';
 const n=()=>+T[i++],
 go=()=>{if(!P){P=[[x,y]];S.push({p:P,z:0})}},
 ln=(X,Y)=>{go();const k=Math.max(1,Math.ceil(Math.hypot(X-x,Y-y)/3));for(let j=1;j<=k;j++)P.push([x+(X-x)*j/k,y+(Y-y)*j/k]);x=X;y=Y},
 cb=(a,b,e,f,X,Y)=>{go();const k=Math.max(2,Math.ceil((Math.hypot(a-x,b-y)+Math.hypot(e-a,f-b)+Math.hypot(X-e,Y-f))/2.5)),x0=x,y0=y;for(let j=1;j<=k;j++){const t=j/k,u=1-t;P.push([u*u*u*x0+3*u*u*t*a+3*u*t*t*e+t*t*t*X,u*u*u*y0+3*u*u*t*b+3*u*t*t*f+t*t*t*Y])}x=X;y=Y},
 arc=(rx,ry,ph,fa,fs,X,Y)=>{
  rx=Math.abs(rx);ry=Math.abs(ry);
  if(!rx||!ry)return ln(X,Y);
  go();
  ph*=Math.PI/180;
  const co=Math.cos(ph),si=Math.sin(ph),dx=(x-X)/2,dy=(y-Y)/2,x1=co*dx+si*dy,y1=co*dy-si*dx,L=x1*x1/(rx*rx)+y1*y1/(ry*ry);
  if(L>1){rx*=Math.sqrt(L);ry*=Math.sqrt(L)}
  const s=(fa!=fs?1:-1)*Math.sqrt(Math.max(0,(rx*rx*ry*ry-rx*rx*y1*y1-ry*ry*x1*x1)/(rx*rx*y1*y1+ry*ry*x1*x1||1))),c1=s*rx*y1/ry,c2=-s*ry*x1/rx,cx=co*c1-si*c2+(x+X)/2,cy=si*c1+co*c2+(y+Y)/2,a0=Math.atan2((y1-c2)/ry,(x1-c1)/rx);
  let da=Math.atan2((-y1-c2)/ry,(-x1-c1)/rx)-a0;
  if(fs&&da<0)da+=Math.PI*2;
  if(!fs&&da>0)da-=Math.PI*2;
  const k=Math.max(2,Math.ceil(Math.abs(da)*Math.max(rx,ry)/2.5));
  for(let j=1;j<=k;j++){const t=a0+da*j/k,u=rx*Math.cos(t),v=ry*Math.sin(t);P.push([cx+u*co-v*si,cy+u*si+v*co])}
  x=X;y=Y
 };
 while(i<T.length){
  if(/[a-zA-Z]/.test(T[i]))c=T[i++];
  const r=c>='a',C=c.toUpperCase(),ox=r?x:0,oy=r?y:0;
  if(C=='M'){x=n()+ox;y=n()+oy;sx=x;sy=y;P=null;go();c=r?'l':'L'}
  else if(C=='Z'){if(P){if(Math.hypot(sx-x,sy-y)>.4)ln(sx,sy);if(P.length>2)P.pop();S[S.length-1].z=1}x=sx;y=sy;P=null}
  else if(C=='L')ln(n()+ox,n()+oy);
  else if(C=='H')ln(n()+ox,y);
  else if(C=='V')ln(x,n()+oy);
  else if(C=='Q'||C=='T'){
   let a,b;
   if(C=='Q'){a=n()+ox;b=n()+oy}else if(pc=='Q'||pc=='T'){a=2*x-px;b=2*y-py}else{a=x;b=y}
   const X=n()+ox,Y=n()+oy;
   px=a;py=b;
   cb(x+(a-x)*2/3,y+(b-y)*2/3,X+(a-X)*2/3,Y+(b-Y)*2/3,X,Y)
  }
  else if(C=='C'||C=='S'){
   let a,b;
   if(C=='C'){a=n()+ox;b=n()+oy}else if(pc=='C'||pc=='S'){a=2*x-px;b=2*y-py}else{a=x;b=y}
   const e=n()+ox,f=n()+oy,X=n()+ox,Y=n()+oy;
   px=e;py=f;
   cb(a,b,e,f,X,Y)
  }
  else if(C=='A'){const rx=n(),ry=n(),ph=n(),fa=n(),fs=n();arc(rx,ry,ph,fa,fs,n()+ox,n()+oy)}
  else return null;
  if(isNaN(x+y))return null;
  pc=C
 }
 return S.filter(q=>q.p.length>1)
}
/* 한 번 만들어 두는 지도 조각. 숲 한 칸(840×1120) 안의 자리로 만든다 */
const HW={bd:new Map};
function hwMap(){
 if(HW.ok)return HW;
 HW.ok=1;
 HW.ink=mix('#B08A78',DINK,.42);
 HW.fi=mix('#8A6A55',DINK,.45);
 let rim='',inn='',ic='',ir='',stp='',dsh='';
 const P2=d=>new Path2D(d),
 ink=(p,z,w,r,a=.25,st=2.4)=>{const[C,d]=crInkD(p,z,w,r,a,st);ic+=C;ir+=d},
 // 길 하나: 가운데 선 fn 을 따라 양쪽 가장자리가 따로 출렁인다. k 0 테두리 띠, 1 안쪽 칠, 2 줄무늬
 road=(fn,L,sd)=>{
  const r=rnd(sd),n=Math.round(L/7),A=[15,5,15,5,10,10].map(g=>crW(n,g,r,1)),
  // 가운데 동그라미 가까이에서는 흔들림을 줄여 이음매가 맞게 한다
  cal=q=>Math.min(1,Math.max(0,(Math.abs(q-L/2)-56)/44)),
  hw=(q,s,k)=>{const i=Math.max(0,Math.min(n,q/L*n)),c=cal(q);return 41+(s>0?A[0](i)*3.1+A[1](i)*1.2:A[2](i)*3.1+A[3](i)*1.2)*c-(k?4.5+A[s>0?4:5](i)*c+(k>1?.7:0):0)},
  nr=q=>{const[x,y]=fn(q),[a,b]=fn(q+1),l=Math.hypot(a-x,b-y);return[x,y,-(b-y)/l,(a-x)/l]},
  at=(q,s,k)=>{const[x,y,u,v]=nr(q),h=hw(q,s,k)*s;return[x+u*h,y+v*h]},
  Q=[-1.5];
  for(let i=0;i<=n;i++)Q.push(i/n*L);
  Q.push(L+1.5);
  for(const k of[0,1]){const P=[...Q.map(q=>at(q,1,k)),...Q.map(q=>at(q,-1,k)).reverse()];k?inn+=crD(P,1):rim+=crD(P,1)}
  for(const s of[1,-1])for(const[a,b]of[[-2,L/2-49.5],[L/2+49.5,L+2]]){const P=[];for(let q=a;q<b;q+=7)P.push(at(q,s,0));P.push(at(b,s,0));ink(P,false,3.6,r)}
  for(let q=28;q<L;q+=56){const j=()=>(r()-.5)*4.6;stp+=crD([at(q+j()*.6,1,2),at(q+j()*.6,-1,2),at(q+14+j(),-1,2),at(q+14+j(),1,2)],1)}
  for(let q=4;q<L-7;){
   const l=3.6+r()*3.2,o=(r()-.5)*2.6,p=o+(r()-.5)*1.8;
   if(Math.abs(q-L/2)>62){const[x,y,u,v]=nr(q),[a,b,e,f]=nr(q+l);dsh+=`M${cr1(x+u*o)} ${cr1(y+v*o)}L${cr1(a+e*p)} ${cr1(b+f*p)}`}
   q+=l+8.5+r()*3.5
  }
  return[hw(0,1,0),hw(0,-1,0),hw(0,1,1),hw(0,-1,1),at]
 },
 v0=road(y=>[vx(y),y],CH,2211);
 road(x=>[x,hy(x)],CW,2212);
 // 길이 만나는 동그라미 마당
 {
  const r=rnd(2213),cx=vx(CH/2),cy=hy(CW/2),ring=(a,am,g)=>hwob(crRing(cx,cy,a,a*.985,Math.ceil(a*.7)+8),true,r,am,g,3),B=ring(65.5,.7,44);
  rim+=crD(B.slice().reverse(),1);   // 길과 같은 방향으로 돌아야 겹친 데가 비지 않는다
  ink(B,true,3.6,r,.2);
  HW.pz=[P2(crD(ring(61.5,1.2,40),1)),P2(crD(ring(56.5,1.4,34),1))];
  let c='',d='';
  for(const q of[43,28,13]){const[C,D]=crInkD(ring(q,1.2+q*.022,20),true,4.8,r,.3,2);c+=C;d+=D}
  HW.pr=[P2(c),P2(d)]
 }
 HW.rim=P2(rim);HW.inn=P2(inn);HW.ic=P2(ic);HW.ir=P2(ir);HW.stp=P2(stp);HW.dsh=P2(dsh);
 // 풀: 줄은 맞추되 하나하나 자리·크기·기울기가 다르다
 {
  const r=rnd(2214),p=new Path2D();
  for(let y=20;y<CH;y+=32)for(let X=10;X<CW-16;X+=42){
   const s=(y-20)/32%2*20,a=X+s+5+(r()-.5)*10,b=y+6+(r()-.5)*8,l=5+(r()-.5)*2.6,m=5+(r()-.5)*2.6,t=(r()-.5)*3;
   const e=a+(r()-.5)*1.4;
   p.moveTo(a-l,b-6-t+(r()-.5)*1.6);
   p.quadraticCurveTo(a-l*.3+(r()-.5)*1.6,b-1.2-r()*1.2,e,b);
   p.quadraticCurveTo(a+m*.3+(r()-.5)*1.6,b-1.2-r()*1.2,a+m,b-6+t+(r()-.5)*1.6)
  }
  HW.gr=p
 }
 // 숲 한 칸의 땅: 위와 왼쪽 가장자리의 물결이 크기도 높이도 조금씩 다르다
 {
  const r=rnd(2290);
  let d='M0 0';
  for(let X=0;X<CW;){const w=24+r()*14,e=CW-X-w<20?CW-X:w;d+=`Q${cr1(X+e/2+(r()-.5)*6)} ${cr1(-9-r()*9)} ${cr1(X+e)} 0`;X+=e}
  d+=`L${CW} ${CH}L0 ${CH}`;
  for(let Y=CH;Y>0;){const w=22+r()*14,e=Y-w<20?Y:w;d+=`Q${cr1(-9-r()*9)} ${cr1(Y-e/2+(r()-.5)*6)} 0 ${cr1(Y-e)}`;Y-=e}
  HW.gd=P2(d+'Z')
 }
 // 바닷가 선이 삐뚤게 들고 난다
 {const r=rnd(2291),W=crW(80,7,r,0),V=crW(80,2.3,r,0);HW.sn=Array.from({length:80},(_,i)=>W(i)*7+V(i)*3)}
 // 먼지·작은 점: 반지름 1 짜리 삐뚤한 동그라미
 HW.pf=[0,1,2].map(v=>{const r=rnd(2292+v);return P2(crD(hwob(crRing(0,0,1,.9+r()*.12,10),true,r,.11,1.6,.22),1))});
 // 우편함 위로 뜨는 편지
 {const r=rnd(2295),B=hwob([[-13,-5.5],[-12.4,-9],[-9,-9.4],[0,-8.6],[9,-9.2],[12.6,-8.8],[13.2,-5],[12.6,0],[13,5.5],[12.3,9],[9,9.3],[0,8.7],[-9,9.4],[-12.6,8.8],[-13.2,5],[-12.6,0]],true,r,.35,9,1.4);HW.env=[[P2(crD(B,1)),'F',0],...crCv(B,true,2.3,'I',r,.12,1.4),...crCv([[-11.6,-7.4],[-5.5,-2],[0,2.4],[5.8,-2.4],[11.7,-7.8]],false,2,'I',r,.12,1.4)]}
 // 빈 터의 점선: 길이와 높이가 조금씩 다른 붓 자국
 HW.lot=[0,1,2,3].map(v=>{
  const r=rnd(2220+v);
  let d='';
  for(let q=-45+r()*3;q<38;){const l=7+r()*4.5,y=(r()-.5)*2.6;d+=`M${cr1(q)} ${cr1(y)}Q${cr1(q+l/2)} ${cr1(y+(r()-.5)*2.6)} ${cr1(Math.min(45,q+l))} ${cr1(y+(r()-.5)*2.2)}`;q+=l+6.5+r()*3.5}
  return P2(d)
 });
 // 꽃 여섯 가지: 꽃잎 다섯이 크기도 간격도 조금씩 다르다
 HW.fl=[0,1,2,3,4,5].map(v=>{
  const r=rnd(2230+v),t0=r()*6.28;
  let d='';
  for(let i=0;i<5;i++){const t=t0+i*1.2566+(r()-.5)*.24,q=4.9+(r()-.5),a=4.3+(r()-.5);d+=crD(hwob(crRing(Math.sin(t)*q,-Math.cos(t)*q,a,a*(.86+r()*.22),9),true,r,.4,6,1.2),1)}
  return[P2(d),P2(crD(hwob(crRing((r()-.5)*.8,(r()-.5)*.8,3.3,3.1,8),true,r,.3,5,1),1))]
 });
 // 점선을 손바느질처럼: 고리 E 를 따라 길이가 조금씩 다른 땀
 const sew=(E,r,a,b,g)=>{let d='';for(let i=0;i<E.length-a-1;){const l=a+(r()*b|0);d+='M'+E.slice(i,i+l+1).map(q=>cr1(q[0])+' '+cr1(q[1])).join('L');i+=l+g+(r()*2|0)}return P2(d)};
 // 모임터 깔개
 {
  const r=rnd(2240),O=hwob(crRing(0,-5,186,118,44),true,r,3.4,74,5),T=hwob(crRing(0,-5,174,106,44),true,r,2.4,60,5);
  HW.mat={o:P2(crD(O,1)),s:P2(crD(T.map(([x,y])=>[x,y+4]),1)),t:P2(crD(T,1)),i:crCv(O,true,3.8,'I',r,.2,2.4),st:sew(crL(hwob(crRing(0,-5,163,96,40),true,r,1.8,46,4),true,2),r,4,2,4),n:crCv(hwob(crRing(0,-5,66,36,22),true,r,2,36,3),true,3,'N',r,.25,2)}
 }
 // 방석
 HW.cu=[0,1,2].map(v=>{const r=rnd(2250+v),B=hwob(crRing(0,-1,34,10.5,26),true,r,.9,26,2.4);return{b:P2(crD(B,1)),i:crCv(B,true,2.7,'I',r,.15,1.6),s:sew(crL(hwob(crRing(0,-1,29,7.6,22),true,r,.6,20,2),true,1.5),r,2,2,2)}});
 // 집 앞 빨랫줄: 살짝 기운 기둥 둘과 늘어진 줄
 HW.ln=[0,1].map(v=>{const r=rnd(2280+v),j=m=>(r()-.5)*m,a=j(3),b=j(3),S=[];for(let i=0;i<=16;i++){const t=i/16,u=1-t;S.push([u*u*(-56+a)+2*u*t*j(1.2)+t*t*(56+b),u*u*36+2*u*t*44+t*t*36+j(.9)])}return{p:[...crCv([[-56+j(1.5),72],[-56+j(2.4),52],[-56+a,33]],false,4.9,'P',r,.12,1.6),...crCv([[56+j(1.5),72],[56+j(2.4),52],[56+b,33]],false,4.9,'P',r,.12,1.6)],s:P2(crD(S))}});
 // 퀴즈 물음표 동그라미
 {const r=rnd(2260),B=hwob(crRing(0,0,11.2,10.8,16),true,r,.6,12,1.6);HW.qz=[[P2(crD(B,1)),'F',0],...crCv(B,true,3.3,'I',r,.15,1.4)]}
 // 공원(가운데 칸, 숲 한 칸과 같은 840×1120 안의 자리): 큰 나무 앞마당, 나무를 한 바퀴 도는 둘레길. 네 방향 숲길은 숲의 십자길을 잘라 쓴다(HW.pk.cl)
 {
  const r=rnd(2270),px=TX-CW,ey=TY+18,ry=300,el=(cx,cy,a,b,am,g)=>hwob(crRing(cx,cy,a,b,Math.ceil((a+b)/9)),true,r,am,g,5),box=(...q)=>{const p=new Path2D();for(const[x,y,w,h]of q)p.rect(x,y,w,h);return p},
  O=el(px,ey,238,126,2.6,70),A=el(px,ry,262,270,2.8,80),B=el(px,ry,204,212,2.4,70),A1=el(px,ry,257.500,265.500,2.2,80),B1=el(px,ry,208.500,216.500,2,70),rev=q=>q.slice().reverse();
  let I='',J='',c='',d='',ds='';
  const ik=(p,z,w,a=.25)=>{const[C,D]=crInkD(p,z,w,r,a,2.4);I+=C;J+=D};
  ik(A,true,3.6);
  ik(B,true,3.4);
  ik(O,true,3.8);
  for(const q of[.84,.66,.48]){const[C,D]=crInkD(el(px,ey,230*q,118*q,2,40),true,4.8,r,.3,2.4);c+=C;d+=D}
  // 둘레길 가운데 점선: 마당과 만나는 아래쪽은 비운다
  {const E=crL(el(px,ry,233,241,1.6,60),true,2);for(let i=0;i<E.length-4;){const l=2+(r()*2|0),q=E[i];if(q[1]<ey-104&&!(q[1]<82&&Math.abs(q[0]-px)<52))ds+='M'+E.slice(i,i+l+1).map(q=>cr1(q[0])+' '+cr1(q[1])).join('L');i+=l+3+(r()*2|0)}}
  const ring=(a,b)=>{const p=new Path2D(crD(a,1));p.addPath(P2(crD(rev(b),1)));return p};
  HW.pk={
   cl:box([-20,440,290,240],[570,440,290,240],[300,590,240,560],[300,-30,240,92]),
   cs:box([-20,440,196,240],[664,440,196,240],[300,654,240,500],[300,-30,240,56]),
   rim:P2(crD(O,1)),ra:ring(A,B),ic:P2(I),ir:P2(J),inn:P2(crD(el(px,ey,230,118,2.2,60),1)),rb:ring(A1,B1),rc:P2(c),rr:P2(d),ds:P2(ds),g:P2(crD(el(px,TY,82,38,1.8,34),1))
  }
 }
 return HW
}
// 작은 지도의 칸: 귀가 어긋나고 변이 살짝 휜 네모(숲 칸 크기). v 로 모양이 넷
function hwMb(w,h,v){
 const K='m'+w+'|'+h+'|'+v;
 let b=HW.bd.get(K);
 if(b)return b;
 const r=rnd(3301+v*17+h),j=m=>(r()-.5)*m,c=[[35+j(40),35+j(40)],[w-35+j(40),35+j(40)],[w-35+j(40),h-35+j(40)],[35+j(40),h-35+j(40)]],P=[];
 for(let i=0;i<4;i++){
  const a=c[i],n=c[(i+1)%4],p=c[(i+3)%4],ln=Math.hypot(n[0]-a[0],n[1]-a[1]),lp=Math.hypot(p[0]-a[0],p[1]-a[1]),bw=j(64);
  P.push([a[0]+(p[0]-a[0])/lp*110,a[1]+(p[1]-a[1])/lp*110],a,[a[0]+(n[0]-a[0])/ln*110,a[1]+(n[1]-a[1])/ln*110],[(a[0]+n[0])/2-(n[1]-a[1])/ln*bw,(a[1]+n[1])/2+(n[0]-a[0])/ln*bw])
 }
 b=new Path2D(crD(hwob(P,true,r,16,300,36),1));
 HW.bd.set(K,b);
 return b
}
// 작은 지도의 길: 숲이 늘 때만 다시 만든다. 열린 칸이 이어진 만큼만 긋는다
function hwMr(){
 if(HW.mrN==T.last)return HW.mr;
 const r=rnd(3320),g=70,ln=(fn,a,b)=>{const n=Math.max(3,Math.round((b-a)/220)),W=crW(n,2.2,r,0),P=[];for(let i=0;i<=n;i++)P.push(fn(a+(b-a)*i/n,W(i)*22));return crD(crL(P,false,50))},
 runs=(a,b,ok,put)=>{for(let q=a,s=null;q<=b+1;q++){const o=q<=b&&ok(q);if(o&&s==null)s=q;if(!o&&s!=null){put(s,q);s=null}}};
 let d='';
 for(let c=0;c<COLS;c++)runs(rowLo(),rowHi(),q=>gOp(fAt(c,q)),(s,e)=>d+=ln((y,o)=>[c*CW+CW/2+o,y],s*CH+g,e*CH-g));
 for(let q=rowLo();q<=rowHi();q++)runs(0,COLS-1,c=>gOp(fAt(c,q)),(s,e)=>d+=ln((x,o)=>[x,q*CH+CH/2+o],s*CW+g,e*CW-g));
 HW.mrN=T.last;
 return HW.mr=new Path2D(d)
}
// 꽃 한 송이
function hwFl(x,X,Y,c){const i=(Math.abs(X*3+Y*5)|0)%6;twSp(x,'f'+i+c+HW.fi,X,Y,-20,-20,40,40,g=>hwFl0(g,X,Y,c))}
function hwFl0(x,X,Y,c){
 const F=hwMap().fl[(Math.abs(X*3+Y*5)|0)%6];
 x.save();
 x.translate(X,Y);
 x.strokeStyle=HW.fi;
 x.lineWidth=2.6;
 x.stroke(F[0]);
 x.fillStyle=c;
 x.fill(F[0]);
 x.fillStyle='#F2C25B';
 x.fill(F[1]);
 x.restore()
}
// 팻말 판과 기둥: 글자 너비마다 한 번 만든다. 네 귀가 조금씩 어긋나고 변이 살짝 휜다
function hwBd(w,h,v){
 const K=w+'|'+h+'|'+v;
 let b=HW.bd.get(K);
 if(b)return b;
 const r=rnd(977+v*131+w*7+Math.round(h)*3),j=m=>(r()-.5)*m,c=[[-w/2+j(3.4),-h/2+j(3.4)],[w/2+j(3.4),-h/2+j(3.4)],[w/2+j(3.4),h/2+j(3.4)],[-w/2+j(3.4),h/2+j(3.4)]],P=[];
 for(let i=0;i<4;i++){
  const a=c[i],n=c[(i+1)%4],p=c[(i+3)%4],ln=Math.hypot(n[0]-a[0],n[1]-a[1]),lp=Math.hypot(p[0]-a[0],p[1]-a[1]),bw=j(i%2?1.8:3.4);
  P.push([a[0]+(p[0]-a[0])/lp*5,a[1]+(p[1]-a[1])/lp*5],a,[a[0]+(n[0]-a[0])/ln*5,a[1]+(n[1]-a[1])/ln*5],[(a[0]+n[0])/2-(n[1]-a[1])/ln*bw,(a[1]+n[1])/2+(n[0]-a[0])/ln*bw])
 }
 const B=hwob(P,true,r,.4,16,2.2),H=crHatD(B,r,1.2,10),q=[[j(1.6),1],[j(3),-13],[j(1.4),-29]];
 b={b:[[new Path2D(crD(B,1)),'F',0],[new Path2D(H[0]),'H',.7],[new Path2D(H[1]),'H',1.1],...crCv(B,true,3.9,'I',r,.15,1.6)],p:[...crCv(q,false,9.4,'D',r,.1,1.6),...crCv(q,false,5.2,'P',r,.1,1.6)]};
 if(HW.bd.size>140)HW.bd.clear();
 HW.bd.set(K,b);
 return b
}
