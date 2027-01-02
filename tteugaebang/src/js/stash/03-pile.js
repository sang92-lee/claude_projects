/* ---------- 실 더미: 크기대로 바구니에 수북이 ---------- */
const here=y=>!y.out&&!(qtyK(y)&&+y.qty<=.004),
yCard=y=>`<button data-a="editY" data-id="${y.id}"><canvas class="cz" data-cz="${y.id}"></canvas><canvas class="cy" data-cy="${y.id}"></canvas><b>${esc(y.name)}</b><small>${faint(y)?'<em>사진이 흐려요</em>':''}${[qtyK(y)?qn(+y.qty):'',esc(y.brand||'')].filter(Boolean).join(', ')||'몇 볼인지 적어두면 좋아요'}</small></button>`,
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
 return`<div class="page"><div class="head"><h1>꾸러미</h1><span class="hb"><button class="btn" data-a="editY">직접 넣기</button><button class="btn main" data-a="yarnPic">사진으로</button></span></div>${ysSeg()}${n?`<div class="pile"><canvas></canvas></div><p class="muted ptx">실 ${n}가지, ${b}뭉치예요. 누르면 사진과 메모가 보여요.</p><div class="yls">${L.slice(0,m).map(yCard).join('')}</div>${n>m?foM('yvMo',`${n-m}가지 더 보기`):''}<button class="btn" style="width:100%;margin-bottom:16px" data-a="pal">어울리는 색 추천받기</button>`:`<div class="empty"><svg viewBox="-34 -22 68 44"><g transform="translate(-14 4)">${ball('#AE3A5B',14)}</g><g transform="translate(15 6)">${ball('#E2AE45',12)}</g></svg><p>실을 한 장에 모아 찍으면<br>사진 속 실뭉치가 바구니에 그대로 쌓여요.</p><button class="btn main" data-a="yarnPic">사진으로 넣기</button></div>`}${gone?`<button type="button" class="lkp" data-a="gone">다 썼거나 뺀 실 ${gone}가지 보기</button>`:''}${peek('실은 많을수록 든든하죠')}</div>`
};
// 보이는 실 카드 수, 바구니를 마지막으로 맞춘 크기
let yvN=4,fitK='',fitV=null;
Object.assign(WA,{yvMo(i,e,el){
 const L=S.yarns.filter(here),g=$('.yls'),a=g.children.length,n=foN(L.length,yvN=a+10);
 g.insertAdjacentHTML('beforeend',L.slice(a,n).map(yCard).join(''));
 if(L.length>n)el.textContent=`${L.length-n}가지 더 보기`;else el.remove();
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
let packK='',packP=null;
function pack(B,W){
 B.sort((a,b)=>b.r-a.r);
 const key=W+'|'+B.map(o=>o.r).join();
 if(key==packK)return B.map((o,i)=>({...o,x:packP[i][0],y:packP[i][1]}));
 const P=[];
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
 packK=key;
 packP=P.map(p=>[p.x,p.y]);
 return P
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
let pileN=0;
async function pile(){
 const el=$('.pile');
 if(!el)return;
 yPaint(document);
 const my=++pileN,c=$('canvas',el),W=el.clientWidth,q=dpr(),B=[];
 for(const u of S.yarns.filter(here)){const v=qtyK(u)?+u.qty:1,n=Math.max(1,Math.min(8,Math.ceil(v-.004)));for(let i=0;i<n;i++)B.push({u,f:i||!qtyK(u)?1:fOf(v),i})}
 // 바구니 키는 화면의 절반 아래로. 넘치면 실뭉치를 조금 작게(누를 수 있는 44px까지), 그래도 넘치면 같은 실의 뭉치 수를 줄이고, 마지막에는 뒤의 실부터 뺀다
 const TW=Math.min(W-28,330),TH=104,HM=Math.max(280,Math.min(400,innerHeight*.46)),
 put=(c,s,n)=>{const b=B.filter(q=>q.i<c).slice(0,n),M=Math.min(60,TW*.2)*Math.max(.6,Math.min(1,Math.sqrt(7/b.length)))*s;return b.map(q=>({...q,r:Math.max(22,M*(.62+.38*ballS(q.f)))}))},
 top=P=>Math.max(...P.map(p=>p.y+p.r))+TH-24,
 // 넓이만 재어도 넘칠 것은 쌓아 보지 않는다
 ok=b=>b.reduce((s,q)=>s+q.r*q.r*3,0)<(TW-34)*(HM-TH+50)&&top(pack(b,TW-34))<=HM,
 K=[TW,HM,...B.map(b=>b.u.id+b.f)].join();
 if(K!=fitK){
  fitV=null;
  for(const c of[8,4,2,1]){for(const s of[1,.95,.9,.85,.8,.75,.7,.65,.6])if(ok(put(c,s))){fitV=[c,s];break}if(fitV)break}
  if(!fitV){let n=Math.min(B.filter(q=>!q.i).length,60);while(n>1&&!ok(put(1,.6,n)))n--;fitV=[1,.6,n]}
  fitK=K
 }
 const P=pack(put(...fitV),TW-34),
 H=Math.max(...P.map(p=>p.y+p.r))+TH-24,
 L0=(W-TW)/2,
 X=p=>p.x+L0+17,
 Y1=p=>H-TH+34-p.y+4,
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
