/* ---------- 공지사항: 만든 사람이 올린 소식. 새 공지는 설정 단추에 N, 큰 공지는 앱을 열 때 한 번만 ---------- */
let NW={l:[],own:0,t:0};
const nwNew=()=>NW.l.some(q=>q.t>(S.opt.nwR||0)),
// 만든 사람만: 아직 안 읽은 의견과 신고 수, 서버 자리가 얼마나 찼나(%). 다른 사람에게는 늘 0
vcNew=()=>NW.own?(NW.v||[]).filter(t=>t>(S.opt.vcR||0)).length:0,
vcFull=()=>{const s=NW.own&&NW.s;return s?Math.round(100*Math.max(s.u[0]/1e5,s.b/s.m)):0},
vcTx=()=>{const n=vcNew(),f=vcFull();return f>=70?(NW.s.u[0]/1e5>NW.s.b/NW.s.m?`오늘 서버가 할 수 있는 일의 ${f}%를 썼어요`:`사진 자리가 ${f}% 찼어요`):n?`새 의견이 ${n}개 왔어요`:''},
nwDot=()=>{const o=typeof S!='undefined'&&S.opt,n=o&&nwNew(),v=o&&!n?vcNew()||(vcFull()>=70?'!':0):0;for(const e of document.querySelectorAll('.gear .nwn,.mo .nwn,.slg .nwn')){e.hidden=!n&&!v;e.textContent=v||'N';e.setAttribute('aria-label',v?vcTx():'새 공지')}},
nwDay=t=>new Date(t).toLocaleDateString(LANG=='ko'?'ko-KR':LANG),
nwLink=q=>q.u?`<a class="btn nwu" href="${esc(q.u)}" target="_blank" rel="noopener">열어 보기</a>`:'';
// NWO 펼친 공지들, NWK 보이는 개수, NWB 이 창을 열기 전까지 읽은 때(그 뒤의 것에 N)
let NWO=new Set,NWK=6,NWB=0;
const nwFit=()=>innerHeight>=620?6:4,
// 접힌 줄의 날짜는 짧게. 열 달이 넘은 것만 해를 붙인다
nwDs=t=>new Date(t).toLocaleDateString(LANG=='ko'?'ko-KR':LANG=='ja'?'ja-JP':'en-US',{...(Date.now()-t>300*864e5?{year:'numeric'}:{}),month:'short',day:'numeric'}),
nwLine=q=>{const on=NWO.has(''+q.i);return`<article class="nwr foi"><button type="button" class="foh" data-a="nwOp" data-id="${q.i}" aria-expanded="${on}"><span><b>${esc(q.h)}</b></span>${q.t>NWB?'<i class="nwn" role="img" aria-label="새 공지">N</i>':''}<small>${nwDs(q.t)}</small></button><div class="fob"${on?'':' hidden'}><p>${esc(q.x)}</p>${nwLink(q)}</div></article>`};

async function nwGet(f){
 if(typeof S=='undefined'||!S.opt||typeof api!='function')return setTimeout(nwGet,1500);
 if(f!==1&&Date.now()-NW.t<6e5)return;
 try{const r=await api('news');NW={l:r.l||[],own:r.own,v:r.v,s:r.s,t:Date.now()}}catch(x){NW.er=1;return}
 // 처음 온 사람에게 오래된 공지를 새것처럼 보이지 않는다
 if(S.opt.nwR==null){S.opt.nwR=Date.now()-14*864e5;save()}
 if(NW.own&&S.opt.vcR==null){S.opt.vcR=Date.now()-14*864e5;save()}
 nwDot();
 nwBig()
}
// 큰 공지: 다른 창이 떠 있으면 기다렸다가, 한 번만 보여 준다
function nwBig(){
 const q=NW.l.find(q=>q.big&&q.t>(S.opt.nwR||0)&&q.t>(S.opt.nwB||0));
 if(!q)return;
 if(window.RCB||$('#sheet').open||$('#onb')||$('#splash')||$('#tp')||document.querySelector('dialog[open]')||T.camp!=null||document.hidden)return setTimeout(nwBig,4000);
 S.opt.nwB=q.t;
 save();
 sheet(`<div class="nwb"><span class="nwc">${coS()}</span><small>공지</small><h2>${esc(q.h)}</h2><p>${esc(q.x)}</p>${nwLink(q)}<button class="btn main wd" data-a="nwOk">알겠어요</button></div>`);
 fillImgs($('#sheet'))
}
Object.assign(A,{
 // bk: 의견 보내기에서 뒤로 온 것. 펼친 공지와 보던 자리를 그대로 둔다
 async news(bk){
  if(bk!==1){
   await nwGet(1);
   NWB=S.opt.nwR||0;
   NWK=nwFit();
   const q=NW.l[0];
   NWO=new Set(q&&(q.t>NWB||NW.l.length==1)?[''+q.i]:[])
  }
  const l=NW.l,n=foN(l.length,NWK);
  smk('news',()=>A.news(1)),sheet(`<h2>공지사항</h2>${l.length?`<div class="nwl fol"><div class="grp">${l.slice(0,n).map(nwLine).join('')}</div>${l.length>n?foM('nwMo',`${l.length-n}개 더 보기`):''}</div>`:NW.er&&!NW.t?'<p class="nwe">공지를 불러오지 못했어요. 인터넷 연결을 확인해 주세요</p>':'<div class="bde"><b>아직 공지가 없어요</b></div>'}<div class="foz"><div class="grp nwv">${gon('voc','의견 보내기','불편한 점이나 바라는 것을 알려 주세요')}</div></div>`);
  if(l[0]&&l[0].t>(S.opt.nwR||0)){S.opt.nwR=l[0].t;save();nwDot()}
 },
 nwOp(i,e,el){foTap(el)?NWO.add(i):NWO.delete(i)},
 nwMo(i,e,el){
  const l=NW.l,g=$('#sheet .nwl .grp'),a=g.children.length,n=foN(l.length,NWK=a+10);
  g.insertAdjacentHTML('beforeend',l.slice(a,n).map(nwLine).join(''));
  if(l.length>n)el.textContent=`${l.length-n}개 더 보기`;else el.remove();
  g.children[a]?.querySelector('.foh').focus({preventScroll:true})
 },

 // 쓰고 지우는 곳은 따로: 만든 사람의 설정에만 줄이 있다
 async nwW(){
  await nwGet(1);
  if(!NW.own)return;
  smk('nwW',A.nwW),sheet(`<h2>공지 쓰기</h2><div class="nwf"><label class="f">제목<input id="nwh" maxlength="40"></label><label class="f">내용<textarea id="nwx" maxlength="800" rows="4"></textarea></label><label class="f">주소 (없어도 돼요)<input id="nwu" maxlength="200" inputmode="url" placeholder="https://"></label><label class="eye"><input type="checkbox" id="nwg"> 앱을 열 때 크게 보여 주기</label><button type="button" class="btn main wd" data-a="nwAdd">공지 올리기</button></div>${NW.l.length?`<div class="nwl">${NW.l.map(q=>`<article class="nwr"><small>${nwDay(q.t)}</small><b>${esc(q.h)}</b><button type="button" class="btn nwd" data-a="nwDel" data-id="${q.i}">지우기</button></article>`).join('')}</div>`:''}`)
 },
 async nwAdd(i,e,el){
  const h=$('#nwh').value.trim(),x=$('#nwx').value.trim(),u=$('#nwu').value.trim();
  if(!h)return $('#nwh').focus();
  if(!x)return $('#nwx').focus();
  if(u&&!/^https:\/\/[^\s<>"'\\]{4,190}$/.test(u))return toast('주소는 https://로 시작하고, 따옴표 없이 190자까지예요');
  if(!twice(el,'한 번 더 누르면 모두에게 보여요'))return;
  el.disabled=true;
  try{await api('news',{h,x,u,big:$('#nwg').checked?1:0});toast('공지를 올렸어요');A.news()}catch(x){el.disabled=false;oops(x)}
 },
 async nwDel(i,e,el){if(!twice(el,'한 번 더'))return;try{await api('news',{del:i});A.nwW()}catch(x){oops(x)}},
 nwOk(){close()}
});
setTimeout(nwGet,2500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)nwGet()});
