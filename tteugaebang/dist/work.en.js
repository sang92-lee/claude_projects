'use strict';
/* ---------- 작품 종류와, 단수만큼 완성되는 그림 ---------- */
const WORKS={
 scarf:['Scarf',[150,200,300],-12,/목도|머플러|워머|스카프|scarf|cowl|マフラー|スヌード|ストール/i],
 hat:['Hat',[40,50,60],4,/모자|비니|햇|캡|\bhat\b|beanie|\bcap\b|帽子|ビーニー/i],
 mitten:['Mittens',[40,60,80],10,/장갑|mitten|glove|手袋|ミトン/i],
 sock:['Socks',[60,80,100],-14,/양말|덧신|sock|slipper|靴下|ソックス/i],
 sweater:['Sweater',[120,160,200],10,/스웨터|니트|가디건|카디건|풀오버|sweater|cardigan|pullover|jumper|セーター|カーディガン/i],
 vest:['Vest',[100,130,160],20,/조끼|베스트|vest|ベスト/i],
 bag:['Bag',[40,60,80],20,/가방|백|파우치|\bbag\b|pouch|tote|バッグ|ポーチ/i],
 blanket:['Blanket',[100,150,200],0,/담요|블랭킷|이불|blanket|throw|afghan|ブランケット|毛布/i],
 shawl:['Shawl',[80,120,160],-14,/숄|shawl|ショール/i],
 toy:['Toy',[30,50,80],-14,/인형|키링|\btoy\b|doll|amigurumi|plush|人形|あみぐるみ/i],
 coaster:['Coaster',[5,8,12],0,/코스터|받침|수세미|coaster|コースター|たわし/i],
 etc:['Other',[50,100,200],-6,/$^/]
};
// 서버와 주고받는 단위는 '단'과 'cm' 둘뿐. 보여줄 때만 말을 바꾼다
const unT=u=>u=='cm'?'cm':' rows';
const un1=(n,u)=>LANG=='en'&&n==1&&u!='cm'?' row':u;
const U=p=>p?.unit=='cm'?'cm':' rows',CMG={scarf:[150,180,200],shawl:[60,80,100],blanket:[80,100,120],sweater:[50,55,60],vest:[45,50,55]};
const fzOf=p=>!!(p&&(p.fz||!p.shot&&Y(p.yarn)?.fz));
const mixOf=p=>p?(p.shot?p.shotMix:Y(p.yarn)&&!p.ymix?Y(p.yarn).mix:p.mix)||[]:[],
colsOf=p=>[pcol(p),...mixOf(p).map(hex)],
rawCols=p=>[hex(p.shot||Y(p.yarn)?.color||p.color||'#AE3A5B'),...mixOf(p).map(hex)];
const kindOf=p=>WORKS[p?.kind]?p.kind:Object.keys(WORKS).find(k=>WORKS[k][3].test(p?.name||''))||'etc';
const SHAPE={
 scarf:'M-24-54H24V38H-24Z',
 hat:'M-44 24Q-44-34 0-36Q44-34 44 24V46Q0 52-44 46Z',
 mitten:'M-20 52V26Q-46 16-42-4Q-34-18-20 0Q-22-48 6-50Q32-48 28 4V52Z',
 sock:'M-24-52H14V8Q16 18 32 22Q52 28 48 44Q46 52 34 52H-4Q-26 50-24 26Z',
 sweater:'M-16-46Q0-34 16-46L34-38L57 20L41 29L31 6V50H-31V6L-41 29L-57 20L-34-38Z',
 vest:'M-32-50H-15L0-14L15-50H32Q24-20 38-8V48H-38V-8Q-24-20-32-50Z',
 bag:'M-44-8H44L38 46Q0 54-38 46Z',
 blanket:'M-52-44H52V44H-52Z',
 shawl:'M-57-36Q0-26 57-36L0 50Z',
 toy:'M-24-26A13 13 0 1 1-10-42Q0-46 10-42A13 13 0 1 1 24-26Q32-6 14 0Q22 4 40-2Q50 6 40 14L24 18Q30 30 28 44Q22 54 8 46H-8Q-22 54-28 44Q-30 30-24 18L-40 14Q-50 6-40-2Q-22 4-14 0Q-32-6-24-26Z',
 coaster:'M0-46Q14-58 24-40Q44-40 40-22Q58-12 46 2Q56 20 38 26Q38 46 20 42Q8 58-4 46Q-22 54-28 38Q-48 36-42 18Q-58 6-46-6Q-54-26-36-28Q-34-48-16-42Q-8-54 0-46Z',
 etc:'M0 46Q-52 10-46-18Q-38-48-10-38Q-2-34 0-26Q2-34 10-38Q38-48 46-18Q52 10 0 46Z'
};
let wkN=0;
// 뜬 모습(full)과 아직 안 뜬 모습(ghost)
function workArt(k,col,ghost,mx=[],fz=0){
 const id='w'+(++wkN),
 d=SHAPE[k],
 line=ghost?'#D9A9A4':mix(col,'#3a1a28',.42),
 st=mix(col,'#2b1a20',.24),
 li=mix(col,'#ffffff',.55),
 da=ghost?'stroke-dasharray="4 4"':'',
 fill=ghost?'#FFF3E8':col;
 let v='',V='';
 if(!ghost){
  const R=rnd(9);
  for(let y=-58;y<58;y+=6)for(let x=-60;x<60;x+=8)v+=`M${x} ${y}l4 4l4-4`;
  // 섞은 색은 코마다 흩뿌리고, 복슬복슬한 실은 잔털을 붙인다
  mx.forEach((c,i)=>{
   let q='';
   for(let y=-58;y<58;y+=6)for(let x=-60;x<60;x+=8)if(R()<.42/(i*.5+1))q+=`M${x} ${y+2}l4 4l4-4`;
   V+=`<path d="${q}" fill="none" stroke="${c}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`
  });
  if(fz)for(const c of [li,...mx]){
   let q='';
   for(let i=0;i<120;i++){
    const x=R()*120-60,y=R()*120-60,h=R()*6.3;
    q+=`M${x.toFixed(1)} ${y.toFixed(1)}q${(Math.cos(h)*4).toFixed(1)} ${(Math.sin(h)*4).toFixed(1)} ${(Math.cos(h+.6)*9).toFixed(1)} ${(Math.sin(h+.6)*9).toFixed(1)}`
   }
   V+=`<path d="${q}" fill="none" stroke="${c}" stroke-width=".9" stroke-linecap="round" opacity=".8"/>`
  }
 }
 const band=(y,h)=>`<rect x="-60" y="${y}" width="120" height="${h}" fill="${li}"/>`,
 B={
  scarf:band(-44,7)+band(-30,3)+band(14,3)+band(22,8),
  hat:band(24,30),
  mitten:band(34,20),
  sock:band(-54,14)+'',
  sweater:band(38,14)+band(-12,4),
  vest:band(38,12),
  bag:band(6,4)+band(32,4),
  blanket:band(-34,8)+band(-6,12)+band(26,8),
  shawl:band(-22,6),
  toy:'',
  coaster:`<circle r="30" fill="${li}"/><circle r="19" fill="${col}"/>`,
  etc:''
 }[k];
 const pom=k=='hat'?`<path d="${fuzz(0,-42,12,11,14,2.4,4)}" fill="${ghost?fill:li}" stroke="${line}" stroke-width="2" ${da}/>`:'',
 hd=k=='bag'?`<path d="M-25-6Q-25-50 0-50T25-6" fill="none" stroke="${line}" stroke-width="12"/><path d="M-25-4Q-25-50 0-50T25-4" fill="none" stroke="${ghost?fill:mix(col,'#ffffff',.2)}" stroke-width="8"/>`:'',
 fr=k=='scarf'?`<path d="M-20 38v14M-12 38v15M-4 38v14M4 38v15M12 38v14M20 38v15" stroke="${ghost?'#E9C8BE':line}" stroke-width="4" stroke-linecap="round"/>`:'';
 return`${hd}${fr}<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${fill}"/>${ghost?'':`<g clip-path="url(#${id})">${mx.length?'':B}${V}<path d="${v}" fill="none" stroke="${st}" stroke-width="1.5" stroke-linecap="round" opacity=".45"/></g>`}<path d="${d}" fill="none" stroke="${line}" stroke-width="2.4" stroke-linejoin="round" ${da}/>${pom}`
}
function workFace(k,open){
 const y=WORKS[k][2],x=k=='sock'?-5:k=='mitten'?4:0;
 return`<g transform="translate(${x} ${y})">${open?'<circle cx="-9" r="3.6" fill="#3A2430"/><circle cx="9" r="3.6" fill="#3A2430"/><circle cx="-7.8" cy="-1.3" r="1.2" fill="#fff"/><circle cx="10.2" cy="-1.3" r="1.2" fill="#fff"/>':'<path d="M-12.5 0q3.5 3 7 0M5.5 0q3.5 3 7 0" fill="none" stroke="#3A2430" stroke-width="2" stroke-linecap="round"/>'}<path d="M-3 4q3 3.5 6 0" fill="none" stroke="#3A2430" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="-15" cy="4.5" rx="3.6" ry="2.3" fill="#F0788A" opacity=".6"/><ellipse cx="15" cy="4.5" rx="3.6" ry="2.3" fill="#F0788A" opacity=".6"/></g>`
}
const workSvg=(k,c,cls='')=>`<svg class="${cls}" viewBox="-60 -60 120 120">${workArt(k,c)}${workFace(k,true)}</svg>`;
const wkC=new Map(),WQ=360;
async function workSet(p){
 const K=p.pic?'p'+p.pic:kindOf(p)+colsOf(p)+fzOf(p);
 if(wkC.has(K))return wkC.get(K);
 const s=t=>bake(`<svg viewBox="-60 -60 120 120">${t}</svg>`,WQ,WQ);
 let r;
 if(p.pic){
  const u=await url(p.pic),i=new Image();
  i.src=u;
  await i.decode();
  const mk=g=>{
   const c=document.createElement('canvas');
   c.width=c.height=WQ;
   const x=c.getContext('2d'),m=Math.min(i.naturalWidth,i.naturalHeight);
   x.beginPath();
   x.roundRect(9,9,WQ-18,WQ-18,44);
   x.clip();
   x.fillStyle='#FFF3E8';
   x.fillRect(0,0,WQ,WQ);
   if(g)x.globalAlpha=.32;
   x.drawImage(i,(i.naturalWidth-m)/2,(i.naturalHeight-m)/2,m,m,0,0,WQ,WQ);
   if(g){x.globalAlpha=1;x.globalCompositeOperation='saturation';x.fillStyle='#999';x.fillRect(0,0,WQ,WQ)}
   return c
  };
  r={full:mk(),ghost:mk(1),pic:1}
 }
 else{
  const k=kindOf(p),
  [full,ghost,o,z]=await Promise.all([s(workArt(k,pcol(p),0,mixOf(p),fzOf(p))),s(workArt(k,pcol(p),1)),s(workFace(k,true)),s(workFace(k,false))]);
  r={full,ghost,o,z,fy:(WORKS[k][2]+52)/120}
 }
 // 높이마다 뜬 부분의 왼쪽 끝과 오른쪽 끝 (바늘을 걸칠 자리)
 const a=r.full.getContext('2d').getImageData(0,0,WQ,WQ).data;
 r.ext=[];
 for(let y=0;y<WQ;y++){let l=-1,q=-1;for(let x=0;x<WQ;x+=2)if(a[(y*WQ+x)*4+3]>120){if(l<0)l=x;q=x}r.ext.push(l<0?null:[l,q])}
 r.top=r.ext.findIndex(Boolean);
 r.bot=WQ-1-[...r.ext].reverse().findIndex(Boolean);
 wkC.set(K,r);
 if(wkC.size>40)wkC.delete(wkC.keys().next().value);
 return r
}
// 목표가 있으면 딱 그만큼, 없으면 조금씩 차오르기만 한다
const prog=p=>p.status=='done'?1:p.goal?Math.min(1,p.rows/p.goal):(1-Math.exp(-p.rows/70))*.9;
function workDraw(c,p,r,f){
 const w=c.clientWidth||110,n=Math.round(w*dpr());
 if(c.width!=n)c.width=c.height=n;
 const x=c.getContext('2d'),k=n/WQ;
 x.setTransform(k,0,0,k,0,0);
 x.clearRect(0,0,WQ,WQ);
 x.drawImage(r.ghost,0,0);
 const y=Math.round(r.bot+1-(r.bot+1-r.top)*f);
 if(f>0)x.drawImage(r.full,0,y,WQ,WQ-y,0,y,WQ,WQ-y);
 if(!r.pic){if(f>=1)x.drawImage(r.o,0,0);else if(y<r.fy*WQ)x.drawImage(r.z,0,0)}
 if(f<1&&c.dataset.nd!='0'){
  const e=r.ext[Math.min(r.bot,Math.max(y,r.top))]||[120,240],hook=/코바늘|crochet|かぎ針/i.test(p.needle||'');
  x.lineCap='round';
  x.lineWidth=11;
  if(hook){
   x.strokeStyle='#8FAFC9';
   x.beginPath();
   x.moveTo(e[1]-6,y+4);
   x.lineTo(Math.min(WQ-10,e[1]+66),y-54);
   x.stroke();
   x.lineWidth=7;
   x.beginPath();
   x.arc(e[1]-10,y-4,8,.4,3.6);
   x.stroke()
  }else{
   x.strokeStyle='#B7793C';
   x.beginPath();
   const l=Math.max(16,e[0]-26),q=Math.min(WQ-16,e[1]+26);
   x.moveTo(l,y);
   x.lineTo(q,y);
   x.stroke();
   x.lineWidth=6;
   x.strokeStyle='#EBC88B';
   x.stroke();
   x.fillStyle='#C24D6B';
   for(const u of[l,q]){x.beginPath();x.arc(u,y,11,0,7);x.fill()}
  }
 }
}
async function works(root=document){
 for(const c of root.querySelectorAll('canvas.wk')){
  const p=P(c.dataset.p);
  if(!p)continue;
  try{
   const r=await workSet(p),to=prog(p),from=c._f??to;
   c._f=to;
   cancelAnimationFrame(c._r);
   if(Math.abs(from-to)<.0001||calm.matches){workDraw(c,p,r,to);continue}const t0=performance.now(),go=t=>{const q=Math.min(1,(t-t0)/420),e=1-(1-q)**3;workDraw(c,p,r,from+(to-from)*e);if(q<1)c._r=requestAnimationFrame(go)};
   c._r=requestAnimationFrame(go)
  }catch(e){}
 }
}
const wkCv=(p,cls='',nd=1)=>`<canvas class="wk ${cls}" data-p="${p.id}" data-nd="${nd}" role="img" aria-label="${esc(p.name)} finished picture, ${Math.round(prog(p)*100)}%"></canvas>`;
/* ---------- 새 작품: 쓰지 않고 고르기 ---------- */
const YCOL=['#C24D6B','#E59AA0','#F0B48C','#F0C878','#A9C09A','#5F8A6B','#8FB3CC','#4F6E9A','#C79BC4','#FFF3DF','#A97850','#4B3B44'];
let dft=[],nameAuto=true,mixSel=[];
const autoName=k=>{const b=k=='etc'?'My project':WORKS[k][0];let n=b,i=2;while(S.projects.some(p=>p.name==n))n=b+' '+i++;return n};
const goalPick=(k,g,u)=>pick('goal',g||0,[[0,'No goal'],...(u=='cm'?CMG[k]||[20,40,60]:WORKS[k][1]).map(n=>[n,n+(u=='cm'?'cm':' rows')])]);
const needPick=(t,v)=>npNeed(t,v);
// cm 자리에는 20.7처럼 소수도 적을 수 있다
const step=(n,v,d,cm)=>`<div class="stp"><button type="button" data-a="stp" data-id="${n}" data-d="-${d}" aria-label="Minus ${d}">−</button><input name="${n}" type="number" inputmode="${cm?'decimal':'numeric'}"${cm?' step="any"':''} min="0" max="99999" value="${v||''}" placeholder="0" aria-label="Rows"><button type="button" data-a="stp" data-id="${n}" data-d="${d}" aria-label="Plus ${d}">+</button></div>`;
const editP=id=>npEdit(id);
const mixShow=()=>{
 const c=$('#sheet [data-n="col"]');
 if(!c)return;
 for(const v of mixSel)if(![...c.children].some(b=>b.dataset.v.toUpperCase()==v))c.insertAdjacentHTML('beforeend',pick('',null,[[v,'Yarn color '+v,'sw']]).replace(/^<div[^>]*>|<\/div>$/g,''));
 paint(c);
 document.querySelectorAll('#sheet [data-n="col"] button').forEach(b=>{const i=mixSel.indexOf(b.dataset.v.toUpperCase());b.setAttribute('aria-pressed',i>=0);b.dataset.o=i<0?'':i+1});
 palShow()
};
function onPick(n,v,el){
 if(el.closest('.npf'))npPick(n,v,el);
 if(n=='nd'&&v){
  const q=(S.ndl||[]).find(x=>x.id==v),nt=q&&q.t=='c'?'Crochet hook':'Needles';
  if(q){
   document.querySelectorAll('#sheet [data-n="ntype"] button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==nt));
   $('#np').innerHTML=needPick(nt,`${nt} ${q.mm}mm`)
  }
  return
 }
 if(n=='plb'){plB=v;return palUI()}const f=el.closest('form');
 if(!f)return;
 if(n=='kind'){if(!f.dataset.id)f.elements.namedItem('name').placeholder=autoName(v)}
 if(n=='unit')unAsk(f);
 if(n=='kind'||n=='unit')$('#gp').innerHTML=goalPick(pv('kind'),+f.goal.value||0,pv('unit'));
 if(n=='yarn'){f.dataset.ym='';palShow()}if(n=='goal')f.goal.value=+v||'';
 if(n=='ntype'){const m=npMm(pv('needle'));$('#np').innerHTML=needPick(v,m?`${v} ${m}mm`:'')}
 if(n=='col'){
  v=v.toUpperCase();
  const i=mixSel.indexOf(v);
  if(i>=0){if(mixSel.length>1)mixSel.splice(i,1)}else{if(mixSel.length>2)mixSel.pop();mixSel.push(v)}
  mixShow();
  f.color.value=mixSel[0].toLowerCase();
  $('[data-n="yarn"] [data-v=""]',f)?.click()
 }
}
document.addEventListener('input',e=>{
 const f=e.target.closest('form[data-f=p],form[data-f=yc]');
 if(!f)return;
 if(e.target.name=='name')nameAuto=false;
 if(e.target.name=='goal')syncGoal(f);
 if(e.target.name=='color'){mixSel=[e.target.value.toUpperCase()];mixShow();$('[data-n="yarn"] [data-v=""]',f)?.click()}
});
// 접힌 곳은 열 때 손그림 결을 입힌다(닫혀 있는 동안에는 크기가 0 이라 못 입힌다)
document.addEventListener('toggle',e=>{const d=e.target;if(d.open&&d.matches?.('form[data-f=p]>details')){paint(d);if(Date.now()-(d.pk||0)<900)pmoIn(d)}},true);
// 손으로 펼친 것만 올린다(다른 창에 다녀와 저절로 다시 펼쳐질 때는 보던 자리 그대로)
document.addEventListener('click',e=>{const s=e.target.closest?.('form[data-f=p]>details>summary');if(s)s.parentNode.pk=Date.now()},true);
const pmoIn=d=>{
 const s=d.closest('dialog'),p=s?.querySelector('.pgo');
 if(!p)return;
 const r=d.getBoundingClientRect(),v=r.bottom-p.getBoundingClientRect().top+18,t=r.top-s.getBoundingClientRect().top-10;
 if(v>0)s.scrollBy({top:Math.min(v,t),behavior:'smooth'})
};
// 자판이 올라오면 맨 아래 단추를 자판 바로 위로 올린다(자판은 보이는 화면만 줄이고 창 크기는 그대로 두기 때문)
const pgoFit=()=>{
 if(typeof $=='undefined')return;
 const e=$('#sheet .pgo'),v=window.visualViewport;
 if(!e)return;
 const k=v?Math.max(0,innerHeight-v.height-v.offsetTop):0;
 e.style.bottom=k>80?Math.round(k)+'px':''
};
if(window.visualViewport)for(const q of['resize','scroll'])visualViewport.addEventListener(q,pgoFit);
// 단위를 바꾸면 지금까지 뜬 만큼을 새 단위로 어림해 두고, 재서 고치게 한다. 게이지를 적어 두었으면 그걸로, 없으면 1cm에 3단으로 어림한다
const unAsk=f=>{
 const e=$('#unw');
 if(!e)return;
 const u=pv('unit')||'row',w=f.dataset.un||e.dataset.u,r=+e.dataset.r,k=(+e.dataset.g||30)/10,ch=u!=e.dataset.u;
 if(u!=w&&+f.goal.value)f.goal.value=Math.round(u=='cm'?+f.goal.value/k:+f.goal.value*k);
 f.dataset.un=u;
 e.hidden=!ch;
 f.nrow.value=ch?u=='cm'?Math.round(r/k*10)/10:Math.round(r*k):'';
 e.querySelector('span').textContent=u=='cm'?`You've knitted ${r} row${(r)==1?'':'s'} so far. How many cm is that?`:`You've knitted ${r}cm so far. How many rows is that?`
};
const syncGoal=f=>f.querySelectorAll('[data-n="goal"] button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v==(+f.goal.value||0)));
// 뜨는 중에 실 색만 얼른 바꾸기
function ycSheet(){
 const p=cur();
 if(!p)return;
 mixSel=rawCols(p).map(c=>c.toUpperCase());
 const col=mixSel[0].toLowerCase(),
 ys=S.yarns.filter(y=>here(y)||y.id==p.yarn),
 yn=p.shot||!Y(p.yarn)?'':p.yarn,
 cl=[...new Set([...mixSel,...YCOL])];
 sheet(`<h2>Change yarn color</h2><form data-f="yc" data-id="${p.id}" data-y0="${p.yarn||''}" data-ym="${p.ymix?1:''}">${ys.length?`<p class="pl">My yarn</p>${pick('yarn',yn,[['','Use colors below'],...ys.map(y=>[y.id,`<svg class="yb0" viewBox="-15 -15 30 30">${ball(hex(y.color),13,[],{s:1})}</svg>${esc(y.name)}`])])}`:''}<p class="pl">Color <small>Mix up to three</small></p><div class="cols">${pick('col','',cl.map(c=>[c,'Yarn color '+c,'sw']))}${colBtn(col,1)}</div><p class="pl">Matching colors <small>Tap to mix</small></p><div id="rc"></div><button class="btn main stk" style="width:100%">Knit in this color</button></form>`);
 mixShow()
}
/* ---------- 몰아서 적기 ---------- */
// 창이 열린 동안 위젯이나 이어폰으로 센 단도 창의 숫자에 더한다
const rowsUp=(p,d)=>{const f=$('#sheet').open&&$('#sheet form[data-f=r]');if(f&&f.dataset.id==p.id){const i=f.elements.namedItem('rows');i.value=Math.max(0,r1((+i.value||0)+d))}};
function rowsSheet(ttl,sub='',tc,ex=''){
 const p=cur();
 if(!p)return;
 const cm=U(p)=='cm';
 if(cm&&!sub)sub='Measure from the cast-on edge to just below the needle.';
 sheet(`<h2>${ttl||(cm?'How many cm now?':'How many rows so far?')}</h2>${sub?`<p class="muted" style="margin-top:-8px">${sub}</p>`:''}${tc?`<button type="button" class="lkp" data-i="clock" data-a="secS" data-id="${tc}" data-r="1">Take off time left running</button>`:''}${ex}<form data-f="r" data-id="${p.id}">${step('rows',p.rows,1,cm)}<div class="pick add">${(cm?[1,3,5,10]:[2,5,10,20]).map(n=>`<button type="button" data-a="stp" data-id="rows" data-d="${n}">+${n}</button>`).join('')}</div><button class="btn main" style="width:100%">This is how far I am</button><button type="button" class="btn" style="width:100%;margin-top:10px" data-a="shoot">${cm?'Match color by photo':'Count by photo'}</button></form>`)
}
/* ---------- 새 작품·작품 고치기: 한 줄에 하나씩. 누른 줄만 그 자리에서 펼쳐진다 ---------- */
// 바늘 줄에 먼저 보이는 굵기. 나머지는 전체 목록(NDS)이나 직접 적기로
const NPC={'Needles':[3,3.5,4,4.5,5,6,8],'Crochet hook':[2,2.5,3,3.5,4,5,6]};
const npMm=v=>+(/([\d.]+)\s*mm/.exec(v||'')||[])[1]||0;
// 칸에 없는 값은 안 보이는 단추가 들고 있는다. 그래서 pv('needle'), pv('rep')는 예전 그대로 읽힌다
const npOwnBtn=v=>`<button type="button" hidden data-a="pk" data-v="${esc(v||'')}" aria-pressed="${!!v}"></button></div>`;
const npTail=(h,v)=>h.replace(/<\/div>$/,()=>npOwnBtn(v));
const npNeed=(t,v)=>{
 const L=NPC[t],m=npMm(v),own=v&&!L.includes(m)?v:'';
 return npTail(pick('needle',v,[['','Not sure'],...L.map(n=>[m==n?v:`${t} ${n}mm`,n])]),own)+`<div class="npo"><label><input data-np="mm" aria-label="Size (mm)" inputmode="decimal" maxlength="5" autocomplete="off" enterkeyhint="done" placeholder="Type it in" data-ex="2.25" value="${own&&m||''}"><b>mm</b></label><select data-np="all" aria-label="All sizes"><option value="">All sizes</option>${NDS.map(n=>`<option value="${n}">${n}mm</option>`).join('')}</select></div>`
};
const npRep=r=>{
 const L=[0,2,4,6,8,10,12,16],own=r&&!L.includes(r)?r:'';
 return npTail(pick('rep',r,L.map(n=>[n,n?n+' rows':'None'])),own)+`<div class="npo"><label><input data-np="rep" aria-label="Repeat" inputmode="numeric" maxlength="3" autocomplete="off" enterkeyhint="done" placeholder="Type it in" data-ex="14" value="${own}"><b>rows</b></label></div>`
};
const npBag=p=>{
 const L=S.ndl||[];
 if(!L.length)return'';
 const on=L.some(n=>n.id==p.nd)?p.nd:'';
 return`<p class="npt">From my needle jar</p>${pick('nd',on,[...L.map(n=>{const u=ndUse(n);return[n.id,`<i class="ndd" style="background:${ndCo(n)}"></i>${NDK[n.t]||NDK.k} ${esc(n.mm)}mm${u&&u.id!=p.id?' <small>in use</small>':''}`]}),['','None']]).replace('class="pick','class="pick one')}<p class="npt">Or just a size</p>`
};
// 줄 두 가지: 펼치는 줄(npRow)과, 줄 안에 바로 적는 줄(npIn). x는 '더 적기' 아래에 둘지
const npRow=(k,t,h,x)=>`<details class="npr${x?' npx':''}" data-k="${k}"><summary><span>${t}</span><b class="npv"></b></summary><div class="npb">${h}</div></details>`;
const npIn=(k,t,h,x)=>`<label class="npr npi${x?' npx':''}" data-k="${k}"><span>${t}</span>${h}</label>`;
function npEdit(id){
 const p=P(id)||{},nw=!id,k=id?kindOf(p):'scarf',nt=/코바늘|crochet|かぎ針/i.test(p.needle||'')?'Crochet hook':'Needles',col=hex(p.shot||p.color||YCOL[0]);
 dft=[];
 nameAuto=nw;
 mixSel=[col,...(id?mixOf(p):[])].map(c=>c.toUpperCase());
 const cl=[...new Set([...mixSel,...YCOL])],
 kinds=pick('kind',k,Object.keys(WORKS).map((q,i)=>[q,workSvg(q,YP[i%6])+WORKS[q][0],'wkb'])),
 hGoal=`${pick('unit',p.unit||'row',[['row','By rows'],['cm','By length']])}${id&&p.rows?`<div class="unw" id="unw" hidden data-u="${p.unit||'row'}" data-r="${p.rows}" data-g="${+p.gr||0}"><label class="f"><span></span><input name="nrow" type="number" inputmode="decimal" step="any" min="0" max="99999"></label></div>`:''}<div id="gp">${goalPick(k,p.goal,p.unit)}</div>${step('goal',p.goal,10)}`,
 hNeed=`${npBag(p)}${pick('ntype',nt,[['Needles','Needles'],['Crochet hook','Crochet hook']])}<div id="np">${npNeed(nt,p.needle||'')}</div>`,
 hCol=`<p class="npt">Mix up to three</p>${S.yarns.length?pick('yarn',p.yarn||'',[['','Use colors below'],...S.yarns.filter(y=>here(y)||y.id==p.yarn).map(y=>[y.id,`<svg class="yb0" viewBox="-15 -15 30 30">${ball(hex(y.color),13,[],{s:1})}</svg>${esc(y.name)}`])]):''}<div class="cols">${pick('col','',cl.map(c=>[c,'Yarn color '+c,'sw']))}${colBtn(col,1)}</div><p class="npt">Matching colors. Tap to mix them in</p><div id="rc"></div><p class="npt">Yarn feel</p>${pick('fz',p.fz?1:0,[[0,'Smooth'],[1,'Fluffy']])}<button type="button" class="btn wd npk">Done</button>`,
 hPat=`<button type="button" class="btn pat" data-a="pickPat">Add photo or PDF</button><p class="muted" id="rd">Add a PDF and we'll try to fill in the type, length, and needles from it. You can also add it later.</p>`,
 hGa=`<p class="npt">Stitches and rows in a 10cm square. You can skip this.</p><div class="npg"><label><input name="gs" type="number" inputmode="decimal" step="any" min="0" max="999" value="${p.gs||''}" placeholder="22" aria-label="Gauge stitches" enterkeyhint="done"><b>sts</b></label><label><input name="gr" type="number" inputmode="decimal" step="any" min="0" max="999" value="${p.gr||''}" placeholder="30" aria-label="Gauge rows" enterkeyhint="done"><b>rows</b></label></div>`,
 no='Not set';
 sheet(`<h2>${id?'Edit project':'What shall we knit?'}</h2><form data-f="p" data-id="${id||''}" data-ym="${p.ymix?1:''}" class="npf${nw?' npn':''}">${nw?kinds:''}
 <div class="grp npl npc">${nw?'':npRow('kind','Type',kinds)}${npIn('name','Name',`<input name="name" maxlength="40" value="${esc(id?p.name:'')}" placeholder="${esc(id?p.name:autoName(k))}" enterkeyhint="done" autocomplete="off">`)}${npRow('goal','Goal',hGoal)}${npRow('needle','Needles',hNeed)}${npIn('co','Total stitches',`<input name="co" type="number" inputmode="numeric" min="0" max="99999" value="${p.co||''}" placeholder="${no}" data-ex="180" enterkeyhint="done"><b>sts</b>`)}
 ${npRow('col','Yarn color',hCol,nw)}${nw?npRow('pat','Pattern',hPat,1):''}${npRow('rep','Repeat',npRep(p.rep||0),1)}${npIn('size','Size',`<input name="size" maxlength="30" value="${esc(p.size||'')}" placeholder="${no}" data-ex="M, 가슴둘레 96cm" enterkeyhint="done" autocomplete="off">`,1)}${npRow('ga','Gauge',hGa,1)}${npIn('due','Due date',`<b class="npv"></b><input name="due" type="date" min="2020-01-01" max="2099-12-31" value="${esc(p.due||'')}">`,1)}${npIn('who','For whom',`<input name="who" maxlength="20" value="${esc(p.who||'')}" placeholder="${no}" data-ex="동생" enterkeyhint="done" autocomplete="off">`,1)}${npRow('note','Notes',`<textarea name="note" maxlength="3000" placeholder="Size M, second number in parentheses" aria-label="Notes">${esc(p.note)}</textarea>`,1)}
 <button type="button" class="npm"><b>More</b><small></small></button></div>
 <div class="pgo"><button class="btn main" style="width:100%">${id?'Save':'Start knitting'}</button></div></form>`);
 const f=$('#sheet .npf');
 f.npC=mixSel.join();
 // 고르기, 도안 읽기, 색 섞기 어디서 바뀌어도 줄의 값이 따라온다
 const ob=new MutationObserver(()=>npSync(f));
 ob.observe(f,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 for(const q of f.querySelectorAll('#np,#rd'))ob.observe(q,{childList:true});
 pgoFit();
 mixShow();
 npSync(f)
}
function npSync(f){
 if(!f.isConnected)return;
 const g=n=>f.elements.namedItem(n),u=pv('unit')=='cm'?'cm':' rows',y=Y(pv('yarn')),gs=+g('gs').value||0,gr=+g('gr').value||0,nt=g('note').value.trim(),G=+g('goal').value||0,r=+pv('rep')||0,n=pv('needle'),due=g('due').value,
 put=(k,v,t)=>{
  const e=f.querySelector(`.npr[data-k="${k}"]`);
  if(!e)return;
  const b=e.querySelector('.npv');
  if(b&&b.innerHTML!=t)b.innerHTML=t;
  b?.classList.toggle('on',!!v);
  if(v)e.classList.remove('npx')
 };
 put('kind',1,WORKS[pv('kind')]?.[0]||'');
 put('goal',G,G?G+u:'No goal');
 put('needle',n,n?esc(n):'Not sure');
 put('rep',r,r?r+' rows':'None');
 put('col',f.dataset.id||f.npC!=mixSel.join()||y||pv('fz')=='1',`${mixSel.map(c=>`<i style="background:${c}"></i>`).join('')}${y?`<span>${esc(y.name)}</span>`:''}`);
 put('pat',dft.length,dft.length?dft.length+'ch':'None');
 put('ga',gs||gr,[gs&&gs+' sts',gr&&gr+' rows'].filter(Boolean).join(' ')||'Not set');
 put('due',due,due?dayTxt(due):'Not set');
 put('note',nt,esc(nt.split('\n')[0].slice(0,60))||'Not set');
 for(const k of['size','who'])put(k,g(k).value.trim());
 const L=[...f.querySelectorAll('.npc .npx>span,.npc .npx>summary>span')].map(e=>e.textContent),m=f.querySelector('.npm');
 if(!L.length)f.querySelector('.npl').classList.remove('npc');
 m.querySelector('small').textContent=L.slice(0,3).join(', ')
}
// 한 줄 펴기: 다른 줄은 접고, 누른 줄은 손가락 밑에 그대로 둔 채 아래가 보이게 올린다
function npOpen(d,on){
 const s=d.closest('dialog'),y=d.getBoundingClientRect().top;
 if(on)d.closest('.npl').querySelectorAll('details[open]').forEach(e=>{if(e!=d)e.open=false});
 d.open=on;
 s.scrollTop+=d.getBoundingClientRect().top-y;
 if(on){paint(d);for(const r of d.querySelectorAll('.pick.one')){const b=r.querySelector('[aria-pressed=true]');if(b?.dataset.v)r.scrollLeft=b.offsetLeft-r.offsetLeft-16}pmoIn(d)}
 else{const t=d.getBoundingClientRect().top-s.getBoundingClientRect().top;if(t<10)s.scrollTop+=t-60}
}
// 골랐으면 잠깐 보여 주고 접는다. 단위를 바꿔 지금까지 뜬 만큼을 묻고 있을 때는 안 접는다
const npShut=d=>{if(d)setTimeout(()=>{if(d.isConnected&&d.open)npOpen(d,false)},140)};
// onPick 맨 앞에서 부른다
function npPick(n,v,el){
 const d=el.closest('.npb')?.parentNode;
 queueMicrotask(()=>{
  if(n=='ntype'||n=='needle')npFit();
  if(d&&(n=='kind'||n=='needle'||n=='rep'||n=='nd'&&v||n=='goal'&&!(d.querySelector('#unw')?.hidden===false)))npShut(d)
 })
}
// 굵기를 바꿨으면 내 바늘통에서 고른 것을 푼다
const npFit=()=>{const q=(S.ndl||[]).find(x=>x.id==pv('nd'));if(q&&!ndFit(q,pv('needle')))$('#sheet [data-n="nd"]').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',!b.dataset.v))};
// 직접 적은 값 넣기. 칸에 있는 값이면 그 칸이 눌리고, 없으면 숨은 단추가 든다
function npSet(n,v){
 const B=[...$(`#sheet .npf [data-n="${n}"]`).children],h=B.find(b=>b.hidden),o=B.find(b=>!b.hidden&&b.dataset.v==v);
 h.dataset.v=o?'':v;
 B.forEach(b=>b.setAttribute('aria-pressed',b==(o||h)));
 if(n=='needle')npFit()
}
const npNum=e=>{const v=parseFloat(e.value.replace(',','.')),mm=e.dataset.np!='rep',n=mm?Math.round(v*100)/100:Math.floor(v);return mm?n>=.3&&n<=30?n:0:n>0?n:0};
document.addEventListener('input',e=>{
 const t=e.target,f=t.closest?.('.npf');
 if(!f)return;
 const k=t.dataset.np;
 if(k=='mm'){const n=npNum(t);npSet('needle',n?`${pv('ntype')} ${n}mm`:'')}
 if(k=='rep')npSet('rep',String(npNum(t)));
 if(k=='all'&&t.value){const d=t.closest('details'),nt=pv('ntype');$('#np').innerHTML=npNeed(nt,`${nt} ${t.value}mm`);npFit();npShut(d)}
 npSync(f)
});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset?.np=='mm'&&t.value.trim()&&!npNum(t))toast('Enter the size as a number, like 2.25')});
document.addEventListener('click',e=>{
 const t=e.target,f=t.closest?.('.npf');
 if(!f)return;
 const s=t.closest('summary'),d=t.closest('details.npr');
 if(s&&d){e.preventDefault();npOpen(d,!d.open)}
 else if(t.closest('.npk'))npOpen(d,false);
 else if(t.closest('.npm')){
  const a=f.querySelector('.npx');
  f.querySelector('.npl').classList.remove('npc');
  a?.querySelector('summary')?.focus({preventScroll:true});
  if(a){const q=f.closest('dialog');q.scrollBy({top:Math.min(a.getBoundingClientRect().top-q.getBoundingClientRect().top-60,q.scrollHeight),behavior:calm.matches?'auto':'smooth'})}
 }
 else if(t.name=='due')try{t.showPicker()}catch(e){}
});
// 엔터(자판의 완료)는 적기만 끝낸다. 적다가 작품이 만들어져 버리지 않게
document.addEventListener('keydown',e=>{
 const t=e.target;
 if(e.key!='Enter'||!t.matches?.('.npf input:not([type=date])'))return;
 e.preventDefault();
 t.blur();
 npShut(t.closest('details'))
});
// 빈 줄은 '안 적음', 누르면 보기('180')로 바뀐다
for(const q of['focusin','focusout'])document.addEventListener(q,e=>{const t=e.target;if(t.dataset?.ex){const a=t.placeholder;t.placeholder=t.dataset.ex;t.dataset.ex=a}});
// 자판이 화면을 덮는 폰(아이폰): 그만큼 아래를 늘리고, 적는 칸을 단추 위로 올린다
const npKb=()=>{
 const f=$('#sheet .npf'),v=window.visualViewport;
 if(!f||!v)return;
 const k=Math.max(0,innerHeight-v.height-v.offsetTop),e=document.activeElement;
 f.style.paddingBottom=k>80?Math.round(k)+'px':'';
 if(k>80&&f.contains(e)&&e.matches('input,textarea'))requestAnimationFrame(()=>{const d=e.getBoundingClientRect().bottom+12-f.querySelector('.pgo').getBoundingClientRect().top;if(d>0)$('#sheet').scrollTop+=d})
};
if(window.visualViewport)visualViewport.addEventListener('resize',()=>typeof $=='function'&&npKb());
// 접힌 줄에 틀린 값이 있으면 앱이 그 줄을 편다. 그때도 하나만 펴 둔다
document.addEventListener('invalid',e=>{const d=e.target.closest?.('details.npr');if(d)d.closest('.npl').querySelectorAll('details[open]').forEach(q=>{if(q!=d)q.open=false})},true);
/* ---------- 사진으로 단 세기: 폰 안에서만 계산하고 사진은 어디에도 보내지 않는다 ---------- */
let sc=null;
async function shotIn(f){
 if(!f)return;
 const u=URL.createObjectURL(f),i=new Image();
 i.src=u;
 try{await i.decode()}catch(e){return toast('Couldn\'t open this photo')}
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
 sheet(`<h2>Fit the box to the part to count</h2><p class="muted" style="margin-top:-8px">Line up the top with just below the needle and the bottom with the cast-on edge.</p><canvas id="cnt"></canvas><p class="pl" style="margin-top:12px">Stitch type</p>${pick('cst',sc.st,[[1,'Stockinette (V shapes)'],[2,'Garter (wavy ridges)']])}<div class="row" style="margin-top:0"><button class="btn" data-a="cntRot">Rotate</button><button class="btn main" data-a="cntGo">Count</button></div><div id="cres"></div>`);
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
 $('#cres').innerHTML=`<div class="stp"><button type="button" data-a="cntAdj" data-id="-1" aria-label="Remove one">−</button><b>${n}<small> rows</small></b><button type="button" data-a="cntAdj" data-id="1" aria-label="Add one">+</button></div><p class="muted" style="text-align:center">${sc.conf<.2?'It\'s hard to see, so we\'re not very sure. Please check that the lines match your rows.':'This is an estimate. Check that there\'s a yellow line every five rows, and fix it if needed.'}</p><div class="row"><button class="btn main" data-a="cntSet">Set to ${n} row${(n)==1?'':'s'}</button>${p.rows?`<button class="btn" data-a="cntAdd">Add to ${p.rows} row${(p.rows)==1?'':'s'}</button>`:''}</div>`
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
  el.textContent=`${f.length} selected. Choose again`;
  el.classList.add('on');
  const pdf=f.find(x=>/pdf$/i.test(x.type||x.name)),m=$('#rd');
  if(!pdf){m.textContent='We\'ll keep the photo pattern so you can view it as is.';return}
  m.textContent='Reading the pattern…';
  let o={},no=0;
  try{o=patRead(await patText(pdf))}catch(e){no=e.message=='net'}if(dft!=f||!m.isConnected)return;
  const fm=el.closest('form'),tap=(n,v)=>[...fm.querySelectorAll(`[data-n="${n}"] button`)].find(b=>b.dataset.v==v)?.click(),got=[];
  if(o.kind){tap('kind',o.kind);got.push(WORKS[o.kind][0])}
  if(o.name){fm.elements.namedItem('name').value=o.name;nameAuto=false}
  if(o.goal){tap('unit',o.unit);fm.goal.value=o.goal;syncGoal(fm);got.push(o.goal+(o.unit=='cm'?'cm':' rows'))}
  if(o.needle){const nt=/코바늘|crochet|かぎ針/i.test(o.needle)?'Crochet hook':'Needles';tap('ntype',nt);$('#np').innerHTML=needPick(nt,o.needle);got.push(o.needle)}
  m.textContent=got.length?`Found in the pattern: ${got.join(', ')}. Please check that it's right.`:no?'You need the internet the first time you add a PDF. Connect, then pick it again.':'Couldn\'t read the text. Please choose below.'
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
  if(!r||r.conf<.1){sc.n=0;$('#cres').innerHTML='<p>I can\'t make out the rows. Fluffy or dark yarn is hard to count from a photo. Please count by hand and enter the number.</p>';cntDraw();return}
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
  sheet(`<h2>Take a photo of it now</h2><p>Take a photo and the yarn color and feel will change to match.${c?'':' If the rows are clear, as in stockinette or garter, we\'ll count them for you too.'}</p><div class="row"><button class="btn main" data-a="shotCam">Take photo</button><button class="btn" data-a="shotAlb">From album</button></div><p class="muted">It works best somewhere bright, with your knitting large and centered. ${S.acct?'Your photo is saved to your account too. Only you can see it unless you choose to show it.':'Your photo never leaves your phone.'}</p>`)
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
document.querySelector('#sheet').addEventListener('close',()=>{if(document.querySelector('#sheet').open)return;const q=rdP;rdP=null;if(q&&q[2])toast('The number you just entered was not saved')});
// 갓 만든 작품에 한꺼번에 넣은 단: 전에 떠 둔 것이면 오늘 기록·보물에 넣지 않고 작품 단수만 맞춘다
WA.rowOld=()=>{const q=rdP;rdP=null;close();const p=q&&P(q[0]);if(!p)return;p.rows=q[1];p.lt=Date.now();save();render();toast(`Continuing from ${q[1]}${(q[1])==1&&U(p)!='cm'?' row':U(p)}. Not added to today’s record.`)};
WA.rowNow=()=>{const q=rdP;rdP=null;close();if(q&&P(q[0]))setRows(P(q[0]),q[1],1)};
WA.rowDn=()=>{const q=rdP;rdP=null;close();if(q&&P(q[0]))setRows(P(q[0]),q[1],1)};
function setRows(p,n,sure){
 const d=r1(n-p.rows),u=U(p);
 if(!d)return toast(`Still ${n}${u}`);
 if(d<=-3&&!sure){rdP=[p.id,n];sheet(`<h2>Reduce to ${n} ${u}?</h2><p>You're at ${p.rows} ${u} now. That removes ${r1(-d)} ${u}.</p><div class="row"><button class="btn" data-a="close">Leave as is</button><button class="btn main" data-a="rowDn">Fewer</button></div>`.replace('',''));bkUp=[['rws',rowsAgain(p.id,n)]];return nav()}
 if(!sure&&!p.rows&&d>=10&&!S.timer&&!p.pq&&!p.sec&&p.created&&Date.now()-p.created<864e5&&!(day(dk()).w||{})[p.id]?.r){rdP=[p.id,n,1];sheet(`<h2>Did you knit these today?</h2><p>If you knitted them earlier, they won’t be added to today’s record.</p><div class="row"><button class="btn" data-a="rowNow">Knitted today</button><button class="btn main" data-a="rowOld">Knitted earlier</button></div>`);bkUp=[['rws',rowsAgain(p.id,n)]];return nav()}
 bump(p,d);
 const pq=p.pq,pc=d>0&&pq&&Date.now()-pq.t<9e5?pcAdd(p,pq.s,d):0;
 if(pc){save();return pcShow(p,pq.s,d,pc)}
 const c=u=='cm'?3:1,k=Math.round((d*c-okL)/c*10)/10;
 toast(d>0?okL>0?k>0?`Added ${d}${u}. Now ${n}${u}! ${k}${u} counted toward treasures and room furniture`:`Added ${d}${u}. Now ${n}${u}! This time it's only in your log`:`Added ${d}${u}. Now ${n}${u}!`:`Changed to ${n}${u}`.replace('',''))
}
/* ---------- PDF 도안에서 종류, 길이, 바늘을 읽는다 (글자가 들어 있는 PDF만) ---------- */
const pdfOpen=async f=>(await pdfjs()).getDocument({data:await f.arrayBuffer(),isEvalSupported:false,cMapUrl:CDN+'cmaps/',cMapPacked:true}).promise;
function patRead(pages){
 const t=pages.join('\n'),
 L=t.split('\n').map(s=>s.trim()),
 o={},
 hit=Object.keys(WORKS).map(k=>[k,(pages[0]||'').search(WORKS[k][3])]).filter(x=>x[1]>=0).sort((a,b)=>a[1]-b[1])[0]||Object.keys(WORKS).map(k=>[k,t.search(WORKS[k][3])]).filter(x=>x[1]>=0).sort((a,b)=>a[1]-b[1])[0];
 if(hit)o.kind=hit[0];
 const nm=L.slice(0,8).filter(s=>s.length>1&&s.length<=20&&/[가-힣]/.test(s))[0];
 if(nm&&o.kind&&WORKS[o.kind][3].test(nm))o.name=nm;
 const nl=L.find(s=>/^(사용 ?)?바늘/.test(s)&&/\d ?mm/.test(s)),ms=nl?[...nl.matchAll(/(\d+(?:\.\d+)?) ?mm(\s*\((?:메인|본판|몸판)[^)]*\))?/g)]:[];
 const m=ms.find(x=>x[2])||ms.sort((a,b)=>b[1]-a[1])[0];
 if(m)o.needle=`${/코바늘|crochet|かぎ針/i.test(nl)?'Crochet hook':'Needles'} ${+m[1]}mm`;
 const row=t.match(/총\s*(\d{2,4})\s*단/),
 i=L.findIndex(s=>/완성 ?(사이즈|크기|치수)/.test(s)),
 sz=i<0?'':L.slice(i,i+3).join(' '),
 q=sz.match(/(\d+(?:\.\d+)?)\s*(?:cm)?\s*[×xX*]\s*(\d+(?:\.\d+)?)\s*cm/);
 if(row){o.unit='row';o.goal=+row[1]}else if(q&&['scarf','shawl','blanket'].includes(o.kind)){o.unit='cm';o.goal=Math.round(o.kind=='shawl'?Math.min(q[1],q[2]):Math.max(q[1],q[2]))}
 return o
}
async function patText(f){
 const d=await pdfOpen(f),o=[];
 for(let i=1;i<=Math.min(8,d.numPages);i++){const t=await(await d.getPage(i)).getTextContent();o.push(t.items.map(x=>x.str+(x.hasEOL?'\n':'')).join(''))}
 return o
}
// 표지에 완성 사진이 있으면 찾아서 완성 그림으로 쓴다: 그 쪽에서 가장 큰 그림의 자리
async function coverBox(g,v){
 const L=pdfjsLib,o=await g.getOperatorList(),st=[];
 let m=[1,0,0,1,0,0],best=null;
 for(let i=0;i<o.fnArray.length;i++){
  const f=o.fnArray[i],q=o.argsArray[i];
  if(f==L.OPS.save)st.push(m);
  else if(f==L.OPS.restore)m=st.pop()||m;
  else if(f==L.OPS.transform)m=L.Util.transform(m,q);
  else if(f==L.OPS.paintFormXObjectBegin){st.push(m);if(q[0])m=L.Util.transform(m,q[0])}else if(f==L.OPS.paintFormXObjectEnd)m=st.pop()||m;
  else if(f==L.OPS.paintImageXObject||f==L.OPS.paintInlineImageXObject||f==L.OPS.paintJpegXObject){
   const t=L.Util.transform(v.transform,m),
   b=L.Util.getAxialAlignedBoundingBox([0,0,1,1],t),
   X=Math.max(0,b[0]),
   Y=Math.max(0,b[1]),
   w=Math.min(v.width,b[2])-X,
   h=Math.min(v.height,b[3])-Y,
   s=w*h/v.width/v.height;
   if(s>.04&&s<.8&&w/h>.4&&w/h<2.5&&(!best||s>best.s))best={x:X,y:Y,w,h,s}
  }
 }
 return best
}
/* ---------- 집중: 뜨는 동안은 나 한 명만 크게 ---------- */
// 커피잔과 탁자도 꼬물이와 같은 크레용으로: 모양은 한 번만 만들고, 그릴 때는 옮기고 돌리기만 한다
const cupA=(()=>{let v;return()=>v||(v=(()=>{
 const r=rnd(23),F=(p,c,dx=0,dy=0)=>[new Path2D(crD(crA(p,r,.13,1.3).map(q=>[q[0]+dx,q[1]+dy]),1)),c,0],I=(p,z,w,c=CRI,a=.16)=>crCv(p,z,w,c,r,a,1.2),
 B=[[-9,-7],[-9,-7],[9,-7],[9,-7],[8.5,-1],[8,4.5],[6,8.6],[2,9],[-2,9],[-6,8.600],[-8,4.5],[-8.5,-1]],H=[[8.5,-4],[13.4,-5.6],[14.2,.6],[11,3.4],[7.5,2.8]],
 T=crRing(0,0,25,6.4,20),U=crRing(0,3.2,25,6.4,20),D=crRing(0,-.5,15,3.6,16),h=crHatD(T,r,.8,7);
 return{
  cup:[...I(H,false,4.9),...I(H,false,1.7,'#FFF6E6',.05),F(B,'#FFF6E6',.9,.5),...I(B,true,2),F(crRing(0,-7,9,2.6),'#7A4A30'),...I(crRing(0,-7,9,2.6),true,1.8),F(crRing(-1,-7,4.4,1),'#C99A72'),F([[0,4.5],[0,4.5],[-4.6,.6],[-3.4,-2.6],[0,-1.3],[0,-1.3],[3.4,-2.6],[4.6,.6]],'#F28FA3')],
  tab:[...[-1,1].flatMap(u=>[...I([[u*14,3],[u*16,15],[u*18,27]],false,7.2),...I([[u*14,3],[u*16.2,15],[u*18,26.6]],false,3.4,'#C98F5E',.15)]),F(U,'#A9713A'),...I(U,true,2.5),F(T,'#E3AE78',.9,.5),[new Path2D(h[0]),'#F6D3A8',.5],[new Path2D(h[1]),'#F6D3A8',.9],...I(T,true,2.5),F(D,'#FFF6E6'),...I(D,true,1.8)]
 }})())})(),
// 바늘처럼 움직이는 것: 떨림을 표에서 꺼내 쓰므로 움직여도 깜빡이지 않는다
crT=(r=>Array.from({length:128},()=>r()*2-1))(rnd(77)),
crMv=(x,A,B,c,w,a,s)=>{const n=7,dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy)||1;x.strokeStyle=c;for(const[g,o]of[[w*.86,0],[w*.62,9]]){x.lineWidth=g;x.beginPath();for(let i=0;i<=n;i++){const v=i&&i<n?crT[(s+o+i)&127]*a:0,q=i/n,X=A[0]+dx*q-dy/l*v,Y=A[1]+dy*q+dx/l*v;i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}},
crKd=c=>mix(c,CRI,.88);
// 같이 있기는 243 에서 없앴다. 뜨기 화면은 늘 나 혼자다
const solo=()=>true;
// 지금 내 꼬물이가 기본 일곱이면 그 아이의 자리값
const picMe=()=>{const k=kk(S.me.kind);return isD(k)?picM(k):null};
const soloZ=()=>Math.max(Math.min(.8,Math.max(.48,(G.E-9-G.T)/128)),Math.min(1.72,(G.E-96)/170));
// 방 안에서 실은 벽 빛을 조금 머금은 색으로
const roomY=c=>mix(c,skyHour()==22?'#5A5068':'#F1E4D8',.07);
function drawSolo(x,k,t,art,on,nap='',tk=t){
 const E=G.E,z=soloZ(),cx=196,y=roomY(pcol(cur())),dkc=mix(y,'#3a1a28',.5),li=mix(y,'#ffffff',.35),hy=E-6-31*z;
 // 양옆으로 퍼지는 집중 물결
 x.lineCap=x.lineJoin='round';
 const fm=on?running()/60:0,wy=wallOn()&&wallW.length>1?Math.max(E-74*z,wallAt(1)[1]+62):E-74*z,fs=fStage(fm),fb=on&&fm>=30&&fm%30<.14?1.6:1;
 if(on)for(const u of[-1,1]){
  x.beginPath();
  const x0=cx+u*50*z,L=cx-50*z-6;
  for(let i=0;i<=40;i++){
   const q=i/40,am=(5+15*Math.abs(Math.sin(q*5+u+t*.7)))*Math.min(1,z*.75)*(1-q*.25)*fb,X=x0+u*q*L,Y=wy+Math.sin(q*24-t*6)*am;
   i?x.lineTo(X*k,Y*k):x.moveTo(X*k,Y*k)
  }
  x.strokeStyle=FCOL[fs];
  x.lineWidth=4*k;
  x.stroke();
  if(fs)fBits(x,k,t,fs,u,x0,L,wy)
 }
 NAP.n=nap=='zz'||nap=='sl';
 cupSide(x,k,t,tk,on,nap);
 const fr=napFr(nap,t,0,(t*.23)%1<.035?2:tk&&kUp(tk,on).e>.5?2:tk&&kLay(tk,on).e>.5?(q=>q.k=='cup'?cupPh(q.u).sip>.4?2:0:q.k=='lay'&&layPh(q.u).sh>.5?0:2)(kLay(tk,on)):tk&&stitch(tk,on).u<.55?1:0),
 bw=art.width/3;
 x.save();
 x.translate(cx*k,(E-6)*k);
 napPose(x,nap,t,0);
 if(nap!='zz'){const b=kBody(tk,on);x.rotate(b[0]);x.scale(b[1],b[2])}
 x.scale(1,1+(t?Math.sin(t*(on?2.2:1.5))*(on?.008:.012):0));
 x.drawImage(art,bw*fr,0,bw,art.height,BOX[0]*z*k,BOX[1]*z*k,BOX[2]*z*k,BOX[3]*z*k);
 x.restore();
 const tx=picMe()?.[4]||0;
 if(!nap&&tk){
  const q=kLay(tk,on),s=q.k=='str',v=s?(q.u-.16)/.46:q.k=='cup'?(q.u-.31)/.27:0;
  if(v>0&&v<1&&q.e)napTx(x,s?'stretch':'sip',(cx+(49+v*6+tx)*z)*k,(E-6-(62+v*16)*z)*k,13*z*k,Math.min(v*5,(1-v)*2.5))
 }
 if(nap)napFx(x,nap,(cx+20*z)*k,(E-6-112*z)*k,t,0,1.5*z*k);
 if(!nap&&tk){const q=kUp(tk,on);if(q.e>.6)napTx(x,'Ta-da',(cx+(52+tx)*z)*k,(E-6-(66+q.u*10)*z)*k,13*z*k,Math.min(1,(q.e-.6)*4))}
 if(!on)return;
 if($('.room .bub[data-w=me]:not(.sd)'))return;
 // 글자는 조금씩 떨린다
 const j=t?Math.floor(t*3)%3-1:0,
 low=E-6-146*z-26<50,LX=low?52:cx,LY=low?E-39:Math.max(70,G.T+18,E-6-146*z-26),LD=low?20:27;
 x.save();
 x.translate(LX*k,LY*k);
 x.rotate(j*.018);
 x.font=`${(low?23:31)*k}px Jua,sans-serif`;
 x.textAlign='center';
 x.textBaseline='middle';
 x.lineWidth=(low?7:9)*k;
 x.strokeStyle='#FFFDF8';
 x.strokeText('Focus',0,0);
 x.fillStyle='#5A3650';
 x.fillText('Focus',0,0);
 x.restore();
 // 30분마다 실뭉치가 하나씩 모인다. 앉은 시간을 숫자 없이도 알 수 있게
 const nb0=Math.floor(fm/30),nb=Math.min(8,nb0);
 const gy=nb?low?14:17:0;
 if(nb){
  const s=fb>1?1.12+.1*Math.sin(t*7):1;
  x.save();
  x.translate(LX*k,(LY+LD)*k);
  x.scale(s,s);
  x.font=`${(low?13:15)*k}px Jua,sans-serif`;
  x.textAlign='center';
  x.textBaseline='middle';
  x.lineWidth=5*k;
  x.strokeStyle='#FFFDF8';
  x.strokeText(nb0*30+' min',0,0);
  x.fillStyle='#C24D6B';
  x.fillText(nb0*30+' min',0,0);
  x.restore()
 }
 for(let i=0;i<nb;i++){
  const X=LX+(i-(nb-1)/2)*(low?11:15),Y=LY+LD+gy+(i==nb-1&&fb>1?-Math.abs(Math.sin(t*6))*7:0);
  x.beginPath();
  x.arc(X*k,Y*k,(low?4.6:5.6)*k,0,7);
  x.fillStyle=y;
  x.fill();
  x.lineWidth=1.6*k;
  x.strokeStyle='#FFFDF8';
  x.stroke();
  x.beginPath();
  x.moveTo((X-3.4)*k,(Y+1)*k);
  x.quadraticCurveTo(X*k,(Y-3.5)*k,(X+3.6)*k,(Y-1)*k);
  x.lineWidth=1.2*k;
  x.strokeStyle=li;
  x.stroke()
 }
 x.textAlign='start'
}
// 집중 물결: 처음엔 노랑, 30분 별, 1시간 하트, 1시간 30분 꽃, 2시간 눈송이. 그다음부터는 돌아가며
const FCOL=['#F7CE72','#A9C8E8','#F2A3B0','#B9D48F','#D3BDEB'],fStage=m=>m<30?0:1+(Math.floor(m/30)-1)%4;
function fBits(x,k,t,s,u,x0,L,Y0){
 for(let i=0;i<4;i++){
  const q=(i+.5)/4+Math.sin(t*.5+i*2)*.03,X=x0+u*q*L,Y=Y0+(i%2?27:-29)+Math.sin(t*1.4+i*1.7)*5,r=6.2+Math.sin(t*2+i)*.7;
  x.save();
  x.translate(X*k,Y*k);
  x.rotate(Math.sin(t*.8+i)*.35);
  x.scale(k*r/6,k*r/6);
  x.fillStyle=s==4?'#F6F1FF':FCOL[s];
  x.strokeStyle='#4B2E4255';
  x.lineWidth=1.1;
  x.beginPath();
  if(s==1)for(let j=0;j<10;j++){const a=j/10*6.283-1.571,d=j%2?3.2:7;j?x.lineTo(Math.cos(a)*d,Math.sin(a)*d):x.moveTo(Math.cos(a)*d,Math.sin(a)*d)}else if(s==2){x.moveTo(0,6);x.bezierCurveTo(-11,-1,-5,-9,0,-3.500);x.bezierCurveTo(5,-9,11,-1,0,6)}else if(s==3)for(let j=0;j<5;j++){const a=j/5*6.283;x.moveTo(Math.cos(a)*4+3.2,Math.sin(a)*4);x.arc(Math.cos(a)*4,Math.sin(a)*4,3.2,0,7)}else{
   for(let j=0;j<3;j++){const a=j/3*3.1416;x.moveTo(Math.cos(a)*7,Math.sin(a)*7);x.lineTo(-Math.cos(a)*7,-Math.sin(a)*7)}
   x.strokeStyle='#F6F1FF';
   x.lineWidth=2;
   x.lineCap='round'
  }
  x.closePath();
  if(s!=4)x.fill();
  x.stroke();
  if(s==3){x.beginPath();x.arc(0,0,2.5,0,7);x.fillStyle='#F7CE72';x.fill()}
  x.restore()
 }
}
// 손에서 나와 왼쪽 아래로 길게 흘러내리는 편물, 오른쪽 실뭉치
let BALL={x:313};
// 손에서 자라는 작품: 가방은 가방, 모자는 모자 모양으로. 지금 뜬 높이가 바늘에 걸리고 아래로 이어진다
let HAND=null;
const hOf=document.createElement('canvas');
function handDraw(x,k,t,z,cx,hy,E,f,flow,sw,y,hk){
 const r=HAND,F=Math.max(.17,f),lv=Math.round(r.bot+1-(r.bot+1-r.top)*F),sh=WQ-lv,S=Math.min(84*z,(E+63-(E-6-33*z))/.93),q=S/WQ,h=hOf;
 h.width=WQ;
 h.height=sh+6;
 const g=h.getContext('2d');
 g.drawImage(r.full,0,lv,WQ,sh,0,0,WQ,sh);
 g.globalCompositeOperation='source-atop';
 const RH=26;
 for(let i=-1;i<sh/RH+1;i++){
  const Y=(i+flow%1)*RH,o=(((i-Math.floor(flow))%2)+2)%2;
  g.fillStyle=o?'#ffffff22':'#3a1a2814';
  if(hk){g.beginPath();for(let X=-20+o*20;X<WQ+20;X+=40){g.moveTo(X,Y);g.quadraticCurveTo(X+20,Y+RH*1.5,X+40,Y)}g.fill()}else{
   g.beginPath();
   for(let X=0;X<WQ;X+=24){g.moveTo(X,Y);g.lineTo(X+12,Y+9);g.lineTo(X+24,Y);g.lineTo(X+24,Y+8);g.lineTo(X+12,Y+18);g.lineTo(X,Y+8)}
   g.fill()
  }
 }
 {const s=g.createLinearGradient(0,0,0,40);s.addColorStop(0,'#3a1a2840');s.addColorStop(1,'#3a1a2800');g.fillStyle=s;g.fillRect(0,0,WQ,40)}
 g.globalCompositeOperation='source-over';
 if(r.z&&lv<r.fy*WQ-26)g.drawImage(f>=1?r.o:r.z,0,lv,WQ,sh,0,0,WQ,sh);
 const e=r.ext[Math.min(r.bot,Math.max(lv,r.top))]||[120,240],mid=(e[0]+e[1])/2;
 x.save();
 x.translate(cx*k,(hy-1*z)*k);
 x.rotate(sw*.016);
 x.scale(1,1+Math.sin(t*2.1)*.006);
 if(!r.ik){
  const i=r.ik=document.createElement('canvas'),w=i.getContext('2d');
  i.width=i.height=WQ;
  for(let j=0;j<20;j++){const a=j/20*6.283,o=5.2+crT[j]*1.1;w.drawImage(r.full,Math.cos(a)*o,Math.sin(a)*o)}
  w.globalCompositeOperation='source-in';
  w.fillStyle=CRI;
  w.fillRect(0,0,WQ,WQ)
 }
 x.drawImage(r.ik,0,lv,WQ,sh,-mid*q*k,0,S*k,sh*q*k);
 x.drawImage(h,-mid*q*k,0,S*k,(sh+6)*q*k);
 x.restore();
 // 바늘 폭까지 코가 걸린 윗단
 const w=Math.max(17*z,Math.min(30*z,(e[1]-e[0])*q/2));
 x.lineCap='round';
 x.beginPath();
 x.moveTo((cx-w)*k,hy*k);
 x.lineTo((cx+w)*k,hy*k);
 x.lineWidth=6.6*z*k;
 x.strokeStyle=crKd(y);
 x.stroke();
 x.lineWidth=3.6*z*k;
 x.strokeStyle=y;
 x.stroke()
}
// 흘러내리는 목도리에도 눈과 입이 있다. 천을 따라 살짝 기울고 가끔 깜빡인다
function clothFace(x,k,t,[X,Y,nx,ny],w,on){
 let a=Math.atan2(nx,-ny);
 if(a>1.5708)a-=3.1416;
 if(a<-1.5708)a+=3.1416;
 const s=w/19*k,bl=t&&t%4.7<.16;
 x.save();
 x.translate(X*k,Y*k);
 x.rotate(a*Math.cos(a)**2);
 x.scale(s,s);
 x.lineCap='round';
 x.fillStyle='#F2A0AE';
 x.globalAlpha=.8;
 x.strokeStyle='#FF93A4';
 x.lineWidth=1.5;
 x.lineJoin='round';
 for(const u of[-1,1]){x.beginPath();[-3.6,-2,-.8,.7,2,3.5].forEach((v,i)=>x.lineTo(u*13.5+v,3.6+(i%2?-1.9:1.7)));x.stroke()}
 x.globalAlpha=1;
 for(const[c,g]of[['#FFFBF4',2.6],['#3B2A36',0]]){
  x.fillStyle=x.strokeStyle=c;
  for(const u of[-1,1]){
   x.beginPath();
   if(on&&t){x.lineWidth=1.6+g;x.moveTo(u*7.5-2.4,-.8);x.quadraticCurveTo(u*7.5,1.6,u*7.5+2.4,-.8);x.stroke()}else if(bl){x.lineWidth=1.8+g;x.moveTo(u*7.5-2,0);x.lineTo(u*7.5+2,0);x.stroke()}else{x.arc(u*7.5,-.4,2.1+g/2,0,7);x.fill()}
  }
  x.lineWidth=1.7+g;
  x.beginPath();
  x.moveTo(-3,3);
  x.quadraticCurveTo(-1.5,5.4,0,3.2);
  x.quadraticCurveTo(1.5,5.4,3,3);
  x.stroke()
 }
 x.restore()
}
function drawKnit(x,k,t,paw,on){
 const pj=cur(),
 mx=mixOf(pj).map(roomY),
 fz=fzOf(pj),
 E=G.E,
 z=soloZ(),
 cx=196,
 y=roomY(pcol(cur())),
 dkc=mix(y,'#3a2a38',.34),
 li=mix(y,'#ffffff',.22),
 LY=kLay(t,on),
 UP=kUp(t,on),
 hy0=E-6-33*z,
 hy=hy0+LY.e*13*z-UP.e*15*z,
 W=15.5*z,
 fl=pj?.16+.84*prog(pj):.3,
 NR=Math.round(9+21*fl),
 hk=/코바늘|crochet|かぎ針/i.test(pj?.needle||''),
 flow=t?hookFlow(t,on):0,
 sw=(t?Math.sin(t*(on?1.5:.9)):0)+UP.s*4,
 P=[[cx,hy],[cx+1+sw*.8,hy+30*z],[cx-6-20*fl+sw*2.4,E+31],[cx-2-166*fl+sw*3.2,E+31+Math.cos(t*.9||0)*1.2]],
 bz=q=>{
  const u=1-q,
  f=i=>u*u*u*P[0][i]+3*u*u*q*P[1][i]+3*u*q*q*P[2][i]+q*q*q*P[3][i],
  d=i=>3*u*u*(P[1][i]-P[0][i])+6*u*q*(P[2][i]-P[1][i])+3*q*q*(P[3][i]-P[2][i]),
  l=Math.hypot(d(0),d(1))||1;
  return[f(0),f(1),-d(1)/l,d(0)/l]
 };
 // 실
 const bx=cx+118*Math.min(1,z*.6+.25),bs=pj?ballS(fOf(leftOf(pj))):1,by=E+10+17*(1-bs),roll=(t?Math.sin(t*1.1)*.25:0)-UP.e*.9;
 x.beginPath();
 {
  const p=[[cx+12*z,hy],[cx+40*z,E+6-UP.e*13],[bx-46,E+34],[bx,by+15]];
  for(let i=0;i<=26;i++){const q=i/26,u=1-q,f=j=>u*u*u*p[0][j]+3*u*u*q*p[1][j]+3*u*q*q*p[2][j]+q*q*q*p[3][j],a=i&&i<26?.32:0;x.lineTo((f(0)+crT[i]*a)*k,(f(1)+crT[i+40]*a)*k)}
 }
 x.strokeStyle=CRI;
 x.lineWidth=5.9*k;
 x.stroke();
 x.strokeStyle=y;
 x.lineWidth=2.7*k;
 x.stroke();
 BALL={x:bx};
 x.save();
 x.translate(bx*k,by*k);
 x.rotate(roll);
 x.scale(bs,bs);
 const yy=Y(pj?.yarn),yp=yy&&!pj.shot&&yim(yy);
 if(yp)x.drawImage(yp,-22*k,-22*k,44*k,44*k);
 else{
  yarnCv(x,yarnL(y,mx,0,{w:2.8}),0,0,18.6*k)
 }
 x.restore();
 if(HAND&&pj)handDraw(x,k,t,z,cx,hy,E,prog(pj),flow,sw,y,hk);
 else{
  // 편물
  const a=[],b=[];
  for(let i=0;i<=46;i++){const q=i/46,[X,Y,nx,ny]=bz(q),w=(W+q*7)*(1+.045*Math.sin((q*NR-flow)*Math.PI*(hk?1:.5)));const e=w+crT[i]*.55*z,f=w+crT[i+60]*.55*z;a.push([X+nx*e,Y+ny*e]);b.push([X-nx*f,Y-ny*f])}
  x.beginPath();
  const FP=new Path2D();
  a.concat(b.reverse()).forEach((p,i)=>i?FP.lineTo(p[0]*k,p[1]*k):FP.moveTo(p[0]*k,p[1]*k));
  FP.closePath();
  x.fillStyle=fz?y:mix(y,'#3a2a38',.13);
  x.fill(FP);
  if(fz){x.lineWidth=2.2*k;x.strokeStyle=mix(y,'#3a1a28',.25);x.stroke(FP)}
  if(mx.length&&fz){
   const R=rnd(5);
   for(let i=0;i<230;i++){
    const q=.03+R()*.97,e=R()*1.7-.85,[X,Y,nx,ny]=bz(q),w=W+q*7,px=X+nx*w*e,py=Y+ny*w*e;
    x.strokeStyle=mx[i%3==0?mx.length-1:0];
    x.lineWidth=(3.4+R()*2)*k;
    x.beginPath();
    x.moveTo((px-3.4*nx)*k,(py-3.4*ny)*k);
    x.lineTo((px+3.4*nx)*k,(py+3.4*ny)*k);
    x.stroke()
   }
  }
  if(fz){
   const R=rnd(8),C=[li,...mx,y];
   x.lineWidth=1.1*k;
   for(let i=0;i<260;i++){
    const q=.02+R()*.98,
    s=R()<.6?(R()<.5?-1:1):R()*2-1,
    [X,Y,nx,ny]=bz(q),
    w=(W+q*7)*(Math.abs(s)==1?.96:1),
    px=X+nx*w*s,
    py=Y+ny*w*s,
    L=(6+R()*9),
    sg=s<0?-1:1,
    an=(R()-.5)*1.6+(t?Math.sin(t*1.3+i)*.08:0),
    dx=(nx*Math.cos(an)-ny*Math.sin(an))*sg*L,
    dy=(nx*Math.sin(an)+ny*Math.cos(an))*sg*L;
    x.strokeStyle=C[i%C.length];
    x.beginPath();
    x.moveTo(px*k,py*k);
    x.quadraticCurveTo((px+dx*.6+R()*4-2)*k,(py+dy*.6+R()*4-2)*k,(px+dx)*k,(py+dy)*k);
    x.stroke()
   }
   x.lineWidth=1.1*k;
   for(let i=0;i<46;i++){
    const h=i/46*6.283,L=(20+R()*9)*bs;
    x.strokeStyle=C[i%C.length];
    x.beginPath();
    x.moveTo((bx+Math.cos(h)*17*bs)*k,(by+Math.sin(h)*17*bs)*k);
    x.lineTo((bx+Math.cos(h+.2)*L)*k,(by+Math.sin(h+.2)*L)*k);
    x.stroke()
   }
  }
  if(!fz){
   // 코 하나는 잎사귀 두 장. 뜨는 만큼 천천히 흘러내린다
   const NC=6,vp=flow%1,base=Math.floor(flow),A=[mix(y,'#ffffff',.07),y,mix(y,'#3a2a38',.06)];
   x.save();
   x.clip(FP);
   x.lineCap='round';
   for(let i=-1;i<NR;i++){
    const q=(i+vp)/NR;
    if(q<.015)continue;
    const[X,Y,nx,ny]=bz(Math.min(1,q)),w=W+q*7,tx=-ny,ty=nx,sx=tx*0+(-ny),L=(5.600+q*2.600);
    // 코바늘은 부채꼴 코가 한 줄씩 엇갈린다. 한 코를 빼낼 때마다 한 줄이 스르륵 내려온다
    if(hk){
     const id=((i-base)%2+2)%2,N=5,at2=(e,d)=>[(X+nx*w*e+ny*d)*k,(Y+ny*w*e-nx*d)*k];
     for(const[c,lw,o]of[[mix(y,'#3a2a38',.24),3.1,1.3],[mx.length&&id?mx[(Math.abs(i-base)>>1)%mx.length]:id?A[0]:mix(y,'#ffffff',.17),2.5,0]]){
      x.strokeStyle=c;
      x.lineWidth=lw*w/18*k;
      x.beginPath();
      for(let j=-1;j<=N;j++){
       const m=(j+.5+id*.5)/N*2-1,h=1/N*.86,a=at2(m-h,L*.42-o),b=at2(m,-L*.95-o),d=at2(m+h,L*.42-o);
       x.moveTo(...a);
       x.quadraticCurveTo(...b,...d);
       x.moveTo(...at2(m,L*.5-o));
       x.lineTo(...at2(m,-L*.2-o))
      }
      x.stroke()
     }
     continue
    }
    for(let j=0;j<NC;j++){
     const e=(j+.5)/NC*2-1,hw=w/NC*.8,cX=X+nx*w*e,cY=Y+ny*w*e,sd=Math.abs((((i-base)*7+j*13)%97+97)%97);
     x.strokeStyle=mx.length&&sd%3==0?mx[sd%mx.length]:j==0||j==NC-1?A[2]:A[sd%5==0?0:1];
     x.lineWidth=w/NC*.76*k;
     x.beginPath();
     for(const u of[-1,1]){x.moveTo((cX+nx*hw*.62*u+ny*L*.62)*k,(cY+ny*hw*.62*u-nx*L*.62)*k);x.lineTo((cX+nx*hw*.16*u-ny*L*.5)*k,(cY+ny*hw*.16*u+nx*L*.5)*k)}
     x.stroke()
    }
   }
   x.restore();
   // 테두리: 천을 따라 움직이는 크레용 선. 굵은 데와 가는 데가 있다
   x.strokeStyle=CRI;
   x.lineWidth=2.1*z*k;
   x.stroke(FP);
   const n=a.length;
   for(const[s,g]of[[0,3],[1,2.6]]){
    x.lineWidth=g*z*k;
    x.beginPath();
    for(let i=0;i<n;i++)if(crT[(i*3+s*50)&127]>-.1){const p=a[i],u=a[(i+1)%n],o=crT[(i+s*31)&127]*.3*z;x.moveTo((p[0]+o)*k,(p[1]+o)*k);x.lineTo((u[0]+o)*k,(u[1]-o)*k)}
    x.stroke()
   }
  }
 }
 const N=fz&&!(HAND&&pj)?13:0,ph=t?t*(on?.35:.18)%1:0;
 for(let i=0;i<N;i++){
  const q=(i+ph)/N,[X,Y,nx,ny]=bz(q);
  if(q<.05)continue;
  const w=(W+q*7)*.66,tx=-ny,ty=nx;
  x.beginPath();
  for(let s=0;s<=6;s++){const e=s/6*2-1,o=(s%2?2.6:-2.6);const px=X+nx*w*e+tx*o,py=Y+ny*w*e+ty*o;s?x.lineTo(px*k,py*k):x.moveTo(px*k,py*k)}
  x.strokeStyle=i%4?dkc:li;
  x.globalAlpha=(i%4?.55:.9)*(fz?.55:1);
  x.lineWidth=2.6*k;
  x.stroke();
  x.globalAlpha=1
 }
 if(!HAND||!pj)clothFace(x,k,t,bz(.67),W+.67*7,on);
 if(UP.e>.5){
  const a=(UP.e-.5)*2;
  x.fillStyle='#FFE9A8';
  for(const[dx,dy,r,ph]of[[-44,2,5.5,0],[45,-9,4.2,1.7],[-33,-15,3,3.1]]){
   const R=r*z*k*(.75+.25*Math.sin(t*7+ph)),X=(cx+dx*z)*k,Y=(hy+dy*z)*k;
   x.globalAlpha=a*(.65+.35*Math.sin(t*5+ph));
   x.beginPath();
   x.moveTo(X,Y-R);
   x.quadraticCurveTo(X,Y,X+R,Y);
   x.quadraticCurveTo(X,Y,X,Y+R);
   x.quadraticCurveTo(X,Y,X-R,Y);
   x.quadraticCurveTo(X,Y,X,Y-R);
   x.fill()
  }
  x.globalAlpha=1
 }
 if(/코바늘|crochet|かぎ針/i.test(pj?.needle||''))return drawHook(x,k,t,paw,on,cx,hy,z,y,dkc,mx,LY,hy0);
 // 바늘과 손
 // 겉뜨기 한 코: 오른 바늘을 코에 넣고 → 실을 감고 → 빼내고 → 왼 바늘에서 넘긴다
 const{u,n:sn,k:sk,R:rt,L:lf}=stitch(t,on),yw=[cx,hy-3*z],pt=(o,q)=>[(yw[0]+o[0]*z+q[0]*z)*k,(yw[1]+o[1]*z+q[1]*z)*k];
 const ln=(A,B,c,lw,a,s)=>crMv(x,A,B,c,lw*z*k,a*z*k,s),
 at=(A,B,f)=>[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f];
 const Lk=pt([-43,8],[lf[0]*.6,-lf[1]]),Lt=pt([15,-13],lf),Rk=pt([43,8],[rt[0]*.25,-rt[1]*.55]),Rt=pt([-13,-13],rt);
 const NC=ndColP(pj),
 needle=(A,B)=>{
  const s=A[0]<B[0]?20:64;
  ln(A,B,CRI,5.4,.35,s);
  ln(A,B,NC?mix(NC,'#ffffff',.16):'#EDB45C',2.9,.2,s);
  for(const[c,o]of[[CRI,4.5],[NC?mix(NC,'#3a1a28',.16):s<50?'#E4575F':'#FFD35C',2.6]]){
   x.fillStyle=c;
   x.beginPath();
   for(let i=0;i<14;i++){const h=i/14*6.283,q=(o+crT[s+i]*.2)*z*k;x.lineTo(A[0]+Math.cos(h)*q,A[1]+Math.sin(h)*q)}
   x.fill()
  }
 };
 // 고리 하나는 바늘을 감는다: 뒤쪽 반은 바늘보다 먼저, 앞쪽 반은 나중에 그린다. ph 0은 아래, 1은 위(뒤로 돌아서), 2는 다시 아래(앞으로 넘어와서)
 const cy=i=>mx.length&&i%2?mx[0]:y,dir=(A,B)=>{const dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy),sg=dx>0?1:-1;return[dx/l*sg,dy/l*sg]};
 const rp=(A,B,f,ph)=>{
  const c=at(A,B,f),[ex,ey]=dir(A,B),a=ph*Math.PI,n=Math.cos(a)*4.1*z*k,e=(ph<1?-1:1)*Math.abs(Math.sin(a))*1.7*z*k+Math.cos(a)*-.9*z*k;
  return[c[0]-ey*n+ex*e,c[1]+ex*n+ey*e]
 };
 const arc=(A,B,f,p0,p1,col,leg=0)=>{
  if(p1<=p0)return;
  const P=[];
  for(let i=0;i<=10;i++)P.push(rp(A,B,f,p0+(p1-p0)*i/10));
  if(leg){const q=P[P.length-1];P.push([q[0],Math.max(q[1],q[1]+((hy+1.5*z)*k-q[1])*leg)])}
  x.lineCap='round';
  for(const[c,lw]of[[crKd(col),3.7],[col,2]]){x.strokeStyle=c;x.lineWidth=lw*z*k;x.beginPath();P.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke()}
 };
 const ease=q=>q<=0?0:q>=1?1:q*q*(3-2*q),slide=u>.72?ease((u-.72)/.28):0,dkb=c=>mix(c,'#3a1a28',.3);
 // 왼쪽 코는 하나씩 끝으로 밀려가다 마지막 것이 빠지고, 오른쪽에는 새 고리가 쌓인다
 const LS=[0,1,2].map(i=>[.55+(i+slide)*.066,i+sn+1]).filter(q=>q[0]<.735),RS=[0,1,2].map(i=>[.6+(i-slide)*.066,i+sn]);
 const wr=u<.28?0:u<.54?ease((u-.28)/.26)*2:2,wf=u<.56?.87:u<.72?.87-.072*ease((u-.56)/.16):.798-slide*.066,wc=cy(3+sn),wOn=t&&u>.28;
 const left=()=>{for(const[f,i]of LS)arc(Lk,Lt,f,0,1,dkb(cy(i)));needle(Lk,Lt);for(const[f,i]of LS)arc(Lk,Lt,f,1,2,cy(i),1)};
 // 손가락에서 나온 실은 늘 맨 끝 코에 이어져 있다. 감을 차례가 되면 바늘 끝으로 옮겨 가 뒤로 돌아 앞으로 넘어온다
 const right=()=>{
  const from=[(cx+17*z+rt[0]*.55*z)*k,(hy-5*z+rt[1]*.55*z)*k],
  a=rp(Rk,Rt,.732,0),
  b=rp(Rk,Rt,wf,0),
  q=ease((u-.16)/.12),
  to=wOn?b:[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q-Math.sin(q*Math.PI)*3*z*k];
  for(const[c,lw]of[[crKd(y),3.6],[y,1.9]]){
   x.strokeStyle=c;
   x.lineWidth=lw*z*k;
   x.beginPath();
   x.moveTo(from[0],from[1]);
   x.quadraticCurveTo((from[0]+to[0])/2,Math.min(from[1],to[1])-2.5*z*k,to[0],to[1]);
   x.stroke()
  }
  for(const[f,i]of RS)arc(Rk,Rt,f,0,1,dkb(cy(i)));
  if(wOn)arc(Rk,Rt,wf,0,Math.min(1,wr),dkb(wc));
  needle(Rk,Rt);
  for(const[f,i]of RS)arc(Rk,Rt,f,1,2,cy(i),1);
  if(wOn&&wr>1)arc(Rk,Rt,wf,1,wr,wc,ease((u-.6)/.3))
 };
 // 넣을 때는 오른 바늘이 뒤로, 빼낼 때는 앞으로 나온다
 if(sk=='p'?u>.56&&u<.72:u>.1&&u<.3){right();left()}else{left();right()}
 // 손: 오른손은 바늘을 따라가고, 왼손은 코를 밀어주며 살짝만 움직인다
 const pz=(S.me.sz?.paw||100)/100;
 if(LY.e)return layPaws(x,k,paw,cx,hy0,z,LY,[cx-23*z,hy+1.4*z],[cx+23*z,hy+1.4*z]);
 x.drawImage(paw,(cx-23*z-12*z*pz+lf[0]*.8*z)*k,(hy+1.4*z-10.4*z*pz+lf[1]*.6*z)*k,24*z*k*pz,20.8*z*k*pz);
 x.save();
 x.translate((cx+23*z+rt[0]*.55*z)*k,(hy+1.4*z+rt[1]*.55*z)*k);
 x.rotate(rt[1]*.02);
 x.drawImage(paw,-12*z*k*pz,-10.4*z*k*pz,24*z*k*pz,20.8*z*k*pz);
 x.restore()
}
// 뜨기 시간표: 여러 뜨기를 몇 코씩 이어 뜨고, 사이사이에 실을 당기거나 코를 센다. [무엇, 몇 코], 코 수가 없으면 몸짓
const kSeq=(S,D)=>{const P=[];let T=0,N=0;for(const[k,c]of S)for(let i=0;i<(c||1);i++){P.push([T,k,N,!!c]);T+=D[k];if(c)N++}return{P,T,N,D}},
kAt=(Q,c)=>{
 const b=Math.floor(c/Q.T),r=c-b*Q.T;
 let i=Q.P.length-1;
 while(i&&Q.P[i][0]>r)i--;
 const p=Q.P[i];
 return{k:p[1],u:Math.min(1,(r-p[0])/Q.D[p[1]]),n:b*Q.N+p[2],st:p[3]}
},
kEz=q=>q<=0?0:q>=1?1:q*q*(3-2*q),kPos=(P,u)=>{let i=1;while(i<P.length-1&&P[i][0]<u)i++;const a=P[i-1],b=P[i],e=kEz((u-a[0])/(b[0]-a[0]));return[a[1]+(b[1]-a[1])*e,a[2]+(b[2]-a[2])*e]},
// 몸짓은 부드럽게 시작하고 끝난다. 실 당기기는 두 번, 코 세기는 다섯 번 콕콕
kEnv=u=>kEz(u/.14)*kEz((1-u)/.14),kTug=u=>-Math.abs(Math.sin(u*Math.PI*2))*kEnv(u),kHop=u=>{const q=Math.max(0,Math.min(4.999,(u-.12)/.76*5)),j=Math.floor(q),f=q-j;return[j+kEz((f-.55)/.45),Math.abs(Math.sin(f*Math.PI))]};
const HQ=kSeq([['sc',5],['tug'],['ch',5],['sway'],['dc',5],['cup'],['sc',5],['count'],['up'],['hd',5],['lay'],['cup'],['str']],{sc:1,ch:.72,hd:1.4,dc:2,tug:2,count:3,sway:2.6,up:3,str:5,lay:5.4,cup:6.4}),
NQ=kSeq([['k',5],['tug'],['p',5],['sway'],['k',5],['cup'],['p',5],['count'],['up'],['k',5],['lay'],['cup'],['p',5],['tap'],['rest'],['str']],{k:1,p:1.1,tug:2,tap:1.8,count:3,sway:2.6,up:3,str:8,lay:7.2,cup:9.6,rest:.4});
// 내려놓고 쉬기: 뜨개를 무릎에 내려두고 두 손을 탈탈 털고, 어깨를 토닥인다. e는 얼마나 내려놓았나
const STR={e:0,d:1,k:'str',n:0};// 오래 뜨면 같이 스트레칭: 50분에 한 번만, 말풍선으로 조용히
function strGo(d=11000){STR.k='str';STR.d=d;STR.e=performance.now()+d}
setInterval(()=>{
 if(typeof S=='undefined'||!S.timer)return void(STR.n=0);
 const n=Math.floor(running()/3000);
 if(!STR.n&&n&&running()%3000>120)STR.n=n;
 if(n<=STR.n||document.hidden||tab!='home'||view||$('#sheet').open)return;
 STR.n=n;
 strGo();
 say('me',pickOne(['That was a long session. Stretch with me?','Stretch those shoulders! Take a break','Hands need rest too. Let\'s stretch']))
},5000);
const kHk=()=>/코바늘|crochet|かぎ針/i.test(cur()?.needle||''),
kNow=(t,on)=>performance.now()<STR.e&&t?{k:STR.k,u:1-(STR.e-performance.now())/STR.d,n:0,st:false}:kHk()?kAt(HQ,t/(on?1.45:1.9)):kAt(NQ,t/(on?.95:1.2)),
kLay=(t,on)=>{
 if(!t||NAP.n)return{e:0,u:0};
 const{k,u}=kNow(t,on);
 return k=='lay'?{k,e:kEz(u/.15)*kEz((1-u)/.15),u:u*.68}:k=='cup'||k=='str'?{k,e:kEz(u/.1)*kEz((1-u)/.1),u}:{e:0,u:0}
};
// 쉬는 차례: 손 탈탈(sh) → 어깨 토닥토닥(pa)
const layPh=u=>{const w=(a,b)=>kEz((u-a)/.05)*kEz((b-u)/.05);return{sh:w(.09,.36),pa:w(.34,.64)}};
// 커피 한 모금: 손잡이로 손을 뻗어(re) → 들어서 입으로(X, Y) → 두 모금(sip) → 천천히 내려 톡 놓고(set) → 손을 거둔다. held 손에 든 때, lean 탁자 쪽으로 기울기
const cupPh=u=>{
 const c=q=>Math.max(0,Math.min(1,q)),r=Math.min(c((u-.12)/.16),c((.77-u)/.19)),X=kEz((r-.25)/.75),b=(a,d)=>kEz((u-a)/.045)*kEz((d-u)/.045);
 return{
  re:kEz((u-.01)/.1)*kEz((.96-u)/.12),
  X,
  Y:kEz(r/.8),
  sip:X*(.45+.55*Math.max(b(.31,.42),b(.45,.56))),
  held:u>.12&&u<.77,
  set:u>.765&&u<.86?Math.sin((u-.765)/.095*3.14):0,
  lean:kEz(u/.11)*kEz((.95-u)/.13)*(1-X)
 }
};
// 두 손의 자리. A 왼손, B 오른손이 쥐고 있던 자리에서 출발해 끝나면 다시 쥔다
function strPaws(x,k,paw,cx,hy,z,L,A,B){
 const{u,e}=L,
 w=kEz((.68-u)/.08),
 l=strLean(u),
 W=24*z*k*(S.me.sz?.paw||100)/100,
 H=W*20.8/24,
 r=u*50,
 P=(H0,g)=>{
  const X=(cx+(g*(24+9*kEz((u-.2)/.08)*kEz((.3-u)/.05))+l*24)*z)*w+(cx+(g*30+Math.cos(r*g)*4)*z)*(1-w),
  Y=(hy-(94-Math.abs(l)*4+g*l*7)*z)*w+(hy-(13+Math.sin(r*g)*4)*z)*(1-w);
  return[H0[0]+(X-H0[0])*e,H0[1]+(Y-H0[1])*e]
 };
 for(const[H0,g]of[[B,1],[A,-1]]){const p=P(H0,g);x.save();x.translate(p[0]*k,p[1]*k);x.rotate(e*(w*l*.4+(1-w)*Math.cos(r)*.3));x.drawImage(paw,-W/2,-H/2,W,H);x.restore()}
}
// 왼쪽으로 쭉, 오른쪽으로 쭉
const strLean=u=>-kEz((u-.18)/.07)*kEz((.36-u)/.06)+kEz((u-.38)/.07)*kEz((.6-u)/.07);
// 커피잔: 김이 모락모락. st 김의 세기, q 김이 오른 정도
function cupDraw(x,k,X,Y,z,a,rot,st,q0){
 x.save();
 x.globalAlpha=a;
 x.translate(X*k,Y*k);
 x.scale(z*k*1.25,z*k*1.25);
 x.rotate(rot);
 crPut(x,cupA().cup);
 for(let i=0;st>.02&&i<3;i++){
  const q=(q0+i/3)%1,X=(i-1)*5,Y=-11-q*10;
  x.globalAlpha=a*st*Math.min(1,Math.sin(q*3.14)*1.6);
  x.beginPath();
  x.moveTo(X,Y);
  x.quadraticCurveTo(X+3,Y-3,X,Y-6);
  x.quadraticCurveTo(X-3,Y-9,X,Y-12);
  x.lineWidth=4;
  x.strokeStyle='#8A5A6A80';
  x.stroke();
  x.lineWidth=2.300;
  x.strokeStyle='#FFFFFF';
  x.stroke()
 }
 x.restore()
}
// 곁에 놓인 커피. 마시는 동안은 손에 있으니 자리를 비운다
const CUP=()=>{const z=soloZ();return[196-71*z,G.E-38*z,z]};
function cupSide(x,k,t,tk,on,nap){
 const[X,Y,z]=CUP(),q=tk&&!nap?kLay(tk,on):{e:0},c=q.k=='cup'?cupPh(q.u):0,a=c&&c.held?0:1;
 x.save();
 x.translate(X*k,(Y+15*z)*k);
 x.scale(z*k,z*k);
 crPut(x,cupA().tab);
 x.restore();
 if(!a)return;
 const h=c?c.set:0,B=Y+14.6*z;
 x.save();
 x.translate(X*k,B*k);
 x.scale(1+h*.05,1-h*.08);
 x.translate(-X*k,-B*k);
 cupDraw(x,k,X,Y,z*1.3,1,0,nap?.4:1,t*.35);
 x.restore();
 // 잔이 닿는 순간 양옆에 짧은 선
 if(h>.05){
  x.save();
  x.globalAlpha=h;
  x.lineCap='round';
  for(const[C,w]of[[CRI,4],['#FFFDF8',2.2]]){
   x.strokeStyle=C;
   x.lineWidth=w*z*k;
   for(const g of[-1,1])for(const d of[0,6]){x.beginPath();x.moveTo((X+g*(27+h*3)*z)*k,(B-(3+d)*z)*k);x.lineTo((X+g*(33+h*3)*z)*k,(B-(4+d*1.7)*z)*k);x.stroke()}
  }
  x.restore()
 }
}
function cupGo(){
 if(performance.now()<STR.e)return;
 STR.k='cup';
 STR.d=9200;
 STR.e=performance.now()+9200;
 say('me',pickOne(['That coffee smells good','So nice and warm','One sip, then back to it','Sluuurp. That is the stuff']))
}
const eyeY=(()=>{
 let K,V;
 return()=>{
  const k=kk(S.me.kind),kq=k+(isD(k)&&picM(k)?1:0);
  if(kq===K)return V;
  K=kq;
  V=-94;
  const m=isD(k)&&picM(k);
  if(m)V=m[0];
  else if(isD(k)){
   const d=dDec(k),
   P=d?fitS(d).slice(1).filter(s=>s.t=='p'):[],
   e=P.filter(s=>s.p.length==1&&!s.c),
   q=(e.length?e:P).map(s=>Math.max(...s.p.map(p=>p[1])));
   if(q.length)V=e.length?Math.max(...q):Math.min(...q)
  }
  return V
 }
})();
// 가까운 손이 손잡이를 잡고, 다른 손은 뜨던 것을 붙들고 있다
function cupPaws(x,k,paw,cx,hy,z,L,A,B){
 const t=performance.now()/1e3,
 c=cupPh(L.u),
 T=CUP(),
 sip=c.sip,
 M=picMe()?.[3]||[0,0],
 mY=hy+M[1]*z*c.X-(15+sip*13-Math.max(0,Math.min(30,eyeY()+86))*Math.min(1,.5+sip*.5))*z,
 cz=z*(1.3-.12*c.X),
 tX=T[0]+(cx+(M[0]-3)*z-T[0])*c.X,
 tY=T[1]+(mY-T[1])*c.Y,
 hX=tX+17.500*cz,
 hY=tY,
 a=[A[0]+(hX-A[0])*c.re,A[1]+(hY-A[1])*c.re-Math.sin(c.re*3.14)*5*z],
 W=24*z*k*(S.me.sz?.paw||100)/100,
 H=W*20.8/24,
 P=(p,r)=>{x.save();x.translate(p[0]*k,p[1]*k);x.rotate(r);x.drawImage(paw,-W/2,-H/2,W,H);x.restore()};
 P(B,0);
 if(c.held)cupDraw(x,k,tX,tY,cz,1,-sip*.12,1-sip,t*.35);
 P(a,-.25*c.re)
}
function layPaws(x,k,paw,cx,hy,z,L,A,B){
 if(L.k=='str')return strPaws(x,k,paw,cx,hy,z,L,A,B);
 if(L.k=='cup')return cupPaws(x,k,paw,cx,hy,z,L,A,B);
 const{u,e}=L,{sh,pa}=layPh(u),s=Math.sin(u*190)*sh,pt=Math.abs(Math.sin((u-.38)*62))*pa,w0=Math.max(0,1-sh-pa),
 mixP=(H,...P)=>{let X=H[0]*(1-e),Y=H[1]*(1-e),W=w0*e;X+=H[0]*W;Y+=H[1]*W;for(const[f,p]of P){X+=p[0]*f*e;Y+=p[1]*f*e}return[X,Y]},n=sh+pa+w0,N=f=>f/n,
 a=mixP(A,[N(sh),[cx-31*z,hy-(12+s*3.6)*z]],[N(pa),[cx+21*z,hy-(23+pt*5)*z]]),b=mixP(B,[N(sh),[cx+31*z,hy-(12-s*3.6)*z]],[N(pa),[cx+27*z,hy+6*z]]),W=24*z*k*(S.me.sz?.paw||100)/100,H=W*20.8/24;
 for(const[p,r]of[[b,-s*.25],[a,s*.25-pa*.5]]){x.save();x.translate(p[0]*k,p[1]*k);x.rotate(r*e);x.drawImage(paw,-W/2,-H/2,W,H);x.restore()}
 // 손끝에서 튀는 짧은 선, 토닥일 때 퐁 뜨는 하트
 if(sh>.1){
  x.save();
  x.globalAlpha=sh*(Math.abs(s)>.4?1:.35);
  x.lineCap='round';
  x.lineWidth=2*z*k;
  x.strokeStyle='#FFFDF8';
  for(const[p,g]of[[a,-1],[b,1]])for(const an of[-.7,0,.7]){
   const X=p[0]+g*Math.cos(an)*15*z,Y=p[1]+Math.sin(an)*13*z;
   x.beginPath();
   x.moveTo(X*k,Y*k);
   x.lineTo((X+g*Math.cos(an)*5*z)*k,(Y+Math.sin(an)*5*z)*k);
   x.stroke()
  }
  x.restore()
 }
 if(pa>.1)for(let i=0;i<2;i++){
  const q=((u-.38)*9+i*.5)%1;
  if(q<0)continue;
  x.save();
  x.globalAlpha=pa*Math.sin(q*3.14);
  x.translate((cx+(33+i*8+Math.sin(q*6)*2)*z)*k,(hy-(28+q*20)*z)*k);
  x.scale(z*k*.75,z*k*.75);
  x.beginPath();
  x.moveTo(0,6);
  x.bezierCurveTo(-11,-1,-5,-9,0,-3.500);
  x.bezierCurveTo(5,-9,11,-1,0,6);
  x.fillStyle='#F2849A';
  x.fill();
  x.lineWidth=2;
  x.strokeStyle='#FFFDF8';
  x.stroke();
  x.restore()
 }
}
// 몸도 같이 움직인다: 실 당기면 기우뚱, 셀 때는 끄덕끄덕, 콧노래처럼 살랑살랑, 기지개 쭉. [기울기, 가로, 세로]
function kBody(t,on){
 if(!t)return[0,1,1];
 const q=kNow(t,on),k=q.k,u=k=='lay'?q.u*.68:q.u;
 if(q.st)return[0,1,1];
 const e=kEnv(q.u),s=Math.sin;
 if(k=='tug')return[-kTug(u)*-.075,1,1];
 if(k=='sway')return[s(u*Math.PI*4)*.075*e,1,1];
 if(k=='count'){const g=kHop(u)[1]*e;return[.03*e,1+g*.012,1-g*.03]}
 if(k=='tap'){const g=s(u*Math.PI*3)**2*e;return[0,1+g*.03,1-g*.05]}
 if(k=='str'){const l=strLean(u),w=kEz((.68-u)/.08)*e;return[l*.17,1-w*.05,1+w*.09]}
 if(k=='cup'){const c=cupPh(u);return[-.075*c.lean,1+c.set*.008,1-e*.025-c.set*.012]}
 if(k=='lay'){const{sh,pa}=layPh(u),p=Math.abs(s((u-.38)*62))*pa;return[.05*pa+s(u*190)*.012*sh,1+e*.012+p*.012,1-e*.03-p*.018]}
 return[0,1,1]
}
// 코바늘: 코에 넣고 → 실 걸고 → 빼내고 → 다시 걸어서 두 고리를 한 번에 뺀다
const HP=[[0,13,-8],[.16,3,-7],[.27,-9,0],[.42,-11,-5],[.56,9,-7],[.7,2,-11],[.8,-2,-7],[.93,11,-9],[1,13,-8]];
// 뜨기마다: p 바늘 끝의 길, i 코 속에 들어가 있는 때, y 실이 걸려 있는 때, l 바늘에 고리가 더 있는 때
const HK={
 sc:{p:HP,i:[.14,.5],y:[[.28,.56],[.68,.95]],l:[[.5,.86]]},
 ch:{p:[[0,13,-8],[.28,2,-12],[.48,-3,-8],[.8,11,-10],[1,13,-8]],y:[[.26,.88]],l:[]},
 hd:{
  p:[[0,13,-8],[.09,2,-13],[.19,10,-9],[.29,-5,-3],[.4,-11,-4],[.54,9,-11],[.64,9,-10],[.75,0,-13],[.93,12,-10],[1,13,-8]],
  i:[.26,.48],
  y:[[.06,.17],[.36,.54],[.7,.95]],
  l:[[.17,.9],[.5,.9]]
 },
 dc:{
  p:[[0,13,-8],[.06,2,-14],[.13,10,-9],[.21,-5,-3],[.29,-11,-4],[.4,9,-14],[.47,9,-12],[.54,0,-14],[.65,11,-12],[.71,10,-11],[.79,0,-14],[.93,12,-11],[1,13,-8]],
  i:[.19,.35],
  y:[[.04,.12],[.26,.4],[.51,.66],[.76,.95]],
  l:[[.12,.64],[.37,.9]]
 }
};
function hookFlow(t,on){const a=kNow(t,on);return a.n+(a.st?kEz((a.u-.55)/.38):0)}
function drawHook(x,k,t,paw,on,cx,hy,z,y,dkc,mx,LY,hy0){
 const c=t/(on?1.45:1.9),
 {k:kd,u,n,st}=t?kAt(HQ,c):{k:'sc',u:0,n:0,st:1},
 K=HK[kd]||HK.sc,
 wm=n%5,
 wx=cx+(10-(wm+(st?((n+1)%5-wm)*kEz((u-.8)/.2):0))*4.6)*z,
 tug=kd=='tug'?kTug(u):0;
 let[dx,dy]=st?kPos(K.p,u):[13,-8+tug*1.5];
 if(kd=='count'){const[j,h]=kHop(u),e=kEnv(u);dx+=((cx-13*z+j*5.4*z-wx)/z-dx)*e;dy+=(-3-h*8-dy)*e}
 if(kd=='sway')dx+=Math.sin(u*Math.PI*4)*kEnv(u)*4;
 const wn=q=>st&&q&&u>q[0]&&u<q[1],
 P=(X,Y)=>[X*k,Y*k],
 tip=[wx+dx*z,hy+dy*z],
 an=.2+dy*.006,
 co=Math.cos(an),
 si=Math.sin(an),
 on1=(d,s=0)=>[tip[0]+(d*co-s*si)*z,tip[1]+(d*si+s*co)*z],
 dk=crKd,
 col=j=>mx.length&&j%2?mx[0]:y;
 x.lineCap=x.lineJoin='round';
 const path=(pts,c,w)=>{
  for(const[cc,ww]of[[dk(c),w+1.5],[c,w]]){x.strokeStyle=cc;x.lineWidth=ww*z*k;x.beginPath();pts.forEach((p,i)=>{const r=P(...p);i?x.lineTo(...r):x.moveTo(...r)});x.stroke()}
 },
 loop=(d,c,half)=>{
  const o=[];
  for(let j=0;j<=8;j++){const w=(half?0:Math.PI)+j/8*Math.PI;o.push(on1(d+Math.cos(w)*2,-Math.sin(w-Math.PI)*5.2*(half?1:1)))}
  path(o,half?c:mix(c,'#3a1a28',.25),2)
 };
 // 윗줄 사슬코
 const chain=()=>{
  for(let j=-3;j<4;j++){
   x.beginPath();
   x.ellipse((cx+j*5.4*z)*k,(hy-.5*z)*k,3.4*z*k,2.3*z*k,-.25,0,7);
   x.fillStyle=col(j+9);
   x.fill();
   x.strokeStyle=crKd(y);
   x.lineWidth=1.5*z*k;
   x.stroke()
  }
 };
 const inn=wn(K.i),L=[],base=(wx+13*z-tip[0])/z/co;
 L.push([Math.max(3.5,Math.min(20,base+1)),col(n)]);
 K.l.forEach((q,j)=>{if(wn(q))L.push([Math.max(2.5,Math.min(8,base-6))+(K.l.length>1&&!j?4.6:0),col(n+1+j)])});
 const fin=[cx-(19-tug*2)*z,hy+(-4+tug*8)*z],yo=K.y.some(wn);
 if(!inn)chain();
 for(const[d,c]of L)loop(d,c,0);
 // 바늘
 const A=on1(0),B=on1(47),G=on1(24);
 const HC=ndColP(cur());
 x.strokeStyle=CRI;
 x.lineWidth=5.6*z*k;
 x.beginPath();
 x.moveTo(...P(...on1(1.5,3.2)));
 x.quadraticCurveTo(...P(...on1(-3.4,2.4)),...P(...on1(-1.4,-.6)));
 x.lineTo(...P(...B));
 x.stroke();
 x.strokeStyle=HC?mix(HC,'#ffffff',.2):'#BFD8E8';
 x.lineWidth=2.8*z*k;
 x.stroke();
 x.strokeStyle=CRI;
 x.lineWidth=8.8*z*k;
 x.beginPath();
 x.moveTo(...P(...G));
 x.lineTo(...P(...B));
 x.stroke();
 x.strokeStyle='#E58A9A';
 x.lineWidth=5.6*z*k;
 x.stroke();
 for(const[d,c]of L)loop(d,c,1);
 if(inn)chain();
 // 왼손 검지에 걸친 실. 걸 차례에는 바늘 끝을 한 번 감는다
 const to=yo?on1(1,-3):on1(Math.min(...L.map(q=>q[0]))+.6,-4.6),mid=[(fin[0]+to[0])/2,Math.min(fin[1],to[1])-(yo?2:5)*z],Y1=[];
 for(let j=0;j<=10;j++){const f=j/10,r=1-f;Y1.push([r*r*fin[0]+2*r*f*mid[0]+f*f*to[0],r*r*fin[1]+2*r*f*mid[1]+f*f*to[1]])}
 path(Y1,y,1.9);
 if(yo)path([on1(1,-3),on1(2.6,0),on1(1.4,3.4),on1(-1,4)],y,1.9);
 const pz=(S.me.sz?.paw||100)/100,W=24*z*k*pz,H=20.8*z*k*pz,wig=t?Math.sin(c*6.28)*.8:0;
 if(LY.e)return layPaws(x,k,paw,cx,hy0,z,LY,[cx-22*z,hy+1*z],on1(30,3));
 x.drawImage(paw,(cx-(22-tug*2)*z)*k-W/2,(hy+(1+wig*.5+tug*8)*z)*k-H/2,W,H);
 const R=on1(30,3);
 x.save();
 x.translate(...P(...R));
 x.rotate(dy*.02);
 x.drawImage(paw,-W/2,-H/2,W,H);
 x.restore()
}
// 한 코의 어디쯤인지(u)와 두 바늘 끝의 움직임. 사람처럼 여덟 코마다 한 박자 쉰다
const RP=[[0,0,0],[.14,4,-3],[.3,-7,4],[.42,-6,-3],[.54,-3,-5],[.7,5,5],[.86,8,-5],[1,0,0]],
LP=[[0,0,0],[.3,2,-1.5],[.54,1,0],[.72,-2.5,1.5],[.88,2.5,-1],[1,0,0]];
// 안뜨기는 바늘이 코 앞으로 들어가 뒤로 빠진다
const RP2=[[0,0,0],[.14,6,2],[.3,-5,-1],[.42,-8,2],[.54,-5,-6],[.7,3,-3],[.86,8,-5],[1,0,0]];
function stitch(t,on){
 if(!t)return{u:0,n:0,R:[0,0],L:[0,0]};
 const{k,u,n,st}=kAt(NQ,t/(on?.95:1.2));
 if(st)return{u,n,k,R:kPos(k=='p'?RP2:RP,u),L:kPos(LP,u)};
 let R=[0,0],L=[0,0];
 const e=kEnv(u);
 if(k=='tug'){const g=kTug(u);R=[-g*8,g*13]}else if(k=='sway'){const g=Math.sin(u*Math.PI*4)*e;R=[g*4,-Math.abs(g)*3];L=[g*4,-Math.abs(g)*3]}else if(k=='tap'){const g=Math.sin(u*Math.PI*3)**2*e;R=[-g*8,-g*2.5];L=[g*8,-g*2.5]}else if(k=='count'){const[j,h]=kHop(u);R=[(4-j*3.4)*e,(1-h*8)*e]}
 return{u:0,n,k,R,L}
}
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
 sheet(`<h2>Matched to your photo</h2><p class="muted" style="margin-top:-8px">These are the yarn colors found in your photo. Tap to fix any that look off. You can mix up to three.</p><form data-f="d" data-id="${p.id}">${pick('col','',l.map(c=>[c,'Yarn color '+c,'sw big']))}<input type="hidden" name="color"><p class="pl">Yarn feel</p>${pick('fz',p.fz?1:0,[[0,'Smooth'],[1,'Fluffy']])}<button class="btn main" style="width:100%">OK</button>${sc&&U(p)!='cm'?`<button type="button" class="btn" style="width:100%;margin-top:10px" data-a="dyeCount">${sc.clear?'Count rows too':'Count rows (may be hard to see)'}</button>`:''}</form>`);
 mixShow()
}
const dyeKeep=p=>{p.shot=mixSel[0];p.shotMix=mixSel.slice(1);p.fz=pv('fz')=='1';save()};
WA.dyeCount=()=>{dyeKeep(cur());render();countUI()};
WA.noShot=id=>{P(id).shot='';P(id).shotMix=[];save();render();openP(id)};
/* ---------- 뜨개방 벽: 내 작품들이 지금까지 뜬 만큼 걸려 있다 ---------- */
let wallW=[];
const wallOn=()=>G.E>=330;
let wallT=0;
// 오른쪽 위 단추 아래 끝(방 단위)
const wallFit=()=>{const e=$('.rbt'),t=e?.offsetHeight?(e.offsetTop+e.offsetHeight)/G.k:0;if(t!=wallT){wallT=t;return true}};
const wallAt=i=>{const y=Math.max(116,G.E-256,Math.min(G.E-188,wallT+44));return[[340,y],[340,y+82],[48,Math.max(G.E-136,CLK().y+72)]][i]};
async function wallSet(){
 const c=cur(),
 l=S.projects.filter(p=>p!=c&&p.status=='ing'),
 d=S.projects.filter(p=>p!=c&&p.status=='done').reverse(),
 w=S.projects.filter(p=>p!=c&&p.status=='wait'),
 o=[];
 for(const p of[...l.slice(0,2),...d,...l.slice(2),...w].slice(0,3)){
  const f=prog(p),K=[p.id,f,colsOf(p),fzOf(p),kindOf(p),p.pic,realOf(p),dpr()].join(),was=wallW.find(q=>q.K==K);
  if(was){o.push(was);continue}try{
   const v=document.createElement('canvas');
   v.dataset.p=p.id;
   workDraw(v,p,await workSet(realOf(p)?{...p,pic:''}:p),f);
   let ph=null;
   if(realOf(p))try{
    const u=await url(realOf(p)),i=new Image();
    i.src=u;
    await i.decode();
    ph=document.createElement('canvas');
    ph.width=ph.height=150;
    const m=Math.min(i.naturalWidth,i.naturalHeight);
    ph.getContext('2d').drawImage(i,(i.naturalWidth-m)/2,(i.naturalHeight-m)/2,m,m,0,0,150,150)
   }catch(e){}o.push({K,id:p.id,v,ph,t:p.status=='done'?'Done':p.goal?`${Math.round(p.rows)}/${p.goal}${(p.goal)==1&&U(p)!='cm'?' row':U(p)}`:`${Math.round(p.rows)}${(Math.round(p.rows))==1&&U(p)!='cm'?' row':U(p)}`})
  }catch(e){}
 }
 return o
}
function wallDraw(x,k){
 const nt=skyHour()==22;
 wallW.forEach((q,i)=>{
  let[X,Y]=wallAt(i);
  if(!wallOn())return;
  const z=58,ph=q.ph;
  if(ph){
   const s=X>195?-1:1,px=X+s*24,py=Y+3;
   X-=s*22;
   x.save();
   x.translate(px*k,py*k);
   x.rotate(.05*s);
   x.fillStyle='#00000026';
   x.fillRect(-20*k,-21*k,43*k,50*k);
   x.fillStyle=nt?'#E9E2EA':'#FFFDF8';
   x.fillRect(-22*k,-24*k,44*k,50*k);
   x.drawImage(ph,-19*k,-21*k,38*k,38*k);
   if(nt){x.fillStyle='#4B425944';x.fillRect(-19*k,-21*k,38*k,38*k)}
   x.restore()
  }
  x.strokeStyle=nt?'#7C7088':'#CDB5A3';
  x.lineWidth=1.3*k;
  x.lineCap=x.lineJoin='round';
  x.beginPath();
  x.moveTo((X-15)*k,(Y-24)*k);
  x.lineTo(X*k,(Y-37)*k);
  x.lineTo((X+15)*k,(Y-24)*k);
  x.stroke();
  x.fillStyle=nt?'#A79BB2':'#B08F78';
  x.beginPath();
  x.arc(X*k,(Y-37)*k,2.4*k,0,7);
  x.fill();
  x.drawImage(q.v,(X-z/2)*k,(Y-z/2)*k,z*k,z*k);
  x.font=`600 ${10*k}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif`;
  x.textAlign='center';
  x.textBaseline='middle';
  x.fillStyle=nt?'#E4DAEA':'#6B4F48';
  x.fillText(q.t,X*k,(Y+36)*k);
  x.textAlign='start'
 })
}
const wallHit=(x,y)=>solo()?wallW.findIndex((q,i)=>{const[X,Y]=wallAt(i);return wallOn()&&Math.abs(x-X)<32&&Math.abs(y-Y)<40}):-1;
/* ---------- 색 고르기: 사진에서 콕 집거나, 색·선명함·밝기를 밀어서 ---------- */
const colDot=c=>`<svg viewBox="-20 -20 40 40" aria-hidden="true"><rect x="-20" y="-20" width="40" height="40" fill="${c}"/></svg>`;
const colBtn=(c,mx)=>`<input type="hidden" name="color" value="${c}"><button type="button" class="cpb${mx?' cpm':''}" data-cp="${mx?1:0}"><i>${mx?'<svg class="cpr" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4l6 6M12.500 5.500l6 6M15 8l-9 9-2.500 3.500L7 18l9-9"/></svg>':colDot(c)}</i><span>${mx?'Pick from photo or make my own':'Choose'}</span></button>`;
const toHsv=h=>{
 const[r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),M=Math.max(r,g,b),d=M-Math.min(r,g,b);
 return[d?(M==r?((g-b)/d+6)%6:M==g?(b-r)/d+2:(r-g)/d+4)*60:0,M?d/M*100:0,M*100]
},
fromHsv=([h,s,v])=>{
 s/=100;
 v/=100;
 const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};
 return'#'+[5,3,1].map(n=>Math.round(f(n)*255).toString(16).padStart(2,'0')).join('').toUpperCase()
};
let CPK=null;
function cpOpen(btn){
 const inp=btn.previousElementSibling,c=/^#[0-9a-f]{6}$/i.test(inp.value)?inp.value:'#C24D6B';
 CPK={inp,btn,mx:btn.dataset.cp=='1',v:toHsv(c),im:null};
 const sl=(i,n,m)=>`<label class="cps"><span>${n}</span><span class="cpt"><canvas width="180" height="8"></canvas><input type="range" min="0" max="${m}" step="1" data-i="${i}" aria-label="${n}"></span></label>`;
 $('#cp').innerHTML=`<button class="x" type="button" data-c="x" aria-label="Close">×</button><div class="sh"><h2>Choose a color</h2><div class="cpp"><canvas id="cpn" width="240" height="120"></canvas><div><b id="cph"></b><p class="muted" id="cpi">The left is the color you chose. The right is how it looks in the knitting room.</p></div></div><div class="cpi" hidden><canvas id="cpc"></canvas></div><div class="row"><button type="button" class="btn" data-c="cam">Take photo</button><button type="button" class="btn" data-c="alb">From album</button></div>${sl(0,'Color',359)}${sl(1,'Saturation',100)}${sl(2,'Brightness',100)}<div class="cpo"></div><label class="f">Color code<input id="cpx" maxlength="7" autocapitalize="characters" autocomplete="off" spellcheck="false"></label><button type="button" class="btn main stk" data-c="ok" style="width:100%">Use this color</button></div>`;
 $('#cp').showModal();
 $('#cp').scrollTop=0;
 cpShow();
 nav()
}
function cpShow(skip){
 const v=CPK.v,c=fromHsv(v);
 CPK.c=c;
 const x=$('#cpn').getContext('2d');
 x.fillStyle=c;
 x.fillRect(0,0,120,120);
 x.fillStyle=wool(c);
 x.fillRect(120,0,120,120);
 $('#cph').textContent=c;
 if(skip!='x'){$('#cpx').value=c}
 document.querySelectorAll('#cp input[type=range]').forEach(e=>{
  const i=+e.dataset.i,k=e.previousElementSibling,y=k.getContext('2d');
  if(skip!=i)e.value=v[i];
  for(let n=0;n<60;n++){const w=[...v];w[i]=n/59*+e.max;if(!i){w[1]=Math.max(55,w[1]);w[2]=Math.max(80,w[2])}y.fillStyle=fromHsv(w);y.fillRect(n*3,0,3,8)}
 });
 const near=[[0,0,14],[0,0,-14],[0,-18,4],[0,14,-4],[14,0,0],[-14,0,0]].map(d=>fromHsv([(v[0]+d[0]+360)%360,Math.max(0,Math.min(100,v[1]+d[1])),Math.max(8,Math.min(100,v[2]+d[2]))]));
 const o=$('#cp .cpo');
 if(skip==null||!o.childElementCount||typeof skip!='number'){
  o.innerHTML=`<p class="pl">Similar colors</p><div class="pick">${[...new Set(near)].map(q=>`<button type="button" class="sw" data-c="near" data-v="${q}" aria-label="${q}">${colDot(q)}</button>`).join('')}</div>`;
  paint(o)
 }
}
async function cpPhoto(f){
 if(!f)return;
 const u=URL.createObjectURL(f),i=new Image();
 i.src=u;
 try{await i.decode()}catch(e){URL.revokeObjectURL(u);return toast('Can\'t open this photo')}
 URL.revokeObjectURL(u);
 if(!CPK)return;
 const k=Math.min(1,1100/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');
 c.width=Math.round(i.naturalWidth*k);
 c.height=Math.round(i.naturalHeight*k);
 c.getContext('2d',{willReadFrequently:true}).drawImage(i,0,0,c.width,c.height);
 CPK.im=c;
 const q=$('#cpc');
 q.width=c.width;
 q.height=c.height;
 $('#cp .cpi').hidden=false;
 $('#cpi').textContent='Touch a spot in the photo where the yarn looks bright. Drag and it\'ll follow.';
 cpPick(c.width/2,c.height/2)
}
// 손끝 언저리의 가운뎃값: 코 사이 그늘이나 반짝임에 끌려가지 않는다
function cpPick(x,y){
 const c=CPK.im,
 r=Math.max(4,Math.round(Math.max(c.width,c.height)*.013)),
 X=Math.max(0,Math.min(c.width-1,x)),
 Y=Math.max(0,Math.min(c.height-1,y)),
 x0=Math.max(0,Math.round(X-r)),
 y0=Math.max(0,Math.round(Y-r)),
 d=c.getContext('2d').getImageData(x0,y0,Math.min(2*r+1,c.width-x0),Math.min(2*r+1,c.height-y0)).data,
 P=[];
 for(let i=0;i<d.length;i+=4)P.push([d[i],d[i+1],d[i+2],d[i]*.3+d[i+1]*.59+d[i+2]*.11]);
 P.sort((a,b)=>a[3]-b[3]);
 const m=P.slice(Math.floor(P.length*.4),Math.ceil(P.length*.8)),
 h='#'+[0,1,2].map(i=>Math.round(m.reduce((t,q)=>t+q[i],0)/m.length).toString(16).padStart(2,'0')).join('');
 CPK.v=toHsv(h);
 cpShow();
 const g=$('#cpc').getContext('2d'),R=c.width/$('#cpc').clientWidth*30||60,oy=Y-R*1.9<R?Y+R*1.9:Y-R*1.9;
 g.drawImage(c,0,0);
 g.lineWidth=R*.1;
 g.strokeStyle='#fff';
 g.beginPath();
 g.arc(X,Y,r+R*.12,0,7);
 g.stroke();
 g.strokeStyle='#3A2430';
 g.lineWidth=R*.05;
 g.beginPath();
 g.arc(X,Y,r+R*.2,0,7);
 g.stroke();
 g.fillStyle=CPK.c;
 g.beginPath();
 g.arc(X,oy,R,0,7);
 g.fill();
 g.lineWidth=R*.14;
 g.strokeStyle='#fff';
 g.stroke()
}
{
 const d=document.querySelector('#cp'),
 at=e=>{const q=$('#cpc'),b=q.getBoundingClientRect();cpPick((e.clientX-b.left)/b.width*q.width,(e.clientY-b.top)/b.height*q.height)};
 document.addEventListener('click',e=>{const b=e.target.closest('.cpb');if(b){e.preventDefault();cpOpen(b)}});
 d.addEventListener('click',async e=>{
  if(e.target==d)return d.close();
  const b=e.target.closest('[data-c]');
  if(!b||!CPK)return;
  const a=b.dataset.c;
  if(a=='x')d.close();
  else if(a=='cam')cpPhoto((await ask('image/*',false,true))[0]);
  else if(a=='alb')cpPhoto((await ask('image/*'))[0]);
  else if(a=='near'){CPK.v=toHsv(b.dataset.v);cpShow()}else if(a=='ok'){
   const{inp,btn,mx,c}=CPK;
   d.close();
   inp.value=c;
   if(!mx){const i=btn.querySelector('i');i.innerHTML=colDot(c);paint(i)}
   inp.dispatchEvent(new Event('input',{bubbles:true}));
   inp.dispatchEvent(new Event('change',{bubbles:true}))
  }
 });
 d.addEventListener('input',e=>{
  const t=e.target;
  if(!CPK)return;
  if(t.type=='range'){CPK.v[+t.dataset.i]=+t.value;cpShow(+t.dataset.i)}else if(t.id=='cpx'){let h=t.value.trim();if(h[0]!='#')h='#'+h;if(/^#[0-9a-f]{6}$/i.test(h)){CPK.v=toHsv(h);cpShow('x')}}
  e.stopPropagation()
 });
 d.addEventListener('change',e=>{if(e.target.type=='range')cpShow();e.stopPropagation()});
 d.addEventListener('pointerdown',e=>{if(e.target.id=='cpc'){e.target.setPointerCapture(e.pointerId);CPK.dn=1;at(e)}});
 d.addEventListener('pointermove',e=>{if(CPK?.dn&&e.target.id=='cpc')at(e)});
 for(const n of['pointerup','pointercancel'])d.addEventListener(n,()=>{if(CPK)CPK.dn=0});
 d.addEventListener('close',()=>{CPK=null;d.innerHTML='';nav()})
}
/* ---------- 목표만 빠르게 정하기 ---------- */
function goalSheet(){
 const p=cur();
 if(!p)return;
 const cm=U(p)=='cm',b=cm?[20,30,50,100]:[20,50,100,200];
 sheet(`<h2>How far will you knit?</h2><p class="muted sbt">Set a goal to see how far you've come. You can change it anytime.</p><form data-f="gl">${step('goal',p.goal||'',cm?5:10)}<div class="pick add">${b.map(n=>`<button type="button" data-a="glSet" data-id="${Math.ceil(p.rows+n)}">+${n}${(n)==1&&U(p)!='cm'?' row':U(p)}</button>`).join('')}</div><button class="btn main wd">Set this goal</button>${p.goal?'<button type="button" class="btn wd" style="margin-top:8px" data-a="glNo">Knit without a goal</button>':''}</form>`)
}
const goalTo=v=>{
 const p=cur();
 p.goal=Math.max(0,Math.min(99999,+v||0));
 save();
 close();
 render();
 if(p.goal){hap('ok');toast(p.rows<p.goal?`${Math.round((p.goal-p.rows)*10)/10}${(Math.round((p.goal-p.rows)*10)/10)==1&&U(p)!='cm'?' row':U(p)} to go. Take it slow`:'You\'ve already reached your goal')}
};
document.addEventListener('submit',e=>{if(e.target.dataset?.f=='gl'){e.preventDefault();goalTo(e.target.goal.value)}},true);
Object.assign(WA,{goalS(){goalSheet()},glSet(v){$('#sheet [name=goal]').value=v;hap('tick')},glNo(){goalTo(0)}});

// 들어 올려 보기: e 얼마나 들었나, s 작품이 늦게 따라와 흔들리는 정도(점점 잦아든다)
const UP0={e:0,s:0,u:0};
function kUp(t,on){
 if(!t||NAP.n)return UP0;
 const a=kNow(t,on);
 if(a.k!='up')return UP0;
 const u=a.u;
 return{e:kEz(u/.2)*kEz((1-u)/.18),s:Math.sin(u*Math.PI*5)*(1-u)*kEz(u/.08)*1.1,u}
}
