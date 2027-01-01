/* ---------- 작품 ---------- */
// 짧은 말 네 개까지는 폭이 같은 한 줄로, 나머지는 칸으로
const isSeg=(n,o)=>n!='yarn'&&o.length>1&&o.length<5&&o.every(([,l,c])=>!c&&(LANG=='en'?l.length*o.length<43:l.length<8)&&!l.includes('<'));
const swr=(n,on,t,d='')=>`<button type="button" class="gr swr" role="switch" aria-checked="${!!on}" data-a="sw" data-id="${n}"><span><b>${t}</b>${d?`<small>${d}</small>`:''}</span><i></i></button>`,
grw=(t,d,h)=>`<div class="gr"><b>${t}</b>${d?`<small>${d}</small>`:''}${h}</div>`,
gon=(a,t,d='')=>`<button type="button" class="gr gon" data-a="${a}"><span><b>${t}</b>${d?`<small>${d}</small>`:''}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`;
const pick=(name,val,opts)=>`<div class="pick${isSeg(name,opts)?' seg':''}" data-n="${name}">${opts.map(([v,l,c=''])=>`<button type="button" class="${c}" data-a="pk" data-v="${esc(v)}" aria-pressed="${String(v)==String(val)}" ${c.startsWith('sw')?`aria-label="${esc(l)}"`:''}>${c.startsWith('sw')?`<svg viewBox="-10 -10 20 20"><rect x="-10" y="-10" width="20" height="20" fill="${v}"/></svg>`:l}</button>`).join('')}</div>`;
const pv=n=>$(`#sheet [data-n="${n}"] [aria-pressed=true]`)?.dataset.v??'';
function openP(id){
 const p=P(id);
 if(!p)return;
 const u=U(p),dn=p.status=='done',mk=(p.marks||[]).sort((a,b)=>(a.pt||'').localeCompare(b.pt||'')||a.row-b.row),lk=p.links||[],pt=!dn&&p.parts?.length;
 smk('p',()=>P(id)?openP(id):close()),sheet(`<h2>${esc(p.name)}</h2><div class="prv">${dn?pairOf(p):wkCv(p,'big')}<b>${dn?'다 떴어요':p.goal?`${p.goal}${u} 중 ${p.rows}${u}`:`${p.rows}${u}`}</b></div><div class="st3"><button type="button" data-a="secS" data-id="${id}">${(p.sec||0)>=60||S.timer?.pid==id?`<b>${hm((p.sec||0)+(S.timer?.pid==id?running():0))}</b><small>뜬 시간 고치기</small>`:'<b>안 쟀어요</b><small>뜬 시간 적기</small>'}</button>${dn?`<div><b>${Math.round(p.rows*10)/10}${u}</b><small>모두 뜬 ${u=='cm'?'길이':'단'}</small></div>`:`<div><b>${p.goal?Math.max(0,Math.round((p.goal-p.rows)*10)/10)+u:'자유롭게'}</b><small>${p.goal?'남았어요':'목표'}</small></div><button type="button" data-a="left" data-id="${id}"><b>${leftKnown(p)?qn(leftOf(p)):'실'}</b><small>${leftKnown(p)?'남은 실 고치기':'남은 실 적기'}</small></button>`}</div>${pchT(p)}${p.needle?`<p class="muted ndp">${ndDot(p)}${esc(p.needle)}</p>`:''}${pInfo(p)}${duRow(p)}${p.lt&&!dn?`<p class="muted ndp">마지막으로 센 때: ${agoT(p.lt)}</p>`:''}${p.note?`<p style="white-space:pre-wrap">${esc(p.note)}</p>`:''}
 <div class="row">${dn?`<button class="btn main" data-a="fcS" data-id="${id}">완성 기록 카드</button>`:`<button class="btn main" data-a="use" data-id="${id}">이거 뜨기</button>`}<button class="btn" data-a="pattern" data-id="${id}">${p.pages?.length?'도안 보기':'도안 넣기'}</button></div>${trBtn(p)}<div class="pick seg opst" role="group" aria-label="상태">${[['ing','뜨는 중'],...(p.status=='plan'||!p.rows?[['plan','뜰 예정']]:[]),['wait','쉬는 중'],['done','완성']].map(([k,n])=>`<button data-a="st" data-id="${id}" data-v="${k}" aria-pressed="${p.status==k}">${n}</button>`).join('')}</div>
 ${p.status=='done'&&p.done?fnLine(p):''}${dn&&!p.photos?.length?'':`<div class="sec">사진</div><div class="photos">${(p.photos||[]).map(b=>`<button data-a="photo" data-id="${b}" data-p="${id}" aria-label="사진 크게 보기"><img data-b="${b}" alt=""></button>`).join('')}<button data-a="addPhoto" data-id="${id}">사진 넣기</button></div>`}${p.shot?`<p class="muted">실 색을 사진 속 색으로 맞췄어요. <button type="button" class="lk" data-a="noShot" data-id="${id}">고른 색으로 되돌리기</button></p>`:''}
 ${pt?ptRow(p):''}${pcRow(p)}${mk.length?`<div class="sec">잊지 말 것</div>${mk.map((m,i)=>`<div class="ml"><b>${esc(mkN(p,m))}</b><span>${esc(m.text)}</span><button data-a="delM" data-id="${id}" data-i="${i}" aria-label="${m.row}단 메모 지우기">×</button></div>`).join('')}${[...new Set(mk.map(m=>m.g).filter(Boolean))].map(g=>[g,mk.filter(m=>m.g==g)]).filter(q=>q[1].length>1).map(([g,l])=>`<button class="btn wd rmg" data-a="delG" data-id="${id}" data-g="${g}">${l[0].row}${u}부터 되풀이 메모 ${l.length}개 한 번에 지우기</button>`).join('')}`:''}${lk.length?`<div class="sec">도안, 영상 링크</div>${lkRows(p)}`:''}
 <div class="grp opg">${dn?'':`<details class="gr fz"><summary>몇 단에서 할 일 메모하기</summary><form data-f="m" data-id="${id}">${mkSel(p)}<div class="mrow"><label class="f">몇 ${u}<input name="row" type="number" inputmode="numeric" min="1" max="99999" required placeholder="${Math.round(p.rows)+10}"></label><label class="f">할 일<input name="text" maxlength="60" required placeholder="양쪽 코줄임"></label><button class="btn">추가</button></div></form><button class="btn wd" data-a="rmS" data-id="${id}">몇 ${u}마다 되풀이하는 메모</button></details>`}<details class="gr fz"><summary>도안, 영상 링크 붙이기</summary>${lkForm(p)}</details>${p.pages?.length||lk.length?`<button class="gr gon" data-a="shS" data-id="${id}"><span><b>뜨친에게 도안 보내기</b></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`:''}${dn?'':`<details class="gr fz"><summary>더 꼼꼼하게 세기</summary>${moreTop(p)}</details><details class="gr fz"><summary>작품 그림 바꾸기</summary><button class="btn wd" data-a="goalPic" data-id="${id}">${p.pic?'다른 사진으로':'완성 사진으로 바꾸기'}</button>${p.pic?`<button class="btn wd" data-a="noPic" data-id="${id}">그림으로</button>`:''}</details>`}</div>
 <div class="row"><button class="btn" data-a="editP" data-id="${id}">이름, 목표 고치기</button><button class="btn bad" data-a="delP" data-id="${id}">지우기</button></div>`)
}
function editY(id,copy){
 const y=S.yarns.find(y=>y.id==id)||{};
 const dl=(k)=>[...new Set(S.yarns.map(y=>y[k]).filter(Boolean))].map(v=>`<option value="${esc(v)}">`).join('');
 sheet(`<h2>${copy?'색만 바꿔 복사':id?'실 고치기':'실 넣기'}</h2>${id&&!copy?`<canvas class="ybig" data-y="${id}"></canvas><p class="muted ybt">${esc(yarnTxt(y))}</p><button class="btn wd ynr" data-a="rePic" data-id="${id}">${y.img?(faint(y)?'흐려 보여요. 가까이 찍어 바꾸기':'가까이 찍어 사진 바꾸기'):'실제 사진 붙이기'}</button>`:''}<form data-f="y" data-id="${copy?'':id||''}"><label class="f">이름<input name="name" required maxlength="40" value="${esc(y.name)}" list="yn" placeholder="메리노 울"></label><datalist id="yn">${dl('name')}</datalist><div class="two"><div class="f">색${colBtn(hex(y.color))}</div><label class="f">몇 볼<input name="qty" type="number" inputmode="decimal" step="any" min="0" placeholder="2" value="${copy||y.qty===''||y.qty==null?'':Math.round(y.qty*100)/100}"></label></div><div class="two"><label class="f">브랜드<input name="brand" maxlength="40" placeholder="없어도 돼요" value="${esc(y.brand)}" list="yb"></label><label class="f">LOT 번호<input name="lot" maxlength="40" placeholder="라벨에 있어요" value="${copy?'':esc(y.lot)}"></label></div><datalist id="yb">${dl('brand')}</datalist><label class="f">게이지, 메모<input name="memo" maxlength="200" value="${esc(y.memo)}" placeholder="10cm에 22코 30단"></label><label class="f">어디에 뒀어요?<input name="loc" maxlength="40" value="${esc(y.loc)}" list="yo" placeholder="옷장 위 파란 상자"></label><datalist id="yo">${dl('loc')}</datalist><button class="btn main" style="width:100%">저장</button>${id&&!copy?`<button type="button" class="btn" style="width:100%;margin-top:10px" data-a="dupY" data-id="${id}">색만 바꿔 복사</button><button type="button" class="btn bad" style="width:100%;margin-top:10px" data-a="delY" data-id="${id}">지우기</button>`:''}</form>`);
 ybigs()
}
const SZ=[['head','얼굴',85,115],['ear','귀',50,160],['eye','눈',70,145],['cheek','볼터치',40,190],['paw','손',65,150],['body','몸집',80,130]];
let szB=false,szA=false;
async function remy(){
 if(szB){szA=true;return}szB=true;
 const o={yarn:pcol(cur()),cloth:S.me.cloth,acc:S.me.acc,sz:S.me.sz,len:10,seed:3,knit:false,big:true,focus:true,paws:false,home:true},
 q=Math.min(3,G.k*dpr())*1.8;
 const f=await bake(sheetOf(S.me.kind,S.me.color,o),BOX[2]*3*q,BOX[3]*q);
 if(meArt)meArt.fo=f;
 drawPv();
 szB=false;
 if(szA){szA=false;remy()}
}
document.addEventListener('input',e=>{const k=e.target.dataset?.sz;if(k){(S.me.sz||={})[k]=+e.target.value;remy()}if(e.target.dataset?.vol){S.opt.vol=+e.target.value;setVol()}});
// 막대는 눈금을 지날 때마다 톡, 양 끝에서는 조금 더 세게
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.type!='range')return;
 const a=+t.min||0,b=+t.max||100,q=(t.value-a)/(b-a),g=Math.round(q*12);
 if(t._g==null){t._g=g;return}if(g!=t._g){t._g=g;hap(q<=0||q>=1?16:'tick')}
},true);
document.addEventListener('change',e=>{if(e.target.dataset?.sz){save();render()}if(e.target.dataset?.vol)save()});
// 꾸미기는 전부 여기 한 곳: 꼬물이, 뜨개방, 내 집
let dcT='me';
const dcTabs=t=>`<div class="ezt" role="tablist">${[['me','꼬물이'],['room','뜨개방'],['house','내 집']].map(([k,n])=>`<button type="button" role="tab" data-a="dcTab" data-id="${k}" aria-selected="${k==t}">${n}</button>`).join('')}</div>`;
function decoS(t){
 if(t=='me'||t=='room')dcT=t;
 const r=S.room;
 sheet(`<div class="dhd"><h2>꾸미기</h2><div class="pv"><canvas id="pv" role="img" aria-label="지금 꾸민 모습"></canvas><button class="x" data-a="close" aria-label="닫기">×</button></div>${dcTabs(dcT)}</div>${dcT=='me'?`${dRow()}${isD(S.me.kind)?'':`<p class="pl">털 색</p>${pick('me.color',S.me.color,FURS.map((c,i)=>[c,['크림','회색','갈색','까망','하양','주황'][i],'sw']))}<p class="pl">스웨터</p>${pick('me.cloth',S.me.cloth,CLOTHS.map((c,i)=>[c,['하늘','장미','풀빛','버터','라벤더','우유'][i],'sw']))}<p class="pl">크기</p><div class="szs">${SZ.map(([k,n,lo,hi])=>`<label><span>${n}</span><input type="range" min="${lo}" max="${hi}" step="1" value="${S.me.sz?.[k]||CUTE[S.me.kind]?.[k]||100}" data-sz="${k}"></label>`).join('')}<div class="lkw"><button type="button" class="lkp" data-i="dice" data-a="szR">귀여운 크기 뽑기</button><button type="button" class="lkp" data-i="undo" data-a="sz0">처음 크기로</button></div></div>
 <p class="pl">꾸밈</p>${pick('me.acc',S.me.acc,Object.entries(ACCS))}`}`:`<p class="pl">벽 색 (낮에 보여요)</p>${pick('room.wall',r.wall,Object.keys(WALLS).map((k,i)=>[k,WALLN[i]||k]))}<p class="pl">창밖</p>${pick('room.sky',r.sky,[['auto','지금 날씨'],['clear','맑음'],['rain','비'],['snow',LANG=='en'?'Snow':LANG=='ja'?'雪':'눈']])}${r.sky=='auto'?`<p class="pl">어디 날씨로 할까요? (날씨 자료: Open-Meteo)</p><div class="pick">${[...CITY.map(c=>c[0]),'내 위치'].map(n=>`<button data-a="city" data-v="${n}" aria-pressed="${loc().n==n}">${n}</button>`).join('')}</div>`:''}<p class="pl">담요 친구들 (지금은 앱 속 친구들이에요)</p>${pick('room.crowd',r.crowd,[[0,'나 혼자'],[4,'조금'],[9,'적당히'],[13,'북적북적']])}
 ${[['garland','꼬마전구']].map(([k,n])=>`<p class="pl">${n}</p>${pick('room.'+k,r[k],[[true,'두기'],[false,'치우기']])}`).join('')}`}<div class="dcend"><button class="btn main" data-a="close">다 꾸몄어요</button></div>`);
 drawPv();
 pvKick();
 if(tab!='home'||view||!bg||!meArt)room();
 dcSee()
}
// 옆으로 미는 줄: 고른 것이 처음부터 보이게 하고, 다시 그려도 보던 자리를 지킨다
const dcRows=()=>[...document.querySelectorAll('#sheet .pick,#sheet .dcs,#sheet #roofs')];
function dcSee(){
 for(const r of dcRows()){
  const b=r.querySelector('[aria-pressed=true]')||r.querySelector('input:checked')?.parentNode;
  if(b)r.scrollLeft=b.offsetLeft-r.offsetLeft-(r.clientWidth-b.offsetWidth)/2
 }
}
function dcKeep(f){
 const t=$('#sheet').scrollTop,x=dcRows().map(r=>r.scrollLeft),n=x.length;
 f();
 const R=dcRows();
 if(R.length==n)R.forEach((r,i)=>r.scrollLeft=x[i]);
 $('#sheet').scrollTop=t
}
// 오른쪽 위 단추: 계정과 설정만 둔다. 꾸미기는 내 집에서 한다
const NWR=()=>gon('news','공지사항'+(nwNew()?' <i class="nwn" role="img" aria-label="새 공지">N</i>':''),NW.l[0]?esc(NW.l[0].h):'새 소식과 바뀐 점');
const VCR=()=>gon('voc','의견 보내기'+(vcNew()?` <i class="nwn" aria-hidden="true">${vcNew()}</i>`:''),vcTx()||'불편한 점이나 바라는 것을 알려 주세요');
function settings(){
 const o=S.opt;
 smk('set',settings),sheet(`<h2>계정과 설정</h2>${nwNew()||vcTx()?`<div class="grp">${nwNew()?NWR():''}${vcTx()?VCR():''}</div>`:''}<div class="grp"><div class="gr acc">${dFace2()}<span><b>${esc(S.town?.n||S.acct||'손님')}</b><small>${S.acct?`${esc(S.acct)} 계정으로 로그인했어요`:'아직 로그인하지 않았어요'}</small></span></div>${S.town?gon('nameS','이름 바꾸기','뜨숲에서 부르는 이름, 한 번만'):''}${bxRow()}${S.town&&!S.acct?gon('kShow','집 열쇠 보기')+gon('twLeave','뜨숲에서 이사 가기','집을 비우고 나가요'):''}</div>
 <h3>뜨는 동안</h3><div class="grp">${grw('단 적었는지 물어보기','뜨는 중에 한동안 단을 안 적으면',pick('opt.ask',o.ask,[[0,'끄기'],[20,'20분'],[30,'30분'],[60,'1시간']]))}${grw('손목 쉬기 알림','화면을 켜둔 동안',pick('opt.brk',o.brk,[[0,'끄기'],[20,'20분'],[40,'40분'],[60,'1시간']]))}${rsRow(o)}${swr('opt.hap',o.hap!==false,'누를 때 톡 진동')}${S.town?swr('opt.fm',o.fm!==false,'코코 주민 쪽지 받기'):''}${gon('alSheet','알람','벽시계를 눌러도 열려요')}${gon('snd','소리','음악, 배경 소리, 바늘 소리')}${htRow()}</div>
 <h3>뜨숲 마을</h3><div class="grp">${swr('opt.mm',o.mm!==false,'작은 지도 보이기')}${swr('opt.ch',o.ch!==false,'다른 사람 말 보이기')}${S.blk?.length?gon('tkList','말을 안 보는 사람',`${S.blk.length}명`):''}</div>
 <h3>앱</h3><div class="grp">${nwNew()?'':NWR()}${vcTx()?'':VCR()}${NW.own?gon('nwW','공지 쓰기','나에게만 보여요'):''}${gon('tpRe','사용법 다시 보기','탭을 처음 누를 때처럼 하나씩 알려 드려요')}${gon('prv','개인정보 안내','무엇을 저장하고 누구에게 보이는지')}${grw('언어 (Language)','',`<div class="pick seg">${LANGS.map(([k,n])=>`<button type="button" data-a="lang" data-id="${k}" aria-pressed="${k==LANG}">${n}</button>`).join('')}</div>`)}${isApp()?window.TteuNative?gon('nvPin','홈 화면에 위젯 놓기','앱을 안 열고도 한 단을 적어요'):'':(AND?'':gon('install','홈 화면에 설치하기','앱처럼 바로 열려요'))}${/Android/i.test(navigator.userAgent)&&!window.TteuNative&&!/TteusupApp/.test(navigator.userAgent)?gon('apk','앱 설치하기','위젯과 뜨는 중 알림이 돼요'):''}<details class="gr fz"><summary>파일로 따로 저장하기</summary><p class="muted">${S.backup?`마지막 저장: ${dk(S.backup)}`:'계정과 별도로, 모든 기록을 파일 하나로 받아둘 수 있어요.'}</p><div class="row"><button class="btn" data-a="backup">파일로 저장</button><button class="btn" data-a="restore">불러오기</button></div><button class="btn wd" data-a="snaps">며칠 전으로 되돌리기</button></details></div><p class="muted ver">${'뜨숲'} @판@</p>`)
}
const dFace2=()=>`<svg viewBox="-68 -162 136 178">${critter(S.me.kind,S.me.color,{cloth:S.me.cloth,acc:S.me.acc,knit:false})}</svg>`;
// 꾸미기 창 맨 위에 붙어 있는 미리보기: 첫 화면과 같은 그림을 크게 잘라 보여준다
function drawPv(){
 const c=$('#pv');
 if(!c||!bg||!meArt?.fo||!$('#sheet').open)return;
 const w=c.clientWidth,h=c.clientHeight,d=dpr(),W=Math.round(w*d),H=Math.round(h*d);
 if(!W)return;
 if(c.width!=W||c.height!=H){c.width=W;c.height=H}
 const x=c.getContext('2d'),
 z=soloZ(),
 top=G.E-6-(isD(S.me.kind)||['rabbit','giraffe'].includes(S.me.kind)?162:140)*z-10,
 bot=G.E+30,
 s=Math.min(h/(bot-top),w/300),
 t=calm.matches?0:performance.now()/1000,
 k=s*d;
 x.setTransform(1,0,0,1,0,0);
 x.imageSmoothingQuality='high';
 x.fillStyle='#8A5C78';
 x.fillRect(0,0,W,H);
 const X0=W/2-196*k,Y0=-top*k+(H-(bot-top)*k);
 const bw=Math.max(390*k,W);
 x.drawImage(bg,(W-bw)/2,Y0-(bw/390-k)*G.E,bw,bg.height*bw/bg.width);
 x.translate(X0,Y0);
 drawSolo(x,k,t,meArt.fo,false);
 x.fillStyle=isNight()?'#66506F':'#F4E2D8';
 x.beginPath();
 x.roundRect(-X0-20*k,(G.E+4)*k,W+40*k,80*k,14*k);
 x.fill();
 drawKnit(x,k,t,meArt.fp,false)
}
// 꾸미기 창의 미리보기가 떠 있을 때만 1초에 25번 그린다. 창을 열 때 깨운다(decoS의 pvKick)
let pvLp=0;
function pvLoop(){const on=!document.hidden&&!calm.matches&&$('#sheet').open&&!!$('#pv'),a=performance.now();try{if(on)drawPv()}finally{pvLp=document.hidden?0:setTimeout(pvLoop,on?Math.max(10,40-(performance.now()-a)):1000)}}
pvLp=setTimeout(pvLoop,40);
const pvKick=()=>{clearTimeout(pvLp);pvLp=setTimeout(pvLoop,40)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)pvKick()});
