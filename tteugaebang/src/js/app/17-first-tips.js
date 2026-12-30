/* ---------- 탭마다 처음 눌렀을 때: 큰 단추를 하나씩 짚어 준다. 톡 누르면 다음, 한 번 보면 다시 안 뜬다 ---------- */
const TPS={
 home:[['.yb','한 단 떴나요?','실뭉치를 누르면 단수가 올라가요'],['[data-a=timer]','시간도 재요','누르면 뜬 시간이 쌓여요'],['.talk[data-a=twOut]','다 같이 떠요','여기로 가면 뜨숲 마을이 나와요']],
 work:[['.head .main','새 작품은 여기서','무엇을 뜨는지 골라 적어요'],['#wkl .item','뜨던 작품','누르면 사진과 도안, 메모를 볼 수 있어요'],['[data-a=edu],.page [data-a=edGo]','뜨개 배우기','그림을 보며 한 동작씩 따라 해요']],
 town:[['.twj','걸어 다녀요','동그라미를 끌면 그쪽으로 걸어요'],['.mm','숲 지도','누르면 다른 숲으로 가 볼 수 있어요'],['.fb.pri','내 집','여기로 가면 방을 꾸미고 작품을 걸어요'],['[data-a=coS]','코코','막히면 저한테 물어보세요']],
 yarn:[['.head .main','실을 찍어 넣어요','사진 속 실뭉치가 바구니에 담겨요'],['[data-a=ysTab]:nth-of-type(2)','바늘도 있어요','가진 바늘을 적어 두면 또 안 사도 돼요']],
 cal:[['.cal','뜬 날이 모여요','한 단이라도 뜨면 실뭉치가 찍혀요'],['.sum','이번 달 기록','며칠, 몇 시간, 몇 단 떴는지 보여요']]
};
let tpT=0;
const tpOn=()=>$('#tp');
// 화면에 있는 것만 고른다. 아직 없는 단추는 건너뛴다
const tpSeen=k=>S.opt.t1s?.[k]||[];
const tpL=()=>(TPS[tab]||[]).map((s,i)=>[...s,i]).filter(([q,,,i])=>{if(tpSeen(tab).includes(i))return 0;const e=document.querySelector('#view '+q),r=e?.getBoundingClientRect();return r&&r.width&&r.bottom>20});
function tpGo(){
 clearTimeout(tpT);
 if(S.opt.t1?.[tab]||tpOn())return;
 const k=tab;
 tpT=setTimeout(()=>{
  if(tab!=k||S.opt.t1?.[k]||tpOn()||document.hidden)return;
  if($('#sheet').open||$('#onb')||$('#splash')||document.querySelector('dialog[open]')||T.camp!=null)return tpGo();
  // 뜨기 화면은 뜨는 작품이 생긴 다음에 알려 준다
  const L=k=='home'&&!cur()?[]:tpL();
  if(!L.length)return;
  const e=document.createElement('div');
  e.id='tp';
  e.setAttribute('role','dialog');
  e.setAttribute('aria-modal','true');
  e.L=L;
  e.k=k;
  document.body.append(e);
  tpDraw(e,L,0);
  e.addEventListener('click',v=>{
   v.stopPropagation();
   hap('tick');
   const i=+e.dataset.i+1;
   if(v.target.closest('.tpx')||i>=L.length||tab!=k)return tpEnd(1);
   tpDraw(e,L,i)
  })
 },650)
}
// 끝까지 봤거나 그만 보기를 눌렀을 때만 봤다고 적는다. 화면이 돌거나 뒤로 가서 꺼진 것은 다시 보여 준다
function tpEnd(done){
 const e=tpOn();
 if(!e)return;
 if(done===1&&e.L){
  const s=new Set([...tpSeen(e.k),...e.L.map(q=>q[3])]);
  (S.opt.t1s||={})[e.k]=[...s];
  if(s.size>=TPS[e.k].length)(S.opt.t1||={})[e.k]=1;
  save()
 }
 e.remove()
}
function tpDraw(e,L,i){
 let[q,h,t]=L[i];
 const o=document.querySelector('#view '+q);
 if(o&&q=='.fb.pri'&&!o.querySelector('.dot')){h='이사 오기';t='누르면 내 집이 생겨요'}
 if(!o)return tpEnd();
 if(tab!='home'&&tab!='town'&&o.getBoundingClientRect().bottom>innerHeight-80)o.scrollIntoView({block:'center'});
 const r=o.getBoundingClientRect(),p=6,up=r.top+r.height/2>innerHeight*.5,rd=Math.min(28,parseFloat(getComputedStyle(o).borderRadius)||14)+p,round=o.matches('.twj,.yb');
 e.dataset.i=i;
 e.innerHTML=`<i class="tph" style="left:${r.left-p}px;top:${r.top-p}px;width:${r.width+p*2}px;height:${r.height+p*2}px;border-radius:${round&&!o.matches('.yb')?'50%':rd+'px'}"></i><div class="tpb" style="${up?`bottom:${innerHeight-r.top+20}px`:`top:${Math.min(r.bottom+20,innerHeight-190)}px`}"><span class="tpc">${coS()}</span><span class="tpm"><b>${h}</b><p>${t}</p></span><span class="tpn"><button class="tpx">${i<L.length-1?'그만 보기':''}</button><em>${L.length>1?`${i+1}/${L.length}`:''}</em><button class="btn main tpk">${i<L.length-1?'다음':'알겠어요'}</button></span></div>`;
 fillImgs(e);
 // 작은 화면이나 가로 화면에서 말풍선이 밖으로 나가지 않게
 const b=e.querySelector('.tpb'),br=b.getBoundingClientRect();
 if(br.top<8){b.style.bottom='auto';b.style.top='8px'}else if(br.bottom>innerHeight-8){b.style.top='auto';b.style.bottom='8px'}
 e.setAttribute('aria-label',h);
 e.querySelector('.tpk').focus({preventScroll:true})
}
addEventListener('resize',()=>{const e=tpOn();if(e?.L)tpDraw(e,e.L,+e.dataset.i)});
addEventListener('popstate',()=>{if(tpOn()){tpEnd();tpGo()}});
Object.assign(A,{tpRe(){S.opt.t1={};S.opt.t1s={};save();close();tpEnd();tab='home';render();toast(cur()?'탭을 누르면 다시 하나씩 알려 드려요':'작품을 고르면 뜨기 화면도 알려 드려요')}});
