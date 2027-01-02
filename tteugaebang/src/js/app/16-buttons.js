/* ---------- 버튼 ---------- */
const confirmSheet=(t,m,a,id,b='지우기')=>sheet(`<h2>${t}</h2><p>${m}</p><div class="row"><button class="btn" data-a="close">그만두기</button><button class="btn bad" data-a="${a}" data-id="${id}">${b}</button></div>`);
// 되돌리기 목록의 이름: 날짜, 있으면 시각까지
const snapNm=k=>k.slice(5).replace(/(\d\d:\d\d):\d\d/,'$1');
let tmTap=-1e4;
const A={
 ...WA,
 lang(k){
  if(k==LANG)return;
  try{localStorage.setItem('tteu-lang',k);sessionStorage.setItem('tteu-hi',1)}catch(e){}save();
  setTimeout(()=>location.reload(),60)
 },
 close:shX,
 install:instSheet,
 ...IIAct,
 async doinst(){
  const e=window.installEv;
  if(!e)return instSheet();
  e.prompt();
  const r=await e.userChoice;
  window.installEv=null;
  close();
  if(r.outcome!='accepted')toast('나중에 설정에서도 설치할 수 있어요')
 },
 noinst(){noInst=true;try{localStorage.setItem('tteu-noinst','1')}catch(e){}inst();toast('설정에서 언제든 설치할 수 있어요')},
 tab:id=>{const tabY=A._ty||={};
  if(id!='town'&&T.camp!=null)campOut();
  const lv=tab=='town'&&id!='town';
  // 다른 탭에 다녀와도 보던 자리 그대로. 같은 탭을 다시 누르면 맨 위(달력은 이번 달)로.
  // 앱을 켜 둔 채 날이 바뀌었으면 달력은 오늘로 온다
  const same=tab==id;
  // 작품 탭은 다른 탭에 다녀오면 처음만큼만 보이니 자리도 맨 위부터
if(!same)tabY[tab]=tab=='work'?0:scrollY;
  if(id=='cal'){if(same||calT!=dk()){calM=new Date();calD=null}calT=dk()}tab=id;
  if(lv){T.amb=null;T.joy=null;sound()}
  render();
  scrollTo(0,same?0:tabY[id]||0);
 },
 ...stcA,
 ...dkA,
 inc:()=>tab=='home'&&!view&&stcOn(cur())?stcAdd(1):bump(view?P(view.id):cur(),1),
 dec:()=>tab=='home'&&!view&&stcOn(cur())?stcAdd(-1):bump(view?P(view.id):cur(),-1),
 // 두 번 톡톡 눌러도 켜자마자 꺼지거나, 쉬자마자 다시 켜지지 않게
 timer(){const n=performance.now();if(n-tmTap<700)return;tmTap=n;if(S.timer)return stop();start(cur())},
 keep(){if(S.timer){S.timer.last=Date.now();save()}close()},
 trim(){if(!S.timer)return close();const t=S.timer.last;commit(t);wake(0);sound();save();close();render();toast('마지막 단까지만 기록했어요')},
 poke(_,e){
  const w=who(e);
  if(w=='clock')return hap('tick'),alSheet();
  if(w=='win')return toast(wxTxt());
  if(/^w\d$/.test(w))return openP(wallW[+w[1]].id);
  if(w=='ball')return A.left(cur().id);
  if(w=='cup')return hap('tick'),fx('cup'),cupGo();
  if(w=='blanket'){if(cur())A.inc();return}const g=guests().find(g=>g.seat===w);
  if(!g){if(w=='me'){say('me',S.timer?pickOne(['지금 말 시키면 코 놓쳐요','한 코, 두 코…','손이 착착 움직인다']):'오늘도 한 단 떠볼까');hearts()}return}
  hearts(w);
  sheet(`<div style="text-align:center"><svg viewBox="-66 -168 132 190" width="190" class="on">${critter(g.k,g.c,{yarn:g.y,cloth:g.s,acc:g.acc,len:g.l,seed:5})}</svg><h2 style="padding:0;margin-bottom:4px">${g.name}</h2><p class="muted">${g.what} 뜨는 중, ${g.min}분째 앉아 있어요</p></div><div class="big-p"><svg viewBox="-48 -8 96 62">${piece(g.y,46,76)}<path d="M-46 0H46" stroke="#E9C98E" stroke-width="3.4" stroke-linecap="round"/><circle cx="-46" cy="0" r="3.4" fill="#B7793C"/><circle cx="46" cy="0" r="3.4" fill="#B7793C"/></svg></div><div class="bar"><i style="width:${g.row/g.goal*100}%"></i></div><p class="muted">${g.goal}단 중 ${g.row}단</p><div class="row"><button class="btn main" data-a="cheer" data-id="${g.seat}">응원하기</button><button class="btn" data-a="chat">수다 떨기</button></div>`)
 },
 cheer(i){
  const g=guests().find(g=>g.seat==i);
  close();
  if(!g)return;
  hearts(g.seat);
  chat('me',`${g.name}, 힘내요!`);
  setTimeout(()=>gsay(g,pickOne(['고마워요! 힘이 나요','헤헤, 같이 힘내요','덕분에 한 단 더 뜰래요'])),1400)
 },
 chat(){
  sheet(`<h2>수다</h2><p class="muted" style="margin-top:-8px">여기 있는 담요 친구들은 앱 속 친구들이에요. 진짜 사람들은 뜨숲 마을에서 만날 수 있어요.</p><div id="clog">${clog()}</div><form data-f="c" class="cf"><input name="t" maxlength="120" autocomplete="off" aria-label="할 말" placeholder="한마디 해볼까요?"><button class="btn main">보내기</button></form>`);
  $('#clog').scrollTop=1e6
 },
 yc(){ycSheet()},
 set:settings,
 deco:t=>decoS(t),
 dcTab(t){if(t!='house')return decoS(t);if(!S.town){joinSheet();return toast('집이 생기면 집도 꾸밀 수 있어요')}A.dcOpen()},
 editP:id=>editP(id),
 openP,
 pcX(){pcHide()},
 pickP(){
  const L=[['ing','뜨는 중'],['wait','쉬는 중'],['plan','뜰 예정']].map(([k,t])=>[t,S.projects.filter(p=>k=='ing'?!/wait|plan|done/.test(p.status):p.status==k)]).filter(q=>q[1].length);
  sheet(`<h2>무엇을 뜰까요?</h2>${L.map(([t,l])=>`${L.length>1?`<div class="sec">${t}</div>`:''}<div class="list">${l.map(p=>item(p).replace('openP','use')).join('')}</div>`).join('')}<div class="row"><button class="btn main" data-a="editP">새 작품</button></div>`)
 },
 use(id){
  const on=S.timer&&S.timer.pid!=id;
  if(on)commit();
  S.cur=id;
  const p=P(id);
  planGo(p);
  if(p.status!='ing')p.status='ing';
  close();
  const sit=tab=='town'&&T.camp!=null;
  if(!sit)tab='home';
  if(on)start(p);
  else{save();if(!sit)render()}if(sit){campUI();toast(`이제 ${jo(p.name,'을','를')} 떠요`)}
 },
 st(id,e,el){
  const p=P(id);
  if(p.status==el.dataset.v)return;
  const z=sqN();
  if(el.dataset.v!='plan')planGo(p);
  p.status=el.dataset.v;
  if(/plan|wait/.test(p.status)&&S.cur==id){if(S.timer?.pid==id)commit();S.cur=S.projects.find(x=>x.status=='ing')?.id||null}
  if(p.status=='done'){
   p.done=Date.now();
   if(S.timer?.pid==id)commit();
   if(S.cur==id)S.cur=S.projects.find(x=>x.status=='ing')?.id||null;
   save();
   render();
   openP(id);
   if(rmGrow(z))return rmBig(1,id);
   fx('big');hap('win');
   toast(`${DONE[kindOf(p)]||DONE.etc} ${p.photos?.length?'사진은 작품 탭에서 볼 수 있어요':S.town&&rmNx()?'사진을 넣으면 내 방이 넓어져요':'사진을 넣으면 작품 탭에 같이 보여요'}`)
  }else{if(!S.cur&&p.status=='ing')S.cur=id;save();render();openP(id)}
 },
 delG(id,e,el){if(!twice(el,'지우기'))return;const p=P(id);p.marks=p.marks.filter(m=>m.g!=el.dataset.g);save();panel();openP(id)},
 delM(id,e,el){if(!twice(el,'지우기'))return;P(id).marks.splice(+el.dataset.i,1);save();panel();openP(id)},
 async addPhoto(id){
  let dy=0;
  sc=null;
  const fs=await ask('image/*',true),z=sqN();
  let p=P(id);
  for(const f of fs)try{const o=await shrink(f,1400),k=uid();await put('blob',k,o.b);p=P(id)||p;(p.photos||=[]).push(k);save();await dye(p,o.b,undefined,false);dy=1}catch(e){full(e)||toast('이 사진은 열지 못했어요')}p=P(id)||p;save();
  render();
  if(rmGrow(z))return rmBig(1,id,dy);
  dy?dyeSheet(p):openP(id)
 },
 photo(b,e,el){
  const id=el.dataset.p;
  sheet(`<h2>사진</h2><img data-b="${esc(b)}" alt="작품 사진" style="width:100%;border-radius:14px"><div class="row"><button class="btn" data-a="openP" data-id="${id}">돌아가기</button><button class="btn bad" data-a="delPh" data-id="${b}" data-p="${id}">사진 지우기</button></div>`)
 },
 async delPh(b,e,el){
  if(!el.dataset.y)return void(el.dataset.y=1,el.textContent='한 번 더 누르면 지워요');
  const id=el.dataset.p,p=P(id);
  sqN();
  p.photos=p.photos.filter(x=>x!=b);
  // 숲에 보여 주던 사진이면 숲에서도 내린다
  const q=S.hph[id];
  if(q&&(q===b||q<3))S.hph[id]=-1;
  save();
  if(S.hph[id]<0)twSync(2);
  await del('blob',b);
  render();
  openP(id)
 },
 editY:id=>editY(id),
 dupY:id=>editY(id,true),
 delY(id){confirmSheet('실을 지울까요?',`${esc(Y(id).name)}을 선반에서 치워요.`,'delY2',id)},
 delY2(id){
  S.projects.forEach(p=>{if(p.yarn==id){p.color=Y(id).color;p.yarn='';delete p.cal}});
  const oy=Y(id);
  if(oy.img)del('blob',oy.img);
  S.yarns=S.yarns.filter(y=>y.id!=id);
  save();
  close();
  render()
 },
 city(_,e,el){
  const n=el.dataset.v,
  c=CITY.find(c=>c[0]==n),
  ok=(la,lo)=>{S.opt.loc={n,la,lo};save();const s=$('#sheet').scrollTop;weather();render();if($('#sheet').open&&$('#pv'))dcKeep(decoS)};
  if(c)return ok(c[1],c[2]);
  if(!navigator.geolocation)return toast('이 폰에서는 위치를 못 읽어요. 도시를 골라주세요');
  navigator.geolocation.getCurrentPosition(p=>ok(Math.round(p.coords.latitude*10)/10,Math.round(p.coords.longitude*10)/10),()=>toast('위치를 허락하지 않아서 도시로 골라주세요'),{timeout:10000,maximumAge:36e5})
 },
 szR(){
  const k=S.me.kind,b=CUTE[k],o=S.me.sz||{};
  let n,t=0;
  do{
   const q=CUTS[Math.random()*CUTS.length|0];
   n={};
   for(const[j,,lo,hi]of SZ)n[j]=Math.max(lo,Math.min(hi,Math.round((b[j]||100)*(q[j]||1)*(.97+Math.random()*.06))))
  }while(++t<8&&Math.abs((o.eye||100)-n.eye)+Math.abs((o.ear||100)-n.ear)<14);
  S.me.sz=n;
  save();
  const s=$('#sheet').scrollTop;
  render();
  dcKeep(decoS)
 },
 sz0(){delete S.me.sz;save();const s=$('#sheet').scrollTop;render();dcKeep(decoS)},
 snd:()=>sndSheet(),
 sw(n,e,el){
  const b=n.split('.')[1],v=el.getAttribute('aria-checked')!='true';
  S.opt[b]=v;
  el.setAttribute('aria-checked',v);
  save();
  hap(v?'ok':'tick');
  if(b=='clk'){sndPv=v;sound()}
  if(b=='sr')sound();
  if(b=='loud')aud();
  if(b=='tick'&&v)tick(1);if(b=='fx'&&v)fx('pick')
 },
 pk(_,e,el){
  el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b==el));
  const n=el.parentNode.dataset.n;
  if(!n.includes('.')){onPick(n,el.dataset.v,el);fillImgs($('#sheet'));return}
  const[a,b]=n.split('.');
  let v=el.dataset.v;
  if(v=='true')v=true;
  else if(v=='false')v=false;
  else if(/^\d+$/.test(v))v=+v;
  S[a][b]=v;
  save();
  if(a=='opt'){if(b=='mus'||b=='amb'||b=='clk'){if(v!='none'&&!S.timer&&!S.opt.sr){S.opt.sr=true;save();$('[data-a=sw][data-id="opt.sr"]')?.setAttribute('aria-checked','true')}sound()}if(b=='solo')render();return}
  const s=$('#sheet').scrollTop;
  render();
  if(tab!='home'||view)room();
  if(n=='me.kind'||n=='me.color'||n=='me.cloth'||n=='me.acc')dcKeep(decoS)
 },
 mon(id){calM=new Date(calM.getFullYear(),calM.getMonth()+ +id,1);render()},
 day(k){
  calD=k;
  document.querySelectorAll('.day').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id==k));
  const e=$('#dyl');
  e.innerHTML=dayL();
  paint(e);
  backs();
  hap('tick')
 },
 pattern:id=>openV(id),
 closeV(){save();view=null;$('#app').inert=false;$('#viewer').hidden=true;$('#viewer').innerHTML='';document.body.style.overflow='';render();$('.dock [data-a=pattern]')?.focus({preventScroll:true})},
 tool(id){view.tool=id;vdraw()},
 undo(){const h=view.hist.pop();if(!h)return;strokes[h[0]]=h[2];put('kv','st:'+h[0],h[2]);ink(h[1])},
 zoom(id){const a=$('.vs'),h=a.clientHeight/2,m=a.scrollTop+h,c=a.clientWidth/2,x=a.scrollLeft+c,o=view.z;view.z=Math.max(1,Math.min(3,o+ +id*.5));P(view.id).zoom=view.z;vdraw();const b=$('.vs');b.scrollTop=m*view.z/o-h;b.scrollLeft=x*view.z/o-c},
 guide(){const g=P(view.id).guide;g.on=!g.on;if(g.on&&!(g.at&&g.p==seen()))A.gp(1);g.at=1;save();vdraw();if(g.on)$('.vs .guide')?.scrollIntoView({block:'nearest',inline:'nearest'})},
 gp(q){
  const g=P(view.id).guide,i=seen(),r=$(`.pg[data-i="${i}"]`).getBoundingClientRect(),s=$('.vs').getBoundingClientRect();
  g.p=i;
  g.y=Math.max(0,Math.min(1-g.h,(s.top+s.height*.5-r.top)/r.height));
  if(q!==1){save();vdraw()}
 },
 gh(id){const g=P(view.id).guide;g.h=Math.max(.006,Math.min(.2,g.h*(id>0?1.12:1/1.12)));g.y=Math.min(g.y,1-g.h);save();gpos()},
 gd(){const g=P(view.id).guide;g.up=!g.up;save();vbar()},
 addPg(){addPages(P(view.id))},
 clearPg(){confirmSheet('도안을 비울까요?','넣은 도안과 필기가 지워져요. 단수는 그대로 남아요.','clearPg2',view.id,'비우기')},
 async clearPg2(id){
  const p=P(id),o=p.pages;
  p.pages=[];
  p.guide=null;
  p.scroll=0;
  p.zoom=1;
  save();
  close();
  A.closeV();
  for(const g of o){await del('blob',g.b);await del('kv','st:'+g.b)}
 },
 backup,
 restore,
 async snaps(){
  const k=(await keys('kv')).filter(k=>k.startsWith('snap:')).sort().reverse();
  sheet(`<h2>며칠 전으로 되돌리기</h2><p class="muted">쓴 날마다 마지막 기록을 14일치까지 남겨둬요.</p><div class="list">${k.map(x=>`<button class="btn" data-a="snap" data-id="${x}">${snapNm(x)}</button>`).join('')||'아직 없어요.'}</div>`)
 },
 snap(k){confirmSheet('이날로 되돌릴까요?',`${snapNm(k)}에 마지막으로 저장된 기록으로 바뀌어요. 지운 도안과 사진은 돌아오지 않아요.`,'snap2',k,'되돌리기')},
 async snap2(k){const o=await get('kv',k);if(o){await swapS(o);save();sound();close();render();toast('되돌렸어요')}}
};
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-a]');
 if(!el||e.target.closest('label')==sw0&&sw0)return;
 if(!/^(inc|dec|poke|stcPlus)$/.test(el.dataset.a)&&el.tagName=='BUTTON')hap();
 const f=A[el.dataset.a];
 if(f)new Promise(r=>r(f(el.dataset.id,e,el))).catch(e=>full(e)||toast(e?.ph?'이 사진은 열지 못했어요':'잘 안 됐어요. 한 번만 다시 해볼까요?'))
});
document.addEventListener('submit',e=>{
 const f=e.target,k=f.dataset.f;
 if(!k)return;
 e.preventDefault();
 const d=Object.fromEntries(new FormData(f)),
 id=f.dataset.id,
 n=x=>Math.max(0,Math.floor(+x||0)),
 gg=x=>Math.min(999,Math.max(0,Math.round((+x||0)*10)/10));
 if(k=='p'){
  let p=P(id);
  const kd=pv('kind')||'etc',nw=!p,fs=dft;
  dft=[];
  if(p&&(pv('yarn')||'')!=(p.yarn||''))delete p.cal;
  if(p&&(pv('unit')||'row')!=(p.unit||'row')){
   delete p.cal;
   delete p.bq;
   let k=1;
   if(p.rows&&d.nrow!==''&&d.nrow!=null){
    const cm=pv('unit')=='cm',x=Math.min(99999,Math.max(0,+d.nrow||0));
    const o=p.rows;
    p.rows=cm?Math.round(x*10)/10:Math.round(x);
    for(const m of p.marks||[])m.row=Math.max(1,Math.round(m.row*p.rows/o));
    for(const q of p.parts||[]){const v=q.v*p.rows/o;q.v=cm?r1(v):Math.round(v);if(q.g)q.g=Math.max(1,Math.round(q.g*p.rows/o))}
    k=p.rows/o
   }
   const cm=pv('unit')=='cm',x=S.days[dk()],w=x?.w?.[p.id];
   if(w?.r&&!!w.u!=cm){
    const v=cm?r1(w.r*k):Math.round(w.r*k),[a,b]=cm?['rows','cm']:['cm','rows'];
    x[a]=Math.max(0,r1((x[a]||0)-w.r));
    x[b]=r1((x[b]||0)+v);
    w.r=v;
    w.u=cm?1:0;
    if(S.ok)S.ok.s=okSum()
   }
  }
  if(nw){p={id:uid(),rows:0,sec:0,status:'ing',marks:[],photos:[],pages:[],created:Date.now()};S.projects.unshift(p)}
  Object.assign(p,{
   kind:kd,
   name:d.name.trim()||p.name||autoName(kd),
   goal:n(d.goal),
   unit:pv('unit')||'row',
   rep:+pv('rep')||0,
   needle:pv('needle'),
   nd:ndKeep(pv('nd'),pv('needle')),
   note:d.note,
   size:(d.size||'').trim(),
   co:Math.min(99999,n(d.co)),
   gs:gg(d.gs),
   gr:gg(d.gr),
   due:/^\d{4}-\d\d-\d\d$/.test(d.due||'')?d.due:'',
   who:(d.who||'').trim(),
   fz:pv('fz')=='1',
   ...(p.shot&&mixSel.join()==rawCols(p).join().toUpperCase()&&pv('yarn')==(p.yarn||'')?{}:{shot:'',color:hex(d.color),mix:mixSel.slice(1),yarn:pv('yarn'),ymix:!!pv('yarn')&&$('#sheet form').dataset.ym=='1'})
  });
  if(nw&&!S.timer){S.cur=p.id;if(!(tab=='town'&&T.camp!=null))tab='home'}
  save();
  close();
  render();
  if(nw&&S.timer)toast(`${p.name}, 작품에 넣어 뒀어요. 지금은 ${cur().name} 뜨는 중이에요`);
  if(fs.length)addPages(p,fs)
 }
 if(k=='yc'){
  const p=P(id),yn=pv('yarn')||'';
  Object.assign(p,{shot:'',shotMix:[],color:hex(d.color),mix:mixSel.slice(1),yarn:yn,ymix:!!yn&&f.dataset.ym=='1'});
  if(yn!=f.dataset.y0)delete p.cal;
  save();
  close();
  render();
  say('me','색 바꿨다!');
  return
 }
 if(k=='d'){const p=P(id);dyeKeep(p);sc=null;close();render();say('me','내 실이다!')}
 if(k=='r'){const p=P(id);if(d.rows===''&&p.rows)return toast('몇 단인지 적어 주세요');close();setRows(p,U(p)=='cm'?r1(Math.max(0,+d.rows||0)):n(d.rows))}
 if(k=='y'){
  let y=Y(id);
  if(!d.name.trim())return toast('실 이름을 적어 주세요');
  if(!y){y={id:uid()};S.yarns.unshift(y)}
  Object.assign(y,{name:d.name.trim(),color:hex(d.color),qty:d.qty,ov:0,out:0,brand:d.brand.trim(),lot:d.lot.trim(),memo:d.memo.trim(),loc:(d.loc||'').trim()});
  noCal(y.id);
  save();
  close();
  render()
 }
 if(k=='c'){
  const t=d.t.trim();
  if(!t)return;
  f.reset();
  chat('me',t);
  say('me',t);
  const g=near();
  if(g)setTimeout(()=>gsay(g,reply(t).replace('@',g.what)),1100+Math.random()*1400);
  return
 }
 if(k=='m'){const p=P(id);(p.marks||=[]).push({row:n(d.row),text:d.text.trim(),...(d.pt&&p.parts?.some(q=>q.id==d.pt)?{pt:d.pt}:{})});save();panel();openP(id)}
});
// 시계 글자: 타이머가 켜져 있을 때만 0.1초마다 본다
// 타이머 글자(.tm)는 초가 넘어가는 바로 그때 한 번만 바꾼다(예전에는 1초에 10번 살폈다). 타이머를 켜거나 멈추면 화면을 다시 그리면서 tmKick 이 박자를 맞춘다
let tmLp=0;
function tmLoop(){
 let d=500;
 try{if(S.timer){const r=running(),v=clock(r);for(const e of(RS||document).querySelectorAll('.tm'))if(e.textContent!=v){e.textContent=v;if(r>=36e3)e.classList.add('l')}d=Math.min(1008,Math.max(16,1008-Math.floor(r*1000)%1000))}}
 finally{tmLp=document.hidden?0:setTimeout(tmLoop,d)}
}
tmLp=setTimeout(tmLoop,100);
const tmKick=()=>{if(document.hidden)return;clearTimeout(tmLp);tmLp=setTimeout(tmLoop,0)};
document.addEventListener('visibilitychange',tmKick);
setInterval(()=>{
 const t=S.timer;
 if(!t)return;
 rsTick();
 {
  const h=Math.floor(running()/1800);
  if(t.hf==null)t.hf=h;
  else if(h>t.hf){t.hf=h;save();if(!document.hidden){hap('ten');if(!RS)hearts();toast(`집중 ${h*30}분째… ${focT(h)}`)}else tmNote(0,h*30)}
 }
 if(S.opt.brk&&Date.now()-(t.brk||t.start)>S.opt.brk*6e4&&!document.hidden){t.brk=Date.now();save();hap([60,90,60]);toast('손목 한번 쉬어 가요. 어깨도 쭉!')}
 // 뜨는 중인데 한동안 단을 안 적었으면 먼저 물어본다
 const from=Math.max(t.start,t.last||0,t.asked||0),gap=S.opt.ask*6e4;
 if(gap&&Date.now()-from>gap&&!document.hidden&&!RS&&Date.now()-rsAt>2500&&!$('#sheet').open&&cur()?.id==t.pid){
  t.asked=Date.now();
  save();
  hap([60,90,60,90,60]);
  const cm=U(cur())=='cm';
  rowsSheet(cm?'몇 cm 떴어요?':'몇 단 떴어요?',`${S.opt.ask}분 동안 적은 ${cm?'길이가':'단이'} 없어요. 지금까지 뜬 만큼 적어둘까요? 시간은 계속 재고 있어요.`,0,awBtn())
 }
},1000);
setInterval(()=>{
 if(document.hidden||RS)return;
 if(tab=='home'&&!view&&!solo()&&sk()!=seatKey){const was=(seatKey||'').split(',');room();gsay(guests().find(g=>!was.includes(g.name)),'저 왔어요, 여기 앉아도 되죠?');return}
 if(Math.random()<.7)gsay(near(),pickOne(LINES),1)
},11000);
setInterval(()=>{if(tab=='home'&&!view&&!document.hidden&&!RS)room()},6e4);
document.addEventListener('visibilitychange',()=>{if(document.hidden){rsOff();if(S.timer)S.timer.hid=Date.now();flush();if(S.timer)tmNote()}else{comeback();if(tab=='home'&&!view)room();if(tab=='cal'&&!view&&calT!=dk())A.tab('cal')}});
addEventListener('pagehide',()=>{flush();try{sessionStorage.setItem('tteu-at',JSON.stringify([tab,tab=='work'&&typeof wkPn!='undefined'&&Object.keys(wkPn).length?0:scrollY,Date.now()]))}catch(e){}});
const BK=[
 ['.card,.dock,.acts .yb span,.acts span,.talk,.alone,.pen,.gear,.note,.inst,.tw1,.fb:not(.pri),.cbar,.rb,.emo button,.bub,.peek p','--hc'],
 ['.btn.main,.mlr .mly,.fb.pri,.twe,.pl1,.dtl .btn[aria-pressed=true]','--main'],
 ['.ggb','--ggb'],
 [
  '.dst,.sdb>i:not(.nwn),.acts .tb i,.dun,.fast button,.rd2,.hm .pg,.hm .hd button,.tg,.pm:not(.pl1),.page .btn:not(.main),.ms button,.stp button,.sh .btn:not(.main):not(.ggb):not(.mlx):not([data-a=dTool][aria-pressed=true]),.x',
  '--soft'
 ],
 ['#tabs,.yarn','--card'],
 ['.sh','--dbg'],
 ['.item,.grp,.st3>*,.sum>*,.cal,.ml,.pick:not(.seg)>button:not(.sw):not([aria-pressed=true]),.photos button:not([data-a=addPhoto]),.slg button','--grp'],
 ['.pick.seg,.ezt','--trk'],
 ['.pick.seg [aria-pressed=true],.ezt [aria-selected=true]','--thm'],
 ['.ggo,.swr[aria-checked=true]>i','--main'],
 ['.swr[aria-checked=false]>i','--line'],
 ['.page','--paper']
];
let bkQ=0;
function backs(){
 bkQ=0;
 if(!isNight()||!localStorage.getItem('tteu-fd')&&!/SamsungBrowser/.test(navigator.userAgent))return;
 const cs=getComputedStyle(document.documentElement);
 for(const c of document.querySelectorAll('.bk[data-q]'))if(!c.parentNode.matches(BK[c.dataset.q][0]))c.remove();
 for(const[i,[q,v]]of BK.entries())for(const e of document.querySelectorAll(q)){
  if(e.querySelector(':scope>.bk'))continue;
  const c=document.createElement('canvas');
  c.className='bk';
  c.dataset.q=i;
  c.width=c.height=2;
  c.setAttribute('aria-hidden','true');
  const x=c.getContext('2d');
  x.fillStyle=cs.getPropertyValue(v).trim();
  x.fillRect(0,0,2,2);
  if(getComputedStyle(e).position=='static')e.style.position='relative';
  e.style.isolation='isolate';
  e.append(c)
 }
}
new MutationObserver(()=>{if(!bkQ&&isNight())bkQ=requestAnimationFrame(backs)}).observe(document.body,{childList:true,subtree:true});
const hello=()=>{
 const s=$('#splash');
 if(!s)return;
 const go=()=>{s.classList.add('bye');setTimeout(()=>{s.remove();window.helloOff=1},450)};
 s.onclick=go;
 const wt=()=>{const n=performance.now();window.helloAt?setTimeout(go,Math.max(0,helloAt+2600-n)):n>4500?go():setTimeout(wt,80)};
 wt()
};
(async()=>{
 await load();
 if(document.readyState=='loading')await new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}));
 hd=0;
 if(history.state?.d){hBusy=true;history.go(-history.state.d);setTimeout(()=>{hBusy=false;nav()},500)}
 setNight();
 {
  let a;
  try{a=JSON.parse(sessionStorage.getItem('tteu-at'))}catch(e){}if(a&&Date.now()-a[2]<36e5&&!location.hash&&['home','work','town','yarn','cal'].includes(a[0])){tab=a[0];requestAnimationFrame(()=>setTimeout(()=>scrollTo(0,a[1]),60))}
 }
 render();
 weather();
 dHash();
 twHash();
 hmHash();
 hmGo();
 onb();
 {
  const m=/^#tm=(row|stop)$/.exec(location.hash);
  if(m){history.replaceState(history.state,'',location.pathname);setTimeout(()=>tmAct(m[1]),600)}else tmNote()
 }
 window.nvInit?.();
 okFix();
 hello();
 probe();
 comeback();
 catchup();
 window.dvAsk?.().then(()=>{if(!dvOff)bxHi()});
 if(/[?&]install/.test(location.search)&&!isApp())setTimeout(()=>{if(!$('#sheet').open)instSheet()},2500);
 navigator.storage?.persist?.().catch(()=>{});
 if('serviceWorker'in navigator&&location.protocol!='file:'){
  const had=navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)newVer()});
  navigator.serviceWorker.register('sw.js'+(LANG=='ko'?'':'?l='+LANG)).then(g=>{
   let at=Date.now();
   document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-at>6e5){at=Date.now();g.update().catch(()=>{})}})
  }).catch(()=>{})
 }
})();

// 뜨기 화면에 쓰는 짧은 마감 글귀
function dueS(p){
 const d=dueN(p),t=new Date(p.due+'T12:00'),a=`${t.getMonth()+1}월 ${t.getDate()}일`;
 return d>1?`${a}, ${d}일 남음`:d==1?`${a}, 내일`:d==0?`${a}, 오늘`:`${a}, 지났어요`
}
