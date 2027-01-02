try{history.scrollRestoration='manual'}catch(e){}
'use strict';
const $=(q,e=document)=>e.querySelector(q),
esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#AE3A5B';
const dk=(t=Date.now())=>{const d=new Date(t);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const hm=s=>{s=Math.floor(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?m?`${h} hr ${m} min`:`${h} hr`:`${m} min`};
const clock=s=>{s=Math.max(0,Math.floor(s));const p=n=>String(n).padStart(2,'0');return`${Math.floor(s/3600)}:${p(Math.floor(s/60)%60)}:${p(s%60)}`};
const fresh=()=>({
 v:3,
 t:0,
 doos:[],
 pals:[],
 fr:[],
 town:null,
 hang:null,
 hph:{},
 me:{kind:DOOS[0][0],color:FURS[0],cloth:CLOTHS[1],acc:''},
 room:{wall:'살구',rug:'자두',sky:'auto',plant:true,lamp:true,garland:true,crowd:13},
 opt:{brk:40,ask:30,tick:true},
 cur:null,
 projects:[],
 yarns:[],
 days:{},
 timer:null,
 backup:0,
 chat:[]
});
let S=fresh(),tab='home',calM=new Date(),view=null;
/* ---------- 저장: 누를 때마다 두 곳 + 날마다 사본 ---------- */
let dbp;
const db=()=>dbp||=new Promise((ok,no)=>{
 const r=indexedDB.open('tteugaebang',1);
 r.onupgradeneeded=()=>{r.result.createObjectStore('kv');r.result.createObjectStore('blob')};
 r.onsuccess=()=>ok(r.result);
 r.onerror=()=>no(r.error)
});
const dbdo=async(st,mode,fn)=>{
 const d=await db();
 return new Promise((ok,no)=>{const t=d.transaction(st,mode),q=fn(t.objectStore(st));t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=e=>no(t.error||e.target.error)})
};
// 아이폰 사파리의 개인정보 보호 창은 사진 뭉치(Blob)를 못 담는다. 그때는 알맹이만 담아 두고, 꺼낼 때 다시 뭉친다
const put=(st,k,v)=>dbdo(st,'readwrite',o=>o.put(v,k)).catch(async e=>{
 if(!(v instanceof Blob)||e?.name=='QuotaExceededError')throw e;
 const a=await v.arrayBuffer();
 return dbdo(st,'readwrite',o=>o.put({a,t:v.type},k))
}),
get=(st,k)=>dbdo(st,'readonly',o=>o.get(k)).then(r=>st=='blob'&&r&&!(r instanceof Blob)&&r.a?new Blob([r.a],{type:r.t}):r),
del=(st,k)=>dbdo(st,'readwrite',o=>o.delete(k)),
keys=st=>dbdo(st,'readonly',o=>o.getAllKeys());
let saveT;
function save(){
 // 같은 순간에 두 번 저장해도 값이 달라야 '바뀐 것 없음'으로 잘못 보지 않는다
 const t=Date.now(),d=(S.t||0)-t;
 S.t=d>=0&&d<1e3?S.t+1:t;
 let ok=true;
 try{localStorage.setItem('tteugaebang',JSON.stringify(S))}catch(e){ok=false}clearTimeout(saveT);
 saveT=setTimeout(flush,ok?400:0);
 if(typeof ttlSoon=='function')ttlSoon()
}
async function flush(){
 clearTimeout(saveT);
 try{
  const c=JSON.parse(JSON.stringify(S));
  await put('kv','state',c);
  await put('kv','snap:'+dk(),c);
  const o=(await keys('kv')).filter(k=>k.startsWith('snap:')).sort(),d=o.filter(k=>/^snap:[\d-]{10}$/.test(k)),x=o.filter(k=>!d.includes(k));
  const g={};
  for(const k of x)(g[k.replace(/^snap:\S+ (\d\d:\d\d:\d\d )?/,'')]||=[]).push(k);
  for(const k of[...d.slice(0,-14),...Object.values(g).flatMap(l=>l.slice(0,-6))])await del('kv',k)
 }catch(e){toast('Please check your storage space. Some of your records may not have been saved.')}
}
async function load(){
 let a=null,b=null;
 try{a=JSON.parse(localStorage.getItem('tteugaebang'))}catch(e){}try{b=await get('kv','state')}catch(e){}const n=!a?b:!b?a:a.t>=b.t?a:b;
 if(n)adopt(n)
}
// 같은 날 두 번 되돌려도 처음 기록이 덮이지 않게 시각까지 적는다
const snapAt=()=>'snap:'+dk()+' '+new Date().toTimeString().slice(0,8);
async function swapS(n){
 await put('kv',snapAt()+' Before the change',JSON.parse(JSON.stringify(S)));
 const{fk,fko,acct,town,timer:t}=S;
 adopt(n);
 if(fk)Object.assign(S,{fk,fko,acct,town});
 S.timer=t&&P(t.pid)?t:null;
 if(!S.timer)wake(0)
}
function adopt(n){
 const f=fresh();
 S={...f,...n,me:{...f.me,...n.me},room:{...f.room,...n.room},opt:{...f.opt,...n.opt}};
 if(!dDec(S.me.kind))S.me.kind=DOOS[0][0];
 S.doos=(S.doos||[]).filter(d=>dDec(d?.k));
 S.pals=(S.pals||[]).filter(d=>dDec(d?.k));
 if(!n.opt?.wxs){if(!S.opt.amb||S.opt.amb=='none'||S.opt.amb=='rain')S.opt.amb='auto';S.opt.wxs=1}
 if(!n.opt?.wx){if(S.room.sky=='clear')S.room.sky='auto';S.opt.wx=1}
 if(!(n.v>=3)){S.room.wall='살구';S.room.crowd=13;S.v=3}
 if(S.opt.sound){S.opt.mus=S.opt.sound=='box'?'box':'piano';if(S.opt.sound=='box'){}else if(S.opt.sound!='none')S.opt.amb=S.opt.sound;delete S.opt.sound}
 const o=['#F0D6A8', '#9C968F', '#B47F52', '#544C49', '#F8F1E4', '#E29A55'].indexOf(S.me.color);
 if(o>=0)S.me.color=FURS[o]
}
addEventListener('storage',e=>{if(e.key=='tteugaebang'&&e.newValue){adopt(JSON.parse(e.newValue));render()}});
const urls={};
async function url(id){if(!id)return'';if(urls[id])return urls[id];const b=await get('blob',id);return b?urls[id]=URL.createObjectURL(b):''}
async function fillImgs(root=document){paint(root);works(root);for(const i of root.querySelectorAll('img[data-b]')){const u=await url(i.dataset.b);if(u)i.src=u}}
if(navigator.standalone===true)document.documentElement.classList.add('ios');
/* ---------- 도우미 ---------- */
const P=id=>S.projects.find(p=>p.id==id),
cur=()=>P(S.cur),
Y=id=>S.yarns.find(y=>y.id==id),
wool=c=>{
 const[a,b,d]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),M=Math.max(a,b,d),m=Math.min(a,b,d),L=(M+m)/2,q=M-m,s=q?q/(1-Math.abs(2*L-1)):0;
 if(s<.42||q<.22)return c;
 const k=(.42+(s-.42)*.08)/s;
 return'#'+[a,b,d].map(v=>Math.round(Math.max(0,Math.min(1,L+(v-L)*k+(L<.62?.04:0)))*255).toString(16).padStart(2,'0')).join('')
},
pcol=p=>wool(hex(p?.shot||Y(p?.yarn)?.color||p?.color||'#AE3A5B'));
let tt;// 새로고침이 필요한 때는 앱이 새로 나왔을 때뿐이다. 보던 화면과 뜨던 시간은 그대로 돌아온다
function newVer(){
 if($('#nver'))return;
 const b=document.createElement('button');
 b.id='nver';
 b.dataset.a='verGo';
 b.innerHTML='<span>Knitwood has been updated</span><b>Refresh</b>';
 document.body.append(b)
}
// 무엇을 다 떴는지에 따라 다르게 축하한다
const DONE={
 scarf:'Scarf done! Your neck feels warm already.',
 hat:'Hat done! Pop it on your head.',
 mitten:'Mittens done! Tuck both hands in.',
 sock:'Socks done! Your toes are thrilled.',
 sweater:'Sweater done! That\'s truly amazing.',
 vest:'Vest done! So snug around the tummy.',
 bag:'Bag done! What goes in first?',
 blanket:'Blanket done! Time to snuggle under it.',
 shawl:'Shawl done! Drape it softly over your shoulders.',
 toy:'Toy done! Give it a name first.',
 coaster:'Coaster done! Set a cup of tea on it.',
 etc:'Congrats on finishing!'
};
const focT=n=>{
 const h=new Date().getHours(),
 l=h<5?['Knitting at dawn has its charm','"Just this row," and look how far you got','Rest your eyes for a second, then knit on','Even your needles are sleepy. Let\'s knit again tomorrow']:h<11?['Morning knitting, what a good start','Look how much you\'ve done already','How about a sip of warm water?','Feels like the day\'s work is already done!']:h<18?['You\'re doing great','Look how much you\'ve done already','A sip of water, and a look out the window','You\'ve knitted so much today']:['Knitting time at the end of the day','One row calls for another','Give your shoulders a good stretch','You\'ve knitted so much today. Sleep tight'];
 return l[Math.min(3,n-1)]
};
function toast(m){
 const t=$('#toast');
 t.textContent=m;
 t.classList.toggle('up',!!document.querySelector('dialog[open]')||typeof BC!='undefined'&&!!BC||tab=='home'&&!view);/* 창보다 위에 띄운다. 안 그러면 창 뒤에 가려진다 */if(t.showPopover)try{t.popover='manual';if(t.matches(':popover-open'))t.hidePopover();t.showPopover()}catch(e){}t.classList.add('show');
 clearTimeout(tt);
 tt=setTimeout(()=>t.classList.remove('show'),Math.max(2600,m.length*90))
}
// 같은 창을 다시 그릴 때는 보던 자리와 펼친 줄을 그대로 둔다. 다른 창에 갔다 돌아와도 같다
// 창 안에서 다른 창으로 들어가면 온 길(bkUp)을 기억해서, 뒤로 가기가 한 단계씩 돌아간다. 돌아갈 수 있는 창은 smk로 표시한다
let bkUp=[],bkMe=null,bkNx=null;
const smk=(k,f)=>{bkNx=[k,f]},bkGo=()=>{const q=bkUp.pop();bkMe=null;q[1]()};
let shK='';
const shY=new Map();
function sheet(h){
 typeof rfKeep=='function'&&rfKeep();
 const d=$('#sheet'),was=d.open,k=(/<h2[^>]*>([\s\S]*?)<\/h2>/.exec(h)||[])[1]||'',fo=()=>[...d.querySelectorAll('details')];
 const me=bkNx;
 bkNx=null;
 if(!was){bkUp=[];bkMe=me}else if(me||k!=shK){if(bkMe)bkUp.push(bkMe);bkMe=me;const i=me?bkUp.findIndex(q=>q[0]==me[0]):-1;if(i>=0)bkUp.length=i}
 if(!was)shY.clear();
 else if(shK)shY.set(shK,[d.scrollTop,fo().map(q=>q.open)]);
 if(!was||k!=shK)d.style.minHeight='';
 shK=k;
 d.innerHTML=`<button class="x" data-a="close" aria-label="Close">×</button><div class="sh">${h}</div>`;
 if(!d.open)d.showModal();
 const q=k&&shY.get(k);
 if(q)fo().forEach((e,i)=>{if(q[1][i]!=null)e.open=q[1][i]});
 d.scrollTop=q?q[0]:0;
 fillImgs(d);
 nav()
}
// 방(room.js)은 나중에 오는 파일이라, 와 있을 때만 묻는다
const inRm=q=>typeof rmIn=='function'&&rmIn(q);
let shOk=0;
let tabHold=0;
const close=()=>{if($('#sheet').open){shOk=1;$('#sheet').close();const t=$('#tabs');if(t){t.style.pointerEvents='none';clearTimeout(tabHold);tabHold=setTimeout(()=>t.style.pointerEvents='',350)}}};
// ×나 창 바깥을 눌렀을 때: 집 안에서 연 창이면 방으로 돌아간다. 방에서는 문으로 걸어 나간다
function shX(){
 const i=bkUp.findIndex(q=>q[0]=='hs');
 if(inRm())return $('.sqv.ed')?WA.sqEd():rmStay();
 if(i>=0&&bkMe?.[0]!='hs'){bkUp.length=i+1;return bkGo()}
 close()
}
// 한 걸음 뒤로. 폰의 뒤로 가기와 Esc가 같이 쓴다
function shBk(){
 if(bkMe?.[0]=='edu'&&edT())A.edTab(0);
 else if(inRm())$('.sqv.ed')?WA.sqEd():$('.rf.ct')?WA.rfTalk():rmBack();
 else if(typeof rmVw=='function'&&rmVw()&&rmBackV())return 1;
 else if(bkUp.length)bkGo();
 else{
  // 쓰던 글이 있으면 한 번은 붙잡는다
  const t=Date.now();
  if(t-shDt<400)return 1;
  if(shDirty()&&t-shDt>4000){shDt=t;hap(8);toast('You have unsaved writing. Press again to close.');return 1}
  shDt=0;close()
 }
}
let shDt=0;
const shDirty=()=>[...document.querySelectorAll('#sheet textarea,#sheet input[type=text],#sheet input:not([type])')].some(e=>!e.disabled&&!e.readOnly&&e.value.trim()&&e.value!=e.defaultValue);
// 틀린 값(빈 칸, 음수)이라 저장이 안 될 때: 접힌 줄을 펴고 그 칸을 보여 주며 알린다
let ivT=0;
// 자판이 올라와 화면이 줄면, 창 안에서 적던 칸이 가려지지 않게 보이는 데로 옮긴다
let kbH=innerHeight;
addEventListener('resize',()=>{
 const h=innerHeight,e=document.activeElement,k=h<kbH-120;
 kbH=h;
 if(k&&e&&e.matches('#sheet .sh input,#sheet .sh textarea'))requestAnimationFrame(()=>{const r=e.getBoundingClientRect(),d=$('#sheet').getBoundingClientRect(),p=$('#sheet .pgo');if(r.top<d.top+8||r.bottom>(p&&!p.contains(e)?p.getBoundingClientRect().top:h)-8)e.scrollIntoView({block:'center'})})
});
document.addEventListener('invalid',e=>{const t=e.target,d=t.closest?.('details');if(d)d.open=true;clearTimeout(ivT);ivT=setTimeout(()=>{t.scrollIntoView?.({block:'center'});t.focus?.();toast('Please check what you entered.')},30)},true);
// 안드로이드 크롬의 뒤로 가기는 온 길을 안 거치고 창을 통째로 닫는다. 그래서 여기서 한 걸음으로 바꾼다
// 연달아 누르면 못 막게 되는데(cancelable이 거짓), 그때는 닫힌 뒤에 다시 연다
$('#sheet').addEventListener('cancel',e=>{if(e.target.id=='sheet'&&e.cancelable){e.preventDefault();shBk()}});
$('#sheet').addEventListener('close',()=>{if(shOk)shOk=0;else if(bkUp.length||inRm(1)||bkMe?.[0]=='edu'&&edT()){$('#sheet').showModal();shBk()}});
addEventListener('DOMContentLoaded',()=>$('#sheet').addEventListener('close',()=>{if($('#sheet .stc,#sheet .edo,#sheet .crl'))spkOff()}));
$('#sheet').addEventListener('click',e=>{if(e.target.id=='sheet'){if(!inRm()&&shDirty())return toast('You have unsaved writing. Tap × to close.');shX()}});
// 열린 창이 길어질 때(명단이 뒤늦게 오거나, 펴거나, 더 긴 창으로 넘어갈 때) 툭 커지지 않고 밀려 올라온다
let shH=0,shW='';
if(window.ResizeObserver)new ResizeObserver(()=>{
 const d=$('#sheet'),h=d.offsetHeight,w=innerWidth+'x'+innerHeight,g=h-shH;
 if(shH&&h&&w==shW&&g>16&&!calm.matches&&!d.querySelector('.rf')&&d.offsetTop+h>=innerHeight-1)d.animate([{transform:`translateY(${g}px)`},{transform:'none'}],{duration:Math.min(420,220+g*.4),easing:'cubic-bezier(.2,.8,.2,1)',composite:'add'});
 shH=h;
 shW=w
}).observe($('#sheet'));
// 창 안에서 누르는 동안은 창이 줄었다 늘었다 하지 않는다. 다른 창으로 넘어가면 풀린다
$('#sheet').addEventListener('click',e=>{const d=e.currentTarget;if(d.open)d.style.minHeight=`min(${d.offsetHeight}px,90dvh)`},true);
const day=k=>S.days[k]||={sec:0,rows:0};
// 그날 작품마다 뜬 단과 시간. 이름과 색도 적어둬서 작품을 지워도 무엇이었는지 남는다
const dayP=(k,p)=>{const w=(day(k).w||={})[p.id]||={s:0,r:0};w.n=p.name;w.k=p.kind;w.c=p.shot||p.color;if(!w.r||w.u==null)w.u=U(p)=='cm'?1:0;return w};
/* ---------- 쌓이면 길어지는 목록: 접힌 줄(.foi > .foh 누르는 줄 + .fob 속)과 더 보기 ---------- */
// 몇 개까지 보일지. 하나만 남으면 "더 보기"를 두느니 그냥 다 보여 준다
const foN=(l,n)=>l-n<2?l:n,
foM=(a,t,id='')=>`<button type="button" class="btn wd fom" data-a="${a}" data-id="${id}">${t}</button>`;
// 접힌 줄을 펴고 접는다. 다른 줄은 건드리지 않으니 누른 줄이 제자리에 있다. 펼친 글이 아래로 넘칠 때만 그만큼 올린다
function foTap(b){
 const d=$('#sheet'),on=b.getAttribute('aria-expanded')!='true',f=b.parentNode.querySelector('.fob');
 b.setAttribute('aria-expanded',on);
 f.hidden=!on;
 hap('tick');
 const D=d.getBoundingClientRect(),v=f.getBoundingClientRect().bottom+10-(D.bottom-(d.querySelector('.foz')?.offsetHeight||0));
 if(on&&v>0)d.scrollTop+=Math.max(0,Math.min(v,b.getBoundingClientRect().top-D.top-16));
 return on
}
/* ---------- 타이머: 시작한 시각만 기억해서 앱을 꺼도 이어진다 ---------- */
// bank: 지금까지 잰 시간을 날짜와 작품에 적는다
function bank(end=Date.now()){
 const t=S.timer;
 let a=t.start;
 const p=P(t.pid),tot=Math.max(0,(end-a)/1000);
 while(a<end){const n=new Date(a);n.setHours(24,0,0,0);const b=Math.min(end,+n);day(dk(a)).sec+=(b-a)/1000;if(p)dayP(dk(a),p).s+=(b-a)/1000;a=b}
 if(p)p.sec=(p.sec||0)+tot;
 return tot
}
/* ---------- 뜨기 페이스: 시간을 재며 뜬 단으로 한 단에 걸린 시간을 적는다. 남과 견주지 않고 내 지난 기록만 보여 준다 ---------- */
const pcT=v=>{const m=Math.floor(v/60),s=v%60;return m?s?`${m} min ${s} sec`:`${m} min`:`${s} sec`},
// 보여 줄 기록. 코 수를 적은 작품은 100코에 걸린 초로 바꾼다(그때 코 수가 넷째 값, 없으면 지금 코 수)
pcL=p=>p.co>0?(p.pc||[]).map(q=>[q[0],Math.max(1,Math.round(q[1]*100/(q[3]||p.co))),q[2]]):p.pc||[],
pcC=(p,v)=>v&&p.co>0?Math.max(1,Math.round(v*100/p.co)):v,
pcAvg=p=>{const l=pcL(p).slice(-5),d=l.reduce((a,q)=>a+q[2],0);return d?Math.round(l.reduce((a,q)=>a+q[1]*q[2],0)/d):0};
function pcAdd(p,s,d){
 if(!p||U(p)=='cm'||!(d>=1)||s<60)return 0;
 const v=Math.round(s/d);
 if(v<3||v>3600)return 0;
 (p.pc||=[]).push([Date.now(),v,Math.round(d),...p.co?[p.co]:[]]);
 p.pc=p.pc.slice(-80);
 delete p.pq;
 return v
}
// 한 주 넘게 전의 내 기록보다 빨라졌을 때만 말한다. 느려진 날은 아무 말도 안 한다
function pcCmp(p){
 const l=pcL(p),n=l.at(-1);
 if(!n)return'';
 const q=l.find(x=>n[0]-x[0]>=6.5*864e5&&n[0]-x[0]<100*864e5);
 if(!q||q[1]-n[1]<Math.max(3,q[1]*.05))return'';
 const w=Math.round((n[0]-q[0])/6048e5),g=pcT(q[1]-n[1]);
 if(p.co>0)return w<=1?`${g} faster per 100 sts than last week`:w<4?`${g} faster per 100 sts than ${w} weeks ago`:w<8?`${g} faster per 100 sts than a month ago`:`${g} faster per 100 sts than ${Math.round(w/4.3)} months ago`;
 return w<=1?`${g} faster per row than last week`:w<4?`${g} faster per row than ${w} weeks ago`:w<8?`${g} faster per row than a month ago`:`${g} faster per row than ${Math.round(w/4.3)} months ago`
}
// 달리기 시계처럼 2'05" 꼴. 재는 중이면 지금 페이스, 아니면 지난 기록
const pcM=v=>`${Math.floor(v/60)}'${String(v%60).padStart(2,'0')}"`,
pcNow=p=>pcC(p,pcN1(p)),
pcN1=p=>{if(U(p)=='cm')return 0;const t=S.timer;if(t&&t.pid==p.id&&t.r0!=null){const d=p.rows-t.r0,s=(Date.now()-t.start)/1000;if(d>=1&&s>=60)return Math.round(s/d)}return p.pc?.at(-1)?.[1]||0};
const pcU=p=>p?.co>0?'/100 sts':'/row';
/* ---------- 페이스 모양 ----------
   04-timer.js 의 pcT, pcM, pcAvg, pcNow, pcCmp 를 그대로 쓴다. pcRow 는 아래 것으로 바꿔 넣는다 */
// 지금 이 작품의 페이스를 재고 있고, 보이는 숫자가 지금 것인지
const pcOn=p=>{const t=S.timer;return!!(t&&t.pid==p.id&&t.r0!=null&&p.rows-t.r0>=1&&Date.now()-t.start>=6e4)},
// 실뭉치 시계: 꼭지 달린 실뭉치에 바늘이 돈다
pcIc=()=>`<svg class="pci" viewBox="0 0 32 32" aria-hidden="true"><path d="M13 3.500h6M16 4v4M25 8l2-2" fill="none" stroke="#6B3346" stroke-width="2.600" stroke-linecap="round"/><circle cx="16" cy="18.500" r="11" fill="#EE93A6" stroke="#6B3346" stroke-width="2.200"/><path d="M7 14.500Q14 8.500 24.500 13M5.800 20Q9 16.500 13 15.500M9 26Q9.500 22.500 12 21M15 28.500Q17 24.500 26 21" fill="none" stroke="#C4607A" stroke-width="1.700" stroke-linecap="round"/><circle cx="16" cy="18.500" r="6.800" fill="#FFF9EF"/><g class="pch"><path d="M16 18.500V13.800" stroke="#6B3346" stroke-width="2.400" stroke-linecap="round"/></g><circle cx="16" cy="18.500" r="1.500" fill="#6B3346"/></svg>`,
/* 뜨기 화면: 카드 맨 아래 단(밑단)처럼 붙는 줄. 없으면 빈 글. 누르면 작품 자세히로 간다 */
// 재는 동안 숫자만 바꾼다. 버튼을 통째로 다시 만들지 않아 바늘이 안 튄다
pcTick=()=>{
 const p=cur(),e=document.querySelector('.now .pcv');
 if(!p||!e||!S.timer||e.classList.contains('wt')||e.classList.contains('nw'))return;
 const b=e.querySelector('b'),v=pcM(pcNow(p)),on=pcOn(p);
 if(b.textContent!=v)b.textContent=v;
 if(e.classList.contains('on')!=on){e.classList.toggle('on',on);e.querySelector('em').textContent=on?'Timing':'Last time'}
},
// 시계 바늘: 재는 동안 0.5초에 한 칸(45도). 방 그리는 박자(rmLoop)가 부른다. 시각으로 정하므로 카드를 다시 그려도 안 튄다.
// 장면마다 화면을 뒤지면 그게 더 비싸서, 0.5초 칸이 바뀌었거나 카드가 새로 그려졌을(기억한 바늘이 떨어져 나갔을) 때만 찾는다.
// 카드를 새로 끼운 자리(panel)에서는 pcHand(1) 로 바로 맞춰, 새 바늘이 12시로 한 번 번쩍이지 않게 한다
pcHand=f=>{const n=Math.floor(Date.now()/500),o=pcHand.e;if(!f&&n==pcHand.n&&(!o||o.isConnected))return;pcHand.n=n;const e=pcHand.e=document.querySelector('.now .pcv .pch');if(!e)return;const k=e.closest('.pcv').classList.contains('on')?n%8:0;if(e._k!==k){e._k=k;e.style.transform=k?`rotate(${k*45}deg)`:''}},
// 카드 위쪽: 대바늘에 걸린 코와 그 아래로 뜬 두 단. y 는 실 색
pcNd=y=>{
 const O='#6B3346',v=u=>`M7 ${u+11}C2 ${u+8} 1 ${u+3} 2 ${u-1}C5 ${u} 7 ${u+4} 7 ${u+11}C7 ${u+4} 9 ${u} 12 ${u-1}C13 ${u+3} 12 ${u+8} 7 ${u+11}Z`,
 f=`M3.500 24C1.500 14 3 5 7 5`,g=f+`S12.500 14 10.500 24`,l=(d,w,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`,
 pt=(i,h,q)=>`<pattern id="${i}" width="14" height="${h}" patternUnits="userSpaceOnUse">${q}</pattern>`,
 dk=mix(y,'#4B1F33',.42);
 return`<svg class="pcw" aria-hidden="true"><defs>${pt('pcwp',50,l(g,5.6,O)+l(g,3.2,y)+`<rect y="22" width="14" height="28" fill="${dk}"/><path d="${v(24)}${v(36)}" fill="${y}"/>`)}${pt('pcwq',50,l(f,5.6,O)+l(f,3.2,y))}</defs><rect width="100%" height="50" fill="url(#pcwp)"/><rect class="pcw1" x="-12" y="11" height="7" rx="3.500" fill="#E6BE8E" stroke="#6B4636" stroke-width="2"/><rect width="100%" height="21" fill="url(#pcwq)"/><circle cx="-13" cy="14.500" r="5.500" fill="#F2C25B" stroke="#6B4636" stroke-width="2"/></svg>`
};
/* 쉴 때 카드. s 뜬 초, d 뜬 단, v 페이스(pcAdd 가 돌려준 값) */
/* 작품 자세히: 지난 열 번을 실 한 가닥으로 잇는다. 위로 갈수록 빠르다 */
// 쉴 때 카드: 8초 뒤나 아무 데나 누르면 사라진다
let pcZt=0;
function pcHide(){clearTimeout(pcZt);const e=document.querySelector('.pcz');if(!e)return;e.classList.add('bye');setTimeout(()=>e.remove(),200)}
function pcShow(p,s,d,v){
 document.querySelector('.pcz')?.remove();clearTimeout(pcZt);
 document.body.insertAdjacentHTML('beforeend',pcEnd(p,s,d,v));
 const e=document.querySelector('.pcz');
 try{e.popover='manual';e.showPopover()}catch(x){}
 pcZt=setTimeout(pcHide,8000);
 setTimeout(()=>addEventListener('pointerdown',pcHide,{once:true}),400)
}
function commit(end=Date.now()){if(!S.timer)return 0;const tot=bank(end);okTime(end);htKeep(tot,end);S.lst={p:S.timer.pid,s:tot,t:end};S.timer=null;S.rst=end;rsOff();if(!BC)wake(0);tmNote();twSoon();window.mdOff?.();return tot}
const running=()=>S.timer?(Date.now()-S.timer.start)/1000:0;
// 화면 켜 두기는 하나만 잡는다. 겹쳐 잡으면 놓아도 화면이 안 꺼진다
let lock,wkOn=0;
// 쉬는 화면(21-rest.js)이 쓰는 값. 앞쪽 파일에서도 읽어서 여기 둔다. RS 쉬는 화면 조각, rsAt 마지막으로 만지거나 단을 센 때, rsFree 화면을 놓아 줬는지, rsWn 놓기 전에 알렸는지
let RS=null,rsAt=Date.now(),rsFree=0,rsWn=0;
async function wake(on){
 if(on&&typeof mdOn=='function'&&mdOn()&&!VO.on)on=0;
 wkOn=on;
 try{
  if(on){
   if(lock&&!lock.released)return;
   const l=await navigator.wakeLock?.request('screen');
   if(!wkOn||lock&&!lock.released)return void l?.release();
   lock=l
  }else{const l=lock;lock=null;await l?.release()}
 }catch(e){}
}
// 앱 밖에서도 폰 맨 위 알림에 '뜨는 중'이 남는다. 지난 시간은 폰이 시작 시각으로 센다
let tmA=0;
// 알림에 적는 지금 단수. 남은 단수와 헷갈리지 않게 이름표를 붙인다: "현재 23단째", cm면 "현재 23cm", 아직 0이면 "아직 0단"
const tmAt=p=>{const r=Math.round(p.rows*10)/10,u=U(p);return r<=0?`${r}${u} so far`:u=='cm'?`${r}cm so far`:`${r}${u} done`};
async function tmNote(ask,mn){
 const id=++tmA;
 try{
  if(!('Notification'in window)||!navigator.serviceWorker)return;
  if(ask&&S.timer&&Notification.permission=='default')await Notification.requestPermission();
  if(Notification.permission!='granted')return;
  const g=await navigator.serviceWorker.getRegistration();
  if(!g||id!=tmA)return;
  const t=S.timer,p=t&&P(t.pid);
  if(!p){for(const n of await g.getNotifications({tag:'tm'}))n.close();return}// 아이폰은 알림을 바꿔 끼우지 못하고 쌓는다. 그래서 한 번 뜨기 시작할 때 하나만 보낸다
  const ap=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1;
  if(ap&&!mn){if(t.nt)return;t.nt=1;save()}const d=new Date(t.start),h=d.getHours(),wh=`${h%12||12}:${String(d.getMinutes()).padStart(2,'0')} ${h<12?'AM':'PM'}`;
  await g.showNotification(mn?`${mn} min focused…`:`Knitting ${p.name}`,{
   tag:'tm',
   renotify:!!mn,
   body:ap?`Started at ${wh}`:`Going since ${wh}. ${tmAt(p)}`,
   icon:'icon-192.png',
   timestamp:t.start,
   silent:!mn,
   requireInteraction:true,
   actions:[{action:'row',title:U(p)=='cm'?'Add length':'1 row'},{action:'stop',title:'Rest'}]
  });
  if(!S.timer)tmNote()
 }catch(e){}
}
function tmAct(a){
 if(!S.timer)return;
 if(a=='row'){const p=P(S.timer.pid);if(view&&view.id!=p.id)A.closeV();if(!view)tab='home';S.cur=p.id;render();bump(p,1);tmNote()}else if(a=='stop')stop()
}
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.tm)tmAct(e.data.tm)});
function start(p){
 S.timer={pid:p.id,start:Date.now(),last:Date.now(),brk:Date.now(),r0:p.rows};
 twSoon();
 window.mdAuto?.(p);
 wake(1);
 tmNote(1);
 sound();
 save();
 render();
 if(!solo())say('me','Here we go! Nice and slow')
}
function stop(){
 const t=S.timer,p=P(t.pid),s=commit(),pd=p?r1(p.rows-(t.r0??p.rows)):0,pc=pcAdd(p,s,pd);
 if(p&&!pc&&s>=60&&U(p)!='cm')p.pq={s,t:Date.now()};
 ttlLong(s);
 // 화면을 끈 채 알림에서 쉬었으면 서버에도 그만 뜬다고 알린다
 if(document.hidden&&S.acct&&dvTm){dvTm=0;api('dev',{h:1,tm:0}).catch(()=>{})}
 wake(0);
 sound();
 save();
 render();/* 뜨면서 계속 셌으면 다시 묻지 않는다 */if(s>=60&&p&&p.id==S.cur&&!(p.lt>t.start&&Date.now()-p.lt<9e5))return rowsSheet('How much did you knit?',`You knitted for ${hm(s)}. Just fill this in and rest up: ${U(p)=='cm'?'Length':'Rows'}.`,p.id);
 if(pc)return pcShow(p,s,pd,pc);
 toast(s<60?s>2?`You knitted ${Math.round(s)} sec. Rest well!`:'Rest well':`You knitted for ${hm(s)}. Rest well!`)
}
function comeback(){
 const t=S.timer;
 if(!t)return;
 rsSeen();
 // 앱을 30분 넘게 나가 있다 돌아왔으면 그 길이를 적어 둔다. "몇 단 떴어요?" 창이 "앱을 나가 있던 N분 빼기"를 보여 준다
 if(t.hid){const a=t.hid;delete t.hid;if(Date.now()-a>=18e5)t.aw=[a,Date.now()]}
 wake(1);
 if(Date.now()-t.last>12*3600e3)sheet(`<h2>Still knitting?</h2><p>The timer has been running for ${hm(running())}. Your last row was counted ${hm((Date.now()-t.last)/1000)} ago.</p><div class="row"><button class="btn" data-a="keep">Yes, kept knitting</button><button class="btn main" data-a="trim">Only up to the last row</button></div><button type="button" class="lkp" data-i="clock" data-a="secS" data-id="${t.pid}">I'll fix the time myself</button>`)
}
// 바늘 글에서 찾는 말(코바늘·crochet·かぎ針 / 대바늘·줄바늘·장갑바늘·knitting·circular·棒針·輪針). 번역기가 건드리지 않게 부호로 적는다
const PCKC=new RegExp('\\ucf54\\ubc14\\ub298|crochet|\\u304b\\u304e\\u91dd','i'),PCKK=new RegExp('\\ub300\\ubc14\\ub298|\\uc904\\ubc14\\ub298|\\uc7a5\\uac11\\ubc14\\ub298|knitting|circular|\\u68d2\\u91dd|\\u8f2a\\u91dd','i');
// 이 작품이 코바늘('c')인지 대바늘('k')인지. 바늘통에서 고른 바늘을 먼저 보고, 없으면 적어 둔 바늘 글에서 읽는다. 모르면 ''
const pcK=p=>{
 const n=p?.nd&&(S.ndl||[]).find(q=>q.id==p.nd),t=p?.needle||'';
 return n?(n.t=='c'?'c':'k'):PCKC.test(t)?'c':PCKK.test(t)?'k':''
},
// 종류마다 내 평균(초). 작품마다 지난 다섯 번을 단수로 무게를 줘서 모은다. 섞은 평균은 만들지 않는다
pcKA=u=>{
 const o={c:[0,0],k:[0,0]};
 for(const p of S.projects){const k=pcK(p);if(!k||U(p)=='cm'||!(p.co>0)!=!u)continue;for(const q of pcL(p).slice(-5)){o[k][0]+=q[1]*q[2];o[k][1]+=q[2]}}
 return{c:o.c[1]?Math.round(o.c[0]/o.c[1]):0,k:o.k[1]?Math.round(o.k[0]/o.k[1]):0}
};
/* 페이스에 바늘 종류 보이기. 04-timer.js 의 pcBar, pcEnd, pcRow 를 아래 것으로 바꾼다. 나머지 pc… 는 그대로 쓴다
   밖에서 받는 것: pcK(p) → 'c' 코바늘, 'k' 대바늘, '' 모름 / pcKA() → {c:초 또는 0, k:초 또는 0} */
const pcKn=k=>k=='c'?'Crochet hook':'Needles',
// 바늘 그림과 이름. 모르면 빈 글. 그림은 바늘 창 ndIc 와 같은 선
pcKi=k=>k?`<i class="pck"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${k=='c'?'M7 21L12 8C13.400 3.400 19 4.600 17.600 9.200':'M5 20.500L16 7.500M17.200 4.600a1.500 1.500 0 1 0 .01 0'}"/></svg>${pcKn(k)}</i>`:'',
// 내 평균: 종류마다 한 칸. 지금 작품의 종류(k)를 돋보이게. 기록이 없는 종류는 빼고, 둘 다 없으면 빈 글
pcKr=(k,p)=>{
 const a=pcKA(p.co>0),l=['c','k'].filter(q=>a[q]);
 return l.length?`<div class="pcka"><p>My average</p><div>${l.map(q=>`<span${q==k?' class="on"':''}>${pcKi(q)}<b>${pcM(a[q])}<small>${pcU(p)}</small></b></span>`).join('')}</div></div>`:''
},
/* 쉴 때 카드. s 뜬 초, d 뜬 단, v 페이스 */
pcEnd=(p,s,d,v)=>{
 const c=pcCmp(p);
 return`<div class="pcz" role="status">${pcNd(pcol(p))}<button type="button" class="pcx" data-a="pcX" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button><p class="pch1">Nice knitting, take a rest</p><dl><div class="m"><dt>Pace${pcKi(pcK(p))}</dt><dd>${pcM(pcC(p,v))}<small>${pcU(p)}</small></dd></div><div><dt>Knitting time</dt><dd>${hm(s)}</dd></div><div><dt>Knitted</dt><dd>${r1(d)}${(r1(d))==1&&U(p)!='cm'?' row':U(p)}</dd></div></dl>${c?`<p class="pcup">${c}</p>`:''}</div>`
};
// 모든 작품의 페이스 기록을 시간순으로. cm 로 세는 작품은 뺀다
const pcAll=u=>S.projects.filter(p=>U(p)!='cm'&&(!u||p.co>0)).flatMap(p=>(u?pcL(p):p.pc||[]).map(q=>({t:q[0],v:q[1],n:q[2],k:pcK(p),id:p.id,name:p.name}))).sort((a,b)=>a.t-b.t);
/* 페이스를 볼 수 있는 곳. 04-timer.js 의 pcBar, pcRow 를 아래 것으로 바꾸고 pcFl, pcSheet 를 더한다
   누르면 A.pcS(id) → sheet(pcSheet(P(id))) */
/* 뜨기 화면: 카드 맨 아래 띠. cm 작품만 없다. 아직 기록이 없으면 연하게(nw) 재는 법을 알려 준다 */
const pcBar=p=>{
 if(U(p)=='cm')return'';
 const v=pcNow(p),on=pcOn(p),w=!v&&S.timer?.pid==p.id;
 return`<button type="button" class="pcv${on||w?' on':''}${v?'':w?' wt':' nw'}" data-a="pcS" data-id="${p.id}">${pcIc()}<span class="pcn">Pace${pcKi(pcK(p))}</span>${v?`<b>${pcM(v)}</b><small>${pcU(p)}</small>`:''}<em>${v?p.co>0?`${pcM(pcN1(p))}/row`:on?'Timing':'Last time':w?'Shows after one row':'Press play to time it'}</em></button>`
},
// 흐름 한 줄: 최근 세 번을 그 앞 다섯 번까지와 견준다. 느려져도 나쁘게 말하지 않는다
pcFl=p=>{
 const l=pcL(p),m=q=>q.reduce((a,x)=>a+x[1]*x[2],0)/q.reduce((a,x)=>a+x[2],0),c=pcCmp(p);
 if(c)return c;
 if(l.length<4)return'A few more and a trend will show';
 const r=m(l.slice(-3))/m(l.slice(-8,-3));
 return r<=.95?'You are getting a little faster':r>=1.05?'You are knitting at an easy pace lately':'You keep a steady pace'
},
/* 페이스 창. sheet() 에 넣을 글 */
pcSheet=p=>{
 const l=pcL(p).slice(-10),n=l.length,k=pcK(p),on=pcOn(p),w=S.timer?.pid==p.id,v=pcNow(p),a=pcAvg(p),W=320,H=168,
 q=l.map(x=>x[1]),mn=Math.min(...q,a),mx=Math.max(...q,a),r=Math.max(mx-mn,a*.25,4),m0=(mn+mx)/2,
 Y=s=>+(90+(s-m0)/r*84).toFixed(1),X=i=>+(n>1?20+i*(W-44)/(n-1):40).toFixed(1),
 day=t=>{const d=new Date(t);return dk(t)==dk()?'Today':dayTxt(dk(t)).replace(/ [^ ]+$/,'')},
 clk=t=>{const d=new Date(t);return`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`},
 L=l.map((x,i)=>[X(i),Y(x[1])]),
 path=L.map(([x,y],i)=>{if(!i)return`M${x} ${y}`;const[a0,b0]=L[i-1],h=(x-a0)*.42;return`C${(a0+h).toFixed(1)} ${b0} ${(x-h).toFixed(1)} ${y} ${x} ${y}`}).join(''),
 ball=(x,y)=>`<g transform="translate(${x} ${y}) scale(.62)" fill="none" stroke-linecap="round" stroke-linejoin="round">${yarnSvg(yarnL('#EE93A6',[],0,{s:1,i:'#6B3346',d:'#B4506B'}))}</g>`,
 // 숫자는 점 위. 천장에 닿거나 실이 위에서 내려오면 아래
 tx=(x,y,s,an,dn)=>`<text x="${x}" y="${dn||y<34?y+29:y-17}" text-anchor="${an}">${pcM(s)}</text>`,
 g=n>1?`<svg class="pcgs" viewBox="0 0 ${W} ${H}" role="img" aria-label="Pace of last ${n}: ${q.map(pcM).join(', ')}"><path class="av" d="M4 ${Y(a)}H${W-4}"/><path class="y1" d="${path}"/><path class="y2" d="${path}"/>${L.slice(0,-1).map(([x,y])=>`<circle class="dt" cx="${x}" cy="${y}" r="4.600"/>`).join('')}${ball(...L[n-1])}${tx(4,L[0][1],q[0],'start')}${tx(W-4,L[n-1][1],q[n-1],'end',L[n-2][1]<L[n-1][1])}</svg><div class="pcgx"><span>${day(l[0][0])}</span><span>Higher is faster</span><span>${day(l[n-1][0])}</span></div>`
  :`<svg class="pcgs" viewBox="0 0 ${W} 112" aria-hidden="true"><path class="av" d="M${n?60:40} 62C110 62 120 36 170 40S250 26 292 22"/>${n?ball(40,62)+tx(40,62,q[0],'middle'):'<circle class="em" cx="24" cy="62" r="12"/>'}<circle class="em" cx="112" cy="55" r="4.600"/><circle class="em" cx="170" cy="40" r="4.600"/><circle class="em" cx="232" cy="33" r="4.600"/><circle class="em" cx="292" cy="22" r="4.600"/></svg>`;
 return`<h2>Pace</h2><p class="pcs1"><b>${esc(p.name)}</b>${pcKi(k)}</p><div class="pcg pcsg"><div class="pcgt"><span class="pcgv${v?'':' no'}">${v?pcM(v):`-'--"`}<small>${pcU(p)}</small></span>${v?`<span class="pcsd${on?' on':''}">${on?'Timing':day(l[n-1][0])}</span>`:''}</div>${v&&p.co>0?`<p class="pcfl">${pcT(pcN1(p))} per row (${p.co} sts)</p>`:''}${n?`<p class="pcfl">${pcFl(p)}</p>`:''}${g}${n>1?`<p class="pcav"><svg viewBox="0 0 22 6" aria-hidden="true"><path d="M2 3H20"/></svg>Average of last ${Math.min(5,n)} <b>${pcM(a)}</b></p>`:`<p class="pcg1">${n?'Next time, the yarn continues from here':w?'Knit a row or more, then rest to get your first point':'Press start, knit a row or more, then rest to get your first point'}</p>`}${pcKr(k,p)}${p.co>0?'':'<p class="pcnk">Add the total stitches in Edit project to see your pace per 100 stitches</p>'}${k?'':'<p class="pcnk">Add a needle to this project to see crochet and knitting averages apart</p>'}</div>${n?`<h3>Past records</h3><ul class="grp pcl">${l.slice().reverse().map(x=>`<li><span>${day(x[0])}<small>${clk(x[0])}</small></span><b>${pcM(x[1])}<small>${pcU(p)}</small></b><em>${r1(x[2])}${(r1(x[2]))==1&&U(p)!='cm'?' row':U(p)}</em></li>`).join('')}</ul>`:''}<button type="button" class="btn pcsa" data-a="pcCal">See all in the calendar</button>`
},
/* 작품 자세히: 전과 같고 '크게 보기'만 붙었다 */
pcRow=p=>{
 const l=pcL(p).slice(-10),n=l.length;
 if(!n||U(p)=='cm')return'';
 const v=l.at(-1)[1],a=pcAvg(p),c=pcCmp(p),W=300,H=92,q=l.map(x=>x[1]),mn=Math.min(...q,a),mx=Math.max(...q,a),r=Math.max(mx-mn,a*.25,4),m0=(mn+mx)/2,
 Y=s=>+(H/2+(s-m0)/r*56).toFixed(1),X=i=>+(n>1?16+i*(W-36)/(n-1):W/2).toFixed(1),
 day=t=>{const d=new Date(t);return dk(t)==dk()?'Today':dayTxt(dk(t)).replace(/ [^ ]+$/,'')},
 L=l.map((x,i)=>[X(i),Y(x[1])]),
 path=L.map(([x,y],i)=>{if(!i)return`M${x} ${y}`;const[a0,b0]=L[i-1],h=(x-a0)*.42;return`C${(a0+h).toFixed(1)} ${b0} ${(x-h).toFixed(1)} ${y} ${x} ${y}`}).join(''),
 [ex,ey]=L[n-1];
 return`<div class="sec pcsc"><span>Pace</span><button type="button" data-a="pcS" data-id="${p.id}">See more</button></div><div class="pcg"><div class="pcgt"><span class="pcgv">${pcM(v)}<small>${pcU(p)}</small></span>${n>1?`<span class="pcga"><small>Average of last ${Math.min(5,n)}</small>${pcM(a)}</span>`:''}</div>${n>1?`<svg class="pcgs" viewBox="0 0 ${W} ${H}" role="img" aria-label="Pace of last ${n}: ${q.map(pcM).join(', ')}"><path class="av" d="M4 ${Y(a)}H${W-4}"/><path class="y1" d="${path}"/><path class="y2" d="${path}"/>${L.slice(0,-1).map(([x,y])=>`<circle class="dt" cx="${x}" cy="${y}" r="4.200"/>`).join('')}<g transform="translate(${ex} ${ey})"><circle r="10" fill="#EE93A6" stroke="#6B3346" stroke-width="2.200"/><path d="M-7-3Q0-9 7.500-4M-8.500 2Q0-4 9 1M-4 8Q-2 3 6 4" fill="none" stroke="#B4506B" stroke-width="1.700" stroke-linecap="round"/></g></svg><div class="pcgx"><span>${day(l[0][0])}</span><span>Higher is faster</span><span>${day(l.at(-1)[0])}</span></div>`:'<p class="pcg1">Each time you knit with the timer, the yarn grows by one dot</p>'}${pcKr(pcK(p),p)}${c?`<p class="pcup">${c}</p>`:''}</div>`
};
/* 달력 탭의 "내 페이스". cal() 에서 #dyl 다음, peek 앞에 ${calPace(y,m)} 로 넣는다 (m 은 0~11)
   밖에서 받는 것: pcAll() → [{t 시각, v 초/단, n 단수, k 'c'|'k'|'', id, name}] 시간순 */
let calU=null;
const CLPK=['c','k',''],
// 종류마다 실 색(바깥, 안)과 점 모양. 색을 못 가려도 점 모양으로 갈린다
CLPC={c:['#B4506B','#F2A5B5'],k:['#3F7396','#A3CBE3'],'':['#7D6A76','#CDBFC8']},
clpDt=(k,x,y,r=4.6)=>k=='k'?`<rect class="dt" x="${(x-r*.9).toFixed(1)}" y="${(y-r*.9).toFixed(1)}" width="${(r*1.8).toFixed(1)}" height="${(r*1.8).toFixed(1)}" rx="1" transform="rotate(45 ${x} ${y})" style="stroke:${CLPC[k][0]}"/>`:`<circle class="dt" cx="${x}" cy="${y}" r="${r}" style="stroke:${CLPC[k][0]}${k?'':';fill:'+CLPC[k][1]}"/>`,
clpNm=k=>k?pcKi(k):'<i class="pck">No needle set</i>',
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
 const A0=pcAll(),L0=clpIn(A0,y,m),has=A0.some(q=>P(q.id)?.co>0),u=has&&(calU!=null?calU:L0.every(q=>P(q.id)?.co>0)),uq=u?{co:1}:{},A=u?pcAll(1):A0,L=clpIn(A,y,m),pm=new Date(y,m-1,1),B=clpIn(A,pm.getFullYear(),pm.getMonth()),mo=i=>LANG=='en'?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][i]:`${i+1}`,hd='<h2>My pace</h2>'+(has?`<div class="ezt" role="tablist">${[[1,'100 sts'],[0,'1 row']].map(([k,n])=>`<button type="button" role="tab" data-a="calU" data-id="${k}" aria-selected="${!!k==!!u}">${n}</button>`).join('')}</div>`:''),
 box=h=>`<section id="calp">${hd}<div class="grp clpb">${h}</div></section>`;
 if(!A.length)return box(`<svg class="pcgs" viewBox="0 0 320 88" aria-hidden="true"><path class="av" d="M40 62C110 62 120 38 170 42S250 28 292 24"/><circle class="em" cx="24" cy="62" r="11"/><circle class="em" cx="112" cy="54" r="4.600"/><circle class="em" cx="170" cy="42" r="4.600"/><circle class="em" cx="232" cy="33" r="4.600"/><circle class="em" cx="292" cy="24" r="4.600"/></svg><p class="clp0">Press start, knit a row or more, then rest. Your pace adds up here</p>`);
 const t0=+new Date(y,m,1),t1=+new Date(y,m+1,1),dn=new Date(y,m+1,0).getDate(),X=t=>56+(t-t0)/(t1-t0)*254,dx=d=>56+(d-.5)/dn*254,
 by=l=>CLPK.map(k=>[k,l.filter(q=>q.k==k)]).filter(g=>g[1].length),K=by(L),
 // 지난달과 견주는 말. 조금(3초나 3%) 다른 것은 비슷하다고 한다
 cmp=(k,v)=>{const o=clpAv(B.filter(q=>q.k==k)),d=o-v,w=mo(pm.getMonth());return!o?'':Math.abs(d)<Math.max(3,o*.03)?`About the same as ${w}`:d>0?u?`${pcT(d)} faster per 100 sts than ${w}`:`${pcT(d)} faster per row than ${w}`:u?`${pcT(-d)} more relaxed per 100 sts than ${w}`:`${pcT(-d)} more relaxed per row than ${w}`},
 // 여섯 달 평균
 M=[...Array(6)].map((_,i)=>{const d=new Date(y,m-5+i,1);return[d.getMonth(),clpIn(A,d.getFullYear(),d.getMonth())]}),mx=i=>66+i*47,
 mg=CLPK.map(k=>[k,M.map((q,i)=>[mx(i),clpAv(q[1].filter(z=>z.k==k))]).filter(q=>q[1])]).filter(g=>g[1].length),
 mh=M.filter(q=>q[1].length).length>1?`<h3>Monthly average</h3>${clpG(mg,M.map((q,i)=>[mx(i),mo(q[0]),i==5]),104,'Average pace over six months')}`:'',
 J=[...new Set(L.map(q=>q.id).reverse())].map(i=>L.filter(q=>q.id==i));
 return box((L.length?`${clpG(K.map(([k,l])=>[k,l.map(q=>[X(q.t),q.v])]),[1,10,20,dn].map(d=>[dx(d),d]),176,`${mo(m)} pace`)}<p class="clph">Higher is faster</p><ul class="clpk">${K.map(([k,l])=>{const v=clpAv(l),c=cmp(k,v);return`<li><svg viewBox="0 0 26 14" aria-hidden="true"><path d="M2 7H24" stroke="${CLPC[k][0]}" stroke-width="5.400"/><path d="M2 7H24" stroke="${CLPC[k][1]}" stroke-width="2.800"/>${clpDt(k,13,7,4.2)}</svg>${clpNm(k)}<b><i>Avg</i>${pcM(v)}<small>${pcU(uq)}</small></b>${c?`<p>${c}</p>`:''}</li>`}).join('')}</ul>`:`<p class="clp0 clp1">No timed knitting this month</p>`)+mh)
  .replace('</div></section>',J.length?`</div><div class="grp clpj">${J.map(l=>`<button type="button" class="gr" data-a="pcS" data-id="${l[0].id}"><span><b>${esc(l[0].name)}</b><small>Timed ×${l.length}</small></span><strong>${pcM(clpAv(l))}<small>${pcU(uq)}</small></strong><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`).join('')}</div></section>`:'</div></section>')
};
/* ---------- 단 세기 ---------- */
let AC;
// 앱이 안 보일 때 소리 장치를 쉬게 해도 되는가: 알람이 켜져 있거나 화면 끄고 세기·말로 세기 중이면 안 된다
// 알람이 켜져 있는 동안 소리 장치를 붙잡아 둬야 하는가(alHold). 아이폰·컴퓨터는 손짓 없이는 쉬던 소리 장치를 다시 켤 수 없어서, 울릴 때를 위해 붙잡아 둔다.
// 안드로이드(앱·크롬)는 울리는 순간 바로 다시 켤 수 있고(ac), 앱이 안 보일 때는 앱이 아니라 폰 알람·알림이 울리므로 붙잡지 않는다.
// 날마다 울리는 알람 하나 때문에 소리 장치가 내내 켜져 있던 것을 막는다
const acAnd=/Android/i.test(navigator.userAgent)||!!window.TteuNative?.due,
alHold=()=>!acAnd&&typeof AL!='undefined'&&!!AL.l?.some(a=>a.on);
// 알람 가락은 2.7초치 음을 미리 걸어 둔다(alTune 이 끝나는 때를 alE 에 적는다). 그 음이 다 울리기 전에 소리 장치를 쉬게 하면
// 남은 음이 얼어 있다가 다음 소리가 날 때 튀어나오므로, 그때까지는 쉬게 하지 않는다(끄기를 누른 직후·앱을 내려놓은 직후 포함)
const alBusy=()=>typeof alE!='undefined'&&performance.now()<alE;
const acRest=()=>document.hidden&&!(typeof alL!='undefined'&&alL)&&!alBusy()&&!alHold()&&!(typeof MD!='undefined'&&MD.on)&&!(typeof VO!='undefined'&&VO.on);
const ac=()=>{AC||=new(window.AudioContext||webkitAudioContext)();if(AC.state!='running'&&!acRest())AC.resume();return AC};
// 앱이 안 보이면 배경 소리와 음악을 멈춘다. 폰이 쉬고 덜 뜨거워진다. 돌아오면 아래 acBack 이 잇는다
document.addEventListener('visibilitychange',()=>{if(AC&&AC.state=='running'&&acRest())AC.suspend().catch(()=>{})});
// 아이폰: 전화나 다른 앱 때문에 끊긴 소리는 돌아와서 화면을 만지면 다시 잇는다
const acBack=()=>{if(AC&&AC.state!='running'&&!document.hidden)AC.resume().catch(()=>{})};
for(const q of['touchend','click','pageshow'])addEventListener(q,acBack,{capture:true,passive:true});
document.addEventListener('visibilitychange',acBack);
// 아이폰 무음 스위치: 켜 두면 무음이어도 들린다. 말을 듣는 동안은 마이크가 막히지 않게 원래대로 둔다
const aud=()=>{const s=navigator.audioSession,v=S.opt.loud&&!(typeof VO!='undefined'&&VO.on)?'playback':'auto';if(s&&s.type!=v)try{s.type=v}catch(e){}};
let tkL=0;
function tick(up){
 if(!S.opt.tick)return;
 tkL=performance.now();
 try{
  const c=ac(),o=c.createOscillator(),g=c.createGain();
  o.frequency.value=up?660:420;
  o.type='triangle';
  g.gain.setValueAtTime(.035,c.currentTime);
  g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.09);
  o.connect(g).connect(c.destination);
  o.start();
  o.stop(c.currentTime+.1)
 }catch(e){}
}
/* 보상에 들어가는 단: 시간이 흐른 만큼만 모인다. 기록(p.rows, S.days)은 건드리지 않는다
 n 센 단, m 재고 아직 안 쓴 시간(초), c 안 재고도 셀 수 있는 단, x 못 들어간 단, d [오늘, 오늘 센 단, 오늘 못 들어간 단], s 마지막으로 본 날짜별 합 */
const OKD=200,OKB=60,okSum=(q=S)=>Math.round(Object.values(q.days||{}).reduce((a,d)=>a+(d?.rows||0)+(d?.cm||0)*3,0));
// 처음에는 지금까지 적은 단을 모두 센 것으로 친다
const okOf=(q,t)=>{
 const s=okSum(q),k=dk(t||Date.now()),d=q.days?.[k];
 return{n:s,x:0,m:0,c:OKB,t,d:[k,Math.min(500,Math.round((d?.rows||0)+(d?.cm||0)*3)),0],s}
};
const okS=()=>S.ok||=okOf(S,Date.now());
// 한 단에 드는 시간: 이 작품에서 잰 빠르기의 두 배 반까지는 믿는다. 아직 못 쟀으면 20초. p.rows 는 이번에 더한 단까지 든 값이다
const okNeed=p=>{const m=p?.sec>=600&&p.rows>=10?p.sec/p.rows/(U(p)=='cm'?3:1):0;return m?Math.min(60,Math.max(15,m*.4)):20};
// 잰 시간은 그대로, 안 잰 시간은 하루에 60단 뜰 만큼까지 모인다
function okTime(now=Date.now()){
 const o=okS();
 // 시계가 앞서 있던 폰에서 온 앞날 시각은 지금으로 되돌린다
 if(o.t>now+36e5){o.t=now;if(o.d[0]>dk(now))o.d=[dk(now),0,0]}
 const dt=Math.max(0,(now-o.t)/1000),
 tm=S.timer?Math.min(dt,Math.max(0,(now-Math.max(o.t,S.timer.start))/1000)):0,
 b=Math.min(OKD,OKB*Math.max(1,dt/86400));
 o.m=Math.min(14400,(o.m||0)+tm);
 o.c=Math.max(o.c,Math.min(b,o.c+(dt-tm)/20));
 o.t=Math.max(o.t,now);
 const k=dk(now);
 if(k>o.d[0])o.d=[k,0,0];
}
// 못 들어간 단 수를 돌려준다. 뺄 때는 못 들어간 것, 오늘 센 것, 지난날 것 차례로 되돌린다
function okAdd(p,d,now){
 okTime(now);
 const o=okS(),q=okNeed(p),r=Math.abs(d)*(U(p||{})=='cm'?3:1);
 if(d<0){
  const e=Math.min(o.d[2],r),k=Math.min(o.d[1],r-e),y=Math.min(Math.max(0,o.x-e),r-e-k),b=r-e-k-y;
  o.d[2]-=e;
  o.x-=e+y;
  o.d[1]-=k;
  o.n-=k;
  o.c=Math.min(OKD,o.c+k);
  if(b>0)S.tru=Math.min(500,(S.tru||0)+Math.round(b));
  return 0
 }
 const v=o.m/q+o.c+1e-6,k=Math.max(0,Math.min(r<=v?r:Math.floor(v),OKD-o.d[1])),j=Math.min(k,o.m/q);
 o.n+=k;
 o.m-=j*q;
 o.c=Math.max(0,o.c-k+j);
 o.d[1]+=k;
 o.d[2]+=r-k;
 o.x+=r-k;
 return r-k
}
// 예전 판을 쓰는 다른 폰에서 늘어난 단도 같은 규칙으로 받는다
function okFix(){const o=okS(),z=okSum()-(o.s??okSum());if(z>.5)okAdd(null,z);o.s=okSum()}
const okN=()=>Math.round(okS().n),okT=()=>{const o=okS();return o.d[0]==dk()?Math.round(o.d[1]):0};
const okMix=(A,B,C,days)=>{
 const a=A.ok||okOf(A,A.t||0),
 b=B.ok||okOf(B,B.t||0),
 c=C&&(C.ok||okOf(C,C.t||0)),
 s=okSum({days}),
 l=a.t>=b.t?a:b,
 x=c?Math.max(0,a.x+b.x-c.x):Math.max(a.x,b.x),
 dd=a.d[0]==b.d[0]?[a.d[0],...[1,2].map(i=>c?.d[0]==a.d[0]?Math.max(a.d[i],b.d[i],a.d[i]+b.d[i]-c.d[i]):Math.max(a.d[i],b.d[i]))]:a.d[0]>b.d[0]?a.d:b.d;
 return{...l,n:c?Math.max(a.n,b.n,a.n+b.n-c.n):Math.max(a.n,b.n,s-a.x-b.x),x,d:[...dd],s}
};
let okL=0,okQ=0,okP=0;
function okTap(d,l){
 const n=performance.now();
 okQ=n-okP<1500?okQ+1:1;
 okP=n;
 const o=S.ok;
 if(l>0&&o.w!=dk()){
  o.w=dk();
  setTimeout(()=>toast(o.d[1]>=OKD?'You\'ve counted 200 rows today. Anything more only goes in your log. Give your wrists a rest':'Your needles are flying! Everything stays in your log, but treasures and room furniture only count what fits the time'),900)
 }
 else if(okQ==8&&!S.opt.qt&&!BC&&!view&&tab=='home'){S.opt.qt=1;toast('To add many at once, tap the number in the middle')}
}
const mkQ=(p,m)=>m.pt&&(p.parts||[]).find(q=>q.id==m.pt),
mkR=(p,m)=>{if(!m.pt)return m.row;const q=mkQ(p,m);return q&&q.id==p.part?r1(m.row-q.v+p.rows):1e9},
mkN=(p,m)=>{const q=mkQ(p,m);return(q?q.n+' ':'')+m.row+U(p)},
// 어느 단수로 셀지 고르는 칸. 부위가 없으면 안 보인다
mkSel=p=>p.parts?.length?`<label class="f mkp">Which count should this follow?<select name="pt">${[...p.parts].sort((a,b)=>(b.id==p.part)-(a.id==p.part)).map(q=>`<option value="${q.id}">${esc(q.n)} (now ${q.v} ${U(p)})</option>`).join('')}<option value=""${p.part&&p.parts.some(q=>q.id==p.part)?'':' selected'}>Whole project (now ${p.rows} ${U(p)})</option></select></label>`:'';
function bump(p,d){
 if(!p||p.rows+d<0)return;
 p.lt=Date.now();
 rsSeen();
 ttlMark(d);
 if(!S.timer&&!sentOn)twSoon();
 const was=p.rows;
 p.rows=r1(p.rows+d);
 rowsUp(p,d);
 const k=day(dk());
 const uk=U(p)=='cm'?'cm':'rows';
 okFix();
 okL=okAdd(p,d);
 k[uk]=Math.max(0,r1((k[uk]||0)+d));
 if(d>0&&typeof fmCheck=='function')setTimeout(fmCheck,900);
 S.ok.s=okSum();
 if(d==1)okTap(d,okL);
 if(d<0)twSoon();
 {const w=dayP(dk(),p);w.r=Math.max(0,r1(w.r+d))}
 if(S.timer)S.timer.last=Date.now();
 const g=p.guide;
 if(g?.on&&p.pages?.length)g.y=Math.min(1-g.h,Math.max(0,g.y+(g.up?-1:1)*d*g.h));
 if(d>0&&p.goal&&was<p.goal&&p.rows>=p.goal)hap('win');
 else if(d>0&&(p.marks||[]).some(m=>mkR(p,m)>was&&mkR(p,m)<=p.rows))hap('mark');
 else if(d==1&&p.rows%10==0)hap('ten');
 else if(Math.abs(d)==1)hap(d>0?'row':'back');
 if(Math.abs(d)==1)tick(d>0);
 useYarn(p,d);
 save();
 if(d>0)dxKnit();
 const m=d>0?(p.marks||[]).filter(m=>mkR(p,m)>was&&mkR(p,m)<=p.rows):[];
 if(m.length)setTimeout(()=>toast(m.map(m=>`${mkN(p,m)}: ${m.text}`).join(', ')),d>1?2700:0);
 if(d>0&&p.goal&&was<p.goal&&p.rows>=p.goal){say('me','Knitwood has arrived!');hearts();setTimeout(()=>gsay(near(),'Wow! All done? Congrats!'),1800)}
 else if(d>0&&!m.length&&Math.floor(p.rows/10)>Math.floor(was/10)){
  const n=Math.floor(p.rows/10)*10,w=[`${n}${(n)==1&&U(p)!='cm'?' row':U(p)} already!`,'Wow, it\'s gotten so long',`${n}${(n)==1&&U(p)!='cm'?' row':U(p)}, congrats!`];
  const g=near();
  g?gsay(g,w[n/10%3|0]):say('me',w[0]);
  hearts()
 }
 panel();
 if(view)vbar()
}
/* ---------- 소리 ---------- */
// 오르골: 다섯 음으로 만든 느린 자장가 (직접 만든 가락, 48초마다 되풀이)
let ob;
function orgel(c){
 if(ob)return ob;
 const sr=c.sampleRate,
 n=sr*48,
 b=c.createBuffer(1,n,sr),
 a=b.getChannelData(0),
 r=rnd(42),
 sc=[0,2,4,7,9,12,14,16,19],
 ch=[[0,7,16],[-3,4,12],[-7,5,12],[-5,2,11]],
 hz=x=>392*2**(x/12);
 const nt=(t,x,v)=>{
  const s=t*sr|0,w=2*Math.PI*hz(x)/sr;
  for(let i=0;i<sr*2.6;i++){const e=Math.min(1,i/90)*Math.exp(-i/sr*1.9)*v;a[(s+i)%n]+=e*(Math.sin(w*i)+.28*Math.sin(w*3.01*i)*Math.exp(-i/sr*5))}
 };
 let k=4;
 for(let m=0;m<16;m++){
  const c=ch[m%4],t=m*3;
  c.forEach((x,i)=>nt(t+i*.5,x-12,.13));
  for(let q=0;q<4;q++)if(r()<.7){k=Math.max(1,Math.min(8,k+Math.round((r()-.5)*4)));nt(t+q*.75+(r()<.25?.375:0),sc[k],.2)}
 }
 return ob=b
}
// 피아노: 에릭 사티 '짐노페디 1번' 앞부분(1888년, 저작권 끝남). 음원을 쓰지 않고 줄 울림을 직접 만들어 연주한다
let pno;
function strike(m,sr,sec){
 const f=440*2**((m-69)/12),n=sr*sec|0,o=new Float32Array(n),B=.00012*2**((m-60)/14),r=rnd(m*31+7),K=Math.min(14,Math.floor(sr*.42/f));
 // 배음마다 조금씩 높게 어긋나고(줄의 뻣뻣함), 두세 줄이 미세하게 달라 맥놀이가 생기고, 처음엔 빨리 나중엔 천천히 사그라든다
 for(let h=1;h<=K;h++){
  const fh=f*h*Math.sqrt(1+B*h*h),
  am=Math.abs(Math.sin(h*Math.PI*.121))/Math.sin(Math.PI*.121)/h**1.55*Math.exp(-h*(m-38)/330),
  d1=(1.5+h*.55)*2**((m-60)/20),
  d2=d1*.24;
  for(const[c,g]of[[-.35,.52],[.42,.48]]){
   const w=2*Math.PI*fh*2**(c/1200)/sr,co=2*Math.cos(w),ph=r()*6.28;
   let y1=Math.sin(ph-w),y2=Math.sin(ph-2*w),e1=.68,e2=.32;
   const k1=Math.exp(-d1/sr),k2=Math.exp(-d2/sr);
   for(let i=0;i<n;i++){const y=co*y1-y2;y2=y1;y1=y;o[i]+=y*am*g*(e1+e2);e1*=k1;e2*=k2}
  }
 }
 // 해머가 줄을 때리는 짧고 부드러운 소리
 let l=0;
 for(let i=0;i<sr*.045;i++){l+=.09*((r()*2-1)-l);o[i]+=l*.5*Math.exp(-i/sr*95)}
 const at=sr*.0035;
 for(let i=0;i<at;i++)o[i]*=i/at;
 const tl=sr*.5;
 for(let i=0;i<tl;i++)o[n-1-i]*=i/tl;
 return o
}
async function piano(){
 if(pno)return pno;
 const sr=24000,
 q=.86,
 bar=q*3,
 N=36,
 L=bar*N,
 o=new OfflineAudioContext(2,Math.ceil(sr*(L+6)),sr),
 r=rnd(19),
 bus=o.createGain(),
 dry=o.createGain(),
 wet=o.createGain(),
 cv=o.createConvolver(),
 n=sr*2.4|0,
 ir=o.createBuffer(2,n,sr);
 for(let c=0;c<2;c++){
  const y=ir.getChannelData(c);
  let l=0;
  for(let i=0;i<n;i++){const t=i/sr;l+=(.55*Math.exp(-t*1.5)+.05)*((r()*2-1)-l);y[i]=l*Math.exp(-t*2.7)*Math.min(1,t/.012)}
 }
 cv.buffer=ir;
 dry.gain.value=.8;
 wet.gain.value=.34;
 bus.connect(dry).connect(o.destination);
 bus.connect(cv).connect(wet).connect(o.destination);
 const bk=new Map(),
 nt=async(t,m,v,ln)=>{
  if(!bk.has(m)){const s=strike(m,sr,m<50?6:4.6),b=o.createBuffer(1,s.length,sr);b.copyToChannel(s,0);bk.set(m,b);await new Promise(k=>setTimeout(k))}
  t=Math.max(.01,t+(r()-.5)*.028);
  const s=o.createBufferSource(),g=o.createGain(),f=o.createBiquadFilter(),p=o.createStereoPanner();
  s.buffer=bk.get(m);
  f.type='lowpass';
  f.frequency.value=700+v*5200+(m-50)*18;
  f.Q.value=.3;
  p.pan.value=(m-64)/70;
  v*=.92+r()*.16;
  g.gain.setValueAtTime(v,t);
  g.gain.setValueAtTime(v,t+ln);
  g.gain.setTargetAtTime(0,t+ln,.22);
  s.connect(f).connect(g).connect(p).connect(bus);
  s.start(t);
  s.stop(Math.min(t+ln+1.6,L+5.9))
 };
 // 왼손: 첫 박 낮은 음, 둘째 박 화음. 두 화음이 번갈아 나온다
 const MEL={5:[[1,78],[2,81]],6:[[0,79],[1,78],[2,73]],7:[[0,71],[1,73],[2,74]],8:[[0,69,3]],9:[[0,66,11]]};
 for(let b=1;b<=N;b++){
  const T=(b-1)*bar,ph=1+.05*Math.sin(b/4*Math.PI),od=b%2,ls=od?43:38,cd=od?[59,62,66]:[57,61,66];
  await nt(T,ls,.34*ph,bar*1.05);
  for(const[i,m]of cd.entries())await nt(T+q+i*.012,m,.19*ph,bar*.92)
 }
 for(const[s,v]of[[0,.44],[8,.4],[20,.46],[28,.36]])for(const k in MEL)for(const[t,m,ln=1.15]of MEL[k]){const T=(s+ +k-1)*bar+t*q;if(T<L-.1)await nt(T+.012,m,v*(m>78?1.08:1),q*ln)}
 const R=await o.startRendering(),e=Math.round(L*sr),B2=ac().createBuffer(2,e,sr);
 let mx=0;
 for(let c=0;c<2;c++){
  const x=R.getChannelData(c),y=B2.getChannelData(c);
  for(let i=0;i<e;i++)y[i]=x[i];
  for(let i=e;i<x.length;i++)y[i-e]+=x[i];
  for(let i=0;i<e;i++)mx=Math.max(mx,Math.abs(y[i]))
 }
 for(let c=0;c<2;c++){const y=B2.getChannelData(c);for(let i=0;i<e;i++)y[i]*=.62/mx}
 return pno=B2
}
function noise(c,fire){
 const n=c.sampleRate*4,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);
 let l=0;
 for(let i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;a[i]=fire?l*1.6:l*.9+(Math.random()*2-1)*.05}
 if(fire)for(let k=0;k<26;k++){const s=Math.random()*(n-900)|0,v=.15+Math.random()*.4;for(let i=0;i<700;i++)a[s+i]+=(Math.random()*2-1)*v*Math.exp(-i/90)}
 return b
}
// 잔잔한 비: 멀리서 오는 부드러운 빗소리가 천천히 숨 쉬고, 가까이에 작은 물방울이 드문드문, 처마에서 가끔 톡 떨어진다
function rainS(c){
 const sr=c.sampleRate,L=sr*28,f=sr*2,n=L+f,b=c.createBuffer(2,L,sr),R=Math.random;
 const X=[0,1].map(k=>{
  const a=new Float32Array(n);
  let p=0,q=0,h=0;
  for(let i=0;i<n;i++){const w=R()*2-1,t=i/L*Math.PI*2;p+=(w-p)*.13;q+=(p-q)*.13;h+=(q-h)*.012;a[i]=(q-h)*.2*(.8+.13*Math.sin(t*2+k)+.07*Math.sin(t*5+k*2))}
  return a
 });
 const drop=(at,hz,len,v,pan)=>{
  const o=at*sr|0,m=len*6*sr|0;
  let ph=0;
  for(let i=0;i<m&&o+i<n;i++){
   const t=i/sr;
   ph+=Math.PI*2*hz*(1+.25*t/len/6)/sr;
   const s=Math.sin(ph)*Math.exp(-t/len)*Math.min(1,t*700)*v;
   X[0][o+i]+=s*(1-pan);
   X[1][o+i]+=s*pan
  }
 };
 for(let t=.1;t<29.5;t+=.1+R()*.34)drop(t,650+R()*900,.007+R()*.008,.008+R()*.016,.2+R()*.6);
 for(let t=1;t<29;t+=1.5+R()*2.6){const z=430+R()*260,p=.3+R()*.4;drop(t,z,.022,.045+R()*.025,p);if(R()<.4)drop(t+.13,z*1.35,.014,.018,p)}
 for(const k of[0,1]){
  const y=b.getChannelData(k),a=X[k];
  for(let i=0;i<L;i++)y[i]=a[i];
  for(let i=0;i<f;i++){const q=i/f*Math.PI/2;y[i]=a[i]*Math.sin(q)+a[L+i]*Math.cos(q)}
 }
 return b
}
// 배경 소리를 창밖 날씨에 맞춘다
const ambNow=()=>{const v=S.opt.amb||'auto';return v!='auto'?v:({rain:'rain',storm:'storm',clear:'breeze',few:'breeze'}[skyNow()]||'wind')};
function air(c,v){
 const sr=c.sampleRate,L=sr*24,f=sr*2,a=new Float32Array(L+f),b=c.createBuffer(1,L,sr),y=b.getChannelData(0),wet=v=='storm';
 let l=0,q=0,th=0;
 for(let i=0;i<L+f;i++){
  const w=Math.random()*2-1,t=i/sr*Math.PI*2/24;
  l=(l+.02*w)/1.02;
  q+=(w-q)*.12;
  let s=wet?l*.5+q*.075:(l*1.3+q*.12)*(.5+.28*Math.sin(t*2+1)+.2*Math.sin(t*5));
  if(wet){const T=(i/sr)%24-9;if(T>0&&T<7){th+=(w-th)*.012;s+=th*5*Math.min(1,T*5)*Math.exp(-T*.65)*(1+.6*Math.sin(T*9)*Math.sin(T*3.7))}}
  a[i]=s
 }
 for(let i=0;i<L;i++)y[i]=a[i];
 for(let i=0;i<f;i++){const k=i/f*Math.PI/2;y[i]=a[i]*Math.sin(k)+a[L+i]*Math.cos(k)}
 return b
}
/* 몇십 초짜리 배경 소리를 만드는 동안 화면이 멈칫하지 않게, 따로 떨어진 일꾼(Worker)에게 시킨다. 일꾼을 못 쓰는 곳에서는 바로 만든다 */
// 실제 주소의 보안 설정이 eval을 막으므로, 만드는 함수의 글을 일꾼 파일에 통째로 적어 보낸다
let sndW=1;
function sndMk(c,f,v){
 if(f==orgel&&ob)return ob;
 if(!sndW)return f(c,v);
 let u,w;
 return new Promise((ok,no)=>{
  u=URL.createObjectURL(new Blob([`let ob;const rnd=${rnd},f=${f};onmessage=({data:[v,sampleRate]})=>{const b=f({sampleRate,createBuffer:(n,L)=>{const d=Array.from({length:n},()=>new Float32Array(L));return{d,getChannelData:k=>d[k]}}},v);postMessage(b.d,b.d.map(q=>q.buffer))}`],{type:'text/javascript'}));
  w=new Worker(u);
  w.onmessage=e=>ok(e.data);
  w.onerror=no;
  w.postMessage([v,c.sampleRate])
 }).then(d=>{
  const b=c.createBuffer(d.length,d[0].length,c.sampleRate);
  d.forEach((q,i)=>b.copyToChannel(q,i));
  return f==orgel?ob=b:b
 }).catch(()=>{sndW=0;return f(c,v)}).finally(()=>{w?.terminate();URL.revokeObjectURL(u)})
}
let mst,play={},sndN=0,sndQ=0;
// opt.sr: 쉴 때도 음악과 배경을 낸다. 소리를 고르면 켜진다. sndPv: 쉬는 중에 바늘 소리를 켜 보면 창이 열린 동안만 들려준다
let sndPv=0;
const sndPk=()=>!!sndPv&&!!$('#sheet').open&&!!$('#snds');
const sndOn=()=>!!S.timer||!!S.opt.sr||sndPk();
// 앱을 새로 켠 뒤에는 화면을 한 번 눌러야 소리를 낼 수 있다
addEventListener('pointerup',()=>{if(S.opt.sr&&!S.timer)sound()},{once:true});
const setVol=()=>{if(mst)mst.gain.setTargetAtTime((S.opt.vol??60)/60,ac().currentTime,.05)};
// 음악 한 겹, 배경 한 겹을 따로 튼다. 바뀔 때는 부드럽게 겹쳐 넘어간다
// 진짜 녹음 (freesound, CC0). 앞뒤를 겹쳐 이어서 끊김 없이 돈다
const recs={};
let recBad=false;
const rec=(c,n)=>recs[n]||=recGet(c,n).catch(e=>{delete recs[n];throw e});
async function recGet(c,n){
 const x=await(await fetch(n+'.m4a?v='+({knit:'a737e',fire:'5fabc'}[n]||23))).arrayBuffer(),
 b=await new Promise((ok,no)=>c.decodeAudioData(x,ok,no)),
 d=b.getChannelData(0),
 sr=b.sampleRate,
 h=sr*.12|0,
 f=sr*1.5|0,
 L=d.length-2*h-f,
 o=c.createBuffer(1,L,sr),
 y=o.getChannelData(0);
 y.set(d.subarray(h,h+L));
 for(let i=0;i<f;i++){const k=i/f*Math.PI/2;y[i]=d[h+i]*Math.sin(k)+d[h+L+i]*Math.cos(k)}
 return o
}
async function sound(){
 const my=++sndN,
 on=sndOn()&&!(typeof dvOff!='undefined'&&dvOff),
 want={
  mus:on&&(S.timer||S.opt.sr)?S.opt.mus||'piano':'none',
  amb:typeof dvOff!='undefined'&&dvOff?'none':tab=='town'&&(T.camp!=null||T.amb)?(S.opt.cq?'none':campNow()):on&&(S.timer||S.opt.sr)?ambNow():'none',
  clk:on&&(S.timer||sndPk())&&S.opt.clk!==false?'knit':'none'
 };
 sndQ=want.mus!='none'||want.amb!='none'||want.clk!='none';
 aud();
 if(want.mus=='none'&&want.amb=='none'&&want.clk=='none'&&!play.mus&&!play.amb&&!play.clk)return;
 try{
  const c=ac();
  if(!mst){mst=c.createGain();mst.gain.value=(S.opt.vol??60)/60;mst.connect(c.destination)}
  // 바늘 소리는 받아 와야 해서 맨 뒤. 음악과 배경이 그걸 기다리지 않게
  for(const k of['amb','mus','clk']){
   if(play[k]?.id==want[k])continue;
   if(play[k]){const{s,g}=play[k];g.gain.setTargetAtTime(0,c.currentTime,.25);s.stop(c.currentTime+1.4);play[k]=null}
   const v=want[k];
   if(v=='none')continue;
   let real=v=='knit'||v=='fire',b=null;
   if(real)try{b=await rec(c,v);if(v=='knit')recBad=false}catch(e){real=false;if(v=='knit'){recBad=true;continue}}
   b=b||await(v=='piano'?piano():v=='box'?sndMk(c,orgel):/lake|night|birds|bell/.test(v)?sndMk(c,placeS,v):/breeze|wind|storm|snow/.test(v)?sndMk(c,air,v):v=='rain'?sndMk(c,rainS):sndMk(c,noise,v=='fire'));
   if(my!=sndN)return;
   const s=c.createBufferSource(),g=c.createGain();
   s.buffer=b;
   s.loop=true;
   g.gain.value=0;
   const at=real?Math.random()*b.duration:0;
   g.gain.setTargetAtTime(real?{knit:.42,fire:.75}[v]:{piano:.55,box:.34,rain:.8,fire:.45,storm:.5,wind:.5,breeze:.26,snow:.42,lake:.6,night:.8,birds:.8,bell:.8}[v],c.currentTime,.5);
   if(k=='clk'){const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=3200;s.connect(f).connect(g)}else if(k=='amb'&&!real){
    const f=c.createBiquadFilter();
    f.type='lowpass';
    f.frequency.value={fire:2600,wind:900,breeze:700,snow:800,lake:1500,night:9000,birds:9000}[v]||3800;
    s.connect(f).connect(g)
   }else s.connect(g);
   g.connect(mst);
   s.start(0,at);
   play[k]={id:v,s,g,v0:{fire:.75,rain:.8,storm:.5,wind:.5,breeze:.26,snow:.42,lake:.6,night:.8,birds:.8,bell:.8}[v]};
   if(k=='amb')ambVol()
  }
 }catch(e){}
}
// 바늘 소리: 대나무 바늘 두 개가 부딪는 소리와 실이 스치는 소리를 여러 벌 만들어 두고 그때그때 다르게 쓴다
let kit;
function clacks(c){
 if(kit)return kit;
 const sr=c.sampleRate,r=rnd(Date.now()&65535),mk=(sec,fn)=>{const b=c.createBuffer(1,sr*sec|0,sr);fn(b.getChannelData(0));return b};
 const wood=hi=>mk(.12,a=>{
  const bs=(hi?1240:930)*(.94+r()*.12),
  md=[[1,1,30],[2.41,.55,48],[3.9,.3,75],[5.7,.16,110]].map(([k,g,d])=>[2*Math.PI*bs*k*(.985+r()*.03)/sr,g*(.7+r()*.6),d*(.85+r()*.3),r()*6.28]),
  two=r()<.45?(.011+r()*.012)*sr|0:0;
  let l=0;
  const hit=(o,v)=>{
   for(let i=0;i+o<a.length;i++){
    const t=i/sr;
    let y=0;
    for(const[w,g,d,p]of md)y+=Math.sin(w*i+p)*g*Math.exp(-t*d*2.3);
    l+=.5*((r()*2-1)-l);
    y+=l*1.1*Math.exp(-t*900);
    a[i+o]+=y*v*Math.min(1,i/(sr*.0004))*.3
   }
  };
  hit(0,1);
  if(two)hit(two,.45)
 });
 const rub=()=>mk(.32,a=>{
  let l=0,h=0;
  for(let i=0;i<a.length;i++){const u=i/a.length,w=r()*2-1;l+=.35*(w-l);h+=.06*(l-h);a[i]=(l-h)*Math.sin(Math.PI*u)**1.6*(.75+.25*Math.sin(i/sr*2*Math.PI*(23+u*9)))}
 });
 return kit={hi:Array.from({length:7},()=>wood(1)),lo:Array.from({length:7},()=>wood(0)),rub:Array.from({length:4},rub)}
}
function clack(w){
 try{
  const c=ac();
  if(!mst)return;
  const K=clacks(c)[w],s=c.createBufferSource(),g=c.createGain(),p=c.createStereoPanner();
  s.buffer=K[Math.random()*K.length|0];
  s.playbackRate.value=.96+Math.random()*.08;
  g.gain.value=(w=='rub'?.035:.06)*(.6+Math.random()*.55);
  p.pan.value=w=='rub'?.18:(Math.random()-.5)*.25;
  s.connect(g).connect(p).connect(mst);
  s.start(c.currentTime+Math.random()*.02)
 }catch(e){}
}
let lu=0;
// 녹음한 바늘 소리를 못 쓸 때만 필요한 타이머다. 쓸 때만 0.03초마다 돌고, 아닐 때는 0.5초마다 살피기만 한다
let ckLp=0;
function ckLoop(){
 let on=0;
 try{
 on=recBad&&S.opt.clk!==false&&!document.hidden&&(S.timer||sndPk());
 if(on){
 if(!mst){const c=AC;if(!c)return;mst=c.createGain();mst.gain.value=(S.opt.vol??60)/60;mst.connect(c.destination)}
 const u=stitch(performance.now()/1000,!!S.timer).u;
 if(lu<.16&&u>=.16&&u<.5)clack('hi');
 if(lu<.34&&u>=.34&&u<.7)clack('rub');
 if(lu<.8&&u>=.8)clack('lo');
 lu=u
 }
 }finally{ckLp=document.hidden?0:setTimeout(ckLoop,on?30:500)}
}
ckLp=setTimeout(ckLoop,30);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!ckLp)ckLp=setTimeout(ckLoop,0)});
function sndSheet(){
 const o=S.opt;
 // 처음 상태를 적어 둔다. 음악이나 배경을 바꿔도 효과음 스위치가 따라 바뀌지 않게
 o.fx??=fxOn();
 sndPv=0;
 ac();
 sheet(`<div id="snds"><h2>Sound</h2><p class="muted sbt">Tap one to play it. It keeps playing after you close this.</p><div class="grp">${grw('Music','',pick('opt.mus',o.mus||'piano',[['none','None'],['piano','Piano'],['box','Music box']]))}${grw('Background sound','',pick('opt.amb',o.amb||'auto',[['auto','Weather'],['rain','Rain'],['fire','Fire'],['none','None']]))}${swr('opt.sr',!!o.sr,'Play while resting too','Off: plays only while you knit')}</div><div class="grp">${swr('opt.clk',o.clk!==false,'Needle sounds','Soft clicks while you knit')}${swr('opt.tick',o.tick,'Tap sound when counting rows')}${swr('opt.fx',fxOn(),'Little sound effects','Doors, footsteps, finds and notes')}</div><div class="grp"><label class="gr vol"><b>Volume</b><input type="range" min="5" max="120" value="${o.vol??60}" data-vol="1"></label>${navigator.audioSession?swr('opt.loud',o.loud,'Play in silent mode','Turning this on stops sound from other apps'):''}</div><button class="btn main wd" data-a="close">OK</button></div>`);
 sound()
}
$('#sheet').addEventListener('close',()=>{sndPv=0;sound()});
/* ---------- 작은 효과음: 문, 발소리, 줍기, 쪽지, 가구. 음원 없이 직접 만든다 ---------- */
// 음악, 배경, 바늘 소리를 다 꺼 두고 조용히 쓰던 사람에게는 처음부터 꺼져 있다
const fxOn=()=>!!(S.opt.fx??!(S.opt.mus=='none'&&S.opt.amb=='none'&&S.opt.clk===false));
const fxB={},fxT={};
let fxL=0;
// 바람 소리처럼 거친 소리 한 줌: at 시작, d 길이, lo hi 낮은 소리와 높은 소리를 얼마나 남기나, v 크기
function fxN(a,sr,at,d,lo,hi,v,pw=1.4){
 let k=0,l=0,h=0;
 const o=at*sr|0,n=d*sr|0;
 for(let i=0;i<n&&o+i<a.length;i++){const w=Math.random()*2-1;k+=hi*(w-k);l+=hi*(k-l);h+=lo*(l-h);a[o+i]+=(l-h)*Math.sin(Math.PI*(i/n)**.6)**pw*v}
}
// 두드리는 소리: m [높이, 크기, 빨리 사그라드는 정도] 여러 개
function fxM(a,sr,at,m,v){
 const o=at*sr|0,k=.985+Math.random()*.03;
 for(const[f,g,d]of m){const w=2*Math.PI*f*k/sr;for(let i=0;o+i<a.length;i++){const e=Math.exp(-i/sr*d);if(e<.001)break;a[o+i]+=Math.sin(w*i)*g*e*v*Math.min(1,i/(sr*.0008))}}
}
// 오르골 한 음: 배경 음악 오르골과 같은 소리. s 는 솔에서 몇 칸 위인지
function fxO(a,sr,at,s,v){
 const o=at*sr|0,w=2*Math.PI*392*2**(s/12)/sr;
 for(let i=0;o+i<a.length;i++){const t=i/sr;a[o+i]+=Math.min(1,i/90)*Math.exp(-t*4.2)*(Math.sin(w*i)+.28*Math.sin(w*3.01*i)*Math.exp(-t*7))*v}
}
// 물방울처럼 휙 올라가는 소리
function fxG(a,sr,at,d,f0,f1,v){
 const o=at*sr|0,n=d*sr|0;
 let p=0;
 for(let i=0;i<n&&o+i<a.length;i++){const u=i/n;p+=2*Math.PI*(f0+(f1-f0)*u*u)/sr;a[o+i]+=Math.sin(p)*Math.sin(Math.PI*u**.5)*v}
}
// 이름: [길이, 크기, 만드는 법, 다시 나기까지 쉬는 시간]
const FX={
 // 걷기: 풀밭은 사박, 마루는 톡
 step:[.12,.05,(a,r)=>{fxN(a,r,0,.075,.04,.22,1);fxN(a,r,.03,.06,.1,.35,.35)},200],
 floor:[.14,.05,(a,r)=>{fxM(a,r,0,[[150,1,48],[290,.45,75],[640,.16,130]],.7);fxN(a,r,0,.03,.1,.4,.25)},200],
 // 문: 들어갈 때는 빗장과 문종, 나갈 때는 빗장만
 door:[1,.075,(a,r)=>{fxM(a,r,0,[[240,1,40],[610,.5,65],[1320,.2,120]],.6);fxM(a,r,.1,[[190,1,34],[480,.4,60]],.7);fxO(a,r,.2,16,.4);fxO(a,r,.33,12,.34)},900],
 out:[.35,.07,(a,r)=>{fxM(a,r,0,[[230,1,40],[590,.5,65],[1250,.2,120]],.6);fxM(a,r,.13,[[165,1,30],[410,.4,55]],.9)},900],
 bell:[1.2,.07,(a,r)=>{fxO(a,r,0,16,.6);fxO(a,r,.26,12,.55)},3e3],
 // 줍기, 기쁜 일
 pick:[.7,.07,(a,r)=>{fxG(a,r,0,.075,360,860,.8);fxO(a,r,.07,12,.4)},120],
 win:[1.5,.085,(a,r)=>[0,4,7,12].forEach((s,i)=>fxO(a,r,i*.1+(i==3?.03:0),s,.42)),900],
 big:[2.6,.1,(a,r)=>{[0,4,7,12,16,19].forEach((s,i)=>fxO(a,r,i*.11,s,.36));[0,7,12,16].forEach(s=>fxO(a,r,.86,s,.28))},1500],
 // 종이: 수업 장면과 도안을 넘길 때
 page:[.24,.045,(a,r)=>{fxN(a,r,0,.1,.2,.5,.6);fxN(a,r,.06,.16,.14,.4,1,2)},110],
 // 가구: 들 때는 톡, 놓을 때는 턱
 lift:[.12,.045,(a,r)=>{fxM(a,r,0,[[430,1,62],[960,.35,110]],.7);fxN(a,r,.02,.07,.1,.4,.3)},90],
 put:[.2,.08,(a,r)=>{fxM(a,r,0,[[135,1,34],[285,.55,55],[880,.16,130]],.9);fxN(a,r,0,.035,.08,.4,.35)},90],
 away:[.2,.05,(a,r)=>fxN(a,r,0,.18,.1,.34,1,1.8),90],
 // 우편함과 쪽지
 box:[.4,.05,(a,r)=>{fxM(a,r,0,[[640,.8,38],[1210,.7,34],[2310,.35,52]],.6);fxM(a,r,.09,[[520,.6,46],[980,.5,44]],.5)},400],
 post:[.55,.055,(a,r)=>{fxN(a,r,0,.17,.16,.42,.9,2);fxM(a,r,.2,[[600,.8,40],[1150,.6,38],[2200,.25,60]],.6)},400],
 mail:[1,.07,(a,r)=>{fxO(a,r,0,7,.5);fxO(a,r,.14,12,.5)},1500],
 // 말풍선: 내 말은 조금 높게, 다른 사람 말은 낮고 작게
 pop:[.09,.055,(a,r)=>fxG(a,r,0,.07,470,760,1),120],
 popo:[.1,.035,(a,r)=>fxG(a,r,0,.08,330,500,1),350],
 // 안 될 때, 앉을 때, 찻잔
 no:[.5,.06,(a,r)=>{fxM(a,r,0,[[220,1,15],[880,.18,40]],.7);fxM(a,r,.14,[[185,1,13],[740,.16,38]],.7)},700],
 sit:[.26,.075,(a,r)=>{fxN(a,r,0,.22,.01,.07,2.4);fxN(a,r,.03,.12,.08,.3,.25)},300],
 cup:[.5,.03,(a,r)=>{fxM(a,r,0,[[2090,.8,16],[3480,.5,26],[5570,.25,42]],.6);fxM(a,r,.07,[[2150,.4,20],[3560,.25,30]],.5)},250]
};
// 같은 소리를 세 벌 만들어 두고 돌려 쓴다. 크기는 가장 큰 곳을 1로 맞춘다
function fxBuf(c,k){
 const L=fxB[k]||=[];
 if(L.length<3){
  const sr=c.sampleRate,[d,,f]=FX[k],b=c.createBuffer(1,d*sr|0,sr),a=b.getChannelData(0),z=Math.min(a.length,sr*.02|0);
  f(a,sr);
  let m=0;
  for(let i=0;i<z;i++)a[a.length-1-i]*=i/z;
  for(const x of a)m=Math.max(m,Math.abs(x));
  if(m)for(let i=0;i<a.length;i++)a[i]/=m;
  L.push(b);
  return b
 }
 return L[Math.random()*3|0]
}
function fx(k){
 const q=FX[k],n=performance.now();
 // 말로 세는 동안에는 마이크가 듣지 않게, 모임터 소리를 꺼 두면 마을도 조용하게
 if(!q||!fxOn()||document.hidden||typeof VO!='undefined'&&VO.on||S.opt.cq&&tab=='town'&&!$('#sheet').open)return;
 if(n-(fxT[k]??-1e5)<q[3]||k=='win'&&n-(fxT.big??-1e5)<1500)return;
 // 화면을 한 번도 안 만졌으면 폰이 소리를 막는다
 if(!AC&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;
 fxT[k]=fxL=n;
 try{
  const c=ac(),go=()=>{
   // 뒤늦게 켜졌으면 지나간 소리는 내지 않는다
   if(performance.now()-n>600||document.hidden)return;
   if(!mst){mst=c.createGain();mst.gain.value=(S.opt.vol??60)/60;mst.connect(c.destination)}
   const s=c.createBufferSource(),g=c.createGain();
   s.buffer=fxBuf(c,k);
   s.playbackRate.value=q[0]<.4?.95+Math.random()*.1:1;
   g.gain.value=q[1]*(q[0]<.2?.8+Math.random()*.4:1);
   s.connect(g).connect(mst);
   s.start()
  };
  aud();
  c.state=='running'?go():c.resume().then(go).catch(()=>{})
 }catch(e){}
}
// 마을에서 걸을 때: 통통 뛰는 그림이 땅에 닿는 순간마다 사박
let fxK=0;
const fxStep=t=>{const k=Math.floor(t/95/Math.PI);if(k!=fxK){fxK=k;fx('step')}};
// 아무 소리도 안 나면 소리 장치를 쉬게 해서 배터리를 아낀다. 알람 때문에 붙잡아 둬야 하는 폰(alHold: 아이폰·컴퓨터)이면 그대로 둔다
setInterval(()=>{
 if(AC?.state!='running')return;
 // 앱이 안 보이는 동안 쉬어도 되게 바뀌었으면(화면 끄고 세기가 끝남 등) 그때 쉰다
 if(acRest())return void AC.suspend().catch(()=>{});
 if(sndQ||play.mus||play.amb||play.clk||performance.now()-Math.max(fxL,tkL)<9e3||typeof VO!='undefined'&&VO.on||alL||alBusy()||alHold())return;
 AC.suspend().catch(()=>{})
},5e3);
/* ---------- 방 ---------- */
/* 손님들: 지금은 앱 속 친구들. 시각에 따라 드나들고 그만큼 떠 나간다.
   나중에 진짜 사람을 앉히려면 guests()가 같은 모양({seat,name,k,c,y,s,acc,what,goal,row,min})을 서버에서 받아 돌려주면 된다 */
const NAMES='Tofu Barley Bean Mocha Mochi Spud Salt Walnut Magnolia Chestnut Cloud Yuzu Summer Panpan Peep Button Sunset Latte Cotton Acorn Dumpling Haru Bomi Sesame Milky Butter Plum Merry Wiggle Fluffy Lime Dallae Clover Cherry Cheese Tori Star Toasty Jelly Peachy Coco Grassy Dawn Tangy Popo'.split(' ');
const FURK={
 hamster:['#F0C98C','#B9784A','#F6E3C5'],
 cat:['#A0A3B0','#E8A25C','#F6E3C5','#8B5B40'],
 rabbit:['#F8E8D0','#B9A79A','#E9C6A0'],
 bear:['#B9784A','#D9A066','#8B5B40'],
 dog:['#E5B07A','#C48A5A','#F6E3C5'],
 giraffe:['#F0C060'],
 fox:['#E8884A','#DB7340'],
 panda:['#ffffff'],
 chick:['#F9D968','#FBE69A'],
 sheep:['#F8F0E2','#C9A98C'],
 penguin:['#4A5A78'],
 pig:['#F6B3B0'],
 frog:['#93BF66'],
 koala:['#A3A8B8'],
 hog:['#8A6248']
};
const YP=['#E59AA0','#F0C878','#8FB3CC','#A9C09A','#C79BC4','#F0B48C','#FFF3DF','#D9727F'],
CP=['#8FAFC9','#D98891','#93B08C','#E8B968','#B79CCB','#E8A07C','#7FA9A3','#F3E3C8'],
WH=[['baby blanket',180],['cable scarf',220],['dog sweater',96],['net bag',74],['gloves',60],['teddy bear',110],['bucket hat',52],['six coasters',30],['very long scarf',420],['pair of socks',88],['Shawl',150],['pouch',44],['leg warmers',90],['lunch bag',64],['mini hat',28],['patchwork blanket',240],['cardigan',200],['keyring',18],['Vest',130],['doll clothes',36]];
const GUESTS=NAMES.map((n,i)=>{
 const ks=Object.keys(FURK),k=ks[i*7%15],r=rnd(i*53+17);
 r();
 return{
  name:n,
  k,
  c:FURK[k][(i/15|0)%FURK[k].length],
  y:YP[r()*8|0],
  s:CP[(i*3+(i/8|0))%8],
  acc:['','hat','','ribbon','muff','','flower','glass','beret',''][(i*3+(i/10|0))%10],
  what:WH[i*3%20][0],
  goal:WH[i*3%20][1]
 }
});
// 뜨친이 먼저 앉고, 남는 자리에는 나와도 뜨친과도 다른 아이가 온다. 한 사람은 84분쯤 앉아 있고, 자리마다 바뀌는 때가 다르다
const SLOT=84*6e4;
const tgN=()=>{const v=S.room.crowd;return Math.min(!v?0:v<9?2:v<13?3:6,tgLow()?4:6)};
function guests(t=Date.now()){
 const N=tgN(),
 me=dMap(kk(S.me.kind)),
 has=new Set,
 pal=[];
 for(const p of S.pals){const k=dMap(p.k);if(!has.has(k)){has.add(k);pal.push({k:p.k,name:p.n,me:k==me})}}
 pal.sort((a,b)=>a.me-b.me);
 const rest=DOOS.filter(d=>d[0]!=me&&!has.has(d[0])).map(d=>({k:d[0],name:d[1]})),
 seats=N==3&&!tgLow()?[0,1,4]:[0,1,2,3,4,5].slice(0,N),
 o=[];
 // L을 R자리에 차례로 앉힌다. 한 명이 일어나면 그 자리에 다음 사람이 온다. 올 사람이 더 없으면 잠깐 비었다가 다시 온다
 const sit=(L,at,gap)=>{
  const R=at.length;
  if(!R||!L.length)return;
  const st=SLOT/R,g0=Math.floor(t/st);
  for(let a=g0;a<g0+R;a++){
   const u=L[a%L.length],m=(t-(a-R+1)*st)/6e4;
   if(a>=g0+L.length||gap&&m<1)continue;
   const s=at[a%R],i=DOOS.findIndex(d=>d[0]==dMap(u.k)),g=GUESTS[i==6?36:(i<0?6+a%7:i)*7%45],/* 느린이(일곱째)는 아주 긴 목도리를 뜬다 */n=Math.floor(a/R),
   row=Math.min(g.goal,8+Math.floor(rnd(n*7+s*31+5)()*g.goal*.55)+Math.floor(m*.45));
   o.push({...g,k:u.k,name:u.name,y:YP[(s*3+(i<0?2:i))%8],seat:s,row,l:10+Math.round(row/g.goal*13)*2,min:Math.floor(m)+1})
  }
 };
 const p=Math.min(N,pal.length);
 sit(pal,seats.slice(0,p),0);
 sit(rest,seats.slice(p),rest.length<=N-p);
 return o.sort((a,b)=>a.seat-b.seat)
}
const near=()=>solo()?null:pickOne(guests());
const LINES=['I think I dropped a stitch… oh, never mind','Your tea\'s getting cold, take a sip','This yarn is so squishy','I like how quiet it is','One more row, then bed','What a pretty color','Shall we roll our shoulders?','I had to frog what I just did… sniff','Today\'s goal: ten rows!','What\'s everyone making?','I spent all day sorting yarn','I knit so well sitting here'];
const pickOne=a=>a[Math.random()*a.length|0];
function reply(m){
 m+=' '+m.replace(/\s/g,'');
 const p=cur(),
 R=[
  [/(?:힘들|지쳐|지친|피곤|아파|손목)|tired|exhausted|wrist|hurts|sore|achy/i,['Even one row is plenty today','Put it down for a bit and have some tea','Give your wrists a roll and rest a little']],
  [/(?:틀|풀|빠뜨|망)|frog|ripped|unravel|dropped|mistake|messedup|messed up|wrong/i,['I just frogged mine too. Let\'s start again together','It\'ll be even prettier the second time','Picking up stitches is a skill too']],
  [/(?:완성|다 떴|끝)|finished|done|complete/i,['Wow! Congrats on finishing!','Be sure to hang a photo on the wall']],
  [/(?:예쁘|귀여|좋)|pretty|cute|love|nice|beautiful/i,['Right? That made my day','Hehe, thank you']],
  [/(?:잘자|잘 자|갈게|바이|자야)|goodnight|good night|bye|seeyou|see you|gottago|gotta go|bedtime/i,['Take care, see you tomorrow','Sleep snug']],
  [/(?:뭐 ?떠|뭐해)|making|knitting|whatcha|workingon|working on/i,['My project right now: @','It\'s a @! Still a long way to go']],
  [/(?:안녕|하이|왔|ㅎㅇ)|hello|hiya|heythere|hey there|hithere|hi there|goodmorning|good morning|imhere|i'm here/i,['Welcome!','You\'re here? I kept your seat warm','Hello! What are you making today?']],
  [/ㅋ|ㅎㅎ/,['ㅋㅋㅋ','Haha, I laughed so hard I dropped a stitch']]
 ].find(x=>x[0].test(m));
 return pickOne(R?R[1]:[p?`${p.name} is already at ${p.rows}${(p.rows)==1&&U(p)!='cm'?' row':U(p)}`:'What will you make today?','Yes, exactly','Oh, I see','I was thinking the same thing','Let\'s take it slow'])
}
// soft: 손님이 지나가며 하는 말(11초마다)은 기록에만 넣고, 저장은 다음 저장 때 같이 한다.
// 예전에는 그 말 한마디마다 기록 전체를 다시 저장했고, 계정이 있으면 서버 백업까지 올라갔다
function chat(who,t,ts=Date.now(),soft){S.chat.push({w:who,t,ts});S.chat=S.chat.slice(-60);if(!soft)save();talk();const b=$('#clog');if(b){b.innerHTML=clog();b.scrollTop=1e6}}
function gsay(g,t,soft){if(!g)return;chat(g.name,t,undefined,soft);say(g.seat,t)}
const clog=()=>S.chat.map(c=>`<div class="c ${c.w=='me'?'me':''}">${c.w=='me'?'':`<b>${esc(c.w)}</b>`}<span>${esc(c.t)}</span></div>`).join('')||'<p class="muted">Want to say hi first?</p>';
function talk(){
 const e=$('.talk');
 if(!e)return;
 const q=$('.alone');
 if(q&&q.dataset.s!=solo()){
  q.dataset.s=solo();
  q.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${solo()?'<circle cx="8.500" cy="9" r="3.200"/><circle cx="16.500" cy="10" r="2.600"/><path d="M2.500 19q0-6 6-6t6 6M16 14.500q5-.5 5.500 4.500"/>':'<circle cx="12" cy="9" r="3.500"/><path d="M5 20q0-7 7-7t7 7"/>'}</svg>${solo()?'Together':'Be alone'}`;
 }
 if(solo()){e.hidden=false;e.dataset.a='twOut';e.innerHTML=`Go to Knitwood<small class="lvn" ${LV.n?'':'hidden'}>${lvSay()}</small>`;return}
 e.dataset.a='chat';
 const g=guests();
 if(!g.length){e.hidden=true;return}e.hidden=false;
 const l=S.chat.at(-1);
 e.innerHTML='Friends'
}
function catchup(){
 if(solo())return void setTimeout(()=>say('me',pickOne(['You\'re here? Let\'s knit a row','I was waiting for you','Nice and slow today too'])),1300);
 const g=guests();
 if(!g.length)return;
 const l=S.chat.at(-1)?.ts||0;
 if(Date.now()-l>10*6e4){
  const n=[...LINES].sort(()=>Math.random()-.5);
  for(let i=0;i<Math.min(3,g.length);i++)S.chat.push({w:g[i].name,t:n[i],ts:Date.now()-(4-i)*9e4});
  S.chat=S.chat.slice(-60);
  save()
 }
 setTimeout(()=>{const x=near();if(x)gsay(x,pickOne(['You\'re here? Come sit by me','Welcome!','You came again, so good to see you']))},1300)
}
let seatKey;
const sk=()=>guests().map(g=>g.name).join();
const seatOf=w=>w=='me'?solo()?{x:196,y:0,z:soloZ()}:(m=>({...m,y:-6-(tgH()-116)*m.z}))(tgMe()):tgAt(w);
/* 화면 크기에 맞춰 담요 끝선(E)을 정한다: 아래 카드와 버튼이 늘 한 화면에 들어오게 */
const G={k:1,E:384,H:700,T:64};
const landM=matchMedia('(min-width:640px) and (max-height:480px) and (orientation:landscape)');
function fit(){
 const r=$('.room'),L=landM.matches,cw=document.documentElement.clientWidth,W=L?Math.round(Math.max(304,Math.min(400,cw*.44))):Math.min(cw,480),H=Math.min(innerHeight,L?999:1000)-($('#tabs').offsetHeight||66),dh=dkH();
 G.k=W/390;G.H=H;
 // 긴 폰에서 남는 높이(56 까지)는 방을 비워 두지 않고 판에 준다: 방은 그만큼 올라가고 판의 단추가 커진다.
 // 한 줄 더 보일 때(.hx)도 같은 값을 쓴다: 도안 글이 생겨도 −1, 한 단, 쉬기의 크기와 높이가 그대로여야 한다.
 // 그 줄은 늘어난 자리를 먼저 쓰고 모자란 만큼만 판이 커진다(단추가 커진 몫은 ex 의 절반 남짓)
 const ex=L||innerHeight<=700?0:Math.round(Math.max(0,Math.min(56,H-dkB()-456*G.k))),d=ex?Math.max(dkB()+ex,Math.round(dh+ex*.7)):dh;
 // 담요 끝선: 판 위로 이름표와 늘어진 편물이 들어갈 64 를 남긴다
 G.E=L?H/G.k-62:Math.max(150,Math.min(430,(H-d)/G.k-64));
 if(!r)return;
 r.style.height=H+'px';
 r.style.setProperty('--dh',d+'px');
 r.style.setProperty('--ex',ex);
 L?r.style.setProperty('--rw',W+'px'):r.style.removeProperty('--rw');
 const b=r.querySelector('.talk');
 G.T=((b?.offsetHeight?b.offsetTop+b.offsetHeight:54)+5)/G.k;
 wallFit()
}
// 구운 내 그림에서 머리 꼭대기와 오른쪽 끝(그림 단위). 그림마다 한 번만 잰다
const artM=new WeakMap();
function artBox(a){
 let r=artM.get(a);
 if(r)return r;
 const c=document.createElement('canvas'),w=c.width=66,h=c.height=97,x=c.getContext('2d',{willReadFrequently:true});
 x.drawImage(a,0,0,a.width/3,a.height,0,0,w,h);
 const d=x.getImageData(0,0,w,h).data;
 let t=h,R=0;
 for(let y=0;y<h;y++)for(let i=0;i<w;i++)if(d[(y*w+i)*4+3]>40){if(y<t)t=y;if(i>R)R=i}
 r={top:BOX[1]+t*2,right:BOX[0]+R*2};
 artM.set(a,r);
 return r
}
function say(who,txt){
 const r=$('.room');
 if(!r||tab!='home'||view||who==null||who!='me'&&solo())return;
 const old=[...r.querySelectorAll('.bub')];
 old.filter(b=>b.dataset.w==who).forEach(b=>b.remove());
 old.slice(0,-1).forEach(b=>b.remove());
 const b=document.createElement('div');
 b.className='bub';
 b.dataset.w=who;
 b.textContent=txt;
 const s=seatOf(who),k=G.k,W=390*k;
 r.append(b);
 const w=b.offsetWidth,c=Math.min(W-w/2-8,Math.max(w/2+8,s.x*k));
 b.style.left=c+'px';
 b.style.top=Math.max(b.offsetHeight+(solo()?58:8),(G.E+s.y-118*s.z)*k)+'px';
 b.style.setProperty('--tx',Math.max(14,Math.min(w-14,s.x*k-c+w/2))+'px');
 if(solo()&&meArt){
  const m=artBox(meArt.fo),hd=(G.E-6+m.top*s.z*1.02)*k-9,up=G.T*k+2;
  if(hd-b.offsetHeight>=up)b.style.top=hd+'px';
  else{
   const L=(s.x+m.right*s.z+4)*k+6;
   b.classList.add('sd');
   b.style.maxWidth=Math.min(170,W-8-L)+'px';
   b.style.left=L+'px';
   b.style.top=Math.max(up-4,(G.E-6+m.top*s.z*.95)*k)+'px'
  }
 }
 setTimeout(()=>b.remove(),4200)
}
function hearts(w='me'){
 const r=$('.room');
 if(!r||calm.matches)return;
 const s=seatOf(w),k=G.k;
 for(let i=0;i<8;i++){
  const p=document.createElement('span');
  p.className='ht';
  p.textContent='♥';
  p.style.color=['#EE6F8C','#F6A68F','#F3C25A'][i%3];
  r.append(p);
  const x=s.x*k-10+Math.random()*50-25,y=(G.E+s.y-70*s.z)*k;
  p.animate([
   {transform:`translate(${x}px,${y}px) scale(.6)`,opacity:1},
   {transform:`translate(${x+Math.random()*60-30}px,${y-90-Math.random()*50}px) scale(1.4)`,opacity:0}
  ],{duration:1500+i*110,easing:'ease-out'}).onfinish=()=>p.remove()
 }
}
/* 삼성 인터넷 다크 모드는 SVG 그림의 색까지 바꾼다. 그래서 SVG를 이미지로 부르지 않고 선 하나하나를 캔버스에 직접 그린다 */
const INH=['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','stroke-dasharray','fill-opacity'];
async function bake(svg,w,h){
 const root=new DOMParser().parseFromString(svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '),'image/svg+xml').documentElement,
 c=document.createElement('canvas');
 c.width=Math.round(w);
 c.height=Math.round(h);
 const x=c.getContext('2d'),ids={},pics=new Map();
 for(const e of root.querySelectorAll('[id]'))ids[e.id]=e;
 for(const e of root.querySelectorAll('image')){const i=new Image();i.src=e.getAttribute('href');try{await i.decode();pics.set(e,i)}catch(_){}}
 const N=(e,k,d=0)=>{const v=e.getAttribute(k);return v==null?d:+v};
 const shape=e=>{
  const p=new Path2D;
  switch(e.localName){
   case'path':return new Path2D(e.getAttribute('d'));
   case'circle':p.arc(N(e,'cx'),N(e,'cy'),N(e,'r'),0,7);
   return p;
   case'ellipse':p.ellipse(N(e,'cx'),N(e,'cy'),N(e,'rx'),N(e,'ry'),0,0,7);
   return p;
   case'rect':{
    const rx=N(e,'rx');rx?p.roundRect(N(e,'x'),N(e,'y'),N(e,'width'),N(e,'height'),rx):p.rect(N(e,'x'),N(e,'y'),N(e,'width'),N(e,'height'));return p
   }case'polyline':return new Path2D('M'+e.getAttribute('points'))
  }
  return null
 };
 const ref=v=>ids[/#([^)]+)\)/.exec(v)?.[1]];
 const ink=(v,e)=>{
  if(!v.startsWith('url'))return v;
  const g=ref(v);
  if(!g)return'#000';
  const b=e.dataset?.bb||e.getAttribute('data-bb'),
  [X,Y,Q,H]=b?b.split(' ').map(Number):e.localName=='circle'?[N(e,'cx')-N(e,'r'),N(e,'cy')-N(e,'r'),2*N(e,'r'),2*N(e,'r')]:[N(e,'x'),N(e,'y'),N(e,'width'),N(e,'height')],
  q=g.localName=='radialGradient'?x.createRadialGradient(X+Q/2,Y+H/2,0,X+Q/2,Y+H/2,Q/2):x.createLinearGradient(X,Y,X+Q*N(g,'x2',1),Y+H*N(g,'y2',0));
  for(const s of g.children){
   const o=N(s,'stop-opacity',1),k=s.getAttribute('stop-color');
   q.addColorStop(N(s,'offset'),o<1?k+Math.round(o*255).toString(16).padStart(2,'0'):k)
  }
  return q
 };
 const box=(e,X,Y,Q,H)=>{
  const v=(e.getAttribute('viewBox')||`0 0 ${Q} ${H}`).split(/[ ,]+/).map(Number),s=Math.min(Q/v[2],H/v[3]);
  x.beginPath();
  x.rect(X,Y,Q,H);
  x.clip();
  x.translate(X+(Q-v[2]*s)/2-v[0]*s,Y+(H-v[3]*s)/2-v[1]*s);
  x.scale(s,s)
 };
 const go=(e,st,al)=>{
  const t=e.localName;
  if(/^(defs|clipPath|linearGradient|radialGradient|stop)$/.test(t))return;
  const s={...st};
  for(const k of INH){const v=e.getAttribute(k);if(v!=null)s[k]=v}
  al*=N(e,'opacity',1);
  x.save();
  const tf=e.getAttribute('transform');
  if(tf)for(const m of tf.matchAll(/(\w+)\(([^)]*)\)/g)){
   const n=m[2].trim().split(/[ ,]+/).map(Number);
   if(m[1]=='translate')x.translate(n[0],n[1]||0);
   else if(m[1]=='scale')x.scale(n[0],n[1]??n[0]);
   else if(m[1]=='rotate'){x.translate(n[1]||0,n[2]||0);x.rotate(n[0]*Math.PI/180);x.translate(-(n[1]||0),-(n[2]||0))}
  }
  const cp=e.getAttribute('clip-path');
  if(cp){const q=ref(cp);if(q)x.clip(shape(q.firstElementChild))}
  if(t=='svg'){if(e!=root)box(e,N(e,'x'),N(e,'y'),N(e,'width'),N(e,'height'));for(const k of e.children)go(k,s,al)}
  else if(t=='g')for(const k of e.children)go(k,s,al);
  else if(t=='image'){
   const i=pics.get(e);
   if(i){
    const Q=N(e,'width'),H=N(e,'height'),m=Math.min(i.naturalWidth/Q,i.naturalHeight/H);
    x.globalAlpha=al;
    x.drawImage(i,(i.naturalWidth-Q*m)/2,(i.naturalHeight-H*m)/2,Q*m,H*m,N(e,'x'),N(e,'y'),Q,H)
   }
  }
  else{
   const p=shape(e);
   if(p){
    if(s.fill!='none'){x.globalAlpha=al*+(s['fill-opacity']??1);x.fillStyle=ink(s.fill,e);x.fill(p)}
    if(s.stroke!='none'){
     x.globalAlpha=al;
     x.strokeStyle=ink(s.stroke,e);
     x.lineWidth=+s['stroke-width'];
     x.lineCap=s['stroke-linecap'];
     x.lineJoin=s['stroke-linejoin'];
     x.setLineDash(s['stroke-dasharray']?s['stroke-dasharray'].split(/[ ,]+/).map(Number):[]);
     x.stroke(p)
    }
   }
  }
  x.restore()
 };
 box(root,0,0,c.width,c.height);
 go(root,{fill:'#000',stroke:'none','stroke-width':1,'stroke-linecap':'butt','stroke-linejoin':'miter'},1);
 return c
}
// 브라우저가 색을 억지로 바꾸는지 알아본다: 아는 색을 SVG로 그려서 다시 읽어 본다. 바꾸면 처음부터 어두운 화면으로 간다
const isNight=()=>document.documentElement.classList.contains('night');
function setNight(){
 const f=localStorage.getItem('tteu-fd')=='1',w=isNight();
 document.documentElement.classList.toggle('night',f);
 if(w!=isNight()&&tab=='home'&&!view)draw()
}
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>probe());
async function probe(){
 try{
  const i=new Image();
  i.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="8" height="4"><rect width="4" height="4" fill="#2A211F"/><rect x="4" width="4" height="4" fill="#FFF6EA"/></svg>');
  await i.decode();
  const c=document.createElement('canvas');
  c.width=8;
  c.height=4;
  const x=c.getContext('2d',{willReadFrequently:true});
  x.drawImage(i,0,0);
  const p=x.getImageData(2,2,1,1).data,q=x.getImageData(6,2,1,1).data;
  localStorage.setItem('tteu-fd',Math.abs(p[0]-42)>24||Math.abs(q[0]-255)>24?'1':'0');
  setNight()
 }catch(e){}
}
/* 뒤로가기: 창과 도안을 한 겹씩 닫고, 지금 있는 탭의 첫 화면에서 멈춘다. 다른 탭으로 넘어가지 않는다.
   설치한 앱은 바닥에 한 겹(hG)을 늘 깔아 두어 뒤로 가기로 꺼지지 않는다. 브라우저에서는 첫 화면에서 평소처럼 나간다 */
const hG=()=>+isApp();
let hd=0,hWait=null,hBusy=false;
// 교실에서 다른 칸을 보고 있으면 뒤로 가기가 먼저 '준비' 칸으로 돌아온다
const edT=()=>bkMe?.[0]=='edu'?+([...document.querySelectorAll('.edk button')].findIndex(e=>e.getAttribute('aria-selected')=='true')>0):bkUp.some(q=>q[0]=='edu')?+((ED.v?ED.i:Math.max(0,EDU.findIndex(e=>!S.edu?.[e.i])))>=EDC[1][3]):0;
const obOn=()=>typeof obx!='undefined'&&!!obx&&!!obx.s&&!!$('#onb');
const layers=()=>hG()+!!$('#ring')?.open+obOn()+!!$('.chb')+($('#cp').open?1:0)+(tab=='town'&&T.camp!=null)+!!view+($('#sheet').open?1+bkUp.length+edT():0)+(typeof BC!='undefined'&&!!BC);
function nav(){
 $('#app').inert=!!view||typeof BC!='undefined'&&!!BC||!!RS;
 clearTimeout(hWait);
 if(hBusy)return;
 const n=layers();
 while(hd<n)history.pushState({d:++hd},'');
 if(hd>n)hWait=setTimeout(()=>{const m=layers();if(hd>m&&!hBusy){hBusy=true;history.go(m-hd);setTimeout(()=>{if(hBusy){hBusy=false;hd=history.state?.d||0}},600)}},250)
}
addEventListener('popstate',e=>{
 hd=e.state?.d||0;
 if(hBusy){hBusy=false;nav();return}clearTimeout(hWait);
 for(let i=0;i<9&&layers()>hd;i++){
  if($('#ring')?.open)alStop();
  else if($('#cp').open)$('#cp').close();
  else if($('#sheet').open){if(inRm()){shBk();nav();break}if(shBk()===1)break}
  else if(obOn()){WA.oBack();break}
  else if($('.chb'))tkShut();
  else if(BC)bcOff();
  else if(view)A.closeV();
  else if(T.camp!=null)campOut();
  else break
 }
 nav()
});
$('#sheet').addEventListener('close',nav);
addEventListener('keydown',e=>{if(e.key!='Escape'||e.isComposing||e.defaultPrevented||document.querySelector('dialog[open]'))return;if(typeof BC!='undefined'&&BC)bcOff();else if(view)A.closeV()});
/* 손맛: 안드로이드는 진동, 아이폰은 스위치 딸깍임을 빌린다 */
// 뜻마다 느낌이 다르다: 눈금 톡, 한 단 콕, 열 단 콕콕, 메모 도착 길게, 해냈어요, 안 돼요, 자리에 앉기
const HPT={
 tick:9,
 row:24,
 back:14,
 ten:[24,60,30],
 mark:[70,70,30],
 ok:[16,50,28],
 win:[30,60,30,60,80],
 no:[36,50,36],
 sit:[12,40,16,40,24],
 go:30,
 stop:[16,70,16]
};
let sw0,hapT=0;
function hap(p=12){
 if(p=='win'||p=='no'||p=='sit')fx(p);
 if(S.opt.hap===false)return;
 const n=performance.now();
 if(p=='tick'){if(n<hapT)return;hapT=n+45}else hapT=n+90;
 p=HPT[p]??p;
 if(typeof p=='number')p=Math.max(9,p);
 if(navigator.vibrate){navigator.vibrate(p);return}if(!sw0){
  sw0=document.createElement('label');
  sw0.setAttribute('aria-hidden','true');
  sw0.style.cssText='position:fixed;left:-99px;top:0;opacity:0;pointer-events:none';
  sw0.innerHTML='<input type="checkbox" switch tabindex="-1">';
  document.body.append(sw0)
 }
 sw0.click()
}
const dpr=()=>Math.min(3,Math.max(2,devicePixelRatio||1));
async function paint(root){
 for(const s of root.querySelectorAll('svg[viewBox^="-"]')){
  const r=s.getBoundingClientRect();
  if(!r.width)continue;
  // 긴 폰에서는 단추 줄이 커져 있다(zoom). 커진 크기를 그대로 적으면 한 번 더 커지므로 원래 크기로 되돌려 적는다
  let z=1;
  for(let e=s;e&&e.nodeType==1;e=e.parentElement)z*=+getComputedStyle(e).zoom||1;
  try{
   const c=await bake(s.outerHTML.replace(/\sxmlns="[^"]*"/,''),r.width*dpr(),r.height*dpr());
   c.className=s.getAttribute('class')||'';
   c.style.width=r.width/z+'px';
   c.style.height=r.height/z+'px';
   c.setAttribute('aria-hidden','true');
   s.replaceWith(c)
  }catch(e){s.style.visibility='visible'}
 }
}
const wall={};
const len=p=>p?8+Math.min(32,(p.goal?p.rows/p.goal*32:p.rows*.4)):10;
/* 한 담요: 벽 한 장 + 한 마리씩 구운 그림 + 단마다 한 줄씩 길어지는 담요를 매번 겹쳐 그린다 */
let bg=null,bgKey='',folk=[],meArt=null,roomN=0,grown=null;
const cache=new Map(),calm=matchMedia('(prefers-reduced-motion:reduce)');
const keepC=(K,v)=>{cache.set(K,v);if(cache.size>90)cache.delete(cache.keys().next().value);return v};
async function sprite(k,c,o){
 if(o.knit===false)o={...o,home:true};
 const K=[k,c,o.yarn,o.cloth,o.acc,o.len,o.knit,o.hook,o.focus,o.big,G.k,JSON.stringify(o.sz||0),+!!dPic(k)].join();
 if(cache.has(K))return cache.get(K);
 const q=Math.min(3,G.k*dpr())*(o.big?1.8:.95);
 return keepC(K,await bake(sheetOf(k,c,o),BOX[2]*3*q,BOX[3]*q))
}
/* ---------- 창밖: 지금 시간과 지금 날씨 ---------- */
const CITY=window.CITYW||[['Seoul',37.57,126.98],['Suwon',37.26,127.03],['Incheon',37.46,126.71],['Gangneung',37.75,128.88],['Daejeon',36.35,127.38],['Daegu',35.87,128.6],['Gwangju',35.16,126.85],['Busan',35.18,129.08],['Jeju',33.5,126.53]];
let wx=null;
try{wx=JSON.parse(localStorage.getItem('tteu-wx'))}catch(e){}
const loc=()=>S.opt.loc||LOC0,wxOk=()=>wx&&wx.n==loc().n&&Date.now()-wx.t<3*36e5;
const skyNow=()=>S.room.sky!='auto'?S.room.sky:!wxOk()?'clear':(c=>c<1?'clear':c<3?'few':c<4?'cloud':c<50?'fog':c>94?'storm':/^(7[1-7]|8[56])$/.test(c)?'snow':'rain')(wx.c);
// 해 뜨고 지는 때에 맞춘다 (모르면 흔한 시각으로)
function skyHour(){
 const d=new Date(),m=d.getHours()*60+d.getMinutes(),u=wx?.n==loc().n?wx:{},R=u.r||400,Z=u.s||1090;
 return m<R-30||m>Z+30?22:m<R+50?7:m>Z-60?18:12
}
let wxB=0;
async function weather(){
 if(S.room.sky!='auto'||wxB||wx&&wx.n==loc().n&&Date.now()-wx.t<18e5)return;
 wxB=1;
 const l=loc();
 try{
  const j=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${l.la}&longitude=${l.lo}&current=temperature_2m,weather_code&daily=sunrise,sunset&timezone=auto&forecast_days=1`,{signal:AbortSignal.timeout?.(8000)})).json(),
  hm=v=>{const[h,m]=v.split('T')[1].split(':');return h*60+ +m};
  wx={n:l.n,t:Date.now(),c:j.current.weather_code,d:Math.round(j.current.temperature_2m),r:hm(j.daily.sunrise[0]),s:hm(j.daily.sunset[0])};
  localStorage.setItem('tteu-wx',JSON.stringify(wx));
  if(tab=='home')room()
 }catch(e){}wxB=0;
 if(loc().n!=l.n)weather()
}
let skK='';
setInterval(()=>{
 if(document.hidden)return;
 weather();
 if(T.camp==null&&(S.timer||S.opt.sr)&&play.amb&&play.amb.id!=ambNow())sound();
 const k=skyHour()+skyNow();
 if(skK&&k!=skK&&tab=='home'&&!view)room();
 skK=k
},30000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){weather();if(tab=='home'&&!view&&S.projects)room()}});
// 창밖에 내리는 비와 눈
function fallDraw(x,k,t,nt){
 const w=skyNow();
 if(!t||!/rain|snow|storm/.test(w))return;
 const T=G.E-352;
 x.save();
 x.beginPath();
 x.moveTo(115*k,(T+158)*k);
 x.lineTo(115*k,(T+82)*k);
 x.quadraticCurveTo(115*k,(T+10)*k,195*k,(T+10)*k);
 x.quadraticCurveTo(275*k,(T+10)*k,275*k,(T+82)*k);
 x.lineTo(275*k,(T+158)*k);
 x.closePath();
 x.clip();
 const R=rnd(4),sn=w=='snow';
 for(let i=0;i<(sn?44:58);i++){
  const a=R(),b=R(),v=R(),y=T+(b*160+t*(sn?14+v*14:170+v*80))%160,X=115+(a*170+(sn?Math.sin(t*.8+i)*5:-(y-T)*.12)+170)%170;
  if(sn){x.beginPath();x.arc(X*k,y*k,(1+v*1.7)*k,0,7);x.fillStyle='#fff';x.fill()}else{x.beginPath();x.moveTo(X*k,y*k);x.lineTo((X-1.4)*k,(y+8+v*4)*k);x.strokeStyle=nt?'#C5D4F2AA':'#ffffffC8';x.lineWidth=1.3*k;x.stroke()}
 }
 if(w=='storm'&&t%9<.18){x.fillStyle='#FFF6D0AA';x.fillRect(100*k,T*k,190*k,170*k)}
 x.strokeStyle=skyHour()==22?'#7A5C86':skyHour()==18?'#F9DDC4':'#FFF8EC';
 x.lineWidth=6*k;
 x.beginPath();
 x.moveTo(195*k,T*k);
 x.lineTo(195*k,(T+158)*k);
 x.moveTo(112*k,(T+88)*k);
 x.lineTo(278*k,(T+88)*k);
 x.stroke();
 x.restore()
}
// 벽시계
// 선반 높이: 위쪽 단추 줄에 가리지 않게 내린다. 벽이 낮아 시계까지 둘 자리가 없으면 예전 자리(화면 위쪽 밖)에 둔다
const shfY=()=>{const a=G.E-268,b=Math.max(a,G.T+30);return b+67>G.E-40?a:b};
const CLK=()=>({x:48,y:Math.max(G.E-218,shfY()+38),r:29});
// 벽시계: 초침이 1초에 한 번 움직이므로 1초에 한 번만 새로 그리고, 그 사이 장면에는 그려 둔 것을 붙인다
let CKC=null;
function clockDraw(x,k){
 const c=CLK(),n=skyHour()==22,d=new Date(),al=typeof alOns=='function'&&alOns()[0],am=al&&al.at-d<432e5?al.m%720:-1,
 R=Math.ceil((c.r+6)*k),ox=Math.round(c.x*k)-R,oy=Math.round(c.y*k)-R,key=k+'|'+c.x+'|'+c.y+'|'+c.r+'|'+n+'|'+am+'|'+Math.floor(d/1000);
 if(!CKC||CKC.key!=key){
  CKC||=document.createElement('canvas');
  CKC.width=CKC.height=R*2+2;CKC.key=key;
  const g=CKC.getContext('2d');
  g.translate(-ox,-oy);
  clock0(g,k,c,n,d)
 }
 x.drawImage(CKC,ox,oy)
}
function clock0(x,k,c,n,d){
 const s=d.getSeconds(),m=d.getMinutes()+s/60,h=d.getHours()%12+m/60;
 x.save();
 x.translate(c.x*k,c.y*k);
 x.scale(k,k);
 x.fillStyle='#2b142033';
 x.beginPath();
 x.arc(1.5,3,c.r+1,0,7);
 x.fill();
 x.fillStyle=n?'#8A5C46':'#B98258';
 x.beginPath();
 x.arc(0,0,c.r,0,7);
 x.fill();
 x.fillStyle=n?'#F7E3CF':'#FFF8EC';
 x.beginPath();
 x.arc(0,0,c.r-4.5,0,7);
 x.fill();
 x.lineCap='round';
 const al=typeof alOns=='function'&&alOns()[0];
 if(al&&al.at-d<432e5){const a=al.m%720*Math.PI/360;x.fillStyle='#F2B84B';x.beginPath();x.arc(Math.sin(a)*20.5,-Math.cos(a)*20.5,3.4,0,7);x.fill()}
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6,q=i%3==0;
  x.strokeStyle=q?'#7A4A3C':'#C9A08A';
  x.lineWidth=q?2.2:1.4;
  x.beginPath();
  x.moveTo(Math.sin(a)*(q?17.5:19.5),-Math.cos(a)*(q?17.5:19.5));
  x.lineTo(Math.sin(a)*21.5,-Math.cos(a)*21.5);
  x.stroke()
 }
 const H=(a,l,w,c)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(-Math.sin(a)*3,Math.cos(a)*3);x.lineTo(Math.sin(a)*l,-Math.cos(a)*l);x.stroke()};
 H(h*Math.PI/6,11,3.4,'#5A3650');
 H(m*Math.PI/30,17,2.4,'#5A3650');
 H(s*Math.PI/30,18.5,1,'#C24D6B');
 x.fillStyle='#C24D6B';
 x.beginPath();
 x.arc(0,0,2.4,0,7);
 x.fill();
 x.restore()
}
const wxTxt=()=>{
 const n={clear:'clear',few:'a few clouds',cloud:'cloudy',fog:'foggy',rain:'rainy',snow:'snowy',storm:'thunderstorms'}[skyNow()];
 return S.room.sky!='auto'?'The view outside is the weather you picked in Decorate':wxOk()?`${loc().n} ${wx.d}°C, ${n}`:'Couldn\'t get the weather yet'
};
// 뜨기 화면이 아니어도 꾸미기 창이 열려 있으면 미리 보는 그림에 쓸 방을 만든다
async function room(){
 const el=$('.room');
 if(!el&&!$('#sheet #pv'))return;
 if(el)el.dataset.sky=skyHour()==22?'n':'d';
 const my=++roomN,p=cur(),hour=skyHour(),done=S.projects.filter(p=>p.status=='done'&&p.photos?.length).slice(-2).reverse(),fr=[];
 fit();
 const ww=await wallSet().catch(()=>[]);
 const wp=p&&!/^(scarf|etc)$/.test(kindOf(p))?await workSet({...p,pic:''}).catch(()=>null):null;
 if(my!=roomN)return;
 wallW=ww;
 HAND=wp;
 const q=Math.min(3,G.k*dpr()),
 h=Math.ceil(G.E+60),
 o={room:{...S.room,sky:skyNow()},hour,stash:S.yarns.filter(here).map(y=>hex(y.color)),frames:fr,E:G.E,h,sy:Math.round(shfY()),gy:Math.round(Math.max(0,G.T-60))},
 key=JSON.stringify([o.room,hour,o.stash,done.map(d=>d.photos.at(-1)),q,G.E,o.sy,o.gy]);
 if(key!=bgKey){const b=await bake(nest(o),390*q,h*q);if(my!=roomN)return;bg=b;bgKey=key}
 const g=guests(),
 f=await Promise.all(g.map(async g=>({
  ...g,
  art:await sprite(g.k,g.c,{yarn:g.y,cloth:g.s,acc:g.acc,len:g.l,seed:11+g.seat*5,knit:true,hook:g.seat%3==1})
 })));
 const fo=await sprite(S.me.kind,S.me.color,{yarn:pcol(p),cloth:S.me.cloth,acc:S.me.acc,sz:S.me.sz,len:10,seed:3,knit:false,big:true,focus:true,paws:false}),
 fp=await bake(pawOf(S.me.kind,S.me.color,3),90*q,78*q);
 if(my!=roomN)return;
 const dim=c=>{
  if(hour!=22)return c;
  const o=document.createElement('canvas');
  o.width=c.width;
  o.height=c.height;
  const x=o.getContext('2d');
  x.drawImage(c,0,0);
  x.globalCompositeOperation='source-atop';
  x.fillStyle='#4B425922';
  x.fillRect(0,0,o.width,o.height);
  return o
 };
 meArt={fo:dim(fo),fp:dim(fp)};
 folk=f.sort((a,b)=>b.seat-a.seat);
 seatKey=sk();
 talk();
 draw();
 drawPv()
}
let LBS=[];
function label(x,k,s,n,t,me){
 if(!me&&LANG!='ko'){
  t=t.replace(/^(\d+) min$/,'$1m');
  x.font=`700 ${10.4*k}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif`;
  const mx=(s.mx||80)*k-17*k-x.measureText(t).width*.95;
  let m=n;
  while(m.length>2&&x.measureText(m).width>mx)m=m.slice(0,-1).trim();
  if(m!=n)n=m.replace(/.$/,'')+'…'
 }
 x.font=`700 ${10.4*k}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif`;
 const a=x.measureText(n).width;
 x.font=`600 ${9.8*k}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif`;
 let b=x.measureText(t).width,w=a+b+17*k,X=Math.max(3*k,Math.min(387*k-w,s.x*k-w/2)),Y=s.ty*k;
 const h=18*k,bad=()=>LBS.find(q=>X<q[2]+3*k&&X+w>q[0]-3*k&&Y<q[3]+1*k&&Y+h>q[1]-1*k);
 // 겹치면 옆으로, 그래도 겹치면 시간을 떼고 옆으로, 마지막에는 위로
 const slip=()=>{const q=bad();if(!q)return;const L=q[0]-4*k-w,R=q[2]+4*k,o=X;for(X of s.x*k<(q[0]+q[2])/2?[L,R]:[R,L])if(X>=3*k&&X+w<=387*k&&Math.abs(X-o)<26*k&&!bad())return;X=o};
 slip();
 if(bad()&&!me){t='';b=0;w=a+13*k;X=Math.max(3*k,Math.min(387*k-w,s.x*k-w/2));slip()}
 for(let q,i=0;i<3&&(q=bad());i++)Y=q[1]-h-2*k;
 LBS.push([X,Y,X+w,Y+h]);
 x.beginPath();
 x.roundRect(X,Y,w,h,h/2);
 x.fillStyle=me?'#C24D6B':'#FFFDF8';
 x.fill();
 x.textBaseline='middle';
 x.fillStyle=me?'#fff':'#5A3B45';
 x.font=`700 ${10.4*k}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif`;
 x.fillText(n,X+6.5*k,Y+h*.54);
 x.fillStyle=me?'#FFE0E6':'#A0606F';
 x.font=`600 ${9.8*k}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif`;
 x.fillText(t,X+a+10.5*k,Y+h*.54)
}
const BL=['#FBE3D0','#F0C878','#FFF3E3','#9DB88C','#FBE3D0','#8FAFC9','#FFF3E3','#D3A6C8'],
dkm=new Map(),
dark=c=>dkm.get(c)||(dkm.set(c,mix(c,'#5b2f45',.2)),dkm.get(c));
// 그려 둔 담요(BLK): 아래 draw 가 쓴다
let BLK=null;
// 지금 그림의 맨 윗줄(벽) 색이 무엇으로 정해졌는지 적어 둔다. nat.js 의 tpCol 이 이 값이 바뀐 때만 그림에서 색을 다시 읽는다
let rmTopK='';
function draw(){
 const c=$('.room canvas');
 if(!c||!bg||!meArt)return;
 const d=dpr(),W=Math.round(390*G.k*d),H=Math.round(G.H*d);
 if(c.width!=W||c.height!=H){c.width=W;c.height=H;c.style.width=390*G.k+'px';c.style.height=G.H+'px'}
 const x=c.getContext('2d'),k=G.k*d,E=G.E,t=calm.matches?0:performance.now()/1000,on=!!S.timer,nt=isNight(),p=cur(),rows=p?p.rows:0;
 x.setTransform(1,0,0,1,0,0);
 x.imageSmoothingQuality='high';
 x.drawImage(bg,0,0,W,bg.height*W/bg.width);
 fallDraw(x,k,t,skyHour()==22);
 clockDraw(x,k);
 const put=(s,art,i,knit)=>{
  const ph=i*1.7,
  sw=Math.sin(t*1.4+ph),
  nz=i?napOf(i,true):napMe(),
  fr=napFr(nz,t,ph,(t*.29+ph*.37)%1<.045?2:knit?Math.floor(t*2.4+ph)%2:0),
  bw=art.width/3;
  x.save();
  x.translate(s.x*k,(E+s.y)*k);
  x.rotate((s.r+(t?sw*1.5:0))*Math.PI/180);
  napPose(x,nz,t,ph);
  x.scale(1,1+(t?Math.sin(t*2.6+ph)*.012:0));
  x.drawImage(art,bw*fr,0,bw,art.height,BOX[0]*s.z*k,BOX[1]*s.z*k,BOX[2]*s.z*k,BOX[3]*s.z*k);
  x.restore();
  napFx(x,nz,(s.x+12*s.z)*k,(E+s.y-108*s.z)*k,t,ph,Math.max(.85,s.z)*k)
 };
 LBS=[];
 const time=s=>s.min>=60?s.min%60?`${s.min/60|0} hr ${s.min%60} min`:`${s.min/60|0} hr`:s.min+' min',
 edge=(x,y,am,h,col)=>{
  x.beginPath();
  x.moveTo(-10*k,(y+h)*k);
  x.lineTo(-10*k,y*k);
  for(let i=0;i<14;i++)x.quadraticCurveTo((5+i*30)*k,(y-am)*k,(20+i*30)*k,y*k);
  x.lineTo(410*k,(y+h)*k);
  x.fillStyle=col;
  x.fill()
 };
 const so=solo(),nap=napMe(),tk=napCk(t,nap);
 rmTopK=bgKey+(so&&on?'|d':'')+(nt?'|n':'');
 NAP.zz=nap=='zz'?1:0;
 if(so){if(on){x.fillStyle='#3a203355';x.fillRect(0,0,W,H)}wallDraw(x,k,nt);drawSolo(x,k,t,meArt.fo,on,nap,tk)}
 if(!so){
  if(folk.some(s=>s.seat>1)&&!tgLow())tgHill(x,k,skyHour()==22);
  // 뒤에서 앞으로: 뒤쪽 가운데, 그 옆 둘, 양옆 앞 둘, 그리고 나
  for(const s of folk)put(tgAt(s.seat),s.art,s.seat+1,true);
  tgIn(x,k,()=>drawSolo(x,k,tk&&(on?tk*1.3:tk),meArt.fo,false,nap,tk&&(on?tk*1.3:tk)))
 }
 // 담요
 if(grown==null||Math.abs(grown-rows)>3||calm.matches)grown=rows;
 else grown+=(rows-grown)*.22;
 if(Math.abs(grown-rows)<.01)grown=rows;
 const RH=17.5,top=E+16,full=Math.ceil(grown),off=(grown-full)*RH;
 x.lineCap=x.lineJoin='round';
 x.lineWidth=2*k;
 // 담요는 단이 자라는 동안만 바뀐다. 한 번 그려 둔 것을 장면마다 붙인다. 화소 자리를 맞춰 그리므로 바로 그린 것과 똑같다
 {
  const key=W+'|'+H+'|'+k+'|'+E+'|'+nt+'|'+off,y0=Math.floor((E-10)*k);
  if(!BLK||BLK.key!=key){
   BLK||=document.createElement('canvas');
   BLK.width=W;BLK.height=Math.max(1,H-y0);BLK.key=key;BLK.y0=y0;
   const g=BLK.getContext('2d');
   g.translate(0,-y0);
   (x=>{
    edge(x,E,7,H/k-E+10,nt?'#87698A':'#FFF6EE');
    x.lineCap=x.lineJoin='round';
    x.lineWidth=2*k;
    x.save();
    x.beginPath();
    x.rect(0,top*k,W,H);
    x.clip();
    for(let i=0;;i++){
     const r=full-i,yy=top+off+i*RH;
     if(yy*k>H)break;
     const col=nt?'#66506F':'#F4E2D8';
     x.fillStyle=col;
     x.fillRect(0,yy*k,W,(RH+1)*k);
     x.beginPath();
     for(let q=-1;q<22;q++){const X=q*18.6;x.moveTo((X)*k,(yy+4.5)*k);x.lineTo((X+9.3)*k,(yy+12.5)*k);x.lineTo((X+18.6)*k,(yy+4.5)*k)}
     x.strokeStyle=dark(col);
     x.globalAlpha=nt?.09:.13;
     x.stroke();
     x.globalAlpha=1
    }
    {
     const g=x.createLinearGradient(0,top*k,0,H);
     g.addColorStop(0,'#3a1a2830');
     g.addColorStop(.16,'#3a1a2800');
     g.addColorStop(1,'#3a1a2826');
     x.fillStyle=g;
     x.fillRect(0,top*k,W,H)
    }
    x.restore()
   })(g)
  }
  x.drawImage(BLK,0,BLK.y0)
 }
 if(so){
  drawKnit(x,k,tk,meArt.fp,on);
  label(x,k,{x:p?240:196,ty:E+42},'Me',on?clock(running()):p?hm(p.sec||0):'Hi',true);
  if(p&&leftKnown(p))label(x,k,{x:Math.max(BALL.x,316),ty:E+34},'Yarn',qn(leftOf(p)));
  return
 }
 tgIn(x,k,()=>drawKnit(x,k,tk&&(on?tk*1.3:tk),meArt.fp,false));
 // 이름표: 앞 둘은 담요 위, 뒤 셋은 발밑. 얼굴은 가리지 않는다
 const m=tgMe();
 for(const s of[...folk].reverse()){const a=tgAt(s.seat);label(x,k,{x:a.x,mx:tgLow()?88:116,ty:tgLow()&&s.seat>1?E+27.5:s.seat<2?E+9:E+a.y+1},s.name,time(s))}
 label(x,k,{x:196+(p?74*m.z:0),ty:E+31},'Me',on?clock(running()):p?hm(p.sec||0):'Hi',true)
}
// 뜨기 화면이 보일 때만 1초에 25번 그린다. 다른 화면에서는 폰을 쉬게 1초마다 살피기만 한다(깨우는 건 rmKick)(예전에는 어느 화면에서나 1초에 25번 깼다)
let rmLp=0;
function rmLoop(){const on=tab=='home'&&!view&&!document.hidden&&!calm.matches&&!$('#sheet').open&&!RS,a=performance.now();try{if(on){draw();pcHand()}}finally{rmLp=document.hidden?0:setTimeout(rmLoop,on?Math.max(10,40-(performance.now()-a)):1000)}}
rmLp=setTimeout(rmLoop,40);
// 쉬던 고리를 바로 깨운다: 뜨기 화면으로 돌아왔을 때, 창을 닫았을 때, 앱으로 돌아왔을 때
const rmKick=()=>{clearTimeout(rmLp);rmLp=setTimeout(rmLoop,0)};
$('#sheet').addEventListener('close',rmKick);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)rmKick()});
calm.addEventListener?.('change',rmKick);
let roomT;
const roomSoon=()=>{clearTimeout(roomT);roomT=setTimeout(room,120)};
let rw=innerWidth,rh=innerHeight;
addEventListener('resize',()=>{if(innerWidth!=rw||Math.abs(innerHeight-rh)>90){rw=innerWidth;rh=innerHeight;roomSoon()}});
// 혼자 있을 때 그림을 그대로, 자리에 맞게 줄여 그린다
const tgK=()=>tgMe().z/soloZ();
function tgIn(x,k,f){
 const s=tgK();
 x.save();
 x.translate(196*(1-s)*k,(G.E-6)*(1-s)*k);
 x.scale(s,s);
 f();
 x.restore()
}
// 뒤에 앉은 친구들의 둥근 방석 언덕
function tgHill(x,k,nt){
 const f=tgF(),E=G.E,X=196,Y=E+12,a=178*f,b=115*f,N=17,at=i=>{const q=Math.PI*(1+i/N);return[(X+Math.cos(q)*a)*k,(Y+Math.sin(q)*b)*k]},
 path=()=>{
  x.beginPath();
  x.moveTo(...at(0));
  for(let i=0;i<N;i++){const p=at(i),q=at(i+1),m=[(p[0]+q[0])/2,(p[1]+q[1])/2],dx=m[0]-X*k,dy=(m[1]-Y*k)*1.4,l=Math.hypot(dx,dy)||1;x.quadraticCurveTo(m[0]+dx/l*9*k,m[1]+dy/l*9*k,q[0],q[1])}
  x.closePath()
 },
 c=nt?'#7C6A8E':'#E9C3B4';
 x.save();
 path();
 x.fillStyle=c;
 x.fill();
 x.clip();
 x.lineCap=x.lineJoin='round';
 x.strokeStyle=mix(c,'#5b2f45',.2);
 x.lineWidth=2*k;
 x.globalAlpha=.3;
 for(let r=0;r*17.5<b+10;r++){
  x.beginPath();
  for(let q=-1;q<22;q++){const u=q*18.6,yy=E-b+18+r*17.5;x.moveTo(u*k,yy*k);x.lineTo((u+9.3)*k,(yy+8)*k);x.lineTo((u+18.6)*k,yy*k)}
  x.stroke()
 }
 x.restore()
}
function who(e){
 const r=$('.room canvas').getBoundingClientRect(),x=(e.clientX-r.left)/G.k,y=(e.clientY-r.top)/G.k-G.E;
 if(!solo()&&y<=20){
  const hit=(s,h,H=126)=>Math.abs(x-s.x)<54*s.z&&y>s.y-H*s.z&&y<s.y+h,m=tgMe();
  if(hit(m,26,tgH()))return'me';
  for(const s of[...folk].reverse())if(hit(tgAt(s.seat),s.seat<2?21:16))return s.seat
 }
 if(Math.hypot(x-CLK().x,y+G.E-CLK().y)<34)return'clock';
 const wi=wallHit(x,y+G.E);
 if(wi>=0)return'w'+wi;
 if(x>108&&x<282&&y>-350&&y<(solo()?-262:-240))return'win';
 if(solo()&&cur()&&Math.abs(x-BALL.x)<30&&y>-24&&y<56)return'ball';
 if(solo()){const c=CUP(),z=c[2];if(Math.abs(x-c[0])<26*z&&Math.abs(y+G.E-c[1])<26*z)return'cup'}
 if(y>20)return'blanket';
 if(solo())return'me'
}
document.fonts?.ready.then(()=>draw());
let lastLen;
function panel(){
 const el=$('.now');
 if(!el)return;
 const p=cur();
 if(!p){
  el.dataset.k='';
  el.innerHTML=`<div class="card nw0">${S.projects.length&&S.projects.every(q=>q.status=='done')?'<h2>What shall we make next?</h2><p>Your finished projects are safe in the Projects tab.<br>Pick something new to make.</p><button class="btn main" data-a="editP">Pick a new project</button>':edNow()>=0&&!S.projects.length?`<h2>Pick up<br>where you stopped?</h2><p>${edNowT(edNow())}</p><button class="btn main" data-a="edGo" data-id="${edNow()}">Keep learning</button>`:`<h2>What shall we start with?</h2><p>Pick what you're knitting right now.<br>Every row you knit makes it grow here too.</p><button class="btn main" data-a="${S.projects.length?'pickP">Choose a project':'editP">Choose your first project'}</button>`}${S.projects.length?'':edNow()>=0?'<button class="btn newb" data-a="editP">Add what I\'m making</button>':'<button class="btn newb" data-a="edu">I\'m new to this, teach me</button>'}</div>${dkMo}`;
  nwDot();
  if(el.classList.contains('hx')){el.classList.remove('hx');fit()}
  return
 }
 const MK=(p.marks||[]).map(m=>({text:m.text,row:mkR(p,m)})).filter(m=>m.row<1e9),
 nx=MK.filter(m=>m.row>p.rows).sort((a,b)=>a.row-b.row)[0],
 now=(q=>q.length&&{text:q.map(m=>m.text).join(', ')})(MK.filter(m=>m.row==p.rows)),
 run=S.timer,
 y=pcol(p),
 sub=[
  p.goal?(p.rows<p.goal?`${r1(p.goal-p.rows)}${(r1(p.goal-p.rows))==1&&U(p)!='cm'?' row':U(p)} to go`:'All done!'):'',
  p.rep>1?`Pattern repeat ${p.rows?Math.ceil(p.rows/p.rep):1}, ${p.rows?(p.rows-1)%p.rep+1:0}/${p.rep}`:''
 ].filter(Boolean).join(', ');
 // 쉬는 중: 방금 쉰 작품이면 마지막으로 잰 시간을 멈춘 채 한 시간 보여 준다(폰 위쪽 알림과 같은 시간)
 const lst=!S.timer&&S.lst?.p==p.id&&Date.now()-S.lst.t<36e5?Math.round(S.lst.s):0;
 if(!el.querySelector('.count')||el.dataset.k!=[p.id,p.name,p.kind,p.unit,p.pic,y+mixOf(p),!!run,p.pages?.length,p.hs,p.due&&p.status!='done'?p.due+dk():'',lst].join()){
  el.dataset.k=[p.id,p.name,p.kind,p.unit,p.pic,y+mixOf(p),!!run,p.pages?.length,p.hs,p.due&&p.status!='done'?p.due+dk():'',lst].join();
  el.innerHTML=dkHtml(p,y,run,lst);
  nwDot();
  paint(el);
  ybigs()
 }
 const nb=$('.num b',el);
 nb.textContent=p.rows;
 $('[data-a=dec]',el).disabled=!p.rows;
 dkTune(el,p,y);
 works(el);
 $('.mk',el).innerHTML=!now&&ttOn(p)?fvTtb(p):now?`<span class="mark go">Now: ${esc(now.text)}</span>`:nx?`<span class="mark">In ${r1(nx.row-p.rows)}${(r1(nx.row-p.rows))==1&&U(p)!='cm'?' row':U(p)}: ${esc(nx.text)}</span>`:`<span class="mark soft">${[sideOf(p)&&`Next row: ${sideOf(p)}`,sub].filter(Boolean).join(', ')||'Knitting freely'}</span>`
 {const c=$('.card.hm',el),o=$('.pcv',el),h=pcBar(p);if(c&&(!o!=!h||o&&(o.dataset.id!=p.id||(o.className.match(/ (wt|nw)$/)?.[1]||'')!=(h.match(/ (wt|nw)" data-a/)?.[1]||'')))){o?.remove();if(h)c.insertAdjacentHTML('beforeend',h);fit();draw();calm.matches||pcHand(1)}else pcTick()}
 stcPanel(el,p)
}

setInterval(()=>{if(tab=='home'&&!view&&!document.hidden)pcTick()},5000);
/* ---------- 코 세기: 첫 단을 뜰 때만 ----------
 작품에 적히는 것: p.co 전체 코 수(0 이면 안 적음), p.cn 센 코, p.cz 가 -2 면 더 보기에서 단만 세기를 고른 것. 그 밖에는(예전 판이 적은 -1 도) 0단에서 늘 코를 센다
 1단이 되면 어디서 셌든 저절로 단 화면으로 돌아간다 (사용자: 1단부터는 코 세기 없어도 된다) */
let stcEd='';   // 카드 안에서 숫자를 적는 중: 't' 전체 코 수, 'n' 센 코
const stcMax=9999,
stcOn=p=>!!p&&!(p.cz<-1)&&!p.rows&&U(p)!='cm',
stcCan=p=>!!p&&!p.rows&&!stcOn(p)&&U(p)!='cm',
stcN=p=>p.rows?0:p.cn||0,
stcSet=(p,n,on=1)=>{p.cn=n;p.cz=on},
stcLeft=p=>p.co?Math.max(0,p.co-stcN(p)):1e9,
stcFull=p=>!!p.co&&stcN(p)>=p.co;
// 더하거나 뺀다. 전체 코 수를 넘지 않는다. 화면을 만졌으니 쉬는 화면과 뜨기 시간도 함께 알린다
function stcAdd(d){
 const p=cur();
 if(!stcOn(p))return;
 const a=stcN(p),b=Math.max(0,d>0?Math.min(stcMax,a+Math.min(d,stcLeft(p))):a+d);
 if(b==a){if(d>0&&stcFull(p))stcNudge();return}
 stcSet(p,b);
 p.lt=Date.now();
 rsSeen();
 if(S.timer)S.timer.last=Date.now();
 hap(d<0?'back':stcFull(p)?'mark':Math.floor(b/10)>Math.floor(a/10)?'ten':'row');
 tick(d>0);
 save();
 panel()
}
// 다 셌는데 실뭉치를 또 누르면 세지 않고 눌러야 할 단추를 한 번 짚어 준다
function stcNudge(){
 const b=$('.stc-ok');
 if(!b||calm.matches)return;
 b.classList.remove('hey');
 void b.offsetWidth;
 b.classList.add('hey')
}
const stcA={
 stcGo(){const p=cur();if(!stcCan(p))return;stcSet(p,stcN(p));stcEd='';save();if($('#sheet').open)close();panel()},
 // 단만 세기: 언제든 한 번에 끈다. 센 코는 남는다
 stcBack(){const p=cur();if(!p)return;stcSet(p,stcN(p),-2);stcEd='';save();if($('#sheet').open)close();panel()},
 stcPlus:n=>stcAdd(+n),
 // 1단 했어요, 그냥 1단 세기. 센 코는 남겨 둬서 −1 로 돌아오면 이어 셀 수 있다
 stcDone(){const p=cur();if(!stcOn(p))return;stcEd='';bump(p,1)},
 stcEdit(k){stcEd=k;panel();const i=$('.stc-f input');i?.focus();i?.select()},
 stcNo(){stcEd='';panel()}
};
document.addEventListener('submit',e=>{
 if(!e.target.matches('.stc-f'))return;
 e.preventDefault();
 const p=cur(),n=Math.min(stcMax,Math.max(0,Math.floor(+e.target.n.value||0)));
 if(!p)return;
 if(stcEd=='t')p.co=n;else stcSet(p,n);
 stcEd='';
 save();
 panel()
});
/* 바늘 그림: 막 뜬 코는 하나씩 보이고, 열 코가 되면 촘촘히 모이면서 표시 고리가 하나 걸린다. 50코마다 고리 색이 다르다.
 고리는 27개까지 보인다. 더 많으면 앞쪽 50코씩 접는다 */
const stcBar=(n,co,y)=>{
 const D=Math.floor(n/10),l=n%10,s=6.6,x0=17,K='#5A3346',f=v=>v.toFixed(1);
 let N=co?Math.ceil(co/10):Math.max(10,Math.ceil((D+1)/5)*5),off=0;
 if(N>27){off=Math.max(0,Math.ceil((D-26)/5)*5);N=27}
 const d=D-off,full=co&&n>=co&&!l,g=Math.min(24,full?246/Math.max(1,d):(246-s*10)/Math.max(1,N-1));
 const at=[],ring=[];
 for(let i=0;i<d;i++){const a=x0+i*g,w=(g-4.5)/3;for(let j=0;j<3;j++)at.push(a+w*(j+.5));ring.push([a+g-2.2,(i+off+1)%5==0])}
 for(let i=0;i<l;i++)at.push(x0+d*g+s*(i+.5)+1);
 const e=l?x0+d*g+l*s+2:x0+d*g-3,
 bk=at.map(x=>`M${f(x+1)} 6Q${f(x+2.6)} 12 ${f(x+1.8)} 20`).join(''),
 fr=at.map(x=>`M${f(x-1.8)} 20Q${f(x-2.4)} 9 ${f(x)} 6.300Q${f(x+.9)} 5.300 ${f(x+1.5)} 7`).join(''),
 P=(q,c,w)=>`<path d="${q}" stroke="${c}" stroke-width="${w}"/>`,
 rg=b=>ring.map(([x,v])=>{const q=`M${f(x)} 3.500Q${f(x+(b?3.2:-3.4))} 12 ${f(x)} 22`;return P(q,K,3.6)+P(q,v?'#F4708C':'#FFD25E',2)}).join('');
 return`<svg viewBox="0 0 280 32" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round">${n?P(bk,K,3.2)+P(bk,y,1.7):''}${rg(1)}<path d="M9 10H262L275 12.500L262 15H9Z" fill="#EBC795" stroke="${K}" stroke-width="1.700"/><circle cx="7" cy="12.500" r="5" fill="#E8758F" stroke="${K}" stroke-width="1.700"/>${n?`<path d="M${f(e-3)} 23Q${f(e+5)} 23 ${f(e+8)} 31" stroke="${K}" stroke-width="3.600"/><path d="M${f(e-3)} 23Q${f(e+5)} 23 ${f(e+8)} 32" stroke="${y}" stroke-width="2"/><rect x="${x0-1}" y="19.500" width="${f(Math.max(5,e-x0+1))}" height="7" rx="3" fill="${y}" stroke="${K}" stroke-width="1.500"/>${P(fr,K,3.4)}${P(fr,y,1.9)}`:''}${rg(0)}</g></svg>`
};
const stcPen='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 19.500l1-4.500L16 4.500l3.500 3.500L9 18.500z"/></svg>';
// panel() 맨 끝에서 부른다
function stcPanel(el,p){
 const c=$('.card.hm',el),hc=c&&$('.hc',c),on=stcOn(p),yb=$('.acts .yb span',el);
 if(!c)return;
 const was=c.classList.contains('stcin');
 c.classList.toggle('stcin',on);
 c.parentNode.classList.toggle('stcw',on);
 const dec=$('[data-a=dec]',hc);
 if(!on){
  if(was){c.querySelectorAll('.stc-n,.stc-f,.stc-d,.stc-s,.stc-o').forEach(e=>e.remove());c.classList.remove('stced');dec.textContent='−1';dec.setAttribute('aria-label','Remove one row');yb.textContent='1 row'}
  return
 }
 const n=stcN(p),left=stcLeft(p),full=stcFull(p);
 if(!$('.stc-n',c)){
  // 세는 동안에는 단 숫자를 숨기고 그 자리에 코를 크게 보인다
  $('.num',hc).insertAdjacentHTML('afterend','<button class="stc-n" data-a="stcEdit" data-id="n" aria-live="polite" aria-label="Stitches so far, tap to type"><b></b><small></small></button>');
  hc.insertAdjacentHTML('afterend','<div class="stc-d"><button data-a="stcPlus" data-id="5">+5 sts</button><button data-a="stcPlus" data-id="10"></button><button class="stc-x" data-a="stcDone"></button><button class="stc-ok" data-a="stcDone">Row done</button></div><div class="stc-s"></div>')
 }
 // 숫자 적는 칸: 창을 띄우지 않고 숫자 자리에서 바로 적는다
 const f=$('.stc-f',c);
 if(f?.dataset.k!=(stcEd||undefined)){
  f?.remove();
  if(stcEd)hc.insertAdjacentHTML('beforebegin',`<form class="stc-f" data-k="${stcEd}"><button type="button" class="rd2" data-a="stcNo" aria-label="Cancel"><svg viewBox="0 0 24 24"><path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/></svg></button><label><span>${stcEd=='t'?'Total':'Counted'}</span><input name="n" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" enterkeyhint="done" value="${(stcEd=='t'?p.co:n)||''}"></label><button class="stc-sv">Save</button></form>`)
 }
 c.classList.toggle('stced',!!stcEd);
 const q=$('.stc-n',c),t=$('[data-id="10"]',c),x=$('.stc-x',c);
 q.dataset.l=Math.max(String(n).length,String(p.co||'').length);
 q.firstChild.textContent=n;
 q.lastChild.textContent=p.co?`/${p.co} sts`:' sts';
 dec.textContent='−1 st';
 dec.setAttribute('aria-label','Take off 1 stitch');
 dec.disabled=!n;
 x.textContent=n&&!p.co?'Row done':'Just add 1 row';
 $('.stc-d',c).classList.toggle('full',full);
 $('[data-id="5"]',c).disabled=left<5;
 t.textContent=left<10?`Last ${left} sts`:'+10 sts';
 yb.textContent=full?'Done':'1 stitch';
 $('.mk',c).innerHTML=`<button class="mark stc-t" data-a="stcEdit" data-id="t"><span>${!p.co?'Add total stitches':n>p.co?`${n-p.co} more than ${p.co}`:full?`${p.co} sts done`:n?`${left} sts to go`:`${p.co} sts in all`}</span>${stcPen}</button>`;
 {const s=$('.stc-s',c);s.classList.toggle('z',!n);s.innerHTML=n?stcBar(n,p.co,pcol(p)):'<p>A marker every 10 stitches</p>';if(!n)s.prepend($('.ha .nm',c).cloneNode(true))}
}
/* ---------- 뜨기 첫 화면: 방 한 장 + 아래 판 하나 ----------
 새 파일: src/js/app/09c-dock.js (09b 뒤). panel() 이 dkHtml 로 판을 만들고, 단이 바뀔 때마다 dkTune 으로 맞춘다.
 판에 늘 있는 것: 상태와 시간, 페이스, 단수, 도안, 더 보기, 작품 이름, −1, 한 단, 시작/쉬기. 나머지는 더 보기 안 */
const DKI={
 pat:'<path d="M6 3h12v18H6zM9.500 8h5M9.500 12h5"/>',
 more:'<path d="M5.500 12h.1M12 12h.1M18.500 12h.1" stroke-width="3.600"/>',
 goal:'<path d="M6 21V4M6 5h11l-2.500 4 2.500 4H6"/>',
 tap:'<path d="M9 11V5.500a1.800 1.800 0 013.600 0V11l4.400 1.200q2 .6 1.700 2.600L18 20h-7l-4.500-5.500q-.6-1.600 1-1.900L9 13.500"/>',
 many:'<path d="M4 7h9M4 12h9M4 17h6M17.500 11v8M13.500 15h8"/>',
 cam:'<path d="M4 8h3.500l1.500-2.500h6L16.500 8H20v11H4z"/><circle cx="12" cy="13" r="3.300"/>',
 info:'<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5.500M12 7.600v.1" stroke-width="2.200"/>',
 two:'<circle cx="8.500" cy="9" r="3.200"/><circle cx="16.500" cy="10" r="2.600"/><path d="M2.500 19q0-6 6-6t6 6M16 14.500q5-.5 5.500 4.500"/>',
 one:'<circle cx="12" cy="9" r="3.500"/><path d="M5 20q0-7 7-7t7 7"/>',
 pen:'<path d="M4.500 19.500l1-4.500L16 4.500l3.500 3.500L9 18.500zM13.500 7l3.500 3.500"/>',
 snd:'<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',
 set:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.300"/><circle cx="9" cy="17" r="2.300"/>'
},
dkI=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${DKI[k]}</svg>`,
dkN='<i class="nwn" role="img" aria-label="New notice" hidden>N</i>',
dkMo=`<button class="sdb mo" data-a="dkMo"><i>${dkI('more')}</i><span>See more</span>${dkN}</button>`,
// 판의 높이. 아래 dock.css 의 세 크기(--b --n --m)와 짝이다. 한 줄 더 보일 것이 있으면(조각, 막혔어요, 화면 끄고 세는 중, 첫 안내) 34 커진다
dkB=()=>innerHeight<=600?240:innerHeight<=700?262:310,
dkH=()=>dkB()+($('.now.hx')?34:0);
// 상태 줄과 카드와 맨 아래 단추 셋
function dkHtml(p,y,run,lst){
 const cm=U(p)=='cm',tm=s=>`<b class="tm${s>=36e3?' l':''}">${clock(s)}</b>`;
 return`<div class="dst${run?' on':''}"><span class="ts">${run?'<svg viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="4.4"/></svg>Knitting':'<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.6.5h2.5v9H1.6zM5.9.5h2.5v9H5.9z"/></svg>On a break'}</span>${run?tm(running()):lst?tm(lst):''}</div>
 <div class="card hm"><div class="hc"><button class="sdb pt" data-a="pattern" data-id="${p.id}"><i>${dkI('pat')}</i><span>${p.pages?.length?'Pattern':'Add pattern'}</span></button><button class="rd2" data-a="dec" aria-label="Remove one row">−1</button><button class="num" data-a="rows" aria-live="polite" aria-label="Knitted so far, tap to add several"><b></b><small>${un1(p.rows,U(p))}</small></button>${dkMo}</div>
 <div class="ha"><div class="hb">${p.due&&p.status!='done'?`<button class="dpl${dueN(p)<=3?' hot':''}" data-a="openP" data-id="${p.id}">${DUS}${dueS(p)}</button>`:''}<button class="nm" data-a="pickP" aria-label="${esc(p.name)}, switch project"><span>${esc(p.name)}</span><svg viewBox="0 0 12 12"><path d="M3 4.5l3 3 3-3"/></svg></button><div class="mk"></div></div></div>
 <div class="hd"><span class="pg"><i></i></span><button class="ptc" data-a="ptS" data-id="${p.id}" hidden></button><button class="mdc" data-a="bcOpen" aria-pressed="true" hidden>Screen off</button>${hpCo(p)?`<button data-a="hpRow">${p.hs?'Got past it!':'Stuck?'}</button>`:''}</div></div>
 <div class="acts"><button class="yb" data-a="inc" aria-label="Add one">${Y(p.yarn)?.img&&!p.shot?`<canvas class="ybig" data-y="${p.yarn}"></canvas>`:`<svg viewBox="-20 -20 40 40">${ball(y,17.4,mixOf(p).map(hex),{w:1.6})}</svg>`}<span>${cm?'1cm':'1 row'}</span><em class="fst" hidden>${cm?'1cm done':'Row done'}? Tap!</em></button>${run?`<button class="tb on" data-a="timer"><i>${'Rest'}</i></button>`:`<button class="tb" data-a="timer"><i><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></i><span>Start knitting</span></button>`}</div>`
}
// 단이나 목표가 바뀔 때마다: 글자 크기, 목표 막대, 그때만 나오는 단추
function dkTune(el,p,y){
 const g=p.goal?Math.min(1,p.rows/p.goal):0,q=$('.pg',el),b=q.firstElementChild,pn=ptNow(p),pc=$('.ptc',el),md=mdOn(),f=$('.fst',el);
 $('.num',el).dataset.l=Math.min(6,String(p.rows).length);
 f.hidden=!!(S.opt.fst||p.rows||S.projects.some(q=>q.rows));
 q.hidden=!p.goal;
 q.style.setProperty('--w',Math.max(g?4:0,g*100)+'%');
 q.style.setProperty('--y',y);
 let c=b.querySelector('canvas');
 if(!c){c=document.createElement('canvas');c.className='bk';c.width=c.height=2;b.append(c)}
 const x=c.getContext('2d');
 x.fillStyle=y;
 x.fillRect(0,0,2,2);
 pc.hidden=!pn;
 if(pn)pc.innerHTML=ptTx(p,pn);
 $('.mdc',el).hidden=!md;
 // 코를 세는 0단에도 같은 키로 둔다: 1단이 될 때 판이 튀지 않게
 const x1=!!(pn||md||hpCo(p)||!stcOn(p)&&!f.hidden);
 if(el.classList.contains('hx')!=x1){el.classList.toggle('hx',x1);fit();draw();roomSoon()}
}
/* 더 보기: 누르면 바로 그 창이 열리고, 뒤로 가면 여기로 돌아온다 */
const dkA={
 dkMo(){
  const p=cur(),b=(a,i,t,id='',s='')=>`<button data-a="${a}"${id?` data-id="${id}"`:''}><i>${DKI[i]?dkI(i):i}</i><span>${t}</span>${s?`<small>${s}</small>`:''}${a=='set'?dkN:''}</button>`;
  smk('dkMo',A.dkMo);
  sheet(`<h2>See more</h2>${p?`<div class="slg three">${b('rows','many',U(p)=='cm'?'Add length':'Add several')+b('goalS','goal','Set a goal','',p.goal?p.goal+U(p):'')+(stcOn(p)?b('stcBack','tap','Rows only'):stcCan(p)?b('stcGo','tap','Count stitches','',stcN(p)?stcN(p)+' sts':''):b('bcOpen','tap','Easy count'))+b('shoot','cam','Count by photo')+b('yc',`<svg viewBox="-20 -20 40 40" class="yw">${ball(pcol(p),16,mixOf(p).map(hex),{s:1})}</svg>`,'Color')+b('openP','info','Details',p.id)}</div>`:''}<button class="slst" data-a="set">${dkI('set')}<span>Account and settings</span>${dkN}</button>`);
  paint($('#sheet'));
  nwDot()
 }
};
/* ---------- 화면 ---------- */
const IC={
 home:'<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>',
 work:'<path d="M6 4h12v13q-3 3-6 0t-6 0zM9 8l3 3 3-3M9 12l3 3 3-3"/>',
 town:'<path d="M5 17C4 9 8 6 12 6s8 3 7 11M4 17h16v3H4zM10 17v-3q2-2 4 0v3"/><circle cx="12" cy="4" r="1.8"/>',
 yarn:'<path d="M3.500 13h17c-.6 1.500.3 2.800.3 4.300 0 2.500-1.600 3.700-4 3.700H7.200c-2.400 0-4-1.200-4-3.700 0-1.500.9-2.800.3-4.300zM4.300 13a5.700 5.700 0 1 1 10.900 0M4.500 10.300q5-3 9.500-2.300M9.300 13q2-1.700 5.800-1.900M9 13v2.500a1.700 1.700 0 0 0 3.400 0M17.800 13l1.200-7.300"/><circle cx="19.300" cy="4" r="1.700"/>',
 cal:'<path d="M4 6h16v14H4zM4 11h16M9 3v5M15 3v5"/>'
};
function render(){
 $('#tabs').innerHTML=[['home','Knit'],['work','Projects'],['town','Knitwood'],['yarn','My Kit'],['cal','Calendar']].map(([k,n])=>`<button data-a="tab" data-id="${k}" ${tab==k?'aria-current="page"':''}><svg viewBox="0 0 24 24">${IC[k]}</svg>${n}</button>`).join('');
 const v=$('#view');
 lastLen=null;
 if(tab=='home'){
  v.innerHTML=`<div class="home"><div class="room"><canvas data-a="poke" role="img" aria-label="Wigglies knitting together under one big blanket"></canvas><button class="talk" data-a="chat"></button><div class="inst" hidden></div><div class="rbt"><button data-a="deco" data-id="me">${dkI('pen')}<span>Decorate</span></button><button data-a="snd" aria-label="Sound">${dkI('snd')}</button></div><section class="now dock"></section></div></div>`;
  fit();
  draw();
  rmKick();
  tmKick();
  room();
  panel();
  talk();
  inst()
 }
 if(tab=='work'){
  setTimeout(hmLoad,60);
  v.innerHTML=`<div class="page"><div class="head"><h1>Projects</h1><button class="btn" data-a="tools">Tools</button><button class="btn main" data-a="editP">New project</button></div>${hamCard()}${S.projects.length?(edNow()<0?'':edCard())+wkSrch()+`<div id="wkl">${wkList()}</div>${edNow()<0?edCard():''}`:`<div class="empty"><svg viewBox="-66 -150 132 172">${critter(S.me.kind,S.me.color,{cloth:S.me.cloth,acc:S.me.acc,sz:S.me.sz,len:16})}</svg><p>No projects here yet.</p><button class="btn main" data-a="editP">Pick first project</button><button class="btn newb" data-a="edu">I'm new to this, teach me</button></div>`}${binRow()}${peek('It\'s okay to go slow')}</div>`
 }
 if(tab=='town'){townTab()}
 if(tab=='yarn'){v.innerHTML=yarnTab();pile()}
 if(tab=='cal')cal();
 fillImgs(v);
 nav();
 nwDot();
 tpGo()
}
// 목록 화면 아래에 모여 앉은 친구들
const peek=t=>{
 const g=guests().slice(0,4),
 o=[g[0],g[1],{k:S.me.kind,c:S.me.color,y:pcol(cur()),s:S.me.cloth,acc:S.me.acc,sz:S.me.sz,l:18},g[2],g[3]].filter(Boolean);
 return`<div class="peek"><p>${t}</p><div><svg class="lawn" viewBox="-60 -60 480 74" preserveAspectRatio="none"><path d="M-60 14V-34Q0-58 70-40T220-42T350-38T420-34V14Z" fill="#C9DFA6"/><path d="M-60 14V-8Q40-26 130-12T300-14T420-10V14Z" fill="#B7D08F"/></svg>${o.map(q=>`<svg viewBox="-60 -166 120 184">${critter(q.k,q.c,{yarn:q.y,cloth:q.s,acc:q.acc,len:q.l,seed:5})}</svg>`).join('')}</div></div>`
};
// 완성작의 실제 사진: 그림이랑 늘 나란히 보여준다
const realOf=p=>p.status=='done'?p.photos?.at(-1)||p.pic||'':'',
artOf=(p,c='')=>`<svg class="${c}" viewBox="-60 -60 120 120">${workArt(kindOf(p),pcol(p),0,mixOf(p),fzOf(p))}${workFace(kindOf(p),true)}</svg>`;
const thumb=p=>realOf(p)?`<span class="duo">${artOf(p,'thumb')}<img class="thumb" data-b="${realOf(p)}" alt="Real photo"></span>`:p.status=='done'?`<span class="duo">${wkCv(p,'thumb',0)}<span class="thumb nop"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.500-2.500h7L17 8h3v11H4Z"/><circle cx="12" cy="13" r="3.500"/></svg>Photo</span></span>`:wkCv(p,'thumb',0);
const pairOf=p=>`<div class="pair"><figure><div>${artOf(p)}</div><figcaption>Picture</figcaption></figure><figure>${realOf(p)?`<button data-a="photo" data-id="${realOf(p)}" data-p="${p.id}" aria-label="View real photo"><img data-b="${realOf(p)}" alt="Real photo of ${esc(p.name)}"></button>`:`<button class="no" data-a="addPhoto" data-id="${p.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.500-2.500h7L17 8h3v11H4Z"/><circle cx="12" cy="13" r="3.500"/></svg>Add photo</button>`}<figcaption>Real photo</figcaption></figure></div>`;
const fcts=l=>l.filter(Boolean).map((q,i,a)=>`<span class="nb">${q}${i<a.length-1?',':''}</span>`).join(' ');
const item=p=>`<button class="item" data-a="openP" data-id="${p.id}">${thumb(p)}<div><b>${esc(p.name)}</b><span class="muted">${fcts([esc(p.needle||''),p.sec>=60?hm(p.sec):'',p.goal>0&&p.status=='ing'?`${Math.min(100,Math.floor(p.rows/p.goal*100))}% of ${p.goal} ${U(p)} goal`:'',p.status=='ing'&&p.lt&&Date.now()-p.lt>=7*864e5?`Knitted ${Math.floor((Date.now()-p.lt)/864e5)} days ago`:''])||(p.status=='plan'?'':'Not timed')}${p.due&&p.status!='done'?`<i class="idu${dueN(p)>3?' far':''}">${dueTxt(p)}</i>`:''}</span></div>${p.status=='plan'?'':`<span class="big">${p.rows}<small>${un1(p.rows,U(p))}</small></span>`}</button>`;
// 달력: 날을 고르면 그날 뜬 작품이 하나씩 아래에 나온다
let calD=null,calT='';   // 고른 날, 달력을 마지막으로 연 날
const dayN=k=>{
 const x=S.days[k]||{sec:0,rows:0},w={};
 for(const[i,v]of Object.entries(x.w||{}))w[i]={...v};
 let sec=x.sec||0;
 const t=S.timer;
 if(t){
  const d0=new Date(k+'T00:00:00'),a=Math.max(t.start,+d0),d1=new Date(d0);
  d1.setDate(d1.getDate()+1);
  const b=Math.min(Date.now(),+d1),q=(b-a)/1000,p=P(t.pid);
  if(q>0){sec+=q;if(p){const o=w[t.pid]||={s:0,r:0,n:p.name,k:p.kind,c:p.color,u:U(p)=='cm'?1:0};o.s+=q;o.on=1}}
 }
 return{
  sec,
  rows:x.rows||0,
  cm:x.cm||0,
  L:Object.entries(w).filter(([,v])=>v.r>0||v.s>=60||v.on).sort((a,b)=>(b[1].on||0)-(a[1].on||0)||b[1].r-a[1].r||b[1].s-a[1].s)
 }
},
dayOn=d=>d.sec>=60||d.rows>0||d.cm>0;
const dayTxt=k=>{const d=new Date(k+'T12:00:00');return`${d.getMonth()+1}/${d.getDate()}`},
r1=v=>Math.round(v*10)/10;
const FNS='<svg class="fnm" viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0-10L2.900-3.600L9.800-3L4.600 1.600L6.100 8.400L0 4.900L-6.100 8.400L-4.600 1.600L-9.800-3L-2.900-3.600Z" fill="#FFD45C" stroke="#B07A22" stroke-width="1.600" stroke-linejoin="round"/></svg>',
FNT='Finished on this day',
DUT='Due today',
DUS='<svg class="dum" viewBox="-12 -12 24 24" aria-hidden="true"><path d="M-6 10V-9" fill="none" stroke="#A93555" stroke-width="2.200" stroke-linecap="round"/><path d="M-6-9L8-5L-6-0.500Z" fill="#E8758F" stroke="#A93555" stroke-width="1.600" stroke-linejoin="round"/></svg>',
dueN=p=>p.due?Math.round((new Date(p.due+'T12:00')-new Date(dk()+'T12:00'))/864e5):null,
dueTxt=p=>{
 const d=dueN(p),t=new Date(p.due+'T12:00'),a=`${t.getMonth()+1}/${t.getDate()}`;
 return p.status=='done'?a:d>1?`${a}, ${d} day${(d)==1?'':'s'} left`:d==1?`${a}, due tomorrow`:d==0?`${a}, due today`:`${a}, date has passed`
},
pInfo=p=>{
 const l=[
  p.size&&['Size',esc(p.size)],
  p.co&&['Total stitches',`${p.co} sts`],
  (p.gs||p.gr)&&['Gauge',[p.gs&&`${p.gs} sts`,p.gr&&`${p.gr} row${(p.gr)==1?'':'s'}`].filter(Boolean).join(' ')],
  p.due&&['Due date',dueTxt(p),'du'],
  p.who&&['For whom',esc(p.who)],
  p.fx&&['What I changed',esc(p.fx)]
 ].filter(Boolean);
 return l.length?`<div class="pif">${l.map(([k,v,c])=>`<span${c?` class="${c}"`:''}><b>${k}</b>${v}</span>`).join('')}</div>`:''
},
calDue=k=>{
 const l=S.projects.filter(p=>p.status!='done'&&p.due==k);
 return l.length?`<div class="grp dyl dyu">${l.map(p=>`<button data-a="openP" data-id="${p.id}" class="dyi">${artOf(p,'thumb')}<span><b>${esc(p.name)}</b><small>${DUT}</small></span><strong>${DUS}</strong></button>`).join('')}</div>`:''
},
fnDays=p=>p.created&&p.done>=p.created?Math.max(1,Math.round((new Date(dk(new Date(p.done))+'T12:00')-new Date(dk(new Date(p.created))+'T12:00'))/864e5)+1):0,
fnTxt=p=>{const n=fnDays(p);return n?n>1?`Took ${n} day${(n)==1?'':'s'}`:'Made in one day':''},
fnLine=p=>{
 const a=new Date(p.created),b=new Date(p.done),t=fnTxt(p);
 return t?`<p class="fnd">${FNS}<span><b>${t}</b><small>Started ${a.getMonth()+1}/${a.getDate()}, finished ${b.getMonth()+1}/${b.getDate()}</small></span></p>`:''
},
FNL=n=>`, ${n} finished`,
calFin=k=>{
 const l=S.projects.filter(p=>p.status=='done'&&p.done&&dk(new Date(p.done))==k);
 return l.length?`<div class="grp dyl dyf">${l.map(p=>`<button data-a="openP" data-id="${p.id}" class="dyi">${artOf(p,'thumb')}<span><b>${esc(p.name)}</b><small>${[FNT,fnTxt(p)].filter(Boolean).join(' · ')}</small></span><strong>${FNS}</strong></button>`).join('')}</div>`:''
};
function dayL(){
 const k=calD,
 d=dayN(k),
 now=k==dk(),
 R=d.L.reduce((t,[,v])=>t+(v.u?0:v.r),0),
 T=d.L.reduce((t,[,v])=>t+v.s,0),
 lr=d.rows-R,
 ls=d.sec-T,
 tot=[d.rows&&d.rows+' rows',d.cm&&r1(d.cm)+'cm',d.sec>=60&&hm(d.sec)].filter(Boolean).join(', ');
 return`<div class="dyh"><h2>${now?'Today':dayTxt(k)}</h2><span class="muted">${now?dayTxt(k):''}</span></div>${calFin(k)}${calDue(k)}${dayOn(d)||d.L.length?`<div class="grp dyl">${d.L.map(([id,v])=>{const p=P(id),q=p||{id,kind:v.k,color:v.c,rows:0,status:'ing'};return`<${p?`button data-a="openP" data-id="${id}"`:'div'} class="dyi">${artOf(q,'thumb')}<span><b>${esc(p?.name||v.n)}</b><small>${v.on?'Knitting now, ':''}${v.s>=60?hm(v.s):v.on?'Just started':'Not timed'}${p?'':', deleted project'}</small></span><strong>${v.r>0?`${r1(v.r)}<small>${v.u?'cm':' rows'}</small>`:'<small>No rows yet</small>'}</strong></${p?'button':'div'}>`}).join('')}${lr>0||ls>=60?`<p class="dyo">${d.L.length?'Also':'Total'} ${[lr>0&&lr+' rows',ls>=60&&hm(ls)].filter(Boolean).join(', ')}<small>Recorded before rows were split by project</small></p>`:''}</div>${d.L.length>1?`<p class="muted dyt">Total ${tot}</p>`:''}${(q=>q?`<button type="button" class="lkp" data-i="clock" data-a="secS" data-id="${q[0]}" data-k="${k}">Take off time left running</button>`:'')(d.sec>=21600?d.L.filter(([i,v])=>P(i)&&v.s>=60).sort((a,b)=>b[1].s-a[1].s)[0]:d.L.find(([i,v])=>P(i)&&v.s>=10800))}`:`<p class="muted dyt">${now?'No knitting yet today.':k>dk()?'This day hasn\'t come yet.':calFin(k)||calDue(k)?'':'You rested this day.'}</p>`}`
}
function cal(){
 const y=calM.getFullYear(),m=calM.getMonth(),f=new Date(y,m,1).getDay(),n=new Date(y,m+1,0).getDate(),ym=dk(new Date(y,m,1,12)).slice(0,7);
 if(!calD||!calD.startsWith(ym)){const L=Object.keys(S.days).filter(k=>k.startsWith(ym)&&dayOn(dayN(k))).sort();calD=dk().startsWith(ym)?dk():L.at(-1)||ym+'-01'}
 const FN={},DU={};
 for(const p of S.projects)if(p.status=='done'&&p.done)(FN[dk(new Date(p.done))]||=[]).push(p);
 else if(p.due)DU[p.due]=1;
 let c='',ts=0,tr=0,tc=0,td=0;
 for(let i=0;i<f;i++)c+='<i></i>';
 for(let d=1;d<=n;d++){
  const k=dk(new Date(y,m,d,12)),x=dayN(k),has=dayOn(x),fn=FN[k],top=x.L[0],q=top&&P(top[0]);
  if(has){ts+=x.sec;tr+=x.rows;tc+=x.cm||0;td++}
  c+=`<button class="day ${has?'has':''} ${k==dk()?'today':''}${fn?' fin':''}" data-a="day" data-id="${k}" aria-pressed="${k==calD}" aria-label="${m+1}/${d}${(has?`, ${x.rows} row${(x.rows)==1?'':'s'}`:'')+(fn?FNL(fn.length):'')}">${has?`<svg viewBox="-18 -18 36 36" width="100%">${((c,r)=>ball(c,r,[],{s:1,w:2.2}))(top?wool(hex(q?pcol(q):top[1].c)):'#B65F78',Math.min(17,14+x.sec/1500))}</svg>`:''}<em>${d}</em>${fn?FNS:''}${DU[k]?DUS:''}</button>`
 }
 $('#view').innerHTML=`<div class="page calp"><div class="head"><h1>${LANG=='en'?new Date(y,m).toLocaleDateString('en',{month:'short',year:'numeric'}):`${m+1}/${y}`}</h1>${moBtn(m+1)}<div class="mv"><button data-a="mon" data-id="-1" aria-label="Last month">‹</button><button data-a="mon" data-id="1" aria-label="Next month">›</button></div></div><div class="sum"><div><span class="muted">Days</span><b>${td}</b></div><div><span class="muted">Knitting time</span><b>${hm(ts<36e3?ts:ts-ts%3600)}</b></div><div><span class="muted">${tc&&!tr?'Length knitted':'Rows'}</span><b>${tc&&!tr?Math.round(tc*10)/10+'cm':tr+' rows'}</b></div></div><div class="cal">${[...'SMTWTFS'].map(x=>`<span>${x}</span>`).join('')}${c}</div><section id="dyl" aria-live="polite">${dayL()}</section>${calPace(y,m)}${peek(td?`You knitted on ${td} day${(td)==1?'':'s'} this month`:'Shall we knit this month\'s first row?')}</div>`;
 moFill($('#view'))
}
/* ---------- 앱 설치 ---------- */
const UA=navigator.userAgent,
isApp=()=>/TteusupApp/.test(UA)||matchMedia('(display-mode:standalone)').matches||navigator.standalone===true,
IOS=/iPhone|iPad|iPod/.test(UA)||(/Macintosh/.test(UA)&&navigator.maxTouchPoints>1),
AND=/Android/.test(UA);
let noInst=false;
try{if(/[?&]install/.test(location.search))localStorage.removeItem('tteu-noinst');noInst=!!localStorage.getItem('tteu-noinst')}catch(e){}
function inst(){
 const e=$('.inst');
 if(!e)return;
 const nv=!!window.TteuNative||/TteusupApp/.test(UA),mv=AND&&isApp()&&!nv&&!noInst,i=!isApp()&&!noInst,l=!S.acct;
 e.hidden=!i&&!l&&!mv;
 e.innerHTML=(l?'<button class="lg" data-a="acIn">Log in</button>':'')+(mv?'<button data-a="apk">Move to the app with widgets</button><button class="nx" data-a="noinst" aria-label="Close install guide">×</button>':i?`<button data-a="${AND?'apk':'install'}">Install app</button><button class="nx" data-a="noinst" aria-label="Close install guide">×</button>`:'');
 if(wallFit())draw()
}
window.onInstallReady=()=>{inst();if(/[?&]install/.test(location.search)&&!isApp())instSheet()};
const SHARE='<svg viewBox="0 0 24 24"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>',
PLUS='<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',
DOTS='<svg viewBox="0 0 24 24"><path d="M12 5v.1M12 12v.1M12 19v.1" stroke-width="3"/></svg>';
function instSheet(){
 if(AND&&!window.TteuNative)return A.apk();
 if(window.installEv)return sheet(`<h2>Install it as an app?</h2><p>Your phone will ask once more after you tap. Choose <b>Install</b> and it'll appear on your home screen.</p><button class="btn main" style="width:100%" data-a="doinst">Install now</button>`);
 if(IOS)return iosInst();
 if(AND)return sheet(`<h2>Install on Galaxy</h2><p>This window can't install it directly. Open it in Chrome and you'll see an install button.</p><a class="btn main" style="display:grid;place-items:center;text-decoration:none" href="intent://${location.host}${location.pathname}?install=1#Intent;scheme=https;package=com.android.chrome;end">Open in Chrome</a><div class="sec">If Chrome doesn't show the button either</div><ol class="steps"><li>Tap the three dots at the top right${DOTS}</li><li>Choose ‘Add to Home screen’ or ‘Install app’${PLUS}</li></ol>`);
 sheet(`<h2>Install on a computer</h2><p>Click the install icon on the right of Chrome's address bar, or open this address on your phone to install.</p>`)
}
addEventListener('appinstalled',()=>{window.installEv=null;noInst=true;inst();close();toast('Installed! Open it from your home screen')});
/* ---------- 아이폰 설치 안내 ----------
   누르는 동작 하나에 그림 하나. 마지막 창은 위쪽에 붙어서, 폰 메뉴가 아래를 덮어도 순서가 보인다.
   길: n 점 셋(iOS 26) / o 아래 공유 단추(그 전) / c 위쪽 공유 단추(크롬) / e 자리를 모르는 브라우저와 아이패드 / a 사파리로 옮기기 */
const IIA=/KAKAOTALK/i.test(UA)?'k':/Instagram/i.test(UA)?'i':/NAVER\(inapp/i.test(UA)?'n':/FBA[NV]|\bLine\//.test(UA)?'f':'',
iiGuess=()=>IIA?'a':/CriOS/.test(UA)?'c':/EdgiOS|FxiOS|Whale|DuckDuckGo|OPiOS|OPT\/|GSA\//.test(UA)||!/iPhone|iPod/.test(UA)?'e':+(/Version\/(\d+)/.exec(UA)||[])[1]>=26?'n':'o',
IIW={n:['dot','menu','up','row','add','home'],o:['low','up','row','add','home'],c:['top','up','row','add','home'],e:['any','up','row','add','home'],a:['copy','saf','hold','paste']};
let ii={k:'',s:0,lg:0};
/* 그림: 폰은 쓰는 부분만 크게. 눌러야 할 곳은 노란 칠과 빨간 동그라미 */
const iiC=(p,z,w,c,s=3,a=.5)=>crInk(p,z,w,c,rnd(s),a,2.6),
iiR=(x,y,w,h,r)=>{const P=[],A=(X,Y,t)=>{for(let i=0;i<=5;i++){const q=(t+i/5)*Math.PI/2;P.push([X+Math.cos(q)*r,Y+Math.sin(q)*r])}},L=(x0,y0,x1,y1)=>{const n=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/9));for(let i=1;i<n;i++)P.push([x0+(x1-x0)*i/n,y0+(y1-y0)*i/n])};
 A(x+w-r,y+h-r,0);L(x+w-r,y+h,x+r,y+h);A(x+r,y+h-r,1);L(x,y+h-r,x,y+r);A(x+r,y+r,2);L(x+r,y,x+w-r,y);A(x+w-r,y+r,3);L(x+w,y+r,x+w,y+h-r);return P},
iiB=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,
iiT=(x,y,t,s=13,c='#3B2A36',o='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" ${o}>${t}</text>`,
iiS=(x,y,k=1,c='#3B2A36')=>`<path transform="translate(${x-12*k} ${y-12*k}) scale(${k})" d="M12 14.500V3M8 6.800l4-4 4 4M8 10H5.500v10.500h13V10H16" fill="none" stroke="${c}" stroke-width="2"/>`,
iiO=(x,y,a,b,s=5)=>iiC(crRing(x,y,a,b,22),true,4.2,'#D2335C',s,.9),
iiV=(x,y,l,d=1,s=8)=>iiC([[x,y],[x+2,y+l*.5*d],[x,y+l*d]],false,5,'#D2335C',s)+iiC([[x-9,y+(l-10)*d],[x,y+l*d],[x+9,y+(l-10)*d]],false,5,'#D2335C',s+1),
iiI=(x,y,w)=>`<image href="icon-192.png" x="${x}" y="${y}" width="${w}" height="${w}" clip-path="inset(0 round ${w*.23}px)"/>`,
/* 폰 아래쪽 u=0, 위쪽 u=1. 안에 i를 그린다 */
iiP=(u,i,bg='#EEF4DE')=>{const y=u?14:-60;
 return iiB(40,y,240,272,34,'#F3DDE2')+iiB(49,y+9,222,254,26,bg)+`<clipPath id="iic${u}"><rect x="49" y="${y+9}" width="222" height="254" rx="26"/></clipPath><g clip-path="url(#iic${u})">${i}</g>`+iiC(iiR(40,y,240,272,34),true,3.4,'#A07688',2,.6)},
iiG=(y=-20,h=150)=>iiI(132,y+34,56)+iiB(70,y+108,180,10,5,'#D3E3B6')+iiB(96,y+126,128,10,5,'#D3E3B6'),
/* 공유 창 */
iiW=(i,y=46)=>iiB(49,y,222,220,20,'#FFFDFB')+iiB(146,y+7,28,4,2,'#DCCDD3')+i,
iiL=(y,f='#F4EBE8')=>iiB(62,y,196,34,11,f),
iiD=(y,w)=>iiB(74,y+13,w,8,4,'#DCCDD3')+iiB(230,y+9,16,16,5,'#DCCDD3'),
IIP={
 dot:()=>iiP(0,iiG()+iiB(60,148,32,32,16,'#fff')+`<path d="M79 157l-7 7 7 7" fill="none" stroke="#B5A0AA" stroke-width="2.400"/>`+iiB(99,148,122,32,16,'#fff')+iiT(160,168.500,'Address bar',12.5,'#8A7480','text-anchor="middle"')+iiB(228,148,32,32,16,'#FFE58A')+[237,244,251].map(x=>`<circle cx="${x}" cy="164" r="2.300" fill="#3B2A36"/>`).join(''))+iiO(244,164,25,24)+iiV(244,92,38),
 menu:()=>iiP(0,iiG()+iiB(118,18,146,166,18,'#FFFDFB')+iiB(126,26,130,36,11,'#FFE58A')+iiS(144,44,.85)+iiT(162,49,'Share',14.5)+[74,106,138].map((y,i)=>iiB(136,y,16,16,5,'#E6D9DD')+iiB(162,y+4,[72,54,64][i],8,4,'#E6D9DD')).join(''))+iiO(190,44,76,25),
 low:()=>iiP(0,iiG(-34)+iiB(49,118,222,86,0,'#FFFDFB')+iiB(49,170,222,33,26,'#FFFDFB')+iiB(62,124,196,26,10,'#F1E6E6')+iiT(76,141.500,'Address bar',12,'#8A7480')+'<path d="M75 168l-6 7 6 7M110 168l6 7-6 7M194 169c5-2 8-1 10 1 2-2 5-3 10-1v13c-5-2-8-1-10 1-2-2-5-3-10-1z" fill="none" stroke="#B5A0AA" stroke-width="2.200"/>'+iiB(236,168,14,14,4,'#B5A0AA')+iiB(239,171,8,8,2,'#FFFDFB')+iiB(145,160,30,30,10,'#FFE58A')+iiS(160,174.500,.95))+iiO(160,175,25,23)+iiV(160,100,42),
 top:()=>iiP(1,iiG(84)+iiB(49,23,222,60,26,'#FFFDFB')+iiB(49,50,222,38,0,'#FFFDFB')+iiB(60,48,196,32,16,'#F1E6E6')+iiT(76,68.500,'Address bar',12.5,'#8A7480')+iiB(224,49,30,30,15,'#FFE58A')+iiS(239,63.500,.9))+iiO(239,64,25,24)+iiV(239,142,42,-1),
 any:()=>iiC(iiR(112,58,96,96,26),true,3.4,'#A07688',2,.6).replace(/^/,iiB(112,58,96,96,26,'#FFE58A'))+iiS(160,106,2.7)+iiO(160,106,74,70),
 up:()=>iiP(0,iiW([78,116,154].map((x,i)=>`<circle cx="${x+4}" cy="76" r="14" fill="${['#F8D5DC','#DCE8C6','#F6E3B8'][i]}"/>`).join('')+`<circle cx="196" cy="76" r="14" fill="#D9E3EE"/><circle cx="234" cy="76" r="14" fill="#EADCF0"/>`+[100,139,178].map((y,i)=>iiL(y)+iiD(y,[86,62,76][i])).join('')))+iiV(160,182,90,-1),
 row:()=>iiP(0,iiW([62,145].map((y,i)=>iiL(y)+iiD(y,[86,62][i])).join('')+iiL(101,'#FFE58A')+iiT(74,122.500,'Add to Home Screen',13.5)+iiB(229.500,109.500,17,17,5,'#3B2A36')+iiB(231.500,111.500,13,13,3.500,'#FFE58A')+'<path d="M238 114.500v7M234.500 118h7" stroke="#3B2A36" stroke-width="2"/>'))+iiO(160,118,108,27),
 add:()=>iiP(1,iiW(iiT(147,62,'Add to Home Screen',12,'#3B2A36','text-anchor="middle"')+iiB(62,54,18,8,4,'#DCCDD3')+iiB(218,42,42,30,11,'#FFE58A')+iiT(239,62,'Add',13.5,'#3B2A36','text-anchor="middle"')+iiL(90).replace('height="34"','height="54"')+iiI(70,97,40)+iiT(122,122,'Knitwood',14)+(ii.k=='n'?iiL(154).replace('height="34"','height="40"')+iiT(72,178.500,'Open as Web App',12.5)+iiB(216,163,34,21,10.5,'#6DB36B')+'<circle cx="239.500" cy="173.500" r="8.500" fill="#fff"/>':''),23))+iiO(239,57,29,24)+iiV(239,136,48,-1),
 home:()=>iiP(1,[[66,0],[118,1],[170,2],[222,3],[66,4]].map(([x,i])=>iiB(x,i>3?104:44,34,34,9,['#F8D5DC','#F6E3B8','#D9E3EE','#EADCF0','#F6E3B8','#D9E3EE'][i%6])).join('')+iiI(164,98,46)+iiT(187,162,'Knitwood',13.5,'#3B2A36','text-anchor="middle"'),'#DDEBC2')+iiO(187,131,50,56),
 copy:()=>iiC(iiR(50,78,220,76,20),true,3.4,'#A07688',2,.6).replace(/^/,iiB(50,78,220,76,20,'#FFFDFB'))+iiB(64,98,36,36,11,'#FFE58A')+'<path d="M79.500 118.500l5-5M79 113l-3 3a5 5 0 0 0 7 7l3-3M85 119l3-3a5 5 0 0 0-7-7l-3 3" fill="none" stroke="#3B2A36" stroke-width="2" transform="translate(0 0)"/>'+iiT(112,113,'Knitwood',14)+iiT(112,131,location.host.replace(/^www\./,'').slice(0,22),11.5,'#8A7480'),
 saf:()=>iiP(0,[66,118,222].map((x,i)=>iiB(x,20,34,34,9,['#F8D5DC','#F6E3B8','#EADCF0'][i])).join('')+iiB(59,128,202,58,20,'#F7FAEE')+[70,218].map((x,i)=>iiB(x,140,34,34,9,['#D9E3EE','#F8D5DC'][i])).join('')+iiB(138,135,44,44,12,'#FFFDFB')+'<circle cx="160" cy="157" r="17" fill="#8DBBDD"/><path d="M169 148l-6 12-6-6z" fill="#D2335C"/><path d="M151 166l6-12 6 6z" fill="#fff"/>','#DDEBC2')+iiO(160,157,33,31)+iiV(160,68,48),
 hold:()=>iiP(0,iiG(-34)+iiB(62,144,196,36,18,'#FFE58A')+iiT(160,167,'Address bar',13.5,'#3B2A36','text-anchor="middle"'))+iiO(160,162,108,28)+iiV(160,82,42),
 paste:()=>iiP(0,iiG(-34)+iiB(62,144,196,36,18,'#fff')+iiT(160,167,'Address bar',13.5,'#8A7480','text-anchor="middle"')+iiB(84,84,152,40,14,'#FFE58A')+iiT(160,109,'Paste',14.5,'#3B2A36','text-anchor="middle"'))+iiO(160,104,90,29)
},
/* 작은 그림은 눌러야 할 곳만 가까이 */
IIZ={dot:'132 84 148 112',menu:'112 4 166 125',low:'110 124 100 75',top:'146 14 150 113',any:'72 24 176 164',up:'70 72 180 135',row:'46 46 228 172',add:'204 30 72 54',home:'104 68 166 125'},
iiX=(k,z)=>`<svg viewBox="${z?IIZ[k]:k=='copy'?'30 40 260 152':'20 0 280 224'}" aria-hidden="true">${IIP[k]()}</svg>`,
/* 그림마다 [할 일, 덧붙이는 말, 작은 그림 아래 말] */
IIM={
 dot:()=>['Tap the dots by the address bar','They\'re at the very bottom of the screen.','The dots'],
 menu:()=>['Tap ‘Share’','It has an arrow pointing up.','Share'],
 low:()=>['Tap the share button, bottom center','If it\'s hidden, scroll the page down a little.','Share button'],
 top:()=>['Tap share, right of the address bar','It\'s a square with an arrow going up.','Share button'],
 any:()=>['Find this share button and tap it','Look near the address bar.','Share button'],
 up:()=>['Swipe up on the menu that opens','The button you need is further down.','Swipe up'],
 row:()=>['Tap ‘Add to Home Screen’',ii.k=='c'||ii.k=='e'?'<button type="button" class="lk" data-a="iiGo" data-id="a">Not there? Open in Safari</button>':'Not there? Add it with ‘Edit Actions’ at the bottom.','Add to Home'],
 add:()=>['Tap ‘Add’ at the top right',ii.k=='n'?'Leave ‘Open as Web App’ on.':'If you see ‘Open as Web App’, keep it on.','Add'],
 home:()=>['Open Knitwood from your home screen',S.acct?'Log in once and your records carry on.':'Use this icon from now on.','Open Knitwood'],
 copy:()=>['First, copy the link',{k:'You can\'t install from inside KakaoTalk.',i:'You can\'t install from inside Instagram.',n:'You can\'t install from inside the NAVER app.'}[IIA]||'You can install from Safari too.'],
 saf:()=>['Open Safari from your home screen','It looks like a blue compass.'],
 hold:()=>['Press and hold the address bar','Keep holding until a button appears.'],
 paste:()=>['Tap ‘Paste’','The steps continue once Knitwood opens.']
},
iiUrl=()=>location.origin+location.pathname+'?install=1';
function iiDraw(){
 const W=IIW[ii.k],n=W.length,a=ii.k=='a',s=ii.s,k=W[s],h=a?'Open in Safari':'Install on iPhone',dif=a?'':'<button type="button" class="lk" data-a="iiDif">My screen looks different</button>';
 smk('ii',iiDraw);
 if(!k)return sheet(`<h2>Now try it yourself</h2><p class="muted iig">Leave this open and tap along, one by one.</p><ol class="iit">${W.map((q,i)=>`<li>${iiX(q,1)}<span><b>${i+1}</b>${IIM[q]()[2]}</span></li>`).join('')}</ol><div class="iil">${dif}<button type="button" class="lk" data-a="iiTo" data-id="0">Start over</button></div>`);
 const[t,m]=IIM[k](),
 rec=k=='copy'&&!S.acct&&!bxEmpty(S)?'<p class="muted iin">With an account, your records carry on in Safari too.</p><div class="iil iir"><button type="button" class="lk" data-a="acNew">Create account</button></div>':'';
 sheet(`<h2>${h}</h2><div class="stb" role="img" aria-label="Step ${s+1} of ${n}"><i><b style="width:${(s+1)/n*100}%"></b></i><span aria-hidden="true">${s+1}/${n}</span></div>${a||s?'':'<p class="muted iin">Not an App Store app, and no widgets. It opens right from your home screen.</p>'}<div class="iip${a||s?'':' ii0'}">${iiX(k)}</div><div class="iim" tabindex="-1"><b>${t}</b><p>${m}</p></div>${rec}<div class="row iib">${s?`<button type="button" class="btn" data-a="iiTo" data-id="${s-1}">Back</button>`:''}${k=='copy'?'<button type="button" class="btn main" data-a="iiCp">Copy link</button>':k=='paste'?'<button type="button" class="btn main" data-a="close">Got it</button>':`<button type="button" class="btn main" data-a="iiTo" data-id="${s+1}">Next</button>`}</div>${a?s||IIA!='k'?'<div class="iil"></div>':`<div class="iil"><a class="lk" href="kakaotalk://web/openExternal?url=${encodeURIComponent(iiUrl())}">Open in your browser now</a></div>`:`<div class="iil">${dif}</div>`}`)
}
function iosInst(){
 if(isApp())return;
 ii={k:iiGuess(),s:0,lg:ii.lg};
 // 기록이 있는데 계정이 없으면 계정부터. 한 번 지나가면 다시 막지 않는다
 if(ii.k!='a'&&!S.acct&&!bxEmpty(S)&&!ii.lg){
  smk('iiLg',iosInst);
  return sheet('<h2>Bring your records along?</h2><p class="iig">Log in on the installed app and your records carry on. Just create your account here first.</p><button type="button" class="btn main wd" data-a="acNew">Create account</button><button type="button" class="btn wd" data-a="acIn">Log in</button><div class="iil"><button type="button" class="lk" data-a="iiSk">Show me the steps first</button></div>')
 }
 iiDraw()
}
const IIAct={
 iiSk(){ii.lg=1;iosInst()},
 iiTo(n){ii.s=+n;iiDraw();$('#sheet .iim')?.focus({preventScroll:true})},
 iiGo(k){ii.k=k;ii.s=0;iiDraw()},
 iiDif(){smk('iiDif',IIAct.iiDif);sheet(`<h2>Which looks like yours?</h2><div class="iid">${[['n','dot','Dots below'],['o','low','Share, below'],['c','top','Share, on top'],['e','any','Somewhere else']].map(([k,p,t])=>`<button type="button" data-a="iiGo" data-id="${k}">${iiX(p,1)}<b>${t}</b></button>`).join('')}</div><div class="iil"><button type="button" class="lk" data-a="iiGo" data-id="a">Can't find it? Open in Safari</button></div>`)},
 async iiCp(){
  const u=iiUrl();
  try{await navigator.clipboard.writeText(u)}catch(e){
   // 복사를 막아 둔 창: 주소를 보여 주고 직접 고르게 한다
   if(!$('#iiu'))$('#sheet .iib').insertAdjacentHTML('beforebegin',`<input id="iiu" readonly value="${esc(u)}" aria-label="Knitwood link">`);
   const i=$('#iiu');i.focus();i.select();i.setSelectionRange(0,999);
   let ok=0;try{ok=document.execCommand('copy')}catch(e){}
   if(!ok){$('#sheet .iib .main').dataset.a='iiTo';$('#sheet .iib .main').dataset.id=1;$('#sheet .iib .main').textContent='Next';return toast('Press and hold the link to copy it')}
  }
  toast('Link copied');IIAct.iiTo(1)
 }
};
/* ---------- 작품 ---------- */
// 짧은 말 네 개까지는 폭이 같은 한 줄로, 나머지는 칸으로
const isSeg=(n,o)=>n!='yarn'&&o.length>1&&o.length<5&&o.every(([,l,c])=>!c&&(LANG=='en'?l.length*o.length<43:l.length<8)&&!l.includes('<'));
const swr=(n,on,t,d='')=>`<button type="button" class="gr swr" role="switch" aria-checked="${!!on}" data-a="sw" data-id="${n}"><span><b>${t}</b>${d?`<small>${d}</small>`:''}</span><i></i></button>`,
grw=(t,d,h)=>`<div class="gr"><b>${t}</b>${d?`<small>${d}</small>`:''}${h}</div>`,
gon=(a,t,d='')=>`<button type="button" class="gr gon" data-a="${a}"><span><b>${t}</b>${d?`<small>${d}</small>`:''}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`;
const pick=(name,val,opts)=>`<div class="pick${isSeg(name,opts)?' seg':''}" data-n="${name}">${opts.map(([v,l,c=''])=>`<button type="button" class="${c}" data-a="pk" data-v="${esc(v)}" aria-pressed="${String(v)==String(val)}" ${c.startsWith('sw')?`aria-label="${esc(l)}"`:''}>${c.startsWith('sw')?`<svg viewBox="-10 -10 20 20"><rect x="-10" y="-10" width="20" height="20" fill="${v}"/></svg>`:l}</button>`).join('')}</div>`;
const pv=n=>$(`#sheet [data-n="${n}"] [aria-pressed=true]`)?.dataset.v??'';
function openP(id){
 const p=P(id);
 if(!p)return;
 const u=U(p),dn=p.status=='done',mk=(p.marks||[]).sort((a,b)=>(a.pt||'').localeCompare(b.pt||'')||a.row-b.row),lk=p.links||[],pt=!dn&&p.parts?.length;
 smk('p',()=>P(id)?openP(id):close()),sheet(`<h2>${esc(p.name)}</h2><div class="prv">${dn?pairOf(p):wkCv(p,'big')}<b>${dn?'All done':p.goal?`${p.rows}${u} of ${p.goal}${u}`:`${p.rows}${u}`}</b></div><div class="st3"><button type="button" data-a="secS" data-id="${id}">${(p.sec||0)>=60||S.timer?.pid==id?`<b>${hm((p.sec||0)+(S.timer?.pid==id?running():0))}</b><small>Edit knitting time</small>`:'<b>Not timed</b><small>Add knitting time</small>'}</button>${dn?`<div><b>${Math.round(p.rows*10)/10}${u}</b><small>Total ${u=='cm'?'Length':' rows'}</small></div>`:`<div><b>${p.goal?Math.max(0,Math.round((p.goal-p.rows)*10)/10)+u:'No limit'}</b><small>${p.goal?'To go':'Goal'}</small></div><button type="button" data-a="left" data-id="${id}"><b>${leftKnown(p)?qn(leftOf(p)):'Yarn'}</b><small>${leftKnown(p)?'Edit yarn left':'Note yarn left'}</small></button>`}</div>${pchT(p)}${p.needle?`<p class="muted ndp">${ndDot(p)}${esc(p.needle)}</p>`:''}${pInfo(p)}${duRow(p)}${p.lt&&!dn?`<p class="muted ndp">Last counted: ${agoT(p.lt)}</p>`:''}${p.note?`<p style="white-space:pre-wrap">${esc(p.note)}</p>`:''}
 <div class="row">${dn?`<button class="btn main" data-a="fcS" data-id="${id}">Finished card</button>`:`<button class="btn main" data-a="use" data-id="${id}">Knit this</button>`}<button class="btn" data-a="pattern" data-id="${id}">${p.pages?.length?'View pattern':'Add pattern'}</button></div>${trBtn(p)}<div class="pick seg opst" role="group" aria-label="Status">${[['ing','Knitting'],...(p.status=='plan'||!p.rows?[['plan','To knit']]:[]),['wait','On a break'],['done','Done']].map(([k,n])=>`<button data-a="st" data-id="${id}" data-v="${k}" aria-pressed="${p.status==k}">${n}</button>`).join('')}</div>
 ${p.status=='done'&&p.done?fnLine(p):''}${dn&&!p.photos?.length?'':`<div class="sec">Photo</div><div class="photos">${(p.photos||[]).map(b=>`<button data-a="photo" data-id="${b}" data-p="${id}" aria-label="View photo"><img data-b="${b}" alt=""></button>`).join('')}<button data-a="addPhoto" data-id="${id}">Add photo</button></div>`}${p.shot?`<p class="muted">Matched the yarn color to your photo. <button type="button" class="lk" data-a="noShot" data-id="${id}">Back to chosen color</button></p>`:''}
 ${pt?ptRow(p):''}${pcRow(p)}${mk.length?`<div class="sec">Don't forget</div>${mk.map((m,i)=>`<div class="ml"><b>${esc(mkN(p,m))}</b><span>${esc(m.text)}</span><button data-a="delM" data-id="${id}" data-i="${i}" aria-label="Delete row ${m.row} note">×</button></div>`).join('')}${[...new Set(mk.map(m=>m.g).filter(Boolean))].map(g=>[g,mk.filter(m=>m.g==g)]).filter(q=>q[1].length>1).map(([g,l])=>`<button class="btn wd rmg" data-a="delG" data-id="${id}" data-g="${g}">Delete all ${l.length} repeat notes from ${u} ${l[0].row}</button>`).join('')}`:''}${lk.length?`<div class="sec">Pattern and video links</div>${lkRows(p)}`:''}
 <div class="grp opg">${dn?'':`<details class="gr fz"><summary>Add a row reminder</summary><form data-f="m" data-id="${id}">${mkSel(p)}<div class="mrow"><label class="f">At (in ${u})<input name="row" type="number" inputmode="numeric" min="1" max="99999" required placeholder="${Math.round(p.rows)+10}"></label><label class="f">To do<input name="text" maxlength="60" required placeholder="Decrease"></label><button class="btn">Add</button></div></form><button class="btn wd" data-a="rmS" data-id="${id}">Add a note every few ${u}</button></details>`}<details class="gr fz"><summary>Add a pattern or video link</summary>${lkForm(p)}</details>${p.pages?.length||lk.length?`<button class="gr gon" data-a="shS" data-id="${id}"><span><b>Send pattern to a pal</b></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`:''}${dn?'':`<details class="gr fz"><summary>Count in more detail</summary>${moreTop(p)}</details><details class="gr fz"><summary>Change project picture</summary><button class="btn wd" data-a="goalPic" data-id="${id}">${p.pic?'Use another photo':'Use a finished photo'}</button>${p.pic?`<button class="btn wd" data-a="noPic" data-id="${id}">Use the picture</button>`:''}</details>`}</div>
 <div class="row"><button class="btn" data-a="editP" data-id="${id}">Edit name and goal</button><button class="btn bad" data-a="delP" data-id="${id}">Delete</button></div>`)
}
function editY(id,copy){
 const y=S.yarns.find(y=>y.id==id)||{};
 const dl=(k)=>[...new Set(S.yarns.map(y=>y[k]).filter(Boolean))].map(v=>`<option value="${esc(v)}">`).join('');
 sheet(`<h2>${copy?'Copy in a new color':id?'Edit yarn':'Add yarn'}</h2>${id&&!copy?`<canvas class="ybig" data-y="${id}"></canvas><p class="muted ybt">${esc(yarnTxt(y))}</p><button class="btn wd ynr" data-a="rePic" data-id="${id}">${y.img?(faint(y)?'Looks blurry. Take a closer photo':'Take a closer photo to replace it'):'Add real photo'}</button>`:''}<form data-f="y" data-id="${copy?'':id||''}"><label class="f">Name<input name="name" required maxlength="40" value="${esc(y.name)}" list="yn" placeholder="Merino wool"></label><datalist id="yn">${dl('name')}</datalist><div class="two"><div class="f">Color${colBtn(hex(y.color))}</div><label class="f">How many balls<input name="qty" type="number" inputmode="decimal" step="any" min="0" placeholder="2" value="${copy||y.qty===''||y.qty==null?'':Math.round(y.qty*100)/100}"></label></div><div class="two"><label class="f">Brand<input name="brand" maxlength="40" placeholder="Optional" value="${esc(y.brand)}" list="yb"></label><label class="f">Lot number<input name="lot" maxlength="40" placeholder="It's on the label" value="${copy?'':esc(y.lot)}"></label></div><datalist id="yb">${dl('brand')}</datalist><label class="f">Gauge, notes<input name="memo" maxlength="200" value="${esc(y.memo)}" placeholder="22 sts, 30 rows per 10cm"></label><label class="f">Where did you put it?<input name="loc" maxlength="40" value="${esc(y.loc)}" list="yo" placeholder="Blue box on top of the closet"></label><datalist id="yo">${dl('loc')}</datalist><button class="btn main" style="width:100%">Save</button>${id&&!copy?`<button type="button" class="btn" style="width:100%;margin-top:10px" data-a="dupY" data-id="${id}">Copy in a new color</button><button type="button" class="btn bad" style="width:100%;margin-top:10px" data-a="delY" data-id="${id}">Delete</button>`:''}</form>`);
 ybigs()
}
const SZ=[['head','Face',85,115],['ear','Ears',50,160],['eye','Eyes',70,145],['cheek','Blush',40,190],['paw','Hands',65,150],['body','Body size',80,130]];
let szB=false,szA=false;
async function remy(){
 if(szB){szA=true;return}szB=true;
 const o={yarn:pcol(cur()),cloth:S.me.cloth,acc:S.me.acc,sz:S.me.sz,len:10,seed:3,knit:false,big:true,focus:true,paws:false,home:true},
 q=Math.min(3,G.k*dpr())*1.8;
 const f=await bake(sheetOf(S.me.kind,S.me.color,o),BOX[2]*3*q,BOX[3]*q);
 if(meArt)meArt.fo=f;
 drawPv();
 szB=false;
 if(szA){szA=false;remy()}
}
document.addEventListener('input',e=>{const k=e.target.dataset?.sz;if(k){(S.me.sz||={})[k]=+e.target.value;remy()}if(e.target.dataset?.vol){S.opt.vol=+e.target.value;setVol()}});
// 막대는 눈금을 지날 때마다 톡, 양 끝에서는 조금 더 세게
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.type!='range')return;
 const a=+t.min||0,b=+t.max||100,q=(t.value-a)/(b-a),g=Math.round(q*12);
 if(t._g==null){t._g=g;return}if(g!=t._g){t._g=g;hap(q<=0||q>=1?16:'tick')}
},true);
document.addEventListener('change',e=>{if(e.target.dataset?.sz){save();render()}if(e.target.dataset?.vol)save()});
// 꾸미기는 전부 여기 한 곳: 꼬물이, 뜨개방, 내 집
let dcT='me';
const dcTabs=t=>`<div class="ezt" role="tablist">${[['me','Wiggly'],['room','Knitting room'],['house','My home']].map(([k,n])=>`<button type="button" role="tab" data-a="dcTab" data-id="${k}" aria-selected="${k==t}">${n}</button>`).join('')}</div>`;
function decoS(t){
 if(t=='me'||t=='room')dcT=t;
 const r=S.room;
 sheet(`<div class="dhd"><h2>Decorate</h2><div class="pv"><canvas id="pv" role="img" aria-label="How it looks now"></canvas><button class="x" data-a="close" aria-label="Close">×</button></div>${dcTabs(dcT)}</div>${dcT=='me'?`${dRow()}${isD(S.me.kind)?'':`<p class="pl">Fur color</p>${pick('me.color',S.me.color,FURS.map((c,i)=>[c,['Cream','Gray','Brown','Black','White','Orange'][i],'sw']))}<p class="pl">Sweater</p>${pick('me.cloth',S.me.cloth,CLOTHS.map((c,i)=>[c,['Sky','Rose','Leaf','Butter','Lavender','Milk'][i],'sw']))}<p class="pl">Size</p><div class="szs">${SZ.map(([k,n,lo,hi])=>`<label><span>${n}</span><input type="range" min="${lo}" max="${hi}" step="1" value="${S.me.sz?.[k]||CUTE[S.me.kind]?.[k]||100}" data-sz="${k}"></label>`).join('')}<div class="lkw"><button type="button" class="lkp" data-i="dice" data-a="szR">Roll a cute size</button><button type="button" class="lkp" data-i="undo" data-a="sz0">Back to original size</button></div></div>
 <p class="pl">Extras</p>${pick('me.acc',S.me.acc,Object.entries(ACCS))}`}`:`<p class="pl">Wall color (shows in the daytime)</p>${pick('room.wall',r.wall,Object.keys(WALLS).map((k,i)=>[k,WALLN[i]||k]))}<p class="pl">Outside the window</p>${pick('room.sky',r.sky,[['auto','Current weather'],['clear','Clear'],['rain','Rain'],['snow',LANG=='en'?'Snow':LANG=='ja'?'雪':'Eyes']])}${r.sky=='auto'?`<p class="pl">Weather from where? (Weather data: Open-Meteo)</p><div class="pick">${[...CITY.map(c=>c[0]),'My location'].map(n=>`<button data-a="city" data-v="${n}" aria-pressed="${loc().n==n}">${n}</button>`).join('')}</div>`:''}
 ${[['garland','String lights']].map(([k,n])=>`<p class="pl">${n}</p>${pick('room.'+k,r[k],[[true,'Show'],[false,'Hide']])}`).join('')}`}<div class="dcend"><button class="btn main" data-a="close">Done</button></div>`);
 drawPv();
 pvKick();
 if(tab!='home'||view||!bg||!meArt)room();
 dcSee()
}
// 옆으로 미는 줄: 고른 것이 처음부터 보이게 하고, 다시 그려도 보던 자리를 지킨다
const dcRows=()=>[...document.querySelectorAll('#sheet .pick,#sheet .dcs,#sheet #roofs')];
function dcSee(){
 for(const r of dcRows()){
  const b=r.querySelector('[aria-pressed=true]')||r.querySelector('input:checked')?.parentNode;
  if(b)r.scrollLeft=b.offsetLeft-r.offsetLeft-(r.clientWidth-b.offsetWidth)/2
 }
}
function dcKeep(f){
 const t=$('#sheet').scrollTop,x=dcRows().map(r=>r.scrollLeft),n=x.length;
 f();
 const R=dcRows();
 if(R.length==n)R.forEach((r,i)=>r.scrollLeft=x[i]);
 $('#sheet').scrollTop=t
}
// 오른쪽 위 단추: 계정과 설정만 둔다. 꾸미기는 내 집에서 한다
const NWR=()=>gon('news','Notices'+(nwNew()?' <i class="nwn" role="img" aria-label="New notice">N</i>':''),NW.l[0]?esc(NW.l[0].h):'News and changes');
const VCR=()=>gon('voc','Send feedback'+(vcNew()?` <i class="nwn" aria-hidden="true">${vcNew()}</i>`:''),vcTx()||'Tell us what\'s awkward or what you\'d like');
function settings(){
 const o=S.opt;
 smk('set',settings),sheet(`<h2>Account and settings</h2>${nwNew()||vcTx()?`<div class="grp">${nwNew()?NWR():''}${vcTx()?VCR():''}</div>`:''}<div class="grp"><div class="gr acc">${dFace2()}<span><b>${esc(S.town?.n||S.acct||'Guest')}</b><small>${S.acct?`Logged in as ${esc(S.acct)}`:'Not logged in yet'}</small></span></div>${S.town?gon('nameS','Change name','Your name in Knitwood, one change only'):''}${bxRow()}${S.town&&!S.acct?gon('kShow','See home key')+gon('twLeave','Move out of Knitwood','Leave your house and move out'):''}</div>
 <h3>While knitting</h3><div class="grp">${grw('Ask if I logged my rows','When no rows are added for a while',pick('opt.ask',o.ask,[[0,'Off'],[20,'20 min'],[30,'30 min'],[60,'1 hour']]))}${grw('Wrist break reminder','While the screen is on',pick('opt.brk',o.brk,[[0,'Off'],[20,'20 min'],[40,'40 min'],[60,'1 hour']]))}${rsRow(o)}${swr('opt.hap',o.hap!==false,'Buzz on tap')}${S.town?swr('opt.fm',o.fm!==false,'Get notes from Coco residents'):''}${gon('alSheet','Alarm','You can also tap the wall clock')}${gon('snd','Sound','Music, background, needles')}${htRow()}</div>
 <h3>Knitwood village</h3><div class="grp">${swr('opt.mm',o.mm!==false,'Show mini map')}${swr('opt.ch',o.ch!==false,'Show what others say')}${S.blk?.length?gon('tkList','People you muted',`${S.blk.length} here`):''}</div>
 <h3>App</h3><div class="grp">${nwNew()?'':NWR()}${vcTx()?'':VCR()}${NW.own?gon('nwW','Write a notice','Only you can see this'):''}${gon('tpRe','Show the tips again','Shows each tab\'s tips one by one again')}${gon('prv','Privacy','What we save and who can see it')}${grw('Language','',`<div class="pick seg">${LANGS.map(([k,n])=>`<button type="button" data-a="lang" data-id="${k}" aria-pressed="${k==LANG}">${n}</button>`).join('')}</div>`)}${isApp()?window.TteuNative?gon('nvPin','Put a widget on the home screen','Count a row without opening the app'):'':(AND?'':gon('install','Install on home screen','Opens right away, like an app'))}${/Android/i.test(navigator.userAgent)&&!window.TteuNative&&!/TteusupApp/.test(navigator.userAgent)?gon('apk','Install the app','Widgets and a knitting timer notification'):''}<details class="gr fz"><summary>Save separately as a file</summary><p class="muted">${S.backup?`Last saved: ${dk(S.backup)}`:'Apart from your account, you can also save all your records as a single file.'}</p><div class="row"><button class="btn" data-a="backup">Save as file</button><button class="btn" data-a="restore">Load</button></div><button class="btn wd" data-a="snaps">Go back a few days</button></details></div><p class="muted ver">${'Knitwood'} 249</p>`)
}
const dFace2=()=>`<svg viewBox="-68 -162 136 178">${critter(S.me.kind,S.me.color,{cloth:S.me.cloth,acc:S.me.acc,knit:false})}</svg>`;
// 꾸미기 창 맨 위에 붙어 있는 미리보기: 첫 화면과 같은 그림을 크게 잘라 보여준다
function drawPv(){
 const c=$('#pv');
 if(!c||!bg||!meArt?.fo||!$('#sheet').open)return;
 const w=c.clientWidth,h=c.clientHeight,d=dpr(),W=Math.round(w*d),H=Math.round(h*d);
 if(!W)return;
 if(c.width!=W||c.height!=H){c.width=W;c.height=H}
 const x=c.getContext('2d'),
 z=soloZ(),
 top=G.E-6-(isD(S.me.kind)||['rabbit','giraffe'].includes(S.me.kind)?162:140)*z-10,
 bot=G.E+30,
 s=Math.min(h/(bot-top),w/300),
 t=calm.matches?0:performance.now()/1000,
 k=s*d;
 x.setTransform(1,0,0,1,0,0);
 x.imageSmoothingQuality='high';
 x.fillStyle='#8A5C78';
 x.fillRect(0,0,W,H);
 const X0=W/2-196*k,Y0=-top*k+(H-(bot-top)*k);
 const bw=Math.max(390*k,W);
 x.drawImage(bg,(W-bw)/2,Y0-(bw/390-k)*G.E,bw,bg.height*bw/bg.width);
 x.translate(X0,Y0);
 drawSolo(x,k,t,meArt.fo,false);
 x.fillStyle=isNight()?'#66506F':'#F4E2D8';
 x.beginPath();
 x.roundRect(-X0-20*k,(G.E+4)*k,W+40*k,80*k,14*k);
 x.fill();
 drawKnit(x,k,t,meArt.fp,false)
}
// 꾸미기 창의 미리보기가 떠 있을 때만 1초에 25번 그린다. 창을 열 때 깨운다(decoS의 pvKick)
let pvLp=0;
function pvLoop(){const on=!document.hidden&&!calm.matches&&$('#sheet').open&&!!$('#pv'),a=performance.now();try{if(on)drawPv()}finally{pvLp=document.hidden?0:setTimeout(pvLoop,on?Math.max(10,40-(performance.now()-a)):1000)}}
pvLp=setTimeout(pvLoop,40);
const pvKick=()=>{clearTimeout(pvLp);pvLp=setTimeout(pvLoop,40)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)pvKick()});
/* ---------- 파일 ---------- */
function ask(accept,multi,cam){
 return new Promise(ok=>{
  const f=$('#file');
  f.value='';
  f.accept=accept;
  f.multiple=!!multi;
  if(cam)f.setAttribute('capture','environment');
  else f.removeAttribute('capture');
  f.onchange=()=>ok([...f.files]);
  f.click()
 })
}
// 폰에 자리가 없어서 못 넣었으면 그렇게 알린다
const full=e=>e?.name=='QuotaExceededError'&&(toast('Your phone is out of space. Delete unused photos or apps, then try again'),1);
// 사진을 넣다가 아무도 안 챙긴 실패가 조용히 묻히지 않게 한다
addEventListener('unhandledrejection',e=>{const r=e.reason;full(r)||r?.ph&&toast('Couldn\'t open this photo')});
async function shrink(file,max){
 const u=URL.createObjectURL(file);
 try{
  const i=new Image();
  i.src=u;
  await i.decode().catch(e=>{e.ph=1;throw e});
  const k=Math.min(1,max/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');
  c.width=Math.round(i.naturalWidth*k);
  c.height=Math.round(i.naturalHeight*k);
  const x=c.getContext('2d');
  x.fillStyle='#fff';
  x.fillRect(0,0,c.width,c.height);
  x.drawImage(i,0,0,c.width,c.height);
  return{b:await new Promise(r=>c.toBlob(r,'image/jpeg',.86)),r:c.height/c.width}
 }finally{URL.revokeObjectURL(u)}
}
const CDN='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
function pdfjs(){
 return window.pdfjsLib?Promise.resolve(pdfjsLib):new Promise((ok,no)=>{
  const s=document.createElement('script');
  s.src=CDN+'pdf.min.js';
  s.crossOrigin='anonymous';
  s.integrity='sha512-q+4liFwdPC/bNdhUpZx6aXDx/h77yEQtn4I1slHydcbZK34nLaR3cAeYSJshoxIOq3mjEf7xJE8YWIUHMn+oCQ==';
  s.onload=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc=CDN+'pdf.worker.min.js';ok(pdfjsLib)};
  s.onerror=()=>no(Error('net'));
  document.head.append(s)
 })
}
// 길게 이어 찍은 도안은 글자가 뭉개지지 않게 여러 쪽으로 나눈다. 자른 자리의 줄이 사라지지 않게 조금씩 겹친다
async function cutTall(f){
 const u=URL.createObjectURL(f),i=new Image();
 i.src=u;
 try{await i.decode()}catch(e){return[f]}finally{URL.revokeObjectURL(u)}
 const w=i.naturalWidth,h=i.naturalHeight;
 if(h<w*2.6)return[f];
 const n=Math.min(60,Math.ceil(h/w/1.6)),L=[];
 for(let k=0;k<n;k++){
  const y=Math.max(0,Math.round(h*k/n)-(k?Math.round(w*.06):0)),c=document.createElement('canvas');
  c.width=w;
  c.height=Math.round(h*(k+1)/n)-y;
  const x=c.getContext('2d');
  x.fillStyle='#fff';
  x.fillRect(0,0,c.width,c.height);
  x.drawImage(i,0,-y);
  L.push(await new Promise(r=>c.toBlob(r,'image/jpeg',.92)))
 }
 return L
}
async function addPages(p,fs){
 const stay=!!fs;
 fs||=await ask('image/*,application/pdf',true);
 if(!fs.length)return;
 toast('Adding your pattern');
 // 넣는 사이에 다른 폰의 기록이 와서 작품이 새로 바뀔 수 있다. 다 모은 다음 지금 작품에 붙인다
 const N=[];
 let pic='';
 for(const f of fs)try{
  if(f.type=='application/pdf'||/\.pdf$/i.test(f.name)){
   const d=await pdfOpen(f);
   for(let i=1;i<=Math.min(60,d.numPages);i++){
    const g=await d.getPage(i),v0=g.getViewport({scale:1}),v=g.getViewport({scale:1500/v0.width}),c=document.createElement('canvas');
    c.width=v.width;
    c.height=v.height;
    await g.render({canvasContext:c.getContext('2d'),viewport:v}).promise;
    if(i<3&&!p.pic&&!pic&&!p.noAuto)try{
     const q=await coverBox(g,v);
     if(q){
      const m=document.createElement('canvas'),s=Math.min(1,900/Math.max(q.w,q.h));
      m.width=q.w*s;
      m.height=q.h*s;
      m.getContext('2d').drawImage(c,q.x,q.y,q.w,q.h,0,0,m.width,m.height);
      const k=uid();
      await put('blob',k,await new Promise(r=>m.toBlob(r,'image/jpeg',.9)));
      pic=k
     }
    }catch(e){}const links=(await g.getAnnotations()).filter(a=>/^https?:/i.test(a.url||'')).map(a=>{
     const q=v.convertToViewportRectangle(a.rect);
     return{u:a.url,x:Math.min(q[0],q[2])/v.width,y:Math.min(q[1],q[3])/v.height,w:Math.abs(q[2]-q[0])/v.width,h:Math.abs(q[3]-q[1])/v.height}
    });
    const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.88)),id=uid();
    await put('blob',id,b);
    N.push({b:id,r:c.height/c.width,links});
    c.width=c.height=0
   }
   if(d.numPages>60)toast('Only the first 60 pages were added')
  }
  else for(const q of await cutTall(f)){const o=await shrink(q,2000),id=uid();await put('blob',id,o.b);N.push({b:id,r:o.r})}
 }catch(e){full(e)||toast(e.message=='net'?'You need internet the first time you add a PDF':`Couldn't open ${f.name}`)}
 p=P(p.id)||p;
 (p.pages||=[]).push(...N);
 if(pic&&!p.pic)p.pic=pic;
 save();
 if(stay){panel();if(p.pages.length)toast('Pattern added. Tap the Pattern button to open it')}else if(p.pages.length)openV(p.id)
}
/* ---------- 도안 보기 ---------- */
let strokes={};
async function openV(id){
 const p=P(id);
 if(!p.pages?.length)return addPages(p);
 p.guide||={on:false,p:0,y:.8,h:.03,up:true};
 strokes={};
 for(const g of p.pages)strokes[g.b]=await get('kv','st:'+g.b)||[];
 view={id,tool:'hand',z:p.zoom||1,hist:[]};
 close();
 vdraw();
 $('#viewer [data-a=closeV]').focus({preventScroll:true});
 document.body.style.overflow='hidden';
 const s=$('.vs');
 // 폰을 눕혔거나 다른 폰에서 봤으면 쪽 너비가 다르다. 너비에 맞춰 같은 자리를 찾는다
 const w=$('.vs .pg').offsetWidth;
 s.scrollTop=(p.scroll||0)*w/(p.sw||w);
 window.bxMiss?.()
}
// 다시 그려도 누르던 단추에 그대로 머문다
const vFo=()=>{const e=document.activeElement?.closest?.('#viewer [data-a]'),s=e&&`#viewer [data-a="${e.dataset.a}"]`+(e.dataset.id?`[data-id="${e.dataset.id}"]`:'');return()=>s&&$(s)?.focus({preventScroll:true})};
function vdraw(){
 const fo=vFo();
 const p=P(view.id),v=$('#viewer'),old=$('.vs')?.scrollTop,ol=$('.vs')?.scrollLeft;
 v.hidden=false;
 v.innerHTML=`<div class="vt"><button data-a="closeV" aria-label="Close" style="font-size:24px">‹</button><button data-a="guide" aria-pressed="${p.guide.on}">Row marker</button>${[['hand','Scroll'],['pen','Pen'],['hl','Highlighter'],['er','Eraser']].map(([k,n])=>`<button data-a="tool" data-id="${k}" aria-pressed="${view.tool==k}">${n}</button>`).join('')}<button data-a="undo">Undo</button><button data-a="zoom" data-id="-1" aria-label="Smaller">−</button><button data-a="zoom" data-id="1" aria-label="Larger">+</button><button data-a="addPg">Add pages</button><button data-a="shV">To a pal</button><button data-a="clearPg">Clear pattern</button></div>
 <div class="vs ${view.tool!='hand'?'draw':''}">${p.pages.map((g,i)=>`<div class="pg" data-i="${i}" style="width:${view.z*100}%;max-width:${view.z*900}px;aspect-ratio:${1/g.r}"><img data-b="${g.b}" alt="Pattern page ${i+1}"><svg viewBox="0 0 1000 ${1000*g.r}"></svg>${p.guide.on&&p.guide.p==i?`<div class="guide"></div><div class="grip" role="slider" tabindex="0" aria-label="Move row marker" aria-valuenow="0">↕</div>`:''}</div>`).join('')}</div><div class="vb"></div>`;
 p.pages.forEach((g,i)=>ink(i));
 fillImgs(v);
 const s=$('.vs');
 if(old)s.scrollTop=old;
 if(ol)s.scrollLeft=ol;
 // 단추를 누를 때마다 새로 그리므로, 보던 자리 기억하기도 그때마다 다시 건다
 s.addEventListener('scroll',()=>{const q=view&&P(view.id);if(q){q.scroll=s.scrollTop;q.sw=$('.vs .pg').offsetWidth;q.zoom=view.z}});
 vbar();
 nav();
 fo()
}
// 다른 폰에서 이 도안의 쪽이나 표시를 바꾸면 열린 화면도 맞춘다. 그리는 중이면 손을 뗀 뒤에 한다
let vBusy=()=>0;
async function vPull(ch){
 const p=P(view.id);
 if(!p?.pages?.length)return A.closeV();
 p.guide||={on:false,p:0,y:.8,h:.03,up:true};
 for(const g of p.pages)if(!strokes[g.b])strokes[g.b]=await get('kv','st:'+g.b)||[];
 if(!view)return;
 // 단수와 단 표시줄도 다른 폰에서 바뀐 대로 맞춘다
 const q=$('.vs .guide');
 if((q?+q.closest('.pg').dataset.i:-1)!=(p.guide.on?p.guide.p:-1))ch=1;
 if(!vBusy())vbar();
 if(!ch&&[...document.querySelectorAll('.vs .pg img')].map(e=>e.dataset.b).join()==p.pages.map(g=>g.b).join())return;
 if(vBusy())view.re=1;else vdraw()
}
function ink(i){
 const g=P(view.id).pages[i],s=$(`.pg[data-i="${i}"] svg`);
 if(!s)return;
 s.innerHTML=(view.tool=='hand'?(g.links||[]).map(l=>`<a href="${esc(l.u)}" target="_blank" rel="noopener noreferrer"><rect x="${l.x*1000}" y="${l.y*1000*g.r}" width="${l.w*1000}" height="${l.h*1000*g.r}" fill="#3F6457" fill-opacity=".1" stroke="#3F6457" stroke-width="1.5"/></a>`).join(''):'')+(strokes[g.b]||[]).map(k=>`<polyline points="${(k.p[1]?k.p:[k.p[0],k.p[0]]).map(q=>q.join()).join(' ')}" fill="none" stroke="${k.t=='hl'?'#F5C518':'#C22F55'}" stroke-width="${k.t=='hl'?22:4}" stroke-opacity="${k.t=='hl'?.42:1}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')
}
function vbar(){
 const p=P(view.id),g=p.guide,e=$('.vb'),fo=vFo();
 if(!e)return;
 e.innerHTML=`${g.on?`<div class="gb"><span>Row height</span><button data-a="gh" data-id="-1" aria-label="Narrower">−</button><button data-a="gh" data-id="1" aria-label="Wider">+</button><button data-a="gd">${g.up?'Moves up':'Moves down'}</button><button data-a="gp">Bring to this page</button></div>`:''}<div class="count"><button class="minus" data-a="dec" aria-label="Remove one row">−</button><div class="num" aria-live="polite">${p.rows}<small>${un1(p.rows,U(p))}</small></div><button class="plus" data-a="inc">${U(p)=='cm'?'1cm':'1 row'} +</button></div>`;
 fo();
 gpos()
}
function gpos(){
 const g=P(view.id).guide,b=$('.guide');
 if(!b)return;
 b.style.top=g.y*100+'%';
 b.style.height=g.h*100+'%';
 $('.grip').style.top=(g.y+g.h/2)*100+'%';
 $('.grip').setAttribute('aria-valuenow',Math.round(g.y*100))
}
const seen=()=>{
 const s=$('.vs').getBoundingClientRect(),m=s.top+s.height/2;
 let b=0;
 document.querySelectorAll('.vs .pg').forEach((e,i)=>{const r=e.getBoundingClientRect();if(r.top<=m)b=i});
 return b
};
{
 const v=$('#viewer');
 let d=null;
 vBusy=()=>d;
 const at=(e,el,r)=>{const b=el.getBoundingClientRect();return[+((e.clientX-b.left)/b.width*1000).toFixed(1),+((e.clientY-b.top)/b.height*1000*r).toFixed(1)]};
 const rub=(e)=>{
  const g=d.g,
  q=at(e,d.el,g.r),
  l=strokes[g.b],
  n=l.filter(k=>!k.p.some((a,i)=>{
   const b=k.p[i+1]||a,L=(b[0]-a[0])**2+(b[1]-a[1])**2,t=L?Math.max(0,Math.min(1,((q[0]-a[0])*(b[0]-a[0])+(q[1]-a[1])*(b[1]-a[1]))/L)):0;
   return Math.hypot(a[0]+t*(b[0]-a[0])-q[0],a[1]+t*(b[1]-a[1])-q[1])<18
  }));
  if(n.length<l.length){strokes[g.b]=n;ink(d.i)}
 };
 v.addEventListener('pointerdown',e=>{
  if(!view||d)return;
  const p=P(view.id);
  if(e.target.closest('.grip')){
   const el=e.target.closest('.pg');
   d={grip:1,el,id:e.pointerId,o:e.clientY,y:p.guide.y};
   v.setPointerCapture(e.pointerId);
   e.preventDefault();
   return
  }
  if(view.tool=='hand')return;
  const el=e.target.closest('.pg');
  if(!el)return;
  const i=+el.dataset.i,g=p.pages[i];
  d={el,i,g,id:e.pointerId};
  view.hist.push([g.b,i,strokes[g.b].slice()]);
  if(view.hist.length>40)view.hist.shift();
  v.setPointerCapture(e.pointerId);
  e.preventDefault();
  if(view.tool=='er')rub(e);
  else{d.k={t:view.tool,p:[at(e,el,g.r)]};strokes[g.b]=[...strokes[g.b],d.k];ink(i)}
 });
 v.addEventListener('pointermove',e=>{
  if(!d||e.pointerId!=d.id||!view)return;
  const p=P(view.id);
  if(d.grip){const g=p.guide;g.y=Math.max(0,Math.min(1-g.h,d.y+(e.clientY-d.o)/d.el.getBoundingClientRect().height));gpos()}else if(view.tool=='er')rub(e);
  else{d.k.p.push(at(e,d.el,d.g.r));$('svg',d.el).lastElementChild.setAttribute('points',d.k.p.map(q=>q.join()).join(' '))}
 });
 const end=e=>{if(!d||e.pointerId!=d.id)return;if(!d.g)save();else if(strokes[d.g.b])put('kv','st:'+d.g.b,strokes[d.g.b]);d=null;if(view?.re){view.re=0;vdraw()}};
 v.addEventListener('pointerup',end);
 v.addEventListener('pointercancel',end);
 v.addEventListener('keydown',e=>{
  if(e.target.className=='grip'&&/Arrow(Up|Down)/.test(e.key)){const g=P(view.id).guide;g.y=Math.max(0,Math.min(1-g.h,g.y+(e.key=='ArrowUp'?-g.h:g.h)));gpos();save();e.preventDefault()}
 })
}
/* ---------- 백업 ---------- */
const b64=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
async function backup(){
 toast('Making your file');
 const o={app:'tteugaebang',state:S,blobs:{},st:{}};
 for(const k of await keys('blob'))o.blobs[k]=await b64(await get('blob',k));
 for(const k of await keys('kv'))if(k.startsWith('st:'))o.st[k]=await get('kv',k);
 const n=`Knitwood-${dk()}.json`,f=new File([JSON.stringify(o)],n,{type:'application/json'});
 try{
  if(navigator.canShare?.({files:[f]})&&/iPhone|iPad|Macintosh.*Mobile/.test(navigator.userAgent))await navigator.share({files:[f]});
  else throw 0
 }catch(e){
  if(e?.name=='AbortError')return;
  if(window.TteuNative)return TteuNative.saveFile(n,await f.text());
  const a=document.createElement('a');
  a.href=URL.createObjectURL(f);
  a.download=n;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),9e3)
 }
 S.backup=Date.now();
 save();
 settings()
}
async function restore(){
 const[f]=await ask('.json,application/json');
 if(!f)return;
 let o;
 try{o=JSON.parse(await f.text());if(o.app!='tteugaebang'||!Array.isArray(o.state?.projects)||!Array.isArray(o.state?.yarns)||[...o.state.projects,...o.state.yarns].some(q=>!q||typeof q!='object'))throw 0}catch(e){return toast('This file wasn\'t saved from Knitwood')}
 sheet(`<h2>Replace with this file?</h2><p>It has ${o.state.projects.length} project${(o.state.projects.length)==1?'':'s'} and ${o.state.yarns.length} yarn${(o.state.yarns.length)==1?'':'s'}. The records on this device will be replaced with these.</p><div class="row"><button class="btn" data-a="close">Cancel</button><button class="btn main" id="rgo">Replace</button></div>`);
 $('#rgo').onclick=async()=>{
  try{
   for(const[k,v]of Object.entries(o.blobs||{}))if(/^data:image\/(jpeg|png|webp)/.test(v))await put('blob',k,await(await fetch(v)).blob());
   for(const[k,v]of Object.entries(o.st||{}))if(k.startsWith('st:')&&Array.isArray(v))await put('kv',k,v);
   await swapS(o.state);
   save();
   close();
   render();
   toast('Loaded')
  }catch(e){toast('Couldn\'t change it. Please check your storage space')}
 }
}
/* ---------- 버튼 ---------- */
const confirmSheet=(t,m,a,id,b='Delete')=>sheet(`<h2>${t}</h2><p>${m}</p><div class="row"><button class="btn" data-a="close">Cancel</button><button class="btn bad" data-a="${a}" data-id="${id}">${b}</button></div>`);
// 되돌리기 목록의 이름: 날짜, 있으면 시각까지
const snapNm=k=>k.slice(5).replace(/(\d\d:\d\d):\d\d/,'$1');
let tmTap=-1e4;
const A={
 ...WA,
 lang(k){
  if(k==LANG)return;
  try{localStorage.setItem('tteu-lang',k);sessionStorage.setItem('tteu-hi',1)}catch(e){}save();
  setTimeout(()=>location.reload(),60)
 },
 close:shX,
 install:instSheet,
 ...IIAct,
 async doinst(){
  const e=window.installEv;
  if(!e)return instSheet();
  e.prompt();
  const r=await e.userChoice;
  window.installEv=null;
  close();
  if(r.outcome!='accepted')toast('You can also install later from Settings')
 },
 noinst(){noInst=true;try{localStorage.setItem('tteu-noinst','1')}catch(e){}inst();toast('You can install anytime from Settings')},
 tab:id=>{const tabY=A._ty||={};
  if(id!='town'&&T.camp!=null)campOut();
  const lv=tab=='town'&&id!='town';
  // 다른 탭에 다녀와도 보던 자리 그대로. 같은 탭을 다시 누르면 맨 위(달력은 이번 달)로.
  // 앱을 켜 둔 채 날이 바뀌었으면 달력은 오늘로 온다
  const same=tab==id;
  // 작품 탭은 다른 탭에 다녀오면 처음만큼만 보이니 자리도 맨 위부터
if(!same)tabY[tab]=tab=='work'?0:scrollY;
  if(id=='cal'){if(same||calT!=dk()){calM=new Date();calD=null}calT=dk()}tab=id;
  if(lv){T.amb=null;T.joy=null;sound()}
  render();
  scrollTo(0,same?0:tabY[id]||0);
 },
 ...stcA,
 ...dkA,
 inc:()=>tab=='home'&&!view&&stcOn(cur())?stcAdd(1):bump(view?P(view.id):cur(),1),
 dec:()=>tab=='home'&&!view&&stcOn(cur())?stcAdd(-1):bump(view?P(view.id):cur(),-1),
 // 두 번 톡톡 눌러도 켜자마자 꺼지거나, 쉬자마자 다시 켜지지 않게
 timer(){const n=performance.now();if(n-tmTap<700)return;tmTap=n;if(S.timer)return stop();start(cur())},
 keep(){if(S.timer){S.timer.last=Date.now();save()}close()},
 trim(){if(!S.timer)return close();const t=S.timer.last;commit(t);wake(0);sound();save();close();render();toast('Logged only up to your last row')},
 poke(_,e){
  const w=who(e);
  if(w=='clock')return hap('tick'),alSheet();
  if(w=='win')return toast(wxTxt());
  if(/^w\d$/.test(w))return openP(wallW[+w[1]].id);
  if(w=='ball')return A.left(cur().id);
  if(w=='cup')return hap('tick'),fx('cup'),cupGo();
  if(w=='blanket'){if(cur())A.inc();return}const g=guests().find(g=>g.seat===w);
  if(!g){if(w=='me'){say('me',S.timer?pickOne(['Talk to me now and I\'ll drop a stitch','One stitch, two stitches…','My hands are flying']):'Shall we knit a row today?');hearts()}return}
  hearts(w);
  sheet(`<div style="text-align:center"><svg viewBox="-66 -168 132 190" width="190" class="on">${critter(g.k,g.c,{yarn:g.y,cloth:g.s,acc:g.acc,len:g.l,seed:5})}</svg><h2 style="padding:0;margin-bottom:4px">${g.name}</h2><p class="muted">Knitting: ${g.what}. Sitting here for ${g.min} min</p></div><div class="big-p"><svg viewBox="-48 -8 96 62">${piece(g.y,46,76)}<path d="M-46 0H46" stroke="#E9C98E" stroke-width="3.4" stroke-linecap="round"/><circle cx="-46" cy="0" r="3.4" fill="#B7793C"/><circle cx="46" cy="0" r="3.4" fill="#B7793C"/></svg></div><div class="bar"><i style="width:${g.row/g.goal*100}%"></i></div><p class="muted">Row ${g.row} of ${g.goal}</p><div class="row"><button class="btn main" data-a="cheer" data-id="${g.seat}">Cheer on</button><button class="btn" data-a="chat">Chat</button></div>`)
 },
 cheer(i){
  const g=guests().find(g=>g.seat==i);
  close();
  if(!g)return;
  hearts(g.seat);
  chat('me',`${g.name}, you've got this!`);
  setTimeout(()=>gsay(g,pickOne(['Thank you! That gives me strength','Hehe, let\'s both keep going','Thanks to you, I\'ll knit one more row'])),1400)
 },
 chat(){
  sheet(`<h2>Chat</h2><p class="muted" style="margin-top:-8px">These blanket friends live in the app. You can meet real people in Knitwood village.</p><div id="clog">${clog()}</div><form data-f="c" class="cf"><input name="t" maxlength="120" autocomplete="off" aria-label="Message" placeholder="Say something?"><button class="btn main">Send</button></form>`);
  $('#clog').scrollTop=1e6
 },
 yc(){ycSheet()},
 set:settings,
 deco:t=>decoS(t),
 dcTab(t){if(t!='house')return decoS(t);if(!S.town){joinSheet();return toast('Once you have a home, you can decorate it too')}A.dcOpen()},
 editP:id=>editP(id),
 openP,
 pcX(){pcHide()},
 pickP(){
  const L=[['ing','Knitting'],['wait','On a break'],['plan','To knit']].map(([k,t])=>[t,S.projects.filter(p=>k=='ing'?!/wait|plan|done/.test(p.status):p.status==k)]).filter(q=>q[1].length);
  sheet(`<h2>What shall we knit?</h2>${L.map(([t,l])=>`${L.length>1?`<div class="sec">${t}</div>`:''}<div class="list">${l.map(p=>item(p).replace('openP','use')).join('')}</div>`).join('')}<div class="row"><button class="btn main" data-a="editP">New project</button></div>`)
 },
 use(id){
  const on=S.timer&&S.timer.pid!=id;
  if(on)commit();
  S.cur=id;
  const p=P(id);
  planGo(p);
  if(p.status!='ing')p.status='ing';
  close();
  const sit=tab=='town'&&T.camp!=null;
  if(!sit)tab='home';
  if(on)start(p);
  else{save();if(!sit)render()}if(sit){campUI();toast(`Now knitting ${jo(p.name,'','')}`)}
 },
 st(id,e,el){
  const p=P(id);
  if(p.status==el.dataset.v)return;
  const z=sqN();
  if(el.dataset.v!='plan')planGo(p);
  p.status=el.dataset.v;
  if(/plan|wait/.test(p.status)&&S.cur==id){if(S.timer?.pid==id)commit();S.cur=S.projects.find(x=>x.status=='ing')?.id||null}
  if(p.status=='done'){
   p.done=Date.now();
   if(S.timer?.pid==id)commit();
   if(S.cur==id)S.cur=S.projects.find(x=>x.status=='ing')?.id||null;
   save();
   render();
   openP(id);
   if(rmGrow(z))return rmBig(1,id);
   fx('big');hap('win');
   toast(`${DONE[kindOf(p)]||DONE.etc} ${p.photos?.length?'You can see your photo in the Projects tab':S.town&&rmNx()?'Add a photo and your room gets bigger':'Add a photo and it shows up in the Projects tab too'}`)
  }else{if(!S.cur&&p.status=='ing')S.cur=id;save();render();openP(id)}
 },
 delG(id,e,el){if(!twice(el,'Delete'))return;const p=P(id);p.marks=p.marks.filter(m=>m.g!=el.dataset.g);save();panel();openP(id)},
 delM(id,e,el){if(!twice(el,'Delete'))return;P(id).marks.splice(+el.dataset.i,1);save();panel();openP(id)},
 async addPhoto(id){
  let dy=0;
  sc=null;
  const fs=await ask('image/*',true),z=sqN();
  let p=P(id);
  for(const f of fs)try{const o=await shrink(f,1400),k=uid();await put('blob',k,o.b);p=P(id)||p;(p.photos||=[]).push(k);save();await dye(p,o.b,undefined,false);dy=1}catch(e){full(e)||toast('Couldn\'t open this photo')}p=P(id)||p;save();
  render();
  if(rmGrow(z))return rmBig(1,id,dy);
  dy?dyeSheet(p):openP(id)
 },
 photo(b,e,el){
  const id=el.dataset.p;
  sheet(`<h2>Photo</h2><img data-b="${esc(b)}" alt="Project photo" style="width:100%;border-radius:14px"><div class="row"><button class="btn" data-a="openP" data-id="${id}">Go back</button><button class="btn bad" data-a="delPh" data-id="${b}" data-p="${id}">Delete photo</button></div>`)
 },
 async delPh(b,e,el){
  if(!el.dataset.y)return void(el.dataset.y=1,el.textContent='Tap again to delete');
  const id=el.dataset.p,p=P(id);
  sqN();
  p.photos=p.photos.filter(x=>x!=b);
  // 숲에 보여 주던 사진이면 숲에서도 내린다
  const q=S.hph[id];
  if(q&&(q===b||q<3))S.hph[id]=-1;
  save();
  if(S.hph[id]<0)twSync(2);
  await del('blob',b);
  render();
  openP(id)
 },
 editY:id=>editY(id),
 dupY:id=>editY(id,true),
 delY(id){confirmSheet('Delete this yarn?',`${esc(Y(id).name)} will be taken off the shelf.`,'delY2',id)},
 delY2(id){
  S.projects.forEach(p=>{if(p.yarn==id){p.color=Y(id).color;p.yarn='';delete p.cal}});
  const oy=Y(id);
  if(oy.img)del('blob',oy.img);
  S.yarns=S.yarns.filter(y=>y.id!=id);
  save();
  close();
  render()
 },
 city(_,e,el){
  const n=el.dataset.v,
  c=CITY.find(c=>c[0]==n),
  ok=(la,lo)=>{S.opt.loc={n,la,lo};save();const s=$('#sheet').scrollTop;weather();render();if($('#sheet').open&&$('#pv'))dcKeep(decoS)};
  if(c)return ok(c[1],c[2]);
  if(!navigator.geolocation)return toast('This phone can\'t read your location. Please pick a city');
  navigator.geolocation.getCurrentPosition(p=>ok(Math.round(p.coords.latitude*10)/10,Math.round(p.coords.longitude*10)/10),()=>toast('Location access is off, so please pick a city'),{timeout:10000,maximumAge:36e5})
 },
 szR(){
  const k=S.me.kind,b=CUTE[k],o=S.me.sz||{};
  let n,t=0;
  do{
   const q=CUTS[Math.random()*CUTS.length|0];
   n={};
   for(const[j,,lo,hi]of SZ)n[j]=Math.max(lo,Math.min(hi,Math.round((b[j]||100)*(q[j]||1)*(.97+Math.random()*.06))))
  }while(++t<8&&Math.abs((o.eye||100)-n.eye)+Math.abs((o.ear||100)-n.ear)<14);
  S.me.sz=n;
  save();
  const s=$('#sheet').scrollTop;
  render();
  dcKeep(decoS)
 },
 sz0(){delete S.me.sz;save();const s=$('#sheet').scrollTop;render();dcKeep(decoS)},
 snd:()=>sndSheet(),
 sw(n,e,el){
  const b=n.split('.')[1],v=el.getAttribute('aria-checked')!='true';
  S.opt[b]=v;
  el.setAttribute('aria-checked',v);
  save();
  hap(v?'ok':'tick');
  if(b=='clk'){sndPv=v;sound()}
  if(b=='sr')sound();
  if(b=='loud')aud();
  if(b=='tick'&&v)tick(1);if(b=='fx'&&v)fx('pick')
 },
 pk(_,e,el){
  el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b==el));
  const n=el.parentNode.dataset.n;
  if(!n.includes('.')){onPick(n,el.dataset.v,el);fillImgs($('#sheet'));return}
  const[a,b]=n.split('.');
  let v=el.dataset.v;
  if(v=='true')v=true;
  else if(v=='false')v=false;
  else if(/^\d+$/.test(v))v=+v;
  S[a][b]=v;
  save();
  if(a=='opt'){if(b=='mus'||b=='amb'||b=='clk'){if(v!='none'&&!S.timer&&!S.opt.sr){S.opt.sr=true;save();$('[data-a=sw][data-id="opt.sr"]')?.setAttribute('aria-checked','true')}sound()}if(b=='solo')render();return}
  const s=$('#sheet').scrollTop;
  render();
  if(tab!='home'||view)room();
  if(n=='me.kind'||n=='me.color'||n=='me.cloth'||n=='me.acc')dcKeep(decoS)
 },
 mon(id){calM=new Date(calM.getFullYear(),calM.getMonth()+ +id,1);render()},
 day(k){
  calD=k;
  document.querySelectorAll('.day').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id==k));
  const e=$('#dyl');
  e.innerHTML=dayL();
  paint(e);
  backs();
  hap('tick')
 },
 pattern:id=>openV(id),
 closeV(){save();view=null;$('#app').inert=false;$('#viewer').hidden=true;$('#viewer').innerHTML='';document.body.style.overflow='';render();$('.dock [data-a=pattern]')?.focus({preventScroll:true})},
 tool(id){view.tool=id;vdraw()},
 undo(){const h=view.hist.pop();if(!h)return;strokes[h[0]]=h[2];put('kv','st:'+h[0],h[2]);ink(h[1])},
 zoom(id){const a=$('.vs'),h=a.clientHeight/2,m=a.scrollTop+h,c=a.clientWidth/2,x=a.scrollLeft+c,o=view.z;view.z=Math.max(1,Math.min(3,o+ +id*.5));P(view.id).zoom=view.z;vdraw();const b=$('.vs');b.scrollTop=m*view.z/o-h;b.scrollLeft=x*view.z/o-c},
 guide(){const g=P(view.id).guide;g.on=!g.on;if(g.on&&!(g.at&&g.p==seen()))A.gp(1);g.at=1;save();vdraw();if(g.on)$('.vs .guide')?.scrollIntoView({block:'nearest',inline:'nearest'})},
 gp(q){
  const g=P(view.id).guide,i=seen(),r=$(`.pg[data-i="${i}"]`).getBoundingClientRect(),s=$('.vs').getBoundingClientRect();
  g.p=i;
  g.y=Math.max(0,Math.min(1-g.h,(s.top+s.height*.5-r.top)/r.height));
  if(q!==1){save();vdraw()}
 },
 gh(id){const g=P(view.id).guide;g.h=Math.max(.006,Math.min(.2,g.h*(id>0?1.12:1/1.12)));g.y=Math.min(g.y,1-g.h);save();gpos()},
 gd(){const g=P(view.id).guide;g.up=!g.up;save();vbar()},
 addPg(){addPages(P(view.id))},
 clearPg(){confirmSheet('Clear the pattern?','The pattern and your notes on it will be deleted. Your row count stays.','clearPg2',view.id,'Clear')},
 async clearPg2(id){
  const p=P(id),o=p.pages;
  p.pages=[];
  p.guide=null;
  p.scroll=0;
  p.zoom=1;
  save();
  close();
  A.closeV();
  for(const g of o){await del('blob',g.b);await del('kv','st:'+g.b)}
 },
 backup,
 restore,
 async snaps(){
  const k=(await keys('kv')).filter(k=>k.startsWith('snap:')).sort().reverse();
  sheet(`<h2>Go back a few days</h2><p class="muted">The last record of each day you use the app is kept, up to 14 days.</p><div class="list">${k.map(x=>`<button class="btn" data-a="snap" data-id="${x}">${snapNm(x)}</button>`).join('')||'Nothing here yet.'}</div>`)
 },
 snap(k){confirmSheet('Go back to this day?',`Your records will be replaced with the last ones saved on ${snapNm(k)}. Deleted patterns and photos won't come back.`,'snap2',k,'Undo')},
 async snap2(k){const o=await get('kv',k);if(o){await swapS(o);save();sound();close();render();toast('Restored')}}
};
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-a]');
 if(!el||e.target.closest('label')==sw0&&sw0)return;
 if(!/^(inc|dec|poke|stcPlus)$/.test(el.dataset.a)&&el.tagName=='BUTTON')hap();
 const f=A[el.dataset.a];
 if(f)new Promise(r=>r(f(el.dataset.id,e,el))).catch(e=>full(e)||toast(e?.ph?'Couldn\'t open this photo':'That didn\'t work. Try once more?'))
});
document.addEventListener('submit',e=>{
 const f=e.target,k=f.dataset.f;
 if(!k)return;
 e.preventDefault();
 const d=Object.fromEntries(new FormData(f)),
 id=f.dataset.id,
 n=x=>Math.max(0,Math.floor(+x||0)),
 gg=x=>Math.min(999,Math.max(0,Math.round((+x||0)*10)/10));
 if(k=='p'){
  let p=P(id);
  const kd=pv('kind')||'etc',nw=!p,fs=dft;
  dft=[];
  if(p&&(pv('yarn')||'')!=(p.yarn||''))delete p.cal;
  if(p&&(pv('unit')||'row')!=(p.unit||'row')){
   delete p.cal;
   delete p.bq;
   let k=1;
   if(p.rows&&d.nrow!==''&&d.nrow!=null){
    const cm=pv('unit')=='cm',x=Math.min(99999,Math.max(0,+d.nrow||0));
    const o=p.rows;
    p.rows=cm?Math.round(x*10)/10:Math.round(x);
    for(const m of p.marks||[])m.row=Math.max(1,Math.round(m.row*p.rows/o));
    for(const q of p.parts||[]){const v=q.v*p.rows/o;q.v=cm?r1(v):Math.round(v);if(q.g)q.g=Math.max(1,Math.round(q.g*p.rows/o))}
    k=p.rows/o
   }
   const cm=pv('unit')=='cm',x=S.days[dk()],w=x?.w?.[p.id];
   if(w?.r&&!!w.u!=cm){
    const v=cm?r1(w.r*k):Math.round(w.r*k),[a,b]=cm?['rows','cm']:['cm','rows'];
    x[a]=Math.max(0,r1((x[a]||0)-w.r));
    x[b]=r1((x[b]||0)+v);
    w.r=v;
    w.u=cm?1:0;
    if(S.ok)S.ok.s=okSum()
   }
  }
  if(nw){p={id:uid(),rows:0,sec:0,status:'ing',marks:[],photos:[],pages:[],created:Date.now()};S.projects.unshift(p)}
  Object.assign(p,{
   kind:kd,
   name:d.name.trim()||p.name||autoName(kd),
   goal:n(d.goal),
   unit:pv('unit')||'row',
   rep:+pv('rep')||0,
   needle:pv('needle'),
   nd:ndKeep(pv('nd'),pv('needle')),
   note:d.note,
   size:(d.size||'').trim(),
   co:Math.min(99999,n(d.co)),
   gs:gg(d.gs),
   gr:gg(d.gr),
   due:/^\d{4}-\d\d-\d\d$/.test(d.due||'')?d.due:'',
   who:(d.who||'').trim(),
   fz:pv('fz')=='1',
   ...(p.shot&&mixSel.join()==rawCols(p).join().toUpperCase()&&pv('yarn')==(p.yarn||'')?{}:{shot:'',color:hex(d.color),mix:mixSel.slice(1),yarn:pv('yarn'),ymix:!!pv('yarn')&&$('#sheet form').dataset.ym=='1'})
  });
  if(nw&&!S.timer){S.cur=p.id;if(!(tab=='town'&&T.camp!=null))tab='home'}
  save();
  close();
  render();
  if(nw&&S.timer)toast(`${p.name} is in your projects. You're knitting ${cur().name} now`);
  if(fs.length)addPages(p,fs)
 }
 if(k=='yc'){
  const p=P(id),yn=pv('yarn')||'';
  Object.assign(p,{shot:'',shotMix:[],color:hex(d.color),mix:mixSel.slice(1),yarn:yn,ymix:!!yn&&f.dataset.ym=='1'});
  if(yn!=f.dataset.y0)delete p.cal;
  save();
  close();
  render();
  say('me','New color!');
  return
 }
 if(k=='d'){const p=P(id);dyeKeep(p);sc=null;close();render();say('me','That\'s my yarn!')}
 if(k=='r'){const p=P(id);if(d.rows===''&&p.rows)return toast('Please enter the number of rows');close();setRows(p,U(p)=='cm'?r1(Math.max(0,+d.rows||0)):n(d.rows))}
 if(k=='y'){
  let y=Y(id);
  if(!d.name.trim())return toast('Please enter a yarn name.');
  if(!y){y={id:uid()};S.yarns.unshift(y)}
  Object.assign(y,{name:d.name.trim(),color:hex(d.color),qty:d.qty,ov:0,out:0,brand:d.brand.trim(),lot:d.lot.trim(),memo:d.memo.trim(),loc:(d.loc||'').trim()});
  noCal(y.id);
  save();
  close();
  render()
 }
 if(k=='c'){
  const t=d.t.trim();
  if(!t)return;
  f.reset();
  chat('me',t);
  say('me',t);
  const g=near();
  if(g)setTimeout(()=>gsay(g,reply(t).replace('@',g.what)),1100+Math.random()*1400);
  return
 }
 if(k=='m'){const p=P(id);(p.marks||=[]).push({row:n(d.row),text:d.text.trim(),...(d.pt&&p.parts?.some(q=>q.id==d.pt)?{pt:d.pt}:{})});save();panel();openP(id)}
});
// 시계 글자: 타이머가 켜져 있을 때만 0.1초마다 본다
// 타이머 글자(.tm)는 초가 넘어가는 바로 그때 한 번만 바꾼다(예전에는 1초에 10번 살폈다). 타이머를 켜거나 멈추면 화면을 다시 그리면서 tmKick 이 박자를 맞춘다
let tmLp=0;
function tmLoop(){
 let d=500;
 try{if(S.timer){const r=running(),v=clock(r);for(const e of(RS||document).querySelectorAll('.tm'))if(e.textContent!=v){e.textContent=v;if(r>=36e3)e.classList.add('l')}d=Math.min(1008,Math.max(16,1008-Math.floor(r*1000)%1000))}}
 finally{tmLp=document.hidden?0:setTimeout(tmLoop,d)}
}
tmLp=setTimeout(tmLoop,100);
const tmKick=()=>{if(document.hidden)return;clearTimeout(tmLp);tmLp=setTimeout(tmLoop,0)};
document.addEventListener('visibilitychange',tmKick);
setInterval(()=>{
 const t=S.timer;
 if(!t)return;
 rsTick();
 {
  const h=Math.floor(running()/1800);
  if(t.hf==null)t.hf=h;
  else if(h>t.hf){t.hf=h;save();if(!document.hidden){hap('ten');if(!RS)hearts();toast(`${h*30} min focused… ${focT(h)}`)}else tmNote(0,h*30)}
 }
 if(S.opt.brk&&Date.now()-(t.brk||t.start)>S.opt.brk*6e4&&!document.hidden){t.brk=Date.now();save();hap([60,90,60]);toast('Time to rest your wrists. Stretch those shoulders too!')}
 // 뜨는 중인데 한동안 단을 안 적었으면 먼저 물어본다
 const from=Math.max(t.start,t.last||0,t.asked||0),gap=S.opt.ask*6e4;
 if(gap&&Date.now()-from>gap&&!document.hidden&&!RS&&Date.now()-rsAt>2500&&!$('#sheet').open&&cur()?.id==t.pid){
  t.asked=Date.now();
  save();
  hap([60,90,60,90,60]);
  const cm=U(cur())=='cm';
  rowsSheet(cm?'How many cm did you knit?':'How many rows did you knit?',`No ${cm?'length':'rows'} logged for ${S.opt.ask} min. Want to add what you've knitted so far? The timer is still running.`,0,awBtn())
 }
},1000);
setInterval(()=>{
 if(document.hidden||RS)return;
 if(tab=='home'&&!view&&!solo()&&sk()!=seatKey){const was=(seatKey||'').split(',');room();gsay(guests().find(g=>!was.includes(g.name)),'I\'m here! Mind if I sit with you?');return}
 if(Math.random()<.7)gsay(near(),pickOne(LINES),1)
},11000);
setInterval(()=>{if(tab=='home'&&!view&&!document.hidden&&!RS)room()},6e4);
document.addEventListener('visibilitychange',()=>{if(document.hidden){rsOff();if(S.timer)S.timer.hid=Date.now();flush();if(S.timer)tmNote()}else{comeback();if(tab=='home'&&!view)room();if(tab=='cal'&&!view&&calT!=dk())A.tab('cal')}});
addEventListener('pagehide',()=>{flush();try{sessionStorage.setItem('tteu-at',JSON.stringify([tab,tab=='work'&&typeof wkPn!='undefined'&&Object.keys(wkPn).length?0:scrollY,Date.now()]))}catch(e){}});
const BK=[
 ['.card,.dock,.acts .yb span,.acts span,.talk,.alone,.pen,.gear,.note,.inst,.tw1,.fb:not(.pri),.cbar,.rb,.emo button,.bub,.peek p','--hc'],
 ['.btn.main,.mlr .mly,.fb.pri,.twe,.pl1,.dtl .btn[aria-pressed=true]','--main'],
 ['.ggb','--ggb'],
 [
  '.dst,.sdb>i:not(.nwn),.acts .tb i,.dun,.fast button,.rd2,.hm .pg,.hm .hd button,.tg,.pm:not(.pl1),.page .btn:not(.main),.ms button,.stp button,.sh .btn:not(.main):not(.ggb):not(.mlx):not([data-a=dTool][aria-pressed=true]),.x',
  '--soft'
 ],
 ['#tabs,.yarn','--card'],
 ['.sh','--dbg'],
 ['.item,.grp,.st3>*,.sum>*,.cal,.ml,.pick:not(.seg)>button:not(.sw):not([aria-pressed=true]),.photos button:not([data-a=addPhoto]),.slg button','--grp'],
 ['.pick.seg,.ezt','--trk'],
 ['.pick.seg [aria-pressed=true],.ezt [aria-selected=true]','--thm'],
 ['.ggo,.swr[aria-checked=true]>i','--main'],
 ['.swr[aria-checked=false]>i','--line'],
 ['.page','--paper']
];
let bkQ=0;
function backs(){
 bkQ=0;
 if(!isNight()||!localStorage.getItem('tteu-fd')&&!/SamsungBrowser/.test(navigator.userAgent))return;
 const cs=getComputedStyle(document.documentElement);
 for(const c of document.querySelectorAll('.bk[data-q]'))if(!c.parentNode.matches(BK[c.dataset.q][0]))c.remove();
 for(const[i,[q,v]]of BK.entries())for(const e of document.querySelectorAll(q)){
  if(e.querySelector(':scope>.bk'))continue;
  const c=document.createElement('canvas');
  c.className='bk';
  c.dataset.q=i;
  c.width=c.height=2;
  c.setAttribute('aria-hidden','true');
  const x=c.getContext('2d');
  x.fillStyle=cs.getPropertyValue(v).trim();
  x.fillRect(0,0,2,2);
  if(getComputedStyle(e).position=='static')e.style.position='relative';
  e.style.isolation='isolate';
  e.append(c)
 }
}
new MutationObserver(()=>{if(!bkQ&&isNight())bkQ=requestAnimationFrame(backs)}).observe(document.body,{childList:true,subtree:true});
const hello=()=>{
 const s=$('#splash');
 if(!s)return;
 const go=()=>{s.classList.add('bye');setTimeout(()=>{s.remove();window.helloOff=1},450)};
 s.onclick=go;
 const wt=()=>{const n=performance.now();window.helloAt?setTimeout(go,Math.max(0,helloAt+2600-n)):n>4500?go():setTimeout(wt,80)};
 wt()
};
(async()=>{
 await load();
 if(document.readyState=='loading')await new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}));
 hd=0;
 if(history.state?.d){hBusy=true;history.go(-history.state.d);setTimeout(()=>{hBusy=false;nav()},500)}
 setNight();
 {
  let a;
  try{a=JSON.parse(sessionStorage.getItem('tteu-at'))}catch(e){}if(a&&Date.now()-a[2]<36e5&&!location.hash&&['home','work','town','yarn','cal'].includes(a[0])){tab=a[0];requestAnimationFrame(()=>setTimeout(()=>scrollTo(0,a[1]),60))}
 }
 render();
 weather();
 dHash();
 twHash();
 hmHash();
 hmGo();
 onb();
 {
  const m=/^#tm=(row|stop)$/.exec(location.hash);
  if(m){history.replaceState(history.state,'',location.pathname);setTimeout(()=>tmAct(m[1]),600)}else tmNote()
 }
 window.nvInit?.();
 okFix();
 hello();
 probe();
 comeback();
 catchup();
 window.dvAsk?.().then(()=>{if(!dvOff)bxHi()});
 if(/[?&]install/.test(location.search)&&!isApp())setTimeout(()=>{if(!$('#sheet').open)instSheet()},2500);
 navigator.storage?.persist?.().catch(()=>{});
 if('serviceWorker'in navigator&&location.protocol!='file:'){
  const had=navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)newVer()});
  navigator.serviceWorker.register('sw.js'+(LANG=='ko'?'':'?l='+LANG)).then(g=>{
   let at=Date.now();
   document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-at>6e5){at=Date.now();g.update().catch(()=>{})}})
  }).catch(()=>{})
 }
})();

// 뜨기 화면에 쓰는 짧은 마감 글귀
function dueS(p){
 const d=dueN(p),t=new Date(p.due+'T12:00'),a=`${t.getMonth()+1}/${t.getDate()}`;
 return d>1?`${a}, ${d} day${(d)==1?'':'s'} left`:d==1?`${a}, tomorrow`:d==0?`${a}, today`:`${a}, overdue`
}
/* ---------- 탭마다 처음 눌렀을 때: 큰 단추를 하나씩 짚어 준다. 톡 누르면 다음, 한 번 보면 다시 안 뜬다 ---------- */
const TPS={
 home:[['.yb','Finished a row?','Tap the yarn ball to add a row'],['[data-a=timer]','It keeps time too','Tap to track how long you knit'],['.talk[data-a=twOut]','Knit together','This takes you to the village'],['.mo','More is here','Goals, photos, yarn color, decorating, sound and settings']],
 work:[['.head .main','Start a new project here','Pick what you\'re making'],['#wkl .item','Your projects','Tap one to see its photos, pattern and notes'],['[data-a=edu],.page [data-a=edGo]','Learn to crochet and knit','Follow the pictures one move at a time']],
 town:[['.twj','Walk around','Drag the circle to walk that way'],['.mm','Forest map','Tap to visit other forests'],['.fb.pri','My home','Decorate your room and hang up your work here'],['[data-a=coS]','Coco','Ask me when you\'re stuck']],
 yarn:[['.head .main','Add yarn from a photo','Yarn balls in your photo go into the basket'],['[data-a=ysTab]:nth-of-type(2)','Needles too','List your needles so you don\'t buy doubles']],
 cal:[['.cal','Your knitting days','Even one row puts a yarn ball on the day'],['.sum','This month','See your days, hours and rows']]
};
let tpT=0;
const tpOn=()=>$('#tp');
// 화면에 있는 것만 고른다. 아직 없는 단추는 건너뛴다
const tpSeen=k=>S.opt.t1s?.[k]||[];
const tpL=()=>(TPS[tab]||[]).map((s,i)=>[...s,i]).filter(([q,,,i])=>{if(tpSeen(tab).includes(i))return 0;const e=document.querySelector('#view '+q),r=e?.getBoundingClientRect();return r&&r.width&&r.bottom>20});
function tpGo(){
 clearTimeout(tpT);
 if(tab=='home'&&S.opt.t1?.home&&!tpSeen('home').includes(3)){(S.opt.t1s||={}).home=[0,1,2];S.opt.t1.home=0}
 if(S.opt.t1?.[tab]||tpOn())return;
 const k=tab;
 tpT=setTimeout(()=>{
  if(tab!=k||S.opt.t1?.[k]||tpOn()||document.hidden)return;
  if($('#sheet').open||$('#onb')||$('#splash')||document.querySelector('dialog[open]')||T.camp!=null)return tpGo();
  // 뜨기 화면은 뜨는 작품이 생긴 다음에 알려 준다
  const L=k=='home'&&!cur()?[]:tpL();
  if(!L.length)return;
  const e=document.createElement('div');
  e.id='tp';
  e.setAttribute('role','dialog');
  e.setAttribute('aria-modal','true');
  e.L=L;
  e.k=k;
  document.body.append(e);
  tpDraw(e,L,0);
  e.addEventListener('click',v=>{
   v.stopPropagation();
   hap('tick');
   const i=+e.dataset.i+1;
   if(v.target.closest('.tpx')||i>=L.length||tab!=k)return tpEnd(1);
   tpDraw(e,L,i)
  })
 },650)
}
// 끝까지 봤거나 그만 보기를 눌렀을 때만 봤다고 적는다. 화면이 돌거나 뒤로 가서 꺼진 것은 다시 보여 준다
function tpEnd(done){
 const e=tpOn();
 if(!e)return;
 if(done===1&&e.L){
  const s=new Set([...tpSeen(e.k),...e.L.map(q=>q[3])]);
  (S.opt.t1s||={})[e.k]=[...s];
  if(s.size>=TPS[e.k].length)(S.opt.t1||={})[e.k]=1;
  save()
 }
 e.remove()
}
function tpDraw(e,L,i){
 let[q,h,t]=L[i];
 const o=document.querySelector('#view '+q);
 if(o&&q=='.fb.pri'&&!o.querySelector('.dot')){h='Move in';t='Tap to get your own house'}
 if(q=='.yb'&&stcOn(cur())){h='Count the first row by stitches';t='Tap once for each stitch. To skip it, tap “Just add 1 row” above'}
 if(!o)return tpEnd();
 const pg=tab!='home'&&tab!='town';
 let r=o.getBoundingClientRect();
 // 짚을 곳이 화면 아래쪽에 걸리거나 위로 넘어가 있으면(앞 장에서 화면을 밀었을 때) 가운데로 데려온다
 if(pg&&(r.bottom>innerHeight-80||r.top<14)){o.scrollIntoView({block:'center'});r=o.getBoundingClientRect()}
 const p=6,g=14,H=innerHeight,rd=Math.min(28,parseFloat(getComputedStyle(o).borderRadius)||14)+p,round=o.matches('.twj,.yb');
 e.dataset.i=i;
 e.innerHTML=`<div class="tpb"><span class="tpc">${coS()}</span><span class="tpm"><b>${h}</b><p>${t}</p></span><span class="tpn"><button class="tpx">${i<L.length-1?'Stop':''}</button><em>${L.length>1?`${i+1}/${L.length}`:''}</em><button class="btn main tpk">${i<L.length-1?'Next':'Got it'}</button></span></div>`;
 fillImgs(e);
 // 말풍선은 짚는 곳을 가리지 않는 쪽에 둔다(키를 재서 위아래 중 들어가는 쪽). 둘 다 모자라면(달력이 여섯 줄인 달, 작은 화면) 화면을 그만큼 밀어 아래에 자리를 만든다
 const b=e.querySelector('.tpb'),bh=b.offsetHeight,n=bh+g,fit=()=>[r.top-p-8>=n,H-8-r.bottom-p>=n];
 let[fa,fb]=fit();
 if(pg&&!fa&&!fb){
  const d=n-(H-8-r.bottom-p);
  if(r.top-p-d>=8){document.scrollingElement.scrollTop+=d;r=o.getBoundingClientRect();[fa,fb]=fit()}
 }
 const up=r.top+r.height/2>H*.5,ab=up?fa||!fb:fa&&!fb;
 e.insertAdjacentHTML('afterbegin',`<i class="tph" style="left:${r.left-p}px;top:${r.top-p}px;width:${r.width+p*2}px;height:${r.height+p*2}px;border-radius:${round&&!o.matches('.yb')?'50%':rd+'px'}"></i>`);
 // 작은 화면이나 가로 화면에서 말풍선이 밖으로 나가지 않게
 b.style.top=Math.max(8,Math.min(H-8-bh,ab?r.top-p-n:r.bottom+p+g))+'px';
 e.setAttribute('aria-label',h);
 e.querySelector('.tpk').focus({preventScroll:true})
}
addEventListener('resize',()=>{const e=tpOn();if(e?.L)tpDraw(e,e.L,+e.dataset.i)});
addEventListener('popstate',()=>{if(tpOn()){tpEnd();tpGo()}});
Object.assign(A,{tpRe(){S.opt.t1={};S.opt.t1s={};save();close();tpEnd();tab='home';render();toast(cur()?'Tap a tab to see its tips again':'Pick a project to see tips for the knitting screen too')}});
/* ---------- 공지사항: 만든 사람이 올린 소식. 새 공지는 설정 단추에 N, 큰 공지는 앱을 열 때 한 번만 ---------- */
let NW={l:[],own:0,t:0};
const nwNew=()=>NW.l.some(q=>q.t>(S.opt.nwR||0)),
// 만든 사람만: 아직 안 읽은 의견과 신고 수, 서버 자리가 얼마나 찼나(%). 다른 사람에게는 늘 0
vcNew=()=>NW.own?(NW.v||[]).filter(t=>t>(S.opt.vcR||0)).length:0,
vcFull=()=>{const s=NW.own&&NW.s;return s?Math.round(100*Math.max(s.u[0]/1e5,s.b/s.m)):0},
vcTx=()=>{const n=vcNew(),f=vcFull();return f>=70?(NW.s.u[0]/1e5>NW.s.b/NW.s.m?`Today's server work is ${f}% used`:`Photo space is ${f}% full`):n?`${n} new messages`:''},
nwDot=()=>{const o=typeof S!='undefined'&&S.opt,n=o&&nwNew(),v=o&&!n?vcNew()||(vcFull()>=70?'!':0):0;for(const e of document.querySelectorAll('.gear .nwn,.mo .nwn,.slg .nwn')){e.hidden=!n&&!v;e.textContent=v||'N';e.setAttribute('aria-label',v?vcTx():'New notice')}},
nwDay=t=>new Date(t).toLocaleDateString(LANG=='ko'?'ko-KR':LANG),
nwLink=q=>q.u?`<a class="btn nwu" href="${esc(q.u)}" target="_blank" rel="noopener">Open</a>`:'';
// NWO 펼친 공지들, NWK 보이는 개수, NWB 이 창을 열기 전까지 읽은 때(그 뒤의 것에 N)
let NWO=new Set,NWK=6,NWB=0;
const nwFit=()=>innerHeight>=620?6:4,
// 접힌 줄의 날짜는 짧게. 열 달이 넘은 것만 해를 붙인다
nwDs=t=>new Date(t).toLocaleDateString(LANG=='ko'?'ko-KR':LANG=='ja'?'ja-JP':'en-US',{...(Date.now()-t>300*864e5?{year:'numeric'}:{}),month:'short',day:'numeric'}),
nwLine=q=>{const on=NWO.has(''+q.i);return`<article class="nwr foi"><button type="button" class="foh" data-a="nwOp" data-id="${q.i}" aria-expanded="${on}"><span><b>${esc(q.h)}</b></span>${q.t>NWB?'<i class="nwn" role="img" aria-label="New notice">N</i>':''}<small>${nwDs(q.t)}</small></button><div class="fob"${on?'':' hidden'}><p>${esc(q.x)}</p>${nwLink(q)}</div></article>`};

async function nwGet(f){
 if(typeof S=='undefined'||!S.opt||typeof api!='function')return setTimeout(nwGet,1500);
 if(f!==1&&Date.now()-NW.t<6e5)return;
 try{const r=await api('news');NW={l:r.l||[],own:r.own,v:r.v,s:r.s,t:Date.now()}}catch(x){NW.er=1;return}
 // 처음 온 사람에게 오래된 공지를 새것처럼 보이지 않는다
 if(S.opt.nwR==null){S.opt.nwR=Date.now()-14*864e5;save()}
 if(NW.own&&S.opt.vcR==null){S.opt.vcR=Date.now()-14*864e5;save()}
 nwDot();
 nwBig()
}
// 큰 공지: 다른 창이 떠 있으면 기다렸다가, 한 번만 보여 준다
function nwBig(){
 const q=NW.l.find(q=>q.big&&q.t>(S.opt.nwR||0)&&q.t>(S.opt.nwB||0));
 if(!q)return;
 if(window.RCB||$('#sheet').open||$('#onb')||$('#splash')||$('#tp')||document.querySelector('dialog[open]')||T.camp!=null||document.hidden)return setTimeout(nwBig,4000);
 S.opt.nwB=q.t;
 save();
 sheet(`<div class="nwb"><span class="nwc">${coS()}</span><small>Notice</small><h2>${esc(q.h)}</h2><p>${esc(q.x)}</p>${nwLink(q)}<button class="btn main wd" data-a="nwOk">Got it</button></div>`);
 fillImgs($('#sheet'))
}
Object.assign(A,{
 // bk: 의견 보내기에서 뒤로 온 것. 펼친 공지와 보던 자리를 그대로 둔다
 async news(bk){
  if(bk!==1){
   await nwGet(1);
   NWB=S.opt.nwR||0;
   NWK=nwFit();
   const q=NW.l[0];
   NWO=new Set(q&&(q.t>NWB||NW.l.length==1)?[''+q.i]:[])
  }
  const l=NW.l,n=foN(l.length,NWK);
  smk('news',()=>A.news(1)),sheet(`<h2>Notices</h2>${l.length?`<div class="nwl fol"><div class="grp">${l.slice(0,n).map(nwLine).join('')}</div>${l.length>n?foM('nwMo',`Show ${l.length-n} more`):''}</div>`:NW.er&&!NW.t?'<p class="nwe">Couldn\'t load notices. Check your internet connection</p>':'<div class="bde"><b>No notices yet</b></div>'}<div class="foz"><div class="grp nwv">${gon('voc','Send feedback','Tell us what\'s awkward or what you\'d like')}</div></div>`);
  if(l[0]&&l[0].t>(S.opt.nwR||0)){S.opt.nwR=l[0].t;save();nwDot()}
 },
 nwOp(i,e,el){foTap(el)?NWO.add(i):NWO.delete(i)},
 nwMo(i,e,el){
  const l=NW.l,g=$('#sheet .nwl .grp'),a=g.children.length,n=foN(l.length,NWK=a+10);
  g.insertAdjacentHTML('beforeend',l.slice(a,n).map(nwLine).join(''));
  if(l.length>n)el.textContent=`Show ${l.length-n} more`;else el.remove();
  g.children[a]?.querySelector('.foh').focus({preventScroll:true})
 },

 // 쓰고 지우는 곳은 따로: 만든 사람의 설정에만 줄이 있다
 async nwW(){
  await nwGet(1);
  if(!NW.own)return;
  smk('nwW',A.nwW),sheet(`<h2>Write a notice</h2><div class="nwf"><label class="f">Title<input id="nwh" maxlength="40"></label><label class="f">Text<textarea id="nwx" maxlength="800" rows="4"></textarea></label><label class="f">Link (optional)<input id="nwu" maxlength="200" inputmode="url" placeholder="https://"></label><label class="eye"><input type="checkbox" id="nwg"> Show it big when the app opens</label><button type="button" class="btn main wd" data-a="nwAdd">Post notice</button></div>${NW.l.length?`<div class="nwl">${NW.l.map(q=>`<article class="nwr"><small>${nwDay(q.t)}</small><b>${esc(q.h)}</b><button type="button" class="btn nwd" data-a="nwDel" data-id="${q.i}">Delete</button></article>`).join('')}</div>`:''}`)
 },
 async nwAdd(i,e,el){
  const h=$('#nwh').value.trim(),x=$('#nwx').value.trim(),u=$('#nwu').value.trim();
  if(!h)return $('#nwh').focus();
  if(!x)return $('#nwx').focus();
  if(u&&!/^https:\/\/[^\s<>"'\\]{4,190}$/.test(u))return toast('The link must start with https://, with no quotes, up to 190 characters');
  if(!twice(el,'Tap again to show it to everyone'))return;
  el.disabled=true;
  try{await api('news',{h,x,u,big:$('#nwg').checked?1:0});toast('Notice posted');A.news()}catch(x){el.disabled=false;oops(x)}
 },
 async nwDel(i,e,el){if(!twice(el,'Tap again'))return;try{await api('news',{del:i});A.nwW()}catch(x){oops(x)}},
 nwOk(){close()}
});
setTimeout(nwGet,2500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)nwGet()});
/* ---------- 코코 주민 쪽지: 봇 주민이 우편함에 넣고 가는 짧은 쪽지 ----------
   오랜만에 오면 반기고, 하루에 한 번 몇 단만 같이 뜨자고 한다. 다 뜨면 고맙다는 쪽지가 온다.
   안 해도 아무 일 없고, 다음 날 새 쪽지가 온다. 서버를 쓰지 않고 폰에만 적는다(S.fm) */
const FMN=[['Sleevie',DOOS[2][0],'#9CC4E4','#9CC4E4',''],['Yarn Tree',DOOS[3][0],'#A9744F','#A9CF8B',''],['Half-Knit',DOOS[0][0],'#A9CF8B','#A9CF8B',''],['Hat-House Acorn',DOOS[1][0],'#F2C25B','#F7A6AE',''],['Needlehog',DOOS[4][0],'#FFF1CF','#C8A2DC',''],['Scrap',DOOS[5][0],'#FFFFFF','#B79CCB',''],['Dawdle',DOOS[6][0],'#FDEAC6','#F5925C','']],
FMA=[3,5,4,6,5,3,8],
fmDn=d=>Math.round(new Date(d+'T00:00:00').getTime()/864e5),
// cm로 세는 작품은 앱의 다른 곳처럼 1cm를 3단으로 친다
fmRows=()=>{const d=S.days?.[dk()];return Math.floor((d?.rows||0)+(d?.cm||0)*3)},
fmNew=()=>(S.fm?.l||[]).filter(q=>q.nw).length,
fmFace=b=>`<svg class="fmf" viewBox="-68 -162 136 178" aria-hidden="true">${critter(FMN[b][1],FMN[b][2],{cloth:FMN[b][3],acc:FMN[b][4],knit:false})}</svg>`;
function fmPut(k,a,b){
 const f=S.fm;
 f.l.unshift({i:Date.now().toString(36)+k,t:Date.now(),k,a,b,nw:1});
 f.l=f.l.slice(0,10)
}
// 쪽지 글: 볼 때 만든다. 그래야 고른 말로 나온다
// 달이 바뀌고 처음 온 날에 오는 쪽지. 이달의 물건(room.js의 moIt)을 알려 준다
const FMO=['Happy New Year. Let\'s keep going row by row this year too. Knit just one row in January and a lucky pouch turns up for your wall.',
 'It\'s February, a month for sweet things. Knit just one row this month and a box of chocolates turns up.',
 'It\'s March, and sprouts are up on my windowsill. Knit just one row this month and a pot of sprouts turns up.',
 'It\'s April, and the cherry trees are in bloom. I put a fallen branch in a vase. Knit just one row this month and some cherry blossoms turn up.',
 'It\'s May. I want to pack my yarn and needles and go on a picnic. Knit just one row this month and a picnic basket turns up.',
 'It\'s a rainy June. Rows go well with the sound of rain. Knit just one row this month and an umbrella and boots turn up.',
 'It\'s a hot July. One bite of watermelon, then one row. Knit just one row this month and a watermelon cushion turns up.',
 'It\'s August. My glass chime rings whenever the wind blows. Knit just one row this month and a glass wind chime turns up.',
 'It\'s September. I made songpyeon rice cakes under the round moon. Knit just one row this month and a plate of songpyeon turns up.',
 'It\'s October. I put a light inside a pumpkin. Knit just one row this month and a pumpkin lamp turns up.',
 'It\'s November. When my hands get cold, I hold a roast sweet potato first. Knit just one row this month and a bag of them turns up.',
 'It\'s December. I piled up leftover yarn balls into a tree. Knit just one row this month and a yarn tree turns up.'];
function fmT(q){
 if(q.k=='mo')return FMO[q.a[0]-1]||'';
 const[n,m]=q.a,b=q.b%FMN.length;
 if(q.k=='hi')return[
  `It's been ${n} day${(n)==1?'':'s'}. I knitted ${m} more rows of sleeve. Longer again. One row is plenty today.`,
  `It's been ${n} day${(n)==1?'':'s'}! I knitted ${m} row${(m)==1?'':'s'}, then ripped a few out. I waited, holding my own yarn end. One row is plenty today.`,
  `It's been ${n} day${(n)==1?'':'s'}! I got ${m} more rows knitted! Still not finished, though. One row is plenty today!`,
  `It's been ${n} day${(n)==1?'':'s'}… I knitted ${m} more rows between naps. I was watching the mailbox from my hat window. One row is plenty today.`,
  `It's been ${n} day${(n)==1?'':'s'}. Not that I was waiting. I knitted ${m} more rows of coaster. One row is plenty today.`,
  `It's been ${n} day${(n)==1?'':'s'}. I counted clouds and knitted ${m} more rows. I forgot how many clouds. One row is plenty today.`,
  `It's been ${n} day${(n)==1?'':'s'}. For me it went by in a blink. I knitted ${n*2} more rows of scarf. One row is plenty today.`][b];
 if(q.k=='ty')return[
  `Thanks for knitting ${n} row${(n)==1?'':'s'} with me. My sleeves got a little longer too. That makes ${m} day${(m)==1?'':'s'} together.`,
  `Thank you for knitting ${n} row${(n)==1?'':'s'} with me. Thanks to you, I didn't rip out a single row today. That's ${m} day${(m)==1?'':'s'} together.`,
  `Thanks for knitting ${n} row${(n)==1?'':'s'} with me! I got that much more knitted too! That's ${m} day${(m)==1?'':'s'} together!`,
  `Thank you for knitting ${n} row${(n)==1?'':'s'} with me… Thanks to you I stayed awake to the end. That's ${m} day${(m)==1?'':'s'} together.`,
  `Thanks… for knitting ${n} row${(n)==1?'':'s'} with me. My coaster came out less wonky. That's ${m} day${(m)==1?'':'s'} together.`,
  `Thanks for knitting ${n} row${(n)==1?'':'s'} with me. I only daydreamed a little today. That's ${m} day${(m)==1?'':'s'} together.`,
  `Thanks for knitting ${n} row${(n)==1?'':'s'} with me. My scarf wraps around my shell one more time now. That's ${m} day${(m)==1?'':'s'} together.`][b];
 const a=S.fm.ask,on=a&&a.i==q.i&&a.d==dk()&&!a.done;
 return[
  `Knit ${n} row${(n)==1?'':'s'} with me today. I go slow. It's fine if you can't.`,
  `Will you knit just ${n} row${(n)==1?'':'s'} with me today? A row you redo still counts. It's okay if you can't.`,
  `Knit ${n} row${(n)==1?'':'s'} with me today? I'm not finished being knitted either! It's okay if you can't!`,
  `Today… will you knit ${n} row${(n)==1?'':'s'} with me? I'll nap first and knit tonight. It's okay if you can't.`,
  `…Knit ${n} row${(n)==1?'':'s'} with me today? It's not because I'm lonely or anything. It's fine if you can't.`,
  `Knit ${n} row${(n)==1?'':'s'} with me today? Look at the sky, knit a stitch, repeat. It's okay if you can't.`,
  `Knit ${n} row${(n)==1?'':'s'} with me today? That fills my whole day. It's okay if you can't.`][b]+(on?` (${Math.min(n,Math.max(0,fmRows()-a.r0))}/${n} row${(n)==1?'':'s'})`:'')
}
// 앱을 열 때와 마을에 들어갈 때 본다
function fmTick(){
 if(typeof S=='undefined'||!S.town||!S.days||S.opt?.fm===false)return;
 const f=S.fm||={l:[],seen:'',ask:null,n:0},d=dk(),dn=fmDn(d);
 let put=0;
 const ym=d.slice(0,7),mo=+d.slice(5,7);
 // 오늘 처음 온 사람과, 달 중간에 이 기능이 생긴 폰에는 보내지 않는다(1월은 새해 인사라 보낸다)
 const go=f.mo!=ym&&f.seen&&(f.mo||mo==1);
 if(!go&&f.seen&&f.seen!=d){const g=dn-fmDn(f.seen);if(g>=3){fmPut('hi',[g,4+g*3%17],(dn+2)%FMN.length);put=1}}
 if(f.ask?.d!=d){
  // 느린이는 늘 두 단만. 나머지는 주마다 부탁하는 수가 하나씩 밀린다
  const b=dn%FMN.length,n=b==6?2:FMA[(dn+(dn/7|0))%7];
  fmPut('ask',[n],b);
  f.ask={d,b,n,r0:fmRows(),done:0,i:f.l[0].i};
  put=1
 }
 if(go){fmPut('mo',[mo],(dn+1)%FMN.length);put=1}
 if(f.seen!=d||put||f.mo!=ym){f.seen=d;f.mo=ym;save()}
 if(put&&typeof T!='undefined'){T.ml=(T.ml||0)+1}
 return put
}
// 오늘 부탁한 만큼 떴는지 본다
function fmCheck(){
 const a=typeof S!='undefined'&&S.fm?.ask;
 if(!a||a.done||document.hidden||S.opt?.fm===false)return;
 if(a.d!=dk())return void fmTick();
 if(fmRows()<a.r0)a.r0=fmRows();
 if(fmRows()-a.r0<a.n)return;
 a.done=1;
 S.fm.n=(S.fm.n||0)+1;
 fmPut('ty',[a.n,S.fm.n],a.b);
 save();
 if(typeof T!='undefined')T.ml=(T.ml||0)+1;
 fx('mail');
 hap('ok');
 toast(`${FMN[a.b][0]} left a thank-you note in your mailbox`)
}
setTimeout(()=>{fmTick();setInterval(fmCheck,4000)},3000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fmTick()});
/* ---------- 같이 뜬 날 도장판 그림 ----------
   도장은 viewBox가 -32로 시작해서 앱의 paint()가 캔버스로 굽는다. 빈 칸은 글자색(currentColor)을 따라가는 그냥 svg다.
   c 몸 색, d 테두리와 실결 색, l 밝은 실 색. a는 기울기(도) */
const FMSC=[['#F09AAB','#8E4458','#FBD0D8'],['#F2C25B','#8A5F1E','#FBE3A6'],['#9CC4DE','#40677F','#D3E7F2'],['#A9CB8E','#557240','#D9EBC9'],['#C4A8DA','#6E5388','#E6D8F0']],
fmsW=(s,g=0,x=0,z=1)=>`<svg class="fmsi" viewBox="-32 -32 64 64" aria-hidden="true"><g transform="translate(${x} ${x/3}) rotate(${g}) scale(${z})">${s}</g></svg>`,
// 실뭉치 몸: 감긴 실 두 방향과 굴러 나온 실 끝
fmsB=(c,d,l)=>`<path d="M13 15Q19 25 26 20T22 12" fill="none" stroke="${d}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 15Q19 25 26 20T22 12" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g data-cr="1" transform="scale(1.06)" fill="none" stroke-linecap="round" stroke-linejoin="round">${yarnSvg(yarnL(c,[],0,{i:d,d,w:2.7}))}</g>`,
// 보통 도장
fmsBall=(c,d,l,a=0)=>fmsW(fmsB(c,d,l),a,-3,.96),
// 특별 도장 1: 리본 묶은 실뭉치 (r 리본 색)
fmsBow=(c,d,l,r='#C8506E')=>fmsW(`<g transform="translate(0 4)">${fmsB(c,d,l)}</g><path d="M-2-16Q-10-30-19-26T-17-10Q-11-8-2-14ZM2-16Q10-30 19-26T17-10Q11-8 2-14Z" fill="${r}" stroke="#6B3346" stroke-width="2.6" stroke-linejoin="round"/><path d="M-15-21L-8-17M15-21L8-17" fill="none" stroke="#F9C3CE" stroke-width="2.2" stroke-linecap="round"/><circle cy="-15.500" r="4.800" fill="${r}" stroke="#6B3346" stroke-width="2.6"/>`,0,-2.4,.92),
// 특별 도장 2: 우편함 쪽지에 나오는 코코 주민 얼굴. k 0 소매 1 실나무 2 덜뜬이 3 모자집 도토리 4 바늘도치 5 자투리 6 느린이
fmsFace=k=>{const P=dPic(FMN[k%FMN.length][1]);return P?`<svg class="fmsi" viewBox="-32 -32 64 64" aria-hidden="true"><image href="${P.u('st')}" x="-24" y="-24" width="48" height="48"/></svg>`:fmsFaceNew(k)},
fmsW2=(s,g=0,x=0,z=1,y=x/3)=>`<svg class="fmsi" viewBox="-32 -32 64 64" aria-hidden="true"><g transform="translate(${x} ${y}) rotate(${g}) scale(${z})">${s}</g></svg>`,
fmsFaceNew=k=>{
 const O='#2B2226',p=(f,q)=>`<path d="${q}" fill="${f}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`,
 s=(q,w=2.8,c=O)=>`<path d="${q}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
 e=(x,y,cx=0)=>`<circle cx="${cx-x}" cy="${y}" r="2.800" fill="${O}"/><circle cx="${cx+x}" cy="${y}" r="2.800" fill="${O}"/>`,
 ck=(x,y,cx=0)=>`<ellipse cx="${cx-x}" cy="${y}" rx="3.800" ry="2.600" fill="#F7A6AE"/><ellipse cx="${cx+x}" cy="${y}" rx="3.800" ry="2.600" fill="#F7A6AE"/>`,
 nd=(a,b,x,y,c)=>s(`M${a} ${b}L${x} ${y}`,5.6)+s(`M${a} ${b}L${x} ${y}`,2.4,'#F2C25B')+`<circle cx="${x}" cy="${y}" r="3.600" fill="${c}" stroke="${O}" stroke-width="2.400"/>`;
const Z=[[0,3,.8],[0,4,.84],[0,2,.9],[0,4,.78],[-1,5,.84]][k%5];
 return fmsW2([
  // 소매: 목 고무단 위로 나온 그루터기 머리, 축 처진 파란 어깨
  p('#9CC4E4','M-28 28Q-28 12-14 9H14Q28 12 28 28Z')+s('M9-22Q10-29 16-30')+p('#A9CF8B','M16-30Q22-34 25-28Q20-25 16-30Z')+p('#A9744F','M-13 4L-12-20Q0-25 12-20L13 4Z')+'<ellipse cy="-20" rx="11.500" ry="3.600" fill="#FFF1CF" stroke="#2B2226" stroke-width="2.400"/>'+s('M-9-8h6M3-8h6')+ck(10,-2)+s('M-2-1h4',2.4)+p('#FFF1CF','M-16 3H16Q20 8 16 13H-16Q-20 8-16 3Z')+s('M-8 5V11M0 5V11M8 5V11',2.2),
  // 실나무: 초록 실뭉치 머리와 바늘 두 개, 아래에 나무 얼굴
  nd(-6,-12,-17,-28,'#E8694F')+nd(6,-12,17,-28,'#9CC4E4')+p('#A9744F','M-11 4L-14 28H14L11 4Z')+p('#A9CF8B','M0-27A17 17 0 1 1-.1-27Z')+s('M-14-14Q-3-20 14-16M-16-7Q-2-13 16-9M-13 1Q0-5 14-2',2.2,'#FFFFFF')+e(5,15)+ck(8.500,21)+s('M-3 21q1.500 2 3 0q1.500 2 3 0',2.2),
  // 덜뜬이: 윗단 코에 바늘이 꽂힌 초록 편물
  p('#A9CF8B','M-20 26L-21-12Q-18-22-14-12Q-10-22-7-12Q-3-22 0-12Q4-22 7-12Q11-22 14-12Q18-22 21-12L20 26Z')+nd(27,-19,-26,-14,'#E8694F')+s('M-21-12Q-18-22-14-12Q-10-22-7-12Q-3-22 0-12Q4-22 7-12Q11-22 14-12Q18-22 21-12',3)+e(8,2)+ck(14,10)+'<ellipse cy="11" rx="2.600" ry="3.400" fill="#2B2226"/>',
  // 모자집 도토리: 문 달린 분홍 모자, 졸린 눈
  p('#F2C25B','M-17 4Q-18 22 0 29Q18 22 17 4Z')+p('#F7A6AE','M-22-2Q-22-25 0-25T22-2Z')+p('#FFF1CF','M-3-31A5.500 5.500 0 1 1-2.900-31Z')+p('#A9744F','M-4.500-3V-12Q0-17 4.500-12V-3Z')+p('#F2C25B','M10-16h7v7h-7Z')+p('#FFF1CF','M-23-4H23Q27 2 23 8H-23Q-27 2-23-4Z')+s('M-12-2V6M0-2V6M12-2V6',2.2)+s('M-11 13q3.500 3.500 7 0M4 13q3.500 3.500 7 0')+ck(12,20)+s('M-2.500 21q2.500 2 5 0',2.4),
  // 바늘도치: 왼쪽을 보는 뾰족한 코, 보라 등, 등에 난 바늘, 성난 눈썹
  nd(6,-10,2,-29,'#E8694F')+nd(14,-8,17,-29,'#F2C25B')+nd(21,-2,29,-20,'#9CC4E4')+p('#FFF1CF','M-29 8Q-18-14 4-15Q26-12 27 8Q26 26 4 27H-10Q-22 24-29 8Z')+p('#C8A2DC','M2-15Q26-12 27 8Q26 26 6 27L1 20L7 13L0 6L6-1L-1-8Z')+'<circle cx="-28" cy="8" r="3.600" fill="#2B2226"/>'+s('M-21-4L-14 0M-3-4L-9 0',3)+e(5.500,5,-11.500)+ck(8.500,12,-10)+s('M-15 19q4-4 8 0')
 ][k%5],0,Z[0],Z[2],Z[1])},
// 특별 도장 3: 대바늘 꽂은 큰 실뭉치와 하트 (h 하트 색)
fmsHeart=(c,d,l,h='#FFF4E4')=>fmsW(`<path d="M-25-24L18 20M25-24L-18 20" fill="none" stroke="#6B4636" stroke-width="6.600" stroke-linecap="round"/><path d="M-25-24L18 20M25-24L-18 20" fill="none" stroke="#E6BE8E" stroke-width="2.800" stroke-linecap="round"/><circle cx="-25" cy="-24" r="4" fill="#F2C25B" stroke="#6B4636" stroke-width="2.400"/><circle cx="25" cy="-24" r="4" fill="#F2C25B" stroke="#6B4636" stroke-width="2.400"/><g transform="translate(0 5)">${fmsB(c,d,l)}</g><path d="M0 18C-19 7-12-8-3.500-4.500Q-1-3.500 0-1Q1-3.500 3.500-4.500C12-8 19 7 0 18Z" fill="${h}" stroke="${d}" stroke-width="2.800" stroke-linejoin="round"/>`,0,-1.500,.91),
// 빈 칸: 점선 동그라미. s=1이면 특별한 날 자리라 작은 리본이 비친다
fmsNone=(s=0)=>`<svg class="fmsi" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-dasharray="5.500 6.020"/>${s?'<path d="M29 29Q22 20 17 23T19 35Q24 36 29 31M35 29Q42 20 47 23T45 35Q40 36 35 31M30 34L25 42M34 34L39 42" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="30" r="3.600" fill="currentColor"/>':''}</svg>`,
// i번째 날(1부터)의 도장. 5·15·25일 리본, 10·30·50일 주민 얼굴, 20·40일 하트
fmsAt=i=>{const q=FMSC[(i-1)*2%5],a=[-8,6,-3,10,0][i%5];return i%20==0?fmsHeart(...FMSC[0]):i%10==0?fmsFace(((i/10-1)/2|0)%FMN.length):i%5==0?fmsBow(...FMSC[1]):fmsBall(...q,a)},
// 도장판 한 장. 최근 세 줄만 펼치고, 그 앞 도장은 접어 둔다
fmsRow=(f,t,n)=>Array.from({length:t-f},(_,k)=>f+k+1).map(i=>`<i class="${i>n?'no':i%5?'on':'on sp'}">${i>n?fmsNone(i%5==0):fmsAt(i)}</i>`).join(''),
fmsBoard=n=>{const R=(n/5|0)+1,h=Math.max(0,R-1)*5;return`<section class="fms"><h4 class="fmst">Days knitted with Coco residents<b>${n}</b></h4>${h?`<details class="fmsd"><summary>Show ${h} earlier stamps</summary><div class="fmsg" aria-hidden="true">${fmsRow(0,h,n)}</div></details>`:''}<div class="fmsg" role="img" aria-label="${n} stamps">${fmsRow(h,R*5,n)}</div><p class="fmsn">${n?'Every fifth spot gets a special stamp. Stamps stay even if you take a break':'Each day you knit together adds one yarn-ball stamp'}</p></section>`};
/* ---------- 쉬는 화면: 뜨는 중에 뜨기 화면을 3분 동안 안 만지면 어두운 정지 화면으로 바꾼다 ----------
 폰을 켜 둔 채 옆에 두고 뜨는 동안 방 그림이 1초에 25번 다시 그려지고 화면이 밝게 켜져 있어서 폰이 뜨거워졌다.
 쉬는 화면에서는 글자만 바뀐다(시간은 1초마다, 단수는 셀 때). 밑의 방 그림, CSS 움직임, 손님 말, 1분마다 방 새로 그리기는 멈춘다.
 '한 단' 자리를 치면 세고 그대로 쉰다. 다른 곳을 만지면 뜨기 화면으로 돌아간다. 그 첫 터치는 깨우기만 한다(쉬는 화면이 0.3초 남아서 밑의 단추에 닿지 않는다).
 두 시간 동안 한 번도 안 만지고 단도 안 세면 화면을 잡아 두던 것을 놓는다. 5분 전에 진동과 글로 알린다. 시간은 계속 잰다. 도안을 보는 동안에는 놓지 않는다. */
const RS_IN=18e4,RS_OUT=72e5,RS_WARN=69e5,rsTouchy=matchMedia('(pointer:coarse)'),RSXY=[[0,0],[5,-4],[-4,5],[6,3],[-6,-3],[3,6],[-3,-6],[4,-5]];
let rsT0=0,rsSh=-1,rsK='',htT=0;
// 쉬어도 되는 때: 뜨는 중, 손가락으로 쓰는 기기, 뜨기 화면 맨 처음, 그 작품을 보는 중, 덮은 창이 없음, 설정에서 끄지 않음
const rsCan=()=>{const t=S.timer;return!!t&&S.opt.rs!==false&&rsTouchy.matches&&!document.hidden&&tab=='home'&&!view&&!(typeof BC!='undefined'&&BC)&&cur()?.id==t.pid&&!stcOn(cur())&&!document.querySelector('dialog[open]')&&!obOn()&&!tpOn()&&!$('.chb')&&!$('.pcz')};
// 만졌거나 단을 셌다
function rsSeen(){
 rsAt=Date.now();rsWn=0;
 if(rsFree){rsFree=0;if(S.timer)wake(1)}
}
function rsDraw(){
 const e=RS,p=cur();
 if(!e||!p)return;
 const k=[p.id,p.name,p.rows,p.goal,p.unit,(p.marks||[]).length].join('|');
 if(k==rsK)return;
 rsK=k;
 const u=U(p),mk=(p.marks||[]).map(m=>[mkR(p,m),m.text]).filter(m=>m[0]>=p.rows&&m[0]<1e9).sort((a,b)=>a[0]-b[0])[0];
 $('.rs-nm',e).textContent=p.name;
 $('.rs-n',e).textContent=Math.round(p.rows*10)/10;
 $('.rs-u',e).textContent=u;
 $('.rs-l',e).textContent=p.goal?p.rows<p.goal?`${Math.round((p.goal-p.rows)*10)/10}${u} to go`:'All done!':'';
 $('.rs-mk',e).textContent=mk?mk[0]==p.rows?`Now: ${mk[1]}`:`In ${Math.round((mk[0]-p.rows)*10)/10}${u}: ${mk[1]}`:'';
 $('.rs-mk',e).classList.toggle('go',!!mk&&mk[0]==p.rows);
 $('.rs-al',e).textContent=u=='cm'?'1cm':'1 row'
}
// 화면 번짐 막기: 1분마다 글자 덩어리를 몇 px 옮긴다
function rsMove(){
 const k=Math.floor((Date.now()-rsT0)/6e4)%RSXY.length;
 if(k==rsSh||!RS)return;
 rsSh=k;
 RS.style.setProperty('--rx',RSXY[k][0]+'px');
 RS.style.setProperty('--ry',RSXY[k][1]+'px')
}
/* ---------- 쉬는 화면의 꼬물이: 전구 하나 아래에서 같이 조용히 뜬다 ----------
 뜨기 화면이 쓰는 그림(meArt: 몸과 손)과 drawKnit(바늘·코·편물·실·실뭉치)을 그대로 불러, 화면이 켜질 때 작은 그림 넉 장을 한 번만 굽는다.
 그 뒤로는 구운 그림을 1초에 한두 번 갈아 끼우기만 한다. 움직임을 줄이는 설정이면 한 장으로 멈춰 있다.
 그림마다 [한 코의 어디쯤(u), 감은 눈인가]. 0 쥐고 있기, 1 바늘 넣기, 2 빼내기, 3 눈 깜빡임(손은 0과 같다) */
const RSKF=[[.04,0],[.34,0],[.68,0],[.04,1]],RSKH=118;
let rsKT=0,rsKC=[];
// 혼자 뜨는 장면을 투명한 바탕에 그린다. k 한 칸의 화소 수, (X, Y) 왼쪽 위
function rsKDraw(c,k,X,Y,[u,b]){
 const x=c.getContext('2d'),o=[G.E,BALL,STR.e,NAP.n],z=1.72,t=u*(kHk()?1.45:.95),a=meArt.fo,w=a.width/3;
 x.setTransform(1,0,0,1,-X*k,-Y*k);
 x.imageSmoothingQuality='high';
 // drawKnit 은 방의 자리값(G.E)으로 크기를 정한다. 제일 큰 크기로 잠깐 바꿨다가 바로 돌려놓는다. 커피·스트레칭 몸짓은 끈다
 try{
  G.E=390;STR.e=0;NAP.n=1;
  x.save();
  x.translate(196*k,384*k);
  // 숨: 바늘을 넣을 때 아주 조금 부풀고 빼낼 때 내려앉는다
  x.scale(1,1+(u>.6?-.012:u>.3?.01:0));
  x.drawImage(a,w*(b?2:0),0,w,a.height,BOX[0]*z*k,BOX[1]*z*k,BOX[2]*z*k,BOX[3]*z*k);
  x.restore();
  // 흘러내린 편물의 끝: 술을 달아 잘린 천처럼 보이지 않게 한다(모자·가방처럼 모양이 있는 작품은 제 그림 그대로)
  if(!HAND){
   const f=.16+.84*prog(cur()),s=Math.sin(t*1.5),X0=194-166*f+s*3.2,Y0=421+Math.cos(t*.9)*1.2,y=roomY(pcol(cur())),h=15.5*z+4;
   x.lineCap='round';
   for(const[c,w]of[[CRI,6.4],[y,3]])for(let i=0;i<6;i++){const v=Y0-h+h*2*i/5;x.strokeStyle=c;x.lineWidth=w*k;x.beginPath();x.moveTo((X0+4)*k,v*k);x.quadraticCurveTo((X0-6)*k,v*k,(X0-12-i%2*2)*k,(v+2.5+i%3)*k);x.stroke()}
  }
  drawKnit(x,k,t,meArt.fp,true)
 }finally{[G.E,BALL,STR.e,NAP.n]=o}
}
const rsKNew=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// 밤빛 입히기: 위의 전구에서 멀수록 어둡게. 어두운 실·검은 털도 배경에 묻히지 않게 가는 테를 두른다
function rsKLit(c,d){
 const W=c.width,H=c.height,s=rsKNew(W,H),o=rsKNew(W,H),x=o.getContext('2d'),q=s.getContext('2d'),r=1.25*d;
 q.drawImage(c,0,0);
 q.globalCompositeOperation='source-in';
 q.fillStyle='#6B4E58';
 q.fillRect(0,0,W,H);
 // 옅은 바닥 그늘에는 테를 두르지 않는다
 const D=q.getImageData(0,0,W,H);
 for(let i=3;i<D.data.length;i+=4)if(D.data[i]<140)D.data[i]=0;
 q.putImageData(D,0,0);
 // 바닥에 떨어진 전구 불빛 한 조각
 x.fillStyle='#21171A';
 x.beginPath();
 x.ellipse(W/2,H-17*d,W/2-d,16*d,0,0,7);
 x.fill();
 for(let i=0;i<12;i++)x.drawImage(s,Math.cos(i*.5236)*r,Math.sin(i*.5236)*r);
 q.globalCompositeOperation='source-over';
 q.clearRect(0,0,W,H);
 q.drawImage(c,0,0);
 q.globalCompositeOperation='multiply';
 const g=q.createLinearGradient(0,0,0,H);
 g.addColorStop(0,'#DDCBB8');
 g.addColorStop(1,'#A99C9A');
 q.fillStyle=g;
 q.fillRect(0,0,W,H);
 q.globalCompositeOperation='destination-in';
 q.drawImage(c,0,0);
 x.drawImage(s,0,0);
 s.width=0;
 return o
}
function rsKid(e){
 rsKidOff();
 const el=$('.rs-kid',e);
 if(!el||!meArt?.fo||!cur())return;
 try{
  // 아이마다 키가 다르고 작품마다 편물 모양이 다르다: 작게 한 번 그려 실제로 칠해진 자리를 잰다
  const m=.4,M=rsKNew(390*m,500*m);
  rsKDraw(M,m,0,0,RSKF[0]);
  const p=M.getContext('2d').getImageData(0,0,M.width,M.height).data;
  let T=1e9,B=0,R=0;
  for(let i=3;i<p.length;i+=4)if(p[i]>90){const j=i>>2,X=j%M.width/m,Y=(j/M.width|0)/m;if(Y<T)T=Y;if(Y>B)B=Y;R=Math.max(R,Math.abs(X-196))}
  const d=dpr(),s=RSKH/(B-T+20),W=Math.ceil((R*2+20)*s),H=RSKH,k=s*d;
  rsKC=RSKF.slice(0,calm.matches?1:4).map(f=>{const c=rsKNew(W*d,H*d);rsKDraw(c,k,196-W/2/s,T-10,f);return rsKLit(c,d)});
  const v=rsKNew(W*d,H*d),x=v.getContext('2d'),put=i=>{x.clearRect(0,0,v.width,v.height);x.drawImage(rsKC[i],0,0)};
  put(0);
  el.replaceChildren(v);
  e.classList.add('kid');
  const fit=()=>{const h=el.clientHeight;if(h)el.style.visibility=h<56?'hidden':''};
  fit();
  if(calm.matches)return;
  // 박자: 쥐고 .9초, 넣고 .6초, 빼고 .6초. 네 코에 한 번 눈을 깜빡이고, 일곱 코에 한 번 잠깐 쉰다
  let i=1,n=0;
  const go=()=>{
   if(!rsKC.length||!el.isConnected)return;
   if(document.hidden)return void(rsKT=setTimeout(go,3e3));
   let ms=600;
   if(i==0&&n%4==2){put(3);i=.5;ms=190}
   else{i|=0;put(i);if(!i){ms=n%7==6?2200:900;fit()}if(++i>2){i=0;n++}}
   rsKT=setTimeout(go,ms)
  };
  rsKT=setTimeout(go,900)
 }catch(q){rsKidOff();e.classList.remove('kid')}
}
// 그림이 사라지는 0.3초 동안 보이는 한 장은 남기고, 시계와 구운 그림만 치운다
function rsKidOff(){
 clearTimeout(rsKT);
 rsKC.forEach(c=>c.width=0);
 rsKC=[]
}
function rsOn(){
 if(RS||!cur())return;
 const e=document.createElement('div');
 e.className='rs-ov';
 e.setAttribute('role','dialog');
 e.setAttribute('aria-label','Dimmed screen');
 e.innerHTML=rsHtml();
 document.body.append(e);
 e.addEventListener('pointerdown',q=>{if(!q.target.closest('.rs-add'))rsOff()});
 // 화면을 읽어 주는 기능(톡백)은 pointerdown 없이 click 만 보낸다: click 으로도 세거나 돌아간다
 e.addEventListener('click',q=>{if(RS!=e)return;if(q.target.closest('.rs-add')){bump(cur(),1);rsDraw()}else rsOff()});
 RS=e;rsT0=Date.now();rsSh=-1;rsK='';
 document.documentElement.classList.add('rs');
 $('#app').inert=true;
 rsDraw();rsMove();rsKid(e)
}
function rsOff(){
 const e=RS;
 if(!e)return;
 RS=null;
 rsKidOff();
 rsSeen();
 document.documentElement.classList.remove('rs');
 e.classList.add('bye');
 setTimeout(()=>e.remove(),320);
 nav();
 tmKick();
 if(S.timer&&tab=='home'&&!view){if(Date.now()-rsT0>6e4)room();rmKick()}
 // 처음 한 번: 왜 어두워졌는지와 끄는 곳을 알려 준다
 if(S.timer&&!S.opt.rsT){S.opt.rsT=1;save();toast('The screen dims after 3 minutes without a touch. You can turn this off in Account and settings')}
}
// 타이머가 도는 동안 1초마다
function rsTick(){
 htTick();
 // 타이머를 켠 때도 만진 것으로 친다: 알림이나 위젯에서 켜도 곧바로 쉬는 화면이 되지 않는다
 const idle=Date.now()-Math.max(rsAt,S.timer.start);
 if(RS){if(rsCan()){rsMove();rsDraw()}else rsOff()}
 else if(idle>=RS_IN&&rsCan())rsOn();
 if(rsFree||document.hidden||view)return;
 if(idle>=RS_OUT){rsFree=1;wake(0);return}
 if(idle>=RS_WARN&&!rsWn){rsWn=1;hap([60,90,60,90,60]);toast('No touches for two hours. In 5 minutes the screen may turn off. The timer keeps running')}
}
addEventListener('pointerdown',rsSeen,{capture:true,passive:true});
addEventListener('keydown',e=>{if(RS&&!(e.target.closest?.('.rs-add')&&(e.key=='Enter'||e.key==' ')))rsOff();else rsSeen()},true);
addEventListener('popstate',()=>rsOff());
window.rsWake=()=>rsOff();
const rsRow=o=>rsTouchy.matches?swr('opt.rs',o.rs!==false,'Dark screen when untouched','After 3 min without a touch while knitting, only the time shows, big. Your phone does less work'):'',
// 앱을 오래 나가 있다 돌아온 지 10분 안이면 "몇 단 떴어요?" 창에 같이 보인다
awBtn=()=>{const a=S.timer?.aw;return a&&Date.now()-a[1]<6e5?`<button type="button" class="lkp" data-i="clock" data-a="awCut">Take off the ${hm((a[1]-a[0])/1000)} I was out of the app</button>`:''};
/* 폰 온도(안드로이드 앱만). 뜨는 동안 화면이 보일 때 1분마다 배터리 온도를 적어서, 뜨기 화면일 때와 쉬는 화면일 때를 따로 모은다. 폰 안에만 둔다
 t.ht = {s 시작할 때, m 가장 높았을 때, a [뜨기 화면 합, 번], r [쉬는 화면 합, 번]} */
const htNow=()=>{try{const v=window.TteuNative?.temp?.();return v>0&&v<900?v/10:0}catch(e){return 0}},
htRow=()=>window.TteuNative?.temp?gon('heat','Phone temperature',(v=>v?`Now ${v.toFixed(1)}°`:'')(htNow())):'';
function htTick(){
 const n=Date.now(),t=S.timer;
 if(!t||document.hidden||n-htT<6e4)return;
 htT=n;
 const v=htNow();
 if(!v)return;
 const h=t.ht||(t.ht={s:v,m:v,a:[0,0],r:[0,0]}),q=RS?h.r:h.a;
 q[0]=Math.round((q[0]+v)*10)/10;
 q[1]++;
 if(v>h.m)h.m=v
}
function htKeep(tot,end){const h=S.timer?.ht;if(h&&h.a[1]+h.r[1]>=3)S.heat={at:end,sec:Math.round(tot),...h}}
Object.assign(A,{
 awCut(_,e,el){
  const t=S.timer,a=t?.aw;
  el?.remove();
  if(!a)return;
  const d=Math.max(0,Math.min(a[1]-a[0],Date.now()-t.start-1000));
  t.start+=d;
  if(t.brk<t.start)t.brk=t.start;
  delete t.aw;
  save();
  tmKick();
  toast(`Took off ${hm(d/1000)}`)
 },
 heat(){
  const on=S.timer?.ht,h=on||S.heat,deg=v=>v?`${v.toFixed(1)}°`:'–',av=q=>q[1]?q[0]/q[1]:0,li=(a,b,c='')=>`<li><span>${a}${c?`<small>${c}</small>`:''}</span><b>${b}</b></li>`;
  sheet(`<h2>Phone temperature</h2><p class="muted">This is the battery temperature your phone reports. It's noted every minute while you knit with the screen on. It never leaves your phone.</p><ul class="grp pcl ht2">${li('Now',deg(htNow()))}${h?li(on?'When you started this time':'When you started last time',deg(h.s))+li('Highest',deg(h.m))+li('Average on the knitting screen',deg(av(h.a)),h.a[1]?`Timed ×${h.a[1]}`:'')+li('Average on the dimmed screen',deg(av(h.r)),h.r[1]?`Timed ×${h.r[1]}`:''):''}</ul>${h?'':'<p class="muted">After one knitting session, the temperature while you knit shows up here.</p>'}`)
 }
});
// 어두운 화면 조각. 글자는 rsDraw 가 채운다. 시간(.tm)은 다른 시계와 같이 1초마다 바뀐다
const rsHtml=()=>`<div class="rs-in"><svg class="rs-gl" viewBox="0 0 376 84" aria-hidden="true"><path d="M-6 20Q172 86 382 26"/><path d="M20.9 29.2v4M61 40.1v4M101.8 48v4M143.4 52.8v4M185.8 54.6v4M229 53.3v4M272.9 49v4M317.7 41.6v4M361.1 31.7v4"/><circle cx="20.9" cy="38.7" r="5.2"/><circle cx="61" cy="49.6" r="5.2"/><circle cx="101.8" cy="57.5" r="5.2"/><circle cx="185.8" cy="64.1" r="5.2"/><circle cx="229" cy="62.8" r="5.2"/><circle cx="272.9" cy="58.5" r="5.2"/><circle cx="317.7" cy="51.1" r="5.2"/><circle cx="361.1" cy="41.2" r="5.2"/><circle class="lit" cx="143.4" cy="62.3" r="5.6"/></svg><div class="rs-kid" aria-hidden="true"></div><p class="rs-st">Knitting</p><p class="rs-t tm${running()>=36e3?' l':''}">${clock(running())}</p><p class="rs-nm"></p><p class="rs-r"><span class="rs-n"></span><span class="rs-u"></span></p><p class="rs-l"></p><p class="rs-mk"></p><button type="button" class="rs-add" aria-label="Add one"><svg viewBox="0 0 44 44" aria-hidden="true"><path class="o" d="M41.5 25.9C41.1 28.4 40.4 30.9 39 33C37.6 35.1 35.3 37.1 33.1 38.5C30.8 39.9 28.3 40.8 25.8 41.3C23.2 41.9 20.4 42.2 18 41.6C15.6 41.1 13.1 39.6 11.1 38.1C9.1 36.7 7.2 35.2 5.7 33.1C4.2 31 2.8 28.2 2.1 25.7C1.5 23.2 1.3 20.4 1.8 18C2.4 15.5 3.7 12.9 5.3 10.9C6.8 8.9 9 7.3 11.2 6.1C13.3 4.8 15.7 3.7 18.2 3.2C20.6 2.7 23.5 2.6 25.9 3C28.3 3.4 30.7 4.4 32.9 5.7C35 7 37.1 8.8 38.6 10.9C40.1 13 41.2 15.7 41.7 18.2C42.1 20.7 42 23.5 41.5 25.9Z"/><path d="M3.4 17.6Q20 4 37 10.2M3.2 25.1Q22 11 41 19.9M6.1 32.6Q24 20 40.1 28M16.3 40.2Q16 25 24.7 16.5M25.1 40.8Q25.5 31 30.8 25.1"/><path d="M37.5 8.2C42 2.5 47.5 9.5 52.5 4.5S58 .5 60.5 3"/></svg><span class="rs-al"></span></button><p class="rs-h">Touch the screen to go back</p></div>`;
