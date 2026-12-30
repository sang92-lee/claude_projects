/* ---------- 몇 단마다 되풀이하는 메모 ---------- */
function rmSheet(id){
 const p=P(id);
 if(!p)return;
 const u=U(p),
 f=(n,t,v,ph)=>`<label class="f">${t}<input name="${n}" type="number" inputmode="numeric" min="0" max="99999" value="${v}" placeholder="${ph}"></label>`;
 sheet(`<h2>되풀이 메모</h2><p>소매나 모자처럼 몇 ${u}마다 코가 바뀔 때, 한 번만 적으면 때맞춰 하나씩 알려드려요.</p><form data-mf="rm" data-id="${id}">${mkSel(p)}<p class="pl">할 일</p><div class="pick seg" data-rm="d">${[['-','코 줄이기'],['+','코 늘리기'],['','다른 일']].map(([v,t],i)=>`<button type="button" data-a="rmD" data-v="${v}" aria-pressed="${!i}">${t}</button>`).join('')}</div><input type="hidden" name="d" value="-"><label class="f" id="rmT" hidden>적을 말<input name="t" maxlength="40" placeholder="꽈배기 돌리기"></label>
 <div class="two">${f('s',`첫 번째는 몇 ${u}에`,Math.round(ptNow(p)?ptNow(p).v:p.rows)+6,'6')}${f('e',`몇 ${u}마다`,6,'6')}</div><div class="two">${f('n','몇 번',5,'5')}<span id="rmK">${f('k','한 번에 몇 코',2,'2')}</span></div><div id="rmC">${f('c','지금 몇 코예요? 적으면 남는 코도 알려드려요','','96')}</div><p id="rmO" class="rmo" role="status"></p><button class="btn main wd">이대로 넣기</button></form>`);
 rmOut()
}
function rmList(f){
 const g=n=>Math.floor(+f.elements.namedItem(n).value||0),
 d=f.d.value,
 t=d=='-'?'코 줄이기':d=='+'?'코 늘리기':f.t.value.trim(),
 n=Math.min(60,g('n')),
 e=g('e'),
 s=g('s'),
 pt=f.pt?.value||'';
 let c=g('c');
 const o=[];
 if(s<1||n<1||(n>1&&e<1)||!t||d&&g('k')<1)return o;
 for(let i=0;i<n;i++){
  let x=t;
  if(d){x=`${g('k')}${t.replace('코 ','코 ')}`;if(c){c+=(d=='-'?-1:1)*g('k');if(c<1)break;x+=`, 그러면 ${c}코`}}
  if(n>1)x+=` (${i+1}/${n})`;
  o.push({row:s+i*e,text:x.slice(0,60),...(pt?{pt}:{})})
 }
 return o
}
function rmOut(){
 const f=$('#sheet form[data-mf=rm]');
 if(!f)return;
 const p=P(f.dataset.id),l=rmList(f);
 $('#rmO').innerHTML=l.length?`<b>${esc(mkN(p,l[0]))}</b> ${esc(l[0].text)}${l.length>1?`<br>${l.length>2?'… ':''}<b>${esc(mkN(p,l.at(-1)))}</b> ${esc(l.at(-1).text)}`:''}`:'빈칸을 채우면 어떻게 알려드릴지 여기에 보여요.'
}
document.addEventListener('input',e=>{const f=e.target.closest?.('form[data-mf=rm]');if(!f)return;if(e.target.name=='pt'){const p=P(f.dataset.id),q=p.parts.find(q=>q.id==e.target.value);f.s.value=Math.round(q?q.v:p.rows)+6}rmOut()});
