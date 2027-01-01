// 땅, 길, 광장: x 에는 이미 지도 자리(배율과 카메라)가 잡혀 있다
function gdDraw(x,x0,y0,x1,y1,cel,vis,ow,M){
 if(ow)owBack(x,x0,y0,x1,y1);
 x.lineCap='round';
 x.lineJoin='round';
 grassP=M.gr;
 // 땅과 목도리 길. 숲이 만나는 곳은 물결로 잇는다
 for(const f of cel){
  const o=cell(f),th=f<0?PKG:thm(f);
  x.fillStyle=th.g;
  x.save();
  x.translate(o.x,o.y);
  x.fill(M.gd);
  x.strokeStyle=th.v;
  x.lineWidth=3.2;
  x.stroke(grassP);
  x.restore()
 }
 // 길: 테두리 띠 → 먹선 → 안쪽 칠 → 줄무늬 → 가운데 점선. 켜마다 보이는 숲을 다 그려야 숲이 만나는 데가 깔끔하다.
 // 공원은 같은 켜에서 십자길의 네 팔만 남기고(cl, 줄무늬와 점선은 cs) 제 마당과 둘레길(pk)을 더 그린다
 const ea=(fn,pk,cs)=>{for(const f of cel){const o=cell(f);x.save();x.translate(o.x,o.y);if(f<0){x.save();x.clip(cs?M.pk.cs:M.pk.cl);fn();x.restore();pk?.(M.pk)}else fn();x.restore()}};
 x.lineCap='round';
 x.fillStyle='#E3B7A4';
 ea(()=>x.fill(M.rim),P=>{x.fill(P.ra);x.fill(P.rim)});
 x.fillStyle=x.strokeStyle=M.ink;
 x.lineWidth=2.9;
 ea(()=>{x.stroke(M.ic);x.fill(M.ir)},P=>{x.stroke(P.ic);x.fill(P.ir)});
 x.fillStyle='#F9DCC9';
 ea(()=>x.fill(M.inn),P=>{x.fill(P.rb);x.fill(P.inn)});
 x.fillStyle='#F3C3B4';
 ea(()=>x.fill(M.stp),P=>{x.strokeStyle='#F3C3B4';x.lineWidth=3.8;x.stroke(P.rc);x.fill(P.rr)},1);
 x.strokeStyle='#ffffff';
 x.lineWidth=3;
 ea(()=>x.stroke(M.dsh),P=>{x.stroke(P.ds);x.fillStyle=PKG.l;x.fill(P.g)},1);
 for(const f of vis){
  const o=cell(f);
  x.save();
  x.translate(o.x,o.y);
  x.fillStyle='#E3B7A4';
  x.fill(M.pz[0]);
  x.fillStyle='#FBE6D8';
  x.fill(M.pz[1]);
  x.fillStyle=x.strokeStyle='#F3C3B4';
  x.lineWidth=3.8;
  x.stroke(M.pr[0]);
  x.fill(M.pr[1]);
  x.restore()
 }
}
// 그려 둔 땅(GD): 화면보다 사방으로 160화소 넓게 그려 두고, 카메라가 그 안에서 움직이는 동안은 옮겨 붙이기만 한다.
// 카메라가 멈추면 화소 자리를 맞춰 한 번 다시 그린다. 그러면 멈춰 있을 때는 바로 그린 것과 똑같다
let GD=null;
function gdPut(x,c,k,x0,y0,cel,M){
 const m=160,W=c.width+m*2,H=c.height+m*2;
 if(W*H>6e6||!spOk(x,k))return 0;
 let key=k+'|'+W+'|'+H+'|'+T.last+'|'+M.ink;
 for(const f of cel)key+='|'+f+(f<0?PKG.g+PKG.v+PKG.l:thm(f).g+thm(f).v);
 let g=GD,dx=g?(g.x0-x0)*k:1,dy=g?(g.y0-y0)*k:1;
 const still=g&&g.px==x0&&g.py==y0;
 if(!g||g.key!=key||g.gd!==M.gd||dx>0||dy>0||dx<-2*m||dy<-2*m||still&&(Math.abs(dx-Math.round(dx))>.01||Math.abs(dy-Math.round(dy))>.01)){
  g=GD||={c:document.createElement('canvas')};
  if(g.c.width!=W||g.c.height!=H){g.c.width=W;g.c.height=H}
  g.key=key;
  g.gd=M.gd;
  const q=g.c.getContext('2d'),X0=g.x0=x0-m/k,Y0=g.y0=y0-m/k,X1=X0+W/k,Y1=Y0+H/k,cl=[],vs=[];
  for(let R=Math.floor(Y0/CH);R*CH<Y1;R++)for(let C=Math.max(0,Math.floor(X0/CW));C<COLS&&C*CW<X1;C++){const f=fAt(C,R);if(gOp(f)){cl.push(f);if(f>0)vs.push(f)}}
  q.setTransform(1,0,0,1,0,0);
  q.fillStyle='#A9C487';
  q.fillRect(0,0,W,H);
  q.setTransform(k,0,0,k,-X0*k,-Y0*k);
  gdDraw(q,X0,Y0,X1,Y1,cl,vs,owSeen(X0,Y0,X1,Y1),M);
  dx=dy=-m
 }
 g.px=x0;
 g.py=y0;
 x.setTransform(1,0,0,1,0,0);
 x.drawImage(g.c,dx,dy);
 return 1
}
function twDraw(now){
 const c=twSize();
 if(!c)return;
 T.c0=c;const x=c.getContext('2d'),k=T.u*T.d,t=calm.matches?0:now/1000,dt=Math.min(.05,(now-(twT||now))/1000);
 twT=now;
 const din=doorTick(now,dt);
 // 문 안으로 다 들어가 덮개가 덮였으면 뒤의 마을은 그리지 않는다. 그 시간에 방을 그린다
 if(din?.q>=1)return;
 // 걷기: 조이스틱이 먼저, 없으면 누른 곳까지 길 따라
 const m=T.me;
 if(T.camp!=null&&T.joy)campOut();
 if(T.zt!=null){
  const e=T.z+(T.zt-T.z)*Math.min(1,dt*14);
  zoomAt(Math.abs(e-T.zt)<.002?T.zt:e,...(T.zp||[0,0]));
  T.vw=c.width/T.d/T.u;
  T.vh=c.height/T.d/T.u;
  if(T.z==T.zt)T.zt=null
 }
 const jv=T.jv||={x:0,y:0},je=Math.min(1,dt*(T.joy?11:16));
 jv.x+=((T.joy?.x||0)-jv.x)*je;
 jv.y+=((T.joy?.y||0)-jv.y)*je;
 const sl=Math.hypot(jv.x,jv.y);
 if(din){T.path=[];T.then=null;m.x+=(din.x-m.x)*Math.min(1,dt*12);m.walk=1}
 else if(T.joy||sl>.06&&!T.path.length&&T.camp==null){
  T.path=[];
  T.then=null;
  const v=225*dt,nx=m.x+jv.x*v,ny=m.y+jv.y*v,in0=blocked(m.x,m.y);
  if(in0?gOp(cellAt(nx,ny)):!blocked(nx,ny)){m.x=nx;m.y=ny}else if(!blocked(nx,m.y))m.x=nx;
  else if(!blocked(m.x,ny))m.y=ny;
  m.walk=sl>.12?1:0;
  T.follow=1;
  if(Math.abs(jv.x)>.15)m.dir=jv.x<0?-1:1
 }
 else if(T.path.length){
  let left=T.spd*dt;
  while(left>0&&T.path.length){
   const p=T.path[0],d=Math.hypot(p.x-m.x,p.y-m.y);
   if(Math.abs(p.x-m.x)>3)m.dir=p.x<m.x?-1:1;
   if(d<=left){m.x=p.x;m.y=p.y;left-=d;T.path.shift()}else{m.x+=(p.x-m.x)/d*left;m.y+=(p.y-m.y)/d*left;left=0}
  }
  m.walk=1;
  if(!T.path.length){m.walk=0;const f=T.then;T.then=null;f&&f()}
 }else m.walk=0;
 if(T.follow&&!T.drag){
  const q=T.camp!=null&&T.back,
  X=(q?q.x:m.x+(T.jv?.x||0)*34)-T.vw/2,
  Y=q?q.y-T.vh*.44:m.y+(T.jv?.y||0)*34-T.vh*(.5+.2*pkLook(m));/* 용수철처럼: 모퉁이에서도 화면 속도가 이어진다 */const w=9,
  D=Math.min(.05,dt),
  z=Math.exp(-w*D);
  for(const[c,v,G]of[['cx','fx',X],['cy','fy',Y]]){const d=T[c]-G,V=T[v]||0,q0=(V+w*d)*D;T[c]=G+(d+q0)*z;T[v]=(V-w*q0)*z}
  if(!m.walk&&Math.hypot(X-T.cx,Y-T.cy)<1)T.follow=T.fx=T.fy=0
 }else if(!T.drag&&(T.vx||T.vy)){T.cx+=T.vx*dt;T.cy+=T.vy*dt;const e=Math.exp(-dt*3.2);T.vx*=e;T.vy*=e;if(Math.hypot(T.vx,T.vy)<8)T.vx=T.vy=0}
 clampCam(dt);
 const x0=T.cx,y0=T.cy,x1=x0+T.vw,y1=y0+T.vh,vis=[],cel=[];
 // 보이는 칸: 위에서 아래로, 왼쪽에서 오른쪽으로(물결 가장자리가 앞 칸을 덮는다). cel 은 공원까지, vis 는 숲만
 for(let R=Math.floor(y0/CH);R*CH<y1;R++)for(let C=Math.max(0,Math.floor(x0/CW));C<COLS&&C*CW<x1;C++){const f=fAt(C,R);if(gOp(f)){cel.push(f);if(f>0)vis.push(f)}}
 const org=()=>x.setTransform(k,0,0,k,-x0*k,-y0*k),ow=owSeen(x0,y0,x1,y1),M=hwMap();
 // 땅과 길은 걸어도 바뀌지 않는다. 그려 둔 그림을 옮겨 붙이고, 그 그림을 못 쓸 때(확대·축소하는 동안)만 바로 그린다
 if(!gdPut(x,c,k,x0,y0,cel,M)){
  x.setTransform(1,0,0,1,0,0);
  x.fillStyle='#A9C487';
  x.fillRect(0,0,c.width,c.height);
  org();
  gdDraw(x,x0,y0,x1,y1,cel,vis,ow,M)
 }
 org();
 x.lineCap='round';
 x.lineJoin='round';
 // 붓 상태를 땅을 바로 그렸을 때와 같게 맞춘다
 if(vis.length){x.fillStyle=x.strokeStyle='#F3C3B4';x.lineWidth=3.8}else{x.strokeStyle='#ffffff';x.lineWidth=3;x.fillStyle=cel.some(f=>f<0)?PKG.l:'#F3C3B4'}
 for(const f of vis)wood(f);
 x.lineCap='round';
 for(const f of vis)if(thm(f).sea)seaDraw(x,cell(f),t);
 if(ow)owEdge(x,vis,x0,y0,x1,y1);
 // 밤이나 모임터의 어둠은 땅에 먼저 깔고, 위에 서 있는 것들은 살짝만 물들인다
 const DT=dayTone(),
 nt=DT.l>.6,
 md=T.md||0,
 dk=MOOD[T.mc??0],
 tint=(c,a)=>{x.globalCompositeOperation='multiply';x.fillStyle=mix('#ffffff',c,a);x.fillRect(x0,y0,T.vw,T.vh);x.globalCompositeOperation='source-over'};
 dayGround(x,DT,t);
 if(DT.g!='#ffffff')tint(DT.g,1);
 if(md>.02&&nt)tint(dk,md*.12);
 // 보이는 것만 모아서 뒤에서 앞으로
 const I=[],
 see=(X,Y,w=90,a=150,b=20)=>Y>y0-b&&Y-a<y1&&X>x0-w&&X<x1+w,
 lab=[],
 glow=[],
 img=(a,X,Y,vx,vy,vw,vh,z=1)=>a&&x.drawImage(a,X+vx*z,Y+vy*z,vw*z,vh*z);
 let near=x1>CW-60&&x0<CW*2+60&&y1>-20&&y0<CH+130?pkDraw(x,{I,lab,glow,img,see,m,t}):null,cm=null;
 for(const f of vis){
  const w=T.woods.get(f);
  dxDraw(x,f,I,img,m,t);
  uqDraw(x,f,I,img,m,t,glow);
  near=wbDraw(f,I,img,see,m,near);
  for(const d of decoOf(f)){
   if(!see(d.x,d.y,d.t=='land'?250:90,150,d.t=='land'?190:20))continue;
   if(d.t=='land'){campLay(x,thk(f),d,f,{I,lab,img,t,now});const Q=Math.hypot((m.x-d.x)/1.65,m.y-d.y);if(!cm||Q<cm[0])cm=[Q,thk(f),d,f];continue}
   if(d.t=='quiz'){const fd=Math.hypot(m.x-d.x,m.y-d.y);if(fd<72&&(!near||fd<near[0]))near=[fd,f,'q',{id:'q'+f,n:''}]}
   I.push([
    d.y,
    ()=>{
     if(d.t=='fl'){
      hwFl(x,d.x,d.y,d.c)
     }else if(d.t=='tree')twTree(img,thk(f),d.c,d.v,d.x,d.y);else if(d.t=='mush')twTiny(img,thk(f),d.c,d.x,d.y);
     else if(d.t=='sign')boardD(x,woodN(f),d.x,d.y,15);
     else if(d.t=='quiz')qzBoard(x,d,t);
    }
   ])
  }
  if(w)for(let s=0,sh=lotShut(f,w);s<12;s++){
   const l=lot(f,s),h=w.m.get(s);
   if(!see(l.x,l.y,150,160,90))continue;
   if(!h&&sh.has(s)){lotWild(x,f,s,l,I,img);continue}
   const fd=Math.hypot(m.x-l.x,m.y-l.y-20);
   if(fd<78&&(!near||fd<near[0]))near=[fd,f,s,h];
   if(!h){
    I.push([
     l.y,
     ()=>{
      x.fillStyle='#4d3a4a26';
      x.beginPath();
      x.ellipse(l.x,l.y,46,8,0,0,7);
      x.fill();
      x.strokeStyle='#C9A98A';
      x.lineWidth=5;
      x.save();
      x.translate(l.x,l.y);
      x.stroke(M.lot[(s+f)%4]);
      x.restore();
      boardD(x,'빈 터',l.x,l.y,12.5,'#FFF6E6','#C9A08A')
     }
    ]);
    continue
   }
   const me=h.id==S.town?.id,o=me?S.roof||h.o:h.o,ho=(me?S.ho:h.ho)||0,on=me?!!knOn():h.on,lit=on||DT.l>.25&&napOf(s*7+f)!='zz';
   I.push([
    l.y,
    ()=>{
     img(art('h'+o+(lit?1:0)+ho,()=>hutS(o,lit,ho),132,168),l.x,l.y,-66,-152,132,168,.94);
     const yd=dcOf(me?{dc:S.deco}:h)[4];
     if(yd)img(art('y'+yd,()=>`<svg viewBox="-32 -74 66 82">${YARD[yd]}</svg>`,66,82),l.x-54,l.y+16,-32,-74,66,82,.62);
     const g=art('w'+h.w.join(),()=>`<svg viewBox="0 0 108 40">${h.w.map(([a,b],i)=>`<g transform="translate(${54+(i-(h.w.length-1)/2)*34} 21) scale(.27)">${workArt(a,b)}</g>`).join('')}</svg>`,108,40);
     if(h.w.length){
      const N=M.ln[s%2];
      x.save();
      x.translate(l.x,l.y);
      crPut(x,N.p,{P:mix('#A8714B',DINK,.6)});
      x.strokeStyle='#FFF6E6';
      x.lineWidth=2.4;
      x.stroke(N.s);
      x.restore();
      img(g,l.x-54,l.y+36,0,0,108,40)
     }
    }
   ]);
   I.push([
    l.y+60,
    ()=>{
     img(art('mb'+(me&&T.ml>0?1:0),()=>mbxS(me&&T.ml>0),44,60),l.x-84,l.y+60,-22,-56,44,60);
     if(me&&T.ml>0){
      x.save();
      x.translate(l.x-84,l.y-10-Math.abs(Math.sin(t*2.6))*5);
      x.rotate(Math.sin(t*2.6+.8)*.13);
      crPut(x,M.env,{F:'#FFFAF5',I:'#5A3650'});
      x.fillStyle='#E8657F';
      x.beginPath();
      x.moveTo(0,7);
      x.bezierCurveTo(-7,2,-3.5,-3.5,0,0);
      x.bezierCurveTo(3.5,-3.5,7,2,0,7);
      x.fill();
      if(T.ml>1){
       x.fillStyle='#C24D6B';
       x.save();
       x.translate(13,-10);
       x.scale(7.6,7.6);
       x.fill(M.pf[1]);
       x.restore();
       x.fillStyle='#fff';
       x.font='700 9.5px sans-serif';
       x.textAlign='center';
       x.textBaseline='middle';
       x.fillText(T.ml>9?'9+':T.ml,13,-9.5)
      }
      x.restore()
     }
    }
   ]);
   lab.push([fkN(h)+'네',l.x,l.y+18,15,me?'#C24D6B':'#FFFAF5',me?'#fff':'#5A3650']);
   if(h.bot)lab.push(['코코 주민',l.x,l.y-4,10.5,'#F9DB92','#5A3650']);
   else if(nbIs(h))lab.push(['새 이웃',l.x,l.y-4,10.5,'#F9DB92','#5A3650']);
   if(lit){const q=HDW[ho]||HDW[0];glow.push([l.x+q[0]*.94,l.y+q[1]*.94,50])}
   if(!me&&!h.rest&&!LV.m.has(h.id)&&!LV.aw.has(h.id)&&!T.camps.l.some(q=>q.some(v=>v.i==h.id))&&!(T.camp!=null&&T.pp?.some(v=>v.id==h.id))){
    const d=stand(f,s),
    ph=s*1.9+f,
    nz=napOf(s*7+f,!!on),
    st=on||nz=='zz',
    X0=d.x+(st?0:h.bot?Math.sin(t*.11+ph)*52+Math.sin(t*.5+ph)*4:Math.sin(t*.5+ph)*7),
    Y=d.y+(st?0:h.bot?Math.sin(t*.17+ph*2)*16+12:Math.sin(t*.31+ph)*5),
    X=X0+aside(h.id,X0,Y,m,dt);
    I.push([
     Y,
     ()=>{
      const a=art('c'+h.k+h.c+h.cl+h.ac+on,()=>folkS(h,!!on),BOX[2]*3*.46,BOX[3]*.46);
      if(!a)return;
      const fr=napFr(nz,t,ph,(t*.29+ph*.37)%1<.045?2:on?Math.floor(t*2.4+ph)%2:0),b=a.width/3;
      x.fillStyle='#4d3a4a33';
      x.beginPath();
      x.ellipse(X,Y+1,22,6,0,0,7);
      x.fill();
      x.save();
      x.translate(X,Y);
      napPose(x,nz,t,ph);
      x.drawImage(a,b*fr,0,b,a.height,BOX[0]*.46,BOX[1]*.46+(st?0:-Math.abs(Math.sin(t*2+ph))*2),BOX[2]*.46,BOX[3]*.46);
      x.restore();
      napFx(x,nz,X+(on?20:8),Y-52,t,ph,.95)
     }
    ]);
    if(on)lab.push(['뜨는 중',X,Y-(isD(h.k)?82:76),12,'#F7CE72'])
   }
  }
 }
 if(T.camp==null)I.push([
  m.y,
  ()=>{
   const h={k:S.me.kind,c:S.me.color,cl:S.me.cloth,ac:S.me.acc},
   kn=!!knOn(),
   a=art('me'+h.k+h.c+h.cl+h.ac+(kn?pcol(cur())+kHk():''),()=>folkS(kn?{...h,w:[[0,pcol(cur()),kHk()]]}:h,kn),BOX[2]*3*.5,BOX[3]*.5),
   j=m.walk?(fxStep(now),Math.abs(Math.sin(now/95))*8):0;
   x.fillStyle='#4d3a4a44';
   x.beginPath();
   x.ellipse(m.x,m.y+1,24-j*.6,7,0,0,7);
   x.fill();
   if(!a)return;
   const b=a.width/3;
   x.save();
   if(din)x.globalAlpha=1-c01((din.q*200-90)/100);
   else if(T.dout)x.globalAlpha=c01((now-T.dout.t)/100);
   x.translate(m.x,m.y-j-(din?din.q*26:m.walk?0:seatUp(m.x,m.y)));
   x.rotate(m.walk?Math.sin(now/95)*.09:0);
   if(sdTurn(h.k,m.dir))x.scale(-1,1);
   if(m.walk)NAP.at=Math.max(NAP.at,performance.now());
   const nz=m.walk?'':napMe();
   napPose(x,nz,t,0);
   x.drawImage(a,b*napFr(nz,t,0,(t*.31)%1<.05?2:kn?Math.floor(t*2.4)%2:0),0,b,a.height,BOX[0]*.5,BOX[1]*.5,BOX[2]*.5,BOX[3]*.5);
   x.restore();
   napFx(x,nz,m.x+9,m.y-56,t,0)
  }
 ]),lab.push([S.town?.n||S.me.name||'나',m.x,m.y+17,12.5,'#C24D6B','#fff']);
 coDraw(x,I,lab,see,t,dt,now);
 lvDraw(x,I,lab,see,t,dt,now);
 I.sort((a,b)=>a[0]-b[0]);
 for(const i of I)i[1]();
 dxPop(x,img);
 if(m.walk&&t&&now-(T.dst||0)>170){T.dst=now;(T.du||=[]).push([m.x-(m.dir||0)*6,m.y+2,now]);if(T.du.length>6)T.du.shift()}
 for(const[a,b,s]of T.du||[]){const q=(now-s)/420;if(q<1){x.globalAlpha=(1-q)*.5;x.fillStyle='#fff';x.save();x.translate(a,b-q*5);x.scale(2+q*5,2+q*5);x.fill(M.pf[(s|0)%3]);x.restore();x.globalAlpha=1}}
 if(T.tap&&now-T.tap.t<500){
  const q=(now-T.tap.t)/500;
  x.strokeStyle='#fff';
  x.globalAlpha=1-q;
  x.lineWidth=4;
  x.beginPath();
  x.ellipse(T.tap.x,T.tap.y,8+q*16,5+q*9,0,0,7);
  x.stroke();
  x.globalAlpha=1
 }
 // 밤이면 푸르게, 뜨는 집 창문은 환하게
 if(DT.o!='#ffffff')tint(DT.o,1);
 if(DT.l>.05){
  x.globalAlpha=Math.min(1,DT.l);
  for(const[X,Y,R=62]of glow){
   const g=x.createRadialGradient(X,Y,4,X,Y,R);
   g.addColorStop(0,'#FFE89Acc');
   g.addColorStop(.25,'#FFD97a66');
   g.addColorStop(1,'#FFD97a00');
   x.fillStyle=g;
   x.fillRect(X-R,Y-R,R*2,R*2)
  }
  x.globalAlpha=1
 }
 daySky(x,DT,t,x0,y0,T.vw,T.vh);
 mmDraw(now);
 campMood(x,cm,t,dt);
 x.setTransform(1,0,0,1,-x0*k,-y0*k);
 const ml=lab.find(l=>l[4]=='#C24D6B'&&l[3]==12.5);
 if(ml){
  const W=l=>txW(x,l[0],l[3]*.86)/2+9;
  for(const l of lab)if(l!=ml&&l[3]>=15&&Math.abs(l[1]-ml[1])<W(l)+W(ml)+2&&Math.abs(l[2]-ml[2])<(l[3]+12.5)*.8+1)ml[2]=l[2]+(l[3]+12.5)*.8+2
 }
 for(const l of lab)pill(x,k,...l);
 ttlAll(x,k,[{k:S.tt?.on,X:m.x,y:ml?ml[2]:m.y+17,me:1},...[...LV.m.values()].filter(o=>o.h).map(o=>({k:o.h.tt,X:o.x,y:o.y+17}))],lab);
 tagDraw(x,k);
 coBub(x);
 tkDraw(x,now);
 const f=cellAt(x0+T.vw/2,y0+T.vh/2);
 if(T.camp==null&&(f<0||isWood(f))&&f!=T.f){T.f=f;const b=$('.tw1 b');if(b)b.textContent=woodN(f)}
 if(T.camp==null){campNear(cm,m);if(cm&&cm[0]<92&&!T.arm&&T.camp==null&&!near)near=[cm[0],cm[3],'c',{id:'c'+cm[1],n:CAMPS[cm[1]].n}]}else near=null;
 const e=$('.twe'),nk=near?near[1]+':'+near[2]+(near[3]?.id||''):'';
 if(e&&e.dataset.k!=nk){
  e.dataset.k=nk;
  T.near2=near;
  e.hidden=!near||!!(near[3]&&near[2]!='c'&&near[2]!='t'&&near[3].id==S.town?.id);
  if(near)e.textContent=near[3]?near[2]=='c'?'같이 앉기':near[2]=='t'?'나무 보기':near[2]=='b'?'벤치에 앉기':near[2]=='e'?'교실 들어가기':near[2]=='n'?'정보원 보기':near[2]=='q'?'퀴즈 풀기':(near[3].id==S.town?.id?'내 집':fkN(near[3])+'네')+' 들어가기':S.town?'여기로 이사하기':'여기 살기'
 }
 T.nr=near;
 // 이웃집 문 앞에 멈춰 서면 그 방을 미리 받아 둔다. 한 번 멈출 때 한 번만
 if(!near||typeof near[2]!='number'||!near[3]||near[3].id==S.town?.id||m.walk||T.path.length||T.camp!=null)T.ns='';
 else if(T.ns!=nk){T.ns=nk;T.nt=now}
 else if(T.nt&&now-T.nt>350){T.nt=0;doorPre(near[3])}
 const fd=din?0:T.fade;
 if(fd>0){
  x.setTransform(1,0,0,1,0,0);
  x.globalAlpha=Math.min(1,fd);
  x.fillStyle=T.dfd?dayTone().l>.5?'#4A3550':'#FFF1DC':'#FFFAF5';
  x.fillRect(0,0,c.width,c.height);
  x.globalAlpha=1;
  if((T.fade-=dt*(T.dfd?5:2.6))<=0)T.dfd=0
 }
}
// 가만히 있을 때는 덜 그린다: 폰이 덜 일하고 덜 뜨거워진다. 손을 대거나 누가 움직이면 바로 매 화면으로 돌아간다
let twHot=0,twLast=0,twSl=0;
// 지도 고리를 돌린다. 쉬는 중이었으면 바로 깨운다
// 이 파일은 앱 본체(app.js)보다 먼저 읽힌다. 켜지는 도중에 불릴 수 있으니 tab 이 생겼는지부터 본다
const twWake=()=>{if(twSl){clearTimeout(twSl);twSl=0}if(!twRaf&&typeof tab!='undefined'&&tab=='town')twRaf=requestAnimationFrame(twLoop)};
const twBusy=now=>{const m=T.me;if(now<twHot||m.walk||T.path.length||T.joy||T.drag||T.zt!=null||T.follow||T.vx||T.vy||T.fade>0||T.din||T.dout||typeof CO!='undefined'&&CO.path?.length)return 1;for(const o of LV.m.values())if(Math.abs(o.tx-o.x)>1.5||Math.abs(o.ty-o.y)>1.5)return 1;return 0};
function twLoop(now){
 twRaf=0;
 if(tab!='town')return;
 let rest=1;
 if(!document.hidden&&!$('#sheet').open&&!view){
  const b=twBusy(now);
  // 움직일 때: 화면이 1초에 120번 바뀌는 폰에서도 60번까지만 그린다(손가락으로 끌거나 벌릴 때는 다 그린다). 가만히 있을 때: 1초에 20번쯤
  if(b?T.drag||now-twLast>=10:now-twLast>=36){twLast=now;twDraw(now)}
  rest=!b
 }else twT=0;
 // 가만히 있을 때는 장면마다 깨지 않고 0.04초 쉰다. 화면을 누르면 twWake 가 바로 깨운다
 // 앱이 안 보이면 아예 멈춘다(다시 보이면 깨운다). 창이 덮고 있으면 0.25초마다만 살핀다(창이 닫히면 바로 깨운다)
 if(document.hidden)return;
 if(rest)twSl=setTimeout(twNap,$('#sheet').open||view?250:40);
 else twRaf=requestAnimationFrame(twLoop)
}
// 쉬다 깰 때: 창이 아직 덮고 있으면 그리기 고리를 돌리지 않고 0.25초 더 쉰다
function twNap(){
 if(typeof tab!='undefined'&&tab=='town'&&!document.hidden&&($('#sheet').open||view)){twSl=setTimeout(twNap,250);return}
 twSl=0;
 twWake()
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)twWake()});
document.querySelector('#sheet')?.addEventListener('close',()=>{if(twSl)twWake()});
for(const k of['pointerdown','pointermove','wheel','keydown','touchstart'])addEventListener(k,()=>{twHot=performance.now()+1200;if(twSl&&!document.querySelector('#sheet')?.open)twWake()},{passive:true,capture:true});
/* 움직이기: 조이스틱으로 걷거나, 톡 눌러서 보내거나, 밀어서 둘러본다 */
// 집을 돌아가는 길 찾기 (26칸 눈금에서 가장 짧은 길, 꺾임은 펴 준다)
function route(A,B){
 const G=26,
 cl=(a,b)=>{
  const n=Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/9);
  for(let i=1;i<n;i++)if(blocked(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false;
  return true
 };
 if(cl(A,B))return[B];
 const X0=Math.min(A.x,B.x)-260,Y0=Math.min(A.y,B.y)-260,W=Math.ceil((Math.abs(A.x-B.x)+520)/G),H=Math.ceil((Math.abs(A.y-B.y)+520)/G);
 if(W*H>14000)return[B];
 const id=p=>Math.round((p.x-X0)/G)+Math.round((p.y-Y0)/G)*W,
 pt=i=>({x:X0+i%W*G,y:Y0+(i/W|0)*G}),
 s=id(A),
 e=id(B),
 from=new Int32Array(W*H).fill(-1),
 Q=[s];
 from[s]=s;
 for(let q=0;q<Q.length&&from[e]<0;q++){
  const i=Q[q],a=i%W,b=i/W|0;
  for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
   const c=a+u,d=b+v,j=c+d*W;
   if(c<0||d<0||c>=W||d>=H||from[j]>=0)continue;
   if(j!=e){const p=pt(j);if(blocked(p.x,p.y))continue}
   from[j]=i;
   Q.push(j)
  }
 }
 if(from[e]<0)return[B];
 let l=[B],i=from[e];
 while(i!=s){l.unshift(pt(i));i=from[i]}const o=[];
 let c=A;
 while(l.length){let n=0;for(let j=l.length-1;j>0;j--)if(cl(c,l[j])){n=j;break}c=l[n];o.push(c);l=l.slice(n+1)}
 return o
}
function go(X,Y,then){
 const m=T.me;
 X=Math.max(16,Math.min(COLS*CW-16,X));
 Y=Math.max(rowLo()*CH+30,Math.min((rowHi()+1)*CH-10,Y));
 if(!gOp(cellAt(X,Y)))return;
 if(blocked(X,Y))for(let d=8;d<90;d+=8){if(!blocked(X,Y+d)){Y+=d;break}}
 const p=route(m,{x:X,y:Y});
 let L=0,a=m;
 for(const q of p){L+=Math.hypot(q.x-a.x,q.y-a.y);a=q}
 T.path=p;
 T.spd=Math.max(230,L/1.7);
 T.then=then||null;
 T.follow=1;
 T.vx=T.vy=0;
 if(calm.matches){Object.assign(m,p.at(-1));T.path=[{x:m.x,y:m.y}]}
}
// 내가 집 앞에 멈춰 서면 집주인이 옆으로 한 걸음 비켜서 둘이 나란히 보인다
function aside(id,X,Y,m,dt){
 const M=T.as||=new Map(),a=X-m.x,q=!m.walk&&T.camp==null&&Math.abs(Y-m.y)<46&&a>-90&&a<48?48-a:0,o=M.get(id);
 const v=o==null||!dt?q:o+(q-o)*Math.min(1,dt*5);
 M.set(id,Math.abs(v)<.05?0:v);
 (T.ap||=new Map).set(id,[X+v,Y,performance.now()]);
 return v
}
function jump(f,s=-1){
 T.as?.clear();
 if(T.camp!=null){T.camp=null;if(S.town)api('camp',{r:-1}).catch(()=>{});sound();if(tab=='town')townTab()}
 f=Math.max(1,f);
 T.last=Math.max(T.last,f);
 const c=cell(f),d=s>=0?stand(f,s):{x:c.x+vx(CH/2),y:c.y+hy(CW/2)+14};
 T.me={...d,walk:0};
 T.path=[];
 T.then=null;
 T.joy=null;
 T.vx=T.vy=0;
 T.cx=d.x-(T.vw||390)/2;
 T.cy=d.y-(T.vh||700)*.5;
 T.fade=1;
 T.follow=0
}
/* ---------- 문으로 걸어 들어가기 ----------
   문 앞에서 위로 계속 밀면 들어간다. 방을 받는 동안 꼬물이는 문 안으로 사라지고, 손가락은 방으로 넘어간다(T.give → room.js).
   움직이는 동안 지도를 다시 그리지 않는다: 그려 둔 화면 한 장을 문을 가운데로 키우고(나올 때는 줄이고), 문 안의 불빛 같은 덮개(.twv)를 덮는다.
   이 둘은 화면 장치가 혼자 움직여 줘서, 그동안 방을 그리느라 바빠도 끊기지 않는다 */
// 들어갈 것 같은 집은 미리 받아 방까지 그려 둔다: 집을 눌러 걸어가는 동안, 들어가기 단추에 손이 닿을 때, 문 앞에 멈춰 섰을 때, 문 쪽으로 밀 때
function doorPre(h){
 const n=performance.now(),p=T.pre;
 if(p?.id==h.id&&n-p.t<6e4&&!(h.id==S.town?.id&&HS?.at===0))return p;
 const q=T.pre={id:h.id,t:n,p:hsGet(h.id,1)};
 q.p.then(r=>{if(T.pre==q)rmPre(r,1)},()=>{if(T.pre==q)T.pre=null});
 return q
}
function doorIn(f,s,h){
 if(T.din||T.camp!=null)return;
 const l=lot(f,s),d=T.din={x:l.x,y:l.y-2,q:0,t:performance.now()};
 T.zt=T.dout=null;
 T.follow=T.vx=T.vy=0;
 hap(8);
 fx('door');
 doorMv(d);
 doorPre(h).p.then(async r=>{
  const b=rmPre(r,1),w=(calm.matches?0:DOOR_MS+10)-(performance.now()-d.t);
  if(w>0)await new Promise(r=>setTimeout(r,w));
  rmPre(r);
  await Promise.race([b,new Promise(r=>setTimeout(r,900))]);
  if(T.din!=d)return;
  if(tab!='town'||view||$('#sheet').open)return doorEnd();
  const j=T.give?.()||null;
  T.dno=1;
  HS=r;
  if(T.pre)T.pre.used=1;
  house(h.id,1,{hand:r.mine||r.pal==1?j:null});
  doorEnd()
 }).catch(e=>{if(T.din==d){doorEnd();T.dno=1;oops(e)}})
}
const DOOR_MS=200,c01=v=>Math.max(0,Math.min(1,v));
function doorMv(d,out){
 const c=$('.town canvas');
 doorOff();
 if(!c)return;
 const v=document.createElement('div'),nt=dayTone().l>.5;
 v.className='twv';
 v.style.cssText=nt?'--fd:#4A3550;color:#FFF1DC':'--fd:#FFF1DC;color:#6b3a4a';
 // 방을 받는 데 오래 걸리면 알려 준다
 if(!out)v.innerHTML='<p>문을 열고 있어요</p>';
 c.parentNode.append(v);
 c.style.transformOrigin=`${(d.x-T.cx)*T.u}px ${(d.y-T.cy)*T.u}px`;
 T.dan=[v.animate(out?[{opacity:1},{opacity:0}]:[{opacity:0},{opacity:1}],{duration:out?200:90,delay:out?0:110,fill:'both'})];
 if(!calm.matches)T.dan.push(c.animate(out?[{transform:'scale(1.25)'},{transform:'scale(1)'}]:[{transform:'scale(1)'},{transform:'scale(1.35)'}],{duration:out?260:DOOR_MS,easing:out?'cubic-bezier(.33,1,.68,1)':'cubic-bezier(.11,0,.5,0)',fill:out?'none':'forwards'}))
}
function doorOff(){for(const a of T.dan||[])a.cancel();T.dan=null;$('.twv')?.remove()}
function doorEnd(){
 const d=T.din;
 if(!d&&!T.dout)return;
 T.fade=!d||$('#sheet').open?1:c01((performance.now()-d.t-110)/90);
 T.dfd=1;
 T.din=T.dout=null;
 T.follow=1;
 doorOff()
}
// 방에서 나온 때: 문에서 물러나며 마을이 나타난다. 마을을 한 번 그린 다음에 doorMv(T.dout,1)로 움직인다
function doorOut(f,s){
 const l=lot(f,s);
 T.fade=T.dfd=0;T.dno=1;
 T.dout={x:l.x,y:l.y-2,t:performance.now()}
}
function doorTick(now,dt){
 const d=T.din,n=T.nr,j=T.joy,o=T.dout;
 if(o&&now-o.t>=270){T.dout=null;T.follow=1;doorOff()}
 if(d){
  // 기다리는 동안 아래로 당기면 그만둔다
  if(j&&j.y>.5){doorEnd();T.dno=1;return null}
  d.q=c01((now-d.t)/DOOR_MS);
  return d
 }
 if(!j||j.y>-.2)T.dno=0;
 const m=T.me,l=n&&n[3]&&typeof n[2]=='number'&&T.camp==null&&!T.dno&&lot(n[1],n[2]);
 // 문으로 다가가면 방을 미리 받아 둔다
 if(l&&j&&j.y<-.3&&Math.abs(m.x-l.x)<40&&m.y<l.y+60)doorPre(n[3]);
 if(l&&j&&j.y<-.45&&Math.abs(j.x)<-j.y*1.1&&Math.abs(m.x-l.x)<30&&m.y>=l.y&&m.y<l.y+12){T.dp=(T.dp||0)+dt;if(T.dp>.14){T.dp=0;doorIn(n[1],n[2],n[3])}}else T.dp=0;
 return T.din||null
}
const hitHouse=(X,Y)=>{
 if(cellAt(X,Y)<0)return benchHit(X,Y)||pkbHit(X,Y)||(pkHit(X,Y)?{f:-1,s:'t'}:undefined);
 for(const[f,w]of T.woods){
  const c=cell(f);
  if(X<c.x-20||X>c.x+CW+20||Y<c.y-20||Y>c.y+CH+20)continue;
  for(const b of wbAt(f))if(Math.abs(X-b.x)<46&&Y>b.y-50&&Y<b.y+14)return{f,s:'b',h:{id:b.i}};
  if(Math.abs(X-c.x-QZP[0])<30&&Y>c.y+QZP[1]-98&&Y<c.y+QZP[1]+8)return{f,s:'q'};
  if(Math.hypot((X-c.x-645)/165,(Y-c.y-395)/100)<1)return{f,s:'c'};
  for(let s=0;s<12;s++){
   const l=lot(f,s),h=w.m.get(s),d=stand(f,s);
   if(!h&&lotShut(f,w).has(s))continue;
   if(h&&Math.abs(X-l.x+84)<24&&Y<l.y+66&&Y>l.y)return{f,s,h,mb:1};
   if(Math.abs(X-l.x)<58&&Y<l.y+(h?.w.length?76:30)&&Y>l.y-(h?138:58)||h&&!h.rest&&Math.abs(X-d.x-(T.as?.get(h.id)||0))<26&&Y<d.y+8&&Y>d.y-74)return{f,s,h}
  }
 }
};
const enter=(f,s,h)=>s=='b'?bnSit(h.i):s=='e'?eduSheet():s=='n'?bdSheet():s=='q'?A.qzHub():s=='t'?treeSheet():s=='c'?(S.town?campIn(thk(f),landAt(f)):joinSheet()):h?doorIn(f,s,h):S.town?mvSheet(f,s):joinSheet([f,s]);
const ZMIN=.7,ZMAX=1.6;
// 손가락 사이의 땅이 그대로 붙어 있게 확대한다. 끝에 닿으면 살짝 늘어났다가 돌아온다
function zoomAt(z,px,py){const u=T.u0||1,wx=T.cx+px/T.u,wy=T.cy+py/T.u;T.z=z;T.u=u*z;T.cx=wx-px/T.u;T.cy=wy-py/T.u}
function twPad(c){
 const P=new Map();
 let p=null,g=null;
 const box=()=>c.parentNode.getBoundingClientRect(),
 loc=e=>{const b=box();return[e.clientX-b.left,e.clientY-b.top]},
 at=e=>{const[a,b]=loc(e);return[a/T.u+T.cx,b/T.u+T.cy]},
 soft=z=>z<ZMIN?ZMIN-(ZMIN-z)*.3:z>ZMAX?ZMAX+(z-ZMAX)*.3:z;
 const two=()=>{const[a,b]=[...P.values()];return{d:Math.max(20,Math.hypot(a[0]-b[0],a[1]-b[1])),x:(a[0]+b[0])/2,y:(a[1]+b[1])/2}};
 c.addEventListener('pointerdown',e=>{
  if(P.size>1)return;
  document.activeElement?.closest?.('.chb')&&document.activeElement.blur();
  P.set(e.pointerId,loc(e));
  try{c.setPointerCapture(e.pointerId)}catch(_){}T.vx=T.vy=0;
  T.zt=null;
  if(P.size==2){const q=two();if(p?.mv)jOff();p=null;g={...q,z:T.z};T.drag=1;T.follow=0;return}
  p={id:e.pointerId,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,lt:e.timeStamp,vx:0,vy:0,mv:0}
 });
 // 아무 데나 눌러 끌면 그 자리에 동그라미가 생기고, 멀리 끌면 따라온다. 두 손가락은 확대와 둘러보기
 const JR=40,
 jEl=()=>$('.twj'),
 jOff=()=>{const e=jEl();if(e){e.classList.remove('fl');e.style.left=e.style.top='';$('i',e).style.transform=''}T.joy=null;T.hold=0},
 jAt=e=>{
  p.cx=e.clientX;p.cy=e.clientY;
  const[a,b]=loc(e);
  let dx=a-p.ox,dy=b-p.oy,n=Math.hypot(dx,dy);
  if(n>JR*1.35){const q=1-JR*1.35/n;p.ox+=dx*q;p.oy+=dy*q;dx=a-p.ox;dy=b-p.oy;n=JR*1.35}
  const el=jEl();
  if(el){
   el.classList.add('fl');
   el.style.left=p.ox+'px';
   el.style.top=p.oy+'px';
   const u=Math.min(1,JR*.8/(n||1));
   $('i',el).style.transform=`translate(${dx*u}px,${dy*u}px)`
  }
  if(T.camp!=null&&T.hold)return;
  const z=Math.min(1,n/JR);
  T.joy=z<.14?null:{x:dx/n*z*1.15,y:dy/n*z*1.15}
 };
 c.addEventListener('pointermove',e=>{
  if(!P.has(e.pointerId))return;
  P.set(e.pointerId,loc(e));
  if(g){const q=two();T.cx-=(q.x-g.x)/T.u;T.cy-=(q.y-g.y)/T.u;g.x=q.x;g.y=q.y;zoomAt(soft(g.z*q.d/g.d),q.x,q.y);T.zp=[q.x,q.y];return}
  if(p?.id!=e.pointerId)return;
  if(!p.mv){if(Math.hypot(e.clientX-p.x,e.clientY-p.y)<9)return;p.mv=1;const b=box();p.ox=p.x-b.left;p.oy=p.y-b.top;hap(6)}
  jAt(e)
 });
 const up=e=>{
  if(!P.delete(e.pointerId))return;
  if(g){
   if(!P.size){g=null;T.drag=0;T.zt=Math.max(ZMIN,Math.min(ZMAX,T.z));S.opt.zm=Math.round(T.zt*100)/100;save();if(T.camp!=null)T.follow=1}
   return
  }
  if(p?.id!=e.pointerId)return;
  const q=p;
  p=null;
  if(q.mv)return jOff();
  if(e.type=='pointercancel')return;
  const[X,Y]=at(e);
  if(coHit(X,Y)){hap(6);let o=0;const f=()=>{if(!o){o=1;c.removeEventListener('click',f);coSheet()}};c.addEventListener('click',f);setTimeout(f,400);return}
  const h=hitHouse(X,Y);
  if(T.camp!=null)return;
  T.tap={x:X,y:Y,t:performance.now()};
  hap(6);
  if(h?.s=='b')bnSit(h.h.id);
  else if(h){
   const d=h.mb?{x:lot(h.f,h.s).x-60,y:lot(h.f,h.s).y+68}:h.s=='c'?{x:cell(h.f).x+645,y:cell(h.f).y+470}:h.s=='q'?{x:cell(h.f).x+QZP[0],y:cell(h.f).y+QZP[1]+24}:h.s=='t'?{x:TX,y:TY+44}:h.s=='e'||h.s=='n'?{x:pkbAt(h.s).x,y:pkbAt(h.s).y+28}:front(h.f,h.s);
   if(!h.mb&&h.h&&typeof h.s=='number')doorPre(h.h);
   go(d.x,d.y,()=>h.mb?mailAt(h.h):enter(h.f,h.s,h.h))
  }else go(X,Y)
 };
 c.addEventListener('pointerup',up);
 c.addEventListener('pointercancel',up);
 c.addEventListener('wheel',e=>{
  e.preventDefault();
  T.follow=0;
  T.vx=T.vy=0;
  if(e.ctrlKey){const[a,b]=loc(e);zoomAt(Math.max(ZMIN,Math.min(ZMAX,T.z*Math.exp(-e.deltaY*.01))),a,b);S.opt.zm=T.z;return}
  T.cx+=e.deltaX/T.u;
  T.cy+=e.deltaY/T.u
 },{passive:false});
 const K=new Set(),
 dirs={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]},
 kj=()=>{let a=0,b=0;for(const q of K){a+=dirs[q][0];b+=dirs[q][1]}const n=Math.hypot(a,b);T.joy=n?{x:a/n,y:b/n}:null};
 c.addEventListener('keydown',e=>{if(dirs[e.key]){e.preventDefault();K.add(e.key);kj()}else if(e.key=='Enter'&&T.near2)WA.twEnter()});
 c.addEventListener('keyup',e=>{if(K.delete(e.key))kj()});
 c.addEventListener('blur',()=>{K.clear();T.joy=null});
 // 조이스틱: 살짝 밀면 천천히, 끝까지 밀면 뛴다
 const J=$('.twj'),N=$('.twj i');
 let j=null,jl=[0,0];
 const mv=e=>{
  jl=[e.clientX,e.clientY];
  if(T.camp!=null&&T.hold)return;
  const b=J.getBoundingClientRect(),R=b.width/2;
  let a=e.clientX-b.left-R,d=e.clientY-b.top-R;
  const n=Math.hypot(a,d),z=Math.min(1,n/(R*.8));
  if(n>R*.62){a*=R*.62/n;d*=R*.62/n}N.style.transform=`translate(${a}px,${d}px)`;
  T.joy=z<.16?null:{x:a/(Math.hypot(a,d)||1)*z*1.15,y:d/(Math.hypot(a,d)||1)*z*1.15}
 },
 off=e=>{if(e.pointerId!=j)return;j=null;T.joy=null;T.hold=0;N.style.transform=''};
 J.addEventListener('pointerdown',e=>{if(j!=null)return;e.preventDefault();j=e.pointerId;T.hold=0;try{J.setPointerCapture(j)}catch(_){}hap(6);mv(e)});
 J.addEventListener('pointermove',e=>{if(e.pointerId==j)mv(e)});
 for(const q of['pointerup','pointercancel','lostpointercapture'])J.addEventListener(q,off);
 // 누르고 있던 손가락을 방으로 넘긴다: {id, 지금 자리, 기운 정도}
 T.give=()=>{
  const v=T.joy||{x:0,y:0},o=j!=null?{id:j,x:jl[0],y:jl[1]}:p?.mv?{id:p.id,x:p.cx,y:p.cy}:null;
  P.clear();
  p=g=null;
  j=null;
  T.drag=0;
  N.style.transform='';
  K.clear();
  jOff();
  return o&&{...o,vx:v.x/1.15,vy:v.y/1.15}
 };
 // 방에서 나올 때 손가락을 돌려받는다
 T.take=h=>{
  const b=box();
  P.clear();
  P.set(h.id,[h.x-b.left,h.y-b.top]);
  try{c.setPointerCapture(h.id)}catch(_){return void P.clear()}
  p={id:h.id,x:h.x,y:h.y,mv:1,ox:h.x-b.left-h.vx*JR,oy:h.y-b.top-h.vy*JR};
  jAt({clientX:h.x,clientY:h.y})
 }
}
const TIC={
 talk:'<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.500 3.500V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 11h.1M12 11h.1M16 11h.1"/>',
 map:'<path d="M9 4L3.500 6v14L9 18l6 2l5.500-2V4L15 6zM9 4v14M15 6v14"/>',
 pal:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 19.500q.5-6 6.500-6t6.500 6M15.500 4.800a3.500 3.500 0 0 1 0 6.400M18 14q3 1.300 3.500 5.500"/>',
 tree:'<path d="M12 21v-7M8 21h8M7.500 14.500a4.500 4.500 0 0 1-1.500-8.700a6 6 0 0 1 11.600-.3a4.500 4.500 0 0 1-1.100 9z"/>',
 hut:'<path d="M4 11l8-7l8 7M6 9.500V20h12V9.500M10 20v-5h4v5"/>',
 smile:'<circle cx="12" cy="12" r="8.500"/><path d="M8.500 14q3.500 3.500 7 0M9 9.500v.1M15 9.500v.1"/>',
 up:'<path d="M14 4h5v16h-5M10 8l-4 4l4 4M6 12h9"/>',
 play:'<path d="M8 5.500v13l10.500-6.500z" fill="currentColor"/>',
 stop:'<rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/>',
 plus:'<path d="M12 5.500v13M5.500 12h13"/>',
 minus:'<path d="M5.500 12h13"/>'
},
ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${TIC[n]}</svg>`;
const landAt=f=>decoOf(f).find(d=>d.t=='land');
function townTab(){
 const j=S.town;
 $('#view').innerHTML=`<div class="town"><canvas tabindex="0" role="application" aria-label="뜨숲 마을. 화살표로 걷고 엔터로 가까운 집에 들어가요"></canvas><div class="twj" aria-hidden="true"><i></i></div><button class="btn main twe" data-a="twEnter" hidden></button><div class="tw1"><b>${woodN(T.f||j?.f||1)}</b><small class="lvn" ${LV.n?'':'hidden'}>${lvSay()}</small></div><button class="mm" data-a="twMap" aria-label="숲 지도 열기"><canvas aria-hidden="true"></canvas></button><button class="gear twh" data-a="twHere" aria-hidden="true" tabindex="-1"></button><button class="cob" data-a="coS" aria-label="코코에게 물어보기">${coS()}</button><button class="cob dxb" data-a="dxS" aria-label="주운 것 도감">${dxIc()}<i class="dot" ${S.dxn?'':'hidden'}></i></button><button class="cob snb" data-a="snd" aria-label="뜨면서 듣는 소리"><svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg></button><div class="twb"><button class="fb mpb" data-a="twMap">${ic("map")}지도</button><button class="fb tgo" data-a="trGo" aria-label="중앙코코나무 보러 가기">${ic("tree")}나무</button><button class="fb" data-a="twPals">${ic("pal")}뜨친<i class="dot rqn" hidden></i></button><button class="fb fbt" data-a="tkOpen" aria-label="말하기">${ic("talk")}<i class="dot tkn" ${TK.nw?'':'hidden'}></i></button><button class="fb pri" data-a="twHome">${ic("hut")}${j?'내 집<i class="dot" hidden></i>':'이사 오기'}</button></div></div>`;
 twPad($('.town canvas'));
 $('.twe').addEventListener('pointerdown',()=>{const n=T.near2;if(n&&n[3]&&typeof n[2]=='number')doorPre(n[3])});
 $('.town [data-a=twHome]').addEventListener('pointerdown',()=>{if(S.town)doorPre(S.town)});
 // 소리 장치를 처음 여는 데 잠깐 멈칫한다. 걷기 시작하는 순간이 아니라 가만히 있을 때 미리 열어 둔다
 setTimeout(()=>{if(tab=='town'&&!AC&&fxOn()&&!S.opt.cq&&navigator.userActivation?.hasBeenActive)try{ac()}catch(e){}},700);
 paint($('.cob'));
 paint($('.dxb'));
 T.told=0;
 twT=0;
 twSize();
 if(!T.me){T.last=Math.max(8,j?.f||1);jump(j?.f||1,j?j.s:-1)}
 if(T.gift!=null)twDot(T.gift);
 palN(T.rq);
 twWake();
 if(T.camp!=null)return campUI();
 if(!S.opt.tw){S.opt.tw=1;save();toast('화면을 누른 채 끌면 걸어가요. 두 손가락으로 확대해요')}
 campsGet()
}
