// 실 이음매 고치기: 따로 그린 두 가닥이 끝과 끝으로 이어지는 곳에서, 나중에 그린 가닥의 둥근 끝 테두리가 앞 가닥을 가로질러 실이 끊긴 것처럼 보인다.
// 그 자리에만 속 색 조각을 덧대 가로지르는 테두리를 지운다(양옆 테두리는 그대로 남는다). 가닥의 겹침 순서는 건드리지 않는다.
function flHeal(src){try{
 const box=document.createElement('div');box.innerHTML=src;const svg=box.firstElementChild;if(!svg)return src;
 const num=s=>(s.match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/gi)||[]).map(Number);
 const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
 const tf=t=>{let m=[1,0,0,1,0,0];for(const[,k,v]of(t||'').matchAll(/(\w+)\(([^)]*)\)/g)){const n=num(v);let q;
   if(k=='translate')q=[1,0,0,1,n[0],n[1]||0];else if(k=='scale')q=[n[0],0,0,n.length>1?n[1]:n[0],0,0];else if(k=='rotate'){const r=n[0]*Math.PI/180,c=Math.cos(r),s=Math.sin(r);q=[c,s,-s,c,0,0]}else continue;m=mul(m,q)}return m};
 const ctm=e=>{let m=[1,0,0,1,0,0];for(let p=e.parentNode;p&&p!=box;p=p.parentNode){const t=p.getAttribute&&p.getAttribute('transform');if(t)m=mul(tf(t),m)}return m};
 const ap=(m,p)=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]],inv=m=>{const d=m[0]*m[3]-m[1]*m[2];return[m[3]/d,-m[1]/d,-m[2]/d,m[0]/d,(m[2]*m[5]-m[3]*m[4])/d,(m[1]*m[4]-m[0]*m[5])/d]};
 // path d -> 끝점들 [{p, t(바깥으로 나가는 방향), sg(끝에서 안쪽으로 가는 곡선 한 토막)}], 닫힌 것과 상대 좌표는 건너뛴다
 const ends=d=>{if(/[a-z]/.test(d.replace(/e-?\d/gi,'')))return[];const out=[];let sg=null,x=0,y=0,cx=0,cy=0;
  const fin=()=>{if(sg&&sg.length){const A=sg[0],Z=sg[sg.length-1],S=A[0],E=Z[3],a=A.find(q=>Math.hypot(q[0]-S[0],q[1]-S[1])>.3),b=[...Z].reverse().find(q=>Math.hypot(q[0]-E[0],q[1]-E[1])>.3);
    if(a&&b&&Math.hypot(S[0]-E[0],S[1]-E[1])>.5)out.push({p:S,t:[S[0]-a[0],S[1]-a[1]],sg:A},{p:E,t:[E[0]-b[0],E[1]-b[1]],sg:[...Z].reverse()})}sg=null};
  const add=(a,b,c)=>{sg.push([[x,y],a,b,c]);cx=b[0];cy=b[1];x=c[0];y=c[1]};
  for(const[,c,a]of d.matchAll(/([MLHVCSQTZ])([^MLHVCSQTZ]*)/g)){const n=num(a);
   if(c=='M'){fin();sg=[];x=cx=n[0];y=cy=n[1];for(let i=2;i+1<n.length;i+=2)add([x,y],[n[i],n[i+1]],[n[i],n[i+1]])}
   else if(c=='Z'||c=='T'){sg=null}
   else if(!sg)continue;
   else if(c=='H')for(const v of n)add([x,y],[v,y],[v,y]);
   else if(c=='V')for(const v of n)add([x,y],[x,v],[x,v]);
   else if(c=='L')for(let i=0;i+1<n.length;i+=2)add([x,y],[n[i],n[i+1]],[n[i],n[i+1]]);
   else if(c=='C')for(let i=0;i+5<n.length;i+=6)add([n[i],n[i+1]],[n[i+2],n[i+3]],[n[i+4],n[i+5]]);
   else if(c=='S')for(let i=0;i+3<n.length;i+=4)add([2*x-cx,2*y-cy],[n[i],n[i+1]],[n[i+2],n[i+3]]);
   else if(c=='Q')for(let i=0;i+3<n.length;i+=4){const q=[n[i],n[i+1]],e=[n[i+2],n[i+3]];add([x+(q[0]-x)*2/3,y+(q[1]-y)*2/3],[e[0]+(q[0]-e[0])*2/3,e[1]+(q[1]-e[1])*2/3],e);cx=q[0];cy=q[1]}}
  fin();return out};
 const bz=(s,t)=>{const u=1-t,a=u*u*u,b=3*u*u*t,c=3*u*t*t,e=t*t*t;return[a*s[0][0]+b*s[1][0]+c*s[2][0]+e*s[3][0],a*s[0][1]+b*s[1][1]+c*s[2][1]+e*s[3][1]]};
 const P=[...svg.querySelectorAll('path')],pc=[];
 P.forEach((e,i)=>{if(e.closest('defs,clipPath,mask,marker'))return;const d=e.getAttribute('d'),w5=+e.getAttribute('stroke-width'),nx=e.nextElementSibling;
  if(!d||!w5||!nx||nx.tagName!='path'||nx.getAttribute('d')!=d||Math.abs(+nx.getAttribute('stroke-width')-(w5-5))>.01)return;
  let last=nx;while(last.nextElementSibling&&last.nextElementSibling.tagName=='path'&&last.nextElementSibling.getAttribute('d')==d)last=last.nextElementSibling;
  const m=ctm(e),s=Math.sqrt(Math.abs(m[0]*m[3]-m[1]*m[2]));
  pc.push({i,e,last,w:w5-5,c:nx.getAttribute('stroke'),hi:last!=nx?last.getAttribute('stroke'):null,butt:!!e.closest('[stroke-linecap="butt"]'),m,s,
   en:ends(d).map(q=>{const g=ap(m,q.p),g2=ap(m,[q.p[0]+q.t[0],q.p[1]+q.t[1]]),l=Math.hypot(g2[0]-g[0],g2[1]-g[1])||1;return{g,u:[(g2[0]-g[0])/l,(g2[1]-g[1])/l],sg:q.sg.map(z=>ap(m,z))}})})});
 const f=v=>+v.toFixed(2);let n=0;
 for(const A of pc){if(A.butt)continue;let add='';
  for(const a of A.en){let best=null;
   for(const B of pc){if(B==A||B.i>A.i||B.c!=A.c||Math.abs(B.w*B.s-A.w*A.s)>2.5)continue;
    for(const b of B.en){const dd=Math.hypot(a.g[0]-b.g[0],a.g[1]-b.g[1]);if(dd<3&&(!best||dd<best.dd))best={dd,b,B}}}
   if(!best)continue;const u=[-best.b.u[0],-best.b.u[1]];   // 앞 가닥이 이어지는 방향
   if(a.u[0]*u[0]+a.u[1]*u[1]<.3)continue;                // 꺾여 만나는 곳은 덧대면 삐져나온다
   // 나중 가닥의 둥근 끝(반지름 R)이 덮은 자리 안에서만, 앞 가닥의 속 띠를 다시 칠한다. 그 밖은 건드리지 않는다
   const R=((A.w+5)/2+.35)*A.s,hw=A.w*A.s/2,iv=inv(A.m),sg=best.b.sg,ox=a.g[0]-best.b.g[0],oy=a.g[1]-best.b.g[1],tab=[];let len=0,pv=sg[0];
   tab.push({s:-.7*A.s,q:[sg[0][0]-u[0]*.7*A.s,sg[0][1]-u[1]*.7*A.s],n:[-u[1],u[0]]},{s:0,q:sg[0],n:[-u[1],u[0]]});
   for(let t=.01;t<=1.0001&&len<R+1;t+=.01){const q=bz(sg,t),dl=Math.hypot(q[0]-pv[0],q[1]-pv[1]);if(dl<1e-6)continue;len+=dl;tab.push({s:len,q,n:[-(q[1]-pv[1])/dl,(q[0]-pv[0])/dl]});pv=q}
   const at=s=>{let k=1;while(k<tab.length-1&&tab[k].s<s)k++;const p=tab[k-1],z=tab[k],r=Math.max(0,Math.min(1,(s-p.s)/((z.s-p.s)||1)));return{q:[p.q[0]+(z.q[0]-p.q[0])*r,p.q[1]+(z.q[1]-p.q[1])*r],n:z.n}},
    pt=(s,v)=>{const o=at(s),z=ap(iv,[o.q[0]+o.n[0]*v+ox,o.q[1]+o.n[1]*v+oy]);return f(z[0])+' '+f(z[1])},poly=[],N=12;
   for(let k=0;k<=N;k++){const v=-hw+2*hw*k/N;poly.push(pt(Math.sqrt(Math.max(0,R*R-v*v)),v))}
   poly.push(pt(-.7*A.s,hw),pt(-.7*A.s,-hw));
   const hl=[];for(let s=-.7*A.s;s<R-.8*A.s;s+=1.2*A.s)hl.push(pt(s,0));hl.push(pt(R-.8*A.s,0));
   // 두 가닥 사이에 그려진 다른 가닥(위로 지나가는 실)은 가리지 않게 덮개를 씌운다
   const mid=pc.filter(X=>X.i>best.B.i&&X.i<A.i),id='fh'+(flHeal.n=(flHeal.n||0)+1);let mk='';
   if(mid.length){mk=`<mask id="${id}" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="5000" height="5000"><rect x="-2000" y="-2000" width="5000" height="5000" fill="#fff" stroke="none"/>`+mid.map(X=>{const t=mul(iv,X.m);return`<path d="${X.e.getAttribute('d')}" stroke="#000" stroke-width="${X.w+4}" stroke-linecap="${X.butt?'butt':'round'}" transform="matrix(${t.map(v=>+v.toFixed(4)).join(' ')})"/>`}).join('')+'</mask>'}
   add+=mk+`<g${mk?` mask="url(#${id})"`:''}><path d="M${poly.join('L')}Z" fill="${A.c}" stroke="none"/>`+(A.hi?`<path d="M${hl.join('L')}" stroke="${A.hi}" stroke-width="${f(A.w*.2)}" stroke-linecap="butt" transform="translate(-1.500 -2)"/>`:'')+'</g>';n++}
  if(add)A.last.insertAdjacentHTML('afterend',add)}
 return n?box.innerHTML:src}catch(e){return src}}
