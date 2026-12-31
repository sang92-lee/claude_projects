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
TWN='새싹 벚꽃 조개 눈꽃 단풍 라벤더 귤 양떼 이끼 딸기 소라 솜눈 도토리 포도 유자 목화 토끼풀 복숭아 파도 고드름 밤톨 제비꽃 레몬 민들레 완두 앵두 모래 눈송이 호박 수국 금귤 바람 쑥 장미 물방울 서리 군밤 라일락 자몽 구름'.split(' ');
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
woodN=f=>f<0?'중앙나무공원':(n=>thk(f)==2?f%40==3?'해변':n+' 해변':thk(f)==7?n+' 언덕':n+'숲')(TWN[(f-1)%40])+(f>40?' '+(((f-1)/40|0)+1):''),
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
const GIFT=['실 한 뭉치','따뜻한 차','쿠키','단추','꽃'],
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
const cocoNo=(k,n,d)=>k=='bad'||k=='foul'?`코코가 멈췄어요. 상처 주는 말은 올릴 수 없어요${n?`. ${n}번 더 쓰면 7일 동안 쉬어야 해요`:''}`:k=='adult'?`코코가 멈췄어요. 야한 말은 올릴 수 없어요${n?`. ${n}번 더 쓰면 7일 동안 쉬어야 해요`:''}`:k=='ad'?'코코가 멈췄어요. 광고는 올릴 수 없어요':k=='link'?'코코가 멈췄어요. 링크나 연락처는 올릴 수 없어요':k=='spam'?'코코가 멈췄어요. 같은 말을 되풀이하고 있어요':k=='mute'?`거친 말을 여러 번 써서 코코가 ${d||7}일 동안 쉬게 했어요`:'';
const oops=e=>e.message=='other'?0:(hap('no'),toast)({
 name:'이미 누가 쓰는 이름이에요. 다른 이름은 어때요?',
 once:'이름은 한 번만 바꿀 수 있어요',
 net:'숲에 연결이 안 돼요. 인터넷을 확인해 주세요',
 slow:'조금 천천히요. 잠깐 뒤에 다시 해볼까요?',
 none:'이 집은 지금 비어 있어요',
 setup:'숲을 준비하고 있어요. 조금 뒤에 와 주세요',
 full:'숲이 꽉 찼어요',
 login:'다시 로그인해 주세요',
 busy:'숲이 잠깐 바빠요. 조금 뒤에 다시 해볼까요?'
}[e.message]||'잘 안 됐어요. 한 번만 다시 해볼까요?');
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
