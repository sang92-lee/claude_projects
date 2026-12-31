/* 뜨친에게 도안 보내기: 뜨친 한 사람에게만 가고, 받거나 14일이 지나면 서버에서 지워진다 */
let SHP=null;
const SHM=30;
const shWhat=(n,u)=>[n?`${n}ページ`:'',u?`リンク ${u}つ`:''].filter(Boolean).join(', ');
const shErr=x=>{
 const m=x.message;
 toast(m=='full'?'編みともの受け取り箱がいっぱいです。受け取ったあとにもう一度送ってください':m=='slow'?'今日はたくさん送りました。明日もう一度送ってください':m=='none'?'もうない編み図です':'うまくいきませんでした。インターネットを確認してください')
};
async function shSheet(id){
 const p=P(id);
 if(!p)return;
 if(!S.town){joinSheet();return toast('家ができると、編みともと編み図を分け合えます')}
 const n=p.pages?.length||0,u=(p.links||[]).length;
 if(!n&&!u)return toast('先に編み図を入れてください');
 let d;
 try{d=await api('pals')}catch(e){return oops(e)}
 if(!d.fr.length)return sheet(`<h2>編みともに編み図を送る</h2><div class="bde"><b>まだ編みともがいません</b><p>遊びに行った家で編みともの申請を送ってみてください。</p></div><button class="btn main wd" data-a="twPals">編みともを探す</button>`);
 sheet(`<h2>編みともに編み図を送る</h2><p class="muted">${esc(p.name)}, ${shWhat(Math.min(n,SHM),u)}${n>SHM?`。一度に${SHM}ページまで送れます`:''}</p><p class="pl">だれに送りますか？</p><div class="grp shl" role="radiogroup" aria-label="受け取る編みとも">${d.fr.map(h=>`<button class="gr shr" role="radio" aria-checked="false" data-a="shTo" data-id="${h.id}">${h.k?faceS(h):''}<b>${esc(h.n)}</b></button>`).join('')}</div><label class="shc"><input type="checkbox" id="shok"><span>自分で作ったか、分けてもよいと言われた編み図です</span></label><p class="muted">買った編み図は作った人のものなので送れません。ペンの書き込みは入れずに送ります。</p><button class="btn main wd" data-a="shGo" data-id="${id}">送る</button>`);
 fillImgs($('#sheet'))
}
const shRow=q=>`<div class="twr"><span class="shi"><b>${esc(q.m)}</b><small>${esc(q.n)}, ${shWhat(q.r.length,q.u.length)}</small></span><button class="btn main" data-a="shGet" data-id="${q.i}">受け取る</button><button class="btn" data-a="shNo" data-id="${q.i}">消す</button></div>`;
Object.assign(A,{
 shS:id=>shSheet(id),
 shV:()=>{const id=view.id;A.closeV();return shSheet(id)},
 shTo(i,e,el){for(const b of document.querySelectorAll('.shr'))b.setAttribute('aria-checked',b==el)},
 async shGo(id,e,el){
  const to=$('.shr[aria-checked=true]')?.dataset.id,p=P(id);
  if(!to)return toast('受け取る編みともを選んでください');
  if(!$('#shok').checked)return toast('分けてもよい編み図か確かめて、チェックを入れてください');
  if(SHP)return;
  SHP=1;
  el.disabled=true;
  const L=(p.pages||[]).slice(0,SHM);
  let i=0;
  try{
   const B=[];
   for(const g of L){const b=await get('blob',g.b);if(b)B.push([g,b])}
   if(B.length<L.length){el.disabled=false;el.textContent='送る';return toast('まだこのスマホに届いていないページがあります。少ししてからもう一度送ってください')}
   i=(await api('pat',{op:'new',to,m:p.name,k:p.kind,r:B.map(([g])=>g.r),u:(p.links||[]).slice(0,10).map(l=>[l.u,l.t||'']),x:B.flatMap(([g],n)=>(g.links||[]).filter(l=>l.u?.length<=300).map(l=>[n,l.u,...[l.x,l.y,l.w,l.h].map(v=>Math.round(v*1e4)/1e4)])).slice(0,40)})).i;
   for(let n=0;n<B.length;n++){
    el.textContent=`${B.length}ページ中 ${n+1}ページ目を送っています`;
    let o;
    for(const m of[1600,1350,1100,900,700]){o=(await shrink(B[n][1],m)).b;if(o.size<=300000)break}
    await api(`patpg?i=${i}&n=${n}`,o,1,40000)
   }
   await api('pat',{op:'done',i});
   hap('ok');
   close();
   toast('編み図を送りました。受け取ると編みともの作品に入ります')
  }
  catch(x){if(i)api('pat',{op:'del',i}).catch(()=>{});el.disabled=false;el.textContent='送る';shErr(x)}finally{SHP=null}
 },
 async shGet(i,e,el){
  if(SHP)return;
  SHP=1;
  el.disabled=true;
  const ids=[];
  try{
   const q=(await api('pat',{op:'one',i})),pg=[];
   for(let n=0;n<q.r.length;n++){
    el.textContent=`${n+1}/${q.r.length}`;
    const r=await fetch(`${API}patpg?i=${i}&n=${n}`,{headers:{'x-yarn':S.fk},cache:'no-store',signal:AbortSignal.timeout(40000)});
    if(!r.ok)throw Error(r.status==404?'none':'net');
    const id=uid();
    await put('blob',id,await r.blob());
    ids.push(id);
    const lk=(q.x||[]).filter(v=>v[0]==n).map(([,u,x,y,w,h])=>({u,x,y,w,h}));
    pg.push({b:id,r:q.r[n],...(lk.length?{links:lk}:{})})
   }
   const p={
    id:uid(),
    kind:WORKS[q.k]?q.k:'etc',
    name:q.m,
    rows:0,
    goal:0,
    unit:'row',
    rep:0,
    sec:0,
    status:'wait',
    color:'#E8B25C',
    mix:[],
    needle:'',
    note:`${q.n}さんが送ってくれた編み図`,
    marks:[],
    photos:[],
    pages:pg,
    links:q.u.map(([u,t])=>t?{u,t}:{u}),
    created:Date.now()
   };
   S.projects.push(p);
   save();
   await api('pat',{op:'del',i}).catch(()=>{});
   hap('win');
   openP(p.id);
   toast('編み図を受け取りました。お休み中の作品に入れておきました')
  }
  catch(x){for(const k of ids)await del('blob',k);el.disabled=false;el.textContent='受け取る';shErr(x)}finally{SHP=null}
 },
 async shNo(i,e,el){if(!twice(el,'もう一度押すと消えます'))return;try{await api('pat',{op:'del',i})}catch(x){}palsDraw()}
});
