/* ---------- 꼬물이 그리기 창, 친구 그림 주고받기 ---------- */
const DV=[-68,-158,136,170];
let dr=null;
const mine=()=>S.doos.findIndex(d=>d.k==S.me.kind),
dName=k=>(S.doos.find(d=>d.k==k)||S.pals.find(d=>d.k==k)||{n:DOOS.find(d=>d[0]==dMap(k))?.[1]||'Wiggly'}).n;
const dFace=k=>`<svg viewBox="-68 -162 136 178">${doodle(k,{knit:false,pose:'F'})}</svg>`;
// 꾸미기 창 맨 위 칸
function dRow(){
 const a=[...S.doos.map(d=>[d.k,d.n]),...DOOS],i=mine();
 return`<p class="pl">Who will you knit as?</p>${pick('me.kind',dMap(S.me.kind),a.map(([k,n])=>[k,dFace(k)+esc(n),'cr']))}${isD(S.me.kind)?`<div class="row" style="margin-top:-6px"><button type="button" class="btn" data-a="dEdit">Edit this one</button><button type="button" class="btn" data-a="dNew">Draw a new one</button></div>`:'<button type="button" class="btn" style="width:100%;margin-bottom:8px" data-a="dNew">Draw a new one</button>'}<div class="grp lks">${isD(S.me.kind)?'<button type="button" class="gr lkr" data-i="send" data-a="dSend">Send to a friend</button>':''}<button type="button" class="gr lkr" data-i="get" data-a="dGet">Get a friend's drawing</button></div>${isD(S.me.kind)&&i>=0?'<button type="button" class="lkp del" data-i="bin" data-a="dDel">Delete this drawing</button>':''}`
}
function dSheet(){
 const n=dr.n;
 sheet(`<div id="dwrap"><h2>Draw my Wiggly</h2><p id="dtip" class="muted" style="margin-top:-8px"></p><div class="dpw"><button type="button" class="dun" data-a="dUndo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6L4 11l5 5M4 11h10a5 5 0 0 1 0 10h-3"/></svg><small>Undo</small></button><button type="button" class="dun dre" data-a="dRedo"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l5 5l-5 5M20 11H10a5 5 0 0 0 0 10h3"/></svg><small>Redo</small></button><button type="button" class="dun dzm" data-a="dZoom" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.500 15.500L21 21M7.500 10.500h6M10.500 7.500v6"/></svg><small>Larger</small></button><canvas id="dpad" role="img" aria-label="Drawing board"></canvas><div class="dgh" id="dgh" hidden aria-hidden="true"><i></i><b></b><span></span></div></div><div class="dbot"><div id="dez"></div><div class="dtl dtools">${[['p','Line'],['o','Eyes'],['f','Fill'],['m','Move'],['b','Body color'],['e','Eraser']].map(([k,t])=>`<button type="button" class="btn" data-a="dTool" data-id="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${DTI[k]}</svg>${t}</button>`).join('')}</div><div id="dsel" hidden>${[['s','Smaller'],['l','Larger'],['a','Left'],['d','Right'],['c','One more'],['x','Delete']].map(([k,t])=>`<button type="button" data-a="dSel" data-id="${k}" ${k=='a'||k=='d'?`aria-label="Rotate ${t}"`:''}>${t}</button>`).join('')}</div><div id="dwt" hidden><span></span>${[0,1,2].map(i=>`<button type="button" data-a="dWt" data-id="${i}" aria-label="${['Thin','Medium','Thick'][i]}"><i style="--s:${[6,12,20][i]}px"></i></button>`).join('')}</div><p id="dnow" aria-live="polite"><canvas width="4" height="4" aria-hidden="true"></canvas><b></b></p><div class="dcol">${DPAL.map((c,i)=>`<button type="button" data-a="dCol" data-id="${i}" aria-label="${['Ink','White','Pink','Yellow','Leaf','Sky','Purple','Red','Chestnut','Cream'][i]}"><canvas data-c="${c}" width="4" height="4"></canvas></button>`).join('')}</div><div id="drec" hidden></div><button type="button" class="btn dfx" data-a="dFix" aria-pressed="${!S.opt.raw}"><b>Smooth lines as I draw</b><i></i></button><div class="dtl"><button type="button" class="btn" data-a="dTidy">Smooth lines</button><button type="button" class="btn" data-a="dClear">Clear all</button></div><label class="dn"><span class="pl">Name</span><input id="dname" maxlength="8" autocomplete="off" value="${esc(n)}" placeholder="Wiggly"></label></div><div class="dend"><button type="button" class="btn main" data-a="dSave">Knit as this one</button></div></div>`);
 for(const c of document.querySelectorAll('.dcol canvas')){const x=c.getContext('2d');x.fillStyle=c.dataset.c;x.fillRect(0,0,4,4)}
 dPad();
 dUI()
}
const vz=()=>dr.vz||1,
vb=()=>{
 const z=vz(),w=DV[2]/z,h=DV[3]/z;
 return[Math.max(DV[0],Math.min(DV[0]+DV[2]-w,dr.vx??DV[0])),Math.max(DV[1],Math.min(DV[1]+DV[3]-h,dr.vy??DV[1])),w,h]
};
const selC=()=>{const n={};for(const i of dr.sel)n[dr.S[i].c]=(n[dr.S[i].c]||0)+1;return+Object.keys(n).sort((a,b)=>n[b]-n[a])[0]},
dCi=()=>dr.t=='b'?dr.S[0]?.c??1:dr.t=='m'&&dr.sel?selC():dr.c;
// 누른 자리에서 가장 가까운 선이나 눈
function hitAt([X,Y],D){
 let b=0;
 dr.S.forEach((s,i)=>{
  if(!i)return;
  const q=s.t=='f'||s.p.length<2?s.p:s.p.slice(1).flatMap((c,j)=>[0,.34,.67,1].map(u=>[s.p[j][0]+(c[0]-s.p[j][0])*u,s.p[j][1]+(c[1]-s.p[j][1])*u]));
  let d=Math.min(...q.map(c=>Math.hypot(c[0]-X,c[1]-Y)))-(s.p.length<2?dW(s.w)*.7:0);
  if(s.t=='f'){const c=boxOf(s.p);if(Math.abs(X-c.x)<c.w/2&&Math.abs(Y-c.y)<c.h/2)d=Math.min(d,6)}
  if(d<=D){D=d;b=i}
 });
 return b
}
// 서로 닿아 있는 선들은 한 덩어리다 (리본, 왕관, 눈과 눈 속 반짝임)
function groupOf(i){
 const S=dr.S,
 g=new Set([i]),
 near=(a,b)=>{
  const A=boxOf(a.p),B=boxOf(b.p),ra=a.p.length<2?dW(a.w):dW(a.w)/2,rb=b.p.length<2?dW(b.w):dW(b.w)/2,m=ra+rb+1.5;
  if(Math.abs(A.x-B.x)>(A.w+B.w)/2+m||Math.abs(A.y-B.y)>(A.h+B.h)/2+m)return false;
  return a.p.some(p=>b.p.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<m+(a.t=='f'||b.t=='f'?3:0)))
 };
 for(let n=-1;n!=g.size;){n=g.size;S.forEach((s,j)=>{if(j&&!g.has(j)&&[...g].some(k=>near(s,S[k])||s.g&&s.g==S[k].g))g.add(j)})}
 return[...g].sort((a,b)=>a-b)
}
const selBox=(L=dr.sel.map(i=>dr.S[i]))=>{
 let a=1e9,b=1e9,c=-1e9,d=-1e9;
 for(const s of L)for(const[x,y]of s.p){const r=s.p.length<2?dW(s.w):dW(s.w)/2;a=Math.min(a,x-r);b=Math.min(b,y-r);c=Math.max(c,x+r);d=Math.max(d,y+r)}
 return{x:(a+c)/2,y:(b+d)/2,w:c-a,h:d-b}
};
// 고른 것을 옮기고 키우고 돌린다. 종이 밖으로는 못 나간다
function selPut(L,dx,dy,k=1,a=0){
 const c=selBox(L),C=Math.cos(a),Z=Math.sin(a);
 let N=L.map(s=>({
  ...s,
  w:k==1?s.w:Math.max(1,Math.min(9,Math.round(s.w*(s.p.length<2?k:Math.sqrt(k))))),
  p:s.p.map(([x,y])=>{x=(x-c.x)*k;y=(y-c.y)*k;return[c.x+x*C-y*Z+dx,c.y+x*Z+y*C+dy]})
 }));
 const X=N.flatMap(s=>s.p.map(q=>q[0])),
 Y=N.flatMap(s=>s.p.map(q=>q[1])),
 x0=Math.min(...X),
 x1=Math.max(...X),
 y0=Math.min(...Y),
 y1=Math.max(...Y);
 if(x1-x0>132||y1-y0>164)return null;
 const mx=x0<-66?-66-x0:x1>66?66-x1:0,my=y0<-156?-156-y0:y1>9?9-y1:0;
 if(mx||my)N=N.map(s=>({...s,p:s.p.map(([x,y])=>[x+mx,y+my])}));
 return N
}
const selSet=N=>{if(N)dr.sel.forEach((i,j)=>dr.S[i]=N[j]);return N};
function dUI(){
 if(!$('#dpad'))return;
 ezUI();
 const has=dr.S.length;
 $('.dbot').classList.toggle('has',!!has);
 $('#dtip').textContent=!has?'Pick a body below, or draw one with your finger.':dr.t=='f'?'Rub to color like a crayon. Tap a closed spot to fill it all at once.':dr.t=='o'?'Tap to add an eye. Hold and it\'ll grow bigger and bigger.':dr.t=='b'?'Tap a color to change the body color.':dr.t=='e'?'Rub to erase. Only what you rub goes away.':dr.t=='m'?(dr.sel?'Drag to move it. Spread two fingers to make it bigger, or twist to rotate it.':'Tap the eye, mouth, or extra you want to move.'):'Draw with your finger. Hold before you draw for a thicker line.';
 if(dr.t!='m')dr.sel=null;
 if(dr.sel?.some(i=>!dr.S[i]))dr.sel=null;
 const u=$('[data-a=dUndo]');
 if(u)u.disabled=!dr.h.length;
 $('[data-a=dRedo]').disabled=!dr.r?.length;
 const zb=$('[data-a=dZoom]');
 zb.setAttribute('aria-pressed',vz()>1);
 zb.querySelector('small').textContent=vz()>1?'Original':'Larger';
 $('#dsel').hidden=!dr.sel;
 document.querySelectorAll('.dcol button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.id==dCi()));
 document.querySelectorAll('[data-a=dTool]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.id==dr.t);b.disabled=!has&&b.dataset.id!='p';b.querySelector('.bk')?.remove()});
 dNow();
 dWtUI();
 dGhost();
 dDraw()
}
// 굵기는 눈에 보이는 단추로 고른다. 꾹 누르기는 지름길
const WT={p:[1,3,6],o:[2,4,7]};
function dWtUI(){
 const e=$('#dwt'),L=dr.S.length&&WT[dr.t];
 if(!e)return;
 e.hidden=!L;
 if(!L)return;
 const v=dr.t=='p'?dr.pw||3:dr.ew||4;
 e.querySelector('span').textContent=dr.t=='p'?'Thickness':'Eye size';
 e.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',L[i]==v))
}
// 꾹 누르기를 아직 안 해본 사람에게는 손가락이 누르는 모습을 그림판 위에서 보여준다. 그림판을 건드리면 사라진다
function dGhost(){
 const e=$('#dgh');
 if(!e)return;
 const on=!S.opt.hl&&dr.S.length>0&&WT[dr.t]&&dr.gh!=dr.t;
 e.hidden=!on;
 if(on)e.querySelector('span').textContent=dr.t=='o'?'Hold to make it bigger':'Hold, then draw for a thicker line'
}
// 지금 고른 도구와 색을 한 줄로 알려주고, 고른 색에는 체크를 그린다
function dNow(){
 const e=$('#dnow'),ci=dCi(),no=dr.t=='e'||dr.t=='m'&&!dr.sel;
 if(!e)return;
 e.querySelector('b').textContent=dr.t=='e'?'Eraser selected':no?'Move selected':`${{m:'Selected',o:'Eyes',p:'Line',f:'Fill',b:'Body color'}[dr.t]}, now ${DNAME[ci]}`;
 const c=e.querySelector('canvas'),x=c.getContext('2d');
 c.hidden=no;
 x.fillStyle=DPAL[ci];
 x.fillRect(0,0,4,4);
 const w=document.querySelector('.dcol');
 w.classList.toggle('off',no);
 w.querySelectorAll('button').forEach((b,i)=>{
  const c=b.querySelector('canvas'),x=c.getContext('2d'),on=!no&&i==ci;
  c.width=c.height=88;
  x.fillStyle=DPAL[i];
  x.fillRect(0,0,88,88);
  if(on){
   x.lineCap=x.lineJoin='round';
   for(const[s,q]of[['#FFFDF8',17],['#3B2A36',9]]){x.strokeStyle=s;x.lineWidth=q;x.stroke(new Path2D('M26 46l13 13l24-28'))}
  }
 })
}
// 꾹 누르고 있으면 점점 굵어진다. 끝까지 커지면 다시 얇아진다. 세게 누르는 걸 알아채는 폰이면 더 빨리 굵어진다
let hd1=0;
function dHold(e){
 clearTimeout(hd1);
 dr.p0=e.pressure||0;
 dr.at0=[e.clientX,e.clientY];
 const tick=()=>{const l=dr?.live;if(!l||l.mv)return;l.w=l.w>=9?1:l.w+1;if(!S.opt.hl){S.opt.hl=1;save()}hap(4);dDraw();hd1=setTimeout(tick,dr.hard?70:170)};
 dr.hard=0;
 hd1=setTimeout(tick,380)
}
function dMv(e){
 const l=dr.live;
 if(l.mv)return true;
 if(dr.p0>0&&e.pressure>dr.p0*1.5)dr.hard=1;
 if(Math.hypot(e.clientX-dr.at0[0],e.clientY-dr.at0[1])<7)return false;
 clearTimeout(hd1);
 return l.mv=true
}
const still=()=>.5;
function dInk(x,s){
 const c=DPAL[s.c],q=dW(s.w);
 x.lineCap=x.lineJoin='round';
 if(s.p.length==1){x.fillStyle=c;x.beginPath();x.ellipse(s.p[0][0],s.p[0][1],q*.95,q*1.06,0,0,7);x.fill();return}
 const P=new Path2D(dPath(s.p,s.t!='p',still,0));
 if(s.t!='p'){x.fillStyle=c;x.fill(P)}if(s.t!='f'){x.strokeStyle=s.t=='b'?DPAL[0]:c;x.lineWidth=q;x.stroke(P)}
}
function dDraw(){
 const c=$('#dpad');
 if(!c)return;
 const w=c.clientWidth,h=c.clientHeight,d=dpr(),W=Math.round(w*d),H=Math.round(h*d);
 if(!W)return;
 if(c.width!=W||c.height!=H){c.width=W;c.height=H}const V=vb(),x=c.getContext('2d'),k=W/V[2];
 x.setTransform(1,0,0,1,0,0);
 x.fillStyle='#FFFDF8';
 x.fillRect(0,0,W,H);
 x.setTransform(k,0,0,k,-V[0]*k,-V[1]*k);
 x.setLineDash([3,4]);
 x.strokeStyle='#C9A08A';
 x.lineWidth=1.2;
 x.beginPath();
 x.moveTo(-60,5);
 x.lineTo(60,5);
 x.stroke();
 if(!dr.S.length&&!dr.live){x.strokeStyle='#E3CDBF';x.lineWidth=2;x.stroke(new Path2D(dPath(dDec0(DOO0[0][0])[0].p,true,still,0)))}
 x.setLineDash([]);
 {
  const k=dLastU(dr.S);
  dr.S.forEach((s,i)=>{dInk(x,s);if(k&&i==k){x.strokeStyle=DPAL[0];x.lineWidth=dW(dr.S[0].w);x.stroke(new Path2D(dPath(dr.S[0].p,true,still,0)))}})
 }
 if(dr.live)dInk(x,{...dr.live,t:dr.live.t=='b'||dr.live.t=='f'?'p':dr.live.t,w:dr.live.t=='f'?9:dr.live.w,c:dr.live.t=='b'?0:dr.live.c,p:dr.live.p});
 // 손과 바늘이 올 자리
 x.globalAlpha=.3;
 x.strokeStyle=DPAL[0];
 x.lineWidth=3;
 for(const u of[-1,1]){x.beginPath();x.ellipse(u*21,-31,8.2,7,0,0,7);x.stroke()}
 x.beginPath();
 x.moveTo(-27,-22);
 x.lineTo(14,-43);
 x.moveTo(27,-22);
 x.lineTo(-14,-43);
 x.stroke();
 x.globalAlpha=1;
 if(dr.live?.o){
  const[a,b]=dr.live.p[0],R=dW(dr.live.w)+2.2;
  x.strokeStyle='#C24D6B';
  x.lineWidth=1;
  if(dr.snap){x.setLineDash([2.5,2.5]);x.beginPath();x.moveTo(dr.snap[0],dr.snap[1]);x.lineTo(a,b);x.stroke();x.setLineDash([])}
  x.beginPath();
  x.arc(a,b,R,0,7);
  x.stroke()
 }
 if(dr.sel){
  const b=selBox(),u=1/vz(),m=3*u;
  if(dr.mid){
   x.strokeStyle='#8FB3CC';
   x.lineWidth=1.2*u;
   x.setLineDash([3*u,3*u]);
   x.beginPath();
   x.moveTo(b.x,-158);
   x.lineTo(b.x,10);
   x.stroke();
   x.setLineDash([])
  }
  for(const[c,w]of[['#FFFDF8',3.4],['#C24D6B',1.6]]){x.strokeStyle=c;x.lineWidth=w*u;x.beginPath();x.roundRect(b.x-b.w/2-m,b.y-b.h/2-m,b.w+2*m,b.h+2*m,5*u);x.stroke()}
 }
 dLoupe()
}
// 떨린 선을 다듬는다: 고르게 다시 찍고, 뾰족한 귀는 남기고, 나머지는 부드럽게. 거의 동그라미면 동그랗게, 거의 직선이면 곧게
const dd=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function even(p,n,loop){
 const q=loop?[...p,p[0]]:p,L=[0];
 for(let i=1;i<q.length;i++)L.push(L[i-1]+dd(q[i],q[i-1]));
 const T=L.at(-1),o=[];
 let j=1;
 for(let i=0;i<n;i++){
  const d=T*i/(loop?n:n-1);
  while(j<q.length-1&&L[j]<d)j++;
  const u=(d-L[j-1])/(L[j]-L[j-1]||1);
  o.push([q[j-1][0]+(q[j][0]-q[j-1][0])*u,q[j-1][1]+(q[j][1]-q[j-1][1])*u])
 }
 return o
}
function blur(p,s,loop){
 if(s<.4||p.length<4)return p;
 const n=p.length,
 K=Math.ceil(s*2.5),
 at=i=>{
  if(loop)return p[(i%n+n)%n];
  if(i<0){const q=p[Math.min(n-1,-i)];return[2*p[0][0]-q[0],2*p[0][1]-q[1]]}
  if(i>=n){const q=p[Math.max(0,2*(n-1)-i)];return[2*p[n-1][0]-q[0],2*p[n-1][1]-q[1]]}
  return p[i]
 };
 return p.map((_,i)=>{let a=0,b=0,w=0;for(let k=-K;k<=K;k++){const g=Math.exp(-k*k/2/s/s),q=at(i+k);a+=q[0]*g;b+=q[1]*g;w+=g}return[a/w,b/w]})
}
const boxOf=p=>{
 const X=p.map(q=>q[0]),Y=p.map(q=>q[1]),a=Math.min(...X),b=Math.max(...X),c=Math.min(...Y),d=Math.max(...Y);
 return{x:(a+b)/2,y:(c+d)/2,w:b-a,h:d-c,b:d}
};
let SYM=.45;
function tidy(p,t){
 if(p.length<3)return p;
 let L=0;
 for(let i=1;i<p.length;i++)L+=dd(p[i],p[i-1]);
 const gap=dd(p[0],p.at(-1)),loop=t!='p'||gap<Math.max(4,L*.14)&&L>12&&p.length>6;
 if(L<4)return p;
 const step=Math.max(1,L/110),n=Math.max(6,Math.min(110,Math.round(L/step)));
 let q=even(p,n,false);
 // 처음과 끝이 어긋난 몸은 끝쪽을 살살 끌어와 붙인다
 if(loop){
  const v=[q[0][0]-q[n-1][0],q[0][1]-q[n-1][1]],m=Math.ceil(n*.3);
  if(gap<L*.12)for(let i=0;i<m;i++){const u=(1-i/m)**2/2;q[n-1-i]=[q[n-1-i][0]+v[0]*u,q[n-1-i][1]+v[1]*u];q[i]=[q[i][0]-v[0]*u,q[i][1]-v[1]*u]}
  q=even(q,n,true)
 }else{
  const a=q[0],b=q[n-1],off=Math.max(...q.map(c=>Math.abs((b[0]-a[0])*(a[1]-c[1])-(a[0]-c[0])*(b[1]-a[1]))/(gap||1)));
  if(off<Math.max(.9,gap*.07)&&L<gap*1.25)return[a,b]
 }
 const B=boxOf(q);
 if(loop&&t!='b'){
  let s=0,m=0;
  const R=q.map(c=>Math.hypot((c[0]-B.x)/(B.w/2||1),(c[1]-B.y)/(B.h/2||1)));
  m=R.reduce((a,b)=>a+b)/n;
  s=Math.sqrt(R.reduce((a,b)=>a+(b-m)**2,0)/n);
  if(s<.13&&m>.85){
   const N=Math.max(10,Math.min(40,Math.round(L/3)));
   return[...Array(N)].map((_,i)=>[B.x+Math.sin(i/N*6.283)*B.w/2*Math.min(1,m*1.03),B.y-Math.cos(i/N*6.283)*B.h/2*Math.min(1,m*1.03)])
  }
 }
 // 모서리 찾기: 살짝 고른 선에서 크게 꺾이는 곳만
 const g=blur(q,2.2/step,loop),
 w=Math.max(2,Math.round(Math.min(9,L*.11)/step)),
 ang=g.map((c,i)=>{
  const a=loop?g[(i-w+n)%n]:g[i-w],b=loop?g[(i+w)%n]:g[i+w];
  if(!a||!b)return 0;
  const u=[c[0]-a[0],c[1]-a[1]],v=[b[0]-c[0],b[1]-c[1]];
  return Math.abs(Math.atan2(u[0]*v[1]-u[1]*v[0],u[0]*v[0]+u[1]*v[1]))
 }),
 co=[];
 ang.forEach((a,i)=>{if(a>1.28){let top=1;for(let k=-w;k<=w;k++){const b=ang[loop?(i+k+n)%n:i+k]??0;if(b>a||b==a&&k<0)top=0}if(top)co.push(i)}});
 const sg=(t=='b'?6.5:Math.min(4.5,L*.045))/step;
 if(!co.length)q=blur(q,sg,loop);
 else{
  if(loop){const s=co[0];q=[...q.slice(s),...q.slice(0,s)];q.push(q[0]);for(let i=0;i<co.length;i++)co[i]-=s;co.push(n)}else{if(co[0]!=0)co.unshift(0);if(co.at(-1)!=n-1)co.push(n-1)}
  const o=[];
  for(let i=0;i<co.length-1;i++){const s=q.slice(co[i],co[i+1]+1),z=blur(s,Math.min(sg,s.length/5),false);z[0]=s[0];z[z.length-1]=s.at(-1);o.push(...(i?z.slice(1):z))}
  if(loop)o.pop();
  q=o
 }
 // 부드럽게 하며 줄어든 만큼 되돌리기
 const A=boxOf(q),sx=A.w>3?B.w/A.w:1,sy=A.h>3?B.h/A.h:1;
 q=q.map(([x,y])=>[B.x+(x-A.x)*Math.min(1.25,sx),B.y+(y-A.y)*Math.min(1.25,sy)]);
 if(t!='b')return q;
 // 몸: 왼쪽 오른쪽을 조금 닮게, 바닥에 앉히고 가운데로
 // 위 한가운데와 아래 한가운데에서 갈라 왼쪽 줄과 오른쪽 줄을 짝지어 섞는다
 const N=q.length,cr=[];
 for(let i=0;i<N;i++){const a=q[i],b=q[(i+1)%N];if((a[0]-B.x)*(b[0]-B.x)<=0&&a[0]!=b[0]){const u=(B.x-a[0])/(b[0]-a[0]);cr.push([i,a[1]+(b[1]-a[1])*u])}}
 if(cr.length>1){
  const u=cr.reduce((a,b)=>b[1]<a[1]?b:a),
  v=cr.reduce((a,b)=>b[1]>a[1]?b:a),
  cut=(i,j)=>{const o=[];for(let k=(i+1)%N;;k=(k+1)%N){o.push(q[k]);if(k==j||o.length>N)break}return o},
  tp=[B.x,u[1]],
  bt=[B.x,v[1]],
  h=Math.max(12,N>>1);
  if(u[0]!=v[0]){
   const a=even([tp,...cut(u[0],v[0]),bt],h,false),
   b=even([bt,...cut(v[0],u[0]),tp],h,false).reverse(),
   df=a.reduce((s,c,i)=>s+Math.hypot(c[0]+b[i][0]-2*B.x,c[1]-b[i][1]),0)/h;
   if(df<B.h*(SYM>.45?.24:.16)){
    const mx=(c,d)=>[c[0]*(1-SYM/2)+(2*B.x-d[0])*SYM/2,c[1]*(1-SYM/2)+d[1]*SYM/2];
    q=[...a.map((c,i)=>mx(c,b[i])),...b.map((c,i)=>mx(c,a[i])).reverse().slice(1,-1)]
   }
  }
 }
 const Z=boxOf(q);
 return q.map(([x,y])=>[Math.max(-66,Math.min(66,x-Z.x)),Math.max(-156,Math.min(9,y-Z.b+1))])
}
// 눈 두 개는 높이를 맞추고 얼굴 가운데를 두고 마주 보게
function pairUp(S,s){
 if(s.t!='p'||S.length<2)return;
 const B=boxOf(S[0].p),c=boxOf(s.p);
 if(c.w>16||c.h>16)return;
 for(let i=S.length-1;i>0;i--){
  const o=S[i];
  if(o===s||o.t!='p')continue;
  const a=boxOf(o.p);
  if((o.p.length==1)!=(s.p.length==1)||a.w>16||a.h>16||Math.abs(a.y-c.y)>10||Math.abs(a.x-c.x)<7||Math.abs(a.x-c.x)>62)continue;
  if((a.x-B.x)*(c.x-B.x)>0)continue;
  const Y=(a.y+c.y)/2,
  h=(Math.abs(a.x-B.x)+Math.abs(c.x-B.x))/2,
  far=Math.abs(Math.abs(a.x-B.x)-Math.abs(c.x-B.x))>14,
  mv=(q,b)=>{const X=far?b.x:B.x+Math.sign(b.x-B.x)*h;q.p=q.p.map(([x,y])=>[x+X-b.x,y+Y-b.y])};
  mv(o,a);
  mv(s,c);
  if(s.p.length==1)s.w=o.w;
  return
 }
}
// 한 번에 다듬기: 자리와 크기를 맞추고, 몸을 가지런히, 눈은 나란히, 입과 코는 가운데로
function primp(L){
 SYM=.85;
 try{
  const a=boxOf(L[0].p);
  L=L.map(s=>({...s,p:s.p.length>2?tidy(s.p,s.t):s.p}));
  const b=boxOf(L[0].p);
  L=L.map((s,i)=>i?{...s,p:s.p.map(([x,y])=>[x+b.x-a.x,y+b.b-a.b])}:s);
  L.forEach(s=>pairUp(L,s));
  for(const s of L.slice(1)){const c=boxOf(s.p);if(s.t=='p'&&Math.abs(c.x-b.x)<13&&c.w<44&&c.y<b.y+20)s.p=s.p.map(([x,y])=>[x-(c.x-b.x),y])}
  return fitS(L).map(s=>({...s,p:s.p.map(([x,y])=>[Math.max(-66,Math.min(66,x)),Math.max(-156,Math.min(9,y))])}))
 }finally{SYM=.45}
}
// 어울리는 몸 색과 눈 색 추천. 눈은 서로 나란한 점 두 개, 입은 그 아래 가운데 있는 선
const DREC=[[9,8],[1,0],[2,0],[5,0],[6,1],[3,8],[4,0],[8,9],[7,9]];
function dEyes(L){
 const B=boxOf(L[0].p),d=L.slice(1).filter(s=>s.t=='p'&&s.p.length==1);
 let b=[],D=1e9;
 d.forEach((s,i)=>d.slice(i+1).forEach(o=>{const[x,y]=s.p[0],[u,v]=o.p[0];if((x-B.x)*(u-B.x)>=0)return;const q=Math.abs(y-v)+Math.abs(x+u-2*B.x)*.6-(s.w+o.w)*2;if(q<D){D=q;b=[s,o]}}));
 return b.length?b:d.slice(0,1)
}
function dTint(L,b,e){
 const ey=dEyes(L),B=boxOf(L[0].p),y=Math.min(...ey.map(s=>s.p[0][1]));
 return L.map((s,i)=>{
  if(!i)return{...s,c:b};
  const c=boxOf(s.p),m=s.t=='p'&&s.p.length>1&&Math.abs(c.x-B.x)<14&&c.w<46&&c.y>y&&c.y<y+36;
  return ey.includes(s)||m&&(s.c==0||s.c==1||s.c==8||s.c==9||s.c==b)?{...s,c:e}:s
 })
}
function dRec(){
 const r=$('#drec');
 if(!r||!dr.S.length)return;
 const ey=dEyes(dr.S)[0]?.c,l=DREC.filter(([b,e])=>!(b==dr.S[0].c&&e==ey)).slice(0,8);
 r.hidden=false;
 r.innerHTML=`<p class="pl">How about these colors?</p><div class="recs">${l.map(([b,e])=>`<button type="button" data-a="dTint" data-id="${b}${e}" aria-label="${DNAME[b]} body, ${DNAME[e]} eyes">${dFace(dEnc(dTint(dr.S,b,e)))}</button>`).join('')}</div>`;
 paint(r)
}
const DNAME=['Ink','White','Pink','Yellow','Leaf','Sky','Purple','Red','Chestnut','Cream'];
const thin=(p,D)=>{
 const o=[p[0]];
 for(const q of p)if(Math.hypot(q[0]-o.at(-1)[0],q[1]-o.at(-1)[1])>=D)o.push(q);
 if(o.length>1&&p.at(-1)!=o.at(-1))o.push(p.at(-1));
 return o
};
const dKeep=()=>{dr.h.push(JSON.stringify(dr.S));dr.r=[]};
// 눈은 끌어서 자리를 맞춘다. 맞은편 눈과 높이나 간격이 비슷해지면 딱 맞춰 붙는다
function eyeAt([X,Y]){
 let x=X+dr.off[0],y=Y+dr.off[1];
 dr.snap=null;
 const m=boxOf(dr.S[0].p).x,
 o=dr.S.slice(1).filter(s=>s.t=='p'&&s.p.length==1&&(s.p[0][0]-m)*(x-m)<0&&Math.abs(s.p[0][1]-y)<14).sort((a,b)=>Math.abs(a.p[0][1]-y)-Math.abs(b.p[0][1]-y))[0];
 if(o){const[u,v]=o.p[0];if(Math.abs(v-y)<3.2){y=v;dr.snap=[u,v]}if(Math.abs(2*m-u-x)<3.2)x=2*m-u}
 return[Math.max(-66,Math.min(66,x)),Math.max(-156,Math.min(9,y))]
}
// 손가락에 가려진 자리를 위에 크게 보여준다. 동그라미는 실제로 찍히는 크기
function dLoupe(){
 const c=$('#dpad');
 let l=$('#dlp');
 const e=dr.at,s=dr.live;
 if(!e||!s){l?.remove();return}if(!l){l=document.createElement('canvas');l.id='dlp';l.setAttribute('aria-hidden','true');$('#dwrap').append(l)}
 const d=dpr(),N=124,Z=2,b=c.getBoundingClientRect(),V=vb(),q=s.p.at(-1),px=(q[0]-V[0])/V[2]*b.width,py=(q[1]-V[1])/V[3]*b.height;
 let L=b.left+px-N/2,U=b.top+py-N-46;
 if(U<8){U=8;L=b.left+px+(px>b.width/2?-N-54:54)}
 l.style.left=Math.max(6,Math.min(innerWidth-N-6,L))+'px';
 l.style.top=U+'px';
 if(l.width!=N*d)l.width=l.height=N*d;
 const x=l.getContext('2d'),k=c.width/b.width,w=N/Z;
 x.setTransform(d,0,0,d,0,0);
 x.fillStyle='#FFFDF8';
 x.fillRect(0,0,N,N);
 x.drawImage(c,(px-w/2)*k,(py-w/2)*k,w*k,w*k,0,0,N,N);
 const u=b.width/V[2]*Z,R=Math.max(3,(s.o?dW(s.w):dW(s.t=='b'?4:s.w)/2)*u);
 x.lineWidth=3.5;
 x.strokeStyle='#ffffffd9';
 x.beginPath();
 x.arc(N/2,N/2,R+2,0,7);
 x.stroke();
 x.lineWidth=1.6;
 x.strokeStyle='#C24D6B';
 x.beginPath();
 x.arc(N/2,N/2,R+2,0,7);
 x.stroke()
}
function dPad(){
 const c=$('#dpad');
 let id=null,mv=null;
 const at=e=>{
  const b=c.getBoundingClientRect(),V=vb();
  return[Math.max(-66,Math.min(66,(e.clientX-b.left)/b.width*V[2]+V[0])),Math.max(-156,Math.min(9,(e.clientY-b.top)/b.height*V[3]+V[1]))]
 };
 const F=new Map();
 let tw=null;
 const two=()=>{
  const[a,b]=[...F.values()],q=c.getBoundingClientRect();
  return{d:Math.max(20,Math.hypot(a.x-b.x,a.y-b.y)),a:Math.atan2(b.y-a.y,b.x-a.x),x:((a.x+b.x)/2-q.left)/q.width,y:((a.y+b.y)/2-q.top)/q.height}
 };
 const lift=e=>{F.delete(e.pointerId);if(tw&&F.size<2){tw=null;dr.mid=0;dUI()}};
 for(const k of['pointerup','pointercancel'])c.addEventListener(k,lift);
 c.addEventListener('pointerdown',e=>{
  F.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(tw||F.size>2)return;
  if(F.size==2){
   clearTimeout(hd1);
   if(dr.live?.o)dr.S=JSON.parse(dr.h.pop());
   id=null;
   mv=null;
   dr.er=null;
   dr.live=dr.at=dr.snap=null;
   try{c.setPointerCapture(e.pointerId)}catch(_){}const t=two(),V=vb();
   tw={...t,z:vz(),px:V[0]+t.x*V[2],py:V[1]+t.y*V[3],V};
   if(dr.t=='m'&&dr.sel){dKeep();tw.L=dr.sel.map(i=>JSON.parse(JSON.stringify(dr.S[i])))}
   return dDraw()
  }
  if(id!=null)return;
  e.preventDefault();
  if(dr.t=='m'){
   const a=at(e),B=dr.sel&&selBox(),pd=5/vz(),D=Math.max(7,13/vz());
   let g=B&&Math.abs(a[0]-B.x)<B.w/2+pd&&Math.abs(a[1]-B.y)<B.h/2+pd?dr.sel:null;
   if(!g){const h=hitAt(a,D);g=h?groupOf(h):null}
   if(!g){dr.sel=null;return dUI()}const nw=g!==dr.sel;
   dr.sel=g;
   id=e.pointerId;
   try{c.setPointerCapture(id)}catch(_){}mv={a,x:e.clientX,y:e.clientY,L:g.map(i=>JSON.parse(JSON.stringify(dr.S[i]))),on:0};
   if(nw){hap(6);dUI()}return
  }
  dr.gh=dr.t;
  $('#dgh').hidden=true;
  if(dr.S.length>=70&&dr.t!='e')return toast('It\'s wonderful just like this');
  id=e.pointerId;
  try{c.setPointerCapture(id)}catch(_){}if(dr.t=='e'){dr.er={k:0,a:at(e)};dRub(at(e));return dRubShow(at(e))}
  if(dr.t=='o'&&dr.S.length){
   const a=at(e);
   let b=0,D=10;
   dr.S.forEach((s,i)=>{if(i&&s.t=='p'&&s.p.length==1){const d=Math.hypot(s.p[0][0]-a[0],s.p[0][1]-a[1]);if(d<D+dW(s.w)){D=d-dW(s.w);b=i}}});
   dKeep();
   dr.off=[0,0];
   if(b){const[s]=dr.S.splice(b,1);dr.off=[s.p[0][0]-a[0],s.p[0][1]-a[1]];dr.live={...s,o:1,was:s.p[0]}}else dr.live={t:'p',c:dr.c,w:dr.ew||4,p:[a],o:1};
   dr.live.p=[eyeAt(a)];
   dr.at=e;
   dHold(e);
   return dDraw()
  }
  dr.at=e;
  const t=dr.S.length?(dr.t=='b'?'p':dr.t):'b';
  dr.live={t,c:t=='b'?1:dr.c,w:t=='b'?4:dr.pw||3,p:[at(e)]};
  if(t=='p')dHold(e);
  dDraw()
 });
 c.addEventListener('pointermove',e=>{
  if(F.has(e.pointerId))F.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(tw){
   if(F.size<2)return;
   const t=two();
   if(tw.L){const b=vb();selSet(selPut(tw.L,(t.x-tw.x)*b[2],(t.y-tw.y)*b[3],Math.max(.3,Math.min(4,t.d/tw.d)),t.a-tw.a))}else{const z=Math.max(1,Math.min(4,tw.z*t.d/tw.d)),w=DV[2]/z,h=DV[3]/z;dr.vz=z;dr.vx=tw.px-t.x*w;dr.vy=tw.py-t.y*h}
   return dDraw()
  }
  if(mv&&e.pointerId==id){
   if(!mv.on){if(Math.hypot(e.clientX-mv.x,e.clientY-mv.y)<4)return;mv.on=1;dKeep()}
   const a=at(e),b=selBox(mv.L);
   let dx=a[0]-mv.a[0],dy=a[1]-mv.a[1];
   const m=boxOf(dr.S[0].p).x;
   dr.mid=0;
   if(Math.abs(b.x+dx-m)<2/vz()){dx=m-b.x;dr.mid=1}selSet(selPut(mv.L,dx,dy));
   return dDraw()
  }
  if(e.pointerId==id&&dr.er){for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])dRub(at(q));return dRubShow(at(e))}
  if(e.pointerId!=id||!dr.live)return;
  if((dr.live.o||dr.live.t=='p')&&!dMv(e))return;
  dr.at=e;
  if(dr.live.o){dr.live.p=[eyeAt(at(e))];return dDraw()}
  for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e])dr.live.p.push(at(q));
  dDraw()
 });
 const end=e=>{
  if(e.pointerId!=id)return;
  id=null;
  if(dr.er){
   const k=dr.er.k,a0=dr.er.a;
   dr.er=null;
   if(k)hap(8);
   else if(e.type!='pointercancel'){
    let i=dr.S.length-1;
    while(i>0&&!(dr.S[i].t=='f'&&dInP(a0,dr.S[i].p)))i--;
    if(i>0){dKeep();dr.S.splice(i,1);hap(8)}else toast('Rub over what you want to erase')
   }
   return dUI()
  }
  if(mv){const o=mv.on;mv=null;dr.mid=0;if(o)hap(6);return dUI()}
  clearTimeout(hd1);
  const l=dr.live;
  if(l){delete l.mv;if(l.o)dr.ew=l.w}dr.live=null;
  dr.at=null;
  if(l?.o){dr.snap=null;if(e.type=='pointercancel')dr.S=JSON.parse(dr.h.pop());else{dr.S.push({t:'p',c:l.c,w:l.w,p:l.p});hap(8)}return dUI()}
  if(!l||e.type=='pointercancel')return dDraw();
  let p=l.p;
  const X=p.map(q=>q[0]),Y=p.map(q=>q[1]),w=Math.max(...X)-Math.min(...X),h=Math.max(...Y)-Math.min(...Y);
  if(l.t=='b'){if(w<26||h<30){toast('Please draw the body a little bigger');return dDraw()}}else if(Math.max(w,h)<3){if(l.t=='f')return dBucket(p[0]);p=[p[0]]}
  if(l.t=='f'){
   let q=thin(l.p,4);
   if(q.length>60)q=even(q,60,false);
   dKeep();
   let i=1;
   while(dr.S[i]&&dUnder(dr.S[i]))i++;
   dr.S.splice(i,0,{t:'p',c:l.c,w:9,p:q});
   if(dEnc(dr.S).length>8800){dr.S=JSON.parse(dr.h.pop());toast('No more room. Please undo a little to make space')}else hap(8);
   return dUI()
  }
  if(p.length>1){let D=1.8;p=thin(l.p,D);while(p.length>150)p=thin(l.p,D*=1.25)}
  if(l.t!='p'&&p.length<4&&p.length>1)return dDraw();
  dKeep();
  if(!S.opt.raw&&p.length>2)p=tidy(p,l.t);
  const s={...l,p};
  if(!S.opt.raw)pairUp([...dr.S,s],s);
  if(s.t=='f'){let i=1;while(dr.S[i]?.t=='f')i++;dr.S.splice(i,0,s)}else dr.S.push(s);
  if(dEnc(dr.S).length>8800){dr.S=JSON.parse(dr.h.pop());toast('No more room. Please undo a little to make space')}else hap(8);
  dUI()
 };
 c.addEventListener('pointerup',end);
 c.addEventListener('pointercancel',end)
}
document.addEventListener('input',e=>{if(dr&&e.target.id=='dname')dr.n=e.target.value});
const dOpen=(S0,n,i=-1)=>{
 const b=i+JSON.stringify(S0);
 if(dr?.h.length&&dr.b==b){dr.live=dr.at=dr.sel=dr.er=null;return dSheet()}
 dr={b,S:S0,n,i,c:0,w:3,t:'p',h:[],live:null};
 dSheet()
},
dCopy=async u=>{
 try{await navigator.clipboard.writeText(u);toast('Link copied. Paste it to your friend')}catch(e){sheet(`<h2>Send this link to your friend</h2><textarea readonly rows="6" style="width:100%">${esc(u)}</textarea>`)}
};
// 받은 글에서 그림 꺼내기. 정해진 모양이 아니면 버린다
const dRead=t=>{
 const m=/#d=([0-9a-z.]{8,9000})(?:&n=([^&\s]{0,200}))?/.exec(t||'');
 if(!m||!dDec('d:'+m[1]))return null;
 let n='';
 try{n=decodeURIComponent(m[2]||'')}catch(e){}return{k:'d:'+m[1],n:n.replace(/\s+/g,' ').trim().slice(0,8)||'Wiggly'}
};
let got=null;
function dHello(g){
 got=g;
 sheet(`<div style="text-align:center"><h2 style="padding:0 40px">${esc(g.n)} came to visit</h2><svg viewBox="-68 -162 136 178" width="190" style="margin:auto;display:block">${doodle(g.k,{yarn:'#8FB3CC',len:20})}</svg><p class="muted">Keep it and you can pick this Wiggly under Decorate.</p><button class="btn main" style="width:100%" data-a="dTake">Keep</button></div>`)
}
function dHash(){
 const g=dRead(location.hash);
 if(!location.hash.startsWith('#d='))return;
 history.replaceState(history.state,'',location.pathname+location.search);
 if(g)setTimeout(()=>dHello(g),900);
 else toast('The drawing link seems to be cut off. Ask your friend to send it again')
}
Object.assign(WA,{
 dNew(){dOpen([],'')},
 dEdit(){const i=mine();dOpen(dDec(S.me.kind)||[],i>=0?S.doos[i].n:'',i)},
 dCol(i){
  i=+i;
  if(dr.t=='m'){if(!dr.sel)return;const o=selC();dKeep();for(const j of dr.sel)if(dr.S[j].c==o)dr.S[j].c=i;hap(6);return dUI()}
  if(dr.t=='b'&&dr.S.length){dKeep();dr.S[0].c=i}else dr.c=i;
  dUI()
 },
 dTool(t){dr.t=t;dr.sel=null;if(t=='f'&&!dr.c)dr.c=2;dUI()},
 dFix(){S.opt.raw=S.opt.raw?0:1;save();document.querySelector('.dfx').setAttribute('aria-pressed',!S.opt.raw);dUI()},
 dTidy(){if(!dr.S.length)return;dKeep();dr.sel=null;dr.S=primp(dr.S);hap(10);dUI();dRec()},
 dTint(q){dKeep();dr.S=dTint(dr.S,+q[0],+q[1]);hap(8);dUI()},
 dUndo(){if(dr.h.length){(dr.r||=[]).push(JSON.stringify(dr.S));dr.S=JSON.parse(dr.h.pop());dr.sel=null}dUI()},
 dRedo(){if(dr.r?.length){dr.h.push(JSON.stringify(dr.S));dr.S=JSON.parse(dr.r.pop());dr.sel=null}dUI()},
 dZoom(){
  if(vz()>1)dr.vz=1,dr.vx=dr.vy=null;
  else{
   const e=dr.S.length?dEyes(dr.S)[0]:0,b=dr.sel?selBox():e?{x:boxOf(dr.S[0].p).x,y:e.p[0][1]+6}:{x:0,y:-88};
   dr.vz=2.2;
   dr.vx=b.x-DV[2]/4.4;
   dr.vy=b.y-DV[3]/4.4
  }
  dUI()
 },
 dWt(i){dr[dr.t=='p'?'pw':'ew']=WT[dr.t][+i];hap('tick');dUI()},
 dSel(k){
  if(!dr.sel)return;
  const L=dr.sel.map(i=>dr.S[i]);
  if(k=='x'){dKeep();dr.S=dr.S.filter((_,i)=>!dr.sel.includes(i));dr.sel=null;hap(8);return dUI()}
  if(k=='c'){
   if(dr.S.length+L.length>70)return toast('It\'s wonderful just like this');
   const b=selBox(),g=Date.now(),N=selPut(L,b.x>20?-b.w-6:b.w+6,0)?.map(s=>({...s,g}));
   if(!N)return;
   dKeep();
   dr.S.push(...N);
   if(dEnc(dr.S).length>8800){dr.S=JSON.parse(dr.h.pop());return toast('No more room. Please erase a little')}
   dr.sel=N.map((_,i)=>dr.S.length-N.length+i);
   hap(8);
   return dUI()
  }
  const N=k=='s'?selPut(L,0,0,.86):k=='l'?selPut(L,0,0,1.16):selPut(L,0,0,1,k=='a'?-.2618:.2618);
  if(!N)return toast('This is as big as it gets');
  dKeep();
  selSet(N);
  hap(5);
  dUI()
 },
 dClear(){if(!dr.S.length)return;dKeep();dr.S=[];dr.t='p';dUI()},
 dSave(){
  if(!dr.S.length)return toast('Please draw the body first');
  if(!(dr.i>=0)&&S.doos.length>23)return toast('You can keep up to 24 drawings. Please delete one you don\'t use');
  const k=dEnc(dr.S),d={k,n:($('#dname').value||'').trim().slice(0,8)||'Wiggly'};
  if(dr.i>=0)S.doos[dr.i]=d;
  else{S.doos=S.doos.filter(q=>q.k!=k);S.doos.unshift(d);if(S.doos.length>24)S.doos.pop()}
  S.me.kind=k;
  dr=null;
  save();
  close();
  if(obx){obx.d=1;return onbDraw()}render();
  if(S.town)twSync(1);
  toast(`${d.n} is ready to knit`)
 },
 dDel(id,e,el){
  const i=mine();
  if(i<0)return;
  if(!twice(el,'Tap again to delete'))return;
  S.doos.splice(i,1);
  S.me.kind=S.doos[0]?.k||DOOS[0][0];
  save();
  render();
  decoS()
 },
 async dSend(){
  const k=S.me.kind,n=dName(k),u=location.origin+location.pathname+'#d='+k.slice(2)+'&n='+encodeURIComponent(n);
  if(navigator.share)try{await navigator.share({title:'Knitwood',text:`${n} is coming to visit`,url:u});return}catch(e){if(e.name=='AbortError')return}
  dCopy(u)
 },
 dGet(){
  sheet(`<h2>Get a friend's drawing</h2><p class="muted">Paste the link your friend sent you here. If you installed the app on your home screen, this is the way to get it.</p><textarea id="dpaste" rows="4" style="width:100%;font-size:16px" aria-label="Link from your friend"></textarea><button class="btn main" style="width:100%;margin-top:12px" data-a="dPaste">Get</button>${S.pals.length?`<p class="pl" style="margin-top:20px">Received earlier (tap to open)</p><div class="pick">${S.pals.map((d,i)=>`<button type="button" class="cr" data-a="dOld" data-id="${i}">${dFace(d.k)}${esc(d.n)}</button>`).join('')}</div>`:''}`)
 },
 dPaste(){const g=dRead($('#dpaste').value);g?dHello(g):toast('That\'s not a Knitwood drawing link')},
 dTake(){
  if(!got)return;
  const has=S.doos.some(d=>d.k==got.k);
  if(!has&&S.doos.length>23)return toast('You can keep up to 24 drawings. Please delete one you don\'t use');
  S.pals=S.pals.filter(d=>d.k!=got.k);
  if(!has)S.doos.push({k:got.k,n:got.n});
  save();
  close();
  render();
  toast(`You can now pick ${got.n} under Decorate`);
  got=null
 },
 dOld(i){const d=S.pals[+i];if(d)dHello(d)}
});
/* ---------- 쉽게 만들기: 몸, 얼굴, 장식을 골라 붙인다 ---------- */
// 얼굴은 두 눈 사이 가운데가 0,0이고 눈은 좌우 15만큼 떨어져 있다. [종류, 색, 굵기, 점들]
const EZF=(()=>{
 const d=(c,w,...p)=>p.map(q=>['p',c,w,[q]]),
 l=(c,w,t)=>['p',c,w,t.split(' ').map(q=>q.split(',').map(Number))],
 ck=[['f',2,3,[[-31,9],[-24,6],[-17,9],[-18,14],[-24,16],[-30,14]]],['f',2,3,[[17,9],[24,6],[31,9],[30,14],[24,16],[18,14]]]],
 E=[[-15,0],[15,0]];
 return[
  ['Smiley',[...d(0,4,...E),l(0,3,'-6,10 0,15 6,10')]],
  ['Meow',[...d(0,4,...E),l(0,3,'-9,10 -5,14 0,10 5,14 9,10')]],
  ['Hehe',[l(0,3,'-20,3 -15,-3 -10,3'),l(0,3,'10,3 15,-3 20,3'),l(0,3,'-6,10 0,15 6,10'),...ck]],
  ['Sleepy',[l(0,3,'-20,0 -15,3 -10,0'),l(0,3,'10,0 15,3 20,0'),l(0,3,'-3,12 3,12')]],
  ['Sparkly',[...d(0,8,...E),...d(1,2,[-13,-4],[17,-4]),l(0,3,'-4,13 0,16 4,13'),...ck]],
  ['Wink',[...d(0,4,[-15,0]),l(0,3,'10,2 15,-3 20,2'),l(0,3,'-6,10 0,16 7,9')]],
  ['Yay',[...d(0,4,...E),['f',7,3,[[-6,9],[0,8],[6,9],[5,16],[0,19],[-5,16]]],l(0,2,'-6,9 6,9')]],
  ['Grumpy',[...d(0,4,...E),l(0,3,'-7,14 0,11 7,14')]],
  ['Blank',[l(0,3,'-20,-1 -10,-1'),l(0,3,'10,-1 20,-1'),l(0,3,'-6,12 6,12')]]
 ]
})();
// 장식은 머리 꼭대기 가운데가 0,0
const EZA=(()=>{
 const l=(c,w,t)=>['p',c,w,t.split(' ').map(q=>q.split(',').map(Number))],f=(c,t)=>['f',c,3,t.split(' ').map(q=>q.split(',').map(Number))];
 return[
  ['None',[]],
  ['Sprout',[l(4,4,'0,2 1,-10'),f(4,'1,-9 -6,-19 -17,-18 -11,-9'),f(4,'1,-10 7,-22 18,-22 12,-11')]],
  ['Hair',[l(0,3,'-4,1 -8,-8 -13,-11'),l(0,3,'0,1 0,-13'),l(0,3,'4,1 8,-8 13,-11')]],
  ['Bow',[f(7,'0,-5 -9,-14 -19,-11 -19,1 -9,3'),f(7,'0,-5 9,-14 19,-11 19,1 9,3'),['p',7,7,[[0,-5]]]]],
  ['Flower',[...[0,1,2,3,4].map(i=>['p',2,6,[[Math.sin(i*1.257)*7,-9-Math.cos(i*1.257)*7]]]),['p',3,5,[[0,-9]]]]],
  ['Party hat',[f(5,'-15,4 0,-28 15,4 0,7'),['p',3,6,[[0,-28]]],['p',1,3,[[-4,-6]]],['p',1,3,[[4,-13]]]]],
  ['Horns',[f(3,'-22,6 -22,-10 -12,3'),f(3,'12,3 22,-10 22,6')]],
  ['Crown',[f(3,'-15,4 -17,-15 -8,-6 0,-18 8,-6 17,-15 15,4'),['p',7,3,[[0,-3]]]]]
 ]
})();
const ezAt=(L,y)=>{
 const p=L[0].p,X=[];
 for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];if((a[1]-y)*(b[1]-y)<=0&&a[1]!=b[1])X.push(a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]))}
 return X.length?[Math.min(...X),Math.max(...X)]:null
},
ezTop=(L,x)=>{
 const p=L[0].p;
 let y=1e9;
 for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];if((a[0]-x)*(b[0]-x)<=0&&a[0]!=b[0])y=Math.min(y,a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))}
 return y<1e9?y:boxOf(p).b
};
const ezPut=(list,x,y,k)=>list.map(([t,c,w,p])=>({
 t,
 c,
 w:p.length==1&&k<1&&w>4?Math.max(3,Math.round(w*k)):w,
 p:p.map(([a,b])=>[Math.max(-66,Math.min(66,x+a*k)),Math.max(-156,Math.min(9,y+b*k))])
}));
// 얼굴 자리: 눈이 있으면 그 자리, 없으면 몸에서 손보다 위쪽
function ezFace(L,i){
 const B=boxOf(L[0].p),T=B.b-B.h,ey=dEyes(L).filter(s=>s.p[0][1]>T);
 let y=ey.length==2?(ey[0].p[0][1]+ey[1].p[0][1])/2:Math.min(T+B.h*.42,Math.max(T+14,-66)),
 s=ezAt(L,y)||[B.x-30,B.x+30],
 x=(s[0]+s[1])/2,
 k=Math.max(.6,Math.min(1.15,(s[1]-s[0])/72));
 const old=q=>{
  const b=boxOf(q.p);
  return ey.includes(q)||b.w<46&&b.h<22&&Math.abs(b.x-x)<44&&(q.t=='p'&&q.p.length>1||q.t=='p'&&q.c==1||q.t=='f'&&(q.c==2||q.c==7))&&b.y>y-14*k&&b.y<y+26*k
 };
 return[...L.filter((q,j)=>!j||!old(q)),...ezPut(EZF[i][1],x,y,k)]
}
function ezHat(L,i){
 const B=boxOf(L[0].p),t=ezTop(L,B.x),y=Math.max(t,-134);
 return[...L.filter((q,j)=>{if(!j)return 1;const b=boxOf(q.p);return!(b.y<t+3&&Math.abs(b.x-B.x)<26&&b.w<44)}),...ezPut(EZA[i][1],B.x,y,1)]
}
const ezBody=(L,i)=>{const b=dDec0(DOO0[i][0])[0];return[{...b,c:L[0]?.c??b.c,w:L[0]?.w??b.w}]};
function ezUI(){
 const e=$('#dez');
 if(!e)return;
 const has=dr.S.length,
 t=has?dr.z||'face':'body',
 N=t=='body'?DOO0.map((d,i)=>[i,`Body ${i+1}`]):(t=='face'?EZF:EZA).map((d,i)=>[i,d[0]]),
 mk=i=>t=='body'?(L=>{const n=ezBody(L,i);return L.length>1?ezFace(n,0):n})(dr.S):t=='face'?ezFace(dr.S,i):ezHat(dr.S,i);
 e.innerHTML=`<div class="ezt" role="tablist">${[['body','Body'],['face','Face'],['hat','Extras']].map(([k,n])=>`<button type="button" role="tab" data-a="ezT" data-id="${k}" aria-selected="${k==t}" ${!has&&k!='body'?'disabled':''}>${n}</button>`).join('')}</div><div class="recs">${N.map(([i,n])=>`<button type="button" data-a="ezP" data-id="${i}" aria-label="${n}">${dFace(dEnc(mk(i)))}</button>`).join('')}</div>`;
 paint(e);
 const r=$('.recs',e);
 r.scrollLeft=dr.zs?.[t]||0;
 r.onscroll=()=>{(dr.zs||={})[t]=r.scrollLeft}
}
Object.assign(WA,{
 ezT(k){dr.z=k;ezUI()},
 ezP(i){
  const t=dr.S.length?dr.z||'face':'body';
  i=+i;
  const L=dr.S;
  dKeep();
  if(t=='body'){const n=ezBody(L,i);dr.S=L.length>1?ezFace(n,0):n;if(!L.length)dr.z='face'}else{
   const n=(t=='face'?EZF:EZA)[i][1].length;
   dr.S=t=='face'?ezFace(L,i):ezHat(L,i);
   if(n){const g=Date.now();dr.sel=dr.S.slice(-n).map((s,j)=>(s.g=g,dr.S.length-n+j));dr.t='m'}else dr.sel=null
  }
  if(dEnc(dr.S).length>8800)dr.S=JSON.parse(dr.h.pop());
  hap(8);
  dUI()
 }
});
/* ---------- 그림판 도구: 문질러 지우기, 콕 눌러 칠하기 ---------- */
const dUnder=s=>s.t=='f'||s.t=='p'&&s.w==9&&s.p.length>1,
dInP=([X,Y],p)=>{let c=0;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[u,v]=p[j];if(b>Y!=v>Y&&X<(u-a)*(Y-b)/(v-b)+a)c=!c}return!!c},
dRubR=()=>6.5/Math.sqrt(vz());
// 지우개가 지나간 자리: 선은 닿은 만큼만 끊어 내고, 눈과 칠한 색은 닿으면 통째로 지운다. 몸은 지우지 않는다
function dRub(a){
 const R=dRubR(),N=[dr.S[0]];
 let ch=0;
 for(let i=1;i<dr.S.length;i++){
  const s=dr.S[i];
  if(s.p.length<2){if(dd(s.p[0],a)<R+dW(s.w)*.8)ch=1;else N.push(s);continue}
  if(s.t=='f'){N.push(s);continue}const rr=R+dW(s.w)*.35+.4,P=[];
  for(let j=0;j<s.p.length;j++){
   if(j){const A=s.p[j-1],B=s.p[j],n=Math.ceil(dd(A,B)/1.6);for(let k=1;k<n;k++)P.push([A[0]+(B[0]-A[0])*k/n,A[1]+(B[1]-A[1])*k/n,1])}
   P.push(s.p[j])
  }
  if(!P.some(q=>dd(q,a)<rr)){N.push(s);continue}ch=1;
  let run=[];
  const put=()=>{
   const q=run.filter((v,k)=>!v[2]||!k||k==run.length-1).map(v=>[v[0],v[1]]);
   if(q.length>1&&dd(q[0],q.at(-1))+q.length>3.5)N.push({...s,p:q});
   run=[]
  };
  for(const q of P){if(dd(q,a)<rr)put();else run.push(q)}
  put()
 }
 if(!ch)return;
 if(!dr.er.k){dKeep();dr.er.k=1}dr.S=N
}
// 지우개가 어디를 지우는지 동그라미로 보여 준다
function dRubShow(a){
 dDraw();
 const c=$('#dpad');
 if(!c)return;
 const x=c.getContext('2d'),V=vb(),k=c.width/V[2];
 x.setTransform(k,0,0,k,-V[0]*k,-V[1]*k);
 x.fillStyle='#FFFFFFAA';
 x.strokeStyle='#C24D6B';
 x.lineWidth=1.2/vz();
 x.beginPath();
 x.arc(a[0],a[1],dRubR(),0,7);
 x.fill();
 x.stroke()
}
// 콕 누른 자리에서 선에 막힐 때까지 번져 나간 모양을 칠로 만든다. 밖으로 새면 칠하지 않는다
function dBucket(a){
 const K=3,W=DV[2]*K,H=DV[3]*K,c=document.createElement('canvas');
 c.width=W;
 c.height=H;
 const x=c.getContext('2d',{willReadFrequently:true});
 x.setTransform(K,0,0,K,-DV[0]*K,-DV[1]*K);
 x.lineCap=x.lineJoin='round';
 x.strokeStyle=x.fillStyle='#000';
 dr.S.forEach((s,i)=>{
  if(s.t=='f')return;
  const q=dW(s.w);
  if(s.p.length==1){x.beginPath();x.ellipse(s.p[0][0],s.p[0][1],q*.95,q*1.06,0,0,7);x.fill();return}
  x.lineWidth=q+1.2;
  x.stroke(new Path2D(dPath(s.p,s.t!='p',still,0)))
 });
 const D=x.getImageData(0,0,W,H).data,
 wall=i=>D[i*4+3]>70,
 sx=Math.round((a[0]-DV[0])*K),
 sy=Math.round((a[1]-DV[1])*K),
 old=()=>{for(let i=dr.S.length-1;i>0;i--){const s=dr.S[i];if(s.t=='f'&&dInP(a,s.p)){if(s.c!=dr.c){dKeep();s.c=dr.c;hap(8)}dUI();return 1}}return 0};
 if(sx<1||sy<1||sx>=W-1||sy>=H-1)return dDraw();
 if(wall(sy*W+sx)){if(!old())toast('Tap an empty spot, not a line');return dDraw()}
 let M=new Uint8Array(W*H),st=[sy*W+sx],n=0,leak=0;
 M[st[0]]=1;
 while(st.length){
  const i=st.pop(),X=i%W,Y=i/W|0;
  n++;
  if(!X||!Y||X==W-1||Y==H-1){leak=1;break}for(const j of[i-1,i+1,i-W,i+W])if(!M[j]&&!wall(j)){M[j]=1;st.push(j)}
 }
 if(leak||n<40){if(!old())toast(leak?'This spot isn\'t closed off. Try rubbing to color it':'That spot is too small. Try rubbing to color it');return dDraw()}
 for(let r=0;r<4;r++){const B=M.slice();for(let Y=1;Y<H-1;Y++)for(let X=1;X<W-1;X++){const i=Y*W+X;if(!M[i]&&(M[i-1]||M[i+1]||M[i-W]||M[i+W]))B[i]=1}M=B}
 let s0=M.indexOf(1),cx=s0%W,cy=s0/W|0,d=0;
 const sx0=cx,sy0=cy,DR=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],P=[];
 for(let g=0;g<60000;g++){
  P.push([cx/K+DV[0],cy/K+DV[1]]);
  let f=-1;
  for(let k=0;k<8;k++){const q=(d+5+k)%8,X=cx+DR[q][0],Y=cy+DR[q][1];if(X>=0&&Y>=0&&X<W&&Y<H&&M[Y*W+X]){f=q;break}}
  if(f<0)break;
  cx+=DR[f][0];
  cy+=DR[f][1];
  d=f;
  if(cx==sx0&&cy==sy0)break
 }
 if(P.length<8)return dDraw();
 let Dn=1.6,p=thin(P,Dn);
 while(p.length>150)p=thin(P,Dn*=1.25);
 if(p.length<4)return dDraw();
 p=tidy(p,'f');
 dKeep();
 const B=boxOf(p);
 dr.S=dr.S.filter((s,i)=>!(i&&s.t=='f'&&s.p.every(q=>Math.abs(q[0]-B.x)<B.w/2+2&&Math.abs(q[1]-B.y)<B.h/2+2)&&dInP(a,s.p)));
 let i=1;
 while(dr.S[i]&&dUnder(dr.S[i]))i++;
 dr.S.splice(i,0,{t:'f',c:dr.c,w:3,p});
 if(dEnc(dr.S).length>8800){dr.S=JSON.parse(dr.h.pop());toast('No more room. Please undo a little to make space')}else hap(8);
 dUI()
}

const DTI={
 p:'<path d="M3 16c3-9 6 5 9-3s5-6 9-4"/>',
 o:'<circle cx="8" cy="12" r="2.6" fill="currentColor"/><circle cx="16" cy="12" r="2.6" fill="currentColor"/>',
 f:'<path d="M4 20l2-6L15 5l4 4l-9 9z"/><path d="M13 7l4 4"/><path d="M3 21c4 1 8 1 12-1" opacity=".5"/>',
 m:'<path d="M12 3v18M3 12h18M9 6l3-3l3 3M9 18l3 3l3-3M6 9l-3 3l3 3M18 9l3 3l-3 3"/>',
 b:'<path d="M12 3a4 4 0 0 1 2.800 6.900a6.200 6.200 0 1 1-5.600 0A4 4 0 0 1 12 3z" fill="currentColor" fill-opacity=".25"/>',
 e:'<path d="M4 15l8-9l8 7l-6 7H9z"/><path d="M8.500 10.500l7.500 6.500"/>'
};
