/* ---------- 몰아서 적기 ---------- */
// 창이 열린 동안 위젯이나 이어폰으로 센 단도 창의 숫자에 더한다
const rowsUp=(p,d)=>{const f=$('#sheet').open&&$('#sheet form[data-f=r]');if(f&&f.dataset.id==p.id){const i=f.elements.namedItem('rows');i.value=Math.max(0,r1((+i.value||0)+d))}};
function rowsSheet(ttl,sub='',tc,ex=''){
 const p=cur();
 if(!p)return;
 const cm=U(p)=='cm';
 if(cm&&!sub)sub='시작한 코부터 바늘 바로 아래까지 재요.';
 sheet(`<h2>${ttl||(cm?'지금 몇 cm예요?':'몇 단까지 떴어요?')}</h2>${sub?`<p class="muted" style="margin-top:-8px">${sub}</p>`:''}${tc?`<button type="button" class="lkp" data-i="clock" data-a="secS" data-id="${tc}" data-r="1">잘못 켜 둔 시간 빼기</button>`:''}${ex}<form data-f="r" data-id="${p.id}">${step('rows',p.rows,1,cm)}<div class="pick add">${(cm?[1,3,5,10]:[2,5,10,20]).map(n=>`<button type="button" data-a="stp" data-id="rows" data-d="${n}">+${n}</button>`).join('')}</div><button class="btn main" style="width:100%">이만큼 떴어요</button><button type="button" class="btn" style="width:100%;margin-top:10px" data-a="shoot">${cm?'사진으로 색 맞추기':'사진으로 세기'}</button></form>`)
}
