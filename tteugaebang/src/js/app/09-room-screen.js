function draw(){
 const c=$('.room canvas');
 if(!c||!bg||!meArt)return;
 const d=dpr(),W=Math.round(390*G.k*d),H=Math.round(G.H*d);
 if(c.width!=W||c.height!=H){c.width=W;c.height=H;c.style.width=390*G.k+'px';c.style.height=G.H+'px'}
 const x=c.getContext('2d'),k=G.k*d,E=G.E,t=calm.matches?0:performance.now()/1000,on=!!S.timer,nt=isNight(),p=cur(),rows=p?p.rows:0;
 x.setTransform(1,0,0,1,0,0);
 x.imageSmoothingQuality='high';
 x.drawImage(bg,0,0,W,bg.height*W/bg.width);
 fallDraw(x,k,t,skyHour()==22);
 clockDraw(x,k);
 const put=(s,art,i,knit)=>{
  const ph=i*1.7,
  sw=Math.sin(t*1.4+ph),
  nz=i?napOf(i,true):napMe(),
  fr=napFr(nz,t,ph,(t*.29+ph*.37)%1<.045?2:knit?Math.floor(t*2.4+ph)%2:0),
  bw=art.width/3;
  x.save();
  x.translate(s.x*k,(E+s.y)*k);
  x.rotate((s.r+(t?sw*1.5:0))*Math.PI/180);
  napPose(x,nz,t,ph);
  x.scale(1,1+(t?Math.sin(t*2.6+ph)*.012:0));
  x.drawImage(art,bw*fr,0,bw,art.height,BOX[0]*s.z*k,BOX[1]*s.z*k,BOX[2]*s.z*k,BOX[3]*s.z*k);
  x.restore();
  napFx(x,nz,(s.x+12*s.z)*k,(E+s.y-108*s.z)*k,t,ph,s.z*k)
 };
 LBS=[];
 const time=s=>s.min>=60?`${s.min/60|0}:${String(s.min%60).padStart(2,'0')}`:s.min+'분',
 edge=(y,am,h,col)=>{
  x.beginPath();
  x.moveTo(-10*k,(y+h)*k);
  x.lineTo(-10*k,y*k);
  for(let i=0;i<14;i++)x.quadraticCurveTo((5+i*30)*k,(y-am)*k,(20+i*30)*k,y*k);
  x.lineTo(410*k,(y+h)*k);
  x.fillStyle=col;
  x.fill()
 };
 const so=solo()&&meArt.fo,nap=napMe(),tk=so?napCk(t,nap):t;
 NAP.zz=nap=='zz'?1:0;
 if(so){if(on){x.fillStyle='#3a203355';x.fillRect(0,0,W,H)}wallDraw(x,k,nt);drawSolo(x,k,t,meArt.fo,on,nap,tk)}
 if(!so){
  for(const s of folk)if(s.seat<4)put(s,s.art,s.seat+1,true);
  for(const s of folk)if(s.seat>3&&s.seat<9)put(s,s.art,s.seat+1,true);
  edge(E-84,6,130,skyHour()==22?'#5A4F69':'#EAD5C6');
  for(const s of folk)if(s.seat<4)label(x,k,{x:s.x,ty:E-183},s.name,time(s));
  for(const s of folk)if(s.front)put(s,s.art,s.seat+1,false);
  put(MESEAT,meArt.art,0,false);
  for(const s of folk)if(s.seat>3&&s.seat<9)label(x,k,{x:s.x,ty:E-97},s.name,time(s))
 }
 // 담요
 if(grown==null||Math.abs(grown-rows)>3||calm.matches)grown=rows;
 else grown+=(rows-grown)*.22;
 if(Math.abs(grown-rows)<.01)grown=rows;
 const RH=17.5,top=E+16,y=pcol(p),full=Math.ceil(grown),off=(grown-full)*RH;
 edge(E,7,H/k-E+10,nt?'#87698A':'#FFF6EE');
 x.lineCap=x.lineJoin='round';
 x.lineWidth=2*k;
 x.save();
 x.beginPath();
 x.rect(0,top*k,W,H);
 x.clip();
 for(let i=0;;i++){
  const r=full-i,yy=top+off+i*RH;
  if(yy*k>H)break;
  const col=nt?'#66506F':'#F4E2D8';
  x.fillStyle=col;
  x.fillRect(0,yy*k,W,(RH+1)*k);
  x.beginPath();
  for(let q=-1;q<22;q++){const X=q*18.6;x.moveTo((X)*k,(yy+4.5)*k);x.lineTo((X+9.3)*k,(yy+12.5)*k);x.lineTo((X+18.6)*k,(yy+4.5)*k)}
  x.strokeStyle=dark(col);
  x.globalAlpha=nt?.09:.13;
  x.stroke();
  x.globalAlpha=1
 }
 {
  const g=x.createLinearGradient(0,top*k,0,H);
  g.addColorStop(0,'#3a1a2830');
  g.addColorStop(.16,'#3a1a2800');
  g.addColorStop(1,'#3a1a2826');
  x.fillStyle=g;
  x.fillRect(0,top*k,W,H)
 }
 x.restore();
 if(so){
  drawKnit(x,k,tk,meArt.fp,on);
  label(x,k,{x:p?240:196,ty:E+42},'나',on?clock(running()):p?hm(p.sec||0):'안녕',true);
  if(p)label(x,k,{x:Math.max(BALL.x,316),ty:E+34},'실',qn(leftOf(p)));
  return
 }
 const hand=(s,art,i,m=1)=>{for(const u of[-1,1])x.drawImage(art,(s.x+u*22*s.z-15*s.z*m)*k,(E-3-13*s.z*m+(t?Math.sin(t*1.4+i+u)*.9:0))*k,30*s.z*k*m,26*s.z*k*m)};
 for(const s of folk)if(s.front)hand(s,s.paw,s.seat);
 // 내 바늘
 const nd=on&&t?Math.sin(t*7)*3:0;
 x.lineWidth=4.4*k;
 for(const u of[-1,1]){
  x.strokeStyle='#E3B873';
  x.beginPath();
  x.moveTo((196+u*36)*k,(E-20+u*nd)*k);
  x.lineTo((196-u*12)*k,(E+17)*k);
  x.stroke();
  x.fillStyle='#B7793C';
  x.beginPath();
  x.arc((196+u*36)*k,(E-20+u*nd)*k,4.6*k,0,7);
  x.fill()
 }
 hand(MESEAT,meArt.paw,0,(S.me.sz?.paw||100)/100);
 for(const s of folk)if(s.front)label(x,k,{x:s.x,ty:E+24},s.name,time(s));
 label(x,k,{x:196,ty:E+24},'나',on?clock(running()):p?hm(p.sec||0):'안녕',true)
}
setInterval(()=>{if(tab=='home'&&!view&&!document.hidden&&!calm.matches&&!$('#sheet').open)draw()},40);
let roomT;
const roomSoon=()=>{clearTimeout(roomT);roomT=setTimeout(room,120)};
let rw=innerWidth,rh=innerHeight;
addEventListener('resize',()=>{if(innerWidth!=rw||Math.abs(innerHeight-rh)>90){rw=innerWidth;rh=innerHeight;roomSoon()}});
function who(e){
 const r=$('.room canvas').getBoundingClientRect(),x=(e.clientX-r.left)/G.k,y=(e.clientY-r.top)/G.k-G.E;
 if(Math.hypot(x-CLK().x,y+G.E-CLK().y)<34)return'clock';
 const wi=wallHit(x,y+G.E);
 if(wi>=0)return'w'+wi;
 if(x>108&&x<282&&y>-350&&y<(solo()?-262:-240))return'win';
 if(solo()&&cur()&&Math.abs(x-BALL.x)<30&&y>-24&&y<56)return'ball';
 if(solo()){const c=CUP(),z=c[2];if(Math.abs(x-c[0])<26*z&&Math.abs(y+G.E-c[1])<26*z)return'cup'}
 if(y>20)return'blanket';
 if(solo())return'me';
 const hit=(s,h)=>Math.abs(x-s.x)<42*s.z&&y>s.y-122*s.z&&y<s.y+h;
 if(hit(MESEAT,0))return'me';
 for(const s of [...folk].reverse())if(hit(s,s.front?0:16))return s.seat
}
document.fonts?.ready.then(()=>draw());
let lastLen;
function panel(){
 const el=$('.now');
 if(!el)return;
 const p=cur();
 if(!p){
  el.dataset.k='';
  el.innerHTML=`<div class="card nw0">${S.projects.length&&S.projects.every(q=>q.status=='done')?'<h2>다음엔 무엇을 떠볼까요?</h2><p>다 뜬 작품은 작품 탭에 그대로 있어요.<br>새로 뜰 것을 골라주세요.</p><button class="btn main" data-a="editP">새 작품 고르기</button>':edNow()>=0&&!S.projects.length?`<h2>배우던 곳부터<br>이어 갈까요?</h2><p>${edNowT(edNow())}</p><button class="btn main" data-a="edGo" data-id="${edNow()}">이어서 배우기</button>`:`<h2>무엇부터 떠볼까요?</h2><p>지금 뜨고 있는 걸 골라주세요.<br>한 단 뜰 때마다 여기서도 같이 길어져요.</p><button class="btn main" data-a="${S.projects.length?'pickP">작품 고르기':'editP">첫 작품 고르기'}</button>`}${S.projects.length?'':edNow()>=0?'<button class="btn newb" data-a="editP">뜨고 있는 작품 적기</button>':'<button class="btn newb" data-a="edu">뜨개가 처음이에요, 배울래요</button>'}</div>`;
  return
 }
 const MK=(p.marks||[]).map(m=>({text:m.text,row:mkR(p,m)})).filter(m=>m.row<1e9),
 nx=MK.filter(m=>m.row>p.rows).sort((a,b)=>a.row-b.row)[0],
 now=(q=>q.length&&{text:q.map(m=>m.text).join(', ')})(MK.filter(m=>m.row==p.rows)),
 run=S.timer,
 y=pcol(p),
 sub=[
  p.goal?(p.rows<p.goal?`${r1(p.goal-p.rows)}${U(p)} 남았어요`:'다 떴어요!'):'',
  p.rep>1?`무늬 ${p.rows?Math.ceil(p.rows/p.rep):1}번째 ${p.rows?(p.rows-1)%p.rep+1:0}/${p.rep}`:''
 ].filter(Boolean).join(', ');
 if(!el.querySelector('.count')||el.dataset.k!=[p.id,p.name,p.kind,p.unit,p.pic,y+mixOf(p),!!run,p.pages?.length,p.hs,p.due&&p.status!='done'?p.due+dk():''].join()){
  el.dataset.k=[p.id,p.name,p.kind,p.unit,p.pic,y+mixOf(p),!!run,p.pages?.length,p.hs,p.due&&p.status!='done'?p.due+dk():''].join();
  el.innerHTML=`<div class="card hm">${p.due&&p.status!='done'?`<button class="dpl${dueN(p)<=3?' hot':''}" data-a="openP" data-id="${p.id}">${DUS}${dueS(p)}</button>`:''}<div class="ha"><button class="pc" data-a="openP" data-id="${p.id}" aria-label="완성 그림 크게 보기">${wkCv(p)}</button><div class="hb"><button class="nm" data-a="pickP" aria-label="${esc(p.name)}, 작품 바꾸기"><span>${esc(p.name)}</span><svg viewBox="0 0 12 12"><path d="M3 4.5l3 3 3-3"/></svg></button><div class="mk"></div></div><button class="yc" data-a="yc" aria-label="실 색 바꾸기"><svg viewBox="-20 -20 40 40">${ball(y,17,mixOf(p).map(hex))}</svg><small>실 색</small></button><button class="cn r" data-a="openP" data-id="${p.id}">자세히</button></div>
 <div class="hc"><button class="rd2" data-a="dec" aria-label="한 단 빼기">−1</button><button class="num" data-a="rows" aria-live="polite" aria-label="지금까지 뜬 만큼, 눌러서 몰아 적기"><b></b><small>${un1(p.rows,U(p))}</small></button><button class="rd2" data-a="shoot" aria-label="사진으로 세기"><svg viewBox="0 0 24 24"><path d="M4 8h3.500l1.500-2.500h6L16.500 8H20v11H4z"/><circle cx="12" cy="13" r="3.300"/></svg></button></div>
 <div class="hd"><span class="pg"><i></i></span><button class="ptc" data-a="ptS" data-id="${p.id}" hidden></button><button class="gls" data-a="goalS" hidden>목표 정하기</button><button data-a="bcOpen">편하게 세기</button>${typeof hpCo=='function'&&hpCo(p)?`<button data-a="hpRow">${p.hs?'넘겼어요!':'막혔어요?'}</button>`:`<button data-a="rows">${U(p)=='cm'?'길이 적기':'몰아서 적기'}</button>`}</div></div>
 <div class="acts"><button data-a="pattern" data-id="${p.id}"><i><svg viewBox="0 0 24 24"><path d="M6 3h12v18H6zM9.5 8h5M9.5 12h5"/></svg></i><span>${p.pages?.length?'도안':'도안 넣기'}</span></button><button class="yb" data-a="inc" aria-label="하나 더하기">${Y(p.yarn)?.img&&!p.shot?`<canvas class="ybig" data-y="${p.yarn}"></canvas>`:`<svg viewBox="-20 -20 40 40">${ball(y,18.5,mixOf(p).map(hex))}</svg>`}<span>${U(p)=='cm'?'1cm':'한 단'}</span><em class="fst" hidden>${U(p)=='cm'?'1cm 떴으면':'한 단 떴으면'} 톡!</em></button><button data-a="timer"><i>${run?'<svg viewBox="0 0 24 24"><path d="M8.5 5v14M15.5 5v14"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>'}</i><span>${run?`쉬기 <span class="tm">${clock(running())}</span>`:'뜨기 시작'}</span></button></div>`;
  paint(el);
  ybigs()
 }
 const nb=$('.num b',el);
 nb.textContent=p.rows;
 $('[data-a=dec]',el).disabled=!p.rows;
 {
  const f=$('.fst',el),b=$('[data-a=bcOpen]',el),m=typeof mdOn=='function'&&mdOn();
  f.hidden=!!(S.opt.fst||p.rows||S.projects.some(q=>q.rows));
  b.hidden=!f.hidden&&!m;
  b.textContent=m?'화면 끄고 세는 중':'편하게 세기';
  b.setAttribute('aria-pressed',m)
 }
 // 32.5처럼 글자가 길면 줄이고, 작품 이름이 두 줄이면 메모와 겹치지 않게 조금 줄인다
 const nl=String(p.rows).length;
 nb.parentNode.style.fontSize=p.rows>999||nl>5?'44px':nl>2?'56px':$('.nm',el)?.offsetHeight>34||$('.mark',el)?.offsetHeight>22?'60px':'';
 {
  const f=p.goal?Math.min(1,p.rows/p.goal):0,q=$('.pg',el);
  q.hidden=!p.goal;
  const pn=ptNow(p),pc=$('.ptc',el);
  pc.hidden=!pn;
  if(pn)pc.innerHTML=ptTx(p,pn);
  $('.gls',el).hidden=!!p.goal||!!pn;
  q.style.setProperty('--w',Math.max(f?4:0,f*100)+'%');
  q.style.setProperty('--y',y);
  const b=q.firstElementChild;
  let c=b.querySelector('canvas');
  if(!c){c=document.createElement('canvas');c.className='bk';c.width=c.height=2;b.append(c)}
  const x=c.getContext('2d');
  x.fillStyle=y;
  x.fillRect(0,0,2,2)
 }
 works(el);
 $('.mk',el).innerHTML=!now&&ttOn(p)?fvTtb(p):now?`<span class="mark go">지금 ${esc(now.text)}</span>`:nx?`<span class="mark">${r1(nx.row-p.rows)}${U(p)} 뒤에 ${esc(nx.text)}</span>`:`<span class="mark soft">${[sideOf(p)&&`다음 단은 ${sideOf(p)}`,sub].filter(Boolean).join(', ')||'자유롭게 뜨는 중이에요'}</span>`
 {const c=$('.card.hm',el),o=$('.pcv',el),h=pcBar(p);if(c&&(!o!=!h||o&&(o.dataset.id!=p.id||(o.className.match(/ (wt|nw)$/)?.[1]||'')!=(h.match(/ (wt|nw)" data-a/)?.[1]||'')))){o?.remove();if(h)c.insertAdjacentHTML('beforeend',h);fit();draw()}else pcTick()}
}

setInterval(()=>{if(tab=='home'&&!view&&!document.hidden)pcTick()},5000);
