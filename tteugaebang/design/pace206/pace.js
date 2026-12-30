/* ---------- 페이스 모양 ----------
   04-timer.js 의 pcT, pcM, pcAvg, pcNow, pcCmp 를 그대로 쓴다. pcRow 는 아래 것으로 바꿔 넣는다 */
// 지금 이 작품의 페이스를 재고 있고, 보이는 숫자가 지금 것인지
const pcOn=p=>{const t=S.timer;return!!(t&&t.pid==p.id&&t.r0!=null&&p.rows-t.r0>=1&&Date.now()-t.start>=6e4)},
// 실뭉치 시계: 꼭지 달린 실뭉치에 바늘이 돈다
pcIc=()=>`<svg class="pci" viewBox="0 0 32 32" aria-hidden="true"><path d="M13 3.500h6M16 4v4M25 8l2-2" fill="none" stroke="#6B3346" stroke-width="2.600" stroke-linecap="round"/><circle cx="16" cy="18.500" r="11" fill="#EE93A6" stroke="#6B3346" stroke-width="2.200"/><path d="M7 14.500Q14 8.500 24.500 13M5.800 20Q9 16.500 13 15.500M9 26Q9.500 22.500 12 21M15 28.500Q17 24.500 26 21" fill="none" stroke="#C4607A" stroke-width="1.700" stroke-linecap="round"/><circle cx="16" cy="18.500" r="6.800" fill="#FFF9EF"/><g class="pch"><path d="M16 18.500V13.800" stroke="#6B3346" stroke-width="2.400" stroke-linecap="round"/></g><circle cx="16" cy="18.500" r="1.500" fill="#6B3346"/></svg>`,
/* 뜨기 화면: 카드 맨 아래 단(밑단)처럼 붙는 줄. 없으면 빈 글. 누르면 작품 자세히로 간다 */
pcBar=p=>{
 const v=pcNow(p),on=pcOn(p);
 return v?`<button type="button" class="pcv${on?' on':''}" data-a="openP" data-id="${p.id}">${pcIc()}<span class="pcn">페이스</span><b>${pcM(v)}</b><small>/${U(p)}</small><em>${on?'재는 중':'지난 기록'}</em></button>`:''
},
// 재는 동안 숫자만 바꾼다. 버튼을 통째로 다시 만들지 않아 바늘이 안 튄다
pcTick=()=>{
 const p=cur(),e=document.querySelector('.now .pcv');
 if(!p||!e||!S.timer)return;
 const b=e.querySelector('b'),v=pcM(pcNow(p)),on=pcOn(p);
 if(b.textContent!=v)b.textContent=v;
 if(e.classList.contains('on')!=on){e.classList.toggle('on',on);e.querySelector('em').textContent=on?'재는 중':'지난 기록'}
},
// 카드 위쪽: 대바늘에 걸린 코와 그 아래로 뜬 두 단. y 는 실 색
pcNd=y=>{
 const O='#6B3346',v=u=>`M7 ${u+11}C2 ${u+8} 1 ${u+3} 2 ${u-1}C5 ${u} 7 ${u+4} 7 ${u+11}C7 ${u+4} 9 ${u} 12 ${u-1}C13 ${u+3} 12 ${u+8} 7 ${u+11}Z`,
 f=`M3.500 24C1.500 14 3 5 7 5`,g=f+`S12.500 14 10.500 24`,l=(d,w,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`,
 pt=(i,h,q)=>`<pattern id="${i}" width="14" height="${h}" patternUnits="userSpaceOnUse">${q}</pattern>`,
 dk=mix(y,'#4B1F33',.42);
 return`<svg class="pcw" aria-hidden="true"><defs>${pt('pcwp',50,l(g,5.6,O)+l(g,3.2,y)+`<rect y="22" width="14" height="28" fill="${dk}"/><path d="${v(24)}${v(36)}" fill="${y}"/>`)}${pt('pcwq',50,l(f,5.6,O)+l(f,3.2,y))}</defs><rect width="100%" height="50" fill="url(#pcwp)"/><rect class="pcw1" x="-12" y="11" height="7" rx="3.500" fill="#E6BE8E" stroke="#6B4636" stroke-width="2"/><rect width="100%" height="21" fill="url(#pcwq)"/><circle cx="-13" cy="14.500" r="5.500" fill="#F2C25B" stroke="#6B4636" stroke-width="2"/></svg>`
},
/* 쉴 때 카드. s 뜬 초, d 뜬 단, v 페이스(pcAdd 가 돌려준 값) */
pcEnd=(p,s,d,v)=>{
 const c=pcCmp(p);
 return`<div class="pcz" role="status">${pcNd(pcol(p))}<button type="button" class="pcx" data-a="pcX" aria-label="닫기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button><p class="pch1">잘 떴어요, 푹 쉬어요</p><dl><div class="m"><dt>페이스</dt><dd>${pcM(v)}<small>/${U(p)}</small></dd></div><div><dt>뜬 시간</dt><dd>${hm(s)}</dd></div><div><dt>뜬 만큼</dt><dd>${r1(d)}${U(p)}</dd></div></dl>${c?`<p class="pcup">${c}</p>`:''}</div>`
},
/* 작품 자세히: 지난 열 번을 실 한 가닥으로 잇는다. 위로 갈수록 빠르다 */
pcRow=p=>{
 const l=(p.pc||[]).slice(-10),n=l.length;
 if(!n||U(p)=='cm')return'';
 const v=l.at(-1)[1],a=pcAvg(p),c=pcCmp(p),W=300,H=92,q=l.map(x=>x[1]),mn=Math.min(...q,a),mx=Math.max(...q,a),r=Math.max(mx-mn,a*.25,4),m0=(mn+mx)/2,
 Y=s=>+(H/2+(s-m0)/r*56).toFixed(1),X=i=>+(n>1?16+i*(W-36)/(n-1):W/2).toFixed(1),
 day=t=>{const d=new Date(t);return dk(t)==dk()?'오늘':`${d.getMonth()+1}.${d.getDate()}`},
 L=l.map((x,i)=>[X(i),Y(x[1])]),
 path=L.map(([x,y],i)=>{if(!i)return`M${x} ${y}`;const[a0,b0]=L[i-1],h=(x-a0)*.42;return`C${(a0+h).toFixed(1)} ${b0} ${(x-h).toFixed(1)} ${y} ${x} ${y}`}).join(''),
 [ex,ey]=L[n-1];
 return`<div class="sec">페이스</div><div class="pcg"><div class="pcgt"><span class="pcgv">${pcM(v)}<small>/${U(p)}</small></span>${n>1?`<span class="pcga"><small>지난 ${Math.min(5,n)}번 평균</small>${pcM(a)}</span>`:''}</div>${n>1?`<svg class="pcgs" viewBox="0 0 ${W} ${H}" role="img" aria-label="지난 ${n}번 페이스: ${q.map(pcM).join(', ')}"><path class="av" d="M4 ${Y(a)}H${W-4}"/><path class="y1" d="${path}"/><path class="y2" d="${path}"/>${L.slice(0,-1).map(([x,y])=>`<circle class="dt" cx="${x}" cy="${y}" r="4.200"/>`).join('')}<g transform="translate(${ex} ${ey})"><circle r="10" fill="#EE93A6" stroke="#6B3346" stroke-width="2.200"/><path d="M-7-3Q0-9 7.500-4M-8.500 2Q0-4 9 1M-4 8Q-2 3 6 4" fill="none" stroke="#B4506B" stroke-width="1.700" stroke-linecap="round"/></g></svg><div class="pcgx"><span>${day(l[0][0])}</span><span>위로 갈수록 빨라요</span><span>${day(l.at(-1)[0])}</span></div>`:'<p class="pcg1">시간을 재며 뜰 때마다 실이 한 칸씩 이어져요</p>'}${c?`<p class="pcup">${c}</p>`:''}</div>`
};
