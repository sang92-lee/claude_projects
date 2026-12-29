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
 const g=x.createRadialGradient(88,78,20,120,120,112);
 g.addColorStop(0,'#ffffff30');
 g.addColorStop(.5,'#ffffff00');
 g.addColorStop(.8,'#30182400');
 g.addColorStop(1,'#30182470');
 x.fillStyle=g;
 x.fillRect(0,0,N,N);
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
 const z=p.getContext('2d',{willReadFrequently:true}),b=hex(y.color),ln=mix(b,'#3a1a28',.66);
 z.imageSmoothingQuality='high';
 if(y.cut)z.drawImage(img,0,0,N,N);
 else{z.beginPath();z.arc(120,120,98,0,7);z.clip();const s=img.width/2*.9*120/98;z.drawImage(img,img.width/2-s,img.height/2-s,s*2,s*2,0,0,N,N)}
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
 for(let i=0;i<24;i++){const a=i/24*6.283;x.drawImage(sil,Math.cos(a)*5.5,Math.sin(a)*5.5)}
 x.drawImage(p,0,0);
 x.globalCompositeOperation='source-atop';
 const g=x.createRadialGradient(86,74,14,120,120,124);
 g.addColorStop(0,'#ffffff30');
 g.addColorStop(.45,'#ffffff00');
 g.addColorStop(.75,'#30182400');
 g.addColorStop(1,'#30182455');
 x.fillStyle=g;
 x.fillRect(0,0,N,N);
 x.globalCompositeOperation='source-over';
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
