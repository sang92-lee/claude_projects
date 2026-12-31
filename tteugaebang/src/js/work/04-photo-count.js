/* ---------- 사진으로 단 세기: 폰 안에서만 계산하고 사진은 어디에도 보내지 않는다 ---------- */
let sc=null;
async function shotIn(f){
 if(!f)return;
 const u=URL.createObjectURL(f),i=new Image();
 i.src=u;
 try{await i.decode()}catch(e){return toast('이 사진은 열지 못했어요')}
 const k=Math.min(1,2200/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');
 c.width=i.naturalWidth*k;
 c.height=i.naturalHeight*k;
 c.getContext('2d').drawImage(i,0,0,c.width,c.height);
 URL.revokeObjectURL(u);
 sc={img:c,box:[.25,.15,.75,.85],st:sc?.st||1,n:0};
 let p=cur();
 const q=rowPeriod(c,[.25,.2,.75,.8]);
 sc.clear=!!q&&q.conf>=.15;
 const o=await shrink(f,1400),id=uid();
 await put('blob',id,o.b);
 p=P(p.id)||p;
 (p.photos||=[]).push(id);
 p.fz=fluffy(c,q);
 save();
 await dye(p,c)
}
// 복슬복슬한 실인지 짐작: 단이 되풀이되는 결이 안 보이고, 가는 털이 사방으로 뻗어 있으면
function fluffy(src,q){return!q||q.conf<.1}
function countUI(){
 sheet(`<h2>셀 부분에 네모를 맞춰요</h2><p class="muted" style="margin-top:-8px">위 끝은 바늘 바로 아래, 아래 끝은 시작한 코에 맞춰요.</p><canvas id="cnt"></canvas><p class="pl" style="margin-top:12px">뜬 방법</p>${pick('cst',sc.st,[[1,'메리야스 (V 모양)'],[2,'가터 (물결 줄)']])}<div class="row" style="margin-top:0"><button class="btn" data-a="cntRot">돌리기</button><button class="btn main" data-a="cntGo">세어보기</button></div><div id="cres"></div>`);
 cntDraw();
 const c=$('#cnt');
 let d=null;
 const at=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,r]};
 c.addEventListener('pointerdown',e=>{
  const[x,y,r]=at(e),b=sc.box;
  let m=null,D=34;
  for(const[i,j]of[[0,1],[2,1],[0,3],[2,3]]){const q=Math.hypot((b[i]-x)*r.width,(b[j]-y)*r.height);if(q<D){D=q;m=[i,j]}}
  if(!m&&!(x>b[0]&&x<b[2]&&y>b[1]&&y<b[3]))return;
  d={m,x,y,b:[...b]};
  c.setPointerCapture(e.pointerId);
  e.preventDefault()
 });
 c.addEventListener('pointermove',e=>{
  if(!d)return;
  const[x,y]=at(e),b=sc.box,cl=v=>Math.max(0,Math.min(1,v));
  if(d.m){const[i,j]=d.m;b[i]=cl(x);b[j]=cl(y);if(b[2]-b[0]<.08)b[i]=i?b[0]+.08:b[2]-.08;if(b[3]-b[1]<.06)b[j]=j==3?b[1]+.06:b[3]-.06}else{
   const w=d.b[2]-d.b[0],h=d.b[3]-d.b[1],X=Math.max(0,Math.min(1-w,d.b[0]+x-d.x)),Y=Math.max(0,Math.min(1-h,d.b[1]+y-d.y));
   sc.box=[X,Y,X+w,Y+h]
  }
  sc.n=0;
  $('#cres').innerHTML='';
  cntDraw()
 });
 c.addEventListener('pointerup',()=>d=null);
 c.addEventListener('pointercancel',()=>d=null)
}
function cntDraw(){
 const c=$('#cnt'),i=sc.img,W=c.parentNode.clientWidth-40,k=Math.min(W/i.width,innerHeight*.46/i.height),q=dpr();
 c.style.width=i.width*k+'px';
 c.style.height=i.height*k+'px';
 c.width=i.width*k*q;
 c.height=i.height*k*q;
 const x=c.getContext('2d'),w=c.width,h=c.height,b=sc.box,X=b[0]*w,Y=b[1]*h,R=b[2]*w,B=b[3]*h;
 x.drawImage(i,0,0,w,h);
 x.fillStyle='#2a152080';
 x.beginPath();
 x.rect(0,0,w,h);
 x.rect(X,Y,R-X,B-Y);
 x.fill('evenodd');
 if(sc.n){
  const N=sc.n/sc.st,e=sc.edges;
  x.lineWidth=Math.max(1,q);
  for(let j=0;j<=N;j++){
   const y=Y+(B-Y)*at01(e,j/N),big=j%5==0;
   x.strokeStyle=big?'#FFE27A':'#ffffffcc';
   x.beginPath();
   x.moveTo(X,y);
   x.lineTo(X+(R-X)*(big?1:.18),y);
   x.stroke()
  }
 }
 x.strokeStyle='#fff';
 x.lineWidth=2.5*q;
 x.strokeRect(X,Y,R-X,B-Y);
 for(const[u,v]of[[X,Y],[R,Y],[X,B],[R,B]]){x.beginPath();x.arc(u,v,10*q,0,7);x.fillStyle='#C24D6B';x.fill();x.stroke()}
}
const at01=(e,t)=>{if(!e)return t;const i=Math.min(e.length-2,Math.floor(t*(e.length-1))),f=t*(e.length-1)-i;return e[i]+(e[i+1]-e[i])*f};
/* 네모 안을 세로 줄 여러 개로 나눠, 줄마다 밝기가 몇 픽셀마다 되풀이되는지(자기상관) 재고 평균낸다.
   줄마다 따로 재서 사진이 조금 기울어도 버틴다. 그다음 높이를 되풀이 간격으로 나눈다. */
function rowPeriod(src,box){
 const X=Math.round(box[0]*src.width),
 Y=Math.round(box[1]*src.height),
 w=Math.round((box[2]-box[0])*src.width),
 h=Math.round((box[3]-box[1])*src.height),
 H=Math.min(1400,h),
 SW=6,
 NS=Math.max(8,Math.min(60,Math.round(w*(H/h)/SW))),
 c=document.createElement('canvas');
 c.width=NS*SW;
 c.height=H;
 const x=c.getContext('2d',{willReadFrequently:true});
 x.imageSmoothingQuality='high';
 x.drawImage(src,X,Y,w,h,0,0,c.width,H);
 const a=x.getImageData(0,0,c.width,H).data,L=[];
 for(let s=0;s<NS;s++){
  const v=new Float32Array(H);
  for(let y=0;y<H;y++){let t=0;for(let i=0;i<SW;i++){const o=(y*c.width+s*SW+i)*4;t+=a[o]*.3+a[o+1]*.59+a[o+2]*.11}v[y]=t/SW}
  L.push(v)
 }
 const hp=(v,r)=>{
  const n=v.length,P=new Float64Array(n+1),o=new Float32Array(n);
  for(let i=0;i<n;i++)P[i+1]=P[i]+v[i];
  for(let i=0;i<n;i++){const l=Math.max(0,i-r),q=Math.min(n,i+r+1);o[i]=v[i]-(P[q]-P[l])/(q-l)}
  return o
 };
 const acf=(y0,y1,lo,hi,r)=>{
  const n=y1-y0,A=new Float64Array(hi+2);
  for(const s of L){
   const v=hp(s.subarray(y0,y1),r);
   let e=0;
   for(const q of v)e+=q*q;
   if(e/n<.5)continue;
   for(let k=lo;k<=hi+1&&k<n;k++){let t=0;for(let i=0;i+k<n;i++)t+=v[i]*v[i+k];A[k]+=t/(n-k)*n/e}
  }
  for(let k=0;k<A.length;k++)A[k]/=NS;
  return A
 };
 const hi=Math.floor(H/3);
 const find=(r,hi)=>{
  const A=acf(0,H,3,hi,r),pk=[];
  for(let k=4;k<hi;k++)if(A[k]>A[k-1]&&A[k]>=A[k+1]&&A[k]>.04)pk.push(k);
  if(!pk.length)return null;
  // 두 배, 세 배 간격에서도 되풀이되는 가장 짧은 간격을 고른다
  const near=k=>{
   let m=-1;
   const r=Math.max(1,Math.round(k*.08));
   for(let i=Math.max(3,Math.round(k)-r);i<=Math.min(hi,Math.round(k)+r);i++)m=Math.max(m,A[i]);
   return m
  },
  sco=k=>{let t=A[k],n=1;for(const j of[2,3])if(k*j<=hi){t+=near(k*j);n++}return t/n},
  best=Math.max(...pk.map(sco)),
  P=pk.find(k=>sco(k)>=best*.72);
  return{P,conf:sco(P)}
 };
 // 색 줄무늬에 속지 않게: 큰 무늬를 지우고 봐도 뚜렷한 더 촘촘한 되풀이가 있으면 그쪽이 단이다
 let F=find(Math.max(12,H/10|0),hi);
 for(const q of[24,48]){const s=find(Math.max(4,H/q|0),Math.min(hi,Math.floor(H/q*3)));if(s&&(!F||s.conf>.25&&s.P<F.P/2.5))F=s}
 if(!F)return null;
 const{P,conf}=F;
 // 위아래로 크기가 달라 보여도(원근) 맞게: 구간마다 간격을 다시 잰다
 const seg=Math.max(1,Math.min(6,Math.floor(H/(P*7)))),loc=[];
 for(let s=0;s<seg;s++){
  const y0=Math.floor(H*s/seg),y1=Math.floor(H*(s+1)/seg),B=acf(y0,y1,2,Math.min(y1-y0-2,Math.ceil(P*3.9)),Math.round(P*1.2));
  let q=P,ok=1;
  for(const m of[1,2,3]){
   const w=m==1?.3:.45/m,l=Math.max(3,Math.floor(q*m*(1-w))),u=Math.min(B.length-3,Math.ceil(q*m*(1+w)));
   if(u-l<2)break;
   let b=l;
   for(let k=l;k<=u;k++)if(B[k]>B[b])b=k;
   if(b==l||b==u||B[b]<.05){if(m==1)ok=0;break}const d=B[b-1]-2*B[b]+B[b+1];
   q=(b+(d?Math.max(-.5,Math.min(.5,.5*(B[b-1]-B[b+1])/d)):0))/m
  }
  loc.push(ok?q:P)
 }
 const cum=[0];
 for(const q of loc)cum.push(cum.at(-1)+H/seg/q);
 const tot=cum.at(-1),edges=[];
 for(let i=0;i<=40;i++){const t=i/40*tot;let s=0;while(s<seg-1&&cum[s+1]<t)s++;edges.push((s+(t-cum[s])/(cum[s+1]-cum[s]))/seg)}
 return{n:tot,conf,edges}
}
function cntRes(){
 const p=cur(),n=sc.n;
 $('#cres').innerHTML=`<div class="stp"><button type="button" data-a="cntAdj" data-id="-1" aria-label="하나 빼기">−</button><b>${n}<small>단</small></b><button type="button" data-a="cntAdj" data-id="1" aria-label="하나 더하기">+</button></div><p class="muted" style="text-align:center">${sc.conf<.2?'잘 안 보여서 자신이 없어요. 선이 단과 맞는지 꼭 봐주세요.':'어림한 숫자예요. 노란 선이 다섯 줄마다 맞는지 보고 고쳐주세요.'}</p><div class="row"><button class="btn main" data-a="cntSet">${n}단으로 적기</button>${p.rows?`<button class="btn" data-a="cntAdd">${p.rows}단에 더하기</button>`:''}</div>`
}
// 센 단수를 적고, 그 사진은 작품 기록에 남긴다
function cntKeep(add){const p=cur(),n=sc.n;sc=null;close();setRows(p,(add?p.rows:0)+n)}
const WA={
 stp(n,e,el){
  const f=el.closest('form'),i=f.elements.namedItem(n);
  i.value=Math.max(0,Math.min(99999,r1((+i.value||0)+ +el.dataset.d)));
  if(n=='goal')syncGoal(f)
 },
 async pickPat(_,e,el){
  const f=await ask('image/*,application/pdf',true);
  if(!f.length)return;
  dft=f;
  el.textContent=`${f.length}개 골랐어요. 다시 고르기`;
  el.classList.add('on');
  const pdf=f.find(x=>/pdf$/i.test(x.type||x.name)),m=$('#rd');
  if(!pdf){m.textContent='사진 도안은 그대로 볼 수 있게 넣어둘게요.';return}
  m.textContent='도안을 읽는 중이에요…';
  let o={},no=0;
  try{o=patRead(await patText(pdf))}catch(e){no=e.message=='net'}if(dft!=f||!m.isConnected)return;
  const fm=el.closest('form'),tap=(n,v)=>[...fm.querySelectorAll(`[data-n="${n}"] button`)].find(b=>b.dataset.v==v)?.click(),got=[];
  if(o.kind){tap('kind',o.kind);got.push(WORKS[o.kind][0])}
  if(o.name){fm.elements.namedItem('name').value=o.name;nameAuto=false}
  if(o.goal){tap('unit',o.unit);fm.goal.value=o.goal;syncGoal(fm);got.push(o.goal+(o.unit=='cm'?'cm':'단'))}
  if(o.needle){const nt=/코바늘|crochet|かぎ針/i.test(o.needle)?'코바늘':'대바늘';tap('ntype',nt);$('#np').innerHTML=needPick(nt,o.needle);got.push(o.needle)}
  m.textContent=got.length?`도안에서 읽었어요: ${got.join(', ')}. 맞는지 봐주세요.`:no?'PDF를 처음 넣을 때는 인터넷이 필요해요. 연결한 다음 다시 골라 주세요.':'글자를 읽지 못했어요. 아래에서 골라주세요.'
 },
 rows:()=>rowsSheet(),
 countGo:()=>{if(sc)countUI()},
 async shotCam(){shotIn((await ask('image/*',false,true))[0])},
 async shotAlb(){shotIn((await ask('image/*'))[0])},
 cntRot(){
  const i=sc.img,c=document.createElement('canvas');
  c.width=i.height;
  c.height=i.width;
  const x=c.getContext('2d');
  x.translate(c.width,0);
  x.rotate(Math.PI/2);
  x.drawImage(i,0,0);
  sc.img=c;
  sc.n=0;
  $('#cres').innerHTML='';
  cntDraw()
 },
 cntGo(){
  sc.st=+pv('cst')||1;
  const r=rowPeriod(sc.img,sc.box);
  if(!r||r.conf<.1){sc.n=0;$('#cres').innerHTML='<p>단이 잘 안 보여요. 복슬복슬한 실이나 어두운 실은 사진으로 세기 어려워요. 손으로 세어서 적어 주세요.</p>';cntDraw();return}
  sc.n=Math.max(1,Math.round(r.n))*sc.st;
  sc.conf=r.conf;
  sc.edges=r.edges;
  cntDraw();
  cntRes();
  $('#cres').scrollIntoView({block:'end',behavior:'smooth'})
 },
 cntAdj(d){sc.n=Math.max(1,sc.n+ +d);cntDraw();cntRes()},
 cntSet:()=>cntKeep(0),
 cntAdd:()=>cntKeep(1),
 shoot(){
  const c=U(cur())=='cm';
  sheet(`<h2>지금 모습 찍기</h2><p>찍으면 실 색이랑 느낌이 그대로 바뀌어요.${c?'':' 메리야스나 가터처럼 단이 또렷하면 단수도 세어드려요.'}</p><div class="row"><button class="btn main" data-a="shotCam">사진 찍기</button><button class="btn" data-a="shotAlb">앨범에서</button></div><p class="muted">편물이 가운데 크게 오게, 밝은 곳에서 찍으면 잘 맞아요. ${S.acct?'사진은 내 계정에도 저장돼요. 내가 따로 보여 주지 않으면 나만 볼 수 있어요.':'사진은 폰 밖으로 나가지 않아요.'}</p>`)
 },
 async goalPic(id){
  const f=(await ask('image/*'))[0];
  if(!f)return;
  const o=await shrink(f,900),k=uid();
  await put('blob',k,o.b);
  const p=P(id),old=p.pic;
  p.pic=k;
  save();
  if(old)await del('blob',old);
  render();
  openP(id)
 },
 async noPic(id){const p=P(id),o=p.pic;p.pic='';p.noAuto=1;save();render();openP(id);await del('blob',o)}
};
let rdP=null;
// 물음 창에서 뒤로 가면 적던 창으로 돌아간다. 적은 숫자는 그대로 둔다
const rowsAgain=(id,n)=>()=>{rdP=null;if(cur()?.id!=id)return close();rowsSheet();const i=$('#sheet form[data-f=r]')?.elements.namedItem('rows');if(i)i.value=n};
// 물음에 답하지 않고 닫아 버렸을 때: 오늘 뜬 것인지 묻던 숫자는 넣지 않았다고 알려 준다. ($ 는 뒤에 오는 묶음에 있어서 여기서는 못 쓴다)
// 닫힘 알림은 한 박자 늦게 온다: 적던 창이 닫히고 물음 창이 이미 떠 있을 때 오는 알림은 앞 창의 것이니 넘긴다
document.querySelector('#sheet').addEventListener('close',()=>{if(document.querySelector('#sheet').open)return;const q=rdP;rdP=null;if(q&&q[2])toast('방금 적은 숫자는 넣지 않았어요')});
// 갓 만든 작품에 한꺼번에 넣은 단: 전에 떠 둔 것이면 오늘 기록·보물에 넣지 않고 작품 단수만 맞춘다
WA.rowOld=()=>{const q=rdP;rdP=null;close();const p=q&&P(q[0]);if(!p)return;p.rows=q[1];p.lt=Date.now();save();render();toast(`${q[1]}${U(p)}부터 이어 떠요. 오늘 기록에는 넣지 않았어요`)};
WA.rowNow=()=>{const q=rdP;rdP=null;close();if(q&&P(q[0]))setRows(P(q[0]),q[1],1)};
WA.rowDn=()=>{const q=rdP;rdP=null;close();if(q&&P(q[0]))setRows(P(q[0]),q[1],1)};
function setRows(p,n,sure){
 const d=r1(n-p.rows),u=U(p);
 if(!d)return toast(`${n}${u} 그대로예요`);
 if(d<=-3&&!sure){rdP=[p.id,n];sheet(`<h2>${n}${u}로 줄일까요?</h2><p>지금 ${p.rows}${u}예요. ${r1(-d)}${u} 줄어들어요.</p><div class="row"><button class="btn" data-a="close">그대로 두기</button><button class="btn main" data-a="rowDn">줄이기</button></div>`.replace('단로','단으로'));bkUp=[['rws',rowsAgain(p.id,n)]];return nav()}
 if(!sure&&!p.rows&&d>=10&&!S.timer&&!p.pq&&!p.sec&&p.created&&Date.now()-p.created<864e5&&!(day(dk()).w||{})[p.id]?.r){rdP=[p.id,n,1];sheet(`<h2>오늘 뜬 건가요?</h2><p>전에 떠 둔 것이면 오늘 기록에는 넣지 않을게요.</p><div class="row"><button class="btn" data-a="rowNow">오늘 떴어요</button><button class="btn main" data-a="rowOld">전에 떠 둔 거예요</button></div>`);bkUp=[['rws',rowsAgain(p.id,n)]];return nav()}
 bump(p,d);
 const pq=p.pq,pc=d>0&&pq&&Date.now()-pq.t<9e5?pcAdd(p,pq.s,d):0;
 if(pc){save();return pcShow(p,pq.s,d,pc)}
 const c=u=='cm'?3:1,k=Math.round((d*c-okL)/c*10)/10;
 toast(d>0?okL>0?k>0?`${d}${u} 더했어요. 지금 ${n}${u}! 보물과 방 가구에는 ${k}${u}만 셌어요`:`${d}${u} 더했어요. 지금 ${n}${u}! 이번에는 기록에만 남겼어요`:`${d}${u} 더했어요. 지금 ${n}${u}!`:`${n}${u}로 고쳤어요`.replace('단로','단으로'))
}
