/* ---------- 막힌 단 도움: 먼저 뜬 사람들이 어떻게 넘겼는지 교실 수업과 첫 컵받침의 단마다 쌓인다 ---------- */
const HLP={s:'',r:null,d:null,all:0,c:null};
// 교실에서 시작한 컵받침인지. 예전에 만든 것도 알아본다
const hpCo=p=>!!p&&p.kind=='coaster'&&p.goal==16&&(p.ed||(p.marks||[]).map(m=>m.row).sort((a,b)=>a-b).join()=='1,5,10,16');
const hpU=()=>`help?s=${HLP.s}${HLP.r!=null?'&r='+HLP.r:''}&g=${LANG}`;
const hpBox=(s,r=null)=>{HLP.s=s;HLP.r=r;HLP.d=null;HLP.all=0;hpLoad();return'<h3>먼저 뜬 사람들의 방법</h3><div id="hpb"><p class="muted">불러오는 중이에요</p></div>'};
async function hpLoad(){
 const k=HLP.s+HLP.r;
 try{const d=await api(hpU());if(k!=HLP.s+HLP.r)return;HLP.d=d;hpDraw()}catch(x){
  const e=$('#hpb');
  if(e&&k==HLP.s+HLP.r)e.innerHTML='<p class="muted">방법을 불러오지 못했어요.</p><button class="btn wd" data-a="hpAg">다시 불러오기</button>'
 }
}
const hpTip=q=>`<div class="hpt"><p>${esc(q.x)}</p><div><small>${esc(q.n)}${HLP.r!=null&&q.r!=null?`, ${q.r}단에서`:''}</small>${q.my?`<button data-a="hpDel" data-id="${q.i}">지우기</button><span>도움 ${q.u}번</span>`:`<button data-a="hpRep" data-id="${q.i}">신고</button><button class="hpu" data-a="hpUp" data-id="${q.i}" aria-pressed="${!!q.uy}">도움 됐어요${q.u?' '+q.u:''}</button>`}</div></div>`;
function hpDraw(){
 const e=$('#hpb'),d=HLP.d;
 if(!e||!d)return;
 let l=d.l.filter(q=>!tkNo(q.w)&&!RPD.has('p'+q.i));
 if(HLP.r!=null)l=l.map((q,i)=>[q,i]).sort((a,b)=>Math.abs((a[0].r??99)-HLP.r)-Math.abs((b[0].r??99)-HLP.r)||a[1]-b[1]).map(q=>q[0]);
 const n=HLP.all?l.length:3;
 e.innerHTML=`${d.k?`<p class="muted">${d.ok?`${d.k}명이 여기서 막혔고, ${d.ok}명이 넘겼어요.`:`${d.k}명이 여기서 막혔어요.`}</p>`:''}${l.length?l.slice(0,n).map(hpTip).join('')+(l.length>n?`<button class="btn wd" data-a="hpAll">${l.length-n}개 더 보기</button>`:''):'<p class="hpe">아직 남긴 방법이 없어요. 넘긴 방법을 처음으로 남겨 보세요.</p>'}<div class="row">${d.me==1?'<button class="btn main" data-a="hpOk">넘겼어요!</button>':`${d.me?'':'<button class="btn" data-a="hpSt">여기서 막혔어요</button>'}<button class="btn" data-a="hpNew">방법 남기기</button>`}</div>`
}
// 첫 컵받침: 지금 뜨는 단에 맞는 코코의 답과 사람들의 방법을 한곳에 모은다
function hpRowS(){
 const p=cur();
 if(!hpCo(p))return;
 const r=Math.min(16,Math.max(0,Math.floor(p.rows))),
 L=k=>EDU.findIndex(e=>e.i==k),
 g=r<1?'d':r<15?'e':'i',
 f=[...(r<1?EDU[L('c')].f:[]),...EDU[L(g)].f,...(r<15?[]:EDU[L('j')].f)];
 sheet(`<h2>${r?`컵받침 ${r}단에서 막혔나요?`:'첫 줄에서 막혔나요?'}</h2><h3>코코의 답</h3>${f.map(([a,b])=>`<div class="edf"><b>${a}</b><p>${b}</p></div>`).join('')}<button class="btn wd" data-a="edGo" data-id="${L(g)}">그림으로 다시 보기</button>${hpBox('j',r)}`)
}
const hpP=v=>{if(HLP.r==null)return;const p=cur();if(!hpCo(p))return;p.hs=v;save();if(tab=='home')panel()};
async function hpDo(o,el){
 if(!S.town){joinSheet();return null}if(el)el.disabled=true;
 try{return await api('help',{s:HLP.s,...HLP.r!=null?{r:HLP.r}:{},g:LANG,...o})}catch(x){x.message=='slow'||x.message=='net'?oops(x):x.message=='none'&&o.i?toast('지워진 방법이에요'):bdErr(x);if(el)el.disabled=false;return null}
}
const hpAsk=t=>sheet(`<h2>${t}</h2><label class="f">어떻게 넘겼어요?<textarea id="hpx" maxlength="200" rows="4" placeholder="예: 마지막 코에 옷핀을 걸어 뒀더니 안 놓쳤어요"></textarea></label><p class="muted">한 줄이면 충분해요. 올리기 전에 코코가 살펴보고, 뜨숲의 모두가 볼 수 있어요.</p><button class="btn main wd" data-a="hpPut" style="margin-bottom:8px">남기기</button><button class="btn wd" data-a="hpBk">다음에 할게요</button>`);
const hpBk=()=>HLP.r!=null?hpRowS():edPage();
Object.assign(A,{
 hpRow(){hpRowS()},
 hpAg(){hpLoad()},
 hpAll(){HLP.all=1;hpDraw()},
 hpBk(){hpBk()},
 hpNew(){if(!S.town)return joinSheet();hpAsk('방법 남기기')},
 async hpSt(q,e,el){
  if(!S.town)return toast('위의 답을 하나씩 다시 해 봐요. 사람들 방법은 뜨숲에 이사 오면 볼 수 있어요');
  const r=await hpDo({op:'st'},el);
  if(!r)return;
  Object.assign(HLP.d,r);
  hpP(1);
  hpDraw();
  toast(HLP.d.l.length?'방법을 하나씩 해 봐요. 넘기면 알려 주세요':'천천히 다시 해 봐요. 넘기면 알려 주세요')
 },
 async hpOk(q,e,el){const r=await hpDo({op:'ok'},el);if(!r)return;hpP(0);hap('win');hearts();hpAsk('넘겼네요, 멋져요!')},
 async hpPut(q,e,el){
  const x=$('#hpx').value.trim();
  if(!x)return $('#hpx').focus();
  const r=await hpDo({op:'new',x},el);
  if(!r)return;
  hap('ok');
  hpBk();
  toast('남겼어요. 다음 사람이 덜 헤맬 거예요')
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
  if(r.uy){hap('ok');if(w==1&&r.me==2){hpP(0);toast('넘겼네요! 알려 준 사람에게도 전할게요')}}
 },
 async hpDel(i,e,el){if(!twice(el,'한 번 더'))return;if(await hpDo({op:'del',i},el)){HLP.d.l=HLP.d.l.filter(q=>q.i!=i);hpDraw();toast('지웠어요')}},
 hpRep(i){
  const q=HLP.d.l.find(q=>q.i==i),o={s:HLP.s,...HLP.r!=null?{r:HLP.r}:{},g:LANG};
  if(q)rpSheet('p'+i,q.n,q.x,r=>api('help',{...o,op:'rep',i,...r}))
 }
});
// 교실 첫 화면: 수업마다 방법이 몇 개 있는지, 내 방법이 얼마나 도움이 됐는지
async function hpSum(){
 try{const d=await api('help');HLP.c=d}catch(x){}const d=HLP.c;
 if(!d)return;
 for(const e of document.querySelectorAll('.edl [data-t]')){const n=d.c[e.dataset.t];if(n){e.textContent=`방법 ${n}`;e.hidden=false}}
 const m=$('#hpm');
 if(m&&d.my){m.textContent=`내가 남긴 방법이 ${d.my}번 도움 됐어요`;m.hidden=false}
}
