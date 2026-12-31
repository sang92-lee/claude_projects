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
