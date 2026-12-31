/* ---------- 처음 온 날: 이름을 짓고, 꼬물이를 그리고, 집을 골라 마을로 ---------- */
// 계정: 비밀번호는 이 폰에서 열쇠로 바꾼 뒤에만 쓰고, 서버에는 보내지 않는다
const acKey=async(id,pw)=>{
 const E=new TextEncoder(),
 b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:E.encode('tteusup:'+id),iterations:250000},await crypto.subtle.importKey('raw',E.encode(pw.normalize('NFC')),'PBKDF2',false,['deriveBits']),192);
 return[...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,'0')).join('')
},
acId=v=>String(v||'').normalize('NFC').replace(/\s+/g,'').toLowerCase();
// 너무 쉬운 비밀번호는 받지 않는다
const pwBad=(id,pw)=>pw.length<8?'비밀번호는 8자 이상으로 정해 주세요':acId(pw).includes(id)&&pw.length-id.length<5?'비밀번호에 아이디가 들어 있어요. 다르게 정해 주세요':new Set(pw).size<4||/^(?:0?123456789?0?|12345678|87654321|password\d*|qwer(?:ty|1234)\w*|asdf1234|1q2w3e4r\w*|abcd1234|a1234567\d*)$/i.test(pw)?'너무 쉬운 비밀번호예요. 남이 짐작하기 어렵게 정해 주세요':'';
const pwEye='<label class="eye"><input type="checkbox" data-pw> 비밀번호 보기</label>';
document.addEventListener('change',e=>{
 if(e.target.matches('[data-pw]'))for(const i of e.target.form.querySelectorAll('input[name^=pw]'))i.type=e.target.checked?'text':'password'
});
// 다른 폰에서 비밀번호를 바꾸면 이 폰은 로그아웃된다. 이 폰의 뜨개 기록은 그대로 둔다
function acLost(){
 if(!S.acct)return;
 S.acct='';
 S.fk='';
 S.town=null;
 dvHide();
 BX={};
 bxKeep();
 LV.hi=null;
 T.rq=0;
 save();
 if(typeof tab!='undefined'&&!$('#sheet').open)render();
 toast('계정 비밀번호가 바뀌었거나 지워져서 로그아웃됐어요. 다시 로그인해 주세요')
}
const acMan=()=>sheet(`<h2>계정 관리</h2><p class="muted">${esc(S.acct)} 계정으로 로그인했어요.</p><div class="grp">${bxRow(1)}${gon('acIdS','아이디 바꾸기','로그인할 때 쓰는 이름이에요')}${gon('acPw','비밀번호 바꾸기','바꾸면 다른 폰에서는 로그아웃돼요')}${gon('rcNew','복구 번호 새로 받기','비밀번호를 잊었을 때 써요')}${gon('acOut','로그아웃','먼저 기록을 저장하고 나가요')}</div><button type="button" class="lkp del" data-i="bin" data-a="acDel">계정 지우기</button>`);
const acPw=()=>sheet(`<h2>비밀번호 바꾸기</h2><form data-tw="repw"><p class="muted">바꾸면 다른 폰에서는 모두 로그아웃돼요.</p><input name="id" value="${esc(S.acct)}" autocomplete="username" hidden><label class="dn"><span class="pl">지금 비밀번호</span><input name="pw0" type="password" maxlength="64" autocomplete="current-password" required></label><label class="dn"><span class="pl">새 비밀번호</span><input name="pw1" type="password" maxlength="64" autocomplete="new-password" placeholder="8자 이상" required></label>${pwEye}<p class="ace" role="alert"></p><button class="btn main" style="width:100%">바꾸기</button></form>`);
document.addEventListener('submit',async e=>{
 const F=e.target;
 if(F.dataset?.tw!='repw')return;
 e.preventDefault();
 const D=new FormData(F),
 a=D.get('pw0')||'',
 n=D.get('pw1')||'',
 er=t=>{F.querySelector('.ace').textContent=t},
 b=F.querySelector('.btn'),
 x=pwBad(S.acct,n);
 if(x)return er(x);
 if(a==n)return er('지금 비밀번호와 같아요');
 er('');
 b.disabled=true;
 b.textContent='잠시만요';
 try{
  if(await acKey(S.acct,a)!=S.fk)throw Error('login');
  const k=await acKey(S.acct,n);
  await api('acct',{m:'pw',id:S.acct,k});
  S.fk=k;
  save();
  await flush();
  LV.hi=null;
  close();
  hap('ok');
  toast('비밀번호를 바꿨어요. 다른 폰에서는 새로 로그인해 주세요')
 }catch(q){
  b.disabled=false;
  b.textContent='바꾸기';
  er({login:'지금 비밀번호가 달라요',slow:'여러 번 시도해서 잠깐 쉬어야 해요. 10분 뒤에 다시 해주세요'}[q.message]||'인터넷 연결을 확인하고 다시 눌러 주세요')
 }
});
const acIdS=()=>sheet(`<h2>아이디 바꾸기</h2><form data-tw="reid"><p class="muted">로그인할 때 쓰는 아이디예요. 집 이름과는 따로예요. 기록과 뜨친은 그대로 남고, 다른 폰에서는 로그아웃돼요.</p><p>지금 아이디는 <b>${esc(S.acct)}</b></p><label class="dn"><span class="pl">새 아이디</span><input name="id" maxlength="16" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="한글, 영어, 숫자 2~12자" required></label><label class="dn"><span class="pl">지금 비밀번호</span><input name="pw" type="password" maxlength="64" autocomplete="current-password" required></label>${pwEye}<p class="ace" role="alert"></p><button class="btn main" style="width:100%">바꾸기</button></form>`);
document.addEventListener('submit',async e=>{
 const F=e.target;
 if(F.dataset?.tw!='reid')return;
 e.preventDefault();
 const D=new FormData(F),id=acId(D.get('id')),pw=D.get('pw')||'',er=t=>{F.querySelector('.ace').textContent=t},b=F.querySelector('.btn');
 if(!/^[0-9a-z가-힣ぁ-んァ-ヶー一-龠_]{2,12}$/.test(id))return er('아이디는 한글, 영어, 숫자로 2~12자예요');
 if(id==S.acct)return er('지금 아이디와 같아요');
 er('');
 b.disabled=true;
 b.textContent='잠시만요';
 try{
  if(await acKey(S.acct,pw)!=S.fk)throw Error('login');
  const x=pwBad(id,pw);
  if(x)throw Error('weak');
  for(let i=0;i<30&&bxB;i++)await new Promise(r=>setTimeout(r,200));
  const k=await acKey(id,pw);
  await api('acct',{m:'id',o:S.acct,id,k});
  S.fk=k;
  S.acct=id;
  if(BX.u){BX.u=id;try{await put('kv','bxu',bxL())}catch(e){}}
  bxKeep();
  save();
  await flush();
  LV.hi=null;
  close();
  hap('ok');
  toast(`이제 ${id} 아이디로 로그인해요`)
 }catch(q){
  b.disabled=false;
  b.textContent='바꾸기';
  er({
   login:'지금 비밀번호가 달라요',
   taken:'이미 누가 쓰는 아이디예요. 다른 아이디로 해볼까요?',
   bad:'이 아이디는 쓸 수 없어요. 다르게 정해 주세요',
   weak:'지금 비밀번호에 새 아이디가 들어 있어요. 비밀번호를 먼저 바꿔 주세요',
   slow:'여러 번 시도해서 잠깐 쉬어야 해요. 10분 뒤에 다시 해주세요'
  }[q.message]||'인터넷 연결을 확인하고 다시 눌러 주세요')
 }
});
const acOut=()=>sheet(`<h2>로그아웃할까요?</h2><p>먼저 지금 기록을 계정에 저장해요. 이 폰의 기록을 지워도 다시 로그인하면 돌아와요.</p><button class="btn main" style="width:100%;margin-bottom:12px" data-a="acOut2" data-id="keep">기록은 폰에 두고 로그아웃</button><button class="btn" style="width:100%;margin-bottom:12px" data-a="acOut2" data-id="wipe">이 폰의 기록도 지우고 로그아웃</button><button type="button" class="lkp" data-a="close">그만두기</button>`);
async function acOut2(m,e,el){
 el.disabled=true;
 el.textContent='저장하는 중';
 // 재던 시간은 계정에 안 올라가므로, 지우기 전에 기록에 적는다
 if(m=='wipe'&&S.timer){commit();wake(0);sound();save()}
 let ok=0;
 try{
  for(let i=0;i<30&&bxB;i++)await new Promise(r=>setTimeout(r,200));
  if(!bxOn())BX={u:S.acct,on:1,v:0,ok:0,up:[]};
  for(let i=0;i<20;i++){ok=await bxSync(1);if(!ok||!BX.more)break}
 }catch(x){ok=0}
 if(!ok||m=='wipe'&&(BX.more||BX.full||BX.nst||!BX.at)){
  el.disabled=false;
  el.textContent=m=='wipe'?'이 폰의 기록도 지우고 로그아웃':'기록은 폰에 두고 로그아웃';
  return toast(!ok?'계정에 다 저장하지 못했어요. 인터넷을 확인해 주세요':BX.full?'사진이 많아 계정에 다 못 담았어요. 기록은 폰에 두고 로그아웃해 주세요':BX.nst?'도안에 그린 표시가 많아 계정에 다 못 담았어요. 기록은 폰에 두고 로그아웃해 주세요':'계정에 다 저장하지 못했어요. 인터넷을 확인해 주세요')
 }
 if(m=='wipe'){
  for(const k of await keys('blob'))await del('blob',k);
  for(const k of await keys('kv'))await del('kv',k);
  const o=S.opt;
  S={...fresh(),opt:{...o,ob:0,lg:1}}
 }
 S.acct='';
 S.fk='';
 S.town=null;
 dvHide();
 S.fr=[];
 S.pn=0;
 BX={};
 bxKeep();
 LV.hi=null;
 T.rq=0;
 T.gift=0;
 T.woods.clear();
 T.ask={};
 sent='';
 save();
 await flush();
 close();
 if(m=='wipe')return location.reload();
 tab='home';
 render();
 nav();
 toast('로그아웃했어요')
}
const acDel=()=>sheet(`<h2>계정을 지울까요?</h2><p>집과 뜨친, 받은 선물, 계정에 저장한 뜨개 기록과 사진이 서버에서 모두 지워지고 되돌릴 수 없어요. 이 폰에 있는 기록은 그대로 남아요.</p><button class="btn bad" style="width:100%" data-a="twLeave">계정 지우기</button><button type="button" class="lkp" data-a="close">그만두기</button>`);
Object.assign(WA,{acMan,acIdS,acPw,acOut,acOut2,acDel});
const acSheet=(m,id='')=>sheet(`<h2>${m=='new'?S.town?'내 집에 계정 만들기':'계정 만들기':'로그인'}</h2><form data-tw="acct" data-m="${m}"><p class="muted">${m=='new'?(bxEmpty(S)?'폰을 바꿔도 이 아이디로 내 집과 기록이 돌아와요.':'지금 기록은 그대로 있고, 계정에도 저장돼요. 폰을 바꿔도 돌아와요.'):'계정을 만들 때 쓴 아이디와 비밀번호를 넣어 주세요. 한 아이디는 한 곳에서만 쓸 수 있어서, 여기서 로그인하면 다른 곳은 종료됩니다.'}</p><label class="dn"><span class="pl">아이디</span><input name="id" maxlength="16" autocomplete="username" autocapitalize="none" spellcheck="false" placeholder="${m=='new'?'한글, 영어, 숫자 2~12자':''}" value="${esc(id)}" required></label><label class="dn"><span class="pl">비밀번호</span><input name="pw" type="password" maxlength="64" autocomplete="${m=='new'?'new':'current'}-password" placeholder="${m=='new'?'8자 이상':''}" required></label>${pwEye}<p class="ace" role="alert"></p><button class="btn main" style="width:100%">${m=='new'?'계정 만들기':'로그인'}</button></form>${m=='new'?'<p class="muted" style="margin-top:12px">계정을 만들면 복구 번호를 보여 드려요. 비밀번호를 잊었을 때 필요해요. 뜨개 기록, 사진, 도안도 계정에 함께 저장되고 다른 사람에게는 보이지 않아요. <button type="button" class="lk" data-a="prv">개인정보 안내</button></p>':''}${m=='new'?'<button type="button" class="lkp" data-a="acIn">이미 계정이 있어요</button>':'<div class="grp lks"><button type="button" class="gr lkr" data-i="lock" data-a="rcAsk">비밀번호를 잊었어요</button><button type="button" class="gr lkr" data-i="plus" data-a="acNew">계정이 없어요</button><button type="button" class="gr lkr" data-i="key" data-a="kAsk">집 열쇠로 돌아가기</button></div>'}`);
// 복구 번호: 비밀번호를 잊었을 때 새로 정하는 번호. 폰에서 만들고, 서버에는 알아볼 수 없게 바꾼 값만 둔다. 한 번 쓰면 새로 나온다
let rcAft=0;
const RC='23456789ABCDEFGHJKMNPQRSTUVWXYZ',
rcN=v=>String(v||'').normalize('NFKC').toUpperCase().replace(/[^0-9A-Z]/g,''),
rcKey=v=>acKey('rc:',rcN(v));
function rcCode(){let s='';while(s.length<16)for(const b of crypto.getRandomValues(new Uint8Array(24)))if(b<248&&s.length<16)s+=RC[b%31];return s.match(/.{4}/g).join('-')}
let rcP='',rcNet='';
async function rcMake(c){
 c=typeof c=='string'&&c?c:rcCode();
 // 번호 창이 뜰 때까지 큰 공지가 끼어들지 않게 한다
 window.RCB=1;
 setTimeout(()=>{window.RCB=0},9000);
 try{await api('acct',{m:'rc',id:S.acct,k:await rcKey(c)})}catch(x){
  if(x.message=='slow')return toast('잠깐 뒤에 다시 눌러 주세요');
  // 같은 번호로 다시 보낸다. 서버에는 저장됐는데 답만 끊겼어도 번호가 어긋나지 않는다
  rcP=c;
  return sheet('<h2>복구 번호를 저장하지 못했어요</h2><p>인터넷 연결을 확인하고 다시 눌러 주세요. 저장이 끝나기 전에는 전에 받은 번호가 통하지 않을 수 있어요.</p><button class="btn main wd" data-a="rcAgain">다시 하기</button>')
 }
 rcP='';
 sheet(`<h2>복구 번호를 적어 두세요</h2><p>비밀번호를 잊으면 이 번호로 다시 정할 수 있어요.<br>지금 한 번만 보여 드려요.</p><p class="rcc" translate="no">${c}</p><p class="muted">화면을 찍어 두거나 종이에 적어 주세요. 다른 사람에게는 알려 주지 마세요.</p><button class="btn wd" data-a="rcCp" data-id="${c}">복사하기</button><button class="btn main wd" data-a="close">적어 뒀어요</button>`)
}
const rcNew=()=>sheet('<h2>복구 번호를 새로 받을까요?</h2><p>새 번호를 받으면 전에 받은 번호는 못 써요.</p><form data-tw="rcn"><label class="dn"><span class="pl">지금 비밀번호</span><input name="pw0" type="password" maxlength="64" autocomplete="current-password" required></label><p class="ace" role="alert"></p><button class="btn main" style="width:100%">새로 받기</button></form><button type="button" class="lkp" data-a="acMan">그만두기</button>');
document.addEventListener('submit',async e=>{
 const F=e.target;
 if(F.dataset?.tw!='rcn')return;
 e.preventDefault();
 if(await acKey(S.acct,new FormData(F).get('pw0')||'')!=S.fk)return void(F.querySelector('.ace').textContent='지금 비밀번호가 달라요');
 rcMake()
});
const rcAsk=()=>sheet(`<h2>비밀번호 다시 정하기</h2><form data-tw="rcv"><p class="muted">계정을 만들 때 받은 복구 번호가 있어야 해요.</p><label class="dn"><span class="pl">아이디</span><input name="id" maxlength="16" autocomplete="username" autocapitalize="none" spellcheck="false" required></label><label class="dn"><span class="pl">복구 번호</span><input name="rc" maxlength="24" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="ABCD-2345-EFGH-6789" required></label><label class="dn"><span class="pl">새 비밀번호</span><input name="pw1" type="password" maxlength="64" autocomplete="new-password" placeholder="8자 이상" required></label>${pwEye}<p class="ace" role="alert"></p><button class="btn main" style="width:100%">새 비밀번호로 바꾸기</button></form><button type="button" class="lkp" data-a="acIn">로그인으로 돌아가기</button>`);
document.addEventListener('submit',async e=>{
 const F=e.target;
 if(F.dataset?.tw!='rcv')return;
 e.preventDefault();
 const D=new FormData(F),id=acId(D.get('id')),n=D.get('pw1')||'',c=D.get('rc'),er=t=>{F.querySelector('.ace').textContent=t},b=F.querySelector('.btn'),x=pwBad(id,n);
 if(rcN(c).length!=16)return er('복구 번호는 글자와 숫자 16자리예요');
 if(x)return er(x);
 er('');
 b.disabled=true;
 const tx=b.textContent;
 b.textContent='잠시만요';
 try{
  fkey();
  await api('acct',{m:'re',id,k:await acKey(id,n),r:await rcKey(c)});
  acSheet('in',id);
  rcAft=id;
  const f=$('form[data-tw=acct]');
  f.elements.pw.value=n;
  toast('비밀번호를 바꿨어요');
  f.requestSubmit()
 }catch(q){
  b.disabled=false;
  b.textContent=tx;
  const m=q.message;
  if(m!='login'&&m!='slow')rcNet=id;
  er(m=='login'&&rcNet==id?'방금 바뀌었을 수 있어요. 로그인 화면에서 새 비밀번호를 넣어 보세요':{login:'아이디나 복구 번호가 달라요',slow:'여러 번 시도해서 잠깐 쉬어야 해요. 10분 뒤에 다시 해주세요'}[q.message]||'인터넷 연결을 확인하고 다시 눌러 주세요')
 }
});
// 개인정보 안내: 실제로 저장하고 보내는 것만 적는다. 저장하는 것이 바뀌면 여기도 고친다
const prv=()=>sheet(`<h2>개인정보 안내</h2><h3>이 폰에만 있는 것</h3><p>계정을 만들지 않으면 뜨개 기록, 사진, 도안은 이 폰에만 저장돼요.</p><h3>계정을 만들면</h3><p>뜨개 기록, 사진, 도안이 서버에 저장돼요. 다른 사용자에게는 보이지 않아요. 비밀번호는 서버로 보내지 않고, 아이디와 복구 번호는 알아볼 수 없게 바꾼 값만 둬요. 이메일과 전화번호는 받지 않아요.</p><h3>뜨숲 마을에 이사 오면</h3><p>별명, 꼬물이, 집, 걸어 둔 작품, 지금 뜨는 중인지가 다른 사람에게 보여요. 쪽지와 올린 글, 사진은 서버에 저장돼요. 마을에서 한 말은 저장하지 않고, 신고를 살펴보려고 마지막 몇 마디만 잠깐 기억해요.</p><h3>다른 회사로 가는 것</h3><p>서버는 클라우드플레어(Cloudflare)를 써요. 사진으로 실을 넣으면 그 사진 한 장을 앤트로픽(Anthropic)의 AI가 읽고, 우리 서버에는 사진을 저장하지 않아요. 창밖 날씨는 고른 도시나 10km쯤으로 어림한 위치를 오픈메테오(Open-Meteo)에 물어봐요. 알림을 켜면 폰 회사의 알림 서버를 거쳐요.</p><h3>지우고 싶을 때</h3><p>계정과 설정에서 계정을 지우거나 이사 가면 집과 기록, 사진이 서버에서 지워져요. 광고에 쓰거나 팔지 않아요.</p><h3>만 14세 미만이라면</h3><p>보호자에게 먼저 물어보고 함께 써 주세요.</p><p class="muted">궁금한 점은 의견 보내기로 물어봐 주세요. 2026년 12월 30일부터</p>`);
Object.assign(WA,{prv,rcNew,rcAsk,rcAgain:()=>rcMake(rcP),async rcCp(c){try{await navigator.clipboard.writeText(c);toast('복사했어요. 안전한 곳에 붙여 두세요')}catch(e){toast('복사하지 못했어요. 화면을 찍어 두세요')}}});
Object.assign(WA,{acNew:()=>acSheet('new'),acIn:()=>acSheet('in')});
// 서버에 있는 내 집으로 들어간다 (열쇠, 로그인 둘 다)
function comeHome(r){
 S.town={id:r.id,f:r.f,s:r.s,n:r.n,gs:0};
 if(r.o)S.roof=r.o;
 S.me={...S.me,kind:r.k,color:r.c,cloth:r.cl,acc:r.ac};
 sent=JSON.stringify(putOut());
 sentT=Date.now();
 LV.hi=null;
 save();
 close();
 T.woods.clear();
 T.ask={};
 T.last=Math.max(T.last,r.f);
 tab='town';
 render();
 jump(r.f,r.s);
 onbEnd();
 toast(`${r.n} 님, 어서 와요`)
}
document.addEventListener('submit',async e=>{
 const F=e.target;
 if(F.dataset?.tw!='acct')return;
 e.preventDefault();
 const D=new FormData(F),
 id=acId(D.get('id')),
 pw=D.get('pw')||'',
 nw=F.dataset.m=='new',
 er=t=>{F.querySelector('.ace').textContent=t},
 b=F.querySelector('.btn');
 if(!/^[0-9a-z가-힣ぁ-んァ-ヶー一-龠_]{2,12}$/.test(id))return er('아이디는 한글, 영어, 숫자로 2~12자예요');
 if(nw&&pwBad(id,pw))return er(pwBad(id,pw));
 er('');
 b.disabled=true;
 const tx=b.textContent;
 b.textContent='잠시만요';
 const was=S.fk;
 try{
  const k=await acKey(id,pw);
  if(!nw&&S.town&&!S.acct&&!F.dataset.ok){F.dataset.ok=1;b.disabled=false;b.textContent='그래도 로그인';return er('지금 이 폰의 집에는 계정이 없어요. 로그인하면 그 집으로는 집 열쇠가 있어야 돌아갈 수 있어요.')}
  fkey();
  const r=await api('acct',{m:nw?'new':'in',id,k});
  S.fk=k;
  S.acct=id;
  save();
  await dvAsk(1);
  const rc=nw||rcAft===id;
  rcAft=0;
  if(r.id&&!nw){comeHome(await api('me'));if(await bxStart()&&!bxEmpty(S))toast('기록까지 모두 돌아왔어요');if(rc)rcMake();return}
  if(!nw)S.town=null;
  await bxStart();
  if(!nw){LV.hi=null;save()}close();
  if(obx&&!obx.again){obx.s=9;onbDraw();if(rc)rcMake();return}if(obx)onbEnd();
  render();
  if(rc)rcMake();
  toast(nw?'계정을 만들었어요. 이제 어느 폰에서든 들어올 수 있어요':'로그인했어요. 이제 집을 지어 보세요')
 }
 catch(x){
  if(S.fk!=was&&!S.acct)S.fk=was;
  b.disabled=false;
  b.textContent=tx;
  er({taken:'이미 누가 쓰는 아이디예요. 다른 아이디로 해볼까요?',login:'아이디나 비밀번호가 달라요',slow:'여러 번 시도해서 잠깐 쉬어야 해요. 10분 뒤에 다시 해주세요',has:'이 집에는 이미 계정이 있어요',bad:'이 아이디는 쓸 수 없어요. 다르게 정해 주세요'}[x.message]||'인터넷 연결을 확인하고 다시 눌러 주세요')
 }
});
let obx=null;
function needOnb(){return!S.opt.ob&&!S.town&&!S.projects.length&&!S.yarns.length}
// 앱을 지웠다 깔아도 기록이 폰에 남아 있으면 처음 화면을 건너뛰므로, 계정이 없는 사람에게는 한 번 로그인 화면을 보여준다
function needLg(){return!needOnb()&&!S.acct&&!S.opt.lg}
function onbEnd(){S.opt.ob=S.opt.lg=1;save();obx=null;if(typeof nav=='function')nav();const e=$('#onb');if(e){e.classList.add('bye');setTimeout(()=>e.remove(),320)}}
function onb(){
 const again=needLg();
 if(!needOnb()&&!again)return;
 obx={s:0,n:'',again};
 if(!isD(S.me.kind))S.me.kind=DOOS[0][0];
 const e=document.createElement('section');
 e.id='onb';
 e.setAttribute('aria-label','뜨숲 시작하기');
 document.body.append(e);
 onbDraw()
}
function onbDraw(){
 const e=$('#onb');
 if(typeof nav=='function')setTimeout(nav);
 if(!e||!obx)return;
 const s=obx.s,
 me=()=>`<svg viewBox="-68 -162 136 178">${critter(S.me.kind,S.me.color,{knit:true,yarn:'#8FB3CC',len:20})}</svg>`,
 l=[...S.doos.slice(0,1).map(d=>[d.k,d.n]),...DOOS].slice(0,8);
 e.className='s'+s;
 e.innerHTML=s==0?`<canvas class="oh" aria-hidden="true"></canvas><div class="olg" role="group" aria-label="언어 (Language)">${LANGS.map(([k,n])=>`<button data-a="lang" data-id="${k}" lang="${k}" aria-pressed="${k==LANG}">${n}</button>`).join('')}</div><div class="ob"><p class="owh">뜨개를 배우고, 단을 세고, 같이 떠요</p>${obx.again?'<button class="btn main" data-a="acNew">계정 만들고 기록 지키기</button><button class="btn obl" data-a="acIn">로그인</button><button class="ol" data-a="oNext">계정 없이 계속하기</button>':'<button class="btn main" data-a="oNext">시작하기</button><button class="btn obl" data-a="acIn">로그인</button>'}${isApp()?'':'<button class="oin" data-a="install">앱으로 설치</button>'}</div>`:
 s==9?`<header><button class="obk" data-a="oBack" aria-label="뒤로"><svg viewBox="0 0 24 24"><path d="M14.500 5.500L8 12l6.500 6.500"/></svg></button></header><div class="oc ogc"><h1>뜨숲에 오신 걸 환영합니다</h1><p>무엇부터 해볼까요?</p><div class="ogl">${OGL.map(([k,a,b])=>`<button class="ogo" data-a="oGo" data-id="${k}"><span class="ogi">${OGO[k]}</span><span class="ogt"><b>${a}</b><small>${b}</small></span></button>`).join('')}</div><p class="ogn">나머지는 언제든 아래 탭에서 볼 수 있어요</p></div>`:
 `<header><button class="obk" data-a="oBack" aria-label="뒤로"><svg viewBox="0 0 24 24"><path d="M14.500 5.500L8 12l6.500 6.500"/></svg></button><div class="odot" role="img" aria-label="세 단계 중 ${s}단계">${[1,2,3].map(i=>`<i class="${i<=s?'on':''}"></i>`).join('')}</div></header><div class="oc">${
 s==1?`<h1>뜨숲에서 쓸<br>이름을 지어주세요</h1><p>본명 말고 별명이 좋아요. 나중에 한 번 바꿀 수 있어요.</p><input id="on" maxlength="8" autocomplete="off" enterkeyhint="next" placeholder="예) 실뭉치" value="${esc(obx.n)}" aria-label="이름"><small id="onc">${obx.n.length}/8</small><p class="nmm" id="nmm" role="status"></p>`:
 s==2?`<h1>${esc(obx.n)} 님의<br>꼬물이를 만들어요</h1><p>삐뚤빼뚤해도 돼요. 선은 예쁘게 다듬어 드려요.</p><div class="ome">${me()}</div><button class="btn on" data-a="oDraw">${S.doos.some(d=>d.k==S.me.kind)?'고쳐 그리기':'직접 그리기'}</button><p class="opl">아니면 여기서 골라요</p><div class="opk">${l.map(([k,n])=>`<button data-a="oPick" data-id="${esc(k)}" aria-label="${esc(n)}" aria-pressed="${k==dMap(S.me.kind)}">${dFace(k)}</button>`).join('')}</div>`:
 `<h1>살고 싶은<br>모자집을 골라요</h1><p>안쪽은 이사한 뒤에 꾸밀 수 있어요.</p><div class="oho"><svg viewBox="-70 -156 140 172">${hutS(S.roof||ROOF[0],1).replace(/<\/?svg[^>]*>/g,'')}</svg>${me()}</div><div id="oroof">${ROOF.map(c=>`<button data-a="oRoof" data-id="${c}" aria-label="집 색" aria-pressed="${c==(S.roof||ROOF[0])}"><canvas width="4" height="4" data-c="${c}"></canvas></button>`).join('')}</div><p class="onote">이사 오면 별명, 꼬물이, 걸어둔 작품과 지금 뜨는 중인지가 뜨숲 사람들에게 보여요. 사진은 직접 켜기 전에는 안 보이고, 언제든 이사 갈 수 있어요.</p>`}</div><div class="ob"><button class="btn main" data-a="oNext" ${s==1&&!obx.n.trim()?'disabled':''}>${s==3?'뜨숲으로 들어가기':'다음'}</button>${s==3?'<button class="ol" data-a="oAlone">혼자 먼저 써볼게요</button>':''}</div>`;
 for(const c of e.querySelectorAll('#oroof canvas')){const x=c.getContext('2d');x.fillStyle=c.dataset.c;x.fillRect(0,0,4,4)}
 if(s==0){
  const c=e.querySelector('.oh'),i=new Image();
  i.onload=()=>{
   const d=dpr(),W=c.clientWidth,H=c.clientHeight,x=c.getContext('2d');
   c.width=W*d;
   c.height=H*d;
   x.fillStyle='#C9DFA6';
   x.fillRect(0,0,c.width,c.height);
   const w=Math.min(W,460,H*i.width/i.height)*d;
   x.drawImage(i,(c.width-w)/2,(c.height-w*i.height/i.width)/2,w,w*i.height/i.width)
  };
  i.src=LANG=='ko'?'hello.jpg?v=225':'hello.'+LANG+'.jpg?v=225'
 }else fillImgs(e)
}
document.addEventListener('input',e=>{
 if(e.target.id=='on'&&obx){obx.n=e.target.value;$('#nmm').textContent='';$('#onc').textContent=obx.n.length+'/8';$('#onb [data-a=oNext]').disabled=!obx.n.trim()}
});
document.addEventListener('keydown',e=>{if(e.target.id=='on'&&e.key=='Enter'&&!e.isComposing&&obx?.n.trim())WA.oNext()});
const OGL=[['learn','뜨개를 처음 배워요','그림을 보며 한 동작씩 따라 해요'],['knit','지금 뜨는 게 있어요','단을 세고 시간과 실을 적어요'],['town','마을에서 같이 뜰래요','꼬물이와 집을 만들고 놀러 다녀요']];
Object.assign(WA,{
 oBack(){obx.s=obx.s==1?9:obx.s==9?0:obx.s-1;onbDraw()},
 // 배우러 온 사람은 이름과 집을 묻지 않고 바로 첫 수업으로 간다. 마을은 나중에 뜨숲 탭에서
 oGo(k){
  hap('tick');
  if(k=='town'){obx.s=1;return onbDraw()}
  onbEnd();
  tab='home';
  render();
  k=='learn'?A.edGo(0):A.editP()
 },
 oPick(k){S.me.kind=k;save();onbDraw()},
 oRoof(c){S.roof=c;save();onbDraw()},
 oDraw(){const i=S.doos.findIndex(d=>d.k==S.me.kind);i>=0?dOpen(dDec(S.me.kind)||[],S.doos[i].n,i):dOpen([],obx.n)},
 oAlone(){S.me.name=obx.n;onbEnd();tab='home';render()},
 async oNext(){
  if(obx.again)return onbEnd();
  if(!obx.s){obx.s=9;return onbDraw()}
  if(obx.s<3){
   obx.n=obx.n.trim();
   if(obx.s==1){
    const b=$('#onb [data-a=oNext]');
    b.disabled=true;
    let r;
    try{r=await api('name?q='+encodeURIComponent(obx.n))}catch(e){}if(!obx||obx.s!=1)return;
    b.disabled=!1;
    if(r?.bad||r?.taken){hap('no');$('#nmm').textContent=r.bad?'이 이름은 쓸 수 없어요. 다른 이름을 적어주세요':takenT(r);return $('#on').focus()}
    if(r?.n)obx.n=r.n
   }
   obx.s++;
   return onbDraw()
  }
  const b=$('#onb [data-a=oNext]');
  b.disabled=true;
  b.textContent='이사하는 중';
  try{await moveIn(obx.n,S.roof);onbEnd()}catch(x){b.disabled=false;b.textContent='뜨숲으로 들어가기';if(x.message=='name'){obx.s=1;onbDraw()}oops(x)}
 }
});
