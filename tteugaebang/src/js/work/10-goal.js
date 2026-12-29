/* ---------- 목표만 빠르게 정하기 ---------- */
function goalSheet(){
 const p=cur();
 if(!p)return;
 const cm=U(p)=='cm',b=cm?[20,30,50,100]:[20,50,100,200];
 sheet(`<h2>어디까지 떠요?</h2><p class="muted sbt">목표를 정하면 얼마나 왔는지 보여요. 언제든 바꿀 수 있어요.</p><form data-f="gl">${step('goal',p.goal||'',cm?5:10)}<div class="pick add">${b.map(n=>`<button type="button" data-a="glSet" data-id="${Math.ceil(p.rows+n)}">+${n}${U(p)}</button>`).join('')}</div><button class="btn main wd">이만큼 뜰래요</button>${p.goal?'<button type="button" class="btn wd" style="margin-top:8px" data-a="glNo">목표 없이 뜰래요</button>':''}</form>`)
}
const goalTo=v=>{
 const p=cur();
 p.goal=Math.max(0,Math.min(99999,+v||0));
 save();
 close();
 render();
 if(p.goal){hap('ok');toast(p.rows<p.goal?`${Math.round((p.goal-p.rows)*10)/10}${U(p)} 남았어요. 천천히 떠요`:'벌써 목표만큼 떴어요')}
};
document.addEventListener('submit',e=>{if(e.target.dataset?.f=='gl'){e.preventDefault();goalTo(e.target.goal.value)}},true);
Object.assign(WA,{goalS(){goalSheet()},glSet(v){$('#sheet [name=goal]').value=v;hap('tick')},glNo(){goalTo(0)}});

// 들어 올려 보기: e 얼마나 들었나, s 작품이 늦게 따라와 흔들리는 정도(점점 잦아든다)
const UP0={e:0,s:0,u:0};
function kUp(t,on){
 if(!t||NAP.n)return UP0;
 const a=kNow(t,on);
 if(a.k!='up')return UP0;
 const u=a.u;
 return{e:kEz(u/.2)*kEz((1-u)/.18),s:Math.sin(u*Math.PI*5)*(1-u)*kEz(u/.08)*1.1,u}
}
