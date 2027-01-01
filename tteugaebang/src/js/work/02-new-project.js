/* ---------- 새 작품: 쓰지 않고 고르기 ---------- */
const YCOL=['#C24D6B','#E59AA0','#F0B48C','#F0C878','#A9C09A','#5F8A6B','#8FB3CC','#4F6E9A','#C79BC4','#FFF3DF','#A97850','#4B3B44'];
let dft=[],nameAuto=true,mixSel=[];
const autoName=k=>{const b=k=='etc'?'내 작품':WORKS[k][0];let n=b,i=2;while(S.projects.some(p=>p.name==n))n=b+' '+i++;return n};
const goalPick=(k,g,u)=>pick('goal',g||0,[[0,'안 정함'],...(u=='cm'?CMG[k]||[20,40,60]:WORKS[k][1]).map(n=>[n,n+(u=='cm'?'cm':'단')])]);
const needPick=(t,v)=>npNeed(t,v);
// cm 자리에는 20.7처럼 소수도 적을 수 있다
const step=(n,v,d,cm)=>`<div class="stp"><button type="button" data-a="stp" data-id="${n}" data-d="-${d}" aria-label="${d} 빼기">−</button><input name="${n}" type="number" inputmode="${cm?'decimal':'numeric'}"${cm?' step="any"':''} min="0" max="99999" value="${v||''}" placeholder="0" aria-label="단수"><button type="button" data-a="stp" data-id="${n}" data-d="${d}" aria-label="${d} 더하기">+</button></div>`;
const editP=id=>npEdit(id);
const mixShow=()=>{
 const c=$('#sheet [data-n="col"]');
 if(!c)return;
 for(const v of mixSel)if(![...c.children].some(b=>b.dataset.v.toUpperCase()==v))c.insertAdjacentHTML('beforeend',pick('',null,[[v,'실 색 '+v,'sw']]).replace(/^<div[^>]*>|<\/div>$/g,''));
 paint(c);
 document.querySelectorAll('#sheet [data-n="col"] button').forEach(b=>{const i=mixSel.indexOf(b.dataset.v.toUpperCase());b.setAttribute('aria-pressed',i>=0);b.dataset.o=i<0?'':i+1});
 palShow()
};
function onPick(n,v,el){
 if(el.closest('.npf'))npPick(n,v,el);
 if(n=='nd'&&v){
  const q=(S.ndl||[]).find(x=>x.id==v),nt=q&&q.t=='c'?'코바늘':'대바늘';
  if(q){
   document.querySelectorAll('#sheet [data-n="ntype"] button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==nt));
   $('#np').innerHTML=needPick(nt,`${nt} ${q.mm}mm`)
  }
  return
 }
 if(n=='plb'){plB=v;return palUI()}const f=el.closest('form');
 if(!f)return;
 if(n=='kind'){if(!f.dataset.id)f.elements.namedItem('name').placeholder=autoName(v)}
 if(n=='unit')unAsk(f);
 if(n=='kind'||n=='unit')$('#gp').innerHTML=goalPick(pv('kind'),+f.goal.value||0,pv('unit'));
 if(n=='yarn'){f.dataset.ym='';palShow()}if(n=='goal')f.goal.value=+v||'';
 if(n=='ntype'){const m=npMm(pv('needle'));$('#np').innerHTML=needPick(v,m?`${v} ${m}mm`:'')}
 if(n=='col'){
  v=v.toUpperCase();
  const i=mixSel.indexOf(v);
  if(i>=0){if(mixSel.length>1)mixSel.splice(i,1)}else{if(mixSel.length>2)mixSel.pop();mixSel.push(v)}
  mixShow();
  f.color.value=mixSel[0].toLowerCase();
  $('[data-n="yarn"] [data-v=""]',f)?.click()
 }
}
document.addEventListener('input',e=>{
 const f=e.target.closest('form[data-f=p],form[data-f=yc]');
 if(!f)return;
 if(e.target.name=='name')nameAuto=false;
 if(e.target.name=='goal')syncGoal(f);
 if(e.target.name=='color'){mixSel=[e.target.value.toUpperCase()];mixShow();$('[data-n="yarn"] [data-v=""]',f)?.click()}
});
// 접힌 곳은 열 때 손그림 결을 입힌다(닫혀 있는 동안에는 크기가 0 이라 못 입힌다)
document.addEventListener('toggle',e=>{const d=e.target;if(d.open&&d.matches?.('form[data-f=p]>details')){paint(d);if(Date.now()-(d.pk||0)<900)pmoIn(d)}},true);
// 손으로 펼친 것만 올린다(다른 창에 다녀와 저절로 다시 펼쳐질 때는 보던 자리 그대로)
document.addEventListener('click',e=>{const s=e.target.closest?.('form[data-f=p]>details>summary');if(s)s.parentNode.pk=Date.now()},true);
const pmoIn=d=>{
 const s=d.closest('dialog'),p=s?.querySelector('.pgo');
 if(!p)return;
 const r=d.getBoundingClientRect(),v=r.bottom-p.getBoundingClientRect().top+18,t=r.top-s.getBoundingClientRect().top-10;
 if(v>0)s.scrollBy({top:Math.min(v,t),behavior:'smooth'})
};
// 자판이 올라오면 맨 아래 단추를 자판 바로 위로 올린다(자판은 보이는 화면만 줄이고 창 크기는 그대로 두기 때문)
const pgoFit=()=>{
 if(typeof $=='undefined')return;
 const e=$('#sheet .pgo'),v=window.visualViewport;
 if(!e)return;
 const k=v?Math.max(0,innerHeight-v.height-v.offsetTop):0;
 e.style.bottom=k>80?Math.round(k)+'px':''
};
if(window.visualViewport)for(const q of['resize','scroll'])visualViewport.addEventListener(q,pgoFit);
// 단위를 바꾸면 지금까지 뜬 만큼을 새 단위로 어림해 두고, 재서 고치게 한다. 게이지를 적어 두었으면 그걸로, 없으면 1cm에 3단으로 어림한다
const unAsk=f=>{
 const e=$('#unw');
 if(!e)return;
 const u=pv('unit')||'row',w=f.dataset.un||e.dataset.u,r=+e.dataset.r,k=(+e.dataset.g||30)/10,ch=u!=e.dataset.u;
 if(u!=w&&+f.goal.value)f.goal.value=Math.round(u=='cm'?+f.goal.value/k:+f.goal.value*k);
 f.dataset.un=u;
 e.hidden=!ch;
 f.nrow.value=ch?u=='cm'?Math.round(r/k*10)/10:Math.round(r*k):'';
 e.querySelector('span').textContent=u=='cm'?`지금까지 ${r}단 떴어요. 재 보면 몇 cm예요?`:`지금까지 ${r}cm 떴어요. 세어 보면 몇 단이에요?`
};
const syncGoal=f=>f.querySelectorAll('[data-n="goal"] button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v==(+f.goal.value||0)));
// 뜨는 중에 실 색만 얼른 바꾸기
function ycSheet(){
 const p=cur();
 if(!p)return;
 mixSel=rawCols(p).map(c=>c.toUpperCase());
 const col=mixSel[0].toLowerCase(),
 ys=S.yarns.filter(y=>here(y)||y.id==p.yarn),
 yn=p.shot||!Y(p.yarn)?'':p.yarn,
 cl=[...new Set([...mixSel,...YCOL])];
 sheet(`<h2>실 색 바꾸기</h2><form data-f="yc" data-id="${p.id}" data-y0="${p.yarn||''}" data-ym="${p.ymix?1:''}">${ys.length?`<p class="pl">내 실</p>${pick('yarn',yn,[['','아래 색으로'],...ys.map(y=>[y.id,`<svg class="yb0" viewBox="-15 -15 30 30">${ball(hex(y.color),13,[],{s:1})}</svg>${esc(y.name)}`])])}`:''}<p class="pl">색 <small>세 가지까지 섞을 수 있어요</small></p><div class="cols">${pick('col','',cl.map(c=>[c,'실 색 '+c,'sw']))}${colBtn(col,1)}</div><p class="pl">어울리는 색 <small>누르면 섞여요</small></p><div id="rc"></div><button class="btn main stk" style="width:100%">이 색으로 뜨기</button></form>`);
 mixShow()
}
