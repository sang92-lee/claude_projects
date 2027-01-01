/* ---------- 창밖: 지금 시간과 지금 날씨 ---------- */
const CITY=window.CITYW||[['서울',37.57,126.98],['수원',37.26,127.03],['인천',37.46,126.71],['강릉',37.75,128.88],['대전',36.35,127.38],['대구',35.87,128.6],['광주',35.16,126.85],['부산',35.18,129.08],['제주',33.5,126.53]];
let wx=null;
try{wx=JSON.parse(localStorage.getItem('tteu-wx'))}catch(e){}
const loc=()=>S.opt.loc||LOC0,wxOk=()=>wx&&wx.n==loc().n&&Date.now()-wx.t<3*36e5;
const skyNow=()=>S.room.sky!='auto'?S.room.sky:!wxOk()?'clear':(c=>c<1?'clear':c<3?'few':c<4?'cloud':c<50?'fog':c>94?'storm':/^(7[1-7]|8[56])$/.test(c)?'snow':'rain')(wx.c);
// 해 뜨고 지는 때에 맞춘다 (모르면 흔한 시각으로)
function skyHour(){
 const d=new Date(),m=d.getHours()*60+d.getMinutes(),u=wx?.n==loc().n?wx:{},R=u.r||400,Z=u.s||1090;
 return m<R-30||m>Z+30?22:m<R+50?7:m>Z-60?18:12
}
let wxB=0;
async function weather(){
 if(S.room.sky!='auto'||wxB||wx&&wx.n==loc().n&&Date.now()-wx.t<18e5)return;
 wxB=1;
 const l=loc();
 try{
  const j=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${l.la}&longitude=${l.lo}&current=temperature_2m,weather_code&daily=sunrise,sunset&timezone=auto&forecast_days=1`,{signal:AbortSignal.timeout?.(8000)})).json(),
  hm=v=>{const[h,m]=v.split('T')[1].split(':');return h*60+ +m};
  wx={n:l.n,t:Date.now(),c:j.current.weather_code,d:Math.round(j.current.temperature_2m),r:hm(j.daily.sunrise[0]),s:hm(j.daily.sunset[0])};
  localStorage.setItem('tteu-wx',JSON.stringify(wx));
  if(tab=='home')room()
 }catch(e){}wxB=0;
 if(loc().n!=l.n)weather()
}
let skK='';
setInterval(()=>{
 if(document.hidden)return;
 weather();
 if(T.camp==null&&(S.timer||S.opt.sr)&&play.amb&&play.amb.id!=ambNow())sound();
 const k=skyHour()+skyNow();
 if(skK&&k!=skK&&tab=='home'&&!view)room();
 skK=k
},30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){weather();if(tab=='home'&&!view&&S.projects)room()}});
// 창밖에 내리는 비와 눈
function fallDraw(x,k,t,nt){
 const w=skyNow();
 if(!t||!/rain|snow|storm/.test(w))return;
 const T=G.E-352;
 x.save();
 x.beginPath();
 x.moveTo(115*k,(T+158)*k);
 x.lineTo(115*k,(T+82)*k);
 x.quadraticCurveTo(115*k,(T+10)*k,195*k,(T+10)*k);
 x.quadraticCurveTo(275*k,(T+10)*k,275*k,(T+82)*k);
 x.lineTo(275*k,(T+158)*k);
 x.closePath();
 x.clip();
 const R=rnd(4),sn=w=='snow';
 for(let i=0;i<(sn?44:58);i++){
  const a=R(),b=R(),v=R(),y=T+(b*160+t*(sn?14+v*14:170+v*80))%160,X=115+(a*170+(sn?Math.sin(t*.8+i)*5:-(y-T)*.12)+170)%170;
  if(sn){x.beginPath();x.arc(X*k,y*k,(1+v*1.7)*k,0,7);x.fillStyle='#fff';x.fill()}else{x.beginPath();x.moveTo(X*k,y*k);x.lineTo((X-1.4)*k,(y+8+v*4)*k);x.strokeStyle=nt?'#C5D4F2AA':'#ffffffC8';x.lineWidth=1.3*k;x.stroke()}
 }
 if(w=='storm'&&t%9<.18){x.fillStyle='#FFF6D0AA';x.fillRect(100*k,T*k,190*k,170*k)}
 x.strokeStyle=skyHour()==22?'#7A5C86':skyHour()==18?'#F9DDC4':'#FFF8EC';
 x.lineWidth=6*k;
 x.beginPath();
 x.moveTo(195*k,T*k);
 x.lineTo(195*k,(T+158)*k);
 x.moveTo(112*k,(T+88)*k);
 x.lineTo(278*k,(T+88)*k);
 x.stroke();
 x.restore()
}
// 벽시계
// 선반 높이: 위쪽 단추 줄에 가리지 않게 내린다. 벽이 낮아 시계까지 둘 자리가 없으면 예전 자리(화면 위쪽 밖)에 둔다
const shfY=()=>{const a=G.E-268,b=Math.max(a,G.T+30);return b+67>G.E-40?a:b};
const CLK=()=>({x:48,y:Math.max(G.E-218,shfY()+38),r:29});
// 벽시계: 초침이 1초에 한 번 움직이므로 1초에 한 번만 새로 그리고, 그 사이 장면에는 그려 둔 것을 붙인다
let CKC=null;
function clockDraw(x,k){
 const c=CLK(),n=skyHour()==22,d=new Date(),al=typeof alOns=='function'&&alOns()[0],am=al&&al.at-d<432e5?al.m%720:-1,
 R=Math.ceil((c.r+6)*k),ox=Math.round(c.x*k)-R,oy=Math.round(c.y*k)-R,key=k+'|'+c.x+'|'+c.y+'|'+c.r+'|'+n+'|'+am+'|'+Math.floor(d/1000);
 if(!CKC||CKC.key!=key){
  CKC||=document.createElement('canvas');
  CKC.width=CKC.height=R*2+2;CKC.key=key;
  const g=CKC.getContext('2d');
  g.translate(-ox,-oy);
  clock0(g,k,c,n,d)
 }
 x.drawImage(CKC,ox,oy)
}
function clock0(x,k,c,n,d){
 const s=d.getSeconds(),m=d.getMinutes()+s/60,h=d.getHours()%12+m/60;
 x.save();
 x.translate(c.x*k,c.y*k);
 x.scale(k,k);
 x.fillStyle='#2b142033';
 x.beginPath();
 x.arc(1.5,3,c.r+1,0,7);
 x.fill();
 x.fillStyle=n?'#8A5C46':'#B98258';
 x.beginPath();
 x.arc(0,0,c.r,0,7);
 x.fill();
 x.fillStyle=n?'#F7E3CF':'#FFF8EC';
 x.beginPath();
 x.arc(0,0,c.r-4.5,0,7);
 x.fill();
 x.lineCap='round';
 const al=typeof alOns=='function'&&alOns()[0];
 if(al&&al.at-d<432e5){const a=al.m%720*Math.PI/360;x.fillStyle='#F2B84B';x.beginPath();x.arc(Math.sin(a)*20.5,-Math.cos(a)*20.5,3.4,0,7);x.fill()}
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6,q=i%3==0;
  x.strokeStyle=q?'#7A4A3C':'#C9A08A';
  x.lineWidth=q?2.2:1.4;
  x.beginPath();
  x.moveTo(Math.sin(a)*(q?17.5:19.5),-Math.cos(a)*(q?17.5:19.5));
  x.lineTo(Math.sin(a)*21.5,-Math.cos(a)*21.5);
  x.stroke()
 }
 const H=(a,l,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(-Math.sin(a)*3,Math.cos(a)*3);x.lineTo(Math.sin(a)*l,-Math.cos(a)*l);x.stroke()};
 H(h*Math.PI/6,11,3.4,'#5A3650');
 H(m*Math.PI/30,17,2.4,'#5A3650');
 H(s*Math.PI/30,18.5,1,'#C24D6B');
 x.fillStyle='#C24D6B';
 x.beginPath();
 x.arc(0,0,2.4,0,7);
 x.fill();
 x.restore()
}
const wxTxt=()=>{
 const n={clear:'맑아요',few:'구름이 조금 있어요',cloud:'흐려요',fog:'안개가 꼈어요',rain:'비가 와요',snow:'눈이 와요',storm:'천둥번개가 쳐요'}[skyNow()];
 return S.room.sky!='auto'?'창밖은 꾸미기에서 고른 날씨예요':wxOk()?`${loc().n} ${wx.d}도, ${n}`:'날씨를 아직 못 받아왔어요'
};
// 뜨기 화면이 아니어도 꾸미기 창이 열려 있으면 미리 보는 그림에 쓸 방을 만든다
async function room(){
 const el=$('.room');
 if(!el&&!$('#sheet #pv'))return;
 if(el)el.dataset.sky=skyHour()==22?'n':'d';
 const my=++roomN,p=cur(),hour=skyHour(),done=S.projects.filter(p=>p.status=='done'&&p.photos?.length).slice(-2).reverse(),fr=[];
 fit();
 const ww=await wallSet().catch(()=>[]);
 const wp=p&&!/^(scarf|etc)$/.test(kindOf(p))?await workSet({...p,pic:''}).catch(()=>null):null;
 if(my!=roomN)return;
 wallW=ww;
 HAND=wp;
 const q=Math.min(3,G.k*dpr()),
 h=Math.ceil(G.E+60),
 o={room:{...S.room,sky:skyNow()},hour,stash:S.yarns.filter(here).map(y=>hex(y.color)),frames:fr,E:G.E,h,sy:Math.round(shfY()),gy:Math.round(Math.max(0,G.T-60))},
 key=JSON.stringify([o.room,hour,o.stash,done.map(d=>d.photos.at(-1)),q,G.E,o.sy,o.gy]);
 if(key!=bgKey){const b=await bake(nest(o),390*q,h*q);if(my!=roomN)return;bg=b;bgKey=key}
 const g=guests(),
 f=await Promise.all(g.map(async g=>({
  ...g,
  art:await sprite(g.k,g.c,{yarn:g.y,cloth:g.s,acc:g.acc,len:g.l,seed:11+g.seat*5,knit:true,hook:g.seat%3==1})
 })));
 const fo=await sprite(S.me.kind,S.me.color,{yarn:pcol(p),cloth:S.me.cloth,acc:S.me.acc,sz:S.me.sz,len:10,seed:3,knit:false,big:true,focus:true,paws:false}),
 fp=await bake(pawOf(S.me.kind,S.me.color,3),90*q,78*q);
 if(my!=roomN)return;
 const dim=c=>{
  if(hour!=22)return c;
  const o=document.createElement('canvas');
  o.width=c.width;
  o.height=c.height;
  const x=o.getContext('2d');
  x.drawImage(c,0,0);
  x.globalCompositeOperation='source-atop';
  x.fillStyle='#4B425922';
  x.fillRect(0,0,o.width,o.height);
  return o
 };
 meArt={fo:dim(fo),fp:dim(fp)};
 folk=f.sort((a,b)=>b.seat-a.seat);
 seatKey=sk();
 talk();
 draw();
 drawPv()
}
let LBS=[];
function label(x,k,s,n,t,me){
 if(!me&&LANG!='ko'){
  t=t.replace(/^(\d+) min$/,'$1m');
  x.font=`700 ${10.4*k}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif`;
  const mx=(s.mx||80)*k-17*k-x.measureText(t).width*.95;
  let m=n;
  while(m.length>2&&x.measureText(m).width>mx)m=m.slice(0,-1).trim();
  if(m!=n)n=m.replace(/.$/,'')+'…'
 }
 x.font=`700 ${10.4*k}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif`;
 const a=x.measureText(n).width;
 x.font=`600 ${9.8*k}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif`;
 let b=x.measureText(t).width,w=a+b+17*k,X=Math.max(3*k,Math.min(387*k-w,s.x*k-w/2)),Y=s.ty*k;
 const h=18*k,bad=()=>LBS.find(q=>X<q[2]+3*k&&X+w>q[0]-3*k&&Y<q[3]+1*k&&Y+h>q[1]-1*k);
 // 겹치면 옆으로, 그래도 겹치면 시간을 떼고 옆으로, 마지막에는 위로
 const slip=()=>{const q=bad();if(!q)return;const L=q[0]-4*k-w,R=q[2]+4*k,o=X;for(X of s.x*k<(q[0]+q[2])/2?[L,R]:[R,L])if(X>=3*k&&X+w<=387*k&&Math.abs(X-o)<26*k&&!bad())return;X=o};
 slip();
 if(bad()&&!me){t='';b=0;w=a+13*k;X=Math.max(3*k,Math.min(387*k-w,s.x*k-w/2));slip()}
 for(let q,i=0;i<3&&(q=bad());i++)Y=q[1]-h-2*k;
 LBS.push([X,Y,X+w,Y+h]);
 x.beginPath();
 x.roundRect(X,Y,w,h,h/2);
 x.fillStyle=me?'#C24D6B':'#FFFDF8';
 x.fill();
 x.textBaseline='middle';
 x.fillStyle=me?'#fff':'#5A3B45';
 x.font=`700 ${10.4*k}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif`;
 x.fillText(n,X+6.5*k,Y+h*.54);
 x.fillStyle=me?'#FFE0E6':'#A0606F';
 x.font=`600 ${9.8*k}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif`;
 x.fillText(t,X+a+10.5*k,Y+h*.54)
}
const BL=['#FBE3D0','#F0C878','#FFF3E3','#9DB88C','#FBE3D0','#8FAFC9','#FFF3E3','#D3A6C8'],
dkm=new Map(),
dark=c=>dkm.get(c)||(dkm.set(c,mix(c,'#5b2f45',.2)),dkm.get(c));
