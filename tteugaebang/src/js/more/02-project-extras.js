/* ---------- 겉면·안면 ---------- */
const sideOf=p=>p?.side&&U(p)=='단'?((p.rows+1)%2==(p.side==1?1:0)?'겉면':'안면'):'';
/* ---------- 작품 창에 더하는 것 ---------- */
const lkName=u=>{
 try{
  const h=new URL(u).hostname.replace(/^www\.|^m\./,'');
  return/youtu/.test(h)?'유튜브 영상':/blog\.naver/.test(h)?'네이버 블로그':/ravelry/.test(h)?'라벨리 도안':/instagram/.test(h)?'인스타그램':/pinterest|pin\.it/.test(h)?'핀터레스트':h
 }catch(e){return'링크'}
};
const lkUrl=u=>{
 u=(u||'').trim();
 if(!u)return'';
 if(!/^https?:\/\//i.test(u))u='https://'+u;
 try{const x=new URL(u);return/^https?:$/.test(x.protocol)&&/\../.test(x.hostname)?x.href.slice(0,600):''}catch(e){return''}
};
const ptRow=p=>`<div class="grp mrg">${mGo('ptS',p.id,'부위별로 세기',ptNow(p)?'지금 '+ptTx(p,ptNow(p)):p.parts.map(q=>esc(q.n)).join(', '))}</div>`;
const moreTop=p=>`<div class="mrg">${p.parts?.length?'':mGo('ptS',p.id,'부위별로 세기','앞판, 소매처럼 나눠서 셀 때')}${U(p)=='단'?mGo('sideS',p.id,'겉면, 안면 알려주기',p.side?`다음 단은 ${sideOf(p)}이에요`:'이번 단이 어느 면인지 헷갈릴 때'):''}</div>`;
const lkRows=p=>(p.links||[]).map((l,i)=>`<div class="ml lnk"><button class="lko" data-a="lkGo" data-id="${p.id}" data-i="${i}"><b>${esc(l.t||lkName(l.u))}</b><small>${esc(l.u.replace(/^https?:\/\/(www\.)?/,'').slice(0,46))}</small></button><button data-a="lkDel" data-id="${p.id}" data-i="${i}" aria-label="${esc(l.t||lkName(l.u))} 링크 지우기">×</button></div>`).join('');
const lkForm=p=>`<form data-mf="lk" data-id="${p.id}"><div class="mrow m2"><label class="f">주소 붙여넣기<input name="u" inputmode="url" autocapitalize="off" autocomplete="off" required maxlength="600" placeholder="youtube.com/…"></label><button class="btn">추가</button></div></form>`;
