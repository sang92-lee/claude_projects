/* ---------- 집중: 뜨는 동안은 나 한 명만 크게 ---------- */
// 커피잔과 탁자도 꼬물이와 같은 크레용으로: 모양은 한 번만 만들고, 그릴 때는 옮기고 돌리기만 한다
const cupA=(()=>{let v;return()=>v||(v=(()=>{
 const r=rnd(23),F=(p,c,dx=0,dy=0)=>[new Path2D(crD(crA(p,r,.13,1.3).map(q=>[q[0]+dx,q[1]+dy]),1)),c,0],I=(p,z,w,c=CRI,a=.16)=>crCv(p,z,w,c,r,a,1.2),
 B=[[-9,-7],[-9,-7],[9,-7],[9,-7],[8.5,-1],[8,4.5],[6,8.6],[2,9],[-2,9],[-6,8.600],[-8,4.5],[-8.5,-1]],H=[[8.5,-4],[13.4,-5.6],[14.2,.6],[11,3.4],[7.5,2.8]],
 T=crRing(0,0,25,6.4,20),U=crRing(0,3.2,25,6.4,20),D=crRing(0,-.5,15,3.6,16),h=crHatD(T,r,.8,7);
 return{
  cup:[...I(H,false,4.9),...I(H,false,1.7,'#FFF6E6',.05),F(B,'#FFF6E6',.9,.5),...I(B,true,2),F(crRing(0,-7,9,2.6),'#7A4A30'),...I(crRing(0,-7,9,2.6),true,1.8),F(crRing(-1,-7,4.4,1),'#C99A72'),F([[0,4.5],[0,4.5],[-4.6,.6],[-3.4,-2.6],[0,-1.3],[0,-1.3],[3.4,-2.6],[4.6,.6]],'#F28FA3')],
  tab:[...[-1,1].flatMap(u=>[...I([[u*14,3],[u*16,15],[u*18,27]],false,7.2),...I([[u*14,3],[u*16.2,15],[u*18,26.6]],false,3.4,'#C98F5E',.15)]),F(U,'#A9713A'),...I(U,true,2.5),F(T,'#E3AE78',.9,.5),[new Path2D(h[0]),'#F6D3A8',.5],[new Path2D(h[1]),'#F6D3A8',.9],...I(T,true,2.5),F(D,'#FFF6E6'),...I(D,true,1.8)]
 }})())})(),
// 실뭉치. y 실, a b c 감긴 줄
ballA=(()=>{let v;return()=>v||(v=(()=>{
 const r=rnd(31),C=crRing(0,0,18.6,18.6,16),A=crA(C,r,.3,1.8),h=crHatD(A,r,.8,9),L=o=>[[-14.5,o+6.5],[-6,o-2.5],[4,o-5],[15,o-3]];
 return{f:[[new Path2D(crD(A.map(q=>[q[0]+1.3,q[1]+.9]),1)),'y',0],[new Path2D(h[0]),'h',.6],[new Path2D(h[1]),'h',1]],
  l:w=>[-9,-2,5].flatMap((o,i)=>crCv(L(o),false,w,'abc'[i],rnd(40+i),.3)),e:crCv(C,true,2.7,CRI,r,.35,1.6)}
})())})(),
// 바늘처럼 움직이는 것: 떨림을 표에서 꺼내 쓰므로 움직여도 깜빡이지 않는다
crT=(r=>Array.from({length:128},()=>r()*2-1))(rnd(77)),
crMv=(x,A,B,c,w,a,s)=>{const n=7,dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1;x.strokeStyle=c;for(const[g,o]of[[w*.86,0],[w*.62,9]]){x.lineWidth=g;x.beginPath();for(let i=0;i<=n;i++){const v=i&&i<n?crT[(s+o+i)&127]*a:0,q=i/n,X=A[0]+dx*q-dy/l*v,Y=A[1]+dy*q+dx/l*v;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}},
crKd=c=>mix(c,CRI,.88);
const solo=()=>S.opt.solo!==false;
const soloZ=()=>Math.max(.8,Math.min(1.72,(G.E-96)/170));
// 방 안에서 실은 벽 빛을 조금 머금은 색으로
const roomY=c=>mix(c,skyHour()==22?'#5A5068':'#F1E4D8',.07);
function drawSolo(x,k,t,art,on,nap='',tk=t){
 const E=G.E,z=soloZ(),cx=196,y=roomY(pcol(cur())),dkc=mix(y,'#3a1a28',.5),li=mix(y,'#ffffff',.35),hy=E-6-31*z;
 // 양옆으로 퍼지는 집중 물결
 x.lineCap=x.lineJoin='round';
 const fm=on?running()/60:0,fs=fStage(fm),fb=on&&fm>=30&&fm%30<.14?1.6:1;
 if(on)for(const u of[-1,1]){
  x.beginPath();
  const x0=cx+u*50*z,L=cx-50*z-6;
  for(let i=0;i<=40;i++){
   const q=i/40,am=(5+15*Math.abs(Math.sin(q*5+u+t*.7)))*Math.min(1,z*.75)*(1-q*.25)*fb,X=x0+u*q*L,Y=E-74*z+Math.sin(q*24-t*6)*am;
   i?x.lineTo(X*k,Y*k):x.moveTo(X*k,Y*k)
  }
  x.strokeStyle=FCOL[fs];
  x.lineWidth=4*k;
  x.stroke();
  if(fs)fBits(x,k,t,fs,u,x0,L,E-74*z)
 }
 NAP.n=nap=='zz'||nap=='sl';
 cupSide(x,k,t,tk,on,nap);
 const fr=napFr(nap,t,0,(t*.23)%1<.035?2:tk&&kUp(tk,on).e>.5?2:tk&&kLay(tk,on).e>.5?(q=>q.k=='cup'?cupPh(q.u).sip>.4?2:0:q.k=='lay'&&layPh(q.u).sh>.5?0:2)(kLay(tk,on)):tk&&stitch(tk,on).u<.55?1:0),
 bw=art.width/3;
 x.save();
 x.translate(cx*k,(E-6)*k);
 napPose(x,nap,t,0);
 if(nap!='zz'){const b=kBody(tk,on);x.rotate(b[0]);x.scale(b[1],b[2])}
 x.scale(1,1+(t?Math.sin(t*(on?2.2:1.5))*(on?.008:.012):0));
 x.drawImage(art,bw*fr,0,bw,art.height,BOX[0]*z*k,BOX[1]*z*k,BOX[2]*z*k,BOX[3]*z*k);
 x.restore();
 if(!nap&&tk){
  const q=kLay(tk,on),s=q.k=='str',v=s?(q.u-.16)/.46:q.k=='cup'?(q.u-.31)/.27:0;
  if(v>0&&v<1&&q.e)napTx(x,s?'쭉쭉':'호로록',(cx+(49+v*6)*z)*k,(E-6-(62+v*16)*z)*k,13*z*k,Math.min(v*5,(1-v)*2.5))
 }
 if(nap)napFx(x,nap,(cx+20*z)*k,(E-6-112*z)*k,t,0,1.5*z*k);
 if(!nap&&tk){const q=kUp(tk,on);if(q.e>.6)napTx(x,'짠',(cx+52*z)*k,(E-6-(66+q.u*10)*z)*k,13*z*k,Math.min(1,(q.e-.6)*4))}
 if(!on)return;
 // 글자는 조금씩 떨린다
 const j=t?Math.floor(t*3)%3-1:0;
 x.save();
 x.translate(cx*k,Math.max(70,E-6-146*z-26)*k);
 x.rotate(j*.018);
 x.font=`${31*k}px Jua,sans-serif`;
 x.textAlign='center';
 x.textBaseline='middle';
 x.lineWidth=9*k;
 x.strokeStyle='#FFFDF8';
 x.strokeText('집 중',0,0);
 x.fillStyle='#5A3650';
 x.fillText('집 중',0,0);
 x.restore();
 // 30분마다 실뭉치가 하나씩 모인다. 앉은 시간을 숫자 없이도 알 수 있게
 const nb0=Math.floor(fm/30),nb=Math.min(8,nb0);
 const gy=nb?17:0;
 if(nb){
  const s=fb>1?1.12+.1*Math.sin(t*7):1;
  x.save();
  x.translate(cx*k,(Math.max(70,E-6-146*z-26)+27)*k);
  x.scale(s,s);
  x.font=`${15*k}px Jua,sans-serif`;
  x.textAlign='center';
  x.textBaseline='middle';
  x.lineWidth=5*k;
  x.strokeStyle='#FFFDF8';
  x.strokeText(nb0*30+'분째',0,0);
  x.fillStyle='#C24D6B';
  x.fillText(nb0*30+'분째',0,0);
  x.restore()
 }
 for(let i=0;i<nb;i++){
  const X=cx+(i-(nb-1)/2)*15,Y=Math.max(70,E-6-146*z-26)+27+gy+(i==nb-1&&fb>1?-Math.abs(Math.sin(t*6))*7:0);
  x.beginPath();
  x.arc(X*k,Y*k,5.6*k,0,7);
  x.fillStyle=y;
  x.fill();
  x.lineWidth=1.6*k;
  x.strokeStyle='#FFFDF8';
  x.stroke();
  x.beginPath();
  x.moveTo((X-3.4)*k,(Y+1)*k);
  x.quadraticCurveTo(X*k,(Y-3.5)*k,(X+3.6)*k,(Y-1)*k);
  x.lineWidth=1.2*k;
  x.strokeStyle=li;
  x.stroke()
 }
 x.textAlign='start'
}
// 집중 물결: 처음엔 노랑, 30분 별, 1시간 하트, 1시간 30분 꽃, 2시간 눈송이. 그다음부터는 돌아가며
const FCOL=['#F7CE72','#A9C8E8','#F2A3B0','#B9D48F','#D3BDEB'],fStage=m=>m<30?0:1+(Math.floor(m/30)-1)%4;
function fBits(x,k,t,s,u,x0,L,Y0){
 for(let i=0;i<4;i++){
  const q=(i+.5)/4+Math.sin(t*.5+i*2)*.03,X=x0+u*q*L,Y=Y0+(i%2?27:-29)+Math.sin(t*1.4+i*1.7)*5,r=6.2+Math.sin(t*2+i)*.7;
  x.save();
  x.translate(X*k,Y*k);
  x.rotate(Math.sin(t*.8+i)*.35);
  x.scale(k*r/6,k*r/6);
  x.fillStyle=s==4?'#F6F1FF':FCOL[s];
  x.strokeStyle='#4B2E4255';
  x.lineWidth=1.1;
  x.beginPath();
  if(s==1)for(let j=0;j<10;j++){const a=j/10*6.283-1.571,d=j%2?3.2:7;j?x.lineTo(Math.cos(a)*d,Math.sin(a)*d):x.moveTo(Math.cos(a)*d,Math.sin(a)*d)}else if(s==2){x.moveTo(0,6);x.bezierCurveTo(-11,-1,-5,-9,0,-3.500);x.bezierCurveTo(5,-9,11,-1,0,6)}else if(s==3)for(let j=0;j<5;j++){const a=j/5*6.283;x.moveTo(Math.cos(a)*4+3.2,Math.sin(a)*4);x.arc(Math.cos(a)*4,Math.sin(a)*4,3.2,0,7)}else{
   for(let j=0;j<3;j++){const a=j/3*3.1416;x.moveTo(Math.cos(a)*7,Math.sin(a)*7);x.lineTo(-Math.cos(a)*7,-Math.sin(a)*7)}
   x.strokeStyle='#F6F1FF';
   x.lineWidth=2;
   x.lineCap='round'
  }
  x.closePath();
  if(s!=4)x.fill();
  x.stroke();
  if(s==3){x.beginPath();x.arc(0,0,2.5,0,7);x.fillStyle='#F7CE72';x.fill()}
  x.restore()
 }
}
// 손에서 나와 왼쪽 아래로 길게 흘러내리는 편물, 오른쪽 실뭉치
let BALL={x:313};
// 손에서 자라는 작품: 가방은 가방, 모자는 모자 모양으로. 지금 뜬 높이가 바늘에 걸리고 아래로 이어진다
let HAND=null;
const hOf=document.createElement('canvas');
function handDraw(x,k,t,z,cx,hy,E,f,flow,sw,y,hk){
 const r=HAND,F=Math.max(.17,f),lv=Math.round(r.bot+1-(r.bot+1-r.top)*F),sh=WQ-lv,S=Math.min(84*z,(E+63-(E-6-33*z))/.93),q=S/WQ,h=hOf;
 h.width=WQ;
 h.height=sh+6;
 const g=h.getContext('2d');
 g.drawImage(r.full,0,lv,WQ,sh,0,0,WQ,sh);
 g.globalCompositeOperation='source-atop';
 const RH=26;
 for(let i=-1;i<sh/RH+1;i++){
  const Y=(i+flow%1)*RH,o=(((i-Math.floor(flow))%2)+2)%2;
  g.fillStyle=o?'#ffffff22':'#3a1a2814';
  if(hk){g.beginPath();for(let X=-20+o*20;X<WQ+20;X+=40){g.moveTo(X,Y);g.quadraticCurveTo(X+20,Y+RH*1.5,X+40,Y)}g.fill()}else{
   g.beginPath();
   for(let X=0;X<WQ;X+=24){g.moveTo(X,Y);g.lineTo(X+12,Y+9);g.lineTo(X+24,Y);g.lineTo(X+24,Y+8);g.lineTo(X+12,Y+18);g.lineTo(X,Y+8)}
   g.fill()
  }
 }
 {const s=g.createLinearGradient(0,0,0,40);s.addColorStop(0,'#3a1a2840');s.addColorStop(1,'#3a1a2800');g.fillStyle=s;g.fillRect(0,0,WQ,40)}
 g.globalCompositeOperation='source-over';
 if(r.z&&lv<r.fy*WQ-26)g.drawImage(f>=1?r.o:r.z,0,lv,WQ,sh,0,0,WQ,sh);
 const e=r.ext[Math.min(r.bot,Math.max(lv,r.top))]||[120,240],mid=(e[0]+e[1])/2;
 x.save();
 x.translate(cx*k,(hy-1*z)*k);
 x.rotate(sw*.016);
 x.scale(1,1+Math.sin(t*2.1)*.006);
 if(!r.ik){
  const i=r.ik=document.createElement('canvas'),w=i.getContext('2d');
  i.width=i.height=WQ;
  for(let j=0;j<20;j++){const a=j/20*6.283,o=5.2+crT[j]*1.1;w.drawImage(r.full,Math.cos(a)*o,Math.sin(a)*o)}
  w.globalCompositeOperation='source-in';
  w.fillStyle=CRI;
  w.fillRect(0,0,WQ,WQ)
 }
 x.drawImage(r.ik,0,lv,WQ,sh,-mid*q*k,0,S*k,sh*q*k);
 x.drawImage(h,-mid*q*k,0,S*k,(sh+6)*q*k);
 x.restore();
 // 바늘 폭까지 코가 걸린 윗단
 const w=Math.max(17*z,Math.min(30*z,(e[1]-e[0])*q/2));
 x.lineCap='round';
 x.beginPath();
 x.moveTo((cx-w)*k,hy*k);
 x.lineTo((cx+w)*k,hy*k);
 x.lineWidth=6.6*z*k;
 x.strokeStyle=crKd(y);
 x.stroke();
 x.lineWidth=3.6*z*k;
 x.strokeStyle=y;
 x.stroke()
}
// 흘러내리는 목도리에도 눈과 입이 있다. 천을 따라 살짝 기울고 가끔 깜빡인다
function clothFace(x,k,t,[X,Y,nx,ny],w,on){
 let a=Math.atan2(nx,-ny);
 if(a>1.5708)a-=3.1416;
 if(a<-1.5708)a+=3.1416;
 const s=w/19*k,bl=t&&t%4.7<.16;
 x.save();
 x.translate(X*k,Y*k);
 x.rotate(a*Math.cos(a)**2);
 x.scale(s,s);
 x.lineCap='round';
 x.fillStyle='#F2A0AE';
 x.globalAlpha=.8;
 x.strokeStyle='#FF93A4';
 x.lineWidth=1.5;
 x.lineJoin='round';
 for(const u of[-1,1]){x.beginPath();[-3.6,-2,-.8,.7,2,3.5].forEach((v,i)=>x.lineTo(u*13.5+v,3.6+(i%2?-1.9:1.7)));x.stroke()}
 x.globalAlpha=1;
 for(const[c,g]of[['#FFFBF4',2.6],['#3B2A36',0]]){
  x.fillStyle=x.strokeStyle=c;
  for(const u of[-1,1]){
   x.beginPath();
   if(on&&t){x.lineWidth=1.6+g;x.moveTo(u*7.5-2.4,-.8);x.quadraticCurveTo(u*7.5,1.6,u*7.5+2.4,-.8);x.stroke()}else if(bl){x.lineWidth=1.8+g;x.moveTo(u*7.5-2,0);x.lineTo(u*7.5+2,0);x.stroke()}else{x.arc(u*7.5,-.4,2.1+g/2,0,7);x.fill()}
  }
  x.lineWidth=1.7+g;
  x.beginPath();
  x.moveTo(-3,3);
  x.quadraticCurveTo(-1.5,5.4,0,3.2);
  x.quadraticCurveTo(1.5,5.4,3,3);
  x.stroke()
 }
 x.restore()
}
function drawKnit(x,k,t,paw,on){
 const pj=cur(),
 mx=mixOf(pj).map(roomY),
 fz=fzOf(pj),
 E=G.E,
 z=soloZ(),
 cx=196,
 y=roomY(pcol(cur())),
 dkc=mix(y,'#3a2a38',.34),
 li=mix(y,'#ffffff',.22),
 LY=kLay(t,on),
 UP=kUp(t,on),
 hy0=E-6-33*z,
 hy=hy0+LY.e*13*z-UP.e*15*z,
 W=15.5*z,
 fl=pj?.16+.84*prog(pj):.3,
 NR=Math.round(9+21*fl),
 hk=/코바늘|crochet|かぎ針/i.test(pj?.needle||''),
 flow=t?hookFlow(t,on):0,
 sw=(t?Math.sin(t*(on?1.5:.9)):0)+UP.s*4,
 P=[[cx,hy],[cx+1+sw*.8,hy+30*z],[cx-6-20*fl+sw*2.4,E+31],[cx-2-166*fl+sw*3.2,E+31+Math.cos(t*.9||0)*1.2]],
 bz=q=>{
  const u=1-q,
  f=i=>u*u*u*P[0][i]+3*u*u*q*P[1][i]+3*u*q*q*P[2][i]+q*q*q*P[3][i],
  d=i=>3*u*u*(P[1][i]-P[0][i])+6*u*q*(P[2][i]-P[1][i])+3*q*q*(P[3][i]-P[2][i]),
  l=Math.hypot(d(0),d(1))||1;
  return[f(0),f(1),-d(1)/l,d(0)/l]
 };
 // 실
 const bx=cx+118*Math.min(1,z*.6+.25),bs=pj?ballS(fOf(leftOf(pj))):1,by=E+10+17*(1-bs),roll=(t?Math.sin(t*1.1)*.25:0)-UP.e*.9;
 x.beginPath();
 {
  const p=[[cx+12*z,hy],[cx+40*z,E+6-UP.e*13],[bx-46,E+34],[bx,by+15]];
  for(let i=0;i<=26;i++){const q=i/26,u=1-q,f=j=>u*u*u*p[0][j]+3*u*u*q*p[1][j]+3*u*q*q*p[2][j]+q*q*q*p[3][j],a=i&&i<26?.32:0;x.lineTo((f(0)+crT[i]*a)*k,(f(1)+crT[i+40]*a)*k)}
 }
 x.strokeStyle=CRI;
 x.lineWidth=5.9*k;
 x.stroke();
 x.strokeStyle=y;
 x.lineWidth=2.7*k;
 x.stroke();
 BALL={x:bx};
 x.save();
 x.translate(bx*k,by*k);
 x.rotate(roll);
 x.scale(bs,bs);
 const yy=Y(pj?.yarn),yp=yy&&!pj.shot&&yim(yy);
 if(yp)x.drawImage(yp,-22*k,-22*k,44*k,44*k);
 else{
  const B=ballA(),M=i=>mx.length?mx[i%mx.length]:mix(y,CRI,.3),C={y,h:crLt(y),a:M(0),b:M(1),c:M(2)};
  x.scale(k,k);
  crPut(x,B.f,C);
  crPut(x,B[mx.length?'m':'n']||=B.l(mx.length?3.8:2),C);
  crPut(x,B.e)
 }
 x.restore();
 if(HAND&&pj)handDraw(x,k,t,z,cx,hy,E,prog(pj),flow,sw,y,hk);
 else{
  // 편물
  const a=[],b=[];
  for(let i=0;i<=46;i++){const q=i/46,[X,Y,nx,ny]=bz(q),w=(W+q*7)*(1+.045*Math.sin((q*NR-flow)*Math.PI*(hk?1:.5)));const e=w+crT[i]*.55*z,f=w+crT[i+60]*.55*z;a.push([X+nx*e,Y+ny*e]);b.push([X-nx*f,Y-ny*f])}
  x.beginPath();
  const FP=new Path2D();
  a.concat(b.reverse()).forEach((p,i)=>i?FP.lineTo(p[0]*k,p[1]*k):FP.moveTo(p[0]*k,p[1]*k));
  FP.closePath();
  x.fillStyle=fz?y:mix(y,'#3a2a38',.13);
  x.fill(FP);
  if(fz){x.lineWidth=2.2*k;x.strokeStyle=mix(y,'#3a1a28',.25);x.stroke(FP)}
  if(mx.length&&fz){
   const R=rnd(5);
   for(let i=0;i<230;i++){
    const q=.03+R()*.97,e=R()*1.7-.85,[X,Y,nx,ny]=bz(q),w=W+q*7,px=X+nx*w*e,py=Y+ny*w*e;
    x.strokeStyle=mx[i%3==0?mx.length-1:0];
    x.lineWidth=(3.4+R()*2)*k;
    x.beginPath();
    x.moveTo((px-3.4*nx)*k,(py-3.4*ny)*k);
    x.lineTo((px+3.4*nx)*k,(py+3.4*ny)*k);
    x.stroke()
   }
  }
  if(fz){
   const R=rnd(8),C=[li,...mx,y];
   x.lineWidth=1.1*k;
   for(let i=0;i<260;i++){
    const q=.02+R()*.98,
    s=R()<.6?(R()<.5?-1:1):R()*2-1,
    [X,Y,nx,ny]=bz(q),
    w=(W+q*7)*(Math.abs(s)==1?.96:1),
    px=X+nx*w*s,
    py=Y+ny*w*s,
    L=(6+R()*9),
    sg=s<0?-1:1,
    an=(R()-.5)*1.6+(t?Math.sin(t*1.3+i)*.08:0),
    dx=(nx*Math.cos(an)-ny*Math.sin(an))*sg*L,
    dy=(nx*Math.sin(an)+ny*Math.cos(an))*sg*L;
    x.strokeStyle=C[i%C.length];
    x.beginPath();
    x.moveTo(px*k,py*k);
    x.quadraticCurveTo((px+dx*.6+R()*4-2)*k,(py+dy*.6+R()*4-2)*k,(px+dx)*k,(py+dy)*k);
    x.stroke()
   }
   x.lineWidth=1.1*k;
   for(let i=0;i<46;i++){
    const h=i/46*6.283,L=(20+R()*9)*bs;
    x.strokeStyle=C[i%C.length];
    x.beginPath();
    x.moveTo((bx+Math.cos(h)*17*bs)*k,(by+Math.sin(h)*17*bs)*k);
    x.lineTo((bx+Math.cos(h+.2)*L)*k,(by+Math.sin(h+.2)*L)*k);
    x.stroke()
   }
  }
  if(!fz){
   // 코 하나는 잎사귀 두 장. 뜨는 만큼 천천히 흘러내린다
   const NC=6,vp=flow%1,base=Math.floor(flow),A=[mix(y,'#ffffff',.07),y,mix(y,'#3a2a38',.06)];
   x.save();
   x.clip(FP);
   x.lineCap='round';
   for(let i=-1;i<NR;i++){
    const q=(i+vp)/NR;
    if(q<.015)continue;
    const[X,Y,nx,ny]=bz(Math.min(1,q)),w=W+q*7,tx=-ny,ty=nx,sx=tx*0+(-ny),L=(5.600+q*2.600);
    // 코바늘은 부채꼴 코가 한 줄씩 엇갈린다. 한 코를 빼낼 때마다 한 줄이 스르륵 내려온다
    if(hk){
     const id=((i-base)%2+2)%2,N=5,at2=(e,d)=>[(X+nx*w*e+ny*d)*k,(Y+ny*w*e-nx*d)*k];
     for(const[c,lw,o]of[[mix(y,'#3a2a38',.24),3.1,1.3],[mx.length&&id?mx[(Math.abs(i-base)>>1)%mx.length]:id?A[0]:mix(y,'#ffffff',.17),2.5,0]]){
      x.strokeStyle=c;
      x.lineWidth=lw*w/18*k;
      x.beginPath();
      for(let j=-1;j<=N;j++){
       const m=(j+.5+id*.5)/N*2-1,h=1/N*.86,a=at2(m-h,L*.42-o),b=at2(m,-L*.95-o),d=at2(m+h,L*.42-o);
       x.moveTo(...a);
       x.quadraticCurveTo(...b,...d);
       x.moveTo(...at2(m,L*.5-o));
       x.lineTo(...at2(m,-L*.2-o))
      }
      x.stroke()
     }
     continue
    }
    for(let j=0;j<NC;j++){
     const e=(j+.5)/NC*2-1,hw=w/NC*.8,cX=X+nx*w*e,cY=Y+ny*w*e,sd=Math.abs((((i-base)*7+j*13)%97+97)%97);
     x.strokeStyle=mx.length&&sd%3==0?mx[sd%mx.length]:j==0||j==NC-1?A[2]:A[sd%5==0?0:1];
     x.lineWidth=w/NC*.76*k;
     x.beginPath();
     for(const u of[-1,1]){x.moveTo((cX+nx*hw*.62*u+ny*L*.62)*k,(cY+ny*hw*.62*u-nx*L*.62)*k);x.lineTo((cX+nx*hw*.16*u-ny*L*.5)*k,(cY+ny*hw*.16*u+nx*L*.5)*k)}
     x.stroke()
    }
   }
   x.restore();
   // 테두리: 천을 따라 움직이는 크레용 선. 굵은 데와 가는 데가 있다
   x.strokeStyle=CRI;
   x.lineWidth=2.1*z*k;
   x.stroke(FP);
   const n=a.length;
   for(const[s,g]of[[0,3],[1,2.6]]){
    x.lineWidth=g*z*k;
    x.beginPath();
    for(let i=0;i<n;i++)if(crT[(i*3+s*50)&127]>-.1){const p=a[i],u=a[(i+1)%n],o=crT[(i+s*31)&127]*.3*z;x.moveTo((p[0]+o)*k,(p[1]+o)*k);x.lineTo((u[0]+o)*k,(u[1]-o)*k)}
    x.stroke()
   }
  }
 }
 const N=fz&&!(HAND&&pj)?13:0,ph=t?t*(on?.35:.18)%1:0;
 for(let i=0;i<N;i++){
  const q=(i+ph)/N,[X,Y,nx,ny]=bz(q);
  if(q<.05)continue;
  const w=(W+q*7)*.66,tx=-ny,ty=nx;
  x.beginPath();
  for(let s=0;s<=6;s++){const e=s/6*2-1,o=(s%2?2.6:-2.6);const px=X+nx*w*e+tx*o,py=Y+ny*w*e+ty*o;s?x.lineTo(px*k,py*k):x.moveTo(px*k,py*k)}
  x.strokeStyle=i%4?dkc:li;
  x.globalAlpha=(i%4?.55:.9)*(fz?.55:1);
  x.lineWidth=2.6*k;
  x.stroke();
  x.globalAlpha=1
 }
 if(!HAND||!pj)clothFace(x,k,t,bz(.67),W+.67*7,on);
 if(UP.e>.5){
  const a=(UP.e-.5)*2;
  x.fillStyle='#FFE9A8';
  for(const[dx,dy,r,ph]of[[-44,2,5.5,0],[45,-9,4.2,1.7],[-33,-15,3,3.1]]){
   const R=r*z*k*(.75+.25*Math.sin(t*7+ph)),X=(cx+dx*z)*k,Y=(hy+dy*z)*k;
   x.globalAlpha=a*(.65+.35*Math.sin(t*5+ph));
   x.beginPath();
   x.moveTo(X,Y-R);
   x.quadraticCurveTo(X,Y,X+R,Y);
   x.quadraticCurveTo(X,Y,X,Y+R);
   x.quadraticCurveTo(X,Y,X-R,Y);
   x.quadraticCurveTo(X,Y,X,Y-R);
   x.fill()
  }
  x.globalAlpha=1
 }
 if(/코바늘|crochet|かぎ針/i.test(pj?.needle||''))return drawHook(x,k,t,paw,on,cx,hy,z,y,dkc,mx,LY,hy0);
 // 바늘과 손
 // 겉뜨기 한 코: 오른 바늘을 코에 넣고 → 실을 감고 → 빼내고 → 왼 바늘에서 넘긴다
 const{u,n:sn,k:sk,R:rt,L:lf}=stitch(t,on),yw=[cx,hy-3*z],pt=(o,q)=>[(yw[0]+o[0]*z+q[0]*z)*k,(yw[1]+o[1]*z+q[1]*z)*k];
 const ln=(A,B,c,lw,a,s)=>crMv(x,A,B,c,lw*z*k,a*z*k,s),
 at=(A,B,f)=>[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f];
 const Lk=pt([-43,8],[lf[0]*.6,-lf[1]]),Lt=pt([15,-13],lf),Rk=pt([43,8],[rt[0]*.25,-rt[1]*.55]),Rt=pt([-13,-13],rt);
 const NC=ndColP(pj),
 needle=(A,B)=>{
  const s=A[0]<B[0]?20:64;
  ln(A,B,CRI,5.4,.35,s);
  ln(A,B,NC?mix(NC,'#ffffff',.16):'#EDB45C',2.9,.2,s);
  for(const[c,o]of[[CRI,4.5],[NC?mix(NC,'#3a1a28',.16):s<50?'#E4575F':'#FFD35C',2.6]]){
   x.fillStyle=c;
   x.beginPath();
   for(let i=0;i<14;i++){const h=i/14*6.283,q=(o+crT[s+i]*.2)*z*k;x.lineTo(A[0]+Math.cos(h)*q,A[1]+Math.sin(h)*q)}
   x.fill()
  }
 };
 // 고리 하나는 바늘을 감는다: 뒤쪽 반은 바늘보다 먼저, 앞쪽 반은 나중에 그린다. ph 0은 아래, 1은 위(뒤로 돌아서), 2는 다시 아래(앞으로 넘어와서)
 const cy=i=>mx.length&&i%2?mx[0]:y,dir=(A,B)=>{const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy),sg=dx>0?1:-1;return[dx/l*sg,dy/l*sg]};
 const rp=(A,B,f,ph)=>{
  const c=at(A,B,f),[ex,ey]=dir(A,B),a=ph*Math.PI,n=Math.cos(a)*4.1*z*k,e=(ph<1?-1:1)*Math.abs(Math.sin(a))*1.7*z*k+Math.cos(a)*-.9*z*k;
  return[c[0]-ey*n+ex*e,c[1]+ex*n+ey*e]
 };
 const arc=(A,B,f,p0,p1,col,leg=0)=>{
  if(p1<=p0)return;
  const P=[];
  for(let i=0;i<=10;i++)P.push(rp(A,B,f,p0+(p1-p0)*i/10));
  if(leg){const q=P[P.length-1];P.push([q[0],Math.max(q[1],q[1]+((hy+1.5*z)*k-q[1])*leg)])}
  x.lineCap='round';
  for(const[c,lw]of[[crKd(col),3.7],[col,2]]){x.strokeStyle=c;x.lineWidth=lw*z*k;x.beginPath();P.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke()}
 };
 const ease=q=>q<=0?0:q>=1?1:q*q*(3-2*q),slide=u>.72?ease((u-.72)/.28):0,dkb=c=>mix(c,'#3a1a28',.3);
 // 왼쪽 코는 하나씩 끝으로 밀려가다 마지막 것이 빠지고, 오른쪽에는 새 고리가 쌓인다
 const LS=[0,1,2].map(i=>[.55+(i+slide)*.066,i+sn+1]).filter(q=>q[0]<.735),RS=[0,1,2].map(i=>[.6+(i-slide)*.066,i+sn]);
 const wr=u<.28?0:u<.54?ease((u-.28)/.26)*2:2,wf=u<.56?.87:u<.72?.87-.072*ease((u-.56)/.16):.798-slide*.066,wc=cy(3+sn),wOn=t&&u>.28;
 const left=()=>{for(const[f,i]of LS)arc(Lk,Lt,f,0,1,dkb(cy(i)));needle(Lk,Lt);for(const[f,i]of LS)arc(Lk,Lt,f,1,2,cy(i),1)};
 // 손가락에서 나온 실은 늘 맨 끝 코에 이어져 있다. 감을 차례가 되면 바늘 끝으로 옮겨 가 뒤로 돌아 앞으로 넘어온다
 const right=()=>{
  const from=[(cx+17*z+rt[0]*.55*z)*k,(hy-5*z+rt[1]*.55*z)*k],
  a=rp(Rk,Rt,.732,0),
  b=rp(Rk,Rt,wf,0),
  q=ease((u-.16)/.12),
  to=wOn?b:[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q-Math.sin(q*Math.PI)*3*z*k];
  for(const[c,lw]of[[crKd(y),3.6],[y,1.9]]){
   x.strokeStyle=c;
   x.lineWidth=lw*z*k;
   x.beginPath();
   x.moveTo(from[0],from[1]);
   x.quadraticCurveTo((from[0]+to[0])/2,Math.min(from[1],to[1])-2.5*z*k,to[0],to[1]);
   x.stroke()
  }
  for(const[f,i]of RS)arc(Rk,Rt,f,0,1,dkb(cy(i)));
  if(wOn)arc(Rk,Rt,wf,0,Math.min(1,wr),dkb(wc));
  needle(Rk,Rt);
  for(const[f,i]of RS)arc(Rk,Rt,f,1,2,cy(i),1);
  if(wOn&&wr>1)arc(Rk,Rt,wf,1,wr,wc,ease((u-.6)/.3))
 };
 // 넣을 때는 오른 바늘이 뒤로, 빼낼 때는 앞으로 나온다
 if(sk=='p'?u>.56&&u<.72:u>.1&&u<.3){right();left()}else{left();right()}
 // 손: 오른손은 바늘을 따라가고, 왼손은 코를 밀어주며 살짝만 움직인다
 const pz=(S.me.sz?.paw||100)/100;
 if(LY.e)return layPaws(x,k,paw,cx,hy0,z,LY,[cx-23*z,hy+1.4*z],[cx+23*z,hy+1.4*z]);
 x.drawImage(paw,(cx-23*z-12*z*pz+lf[0]*.8*z)*k,(hy+1.4*z-10.4*z*pz+lf[1]*.6*z)*k,24*z*k*pz,20.8*z*k*pz);
 x.save();
 x.translate((cx+23*z+rt[0]*.55*z)*k,(hy+1.4*z+rt[1]*.55*z)*k);
 x.rotate(rt[1]*.02);
 x.drawImage(paw,-12*z*k*pz,-10.4*z*k*pz,24*z*k*pz,20.8*z*k*pz);
 x.restore()
}
// 뜨기 시간표: 여러 뜨기를 몇 코씩 이어 뜨고, 사이사이에 실을 당기거나 코를 센다. [무엇, 몇 코], 코 수가 없으면 몸짓
const kSeq=(S,D)=>{const P=[];let T=0,N=0;for(const[k,c]of S)for(let i=0;i<(c||1);i++){P.push([T,k,N,!!c]);T+=D[k];if(c)N++}return{P,T,N,D}},
kAt=(Q,c)=>{
 const b=Math.floor(c/Q.T),r=c-b*Q.T;
 let i=Q.P.length-1;
 while(i&&Q.P[i][0]>r)i--;
 const p=Q.P[i];
 return{k:p[1],u:Math.min(1,(r-p[0])/Q.D[p[1]]),n:b*Q.N+p[2],st:p[3]}
},
kEz=q=>q<=0?0:q>=1?1:q*q*(3-2*q),kPos=(P,u)=>{let i=1;while(i<P.length-1&&P[i][0]<u)i++;const a=P[i-1],b=P[i],e=kEz((u-a[0])/(b[0]-a[0]));return[a[1]+(b[1]-a[1])*e,a[2]+(b[2]-a[2])*e]},
// 몸짓은 부드럽게 시작하고 끝난다. 실 당기기는 두 번, 코 세기는 다섯 번 콕콕
kEnv=u=>kEz(u/.14)*kEz((1-u)/.14),kTug=u=>-Math.abs(Math.sin(u*Math.PI*2))*kEnv(u),kHop=u=>{const q=Math.max(0,Math.min(4.999,(u-.12)/.76*5)),j=Math.floor(q),f=q-j;return[j+kEz((f-.55)/.45),Math.abs(Math.sin(f*Math.PI))]};
const HQ=kSeq([['sc',5],['tug'],['ch',5],['sway'],['dc',5],['cup'],['sc',5],['count'],['up'],['hd',5],['lay'],['cup'],['str']],{sc:1,ch:.72,hd:1.4,dc:2,tug:2,count:3,sway:2.6,up:3,str:5,lay:5.4,cup:6.4}),
NQ=kSeq([['k',5],['tug'],['p',5],['sway'],['k',5],['cup'],['p',5],['count'],['up'],['k',5],['lay'],['cup'],['p',5],['tap'],['rest'],['str']],{k:1,p:1.1,tug:2,tap:1.8,count:3,sway:2.6,up:3,str:8,lay:7.2,cup:9.6,rest:.4});
// 내려놓고 쉬기: 뜨개를 무릎에 내려두고 두 손을 탈탈 털고, 어깨를 토닥인다. e는 얼마나 내려놓았나
const STR={e:0,d:1,k:'str',n:0};// 오래 뜨면 같이 스트레칭: 50분에 한 번만, 말풍선으로 조용히
function strGo(d=11000){STR.k='str';STR.d=d;STR.e=performance.now()+d}
setInterval(()=>{
 if(typeof S=='undefined'||!S.timer)return void(STR.n=0);
 const n=Math.floor(running()/3000);
 if(!STR.n&&n&&running()%3000>120)STR.n=n;
 if(n<=STR.n||document.hidden||tab!='home'||view||$('#sheet').open)return;
 STR.n=n;
 strGo();
 say('me',pickOne(['오래 떴어요. 같이 쭉 펴 볼까요?','어깨 한 번 쭉! 쉬었다 해요','손도 쉬어야 오래 떠요. 스트레칭해요']))
},5000);
const kHk=()=>/코바늘|crochet|かぎ針/i.test(cur()?.needle||''),
kNow=(t,on)=>performance.now()<STR.e&&t?{k:STR.k,u:1-(STR.e-performance.now())/STR.d,n:0,st:false}:kHk()?kAt(HQ,t/(on?1.45:1.9)):kAt(NQ,t/(on?.95:1.2)),
kLay=(t,on)=>{
 if(!t||NAP.n)return{e:0,u:0};
 const{k,u}=kNow(t,on);
 return k=='lay'?{k,e:kEz(u/.15)*kEz((1-u)/.15),u:u*.68}:k=='cup'||k=='str'?{k,e:kEz(u/.1)*kEz((1-u)/.1),u}:{e:0,u:0}
};
// 쉬는 차례: 손 탈탈(sh) → 어깨 토닥토닥(pa)
const layPh=u=>{const w=(a,b)=>kEz((u-a)/.05)*kEz((b-u)/.05);return{sh:w(.09,.36),pa:w(.34,.64)}};
// 커피 한 모금: 손잡이로 손을 뻗어(re) → 들어서 입으로(X, Y) → 두 모금(sip) → 천천히 내려 톡 놓고(set) → 손을 거둔다. held 손에 든 때, lean 탁자 쪽으로 기울기
const cupPh=u=>{
 const c=q=>Math.max(0,Math.min(1,q)),r=Math.min(c((u-.12)/.16),c((.77-u)/.19)),X=kEz((r-.25)/.75),b=(a,d)=>kEz((u-a)/.045)*kEz((d-u)/.045);
 return{
  re:kEz((u-.01)/.1)*kEz((.96-u)/.12),
  X,
  Y:kEz(r/.8),
  sip:X*(.45+.55*Math.max(b(.31,.42),b(.45,.56))),
  held:u>.12&&u<.77,
  set:u>.765&&u<.86?Math.sin((u-.765)/.095*3.14):0,
  lean:kEz(u/.11)*kEz((.95-u)/.13)*(1-X)
 }
};
// 두 손의 자리. A 왼손, B 오른손이 쥐고 있던 자리에서 출발해 끝나면 다시 쥔다
function strPaws(x,k,paw,cx,hy,z,L,A,B){
 const{u,e}=L,
 w=kEz((.68-u)/.08),
 l=strLean(u),
 W=24*z*k*(S.me.sz?.paw||100)/100,
 H=W*20.8/24,
 r=u*50,
 P=(H0,g)=>{
  const X=(cx+(g*(24+9*kEz((u-.2)/.08)*kEz((.3-u)/.05))+l*24)*z)*w+(cx+(g*30+Math.cos(r*g)*4)*z)*(1-w),
  Y=(hy-(94-Math.abs(l)*4+g*l*7)*z)*w+(hy-(13+Math.sin(r*g)*4)*z)*(1-w);
  return[H0[0]+(X-H0[0])*e,H0[1]+(Y-H0[1])*e]
 };
 for(const[H0,g]of[[B,1],[A,-1]]){const p=P(H0,g);x.save();x.translate(p[0]*k,p[1]*k);x.rotate(e*(w*l*.4+(1-w)*Math.cos(r)*.3));x.drawImage(paw,-W/2,-H/2,W,H);x.restore()}
}
// 왼쪽으로 쭉, 오른쪽으로 쭉
const strLean=u=>-kEz((u-.18)/.07)*kEz((.36-u)/.06)+kEz((u-.38)/.07)*kEz((.6-u)/.07);
// 커피잔: 김이 모락모락. st 김의 세기, q 김이 오른 정도
function cupDraw(x,k,X,Y,z,a,rot,st,q0){
 x.save();
 x.globalAlpha=a;
 x.translate(X*k,Y*k);
 x.scale(z*k*1.25,z*k*1.25);
 x.rotate(rot);
 crPut(x,cupA().cup);
 for(let i=0;st>.02&&i<3;i++){
  const q=(q0+i/3)%1,X=(i-1)*5,Y=-11-q*10;
  x.globalAlpha=a*st*Math.min(1,Math.sin(q*3.14)*1.6);
  x.beginPath();
  x.moveTo(X,Y);
  x.quadraticCurveTo(X+3,Y-3,X,Y-6);
  x.quadraticCurveTo(X-3,Y-9,X,Y-12);
  x.lineWidth=4;
  x.strokeStyle='#8A5A6A80';
  x.stroke();
  x.lineWidth=2.300;
  x.strokeStyle='#FFFFFF';
  x.stroke()
 }
 x.restore()
}
// 곁에 놓인 커피. 마시는 동안은 손에 있으니 자리를 비운다
const CUP=()=>{const z=soloZ();return[196-71*z,G.E-38*z,z]};
function cupSide(x,k,t,tk,on,nap){
 const[X,Y,z]=CUP(),q=tk&&!nap?kLay(tk,on):{e:0},c=q.k=='cup'?cupPh(q.u):0,a=c&&c.held?0:1;
 x.save();
 x.translate(X*k,(Y+15*z)*k);
 x.scale(z*k,z*k);
 crPut(x,cupA().tab);
 x.restore();
 if(!a)return;
 const h=c?c.set:0,B=Y+14.6*z;
 x.save();
 x.translate(X*k,B*k);
 x.scale(1+h*.05,1-h*.08);
 x.translate(-X*k,-B*k);
 cupDraw(x,k,X,Y,z*1.3,1,0,nap?.4:1,t*.35);
 x.restore();
 // 잔이 닿는 순간 양옆에 짧은 선
 if(h>.05){
  x.save();
  x.globalAlpha=h;
  x.lineCap='round';
  for(const[C,w]of[[CRI,4],['#FFFDF8',2.2]]){
   x.strokeStyle=C;
   x.lineWidth=w*z*k;
   for(const g of[-1,1])for(const d of[0,6]){x.beginPath();x.moveTo((X+g*(27+h*3)*z)*k,(B-(3+d)*z)*k);x.lineTo((X+g*(33+h*3)*z)*k,(B-(4+d*1.7)*z)*k);x.stroke()}
  }
  x.restore()
 }
}
function cupGo(){
 if(performance.now()<STR.e)return;
 STR.k='cup';
 STR.d=9200;
 STR.e=performance.now()+9200;
 say('me',pickOne(['커피 향 좋다','따뜻해서 좋아요','한 모금 하고 떠요','호로록, 이 맛이죠']))
}
const eyeY=(()=>{
 let K,V;
 return()=>{
  const k=kk(S.me.kind),kq=k+(isD(k)&&picM(k)?1:0);
  if(kq===K)return V;
  K=kq;
  V=-94;
  const m=isD(k)&&picM(k);
  if(m)V=m[0];
  else if(isD(k)){
   const d=dDec(k),
   P=d?fitS(d).slice(1).filter(s=>s.t=='p'):[],
   e=P.filter(s=>s.p.length==1&&!s.c),
   q=(e.length?e:P).map(s=>Math.max(...s.p.map(p=>p[1])));
   if(q.length)V=e.length?Math.max(...q):Math.min(...q)
  }
  return V
 }
})();
// 가까운 손이 손잡이를 잡고, 다른 손은 뜨던 것을 붙들고 있다
function cupPaws(x,k,paw,cx,hy,z,L,A,B){
 const t=performance.now()/1e3,
 c=cupPh(L.u),
 T=CUP(),
 sip=c.sip,
 mY=hy-(15+sip*13-Math.max(0,Math.min(30,eyeY()+86))*Math.min(1,.5+sip*.5))*z,
 cz=z*(1.3-.12*c.X),
 tX=T[0]+(cx-3*z-T[0])*c.X,
 tY=T[1]+(mY-T[1])*c.Y,
 hX=tX+17.500*cz,
 hY=tY,
 a=[A[0]+(hX-A[0])*c.re,A[1]+(hY-A[1])*c.re-Math.sin(c.re*3.14)*5*z],
 W=24*z*k*(S.me.sz?.paw||100)/100,
 H=W*20.8/24,
 P=(p,r)=>{x.save();x.translate(p[0]*k,p[1]*k);x.rotate(r);x.drawImage(paw,-W/2,-H/2,W,H);x.restore()};
 P(B,0);
 if(c.held)cupDraw(x,k,tX,tY,cz,1,-sip*.12,1-sip,t*.35);
 P(a,-.25*c.re)
}
function layPaws(x,k,paw,cx,hy,z,L,A,B){
 if(L.k=='str')return strPaws(x,k,paw,cx,hy,z,L,A,B);
 if(L.k=='cup')return cupPaws(x,k,paw,cx,hy,z,L,A,B);
 const{u,e}=L,{sh,pa}=layPh(u),s=Math.sin(u*190)*sh,pt=Math.abs(Math.sin((u-.38)*62))*pa,w0=Math.max(0,1-sh-pa),
 mixP=(H,...P)=>{let X=H[0]*(1-e),Y=H[1]*(1-e),W=w0*e;X+=H[0]*W;Y+=H[1]*W;for(const[f,p]of P){X+=p[0]*f*e;Y+=p[1]*f*e}return[X,Y]},n=sh+pa+w0,N=f=>f/n,
 a=mixP(A,[N(sh),[cx-31*z,hy-(12+s*3.6)*z]],[N(pa),[cx+21*z,hy-(23+pt*5)*z]]),b=mixP(B,[N(sh),[cx+31*z,hy-(12-s*3.6)*z]],[N(pa),[cx+27*z,hy+6*z]]),W=24*z*k*(S.me.sz?.paw||100)/100,H=W*20.8/24;
 for(const[p,r]of[[b,-s*.25],[a,s*.25-pa*.5]]){x.save();x.translate(p[0]*k,p[1]*k);x.rotate(r*e);x.drawImage(paw,-W/2,-H/2,W,H);x.restore()}
 // 손끝에서 튀는 짧은 선, 토닥일 때 퐁 뜨는 하트
 if(sh>.1){
  x.save();
  x.globalAlpha=sh*(Math.abs(s)>.4?1:.35);
  x.lineCap='round';
  x.lineWidth=2*z*k;
  x.strokeStyle='#FFFDF8';
  for(const[p,g]of[[a,-1],[b,1]])for(const an of[-.7,0,.7]){
   const X=p[0]+g*Math.cos(an)*15*z,Y=p[1]+Math.sin(an)*13*z;
   x.beginPath();
   x.moveTo(X*k,Y*k);
   x.lineTo((X+g*Math.cos(an)*5*z)*k,(Y+Math.sin(an)*5*z)*k);
   x.stroke()
  }
  x.restore()
 }
 if(pa>.1)for(let i=0;i<2;i++){
  const q=((u-.38)*9+i*.5)%1;
  if(q<0)continue;
  x.save();
  x.globalAlpha=pa*Math.sin(q*3.14);
  x.translate((cx+(33+i*8+Math.sin(q*6)*2)*z)*k,(hy-(28+q*20)*z)*k);
  x.scale(z*k*.75,z*k*.75);
  x.beginPath();
  x.moveTo(0,6);
  x.bezierCurveTo(-11,-1,-5,-9,0,-3.500);
  x.bezierCurveTo(5,-9,11,-1,0,6);
  x.fillStyle='#F2849A';
  x.fill();
  x.lineWidth=2;
  x.strokeStyle='#FFFDF8';
  x.stroke();
  x.restore()
 }
}
// 몸도 같이 움직인다: 실 당기면 기우뚱, 셀 때는 끄덕끄덕, 콧노래처럼 살랑살랑, 기지개 쭉. [기울기, 가로, 세로]
function kBody(t,on){
 if(!t)return[0,1,1];
 const q=kNow(t,on),k=q.k,u=k=='lay'?q.u*.68:q.u;
 if(q.st)return[0,1,1];
 const e=kEnv(q.u),s=Math.sin;
 if(k=='tug')return[-kTug(u)*-.075,1,1];
 if(k=='sway')return[s(u*Math.PI*4)*.075*e,1,1];
 if(k=='count'){const g=kHop(u)[1]*e;return[.03*e,1+g*.012,1-g*.03]}
 if(k=='tap'){const g=s(u*Math.PI*3)**2*e;return[0,1+g*.03,1-g*.05]}
 if(k=='str'){const l=strLean(u),w=kEz((.68-u)/.08)*e;return[l*.17,1-w*.05,1+w*.09]}
 if(k=='cup'){const c=cupPh(u);return[-.075*c.lean,1+c.set*.008,1-e*.025-c.set*.012]}
 if(k=='lay'){const{sh,pa}=layPh(u),p=Math.abs(s((u-.38)*62))*pa;return[.05*pa+s(u*190)*.012*sh,1+e*.012+p*.012,1-e*.03-p*.018]}
 return[0,1,1]
}
// 코바늘: 코에 넣고 → 실 걸고 → 빼내고 → 다시 걸어서 두 고리를 한 번에 뺀다
const HP=[[0,13,-8],[.16,3,-7],[.27,-9,0],[.42,-11,-5],[.56,9,-7],[.7,2,-11],[.8,-2,-7],[.93,11,-9],[1,13,-8]];
// 뜨기마다: p 바늘 끝의 길, i 코 속에 들어가 있는 때, y 실이 걸려 있는 때, l 바늘에 고리가 더 있는 때
const HK={
 sc:{p:HP,i:[.14,.5],y:[[.28,.56],[.68,.95]],l:[[.5,.86]]},
 ch:{p:[[0,13,-8],[.28,2,-12],[.48,-3,-8],[.8,11,-10],[1,13,-8]],y:[[.26,.88]],l:[]},
 hd:{
  p:[[0,13,-8],[.09,2,-13],[.19,10,-9],[.29,-5,-3],[.4,-11,-4],[.54,9,-11],[.64,9,-10],[.75,0,-13],[.93,12,-10],[1,13,-8]],
  i:[.26,.48],
  y:[[.06,.17],[.36,.54],[.7,.95]],
  l:[[.17,.9],[.5,.9]]
 },
 dc:{
  p:[[0,13,-8],[.06,2,-14],[.13,10,-9],[.21,-5,-3],[.29,-11,-4],[.4,9,-14],[.47,9,-12],[.54,0,-14],[.65,11,-12],[.71,10,-11],[.79,0,-14],[.93,12,-11],[1,13,-8]],
  i:[.19,.35],
  y:[[.04,.12],[.26,.4],[.51,.66],[.76,.95]],
  l:[[.12,.64],[.37,.9]]
 }
};
function hookFlow(t,on){const a=kNow(t,on);return a.n+(a.st?kEz((a.u-.55)/.38):0)}
function drawHook(x,k,t,paw,on,cx,hy,z,y,dkc,mx,LY,hy0){
 const c=t/(on?1.45:1.9),
 {k:kd,u,n,st}=t?kAt(HQ,c):{k:'sc',u:0,n:0,st:1},
 K=HK[kd]||HK.sc,
 wm=n%5,
 wx=cx+(10-(wm+(st?((n+1)%5-wm)*kEz((u-.8)/.2):0))*4.6)*z,
 tug=kd=='tug'?kTug(u):0;
 let[dx,dy]=st?kPos(K.p,u):[13,-8+tug*1.5];
 if(kd=='count'){const[j,h]=kHop(u),e=kEnv(u);dx+=((cx-13*z+j*5.4*z-wx)/z-dx)*e;dy+=(-3-h*8-dy)*e}
 if(kd=='sway')dx+=Math.sin(u*Math.PI*4)*kEnv(u)*4;
 const wn=q=>st&&q&&u>q[0]&&u<q[1],
 P=(X,Y)=>[X*k,Y*k],
 tip=[wx+dx*z,hy+dy*z],
 an=.2+dy*.006,
 co=Math.cos(an),
 si=Math.sin(an),
 on1=(d,s=0)=>[tip[0]+(d*co-s*si)*z,tip[1]+(d*si+s*co)*z],
 dk=crKd,
 col=j=>mx.length&&j%2?mx[0]:y;
 x.lineCap=x.lineJoin='round';
 const path=(pts,c,w)=>{
  for(const[cc,ww]of[[dk(c),w+1.5],[c,w]]){x.strokeStyle=cc;x.lineWidth=ww*z*k;x.beginPath();pts.forEach((p,i)=>{const r=P(...p);i?x.lineTo(...r):x.moveTo(...r)});x.stroke()}
 },
 loop=(d,c,half)=>{
  const o=[];
  for(let j=0;j<=8;j++){const w=(half?0:Math.PI)+j/8*Math.PI;o.push(on1(d+Math.cos(w)*2,-Math.sin(w-Math.PI)*5.2*(half?1:1)))}
  path(o,half?c:mix(c,'#3a1a28',.25),2)
 };
 // 윗줄 사슬코
 const chain=()=>{
  for(let j=-3;j<4;j++){
   x.beginPath();
   x.ellipse((cx+j*5.4*z)*k,(hy-.5*z)*k,3.4*z*k,2.3*z*k,-.25,0,7);
   x.fillStyle=col(j+9);
   x.fill();
   x.strokeStyle=crKd(y);
   x.lineWidth=1.5*z*k;
   x.stroke()
  }
 };
 const inn=wn(K.i),L=[],base=(wx+13*z-tip[0])/z/co;
 L.push([Math.max(3.5,Math.min(20,base+1)),col(n)]);
 K.l.forEach((q,j)=>{if(wn(q))L.push([Math.max(2.5,Math.min(8,base-6))+(K.l.length>1&&!j?4.6:0),col(n+1+j)])});
 const fin=[cx-(19-tug*2)*z,hy+(-4+tug*8)*z],yo=K.y.some(wn);
 if(!inn)chain();
 for(const[d,c]of L)loop(d,c,0);
 // 바늘
 const A=on1(0),B=on1(47),G=on1(24);
 const HC=ndColP(cur());
 x.strokeStyle=CRI;
 x.lineWidth=5.6*z*k;
 x.beginPath();
 x.moveTo(...P(...on1(1.5,3.2)));
 x.quadraticCurveTo(...P(...on1(-3.4,2.4)),...P(...on1(-1.4,-.6)));
 x.lineTo(...P(...B));
 x.stroke();
 x.strokeStyle=HC?mix(HC,'#ffffff',.2):'#BFD8E8';
 x.lineWidth=2.8*z*k;
 x.stroke();
 x.strokeStyle=CRI;
 x.lineWidth=8.8*z*k;
 x.beginPath();
 x.moveTo(...P(...G));
 x.lineTo(...P(...B));
 x.stroke();
 x.strokeStyle='#E58A9A';
 x.lineWidth=5.6*z*k;
 x.stroke();
 for(const[d,c]of L)loop(d,c,1);
 if(inn)chain();
 // 왼손 검지에 걸친 실. 걸 차례에는 바늘 끝을 한 번 감는다
 const to=yo?on1(1,-3):on1(Math.min(...L.map(q=>q[0]))+.6,-4.6),mid=[(fin[0]+to[0])/2,Math.min(fin[1],to[1])-(yo?2:5)*z],Y1=[];
 for(let j=0;j<=10;j++){const f=j/10,r=1-f;Y1.push([r*r*fin[0]+2*r*f*mid[0]+f*f*to[0],r*r*fin[1]+2*r*f*mid[1]+f*f*to[1]])}
 path(Y1,y,1.9);
 if(yo)path([on1(1,-3),on1(2.6,0),on1(1.4,3.4),on1(-1,4)],y,1.9);
 const pz=(S.me.sz?.paw||100)/100,W=24*z*k*pz,H=20.8*z*k*pz,wig=t?Math.sin(c*6.28)*.8:0;
 if(LY.e)return layPaws(x,k,paw,cx,hy0,z,LY,[cx-22*z,hy+1*z],on1(30,3));
 x.drawImage(paw,(cx-(22-tug*2)*z)*k-W/2,(hy+(1+wig*.5+tug*8)*z)*k-H/2,W,H);
 const R=on1(30,3);
 x.save();
 x.translate(...P(...R));
 x.rotate(dy*.02);
 x.drawImage(paw,-W/2,-H/2,W,H);
 x.restore()
}
// 한 코의 어디쯤인지(u)와 두 바늘 끝의 움직임. 사람처럼 여덟 코마다 한 박자 쉰다
const RP=[[0,0,0],[.14,4,-3],[.3,-7,4],[.42,-6,-3],[.54,-3,-5],[.7,5,5],[.86,8,-5],[1,0,0]],
LP=[[0,0,0],[.3,2,-1.5],[.54,1,0],[.72,-2.5,1.5],[.88,2.5,-1],[1,0,0]];
// 안뜨기는 바늘이 코 앞으로 들어가 뒤로 빠진다
const RP2=[[0,0,0],[.14,6,2],[.3,-5,-1],[.42,-8,2],[.54,-5,-6],[.7,3,-3],[.86,8,-5],[1,0,0]];
function stitch(t,on){
 if(!t)return{u:0,n:0,R:[0,0],L:[0,0]};
 const{k,u,n,st}=kAt(NQ,t/(on?.95:1.2));
 if(st)return{u,n,k,R:kPos(k=='p'?RP2:RP,u),L:kPos(LP,u)};
 let R=[0,0],L=[0,0];
 const e=kEnv(u);
 if(k=='tug'){const g=kTug(u);R=[-g*8,g*13]}else if(k=='sway'){const g=Math.sin(u*Math.PI*4)*e;R=[g*4,-Math.abs(g)*3];L=[g*4,-Math.abs(g)*3]}else if(k=='tap'){const g=Math.sin(u*Math.PI*3)**2*e;R=[-g*8,-g*2.5];L=[g*8,-g*2.5]}else if(k=='count'){const[j,h]=kHop(u);R=[(4-j*3.4)*e,(1-h*8)*e]}
 return{u:0,n,k,R,L}
}
WA.solo=()=>{S.opt.solo=S.opt.solo===false;save();render()};
