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
// 바구니에 담는 차례: 맨 나중에 넣은 실(늘 보이게), 최근에 뜬 작품의 실, 그다음 최근에 넣은 실(S.yarns는 새 실이 앞)
const pileL=()=>{
 const t=new Map;
 for(const p of S.projects)if(p.yarn&&p.rows>0)t.set(p.yarn,Math.max(t.get(p.yarn)||0,p.lt||p.created||0));
 const[z,...L]=S.yarns.filter(here);
 return z?[z,...L.sort((a,b)=>(t.get(b.id)||0)-(t.get(a.id)||0))]:[]
},
// 실뭉치 라벨의 볼 수. 나누는 자리는 qn()과 같다: 2볼 남짓 ×2, 2볼 반 ×2½, 1볼까지는 안 적는다
ballQ=y=>{
 const v=qtyK(y)?+y.qty:1,n=Math.floor(v+.004),f=Math.max(0,v-n),s=f<.4?n:f<.75?n+'½':n+1;
 return n<1||s===1?'':'×'+s
};
// 꼬리표: 아래 실 카드를 전부 펴고 그쪽으로 내려간다
Object.assign(WA,{pileMo(){
 const L=S.yarns.filter(here),g=$('.yls'),a=g.children.length;
 yvN=L.length;
 g.insertAdjacentHTML('beforeend',L.slice(a).map(yCard).join(''));
 $('.fom[data-a=yvMo]')?.remove();
 yPaint(g);
 g.firstElementChild.focus({preventScroll:true});
 g.scrollIntoView({block:'start',behavior:calm.matches?'auto':'smooth'})
}});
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
// 종이 한 장: 크레용 테두리에 글자 하나. 실뭉치 라벨과 바구니 꼬리표가 같이 쓴다
function pileTag(x,w,h,s,t,sd,hole){
 const a=w/2,b=h/2,k=Math.min(b*.55,7),
 p=new Path2D(crD(crA([[-a+k,-b],[0,-b],[a-k,-b],[a,-b+k],[a,b-k],[a-k,b],[0,b],[-a+k,b],[-a,b-k],[-a,-b+k]],rnd(sd+5),.25,3),1));
 x.fillStyle='#FBEBCB';
 x.fill(p);
 x.strokeStyle='#4A2F2A';
 x.lineWidth=hole?2.6:1.8;
 x.stroke(p);
 x.fillStyle='#4A2F2A';
 x.font=`700 ${s}px "Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif`;
 x.textAlign='center';
 x.textBaseline='alphabetic';
 x.fillText(t,0,s*.36+(hole||0))
}
// 쌓기: 큰 것부터 아랫줄에 나란히, 다음 줄은 틈 사이에 얹는다. x는 가운데가 0, y는 바닥에서 잰 높이
function heap(B,w){
 const P=[];
 B.sort((a,b)=>b.r-a.r||a.i-b.i);
 for(let i=0,k=w,y0=0;i<B.length;i+=k,k--,y0++){
  const R=B.slice(i,i+k);
  let x=0;
  // 큰 것이 가운데로 오게 번갈아 세운다
  const Z=[];
  R.forEach((o,j)=>j%2?Z.push(o):Z.unshift(o));
  Z.forEach((o,j)=>{if(j)x+=(o.r+Z[j-1].r)*.84;o.x=x});
  // 덜 찬 줄은 틈에 맞게 반 칸 비킨다
  const s=x/2-((k-R.length)%2?Z[0].r*.84*(i%2?1:-1):0);
  for(const o of Z){
   o.x-=s;
   o.y0=y0;
   o.y=o.r;
   for(const q of P){const d=(q.r+o.r)*.9,dx=q.x-o.x;if(Math.abs(dx)<d)o.y=Math.max(o.y,q.y+Math.sqrt(d*d-dx*dx))}
  }
  P.push(...Z)
 }
 return P
}
let pileN=0;
async function pile(){
 const el=$('.pile');
 if(!el)return;
 yPaint(document);
 const my=++pileN,c=$('canvas',el),W=el.clientWidth,q=dpr(),
 B=pileL().map((u,i)=>({u,i,f:qtyK(u)?fOf(+u.qty):1,t:ballQ(u)})),n=B.length,
 // 바구니 키는 화면의 46%까지. 실뭉치는 늘 큼직하게 두고 담는 수를 줄인다. 하나만 남으면 꼬리표 대신 다 담거나 하나를 더 뺀다
 TW=Math.min(W-28,330),TH=104,HM=Math.max(240,Math.min(400,innerHeight*.46)),
 put=(k,w,M)=>heap(B.slice(0,k).map(q=>({...q,r:M*(.76+.24*ballS(q.f))})),w),
 sk=P=>.3*Math.min(...P.filter(p=>!p.y0).map(p=>p.r)),
 top=P=>Math.max(...P.map(p=>p.y+p.r))+TH-sk(P)+6,
 wide=P=>2*Math.max(...P.map(p=>Math.abs(p.x)+p.r)),
 K=[TW,HM,...B.map(b=>b.u.id+b.f)].join();
 if(K!=fitK){
  fitV=null;
  // 아랫줄 w개, 위로 갈수록 하나씩 적게. 세 줄까지(열셋일 때만 네 줄). 실뭉치가 가장 커지는 w를 고른다
  for(let k=n<14?n:12;k>0&&!fitV;k--)if(n-k!=1)for(let w=1;w<6;w++){
   if(k>Math.max(1,3*w-3)+(k==13))continue;
   for(let M=52;M>=31&&!(fitV&&M<=fitV[2]);M--){const P=put(k,w,M);if(wide(P)<=TW&&top(P)<=HM){fitV=[k,w,M];break}}
  }
  fitV||=[1,1,31];
  fitK=K
 }
 const P=put(...fitV),
 more=n-P.length,
 H=Math.ceil(top(P)),
 SK=sk(P),
 L0=(W-TW)/2,
 T=H-TH,
 X=p=>W/2+p.x,
 Y1=p=>T+SK-p.y,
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
 P.slice().sort((a,b)=>b.y-a.y).forEach(p=>{
  const R=p.r*1.2;
  x.save();
  x.translate(X(p),Y1(p));
  x.save();
  x.rotate(((p.i*7)%5-2)*.05);
  x.drawImage(A.get(p),-R,-R,R*2,R*2);
  x.restore();
  // 얼굴은 늘 같은 높이, 라벨은 턱 밑
  x.translate(0,-p.r*.24);
  yFace(x,p.r/86,p.i*3%8);
  if(p.t){
   x.translate(0,p.r*.24+p.r*.38);
   x.rotate(((p.i*3)%5-2)*.025);
   pileTag(x,17+p.t.length*7.5,18,14,p.t,p.i)
  }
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
 // 넘치는 실: 바구니 테에 실로 매단 종이 꼬리표
 const gx=W/2+TW/4+20,gy=T+57,gw=56;
 if(more){
  x.save();
  x.translate(gx,gy);
  x.rotate(.05);
  pileTag(x,gw,40,20,'+'+more,3,5);
  x.beginPath();
  x.arc(0,-12,2.8,0,7);
  x.fillStyle='#9A6B42';
  x.fill();
  x.beginPath();
  x.moveTo(0,-12);
  x.bezierCurveTo(-9,-24,-7,-38,-1,-47);
  x.moveTo(0,-12);
  x.bezierCurveTo(8,-24,9,-38,3,-47);
  x.strokeStyle='#C24D6B';
  x.lineWidth=2.6;
  x.stroke();
  x.restore()
 }
 el.querySelectorAll('button').forEach(b=>b.remove());
 const btn=(a,id,l,X,Y,w,h)=>{
  const b=document.createElement('button');
  b.dataset.a=a;
  b.dataset.id=id;
  b.setAttribute('aria-label',l);
  b.style.cssText=`left:${X-w/2}px;top:${Y-h/2}px;width:${w}px;height:${h}px`;
  el.append(b);
  return b
 };
 P.sort((a,b)=>a.i-b.i).forEach(p=>btn('editY',p.u.id,p.u.name+(qtyK(p.u)?', '+qn(+p.u.qty):''),X(p),Y1(p),p.r*2,p.r*2));
 if(more)btn('pileMo','',`바구니에 못 담은 실 ${more}가지까지 모두 보기`,gx,gy,gw+8,48).className='pilm'
}
