'use strict';
/* ---------- 사진 한 장에서 실 여러 개 찾기 (폰 안에서만 계산한다) ----------
   실뭉치는 둥글다: 안쪽은 색과 결이 고르고 바로 바깥과는 다른 동그라미를 찾아서, 붙어 있어도 하나씩 떼어낸다 */
const labD=(a,b)=>Math.hypot((a[0]-b[0])*.55,a[1]-b[1],a[2]-b[2]),
hexLab=h=>lab(...[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))),
hx3=m=>'#'+m.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('').toUpperCase();
const km=(P,k,it=8)=>{
 const C=[P[P.length>>1]];
 while(C.length<k){
  let b=null,m=6;
  for(let i=0;i<P.length;i+=Math.max(1,P.length/700|0)){let q=1e9;for(const c of C)q=Math.min(q,labD(c,P[i]));if(q>m){m=q;b=P[i]}}
  if(!b)break;
  C.push(b)
 }
 const N=C.map(()=>0);
 for(let t=0;t<it;t++){
  const s=C.map(()=>[0,0,0,0]);
  for(const p of P){let b=0,bd=1e9;for(let j=0;j<C.length;j++){const q=labD(C[j],p);if(q<bd){bd=q;b=j}}const o=s[b];o[0]+=p[0];o[1]+=p[1];o[2]+=p[2];o[3]++}
  s.forEach((o,j)=>{N[j]=o[3]/P.length;if(o[3])C[j]=[o[0]/o[3],o[1]/o[3],o[2]/o[3]]})
 }
 return C.map((c,j)=>({c,n:N[j]}))
};
const chr=l=>Math.hypot(l[1],l[2]),hue=l=>(Math.atan2(l[2],l[1])*180/Math.PI+360)%360;
// 캡처한 화면이면 위아래 검은 띠와 단추를 빼고 사진만 남긴다: 한 줄이 거의 한 가지 색이면 사진이 아니다
function photoBox(src){
 const W0=src.naturalWidth||src.width,
 H0=src.naturalHeight||src.height,
 k=220/Math.max(W0,H0),
 w=Math.max(8,Math.round(W0*k)),
 h=Math.max(8,Math.round(H0*k)),
 c=document.createElement('canvas');
 c.width=w;
 c.height=h;
 const x=c.getContext('2d',{willReadFrequently:true});
 x.drawImage(src,0,0,w,h);
 const D=x.getImageData(0,0,w,h).data;
 const run=(N,M,at)=>{
  const ok=[];
  for(let i=0;i<N;i++){
   const H={};
   let b=0,ext=0;
   for(let j=0;j<M;j++){
    const p=at(i,j),v=(D[p]>>3)*1024+(D[p+1]>>3)*32+(D[p+2]>>3);
    H[v]=(H[v]||0)+1;
    if(H[v]>b){b=H[v];const L=D[p]*.3+D[p+1]*.6+D[p+2]*.1;ext=L<26||L>247}
   }
   ok.push(!(b>M*.5&&ext))
  }
  let best=[0,N],bl=0,s=-1,gap=0,e=0;
  for(let i=0;i<=N;i++){if(i<N&&ok[i]){if(s<0)s=i;e=i+1;gap=0}else if(s>=0&&(++gap>2||i==N)){if(e-s>bl){bl=e-s;best=[s,e]}s=-1}}
  return bl>=N*.98||bl<N*.2?[0,1]:[(best[0]+1)/N,(best[1]-1)/N]
 };
 const[y0,y1]=run(h,w,(i,j)=>(i*w+j)*4),a=Math.round(y0*h),b=Math.max(a+4,Math.round(y1*h)),[x0,x1]=run(w,b-a,(i,j)=>((a+j)*w+i)*4);
 return{x0,x1,y0,y1}
}
function findBalls(src0){
 const b=photoBox(src0),W=src0.naturalWidth||src0.width,H=src0.naturalHeight||src0.height;
 if(b.x0+b.y0==0&&b.x1+b.y1==2)return findIn(src0);
 const c=document.createElement('canvas');
 c.width=Math.round((b.x1-b.x0)*W);
 c.height=Math.round((b.y1-b.y0)*H);
 c.getContext('2d').drawImage(src0,-b.x0*W,-b.y0*H);
 const F=findIn(c),
 fx=c.width/W,
 fy=c.height/H,
 X=v=>b.x0+v*fx,
 Y=v=>b.y0+v*fy,
 up=o=>{o.pk=o.pk.map(p=>({x:X(p.x),y:Y(p.y),r:p.r*fx,...(p.poly?{poly:p.poly.map(([q,z])=>[X(q),Y(z)])}:{})}));return o};
 return{
  at:(x,y,q)=>up(F.at((x-b.x0)/fx,(y-b.y0)/fy,q/fx)),
  list:F.list.map(up),
  near:(x,y)=>up(F.near(Math.max(0,Math.min(1,(x-b.x0)/fx)),Math.max(0,Math.min(1,(y-b.y0)/fy))))
 }
}
function findIn(src){
 const W0=src.naturalWidth||src.width,
 H0=src.naturalHeight||src.height,
 f=190/Math.max(W0,H0),
 w=Math.round(W0*f),
 h=Math.round(H0*f),
 n=w*h,
 mk=(q)=>{
  const c=document.createElement('canvas');
  c.width=w*q;
  c.height=h*q;
  const x=c.getContext('2d',{willReadFrequently:true});
  x.imageSmoothingQuality='high';
  x.drawImage(src,0,0,w*q,h*q);
  return x.getImageData(0,0,w*q,h*q).data
 };
 const D=mk(3),F=[0,1,2,3].map(()=>new Float32Array(n)); // L,a,b,결
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  let s=[0,0,0],v=0,vv=0;
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){const p=((y*3+j)*w*3+x*3+i)*4,l=lab(D[p],D[p+1],D[p+2]);s[0]+=l[0];s[1]+=l[1];s[2]+=l[2];v+=l[0];vv+=l[0]*l[0]}
  const o=y*w+x;
  F[0][o]=s[0]/9;
  F[1][o]=s[1]/9;
  F[2][o]=s[2]/9;
  F[3][o]=Math.min(14,Math.sqrt(Math.max(0,vv/9-(v/9)**2)))
 }
 const box=(A,r)=>{
  const T=new Float32Array(n),O=new Float32Array(n);
  for(let y=0;y<h;y++){let s=0,c=0;for(let x=-r;x<w;x++){if(x+r<w){s+=A[y*w+x+r];c++}if(x-r-1>=0){s-=A[y*w+x-r-1];c--}if(x>=0)T[y*w+x]=s/c}}
  for(let x=0;x<w;x++){let s=0,c=0;for(let y=-r;y<h;y++){if(y+r<h){s+=T[(y+r)*w+x];c++}if(y-r-1>=0){s-=T[(y-r-1)*w+x];c--}if(y>=0)O[y*w+x]=s/c}}
  return O
 };
 const K=[.5,1.5,1.5,1.6],
 B=F.map((A,i)=>box(box(A,2),i==3?3:1)),
 at=(x,y)=>{x=Math.max(0,Math.min(w-1,x|0));y=Math.max(0,Math.min(h-1,y|0));const o=y*w+x;return[B[0][o]*K[0],B[1][o]*K[1],B[2][o]*K[2],B[3][o]*K[3]]},
 ds=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2],a[3]-b[3]);
 // 바탕색: 테두리에서 결이 고운 곳
 const E=[];
 for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2)if(x<5||y<5||x>=w-5||y>=h-5)E.push(at(x,y));
 let bg=E[0],bn=-1;
 for(const a of E){let c=0;for(const b of E)if(ds(a,b)<7)c++;if(c>bn){bn=c;bg=a}}
 const LR=.9,C=[],DR=Array.from({length:20},(_,i)=>[Math.cos(i/20*6.283),Math.sin(i/20*6.283)]),m=Math.min(w,h);
 const isBg=a=>Math.abs(a[0]-bg[0])<11&&Math.hypot(a[1]-bg[1],a[2]-bg[2],(a[3]-bg[3])*.9)<5.5;
 const sc=(x,y,r,free)=>{
  let M=[0,0,0,0];
  const I=[];
  for(const[c,s]of DR){const a=at(x+c*r*.45,y+s*r*.45),b=at(x+c*r*.8,y+s*r*.8),q=a.map((v,i)=>(v+b[i])/2);I.push(b);for(let i=0;i<4;i++)M[i]+=q[i]/20}
  const fgd=ds(M,bg);
  if(!free){if(fgd<7)return null;let z=0;for(let i=0;i<20;i+=2)if(isBg(I[i]))z++;if(isBg(M)||z>4)return null}
  let sp=0;
  const df=[];
  for(let i=0;i<20;i++){
   const[c,s]=DR[i],X=x+c*r*1.22,Y=y+s*r*1.22,out=X<0||Y<0||X>=w||Y>=h;
   const o=at(X,Y);
   sp+=ds(I[i],M)/20;
   df.push(out?5:Math.min(ds(o,M),ds(o,I[i])+4))
  }
  df.sort((a,b)=>a-b);
  const q=(df[4]+df[7]+df[10]+Math.min(24,df[14]))/4;
  return{x,y,r,M,s:Math.min(q,16)-sp*.75+Math.min(4,fgd*.12)+Math.log(r/m)*LR}
 };
 for(let r=m*.052;r<m*.31;r*=1.13){const st=Math.max(2,r*.16);for(let y=r*.75;y<h-r*.75;y+=st)for(let x=r*.75;x<w-r*.75;x+=st){const o=sc(x,y,r);if(o&&o.s>0)C.push(o)}}
 C.sort((a,b)=>b.s-a.s);
 const out=[];
 for(const c of C){if(out.length>=30||c.s<2.4)break;if(out.every(o=>{const d=Math.hypot(o.x-c.x,o.y-c.y);return d>(o.r+c.r)*.78}))out.push(c)}
 // 고른 뒤 조금씩 옮기고 키워서 실뭉치 가장자리에 맞춘다
 const fit=(o,free)=>{
  let b=o,bs=-1e9;
  for(let t=0;t<10;t++){
   let up=0;
   for(const[dx,dy,q]of[[0,0,1],[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[0,0,1.05],[0,0,.95],[1,0,1.04],[-1,0,1.04],[0,1,1.04],[0,-1,1.04]]){
    const R=b.r*q;
    if(R>o.r*1.35||R<o.r*.8)continue;
    const n=sc(b.x+dx,b.y+dy,R,free);
    if(!n)continue;
    const v=n.s+Math.log(R)*5;
    if(v>bs+.01){bs=v;b=n;up=1}
   }
   if(!up)break
  }
  return b
 };
 const bl=[bg[0]/K[0],bg[1]/K[1],bg[2]/K[2]],neu=chr(bl)<15&&bl[0]>45?.75:0,gn=neu?Math.max(1,Math.min(1.14,84/bl[0])):1;
 // 색: 그늘과 번쩍이는 곳을 빼고 묶어서, 제일 많은 색과 섞인 색 두 가지까지
 const info=o=>{
  const P=[],W=w*3;
  let T=0,tn=0;
  for(let y=Math.max(0,(o.y-o.r)*3|0);y<Math.min(h*3,(o.y+o.r)*3);y++)for(let x=Math.max(0,(o.x-o.r)*3|0);x<Math.min(W,(o.x+o.r)*3);x++){
   if(Math.hypot(x/3-o.x,y/3-o.y)>o.r*.86)continue;
   const p=(y*W+x)*4,l=lab(D[p],D[p+1],D[p+2]);
   const e=neu*Math.max(0,Math.min(1,(l[0]-38)/(bl[0]-38)));
   P.push([Math.min(97,l[0]*gn),l[1]-bl[1]*e,l[2]-bl[2]*e])
  }
  for(let y=Math.max(0,o.y-o.r*.7|0);y<Math.min(h,o.y+o.r*.7);y++)for(let x=Math.max(0,o.x-o.r*.7|0);x<Math.min(w,o.x+o.r*.7);x++){T+=F[3][y*w+x];tn++}
  P.sort((a,b)=>a[0]-b[0]);
  const Q=P.slice(P.length*.28|0,P.length*.96|0),G=km(Q,7).sort((a,b)=>b.n-a.n),dc=(a,b)=>Math.hypot((a[0]-b[0])*.22,a[1]-b[1],a[2]-b[2]),M=[];
  for(const g of G){const m=M.find(m=>dc(m.c,g.c)<7);if(m){const t=m.n+g.n;m.c=m.c.map((v,i)=>(v*m.n+g.c[i]*g.n)/t);m.n=t}else M.push({...g})}
  M.sort((a,b)=>b.n*(1+chr(b.c)/9)-a.n*(1+chr(a.c)/9));
  const hx=l=>lch(l[0],chr(l)*1.25,hue(l)),
  a=M[0].c,
  mix=M.slice(1).filter(m=>m.n>.035&&dc(m.c,a)>9).sort((p,q)=>q.n*dc(q.c,a)-p.n*dc(p.c,a)).slice(0,2);// 대표색은 묶음 안에서 빛바래지 않은 쪽으로
  const vv=m=>{
   const z=Q.filter(q=>dc(q,m.c)<9).sort((p,q)=>chr(q)-chr(p)).slice(0,Math.max(8,Q.length*m.n*.45|0));
   if(z.length)m.c=[0,1,2].map(i=>z.reduce((t,q)=>t+q[i],0)/z.length)
  },
  hs=new Float32Array(196);
  for(const q of Q){const u=Math.max(0,Math.min(13,(q[1]+42)/6|0)),v=Math.max(0,Math.min(13,(q[2]+42)/6|0));hs[v*14+u]+=1/Q.length}
  M.slice(0,1).concat(mix).forEach(vv);
  const H=hue(a),skin=T/tn<1.6&&a[0]>45&&a[0]<84&&H>30&&H<66&&chr(a)>13&&chr(a)<34;
  // 재질: 가닥이 나란하면 매끈한 실, 털이 이리저리 뻗으면 복슬한 실
  let co=0,cw=0;
  {
   const N=132,q=document.createElement('canvas');
   q.width=q.height=N;
   const z=q.getContext('2d',{willReadFrequently:true}),e=W0/w,R=o.r*.72*e;
   z.drawImage(src,o.x*e-R,o.y*e-R,R*2,R*2,0,0,N,N);
   const a=z.getImageData(0,0,N,N).data,g=new Float32Array(N*N);
   for(let i=0;i<N*N;i++)g[i]=a[i*4]*.3+a[i*4+1]*.6+a[i*4+2]*.1;
   for(let Y=2;Y<N-13;Y+=11)for(let X=2;X<N-13;X+=11){
    let xx=0,yy=0,xy=0;
    for(let y=Y;y<Y+11;y++)for(let x=X;x<X+11;x++){const u=g[y*N+x+1]-g[y*N+x-1],v=g[y*N+N+x]-g[y*N-N+x];xx+=u*u;yy+=v*v;xy+=u*v}
    const t=xx+yy;
    if(t<1)continue;
    const k=Math.sqrt((xx-yy)**2+4*xy*xy)/t,wt=Math.sqrt(t);
    co+=k*wt;
    cw+=wt
   }
  }
  return{hs,co:co/(cw||1),hex:hx(M[0].c),l:a,mix:mix.map(m=>hx(m.c)),T:T/tn,skin,pk:[{x:o.x/w,y:o.y/h,r:o.r/w}]}
 };
 const near=(px,py)=>{
  let b=null,bs=-1e9;
  for(let r=m*.05;r<m*.33;r*=1.12)for(const[a,q]of[[0,0],[0,.3],[1.05,.3],[2.1,.3],[3.14,.3],[4.2,.3],[5.24,.3]]){const o=sc(px*w+Math.cos(a)*q*r,py*h+Math.sin(a)*q*r,r,true),v=o.s+Math.log(r)*.8-q*2;if(v>bs){bs=v;b=o}}
  return info(fit(b,true))
 };
 // 큰 실뭉치 안의 조각, 결이 없는 바닥, 사진 끝에 걸친 것은 뺀다
 const L=[];
 for(const o of out.map(o=>fit(o)).sort((a,b)=>b.r-a.r)){
  if(o.x<o.r*.5||o.y<o.r*.5||o.x>w-o.r*.5||o.y>h-o.r*.5)continue;
  if(o.r<Math.max(...out.map(q=>q.r))*.5&&Math.min(o.x,o.y,w-o.x,h-o.y)<o.r*1.3)continue;
  const i=info(o);
  if(i.T<1.5&&chr(i.l)<14||i.T<2.15&&chr(i.l)<11&&o.r<Math.max(...out.map(q=>q.r))*.5)continue;
  if(L.some(q=>{
   const d=Math.hypot(q.o.x-o.x,q.o.y-o.y),v=(q.o.r+o.r-d)/(2*o.r);
   return v>.5||v>.27&&o.r<q.o.r*.75&&Math.hypot((q.i.l[0]-i.l[0])*.35,q.i.l[1]-i.l[1],q.i.l[2]-i.l[2])<17
  }))continue;
  L.push({o,i})
 }
 // 작게 찍혀 결이 안 보이는 실은 같은 사진의 다른 실을 따른다
 const cs=L.map(q=>q.i.co).sort((a,b)=>a-b),md=cs[cs.length>>1]||.7,W1=W0/w;
 for(const q of L)q.i.fz=(q.o.r*W1<62?md:q.i.co)<.58;
 return{at:(x,y,q)=>info({x:x*w,y:y*h,r:q*w}),list:L.map(q=>q.i),near:(x,y)=>{const i=near(x,y);i.fz=(i.pk[0].r*W0<62?md:i.co)<.58;return i}}
}
// 색 이름 (옅은 색도 회색으로 뭉뚱그리지 않는다)
function colorName(hex){
 const l=hexLab(hex),c=chr(l),h=hue(l),L=l[0];
 if(c<3.2)return L>93?'White':L>84?'Ivory':L>62?'Light gray':L>32?'Gray':'Black';
 if(L<23&&c<13)return h>20&&h<90&&c>5?'Dark brown':'Black';
 if(c<15&&L>60){
  if(h>62&&h<125)return L>80?'Cream':'Beige';
  if(h<20||h>=342)return'Light pink';
  if(h<=62)return L>80?'Apricot cream':'Beige';
  if(h>=290)return'Lilac';
  if(h>=215)return'Pale blue';
  if(h>=150)return'Mint';
  return'Lime'
 }
 if(c<15)return h>20&&h<100?(L<34?'Dark brown':'Brown'):h>=100&&h<200?(L<36?'Dark green':'Khaki'):h>=200&&h<290?'Ink blue':h>=290&&h<345?'Dusty purple':'Dusty pink';
 if(h>25&&h<92&&L<62&&c<48&&(L<48||c<34))return L<34?'Dark brown':'Brown';
 if(c<26&&L>76&&h>72&&h<118)return'Light yellow';
 if(c<30&&L>60&&h>45&&h<92)return'Beige';
 const p=L>74,
 d=L<36,
 b=h<14||h>=350?(L<34?'Wine':L<50&&c>40?'Red':L<50?'Magenta':'Pink'):h<46?(L<34?'Wine':L>66?'Apricot':h>38&&L>52?'Orange':'Red'):h<68?(L>76?'Apricot':'Orange'):h<100?(L<72?'Mustard':'Yellow'):h<118?(L<60?'Olive':'Lime'):h<136&&L>58?'Lime':h<172?(p?'Light green':d?'Dark green':'Green'):h<215?(p?'Mint':'Teal'):h<268?(L>64?'Sky':d?'Navy':'Blue'):h<294?(p?'Pale blue':L<28?'Navy':L>58&&c<34?'Lilac':'Blue'):h<328?(p||L>66&&c<30?'Lilac':d?'Deep purple':'Purple'):p?'Light pink':L>58?'Pink':'Magenta';
 return b
}
// 섞인 색과 재질까지 적은 이름
const yarnNm=(c,mix=[],fz)=>{const a=colorName(c),b=[...new Set(mix.map(colorName))].filter(n=>n!=a);return(b.length?`${a} & ${b.join(', ')}`:a)+(fz?' Fluffy Yarn':' Yarn')};
const yarnTxt=y=>[
 qtyK(y)?(+y.qty>.004?qn(+y.qty)+' left':'All used up'):'',
 [y.color,...(y.mix||[])].map(hex).map(colorName).filter((v,i,a)=>a.indexOf(v)==i).join(', '),
 y.fz==null?'':y.fz?'Fluffy':'Smooth',
 y.loc
].filter(Boolean).join(', '),
qtyK=y=>y.qty!==''&&y.qty!=null;
/* ---------- 실뭉치 그림 ----------
   사진이 있으면 그 실뭉치를 둥글게 오려 쓰고, 없으면 가닥을 하나하나 감아서 그린다 */
const yimg=new Map();
function roundCut(img,sx,sy,sr,fz,seed=1){
 const N=240,c=document.createElement('canvas');
 c.width=c.height=N;
 const x=c.getContext('2d'),R=rnd(seed*7+3),r=104;
 x.save();
 x.beginPath();
 for(let i=0;i<=90;i++){const a=i/90*6.283,q=r+(i%90?(R()-.5)*(fz?5:2):0);i?x.lineTo(120+Math.cos(a)*q,120+Math.sin(a)*q):x.moveTo(120+q,120)}
 x.closePath();
 x.clip();
 const s=sr*N/2/r;
 x.drawImage(img,sx-s,sy-s,s*2,s*2,0,0,N,N);
 x.restore();
 return c
}
// 클로드가 준 둘레대로 오리기. 위에 놓인 바늘 같은 물건은 옆의 실로 메우고, 가장자리는 털이 자연스럽게 풀리게
const polyA=p=>{
 let a=0,x=0,y=0;
 p.forEach(([X,Y],i)=>{const[U,V]=p[(i+1)%p.length],k=X*V-U*Y;a+=k;x+=(X+U)*k;y+=(Y+V)*k});
 return{a:Math.abs(a)/2,x:x/(3*a),y:y/(3*a)}
},
curve=(x,p)=>{
 const n=p.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
 x.beginPath();
 x.moveTo(...m(p[n-1],p[0]));
 p.forEach((q,i)=>x.quadraticCurveTo(...q,...m(q,p[(i+1)%n])));
 x.closePath()
};
const soft=(N,k,f)=>{
 const c=document.createElement('canvas'),n=Math.round(N/k);
 c.width=c.height=n;
 const x=c.getContext('2d');
 x.scale(n/N,n/N);
 f(x);
 const o=document.createElement('canvas');
 o.width=o.height=N;
 const z=o.getContext('2d');
 z.imageSmoothingQuality='high';
 z.drawImage(c,0,0,N,N);
 return o
};
function polyCut(img,p,cols,fz,N=400){
 const W=img.width,
 H=img.height,
 P=p.poly.map(([x,y])=>[x*W,y*H]),
 A=polyA(P),
 R=Math.sqrt(A.a/Math.PI),
 k=N*.433/R,
 T=q=>[(q[0]-A.x)*k+N/2,(q[1]-A.y)*k+N/2],
 Q=P.map(T),
 c=document.createElement('canvas');
 c.width=c.height=N;
 const x=c.getContext('2d');
 x.imageSmoothingQuality='high';
 x.drawImage(img,N/2-A.x*k,N/2-A.y*k,W*k,H*k);
 const hit=document.createElement('canvas').getContext('2d'),pa=new Path2D();
 Q.forEach((q,i)=>i?pa.lineTo(...q):pa.moveTo(...q));
 pa.closePath();
 for(const cv of p.on||[]){
  const O=cv.map(([X,Y])=>T([X*W,Y*H])),B=polyA(O);
  let xx=0,yy=0,xy=0;
  for(const[a,b]of O){const u=a-B.x,v=b-B.y;xx+=u*u;yy+=v*v;xy+=u*v}
  const an=.5*Math.atan2(2*xy,xx-yy),nx=-Math.sin(an),ny=Math.cos(an),pr=O.map(([a,b])=>(a-B.x)*nx+(b-B.y)*ny),w=Math.max(...pr)-Math.min(...pr)+N*.05;
  const src=document.createElement('canvas');
  src.width=src.height=N;
  src.getContext('2d').drawImage(c,0,0);
  // 양옆에서 실이 더 많이 있는 쪽을 베껴 온다
  const sg=[1,-1].map(s=>[s,O.filter(([a,b])=>hit.isPointInPath(pa,a+nx*w*s*1.5,b+ny*w*s*1.5)).length]).sort((a,b)=>b[1]-a[1])[0][0],
  m=soft(N,3,z=>{curve(z,O);z.lineJoin='round';z.lineWidth=N*.035;z.fill();z.stroke()}),
  z=m.getContext('2d');
  z.globalCompositeOperation='source-in';
  z.drawImage(src,-nx*w*sg,-ny*w*sg);
  x.drawImage(m,0,0)
 }
 const In=Q.map(([a,b])=>{const u=a-N/2,v=b-N/2,l=Math.hypot(u,v)||1,d=fz?N*.018:N*.007;return[a-u/l*d,b-v/l*d]}),
 m=soft(N,fz?2.2:1.4,z=>{curve(z,In);z.fill()});
 x.globalCompositeOperation='destination-in';
 x.drawImage(m,0,0);
 x.globalCompositeOperation='source-over';
 return c
}
const yk=y=>[y.img,y.color,y.mix,y.fz,y.cut].join();
async function yarnArt(y){
 const k=yk(y);
 if(yimg.has(k))return yimg.get(k);
 let c=null;
 if(y.img)try{const i=new Image();i.src=await url(y.img);await i.decode();c=realYarn(i,y)}catch(e){}c||=cuteYarn(y);
 yimg.set(k,c);
 if(yimg.size>90)yimg.delete(yimg.keys().next().value);
 return c
}
// 사진은 눈으로 볼 때보다 어둡고 탁하다. 색상은 건드리지 않고 밝기와 선명함만 올린다
const vivid=D=>{
 let m=0,n=0;
 for(let i=0;i<D.length;i+=16)if(D[i+3]>200){m+=D[i]*.3+D[i+1]*.59+D[i+2]*.11;n++}
 m/=n||1;
 const g=m>70?Math.min(1.28,Math.max(1,185/m)):1.12;
 for(let i=0;i<D.length;i+=4){const L=D[i]*.3+D[i+1]*.59+D[i+2]*.11;for(let j=0;j<3;j++)D[i+j]=(m+(L-m)*1.08+(D[i+j]-L)*1.4)*g}
};
// 진짜 실의 결과 모양은 그대로 두고, 앱 그림처럼 테두리만 두른다. 털은 그 자리 실 색으로 밖에 날린다
function realYarn(img,y){
 const N=240,p=document.createElement('canvas');
 p.width=p.height=N;
 const z=p.getContext('2d',{willReadFrequently:true}),b=hex(y.color),ln=CRI,W=crW(24,4,rnd(parseInt(b.slice(1),16)%9973+11),1);
 z.imageSmoothingQuality='high';
 if(y.cut)z.drawImage(img,0,0,N,N);
 else{z.clip(new Path2D(crD(crA(crRing(120,120,98,98,18),rnd(parseInt(b.slice(1),16)%9973+5),1.1,6),1)));const s=img.width/2*.9*120/98;z.drawImage(img,img.width/2-s,img.height/2-s,s*2,s*2,0,0,N,N)}
 const I=z.getImageData(0,0,N,N),D=I.data;
 vivid(D);
 z.putImageData(I,0,0);
 const sil=document.createElement('canvas');
 sil.width=sil.height=N;
 const q=sil.getContext('2d');
 q.drawImage(p,0,0);
 q.globalCompositeOperation='source-in';
 q.fillStyle=ln;
 q.fillRect(0,0,N,N);
 const c=document.createElement('canvas');
 c.width=c.height=N;
 const x=c.getContext('2d');
 for(let i=0;i<24;i++){const a=i/24*6.283,d=4.6+W(i)*1.1;x.drawImage(sil,Math.cos(a)*d,Math.sin(a)*d)}
 x.drawImage(p,0,0);
 if(y.fz){
  const F=rnd(11),ed=a=>{for(let r=119;r>30;r--){const X=120+Math.cos(a)*r|0,Y=120+Math.sin(a)*r|0;if(D[(Y*N+X)*4+3]>150)return r}return 0};
  x.lineCap='round';
  for(let i=0;i<170;i++){
   const a=F()*6.283,r=ed(a);
   if(!r)continue;
   const t=r-6-F()*10,X=120+Math.cos(a)*t,Y=120+Math.sin(a)*t,o=((Y|0)*N+(X|0))*4,h=a+(F()-.5)*1.7,L=10+F()*13;
   x.strokeStyle=`rgb(${D[o]},${D[o+1]},${D[o+2]})`;
   x.lineWidth=1.5+F()*1.3;
   x.beginPath();
   x.moveTo(X,Y);
   x.quadraticCurveTo(X+Math.cos(h)*L*.6,Y+Math.sin(h)*L*.6,X+Math.cos(h+F()-.5)*L,Y+Math.sin(h+F()-.5)*L);
   x.stroke()
  }
 }
 return c
}
// 방에서는 다 준비된 그림만 쓴다
async function yarnClose(y,c){
 const w=c.width=336,h=c.height=184,x=c.getContext('2d',{willReadFrequently:true});
 let ok=0;
 if(y.img)try{
  const i=new Image();
  i.src=await url(y.img);
  await i.decode();
  const W=i.width,cw=W*.5,ch=cw*h/w;
  x.imageSmoothingQuality='high';
  x.drawImage(i,W/2-cw/2,W/2-ch/2,cw,ch,0,0,w,h);
  const I=x.getImageData(0,0,w,h);
  vivid(I.data);
  x.putImageData(I,0,0);
  ok=1
 }catch(e){}if(!ok)x.drawImage(cuteYarn(y),66,86,108,59,0,0,w,h)
}
const yim=y=>{
 if(!y.img)return null;
 const c=yimg.get(yk(y));
 if(!c&&!y._l){Object.defineProperty(y,'_l',{value:1,configurable:true,enumerable:false});yarnArt(y).then(()=>{delete y._l;tab=='home'&&draw()})}
 return c
};
const ybigs=()=>document.querySelectorAll('.ybig').forEach(async c=>{const y=Y(c.dataset.y);if(!y)return;const i=await yarnArt(y);c.width=c.height=300;c.getContext('2d').drawImage(i,0,0,300,300)});
/* ---------- 실 더미: 크기대로 바구니에 수북이 ---------- */
const here=y=>!y.out&&!(qtyK(y)&&+y.qty<=.004),
yCard=y=>`<button data-a="editY" data-id="${y.id}"><canvas class="cz" data-cz="${y.id}"></canvas><canvas class="cy" data-cy="${y.id}"></canvas><b>${esc(y.name)}</b><small>${faint(y)?'<em>Blurry photo</em>':''}${[qtyK(y)?qn(+y.qty):'',esc(y.brand||'')].filter(Boolean).join(', ')||'It helps to note how many balls you have'}</small></button>`,
// 카드 속 그림: 사진 결과 작은 실뭉치
yPaint=r=>{
 lazy8(r.querySelectorAll('.cz:not([data-ok])'),c=>{const y=Y(c.dataset.cz);c.dataset.ok=1;y&&yarnClose(y,c)});
 lazy8(r.querySelectorAll('.cy:not([data-ok])'),async c=>{const y=Y(c.dataset.cy);c.dataset.ok=1;if(y){const i=await yarnArt(y);c.width=c.height=168;c.getContext('2d').drawImage(i,0,0,168,168)}})
},
yarnTab=()=>{
 if(ysV=='n')return ndPage();
 // 다른 탭에서 오면 네 가지부터. 실을 고치고 다시 그릴 때는 펼친 만큼 그대로
 if(!$('.yls'))yvN=4;
 const L=S.yarns.filter(here),n=L.length,gone=S.yarns.length-n,b=L.reduce((s,y)=>s+Math.max(1,Math.ceil((+y.qty||0)-.004)),0),m=foN(n,yvN);
 return`<div class="page"><div class="head"><h1>My Kit</h1><span class="hb"><button class="btn" data-a="editY">Add by hand</button><button class="btn main" data-a="yarnPic">By photo</button></span></div>${ysSeg()}${n?`<div class="pile"><canvas></canvas></div><p class="muted ptx">${n} yarn${(n)==1?'':'s'}, ${b} ball${(b)==1?'':'s'}. Tap one to see its photo and notes.</p><div class="yls">${L.slice(0,m).map(yCard).join('')}</div>${n>m?foM('yvMo',`Show ${n-m} more`):''}<button class="btn" style="width:100%;margin-bottom:16px" data-a="pal">Suggest matching colors</button>`:`<div class="empty"><svg viewBox="-34 -22 68 44"><g transform="translate(-14 4)">${ball('#AE3A5B',14)}</g><g transform="translate(15 6)">${ball('#E2AE45',12)}</g></svg><p>Take one photo of all your yarn<br>and each ball will land in your basket.</p><button class="btn main" data-a="yarnPic">Add by photo</button></div>`}${gone?`<button type="button" class="lkp" data-a="gone">View ${gone} used up or removed yarns</button>`:''}${peek('You can never have too much yarn')}</div>`
};
// 보이는 실 카드 수, 바구니를 마지막으로 맞춘 크기
let yvN=4,fitK='',fitV=null;
// 바구니에 담는 차례: 맨 나중에 넣은 실(늘 보이게), 최근에 뜬 작품의 실, 그다음 최근에 넣은 실(S.yarns는 새 실이 앞)
const pileL=()=>{
 const t=new Map;
 for(const p of S.projects)if(p.yarn&&p.rows>0)t.set(p.yarn,Math.max(t.get(p.yarn)||0,p.lt||p.created||0));
 const[z,...L]=S.yarns.filter(here);
 return z?[z,...L.sort((a,b)=>(t.get(b.id)||0)-(t.get(a.id)||0))]:[]
},
// 실뭉치 라벨의 볼 수. 나누는 자리는 qn()과 같다: 2볼 남짓 ×2, 2볼 반 ×2½, 1볼까지는 안 적는다
ballQ=y=>{
 const v=qtyK(y)?+y.qty:1,n=Math.floor(v+.004),f=Math.max(0,v-n),s=f<.4?n:f<.75?n+'½':n+1;
 return n<1||s===1?'':'×'+s
};
// 꼬리표: 아래 실 카드를 전부 펴고 그쪽으로 내려간다
Object.assign(WA,{pileMo(){
 const L=S.yarns.filter(here),g=$('.yls'),a=g.children.length;
 yvN=L.length;
 g.insertAdjacentHTML('beforeend',L.slice(a).map(yCard).join(''));
 $('.fom[data-a=yvMo]')?.remove();
 yPaint(g);
 g.firstElementChild.focus({preventScroll:true});
 g.scrollIntoView({block:'start',behavior:calm.matches?'auto':'smooth'})
}});
Object.assign(WA,{yvMo(i,e,el){
 const L=S.yarns.filter(here),g=$('.yls'),a=g.children.length,n=foN(L.length,yvN=a+10);
 g.insertAdjacentHTML('beforeend',L.slice(a,n).map(yCard).join(''));
 if(L.length>n)el.textContent=`Show ${L.length-n} more`;else el.remove();
 g.children[a]?.focus({preventScroll:true});
 yPaint(g)
}});

/* 앱 그림체로 그린 실뭉치: 실제 실의 색, 섞인 색, 털은 그대로 두고 사진은 자세히 볼 때만 보여준다 */
const cyC=new Map();
function cuteYarn(y){
 const b=hex(y.color),mx=(y.mix||[]).map(hex).filter(m=>m!=b),k=[b,mx,!!y.fz].join();
 if(cyC.has(k))return cyC.get(k);
 const N=240,c=document.createElement('canvas');
 c.width=c.height=N;
 yarnCv(c.getContext('2d'),yarnL(b,mx,y.fz?1:0,{w:1.7}),120,120,96);
 cyC.set(k,c);
 if(cyC.size>90)cyC.delete(cyC.keys().next().value);
 return c
}
// 얼굴: 옅은 테두리를 먼저 깔아 어떤 색 실에서도 보인다
function yFace(x,s,i=0){
 x.save();
 x.scale(s,s);
 x.lineCap='round';
 x.fillStyle='#F49BAB';
 x.globalAlpha=.85;
 for(const u of[-1,1]){x.beginPath();x.ellipse(u*27,9,7,4.6,0,0,7);x.fill()}
 x.globalAlpha=1;
 for(const[c,g]of[['#FFFBF4',5],['#3B2A36',0]]){
  x.fillStyle=x.strokeStyle=c;
  for(const u of[-1,1]){x.beginPath();if(i%4==3){x.lineWidth=3.4+g;x.arc(u*15,1,4.6,3.5,5.95);x.stroke()}else{x.arc(u*15,0,4.3+g/2,0,7);x.fill()}}
  x.lineWidth=3.2+g;
  x.beginPath();
  if(i%4==1){x.arc(0,7,3.2,0,7);x.stroke()}else{x.moveTo(-6,6);x.quadraticCurveTo(-3,11,0,6.4);x.quadraticCurveTo(3,11,6,6);x.stroke()}
 }
 x.restore()
}
// 카드 그림이 많을 때: 앞의 8장은 바로, 나머지는 여덟 장씩 쉬어 가며 그린다(화면이 바뀌었으면 그만둔다)
const lazy8=(L,f)=>{
 L=[...L];
 L.slice(0,8).forEach(f);
 let i=8;
 const more=()=>{
  if(i>=L.length||!L[i].isConnected)return;
  L.slice(i,i+=8).forEach(f);
  setTimeout(more,16)
 };
 i<L.length&&setTimeout(more,16)
};
// 종이 한 장: 크레용 테두리에 글자 하나. 실뭉치 라벨과 바구니 꼬리표가 같이 쓴다
function pileTag(x,w,h,s,t,sd,hole){
 const a=w/2,b=h/2,k=Math.min(b*.55,7),
 p=new Path2D(crD(crA([[-a+k,-b],[0,-b],[a-k,-b],[a,-b+k],[a,b-k],[a-k,b],[0,b],[-a+k,b],[-a,b-k],[-a,-b+k]],rnd(sd+5),.25,3),1));
 x.fillStyle='#FBEBCB';
 x.fill(p);
 x.strokeStyle='#4A2F2A';
 x.lineWidth=hole?2.6:1.8;
 x.stroke(p);
 x.fillStyle='#4A2F2A';
 x.font=`700 ${s}px "Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif`;
 x.textAlign='center';
 x.textBaseline='alphabetic';
 x.fillText(t,0,s*.36+(hole||0))
}
// 쌓기: 큰 것부터 아랫줄에 나란히, 다음 줄은 틈 사이에 얹는다. x는 가운데가 0, y는 바닥에서 잰 높이
function heap(B,w){
 const P=[];
 B.sort((a,b)=>b.r-a.r||a.i-b.i);
 for(let i=0,k=w,y0=0;i<B.length;i+=k,k--,y0++){
  const R=B.slice(i,i+k);
  let x=0;
  // 큰 것이 가운데로 오게 번갈아 세운다
  const Z=[];
  R.forEach((o,j)=>j%2?Z.push(o):Z.unshift(o));
  Z.forEach((o,j)=>{if(j)x+=(o.r+Z[j-1].r)*.84;o.x=x});
  // 덜 찬 줄은 틈에 맞게 반 칸 비킨다
  const s=x/2-((k-R.length)%2?Z[0].r*.84*(i%2?1:-1):0);
  for(const o of Z){
   o.x-=s;
   o.y0=y0;
   o.y=o.r;
   for(const q of P){const d=(q.r+o.r)*.9,dx=q.x-o.x;if(Math.abs(dx)<d)o.y=Math.max(o.y,q.y+Math.sqrt(d*d-dx*dx))}
  }
  P.push(...Z)
 }
 return P
}
let pileN=0;
async function pile(){
 const el=$('.pile');
 if(!el)return;
 yPaint(document);
 const my=++pileN,c=$('canvas',el),W=el.clientWidth,q=dpr(),
 B=pileL().map((u,i)=>({u,i,f:qtyK(u)?fOf(+u.qty):1,t:ballQ(u)})),n=B.length,
 // 바구니 키는 화면의 46%까지. 실뭉치는 늘 큼직하게 두고 담는 수를 줄인다. 하나만 남으면 꼬리표 대신 다 담거나 하나를 더 뺀다
 TW=Math.min(W-28,330),TH=104,HM=Math.max(240,Math.min(400,innerHeight*.46)),
 put=(k,w,M)=>heap(B.slice(0,k).map(q=>({...q,r:M*(.76+.24*ballS(q.f))})),w),
 sk=P=>.3*Math.min(...P.filter(p=>!p.y0).map(p=>p.r)),
 top=P=>Math.max(...P.map(p=>p.y+p.r))+TH-sk(P)+6,
 wide=P=>2*Math.max(...P.map(p=>Math.abs(p.x)+p.r)),
 K=[TW,HM,...B.map(b=>b.u.id+b.f)].join();
 if(K!=fitK){
  fitV=null;
  // 아랫줄 w개, 위로 갈수록 하나씩 적게. 세 줄까지(열셋일 때만 네 줄). 실뭉치가 가장 커지는 w를 고른다
  for(let k=n<14?n:12;k>0&&!fitV;k--)if(n-k!=1)for(let w=1;w<6;w++){
   if(k>Math.max(1,3*w-3)+(k==13))continue;
   for(let M=52;M>=31&&!(fitV&&M<=fitV[2]);M--){const P=put(k,w,M);if(wide(P)<=TW&&top(P)<=HM){fitV=[k,w,M];break}}
  }
  fitV||=[1,1,31];
  fitK=K
 }
 const P=put(...fitV),
 more=n-P.length,
 H=Math.ceil(top(P)),
 SK=sk(P),
 L0=(W-TW)/2,
 T=H-TH,
 X=p=>W/2+p.x,
 Y1=p=>T+SK-p.y,
 A=new Map(await Promise.all(P.map(async p=>[p,await yarnArt(p.u)])));
 if(my!=pileN||!c.isConnected)return;
 const Q=Math.min(q,Math.sqrt(12e6/(W*H)));
 c.width=W*Q;
 c.height=H*Q;
 c.style.height=H+'px';
 const x=c.getContext('2d');
 x.scale(Q,Q);
 x.lineJoin=x.lineCap='round';
 const ln='#4A2F2A',
 bk=['#E3B27A','#C98F57','#F2CD9C'],
 tub=(a,b,t,h,rr)=>{
  x.beginPath();
  x.moveTo(a,t);
  x.lineTo(b,t);
  x.lineTo(b-12,t+h-rr);
  x.quadraticCurveTo(b-15,t+h,b-15-rr,t+h);
  x.lineTo(a+15+rr,t+h);
  x.quadraticCurveTo(a+15,t+h,a+12,t+h-rr);
  x.closePath()
 };
 // 실통 뒤쪽 → 실 → 앞쪽
 x.fillStyle='#9A6B42';
 x.strokeStyle=ln;
 x.lineWidth=3.5;
 x.beginPath();
 x.ellipse(W/2,T+8,TW/2-5,15,0,0,7);
 x.fill();
 x.stroke();
 for(const u of[-1,1]){
  x.beginPath();
  x.ellipse(W/2+u*(TW/2-1),T+34,11,17,0,0,7);
  x.lineWidth=10.5;
  x.strokeStyle=ln;
  x.stroke();
  x.lineWidth=5;
  x.strokeStyle=bk[1];
  x.stroke()
 }
 P.slice().sort((a,b)=>b.y-a.y).forEach(p=>{
  const R=p.r*1.2;
  x.save();
  x.translate(X(p),Y1(p));
  x.save();
  x.rotate(((p.i*7)%5-2)*.05);
  x.drawImage(A.get(p),-R,-R,R*2,R*2);
  x.restore();
  // 얼굴은 늘 같은 높이, 라벨은 턱 밑
  x.translate(0,-p.r*.24);
  yFace(x,p.r/86,p.i*3%8);
  if(p.t){
   x.translate(0,p.r*.24+p.r*.38);
   x.rotate(((p.i*3)%5-2)*.025);
   pileTag(x,17+p.t.length*7.5,18,14,p.t,p.i)
  }
  x.restore()
 });
 tub(L0+4,L0+TW-4,T+10,TH-16,24);
 x.fillStyle=bk[0];
 x.fill();
 x.save();
 x.clip();
 x.lineWidth=5;
 for(let j=0;j<6;j++)for(let i=-1;i<TW/24+1;i++){
  x.strokeStyle=(i+j)%2?bk[1]:bk[2];
  x.beginPath();
  x.moveTo(L0+i*24+(j%2)*12+3,T+30+j*15);
  x.quadraticCurveTo(L0+i*24+(j%2)*12+12,T+22+j*15,L0+i*24+(j%2)*12+21,T+30+j*15);
  x.stroke()
 }
 x.restore();
 tub(L0+4,L0+TW-4,T+10,TH-16,24);
 x.strokeStyle=ln;
 x.lineWidth=3.5;
 x.stroke();
 x.beginPath();
 x.roundRect(L0-2,T+2,TW+4,18,9);
 x.fillStyle=bk[2];
 x.fill();
 x.stroke();
 x.fillStyle=bk[0];
 x.beginPath();
 x.ellipse(W/2,T+56,46,22,0,0,7);
 x.fill();
 x.save();
 x.translate(W/2,T+52);
 yFace(x,1.05,0);
 x.restore();
 // 넘치는 실: 바구니 테에 실로 매단 종이 꼬리표
 const gx=W/2+TW/4+20,gy=T+57,gw=56;
 if(more){
  x.save();
  x.translate(gx,gy);
  x.rotate(.05);
  pileTag(x,gw,40,20,'+'+more,3,5);
  x.beginPath();
  x.arc(0,-12,2.8,0,7);
  x.fillStyle='#9A6B42';
  x.fill();
  x.beginPath();
  x.moveTo(0,-12);
  x.bezierCurveTo(-9,-24,-7,-38,-1,-47);
  x.moveTo(0,-12);
  x.bezierCurveTo(8,-24,9,-38,3,-47);
  x.strokeStyle='#C24D6B';
  x.lineWidth=2.6;
  x.stroke();
  x.restore()
 }
 el.querySelectorAll('button').forEach(b=>b.remove());
 const btn=(a,id,l,X,Y,w,h)=>{
  const b=document.createElement('button');
  b.dataset.a=a;
  b.dataset.id=id;
  b.setAttribute('aria-label',l);
  b.style.cssText=`left:${X-w/2}px;top:${Y-h/2}px;width:${w}px;height:${h}px`;
  el.append(b);
  return b
 };
 P.sort((a,b)=>a.i-b.i).forEach(p=>btn('editY',p.u.id,p.u.name+(qtyK(p.u)?', '+qn(+p.u.qty):''),X(p),Y1(p),p.r*2,p.r*2));
 if(more)btn('pileMo','',`Show all yarns, including ${more} not in the basket`,gx,gy,gw+8,48).className='pilm'
}
/* ---------- 찍은 실 고르기: 같은 실끼리 묶고, 선반에 이미 있는 실과 견준다 ---------- */
let ys=null;
const miss=()=>S.yarns.filter(y=>here(y)&&!ys.g.some(g=>g.on&&g.do!='new'&&g.old==y.id));
const mixD=(a,b)=>a.length&&b.length?Math.min(...a.map(h=>labD(hexLab(h),hexLab(b[0])))):a.length==b.length?0:7;
// 색 분포가 얼마나 겹치나 (섞인 실도 견줄 수 있게)
const hsB=h=>{
 const o=new Float32Array(196);
 for(let y=0;y<14;y++)for(let x=0;x<14;x++){
  const v=h[y*14+x];
  if(v)for(const[a,b,w]of[[0,0,.4],[1,0,.15],[-1,0,.15],[0,1,.15],[0,-1,.15]]){const X=Math.max(0,Math.min(13,x+a)),Y=Math.max(0,Math.min(13,y+b));o[Y*14+X]+=v*w}
 }
 return o
},
hsD=(a,b)=>{const p=hsB(a),q=hsB(b);let s=0;for(let i=0;i<196;i++)s+=Math.min(p[i],q[i]);return s};
function ysAdd(o){
 const g=o.gp!=null?ys.g.find(g=>g.gp==o.gp):ys.g.find(g=>g.gp==null&&g.on==!o.skin&&Math.abs(hexLab(g.hex)[0]-hexLab(o.hex)[0])<14&&hsD(g.hs,o.hs)>.8);
 if(g){g.pk.push(...o.pk);g.n+=o.n;return g}
 const old=S.yarns.filter(y=>!y.out).map(y=>({y,d:labD(hexLab(hex(y.color)),hexLab(o.hex))+(y.mix?mixD(y.mix,o.mix)*.4:0)})).sort((a,b)=>a.d-b.d)[0],q={gp:o.gp,nm:o.nm,hs:o.hs,hex:o.hex,mix:o.mix,fz:o.fz,n:o.n,pk:[...o.pk],on:!o.skin,old:old&&old.d<8.5?old.y.id:''};
 q.do=q.old?'skip':'new';
 ys.g.push(q);
 return q
}
// 사진에서 제일 큰 실뭉치를 한 볼로 보고, 나머지는 보이는 크기 그대로 줄여 적는다
const ballN=v=>v>=.88?1:Math.max(.15,Math.round(Math.pow(Math.max(0,(v-.36)/.64),1/.7)*100)/100);
// 서버에 클로드가 연결돼 있으면 클로드가 보고, 아니면 폰 안에서 찾는다
let aiOn=0;
const useAi=()=>aiOn&&S.fk&&S.opt.ai!==false;
async function yarnAi(c){
 const k=Math.min(1,1200/Math.max(c.width,c.height)),q=document.createElement('canvas');
 q.width=Math.round(c.width*k);
 q.height=Math.round(c.height*k);
 const x=q.getContext('2d');
 x.imageSmoothingQuality='high';
 x.drawImage(c,0,0,q.width,q.height);
 let b;
 for(const v of[.86,.7,.5]){b=await new Promise(r=>q.toBlob(r,'image/jpeg',v));if(b.size<680000)break}
 return(await api('yarn',b,1,80000)).l
}
async function yarnShot(f,to){
 if(!f)return;
 const u=URL.createObjectURL(f),i=new Image();
 i.src=u;
 try{await i.decode()}catch(e){return toast('Couldn\'t open this photo')}
 const k=Math.min(1,2600/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');
 {
  const b=photoBox(i),w=i.naturalWidth,h=i.naturalHeight;
  c.width=Math.round((b.x1-b.x0)*w*k);
  c.height=Math.round((b.y1-b.y0)*h*k);
  c.getContext('2d').drawImage(i,-b.x0*w*k,-b.y0*h*k,w*k,h*k)
 }
 URL.revokeObjectURL(u);
 let A=null,why='';
 if(useAi()){
  sheet(`<h2>Looking at your photo</h2><p class="muted sbt">Claude is tracing each ball of yarn one by one. It usually takes under a minute.</p><div class="ysw"><canvas></canvas><i></i></div><button class="btn wd" data-a="ysHere">Don't wait, find on phone</button>`);
  const q=$('.ysw canvas'),s=Math.min(1,700/Math.max(c.width,c.height));
  q.width=c.width*s;
  q.height=c.height*s;
  q.getContext('2d').drawImage(c,0,0,q.width,q.height);
  const w=$('.ysw'),me=ysWait={};
  A=await Promise.race([yarnAi(c).catch(e=>(why=e.message,null)),new Promise(r=>me.skip=()=>r(null))]);
  if(ysWait!=me||!w.isConnected||!$('#sheet').open)return;
  ysWait=null
 }
 const F=findBalls(c);
 let one=0;
 if(A){
  F.list=A.map(o=>{
   const q=polyA(o.p.map(([x,y])=>[x*c.width,y*c.height])),r=Math.sqrt(q.a/Math.PI)/c.width,n=F.at(q.x/c.width,q.y/c.height,r*.86);
   n.fz=!!o.f;
   n.gp=o.g??-1-Math.random();
   n.nm=o.n||'';
   n.skin=false;
   n.pk=[{x:q.x/c.width,y:q.y/c.height,r,poly:o.p,on:o.o}];
   return n
  }).sort((a,b)=>b.pk[0].r-a.pk[0].r)
 }
 else{
  const L=F.list.slice().sort((a,b)=>b.pk[0].r-a.pk[0].r),b=L[0];
  if(b&&L.length>1&&b.pk[0].r>.15&&L.slice(1).filter(o=>labD(o.l,b.l)<15).length>=(L.length-1)*.7){F.list=[b];one=1}
 }
 if(!A&&F.list.length){
  const U=F.list.filter(o=>!o.skin),V=U.length?U:F.list;
  if(to&&Y(to)||oneBall(V,c.width,c.height))F.list=[polyBall(F.at,c,hullOf(V,c.width,c.height),V.some(o=>o.fz))]
 }
 if(to&&Y(to)){
  const W=c.width,
  H=c.height,
  d=o=>Math.hypot(o.pk[0].x-.5,(o.pk[0].y-.5)*H/W)-o.pk[0].r,
  o=(F.list.length?F.list:[F.at(.5,.5,.34*Math.min(1,H/W))]).slice().sort((p,q)=>d(p)-d(q))[0];
  o.mix||=[];
  return reSee(Y(to),c,o)
 }
 ys={one,ai:!!A,why,img:c,g:[],near:F.near,at:F.at,R:Math.max(0,...F.list.filter(o=>!o.skin).map(o=>o.pk[0].r))};
 for(const o of F.list){o.n=ballN(o.pk[0].r/ys.R);ysAdd(o)}
 const M=miss();
 ys.out=F.list.length>3&&M.length>0&&M.every(y=>!y.img&&!S.projects.some(p=>p.yarn==y.id));
 ysUI()
}
let ysWait=null,reN=null;
// 실 위에 놓인 바늘과 줄: 둘레보다 색이 확 다르고 길고 가는 것. 있으면 오릴 때 옆 실로 메운다
function thinOn(img,P){
 const W=img.width,
 H=img.height,
 xs=P.map(p=>p[0]*W),
 ys0=P.map(p=>p[1]*H),
 x0=Math.min(...xs),
 y0=Math.min(...ys0),
 bw=Math.max(...xs)-x0,
 bh=Math.max(...ys0)-y0,
 N=150,
 k=N/Math.max(bw,bh),
 w=Math.max(8,Math.round(bw*k)),
 h=Math.max(8,Math.round(bh*k)),
 c=document.createElement('canvas');
 c.width=w;
 c.height=h;
 const x=c.getContext('2d',{willReadFrequently:true});
 x.imageSmoothingQuality='high';
 x.drawImage(img,-x0*k,-y0*k,W*k,H*k);
 const D=x.getImageData(0,0,w,h).data,pa=new Path2D();
 P.forEach(([a,b],i)=>{const q=[(a*W-x0)*k,(b*H-y0)*k];i?pa.lineTo(...q):pa.moveTo(...q)});
 pa.closePath();
 const n=w*h,In=new Uint8Array(n),L=[0,1,2].map(()=>new Float32Array(n));
 for(let i=0;i<n;i++){In[i]=x.isPointInPath(pa,i%w+.5,(i/w|0)+.5)?1:0;const l=lab(D[i*4],D[i*4+1],D[i*4+2]);for(let j=0;j<3;j++)L[j][i]=l[j]}
 const med=a=>a.sort((p,q)=>p-q)[a.length>>1],M=new Uint8Array(n);
 for(let y=0;y<h;y++)for(let X=0;X<w;X++){
  const i=y*w+X;
  if(!In[i])continue;
  const v=[[],[],[]];
  for(let b=-15;b<=15;b+=5)for(let a=-15;a<=15;a+=5){const Y=y+b,Z=X+a;if(Y<0||Z<0||Y>=h||Z>=w)continue;const o=Y*w+Z;if(In[o])for(let j=0;j<3;j++)v[j].push(L[j][o])}
  if(v[0].length<9)continue;
  const e=[0,1,2].map(j=>L[j][i]-med(v[j]));
  if(Math.hypot(e[0]*.8,e[1]*1.3,e[2]*1.3)>21)M[i]=1
 }
 const seen=new Uint8Array(n),out=[];
 for(let i=0;i<n;i++){
  if(!M[i]||seen[i])continue;
  const q=[i];
  seen[i]=1;
  for(let t=0;t<q.length;t++){
   const o=q[t],X=o%w,Y=o/w|0;
   for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const Z=X+a,V=Y+b,u=V*w+Z;if(Z>=0&&V>=0&&Z<w&&V<h&&M[u]&&!seen[u]){seen[u]=1;q.push(u)}}
  }
  if(q.length<N*.28)continue;
  let mx=0,my=0;
  for(const o of q){mx+=o%w;my+=o/w|0}mx/=q.length;
  my/=q.length;
  let xx=0,yy=0,xy=0;
  for(const o of q){const a=o%w-mx,b=(o/w|0)-my;xx+=a*a;yy+=b*b;xy+=a*b}
  const an=.5*Math.atan2(2*xy,xx-yy),ux=Math.cos(an),uy=Math.sin(an);
  let lo=1e9,hi=-1e9;
  const pt=q.map(o=>{const a=o%w-mx,b=(o/w|0)-my,t=a*ux+b*uy;lo=Math.min(lo,t);hi=Math.max(hi,t);return[t,-a*uy+b*ux]}),len=hi-lo;
  if(len<N*.24||q.length/len>N*.085)continue;
  const B=Math.max(3,Math.round(len/9)),bin=Array.from({length:B},()=>[1e9,-1e9]);
  for(const[t,v]of pt){const e=bin[Math.min(B-1,(t-lo)/len*B|0)];e[0]=Math.min(e[0],v);e[1]=Math.max(e[1],v)}
  const ed=bin.map((e,i)=>[lo+(i+.5)/B*len,e]).filter(([,e])=>e[1]>=e[0]);
  if(ed.some(([,e])=>e[1]-e[0]>N*.24))continue;
  ed[0][0]=lo-3;
  ed.at(-1)[0]=hi+3;
  const to=(t,v)=>[((mx+t*ux-v*uy)/k+x0)/W,((my+t*uy+v*ux)/k+y0)/H],cl=[0,1,2].map(j=>q.reduce((s,o)=>s+L[j][o],0)/q.length);
  out.push({len,cl,p:[...ed.map(([t,e])=>to(t,e[0]-2)),...ed.reverse().map(([t,e])=>to(t,e[1]+2))]})
 }
 // 가늘고 긴 게 많으면 바늘이 아니라 섞인 가닥이다
 return out.length>4?[]:out
}
// 둘레 하나를 실뭉치 하나로
function polyBall(at,img,P,fz){
 const W=img.width,H=img.height,q=polyA(P.map(([x,y])=>[x*W,y*H])),r=Math.sqrt(q.a/Math.PI)/W,n=at(q.x/W,q.y/H,r*.86),T=thinOn(img,P);
 n.skin=false;
 if(fz)n.fz=true;
 n.mix=(n.mix||[]).filter(m=>!T.some(t=>labD(hexLab(m),t.cl)<24));
 n.pk=[{x:q.x/W,y:q.y/H,r,poly:P,on:T.map(t=>t.p)}];
 n.gp=-1-Math.random();
 n.nm='';
 return n
}
// 한 뭉치가 여러 동그라미로 쪼개진 건지: 서로 닿아 있고, 밝기만 다르고 색깔은 같으면 하나다
const inCirc=L=>L.flatMap(o=>o.pk.map(p=>({...p,l:hexLab(o.hex)}))).sort((a,b)=>b.r-a.r);
function oneBall(L,W,H){
 const C=inCirc(L),m=C[0];
 if(!m||C.length<2)return false;
 const G=[m];
 for(let go=1;go;){go=0;for(const c of C)if(!G.includes(c)&&G.some(g=>Math.hypot(g.x-c.x,(g.y-c.y)*H/W)<(g.r+c.r)*1.18)){G.push(c);go=1}}
 const sq=l=>l.reduce((t,c)=>t+c.r*c.r,0),cr=l=>Math.hypot(l[1],l[2]),ang=c=>{const d=Math.abs(Math.atan2(c.l[2],c.l[1])-Math.atan2(m.l[2],m.l[1]));return Math.min(d,6.2832-d)},same=G.filter(c=>Math.abs(c.l[0]-m.l[0])<48&&(Math.hypot(c.l[1]-m.l[1],c.l[2]-m.l[2])<9||cr(c.l)>5&&cr(m.l)>5&&ang(c)<.4&&Math.abs(cr(c.l)-cr(m.l))<20));
 return m.r>.13&&sq(G)>sq(C)*.85&&sq(same)>sq(G)*.93
}
// 여러 동그라미로 쪼개진 한 뭉치: 서로 닿은 동그라미를 고무줄로 두르듯 하나로 묶는다
function hullOf(L,W,H){
 const C=L.flatMap(o=>o.pk).map(p=>[p.x*W,p.y*H,p.r*W]);
 if(!C.length)return null;
 const m=C.reduce((a,b)=>b[2]>a[2]?b:a),G=[m];
 for(let go=1;go;){go=0;for(const c of C)if(!G.includes(c)&&c[2]>m[2]*.16&&G.some(g=>Math.hypot(g[0]-c[0],g[1]-c[1])<(g[2]+c[2])*1.18)){G.push(c);go=1}}
 const pt=G.flatMap(([x,y,r])=>Array.from({length:22},(_,i)=>[x+Math.cos(i/22*6.283)*r*.86,y+Math.sin(i/22*6.283)*r*.86])).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),hf=l=>{const s=[];for(const p of l){while(s.length>1&&cr(s.at(-2),s.at(-1),p)<=0)s.pop();s.push(p)}s.pop();return s};
 return evenP([...hf(pt),...hf(pt.reverse())],30).map(([x,y])=>[Math.max(0,Math.min(1,x/W)),Math.max(0,Math.min(1,y/H))])
}
const evenP=(P,n)=>{
 const Q=[...P,P[0]],d=[0];
 for(let i=1;i<Q.length;i++)d.push(d[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));
 const o=[];
 for(let i=0,j=1;i<n;i++){
  const t=i/n*d.at(-1);
  while(d[j]<t)j++;
  const f=(t-d[j-1])/((d[j]-d[j-1])||1);
  o.push([Q[j-1][0]+(Q[j][0]-Q[j-1][0])*f,Q[j-1][1]+(Q[j][1]-Q[j-1][1])*f])
 }
 return o
},
inPoly=(P,x,y)=>{
 let k=false;
 for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>y)!=(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])k=!k;
 return k
};

// 흐린 실은 가까이 찍어 사진만 바꾼다. 이름, 남은 양, 메모, 작품과의 연결은 그대로
const cutBlob=async(img,g,p)=>{
 if(p.poly){
  const c=polyCut(img,p,[g.hex,...(g.mix||[])],g.fz);
  return new Promise(r=>c.toBlob(b=>b&&b.type=='image/webp'?r(b):c.toBlob(r,'image/png'),'image/webp',.9))
 }
 const N=400,c=document.createElement('canvas');
 c.width=c.height=N;
 const R=p.r*img.width*1.02;
 c.getContext('2d').drawImage(img,p.x*img.width-R,p.y*img.height-R,R*2,R*2,0,0,N,N);
 return new Promise(r=>c.toBlob(r,'image/jpeg',.88))
},
pxOf=(img,p)=>Math.round(p.r*2*img.width),
faint=y=>y.img&&y.px&&y.px<240;
async function reSee(y,c,o){
 const b=await cutBlob(c,o,o.pk[0]),u=URL.createObjectURL(b),i=new Image();
 i.src=u;
 await i.decode();
 reN={id:y.id,b,o,px:pxOf(c,o.pk[0])};
 sheet(`<h2>Switch to this photo?</h2><p class="muted sbt">The name and amount left stay the same. Only the photo and color change.</p><div class="rsee"><div><canvas></canvas><small>Now</small></div><div><canvas></canvas><small>New photo</small></div></div><button class="btn main wd" data-a="reOk">Replace</button><button class="btn wd" style="margin-top:10px" data-a="reCam" data-id="${y.id}">Retake</button>`);
 const[p,q]=$('#sheet').querySelectorAll('.rsee canvas'),dr=(k,m)=>{k.width=k.height=300;k.getContext('2d').drawImage(m,0,0,300,300)};
 dr(q,realYarn(i,{color:o.hex,fz:o.fz,cut:o.pk[0].poly?1:0}));
 dr(p,await yarnArt(y));
 URL.revokeObjectURL(u)
}
const cutOf=(g,p=g.pk[0])=>p.poly?polyCut(ys.img,p,[g.hex,...g.mix],g.fz,240):roundCut(ys.img,p.x*ys.img.width,p.y*ys.img.height,p.r*ys.img.width*.92,g.fz);
function ysUI(){
 const s=$('#sheet').open?$('#sheet').scrollTop:0,
 on=ys.g.filter(g=>g.on),
 pic=g=>g.do=='skip'&&!Y(g.old)?.img,
 n=on.filter(g=>g.do!='skip'||pic(g)).length,
 cnt=ys.g.reduce((t,g)=>t+g.pk.length,0);
 sheet(`<h2>${cnt?`Found ${cnt} ball${(cnt)==1?'':'s'} of yarn`:'Couldn\'t find any yarn'}</h2><p class="muted" style="margin-top:-8px">${ys.why&&ys.why!='off'?({many:'Claude has reached today\'s photo limit, so your phone did the looking. '}[ys.why]||'Claude didn\'t answer, so your phone did the looking. '):''}${cnt?'Please check that these are right. The number of balls is a guess based on size.':'Please show us yourself, as described below.'}</p><canvas id="ysc" role="img" aria-label="Photo with the found yarns numbered"></canvas><p class="ysh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.500c-5 0-8 2.600-8 6s3 6 7 6" stroke-dasharray="2.500 3"/><path d="M13 20l-2-7 6 3.500-2.600.8z"/></svg><span><b>If something's wrong, draw a circle around the yarn with your finger.</b> Tap to add or remove.</span></p>${cnt>1?`<button class="btn wd" style="margin:0 0 14px" data-a="ysOne">This is all one yarn</button>`:""}
 <div class="ysl">${ys.g.map((g,i)=>{const y=g.old&&Y(g.old);return`<div class="ysr ${g.on?'':'off'}"><button data-a="ysOn" data-id="${i}" aria-pressed="${g.on}" aria-label="${g.on?'Remove':'Add'} no. ${i+1}"><canvas width="180" height="180" data-g="${i}"></canvas><i>${i+1}</i></button><div><b>${esc(g.nm)||yarnNm(g.hex,g.mix,g.fz)}</b><span class="dots">${[g.hex,...g.mix].map(h=>`<svg viewBox="-5 -5 10 10"><circle r="4.6" fill="${h}"/></svg>`).join('')}</span>${!g.on?'<small>Left out. Tap to put it back</small>':`${g.pk.length>1?`<small>These looked alike, so ${g.pk.length} ball${(g.pk.length)==1?'':'s'} are grouped <button type="button" class="lk" data-a="ysCut" data-id="${i}">Add separately</button></small>`:''}${y?`<small>Looks like "${esc(y.name)}" on your shelf</small><div class="pick ysd">${[['skip',y.img?'Already added':'Add photo only'],['add','Add to ball count'],['new','As new yarn']].map(([v,t])=>`<button data-a="ysDo" data-id="${i}" data-v="${v}" aria-pressed="${g.do==v}">${t}</button>`).join('')}</div>`:''}`}</div>${g.on&&g.do!='skip'?`<span class="ysq"><button data-a="ysN" data-id="${i}" data-v="-1" aria-label="Fewer">−</button><b>${qn(g.n)}</b><button data-a="ysN" data-id="${i}" data-v="1" aria-label="More">+</button></span>`:''}</div>`}).join('')}</div>${miss().length?`<p class="pl">${miss().length} yarns not in the photo (${esc(miss().slice(0,4).map(y=>y.name).join(', '))}${miss().length>4?' etc.':''})</p><div class="pick" style="margin-bottom:16px">${[[true,'Take out of basket'],[false,'Leave as is']].map(([v,t])=>`<button data-a="ysOut" data-v="${v}" aria-pressed="${ys.out==v}">${t}</button>`).join('')}</div>`:''}
 <button class="btn main" style="width:100%" data-a="ysSave" ${n?'':'disabled'}>${n?`Add ${n} to basket`:'Please choose yarn to add'}</button>`);
 $('#sheet').scrollTop=s;
 $('#sheet').querySelectorAll('[data-g]').forEach(c=>{const g=ys.g[c.dataset.g],a=cutOf(g);c.getContext('2d').drawImage(g.pk[0].poly?realYarn(a,{color:g.hex,fz:g.fz,cut:1}):a,0,0,180,180)});
 const c=$('#ysc'),r=ys.img.height/ys.img.width,w=Math.min(c.parentNode.clientWidth-40,innerHeight*.46/r),d=dpr();
 c.style.width=w+'px';
 c.style.height=w*r+'px';
 c.width=w*d;
 c.height=w*r*d;
 const x=c.getContext('2d');
 x.drawImage(ys.img,0,0,c.width,c.height);
 ys.g.forEach((g,i)=>{
  if(g.on)g.pk.forEach(p=>{
   const X=p.x*c.width,Y=p.y*c.height,R=p.r*c.width;
   if(p.poly)curve(x,p.poly.map(([a,b])=>[a*c.width,b*c.height]));
   else{x.beginPath();x.arc(X,Y,R,0,7)}
   x.lineJoin='round';
   x.lineWidth=4.5*d;
   x.strokeStyle='#5A3650';
   x.stroke();
   x.lineWidth=2.4*d;
   x.strokeStyle='#fff';
   x.stroke();
   x.beginPath();
   x.arc(X,Y,9.5*d,0,7);
   x.fillStyle='#fff';
   x.fill();
   x.fillStyle='#5A3650';
   x.font=`${13*d}px Jua,sans-serif`;
   x.textAlign='center';
   x.textBaseline='middle';
   x.fillText(i+1,X,Y+d)
  })
 });
 let ln=null,drew=0;
 c.onpointerdown=e=>{ln=[[e.clientX,e.clientY]];drew=0;try{c.setPointerCapture(e.pointerId)}catch(_){}};
 c.onpointermove=e=>{
  if(!ln)return;
  const a=ln.at(-1),X=e.clientX,Y=e.clientY;
  if(Math.hypot(X-a[0],Y-a[1])<3)return;
  const b=c.getBoundingClientRect(),f=c.width/b.width;
  ln.push([X,Y]);
  if(ln.length<4)return;
  x.lineCap='round';
  for(const[w,s]of[[7,'#fff'],[4,'#C94F6D']]){
   x.lineWidth=w*d;
   x.strokeStyle=s;
   x.beginPath();
   ln.slice(-4).forEach((p,i)=>x[i?'lineTo':'moveTo']((p[0]-b.left)*f,(p[1]-b.top)*f));
   x.stroke()
  }
 };
 c.onpointercancel=()=>{ln=null;ysUI()};
 c.onpointerup=()=>{
  const l=ln;
  ln=null;
  if(!l||l.length<9)return;
  drew=1;
  const b=c.getBoundingClientRect(),
  P=evenP(l,30).map(([X,Y])=>[Math.max(0,Math.min(1,(X-b.left)/b.width)),Math.max(0,Math.min(1,(Y-b.top)/b.height))]);
  if(polyA(P.map(([X,Y])=>[X*b.width,Y*b.height])).a<500){toast('Please draw all the way around the yarn');return ysUI()}
  ysPoly(P)
 };
 c.onclick=e=>{
  if(drew){drew=0;return}const b=c.getBoundingClientRect(),px=(e.clientX-b.left)/b.width,py=(e.clientY-b.top)/b.height,h=ys.g.find(g=>g.on&&g.pk.some(p=>Math.hypot(p.x-px,(p.y-py)*r)<p.r*.8));
  hap();
  if(h){
   const k=h.pk.findIndex(p=>Math.hypot(p.x-px,(p.y-py)*r)<p.r*.8);
   if(h.pk.length>1){h.pk.splice(k,1);h.n=h.pk.reduce((t,p)=>t+ballN(p.r/ys.R),0)}else h.on=false;
   return ysUI()
  }
  const o=ys.near(px,py);
  ys.R||=o.pk[0].r;
  o.skin=false;
  o.n=ballN(o.pk[0].r/ys.R);
  ysAdd(o).on=true;
  ysUI()
 }
}
// 손가락으로 두른 실: 그 안에 있던 동그라미는 이 하나로 바뀐다
function ysPoly(P,all){
 const fz=ys.g.some(g=>g.fz&&g.pk.some(p=>inPoly(P,p.x,p.y)));
 ys.g=all?[]:ys.g.map(g=>({
  ...g,
  pk:g.pk.filter(p=>!(inPoly(P,p.x,p.y)||[0,1,2,3,4,5,6,7].filter(i=>inPoly(P,p.x+Math.cos(i*.785)*p.r,p.y+Math.sin(i*.785)*p.r*ys.img.width/ys.img.height)).length>2))
 })).filter(g=>g.pk.length);
 const o=polyBall(ys.at,ys.img,P,fz);
 ys.R=Math.max(o.pk[0].r,0,...ys.g.filter(g=>g.on).flatMap(g=>g.pk.map(p=>p.r)));
 ys.g.forEach(g=>g.n=g.pk.reduce((t,p)=>t+ballN(p.r/ys.R),0));
 o.n=ballN(o.pk[0].r/ys.R);
 ysAdd(o).on=true;
 ys.g.sort((a,b)=>b.pk[0].r-a.pk[0].r);
 ys.one=0;
 ys.out=false;
 hap('ok');
 ysUI()
}
Object.assign(WA,{
 ysOne(){const P=hullOf(ys.g,ys.img.width,ys.img.height);if(P)ysPoly(P,1)},
 ysOut(_,e,el){ys.out=el.dataset.v=='true';ysUI()},
 gone(){
  sheet(`<h2>Used up or removed yarn</h2><p class="muted">Tap one to update its ball count and put it back in your basket.</p><div class="list">${S.yarns.filter(y=>!here(y)).map(y=>`<button class="item" data-a="editY" data-id="${y.id}"><canvas class="ybig" data-y="${y.id}" style="width:56px;height:56px;margin:0"></canvas><div><b>${esc(y.name)}</b><span class="muted">${y.out?'Removed yarn':'Used up yarn'}</span></div></button>`).join('')}</div>`);
  ybigs()
 },
 ysHere(){ysWait?.skip?.()},
 async verGo(){try{await flush()}catch(e){}location.reload()},
 async reCam(id){close();yarnShot((await ask('image/*',false,true))[0],id)},
 async reAlb(id){close();yarnShot((await ask('image/*'))[0],id)},
 rePic(id){
  sheet(`<h2>Take a close-up</h2><p>Fill the screen with one ball of yarn, somewhere bright. That way the strands and mixed colors show, so it won't get confused with similar yarn.</p><div class="row"><button class="btn main" data-a="reCam" data-id="${id}">Take photo</button><button class="btn" data-a="reAlb" data-id="${id}">From album</button></div>`)
 },
 async reOk(){
  const n=reN;
  let y=n&&Y(n.id);
  if(!y){reN=null;return close()}
  if(n.w)return;
  n.w=1;
  const id=uid(),old=y.img;
  await put('blob',id,n.b).catch(e=>{n.w=0;throw e});   // 자리가 없어 실패하면 다시 누를 수 있게
  y=Y(n.id)||y;
  reN=null;
  Object.assign(y,{img:id,color:n.o.hex,mix:n.o.mix,fz:n.o.fz,cut:n.o.pk[0].poly?1:0,px:n.px});
  if(old)await del('blob',old);
  save();
  close();
  render();
  toast('Photo changed')
 },
 async yarnPic(){
  if(S.fk&&!aiOn)try{aiOn=(await api('yarn')).on}catch(e){}const ai=aiOn&&S.fk;
  sheet(`<h2>Add yarn by photo</h2><p>Take a photo of your yarn and we'll see whether there's one or several, cut each out just as it looks, and put them in your basket.</p>`+'<div class="row"><button class="btn main" data-a="ysCam">Take photo</button><button class="btn" data-a="ysAlb">From album</button></div>'+(ai?`<div class="grp" style="margin-top:16px">${swr('opt.ai',S.opt.ai!==false,'Careful search with Claude','Cuts out overlapping, small, and fluffy yarn by shape')}</div><p class="muted">When this is on, your photo is sent to Anthropic, the maker of Claude. ${S.acct?'Anthropic may store it for up to 30 days. Turn it off and nothing is sent to them. The cut-out yarn picture is saved to your account too.':'Knitwood\'s server doesn\'t keep it, but Anthropic may store it for up to 30 days. When it\'s off, your photo never leaves your phone.'}</p>`:`<p class="muted">For best results, take the yarn out of its wrapper, place it on a plain surface, and shoot from above. ${S.acct?'Your photo is saved to your account too. Only you can see it unless you choose to show it.':'Your photo never leaves your phone.'}</p>`))
 },
 async ysCam(){yarnShot((await ask('image/*',false,true))[0])},
 async ysAlb(){yarnShot((await ask('image/*'))[0])},
 ysOn(i){ys.g[i].on=!ys.g[i].on;ysUI()},
 ysDo(i,e,el){ys.g[i].do=el.dataset.v;ysUI()},
 ysN(i,e,el){const g=ys.g[i],up=+el.dataset.v>0;g.n=up?Math.floor(g.n*2+.01)/2+.5:Math.max(.25,Math.ceil(g.n*2-.01)/2-.5);ysUI()},
 ysCut(i){const g=ys.g[i];ys.g.splice(i,1,...g.pk.map(p=>({...g,mix:[...g.mix],pk:[p],n:ballN(p.r/ys.R)})));ysUI()},
 async ysSave(){
  let a=0,b=0,k=0;
  const L=ys.g.filter(g=>g.on&&(g.do!='skip'||!Y(g.old)?.img)),used=new Set(S.yarns.map(y=>y.name)),Z=ys;
  $('[data-a=ysSave]').disabled=true;
  const go=ys.out?miss():[];
  const big=g=>g.pk.reduce((m,q)=>q.r>m.r?q:m),shot=async g=>{const id=uid();await put('blob',id,await cutBlob(Z.img,g,big(g))).catch(e=>{const b=$('[data-a=ysSave]');if(b)b.disabled=false;throw e});return id};
  // 사진을 모두 저장한 다음에 바구니를 바꾼다. 도중에 실패해서 다시 눌러도 두 번 들어가지 않는다
  const R=[];
  for(const g of L.reverse())try{R.push([g,await shot(g)])}catch(e){for(const[,i]of R)await del('blob',i).catch(()=>{});throw e}
  go.forEach(y=>{y=Y(y.id);if(y)y.out=1});
  for(const[g,img]of R){
   const y=g.do!='new'&&Y(g.old);
   if(y){
    if(g.do=='add'){y.qty=String(r4((+y.qty||0)+g.n));y.ov=0;noCal(y.id);b++}else k++;
    if(!y.img)Object.assign(y,{img,color:g.hex,mix:g.mix,fz:g.fz,cut:big(g).poly?1:0,px:pxOf(Z.img,big(g))});
    else await del('blob',img)
   }else{
    const t=g.nm||yarnNm(g.hex,g.mix,g.fz);
    let m=t,i=2;
    while(used.has(m))m=t+' '+i++;
    used.add(m);
    S.yarns.unshift({id:uid(),name:m,color:g.hex,mix:g.mix,fz:g.fz,img,cut:big(g).poly?1:0,px:pxOf(Z.img,big(g)),qty:String(r4(g.n)),brand:'',lot:'',memo:''});
    a++
   }
  }
  ys=null;
  save();
  close();
  render();
  toast([a&&`${a} yarn${(a)==1?'':'s'} added`,b&&`${b} ball counts updated`,k&&`${k} photo${(k)==1?'':'s'} added`,go.length&&`${go.length} removed`].filter(Boolean).join(', '))
 }
});
/* ---------- 줄어드는 실 ----------
   선반의 실을 고른 작품은 그 실의 볼 수(y.qty)가, 아니면 작품 안의 한 볼(p.bl)이 줄어든다.
   한 볼로 몇 단 뜨는지(p.bq)는 어림으로 시작하고, 남은 양을 고쳐줄 때마다 실제로 뜬 단수로 다시 맞춘다 */
const rateOf=p=>p.bq||(U(p)=='cm'?45:60),linkY=p=>{const y=Y(p?.yarn);return y&&y.qty!==''&&y.qty!=null?y:null},r4=v=>Math.round(v*1e4)/1e4;
const leftOf=p=>{const y=linkY(p);return y?+y.qty:p.bl??r4(1-p.rows%rateOf(p)/rateOf(p))};
const fOf=v=>{if(v<=.004)return 0;const f=v-Math.floor(v);return f<.004?1:f},ballS=f=>.36+.64*Math.pow(Math.max(0,f),.7);
// 실을 고르지도, 남은 양을 적지도 않은 작품은 어림값(한 볼에 60단)뿐이라 딱지로 내보이지 않는다
const leftKnown=p=>!!p&&(!!linkY(p)||p.bl!=null&&!p.bla||!!p.bq);
function qn(v){
 if(v<=.004)return'None';
 const n=Math.floor(v+.004),f=Math.max(0,v-n);
 if(!n)return f<.12?'Tiny bit':f<.4?'A little':f<.75?'½ ball':'1 ball';
 return f<.12?(n==1?'1 ball':n+' balls'):f<.4?n+'+ balls':f<.75?n+'½ balls':n+1+' balls'
}
function useYarn(p,d){
 if(S.opt.use===false)return;
 const u=d/rateOf(p),y=linkY(p);
 let ms='';
 if(y){
  S.projects.forEach(q=>{if(q!=p&&q.yarn==y.id)delete q.cal});
  const a=+y.qty,t=a-(y.ov||0)-u,b=r4(Math.max(0,t));
  y.ov=r4(Math.max(0,-t));
  y.qty=String(b);
  if(d>0&&a>0&&b<=.004)ms='This yarn is probably used up. If there\'s some left, tap the ball to fix it';
  else if(d>0&&Math.ceil(b-.004)<Math.ceil(a-.004))ms=`One ball is probably used up. ${qn(b)} left`
 }
 else{
  if(p.bl==null)p.bla=1;/* 내가 적은 적 없는 어림값 */
  let b=(p.bl??r4(1-(p.rows-d)%rateOf(p)/rateOf(p)))-u;
  let k=0;
  while(b<=.004){b+=1;k++}while(b>1.004){b-=1;k--}p.bl=r4(b);
  p.wr=(p.wr||0)+k;
  if(k>0)ms=k>1?`You've probably used about ${k} ball${(k)==1?'':'s'} of yarn`:'You\'ve probably used about one ball. We\'ve started a new one'
 }
 if(ms)setTimeout(()=>toast(ms),d>1?2700:900)
}
const noCal=id=>S.projects.forEach(p=>{if(p.yarn==id)delete p.cal});
// 실제 남은 양을 알려주면 그동안 뜬 단수로 '한 볼에 몇 단'을 배운다
function setLeft(p,v,nw){
 const y=linkY(p),c=p.cal,used=c?c.v-(nw&&!y?0:v)+(y?0:(p.wr||0)-c.wr):0,n=c?p.rows-c.rows:0;
 let m='';
 if(used>.12&&n>=4){p.bq=Math.max(1,Math.round(n/used));m=`From now on, one ball counts as about ${p.bq}${(p.bq)==1&&U(p)!='cm'?' row':U(p)}`}
 if(y){y.qty=String(r4(v));y.ov=0;S.projects.forEach(q=>{if(q!=p&&q.yarn==y.id)delete q.cal})}else{p.bl=r4(v);delete p.bla}
 p.cal={rows:p.rows,v,wr:p.wr||0};
 return m
}
let lf=null;
function leftUI(){
 const p=P(lf.id),
 y=linkY(p),
 u=U(p),
 rq=+($('#sheet [data-n=lfq]')&&pv('lfq'))||rateOf(p),
 n=[...new Set([...(u=='cm'?[20,30,45,60,90]:[20,40,60,80,120]),rateOf(p)])].sort((a,b)=>a-b),
 s=$('#sheet').open?$('#sheet').scrollTop:0;
 sheet(`<h2>Yarn left</h2><div class="lfb"><div class="lfc"><canvas id="lfg" width="240" height="240" style="transform:scale(${ballS(lf.f)})"></canvas></div><b id="lfn">${qn(lf.w+lf.f)}</b></div><p class="muted">This goes down by a rough estimate as you knit. If it doesn't match the ball in your hand, please adjust it. Each time you do, the estimate fits this project better.</p>
 <div class="szs"><label><span>Current ball</span><input type="range" min="0" max="100" value="${Math.round(lf.f*100)}" data-lf="1"></label></div>${y?`<p class="pl">Unopened new balls</p>${`<div class="lfw"><button class="btn" data-a="lfW" data-v="-1" aria-label="Remove one ball">−</button><b>${lf.w} ball${(lf.w)==1?'':'s'}</b><button class="btn" data-a="lfW" data-v="1" aria-label="Add one ball">+</button></div>`}`:`<button class="btn" style="width:100%;margin-bottom:16px" data-a="lfNew" data-id="${p.id}">I started a new ball</button>`}
 <p class="pl">How many ${u} per ball?</p>${pick('lfq',rq,n.map(v=>[v,v+u]))}<p class="pl">Use up yarn as I knit</p>${pick('opt.use',S.opt.use!==false,[[true,'On'],[false,'Off']])}<button class="btn main" style="width:100%" data-a="lfSave">Save</button>`);
 $('#sheet').scrollTop=s;
 yarnArt(y0(p)).then(i=>{const c=$('#lfg');if(c)c.getContext('2d').drawImage(i,0,0,240,240)})
}
const y0=p=>Y(p.yarn)&&!p.shot?Y(p.yarn):{color:pcol(p),mix:mixOf(p),fz:fzOf(p)};
document.addEventListener('input',e=>{
 if(!e.target.dataset?.lf)return;
 lf.f=+e.target.value/100;
 lf.t=1;
 $('#lfg').style.transform=`scale(${ballS(lf.f)})`;
 $('#lfn').textContent=qn(lf.w+lf.f)
});
/* ---------- 어울리는 색 ----------
   고른 색에서 색상 고리를 따라 옮겨 만든다. 가까운 색이 선반에 있으면 그 실로 바꿔 보여준다 */
function lch(L,C,h){
 for(;;C*=.93){
  const a=C*Math.cos(h*Math.PI/180),
  b=C*Math.sin(h*Math.PI/180),
  fy=(L+16)/116,
  g=t=>t>6/29?t**3:3*(6/29)**2*(t-4/29),
  X=.95047*g(fy+a/500),
  Y=g(fy),
  Z=1.08883*g(fy-b/200),
  q=[3.2406*X-1.5372*Y-.4986*Z,-.9689*X+1.8758*Y+.0415*Z,.0557*X-.204*Y+1.057*Z];
  if(C<2||q.every(v=>v>-.004&&v<1.004))return hx3(q.map(v=>{v=Math.min(1,Math.max(0,v));return 255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055)}))
 }
}
function pals(hx){
 const l=hexLab(hx),L=l[0],C=Math.hypot(l[1],l[2]),h=Math.atan2(l[2],l[1])*180/Math.PI,g=C<10,cr='#F4E8D3';
 const T=[
  ['Calm',g?[lch(L>60?L-28:L+30,C,h),lch(L>60?38:90,4,80)]:[lch(Math.min(90,L+24),C*.5,h),lch(L>45?L-24:L+44,C*.8,h+6)]],
  ['Cozy',[cr,g?lch(62,42,48):lch(L>62?56:76,38,Math.cos((h-60)/57.3)>0?h+(h<60?32:-32):58)]],
  ['Bold',[lch(L>62?42:70,g?46:Math.min(48,C+6),g?258:h+180),cr]],
  ['Fresh',[lch(82,30,g?355:h+115),lch(84,28,g?140:h-115)]]
 ];
 return T.map(([n,c])=>{
  const ids=[],out=[hx.toUpperCase()];
  for(const v of c){
   const y=S.yarns.filter(here).map(y=>({y,d:labD(hexLab(hex(y.color)),hexLab(v))})).filter(o=>o.d<15&&labD(hexLab(hex(o.y.color)),l)>9&&!ids.includes(o.y.name)).sort((a,b)=>a.d-b.d)[0];
   if(y){ids.push(y.y.name);out.push(hex(y.y.color).toUpperCase())}else out.push(v)
  }
  return{n,c:out,own:ids}
 })
}
const knitSw=c=>{
 const o=[0,0,0,1,1,0,0,2,0];
 let v='';
 for(let y=0;y<9;y++)for(let x=0;x<15;x++)v+=`<path d="M${x*7-52} ${y*6-27}l3.5 5l3.5-5" stroke="${c[o[y]]}"/>`;
 return`<svg viewBox="-50 -25 100 50"><rect x="-50" y="-25" width="100" height="50" fill="${mix(c[0],'#3a1a28',.25)}"/><g fill="none" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">${v}</g></svg>`
};
const palHtml=(hx,act)=>`<div class="pal">${pals(hx).map(p=>`<button type="button" data-a="${act}" data-v="${p.c.join()}">${knitSw(p.c)}<b>${p.n}</b><small>${p.c.slice(1).map(colorName).join(', ')}</small>${p.own.length?`<em>${p.own.length} of my yarns</em>`:''}</button>`).join('')}</div>`;
const palBase=()=>{const y=Y(pv('yarn'));return y?hex(y.color):mixSel[0]};
function palShow(){const e=$('#rc');if(e){e.innerHTML=palHtml(palBase(),'palUse');paint(e)}}
function palSet(c,yid){
 const f=$('#sheet form');
 mixSel=c.map(v=>v.toUpperCase());
 f.color.value=mixSel[0].toLowerCase();
 $('#sheet').querySelectorAll('[data-n="yarn"] button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==(yid||'')));
 f.dataset.ym=yid?1:'';
 mixShow()
}
let plB='';
function palUI(){
 const s=$('#sheet').open?$('#sheet').scrollTop:0,y=Y(plB)||S.yarns.find(here)||S.yarns[0];
 plB=y.id;
 sheet(`<h2>Matching colors</h2><p class="pl">Which yarn will you use?</p>${pick('plb',plB,S.yarns.filter(here).map(y=>[y.id,`<svg class="yb0" viewBox="-15 -15 30 30">${ball(hex(y.color),13,[],{s:1})}</svg>${esc(y.name)}`]))}<p class="pl">Tap one you like to start a new project in these colors</p>${palHtml(hex(y.color),'palGo')}<p class="muted">These are colors that go well together on the color wheel. If you have similar yarn on your shelf, we show it in that color.</p>`);
 $('#sheet').scrollTop=s;
 dcSee()
}
Object.assign(WA,{
 left(id){const p=P(id),v=leftOf(p),f=fOf(v);lf={id,f,w:linkY(p)?Math.max(0,Math.round(v-f)):0,t:0};leftUI()},
 lfW(_,e,el){lf.w=Math.max(0,lf.w+ +el.dataset.v);lf.t=1;leftUI()},
 lfNew(id){const p=P(id),m=setLeft(p,1,true);save();close();render();toast(m||'Starting with a new ball')},
 lfSave(){
  const p=P(lf.id),q=+pv('lfq'),ch=q&&q!=rateOf(p);
  let m='';
  if(lf.t)m=setLeft(p,lf.w+lf.f);
  if(ch){p.bq=q;m=''}save();
  close();
  render();
  toast(m||'Adjusted')
 },
 pal(){palUI()},
 palUse(_,e,el){palSet(el.dataset.v.split(','),pv('yarn'))},
 palGo(_,e,el){const c=el.dataset.v.split(','),y=plB;editP();palSet(c,y)}
});
/* ---------- 뜨개 도구: 코 계산, 뜨개 말, 바늘 크기 ---------- */
let tlT='g',tlQ='';
const TERM=[
 ['Cast on','CO','cast on','Making the first stitches on your needle'],
 ['Bind off','BO','bind off (cast off)','Finishing the last stitches so they don\'t unravel'],
 ['Knit','K','knit','Yarn in back, insert front to back and pull through'],
 ['Purl','P','purl','Yarn in front, insert back to front and pull through'],
 ['Yarn over','YO','yarn over','Wrap the yarn once around the needle to add a stitch. Makes lace holes'],
 ['Knit two together','K2tog','knit 2 together','Knit two stitches at once. Leans right'],
 ['Slip, slip, knit','SSK, SKP','slip slip knit','A decrease that leans left'],
 ['Make one','M1, inc','make 1, increase','Lift the strand between stitches to add one stitch'],
 ['Decrease','dec','decrease','Join two stitches into one'],
 ['Slip a stitch','SL','slip','Move it to the right needle without knitting it'],
 ['Stockinette stitch','St st','stockinette stitch','Knit on the right side, purl on the wrong side'],
 ['Garter stitch','g st','garter stitch','Knit on both sides. Doesn\'t curl'],
 ['Ribbing','rib','ribbing','Alternate knit and purl. Nice and stretchy'],
 ['Knitting in the round','in the rnd','in the round','Join on a circular needle and go round and round'],
 ['Stitch marker','PM, SM','place, slip marker','Place or move a ring that marks your spot'],
 ['Right side, wrong side','RS, WS','right side, wrong side','The side that shows and the side inside'],
 ['Chain stitch','ch','chain','Where crochet begins. Hook the yarn and pull through'],
 ['Slip stitch','sl st','slip stitch','For joining without adding height'],
 ['Single crochet','sc (UK dc)','single crochet','The tightest crochet stitch'],
 ['Half double crochet','hdc (UK htr)','half double crochet','Between single and double crochet in height'],
 ['Double crochet','dc (UK tr)','double crochet','Yarn over once, then pull through in two steps'],
 ['Treble crochet','tr (UK dtr)','treble crochet','Yarn over twice, then pull through in three steps'],
 ['Magic ring','MR','magic ring','An adjustable loop for starting in the round'],
 ['Repeat','rep, * *','repeat','Repeat what\'s between the asterisks']
];
const NDL=[['2','','0','2/0'],['2.3','','','3/0'],['2.5','','','4/0'],['2.75','','2',''],['3','3','','5/0'],['3.3','4','3',''],['3.5','','4','6/0'],['3.75','~5','5',''],['4','~6','6','7/0'],['4.5','8','7','7.5/0'],['5','~10','8','8/0'],['5.5','~11','9','9/0'],['6','13','10','10/0'],['6.5','~15','10.5',''],['7','Jumbo 7mm','',''],['8','Jumbo 8mm','11',''],['10','Jumbo 10mm','15','']];
const ggv=()=>S.opt.gg||(S.opt.gg={s:22,r:30,w:20,l:150,m:0}),
ggSt=(k,n,u,d)=>`<div class="ms"><label for="gg_${k}">${n}</label><button type="button" data-a="ggS" data-id="${k},-${d}" aria-label="${n}, minus ${d}">−</button><span><input id="gg_${k}" data-gg="${k}" type="number" inputmode="decimal" min="0" max="999" step="any" value="${ggv()[k]||''}" placeholder="0"><i>${u}</i></span><button type="button" data-a="ggS" data-id="${k},${d}" aria-label="${n}, plus ${d}">+</button></div>`;
function toolSheet(){
 const tb=[['g','Stitch math'],['t','Glossary'],['n','Needle sizes'],['c','Crochet hook']];
 smk('tl',toolSheet),sheet(`<h2>Knitting tools</h2><div class="ezt" role="tablist">${tb.map(([k,n])=>`<button type="button" role="tab" data-a="tlTab" data-id="${k}" aria-selected="${k==tlT}">${n}</button>`).join('')}</div>${tlT=='g'?`<div class="grp"><div class="gr ggh"><canvas id="ggs" role="img" aria-label="Drawing of a 10cm swatch"></canvas><span><b>My 10cm swatch</b><small>Lay a ruler on your swatch and count the stitches across 10cm and the rows up 10cm.</small></span></div>${ggSt('s',' sts',' sts',1)}${ggSt('r',' rows',' rows',1)}</div><h3>I want to knit this much</h3><div class="grp">${ggSt('w','Width','cm',1)}${ggSt('l','Length','cm',5)}${ggSt('m','Repeat',' sts',1)}</div><div class="ggf"><div id="ggo" class="ggo"></div></div>`:tlT=='t'?`<label class="srch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.500 15.500L21 21"/></svg><input data-tq value="${esc(tlQ)}" placeholder="knit, k2tog, decrease" aria-label="Search knitting terms" autocomplete="off"></label><div id="tml" class="grp"></div>`:tlT=='c'?crTab():`<p class="muted sbt">It's easy to choose by the number on the yarn label.</p>${nrTb(2)}<p class="muted sbt">The same mm means the same thickness. Size numbers vary a little by country and brand, so matching by mm is most accurate.</p><div class="grp"><table class="ndl"><thead><tr><th>mm</th><th>Needles<small>Japan size</small></th><th>Needles<small>US size</small></th><th>Crochet hook<small>Japan size</small></th></tr></thead><tbody>${NDL.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c||'<span class="na">None</span>'}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`}`);
 tlT=='g'?ggOut():tlT=='t'&&tmOut()
}
// 센 코와 단을 그대로 그린 10cm 편물
function ggDraw(){
 const c=$('#ggs');
 if(!c)return;
 const g=ggv(),
 W=c.clientWidth||112,
 d=dpr(),
 n=Math.max(2,Math.min(60,Math.round(g.s)||2)),
 m=Math.max(2,Math.min(80,Math.round(g.r)||2)),
 x=c.getContext('2d');
 c.width=c.height=W*d;
 x.scale(d,d);
 const q=W-2,w=q/n,h=q/m,p=cur();
 x.beginPath();
 x.roundRect(1,1,q,q,14);
 x.clip();
 x.fillStyle='#A9506A';
 x.fillRect(0,0,W,W);
 x.lineCap='round';
 x.strokeStyle='#F0A9B8';
 x.lineWidth=Math.max(.8,Math.min(w*.36,h*.62));
 x.beginPath();
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=1+i*w,b=1+j*h;x.moveTo(a+w*.2,b+h*.02);x.lineTo(a+w*.5,b+h*.86);x.lineTo(a+w*.8,b+h*.02)}
 x.stroke()
}
function ggOut(){
 ggDraw();
 const g=ggv(),e=$('#ggo');
 if(!e)return;
 let c=Math.round(g.s*g.w/10);
 const r=Math.round(g.r*g.l/10),p=cur(),c0=c;
 const m=Math.round(g.m);
 if(m>1&&c)c=Math.max(1,Math.round(c/m))*m;
 e.innerHTML=c>0&&r>0&&isFinite(c+r)?`<div><small>Cast on</small><b>${c}<i> sts</i></b></div><div><small>Rows to knit</small><b>${r}<i> rows</i></b></div>${c!=c0?`<p>Changed ${c0} stitches to ${c} to fit the ${m}-stitch repeat. The width will be ${Math.round(c/g.s*100)/10}cm.</p>`:''}${p&&p.status!='done'&&U(p)==' rows'?`<button type="button" class="btn ggb" data-a="ggGoal" data-id="${r}">Set ${esc(p.name)} goal to ${r} row${(r)==1?'':'s'}</button>`:''}`:'<p>Fill in stitches, rows, width, and length, and we\'ll do the math right away.</p>'
}
function tmOut(){
 const e=$('#tml');
 if(!e)return;
 const q=tlQ.trim().toLowerCase().replace(/[\s\u200b]/g,''),l=TERM.filter(t=>!q||t.join('').toLowerCase().replace(/[\s\u200b]/g,'').includes(q));
 e.innerHTML=l.map(t=>`<div class="tmr"><b>${t[0]}</b><em>${t[1]}</em><small>${t[3]}<br>${t[2]}</small></div>`).join('')||'<p class="muted">No terms found. Try a different word.</p>'
}
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.dataset?.gg){S.opt.gg[t.dataset.gg]=Math.max(0,Math.min(999,+t.value||0));ggOut()}else if(t.dataset?.tq!=null){tlQ=t.value;tmOut()}
});
document.addEventListener('change',e=>{if(e.target.dataset?.gg)save()});
Object.assign(WA,{
 ggS(v){
  const[k,d]=v.split(','),g=ggv();
  g[k]=Math.max(0,Math.min(999,Math.round(((+g[k]||0)+ +d)*10)/10));
  $('#gg_'+k).value=g[k]||'';
  hap('tick');
  save();
  ggOut()
 },
 tools(){toolSheet()},
 tlTab(k){tlT=k;toolSheet()},
 ggGoal(r){const p=cur();if(!p)return;p.goal=+r;save();close();render();hap('ok');toast(`Goal set to ${r} row${(r)==1?'':'s'}`)}
});
