// 함뜨: 친구들과 같은 걸 같이 뜨는 방. 단수와 오늘 사진 한 장만 나누고 채팅은 없다
let HL=null,HR=null,hmT=0,hmB=0;
const HMP=new Map(),HMS={},CHR=[['힘내요','✦'],['예뻐요','♥'],['같이 떠요','♪']];
const hmLeft=r=>{const d=Math.ceil((r.e-Date.now())/864e5);return d<0||r.e<Date.now()?'기간이 끝났어요':d<=1?'오늘까지예요':`${d}일 남았어요`},
hmPct=m=>m.d?100:m.g?Math.min(100,Math.round(m.r/m.g*100)):0;
const hmFace=m=>`<svg class="hf" viewBox="-60 -166 120 184">${critter(m.kd,m.c,{yarn:m.y,cloth:m.cl,acc:m.ac,len:Math.max(4,Math.min(30,8+hmPct(m)*.2)),seed:5})}</svg>`;
const hmWhen=t=>{
 const d=Date.now()-t;
 return d<6e5?'방금 떴어요':dk(t)==dk()?'오늘 떴어요':d<1728e5&&dk(t)==dk(Date.now()-864e5)?'어제 떴어요':`${Math.max(2,Math.floor(d/864e5))}일 전에 떴어요`
};
const hmMsg={
 mine:'함뜨는 다섯 개까지 할 수 있어요',
 full:'방이 가득 찼어요. 한 방에 열두 명까지예요',
 end:'이미 끝난 함뜨예요',
 none:'없어졌거나 끝난 방이에요',
 sent:'응원은 반나절에 한 번이에요',
 slow:'너무 빨라요. 조금 뒤에 다시 해주세요',
 bad:'적은 내용을 다시 봐주세요',
 big:'사진이 너무 커요'
},
hmNo=e=>hmMsg[e.message]?toast(hmMsg[e.message]):oops(e);
// 작품 탭 맨 위의 입구
const hamCard=()=>{
 const l=HL||[];
 return`<button class="hmc" data-a="hamS"><span class="hmi">${l.length?(l[0].l||[]).slice(0,3).map(hmFace).join(''):[S.me.kind,DOOS[1][0],DOOS[2][0]].map((k,i)=>hmFace({kd:k,c:i?['','#F3D9B8','#F6EDE4'][i]:S.me.color,y:['#C24D6B','#7E9C6F','#E0A83C'][i],cl:i?'#D98891':S.me.cloth,ac:'',g:0})).join('')}</span><span class="hmt"><b>${l.length?esc(l[0].n):'함께 뜨기'}</b><small>${l.length?`${l[0].cnt}명이 같이 떠요, ${hmLeft(l[0])}`:'친구랑 같은 걸 떠요'}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`
};
async function hmLoad(){
 if(!S.town||Date.now()-hmB<2e4)return;
 hmB=Date.now();
 try{HL=(await api('kal')).l;const e=$('.hmc');if(e&&tab=='work'){e.outerHTML=hamCard();paint($('.hmc'));backs()}}catch(e){}
}
async function hamS(){
 if(!S.town)return hmNeed();
 sheet('<h2>함께 뜨기</h2><p class="muted">불러오고 있어요</p>');
 try{HL=(await api('kal')).l;hmB=Date.now()}catch(e){close();return hmNo(e)}
 if(!$('#sheet').open)return;
 smk('hl',hamS),sheet(`<h2>함께 뜨기</h2><p>같은 목도리, 같은 모자를 각자 집에서 같이 떠요. 서로 얼마나 떴는지 보이고, 응원도 보낼 수 있어요.</p>${HL.length?`<div class="grp">${HL.map(r=>`<button class="gr hml" data-a="hamR" data-id="${r.id}"><span class="hmi">${(r.l||[]).slice(0,3).map(hmFace).join('')}</span><span><b>${esc(r.n)}</b><small>${r.cnt}명, ${hmLeft(r)}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`).join('')}</div>`:''}<button class="btn main wd" data-a="hamN">새 함뜨 열기</button><p class="muted hms">친구가 보낸 링크를 누르면 그 방으로 바로 들어가요.</p>`)
}
const hmNeed=()=>{sheet(`<h2>먼저 집을 지어요</h2><p>함께 뜨려면 뜨숲에 집이 있어야 해요. 친구들이 부를 이름과 집 색만 고르면 끝이에요.</p><button class="btn main wd" data-a="hamJ">집 짓기</button>`)};
const hmPicks=(v,nw)=>{
 const l=S.projects.filter(p=>p.status!='done'||p.id==v).slice(0,20);
 return`<p class="pl">어떤 작품으로 떠요?</p><div class="pick" data-n="hp">${l.map(p=>`<button type="button" data-a="hmP" data-v="${p.id}" aria-pressed="${p.id==v}">${esc(p.name)}</button>`).join('')}${nw?`<button type="button" data-a="hmP" data-v="" aria-pressed="${!v}">${l.length?'나중에 고를게요':'아직 없어요'}</button>`:''}</div>`
};
const hmPick=()=>$('#sheet [data-n=hp] [aria-pressed=true]')?.dataset.v||'',
hmPut=p=>p?{r:p.rows,g:p.goal||0,un:U(p),d:p.status=='done'?1:0,y:pcol(p)}:{r:0,g:0,d:0,y:pcol(cur())};
function hamN(r){
 const p=r?null:cur()?.status!='done'?cur():null;
 sheet(`<h2>${r?'함뜨 고치기':'새 함뜨 열기'}</h2><form data-hf="${r?'edit':'new'}" data-id="${r?r.id:''}">${r?'':hmPicks(p?.id||'',1)}<label class="f">방 이름<input name="n" maxlength="16" required autocomplete="off" value="${esc(r?r.n:p?p.name+' 같이 떠요':'').slice(0,60)}" placeholder="겨울 목도리 같이 떠요"></label><label class="f">도안 이름<input name="p" maxlength="24" autocomplete="off" value="${esc(r?.p)}" placeholder="없어도 돼요"></label><label class="f">도안 링크<input name="u" maxlength="300" inputmode="url" autocapitalize="off" autocomplete="off" value="${esc(r?r.u:p?.links?.[0]?.u||'')}" placeholder="도안을 살 수 있는 곳 주소"></label><p class="muted hms">도안 파일은 올릴 수 없어요. 만든 분에게서 각자 받아주세요.</p><p class="pl">${r?'지금부터 얼마나 더 떠요?':'얼마 동안 떠요?'}</p><div class="pick seg">${[...(r?[[0,'그대로']]:[]),[14,'2주'],[28,'4주'],[56,'8주']].map(([d,t])=>`<button type="button" data-a="hmD" data-v="${d}" aria-pressed="${d==(r?0:28)}">${t}</button>`).join('')}</div><input type="hidden" name="d" value="${r?0:28}"><button class="btn main wd" style="margin-top:20px">${r?'저장':'방 열기'}</button></form>`)
}
async function hamR(id,keep){
 if(!S.town)return hmNeed();
 if(!keep)sheet('<h2>함께 뜨기</h2><p class="muted">불러오고 있어요</p>');
 let r;
 try{await hmSync(id);r=await api('kal?id='+id)}catch(e){if(e.message=='none'&&S.hm){delete S.hm[id];save()}close();return hmNo(e)}
 if(!$('#sheet').open)return;
 HR=r;
 if(!r.inn)return hamLook(r);
 const st=keep?$('#sheet').scrollTop:0;
 const L=r.l.slice().sort((a,b)=>b.me-a.me||hmPct(b)-hmPct(a)||b.r-a.r),
 me=L[0],
 mp=P(S.hm?.[id]),
 un=new Set(L.map(m=>m.un)),
 sum=L.reduce((s,m)=>s+m.r,0),
 nw=(me.new||[]).filter(c=>c.t>(HMS[id]??(+localStorage.getItem('tteu-hs'+id)||0)));
 smk('hr',()=>hamR(id)),sheet(`<h2>${esc(r.n)}</h2><div class="hms0"><span>${hmLeft(r)}</span><span>${r.cnt}명</span>${un.size==1&&sum?`<span>다 합쳐 ${sum}${unT(L[0].un)}</span>`:''}</div><div class="peek hmk"><div><svg class="lawn" viewBox="-60 -60 480 74" preserveAspectRatio="none"><path d="M-60 14V-34Q0-58 70-40T220-42T350-38T420-34V14Z" fill="#C9DFA6"/><path d="M-60 14V-8Q40-26 130-12T300-14T420-10V14Z" fill="#B7D08F"/></svg>${L.slice(0,6).map(hmFace).join('')}</div></div>
 ${nw.length?`<div class="hmn">${[...new Set(nw.map(c=>c.n))].slice(0,3).map(esc).join(', ')} 님이 응원했어요 <b>${CHR[nw[0].k][1]} ${CHR[nw[0].k][0]}</b></div>`:''}
 ${r.p||r.u?`<div class="grp"><${r.u?`button data-a="hmU"`:'div'} class="gr hmpt"><span><b>${esc(r.p||'도안')}</b><small>${r.u?lkName(r.u)+'에서 보기':'같이 뜨는 도안'}</small></span>${r.u?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>':''}</${r.u?'button':'div'}></div>`:''}
 <div class="hmm">${L.map(m=>`<div class="hmr${m.me?' me':''}" style="--p:${Math.max(m.r?5:0,hmPct(m))}%">${hmFace(m)}<div class="hmx"><b>${esc(m.n)}${m.me?' <i>나</i>':''}</b><small>${m.d?'다 떴어요!':m.r?`${m.r}${unT(m.un)}${m.g?` / ${m.g}${unT(m.un)}`:''}`:'이제 시작해요'}${m.r&&!m.d?`, ${hmWhen(m.t)}`:''}</small><span class="hmb"><i><canvas width="2" height="2" data-c="${m.y}"></canvas></i></span></div>${m.me?'':`<button class="hmh" data-a="hmC" data-id="${m.id}" ${m.did?'disabled':''} aria-label="${esc(m.n)} 응원하기">${m.did?'응원함':'응원'}</button>`}${m.c3.some(Boolean)?`<div class="hmg">${m.c3.map((n,k)=>n?`<span>${CHR[k][1]} ${CHR[k][0]} ${n}</span>`:'').join('')}</div>`:''}${m.ph?`<button class="hmp" data-a="hmV" data-id="${m.id}" aria-label="${esc(m.n)} 사진 크게 보기"><img data-h="${m.id}" alt=""></button>`:''}${m.me?`<div class="hma"><button class="btn" data-a="hmF">${m.ph?'사진 바꾸기':'오늘 사진 올리기'}</button><button class="btn" data-a="hmW">${mp?'작품 바꾸기':'내 작품 고르기'}</button></div>${mp?'':'<p class="muted hms">뜨는 작품을 골라두면 단수가 저절로 여기 보여요.</p>'}`:''}</div>`).join('')}</div>
 <button class="btn main wd" data-a="hmI">친구 부르기</button><div class="row">${r.own?'<button class="btn" data-a="hmE">방 고치기</button>':''}<button class="btn bad" data-a="hmO">나가기</button></div>${r.own&&r.cnt>1?'<button type="button" class="lkp" data-a="hmK">사람 내보내기</button>':''}`);
 if(st)$('#sheet').scrollTop=st;
 document.querySelectorAll('#sheet .hmb canvas').forEach(c=>{const x=c.getContext('2d');x.fillStyle=hex(c.dataset.c);x.fillRect(0,0,2,2)});
 if(me.new?.length){HMS[id]=HMS[id]??(+localStorage.getItem('tteu-hs'+id)||0);try{localStorage.setItem('tteu-hs'+id,me.new[0].t)}catch(e){}}
 for(const i of document.querySelectorAll('#sheet img[data-h]')){const m=L.find(m=>m.id==i.dataset.h),u=await hmPic(id,m);if(u)i.src=u;else i.parentNode.remove()}
}
async function hmPic(id,m){
 const k=id+m.id+m.ph;
 if(!HMP.has(k))try{
  const r=await fetch(API+`kal?id=${id}&ph=${m.id}`,{headers:{'x-yarn':S.fk}});
  if(!r.ok)return'';
  HMP.set(k,URL.createObjectURL(await r.blob()))
 }catch(e){return''}return HMP.get(k)
}
function hamLook(r){
 HR=r;
 const p=cur()?.status!='done'?cur():null;
 sheet(`<h2>${esc(r.n)}</h2><div class="hms0"><span>${hmLeft(r)}</span><span>${r.cnt}명</span></div><p>${esc(r.by)} 님이 연 함뜨예요. ${r.p?`<b>${esc(r.p)}</b>, 같이 떠요.`:'각자 집에서 같이 떠요.'}</p>${r.e<Date.now()?'<p class="muted">이미 끝난 함뜨예요.</p>':r.cnt>=r.max?'<p class="muted">방이 가득 찼어요.</p>':`<form data-hf="join" data-id="${r.id}">${hmPicks(p?.id||'',1)}<p class="muted hms">방 사람들에게 내 이름, 꼬물이, 뜬 단수, 올린 사진이 보여요.</p><button class="btn main wd">같이 뜨기</button></form>`}`)
}
// 뜬 만큼 방에 알린다. 바뀐 것만, 천천히
async function hmSync(only){
 if(!S.town||!S.hm)return;
 for(const[id,pid]of Object.entries(S.hm)){
  if(only&&id!=only)continue;
  const p=P(pid);
  if(!p)continue;
  const o=hmPut(p),j=JSON.stringify(o);
  if(HMS['j'+id]==j)continue;
  try{await api('kal',{op:'put',id,...o});HMS['j'+id]=j}catch(e){if(e.message=='none'){delete S.hm[id];save()}else if(!only)return}
 }
}
setInterval(()=>{if(!document.hidden)hmSync()},20000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)hmSync()});
// 초대 링크: 집이 없으면 집을 지은 다음 이어서 들어간다
const HPK='tteu-hp';
function hmHash(){
 const m=/^#h=([a-z0-9]{10})$/.exec(location.hash);
 if(!m)return;
 history.replaceState(history.state,'',location.pathname+location.search);
 try{localStorage.setItem(HPK,m[1])}catch(e){}hmGo()
}
function hmGo(){
 clearTimeout(hmT);
 let id='';
 try{id=localStorage.getItem(HPK)}catch(e){}if(!id)return;
 const busy=$('#sheet').open||document.querySelector('#splash')||needOnb();
 if(!S.town){if(!busy&&!hmGo.said){hmGo.said=1;hmNeed()}return void(hmT=setTimeout(hmGo,900))}
 if(busy&&!hmGo.said)return void(hmT=setTimeout(hmGo,900));
 if(busy)return void(hmT=setTimeout(hmGo,600));
 localStorage.removeItem(HPK);
 hamR(id)
}
Object.assign(A,{
 hamS,
 hamN:()=>hamN(),
 hamR:id=>hamR(id),
 hamJ(){joinSheet()},
 hmP(_,e,el){
  el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b==el));
  const f=el.closest('form');
  if(f?.dataset.hf=='new'){const p=P(el.dataset.v);if(p)f.n.value=(p.name+' 같이 떠요').slice(0,16)}
  hap('tick');
  if(f?.dataset.hf=='w')f.requestSubmit()
 },
 hmD(_,e,el){
  el.closest('form').d.value=el.dataset.v;
  el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b==el));
  hap('tick')
 },
 hmU(){const u=lkUrl(HR?.u);if(u)window.open(u,'_blank','noopener,noreferrer')},
 hmC(to,e,el){
  const r=el.closest('.hmr');
  if(r.querySelector('.hmq'))return r.querySelector('.hmq').remove();
  document.querySelectorAll('.hmq').forEach(q=>q.remove());
  const d=document.createElement('div');
  d.className='hmq';
  d.innerHTML=CHR.map(([t,c],k)=>`<button class="btn" data-a="hmQ" data-id="${to}" data-k="${k}">${c} ${t}</button>`).join('');
  el.after(d)
 },
 async hmQ(to,e,el){
  el.disabled=true;
  try{await api('kal',{op:'cheer',id:HR.id,to,k:+el.dataset.k});hap('ok');toast('응원을 보냈어요');await hamR(HR.id,1)}catch(e){hmNo(e);el.disabled=false}
 },
 hmF(){
  sheet(`<h2>오늘 사진 올리기</h2><p>뜨고 있는 모습을 방 사람들에게 보여줘요. 새로 올리면 전 사진은 지워져요.</p><div class="hmw"><b>도안은 안 보이게 찍어주세요</b><small>도안은 만든 분의 것이라, 글이나 기호표가 찍히면 안 돼요.</small></div><div class="row"><button class="btn main" data-a="hmG" data-id="1">사진 찍기</button><button class="btn" data-a="hmG">앨범에서</button></div>${HR.l.find(m=>m.me)?.ph?'<button class="btn bad wd" style="margin-top:10px" data-a="hmGx">올린 사진 지우기</button>':''}`)
 },
 async hmG(cam){
  const[f]=await ask('image/*',false,!!cam);
  if(!f)return;
  toast('올리고 있어요');
  try{
   let b;
   for(const m of[1100,900,700,500]){b=(await shrink(f,m)).b;if(b.size<=155000)break}
   await api('kalph?id='+HR.id,b,1,30000);
   hap('ok');
   toast('사진을 올렸어요');
   hamR(HR.id)
  }catch(e){e.name=='EncodingError'?toast('이 사진은 열지 못했어요'):hmNo(e)}
 },
 async hmGx(){try{await api('kalph?id='+HR.id,new Blob([]),1);hamR(HR.id)}catch(e){hmNo(e)}},
 async hmV(i){
  const m=HR.l.find(m=>m.id==i),u=await hmPic(HR.id,m);
  if(!u)return;
  sheet(`<h2>${esc(m.n)}</h2><img class="hmbig" src="${u}" alt="${esc(m.n)} 뜨는 사진"><button class="btn wd" data-a="hamR" data-id="${HR.id}">방으로 돌아가기</button>`)
 },
 hmW(){
  const id=HR.id;
  if(!S.projects.some(p=>p.status!='done'))return toast('먼저 작품을 하나 만들어 주세요');
  sheet(`<h2>내 작품 고르기</h2><p>고른 작품의 단수가 이 방에 보여요.</p><form data-hf="w" data-id="${id}">${hmPicks(S.hm?.[id]||'')}</form>`)
 },
 async hmI(){
  const u=location.origin+location.pathname+'#h='+HR.id,t=`"${HR.n}" 같이 떠요`;
  if(navigator.share)try{await navigator.share({title:'뜨숲 함뜨',text:t,url:u});return}catch(e){if(e.name=='AbortError')return}
  dCopy(u)
 },
 hmE(){hamN(HR)},
 hmO(){confirmSheet('이 방에서 나갈까요?','방에 올린 내 단수와 사진이 지워져요. 내 작품 기록은 그대로 있어요.','hmO2',HR.id,'나가기')},
 async hmO2(id){try{await api('kal',{op:'leave',id});if(S.hm)delete S.hm[id];save();HL=null;hmB=0;toast('방에서 나왔어요');hamS()}catch(e){hmNo(e)}},
 hmK(){
  sheet(`<h2>사람 내보내기</h2><p>내보낸 사람은 이 방에 다시 들어올 수 없어요.</p><div class="grp">${HR.l.filter(m=>!m.me).map(m=>`<div class="gr bnr">${hmFace(m)}<span><b>${esc(m.n)}</b></span><button class="btn bad" data-a="hmK2" data-id="${m.id}">내보내기</button></div>`).join('')}</div>`)
 },
 async hmK2(to,e,el){if(!twice(el,'한 번 더 누르면 내보내요'))return;try{await api('kal',{op:'kick',id:HR.id,to});hamR(HR.id)}catch(e){hmNo(e)}}
});
document.addEventListener('submit',async e=>{
 const f=e.target,k=f.dataset?.hf;
 if(!k)return;
 e.preventDefault();
 const d=Object.fromEntries(new FormData(f)),b=$('button.main',f),id=f.dataset.id,pid=hmPick();
 if(k=='w'){(S.hm||={})[id]=pid;delete HMS['j'+id];save();return hamR(id)}
 if(d.u&&!/^https:/.test(lkUrl(d.u)))return toast('링크를 다시 봐주세요. https로 시작하는 주소만 돼요');
 if(b)b.disabled=true;
 try{
  let r;
  const e=+d.d?Date.now()+d.d*864e5:HR?.e;
  if(k=='new')r=await api('kal',{op:'new',n:d.n.trim(),p:d.p.trim(),u:lkUrl(d.u),k:kindOf(P(pid)||{kind:'etc'}),e,...hmPut(P(pid))});
  if(k=='edit')r=await api('kal',{op:'edit',id,n:d.n.trim(),p:d.p.trim(),u:lkUrl(d.u),e});
  if(k=='join')r=await api('kal',{op:'join',id,...hmPut(P(pid))});
  if(k!='edit'&&pid)(S.hm||={})[r.id]=pid;
  save();
  HL=null;
  hmB=0;
  hap('ok');
  await hamR(r.id);
  if(k=='new')toast('방을 열었어요. 이제 친구를 불러보세요');
  if(k=='join')toast('같이 뜨게 됐어요!')
 }catch(e){if(b)b.disabled=false;hmNo(e)}
});
addEventListener('hashchange',hmHash);
