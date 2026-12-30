/* ---------- 찍은 실 고르기: 같은 실끼리 묶고, 선반에 이미 있는 실과 견준다 ---------- */
let ys=null;
const miss=()=>S.yarns.filter(y=>here(y)&&!ys.g.some(g=>g.on&&g.do!='new'&&g.old==y.id));
const mixD=(a,b)=>a.length&&b.length?Math.min(...a.map(h=>labD(hexLab(h),hexLab(b[0])))):a.length==b.length?0:7;
// 색 분포가 얼마나 겹치나 (섞인 실도 견줄 수 있게)
const hsB=h=>{
 const o=new Float32Array(196);
 for(let y=0;y<14;y++)for(let x=0;x<14;x++){
  const v=h[y*14+x];
  if(v)for(const[a,b,w]of[[0,0,.4],[1,0,.15],[-1,0,.15],[0,1,.15],[0,-1,.15]]){const X=Math.max(0,Math.min(13,x+a)),Y=Math.max(0,Math.min(13,y+b));o[Y*14+X]+=v*w}
 }
 return o
},
hsD=(a,b)=>{const p=hsB(a),q=hsB(b);let s=0;for(let i=0;i<196;i++)s+=Math.min(p[i],q[i]);return s};
function ysAdd(o){
 const g=o.gp!=null?ys.g.find(g=>g.gp==o.gp):ys.g.find(g=>g.gp==null&&g.on==!o.skin&&Math.abs(hexLab(g.hex)[0]-hexLab(o.hex)[0])<14&&hsD(g.hs,o.hs)>.8);
 if(g){g.pk.push(...o.pk);g.n+=o.n;return g}
 const old=S.yarns.filter(y=>!y.out).map(y=>({y,d:labD(hexLab(hex(y.color)),hexLab(o.hex))+(y.mix?mixD(y.mix,o.mix)*.4:0)})).sort((a,b)=>a.d-b.d)[0],q={gp:o.gp,nm:o.nm,hs:o.hs,hex:o.hex,mix:o.mix,fz:o.fz,n:o.n,pk:[...o.pk],on:!o.skin,old:old&&old.d<8.5?old.y.id:''};
 q.do=q.old?'skip':'new';
 ys.g.push(q);
 return q
}
// 사진에서 제일 큰 실뭉치를 한 볼로 보고, 나머지는 보이는 크기 그대로 줄여 적는다
const ballN=v=>v>=.88?1:Math.max(.15,Math.round(Math.pow(Math.max(0,(v-.36)/.64),1/.7)*100)/100);
// 서버에 클로드가 연결돼 있으면 클로드가 보고, 아니면 폰 안에서 찾는다
let aiOn=0;
const useAi=()=>aiOn&&S.fk&&S.opt.ai!==false;
async function yarnAi(c){
 const k=Math.min(1,1200/Math.max(c.width,c.height)),q=document.createElement('canvas');
 q.width=Math.round(c.width*k);
 q.height=Math.round(c.height*k);
 const x=q.getContext('2d');
 x.imageSmoothingQuality='high';
 x.drawImage(c,0,0,q.width,q.height);
 let b;
 for(const v of[.86,.7,.5]){b=await new Promise(r=>q.toBlob(r,'image/jpeg',v));if(b.size<680000)break}
 return(await api('yarn',b,1,80000)).l
}
async function yarnShot(f,to){
 if(!f)return;
 const u=URL.createObjectURL(f),i=new Image();
 i.src=u;
 try{await i.decode()}catch(e){return toast('이 사진은 열지 못했어요')}
 const k=Math.min(1,2600/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');
 {
  const b=photoBox(i),w=i.naturalWidth,h=i.naturalHeight;
  c.width=Math.round((b.x1-b.x0)*w*k);
  c.height=Math.round((b.y1-b.y0)*h*k);
  c.getContext('2d').drawImage(i,-b.x0*w*k,-b.y0*h*k,w*k,h*k)
 }
 URL.revokeObjectURL(u);
 let A=null,why='';
 if(useAi()){
  sheet(`<h2>사진을 보고 있어요</h2><p class="muted sbt">클로드가 실뭉치를 하나씩 따라 그리는 중이에요. 보통 1분 안에 끝나요.</p><div class="ysw"><canvas></canvas><i></i></div><button class="btn wd" data-a="ysHere">기다리지 않고 폰에서 찾기</button>`);
  const q=$('.ysw canvas'),s=Math.min(1,700/Math.max(c.width,c.height));
  q.width=c.width*s;
  q.height=c.height*s;
  q.getContext('2d').drawImage(c,0,0,q.width,q.height);
  const w=$('.ysw'),me=ysWait={};
  A=await Promise.race([yarnAi(c).catch(e=>(why=e.message,null)),new Promise(r=>me.skip=()=>r(null))]);
  if(ysWait!=me||!w.isConnected||!$('#sheet').open)return;
  ysWait=null
 }
 const F=findBalls(c);
 let one=0;
 if(A){
  F.list=A.map(o=>{
   const q=polyA(o.p.map(([x,y])=>[x*c.width,y*c.height])),r=Math.sqrt(q.a/Math.PI)/c.width,n=F.at(q.x/c.width,q.y/c.height,r*.86);
   n.fz=!!o.f;
   n.gp=o.g??-1-Math.random();
   n.nm=o.n||'';
   n.skin=false;
   n.pk=[{x:q.x/c.width,y:q.y/c.height,r,poly:o.p,on:o.o}];
   return n
  }).sort((a,b)=>b.pk[0].r-a.pk[0].r)
 }
 else{
  const L=F.list.slice().sort((a,b)=>b.pk[0].r-a.pk[0].r),b=L[0];
  if(b&&L.length>1&&b.pk[0].r>.15&&L.slice(1).filter(o=>labD(o.l,b.l)<15).length>=(L.length-1)*.7){F.list=[b];one=1}
 }
 if(!A&&F.list.length){
  const U=F.list.filter(o=>!o.skin),V=U.length?U:F.list;
  if(to&&Y(to)||oneBall(V,c.width,c.height))F.list=[polyBall(F.at,c,hullOf(V,c.width,c.height),V.some(o=>o.fz))]
 }
 if(to&&Y(to)){
  const W=c.width,
  H=c.height,
  d=o=>Math.hypot(o.pk[0].x-.5,(o.pk[0].y-.5)*H/W)-o.pk[0].r,
  o=(F.list.length?F.list:[F.at(.5,.5,.34*Math.min(1,H/W))]).slice().sort((p,q)=>d(p)-d(q))[0];
  o.mix||=[];
  return reSee(Y(to),c,o)
 }
 ys={one,ai:!!A,why,img:c,g:[],near:F.near,at:F.at,R:Math.max(0,...F.list.filter(o=>!o.skin).map(o=>o.pk[0].r))};
 for(const o of F.list){o.n=ballN(o.pk[0].r/ys.R);ysAdd(o)}
 const M=miss();
 ys.out=F.list.length>3&&M.length>0&&M.every(y=>!y.img&&!S.projects.some(p=>p.yarn==y.id));
 ysUI()
}
let ysWait=null,reN=null;
// 실 위에 놓인 바늘과 줄: 둘레보다 색이 확 다르고 길고 가는 것. 있으면 오릴 때 옆 실로 메운다
function thinOn(img,P){
 const W=img.width,
 H=img.height,
 xs=P.map(p=>p[0]*W),
 ys0=P.map(p=>p[1]*H),
 x0=Math.min(...xs),
 y0=Math.min(...ys0),
 bw=Math.max(...xs)-x0,
 bh=Math.max(...ys0)-y0,
 N=150,
 k=N/Math.max(bw,bh),
 w=Math.max(8,Math.round(bw*k)),
 h=Math.max(8,Math.round(bh*k)),
 c=document.createElement('canvas');
 c.width=w;
 c.height=h;
 const x=c.getContext('2d',{willReadFrequently:true});
 x.imageSmoothingQuality='high';
 x.drawImage(img,-x0*k,-y0*k,W*k,H*k);
 const D=x.getImageData(0,0,w,h).data,pa=new Path2D();
 P.forEach(([a,b],i)=>{const q=[(a*W-x0)*k,(b*H-y0)*k];i?pa.lineTo(...q):pa.moveTo(...q)});
 pa.closePath();
 const n=w*h,In=new Uint8Array(n),L=[0,1,2].map(()=>new Float32Array(n));
 for(let i=0;i<n;i++){In[i]=x.isPointInPath(pa,i%w+.5,(i/w|0)+.5)?1:0;const l=lab(D[i*4],D[i*4+1],D[i*4+2]);for(let j=0;j<3;j++)L[j][i]=l[j]}
 const med=a=>a.sort((p,q)=>p-q)[a.length>>1],M=new Uint8Array(n);
 for(let y=0;y<h;y++)for(let X=0;X<w;X++){
  const i=y*w+X;
  if(!In[i])continue;
  const v=[[],[],[]];
  for(let b=-15;b<=15;b+=5)for(let a=-15;a<=15;a+=5){const Y=y+b,Z=X+a;if(Y<0||Z<0||Y>=h||Z>=w)continue;const o=Y*w+Z;if(In[o])for(let j=0;j<3;j++)v[j].push(L[j][o])}
  if(v[0].length<9)continue;
  const e=[0,1,2].map(j=>L[j][i]-med(v[j]));
  if(Math.hypot(e[0]*.8,e[1]*1.3,e[2]*1.3)>21)M[i]=1
 }
 const seen=new Uint8Array(n),out=[];
 for(let i=0;i<n;i++){
  if(!M[i]||seen[i])continue;
  const q=[i];
  seen[i]=1;
  for(let t=0;t<q.length;t++){
   const o=q[t],X=o%w,Y=o/w|0;
   for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const Z=X+a,V=Y+b,u=V*w+Z;if(Z>=0&&V>=0&&Z<w&&V<h&&M[u]&&!seen[u]){seen[u]=1;q.push(u)}}
  }
  if(q.length<N*.28)continue;
  let mx=0,my=0;
  for(const o of q){mx+=o%w;my+=o/w|0}mx/=q.length;
  my/=q.length;
  let xx=0,yy=0,xy=0;
  for(const o of q){const a=o%w-mx,b=(o/w|0)-my;xx+=a*a;yy+=b*b;xy+=a*b}
  const an=.5*Math.atan2(2*xy,xx-yy),ux=Math.cos(an),uy=Math.sin(an);
  let lo=1e9,hi=-1e9;
  const pt=q.map(o=>{const a=o%w-mx,b=(o/w|0)-my,t=a*ux+b*uy;lo=Math.min(lo,t);hi=Math.max(hi,t);return[t,-a*uy+b*ux]}),len=hi-lo;
  if(len<N*.24||q.length/len>N*.085)continue;
  const B=Math.max(3,Math.round(len/9)),bin=Array.from({length:B},()=>[1e9,-1e9]);
  for(const[t,v]of pt){const e=bin[Math.min(B-1,(t-lo)/len*B|0)];e[0]=Math.min(e[0],v);e[1]=Math.max(e[1],v)}
  const ed=bin.map((e,i)=>[lo+(i+.5)/B*len,e]).filter(([,e])=>e[1]>=e[0]);
  if(ed.some(([,e])=>e[1]-e[0]>N*.24))continue;
  ed[0][0]=lo-3;
  ed.at(-1)[0]=hi+3;
  const to=(t,v)=>[((mx+t*ux-v*uy)/k+x0)/W,((my+t*uy+v*ux)/k+y0)/H],cl=[0,1,2].map(j=>q.reduce((s,o)=>s+L[j][o],0)/q.length);
  out.push({len,cl,p:[...ed.map(([t,e])=>to(t,e[0]-2)),...ed.reverse().map(([t,e])=>to(t,e[1]+2))]})
 }
 // 가늘고 긴 게 많으면 바늘이 아니라 섞인 가닥이다
 return out.length>4?[]:out
}
// 둘레 하나를 실뭉치 하나로
function polyBall(at,img,P,fz){
 const W=img.width,H=img.height,q=polyA(P.map(([x,y])=>[x*W,y*H])),r=Math.sqrt(q.a/Math.PI)/W,n=at(q.x/W,q.y/H,r*.86),T=thinOn(img,P);
 n.skin=false;
 if(fz)n.fz=true;
 n.mix=(n.mix||[]).filter(m=>!T.some(t=>labD(hexLab(m),t.cl)<24));
 n.pk=[{x:q.x/W,y:q.y/H,r,poly:P,on:T.map(t=>t.p)}];
 n.gp=-1-Math.random();
 n.nm='';
 return n
}
// 한 뭉치가 여러 동그라미로 쪼개진 건지: 서로 닿아 있고, 밝기만 다르고 색깔은 같으면 하나다
const inCirc=L=>L.flatMap(o=>o.pk.map(p=>({...p,l:hexLab(o.hex)}))).sort((a,b)=>b.r-a.r);
function oneBall(L,W,H){
 const C=inCirc(L),m=C[0];
 if(!m||C.length<2)return false;
 const G=[m];
 for(let go=1;go;){go=0;for(const c of C)if(!G.includes(c)&&G.some(g=>Math.hypot(g.x-c.x,(g.y-c.y)*H/W)<(g.r+c.r)*1.18)){G.push(c);go=1}}
 const sq=l=>l.reduce((t,c)=>t+c.r*c.r,0),cr=l=>Math.hypot(l[1],l[2]),ang=c=>{const d=Math.abs(Math.atan2(c.l[2],c.l[1])-Math.atan2(m.l[2],m.l[1]));return Math.min(d,6.2832-d)},same=G.filter(c=>Math.abs(c.l[0]-m.l[0])<48&&(Math.hypot(c.l[1]-m.l[1],c.l[2]-m.l[2])<9||cr(c.l)>5&&cr(m.l)>5&&ang(c)<.4&&Math.abs(cr(c.l)-cr(m.l))<20));
 return m.r>.13&&sq(G)>sq(C)*.85&&sq(same)>sq(G)*.93
}
// 여러 동그라미로 쪼개진 한 뭉치: 서로 닿은 동그라미를 고무줄로 두르듯 하나로 묶는다
function hullOf(L,W,H){
 const C=L.flatMap(o=>o.pk).map(p=>[p.x*W,p.y*H,p.r*W]);
 if(!C.length)return null;
 const m=C.reduce((a,b)=>b[2]>a[2]?b:a),G=[m];
 for(let go=1;go;){go=0;for(const c of C)if(!G.includes(c)&&c[2]>m[2]*.16&&G.some(g=>Math.hypot(g[0]-c[0],g[1]-c[1])<(g[2]+c[2])*1.18)){G.push(c);go=1}}
 const pt=G.flatMap(([x,y,r])=>Array.from({length:22},(_,i)=>[x+Math.cos(i/22*6.283)*r*.86,y+Math.sin(i/22*6.283)*r*.86])).sort((a,b)=>a[0]-b[0]||a[1]-b[1]),cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),hf=l=>{const s=[];for(const p of l){while(s.length>1&&cr(s.at(-2),s.at(-1),p)<=0)s.pop();s.push(p)}s.pop();return s};
 return evenP([...hf(pt),...hf(pt.reverse())],30).map(([x,y])=>[Math.max(0,Math.min(1,x/W)),Math.max(0,Math.min(1,y/H))])
}
const evenP=(P,n)=>{
 const Q=[...P,P[0]],d=[0];
 for(let i=1;i<Q.length;i++)d.push(d[i-1]+Math.hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1]));
 const o=[];
 for(let i=0,j=1;i<n;i++){
  const t=i/n*d.at(-1);
  while(d[j]<t)j++;
  const f=(t-d[j-1])/((d[j]-d[j-1])||1);
  o.push([Q[j-1][0]+(Q[j][0]-Q[j-1][0])*f,Q[j-1][1]+(Q[j][1]-Q[j-1][1])*f])
 }
 return o
},
inPoly=(P,x,y)=>{
 let k=false;
 for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>y)!=(P[j][1]>y)&&x<(P[j][0]-P[i][0])*(y-P[i][1])/(P[j][1]-P[i][1])+P[i][0])k=!k;
 return k
};

// 흐린 실은 가까이 찍어 사진만 바꾼다. 이름, 남은 양, 메모, 작품과의 연결은 그대로
const cutBlob=async(img,g,p)=>{
 if(p.poly){
  const c=polyCut(img,p,[g.hex,...(g.mix||[])],g.fz);
  return new Promise(r=>c.toBlob(b=>b&&b.type=='image/webp'?r(b):c.toBlob(r,'image/png'),'image/webp',.9))
 }
 const N=400,c=document.createElement('canvas');
 c.width=c.height=N;
 const R=p.r*img.width*1.02;
 c.getContext('2d').drawImage(img,p.x*img.width-R,p.y*img.height-R,R*2,R*2,0,0,N,N);
 return new Promise(r=>c.toBlob(r,'image/jpeg',.88))
},
pxOf=(img,p)=>Math.round(p.r*2*img.width),
faint=y=>y.img&&y.px&&y.px<240;
async function reSee(y,c,o){
 const b=await cutBlob(c,o,o.pk[0]),u=URL.createObjectURL(b),i=new Image();
 i.src=u;
 await i.decode();
 reN={id:y.id,b,o,px:pxOf(c,o.pk[0])};
 sheet(`<h2>이 사진으로 바꿀까요?</h2><p class="muted sbt">이름과 남은 양은 그대로 두고 사진과 색만 바꿔요.</p><div class="rsee"><div><canvas></canvas><small>지금</small></div><div><canvas></canvas><small>새 사진</small></div></div><button class="btn main wd" data-a="reOk">바꾸기</button><button class="btn wd" style="margin-top:10px" data-a="reCam" data-id="${y.id}">다시 찍기</button>`);
 const[p,q]=$('#sheet').querySelectorAll('.rsee canvas'),dr=(k,m)=>{k.width=k.height=300;k.getContext('2d').drawImage(m,0,0,300,300)};
 dr(q,realYarn(i,{color:o.hex,fz:o.fz,cut:o.pk[0].poly?1:0}));
 dr(p,await yarnArt(y));
 URL.revokeObjectURL(u)
}
const cutOf=(g,p=g.pk[0])=>p.poly?polyCut(ys.img,p,[g.hex,...g.mix],g.fz,240):roundCut(ys.img,p.x*ys.img.width,p.y*ys.img.height,p.r*ys.img.width*.92,g.fz);
function ysUI(){
 const s=$('#sheet').open?$('#sheet').scrollTop:0,
 on=ys.g.filter(g=>g.on),
 pic=g=>g.do=='skip'&&!Y(g.old)?.img,
 n=on.filter(g=>g.do!='skip'||pic(g)).length,
 cnt=ys.g.reduce((t,g)=>t+g.pk.length,0);
 sheet(`<h2>${cnt?`실뭉치 ${cnt}개를 찾았어요`:'실을 못 찾았어요'}</h2><p class="muted" style="margin-top:-8px">${ys.why&&ys.why!='off'?({many:'오늘 클로드가 볼 수 있는 사진을 다 봐서 폰에서 찾았어요. '}[ys.why]||'클로드가 답하지 않아서 폰에서 찾았어요. '):''}${cnt?'맞게 찾았는지 봐주세요. 볼 수는 크기를 보고 어림했어요.':'아래처럼 직접 알려주세요.'}</p><canvas id="ysc" role="img" aria-label="찾은 실에 번호를 붙인 사진"></canvas><p class="ysh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.500c-5 0-8 2.600-8 6s3 6 7 6" stroke-dasharray="2.500 3"/><path d="M13 20l-2-7 6 3.500-2.600.8z"/></svg><span><b>틀렸으면 실 둘레를 손가락으로 빙 둘러 그려주세요.</b> 콕 누르면 넣거나 빼요.</span></p>${cnt>1?`<button class="btn wd" style="margin:0 0 14px" data-a="ysOne">이거 실 하나예요</button>`:""}
 <div class="ysl">${ys.g.map((g,i)=>{const y=g.old&&Y(g.old);return`<div class="ysr ${g.on?'':'off'}"><button data-a="ysOn" data-id="${i}" aria-pressed="${g.on}" aria-label="${i+1}번 ${g.on?'빼기':'넣기'}"><canvas width="180" height="180" data-g="${i}"></canvas><i>${i+1}</i></button><div><b>${esc(g.nm)||yarnNm(g.hex,g.mix,g.fz)}</b><span class="dots">${[g.hex,...g.mix].map(h=>`<svg viewBox="-5 -5 10 10"><circle r="4.6" fill="${h}"/></svg>`).join('')}</span>${!g.on?'<small>빼뒀어요. 누르면 다시 넣어요</small>':`${g.pk.length>1?`<small>같은 실로 보여 ${g.pk.length}뭉치를 묶었어요 <button type="button" class="lk" data-a="ysCut" data-id="${i}">따로 넣기</button></small>`:''}${y?`<small>선반의 "${esc(y.name)}"과 비슷해요</small><div class="pick ysd">${[['skip',y.img?'이미 넣은 실':'사진만 붙이기'],['add','볼 수 더하기'],['new','새 실로']].map(([v,t])=>`<button data-a="ysDo" data-id="${i}" data-v="${v}" aria-pressed="${g.do==v}">${t}</button>`).join('')}</div>`:''}`}</div>${g.on&&g.do!='skip'?`<span class="ysq"><button data-a="ysN" data-id="${i}" data-v="-1" aria-label="줄이기">−</button><b>${qn(g.n)}</b><button data-a="ysN" data-id="${i}" data-v="1" aria-label="늘리기">+</button></span>`:''}</div>`}).join('')}</div>${miss().length?`<p class="pl">사진에 없는 실 ${miss().length}가지 (${esc(miss().slice(0,4).map(y=>y.name).join(', '))}${miss().length>4?' 등':''})</p><div class="pick" style="margin-bottom:16px">${[[true,'바구니에서 빼기'],[false,'그대로 두기']].map(([v,t])=>`<button data-a="ysOut" data-v="${v}" aria-pressed="${ys.out==v}">${t}</button>`).join('')}</div>`:''}
 <button class="btn main" style="width:100%" data-a="ysSave" ${n?'':'disabled'}>${n?`${n}가지 바구니에 넣기`:'넣을 실을 골라주세요'}</button>`);
 $('#sheet').scrollTop=s;
 $('#sheet').querySelectorAll('[data-g]').forEach(c=>{const g=ys.g[c.dataset.g],a=cutOf(g);c.getContext('2d').drawImage(g.pk[0].poly?realYarn(a,{color:g.hex,fz:g.fz,cut:1}):a,0,0,180,180)});
 const c=$('#ysc'),r=ys.img.height/ys.img.width,w=Math.min(c.parentNode.clientWidth-40,innerHeight*.46/r),d=dpr();
 c.style.width=w+'px';
 c.style.height=w*r+'px';
 c.width=w*d;
 c.height=w*r*d;
 const x=c.getContext('2d');
 x.drawImage(ys.img,0,0,c.width,c.height);
 ys.g.forEach((g,i)=>{
  if(g.on)g.pk.forEach(p=>{
   const X=p.x*c.width,Y=p.y*c.height,R=p.r*c.width;
   if(p.poly)curve(x,p.poly.map(([a,b])=>[a*c.width,b*c.height]));
   else{x.beginPath();x.arc(X,Y,R,0,7)}
   x.lineJoin='round';
   x.lineWidth=4.5*d;
   x.strokeStyle='#5A3650';
   x.stroke();
   x.lineWidth=2.4*d;
   x.strokeStyle='#fff';
   x.stroke();
   x.beginPath();
   x.arc(X,Y,9.5*d,0,7);
   x.fillStyle='#fff';
   x.fill();
   x.fillStyle='#5A3650';
   x.font=`${13*d}px Jua,sans-serif`;
   x.textAlign='center';
   x.textBaseline='middle';
   x.fillText(i+1,X,Y+d)
  })
 });
 let ln=null,drew=0;
 c.onpointerdown=e=>{ln=[[e.clientX,e.clientY]];drew=0;try{c.setPointerCapture(e.pointerId)}catch(_){}};
 c.onpointermove=e=>{
  if(!ln)return;
  const a=ln.at(-1),X=e.clientX,Y=e.clientY;
  if(Math.hypot(X-a[0],Y-a[1])<3)return;
  const b=c.getBoundingClientRect(),f=c.width/b.width;
  ln.push([X,Y]);
  if(ln.length<4)return;
  x.lineCap='round';
  for(const[w,s]of[[7,'#fff'],[4,'#C94F6D']]){
   x.lineWidth=w*d;
   x.strokeStyle=s;
   x.beginPath();
   ln.slice(-4).forEach((p,i)=>x[i?'lineTo':'moveTo']((p[0]-b.left)*f,(p[1]-b.top)*f));
   x.stroke()
  }
 };
 c.onpointercancel=()=>{ln=null;ysUI()};
 c.onpointerup=()=>{
  const l=ln;
  ln=null;
  if(!l||l.length<9)return;
  drew=1;
  const b=c.getBoundingClientRect(),
  P=evenP(l,30).map(([X,Y])=>[Math.max(0,Math.min(1,(X-b.left)/b.width)),Math.max(0,Math.min(1,(Y-b.top)/b.height))]);
  if(polyA(P.map(([X,Y])=>[X*b.width,Y*b.height])).a<500){toast('실 둘레를 한 바퀴 빙 둘러 그려주세요');return ysUI()}
  ysPoly(P)
 };
 c.onclick=e=>{
  if(drew){drew=0;return}const b=c.getBoundingClientRect(),px=(e.clientX-b.left)/b.width,py=(e.clientY-b.top)/b.height,h=ys.g.find(g=>g.on&&g.pk.some(p=>Math.hypot(p.x-px,(p.y-py)*r)<p.r*.8));
  hap();
  if(h){
   const k=h.pk.findIndex(p=>Math.hypot(p.x-px,(p.y-py)*r)<p.r*.8);
   if(h.pk.length>1){h.pk.splice(k,1);h.n=h.pk.reduce((t,p)=>t+ballN(p.r/ys.R),0)}else h.on=false;
   return ysUI()
  }
  const o=ys.near(px,py);
  ys.R||=o.pk[0].r;
  o.skin=false;
  o.n=ballN(o.pk[0].r/ys.R);
  ysAdd(o).on=true;
  ysUI()
 }
}
// 손가락으로 두른 실: 그 안에 있던 동그라미는 이 하나로 바뀐다
function ysPoly(P,all){
 const fz=ys.g.some(g=>g.fz&&g.pk.some(p=>inPoly(P,p.x,p.y)));
 ys.g=all?[]:ys.g.map(g=>({
  ...g,
  pk:g.pk.filter(p=>!(inPoly(P,p.x,p.y)||[0,1,2,3,4,5,6,7].filter(i=>inPoly(P,p.x+Math.cos(i*.785)*p.r,p.y+Math.sin(i*.785)*p.r*ys.img.width/ys.img.height)).length>2))
 })).filter(g=>g.pk.length);
 const o=polyBall(ys.at,ys.img,P,fz);
 ys.R=Math.max(o.pk[0].r,0,...ys.g.filter(g=>g.on).flatMap(g=>g.pk.map(p=>p.r)));
 ys.g.forEach(g=>g.n=g.pk.reduce((t,p)=>t+ballN(p.r/ys.R),0));
 o.n=ballN(o.pk[0].r/ys.R);
 ysAdd(o).on=true;
 ys.g.sort((a,b)=>b.pk[0].r-a.pk[0].r);
 ys.one=0;
 ys.out=false;
 hap('ok');
 ysUI()
}
Object.assign(WA,{
 ysOne(){const P=hullOf(ys.g,ys.img.width,ys.img.height);if(P)ysPoly(P,1)},
 ysOut(_,e,el){ys.out=el.dataset.v=='true';ysUI()},
 gone(){
  sheet(`<h2>다 썼거나 뺀 실</h2><p class="muted">누르면 볼 수를 고쳐서 다시 바구니에 넣을 수 있어요.</p><div class="list">${S.yarns.filter(y=>!here(y)).map(y=>`<button class="item" data-a="editY" data-id="${y.id}"><canvas class="ybig" data-y="${y.id}" style="width:56px;height:56px;margin:0"></canvas><div><b>${esc(y.name)}</b><span class="muted">${y.out?'뺀 실':'다 쓴 실'}</span></div></button>`).join('')}</div>`);
  ybigs()
 },
 ysHere(){ysWait?.skip?.()},
 async verGo(){try{await flush()}catch(e){}location.reload()},
 async reCam(id){close();yarnShot((await ask('image/*',false,true))[0],id)},
 async reAlb(id){close();yarnShot((await ask('image/*'))[0],id)},
 rePic(id){
  sheet(`<h2>가까이 찍기</h2><p>실뭉치 하나가 화면에 가득 차게, 밝은 곳에서 찍어주세요. 가닥과 섞인 색까지 보여서 비슷한 실과 헷갈리지 않아요.</p><div class="row"><button class="btn main" data-a="reCam" data-id="${id}">사진 찍기</button><button class="btn" data-a="reAlb" data-id="${id}">앨범에서</button></div>`)
 },
 async reOk(){
  const n=reN;
  let y=n&&Y(n.id);
  if(!y){reN=null;return close()}
  if(n.w)return;
  n.w=1;
  const id=uid(),old=y.img;
  await put('blob',id,n.b).catch(e=>{n.w=0;throw e});   // 자리가 없어 실패하면 다시 누를 수 있게
  y=Y(n.id)||y;
  reN=null;
  Object.assign(y,{img:id,color:n.o.hex,mix:n.o.mix,fz:n.o.fz,cut:n.o.pk[0].poly?1:0,px:n.px});
  if(old)await del('blob',old);
  save();
  close();
  render();
  toast('사진을 바꿨어요')
 },
 async yarnPic(){
  if(S.fk&&!aiOn)try{aiOn=(await api('yarn')).on}catch(e){}const ai=aiOn&&S.fk;
  sheet(`<h2>사진으로 실 넣기</h2><p>실을 찍으면 한 개인지 여러 개인지 보고, 사진 속 모습 그대로 오려서 바구니에 넣어드려요.</p>`+'<div class="row"><button class="btn main" data-a="ysCam">사진 찍기</button><button class="btn" data-a="ysAlb">앨범에서</button></div>'+(ai?`<div class="grp" style="margin-top:16px">${swr('opt.ai',S.opt.ai!==false,'클로드가 꼼꼼히 찾기','겹친 실, 작은 실, 털실도 모양대로 오려요')}</div><p class="muted">켜두면 이 사진이 클로드를 만든 Anthropic으로 보내져요. ${S.acct?'Anthropic은 최대 30일 보관할 수 있어요. 끄면 보내지 않아요. 오려 낸 실 사진은 내 계정에도 저장돼요.':'뜨숲 서버에는 남기지 않지만 Anthropic은 최대 30일 보관할 수 있어요. 끄면 사진이 폰 밖으로 나가지 않아요.'}</p>`:`<p class="muted">비닐에서 꺼내고, 민무늬 바닥에 놓고, 위에서 찍으면 제일 잘 찾아요. ${S.acct?'사진은 내 계정에도 저장돼요. 내가 따로 보여 주지 않으면 나만 볼 수 있어요.':'사진은 폰 밖으로 나가지 않아요.'}</p>`))
 },
 async ysCam(){yarnShot((await ask('image/*',false,true))[0])},
 async ysAlb(){yarnShot((await ask('image/*'))[0])},
 ysOn(i){ys.g[i].on=!ys.g[i].on;ysUI()},
 ysDo(i,e,el){ys.g[i].do=el.dataset.v;ysUI()},
 ysN(i,e,el){const g=ys.g[i],up=+el.dataset.v>0;g.n=up?Math.floor(g.n*2+.01)/2+.5:Math.max(.25,Math.ceil(g.n*2-.01)/2-.5);ysUI()},
 ysCut(i){const g=ys.g[i];ys.g.splice(i,1,...g.pk.map(p=>({...g,mix:[...g.mix],pk:[p],n:ballN(p.r/ys.R)})));ysUI()},
 async ysSave(){
  let a=0,b=0,k=0;
  const L=ys.g.filter(g=>g.on&&(g.do!='skip'||!Y(g.old)?.img)),used=new Set(S.yarns.map(y=>y.name)),Z=ys;
  $('[data-a=ysSave]').disabled=true;
  const go=ys.out?miss():[];
  const big=g=>g.pk.reduce((m,q)=>q.r>m.r?q:m),shot=async g=>{const id=uid();await put('blob',id,await cutBlob(Z.img,g,big(g))).catch(e=>{const b=$('[data-a=ysSave]');if(b)b.disabled=false;throw e});return id};
  // 사진을 모두 저장한 다음에 바구니를 바꾼다. 도중에 실패해서 다시 눌러도 두 번 들어가지 않는다
  const R=[];
  for(const g of L.reverse())try{R.push([g,await shot(g)])}catch(e){for(const[,i]of R)await del('blob',i).catch(()=>{});throw e}
  go.forEach(y=>{y=Y(y.id);if(y)y.out=1});
  for(const[g,img]of R){
   const y=g.do!='new'&&Y(g.old);
   if(y){
    if(g.do=='add'){y.qty=String(r4((+y.qty||0)+g.n));y.ov=0;noCal(y.id);b++}else k++;
    if(!y.img)Object.assign(y,{img,color:g.hex,mix:g.mix,fz:g.fz,cut:big(g).poly?1:0,px:pxOf(Z.img,big(g))});
    else await del('blob',img)
   }else{
    const t=g.nm||yarnNm(g.hex,g.mix,g.fz);
    let m=t,i=2;
    while(used.has(m))m=t+' '+i++;
    used.add(m);
    S.yarns.unshift({id:uid(),name:m,color:g.hex,mix:g.mix,fz:g.fz,img,cut:big(g).poly?1:0,px:pxOf(Z.img,big(g)),qty:String(r4(g.n)),brand:'',lot:'',memo:''});
    a++
   }
  }
  ys=null;
  save();
  close();
  render();
  toast([a&&`실 ${a}가지를 넣었어요`,b&&`${b}가지는 볼 수를 더했어요`,k&&`${k}가지는 사진을 붙였어요`,go.length&&`${go.length}가지는 뺐어요`].filter(Boolean).join(', '))
 }
});
