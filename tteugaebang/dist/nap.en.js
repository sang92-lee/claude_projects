/* ---------- 하루의 리듬: 밤이면 졸고, 자고, 아침이면 기지개를 켠다 ---------- */
// zz 자는 중, sl 꾸벅꾸벅, up 막 일어남, '' 깨어 있음. 꼬물이마다 조금씩 다른 시간에 잔다
const NAP={at:0,ck:0,lt:0,sl:0};
function napMin(){const d=new Date();return d.getHours()*60+d.getMinutes()}
// awake: 뜨는 중이거나 방금 움직인 사람. 밤에도 재우지 않고 졸려하기만 한다
function napOf(seed=0,awake){
 const m=(napMin()+(seed*37%49)-24+1440)%1440;
 if(m>=1380||m<390)return awake?'sl':'zz';
 if(m>=1290)return'sl';
 if(m<480)return'up';
 return m>=810&&m<860&&seed%3==1?'sl':''
}
const napIdle=()=>performance.now()-NAP.at;
// 내 꼬물이: 가만히 두면 잠들고, 건드리면 깬다
const napMe=()=>{
 if(S.timer)return napOf(0,true)=='sl'&&napIdle()>12000?'sl':'';
 const n=napOf(0,true);
 return n=='sl'&&napOf(0)=='zz'?napIdle()>9000?'zz':napIdle()<2500?'':'sl':n=='sl'&&napIdle()<2500?'':n
};
{
 const w=()=>{
  const was=NAP.at&&NAP.zz;
  NAP.at=performance.now();
  NAP.zz=0;
  if(was&&tab=='home'&&!view&&!S.timer&&solo())setTimeout(()=>say('me',pickOne(['Mmm… I wasn\'t sleeping!','Yawn, you\'re here?','I was knitting in my dreams too'])),250)
 };
 addEventListener('pointerdown',w,true);
 addEventListener('keydown',w,true);
 NAP.at=-1e5
}
// 졸 때는 고개가 천천히 내려가다 화들짝 든다
const napDip=(t,ph)=>{const q=(t*.17+ph*.31)%1;return q<.5?0:q<.92?(q-.5)/.42:(1-q)/.08};
const napFr=(n,t,ph,fr)=>n=='zz'?2:n=='sl'?napDip(t,ph)>.22?2:fr:n=='up'&&(t*.4+ph)%1<.2?2:fr;
// 그림을 기울이고 숨 쉬게 한다. 발밑을 가운데로 두고 부른다
function napPose(x,n,t,ph){
 if(n=='zz'){x.rotate(.055*(Math.floor(ph)%2?1:-1));x.scale(1+Math.sin(t*1.1+ph)*.012,.965+Math.sin(t*1.1+ph)*.022)}else if(n=='sl'){const d=napDip(t,ph);x.rotate(d*.1*(Math.floor(ph)%2?1:-1));x.scale(1,1-d*.03)}else if(n=='up'){const q=Math.max(0,Math.sin(t*.7+ph))**4;x.scale(1-q*.05,1+q*.09)}
}
// 떠오르는 글자(z, 하암, 짠…)는 장면마다 크기가 달라서, 테두리 글자를 그때그때 그리면 무겁다(밤에 다들 잘 때 화면 일이 낮의 다섯 배였다).
// 글자·크기마다 한 번 그려 두고 붙인다. 크기는 12%씩 계단을 두어(쓸 크기보다 같거나 조금 크게) 줄여 붙이니 모양이 예전과 같다.
// 왼쪽 칸에 테두리, 오른쪽 칸에 속을 따로 그려 둔다. 흐려질 때 예전처럼 테두리와 속이 따로 옅어지게.
// 글꼴(Jua)이 늦게 오면: 도착한 글꼴이 몇 벌인지 1초에 한 번 세어서(도착 알림 loadingdone 은 아이폰에서 안 온다), 수가 달라졌으면 새로 그려 둔다
const NTX=new Map();
let ntxG=0,ntxAt=-1e9;
function napTx(x,s,X,Y,z,a){
 if(a<=0)return;
 const m=x.getTransform(),q=Math.ceil(Math.log2(Math.min(300,Math.max(6,z*(Math.hypot(m.a,m.b)||1))))*6),key=q+'|'+s,now=performance.now();
 if(now-ntxAt>1000){
  ntxAt=now;
  let n=0;
  try{for(const f of document.fonts)if(f.status=='loaded')n++}catch(e){}
  ntxG=n
 }
 let c=NTX.get(key);
 if(c&&c.g!=ntxG)c=null;
 if(!c){
  const F=2**(q/6),ft=`${F}px Jua,sans-serif`;
  // 이 글자에 쓸 글꼴 조각이 아직 안 왔으면 부른다(오면 위에서 알아채고 새로 그린다)
  try{document.fonts.load(ft,s).catch(()=>{})}catch(e){}
  c=document.createElement('canvas');
  let g=c.getContext('2d');
  g.font=ft;
  const W=Math.ceil(g.measureText(s).width+F*.7);
  c.width=W*2;
  c.height=Math.ceil(F*1.8);
  g=c.getContext('2d');
  g.font=ft;
  g.textAlign='center';
  g.textBaseline='middle';
  g.lineJoin='round';
  g.lineWidth=F*.3;
  g.strokeStyle='#FFFDF8';
  g.strokeText(s,W/2,c.height/2);
  g.fillStyle=s=='z'?'#7D6BA8':'#C24D6B';
  g.fillText(s,W*1.5,c.height/2);
  c.F=F;
  c.W=W;
  c.g=ntxG;
  if(NTX.size>80)NTX.clear();
  NTX.set(key,c)
 }
 const k=z/c.F,W=c.W,H=c.height,w=W*k,h=H*k,g0=x.globalAlpha;
 x.globalAlpha=Math.min(1,a);
 x.drawImage(c,0,0,W,H,X-w/2,Y-h/2,w,h);
 x.drawImage(c,W,0,W,H,X-w/2,Y-h/2,w,h);
 x.globalAlpha=g0
}
// 머리 위로 떠오르는 z, 아침 하품
function napFx(x,n,X,Y,t,ph,z=1){
 if(n=='zz')for(let i=0;i<3;i++){const q=t?(t*.24+ph*.2+i/3)%1:.25+i*.25;napTx(x,'z',X+(7+q*16+Math.sin(q*6+i)*3)*z,Y-q*30*z,(9+q*8)*z,q<.15?q/.15:(1-q)*2.2)}
 else if(n=='sl'){const d=napDip(t,ph);if(d>.35)napTx(x,'z',X+(9+d*7)*z,Y-d*13*z,11*z,(d-.35)*3)}
 else if(n=='up'){const q=Math.max(0,Math.sin(t*.7+ph))**4;napTx(x,'Yawn',X,Y-9*z,12*z,q*1.6-.3)}
}
// 자는 동안에는 바늘도 쉰다. 깨면 멈춘 데서 이어 뜬다
function napCk(t,n){const d=Math.max(0,Math.min(.2,t-NAP.lt));NAP.lt=t;NAP.ck+=n=='zz'?0:d*(n=='sl'?1-.92*napDip(t,0):1);return t?NAP.ck+.001:0}
/* ---------- 마을의 하루: 새벽, 아침, 낮, 노을, 밤 ---------- */
// g 땅 색, o 서 있는 것들의 색(더 옅게), l 창문 불빛, mi 안개, ra 햇살, fl 반딧불, cl 구름 그림자
const TONE={
 밤:['#BDC2EA','#E0E3F8',1,0,0,1,0],
 새벽:['#D2DBF2','#EBEFFB',.45,1,0,.15,0],
 아침:['#FFF3DA','#FFFAEF',0,.3,1,0,.2],
 낮:['#FFFFFF','#FFFFFF',0,0,0,0,1],
 노을:['#FFDDC8','#FFF1E7',.3,0,.55,0,.2],
 땅거미:['#DACCEE','#EFE8F8',.9,0,0,.5,0]
};
function sunAt(){const u=wx?.n==loc().n?wx:{};return[u.r||400,u.s||1090]}
function dayKeys(){
 const[R,Z]=sunAt();
 return[[0,'밤'],[R-95,'밤'],[R-40,'새벽'],[R-10,'새벽'],[R+35,'아침'],[R+110,'아침'],[R+190,'낮'],[Z-100,'낮'],[Z-35,'노을'],[Z-5,'노을'],[Z+25,'땅거미'],[Z+80,'밤'],[1441,'밤']]
}
function dayTone(){
 const m=napMin(),
 K=dayKeys(),
 i=Math.max(0,K.findIndex(k=>k[0]>m)-1),
 a=TONE[K[i][1]],
 b=TONE[K[i+1][1]],
 q=(m-K[i][0])/(K[i+1][0]-K[i][0]),
 n=j=>a[j]+(b[j]-a[j])*q;
 return{n:q<.5?K[i][1]:K[i+1][1],g:mix(a[0],b[0],q),o:mix(a[1],b[1],q),l:n(2),mi:n(3),ra:n(4),fl:n(5),cl:n(6)}
}
// 낮에는 구름 그림자가 땅 위를 천천히 지나간다
function dayGround(x,P,t){
 if(P.cl<.05)return;
 const X=T.cx,Y=T.cy;
 for(let i=0;i<4;i++){
  const W=900,H=760,wx0=((i*397+t*9)%W+W)%W,px=X-220+(((wx0-X)%W)+W)%W,py=Y-140+(((i*251-Y)%H)+H)%H;
  x.fillStyle=`rgba(58,74,44,${.075*P.cl})`;
  for(const[a,b,r]of[[0,0,74],[62,8,54],[-58,10,48],[14,-22,50]]){x.beginPath();x.ellipse(px+a,py+b,r,r*.42,0,0,7);x.fill()}
 }
}
function daySky(x,P,t,x0,y0,vw,vh){
 if(P.ra>.03){
  x.save();
  for(let i=0;i<4;i++){
   const X=x0+vw*(.02+i*.27)+Math.sin(t*.12+i)*10,w=34+i%2*22,g=x.createLinearGradient(0,y0,0,y0+vh*.8);
   g.addColorStop(0,`rgba(255,240,190,${.3*P.ra})`);
   g.addColorStop(1,'rgba(255,240,190,0)');
   x.fillStyle=g;
   x.beginPath();
   x.moveTo(X,y0-10);
   x.lineTo(X+w,y0-10);
   x.lineTo(X+w-vh*.34,y0+vh*.8);
   x.lineTo(X-vh*.34-20,y0+vh*.8);
   x.fill()
  }
  x.restore()
 }
 if(P.mi>.03)for(let i=0;i<5;i++){
  const W=vw+420,X=x0-210+(((i*233+t*(6+i)-x0*.9)%W)+W)%W,H=vh+160,Y=y0-80+(((i*191-y0)%H)+H)%H;
  x.save();
  x.translate(X,Y);
  x.scale(1,.3);
  const g=x.createRadialGradient(0,0,10,0,0,190);
  g.addColorStop(0,`rgba(245,248,255,${.5*P.mi})`);
  g.addColorStop(1,'rgba(245,248,255,0)');
  x.fillStyle=g;
  x.beginPath();
  x.arc(0,0,190,0,7);
  x.fill();
  x.restore()
 }
 if(P.fl>.05)for(let i=0;i<16;i++){
  const W=vw+80,
  H=vh+80,
  X=x0-40+(((i*131.7+Math.sin(t*.31+i*2)*26-x0)%W)+W)%W,
  Y=y0-40+(((i*217.3+Math.cos(t*.27+i)*20-y0)%H)+H)%H,
  a=P.fl*(t?Math.max(0,Math.sin(t*1.1+i*1.9)):.6);
  x.fillStyle=`rgba(255,240,150,${a*.24})`;
  x.beginPath();
  x.arc(X,Y,9,0,7);
  x.fill();
  x.fillStyle=`rgba(255,250,205,${a})`;
  x.beginPath();
  x.arc(X,Y,2.400,0,7);
  x.fill()
 }
}

// 벽 색 이름 (저장된 값은 한국어 그대로, 보여주는 말만 바뀐다)
const WALLN=['Apricot','Cream','Sage','Evening blue'];
