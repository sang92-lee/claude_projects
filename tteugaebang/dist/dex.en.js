/* ---------- 줍기와 도감: 다 모으면 집이 바뀐다 ---------- */
const jo=(w,a,b)=>w+((w.charCodeAt(w.length-1)-44032)%28?a:b);
const so2=(d,f,s,w=2)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
// 묶음: 집 이름, 어디서 줍는지, 다섯 가지 [이름, 그림]. 다섯째는 뜨다가 나온다
const DEX=[
 {
  n:'Acorn house',
  h:'On forest paths, by day and around sunset',
  l:[
   [
    'Acorn',
    so2('M-9-14Q-9 0 0 3Q9 0 9-14Z','#C98A4B','#7A4A28')+so2('M-11-13Q-10-22 0-22T11-13Q0-9-11-13Z','#8A5A34','#5E3A20')+so2('M0-22v-4','none','#5E3A20',3)
   ],
   [
    'Pine cone',
    so2('M0 3Q-12-3-10-14Q-8-24 0-25Q8-24 10-14Q12-3 0 3Z','#A8714B','#5E3A20')+so2('M-9-8q4 4 9 0q5 4 9 0M-9-15q4 4 9 0q5 4 9 0M-5-21q2 3 5 0q3 3 5 0','none','#5E3A20',1.8)
   ],
   ['Maple leaf',so2('M0 3V-6M0-6L-12-5L-9-11L-13-17L-6-17L-4-24L0-19L4-24L6-17L13-17L9-11L12-5Z','#E8774A','#9C3F22')],
   [
    'Chestnut',
    so2('M-12-6Q-12-17 0-23Q12-17 12-6Q10 3 0 3T-12-6Z','#9A5A34','#5B2F18')+so2('M-10-3Q0-8 10-3Q8 3 0 3T-10-3Z','#E3C39A','#5B2F18',1.6)
   ],
   ['Feather',so2('M-8 3Q-14-14 6-26Q14-10-4-2Z','#F6EBDD','#8A6A5A')+so2('M-10 4Q-4-10 5-23','none','#8A6A5A',1.6)]
  ]
 },
 {
  n:'Conch house',
  h:'On the sand at the beach',
  l:[
   ['Seashell',so2('M0 3Q-16-8-12-18Q-6-25 0-25T12-18Q16-8 0 3Z','#F7B9B0','#B5665E')+so2('M0 2L-7-21M0 2V-24M0 2L7-21','none','#B5665E',1.6)],
   [
    'Conch',
    so2('M-12-4Q-13-15-3-17L2-26L6-17Q14-13 11-4Q6 4-2 2T-12-4Z','#F4D3A2','#A36E3A')+so2('M-3-17Q4-13 11-12M-10-10Q0-6 11-6','none','#A36E3A',1.6)
   ],
   [
    'Starfish',
    so2('M0-25L4-15L14-15L7-8L10 3L0-3L-10 3L-7-8L-14-15L-4-15Z','#F09455','#A5531F')+'<circle cx="-3" cy="-11" r="1.300" fill="#5B2F18"/><circle cx="3" cy="-11" r="1.300" fill="#5B2F18"/>'
   ],
   ['Pebble',so2('M-13-2Q-14-13-3-15Q12-16 13-5Q13 3 0 3T-13-2Z','#B9C4CC','#66737D')+so2('M-6-9q5-3 10-1','none','#ffffff',2)],
   ['Sea glass',so2('M-10-1L-8-15L2-22L11-13L8 1Z','#9FDCCB','#4B9A87')+so2('M-4-12l5-4','none','#ffffff',2.4)]
  ]
 },
 {
  n:'Mushroom house',
  h:'In the grass, at dawn and in the morning',
  l:[
   [
    'Red mushroom',
    so2('M-5-10Q-6 3 0 3T5-10Z','#FFF3E2','#8A5F5A')+so2('M-14-9Q-12-24 0-24T14-9Q0-5-14-9Z','#E4605A','#8E2F35')+'<circle cx="-5" cy="-15" r="2.400" fill="#fff"/><circle cx="4" cy="-18" r="2.200" fill="#fff"/><circle cx="8" cy="-12" r="1.800" fill="#fff"/>'
   ],
   [
    'Clover',
    so2('M1-10Q4-2 2 3','none','#4E7F45',2.6)+[0,90,180,270].map(q=>`<path transform="translate(0 -13) rotate(${q+45})" d="M0 0Q-8-5-5-10Q-2-13 0-9Q2-13 5-10Q8-5 0 0Z" fill="#7DB868" stroke="#4E7F45" stroke-width="1.800"/>`).join('')
   ],
   [
    'Wild berry',
    so2('M-10-14Q-9 2 0 3Q9 2 10-14Q0-19-10-14Z','#D9465F','#8A2238')+so2('M-8-15L0-24L8-15Q0-12-8-15Z','#7DB868','#4E7F45',1.8)+'<circle cx="-4" cy="-8" r="1.200" fill="#FFD9A0"/><circle cx="3" cy="-9" r="1.200" fill="#FFD9A0"/><circle cx="0" cy="-3" r="1.200" fill="#FFD9A0"/>'
   ],
   ['Dewdrop',so2('M0-25Q11-9 9-4Q7 3 0 3T-9-4Q-11-9 0-25Z','#A9DCF0','#4F90AE')+so2('M-4-6q0 4 4 5','none','#ffffff',2.2)],
   [
    'Ladybug',
    so2('M-11-3Q-11-16 0-17T11-3Z','#E4605A','#5B1F2A')+so2('M0-17V-3','none','#5B1F2A',1.8)+'<circle cx="12" cy="-6" r="4.500" fill="#3A2430"/><circle cx="-5" cy="-9" r="2" fill="#3A2430"/><circle cx="4" cy="-11" r="2" fill="#3A2430"/><circle cx="-7" cy="-5" r="1.300" fill="#3A2430"/>'
   ]
  ]
 },
 {
  n:'Starry house',
  h:'Twinkling in the grass after sunset',
  l:[
   ['Star piece',so2('M0-26L4.500-16.500L14.500-15.500L7-8.500L9.500 2L0-3.500L-9.500 2L-7-8.500L-14.500-15.500L-4.500-16.500Z','#FFD96B','#B98426')],
   [
    'Evening primrose',
    so2('M0-8V3M0-1q-7-1-8-6','none','#5E8F55',2.4)+[0,90,180,270].map(q=>`<ellipse transform="translate(0 -15) rotate(${q})" cy="-6" rx="5" ry="6" fill="#FFF09A" stroke="#B9A03A" stroke-width="1.500"/>`).join('')+'<circle cy="-15" r="3" fill="#E8B23C"/>'
   ],
   [
    'Firefly jar',
    so2('M-9-17H9Q11-13 11-8V0Q11 3 7 3H-7Q-11 3-11 0V-8Q-11-13-9-17Z','#DDF0F2','#5F8790')+so2('M-8-22H8V-17H-8Z','#C98A4B','#7A4A28',1.8)+'<circle cx="-4" cy="-6" r="2.600" fill="#FFE36B"/><circle cx="4" cy="-10" r="2.200" fill="#FFE36B"/><circle cx="4" cy="-2" r="1.800" fill="#FFE36B"/>'
   ],
   ['Cloud fluff',so2('M-11 2Q-17-1-13-7Q-13-15-5-14Q0-22 7-15Q15-15 14-7Q17 1 9 2Z','#ffffff','#8F9CC0')],
   [
    'Lily of the valley',
    so2('M-6 3Q-4-20 10-22','none','#5E8F55',2.4)+[[-3,-12],[3,-17],[10,-20]].map(([x,y])=>`<path d="M${x-4} ${y+8}q0-7 4-7t4 7q-2-1.500-4 0q-2-1.500-4 0Z" fill="#fff" stroke="#7D93A8" stroke-width="1.500"/>`).join('')
   ]
  ]
 }
];
const dxS=(k,c='')=>dood(`<svg class="${c}" viewBox="-18 -30 36 36">${(k[0]=='u'?UQ[k[1]]:DEX[k[0]].l[k[1]])[1]}</svg>`,'dx'+k,{k:.95}),
dxAll=DEX.flatMap((g,i)=>g.l.map((_,j)=>''+i+j)),
dxN=i=>DEX[i].l.filter((_,j)=>S.dex?.[''+i+j]).length,
dxOk=i=>dxN(i)>4;
const HOUSE=['Hat house',...DEX.map(g=>g.n),'Yarn Castle'],CAS=4;// 드문 보물 여섯 가지 중 넷이면 성
// 집 모양: 묶음마다 하나. 색은 고른 집 색 그대로 쓴다
/* ---------- 드문 보물: 많이 뜨거나 오래 드나든 사람에게만, 하나씩 한 번만 나타난다 ----------
   잇달아 온 날이 아니라 그냥 온 날을 다 더한다(쉬었다 와도 줄지 않게). 주울 때까지 내 숲 길가에서 기다린다 */
const UQ=[
 [
  'Lucky Clover',
  so2('M0 2Q3-6 0-14','none','#4E8A4B',2.6)+[[-5,-19],[5,-19],[-5,-10],[5,-10]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${[-45,45,-135,135][i]})">${so2('M0 5Q-8-1-5-5Q-2-8 0-4Q2-8 5-5Q8-1 0 5Z','#8FCB83','#4E8A4B',1.8)}</g>`).join(''),
  'd',
  7
 ],
 [
  'Golden Acorn',
  so2('M-9-14Q-9 0 0 3Q9 0 9-14Z','#FFD96B','#B07A22')+so2('M-11-13Q-10-22 0-22T11-13Q0-9-11-13Z','#E9A93A','#9A6516')+so2('M0-22v-5','none','#9A6516',2.6)+'<path d="M-4-9q0 5 3 8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>',
  'r',
  300
 ],
 [
  'Moon Mushroom',
  so2('M-4-10Q-5 1-6 3H6Q5 1 4-10Z','#F4F0FF','#7C78B8')+so2('M-14-10Q-13-25 0-25T14-10Q0-6-14-10Z','#A9B8F2','#6A6FB5')+'<circle cx="-5" cy="-16" r="2.4" fill="#FFF6C9"/><circle cx="4" cy="-19" r="2" fill="#FFF6C9"/><circle cx="7" cy="-13" r="1.700" fill="#FFF6C9"/>',
  'd',
  30
 ],
 [
  'Rainbow Yarn',
  so2('M9-2Q16 4 13-6','none','#D98BB0',2.2)+so2('M0-23A12 12 0 1 1 0 1A12 12 0 1 1 0-23Z','#F7B9C6','#8A5F8F')+'<g fill="none" stroke-width="2.600" stroke-linecap="round"><path d="M-9-17Q0-23 9-16" stroke="#F6D480"/><path d="M-11-12Q0-19 11-11" stroke="#A8D8A0"/><path d="M-10.500-7Q0-14 10-6" stroke="#9CC9EE"/><path d="M-7-2Q0-8 6-2" stroke="#C3ADE8"/></g>',
  'r',
  1000
 ],
 [
  'Shooting Star',
  so2('M-15-27Q-6-22 2-13L-4-7Q-10-17-15-27Z','#CFE0FF','#8FA6D8',1.6)+so2('M4-17L7-10.500L14-10L8.500-5.500L10.500 1.500L4-2.500L-2.500 1.500L-.500-5.500L-6-10L1-10.500Z','#FFE27A','#B9832B'),
  'd',
  100
 ],
 [
  'Coco\'s Star Yarn',
  so2('M0-23A12 12 0 1 1 0 1A12 12 0 1 1 0-23Z','#F6C95C','#A8712A')+'<g fill="none" stroke="#FFF0B8" stroke-width="2.200" stroke-linecap="round"><path d="M-9-16Q0-22 9-15"/><path d="M-10-5Q0-1 10-6"/></g><circle cx="-4" cy="-11" r="1.700" fill="#3A2430"/><circle cx="4" cy="-11" r="1.700" fill="#3A2430"/><path d="M-2-8q2 2 4 0" fill="none" stroke="#3A2430" stroke-width="1.500" stroke-linecap="round"/>'+so2('M0-31L1.800-27.200L6-26.700L2.900-23.900L3.700-19.800L0-21.900L-3.700-19.800L-2.900-23.900L-6-26.700L-1.800-27.200Z','#FFF3B0','#B9832B',1.4),
  'r',
  3000
 ],
 [
  'Golden stitch marker',
  so2('M5-21A11 11 0 1 0 11-9','none','#A8712A',6.4)+so2('M5-21A11 11 0 1 0 11-9','none','#FFD96B',3.4)+'<circle cx="11" cy="-9" r="3.400" fill="#FFD96B" stroke="#A8712A" stroke-width="1.600"/><circle cx="5" cy="-21" r="2.400" fill="#FFD96B" stroke="#A8712A" stroke-width="1.600"/>'+so2('M0-17L1.900-12.600L6.500-12.300L3-9.300L4.100-4.800L0-7.200L-4.100-4.800L-3-9.300L-6.500-12.300L-1.900-12.600Z','#FFF3B0','#B9832B',1.4),
  'q',
  6
 ]
];
const uqRows=()=>okN(),
uqDays=()=>S.vis?.n||0,
uqV=u=>u[2]=='r'?uqRows():u[2]=='q'?Object.keys(S.qz||{}).length+Object.keys(S.qp||{}).length:uqDays();
const uqNow=()=>UQ.flatMap((u,i)=>!S.dex?.['u'+i]&&uqV(u)>=u[3]?['u'+i]:[]);
let uqM=[0,[]];
const uqL=()=>{const n=Date.now();if(n-uqM[0]>1500)uqM=[n,uqNow()];return uqM[1]};
// 새로 나타나면 한 번만 알려준다
function uqTell(w=900){
 const l=uqNow().filter(k=>!(S.uqt||[]).includes(k));
 if(!l.length)return;
 (S.uqt||=[]).push(...l);
 S.dxn=1;
 save();
 uqM=[0,[]];
 dxDot();
 setTimeout(()=>toast(S.town?'A rare treasure has appeared by the path in your forest!':'A rare treasure has appeared by a path in Knitwood!'),w)
}
// 온 날은 하루에 한 번만 센다. 처음에는 뜬 날 수에서 시작한다
function uqVisit(){
 if(typeof S=='undefined')return;
 const d=dk();
 if(!S.vis)S.vis={d:'',n:Object.keys(S.days||{}).filter(k=>k!=d&&(S.days[k]?.rows||S.days[k]?.cm)).length};
 if(S.vis.d!=d){S.vis.d=d;S.vis.n++;save()}uqTell(2500)
}
const uqAt=(k,f)=>{const c=cell(f),y=[330,760,250,880,690,960,560][k[1]];return{x:c.x+vx(y)+(k[1]%2?30:-30),y:c.y+y}};
function uqDraw(x,f,I,img,m,t,glow){
 if(f!=(S.town?.f||1))return;
 for(const k of uqL()){
  const q=uqAt(k,f);
  if(T.camp==null&&Math.hypot(m.x-q.x,m.y-q.y)<36){
   (S.dex||={})[k]=1;
   S.dxn=1;
   save();
   uqM=[0,[]];
   T.pop={x:q.x,y:q.y,k,t:performance.now()};
   hap('win');
   toast(uqN()==CAS?`You found: ${UQ[k[1]][0]}! Now you can build the Yarn Castle!`:`You found a rare treasure: ${jo(UQ[k[1]][0],'','')}!`);
   dxDot();
   setTimeout(()=>{if(tab=='town'&&!$('#sheet').open)dexSheet(k)},1700);
   continue
  }
  glow.push([q.x,q.y-14]);
  I.push([
   q.y,
   ()=>{
    const b=t?Math.sin(t*2)*3:0;
    x.save();
    x.translate(q.x,q.y-15);
    const G=x.createRadialGradient(0,0,4,0,0,46);
    G.addColorStop(0,'#FFF3B8ee');
    G.addColorStop(.5,'#FFE89A77');
    G.addColorStop(1,'#FFE89A00');
    x.fillStyle=G;
    x.fillRect(-46,-46,92,92);
    x.rotate(t*.35);
    x.fillStyle='#FFFBE388';
    for(let i=0;i<8;i++){x.rotate(Math.PI/4);x.beginPath();x.moveTo(-3,-18);x.lineTo(0,-40);x.lineTo(3,-18);x.fill()}
    x.restore();
    x.fillStyle='#4d3a4a33';
    x.beginPath();
    x.ellipse(q.x,q.y+3,14,4.500,0,0,7);
    x.fill();
    img(art('dx'+k,()=>dxS(k),36,36),q.x,q.y-4+b,-18,-30,36,36,1.35)
   }
  ])
 }
}
const uqN=()=>UQ.filter((_,i)=>S.dex?.['u'+i]).length,
uqSec=()=>{
 const n=uqN(),ok=n>=CAS,on=S.ho==5,ur=uqRows(),ud=uqDays();
 return`<section class="dxg dxu${ok?' ok':''}"><div class="dxh">${hutS(S.roof||ROOF[0],1,5).replace('<svg','<svg aria-hidden="true"')}<span><b>Rare treasures</b><small>${ok?'You can build the Yarn Castle!':'Collect four to build the Yarn Castle'}</small></span><em>${n}/${UQ.length}</em></div><div class="dxl">${UQ.map((u,i)=>{const k='u'+i,h=S.dex?.[k],v=uqV(u),on=!h&&v>=u[3];return`<div class="${h?'':'no'}" data-k="${k}">${dxS(k)}<small>${h?u[0]:on?'By the path!':u[2]=='r'?`Knit ${u[3]} row${(u[3])==1?'':'s'}`:u[2]=='q'?`Get ${u[3]} quiz answers right`:`Visit ${u[3]} day${(u[3])==1?'':'s'}`}</small>${h||on?'':`<u role="progressbar" aria-valuemin="0" aria-valuemax="${u[3]}" aria-valuenow="${Math.min(v,u[3])}" aria-label="${u[2]=='r'?`${v} row${(v)==1?'':'s'} so far`:u[2]=='q'?`${v} so far`:`${v} day${(v)==1?'':'s'} so far`}"><s style="width:${Math.min(100,v/u[3]*100)}%"></s></u>`}</div>`}).join('')}</div><p class="muted">So far: ${ur} row${(ur)==1?'':'s'} knitted, ${ud} day${(ud)==1?'':'s'} visited. Breaks never lower it.</p>${S.ok.x>=1?`<details class="okd"><summary>Fewer rows than you logged</summary><p>Your project log keeps everything you wrote. Treasures, room furniture and the tree only count rows that fit the time that has passed.</p><p>Tap Start knitting and every row you knit in that time counts. If you add rows later without it, up to 60 rows a day count. In all, up to 200 rows a day count.</p></details>`:''}${ok?`<button class="btn wd ${on?'on':'main'}" data-a="dxHo" data-id="${on?0:5}">${on?'Go back to hat house':'Change to this house'}</button>`:''}</section>`
};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(uqVisit,1500)});
// 인터넷이 느리면 app.js가 2.6초보다 늦게 온다. 조각이 다 온 뒤부터 잰다
document.addEventListener('DOMContentLoaded',()=>setTimeout(uqVisit,2600));
/* 어디에 떨어져 있나: 날짜, 숲, 때로 정해진다. 주운 것은 그날 다시 나오지 않는다 */
const dxBand=()=>{const n=dayTone().n;return n=='밤'||n=='땅거미'?3:n=='새벽'||n=='아침'?2:0};
const dxMemo=new Map();
function dxSpots(f){
 const k0=dk(),b=(f-1)%6==2?1:dxBand(),K=k0+f+'.'+b;
 if(dxMemo.has(K))return dxMemo.get(K);
 const R=rnd([...K].reduce((a,c)=>(a*31+c.charCodeAt(0))%1e9,7)),c=cell(f),l=[];
 for(let i=0,t=0;i<2&&t<80;t++){
  const x=50+R()*(CW-100),y=60+R()*(CH-120),k=R();
  if(lotsOf(f).some(([a,q])=>Math.abs(x-a)<104&&y>q-155&&y<q+128)||Math.hypot((x-645)/1.65,y-395)<150||WBP.some(([a,b])=>Math.abs(x-a)<70&&Math.abs(y-b+8)<56)||b==1&&x>SEAX-46||l.some(q=>Math.hypot(q.x-c.x-x,q.y-c.y-y)<220))continue;
  l.push({x:c.x+x,y:c.y+y,k:''+b+(k<.32?0:k<.6?1:k<.82?2:3),id:f+'.'+b+'.'+i});
  i++
 }
 if(dxMemo.size>40)dxMemo.clear();
 dxMemo.set(K,l);
 return l
}
const dxDay=()=>S.pk?.d==dk()?S.pk:S.pk={d:dk(),l:[],k:0};
function dxGet(k){
 const nw=!S.dex?.[k];
 (S.dex||={})[k]=(S.dex[k]||0)+1;
 const i=+k[0],full=nw&&dxOk(i);
 if(full)S.dxn=1;
 save();
 return{nw,full,n:DEX[i].l[k[1]][0],i}
}
function dxDraw(x,f,I,img,m,t){
 const g=dxDay();
 for(const q of dxSpots(f)){
  if(g.l.includes(q.id)||q.x<T.cx-30||q.x>T.cx+T.vw+30||q.y<T.cy-20||q.y>T.cy+T.vh+40)continue;
  if(T.camp==null&&Math.hypot(m.x-q.x,m.y-q.y)<34){
   g.l.push(q.id);
   const r=dxGet(q.k);
   T.pop={x:q.x,y:q.y,k:q.k,t:performance.now()};
   r.nw||fx('pick');hap(r.nw?'win':12);
   toast(r.full?`Picked up: ${jo(r.n,'','')}. You can now build: ${jo(DEX[r.i].n,'','')}!`:r.nw?`New find: ${r.n}! Added to your collection (${dxN(r.i)}/5)`:`Picked up another: ${jo(r.n,'','')}`);
   dxDot();
   if(r.full)setTimeout(()=>{if(tab=='town'&&!$('#sheet').open)dexSheet(q.k)},1700);
   continue
  }
  I.push([
   q.y,
   ()=>{
    const b=t?Math.sin(t*2.2+q.x)*1.5:0,s=t?Math.max(0,Math.sin(t*1.7+q.y)):.5;
    x.fillStyle='#4d3a4a2e';
    x.beginPath();
    x.ellipse(q.x,q.y+2,11,3.600,0,0,7);
    x.fill();
    img(art('dx'+q.k,()=>dxS(q.k),36,36),q.x,q.y+b,-18,-30,36,36,.9);
    x.save();
    x.globalAlpha=s;
    x.fillStyle='#fff';
    x.translate(q.x+13,q.y-24+b);
    x.beginPath();
    for(let i=0;i<8;i++){const r=i%2?1.500:5.500,a=i*Math.PI/4;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}
    x.fill();
    x.restore()
   }
  ])
 }
}
function dxPop(x,img){
 const p=T.pop;
 if(!p)return;
 const q=(performance.now()-p.t)/900;
 if(q>1)return T.pop=null;
 x.globalAlpha=q>.7?(1-q)/.3:1;
 img(art('dx'+p.k,()=>dxS(p.k),36,36),p.x,p.y-20-46*Math.sin(Math.min(1,q*1.4)*Math.PI/2),-18,-30,36,36,1.25);
 x.globalAlpha=1
}
// 뜨다 보면 나온다: 하루 10단, 30단, 60단째에 하나씩. 아직 없는 다섯째부터
function dxKnit(){
 const g=dxDay(),r=okT(),n=r>=60?3:r>=30?2:r>=10?1:0;
 uqTell();
 if(g.k>=n)return;
 g.k++;
 const no=dxAll.filter(k=>!S.dex?.[k]),
 five=no.filter(k=>k[1]=='4'),
 L=five.length?five:no.length?no:dxAll,
 q=dxGet(L[Math.random()*L.length|0]);
 setTimeout(()=>toast(q.full?`Found in your yarn basket: ${q.n}! You can now build: ${jo(DEX[q.i].n,'','')}`:`After ${Math.round(r)} row${(Math.round(r))==1?'':'s'}, this turned up in your yarn basket: ${jo(q.n,'','')}`),700)
}
const dxDot=()=>$('.dxb .dot')?.toggleAttribute('hidden',!S.dxn);
/* 도감 단추 그림: 숲에서 주운 것을 붙여 두는 채집 수첩(도토리 붙은 초록 공책). 코코 단추와 같은 크레용 */
const dxIM=[];
function dxIc(){
 return dxIM[0]||=(()=>{
  const r=rnd(78),F=(p,c,e=.15)=>`<path d="${crD(crA(p,r,e,1.3),1)}" fill="${c}" stroke="none"/>`,I=(p,z,w,c=CRI,a=.12)=>crInk(p,z,w*.74,c,r,a,1.1),
  // 도토리: 알, 깍지, 꼭지
  ac=(x,y,s)=>{const N=[[x-4*s,y-1*s],[x-3.6*s,y+3.5*s],[x,y+6.6*s],[x+3.6*s,y+3.5*s],[x+4*s,y-1*s],[x,y-2*s]],C=[[x-5*s,y-1*s],[x-4.2*s,y-4.4*s],[x,y-5.8*s],[x+4.2*s,y-4.4*s],[x+5*s,y-1*s],[x,y-.2*s]];return F(N,'#EDBE62')+I(N,true,1.5)+I([[x,y-5.4*s],[x+.6*s,y-7.6*s],[x+2*s,y-8.6*s]],false,1.7)+F(C,'#A9744F')+I(C,true,1.5)};
  const C=[[-9.5,-11.5],[-9.5,-11.5],[8.5,-12.5],[10,-11],[10.5,11],[9,12.5],[-9,12.5],[-9,12.5]],S=[[-9.5,-11.5],[-9.5,-11.5],[-5.2,-11.8],[-5.2,-11.8],[-4.8,12.5],[-4.8,12.5],[-9,12.5],[-9,12.5]],L=[[-2,-7.5],[-2,-7.5],[7,-8],[7,-8],[7.4,-2.6],[7.4,-2.6],[-1.8,-2.2],[-1.8,-2.2]];
  const o=`<g transform="rotate(-7)">`+F([[-7.5,-9.5],[11.5,-10.5],[12.5,13.5],[-7,14]],'#FFF6E2')+I([[10.5,13.6],[-7,14]],false,1.3)+I([[12.3,-9],[12.5,13.4],[10.5,13.6]],false,1.3)+F(C,'#8FC273')+crHat(crA(C,r,.1,1.3),'#B9DDA0',r,.6,7)+F(S,'#5E9A58')+I(C,true,1.7)+I([[-5.2,-11.6],[-4.8,12.3]],false,1.2)+F(L,'#FFF6E2')+I(L,true,1.1)+I([[.5,-5],[5,-5.3]],false,1,'#B9A58E',.03)+ac(2.8,4.6,.86)+I([[6,-12.6],[6.3,-15.4]],false,3)+I([[6,-12.4],[6.3,-15.2]],false,1.5,'#D9536F',.03)+`</g>`
  return`<svg viewBox="-17 -17 34 34" aria-hidden="true"><g data-cr="1" fill="none" stroke-linecap="round" stroke-linejoin="round">${o}</g></svg>`
 })()
}
// k: 방금 주운 것. 그 칸이 가운데 오게 연다
function dexSheet(k){
 S.dxn=0;
 save();
 dxDot();
 const all=dxAll.filter(k=>S.dex?.[k]).length;
 smk('dex',dexSheet),sheet(`<h2>Found things collection</h2><p class="muted" style="margin-top:-8px">${all?`You've collected ${all} of 20. `:''}Collect all five of a set and you can change your home to that house.</p>${DEX.map((g,i)=>{const n=dxN(i),ok=n>4,on=(S.ho||0)==i+1;return`<section class="dxg${ok?' ok':''}"><div class="dxh">${hutS(S.roof||ROOF[0],1,i+1).replace('<svg','<svg aria-hidden="true"')}<span><b>${g.n}</b><small>${ok?'All collected!':g.h}</small></span><em>${n}/5</em></div><div class="dxl">${g.l.map(([t],j)=>{const c=S.dex?.[''+i+j];return`<div class="${c?'':'no'}" data-k="${i}${j}">${dxS(''+i+j)}<small>${c?t:j==4?'by knitting':'?'}</small>${c>1?`<i>${c}</i>`:''}</div>`}).join('')}</div>${ok?`<button class="btn wd ${on?'on':'main'}" data-a="dxHo" data-id="${on?0:i+1}">${on?'Go back to hat house':'Change to this house'}</button>`:''}</section>`}).join('')}${uqSec()}<p class="muted">You'll also find one in your yarn basket each time you reach 10, 30, and 60 rows in a day.</p>`);
 const e=k&&$(`#sheet [data-k="${k}"]`);
 // 아이폰은 창이 막 열릴 때 맨 위로 되돌려서, 다음 순간에 한 번 더 맞춘다
 if(e){e.classList.add('nwk');const go=()=>e.closest('.dxg').scrollIntoView({block:'center'});go();requestAnimationFrame(()=>requestAnimationFrame(go))}
}
Object.assign(WA,{
 dxS:dexSheet,
 async dxHo(i,e,el){
  if(!S.town)return joinSheet();
  el.disabled=true;
  S.ho=+i;
  save();
  while(sending)await new Promise(r=>setTimeout(r,100));
  await twSync(1);
  hap('win');
  close();
  if(tab!='town'){tab='town';render();nav()}jump(S.town.f,S.town.s);
  toast(+i?`Our home has changed: ${jo(HOUSE[+i],'','')}`:'Back to the hat house')
 }
});
