// 장면이 늘어도 멈춘 그림을 찾아 번호를 센다
const stmNo=e=>{const w=STM[e.i],n=(NEWT[e.x||'bchdfg'[e.k]]||[]).findIndex(s=>s[1]==w[1]);return(n<0?w[0]:n)+1};
// 배우던 수업: 하다 만 수업, 없으면 마친 수업 다음. 시작한 적이 없으면 -1
const edNow=()=>{let r=-1;EDU.forEach((e,i)=>{if(STM[e.i]&&!S.edu?.[e.i])r=i});return r>=0?r:edN()?EDU.findIndex(e=>!S.edu?.[e.i]):-1},
edNowT=i=>`${EDU[i].t}${STM[EDU[i].i]?`, ${stmNo(EDU[i])}번째 장면`:''}`,
edCard=()=>{const i=edNow();return`<button class="hmc" style="margin-top:16px" data-a="${i<0?'edu':'edGo'}"${i<0?'':` data-id="${i}"`}><span class="hmi"><svg class="hf" viewBox="-24 -24 48 48" aria-hidden="true">${ball('#E0A83C',18,[],{s:1})}</svg></span><span class="hmt"><b>${i<0?'뜨개 배우기':'이어서 배우기'}</b><small>${i<0?'그림을 보며 한 칸씩 따라 해요':edNowT(i)}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`};
function edPage(){
 ED.t||=Date.now();
 spkOff();
 const e=EDU[ED.i],last=ED.i==EDU.length-1||e.mk;
 CR.rd=0;
 clearTimeout(CR.tm);
 CR.x=e.x||'';
 if(e.k!=null)CR.k=e.k;
 smk('ed',edPage),sheet(`<h2>${e.t}</h2><p class="muted">수업 ${ED.i+1}. ${e.s}</p>${edWay()}${whyBox(e)}${e.k!=null||e.x?`<button class="btn main wd" data-a="stGo">${STM[e.i]?`<small>${stmNo(e)}번째 장면부터</small>이어서 따라 하기`:'한 칸씩 따라 하기'}</button>`:''}<ol class="edo">${e.p.map(t=>`<li>${LR(t)}</li>`).join('')}</ol>${cmpBox(e.i)}<button class="btn wd" data-a="edRd">소리로 듣기</button>${e.i=='b'?nrBox(1):e.i=='k'?nrBox(0):''}${e.k!=null||e.x?`<h3>그림 보고 따라 해요</h3>${crBox()}`:''}${e.n?`<h3>연습해요</h3><button class="edb" data-a="edCnt" aria-live="polite">${edPr()}</button>`:''}${wqBox()}<h3>코코의 답</h3>${e.f.map(([a,b])=>`<div class="edf"><b>${LR(a)}</b><p>${LR(b)}</p></div>`).join('')}${hpBox(e.i)}${e.mk?'<button class="btn main wd" data-a="edMk">컵받침 뜨기 시작</button>':''}${last?`<div class="row"><button class="btn" data-a="edu">수업 목록</button><button class="btn${e.mk?'':' main'}" data-a="edOk">다 배웠어요</button></div>`:`<button class="btn main wd" data-a="edOk"><small>다음 수업</small>${EDU[ED.i+1].t}</button><button class="btn wd" data-a="edu">수업 목록</button>`}`)
}
// 수업 하나를 마친 것으로 적는다(같은 수업은 하루에 한 번만 센다). 새로 생긴 가구가 있으면 그 이름을 돌려준다
const edFin=ek=>{
 const n0=edC(),dy=new Date().toDateString();
 if((S.edd||={})[ek]!=dy&&(!S.edu?.[ek]||Date.now()-(ED.t||0)>2e4)){S.edd[ek]=dy;S.edc=n0+1}
 (S.edu||={})[ek]=1;
 return rmGift(n0,edC())
};
Object.assign(A,{
 edTab(i){
  document.querySelectorAll('.edk button').forEach((e,j)=>e.setAttribute('aria-selected',j==i));
  document.querySelectorAll('.edw>div').forEach((e,j)=>e.classList.toggle('on',j==i));
  hap('tick');
  nav()
 },
 edu(){spkOff();eduSheet()},
 edGo(i){spkOff();ED={i:+i,c:0,v:1};edPage()},
 edRd(q,e,el){
  if(el.dataset.on)return edRs();
  if(CR.rd){CR.rd=0;crRead(0);$('[data-a=crAu]')?.setAttribute('aria-checked',false)}
  el.dataset.on=1;
  el.textContent='그만 듣기';
  el.classList.add('stk');
  edRn(0)
 },
 edCnt(q,e,el){const n=EDU[ED.i].n[0];if(ED.c>=n)return;ED.c++;el.innerHTML=edPr();el.classList.toggle('ok',ED.c>=n);hap(ED.c>=n?'win':'row')},
 edOk(){
  const gift=edFin(EDU[ED.i].i);
  save();
  hap('ok');fx('win');
  if(gift)setTimeout(()=>toast(`내 방에 놓을 새 가구가 생겼어요: ${gift}`),ED.i<EDU.length-1&&!EDU[ED.i].mk?0:2600);
  if(ED.i<EDU.length-1&&!EDU[ED.i].mk){spkOff();ED={i:ED.i+1,c:0,v:1};edPage();$('#sheet .in,#sheet')?.scrollTo?.(0,0)}else{toast(EDU[ED.i].mk?'이제 뜨개인이에요!':'이제 대바늘로 뜰 수 있어요!');eduSheet()}
 },
 edMk(){
  const nw=!S.edu?.j,gift=edFin('j');
  const p={
   id:uid(),
   kind:'coaster',
   ed:1,
   name:'내 첫 컵받침',
   rows:0,
   goal:16,
   unit:'row',
   rep:0,
   sec:0,
   status:'ing',
   color:'#E8B25C',
   mix:[],
   needle:'',
   note:'사슬 16개를 뜨고, 바늘에서 두 번째 사슬부터 짧은뜨기 15개. 줄 끝마다 사슬 1개 뜨고 뒤집기.',
   marks:[[1,'사슬 1개 뜨고 뒤집어요. 줄마다 15개예요'],[5,'코가 15개인지 세어 봐요'],[10,'코가 15개인지 세어 봐요'],[16,'실을 한 뼘 남기고 잘라 마무리해요']].map(([row,text])=>({id:uid(),row,text})),
   photos:[],
   pages:[],
   created:Date.now()
  };
  S.projects.unshift(p);
  if(!S.timer)S.cur=p.id;
  tab='home';
  save();
  close();
  render();
  scrollTo(0,0);
  if(nw){hap('ok');fx('win')}
  toast(nw?'이제 뜨개인이에요! 사슬 16개부터 시작해요':'사슬 16개부터 시작해요!');
  if(gift)setTimeout(()=>toast(`내 방에 놓을 새 가구가 생겼어요: ${gift}`),2600)
 }
});
