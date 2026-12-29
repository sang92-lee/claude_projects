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
 if(c<3.2)return L>93?'하양':L>84?'아이보리':L>62?'연회색':L>32?'회색':'검정';
 if(L<23&&c<13)return h>20&&h<90&&c>5?'진갈색':'검정';
 if(c<15&&L>60){
  if(h>62&&h<125)return L>80?'크림':'베이지';
  if(h<20||h>=342)return'연분홍';
  if(h<=62)return L>80?'살구빛 크림':'베이지';
  if(h>=290)return'연보라';
  if(h>=215)return'연하늘';
  if(h>=150)return'민트';
  return'연두'
 }
 if(c<15)return h>20&&h<100?(L<34?'진갈색':'갈색'):h>=100&&h<200?(L<36?'진초록':'카키'):h>=200&&h<290?'먹색 파랑':h>=290&&h<345?'흐린 보라':'흐린 분홍';
 if(h>25&&h<92&&L<62&&c<48&&(L<48||c<34))return L<34?'진갈색':'갈색';
 if(c<26&&L>76&&h>72&&h<118)return'연노랑';
 if(c<30&&L>60&&h>45&&h<92)return'베이지';
 const p=L>74,
 d=L<36,
 b=h<14||h>=350?(L<34?'와인':L<50&&c>40?'빨강':L<50?'자주':'분홍'):h<46?(L<34?'와인':L>66?'살구':h>38&&L>52?'주황':'빨강'):h<68?(L>76?'살구':'주황'):h<100?(L<72?'겨자':'노랑'):h<118?(L<60?'올리브':'연두'):h<136&&L>58?'연두':h<172?(p?'연초록':d?'진초록':'초록'):h<215?(p?'민트':'청록'):h<268?(L>64?'하늘':d?'남색':'파랑'):h<294?(p?'연하늘':L<28?'남색':L>58&&c<34?'연보라':'파랑'):h<328?(p||L>66&&c<30?'연보라':d?'진보라':'보라'):p?'연분홍':L>58?'분홍':'자주';
 return b
}
// 섞인 색과 재질까지 적은 이름
const yarnNm=(c,mix=[],fz)=>{const a=colorName(c),b=[...new Set(mix.map(colorName))].filter(n=>n!=a);return(b.length?`${a}에 ${b.join(', ')} 섞인`:a)+(fz?' 복슬실':' 실')};
const yarnTxt=y=>[
 qtyK(y)?(+y.qty>.004?qn(+y.qty)+' 있어요':'다 썼어요'):'',
 [y.color,...(y.mix||[])].map(hex).map(colorName).filter((v,i,a)=>a.indexOf(v)==i).join(', '),
 y.fz==null?'':y.fz?'복슬복슬':'매끈',
 y.loc
].filter(Boolean).join(', '),
qtyK=y=>y.qty!==''&&y.qty!=null;
