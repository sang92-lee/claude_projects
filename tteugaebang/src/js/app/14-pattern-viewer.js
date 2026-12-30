/* ---------- 도안 보기 ---------- */
let strokes={};
async function openV(id){
 const p=P(id);
 if(!p.pages?.length)return addPages(p);
 p.guide||={on:false,p:0,y:.8,h:.03,up:true};
 strokes={};
 for(const g of p.pages)strokes[g.b]=await get('kv','st:'+g.b)||[];
 view={id,tool:'hand',z:p.zoom||1,hist:[]};
 close();
 vdraw();
 $('#viewer [data-a=closeV]').focus({preventScroll:true});
 document.body.style.overflow='hidden';
 const s=$('.vs');
 // 폰을 눕혔거나 다른 폰에서 봤으면 쪽 너비가 다르다. 너비에 맞춰 같은 자리를 찾는다
 const w=$('.vs .pg').offsetWidth;
 s.scrollTop=(p.scroll||0)*w/(p.sw||w);
 window.bxMiss?.()
}
// 다시 그려도 누르던 단추에 그대로 머문다
const vFo=()=>{const e=document.activeElement?.closest?.('#viewer [data-a]'),s=e&&`#viewer [data-a="${e.dataset.a}"]`+(e.dataset.id?`[data-id="${e.dataset.id}"]`:'');return()=>s&&$(s)?.focus({preventScroll:true})};
function vdraw(){
 const fo=vFo();
 const p=P(view.id),v=$('#viewer'),old=$('.vs')?.scrollTop,ol=$('.vs')?.scrollLeft;
 v.hidden=false;
 v.innerHTML=`<div class="vt"><button data-a="closeV" aria-label="닫기" style="font-size:24px">‹</button><button data-a="guide" aria-pressed="${p.guide.on}">단 표시줄</button>${[['hand','넘기기'],['pen','펜'],['hl','형광펜'],['er','지우개']].map(([k,n])=>`<button data-a="tool" data-id="${k}" aria-pressed="${view.tool==k}">${n}</button>`).join('')}<button data-a="undo">되돌리기</button><button data-a="zoom" data-id="-1" aria-label="작게">−</button><button data-a="zoom" data-id="1" aria-label="크게">+</button><button data-a="addPg">쪽 넣기</button><button data-a="shV">뜨친에게</button><button data-a="clearPg">도안 비우기</button></div>
 <div class="vs ${view.tool!='hand'?'draw':''}">${p.pages.map((g,i)=>`<div class="pg" data-i="${i}" style="width:${view.z*100}%;max-width:${view.z*900}px;aspect-ratio:${1/g.r}"><img data-b="${g.b}" alt="도안 ${i+1}쪽"><svg viewBox="0 0 1000 ${1000*g.r}"></svg>${p.guide.on&&p.guide.p==i?`<div class="guide"></div><div class="grip" role="slider" tabindex="0" aria-label="단 표시줄 옮기기" aria-valuenow="0">↕</div>`:''}</div>`).join('')}</div><div class="vb"></div>`;
 p.pages.forEach((g,i)=>ink(i));
 fillImgs(v);
 const s=$('.vs');
 if(old)s.scrollTop=old;
 if(ol)s.scrollLeft=ol;
 // 단추를 누를 때마다 새로 그리므로, 보던 자리 기억하기도 그때마다 다시 건다
 s.addEventListener('scroll',()=>{const q=view&&P(view.id);if(q){q.scroll=s.scrollTop;q.sw=$('.vs .pg').offsetWidth;q.zoom=view.z}});
 vbar();
 nav();
 fo()
}
// 다른 폰에서 이 도안의 쪽이나 표시를 바꾸면 열린 화면도 맞춘다. 그리는 중이면 손을 뗀 뒤에 한다
let vBusy=()=>0;
async function vPull(ch){
 const p=P(view.id);
 if(!p?.pages?.length)return A.closeV();
 p.guide||={on:false,p:0,y:.8,h:.03,up:true};
 for(const g of p.pages)if(!strokes[g.b])strokes[g.b]=await get('kv','st:'+g.b)||[];
 if(!view)return;
 // 단수와 단 표시줄도 다른 폰에서 바뀐 대로 맞춘다
 const q=$('.vs .guide');
 if((q?+q.closest('.pg').dataset.i:-1)!=(p.guide.on?p.guide.p:-1))ch=1;
 if(!vBusy())vbar();
 if(!ch&&[...document.querySelectorAll('.vs .pg img')].map(e=>e.dataset.b).join()==p.pages.map(g=>g.b).join())return;
 if(vBusy())view.re=1;else vdraw()
}
function ink(i){
 const g=P(view.id).pages[i],s=$(`.pg[data-i="${i}"] svg`);
 if(!s)return;
 s.innerHTML=(view.tool=='hand'?(g.links||[]).map(l=>`<a href="${esc(l.u)}" target="_blank" rel="noopener noreferrer"><rect x="${l.x*1000}" y="${l.y*1000*g.r}" width="${l.w*1000}" height="${l.h*1000*g.r}" fill="#3F6457" fill-opacity=".1" stroke="#3F6457" stroke-width="1.5"/></a>`).join(''):'')+(strokes[g.b]||[]).map(k=>`<polyline points="${(k.p[1]?k.p:[k.p[0],k.p[0]]).map(q=>q.join()).join(' ')}" fill="none" stroke="${k.t=='hl'?'#F5C518':'#C22F55'}" stroke-width="${k.t=='hl'?22:4}" stroke-opacity="${k.t=='hl'?.42:1}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')
}
function vbar(){
 const p=P(view.id),g=p.guide,e=$('.vb'),fo=vFo();
 if(!e)return;
 e.innerHTML=`${g.on?`<div class="gb"><span>한 단 높이</span><button data-a="gh" data-id="-1" aria-label="좁게">−</button><button data-a="gh" data-id="1" aria-label="넓게">+</button><button data-a="gd">${g.up?'위로 올라가요':'아래로 내려가요'}</button><button data-a="gp">보는 쪽으로</button></div>`:''}<div class="count"><button class="minus" data-a="dec" aria-label="한 단 빼기">−</button><div class="num" aria-live="polite">${p.rows}<small>${un1(p.rows,U(p))}</small></div><button class="plus" data-a="inc">${U(p)=='cm'?'1cm':'한 단'} +</button></div>`;
 fo();
 gpos()
}
function gpos(){
 const g=P(view.id).guide,b=$('.guide');
 if(!b)return;
 b.style.top=g.y*100+'%';
 b.style.height=g.h*100+'%';
 $('.grip').style.top=(g.y+g.h/2)*100+'%';
 $('.grip').setAttribute('aria-valuenow',Math.round(g.y*100))
}
const seen=()=>{
 const s=$('.vs').getBoundingClientRect(),m=s.top+s.height/2;
 let b=0;
 document.querySelectorAll('.vs .pg').forEach((e,i)=>{const r=e.getBoundingClientRect();if(r.top<=m)b=i});
 return b
};
{
 const v=$('#viewer');
 let d=null;
 vBusy=()=>d;
 const at=(e,el,r)=>{const b=el.getBoundingClientRect();return[+((e.clientX-b.left)/b.width*1000).toFixed(1),+((e.clientY-b.top)/b.height*1000*r).toFixed(1)]};
 const rub=(e)=>{
  const g=d.g,
  q=at(e,d.el,g.r),
  l=strokes[g.b],
  n=l.filter(k=>!k.p.some((a,i)=>{
   const b=k.p[i+1]||a,L=(b[0]-a[0])**2+(b[1]-a[1])**2,t=L?Math.max(0,Math.min(1,((q[0]-a[0])*(b[0]-a[0])+(q[1]-a[1])*(b[1]-a[1]))/L)):0;
   return Math.hypot(a[0]+t*(b[0]-a[0])-q[0],a[1]+t*(b[1]-a[1])-q[1])<18
  }));
  if(n.length<l.length){strokes[g.b]=n;ink(d.i)}
 };
 v.addEventListener('pointerdown',e=>{
  if(!view||d)return;
  const p=P(view.id);
  if(e.target.closest('.grip')){
   const el=e.target.closest('.pg');
   d={grip:1,el,id:e.pointerId,o:e.clientY,y:p.guide.y};
   v.setPointerCapture(e.pointerId);
   e.preventDefault();
   return
  }
  if(view.tool=='hand')return;
  const el=e.target.closest('.pg');
  if(!el)return;
  const i=+el.dataset.i,g=p.pages[i];
  d={el,i,g,id:e.pointerId};
  view.hist.push([g.b,i,strokes[g.b].slice()]);
  if(view.hist.length>40)view.hist.shift();
  v.setPointerCapture(e.pointerId);
  e.preventDefault();
  if(view.tool=='er')rub(e);
  else{d.k={t:view.tool,p:[at(e,el,g.r)]};strokes[g.b]=[...strokes[g.b],d.k];ink(i)}
 });
 v.addEventListener('pointermove',e=>{
  if(!d||e.pointerId!=d.id||!view)return;
  const p=P(view.id);
  if(d.grip){const g=p.guide;g.y=Math.max(0,Math.min(1-g.h,d.y+(e.clientY-d.o)/d.el.getBoundingClientRect().height));gpos()}else if(view.tool=='er')rub(e);
  else{d.k.p.push(at(e,d.el,d.g.r));$('svg',d.el).lastElementChild.setAttribute('points',d.k.p.map(q=>q.join()).join(' '))}
 });
 const end=e=>{if(!d||e.pointerId!=d.id)return;if(!d.g)save();else if(strokes[d.g.b])put('kv','st:'+d.g.b,strokes[d.g.b]);d=null;if(view?.re){view.re=0;vdraw()}};
 v.addEventListener('pointerup',end);
 v.addEventListener('pointercancel',end);
 v.addEventListener('keydown',e=>{
  if(e.target.className=='grip'&&/Arrow(Up|Down)/.test(e.key)){const g=P(view.id).guide;g.y=Math.max(0,Math.min(1-g.h,g.y+(e.key=='ArrowUp'?-g.h:g.h)));gpos();save();e.preventDefault()}
 })
}
