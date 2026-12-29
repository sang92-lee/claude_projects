/* ---------- 실 더미: 크기대로 바구니에 수북이 ---------- */
const here=y=>!y.out&&!(qtyK(y)&&+y.qty<=.004),
yarnTab=()=>{
 if(ysV=='n')return ndPage();
 const L=S.yarns.filter(here),n=L.length,gone=S.yarns.length-n,b=L.reduce((s,y)=>s+Math.max(1,Math.ceil((+y.qty||0)-.004)),0);
 return`<div class="page"><div class="head"><h1>실</h1><span class="hb"><button class="btn" data-a="editY">직접 넣기</button><button class="btn main" data-a="yarnPic">사진으로</button></span></div>${ysSeg()}${n?`<div class="pile"><canvas></canvas></div><p class="muted ptx">실 ${n}가지, ${b}뭉치예요. 누르면 사진과 메모가 보여요.</p><div class="yls">${L.map(y=>`<button data-a="editY" data-id="${y.id}"><canvas class="cz" data-cz="${y.id}"></canvas><canvas class="cy" data-cy="${y.id}"></canvas><b>${esc(y.name)}</b><small>${faint(y)?'<em>사진이 흐려요</em>':''}${[qtyK(y)?qn(+y.qty):'',esc(y.brand||'')].filter(Boolean).join(', ')||'몇 볼인지 적어두면 좋아요'}</small></button>`).join('')}</div><button class="btn" style="width:100%;margin-bottom:16px" data-a="pal">어울리는 색 추천받기</button>`:`<div class="empty"><svg viewBox="-34 -22 68 44"><g transform="translate(-14 4)">${ball('#AE3A5B',14)}</g><g transform="translate(15 6)">${ball('#E2AE45',12)}</g></svg><p>실을 한 장에 모아 찍으면<br>사진 속 실뭉치가 바구니에 그대로 쌓여요.</p><button class="btn main" data-a="yarnPic">사진으로 넣기</button></div>`}${gone?`<button class="lk" style="display:block;margin:0 auto" data-a="gone">다 썼거나 뺀 실 ${gone}가지 보기</button>`:''}${peek('실은 많을수록 든든하죠')}</div>`
};
/* 앱 그림체로 그린 실뭉치: 실제 실의 색, 섞인 색, 털은 그대로 두고 사진은 자세히 볼 때만 보여준다 */
const cyC=new Map();
function cuteYarn(y){
 const b=hex(y.color),mx=(y.mix||[]).map(hex).filter(m=>m!=b),k=[b,mx,!!y.fz].join();
 if(cyC.has(k))return cyC.get(k);
 const N=240,r=96,c=document.createElement('canvas');
 c.width=c.height=N;
 const x=c.getContext('2d'),R=rnd(parseInt(b.slice(1),16)%9973+7),ln=mix(b,'#3a1a28',.62),sh=mix(b,'#3a1a28',.17),li=mix(b,'#ffffff',.34);
 x.lineCap=x.lineJoin='round';
 x.translate(120,120);
 const out=new Path2D();
 if(y.fz){
  const n=30;
  for(let i=0;i<=n*2;i++){
   const a=i/n*3.1416,q=i%2?r+9+(i*7%5):r-3;
   const X=Math.cos(a+(i%2?.05:0))*q,Y=Math.sin(a+(i%2?.05:0))*q;
   i?out.quadraticCurveTo(Math.cos(a-.04)*(r+1),Math.sin(a-.04)*(r+1),X,Y):out.moveTo(X,Y)
  }
  out.closePath()
 }else out.arc(0,0,r,0,7);
 x.fillStyle=b;
 x.fill(out);
 x.save();
 x.clip(out);
 // 세 방향으로 감긴 굵은 가닥
 const S1=[b,...mx];
 [[-.5,0],[.62,1],[-1.35,2]].forEach(([an,l])=>{
  x.save();
  x.rotate(an);
  if(l){x.beginPath();x.ellipse(0,l==1?46:52,r*1.25,r*(l==1?.62:.5),0,0,7);x.clip()}
  const n=7,w=r*2/n;
  for(let i=-1;i<=n;i++){
   const Y=-r+(i+.5)*w,cl=mx.length&&(i+l)%2?mx[(i+l>>1&3)%mx.length]:b;
   for(const[co,lw,d]of[[mix(cl,'#3a1a28',.26),w*1.06,2.5],[cl,w*.84,0],[mix(cl,'#ffffff',.38),w*.16,-w*.2]]){x.strokeStyle=co;x.lineWidth=lw;x.beginPath();x.moveTo(-r*1.3,Y+16+d);x.quadraticCurveTo(0,Y-20+d,r*1.3,Y+16+d);x.stroke()}
  }
  x.restore()
 });
 if(y.fz){
  const P=[li,mix(b,'#ffffff',.6),sh,...mx.map(m=>mix(m,'#ffffff',.15))];
  x.lineWidth=3;
  for(let i=0;i<150;i++){
   const a=R()*6.283,q=Math.sqrt(R())*r,h=a+(R()-.5)*2,L=8+R()*12;
   x.strokeStyle=P[i%P.length]+'C0';
   x.beginPath();
   x.moveTo(Math.cos(a)*q,Math.sin(a)*q);
   x.quadraticCurveTo(Math.cos(a)*q+Math.cos(h)*L*.6,Math.sin(a)*q+Math.sin(h)*L*.6,Math.cos(a)*q+Math.cos(h+.7)*L,Math.sin(a)*q+Math.sin(h+.7)*L);
   x.stroke()
  }
 }
 const g=x.createRadialGradient(-34,-42,12,0,0,r*1.12);
 g.addColorStop(0,'#ffffff4a');
 g.addColorStop(.5,'#ffffff00');
 g.addColorStop(1,'#3a1a2840');
 x.fillStyle=g;
 x.fillRect(-120,-120,240,240);
 x.restore();
 x.strokeStyle=ln;
 x.lineWidth=7;
 x.stroke(out);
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
function pack(B,W){
 const P=[];
 B.sort((a,b)=>b.r-a.r);
 for(const o of B){
  let best=null;
  for(let X=o.r+3;X<=W-o.r-3;X+=3){
   let y=o.r;
   for(let t=0;t<60;t++){
    let hit=0;
    for(const q of P){const d=(q.r+o.r)*.94,dx=q.x-X;if(Math.abs(dx)<d){const dy=Math.sqrt(d*d-dx*dx);if(Math.abs(q.y-y)<dy-.01){y=q.y+dy;hit=1}}}
    if(!hit)break
   }
   const s=y+Math.abs(X-W/2)*.06;
   if(!best||s<best.s)best={X,y,s}
  }
  P.push({...o,x:best.X,y:best.y})
 }
 return P
}
let pileN=0;
async function pile(){
 const el=$('.pile');
 if(!el)return;
 document.querySelectorAll('.cz').forEach(c=>{const y=Y(c.dataset.cz);y&&yarnClose(y,c)});
 document.querySelectorAll('.cy').forEach(async c=>{const y=Y(c.dataset.cy);if(y){const i=await yarnArt(y);c.width=c.height=168;c.getContext('2d').drawImage(i,0,0,168,168)}});
 const my=++pileN,c=$('canvas',el),W=el.clientWidth,q=dpr(),B=[];
 for(const u of S.yarns.filter(here)){const v=qtyK(u)?+u.qty:1,n=Math.max(1,Math.min(8,Math.ceil(v-.004)));for(let i=0;i<n;i++)B.push({u,f:i||!qtyK(u)?1:fOf(v),i})}
 const TW=Math.min(W-28,330),TH=104,M=Math.min(60,TW*.2)*Math.max(.6,Math.min(1,Math.sqrt(7/B.length)));
 B.forEach(b=>b.r=Math.max(20,M*(.62+.38*ballS(b.f))));
 const P=pack(B,TW-34),
 H=Math.max(...P.map(p=>p.y+p.r))+TH-24,
 L0=(W-TW)/2,
 X=p=>p.x+L0+17,
 Y1=p=>H-TH+34-p.y+4,
 A=new Map(await Promise.all(P.map(async p=>[p,await yarnArt(p.u)])));
 if(my!=pileN||!c.isConnected)return;
 c.width=W*q;
 c.height=H*q;
 c.style.height=H+'px';
 const x=c.getContext('2d');
 x.scale(q,q);
 x.lineJoin=x.lineCap='round';
 const ln='#4A2F2A',
 bk=['#E3B27A','#C98F57','#F2CD9C'],
 T=H-TH,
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
 P.slice().sort((a,b)=>b.y-a.y).forEach((p,i)=>{
  const R=p.r*1.2;
  x.save();
  x.translate(X(p),Y1(p));
  if(qtyK(p.u)&&+p.u.qty<=.004)x.globalAlpha=.35;
  x.save();
  x.rotate(((p.x*7)%5-2)*.05);
  x.drawImage(A.get(p),-R,-R,R*2,R*2);
  x.restore();
  x.translate(0,-p.r*.12);
  yFace(x,p.r/86,(p.x*3+p.i|0)%8);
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
 el.querySelectorAll('button').forEach(b=>b.remove());
 P.forEach(p=>{
  const b=document.createElement('button');
  b.dataset.a='editY';
  b.dataset.id=p.u.id;
  b.setAttribute('aria-label',p.u.name);
  b.style.cssText=`left:${X(p)-p.r}px;top:${Y1(p)-p.r}px;width:${p.r*2}px;height:${p.r*2}px`;
  el.append(b)
 })
}
