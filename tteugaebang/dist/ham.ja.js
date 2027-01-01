// 함뜨: 친구들과 같은 걸 같이 뜨는 방. 단수와 오늘 사진 한 장만 나누고 채팅은 없다
let HL=null,HR=null,hmT=0,hmB=0;
const HMP=new Map(),HMS={},CHR=[['がんばって','✦'],['すてきです','♥'],['いっしょに​編もう','♪']];
const hmLeft=r=>{const d=Math.ceil((r.e-Date.now())/864e5);return d<0||r.e<Date.now()?'期間が​終わりました':d<=1?'今日までです':`あと​${d}日です`},
hmPct=m=>m.d?100:m.g?Math.min(100,Math.round(m.r/m.g*100)):0;
const hmFace=m=>`<svg class="hf" viewBox="-60 -166 120 184">${critter(m.kd,m.c,{yarn:m.y,cloth:m.cl,acc:m.ac,len:Math.max(4,Math.min(30,8+hmPct(m)*.2)),seed:5})}</svg>`;
const hmWhen=t=>{
 const d=Date.now()-t;
 return d<6e5?'さっき編みました':dk(t)==dk()?'今日編みました':d<1728e5&&dk(t)==dk(Date.now()-864e5)?'昨日編みました':`${Math.max(2,Math.floor(d/864e5))}日前に​編みました`
};
const hmMsg={
 mine:'いっしょ編みは​5つまで​できます',
 full:'部屋がいっぱいです。​ひと​部屋12人までです',
 end:'もう​終わったいっしょ編みです',
 none:'なくなったか、​終わった​部屋です',
 sent:'応援は​半日に​1回です',
 slow:'少し早すぎます。​しばらくしてからもう​一度お試しください',
 bad:'書いた​内容を​もう​一度確認してください',
 big:'写真が​大きすぎます'
},
hmNo=e=>hmMsg[e.message]?toast(hmMsg[e.message]):oops(e);
// 작품 탭 맨 위의 입구
const hamCard=()=>{
 const l=HL||[];
 return`<button class="hmc" data-a="hamS"><span class="hmi">${l.length?(l[0].l||[]).slice(0,3).map(hmFace).join(''):[S.me.kind,DOOS[1][0],DOOS[2][0]].map((k,i)=>hmFace({kd:k,c:i?['','#F3D9B8','#F6EDE4'][i]:S.me.color,y:['#C24D6B','#7E9C6F','#E0A83C'][i],cl:i?'#D98891':S.me.cloth,ac:'',g:0})).join('')}</span><span class="hmt"><b>${l.length?esc(l[0].n):'いっしょ編み'}</b><small>${l.length?`${l[0].cnt}人で​いっしょに​編んでいます、​${hmLeft(l[0])}`:'友だちと​同じものを​編みましょう'}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`
};
async function hmLoad(){
 if(!S.town||Date.now()-hmB<2e4)return;
 hmB=Date.now();
 try{HL=(await api('kal')).l;const e=$('.hmc');if(e&&tab=='work'){e.outerHTML=hamCard();paint($('.hmc'));backs()}}catch(e){}
}
async function hamS(){
 if(!S.town)return hmNeed();
 sheet('<h2>いっしょ編み</h2><p class="muted">読み込んでいます</p>');
 try{HL=(await api('kal')).l;hmB=Date.now()}catch(e){close();return hmNo(e)}
 if(!$('#sheet').open)return;
 smk('hl',hamS),sheet(`<h2>いっしょ編み</h2><p>同じマフラー、​同じ帽子を、​それぞれの​家で​いっしょに​編みます。​どこまで​編めたか​見えて、​応援も​送れます。</p>${HL.length?`<div class="grp">${HL.map(r=>`<button class="gr hml" data-a="hamR" data-id="${r.id}"><span class="hmi">${(r.l||[]).slice(0,3).map(hmFace).join('')}</span><span><b>${esc(r.n)}</b><small>${r.cnt}人、​${hmLeft(r)}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`).join('')}</div>`:''}<button class="btn main wd" data-a="hamN">新しいいっしょ編みを​開く</button><p class="muted hms">友だちが​送った​リンクを​押すと、​その​部屋に​すぐ入れます。</p>`)
}
const hmNeed=()=>{sheet(`<h2>まず​家を​建てましょう</h2><p>いっしょに​編むには、​あみもりに​家が​必要です。​友だちが​呼ぶ名前と​家の​色を​選べばできあがりです。</p><button class="btn main wd" data-a="hamJ">家を建てる</button>`)};
const hmPicks=(v,nw)=>{
 const l=S.projects.filter(p=>p.status!='done'||p.id==v).slice(0,20);
 return`<p class="pl">どの​作品で​編みますか？</p><div class="pick" data-n="hp">${l.map(p=>`<button type="button" data-a="hmP" data-v="${p.id}" aria-pressed="${p.id==v}">${esc(p.name)}</button>`).join('')}${nw?`<button type="button" data-a="hmP" data-v="" aria-pressed="${!v}">${l.length?'あとで選ぶ':'まだありません'}</button>`:''}</div>`
};
const hmPick=()=>$('#sheet [data-n=hp] [aria-pressed=true]')?.dataset.v||'',
hmPut=p=>p?{r:p.rows,g:p.goal||0,un:U(p),d:p.status=='done'?1:0,y:pcol(p)}:{r:0,g:0,d:0,y:pcol(cur())};
function hamN(r){
 const p=r?null:cur()?.status!='done'?cur():null;
 sheet(`<h2>${r?'いっしょ編みを​直す':'新しいいっしょ編みを​開く'}</h2><form data-hf="${r?'edit':'new'}" data-id="${r?r.id:''}">${r?'':hmPicks(p?.id||'',1)}<label class="f">部屋の名前<input name="n" maxlength="16" required autocomplete="off" value="${esc(r?r.n:p?p.name+' いっしょに​編もう':'').slice(0,60)}" placeholder="冬のマフラーをいっしょに"></label><label class="f">編み図の名前<input name="p" maxlength="24" autocomplete="off" value="${esc(r?.p)}" placeholder="なくてもOK"></label><label class="f">編み図のリンク<input name="u" maxlength="300" inputmode="url" autocapitalize="off" autocomplete="off" value="${esc(r?r.u:p?.links?.[0]?.u||'')}" placeholder="編み図を買えるところのアドレス"></label><p class="muted hms">編み図の​ファイルは​アップできません。​作った​方からそれぞれ受け取ってください。</p><p class="pl">${r?'いまからあと​どのくらい​編みますか？':'どのくらいの​期間編みますか？'}</p><div class="pick seg">${[...(r?[[0,'そのまま']]:[]),[14,'2週間'],[28,'4週間'],[56,'8週間']].map(([d,t])=>`<button type="button" data-a="hmD" data-v="${d}" aria-pressed="${d==(r?0:28)}">${t}</button>`).join('')}</div><input type="hidden" name="d" value="${r?0:28}"><button class="btn main wd" style="margin-top:20px">${r?'保存':'部屋を開く'}</button></form>`)
}
async function hamR(id,keep){
 if(!S.town)return hmNeed();
 if(!keep)sheet('<h2>いっしょ編み</h2><p class="muted">読み込んでいます</p>');
 let r;
 try{await hmSync(id);r=await api('kal?id='+id)}catch(e){if(e.message=='none'&&S.hm){delete S.hm[id];save()}close();return hmNo(e)}
 if(!$('#sheet').open)return;
 HR=r;
 if(!r.inn)return hamLook(r);
 const st=keep?$('#sheet').scrollTop:0;
 const L=r.l.slice().sort((a,b)=>b.me-a.me||hmPct(b)-hmPct(a)||b.r-a.r),
 me=L[0],
 mp=P(S.hm?.[id]),
 un=new Set(L.map(m=>m.un)),
 sum=L.reduce((s,m)=>s+m.r,0),
 nw=(me.new||[]).filter(c=>c.t>(HMS[id]??(+localStorage.getItem('tteu-hs'+id)||0)));
 smk('hr',()=>hamR(id)),sheet(`<h2>${esc(r.n)}</h2><div class="hms0"><span>${hmLeft(r)}</span><span>${r.cnt}人</span>${un.size==1&&sum?`<span>みんな​合わせて​${sum}${unT(L[0].un)}</span>`:''}</div><div class="peek hmk"><div><svg class="lawn" viewBox="-60 -60 480 74" preserveAspectRatio="none"><path d="M-60 14V-34Q0-58 70-40T220-42T350-38T420-34V14Z" fill="#C9DFA6"/><path d="M-60 14V-8Q40-26 130-12T300-14T420-10V14Z" fill="#B7D08F"/></svg>${L.slice(0,6).map(hmFace).join('')}</div></div>
 ${nw.length?`<div class="hmn">${[...new Set(nw.map(c=>c.n))].slice(0,3).map(esc).join(', ')}さんが​応援しました <b>${CHR[nw[0].k][1]} ${CHR[nw[0].k][0]}</b></div>`:''}
 ${r.p||r.u?`<div class="grp"><${r.u?`button data-a="hmU"`:'div'} class="gr hmpt"><span><b>${esc(r.p||'編み図')}</b><small>${r.u?lkName(r.u)+'で見る':'いっしょに​編む編み図'}</small></span>${r.u?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>':''}</${r.u?'button':'div'}></div>`:''}
 <div class="hmm">${L.map(m=>`<div class="hmr${m.me?' me':''}" style="--p:${Math.max(m.r?5:0,hmPct(m))}%">${hmFace(m)}<div class="hmx"><b>${esc(m.n)}${m.me?' <i>わたし</i>':''}</b><small>${m.d?'編めました！':m.r?`${m.r}${unT(m.un)}${m.g?` / ${m.g}${unT(m.un)}`:''}`:'これから​スタート'}${m.r&&!m.d?`, ${hmWhen(m.t)}`:''}</small><span class="hmb"><i><canvas width="2" height="2" data-c="${m.y}"></canvas></i></span></div>${m.me?'':`<button class="hmh" data-a="hmC" data-id="${m.id}" ${m.did?'disabled':''} aria-label="${esc(m.n)}を応援する">${m.did?'応援済み':'応援'}</button>`}${m.c3.some(Boolean)?`<div class="hmg">${m.c3.map((n,k)=>n?`<span>${CHR[k][1]} ${CHR[k][0]} ${n}</span>`:'').join('')}</div>`:''}${m.ph?`<button class="hmp" data-a="hmV" data-id="${m.id}" aria-label="${esc(m.n)}の写真を大きく見る"><img data-h="${m.id}" alt=""></button>`:''}${m.me?`<div class="hma"><button class="btn" data-a="hmF">${m.ph?'写真を変える':'今日の​写真を​アップ'}</button><button class="btn" data-a="hmW">${mp?'作品を変える':'自分の​作品を​選ぶ'}</button></div>${mp?'':'<p class="muted hms">編んでいる​作品を​選んでおくと、​段数が​ここに​自動で​出ます。</p>'}`:''}</div>`).join('')}</div>
 <button class="btn main wd" data-a="hmI">友だちを呼ぶ</button><div class="row">${r.own?'<button class="btn" data-a="hmE">部屋を直す</button>':''}<button class="btn bad" data-a="hmO">部屋を出る</button></div>${r.own&&r.cnt>1?'<button type="button" class="lkp" data-a="hmK">メンバーを外す</button>':''}`);
 if(st)$('#sheet').scrollTop=st;
 document.querySelectorAll('#sheet .hmb canvas').forEach(c=>{const x=c.getContext('2d');x.fillStyle=hex(c.dataset.c);x.fillRect(0,0,2,2)});
 if(me.new?.length){HMS[id]=HMS[id]??(+localStorage.getItem('tteu-hs'+id)||0);try{localStorage.setItem('tteu-hs'+id,me.new[0].t)}catch(e){}}
 for(const i of document.querySelectorAll('#sheet img[data-h]')){const m=L.find(m=>m.id==i.dataset.h),u=await hmPic(id,m);if(u)i.src=u;else i.parentNode.remove()}
}
async function hmPic(id,m){
 const k=id+m.id+m.ph;
 if(!HMP.has(k))try{
  const r=await fetch(API+`kal?id=${id}&ph=${m.id}`,{headers:{'x-yarn':S.fk}});
  if(!r.ok)return'';
  HMP.set(k,URL.createObjectURL(await r.blob()))
 }catch(e){return''}return HMP.get(k)
}
function hamLook(r){
 HR=r;
 const p=cur()?.status!='done'?cur():null;
 sheet(`<h2>${esc(r.n)}</h2><div class="hms0"><span>${hmLeft(r)}</span><span>${r.cnt}人</span></div><p>${esc(r.by)}さんが​開いたいっしょ編みです。​${r.p?`<b>${esc(r.p)}</b>を​いっしょに​編みます。`:'それぞれの​家で​いっしょに​編みます。'}</p>${r.e<Date.now()?'<p class="muted">もう​終わったいっしょ編みです。</p>':r.cnt>=r.max?'<p class="muted">部屋がいっぱいです。</p>':`<form data-hf="join" data-id="${r.id}">${hmPicks(p?.id||'',1)}<p class="muted hms">部屋の​人たちに、​自分の​名前、​もぞっこ、​編んだ​段数、​アップした​写真が​見えます。</p><button class="btn main wd">いっしょに編む</button></form>`}`)
}
// 뜬 만큼 방에 알린다. 바뀐 것만, 천천히
async function hmSync(only){
 if(!S.town||!S.hm)return;
 for(const[id,pid]of Object.entries(S.hm)){
  if(only&&id!=only)continue;
  const p=P(pid);
  if(!p)continue;
  const o=hmPut(p),j=JSON.stringify(o);
  if(HMS['j'+id]==j)continue;
  try{await api('kal',{op:'put',id,...o});HMS['j'+id]=j}catch(e){if(e.message=='none'){delete S.hm[id];save()}else if(!only)return}
 }
}
setInterval(()=>{if(!document.hidden)hmSync()},20000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)hmSync()});
// 초대 링크: 집이 없으면 집을 지은 다음 이어서 들어간다
const HPK='tteu-hp';
function hmHash(){
 const m=/^#h=([a-z0-9]{10})$/.exec(location.hash);
 if(!m)return;
 history.replaceState(history.state,'',location.pathname+location.search);
 try{localStorage.setItem(HPK,m[1])}catch(e){}hmGo()
}
function hmGo(){
 clearTimeout(hmT);
 let id='';
 try{id=localStorage.getItem(HPK)}catch(e){}if(!id)return;
 const busy=$('#sheet').open||document.querySelector('#splash')||needOnb();
 if(!S.town){if(!busy&&!hmGo.said){hmGo.said=1;hmNeed()}return void(hmT=setTimeout(hmGo,900))}
 if(busy&&!hmGo.said)return void(hmT=setTimeout(hmGo,900));
 if(busy)return void(hmT=setTimeout(hmGo,600));
 localStorage.removeItem(HPK);
 hamR(id)
}
Object.assign(A,{
 hamS,
 hamN:()=>hamN(),
 hamR:id=>hamR(id),
 hamJ(){joinSheet()},
 hmP(_,e,el){
  el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b==el));
  const f=el.closest('form');
  if(f?.dataset.hf=='new'){const p=P(el.dataset.v);if(p)f.n.value=(p.name+' いっしょに​編もう').slice(0,16)}
  hap('tick');
  if(f?.dataset.hf=='w')f.requestSubmit()
 },
 hmD(_,e,el){
  el.closest('form').d.value=el.dataset.v;
  el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b==el));
  hap('tick')
 },
 hmU(){const u=lkUrl(HR?.u);if(u)window.open(u,'_blank','noopener,noreferrer')},
 hmC(to,e,el){
  const r=el.closest('.hmr');
  if(r.querySelector('.hmq'))return r.querySelector('.hmq').remove();
  document.querySelectorAll('.hmq').forEach(q=>q.remove());
  const d=document.createElement('div');
  d.className='hmq';
  d.innerHTML=CHR.map(([t,c],k)=>`<button class="btn" data-a="hmQ" data-id="${to}" data-k="${k}">${c} ${t}</button>`).join('');
  el.after(d)
 },
 async hmQ(to,e,el){
  el.disabled=true;
  try{await api('kal',{op:'cheer',id:HR.id,to,k:+el.dataset.k});hap('ok');toast('応援を​送りました');await hamR(HR.id,1)}catch(e){hmNo(e);el.disabled=false}
 },
 hmF(){
  sheet(`<h2>今日の​写真を​アップ</h2><p>編んでいるようすを​部屋の​人たちに​見せます。​新しく​アップすると、​前の​写真は​消えます。</p><div class="hmw"><b>編み図は​写らないように​撮ってください</b><small>編み図は​作った​方のものなので、​文章や​記号図が​写らないようにしてください。</small></div><div class="row"><button class="btn main" data-a="hmG" data-id="1">写真を撮る</button><button class="btn" data-a="hmG">アルバムから</button></div>${HR.l.find(m=>m.me)?.ph?'<button class="btn bad wd" style="margin-top:10px" data-a="hmGx">アップした​写真を​消す</button>':''}`)
 },
 async hmG(cam){
  const[f]=await ask('image/*',false,!!cam);
  if(!f)return;
  toast('アップしています');
  try{
   let b;
   for(const m of[1100,900,700,500]){b=(await shrink(f,m)).b;if(b.size<=155000)break}
   await api('kalph?id='+HR.id,b,1,30000);
   hap('ok');
   toast('写真を​アップしました');
   hamR(HR.id)
  }catch(e){e.name=='EncodingError'?toast('この​写真は​開けませんでした'):hmNo(e)}
 },
 async hmGx(){try{await api('kalph?id='+HR.id,new Blob([]),1);hamR(HR.id)}catch(e){hmNo(e)}},
 async hmV(i){
  const m=HR.l.find(m=>m.id==i),u=await hmPic(HR.id,m);
  if(!u)return;
  sheet(`<h2>${esc(m.n)}</h2><img class="hmbig" src="${u}" alt="${esc(m.n)}の編みかけ写真"><button class="btn wd" data-a="hamR" data-id="${HR.id}">部屋に戻る</button>`)
 },
 hmW(){
  const id=HR.id;
  if(!S.projects.some(p=>p.status!='done'))return toast('先に​作品を​ひとつ作ってください');
  sheet(`<h2>自分の​作品を​選ぶ</h2><p>選んだ​作品の​段数が​この​部屋に​見えます。</p><form data-hf="w" data-id="${id}">${hmPicks(S.hm?.[id]||'')}</form>`)
 },
 async hmI(){
  const u=location.origin+location.pathname+'#h='+HR.id,t=`「${HR.n}」を​いっしょに​編もう`;
  if(navigator.share)try{await navigator.share({title:'あみもり いっしょ編み',text:t,url:u});return}catch(e){if(e.name=='AbortError')return}
  dCopy(u)
 },
 hmE(){hamN(HR)},
 hmO(){confirmSheet('この​部屋を​出ますか？','部屋に​アップした​自分の​段数と​写真が​消えます。​自分の​作品の​記録は​そのまま残ります。','hmO2',HR.id,'部屋を出る')},
 async hmO2(id){try{await api('kal',{op:'leave',id});if(S.hm)delete S.hm[id];save();HL=null;hmB=0;toast('部屋を出ました');hamS()}catch(e){hmNo(e)}},
 hmK(){
  sheet(`<h2>メンバーを外す</h2><p>外した​人は、​この​部屋に​もう​一度入れません。</p><div class="grp">${HR.l.filter(m=>!m.me).map(m=>`<div class="gr bnr">${hmFace(m)}<span><b>${esc(m.n)}</b></span><button class="btn bad" data-a="hmK2" data-id="${m.id}">外す</button></div>`).join('')}</div>`)
 },
 async hmK2(to,e,el){if(!twice(el,'もう​一度押すと​外します'))return;try{await api('kal',{op:'kick',id:HR.id,to});hamR(HR.id)}catch(e){hmNo(e)}}
});
document.addEventListener('submit',async e=>{
 const f=e.target,k=f.dataset?.hf;
 if(!k)return;
 e.preventDefault();
 const d=Object.fromEntries(new FormData(f)),b=$('button.main',f),id=f.dataset.id,pid=hmPick();
 if(k=='w'){(S.hm||={})[id]=pid;delete HMS['j'+id];save();return hamR(id)}
 if(d.u&&!/^https:/.test(lkUrl(d.u)))return toast('リンクを​もう​一度確認してください。​httpsで​始まる​アドレスだけ使えます');
 if(b)b.disabled=true;
 try{
  let r;
  const e=+d.d?Date.now()+d.d*864e5:HR?.e;
  if(k=='new')r=await api('kal',{op:'new',n:d.n.trim(),p:d.p.trim(),u:lkUrl(d.u),k:kindOf(P(pid)||{kind:'etc'}),e,...hmPut(P(pid))});
  if(k=='edit')r=await api('kal',{op:'edit',id,n:d.n.trim(),p:d.p.trim(),u:lkUrl(d.u),e});
  if(k=='join')r=await api('kal',{op:'join',id,...hmPut(P(pid))});
  if(k!='edit'&&pid)(S.hm||={})[r.id]=pid;
  save();
  HL=null;
  hmB=0;
  hap('ok');
  await hamR(r.id);
  if(k=='new')toast('部屋を​開きました。​さあ、​友だちを​呼びましょう');
  if(k=='join')toast('いっしょに​編めるようになりました！')
 }catch(e){if(b)b.disabled=false;hmNo(e)}
});
addEventListener('hashchange',hmHash);
