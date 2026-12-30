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
 return`${w.length>1?`<p class="pl">작품</p><div class="pick">${w.map(i=>`<button type="button" data-a="tcI" data-id="${i}" aria-pressed="${i==id}">${esc(P(i).name)}</button>`).join('')}</div>`:''}<p class="pl">언제</p><div class="pick">${L.map(q=>`<button type="button" data-a="tcK" data-id="${q}" aria-pressed="${q==k}">${tcL(q)}</button>`).join('')}</div>
 <div class="tcv" aria-live="polite"><b>${tcM(v*60)}</b><small>${v==b?k=='old'?'날짜별로 나눠 적기 전 시간이에요':'지금 적힌 시간이에요':v<b?`${tcM(b*60)}에서 ${tcM((b-v)*60)} 뺐어요`:`${tcM(b*60)}에 ${tcM((v-b)*60)} 더했어요`}</small></div>
 <div class="tcb">${B(-60,'−1시간')}${B(-10,'−10분')}${B(-1,'−1분')}${B(60,'+1시간')}${B(10,'+10분')}${B(1,'+1분')}</div><button type="button" class="tcl" data-a="tcD" data-id="0" ${v?'':'style="visibility:hidden"'}>이 시간 모두 빼기</button><button type="button" class="btn main wd" data-a="tcOk">저장</button>`
}
function tcR(){const e=$('#tc');if(e)e.innerHTML=tcH()}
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
  sheet(`<h2>뜬 시간 고치기</h2><p>잘못 켜 둔 시간을 빼 주세요. 달력 기록도 같이 바뀌어요.</p><div id="tc">${tcH()}</div>`)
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
 apk(){
  sheet(`<h2>안드로이드 앱 받기</h2><p>홈 화면 위젯, 말로 세기, 화면 끄고 세기, 알람이 되는 앱이에요. 안드로이드에서는 이 앱 하나만 쓰면 돼요.</p><div class="grp"><div class="gr"><b>${window.TteuNative?"":"1. "}받은 파일을 눌러 설치해요</b><small>폰이 "출처를 알 수 없는 앱"이라고 물어보면, 이 브라우저만 허용해 주세요.</small></div>${window.TteuNative?"":`<div class="gr"><b>2. 앱에서 로그인해요</b><small>${S.acct?`${esc(S.acct)} 계정으로 로그인하면 지금 기록이 그대로 옮겨져요.`:'먼저 여기서 계정을 만들어두면 지금 기록이 그대로 옮겨져요.'}</small></div><div class="gr"><b>3. 설정에서 위젯을 놓아요</b><small>앱을 안 열고도 홈 화면에서 한 단을 적어요.</small></div>`}</div>${window.TteuNative?`<p class="muted">누르면 폰의 인터넷 창이 열리고 거기서 받아져요. 받은 파일을 눌러 설치하면 지금 앱 위에 덮어써져요. 기록은 그대로예요.</p><a class="btn main wd" href="/get/tteusup.apk">앱 파일 받기 (1.8MB)</a>`:'<a class="btn main wd" href="tteusup.apk" download>앱 파일 받기 (1.8MB)</a>'}`)
 }
});
setTimeout(binClean,5000);

// 내 바늘: 가진 바늘을 적어 둔다. 같은 바늘을 또 사지 않게
const NDK={k:'대바늘',r:'줄바늘',c:'코바늘'};
const ndBox=()=>{
 const L=(S.ndl||[]).slice().sort((a,b)=>'krc'.indexOf(a.t)-'krc'.indexOf(b.t)||a.mm-b.mm);
 return`${ndJar(L)}${L.length?`<p class="muted ptx">바늘 ${L.length}개예요. 누르면 고칠 수 있어요.</p>`:''}${L.length?`<div class="ndls">${L.map(n=>`<button data-a="ndEd" data-id="${n.id}"><b><i class="ndd" style="background:${ndCo(n)}"></i>${NDK[n.t]||NDK.k} ${esc(n.mm)}mm</b>${n.len||n.note?`<small>${[n.len,n.note].filter(Boolean).map(esc).join(', ')}</small>`:''}${ndUse(n)?`<small class="ndu">${esc(ndUse(n).name)} 뜨는 중</small>`:''}</button>`).join('')}</div>`:'<p class="muted ndp0">가진 바늘을 적어 두면 같은 바늘을 또 사지 않아요.</p>'}`
};
function ndSheet(id){
 const n=(S.ndl||[]).find(q=>q.id==id)||{t:'k',mm:'4'};
 smk('nd',()=>ndSheet(id));
 sheet(`<h2>${id?'바늘 고치기':'바늘 넣기'}</h2><div class="ndf" data-id="${id||''}"><div class="ezt" role="tablist" aria-label="바늘 종류">${Object.entries(NDK).map(([k,v])=>`<button type="button" role="tab" data-a="ndK" data-id="${k}" aria-selected="${k==n.t}">${v}</button>`).join('')}</div><label class="ndl1"><span>굵기</span><select id="nd_mm">${NDL.map(r=>`<option value="${r[0]}" ${r[0]==n.mm?'selected':''}>${r[0]}mm</option>`).join('')}</select></label><label class="ndl1"><span>길이</span><input id="nd_len" maxlength="12" value="${esc(n.len||'')}" placeholder="80cm" autocomplete="off"></label><label class="ndl1"><span>메모</span><input id="nd_note" maxlength="30" value="${esc(n.note||'')}" placeholder="대나무, 두 벌" autocomplete="off"></label><div class="ndl1"><span>색</span><div class="ndc">${NDC.map(([c,nm])=>`<button type="button" data-a="ndC" data-id="${c}" aria-pressed="${c==ndCo(n)}" aria-label="${nm}" style="background:${c}"></button>`).join('')}</div></div></div><button class="btn main wd" data-a="ndSave">저장</button>${id?'<button class="btn wd" data-a="ndDel">목록에서 빼기</button>':''}`)
}
Object.assign(A,{
 ndEd(id){ndSheet(id)},
 ndK(k,e,el){el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b==el))},
 ndSave(){
  const f=$('#sheet .ndf'),
  id=f.dataset.id,
  o={
   t:f.querySelector('[aria-selected=true]').dataset.id,
   mm:$('#nd_mm').value,
   len:$('#nd_len').value.trim(),
   note:$('#nd_note').value.trim(),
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
