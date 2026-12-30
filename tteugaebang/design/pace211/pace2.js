/* 페이스에 바늘 종류 보이기. 04-timer.js 의 pcBar, pcEnd, pcRow 를 아래 것으로 바꾼다. 나머지 pc… 는 그대로 쓴다
   밖에서 받는 것: pcK(p) → 'c' 코바늘, 'k' 대바늘, '' 모름 / pcKA() → {c:초 또는 0, k:초 또는 0} */
const pcKn=k=>k=='c'?'코바늘':'대바늘',
// 바늘 그림과 이름. 모르면 빈 글. 그림은 바늘 창 ndIc 와 같은 선
pcKi=k=>k?`<i class="pck"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${k=='c'?'M7 21L12 8C13.400 3.400 19 4.600 17.600 9.200':'M5 20.500L16 7.500M17.200 4.600a1.500 1.500 0 1 0 .01 0'}"/></svg>${pcKn(k)}</i>`:'',
// 내 평균: 종류마다 한 칸. 지금 작품의 종류(k)를 돋보이게. 기록이 없는 종류는 빼고, 둘 다 없으면 빈 글
pcKr=k=>{
 const a=pcKA(),l=['c','k'].filter(q=>a[q]);
 return l.length?`<div class="pcka"><p>내 평균</p><div>${l.map(q=>`<span${q==k?' class="on"':''}>${pcKi(q)}<b>${pcM(a[q])}<small>${pcU()}</small></b></span>`).join('')}</div></div>`:''
},
/* 뜨기 화면: 카드 맨 아래 띠 */
pcBar=p=>{
 const v=pcNow(p),on=pcOn(p);
 return v?`<button type="button" class="pcv${on?' on':''}" data-a="openP" data-id="${p.id}">${pcIc()}<span class="pcn">페이스${pcKi(pcK(p))}</span><b>${pcM(v)}</b><small>${pcU()}</small><em>${on?'재는 중':'지난 기록'}</em></button>`:S.timer?.pid==p.id&&U(p)!='cm'?`<button type="button" class="pcv on wt" data-a="openP" data-id="${p.id}">${pcIc()}<span class="pcn">페이스${pcKi(pcK(p))}</span><em>한 단 뜨면 나와요</em></button>`:''
},
/* 쉴 때 카드. s 뜬 초, d 뜬 단, v 페이스 */
pcEnd=(p,s,d,v)=>{
 const c=pcCmp(p);
 return`<div class="pcz" role="status">${pcNd(pcol(p))}<button type="button" class="pcx" data-a="pcX" aria-label="닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button><p class="pch1">잘 떴어요, 푹 쉬어요</p><dl><div class="m"><dt>페이스${pcKi(pcK(p))}</dt><dd>${pcM(v)}<small>${pcU()}</small></dd></div><div><dt>뜬 시간</dt><dd>${hm(s)}</dd></div><div><dt>뜬 만큼</dt><dd>${r1(d)}${U(p)}</dd></div></dl>${c?`<p class="pcup">${c}</p>`:''}</div>`
},
/* 작품 자세히 */
pcRow=p=>{
 const l=(p.pc||[]).slice(-10),n=l.length;
 if(!n||U(p)=='cm')return'';
 const v=l.at(-1)[1],a=pcAvg(p),c=pcCmp(p),W=300,H=92,q=l.map(x=>x[1]),mn=Math.min(...q,a),mx=Math.max(...q,a),r=Math.max(mx-mn,a*.25,4),m0=(mn+mx)/2,
 Y=s=>+(H/2+(s-m0)/r*56).toFixed(1),X=i=>+(n>1?16+i*(W-36)/(n-1):W/2).toFixed(1),
 day=t=>{const d=new Date(t);return dk(t)==dk()?'오늘':`${d.getMonth()+1}.${d.getDate()}`},
 L=l.map((x,i)=>[X(i),Y(x[1])]),
 path=L.map(([x,y],i)=>{if(!i)return`M${x} ${y}`;const[a0,b0]=L[i-1],h=(x-a0)*.42;return`C${(a0+h).toFixed(1)} ${b0} ${(x-h).toFixed(1)} ${y} ${x} ${y}`}).join(''),
 [ex,ey]=L[n-1];
 return`<div class="sec">페이스</div><div class="pcg"><div class="pcgt"><span class="pcgv">${pcM(v)}<small>${pcU()}</small></span>${n>1?`<span class="pcga"><small>지난 ${Math.min(5,n)}번 평균</small>${pcM(a)}</span>`:''}</div>${n>1?`<svg class="pcgs" viewBox="0 0 ${W} ${H}" role="img" aria-label="지난 ${n}번 페이스: ${q.map(pcM).join(', ')}"><path class="av" d="M4 ${Y(a)}H${W-4}"/><path class="y1" d="${path}"/><path class="y2" d="${path}"/>${L.slice(0,-1).map(([x,y])=>`<circle class="dt" cx="${x}" cy="${y}" r="4.200"/>`).join('')}<g transform="translate(${ex} ${ey})"><circle r="10" fill="#EE93A6" stroke="#6B3346" stroke-width="2.200"/><path d="M-7-3Q0-9 7.500-4M-8.500 2Q0-4 9 1M-4 8Q-2 3 6 4" fill="none" stroke="#B4506B" stroke-width="1.700" stroke-linecap="round"/></g></svg><div class="pcgx"><span>${day(l[0][0])}</span><span>위로 갈수록 빨라요</span><span>${day(l.at(-1)[0])}</span></div>`:'<p class="pcg1">시간을 재며 뜰 때마다 실이 한 칸씩 이어져요</p>'}${pcKr(pcK(p))}${c?`<p class="pcup">${c}</p>`:''}</div>`
};
