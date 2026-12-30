/* 고르는 창: me 이름, on 지금 건 칭호(없으면 ''), got 얻은 칭호들, G 묶음 [[제목,[칭호 키…]],…]
   ttlPick 을 이것으로 바꾼다. 걸 수 있는 것은 맨 위에 모으고, 못 얻은 것은 묶음마다 접어 둔다. 묶음에 빠진 키는 "그 밖에"로 간다 */
const TTLG=[
 ['단수',['first','r100','r500','r1000','r5000','r10000','day1','day100','frog','frog10']],
 ['뜬 날과 시간',['steady','d7','d100','d365','long1','long3','owl','dawn']],
 ['바늘과 작품',['hook','ndl','both','done','done10','goal','octo','rest3','kinds','parts','yarn','yarn50']],
 ['페이스와 수업',['pace','pace30','fast','zap','turtle','edu1','eduall','quiz']],
 ['마을과 친구',['new','doo','pal','pal1','pal5','coco','coco30','dex10','tree']],
 ['특별한 날',['xmas','ny','back']]
],
ttlPick=(me,on,got,G=TTLG)=>{
 const ok='<svg class="ttlk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
 row=(k,g)=>g?`<button type="button" class="ttlr" data-a="ttlSet" data-id="${k}" aria-pressed="${k==on}"><i>${ttlIc(k)}</i><span><b>${TTL[k].n}</b></span>${ok}</button>`:`<div class="ttlr no"><i>${ttlIc(k)}</i><span><b>${TTL[k].n}</b><small>${TTL[k].h}</small></span></div>`,
 K=Object.keys(TTL),has=new Set(got),all=new Set(G.flatMap(q=>q[1])),rest=K.filter(k=>!all.has(k)),
 L=(rest.length?[...G,['그 밖에',rest]]:G).map(([t,l])=>[t,l.filter(k=>TTL[k])]),
 mine=L.flatMap(q=>q[1]).filter(k=>has.has(k));
 return`<h2>칭호</h2><div class="ttlv"><span class="ttlm">${me}</span>${ttlTag(on)}</div><h3>걸 수 있는 칭호</h3><div class="grp ttlg"><button type="button" class="ttlr" data-a="ttlSet" data-id="" aria-pressed="${!on}"><i class="ttl0"></i><span><b>안 걸기</b></span>${ok}</button>${mine.map(k=>row(k,1)).join('')}</div>${mine.length<K.length?`<h3>뜨다 보면 생겨요</h3>${L.map(([t,l])=>{
  const n=l.filter(k=>!has.has(k));
  return n.length?`<details class="grp ttld"><summary><span class="ttls">${n.slice(0,3).map(k=>`<i>${ttlIc(k)}</i>`).join('')}</span><b>${t}</b><small>${n.length}개</small><svg class="ttlc" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary>${n.map(k=>row(k,0)).join('')}</details>`:''
 }).join('')}`:''}`
};
