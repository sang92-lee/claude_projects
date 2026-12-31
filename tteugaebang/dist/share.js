/* 뜨친에게 도안 보내기: 뜨친 한 사람에게만 가고, 받거나 14일이 지나면 서버에서 지워진다 */
let SHP=null;
const SHM=30;
const shWhat=(n,u)=>[n?`${n}쪽`:'',u?`링크 ${u}개`:''].filter(Boolean).join(', ');
const shErr=x=>{
 const m=x.message;
 toast(m=='full'?'그 뜨친의 받은 도안이 가득 찼어요. 받고 나면 다시 보내 주세요':m=='slow'?'오늘은 많이 보냈어요. 내일 다시 보내 주세요':m=='none'?'이제 없는 도안이에요':'잘 안 됐어요. 인터넷을 확인해 주세요')
};
async function shSheet(id){
 const p=P(id);
 if(!p)return;
 if(!S.town){joinSheet();return toast('집이 생기면 뜨친과 도안을 나눌 수 있어요')}
 const n=p.pages?.length||0,u=(p.links||[]).length;
 if(!n&&!u)return toast('먼저 도안을 넣어 주세요');
 let d;
 try{d=await api('pals')}catch(e){return oops(e)}
 if(!d.fr.length)return sheet(`<h2>뜨친에게 도안 보내기</h2><div class="bde"><b>아직 뜨친이 없어요</b><p>놀러 간 집에서 뜨친 요청을 보내 보세요.</p></div><button class="btn main wd" data-a="twPals">뜨친 찾기</button>`);
 sheet(`<h2>뜨친에게 도안 보내기</h2><p class="muted">${esc(p.name)}, ${shWhat(Math.min(n,SHM),u)}${n>SHM?`. 한 번에 ${SHM}쪽까지 가요`:''}</p><p class="pl">누구에게 보낼까요?</p><div class="grp shl" role="radiogroup" aria-label="받을 뜨친">${d.fr.map(h=>`<button class="gr shr" role="radio" aria-checked="false" data-a="shTo" data-id="${h.id}">${h.k?faceS(h):''}<b>${esc(h.n)}</b></button>`).join('')}</div><label class="shc"><input type="checkbox" id="shok"><span>내가 만들었거나, 나눠도 된다고 한 도안이에요</span></label><p class="muted">산 도안은 만든 사람의 것이라 보낼 수 없어요. 펜으로 쓴 필기는 빼고 보내요.</p><button class="btn main wd" data-a="shGo" data-id="${id}">보내기</button>`);
 fillImgs($('#sheet'))
}
const shRow=q=>`<div class="twr"><span class="shi"><b>${esc(q.m)}</b><small>${esc(q.n)}, ${shWhat(q.r.length,q.u.length)}</small></span><button class="btn main" data-a="shGet" data-id="${q.i}">받기</button><button class="btn" data-a="shNo" data-id="${q.i}">지우기</button></div>`;
Object.assign(A,{
 shS:id=>shSheet(id),
 shV:()=>{const id=view.id;A.closeV();return shSheet(id)},
 shTo(i,e,el){for(const b of document.querySelectorAll('.shr'))b.setAttribute('aria-checked',b==el)},
 async shGo(id,e,el){
  const to=$('.shr[aria-checked=true]')?.dataset.id,p=P(id);
  if(!to)return toast('받을 뜨친을 골라 주세요');
  if(!$('#shok').checked)return toast('나눠도 되는 도안인지 확인하고 체크해 주세요');
  if(SHP)return;
  SHP=1;
  el.disabled=true;
  const L=(p.pages||[]).slice(0,SHM);
  let i=0;
  try{
   const B=[];
   for(const g of L){const b=await get('blob',g.b);if(b)B.push([g,b])}
   if(B.length<L.length){el.disabled=false;el.textContent='보내기';return toast('아직 이 폰에 안 내려온 쪽이 있어요. 잠시 뒤에 다시 보내 주세요')}
   i=(await api('pat',{op:'new',to,m:p.name,k:p.kind,r:B.map(([g])=>g.r),u:(p.links||[]).slice(0,10).map(l=>[l.u,l.t||'']),x:B.flatMap(([g],n)=>(g.links||[]).filter(l=>l.u?.length<=300).map(l=>[n,l.u,...[l.x,l.y,l.w,l.h].map(v=>Math.round(v*1e4)/1e4)])).slice(0,40)})).i;
   for(let n=0;n<B.length;n++){
    el.textContent=`${B.length}쪽 중 ${n+1}쪽 보내는 중`;
    let o;
    for(const m of[1600,1350,1100,900,700]){o=(await shrink(B[n][1],m)).b;if(o.size<=300000)break}
    await api(`patpg?i=${i}&n=${n}`,o,1,40000)
   }
   await api('pat',{op:'done',i});
   hap('ok');
   close();
   toast('도안을 보냈어요. 받으면 뜨친의 작품에 들어가요')
  }
  catch(x){if(i)api('pat',{op:'del',i}).catch(()=>{});el.disabled=false;el.textContent='보내기';shErr(x)}finally{SHP=null}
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
    note:`${q.n} 님이 보내 준 도안`,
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
   toast('도안을 받았어요. 쉬는 중인 작품에 넣어 두었어요')
  }
  catch(x){for(const k of ids)await del('blob',k);el.disabled=false;el.textContent='받기';shErr(x)}finally{SHP=null}
 },
 async shNo(i,e,el){if(!twice(el,'한 번 더 누르면 지워져요'))return;try{await api('pat',{op:'del',i})}catch(x){}palsDraw()}
});
