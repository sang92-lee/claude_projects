/* ---------- 코코 정보원: 묻고 알려주는 게시판 ---------- */
const BDK=['궁금해요','알려줄게요','실과 바늘'],BD={k:'',l:[],q:null,f:null};
const bdErr=(x,el)=>{
 if(el)el.disabled=false;
 const m=x.message;
 toast(cocoNo(m,x.n,x.d)||(m=='slow'&&x.d?'문제는 하루에 다섯 개까지 낼 수 있어요. 내일 또 내 주세요':m=='slow'?'조금 뒤에 다시 해주세요':m=='none'?'지워진 글이에요':m=='full'?'답글이 가득 찼어요':'잘 안 됐어요. 인터넷을 확인해 주세요'))
};
const bdRow=q=>`<button class="bdr" data-a="bdOne" data-id="${q.i}"><span class="bdk k${q.k}">${BDK[q.k]}</span><p>${esc(q.x)}</p>${q.ph?`<img src="${API}boardph?i=${q.i}" alt="" loading="lazy">`:''}<small>${esc(q.n)}, ${agoT(q.t)}<i>답글 ${q.cn}</i><i>고마워요 ${q.th}</i>${fkB(q)}</small></button>`;
async function bdSheet(more){
 const top=`<h2>코코 정보원</h2><div class="ezt" role="tablist">${['',0,1,2].map(k=>`<button type="button" role="tab" data-a="bdTab" data-id="${k}" aria-selected="${k===BD.k}">${k===''?'전체':BDK[k]}</button>`).join('')}</div><button class="btn main wd" data-a="bdNew">글 쓰기</button>`;
 if(!more)smk('bd',()=>bdSheet()),sheet(top+'<div id="bdl"><p class="muted">불러오는 중이에요</p></div>');
 const k=BD.k;
 try{
  const r=await api(`board?k=${k}${more?'&b='+BD.l.at(-1).t:''}`);
  if(BD.k!==k||!$('#bdl'))return;
  BD.l=more?[...BD.l,...r.l]:r.l;
  const l=BD.l.filter(q=>!tkNo(q.w));
  $('#bdl').innerHTML=l.length?l.map(bdRow).join('')+(r.more?'<button class="btn wd" data-a="bdMore">더 보기</button>':''):'<div class="bde"><b>아직 글이 없어요</b><p>뜨다가 막힌 것, 써 보니 좋았던 실, 알아낸 요령을 첫 글로 남겨 주세요.</p></div>'
 }catch(x){
  if(more)return bdErr(x);
  const e=$('#bdl');
  if(e)e.innerHTML='<p class="muted">글을 불러오지 못했어요.</p><button class="btn wd" data-a="bd">다시 불러오기</button>'
 }
}
function bdPage(){
 const q=BD.q,no=S.town;
 smk('bdp',bdPage),sheet(`<h2>${BDK[q.k]}</h2><p class="muted">${esc(q.n)}, ${agoT(q.t)}</p><p class="bdx">${esc(q.x)}</p>${q.ph?`<img class="bdp" src="${API}boardph?i=${q.i}" alt="글에 붙인 사진">`:''}${fkP(q,FKH)}<div class="row">${q.my?'':`<button class="btn" data-a="bdTh" aria-pressed="${q.ty}">고마워요 ${q.th}</button>`}${RPD.has('b'+q.i)?'<button class="btn" disabled>신고했어요</button>':`<button class="btn" data-a="${q.my?'bdDel':'bdRep'}">${q.my?'지우기':'신고하기'}</button>`}</div><h3>답글 ${q.c.length}개</h3>${q.c.filter(c=>!tkNo(c.w)).map(c=>`<div class="bdc"><small>${esc(c.n)}, ${agoT(c.t)}${RPD.has('b'+c.i)?'':`<button data-a="${c.my?'bdDel':'bdRep'}" data-id="${c.i}">${c.my?'지우기':'신고'}</button>`}</small><p>${esc(c.x)}</p></div>`).join('')}${no?`<label class="f">답글<textarea id="bdt" maxlength="300" rows="3" oninput="BD.dr=[BD.q.i,this.value]">${BD.dr?.[0]==q.i?esc(BD.dr[1]):''}</textarea></label><button class="btn main wd" data-a="bdRe" style="margin-bottom:8px">답글 남기기</button>`:'<p class="muted">집을 지으면 답글을 남길 수 있어요.</p>'}<button class="btn wd" data-a="bd">목록으로</button>`)
}
Object.assign(A,{
 async qpMore(q,e,el){if(el.disabled)return;el.disabled=true;await qpLoad(1)},
 bd(){bdSheet()},
 bdTab(k){BD.k=k===''||k==null?'':+k;bdSheet()},
 async bdMore(q,e,el){if(el.disabled)return;el.disabled=true;await bdSheet(1);el.disabled=false},
 async bdOne(i){const k=shK;try{const q=await api('board?i='+i);if(!$('#sheet').open||shK!=k)return;BD.q=q;bdPage()}catch(x){bdErr(x)}},
 bdNew(){
  if(!S.town)return joinSheet();
  BD.f=null;
  const k=BD.k===''?0:BD.k;
  sheet(`<h2>글 쓰기</h2><div class="ezt bdq" role="radiogroup" aria-label="글 종류">${BDK.map((t,i)=>`<button type="button" role="radio" data-a="bdKd" data-id="${i}" aria-checked="${i==k}" aria-selected="${i==k}">${t}</button>`).join('')}</div><div class="fl">내용<small id="bdc">0/600</small></div><textarea id="bdt" class="bta" maxlength="600" rows="6" aria-label="내용"></textarea><button class="phk sm" data-a="bdPh">${PHI}사진 붙이기</button><p class="nt">올리기 전에 코코가 글을 살펴봐요. 뜨숲의 모두가 볼 수 있어요. 산 도안이나 책 사진은 올리지 말아 주세요.</p><button class="btn main wd" data-a="bdPut">올리기</button>`)
 },
 bdKd(k){
  for(const b of document.querySelectorAll('.bdq button')){b.setAttribute('aria-checked',b.dataset.id==k);b.setAttribute('aria-selected',b.dataset.id==k)}
 },
 async bdPh(q,e,el){
  const f=(await ask('image/*'))[0];
  if(!f)return;
  try{let b;for(const m of[1000,800,600,420]){b=(await shrink(f,m)).b;if(b.size<150000)break}BD.f=b;phOn(el,b)}catch(x){toast('이 사진은 열지 못했어요')}
 },
 async bdPut(q,e,el){
  const x=$('#bdt').value.trim();
  if(!x)return $('#bdt').focus();
  el.disabled=true;
  const f=BD.f;
  try{
   const r=await api('board',{op:'new',k:+$('.bdq [aria-checked=true]').dataset.id,x});
   let bad=0;
   if(f)try{await api('boardph?i='+r.i,f,1);r.ph=1}catch(x){bad=1}BD.f=null;
   BD.q=r;
   BD.k='';
   hap('ok');
   toast(bad?'글은 올렸는데 사진은 못 올렸어요':'올렸어요');
   bdPage()
  }catch(x){bdErr(x,el)}
 },
 async bdRe(q,e,el){
  const x=$('#bdt').value.trim();
  if(!x)return $('#bdt').focus();
  el.disabled=true;
  try{BD.q=await api('board',{op:'re',i:BD.q.i,x});BD.dr=null;$('#bdt').value='';hap('ok');bdPage()}catch(x){bdErr(x,el)}
 },
 async bdTh(q,e,el){
  if(!S.town)return joinSheet();
  el.disabled=true;
  try{
   const r=await api('board',{op:'th',i:BD.q.i});
   Object.assign(BD.q,r);
   el.textContent=`고마워요 ${r.th}`;
   el.setAttribute('aria-pressed',r.ty);
   el.disabled=false;
   hap('tick')
  }catch(x){bdErr(x,el)}
 },
 async bdDel(c,e,el){
  if(!twice(el,'한 번 더'))return;
  try{await api('board',{op:'del',i:BD.q.i,...c?{c}:{}});if(c){BD.q.c=BD.q.c.filter(v=>v.i!=c);bdPage()}else{toast('지웠어요');bdSheet()}}catch(x){bdErr(x,el)}
 },
 bdRep(c){const q=BD.q,v=c?q.c.find(v=>v.i==c):q;if(v)rpSheet('b'+v.i,v.n,v.x,r=>api('board',{op:'rep',i:q.i,...c?{c}:{},...r}))}
});
