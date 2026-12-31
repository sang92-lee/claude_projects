/* ---------- 세어 보기 퀴즈: 사람이 자기 뜨개 사진을 올리면 다른 사람이 세어서 맞힌다. 코코가 낸 그림 문제도 여섯 개 있다.
   틀려도 잃는 것은 없다. 맞힌 문제가 여섯 개면 드문 보물(황금 단수링)이 나타난다 ---------- */
const QZ=[
 ["사슬이 몇 개일까요?",8,"V 모양 하나가 사슬 1개예요. 왼쪽 매듭은 세지 않아요. 오른쪽 끝 고리도 1개로 세요."],
 ["사슬이 몇 개일까요?",13,"V 모양 하나가 사슬 1개예요. 왼쪽 매듭은 세지 않아요. 오른쪽 끝 고리도 1개로 세요."],
 ["몇 줄일까요?",5,"물방울 모양 한 칸이 한 줄이에요. 세로로 한 줄을 골라 아래에서 위로 세요. 맨 위의 누운 고리와 맨 아래 사슬 줄은 따로 세지 않아요."],
 ["몇 줄일까요?",8,"물방울 모양 한 칸이 한 줄이에요. 세로로 한 줄을 골라 아래에서 위로 세요. 맨 위의 누운 고리와 맨 아래 사슬 줄은 따로 세지 않아요."],
 ["몇 줄일까요?",11,"물방울 모양 한 칸이 한 줄이에요. 세로로 한 줄을 골라 아래에서 위로 세요. 맨 위의 누운 고리와 맨 아래 사슬 줄은 따로 세지 않아요."],
 ["한 줄에 몇 코일까요?",14,"맨 윗줄의 누운 고리 하나가 1코예요. 세로줄을 세어도 같아요. 오른쪽 끝 코는 매듭에 반쯤 가려 있어요."]
],
QZM='조금 더 많아요. ',
QZL='조금 더 적어요. ',
QPU=['몇 단일까요?','몇 코일까요?','사슬이 몇 개일까요?'],
QPX=['단','코','개'],
QPS=['단 수','코 수','사슬 수'],
PHC='사진 바꾸기',
PHI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.500-2.500h7L17 8h3v11H4Z"/><circle cx="12" cy="13" r="3.500"/></svg>',
phOn=(el,b)=>{el.classList.add('on');el.innerHTML=`<img src="${URL.createObjectURL(b)}" alt=""><span>${PHC}</span>`},
qzAll=()=>Object.keys(S.qz||{}).length+Object.keys(S.qp||{}).length;
const FKH='코코 주민은 까다로워요. 여러 사람에게 도움이 된 글에만 좋아요를 눌러요.',
FKQ='코코 주민은 까다로워요. 여러 사람이 한 번에 맞힌 또렷한 문제에만 좋아요를 눌러요.',
fkB=q=>q.fl?`<i class="fkb">주민 좋아요 ${q.fl}</i>`:'',
fkP=(q,h)=>q.fl||q.my?`<p class="fkp${q.fl?'':' no'}"><b>주민 좋아요 ${q.fl||0}/3</b><span>${h}</span></p>`:'';
let QQ={i:0,v:1,ok:0,w:0},QP={l:null,q:null,f:null,w:0};
const qzGift=()=>{
 const no=dxAll.filter(k=>!S.dex?.[k]),L=no.length?no:dxAll,r=dxGet(L[Math.random()*L.length|0]);
 toast(`정답! 실바구니에서 ${jo(r.n,'이','가')} 나왔어요`);
 dxDot();
 uqTell(2600)
};
const qpRow=q=>`<button class="bdr qpr" data-a="qpOne" data-id="${q.i}"><span class="bdk k1">${QPU[q.u]||QPU[0]}</span><img src="${API}boardph?i=${q.i}" alt="" loading="lazy"><small>${esc(q.n)}, ${agoT(q.t)}<i>${q.my?'내가 낸 문제':q.sv?'맞혔어요':'아직 안 풀었어요'}</i><i>맞힌 사람 ${q.sn}</i>${fkB(q)}</small></button>`;
async function qzHub(){
 const n=qzAll();
 smk('qzh',qzHub),sheet(`<h2>세어 보기 퀴즈</h2><p class="muted" style="margin-top:-8px">내 뜨개 사진을 올리면 다른 사람들이 세어서 맞혀요. 맞힌 문제가 여섯 개가 되면 드문 보물이 길가에 나타나요. 지금 ${n}개 맞혔어요. 틀려도 잃는 것은 없어요.</p><button class="btn main wd" data-a="qpNew">내 사진으로 문제 내기</button><h3>사람들이 낸 문제</h3><div id="qpl"><p class="muted">불러오는 중이에요</p></div><h3>코코가 낸 문제</h3><p class="muted">코코가 그림으로 낸 연습 문제예요.</p><div class="qzn" role="group" aria-label="문제 고르기">${QZ.map((_,i)=>`<button data-a="qzGo" data-id="${i}"${S.qz?.[i]?' class="ok"':''}>${i+1}</button>`).join('')}</div><button class="btn wd" data-a="edu">수업 목록</button>`);
 qpLoad()
}
async function qpLoad(more){
 try{
  const r=await api('board?k=3'+(more&&QP.b?'&b='+QP.b:''));
  const e=$('#qpl');
  if(!e)return;
  const L=r.l.filter(q=>!tkNo(q.w)&&(q.ph||q.my));
  QP.b=r.l.at(-1)?.t||0;
  QP.l=more?[...QP.l,...L.filter(q=>!QP.l.some(z=>z.i==q.i))]:L;
  e.innerHTML=QP.l.length?QP.l.map(qpRow).join('')+(r.more?'<button class="btn wd" data-a="qpMore">더 보기</button>':''):'<div class="bde"><b>아직 올라온 문제가 없어요</b><p>뜨고 있는 것을 찍어서 첫 문제를 내 보세요.</p></div>'
 }catch(x){const e=$('#qpl');if(e)e.innerHTML='<p class="muted">문제를 불러오지 못했어요. 인터넷을 확인해 주세요.</p>'}
}
function qzSheet(){
 const[q,a,tp]=QZ[QQ.i],tip=LR(tp),sh=QQ.ok||S.qz?.[QQ.i],no=QQ.i+1;
 smk('qz',qzSheet),sheet(`<h2>코코가 낸 문제 ${no}</h2><p class="muted" style="margin-top:-8px">틀려도 괜찮아요. 몇 번이든 다시 세면 돼요.</p>${flH('q'+no+(sh?'a':''),q)}<p class="qzq"><b>${q}</b></p>${sh?`<p class="qzr ok"><b>정답은 ${a}!</b> ${tip}</p>`:`<div class="qzs"><button class="btn" data-a="qzV" data-id="-1" aria-label="하나 줄이기">−</button><output aria-live="polite">${QQ.v}</output><button class="btn" data-a="qzV" data-id="1" aria-label="하나 늘리기">+</button></div>${QQ.w?`<p class="qzr"><b>${QQ.g<a?`${QQ.g}보다 높아요.`:`${QQ.g}보다 낮아요.`}</b> ${tip}</p>`:''}<button class="btn main wd" data-a="qzOk">이 숫자로 답하기</button>`}<div class="qzn" role="group" aria-label="문제 고르기">${QZ.map((_,i)=>`<button data-a="qzGo" data-id="${i}" aria-pressed="${i==QQ.i}"${S.qz?.[i]?' class="ok"':''}>${i+1}</button>`).join('')}</div><button class="btn wd" data-a="qzHub">퀴즈 목록</button>`)
}
function qpPage(){
 const q=QP.q,t=QPU[q.u]||QPU[0];
 BD.q=q;
 smk('qpp',qpPage),sheet(`<h2>${t}</h2><p class="muted" style="margin-top:-8px">${esc(q.n)}, ${agoT(q.t)}. 맞힌 사람 ${q.sn}</p><img class="bdp" src="${API}boardph?i=${q.i}" alt="문제 사진">${fkP(q,FKQ)}${q.my?`<p class="qzr ok"><b>내가 낸 문제예요.</b> 정답은 ${q.a}</p><button class="btn wd" data-a="qpDel" style="margin-bottom:8px">문제 지우기</button>`:q.sv?`<p class="qzr ok"><b>정답은 ${q.a}!</b> 잘 세었어요</p>`:QP.z?`<p class="qzr">${QP.w}</p>`:`<div class="fl">세어 본 숫자</div><label class="qpa"><input id="qpv" type="number" inputmode="numeric" min="1" max="999" aria-label="세어 본 숫자"><b>${QPX[q.u]||QPX[0]}</b></label>${QP.w?`<p class="qzr">${QP.w}</p>`:''}<button class="btn main wd" data-a="qpOk" style="margin-bottom:8px">이 숫자로 답하기</button>`}<button class="btn${q.my||q.sv||QP.z?' main':''} wd" data-a="qzHub">퀴즈 목록</button>${q.my||RPD.has('b'+q.i)?'':'<button class="btn wd" data-a="bdRep" style="margin-top:8px">신고하기</button>'}`)
}
Object.assign(A,{
 qzHub(){spkOff();qzHub()},
 qzGo(i){spkOff();QQ={i:+i,v:1,ok:0,w:0};qzSheet()},
 qzV(d,e,el){QQ.v=Math.max(1,Math.min(40,QQ.v+ +d));el.parentNode.querySelector('output').textContent=QQ.v;hap('tick')},
 qzOk(){
  const a=QZ[QQ.i][1];
  if(QQ.v!=a){QQ.w++;QQ.g=QQ.v;hap(12);return qzSheet()}
  const nw=!S.qz?.[QQ.i];
  (S.qz||={})[QQ.i]=1;
  QQ.ok=1;
  save();
  hap('win');
  qzSheet();
  if(nw)qzGift()
 },
 qpNew(){
  if(!S.town)return joinSheet();
  QP.f=null;
  sheet(`<h2>문제 내기</h2><p class="muted" style="margin-top:-8px">내가 직접 뜬 것을 찍어 올려요. 셀 곳이 잘 보이게 가까이에서 찍어 주세요.</p><button class="phk" data-a="qpPh">${PHI}사진 고르기</button><div class="fl">무엇을 셀까요</div><div class="ezt bdq qpu" role="radiogroup">${QPS.map((t,i)=>`<button type="button" role="radio" data-a="qpKd" data-id="${i}" aria-checked="${!i}" aria-selected="${!i}">${t}</button>`).join('')}</div><div class="fl">정답</div><label class="qpa"><input id="qpa" type="number" inputmode="numeric" min="1" max="999" placeholder="12" aria-label="정답"><b id="qpx">${QPX[0]}</b></label><p class="nt">뜨숲의 모두가 볼 수 있어요. 정답은 맞힌 사람에게만 보여요. 얼굴이나 산 도안, 책 사진은 올리지 말아 주세요.</p><button class="btn main wd" data-a="qpPut" style="margin-bottom:8px">문제 올리기</button><button class="btn wd" data-a="qzHub">퀴즈 목록</button>`)
 },
 qpKd(k){
  for(const b of document.querySelectorAll('.qpu button')){b.setAttribute('aria-checked',b.dataset.id==k);b.setAttribute('aria-selected',b.dataset.id==k)}
  $('#qpx').textContent=QPX[k]
 },
 async qpPh(q,e,el){
  const f=(await ask('image/*'))[0];
  if(!f)return;
  try{let b;for(const m of[1000,800,600,420]){b=(await shrink(f,m)).b;if(b.size<150000)break}QP.f=b;phOn(el,b)}catch(x){toast('이 사진은 열지 못했어요')}
 },
 async qpPut(q,e,el){
  const a=Math.floor(+$('#qpa').value),u=+$('.qpu [aria-checked=true]').dataset.id,f=QP.f;
  if(!f)return toast('사진을 먼저 골라 주세요');
  if(!(a>0&&a<1000)){toast('정답을 1부터 999 사이 숫자로 적어 주세요');return $('#qpa').focus()}
  el.disabled=true;
  let r;
  try{r=await api('board',{op:'new',k:3,x:QPU[u],u,a})}catch(x){return bdErr(x,el)}try{await api('boardph?i='+r.i,f,1)}catch(x){api('board',{op:'del',i:r.i}).catch(()=>0);el.disabled=false;return toast('사진을 못 올렸어요. 다시 해주세요')}
  QP.f=null;
  hap('ok');
  toast('문제를 올렸어요');
  qzHub()
 },
 async qpOne(i){try{QP.q=await api('board?i='+i);QP.w=QP.z=0;qpPage()}catch(x){bdErr(x)}},
 async qpOk(q,e,el){
  if(!S.town)return joinSheet();
  const v=Math.floor(+$('#qpv').value);
  if(!(v>0&&v<1000)){toast('세어 본 수를 1부터 999 사이 숫자로 적어 주세요');return $('#qpv').focus()}
  el.disabled=true;
  try{
   const r=await api('board',{op:'guess',i:QP.q.i,v});
   if(!r.ok){QP.w=(r.h?`<b>${r.h>0?`${v}보다 높아요.`:`${v}보다 낮아요.`}</b> `:'')+(r.l===0?'오늘은 세 번을 다 썼어요. 내일 다시 세어 볼 수 있어요.':r.l==1?'천천히 다시 세어 보세요. 오늘 한 번 더 답할 수 있어요.':'천천히 다시 세어 보세요. 한 문제에 하루 세 번까지 답할 수 있어요.');QP.z=r.l===0;hap(12);return qpPage()}
   Object.assign(QP.q,{sv:true,a:r.a,sn:r.sn});
   const nw=!S.qp?.[QP.q.i];
   (S.qp||={})[QP.q.i]=1;
   save();
   hap('win');
   qpPage();
   if(nw)qzGift()
  }catch(x){if(x.message=='tries'){QP.w='오늘은 세 번을 다 썼어요. 내일 다시 세어 볼 수 있어요.';QP.z=1;return qpPage()}bdErr(x,el)}
 },
 async qpDel(q,e,el){if(!twice(el,'한 번 더'))return;try{await api('board',{op:'del',i:QP.q.i});toast('지웠어요');qzHub()}catch(x){bdErr(x,el)}}
});
document.addEventListener('input',e=>{const c=e.target.id=='bdt'&&$('#bdc');if(c)c.textContent=e.target.value.length+'/'+e.target.maxLength});
