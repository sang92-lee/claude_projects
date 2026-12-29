'use strict';
/* ---------- 작품 종류와, 단수만큼 완성되는 그림 ---------- */
const WORKS={
 scarf:['목도리',[150,200,300],-12,/목도|머플러|워머|스카프|scarf|cowl|マフラー|スヌード|ストール/i],
 hat:['모자',[40,50,60],4,/모자|비니|햇|캡|\bhat\b|beanie|\bcap\b|帽子|ビーニー/i],
 mitten:['장갑',[40,60,80],10,/장갑|mitten|glove|手袋|ミトン/i],
 sock:['양말',[60,80,100],-14,/양말|덧신|sock|slipper|靴下|ソックス/i],
 sweater:['스웨터',[120,160,200],10,/스웨터|니트|가디건|카디건|풀오버|sweater|cardigan|pullover|jumper|セーター|カーディガン/i],
 vest:['조끼',[100,130,160],20,/조끼|베스트|vest|ベスト/i],
 bag:['가방',[40,60,80],20,/가방|백|파우치|\bbag\b|pouch|tote|バッグ|ポーチ/i],
 blanket:['담요',[100,150,200],0,/담요|블랭킷|이불|blanket|throw|afghan|ブランケット|毛布/i],
 shawl:['숄',[80,120,160],-14,/숄|shawl|ショール/i],
 toy:['인형',[30,50,80],-14,/인형|키링|\btoy\b|doll|amigurumi|plush|人形|あみぐるみ/i],
 coaster:['코스터',[5,8,12],0,/코스터|받침|수세미|coaster|コースター|たわし/i],
 etc:['그 밖에',[50,100,200],-6,/$^/]
};
// 서버와 주고받는 단위는 '단'과 'cm' 둘뿐. 보여줄 때만 말을 바꾼다
const unT=u=>u=='cm'?'cm':'단';
const un1=(n,u)=>LANG=='en'&&n==1&&u!='cm'?' row':u;
const U=p=>p?.unit=='cm'?'cm':'단',CMG={scarf:[150,180,200],shawl:[60,80,100],blanket:[80,100,120],sweater:[50,55,60],vest:[45,50,55]};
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
const wkCv=(p,cls='',nd=1)=>`<canvas class="wk ${cls}" data-p="${p.id}" data-nd="${nd}" role="img" aria-label="${esc(p.name)} 완성 그림, ${Math.round(prog(p)*100)}%"></canvas>`;
