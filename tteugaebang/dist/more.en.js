// 뜨개인들이 자주 찾는 것들: 부위별로 세기, 겉면·안면, 반복 메모, 도안 링크, 뜬 시간 고치기, 지운 작품 되살리기
/* ---------- 부위별로 세기: 한 단을 누르면 전체랑 지금 부위가 같이 올라간다 ---------- */
const ptNow=p=>p?.part&&(p.parts||[]).find(q=>q.id==p.part),ptTx=(p,q)=>`${esc(q.n)} ${q.v}${q.g?'/'+q.g:''}${U(p)}`;
const mGo=(a,id,t,d)=>gon(a,t,d).replace('<button ',`<button data-id="${id}" `);
const PT={
 toy:['Head','Body','Left arm','Right arm','Left leg','Right leg'],
 bag:['Base','Sides','Handle'],
 cloth:['Back','Front','Left sleeve','Right sleeve','Neckline'],
 pair:['Left','Right'],
 hat:['Ribbing','Body',' Decreases'],
 etc:['Start','Middle','Finishing']
};
const ptKind=k=>k=='sweater'||k=='vest'?'cloth':k=='sock'||k=='mitten'?'pair':PT[k]?k:'etc';
function ptSheet(id){
 const p=P(id);
 if(!p)return;
 const l=p.parts||[],u=U(p),sg=PT[ptKind(kindOf(p))].filter(n=>!l.some(q=>q.n==n));
 smk('pt',()=>P(id)?ptSheet(id):close()),sheet(`<h2>Count by part</h2><p>${l.length?'Choose the part you\'re knitting, and each row you tap counts toward both the part and the whole.':'When you knit in parts, like fronts and sleeves, each one gets its own count. The total keeps going up too.'}</p>
 ${l.length?`<div class="grp ptl">${l.map(q=>`<div class="gr pt${q.id==p.part?' on':''}"><button class="ptn" data-a="ptPick" data-id="${q.id}" data-p="${id}" aria-pressed="${q.id==p.part}"><i></i><span><b>${esc(q.n)}</b><small>${q.g?q.v>=q.g?'All done':`${r1(q.g-q.v)}${u} to go`:q.id==p.part?'Knitting now':'Tap to count this part'}</small></span></button><button class="pts" data-a="ptAdd" data-id="${q.id}" data-p="${id}" data-d="-1" aria-label="Remove one from ${esc(q.n)}">−</button><button class="ptv" data-a="ptEd" data-id="${q.id}" data-p="${id}" aria-label="Edit ${esc(q.n)}">${q.v}${q.g?`<small>/${q.g}</small>`:''}</button><button class="pts" data-a="ptAdd" data-id="${q.id}" data-p="${id}" data-d="1" aria-label="Add one to ${esc(q.n)}">+</button></div>`).join('')}</div>${p.part?`<button type="button" class="lkp" data-a="ptPick" data-id="" data-p="${id}">Just count the whole thing</button>`:''}`:''}
 <h3>Add a part</h3>${sg.length?`<div class="pick">${sg.map(n=>`<button type="button" data-a="ptNew" data-id="${id}" data-n="${n}">${n}</button>`).join('')}</div>`:''}<form data-mf="pt" data-id="${id}"><div class="mrow m2"><label class="f">Type it in<input name="n" maxlength="14" required placeholder="Pocket"></label><button class="btn">Add</button></div></form>`)
}
function ptMake(p,n){const q={id:uid(),n,v:0,g:0};(p.parts||=[]).push(q);if(!ptNow(p))p.part=q.id;save();panel();hap('ok');ptSheet(p.id)}
// 단이 오르내릴 때 지금 부위도 같이
const _bump=bump;
bump=function(p,d){
 const b=p?.rows,q=ptNow(p),v=q?.v;
 if(q)q.v=Math.max(0,Math.round((q.v+d)*10)/10);
 _bump(p,d);
 if(q&&p.rows==b){q.v=v;panel()}else if(q&&d>0&&q.g&&v<q.g&&q.v>=q.g){hap('win');setTimeout(()=>toast(`${q.n} is done! Please pick the next part`),900)}
};
/* ---------- 겉면·안면 ---------- */
const sideOf=p=>p?.side&&U(p)==' rows'?((p.rows+1)%2==(p.side==1?1:0)?'Right side':'Wrong side'):'';
/* ---------- 작품 창에 더하는 것 ---------- */
const lkName=u=>{
 try{
  const h=new URL(u).hostname.replace(/^www\.|^m\./,'');
  return/youtu/.test(h)?'YouTube video':/blog\.naver/.test(h)?'Naver Blog':/ravelry/.test(h)?'Ravelry pattern':/instagram/.test(h)?'Instagram':/pinterest|pin\.it/.test(h)?'Pinterest':h
 }catch(e){return'Link'}
};
const lkUrl=u=>{
 u=(u||'').trim();
 if(!u)return'';
 if(!/^https?:\/\//i.test(u))u='https://'+u;
 try{const x=new URL(u);return/^https?:$/.test(x.protocol)&&/\../.test(x.hostname)?x.href.slice(0,600):''}catch(e){return''}
};
const ptRow=p=>`<div class="grp mrg">${mGo('ptS',p.id,'Count by part',ptNow(p)?'Now '+ptTx(p,ptNow(p)):p.parts.map(q=>esc(q.n)).join(', '))}</div>`;
const moreTop=p=>`<div class="mrg">${p.parts?.length?'':mGo('ptS',p.id,'Count by part','For counting fronts, sleeves, and so on separately')}${U(p)==' rows'?mGo('sideS',p.id,'Show right or wrong side',p.side?`Next row: ${sideOf(p)}`:'When you lose track of which side you\'re on'):''}</div>`;
const lkRows=p=>(p.links||[]).map((l,i)=>`<div class="ml lnk"><button class="lko" data-a="lkGo" data-id="${p.id}" data-i="${i}"><b>${esc(l.t||lkName(l.u))}</b><small>${esc(l.u.replace(/^https?:\/\/(www\.)?/,'').slice(0,46))}</small></button><button data-a="lkDel" data-id="${p.id}" data-i="${i}" aria-label="Delete ${esc(l.t||lkName(l.u))} link">×</button></div>`).join('');
const lkForm=p=>`<form data-mf="lk" data-id="${p.id}"><div class="mrow m2"><label class="f">Paste a link<input name="u" inputmode="url" autocapitalize="off" autocomplete="off" required maxlength="600" placeholder="youtube.com/…"></label><button class="btn">Add</button></div></form>`;
/* ---------- 몇 단마다 되풀이하는 메모 ---------- */
function rmSheet(id){
 const p=P(id);
 if(!p)return;
 const u=U(p),
 f=(n,t,v,ph)=>`<label class="f">${t}<input name="${n}" type="number" inputmode="numeric" min="0" max="99999" value="${v}" placeholder="${ph}"></label>`;
 sheet(`<h2>Repeating note</h2><p>When the stitch count changes every few ${u}, as with sleeves or hats, just write it once and we'll remind you each time.</p><form data-mf="rm" data-id="${id}">${mkSel(p)}<p class="pl">To do</p><div class="pick seg" data-rm="d">${[['-',' Decreases'],['+',' Increases'],['','Something else']].map(([v,t],i)=>`<button type="button" data-a="rmD" data-v="${v}" aria-pressed="${!i}">${t}</button>`).join('')}</div><input type="hidden" name="d" value="-"><label class="f" id="rmT" hidden>Note<input name="t" maxlength="40" placeholder="Turn the cable"></label>
 <div class="two">${f('s',`First at (in ${u})`,Math.round(ptNow(p)?ptNow(p).v:p.rows)+6,'6')}${f('e',`Repeat every (in ${u})`,6,'6')}</div><div class="two">${f('n','How many times',5,'5')}<span id="rmK">${f('k','Stitches each time',2,'2')}</span></div><div id="rmC">${f('c','How many stitches now? Fill this in to see what\'s left','','96')}</div><p id="rmO" class="rmo" role="status"></p><button class="btn main wd">Add these</button></form>`);
 rmOut()
}
function rmList(f){
 const g=n=>Math.floor(+f.elements.namedItem(n).value||0),
 d=f.d.value,
 t=d=='-'?' Decreases':d=='+'?' Increases':f.t.value.trim(),
 n=Math.min(60,g('n')),
 e=g('e'),
 s=g('s'),
 pt=f.pt?.value||'';
 let c=g('c');
 const o=[];
 if(s<1||n<1||(n>1&&e<1)||!t||d&&g('k')<1)return o;
 for(let i=0;i<n;i++){
  let x=t;
  if(d){x=`${g('k')}${t.replace(' sts ',' sts ')}`;if(c){c+=(d=='-'?-1:1)*g('k');if(c<1)break;x+=`, then ${c} sts`}}
  if(n>1)x+=` (${i+1}/${n})`;
  o.push({row:s+i*e,text:x.slice(0,60),...(pt?{pt}:{})})
 }
 return o
}
function rmOut(){
 const f=$('#sheet form[data-mf=rm]');
 if(!f)return;
 const p=P(f.dataset.id),l=rmList(f);
 $('#rmO').innerHTML=l.length?`<b>${esc(mkN(p,l[0]))}</b> ${esc(l[0].text)}${l.length>1?`<br>${l.length>2?'… ':''}<b>${esc(mkN(p,l.at(-1)))}</b> ${esc(l.at(-1).text)}`:''}`:'Fill in the blanks to see your reminders here.'
}
document.addEventListener('input',e=>{const f=e.target.closest?.('form[data-mf=rm]');if(!f)return;if(e.target.name=='pt'){const p=P(f.dataset.id),q=p.parts.find(q=>q.id==e.target.value);f.s.value=Math.round(q?q.v:p.rows)+6}rmOut()});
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
const binRow=()=>S.bin?.length?`<button type="button" class="lkp far" data-i="bin" data-a="binS">Deleted projects: ${S.bin.length}</button>`:'';
function binSheet(){
 smk('bin',binSheet),sheet(`<h2>Deleted projects</h2><p>Projects stay here for 30 days after you delete them. After that, they're gone for good.</p><div class="grp">${(S.bin||[]).map(p=>`<div class="gr bnr">${workSvg(kindOf(p),hex(p.color||YCOL[0]))}<span><b>${esc(p.name)}</b><small>${fcts([p.rows+U(p),`${binLeft(p)} day${(binLeft(p))==1?'':'s'} left`])}</small></span><button class="btn" data-a="binUp" data-id="${p.id}">Restore</button><button class="binx" data-a="binX" data-id="${p.id}" aria-label="Delete ${esc(p.name)} for good">×</button></div>`).join('')||'<div class="gr"><span>Nothing here.</span></div>'}</div>`)
}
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
const tcL=k=>k=='old'?'Older':k==dk()?'Today':k==dk(Date.now()-864e5)?'Yesterday':dayTxt(k).replace(/ [^ ]+$/,'');
const tcM=t=>hm(t).replace(/(\D)0\D+$/,'$1').trim();
function tcH(){
 const{id,k,w,f}=TC,
 L=f=='c'?[k]:[...new Set([k,...tcDays(id)])].sort((a,b)=>a=='old'?1:b=='old'?-1:a<b?1:-1),
 v=tcNow(),
 b=tcMin(id,k),
 B=(d,t)=>`<button type="button" data-a="tcD" data-id="${d}" ${d<0&&!v?'disabled':''}>${t}</button>`;
 return`${w.length>1?`<p class="pl">Projects</p><div class="pick one nmp">${w.map(i=>`<button type="button" data-a="tcI" data-id="${i}" aria-pressed="${i==id}">${esc(P(i).name)}</button>`).join('')}</div>`:''}<p class="pl">When</p><div class="pick one">${L.map(q=>`<button type="button" data-a="tcK" data-id="${q}" aria-pressed="${q==k}">${tcL(q)}</button>`).join('')}</div>
 <div class="tcv" aria-live="polite"><b>${tcM(v*60)}</b><small>${v==b?k=='old'?'Time from before daily records':'Recorded now':v<b?`${tcM(b*60)} minus ${tcM((b-v)*60)}`:`${tcM(b*60)} plus ${tcM((v-b)*60)}`}</small></div>
 <div class="tcb">${B(-60,'−1 hr')}${B(-10,'−10 min')}${B(-1,'−1 min')}${B(60,'+1 hr')}${B(10,'+10 min')}${B(1,'+1 min')}</div><button type="button" class="lkp del" data-a="tcD" data-id="0" ${v?'':'style="visibility:hidden"'}>Remove all of this time</button><button type="button" class="btn main wd" data-a="tcOk">Save</button>`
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
  sheet(`<h2>${esc(q.n)}</h2><form data-mf="pe" data-id="${p.id}" data-q="${i}"><label class="f">Name<input name="n" maxlength="14" required value="${esc(q.n)}"></label><p class="pl">Knitted so far (in ${U(p)})</p>${step('v',q.v,1,U(p)=='cm')}<p class="pl">Goal <small>Leave blank if none</small></p>${step('g',q.g,5)}<button class="btn main wd">Save</button><button type="button" class="btn bad wd" style="margin-top:10px" data-a="ptDel" data-id="${i}" data-p="${p.id}">Delete this part</button></form>`)
 },
 ptDel(i,e,el){
  if(!el.dataset.y)return void(el.dataset.y=1,el.textContent='Tap again to delete');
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
  sheet(`<h2>Show right or wrong side</h2><p>You've knitted ${p.rows} row${(p.rows)==1?'':'s'}, so next is row ${p.rows+1}. Which side will this row be?</p><div class="pick seg">${[['Right side'],['Wrong side'],['','Don\'t show']].map(([v,t])=>`<button data-a="sideV" data-id="${id}" data-v="${v}" aria-pressed="${sideOf(p)==v}">${t||v}</button>`).join('')}</div><p class="muted">You'll see something like "Next row: Right side" above the row count on the first screen. You don't need this for knitting in the round, since the right side always faces you.</p>`)
 },
 sideV(id,e,el){const p=P(id),v=el.dataset.v;p.side=v?((p.rows+1)%2==1)==(v=='Right side')?1:2:0;save();hap('ok');panel();openP(id)},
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
  sheet(`<h2>Edit knitting time</h2><p>Take off time you left running by mistake. Your calendar changes too.</p><div id="tc">${tcH()}</div>`);dcSee()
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
  if(f=='r'){render();const s=dayN(dk()).L.find(q=>q[0]==id)?.[1].s||0;rowsSheet('How much did you knit?',s>=60?`You knitted ${tcM(s)} today.`:'Just note your rows and rest well.')}else if(f=='c'){close();render()}else openP(id);
  toast(!ch?'Nothing changed':off<0?`Took off ${tcM(-off*60)}`:'Knitting time updated')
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
  toast(`${p.name} is back`)
 },
 binX(id){const p=S.bin.find(p=>p.id==id);confirmSheet('Delete for good?',`The row count, pattern, and photos for ${esc(p.name)} will all be deleted. This can't be undone.`,'binX2',id)},
 async binX2(id){const p=S.bin.find(p=>p.id==id);if(!p)return;S.bin=S.bin.filter(q=>q!=p);save();S.bin.length?binSheet():close();render();await binDrop(p)},
 delP(id){confirmSheet('Delete this project?',`Put ${esc(P(id).name)} away? For 30 days, you can restore it from 'Deleted projects' at the bottom of the Projects tab.`,'delP2',id)},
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
  toast('Deleted. You can restore it within 30 days')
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
 if(k=='pt'&&!d.n.trim())toast('Please enter a part name.');
 if(k=='pt'&&d.n.trim())ptMake(p,d.n.trim());
 if(k=='pe'){
  // 이 창을 여는 동안 이어폰이나 위젯으로 센 단은 그대로 둔다. 숫자를 직접 고쳤을 때만 바꾼다
  const q=p.parts.find(q=>q.id==f.dataset.q),v0=f.elements.namedItem('v').defaultValue;
  Object.assign(q,{n:d.n.trim()||q.n,g:n(d.g),...(d.v!==v0?{v:U(p)=='cm'?r1(Math.max(0,+d.v||0)):n(d.v)}:{})});
  save();panel();hap('ok');ptSheet(p.id)}
 if(k=='lk'){
  const u=lkUrl(d.u);
  if(!u)return toast('Please check the address. It needs a dot, like youtube.com');
  (p.links||=[]).push({u});
  save();
  hap('ok');
  keepS(()=>openP(p.id))
 }
 if(k=='rm'){
  const l=rmList(f);
  if(!l.length)return toast('Please fill in the rest of the blanks');
  const gi=Date.now().toString(36);
  if(l.length>1)for(const m of l)m.g=gi;
  (p.marks||=[]).push(...l);
  save();
  panel();
  hap('ok');
  openP(p.id);
  toast(`${l.length} note${(l.length)==1?'':'s'} added`)
 }
});
// 안드로이드 앱(위젯이 되는 판) 받기
Object.assign(A,{
 async apkCp(){const u=location.origin+'/get/tteusup.apk';try{await navigator.clipboard.writeText(u);toast('Address copied. Paste it into your browser\'s address bar')}catch(e){prompt('',u)}},
 apk(){
  sheet(`<h2>Get the Android app</h2><p>With a home screen widget, voice count, screen-off counting and alarms. On Android, this one app is all you need.</p><div class="grp"><div class="gr"><b>${window.TteuNative?"":"1. "}Tap the downloaded file to install it</b><small>If your phone asks about an "unknown app", please allow it for this browser only.</small></div>${window.TteuNative?"":`<div class="gr"><b>2. Log in from the app</b><small>${S.acct?`Log in as ${esc(S.acct)} and your current records will move over just as they are.`:'Create an account here first and your current records will move over just as they are.'}</small></div><div class="gr"><b>3. Add a widget from Settings</b><small>Count rows from your home screen without opening the app.</small></div>`}</div>${window.TteuNative?`<p class="muted">Your phone's browser opens and the download starts there. Tap the file to install it over the current app. Your log stays.</p><a class="btn main wd" href="/get/tteusup.apk">Download app file (1.8MB)</a><p class="muted">If it doesn't download, copy the address and paste it into the address bar of Chrome or Samsung Internet.</p><button type="button" class="btn wd" data-a="apkCp">Copy the download address</button>`:'<a class="btn main wd" href="tteusup.apk" download>Download app file (1.8MB)</a>'}`)
 }
});
setTimeout(binClean,5000);

// 내 바늘: 가진 바늘을 적어 둔다. 같은 바늘을 또 사지 않게
const NDK={k:'Needles',r:'Circular needles',c:'Crochet hook'};
const ndBox=()=>{
 const L=(S.ndl||[]).slice().sort((a,b)=>'krc'.indexOf(a.t)-'krc'.indexOf(b.t)||a.mm-b.mm);
 return`${ndJar(L)}${L.length?`<p class="muted ptx">${L.length} needles. Tap one to edit it.</p>`:''}${L.length?ndRows(L):'<p class="muted ndp0">List the needles you own so you don\'t buy the same one twice.</p>'}`
};
// 바늘 넣기 창: 모델 고르기(찾아 넣기) + 사진 한 장.  esc, NDK, NDL, NDC, ndCo, ndUse 는 앱에 있는 것을 그대로 쓴다
// 모델 목록: [이름, 종류(k 대바늘·r 줄바늘·c 코바늘, 앞의 것이 기본), 같이 찾는 말]
const NDM=[
 ['Tulip Etimo','c','tulip etimo'],
 ['Clover Amour','c','clover amour 크로바'],
 ['Clover Soft Touch','c','clover soft touch 크로바'],
 ['Clover Takumi','kr','clover takumi 크로바'],
 ['Tulip CarryC','r','tulip carry c 캐리c'],
 ['ChiaoGoo','rk','chiaogoo'],
 ['ChiaoGoo Twist','r','chiaogoo twist'],
 ['KnitPro Zing','rkc','knitpro zing'],
 ['KnitPro Ginger','rkc','knitpro ginger'],
 ['KnitPro Nova','rk','knitpro nova'],
 ['KnitPro Symfonie','rkc','knitpro symfonie symphony'],
 ['KnitPro Karbonz','rk','knitpro karbonz carbon'],
 ['addi','rk','addi 앗디'],
 ['addi Click','r','addi click'],
 ['Lykke','rk','lykke 리케'],
 ['HiyaHiya','rk','hiyahiya'],
 ['Seeknit','rk','seeknit'],
 ['Prym Ergonomics','rkc','prym ergonomics'],
 ['Hamanaka Ami Ami','kc','hamanaka amiami'],
 ['Furls Streamline','c','furls streamline']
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
 return R.map(([n,t])=>`<button type="button" data-a="ndMd" data-id="${esc(n)}" data-k="${t}"><b>${esc(n)}</b><small>${[...t].map(k=>`<i>${ndIc(k)}${NDK[k]}</i>`).join('')}</small></button>`).join('')+(v&&!L.some(m=>m[0]==v)?`<button type="button" class="ndown" data-a="ndMd" data-id="${esc(v)}"><b>${esc(v)}</b><small>Use as typed</small></button>`:'')
};

// 사진 칸. 사진이 바뀌면 이 줄만 갈아 끼운다: $('#sheet .ndph').outerHTML=ndPhRow(주소)
const ndPhRow=ph=>`<div class="ndl1 ndph"><span>Photo</span>${ph?`<img src="${esc(ph)}" alt="Needle photo"><button type="button" class="ndb" data-a="ndPh">Replace</button><button type="button" class="ndb" data-a="ndPhX">Delete</button>`:'<button type="button" class="ndb" data-a="ndPh" data-id="cam">Take</button><button type="button" class="ndb" data-a="ndPh">Choose</button>'}</div>`;

// 굵기 목록. 표에 없는 굵기(3.25mm 같은 것)는 제자리에 끼운다
const NDS=[.5,.6,.75,.9,1,1.25,1.5,1.75,2,2.1,2.25,2.3,2.4,2.5,2.7,2.75,3,3.25,3.3,3.5,3.6,3.75,3.9,4,4.2,4.5,4.8,5,5.5,6,6.5,7,8,9,10,12,15,20],
ndMm=v=>[...new Set([...NDS,...(+v>0?[+v]:[])])].sort((a,b)=>a-b).map(m=>`<option value="${m}" ${+m==+v?'selected':''}>${m}mm</option>`).join('')+'<option value="x">Type it in</option>',
// 직접 적기를 고르면 그 옆에 숫자 칸이 생긴다
ndMx=()=>{const q=$('#nd_mm');$('#nd_mx')?.remove();if(q.value=='x'){q.insertAdjacentHTML('afterend','<input id="nd_mx" inputmode="decimal" maxlength="5" autocomplete="off" placeholder="2.25" aria-label="Size (mm)">');$('#nd_mx').focus()}},
ndMv=()=>{const v=$('#nd_mm').value;if(v!='x')return v;const n=Math.round(parseFloat($('#nd_mx').value.replace(',','.'))*100)/100;return n>=.3&&n<=30?String(n):''};
// 사진에서 읽기: 눌러야만 보낸다. 큰 사진은 창이 떠 있는 동안만 들고 있는다
let ndBig=null;
const ndAi=m=>`<div class="ndai">${m?`<p class="ndm1" role="status">${m}</p>`:`<button type="button" class="btn wd" data-a="ndRead">Read name and size from photo</button><p class="muted">Tapping sends this photo to Anthropic, the maker of Claude. They may keep it for up to 30 days.</p>`}</div>`,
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
const ndForm=(n,L,id)=>`<h2>${id?'Edit needle':'Add a needle'}</h2><div class="ndf" data-id="${id||''}"><div class="ndm"><label for="nd_md">Which needle is it? <small>Optional</small></label><div class="ndmi"><input id="nd_md" maxlength="30" value="${esc(n.md||'')}" placeholder="Tulip Etimo" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done"><button type="button" class="ndx" data-a="ndMd" data-id="" aria-label="Clear name">×</button></div><div class="ndms" hidden></div></div><div class="ezt" role="tablist" aria-label="Needle type">${Object.entries(NDK).map(([k,v])=>`<button type="button" role="tab" data-a="ndK" data-id="${k}" aria-selected="${k==n.t}">${ndIc(k)}${v}</button>`).join('')}</div><label class="ndl1"><span>Thickness</span><select id="nd_mm">${ndMm(n.mm)}</select></label><p class="ndop">Everything below is optional</p><div class="ndl2"><label class="ndl1"><span>Length</span><input id="nd_len" maxlength="12" value="${esc(n.len||'')}" placeholder="80cm" autocomplete="off"></label><label class="ndl1"><span>Notes</span><input id="nd_note" maxlength="30" value="${esc(n.note||'')}" placeholder="Bamboo, two sets" autocomplete="off"></label></div><div class="ndl1"><span>Color</span><div class="ndc">${NDC.map(([c,nm])=>`<button type="button" data-a="ndC" data-id="${c}" aria-pressed="${c==ndCo(n)}" aria-label="${nm}" style="background:${c}"></button>`).join('')}</div></div>${ndPhRow(n.ph)}</div><button class="btn main wd" data-a="ndSave">Save</button>${id?'<button class="btn wd" data-a="ndDel">Remove from list</button>':''}`;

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
 return`<button data-a="ndEd" data-id="${n.id}"><span class="ndpc">${n.ph?`<img src="${esc(n.ph)}" alt=""><i class="ndd" style="background:${ndCo(n)}"></i>`:ndIc(n.t,ndCo(n))}</span><span class="ndt"><b>${n.md?`${esc(n.md)} · <em>${z}</em>`:z}</b>${s?`<small>${s}</small>`:''}${u?`<small class="ndu">Knitting ${esc(u.name)}</small>`:''}</span></button>`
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
  ndAiPut('Reading the photo');
  let r=null,er='';
  try{let b;for(const k of[1200,900,600]){b=(await shrink(f,k)).b;if(b.size<680000)break}r=(await api('needle',b,1,80000)).nd}catch(e){er=e.message}
  // 그사이 창을 닫았거나 사진을 바꿨다
  if(ndBig!=f||!x.isConnected)return;
  if(!r)return ndAiPut({many:'That’s all the photos for today. Please choose by hand',net:'Can\'t reach the forest. Please check your internet'}[er]||'Couldn’t read the photo just now. Please choose by hand');
  const g=[],i=$('#nd_md'),l=$('#nd_len');
  if(r.n){g.push('Name');if(!i.value.trim())i.value=ndName(r.n)}
  if(r.t){g.push('Type');ndTab(r.t)}
  if(r.mm){g.push('Thickness');$('#nd_mm').innerHTML=ndMm(r.mm);ndMx()}
  if(r.cm){g.push('Length');if(!l.value.trim())l.value=r.cm+'cm'}
  ndAiPut(!g.length?'No text could be read. Try a close photo of the side with the size':r.mm?`Read from the photo: ${g.join(', ')}. Please check it`:`Read from the photo: ${g.join(', ')}. The size wasn’t visible, so please choose it`)
 },
 ndPhX(){ndBig=null;ndAiPut(null);const w=$('#sheet .ndph');if(w)w.outerHTML=ndPhRow('')},
 ndSave(){
  if(!ndMv()){toast('Enter the size as a number, like 2.25');return $('#nd_mx').focus()}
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
  toast(q?'Needle updated':'Needle added')
 },
 ndDel(){
  const id=$('#sheet .ndf').dataset.id;
  S.projects.forEach(p=>{if(p.nd==id)p.nd=''});
  S.ndl=(S.ndl||[]).filter(n=>n.id!=id);
  save();
  close();
  render();
  toast('Needle removed from the list')
 }
});

// 바늘 색과 바늘통 그림: 넣은 바늘이 통에 콕콕 꽂혀 보인다
const NDC=[['#D9B37C','Bamboo'],['#B9BEC6','Silver'],['#E8758F','Pink'],['#7FC4B0','Mint'],['#6FA3D8','Blue'],['#E9BE4F','Yellow'],['#A98BD6','Purple'],['#7A5A45','Brown']],
ndCo=n=>NDC.some(c=>c[0]==n.c)?n.c:NDC[0][0];
function ndJar(L){
 const M=L.slice(0,16),n=M.length;
 return`<div class="ndj"><svg viewBox="0 0 320 ${n?212:120}" role="img" aria-label="Needle jar"><g transform="translate(0 ${n?0:-92})"><ellipse cx="160" cy="128" rx="62" ry="9" fill="#D7B19E" stroke="#4A2A36" stroke-width="3.200"/>${M.map((q,i)=>{const u=n>1?i/(n-1)-.5:0,x=160+u*88,a=u*50+((i*29)%7-3),len=88+(i*37%5)*8,w=Math.max(2.6,Math.min(7.5,1.8+q.mm*.62)),c=ndCo(q),d=mix(c,'#3a1a28',.38),ln=(p,k=c,ww=w)=>`<path d="${p}" fill="none" stroke="#4A2A36" stroke-width="${ww+2.8}" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${k}" stroke-width="${ww}" stroke-linecap="round"/>`;
 return`<g transform="translate(${x.toFixed(1)} 164) rotate(${a.toFixed(1)})" ${ndUse(q)?'opacity=".26"':''} data-a="ndEd" data-id="${q.id}" role="button" aria-label="${NDK[q.t]||NDK.k} ${esc(q.mm)}mm"><path d="M0 0V${-len-14}" stroke="#000" stroke-opacity="0" stroke-width="20"/>${q.t=='r'?`<path d="M-6-52C-36 ${-len-34} 36 ${-len-34} 6-52" fill="none" stroke="#4A2A36" stroke-width="2.400" stroke-linecap="round"/>${ln('M-6 0V-52')}${ln('M6 0V-52')}`:q.t=='c'?`${ln('M0 0V'+-len)}${ln('M0 '+(-len*.42)+'V'+(-len*.68),d,w+2.2)}${ln(`M0 ${-len}c${(w*1.3).toFixed(1)} ${(-w*.5).toFixed(1)} ${(w*1.2).toFixed(1)} ${(-w*2.3).toFixed(1)} ${(-w*.3).toFixed(1)} ${(-w*2.5).toFixed(1)}`,c,w*.85)}`:`${ln('M0 0V'+-len)}<circle cy="${-len}" r="${(w*.9+1.6).toFixed(1)}" fill="${d}" stroke="#4A2A36" stroke-width="1.400"/>`}</g>`}).join('')}<path d="M98 128a62 9 0 0 0 124 0l-9 66q-1 8-9 8h-88q-8 0-9-8z" fill="#F6DFD0" stroke="#4A2A36" stroke-width="3.200" stroke-linejoin="round"/><path d="M110 150q50 9 100 0" fill="none" stroke="#E7BFAE" stroke-width="5" stroke-linecap="round"/><circle cx="149" cy="171" r="3.400" fill="#3a1a28"/><circle cx="171" cy="171" r="3.400" fill="#3a1a28"/><path d="M154 178q6 6 12 0" fill="none" stroke="#3a1a28" stroke-width="2.400" stroke-linecap="round"/><ellipse cx="139" cy="178" rx="5.500" ry="3.400" fill="#F2A3B0"/><ellipse cx="181" cy="178" rx="5.500" ry="3.400" fill="#F2A3B0"/></g></svg>${L.length>16?`<p class="muted">${L.length-16} more</p>`:''}</div>`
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
 return`<p class="muted ndq">From my needle jar</p>${pick('nd',p.nd&&L.some(n=>n.id==p.nd)?p.nd:'',[['','None'],...L.map(n=>{const u=ndUse(n);return[n.id,`<i class="ndd" style="background:${ndCo(n)}"></i>${NDK[n.t]||NDK.k} ${esc(n.mm)}mm${u&&u.id!=p.id?' <small>in use</small>':''}`]})])}<p class="muted ndq">Or pick a size</p>`
}

// 실 탭 안에서 실 바구니와 바늘통을 바꿔 본다
let ysV='y';
const ysSeg=()=>`<div class="ezt yst" role="tablist">${[['y','Yarn'],['n','Needles']].map(([k,t])=>`<button type="button" role="tab" data-a="ysTab" data-id="${k}" aria-selected="${k==ysV}">${t}</button>`).join('')}</div>`,
ndPage=()=>`<div class="page"><div class="head"><h1>Needles</h1><span class="hb"><button class="btn main" data-a="ndEd">Add a needle</button></span></div>${ysSeg()}${ndBox()}${peek('You can never have too many needles')}</div>`;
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
/* ---------- 작품 찾기, 뜰 예정 ---------- */
// wkPn 상태마다 펼친 수, wkPf 찾는 동안만 쓰는 펼친 수(지우면 wkN으로 돌아온다)
let wkQ='',wkPn={},wkPf={};
// 다른 탭에서 왔으면 처음 상태로. 작품을 고치고 다시 그릴 때는 펼친 만큼 그대로
const wkNew=()=>{if(!$('#wkl')){wkQ='';wkPn={};wkPf={}}};
const wkNm=t=>String(t||'').normalize('NFC').toLowerCase().replace(/\s/g,''),
wkHit=(p,q)=>!q||wkNm([p.name,p.who,p.note,p.needle,p.size,Y(p.yarn)?.name].join(' ')).includes(q);
const wkSrch=()=>wkNew()||S.projects.length>4?`<label class="srch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/></svg><input data-wq value="${esc(wkQ)}" placeholder="Search name, yarn or note" aria-label="Search projects" autocomplete="off" enterkeyhint="search"></label>`:(wkQ='','');
document.addEventListener('input',e=>{if(!e.target.matches?.('[data-wq]'))return;wkQ=e.target.value;wkPf={};const l=$('#wkl');if(l){l.innerHTML=wkList();paint(l);works(l);fillImgs(l)}});
document.addEventListener('submit',e=>{
 const f=e.target;
 if(!f.dataset?.pf)return;
 e.preventDefault();
 const n=f.name_?.value||f.elements.namedItem('name').value.trim();
 if(!n)return toast('Please write what you\'ll knit');
 const t=f.note.value.trim(),u=(t.match(/https?:\/\/[^\s]+/g)||[]).slice(0,10);
 S.projects.unshift({
  id:uid(),
  name:n,
  rows:0,
  goal:0,
  unit:'row',
  rep:0,
  sec:0,
  status:'plan',
  color:YCOL[S.projects.length%YCOL.length],
  mix:[],
  needle:'',
  note:t.replace(/https?:\/\/[^\s]+/g,'').trim(),
  links:u.map(u=>({u})),
  marks:[],
  photos:[],
  pages:[],
  created:Date.now()
 });
 save();
 close();
 render();
 hap('ok');
 toast('Added to your To knit list')
});
// 예정이던 작품은 뜨기 시작한 날부터 센다
const planGo=p=>{if(p.status=='plan'&&!p.rows)p.created=Date.now()};
/* ---------- 오랜만에 온 작품: 한 단만 권하거나, 작은 걸로 바꾸거나, 쉬게 한다. 벌이나 재촉은 없다 ---------- */
const TTD=5*864e5,ttOn=p=>!!p&&p.status=='ing'&&p.rows>0&&!!p.lt&&Date.now()-p.lt>TTD&&S.timer?.pid!=p.id;
const TTM=[['coaster','Coaster','Crochet hook',16],['toy','Little toy','Crochet hook',30],['hat','Doll hat','Needles',20],['bag','Little pouch','Crochet hook',24]];
Object.assign(A,{
 planS,
 ttS:ttSheet,
 ttSm:ttSmall,
 ttGo(){close();tab='home';render();toast(stcOn(cur())?'When the row is done, tap “Row done”':'When you finish it, tap the yarn ball in the middle')},
 ttWt(){
  const p=cur();
  if(!p)return;
  if(S.timer?.pid==p.id)commit();
  p.status='wait';
  S.cur=S.projects.find(x=>x.status=='ing')?.id||null;
  save();
  close();
  render();
  toast(`${p.name} is now on a break`)
 },
 ttPk(i){
  const q=TTM[i];
  if(!q)return;
  const p={
   id:uid(),
   kind:q[0],
   name:q[1],
   rows:0,
   goal:q[3],
   unit:'row',
   rep:0,
   sec:0,
   status:'ing',
   color:YCOL[(i*3+1)%YCOL.length],
   mix:[],
   needle:q[2],
   note:'',
   marks:[],
   photos:[],
   pages:[],
   created:Date.now()
  };
  if(S.timer)commit();
  S.projects.unshift(p);
  S.cur=p.id;
  save();
  close();
  tab='home';
  render();
  hap('ok');
  toast('Take it easy')
 }
});
const ttBump=bump;
bump=function(p,d){const a=d>0&&ttOn(p);ttBump(p,d);if(a){hap('win');toast('You\'re knitting again! Good to see you')}};
/* ---------- 마감: 하루에 몇 단이면 되는지, 3일 전과 하루 전 아침 10시에 알림 ---------- */
const duDay=p=>{const d=dueN(p);return p.goal>p.rows&&d>0?Math.ceil((p.goal-p.rows)/d):0};
const duWords=(p,d)=>d==0?`${p.name}: due today`:d==1?`${p.name}: due tomorrow`:`${p.name}: ${d} day${(d)==1?'':'s'} until it's due`;
function dueAl(){
 const o=[],n=Date.now();
 for(const p of S.projects)if(p.due&&!p.duq&&p.status!='done')for(const d of[3,1]){
  const t=new Date(p.due+'T10:00');
  t.setDate(t.getDate()-d);
  if(+t>n&&+t<n+58*864e5)o.push({at:+t,m:600,du:1,on:1,r:0,n:duWords(p,d),id:p.id})
 }
 return o.sort((a,b)=>a.at-b.at).slice(0,10)
}
const duPush=()=>window.TteuNative?!!TteuNative.due&&TteuNative.canNotify():alCan()&&Notification.permission=='granted',
duAsk=()=>window.TteuNative?!!TteuNative.due&&!TteuNative.canNotify():alCan()&&Notification.permission=='default';
let duK='',duT=0,duId='';
window.nvPerm=()=>{
 if(alAk){alAk=TteuNative.canNotify()?0:2;alSync()}
 const id=duId;
 duId='';
 if(!id)return;
 duSync(1);
 toast(TteuNative.canNotify()?'We\'ll remind you in the morning, 3 days and 1 day before':'Turn on Knitwood notifications in your phone settings');
 if(P(id))openP(id)
};
window.nvPic=ok=>toast(ok?'Saved as a photo':'Couldn\'t save it. Please try again');
function duSync(ask){
 clearTimeout(duT);
 duT=setTimeout(()=>{
  const l=dueAl(),k=JSON.stringify(l);
  if(k==duK&&!ask)return;
  duK=k;
  if(window.TteuNative)return alSync();
  if(l.length||localStorage.getItem('tteu-du')){localStorage.setItem('tteu-du',l.length?'1':'');alSync(ask)}
 },ask?0:1500)
}
Object.assign(A,{
 async duA(id){
  const p=P(id);
  if(p?.duq){delete p.duq;save()}
  if(duPush()){duSync(1);toast('We\'ll remind you in the morning, 3 days and 1 day before');return openP(id)}
  if(window.TteuNative){duId=id;return TteuNative.askNotify()}
  try{await Notification.requestPermission()}catch(e){}if(Notification.permission=='granted'){duSync(1);toast('We\'ll remind you in the morning, 3 days and 1 day before')}else toast('Turn on Knitwood notifications in your phone settings');
  openP(id)
 },
 // 이 작품만 알림 끄기
 duO(id){
  const p=P(id);
  if(!p)return;
  p.duq=1;
  save();
  duSync(1);
  toast('No reminders for this one');
  openP(id)
 }
});
{const sv=save;save=()=>{sv();duSync()}}
// 하루에 한 번, 마감이 가까운 작품을 앱을 열 때 알려 준다
const duSay=()=>{
 duSync();
 if(S.opt.duT==dk()||$('#sheet').open||document.hidden)return;
 const l=S.projects.filter(p=>p.due&&!p.duq&&p.status!='done'&&[0,1,3].includes(dueN(p))).sort((a,b)=>dueN(a)-dueN(b));
 if(!l.length)return;
 S.opt.duT=dk();
 save();
 toast(duWords(l[0],dueN(l[0])))
};
setTimeout(duSay,4200);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(duSay,1500)});
/* ---------- 완성 기록 카드: 이미 적어 둔 것을 한 장으로. 폰 안에서만 그린다 ---------- */
const fcF=()=>getComputedStyle(document.body).fontFamily;
async function fcPic(b){const u=await url(b);if(!u)return null;const i=new Image();i.src=u;try{await i.decode()}catch(e){return null}return i}
let fcC=null;
const fcIos=()=>/iPhone|iPad|Macintosh.*Mobile/.test(navigator.userAgent),
fcBlob=()=>new Promise(r=>fcC.toBlob(r,'image/jpeg',.92)),
fcName=p=>`Knitwood-${p.name.replace(/[\\/:*?"<>|]/g,' ').trim().slice(0,30)||'Done'}.jpg`;
async function fcSheet(id){
 const p=P(id);
 if(!p)return;
 smk('fc',()=>P(id)?fcSheet(id):close());
 const nv=window.TteuNative,old=nv&&!nv.saveImage,sh=!nv&&!!navigator.canShare||nv?.shareImage;
 sheet(`<h2>Finished card</h2><div class="fcv" id="fcv" role="img" aria-label="${esc(p.name)}, finished card"></div>${old?`<p class="muted">This app can't save photos yet. Take a screenshot or get the new app file.</p><button class="btn wd" data-a="apk">Get the new app file</button>`:`<div class="row">${fcIos()?'':`<button class="btn${sh?'':' main'}" data-a="fcSv" data-id="${id}">Save as photo</button>`}${sh?`<button class="btn main" data-a="fcSh" data-id="${id}">${fcIos()?'Save or send':'Share'}</button>`:''}</div>`}<form data-fc="${id}"><label class="f">What I changed<textarea name="fx" maxlength="120" rows="2" placeholder="Made the sleeves 3cm shorter">${esc(p.fx||'')}</textarea></label><button class="btn wd">Put on card</button></form>${p.photos?.length?'':`<p class="muted">Add a photo and it takes the place of the drawing.</p><button class="btn wd" data-a="addPhoto" data-id="${id}">Add photo</button>`}`);
 fcShow(p)
}
async function fcShow(p){const c=await fcDraw(p),e=$('#fcv');if(!e)return;fcC=c;e.replaceChildren(c)}
document.addEventListener('submit',async e=>{
 const id=e.target.dataset?.fc;
 if(!id)return;
 e.preventDefault();
 const p=P(id);
 if(!p)return;
 p.fx=e.target.fx.value.replace(/\s+/g,' ').trim();
 save();
 document.activeElement?.blur();
 await fcShow(p);
 $('#sheet').scrollTo({top:0,behavior:'smooth'});
 hap('ok')
});
Object.assign(A,{
 fcS:fcSheet,
 async fcSv(id){
  const p=P(id);
  if(!fcC||!p)return;
  const f=await fcBlob();
  if(window.TteuNative?.saveImage)return TteuNative.saveImage(fcName(p),(await b64(f)).split(',')[1]);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(f);
  a.download=fcName(p);
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),9e3);
  toast('Saved as a photo')
 },
 async fcSh(id){
  const p=P(id);
  if(!fcC||!p)return;
  const f=await fcBlob();
  if(window.TteuNative?.shareImage)return TteuNative.shareImage(fcName(p),(await b64(f)).split(',')[1]);
  const q={files:[new File([f],fcName(p),{type:'image/jpeg'})]};
  try{if(!navigator.canShare(q))throw 0;await navigator.share(q)}catch(e){if(e?.name!='AbortError')toast('This phone can\'t send it directly. Please take a screenshot of the card')}
 }
});
/* ---------- 완성 기록 카드: 다 뜬 편물에 실 띠지를 둘렀다. 사진은 내 방처럼 금빛 액자, 사진이 없으면 레이스 액자 ---------- */
const FVI='#4B2E42',FVO='#5A3650',FVP='#FFFBF3';
// 캔버스에 SVG 길 그대로 그리기
const fvP=(x,d,f,s,w=3,o=1)=>{const q=new Path2D(d);x.globalAlpha=o;if(f){x.fillStyle=f;x.fill(q)}if(s){x.strokeStyle=s;x.lineWidth=w;x.stroke(q)}x.globalAlpha=1};
const fvC=(x,X,Y,r,f,s,w=3,o=1)=>{x.globalAlpha=o;x.beginPath();x.arc(X,Y,r,0,7);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=w;x.stroke()}x.globalAlpha=1};
// 겉뜨기 한 코씩. 섞은 실이면 코마다 색이 섞인다
const fvLum=c=>{const[a,b,d]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return(a*.3+b*.59+d*.11)/255},
fvOn=c=>fvLum(c)<.36?mix(c,'#FFFFFF',.55):mix(c,FVI,.42);
function fvKnit(x,W,H,c,m=[]){
 const T=[c,...m].map(q=>fvLum(q)<.36?mix(q,'#FFFFFF',.13):q).map(q=>{
  const t=document.createElement('canvas');
  t.width=60;
  t.height=68;
  const y=t.getContext('2d');
  y.translate(30,24);
  y.lineCap='round';
  for(const s of[1,-1]){
   y.save();
   y.scale(s,1);
   fvP(y,'M-25-19Q-8-17 -1.500 4Q1 16 -1 33Q-17 24 -23 8Q-28-7 -25-19Z',mix(q,'#2B1A20',.2));
   fvP(y,'M-23.500-17Q-8-15 -2.500 4Q0 14-1.500 28Q-16 20-21.500 6Q-26-7-23.500-17Z',q);
   fvP(y,'M-18-9Q-9-3-6 9',0,mix(q,'#FFFFFF',.34),4,.8);
   y.restore()
  }
  return t
 }),
 R=rnd(9);
 x.fillStyle=mix(c,'#1B0F16',.34);
 x.fillRect(0,0,W,H);
 for(let j=-1;j*44<H+44;j++)for(let i=0;i*54<W+54;i++){let k=0;m.forEach((_,q)=>{if(R()<.42/(q*.5+1))k=q+1});x.drawImage(T[k],i*54-30,j*44-24)}
}
// 띠지 가장자리의 배색 도안: 하트와 점
function fvChart(x,y,W,c,u=7){
 const M=['.##.##....','#######...','#######.#.','.#####....','..###.....','...#......'];
 x.fillStyle=c;
 const n=Math.ceil(W/(10*u)),o=(W-n*10*u)/2;
 for(let i=0;i<n;i++)M.forEach((r,j)=>[...r].forEach((q,k)=>{if(q=='#')x.fillRect(o+(i*10+k)*u,y+j*u,u-1,u-1)}))
}
// 띠지에 찍힌 표시들. 실 라벨에 흔히 있는 것을 뜨숲 선으로 새로 그렸다 (가운데 0,0, 크기 76쯤)
const FVG={
 yarn:(x,c,p)=>{
  fvC(x,0,0,34,c,FVO,5);
  const d=mix(c,'#22161A',.34);
  fvP(x,'M-30-6Q-4-34 25-21M-31 7Q0-20 32-5M-24 22Q2-2 31 10',0,d,4.5);
  fvP(x,'M-9 31Q-6 6 20-1M8 31Q10 18 28 9',0,mix(c,'#FFFFFF',.4),4)
 },
 needle:(x,c,p)=>{
  if(/코바늘|crochet|かぎ針/i.test(p.needle||'')){
   for(const[s,w]of[[FVO,15],['#8FB3CC',6]])fvP(x,'M-28 30L22-22Q31-33 22-36Q13-37 13-28',0,s,w);
   fvP(x,'M-17 18L-5 6',0,FVO,19);
   fvP(x,'M-17 18L-5 6',0,'#EE9AAB',10);
   return
  }
  for(const s of[-1,1]){fvP(x,`M${-26*s} 32L${25*s}-27`,0,FVO,14);fvP(x,`M${-26*s} 32L${25*s}-27`,0,'#E9C98E',6);fvC(x,26*s,-28,9,'#D0708A',FVO,4.500)}
 },
 gauge:(x,c,p)=>{
  fvP(x,'M-31-31H31V31H-31Z',mix(c,'#FFFFFF',.72),FVO,5);
  let d='';
  for(const Y of[-15,1,17])for(const X of[-17,0,17])d+=`M${X-6} ${Y-5}L${X} ${Y+4}L${X+6} ${Y-5}`;
  fvP(x,d,0,fvOn(mix(c,'#FFFFFF',.72)),4.500)
 },
 size:(x,c,p)=>{fvP(x,'M-36-16H36V16H-36Z','#FBE0A0',FVO,5);fvP(x,'M-24-14V0M-12-14V-6M0-14V0M12-14V-6M24-14V0',0,FVO,4)},
 rows:(x,c,p)=>{
  fvP(x,'M-27-6H27V31H-27Z',c,FVO,5);
  let d='';
  for(const Y of[8,21])for(const X of[-15,0,15])d+=`M${X-5} ${Y-5}L${X} ${Y+2}L${X+5} ${Y-5}`;
  fvP(x,d,0,fvOn(c),4);
  fvP(x,'M-36-14H36',0,FVO,13);
  fvP(x,'M-36-14H36',0,'#E9C98E',5.500);
  fvP(x,'M-17-8V-20M0-8V-20M17-8V-20',0,FVO,9);
  fvP(x,'M-17-8V-20M0-8V-20M17-8V-20',0,c,4)
 },
 time:(x,c,p)=>{fvC(x,0,0,32,'#FFFFFF',FVO,5);fvP(x,'M0-17V1L13 9',0,FVO,5.500);fvC(x,0,0,4,'#D0708A')},
 fix:(x,c,p)=>{
  fvP(x,'M-30 31L-25 11L14-28Q19-33 24-28L29-23Q34-18 29-13L-10 26Z','#FBE0A0',FVO,5);
  fvP(x,'M7-21L22-6',0,FVO,5);
  fvP(x,'M-30 31L-28 22L-21 29Z',FVO,FVO,3)
 }
};
// 액자. X,Y,w,h는 사진 자리. 색과 장식은 내 방 액자(금빛, 레이스)와 같은 것
const FVB=46;
function fvFrame(x,X,Y,w,h,gold){
 const b=FVB,
 L=X-b,
 T=Y-b,
 R=X+w+b,
 B=Y+h+b,
 G=gold?{l:'#FBE6A6',ml:'#F6D27A',m:'#F2C25B',d:'#D69C36',dd:'#BC8527',j:'#A9762A'}:{l:'#FBD3DA',ml:'#F7C3CD',m:'#F3B1BF',d:'#E596A8',dd:'#DB8399',j:'#B8607A'},
 q=(a,b,c,d)=>`M${a} ${b}H${c}V${d}H${a}Z`;
 if(!gold){
  const n=Math.round((R-L-20)/64),m=Math.round((B-T-20)/64),e=(a,b)=>{fvC(x,a,b,37,'#FFFDF8',FVO,7);fvC(x,a,b,11,'#F3B7C4')};
  fvP(x,q(L-20,T-10,R+34,B+42),'#2B1A20',0,0,.2);
  for(let i=0;i<=n;i++){const a=L+10+(R-L-20)*i/n;e(a,T);e(a,B)}
  for(let i=1;i<m;i++){const a=T+10+(B-T-20)*i/m;e(L,a);e(R,a)}
 }else fvP(x,q(L+10,T+14,R+20,B+24),'#2B1A20',0,0,.26);
 fvP(x,q(L,T,R,B),G.m,FVO,16);
 fvP(x,`M${L} ${T}H${R}L${X+w} ${Y}H${X}Z`,G.l);
 fvP(x,`M${L} ${T}L${X} ${Y}V${Y+h}L${L} ${B}Z`,G.ml);
 fvP(x,`M${R} ${T}L${X+w} ${Y}V${Y+h}L${R} ${B}Z`,G.d);
 fvP(x,`M${L} ${B}L${X} ${Y+h}H${X+w}L${R} ${B}Z`,G.dd);
 fvP(x,`M${L} ${T}L${X} ${Y}M${R} ${T}L${X+w} ${Y}M${L} ${B}L${X} ${Y+h}M${R} ${B}L${X+w} ${Y+h}`,0,G.j,5,.85);
 if(gold){
  fvP(x,q(L+15,T+15,R-15,B-15),0,'#FFF6CF',5,.9);
  fvP(x,q(L+24,T+24,R-24,B-24),0,'#A9762A',4,.7);
  for(const[a,b]of[[L+21,T+21],[R-21,T+21],[L+21,B-21],[R-21,B-21]])fvC(x,a,b,11,'#FFF1B8','#A9762A',4.500)
 }else{x.setLineDash([18,15]);fvP(x,q(L+23,T+23,R-23,B-23),0,'#FFFDF8',6);x.setLineDash([])}
 fvP(x,q(X,Y,X+w,Y+h),0,FVO,7)
}
function fvRos(x,X,Y,k){
 x.save();
 x.translate(X,Y);
 x.scale(k,k);
 fvP(x,'M-6 7L-10 28L-3 22L1 29V8Z','#D0708A',FVO,2.200);
 fvP(x,'M2 8L4 29L9 22L14 26L8 6Z','#EE9AAB',FVO,2.200);
 for(let a=0;a<8;a++)fvC(x,Math.cos(a*Math.PI/4)*9.500,Math.sin(a*Math.PI/4)*9.500,4.600,'#EE9AAB',FVO,2);
 fvC(x,0,0,9.500,'#F7C0CA');
 fvC(x,0,0,6.500,'#FFFDF8','#D0708A',1.400);
 fvP(x,'M0-4.600L1.400-1.500L4.700-1.200L2.200 1L3 4.300L0 2.500L-3 4.300L-2.200 1L-4.700-1.200L-1.400-1.500Z','#F2C25B','#A9762A',.9);
 x.restore()
}
const fvBow=(x,X,Y,k)=>{
 x.save();
 x.translate(X,Y);
 x.scale(k,k);
 fvP(x,'M-3 3L-9 17L-3 13L0 6Z','#D0708A',FVO,2.200);
 fvP(x,'M3 3L9 17L3 13L0 6Z','#D0708A',FVO,2.200);
 fvP(x,'M0-2Q-20-18-22-2Q-22 10 0 2Z','#EE9AAB',FVO,2.400);
 fvP(x,'M0-2Q20-18 22-2Q22 10 0 2Z','#EE9AAB',FVO,2.400);
 fvC(x,0,0,4.800,'#F7C0CA',FVO,2.200);
 x.restore()
};
async function fcDraw(p){
 const W=1080,
 F=fcF(),
 J=getComputedStyle(document.documentElement).getPropertyValue('--j')||F,
 yc=pcol(p),
 mx=mixOf(p).map(hex),
 SUB='#7D5A6C',
 LN=mix(yc,'#E9DCCB',.72),
 DK=mix(yc,FVI,.62),
 ph=p.photos?.length?await fcPic(p.photos.at(-1)):null,
 a=new Date(p.created),
 b=new Date(p.done||Date.now()),
 n=fnDays(p),
 y=Y(p.yarn),
 nm=S.town?.n;
 const c=document.createElement('canvas'),
 x=c.getContext('2d'),
 PX=72,
 CW=W-PX*2,
 font=(s,w=600,f=F)=>x.font=`${w} ${s}px ${f}`,
 wd=t=>x.measureText(t).width,
 cut=(t,w)=>{if(wd(t)<=w)return t;const q=[...t];while(q.length&&wd(q.join('')+'…')>w)q.pop();return q.join('').trim()+'…'};
 // 낱말에서 줄을 바꾸고, 낱말 하나가 너무 길면 글자에서 바꾼다. 넘치면 마지막 줄 끝을 줄인다
 const wrap=(t,w,m)=>{
  const o=[];
  let l='';
  for(const q of t.split(/(\s+)/)){
   if(wd((l+q).trimEnd())<=w){l+=q;continue}if(l.trim())o.push(l.trim());
   l=q.trim();
   while(wd(l)>w){let i=[...l];while(wd(i.join(''))>w)i.pop();o.push(i.join(''));l=l.slice(i.join('').length)}
  }
  if(l.trim())o.push(l.trim());
  if(o.length>m){o[m-1]=cut(o.slice(m-1).join(' '),w);o.length=m}
  return o
 };
 const T=[
  y&&['yarn','Yarn',y.name],
  p.needle&&['needle','Needles',p.needle],
  (p.gs||p.gr)&&['gauge','Gauge',[p.gs&&`${p.gs} sts`,p.gr&&`${p.gr} row${(p.gr)==1?'':'s'}`].filter(Boolean).join(' ')],
  p.size&&['size','Size',p.size],
  p.rows>0&&['rows','Total knitted',`${Math.round(p.rows*10)/10}${(Math.round(p.rows*10)/10)==1&&U(p)!='cm'?' row':U(p)}`],
  p.sec>=60&&['time','Knitting time',hm(p.sec)]
 ].filter(Boolean);
 const mk=nm?`Knitted by ${nm}`:'All done!',
 dt=n>1?`${a.getMonth()+1}/${a.getDate()} ~ ${b.getMonth()+1}/${b.getDate()}`:n?`${b.getMonth()+1}/${b.getDate()}`:'',
 ft=n?fnTxt(p):'';
 // 글꼴이 늦게 오는 폰에서도 카드에는 제 글꼴이 찍히게 잠깐 기다린다
 try{
  const t=[p.name,mk,dt,ft,p.fx,...T.flat(),'What I changed','0123456789…'].join(' ');
  await Promise.race([
   Promise.all([500,700,800].map(w=>document.fonts.load(`${w} 40px ${F}`,t)).concat(document.fonts.load(`400 40px ${J}`,'Knitwood'))),
   new Promise(r=>setTimeout(r,1800))
  ])
 }catch(e){}
 // 사진 자리: 사진 모양을 따라가되 너무 길거나 납작하지 않게
 let pw=640,PH=600;
 if(ph){const r=Math.min(1.42,Math.max(.76,ph.naturalWidth/ph.naturalHeight));PH=Math.min(730,Math.round(844/r));pw=Math.round(PH*r)}
 const fx0=(W-pw)/2,fy0=(ph?64:88)+FVB,bT=fy0+PH+FVB+(ph?58:80);
 // 이름: 한 줄이면 크게, 길면 두 줄로
 let ns=84,NL;
 font(ns,800);
 if(wd(p.name)>CW){ns=Math.max(64,Math.floor(ns*CW/wd(p.name)));font(ns,800)}
 NL=wrap(p.name,CW,2);
 if(NL.length==2&&wd(p.name)<CW*1.02)NL=[p.name];
 let Q=bT+42+34+ns*.86;
 const nY=Q;
 Q+=(NL.length-1)*ns*1.2;
 let dY=0,d2=0,fw=0,dw=0;
 if(ft){font(40,700);fw=wd(ft)+60;font(38,500);dw=wd(dt);dY=Q+82;d2=fw+24+dw>CW;Q=dY+(d2?80:18)}
 const gY=Q+46,RH=118,rows=[];
 {
  font(38,700);
  const lg=t=>wd(t[2])>CW/2-116,sh=T.filter(t=>!lg(t));
  let o=sh.length%2;
  for(let i=0;i<T.length;i++){
   const t=T[i];
   if(!t)continue;
   if(lg(t)||o&&sh[0]==t){if(!lg(t))o=0;rows.push([t]);continue}
   const j=T.findIndex((q,k)=>k>i&&q&&!lg(q)&&q!=t);
   rows.push(j<0?[t]:[t,T[j]]);
   if(j>=0)T[j]=0
  }
 }
 Q=rows.length?gY+rows.length*RH:Q+36;
 let L=[],xY=0;
 if(p.fx){font(40,500);L=wrap(p.fx,CW-104,2);xY=Q;Q+=94+L.length*54}
 const mY=Q,bB=Q+132,H=Math.round(bB+96);
 c.width=W;
 c.height=H;
 x.lineCap='round';
 x.lineJoin='round';
 fvKnit(x,W,H,yc,mx);
 // 액자와 사진
 x.save();
 fvFrame(x,fx0,fy0,pw,PH,!!ph);
 x.beginPath();
 x.rect(fx0+3,fy0+3,pw-6,PH-6);
 x.clip();
 if(ph){
  const k=Math.max(pw/ph.naturalWidth,PH/ph.naturalHeight),w=ph.naturalWidth*k,h=ph.naturalHeight*k;
  x.drawImage(ph,fx0+(pw-w)/2,fy0+(PH-h)/2,w,h);
  x.fillStyle='#4D2F4530';
  x.fillRect(fx0,fy0,pw,12);
  x.fillRect(fx0,fy0,10,PH)
 }else{
  x.fillStyle=mix(yc,'#FFFDF8',.84);
  x.fillRect(fx0,fy0,pw,PH);
  x.fillStyle='#4D2F4518';
  x.fillRect(fx0,fy0,pw,12);
  x.fillRect(fx0,fy0,10,PH);
  x.fillStyle='#4D2F451C';
  x.beginPath();
  x.ellipse(W/2,fy0+PH-52,190,20,0,0,7);
  x.fill();
  x.drawImage(await bake(artOf(p),500,500),W/2-250,fy0+38)
 }
 x.restore();
 if(ph)fvRos(x,fx0+pw+10,fy0-2,5.400);
 else fvBow(x,W/2,fy0-FVB+4,4.400);
 // 띠지
 x.fillStyle='#2B1A2038';
 x.fillRect(0,bT-9,W,bB-bT+26);
 x.fillStyle=FVP;
 x.fillRect(0,bT,W,bB-bT);
 x.fillStyle=DK;
 x.fillRect(0,bT,W,6);
 x.fillRect(0,bB-6,W,6);
 fvChart(x,bT+22,W,mix(yc,FVI,.3));
 x.textBaseline='alphabetic';
 x.textAlign='center';
 x.fillStyle=FVI;
 font(ns,800);
 NL.forEach((t,i)=>x.fillText(t,W/2,nY+i*ns*1.2));
 if(ft){
  const tw=d2?fw:fw+24+dw,l=(W-tw)/2;
  x.fillStyle=DK;
  x.beginPath();
  x.roundRect(l,dY-47,fw,66,33);
  x.fill();
  x.fillStyle='#FFFFFF';
  font(40,700);
  x.fillText(ft,l+fw/2,dY);
  x.fillStyle=SUB;
  font(38,500);
  if(d2)x.fillText(dt,W/2,dY+72);
  else{x.textAlign='left';x.fillText(dt,l+fw+24,dY)}
 }
 x.textAlign='left';
 const line=Y=>{x.fillStyle=LN;x.fillRect(PX,Y-2,CW,3)};
 rows.forEach((r,i)=>{
  const Y=gY+i*RH;
  line(Y);
  r.forEach(([g,k,v],j)=>{
   const one=r.length==1,w=(one?CW:CW/2-20)-96;
   let X=PX+j*(CW/2+20);
   if(rows.length==1&&one){font(34,500);const q=wd(k);font(44,700);X=Math.max(PX,(W-96-Math.max(q,wd(v)))/2)}
   x.save();
   x.translate(X+40,Y+RH/2);
   FVG[g](x,yc,p);
   x.restore();
   font(34,500);
   x.fillStyle=SUB;
   x.fillText(k,X+96,Y+46);
   let s=44;
   font(s,700);
   while(s>36&&wd(v)>w)font(--s,700);
   x.fillStyle=FVI;
   x.fillText(cut(v,w),X+96,Y+95)
  });
  if(r.length==2){x.fillStyle=LN;x.fillRect(W/2-2,Y+24,3,RH-48)}
 });
 if(L.length){
  line(xY);
  x.save();
  x.translate(PX+40,xY+66);
  FVG.fix(x,yc,p);
  x.restore();
  font(34,500);
  x.fillStyle=SUB;
  x.fillText('What I changed',PX+96,xY+49);
  font(40,500);
  x.fillStyle=FVI;
  L.forEach((t,i)=>x.fillText(t,PX+96,xY+100+i*54))
 }
 // 만든 이. 꼬물이는 띠지 아래쪽에 걸터서 있다
 line(mY);
 const cr=await bake(`<svg viewBox="-60 -166 120 184">${critter(S.me.kind,S.me.color,{yarn:yc,cloth:S.me.cloth,acc:S.me.acc,sz:S.me.sz,len:20,seed:5})}</svg>`,189,290),
 cp=cr.getContext('2d').getImageData(0,0,189,290).data;
 let ct=0;
 while(ct<200&&!cp.some((v,i)=>i%4==3&&v>99&&i>=ct*756&&i<ct*756+756))ct+=3;
 let cl=188,cR=0;
 for(let i=3;i<cp.length;i+=4)if(cp[i]>99){const q=(i>>2)%189;if(q<cl)cl=q;if(q>cR)cR=q}
 const ck=Math.min(1.1,(H-24-mY)/(264-ct)),cx=PX-Math.min(20,(cR-cl)*ck*.12)-cl*ck,tx=Math.max(PX+140,cx+cR*ck+20);
 x.drawImage(cr,cx,H-18-264*ck,189*ck,290*ck);
 font(52,400,J);
 x.textAlign='right';
 x.fillStyle=DK;
 const bw=wd('Knitwood');
 x.fillText('Knitwood',W-PX,mY+84);
 x.textAlign='left';
 font(38,700);
 x.fillStyle=FVI;
 x.fillText(cut(mk,W-PX-bw-30-tx),tx,mY+80);
 return c
}
/*UI*/
/* ---------- 화면 조각 ---------- */
const FVV='<svg class="fvv" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const FVBL='<svg class="fvbl" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17.500q2-2 2-6.500q0-5.500 5-5.500t5 5.500q0 4.500 2 6.500Z"/><path d="M10 20q2 1.600 4 0M12 5.500V3.500"/></svg>';
// 아직 안 뜬 작품은 모눈종이에 점선으로 그린 밑그림
const fvSk=k=>`<svg viewBox="-60 -60 120 120">${workArt(k,'#C8506E',1)}</svg>`;
const fvHost=u=>{try{return new URL(u).hostname.replace(/^(www|m)\./,'')}catch(e){return''}};

/* 뜨기 탭 카드의 한 줄. app.js panel()의 ttOn(p)일 때 글을 이것으로 바꾼다 */
const fvTtb=p=>`<button class="mark ttb fvtb" data-a="ttS"><svg class="fvh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20Q3 13.500 3.500 8.500Q4.500 4 8.500 4.500Q11 5 12 7.500Q13 5 15.500 4.500Q19.500 4 20.500 8.500Q21 13.500 12 20Z"/></svg><span>Hello again</span>${FVV}</button>`;

/* ---------- 작품 탭: 찾기, 뜰 예정 ---------- */
const fvPlan=p=>{
 const y=Y(p.yarn)?.name,
 a=[y,p.needle].filter(Boolean).join(', '),
 h=[...new Set((p.links||[]).map(l=>fvHost(l.u)).filter(Boolean))].slice(0,2).join(', ');
 return`<button class="item fvpl" data-a="openP" data-id="${p.id}"><span class="thumb fvgp">${p.pic?wkCv(p,'',0):fvSk(kindOf(p))}</span><div><b>${esc(p.name)}</b>${a?`<span class="muted sub">${esc(a)}</span>`:''}${p.note?`<span class="muted fvnt">${esc(p.note)}</span>`:''}${h?`<span class="muted fvlk"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14l4-4M8.500 11.500L6 14a3.500 3.500 0 0 0 5 5l2.500-2.500M15.500 12.500L18 10a3.500 3.500 0 0 0-5-5l-2.500 2.500"/></svg><span>${esc(h)}</span></span>`:''}${p.due?`<i class="idu${dueN(p)>3?' far':''}">${dueTxt(p)}</i>`:''}</div>${FVV}</button>`
};
const fvAdd=big=>`<button class="fvad" data-a="planS"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></i><span><b>Note something to knit</b>${big?'<small>Yarn you bought, pattern link</small>':''}</span></button>`;
const fvNone=()=>`<div class="fvno"><svg viewBox="-60 -50 120 100"><path d="M-14-32Q14-40 26-16Q34 10 10 22Q-16 30-30 8Q-38-20-14-32Z" fill="#FFF3E8" stroke="#D9A9A4" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/><path d="M-27-8Q-4-26 22-20M-31 6Q-2-12 27-6M-22 17Q2 0 24 8" fill="none" stroke="#E3BDB6" stroke-width="3" stroke-linecap="round"/><circle cx="18" cy="8" r="19" fill="#FFFFFF" fill-opacity=".72" stroke="#5A3650" stroke-width="5"/><path d="M32 22L46 37" fill="none" stroke="#5A3650" stroke-width="12" stroke-linecap="round"/><path d="M34 24L45 36" fill="none" stroke="#E9C98E" stroke-width="5" stroke-linecap="round"/><circle cx="12" cy="7" r="2.600" fill="#3A2430"/><circle cx="24" cy="7" r="2.600" fill="#3A2430"/><path d="M15 14Q18 11 21 14" fill="none" stroke="#3A2430" stroke-width="2.200" stroke-linecap="round"/></svg><p>No project like that.</p></div>`;
// 처음 보이는 수. 뜨는 중은 거의 다 보이게 넉넉히
const wkFst=k=>k=='ing'?6:k=='done'?3:2,
wkLim=k=>(wkNm(wkQ)?wkPf:wkPn)[k]||wkFst(k),
// 완성작은 그림과 사진이 나란해 이름 자리가 좁다. 긴 이름은 단수 위까지 넓게 쓴다(.lgn)
wkLong=p=>[...p.name].reduce((s,c)=>s+(c>'\u2e80'?1:.55),0)>10,
wkRow=k=>k=='plan'?fvPlan:k=='done'?p=>wkLong(p)?item(p).replace('class="item"','class="item lgn"'):item(p):item,
// 그 상태의 작품들. 완성은 최근에 완성한 것 먼저. 뜰 예정은 접힐 만큼 많을 때만 마감일이 가까운 것 먼저. 뜨는 중도 접힐 만큼 많을 때만 지금 뜨는 것, 최근에 뜬 것 먼저
wkOf=k=>{
 const q=wkNm(wkQ),l=S.projects.filter(p=>p.status==k&&wkHit(p,q)),
 by=f=>l.sort((a,b)=>f(b)-f(a)||0);
 if(k=='done')by(p=>p.done||p.lt||p.created||0);
 if(k=='ing'&&l.length>foN(l.length,wkFst(k)))by(p=>p.id==S.cur?1/0:Math.max(p.lt||0,p.created||0));
 if(k=='plan'&&l.length>foN(l.length,wkFst(k)))by(p=>p.due?-new Date(p.due+'T12:00'):-1/0);
 return l
};
function wkList(){
 const q=wkNm(wkQ),
 g=[['ing','Knitting'],['plan','To knit'],['wait','On a break'],['done','Done']].map(([k,t])=>{
  const l=wkOf(k),n=foN(l.length,wkLim(k)),pl=k=='plan';
  return l.length||pl&&!q?`<div class="sec">${k=='done'?`Done ${l.length}`:t}</div><div class="list">${l.slice(0,n).map(wkRow(k)).join('')}${l.length>n?foM('wkMo',`Show ${l.length-n} more`,k):''}${pl&&!q?fvAdd(!l.length):''}</div>`:''
 }).join('');
 return q&&!g?fvNone():g
}
Object.assign(A,{wkMo(k,e,el){
 const l=wkOf(k),g=el.parentNode,a=g.querySelectorAll('.item').length,n=foN(l.length,(wkNm(wkQ)?wkPf:wkPn)[k]=a+10);
 el.insertAdjacentHTML('beforebegin',l.slice(a,n).map(wkRow(k)).join(''));
 if(l.length>n)el.textContent=`Show ${l.length-n} more`;else el.remove();
 const w=[...g.querySelectorAll('.item')].slice(a);
 w[0]?.focus({preventScroll:true});
 w.forEach(c=>fillImgs(c))
}});

/* ---------- 뜰 예정 적는 창. 이름을 적으면 밑그림이 그 모양으로 바뀐다 ---------- */
function planS(){
 sheet(`<h2>To knit</h2><div class="fvpp fvgp" id="fvpp" aria-hidden="true">${fvSk('etc')}</div><p class="fvps">Jot down yarn or patterns you have but haven't started.</p><form data-pf="1"><label class="f">What will you knit?<input name="name" maxlength="40" required autocomplete="off" placeholder="Baby hat"></label><label class="f">Notes<textarea name="note" maxlength="1000" rows="3" placeholder="Yarn you bought, pattern link"></textarea></label><button class="btn main wd">Save it</button></form>`)
}
document.addEventListener('input',e=>{
 const f=e.target.form;
 if(!f?.dataset?.pf||e.target.name!='name')return;
 const o=$('#fvpp'),k=kindOf({name:e.target.value});
 if(!o||o.dataset.k==k)return;
 o.dataset.k=k;
 o.innerHTML=fvSk(k);
 paint(o)
});

/* ---------- 오랜만이에요: 기다리던 작품이 눈을 뜨고 반가워한다 ---------- */
// 바늘이 얼굴을 가로지르면 얼굴을 바늘 위로(자리가 없으면 아래로) 비킨다
async function fvWake(p){
 const c=$('#fvwk');
 if(!c)return;
 try{
  const r=await workSet(p),f=prog(p);
  if(!c.isConnected)return;
  if(r.pic)return workDraw(c,p,r,f);
  const e=document.createElement('canvas');
  e.width=e.height=1;
  workDraw(c,p,{...r,z:e},f);
  const n=r.bot+1-(r.bot+1-r.top)*f,m=r.fy*WQ+24,q=n-m;
  c.getContext('2d').drawImage(r.o,0,f>0&&f<1&&q>-24&&q<38?(n-38>r.top+30?n-38:n+26)-m:0)
 }catch(e){}
}
const fvOp=(a,s,t,d)=>`<button type="button" class="gr gon fvop" data-a="${a}">${s}<span><b>${t}</b><small>${d}</small></span>${FVV}</button>`;
function ttSheet(){
 const p=cur();
 if(!p)return;
 smk('tt',ttSheet);
 const y=pcol(p),k=kindOf(p),n=Math.round(p.rows*10)/10;
 sheet(`<h2>Hello again</h2><div class="fvhi"><svg class="bk" viewBox="0 0 350 210" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H350V210H0Z" fill="${mix(y,'#FFF6EA',.74)}"/><path d="M0 168H350V210H0Z" fill="${mix(y,'#F3DCC2',.62)}"/></svg><p class="fvbb">I was waiting for you!</p><svg class="fvme" viewBox="-60 -166 120 184">${critter(S.me.kind,S.me.color,{cloth:S.me.cloth,acc:S.me.acc,sz:S.me.sz,knit:false,pose:'U',seed:5})}</svg><canvas id="fvwk" data-nd="1" role="img" aria-label="${esc(p.name)}"></canvas></div><div class="fvtx"><b>${esc(p.name)}, ${n}${(n)==1&&U(p)!='cm'?' row':U(p)} so far</b><p>${U(p)=='cm'?'Just 1cm':'Just one row'} is plenty.</p></div><button class="btn main wd" data-a="ttGo">${U(p)=='cm'?'Knit just 1cm':'Knit just one row'}</button><div class="grp ttg">${fvOp('ttSm',workSvg('coaster',YCOL[3]),'Try something small for a change','Knit something quick first')}${fvOp('ttWt',`<svg viewBox="-60 -60 120 120">${workArt(k,y,0,mixOf(p),fzOf(p))}${workFace(k,false)}</svg>`,'Let it rest for a while','Moves to On a break. Bring it back anytime')}</div>`);
 fvWake(p)
}
function ttSmall(){
 sheet(`<h2>Try something small for a change</h2><p class="fvps">Pick one to start now. Your current project stays as it is.</p><div class="fvsm">${TTM.map(([k,n,t,g],i)=>`<button data-a="ttPk" data-id="${i}">${workSvg(k,YCOL[(i*3+1)%YCOL.length])}<b>${n}</b><small>${t}, about ${g} row${(g)==1?'':'s'}</small></button>`).join('')}</div>`)
}

/* ---------- 마감: 하루 몫, 언제 알려 주는지 한 줄 그림으로 ---------- */
const duRow=p=>{
 const d=dueN(p);
 if(!p.due||p.status=='done'||d<1)return'';
 const n=duDay(p),
 on=duPush()&&!p.duq,
 ask=(duAsk()||duPush()&&p.duq)&&d>1,
 t=new Date(p.due+'T12:00'),
 bell=on||ask,
 st=[d>3&&'3 days before',d>1&&'1 day before'].filter(Boolean),
 s=d<2?'':on?d>3?'We\'ll remind you 3 days and 1 day before, at 10am':'We\'ll remind you 1 day before, at 10am':ask?'':'We\'ll tell you when you open the app near the due date';
 return`<div class="grp dur fvdu${d<=3?' hot':''}"><div class="fvdh">${DUS}<span>${n?`<b>Knit ${n}${(n)==1&&U(p)!='cm'?' row':U(p)} a day to make it</b>`:''}<small${n?'':' class="b"'}>${dueTxt(p)}</small></span></div>${bell&&st.length?`<ol class="fvln${on?' on':''}"><li><i class="t"></i><small>Today</small></li>${st.map(q=>`<li><i>${FVBL}</i><small>${q}</small></li>`).join('')}<li><i class="g">${DUS}</i><small>${t.getMonth()+1}/${t.getDate()}</small></li></ol>`:''}${s?`<p class="fvds${on?' on':''}">${on?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>':''}${s}</p>`:''}${ask?`<button class="btn" data-a="duA" data-id="${p.id}">${FVBL}Remind me before it's due</button>`:''}${on&&d>1?`<button type="button" class="lkp" data-a="duO" data-id="${p.id}">Turn off reminders</button>`:''}</div>`
};
