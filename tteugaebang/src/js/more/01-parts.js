// 뜨개인들이 자주 찾는 것들: 부위별로 세기, 겉면·안면, 반복 메모, 도안 링크, 뜬 시간 고치기, 지운 작품 되살리기
/* ---------- 부위별로 세기: 한 단을 누르면 전체랑 지금 부위가 같이 올라간다 ---------- */
const ptNow=p=>p?.part&&(p.parts||[]).find(q=>q.id==p.part),ptTx=(p,q)=>`${esc(q.n)} ${q.v}${q.g?'/'+q.g:''}${U(p)}`;
const mGo=(a,id,t,d)=>gon(a,t,d).replace('<button ',`<button data-id="${id}" `);
const PT={
 toy:['머리','몸통','왼팔','오른팔','왼다리','오른다리'],
 bag:['바닥','옆면','손잡이'],
 cloth:['뒤판','앞판','왼쪽 소매','오른쪽 소매','목둘레'],
 pair:['왼쪽','오른쪽'],
 hat:['고무단','몸통','코 줄이기'],
 etc:['시작 부분','가운데','마무리']
};
const ptKind=k=>k=='sweater'||k=='vest'?'cloth':k=='sock'||k=='mitten'?'pair':PT[k]?k:'etc';
function ptSheet(id){
 const p=P(id);
 if(!p)return;
 const l=p.parts||[],u=U(p),sg=PT[ptKind(kindOf(p))].filter(n=>!l.some(q=>q.n==n));
 smk('pt',()=>P(id)?ptSheet(id):close()),sheet(`<h2>부위별로 세기</h2><p>${l.length?'지금 뜨는 부위를 골라두면, 한 단 누를 때 전체랑 같이 올라가요.':'앞판, 소매처럼 나눠 뜰 때 부위마다 따로 세어드려요. 전체 단수도 그대로 올라가요.'}</p>
 ${l.length?`<div class="grp ptl">${l.map(q=>`<div class="gr pt${q.id==p.part?' on':''}"><button class="ptn" data-a="ptPick" data-id="${q.id}" data-p="${id}" aria-pressed="${q.id==p.part}"><i></i><span><b>${esc(q.n)}</b><small>${q.g?q.v>=q.g?'다 떴어요':`${r1(q.g-q.v)}${u} 남았어요`:q.id==p.part?'지금 뜨는 중':'누르면 이 부위를 세요'}</small></span></button><button class="pts" data-a="ptAdd" data-id="${q.id}" data-p="${id}" data-d="-1" aria-label="${esc(q.n)} 하나 빼기">−</button><button class="ptv" data-a="ptEd" data-id="${q.id}" data-p="${id}" aria-label="${esc(q.n)} 고치기">${q.v}${q.g?`<small>/${q.g}</small>`:''}</button><button class="pts" data-a="ptAdd" data-id="${q.id}" data-p="${id}" data-d="1" aria-label="${esc(q.n)} 하나 더하기">+</button></div>`).join('')}</div>${p.part?`<button type="button" class="lkp" data-a="ptPick" data-id="" data-p="${id}">부위 없이 전체만 셀게요</button>`:''}`:''}
 <h3>부위 더하기</h3>${sg.length?`<div class="pick">${sg.map(n=>`<button type="button" data-a="ptNew" data-id="${id}" data-n="${n}">${n}</button>`).join('')}</div>`:''}<form data-mf="pt" data-id="${id}"><div class="mrow m2"><label class="f">직접 적기<input name="n" maxlength="14" required placeholder="주머니"></label><button class="btn">추가</button></div></form>`)
}
function ptMake(p,n){const q={id:uid(),n,v:0,g:0};(p.parts||=[]).push(q);if(!ptNow(p))p.part=q.id;save();panel();hap('ok');ptSheet(p.id)}
// 단이 오르내릴 때 지금 부위도 같이
const _bump=bump;
bump=function(p,d){
 const b=p?.rows,q=ptNow(p),v=q?.v;
 if(q)q.v=Math.max(0,Math.round((q.v+d)*10)/10);
 _bump(p,d);
 if(q&&p.rows==b){q.v=v;panel()}else if(q&&d>0&&q.g&&v<q.g&&q.v>=q.g){hap('win');setTimeout(()=>toast(`${q.n} 다 떴어요! 다음 부위를 골라주세요`),900)}
};
