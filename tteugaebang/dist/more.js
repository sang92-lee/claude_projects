// 뜨개인들이 자주 찾는 것들: 부위별로 세기, 겉면·안면, 반복 메모, 도안 링크, 뜬 시간 고치기, 지운 작품 되살리기
/* ---------- 부위별로 세기: 한 단을 누르면 전체랑 지금 부위가 같이 올라간다 ---------- */
const ptNow=p=>p?.part&&(p.parts||[]).find(q=>q.id==p.part),ptTx=(p,q)=>`${esc(q.n)} ${q.v}${q.g?'/'+q.g:''}${U(p)}`;
const mGo=(a,id,t,d)=>gon(a,t,d).replace('<button ',`<button data-id="${id}" `);
const PT={toy:['머리','몸통','왼팔','오른팔','왼다리','오른다리'],bag:['바닥','옆면','손잡이'],cloth:['뒤판','앞판','왼쪽 소매','오른쪽 소매','목둘레'],pair:['왼쪽','오른쪽'],hat:['고무단','몸통','코 줄이기'],etc:['시작 부분','가운데','마무리']};
const ptKind=k=>k=='sweater'||k=='vest'?'cloth':k=='sock'||k=='mitten'?'pair':PT[k]?k:'etc';
function ptSheet(id){const p=P(id);if(!p)return;const l=p.parts||[],u=U(p),sg=PT[ptKind(kindOf(p))].filter(n=>!l.some(q=>q.n==n));
 smk('pt',()=>P(id)?ptSheet(id):close()),sheet(`<h2>부위별로 세기</h2><p>${l.length?'지금 뜨는 부위를 골라두면, 한 단 누를 때 전체랑 같이 올라가요.':'앞판, 소매처럼 나눠 뜰 때 부위마다 따로 세어드려요. 전체 단수도 그대로 올라가요.'}</p>
 ${l.length?`<div class="grp ptl">${l.map(q=>`<div class="gr pt${q.id==p.part?' on':''}"><button class="ptn" data-a="ptPick" data-id="${q.id}" data-p="${id}" aria-pressed="${q.id==p.part}"><i></i><span><b>${esc(q.n)}</b><small>${q.g?q.v>=q.g?'다 떴어요':`${q.g-q.v}${u} 남았어요`:q.id==p.part?'지금 뜨는 중':'누르면 이 부위를 세요'}</small></span></button><button class="pts" data-a="ptAdd" data-id="${q.id}" data-p="${id}" data-d="-1" aria-label="${esc(q.n)} 하나 빼기">−</button><button class="ptv" data-a="ptEd" data-id="${q.id}" data-p="${id}" aria-label="${esc(q.n)} 고치기">${q.v}${q.g?`<small>/${q.g}</small>`:''}</button><button class="pts" data-a="ptAdd" data-id="${q.id}" data-p="${id}" data-d="1" aria-label="${esc(q.n)} 하나 더하기">+</button></div>`).join('')}</div>${p.part?`<button class="lk" data-a="ptPick" data-id="" data-p="${id}">부위 없이 전체만 셀게요</button>`:''}`:''}
 <h3>부위 더하기</h3>${sg.length?`<div class="pick">${sg.map(n=>`<button type="button" data-a="ptNew" data-id="${id}" data-n="${n}">${n}</button>`).join('')}</div>`:''}<form data-mf="pt" data-id="${id}"><div class="mrow m2"><label class="f">직접 적기<input name="n" maxlength="14" required placeholder="주머니"></label><button class="btn">추가</button></div></form>`)}
function ptMake(p,n){const q={id:uid(),n,v:0,g:0};(p.parts||=[]).push(q);if(!ptNow(p))p.part=q.id;save();panel();hap('ok');ptSheet(p.id)}
// 단이 오르내릴 때 지금 부위도 같이
const _bump=bump;bump=function(p,d){const b=p?.rows,q=ptNow(p),v=q?.v;if(q)q.v=Math.max(0,Math.round((q.v+d)*10)/10);_bump(p,d);if(q&&p.rows==b){q.v=v;panel()}else if(q&&d>0&&q.g&&v<q.g&&q.v>=q.g){hap('win');setTimeout(()=>toast(`${q.n} 다 떴어요! 다음 부위를 골라주세요`),900)}};
/* ---------- 겉면·안면 ---------- */
const sideOf=p=>p?.side&&U(p)=='단'?((p.rows+1)%2==(p.side==1?1:0)?'겉면':'안면'):'';
/* ---------- 작품 창에 더하는 것 ---------- */
const lkName=u=>{try{const h=new URL(u).hostname.replace(/^www\.|^m\./,'');return/youtu/.test(h)?'유튜브 영상':/blog\.naver/.test(h)?'네이버 블로그':/ravelry/.test(h)?'라벨리 도안':/instagram/.test(h)?'인스타그램':/pinterest|pin\.it/.test(h)?'핀터레스트':h}catch(e){return'링크'}};
const lkUrl=u=>{u=(u||'').trim();if(!u)return'';if(!/^https?:\/\//i.test(u))u='https://'+u;try{const x=new URL(u);return/^https?:$/.test(x.protocol)&&/\../.test(x.hostname)?x.href.slice(0,600):''}catch(e){return''}};
const ptRow=p=>`<div class="grp mrg">${mGo('ptS',p.id,'부위별로 세기',ptNow(p)?'지금 '+ptTx(p,ptNow(p)):p.parts.map(q=>esc(q.n)).join(', '))}</div>`;
const moreTop=p=>`<div class="mrg">${p.parts?.length?'':mGo('ptS',p.id,'부위별로 세기','앞판, 소매처럼 나눠서 셀 때')}${U(p)=='단'?mGo('sideS',p.id,'겉면, 안면 알려주기',p.side?`다음 단은 ${sideOf(p)}이에요`:'이번 단이 어느 면인지 헷갈릴 때'):''}</div>`;
const lkRows=p=>(p.links||[]).map((l,i)=>`<div class="ml lnk"><button class="lko" data-a="lkGo" data-id="${p.id}" data-i="${i}"><b>${esc(l.t||lkName(l.u))}</b><small>${esc(l.u.replace(/^https?:\/\/(www\.)?/,'').slice(0,46))}</small></button><button data-a="lkDel" data-id="${p.id}" data-i="${i}" aria-label="${esc(l.t||lkName(l.u))} 링크 지우기">×</button></div>`).join('');
const lkForm=p=>`<form data-mf="lk" data-id="${p.id}"><div class="mrow m2"><label class="f">주소 붙여넣기<input name="u" inputmode="url" autocapitalize="off" autocomplete="off" required maxlength="600" placeholder="youtube.com/…"></label><button class="btn">추가</button></div></form>`;
/* ---------- 몇 단마다 되풀이하는 메모 ---------- */
function rmSheet(id){const p=P(id);if(!p)return;const u=U(p),f=(n,t,v,ph)=>`<label class="f">${t}<input name="${n}" type="number" inputmode="numeric" min="0" max="99999" value="${v}" placeholder="${ph}"></label>`;sheet(`<h2>되풀이 메모</h2><p>소매나 모자처럼 몇 ${u}마다 코가 바뀔 때, 한 번만 적으면 때맞춰 하나씩 알려드려요.</p><form data-mf="rm" data-id="${id}"><p class="pl">할 일</p><div class="pick seg" data-rm="d">${[['-','코 줄이기'],['+','코 늘리기'],['','다른 일']].map(([v,t],i)=>`<button type="button" data-a="rmD" data-v="${v}" aria-pressed="${!i}">${t}</button>`).join('')}</div><input type="hidden" name="d" value="-"><label class="f" id="rmT" hidden>적을 말<input name="t" maxlength="40" placeholder="꽈배기 돌리기"></label>
 <div class="two">${f('s',`첫 번째는 몇 ${u}에`,Math.round(p.rows)+6,'6')}${f('e',`몇 ${u}마다`,6,'6')}</div><div class="two">${f('n','몇 번',5,'5')}<span id="rmK">${f('k','한 번에 몇 코',2,'2')}</span></div><div id="rmC">${f('c','지금 몇 코예요? 적으면 남는 코도 알려드려요','','96')}</div><p id="rmO" class="rmo" role="status"></p><button class="btn main wd">이대로 넣기</button></form>`);rmOut()}
function rmList(f){const g=n=>Math.floor(+f.elements.namedItem(n).value||0),d=f.d.value,t=d=='-'?'코 줄이기':d=='+'?'코 늘리기':f.t.value.trim(),n=Math.min(60,g('n')),e=g('e'),s=g('s');let c=g('c');const o=[];if(s<1||n<1||(n>1&&e<1)||!t)return o;for(let i=0;i<n;i++){let x=t;if(d){x=`${g('k')}${t.replace('코 ','코 ')}`;if(c){c+=(d=='-'?-1:1)*g('k');if(c<1)break;x+=`, 그러면 ${c}코`}}if(n>1)x+=` (${i+1}/${n})`;o.push({row:s+i*e,text:x.slice(0,60)})}return o}
function rmOut(){const f=$('#sheet form[data-mf=rm]');if(!f)return;const l=rmList(f),u=U(P(f.dataset.id));$('#rmO').innerHTML=l.length?`<b>${l[0].row}${u}</b> ${esc(l[0].text)}${l.length>1?`<br>${l.length>2?'… ':''}<b>${l.at(-1).row}${u}</b> ${esc(l.at(-1).text)}`:''}`:'빈칸을 채우면 어떻게 알려드릴지 여기에 보여요.'}
document.addEventListener('input',e=>{if(e.target.closest?.('form[data-mf=rm]'))rmOut()});
/* ---------- 지운 작품은 30일 동안 남겨둔다 ---------- */
const BIN=30*864e5,binLeft=p=>Math.max(1,Math.ceil((p.del+BIN-Date.now())/864e5));
async function binDrop(p){for(const g of p.pages||[]){await del('blob',g.b);await del('kv','st:'+g.b)}for(const b of p.photos||[])await del('blob',b);if(p.pic)await del('blob',p.pic)}
async function binClean(){const o=(S.bin||[]).filter(p=>Date.now()-p.del>BIN);if(!o.length)return;S.bin=S.bin.filter(p=>!o.includes(p));save();for(const p of o)await binDrop(p)}
const binRow=()=>S.bin?.length?`<button class="lk binl" data-a="binS">지운 작품 ${S.bin.length}개</button>`:'';
function binSheet(){smk('bin',binSheet),sheet(`<h2>지운 작품</h2><p>지운 날부터 30일 동안 여기 있어요. 그 뒤에는 완전히 사라져요.</p><div class="grp">${(S.bin||[]).map(p=>`<div class="gr bnr">${workSvg(kindOf(p),hex(p.color||YCOL[0]))}<span><b>${esc(p.name)}</b><small>${p.rows}${U(p)}, ${binLeft(p)}일 남음</small></span><button class="btn" data-a="binUp" data-id="${p.id}">되살리기</button><button class="binx" data-a="binX" data-id="${p.id}" aria-label="${esc(p.name)} 완전히 지우기">×</button></div>`).join('')||'<div class="gr"><span>비어 있어요.</span></div>'}</div>`)}
/* ---------- 뜬 시간 고치기: 켜 둔 채 잊은 시간을 날짜별로 뺀다. 작품의 합계와 달력이 같이 바뀐다 ---------- */
let TC=null;
// old: 날짜별로 나눠 적기 전의 기록
const tcSum=id=>Object.values(S.days).reduce((a,x)=>a+(x?.w?.[id]?.s||0),0),tcMin=(id,k)=>Math.floor((k=='old'?Math.max(0,(P(id)?.sec||0)-tcSum(id)):dayN(k).L.find(q=>q[0]==id)?.[1].s||0)/60),
 tcNow=()=>TC.e[TC.id+'|'+TC.k]??tcMin(TC.id,TC.k),
 tcDays=id=>[...new Set([...Object.keys(S.days),dk()])].filter(k=>k<=dk()&&tcMin(id,k)>0).sort().reverse().slice(0,14).concat(tcMin(id,'old')>0?['old']:[]);
function tcPut(p,k,D){const now=Date.now(),t=S.timer;p.se=now;if(k=='old'){p.sec=Math.max(0,(p.sec||0)+D);return}
 if(t?.pid==p.id){if(D<0&&k==dk()&&dk(t.start)==k&&(now-t.start)/1000>=-D){t.start-=D*1000;t.last=Math.max(t.last,t.start);t.brk=Math.max(t.brk||0,t.start);return}bank(now);t.start=now}
 const x=day(k),w=dayP(k,p),over=tcSum(p.id)>(p.sec||0)+60,s=Math.max(0,w.s+D),d=s-w.s;w.s=s;x.sec=Math.max(0,(x.sec||0)+d);w.e=x.e=now;p.sec=over&&d<0?Math.min(p.sec||0,tcSum(p.id)):Math.max(0,(p.sec||0)+d)}
const tcL=k=>k=='old'?'예전 기록':k==dk()?'오늘':k==dk(Date.now()-864e5)?'어제':dayTxt(k).replace(/ [^ ]+$/,'');
const tcM=t=>hm(t).replace(/(\D)0\D+$/,'$1').trim();
function tcH(){const{id,k,w,f}=TC,L=f=='c'?[k]:[...new Set([k,...tcDays(id)])].sort((a,b)=>a=='old'?1:b=='old'?-1:a<b?1:-1),v=tcNow(),b=tcMin(id,k),B=(d,t)=>`<button type="button" data-a="tcD" data-id="${d}" ${d<0&&!v?'disabled':''}>${t}</button>`;
 return`${w.length>1?`<p class="pl">작품</p><div class="pick">${w.map(i=>`<button type="button" data-a="tcI" data-id="${i}" aria-pressed="${i==id}">${esc(P(i).name)}</button>`).join('')}</div>`:''}<p class="pl">언제</p><div class="pick">${L.map(q=>`<button type="button" data-a="tcK" data-id="${q}" aria-pressed="${q==k}">${tcL(q)}</button>`).join('')}</div>
 <div class="tcv" aria-live="polite"><b>${tcM(v*60)}</b><small>${v==b?k=='old'?'날짜별로 나눠 적기 전 시간이에요':'지금 적힌 시간이에요':v<b?`${tcM(b*60)}에서 ${tcM((b-v)*60)} 뺐어요`:`${tcM(b*60)}에 ${tcM((v-b)*60)} 더했어요`}</small></div>
 <div class="tcb">${B(-60,'−1시간')}${B(-10,'−10분')}${B(-1,'−1분')}${B(60,'+1시간')}${B(10,'+10분')}${B(1,'+1분')}</div><button type="button" class="tcl" data-a="tcD" data-id="0" ${v?'':'style="visibility:hidden"'}>이 시간 모두 빼기</button><button type="button" class="btn main wd" data-a="tcOk">저장</button>`}
function tcR(){const e=$('#tc');if(e)e.innerHTML=tcH()}
Object.assign(A,{ptS:id=>ptSheet(id),ptNew(id,e,el){ptMake(P(id),el.dataset.n)},ptPick(i,e,el){const p=P(el.dataset.p);p.part=p.part==i?'':i;save();panel();hap('tick');ptSheet(p.id)},ptAdd(i,e,el){const p=P(el.dataset.p),q=p.parts.find(q=>q.id==i),d=+el.dataset.d;if(q.v+d<0)return;q.v+=d;hap(d>0?'row':'back');save();panel();ptSheet(p.id)},
 ptEd(i,e,el){const p=P(el.dataset.p),q=p.parts.find(q=>q.id==i);sheet(`<h2>${esc(q.n)}</h2><form data-mf="pe" data-id="${p.id}" data-q="${i}"><label class="f">이름<input name="n" maxlength="14" required value="${esc(q.n)}"></label><p class="pl">지금까지 뜬 ${U(p)}</p>${step('v',q.v,1)}<p class="pl">목표 <small>없으면 비워두세요</small></p>${step('g',q.g,5)}<button class="btn main wd">저장</button><button type="button" class="btn bad wd" style="margin-top:10px" data-a="ptDel" data-id="${i}" data-p="${p.id}">이 부위 지우기</button></form>`)},
 ptDel(i,e,el){const p=P(el.dataset.p);p.parts=p.parts.filter(q=>q.id!=i);if(p.part==i)p.part='';save();panel();ptSheet(p.id)},
 sideS(id){const p=P(id);sheet(`<h2>겉면, 안면 알려주기</h2><p>지금 ${p.rows}단까지 떴으니 다음은 ${p.rows+1}단이에요. 이제 뜰 단은 어느 면이에요?</p><div class="pick seg">${[['겉면'],['안면'],['','안 볼래요']].map(([v,t])=>`<button data-a="sideV" data-id="${id}" data-v="${v}" aria-pressed="${sideOf(p)==v}">${t||v}</button>`).join('')}</div><p class="muted">첫 화면 단수 위에 "다음 단은 겉면"처럼 보여드려요. 원통으로 뜰 때는 늘 겉면이라 필요 없어요.</p>`)},
 sideV(id,e,el){const p=P(id),v=el.dataset.v;p.side=v?((p.rows+1)%2==1)==(v=='겉면')?1:2:0;save();hap('ok');panel();openP(id)},
 lkGo(id,e,el){const l=P(id).links[+el.dataset.i],u=l&&lkUrl(l.u);if(u)window.open(u,'_blank','noopener,noreferrer')},lkDel(id,e,el){P(id).links.splice(+el.dataset.i,1);save();keepS(()=>openP(id))},
 rmS:id=>rmSheet(id),rmD(_,e,el){const f=el.closest('form'),v=el.dataset.v;f.d.value=v;el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b==el));$('#rmT').hidden=!!v;$('#rmK').hidden=$('#rmC').hidden=!v;hap('tick');rmOut()},
 secS(id,e,el){const k=el?.dataset.k;TC={id,k:k||(tcMin(id,dk())||!tcDays(id).length?dk():tcDays(id)[0]),e:{},f:k?'c':el?.dataset.r?'r':'p',w:k?dayN(k).L.filter(([i,v])=>P(i)&&v.s>=60).map(q=>q[0]):[id]};
  sheet(`<h2>뜬 시간 고치기</h2><p>잘못 켜 둔 시간을 빼 주세요. 달력 기록도 같이 바뀌어요.</p><div id="tc">${tcH()}</div>`)},
 tcI(id){TC.id=id;tcR()},tcK(k){TC.k=k;tcR()},tcD(d){const q=TC.id+'|'+TC.k,v=tcNow(),n=d=='0'?0:Math.max(0,Math.min(TC.k=='old'?6e5:1440,v+ +d));TC.e[q]=n;hap('tick');tcR()},
 tcOk(){let ch=0,off=0;for(const q in TC.e){const[i,k]=q.split('|'),b=tcMin(i,k),d=TC.e[q]-b;if(d&&P(i)){tcPut(P(i),k,d*60);ch++;off+=d}}const{id,f}=TC;TC=null;if(ch){save();twSoon();tmNote()}hap('ok');
  if(f=='r'){render();const s=dayN(dk()).L.find(q=>q[0]==id)?.[1].s||0;rowsSheet('얼마나 떴어요?',s>=60?`오늘 ${tcM(s)} 떴어요.`:'단수만 적고 푹 쉬어요.')}else if(f=='c'){close();render()}else openP(id);
  toast(!ch?'바뀐 시간이 없어요':off<0?`${tcM(-off*60)} 뺐어요`:'뜬 시간을 고쳤어요')},
 binS:binSheet,async binUp(id){const p=(S.bin||[]).find(p=>p.id==id);if(!p)return;S.bin=S.bin.filter(q=>q!=p);delete p.del;S.projects.unshift(p);if(!S.cur&&p.status=='ing')S.cur=p.id;save();close();render();hap('ok');toast(`${p.name}, 다시 돌아왔어요`)},
 binX(id){const p=S.bin.find(p=>p.id==id);confirmSheet('완전히 지울까요?',`${esc(p.name)}의 단수, 도안, 사진이 모두 사라지고 되돌릴 수 없어요.`,'binX2',id)},async binX2(id){const p=S.bin.find(p=>p.id==id);if(!p)return;S.bin=S.bin.filter(q=>q!=p);save();S.bin.length?binSheet():close();render();await binDrop(p)},
 delP(id){confirmSheet('작품을 지울까요?',`${esc(P(id).name)}, 치워둘까요? 30일 안에는 작품 탭 맨 아래 '지운 작품'에서 되살릴 수 있어요.`,'delP2',id)},
 async delP2(id){const p=P(id);if(!p)return;if(S.timer?.pid==id)commit();S.projects=S.projects.filter(x=>x.id!=id);(S.bin||=[]).unshift({...p,del:Date.now()});if(S.cur==id)S.cur=S.projects.find(x=>x.status=='ing')?.id||null;save();close();render();toast('지웠어요. 30일 안에는 되살릴 수 있어요')}});
// 창을 다시 그려도 보던 자리에 그대로
const keepS=f=>{const s=$('#sheet').scrollTop;f();$('#sheet').scrollTop=s};
document.addEventListener('submit',e=>{const f=e.target,k=f.dataset?.mf;if(!k)return;e.preventDefault();const d=Object.fromEntries(new FormData(f)),p=P(f.dataset.id),n=x=>Math.max(0,Math.floor(+x||0));if(!p)return;
 if(k=='pt'&&d.n.trim())ptMake(p,d.n.trim());
 if(k=='pe'){const q=p.parts.find(q=>q.id==f.dataset.q);Object.assign(q,{n:d.n.trim()||q.n,v:n(d.v),g:n(d.g)});save();panel();hap('ok');ptSheet(p.id)}
 if(k=='lk'){const u=lkUrl(d.u);if(!u)return toast('주소를 다시 봐주세요. youtube.com처럼 점이 들어가야 해요');(p.links||=[]).push({u});save();hap('ok');keepS(()=>openP(p.id))}
 if(k=='rm'){const l=rmList(f);if(!l.length)return toast('빈칸을 마저 채워주세요');(p.marks||=[]).push(...l);save();panel();hap('ok');openP(p.id);toast(`메모 ${l.length}개를 넣었어요`)}
});
// 안드로이드 앱(위젯이 되는 판) 받기
Object.assign(A,{apk(){sheet(`<h2>안드로이드 앱 받기</h2><p>홈 화면 위젯과 '뜨는 중' 시계가 되는 앱이에요. 안드로이드에서는 이 앱 하나만 쓰면 돼요.</p><div class="grp"><div class="gr"><b>1. 받은 파일을 눌러 설치해요</b><small>폰이 "출처를 알 수 없는 앱"이라고 물어보면, 이 브라우저만 허용해 주세요.</small></div><div class="gr"><b>2. 앱에서 로그인해요</b><small>${S.acct?`${esc(S.acct)} 계정으로 로그인하면 지금 기록이 그대로 옮겨져요.`:'먼저 여기서 계정을 만들어두면 지금 기록이 그대로 옮겨져요.'}</small></div><div class="gr"><b>3. 설정에서 위젯을 놓아요</b><small>앱을 안 열고도 홈 화면에서 한 단을 적어요.</small></div></div><a class="btn main wd" href="tteusup.apk" download>앱 파일 받기 (1.8MB)</a>`)}});
binClean();

// 내 바늘: 가진 바늘을 적어 둔다. 같은 바늘을 또 사지 않게
const NDK={k:'대바늘',r:'줄바늘',c:'코바늘'};
const ndBox=()=>{const L=(S.ndl||[]).slice().sort((a,b)=>'krc'.indexOf(a.t)-'krc'.indexOf(b.t)||a.mm-b.mm);return`<div class="ndh"><h2>바늘</h2><button class="btn" data-a="ndEd">바늘 넣기</button></div>${L.length?`<div class="ndls">${L.map(n=>`<button data-a="ndEd" data-id="${n.id}"><b>${NDK[n.t]||NDK.k} ${esc(n.mm)}mm</b>${n.len||n.note?`<small>${[n.len,n.note].filter(Boolean).map(esc).join(', ')}</small>`:''}</button>`).join('')}</div>`:'<p class="muted ndp0">가진 바늘을 적어 두면 같은 바늘을 또 사지 않아요.</p>'}`};
function ndSheet(id){const n=(S.ndl||[]).find(q=>q.id==id)||{t:'k',mm:'4'};smk('nd',()=>ndSheet(id));sheet(`<h2>${id?'바늘 고치기':'바늘 넣기'}</h2><div class="ndf" data-id="${id||''}"><div class="ezt" role="tablist" aria-label="바늘 종류">${Object.entries(NDK).map(([k,v])=>`<button type="button" role="tab" data-a="ndK" data-id="${k}" aria-selected="${k==n.t}">${v}</button>`).join('')}</div><label class="ndl1"><span>굵기</span><select id="nd_mm">${NDL.map(r=>`<option value="${r[0]}" ${r[0]==n.mm?'selected':''}>${r[0]}mm</option>`).join('')}</select></label><label class="ndl1"><span>길이</span><input id="nd_len" maxlength="12" value="${esc(n.len||'')}" placeholder="80cm" autocomplete="off"></label><label class="ndl1"><span>메모</span><input id="nd_note" maxlength="30" value="${esc(n.note||'')}" placeholder="대나무, 두 벌" autocomplete="off"></label></div><button class="btn main wd" data-a="ndSave">저장</button>${id?'<button class="btn wd" data-a="ndDel">목록에서 빼기</button>':''}`)}
Object.assign(A,{ndEd(id){ndSheet(id)},ndK(k,e,el){el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b==el))},
 ndSave(){const f=$('#sheet .ndf'),id=f.dataset.id,o={t:f.querySelector('[aria-selected=true]').dataset.id,mm:$('#nd_mm').value,len:$('#nd_len').value.trim(),note:$('#nd_note').value.trim()};S.ndl=S.ndl||[];const q=id&&S.ndl.find(n=>n.id==id);q?Object.assign(q,o):S.ndl.push({id:Date.now().toString(36),...o});save();close();render();toast(q?'바늘을 고쳤어요':'바늘을 넣었어요')},
 ndDel(){const id=$('#sheet .ndf').dataset.id;S.ndl=(S.ndl||[]).filter(n=>n.id!=id);save();close();render();toast('바늘을 목록에서 뺐어요')}});
