/* 페이스를 볼 수 있는 곳. 04-timer.js 의 pcBar, pcRow 를 아래 것으로 바꾸고 pcFl, pcSheet 를 더한다
   누르면 A.pcS(id) → sheet(pcSheet(P(id))) */
/* 뜨기 화면: 카드 맨 아래 띠. cm 작품만 없다. 아직 기록이 없으면 연하게(nw) 재는 법을 알려 준다 */
const pcBar=p=>{
 if(U(p)=='cm')return'';
 const v=pcNow(p),on=pcOn(p),w=!v&&S.timer?.pid==p.id;
 return`<button type="button" class="pcv${on||w?' on':''}${v?'':w?' wt':' nw'}" data-a="pcS" data-id="${p.id}">${pcIc()}<span class="pcn">페이스${pcKi(pcK(p))}</span>${v?`<b>${pcM(v)}</b><small>${pcU()}</small>`:''}<em>${v?on?'재는 중':'지난 기록':w?'한 단 뜨면 나와요':'재생을 누르면 재요'}</em></button>`
},
// 흐름 한 줄: 최근 세 번을 그 앞 다섯 번까지와 견준다. 느려져도 나쁘게 말하지 않는다
pcFl=p=>{
 const l=p.pc||[],m=q=>q.reduce((a,x)=>a+x[1]*x[2],0)/q.reduce((a,x)=>a+x[2],0),c=pcCmp(p);
 if(c)return c;
 if(l.length<4)return'몇 번 더 재면 흐름이 보여요';
 const r=m(l.slice(-3))/m(l.slice(-8,-3));
 return r<=.95?'요즘 조금씩 빨라지고 있어요':r>=1.05?'요즘은 느긋하게 뜨고 있어요':'늘 비슷하게 뜨고 있어요'
},
/* 페이스 창. sheet() 에 넣을 글 */
pcSheet=p=>{
 const l=(p.pc||[]).slice(-10),n=l.length,k=pcK(p),on=pcOn(p),w=S.timer?.pid==p.id,v=pcNow(p),a=pcAvg(p),W=320,H=168,
 q=l.map(x=>x[1]),mn=Math.min(...q,a),mx=Math.max(...q,a),r=Math.max(mx-mn,a*.25,4),m0=(mn+mx)/2,
 Y=s=>+(90+(s-m0)/r*84).toFixed(1),X=i=>+(n>1?20+i*(W-44)/(n-1):40).toFixed(1),
 day=t=>{const d=new Date(t);return dk(t)==dk()?'오늘':`${d.getMonth()+1}.${d.getDate()}`},
 clk=t=>{const d=new Date(t);return`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`},
 L=l.map((x,i)=>[X(i),Y(x[1])]),
 path=L.map(([x,y],i)=>{if(!i)return`M${x} ${y}`;const[a0,b0]=L[i-1],h=(x-a0)*.42;return`C${(a0+h).toFixed(1)} ${b0} ${(x-h).toFixed(1)} ${y} ${x} ${y}`}).join(''),
 ball=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="12" fill="#EE93A6" stroke="#6B3346" stroke-width="2.400"/><path d="M-8.500-3.500Q0-10.500 9-5M-10 2.500Q0-4.500 10.500 1M-5 9.500Q-2.500 3.500 7 5" fill="none" stroke="#B4506B" stroke-width="1.900" stroke-linecap="round"/></g>`,
 // 숫자는 점 위. 천장에 닿거나 실이 위에서 내려오면 아래
 tx=(x,y,s,an,dn)=>`<text x="${x}" y="${dn||y<34?y+29:y-17}" text-anchor="${an}">${pcM(s)}</text>`,
 g=n>1?`<svg class="pcgs" viewBox="0 0 ${W} ${H}" role="img" aria-label="지난 ${n}번 페이스: ${q.map(pcM).join(', ')}"><path class="av" d="M4 ${Y(a)}H${W-4}"/><path class="y1" d="${path}"/><path class="y2" d="${path}"/>${L.slice(0,-1).map(([x,y])=>`<circle class="dt" cx="${x}" cy="${y}" r="4.600"/>`).join('')}${ball(...L[n-1])}${tx(4,L[0][1],q[0],'start')}${tx(W-4,L[n-1][1],q[n-1],'end',L[n-2][1]<L[n-1][1])}</svg><div class="pcgx"><span>${day(l[0][0])}</span><span>위로 갈수록 빨라요</span><span>${day(l[n-1][0])}</span></div>`
  :`<svg class="pcgs" viewBox="0 0 ${W} 112" aria-hidden="true"><path class="av" d="M${n?60:40} 62C110 62 120 36 170 40S250 26 292 22"/>${n?ball(40,62)+tx(40,62,q[0],'middle'):'<circle class="em" cx="24" cy="62" r="12"/>'}<circle class="em" cx="112" cy="55" r="4.600"/><circle class="em" cx="170" cy="40" r="4.600"/><circle class="em" cx="232" cy="33" r="4.600"/><circle class="em" cx="292" cy="22" r="4.600"/></svg>`;
 return`<h2>페이스</h2><p class="pcs1"><b>${esc(p.name)}</b>${pcKi(k)}</p><div class="pcg pcsg"><div class="pcgt"><span class="pcgv${v?'':' no'}">${v?pcM(v):`-'--"`}<small>${pcU()}</small></span>${v?`<span class="pcsd${on?' on':''}">${on?'재는 중':day(l[n-1][0])}</span>`:''}</div>${n?`<p class="pcfl">${pcFl(p)}</p>`:''}${g}${n>1?`<p class="pcav"><svg viewBox="0 0 22 6" aria-hidden="true"><path d="M2 3H20"/></svg>지난 ${Math.min(5,n)}번 평균 <b>${pcM(a)}</b></p>`:`<p class="pcg1">${n?'다음에 재면 여기서 실이 이어져요':w?'한 단 넘게 뜨고 쉬면 첫 점이 찍혀요':'뜨기 시작을 누르고, 한 단 넘게 뜬 뒤 쉬면 첫 점이 찍혀요'}</p>`}${pcKr(k)}${k?'':'<p class="pcnk">작품에 바늘을 적어 두면 코바늘과 대바늘 평균을 따로 보여 줘요</p>'}</div>${n?`<h3>지난 기록</h3><ul class="grp pcl">${l.slice().reverse().map(x=>`<li><span>${day(x[0])}<small>${clk(x[0])}</small></span><b>${pcM(x[1])}<small>${pcU()}</small></b><em>${r1(x[2])}${U(p)}</em></li>`).join('')}</ul>`:''}<button type="button" class="btn pcsa" data-a="pcCal">달력에서 전체 보기</button>`
},
/* 작품 자세히: 전과 같고 '크게 보기'만 붙었다 */
pcRow=p=>{
 const l=(p.pc||[]).slice(-10),n=l.length;
 if(!n||U(p)=='cm')return'';
 const v=l.at(-1)[1],a=pcAvg(p),c=pcCmp(p),W=300,H=92,q=l.map(x=>x[1]),mn=Math.min(...q,a),mx=Math.max(...q,a),r=Math.max(mx-mn,a*.25,4),m0=(mn+mx)/2,
 Y=s=>+(H/2+(s-m0)/r*56).toFixed(1),X=i=>+(n>1?16+i*(W-36)/(n-1):W/2).toFixed(1),
 day=t=>{const d=new Date(t);return dk(t)==dk()?'오늘':`${d.getMonth()+1}.${d.getDate()}`},
 L=l.map((x,i)=>[X(i),Y(x[1])]),
 path=L.map(([x,y],i)=>{if(!i)return`M${x} ${y}`;const[a0,b0]=L[i-1],h=(x-a0)*.42;return`C${(a0+h).toFixed(1)} ${b0} ${(x-h).toFixed(1)} ${y} ${x} ${y}`}).join(''),
 [ex,ey]=L[n-1];
 return`<div class="sec pcsc"><span>페이스</span><button type="button" data-a="pcS" data-id="${p.id}">크게 보기</button></div><div class="pcg"><div class="pcgt"><span class="pcgv">${pcM(v)}<small>${pcU()}</small></span>${n>1?`<span class="pcga"><small>지난 ${Math.min(5,n)}번 평균</small>${pcM(a)}</span>`:''}</div>${n>1?`<svg class="pcgs" viewBox="0 0 ${W} ${H}" role="img" aria-label="지난 ${n}번 페이스: ${q.map(pcM).join(', ')}"><path class="av" d="M4 ${Y(a)}H${W-4}"/><path class="y1" d="${path}"/><path class="y2" d="${path}"/>${L.slice(0,-1).map(([x,y])=>`<circle class="dt" cx="${x}" cy="${y}" r="4.200"/>`).join('')}<g transform="translate(${ex} ${ey})"><circle r="10" fill="#EE93A6" stroke="#6B3346" stroke-width="2.200"/><path d="M-7-3Q0-9 7.500-4M-8.500 2Q0-4 9 1M-4 8Q-2 3 6 4" fill="none" stroke="#B4506B" stroke-width="1.700" stroke-linecap="round"/></g></svg><div class="pcgx"><span>${day(l[0][0])}</span><span>위로 갈수록 빨라요</span><span>${day(l.at(-1)[0])}</span></div>`:'<p class="pcg1">시간을 재며 뜰 때마다 실이 한 칸씩 이어져요</p>'}${pcKr(pcK(p))}${c?`<p class="pcup">${c}</p>`:''}</div>`
};
