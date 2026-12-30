/* ---------- 지운 작품은 30일 동안 남겨둔다 ---------- */
const BIN=30*864e5,binLeft=p=>Math.max(1,Math.ceil((p.del+BIN-Date.now())/864e5));
async function binDrop(p){
 for(const g of p.pages||[]){await del('blob',g.b);await del('kv','st:'+g.b)}
 for(const b of p.photos||[])await del('blob',b);
 if(p.pic)await del('blob',p.pic)
}
async function binClean(){
 const o=(S.bin||[]).filter(p=>Date.now()-p.del>BIN);
 if(!o.length)return;
 S.bin=S.bin.filter(p=>!o.includes(p));
 save();
 for(const p of o)await binDrop(p)
}
const binRow=()=>S.bin?.length?`<button type="button" class="lkp far" data-i="bin" data-a="binS">지운 작품 ${S.bin.length}개</button>`:'';
function binSheet(){
 smk('bin',binSheet),sheet(`<h2>지운 작품</h2><p>지운 날부터 30일 동안 여기 있어요. 그 뒤에는 완전히 사라져요.</p><div class="grp">${(S.bin||[]).map(p=>`<div class="gr bnr">${workSvg(kindOf(p),hex(p.color||YCOL[0]))}<span><b>${esc(p.name)}</b><small>${fcts([p.rows+U(p),`${binLeft(p)}일 남음`])}</small></span><button class="btn" data-a="binUp" data-id="${p.id}">되살리기</button><button class="binx" data-a="binX" data-id="${p.id}" aria-label="${esc(p.name)} 완전히 지우기">×</button></div>`).join('')||'<div class="gr"><span>비어 있어요.</span></div>'}</div>`)
}
