/* ---------- 막힌 단 도움: 먼저 뜬 사람들이 어떻게 넘겼는지 교실 수업과 첫 컵받침의 단마다 쌓인다 ---------- */
const HLP={s:'',r:null,d:null,all:0,c:null};
// 교실에서 시작한 컵받침인지. 예전에 만든 것도 알아본다
const hpCo=p=>!!p&&p.kind=='coaster'&&p.goal==16&&(p.ed||(p.marks||[]).map(m=>m.row).sort((a,b)=>a-b).join()=='1,5,10,16');
const hpU=()=>`help?s=${HLP.s}${HLP.r!=null?'&r='+HLP.r:''}&g=${LANG}`;
const hpBox=(s,r=null)=>{HLP.s=s;HLP.r=r;HLP.d=null;HLP.all=0;hpLoad();return'<h3>What worked for others</h3><div id="hpb"><p class="muted">Loading</p></div>'};
async function hpLoad(){
 const k=HLP.s+HLP.r;
 try{const d=await api(hpU());if(k!=HLP.s+HLP.r)return;HLP.d=d;hpDraw()}catch(x){
  const e=$('#hpb');
  if(e&&k==HLP.s+HLP.r)e.innerHTML='<p class="muted">Couldn\'t load the tips.</p><button class="btn wd" data-a="hpAg">Reload</button>'
 }
}
const hpTip=q=>`<div class="hpt"><p>${esc(q.x)}</p><div><small>${esc(q.n)}${HLP.r!=null&&q.r!=null?`, row ${q.r}`:''}</small>${q.my?`<button data-a="hpDel" data-id="${q.i}">Delete</button><span>Helped ${q.u}</span>`:`<button data-a="hpRep" data-id="${q.i}">Report</button><button class="hpu" data-a="hpUp" data-id="${q.i}" aria-pressed="${!!q.uy}">Helped me${q.u?' '+q.u:''}</button>`}</div></div>`;
function hpDraw(){
 const e=$('#hpb'),d=HLP.d;
 if(!e||!d)return;
 let l=d.l.filter(q=>!tkNo(q.w)&&!RPD.has('p'+q.i));
 if(HLP.r!=null)l=l.map((q,i)=>[q,i]).sort((a,b)=>Math.abs((a[0].r??99)-HLP.r)-Math.abs((b[0].r??99)-HLP.r)||a[1]-b[1]).map(q=>q[0]);
 const n=HLP.all?l.length:3;
 e.innerHTML=`${d.k?`<p class="muted">${d.ok?`${d.k} got stuck here, and ${d.ok} got past it.`:`${d.k} got stuck here.`}</p>`:''}${l.length?l.slice(0,n).map(hpTip).join('')+(l.length>n?`<button class="btn wd" data-a="hpAll">Show ${l.length-n} more</button>`:''):'<p class="hpe">No tips yet. If you got past it, leave the first one.</p>'}<div class="row">${d.me==1?'<button class="btn main" data-a="hpOk">Got past it!</button>':`${d.me?'':'<button class="btn" data-a="hpSt">I\'m stuck here</button>'}<button class="btn" data-a="hpNew">Leave a tip</button>`}</div>`
}
// 첫 컵받침: 지금 뜨는 단에 맞는 코코의 답과 사람들의 방법을 한곳에 모은다
function hpRowS(){
 const p=cur();
 if(!hpCo(p))return;
 const r=Math.min(16,Math.max(0,Math.floor(p.rows))),
 L=k=>EDU.findIndex(e=>e.i==k),
 g=r<1?'d':r<15?'e':'i',
 f=[...(r<1?EDU[L('c')].f:[]),...EDU[L(g)].f,...(r<15?[]:EDU[L('j')].f)];
 sheet(`<h2>${r?`Stuck on row ${r} of the coaster?`:'Stuck on the first row?'}</h2><h3>Coco's answers</h3>${f.map(([a,b])=>`<div class="edf"><b>${a}</b><p>${b}</p></div>`).join('')}<button class="btn wd" data-a="edGo" data-id="${L(g)}">See it in pictures again</button>${hpBox('j',r)}`)
}
const hpP=v=>{if(HLP.r==null)return;const p=cur();if(!hpCo(p))return;p.hs=v;save();if(tab=='home')panel()};
async function hpDo(o,el){
 if(!S.town){joinSheet();return null}if(el)el.disabled=true;
 try{return await api('help',{s:HLP.s,...HLP.r!=null?{r:HLP.r}:{},g:LANG,...o})}catch(x){x.message=='slow'||x.message=='net'?oops(x):x.message=='none'&&o.i?toast('That tip was deleted'):bdErr(x);if(el)el.disabled=false;return null}
}
const hpAsk=t=>sheet(`<h2>${t}</h2><label class="f">How did you get past it?<textarea id="hpx" maxlength="200" rows="4" placeholder="Example: I hooked a safety pin on the last stitch so I wouldn't miss it"></textarea></label><p class="muted">One line is enough. Coco checks it first, then everyone in Knitwood can see it.</p><button class="btn main wd" data-a="hpPut" style="margin-bottom:8px">Leave it</button><button class="btn wd" data-a="hpBk">Maybe later</button>`);
const hpBk=()=>HLP.r!=null?hpRowS():edPage();
Object.assign(A,{
 hpRow(){hpRowS()},
 hpAg(){hpLoad()},
 hpAll(){HLP.all=1;hpDraw()},
 hpBk(){hpBk()},
 hpNew(){if(!S.town)return joinSheet();hpAsk('Leave a tip')},
 async hpSt(q,e,el){
  if(!S.town)return toast('Try the answers above one by one. Move into the forest to see how others got past it.');
  const r=await hpDo({op:'st'},el);
  if(!r)return;
  Object.assign(HLP.d,r);
  hpP(1);
  hpDraw();
  toast(HLP.d.l.length?'Try them one at a time. Tell us when you get past it':'Try again slowly. Tell us when you get past it')
 },
 async hpOk(q,e,el){const r=await hpDo({op:'ok'},el);if(!r)return;hpP(0);hap('win');hearts();hpAsk('You got past it. Nice!')},
 async hpPut(q,e,el){
  const x=$('#hpx').value.trim();
  if(!x)return $('#hpx').focus();
  const r=await hpDo({op:'new',x},el);
  if(!r)return;
  hap('ok');
  hpBk();
  toast('Saved. The next person will have it easier')
 },
 async hpUp(i,e,el){
  const r=await hpDo({op:'up',i},el);
  if(!r)return;
  const q=HLP.d.l.find(q=>q.i==i);
  q.u=r.u;
  q.uy=r.uy;
  const w=HLP.d.me;
  HLP.d.me=r.me;
  HLP.d.k=r.k;
  HLP.d.ok=r.ok;
  hpDraw();
  if(r.uy){hap('ok');if(w==1&&r.me==2){hpP(0);toast('You got past it! We\'ll tell the person who helped')}}
 },
 async hpDel(i,e,el){if(!twice(el,'Tap again'))return;if(await hpDo({op:'del',i},el)){HLP.d.l=HLP.d.l.filter(q=>q.i!=i);hpDraw();toast('Deleted')}},
 hpRep(i){
  const q=HLP.d.l.find(q=>q.i==i),o={s:HLP.s,...HLP.r!=null?{r:HLP.r}:{},g:LANG};
  if(q)rpSheet('p'+i,q.n,q.x,r=>api('help',{...o,op:'rep',i,...r}))
 }
});
// 교실 첫 화면: 수업마다 방법이 몇 개 있는지, 내 방법이 얼마나 도움이 됐는지
async function hpSum(){
 try{const d=await api('help');HLP.c=d}catch(x){}const d=HLP.c;
 if(!d)return;
 for(const e of document.querySelectorAll('.edl [data-t]')){const n=d.c[e.dataset.t];if(n){e.textContent=`Tips ${n}`;e.hidden=false}}
 const m=$('#hpm');
 if(m&&d.my){m.textContent=`Times your tips helped: ${d.my}`;m.hidden=false}
}
