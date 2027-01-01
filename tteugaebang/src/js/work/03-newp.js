/* ---------- 새 작품·작품 고치기: 한 줄에 하나씩. 누른 줄만 그 자리에서 펼쳐진다 ---------- */
// 바늘 줄에 먼저 보이는 굵기. 나머지는 전체 목록(NDS)이나 직접 적기로
const NPC={'대바늘':[3,3.5,4,4.5,5,6,8],'코바늘':[2,2.5,3,3.5,4,5,6]};
const npMm=v=>+(/([\d.]+)\s*mm/.exec(v||'')||[])[1]||0;
// 칸에 없는 값은 안 보이는 단추가 들고 있는다. 그래서 pv('needle'), pv('rep')는 예전 그대로 읽힌다
const npOwnBtn=v=>`<button type="button" hidden data-a="pk" data-v="${esc(v||'')}" aria-pressed="${!!v}"></button></div>`;
const npTail=(h,v)=>h.replace(/<\/div>$/,()=>npOwnBtn(v));
const npNeed=(t,v)=>{
 const L=NPC[t],m=npMm(v),own=v&&!L.includes(m)?v:'';
 return npTail(pick('needle',v,[['','모름'],...L.map(n=>[m==n?v:`${t} ${n}mm`,n])]),own)+`<div class="npo"><label><input data-np="mm" aria-label="굵기 (mm)" inputmode="decimal" maxlength="5" autocomplete="off" enterkeyhint="done" placeholder="직접 적기" data-ex="2.25" value="${own&&m||''}"><b>mm</b></label><select data-np="all" aria-label="전체 굵기"><option value="">전체 굵기</option>${NDS.map(n=>`<option value="${n}">${n}mm</option>`).join('')}</select></div>`
};
const npRep=r=>{
 const L=[0,2,4,6,8,10,12,16],own=r&&!L.includes(r)?r:'';
 return npTail(pick('rep',r,L.map(n=>[n,n?n+'단':'없음'])),own)+`<div class="npo"><label><input data-np="rep" aria-label="무늬 반복" inputmode="numeric" maxlength="3" autocomplete="off" enterkeyhint="done" placeholder="직접 적기" data-ex="14" value="${own}"><b>단</b></label></div>`
};
const npBag=p=>{
 const L=S.ndl||[];
 if(!L.length)return'';
 const on=L.some(n=>n.id==p.nd)?p.nd:'';
 return`<p class="npt">내 바늘통에서</p>${pick('nd',on,[...L.map(n=>{const u=ndUse(n);return[n.id,`<i class="ndd" style="background:${ndCo(n)}"></i>${NDK[n.t]||NDK.k} ${esc(n.mm)}mm${u&&u.id!=p.id?' <small>쓰는 중</small>':''}`]}),['','안 고름']]).replace('class="pick','class="pick one')}<p class="npt">굵기만 고르기</p>`
};
// 줄 두 가지: 펼치는 줄(npRow)과, 줄 안에 바로 적는 줄(npIn). x는 '더 적기' 아래에 둘지
const npRow=(k,t,h,x)=>`<details class="npr${x?' npx':''}" data-k="${k}"><summary><span>${t}</span><b class="npv"></b></summary><div class="npb">${h}</div></details>`;
const npIn=(k,t,h,x)=>`<label class="npr npi${x?' npx':''}" data-k="${k}"><span>${t}</span>${h}</label>`;
function npEdit(id){
 const p=P(id)||{},nw=!id,k=id?kindOf(p):'scarf',nt=/코바늘|crochet|かぎ針/i.test(p.needle||'')?'코바늘':'대바늘',col=hex(p.shot||p.color||YCOL[0]);
 dft=[];
 nameAuto=nw;
 mixSel=[col,...(id?mixOf(p):[])].map(c=>c.toUpperCase());
 const cl=[...new Set([...mixSel,...YCOL])],
 kinds=pick('kind',k,Object.keys(WORKS).map((q,i)=>[q,workSvg(q,YP[i%6])+WORKS[q][0],'wkb'])),
 hGoal=`${pick('unit',p.unit||'row',[['row','단수로'],['cm','길이로']])}${id&&p.rows?`<div class="unw" id="unw" hidden data-u="${p.unit||'row'}" data-r="${p.rows}" data-g="${+p.gr||0}"><label class="f"><span></span><input name="nrow" type="number" inputmode="decimal" step="any" min="0" max="99999"></label></div>`:''}<div id="gp">${goalPick(k,p.goal,p.unit)}</div>${step('goal',p.goal,10)}`,
 hNeed=`${npBag(p)}${pick('ntype',nt,[['대바늘','대바늘'],['코바늘','코바늘']])}<div id="np">${npNeed(nt,p.needle||'')}</div>`,
 hCol=`<p class="npt">세 가지까지 섞을 수 있어요</p>${S.yarns.length?pick('yarn',p.yarn||'',[['','아래 색으로'],...S.yarns.filter(y=>here(y)||y.id==p.yarn).map(y=>[y.id,`<svg class="yb0" viewBox="-15 -15 30 30">${ball(hex(y.color),13,[],{s:1})}</svg>${esc(y.name)}`])]):''}<div class="cols">${pick('col','',cl.map(c=>[c,'실 색 '+c,'sw']))}${colBtn(col,1)}</div><p class="npt">어울리는 색. 누르면 섞여요</p><div id="rc"></div><p class="npt">실 느낌</p>${pick('fz',p.fz?1:0,[[0,'매끈해요'],[1,'복슬복슬해요']])}<button type="button" class="btn wd npk">다 골랐어요</button>`,
 hPat=`<button type="button" class="btn pat" data-a="pickPat">사진이나 PDF 넣기</button><p class="muted" id="rd">PDF를 넣으면 종류, 길이, 바늘을 읽어서 채워볼게요. 나중에 넣어도 돼요.</p>`,
 hGa=`<p class="npt">가로세로 10cm 안에 들어가는 코와 단이에요. 몰라도 돼요.</p><div class="npg"><label><input name="gs" type="number" inputmode="decimal" step="any" min="0" max="999" value="${p.gs||''}" placeholder="22" aria-label="게이지 코 수" enterkeyhint="done"><b>코</b></label><label><input name="gr" type="number" inputmode="decimal" step="any" min="0" max="999" value="${p.gr||''}" placeholder="30" aria-label="게이지 단 수" enterkeyhint="done"><b>단</b></label></div>`,
 no='안 적음';
 sheet(`<h2>${id?'작품 고치기':'뭐 뜰까요?'}</h2><form data-f="p" data-id="${id||''}" data-ym="${p.ymix?1:''}" class="npf${nw?' npn':''}">${nw?kinds:''}
 <div class="grp npl npc">${nw?'':npRow('kind','종류',kinds)}${npIn('name','이름',`<input name="name" maxlength="40" value="${esc(id?p.name:'')}" placeholder="${esc(id?p.name:autoName(k))}" enterkeyhint="done" autocomplete="off">`)}${npRow('goal','목표',hGoal)}${npRow('needle','바늘',hNeed)}${npIn('co','전체 코 수',`<input name="co" type="number" inputmode="numeric" min="0" max="99999" value="${p.co||''}" placeholder="${no}" data-ex="180" enterkeyhint="done"><b>코</b>`)}
 ${npRow('col','실 색',hCol,nw)}${nw?npRow('pat','도안',hPat,1):''}${npRow('rep','무늬 반복',npRep(p.rep||0),1)}${npIn('size','사이즈',`<input name="size" maxlength="30" value="${esc(p.size||'')}" placeholder="${no}" data-ex="M, 가슴둘레 96cm" enterkeyhint="done" autocomplete="off">`,1)}${npRow('ga','게이지',hGa,1)}${npIn('due','마감일',`<b class="npv"></b><input name="due" type="date" min="2020-01-01" max="2099-12-31" value="${esc(p.due||'')}">`,1)}${npIn('who','누구에게',`<input name="who" maxlength="20" value="${esc(p.who||'')}" placeholder="${no}" data-ex="동생" enterkeyhint="done" autocomplete="off">`,1)}${npRow('note','메모',`<textarea name="note" maxlength="3000" placeholder="M 사이즈, 괄호 안 두 번째 숫자" aria-label="메모">${esc(p.note)}</textarea>`,1)}
 <button type="button" class="npm"><b>더 적기</b><small></small></button></div>
 <div class="pgo"><button class="btn main" style="width:100%">${id?'저장':'뜨러 가기'}</button></div></form>`);
 const f=$('#sheet .npf');
 f.npC=mixSel.join();
 // 고르기, 도안 읽기, 색 섞기 어디서 바뀌어도 줄의 값이 따라온다
 const ob=new MutationObserver(()=>npSync(f));
 ob.observe(f,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 for(const q of f.querySelectorAll('#np,#rd'))ob.observe(q,{childList:true});
 pgoFit();
 mixShow();
 npSync(f)
}
function npSync(f){
 if(!f.isConnected)return;
 const g=n=>f.elements.namedItem(n),u=pv('unit')=='cm'?'cm':'단',y=Y(pv('yarn')),gs=+g('gs').value||0,gr=+g('gr').value||0,nt=g('note').value.trim(),G=+g('goal').value||0,r=+pv('rep')||0,n=pv('needle'),due=g('due').value,
 put=(k,v,t)=>{
  const e=f.querySelector(`.npr[data-k="${k}"]`);
  if(!e)return;
  const b=e.querySelector('.npv');
  if(b&&b.innerHTML!=t)b.innerHTML=t;
  b?.classList.toggle('on',!!v);
  if(v)e.classList.remove('npx')
 };
 put('kind',1,WORKS[pv('kind')]?.[0]||'');
 put('goal',G,G?G+u:'안 정함');
 put('needle',n,n?esc(n):'모름');
 put('rep',r,r?r+'단':'없음');
 put('col',f.dataset.id||f.npC!=mixSel.join()||y||pv('fz')=='1',`${mixSel.map(c=>`<i style="background:${c}"></i>`).join('')}${y?`<span>${esc(y.name)}</span>`:''}`);
 put('pat',dft.length,dft.length?dft.length+'개':'안 넣음');
 put('ga',gs||gr,[gs&&gs+'코',gr&&gr+'단'].filter(Boolean).join(' ')||'안 적음');
 put('due',due,due?dayTxt(due):'안 적음');
 put('note',nt,esc(nt.split('\n')[0].slice(0,60))||'안 적음');
 for(const k of['size','who'])put(k,g(k).value.trim());
 const L=[...f.querySelectorAll('.npc .npx>span,.npc .npx>summary>span')].map(e=>e.textContent),m=f.querySelector('.npm');
 if(!L.length)f.querySelector('.npl').classList.remove('npc');
 m.querySelector('small').textContent=L.slice(0,3).join(', ')
}
// 한 줄 펴기: 다른 줄은 접고, 누른 줄은 손가락 밑에 그대로 둔 채 아래가 보이게 올린다
function npOpen(d,on){
 const s=d.closest('dialog'),y=d.getBoundingClientRect().top;
 if(on)d.closest('.npl').querySelectorAll('details[open]').forEach(e=>{if(e!=d)e.open=false});
 d.open=on;
 s.scrollTop+=d.getBoundingClientRect().top-y;
 if(on){paint(d);for(const r of d.querySelectorAll('.pick.one')){const b=r.querySelector('[aria-pressed=true]');if(b?.dataset.v)r.scrollLeft=b.offsetLeft-r.offsetLeft-16}pmoIn(d)}
 else{const t=d.getBoundingClientRect().top-s.getBoundingClientRect().top;if(t<10)s.scrollTop+=t-60}
}
// 골랐으면 잠깐 보여 주고 접는다. 단위를 바꿔 지금까지 뜬 만큼을 묻고 있을 때는 안 접는다
const npShut=d=>{if(d)setTimeout(()=>{if(d.isConnected&&d.open)npOpen(d,false)},140)};
// onPick 맨 앞에서 부른다
function npPick(n,v,el){
 const d=el.closest('.npb')?.parentNode;
 queueMicrotask(()=>{
  if(n=='ntype'||n=='needle')npFit();
  if(d&&(n=='kind'||n=='needle'||n=='rep'||n=='nd'&&v||n=='goal'&&!(d.querySelector('#unw')?.hidden===false)))npShut(d)
 })
}
// 굵기를 바꿨으면 내 바늘통에서 고른 것을 푼다
const npFit=()=>{const q=(S.ndl||[]).find(x=>x.id==pv('nd'));if(q&&!ndFit(q,pv('needle')))$('#sheet [data-n="nd"]').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',!b.dataset.v))};
// 직접 적은 값 넣기. 칸에 있는 값이면 그 칸이 눌리고, 없으면 숨은 단추가 든다
function npSet(n,v){
 const B=[...$(`#sheet .npf [data-n="${n}"]`).children],h=B.find(b=>b.hidden),o=B.find(b=>!b.hidden&&b.dataset.v==v);
 h.dataset.v=o?'':v;
 B.forEach(b=>b.setAttribute('aria-pressed',b==(o||h)));
 if(n=='needle')npFit()
}
const npNum=e=>{const v=parseFloat(e.value.replace(',','.')),mm=e.dataset.np!='rep',n=mm?Math.round(v*100)/100:Math.floor(v);return mm?n>=.3&&n<=30?n:0:n>0?n:0};
document.addEventListener('input',e=>{
 const t=e.target,f=t.closest?.('.npf');
 if(!f)return;
 const k=t.dataset.np;
 if(k=='mm'){const n=npNum(t);npSet('needle',n?`${pv('ntype')} ${n}mm`:'')}
 if(k=='rep')npSet('rep',String(npNum(t)));
 if(k=='all'&&t.value){const d=t.closest('details'),nt=pv('ntype');$('#np').innerHTML=npNeed(nt,`${nt} ${t.value}mm`);npFit();npShut(d)}
 npSync(f)
});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset?.np=='mm'&&t.value.trim()&&!npNum(t))toast('굵기를 숫자로 적어 주세요. 예: 2.25')});
document.addEventListener('click',e=>{
 const t=e.target,f=t.closest?.('.npf');
 if(!f)return;
 const s=t.closest('summary'),d=t.closest('details.npr');
 if(s&&d){e.preventDefault();npOpen(d,!d.open)}
 else if(t.closest('.npk'))npOpen(d,false);
 else if(t.closest('.npm')){
  const a=f.querySelector('.npx');
  f.querySelector('.npl').classList.remove('npc');
  a?.querySelector('summary')?.focus({preventScroll:true});
  if(a){const q=f.closest('dialog');q.scrollBy({top:Math.min(a.getBoundingClientRect().top-q.getBoundingClientRect().top-60,q.scrollHeight),behavior:calm.matches?'auto':'smooth'})}
 }
 else if(t.name=='due')try{t.showPicker()}catch(e){}
});
// 엔터(자판의 완료)는 적기만 끝낸다. 적다가 작품이 만들어져 버리지 않게
document.addEventListener('keydown',e=>{
 const t=e.target;
 if(e.key!='Enter'||!t.matches?.('.npf input:not([type=date])'))return;
 e.preventDefault();
 t.blur();
 npShut(t.closest('details'))
});
// 빈 줄은 '안 적음', 누르면 보기('180')로 바뀐다
for(const q of['focusin','focusout'])document.addEventListener(q,e=>{const t=e.target;if(t.dataset?.ex){const a=t.placeholder;t.placeholder=t.dataset.ex;t.dataset.ex=a}});
// 자판이 화면을 덮는 폰(아이폰): 그만큼 아래를 늘리고, 적는 칸을 단추 위로 올린다
const npKb=()=>{
 const f=$('#sheet .npf'),v=window.visualViewport;
 if(!f||!v)return;
 const k=Math.max(0,innerHeight-v.height-v.offsetTop),e=document.activeElement;
 f.style.paddingBottom=k>80?Math.round(k)+'px':'';
 if(k>80&&f.contains(e)&&e.matches('input,textarea'))requestAnimationFrame(()=>{const d=e.getBoundingClientRect().bottom+12-f.querySelector('.pgo').getBoundingClientRect().top;if(d>0)$('#sheet').scrollTop+=d})
};
if(window.visualViewport)visualViewport.addEventListener('resize',()=>typeof $=='function'&&npKb());
// 접힌 줄에 틀린 값이 있으면 앱이 그 줄을 편다. 그때도 하나만 펴 둔다
document.addEventListener('invalid',e=>{const d=e.target.closest?.('details.npr');if(d)d.closest('.npl').querySelectorAll('details[open]').forEach(q=>{if(q!=d)q.open=false})},true);
