/* 뜨친에게 도안 보내기: 뜨친 한 사람에게만 가고, 받거나 14일이 지나면 서버에서 지워진다 */
let SHP=null;
const SHM=30;
const shWhat=(n,u)=>[n?`Pages: ${n}`:'',u?`Links: ${u}`:''].filter(Boolean).join(', ');
const shErr=x=>{
 const m=x.message;
 toast(m=='full'?'Your pal\'s pattern inbox is full. Try again after they collect some':m=='slow'?'You\'ve sent a lot today. Please try again tomorrow':m=='none'?'This pattern is no longer here':'That didn\'t work. Please check your connection')
};
async function shSheet(id){
 const p=P(id);
 if(!p)return;
 if(!S.town){joinSheet();return toast('Once you have a home, you can share patterns with pals')}
 const n=p.pages?.length||0,u=(p.links||[]).length;
 if(!n&&!u)return toast('Add a pattern first');
 let d;
 try{d=await api('pals')}catch(e){return oops(e)}
 if(!d.fr.length)return sheet(`<h2>Send pattern to a pal</h2><div class="bde"><b>No knit pals yet</b><p>Send a pal request from a home you visit.</p></div><button class="btn main wd" data-a="twPals">Find pals</button>`);
 sheet(`<h2>Send pattern to a pal</h2><p class="muted">${esc(p.name)}, ${shWhat(Math.min(n,SHM),u)}${n>SHM?`. Up to ${SHM} pages at a time`:''}</p><p class="pl">Who is it for?</p><div class="grp shl" role="radiogroup" aria-label="Pal to receive it">${d.fr.map(h=>`<button class="gr shr" role="radio" aria-checked="false" data-a="shTo" data-id="${h.id}">${h.k?faceS(h):''}<b>${esc(h.n)}</b></button>`).join('')}</div><label class="shc"><input type="checkbox" id="shok"><span>I made this pattern, or I'm allowed to share it</span></label><p class="muted">Purchased patterns belong to their maker, so they can't be sent. Your pen notes are left out.</p><button class="btn main wd" data-a="shGo" data-id="${id}">Send</button>`);
 fillImgs($('#sheet'))
}
const shRow=q=>`<div class="twr"><span class="shi"><b>${esc(q.m)}</b><small>${esc(q.n)}, ${shWhat(q.r.length,q.u.length)}</small></span><button class="btn main" data-a="shGet" data-id="${q.i}">Get</button><button class="btn" data-a="shNo" data-id="${q.i}">Delete</button></div>`;
Object.assign(A,{
 shS:id=>shSheet(id),
 shV:()=>{const id=view.id;A.closeV();return shSheet(id)},
 shTo(i,e,el){for(const b of document.querySelectorAll('.shr'))b.setAttribute('aria-checked',b==el)},
 async shGo(id,e,el){
  const to=$('.shr[aria-checked=true]')?.dataset.id,p=P(id);
  if(!to)return toast('Choose a pal to receive it');
  if(!$('#shok').checked)return toast('Check the box if this pattern is okay to share');
  if(SHP)return;
  SHP=1;
  el.disabled=true;
  const L=(p.pages||[]).slice(0,SHM);
  let i=0;
  try{
   const B=[];
   for(const g of L){const b=await get('blob',g.b);if(b)B.push([g,b])}
   if(B.length<L.length){el.disabled=false;el.textContent='Send';return toast('Some pages haven\'t reached this phone yet. Please send it again in a moment')}
   i=(await api('pat',{op:'new',to,m:p.name,k:p.kind,r:B.map(([g])=>g.r),u:(p.links||[]).slice(0,10).map(l=>[l.u,l.t||'']),x:B.flatMap(([g],n)=>(g.links||[]).filter(l=>l.u?.length<=300).map(l=>[n,l.u,...[l.x,l.y,l.w,l.h].map(v=>Math.round(v*1e4)/1e4)])).slice(0,40)})).i;
   for(let n=0;n<B.length;n++){
    el.textContent=`Sending page ${n+1} of ${B.length}`;
    let o;
    for(const m of[1600,1350,1100,900,700]){o=(await shrink(B[n][1],m)).b;if(o.size<=300000)break}
    await api(`patpg?i=${i}&n=${n}`,o,1,40000)
   }
   await api('pat',{op:'done',i});
   hap('ok');
   close();
   toast('Pattern sent. It\'ll join your pal\'s projects when they get it')
  }
  catch(x){if(i)api('pat',{op:'del',i}).catch(()=>{});el.disabled=false;el.textContent='Send';shErr(x)}finally{SHP=null}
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
    note:`Pattern from ${q.n}`,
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
   toast('Got the pattern. It\'s in your paused projects')
  }
  catch(x){for(const k of ids)await del('blob',k);el.disabled=false;el.textContent='Get';shErr(x)}finally{SHP=null}
 },
 async shNo(i,e,el){if(!twice(el,'Tap again to delete'))return;try{await api('pat',{op:'del',i})}catch(x){}palsDraw()}
});
