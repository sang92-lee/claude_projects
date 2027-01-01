/* ---------- 막힌 단 도움: 먼저 뜬 사람들이 어떻게 넘겼는지 교실 수업과 첫 컵받침의 단마다 쌓인다 ---------- */
const HLP={s:'',r:null,d:null,all:0,c:null};
// 교실에서 시작한 컵받침인지. 예전에 만든 것도 알아본다
const hpCo=p=>!!p&&p.kind=='coaster'&&p.goal==16&&(p.ed||(p.marks||[]).map(m=>m.row).sort((a,b)=>a-b).join()=='1,5,10,16');
const hpU=()=>`help?s=${HLP.s}${HLP.r!=null?'&r='+HLP.r:''}&g=${LANG}`;
const hpBox=(s,r=null)=>{HLP.s=s;HLP.r=r;HLP.d=null;HLP.all=0;hpLoad();return'<h3>先に​編んだ​人たちの​方法</h3><div id="hpb"><p class="muted">読み込み中です</p></div>'};
async function hpLoad(){
 const k=HLP.s+HLP.r;
 try{const d=await api(hpU());if(k!=HLP.s+HLP.r)return;HLP.d=d;hpDraw()}catch(x){
  const e=$('#hpb');
  if(e&&k==HLP.s+HLP.r)e.innerHTML='<p class="muted">方法を​読み込めませんでした。</p><button class="btn wd" data-a="hpAg">もう​一度読み込む</button>'
 }
}
const hpTip=q=>`<div class="hpt"><p>${esc(q.x)}</p><div><small>${esc(q.n)}${HLP.r!=null&&q.r!=null?`、${q.r}段目`:''}</small>${q.my?`<button data-a="hpDel" data-id="${q.i}">消す</button><span>役立ち ${q.u}</span>`:`<button data-a="hpRep" data-id="${q.i}">通報</button><button class="hpu" data-a="hpUp" data-id="${q.i}" aria-pressed="${!!q.uy}">役に​立った​${q.u?' '+q.u:''}</button>`}</div></div>`;
function hpDraw(){
 const e=$('#hpb'),d=HLP.d;
 if(!e||!d)return;
 let l=d.l.filter(q=>!tkNo(q.w)&&!RPD.has('p'+q.i));
 if(HLP.r!=null)l=l.map((q,i)=>[q,i]).sort((a,b)=>Math.abs((a[0].r??99)-HLP.r)-Math.abs((b[0].r??99)-HLP.r)||a[1]-b[1]).map(q=>q[0]);
 const n=HLP.all?l.length:3;
 e.innerHTML=`${d.k?`<p class="muted">${d.ok?`${d.k}人が​ここで​困り、​${d.ok}人が​乗り越えました。`:`${d.k}人が​ここで​困りました。`}</p>`:''}${l.length?l.slice(0,n).map(hpTip).join('')+(l.length>n?`<button class="btn wd" data-a="hpAll">あと​${l.length-n}件見る</button>`:''):'<p class="hpe">まだ​方法が​ありません。​乗り越えた​方法を​最初に​残してみましょう。</p>'}<div class="row">${d.me==1?'<button class="btn main" data-a="hpOk">できました！</button>':`${d.me?'':'<button class="btn" data-a="hpSt">ここで困った</button>'}<button class="btn" data-a="hpNew">方法を残す</button>`}</div>`
}
// 첫 컵받침: 지금 뜨는 단에 맞는 코코의 답과 사람들의 방법을 한곳에 모은다
function hpRowS(){
 const p=cur();
 if(!hpCo(p))return;
 const r=Math.min(16,Math.max(0,Math.floor(p.rows))),
 L=k=>EDU.findIndex(e=>e.i==k),
 g=r<1?'d':r<15?'e':'i',
 f=[...(r<1?EDU[L('c')].f:[]),...EDU[L(g)].f,...(r<15?[]:EDU[L('j')].f)];
 sheet(`<h2>${r?`コースターの​${r}段目で​困りましたか？`:'最初の​段で​困りましたか？'}</h2><h3>ココの答え</h3>${f.map(([a,b])=>`<div class="edf"><b>${a}</b><p>${b}</p></div>`).join('')}<button class="btn wd" data-a="edGo" data-id="${L(g)}">絵で​もう​一度見る</button>${hpBox('j',r)}`)
}
const hpP=v=>{if(HLP.r==null)return;const p=cur();if(!hpCo(p))return;p.hs=v;save();if(tab=='home')panel()};
async function hpDo(o,el){
 if(!S.town){joinSheet();return null}if(el)el.disabled=true;
 try{return await api('help',{s:HLP.s,...HLP.r!=null?{r:HLP.r}:{},g:LANG,...o})}catch(x){x.message=='slow'||x.message=='net'?oops(x):x.message=='none'&&o.i?toast('削除された​方法です'):bdErr(x);if(el)el.disabled=false;return null}
}
const hpAsk=t=>sheet(`<h2>${t}</h2><label class="f">どうやって​乗り越えましたか？<textarea id="hpx" maxlength="200" rows="4" placeholder="例：最後の目に安全ピンをつけたら、飛ばさなくなりました"></textarea></label><p class="muted">1行で​十分です。​載せる​前に​ココが​確認し、​あみもりのみんなが​見られます。</p><button class="btn main wd" data-a="hpPut" style="margin-bottom:8px">残す</button><button class="btn wd" data-a="hpBk">また今度</button>`);
const hpBk=()=>HLP.r!=null?hpRowS():edPage();
Object.assign(A,{
 hpRow(){hpRowS()},
 hpAg(){hpLoad()},
 hpAll(){HLP.all=1;hpDraw()},
 hpBk(){hpBk()},
 hpNew(){if(!S.town)return joinSheet();hpAsk('方法を残す')},
 async hpSt(q,e,el){
  if(!S.town)return toast('上の​答えを​ひとつずつ試してみてください。​みんなの​方法は​森に​引っ越すと​見られます');
  const r=await hpDo({op:'st'},el);
  if(!r)return;
  Object.assign(HLP.d,r);
  hpP(1);
  hpDraw();
  toast(HLP.d.l.length?'ひとつずつ試してみましょう。​できたら​教えてください':'ゆっくりもう​一度やってみましょう。​できたら​教えてください')
 },
 async hpOk(q,e,el){const r=await hpDo({op:'ok'},el);if(!r)return;hpP(0);hap('win');hearts();hpAsk('乗り越えましたね、​すてきです！')},
 async hpPut(q,e,el){
  const x=$('#hpx').value.trim();
  if(!x)return $('#hpx').focus();
  const r=await hpDo({op:'new',x},el);
  if(!r)return;
  hap('ok');
  hpBk();
  toast('残しました。​次の​人が​迷いにくくなります')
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
  if(r.uy){hap('ok');if(w==1&&r.me==2){hpP(0);toast('乗り越えましたね！​教えてくれた​人にも​伝えます')}}
 },
 async hpDel(i,e,el){if(!twice(el,'もう一度'))return;if(await hpDo({op:'del',i},el)){HLP.d.l=HLP.d.l.filter(q=>q.i!=i);hpDraw();toast('削除しました')}},
 hpRep(i){
  const q=HLP.d.l.find(q=>q.i==i),o={s:HLP.s,...HLP.r!=null?{r:HLP.r}:{},g:LANG};
  if(q)rpSheet('p'+i,q.n,q.x,r=>api('help',{...o,op:'rep',i,...r}))
 }
});
// 교실 첫 화면: 수업마다 방법이 몇 개 있는지, 내 방법이 얼마나 도움이 됐는지
async function hpSum(){
 try{const d=await api('help');HLP.c=d}catch(x){}const d=HLP.c;
 if(!d)return;
 for(const e of document.querySelectorAll('.edl [data-t]')){const n=d.c[e.dataset.t];if(n){e.textContent=`方法 ${n}`;e.hidden=false}}
 const m=$('#hpm');
 if(m&&d.my){m.textContent=`あなたの​方法が​${d.my}回役に​立ちました`;m.hidden=false}
}
