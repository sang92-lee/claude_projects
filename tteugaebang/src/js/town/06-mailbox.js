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
 return`<div class="mlr mlc ${c?'fmc1 fk-'+q.k:q.pal?'pl':'gn'}${nw?' nw':''}${on?' op':''}"><button type="button" class="mlh" data-a="mlOp" data-id="${k}" aria-expanded="${on}">${c?fmFace(q.b):mlEnv}<span class="mlm"><b>${c?FMN[q.b][0]:esc(q.n)}</b>${nw?'<i class="mln" role="img" aria-label="새 쪽지">N</i>':''}</span><small>${mlDay(q.t)}</small><span class="mls">${s}</span></button><div class="mlb"${on?'':' hidden'}><p>${s}</p>${c?'':`<div>${q.pal?`<button class="btn mly" data-a="mlTo" data-id="${q.id}">답장 쓰기</button>`:''}<button class="btn mlx" data-a="mlDel" data-id="${k}">버리기</button></div>`}</div></div>`
}
// 아래 단추: 남은 쪽지 더 보기, 본 쪽지가 셋부터 한꺼번에 비우기
const mlFoot=()=>{
 const m=mlList(MLT).length-MLN,n=MLT=='p'?mlSeen().length:0;
 return(m>0?`<button class="btn" data-a="mlMo">${m}장 더 보기</button>`:'')+(n>2?`<button class="btn mlx" data-a="mlClr">본 쪽지 ${n}장 비우기</button>`:'')
};
function mlTabs(){
 document.querySelectorAll('#mlT button').forEach(b=>{
  const k=b.dataset.id,n=mlNews(k);
  b.setAttribute('aria-selected',k==MLT);
  b.innerHTML=`${k=='p'?'뜨친 쪽지':'코코 주민 쪽지'}${n?`<i class="mln" role="img" aria-label="새 쪽지 ${n}장">${n}</i>`:''}`
 })
}
function mlDraw(){
 const e=$('#mlB');
 if(!e)return;
 const l=mlList(MLT);
 mlTabs();
 e.innerHTML=`${l.length?l.slice(0,MLN).map(mlRow).join(''):MLT=='p'?`<div class="mle">${mbxE}<p class="muted">아직 쪽지가 없어요. 뜨친 집 앞 우편함을 누르면 쪽지를 넣을 수 있어요.</p></div>`:'<p class="muted mlz">아직 쪽지가 없어요. 코코 주민이 들르면 여기에 넣고 가요.</p>'}<div class="mlf">${mlFoot()}</div>${MLT=='c'?fmsBoard(S.fm?.n||0):''}`;
 paint(e)
}
const mlRead=k=>{if(mlUn(k)){S.mlu=S.mlu.filter(q=>q!=k);save()}};
// 칸에 들어갈 때: 다섯 장부터. 한 장뿐이면 펴서 보여 준다
function mlGo(t){
 MLT=t;MLO='';MLN=mlFit(t);
 const l=mlList(t);
 if(l.length==1)mlRead(MLO=mlKey(l[0]));
}
const mlShow=()=>{smk('mlb',()=>mailBox(1));sheet('<h2>우편함</h2><p class="muted sbt">나만 볼 수 있는 쪽지예요</p><div class="ezt" id="mlT" role="tablist"><button type="button" role="tab" data-a="mlTab" data-id="p"></button><button type="button" role="tab" data-a="mlTab" data-id="c"></button></div><div id="mlB"></div>');mlDraw()};
// bk: 답장 쓰기에서 뒤로 온 것. 보던 칸과 펼친 쪽지를 그대로 보여 준다
async function mailBox(bk){
 if(bk===1){const y=shY.get('우편함');mlShow();if(y)$('#sheet').scrollTop=y[0];return}
 smk('mlb',()=>mailBox(1));
 sheet('<h2>우편함</h2><p class="muted">쪽지를 꺼내고 있어요</p>');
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
 if(r.pal==null)try{r=await api('house?id='+h.id)}catch(e){return oops(e)}if(r.bot)return toast('코코 주민은 쪽지를 받지 않아요. 집에 놀러 가 보세요');
 if(r.pal==1)return mailWrite(h.id,h.n);
 toast('뜨친끼리만 쪽지를 넣을 수 있어요. 먼저 뜨친을 신청해 보세요');
 house(h.id)
},
mlDay=t=>new Date(t).toLocaleDateString(LANG=='ko'?'ko-KR':LANG=='ja'?'ja-JP':'en-US',{month:'short',day:'numeric'});
function mailWrite(id,n){
 MLW={id,n};
 smk('mlw',()=>mailWrite(id,n));
 sheet(`<h2>쪽지 쓰기</h2><div class="twr"><span><b>${esc(n)}</b><small>받는 사람</small></span></div><textarea class="mlt" maxlength="120" rows="4" aria-label="쪽지 내용" placeholder="응원 한마디를 적어 보세요"></textarea><p class="muted">받는 사람만 볼 수 있어요. 뜨친끼리만 넣을 수 있고, 넣기 전에 코코가 살펴봐요.</p><button class="btn main wd" data-a="mlSend">우편함에 넣기</button>`)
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
  if(!twice(el,'한 번 더'))return;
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
  if(!twice(el,`한 번 더 누르면 ${l.length}장이 사라져요`))return;
  clearTimeout(el.twT);
  el.disabled=true;
  el.textContent='비우고 있어요';
  let er;
  for(const q of l){
   try{await api('mail',{op:'del',k:q.k})}catch(x){er=x;break}
   MLL=MLL.filter(w=>w.k!=q.k);
   if(MLO==q.k)MLO=''
  }
  mlDraw();
  if(er)return oops(er);
  hap('ok');
  toast('본 쪽지를 비웠어요')
 },
 async mlSend(q,e,el){
  const s=$('#sheet .mlt').value.trim();
  if(!s)return toast('쪽지에 적을 말을 써 주세요');
  el.disabled=true;
  try{await api('mail',{op:'send',to:MLW.id,s});hap('ok');fx('post');close();toast('우편함에 쪽지를 넣었어요')}catch(x){
   el.disabled=false;
   const m={bad:'쪽지로 보내기 어려운 말이 있어요. 고쳐서 다시 넣어 주세요',none:'뜨친끼리만 쪽지를 넣을 수 있어요',slow:'쪽지를 많이 넣었어요. 조금 뒤에 다시 넣어 주세요',full:'그 뜨친의 우편함이 가득 찼어요. 뜨친이 쪽지를 꺼낸 뒤에 다시 넣어 주세요'}[x.message];
   m?toast(m):oops(x)
  }
 }
});

// 퀴즈 팻말: 노란 판에 물음표가 통통 뜬다
function qzBoard(x,d,t){
 boardD(x,'퀴즈',d.x,d.y,15,'#FFE9A8','#C98F2E');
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
