/* ---------- 작은 지도: 왼쪽 위에 비쳐 보이게. 걸을 때는 더 흐려진다 ---------- */
const mmOn=()=>S.opt.mm!==false,MW=88,MH=118,MK=MW/(CW*COLS);
let mmT=0;
function mmDraw(now){
 const b=$('.mm');
 if(!b)return;
 const town=b.parentNode,on=mmOn();
 town.classList.toggle('nomm',!on);
 if(!on)return;
 const m=T.me;
 b.classList.toggle('go',!!(m.walk||T.drag));
 if(now-mmT<90)return;
 mmT=now;
 const c=b.firstChild,d=Math.min(3,devicePixelRatio||1);
 if(c.width!=Math.round(MW*d)){c.width=Math.round(MW*d);c.height=Math.round(MH*d)}
 const x=c.getContext('2d'),k=MK*d,H=MH/MK,lo=rowLo()*CH,hi=(rowHi()+1)*CH,X=v=>v*k;
 // 숲이 많아지면 내 둘레만 보여준다
 const y0=hi-lo<=H?lo-(H-hi+lo)/2:Math.max(lo,Math.min(hi-H,m.y-H/2));
 x.setTransform(1,0,0,1,0,0);
 x.clearRect(0,0,c.width,c.height);
 x.translate(0,-y0*k);
 const g=70;
 hwMap();
 // 칸은 삐뚤한 네모에 같은 빛깔의 조금 짙은 테두리, 점은 삐뚤한 동그라미
 const box=(a,b,w,h,col,v)=>{const p=hwMb(w,h,v);x.save();x.scale(k,k);x.translate(a,b);x.fillStyle=col;x.fill(p);x.strokeStyle=mix(col,'#5A5A3A',.22);x.lineWidth=1.1*d/k;x.stroke(p);x.restore();return p},
 dot=(a,b,r,col,st)=>{const p=HW.pf[Math.abs(a+b|0)%3];x.save();x.translate(X(a),X(b));x.scale(r*d,r*d);x.fillStyle=col;x.fill(p);if(st){x.strokeStyle=st;x.lineWidth=1.6/r;x.stroke(p)}x.restore()};
 for(let f=1;f<=T.last;f++){
  const o=cell(f);
  if(o.y+CH<y0||o.y>y0+H)continue;
  const p=box(o.x,o.y,CW,CH,mix(thm(f).g,'#6B7A45',thm(f).sea?0:.13),f%4);
  if(thm(f).sea){
   x.save();
   x.scale(k,k);
   x.translate(o.x,o.y);
   x.clip(p);
   x.fillStyle='#7FC6DC';
   x.beginPath();
   x.moveTo(SEAX+20,0);
   x.quadraticCurveTo(SEAX-40,CH*.25,SEAX+10,CH*.5);
   x.quadraticCurveTo(SEAX+50,CH*.75,SEAX-10,CH);
   x.lineTo(CW,CH);
   x.lineTo(CW,0);
   x.fill();
   x.restore()
  }
 }
 box(CW,0,CW,CH,'#B9D494',1);
 x.strokeStyle='#FFF6EC';
 x.lineCap=x.lineJoin='round';
 x.save();
 x.scale(k,k);
 x.lineWidth=2.4*d/k;
 x.stroke(hwMr());
 x.restore();
 // 한가운데 큰 나무
 dot(TX,CH/2,5.4,'#FFF6EC');
 x.fillStyle='#8A5A34';
 x.fillRect(X(TX)-1.200*d,X(CH/2)-3*d,2.400*d,6*d);
 dot(TX,CH/2-190,5,'#6FA765',DINK);
 for(const o of LV.m.values())dot(o.x??o.tx,o.y??o.ty,2.200,'#5A3650','#fff');
 if(S.town){
  const l=lot(S.town.f,S.town.s),a=X(l.x),e=X(l.y),z=6*d;
  x.fillStyle='#C24D6B';
  x.strokeStyle='#fff';
  x.lineWidth=1.4*d;
  x.lineJoin='round';
  x.beginPath();
  x.moveTo(a-z*1.04,e-z*.04);
  x.lineTo(a+z*.06,e-z*1.03);
  x.lineTo(a+z*.98,e-z*.14);
  x.lineTo(a+z*.7,e-z*.1);
  x.lineTo(a+z*.76,e+z*.76);
  x.lineTo(a-z*.68,e+z*.84);
  x.lineTo(a-z*.74,e-z*.08);
  x.closePath();
  x.stroke();
  x.fill()
 }
 const p=calm.matches?0:(now/1400)%1;
 x.globalAlpha=1-p;
 dot(m.x,m.y,3+p*6,'#F2B84B88');
 x.globalAlpha=1;
 dot(m.x,m.y,3.200,'#F2B84B','#4B2E42')
}
