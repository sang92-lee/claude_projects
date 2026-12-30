/* ---------- 칭호 딱지 ----------
   옷 안쪽에 다는 천 라벨 모양. 지도에서는 이름표 바로 아래에 매달린다. t는 천 색: 0 크림, 1 분홍(천 단), 2 노랑(만 단). 순위가 아니라 실 색이 다른 것뿐이다
   n 이름과 h 얻는 법은 예시 글이니 정한 글로 바꿔 쓰면 된다 */
const TTL={
 new:{n:'뜨린이',h:'뜨숲에 이사 오면 받아요'},
 first:{n:'첫 코 뗀 사람',h:'첫 단을 적으면 받아요'},
 steady:{n:'꾸준 뜨개인',h:'뜬 날이 모두 30일이 되면 받아요'},
 r100:{n:'백 단 뜨개인',h:'모두 100단을 뜨면 받아요'},
 r1000:{n:'천 단 장인',h:'모두 1,000단을 뜨면 받아요',t:1},
 r10000:{n:'만 단 전설',h:'모두 10,000단을 뜨면 받아요',t:2},
 owl:{n:'밤뜨개 올빼미',h:'밤 11시 넘어 뜬 날이 열 번이면 받아요'},
 dawn:{n:'새벽 뜨개인',h:'아침 7시 전에 뜬 날이 열 번이면 받아요'},
 done:{n:'완성의 맛',h:'작품을 하나 완성하면 받아요'},
 octo:{n:'문어발 뜨개인',h:'작품 다섯 개를 같이 뜨면 받아요'},
 yarn:{n:'실 부자',h:'실을 스무 개 적어 두면 받아요'},
 coco:{n:'코코 단짝',h:'코코 주민과 열 날 같이 뜨면 받아요'},
 pace:{n:'페이스 메이커',h:'페이스를 열 번 재면 받아요'},
 frog:{n:'푸르시오 경험자',h:'뜬 단을 풀어 본 적이 있으면 받아요'},
 pal:{n:'함뜨 친구',h:'함뜨 방에 들어가면 받아요'}
},
TTLC=[['#FFF4E0','#B98F6B','#D9788C'],['#FBD9DF','#B4667A','#FFFAF0'],['#FBE09A','#A87B2C','#FFFAF0']],
// 고르는 창과 알림에 쓰는 작은 그림. viewBox 0 0 32 32
ttlIc=k=>{
 const O='#6B4636',s=(d,w=2)=>`<path d="${d}" fill="none" stroke="${O}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,f=(d,c)=>`<path d="${d}" fill="${c}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`,
 b=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${O}" stroke-width="2"/>`+s(`M${x-r*.8} ${y-r*.15}Q${x} ${y-r*.75} ${x+r*.8} ${y-r*.3}M${x-r*.5} ${y+r*.7}Q${x-r*.2} ${y} ${x+r*.75} ${y+r*.2}`,1.6),
 e=(a,y,c)=>`<circle cx="${a}" cy="${y}" r="1.5" fill="${O}"/><circle cx="${c}" cy="${y}" r="1.5" fill="${O}"/>`,
 v=(y,c)=>[8,16,24].map(x=>f(`M${x} ${y+6}L${x-4} ${y}L${x-4} ${y-4}L${x} ${y+1}L${x+4} ${y-4}L${x+4} ${y}Z`,c)).join('');
 return`<svg viewBox="0 0 32 32" aria-hidden="true">${({
  new:()=>s('M16 27V15')+f('M16 16Q6 17 5 8Q15 6 16 16Z','#A9CF8B')+f('M16 14Q17 5 27 6Q26 16 16 14Z','#C5E0A8')+s('M9 27H23'),
  first:()=>s('M4 22L28 13',5)+'<path d="M4 22L28 13" stroke="#E6BE8E" stroke-width="2" stroke-linecap="round"/>'+'<path d="M12 27C10 12 13 7 17 8C21 9 20 18 18 26" fill="none" stroke="#6B4636" stroke-width="6" stroke-linecap="round"/><path d="M12 27C10 12 13 7 17 8C21 9 20 18 18 26" fill="none" stroke="#EE93A6" stroke-width="3" stroke-linecap="round"/>',
  steady:()=>f('M6 8H26V27H6Z','#FFFDF6')+f('M6 8H26V13H6Z','#EE93A6')+s('M11 5V10M21 5V10')+s('M11 20L15 23.500L21 17',2.4),
  r100:()=>v(12,'#EE93A6')+v(21,'#FBD0D8'),
  r1000:()=>v(8,'#EE93A6')+v(16,'#FFF1DC')+v(24,'#EE93A6'),
  r10000:()=>f('M6 7H21Q26 7 26 12V26H11Q6 26 6 21Z','#F2C25B')+f('M21 7Q17 8 17 12H26Q26 7 21 7Z','#FBE3A6')+s('M10 17H22M10 21.500H22'),
  owl:()=>f('M7 6L12 9H20L25 6V18Q25 27 16 27T7 18Z','#C4A8DA')+'<circle cx="12" cy="15" r="4" fill="#FFFDF6" stroke="#6B4636" stroke-width="1.8"/><circle cx="20" cy="15" r="4" fill="#FFFDF6" stroke="#6B4636" stroke-width="1.8"/>'+e(12.5,15,19.5)+f('M14.500 19H17.500L16 21.500Z','#F2C25B'),
  dawn:()=>f('M8 21A8 8 0 0 1 24 21Z','#F9C46B')+s('M4 21H28M9 25.500H23M16 6V9M6 11L8 13M26 11L24 13'),
  done:()=>f('M11 6L4 10L7 16L10 14.500V26H22V14.500L25 16L28 10L21 6Q16 10 11 6Z','#EE93A6')+s('M12.500 19L15 21.500L19.500 16.500',2.2),
  octo:()=>f('M8 14Q8 5 16 5T24 14V19Q28 20 27 25Q24 27 22 22Q21 28 18 27Q16 26 16 23Q16 26 14 27Q11 28 10 22Q8 27 5 25Q4 20 8 19Z','#F4A08C')+e(13,14,19)+s('M14.500 17Q16 18.500 17.500 17',1.6),
  yarn:()=>b(16,11,6.500,'#EE93A6')+b(9.500,21,6.500,'#F2C25B')+b(22.500,21,6.500,'#9CC4DE'),
  coco:()=>s('M16 9Q11 3 17 3.500Q21 5 17 8',1.8)+'<circle cx="16" cy="18" r="9.500" fill="#F5CB6B" stroke="#6B4636" stroke-width="2"/>'+e(12.5,17.5,19.5)+s('M14 21Q16 23 18 21',1.6),
  help:()=>f('M4 20H9L14 17.500Q18 18 17 21H22L27 18Q29.500 19 27 22L20 27H9H4Z','#FCDCC4')+f('M16 13C8 8 12 2.500 16 6.500C20 2.500 24 8 16 13Z','#EE93A6'),
  pace:()=>s('M16 4V8M13 4H19')+'<circle cx="16" cy="18" r="9.500" fill="#D3E7F2" stroke="#6B4636" stroke-width="2"/>'+s('M16 18V12.500M16 18L20 20',2.2),
  frog:()=>f('M5 7H20V15H5Z','#EE93A6')+s('M8 11H17',1.6)+'<path d="M20 15Q9 16 11 20T22 20T24 25T8 26" fill="none" stroke="#6B4636" stroke-width="5" stroke-linecap="round"/><path d="M20 15Q9 16 11 20T22 20T24 25T8 26" fill="none" stroke="#EE93A6" stroke-width="2.200" stroke-linecap="round"/>',
  pal:()=>b(10,18,7,'#EE93A6')+b(22,18,7,'#9CC4DE')+s('M10 11Q10 5 16 7Q22 5 22 11',1.8)
 })[k]()}</svg>`},
// 창과 방에서 쓰는 딱지
ttlTag=k=>TTL[k]?`<span class="ttl t${TTL[k].t||0}">${TTL[k].n}</span>`:'';

/* 지도: X와 y는 이름표(pill)에 준 값 그대로, z는 이름표 크기. 배율 k는 pill과 같다 */
const TTLF='"Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif',TTLW=new Map(),
ttlW=(x,k,t)=>{const q=t+k;if(!TTLW.has(q)){x.font=`600 ${10.6*k}px ${TTLF}`;TTLW.set(q,x.measureText(t).width/k+16);if(TTLW.size>99)TTLW.delete(TTLW.keys().next().value)}return TTLW.get(q)};
function ttlDraw(x,k,key,X,y,z=12.5){
 const q=TTL[key];
 if(!q)return;
 const[bg,ed,st]=TTLC[q.t||0],w=ttlW(x,k,q.n),h=15.5,L=X-w/2,U=y+z*.8+1.5;
 x.fillStyle=bg;
 x.strokeStyle=ed;
 x.lineWidth=k;
 x.beginPath();
 x.roundRect(L*k,U*k,w*k,h*k,3*k);
 x.fill();
 x.stroke();
 // 양 끝을 꿰맨 실
 x.strokeStyle=st;
 x.lineWidth=1.5*k;
 x.lineCap='round';
 x.beginPath();
 for(const a of[L+3.6,L+w-3.6])for(const b of[4,8.6]){x.moveTo(a*k,(U+b)*k);x.lineTo(a*k,(U+b+2.6)*k)}
 x.stroke();
 x.font=`600 ${10.6*k}px ${TTLF}`;
 x.fillStyle='#4B3345';
 x.textAlign='center';
 x.textBaseline='middle';
 x.fillText(q.n,X*k,(U+h/2+.6)*k)
}
/* 여럿 모였을 때: 내 것은 늘, 다른 사람은 가까운 넷까지만. 이름표, 다른 사람 몸, 먼저 놓인 딱지와 겹치면 그 사람 것은 쉬어 간다
   P=[{k:칭호,X,y,me:1}] (칭호가 없는 사람도 k 없이 넣으면 얼굴을 안 가린다), lab은 이름표 목록 그대로 */
function ttlAll(x,k,P,lab){
 const me=P.find(p=>p.me),d=p=>me?Math.hypot(p.X-me.X,p.y-me.y):0,
 B=lab.map(([t,X,y,z=15])=>{x.font=`700 ${z*.86*k}px ${TTLF}`;const w=x.measureText(t).width/k+18;return[X-w/2,y-z*.8,X+w/2,y+z*.8,X,y]});
 for(const p of P)B.push([p.X-18,p.y-68,p.X+18,p.y-20,p.X,p.y]);
 let n=0;
 for(const p of P.filter(p=>TTL[p.k]).sort((a,b)=>(b.me||0)-(a.me||0)||d(a)-d(b))){
  if(!p.me&&(n>3||d(p)>190))break;
  const w=ttlW(x,k,TTL[p.k].n),U=p.y+(p.z||12.5)*.8+1.5,b=[p.X-w/2,U,p.X+w/2,U+15.5];
  if(!p.me){if(B.some(q=>!(q[4]==p.X&&q[5]==p.y)&&b[0]<q[2]+2&&b[2]>q[0]-2&&b[1]<q[3]&&b[3]>q[1]))continue;n++}
  B.push([...b]);
  ttlDraw(x,k,p.k,p.X,p.y,p.z)
 }
}

/* 고르는 창: me 이름, on 지금 건 칭호(없으면 ''), got 얻은 칭호들. 누르면 data-a="ttlSet" data-id=칭호 (안 걸기는 빈 값) */
const ttlPick=(me,on,got)=>{
 const ok='<svg class="ttlk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
 row=(k,g)=>g?`<button type="button" class="ttlr" data-a="ttlSet" data-id="${k}" aria-pressed="${k==on}"><i>${ttlIc(k)}</i><span><b>${TTL[k].n}</b></span>${ok}</button>`:`<div class="ttlr no"><i>${ttlIc(k)}</i><span><b>${TTL[k].n}</b><small>${TTL[k].h}</small></span></div>`,
 K=Object.keys(TTL),G=K.filter(k=>got.includes(k)),N=K.filter(k=>!got.includes(k));
 return`<h2>칭호</h2><div class="ttlv"><span class="ttlm">${me}</span>${ttlTag(on)}</div><h3>걸 수 있는 칭호</h3><div class="grp ttlg"><button type="button" class="ttlr" data-a="ttlSet" data-id="" aria-pressed="${!on}"><i class="ttl0"></i><span><b>안 걸기</b></span>${ok}</button>${G.map(k=>row(k,1)).join('')}</div>${N.length?`<h3>뜨다 보면 생겨요</h3><div class="grp ttlg">${N.map(k=>row(k,0)).join('')}</div>`:''}`
},
// 새 칭호 알림. body 끝에 넣고 5초쯤 뒤 .bye 를 붙였다가 지운다
ttlNew=k=>`<div class="ttln" role="status"><i>${ttlIc(k)}</i><span><small>새 칭호를 받았어요</small><b>${TTL[k].n}</b></span><button type="button" class="btn" data-a="ttlSet" data-id="${k}">걸기</button></div>`;

/* ---------- 칭호 얻기: 뜨다 보면 저절로 생기고, 한 번 얻으면 안 사라진다. 벌도 순위도 없다 ---------- */
const ttlS=()=>S.tt||={got:{},on:'',owl:[],dawn:[]},
ttlRows=()=>Math.max(Object.values(S.days||{}).reduce((a,d)=>a+(d.rows||0),0),S.projects.reduce((a,p)=>a+(U(p)=='cm'?0:p.rows||0),0)),
TTLOK={
 new:()=>!!S.town,
 first:()=>ttlRows()>0,
 steady:()=>Object.values(S.days||{}).filter(d=>d.rows>0).length>=30,
 r100:()=>ttlRows()>=100,
 r1000:()=>ttlRows()>=1000,
 r10000:()=>ttlRows()>=10000,
 owl:()=>ttlS().owl.length>=10,
 dawn:()=>ttlS().dawn.length>=10,
 done:()=>S.projects.some(p=>p.status=='done'),
 octo:()=>S.projects.filter(p=>p.status=='ing').length>=5,
 yarn:()=>(S.yarns||[]).length>=20,
 coco:()=>(S.fm?.n||0)>=10,
 pace:()=>S.projects.reduce((a,p)=>a+(p.pc?.length||0),0)>=10,
 frog:()=>!!ttlS().frog,
 pal:()=>Object.keys(S.hm||{}).length>0
},
ttlGot=()=>Object.keys(TTL).filter(k=>ttlS().got[k]);
let ttlNt=0;
function ttlBye(){clearTimeout(ttlNt);const e=document.querySelector('.ttln');if(!e)return;e.classList.add('bye');setTimeout(()=>e.remove(),200)}
// 단을 더하거나 뺄 때 부른다: 밤·새벽에 뜬 날과 풀어 본 일을 적는다
function ttlMark(d){
 const o=ttlS(),h=new Date().getHours(),k=dk();
 if(d<0)o.frog=1;
 else if(d>0){const l=h>=23||h<4?o.owl:h<7?o.dawn:null;if(l&&!l.includes(k)&&l.length<10)l.push(k)}
 clearTimeout(ttlMark.t);ttlMark.t=setTimeout(ttlCheck,1500)
}
function ttlCheck(){
 const o=ttlS(),nw=[];
 for(const k in TTL)if(!o.got[k]&&TTLOK[k]()){o.got[k]=Date.now();nw.push(k)}
 if(!nw.length)return;
 const top=nw.at(-1);
 // 아직 아무것도 골라 본 적이 없으면 처음 얻은 칭호를 걸어 둔다
 if(!o.set&&!o.on){o.on=nw[0];if(typeof twSoon=='function')twSoon()}
 save();
 if(!S.town||document.querySelector('#sheet[open]'))return;
 ttlBye();document.querySelector('.ttln')?.remove();
 document.body.insertAdjacentHTML('beforeend',ttlNew(top));
 const e=document.querySelector('.ttln');
 try{e.popover='manual';e.showPopover()}catch(x){}
 ttlNt=setTimeout(ttlBye,6000)
}
Object.assign(WA,{
 ttlOpen(){ttlCheck();smk('ttl',WA.ttlOpen);sheet(ttlPick(esc(S.town?.n||S.me.name||'나'),ttlS().on,ttlGot()))},
 ttlSet(id){const o=ttlS();if(id&&!o.got[id])return;o.on=id||'';o.set=1;save();ttlBye();if(typeof twSoon=='function')twSoon();WA.ttlOpen();toast(id?'칭호를 걸었어요':'칭호를 내렸어요')}
});
