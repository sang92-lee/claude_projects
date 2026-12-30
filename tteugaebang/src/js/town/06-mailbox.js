/* ---------- 우편함: 뜨친끼리 쪽지. 받는 사람만 보고 30일 뒤 사라진다 ---------- */
const mbxS=f=>`<svg viewBox="-22 -56 44 60"><ellipse cx="0" cy="1" rx="13" ry="3.5" fill="#3a2033" opacity=".16"/><path d="M0 0V-24" stroke="#8A5A34" stroke-width="5" stroke-linecap="round"/><path d="M-15-24V-38a10 10 0 0 1 10-10H9a8 8 0 0 1 8 8V-24Z" fill="${f?'#E8657F':'#7FA8C9'}" stroke="#5A3650" stroke-width="2.5" stroke-linejoin="round"/><path d="M-15-38a10 10 0 0 1 20 0V-24H-15Z" fill="#FFFAF5" stroke="#5A3650" stroke-width="2.5" stroke-linejoin="round"/><path d="M-9-34H-1" stroke="#5A3650" stroke-width="2.5" stroke-linecap="round"/>${f?'<path d="M12-40V-55H21V-48H12" fill="#F5CB6B" stroke="#5A3650" stroke-width="2.2" stroke-linejoin="round"/>':''}</svg>`;
let MLW=null,MLL=[];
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
async function mailBox(){
 smk('mlb',mailBox);
 sheet('<h2>우편함</h2><p class="muted">쪽지를 꺼내고 있어요</p>');
 const k=shK;
 let r;
 try{r=await api('mail',{})}catch(e){if(shK==k)close();return oops(e)}
 if(!$('#sheet').open||shK!=k)return;
 T.ml=0;
 const B=new Set((S.blk||[]).map(q=>q.i));
 MLL=r.l.filter(q=>!B.has(q.id));
 fmTick(),smk('mlb',mailBox),sheet(`<h2>우편함</h2><p class="muted">뜨친과 코코 주민이 넣고 간 쪽지예요. 나만 볼 수 있어요.</p>${MLL.length?MLL.map(q=>`<div class="mlr${q.nw?' nw':''}"><b>${esc(q.n)}</b><small>${mlDay(q.t)}</small>${q.nw?'<i class="mln" role="img" aria-label="새 쪽지">N</i>':''}<p>${esc(q.s)}</p><div>${q.pal?`<button class="btn" data-a="mlTo" data-id="${q.id}">답장 쓰기</button>`:''}<button class="btn" data-a="mlDel" data-id="${q.k}">버리기</button></div></div>`).join(''):S.fm?.l?.length?'':'<p class="muted">아직 쪽지가 없어요. 뜨친 집 앞 우편함을 누르면 쪽지를 넣을 수 있어요.</p>'}${fmList()}`)
}
function mailWrite(id,n){
 MLW={id,n};
 smk('mlw',()=>mailWrite(id,n));
 sheet(`<h2>쪽지 쓰기</h2><div class="twr"><span><b>${esc(n)}</b><small>받는 사람</small></span></div><textarea class="mlt" maxlength="120" rows="4" aria-label="쪽지 내용" placeholder="응원 한마디를 적어 보세요"></textarea><p class="muted">받는 사람만 볼 수 있어요. 뜨친끼리만 넣을 수 있고, 넣기 전에 코코가 살펴봐요.</p><button class="btn main wd" data-a="mlSend">우편함에 넣기</button>`)
}
Object.assign(WA,{
 mlBox(){fx('box');mailBox()},
 mlW(){mailWrite(HS.id,HS.n)},
 mlTo(id){const q=MLL.find(q=>q.id==id);if(q)mailWrite(id,q.n)},
 async mlDel(k,e,el){
  if(!twice(el,'한 번 더'))return;
  el.disabled=true;
  try{await api('mail',{op:'del',k});el.closest('.mlr').remove();hap('tick')}catch(x){el.disabled=false;oops(x)}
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
 x.fillStyle='#E8758F';
 x.strokeStyle=mix('#A93555',DINK,.6);
 x.lineWidth=3.2;
 x.beginPath();
 x.arc(d.x,y,11,0,7);
 x.fill();
 x.stroke();
 x.fillStyle='#fff';
 x.font='800 15px "Pretendard Variable",Pretendard,sans-serif';
 x.textAlign='center';
 x.textBaseline='middle';
 x.fillText('?',d.x,y+1)
}
