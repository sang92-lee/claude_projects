/* ---------- 숲 지도, 뜨친 ---------- */
// 큰 지도: 왼쪽 위 작은 지도를 그대로 키운 모양. 길, 숲, 우리 집, 내가 선 자리가 진짜 자리와 같다. 누르면 걸어간다
const mpRd=(()=>{
 let v='',h='';
 for(let q=0;q<=CH;q+=56)v+=`${q?'L':'M'}${(vx(q)/8).toFixed(1)} ${q/8}`;
 for(let q=0;q<=CW;q+=56)h+=`${q?'L':'M'}${q/8} ${(hy(q)/8).toFixed(1)}`;
 return v+h
})();
function mpWood([f,n,o]){
 const e=thm(f),
 c=thk(f),
 tr=dood(treeA(c,e.t[0],0,1),'mp'+f,{k:.8,h:0}).replace(/<\/?svg[^>]*>/g,''),
 at=(x,y,s,g)=>`<g transform="translate(${x} ${y}) scale(${s})">${g}</g>`,
 cn=T.camps.n[c];
 return`<button data-a="twGo" data-id="${f}" ${f==T.f?'aria-current="true"':''}><svg viewBox="0 0 105 140" aria-hidden="true"><path d="M0 0H105V140H0Z" fill="${e.g}"/>${e.sea?`<path d="M${SEAX/8} 0H105V140H${SEAX/8}Z" fill="#7FC6DC"/><path d="M${SEAX/8} 0q-4 12 0 23t0 24t0 23t0 23t0 24t0 23" fill="none" stroke="#fff" stroke-width="2.500"/>`:''}<path d="${mpRd}" fill="none" stroke="#D9BFA6" stroke-width="13"/><path d="${mpRd}" fill="none" stroke="#FFF6EC" stroke-width="10"/>${at(18,57,.36,tr)}${at(35,34,.26,tr)}${at(e.sea?80:79,53,e.sea?.27:.33,doodIn(LAND[c](),'-86 -114 172 126','ml'+c,{k:.8,h:0}))}${at(17,97,.28,tr)}${e.sea?'':at(90,99,.28,tr)}</svg><span><b>${woodN(f)}</b><small>${n?n+'집':'빈 숲'}${cn?`, ${CAMPS[c].n.replace(' 모임터','')} ${cn}명`:''}</small></span>${o?`<i aria-label="${o}명 뜨는 중">${o}</i>`:''}</button>`
}
// 공원 칸: 네 숲길이 만나는 마당과 큰 나무
function mpPark(){
 const d=TR.v;
 return`<button data-a="trGo" class="mpp" ${T.f<0?'aria-current="true"':''}><svg viewBox="0 0 105 140" aria-hidden="true">${FOREST.tile.park(mpRd)}</svg><em class="mptr">${trMini()}</em><span><b>중앙나무공원</b>${d&&!d.d?`<small>나무 옷 ${Math.floor(d.r/d.g*100)}%</small>`:''}</span></button>`
}
// 아직 안 열린 칸: 빽빽한 숲
const mpWild=f=>`<div class="mpw"><svg viewBox="0 0 105 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${FOREST.tile.wild(f)}</svg><span><b>새 숲 자리</b><small>이웃이 늘면 열려요</small></span></div>`;
function mpDraw(m){
 const by=new Map((m?.f||[]).map(q=>[q[0],q])),
 a0=rowLo(),
 a1=rowHi(),
 H=(a1-a0+1)*CH,
 at=(X,Y)=>`left:${(X/(CW*COLS)*100).toFixed(2)}%;top:${((Y-a0*CH)/H*100).toFixed(2)}%`,
 w=S.town,
 me=T.me,
 h=w&&lot(w.f,w.s),
 cs=[];
 for(let r=a0;r<=a1;r++)for(let c=0;c<COLS;c++){const f=fAt(c,r);cs.push(f<0?mpPark():isWood(f)?mpWood(by.get(f)||[f,0,0]):mpWild(f))}
 smk('map',mapSheet),sheet(`<h2>숲 지도</h2><p class="muted mps">${!m?'가고 싶은 곳을 누르면 걸어가요.':`가고 싶은 곳을 누르면 걸어가요. ${m.on?`지금 ${m.on}집이 뜨는 중이에요.`:m.bot?`모두 ${m.all}집과 코코 주민 ${m.bot}집이 살아요.`:`모두 ${m.all}집이 살아요.`}`}</p><div class="mpb2" style="aspect-ratio:${CW*COLS}/${H}"><div class="mpg">${cs.join('')}</div>${h?`<div class="mph" style="${at(h.x,h.y)}" role="img" aria-label="우리 집"><svg viewBox="-16 -16 32 32"><path d="M-13 0L0-12L13 0H9V12H-9V0Z" fill="#C24D6B" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M-3 12V4H3V12Z" fill="#fff"/></svg></div>`:''}${me?`<div class="mpm" style="${at(me.x,me.y)}" role="img" aria-label="내가 있는 곳">${dFace2()}<b>나</b></div>`:''}</div>${w?`<button type="button" class="btn dfx lvh" style="margin-top:14px" data-a="lvHid" aria-pressed="${!S.opt.hid}"><b>걷는 내 모습 보여주기</b><i></i></button>`:''}`);
 mpFix()
}
// 내 표시나 집이 숲 이름표에 걸리면 이름표 바로 위로 올린다. 둘이 겹치면 집을 옆으로 민다
function mpFix(){
 const R=e=>e.getBoundingClientRect(),hit=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom-2&&a.bottom>b.top+2,
 N=[...document.querySelectorAll('.mpb2 button>span')],me=$('.mpm'),hm=$('.mph');
 for(const[e,b,f]of[[me,$('.mpb2 [aria-current]'),.88],[hm,$(`.mpb2 [data-a=twGo][data-id="${S.town?.f}"]`),.5]]){
  if(!e)continue;
  e.style.translate='';
  const r=R(e),q=N.map(R).find(q=>hit(r,q));
  if(!q)continue;
  // 위로 올리면 위 칸(다른 숲)으로 넘어가고, 아래로 내리면 내 칸에 남을 때만 내린다
  const up=q.top-r.bottom+2,dn=q.bottom-r.top-2,t=b&&R(b),y=r.top+r.height*f;
  e.style.translate=`0 ${Math.round(t&&y+up<t.top&&y+dn<t.bottom?dn:up)}px`
 }
 if(me&&hm&&hit(R(me),R(hm))){const y=hm.style.translate.split(' ')[1]||'0px',d=R(hm).left+15<R(me).left+22&&R(me).left>40?-34:34;hm.style.translate=`${Math.round(R(me).left+22-R(hm).left-15)+d}px ${y}`}
}
let mpC=null;
async function mapSheet(){
 mpDraw(mpC);
 try{
  const[m]=await Promise.all([api('map'),trGet()]);
  T.campsT=0;
  await campsGet();
  if(!$('#sheet .mpb2'))return;
  mpC=m;
  T.last=Math.max(T.last,...m.f.map(q=>q[0]));
  mpDraw(m)
 }catch(e){if(!mpC){close();oops(e)}}
}
// 먼 곳까지 길을 따라 걷는다. 가로 길 하나와 세로 길 둘이면 어디든 닿는다. 공원을 지날 때는 나무를 빙 돌아간다. 멀수록 빨리 달려서 5초 안에 도착한다
function trek(X,Y,then){
 const m=T.me,cr=(x,y)=>[Math.max(0,Math.min(COLS-1,Math.floor(x/CW))),Math.floor(y/CH)],[a,p]=cr(m.x,m.y),[b,q]=cr(X,Y);
 T.joy=null;
 if(a==b&&p==q||calm.matches)return go(X,Y,then);
 const L=[],
 V=(c,y0,y1)=>{const n=Math.max(1,Math.round(Math.abs(y1-y0)/70)),s=X<TX?-1:1;for(let i=0;i<=n;i++){const y=y0+(y1-y0)*i/n;L.push({x:c*CW+vx((y%CH+CH)%CH)+(c==1?pkArc(y)*s:0),y})}},
 H=(r,x0,x1)=>{const n=Math.max(1,Math.round(Math.abs(x1-x0)/70));for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;L.push({x,y:r*CH+hy(x%CW)})}},
 mx=c=>c*CW+vx(CH/2),
 my=r=>r*CH+hy(CW/2),
 // 그 줄의 a 칸에서 b 칸까지 사이가 다 열려 있는가, 그 칸의 p 줄에서 q 줄까지가 다 열려 있는가
 okH=r=>{for(let c=Math.min(a,b);c<=Math.max(a,b);c++)if(!gOp(fAt(c,r)))return 0;return 1};
 if(a==b)V(a,m.y,Y);
 else{
  const u=v=>v-Math.sign(v),h=[p,q,u(Math.abs(p)>Math.abs(q)?p:q),u(p),u(q),0].find(okH)??0;
  if(h!=p)V(a,m.y,my(h));
  H(h,h==p?m.x:mx(a),h==q?X:mx(b));
  if(h!=q)V(b,my(h),Y)
 }
 const e=L.at(-1);
 if(blocked(X,Y))for(let d=4;d<40;d+=4)if(!blocked(X-d,Y)){X-=d;break}if(blocked(X,Y))for(let d=8;d<90;d+=8)if(!blocked(X,Y+d)){Y+=d;break}
 const o=[...route(m,L[0]),...L.slice(1),...route(e,{x:X,y:Y})];
 let D=0,c=m;
 for(const z of o){D+=Math.hypot(z.x-c.x,z.y-c.y);c=z}
 T.path=o;
 T.spd=Math.max(280,D/5);
 T.then=then||null;
 T.follow=1;
 T.vx=T.vy=0
}
// 창을 닫고 걷기 시작한다. 모임터에 앉아 있었으면 먼저 일어난다
function walkTo(X,Y,then){close();if(T.camp!=null)campOut();if(!T.me||tab!='town'){tab='town';view=null;render();nav()}hap(6);trek(X,Y,then)}
const faceS=h=>`<svg viewBox="-68 -162 136 178">${critter(h.k,h.c,{cloth:h.cl||'#D98891',acc:ACCS[h.ac]?h.ac:'',knit:false})}</svg>`,
row=h=>`<button class="twr" data-a="twIn" data-id="${h.id}">${h.k?faceS(h):''}<span><b>${esc(fkN(h))}</b><small>${h.f?woodN(h.f):''}${h.on?`<em>${h.f?' · ':''}지금 뜨는 중</em>`:''}</small></span></button>`;
// 뜨친: 요청을 보내고 상대가 수락하면 서로 뜨친이 된다
const palN=n=>{
 T.rq=n||0;
 const d=$('.twb .rqn');
 if(d){d.hidden=!T.rq;d.textContent=T.rq>9?'9+':T.rq||'';d.closest('button').setAttribute('aria-label',T.rq?`뜨친, 받은 요청 ${T.rq}개`:'뜨친')}
};
// 뜨친이 몇인지. 칭호와 방 가구가 이 수를 본다(S.fr는 뜨친이 생기기 전에 담아 둔 집이라 늘지 않는다)
const palCnt=n=>{if(n==null||n===S.pn)return;S.pn=n;save()};
const palRow=(h,b)=>`<div class="twr">${`<button class="pin" data-a="twIn" data-id="${h.id}">${h.k?faceS(h):''}<span><b>${esc(fkN(h))}</b><small>${h.f?woodN(h.f):''}${h.on?`<em>${h.f?' · ':''}지금 뜨는 중</em>`:''}</small></span></button>`}${b.map(([m,t,c])=>`<button class="btn ${c||''}" data-a="palAct" data-id="${m}.${h.id}">${t}</button>`).join('')}</div>`;
// 뜨친 창. PLD 받아 온 목록, PLN 칸마다 보이는 수, PLF 펼친 줄(sent 보낸 요청, old 전에 담아둔 집)
let PLD=null,PLN={},PLF=new Set;
const PLR={
 pt:[n=>`받은 도안 ${n}`,q=>shRow(q)],
 rq:[n=>`받은 요청 ${n}`,h=>palRow(h,[['yes','수락','main'],['no','거절']])],
 fr:[n=>`뜨친 ${n}명`,h=>palRow(h,[])],
 sent:[n=>`보낸 요청 ${n}`,h=>palRow(h,[['undo','취소']])],
 old:[n=>`전에 담아둔 집 ${n}`,h=>palRow({...h,k:''},[['ask','요청']])]
},
palMoT=(k,n)=>k=='pt'?`${n}개 더 보기`:`${n}명 더 보기`,
palNew=()=>{PLD=null;PLF=new Set;PLN={pt:2,rq:2,fr:innerHeight>=620?5:3,sent:5,old:5}},
palL=k=>{const l=PLD[k],n=foN(l.length,PLN[k]);return l.slice(0,n).map(PLR[k][1]).join('')+(l.length>n?foM('palMo',palMoT(k,l.length-n),k):'')},
// 받은 것이 맨 위, 그다음 뜨친. 보낸 요청과 전에 담아둔 집은 접은 한 줄
plHtml=()=>{
 const T1=k=>PLD[k].length?`<p class="pl">${PLR[k][0](PLD[k].length)}</p>${palL(k)}`:'',
 F=['sent','old'].filter(k=>PLD[k].length).map(k=>{const on=PLF.has(k);return`<div class="foi"><button type="button" class="foh" data-a="palFo" data-id="${k}" aria-expanded="${on}"><span><b>${PLR[k][0](PLD[k].length)}</b></span></button><div class="fob"${on?'':' hidden'}>${on?palL(k):''}</div></div>`}).join('');
 return T1('pt')+T1('rq')+T1('fr')+(F&&`<div class="grp fol">${F}</div>`)||`<div class="bde"><b>아직 뜨친이 없어요</b><p>${S.town?'이름으로 찾거나, 놀러 간 집에서 뜨친 요청을 보내 보세요.':'집을 지으면 뜨친 요청을 주고받을 수 있어요.'}</p></div>`
};
async function palsDraw(){
 const b=$('#twl.pals');
 if(!b)return;
 let d;
 try{d=S.town?await api('pals'):{fr:[],rq:[],sent:[]}}catch(e){
  if(e.message=='none')d={fr:[],rq:[],sent:[]};
  else{if(b.isConnected&&!b.dataset.q&&!PLD)b.innerHTML='<p class="muted" style="margin-top:16px">뜨친을 불러오지 못했어요.</p><button class="btn" data-a="twPals">다시 불러오기</button>';return}
 }
 if(!b.isConnected||b.dataset.q)return;
 palN(d.rq.length+(d.pt||[]).length);
 if(S.town)palCnt(d.fr.length);
 const on=new Set([...d.fr,...d.rq,...d.sent].map(h=>h.id)),old=(S.fr||[]).filter(q=>!on.has(q.id)&&q.id!=S.town?.id);
 if(old.length!=(S.fr||[]).length){S.fr=old;save()}
 // 받은 것이 있으면 뜨친을 하나 덜 보여서, 아래 접힌 줄까지 첫 화면에 들게 한다
 if(!PLD&&d.rq.length+(d.pt||[]).length)PLN.fr--;
 // 지금 뜨는 중인 뜨친이 먼저. 나머지 차례는 그대로
 PLD={pt:d.pt||[],rq:d.rq,fr:[...d.fr].sort((x,y)=>!!y.on-!!x.on),sent:d.sent,old};
 // 다시 그려도 누르던 단추에 초점을 돌려준다
 const f=b.contains(document.activeElement)?document.activeElement.dataset:null;
 b.classList.remove('ldg');
 b.innerHTML=plHtml();
 if(f)[...b.querySelectorAll('button')].find(q=>q.dataset.a==f.a&&q.dataset.id==f.id)?.focus({preventScroll:true});
 fillImgs(b)
}
// bk: 뜨친 집에 들렀다 뒤로 온 것. 펼친 것과 보던 자리를 그대로 둔다
async function palsSheet(bk){
 if(bk!==1||!PLD)palNew();
 smk('pal',()=>palsSheet(1)),sheet(`<h2>뜨친</h2><form data-tw="find" class="cf"><input name="q" maxlength="8" placeholder="이름으로 찾기" aria-label="뜨친 이름" autocomplete="off"><button class="btn main">찾기</button></form><div id="twl" class="pals${!PLD&&S.pn>3?' ldg':''}" aria-live="polite">${PLD?plHtml():'<p class="muted" style="margin-top:16px">누가 있나 보고 있어요</p>'}</div>${S.town?'<div class="foz"><button class="btn wd" data-a="twInv">친구를 옆집으로 부르기</button></div>':''}`);
 await palsDraw()
}
Object.assign(WA,{
 palFo(k,e,el){
  const b=el.nextElementSibling;
  // 얼굴 그림은 보일 때만 구워지므로, 펴기 바로 전에 채운다
  if(!PLF.has(k))b.innerHTML=palL(k);
  if(foTap(el)){PLF.add(k);fillImgs(b)}else PLF.delete(k)
 },
 palMo(k,e,el){
  const l=PLD[k],a=foN(l.length,PLN[k]),n=foN(l.length,PLN[k]=a+10),p=el.parentNode,i=[...p.children].indexOf(el);
  el.insertAdjacentHTML('beforebegin',l.slice(a,n).map(PLR[k][1]).join(''));
  if(l.length>n)el.textContent=palMoT(k,l.length-n);else el.remove();
  p.children[i]?.querySelector('button').focus({preventScroll:true});
  fillImgs(p)
 }
});

const FKNM=['소매','실나무','덜뜬이','모자집 도토리','바늘도치','자투리','느린이'],
fkN=h=>h.bot&&LANG!='ko'&&FKNM[h.bot-1]||h.n;
const FOLKT=[
 '소매는 하루에 몇 단씩만 떠요. 느려도 매일 떠요. 그래서 소매가 자꾸 길어져요.',
 '실나무는 마음에 안 들면 풀고 다시 떠요. 그래서 단이 가끔 줄어요.',
 '덜뜬이는 아직 덜 떠졌어요. 색 욕심이 많아서 작품마다 색이 달라요.',
 '모자집 도토리는 낮에는 모자 속에서 졸고 밤에 떠요.',
 '바늘도치는 이제 막 배웠어요. 뾰로통한 얼굴로 컵받침만 계속 떠요.',
 '자투리는 둥지에서 하늘을 보다 자꾸 딴생각을 해요. 그래도 끝까지 떠요.',
 '느린이는 집을 등에 지고 다녀요. 아주 긴 목도리를 하루에 두 단씩만 떠요. 서두른 적은 한 번도 없어요.'
],
FKN='코코 주민',
FKC='코코가 데려온 주민이에요. 사람이 아니고, 정해진 대로 움직여요.',
palTx={0:['뜨친 요청 보내기','main','ask'],1:['뜨친이에요','on','cut'],2:['요청 보냄, 취소하기','','undo'],3:['뜨친 요청 수락하기','main','yes']};
async function palDo(m,id,n){
 const r=await api('pal',{to:id,m});
 S.fr=(S.fr||[]).filter(q=>q.id!=id);
 save();
 if(m=='yes'||m=='no')palN(Math.max(0,(T.rq||0)-1));
 if(r.pal==1)palCnt((S.pn||0)+1);else if(m=='cut')palCnt(Math.max(0,(S.pn||0)-1));
 toast(r.pal==1?`${n?n+' 님과 ':''}뜨친이 됐어요`:m=='ask'?'요청을 보냈어요. 수락하면 뜨친이 돼요':m=='no'?'요청을 지웠어요':m=='undo'?'요청을 취소했어요':'뜨친을 끊었어요');
 return r.pal
}
document.addEventListener('submit',async e=>{
 const k=e.target.dataset?.tw;
 if(!k)return;
 e.preventDefault();
 const d=Object.fromEntries(new FormData(e.target));
 try{
  if(k=='find'){
   const q=d.q.trim();
   if(!q){const b=$('#twl');if(b){delete b.dataset.q;palsDraw()}return}
   const r=await api('find?q='+encodeURIComponent(q)),b=$('#twl');
   if(!b)return;
   b.dataset.q=1;
   b.innerHTML=r.l.length?r.l.map(row).join(''):'<p class="muted" style="margin-top:16px">그런 이름은 아직 없어요.</p>';
   fillImgs(b)
  }
  if(k=='join'){const b=$('button.main',e.target);b.disabled=true;try{await moveIn(d.n.trim()||'뜨친',d.o)}finally{b.disabled=false}}
  if(k=='name'){
   const n=d.n.trim(),b=$('button.main',e.target),no=t=>{$('#nmm').textContent=t;hap('no')};
   if(!n)return no('새 이름을 적어주세요');
   if(n==S.town.n)return no('지금 이름과 같아요');
   b.disabled=true;
   try{
    const r=await api('name?q='+encodeURIComponent(n));
    if(!r.left)return nameSheet();
    if(r.bad)return no('이 이름은 쓸 수 없어요. 다른 이름을 적어주세요');
    if(r.taken)return no(takenT(r));
    if(b.dataset.n!=r.n){b.dataset.n=r.n;b.textContent=`${jo(r.n,'으로','로')} 바꾸기`;$('#nmm').textContent='쓸 수 있어요! 한 번 바꾸면 다시 못 바꿔요.';return}
    const q=await api('put',{n:r.n});
    S.town.n=q.n;
    save();
    twOld();
    hap('ok');
    close();
    render();
    toast(`이제 ${q.n}네예요`)
   }finally{b.disabled=false}
  }
 }catch(x){oops(x)}
});
function roofs(v){
 return`<div class="pick roofs">${ROOF.map(c=>`<label><input type="radio" name="o" value="${c}" ${c==v?'checked':''}><svg viewBox="-66 -152 132 168" width="62">${hutS(c,1,S.ho).replace(/<\/?svg[^>]*>/g,'')}</svg></label>`).join('')}</div>`
}
const mvSheet=(f,s)=>sheet(`<h2>여기로 이사할까요?</h2><p class="muted">${woodN(f)}의 빈 터로 집을 통째로 옮겨요. 걸어둔 작품과 선물, 뜨친은 그대로 따라와요.</p><button class="btn main" style="width:100%;margin-top:6px" data-a="mvHere" data-id="${f}.${s}">여기로 이사하기</button>`);
const takenT=r=>`이미 누가 쓰는 이름이에요. '${r.s}' 어때요?`;
async function nameSheet(){
 if(!S.town)return joinSheet();
 let r;
 try{r=await api('name')}catch(e){return oops(e)}sheet(r.left?`<h2>이름 바꾸기</h2><p class="muted">뜨숲에서 부르는 이름이에요. 한 번만 바꿀 수 있어요.</p><form data-tw="name"><label class="dn"><span class="pl">새 이름</span><input name="n" maxlength="8" required value="${esc(S.town.n)}" autocomplete="off" enterkeyhint="done"></label><p class="nmm" id="nmm" role="status"></p><button class="btn main wd">이 이름 쓸 수 있나 보기</button></form>`:`<h2>이름 바꾸기</h2><p>지금 이름은 <b>${esc(S.town.n)}</b>${jo(S.town.n,'이에요','예요').slice(S.town.n.length)}. 이름은 한 번만 바꿀 수 있어서 더는 바꿀 수 없어요.</p><button class="btn main wd" data-a="close">알겠어요</button>`)
}
document.addEventListener('input',e=>{
 const f=e.target.closest?.('form[data-tw=name]');
 if(!f)return;
 const b=$('button.main',f);
 delete b.dataset.n;
 b.textContent='이 이름 쓸 수 있나 보기';
 $('#nmm').textContent=''
});
async function moveIn(n,o){
 fkey();
 S.roof=o||S.roof||ROOF[0];
 const r=await api('join',{...putOut(),n,near:T.near});
 if(T.jat)try{Object.assign(r,await api('move',{f:T.jat[0],s:T.jat[1]}))}catch(e){}S.town={id:r.id,f:r.f,s:r.s,n:r.n||n,gs:0};
 save();
 sent='';
 close();
 T.woods.clear();
 T.ask={};
 T.last=Math.max(6,T.last,r.f);
 tab='town';
 jump(r.f,r.s);
 render();
 nav();
 toast(`${woodN(r.f)}에 집이 생겼어요. 화면을 누른 채 끌면 걸어가요`);
 S.opt.tw=1;
 save();
 twSync(1)
}
function joinSheet(at){
 T.jat=Array.isArray(at)?at:null;
 const l=hangs();
 sheet(`<h2>뜨숲으로 이사 오기</h2><form data-tw="join"><label class="dn"><span class="pl">뜨친들이 부를 이름</span><input name="n" maxlength="8" autocomplete="off" placeholder="본명 말고 별명으로" value="${esc(S.me.name||'')}" required></label><p class="pl">집 색</p>${roofs(S.roof||ROOF[0])}<p class="muted">이사 오면 별명, 캐릭터, 걸어둔 작품${l.length?` ${l.length}개`:''}의 이름과 단수, 뜬 시간, 실, 바늘, 그리고 지금 뜨는 중인지가 뜨숲에 온 누구에게나 보여요. 사진은 따로 켜기 전에는 안 보여요. 이사 가면 모두 지워져요.</p><button class="btn main" style="width:100%">여기로 이사 오기</button></form><button type="button" class="lkp" data-a="acIn">이미 계정이 있어요</button>`)
}
