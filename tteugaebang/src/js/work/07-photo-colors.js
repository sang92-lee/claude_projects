/* ---------- 사진 속 실 색: 비슷한 색끼리 묶어 많은 순서로. 코 사이 그늘은 빼고 밝은 쪽을 쓴다 ---------- */
const lab=(r,g,b)=>{
 const f=v=>{v/=255;return v>.04045?((v+.055)/1.055)**2.4:v/12.92},
 R=f(r),
 G=f(g),
 B=f(b),
 h=t=>t>.008856?Math.cbrt(t):7.787*t+.1379,
 X=h((R*.4124+G*.3576+B*.1805)/.9505),
 Y=h(R*.2126+G*.7152+B*.0722),
 Z=h((R*.0193+G*.1192+B*.9505)/1.089);
 return[116*Y-16,500*(X-Y),200*(Y-Z)]
};
function yarnColors(src,box=[.22,.22,.78,.78]){
 const n=80,c=document.createElement('canvas');
 c.width=c.height=n;
 const W=src.naturalWidth||src.width,H=src.naturalHeight||src.height,x=c.getContext('2d');
 x.imageSmoothingQuality='high';
 x.drawImage(src,box[0]*W,box[1]*H,(box[2]-box[0])*W,(box[3]-box[1])*H,0,0,n,n);
 const d=x.getImageData(0,0,n,n).data,P=[];
 for(let i=0;i<n*n;i++){
  const o=i*4,l=lab(d[o],d[o+1],d[o+2]),u=(i%n)/n-.5,v=Math.floor(i/n)/n-.5;
  P.push({c:[d[o],d[o+1],d[o+2]],l,f:[l[0]*.45,l[1]*1.5,l[2]*1.5],w:Math.exp(-(u*u+v*v)*5)})
 }
 const D=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2,C=[P[n*n/2+n/2].f];
 while(C.length<7){let b=null,m=-1;for(let i=0;i<P.length;i+=7){const q=Math.min(...C.map(c=>D(c,P[i].f)));if(q>m){m=q;b=P[i].f}}if(m<30)break;C.push(b)}
 for(let it=0;it<12;it++){
  const s=C.map(()=>[0,0,0,0]);
  for(const p of P){
   let b=0;
   for(let j=1;j<C.length;j++)if(D(C[j],p.f)<D(C[b],p.f))b=j;
   p.g=b;
   const q=s[b];
   q[0]+=p.f[0]*p.w;
   q[1]+=p.f[1]*p.w;
   q[2]+=p.f[2]*p.w;
   q[3]+=p.w
  }
  s.forEach((q,j)=>{if(q[3])C[j]=[q[0]/q[3],q[1]/q[3],q[2]/q[3]]})
 }
 const all=P.reduce((t,p)=>t+p.w,0);
 let O=C.map((c,j)=>{
  const q=P.filter(p=>p.g==j).sort((a,b)=>a.l[0]-b.l[0]);
  if(!q.length)return null;
  const u=q.slice(Math.floor(q.length*.5),Math.max(1,Math.ceil(q.length*.92))),
  m=[0,1,2].map(i=>Math.min(255,u.reduce((t,p)=>t+p.c[i],0)/u.length*1.06));
  return{rgb:m,l:lab(...m),q:u,s:q.reduce((t,p)=>t+p.w,0)/all}
 }).filter(Boolean).sort((a,b)=>b.s-a.s);
 // 같은 색의 그늘은 밝은 쪽에 합친다
 const hue=l=>Math.atan2(l[2],l[1]),ch=l=>Math.hypot(l[1],l[2]);
 const R=[];
 for(const o of O.sort((a,b)=>b.l[0]-a.l[0])){
  const m=R.find(q=>{
   const e=Math.hypot(q.l[0]-o.l[0],q.l[1]-o.l[1],q.l[2]-o.l[2]);
   const dh=Math.abs(Math.atan2(Math.sin(hue(q.l)-hue(o.l)),Math.cos(hue(q.l)-hue(o.l))));
   return e<9||ch(q.l)>9&&ch(o.l)>7&&dh<.3&&e<42
  });
  if(m){if(o.s>m.s&&o.l[0]>m.l[0]-14){m.rgb=o.rgb;m.l=o.l}if(o.l[0]>m.l[0]-22)m.q=m.q.concat(o.q);m.s+=o.s}else R.push(o)
 }
 // 손이 같이 찍힌 것 같은 살색은 뒤로 보낸다
 for(const o of R){const h=hue(o.l)*57.3,k=ch(o.l);o.skin=h>25&&h<75&&k>13&&k<42&&o.l[0]>30&&o.l[0]<82;o.r=o.s*(o.skin?.3:1)}
 R.sort((a,b)=>b.r-a.r);
 const hx=m=>'#'+m.map(v=>Math.min(255,Math.round(v)).toString(16).padStart(2,'0')).join('').toUpperCase(),top=R[0];
 if(!top)return[];
 // 섞은 실: 제일 많은 색 안에서 은은하게 다른 색조(분홍 기, 흰 기)를 한 번 더 나눈다
 const Q=top.q,av=[1,2].map(i=>Q.reduce((t,p)=>t+p.l[i],0)/Q.length),far=[];
 for(let k=0;k<12;k++){
  const h=k/12*6.283,
  z=Q.map(p=>[(p.l[1]-av[0])*Math.cos(h)+(p.l[2]-av[1])*Math.sin(h),p]).sort((a,b)=>b[0]-a[0]).slice(0,Math.max(6,Q.length*.1|0)),
  m=[0,1,2].map(i=>z.reduce((t,e)=>t+e[1].c[i],0)/z.length*1.05);
  far.push({m,l:lab(...m)})
 }
 const same=l=>{const h=Math.abs(Math.atan2(Math.sin(hue(l)-hue(top.l)),Math.cos(hue(l)-hue(top.l))));return l[0]<top.l[0]-7&&h<.45||l[0]<top.l[0]-26},
 okf=far.filter(f=>!same(f.l)),
 dE=(a,b)=>Math.hypot((a[0]-b[0])*.4,a[1]-b[1],a[2]-b[2]),
 sub=[];
 for(let n=0;n<2&&okf.length;n++){const b=okf.map(f=>({f,d:Math.min(dE(f.l,top.l),...sub.map(s=>dE(f.l,s.l)))})).sort((a,b)=>b.d-a.d)[0];if(b.d<6)break;sub.push(b.f)}
 const L=top.l[0];
 return[
  {c:hx(top.rgb),on:1},
  ...sub.map(s=>({c:hx(s.m),on:1})),
  ...R.slice(1).filter(o=>o.s>.05).map(o=>({c:hx(o.rgb),on:!o.skin&&o.s>.2&&(Math.abs(o.l[0]-L)<30||ch(o.l)>14)}))
 ].slice(0,7)
}
let found=[];
async function dye(p,src,box,ask=true){
 let i=src;
 if(src instanceof Blob){const u=URL.createObjectURL(src);i=new Image();i.src=u;await i.decode();URL.revokeObjectURL(u);p=P(p.id)||p}
 found=yarnColors(i,box);
 if(!found.length)return;
 const pick3=found.filter(o=>o.on).slice(0,3).map(o=>o.c);
 p.shot=pick3[0];
 p.shotMix=pick3.slice(1);
 save();
 if(p.id==S.cur&&tab=='home'){panel();room()}if(ask)dyeSheet(p)
}
function dyeSheet(p){
 mixSel=colsOf(p).map(c=>c.toUpperCase());
 const l=[...new Set([...found.map(o=>o.c),...mixSel])];
 sheet(`<h2>사진대로 바꿨어요</h2><p class="muted" style="margin-top:-8px">사진에서 찾은 실 색이에요. 다르면 눌러서 고쳐주세요. 세 가지까지 섞을 수 있어요.</p><form data-f="d" data-id="${p.id}">${pick('col','',l.map(c=>[c,'실 색 '+c,'sw big']))}<input type="hidden" name="color"><p class="pl">실 느낌</p>${pick('fz',p.fz?1:0,[[0,'매끈해요'],[1,'복슬복슬해요']])}<button class="btn main" style="width:100%">좋아요</button>${sc&&U(p)!='cm'?`<button type="button" class="btn" style="width:100%;margin-top:10px" data-a="dyeCount">${sc.clear?'단도 세어보기':'단 세어보기 (잘 안 보일 수 있어요)'}</button>`:''}</form>`);
 mixShow()
}
const dyeKeep=p=>{p.shot=mixSel[0];p.shotMix=mixSel.slice(1);p.fz=pv('fz')=='1';save()};
WA.dyeCount=()=>{dyeKeep(cur());render();countUI()};
WA.noShot=id=>{P(id).shot='';P(id).shotMix=[];save();render();openP(id)};
