/* ---------- 뜨개 도구: 코 계산, 뜨개 말, 바늘 크기 ---------- */
let tlT='g',tlQ='';
const TERM=[
 ['코잡기','CO','cast on','바늘에 첫 코를 만드는 것'],
 ['코막음','BO','bind off (cast off)','마지막 코를 풀리지 않게 마무리하는 것'],
 ['겉뜨기','K','knit','실을 뒤에 두고 앞에서 뒤로 넣어 빼내요'],
 ['안뜨기','P','purl','실을 앞에 두고 뒤에서 앞으로 넣어 빼내요'],
 ['걸기코','YO','yarn over','바늘에 실을 한 번 감아 코를 늘려요. 구멍무늬가 생겨요'],
 ['왼코 겹치기','K2tog','knit 2 together','두 코를 한 번에 겉뜨기. 오른쪽으로 기울어요'],
 ['오른코 겹치기','SSK, SKP','slip slip knit','왼쪽으로 기우는 코줄임이에요'],
 ['코늘리기','M1, inc','make 1, increase','코와 코 사이를 끌어올려 한 코 늘려요'],
 ['코줄이기','dec','decrease','두 코를 한 코로 합쳐요'],
 ['걸러뜨기','SL','slip','뜨지 않고 오른쪽 바늘로 옮겨요'],
 ['메리야스뜨기','St st','stockinette stitch','겉면은 겉뜨기, 안면은 안뜨기'],
 ['가터뜨기','g st','garter stitch','앞뒤 모두 겉뜨기. 말리지 않아요'],
 ['고무뜨기','rib','ribbing','겉뜨기와 안뜨기를 번갈아. 쫀쫀해요'],
 ['원통뜨기','in the rnd','in the round','줄바늘로 이어서 빙빙 떠요'],
 ['단코표시링','PM, SM','place, slip marker','자리를 표시하는 고리를 걸거나 옮겨요'],
 ['겉면, 안면','RS, WS','right side, wrong side','보이는 면과 안쪽 면'],
 ['사슬뜨기','ch','chain','코바늘의 시작. 실을 걸어 빼내요'],
 ['빼뜨기','sl st','slip stitch','높이 없이 이어 붙일 때 써요'],
 ['짧은뜨기','sc (영국 dc)','single crochet','가장 촘촘한 코바늘 뜨기'],
 ['긴뜨기','hdc (영국 htr)','half double crochet','짧은뜨기와 한길긴뜨기 사이 높이'],
 ['한길긴뜨기','dc (영국 tr)','double crochet','실을 한 번 걸고 두 번에 나눠 빼내요'],
 ['두길긴뜨기','tr (영국 dtr)','treble crochet','실을 두 번 걸고 세 번에 나눠 빼내요'],
 ['원형코','MR','magic ring','동그랗게 시작할 때 만드는 조이는 고리'],
 ['반복','rep, * *','repeat','별표 사이를 되풀이해요']
];
const NDL=[['2','','0','2/0호'],['2.3','','','3/0호'],['2.5','','','4/0호'],['2.75','','2',''],['3','3호','','5/0호'],['3.3','4호','3',''],['3.5','','4','6/0호'],['3.75','5호쯤','5',''],['4','6호쯤','6','7/0호'],['4.5','8호','7','7.5/0호'],['5','10호쯤','8','8/0호'],['5.5','11호쯤','9','9/0호'],['6','13호','10','10/0호'],['6.5','15호쯤','10.5',''],['7','점보 7mm','',''],['8','점보 8mm','11',''],['10','점보 10mm','15','']];
const ggv=()=>S.opt.gg||(S.opt.gg={s:22,r:30,w:20,l:150,m:0}),
ggSt=(k,n,u,d)=>`<div class="ms"><label for="gg_${k}">${n}</label><button type="button" data-a="ggS" data-id="${k},-${d}" aria-label="${n} ${d} 빼기">−</button><span><input id="gg_${k}" data-gg="${k}" type="number" inputmode="decimal" min="0" max="999" step="any" value="${ggv()[k]||''}" placeholder="0"><i>${u}</i></span><button type="button" data-a="ggS" data-id="${k},${d}" aria-label="${n} ${d} 더하기">+</button></div>`;
function toolSheet(){
 const tb=[['g','코 계산'],['t','뜨개 말'],['n','바늘 크기'],['c','코바늘']];
 smk('tl',toolSheet),sheet(`<h2>뜨개 도구</h2><div class="ezt" role="tablist">${tb.map(([k,n])=>`<button type="button" role="tab" data-a="tlTab" data-id="${k}" aria-selected="${k==tlT}">${n}</button>`).join('')}</div>${tlT=='g'?`<div class="grp"><div class="gr ggh"><canvas id="ggs" role="img" aria-label="10cm 편물 그림"></canvas><span><b>내 편물 10cm</b><small>떠둔 편물에 자를 대고 가로 10cm 안의 코, 세로 10cm 안의 단을 세어요.</small></span></div>${ggSt('s','코','코',1)}${ggSt('r','단','단',1)}</div><h3>이만큼 뜨고 싶어요</h3><div class="grp">${ggSt('w','폭','cm',1)}${ggSt('l','길이','cm',5)}${ggSt('m','무늬 반복','코',1)}</div><div class="ggf"><div id="ggo" class="ggo"></div></div>`:tlT=='t'?`<label class="srch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.500 15.500L21 21"/></svg><input data-tq value="${esc(tlQ)}" placeholder="겉뜨기, k2tog, 줄이기" aria-label="뜨개 말 찾기" autocomplete="off"></label><div id="tml" class="grp"></div>`:tlT=='c'?crTab():`<p class="muted sbt">실 라벨의 번호로 고르면 쉬워요.</p>${nrTb(2)}<p class="muted sbt">mm가 같으면 같은 굵기예요. 호수는 나라와 회사마다 조금씩 달라서 mm로 맞추는 게 가장 정확해요.</p><div class="grp"><table class="ndl"><thead><tr><th>mm</th><th>대바늘<small>일본 호수</small></th><th>대바늘<small>미국 호수</small></th><th>코바늘<small>일본 호수</small></th></tr></thead><tbody>${NDL.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c||'<span class="na">없음</span>'}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`}`);
 tlT=='g'?ggOut():tlT=='t'&&tmOut()
}
// 센 코와 단을 그대로 그린 10cm 편물
function ggDraw(){
 const c=$('#ggs');
 if(!c)return;
 const g=ggv(),
 W=c.clientWidth||112,
 d=dpr(),
 n=Math.max(2,Math.min(60,Math.round(g.s)||2)),
 m=Math.max(2,Math.min(80,Math.round(g.r)||2)),
 x=c.getContext('2d');
 c.width=c.height=W*d;
 x.scale(d,d);
 const q=W-2,w=q/n,h=q/m,p=cur();
 x.beginPath();
 x.roundRect(1,1,q,q,14);
 x.clip();
 x.fillStyle='#A9506A';
 x.fillRect(0,0,W,W);
 x.lineCap='round';
 x.strokeStyle='#F0A9B8';
 x.lineWidth=Math.max(.8,Math.min(w*.36,h*.62));
 x.beginPath();
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=1+i*w,b=1+j*h;x.moveTo(a+w*.2,b+h*.02);x.lineTo(a+w*.5,b+h*.86);x.lineTo(a+w*.8,b+h*.02)}
 x.stroke()
}
function ggOut(){
 ggDraw();
 const g=ggv(),e=$('#ggo');
 if(!e)return;
 let c=Math.round(g.s*g.w/10);
 const r=Math.round(g.r*g.l/10),p=cur(),c0=c;
 const m=Math.round(g.m);
 if(m>1&&c)c=Math.max(1,Math.round(c/m))*m;
 e.innerHTML=c>0&&r>0&&isFinite(c+r)?`<div><small>시작 코</small><b>${c}<i>코</i></b></div><div><small>떠야 할 단</small><b>${r}<i>단</i></b></div>${c!=c0?`<p>무늬 ${m}코에 맞춰 ${c0}코를 ${c}코로 바꿨어요. 폭은 ${Math.round(c/g.s*100)/10}cm가 돼요.</p>`:''}${p&&p.status!='done'&&U(p)=='단'?`<button type="button" class="btn ggb" data-a="ggGoal" data-id="${r}">${esc(p.name)} 목표를 ${r}단으로</button>`:''}`:'<p>코와 단, 폭과 길이를 채우면 바로 계산해 드려요.</p>'
}
function tmOut(){
 const e=$('#tml');
 if(!e)return;
 const q=tlQ.trim().toLowerCase().replace(/[\s\u200b]/g,''),l=TERM.filter(t=>!q||t.join('').toLowerCase().replace(/[\s\u200b]/g,'').includes(q));
 e.innerHTML=l.map(t=>`<div class="tmr"><b>${t[0]}</b><em>${t[1]}</em><small>${t[3]}<br>${t[2]}</small></div>`).join('')||'<p class="muted">찾는 말이 없어요. 다른 말로 찾아보세요.</p>'
}
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.dataset?.gg){S.opt.gg[t.dataset.gg]=Math.max(0,Math.min(999,+t.value||0));ggOut()}else if(t.dataset?.tq!=null){tlQ=t.value;tmOut()}
});
document.addEventListener('change',e=>{if(e.target.dataset?.gg)save()});
Object.assign(WA,{
 ggS(v){
  const[k,d]=v.split(','),g=ggv();
  g[k]=Math.max(0,Math.min(999,Math.round(((+g[k]||0)+ +d)*10)/10));
  $('#gg_'+k).value=g[k]||'';
  hap('tick');
  save();
  ggOut()
 },
 tools(){toolSheet()},
 tlTab(k){tlT=k;toolSheet()},
 ggGoal(r){const p=cur();if(!p)return;p.goal=+r;save();close();render();hap('ok');toast(`목표를 ${r}단으로 맞췄어요`)}
});
