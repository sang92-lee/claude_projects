/* ---------- 큰 나무: 숲 전체에 한 그루, 다 같이 뜬 단이 옷이 된다 ---------- */
const TR={v:null,at:0,ask:0};
const TX=CW*1.5,TY=-320,TZ=1.6;
// 나무 이름은 중앙코코나무. 옷마다 이름이 있고, 옷이 올라올수록 말이 달라진다
const TRN=['First Outing Outfit','Cozy Vest','Flower Garden Cape','Sea Stripe Outfit','Acorn Coat','Snowflake Sweater','Starry Pajamas','Strawberry Cardigan','Autumn Leaf Scarf','Cotton Candy Dress'],trNm=v=>TRN[v.n-1]||`Outfit no. ${v.n}`;
function trSay(v){
 const f=v.r/v.g,z=napOf(3);
 if(v.d)return z=='zz'?'Zzz… in my new outfit…':'All dressed! Thank you';
 if(z=='zz')return'Zzz… so warm…';
 if(z=='up')return'Yawn, did my outfit grow?';
 return f<=0?'I\'m still a bit chilly':f<.25?'My toes are warm':f<.5?'It\'s up to my knees':f<.75?'My tummy feels cozy':f<.92?'It\'s up to my chest':'Only my neck is left!'
}
async function trGet(force){
 const n=Date.now();
 if(!force&&(n<TR.ask||n-TR.at<60000))return TR.v;
 TR.ask=n+12000;
 try{TR.v=await api('tree');TR.at=Date.now()}catch(e){}return TR.v
}
// 오늘 뜬 단: 길이로 세는 작품은 1cm를 3단으로 친다
const trOut=()=>{
 const k=dk(),n=okT(),p=cur()||S.projects.at(-1);
 return n>0||S.trk==k?(S.trk=k,{kr:[k,Math.min(500,n),p?pcol(p):S.me.color],...(S.tru>0?{ku:S.tru}:{})}):S.tru>0?{ku:S.tru}:{}
};
let trN=-1;
function trGave(n){const k=dk();TR.ask=0;TR.at=0;if(S.trd==k)return;S.trd=k;save();if(!$('#sheet').open)toast(`The Coco Tree is now wearing ${n} of your rows`)}
const TRUNK='M-25 0Q-19-34-20-112H20Q19-34 25 0Q0 6-25 0Z',TRH=112;
// 작품은 사람들 실이 이어진 줄에 매달린다: 아래 줄 다섯, 위 줄 넷
const QL=[[-92,-130],[0,-86],[92,-130]],
QU=[[-78,-186],[0,-160],[78,-186]],
qAt=([a,b,c],t)=>[0,1].map(i=>(1-t)*(1-t)*a[i]+2*t*(1-t)*b[i]+t*t*c[i]);
const TSPOT=[[QL,.3],[QL,.7],[QL,.1],[QL,.9],[QL,.5],[QU,.1],[QU,.9],[QU,.28],[QU,.72]];
// 나뭇잎 대신 털실 방울이 벚꽃처럼 핀다. 처음엔 뽀얀 실이고, 다 같이 뜬 만큼 그 사람들 실 색으로 물든다
const POMS=(()=>{
 const R=rnd(41),
 l=[],
 add=(n,a,b,cy,r,o)=>{for(let i=0;i<n;i++){const t=i/n*6.283+o;l.push([Math.cos(t)*a+(R()-.5)*7,cy+Math.sin(t)*b+(R()-.5)*6,r+(R()-.5)*5,R()*180|0])}};
 add(14,84,50,-158,20,.1);
 add(8,56,32,-160,22,.35);
 add(16,97,63,-158,9,.2);
 add(11,70,43,-160,8.500,.55);
 return l
})(),
PORD=(()=>{const R=rnd(9);return POMS.map((_,i)=>[R(),i]).sort((a,b)=>a[0]-b[0]).map(q=>q[1])})();
const PALE=['#FBE3E4','#FFF1E2','#F9D3DA','#FDEBEC'];
const pomS=(x,y,r,a,c)=>{
 const e=mix(c,'#5a2f4a',.24),n=Math.round(r*.9),q=(d,w)=>`<path d="M${(-r*.72).toFixed(1)} ${d}Q0 ${d-r*w} ${(r*.72).toFixed(1)} ${d}" />`;
 return`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})"><path d="${fuzz(0,0,r,r,n,2.200,a+3)}" fill="${c}" stroke="${e}" stroke-width="2" stroke-linejoin="round"/>${r<12?'<g fill="none">':`<g fill="none" stroke="${mix(c,'#5a2f4a',.12)}" stroke-width="1.900" stroke-linecap="round">${q(r*.1,.5)}${q(r*.42,.4)}${q(-r*.24,.5)}`}</g><path d="M${(-r*.5).toFixed(1)} ${(-r*.42).toFixed(1)}q${(r*.2).toFixed(1)} ${(-r*.24).toFixed(1)} ${(r*.5).toFixed(1)} ${(-r*.24).toFixed(1)}" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" opacity=".6"/></g>`
};
function trPoms(cum,H,f){
 const n=Math.ceil(POMS.length*f-.001),c=POMS.map((_,i)=>PALE[i%4]);
 for(let i=0;i<n;i++){const h=(i+.5)/n*H,q=cum.find(q=>q[0]>=h)||cum.at(-1);c[PORD[i]]=mix(q[1],'#FFF6F2',.42)}
 return POMS.map((p,i)=>pomS(...p,c[i])).join('')+`<path d="${fuzz(0,-149,37,31,26,2.600,6)}" fill="#FFF3EC" stroke="#C98F96" stroke-width="2.400" stroke-linejoin="round"/>`
}
// 코코가 맨 앞 가운데에 하나 걸어둔다(사람 작품이 아니라 코코 것이라고 적는다). 사람들 작품으로 자리가 다 차면 비켜 준다
const COW={k:'sweater',c:'#F6D480',m:['#F2A9B8','#FFF6E2'],fz:0,n:'Star Candy Sweater'},HGO=[0,1,2,3,5,6,7,8,4];
let trMy=null;
function treeSvg(v){
 const f=v?Math.min(1,v.r/v.g):0,H=TRH*f,st=v?.s||[],sum=st.reduce((a,q)=>a+q[1],0)||1,G='#8DBB82',gl=dk2(G),R=rnd(5);
 trMy=null;
 // 아래에서 위로 쌓인 색. 이웃한 색은 코마다 조금씩 어긋나 서로 맞물린다
 const cum=[];
 let y=0;
 for(const[c,n,m]of st){const h=H*n/sum;cum.push([y+h,c]);if(m)trMy=-(y+h/2);y+=h}
 const at=h=>(cum.find(q=>q[0]>=h)||cum.at(-1)||[0,'#fff'])[1],sw=5.600,sh=5;
 let kn='';
 const by={};
 if(f>0)for(let i=0;i*sh<H+sh;i++)for(let j=-5;j<=5;j++){
  const h=i*sh+(j&1?2.200:0)+(R()-.5)*7,c=at(Math.max(0,Math.min(H,h))),X=(j*sw).toFixed(1),Y=-i*sh;
  by[c]=(by[c]||'')+`M${X-2.700} ${Y-2.800}l2.700 3.600l2.700-3.600`
 }
 for(const[c,d]of Object.entries(by))kn+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="3.300" stroke-linecap="round" stroke-linejoin="round"/>`;
 const chain=q=>{
  const n=34;
  let b='';
  for(let i=0;i<=n;i++){
   const[x,y]=qAt(q,i/n),c=cum.length?at((i+.5)/(n+1)*H):'#E9D3B4';
   b+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3.500" ry="2.500" fill="${c}"/>`
  }
  const p=`M${q[0]}Q${q[1]} ${q[2]}`;
  return`<path d="${p}" fill="none" stroke="#5B3550" stroke-width="6.400" stroke-linecap="round" opacity=".55"/>${b}`
 };
 const lit=v?.d?[[-86,-150],[-58,-166],[0,-204],[58,-166],[86,-150],[-36,-122],[36,-122],[-30,-206],[30,-206]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="9" fill="#FFE9A0" opacity=".45"/><circle cx="${x}" cy="${y}" r="4.200" fill="${i%2?'#FFD667':'#FFF3C4'}" stroke="#C98A3A" stroke-width="1.500"/>`).join('')+'<path d="M0-240l6 12l13 2l-9.500 9l2.500 13L0-210l-12 6l2.500-13l-9.500-9l13-2Z" fill="#FFD667" stroke="#B9772E" stroke-width="2.600" stroke-linejoin="round"/>':'';
 const own=(v?.hg||[]).slice(0,9),
 hg=[...own.map((w,i)=>[w,HGO[i],.29]),...(v&&own.length<9?[[COW,4,.4]]:[])].map(([w,i,z])=>{
  const[x,y]=qAt(...TSPOT[i]);
  return`<path d="M${x} ${y}v7" stroke="#7A5136" stroke-width="2.200"/><g transform="translate(${x} ${y+7+z*48}) scale(${z})">${workArt(w.k,w.c,0,w.m,w.fz)}${workFace(w.k,true)}</g>`
 }).join('');
 return`<svg viewBox="-112 -242 224 258">${sha(74,12)}<path d="M-14-84Q-46-98-60-124M14-84Q46-98 60-124" fill="none" stroke="#8A5A34" stroke-width="13" stroke-linecap="round"/><path d="${TRUNK}" fill="#B07A52" stroke="#7A5136" stroke-width="3" stroke-linejoin="round"/><path d="M-9-20q3-14 0-28M8-46q-3-14 1-28" fill="none" stroke="#8A5A34" stroke-width="2.600" stroke-linecap="round"/>
 ${f>0?`<defs><clipPath id="trk"><path d="${TRUNK}"/></clipPath><clipPath id="trh"><rect x="-32" y="${-H}" width="64" height="${H+8}"/></clipPath></defs><g clip-path="url(#trh)"><g clip-path="url(#trk)"><path d="${TRUNK}" fill="${mix(at(H/2),'#3a1a28',.35)}"/>${kn}</g><path d="${TRUNK}" fill="none" stroke="#5B3550" stroke-width="2.600"/></g>${f<1?`<path d="M-31 ${-H}H31" stroke="#F1D9A8" stroke-width="4.600" stroke-linecap="round"/><circle cx="33" cy="${-H}" r="4.200" fill="#C24D6B"/>`:''}`:''}
 ${trPoms(cum,H,f)}
 ${chain(QU)}${chain(QL)}<circle cx="-13" cy="-148" r="4.200" fill="#3A2430"/><circle cx="13" cy="-148" r="4.200" fill="#3A2430"/><circle cx="-11.500" cy="-149.500" r="1.400" fill="#fff"/><circle cx="14.500" cy="-149.500" r="1.400" fill="#fff"/><path d="M-5.500-142q5.500 5.500 11 0" fill="none" stroke="#3A2430" stroke-width="2.500" stroke-linecap="round"/><circle cx="-23" cy="-140" r="5" fill="#F39AA8" opacity=".7"/><circle cx="23" cy="-140" r="5" fill="#F39AA8" opacity=".7"/>${hg}${lit}
 </svg>`
}
const treeD=v=>dood(treeSvg(v),'gp',{k:.62,c:.42}),trMini=()=>treeD(TR.v),trKey=v=>v?`gp${v.n}.${v.r}.${v.d}.${v.hg.slice(0,9).map(w=>w.id+w.i+w.at).join()}`:'gp';
let trOld='';
/* ---------- 중앙나무공원: 지도 맨 위 가운데. 가운데 길이 여기로 이어진다 ---------- */
const PKD=(()=>{
 const R=rnd(77),l=[],tc=['#8FB86A','#A5C77E','#E9A7B0','#F2AFC0','#EBB04E','#B99BD0'];
 for(let i=0;i<11;i++){l.push(['tree',CW+26+i*79,-PKH+62+(i%2)*18,tc[i%6]])}
 for(const y of[-600,-470,-340,-210,-90])for(const s of[0,1]){
  l.push(['tree',s?CW*2-34-R()*16:CW+34+R()*16,y+R()*30,tc[R()*6|0]]);
  if(R()<.7)l.push(['mush',s?CW*2-92:CW+92,y+34,['#E8694F','#F2C25B','#B99BD0'][R()*3|0]])
 }
 for(let i=0;i<26;i++){
  const a=i/26*6.283,x=TX+Math.cos(a)*258,y=TY+18+Math.sin(a)*138;
  if(Math.abs(x-TX)>58||y<TY)l.push(['fl',x,y,['#ffffff','#F7A6AE','#F2C25B','#B08ACB'][i%4]])
 }
 for(const[x,y]of[[-196,150],[196,150],[-300,20],[300,20]])l.push(['bench',TX+x,TY+y]);
 for(const x of[-74,74])l.push(['lamp',TX+x,-96]);
 return l.filter(q=>!((q[0]=='tree'||q[0]=='mush')&&q[2]>-150&&q[2]<0))
})();
// 공원 두 건물: 왼쪽은 코코 교실, 오른쪽은 코코 정보원
const PKB=[{k:'e',x:TX-300,y:-74,n:'Coco\'s Class'},{k:'n',x:TX+300,y:-74,n:'Coco\'s Info Desk'}],pkbAt=k=>PKB.find(b=>b.k==k);
// 벤치마다 두 자리. 자리에 딱 서 있으면 앉은 것으로 그린다(다른 사람 화면에서도 자리만 보고 똑같이 그려진다)
const BSEAT=PKD.filter(q=>q[0]=='bench').flatMap(([,x,y],i)=>[-17,17].map(a=>({x:x+a,y:y+2,i}))),
// 숲마다 벤치 둘: 숲 푯말 위쪽 풀밭과 왼쪽 아래 작은 숲(모임터 깔개에 걸치지 않게 아랫동네로 옮겼다). 자리는 숲 번호로 정해져서 누가 봐도 같다. 번호는 'w'+숲 번호+'.'+0|1
WBP=[[312,398],[266,683]],
wbM=new Map(),
wbAt=f=>{let b=wbM.get(f);if(!b){const c=cell(f),R=rnd(f*53+9);R();b=WBP.map(([x,y],j)=>({x:c.x+x+Math.round((R()-.5)*8),y:c.y+y+Math.round((R()-.5)*8),i:'w'+f+'.'+j}));if(wbM.size>60)wbM.clear();wbM.set(f,b)}return b},
wbSeats=f=>wbAt(f).flatMap(b=>[-17,17].map(a=>({x:b.x+a,y:b.y+2,i:b.i}))),
seatAt=(x,y)=>{if(y<0)return BSEAT.find(q=>Math.abs(q.x-x)<2.5&&Math.abs(q.y-y)<2.5);const f=cellAt(x,y);return isWood(f)?wbSeats(f).find(q=>Math.abs(q.x-x)<2.5&&Math.abs(q.y-y)<2.5):undefined},
seatUp=(x,y)=>seatAt(x,y)?15:0;
function bnSit(i){
 const m=T.me,
 l=(typeof i=='string'?wbSeats(parseInt(i.slice(1))):BSEAT).filter(q=>q.i==i&&![...LV.m.values()].some(o=>Math.hypot((o.tx??o.x)-q.x,(o.ty??o.y)-q.y)<12)).sort((a,b)=>Math.hypot(a.x-m.x,a.y-m.y)-Math.hypot(b.x-m.x,b.y-m.y))[0];
 if(!l)return toast('This bench is full');
 const f=()=>{m.x=l.x;m.y=l.y;m.walk=0;hap('sit')};
 if(Math.hypot(l.x-m.x,l.y-m.y)<4)f();
 else go(l.x,l.y,f)
}
const benchHit=(X,Y)=>{const q=BSEAT.find((q,i)=>i%2==0&&Math.abs(q.x+17-X)<46&&Y>q.y-52&&Y<q.y+12);return q&&{f:-1,s:'b',h:{id:q.i}}};
const pkBlock=(X,Y)=>X<CW+24||X>CW*2-24||Y<-PKH+70||PKB.some(b=>Math.abs(X-b.x)<76&&Y>b.y-46&&Y<b.y+6)||Math.abs(X-TX)<46&&Y>TY-34&&Y<TY+8,
pkHit=(X,Y)=>Math.abs(X-TX)<(Y>TY-150?52:165)&&Y<TY+12&&Y>TY-380;
const pkbHit=(X,Y)=>{const b=PKB.find(b=>Math.abs(X-b.x)<84&&Y>b.y-150&&Y<b.y+34);return b&&{f:-1,s:b.k,h:{id:b.k}}};
const pkbSvg=k=>{
 const o='#7A5136',
 L=(d,c,w=3)=>`<path d="${d}" fill="${c}" stroke="${o}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 return`<svg viewBox="-90 -152 180 168">${sha(78,10)}`+(k=='e'?
 L('M-66 0V-64H66V0Z','#FFF6E6')+L('M-80-60L-46-104H46L80-60Z','#E58C98')+`<path d="M-62-72q8 7 16 0t16 0 16 0 16 0 16 0 16 0 16 0 12 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`+L('M-15-102V-124H15V-102Z','#FFF6E6')+L('M-22-122L0-142 22-122Z','#C24D6B')+`<circle cy="-111" r="6" fill="#F2C25B" stroke="${o}" stroke-width="2.4"/>`+L('M-14 0V-36Q-14-48 0-48T14-36V0Z','#C98A5A')+`<circle cx="8" cy="-20" r="2.4" fill="#FFE7A8"/>`+[-42,42].map(x=>`<rect x="${x-14}" y="-46" width="28" height="26" rx="6" fill="#CBE7F2" stroke="${o}" stroke-width="2.800"/><path d="M${x}-46v26M${x-14}-33h28" stroke="${o}" stroke-width="2"/>`).join('')+`<circle cx="-54" cy="-3" r="10" fill="#F2B84B" stroke="${o}" stroke-width="2.600"/><path d="M-62-6q8-5 16 0M-61 1q7-5 15-1" fill="none" stroke="#C98A2E" stroke-width="2"/><path d="M50 2L58-22q3-8 9-4" fill="none" stroke="#8C6BD1" stroke-width="4.400" stroke-linecap="round"/>`
 :L('M-66 0V-84H-56V0ZM56 0V-84H66V0Z','#C98A5A')+`<rect x="-54" y="-74" width="108" height="56" rx="6" fill="#E9C08A" stroke="${o}" stroke-width="3"/>`+[[-40,-66,'#FFF9D8',-5],[-10,-68,'#FFD9DF',4],[20,-65,'#D9EEDC',-3],[-28,-44,'#DCE9F7',5],[6,-42,'#FFF9D8',-4]].map(([x,y,c,r])=>`<g transform="translate(${x+11} ${y+10})rotate(${r})"><rect x="-11" y="-9" width="22" height="19" rx="2" fill="${c}" stroke="${o}" stroke-width="1.600"/><path d="M-6-2H6M-6 3H3" stroke="#A98C86" stroke-width="1.600" stroke-linecap="round"/><circle cy="-8" r="2.600" fill="#C24D6B"/></g>`).join('')+L('M-82-80L-50-116H50L82-80Z','#8FB9D6')+`<path d="M-66-90q8 7 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/><circle cy="-121" r="9" fill="#F39AA8" stroke="${o}" stroke-width="2.600"/><path d="M-6-124q6-4 12 0M-7-119q7-4 13 0" fill="none" stroke="#C24D6B" stroke-width="1.800"/>`+L('M-44 0V-8H44V0Z','#D9A05B'))+'</svg>'
};
// 숲 벤치: 숲 빛깔에 맞춘 여섯 가지(새싹 나무빛, 벚꽃 분홍, 해변 하늘빛, 눈 얹힌 나무, 단풍 밤빛, 라벤더 보라)
const WBC=[['#D9A05B','#E8B968','#7A5136'],['#F2B8C0','#F7CBD2','#9A5A66'],['#BFE3EA','#E4F4F6','#5E8FA0'],['#CFA06A','#DDB37C','#7A5136'],['#C97B4A','#DB9257','#6E3F28'],['#B9A3D6','#CDBBE6','#5F4A7E']],
benchS=k=>{const[a,b,o]=WBC[k];return`<svg viewBox="-44 -40 88 48">${sha(38,6)}<path d="M-28 0v-16M28 0v-16" stroke="${o}" stroke-width="6" stroke-linecap="round"/><rect x="-38" y="-20" width="76" height="10" rx="5" fill="${a}" stroke="${o}" stroke-width="2.600"/><rect x="-38" y="-36" width="76" height="11" rx="5" fill="${b}" stroke="${o}" stroke-width="2.600"/>${k==3?'<path d="M-36-33q2-7 12-6t14-1t14 1t12-1q8 0 8 7q-10-3-18-1t-16-1t-14 1t-12 1Z" fill="#ffffff" stroke="#B9CBD8" stroke-width="1.600"/>':''}</svg>`};
function wbDraw(f,I,img,see,m,near){
 const k=(f-1)%6;
 for(const b of wbAt(f))if(see(b.x,b.y,60,60,20))I.push([b.y,()=>img(art('bench'+k,()=>benchS(k),88,48),b.x,b.y,-44,-40,88,48)]);
 if(!m.walk&&!seatAt(m.x,m.y))for(const s of wbSeats(f)){const d=Math.hypot(m.x-s.x,m.y-s.y);if(d<54&&(!near||d<near[0]))near=[d,f,'b',{id:'b'+s.i,i:s.i}]}
 return near
}
const BENCH=`<svg viewBox="-44 -40 88 48">${sha(38,6)}<path d="M-28 0v-16M28 0v-16" stroke="#7A5136" stroke-width="6" stroke-linecap="round"/><rect x="-38" y="-20" width="76" height="10" rx="5" fill="#D9A05B" stroke="#7A5136" stroke-width="2.600"/><rect x="-38" y="-36" width="76" height="11" rx="5" fill="#E8B968" stroke="#7A5136" stroke-width="2.600"/></svg>`,
PLAMP=`<svg viewBox="-20 -86 40 94">${sha(13,4)}<path d="M0 0V-58" stroke="#7A5136" stroke-width="5" stroke-linecap="round"/><circle cy="-68" r="13" fill="#FFF0B8" stroke="#7A5136" stroke-width="2.800"/><path d="M-9-80Q0-88 9-80" fill="#C24D6B" stroke="#7A5136" stroke-width="2.400"/></svg>`;
function pkGround(x,x0,y0,x1,y1){
 const X=CW,W=CW;
 if(x1<X||x0>X+W)return;
 x.save();
 x.fillStyle='#CFE2AE';
 x.fill(hwMap().pk.gd);
 x.save();
 x.beginPath();
 x.rect(X,-PKH,W,PKH);
 x.clip();
 x.translate(X,-CH);
 x.strokeStyle='#BBD293';
 x.lineWidth=3.2;
 x.stroke(grassP);
 x.restore();
 // 큰 마당과 길도 숲길과 같은 손맛으로
 const P=hwMap().pk;
 x.lineCap=x.lineJoin='round';
 x.fillStyle='#E3B7A4';
 x.fill(P.rim);
 x.fillStyle=x.strokeStyle=HW.ink;
 x.lineWidth=2.9;
 x.stroke(P.ic);
 x.fill(P.ir);
 x.fillStyle='#F9DCC9';
 x.fill(P.inn);
 x.fillStyle=x.strokeStyle='#F3C3B4';
 x.lineWidth=3.8;
 x.stroke(P.rc);
 x.fill(P.rr);
 x.fill(P.stp);
 x.fillStyle='#B9D28F';
 x.fill(P.g);
 x.restore()
}
function pkDraw(x,{I,lab,glow,img,see,m,t}){
 const nt=dayTone().l>.25;
 if(see(TX+158,-34,90,80,20))I.push([-34,()=>boardD(x,'Tree Park',TX+158,-34)]);
 for(const[k,X,Y,c]of PKD){
  if(!see(X,Y,60,110,12))continue;
  I.push([
   Y,
   ()=>{
    if(k=='fl'){
     hwFl(x,X,Y,c)
    }else if(k=='tree')img(art('t'+c+'falsefalse'+(X|0)%3,()=>treeS(c,false,0,(X|0)%3),68,106),X,Y,-34,-96,68,106,1.15);
    else if(k=='mush')img(art('m'+c+'false',()=>mushS(c),36,36),X,Y,-18,-30,36,36);
    else if(k=='bench')img(art('bench',()=>BENCH,88,48),X,Y,-44,-40,88,48);
    else img(art('plamp',()=>PLAMP,40,94),X,Y,-20,-86,40,94)
   }
  ]);
  if(k=='lamp'&&nt)glow.push([X,Y-68])
 }
 // 바람에 날리는 털실 꽃잎
 if(!calm.matches&&see(TX,TY,230,420,60)){
  const l=TR.v?.s||[];
  I.push([
   TY+400,
   ()=>{
    for(let i=0;i<14;i++){
     const q=(t*.055+i*.618)%1,X=TX+Math.sin(i*2.400)*175+Math.sin(t*.8+i*1.700)*20+q*34,Y=TY-300+(i%5)*26+q*330;
     x.save();
     x.globalAlpha=Math.min(1,q*8,(1-q)*5)*.95;
     x.translate(X,Y);
     x.rotate(t*.7+i);
     x.fillStyle=i%3&&l.length?mix(l[i%l.length][0],'#ffffff',.3):PALE[i%4];
     x.strokeStyle='#C98F9688';
     x.lineWidth=1.200;
     x.beginPath();
     x.ellipse(0,0,5.400,3.800,0,0,7);
     x.fill();
     x.stroke();
     x.beginPath();
     x.moveTo(-3,0);
     x.quadraticCurveTo(0,-2.400,3,0);
     x.stroke();
     x.restore()
    }
   }
  ])
 }
 for(const b of PKB)if(see(b.x,b.y,96,160,20)){
  I.push([b.y,()=>img(art('pkb'+b.k,()=>pkbSvg(b.k),180,168),b.x,b.y,-90,-152,180,168)]);
  lab.push([b.n,b.x,b.y+25,15,'#F4DDB4']);
  if(nt)glow.push([b.x,b.y-34])
 }
 let bn=null;
 for(const b of PKB){const d=Math.hypot(m.x-b.x,m.y-b.y-26);if(d<74)bn=[d,-1,b.k,{id:'pk'+b.k}]}
 if(!bn&&!m.walk&&!seatAt(m.x,m.y))for(const s of BSEAT){const d=Math.hypot(m.x-s.x,m.y-s.y);if(d<54&&(!bn||d<bn[0]))bn=[d,-1,'b',{id:'b'+s.i,i:s.i}]}
 if(!see(TX,TY,230,420,40))return bn;
 trGet();
 const v=TR.v,k=trKey(v),hid=T.camp==null&&Math.abs(m.x-TX)<150&&m.y<TY&&m.y>TY-330;
 I.push([
  TY,
  ()=>{
   const a=art(k,()=>treeD(v),224*TZ,258*TZ)||tArt.get(trOld)?.c;
   if(!a)return;
   if(tArt.get(k)?.c)trOld=k;
   x.globalAlpha=hid?.45:1;
   x.drawImage(a,TX-112*TZ,TY-242*TZ,224*TZ,258*TZ);
   x.globalAlpha=1
  }
 ]);
 lab.push(['Coco Tree',TX,TY+27,15,'#F4DDB4']);
 if(v)lab.push([trSay(v),TX,TY-342,14.5]);
 if(v?.d)for(const[a,b]of[[-96,-240],[96,-240],[0,-330],[0,-190]])glow.push([TX+a,TY+b]);
 const q=Math.hypot((m.x-TX)/1.5,m.y-TY-20);
 return bn?bn:q<78?[q,-1,'t',{id:'t',n:'Tree'}]:null
}
const trBar=v=>`<div class="trb" role="progressbar" aria-label="Tree outfit" aria-valuemin="0" aria-valuemax="${v.g}" aria-valuenow="${Math.min(v.g,v.r)}"><i style="width:${Math.min(100,v.r/v.g*100)}%"></i></div>`;
async function treeSheet(){
 if(!TR.v)sheet('<h2>Coco Tree</h2><p class="muted">On the way to the tree</p>');
 const v=await trGet(1);
 if(!v){if($('#sheet').open)close();return toast('Couldn\'t load the tree. Please check your internet')}
 const me=v.me;
 smk('tr',treeSheet),sheet(`<h2>Coco Tree</h2><p class="muted" style="margin-top:-8px">Strand by strand, the yarn we all knit joins into one outfit.</p><div class="trp"><div>${treeD(v)}${trMy==null?"":`<em style="top:${((trMy+242)/258*100).toFixed(1)}%">My yarn</em>`}</div></div>${trBar(v)}<p class="trn"><b>${trNm(v)}${v.d?' is done!':''}</b><span>${Math.min(v.r,v.g)} / ${v.g} row${(v.g)==1?'':'s'}</span></p>
 <p class="trm">${me?me.r?`You added <b>${me.r} row${(me.r)==1?'':'s'}</b>.${v.d?' A new outfit starts soon.':''}`:'You don\'t have a stripe yet. Count just one row in Knit and it\'ll appear.':'Build a home and the rows you knit will join the tree too.'}</p><button class="btn main wd" data-a="${me?'trPick':'twJoin'}">${me?'Hang my project':'Move into Knitwood'}</button>
 <div class="sec">${v.hc?`${v.hc} project${(v.hc)==1?'':'s'} on the tree`:'Projects on the tree'}</div><div class="trg">${v.hg.map((w,i)=>`<button data-a="trOne" data-id="${i}">${workSvg(w.k,w.c)}<b>${esc(w.n)}</b><small>${esc(w.hn)}'s</small></button>`).join('')}${v.hg.length<9?`<button data-a="trCo">${workSvg(COW.k,COW.c)}<b>${COW.n}</b><small>Hung by Coco</small></button>`:''}</div>
 ${v.by.length?`<div class="sec">Knitted together by ${v.cnt}</div><div class="trw">${v.by.map(h=>`<button data-a="twIn" data-id="${h.id}">${esc(h.n)} <b>${h.r} row${(h.r)==1?'':'s'}</b></button>`).join('')}</div>`:''}`)
}
function trCo(){
 const on=TR.v?.me;
 sheet(`<button type="button" class="lkb" data-a="trS">Back to the Coco Tree</button><div class="wks"><svg viewBox="-60 -60 120 120">${workArt(COW.k,COW.c,0,COW.m,COW.fz)}${workFace(COW.k,true)}</svg></div><h2>${COW.n}</h2><p class="muted">Coco hung the first one. The spots beside it are waiting for finished projects.</p><button class="btn main wd" data-a="${on?'trPick':'twJoin'}">${on?'Hang my project':'Move into Knitwood'}</button>`)
}
function treeOne(i){
 const w=TR.v?.hg[i];
 if(!w)return;
 sheet(`<button type="button" class="lkb" data-a="trS">Back to the Coco Tree</button><div class="wks${w.ph?' two2':''}"><svg viewBox="-60 -60 120 120">${workArt(w.k,w.c,0,w.m,w.fz)}${workFace(w.k,true)}</svg>${w.ph?`<img alt="Photo of ${esc(w.n)}" src="${API}photo?id=${w.id}&i=${w.i}&v=${w.ph}">`:''}</div><h2>${esc(w.n)}</h2><p class="muted">${esc(w.hn)}'s ${WORKS[w.k][0]}, ${w.r}${(w.r)==1&&unT(w.u)!='cm'?' row':unT(w.u)}${w.y?', '+esc(w.y):''}</p><button class="btn main wd" data-a="twIn" data-id="${w.id}">Visit ${w.id==S.town?.id?'My home':esc(w.hn)+'\'s'}</button>`);
 const m=$('.wks img');
 if(m)m.onerror=()=>m.remove()
}
function trPick(){
 const on=new Set(TR.v?.me?.tr||[]),l=S.projects.filter(p=>p.status=='done').reverse();
 sheet(`<button type="button" class="lkb" data-a="trS">Back to the Coco Tree</button><h2>Projects for the tree</h2><p class="muted" style="margin-top:-8px">You can hang up to three finished projects. Anyone can see them, and you can take them down anytime.</p>${l.length?l.map(p=>`<div class="twr">${workSvg(kindOf(p),pcol(p))}<span><b>${esc(p.name||WORKS[kindOf(p)][0])}</b><small>${Math.round(p.rows)}${(Math.round(p.rows))==1&&U(p)!='cm'?' row':U(p)}</small></span><button class="btn ${on.has(p.id)?'on':''}" aria-pressed="${on.has(p.id)}" data-a="trHang" data-id="${p.id}">${on.has(p.id)?'Take down':'Hang'}</button></div>`).join(''):'<p class="muted">No finished projects yet. Mark a project as Done and it\'ll show up here.</p>'}`)
}
Object.assign(WA,{
 trS:treeSheet,
 trOne:i=>treeOne(+i),
 trCo,
 async trPick(){if(!TR.v)await trGet(1);trPick()},
 async trHang(id,e,el){
  if(!S.town)return joinSheet();
  const p=P(id);
  if(!p)return;
  if(!TR.v){await trGet(1);if(TR.v?.me?.tr.includes(id)&&!el.closest('.twr')){toast('It\'s already hung up');return openP(id)}}
  const off=TR.v?.me?.tr.includes(id),from=!!el.closest('.twr');
  el.disabled=true;
  try{
   TR.v=await api('tree',off?{op:'off',i:id}:{op:'on',w:workOut(p)});
   TR.at=Date.now();
   hap(off?6:'win');
   toast(off?'Taken down from the Coco Tree':'Now it\'s dangling from the Coco Tree');
   from?trPick():openP(id)
  }catch(x){el.disabled=false;x.message=='three'?toast('You can hang up to three. Please take one down first'):oops(x)}
 },
 trGo(){walkTo(TX,TY+112)}
});
const trBtn=p=>p.status=='done'&&S.town?`<button class="btn wd trh" data-a="trHang" data-id="${p.id}">${TR.v?.me?.tr.includes(p.id)?'Take down from Coco Tree':'Hang on Coco Tree'}</button>`:'';
