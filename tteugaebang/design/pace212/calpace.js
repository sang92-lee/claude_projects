/* 달력 탭의 "내 페이스". cal() 에서 #dyl 다음, peek 앞에 ${calPace(y,m)} 로 넣는다 (m 은 0~11)
   밖에서 받는 것: pcAll() → [{t 시각, v 초/단, n 단수, k 'c'|'k'|'', id, name}] 시간순 */
const CLPK=['c','k',''],
// 종류마다 실 색(바깥, 안)과 점 모양. 색을 못 가려도 점 모양으로 갈린다
CLPC={c:['#B4506B','#F2A5B5'],k:['#3F7396','#A3CBE3'],'':['#7D6A76','#CDBFC8']},
clpDt=(k,x,y,r=4.6)=>k=='k'?`<rect class="dt" x="${(x-r*.9).toFixed(1)}" y="${(y-r*.9).toFixed(1)}" width="${(r*1.8).toFixed(1)}" height="${(r*1.8).toFixed(1)}" rx="1" transform="rotate(45 ${x} ${y})" style="stroke:${CLPC[k][0]}"/>`:`<circle class="dt" cx="${x}" cy="${y}" r="${r}" style="stroke:${CLPC[k][0]}${k?'':';fill:'+CLPC[k][1]}"/>`,
clpNm=k=>k?pcKi(k):'<i class="pck">바늘 안 적음</i>',
clpAv=l=>{const n=l.reduce((a,q)=>a+q.n,0);return n?Math.round(l.reduce((a,q)=>a+q.v*q.n,0)/n):0},
clpIn=(L,y,m)=>{const a=+new Date(y,m,1),b=+new Date(y,m+1,1);return L.filter(q=>q.t>=a&&q.t<b)},
// 부드럽게 잇되 점 밖으로 넘치지 않는 실
clpLn=(k,P)=>{
 const d=P.map(([x,y],i)=>{if(!i)return`M${x} ${y}`;const[a,b]=P[i-1],h=(x-a)*.42;return`C${(a+h).toFixed(1)} ${b} ${(x-h).toFixed(1)} ${y} ${x} ${y}`}).join('');
 return P.length>1?`<path d="${d}" stroke="${CLPC[k][0]}" stroke-width="5.400"/><path d="${d}" stroke="${CLPC[k][1]}" stroke-width="2.800"/>`:''
},
// 눈금 두 줄에 쓸 보기 좋은 초
clpTk=(a,b)=>{const s=[5,10,15,30,60,120,300,600].find(s=>(b-a)/s<=3)||900,o=[];for(let v=Math.ceil(a/s)*s;v<=b;v+=s)if(v>0)o.push(v);return o.length>2?[o[0],o.at(-1)]:o},
// 그래프 한 장. G 는 [[종류,[[가로,초]…]]…], xs 는 [[가로,글자,굵게]…]
clpG=(G,xs,H,al)=>{
 const W=320,q=G.flatMap(g=>g[1].map(p=>p[1])),mn=Math.min(...q),mx=Math.max(...q),pd=Math.max(mx-mn,mn*.2,8)*.18,a=mn-pd,b=mx+pd,T=12,B=H-26,Y=s=>+(T+(s-a)/(b-a)*(B-T)).toFixed(1);
 return`<svg class="clpg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${al}">${clpTk(a,b).map(s=>`<path class="gl" d="M44 ${Y(s)}H${W}"/><text x="0" y="${Y(s)+4.5}">${pcM(s)}</text>`).join('')}${G.map(([k,l])=>{const P=l.map(([x,s])=>[+x.toFixed(1),Y(s)]);return clpLn(k,P)+P.map(p=>clpDt(k,...p)).join('')}).join('')}${xs.map(([x,t,on])=>`<text class="x${on?' on':''}" x="${x}" y="${H-4}" text-anchor="middle">${t}</text>`).join('')}</svg>`
},
calPace=(y,m)=>{
 const A=pcAll(),L=clpIn(A,y,m),pm=new Date(y,m-1,1),B=clpIn(A,pm.getFullYear(),pm.getMonth()),mo=i=>`${i+1}월`,hd='<h2>내 페이스</h2>',
 box=h=>`<section id="calp">${hd}<div class="grp clpb">${h}</div></section>`;
 if(!A.length)return box(`<svg class="pcgs" viewBox="0 0 320 88" aria-hidden="true"><path class="av" d="M40 62C110 62 120 38 170 42S250 28 292 24"/><circle class="em" cx="24" cy="62" r="11"/><circle class="em" cx="112" cy="54" r="4.600"/><circle class="em" cx="170" cy="42" r="4.600"/><circle class="em" cx="232" cy="33" r="4.600"/><circle class="em" cx="292" cy="24" r="4.600"/></svg><p class="clp0">뜨기 시작을 누르고, 한 단 넘게 뜬 뒤 쉬면 여기에 페이스가 쌓여요</p>`);
 const t0=+new Date(y,m,1),t1=+new Date(y,m+1,1),dn=new Date(y,m+1,0).getDate(),X=t=>56+(t-t0)/(t1-t0)*254,dx=d=>56+(d-.5)/dn*254,
 by=l=>CLPK.map(k=>[k,l.filter(q=>q.k==k)]).filter(g=>g[1].length),K=by(L),
 // 지난달과 견주는 말. 조금(3초나 3%) 다른 것은 비슷하다고 한다
 cmp=(k,v)=>{const o=clpAv(B.filter(q=>q.k==k)),d=o-v,w=mo(pm.getMonth());return!o?'':Math.abs(d)<Math.max(3,o*.03)?`${w}과 비슷하게 떴어요`:d>0?`${w}보다 한 단에 ${pcT(d)} 빨라졌어요`:`${w}보다 한 단에 ${pcT(-d)} 느긋해졌어요`},
 // 여섯 달 평균
 M=[...Array(6)].map((_,i)=>{const d=new Date(y,m-5+i,1);return[d.getMonth(),clpIn(A,d.getFullYear(),d.getMonth())]}),mx=i=>66+i*47,
 mg=CLPK.map(k=>[k,M.map((q,i)=>[mx(i),clpAv(q[1].filter(z=>z.k==k))]).filter(q=>q[1])]).filter(g=>g[1].length),
 mh=M.filter(q=>q[1].length).length>1?`<h3>달마다 평균</h3>${clpG(mg,M.map((q,i)=>[mx(i),mo(q[0]),i==5]),104,'여섯 달 평균 페이스')}`:'',
 J=[...new Set(L.map(q=>q.id).reverse())].map(i=>L.filter(q=>q.id==i));
 return box((L.length?`${clpG(K.map(([k,l])=>[k,l.map(q=>[X(q.t),q.v])]),[1,10,20,dn].map(d=>[dx(d),d]),176,`${mo(m)} 페이스`)}<p class="clph">위로 갈수록 빨라요</p><ul class="clpk">${K.map(([k,l])=>{const v=clpAv(l),c=cmp(k,v);return`<li><svg viewBox="0 0 26 14" aria-hidden="true"><path d="M2 7H24" stroke="${CLPC[k][0]}" stroke-width="5.400"/><path d="M2 7H24" stroke="${CLPC[k][1]}" stroke-width="2.800"/>${clpDt(k,13,7,4.2)}</svg>${clpNm(k)}<b><i>평균</i>${pcM(v)}<small>${pcU()}</small></b>${c?`<p>${c}</p>`:''}</li>`}).join('')}</ul>`:`<p class="clp0 clp1">이 달엔 잰 기록이 없어요</p>`)+mh)
  .replace('</div></section>',J.length?`</div><div class="grp clpj">${J.map(l=>`<button type="button" class="gr" data-a="pcS" data-id="${l[0].id}"><span><b>${esc(l[0].name)}</b><small>${l.length}번 쟀어요</small></span><strong>${pcM(clpAv(l))}<small>${pcU()}</small></strong><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`).join('')}</div></section>`:'</div></section>')
};
