/* ---------- 코코 정보원: 물건별 정보 모음 ----------
   자료를 받아 화면 글만 돌려준다. 서버 부르기, 저장, 전역 상태 없음. 자료 모양은 spec.md */
const NFK=['물건','뜨는 요령','파는 곳','빨래·보관'],
// 갈래마다 쓰기 창의 말: 이름 칸, 이름 예, 좋은 점 칸, 좋은 점 예, 아쉬운 점 칸, 아쉬운 점 예
NFW=[
 ['이름','예: 치아오구','좋은 점','예: 선이 안 꼬여서 편해요','아쉬운 점','예: 바늘 끝이 뾰족한 편이에요'],
 ['제목','예: 단수 안 헷갈리는 법','이렇게 해요','예: 열 단마다 마커를 하나씩 걸어요','조심할 점','예: 마커는 빼기 쉬운 것으로 걸어요'],
 ['이름','예: 간판에 적힌 이름','좋은 점','예: 실을 만져 보고 고를 수 있어요','아쉬운 점','예: 주말에는 붐벼요'],
 ['제목','예: 울 스웨터 빠는 법','이렇게 해요','예: 찬물에 담갔다가 눌러서 물을 빼요','조심할 점','예: 비틀어 짜면 늘어나요']
],
nfE=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]),
// 갈래 그림: 칭호 그림(ttlIc)과 같은 선과 색
nfIc=k=>{
 const O='#6B4636',s=(d,w=2,c=O)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,f=(d,c)=>`<path d="${d}" fill="${c}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`;
 return`<svg viewBox="0 0 32 32" aria-hidden="true">${[
  // 물건: 바늘 두 자루가 꽂힌 실뭉치
  ()=>s('M6 4L20 24M26 4L12 24',4.8)+s('M6 4L20 24M26 4L12 24',2,'#E6BE8E')+`<circle cx="6" cy="4" r="2.600" fill="#F2C25B" stroke="${O}" stroke-width="1.700"/><circle cx="26" cy="4" r="2.600" fill="#F2C25B" stroke="${O}" stroke-width="1.700"/><circle cx="16" cy="19.500" r="9.500" fill="#C4A8DA" stroke="${O}" stroke-width="2"/>`+s('M8.500 17Q15 10.500 22.500 14.500M8 22Q15 14.500 25 19M12.500 27.500Q14.500 21 24.500 23',1.7),
  // 뜨는 요령: 반짝 켜진 전구
  ()=>s('M16 1.800V3.500M4 6L5.500 7.200M28 6L26.500 7.200M2.500 15H4.300M29.500 15H27.700',2)+f('M12 23Q12 20.500 9.700 18.500A8.300 8.300 0 1 1 22.300 18.500Q20 20.500 20 23Z','#F2C25B')+f('M12 23H20V26.500Q20 29.500 16 29.500T12 26.500Z','#FFF1DC')+s('M13.500 14.500L16 17L18.500 14.500M16 17V22',1.6),
  // 파는 곳: 차양 달린 가게
  ()=>f('M6 14H26V28H6Z','#FFF1DC')+f('M6 5H26L29 13Q27 17 23.500 14.500Q20 17.500 16 14.500Q12 17.500 8.500 14.500Q5 17 3 13Z','#EE93A6')+f('M17.500 19.500H23V28H17.500Z','#E6BE8E')+`<circle cx="11.700" cy="22.500" r="3" fill="#9CC4DE" stroke="${O}" stroke-width="1.700"/>`,
  // 빨래·보관: 물 담긴 대야와 비눗방울
  ()=>`<circle cx="10" cy="7.500" r="3.700" fill="#FFFDF6" stroke="${O}" stroke-width="1.800"/><circle cx="19" cy="4.800" r="2.600" fill="#FFFDF6" stroke="${O}" stroke-width="1.700"/><circle cx="23.500" cy="10.300" r="2.300" fill="#FFFDF6" stroke="${O}" stroke-width="1.600"/>`+f('M5 16H27L24.500 28H7.500Z','#9CC4DE')+f('M3 14H29V18.500H3Z','#D3E7F2')+s('M10.500 23.500Q13.200 21.500 16 23.500T21.500 23.500',1.7)
 ][k]()}</svg>`
},
nfSq=s=>String(s||'').normalize('NFC').toLowerCase().replace(/[\s·.,_\-]/g,''),
// 같은 이름인지 볼 때: 빈칸·점·크고 작은 글자는 무시한다. 파는 곳은 어디인지까지 같아야 같은 가게
nfKey=q=>q.k+'|'+nfSq(q.nm)+(q.k==2?'|'+nfSq(q.ar):''),
/* 정보들을 물건으로 묶는다. 정보 목록 l 은 새것 먼저. 카드 순서는 새 정보가 들어온 차례(순위 아님)
   대표 한 줄은 도움이 많이 된 것, 같으면 새것 */
nfGroup=l=>{
 const M=new Map();
 for(const q of l){const i=nfKey(q);M.has(i)?M.get(i).l.push(q):M.set(i,{i,k:q.k,nm:q.nm,ar:q.ar||'',l:[q]})}
 return[...M.values()].map(g=>({...g,top:g.l.reduce((a,q)=>q.th>a.th?q:a),ph:g.l.find(q=>q.ph)}))
},
// 탭(k: '' 또는 0~3)과 찾는 말로 거른다. 이름, 동네, 좋은 점, 아쉬운 점에서 찾는다
nfFind=(G,k,s)=>{const w=nfSq(s);return G.filter(g=>(k===''||g.k==k)&&(!w||nfSq(g.nm+g.ar).includes(w)||g.l.some(q=>nfSq(q.x).includes(w)||nfSq(q.y).includes(w))))},

/* ---------- 첫 화면 ---------- */
nfCard=(g,c)=>`<button type="button" class="nfc" data-a="nfOne" data-id="${nfE(g.i)}"><span class="nfi k${g.k}">${g.ph&&c.ph?`<img src="${nfE(c.ph(g.ph))}" alt="" loading="lazy">`:nfIc(g.k)}</span><span class="nft"><b>${nfE(g.nm)}</b>${g.ar?`<small>${nfE(g.ar)}</small>`:''}<span class="nfx">${nfE(g.top.x)}</span><small>정보 ${g.l.length}개</small></span></button>`,
nfAskL=()=>`<button type="button" class="nfq" data-a="nfAsk"><span>뜨다가 막혔나요? <b>코코 교실</b>에서 그림으로 찾아봐요</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>`,
// 목록 부분만(#nfl 안). 찾기 칸에 글자를 칠 때는 이것만 다시 그린다
nfRows=(G,o,c={})=>{
 const l=nfFind(G,o.k,o.s);
 return l.length?l.map(g=>nfCard(g,c)).join('')+(o.more?'<button type="button" class="btn wd nfm" data-a="nfMore">더 보기</button>':''):nfEmpty(o,c)
},
// o={k:탭,s:찾는 말,more:더 있음}
nfList=(G,o,c={})=>`<h2>코코 정보원</h2><p class="muted nfp">해 본 사람이 알려 주는 뜨개 정보예요.</p><div class="ezt nftb" role="tablist" aria-label="갈래">${['',0,1,2,3].map(k=>`<button type="button" role="tab" data-a="nfTab" data-id="${k}" aria-selected="${k===o.k}">${k===''?'전체':NFK[k]}</button>`).join('')}</div><label class="srch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.500 15.500L21 21"/></svg><input id="nfs" type="search" enterkeyhint="search" maxlength="30" value="${nfE(o.s)}" placeholder="물건, 요령, 가게 찾기" aria-label="정보 찾기" autocomplete="off"></label><div id="nfl">${nfRows(G,o,c)}</div>${nfAskL()}<div class="nfft"><button type="button" class="btn main wd" data-a="nfNew">정보 적기</button></div>`,

/* ---------- 빈 화면 ---------- */
nfEmpty=(o,c={})=>{
 const s=String(o.s||'').trim(),
 [h,p]=s?[`'${nfE(s)}' 정보는 아직 없어요`,'이름을 짧게 줄여서 다시 찾아보세요.']:{
  '':['아직 모인 정보가 없어요','써 보니 좋았던 물건이나 알아낸 요령을 첫 정보로 적어 주세요.'],
  0:['물건 정보를 기다려요','써 보니 좋았던 바늘이나 실, 도구가 있나요?'],
  1:['뜨는 요령을 기다려요','알고 나서 뜨개가 쉬워진 방법이 있나요?'],
  2:['파는 곳을 기다려요','실이나 바늘 사러 또 가고 싶은 가게가 있나요?'],
  3:['빨래·보관 방법을 기다려요','뜬 옷을 잘 빨거나 오래 두는 방법이 있나요?']
 }[o.k];
 return`<div class="nfe"><span class="nfco">${s||o.k===''?c.coco||'':nfIc(o.k)}</span><b>${h}</b><p>${p}</p></div>`
},

/* ---------- 물건 화면: 그 물건의 정보 줄들 ---------- */
// c.rp: 내가 이미 신고한 줄 번호 Set
nfRow=(q,c={})=>`<article class="nfr" data-i="${nfE(q.i)}"><p class="nfg"><i>${NFW[q.k][2]}</i>${nfE(q.x)}</p>${q.y?`<p class="nfg no"><i>${NFW[q.k][4]}</i>${nfE(q.y)}</p>`:''}${q.ph&&c.ph?`<img class="nfph" src="${nfE(c.ph(q))}" alt="${nfE(q.nm)} 사진" loading="lazy">`:''}${q.cc?'<div class="nfw"><small>두루 알려진 이야기를 코코가 정리했어요</small></div></article>':`<div class="nfw"><b>${nfE(q.n)}</b>${q.tt&&c.tag?c.tag(q.tt):''}${c.ago?`<small>${c.ago(q.t)}</small>`:''}</div><div class="nfb">${q.my?`<span class="nfth">도움됐어요 ${q.th}</span>`:`<button type="button" class="btn" data-a="nfTh" data-id="${nfE(q.i)}" aria-pressed="${!!q.ty}">도움됐어요 ${q.th}</button>`}${q.my?`<button type="button" class="nfz" data-a="nfDel" data-id="${nfE(q.i)}">지우기</button>`:c.rp?.has(q.i)?'<button type="button" class="nfz" disabled>신고했어요</button>':`<button type="button" class="nfz" data-a="nfRep" data-id="${nfE(q.i)}">신고</button>`}</div></article>`}`,
nfItem=(g,c={})=>`<button type="button" class="lkb" data-a="nfBack">목록으로</button><div class="nfh"><span class="nfi k${g.k}">${nfIc(g.k)}</span><div><small>${NFK[g.k]}${g.ar?`, ${nfE(g.ar)}`:''}</small><h2>${nfE(g.nm)}</h2></div></div>${g.l.map(q=>nfRow(q,c)).join('')}<button type="button" class="btn wd nfm" data-a="nfNew" data-id="${nfE(g.i)}">${['이 물건 정보 더하기','이 요령에 더하기','이 가게 정보 더하기','이 방법에 더하기'][g.k]}</button>`,

/* ---------- 쓰기 창 ---------- */
// f={k,nm,ar,x,y}. 갈래를 바꾸면 #nff 안만 다시 그린다(적은 글은 f 로 넘겨 그대로 둔다)
nfField=(id,t,ph,v,m,o,rows)=>`<div class="nfd"><label class="fl" for="${id}"><span>${t}${o?' <em>없어도 돼요</em>':''}</span>${rows?`<small id="${id}c">${String(v||'').length}/${m}</small>`:''}</label>${rows?`<textarea id="${id}" class="bta" maxlength="${m}" rows="${rows}" placeholder="${ph}">${nfE(v)}</textarea>`:`<input id="${id}" class="bta" maxlength="${m}" value="${nfE(v)}" placeholder="${ph}" autocomplete="off">`}<p class="nfer" id="${id}e" role="alert" hidden></p></div>`,
nfFields=f=>{const w=NFW[f.k];return nfField('nfnm',w[0],w[1],f.nm,30)+'<div id="nfsg"></div>'+(f.k==2?nfField('nfar','어디예요','예: 서울 동대문, 온라인',f.ar,20):'')+nfField('nfx',w[2],w[3],f.x,120,0,2)+nfField('nfy',w[4],w[5],f.y,120,1,2)},
// 이름을 치는 동안 이미 있는 이름을 보여 준다(같은 물건이 둘로 갈라지지 않게). 누르면 그 이름이 들어간다
nfSug=(G,k,s)=>{const w=nfSq(s),l=w?G.filter(g=>g.k==k&&nfSq(g.nm).includes(w)&&g.nm!=s).slice(0,3):[];return l.length?`<div class="nfsg"><small>이미 있는 이름이에요</small>${l.map(g=>`<button type="button" data-a="nfPick" data-id="${nfE(g.i)}">${nfE(g.nm)}${g.ar?`<small>${nfE(g.ar)}</small>`:''}</button>`).join('')}</div>`:''},
nfWrite=(f,c={})=>`<h2>정보 적기</h2><div class="nfks" role="radiogroup" aria-label="갈래">${NFK.map((t,k)=>`<button type="button" role="radio" data-a="nfKd" data-id="${k}" aria-checked="${k==f.k}">${nfIc(k)}<span>${t}</span></button>`).join('')}</div><div id="nff">${nfFields(f)}</div><div class="fl"><span>사진 <em>없어도 돼요</em></span></div><button type="button" class="phk sm" data-a="nfPh">${c.phi||''}사진 붙이기</button><p class="nt">직접 해 본 것만 적어 주세요. 올리기 전에 코코가 살펴봐요.</p><button type="button" class="btn main wd" data-a="nfPut">올리기</button>`,
/* 올리기 전 살펴보기. 괜찮으면 null, 아니면 [칸 id, 알릴 말]
   묻는 글은 막힌 단으로 보낸다. 마지막 판단은 서버가 같은 규칙으로 다시 한다 */
nfCheck=f=>{
 const t=s=>String(s||'').trim(),q=/[?？]|(나요|인가요|한가요|은가요|을까요|할까요|될까요|알려\s*주세요|추천해?\s*주세요|도와\s*주세요|궁금해요)[\s.!~ㅠㅜ]*$/;
 if(t(f.nm).length<2)return['nfnm',f.k%2?'제목을 적어 주세요':'이름을 적어 주세요'];
 if(f.k==2&&!t(f.ar))return['nfar','어디인지 적어 주세요. 온라인이면 온라인이라고 적어요'];
 if(t(f.x).length<5)return['nfx',f.k%2?'어떻게 하는지 조금만 더 적어 주세요':'무엇이 좋았는지 조금만 더 적어 주세요'];
 for(const[i,v]of[['nfnm',f.nm],['nfx',f.x],['nfy',f.y]])if(q.test(t(v)))return[i,'묻는 글 같아요. 여기는 해 본 것을 알려 주는 곳이에요'];
 return null
},

/* ---------- 칭호 안내: 아직 중급 뜨개인이 아닐 때 ---------- */
// p={edu,eduN,day,row,next}. day 는 들른 날을 모두 합친 수. c.big: 크게 그린 증표 글(ttlHd('mid')), c.ic: 칭호 그림 함수(ttlIc)
nfGate=(p,c={})=>{
 const N=n=>Number(n).toLocaleString('en-US'),
 L=[['eduall','수업 모두 마치기',p.edu,p.eduN,(n,m)=>`지금 ${n}개, 모두 ${m}개`],['steady','들른 날 모두 15일',p.day,15,n=>`쉬었다 와도 이어서 세요. 지금 ${n}일`],['r1000','뜬 단 모두 1,000단',p.row,1000,n=>`지금 ${n}단`]].map(q=>[...q,Math.min(1,q[2]/q[3]||0)]),
 best=Math.max(...L.map(q=>q[5]));
 return`<h2>정보 적기</h2><div class="nfbg"><span class="nftg"><i>${c.big||''}</i><b>중급 뜨개인</b></span><p>이 칭호를 받으면 정보를 적을 수 있어요.</p></div><h3 class="nfg1">셋 중 하나만 채우면 돼요</h3><ul class="nfgl">${L.map(([k,t,n,m,w,r])=>`<li><span class="nfgi">${c.ic?c.ic(k):''}</span><div><p><b>${t}</b>${best>0&&r==best?'<em>가장 가까워요</em>':''}</p><i class="nfbar" aria-hidden="true">${n>0?`<i style="width:${(r*100).toFixed(1)}%"></i>`:''}</i><small>${w(N(Math.min(n,m)),N(m))}</small></div></li>`).join('')}</ul><button type="button" class="btn main wd" data-a="nfEdu">${p.edu<p.eduN&&p.next?`<small>다음 수업: ${nfE(p.next)}</small>`:''}${p.edu?'수업 이어 하기':'첫 수업 하기'}</button><button type="button" class="btn wd" data-a="nfBack">정보 보러 가기</button>`
};
// 코코가 정리한 기본 정보(서버에 없음). 사람이 적은 정보 뒤에 붙는다. 파는 곳은 사람이 가 본 곳만 받으려고 비워 둔다
const NFB=[[0,'대나무 바늘','미끄럼이 적어서 코가 잘 안 빠져요. 처음 뜰 때나 매끈한 실에 좋아요.','가는 것은 힘을 세게 주면 부러질 수 있어요.'],
[0,'금속 바늘','실이 잘 미끄러져서 빨리 뜨기 좋고, 가늘어도 튼튼해요.','매끈한 실로 뜨면 코가 빠지기 쉬워요.'],
[0,'줄바늘','둥근 모자도, 평평한 목도리도 떠요. 무거운 편물은 줄이 받쳐 줘요.','둥글게 뜰 때는 작품 둘레보다 줄이 짧아야 해요.'],
[0,'울 실','잘 늘어났다가 돌아와서 뜨기 편하고 따뜻해요.','세탁기에 돌리면 줄어들 수 있어요. 띠지의 세탁 표시를 먼저 봐요.'],
[0,'면 실','시원하고 무늬가 또렷해요. 여름옷이나 행주에 좋아요.','거의 안 늘어나서 처음에는 뻑뻑하게 느껴질 수 있어요.'],
[0,'아크릴 실','값이 싼 편이고 빨기 쉬워서 연습하기 좋아요.','오래 쓰면 보풀이 생길 수 있어요.'],
[1,'코 많이 잡을 때 안 헷갈리는 법','스무 코마다 마커를 하나씩 걸어요. 나중에 마커 사이만 세면 돼요.','첫 단을 뜰 때 마커를 하나씩 빼면서 한 번 더 세어요.'],
[1,'틀려도 조금만 푸는 법','맞게 뜬 단의 코에 다른 색 실을 죽 꿰어 둬요. 틀리면 거기까지만 풀면 돼요.','꿰어 둔 실을 같이 떠 버리지 않게 해요.'],
[1,'말린 줄바늘 펴는 법','줄 부분만 뜨거운 물에 몇 초 담갔다가, 곧게 펴서 식혀요.','오래 담그면 줄이 상해요. 나무 바늘은 젖지 않게 하고, 손을 데지 않게 조심해요.'],
[1,'크기가 딱 맞게 게이지 재는 법','10cm보다 넉넉하게 떠서, 완성품을 빨 방법 그대로 빨아 말린 다음 재요.','가장자리 코는 헐거우니 가운데를 재요.'],
[1,'작품 색이 얼룩지지 않게 하는 법','띠지의 염색 번호가 같은 실로, 쓸 만큼 한 번에 사요.','번호가 다르면 두 실을 두 단씩 번갈아 떠요.'],
[1,'처음 뜰 때 실 고르는 법','밝은색에 매끈하고 조금 굵은 실을 골라요. 코가 잘 보여요.','까만 실과 털이 긴 실은 코가 잘 안 보여요.'],
[3,'울 니트 빠는 법','찬물에 울 세제를 풀어 10분쯤 담갔다가, 꾹꾹 눌러서 물을 빼요.','비틀어 짜거나 세게 비비지 않아요. 늘어나거나 줄어들 수 있어요.'],
[3,'니트 말리는 법','마른 수건에 돌돌 말아 물기를 빼고, 모양을 잡아 눕혀서 말려요.','젖은 채로 걸면 무게 때문에 어깨가 늘어나요.'],
[3,'니트 오래 보관하는 법','깨끗이 빨아 속까지 말린 다음, 접어서 서늘하고 마른 곳에 둬요.','옷걸이에 오래 걸어 두면 늘어나요.']].map(([k,nm,x,y],i)=>({i:'c'+i,k,nm,ar:'',x,y,n:'코코',w:'',th:0,t:0,cc:1}));
