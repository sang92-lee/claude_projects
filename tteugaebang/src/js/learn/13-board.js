/* ---------- 코코 정보원: 해 본 사람이 알려 주는 뜨개 정보. 읽기는 누구나, 적기는 중급 뜨개인만 ---------- */
// q 지금 신고·고마워요를 누르는 글(퀴즈도 쓴다)
const BD={q:null},NF={k:'',s:'',l:null,n:20,g:'',f:null,b:null,own:0};
const bdErr=(x,el)=>{
 if(el)el.disabled=false;
 const m=x.message;
 toast(cocoNo(m,x.n,x.d)||(m=='slow'&&x.d?'문제는 하루에 다섯 개까지 낼 수 있어요. 내일 또 내 주세요':m=='slow'?'조금 뒤에 다시 해주세요':m=='ttl'?'중급 뜨개인 칭호가 있어야 적을 수 있어요':m=='ask'?'묻는 글 같아요. 여기는 해 본 것을 알려 주는 곳이에요':m=='none'?'지워진 글이에요':m=='full'?'답글이 가득 찼어요':'잘 안 됐어요. 인터넷을 확인해 주세요'))
};

const nfC=()=>({ph:q=>`${API}boardph?i=${q.i}`,ago:agoT,tag:k=>TTL[k]?ttlTag(k):'',ic:ttlIc,big:ttlHd('mid'),coco:coS(),phi:PHI,rp:new Set([...RPD].filter(k=>k[0]=='b').map(k=>k.slice(1)))}),
nfG=()=>nfGroup([...(NF.l||[]).filter(q=>!tkNo(q.w)),...NFB]),
nfO=()=>({k:NF.k,s:NF.s}),
// 많아지면 스무 개씩 보여 준다
nfL=()=>{const G=nfG(),n=nfFind(G,NF.k,NF.s).length,h=nfRows(G,nfO(),nfC());if(n<=NF.n)return h;const e=document.createElement('div');e.innerHTML=h;[...e.children].slice(NF.n).forEach(q=>q.remove());return e.innerHTML+'<button type="button" class="btn wd nfm" data-a="nfMore">더 보기</button>'},
nfDraw=()=>{const e=$('#nfl');if(e)e.innerHTML=nfL()},
nfMid=()=>NF.own||!!ttlS().got.mid||TTLOK.mid();
async function bdSheet(keep){
 if(!keep)NF.n=20;
 smk('bd',()=>bdSheet(1)),sheet(nfList([],nfO(),nfC()));
 $('#nfl').innerHTML=NF.l?nfL():'<p class="muted">불러오는 중이에요</p>';
 $('#nfs').oninput=e=>{NF.s=e.target.value;NF.n=20;if(NF.l)nfDraw()};
 if(keep&&NF.l)return;
 try{const r=await api('board?f=1');NF.l=r.l;NF.own=r.own;nfDraw()}catch(x){
  const e=$('#nfl');
  if(e&&!NF.l)e.innerHTML='<p class="muted">정보를 불러오지 못했어요.</p><button class="btn wd" data-a="bd">다시 불러오기</button>'
 }
}
function nfPage(){
 const g=nfG().find(g=>g.i==NF.g);
 if(!g)return bdSheet(1);
 smk('nfi',nfPage),sheet(nfItem(g,nfC()))
}
function nfGateS(){
 const e=EDU.find(e=>!S.edu?.[e.i]);
 sheet(nfGate({edu:EDU.filter(e=>S.edu?.[e.i]).length,eduN:EDU.length,day:uqDays(),row:ttlRows(),next:e?.t||''},nfC()))
}
// 쓰기 창에 적은 것을 모아 둔다(갈래를 바꿔도, 안 올라가도 그대로)
const nfTake=()=>{for(const[k,i]of[['nm','nfnm'],['ar','nfar'],['x','nfx'],['y','nfy']]){const e=$('#'+i);if(e)NF.f[k]=e.value}return NF.f};
function nfForm(){
 sheet(nfWrite(NF.f,nfC()));
 if(NF.b)phOn($('#sheet [data-a=nfPh]'),NF.b);
 $('#nff').oninput=e=>{
  const t=e.target,q=t.closest('.nfd'),c=$('#'+t.id+'c');
  q.classList.remove('bad');
  q.querySelector('.nfer').hidden=true;
  if(c)c.textContent=`${t.value.length}/${t.maxLength}`;
  if(t.id=='nfnm')$('#nfsg').innerHTML=nfSug(nfG(),NF.f.k,t.value)
 }
}
Object.assign(A,{
 async qpMore(q,e,el){if(el.disabled)return;el.disabled=true;await qpLoad(1)},
 bd(){bdSheet()},
 nfTab(k){NF.k=k===''||k==null?'':+k;NF.n=20;document.querySelectorAll('.nftb button').forEach(b=>b.setAttribute('aria-selected',b.dataset.id===String(NF.k)));if(NF.l)nfDraw()},
 nfMore(){NF.n+=20;nfDraw()},
 nfOne(i){NF.g=i;nfPage()},
 nfBack(){bdSheet(1)},
 nfAsk(){spkOff();eduSheet()},
 nfEdu(){const i=EDU.findIndex(e=>!S.edu?.[e.i]);i<0?eduSheet():A.edGo(i)},
 nfNew(i){
  if(!S.town)return joinSheet();
  if(!nfMid())return nfGateS();
  const g=i&&nfG().find(g=>g.i==i);
  if(g||!NF.f)NF.f={k:g?g.k:NF.k===''?0:NF.k,nm:g?g.nm:'',ar:g?g.ar:'',x:'',y:''},NF.b=null;
  nfForm()
 },
 nfKd(k){const f=nfTake();f.k=+k;document.querySelectorAll('.nfks button').forEach(b=>b.setAttribute('aria-checked',b.dataset.id==k));$('#nff').innerHTML=nfFields(f)},
 nfPick(i){const g=nfG().find(g=>g.i==i);if(!g)return;$('#nfnm').value=g.nm;if($('#nfar'))$('#nfar').value=g.ar;$('#nfsg').innerHTML=''},
 async nfPh(q,e,el){
  const f=(await ask('image/*'))[0];
  if(!f)return;
  try{let b;for(const m of[1000,800,600,420]){b=(await shrink(f,m)).b;if(b.size<150000)break}NF.b=b;phOn(el,b)}catch(x){toast('이 사진은 열지 못했어요')}
 },
 async nfPut(q,e,el){
  const f=nfTake(),no=nfCheck(f);
  if(no){const t=$('#'+no[0]),m=$('#'+no[0]+'e');m.textContent=no[1];m.hidden=false;t.closest('.nfd').classList.add('bad');t.focus();return hap('no')}
  el.disabled=true;
  try{
   const r=await api('board',{op:'info',mid:nfMid()?1:0,k:f.k,nm:f.nm,ar:f.ar,x:f.x,y:f.y});
   let bad=0;
   if(NF.b)try{await api('boardph?i='+r.i,NF.b,1);r.ph=1}catch(x){bad=1}
   NF.f=NF.b=null;
   NF.l=[r,...NF.l||[]];
   NF.g=nfKey(r);
   hap('ok');
   toast(bad?'글은 올렸는데 사진은 못 올렸어요':'올렸어요');
   nfPage()
  }catch(x){bdErr(x,el)}
 },
 async nfTh(i,e,el){
  if(!S.town)return joinSheet();
  const q=NF.l.find(q=>q.i==i);
  if(!q)return;
  el.disabled=true;
  try{Object.assign(q,await api('board',{op:'th',i}));el.textContent=`도움됐어요 ${q.th}`;el.setAttribute('aria-pressed',q.ty);el.disabled=false;hap('tick')}catch(x){bdErr(x,el)}
 },
 nfRep(i){const q=NF.l.find(q=>q.i==i);if(q)rpSheet('b'+i,q.n,q.x,r=>api('board',{op:'rep',i,...r}))},
 async nfDel(i,e,el){
  if(!twice(el,'한 번 더'))return;
  try{await api('board',{op:'del',i});NF.l=NF.l.filter(q=>q.i!=i);toast('지웠어요');nfPage()}catch(x){bdErr(x,el)}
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
 bdRep(c){const q=BD.q;if(q)rpSheet('b'+q.i,q.n,q.x,r=>api('board',{op:'rep',i:q.i,...r}))}
});
