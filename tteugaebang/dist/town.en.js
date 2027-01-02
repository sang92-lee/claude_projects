/* <새 숲 그림> 디자인팀 파일. 원본은 design/forest231/forest.js */
// 새 숲 두 곳과 가운데 공원의 그림, 빛깔, 놓는 자리. [0] = 귤숲(오른쪽 위), [1] = 양떼 언덕(오른쪽 아래)
const FOREST=(()=>{
// ---------- 그림 도구 ----------
// 앱의 크레용 선(hwob, crInkD, crHatD)을 그대로 쓰되 굵기를 여기서 정한다. 다 그은 것은 data-cr 로 싸서 dood 가 다시 긋지 않는다:
// 작은 것도 먹선에 뭉개지지 않고, 지도에서도 숲 지도 창에서도 같은 그림이 나온다
const n1=v=>Math.round(v*10)/10,
G=(s,t)=>`<g data-cr="1" fill="none" stroke="none" stroke-linecap="round" stroke-linejoin="round"${t?` transform="${t}"`:''}>${s}</g>`,
fil=(p,f)=>`<path d="${crD(p,1)}" fill="${f}"/>`,
// 크레용 선 하나
ink=(R,p,z,w,c,a=.12)=>{const[C,d]=crInkD(p,z,w,R,a,Math.max(.7,Math.min(1.7,w*.5)));return C?`<path d="${C}" stroke="${c}" stroke-width="${n1(w*.8)}"/><path d="${d}" fill="${c}"/>`:''},
// 먹선 색: 칠 색에 먹을 섞는다(옆 숲 그림과 같은 식)
ed=(c,k=.72)=>mix(dk2(c),DINK,k),
// 모양 하나: d 길, f 칠, s 먹선 색, w 먹선 굵기. o.a 삐뚤한 정도, o.o 칠이 선에서 어긋나는 만큼, o.u 그 밑에 비치는 색, o.h 빗금, o.t 점 사이(작을수록 또렷)
// o.d [색, 높이, 물결] 그 높이 아래로 물결지게 드리운 그늘
S=(R,d,f,s,w=2,o={})=>{
 const Q=hFlat(d);
 let a0=1e9,b0=1e9,a1=-1e9,b1=-1e9,t='';
 for(const q of Q)for(const[x,y]of q.p){a0=Math.min(a0,x);a1=Math.max(a1,x);b0=Math.min(b0,y);b1=Math.max(b1,y)}
 const D=Math.hypot(a1-a0,b1-b0),m=Math.min(a1-a0,b1-b0),am=(o.a??1)*Math.min(1.35,.15+D*.034,f?.22+m*.06:.6),
 W=Q.map(q=>({z:q.z,p:q.p.length<3?q.p:hwob(q.p,q.z,R,am,Math.max(4,f?Math.min(24,D*.45):Math.min(44,D*.8)),o.t||Math.max(.6,Math.min(2.4,D*.08)))}));
 if(f)for(const q of W){
  const F=o.o?q.p.map(([x,y])=>[x+o.o,y+o.o*.7]):q.p;
  if(o.u)t+=fil(q.p,o.u);
  t+=fil(F,f);
  if(o.d){const[c,y0,b=1.5]=o.d;t+=fil(F.map(([x,y])=>[x,Math.max(y,y0+Math.sin(x*.42+y0)*b+Math.sin(x*.17)*b)]),c)}
  if(o.h){const c=mix(f,'#ffffff',.42),H=crHatD(F,R,o.h,9);if(H[0])t+=`<path d="${H[0]}" stroke="${c}" stroke-width="${n1(.6*o.h)}"/>`;if(H[1])t+=`<path d="${H[1]}" stroke="${c}" stroke-width="${n1(o.h)}"/>`}
 }
 if(s)for(const q of W)t+=ink(R,q.p,q.z,w,s);
 return t
},
// 굵은 막대(기둥, 가지, 다리): 먹 테두리를 먼저 깔고 그 위에 칠
bar=(R,d,w,c,k=2.6)=>S(R,d,0,ed(c),w+k)+S(rnd(9),d,0,c,w),
// 동그라미 길
el=(x,y,a,b=a,q=0)=>{const c=Math.cos(q*.01745)*a,s=Math.sin(q*.01745)*a;return`M${n1(x-c)} ${n1(y-s)}A${a} ${b} ${q} 1 1 ${n1(x+c)} ${n1(y+s)}A${a} ${b} ${q} 1 1 ${n1(x-c)} ${n1(y-s)}Z`},
// 점 a 에서 b 까지 왼쪽으로 부푼 반달. h 부푼 정도
hump=(a,b,h)=>{const x=b[0]-a[0],y=b[1]-a[1];return`C${n1(a[0]+y*h-x*.1)} ${n1(a[1]-x*h-y*.1)} ${n1(b[0]+y*h+x*.1)} ${n1(b[1]-x*h+y*.1)} ${n1(b[0])} ${n1(b[1])}`},
// 몽글몽글한 고리: 시계 방향 점 사이를 바깥으로 부푼 반달로 잇는다. 점마다 [가로, 세로, 부푼 정도]
puff=(A,k=.62)=>`M${A[0][0]} ${A[0][1]}`+A.map((a,i)=>hump(a,A[(i+1)%A.length],a[2]||k)).join('')+'Z',
// 점들을 곧게 잇는 길
pl=l=>l.map(([x,y],i)=>(i?'L':'M')+n1(x)+' '+n1(y)).join(''),
// 곱슬 하나: 안으로 말리는 줄. a 시작 각, q 도는 쪽
curl=(x,y,r,a=0,q=1,t=1.25)=>Array.from({length:15},(_,i)=>{const u=i/14,k=r*(1-.78*u),b=a+q*u*t*6.283;return(i?'L':'M')+n1(x+Math.cos(b)*k)+' '+n1(y+Math.sin(b)*k)}).join(''),
// 잎 하나: (x,y)에서 q 도 쪽으로 길이 l, 반폭 b
leaf=(R,x,y,l,b,q,c='#8FC05E',w=1.4)=>{
 const C=Math.cos(q*.01745),Z=Math.sin(q*.01745),p=(u,v)=>n1(x+u*C-v*Z)+' '+n1(y+u*Z+v*C);
 return S(R,`M${p(0,0)}C${p(l*.2,-b*1.3)} ${p(l*.7,-b*1.2)} ${p(l,0)}C${p(l*.7,b)} ${p(l*.25,b*1.1)} ${p(0,0)}Z`,c,w?ed('#5E9145',.45):0,w,{a:.6})+(l>8?S(R,`M${p(l*.16,0)}Q${p(l*.45,-b*.2)} ${p(l*.72,0)}`,0,ed('#5E9145',.2),w*.7):'')
},
// ---------- 귤 ----------
GC='#F99B34',GE='#8B4726',
// 귤 하나: 위아래가 눌린 동그라미에 초록 꼭지와 반짝임. w 테두리 굵기, q 기운 각, s 이면 잔것 없이
gyul=(R,x,y,r,w=1.5,q=0,c=GC,s=0)=>{
 const b=r*.88,C=Math.cos(q*.01745),Z=Math.sin(q*.01745),p=(u,v)=>n1(x+u*C-v*Z)+' '+n1(y+u*Z+v*C);
 return S(R,el(x,y,r,b,q),c,GE,w,{a:.7})+(s?'':
 S(R,`M${p(-r*.58,-b*.02)}Q${p(-r*.5,-b*.5)} ${p(-r*.12,-b*.6)}`,0,'#FFD48C',r*.2)+
 S(R,`M${p(r*.02,-b*.46)}l${n1(r*.3)} ${n1(-r*.04)}M${p(r*.2,-b*.62)}l${n1(-r*.03)} ${n1(r*.3)}`,0,'#4F7F3C',Math.max(1,r*.17)))
},
// 실뭉치 덩어리(옆 숲 나무와 같은 결): 둘레 d, 감긴 줄 l(짙게), 반대로 감긴 줄 m(옅게)
yarn=(R,d,c,l,m,s)=>{
 const lt=mix(c,'#ffffff',.42),dk=mix(c,'#22161a',.28),q=hwob(hFlat(d)[0].p,1,R,.8,16,2.4),F=q.map(([x,y])=>[x+1.3,y+.9]);
 let t=fil(q,mix(c,'#FFFAF0',.55))+fil(F,c);
 if(!s){const H=crHatD(F,R,1.1,9);t+=`<path d="${H[0]}" stroke="${lt}" stroke-width=".7"/><path d="${H[1]}" stroke="${lt}" stroke-width="1.1"/>`+S(R,m,0,lt,2.8)}
 return t+S(R,l,0,dk,s?3.6:2.8)+ink(R,q,1,3,ed(c),.35)
},
trk=d=>`<path data-o="1" d="${d}" fill="none" stroke="#A8714B" stroke-width="9"/>`,
sd=(c,v)=>rnd(parseInt(c.slice(1),16)%9973+v*131+7),
// 귤나무 셋: 둥근 나무 / 낮고 넓게 퍼진 나무 / 두 뭉치 나무(실 끝에 귤 하나가 대롱대롱)
gTree=(c,v,s)=>{
 const R=sd(c,v),F=l=>l.map(([x,y,r,q],i)=>gyul(R,x,y,s?r*1.12:r,s?1.7:1.5,q||0,i%3==1?'#FBAA42':GC,s)).join('');
 return`<svg viewBox="-34 -96 68 106">${sha(v==1?25:22,7)}`+[
  ()=>trk('M0 0Q3.5-15-1-31')+G(
   leaf(R,1,-80,12,3.6,-152)+leaf(R,1,-80,14,4,-34)+
   yarn(R,el(.5,-55,28.5,26.5),c,'M-24.500-61Q-2-79 21-71M-25-51Q.5-70 26-58M-21-41Q3-58 25-47','M-8-30Q-8-48 0-62M5-29Q6-42 14-52',s)+
   F([[-15,-64,6.6,-8],[5,-71,5.2,6],[18,-59,6.8,10],[-1,-50,5.8,-4],[-20,-45,5.4,0],[13,-38,6.8,8],[2,-36,5.6,-10]])),
  ()=>trk('M1 0Q-2.500-10 1-24')+G(
   yarn(R,'M-28-27C-33-38-31-53-21-58C-18-70-5-75 5-69C15-75 27-66 27-55C33-46 32-31 26-25C16-17-17-17-28-27Z',c,'M-22-57Q-4-70 12-68Q22-66 27-58M-30-45Q-8-60 14-54Q24-51 30-45M-29-32Q-10-44 10-39Q22-36 29-30','M-13-21Q-12-36-4-50M4-20Q5-36 13-48',s)+
   leaf(R,5,-68,11,3.600,-128)+leaf(R,5,-68,10,3.200,-50)+
   F([[-21,-47,6.6,-6],[-9,-60,5.4,8],[14,-61,6.8,0],[23,-44,5.6,10],[0,-42,6.4,-8],[-15,-29,6.8,4],[-4,-25,5.2,-6],[17,-27,6.4,0]])),
  ()=>trk('M-1 0Q3-14-4-28')+G(
   bar(R,'M0-20Q9-34 13-56',5,'#A8714B')+
   yarn(R,el(13,-71,15.5,14.500),c,'M-.5-74Q12-85 26-78M0-66Q13-76 28-69','M9-58Q10-68 16-76',s)+
   leaf(R,14,-85,9,3.2,-48)+
   S(R,'M23-60Q26-54 23-47',0,'#4F6E3A',1.7)+
   yarn(R,el(-7,-45,23.500,22),c,'M-28-50Q-9-65 10-58M-28.500-41Q-7-57 14-48M-25-32Q-4-46 14-38','M-14-25Q-13-38-7-49M-3-24Q-2-35 5-43',s)+
   F([[7,-77,5.6,-6],[19,-70,5.8,8],[-18,-53,6.2,-10],[-3,-58,5.6,4],[5,-43,6.4,8],[-12,-36,6.4,0],[22.500,-41,6.4,0]]))
 ][v]()+'</svg>'
},
// 반쯤 깐 귤: 꽃처럼 벌어진 껍질(속은 하얗다) 위에 알맹이
kkan=R=>{
 const q=(o,i)=>S(R,o,GC,GE,1.8,{a:.4})+S(R,i,'#FFF0D4',0,0,{a:.3});
 return q('M-2-6C-9-13-15-13-17.200-7.500C-17-2-9 1.500-2 1Z','M-6-5.500C-10-9.500-13.500-9.500-14.600-6.800C-14-3.500-10-1.500-6-1.600Z')+
 q('M2-6C9-12.500 15-12 17.200-6.500C17-1 9 1.800 2 1Z','M6-5.500C10-9 13.500-8.500 14.600-5.800C14-2.800 10-1.200 6-1.500Z')+
 S(R,el(0,-11,9.500,9),'#FFB64F',GE,1.8,{a:.5})+
 S(R,'M0-19.500Q-5.500-11-3-3M0-19.500Q5.500-11 3-3M0-19.500Q-10-15-7.500-6.500M0-19.500Q10-15 7.500-6.500',0,'#FFE6B8',1.300,{a:.3})+
 q('M-9-6C-8-3-4-2.500 0-3S8-3 9-6C10 1 5 4 0 4S-10 1-9-6Z','M-6.500-1.500Q0 .2 6.500-1.500Q5 1.700 0 1.700T-6.500-1.500Z')
},
QC=[['#EE8478','#FFE9CF'],['#F4C35B','#FFF6DE'],['#86BFA4','#FFF3DC'],['#8DB8DE','#FFF6E6'],['#F5AEBB','#FFF6E6']],
// 귤숲 모임터: 평상, 두툼한 코바늘 이불을 덮은 상, 귤 바구니, 반쯤 깐 귤, 뜨다 만 실뭉치
gLand=()=>{
 const R=rnd(610),W='#E3B077',D='#C98F58',
 // 이불 앞자락의 자리. u 0~6 칸, v 0~2 줄. 아래로 갈수록 퍼진다
 M=(u,v)=>{const h=42+20*Math.pow(v/2,.7);return[-h+h*u/3,-72+20*v+Math.sin(u/6*3.14)*1.300*v+Math.sin(u*2.300)*.7*v]},
 U=(v,a=0,b=6,n=12)=>Array.from({length:n+1},(_,i)=>M(a+(b-a)*i/n,v)),
 E=U(2,6,0,10);
 let q='',l=-1;
 for(let v=0;v<2;v++)for(let u=0;u<6;u++){
  let k=R()*5|0;if(k==l)k=(k+2)%5;l=k;
  const c=QC[k],z=(a,b)=>pl([M(u+a,v+b),M(u+1-a,v+b),M(u+1-a,v+1-b),M(u+a,v+1-b)])+'Z',[x,y]=M(u+.5,v+.5);
  q+=S(R,z(.13,.1),c[0],0,0,{a:.5})+S(R,z(.27,.27),c[1],0,0,{a:.5})+S(R,el(x,y,3,2.700),c[0],0,0,{a:.5})
 }
 return G(
  bar(R,'M-30-10V0M30-10V0',7,'#8F5F3A',3)+bar(R,'M-70-10V3M70-10V3',8.500,'#9A683F',3.400)+
  S(R,'M-69-41H69L82-21H-82Z',W,ed(W),3.700,{h:1.200})+S(R,[-5,-4,4,5].map(k=>`M${k*13}-40L${k*15.500}-23`).join(''),0,mix(W,'#8A5A34',.5),1.800)+
  S(R,'M-83-21H83V-10H-83Z',D,ed(D),3.700,{h:1.200})+
  // 이불 밑단의 조개뜨기
  S(R,pl(U(1.800))+E.slice(1).map((p,i)=>hump(E[i],p,.82)).join('')+'Z','#EE8478',ed('#EE8478',.5),2.600,{a:.5,t:1.400})+
  S(R,pl([...U(0),...U(2,6,0)])+'Z','#FFF1DA','#FFF1DA',3,{a:.4})+q+S(R,pl([M(0,0),M(0,1),M(0,2)])+pl([M(6,0),M(6,1),M(6,2)]),0,ed('#E8A08E',.5),3.600,{a:.4})+S(R,pl(U(2)),0,ed('#EE8478',.3),1.800,{a:.5})+
  // 상 위 널
  S(R,'M-45-79Q0-81 45-79Q49-75 45-71Q0-69-45-71Q-49-75-45-79Z',W,ed(W),3.400)+
  // 귤 바구니
  gyul(R,-17,-96,7.500,1.900,-8)+gyul(R,0,-97,7.500,1.900,8,'#FBAA42')+gyul(R,-9,-103,7.500,1.900,0)+gyul(R,-25,-91,7,1.900,-14,'#FBAA42')+gyul(R,8,-91,7,1.900,12)+gyul(R,-9,-92,7.800,1.900,4)+leaf(R,-7,-107,8,2.800,-30)+
  S(R,'M-32-88L-27-75Q-26-72-22-72H4Q8-72 9-75L14-88Z','#D9A05F',ed('#D9A05F'),3)+S(R,'M-27-81.500H9M-20-86L-18-74M-9-86V-74M2-86L0-74',0,'#A56F3C',1.700)+
  S(R,'M-33-91.500H15Q18-89 15-86H-33Q-36-89-33-91.500Z','#EBC188',ed('#D9A05F'),2.800,{a:.6})
 )+G(kkan(R),'translate(30 -79) scale(.62)')+
 G(bar(R,'M58-52L72-32M76-51L60-31',1.900,'#F3D9A4',2.200)+S(R,el(57.500,-53,2.300)+el(76.500,-52,2.300),'#E4575F',ed('#E4575F'),1.200))+`<g transform="translate(66 -35)">${ball('#F0909F',10.500,[],{s:1,w:5,i:ed('#F0909F')})}</g>`+
 G(S(R,'M-58-41Q-51-42-52-36Q-53-31-60-33',0,ed('#8DB8DE'),4.600)+S(rnd(9),'M-58-41Q-51-42-52-36Q-53-31-60-33',0,'#8DB8DE',1.800)+S(R,'M-76-44L-74-30Q-73-28-67-28T-60-30L-58-44Z','#8DB8DE',ed('#8DB8DE'),2.800)+S(R,el(-67,-44,9,3),'#C98A4C',ed('#8DB8DE'),2.200)+S(R,'M-75-37.500Q-67-35-59-37.500',0,'#EAF4FB',2)+S(R,'M-70-52q-3-3 0-6t0-6M-63-53q-3-3 0-5t0-5',0,'#FFFDF6',2.200))
},
// 귤숲 깔개 가운데: 숯불 화로 위 석쇠에서 귤이 익는다
gMid=()=>{
 const R=rnd(640),B='#8E7C80',o=ed(B);
 return`<ellipse cx="0" cy="8" rx="50" ry="9" fill="#4d3a2a" opacity=".22"/>`+G(
  bar(R,'M-28-6L-33 8M28-6L33 8M0-2V11',8,'#6E5D62',4)+
  S(R,'M-47-32Q-60-34-58-23Q-54-15-44-20M47-32Q60-34 58-23Q54-15 44-20',0,o,6)+
  S(R,'M-48-38C-50-12-30 4 0 4S50-12 48-38Z',B,o,4.600,{h:1.500,d:['#7A686D',-12,1.500]})+
  // 앞에 난 불구멍 셋: 숯불이 비친다
  S(R,el(-24,-15,7.500,6.500,8)+el(0,-11,8.500,7)+el(24,-15,7.500,6.500,-8),'#F0562F',o,3.200,{a:.5})+S(R,el(-24,-13.500,4,3.200)+el(0,-9.500,4.800,3.600)+el(24,-13.500,4,3.200),'#FFC94F',0,0,{a:.5})+
  S(R,el(0,-39,52,13),'#B9A8A6',o,4.600)+S(R,el(0,-39.500,42,8.500),'#54343A',o,2)+
  S(R,el(-25,-39,10,4.500)+el(-5,-37,11,5)+el(16,-38,11,5)+el(32,-40,7,3.500),'#F0623A',0,0)+S(R,el(-24,-39,5,2.200)+el(-4,-37,6,2.400)+el(17,-38,6,2.400),'#FFC24F',0,0)+
  S(R,'M-46-42H46M-38-37H38',0,'#5C4C51',5)+S(R,'M-46-42H46M-38-37H38',0,'#E6D9D0',2.200)+
  gyul(R,0,-63,14,3,4,'#FBAA42')+gyul(R,-21,-53,15,3,-8)+gyul(R,20,-54,15.500,3,6)+
  S(R,'M-31-60q3-3 6-3M12-64q4-2 7-1',0,'#A8582A',2.600)+
  S(R,'M-14-84q-6-6 0-12t0-13M13-82q-6-6 0-12t0-13',0,'#FFF8EA',4.500)
 )
},
// ---------- 양털 ----------
// 양털 덩어리: 둘레 A(점), 안쪽 몽글 줄 q, 그늘 높이 y0
wool=(R,A,c,q,y0,s,w=3)=>S(R,puff(A),c,ed(mix(c,'#B89A86',.55),.62),w,{a:.45,o:1,u:mix(c,'#ffffff',.7),h:s?0:1.1,t:1.6,d:[mix(c,'#C3A9BE',.3),y0,2]})+S(R,q,0,mix(c,'#94705C',s?.5:.4),s?3:2.2,{a:.5,t:1.4}),
// 양털구름 나무 셋: 넓은 구름 / 두 층 구름 / 갈래 구름(실이 뽑혀 나와 땅의 실뭉치로 감긴다)
yTree=(c,v,s)=>{
 const R=sd(c,v+5),y=['#F29CAB','#F2C05A','#8FB9DC'][parseInt(c.slice(3),16)%3];
 return`<svg viewBox="-34 -96 68 106">${sha(22,7)}`+[
  ()=>trk('M0 0Q3.500-15-1-34')+G(
   wool(R,[[-20,-39],[-26,-51,.7],[-21,-64],[-9,-73,.7],[8,-75],[21,-67,.7],[27,-53],[20,-39,.7],[6,-34],[-8,-34]],c,'M-22-49Q-20-60-9-57Q-3-55-4-48M4-66Q16-68 18-57'+curl(12,-47,5.5,2.8)+'M-13-41Q-8-46-3-41',-44,s)),
  ()=>trk('M1 0Q-3-12 1-26')+G(
   wool(R,[[-18,-28],[-27,-39,.7],[-22,-52],[-12,-57,.5],[-14,-71],[-3,-83,.7],[11,-80],[15,-67],[11,-57,.5],[23,-51],[27,-38,.7],[18,-28],[5,-25],[-7,-25]],c,curl(1,-70,6.5,3)+'M-21-42Q-18-52-8-48Q-3-45-5-38M6-49Q19-50 20-38M-9-31Q-3-36 3-31',-35,s)),
  ()=>trk('M-1 0Q1-12-3-24')+G(
   bar(R,'M0-18Q9-30 14-46',5.5,'#A8714B')+
   wool(R,[[4,-58],[2,-69,.7],[11,-79],[22,-78,.7],[28,-68],[25,-58],[15,-54]],c,'M9-66Q11-73 18-71Q23-68 21-62',-61,s)+
   wool(R,[[-21,-35],[-27,-47,.7],[-21,-60],[-9,-66,.7],[4,-61],[11,-49,.7],[8,-37],[-2,-31],[-12,-31]],c,'M-23-45Q-20-56-10-52'+curl(1,-46,6,3.4,-1)+'M-13-38Q-8-43-3-38',-41,s)+
   S(R,'M23-55C29-42 16-34 21-22C24-14 26-10 22-6',0,ed(y,.4),3)+S(rnd(9),'M23-55C29-42 16-34 21-22C24-14 26-10 22-6',0,y,1.6)+
   S(R,el(21,-4,7.5,7),y,ed(y),2.2)+S(R,'M15-6Q20-11 26-8M15-1Q21-6 28-3',0,mix(y,'#22161a',.28),1.6))
 ][v]()+'</svg>'
},
WI='#5F4B50',
ln=(d,w,c)=>`<path d="${d}" stroke="${c}" stroke-width="${w}"/>`,
// 양의 얼굴: (x,y) 가운데. e 눈 모양(0 동그란 눈, 1 감은 눈), k 크기, h 머리털 색, f 얼굴 색
yFace=(R,x,y,e=0,k=1,h='#FFFDF6',f='#FBDDC0')=>G(
 S(R,'M-6-2Q-10-5.300-11.400-2Q-10.400 1.800-6 1.600Z',mix(f,'#E88F86',.35),WI,1.7,{a:.4})+S(R,'M6-2Q10-5.300 11.400-2Q10.400 1.800 6 1.600Z',mix(f,'#E88F86',.35),WI,1.7,{a:.4})+
 S(R,el(0,0,7.4,6.6),f,WI,1.8,{a:.4})+
 `<ellipse cx="-4.800" cy="2.300" rx="1.900" ry="1.300" fill="#F79C9C"/><ellipse cx="4.800" cy="2.300" rx="1.900" ry="1.300" fill="#F79C9C"/>`+
 (e?ln('M-5-.1Q-3.300 2-1.600-.1M1.600-.1Q3.300 2 5-.1',1.2,'#33252A'):`<ellipse cx="-3.200" cy=".2" rx="1.250" ry="1.500" fill="#33252A"/><ellipse cx="3.200" cy=".2" rx="1.250" ry="1.500" fill="#33252A"/><circle cx="-2.800" cy="-.4" r=".5" fill="#fff"/><circle cx="3.600" cy="-.4" r=".5" fill="#fff"/>`)+
 ln('M-1.500 2.700Q-.8 3.900 0 2.800Q.8 3.900 1.500 2.700',.9,'#5A3E40')+
 S(R,puff([[-7,-2.200,.5],[-7.600,-6.200,.7],[-3.200,-9,.7],[2.600,-9.200,.7],[7.400,-6.200,.6],[6.800,-2.200,.1],[2.300,-3.400,.35],[-2.300,-3.400,.35]]),h,WI,1.7,{a:.2,t:.8}),`translate(${x} ${y})${k==1?'':` scale(${k})`}`),
yLeg=(R,l)=>S(R,l.map(([x,y,a])=>`M${x} ${y}L${x+(a||0)} 1`).join(''),0,'#76574E',3.4,{a:.4}),
yWool=(R,A,c,q,y0)=>S(R,puff(A,.72),c,WI,1.9,{a:.2,t:.9,d:[mix(c,'#C9AEC2',.32),y0,.6]})+ln(q,1.3,mix(c,'#A08468',.55)),
sheep=[
 // 서 있는 양: 목에 방울
 ()=>{const R=rnd(31);return sha(14,4)+G(yLeg(R,[[-1.500,-5],[4,-5],[9,-5],[13,-6,.3]])+yWool(R,[[-4,-6],[-5,-13],[-1,-19],[5,-21],[11,-18.500],[14,-13],[13,-7],[8,-4.500],[2,-4.500]],'#FFFDF6',curl(7,-14,3,2.8)+curl(10.500,-9,2,3.4,-1),-8))+yFace(R,-5.300,-14.500)+G(S(R,'M-9.800-8.800Q-5.300-6-.8-8.800',0,'#D9556A',1.9)+S(R,el(-5.300,-5.600,2.400),'#FFD25A','#8A5A34',1.2,{a:.2}))},
 // 엎드려 조는 양
 ()=>{const R=rnd(47);return sha(15,4)+G(yWool(R,[[-5,-1],[-6,-8],[-1,-13.500],[5,-15.500],[11,-13],[14.500,-7.500],[13,-1.500],[7,.8],[1,.8]],'#FFFDF6',curl(8,-8.500,3,2.8)+curl(2.500,-4,1.9,3.4,-1),-3.500))+yFace(R,-5.300,-7,1)},
 // 꽃을 물고 풀 뜯는 우유커피빛 양
 ()=>{const R=rnd(59);return sha(14,4)+G(yLeg(R,[[-12,-6,-.3],[-7,-5],[-2,-5],[4,-5]])+yWool(R,[[-13,-7],[-14,-13],[-10.500,-18.500],[-4,-20.500],[2.500,-18.500],[6,-13],[5,-6],[-1,-4],[-8,-4.500]],'#EFD9BE',curl(-7.500,-13.500,3,.4,-1)+curl(-9.500,-8.500,2,0),-8))+yFace(R,4,-10.500,0,1,'#F7E8D3')+G(ln('M5.500-7.200Q9-5.800 12.500-7.500',1.300,'#5E9145')+[0,72,144,216,288].map(a=>`<circle cx="${n1(13.500+Math.sin(a*.01745)*1.9)}" cy="${n1(-8-Math.cos(a*.01745)*1.9)}" r="1.500" fill="#F58FA4"/>`).join('')+'<circle cx="13.500" cy="-8" r="1.200" fill="#FFE08A"/>')}
],
// 양떼 언덕 모임터: 건초 더미, 낮은 울타리 너머로 내다보는 양, 실 잣는 물레
yLand=()=>{
 const R=rnd(820),H='#F3CF74',F='#F6E6CB',W='#CC9460',Y='#F0909F';
 let a='',b='';
 for(let i=0;i<52;i++){const y=-12-R()*62,h=(y+90)*.5+4,x=-44+(R()*2-1)*Math.min(h,34),l=7+R()*8,d=(x+44)/34*5+(R()-.5)*5,p=`M${n1(x)} ${n1(y)}q${n1(d*.2+(R()-.5)*3)} ${n1(l*.5)} ${n1(d)} ${n1(l)}`;i%3?a+=p:b+=p}
 const sp=[0,1,2,3,4,5].map(i=>{const t=i*1.0472+.3;return`M54-48L${n1(54+Math.cos(t)*25)} ${n1(-48+Math.sin(t)*25)}`}).join('');
 return G(
  bar(R,'M-46-78L-55-89M-45-78L-46-94M-44-78L-36-90M-74-40L-81-43M-13-54L-6-59',3,H,2.200)+
  S(R,'M-80-5C-82-28-77-56-64-71C-55-84-36-86-27-74C-13-59-5-32-4-5Q-22 0-44-1T-80-5Z',H,ed(H),3.700,{d:['#E6B95C',-24,2]})+S(R,'M-59-73Q-45-66-30-74',0,'#D9556A',3.400)+
  `<path d="${a}" stroke="#D09B3E" stroke-width="1.700"/><path d="${b}" stroke="#FCEBB4" stroke-width="1.900"/>`+
  S(R,puff([[-14,-14],[-16,-28],[-6,-38],[10,-38],[20,-28],[18,-14],[8,-8],[-6,-8]]),'#FFFDF6',WI,3,{a:.4,t:1.400,d:['#EFE3E6',-20,1.500]})
 )+yFace(R,-4,-46,0,1.700)+G(
  ln('M2-40Q9-36 14-41',2.200,'#C9963C')+
  bar(R,'M-82-22L13-24M-82-9L13-10',5.500,F,3)+
  [[-75,-1],[-50,1],[-25,0],[4,1]].map(([x,t],i)=>S(R,`M${x-4.500} 3L${x-4.500+t} -30Q${x+t} ${-37-i%2*2} ${x+4.500+t}-30L${x+4.500} 3Z`,F,ed('#C9A27A'),3,{a:.6})).join('')+
  bar(R,'M-5-24V-27M12-25V-28',5,'#76574E',2))+G(
  // 물레
  bar(R,'M27-4V4M78-4V4',6,W,3)+S(R,'M19-11H84V-3H19Z',W,ed(W),3.400,{h:1.100})+
  bar(R,sp,2,W,2.600)+S(R,el(54,-48,27),0,ed(W),8.400,{a:.4})+S(rnd(9),el(54,-48,27),0,W,4.400,{a:.4})+
  bar(R,'M43-10L54-48L66-10',5,'#B87E4E',3)+S(R,el(54,-48,5.500),'#F4C35B',ed(W),2.600)+
  S(R,'M27-49Q36-76 54-75',0,'#FFF6E6',1.800)+
  bar(R,'M27-10V-54',4,W,3)+S(R,'M27-51Q35-46 34-36Q32-24 27-24T20-36Q19-46 27-51Z',Y,ed(Y),2.800)+S(R,'M21-42Q27-45 33-41M20-35.500Q27-38 34-34.500M21.500-29Q27-31 32-28.500',0,mix(Y,'#22161a',.28),1.900),'translate(-1 0)'
 )
},
// 양떼 언덕 깔개 가운데: 양털과 실뭉치가 담긴 바구니
yMid=()=>{
 const R=rnd(850),B='#DDA868',o=ed(B),b=(x,y,r,c)=>`<g transform="translate(${x} ${y})">${ball(c,r,[],{s:1,w:4.200*20/r,i:ed(c)})}</g>`;
 return`<ellipse cx="0" cy="8" rx="48" ry="9" fill="#4d3a2a" opacity=".2"/>`+G(
  S(R,'M-41-32C-40-96 40-96 41-32',0,o,11)+S(rnd(9),'M-41-32C-40-96 40-96 41-32',0,'#E9BE86',5.500)+
  bar(R,'M36-84L18-46M46-70L22-44',3.400,'#F3D9A4',3.400)+S(R,el(37,-86,4.500),'#E4575F',ed('#E4575F'),2.200)+S(R,el(48,-72,4.500),'#FFD35C',ed('#D9A33A'),2.200)
 )+b(5,-62,15,'#F5C860')+b(24,-49,16,'#8DB8DE')+G(
  S(R,puff([[-38,-34],[-41,-46],[-33,-57],[-20,-61],[-8,-54],[-4,-42],[-10,-32]]),'#FFFDF6',WI,3.600,{a:.4,t:1.400,d:['#EFE3E6',-42,1.500]})+S(R,curl(-24,-46,7,2.800),0,'#CDB7AA',2.600)
 )+b(6,-42,15,'#F0909F')+G(
  S(R,'M-44-30L-36 2Q-35 8-28 8H28Q35 8 36 2L44-30Z',B,o,4.600)+
  S(R,'M-40-19H40M-38-8H38',0,'#A9713D',2.600)+S(R,'M-28-28L-26-20M-10-28V-20M10-28V-20M28-28L26-20M-34-17L-32-9M-18-17V-9M0-17V-9M18-17V-9M34-17L32-9M-26-6L-25 4M-9-6V4M9-6V4M26-6L25 4',0,'#A9713D',2.600)+
  S(R,'M-49-36H49Q54-31 49-26H-49Q-54-31-49-36Z','#EDC48E',o,4.200,{a:.6})+
  S(R,'M14-27C22-10 40 2 52 2S66 10 78 6',0,ed('#F0909F'),4.600)+S(rnd(9),'M14-27C22-10 40 2 52 2S66 10 78 6',0,'#F0909F',2.200)
 )
};
return{
 // 땅 빛깔 g, 풀 획 v, 나무 세 가지 색 t, 꽃 두 가지 색 f
 th:[
  {g:'#D3E592',v:'#BACF72',t:['#6FA557','#8DB95F','#5C9666'],f:['#ffffff','#FFC36B']},
  {g:'#BDE3CF',v:'#9FD0B6',t:['#FFF6E4','#F2DFC4','#E6EBCF'],f:['#ffffff','#F7B9C4']}
 ],
 // 모임터 깔개 빛깔, 모임터에 앉았을 때 번지는 빛, 숲 벤치 [앉는 판, 등받이, 테두리]
 mat:['#F0A257','#F1D9A4'],
 mood:['#FFE3B8','#F3F8E6'],
 bench:[['#F2A455','#FBCB85','#8A5A34'],['#F3E6D2','#FFF9EF','#8E7A66']],
 // 나무: c 색, v 모양 0~2, s 이면 작게 나오는 자리(잔줄을 뺀다). 그림 칸 -34 -96 68 106, 밑동이 (0,0)
 tree:[(c,v=0,s)=>gTree(c,v,s),(c,v=0,s)=>yTree(c,v,s)],
 // 풀밭의 작은 것 세 가지(i = 0, 1, 2). 그림 칸 -18 -30 36 36
 tiny:[
  i=>{const R=rnd(17+i*7);return`<svg viewBox="-18 -30 36 36">${sha(i?14:12,4)}${G([
   ()=>gyul(R,0,-8.500,11.500,2,-8)+leaf(R,2,-14.500,12,3.6,-28,undefined,1.5),
   ()=>gyul(R,-8,-7,8.4,1.8,-10)+gyul(R,8,-7,8.6,1.8,8,'#FBAA42')+gyul(R,0,-17,8.2,1.8,0)+leaf(R,1.500,-21,9.5,3,-26,undefined,1.4),
   ()=>kkan(R)
  ][i]())}</svg>`},
  i=>`<svg viewBox="-18 -30 36 36">${sheep[i]()}</svg>`
 ],
 // 모임터 뒤에 서는 큰 그림(그림 칸 -86 -114 172 126 의 안쪽만), 크기 z, 부딪히는 네모 [가로 반, 위, 아래]
 land:[
  ()=>`<g transform="scale(.9)">${gLand()}</g>`,
  ()=>`<g transform="scale(.9)">${yLand()}</g>`
 ],
 z:[1.18,1.18],
 box:[[50,-26,2],[56,-26,2]],
 // 깔개 한가운데 놓는 것(그림 칸 -86 -114 172 134 의 안쪽만. 지도에는 .62 배로 놓인다)
 mid:[gMid,yMid],
 // 공원: 땅 g, 풀 획 v, 나무 밑 풀 l. 두 건물(e 코코 교실, n 코코 정보원), 푯말, 놓은 것 d
 park:{
  th:{g:'#CFE2AE',v:'#BBD293',l:'#B9D28F'},
  e:[178,884],
  n:[672,918],
  sign:[556,694],
  // 나무 색은 가까운 숲의 실 색이 번져 들어온 것(왼쪽 위 눈, 위 벚꽃, 오른쪽 위 귤, 오른쪽 바다, 아래 단풍, 왼쪽 아래 라벤더)
  d:[
   ['tree',52,92,'#A9C9D8'],['tree',112,132,'#8FB86A'],['tree',206,48,'#F2AFC0'],['tree',268,66,'#A5C77E'],['tree',38,258,'#A5C77E'],
   ['tree',100,318,'#EBB04E'],['tree',46,384,'#8FB86A'],['tree',588,40,'#F2AFC0'],['tree',652,92,'#A5C77E'],['tree',744,64,'#F0A24C'],
   ['tree',800,136,'#8FB86A'],['tree',738,226,'#F2AFC0'],['tree',802,292,'#7CC0A0'],['tree',784,440,'#A5C77E'],['tree',40,716,'#B99BD0'],
   ['tree',98,752,'#8FB86A'],['tree',34,924,'#A5C77E'],['tree',62,1062,'#B99BD0'],['tree',124,1096,'#8FB86A'],['tree',312,858,'#F2AFC0'],
   ['tree',206,1108,'#E08A4C'],['tree',802,722,'#7CC0A0'],['tree',752,772,'#EBB04E'],['tree',530,806,'#A5C77E'],['tree',806,934,'#F2AFC0'],
   ['tree',790,1072,'#F3E2C4'],['tree',722,1098,'#8FB86A'],['tree',540,1098,'#EBB04E'],['mush',150,142,'#E8694F'],['mush',72,398,'#F2C25B'],
   ['mush',690,104,'#B99BD0'],['mush',764,302,'#E8694F'],['mush',132,762,'#F2C25B'],['mush',92,1076,'#E8694F'],['mush',760,1084,'#F2C25B'],
   ['mush',562,820,'#E8694F'],['bench',212,652],['bench',664,650],['bench',116,498],['bench',706,494],['bench',288,1000],['lamp',350,730],
   ['lamp',491,900],['lamp',44,500],['lamp',354,1066],['fl',128,380,'#F7A6AE'],['fl',146,398,'#ffffff'],['fl',112,408,'#F2C25B'],
   ['fl',716,404,'#ffffff'],['fl',734,422,'#F7A6AE'],['fl',700,426,'#B08ACB'],['fl',134,192,'#ffffff'],['fl',116,212,'#B9CFE4'],
   ['fl',152,216,'#F7A6AE'],['fl',300,24,'#ffffff'],['fl',136,236,'#ffffff'],['fl',150,436,'#F2C25B'],['fl',134,452,'#ffffff'],
   ['fl',168,456,'#F7A6AE'],['fl',704,140,'#F0A25A'],['fl',722,160,'#ffffff'],['fl',690,164,'#F2C25B'],['fl',720,340,'#F7A6AE'],
   ['fl',740,358,'#ffffff'],['fl',712,372,'#F7A6AE'],['fl',276,662,'#ffffff'],['fl',296,684,'#F7A6AE'],['fl',270,694,'#F2C25B'],
   ['fl',588,730,'#B08ACB'],['fl',606,750,'#ffffff'],['fl',624,728,'#F7A6AE'],['fl',214,1000,'#B08ACB'],['fl',194,1016,'#ffffff'],
   ['fl',262,1050,'#B08ACB'],['fl',284,1064,'#F7A6AE'],['fl',520,980,'#F2C25B'],['fl',540,1002,'#F0A25A'],['fl',560,980,'#ffffff'],
   ['fl',514,1016,'#F7A6AE'],['fl',660,1030,'#ffffff'],['fl',684,1048,'#F2C25B'],['fl',642,1056,'#F7A6AE']
  ]
 },
 // 숲 지도 창의 칸(0 0 105 140 의 안쪽만). park(rd): rd 는 네 갈래 길 한 줄, wild(f): 아직 안 열린 칸
 tile:{
  park:rd=>{
   const t=(x,y,k,c,v)=>`<g transform="translate(${x} ${y}) scale(${k})">${dood(treeS(c,0,1,v),'mpk'+c,{k:.8,h:0}).replace(/<\/?svg[^>]*>/g,'')}</g>`,
   P=(c,w)=>`<path d="${rd}" fill="none" stroke="${c}" stroke-width="${w}"/><path d="M52.500 10C78 9 92 24 91 42S78 72 52.500 73S14 60 14 42S27 9 52.500 10Z" fill="none" stroke="${c}" stroke-width="${w-3}"/>`,
   f=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="1.700" fill="${c}"/><circle cx="${x}" cy="${y}" r=".700" fill="#FFF3C4"/>`;
   return`<path d="M0 0H105V140H0Z" fill="${FOREST.park.th.g}"/>${P('#D9BFA6',13)}<path d="M52.500 49C74 48 87 57 86.500 68S73 87 52.500 87S18.500 80 18.500 68S31 49.500 52.500 49Z" fill="#FFF6EC" stroke="#D9BFA6" stroke-width="1.500"/>${P('#FFF6EC',10)}${t(9,28,.22,'#A9C9D8',0)}${t(96,28,.22,'#F0A24C',1)}${t(10,110,.26,'#B99BD0',2)}${t(95,108,.26,'#8FB86A',0)}${t(23,101,.2,'#F2AFC0',1)}${f(83,99,'#F7A6AE')}${f(78,94,'#fff')}${f(30,93,'#F2C25B')}${f(7,55,'#F7A6AE')}${f(98,52,'#fff')}`
  },
  // 나무 머리가 겹겹이 선 숲. 지도 바깥의 빽빽한 숲과 같은 빛깔
  wild:f=>{
   const R=rnd(40+f),C=[['#9DBB7B','#7C9E5E','#B4CD92'],['#8FB16E','#6F9253','#A6C283'],['#AFC98C','#86A768','#C6DAA6'],['#86AC7A','#658C5C','#9DBF90']];
   let s='<path d="M0 0H105V140H0Z" fill="#8FB16E"/>';
   for(let y=-2,j=0;y<156;y+=11,j++)for(let x=-6;x<116;x+=15){
    const c=C[R()*4|0],r=9+R()*3.500,X=x+j%2*7.500+(R()-.5)*5,Y=y+(R()-.5)*5,n=7,A=Array.from({length:n},(_,i)=>{const t=i/n*6.283+R()*.35;return[n1(X+Math.cos(t)*r),n1(Y+Math.sin(t)*r*.92),.25+R()*.15]});
    s+=`<path d="${puff(A)}" fill="${c[0]}" stroke="${c[1]}" stroke-width="1.100" stroke-linejoin="round"/><path d="M${n1(X-r*.5)} ${n1(Y-r*.1)}Q${n1(X-r*.3)} ${n1(Y-r*.6)} ${n1(X+r*.2)} ${n1(Y-r*.6)}" fill="none" stroke="${c[2]}" stroke-width="1.300" stroke-linecap="round"/>`
   }
   return s
  }
 }
}
})();
/* </새 숲 그림> */
/* ---------- 뜨숲 마을: 한 숲에 12집, 한가운데 공원을 여덟 숲이 둘러싼 큰 지도 ---------- */
// 숲 하나는 840×1120칸. 목도리 길이 가로세로로 가운데를 지나고, 네 모퉁이에 집이 셋씩, 가운데는 쉼터
const CW=840,
CH=1120,
COLS=3,
// 지도 자리 [가로 칸, 세로 줄]. 공원(-1번)이 한가운데 [1,0]이고 여덟 숲이 그 둘레를 돈다. 아홉째 숲부터는 세 칸씩 아래, 위, 아래, 위로 번갈아 붙는다.
// 숲 번호와 집 자리는 바뀌지 않으므로 아무도 이사하지 않는다. 바다는 오른쪽 끝으로 나가니까 바닷가 숲은 늘 셋째 칸에 둔다
THN=8,
PKC=[1,0],
RING=[[0,0],[1,-1],[2,0],[0,-1],[1,1],[0,1],[2,-1],[2,1]],
gAt=f=>{
 if(f<1)return PKC;
 if(f<=8)return RING[f-1];
 const g=(f-9)/3|0,k=(f-9)%3,b=[0,1,2].findIndex(q=>(8+g*3+q)%THN==2);
 return[b<0?k:k==b?2:k==2?b:k,g%2?-2-(g>>1):2+(g>>1)]
},
// 거꾸로: 그 자리에 있는 숲 번호. 공원은 -1, 지도 밖은 0
fAt=(c,r)=>{
 if(c<0||c>=COLS)return 0;
 if(r>=-1&&r<=1)return c==1&&!r?-1:RING.findIndex(q=>q[0]==c&&q[1]==r)+1;
 const n=9+(r>1?r*2-4:-r*2-3)*3;
 for(let k=0;k<3;k++)if(gAt(n+k)[0]==c)return n+k;
 return 0
},
cell=f=>{const q=gAt(f);return{x:q[0]*CW,y:q[1]*CH}},
cellAt=(X,Y)=>fAt(Math.floor(X/CW),Math.floor(Y/CH)),
isWood=f=>f>0&&f<=T.last,
// 걸어 들어갈 수 있는 칸: 공원과 열린 숲
gOp=f=>f<0||isWood(f),
rowHi=()=>T.last<9?1:2+(((T.last-9)/3|0)>>1),
rowLo=()=>T.last<12?-1:-2-((((T.last-9)/3|0)-1)>>1),
// 숲의 갈래(0 새싹, 1 벚꽃, 2 바다, 3 눈, 4 단풍, 5 라벤더, 6 귤, 7 언덕)
thk=f=>(f-1)%THN,
TWN='Sprout Blossom Shell Frostflower Maple Lavender Tangerine Sheep Moss Strawberry Conch Softsnow Acorn Grape Yuzu Cotton Clover Peach Wave Icicle Chestnut Violet Lemon Dandelion Pea Cherry Sand Snowflake Pumpkin Hydrangea Kumquat Breezy Mugwort Rose Droplet Frost Hazelnut Lilac Grapefruit Cloud'.split(' ');
const THM=[
 {g:'#C9DFA6',v:'#B7D08F',t:['#8FB86A','#A5C77E','#E9A7B0'],f:['#ffffff','#F7A6AE']},
 {g:'#DCE6B4',v:'#CAD79B',t:['#F2AFC0','#F7C6D0','#A5C77E'],f:['#F7A6AE','#ffffff']},
 {g:'#F8E9C4',v:'#EBD6A4',t:['#6FB98F','#86C79C','#5FAE8C'],f:['#F7A6AE','#ffffff'],sea:1},
 {g:'#E3EEF3',v:'#CCDDE7',t:['#A9C9D8','#C6DDE8','#8FB3CC'],f:['#ffffff','#B9CFE4']},
 {g:'#EBD9A2',v:'#DBC686',t:['#E08A4C','#D9694A','#EBB04E'],f:['#E8694F','#F2C25B']},
 {g:'#DAD5EC',v:'#C6BFE0',t:['#B99BD0','#9F86C4','#A5C77E'],f:['#B08ACB','#ffffff']},
 ...FOREST.th
];
const thm=f=>THM[f<0?0:thk(f)],
woodN=f=>f<0?'Tree Park':(n=>thk(f)==2?f%40==3?'Beach':n+' Beach':thk(f)==7?n+' Hill':n+' Forest')(TWN[(f-1)%40])+(f>40?' '+(((f-1)/40|0)+1):''),
ROOF=['#F09A9F','#8FBAD6','#F0C878','#B99BD0','#93B08C','#E5956A','#F3E3C8','#7E8CB8'];
const LOTS=[[0,0],[1,0],[0,1],[2,0],[3,0],[2,2],[0,2],[0,3],[1,3],[3,2],[2,3],[3,3]].map(([c,r])=>[[82,262,547,727][c],[165,410,768,1013][r]]),
// 집 자리 어긋내기: 줄 맞춘 격자로 보이지 않게, 옆집과 길 건너 짝이 서로 다른 높이에 선다. LOTJ 가 세기(0 이면 옛 자리, 1 이면 확실히 엇갈림, 1 보다 크게는 쓰지 않는다).
// 자리마다 [좌우 폭 둘, 위아래 폭 둘, 뒤집힌 안의 위아래 폭 둘, 모퉁이]. 길·모임터·푯말·숲 가장자리·위아래 집과 겹치지 않는 폭만 적었다. 오른쪽 위 두 집만 숲마다 두 안(많이 엇갈림 또는 조금 엇갈림) 가운데 하나를 고른다. 두 안 모두 오른쪽 집이 더 아래다(왼쪽 집 주인이 오른쪽 집 우편함과 겹쳐 서지 않게)
LOTJ=1,
LOTQ=[[0,4,-12,4],[12,18,58,88],[10,28,0,20],[0,10,-18,-8,-6,2],[-4,0,12,22,16,26],[0,10,-25,-14],[2,14,-10,15],[0,2,-5,10],[12,18,-105,-80],[-6,0,8,18],[0,12,-32,-20],[-6,0,2,12]],
lotM=new Map(),
// 숲 f 의 열두 자리(숲 칸 안의 자리). 씨앗이 숲 번호라 언제 누가 봐도 같다
lotsOf=f=>{
 let l=lotM.get(f);
 if(l)return l;
 const R=rnd(f*131+17),b=R()<.5?0:2;
 l=LOTS.map(([x,y],s)=>{const q=LOTQ[s],j=q.length>4?b:0;return[Math.round(x+(q[0]+(q[1]-q[0])*R())*LOTJ),Math.round(y+(q[2+j]+(q[3+j]-q[2+j])*R())*LOTJ)]});
 if(lotM.size>60)lotM.clear();
 lotM.set(f,l);
 return l
},
lot=(f,s)=>{const c=cell(f),l=lotsOf(f)[s];return{x:c.x+l[0],y:c.y+l[1]}},
// 빈 터 감추기: 열두 칸에 푯말이 줄 맞춰 다 서 있으면 딱딱해 보여서, 숲마다 몇 칸은 풀밭으로 감춰 둔다(서버는 모른다. 화면에서만).
// 묶음마다 감추는 수: 네 칸 묶음은 1~2, 세 칸 묶음은 0~1, 두 칸 묶음은 0~1. 숲 번호가 씨앗이라 누가 봐도 같다. 돌려주는 차례가 곧 여는 차례다
LOTG=[[0,1,2],[3,4],[6,7,8],[5,9,10,11]],
lotHM=new Map(),
lotHide=f=>{
 let h=lotHM.get(f);
 if(h)return h;
 const R=rnd(Math.imul(f,40503)+977);
 R();R();
 h=[];
 for(const g of LOTG){const a=g.slice(),v=R(),n=g.length==4?v<.5?1:2:v<(g.length==3?.55:.35)?1:0;for(let k=0;k<n;k++)h.push(a.splice(R()*a.length|0,1)[0])}
 if(h.length<2)h.push(LOTG[0][R()*3|0]);
 for(let i=h.length;i>1;){const j=R()*i--|0;[h[i],h[j]]=[h[j],h[i]]}
 if(lotHM.size>60)lotHM.clear();
 lotHM.set(f,h);
 return h
},
LOT0=new Set(),
// 지금 감춰진 빈 칸들. 숲 번호와 집이 든 칸만으로 정해진다. 집이 든 칸은 늘 보이고, 보이는 빈 터가 하나도 없으면 감춘 칸을 차례대로 하나 연다(열두 채까지 다 들어온다)
lotShut=(f,w)=>{
 if(!w)return LOT0;
 let k=0;
 for(const s of w.m.keys())k|=1<<s;
 if(w.sk===k)return w.sh;
 const v=lotHide(f).filter(s=>!w.m.has(s));
 if(v.length&&12-w.m.size-v.length<1)v.shift();
 w.sk=k;
 return w.sh=new Set(v)
},
stand=(f,s)=>{const l=lot(f,s);return{x:l.x+71,y:l.y+10}},
front=(f,s)=>{const l=lot(f,s);return{x:l.x,y:l.y+20}},
vx=y=>CW/2+14*Math.sin(y/CH*Math.PI*4),
hy=x=>CH/2+12*Math.sin(x/CW*Math.PI*4);
const GIFT=['Ball of yarn','Warm tea','Cookies','Button','Flower'],
GART=[
 ball('#E58A9A',17),
 '<path d="M10-6q14-2 10 9q-3 6-12 5" fill="none" stroke="#8A5F78" stroke-width="4"/><path d="M-14-8H12V6Q12 16 0 16H-2Q-14 16-14 6Z" fill="#FFF6E6" stroke="#8A5F78" stroke-width="3"/><path d="M-6-14q-4-4 0-8M4-14q-4-4 0-8" fill="none" stroke="#C9A08A" stroke-width="2.5"/>',
 '<circle r="16" fill="#D9A05B" stroke="#8A5A34" stroke-width="3"/><circle cx="-6" cy="-5" r="3" fill="#6B4028"/><circle cx="6" cy="-3" r="3" fill="#6B4028"/><circle cx="-1" cy="7" r="3" fill="#6B4028"/>',
 '<circle r="16" fill="#8FBAD6" stroke="#4D7594" stroke-width="3"/><circle r="10" fill="none" stroke="#4D7594" stroke-width="2"/><circle cx="-3.5" cy="-3.5" r="2" fill="#4D7594"/><circle cx="3.5" cy="-3.5" r="2" fill="#4D7594"/><circle cx="-3.5" cy="3.5" r="2" fill="#4D7594"/><circle cx="3.5" cy="3.5" r="2" fill="#4D7594"/>',
 '<path d="M0 0V18" stroke="#6F9A55" stroke-width="4"/>'+[0,72,144,216,288].map(q=>`<circle cx="0" cy="-10" r="7" fill="#F7A6AE" transform="translate(0 -3) rotate(${q})"/>`).join('')+'<circle cy="-3" r="5" fill="#F2C25B"/>'
];
const giftSvg=(i,w=44)=>`<svg viewBox="-24 -26 48 48" width="${w}" height="${w}">${GART[i]}</svg>`;
/* 서버와 이야기하기. 열쇠는 이 폰에만 있다 */
const fkey=()=>S.fk||=(S.fk=[...crypto.getRandomValues(new Uint8Array(24))].map(b=>b.toString(16).padStart(2,'0')).join(''),save(),S.fk);
const API='/api/forest/';
async function api(p,b,raw,ms=12000){
 let r;
 try{
  r=await fetch(API+p,{
   method:b===undefined?'GET':'POST',
   headers:S.fk?{'x-yarn':S.fk,...(S.acct&&dvId?{'x-dev':dvId}:{})}:{},
   body:b===undefined?undefined:raw?b:JSON.stringify(b),
   cache:'no-store',
   keepalive:(p=='put'||p=='dev')&&JSON.stringify(b).length<3e4,
   signal:AbortSignal.timeout(ms)
  })
 }catch(e){throw Error('net')}const j=await r.text().then(t=>JSON.parse(window.SRVT?t.replace(/"(뜨친|이사 간 뜨친|뜨는 중인 것)"/g,(m,k)=>JSON.stringify(SRVT[k])):t)).catch(()=>null);
 if(r.status==401&&j?.error=='login'&&/^(box|blob|dev)/.test(p)&&S.acct)acLost();
 // 이 아이디를 다른 곳에서 열었다
 if(S.acct&&(r.status==409&&j?.error=='other'||j?.of))dvKick(j.n);
 if(!r.ok||!j)throw Object.assign(Error(j?.error||'net'),{n:j?.n,d:j?.d});
 return j
}
// 코코가 멈춘 까닭. 채팅, 정보원, 막힌 단 방법이 같은 말을 쓴다
const cocoNo=(k,n,d)=>k=='bad'||k=='foul'?`Coco stopped this. Hurtful words can't be posted${n?`. ${n} more and you take a 7-day break`:''}`:k=='adult'?`Coco stopped this. Sexual content can't be posted${n?`. ${n} more and you take a 7-day break`:''}`:k=='ad'?'Coco stopped this. Ads can\'t be posted':k=='link'?'Coco stopped this. Links and contact details can\'t be posted':k=='spam'?'Coco stopped this. You are repeating the same thing':k=='mute'?`Too many harsh words. Coco gave you a ${d||7}-day break`:'';
const oops=e=>e.message=='other'?0:(hap('no'),toast)({
 name:'Someone already uses that name. How about another?',
 once:'You can only change your name once',
 net:'Can\'t reach the forest. Please check your internet',
 slow:'Let\'s slow down a little. Try again in a moment?',
 none:'This home is empty now',
 setup:'We\'re getting the forest ready. Please come back in a bit',
 full:'The forest is full',
 login:'Please log in again',
 busy:'The forest is busy for a moment. Try again in a bit?'
}[e.message]||'That didn\'t work. Try once more?');
/* 내 집에 걸 작품 */
const hangs=()=>{
 const l=S.projects.filter(p=>p.status!='wait'&&p.status!='plan');
 return(S.hang?S.hang.map(P).filter(Boolean):[...l.filter(p=>p.status=='done'),...l.filter(p=>p.status!='done')]).slice(0,8)
};
const workOut=p=>({
 i:p.id,
 n:p.name||WORKS[kindOf(p)][0],
 k:kindOf(p),
 c:pcol(p),
 m:mixOf(p).map(hex).slice(0,3),
 fz:fzOf(p)?1:0,
 r:Math.round(p.rows||0),
 g:+p.goal||0,
 u:U(p),
 t:Math.round(p.sec||0),
 d:p.status=='done'?1:0,
 y:Y(p.yarn)?.name||'',
 nd:p.needle||''
});
// 뜨기 시작을 안 눌러도 20분 안에 단을 셌으면 뜨는 중(2)이다
const knOn=()=>S.timer?1:S.projects.some(p=>(p.lt||0)>Math.max(S.rst||0,Date.now()-12e5))?2:0;
// 친구에게도 지금 방 크기로 보인다
const rmFace=()=>{const n=typeof sqN=='function'?sqN():3;return S.myr?S.myr.replace(/^y[2-5]/,'y'+n):n>3?sqEnc(sqMine()):''};
const faceOut=()=>({k:S.me.kind,c:S.me.color,cl:S.me.cloth,ac:S.me.acc||'',o:S.roof||ROOF[0],dc:S.deco||'00000',ho:S.ho||0,rm:rmFace(),tt:S.tt?.on||''}),
putOut=()=>({...faceOut(),w:hangs().map(workOut),on:knOn(),cp:T.camp==null?0:1,...trOut()});
let sent='',sentOn=0,sentT=0,sending=0,twA=0,twB=0;
// 뜨기 시작하거나 쉬면 바로 알린다. 곧 화면을 꺼도 가도록 잠깐만 모았다 보낸다
const twSoon=(ms=400)=>{clearTimeout(twB);twB=setTimeout(()=>{twB=0;twSync(2)},ms)};
async function twSync(force){
 if(!S.town)return;
 if(sending){if(force==2)twA=1;return}const o=putOut(),j=JSON.stringify(o),n=Date.now();
 if(!force&&!(j!=sent&&(o.on!=sentOn||n-sentT>3e4))&&!(o.on&&n-sentT>3e5))return;
 sending=1;
 sentT=n;
 try{
  const r=await api('put',o);
  sent=j;
  sentOn=o.on;
  if(o.ku){S.tru=Math.max(0,(S.tru||0)-o.ku);save();TR.ask=0;TR.at=0}
  if(o.kr){if(trN>o.kr[1]){TR.ask=0;TR.at=0}trN=o.kr[1]}
  if(r.tr)trGave(r.tr);
  if(r.cq){chQ.push(...r.cq);chShow()}if(r.f!=S.town.f||r.s!=S.town.s||r.n&&r.n!=S.town.n){S.town={...S.town,f:r.f,s:r.s,n:r.n||S.town.n};save();if(!$('#sheet').open&&!$('#onb'))render()}
  for(const p of hangs()){const q=S.hph[p.id];if(q===1||q&&(q<0||!p.photos?.length||typeof q=='string'&&!p.photos.includes(q)))await sendPhoto(p)}
  twOld()
 }catch(e){if(e.message=='join'){S.town=null;save()}if(force&&force!=2)oops(e)}finally{sending=0;if(twA){twA=0;twSoon()}}
}
// 뜨는 중이면 화면이 꺼져 있어도 폰이 허락하는 동안 계속 알린다
document.addEventListener('DOMContentLoaded',()=>{
 setInterval(()=>{if(!document.hidden||S.timer)twSync()},15000);
 setTimeout(()=>{if(!document.hidden)twSync()},2500)
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&twB){clearTimeout(twB);twB=0;twSync(2)}});
// 사진은 켠 것만, 작게 다시 그려서 보낸다 (찍은 곳 같은 정보가 남지 않는다)
// 1=보내야 함, -1=내려야 함, 글자=그 사진을 보냄 (예전 판은 2)
async function sendPhoto(p){
 const k=S.hph[p.id]===1&&p.photos?.at(-1),b=k&&await get('blob',k),
 off=async()=>{await api('photo?i='+p.id,new Blob([]),1);if(S.hph[p.id]!==1||!p.photos?.length){delete S.hph[p.id];save()}};
 if(!b)return off();
 let s=null;
 for(const m of[900,700,520,400]){s=(await shrink(b,m)).b;if(s.size<150000)break}
 await api('photo?i='+p.id,s,1);
 // 보내는 사이에 껐으면 다시 내린다
 if(S.hph[p.id]!==1)return off();
 S.hph[p.id]=k;
 save()
}
/* ---------- 지도 그리기 ---------- */
const T={
 cx:0,
 cy:0,
 vx:0,
 vy:0,
 joy:null,
 me:null,
 path:[],
 woods:new Map(),
 last:8,
 ask:{},
 near:'',
 fade:0,
 follow:0,
 drag:0,
 camps:{n:[],l:[]},
 campsT:0,
 amp:0,
 arm:0
};
let twRaf=0,twT=0;
const twOld=()=>{for(const w of T.woods.values())w.at=0};
const tArt=new Map();
let baking=0;
function art(K,mk,w,h){
 let a=tArt.get(K);
 if(a){tArt.delete(K);tArt.set(K,a);return a.c}
 if(baking>5)return null;
 baking++;
 a={c:null};
 tArt.set(K,a);
 if(tArt.size>(T.vw*T.vh>9e5?250:170))tArt.delete(tArt.keys().next().value);
 bake(DOK.test(K)?dood(mk(),K,{x:1}):mk(),w*T.q,h*T.q).then(c=>a.c=c,()=>{}).finally(()=>baking--);
 return null
}
// 그려 둔 작은 그림: 꽃·팻말처럼 안 바뀌는 것은 화면 배율에 맞춰 한 번만 그리고, 다음부터는 그 그림을 붙인다. 걸을 때 장면마다 긋던 선 수백 개가 줄어 폰이 덜 일한다.
// 확대·축소하는 동안에는 배율이 계속 바뀌므로 예전처럼 바로 그린다
const SPC=new Map(),PLC=new Map();let spK=0,spT=0;
// 그려 둔 그림을 써도 되는가: 마을 지도에 그릴 때만, 배율이 0.25초 넘게 그대로일 때만
const spOk=(x,k)=>{if(x.canvas!==T.c0)return 0;if(spK!=k){spK=k;spT=performance.now()+250;if(SPC.size)SPC.clear();if(PLC.size)PLC.clear()}return T.zt==null&&performance.now()>spT};
function twSp(x,key,X,Y,l,t,w,h,fn){
 const k=T.u*T.d;
 if(!spOk(x,k))return fn(x);
 let c=SPC.get(key);
 if(!c){
  if(SPC.size>500)SPC.clear();
  c=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);
  const g=c.getContext('2d');g.scale(k,k);g.translate(-X-l,-Y-t);fn(g);SPC.set(key,c)
 }
 x.drawImage(c,X+l,Y+t,c.width/k,c.height/k)
}
const so=(p,f,s,w=3)=>`<path d="${p}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`,
dk2=(c,t=.24)=>mix(c,'#5a3040',t),
sha=(w,h=9)=>`<ellipse cx="0" cy="2" rx="${w}" ry="${h}" fill="#4d5a3a" opacity=".2"/>`;
const hutS=(c,lit,ho=0)=>hutDS(c,lit,ho);
const TRK=[[0,3.5,-1],[.5,-4,1.5],[-1,2.5,2.5]],
treeS=(c,k,s,v=0)=>k?`<svg viewBox="-34 -96 68 106">${sha(24,7)}<path data-o="1" d="M${TRK[v][0]} 0Q${TRK[v][1]*.7}-11 ${TRK[v][2]*.4}-22" fill="none" stroke="#A8714B" stroke-width="9"/>${[0,1,2].map(i=>so(`M${-28+i*6}-${14+i*24}Q0-${4+i*24} ${28-i*6}-${14+i*24}L0-${58+i*17}Z`,mix(c,'#ffffff',i*.14),dk2(c))).join('')}</svg>`:`<svg viewBox="-34 -96 68 106">${sha(22,7)}<path data-o="1" d="M${TRK[v][0]} 0Q${TRK[v][1]}-15 ${TRK[v][2]}-31" fill="none" stroke="#A8714B" stroke-width="9"/><g transform="translate(${TRK[v][2]*.7} -52)${v==1?' scale(-1 1)':v==2?' rotate(13)':''}">${ball(c,27,[],{i:mix(dk2(c),DINK,.72),w:2.2,s})}</g></svg>`;
// 해변: 야자나무, 조개와 불가사리. 바다는 숲 오른쪽 끝에 있다
const SEAX=800,seaX=y=>SEAX+8*Math.sin(y/CH*Math.PI*10)+5*Math.sin(y/CH*Math.PI*22);
const palmS=c=>`<svg viewBox="-34 -96 68 106">${sha(20,6)}<path data-o="1" d="M-2 0Q6-30-2-62" fill="none" stroke="#A97B4F" stroke-width="8"/><path d="M-1-14h7M1-28h7M0-42h7" fill="none" stroke="#7F5836" stroke-width="2.4"/>${['M-2-62Q-26-70-32-46Q-18-58-2-58Z','M-2-62Q24-72 31-46Q16-58-2-58Z','M-2-63Q-28-88-33-68Q-20-70-2-60Z','M-2-63Q22-92 32-70Q18-72-2-60Z','M-3-62Q-14-94 4-92Q10-78 1-60Z'].map((p,i)=>so(p,i%2?mix(c,'#ffffff',.18):c,dk2(c,.34),2.6)).join('')}<circle cx="-6" cy="-58" r="4.6" fill="#8A5A34"/><circle cx="3" cy="-56" r="4.6" fill="#A9713F"/></svg>`,
shellS=c=>c=='#E8694F'?`<svg viewBox="-18 -30 36 36">${sha(11,3)}<path d="M0-24L4-15L14-14L7-7L9 2L0-3L-9 2L-7-7L-14-14L-4-15Z" fill="#F2857B" stroke="#B8574F" stroke-width="2.6" stroke-linejoin="round"/></svg>`:`<svg viewBox="-18 -30 36 36">${sha(11,3)}<path d="M-5 0Q-17-6-13-15Q-8-23 0-23T13-15Q17-6 5 0Z" fill="${c=='#F2C25B'?'#FBE3C6':'#F4C9D4'}" stroke="#B98482" stroke-width="2.6" stroke-linejoin="round"/><path d="M0-2V-19M-3-3L-8-16M3-3L8-16" fill="none" stroke="#B98482" stroke-width="1.8"/></svg>`;
function seaDraw(x,o,t){
 const S=hwMap().sn,p=(g,w)=>{
  x.beginPath();
  x.moveTo(o.x+CW+400,o.y-26);
  x.lineTo(o.x+CW+60,o.y-26);
  x.quadraticCurveTo(o.x+seaX(30)+g+S[0],o.y-24,o.x+seaX(30)+g+S[0],o.y+30);
  for(let y=30,j=0;y<=CH-60;y+=14)x.lineTo(o.x+seaX(y)+g+Math.sin(t*.9+y*.02)*w+S[j++],o.y+y);
  x.quadraticCurveTo(o.x+seaX(CH-60)+g+S[73],o.y+CH-8,o.x+CW+60,o.y+CH-6);
  x.lineTo(o.x+CW+400,o.y+CH-6);
  x.closePath()
 };
 const L=[['#E9D09A',-15,1],['#FFFFFF',-5,4],['#A9DDE8',3,4],['#7FC6DC',34,6]];
 for(const[c,g,w]of L){p(g,w);x.fillStyle=c;x.fill()}
 x.save();
 x.clip();
 x.strokeStyle='#ffffffaa';
 x.lineWidth=3;
 x.lineCap='round';
 for(let i=0;i<34;i++){
  const X=o.x+850+(i*67)%330,Y=o.y+20+(i*131)%(CH-60),q=Math.sin(t*.7+i)*6,z=.72+(i*53)%10/18,e=((i*29)%7-3)*.7,u=((i*41)%5-2)*.8;
  x.lineWidth=2.5+(i*17)%5*.3;
  x.beginPath();
  x.moveTo(X+q,Y);
  x.quadraticCurveTo(X+q+7*z+u,Y-5*z,X+q+14*z,Y+e*.5);
  x.quadraticCurveTo(X+q+21*z-u,Y+5*z+e,X+q+28*z,Y+e);
  x.stroke()
 }
 x.restore()
}
const mushS=c=>`<svg viewBox="-18 -30 36 36">${sha(12,4)}${so('M-5.5 0Q-4.5-8-4-15H4.5Q4.5-8 5.5 0Z','#FFF6E6','#C9A08A',2.4)}${so('M-14-9Q-13-25 0-25T14-9Z',c,dk2(c),2.6)}<circle cx="-5" cy="-16" r="2.4" fill="#fff"/><circle cx="5" cy="-14" r="2" fill="#fff"/></svg>`;
// 숲 갈래마다 다른 나무와 작은 것(버섯, 조개, 떨어진 귤, 꼬마 양). 귤숲과 양떼 언덕 그림은 00-new-woods.js
const treeA=(k,c,v=0,s)=>k==2?palmS(c):k>5?FOREST.tree[k-6](c,v,s):treeS(c,k==3,s,v),
twTree=(img,k,c,v,X,Y)=>{v||=0;const q=k==2?'p':k==3?'k':k>5?'n'+k+'_':'';img(art('t'+c+q+v,()=>treeA(k,c,v,0),68,106),X,Y,-34,-96,68,106)},
twTiny=(img,k,c,X,Y)=>{const i=k>5?Math.max(0,['#E8694F','#F2C25B','#B99BD0'].indexOf(c)):0;img(art('m'+(k>5?'#'+k+'_'+i:c+(k==2?'s':'')),()=>k==2?shellS(c):k>5?FOREST.tiny[k-6](i):mushS(c),36,36),X,Y,-18,-30,36,36)};
// 숲마다 다른 쉼터
const LAND=[
 ()=>`<path data-o="1" d="M-30-4L28-16M30-4L-28-16" fill="none" stroke="#8A5A34" stroke-width="11"/><path d="M0-14Q-30-22-18-48Q-12-40-8-44Q-10-66 6-78Q4-60 16-52Q30-30 0-14Z" fill="#F2914A" stroke="#C25A2E" stroke-width="3"/><path d="M0-16Q-14-24-4-42Q14-28 0-16Z" fill="#FFE08A"/><path d="M-76-11V-1Q-76 7 -60 7T-44-1V-11Z" fill="#96623F" stroke="#6B4028" stroke-width="3"/><ellipse data-n="1" cx="-60" cy="-11" rx="16" ry="7.500" fill="#D2A277" stroke="#6B4028" stroke-width="3.400"/><ellipse data-n="1" cx="-60" cy="-11" rx="7.500" ry="3.200" fill="none" stroke="#A8714B" stroke-width="2"/><path d="M44-11V-1Q44 7 60 7T76-1V-11Z" fill="#96623F" stroke="#6B4028" stroke-width="3"/><ellipse data-n="1" cx="60" cy="-11" rx="16" ry="7.500" fill="#D2A277" stroke="#6B4028" stroke-width="3.400"/><ellipse data-n="1" cx="60" cy="-11" rx="7.500" ry="3.200" fill="none" stroke="#A8714B" stroke-width="2"/>`,
 ()=>`<path data-o="1" d="M0 0Q3-22-1-48" fill="none" stroke="#A8714B" stroke-width="15"/><path d="${fuzz(0,-76,50,34,18,5,3)}" fill="#F7C6D0" stroke="#C98292" stroke-width="3"/><circle cx="-20" cy="-82" r="5" fill="#fff"/><circle cx="14" cy="-92" r="5" fill="#fff"/><circle cx="24" cy="-68" r="5" fill="#fff"/><path data-o="1" d="M-66-4v-14M-26-4v-14M-72-20h52" fill="none" stroke="#8A5A34" stroke-width="7"/>`,
 ()=>`<path d="M-40 2L-26-86" fill="none" stroke="#B98A5E" stroke-width="6"/><path d="M-84-62Q-74-108-24-110Q26-104 34-54Q22-64 10-55Q-2-66-14-58Q-26-68-38-60Q-50-70-62-61Q-74-70-84-62Z" fill="#F2857B" stroke="#B8574F" stroke-width="3"/><path d="M-24-109Q-46-92-38-60Q-26-68-14-58Q-4-90-24-109ZM-24-109Q-70-100-84-62Q-74-70-62-61Q-56-94-24-109ZM-24-109Q8-96 10-55Q22-64 34-54Q26-100-24-109Z" fill="#FFF6E6" opacity=".55"/><path d="M-8 2L4-18H40L48 2" fill="none" stroke="#B98A5E" stroke-width="5"/><path d="M-12-14L-2-34L10-20H44Q48-14 42-12H6Z" fill="#8FC9DE" stroke="#4F8CA8" stroke-width="3"/><path d="M52 4V-18H58V-24H63V-18H69V-24H74V-18H80V4Z" fill="#EBCB8B" stroke="#B9914F" stroke-width="3"/><path d="M62 4V-6Q66-12 70-6V4Z" fill="#B9914F"/>`,
 ()=>`<circle cy="-24" r="28" fill="#fff" stroke="#9DB6C6" stroke-width="3"/><circle cy="-66" r="21" fill="#fff" stroke="#9DB6C6" stroke-width="3"/><path d="M-18-50Q0-38 18-50L20-42Q0-30-20-42Z" fill="#E8694F" stroke="#A8412F" stroke-width="2.5"/><circle cx="-7" cy="-70" r="2.8" fill="#3A2430"/><circle cx="7" cy="-70" r="2.8" fill="#3A2430"/><path d="M0-64l14 4l-14 3Z" fill="#F09A4A"/><path d="M-19-80Q0-100 19-80Z" fill="#8FBAD6" stroke="#4D7594" stroke-width="3"/>`,
 ()=>`<path data-o="1" d="M-52 0V-60M52 0V-60" fill="none" stroke="#8A5A34" stroke-width="9"/><path d="M-66-58L-46-98H46L66-58Z" fill="#E58A7A" stroke="#A85A4C" stroke-width="3"/><path d="M-22-98L-32-58M22-98L32-58M0-98V-58" fill="none" stroke="#FFF1E2" stroke-width="7"/><path d="M-38-14H38V-4H-38Z" fill="#C99368" stroke="#8A5A34" stroke-width="3"/><circle cy="-40" r="8" fill="#FFE08A" stroke="#8A5A34" stroke-width="2.5"/>`,
 ()=>`<path d="M-76 0Q-40-46 0-46T76 0Z" fill="#7E8FC0" stroke="#56659A" stroke-width="3"/><path d="M0-104l9 20l22 2l-17 14l5 21l-19-11l-19 11l5-21l-17-14l22-2Z" fill="#FFE08A" stroke="#C99A3A" stroke-width="3" stroke-linejoin="round"/><circle cx="-44" cy="-20" r="3" fill="#FFF6D8"/><circle cx="40" cy="-16" r="3" fill="#FFF6D8"/>`,
 ...FOREST.land
];
const folkS=(h,kn)=>sheetOf(h.k,h.c,{hook:h.w?.[0]?.[2],cloth:h.cl,acc:ACCS[h.ac]?h.ac:'',yarn:h.w?.[0]?.[1]||'#C24D6B',len:14,knit:kn});
// 숲마다 늘 같은 자리에 나무와 꽃
// 퀴즈 팻말 자리: 왼쪽 아래 작은 숲 앞(집·우편함·빨랫줄·길과 떨어진 곳)
const QZP=[346,748];
const deco=new Map();
function decoOf(f){
 if(deco.has(f))return deco.get(f);
 const R=rnd(f*7+3),l=[],th=thm(f),c=cell(f),add=(t,x,y,o)=>l.push({t,x:c.x+x,y:c.y+y,...o}),tr=()=>({c:th.t[R()*3|0],v:l.length%3});
 lotsOf(f).forEach(([x,y],i)=>{
  const o=LOTS[i][0]==82||LOTS[i][0]==547?-54:54;
  add('tree',x+o,y-58-R()*8,tr());
  if(R()<.75)add('mush',x+(thk(f)>5?(o>0?-62:66):i%2?72:-60),y-52-R()*16,{c:pickR(R,['#E8694F','#F2C25B','#B99BD0'])});
  for(let j=0;j<2;j++)add('fl',x-50+R()*120,y+78+R()*8,{c:th.f[R()*2|0]})
 });
 add('sign',262,478);
 add('quiz',QZP[0],QZP[1]);
 add('land',645,400);
 // 왼쪽 아래 작은 숲: 왼쪽에 나무 셋, 가운데 벤치(tree.js WBP), 오른쪽에 퀴즈 팻말. 아랫집(자리 8)의 나무·지붕과 겹치지 않는 자리다
 add('tree',196,752,tr());
 add('tree',234,776,tr());
 add('tree',212,808,tr());
 add('fl',296,716,{c:th.f[0]});
 add('fl',316,746,{c:th.f[1]});
 add('fl',214,702,{c:th.f[0]});
 add('mush',292,752,{c:'#E8694F'});
 tr();/* 여기 있던 나무는 바로 옆집 나무와 겹쳐서 뺐다(빛깔 차례는 그대로) */
 add('tree',656,714,tr());/* 두 집 사이 나무: 왼쪽 집 주인이 서는 자리를 비켜 오른쪽으로 */
 for(let i=0;i<7;i++)add('fl',520+R()*110,690+R()*80,{c:th.f[i%2]});
 for(const x of[12,828])for(const y of x<99?[642]:[492,642])add('tree',x,y,tr());
 for(const y of[14,1112])for(const x of[356,484])add('tree',x,y,tr());
 if(th.sea)for(let i=l.length;i--;)if(l[i].x-c.x>SEAX-34)l.splice(i,1);
 if(deco.size>12)deco.delete(deco.keys().next().value);
 deco.set(f,l);
 return l
}
const pickR=(R,a)=>a[R()*a.length|0];
// 감춰 둔 빈 칸에는 푯말 대신 나무 한 그루와 꽃 몇 송이. 칸이 열리면 사라지고 푯말이 선다. 다른 나무처럼 그냥 지나다닐 수 있다
const lotWM=new Map();
function lotWild(x,f,s,l,I,img){
 let d=lotWM.get(f*12+s);
 if(!d){
  const th=thm(f),R=rnd(f*29+s*7+5),u=R()<.5?-1:1;
  d={c:th.t[R()*3|0],v:s%3,tx:u*(8+R()*14),ty:-6-R()*10,fl:[0,1,2].map(j=>[-u*(10+R()*34)+(j==2?u*52:0),6+R()*22,th.f[R()*2|0]])};
  if(lotWM.size>200)lotWM.clear();
  lotWM.set(f*12+s,d)
 }
 const X=l.x+d.tx,Y=l.y+d.ty;
 I.push([Y,()=>twTree(img,thk(f),d.c,d.v,X,Y)]);
 for(const[a,b,c]of d.fl)I.push([l.y+b,()=>hwFl(x,l.x+a,l.y+b,c)])
}
/* 새 이웃: 우리 숲에 못 보던 집이 생기면 사흘 동안 이름표를 달고, 코코가 한 번 알려 준다. 들러 보면 이름표를 뗀다.
   S.nb = {f: 숲, l: 이미 아는 집, w: 아직 안 들른 새 집 [{i, n, t, k: 코코가 말했음}]} */
const nbL=()=>S.nb?.f==S.town?.f?(S.nb?.w||[]).filter(q=>Date.now()-q.t<2592e5):[],
nbIs=h=>!h.bot&&nbL().some(q=>q.i==h.id);
function nbSee(l){
 const o=S.nb,P=l.filter(h=>!h.bot&&h.id!=S.town.id);
 // 처음이거나 내가 막 이사 왔으면, 지금 있는 집은 다 아는 집으로 친다
 if(o?.f!=S.town.f){S.nb={f:S.town.f,l:P.map(h=>h.id),w:[]};return save()}
 const nw=P.filter(h=>!o.l.includes(h.id));
 if(!nw.length)return;
 o.l=[...o.l,...nw.map(h=>h.id)].slice(-60);
 o.w=[...nbL(),...nw.filter(h=>!tkNo(h.id)).map(h=>({i:h.id,n:h.n,t:Date.now()}))].slice(-11);
 save()
}
const nbHi=i=>{if(!S.nb?.w?.some(q=>q.i==i))return;S.nb.w=S.nb.w.filter(q=>q.i!=i);save()};
// 숲의 집 목록. 집이나 모습이 바뀌면 서버가 바로 알려 준다(live.js 의 d.u 가 at 을 0으로 만든다). 그 알림을 받을 수 있는 동안
// (lw: 이 목록을 받을 때의 연결이 그대로 이어지고 내 자리를 알렸다, woodLv)에는 90초마다가 아니라 연결 확인 박자(T.wb, live.js 의 lvTick)에 맞춰 3분마다만 다시 받는다(박자가 안 오면 5분).
// 알림을 못 받는 때는 예전처럼 90초마다
const woodLv=()=>{const s=typeof LV!='undefined'&&LV.ws;return s&&typeof campsLv=='function'&&campsLv(s)?s:null};
async function wood(f,force){
 const w=T.woods.get(f),n=Date.now(),a=w?n-w.at:1e12,s=woodLv();
 if(!force&&(T.ask[f]>n||(w&&w.lw&&w.lw===s?a<170000||a<300000&&n-(T.wb||0)>4000:a<90000)))return;
 T.ask[f]=n+9000;
 try{
  const r=await api('wood?f='+f);
  T.last=Math.max(8,r.last);
  T.err=0;
  T.woods.set(f,{at:Date.now(),m:new Map(r.l.map(h=>[h.s,h])),lw:s&&woodLv()===s?s:null});
  for(const h of r.l)h.lv?LV.aw.add(h.id):LV.m.has(h.id)||LV.aw.delete(h.id);
  if(S.town?.f==f)nbSee(r.l);
  if(T.woods.size>14)T.woods.delete(T.woods.keys().next().value);
  if(S.town){twDot(r.gift);palN(r.rq);palCnt(r.fn);T.ml=(r.ml||0)+fmNew()}
 }catch(e){T.err=1;if(!T.told){T.told=1;oops(e)}}
}
const twDot=n=>{T.gift=n;$('.twb .pri .dot')?.toggleAttribute('hidden',!(n>(S.town?.gs||0)))};
const boardD=(x,t,X,Y,z=13,bg='#F4DDB4',ed='#A8714B')=>{const W=Math.max(54,t.length*z*1.1+22)+28,H=z+15+26+20;twSp(x,'b'+t+'|'+z+bg+ed+'|'+X+'|'+Y,X,Y,-W/2,-H+8,W,H,g=>boardD0(g,t,X,Y,z,bg,ed))},
boardD0=(x,t,X,Y,z,bg,ed)=>{
 x.font=`700 ${z}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo","Hiragino Sans",sans-serif`;
 const w=Math.max(54,x.measureText(t).width+22),h=z+15,T0=Y-26-h;
 x.fillStyle='#4d3a4a33';
 x.beginPath();
 x.ellipse(X,Y,20,5,0,0,7);
 x.fill();
 const b=hwBd(Math.round(w),h,(Math.abs(X*3+Y*7)|0)%4),C={F:bg,H:mix(bg,'#ffffff',.55),I:mix(ed,DINK,.72),D:DINK,P:'#8A5A34'};
 x.save();
 x.translate(X,Y);
 crPut(x,b.p,C);
 x.translate(0,T0+h/2-Y);
 x.rotate(Math.sin(X*.7+Y)*.045);
 crPut(x,b.b,C);
 x.fillStyle='#5A3650';
 x.textAlign='center';
 x.textBaseline='middle';
 x.fillText(t,0,z*.06);
 x.restore()
};
// 지도 글자의 너비: 글자마다 한 번만 재고 크기만 곱한다. 손가락으로 확대하는 동안은 장면마다 글자 크기가 달라서, 그때마다 다시 재면 끊긴다
const TXF='"Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif',TXW=new Map(),
txW=(x,t,z,g=700)=>{
 let w=TXW.get(g+t);
 if(w==null){x.font=`${g} 64px ${TXF}`;w=x.measureText(t).width/64;if(TXW.size>500)TXW.clear();TXW.set(g+t,w)}
 return w*z
};
document.fonts?.addEventListener?.('loadingdone',()=>TXW.clear());
// 이름표: 글자는 그리는 값이 비싸다. 같은 이름표는 한 번만 그려 두고 붙인다
const pill=(x,k,t,X,y,z=15,bg='#FFFAF5',fg='#5A3650')=>{
 if(k!=T.u*T.d||!spOk(x,k))return pill0(x,k,t,X,y,z,bg,fg);
 const key=t+'|'+z+bg+fg;
 let c=PLC.get(key);
 if(!c){
  if(PLC.size>300)PLC.clear();
  c=document.createElement('canvas');c.width=Math.ceil((txW(x,t,z*.86)+18)*k)+2;c.height=Math.ceil(z*1.6*k)+2;
  pill0(c.getContext('2d'),k,t,c.width/2/k,c.height/2/k,z,bg,fg);PLC.set(key,c)
 }
 x.drawImage(c,Math.round(X*k-c.width/2),Math.round(y*k-c.height/2))
},
pill0=(x,k,t,X,y,z,bg,fg)=>{
 const w=txW(x,t,z*.86)+18;
 x.font=`700 ${z*.86*k}px ${TXF}`;
 x.fillStyle=bg;
 x.beginPath();
 x.roundRect((X-w/2)*k,(y-z*.8)*k,w*k,z*1.6*k,z*.8*k);
 x.fill();
 x.fillStyle=fg;
 x.textAlign='center';
 x.textBaseline='middle';
 x.fillText(t,X*k,(y+z*.05)*k)
};
function twSize(){
 const c=$('.town canvas');
 if(!c)return null;
 const w=c.clientWidth,h=c.clientHeight,d=Math.min(2,Math.max(1.5,devicePixelRatio||1)),W=Math.round(w*d),H=Math.round(h*d);
 if(!W)return null;
 if(c.width!=W||c.height!=H){c.width=W;c.height=H}T.z||=S.opt.zm||1;
 const u0=Math.min(w,460)/390;
 T.u0=u0;
 T.u=u0*T.z;
 T.ox=(w/T.u-390)/2;
 T.vh=h/T.u;
 T.d=d;
 T.vw=w/T.u;
 const q=Math.min(3.2,u0*d*1.25);
 if(T.q!=q){T.q=q;tArt.clear()}return c
}
// 카메라가 갈 수 있는 끝. 지도 바깥(빽빽한 숲)이 조금 보일 만큼만 남긴다
const clampCam=dt=>{
 const L=[],R=fAt(2,Math.floor((T.cy+T.vh/2)/CH));
 for(const[a0,sz,view,e]of[[-140/* 구석 집이 작은 지도에 깔리지 않게 바깥까지 보여준다 */,COLS*CW,T.vw,isWood(R)&&thm(R).sea?150:110],[rowLo()*CH-210,(rowHi()+1)*CH,T.vh,96]]){
  let a=a0,m=sz-view+e;
  if(m<a)a=m=(a+m)/2;
  L.push(a,m)
 }
 // 한계선이 바뀌면(바닷가 줄로 넘어갈 때) 천천히 따라간다
 const o=T.L,
 p=T.Lm,
 far=!o||!dt||!p||p[2]!=T.vw||p[3]!=T.vh||Math.hypot(T.me.x-p[0],T.me.y-p[1])>160||Math.hypot(T.cx-p[4],T.cy-p[5])>400,
 e=far?1:Math.min(1,dt*4.5);
 T.L=far?L:L.map((v,i)=>o[i]+(v-o[i])*e);
 for(const[c,v,k]of[['cx','vx',0],['cy','vy',2]]){const a=T.L[k],m=T.L[k+1];if(T[c]<a){T[c]=a;T[v]=T['f'+c[1]]=0}else if(T[c]>m){T[c]=m;T[v]=T['f'+c[1]]=0}}
 if(T.drag||far)T.fx=T.fy=0;
 T.Lm=[T.me.x,T.me.y,T.vw,T.vh,T.cx,T.cy]
};
// 집과 쉼터는 뚫고 지나가지 못한다
const LANDB=[[34,-22,2],[18,-22,2],[62,-40,2],[28,-26,2],[46,-24,2],[56,-28,2],...FOREST.box];
function blocked(X,Y){
 const f=cellAt(X,Y);
 if(f<0)return pkBlock(X,Y);
 if(!isWood(f))return true;
 const c=cell(f),x=X-c.x,y=Y-c.y;
 if(thm(f).sea&&x>SEAX-16)return true;
 {const l=lotsOf(f);for(let i=0;i<12;i++){const[a,b]=l[i];if(Math.abs(x-a)<56&&y>b-50&&y<b+3)return!!T.woods.get(f)?.m.has(i)}}
 const L=LANDB[thk(f)];
 return Math.abs(x-645)<24&&y>384&&y<406||Math.abs(x-645)<L[0]&&y>298+L[1]&&y<298+L[2]
}
let grassP=null;
/* ---------- 낙서 손맛: 여는 화면과 같은 그림체로 마을 그림을 바꾼다 ----------
   마을 그림은 SVG 글 → bake() 로 구워 쓰므로, 굽기 직전에 글만 바꾼다(dood). 크기·자리·누르는 곳·그림 열쇠는 그대로.
   먹선은 굵고 살짝 삐뚤게, 색칠은 선에서 조금 어긋나게, 그 위에 크레파스 결. bake 가 아는 것(path·g·clip-path)만 쓴다 */
const DINK='#4A3B40',
// 굽기 전에 손맛을 입힐 그림 열쇠 (집·중앙나무·주운 것·코코는 만드는 쪽에서 직접 입힌다)
DOK=/^(t#|m#|y\d|mb|bench|plamp|bk|ce|pkb|w)/;
let ddN=0;
// o.m: 모양은 그대로 두고 먹선만 굵게(코코) / o.k: 먹선 굵기 곱 / o.c: 먹색을 섞는 양(기본 .72) / o.h==0: 크레파스 결 없이
// o.x: 크레용으로 다시 긋는다(지도 그림). 길을 잘게 펴서 느리게 출렁이게 하고, 굵기가 조금씩 다른 먹선과 빗금을 얹는다. data-o 가 붙은 굵은 줄(나무 줄기·기둥)은 먹 테두리를 두른다
function dood(svg,K='',o={}){
 let h=7;for(const c of K+svg.length)h=Math.imul(h^c.charCodeAt(0),16777619);
 const R=rnd(h),NS='http://www.w3.org/2000/svg',
 root=new DOMParser().parseFromString(svg.replace('<svg ','<svg xmlns="'+NS+'" '),'image/svg+xml').documentElement,
 vb=(root.getAttribute('viewBox')||'0 0 100 100').split(/[ ,]+/).map(Number),
 A=Math.max(.45,Math.min(1.15,vb[2]/115)),ik=o.k||1,ic=o.c??.72,
 up=(e,k)=>{for(let p=e;p&&p.getAttribute;p=p.parentNode){const v=p.getAttribute(k);if(v!=null)return v}return null},
 mk=(t,q)=>{const e=root.ownerDocument.createElementNS(NS,t);for(const k in q)e.setAttribute(k,q[k]);return e},
 // 안쪽에서 줄여 그린 것(scale)은 그만큼 선을 덜 굵게: 작은 그림이 먹선에 묻히지 않는다
 zoom=e=>{let z=1;for(let p=e;p&&p!=root;p=p.parentNode){const m=/scale\(([\d.]+)/.exec(p.getAttribute?.('transform')||'');if(m)z*=+m[1]}return z},
 // 좌표마다 조금씩 흔든다. 호(a)는 깃발 숫자가 있어 건드리지 않는다
 jit=(d,m)=>/[aA]/.test(d)?d:d.replace(/-?\d*\.?\d+/g,v=>(+v+(R()-.5)*2*m).toFixed(1)),
 // 동그라미·타원은 삐뚤한 고리로, 네모는 모서리 둥근 길로
 ring=(cx,cy,rx,ry)=>{
  const n=9,p=[];
  for(let i=0;i<n;i++){const t=i/n*6.2832+.4;p.push([cx+Math.cos(t)*rx*(1+(R()-.5)*.06),cy+Math.sin(t)*ry*(1+(R()-.5)*.06)])}
  const m=(i,j)=>((p[i][0]+p[j][0])/2).toFixed(1)+' '+((p[i][1]+p[j][1])/2).toFixed(1);
  let d='M'+m(n-1,0);
  for(let i=0;i<n;i++)d+='Q'+p[i][0].toFixed(1)+' '+p[i][1].toFixed(1)+' '+m(i,(i+1)%n);
  return d+'Z'
 },
 box=(x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);return r?`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`:`M${x} ${y}H${x+w}V${y+h}H${x}Z`},
 // 크레용으로 다시 긋기. 다 했으면 1, 못 하는 모양이면 0(옛 방식으로)
 hX=(e,f,s,w)=>{
  const t=e.localName,N=k=>+e.getAttribute(k)||0,hs=s&&s!='none',fl=f&&f!='none';
  if(e.hasAttribute('stroke-dasharray')||hs&&e.hasAttribute('opacity'))return 0;
  if(!hs&&(!fl||e.hasAttribute('opacity')||e.hasAttribute('fill-opacity')))return 1;   // 그림자·비치는 것은 그대로
  let S;
  if(t=='path')S=hFlat(e.getAttribute('d')||'');
  else if(t=='rect')S=hFlat(box(N('x'),N('y'),N('width'),N('height'),N('rx')));
  else{const rx=t=='circle'?N('r'):N('rx'),ry=t=='circle'?N('r'):N('ry');if(rx<1.6)return 1;S=[{p:crRing(N('cx'),N('cy'),rx,ry,Math.max(9,Math.ceil((rx+ry)*1.1))),z:1}]}
  if(!S||!S.length)return 0;
  let a0=1e9,b0=1e9,a1=-1e9,b1=-1e9;
  for(const q of S)for(const[x,y]of q.p){a0=Math.min(a0,x);a1=Math.max(a1,x);b0=Math.min(b0,y);b1=Math.max(b1,y)}
  const z=zoom(e),u=1/Math.max(z,.25),dg=Math.hypot(a1-a0,b1-b0)*z,am=Math.min(1.35,.15+dg*.034,fl?.22+Math.min(a1-a0,b1-b0)*z*.06:.6)*u*(hs?1:.6),g=Math.max(7,fl?Math.min(24,dg*.45):Math.min(44,dg*.8))*u,st=Math.max(.7,Math.min(2.4,dg*.08))*u,
  G=mk('g',{'data-cr':'1','stroke-linecap':'round','stroke-linejoin':'round'}),
  W=S.map(q=>({z:q.z,p:q.p.length<3?q.p:hwob(q.p,q.z,R,am,g,st)})),
  put=(q,wd,c)=>{const[C,d]=crInkD(q.p,q.z,wd,R,.1*u,Math.max(.9,Math.min(1.7,wd*.5))*u);if(C)G.append(mk('path',{d:C,fill:'none',stroke:c,'stroke-width':(wd*.8).toFixed(1)}),mk('path',{d,fill:c,stroke:'none'}))};
  for(const k of['transform','opacity'])if(e.hasAttribute(k))G.setAttribute(k,e.getAttribute(k));
  if(fl){
   G.append(mk('path',{d:W.map(q=>crD(q.p,1)).join(''),fill:f,stroke:'none'}));
   if(hs&&o.h!==0&&/^#[0-9a-f]{6}$/i.test(f)&&w>=2.3&&vb[2]>40&&z>=.6&&dg>16){
    const lum=(parseInt(f.slice(1,3),16)*3+parseInt(f.slice(3,5),16)*6+parseInt(f.slice(5,7),16))/2550,c=mix(f,'#ffffff',lum<.5?.2:.45);
    for(const q of W)if(q.p.length>5){const H=crHatD(q.p,R,1.5*u,8);if(H[0])G.append(mk('path',{d:H[0],fill:'none',stroke:c,'stroke-width':(.9*u).toFixed(1)}));if(H[1])G.append(mk('path',{d:H[1],fill:'none',stroke:c,'stroke-width':(1.4*u).toFixed(1)}))}
   }
  }
  if(hs){
   const a=A/Math.max(z,.6)*(z<1?.75:1),wd=fl?Math.max(w*1.4*(z<1?.8:1),Math.min(3.3*a,w<2.3?w*1.7:99)):w*1.08,c=fl?mix(s,DINK,ic):s;
   for(const q of W){if(!fl&&e.hasAttribute('data-o'))put(q,wd+3.2*u,mix(s,DINK,.76));put(q,wd,c)}
  }
  e.replaceWith(G);
  return 1
 };
 for(const e of[...root.querySelectorAll('path,circle,ellipse,rect')]){
  if(e.closest('defs,clipPath,[data-cr]'))continue;
  const f=e.getAttribute('fill'),N=k=>+e.getAttribute(k)||0,t=e.localName,big=t=='circle'&&N('r')>=12&&!e.hasAttribute('opacity')&&/^#[0-9a-f]{6}$/i.test(f||'');
  // 선 없이 칠만 한 큰 동그라미(실뭉치 나무)는 테두리를 만들어 준다
  let s=e.getAttribute('stroke'),w=+up(e,'stroke-width')||0;
  if((!s||s=='none')&&big&&!o.m){s=mix(f,'#5a3040',.45);w=2.6}
  if(o.x&&hX(e,f,s,w))continue;
  if(!s||s=='none')continue;                       // 그림자·눈·볼처럼 선 없는 것은 그대로
  const z=zoom(e),a=A/Math.max(z,.6)*(z<1?.75:1),fl=f&&f!='none';
  if(o.m||e.hasAttribute('data-n')){
   // 먹선만: 윤곽(칠한 것, 고리, 굵은 줄)의 선 색과 굵기만 바꾼다. 가는 표정 선은 그대로
   if(!o.m){e.setAttribute('stroke',mix(s,DINK,ic));e.setAttribute('stroke-linecap','round');continue}
   if(fl||t!='path'||w>=3){e.setAttribute('stroke',mix(s,DINK,ic));e.setAttribute('stroke-width',Math.max(w*1.15,2.6*A*ik).toFixed(1));e.setAttribute('stroke-linecap','round');e.setAttribute('stroke-linejoin','round')}
   continue
  }
  let d=t=='path'?e.getAttribute('d'):t=='rect'?box(N('x'),N('y'),N('width'),N('height'),N('rx')):null;
  if(!d){
   const rx=t=='circle'?N('r'):N('rx'),ry=t=='circle'?N('r'):N('ry');
   if(rx<3.2)continue;
   d=ring(N('cx'),N('cy'),rx,ry)
  }
  const p=mk('path',{});
  for(const k of['transform','opacity','stroke-dasharray'])if(e.hasAttribute(k))p.setAttribute(k,e.getAttribute(k));
  if(fl){
   // 색 층: 선에서 살짝 어긋난 칠 + 크레파스 결
   const fd=jit(d,a*1.3),g=mk('g',{transform:`translate(${(a*1.3).toFixed(1)} ${(a*.9).toFixed(1)})`});
   for(const k of['transform','opacity'])if(e.hasAttribute(k)){const q=mk('g',{});q.setAttribute(k,e.getAttribute(k));q.append(g);e.before(q)}
   if(!g.parentNode)e.before(g);
   g.append(mk('path',{d:fd,fill:f}));
   if(o.h!==0&&/^#[0-9a-f]{6}$/i.test(f)&&w>=2.3&&vb[2]>40&&z>=.6){
    const id=++ddN,c=mk('clipPath',{id:'dd'+id}),lum=(parseInt(f.slice(1,3),16)*3+parseInt(f.slice(3,5),16)*6+parseInt(f.slice(5,7),16))/2550;
    c.append(mk('path',{d:fd}));
    let l='';
    for(let x=vb[0]-vb[3];x<vb[0]+vb[2];x+=7*A+R()*4*A)l+=`M${x.toFixed(1)} ${vb[1]+vb[3]}L${(x+vb[3]*.9).toFixed(1)} ${vb[1]}`;
    const q=mk('g',{'clip-path':`url(#dd${id})`,opacity:'.5'});
    q.append(mk('path',{d:l,fill:'none',stroke:mix(f,'#ffffff',lum<.5?.2:.42),'stroke-width':(3.2*A).toFixed(1),'stroke-linecap':'round'}));
    g.append(c,q)
   }
   // 먹선 층
   for(const[k,v]of Object.entries({d:jit(d,a),fill:'none',stroke:mix(s,DINK,ic),'stroke-width':Math.max(w*1.4*(z<1?.8:1)*Math.min(1,ik),Math.min(3.3*a*ik,w<2.3?w*1.7:99)).toFixed(1),'stroke-linecap':'round','stroke-linejoin':'round'}))p.setAttribute(k,v);
   p.removeAttribute('opacity')
  }else{for(const[k,v]of Object.entries({d:jit(d,a*.8),fill:'none',stroke:s,'stroke-linecap':'round','stroke-linejoin':'round'}))p.setAttribute(k,v);if(e.hasAttribute('stroke-width'))p.setAttribute('stroke-width',(w*1.12).toFixed(1))}
  if(fl&&e.hasAttribute('opacity')){const q=mk('g',{opacity:e.getAttribute('opacity')});e.before(q);q.append(p);e.remove()}else e.replaceWith(p)
 }
 return new XMLSerializer().serializeToString(root).replace(' xmlns="'+NS+'"','')
}
// 화면에 바로 넣는 그림(<svg> 껍데기 없이 쓰는 곳)용
const doodIn=(inner,vb,K,o)=>dood(`<svg viewBox="${vb}">${inner}</svg>`,K,o).replace(/<\/?svg[^>]*>/g,'');
// 집 여섯과 느린이 집: 여는 화면의 털모자 집과 한 마을로 보이게 처음부터 그렸다. 납작 통통한 큰 덩어리 두세 개, 크림 뜨개 단, 작은 창 하나, 둥근 갈색 문, V 코 무늬
// 키·viewBox(-66 -152 132 168)·문 자리(가운데 아래)는 옛 그림과 같다. c 는 고른 집 색
const HDP={
 cr:c=>mix(c,'#FFF6E6',.84),
 // 작은 창: 흔들지 않는다(data-n). 불 켜면 노랑
 win:(x,y,r,lit,d)=>`<circle data-n="1" cx="${x}" cy="${y}" r="${r}" fill="${lit?'#FFE08A':'#8FA6B8'}" stroke="${d}" stroke-width="3.4"/><path data-n="1" d="M${x} ${y-r+1.5}v${2*r-3}M${x-r+1.5} ${y}h${2*r-3}" fill="none" stroke="${d}" stroke-width="2.2"/>`,
 door:(x=0,h=39)=>so(`M${x-14} 0V${17-h}Q${x-14} ${-h} ${x} ${-h}T${x+14} ${17-h}V0Z`,'#B9774A',dk2('#A8714B',.4))+`<circle cx="${x+7}" cy="-17" r="2.6" fill="#FFE9B0"/>`,
 // V 코 무늬
 vs:(l,col)=>`<path d="${l.map(([x,y])=>`M${x} ${y}l7 10l8-11`).join('')}" fill="none" stroke="${col}" stroke-width="4"/>`,
 // 크림 뜨개 단: 둥근 띠와 세로 골
 band:(w,y,h,c,d,rib)=>so(`M${-w+h/2} ${y-h}H${w-h/2}Q${w} ${y-h} ${w} ${y-h/2}T${w-h/2} ${y}H${-w+h/2}Q${-w} ${y} ${-w} ${y-h/2}T${-w+h/2} ${y-h}Z`,HDP.cr(c),d)+`<path d="${rib.map(q=>`M${q} ${y-h+7}v${h-14}`).join('')}" fill="none" stroke="${mix(c,d,.35)}" stroke-width="3.2"/>`
},
HD=[
 // 0 모자 집
 (c,lit)=>{const d=dk2(c),P=HDP;return so('M-50-22C-60-72-40-106 0-108S60-72 50-22Z',c,d)+P.vs([[-9,-90],[22,-68]],dk2(c,.3))+P.band(60,0,34,c,d,[-45,-32,-20,20,32,45])+P.door()+P.win(-27,-61,11,lit,d)+`<circle cx="3" cy="-123" r="16" fill="${P.cr(c)}" stroke="${d}" stroke-width="3"/>`},
 // 1 도토리 집: 고른 색 깍지 모자 + 크림 단 + 통통한 알
 (c,lit)=>{const d=dk2(c),P=HDP,n='#DDAE74',nd='#7A4A28';return`<path d="M0-122Q0-136 9-141" fill="none" stroke="${nd}" stroke-width="5"/>`+so('M-45-52C-52-22-32 0 0 0S52-22 45-52Z',n,nd)+so('M-55-62C-62-100-36-124 0-124S62-100 55-62Z',c,d)+P.vs([[-34,-88],[-8,-104],[20,-90]],dk2(c,.3))+P.band(60,-44,26,c,d,[-44,-30,-16,16,30,44])+P.door(0,37)+P.win(-28,-21,9.5,lit,nd)},
 // 2 소라 집: 한쪽으로 기운 뾰족 소라, 감긴 줄 둘, 크림 입술
 (c,lit)=>{const d=dk2(c),P=HDP;return so('M-52-20C-58-58-34-80-18-94C-8-106 0-124 14-142C18-122 26-106 36-92C58-74 58-44 52-20Z',c,d)+`<path d="M-17-95Q8-84 31-97M-40-66Q4-46 50-68" fill="none" stroke="${P.cr(c)}" stroke-width="6"/>`+P.vs([[-38,-50],[24,-52]],dk2(c,.3))+P.band(60,0,30,c,d,[-45,-32,-20,20,32,45])+P.door(0,37)+P.win(-3,-63,10,lit,d)},
 // 3 버섯 집: 넓은 갓에 크림 점, 크림 골지 기둥
 (c,lit)=>{const d=dk2(c),P=HDP,k=P.cr(c);return so('M-36-50C-42-14-38 0-26 0H26C38 0 42-14 36-50Z',k,d)+`<path d="M-26-36v24M26-36v24" fill="none" stroke="${mix(c,d,.35)}" stroke-width="3.2"/>`+so('M-62-52C-66-108-36-132 0-132S66-108 62-52Q0-36-62-52Z',c,d)+[[-40,-74,8],[30,-108,7],[44,-70,9],[-6,-116,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${k}"/>`).join('')+P.vs([[2,-66]],dk2(c,.3))+P.door(0,37)+P.win(-12,-90,10.5,lit,d)},
 // 4 별밤 집: 밤색 둥근 지붕에 별 셋, 꼭대기에 초승달
 (c,lit)=>{const n=mix(c,'#2E2A5C',.55),d='#2B2547',P=HDP,st=(x,y,r)=>`<path d="M${x} ${y-r}Q${x+r*.2} ${y-r*.2} ${x+r} ${y}Q${x+r*.2} ${y+r*.2} ${x} ${y+r}Q${x-r*.2} ${y+r*.2} ${x-r} ${y}Q${x-r*.2} ${y-r*.2} ${x} ${y-r}Z" fill="#FFE9A0"/>`;return so('M-50-22C-60-72-40-108 0-110S60-72 50-22Z',n,d)+st(-4,-88,8)+st(30,-66,6.5)+st(-36,-44,5)+st(10,-50,4)+P.band(60,0,34,c,dk2(c),[-45,-32,-20,20,32,45])+P.door()+P.win(-27,-64,10.5,lit,d)+so('M-6-146C-22-142-24-118-6-112C2-110 12-114 16-121C4-118-6-126-6-146Z','#FFE08A','#B98426')},
 // 5 털실 성: 몸통 하나에 털실공 지붕 셋. 공 테두리는 무늬 위에 한 선으로
 (c,lit)=>{const d=dk2(c),P=HDP,B=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/><path d="M${x-r*.62} ${y-r*.25}Q${x} ${y-r*.75} ${x+r*.6} ${y-r*.3}M${x-r*.66} ${y+r*.25}Q${x} ${y-r*.3} ${x+r*.66} ${y+r*.2}" fill="none" stroke="${mix(f,'#ffffff',.55)}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${mix(dk2(f,.4),DINK,.6)}" stroke-width="3.6"/>`;return B(-36,-86,18,'#A9CFE8')+B(36,-86,18,'#C9B6EA')+so('M-52-8V-56Q-52-66-42-66H42Q52-66 52-56V-8Q52 0 44 0H-44Q-52 0-52-8Z',mix(c,'#ffffff',.3),d)+P.vs([[-43,-36]],dk2(c,.25))+`<path d="M0-124V-146" fill="none" stroke="#B9832B" stroke-width="3.4"/>`+so('M1-146L17-140L1-134Z','#F6D480','#B9832B')+B(0,-102,23,'#F6D480')+P.band(58,-50,24,c,d,[-42,-28,-14,14,28,42])+P.door(0,37)+P.win(29,-24,9.5,lit,d)},
  // 6 달팽이집: 느린이 등의 실뭉치 껍데기 그대로. 느린이만 산다(꾸미기의 집 모양에는 없다)
  (c,lit)=>{const d=dk2(c),P=HDP,L=(p,s,w)=>`<path d="${p}" fill="none" stroke="${s}" stroke-width="${w}"/>`,
  y='M-12-108C-21-127-15-146 2.5-146C20-146 23-127 10.5-125.6A7.6 7.6 0 0 1 2.6-132.8';
  return so('M50-20C51-26 55-32 55-62S30-117-1-117S-57-97-57-66S-32-15-1-15H50Z',c,d)
  +L('M-46-83C-41-96-29-106-12-108M-34-83C-31-90-26-95-19-98M36-95C46-81 49-59 44-39',dk2(c,.28),2.8)
  +L('M28-26C28-41 35-50 35-70C35-88 23-100 7-100C-9-100-21-90-21-76C-21-61-10-49.5 4-49.5C17-49.5 26-59 26-73C26-83 18-89.5 8-89.5C-2-89.5-9-84-9-75.5C-9-67-3-61.5 5-61.5A8.5 8.5 0 0 0 7.5-78.5',mix(dk2(c,.45),DINK,.5),3.7)
  +so('M-38-30C-46-24-48-13-56-10C-65-7-64 0-55 0H47Q61 0 61-15T47-30Z',P.cr(c),d)
  +L('M-45-14v7M-33-22v15M-20-23v16M20-23v16M33-23v16M46-22v14',mix(c,d,.35),3.2)
  +P.door(0,37)+P.win(-39,-66,9.8,lit,d)+L(y,mix(d,DINK,.72),9.4)+L(y,c,3.5)}
],
// 창 자리: 밤 불빛이 나는 곳
HDW=[[-27,-61],[-28,-21],[-3,-63],[-12,-90],[-27,-64],[29,-24],[-39,-66]],
hutD=(c,lit,ho=0)=>`<svg viewBox="-66 -152 132 168">${sha(62,11)}${(HD[ho]||HD[0])(c,lit)}</svg>`,
hutDS=(c,lit,ho)=>dood(hutD(c,lit,ho),'h'+c+lit+ho);
/* ---------- 지도 손맛 ----------
   길·풀·팻말·꽃·깔개를 크레용으로 손으로 그린 듯: 선이 살짝 삐뚤고 굵기가 조금씩 다르다.
   모양은 자리와 번호로 정한 씨앗에서 처음 한 번만 만들어 두고(Path2D) 프레임마다 그대로 쓴다. 그래서 선이 떨리지 않고 느려지지도 않는다.
   선과 결은 꼬물이·실뭉치와 같은 도구(crL·crW·crInkD·crCv·crHatD)로 만든다 */
// 점들을 st 간격으로 펴고, g 간격으로 a 만큼 느리게 출렁이게 한다(손이 살짝 빗나간 선)
const hwob=(p,z,r,a,g=24,st=3)=>{
 const Q=crL(p,z,st),n=Q.length;
 if(n<3)return Q;
 const W=crW(n,g/st,r,z),V=crW(n,g*.37/st,r,z);
 return Q.map((q,i)=>{const u=Q[z?(i+n-1)%n:Math.max(0,i-1)],v=Q[z?(i+1)%n:Math.min(n-1,i+1)],x=v[0]-u[0],y=v[1]-u[1],l=Math.hypot(x,y)||1,o=(W(i)+V(i)*.35)*a;return[q[0]-y/l*o,q[1]+x/l*o]})
};
// SVG 길(d)을 촘촘한 점으로 편다: [{p:[[x,y]…],z:닫힘}]. 모르는 글자가 있으면 null
function hFlat(d){
 const T=d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g)||[],S=[];
 let i=0,c='',x=0,y=0,sx=0,sy=0,px=0,py=0,P=null,pc='';
 const n=()=>+T[i++],
 go=()=>{if(!P){P=[[x,y]];S.push({p:P,z:0})}},
 ln=(X,Y)=>{go();const k=Math.max(1,Math.ceil(Math.hypot(X-x,Y-y)/3));for(let j=1;j<=k;j++)P.push([x+(X-x)*j/k,y+(Y-y)*j/k]);x=X;y=Y},
 cb=(a,b,e,f,X,Y)=>{go();const k=Math.max(2,Math.ceil((Math.hypot(a-x,b-y)+Math.hypot(e-a,f-b)+Math.hypot(X-e,Y-f))/2.5)),x0=x,y0=y;for(let j=1;j<=k;j++){const t=j/k,u=1-t;P.push([u*u*u*x0+3*u*u*t*a+3*u*t*t*e+t*t*t*X,u*u*u*y0+3*u*u*t*b+3*u*t*t*f+t*t*t*Y])}x=X;y=Y},
 arc=(rx,ry,ph,fa,fs,X,Y)=>{
  rx=Math.abs(rx);ry=Math.abs(ry);
  if(!rx||!ry)return ln(X,Y);
  go();
  ph*=Math.PI/180;
  const co=Math.cos(ph),si=Math.sin(ph),dx=(x-X)/2,dy=(y-Y)/2,x1=co*dx+si*dy,y1=co*dy-si*dx,L=x1*x1/(rx*rx)+y1*y1/(ry*ry);
  if(L>1){rx*=Math.sqrt(L);ry*=Math.sqrt(L)}
  const s=(fa!=fs?1:-1)*Math.sqrt(Math.max(0,(rx*rx*ry*ry-rx*rx*y1*y1-ry*ry*x1*x1)/(rx*rx*y1*y1+ry*ry*x1*x1||1))),c1=s*rx*y1/ry,c2=-s*ry*x1/rx,cx=co*c1-si*c2+(x+X)/2,cy=si*c1+co*c2+(y+Y)/2,a0=Math.atan2((y1-c2)/ry,(x1-c1)/rx);
  let da=Math.atan2((-y1-c2)/ry,(-x1-c1)/rx)-a0;
  if(fs&&da<0)da+=Math.PI*2;
  if(!fs&&da>0)da-=Math.PI*2;
  const k=Math.max(2,Math.ceil(Math.abs(da)*Math.max(rx,ry)/2.5));
  for(let j=1;j<=k;j++){const t=a0+da*j/k,u=rx*Math.cos(t),v=ry*Math.sin(t);P.push([cx+u*co-v*si,cy+u*si+v*co])}
  x=X;y=Y
 };
 while(i<T.length){
  if(/[a-zA-Z]/.test(T[i]))c=T[i++];
  const r=c>='a',C=c.toUpperCase(),ox=r?x:0,oy=r?y:0;
  if(C=='M'){x=n()+ox;y=n()+oy;sx=x;sy=y;P=null;go();c=r?'l':'L'}
  else if(C=='Z'){if(P){if(Math.hypot(sx-x,sy-y)>.4)ln(sx,sy);if(P.length>2)P.pop();S[S.length-1].z=1}x=sx;y=sy;P=null}
  else if(C=='L')ln(n()+ox,n()+oy);
  else if(C=='H')ln(n()+ox,y);
  else if(C=='V')ln(x,n()+oy);
  else if(C=='Q'||C=='T'){
   let a,b;
   if(C=='Q'){a=n()+ox;b=n()+oy}else if(pc=='Q'||pc=='T'){a=2*x-px;b=2*y-py}else{a=x;b=y}
   const X=n()+ox,Y=n()+oy;
   px=a;py=b;
   cb(x+(a-x)*2/3,y+(b-y)*2/3,X+(a-X)*2/3,Y+(b-Y)*2/3,X,Y)
  }
  else if(C=='C'||C=='S'){
   let a,b;
   if(C=='C'){a=n()+ox;b=n()+oy}else if(pc=='C'||pc=='S'){a=2*x-px;b=2*y-py}else{a=x;b=y}
   const e=n()+ox,f=n()+oy,X=n()+ox,Y=n()+oy;
   px=e;py=f;
   cb(a,b,e,f,X,Y)
  }
  else if(C=='A'){const rx=n(),ry=n(),ph=n(),fa=n(),fs=n();arc(rx,ry,ph,fa,fs,n()+ox,n()+oy)}
  else return null;
  if(isNaN(x+y))return null;
  pc=C
 }
 return S.filter(q=>q.p.length>1)
}
/* 한 번 만들어 두는 지도 조각. 숲 한 칸(840×1120) 안의 자리로 만든다 */
const HW={bd:new Map};
function hwMap(){
 if(HW.ok)return HW;
 HW.ok=1;
 HW.ink=mix('#B08A78',DINK,.42);
 HW.fi=mix('#8A6A55',DINK,.45);
 let rim='',inn='',ic='',ir='',stp='',dsh='';
 const P2=d=>new Path2D(d),
 ink=(p,z,w,r,a=.25,st=2.4)=>{const[C,d]=crInkD(p,z,w,r,a,st);ic+=C;ir+=d},
 // 길 하나: 가운데 선 fn 을 따라 양쪽 가장자리가 따로 출렁인다. k 0 테두리 띠, 1 안쪽 칠, 2 줄무늬
 road=(fn,L,sd)=>{
  const r=rnd(sd),n=Math.round(L/7),A=[15,5,15,5,10,10].map(g=>crW(n,g,r,1)),
  // 가운데 동그라미 가까이에서는 흔들림을 줄여 이음매가 맞게 한다
  cal=q=>Math.min(1,Math.max(0,(Math.abs(q-L/2)-56)/44)),
  hw=(q,s,k)=>{const i=Math.max(0,Math.min(n,q/L*n)),c=cal(q);return 41+(s>0?A[0](i)*3.1+A[1](i)*1.2:A[2](i)*3.1+A[3](i)*1.2)*c-(k?4.5+A[s>0?4:5](i)*c+(k>1?.7:0):0)},
  nr=q=>{const[x,y]=fn(q),[a,b]=fn(q+1),l=Math.hypot(a-x,b-y);return[x,y,-(b-y)/l,(a-x)/l]},
  at=(q,s,k)=>{const[x,y,u,v]=nr(q),h=hw(q,s,k)*s;return[x+u*h,y+v*h]},
  Q=[-1.5];
  for(let i=0;i<=n;i++)Q.push(i/n*L);
  Q.push(L+1.5);
  for(const k of[0,1]){const P=[...Q.map(q=>at(q,1,k)),...Q.map(q=>at(q,-1,k)).reverse()];k?inn+=crD(P,1):rim+=crD(P,1)}
  for(const s of[1,-1])for(const[a,b]of[[-2,L/2-49.5],[L/2+49.5,L+2]]){const P=[];for(let q=a;q<b;q+=7)P.push(at(q,s,0));P.push(at(b,s,0));ink(P,false,3.6,r)}
  for(let q=28;q<L;q+=56){const j=()=>(r()-.5)*4.6;stp+=crD([at(q+j()*.6,1,2),at(q+j()*.6,-1,2),at(q+14+j(),-1,2),at(q+14+j(),1,2)],1)}
  for(let q=4;q<L-7;){
   const l=3.6+r()*3.2,o=(r()-.5)*2.6,p=o+(r()-.5)*1.8;
   if(Math.abs(q-L/2)>62){const[x,y,u,v]=nr(q),[a,b,e,f]=nr(q+l);dsh+=`M${cr1(x+u*o)} ${cr1(y+v*o)}L${cr1(a+e*p)} ${cr1(b+f*p)}`}
   q+=l+8.5+r()*3.5
  }
  return[hw(0,1,0),hw(0,-1,0),hw(0,1,1),hw(0,-1,1),at]
 },
 v0=road(y=>[vx(y),y],CH,2211);
 road(x=>[x,hy(x)],CW,2212);
 // 길이 만나는 동그라미 마당
 {
  const r=rnd(2213),cx=vx(CH/2),cy=hy(CW/2),ring=(a,am,g)=>hwob(crRing(cx,cy,a,a*.985,Math.ceil(a*.7)+8),true,r,am,g,3),B=ring(65.5,.7,44);
  rim+=crD(B.slice().reverse(),1);   // 길과 같은 방향으로 돌아야 겹친 데가 비지 않는다
  ink(B,true,3.6,r,.2);
  HW.pz=[P2(crD(ring(61.5,1.2,40),1)),P2(crD(ring(56.5,1.4,34),1))];
  let c='',d='';
  for(const q of[43,28,13]){const[C,D]=crInkD(ring(q,1.2+q*.022,20),true,4.8,r,.3,2);c+=C;d+=D}
  HW.pr=[P2(c),P2(d)]
 }
 HW.rim=P2(rim);HW.inn=P2(inn);HW.ic=P2(ic);HW.ir=P2(ir);HW.stp=P2(stp);HW.dsh=P2(dsh);
 // 풀: 줄은 맞추되 하나하나 자리·크기·기울기가 다르다
 {
  const r=rnd(2214),p=new Path2D();
  for(let y=20;y<CH;y+=32)for(let X=10;X<CW-16;X+=42){
   const s=(y-20)/32%2*20,a=X+s+5+(r()-.5)*10,b=y+6+(r()-.5)*8,l=5+(r()-.5)*2.6,m=5+(r()-.5)*2.6,t=(r()-.5)*3;
   const e=a+(r()-.5)*1.4;
   p.moveTo(a-l,b-6-t+(r()-.5)*1.6);
   p.quadraticCurveTo(a-l*.3+(r()-.5)*1.6,b-1.2-r()*1.2,e,b);
   p.quadraticCurveTo(a+m*.3+(r()-.5)*1.6,b-1.2-r()*1.2,a+m,b-6+t+(r()-.5)*1.6)
  }
  HW.gr=p
 }
 // 숲 한 칸의 땅: 위와 왼쪽 가장자리의 물결이 크기도 높이도 조금씩 다르다
 {
  const r=rnd(2290);
  let d='M0 0';
  for(let X=0;X<CW;){const w=24+r()*14,e=CW-X-w<20?CW-X:w;d+=`Q${cr1(X+e/2+(r()-.5)*6)} ${cr1(-9-r()*9)} ${cr1(X+e)} 0`;X+=e}
  d+=`L${CW} ${CH}L0 ${CH}`;
  for(let Y=CH;Y>0;){const w=22+r()*14,e=Y-w<20?Y:w;d+=`Q${cr1(-9-r()*9)} ${cr1(Y-e/2+(r()-.5)*6)} 0 ${cr1(Y-e)}`;Y-=e}
  HW.gd=P2(d+'Z')
 }
 // 바닷가 선이 삐뚤게 들고 난다
 {const r=rnd(2291),W=crW(80,7,r,0),V=crW(80,2.3,r,0);HW.sn=Array.from({length:80},(_,i)=>W(i)*7+V(i)*3)}
 // 먼지·작은 점: 반지름 1 짜리 삐뚤한 동그라미
 HW.pf=[0,1,2].map(v=>{const r=rnd(2292+v);return P2(crD(hwob(crRing(0,0,1,.9+r()*.12,10),true,r,.11,1.6,.22),1))});
 // 우편함 위로 뜨는 편지
 {const r=rnd(2295),B=hwob([[-13,-5.5],[-12.4,-9],[-9,-9.4],[0,-8.6],[9,-9.2],[12.6,-8.8],[13.2,-5],[12.6,0],[13,5.5],[12.3,9],[9,9.3],[0,8.7],[-9,9.4],[-12.6,8.8],[-13.2,5],[-12.6,0]],true,r,.35,9,1.4);HW.env=[[P2(crD(B,1)),'F',0],...crCv(B,true,2.3,'I',r,.12,1.4),...crCv([[-11.6,-7.4],[-5.5,-2],[0,2.4],[5.8,-2.4],[11.7,-7.8]],false,2,'I',r,.12,1.4)]}
 // 빈 터의 점선: 길이와 높이가 조금씩 다른 붓 자국
 HW.lot=[0,1,2,3].map(v=>{
  const r=rnd(2220+v);
  let d='';
  for(let q=-45+r()*3;q<38;){const l=7+r()*4.5,y=(r()-.5)*2.6;d+=`M${cr1(q)} ${cr1(y)}Q${cr1(q+l/2)} ${cr1(y+(r()-.5)*2.6)} ${cr1(Math.min(45,q+l))} ${cr1(y+(r()-.5)*2.2)}`;q+=l+6.5+r()*3.5}
  return P2(d)
 });
 // 꽃 여섯 가지: 꽃잎 다섯이 크기도 간격도 조금씩 다르다
 HW.fl=[0,1,2,3,4,5].map(v=>{
  const r=rnd(2230+v),t0=r()*6.28;
  let d='';
  for(let i=0;i<5;i++){const t=t0+i*1.2566+(r()-.5)*.24,q=4.9+(r()-.5),a=4.3+(r()-.5);d+=crD(hwob(crRing(Math.sin(t)*q,-Math.cos(t)*q,a,a*(.86+r()*.22),9),true,r,.4,6,1.2),1)}
  return[P2(d),P2(crD(hwob(crRing((r()-.5)*.8,(r()-.5)*.8,3.3,3.1,8),true,r,.3,5,1),1))]
 });
 // 점선을 손바느질처럼: 고리 E 를 따라 길이가 조금씩 다른 땀
 const sew=(E,r,a,b,g)=>{let d='';for(let i=0;i<E.length-a-1;){const l=a+(r()*b|0);d+='M'+E.slice(i,i+l+1).map(q=>cr1(q[0])+' '+cr1(q[1])).join('L');i+=l+g+(r()*2|0)}return P2(d)};
 // 모임터 깔개
 {
  const r=rnd(2240),O=hwob(crRing(0,-5,186,118,44),true,r,3.4,74,5),T=hwob(crRing(0,-5,174,106,44),true,r,2.4,60,5);
  HW.mat={o:P2(crD(O,1)),s:P2(crD(T.map(([x,y])=>[x,y+4]),1)),t:P2(crD(T,1)),i:crCv(O,true,3.8,'I',r,.2,2.4),st:sew(crL(hwob(crRing(0,-5,163,96,40),true,r,1.8,46,4),true,2),r,4,2,4),n:crCv(hwob(crRing(0,-5,66,36,22),true,r,2,36,3),true,3,'N',r,.25,2)}
 }
 // 방석
 HW.cu=[0,1,2].map(v=>{const r=rnd(2250+v),B=hwob(crRing(0,-1,34,10.5,26),true,r,.9,26,2.4);return{b:P2(crD(B,1)),i:crCv(B,true,2.7,'I',r,.15,1.6),s:sew(crL(hwob(crRing(0,-1,29,7.6,22),true,r,.6,20,2),true,1.5),r,2,2,2)}});
 // 집 앞 빨랫줄: 살짝 기운 기둥 둘과 늘어진 줄
 HW.ln=[0,1].map(v=>{const r=rnd(2280+v),j=m=>(r()-.5)*m,a=j(3),b=j(3),S=[];for(let i=0;i<=16;i++){const t=i/16,u=1-t;S.push([u*u*(-56+a)+2*u*t*j(1.2)+t*t*(56+b),u*u*36+2*u*t*44+t*t*36+j(.9)])}return{p:[...crCv([[-56+j(1.5),72],[-56+j(2.4),52],[-56+a,33]],false,4.9,'P',r,.12,1.6),...crCv([[56+j(1.5),72],[56+j(2.4),52],[56+b,33]],false,4.9,'P',r,.12,1.6)],s:P2(crD(S))}});
 // 퀴즈 물음표 동그라미
 {const r=rnd(2260),B=hwob(crRing(0,0,11.2,10.8,16),true,r,.6,12,1.6);HW.qz=[[P2(crD(B,1)),'F',0],...crCv(B,true,3.3,'I',r,.15,1.4)]}
 // 공원(가운데 칸, 숲 한 칸과 같은 840×1120 안의 자리): 큰 나무 앞마당, 나무를 한 바퀴 도는 둘레길. 네 방향 숲길은 숲의 십자길을 잘라 쓴다(HW.pk.cl)
 {
  const r=rnd(2270),px=TX-CW,ey=TY+18,ry=300,el=(cx,cy,a,b,am,g)=>hwob(crRing(cx,cy,a,b,Math.ceil((a+b)/9)),true,r,am,g,5),box=(...q)=>{const p=new Path2D();for(const[x,y,w,h]of q)p.rect(x,y,w,h);return p},
  O=el(px,ey,238,126,2.6,70),A=el(px,ry,262,270,2.8,80),B=el(px,ry,204,212,2.4,70),A1=el(px,ry,257.500,265.500,2.2,80),B1=el(px,ry,208.500,216.500,2,70),rev=q=>q.slice().reverse();
  let I='',J='',c='',d='',ds='';
  const ik=(p,z,w,a=.25)=>{const[C,D]=crInkD(p,z,w,r,a,2.4);I+=C;J+=D};
  ik(A,true,3.6);
  ik(B,true,3.4);
  ik(O,true,3.8);
  for(const q of[.84,.66,.48]){const[C,D]=crInkD(el(px,ey,230*q,118*q,2,40),true,4.8,r,.3,2.4);c+=C;d+=D}
  // 둘레길 가운데 점선: 마당과 만나는 아래쪽은 비운다
  {const E=crL(el(px,ry,233,241,1.6,60),true,2);for(let i=0;i<E.length-4;){const l=2+(r()*2|0),q=E[i];if(q[1]<ey-104&&!(q[1]<82&&Math.abs(q[0]-px)<52))ds+='M'+E.slice(i,i+l+1).map(q=>cr1(q[0])+' '+cr1(q[1])).join('L');i+=l+3+(r()*2|0)}}
  const ring=(a,b)=>{const p=new Path2D(crD(a,1));p.addPath(P2(crD(rev(b),1)));return p};
  HW.pk={
   cl:box([-20,440,290,240],[570,440,290,240],[300,590,240,560],[300,-30,240,92]),
   cs:box([-20,440,196,240],[664,440,196,240],[300,654,240,500],[300,-30,240,56]),
   rim:P2(crD(O,1)),ra:ring(A,B),ic:P2(I),ir:P2(J),inn:P2(crD(el(px,ey,230,118,2.2,60),1)),rb:ring(A1,B1),rc:P2(c),rr:P2(d),ds:P2(ds),g:P2(crD(el(px,TY,82,38,1.8,34),1))
  }
 }
 return HW
}
// 작은 지도의 칸: 귀가 어긋나고 변이 살짝 휜 네모(숲 칸 크기). v 로 모양이 넷
function hwMb(w,h,v){
 const K='m'+w+'|'+h+'|'+v;
 let b=HW.bd.get(K);
 if(b)return b;
 const r=rnd(3301+v*17+h),j=m=>(r()-.5)*m,c=[[35+j(40),35+j(40)],[w-35+j(40),35+j(40)],[w-35+j(40),h-35+j(40)],[35+j(40),h-35+j(40)]],P=[];
 for(let i=0;i<4;i++){
  const a=c[i],n=c[(i+1)%4],p=c[(i+3)%4],ln=Math.hypot(n[0]-a[0],n[1]-a[1]),lp=Math.hypot(p[0]-a[0],p[1]-a[1]),bw=j(64);
  P.push([a[0]+(p[0]-a[0])/lp*110,a[1]+(p[1]-a[1])/lp*110],a,[a[0]+(n[0]-a[0])/ln*110,a[1]+(n[1]-a[1])/ln*110],[(a[0]+n[0])/2-(n[1]-a[1])/ln*bw,(a[1]+n[1])/2+(n[0]-a[0])/ln*bw])
 }
 b=new Path2D(crD(hwob(P,true,r,16,300,36),1));
 HW.bd.set(K,b);
 return b
}
// 작은 지도의 길: 숲이 늘 때만 다시 만든다. 열린 칸이 이어진 만큼만 긋는다
function hwMr(){
 if(HW.mrN==T.last)return HW.mr;
 const r=rnd(3320),g=70,ln=(fn,a,b)=>{const n=Math.max(3,Math.round((b-a)/220)),W=crW(n,2.2,r,0),P=[];for(let i=0;i<=n;i++)P.push(fn(a+(b-a)*i/n,W(i)*22));return crD(crL(P,false,50))},
 runs=(a,b,ok,put)=>{for(let q=a,s=null;q<=b+1;q++){const o=q<=b&&ok(q);if(o&&s==null)s=q;if(!o&&s!=null){put(s,q);s=null}}};
 let d='';
 for(let c=0;c<COLS;c++)runs(rowLo(),rowHi(),q=>gOp(fAt(c,q)),(s,e)=>d+=ln((y,o)=>[c*CW+CW/2+o,y],s*CH+g,e*CH-g));
 for(let q=rowLo();q<=rowHi();q++)runs(0,COLS-1,c=>gOp(fAt(c,q)),(s,e)=>d+=ln((x,o)=>[x,q*CH+CH/2+o],s*CW+g,e*CW-g));
 HW.mrN=T.last;
 return HW.mr=new Path2D(d)
}
// 꽃 한 송이
function hwFl(x,X,Y,c){const i=(Math.abs(X*3+Y*5)|0)%6;twSp(x,'f'+i+c+HW.fi,X,Y,-20,-20,40,40,g=>hwFl0(g,X,Y,c))}
function hwFl0(x,X,Y,c){
 const F=hwMap().fl[(Math.abs(X*3+Y*5)|0)%6];
 x.save();
 x.translate(X,Y);
 x.strokeStyle=HW.fi;
 x.lineWidth=2.6;
 x.stroke(F[0]);
 x.fillStyle=c;
 x.fill(F[0]);
 x.fillStyle='#F2C25B';
 x.fill(F[1]);
 x.restore()
}
// 팻말 판과 기둥: 글자 너비마다 한 번 만든다. 네 귀가 조금씩 어긋나고 변이 살짝 휜다
function hwBd(w,h,v){
 const K=w+'|'+h+'|'+v;
 let b=HW.bd.get(K);
 if(b)return b;
 const r=rnd(977+v*131+w*7+Math.round(h)*3),j=m=>(r()-.5)*m,c=[[-w/2+j(3.4),-h/2+j(3.4)],[w/2+j(3.4),-h/2+j(3.4)],[w/2+j(3.4),h/2+j(3.4)],[-w/2+j(3.4),h/2+j(3.4)]],P=[];
 for(let i=0;i<4;i++){
  const a=c[i],n=c[(i+1)%4],p=c[(i+3)%4],ln=Math.hypot(n[0]-a[0],n[1]-a[1]),lp=Math.hypot(p[0]-a[0],p[1]-a[1]),bw=j(i%2?1.8:3.4);
  P.push([a[0]+(p[0]-a[0])/lp*5,a[1]+(p[1]-a[1])/lp*5],a,[a[0]+(n[0]-a[0])/ln*5,a[1]+(n[1]-a[1])/ln*5],[(a[0]+n[0])/2-(n[1]-a[1])/ln*bw,(a[1]+n[1])/2+(n[0]-a[0])/ln*bw])
 }
 const B=hwob(P,true,r,.4,16,2.2),H=crHatD(B,r,1.2,10),q=[[j(1.6),1],[j(3),-13],[j(1.4),-29]];
 b={b:[[new Path2D(crD(B,1)),'F',0],[new Path2D(H[0]),'H',.7],[new Path2D(H[1]),'H',1.1],...crCv(B,true,3.9,'I',r,.15,1.6)],p:[...crCv(q,false,9.4,'D',r,.1,1.6),...crCv(q,false,5.2,'P',r,.1,1.6)]};
 if(HW.bd.size>140)HW.bd.clear();
 HW.bd.set(K,b);
 return b
}
/* ---------- 지도 바깥: 들어갈 수 없는 빽빽한 숲 ---------- */
// 숲 칸 밖은 평평한 초록 대신 나무 머리가 겹겹이 선 숲으로 그린다. 걸을 수 있는 곳은 그대로다(그림만).
// 그림은 처음 한 번만 구워 둔다: 바닥에 까는 무늬 한 장(OW.t), 가로 띠(OW.h), 세로 띠(OW.v). 그 뒤로는 프레임마다 붙이기만 한다
const OW={S:2,W:420,H:360,t:null,h:null,v:null};
// 나무 머리 하나: 삐뚤한 동그라미에 짙은 초록 테두리, 옅은 결 두 줄. k 는 초록 세 가지
function owCrown(g,X,Y,r,R,k){
 const C=[['#9DBB7B','#7C9E5E','#B4CD92'],['#8FB16E','#6F9253','#A6C283'],['#AFC98C','#86A768','#C6DAA6']][k],n=9,p=[];
 for(let i=0;i<n;i++){const a=i/n*6.283+(R()-.5)*.3,q=r*(.88+R()*.22);p.push([X+Math.cos(a)*q,Y+Math.sin(a)*q*.93])}
 g.beginPath();
 g.moveTo((p[n-1][0]+p[0][0])/2,(p[n-1][1]+p[0][1])/2);
 for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];g.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}
 g.closePath();
 g.fillStyle=C[0];
 g.fill();
 g.strokeStyle=C[1];
 g.lineWidth=2.6;
 g.stroke();
 g.strokeStyle=C[2];
 g.lineWidth=2.3;
 for(let j=0;j<2;j++){
  const u=(R()-.5)*r*.12,d=j*r*.3;
  g.beginPath();
  g.moveTo(X-r*.5+d+u,Y-r*.05-d*.7);
  g.quadraticCurveTo(X-r*.2+d,Y-r*.5-d*.5+u,X+r*.28+d*.4,Y-r*.56-d*.3);
  g.stroke()
 }
}
function owBake(){
 const S=OW.S,
 mk=(w,h)=>{const c=document.createElement('canvas');c.width=w*S;c.height=h*S;const g=c.getContext('2d');g.scale(S,S);g.lineCap=g.lineJoin='round';return[c,g]},
 put=(g,L)=>{L.sort((a,b)=>a[1]-b[1]);for(const[x,y,r,k,s]of L)owCrown(g,x,y,r,rnd(s),k)};
 // 바닥 무늬: 줄마다 반 칸씩 어긋난 나무 머리. 네 변이 이어지게 넘치는 것은 맞은편에도 그린다
 {
  const[c,g]=mk(OW.W,OW.H),R=rnd(2251),L=[];
  g.fillStyle='#A9C487';
  g.fillRect(0,0,OW.W,OW.H);
  for(let y=0,j=0;y<OW.H;y+=30,j++)for(let x=0;x<OW.W;x+=42){
   const X=x+(j%2)*21+(R()-.5)*14,Y=y+(R()-.5)*10,r=25+R()*7,k=R()*3|0,s=2300+L.length;
   for(const a of[-OW.W,0,OW.W])for(const b of[-OW.H,0,OW.H])if(X+a>-40&&X+a<OW.W+40&&Y+b>-40&&Y+b<OW.H+40)L.push([X+a,Y+b,r,k,s])
  }
  put(g,L);
  OW.t=c
 }
 // 가로 띠(920x88)와 세로 띠(88x1200): 지도 끝의 곧은 선을 덮는 나무 두 줄
 {
  const[c,g]=mk(920,88),R=rnd(2252),L=[];
  for(let j=0;j<2;j++)for(let x=30;x<892;x+=40)L.push([x+j*20+(R()-.5)*12,35+j*22+(R()-.5)*8,25+R()*5,R()*3|0,2400+L.length]);
  put(g,L);
  OW.h=c
 }
 {
  const[c,g]=mk(88,1200),R=rnd(2253),L=[];
  for(let j=0;j<2;j++)for(let y=30;y<1174;y+=31)L.push([33+j*24+(R()-.5)*8,y+j*15+(R()-.5)*10,25+R()*5,R()*3|0,2500+L.length]);
  put(g,L);
  OW.v=c
 }
}
// 화면에 지도 바깥이 걸려 있는가(안쪽만 보일 때는 아무것도 안 그린다)
const owSeen=(x0,y0,x1,y1)=>x0<0||y0<rowLo()*CH||x1>COLS*CW||y1>(rowHi()+1)*CH||(T.last-8)%3>0;
// 맨 먼저: 바닥 무늬를 화면에 걸린 만큼만 깐다. 그 위에 숲 칸과 공원 땅이 덮인다
function owBack(x,x0,y0,x1,y1){
 if(!OW.t)owBake();
 const W=OW.W,H=OW.H;
 for(let Y=Math.floor(y0/H)*H;Y<y1;Y+=H)for(let X=Math.floor(x0/W)*W;X<x1;X+=W)x.drawImage(OW.t,X,Y,W+.5,H+.5)
}
// 땅과 길, 바다를 그린 다음: 지도 끝의 곧게 잘린 선(오른쪽 끝, 아래 끝, 바다의 위아래 끝)을 나무 띠로 덮는다
function owEdge(x,vis,x0,y0,x1,y1){
 if(!OW.t)owBake();
 const h=(X,Y)=>{if(X<x1&&X+920>x0&&Y<y1&&Y+88>y0)x.drawImage(OW.h,X,Y,920,88)},
 v=(X,Y)=>{if(X<x1&&X+88>x0&&Y<y1&&Y+1200>y0)x.drawImage(OW.v,X,Y,88,1200)};
 for(const f of vis){
  const o=cell(f),[C,r]=gAt(f),sea=thm(f).sea,up=gOp(fAt(C,r-1)),dn=gOp(fAt(C,r+1));
  if(sea){
   // 바다는 칸 오른쪽 밖으로 400 까지 나간다. 위 끝(-26)과 아래 끝(CH-6)이 곧은 선이라 숲이 물가를 덮게 한다
   h(o.x+(up?CW-16:SEAX-70),o.y-26-74);
   if(!up)h(o.x+SEAX-70+900,o.y-26-74);
   h(o.x+CW-16,o.y+CH-6-22);
   if(!dn)h(o.x-40,o.y+CH-22)
  }else{
   if(!gOp(fAt(C+1,r)))v(o.x+CW-18,o.y-40);
   if(!dn)h(o.x-40,o.y+CH-22)
  }
 }
}
// 땅, 길, 광장: x 에는 이미 지도 자리(배율과 카메라)가 잡혀 있다
function gdDraw(x,x0,y0,x1,y1,cel,vis,ow,M){
 if(ow)owBack(x,x0,y0,x1,y1);
 x.lineCap='round';
 x.lineJoin='round';
 grassP=M.gr;
 // 땅과 목도리 길. 숲이 만나는 곳은 물결로 잇는다
 for(const f of cel){
  const o=cell(f),th=f<0?PKG:thm(f);
  x.fillStyle=th.g;
  x.save();
  x.translate(o.x,o.y);
  x.fill(M.gd);
  x.strokeStyle=th.v;
  x.lineWidth=3.2;
  x.stroke(grassP);
  x.restore()
 }
 // 길: 테두리 띠 → 먹선 → 안쪽 칠 → 줄무늬 → 가운데 점선. 켜마다 보이는 숲을 다 그려야 숲이 만나는 데가 깔끔하다.
 // 공원은 같은 켜에서 십자길의 네 팔만 남기고(cl, 줄무늬와 점선은 cs) 제 마당과 둘레길(pk)을 더 그린다
 const ea=(fn,pk,cs)=>{for(const f of cel){const o=cell(f);x.save();x.translate(o.x,o.y);if(f<0){x.save();x.clip(cs?M.pk.cs:M.pk.cl);fn();x.restore();pk?.(M.pk)}else fn();x.restore()}};
 x.lineCap='round';
 x.fillStyle='#E3B7A4';
 ea(()=>x.fill(M.rim),P=>{x.fill(P.ra);x.fill(P.rim)});
 x.fillStyle=x.strokeStyle=M.ink;
 x.lineWidth=2.9;
 ea(()=>{x.stroke(M.ic);x.fill(M.ir)},P=>{x.stroke(P.ic);x.fill(P.ir)});
 x.fillStyle='#F9DCC9';
 ea(()=>x.fill(M.inn),P=>{x.fill(P.rb);x.fill(P.inn)});
 x.fillStyle='#F3C3B4';
 ea(()=>x.fill(M.stp),P=>{x.strokeStyle='#F3C3B4';x.lineWidth=3.8;x.stroke(P.rc);x.fill(P.rr)},1);
 x.strokeStyle='#ffffff';
 x.lineWidth=3;
 ea(()=>x.stroke(M.dsh),P=>{x.stroke(P.ds);x.fillStyle=PKG.l;x.fill(P.g)},1);
 for(const f of vis){
  const o=cell(f);
  x.save();
  x.translate(o.x,o.y);
  x.fillStyle='#E3B7A4';
  x.fill(M.pz[0]);
  x.fillStyle='#FBE6D8';
  x.fill(M.pz[1]);
  x.fillStyle=x.strokeStyle='#F3C3B4';
  x.lineWidth=3.8;
  x.stroke(M.pr[0]);
  x.fill(M.pr[1]);
  x.restore()
 }
}
// 그려 둔 땅(GD): 화면보다 사방으로 160화소 넓게 그려 두고, 카메라가 그 안에서 움직이는 동안은 옮겨 붙이기만 한다.
// 카메라가 멈추면 화소 자리를 맞춰 한 번 다시 그린다. 그러면 멈춰 있을 때는 바로 그린 것과 똑같다
let GD=null;
function gdPut(x,c,k,x0,y0,cel,M){
 const m=160,W=c.width+m*2,H=c.height+m*2;
 if(W*H>6e6||!spOk(x,k))return 0;
 let key=k+'|'+W+'|'+H+'|'+T.last+'|'+M.ink;
 for(const f of cel)key+='|'+f+(f<0?PKG.g+PKG.v+PKG.l:thm(f).g+thm(f).v);
 let g=GD,dx=g?(g.x0-x0)*k:1,dy=g?(g.y0-y0)*k:1;
 const still=g&&g.px==x0&&g.py==y0;
 if(!g||g.key!=key||g.gd!==M.gd||dx>0||dy>0||dx<-2*m||dy<-2*m||still&&(Math.abs(dx-Math.round(dx))>.01||Math.abs(dy-Math.round(dy))>.01)){
  g=GD||={c:document.createElement('canvas')};
  if(g.c.width!=W||g.c.height!=H){g.c.width=W;g.c.height=H}
  g.key=key;
  g.gd=M.gd;
  const q=g.c.getContext('2d'),X0=g.x0=x0-m/k,Y0=g.y0=y0-m/k,X1=X0+W/k,Y1=Y0+H/k,cl=[],vs=[];
  for(let R=Math.floor(Y0/CH);R*CH<Y1;R++)for(let C=Math.max(0,Math.floor(X0/CW));C<COLS&&C*CW<X1;C++){const f=fAt(C,R);if(gOp(f)){cl.push(f);if(f>0)vs.push(f)}}
  q.setTransform(1,0,0,1,0,0);
  q.fillStyle='#A9C487';
  q.fillRect(0,0,W,H);
  q.setTransform(k,0,0,k,-X0*k,-Y0*k);
  gdDraw(q,X0,Y0,X1,Y1,cl,vs,owSeen(X0,Y0,X1,Y1),M);
  dx=dy=-m
 }
 g.px=x0;
 g.py=y0;
 x.setTransform(1,0,0,1,0,0);
 x.drawImage(g.c,dx,dy);
 return 1
}
function twDraw(now){
 const c=twSize();
 if(!c)return;
 T.c0=c;const x=c.getContext('2d'),k=T.u*T.d,t=calm.matches?0:now/1000,dt=Math.min(.05,(now-(twT||now))/1000);
 twT=now;
 const din=doorTick(now,dt);
 // 문 안으로 다 들어가 덮개가 덮였으면 뒤의 마을은 그리지 않는다. 그 시간에 방을 그린다
 if(din?.q>=1)return;
 // 걷기: 조이스틱이 먼저, 없으면 누른 곳까지 길 따라
 const m=T.me;
 if(T.camp!=null&&T.joy)campOut();
 if(T.zt!=null){
  const e=T.z+(T.zt-T.z)*Math.min(1,dt*14);
  zoomAt(Math.abs(e-T.zt)<.002?T.zt:e,...(T.zp||[0,0]));
  T.vw=c.width/T.d/T.u;
  T.vh=c.height/T.d/T.u;
  if(T.z==T.zt)T.zt=null
 }
 const jv=T.jv||={x:0,y:0},je=Math.min(1,dt*(T.joy?11:16));
 jv.x+=((T.joy?.x||0)-jv.x)*je;
 jv.y+=((T.joy?.y||0)-jv.y)*je;
 const sl=Math.hypot(jv.x,jv.y);
 if(din){T.path=[];T.then=null;m.x+=(din.x-m.x)*Math.min(1,dt*12);m.walk=1}
 else if(T.joy||sl>.06&&!T.path.length&&T.camp==null){
  T.path=[];
  T.then=null;
  const v=225*dt,nx=m.x+jv.x*v,ny=m.y+jv.y*v,in0=blocked(m.x,m.y);
  if(in0?gOp(cellAt(nx,ny)):!blocked(nx,ny)){m.x=nx;m.y=ny}else if(!blocked(nx,m.y))m.x=nx;
  else if(!blocked(m.x,ny))m.y=ny;
  m.walk=sl>.12?1:0;
  T.follow=1;
  if(Math.abs(jv.x)>.15)m.dir=jv.x<0?-1:1
 }
 else if(T.path.length){
  let left=T.spd*dt;
  while(left>0&&T.path.length){
   const p=T.path[0],d=Math.hypot(p.x-m.x,p.y-m.y);
   if(Math.abs(p.x-m.x)>3)m.dir=p.x<m.x?-1:1;
   if(d<=left){m.x=p.x;m.y=p.y;left-=d;T.path.shift()}else{m.x+=(p.x-m.x)/d*left;m.y+=(p.y-m.y)/d*left;left=0}
  }
  m.walk=1;
  if(!T.path.length){m.walk=0;const f=T.then;T.then=null;f&&f()}
 }else m.walk=0;
 if(T.follow&&!T.drag){
  const q=T.camp!=null&&T.back,
  X=(q?q.x:m.x+(T.jv?.x||0)*34)-T.vw/2,
  Y=q?q.y-T.vh*.44:m.y+(T.jv?.y||0)*34-T.vh*(.5+.2*pkLook(m));/* 용수철처럼: 모퉁이에서도 화면 속도가 이어진다 */const w=9,
  D=Math.min(.05,dt),
  z=Math.exp(-w*D);
  for(const[c,v,G]of[['cx','fx',X],['cy','fy',Y]]){const d=T[c]-G,V=T[v]||0,q0=(V+w*d)*D;T[c]=G+(d+q0)*z;T[v]=(V-w*q0)*z}
  if(!m.walk&&Math.hypot(X-T.cx,Y-T.cy)<1)T.follow=T.fx=T.fy=0
 }else if(!T.drag&&(T.vx||T.vy)){T.cx+=T.vx*dt;T.cy+=T.vy*dt;const e=Math.exp(-dt*3.2);T.vx*=e;T.vy*=e;if(Math.hypot(T.vx,T.vy)<8)T.vx=T.vy=0}
 clampCam(dt);
 const x0=T.cx,y0=T.cy,x1=x0+T.vw,y1=y0+T.vh,vis=[],cel=[];
 // 보이는 칸: 위에서 아래로, 왼쪽에서 오른쪽으로(물결 가장자리가 앞 칸을 덮는다). cel 은 공원까지, vis 는 숲만
 for(let R=Math.floor(y0/CH);R*CH<y1;R++)for(let C=Math.max(0,Math.floor(x0/CW));C<COLS&&C*CW<x1;C++){const f=fAt(C,R);if(gOp(f)){cel.push(f);if(f>0)vis.push(f)}}
 const org=()=>x.setTransform(k,0,0,k,-x0*k,-y0*k),ow=owSeen(x0,y0,x1,y1),M=hwMap();
 // 땅과 길은 걸어도 바뀌지 않는다. 그려 둔 그림을 옮겨 붙이고, 그 그림을 못 쓸 때(확대·축소하는 동안)만 바로 그린다
 if(!gdPut(x,c,k,x0,y0,cel,M)){
  x.setTransform(1,0,0,1,0,0);
  x.fillStyle='#A9C487';
  x.fillRect(0,0,c.width,c.height);
  org();
  gdDraw(x,x0,y0,x1,y1,cel,vis,ow,M)
 }
 org();
 x.lineCap='round';
 x.lineJoin='round';
 // 붓 상태를 땅을 바로 그렸을 때와 같게 맞춘다
 if(vis.length){x.fillStyle=x.strokeStyle='#F3C3B4';x.lineWidth=3.8}else{x.strokeStyle='#ffffff';x.lineWidth=3;x.fillStyle=cel.some(f=>f<0)?PKG.l:'#F3C3B4'}
 for(const f of vis)wood(f);
 x.lineCap='round';
 for(const f of vis)if(thm(f).sea)seaDraw(x,cell(f),t);
 if(ow)owEdge(x,vis,x0,y0,x1,y1);
 // 밤이나 모임터의 어둠은 땅에 먼저 깔고, 위에 서 있는 것들은 살짝만 물들인다
 const DT=dayTone(),
 nt=DT.l>.6,
 md=T.md||0,
 dk=MOOD[T.mc??0],
 tint=(c,a)=>{x.globalCompositeOperation='multiply';x.fillStyle=mix('#ffffff',c,a);x.fillRect(x0,y0,T.vw,T.vh);x.globalCompositeOperation='source-over'};
 dayGround(x,DT,t);
 if(DT.g!='#ffffff')tint(DT.g,1);
 if(md>.02&&nt)tint(dk,md*.12);
 // 보이는 것만 모아서 뒤에서 앞으로
 const I=[],
 see=(X,Y,w=90,a=150,b=20)=>Y>y0-b&&Y-a<y1&&X>x0-w&&X<x1+w,
 lab=[],
 glow=[],
 img=(a,X,Y,vx,vy,vw,vh,z=1)=>a&&x.drawImage(a,X+vx*z,Y+vy*z,vw*z,vh*z);
 let near=x1>CW-60&&x0<CW*2+60&&y1>-20&&y0<CH+130?pkDraw(x,{I,lab,glow,img,see,m,t}):null,cm=null;
 for(const f of vis){
  const w=T.woods.get(f);
  dxDraw(x,f,I,img,m,t);
  uqDraw(x,f,I,img,m,t,glow);
  near=wbDraw(f,I,img,see,m,near);
  for(const d of decoOf(f)){
   if(!see(d.x,d.y,d.t=='land'?250:90,150,d.t=='land'?190:20))continue;
   if(d.t=='land'){campLay(x,thk(f),d,f,{I,lab,img,t,now});const Q=Math.hypot((m.x-d.x)/1.65,m.y-d.y);if(!cm||Q<cm[0])cm=[Q,thk(f),d,f];continue}
   if(d.t=='quiz'){const fd=Math.hypot(m.x-d.x,m.y-d.y);if(fd<72&&(!near||fd<near[0]))near=[fd,f,'q',{id:'q'+f,n:''}]}
   I.push([
    d.y,
    ()=>{
     if(d.t=='fl'){
      hwFl(x,d.x,d.y,d.c)
     }else if(d.t=='tree')twTree(img,thk(f),d.c,d.v,d.x,d.y);else if(d.t=='mush')twTiny(img,thk(f),d.c,d.x,d.y);
     else if(d.t=='sign')boardD(x,woodN(f),d.x,d.y,15);
     else if(d.t=='quiz')qzBoard(x,d,t);
    }
   ])
  }
  if(w)for(let s=0,sh=lotShut(f,w);s<12;s++){
   const l=lot(f,s),h=w.m.get(s);
   if(!see(l.x,l.y,150,160,90))continue;
   if(!h&&sh.has(s)){lotWild(x,f,s,l,I,img);continue}
   const fd=Math.hypot(m.x-l.x,m.y-l.y-20);
   if(fd<78&&(!near||fd<near[0]))near=[fd,f,s,h];
   if(!h){
    I.push([
     l.y,
     ()=>{
      x.fillStyle='#4d3a4a26';
      x.beginPath();
      x.ellipse(l.x,l.y,46,8,0,0,7);
      x.fill();
      x.strokeStyle='#C9A98A';
      x.lineWidth=5;
      x.save();
      x.translate(l.x,l.y);
      x.stroke(M.lot[(s+f)%4]);
      x.restore();
      boardD(x,'Empty lot',l.x,l.y,12.5,'#FFF6E6','#C9A08A')
     }
    ]);
    continue
   }
   const me=h.id==S.town?.id,o=me?S.roof||h.o:h.o,ho=(me?S.ho:h.ho)||0,on=me?!!knOn():h.on,lit=on||DT.l>.25&&napOf(s*7+f)!='zz';
   I.push([
    l.y,
    ()=>{
     img(art('h'+o+(lit?1:0)+ho,()=>hutS(o,lit,ho),132,168),l.x,l.y,-66,-152,132,168,.94);
     const yd=dcOf(me?{dc:S.deco}:h)[4];
     if(yd)img(art('y'+yd,()=>`<svg viewBox="-32 -74 66 82">${YARD[yd]}</svg>`,66,82),l.x-54,l.y+16,-32,-74,66,82,.62);
     const g=art('w'+h.w.join(),()=>`<svg viewBox="0 0 108 40">${h.w.map(([a,b],i)=>`<g transform="translate(${54+(i-(h.w.length-1)/2)*34} 21) scale(.27)">${workArt(a,b)}</g>`).join('')}</svg>`,108,40);
     if(h.w.length){
      const N=M.ln[s%2];
      x.save();
      x.translate(l.x,l.y);
      crPut(x,N.p,{P:mix('#A8714B',DINK,.6)});
      x.strokeStyle='#FFF6E6';
      x.lineWidth=2.4;
      x.stroke(N.s);
      x.restore();
      img(g,l.x-54,l.y+36,0,0,108,40)
     }
    }
   ]);
   I.push([
    l.y+60,
    ()=>{
     img(art('mb'+(me&&T.ml>0?1:0),()=>mbxS(me&&T.ml>0),44,60),l.x-84,l.y+60,-22,-56,44,60);
     if(me&&T.ml>0){
      x.save();
      x.translate(l.x-84,l.y-10-Math.abs(Math.sin(t*2.6))*5);
      x.rotate(Math.sin(t*2.6+.8)*.13);
      crPut(x,M.env,{F:'#FFFAF5',I:'#5A3650'});
      x.fillStyle='#E8657F';
      x.beginPath();
      x.moveTo(0,7);
      x.bezierCurveTo(-7,2,-3.5,-3.5,0,0);
      x.bezierCurveTo(3.5,-3.5,7,2,0,7);
      x.fill();
      if(T.ml>1){
       x.fillStyle='#C24D6B';
       x.save();
       x.translate(13,-10);
       x.scale(7.6,7.6);
       x.fill(M.pf[1]);
       x.restore();
       x.fillStyle='#fff';
       x.font='700 9.5px sans-serif';
       x.textAlign='center';
       x.textBaseline='middle';
       x.fillText(T.ml>9?'9+':T.ml,13,-9.5)
      }
      x.restore()
     }
    }
   ]);
   lab.push([fkN(h)+'\'s',l.x,l.y+18,15,me?'#C24D6B':'#FFFAF5',me?'#fff':'#5A3650']);
   if(h.bot)lab.push(['Coco\'s folk',l.x,l.y-4,10.5,'#F9DB92','#5A3650']);
   else if(nbIs(h))lab.push(['New neighbour',l.x,l.y-4,10.5,'#F9DB92','#5A3650']);
   if(lit){const q=HDW[ho]||HDW[0];glow.push([l.x+q[0]*.94,l.y+q[1]*.94,50])}
   if(!me&&!h.rest&&!LV.m.has(h.id)&&!LV.aw.has(h.id)&&!T.camps.l.some(q=>q.some(v=>v.i==h.id))&&!(T.camp!=null&&T.pp?.some(v=>v.id==h.id))){
    const d=stand(f,s),
    ph=s*1.9+f,
    nz=napOf(s*7+f,!!on),
    st=on||nz=='zz',
    X0=d.x+(st?0:h.bot?Math.sin(t*.11+ph)*52+Math.sin(t*.5+ph)*4:Math.sin(t*.5+ph)*7),
    Y=d.y+(st?0:h.bot?Math.sin(t*.17+ph*2)*16+12:Math.sin(t*.31+ph)*5),
    X=X0+aside(h.id,X0,Y,m,dt);
    I.push([
     Y,
     ()=>{
      const a=art('c'+h.k+h.c+h.cl+h.ac+on,()=>folkS(h,!!on),BOX[2]*3*.46,BOX[3]*.46);
      if(!a)return;
      const fr=napFr(nz,t,ph,(t*.29+ph*.37)%1<.045?2:on?Math.floor(t*2.4+ph)%2:0),b=a.width/3;
      x.fillStyle='#4d3a4a33';
      x.beginPath();
      x.ellipse(X,Y+1,22,6,0,0,7);
      x.fill();
      x.save();
      x.translate(X,Y);
      napPose(x,nz,t,ph);
      x.drawImage(a,b*fr,0,b,a.height,BOX[0]*.46,BOX[1]*.46+(st?0:-Math.abs(Math.sin(t*2+ph))*2),BOX[2]*.46,BOX[3]*.46);
      x.restore();
      napFx(x,nz,X+(on?20:8),Y-52,t,ph,.95)
     }
    ]);
    if(on)lab.push(['Knitting',X,Y-(isD(h.k)?82:76),12,'#F7CE72'])
   }
  }
 }
 if(T.camp==null)I.push([
  m.y,
  ()=>{
   const h={k:S.me.kind,c:S.me.color,cl:S.me.cloth,ac:S.me.acc},
   kn=!!knOn(),
   a=art('me'+h.k+h.c+h.cl+h.ac+(kn?pcol(cur())+kHk():''),()=>folkS(kn?{...h,w:[[0,pcol(cur()),kHk()]]}:h,kn),BOX[2]*3*.5,BOX[3]*.5),
   j=m.walk?(fxStep(now),Math.abs(Math.sin(now/95))*8):0;
   x.fillStyle='#4d3a4a44';
   x.beginPath();
   x.ellipse(m.x,m.y+1,24-j*.6,7,0,0,7);
   x.fill();
   if(!a)return;
   const b=a.width/3;
   x.save();
   if(din)x.globalAlpha=1-c01((din.q*200-90)/100);
   else if(T.dout)x.globalAlpha=c01((now-T.dout.t)/100);
   x.translate(m.x,m.y-j-(din?din.q*26:m.walk?0:seatUp(m.x,m.y)));
   x.rotate(m.walk?Math.sin(now/95)*.09:0);
   if(sdTurn(h.k,m.dir))x.scale(-1,1);
   if(m.walk)NAP.at=Math.max(NAP.at,performance.now());
   const nz=m.walk?'':napMe();
   napPose(x,nz,t,0);
   x.drawImage(a,b*napFr(nz,t,0,(t*.31)%1<.05?2:kn?Math.floor(t*2.4)%2:0),0,b,a.height,BOX[0]*.5,BOX[1]*.5,BOX[2]*.5,BOX[3]*.5);
   x.restore();
   napFx(x,nz,m.x+9,m.y-56,t,0)
  }
 ]),lab.push([S.town?.n||S.me.name||'Me',m.x,m.y+17,12.5,'#C24D6B','#fff']);
 coDraw(x,I,lab,see,t,dt,now);
 lvDraw(x,I,lab,see,t,dt,now);
 I.sort((a,b)=>a[0]-b[0]);
 for(const i of I)i[1]();
 dxPop(x,img);
 if(m.walk&&t&&now-(T.dst||0)>170){T.dst=now;(T.du||=[]).push([m.x-(m.dir||0)*6,m.y+2,now]);if(T.du.length>6)T.du.shift()}
 for(const[a,b,s]of T.du||[]){const q=(now-s)/420;if(q<1){x.globalAlpha=(1-q)*.5;x.fillStyle='#fff';x.save();x.translate(a,b-q*5);x.scale(2+q*5,2+q*5);x.fill(M.pf[(s|0)%3]);x.restore();x.globalAlpha=1}}
 if(T.tap&&now-T.tap.t<500){
  const q=(now-T.tap.t)/500;
  x.strokeStyle='#fff';
  x.globalAlpha=1-q;
  x.lineWidth=4;
  x.beginPath();
  x.ellipse(T.tap.x,T.tap.y,8+q*16,5+q*9,0,0,7);
  x.stroke();
  x.globalAlpha=1
 }
 // 밤이면 푸르게, 뜨는 집 창문은 환하게
 if(DT.o!='#ffffff')tint(DT.o,1);
 if(DT.l>.05){
  x.globalAlpha=Math.min(1,DT.l);
  for(const[X,Y,R=62]of glow){
   const g=x.createRadialGradient(X,Y,4,X,Y,R);
   g.addColorStop(0,'#FFE89Acc');
   g.addColorStop(.25,'#FFD97a66');
   g.addColorStop(1,'#FFD97a00');
   x.fillStyle=g;
   x.fillRect(X-R,Y-R,R*2,R*2)
  }
  x.globalAlpha=1
 }
 daySky(x,DT,t,x0,y0,T.vw,T.vh);
 mmDraw(now);
 campMood(x,cm,t,dt);
 x.setTransform(1,0,0,1,-x0*k,-y0*k);
 const ml=lab.find(l=>l[4]=='#C24D6B'&&l[3]==12.5);
 if(ml){
  const W=l=>txW(x,l[0],l[3]*.86)/2+9;
  for(const l of lab)if(l!=ml&&l[3]>=15&&Math.abs(l[1]-ml[1])<W(l)+W(ml)+2&&Math.abs(l[2]-ml[2])<(l[3]+12.5)*.8+1)ml[2]=l[2]+(l[3]+12.5)*.8+2
 }
 for(const l of lab)pill(x,k,...l);
 ttlAll(x,k,[{k:S.tt?.on,X:m.x,y:ml?ml[2]:m.y+17,me:1},...[...LV.m.values()].filter(o=>o.h).map(o=>({k:o.h.tt,X:o.x,y:o.y+17}))],lab);
 tagDraw(x,k);
 coBub(x);
 tkDraw(x,now);
 const f=cellAt(x0+T.vw/2,y0+T.vh/2);
 if(T.camp==null&&(f<0||isWood(f))&&f!=T.f){T.f=f;const b=$('.tw1 b');if(b)b.textContent=woodN(f)}
 if(T.camp==null){campNear(cm,m);if(cm&&cm[0]<92&&!T.arm&&T.camp==null&&!near)near=[cm[0],cm[3],'c',{id:'c'+cm[1],n:CAMPS[cm[1]].n}]}else near=null;
 const e=$('.twe'),nk=near?near[1]+':'+near[2]+(near[3]?.id||''):'';
 if(e&&e.dataset.k!=nk){
  e.dataset.k=nk;
  T.near2=near;
  e.hidden=!near||!!(near[3]&&near[2]!='c'&&near[2]!='t'&&near[3].id==S.town?.id);
  if(near)e.textContent=near[3]?near[2]=='c'?'Sit together':near[2]=='t'?'See the tree':near[2]=='b'?'Sit on the bench':near[2]=='e'?'Enter the class':near[2]=='n'?'Open the Info Desk':near[2]=='q'?'Take the quiz':(near[3].id==S.town?.id?'My home':fkN(near[3])+'\'s')+' · Enter':S.town?'Move here':'Live here'
 }
 T.nr=near;
 // 이웃집 문 앞에 멈춰 서면 그 방을 미리 받아 둔다. 한 번 멈출 때 한 번만
 if(!near||typeof near[2]!='number'||!near[3]||near[3].id==S.town?.id||m.walk||T.path.length||T.camp!=null)T.ns='';
 else if(T.ns!=nk){T.ns=nk;T.nt=now}
 else if(T.nt&&now-T.nt>350){T.nt=0;doorPre(near[3])}
 const fd=din?0:T.fade;
 if(fd>0){
  x.setTransform(1,0,0,1,0,0);
  x.globalAlpha=Math.min(1,fd);
  x.fillStyle=T.dfd?dayTone().l>.5?'#4A3550':'#FFF1DC':'#FFFAF5';
  x.fillRect(0,0,c.width,c.height);
  x.globalAlpha=1;
  if((T.fade-=dt*(T.dfd?5:2.6))<=0)T.dfd=0
 }
}
// 가만히 있을 때는 덜 그린다: 폰이 덜 일하고 덜 뜨거워진다. 손을 대거나 누가 움직이면 바로 매 화면으로 돌아간다
let twHot=0,twLast=0,twSl=0;
// 지도 고리를 돌린다. 쉬는 중이었으면 바로 깨운다
// 이 파일은 앱 본체(app.js)보다 먼저 읽힌다. 켜지는 도중에 불릴 수 있으니 tab 이 생겼는지부터 본다
const twWake=()=>{if(twSl){clearTimeout(twSl);twSl=0}if(!twRaf&&typeof tab!='undefined'&&tab=='town')twRaf=requestAnimationFrame(twLoop)};
const twBusy=now=>{const m=T.me;if(now<twHot||m.walk||T.path.length||T.joy||T.drag||T.zt!=null||T.follow||T.vx||T.vy||T.fade>0||T.din||T.dout||typeof CO!='undefined'&&CO.path?.length)return 1;for(const o of LV.m.values())if(Math.abs(o.tx-o.x)>1.5||Math.abs(o.ty-o.y)>1.5)return 1;return 0};
function twLoop(now){
 twRaf=0;
 if(tab!='town')return;
 let rest=1;
 if(!document.hidden&&!$('#sheet').open&&!view){
  const b=twBusy(now);
  // 움직일 때: 화면이 1초에 120번 바뀌는 폰에서도 60번까지만 그린다(손가락으로 끌거나 벌릴 때는 다 그린다). 가만히 있을 때: 1초에 20번쯤
  if(b?T.drag||now-twLast>=10:now-twLast>=36){twLast=now;twDraw(now)}
  rest=!b
 }else twT=0;
 // 가만히 있을 때는 장면마다 깨지 않고 0.04초 쉰다. 화면을 누르면 twWake 가 바로 깨운다
 // 앱이 안 보이면 아예 멈춘다(다시 보이면 깨운다). 창이 덮고 있으면 0.25초마다만 살핀다(창이 닫히면 바로 깨운다)
 if(document.hidden)return;
 if(rest)twSl=setTimeout(twNap,$('#sheet').open||view?250:40);
 else twRaf=requestAnimationFrame(twLoop)
}
// 쉬다 깰 때: 창이 아직 덮고 있으면 그리기 고리를 돌리지 않고 0.25초 더 쉰다
function twNap(){
 if(typeof tab!='undefined'&&tab=='town'&&!document.hidden&&($('#sheet').open||view)){twSl=setTimeout(twNap,250);return}
 twSl=0;
 twWake()
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)twWake()});
document.querySelector('#sheet')?.addEventListener('close',()=>{if(twSl)twWake()});
for(const k of['pointerdown','pointermove','wheel','keydown','touchstart'])addEventListener(k,()=>{twHot=performance.now()+1200;if(twSl&&!document.querySelector('#sheet')?.open)twWake()},{passive:true,capture:true});
/* 움직이기: 조이스틱으로 걷거나, 톡 눌러서 보내거나, 밀어서 둘러본다 */
// 집을 돌아가는 길 찾기 (26칸 눈금에서 가장 짧은 길, 꺾임은 펴 준다)
function route(A,B){
 const G=26,
 cl=(a,b)=>{
  const n=Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/9);
  for(let i=1;i<n;i++)if(blocked(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n))return false;
  return true
 };
 if(cl(A,B))return[B];
 const X0=Math.min(A.x,B.x)-260,Y0=Math.min(A.y,B.y)-260,W=Math.ceil((Math.abs(A.x-B.x)+520)/G),H=Math.ceil((Math.abs(A.y-B.y)+520)/G);
 if(W*H>14000)return[B];
 const id=p=>Math.round((p.x-X0)/G)+Math.round((p.y-Y0)/G)*W,
 pt=i=>({x:X0+i%W*G,y:Y0+(i/W|0)*G}),
 s=id(A),
 e=id(B),
 from=new Int32Array(W*H).fill(-1),
 Q=[s];
 from[s]=s;
 for(let q=0;q<Q.length&&from[e]<0;q++){
  const i=Q[q],a=i%W,b=i/W|0;
  for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
   const c=a+u,d=b+v,j=c+d*W;
   if(c<0||d<0||c>=W||d>=H||from[j]>=0)continue;
   if(j!=e){const p=pt(j);if(blocked(p.x,p.y))continue}
   from[j]=i;
   Q.push(j)
  }
 }
 if(from[e]<0)return[B];
 let l=[B],i=from[e];
 while(i!=s){l.unshift(pt(i));i=from[i]}const o=[];
 let c=A;
 while(l.length){let n=0;for(let j=l.length-1;j>0;j--)if(cl(c,l[j])){n=j;break}c=l[n];o.push(c);l=l.slice(n+1)}
 return o
}
function go(X,Y,then){
 const m=T.me;
 X=Math.max(16,Math.min(COLS*CW-16,X));
 Y=Math.max(rowLo()*CH+30,Math.min((rowHi()+1)*CH-10,Y));
 if(!gOp(cellAt(X,Y)))return;
 if(blocked(X,Y))for(let d=8;d<90;d+=8){if(!blocked(X,Y+d)){Y+=d;break}}
 const p=route(m,{x:X,y:Y});
 let L=0,a=m;
 for(const q of p){L+=Math.hypot(q.x-a.x,q.y-a.y);a=q}
 T.path=p;
 T.spd=Math.max(230,L/1.7);
 T.then=then||null;
 T.follow=1;
 T.vx=T.vy=0;
 if(calm.matches){Object.assign(m,p.at(-1));T.path=[{x:m.x,y:m.y}]}
}
// 내가 집 앞에 멈춰 서면 집주인이 옆으로 한 걸음 비켜서 둘이 나란히 보인다
function aside(id,X,Y,m,dt){
 const M=T.as||=new Map(),a=X-m.x,q=!m.walk&&T.camp==null&&Math.abs(Y-m.y)<46&&a>-90&&a<48?48-a:0,o=M.get(id);
 const v=o==null||!dt?q:o+(q-o)*Math.min(1,dt*5);
 M.set(id,Math.abs(v)<.05?0:v);
 (T.ap||=new Map).set(id,[X+v,Y,performance.now()]);
 return v
}
function jump(f,s=-1){
 T.as?.clear();
 if(T.camp!=null){T.camp=null;if(S.town)api('camp',{r:-1}).catch(()=>{});sound();if(tab=='town')townTab()}
 f=Math.max(1,f);
 T.last=Math.max(T.last,f);
 const c=cell(f),d=s>=0?stand(f,s):{x:c.x+vx(CH/2),y:c.y+hy(CW/2)+14};
 T.me={...d,walk:0};
 T.path=[];
 T.then=null;
 T.joy=null;
 T.vx=T.vy=0;
 T.cx=d.x-(T.vw||390)/2;
 T.cy=d.y-(T.vh||700)*.5;
 T.fade=1;
 T.follow=0
}
/* ---------- 문으로 걸어 들어가기 ----------
   문 앞에서 위로 계속 밀면 들어간다. 방을 받는 동안 꼬물이는 문 안으로 사라지고, 손가락은 방으로 넘어간다(T.give → room.js).
   움직이는 동안 지도를 다시 그리지 않는다: 그려 둔 화면 한 장을 문을 가운데로 키우고(나올 때는 줄이고), 문 안의 불빛 같은 덮개(.twv)를 덮는다.
   이 둘은 화면 장치가 혼자 움직여 줘서, 그동안 방을 그리느라 바빠도 끊기지 않는다 */
// 들어갈 것 같은 집은 미리 받아 방까지 그려 둔다: 집을 눌러 걸어가는 동안, 들어가기 단추에 손이 닿을 때, 문 앞에 멈춰 섰을 때, 문 쪽으로 밀 때
function doorPre(h){
 const n=performance.now(),p=T.pre;
 if(p?.id==h.id&&n-p.t<6e4&&!(h.id==S.town?.id&&HS?.at===0))return p;
 const q=T.pre={id:h.id,t:n,p:hsGet(h.id,1)};
 q.p.then(r=>{if(T.pre==q)rmPre(r,1)},()=>{if(T.pre==q)T.pre=null});
 return q
}
function doorIn(f,s,h){
 if(T.din||T.camp!=null)return;
 const l=lot(f,s),d=T.din={x:l.x,y:l.y-2,q:0,t:performance.now()};
 T.zt=T.dout=null;
 T.follow=T.vx=T.vy=0;
 hap(8);
 fx('door');
 doorMv(d);
 doorPre(h).p.then(async r=>{
  const b=rmPre(r,1),w=(calm.matches?0:DOOR_MS+10)-(performance.now()-d.t);
  if(w>0)await new Promise(r=>setTimeout(r,w));
  rmPre(r);
  await Promise.race([b,new Promise(r=>setTimeout(r,900))]);
  if(T.din!=d)return;
  if(tab!='town'||view||$('#sheet').open)return doorEnd();
  const j=T.give?.()||null;
  T.dno=1;
  HS=r;
  if(T.pre)T.pre.used=1;
  house(h.id,1,{hand:r.mine||r.pal==1?j:null});
  doorEnd()
 }).catch(e=>{if(T.din==d){doorEnd();T.dno=1;oops(e)}})
}
const DOOR_MS=200,c01=v=>Math.max(0,Math.min(1,v));
function doorMv(d,out){
 const c=$('.town canvas');
 doorOff();
 if(!c)return;
 const v=document.createElement('div'),nt=dayTone().l>.5;
 v.className='twv';
 v.style.cssText=nt?'--fd:#4A3550;color:#FFF1DC':'--fd:#FFF1DC;color:#6b3a4a';
 // 방을 받는 데 오래 걸리면 알려 준다
 if(!out)v.innerHTML='<p>Opening the door</p>';
 c.parentNode.append(v);
 c.style.transformOrigin=`${(d.x-T.cx)*T.u}px ${(d.y-T.cy)*T.u}px`;
 T.dan=[v.animate(out?[{opacity:1},{opacity:0}]:[{opacity:0},{opacity:1}],{duration:out?200:90,delay:out?0:110,fill:'both'})];
 if(!calm.matches)T.dan.push(c.animate(out?[{transform:'scale(1.25)'},{transform:'scale(1)'}]:[{transform:'scale(1)'},{transform:'scale(1.35)'}],{duration:out?260:DOOR_MS,easing:out?'cubic-bezier(.33,1,.68,1)':'cubic-bezier(.11,0,.5,0)',fill:out?'none':'forwards'}))
}
function doorOff(){for(const a of T.dan||[])a.cancel();T.dan=null;$('.twv')?.remove()}
function doorEnd(){
 const d=T.din;
 if(!d&&!T.dout)return;
 T.fade=!d||$('#sheet').open?1:c01((performance.now()-d.t-110)/90);
 T.dfd=1;
 T.din=T.dout=null;
 T.follow=1;
 doorOff()
}
// 방에서 나온 때: 문에서 물러나며 마을이 나타난다. 마을을 한 번 그린 다음에 doorMv(T.dout,1)로 움직인다
function doorOut(f,s){
 const l=lot(f,s);
 T.fade=T.dfd=0;T.dno=1;
 T.dout={x:l.x,y:l.y-2,t:performance.now()}
}
function doorTick(now,dt){
 const d=T.din,n=T.nr,j=T.joy,o=T.dout;
 if(o&&now-o.t>=270){T.dout=null;T.follow=1;doorOff()}
 if(d){
  // 기다리는 동안 아래로 당기면 그만둔다
  if(j&&j.y>.5){doorEnd();T.dno=1;return null}
  d.q=c01((now-d.t)/DOOR_MS);
  return d
 }
 if(!j||j.y>-.2)T.dno=0;
 const m=T.me,l=n&&n[3]&&typeof n[2]=='number'&&T.camp==null&&!T.dno&&lot(n[1],n[2]);
 // 문으로 다가가면 방을 미리 받아 둔다
 if(l&&j&&j.y<-.3&&Math.abs(m.x-l.x)<40&&m.y<l.y+60)doorPre(n[3]);
 if(l&&j&&j.y<-.45&&Math.abs(j.x)<-j.y*1.1&&Math.abs(m.x-l.x)<30&&m.y>=l.y&&m.y<l.y+12){T.dp=(T.dp||0)+dt;if(T.dp>.14){T.dp=0;doorIn(n[1],n[2],n[3])}}else T.dp=0;
 return T.din||null
}
const hitHouse=(X,Y)=>{
 if(cellAt(X,Y)<0)return benchHit(X,Y)||pkbHit(X,Y)||(pkHit(X,Y)?{f:-1,s:'t'}:undefined);
 for(const[f,w]of T.woods){
  const c=cell(f);
  if(X<c.x-20||X>c.x+CW+20||Y<c.y-20||Y>c.y+CH+20)continue;
  for(const b of wbAt(f))if(Math.abs(X-b.x)<46&&Y>b.y-50&&Y<b.y+14)return{f,s:'b',h:{id:b.i}};
  if(Math.abs(X-c.x-QZP[0])<30&&Y>c.y+QZP[1]-98&&Y<c.y+QZP[1]+8)return{f,s:'q'};
  if(Math.hypot((X-c.x-645)/165,(Y-c.y-395)/100)<1)return{f,s:'c'};
  for(let s=0;s<12;s++){
   const l=lot(f,s),h=w.m.get(s),d=stand(f,s);
   if(!h&&lotShut(f,w).has(s))continue;
   if(h&&Math.abs(X-l.x+84)<24&&Y<l.y+66&&Y>l.y)return{f,s,h,mb:1};
   if(Math.abs(X-l.x)<58&&Y<l.y+(h?.w.length?76:30)&&Y>l.y-(h?138:58)||h&&!h.rest&&Math.abs(X-d.x-(T.as?.get(h.id)||0))<26&&Y<d.y+8&&Y>d.y-74)return{f,s,h}
  }
 }
};
const enter=(f,s,h)=>s=='b'?bnSit(h.i):s=='e'?eduSheet():s=='n'?bdSheet():s=='q'?A.qzHub():s=='t'?treeSheet():s=='c'?(S.town?campIn(thk(f),landAt(f)):joinSheet()):h?doorIn(f,s,h):S.town?mvSheet(f,s):joinSheet([f,s]);
const ZMIN=.7,ZMAX=1.6;
// 손가락 사이의 땅이 그대로 붙어 있게 확대한다. 끝에 닿으면 살짝 늘어났다가 돌아온다
function zoomAt(z,px,py){const u=T.u0||1,wx=T.cx+px/T.u,wy=T.cy+py/T.u;T.z=z;T.u=u*z;T.cx=wx-px/T.u;T.cy=wy-py/T.u}
function twPad(c){
 const P=new Map();
 let p=null,g=null;
 const box=()=>c.parentNode.getBoundingClientRect(),
 loc=e=>{const b=box();return[e.clientX-b.left,e.clientY-b.top]},
 at=e=>{const[a,b]=loc(e);return[a/T.u+T.cx,b/T.u+T.cy]},
 soft=z=>z<ZMIN?ZMIN-(ZMIN-z)*.3:z>ZMAX?ZMAX+(z-ZMAX)*.3:z;
 const two=()=>{const[a,b]=[...P.values()];return{d:Math.max(20,Math.hypot(a[0]-b[0],a[1]-b[1])),x:(a[0]+b[0])/2,y:(a[1]+b[1])/2}};
 c.addEventListener('pointerdown',e=>{
  if(P.size>1)return;
  document.activeElement?.closest?.('.chb')&&document.activeElement.blur();
  P.set(e.pointerId,loc(e));
  try{c.setPointerCapture(e.pointerId)}catch(_){}T.vx=T.vy=0;
  T.zt=null;
  if(P.size==2){const q=two();if(p?.mv)jOff();p=null;g={...q,z:T.z};T.drag=1;T.follow=0;return}
  p={id:e.pointerId,x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,lt:e.timeStamp,vx:0,vy:0,mv:0}
 });
 // 아무 데나 눌러 끌면 그 자리에 동그라미가 생기고, 멀리 끌면 따라온다. 두 손가락은 확대와 둘러보기
 const JR=40,
 jEl=()=>$('.twj'),
 jOff=()=>{const e=jEl();if(e){e.classList.remove('fl');e.style.left=e.style.top='';$('i',e).style.transform=''}T.joy=null;T.hold=0},
 jAt=e=>{
  p.cx=e.clientX;p.cy=e.clientY;
  const[a,b]=loc(e);
  let dx=a-p.ox,dy=b-p.oy,n=Math.hypot(dx,dy);
  if(n>JR*1.35){const q=1-JR*1.35/n;p.ox+=dx*q;p.oy+=dy*q;dx=a-p.ox;dy=b-p.oy;n=JR*1.35}
  const el=jEl();
  if(el){
   el.classList.add('fl');
   el.style.left=p.ox+'px';
   el.style.top=p.oy+'px';
   const u=Math.min(1,JR*.8/(n||1));
   $('i',el).style.transform=`translate(${dx*u}px,${dy*u}px)`
  }
  if(T.camp!=null&&T.hold)return;
  const z=Math.min(1,n/JR);
  T.joy=z<.14?null:{x:dx/n*z*1.15,y:dy/n*z*1.15}
 };
 c.addEventListener('pointermove',e=>{
  if(!P.has(e.pointerId))return;
  P.set(e.pointerId,loc(e));
  if(g){const q=two();T.cx-=(q.x-g.x)/T.u;T.cy-=(q.y-g.y)/T.u;g.x=q.x;g.y=q.y;zoomAt(soft(g.z*q.d/g.d),q.x,q.y);T.zp=[q.x,q.y];return}
  if(p?.id!=e.pointerId)return;
  if(!p.mv){if(Math.hypot(e.clientX-p.x,e.clientY-p.y)<9)return;p.mv=1;const b=box();p.ox=p.x-b.left;p.oy=p.y-b.top;hap(6)}
  jAt(e)
 });
 const up=e=>{
  if(!P.delete(e.pointerId))return;
  if(g){
   if(!P.size){g=null;T.drag=0;T.zt=Math.max(ZMIN,Math.min(ZMAX,T.z));S.opt.zm=Math.round(T.zt*100)/100;save();if(T.camp!=null)T.follow=1}
   return
  }
  if(p?.id!=e.pointerId)return;
  const q=p;
  p=null;
  if(q.mv)return jOff();
  if(e.type=='pointercancel')return;
  const[X,Y]=at(e);
  if(coHit(X,Y)){hap(6);let o=0;const f=()=>{if(!o){o=1;c.removeEventListener('click',f);coSheet()}};c.addEventListener('click',f);setTimeout(f,400);return}
  const h=hitHouse(X,Y);
  if(T.camp!=null)return;
  T.tap={x:X,y:Y,t:performance.now()};
  hap(6);
  if(h?.s=='b')bnSit(h.h.id);
  else if(h){
   const d=h.mb?{x:lot(h.f,h.s).x-60,y:lot(h.f,h.s).y+68}:h.s=='c'?{x:cell(h.f).x+645,y:cell(h.f).y+470}:h.s=='q'?{x:cell(h.f).x+QZP[0],y:cell(h.f).y+QZP[1]+24}:h.s=='t'?{x:TX,y:TY+44}:h.s=='e'||h.s=='n'?{x:pkbAt(h.s).x,y:pkbAt(h.s).y+28}:front(h.f,h.s);
   if(!h.mb&&h.h&&typeof h.s=='number')doorPre(h.h);
   go(d.x,d.y,()=>h.mb?mailAt(h.h):enter(h.f,h.s,h.h))
  }else go(X,Y)
 };
 c.addEventListener('pointerup',up);
 c.addEventListener('pointercancel',up);
 c.addEventListener('wheel',e=>{
  e.preventDefault();
  T.follow=0;
  T.vx=T.vy=0;
  if(e.ctrlKey){const[a,b]=loc(e);zoomAt(Math.max(ZMIN,Math.min(ZMAX,T.z*Math.exp(-e.deltaY*.01))),a,b);S.opt.zm=T.z;return}
  T.cx+=e.deltaX/T.u;
  T.cy+=e.deltaY/T.u
 },{passive:false});
 const K=new Set(),
 dirs={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]},
 kj=()=>{let a=0,b=0;for(const q of K){a+=dirs[q][0];b+=dirs[q][1]}const n=Math.hypot(a,b);T.joy=n?{x:a/n,y:b/n}:null};
 c.addEventListener('keydown',e=>{if(dirs[e.key]){e.preventDefault();K.add(e.key);kj()}else if(e.key=='Enter'&&T.near2)WA.twEnter()});
 c.addEventListener('keyup',e=>{if(K.delete(e.key))kj()});
 c.addEventListener('blur',()=>{K.clear();T.joy=null});
 // 조이스틱: 살짝 밀면 천천히, 끝까지 밀면 뛴다
 const J=$('.twj'),N=$('.twj i');
 let j=null,jl=[0,0];
 const mv=e=>{
  jl=[e.clientX,e.clientY];
  if(T.camp!=null&&T.hold)return;
  const b=J.getBoundingClientRect(),R=b.width/2;
  let a=e.clientX-b.left-R,d=e.clientY-b.top-R;
  const n=Math.hypot(a,d),z=Math.min(1,n/(R*.8));
  if(n>R*.62){a*=R*.62/n;d*=R*.62/n}N.style.transform=`translate(${a}px,${d}px)`;
  T.joy=z<.16?null:{x:a/(Math.hypot(a,d)||1)*z*1.15,y:d/(Math.hypot(a,d)||1)*z*1.15}
 },
 off=e=>{if(e.pointerId!=j)return;j=null;T.joy=null;T.hold=0;N.style.transform=''};
 J.addEventListener('pointerdown',e=>{if(j!=null)return;e.preventDefault();j=e.pointerId;T.hold=0;try{J.setPointerCapture(j)}catch(_){}hap(6);mv(e)});
 J.addEventListener('pointermove',e=>{if(e.pointerId==j)mv(e)});
 for(const q of['pointerup','pointercancel','lostpointercapture'])J.addEventListener(q,off);
 // 누르고 있던 손가락을 방으로 넘긴다: {id, 지금 자리, 기운 정도}
 T.give=()=>{
  const v=T.joy||{x:0,y:0},o=j!=null?{id:j,x:jl[0],y:jl[1]}:p?.mv?{id:p.id,x:p.cx,y:p.cy}:null;
  P.clear();
  p=g=null;
  j=null;
  T.drag=0;
  N.style.transform='';
  K.clear();
  jOff();
  return o&&{...o,vx:v.x/1.15,vy:v.y/1.15}
 };
 // 방에서 나올 때 손가락을 돌려받는다
 T.take=h=>{
  const b=box();
  P.clear();
  P.set(h.id,[h.x-b.left,h.y-b.top]);
  try{c.setPointerCapture(h.id)}catch(_){return void P.clear()}
  p={id:h.id,x:h.x,y:h.y,mv:1,ox:h.x-b.left-h.vx*JR,oy:h.y-b.top-h.vy*JR};
  jAt({clientX:h.x,clientY:h.y})
 }
}
const TIC={
 talk:'<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.500 3.500V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8 11h.1M12 11h.1M16 11h.1"/>',
 map:'<path d="M9 4L3.500 6v14L9 18l6 2l5.500-2V4L15 6zM9 4v14M15 6v14"/>',
 pal:'<circle cx="9" cy="8" r="3.500"/><path d="M2.500 19.500q.5-6 6.500-6t6.500 6M15.500 4.800a3.500 3.500 0 0 1 0 6.400M18 14q3 1.300 3.500 5.500"/>',
 tree:'<path d="M12 21v-7M8 21h8M7.500 14.500a4.500 4.500 0 0 1-1.500-8.700a6 6 0 0 1 11.600-.3a4.500 4.500 0 0 1-1.100 9z"/>',
 hut:'<path d="M4 11l8-7l8 7M6 9.500V20h12V9.500M10 20v-5h4v5"/>',
 smile:'<circle cx="12" cy="12" r="8.500"/><path d="M8.500 14q3.500 3.500 7 0M9 9.500v.1M15 9.500v.1"/>',
 up:'<path d="M14 4h5v16h-5M10 8l-4 4l4 4M6 12h9"/>',
 play:'<path d="M8 5.500v13l10.500-6.500z" fill="currentColor"/>',
 stop:'<rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/>',
 plus:'<path d="M12 5.500v13M5.500 12h13"/>',
 minus:'<path d="M5.500 12h13"/>'
},
ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${TIC[n]}</svg>`;
const landAt=f=>decoOf(f).find(d=>d.t=='land');
function townTab(){
 const j=S.town;
 $('#view').innerHTML=`<div class="town"><canvas tabindex="0" role="application" aria-label="Knitwood village. Walk with the arrow keys and press Enter to go into a nearby home"></canvas><div class="twj" aria-hidden="true"><i></i></div><button class="btn main twe" data-a="twEnter" hidden></button><div class="tw1"><b>${woodN(T.f||j?.f||1)}</b><small class="lvn" ${LV.n?'':'hidden'}>${lvSay()}</small></div><button class="mm" data-a="twMap" aria-label="Open forest map"><canvas aria-hidden="true"></canvas></button><button class="gear twh" data-a="twHere" aria-hidden="true" tabindex="-1"></button><button class="cob" data-a="coS" aria-label="Ask Coco">${coS()}</button><button class="cob dxb" data-a="dxS" aria-label="Finds book">${dxIc()}<i class="dot" ${S.dxn?'':'hidden'}></i></button><button class="cob snb" data-a="snd" aria-label="Sounds while you knit"><svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg></button><div class="twb"><button class="fb mpb" data-a="twMap">${ic("map")}Map</button><button class="fb tgo" data-a="trGo" aria-label="Go see the Coco Tree">${ic("tree")}Tree</button><button class="fb" data-a="twPals">${ic("pal")}Pals<i class="dot rqn" hidden></i></button><button class="fb fbt" data-a="tkOpen" aria-label="Talk">${ic("talk")}<i class="dot tkn" ${TK.nw?'':'hidden'}></i></button><button class="fb pri" data-a="twHome">${ic("hut")}${j?'My home<i class="dot" hidden></i>':'Move in'}</button></div></div>`;
 twPad($('.town canvas'));
 $('.twe').addEventListener('pointerdown',()=>{const n=T.near2;if(n&&n[3]&&typeof n[2]=='number')doorPre(n[3])});
 $('.town [data-a=twHome]').addEventListener('pointerdown',()=>{if(S.town)doorPre(S.town)});
 // 소리 장치를 처음 여는 데 잠깐 멈칫한다. 걷기 시작하는 순간이 아니라 가만히 있을 때 미리 열어 둔다
 setTimeout(()=>{if(tab=='town'&&!AC&&fxOn()&&!S.opt.cq&&navigator.userActivation?.hasBeenActive)try{ac()}catch(e){}},700);
 paint($('.cob'));
 paint($('.dxb'));
 T.told=0;
 twT=0;
 twSize();
 if(!T.me){T.last=Math.max(8,j?.f||1);jump(j?.f||1,j?j.s:-1)}
 if(T.gift!=null)twDot(T.gift);
 palN(T.rq);
 twWake();
 if(T.camp!=null)return campUI();
 if(!S.opt.tw){S.opt.tw=1;save();toast('Press and drag to walk. Zoom with two fingers')}
 campsGet()
}
/* ---------- 숲 지도, 뜨친 ---------- */
// 큰 지도: 왼쪽 위 작은 지도를 그대로 키운 모양. 길, 숲, 우리 집, 내가 선 자리가 진짜 자리와 같다. 누르면 걸어간다
const mpRd=(()=>{
 let v='',h='';
 for(let q=0;q<=CH;q+=56)v+=`${q?'L':'M'}${(vx(q)/8).toFixed(1)} ${q/8}`;
 for(let q=0;q<=CW;q+=56)h+=`${q?'L':'M'}${q/8} ${(hy(q)/8).toFixed(1)}`;
 return v+h
})();
function mpWood([f,n,o]){
 const e=thm(f),
 c=thk(f),
 tr=dood(treeA(c,e.t[0],0,1),'mp'+f,{k:.8,h:0}).replace(/<\/?svg[^>]*>/g,''),
 at=(x,y,s,g)=>`<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`,
 cn=T.camps.n[c];
 return`<button data-a="twGo" data-id="${f}" ${f==T.f?'aria-current="true"':''}><svg viewBox="0 0 105 140" aria-hidden="true"><path d="M0 0H105V140H0Z" fill="${e.g}"/>${e.sea?`<path d="M${SEAX/8} 0H105V140H${SEAX/8}Z" fill="#7FC6DC"/><path d="M${SEAX/8} 0q-4 12 0 23t0 24t0 23t0 23t0 24t0 23" fill="none" stroke="#fff" stroke-width="2.500"/>`:''}<path d="${mpRd}" fill="none" stroke="#D9BFA6" stroke-width="13"/><path d="${mpRd}" fill="none" stroke="#FFF6EC" stroke-width="10"/>${at(18,57,.36,tr)}${at(35,34,.26,tr)}${at(e.sea?80:79,53,e.sea?.27:.33,doodIn(LAND[c](),'-86 -114 172 126','ml'+c,{k:.8,h:0}))}${at(17,97,.28,tr)}${e.sea?'':at(90,99,.28,tr)}</svg><span><b>${woodN(f)}</b><small>${n?n+' homes':'Empty forest'}${cn?`, ${CAMPS[c].n.replace(' circle','')} ${cn}`:''}</small></span>${o?`<i aria-label="${o} knitting">${o}</i>`:''}</button>`
}
// 공원 칸: 네 숲길이 만나는 마당과 큰 나무
function mpPark(){
 const d=TR.v;
 return`<button data-a="trGo" class="mpp" ${T.f<0?'aria-current="true"':''}><svg viewBox="0 0 105 140" aria-hidden="true">${FOREST.tile.park(mpRd)}</svg><em class="mptr">${trMini()}</em><span><b>Tree Park</b>${d&&!d.d?`<small>Outfit ${Math.floor(d.r/d.g*100)}%</small>`:''}</span></button>`
}
// 아직 안 열린 칸: 빽빽한 숲
const mpWild=f=>`<div class="mpw"><svg viewBox="0 0 105 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${FOREST.tile.wild(f)}</svg><span><b>Room to grow</b><small>Opens as neighbors move in</small></span></div>`;
function mpDraw(m){
 const by=new Map((m?.f||[]).map(q=>[q[0],q])),
 a0=rowLo(),
 a1=rowHi(),
 H=(a1-a0+1)*CH,
 at=(X,Y)=>`left:${(X/(CW*COLS)*100).toFixed(2)}%;top:${((Y-a0*CH)/H*100).toFixed(2)}%`,
 w=S.town,
 me=T.me,
 h=w&&lot(w.f,w.s),
 cs=[];
 for(let r=a0;r<=a1;r++)for(let c=0;c<COLS;c++){const f=fAt(c,r);cs.push(f<0?mpPark():isWood(f)?mpWood(by.get(f)||[f,0,0]):mpWild(f))}
 smk('map',mapSheet),sheet(`<h2>Forest map</h2><p class="muted mps">${!m?'Tap a place to walk there.':`Tap a place to walk there. ${m.on?`${m.on} home${(m.on)==1?'':'s'} knitting now.`:m.bot?`${m.all} home${(m.all)==1?'':'s'} and ${m.bot} of Coco's folk live here.`:`${m.all} home${(m.all)==1?'':'s'} in all.`}`}</p><div class="mpb2" style="aspect-ratio:${CW*COLS}/${H}"><div class="mpg">${cs.join('')}</div>${h?`<div class="mph" style="${at(h.x,h.y)}" role="img" aria-label="My home"><svg viewBox="-16 -16 32 32"><path d="M-13 0L0-12L13 0H9V12H-9V0Z" fill="#C24D6B" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M-3 12V4H3V12Z" fill="#fff"/></svg></div>`:''}${me?`<div class="mpm" style="${at(me.x,me.y)}" role="img" aria-label="You are here">${dFace2()}<b>Me</b></div>`:''}</div>${w?`<button type="button" class="btn dfx lvh" style="margin-top:14px" data-a="lvHid" aria-pressed="${!S.opt.hid}"><b>Show me walking</b><i></i></button>`:''}`);
 mpFix()
}
// 내 표시나 집이 숲 이름표에 걸리면 이름표 바로 위로 올린다. 둘이 겹치면 집을 옆으로 민다
function mpFix(){
 const R=e=>e.getBoundingClientRect(),hit=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom-2&&a.bottom>b.top+2,
 N=[...document.querySelectorAll('.mpb2 button>span')],me=$('.mpm'),hm=$('.mph');
 for(const[e,b,f]of[[me,$('.mpb2 [aria-current]'),.88],[hm,$(`.mpb2 [data-a=twGo][data-id="${S.town?.f}"]`),.5]]){
  if(!e)continue;
  e.style.translate='';
  const r=R(e),q=N.map(R).find(q=>hit(r,q));
  if(!q)continue;
  // 위로 올리면 위 칸(다른 숲)으로 넘어가고, 아래로 내리면 내 칸에 남을 때만 내린다
  const up=q.top-r.bottom+2,dn=q.bottom-r.top-2,t=b&&R(b),y=r.top+r.height*f;
  e.style.translate=`0 ${Math.round(t&&y+up<t.top&&y+dn<t.bottom?dn:up)}px`
 }
 if(me&&hm&&hit(R(me),R(hm))){const y=hm.style.translate.split(' ')[1]||'0px',d=R(hm).left+15<R(me).left+22&&R(me).left>40?-34:34;hm.style.translate=`${Math.round(R(me).left+22-R(hm).left-15)+d}px ${y}`}
}
let mpC=null;
async function mapSheet(){
 mpDraw(mpC);
 try{
  const[m]=await Promise.all([api('map'),trGet()]);
  T.campsT=0;
  await campsGet();
  if(!$('#sheet .mpb2'))return;
  mpC=m;
  T.last=Math.max(T.last,...m.f.map(q=>q[0]));
  mpDraw(m)
 }catch(e){if(!mpC){close();oops(e)}}
}
// 먼 곳까지 길을 따라 걷는다. 가로 길 하나와 세로 길 둘이면 어디든 닿는다. 공원을 지날 때는 나무를 빙 돌아간다. 멀수록 빨리 달려서 5초 안에 도착한다
function trek(X,Y,then){
 const m=T.me,cr=(x,y)=>[Math.max(0,Math.min(COLS-1,Math.floor(x/CW))),Math.floor(y/CH)],[a,p]=cr(m.x,m.y),[b,q]=cr(X,Y);
 T.joy=null;
 if(a==b&&p==q||calm.matches)return go(X,Y,then);
 const L=[],
 V=(c,y0,y1)=>{const n=Math.max(1,Math.round(Math.abs(y1-y0)/70)),s=X<TX?-1:1;for(let i=0;i<=n;i++){const y=y0+(y1-y0)*i/n;L.push({x:c*CW+vx((y%CH+CH)%CH)+(c==1?pkArc(y)*s:0),y})}},
 H=(r,x0,x1)=>{const n=Math.max(1,Math.round(Math.abs(x1-x0)/70));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;L.push({x,y:r*CH+hy(x%CW)})}},
 mx=c=>c*CW+vx(CH/2),
 my=r=>r*CH+hy(CW/2),
 // 그 줄의 a 칸에서 b 칸까지 사이가 다 열려 있는가, 그 칸의 p 줄에서 q 줄까지가 다 열려 있는가
 okH=r=>{for(let c=Math.min(a,b);c<=Math.max(a,b);c++)if(!gOp(fAt(c,r)))return 0;return 1};
 if(a==b)V(a,m.y,Y);
 else{
  const u=v=>v-Math.sign(v),h=[p,q,u(Math.abs(p)>Math.abs(q)?p:q),u(p),u(q),0].find(okH)??0;
  if(h!=p)V(a,m.y,my(h));
  H(h,h==p?m.x:mx(a),h==q?X:mx(b));
  if(h!=q)V(b,my(h),Y)
 }
 const e=L.at(-1);
 if(blocked(X,Y))for(let d=4;d<40;d+=4)if(!blocked(X-d,Y)){X-=d;break}if(blocked(X,Y))for(let d=8;d<90;d+=8)if(!blocked(X,Y+d)){Y+=d;break}
 const o=[...route(m,L[0]),...L.slice(1),...route(e,{x:X,y:Y})];
 let D=0,c=m;
 for(const z of o){D+=Math.hypot(z.x-c.x,z.y-c.y);c=z}
 T.path=o;
 T.spd=Math.max(280,D/5);
 T.then=then||null;
 T.follow=1;
 T.vx=T.vy=0
}
// 창을 닫고 걷기 시작한다. 모임터에 앉아 있었으면 먼저 일어난다
function walkTo(X,Y,then){close();if(T.camp!=null)campOut();if(!T.me||tab!='town'){tab='town';view=null;render();nav()}hap(6);trek(X,Y,then)}
const faceS=h=>`<svg viewBox="-68 -162 136 178">${critter(h.k,h.c,{cloth:h.cl||'#D98891',acc:ACCS[h.ac]?h.ac:'',knit:false})}</svg>`,
row=h=>`<button class="twr" data-a="twIn" data-id="${h.id}">${h.k?faceS(h):''}<span><b>${esc(fkN(h))}</b><small>${h.f?woodN(h.f):''}${h.on?`<em>${h.f?' · ':''}knitting now</em>`:''}</small></span></button>`;
// 뜨친: 요청을 보내고 상대가 수락하면 서로 뜨친이 된다
const palN=n=>{
 T.rq=n||0;
 const d=$('.twb .rqn');
 if(d){d.hidden=!T.rq;d.textContent=T.rq>9?'9+':T.rq||'';d.closest('button').setAttribute('aria-label',T.rq?`Knit pals, ${T.rq} request${(T.rq)==1?'':'s'} received`:'Knit pals')}
};
// 뜨친이 몇인지. 칭호와 방 가구가 이 수를 본다(S.fr는 뜨친이 생기기 전에 담아 둔 집이라 늘지 않는다)
const palCnt=n=>{if(n==null||n===S.pn)return;S.pn=n;save()};
const palRow=(h,b)=>`<div class="twr">${`<button class="pin" data-a="twIn" data-id="${h.id}">${h.k?faceS(h):''}<span><b>${esc(fkN(h))}</b><small>${h.f?woodN(h.f):''}${h.on?`<em>${h.f?' · ':''}knitting now</em>`:''}</small></span></button>`}${b.map(([m,t,c])=>`<button class="btn ${c||''}" data-a="palAct" data-id="${m}.${h.id}">${t}</button>`).join('')}</div>`;
// 뜨친 창. PLD 받아 온 목록, PLN 칸마다 보이는 수, PLF 펼친 줄(sent 보낸 요청, old 전에 담아둔 집)
let PLD=null,PLN={},PLF=new Set;
const PLR={
 pt:[n=>`Patterns for you ${n}`,q=>shRow(q)],
 rq:[n=>`Requests received ${n}`,h=>palRow(h,[['yes','Accept','main'],['no','Decline']])],
 fr:[n=>`Knit pals ${n}`,h=>palRow(h,[])],
 sent:[n=>`Requests sent ${n}`,h=>palRow(h,[['undo','Cancel']])],
 old:[n=>`Saved homes ${n}`,h=>palRow({...h,k:''},[['ask','Request']])]
},
palMoT=(k,n)=>k=='pt'?`Show ${n} more`:`Show ${n} more`,
palNew=()=>{PLD=null;PLF=new Set;PLN={pt:2,rq:2,fr:innerHeight>=620?5:3,sent:5,old:5}},
palL=k=>{const l=PLD[k],n=foN(l.length,PLN[k]);return l.slice(0,n).map(PLR[k][1]).join('')+(l.length>n?foM('palMo',palMoT(k,l.length-n),k):'')},
// 받은 것이 맨 위, 그다음 뜨친. 보낸 요청과 전에 담아둔 집은 접은 한 줄
plHtml=()=>{
 const T1=k=>PLD[k].length?`<p class="pl">${PLR[k][0](PLD[k].length)}</p>${palL(k)}`:'',
 F=['sent','old'].filter(k=>PLD[k].length).map(k=>{const on=PLF.has(k);return`<div class="foi"><button type="button" class="foh" data-a="palFo" data-id="${k}" aria-expanded="${on}"><span><b>${PLR[k][0](PLD[k].length)}</b></span></button><div class="fob"${on?'':' hidden'}>${on?palL(k):''}</div></div>`}).join('');
 return T1('pt')+T1('rq')+T1('fr')+(F&&`<div class="grp fol">${F}</div>`)||`<div class="bde"><b>No knit pals yet</b><p>${S.town?'Search by name, or send a pal request from a home you visit.':'Build a home and you can send and receive knit pal requests.'}</p></div>`
};
async function palsDraw(){
 const b=$('#twl.pals');
 if(!b)return;
 let d;
 try{d=S.town?await api('pals'):{fr:[],rq:[],sent:[]}}catch(e){
  if(e.message=='none')d={fr:[],rq:[],sent:[]};
  else{if(b.isConnected&&!b.dataset.q&&!PLD)b.innerHTML='<p class="muted" style="margin-top:16px">Couldn\'t load your knit pals.</p><button class="btn" data-a="twPals">Reload</button>';return}
 }
 if(!b.isConnected||b.dataset.q)return;
 palN(d.rq.length+(d.pt||[]).length);
 if(S.town)palCnt(d.fr.length);
 const on=new Set([...d.fr,...d.rq,...d.sent].map(h=>h.id)),old=(S.fr||[]).filter(q=>!on.has(q.id)&&q.id!=S.town?.id);
 if(old.length!=(S.fr||[]).length){S.fr=old;save()}
 // 받은 것이 있으면 뜨친을 하나 덜 보여서, 아래 접힌 줄까지 첫 화면에 들게 한다
 if(!PLD&&d.rq.length+(d.pt||[]).length)PLN.fr--;
 // 지금 뜨는 중인 뜨친이 먼저. 나머지 차례는 그대로
 PLD={pt:d.pt||[],rq:d.rq,fr:[...d.fr].sort((x,y)=>!!y.on-!!x.on),sent:d.sent,old};
 // 다시 그려도 누르던 단추에 초점을 돌려준다
 const f=b.contains(document.activeElement)?document.activeElement.dataset:null;
 b.classList.remove('ldg');
 b.innerHTML=plHtml();
 if(f)[...b.querySelectorAll('button')].find(q=>q.dataset.a==f.a&&q.dataset.id==f.id)?.focus({preventScroll:true});
 fillImgs(b)
}
// bk: 뜨친 집에 들렀다 뒤로 온 것. 펼친 것과 보던 자리를 그대로 둔다
async function palsSheet(bk){
 if(bk!==1||!PLD)palNew();
 smk('pal',()=>palsSheet(1)),sheet(`<h2>Knit pals</h2><form data-tw="find" class="cf"><input name="q" maxlength="8" placeholder="Search by name" aria-label="Knit pal's name" autocomplete="off"><button class="btn main">Search</button></form><div id="twl" class="pals${!PLD&&S.pn>3?' ldg':''}" aria-live="polite">${PLD?plHtml():'<p class="muted" style="margin-top:16px">Checking who\'s around</p>'}</div>${S.town?'<div class="foz"><button class="btn wd" data-a="twInv">Invite a friend next door</button></div>':''}`);
 await palsDraw()
}
Object.assign(WA,{
 palFo(k,e,el){
  const b=el.nextElementSibling;
  // 얼굴 그림은 보일 때만 구워지므로, 펴기 바로 전에 채운다
  if(!PLF.has(k))b.innerHTML=palL(k);
  if(foTap(el)){PLF.add(k);fillImgs(b)}else PLF.delete(k)
 },
 palMo(k,e,el){
  const l=PLD[k],a=foN(l.length,PLN[k]),n=foN(l.length,PLN[k]=a+10),p=el.parentNode,i=[...p.children].indexOf(el);
  el.insertAdjacentHTML('beforebegin',l.slice(a,n).map(PLR[k][1]).join(''));
  if(l.length>n)el.textContent=palMoT(k,l.length-n);else el.remove();
  p.children[i]?.querySelector('button').focus({preventScroll:true});
  fillImgs(p)
 }
});

const FKNM=['Sleevie','Yarn Tree','Half-Knit','Hat-House Acorn','Needlehog','Scrap','Dawdle'],
fkN=h=>h.bot&&LANG!='ko'&&FKNM[h.bot-1]||h.n;
const FOLKT=[
 'Sleevie knits just a few rows a day. Slow, but every day. That\'s why the sleeves keep getting longer.',
 'Yarn Tree rips out and starts again when unhappy. So the rows sometimes go down.',
 'Half-Knit isn\'t finished being knitted yet. Loves colors, so every piece is a different color.',
 'Hat-House Acorn dozes inside the hat by day and knits at night.',
 'Needlehog has just learned. Keeps making coasters with a pouty face.',
 'Scrap gazes at the sky from the nest and keeps daydreaming. Still knits to the very end.',
 'Dawdle carries home around piggyback. Knits one very long scarf, just two rows a day. Has never once hurried.'
],
FKN='Coco\'s folk',
FKC='Coco brought them here. Not a person; they move by a set routine.',
palTx={0:['Send knit pal request','main','ask'],1:['Knit pals','on','cut'],2:['Request sent, cancel','','undo'],3:['Accept knit pal request','main','yes']};
async function palDo(m,id,n){
 const r=await api('pal',{to:id,m});
 S.fr=(S.fr||[]).filter(q=>q.id!=id);
 save();
 if(m=='yes'||m=='no')palN(Math.max(0,(T.rq||0)-1));
 if(r.pal==1)palCnt((S.pn||0)+1);else if(m=='cut')palCnt(Math.max(0,(S.pn||0)-1));
 toast(r.pal==1?`${n?n+' and you: ':''}Knit pals now!`:m=='ask'?'Request sent. Once they accept, you\'re knit pals':m=='no'?'Request deleted':m=='undo'?'Request canceled':'You\'re no longer knit pals');
 return r.pal
}
document.addEventListener('submit',async e=>{
 const k=e.target.dataset?.tw;
 if(!k)return;
 e.preventDefault();
 const d=Object.fromEntries(new FormData(e.target));
 try{
  if(k=='find'){
   const q=d.q.trim();
   if(!q){const b=$('#twl');if(b){delete b.dataset.q;palsDraw()}return}
   const r=await api('find?q='+encodeURIComponent(q)),b=$('#twl');
   if(!b)return;
   b.dataset.q=1;
   b.innerHTML=r.l.length?r.l.map(row).join(''):'<p class="muted" style="margin-top:16px">Nobody has that name yet.</p>';
   fillImgs(b)
  }
  if(k=='join'){const b=$('button.main',e.target);b.disabled=true;try{await moveIn(d.n.trim()||'Knit pals',d.o)}finally{b.disabled=false}}
  if(k=='name'){
   const n=d.n.trim(),b=$('button.main',e.target),no=t=>{$('#nmm').textContent=t;hap('no')};
   if(!n)return no('Please enter a new name');
   if(n==S.town.n)return no('That\'s already your name');
   b.disabled=true;
   try{
    const r=await api('name?q='+encodeURIComponent(n));
    if(!r.left)return nameSheet();
    if(r.bad)return no('This name can\'t be used. Please try another');
    if(r.taken)return no(takenT(r));
    if(b.dataset.n!=r.n){b.dataset.n=r.n;b.textContent=`Change to ${jo(r.n,'','')}`;$('#nmm').textContent='It\'s available! Once you change it, you can\'t change it again.';return}
    const q=await api('put',{n:r.n});
    S.town.n=q.n;
    save();
    twOld();
    hap('ok');
    close();
    render();
    toast(`You're ${q.n} from now on`)
   }finally{b.disabled=false}
  }
 }catch(x){oops(x)}
});
function roofs(v){
 return`<div class="pick roofs">${ROOF.map(c=>`<label><input type="radio" name="o" value="${c}" ${c==v?'checked':''}><svg viewBox="-66 -152 132 168" width="62">${hutS(c,1,S.ho).replace(/<\/?svg[^>]*>/g,'')}</svg></label>`).join('')}</div>`
}
const mvSheet=(f,s)=>sheet(`<h2>Move here?</h2><p class="muted">Your whole home will move to an empty lot in ${woodN(f)}. Your displayed projects, gifts, and knit pals all come with you.</p><button class="btn main" style="width:100%;margin-top:6px" data-a="mvHere" data-id="${f}.${s}">Move here</button>`);
const takenT=r=>`Someone already uses that name. How about '${r.s}'?`;
async function nameSheet(){
 if(!S.town)return joinSheet();
 let r;
 try{r=await api('name')}catch(e){return oops(e)}sheet(r.left?`<h2>Change name</h2><p class="muted">This is your name in Knitwood. You can only change it once.</p><form data-tw="name"><label class="dn"><span class="pl">New name</span><input name="n" maxlength="8" required value="${esc(S.town.n)}" autocomplete="off" enterkeyhint="done"></label><p class="nmm" id="nmm" role="status"></p><button class="btn main wd">Check this name</button></form>`:`<h2>Change name</h2><p>Your name is <b>${esc(S.town.n)}</b>${jo(S.town.n,'','').slice(S.town.n.length)}. Names can only be changed once, so you can't change it again.</p><button class="btn main wd" data-a="close">Got it</button>`)
}
document.addEventListener('input',e=>{
 const f=e.target.closest?.('form[data-tw=name]');
 if(!f)return;
 const b=$('button.main',f);
 delete b.dataset.n;
 b.textContent='Check this name';
 $('#nmm').textContent=''
});
async function moveIn(n,o){
 fkey();
 S.roof=o||S.roof||ROOF[0];
 const r=await api('join',{...putOut(),n,near:T.near});
 if(T.jat)try{Object.assign(r,await api('move',{f:T.jat[0],s:T.jat[1]}))}catch(e){}S.town={id:r.id,f:r.f,s:r.s,n:r.n||n,gs:0};
 save();
 sent='';
 close();
 T.woods.clear();
 T.ask={};
 T.last=Math.max(6,T.last,r.f);
 tab='town';
 jump(r.f,r.s);
 render();
 nav();
 toast(`Your home is now in ${woodN(r.f)}. Press and drag to walk`);
 S.opt.tw=1;
 save();
 twSync(1)
}
function joinSheet(at){
 T.jat=Array.isArray(at)?at:null;
 const l=hangs();
 sheet(`<h2>Move into Knitwood</h2><form data-tw="join"><label class="dn"><span class="pl">Name your knit pals will see</span><input name="n" maxlength="8" autocomplete="off" placeholder="A nickname, not your real name" value="${esc(S.me.name||'')}" required></label><p class="pl">Home color</p>${roofs(S.roof||ROOF[0])}<p class="muted">Once you move in, anyone in Knitwood can see your nickname and character, whether you're knitting now, and the name, row count, knitting time, yarn, and needles of your displayed projects${l.length?` (${l.length})`:''}. Photos stay hidden until you turn them on. If you move out, it's all deleted.</p><button class="btn main" style="width:100%">Move in here</button></form><button type="button" class="lkp" data-a="acIn">I already have an account</button>`)
}
/* ---------- 집 안 전시관 ---------- */
let HS=null;
const wProg=w=>w.d?1:w.g?Math.min(1,w.r/w.g):(1-Math.exp(-w.r/70))*.9,
workPart=(w,i)=>{
 const f=wProg(w);
 if(f>=1)return workArt(w.k,w.c,0,w.m,w.fz)+workFace(w.k,true);
 const y=54-108*f;
 return`<defs><clipPath id="hc${i}"><rect x="-62" y="${y.toFixed(1)}" width="124" height="124"/></clipPath></defs>${workArt(w.k,w.c,1)}<g clip-path="url(#hc${i})">${workArt(w.k,w.c,0,w.m,w.fz)}</g>${f>.03?`<path d="M-46 ${y.toFixed(1)}H46" stroke="#B7793C" stroke-width="4.5" stroke-linecap="round"/><path d="M-46 ${y.toFixed(1)}H46" stroke="#EBC88B" stroke-width="2.4" stroke-linecap="round"/>`:''}`
};
const GH=400,
GP=[],
GX=i=>GP[i]??250+i*190,
hallX=w=>{GP.length=0;let x=250;for(const q of w){GP.push(x);x+=190+(q.ph?118:0)}},
frame=(w,i)=>{
 const X=GX(i),big=i==0,z=big?1.18:1,Y=big?178:184,fc=w.d?['#D9A441','#A9762A']:['#B98A66','#7F5A3E'];
 return`<path d="M${X-26} 40L${X-92} 312H${X+92}L${X+26} 40Z" fill="#FFF1C4" opacity=".3"/><path d="M${X-14} 40L${X-60} 300H${X+60}L${X+14} 40Z" fill="#FFF6DA" opacity=".34"/><path d="M${X} 18v14" fill="none" stroke="#5A3650" stroke-width="5"/><path d="M${X-15} 32H${X+15}L${X+22} 48H${X-22}Z" fill="#5A3650"/><path d="M${X-17} 48H${X+17}V52H${X-17}Z" fill="#FFE08A"/><g transform="translate(${X} ${Y}) scale(${z})"><path d="M-68-66H72V76H-68Z" fill="#6b4a5a" opacity=".22"/><path d="M-70-72H70V72H-70Z" fill="${fc[0]}" stroke="${fc[1]}" stroke-width="3"/><path d="M-60-62H60V62H-60Z" fill="#FFFDF8" stroke="${fc[1]}" stroke-width="2"/><g transform="scale(.92)">${workPart(w,i)}</g></g>${w.ph?`<path d="M${X+132} 104V146" fill="none" stroke="#8A5A34" stroke-width="2"/><circle cx="${X+132}" cy="104" r="4" fill="#8A5A34"/><path d="M${X+84} 146H${X+184}V268H${X+84}Z" fill="#6b4a5a" opacity=".2"/><path d="M${X+82} 142H${X+182}V264H${X+82}Z" fill="#FFFDF8" stroke="#D9B9A0" stroke-width="1.5"/>`:''}${w.d?`<g transform="translate(${X+66*z} ${Y-66*z})"><circle r="15" fill="#F2C25B" stroke="#A9762A" stroke-width="3"/><path d="M-6 0l4 5l8-9" fill="none" stroke="#5A3650" stroke-width="3.4"/></g>`:''}`
};
// 꾸밈 다섯 가지를 글자 다섯 개로: 벽지, 바닥, 가구 둘, 마당
const DECO=[
 ['Wallpaper',['Stripes','Polka dots','Floral','Crochet lace','Starry night','Brick']],
 ['Floor',['Wood','Checkered','Tile','Grass']],
 ['Next to me',['None','Plant','Lamp','Yarn basket','Cat','Stove']],
 ['Far end',['None','Plant','Lamp','Yarn basket','Cat','Stove']],
 ['Yard',['None','Flower bed','Mailbox','Pinwheel','Clay jars','Snowman']]
],
dcOf=h=>[...String(h.dc||'').padEnd(5,'0')].map((c,i)=>DECO[i]&&DECO[i][1][+c]?+c:0).slice(0,5);
const PROP=[
 '',
 '<ellipse cy="2" rx="24" ry="6" fill="#4d3a4a" opacity=".2"/><path d="M0-30Q-34-40-30-74Q-6-66 0-34Q0-84 16-92Q30-62 2-32Q30-60 38-50Q32-28 0-28" fill="#7FA66A" stroke="#4F7446" stroke-width="3" stroke-linejoin="round"/><path d="M-20-32H20L15 2H-15Z" fill="#D98A62" stroke="#96543A" stroke-width="3" stroke-linejoin="round"/>',
 '<path d="M-80 0L-30-104H30L80 0Z" fill="#FFF1B8" opacity=".25"/><path d="M0 0V-100M-18 0H18" fill="none" stroke="#5A3650" stroke-width="5" stroke-linecap="round"/><path d="M-18-134H18L32-98H-32Z" fill="#F0C878" stroke="#A9762A" stroke-width="3" stroke-linejoin="round"/>',
 `<ellipse cy="2" rx="36" ry="7" fill="#4d3a4a" opacity=".2"/><g transform="translate(-14 -30)">${ball('#8FBAD6',15,[],{s:1})}</g><g transform="translate(14 -31)">${ball('#F0C878',14,[],{s:1})}</g><g transform="translate(0 -40)">${ball('#E58A9A',15,[],{s:1})}</g><path d="M-34-28H34L26 2H-26Z" fill="#C99368" stroke="#8A5A34" stroke-width="3" stroke-linejoin="round"/><path d="M-31-18H31M-29-8H29" fill="none" stroke="#8A5A34" stroke-width="2.5"/>`,
 '<ellipse cy="2" rx="34" ry="7" fill="#4d3a4a" opacity=".2"/><path d="M26-8Q54-12 44-34" fill="none" stroke="#5A3650" stroke-width="9" stroke-linecap="round"/><path d="M-28 0Q-36-36-4-38Q32-38 30 0Z" fill="#F6E3C5" stroke="#5A3650" stroke-width="3"/><path d="M-36-34L-34-58L-20-48H-6L6-58L8-34Q6-18-14-18T-36-34Z" fill="#F6E3C5" stroke="#5A3650" stroke-width="3" stroke-linejoin="round"/><path d="M-27-36q4 4 8 0M-9-36q4 4 8 0M-17-29l3 3l3-3" fill="none" stroke="#5A3650" stroke-width="2.4" stroke-linecap="round"/><path d="M6-36Q20-34 22-20" fill="none" stroke="#E29A55" stroke-width="7" stroke-linecap="round"/>',
 '<ellipse cy="2" rx="34" ry="7" fill="#4d3a4a" opacity=".2"/><path d="M8-70V-150" fill="none" stroke="#5A3650" stroke-width="11"/><path d="M-32-68H32V-4H-32Z" fill="#7E8CB8" stroke="#4A5684" stroke-width="3"/><path d="M-20-54H20V-20H-20Z" fill="#3A2430"/><path d="M0-22Q-16-28-8-44Q0-36 4-50Q18-32 0-22Z" fill="#F2914A"/><path d="M-26-4V4M26-4V4" fill="none" stroke="#4A5684" stroke-width="6"/>'
];
const YARD=[
 '',
 [[-16,0,'#F7A6AE'],[0,4,'#F2C25B'],[15,-1,'#B08ACB'],[-7,-12,'#ffffff'],[9,-13,'#E8694F']].map(([x,y,c])=>`<path d="M${x} ${y}V${y-16}" fill="none" stroke="#6F9A55" stroke-width="3"/><circle cx="${x}" cy="${y-20}" r="7" fill="${c}" stroke="#5a3040" stroke-width="1.5"/><circle cx="${x}" cy="${y-20}" r="2.6" fill="#8A5A34"/>`).join(''),
 '<path d="M0 0V-26" fill="none" stroke="#8A5A34" stroke-width="6"/><path d="M-17-26V-42Q-17-54-5-54H9Q19-54 19-42V-26Z" fill="#E8694F" stroke="#96392A" stroke-width="3" stroke-linejoin="round"/><path d="M-9-40H9" stroke="#5A2A20" stroke-width="4" fill="none"/>',
 '<path d="M0 0V-46" fill="none" stroke="#8A5A34" stroke-width="4"/><path d="M0-46Q-4-68 14-66ZM0-46Q22-50 20-32ZM0-46Q4-24-14-26ZM0-46Q-22-42-20-60Z" fill="#8FBAD6" stroke="#4D7594" stroke-width="2.5" stroke-linejoin="round"/><circle cy="-46" r="4" fill="#F2C25B"/>',
 '<path d="M-18-2Q-28-22-14-34H6Q18-22 8-2Z" fill="#96543A" stroke="#5E3222" stroke-width="3"/><path d="M-19-37H11V-31H-19Z" fill="#B46A48" stroke="#5E3222" stroke-width="2.5"/><path d="M8 2Q2-12 12-22H24Q34-12 27 2Z" fill="#A8623F" stroke="#5E3222" stroke-width="3"/>',
 '<circle cy="-13" r="15" fill="#fff" stroke="#9DB6C6" stroke-width="2.5"/><circle cy="-36" r="11" fill="#fff" stroke="#9DB6C6" stroke-width="2.5"/><circle cx="-4" cy="-38" r="1.8" fill="#3A2430"/><circle cx="4" cy="-38" r="1.8" fill="#3A2430"/><path d="M-11-28Q0-21 11-28" fill="none" stroke="#E8694F" stroke-width="5" stroke-linecap="round"/>'
];
function wallS(i,W,wall,st,o){
 let s='';
 if(i==0)for(let x=20;x<W;x+=40)s+=`<path d="M${x} 0V310" fill="none" stroke="${st}" stroke-width="9" opacity=".6"/>`;
 else if(i<5)for(let y=40,j=0;y<290;y+=46,j++)for(let x=16+j%2*26;x<W;x+=52)s+=i==1?`<circle cx="${x}" cy="${y}" r="6" fill="${st}"/>`:i==2?[0,72,144,216,288].map(q=>`<circle cy="-6" r="4.5" fill="${mix(o,'#ffffff',.35)}" transform="translate(${x} ${y}) rotate(${q})"/>`).join('')+`<circle cx="${x}" cy="${y}" r="3.4" fill="#F2C25B"/>`:i==3?`<path d="M${x-22} ${y}q11-18 22 0q11-18 22 0" fill="none" stroke="${st}" stroke-width="4"/><circle cx="${x}" cy="${y+10}" r="3.4" fill="${st}"/>`:`<path transform="translate(${x} ${y}) scale(${j%3?.55:.9})" d="M0-10l3 7l7 0l-5.500 5l2 7l-6.500-4l-6.500 4l2-7l-5.500-5l7 0Z" fill="#FFE9A8"/>`;
 else for(let y=14,j=0;y<300;y+=26,j++){
  s+=`<path d="M0 ${y}H${W}" fill="none" stroke="${st}" stroke-width="3"/>`;
  for(let x=j%2*28;x<W;x+=56)s+=`<path d="M${x} ${y}V${y+26}" fill="none" stroke="${st}" stroke-width="3"/>`
 }
 return s
}
function floorS(i,W){
 const c=[['#C99368','#AE7A52'],['#F3E3C8','#D9B9A0'],['#DCE4EA','#B8C6D2'],['#A9C98A','#8DB26E']][i];
 let s=`<path d="M0 312H${W}V400H0Z" fill="${c[0]}"/>`;
 if(i==0)for(let x=-30;x<W+60;x+=62)s+=`<path d="M${x+30} 312L${x} 400" fill="none" stroke="${c[1]}" stroke-width="2.5"/>`;
 else if(i==1)for(let r=0;r<4;r++)for(let x=r%2*24;x<W;x+=48)s+=`<path d="M${x} ${312+r*22}h24v22h-24Z" fill="${c[1]}"/>`;
 else if(i==2){
  for(let r=1;r<4;r++)s+=`<path d="M0 ${312+r*22}H${W}" fill="none" stroke="${c[1]}" stroke-width="2.5"/>`;
  for(let x=0;x<W;x+=44)s+=`<path d="M${x} 312V400" fill="none" stroke="${c[1]}" stroke-width="2.5"/>`
 }else{
  let v='';
  for(let r=0;r<4;r++)for(let x=r%2*18+6;x<W;x+=36)v+=`M${x} ${322+r*21}l5 7l5-7`;
  s+=`<path d="${v}" fill="none" stroke="${c[1]}" stroke-width="3"/>`
 }
 return s
}
// bk: 방에서 연 창에서 돌아올 때. 조금 전에 본 방이면 기다리지 않고 바로 보여 준다
// 집 하나를 받아 온다. pre: 미리 받아만 둔다(지금 보고 있는 집을 바꾸지 않는다)
async function hsGet(id,pre){
 if(HS?.id==id&&HS.mine&&HS.at&&Date.now()-HS.at<6e4)return HS;
 const q=T.pre;
 if(id==S.town?.id&&HS?.at===0){while(sending)await new Promise(r=>setTimeout(r,100));await twSync(1)}
 else if(!pre&&q?.id==id&&!q.used&&performance.now()-q.t<6e4){q.used=1;return HS=await q.p}
 const h=await api('house?id='+id);
 h.at=Date.now();
 return pre?h:HS=h
}
const GDONE='<div class="rfg ok"><p>Today\'s gift is delivered.</p></div>';
// walk: 문으로 걸어 들어온 때. {hand: 누르고 있던 손가락}
async function house(id,bk,walk){
 const in0=!walk&&HS?.id==id&&$('#sheet').open&&!!($('#sheet .rf .rfs')||$('#rfbg'));
 let h=bk&&HS?.id==id&&Date.now()-HS.at<3e5?HS:null;
 if(!h){
  if(!in0)smk('hs',()=>house(id,1)),sheet('<div class="rf rfl" style="--fd:'+(rfNt()?'#4A3550':'#FFF1DC')+'"><h2>Knock knock</h2><p class="muted">Opening the door</p></div>');
  const k=shK;
  try{h=await hsGet(id)}catch(e){if(shK!=k||!$('#sheet').open)return;if(!in0&&(!bk||HS?.id!=id)){close();return oops(e)}h=HS}
  if(!$('#sheet').open||shK!=k)return;
 }
 HS=h;
 nbHi(h.id);
 if(in0)bk=1;
 bk||fx('door');
 const mine=h.mine;
 if(mine){S.town.n=h.n;S.town.gs=h.cnt.reduce((a,b)=>a+b,0);save();twDot(T.gift=S.town.gs)}
 const fr=palTx[h.pal||0],tot=h.cnt.reduce((a,b)=>a+b,0),RM=sqHtml(h,!mine,in0);
 const gf=!mine&&!!S.town;
 smk('hs',()=>house(HS.id,1)),sheet(`<div class="${rfCl(h)}" tabindex="-1" autofocus style="${rfVar(h)}">${RM}<div class="tw1"><h2>${esc(fkN(h))}'s room</h2>${h.bot?'<small>Coco\'s folk</small>':''}${ttlTag(mine?S.tt?.on:h.tt)}</div>${h.hid?'<p class="rfw">This home was reported several times, so only you can see it for now.</p>':''}${mine?`<button class="cob" data-a="hsMore" aria-label="Manage house">${ic('hut')}</button>`:h.bot||!S.town?'':`<button class="cob" data-a="hsMore" aria-label="See more"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12h.1M12 12h.1M18.5 12h.1" stroke-width="3.6"/></svg></button>`}${h.bot?'<div class="rfh" id="sqh" role="note" hidden><p><b class="fkt">'+FKN+'</b> '+(FOLKT[h.bot-1]||'')+' '+FKC+'</p></div>':''}${gf?h.sent?GDONE:`<div class="rfg"><p class="pl">Leave a gift at the door</p><div class="gifts">${GIFT.map((g,i)=>`<button data-a="twGift" data-id="${i}">${giftSvg(i)}<small>${g}</small></button>`).join('')}</div></div>`:''}<div class="twb">${mine?`${tkOn()&&S.town?`<button class="fb fbt" data-a="rfTalk" aria-label="Talk">${ic('talk')}</button>`:''}`:`<button class="fb rfx" data-a="close">${ic('up')}Outside</button>${S.town?h.bot||h.pal==1?'':`<button class="fb ${fr[1]=='main'?'pri':'sub'}" data-a="twFr">${fr[0]}</button>`:`<button class="fb pri" data-a="twJoin" data-id="${h.id}">Move in next door</button>`}`}</div></div>`);
 // 코코 주민 소개는 주민마다 처음 두 번만 뜬다
 const tk='rmb'+h.bot;
 if(h.bot&&(!bk||walk)&&(S.opt[tk]||0)<2){S.opt[tk]=(S.opt[tk]||0)+1;save();rfTip(2)}
 sqGo(walk);
 if(!bk||walk)rfShow()
}
function moreSheet(){
 const h=HS;
 if(!h)return;
 smk('hsm',moreSheet);
 if(!h.mine)return sheet(`<h2>${esc(h.n)}</h2><div class="grp">${gon('twWalk','Go to front door')}${h.pal==1?gon('cutA','Remove knit pal'):''}${RPD.has('h'+h.id)?'':gon('twRep','Report','Tell us if a name or picture seems wrong')}</div>${RPD.has('h'+h.id)?'<p class="muted">You reported this home.</p>':''}<button class="btn" style="width:100%;margin-top:16px" data-a="twBack">Back to the room</button>`);
 sheet(`<h2>Manage house</h2><div class="grp">${gon('ttlOpen','Choose a title',TTL[S.tt?.on]?.n||'You earn these as you knit')}${gon('dcOpen','House color, wallpaper and yard')}${gon('twHang','Choose works for the wall')}${gon('rmBig','Bigger room',rmNxT())}${gon('mvHow','Move',NW.own?'Move as many times as you like':mvPay().length?`Moves you can make now: ${mvPay().length}`:'Finish a project and add a photo to move')}</div>${h.from?.length?`<p class="pl">Gifts received</p><div class="gfs">${h.from.map(g=>`<span>${giftSvg(g.k)}<small>${esc(g.n)}</small></span>`).join('')}</div>`:''}<button class="btn" style="width:100%;margin-top:16px" data-a="twBack">Back to the room</button>`)
}
/* 작품 하나 보기: 그 집 벽에 걸린 모습, 지금 뜨는 중인지, 단마다 남은 응원 */
const CHP=[[-62,-58],[66,-30],[-70,8],[70,40],[-46,66],[40,-74],[0,82],[-88,-26]],CHC=['#F2C25B','#F09A9F','#8FBAD6'];
function workScene(h,w){
 const D=dcOf(h),
 wall=D[0]==4?mix(h.o,'#23244E',.78):mix(h.o,'#FFF3E6',.72),
 wd=mix(h.o,'#7a4a5a',.32),
 st=mix(wall,'#ffffff',D[0]==5?.45:.4),
 W=350;
 return`<svg viewBox="-0 70 350 290" role="img" aria-label="${esc(w.n)} on ${esc(fkN(h))}'s wall"><path d="M0 0H${W}V310H0Z" fill="${wall}"/>${wallS(D[0],W,wall,st,h.o)}<path d="M0 296H${W}V312H0Z" fill="${mix(wall,'#ffffff',.65)}" stroke="${wd}" stroke-width="2.5"/>${floorS(D[1],W)}<ellipse cx="66" cy="346" rx="44" ry="8" fill="#6b3a4a" opacity=".25"/><g transform="translate(66 345) scale(.86)">${critter(h.k,h.c,{cloth:h.cl,acc:ACCS[h.ac]?h.ac:'',yarn:w.c,len:20,knit:!!h.on})}</g><g transform="translate(222 190)"><rect x="-98" y="-98" width="196" height="196" rx="20" fill="#6b3a4a" opacity=".18" transform="translate(0 5)"/><rect x="-98" y="-98" width="196" height="196" rx="20" fill="#FFFAF5" stroke="${wd}" stroke-width="5"/><g transform="scale(1.34)">${workPart(w,99)}</g>${(w.ch||[]).slice(0,8).map((c,i)=>`<g transform="translate(${CHP[(w.ch.length-1-i)%8]}) rotate(${i%2?9:-9})"><circle r="16" fill="${CHC[c.k]}" stroke="#fff" stroke-width="3.500"/><path d="${CHG[c.k]}" fill="#fff"/></g>`).join('')}</g></svg>`
}
const CHG=[
 'M0-9L2.300-2.300L9 0L2.300 2.300L0 9L-2.300 2.300L-9 0L-2.300-2.300Z',
 'M0 8C-12-1-8-9-3-8Q-1-7.500 0-5Q1-7.500 3-8C8-9 12-1 0 8Z',
 'M-2-8L7-10V3.500A3.200 2.700 0 1 1 5-1V-5.500L0-4.400V5.500A3.200 2.700 0 1 1-2 1Z'
];
const chRow=(c,u)=>`<div class="chw"><svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="19" fill="${CHC[c.k]}"/><path d="${CHG[c.k]}" fill="#fff" transform="scale(1.200)"/></svg><span><b>${CHR[c.k][0]}</b><small>${esc(c.n)}, at ${c.r}${(c.r)==1&&unT(u)!='cm'?' row':unT(u)}, ${agoT(c.t)}</small></span></div>`;
function workSheet(i){
 const h=HS,w=h?.w[i];
 if(!w)return;
 const L=w.ch||[],
 me=L.find(c=>c.my&&Date.now()-c.t<108e5),
 pc=w.r>1&&w.t>=600?w.t/w.r:0,
 kd=WORKS[w.k][0],
 sub=[w.n==kd?'':kd,w.nd,w.y].filter(Boolean).map(esc).join(', ');
 sheet(`<button type="button" class="lkb" data-a="twBack">Back to ${esc(fkN(h))}'s room</button><div class="wkh">${workScene(h,w)}</div><h2>${esc(w.n)}</h2><p class="wst${h.on?' on':''}"><i></i>${w.d?'Finished piece':h.on?`${esc(fkN(h))} is knitting right now`:`${esc(fkN(h))} is taking a little break`}</p><div class="st3"><div><b>${w.r}${LANG=='en'&&w.r==1&&w.u!='cm'?' row':unT(w.u)}</b><small>${w.g&&!w.d?`goal is ${w.g}${(w.g)==1&&unT(w.u)!='cm'?' row':unT(w.u)}`:w.d?'all done':'so far'}</small></div>${w.t>59?`<div><b>${hm(w.t)}</b><small>Knitting time</small></div>`:''}${pc?`<div><b>${pc<60?'Under a minute':hm(pc)}</b><small>${w.u=='cm'?'per cm':'per row'}</small></div>`:''}</div>${sub?`<p class="muted wsu">${sub}</p>`:''}${w.ph?`<img class="wkp" alt="Photo of ${esc(w.n)}" src="${API}photo?id=${h.id}&i=${w.i}&v=${w.ph}">`:''}${h.mine||me?'':`<h3>${w.d?'Leave congratulations':`Leave a cheer at ${w.r}${(w.r)==1&&unT(w.u)!='cm'?' row':unT(w.u)}`}</h3><div class="chp">${CHR.map((c,k)=>`<button data-a="wkCh" data-id="${i}.${k}"><svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="19" fill="${CHC[k]}"/><path d="${CHG[k]}" fill="#fff" transform="scale(1.200)"/></svg>${c[0]}</button>`).join('')}</div>`}${L.length?`<h3>Cheers on this piece: ${L.length}</h3>${L.slice(0,20).map(c=>chRow(c,w.u)).join('')}`:h.mine?'<p class="muted">When visitors leave a cheer, it stays here with the row you were on.</p>':''}`);
 const m=$('.wkp');
 if(m)m.onerror=()=>m.remove()
}
// 내 작품에 붙은 응원: 받은 만큼 알려 주고, 작품 화면에도 모아 둔다
let chQ=[];
function chShow(){
 if(document.hidden||!chQ.length)return;
 const c=chQ.at(-1),n=chQ.length;
 chQ=[];
 toast(n>1?`${n} cheers on your work, from ${c.n} and others`:`${c.n} cheered '${c.w}' at ${c.r}${(c.r)==1&&unT(c.u)!='cm'?' row':unT(c.u)}: ${CHR[c.k]?.[0]||''}`);
 hap('ok');
 hearts()
}
document.addEventListener('visibilitychange',()=>setTimeout(chShow,900));
const pchT=p=>{
 if(!S.town||!hangs().includes(p))return'';
 setTimeout(async()=>{
  try{
   const h=await api('house?id='+S.town.id),w=h.w.find(w=>w.i==p.id),e=$('#pch');
   if(e&&e.dataset.i==p.id&&w?.ch?.length){e.innerHTML=`<h3>Cheers on this piece: ${w.ch.length}</h3>${w.ch.slice(0,20).map(c=>chRow(c,w.u)).join('')}`;paint(e)}
  }catch(x){}
 },30);
 return`<div id="pch" data-i="${p.id}"></div>`
};
WA.wkCh=async(q,e,el)=>{
 if(!S.town)return joinSheet();
 const[i,k]=q.split('.').map(Number),h=HS,w=h.w[i];
 for(const b of document.querySelectorAll('.chp button'))b.disabled=true;
 try{
  const r=await api('wch',{to:h.id,i:w.i,k});
  w.ch=r.ch;
  if(HS!=h||!$('.wkh'))return;
  const y=$('#sheet').scrollTop;
  workSheet(i);
  $('#sheet').scrollTop=y;
  hap('win');
  hearts();
  toast(`You left a cheer on ${fkN(h)}'s work`)
 }catch(x){
  for(const b of document.querySelectorAll('.chp button'))b.disabled=false;
  x.message=='sent'?toast('You left one a moment ago. You can leave another in three hours'):oops(x)
 }
};
const hphOn=i=>!!S.hph[i]&&S.hph[i]!==-1;
function hangSheet(){
 const on=new Set(hangs().map(p=>p.id));
 sheet(`<h2>Works to hang in your room</h2><p class="muted" style="margin-top:-8px">You can hang up to eight. They go on the wall from the top of the list. If you turn on photos, anyone can see them.</p>${S.projects.length?[...hangs(),...S.projects.filter(p=>!on.has(p.id))].map(p=>`<div class="twr">${workSvg(kindOf(p),pcol(p))}<span><b>${esc(p.name||WORKS[kindOf(p)][0])}</b><small>${p.status=='done'?'Done':Math.round(p.rows)+U(p)}</small></span><button class="btn ${on.has(p.id)?'on':''}" aria-pressed="${on.has(p.id)}" data-a="twPut" data-id="${p.id}">${on.has(p.id)?'Hung up':'Hang'}</button>${on.has(p.id)&&p.photos?.length?`<button class="btn ${hphOn(p.id)?'on':''}" aria-pressed="${hphOn(p.id)}" data-a="twPh" data-id="${p.id}">Photo</button>`:''}</div>`).join(''):'<p class="muted">Please create a project first.</p>'}<button class="btn main" style="width:100%;margin-top:14px" data-a="twDone">All set</button>`)
}
// 꾸미는 동안은 위에 전시관이 바로 바뀌어 보인다
let dcH=null;
async function dcPrev(at){
 const q=$('.hall'),
 h={
  ...(HS&&HS.id==S.town?.id?HS:{id:S.town?.id,n:S.town?.n||'',mine:true,cnt:GIFT.map(()=>0),...putOut(),w:hangs().map(workOut)}),
  o:S.roof||ROOF[0],
  dc:S.deco||'00000',
  mw:q?Math.ceil(q.clientWidth/q.clientHeight*GH):0
 };
 dcH=h;
 if(q&&typeof rfVar=='function')q.style.cssText=rfVar(h);
 const b=$('.hall>div');
 if(!b)return;
 const H=$('.hall').clientHeight,W=H*320/412;
 b.style.cssText=`position:relative;width:${W}px;height:${H}px;margin:0 auto`;
 const C=await sqPaint(h,sqHg(sqMine(),h),W*2);
 for(const c of C)if(!c.sq)c.style.cssText+=';position:absolute;inset:0;width:100%;height:100%';
 if(dcH!=h)return;
 b.replaceChildren(...C)
}
const dcSw=(i,j)=>i==0?`<svg viewBox="0 0 104 104"><path d="M0 0H104V104H0Z" fill="${j==4?mix(S.roof||ROOF[0],'#23244E',.78):mix(S.roof||ROOF[0],'#FFF3E6',.72)}"/>${wallS(j,104,'',mix(j==4?'#5A5B86':mix(S.roof||ROOF[0],'#FFF3E6',.72),'#ffffff',.5),S.roof||ROOF[0])}</svg>`:i==1?`<svg viewBox="0 312 88 88">${floorS(j,88)}</svg>`:j?`<svg viewBox="${i==4?'-36 -74 72 80':'-80 -154 160 164'}">${(i==4?YARD:PROP)[j]}</svg>`:'<svg viewBox="-20 -20 40 40"><path d="M-9-9L9 9M9-9L-9 9" stroke="#C9A08A" stroke-width="4" stroke-linecap="round" fill="none"/></svg>';
// 집 모양 줄: 모자 집은 늘, 나머지는 도감에서 다 모은 집만
const hoOk=i=>!i||(i<5?dxN(i-1)>4:uqN()>=CAS),
hoRow=()=>`<p class="pl">House shape</p><div class="dcs hos">${HOUSE.map((n,i)=>{const ok=hoOk(i);return`<button type="button" data-a="hoSet" data-id="${i}" class="${ok?'':'sqno'}" aria-pressed="${(S.ho||0)==i}"><svg viewBox="-66 -152 132 168" aria-hidden="true">${hutS(S.roof||ROOF[0],1,i).replace(/<\/?svg[^>]*>/g,'')}</svg><small>${n}${ok?'':`<br>${i<5?`${dxN(i-1)}/5`:`${uqN()}/${CAS}`} found`}</small></button>`}).join('')}</div>`;
function decoSheet(){
 const D=dcOf({dc:S.deco});
 sheet(`<div class="dhd"><h2>Decorate</h2><div class="hall dch" aria-hidden="true"><div></div></div><button class="x" data-a="close" aria-label="Close">×</button>${dcTabs('house')}</div><p class="pl">Home color</p><div id="roofs">${roofs(S.roof||ROOF[0])}</div>${hoRow()}${DECO.map(([n,l],i)=>i==2||i==3?'':`<p class="pl">${n}${i==4?' (visible from outside)':''}</p><div class="dcs">${l.map((t,j)=>`<button data-a="dcSet" data-id="${i}${j}" aria-pressed="${D[i]==j}">${dcSw(i,j)}<small>${t}</small></button>`).join('')}</div>`).join('')}<div class="dcend"><button class="btn main" data-a="dcDone">Done</button></div>`);
 dcPrev();
 dcSee()
}
// 미리 보는 그림의 조각들은 다크 모드에서도 제 색이 나오게 캔버스로 바꾼다
document.addEventListener('change',e=>{
 if(e.target.name=='o'&&e.target.closest('#roofs')){S.roof=e.target.value;save();twSoon(3000);const y=$('#sheet').scrollTop;decoSheet();$('#sheet').scrollTop=y}
});
// 옆집으로 부르는 링크
function twHash(){
 const m=/^#v=([a-z0-9]{10})$/.exec(location.hash);
 if(!m)return;
 history.replaceState(history.state,'',location.pathname+location.search);
 T.near=m[1];
 if(needOnb())return;
 setTimeout(async()=>{try{const h=await api('house?id='+m[1]);T.last=Math.max(T.last,h.f);tab='town';render();nav();jump(h.f,h.s);house(h.id)}catch(e){oops(e)}},900)
}
// 이사비: 사진까지 남긴 완성작 하나로 한 번
const mvPay=()=>S.projects.filter(p=>p.status=='done'&&p.photos?.length&&!S.mvd?.includes(p.id));
// 만든 사람 집은 이사비가 없다. 완성작을 헛되이 쓰지 않게, 모르면 먼저 서버에 물어본다
const mvOk=async()=>{if(!NW.own)await nwGet(1);return!!NW.own||!!mvPay().length};
function mvNeed(){
 const l=S.projects.filter(p=>p.status=='done'&&!p.photos?.length&&!S.mvd?.includes(p.id)).slice(-4).reverse();
 sheet(`<h2>A move costs one finished project</h2><p class="muted">Finish one project and add a photo, and you can move once. Your project and photo stay with you.</p>${l.length?`<p class="pl">Just needs a photo</p><div class="grp">${l.map(p=>gon('mvPic" data-id="'+p.id,esc(p.name),'Finished! Just one photo to go')).join('')}</div>`:`<button class="btn main wd" data-a="mvGo">Start knitting</button>`}`)
}
// 신고하기: 이유를 고르고 '신고하기'를 눌러야 들어간다. '다른 이유'는 꼭 적는다. go가 실제로 보낸다
const RPY=['Insults or harassment','Sexual or offensive content','Ads or spam','Personal details such as a phone number','Something else'],RPD=new Set();
let RQP=null;
function rpSheet(key,nm,x,go){if(!S.town)return joinSheet();RQP={key,nm,x,go,y:-1};rpPage()}
function rpPage(){
 smk('rp',rpPage),sheet(`<h2>Report</h2><p class="muted">What was wrong? We won't tell them who reported it.</p><div class="tkq"><small>${esc(RQP.nm)}</small>${RQP.x?`<p class="rpx">${esc(RQP.x)}</p>`:''}</div><div class="rpl" role="radiogroup" aria-label="Reason for report">${RPY.map((t,i)=>`<button role="radio" aria-checked="${RQP.y==i}" data-a="rpY" data-id="${i}">${t}</button>`).join('')}</div><label class="f"><span id="rpn"></span><textarea id="rpt" maxlength="200" rows="3"></textarea></label><div class="row"><button class="btn" data-a="rpNo">Cancel</button><button class="btn main" data-a="rpGo">Report</button></div>`);
 $('#rpt').value=RQP.t||'';
 $('#rpt').oninput=e=>{RQP.t=e.target.value;rpSet()};
 rpSet()
}
function rpSet(){
 document.querySelectorAll('.rpl button').forEach((b,i)=>b.setAttribute('aria-checked',i==RQP.y));
 $('#rpn').textContent=RQP.y==4?'Please tell us the reason':'More details (optional)';
 $('[data-a=rpGo]').disabled=RQP.y<0||RQP.y==4&&!(RQP.t||'').trim()
}
// 두 번 눌러야 하는 단추. 첫 누름에 글이 바뀌고, 한동안 다시 안 누르면 원래 글로 돌아온다. 손이 떨려 겹쳐 눌린 것은 안 친다
const twice=(el,t)=>{
 const n=Date.now(),was=+el.dataset.ok||0;
 if(was&&n-was<(t.length>12?700:300))return false;
 clearTimeout(el.twT);
 el.twT=setTimeout(()=>{if(!el.dataset.ok)return;delete el.dataset.ok;el.innerHTML=el.twH},4000+t.length*60);
 if(was)return true;
 el.twH=el.innerHTML;
 el.dataset.ok=n;
 el.textContent=t;
 hap('no');
 return false
};
Object.assign(WA,{
 async mvHere(q,e,el){
  el.disabled=true;
  if(!await mvOk())return mvNeed();
  const[f,s]=q.split('.').map(Number),pay=NW.own?null:mvPay()[0];
  try{
   const r=await api('move',{f,s});
   if(pay)(S.mvd||=[]).push(pay.id);
   Object.assign(S.town,{f:r.f,s:r.s});
   save();
   close();
   T.woods.clear();
   T.ask={};
   jump(r.f,r.s);
   townTab();
   if(coOn()){CO.key='me';coSay('It\'s our home!')}
   hap(12);
   toast(`Moved to ${woodN(r.f)}`)
  }catch(x){el.disabled=false;x.message=='taken'?toast('Someone just moved in there. How about the lot next to it?'):oops(x)}
 },
 mvGo(){close();tab='home';render();nav()},
 mvPic(i){openP(i)},
 async mvHow(){
  if(!await mvOk())return mvNeed();
  close();
  const w=T.woods.get(S.town.f),free=w&&[...Array(12).keys()].filter(i=>!w.m.has(i)&&!lotShut(S.town.f,w).has(i));
  if(tab!='town'){tab='town';render();nav()}jump(S.town.f,S.town.s);
  townTab();
  if(free?.length){const q=front(S.town.f,free[0]);go(q.x,q.y)}
  toast(!free||free.length?'Stand in front of an empty lot and a move button will appear':'Our forest is full. Try another forest on the map')
 },
 dcOpen:decoSheet,
 dcSet(v){
  const D=dcOf({dc:S.deco}),i=+v[0];
  D[i]=+v[1];
  S.deco=D.join('');
  save();
  twSoon(3000);
  for(const b of document.querySelectorAll(`[data-a=dcSet][data-id^="${i}"]`))b.setAttribute('aria-pressed',b.dataset.id==v);
  dcPrev(i==3?1:i==2?0:null)
 },
 hoSet(i){
  if(!hoOk(+i))return toast(+i<5?`Collect all five for the ${jo(HOUSE[+i],'','')} in your finds book to switch to it`:'Find four rare treasures to build the yarn castle');
  S.ho=+i;
  save();
  twSoon(3000);
  hap('tap');
  const y=$('#sheet').scrollTop,x=$('#sheet .hos')?.scrollLeft||0;
  decoSheet();
  $('#sheet').scrollTop=y;
  const r=$('#sheet .hos');if(r)r.scrollLeft=x
 },
 async dcDone(){while(sending)await new Promise(r=>setTimeout(r,100));await twSync(1);house(S.town.id)},
 twEnter(){const n=T.near2;n&&enter(n[1],n[2],n[3])},
 twOut(){tab='town';render();nav();S.town?jump(S.town.f,S.town.s):jump(Math.max(1,T.f||1))},
 twMap:mapSheet,
 twPals:palsSheet,
 nameS:nameSheet,
 twJoin(i){if(i)T.near=i;joinSheet()},
 twHang:hangSheet,
 twIn:house,
 twWork:workSheet,
 twBack(){house(HS.id,1)},
 twGo(f){f=+f;T.last=Math.max(T.last,f);const c=cell(f);walkTo(c.x+vx(CH/2),c.y+hy(CW/2)+14)},
 twHere(){T.follow=1;T.vx=T.vy=0},
 twHome(){
  if(!S.town)return joinSheet();
  const d=stand(S.town.f,S.town.s),i=S.town.id;
  Math.hypot(d.x-T.me.x,d.y-T.me.y)<40?house(i):walkTo(d.x,d.y,()=>house(i))
 },
 // 새 이웃 집 앞까지 걸어가서 문을 연다
 nbGo(i){
  const h=[...T.woods.get(S.town?.f)?.m.values()||[]].find(h=>h.id==i);
  if(!h)return house(i);
  const d=stand(h.f||S.town.f,h.s);
  walkTo(d.x,d.y,()=>house(i))
 },
 twWalk(){const h=HS;T.last=Math.max(T.last,h.f);const d=stand(h.f,h.s);walkTo(d.x,d.y)},
 async twFr(q,e,el){
  const h=HS,[,,m]=palTx[h.pal||0];
  if(!S.town)return joinSheet();
  if(m=='cut'&&!twice(el,'Tap again to stop being knit pals'))return;
  el.disabled=true;
  try{
   h.pal=await palDo(m,h.id,h.n);
   const t=palTx[h.pal];
   delete el.dataset.ok;
   el.textContent=t[0];
   el.className='fb '+(t[1]=='main'?'pri':'sub');
   if(h.pal==1)house(h.id)
  }catch(x){x.message=='full'?toast('The knit pal or request list is full'):oops(x)}finally{el.disabled=false}
 },
 async palAct(v,e,el){
  const[m,id]=v.split('.');
  if(!S.town)return joinSheet();
  for(const b of el.parentNode.querySelectorAll('.btn'))b.disabled=true;
  try{await palDo(m,id,m=='yes'?el.parentNode.querySelector('b')?.textContent:'')}catch(x){x.message=='full'?toast('The knit pal or request list is full'):x.message=='none'?toast('That request is gone now'):oops(x)}
  palsDraw()
 },
 async twGift(i,e,el){
  if(el?.disabled)return;
  if(el)el.disabled=true;
  const h=HS,ok=()=>{h.sent=1;const g=$('.rf .rfg');if(HS==h&&g)g.outerHTML=GDONE};
  try{await api('gift',{to:h.id,g:+i});toast(`You left a gift: ${GIFT[i]}`);ok()}catch(e){if(el)el.disabled=false;if(e.message=='sent'){toast('You\'ve already given a gift today');ok()}else oops(e)}
 },
 twRep(){const h=HS;rpSheet('h'+h.id,`${h.n}'s home`,'',r=>api('report',{to:h.id,...r}))},
 rpY(i){RQP.y=+i;hap('tick');rpSet();if(RQP.y==4)$('#rpt').focus()},
 rpNo(){bkUp.length?bkGo():close()},
 async rpGo(q,e,el){
  const r=RQP;
  if(el.disabled)return;
  el.disabled=true;
  try{await r.go({y:r.y,yx:(r.t||'').trim()});RPD.add(r.key);if(RQP==r&&$('.rpl'))bkUp.length?bkGo():close();hap('ok');toast('Reported. Thank you for telling us')}catch(x){el.disabled=false;x.message=='none'?toast('This was already removed'):oops(x)}
 },
 async twLeave(id,e,el){
  const ac=S.acct;
  if(!twice(el,'Tap again to delete your home, your account, and the records saved to it'))return;
  try{
   await api('leave',{});
   S.town=null;
   S.fk='';
   S.acct='';
   BX={};
   bxKeep();
   S.hph={};
   save();
   close();
   twOld();
   T.ask={};
   T.gift=0;
   render();
   toast(ac?'Account deleted. Your knitting records are still on this phone':'You\'ve moved out. Your knitting records are still here')
  }catch(x){oops(x)}
 },
 twPut(id){
  let l=hangs().map(p=>p.id);
  if(l.includes(id)){l=l.filter(q=>q!=id);delete S.hph[id]}else{if(l.length>7)return toast('You can only hang up to eight');l.push(id)}
  S.hang=l;
  if(HS)HS.at=0;
  save();
  const y=$('#sheet').scrollTop;
  hangSheet();
  $('#sheet').scrollTop=y
 },
 async twPh(id){
  if(HS)HS.at=0;
  if(hphOn(id)){try{await api('photo?i='+id,new Blob([]),1)}catch(e){if(e.message!='none')return oops(e)}delete S.hph[id];save()}else{S.hph[id]=1;save();twSync(2)}const y=$('#sheet').scrollTop;
  hangSheet();
  $('#sheet').scrollTop=y
 },
 async twDone(){while(sending)await new Promise(r=>setTimeout(r,100));await twSync(1);house(S.town.id)},
 async twInv(){
  if(!S.town)return joinSheet();
  const u=location.origin+location.pathname+'#v='+S.town.id;
  if(navigator.share)try{await navigator.share({title:'Knitwood',text:`Come visit next door to ${S.town.n}`,url:u});return}catch(e){if(e.name=='AbortError')return}
  dCopy(u)
 }
});
/* ---------- 우편함: 뜨친끼리 쪽지. 받는 사람만 보고 30일 뒤 사라진다 ---------- */
const mbxS=f=>`<svg viewBox="-22 -56 44 60"><ellipse cx="0" cy="1" rx="13" ry="3.5" fill="#3a2033" opacity=".16"/><path data-o="1" d="M0 0Q1.5-12-.5-25" fill="none" stroke="#8A5A34" stroke-width="5" stroke-linecap="round"/><path d="M-15-24V-38a10 10 0 0 1 10-10H9a8 8 0 0 1 8 8V-24Z" fill="${f?'#E8657F':'#7FA8C9'}" stroke="#5A3650" stroke-width="2.5" stroke-linejoin="round"/><path d="M-15-38a10 10 0 0 1 20 0V-24H-15Z" fill="#FFFAF5" stroke="#5A3650" stroke-width="2.5" stroke-linejoin="round"/><path d="M-9-34H-1" stroke="#5A3650" stroke-width="2.5" stroke-linecap="round"/>${f?'<path d="M12-40V-55H21V-48H12" fill="#F5CB6B" stroke="#5A3650" stroke-width="2.2" stroke-linejoin="round"/>':''}</svg>`;
// 빈 우편함 그림: 문이 열린 우편함과 아직 안 쓴 쪽지 한 장(점선)
const mbxE=`<svg viewBox="0 0 200 124" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="96" cy="114" rx="62" ry="6" fill="#3a2033" stroke="none" opacity=".1"/><path d="M96 113Q98 96 95 78" stroke="#8A5A34" stroke-width="9"/><path d="M52 79Q51 60 53 47Q57 25 80 24L118 23Q141 25 142 49Q143 64 141 78Q96 82 52 79Z" fill="#7FA8C9" stroke="#5A3650" stroke-width="3.4"/><path d="M53 78Q52 60 54 47Q58 27 76 27Q93 28 95 48Q96 64 95 79Q74 80 53 78Z" fill="#4E3A52" stroke="#5A3650" stroke-width="3.4"/><path d="M53 79Q40 84 27 96Q22 101 28 103Q52 104 70 97Q88 88 95 79Z" fill="#FFFAF5" stroke="#5A3650" stroke-width="3.4"/><path d="M40 95Q52 93 62 90" stroke="#5A3650" stroke-width="3"/><path d="M131 40V20Q131 17 134 17L146 18Q149 19 148 22L147 29Q146 31 143 31L131 31" fill="#F5CB6B" stroke="#5A3650" stroke-width="3" opacity=".55"/><g transform="rotate(9 166 62)"><path d="M150 44Q166 42 182 45Q184 62 182 80Q166 82 150 80Q148 62 150 44Z" fill="#FFF9EC" stroke="#C9A58F" stroke-width="2.6" stroke-dasharray="5 6"/><path d="M157 56H175M157 64H172M157 72H166" stroke="#DCC3B1" stroke-width="2.6"/></g></svg>`;
// MLT 보는 칸(p 뜨친, c 코코 주민), MLO 펼친 쪽지, MLN 보이는 장수. 펴 보지 않은 쪽지는 S.mlu에 열쇠만 적는다(이 폰에만)
let MLW=null,MLL=[],MLT='p',MLO='',MLN=5;
const mlKey=q=>q.k&&q.id?q.k:q.i,
mlUn=k=>(S.mlu||[]).includes(k),
mlList=t=>t=='c'?S.fm?.l||[]:MLL,
mlNews=t=>mlList(t).filter(q=>mlUn(mlKey(q))).length,
mlSeen=()=>MLL.filter(q=>!mlUn(q.k)),
// 첫 화면에 다 들어가는 장수. 코코 주민 칸은 아래 도장판까지 보이게 적게 둔다
mlFit=t=>innerHeight>=620?t=='c'?3:5:t=='c'?2:innerWidth<700?3:4,
// 봉투: 안 편 것은 하트로 봉했고, 편 것은 뚜껑이 열려 편지지가 보인다
mlEnv=`<svg class="mli" viewBox="0 0 40 40" aria-hidden="true" stroke="#5A3650" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g class="mlo"><path d="M4 17Q12 9 20 4Q28 9 36 17Z" fill="var(--tp)"/><path d="M9 11Q20 9.500 31 11V27H9Z" fill="#FFFAF5"/><path d="M14 16H26M14 20.500H22" fill="none" stroke="#C9A58F"/><path d="M4 17L20 27L36 17Q36.500 27 35.500 35Q20 36.500 4.500 35Q3.500 27 4 17Z" fill="var(--tp)"/></g><g class="mlc1"><path d="M4 10Q20 8.500 36 10Q37 21 35.500 32Q20 33.500 4.500 32Q3 21 4 10Z" fill="var(--tp)"/><path d="M4.500 11Q12 19 20 22.500Q28 19 35.500 11" fill="none"/><path d="M20 27C12 22 15 16.500 18.500 18Q19.500 18.500 20 19.500Q20.500 18.500 21.500 18C25 16.500 28 22 20 27Z" fill="#E8657F" stroke-width="1.800"/></g></svg>`;
function mlRow(q){
 const c=MLT=='c',k=mlKey(q),on=MLO==k,nw=mlUn(k),s=c?fmT(q):esc(q.s);
 return`<div class="mlr mlc ${c?'fmc1 fk-'+q.k:q.pal?'pl':'gn'}${nw?' nw':''}${on?' op':''}"><button type="button" class="mlh" data-a="mlOp" data-id="${k}" aria-expanded="${on}">${c?fmFace(q.b):mlEnv}<span class="mlm"><b>${c?FMN[q.b][0]:esc(q.n)}</b>${nw?'<i class="mln" role="img" aria-label="New note">N</i>':''}</span><small>${mlDay(q.t)}</small><span class="mls">${s}</span></button><div class="mlb"${on?'':' hidden'}><p>${s}</p>${c?'':`<div>${q.pal?`<button class="btn mly" data-a="mlTo" data-id="${q.id}">Reply</button>`:''}<button class="btn mlx" data-a="mlDel" data-id="${k}">Throw away</button></div>`}</div></div>`
}
// 아래 단추: 남은 쪽지 더 보기, 본 쪽지가 셋부터 한꺼번에 비우기
const mlFoot=()=>{
 const m=mlList(MLT).length-MLN,n=MLT=='p'?mlSeen().length:0;
 return(m>0?`<button class="btn" data-a="mlMo">See ${m} more</button>`:'')+(n>2?`<button class="btn mlx" data-a="mlClr">Clear ${n} read notes</button>`:'')
};
function mlTabs(){
 document.querySelectorAll('#mlT button').forEach(b=>{
  const k=b.dataset.id,n=mlNews(k);
  b.setAttribute('aria-selected',k==MLT);
  b.innerHTML=`${k=='p'?'Knit pals':'Coco residents'}${n?`<i class="mln" role="img" aria-label="New notes: ${n}">${n}</i>`:''}`
 })
}
function mlDraw(){
 const e=$('#mlB');
 if(!e)return;
 const l=mlList(MLT);
 mlTabs();
 e.innerHTML=`${l.length?l.slice(0,MLN).map(mlRow).join(''):MLT=='p'?`<div class="mle">${mbxE}<p class="muted">No notes yet. Tap the mailbox in front of a knit pal's house to leave one.</p></div>`:'<p class="muted mlz">No notes yet. Coco residents will leave them here when they stop by.</p>'}<div class="mlf">${mlFoot()}</div>${MLT=='c'?fmsBoard(S.fm?.n||0):''}`;
 paint(e)
}
const mlRead=k=>{if(mlUn(k)){S.mlu=S.mlu.filter(q=>q!=k);save()}};
// 칸에 들어갈 때: 다섯 장부터. 한 장뿐이면 펴서 보여 준다
function mlGo(t){
 MLT=t;MLO='';MLN=mlFit(t);
 const l=mlList(t);
 if(l.length==1)mlRead(MLO=mlKey(l[0]));
}
const mlShow=()=>{smk('mlb',()=>mailBox(1));sheet('<h2>Mailbox</h2><p class="muted sbt">Only you can see these notes</p><div class="ezt" id="mlT" role="tablist"><button type="button" role="tab" data-a="mlTab" data-id="p"></button><button type="button" role="tab" data-a="mlTab" data-id="c"></button></div><div id="mlB"></div>');mlDraw()};
// bk: 답장 쓰기에서 뒤로 온 것. 보던 칸과 펼친 쪽지를 그대로 보여 준다
async function mailBox(bk){
 if(bk===1){const y=shY.get('Mailbox');mlShow();if(y)$('#sheet').scrollTop=y[0];return}
 smk('mlb',()=>mailBox(1));
 sheet('<h2>Mailbox</h2><p class="muted">Getting your notes</p>');
 const k=shK;
 let r;
 try{r=await api('mail',{})}catch(e){if(shK==k)close();return oops(e)}
 if(!$('#sheet').open||shK!=k)return;
 fmTick();
 T.ml=0;
 const B=new Set((S.blk||[]).map(q=>q.i)),F=S.fm?.l||[],o=new Set(S.mlu||[]);
 MLL=r.l.filter(q=>!B.has(q.id));
 // 서버는 우편함을 열면 모두 본 것으로 친다. 펴 보지 않은 것은 여기서 기억한다
 S.mlu=[...MLL,...F].filter(q=>q.nw||o.has(mlKey(q))).map(mlKey);
 for(const q of F)q.nw=0;
 save();
 mlGo(mlNews('p')?'p':mlNews('c')?'c':MLL.length||!F.length?'p':'c');
 mlShow()
}
const mailAt=async h=>{
 if(!S.town)return joinSheet();
 fx('box');
 if(h.id==S.town.id)return mailBox();
 let r=h;
 if(r.pal==null)try{r=await api('house?id='+h.id)}catch(e){return oops(e)}if(r.bot)return toast('Coco\'s folk don\'t take notes. Visit their home instead');
 if(r.pal==1)return mailWrite(h.id,h.n);
 toast('Only knit pals can leave notes. Send a request first');
 house(h.id)
},
mlDay=t=>new Date(t).toLocaleDateString(LANG=='ko'?'ko-KR':LANG=='ja'?'ja-JP':'en-US',{month:'short',day:'numeric'});
function mailWrite(id,n){
 MLW={id,n};
 smk('mlw',()=>mailWrite(id,n));
 sheet(`<h2>Write a note</h2><div class="twr"><span><b>${esc(n)}</b><small>To</small></span></div><textarea class="mlt" maxlength="120" rows="4" aria-label="Note" placeholder="Write a few kind words"></textarea><p class="muted">Only the person you send it to can see it. Notes are for knit pals only, and Coco checks them first.</p><button class="btn main wd" data-a="mlSend">Put in mailbox</button>`)
}
Object.assign(WA,{
 mlBox(){fx('box');mailBox()},
 mlW(){mailWrite(HS.id,HS.n)},
 mlTo(id){const q=MLL.find(q=>q.id==id);if(q)mailWrite(id,q.n)},
 mlTab(t){if(t==MLT)return;mlGo(t);mlDraw();$('#sheet').scrollTop=0},
 mlOp(k,e,el){
  const d=$('#sheet'),r=el.closest('.mlr'),y=el.getBoundingClientRect().top,on=MLO!=k,nw=mlUn(k),
  set=(q,v)=>{q.classList.toggle('op',v);q.querySelector('.mlh').setAttribute('aria-expanded',v);q.querySelector('.mlb').hidden=!v};
  d.querySelectorAll('.mlc.op').forEach(q=>set(q,false));
  MLO=on?k:'';
  if(on){
   set(r,true);
   if(nw){mlRead(k);r.classList.remove('nw');r.querySelector('.mln')?.remove();mlTabs();$('#mlB .mlf').innerHTML=mlFoot()}
  }
  hap('tick');
  // 위의 쪽지가 접혀도 누른 줄은 손가락 밑에 그대로. 펼친 글이 아래로 넘치면 그만큼만 올린다
  const u=el.getBoundingClientRect().top-y;
  if(Math.abs(u)>24)d.scrollTop+=u;
  const D=d.getBoundingClientRect(),R=r.getBoundingClientRect(),v=R.bottom+14-D.bottom;
  if(on&&v>0)d.scrollTop+=Math.min(v,R.top-D.top-16)
 },
 mlMo(){const n=MLN;MLN+=10;mlDraw();$('#mlB').querySelectorAll('.mlh')[n]?.focus({preventScroll:true})},
 async mlDel(k,e,el){
  if(!twice(el,'Tap again'))return;
  el.disabled=true;
  try{
   const i=MLL.findIndex(q=>q.k==k);
   await api('mail',{op:'del',k});
   MLL=MLL.filter(q=>q.k!=k);
   if(MLO==k)MLO='';
   mlDraw();
   hap('tick');
   const b=document.querySelectorAll('#mlB .mlh');
   b[Math.min(i,b.length-1)]?.focus({preventScroll:true})
  }catch(x){el.disabled=false;oops(x)}
 },
 // 본 쪽지 비우기. 펴 보지 않은 쪽지는 남는다. 서버가 한 장씩 지우므로 차례로 부르고, 끊기면 지운 데까지만 줄어든다
 async mlClr(q,e,el){
  const l=mlSeen();
  if(!twice(el,`Tap again to delete ${l.length}`))return;
  clearTimeout(el.twT);
  el.disabled=true;
  el.textContent='Clearing';
  let er;
  for(const q of l){
   try{await api('mail',{op:'del',k:q.k})}catch(x){er=x;break}
   MLL=MLL.filter(w=>w.k!=q.k);
   if(MLO==q.k)MLO=''
  }
  mlDraw();
  if(er)return oops(er);
  hap('ok');
  toast('Read notes cleared')
 },
 async mlSend(q,e,el){
  const s=$('#sheet .mlt').value.trim();
  if(!s)return toast('Write something in the note first');
  el.disabled=true;
  try{await api('mail',{op:'send',to:MLW.id,s});hap('ok');fx('post');close();toast('Your note is in the mailbox')}catch(x){
   el.disabled=false;
   const m={bad:'Some words can\'t go in a note. Please change them and try again.',none:'Only knit pals can leave notes',slow:'You\'ve left a lot of notes. Try again a little later.',full:'Your knit pal\'s mailbox is full. Please try again after they have read their notes'}[x.message];
   m?toast(m):oops(x)
  }
 }
});

// 퀴즈 팻말: 노란 판에 물음표가 통통 뜬다
function qzBoard(x,d,t){
 boardD(x,'Quiz',d.x,d.y,15,'#FFE9A8','#C98F2E');
 const y=d.y-72-Math.abs(Math.sin((t||0)*2.4+d.x))*5;
 x.save();
 x.translate(d.x,y);
 crPut(x,hwMap().qz,{F:'#E8758F',I:mix('#A93555',DINK,.6)});
 x.restore();
 x.fillStyle='#fff';
 x.font='800 15px "Pretendard Variable",Pretendard,sans-serif';
 x.textAlign='center';
 x.textBaseline='middle';
 x.fillText('?',d.x,y+1)
}
/* ---------- 칭호 증표 ----------
   실에 매단 꼬리표 모양. 왼쪽 구멍에 실 고리를 꿰었고, 그 옆에 칭호 그림을 수놓은 동그란 천을 붙였다. 지도에서는 이름표 바로 아래에 매달린다. t는 천 색: 0 크림, 1 분홍(천 단), 2 노랑(만 단). 순위가 아니라 실 색이 다른 것뿐이다
   n 이름과 h 얻는 법은 예시 글이니 정한 글로 바꿔 쓰면 된다 */
const tgIC=(O,s,f,e)=>{
 const c=(x,y,r,q,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${q}" stroke="${O}" stroke-width="${w}"/>`,
 l=(d,q,W=5,w=2)=>s(d,W)+`<path d="${d}" fill="none" stroke="${q}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 return{
  // 걸상에 나란히 앉은 새싹 실뭉치와 방울 실뭉치
  to1:()=>s('M8 25V29M13 25V29M20.500 25V28M24.500 25V28',2.4)+s('M10.500 6V3.500')+f('M10.500 4Q6 5 5 1.500Q9.500 .500 10.500 4Z','#A9CF8B')+f('M10.500 4Q11.500 .500 16 1.500Q15 5 10.500 4Z','#A9CF8B')+c(10.5,13.5,7.8,'#C4A8DA')+c(23,16.2,5.9,'#FBE3A6')+c(23,9,2.1,'#EE93A6',1.7)+e(8,13,13)+s('M9.300 16Q10.500 17.200 11.700 16',1.4)+e(21,16,25)+s('M22 18.300Q23 19.200 24 18.300',1.4)+f('M4 20.500H28Q30.500 20.500 30.500 23T28 25.500H4Q1.500 25.500 1.500 23T4 20.500Z','#E6BE8E'),
  // 띠지를 두른 실 한 타래와 말풍선
  toh1:()=>f('M7 16Q16 14 25 16Q30.500 17 30.500 22.500T25 29Q16 31 7 29Q1.500 28 1.500 22.500T7 16Z','#9CC4DE')+s('M5 20Q7.500 18.800 10 19M4.500 24.500Q7 23.300 10 23.500M22 19Q24.500 18.800 27 20M22 23.500Q25 23.300 27.500 24.500',1.6)+f('M10.500 15H21.500V30H10.500Z','#FFF1DC')+f('M16 26Q11.800 23.300 13.200 21.200Q14.700 19.700 16 21.600Q17.300 19.700 18.800 21.200Q20.200 23.300 16 26Z','#EE93A6').replace('stroke-width="2"','stroke-width="1.500"')+f('M10 1.500H24Q27 1.500 27 4.500V7.500Q27 10.500 24 10.500H19L15 13.500V10.500H10Q7 10.500 7 7.500V4.500Q7 1.500 10 1.500Z','#FFFDF6')+[12.5,17,21.5].map(x=>`<circle cx="${x}" cy="6" r="1.400" fill="${O}"/>`).join(''),
  // 귀퉁이마다 술이 달린 폭신한 방석
  toh10:()=>s('M6 8L2.500 5M6 8L4.500 3.500M26 8L29.500 5M26 8L27.500 3.500M6 25L2.500 28M6 25L4.500 29.500M26 25L29.500 28M26 25L27.500 29.500',1.8)+f('M5.500 7.500Q16 3.500 26.500 7.500Q30 16.500 26.500 25.500Q16 29.500 5.500 25.500Q2 16.500 5.500 7.500Z','#A9CF8B')+s('M9.500 11L12.500 13.500M22.500 11L19.500 13.500M9.500 22L12.500 19.500M22.500 22L19.500 19.500',1.7)+f('M16 20.500Q10.500 17 12.500 14.300Q14.500 12.300 16 14.800Q17.500 12.300 19.500 14.300Q21.500 17 16 20.500Z','#EE93A6'),
  // 천막 밖으로 쏙 나온 양말 두 짝
  toh50:()=>s('M16 5L13.500 2.500M16 5L18.500 2.500')+f('M16 4.500L30 27H2Z','#F4A08C')+f('M16 10L25 27H7Z','#FBE3A6')+[-1,1].map(d=>`<g transform="translate(${16+d*4.6} 23.500) rotate(${d*24})">${f('M-3.700 1Q-3.700 -6.500 0 -6.500T3.700 1Q3.700 6 0 6T-3.700 1Z','#9CC4DE')+f('M-3.500 -2Q-3.300 -6.500 0 -6.500T3.500 -2Q0 -.300 -3.500 -2Z','#EE93A6')}</g>`).join(''),
  // 손가락마다 색이 다른 장갑
  top5:()=>l('M9.500 18L5.800 10.500','#9CC4DE',6.4,2.800)+l('M12.500 17L11 5.800','#A9CF8B',6.4,2.800)+l('M16.300 17L16.800 4.500','#F2C25B',6.4,2.800)+l('M19.500 17L22.500 6.500','#F4A08C',6.4,2.800)+l('M20 21L27.500 15','#C4A8DA',6.4,2.800)+f('M8 15.500Q14.500 13 21.500 15.500L22 24H9Z','#FFF1DC')+f('M8 23H22.500V29H8Z','#EE93A6')+s('M12 24V28M15.300 24V28M18.600 24V28',1.4),
  // 발볼이 아주 넓은 양말
  top20:()=>f('M6 8H16V13Q29.500 12 30 20.500Q30 28 19 28H12Q4 28 4.500 20.500Q6 16 6 8Z','#A9CF8B')+f('M23 13.500Q29.700 15 30 20.500Q29.700 25.500 24 27.300Q20 20 23 13.500Z','#F2C25B')+f('M5 3.500H17V9H5Z','#FFFDF6')+s('M9 4.500V8M13 4.500V8',1.4)+e(11,19.5,16.5)+s('M12.400 22.500Q13.800 23.800 15.200 22.500',1.4),
  // 모닥불에 빙 둘러앉은 일곱
  tof7:()=>['#EE93A6','#F2C25B','#9CC4DE','#A9CF8B','#C4A8DA','#F4A08C','#FFF1DC'].map((q,i)=>{const a=(i/7*2-.5)*Math.PI;return c((16+11.3*Math.cos(a)).toFixed(1),(16.3+11.3*Math.sin(a)).toFixed(1),3.700,q,1.8)}).join('')+f('M16 9.800Q21.500 14.500 20.800 18.500Q20 22.300 16 22.300T11.200 18.500Q11 16 13 14.500Q13.500 16 14.500 16Q14.300 12.500 16 9.800Z','#D9616F')+'<path d="M16 16.200Q18.500 18.500 17.900 20Q17.300 21.200 16 21.200T14.100 20Q13.700 18.500 16 16.200Z" fill="#FBE3A6"/>',
  // 두 색 실로 묶은 리본 매듭
  hmd:()=>l('M15 15Q12 21 6 27','#A9CF8B',5.4,2.200)+l('M17 15Q20 21 26 27','#F4A08C',5.4,2.200)+l('M14 13Q4 3 3.800 10.500T14 14','#F4A08C',5.4,2.200)+l('M18 13Q28 3 28.200 10.500T18 14','#A9CF8B',5.4,2.200)+f('M12.500 10.500Q16 8.800 19.500 10.500V16.500Q16 18.200 12.500 16.500Z','#F2C25B'),
  // 알림이 쏟아지는 전화기
  pal10:()=>f('M7 3.500H19Q21.500 3.500 21.500 6V26Q21.500 28.500 19 28.500H7Q4.500 28.500 4.500 26V6Q4.500 3.500 7 3.500Z','#C4A8DA')+f('M7.500 7.500H18.500V23.500H7.500Z','#FFFDF6')+s('M12 26H14',1.5)+s('M10.500 19.500H15',1.6)+f('M14.500 5.500H27.500Q30 5.500 30 8V11Q30 13.500 27.500 13.500H18L14.500 16V13.500Q12 13.500 12 11V8Q12 5.500 14.500 5.500Z','#FBE3A6')+s('M16 9.500H26',1.7)+f('M17.500 17H27.500Q30 17 30 19.500V21.500Q30 24 27.500 24V26.500L24 24H17.500Q15 24 15 21.500V19.500Q15 17 17.500 17Z','#EE93A6')+s('M19 20.500H26',1.7),
  // 실 국수를 말아 낸 잔칫상 그릇
  pal20:()=>s('M21 12L27 2M25 13L30.500 4',2.2)+s('M8 8Q6 6 8 4T8 1.500M14 7Q12 5 14 3',1.6)+f('M5 15Q5 9.500 10 10.500Q13 7.500 17 10Q22 8 24 11.500Q28 12 27 16Z','#FFF1DC')+s('M8 14.500Q9 11.500 12 13.500M13.500 14.500Q15.500 11 18.500 13.500M20 14.500Q22 12 24 14',1.5)+f('M2.500 15.500H29.500Q29 24 21.500 26.500V29H10.500V26.500Q3 24 2.500 15.500Z','#D9616F')+'<path d="M7 20.300q2.250 3 4.500 0t4.500 0t4.500 0t4.500 0" fill="none" stroke="#FFFDF6" stroke-width="1.800" stroke-linecap="round"/>',
  // 지붕에 실뭉치를 실은 버스
  pal30:()=>c(9.5,6.5,3.6,'#EE93A6',1.8)+c(16.5,5.5,3.9,'#A9CF8B',1.8)+c(23,7,3.2,'#C4A8DA',1.8)+f('M5 9H25Q29 9 29.500 14L30.500 20V26H1.500V12.500Q1.500 9 5 9Z','#F2C25B')+f('M4.500 12H15.500V19H4.500ZM18.500 12H26L27.500 19H18.500Z','#D3E7F2')+c(9,26,3.3,'#FFFDF6')+c(23.5,26,3.3,'#FFFDF6')
 }
};

const TTL={
 new:{n:'Newbie knitter',h:'Move into Knitwood'},
 first:{n:'First row done',h:'Log your first row'},
 steady:{n:'Steady knitter',h:'Knit on 30 different days'},
 r100:{n:'100-row knitter',h:'Knit 100 rows in all'},
 r1000:{n:'1,000-row master',h:'Knit 1,000 rows in all',t:1},
 mid:{n:'Seasoned Knitter',h:'Finish every lesson, visit on 15 days in total, or knit 1,000 rows in total',t:1},
 to1:{n:'Seat-mate debut',h:'Knit with someone for the first time, in a circle or in Knitwood'},
 toh1:{n:'A skein of chatter',h:'Knit with others for 1 hour in total'},
 toh10:{n:'Has own cushion',h:'Knit with others for 10 hours in total'},
 toh50:{n:'Basically lives here',h:'Knit with others for 50 hours in total',t:1},
 top5:{n:'Five bright fingers',h:'Knit with five different people'},
 top20:{n:'Social sock',h:'Knit with twenty different people',t:1},
 tof7:{n:'Seven snug',h:'Knit in a full circle of seven'},
 hmd:{n:'Together to the knot',h:'Finish a project linked to a knit-along room'},
 pal10:{n:'Noisy group chat',h:'Have ten knit pals'},
 pal20:{n:'Always a feast',h:'Have twenty knit pals',t:1},
 pal30:{n:'Charter the bus',h:'Have thirty knit pals',t:2},
 r10000:{n:'10,000-row legend',h:'Knit 10,000 rows in all',t:2},
 owl:{n:'Night owl knitter',h:'Knit after 11 pm on ten days'},
 dawn:{n:'Dawn knitter',h:'Knit before 7 am on ten days'},
 done:{n:'Taste of finishing',h:'Finish one project'},
 octo:{n:'Many-project knitter',h:'Have five projects going at once'},
 yarn:{n:'Yarn rich',h:'Add twenty yarns to your stash'},
 coco:{n:'Coco\'s buddy',h:'Knit with Coco residents on ten days'},
 pace:{n:'Pacemaker',h:'Measure your pace ten times'},
 frog:{n:'Has frogged',h:'Unravel some rows once'},
 pal:{n:'Knit-along friend',h:'Join a knit-along room'},
 r500:{n:'Garter worker',h:'Knit 500 rows in all'},
 r5000:{n:'Stockinette expert',h:'Knit 5,000 rows in all',t:1},
 d7:{n:'Past day seven',h:'Knit on 7 different days'},
 d100:{n:'Hundred-day wonder',h:'Knit on 100 different days',t:1},
 d365:{n:'Four-season knitter',h:'Knit on 365 different days',t:2},
 day100:{n:'100 rows in a day',h:'Knit 100 rows in one day'},
 day1:{n:'Just one row',h:'Have a day with exactly one row'},
 long1:{n:'Settled-in knitter',h:'Knit for 1 hour in one sitting'},
 long3:{n:'Time flew',h:'Knit for 3 hours in one sitting'},
 done10:{n:'Bind-off rich',h:'Finish ten projects',t:1},
 goal:{n:'Goal hit',h:'Reach a row goal'},
 rest3:{n:'Sleeping-project collector',h:'Have three projects on a break'},
 kinds:{n:'Long knit list',h:'Knit four kinds of things'},
 parts:{n:'Top-down planner',h:'Count a project by parts'},
 yarn50:{n:'Yarn warehouse owner',h:'Add fifty yarns to your stash',t:1},
 edu1:{n:'Chain graduate',h:'Finish one lesson'},
 eduall:{n:'All lessons done',h:'Finish every lesson',t:1},
 quiz:{n:'Knitting whiz',h:'Get every quiz right'},
 pal1:{n:'First knit pal',h:'Make one knit pal'},
 pal5:{n:'Everyone’s knit pal',h:'Have five knit pals'},
 dex10:{n:'Little collector',h:'Pick up ten kinds of things in the forest'},
 tree:{n:'Tree tailor',h:'Your rows become the big tree’s outfit'},
 doo:{n:'Self-drawn me',h:'Draw your own character'},
 coco30:{n:'Coco family',h:'Knit with Coco residents on thirty days',t:1},
 pace30:{n:'Knitting marathoner',h:'Measure your pace thirty times'},
 fast:{n:'Warmed-up hands',h:'Beat your own earlier pace'},
 xmas:{n:'Santa’s helper',h:'Knit on December 24 or 25'},
 ny:{n:'First stitch of the year',h:'Knit on January 1'},
 back:{n:'Welcome back',h:'Knit again after a month away'},
 frog10:{n:'Bold frogger',h:'Unravel more than ten rows at once'},
 hook:{n:'Team crochet',h:'Work on a crochet project'},
 ndl:{n:'Team needles',h:'Work on a knitting-needle project'},
 both:{n:'Any needle will do',h:'Work on both crochet and knitting projects'},
 zap:{n:'Lightning hands',h:'Record a pace under one minute per row'},
 turtle:{n:'Easygoing turtle',h:'Knit slowly and steadily'}
},
TTLC=[['#FFF4E0','#B98F6B','#D9788C'],['#FBD9DF','#B4667A','#FFFAF0'],['#FBE09A','#A87B2C','#FFFAF0']],
ttlIc=k=>{
 const O='#6B4636',s=(d,w=2)=>`<path d="${d}" fill="none" stroke="${O}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,f=(d,c)=>`<path d="${d}" fill="${c}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`,
 b=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${O}" stroke-width="2"/>`+s(`M${x-r*.8} ${y-r*.15}Q${x} ${y-r*.75} ${x+r*.8} ${y-r*.3}M${x-r*.5} ${y+r*.7}Q${x-r*.2} ${y} ${x+r*.75} ${y+r*.2}`,1.6),
 e=(a,y,c)=>`<circle cx="${a}" cy="${y}" r="1.5" fill="${O}"/><circle cx="${c}" cy="${y}" r="1.5" fill="${O}"/>`,
 v=(y,c)=>[8,16,24].map(x=>f(`M${x} ${y+6}L${x-4} ${y}L${x-4} ${y-4}L${x} ${y+1}L${x+4} ${y-4}L${x+4} ${y}Z`,c)).join('');
 return`<svg viewBox="0 0 32 32" aria-hidden="true">${({
  ...tgIC(O,s,f,e),
  new:()=>s('M16 27V15')+f('M16 16Q6 17 5 8Q15 6 16 16Z','#A9CF8B')+f('M16 14Q17 5 27 6Q26 16 16 14Z','#C5E0A8')+s('M9 27H23'),
  first:()=>s('M4 22L28 13',5)+'<path d="M4 22L28 13" stroke="#E6BE8E" stroke-width="2" stroke-linecap="round"/>'+'<path d="M12 27C10 12 13 7 17 8C21 9 20 18 18 26" fill="none" stroke="#6B4636" stroke-width="6" stroke-linecap="round"/><path d="M12 27C10 12 13 7 17 8C21 9 20 18 18 26" fill="none" stroke="#EE93A6" stroke-width="3" stroke-linecap="round"/>',
  mid:()=>s('M3.500 28L22 4',4.6)+'<path d="M3.500 28L22 4" stroke="#E6BE8E" stroke-width="1.800" stroke-linecap="round"/><circle cx="22.500" cy="3.800" r="2.600" fill="#F2C25B" stroke="#6B4636" stroke-width="1.800"/>'+s('M19 27.500Q24.500 30.500 29 26.500',1.8)+f('M22.500 12.500Q27 12 30.500 7.500L31 12.500Q28 15 24 15Z','#D9616F')+f('M22.500 13.500Q27 14 30.500 19L26.500 20.500Q25.500 17 22 15.500Z','#D9616F')+'<circle cx="14.500" cy="18" r="10.500" fill="#9CC4DE" stroke="#6B4636" stroke-width="2"/>'+'<path d="M10 10.800Q14.500 9 19 10.800M6 19.500Q6.500 24 10.500 26.500M18 26.800Q22 24.500 23 20" fill="none" stroke="#6FA3C4" stroke-width="1.300" stroke-linecap="round"/>'+f('M4.800 13.400Q14.500 10 24.200 13.400L24.900 17Q14.500 13.500 4.100 17Z','#D9616F')+s('M8.900 18.300L12 19.300M20.100 18.300L17 19.300',1.7)+e(10.9,21.600,18.1)+s('M13.200 24.900Q14.500 23.900 15.800 24.900',1.5),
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
  pal:()=>b(10,18,7,'#EE93A6')+b(22,18,7,'#9CC4DE')+s('M10 11Q10 5 16 7Q22 5 22 11',1.8),
  // 가터뜨기 조각 (가로 물결)
  r500:()=>f('M4 5H28V27H4Z','#F4A08C')+s('M7 11q2.3 -3.6 4.5 0t4.5 0t4.5 0t4.5 0',1.9)+s('M7 17q2.3 -3.6 4.5 0t4.5 0t4.5 0t4.5 0',1.9)+s('M7 23q2.3 -3.6 4.5 0t4.5 0t4.5 0t4.5 0',1.9),
  // 메리야스 조각 (통통한 V)
  r5000:()=>f('M9.5 29L3.5 24V19Q8.5 20 9.5 24Q10.5 20 15.5 19V24Z','#9CC4DE')+f('M22.5 29L16.5 24V19Q21.5 20 22.5 24Q23.5 20 28.5 19V24Z','#9CC4DE')+f('M9.5 21.5L3.5 16.5V11.5Q8.5 12.5 9.5 16.5Q10.5 12.5 15.5 11.5V16.5Z','#D3E7F2')+f('M22.5 21.5L16.5 16.5V11.5Q21.5 12.5 22.5 16.5Q23.5 12.5 28.5 11.5V16.5Z','#D3E7F2')+f('M9.5 14L3.5 9V4Q8.5 5 9.5 9Q10.5 5 15.5 4V9Z','#9CC4DE')+f('M22.5 14L16.5 9V4Q21.5 5 22.5 9Q23.5 5 28.5 4V9Z','#9CC4DE'),
  // 일곱 알 줄
  d7:()=>s('M3 6Q16 36 29 6',1.8)+'<circle cx="4.6" cy="9" r="2.9" fill="#EE93A6" stroke="#6B4636" stroke-width="1.7"/><circle cx="7.6" cy="14.5" r="2.9" fill="#F2C25B" stroke="#6B4636" stroke-width="1.7"/><circle cx="11.5" cy="19" r="2.9" fill="#9CC4DE" stroke="#6B4636" stroke-width="1.7"/><circle cx="16" cy="21" r="2.9" fill="#A9CF8B" stroke="#6B4636" stroke-width="1.7"/><circle cx="20.5" cy="19" r="2.9" fill="#C4A8DA" stroke="#6B4636" stroke-width="1.7"/><circle cx="24.4" cy="14.5" r="2.9" fill="#F4A08C" stroke="#6B4636" stroke-width="1.7"/><circle cx="27.4" cy="9" r="2.9" fill="#FBD0D8" stroke="#6B4636" stroke-width="1.7"/>',
  // 길게 두른 목도리
  d100:()=>f('M18 12H26V26H18Z','#EE93A6')+s('M18 17H26M18 21.5H26',1.8)+s('M19.5 26V29.5M22 26V29.5M24.5 26V29.5',1.7)+f('M8 12H16V22H8Z','#EE93A6')+s('M8 17H16',1.8)+s('M9.5 22V25.5M12 22V25.5M14.5 22V25.5',1.7)+f('M4 9Q4 3 16 3T28 9T16 15.5T4 9Z','#EE93A6')+f('M9 8Q9 6 16 6T23 8T16 10.5T9 8Z','#FFF1DC'),
  // 네 철 조각 담요
  d365:()=>f('M4 4H16V16H4Z','#FBD0D8')+f('M16 4H28V16H16Z','#A9CF8B')+f('M16 16H28V28H16Z','#F4A08C')+f('M4 16H16V28H4Z','#D3E7F2')+'<circle cx="8.3" cy="8.3" r="1.9" fill="#FFFDF6" stroke="#6B4636" stroke-width="1.3"/><circle cx="11.7" cy="8.3" r="1.9" fill="#FFFDF6" stroke="#6B4636" stroke-width="1.3"/><circle cx="8.3" cy="11.7" r="1.9" fill="#FFFDF6" stroke="#6B4636" stroke-width="1.3"/><circle cx="11.7" cy="11.7" r="1.9" fill="#FFFDF6" stroke="#6B4636" stroke-width="1.3"/>'+s('M19 13Q19 7.5 25 7.5Q25 13 19 13',1.7)+'<circle cx="22" cy="22.8" r="2.9" fill="#F2C25B" stroke="#6B4636" stroke-width="1.6"/>'+s('M22 19.5V18.5M10 19V25M7.3 20.5L12.7 23.5M12.7 20.5L7.3 23.5',1.6),
  // 바늘에서 쏟아져 쌓인 편물
  day100:()=>f('M5 23H27Q29 23 29 25.5T27 28H5Q3 28 3 25.5T5 23Z','#EE93A6')+f('M8 18H24Q26 18 26 20.5T24 23H8Q6 23 6 20.5T8 18Z','#FBD0D8')+f('M9 6H23V18H9Z','#EE93A6')+s('M12 9.5L16 12.5L20 9.5M12 13L16 16L20 13',1.7)+s('M4 6H28',4.6)+'<path d="M4 6H28" fill="none" stroke="#E6BE8E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  // 커다란 코 하나
  day1:()=>f('M16 28L6 17V6Q13 7 16 15Q19 7 26 6V17Z','#EE93A6')+s('M10 11.5V15L12.5 18M22 11.5V15L19.5 18',1.6),
  // 푹신한 안락의자
  long1:()=>f('M8 16V10Q8 4 16 4T24 10V16Z','#C4A8DA')+f('M9 16H23V23H9Z','#E6D8F0')+f('M4 17Q4 13.5 7 13.5T10 17V21H22V17Q22 13.5 25 13.5T28 17V26H4Z','#C4A8DA')+s('M8 26V29M24 26V29',2.4),
  // 풀려 나가는 시계
  long3:()=>s('M9 23Q4 28 10 28.5T18 27T28 28',5)+'<path d="M9 23Q4 28 10 28.5T18 27T28 28" fill="none" stroke="#F2C25B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="17" cy="14" r="10" fill="#FBE3A6" stroke="#6B4636" stroke-width="2"/>'+s('M17 14V8M17 14L12.5 16.5',2.2)+s('M17 5.5V6M25.5 14H25M17 22.5V22M8.5 14H9',1.8),
  // 코막음한 조각 여러 장
  done10:()=>f('M13 10L27 5L30 20L17 24Z','#A9CF8B')+f('M9 10L23 9L25 24L11 25Z','#FBE3A6')+f('M3 13H19V28H3Z','#EE93A6')+s('M3 13q2 -3.5 4 0t4 0t4 0t4 0',2)+s('M7 18.5L11 21.5L15 18.5M7 23L11 26L15 23',1.6),
  // 과녁 뜨개에 꽂힌 바늘
  goal:()=>'<circle cx="14" cy="18" r="11" fill="#EE93A6" stroke="#6B4636" stroke-width="2"/><circle cx="14" cy="18" r="7" fill="#FFFDF6" stroke="#6B4636" stroke-width="2"/><circle cx="14" cy="18" r="3" fill="#EE93A6" stroke="#6B4636" stroke-width="2"/>'+s('M14 18L25 7',4.6)+'<path d="M14 18L25 7" fill="none" stroke="#E6BE8E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="26.5" cy="5.5" r="2.8" fill="#F2C25B" stroke="#6B4636" stroke-width="1.8"/>',
  // 눈 감고 자는 편물
  rest3:()=>f('M5 14Q9 12 13 14T21 14L25 15V28H5Z','#FBD0D8')+s('M9 20Q10.5 21.5 12 20M18 20Q19.5 21.5 21 20',1.7)+s('M13.8 24H16.2',1.5)+s('M22 4H27.5L22 10H27.5')+s('M14 6H17.5L14 10H17.5',1.6),
  // 뜰 것 목록 쪽지
  kinds:()=>f('M5 4H27V28H5Z','#FFFDF6')+'<circle cx="10.5" cy="10" r="2.6" fill="#EE93A6" stroke="#6B4636" stroke-width="1.6"/><circle cx="10.5" cy="16.5" r="2.6" fill="#9CC4DE" stroke="#6B4636" stroke-width="1.6"/><circle cx="10.5" cy="23" r="2.6" fill="#F2C25B" stroke="#6B4636" stroke-width="1.6"/>'+s('M16 10H23M16 16.5H23M16 23H21',2),
  // 목부터 내려 뜨는 옷
  parts:()=>f('M11 4Q16 8 21 4L29 13L24 17L22 15V19H10V15L8 17L3 13Z','#C4A8DA')+s('M9 9.5Q16 15 23 9.5',1.7)+s('M5 19H27',4.6)+'<path d="M5 19H27" fill="none" stroke="#E6BE8E" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'+s('M16 22.5V29M12.5 26L16 29.5L19.5 26',2.2),
  // 실 가득한 선반
  yarn50:()=>f('M3 4H29V28H3Z','#E6BE8E')+f('M6 7H26V25H6Z','#FFF1DC')+s('M4 16H28')+'<circle cx="9.5" cy="11.7" r="3.1" fill="#EE93A6" stroke="#6B4636" stroke-width="1.6"/><circle cx="16" cy="11.7" r="3.1" fill="#9CC4DE" stroke="#6B4636" stroke-width="1.6"/><circle cx="22.5" cy="11.7" r="3.1" fill="#F2C25B" stroke="#6B4636" stroke-width="1.6"/><circle cx="9.5" cy="21.5" r="3.1" fill="#A9CF8B" stroke="#6B4636" stroke-width="1.6"/><circle cx="16" cy="21.5" r="3.1" fill="#C4A8DA" stroke="#6B4636" stroke-width="1.6"/><circle cx="22.5" cy="21.5" r="3.1" fill="#F4A08C" stroke="#6B4636" stroke-width="1.6"/>',
  // 사슬 코
  edu1:()=>'<ellipse cx="8" cy="24" rx="5.8" ry="3.4" transform="rotate(-45 8 24)" fill="none" stroke="#6B4636" stroke-width="4.8"/><ellipse cx="8" cy="24" rx="5.8" ry="3.4" transform="rotate(-45 8 24)" fill="none" stroke="#EE93A6" stroke-width="1.8"/><ellipse cx="16" cy="16" rx="5.8" ry="3.4" transform="rotate(-45 16 16)" fill="none" stroke="#6B4636" stroke-width="4.8"/><ellipse cx="16" cy="16" rx="5.8" ry="3.4" transform="rotate(-45 16 16)" fill="none" stroke="#EE93A6" stroke-width="1.8"/><ellipse cx="24" cy="8" rx="5.8" ry="3.4" transform="rotate(-45 24 8)" fill="none" stroke="#6B4636" stroke-width="4.8"/><ellipse cx="24" cy="8" rx="5.8" ry="3.4" transform="rotate(-45 24 8)" fill="none" stroke="#EE93A6" stroke-width="1.8"/>',
  // 실 술 달린 학사모
  eduall:()=>f('M8 14V22Q16 27 24 22V14Z','#C4A8DA')+f('M16 5L30 12L16 19L2 12Z','#C4A8DA')+s('M16 12L26 14.5V21',4.2)+'<path d="M16 12L26 14.5V21" fill="none" stroke="#F2C25B" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>'+f('M24 21H28L29 28H23Z','#F2C25B'),
  // 물음표 말풍선
  quiz:()=>f('M4 4H28V23H17L11 29V23H4Z','#FBE3A6')+s('M12.3 10.5Q12.8 7.5 16 7.5T19.7 10.8Q19.7 13 16 14.5V15.5',2.6)+'<circle cx="16" cy="19.3" r="1.6" fill="#6B4636"/>',
  // 끈으로 이은 장갑
  pal1:()=>s('M8.5 13Q9 4 16 6.5T23.5 13',1.8)+f('M5 25V16Q5 11.5 8.5 11.5T12 16V17.5Q15 16 15 19T12 23V25Z','#EE93A6')+f('M27 25V16Q27 11.5 23.5 11.5T20 16V17.5Q17 16 17 19T20 23V25Z','#9CC4DE')+f('M4.5 24H12.5V28H4.5ZM19.5 24H27.5V28H19.5Z','#FFF1DC'),
  // 옹기종기 다섯
  pal5:()=>'<circle cx="7.5" cy="10" r="4.5" fill="#9CC4DE" stroke="#6B4636" stroke-width="2"/><circle cx="24.5" cy="10" r="4.5" fill="#A9CF8B" stroke="#6B4636" stroke-width="2"/><circle cx="16" cy="8" r="4.5" fill="#C4A8DA" stroke="#6B4636" stroke-width="2"/><circle cx="9.5" cy="20.5" r="6.5" fill="#F2C25B" stroke="#6B4636" stroke-width="2"/><circle cx="22.5" cy="20.5" r="6.5" fill="#EE93A6" stroke="#6B4636" stroke-width="2"/>'+e(7.5,20,11.5)+e(20.5,20,24.5)+s('M8.3 23Q9.5 24 10.7 23M21.3 23Q22.5 24 23.7 23',1.4),
  // 주운 것 담은 바구니
  dex10:()=>f('M7 15Q5 9 9 6Q14 9 13 15Z','#F4A08C')+'<circle cx="17" cy="11" r="4.5" fill="#FBE3A6" stroke="#6B4636" stroke-width="2"/>'+f('M20 15Q19 8 26 6Q28 12 25 16Z','#A9CF8B')+f('M4 15H28L25 27H7Z','#E6BE8E')+s('M5.5 19.5H26.5M12 15.5L13 26.5M20 15.5L19 26.5',1.6),
  // 옷 입은 나무
  tree:()=>f('M12 15H20V28H12Z','#EE93A6')+s('M12 19.5H20M12 23.5H20')+f('M16 3Q22 2 23.5 7Q28 8.5 26.5 13T19 17H13Q6 18 5.5 13T8.5 7Q10 2 16 3Z','#A9CF8B')+s('M8 28.5H24'),
  // 연필로 그린 나
  doo:()=>f('M9.8 15Q5 12 6.5 7.5T12.5 3.5T18.5 7.5T15.2 15Q21 17 20.5 22.5T12.5 28T4.5 22.5T9.8 15Z','#FFFDF6')+e(10.3,9,14.7)+s('M11.3 11.7Q12.5 12.7 13.7 11.7',1.4)+f('M26 7L30 9.5L21.5 23L17.5 25L17.8 20.5Z','#F2C25B'),
  // 코코가 사는 모자집
  coco30:()=>'<circle cx="16" cy="5" r="2.5" fill="#FFF1DC" stroke="#6B4636" stroke-width="1.7"/>'+f('M5 21Q4 7 16 7T27 21Z','#EE93A6')+f('M3 20H29V28H3Z','#FFF1DC')+f('M9.5 28V20A6.5 6.5 0 0 1 22.5 20V28Z','#F5CB6B')+e(13.7,20.5,18.3)+s('M14.7 23.3Q16 24.5 17.3 23.3',1.5),
  // 머리띠 하고 뛰는 실뭉치
  pace30:()=>s('M13 21L9 26H5M19 21L23 25L26.5 22.5',2.8)+s('M7 14L3.5 17M25 13L28.5 10',2.4)+'<circle cx="16" cy="13.5" r="9.5" fill="#F4A08C" stroke="#6B4636" stroke-width="2"/>'+s('M10.5 6.5Q16 4.5 21 8M22 20Q23.5 18.5 24.3 16.5',1.6)+f('M7.5 9Q16 5.5 24.5 9L25.5 13Q16 9 6.5 13Z','#FFFDF6')+e(12.5,15,19.5)+s('M14 18Q16 20 18 18',1.6),
  // 쌩쌩 움직이는 장갑
  fast:()=>f('M14 21V11Q14 5 19 5T24 11V13Q28.5 11.5 28.5 15.5T24 20.5V21Z','#F2C25B')+f('M12.5 21H25.5V27H12.5Z','#FFF1DC')+s('M3 9H9.5M2 15H9.5M4 21H8.5',2.3),
  // 털 방울 빨간 모자
  xmas:()=>f('M5 22Q6 7 17 5Q25 5 27 15L22 13Q22 17 25 22Z','#D9616F')+f('M3 21H27V27H3Z','#FFFDF6')+'<circle cx="27" cy="17" r="3.3" fill="#FFFDF6" stroke="#6B4636" stroke-width="1.8"/>',
  // 복주머니
  ny:()=>f('M11 11Q3 16 4.5 23T16 28.5T27.5 23T21 11Z','#E8788C')+f('M11 11Q6 8 8.5 5T13.5 5Q16 2.5 18.5 5T23.5 5T21 11Z','#FBD0D8')+s('M10.5 11.5H21.5',4.4)+'<path d="M10.5 11.5H21.5" fill="none" stroke="#F2C25B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'+s('M20 12Q24 14 23 18',4)+'<path d="M20 12Q24 14 23 18" fill="none" stroke="#F2C25B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'+s('M10.5 18.5L15 23L19.5 18.5',2.2),
  // 되돌아온 실
  back:()=>s('M11 22H20Q27.5 22 27.5 15T20 8H9',5.2)+'<path d="M11 22H20Q27.5 22 27.5 15T20 8H9" fill="none" stroke="#C4A8DA" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'+s('M12.5 3.5L7.5 8L12.5 12.5',2.6)+b(9.5,22,6.5,'#C4A8DA'),
  // 한꺼번에 푼 실 더미
  frog10:()=>f('M3 4H15V11H3Z','#9CC4DE')+s('M6 7.5H12',1.5)+s('M15 9Q21 5 23 10T14 15T5 19T11 26T22 25T22 16T11 19T17 24T19 17T10 14',4.7)+'<path d="M15 9Q21 5 23 10T14 15T5 19T11 26T22 25T22 16T11 19T17 24T19 17T10 14" fill="none" stroke="#9CC4DE" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>'+s('M22 25Q24 27.5 27 27',4.7)+'<path d="M22 25Q24 27.5 27 27" fill="none" stroke="#9CC4DE" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>',
  // 코바늘 하나
  hook:()=>s('M6 27L22 11Q26 7 23.5 5T19 8',6.4)+'<path d="M6 27L22 11Q26 7 23.5 5T19 8" fill="none" stroke="#9CC4DE" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 25L13 20" fill="none" stroke="#FFF1DC" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  // 대바늘 두 자루
  ndl:()=>f('M8 8L12 7L15.5 29Z','#E6BE8E')+f('M24 8L20 7L16.5 29Z','#E6BE8E')+'<circle cx="9.3" cy="6" r="3.6" fill="#EE93A6" stroke="#6B4636" stroke-width="1.9"/><circle cx="22.7" cy="6" r="3.6" fill="#EE93A6" stroke="#6B4636" stroke-width="1.9"/>',
  // 엇갈린 코바늘과 대바늘
  both:()=>s('M7 7L26 27',5)+'<path d="M7 7L26 27" fill="none" stroke="#E6BE8E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="6.5" r="3.3" fill="#EE93A6" stroke="#6B4636" stroke-width="1.8"/>'+s('M6 27L23 10Q26.5 6.5 24 4.8T20 7.5',5.4)+'<path d="M6 27L23 10Q26.5 6.5 24 4.8T20 7.5" fill="none" stroke="#9CC4DE" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  // 바늘 꿰인 번개
  zap:()=>s('M4 22L28 10',4.8)+'<path d="M4 22L28 10" fill="none" stroke="#E6BE8E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'+f('M18 3L7 18H14L12 29L25 13H17.5Z','#F2C25B')+'<circle cx="28" cy="10" r="2.2" fill="#EE93A6" stroke="#6B4636" stroke-width="1.6"/>',
  // 실뭉치 진 거북이
  turtle:()=>f('M5 22H10.5V27.5H5ZM16 22H21.5V27.5H16Z','#A9CF8B')+f('M19 22Q23 21 22 16Q21.5 10.5 26 10.5T30 15Q30 24 20 24Z','#A9CF8B')+b(12.5,15,9.5,'#EE93A6')+s('M3 23.5H21',2.2)+'<circle cx="27" cy="14.5" r="1.4" fill="#6B4636"/>'+s('M26 18Q27.3 18.7 28.3 17.7',1.3)
 })[k]()}</svg>`},
/* 꼬리표 머리 그림: 구멍 보강 고리, 구멍에 꿴 실 고리, 수놓은 그림. 꼬리표 몸(바탕과 테두리)은 따로 그리고 이 그림을 그 위에 얹는다
   큰 것(창·방·알림): 꼬리표 높이 28 기준, viewBox 0 0 44 40 안에서 꼬리표 왼쪽 위 모서리가 (3,11)
   작은 것(지도): 꼬리표 높이 15.5 기준, viewBox 0 0 26 20 안에서 꼬리표 왼쪽 위 모서리가 (1.5,3.5). 실 고리는 짧게, 천 조각 없이 그림만 */
ttlHd=(k,mini)=>{
 const[bg,ed,st]=TTLC[TTL[k].t||0],O='#6B4636',
 ln=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
 // 실 고리: 뒷가닥(f에서 꼬리표 뒤로 들어감)을 먼저 그리고, 그 끝을 꼬리표 윗변(c)으로 덮은 다음, 구멍에서 나온 앞가닥(a)을 얹는다
 yarn=(a,f,c,w,v)=>ln(f,O,w)+ln(f,st,v)+c+ln(a,O,w)+ln(a,st,v)+ln(f.split('C')[0]+'l0 .01',st,v),
 pic=(x,y,w)=>ttlIc(k).replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${w}" `);
 return mini?`<svg viewBox="0 0 26 20"><circle cx="6.9" cy="11.25" r="2.75" fill="#FFFDF6" stroke="${ed}" stroke-width="1"/><circle cx="6.9" cy="11.25" r="1.25" fill="${O}"/>${yarn('M6.9 11.2C5.9 8 5.6 4 7.7 2.2C9.3 1 11.5 1.8 11 3.3','M11 3.3C10.8 3.9 10.6 4.2 10.3 4.8',`<path d="M8.7 4.5H11.7V6H8.7Z" fill="${bg}"/><path d="M8.7 4H11.7" stroke="${ed}" stroke-width="1"/>`,2.2,1)}${pic(12.2,5,12.5)}</svg>`
 :`<svg viewBox="0 0 44 40"><circle cx="12" cy="25" r="5" fill="#FFFDF6" stroke="${ed}" stroke-width="1.5"/><circle cx="12" cy="25" r="2.7" fill="${O}"/><circle cx="31.5" cy="25" r="11.6" fill="#FFFDF6"/><circle cx="31.5" cy="25" r="10.3" fill="none" stroke="${ed}" stroke-width="1.1" stroke-linecap="round" stroke-dasharray="2.1 2.5"/>${yarn('M12 25C10.2 19 9.4 9 13.5 4.2C16 1.3 20.6 2.6 20.1 6.6','M20.1 6.6C19.8 8.7 18.8 10.2 17.6 12.4',`<path d="M14.4 12H21.4V14.3H14.4Z" fill="${bg}"/><path d="M14.4 11.7H21.4" stroke="${ed}" stroke-width="1.5"/>`,3.3,1.6)}${pic(23.2,16.7,16.6)}</svg>`},
// 한 번 구운 머리 그림을 두고 쓴다 (삼성 인터넷이 SVG 색을 바꾸므로 캔버스로). w는 구울 너비 픽셀
TTLH=new Map(),
ttlHead=(k,w,mini)=>{const id=k+'|'+w+'|'+(mini?1:0);let p=TTLH.get(id);if(!p){p=Promise.resolve().then(()=>bake(ttlHd(k,mini),w,Math.round(w*(mini?20/26:40/44))));TTLH.set(id,p);p.catch(()=>TTLH.delete(id));if(TTLH.size>80)TTLH.delete(TTLH.keys().next().value)}return p},
// 창·방·알림에서 쓰는 증표
ttlTag=k=>TTL[k]?`<span class="ttl t${TTL[k].t||0}"><ttl-i k="${k}"></ttl-i><b>${TTL[k].n}</b></span>`:'';
// <ttl-i k="칭호">: 붙는 자리에서 스스로 구운 머리 그림을 채운다
if(typeof customElements=='object'&&!customElements.get('ttl-i'))customElements.define('ttl-i',class extends HTMLElement{
 connectedCallback(){
  const k=this.getAttribute('k');
  if(!TTL[k])return;
  this.setAttribute('aria-hidden','true');
  ttlHead(k,Math.round(50*dpr())).then(c=>{
   if(!this.isConnected)return;
   const v=document.createElement('canvas');
   v.width=c.width;v.height=c.height;
   v.getContext('2d').drawImage(c,0,0);
   this.replaceChildren(v)
  },()=>{})
 }
});

/* 지도: X와 y는 이름표(pill)에 준 값 그대로, z는 이름표 크기. 배율 k는 pill과 같다 */
const ttlW=(x,t)=>txW(x,t,10.6,600)+31.5;
/* 지도 증표: 꼬리표 몸과 머리 그림을 칭호마다 한 장으로 구워 두고, 프레임마다 그 한 장과 글자만 그린다. 머리 그림은 다 구워지면 그 장에 얹힌다
   꼬리표 높이 15.5. 실 고리는 위로 2.3만 나와서 이름표에 닿지 않는다. 확대하는 동안에는 새로 굽지 않고, 멈춰 있을 때 크기(TTLK)로 구운 것을 늘여 쓴다 */
const TTLK={k:0,s:0},TTLP=new Map(),
ttlPlate=(key,k,w)=>{
 const id=key+'|'+k+'|'+w;
 let c=TTLP.get(id);
 if(c)return c;
 const[bg,ed]=TTLC[TTL[key].t||0],h=15.5;
 c=document.createElement('canvas');
 c.width=Math.ceil((w+3)*k);
 c.height=Math.ceil(20*k);
 const x=c.getContext('2d');
 x.scale(k,k);
 x.translate(1.5,3.5);
 // 몸: 왼쪽 두 귀를 접은 꼬리표
 x.beginPath();
 x.moveTo(5,.5);x.lineTo(w-2,.5);x.quadraticCurveTo(w-.5,.5,w-.5,2);x.lineTo(w-.5,h-2);x.quadraticCurveTo(w-.5,h-.5,w-2,h-.5);x.lineTo(5,h-.5);x.lineTo(.5,h-5);x.lineTo(.5,5);
 x.closePath();
 x.fillStyle=bg;x.fill();
 x.strokeStyle=ed;x.lineWidth=1;x.lineJoin='round';x.stroke();
 x.setTransform(1,0,0,1,0,0);
 ttlHead(key,Math.round(26*k),1).then(v=>x.drawImage(v,0,0),()=>{});
 TTLP.set(id,c);
 if(TTLP.size>60)TTLP.delete(TTLP.keys().next().value);
 return c
};
function ttlDraw(x,k,key,X,y,z=12.5){
 const q=TTL[key];
 if(!q)return;
 const w=ttlW(x,q.n),L=X-w/2,U=y+z*.8+3,s=TTLK.s||k,c=ttlPlate(key,s,w),m=x.getTransform();
 if(s==k)x.drawImage(c,Math.round((L-1.5)*k+m.e)-m.e,Math.round((U-3.5)*k+m.f)-m.f);
 else x.drawImage(c,(L-1.5)*k,(U-3.5)*k,c.width*k/s,c.height*k/s);
 x.font=`600 ${10.6*k}px ${TXF}`;
 x.fillStyle='#4B3345';
 x.textAlign='center';
 x.textBaseline='middle';
 x.fillText(q.n,(X+9.5)*k,(U+15.5/2+.6)*k)
}
/* 여럿 모였을 때: 내 것은 늘, 다른 사람은 가까운 넷까지만. 이름표, 다른 사람 몸, 먼저 놓인 딱지와 겹치면 그 사람 것은 쉬어 간다
   P=[{k:칭호,X,y,me:1}] (칭호가 없는 사람도 k 없이 넣으면 얼굴을 안 가린다), lab은 이름표 목록 그대로 */
function ttlAll(x,k,P,lab){
 if(k==TTLK.k||!TTLK.s)TTLK.s=k;
 TTLK.k=k;
 const me=P.find(p=>p.me),d=p=>me?Math.hypot(p.X-me.X,p.y-me.y):0,
 B=lab.map(([t,X,y,z=15])=>{const w=txW(x,t,z*.86)+18;return[X-w/2,y-z*.8,X+w/2,y+z*.8,X,y]});
 for(const p of P)B.push([p.X-18,p.y-68,p.X+18,p.y-20,p.X,p.y]);
 let n=0;
 for(const p of P.filter(p=>TTL[p.k]).sort((a,b)=>(b.me||0)-(a.me||0)||d(a)-d(b))){
  if(!p.me&&(n>3||d(p)>190))break;
  const w=ttlW(x,TTL[p.k].n),U=p.y+(p.z||12.5)*.8+3,b=[p.X-w/2,U-2,p.X+w/2,U+15.5];
  if(!p.me){if(B.some(q=>!(q[4]==p.X&&q[5]==p.y)&&b[0]<q[2]+2&&b[2]>q[0]-2&&b[1]<q[3]&&b[3]>q[1]))continue;n++}
  B.push([...b]);
  ttlDraw(x,k,p.k,p.X,p.y,p.z)
 }
}

/* 고르는 창: me 이름, on 지금 건 칭호(없으면 ''), got 얻은 칭호들, G 묶음 [[제목,[칭호 키…]],…]
   ttlPick 을 이것으로 바꾼다. 걸 수 있는 것은 맨 위에 모으고, 못 얻은 것은 묶음마다 접어 둔다. 묶음에 빠진 키는 "그 밖에"로 간다 */
const TTLG=[
 ['Rows',['first','r100','r500','r1000','r5000','r10000','day1','day100','frog','frog10']],
 ['Days and time',['steady','d7','d100','d365','long1','long3','owl','dawn']],
 ['Needles and projects',['hook','ndl','both','done','done10','goal','octo','rest3','kinds','parts','yarn','yarn50']],
 ['Pace and lessons',['pace','pace30','fast','zap','turtle','edu1','eduall','mid','quiz']],
 ['Forest and friends',['new','doo','pal','pal1','pal5','pal10','pal20','pal30','coco','coco30','dex10','tree']],
 ['All together',['to1','toh1','toh10','toh50','top5','top20','tof7','hmd']],
 ['Special days',['xmas','ny','back']]
],
ttlPick=(me,on,got,G=TTLG)=>{
 const ok='<svg class="ttlk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
 row=(k,g)=>g?`<button type="button" class="ttlr" data-a="ttlSet" data-id="${k}" aria-pressed="${k==on}"><i>${ttlIc(k)}</i><span><b>${TTL[k].n}</b></span>${ok}</button>`:`<div class="ttlr no"><i>${ttlIc(k)}</i><span><b>${TTL[k].n}</b><small>${TTL[k].h}</small></span></div>`,
 K=Object.keys(TTL),has=new Set(got),all=new Set(G.flatMap(q=>q[1])),rest=K.filter(k=>!all.has(k)),
 L=(rest.length?[...G,['Other',rest]]:G).map(([t,l])=>[t,l.filter(k=>TTL[k])]),
 mine=L.flatMap(q=>q[1]).filter(k=>has.has(k));
 return`<h2>Title</h2><div class="ttlv"><span class="ttlm">${me}</span>${ttlTag(on)}</div><h3>Titles you can wear</h3><div class="grp ttlg"><button type="button" class="ttlr" data-a="ttlSet" data-id="" aria-pressed="${!on}"><i class="ttl0"></i><span><b>No title</b></span>${ok}</button>${mine.map(k=>row(k,1)).join('')}</div>${mine.length<K.length?`<h3>You earn these as you knit</h3>${L.map(([t,l])=>{
  const n=l.filter(k=>!has.has(k));
  return n.length?`<details class="grp ttld"><summary><span class="ttls">${n.slice(0,3).map(k=>`<i>${ttlIc(k)}</i>`).join('')}</span><b>${t}</b><small>(${n.length})</small><svg class="ttlc" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary>${n.map(k=>row(k,0)).join('')}</details>`:''
 }).join('')}`:''}`
};
// 새 칭호 알림. body 끝에 넣고 5초쯤 뒤 .bye 를 붙였다가 지운다
const ttlNew=k=>`<div class="ttln" role="status"><span><small>New title</small>${ttlTag(k)}</span><button type="button" class="btn" data-a="ttlSet" data-id="${k}">Hang</button></div>`;

/* ---------- 칭호 얻기: 뜨다 보면 저절로 생기고, 한 번 얻으면 안 사라진다. 벌도 순위도 없다 ---------- */
const ttlS=()=>S.tt||={got:{},on:'',owl:[],dawn:[]},
ttlRows=()=>Math.max(Object.values(S.days||{}).reduce((a,d)=>a+(d.rows||0),0),S.projects.reduce((a,p)=>a+(U(p)=='cm'?0:p.rows||0),0)),
TTLOK={
 new:()=>!!S.town,
 first:()=>ttlRows()>0,
 steady:()=>Object.values(S.days||{}).filter(d=>d.rows>0).length>=30,
 r100:()=>ttlRows()>=100,
 r1000:()=>ttlRows()>=1000,
 mid:()=>TTLOK.eduall()||uqDays()>=15||ttlRows()>=1000,
 r10000:()=>ttlRows()>=10000,
 owl:()=>ttlS().owl.length>=10,
 dawn:()=>ttlS().dawn.length>=10,
 done:()=>S.projects.some(p=>p.status=='done'),
 octo:()=>S.projects.filter(p=>p.status=='ing').length>=5,
 yarn:()=>(S.yarns||[]).length>=20,
 coco:()=>(S.fm?.n||0)>=10,
 pace:()=>S.projects.reduce((a,p)=>a+(p.pc?.length||0),0)>=10,
 frog:()=>!!ttlS().frog,
 pal:()=>Object.keys(S.hm||{}).length>0,
 r500:()=>ttlRows()>=500,
 r5000:()=>ttlRows()>=5000,
 d7:()=>ttlDays().length>=7,
 d100:()=>ttlDays().length>=100,
 d365:()=>ttlDays().length>=365,
 day100:()=>Object.values(S.days||{}).some(d=>d.rows>=100),
 day1:()=>Object.values(S.days||{}).some(d=>d.rows==1),
 long1:()=>(ttlS().lg||0)>=3600,
 long3:()=>(ttlS().lg||0)>=10800,
 done10:()=>S.projects.filter(p=>p.status=='done').length>=10,
 goal:()=>S.projects.some(p=>p.goal>0&&p.rows>=p.goal),
 rest3:()=>S.projects.filter(p=>p.status=='wait').length>=3,
 kinds:()=>new Set(S.projects.map(p=>kindOf(p))).size>=4,
 parts:()=>S.projects.some(p=>p.parts?.length>=2),
 yarn50:()=>(S.yarns||[]).length>=50,
 edu1:()=>Object.keys(S.edu||{}).length>=1,
 eduall:()=>typeof EDU!='undefined'&&EDU.length>0&&EDU.every(e=>S.edu?.[e.i]),
 quiz:()=>typeof QZ!='undefined'&&QZ.length>0&&QZ.every((_,i)=>S.qz?.[i]),
 pal1:()=>(S.pn||0)>=1,
 pal5:()=>(S.pn||0)>=5,
 pal10:()=>(S.pn||0)>=10,
 pal20:()=>(S.pn||0)>=20,
 pal30:()=>(S.pn||0)>=30,
 to1:()=>(S.tog?.p||[]).length>=1,
 top5:()=>(S.tog?.p||[]).length>=5,
 top20:()=>(S.tog?.p||[]).length>=20,
 toh1:()=>(S.tog?.s||0)>=3600,
 toh10:()=>(S.tog?.s||0)>=36e3,
 toh50:()=>(S.tog?.s||0)>=18e4,
 tof7:()=>!!S.tog?.f,
 hmd:()=>Object.values(S.hm||{}).some(i=>P(i)?.status=='done'),
 dex10:()=>Object.keys(S.dex||{}).length>=10,
 tree:()=>!!S.trd,
 doo:()=>(S.doos||[]).length>0,
 coco30:()=>(S.fm?.n||0)>=30,
 pace30:()=>ttlPc().length>=30,
 fast:()=>S.projects.some(p=>pcCmp(p)),
 xmas:()=>ttlDays().some(k=>/-12-2[45]$/.test(k)),
 ny:()=>ttlDays().some(k=>/-01-01$/.test(k)),
 back:()=>ttlDays().some((k,i,l)=>i&&new Date(k)-new Date(l[i-1])>=30*864e5),
 frog10:()=>!!ttlS().frog10,
 hook:()=>S.projects.some(ttlHk),
 ndl:()=>S.projects.some(p=>!ttlHk(p)),
 both:()=>S.projects.some(ttlHk)&&S.projects.some(p=>!ttlHk(p)),
 zap:()=>ttlPc().some(q=>q[1]<60),
 turtle:()=>ttlPc().filter(q=>q[1]>=240).length>=5
},
ttlDays=()=>Object.keys(S.days||{}).filter(k=>S.days[k].rows>0).sort(),
ttlPc=()=>S.projects.flatMap(p=>p.pc||[]),
ttlHk=p=>/코바늘|crochet|かぎ針/i.test(p.needle||''),
ttlLong=s=>{const o=ttlS();if(s>(o.lg||0)){o.lg=Math.round(s);clearTimeout(ttlMark.t);ttlMark.t=setTimeout(ttlCheck,2500)}},
ttlGot=()=>Object.keys(TTL).filter(k=>ttlS().got[k]);
// 무엇이든 저장될 때 부른다(app/02-save.js). 켜고 나서 조용히 한 번 챙긴 뒤부터(ttlRd) 새로 얻은 것을 알린다
let ttlNt=0,ttlRd=0,ttlTm=0,ttlPd='',ttlWt=0;
const ttlSoon=()=>{if(ttlRd&&!ttlTm)ttlTm=setTimeout(()=>{ttlTm=0;try{ttlCheck();moChk()}catch(e){}},1500)},
// 창이나 '편하게 세기', 도안이 떠 있으면 알림을 미루고, 다 닫으면 보여 준다
ttlBusy=()=>document.querySelector('#sheet[open]')||(typeof BC!='undefined'&&BC)||(typeof view!='undefined'&&view)||(typeof RS!='undefined'&&RS),
ttlWait=()=>{clearTimeout(ttlWt);ttlWt=setTimeout(()=>{if(!ttlPd)return;if(ttlBusy())return ttlWait();const k=ttlPd;ttlPd='';if(TTL[k])ttlShow(k)},600)},
ttlShow=(k,s)=>{
 ttlBye();document.querySelector('.ttln')?.remove();
 document.body.insertAdjacentHTML('beforeend',s||ttlNew(k));
 const e=document.querySelector('.ttln');
 try{e.popover='manual';e.showPopover()}catch(x){}
 ttlNt=setTimeout(ttlBye,6000)
};

function ttlBye(){clearTimeout(ttlNt);const e=document.querySelector('.ttln');if(!e)return;e.classList.add('bye');setTimeout(()=>e.remove(),200)}
// 단을 더하거나 뺄 때 부른다: 밤·새벽에 뜬 날과 풀어 본 일을 적는다
function ttlMark(d){
 const o=ttlS(),h=new Date().getHours(),k=dk();
 if(d<0)o.frog=1;
 if(d<=-10)o.frog10=1;
 else if(d>0){const l=h>=23||h<4?o.owl:h<7?o.dawn:null;if(l&&!l.includes(k)&&l.length<10)l.push(k)}
 clearTimeout(ttlMark.t);ttlMark.t=setTimeout(ttlCheck,1500)
}
function ttlCheck(q){
 const o=ttlS(),nw=[];
 if(o.on&&!TTL[o.on]){o.on='';o.set=0}
 for(const k in TTL)if(!o.got[k]&&TTLOK[k]&&(()=>{try{return TTLOK[k]()}catch(e){return 0}})()){o.got[k]=Date.now();nw.push(k)}
 if(!o.set&&!o.on&&!nw.length){const g=Object.keys(o.got).filter(k=>TTL[k]);if(g.length){o.on=o.got.new?'new':g[0];save();if(typeof twSoon=='function')twSoon()}}
 if(!nw.length)return;
 const top=nw.at(-1);
 // 아직 아무것도 골라 본 적이 없으면 처음 얻은 칭호를 걸어 둔다
 if(!o.set&&!o.on){o.on=nw[0];if(typeof twSoon=='function')twSoon()}
 save();
 if(q||!S.town)return;
 if(ttlBusy()){ttlPd=top;ttlWait();return}
 ttlShow(top)
}
Object.assign(WA,{
 ttlOpen(){ttlCheck();ttlPd='';smk('ttl',WA.ttlOpen);sheet(ttlPick(esc(S.town?.n||S.me.name||'Me'),ttlS().on,ttlGot()))},
 ttlSet(id){const o=ttlS();if(id&&!o.got[id])return;o.on=id||'';o.set=1;save();ttlBye();if(typeof twSoon=='function')twSoon();WA.ttlOpen();toast(id?'Title is on':'Title off')}
});
// 마을 정보는 조금 늦게 올 수 있어 몇 번 본다
for(const t of[2500,9000,30000])setTimeout(()=>{try{if(typeof S=='object'&&S){ttlCheck(!ttlRd);if(ttlRd)moChk();ttlRd=1}}catch(e){}},t);

// 새 칭호 알림: 알림 밖을 누르면 바로 사라져 밑의 단추를 가리지 않는다
document.addEventListener('pointerdown',e=>{if(document.querySelector('.ttln')&&!e.target.closest?.('.ttln'))ttlBye()},true);

// 위젯에 넘길 칭호 꼬리표 그림. 지도 증표와 같은 그림을 크게 구워 글자까지 얹는다
async function ttlPng(key){
 const q=TTL[key],k=6;
 if(!q)return'';
 try{await document.fonts.ready}catch(e){}
 const w=ttlW(document.createElement('canvas').getContext('2d'),q.n),p=ttlPlate(key,k,w);
 try{await ttlHead(key,Math.round(26*k),1)}catch(e){}
 await new Promise(r=>setTimeout(r));
 const c=document.createElement('canvas');
 c.width=p.width;c.height=p.height;
 const x=c.getContext('2d');
 x.drawImage(p,0,0);
 x.font=`600 ${10.6*k}px ${TXF}`;x.fillStyle='#4B3345';x.textAlign='center';x.textBaseline='middle';
 x.fillText(q.n,(1.5+w/2+9.5)*k,(3.5+15.5/2+.6)*k);
 return c.toDataURL('image/png').split(',')[1]
}

/* 함께 뜬 시간: 뜨기 시간을 재는 동안 진짜 사람(코코 주민은 빼고)이 곁에 있으면 30초마다 더한다. S.tog = {s 초, p 같이 뜬 사람 집 번호(스물까지), f 가득 찬 모임터}
   모임터는 옆에서 뜨는 중인 사람, 뜨숲은 화면 안에 보이는 사람, 방에 놀러 가면 그 방에 있는 사람. 앱이 안 보이는 동안은 세지 않는다 */
const togReal=i=>!!i&&i!=S.town?.id&&!/^coco/.test(i),
togL=()=>T.camp!=null?(T.pp||[]).filter(h=>h.on).map(h=>h.i||h.id).filter(togReal)
 :typeof SQ!='undefined'&&SQ?.in?[...SQ.pp.keys()].filter(togReal)
 :T.me?[...LV.m.values()].filter(o=>Math.abs(o.x-T.me.x)<240&&Math.abs(o.y-T.me.y)<380).map(o=>o.i).filter(togReal):[],
togTick=(s=30)=>{
 if(document.hidden||!S.timer||!S.town||tab!='town')return;
 const l=togL();
 if(!l.length)return;
 const o=S.tog||={s:0,p:[]},a=o.s,n=o.p.length;
 o.s+=s;
 for(const i of l)if(o.p.length<20&&!o.p.includes(i))o.p.push(i);
 const f=!o.f&&T.camp!=null&&T.pp.length>=6;
 if(f)o.f=1;
 // 다른 저장에 묻어가고, 새 사람을 만났거나 5분이 찼을 때만 따로 저장한다
 if(f||o.p.length>n||Math.floor(a/300)!=Math.floor(o.s/300))save()
};
setInterval(togTick,30000,30);
