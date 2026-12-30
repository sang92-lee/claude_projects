// 바늘 넣기 창: 모델 고르기(찾아 넣기) + 사진 한 장.  esc, NDK, NDL, NDC, ndCo, ndUse 는 앱에 있는 것을 그대로 쓴다
// 모델 목록: [이름, 종류(k 대바늘·r 줄바늘·c 코바늘, 앞의 것이 기본), 같이 찾는 말]
const NDM=[
 ['튤립 에티모','c','tulip etimo'],
 ['클로버 아무레','c','clover amour 크로바'],
 ['클로버 소프트터치','c','clover soft touch 크로바'],
 ['클로버 타쿠미','kr','clover takumi 크로바'],
 ['튤립 캐리씨','r','tulip carry c 캐리c'],
 ['치아오구','r','chiaogoo'],
 ['치아오구 트위스트','r','chiaogoo twist'],
 ['니트프로 징','rkc','knitpro zing'],
 ['니트프로 진저','rkc','knitpro ginger'],
 ['니트프로 노바','rk','knitpro nova'],
 ['니트프로 심포니','rkc','knitpro symfonie symphony'],
 ['니트프로 카본즈','rk','knitpro karbonz carbon'],
 ['아디','r','addi 앗디'],
 ['아디 클릭','r','addi click'],
 ['라이키','rk','lykke 리케'],
 ['히야히야','rk','hiyahiya'],
 ['시크니트','rk','seeknit'],
 ['프림 에르고노믹','rkc','prym ergonomics'],
 ['하마나카 아미아미','kc','hamanaka amiami'],
 ['펄스 스트림라인','c','furls streamline']
];

// 종류 표시: 머리가 동그란 막대, 줄로 이은 두 개, 갈고리
const ndIc=(t,c)=>`<svg class="ndi" viewBox="0 0 24 24" aria-hidden="true">${(d=>c?`<path d="${d}" stroke="var(--ndo)" stroke-width="5.4"/><path d="${d}" stroke="${c}" stroke-width="2.8"/>`:`<path d="${d}" stroke="currentColor" stroke-width="2.2"/>`)(t=='r'?'M7 20.500V12.500C7 1.500 17 1.500 17 12.500V20.500':t=='c'?'M7 21L12 8C13.400 3.400 19 4.600 17.600 9.200':'M5 20.500L16 7.500M17.200 4.600a1.500 1.500 0 1 0 .01 0')}</svg>`;

// 글자를 치는 도중("에ㅌ", "튜")에도 맞게 낱자로 풀어서 찾는다. "ㅌㄹ"처럼 첫소리만 쳐도 된다
const NDJ=['ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ','ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',' ,ㄱ,ㄲ,ㄱㅅ,ㄴ,ㄴㅈ,ㄴㅎ,ㄷ,ㄹ,ㄹㄱ,ㄹㅁ,ㄹㅂ,ㄹㅅ,ㄹㅌ,ㄹㅍ,ㄹㅎ,ㅁ,ㅂ,ㅂㅅ,ㅅ,ㅆ,ㅇ,ㅈ,ㅊ,ㅋ,ㅌ,ㅍ,ㅎ'.split(',')],
ndJm=(s,h)=>[...String(s).normalize('NFC').toLowerCase()].map(c=>{const n=c.charCodeAt(0)-44032;return n<0||n>11171?c:NDJ[0][n/588|0]+(h?'':NDJ[1][(n%588)/28|0]+NDJ[2][n%28])}).join('').replace(/[\s-]/g,''),
ndFind=(q,L)=>{
 const w=q.trim().split(/\s+/).filter(Boolean),h=/^[ㄱ-ㅎ\s]+$/.test(q);
 return w.length?L.filter(m=>{const a=ndJm(m[0]+(m[2]||''),h);return w.every(x=>a.includes(ndJm(x)))}):L
};

// 펼친 목록의 줄. 목록에 없는 이름이면 맨 아래에 친 글자 그대로 쓰는 줄이 붙는다
const ndHits=(q,L)=>{
 const v=q.trim(),R=ndFind(v,L);
 return R.map(([n,t])=>`<button type="button" data-a="ndMd" data-id="${esc(n)}" data-k="${t}"><b>${esc(n)}</b><small>${[...t].map(k=>`<i>${ndIc(k)}${NDK[k]}</i>`).join('')}</small></button>`).join('')+(v&&!L.some(m=>m[0]==v)?`<button type="button" class="ndown" data-a="ndMd" data-id="${esc(v)}"><b>${esc(v)}</b><small>그대로 쓰기</small></button>`:'')
};

// 사진 칸. 사진이 바뀌면 이 줄만 갈아 끼운다: $('#sheet .ndph').outerHTML=ndPhRow(주소)
const ndPhRow=ph=>`<div class="ndl1 ndph"><span>사진</span>${ph?`<img src="${esc(ph)}" alt="바늘 사진"><button type="button" class="ndb" data-a="ndPh">바꾸기</button><button type="button" class="ndb" data-a="ndPhX">지우기</button>`:'<button type="button" class="ndb" data-a="ndPh" data-id="cam">찍기</button><button type="button" class="ndb" data-a="ndPh">고르기</button>'}</div>`;

// 창 안의 글. sheet(ndForm(n,NDM,id)) 로 쓴다
const ndForm=(n,L,id)=>`<h2>${id?'바늘 고치기':'바늘 넣기'}</h2><div class="ndf" data-id="${id||''}"><div class="ndm"><label for="nd_md">어떤 바늘이에요? <small>안 골라도 돼요</small></label><div class="ndmi"><input id="nd_md" maxlength="30" value="${esc(n.md||'')}" placeholder="튤립 에티모" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><button type="button" class="ndx" data-a="ndMd" data-id="" aria-label="이름 지우기">×</button></div><div class="ndms" hidden></div></div><div class="ezt" role="tablist" aria-label="바늘 종류">${Object.entries(NDK).map(([k,v])=>`<button type="button" role="tab" data-a="ndK" data-id="${k}" aria-selected="${k==n.t}">${ndIc(k)}${v}</button>`).join('')}</div><label class="ndl1"><span>굵기</span><select id="nd_mm">${NDL.map(r=>`<option value="${r[0]}" ${r[0]==n.mm?'selected':''}>${r[0]}mm</option>`).join('')}</select></label><p class="ndop">여기부터는 안 적어도 돼요</p><div class="ndl2"><label class="ndl1"><span>길이</span><input id="nd_len" maxlength="12" value="${esc(n.len||'')}" placeholder="80cm" autocomplete="off"></label><label class="ndl1"><span>메모</span><input id="nd_note" maxlength="30" value="${esc(n.note||'')}" placeholder="대나무, 두 벌" autocomplete="off"></label></div><div class="ndl1"><span>색</span><div class="ndc">${NDC.map(([c,nm])=>`<button type="button" data-a="ndC" data-id="${c}" aria-pressed="${c==ndCo(n)}" aria-label="${nm}" style="background:${c}"></button>`).join('')}</div></div>${ndPhRow(n.ph)}</div><button class="btn main wd" data-a="ndSave">저장</button>${id?'<button class="btn wd" data-a="ndDel">목록에서 빼기</button>':''}`;

// 목록 펴기·접기
const ndOpen=(on,L)=>{const i=$('#nd_md'),b=$('#sheet .ndms');if(!b)return;b.hidden=!on;if(on){b.innerHTML=ndHits(i.value,L);b.scrollTop=0}};
// 종류 탭 옮기기. 어두운 판 바탕(.bk 캔버스)이 옛 탭에 남지 않게 떼어 다시 칠하게 한다. 지금 ndK 도 같은 자국이 남으니 A.ndK=k=>ndTab(k) 로 바꾸면 된다
const ndTab=k=>document.querySelectorAll('#sheet .ndf .ezt button').forEach(b=>{b.setAttribute('aria-selected',b.dataset.id==k);b.querySelector('.bk')?.remove()});
// A.ndMd 에서 부른다: 이름을 채우고, 그 모델에 없는 종류가 골라져 있으면 첫 종류로 옮긴다. 이름 지우기(빈 이름)는 칸에 그대로 머문다
const ndPut=(el,L)=>{
 const i=$('#nd_md'),k=el.dataset.k||'';
 i.value=el.dataset.id;
 if(k&&!k.includes($('#sheet .ezt [aria-selected=true]').dataset.id))ndTab(k[0]);
 if(i.value){ndOpen(0);i.blur()}else{i.focus();ndOpen(1,L)}
};
// 한 번만 붙인다. 접기는 다른 곳을 누른 뒤에 한다(누르는 순간 접으면 아래 단추가 밀려 헛눌린다)
const ndWire=L=>{
 document.addEventListener('focusin',e=>{if(e.target.id=='nd_md'&&$('#sheet .ndms').hidden)ndOpen(1,L)});
 document.addEventListener('input',e=>{if(e.target.id=='nd_md')ndOpen(1,L)});
 document.addEventListener('keydown',e=>{if(e.target.id=='nd_md'&&!e.isComposing&&/^(Enter|Tab)$/.test(e.key)){ndOpen(0);if(e.key=='Enter'){e.preventDefault();e.target.blur()}}});
 document.addEventListener('click',e=>{if($('#sheet .ndms')&&!e.target.closest?.('.ndm'))ndOpen(0)})
};

// 바늘통 아래 목록. ndBox 안의 <div class="ndls">…</div> 자리
const ndRow=n=>{
 const u=ndUse(n),s=[n.len,n.note].filter(Boolean).map(esc).join(', '),z=`${NDK[n.t]||NDK.k} ${esc(n.mm)}mm`;
 return`<button data-a="ndEd" data-id="${n.id}"><span class="ndp">${n.ph?`<img src="${esc(n.ph)}" alt=""><i class="ndd" style="background:${ndCo(n)}"></i>`:ndIc(n.t,ndCo(n))}</span><span class="ndt"><b>${n.md?`${esc(n.md)} · <em>${z}</em>`:z}</b>${s?`<small>${s}</small>`:''}${u?`<small class="ndu">${esc(u.name)} 뜨는 중</small>`:''}</span></button>`
},
ndRows=L=>`<div class="ndls nd1">${L.map(ndRow).join('')}</div>`;
