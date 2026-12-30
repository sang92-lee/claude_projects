/* ---------- 작은 지도: 왼쪽 위에 비쳐 보이게. 걸을 때는 더 흐려진다 ---------- */
const mmOn=()=>S.opt.mm!==false,MW=88,MH=104,MK=MW/(CW*COLS);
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
 const x=c.getContext('2d'),k=MK*d,H=MH/MK,all=rowsN()*CH,X=v=>v*k;
 // 숲이 많아지면 내 둘레만 보여준다
 const top=Math.max(-PKH,Math.min(all-H,m.y-H/2)),y0=all+PKH<=H?-PKH-(H-all-PKH)/2:top;
 x.setTransform(1,0,0,1,0,0);
 x.clearRect(0,0,c.width,c.height);
 x.translate(0,-y0*k);
 const g=70;
 const box=(a,b,w,h,col)=>{x.fillStyle=col;x.beginPath();x.roundRect(X(a+g/2),X(b+g/2),X(w-g),X(h-g),4*d);x.fill()},
 dot=(a,b,r,col,st)=>{x.fillStyle=col;x.beginPath();x.arc(X(a),X(b),r*d,0,7);x.fill();if(st){x.strokeStyle=st;x.lineWidth=1.6*d;x.stroke()}};
 for(let f=1;f<=T.last;f++){
  const o=cell(f);
  if(o.y+CH<y0||o.y>y0+H)continue;
  box(o.x,o.y,CW,CH,mix(thm(f).g,'#6B7A45',thm(f).sea?0:.13));
  if(thm(f).sea){
   x.save();
   x.beginPath();
   x.roundRect(X(o.x+g/2),X(o.y+g/2),X(CW-g),X(CH-g),4*d);
   x.clip();
   x.fillStyle='#7FC6DC';
   x.fillRect(X(o.x+SEAX),X(o.y),X(CW),X(CH));
   x.restore()
  }
 }
 x.strokeStyle='#FFF6EC';
 x.lineWidth=2.4*d;
 x.beginPath();
 for(let q=0;q<COLS;q++){x.moveTo(X(q*CW+CW/2),X(g));x.lineTo(X(q*CW+CW/2),X(all-g))}
 for(let r=0;r<rowsN();r++){x.moveTo(X(g),X(r*CH+CH/2));x.lineTo(X(COLS*CW-g),X(r*CH+CH/2))}
 x.stroke();
 box(CW,-PKH,CW,PKH,'#B9D494');
 x.beginPath();
 x.moveTo(X(TX),X(TY));
 x.lineTo(X(TX),X(g));
 x.stroke();
 x.fillStyle='#8A5A34';
 x.fillRect(X(TX)-1.200*d,X(TY)-4*d,2.400*d,6*d);
 dot(TX,TY-200,5,'#6FA765',DINK);
 for(const o of LV.m.values())dot(o.x??o.tx,o.y??o.ty,2.200,'#5A3650','#fff');
 if(S.town){
  const l=lot(S.town.f,S.town.s),a=X(l.x),e=X(l.y),z=6*d;
  x.fillStyle='#C24D6B';
  x.strokeStyle='#fff';
  x.lineWidth=1.4*d;
  x.lineJoin='round';
  x.beginPath();
  x.moveTo(a-z,e-z*.1);
  x.lineTo(a,e-z);
  x.lineTo(a+z,e-z*.1);
  x.lineTo(a+z*.72,e-z*.1);
  x.lineTo(a+z*.72,e+z*.8);
  x.lineTo(a-z*.72,e+z*.8);
  x.lineTo(a-z*.72,e-z*.1);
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
