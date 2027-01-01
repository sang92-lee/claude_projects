/* ---------- 화면 ---------- */
const IC={
 home:'<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>',
 work:'<path d="M6 4h12v13q-3 3-6 0t-6 0zM9 8l3 3 3-3M9 12l3 3 3-3"/>',
 town:'<path d="M5 17C4 9 8 6 12 6s8 3 7 11M4 17h16v3H4zM10 17v-3q2-2 4 0v3"/><circle cx="12" cy="4" r="1.8"/>',
 yarn:'<path d="M3.500 13h17c-.6 1.500.3 2.800.3 4.300 0 2.500-1.600 3.700-4 3.700H7.200c-2.400 0-4-1.200-4-3.700 0-1.500.9-2.800.3-4.300zM4.300 13a5.700 5.700 0 1 1 10.900 0M4.500 10.300q5-3 9.500-2.300M9.300 13q2-1.700 5.800-1.900M9 13v2.500a1.700 1.700 0 0 0 3.400 0M17.800 13l1.200-7.300"/><circle cx="19.300" cy="4" r="1.700"/>',
 cal:'<path d="M4 6h16v14H4zM4 11h16M9 3v5M15 3v5"/>'
};
function render(){
 $('#tabs').innerHTML=[['home','뜨기'],['work','작품'],['town','뜨숲'],['yarn','꾸러미'],['cal','달력']].map(([k,n])=>`<button data-a="tab" data-id="${k}" ${tab==k?'aria-current="page"':''}><svg viewBox="0 0 24 24">${IC[k]}</svg>${n}</button>`).join('');
 const v=$('#view');
 lastLen=null;
 if(tab=='home'){
  v.innerHTML=`<div class="home"><div class="room"><canvas data-a="poke" role="img" aria-label="꼬물이들이 큰 담요 하나를 같이 덮고 뜨개질을 하고 있다"></canvas><button class="talk" data-a="chat"></button><button class="gear" data-a="set" aria-label="계정과 설정"><svg viewBox="0 0 24 24"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.3"/><circle cx="9" cy="17" r="2.3"/></svg><i class="nwn" role="img" aria-label="새 공지" hidden>N</i></button><button class="note" data-a="snd" aria-label="뜨면서 듣는 소리"><svg viewBox="0 0 24 24"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg></button><button class="pen" data-a="deco" data-id="me" aria-label="꾸미기"><svg viewBox="0 0 24 24"><path d="M4.500 19.500l1-4.500L16 4.500l3.500 3.500L9 18.500zM13.500 7l3.500 3.500"/></svg></button><button class="alone" data-a="solo">같이 있기</button><div class="inst" hidden></div><section class="now"></section></div></div>`;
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
  v.innerHTML=`<div class="page"><div class="head"><h1>작품</h1><button class="btn" data-a="tools">도구</button><button class="btn main" data-a="editP">새 작품</button></div>${hamCard()}${S.projects.length?(edNow()<0?'':edCard())+wkSrch()+`<div id="wkl">${wkList()}</div>${edNow()<0?edCard():''}`:`<div class="empty"><svg viewBox="-66 -150 132 172">${critter(S.me.kind,S.me.color,{cloth:S.me.cloth,acc:S.me.acc,sz:S.me.sz,len:16})}</svg><p>아직 적어둔 작품이 없어요.</p><button class="btn main" data-a="editP">첫 작품 고르기</button><button class="btn newb" data-a="edu">뜨개가 처음이에요, 배울래요</button></div>`}${binRow()}${peek('천천히 떠도 괜찮아요')}</div>`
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
const thumb=p=>realOf(p)?`<span class="duo">${artOf(p,'thumb')}<img class="thumb" data-b="${realOf(p)}" alt="실제 사진"></span>`:p.status=='done'?`<span class="duo">${wkCv(p,'thumb',0)}<span class="thumb nop"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.500-2.500h7L17 8h3v11H4Z"/><circle cx="12" cy="13" r="3.500"/></svg>사진</span></span>`:wkCv(p,'thumb',0);
const pairOf=p=>`<div class="pair"><figure><div>${artOf(p)}</div><figcaption>그림</figcaption></figure><figure>${realOf(p)?`<button data-a="photo" data-id="${realOf(p)}" data-p="${p.id}" aria-label="실제 사진 크게 보기"><img data-b="${realOf(p)}" alt="${esc(p.name)} 실제 사진"></button>`:`<button class="no" data-a="addPhoto" data-id="${p.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.500-2.500h7L17 8h3v11H4Z"/><circle cx="12" cy="13" r="3.500"/></svg>사진 넣기</button>`}<figcaption>실제 사진</figcaption></figure></div>`;
const fcts=l=>l.filter(Boolean).map((q,i,a)=>`<span class="nb">${q}${i<a.length-1?',':''}</span>`).join(' ');
const item=p=>`<button class="item" data-a="openP" data-id="${p.id}">${thumb(p)}<div><b>${esc(p.name)}</b><span class="muted">${fcts([esc(p.needle||''),p.sec>=60?hm(p.sec):'',p.goal>0&&p.status=='ing'?`목표 ${p.goal}${U(p)}의 ${Math.min(100,Math.floor(p.rows/p.goal*100))}%`:'',p.status=='ing'&&p.lt&&Date.now()-p.lt>=7*864e5?`${Math.floor((Date.now()-p.lt)/864e5)}일 전에 떴어요`:''])||(p.status=='plan'?'':'시간은 안 쟀어요')}${p.due&&p.status!='done'?`<i class="idu${dueN(p)>3?' far':''}">${dueTxt(p)}</i>`:''}</span></div>${p.status=='plan'?'':`<span class="big">${p.rows}<small>${un1(p.rows,U(p))}</small></span>`}</button>`;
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
const dayTxt=k=>{const d=new Date(k+'T12:00:00');return`${d.getMonth()+1}월 ${d.getDate()}일 ${'일월화수목금토'[d.getDay()]}요일`},
r1=v=>Math.round(v*10)/10;
const FNS='<svg class="fnm" viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0-10L2.900-3.600L9.800-3L4.600 1.600L6.100 8.400L0 4.900L-6.100 8.400L-4.600 1.600L-9.800-3L-2.900-3.600Z" fill="#FFD45C" stroke="#B07A22" stroke-width="1.600" stroke-linejoin="round"/></svg>',
FNT='이날 완성했어요',
DUT='마감일이에요',
DUS='<svg class="dum" viewBox="-12 -12 24 24" aria-hidden="true"><path d="M-6 10V-9" fill="none" stroke="#A93555" stroke-width="2.200" stroke-linecap="round"/><path d="M-6-9L8-5L-6-0.500Z" fill="#E8758F" stroke="#A93555" stroke-width="1.600" stroke-linejoin="round"/></svg>',
dueN=p=>p.due?Math.round((new Date(p.due+'T12:00')-new Date(dk()+'T12:00'))/864e5):null,
dueTxt=p=>{
 const d=dueN(p),t=new Date(p.due+'T12:00'),a=`${t.getMonth()+1}월 ${t.getDate()}일`;
 return p.status=='done'?a:d>1?`${a}, ${d}일 남았어요`:d==1?`${a}, 내일까지예요`:d==0?`${a}, 오늘까지예요`:`${a}, 날짜가 지났어요`
},
pInfo=p=>{
 const l=[
  p.size&&['사이즈',esc(p.size)],
  p.co&&['전체 코 수',`${p.co}코`],
  (p.gs||p.gr)&&['게이지',[p.gs&&`${p.gs}코`,p.gr&&`${p.gr}단`].filter(Boolean).join(' ')],
  p.due&&['마감일',dueTxt(p),'du'],
  p.who&&['누구에게',esc(p.who)],
  p.fx&&['고친 점',esc(p.fx)]
 ].filter(Boolean);
 return l.length?`<div class="pif">${l.map(([k,v,c])=>`<span${c?` class="${c}"`:''}><b>${k}</b>${v}</span>`).join('')}</div>`:''
},
calDue=k=>{
 const l=S.projects.filter(p=>p.status!='done'&&p.due==k);
 return l.length?`<div class="grp dyl dyu">${l.map(p=>`<button data-a="openP" data-id="${p.id}" class="dyi">${artOf(p,'thumb')}<span><b>${esc(p.name)}</b><small>${DUT}</small></span><strong>${DUS}</strong></button>`).join('')}</div>`:''
},
fnDays=p=>p.created&&p.done>=p.created?Math.max(1,Math.round((new Date(dk(new Date(p.done))+'T12:00')-new Date(dk(new Date(p.created))+'T12:00'))/864e5)+1):0,
fnTxt=p=>{const n=fnDays(p);return n?n>1?`${n}일 걸렸어요`:'하루 만에 떴어요':''},
fnLine=p=>{
 const a=new Date(p.created),b=new Date(p.done),t=fnTxt(p);
 return t?`<p class="fnd">${FNS}<span><b>${t}</b><small>${a.getMonth()+1}월 ${a.getDate()}일에 시작해서 ${b.getMonth()+1}월 ${b.getDate()}일에 완성했어요</small></span></p>`:''
},
FNL=n=>`, 완성 ${n}개`,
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
 tot=[d.rows&&d.rows+'단',d.cm&&r1(d.cm)+'cm',d.sec>=60&&hm(d.sec)].filter(Boolean).join(', ');
 return`<div class="dyh"><h2>${now?'오늘':dayTxt(k)}</h2><span class="muted">${now?dayTxt(k):''}</span></div>${calFin(k)}${calDue(k)}${dayOn(d)||d.L.length?`<div class="grp dyl">${d.L.map(([id,v])=>{const p=P(id),q=p||{id,kind:v.k,color:v.c,rows:0,status:'ing'};return`<${p?`button data-a="openP" data-id="${id}"`:'div'} class="dyi">${artOf(q,'thumb')}<span><b>${esc(p?.name||v.n)}</b><small>${v.on?'뜨는 중, ':''}${v.s>=60?hm(v.s):v.on?'방금 시작':'시간은 안 쟀어요'}${p?'':', 지운 작품'}</small></span><strong>${v.r>0?`${r1(v.r)}<small>${v.u?'cm':'단'}</small>`:'<small>단은 아직</small>'}</strong></${p?'button':'div'}>`}).join('')}${lr>0||ls>=60?`<p class="dyo">${d.L.length?'이 밖에':'모두'} ${[lr>0&&lr+'단',ls>=60&&hm(ls)].filter(Boolean).join(', ')}<small>작품별로 나눠 적기 전 기록이에요</small></p>`:''}</div>${d.L.length>1?`<p class="muted dyt">모두 ${tot}</p>`:''}${(q=>q?`<button type="button" class="lkp" data-i="clock" data-a="secS" data-id="${q[0]}" data-k="${k}">잘못 켜 둔 시간 빼기</button>`:'')(d.sec>=21600?d.L.filter(([i,v])=>P(i)&&v.s>=60).sort((a,b)=>b[1].s-a[1].s)[0]:d.L.find(([i,v])=>P(i)&&v.s>=10800))}`:`<p class="muted dyt">${now?'오늘은 아직 뜨지 않았어요.':k>dk()?'아직 오지 않은 날이에요.':calFin(k)||calDue(k)?'':'이날은 쉬었어요.'}</p>`}`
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
  c+=`<button class="day ${has?'has':''} ${k==dk()?'today':''}${fn?' fin':''}" data-a="day" data-id="${k}" aria-pressed="${k==calD}" aria-label="${m+1}월 ${d}일${(has?`, ${x.rows}단`:'')+(fn?FNL(fn.length):'')}">${has?`<svg viewBox="-18 -18 36 36" width="100%">${((c,r)=>ball(c,r,[],{s:1,w:2.2}))(top?wool(hex(q?pcol(q):top[1].c)):'#B65F78',Math.min(17,14+x.sec/1500))}</svg>`:''}<em>${d}</em>${fn?FNS:''}${DU[k]?DUS:''}</button>`
 }
 $('#view').innerHTML=`<div class="page calp"><div class="head"><h1>${LANG=='en'?new Date(y,m).toLocaleDateString('en',{month:'short',year:'numeric'}):`${y}년 ${m+1}월`}</h1>${moBtn(m+1)}<div class="mv"><button data-a="mon" data-id="-1" aria-label="지난달">‹</button><button data-a="mon" data-id="1" aria-label="다음 달">›</button></div></div><div class="sum"><div><span class="muted">뜬 날</span><b>${td}일</b></div><div><span class="muted">뜬 시간</span><b>${hm(ts<36e3?ts:ts-ts%3600)}</b></div><div><span class="muted">${tc&&!tr?'뜬 길이':'뜬 단'}</span><b>${tc&&!tr?Math.round(tc*10)/10+'cm':tr+'단'}</b></div></div><div class="cal">${[...'일월화수목금토'].map(x=>`<span>${x}</span>`).join('')}${c}</div><section id="dyl" aria-live="polite">${dayL()}</section>${calPace(y,m)}${peek(td?`이번 달에 ${td}일이나 떴어요`:'이번 달 첫 단을 떠볼까요?')}</div>`;
 moFill($('#view'))
}
