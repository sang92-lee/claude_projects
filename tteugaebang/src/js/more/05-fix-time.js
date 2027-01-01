/* ---------- 뜬 시간 고치기: 켜 둔 채 잊은 시간을 날짜별로 뺀다. 작품의 합계와 달력이 같이 바뀐다 ---------- */
let TC=null;
// old: 날짜별로 나눠 적기 전의 기록
const tcSum=id=>Object.values(S.days).reduce((a,x)=>a+(x?.w?.[id]?.s||0),0),
tcMin=(id,k)=>Math.floor((k=='old'?Math.max(0,(P(id)?.sec||0)-tcSum(id)):dayN(k).L.find(q=>q[0]==id)?.[1].s||0)/60),
tcNow=()=>TC.e[TC.id+'|'+TC.k]??tcMin(TC.id,TC.k),
tcDays=id=>[...new Set([...Object.keys(S.days),dk()])].filter(k=>k<=dk()&&tcMin(id,k)>0).sort().reverse().slice(0,14).concat(tcMin(id,'old')>0?['old']:[]);
function tcPut(p,k,D){
 const now=Date.now(),t=S.timer;
 p.se=now;
 if(k=='old'){p.sec=Math.max(0,(p.sec||0)+D);return}
 if(t?.pid==p.id){
  if(D<0&&k==dk()&&dk(t.start)==k&&(now-t.start)/1000>=-D){t.start-=D*1000;t.last=Math.max(t.last,t.start);t.brk=Math.max(t.brk||0,t.start);return}
  bank(now);
  t.start=now
 }
 const x=day(k),w=dayP(k,p),over=tcSum(p.id)>(p.sec||0)+60,s=Math.max(0,w.s+D),d=s-w.s;
 w.s=s;
 x.sec=Math.max(0,(x.sec||0)+d);
 w.e=x.e=now;
 p.sec=over&&d<0?Math.min(p.sec||0,tcSum(p.id)):Math.max(0,(p.sec||0)+d)
}
const tcL=k=>k=='old'?'예전 기록':k==dk()?'오늘':k==dk(Date.now()-864e5)?'어제':dayTxt(k).replace(/ [^ ]+$/,'');
const tcM=t=>hm(t).replace(/(\D)0\D+$/,'$1').trim();
function tcH(){
 const{id,k,w,f}=TC,
 L=f=='c'?[k]:[...new Set([k,...tcDays(id)])].sort((a,b)=>a=='old'?1:b=='old'?-1:a<b?1:-1),
 v=tcNow(),
 b=tcMin(id,k),
 B=(d,t)=>`<button type="button" data-a="tcD" data-id="${d}" ${d<0&&!v?'disabled':''}>${t}</button>`;
 return`${w.length>1?`<p class="pl">작품</p><div class="pick one nmp">${w.map(i=>`<button type="button" data-a="tcI" data-id="${i}" aria-pressed="${i==id}">${esc(P(i).name)}</button>`).join('')}</div>`:''}<p class="pl">언제</p><div class="pick one">${L.map(q=>`<button type="button" data-a="tcK" data-id="${q}" aria-pressed="${q==k}">${tcL(q)}</button>`).join('')}</div>
 <div class="tcv" aria-live="polite"><b>${tcM(v*60)}</b><small>${v==b?k=='old'?'날짜별로 나눠 적기 전 시간이에요':'지금 적힌 시간이에요':v<b?`${tcM(b*60)}에서 ${tcM((b-v)*60)} 뺐어요`:`${tcM(b*60)}에 ${tcM((v-b)*60)} 더했어요`}</small></div>
 <div class="tcb">${B(-60,'−1시간')}${B(-10,'−10분')}${B(-1,'−1분')}${B(60,'+1시간')}${B(10,'+10분')}${B(1,'+1분')}</div><button type="button" class="lkp del" data-a="tcD" data-id="0" ${v?'':'style="visibility:hidden"'}>이 시간 모두 빼기</button><button type="button" class="btn main wd" data-a="tcOk">저장</button>`
}
function tcR(){const e=$('#tc');if(e){e.innerHTML=tcH();dcSee()}}
Object.assign(A,{
 ptS:id=>ptSheet(id),
 ptNew(id,e,el){ptMake(P(id),el.dataset.n)},
 ptPick(i,e,el){const p=P(el.dataset.p);p.part=p.part==i?'':i;save();panel();hap('tick');ptSheet(p.id)},
 ptAdd(i,e,el){
  const p=P(el.dataset.p),q=p.parts.find(q=>q.id==i),d=+el.dataset.d;
  if(q.v+d<0)return;
  q.v=r1(q.v+d);
  hap(d>0?'row':'back');
  save();
  panel();
  ptSheet(p.id)
 },
 ptEd(i,e,el){
  const p=P(el.dataset.p),q=p.parts.find(q=>q.id==i);
  sheet(`<h2>${esc(q.n)}</h2><form data-mf="pe" data-id="${p.id}" data-q="${i}"><label class="f">이름<input name="n" maxlength="14" required value="${esc(q.n)}"></label><p class="pl">지금까지 뜬 ${U(p)}</p>${step('v',q.v,1,U(p)=='cm')}<p class="pl">목표 <small>없으면 비워두세요</small></p>${step('g',q.g,5)}<button class="btn main wd">저장</button><button type="button" class="btn bad wd" style="margin-top:10px" data-a="ptDel" data-id="${i}" data-p="${p.id}">이 부위 지우기</button></form>`)
 },
 ptDel(i,e,el){
  if(!el.dataset.y)return void(el.dataset.y=1,el.textContent='한 번 더 누르면 지워요');
  const p=P(el.dataset.p);
  p.parts=p.parts.filter(q=>q.id!=i);
  if(p.marks)p.marks=p.marks.filter(m=>m.pt!=i);
  if(p.part==i)p.part='';
  save();
  panel();
  ptSheet(p.id)
 },
 sideS(id){
  const p=P(id);
  sheet(`<h2>겉면, 안면 알려주기</h2><p>지금 ${p.rows}단까지 떴으니 다음은 ${p.rows+1}단이에요. 이제 뜰 단은 어느 면이에요?</p><div class="pick seg">${[['겉면'],['안면'],['','안 볼래요']].map(([v,t])=>`<button data-a="sideV" data-id="${id}" data-v="${v}" aria-pressed="${sideOf(p)==v}">${t||v}</button>`).join('')}</div><p class="muted">첫 화면 단수 위에 "다음 단은 겉면"처럼 보여드려요. 원통으로 뜰 때는 늘 겉면이라 필요 없어요.</p>`)
 },
 sideV(id,e,el){const p=P(id),v=el.dataset.v;p.side=v?((p.rows+1)%2==1)==(v=='겉면')?1:2:0;save();hap('ok');panel();openP(id)},
 lkGo(id,e,el){const l=P(id).links[+el.dataset.i],u=l&&lkUrl(l.u);if(u)window.open(u,'_blank','noopener,noreferrer')},
 lkDel(id,e,el){P(id).links.splice(+el.dataset.i,1);save();keepS(()=>openP(id))},
 rmS:id=>rmSheet(id),
 rmD(_,e,el){
  const f=el.closest('form'),v=el.dataset.v;
  f.d.value=v;
  el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b==el));
  $('#rmT').hidden=!!v;
  $('#rmK').hidden=$('#rmC').hidden=!v;
  hap('tick');
  rmOut()
 },
 secS(id,e,el){
  const k=el?.dataset.k;
  TC={
   id,
   k:k||(tcMin(id,dk())||!tcDays(id).length?dk():tcDays(id)[0]),
   e:{},
   f:k?'c':el?.dataset.r?'r':'p',
   w:k?dayN(k).L.filter(([i,v])=>P(i)&&v.s>=60).map(q=>q[0]):[id]
  };
  sheet(`<h2>뜬 시간 고치기</h2><p>잘못 켜 둔 시간을 빼 주세요. 달력 기록도 같이 바뀌어요.</p><div id="tc">${tcH()}</div>`);dcSee()
 },
 tcI(id){TC.id=id;tcR()},
 tcK(k){TC.k=k;tcR()},
 tcD(d){const q=TC.id+'|'+TC.k,v=tcNow(),n=d=='0'?0:Math.max(0,Math.min(TC.k=='old'?6e5:1440,v+ +d));TC.e[q]=n;hap('tick');tcR()},
 tcOk(){
  let ch=0,off=0;
  for(const q in TC.e){const[i,k]=q.split('|'),b=tcMin(i,k),d=TC.e[q]-b;if(d&&P(i)){tcPut(P(i),k,d*60);ch++;off+=d}}
  const{id,f}=TC;
  TC=null;
  if(ch){save();twSoon();tmNote()}hap('ok');
  if(f=='r'){render();const s=dayN(dk()).L.find(q=>q[0]==id)?.[1].s||0;rowsSheet('얼마나 떴어요?',s>=60?`오늘 ${tcM(s)} 떴어요.`:'단수만 적고 푹 쉬어요.')}else if(f=='c'){close();render()}else openP(id);
  toast(!ch?'바뀐 시간이 없어요':off<0?`${tcM(-off*60)} 뺐어요`:'뜬 시간을 고쳤어요')
 },
 binS:binSheet,
 async binUp(id){
  const p=(S.bin||[]).find(p=>p.id==id);
  if(!p)return;
  S.bin=S.bin.filter(q=>q!=p);
  delete p.del;
  S.projects.unshift(p);
  if(!S.cur&&p.status=='ing')S.cur=p.id;
  save();
  close();
  render();
  hap('ok');
  toast(`${p.name}, 다시 돌아왔어요`)
 },
 binX(id){const p=S.bin.find(p=>p.id==id);confirmSheet('완전히 지울까요?',`${esc(p.name)}의 단수, 도안, 사진이 모두 사라지고 되돌릴 수 없어요.`,'binX2',id)},
 async binX2(id){const p=S.bin.find(p=>p.id==id);if(!p)return;S.bin=S.bin.filter(q=>q!=p);save();S.bin.length?binSheet():close();render();await binDrop(p)},
 delP(id){confirmSheet('작품을 지울까요?',`${esc(P(id).name)}, 치워둘까요? 30일 안에는 작품 탭 맨 아래 '지운 작품'에서 되살릴 수 있어요.`,'delP2',id)},
 async delP2(id){
  const p=P(id);
  if(!p)return;
  sqN();
  if(S.timer?.pid==id)commit();
  S.projects=S.projects.filter(x=>x.id!=id);
  (S.bin||=[]).unshift({...p,del:Date.now()});
  if(S.cur==id)S.cur=S.projects.find(x=>x.status=='ing')?.id||null;
  save();
  close();
  render();
  toast('지웠어요. 30일 안에는 되살릴 수 있어요')
 }
});
// 창을 다시 그려도 보던 자리에 그대로
const keepS=f=>{const s=$('#sheet').scrollTop;f();$('#sheet').scrollTop=s};
document.addEventListener('submit',e=>{
 const f=e.target,k=f.dataset?.mf;
 if(!k)return;
 e.preventDefault();
 const d=Object.fromEntries(new FormData(f)),p=P(f.dataset.id),n=x=>Math.max(0,Math.floor(+x||0));
 if(!p)return;
 if(k=='pt'&&!d.n.trim())toast('부위 이름을 적어 주세요');
 if(k=='pt'&&d.n.trim())ptMake(p,d.n.trim());
 if(k=='pe'){
  // 이 창을 여는 동안 이어폰이나 위젯으로 센 단은 그대로 둔다. 숫자를 직접 고쳤을 때만 바꾼다
  const q=p.parts.find(q=>q.id==f.dataset.q),v0=f.elements.namedItem('v').defaultValue;
  Object.assign(q,{n:d.n.trim()||q.n,g:n(d.g),...(d.v!==v0?{v:U(p)=='cm'?r1(Math.max(0,+d.v||0)):n(d.v)}:{})});
  save();panel();hap('ok');ptSheet(p.id)}
 if(k=='lk'){
  const u=lkUrl(d.u);
  if(!u)return toast('주소를 다시 봐주세요. youtube.com처럼 점이 들어가야 해요');
  (p.links||=[]).push({u});
  save();
  hap('ok');
  keepS(()=>openP(p.id))
 }
 if(k=='rm'){
  const l=rmList(f);
  if(!l.length)return toast('빈칸을 마저 채워주세요');
  const gi=Date.now().toString(36);
  if(l.length>1)for(const m of l)m.g=gi;
  (p.marks||=[]).push(...l);
  save();
  panel();
  hap('ok');
  openP(p.id);
  toast(`메모 ${l.length}개를 넣었어요`)
 }
});
// 안드로이드 앱(위젯이 되는 판) 받기
Object.assign(A,{
 async apkCp(){const u=location.origin+'/get/tteusup.apk';try{await navigator.clipboard.writeText(u);toast('주소를 복사했어요. 인터넷 주소창에 붙여 넣어 주세요')}catch(e){prompt('',u)}},
 apk(){
  sheet(`<h2>안드로이드 앱 받기</h2><p>홈 화면 위젯, 말로 세기, 화면 끄고 세기, 알람이 되는 앱이에요. 안드로이드에서는 이 앱 하나만 쓰면 돼요.</p><div class="grp"><div class="gr"><b>${window.TteuNative?"":"1. "}받은 파일을 눌러 설치해요</b><small>폰이 "출처를 알 수 없는 앱"이라고 물어보면, 이 브라우저만 허용해 주세요.</small></div>${window.TteuNative?"":`<div class="gr"><b>2. 앱에서 로그인해요</b><small>${S.acct?`${esc(S.acct)} 계정으로 로그인하면 지금 기록이 그대로 옮겨져요.`:'먼저 여기서 계정을 만들어두면 지금 기록이 그대로 옮겨져요.'}</small></div><div class="gr"><b>3. 설정에서 위젯을 놓아요</b><small>앱을 안 열고도 홈 화면에서 한 단을 적어요.</small></div>`}</div>${window.TteuNative?`<p class="muted">누르면 폰의 인터넷 창이 열리고 거기서 받아져요. 받은 파일을 눌러 설치하면 지금 앱 위에 덮어써져요. 기록은 그대로예요.</p><a class="btn main wd" href="/get/tteusup.apk">앱 파일 받기 (1.8MB)</a><p class="muted">안 받아지면 주소를 복사해서 크롬이나 삼성 인터넷의 주소창에 붙여 넣어 주세요.</p><button type="button" class="btn wd" data-a="apkCp">받는 주소 복사하기</button>`:'<a class="btn main wd" href="tteusup.apk" download>앱 파일 받기 (1.8MB)</a>'}`)
 }
});
setTimeout(binClean,5000);

// 내 바늘: 가진 바늘을 적어 둔다. 같은 바늘을 또 사지 않게
const NDK={k:'대바늘',r:'줄바늘',c:'코바늘'};
const ndBox=()=>{
 const L=(S.ndl||[]).slice().sort((a,b)=>'krc'.indexOf(a.t)-'krc'.indexOf(b.t)||a.mm-b.mm);
 return`${ndJar(L)}${L.length?`<p class="muted ptx">바늘 ${L.length}개예요. 누르면 고칠 수 있어요.</p>`:''}${L.length?ndRows(L):'<p class="muted ndp0">가진 바늘을 적어 두면 같은 바늘을 또 사지 않아요.</p>'}`
};
// 바늘 넣기 창: 모델 고르기(찾아 넣기) + 사진 한 장.  esc, NDK, NDL, NDC, ndCo, ndUse 는 앱에 있는 것을 그대로 쓴다
// 모델 목록: [이름, 종류(k 대바늘·r 줄바늘·c 코바늘, 앞의 것이 기본), 같이 찾는 말]
const NDM=[
 ['튤립 에티모','c','tulip etimo'],
 ['클로버 아무레','c','clover amour 크로바'],
 ['클로버 소프트터치','c','clover soft touch 크로바'],
 ['클로버 타쿠미','kr','clover takumi 크로바'],
 ['튤립 캐리씨','r','tulip carry c 캐리c'],
 ['치아오구','rk','chiaogoo'],
 ['치아오구 트위스트','r','chiaogoo twist'],
 ['니트프로 징','rkc','knitpro zing'],
 ['니트프로 진저','rkc','knitpro ginger'],
 ['니트프로 노바','rk','knitpro nova'],
 ['니트프로 심포니','rkc','knitpro symfonie symphony'],
 ['니트프로 카본즈','rk','knitpro karbonz carbon'],
 ['아디','rk','addi 앗디'],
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

// 굵기 목록. 표에 없는 굵기(3.25mm 같은 것)는 제자리에 끼운다
const NDS=[.5,.6,.75,.9,1,1.25,1.5,1.75,2,2.1,2.25,2.3,2.4,2.5,2.7,2.75,3,3.25,3.3,3.5,3.6,3.75,3.9,4,4.2,4.5,4.8,5,5.5,6,6.5,7,8,9,10,12,15,20],
ndMm=v=>[...new Set([...NDS,...(+v>0?[+v]:[])])].sort((a,b)=>a-b).map(m=>`<option value="${m}" ${+m==+v?'selected':''}>${m}mm</option>`).join('')+'<option value="x">직접 적기</option>',
// 직접 적기를 고르면 그 옆에 숫자 칸이 생긴다
ndMx=()=>{const q=$('#nd_mm');$('#nd_mx')?.remove();if(q.value=='x'){q.insertAdjacentHTML('afterend','<input id="nd_mx" inputmode="decimal" maxlength="5" autocomplete="off" placeholder="2.25" aria-label="굵기 (mm)">');$('#nd_mx').focus()}},
ndMv=()=>{const v=$('#nd_mm').value;if(v!='x')return v;const n=Math.round(parseFloat($('#nd_mx').value.replace(',','.'))*100)/100;return n>=.3&&n<=30?String(n):''};
// 사진에서 읽기: 눌러야만 보낸다. 큰 사진은 창이 떠 있는 동안만 들고 있는다
let ndBig=null;
const ndAi=m=>`<div class="ndai">${m?`<p class="ndm1" role="status">${m}</p>`:`<button type="button" class="btn wd" data-a="ndRead">사진에서 이름과 굵기 읽기</button><p class="muted">누르면 이 사진이 클로드를 만든 Anthropic으로 보내져요. 최대 30일 보관할 수 있어요.</p>`}</div>`,
ndAiPut=m=>{$('#sheet .ndai')?.remove();if(m!=null)$('#sheet .ndph')?.insertAdjacentHTML('afterend',ndAi(m))},
// 읽은 이름("ChiaoGoo Red Lace")을 모델 목록의 이름으로. 목록에 없으면 읽은 그대로
ndName=s=>{
 const z=q=>q.toLowerCase().replace(/[^a-z0-9]/g,''),v=z(s);
 let b='',n=0;
 for(const m of NDM){
  const[a,...w]=m[2].split(' ').filter(q=>/^[a-z]{3,}$/.test(q)),k=w.filter(q=>v.includes(q)).length;
  if(a&&v.includes(a)&&(!w.length||k)&&1+k>n)b=m[0],n=1+k
 }
 return b||s
};
// 창 안의 글. sheet(ndForm(n,NDM,id)) 로 쓴다
const ndForm=(n,L,id)=>`<h2>${id?'바늘 고치기':'바늘 넣기'}</h2><div class="ndf" data-id="${id||''}"><div class="ndm"><label for="nd_md">어떤 바늘이에요? <small>안 골라도 돼요</small></label><div class="ndmi"><input id="nd_md" maxlength="30" value="${esc(n.md||'')}" placeholder="튤립 에티모" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><button type="button" class="ndx" data-a="ndMd" data-id="" aria-label="이름 지우기">×</button></div><div class="ndms" hidden></div></div><div class="ezt" role="tablist" aria-label="바늘 종류">${Object.entries(NDK).map(([k,v])=>`<button type="button" role="tab" data-a="ndK" data-id="${k}" aria-selected="${k==n.t}">${ndIc(k)}${v}</button>`).join('')}</div><label class="ndl1"><span>굵기</span><select id="nd_mm">${ndMm(n.mm)}</select></label><p class="ndop">여기부터는 안 적어도 돼요</p><div class="ndl2"><label class="ndl1"><span>길이</span><input id="nd_len" maxlength="12" value="${esc(n.len||'')}" placeholder="80cm" autocomplete="off"></label><label class="ndl1"><span>메모</span><input id="nd_note" maxlength="30" value="${esc(n.note||'')}" placeholder="대나무, 두 벌" autocomplete="off"></label></div><div class="ndl1"><span>색</span><div class="ndc">${NDC.map(([c,nm])=>`<button type="button" data-a="ndC" data-id="${c}" aria-pressed="${c==ndCo(n)}" aria-label="${nm}" style="background:${c}"></button>`).join('')}</div></div>${ndPhRow(n.ph)}</div><button class="btn main wd" data-a="ndSave">저장</button>${id?'<button class="btn wd" data-a="ndDel">목록에서 빼기</button>':''}`;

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
 return`<button data-a="ndEd" data-id="${n.id}"><span class="ndpc">${n.ph?`<img src="${esc(n.ph)}" alt=""><i class="ndd" style="background:${ndCo(n)}"></i>`:ndIc(n.t,ndCo(n))}</span><span class="ndt"><b>${n.md?`${esc(n.md)} · <em>${z}</em>`:z}</b>${s?`<small>${s}</small>`:''}${u?`<small class="ndu">${esc(u.name)} 뜨는 중</small>`:''}</span></button>`
},
ndRows=L=>`<div class="ndls nd1">${L.map(ndRow).join('')}</div>`;
function ndSheet(id){
 const n=(S.ndl||[]).find(q=>q.id==id)||{t:'k',mm:'4'};
 ndBig=null;
 smk('nd',()=>ndSheet(id));
 sheet(ndForm(n,NDM,id))
}
ndWire(NDM);
document.addEventListener('change',e=>{if(e.target.id=='nd_mm')ndMx()});
Object.assign(A,{
 ndEd(id){ndSheet(id)},
 ndK(k){ndTab(k)},
 ndMd(i,e,el){ndPut(el,NDM)},
 // 사진 한 장: 작게 줄여서 바늘에 붙인다. 글자를 읽는 건 단추를 눌렀을 때만
 async ndPh(k){
  const[f]=await ask('image/*',0,k=='cam');if(!f)return;
  const{b}=await shrink(f,220),u=await new Promise(r=>{const q=new FileReader();q.onload=()=>r(q.result);q.readAsDataURL(b)}),w=$('#sheet .ndph');
  if(!w||!w.isConnected)return;
  w.outerHTML=ndPhRow(u);
  ndAiPut(null);
  ndBig=f;
  if(S.fk&&!aiOn)try{aiOn=(await api('yarn')).on}catch(e){}
  if(aiOn&&S.fk&&ndBig==f)ndAiPut('')
 },
 async ndRead(){
  const f=ndBig,x=$('#sheet .ndf');
  if(!f||!x)return;
  ndAiPut('사진에서 글자를 읽고 있어요');
  let r=null,er='';
  try{let b;for(const k of[1200,900,600]){b=(await shrink(f,k)).b;if(b.size<680000)break}r=(await api('needle',b,1,80000)).nd}catch(e){er=e.message}
  // 그사이 창을 닫았거나 사진을 바꿨다
  if(ndBig!=f||!x.isConnected)return;
  if(!r)return ndAiPut({many:'오늘 읽을 수 있는 사진을 다 읽었어요. 직접 골라 주세요',net:'숲에 연결이 안 돼요. 인터넷을 확인해 주세요'}[er]||'지금은 사진을 못 읽었어요. 직접 골라 주세요');
  const g=[],i=$('#nd_md'),l=$('#nd_len');
  if(r.n){g.push('이름');if(!i.value.trim())i.value=ndName(r.n)}
  if(r.t){g.push('종류');ndTab(r.t)}
  if(r.mm){g.push('굵기');$('#nd_mm').innerHTML=ndMm(r.mm);ndMx()}
  if(r.cm){g.push('길이');if(!l.value.trim())l.value=r.cm+'cm'}
  ndAiPut(!g.length?'글자를 못 읽었어요. 굵기가 적힌 쪽을 가까이 찍어 주세요':r.mm?`${g.join(', ')}: 읽은 대로 골랐어요. 맞는지 봐 주세요`:`${g.join(', ')}: 읽은 대로 골랐어요. 굵기는 안 보여서 직접 골라 주세요`)
 },
 ndPhX(){ndBig=null;ndAiPut(null);const w=$('#sheet .ndph');if(w)w.outerHTML=ndPhRow('')},
 ndSave(){
  if(!ndMv()){toast('굵기를 숫자로 적어 주세요. 예: 2.25');return $('#nd_mx').focus()}
  const f=$('#sheet .ndf'),
  id=f.dataset.id,
  o={
   t:f.querySelector('[aria-selected=true]').dataset.id,
   mm:ndMv(),
   len:$('#nd_len').value.trim(),
   note:$('#nd_note').value.trim(),
   md:$('#nd_md').value.trim(),
   ph:$('#sheet .ndph img')?.src||'',
   c:f.querySelector('.ndc [aria-pressed=true]').dataset.id
  };
  S.ndl=S.ndl||[];
  const q=id&&S.ndl.find(n=>n.id==id);
  q?Object.assign(q,o):S.ndl.push({id:Date.now().toString(36),...o});
  save();
  close();
  render();
  toast(q?'바늘을 고쳤어요':'바늘을 넣었어요')
 },
 ndDel(){
  const id=$('#sheet .ndf').dataset.id;
  S.projects.forEach(p=>{if(p.nd==id)p.nd=''});
  S.ndl=(S.ndl||[]).filter(n=>n.id!=id);
  save();
  close();
  render();
  toast('바늘을 목록에서 뺐어요')
 }
});

// 바늘 색과 바늘통 그림: 넣은 바늘이 통에 콕콕 꽂혀 보인다
const NDC=[['#D9B37C','대나무색'],['#B9BEC6','은색'],['#E8758F','분홍'],['#7FC4B0','민트'],['#6FA3D8','파랑'],['#E9BE4F','노랑'],['#A98BD6','보라'],['#7A5A45','갈색']],
ndCo=n=>NDC.some(c=>c[0]==n.c)?n.c:NDC[0][0];
function ndJar(L){
 const M=L.slice(0,16),n=M.length;
 return`<div class="ndj"><svg viewBox="0 0 320 ${n?212:120}" role="img" aria-label="바늘통"><g transform="translate(0 ${n?0:-92})"><ellipse cx="160" cy="128" rx="62" ry="9" fill="#D7B19E" stroke="#4A2A36" stroke-width="3.200"/>${M.map((q,i)=>{const u=n>1?i/(n-1)-.5:0,x=160+u*88,a=u*50+((i*29)%7-3),len=88+(i*37%5)*8,w=Math.max(2.6,Math.min(7.5,1.8+q.mm*.62)),c=ndCo(q),d=mix(c,'#3a1a28',.38),ln=(p,k=c,ww=w)=>`<path d="${p}" fill="none" stroke="#4A2A36" stroke-width="${ww+2.8}" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${k}" stroke-width="${ww}" stroke-linecap="round"/>`;
 return`<g transform="translate(${x.toFixed(1)} 164) rotate(${a.toFixed(1)})" ${ndUse(q)?'opacity=".26"':''} data-a="ndEd" data-id="${q.id}" role="button" aria-label="${NDK[q.t]||NDK.k} ${esc(q.mm)}mm"><path d="M0 0V${-len-14}" stroke="#000" stroke-opacity="0" stroke-width="20"/>${q.t=='r'?`<path d="M-6-52C-36 ${-len-34} 36 ${-len-34} 6-52" fill="none" stroke="#4A2A36" stroke-width="2.400" stroke-linecap="round"/>${ln('M-6 0V-52')}${ln('M6 0V-52')}`:q.t=='c'?`${ln('M0 0V'+-len)}${ln('M0 '+(-len*.42)+'V'+(-len*.68),d,w+2.2)}${ln(`M0 ${-len}c${(w*1.3).toFixed(1)} ${(-w*.5).toFixed(1)} ${(w*1.2).toFixed(1)} ${(-w*2.3).toFixed(1)} ${(-w*.3).toFixed(1)} ${(-w*2.5).toFixed(1)}`,c,w*.85)}`:`${ln('M0 0V'+-len)}<circle cy="${-len}" r="${(w*.9+1.6).toFixed(1)}" fill="${d}" stroke="#4A2A36" stroke-width="1.400"/>`}</g>`}).join('')}<path d="M98 128a62 9 0 0 0 124 0l-9 66q-1 8-9 8h-88q-8 0-9-8z" fill="#F6DFD0" stroke="#4A2A36" stroke-width="3.200" stroke-linejoin="round"/><path d="M110 150q50 9 100 0" fill="none" stroke="#E7BFAE" stroke-width="5" stroke-linecap="round"/><circle cx="149" cy="171" r="3.400" fill="#3a1a28"/><circle cx="171" cy="171" r="3.400" fill="#3a1a28"/><path d="M154 178q6 6 12 0" fill="none" stroke="#3a1a28" stroke-width="2.400" stroke-linecap="round"/><ellipse cx="139" cy="178" rx="5.500" ry="3.400" fill="#F2A3B0"/><ellipse cx="181" cy="178" rx="5.500" ry="3.400" fill="#F2A3B0"/></g></svg>${L.length>16?`<p class="muted">${L.length-16}개 더 있어요</p>`:''}</div>`
}
Object.assign(A,{ndC(c,e,el){el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b==el))}});

// 작품에 적은 바늘(종류와 mm)과 같은 내 바늘이 있으면 그 색
function ndColP(p){
 if(!p||!p.needle||!(S.ndl||[]).length)return null;
 const m=/([\d.]+)\s*mm/.exec(p.needle);
 if(!m)return null;
 const h=/코바늘|crochet|かぎ針/i.test(p.needle),q=S.ndl.find(n=>n.id==p.nd)||S.ndl.find(n=>(n.t=='c')==h&&+n.mm==+m[1]);
 return q?ndCo(q):null
}

// 작품과 바늘 잇기: 작품 고치기 창에서 내 바늘을 고르면 그 바늘로 뜬다. 다 뜨기 전까지 그 바늘은 '쓰는 중'
const ndFit=(n,s)=>{const m=/([\d.]+)\s*mm/.exec(s||'');return!!m&&+m[1]==+n.mm&&(n.t=='c')==/코바늘|crochet|かぎ針/i.test(s)},
ndKeep=(id,s)=>{const n=(S.ndl||[]).find(q=>q.id==id);return n&&ndFit(n,s)?id:''},
ndUse=n=>S.projects.find(p=>p.nd==n.id&&p.status!='done');
function ndPickP(p){
 const L=S.ndl||[];
 if(!L.length)return'';
 return`<p class="muted ndq">내 바늘통에서</p>${pick('nd',p.nd&&L.some(n=>n.id==p.nd)?p.nd:'',[['','안 고름'],...L.map(n=>{const u=ndUse(n);return[n.id,`<i class="ndd" style="background:${ndCo(n)}"></i>${NDK[n.t]||NDK.k} ${esc(n.mm)}mm${u&&u.id!=p.id?' <small>쓰는 중</small>':''}`]})])}<p class="muted ndq">직접 고르기</p>`
}

// 실 탭 안에서 실 바구니와 바늘통을 바꿔 본다
let ysV='y';
const ysSeg=()=>`<div class="ezt yst" role="tablist">${[['y','실'],['n','바늘']].map(([k,t])=>`<button type="button" role="tab" data-a="ysTab" data-id="${k}" aria-selected="${k==ysV}">${t}</button>`).join('')}</div>`,
ndPage=()=>`<div class="page"><div class="head"><h1>바늘</h1><span class="hb"><button class="btn main" data-a="ndEd">바늘 넣기</button></span></div>${ysSeg()}${ndBox()}${peek('바늘도 많을수록 든든하죠')}</div>`;
Object.assign(A,{ysTab(k){ysV=k=='n'?'n':'y';render()}});

const ndDot=p=>{const c=ndColP(p);return c?`<i class="ndd" style="background:${c}"></i>`:''};

// 설명 글 줄 나누기: 회색 설명 문단에 문장이 둘 넘으면 문장 끝마다 줄을 바꾼다. 사람이 쓴 글과 단추가 든 문단은 건드리지 않는다
const BRK='p.muted,p.ptx,p.sbt,.empty p,#sheet>p:not([class]),.card>p:not([class])';
function brkP(p){
 if(p.dataset.nb||p.style.whiteSpace||p.querySelector('br,button,input,select,textarea,a,img,svg,canvas'))return;
 if(p.textContent.trim().length<40)return;
 const re=/([.?!]["”’)]?)\s+(?=\S)|(。)(?=[^\s。」）)])/g,w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT),L=[];
 while(w.nextNode())L.push(w.currentNode);
 for(const n of L){
  const a=n.nodeValue.replace(re,(m,x,y)=>(x||y)+'\u0001').split('\u0001');
  if(a.length<2)continue;
  const fr=document.createDocumentFragment();
  a.forEach((t,i)=>{if(i)fr.appendChild(document.createElement('br'));fr.appendChild(document.createTextNode(t))});
  n.replaceWith(fr)
 }
}
const brkAll=r=>{if(r.nodeType!=1)return;if(r.matches(BRK))brkP(r);r.querySelectorAll(BRK).forEach(brkP)};
new MutationObserver(M=>{for(const m of M){for(const n of m.addedNodes)brkAll(n);if(m.target.nodeType==1&&m.target.matches(BRK))brkP(m.target)}}).observe(document.documentElement,{childList:true,subtree:true});
brkAll(document.body);
// 페이스 창. 띠, 작품 창의 크게 보기, 달력의 작품 줄에서 연다
Object.assign(A,{
 pcS(id){const p=P(id);if(p&&U(p)!='cm')sheet(pcSheet(p))},
 calU(k){calU=+k;render()},
 pcCal(){close();A.tab('cal');setTimeout(()=>$('#calp')?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}),120)}
});
