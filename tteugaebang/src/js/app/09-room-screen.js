// 그려 둔 담요(BLK): 아래 draw 가 쓴다
let BLK=null;
// 지금 그림의 맨 윗줄(벽) 색이 무엇으로 정해졌는지 적어 둔다. nat.js 의 tpCol 이 이 값이 바뀐 때만 그림에서 색을 다시 읽는다
let rmTopK='';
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
  napFx(x,nz,(s.x+12*s.z)*k,(E+s.y-108*s.z)*k,t,ph,Math.max(.85,s.z)*k)
 };
 LBS=[];
 const time=s=>s.min>=60?s.min%60?`${s.min/60|0}시간 ${s.min%60}분`:`${s.min/60|0}시간`:s.min+'분',
 edge=(x,y,am,h,col)=>{
  x.beginPath();
  x.moveTo(-10*k,(y+h)*k);
  x.lineTo(-10*k,y*k);
  for(let i=0;i<14;i++)x.quadraticCurveTo((5+i*30)*k,(y-am)*k,(20+i*30)*k,y*k);
  x.lineTo(410*k,(y+h)*k);
  x.fillStyle=col;
  x.fill()
 };
 const so=solo(),nap=napMe(),tk=napCk(t,nap);
 rmTopK=bgKey+(so&&on?'|d':'')+(nt?'|n':'');
 NAP.zz=nap=='zz'?1:0;
 if(so){if(on){x.fillStyle='#3a203355';x.fillRect(0,0,W,H)}wallDraw(x,k,nt);drawSolo(x,k,t,meArt.fo,on,nap,tk)}
 if(!so){
  if(folk.some(s=>s.seat>1)&&!tgLow())tgHill(x,k,skyHour()==22);
  // 뒤에서 앞으로: 뒤쪽 가운데, 그 옆 둘, 양옆 앞 둘, 그리고 나
  for(const s of folk)put(tgAt(s.seat),s.art,s.seat+1,true);
  tgIn(x,k,()=>drawSolo(x,k,tk&&(on?tk*1.3:tk),meArt.fo,false,nap,tk&&(on?tk*1.3:tk)))
 }
 // 담요
 if(grown==null||Math.abs(grown-rows)>3||calm.matches)grown=rows;
 else grown+=(rows-grown)*.22;
 if(Math.abs(grown-rows)<.01)grown=rows;
 const RH=17.5,top=E+16,full=Math.ceil(grown),off=(grown-full)*RH;
 x.lineCap=x.lineJoin='round';
 x.lineWidth=2*k;
 // 담요는 단이 자라는 동안만 바뀐다. 한 번 그려 둔 것을 장면마다 붙인다. 화소 자리를 맞춰 그리므로 바로 그린 것과 똑같다
 {
  const key=W+'|'+H+'|'+k+'|'+E+'|'+nt+'|'+off,y0=Math.floor((E-10)*k);
  if(!BLK||BLK.key!=key){
   BLK||=document.createElement('canvas');
   BLK.width=W;BLK.height=Math.max(1,H-y0);BLK.key=key;BLK.y0=y0;
   const g=BLK.getContext('2d');
   g.translate(0,-y0);
   (x=>{
    edge(x,E,7,H/k-E+10,nt?'#87698A':'#FFF6EE');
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
    x.restore()
   })(g)
  }
  x.drawImage(BLK,0,BLK.y0)
 }
 if(so){
  drawKnit(x,k,tk,meArt.fp,on);
  label(x,k,{x:p?240:196,ty:E+42},'나',on?clock(running()):p?hm(p.sec||0):'안녕',true);
  if(p&&leftKnown(p))label(x,k,{x:Math.max(BALL.x,316),ty:E+34},'실',qn(leftOf(p)));
  return
 }
 tgIn(x,k,()=>drawKnit(x,k,tk&&(on?tk*1.3:tk),meArt.fp,false));
 // 이름표: 앞 둘은 담요 위, 뒤 셋은 발밑. 얼굴은 가리지 않는다
 const m=tgMe();
 for(const s of[...folk].reverse()){const a=tgAt(s.seat);label(x,k,{x:a.x,mx:tgLow()?88:116,ty:tgLow()&&s.seat>1?E+27.5:s.seat<2?E+9:E+a.y+1},s.name,time(s))}
 label(x,k,{x:196+(p?74*m.z:0),ty:E+31},'나',on?clock(running()):p?hm(p.sec||0):'안녕',true)
}
// 뜨기 화면이 보일 때만 1초에 25번 그린다. 다른 화면에서는 폰을 쉬게 1초마다 살피기만 한다(깨우는 건 rmKick)(예전에는 어느 화면에서나 1초에 25번 깼다)
let rmLp=0;
function rmLoop(){const on=tab=='home'&&!view&&!document.hidden&&!calm.matches&&!$('#sheet').open&&!RS,a=performance.now();try{if(on){draw();pcHand()}}finally{rmLp=document.hidden?0:setTimeout(rmLoop,on?Math.max(10,40-(performance.now()-a)):1000)}}
rmLp=setTimeout(rmLoop,40);
// 쉬던 고리를 바로 깨운다: 뜨기 화면으로 돌아왔을 때, 창을 닫았을 때, 앱으로 돌아왔을 때
const rmKick=()=>{clearTimeout(rmLp);rmLp=setTimeout(rmLoop,0)};
$('#sheet').addEventListener('close',rmKick);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)rmKick()});
calm.addEventListener?.('change',rmKick);
let roomT;
const roomSoon=()=>{clearTimeout(roomT);roomT=setTimeout(room,120)};
let rw=innerWidth,rh=innerHeight;
addEventListener('resize',()=>{if(innerWidth!=rw||Math.abs(innerHeight-rh)>90){rw=innerWidth;rh=innerHeight;roomSoon()}});
// 혼자 있을 때 그림을 그대로, 자리에 맞게 줄여 그린다
const tgK=()=>tgMe().z/soloZ();
function tgIn(x,k,f){
 const s=tgK();
 x.save();
 x.translate(196*(1-s)*k,(G.E-6)*(1-s)*k);
 x.scale(s,s);
 f();
 x.restore()
}
// 뒤에 앉은 친구들의 둥근 방석 언덕
function tgHill(x,k,nt){
 const f=tgF(),E=G.E,X=196,Y=E+12,a=178*f,b=115*f,N=17,at=i=>{const q=Math.PI*(1+i/N);return[(X+Math.cos(q)*a)*k,(Y+Math.sin(q)*b)*k]},
 path=()=>{
  x.beginPath();
  x.moveTo(...at(0));
  for(let i=0;i<N;i++){const p=at(i),q=at(i+1),m=[(p[0]+q[0])/2,(p[1]+q[1])/2],dx=m[0]-X*k,dy=(m[1]-Y*k)*1.4,l=Math.hypot(dx,dy)||1;x.quadraticCurveTo(m[0]+dx/l*9*k,m[1]+dy/l*9*k,q[0],q[1])}
  x.closePath()
 },
 c=nt?'#7C6A8E':'#E9C3B4';
 x.save();
 path();
 x.fillStyle=c;
 x.fill();
 x.clip();
 x.lineCap=x.lineJoin='round';
 x.strokeStyle=mix(c,'#5b2f45',.2);
 x.lineWidth=2*k;
 x.globalAlpha=.3;
 for(let r=0;r*17.5<b+10;r++){
  x.beginPath();
  for(let q=-1;q<22;q++){const u=q*18.6,yy=E-b+18+r*17.5;x.moveTo(u*k,yy*k);x.lineTo((u+9.3)*k,(yy+8)*k);x.lineTo((u+18.6)*k,yy*k)}
  x.stroke()
 }
 x.restore()
}
function who(e){
 const r=$('.room canvas').getBoundingClientRect(),x=(e.clientX-r.left)/G.k,y=(e.clientY-r.top)/G.k-G.E;
 if(!solo()&&y<=20){
  const hit=(s,h,H=126)=>Math.abs(x-s.x)<54*s.z&&y>s.y-H*s.z&&y<s.y+h,m=tgMe();
  if(hit(m,26,tgH()))return'me';
  for(const s of[...folk].reverse())if(hit(tgAt(s.seat),s.seat<2?21:16))return s.seat
 }
 if(Math.hypot(x-CLK().x,y+G.E-CLK().y)<34)return'clock';
 const wi=wallHit(x,y+G.E);
 if(wi>=0)return'w'+wi;
 if(x>108&&x<282&&y>-350&&y<(solo()?-262:-240))return'win';
 if(solo()&&cur()&&Math.abs(x-BALL.x)<30&&y>-24&&y<56)return'ball';
 if(solo()){const c=CUP(),z=c[2];if(Math.abs(x-c[0])<26*z&&Math.abs(y+G.E-c[1])<26*z)return'cup'}
 if(y>20)return'blanket';
 if(solo())return'me'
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
 // 쉬는 중: 방금 쉰 작품이면 마지막으로 잰 시간을 멈춘 채 한 시간 보여 준다(폰 위쪽 알림과 같은 시간)
 const lst=!S.timer&&S.lst?.p==p.id&&Date.now()-S.lst.t<36e5?Math.round(S.lst.s):0,tmB=s=>`<b class="tm${s>=36e3?' l':''}">${clock(s)}</b>`;
 if(!el.querySelector('.count')||el.dataset.k!=[p.id,p.name,p.kind,p.unit,p.pic,y+mixOf(p),!!run,p.pages?.length,p.hs,p.due&&p.status!='done'?p.due+dk():'',lst].join()){
  el.dataset.k=[p.id,p.name,p.kind,p.unit,p.pic,y+mixOf(p),!!run,p.pages?.length,p.hs,p.due&&p.status!='done'?p.due+dk():'',lst].join();
  el.innerHTML=`<div class="card hm">${p.due&&p.status!='done'?`<button class="dpl${dueN(p)<=3?' hot':''}" data-a="openP" data-id="${p.id}">${DUS}${dueS(p)}</button>`:''}<div class="ha"><button class="pc" data-a="openP" data-id="${p.id}" aria-label="완성 그림 크게 보기">${wkCv(p)}</button><div class="hb"><button class="nm" data-a="pickP" aria-label="${esc(p.name)}, 작품 바꾸기"><span>${esc(p.name)}</span><svg viewBox="0 0 12 12"><path d="M3 4.5l3 3 3-3"/></svg></button><div class="mk"></div></div><button class="yc" data-a="yc" aria-label="실 색 바꾸기"><svg viewBox="-20 -20 40 40">${ball(y,16,mixOf(p).map(hex),{s:1})}</svg><small>실 색</small></button><button class="cn r" data-a="openP" data-id="${p.id}">자세히</button></div>
 <div class="hc"><button class="rd2" data-a="dec" aria-label="한 단 빼기">−1</button><button class="num" data-a="rows" aria-live="polite" aria-label="지금까지 뜬 만큼, 눌러서 몰아 적기"><b></b><small>${un1(p.rows,U(p))}</small></button><button class="rd2" data-a="shoot" aria-label="사진으로 세기"><svg viewBox="0 0 24 24"><path d="M4 8h3.500l1.500-2.500h6L16.500 8H20v11H4z"/><circle cx="12" cy="13" r="3.300"/></svg></button></div>
 <div class="hd"><span class="pg"><i></i></span><button class="ptc" data-a="ptS" data-id="${p.id}" hidden></button><button class="gls" data-a="goalS" hidden>목표 정하기</button><button data-a="bcOpen">편하게 세기</button>${typeof hpCo=='function'&&hpCo(p)?`<button data-a="hpRow">${p.hs?'넘겼어요!':'막혔어요?'}</button>`:`<button data-a="rows">${U(p)=='cm'?'길이 적기':'몰아서 적기'}</button>`}</div></div>
 <div class="acts"><button data-a="pattern" data-id="${p.id}"><i><svg viewBox="0 0 24 24"><path d="M6 3h12v18H6zM9.5 8h5M9.5 12h5"/></svg></i><span>${p.pages?.length?'도안':'도안 넣기'}</span></button><button class="yb" data-a="inc" aria-label="하나 더하기">${Y(p.yarn)?.img&&!p.shot?`<canvas class="ybig" data-y="${p.yarn}"></canvas>`:`<svg viewBox="-20 -20 40 40">${ball(y,17.4,mixOf(p).map(hex),{w:1.6})}</svg>`}<span>${U(p)=='cm'?'1cm':'한 단'}</span><em class="fst" hidden>${U(p)=='cm'?'1cm 떴으면':'한 단 떴으면'} 톡!</em></button>${run?`<button class="tb on" data-a="timer"><i>${'쉬기'}</i><span class="ts"><svg viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="4.4"/></svg>뜨는 중</span>${tmB(running())}</button>`:`<button class="tb" data-a="timer"${lst?` aria-label="${'뜨기 시작'}"`:''}><i><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></i><span class="ts"><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.6.5h2.5v9H1.6zM5.9.5h2.5v9H5.9z"/></svg>쉬는 중</span>${lst?tmB(lst):'<span>뜨기 시작</span>'}</button>`}</div>`;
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
 {const c=$('.card.hm',el),o=$('.pcv',el),h=pcBar(p);if(c&&(!o!=!h||o&&(o.dataset.id!=p.id||(o.className.match(/ (wt|nw)$/)?.[1]||'')!=(h.match(/ (wt|nw)" data-a/)?.[1]||'')))){o?.remove();if(h)c.insertAdjacentHTML('beforeend',h);fit();draw();calm.matches||pcHand(1)}else pcTick()}
 stcPanel(el,p)
}

setInterval(()=>{if(tab=='home'&&!view&&!document.hidden)pcTick()},5000);
