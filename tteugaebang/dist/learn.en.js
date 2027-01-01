'use strict';
/* ---------- 소리로 읽어 주기: 폰에 있는 읽기 기능만 쓴다. 마이크는 쓰지 않는다 ---------- */
let spkT=0,spkN=0;
const spk=(t,cb)=>{
 const k=++spkN;
 try{
  const s=window.speechSynthesis;
  if(!s||!t)return;
  s.cancel();
  const u=new SpeechSynthesisUtterance(t.replace(/\u200b/g,''));
  u.lang=LANG=='en'?'en-US':LANG=='ja'?'ja-JP':'ko-KR';
  u.rate=.95;
  spkT=performance.now()+1500+t.length*220;
  u.onend=u.onerror=()=>{spkT=performance.now()+500;if(cb&&k==spkN){spkN++;cb()}};
  s.speak(u)
 }catch(e){}
},
spkOff=()=>{spkN++;try{speechSynthesis.cancel()}catch(e){}};
/* ---------- 크게 세기: 두 손이 바쁠 때 화면 아무 데나 톡 치면 한 단 ---------- */
let BC=null,bcT=0;
const agoT=t=>{const m=Math.floor((Date.now()-t)/6e4);return m<1?'just now':m<60?`${m} min ago`:m<1440?`${Math.floor(m/60)} hr ago`:`${Math.floor(m/1440)} day${(Math.floor(m/1440))==1?'':'s'} ago`};
function bcDraw(){
 const p=cur();
 if(!BC||!p)return;
 const u=U(p),mk=(p.marks||[]).filter(m=>m.row>=p.rows).sort((a,b)=>a.row-b.row)[0],on=mk&&mk.row==p.rows;
 BC.querySelector('.bcn').textContent=Math.round(p.rows*10)/10;
 BC.querySelector('.bcu').textContent=u;
 BC.style.setProperty('--n',BC.querySelector('.bcn').textContent.length);
 const e=BC.querySelector('.bcm');
 e.className='bcm'+(on?' on':'');
 e.textContent=on?mk.text:mk?`${mk.row} ${u}: ${mk.text}`:p.goal?p.rows<p.goal?`${Math.round((p.goal-p.rows)*10)/10}${u} to go`:'All done!':'';
 BC.querySelector('.bct').textContent=VO.on&&VO.h&&Date.now()-VO.h[1]<2e4?`Heard "${VO.h[0]}". Please say "one row"`:VO.on?'Say "one row" to add, "undo" to take one off, "how many" to hear the count':VO.ask?'Google or Apple speech recognition turns your words into text. Knitwood never hears or stores the sound':mdOn()?'You can turn the screen off. The next-track button counts one row':p.lt?`Last counted: ${agoT(p.lt)}`:'Tap anywhere to count one row'
}
function bcTap(d){
 const p=cur(),n=performance.now();
 if(!p||d>0&&n-bcT<700)return;
 bcT=n;
 bump(p,d);
 bcDraw();
 mdNow();
 const b=BC.querySelector('.bcn');
 b.classList.remove('hit');
 void b.offsetWidth;
 b.classList.add('hit');
 if(S.opt.spk!==false)rowSay(p)
}
const rowSay=p=>{
 const m=(p.marks||[]).filter(m=>m.row==p.rows).map(m=>m.text).join(', ');
 spk(`${Math.round(p.rows*10)/10}${(Math.round(p.rows*10)/10)==1&&U(p)!='cm'?' row':U(p)}${m?', '+m:p.goal==p.rows?', all done!':''}`)
};
function bcOff(){if(!BC)return;voOff();clearInterval(BC.iv);BC.remove();BC=null;spkOff();if(!S.timer)wake(0);render();nav();$('[data-a=bcOpen]')?.focus({preventScroll:true})}
Object.assign(A,{
 bcOpen(){
  if(!cur()||BC)return;
  close();
  BC=document.createElement('div');
  BC.className='bc';
  BC.setAttribute('role','dialog');
  BC.setAttribute('aria-label','Easy count');
  BC.setAttribute('aria-modal','true');
  BC.innerHTML=`<div class="bch"><b>${esc(cur().name)}</b><button class="x" data-a="bcX" aria-label="Close">×</button></div><button class="bca" data-a="bcUp" aria-label="Add one row"><span class="bcn"></span><span class="bcu"></span></button><p class="bcm" aria-live="polite"></p><p class="bct"></p><div class="bcf"><button data-a="bcDn">−1</button><button data-a="bcS" aria-pressed="${S.opt.spk!==false}">Read aloud</button><button data-a="voT" aria-pressed="false">Voice count</button><button data-a="mdT" aria-pressed="${mdOn()}">Count screen-off</button></div>`;
  document.body.append(BC);
  if(S.opt.va&&S.opt.vo&&!mdOn())voOn();
  // 손등이나 팔꿈치로 쳐도 되게, 조금 밀려도 한 번으로 센다
  let s=null;
  BC.addEventListener('pointerdown',e=>{bcDim();s=e.target.closest('.bcf button,.x')?null:{x:e.clientX,y:e.clientY,i:e.pointerId}});
  BC.addEventListener('pointerup',e=>{if(s&&s.i==e.pointerId&&Math.hypot(e.clientX-s.x,e.clientY-s.y)<60)bcTap(1);s=null});
  BC.iv=setInterval(bcDraw,2e4);
  wake(1);
  bcDraw();
  nav();
  BC.querySelector('.bca').focus({preventScroll:true});
  if(!S.opt.bcs){S.opt.bcs=1;save();toast('A tap with the back of your hand counts too')}
 },
 bcUp(q,e){if(e.detail===0)bcTap(1)},
 bcDn(){bcT=0;bcTap(-1)},
 bcX:bcOff,
 bcS(q,e,el){S.opt.spk=S.opt.spk===false;el.setAttribute('aria-pressed',S.opt.spk);save();S.opt.spk?spk('I\'ll read it out loud'):spkOff()}
});
document.addEventListener('visibilitychange',()=>{if(BC&&!document.hidden){wake(1);if(VO.on)voRun();bcDraw()}else if(VO.r)voEnd()});
/* ---------- 말로 세기: 폰에 있는 음성 인식을 빌린다. 크게 세기 화면에서 켠 동안만 듣는다 ---------- */
const VO={on:0,ask:0,r:null,c:[],f:0,t:0,tm:0};
const VOA=LANG=='en'?/\b(one|next|1) row\b/g:LANG=='ja'?/(一|1|いち|次の?) ?段/g:/(^|[\s,.!?])((한|1) ?(단|줄|바퀴)|다음 ?단)(?![어계체위])/g,
VOM=LANG=='en'?/\b(undo|take back)\b/g:LANG=='ja'?/(取り消し|とりけし|戻して|もどして)/g:/(^|[\s,.!?])(빼 ?줘|빼 ?주세요|취소)/g,
VOQ=LANG=='en'?/how many/g:LANG=='ja'?/(何|なん) ?段/g:/몇 ?(단|줄|바퀴)/g;
const voHit=(s,r)=>(s.toLowerCase().match(r)||[]).length;
const voEnd=()=>{const r=VO.r;VO.r=null;clearTimeout(VO.tm);if(r){r.onend=r.onresult=r.onerror=null;try{r.abort()}catch(e){}}};
function voOff(m){
 voEnd();
 VO.on=VO.ask=0;
 aud();
 bcDim();
 const b=BC?.querySelector('[data-a=voT]');
 if(b){b.setAttribute('aria-pressed',false);b.textContent='Voice count';bcDraw()}
 if(m)toast(m)
}
function voRun(){
 voEnd();
 aud();
 const R=window.SpeechRecognition||window.webkitSpeechRecognition,r=VO.r=new R();
 r.lang=LANG=='en'?'en-US':LANG=='ja'?'ja-JP':'ko-KR';
 r.continuous=true;
 r.interimResults=true;
 VO.c=[];
 VO.t=performance.now();
 r.onresult=e=>{
  VO.f=0;
  for(let i=e.resultIndex;i<e.results.length;i++){
   const R=e.results[i],s=R[0].transcript;/* 안드로이드 크롬은 같은 말을 새 칸에 다시 담아 보낸다 */if(R.isFinal&&R[0].confidence===0)continue;
   if(!VO.c[i]&&i&&s.trim().startsWith(e.results[i-1][0].transcript.trim()))VO.c[i]=VO.c[i-1];
   const n=[VOA,VOM,VOQ].map(q=>voHit(s,q)),o=VO.c[i]||[0,0,0],k=n.findIndex((v,j)=>v>o[j]);
   VO.c[i]=n.map((v,j)=>Math.max(v,o[j]));/* 앱이 단수를 읽는 소리를 다시 세지 않는다 */if(k<0){if(R.isFinal&&s.trim()&&performance.now()>spkT)VO.h=[s.trim().slice(0,24),Date.now()],bcDraw();continue}
   VO.h=0;
   if(performance.now()<spkT)continue;
   if(k==0)bcTap(1);
   else if(k==1){bcT=0;bcTap(-1)}else{const p=cur();spk(`${Math.round(p.rows*10)/10}${(Math.round(p.rows*10)/10)==1&&U(p)!='cm'?' row':U(p)}`)}
  }
 };
 r.onerror=e=>{
  const k=e.error;
  if(k=='not-allowed'||k=='service-not-allowed')voOff(window.TteuNative?'Turn on the microphone for Knitwood in your phone settings':isApp()?'Allow the microphone in your phone settings':'Allow the microphone in your browser settings');
  else if(k=='audio-capture')voOff('No microphone found');
  else if(k=='network')voOff('Voice count needs an internet connection');
  else if(k=='helper')voOff('Turn on the microphone for the Google app in your phone settings');
  else if(k=='none')voOff('You need the Google app to count by voice');
  else if(k=='language-not-supported')voOff('This phone doesn\'t support voice count')
 };
 // 조용하면 폰이 저절로 끊는다. 켜 둔 동안은 다시 잇고, 바로바로 끊기면 그만둔다
 r.onend=()=>{
  if(VO.r!=r)return;
  VO.r=null;
  if(!VO.on||document.hidden)return;
  VO.f=performance.now()-VO.t<1500?VO.f+1:0;
  if(VO.f>4)return voOff('Voice count keeps cutting out on this phone. Please tap to count');
  VO.tm=setTimeout(voRun,300)
 };
 try{r.start()}catch(e){voOff('This phone doesn\'t support voice count')}
}
Object.assign(A,{
 voT(q,e,el){
  if(VO.on){S.opt.va=0;save();return voOff()}
  if(!(window.SpeechRecognition||window.webkitSpeechRecognition))return window.TteuNative?nvOld('Voice count works in the new app.'):toast('Voice count doesn\'t work here. Please open it in Chrome or Safari');
  if(!S.opt.vo&&!VO.ask){VO.ask=1;el.textContent='OK, turn on';return bcDraw()}
  S.opt.vo=S.opt.va=1;
  save();
  if(mdOn())mdOff();
  voOn()
 }
});
// 다음에 크게 세기를 열면 알아서 다시 듣는다
function voOn(){
 if(!(window.SpeechRecognition||window.webkitSpeechRecognition))return;
 const el=BC.querySelector('[data-a=voT]');
 VO.ask=0;
 VO.on=1;
 VO.f=0;
 el.textContent='Listening';
 el.setAttribute('aria-pressed',true);
 voRun();
 wake(1);
 bcDraw();
 bcDim()
}
// 듣는 동안 20초 안 만지면 화면을 어둡게 해서 배터리를 아낀다
let dmT=0;
function bcDim(){clearTimeout(dmT);BC?.classList.remove('dim');if(VO.on)dmT=setTimeout(()=>{if(VO.on)BC?.classList.add('dim')},2e4)}
/* ---------- 화면 끄고 세기: 들리지 않는 소리를 틀어 두면 잠금화면과 이어폰의 음악 버튼이 뜨숲으로 온다. 다음 곡은 한 단, 이전 곡은 빼기 ---------- */
const MD={on:0,pid:'',a:null,t:0},mdOn=()=>!!MD.on,mdNat=()=>!!window.TteuNative?.media,mdTry=()=>!!($('#mdr')&&$('#sheet').open);
// 안드로이드 앱: 잠금화면과 이어폰 단추는 앱이 받는다. 앱이 안 보이면 앱이 세고, 보이거나 연습 중이면 여기서 센다
const mdSend=()=>{
 const p=P(MD.pid),u=p?U(p):' rows',q=(p?.marks||[]).filter(m=>m.row>p.rows).sort((a,b)=>a.row-b.row)[0];
 return TteuNative.media(JSON.stringify({t:mdTry()?1:0,s:S.opt.spk===false?0:1,l:LANG=='en'?'en-US':LANG=='ja'?'ja-JP':'ko-KR',h:q?`${q.row} ${u}: ${q.text}`:'Next track counts one row'}))
};
function mdWav(){
 const sr=8000,n=sr*12,b=new DataView(new ArrayBuffer(44+n*2)),w=(o,s)=>[...s].forEach((c,i)=>b.setUint8(o+i,c.charCodeAt()));
 w(0,'RIFF');
 b.setUint32(4,36+n*2,true);
 w(8,'WAVEfmt ');
 b.setUint32(16,16,true);
 b.setUint16(20,1,true);
 b.setUint16(22,1,true);
 b.setUint32(24,sr,true);
 b.setUint32(28,sr*2,true);
 b.setUint16(32,2,true);
 b.setUint16(34,16,true);
 w(36,'data');
 b.setUint32(40,n*2,true);
 for(let i=0;i<n;i++)b.setInt16(44+i*2,Math.random()*49-24|0,true);
 return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))
}
function mdNow(){
 if(MD.on)MD.pid=S.timer?.pid||S.cur||MD.pid;
 if(MD.on&&mdNat())return mdSend();
 const p=P(MD.pid),m=navigator.mediaSession;
 if(!MD.on||!p||!m)return;
 const u=U(p),q=(p.marks||[]).filter(m=>m.row>=p.rows).sort((a,b)=>a.row-b.row)[0];
 m.metadata=new MediaMetadata({
  title:`${Math.round(p.rows*10)/10}${u}`,
  artist:p.name,
  album:q?q.row==p.rows?q.text:`${q.row} ${u}: ${q.text}`:'Next track counts one row',
  artwork:[{src:'icon-512.png',sizes:'512x512',type:'image/png'}]
 });
 m.playbackState=MD.a.paused?'paused':'playing'
}
function mdRow(d){
 const p=P(MD.pid=S.timer?.pid||S.cur),n=performance.now();
 if(!MD.on||!p||n-MD.t<400)return;
 MD.t=n;
 MD.h=0;
 if(MD.a?.paused)MD.a.play().catch(()=>{});
 const tr=$('#mdr');
 if(tr&&$('#sheet').open){tr.className='mdr ok';tr.textContent=d>0?'It works! That adds one row':'It works! That takes one off';hap('ok');if(S.opt.spk!==false)spk('It works');return}
 bump(p,d);
 mdNow();
 tmNote();
 if(BC)bcDraw();
 if(S.opt.spk!==false)rowSay(p)
}
const mdLb=()=>{const b=BC?.querySelector('[data-a=mdT]');if(b)b.setAttribute('aria-pressed',mdOn());if(BC)bcDraw();if(tab=='home'&&cur())panel()};
async function mdStart(p){
 if(!p||!mdNat()&&!('mediaSession'in navigator))return;
 if(VO.on)voOff();
 MD.pid=p.id;
 MD.on=1;
 if(mdNat()){nvPush();if(!mdSend()){MD.on=0;return toast('Couldn\'t start. Please tap again')}mdLb();wake(0);return 1}
 if(!MD.a){
  MD.a=new Audio(mdWav());
  MD.a.loop=true;
  MD.a.onplay=mdNow;/* 읽어 주는 소리나 알림 때문에 끊기면 다시 잇는다. 직접 멈춘 때는 둔다 */MD.a.onpause=()=>{mdNow();if(MD.on&&!MD.h)setTimeout(()=>{if(MD.on&&!MD.h&&MD.a.paused)MD.a.play().catch(()=>{})},900)}
 }
 MD.h=0;
 const h={
  nexttrack:()=>mdRow(1),
  previoustrack:()=>mdRow(-1),
  play:()=>{MD.h=0;MD.a.play().catch(()=>{})},
  pause:()=>{MD.h=1;MD.a.pause()},
  seekforward:null,
  seekbackward:null,
  seekto:null
 };
 for(const k in h)try{navigator.mediaSession.setActionHandler(k,h[k])}catch(e){}
 try{await MD.a.play()}catch(e){mdOff();return toast('Couldn\'t start because sound didn\'t turn on. Please tap once more')}
 mdNow();
 mdLb();
 wake(0);
 return 1
}
function mdOff(){
 if(!MD.on)return;
 MD.on=0;
 MD.h=1;
 MD.a?.pause();
 if(mdNat())TteuNative.media('');
 const m=navigator.mediaSession;
 if(m){
  m.metadata=null;
  m.playbackState='none';
  for(const k of['nexttrack','previoustrack','play','pause'])try{m.setActionHandler(k,null)}catch(e){}
 }
 mdLb();
 if(S.timer||BC)wake(1)
}
// 한 번 켜 두면 다음에 뜨기 시작할 때 알아서 켜진다
function mdAuto(p){if(S.opt.md)mdStart(p)}
Object.assign(A,{
 mdT(){
  if(mdOn()){S.opt.md=false;save();mdOff();return toast('Screen-off counting is off')}
  if(!mdNat()&&!('mediaSession'in navigator))return window.TteuNative?nvOld('Counting with the screen off works in the new app.'):toast('You can\'t count with the screen off here. Please open it in Chrome or Safari');
  sheet(`<h2>Count screen-off</h2><p class="muted">Count with the screen off, without opening the app. You use the same buttons that skip songs.</p><div class="mdp"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l9 7-9 7zM17 5h2.500v14H17z"/></svg></span><p><b>Add a row</b>Press next track on the lock screen. On earbuds, use the gesture that skips to the next song, usually a double tap.</p><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 5l-9 7 9 7zM7 5H4.500v14H7z"/></svg></span><p><b>Take one off</b>Press previous track. On earbuds it's usually a triple tap.</p></div><p class="muted">While this is on, music or videos in other apps may stop. It turns off by itself when you rest.</p><button class="btn main wd" data-a="mdGo">On</button>`)
 },
 async mdGo(){
  const p=BC?cur():P(S.timer?.pid)||cur();
  if(!await mdStart(p))return;
  S.opt.md=true;
  save();
  sheet(`<h2>Want to try it?</h2><p class="muted">Double-tap your earbud. It won't be counted yet.</p><p id="mdr" class="mdr" aria-live="polite">Waiting for a tap</p><p class="muted">If nothing happens, check in your earbud app that a double tap means next track. No earbuds? Turn the screen off and press next track on the lock screen.</p><button class="btn main wd" data-a="mdOk">All set</button>`);
  if(mdNat()){mdSend();$('#sheet').addEventListener('close',()=>{if(MD.on)mdSend()},{once:true})}
 },
 mdOk(){close();if(BC)bcOff();toast('You can turn the screen off now')}
});
/* ---------- 수업 그림: 그림 파일 위에 이름표와 화살표를 얹는다 ---------- */
// 뜨개 도구의 코바늘 탭: 이름, 한 줄 소개
const CRS=[
 ['First loop','Every crochet project starts with this one loop'],
 ['Chain stitch','It\'s the first row of almost everything'],
 ['Slip stitch','Use it to join one end to the other'],
 ['Single crochet','The one you\'ll use most for stuffed toys'],
 ['Half double crochet','A little taller than single crochet'],
 ['Double crochet','Great for bags and shawls that grow fast']
];
// 화살표 하나: 흰 테두리 위에 주황
const FAR=d=>`<path d="${d}" stroke="#fff" stroke-width="15"/><path d="${d}" stroke="#E4572E" stroke-width="7" marker-end="url(#fa)"/>`;
const flW=(b,ar,s,y0=0,xb=0)=>`<svg class="flt" viewBox="0 ${y0} 340 ${290-y0+xb}" role="img" aria-label="${s}" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs><marker id="fa" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.400" markerHeight="3.400" orient="auto"><path d="M1 0L10 5L1 10Z" fill="#E4572E"/></marker></defs><g${S.opt.lf?' transform="translate(340 0) scale(-1 1)"':''}>${b}${(ar||[]).map(FAR).join('')}</g></svg>`;
let fmC=0;
const fmW=(t,z=14)=>{
 try{
  fmC=fmC||document.createElement('canvas').getContext('2d');
  fmC.font='700 '+z+'px '+(getComputedStyle(document.documentElement).getPropertyValue('--f')||'sans-serif');
  return fmC.measureText(t).width
 }catch(e){return String(t).length*z*.8}
},
fmX=(x,t)=>{const w=fmW(t)/2+5;return w>=170?170:Math.max(w,Math.min(340-w,x))};
const flT=(x,y,t)=>`<text transform="translate(${+fmX(x,t).toFixed(1)} ${y})${S.opt.lf?' scale(-1 1)':''}" text-anchor="middle" class="flx">${(t=LR(String(t??'')),LANG=='en'?t.replace(/^./,c=>c.toUpperCase()):t)}</text>`;
// 한 장면: 그림 파일(h-이름.webp) 위에 점선, 번호, 이름표, 화살표를 얹는다. 움직임이 있으면 아래에 단추 자리를 더 둔다
function flH(id,say){
 const q=PIC[id],f=q.p||id;
 return flW(
  `<image href="h-${f}.webp?v=${HV[f]}" width="340" height="290"/>`+
  (q.d?`<path d="${q.d}" stroke="#A8762A" stroke-width="3" stroke-dasharray="1 7"/>`:'')+
  (q.b||[]).map(d=>`<path d="${d}" stroke="#fff" stroke-width="15"/><path d="${d}" stroke="#E4572E" stroke-width="7"/>`).join('')+
  (q.o||[]).map(([x,y,a,b])=>`<path d="M${x} ${y}L${a} ${b}" stroke="#fff" stroke-width="7"/><path d="M${x} ${y}L${a} ${b}" stroke="#E4572E" stroke-width="3"/><circle cx="${a}" cy="${b}" r="8" fill="#fff"/><circle cx="${a}" cy="${b}" r="5.5" fill="#E4572E"/>`).join('')+
  (q.n||[]).map(n=>NB(...n)).join('')+
  (q.t||[]).map(t=>flT(...t)).join('')+
  mvB(id),
  q.a,say,0,MVF[id]?52:0
 ).replace('<svg',`<svg data-q="${id}"`)
}
// 그림마다 얹는 것. 자리는 가로 340, 세로 290 안의 점이다
// t 이름표 [가로, 세로, 글], d 이름표에서 그림까지 점선, a 화살표 길, b 화살표가 뒤로 숨기 전까지의 길(머리 없음), p 같이 쓰는 그림, n 동그라미 번호 [가로, 세로, 번호, 색칠], o 콕 집는 점 [이름표 쪽 가로, 세로, 점 가로, 세로]
const PIC={
 // 세어 보기 퀴즈: 코코가 낸 문제(q1~q6)와 답을 보여줄 때(a)
 q1:{},
 q1a:{p:'q1',n:[[92,162,1],[118,158,2],[144,155,3],[170,152,4],[196,149,5],[222,146,6],[248,142,7],[274,139,8]]},
 q2:{},
 q2a:{p:'q2',n:[[66,163,1],[85,161,2],[104,158,3],[123,156,4],[142,154,5],[160,151,6],[179,149,7],[198,147,8],[217,144,9],[236,142,10],[254,140,11],[273,137,12],[292,135,13]]},
 q3:{},
 q3a:{p:'q3',n:[[323,180,1],[323,158,2],[323,135,3],[323,113,4],[323,91,5]]},
 q4:{},
 q4a:{p:'q4',n:[[323,213,1],[323,191,2],[323,169,3],[323,146,4],[323,124,5],[323,102,6],[323,80,7],[323,57,8]]},
 q5:{},
 q5a:{p:'q5',n:[[315,224,1],[315,206,2],[315,188,3],[315,170,4],[315,151,5],[315,133,6],[315,115,7],[315,97,8],[315,79,9],[315,60,10],[315,42,11]]},
 q6:{},
 q6a:{p:'q6',n:[[37,102,1],[57,98,2],[77,94,3],[97,90,4],[117,87,5],[138,83,6],[158,79,7],[178,75,8],[197,72,9],[217,68,10],[237,64,11],[257,60,12],[277,57,13],[297,53,14]]},
 // 매듭 짓기
 tb1:{t:[[95,267,'Short end'],[283,124,'To the ball']]},
 tb2:{t:[[103,267,'Short end'],[295,212,'To the ball'],[246,29,'Over'],[329,29,'Under']]},
 tb2a:{t:[[272,238,'To the ball'],[104,262,'Short end']],a:['M262 214 C284 178 288 120 280 84']},
 tb2c:{t:[[104,262,'Short end'],[262,20,'To the ball'],[148,104,'Lift a little'],[290,120,'Stays on the table']]},
 tb2d:{t:[[104,262,'Short end'],[246,20,'To the ball'],[224,60,'Under'],[228,142,'Under'],[284,82,'Push left']],a:['M276 104L238 104']},
 tb2e:{t:[[104,262,'Short end'],[166,20,'To the ball'],[168,82,'Under'],[218,142,'Under'],[270,82,'Push more']],a:['M276 104L238 104']},
 tb3:{t:[[103,267,'Short end'],[112,25,'To the ball'],[78,78,'Under'],[215,153,'Under']]},
 tb4:{t:[[103,267,'Short end'],[112,25,'To the ball'],[146,154,'Pinch here']],a:['M140 134L146 116']},
 tb4a:{t:[[103,267,'Short end'],[112,25,'To the ball'],[280,186,'Lift it up']]},
 tb5:{t:[[103,267,'Short end'],[112,25,'To the ball'],[283,138,'Bring it over']],a:['M162 70 C176 34 222 30 238 58']},
 tb6:{t:[[103,267,'Short end'],[112,25,'To the ball'],[253,73,'Loop'],[301,135,'Pull sideways']],a:['M303 103L327 103']},
 tb7:{t:[[118,267,'Hold the short end'],[112,25,'To the ball'],[260,73,'Hold the loop tight']]},
 tb8:{t:[[49,183,'Pull the short end'],[225,96,'Loop'],[214,182,'It becomes a knot'],[118,40,'To the ball']],a:['M89 186L54 209']},
 tb9:{t:[[260,135,'Loop'],[238,221,'Knot'],[158,276,'Short end'],[103,49,'To the ball']]},
 tb10:{t:[[63,179,'hook opening down'],[199,79,'Thumb on the flat part']],a:['M202 86L206 113']},
 tb11:{t:[[214,80,'Big loop'],[272,234,'Hold the knot'],[103,30,'To the ball']],d:'M226 228L203 212',a:['M302 98L252 108']},
 tb12:{t:[[260,185,'Loop'],[246,226,'Knot'],[103,49,'To the ball']],a:['M321 97L274 102']},
 tb13:{t:[[212,54,'Pull'],[278,98,'The loop gets smaller'],[158,276,'Short end']],a:['M188 88L152 48']},
 // 두 손으로 실 잡기
 ta1:{t:[[243,120,'Loop'],[228,221,'Knot'],[158,276,'Short end'],[103,49,'To the ball']]},
 ta2:{t:[[170,67,'Index'],[237,218,'Knot'],[89,22,'To the ball']]},
 ta3a:{t:[[180,60,'Yarn in front of the finger']],d:'M136 68L108 88'},
 ta3:{t:[[196,107,'Yarn over the finger'],[237,218,'Knot']]},
 ta4w:{t:[[206,70,'Path of the hook']]},
 ta4a:{t:[[212,95,'In front of the yarn']]},
 ta4x:{t:[[212,95,'Yarn over the hook']]},
 ta4y:{t:[[212,95,'Under the hook to the back']]},
 ta4:{t:[[212,95,'Yarn in the hook']]},
 ta5:{t:[[282,209,'Old loop'],[258,98,'Caught yarn = new loop'],[305,177,'Pull']],d:'M256 204L214 170M264 104L268 126',a:['M270 157L326 150']},
 ta5b:{t:[[277,185,'It\'s out of the loop']]},
 ta6:{t:[[283,208,'1 chain'],[268,164,'New loop']],d:'M255 203L219 184'},
 // 사슬뜨기
 tc2:{t:[[235,159,'First loop'],[219,220,'Knot'],[155,267,'Short end'],[118,46,'To the ball']],d:'M206 214L185 211'},
 tc4:{t:[[229,92,'Old loop']],d:'M214 96L199 122'},
 tc4b:{t:[[262,60,'Into the old loop']]},
 tc5:{t:[[155,53,'to the index finger'],[237,73,'Old loop'],[264,182,'Caught yarn = new loop'],[60,205,'Knot'],[314,156,'Pull']],d:'M129 55L128 76M222 76L214 85M260 168L245 129M74 200L138 197',a:['M277 137L326 130']},
 tc5b:{t:[[276,168,'It\'s out of the loop']]},
 tc6:{t:[[90,170,'1 chain just made'],[253,162,'New loop'],[118,208,'Knot']],d:'M141 165L173 162M131 203L148 203'},
 tc6b:{t:[[252,126,'New loop'],[276,214,'Pinch just below'],[228,66,'Yarn stays on the finger']],d:'M230 130L221 138M226 212L204 202'},
 tc7:{t:[[56,157,'Don\'t count the knot'],[300,30,'don\'t count']],d:'M318 34L326 86',n:[[57,215,1],[84,212,2],[112,209,3],[139,205,4],[167,202,5],[194,199,6],[222,195,7],[249,192,8],[277,188,9],[305,185,10]]},
 tc7a:{p:'tc7'},
 // 짧은뜨기 첫 줄
 td1a:{t:[[36,186,'Knot'],[284,66,'Don\'t count the loop']],d:'M272 72L262 86',p:'td1',n:[[102,254,4],[144,252,3],[186,245,2],[228,240,1],[60,259,5]]},
 // 짧은뜨기 둘째 줄
 te0:{t:[[70,60,'Last loop']]},
 te0a:{t:[[70,60,'Yarn over']]},
 te0b:{t:[[240,34,'out through the loop']]},
 te0x:{t:[[44,140,'Loop that slipped off']],d:'M56 128L70 112'},
 te1c:{t:[[58,172,'1 chain just made'],[73,267,'Knot']],d:'M64 154L91 126M67 255L60 238',p:'te1'},
 te1g:{t:[[160,264,'Hold the right edge']]},
 te1:{t:[[73,267,'Knot'],[214,276,'Like turning a page']],d:'M67 255L60 238',a:['M274 247L153 247']},
 te1m:{t:[[232,120,'The hook stays put'],[256,192,'Only the piece turns']]},
 te2h:{t:[[216,40,'Yarn over the index finger'],[248,264,'Thumb and middle finger']],d:'M170 47L126 72M222 252L176 170'},
 te2s:{t:[[301,107,'1 chain'],[300,276,'Knot'],[204,285,'Work to the left']],d:'M273 104L261 111M294 263L298 236',a:['M176 262L66 278'],p:'te2'},
 te2y:{t:[[62,40,'Yarn in front'],[80,122,'Under the hook to the back']]},
 te2:{t:[[301,107,'1 chain'],[122,113,'Both strands of the first stitch'],[292,276,'Knot']],d:'M273 104L261 111M290 263L298 236M168 114L185 131'},
 te2x:{t:[[74,92,'Point the tip down'],[200,24,'It crosses in an X'],[226,276,'It goes in here']],o:[[224,260,212,152]]},
 te2i:{t:[[86,92,'Goes behind the piece'],[276,246,'Push from the front']],d:'M100 104L148 142',a:['M326 172L282 166']},
 te2a:{t:[[64,90,'Out the back'],[276,276,'In from the front']]},
 te2b:{t:[[70,102,'Yarn over']],d:'M92 104L126 112'},
 te3a:{t:[[250,236,'Pull it out of the stitch'],[302,72,'Old loop']],d:'M294 84L280 108',a:['M248 206L300 198']},
 te3x:{t:[[268,62,'untwisted']]},
 te3b:{t:[[100,112,'Lift it up'],[304,38,'Old loop']],a:['M152 138V94']},
 te3:{t:[[178,42,'New loop'],[303,44,'Old loop']]},
 te4:{t:[[66,86,'Yarn over'],[262,28,'2 loops']],d:'M88 89L124 100'},
 te4b:{t:[[232,24,'Through both loops']]},
 te4c:{t:[[92,116,'2 loops slipped off']],d:'M157 121L213 132'},
 te5:{t:[[311,121,'Stitch just made']],d:'M281 117L268 118'},
 te5n:{t:[[122,105,'Next stitch'],[311,121,'Stitch just made']],d:'M281 117L268 118',a:['M150 119L171 146'],p:'te5'},
 ts1:{t:[[74,92,'Last stitch']],d:'M84 104L104 148'},
 ts2:{t:[[126,82,'Last loop'],[196,250,'2nd row, 10 stitches']],d:'M94 90L80 100M196 238L196 148'},
 // 긴뜨기
 ts2f:{t:[[126,82,'Last loop'],[196,250,'Second row, just made']],d:'M94 90L80 100M196 238L196 148'},
 ts2a:{t:[[70,60,'Yarn over']]},
 ts2b:{t:[[190,50,'out through the loop']]},
 ts2x:{t:[[170,56,'Loop that slipped off']],d:'M144 62L90 110'},
 tf0c:{t:[[30,154,'1 chain']],d:'M48 142L70 128'},
 tf0a:{t:[[70,60,'Yarn over']]},
 tf0b:{t:[[190,50,'out through the loop']]},
 tf0x:{t:[[170,28,'Loop that slipped off']],d:'M144 36L90 98'},
 tf1c:{t:[[28,146,'2 chains']],d:'M46 134L64 120'},
 tf1g:{t:[[88,250,'Hold the right edge']]},
 tf1:{t:[[200,285,'Like turning a page']],a:['M274 257L153 257']},
 tf1m:{t:[[230,112,'The hook stays put'],[62,282,'Only the piece turns']],a:['M262 280Q200 294 126 256']},
 tf2h:{t:[[206,34,'Yarn over the index finger'],[250,266,'Thumb and middle finger']],d:'M160 42L102 70M226 254L186 174'},
 tf2y:{t:[[215,14,'Yarn in front'],[76,122,'Under the hook to the back']]},
 tf1u:{t:[[307,130,'2 chains'],[70,40,'yarn behind the hook']]},
 tf1v:{t:[[66,60,'over the top to the front']]},
 tf1y:{t:[[78,104,'from the front to underneath']]},
 tf2s:{t:[[228,20,'Wrap'],[307,130,'2 chains']],d:'M282 126L262 122',p:'tf2'},
 tf2:{t:[[307,130,'2 chains'],[116,122,'Both strands of the first stitch']],d:'M282 126L262 122M163 126L182 145'},
 tf2p:{t:[[306,76,'Press'],[190,100,'Wrap']],d:'M212 88L219 77'},
 tf2x:{t:[[53,112,'Point the tip down'],[212,24,'It crosses in an X'],[246,272,'It goes in here']],o:[[241,256,214,167]]},
 tf2i:{t:[[86,104,'Goes behind the piece'],[276,250,'Push from the front']],d:'M104 116L166 160',a:['M326 186L286 182']},
 tf2a:{t:[[60,104,'Out the back'],[306,62,'Wrap'],[276,280,'In from the front']],d:'M304 70L290 116'},
 tf2b:{t:[[70,116,'Yarn over'],[306,62,'Wrap']],d:'M92 118L126 125M304 70L290 116'},
 tf3a:{t:[[268,40,'untwisted']]},
 tf3w:{t:[[250,250,'Pull it out of the stitch'],[306,72,'Old loop']],a:['M248 222L300 214']},
 tf3b:{t:[[124,124,'Lift it up'],[228,20,'Wrap']],a:['M176 142V94']},
 tf3:{t:[[174,22,'New loop'],[230,20,'Wrap'],[300,22,'Old loop']]},
 tf4:{t:[[80,117,'Yarn over'],[306,96,'3 loops']],d:'M100 106L149 76'},
 tf4b:{t:[[250,20,'through all 3 loops']]},
 tf4c:{t:[[130,96,'3 loops slipped off']],d:'M178 98L206 88'},
 tf5:{t:[[306,118,'Above'],[312,190,'Below']],d:'M280 78L280 150M280 160L280 214'},
 tf5n:{t:[[134,100,'Next stitch']],a:['M164 110L190 134'],p:'tf5'},
 // 한길긴뜨기
 tg0f:{t:[[136,70,'Last loop'],[180,280,'Half double crochet row, just made']],d:'M100 82L84 94M196 268L196 140'},
 tg0a:{t:[[70,60,'Yarn over']]},
 tg0b:{t:[[190,50,'out through the loop']]},
 tg0x:{t:[[170,56,'Loop that slipped off']],d:'M144 62L90 110'},
 tg0c:{t:[[30,154,'1 chain']],d:'M48 142L70 128'},
 tg0d:{t:[[70,60,'Yarn over']]},
 tg0e:{t:[[190,50,'out through the loop']]},
 tg0y:{t:[[170,28,'Loop that slipped off']],d:'M144 36L90 98'},
 tg1c:{t:[[28,146,'2 chains']],d:'M46 134L64 120'},
 tg1g:{t:[[122,260,'Hold the right edge']]},
 tg1:{t:[[200,285,'Like turning a page']],a:['M274 257L153 257']},
 tg1m:{t:[[230,112,'The hook stays put'],[62,282,'Only the piece turns']],a:['M262 280Q200 294 126 256']},
 tg2h:{t:[[204,28,'Yarn over the index finger'],[222,280,'Thumb and middle finger']],d:'M158 36L98 66M206 268L188 168'},
 tg2y:{t:[[215,14,'Yarn in front'],[76,122,'Under the hook to the back']]},
 tq1u:{t:[[307,130,'2 chains'],[70,40,'yarn behind the hook']]},
 tq1v:{t:[[66,60,'over the top to the front']]},
 tq1y:{t:[[78,104,'from the front to underneath']]},
 tq2s:{t:[[228,20,'Wrap'],[307,130,'2 chains']],d:'M282 126L262 122',p:'tq2'},
 tq2:{t:[[307,130,'2 chains'],[116,122,'Both strands of the first stitch']],d:'M282 126L262 122M163 126L182 145'},
 tg2p:{t:[[306,76,'Press'],[190,100,'Wrap']],d:'M212 88L219 77'},
 tq2x:{t:[[53,112,'Point the tip down'],[212,24,'It crosses in an X'],[246,272,'It goes in here']],o:[[241,256,214,167]]},
 tq2i:{t:[[86,104,'Goes behind the piece'],[276,250,'Push from the front']],d:'M104 116L166 160',a:['M326 186L286 182']},
 tq2a:{t:[[60,104,'Out the back'],[306,62,'Wrap'],[276,280,'In from the front']],d:'M304 70L290 116'},
 tq2b:{t:[[70,116,'Yarn over'],[306,62,'Wrap']],d:'M92 118L126 125M304 70L290 116'},
 tq3a:{t:[[268,40,'untwisted']]},
 tq3w:{t:[[250,250,'Pull it out of the stitch'],[306,72,'Old loop']],a:['M248 222L300 214']},
 tq3b:{t:[[124,124,'Lift it up'],[228,20,'Wrap']],a:['M176 142V94']},
 tq3:{t:[[174,22,'New loop'],[230,20,'Wrap'],[300,22,'Old loop']]},
 tg4:{t:[[80,117,'Yarn over'],[214,18,'Only these 2']],d:'M100 106L149 76'},
 tg4b:{t:[[190,20,'Through 2 loops only'],[306,104,'This loop stays']]},
 tg4x:{t:[[80,64,'2 loops slipped off']],d:'M144 68L198 82'},
 tg4c:{t:[[100,104,'2 loops slipped off'],[304,74,'The last 2']],d:'M166 103L206 92'},
 tg5:{t:[[80,93,'Yarn over'],[303,78,'The last 2']],d:'M100 82L146 53'},
 tg5b:{t:[[88,62,'through the last 2']],d:'M150 56L186 32'},
 tg5c:{t:[[262,24,'2 loops slipped off']],d:'M250 36L234 70'},
 tg6:{t:[[306,132,'Above'],[312,218,'Below']],d:'M280 86L280 174M280 184L280 248'},
 tg6n:{t:[[134,118,'Next stitch']],a:['M166 130L194 154'],p:'tg6'},
 // 마무리
 ti1a:{t:[[196,30,'Cut, leaving a hand\'s length'],[64,15,'To the ball']]},
 ti1b:{t:[[150,30,'snip'],[30,156,'Tail']],d:'M28 146L36 112'},
 ti1:{t:[[60,16,'cut yarn end'],[118,56,'Yarn over']],d:'M95 58L66 76'},
 ti2:{t:[[262,24,'Pull all the way out'],[66,54,'Loop'],[88,24,'Through the loop']],d:'M70 61L80 72M104 32L112 84',a:['M140 44L196 35']},
 ti2b:{t:[[270,68,'The whole end is out'],[44,78,'Loop']],d:'M200 68L188 73M58 80L73 87'},
 ti2c:{t:[[46,72,'The loop tightens'],[226,48,'Pull the yarn end']],d:'M62 81L75 93',a:['M152 78L158 26']},
 ti3:{t:[[46,90,'tied tight'],[182,52,'Tail']],d:'M62 99L78 110M158 52L136 52'},
 ti4:{t:[[228,48,'Yarn needle'],[38,16,'Thread the eye']],d:'M228 38L228 26M56 25L66 33'},
 ti5a:{t:[[58,88,'Tied knot'],[29,226,'Into this gap']],d:'M70 97L82 108M38 216L56 199',a:['M6 179L42 173']},
 ti5:{t:[[146,54,'Through 5 stitches'],[290,60,'Tip comes out']],d:'M288 70L272 163',a:['M84 90L230 66']},
 ti5b:{t:[[262,24,'Pull all the way out'],[120,72,'Yarn is hidden inside']],d:'M136 82L156 180',a:['M250 66L296 40']},
 ti6a:{t:[[176,66,'Skip one stitch'],[284,50,'Yarn came out here']],d:'M186 76L213 168M278 60L245 158'},
 ti6:{t:[[190,52,'Back through 3 stitches'],[28,232,'Needle tip']],d:'M42 224L95 193',a:['M256 70L126 91']},
 ti6b:{t:[[26,230,'Yarn end']],d:'M42 232L114 246'},
 ti7:{t:[[150,70,'Cut close']],d:'M146 80L119 184'},
 ti7b:{t:[[146,66,'End is hidden']],d:'M138 76L117 178'},
 ti9a:{t:[[298,104,'Very first knot'],[262,236,'Short tail']],d:'M286 114L271 130M291 231L314 218'},
 ti9b:{t:[[130,226,'Yarn needle'],[248,206,'Thread the eye']],d:'M130 236L130 246M272 214L286 224'},
 ti9g:{t:[[206,222,'Gap by the knot'],[296,250,'Yarn needle']],d:'M224 210L246 180M300 238L306 194'},
 ti9c:{t:[[180,252,'Through about 5 stitches'],[36,228,'Needle tip']],d:'M44 218L54 202',a:['M236 216L108 235']},
 ti9d:{t:[[158,240,'The end is out']],d:'M108 240L97 239'},
 ti9e:{t:[[196,226,'Cut close']]},
 ti8:{t:[[153,272,'All finished!']]},
 // 빼뜨기
 th1a:{t:[[170,178,'Knot']],d:'M177 167L200 138',p:'th1',n:[[107,166,1],[90,188,2],[105,246,3],[153,274,4],[250,246,5],[261,206,6]]},
 th0a:{t:[[44,190,'Knot'],[100,124,'First chain'],[70,44,'Curl it up']],d:'M45 180L46 170M97 134L88 146',a:['M36 134Q46 82 124 68']},
 th0b:{t:[[62,66,'Knot'],[60,108,'First chain'],[162,127,'To the hook']],d:'M76 67L98 68M82 108L104 107',a:['M132 90L188 98']},
 th0c:{t:[[226,262,'Twisted']],d:'M114 250a26 26 0 1 0 52 0a26 26 0 1 0 -52 0M168 256L192 260'},
 th1:{t:[[63,156,'First chain'],[170,178,'Knot']],d:'M84 150L118 151M177 167L200 138'},
 th1b:{t:[[66,112,'First chain'],[170,62,'Hook tip at the chain']],d:'M90 118 L118 134',a:['M284 58 L250 69']},
 th1c:{t:[[56,130,'Into the first chain']],a:['M262 66 L226 78']},
 th2:{t:[[63,137,'Into the first chain'],[54,225,'Hook tip']],d:'M97 136L128 148M60 212L67 190'},
 th3:{t:[[116,94,'Yarn over']],d:'M108 108L96 134'},
 th3b:{t:[[54,150,'Out of the chain']],a:['M170 92L214 80']},
 th3c:{t:[[62,122,'New loop'],[300,124,'Old loop']],d:'M90 119L121 111M270 120L262 118'},
 th4:{t:[[160,40,'Through the old loop']]},
 th4c:{t:[[146,46,'Loop that slipped off']],d:'M150 58L157 90'},
 th5:{t:[[58,146,'Slip stitch']],d:'M82 142L120 130'},
 // 컵받침
 tj1:{t:[[63,141,'Don\'t count the knot'],[290,64,'Don\'t count the loop'],[170,234,'One V is one chain']],d:'M63 146L26 177M292 74L293 108',n:[[38,204,1],[106,196,5],[189,186,10],[290,173,16]]},
 td1:{t:[[36,186,'Knot'],[186,281,'Insert into chain 2']],a:['M126 164L160 190'],n:[[102,254,4],[144,252,3],[186,245,2,1],[228,240,1],[60,259,5]]},
 td1p:{t:[[108,282,'Pinch here']],a:['M116 262L136 224'],p:'td1'},
 td1x:{t:[[236,66,'Point the tip down'],[298,128,'It crosses in an X']],d:'M294 136L276 176',a:['M236 82L236 150']},
 td1y:{t:[[72,146,'Under the top strand']],d:'M122 154L172 184',a:['M286 285L246 264']},
 td2:{t:[[56,146,'Out at the back']],d:'M94 154L114 166'},
 td3:{t:[[56,146,'Yarn over'],[286,146,'Old loop']],d:'M80 153L114 167M284 156L278 172'},
 td3b:{t:[[176,281,'Pull out of the chain'],[286,146,'Old loop']],d:'M206 272L222 252M284 156L278 172'},
 td3c:{t:[[270,84,'Lift it up'],[224,132,'New loop'],[290,250,'Old loop']],d:'M292 240L294 222',a:['M314 142V92']},
 td4:{t:[[188,72,'New loop'],[266,62,'Old loop']]},
 td5:{t:[[48,112,'Yarn over'],[226,60,'2 loops']],d:'M66 120L86 134'},
 td5a:{t:[[172,64,'Into the new loop'],[262,64,'Old loop']]},
 td5b:{t:[[224,60,'Through both loops'],[306,178,'Pull']],a:['M286 160L326 154']},
 td5c:{t:[[92,154,'2 loops slipped off'],[284,58,'Only the yellow yarn stays']],d:'M154 150L197 145'},
 td6:{t:[[150,49,'Last loop'],[306,172,'Stitch just made']],d:'M190 54L206 70M266 136Q274 136 274 144V200Q274 208 266 208'},
 td6n:{t:[[92,146,'Next chain']],a:['M100 160L124 188']},
 td7:{t:[[84,148,'Next chain'],[205,264,'2 done']],d:'M205 252L205 214',a:['M94 162L116 188']},
 td8:{t:[[104,116,'Next chain'],[104,222,'5 chains to go'],[250,206,'5 done']],d:'M104 210L104 182M250 194L250 152',a:['M124 128L154 150']},
 td9:{t:[[80,252,'Last chain'],[46,98,'Not in the knot']],d:'M82 240L86 198M46 110L50 138'},
 td9a:{t:[[34,98,'Yarn over'],[262,216,'Old loop']],d:'M50 108L68 126M238 212L172 192'},
 td9b:{t:[[72,248,'Pull out of the chain'],[270,236,'Old loop']],d:'M90 236L118 206M246 230L190 220'},
 td9c:{t:[[34,64,'Lift it up'],[196,30,'Old loop']],d:'M176 38L160 56',a:['M64 124V88']},
 td9d:{t:[[112,20,'New loop'],[184,18,'Old loop']],d:'M112 30L111 42M168 28L156 37'},
 td9e:{t:[[96,22,'Yarn over'],[170,16,'2 loops']],d:'M84 32L68 48M152 26L116 41M162 27L155 36'},
 td9f:{t:[[196,16,'Through both loops']]},
 td9g:{t:[[42,118,'2 loops slipped off']],d:'M82 115L91 112'},
 td9h:{t:[[40,122,'Last stitch done'],[170,20,'Last loop']],d:'M78 122L86 124M142 28L118 42'},
 ts1a:{t:[[100,78,'Yarn over'],[216,30,'Old loop']],d:'M88 88L62 118M206 42L186 92'},
 ts1b:{t:[[178,279,'Pull it out of the stitch'],[240,30,'Old loop']],d:'M176 267L166 237M228 42L192 92'},
 ts1c:{t:[[34,78,'Lift it up'],[206,28,'Old loop']],d:'M186 36L172 58',a:['M52 132V98']},
 ts1d:{t:[[120,20,'New loop'],[198,18,'Old loop']],d:'M120 30L120 43M182 28L169 38'},
 ts1e:{t:[[96,22,'Yarn over'],[180,16,'2 loops']],d:'M84 32L66 50M162 26L128 43M173 27L167 37'},
 ts1f:{t:[[210,16,'Through both loops']]},
 ts1g:{t:[[42,136,'2 loops slipped off']],d:'M82 134L103 130'},
 ts1h:{t:[[40,134,'Last stitch done'],[180,20,'Last loop']],d:'M78 132L86 128M152 28L134 45'},
 tf8w:{t:[[92,98,'Wrap']],d:'M108 88L134 66'},
 tf8:{t:[[44,200,'Last stitch']],d:'M62 189L103 170'},
 tf8a:{t:[[34,148,'Yarn over'],[88,78,'Wrap']],d:'M50 138L66 126M106 82L141 101'},
 tf8b:{t:[[46,200,'Pull it out of the stitch'],[88,78,'Wrap']],d:'M84 194L139 179M106 84L133 99'},
 tf8c:{t:[[32,62,'Lift it up'],[126,20,'Wrap'],[190,20,'Old loop']],d:'M131 30L138 41M176 30L166 40',a:['M58 114V80']},
 tf8d:{t:[[62,24,'New loop'],[134,14,'Wrap'],[206,14,'Old loop']],d:'M86 28L102 34M136 20L137 25M184 20L170 28'},
 tf8e:{t:[[28,88,'Yarn over'],[140,13,'3 loops']],d:'M40 78L66 52M124 20L112 29M139 20L137 25M156 20L162 24'},
 tf8f:{t:[[212,13,'through all 3 loops']]},
 tf8g:{t:[[46,122,'3 loops slipped off']],d:'M87 117L104 110'},
 tf8h:{t:[[48,130,'Last stitch done'],[204,16,'Last loop']],d:'M88 126L98 122M162 20L146 29'},
 tg9w:{t:[[84,92,'Wrap']],d:'M102 84L130 62'},
 tg9:{t:[[44,234,'Last stitch']],d:'M62 223L103 202'},
 tg9a:{t:[[34,188,'Yarn over'],[92,104,'Wrap']],d:'M48 178L64 164M112 108L137 126'},
 tg9b:{t:[[46,232,'Pull it out of the stitch'],[90,104,'Wrap']],d:'M84 224L152 210M108 110L134 125'},
 tg9c:{t:[[34,72,'Lift it up'],[122,28,'Wrap'],[186,28,'Old loop']],d:'M128 38L136 50M172 38L160 48',a:['M62 126V90']},
 tg9d:{t:[[62,32,'New loop'],[132,16,'Wrap'],[204,18,'Old loop']],d:'M86 36L102 41M136 26L138 33M182 26L163 36'},
 tg9e:{t:[[28,98,'Yarn over'],[126,14,'Only these 2']],d:'M40 88L66 60M118 24L110 36M132 24L137 33'},
 tg9f:{t:[[110,14,'Through 2 loops only'],[246,72,'This loop stays']],d:'M218 68L196 56'},
 tg9g:{t:[[46,128,'2 loops slipped off']],d:'M86 122L108 112'},
 tg9h:{t:[[226,54,'Last 2 loops']],d:'M188 52L146 52'},
 tg9i:{t:[[28,98,'Yarn over'],[222,54,'The last 2']],d:'M40 88L66 50M198 52L146 52'},
 tg9j:{t:[[240,58,'through the last 2']],d:'M188 56L160 48'},
 tg9k:{t:[[46,116,'2 loops slipped off']],d:'M86 110L122 88'},
 tg9l:{t:[[52,152,'Last stitch done'],[200,24,'Last loop']],d:'M92 147L104 141M160 32L144 42'},
 td10:{t:[[130,70,'Last loop'],[200,216,'1st row, 10 stitches']],d:'M98 82L84 96M200 204L200 146'},
 tf6:{t:[[118,98,'Next stitch'],[310,122,'2 done']],d:'M290 114L270 104',a:['M138 110L162 138']},
 tf7:{t:[[130,108,'Next stitch'],[58,136,'5 places to go'],[250,272,'5 done']],d:'M66 148L78 166M250 260L250 150',a:['M142 122L158 148']},
 tf9:{t:[[136,70,'Last loop'],[180,280,'Half double crochet, 10 stitches']],d:'M100 82L84 94M196 268L196 140',p:'tg0f'},
 tg7:{t:[[126,127,'Next stitch'],[310,135,'2 done']],d:'M290 127L272 115',a:['M146 139L170 163']},
 tg8:{t:[[124,102,'Next stitch'],[56,120,'5 places to go'],[312,118,'5 done']],d:'M66 132L78 152M294 110L280 102',a:['M136 116L150 140']},
 tg10:{t:[[132,38,'Last loop'],[180,279,'Double crochet, 10 stitches']],d:'M100 50L84 66M180 268L180 112'},
 tj2:{t:[[160,14,'15 in a row'],[34,164,'16 rows']],d:'M98 38L276 19M66 54L66 268'},
 tj2a:{t:[[298,285,'15 in a row'],[32,172,'16 rows']],d:'M98 284L268 264M62 70L62 262'},
 tj1a:{t:[[196,26,'Cut, leaving a hand\'s length'],[56,13,'To the ball']]},
 tj1b:{t:[[140,26,'snip'],[30,150,'Tail']],d:'M28 140L36 100'},
 tj1c:{t:[[70,20,'cut yarn end'],[112,50,'Yarn over']],d:'M90 53L62 78'},
 tj1d:{t:[[262,24,'Pull all the way out'],[66,54,'Loop'],[88,24,'Through the loop']],d:'M70 61L80 72M104 32L112 84',a:['M140 44L196 35']},
 tj1e:{t:[[270,68,'The whole end is out'],[30,74,'Loop']],d:'M200 68L188 73M46 78L66 87'},
 tj1f:{t:[[36,72,'The loop tightens'],[226,44,'Pull the yarn end']],d:'M56 81L74 92',a:['M152 74L158 24']},
 tj1g:{t:[[40,86,'tied tight'],[182,48,'Tail']],d:'M58 95L80 108M158 48L138 48'},
 tj1h:{t:[[226,46,'Yarn needle'],[42,14,'Thread the eye']],d:'M224 36L222 24M58 24L66 32'},
 tj1i:{t:[[92,88,'Tied knot'],[34,206,'Into this gap']],d:'M90 98L87 106M50 196L59 148',a:['M6 170L36 164.5']},
 tj1j:{t:[[140,62,'Through 5 stitches'],[288,72,'Tip comes out']],d:'M286 82L274 122',a:['M90 90L226 69']},
 tj1k:{t:[[262,20,'Pull all the way out'],[132,74,'Yarn is hidden inside']],d:'M140 84L156 128',a:['M246 60L292 36']},
 tj1l:{t:[[170,66,'Skip one stitch'],[284,50,'Yarn came out here']],d:'M182 76L216 124M278 60L246 118'},
 tj1m:{t:[[186,52,'Back through 3 stitches'],[30,196,'Needle tip']],d:'M56 186L101 146',a:['M252 66L122 86']},
 tj1n:{t:[[28,240,'Yarn end']],d:'M44 238L117 221'},
 tj1o:{t:[[150,70,'Cut close']],d:'M146 80L120 136'},
 tj1p:{t:[[150,70,'End is hidden']],d:'M144 80L117 134'},
 tj1q:{t:[[296,100,'Very first knot'],[262,240,'Short tail']],d:'M284 110L272 126M290 234L314 222'},
 tj1r:{t:[[130,226,'Yarn needle'],[236,204,'Thread the eye']],d:'M130 236L130 246M262 212L284 226'},
 tj1r2:{t:[[196,218,'Gap by the knot'],[292,250,'Yarn needle']],d:'M214 206L244 180M298 238L304 194'},
 tj1s:{t:[[180,248,'Through about 5 stitches'],[36,226,'Needle tip']],d:'M44 216L58 196',a:['M236 212L108 231']},
 tj1t:{t:[[158,240,'The end is out']],d:'M108 240L96 240'},
 tj1u:{t:[[202,222,'Cut close']]},
 // 대바늘 매듭 고리
 tk1:{t:[[118,262,'Short end'],[262,150,'To the ball'],[66,166,'about 15 cm']],d:'M40 240 L36 232 C80 216 112 194 140 160 L147 166'},
 tk2:{t:[[118,262,'Short end'],[290,140,'To the ball']],a:['M262 88 C258 32 196 12 141 14 C84 18 56 62 62 110 C74 160 128 178 168 214 C190 236 220 246 258 246']},
 tk2b:{t:[[96,262,'Short end'],[70,40,'To the ball']],a:['M34 142 C60 186 120 190 158 226 C182 246 214 250 250 248']},
 tk3:{t:[[112,262,'Short end'],[262,200,'To the ball'],[72,178,'Ball side on top']],d:'M112 180 L134 182'},
 tk3b:{t:[[112,262,'Short end'],[290,120,'To the ball']],b:['M232 96L213 96'],a:['M178 96L138 96']},
 tk3c:{t:[[214,22,'To the ball'],[262,112,'Goes behind'],[112,254,'Short end']],d:'M220 116L202 122',a:['M160 24C130 14 92 18 64 38']},
 tk4:{t:[[52,28,'To the ball'],[222,142,'Behind'],[66,92,'Behind']],d:'M200 144 L190 146 M84 86 L97 80'},
 tk5:{t:[[112,262,'Short end'],[262,88,'Needle']],a:['M306 130 L252 130']},
 tk6:{t:[[112,262,'Short end'],[214,46,'Under the yarn']],d:'M188 54 L148 94',a:['M306 130 L252 130']},
 tk7:{t:[[112,262,'Short end'],[52,28,'To the ball'],[226,46,'The yarn is caught']],d:'M196 56 L148 94'},
 tk7b:{t:[[112,262,'Short end'],[44,176,'To the ball']],a:['M34 56 C24 78 20 98 22 120']},
 tk8a:{t:[[136,258,'Pull the short end'],[44,136,'To the ball']],a:['M84 212 L48 244']},
 tk8:{t:[[136,258,'Pull the short end'],[228,176,'It gets smaller']],a:['M84 212 L48 244']},
 tk9:{t:[[208,172,'Knot'],[216,130,'The loop is still big'],[112,258,'Short end']]},
 tk9b:{t:[[70,136,'Pull the ball side'],[226,152,'The loop gets smaller']],a:['M76 196 L34 208']},
 tk10:{t:[[36,132,'To the ball'],[206,148,'Knot'],[158,74,'first stitch']]},
 // 코 잡기
 tl1:{t:[[196,72,'first stitch'],[52,150,'To the ball'],[204,258,'Short end']]},
 tl2:{t:[[128,40,'To the ball'],[96,212,'Swing it in a circle']],b:['M96 74 C112 90 104 116 71 138'],a:['M51 152 L20 171']},
 tl3:{t:[[62,50,'Circle'],[92,196,'Ball side underneath']],d:'M78 186 L48 157'},
 tl4:{t:[[84,50,'Hold it to the tip']],a:['M92 104 L112 104']},
 tl5:{t:[[118,40,'Into the circle']],a:['M30 58 L68 58']},
 tl6:{t:[[152,62,'Still big'],[56,146,'To the ball']]},
 tl7:{t:[[60,146,'Pull gently']],a:['M88 188 L40 200']},
 tl8:{t:[[178,72,'2'],[198,72,'1'],[132,50,'New stitch done']],d:'M160 58 L171 64'},
 tl8b:{t:[[62,50,'Another circle'],[178,72,'2'],[198,72,'1']],a:['M98 72 C108 66 116 72 122 90']},
 tl8c:{t:[[62,146,'Pull'],[179,72,'2'],[198,72,'1']],a:['M88 190 L40 200']},
 tl9:{t:[[161,72,'3'],[179,72,'2'],[197,72,'1']]},
 tl9b:{t:[[145,72,'6'],[232,72,'1']]},
 tl10:{t:[[145,72,'10'],[302,72,'1'],[224,56,'10 stitches']]},
 // 겉뜨기
 tm1:{t:[[62,78,'last stitch made'],[48,196,'To the ball'],[262,216,'Short end']],a:['M110 50 C150 26 210 26 246 48']},
 tm2:{t:[[172,64,'Turn it like a page']],a:['M116 44 C150 22 200 22 232 42']},
 tm2b:{t:[[172,64,'keep turning']],a:['M116 44 C150 22 200 22 232 42']},
 tm3:{t:[[278,78,'first stitch'],[292,204,'To the ball'],[70,216,'Short end']]},
 tm4:{t:[[148,104,'first stitch'],[208,84,'Empty needle'],[86,222,'Short end'],[212,262,'Yarn ball']],d:'M204 94L188 142'},
 tm5:{t:[[211,70,'first stitch'],[288,150,'To the ball'],[186,196,'Tip in front']],a:['M212 236 L196 212']},
 tm6:{t:[[244,62,'into the stitch, front to back'],[288,150,'To the ball']],a:['M224 246 L206 200']},
 tm7:{t:[[258,64,'Out at the back'],[288,150,'To the ball']],d:'M218 60 L196 58',a:['M224 246 L206 200']},
 tm8h:{t:[[220,54,'Pinch the crossing'],[288,90,'Take the yarn']],d:'M204 64L177 98'},
 tm7b:{t:[[290,60,'To the ball'],[284,190,'lift the yarn']],a:['M262 166 C290 146 296 116 284 84']},
 tm8:{t:[[92,40,'behind the needle']],a:['M250 42 C234 22 212 14 184 20']},
 tm8a:{t:[[222,40,'around to the left']],a:['M100 52 C82 50 66 56 54 72']},
 tm8b:{t:[[118,52,'over to the front']],a:['M184 18 C198 6 214 6 228 18']},
 tm9:{t:[[108,52,'wrapped once'],[304,202,'To the ball']],a:['M258 62 C276 78 288 96 292 118']},
 tm9h:{t:[[208,60,'Wrapped yarn'],[278,106,'Hold needle and yarn']],d:'M188 66L174 80M250 115L221 130'},
 tm10a:{t:[[258,64,'slide the needle down gently'],[292,118,'keep the yarn snug']],a:['M206 210 L224 256']},
 tm10:{t:[[252,64,'the yarn comes into the stitch']],a:['M206 210 L224 256']},
 tm11:{t:[[138,206,'new loop to the front'],[211,70,'old stitch']],d:'M168 194 L202 148'},
 tm11b:{t:[[108,206,'Tip up']],a:['M176 232 L160 194']},
 tm12a:{t:[[108,206,'Tip up']],a:['M176 232 L160 194']},
 tm12:{t:[[112,52,'New loop'],[258,72,'old stitch']],d:'M136 58 L190 102 M240 76 L222 86'},
 tm13a:{t:[[266,70,'push the old stitch']],a:['M236 88 L272 88']},
 tm13:{t:[[270,72,'about to slip off']],a:['M264 90 L300 90']},
 tm13b:{t:[[120,58,'the old stitch is off'],[274,70,'New loop']],d:'M168 64 L204 110 M254 76 L236 88'},
 tm14:{t:[[226,70,'New stitch'],[178,196,'held by the old stitch']],d:'M184 184 L193 150'},
 tm15a:{t:[[150,68,'into the 2nd stitch'],[96,214,'1st new stitch stays']],d:'M154 206L170 188',a:['M254 252L236 208']},
 tm15b:{t:[[92,50,'Out at the back']]},
 tm15c:{t:[[78,54,'Wrap once']],a:['M254 92L294 126']},
 tm15d:{t:[[292,234,'Slide down']],a:['M222 204L238 246']},
 tm15e:{t:[[92,208,'New loop']],d:'M112 198L162 146'},
 tm15f:{t:[[250,72,'New loop'],[172,238,'Lift it up']],d:'M228 78L210 90',a:['M232 246L212 212']},
 tm15g:{t:[[128,62,'old stitch'],[222,234,'Push']],d:'M142 72L160 88',a:['M202 216L242 216']},
 tm15h:{t:[[108,212,'the old stitch is off']],d:'M136 202L156 174'},
 tm15:{t:[[202,66,'2 new stitches'],[64,66,'Still to knit']]},
 tm16:{t:[[172,82,'10 new stitches']]},
 tm17a:{t:[[172,68,'Turn it like a page']],a:['M116 48 C150 26 200 26 232 46']},
 tm17b:{t:[[172,68,'keep turning']],a:['M116 48 C150 26 200 26 232 46']},
 tm17:{t:[[306,82,'first stitch'],[172,68,'Turned']]},
 tm17c:{t:[[74,232,'The yarn is in front'],[296,248,'To the back']]},
 tm17d:{t:[[120,232,'Out to the side, then back']]},
 tm17e:{t:[[204,68,'first stitch'],[294,152,'Yarn behind']]},
 tm17x:{t:[[52,28,'A mistake'],[217,64,'Looks like 2 stitches']]},
 tm17n:{t:[[146,106,'first stitch'],[208,72,'Empty needle'],[212,262,'Yarn ball']],d:'M204 82L188 142'},
 tm18:{t:[[36,127,'5 ridges'],[304,146,'To the ball'],[120,236,'Starting tail']],d:'M74 66L69 66L69 188L74 188'},
 tn0a:{t:[[242,62,'first stitch'],[190,264,'The yarn is in front']]},
 tn0b:{t:[[242,62,'first stitch'],[302,214,'Yarn behind']]},
 // 코막음
 tn1:{t:[[270,62,'1 knitted first'],[201,62,'2'],[84,62,'Still to knit']]},
 tn2:{t:[[245,62,'1'],[201,62,'2'],[110,42,'left needle tip']],a:['M90 58 L132 61']},
 tn3:{t:[[286,62,'into loop 1'],[201,62,'2']],a:['M286 119 L316 121']},
 tn4:{t:[[246,62,'1'],[201,62,'2'],[304,136,'it\'s in']]},
 tn5:{t:[[292,40,'lift 1 up']],a:['M300 88 L300 58']},
 tn6p:{t:[[288,26,'Press stitch 2'],[304,60,'Stitch 1']],d:'M258 28L240 32'},
 tn6a:{t:[[256,28,'over 2']],a:['M264 60 C254 48 242 43 226 43']},
 tn6:{t:[[284,58,'Over the tip']],a:['M222 58 C204 40 182 36 162 40']},
 tn7a:{t:[[206,40,'take out only the left needle']],a:['M168 58 L132 58']},
 tn7:{t:[[202,64,'only 1 loop now'],[302,130,'Stitch 1']],d:'M274 126L258 126'},
 tn8:{t:[[202,64,'1'],[158,64,'2'],[104,46,'newly knitted']],d:'M134 50 L148 58'},
 tn8a:{t:[[212,28,'again, 1 over 2']],a:['M220 60 C210 48 198 43 182 43']},
 tn8b:{t:[[158,64,'only 1 again']]},
 tn9:{t:[[128,62,'last loop'],[44,150,'To the ball']]},
 tn10:{t:[[38,146,'15 cm tail'],[128,62,'last loop']]},
 tn10b:{t:[[38,146,'15 cm tail'],[90,276,'snip']]},
 tn11a:{t:[[66,60,'make the loop bigger']],a:['M160 92 L160 54']},
 tn11:{t:[[240,52,'take out the needle'],[72,72,'Loop']],a:['M214 96 L252 96']},
 tn12a:{t:[[66,42,'cut yarn end']],a:['M60 58 L94 58']},
 tn12:{t:[[222,66,'into the loop']],a:['M178 86 L212 86']},
 tn12b:{t:[[240,44,'Pull all the way out']],a:['M250 78 L284 68']},
 tn13:{t:[[170,42,'pull tight']],a:['M186 66 L220 53']},
 tn14:{t:[[72,86,'tied tight']],a:['M184 62 L214 44']},
 tn15:{t:[[172,70,'Done'],[72,54,'Yarn end'],[262,212,'Starting tail']]},
 tn16:{t:[[160,14,'Needle eye'],[236,62,'Leave a little out']]},
 tn17:{t:[[178,214,'Into the gap']],d:'M148 204L85 152',a:['M66 232L88 194']},
 tn18:{t:[[140,204,'Inside 5 stitches'],[268,204,'Tip comes out']],d:'M84 186L84 190L200 190L200 186M256 194L226 146'},
 tn19:{t:[[186,34,'Pull all the way out'],[140,204,'Yarn is hidden inside']],d:'M140 192L140 154',a:['M284 66L318 40']},
 tn20:{t:[[240,204,'Cut close']],d:'M226 194L212 152'},
 tn20b:{t:[[236,204,'End you just cut']],d:'M230 194L219 148'},
 tn22a:{t:[[190,204,'Next gap'],[232,254,'Starting tail']],d:'M210 194L257 153',a:['M324 214L303 176']},
 tn22b:{t:[[82,204,'Tip comes out'],[202,204,'Inside 5 stitches']],d:'M140 186L140 190L262 190L262 186M92 194L117 145'},
 tn22c:{t:[[150,34,'Pull all the way out'],[206,204,'Yarn is hidden inside']],d:'M206 192L206 156',a:['M50 60L18 36']},
 tn22d:{t:[[100,204,'Cut close']],d:'M116 194L132 152'},
 tn21:{t:[[170,204,'All set']]}
};
// 그림 위의 동그라미 번호
const NB=(x,y,n,on)=>`<circle cx="${x}" cy="${y}" r="11" fill="${on?'#F4C98A':'#fff'}" stroke="#5A3E1E" stroke-width="1.5"/>`+flT(x,y+5,n).replace('class=','style="stroke:none" class=');
// 그림과 움직임의 내용 번호. 앱을 만들 때 tools/build.py가 채운다
const HV={q1:'bd0f4',q2:'c5fb1',q3:'c7621',q4:'b9dc2',q5:'ac3cf',q6:'bddb0',ta1:'f9d9b',ta2:'3b40e',ta3:'cf474',ta3a:'4a5f1',ta4:'899c8',ta4a:'28729',ta4w:'597a6',ta4x:'705ff',ta4y:'a2e03',ta5:'6f224',ta5b:'18050',ta6:'e5b37',tb1:'6458f',tb10:'ec676',tb11:'71b08',tb12:'ff036',tb13:'3c2bc',tb2:'0eb8b',tb2a:'f16c5',tb2c:'e73c8',tb2d:'98067',tb2e:'ad299',tb3:'c110f',tb4:'989b5',tb4a:'a800f',tb5:'90b7d',tb6:'c3c52',tb7:'c3c52',tb8:'9e8cf',tb9:'5cee5',tc2:'62c40',tc4:'a03ae',tc4b:'805a6',tc5:'783f1',tc5b:'69c36',tc6:'b1fe1',tc6b:'6da86',tc7:'3568c',td1:'772c7',td10:'38eed',td1x:'4e501',td1y:'5dbb7',td2:'59b72',td3:'9672b',td3b:'2aaea',td3c:'7772c',td4:'6093b',td5:'818d7',td5a:'4d0c2',td5b:'97144',td5c:'7ee10',td6:'2636e',td6n:'2636e',td7:'01ca9',td8:'cb993',td9:'6e351',td9a:'e8565',td9b:'29347',td9c:'1c5b3',td9d:'cf361',td9e:'579fc',td9f:'88603',td9g:'081ac',td9h:'75f08',te0:'fd1f7',te0a:'105c1',te0b:'6c76e',te0x:'81699',te1:'a3aa6',te1g:'5049d',te1m:'03ba8',te2:'f7958',te2a:'be5bc',te2b:'4056a',te2h:'d1558',te2i:'7296f',te2x:'81ce7',te2y:'d98c4',te3:'6aaf8',te3a:'b2c29',te3b:'802bf',te3x:'34e1b',te4:'217ee',te4b:'3bdfc',te4c:'a00b2',te5:'b620e',tf0a:'c6980',tf0b:'2974e',tf0c:'51014',tf0x:'64e2c',tf1:'c868b',tf1c:'cccbe',tf1g:'a2aa0',tf1m:'8f462',tf1u:'272ca',tf1v:'15ef0',tf1y:'8160c',tf2:'3ea1e',tf2a:'20d0f',tf2b:'ca25c',tf2h:'0a69c',tf2i:'86032',tf2p:'94328',tf2x:'aaae5',tf2y:'621d9',tf3:'c8b2c',tf3a:'fb51b',tf3b:'b09ab',tf3w:'a6a3d',tf4:'6142b',tf4b:'b1977',tf4c:'e5fda',tf5:'76693',tf6:'0387a',tf7:'5dfb3',tf8:'c786c',tf8a:'b2e14',tf8b:'e6b22',tf8c:'8ac17',tf8d:'1c7ea',tf8e:'3a675',tf8f:'af81c',tf8g:'c8efb',tf8h:'ed47d',tf8w:'ef4dc',tg0a:'40589',tg0b:'8af0a',tg0c:'0559f',tg0d:'24510',tg0e:'31c70',tg0f:'cb6f3',tg0x:'d5ba0',tg0y:'edb0d',tg1:'ed7f7',tg10:'3b8d8',tg1c:'2e513',tg1g:'8bb5d',tg1m:'8c252',tg2h:'40c51',tg2p:'2d434',tg2y:'a2879',tg4:'60c8b',tg4b:'7b1bb',tg4c:'d1528',tg4x:'5d7b8',tg5:'eb313',tg5b:'b14b2',tg5c:'3f7fb',tg6:'8c308',tg7:'a0af8',tg8:'176a3',tg9:'c8c7a',tg9a:'77b34',tg9b:'f963f',tg9c:'d43e9',tg9d:'24ceb',tg9e:'fbedf',tg9f:'54cf4',tg9g:'9cf73',tg9h:'3a827',tg9i:'2076b',tg9j:'a6209',tg9k:'4334f',tg9l:'d7780',tg9w:'6d74b',th0a:'e625f',th0b:'f15b1',th0c:'8af55',th1:'b5358',th1b:'c4067',th1c:'94e63',th2:'cbdd2',th3:'f175a',th3b:'76e9b',th3c:'d4048',th4:'b7feb',th4c:'e65fe',th5:'ed386',ti1:'8c322',ti1a:'d0eea',ti1b:'d517b',ti2:'e3484',ti2b:'21f9d',ti2c:'930f8',ti3:'45919',ti4:'b462b',ti5:'e47be',ti5a:'104a8',ti5b:'a9286',ti6:'3a1f3',ti6a:'0b55e',ti6b:'52b5e',ti7:'da513',ti7b:'4dd7d',ti8:'dcab7',ti9a:'3461a',ti9b:'68975',ti9c:'0387f',ti9d:'827c0',ti9e:'bef39',ti9g:'10ba0',tj1:'635d1',tj1a:'a5ff7',tj1b:'d2a99',tj1c:'3aaa8',tj1d:'32c63',tj1e:'cd58a',tj1f:'66424',tj1g:'ef059',tj1h:'6b438',tj1i:'e4d31',tj1j:'ad13c',tj1k:'f5473',tj1l:'85eb1',tj1m:'c6db3',tj1n:'4a3c8',tj1o:'3ea1f',tj1p:'22c79',tj1q:'95171',tj1r:'8eeb2',tj1r2:'909da',tj1s:'84380',tj1t:'7cfbe',tj1u:'d370f',tj2:'3915a',tj2a:'f0f8f',tk1:'f0bec',tk10:'9c3d4',tk2:'f0bec',tk2b:'d85eb',tk3:'e9aa6',tk3b:'2a195',tk3c:'1daa4',tk4:'4286b',tk5:'a9d5b',tk6:'d2c99',tk7:'84d47',tk7b:'db8b2',tk8:'be8af',tk8a:'b6a87',tk9:'8c56f',tk9b:'c8f80',tl1:'7513f',tl10:'f25c4',tl2:'f2c5c',tl3:'f4ffa',tl4:'4f5a9',tl5:'4cb02',tl6:'21c30',tl7:'d905a',tl8:'43d5f',tl8b:'3f444',tl8c:'da736',tl9:'7e2b9',tl9b:'830fb',tm1:'60ca3',tm10:'ee3b0',tm10a:'623f8',tm11:'070b4',tm11b:'1a669',tm12:'13e84',tm12a:'2e66d',tm13:'9d718',tm13a:'06ff4',tm13b:'ad3f0',tm14:'31332',tm15:'77cdd',tm15a:'4e689',tm15b:'c0080',tm15c:'9d17a',tm15d:'3c516',tm15e:'6f1b4',tm15f:'eb880',tm15g:'cb984',tm15h:'1ded5',tm16:'2b35e',tm17:'7f73a',tm17a:'aabde',tm17b:'57121',tm17c:'3877e',tm17d:'f5c98',tm17e:'b9036',tm17n:'c5b54',tm17x:'e40c2',tm18:'d9251',tm2:'7b7ae',tm2b:'ef9a2',tm3:'4d978',tm4:'deed9',tm5:'1e971',tm6:'1eee0',tm7:'e646f',tm7b:'763e2',tm8:'dd9d6',tm8a:'caa04',tm8b:'4d238',tm8h:'0b8b4',tm9:'9ade2',tm9h:'727dc',tn0a:'3a35b',tn0b:'20adf',tn1:'13664',tn10:'542dd',tn10b:'9ccc9',tn11:'1bb13',tn11a:'f4198',tn12:'1ec6c',tn12a:'2503b',tn12b:'76ff7',tn13:'8674e',tn14:'10b0b',tn15:'7cfe8',tn16:'6bc28',tn17:'59820',tn18:'93eb8',tn19:'05914',tn2:'bf80a',tn20:'46dc3',tn20b:'6d25e',tn21:'71f02',tn22a:'a85e7',tn22b:'cab89',tn22c:'30fbc',tn22d:'92511',tn3:'82117',tn4:'99cb5',tn5:'e9117',tn6:'0e978',tn6a:'35137',tn6p:'7f046',tn7:'0b282',tn7a:'89368',tn8:'b4081',tn8a:'151c3',tn8b:'ebf31',tn9:'12e77',tq1u:'06902',tq1v:'3fb11',tq1y:'89ada',tq2:'5e922',tq2a:'4e6be',tq2b:'f074c',tq2i:'d88dd',tq2x:'e8072',tq3:'cc62a',tq3a:'73df4',tq3b:'ca953',tq3w:'cbb8a',ts1:'a4e65',ts1a:'46808',ts1b:'4002a',ts1c:'d654c',ts1d:'979a8',ts1e:'c88d2',ts1f:'7b00c',ts1g:'69672',ts1h:'8caa7',ts2:'8119e',ts2a:'40ca9',ts2b:'e99d6',ts2f:'8119e',ts2x:'6c4a1'},
HVM={ta3:'17107',ta4:'17b53',ta5:'fe6d2',td2:'815fa',tb5:'bef29',td5b:'7f767',td3:'07ed3',th4:'f51ba',tf4:'c6aef',tg4:'96fcf',tg5:'12da4',ti2:'41948',tj1d:'25db1',tc4:'87cca',te1:'94639',tb2:'6b87b',te2a:'8df9e',te3:'d0010',te4:'36dbd',tf2a:'530dd',tf2s:'f05bb',tf3:'88e06',tq2s:'e57de',tq2a:'d35a1',tq3:'13ff7',tk7:'1d26e',tl6:'e3530',tm9:'0aa85',tm12:'47015',tm14:'0012f',tn7:'e4df4'};
const MVF={
 "ta3":[1000,700,800,800,1700],
 "ta4":[1000,700,900,1100,1000,800,1800],
 "ta5":[900,600,600,600,600,600,1500],
 "td2":[900,700,700,1300,800,700,1700],
 "tb5":[900,700,700,800,700,700,1600],
 "td5b":[1000,800,900,1000,800,800,1700],
 "td3":[800,1000,700,900,1000,700,1700],
 "th4":[1000,800,1000,700,700,1600],
 "tf4":[900,700,800,1000,700,700,1600],
 "tg4":[900,700,800,1000,700,800,1600],
 "tg5":[900,800,1000,700,700,1600],
 "ti2":[900,800,800,700,700,1600],
 "tj1d":[900,800,800,700,700,1600],
 "tc4":[900,600,600,700,600,600,1500],
 "te1":[1100,600,600,600,600,600,1700],
 "tb2":[900,700,700,700,700,1100,1700],
 "te2a":[1000,600,600,700,1300,700,700,700,1700],
 "te3":[900,700,700,800,1100,700,700,700,1700],
 "te4":[900,700,700,900,700,700,1700],
 "tf2a":[900,600,600,700,1300,700,700,700,1700],
 "tf2s":[1000,800,900,800,800,1700],
 "tf3":[900,600,600,700,700,700,700,700,700,1700],
 "tq2s":[1000,800,900,800,800,1700],
 "tq2a":[900,600,600,700,1300,700,700,700,1700],
 "tq3":[900,600,600,700,700,700,700,700,700,1700],
 "tk7":[1000,800,800,1300,900,1700],
 "tl6":[1000,700,700,700,700,1700],
 "tm9":[1000,700,700,700,700,1700],
 "tm12":[1000,700,700,700,700,700,1700],
 "tm14":[1000,700,700,700,1700],
 "tn7":[1000,700,700,700,700,1700]
},
MVC={
 "tl6":[[1,"Hold it to the tip"],[3,"Slip it onto the tip"],[5,"Gently pull the long yarn"],[6,"New stitch done"]],
 "tb2":[[1,"Hold the ball side"],[2,"Swing it in a circle"],[5,"Cross over the short end"],[7,"Crossed in an X"]],
 "te2a":[[1,"Point the hook tip down"],[4,"The loop crosses in an X"],[6,"Go under both strands"],[9,"The tip came out the back"]],
 "te3":[[1,"Yarn held in the hook"],[3,"Pull it out of the stitch"],[5,"The twisted loop untwists"],[7,"Pull it up"],[9,"Now there are 2 loops"]],
 "te4":[[1,"Hook the yarn"],[3,"Through both loops at once"],[5,"It's off the hook"],[7,"Only 1 loop on the hook"]],
 "tf2a":[[1,"Point the hook tip down"],[5,"The loop crosses in an X"],[6,"Go under both strands"],[9,"The tip came out the back"]],
 "tf2s":[[1,"The yarn is behind the hook"],[2,"Up from behind the hook"],[3,"over the top to the front"],[5,"from the front to underneath"],[6,"Wrapped once"]],
 "tf3":[[1,"Yarn held in the hook"],[3,"Pull it out of the stitch"],[6,"Pull it up"],[9,"Now there are 3 loops"]],
 "ta3":[[1,"Put your finger under the yarn"],[3,"Lift the yarn with your finger"],[5,"The yarn rests on your finger"]],
 "ta4":[[1,"Hook tip in front of the yarn"],[4,"The yarn comes over the hook"],[5,"Under the hook to the back"],[6,"The hook has caught the yarn"]],
 "ta5":[[1,"Pull with the yarn in the hook"],[3,"It goes through the loop"],[5,"A new loop is out"],[7,"1 chain done!"]],
 "tb5":[[1,"Pick up the yarn inside the circle"],[2,"Lift it up"],[4,"pull it sideways"],[5,"The knot tightens"],[7,"You have a loop"]],
 "tc4":[[1,"Pull with the yarn in the hook"],[3,"It goes through the loop"],[5,"A new loop is out"],[7,"One more chain"]],
 "td2":[[1,"Point the hook tip down"],[4,"The loop crosses in an X"],[5,"Under the top strand"],[7,"The tip came out the back"]],
 "td3":[[1,"The hook tip is behind the chain"],[2,"Catch the yarn"],[3,"Pull out of the chain"],[5,"Pull it up"],[7,"Now there are 2 loops"]],
 "td5b":[[1,"Yarn held in the hook"],[3,"Through both loops"],[5,"It's off the hook"],[7,"Only 1 loop on the hook"]],
 "te1":[[1,"Hold the right edge"],[2,"Turn it like a page"],[7,"Purple knot is now on the right"]],
 "tf4":[[1,"Hook the yarn"],[3,"through 3 loops at once"],[5,"It's off the hook"],[7,"Only 1 loop on the hook"]],
 "tg4":[[1,"Hook the yarn"],[3,"Through the front 2 loops only"],[6,"2 loops still on the hook"],[7,"Yarn over again"]],
 "tg5":[[1,"One more yarn over"],[2,"through the last 2"],[4,"It's off the hook"],[6,"Only 1 loop on the hook"]],
 "th4":[[1,"Yarn over behind the chain"],[2,"Pull out of the chain"],[3,"Through the loop as well"],[6,"Only 1 loop on the hook"]],
 "ti2":[[1,"Pull with the yarn in the hook"],[2,"Don't stop, all the way"],[4,"Pull the yarn end and"],[6,"it's tied tight"]],
 "tj1d":[[1,"Pull with the yarn in the hook"],[2,"Don't stop, all the way"],[4,"Pull the yarn end and"],[6,"it's tied tight"]],
 "tq2s":[[1,"The yarn is behind the hook"],[2,"Up from behind the hook"],[3,"over the top to the front"],[5,"from the front to underneath"],[6,"Wrapped once"]],
 "tq2a":[[1,"Point the hook tip down"],[5,"The loop crosses in an X"],[6,"Go under both strands"],[9,"The tip came out the back"]],
 "tq3":[[1,"Yarn held in the hook"],[3,"Pull it out of the stitch"],[6,"Pull it up"],[9,"Now there are 3 loops"]],
 "tk7":[[1,"Needle in front of the circle"],[2,"Catch only the slanted strand"],[4,"Bring the long side down"],[5,"Pull the short end down"]],
 "tm9":[[1,"Take the ball yarn"],[2,"Lift it up"],[3,"Take it behind the needle"],[5,"Bring it over to the front"],[6,"Down between the two needles"]],
 "tm12":[[1,"Hold the yarn snug"],[2,"Bring the needle down"],[4,"The yarn came out to the front"],[5,"Turn the hook tip up"],[7,"The new loop is on the needle"]],
 "tm14":[[1,"Push it to the right"],[3,"It is at the needle tip"],[4,"The old stitch slipped off"],[5,"Only the new stitch stays"]],
 "tn7":[[1,"Needle in stitch 1"],[2,"Lift it up"],[3,"Pass it over stitch 2"],[5,"Take out only the left needle"],[6,"One stitch is bound off"]]
},
MVA={},
mvB=id=>{
 if(!MVF[id])return"";
 const w=fmW("Watch it move",15),x=170-(w+56)/2;
 return`<g class="mvg" data-a="mv" data-id="${id}" role="button" aria-label="Watch it move"><rect class="mvp" x="${(x-8).toFixed(1)}" y="288" width="${(w+72).toFixed(1)}" height="54" fill="#fff" fill-opacity="0"/><rect class="mvs" x="14" y="288" width="312" height="54" fill="#fff" fill-opacity="0"/><rect class="mvp" x="${x.toFixed(1)}" y="296" width="${(w+56).toFixed(1)}" height="40" rx="20" fill="#fff" stroke="#C94F6D" stroke-width="1.600"/><rect class="mvs" x="22" y="296" width="296" height="40" rx="20" fill="#fff" stroke="#C94F6D" stroke-width="1.600"/><path class="mvp" d="M${(x+19).toFixed(1)} 308v16l14-8Z" fill="#C94F6D" stroke="#C94F6D" stroke-width="1.600"/><path class="mvs" d="M42 309V323M52 309V323" stroke="#C94F6D" stroke-width="3.400"/><text transform="translate(${(x+42+w/2).toFixed(1)} 321.500)${S.opt.lf?' scale(-1 1)':''}" text-anchor="middle" class="mvt">Watch it move</text></g>`
};
let MVT=0;
const mvOff=()=>{
 clearTimeout(MVT);
 MVT=0;
 const v=document.querySelector('svg.flt.mvon');
 if(v){
  v.classList.remove('mvon');
  const m=v.querySelector('image');
  m.setAttribute('href',m.dataset.h0);
  {const t=v.querySelector('.mvt');t.textContent='Watch it move';t.dataset.x&&t.setAttribute('transform',t.dataset.x)}
 }
};
Object.assign(A,{
 async mv(id,e,el){
  const v=el.closest('svg'),on=v.classList.contains('mvon');
  mvOff();
  if(on)return;
  const D=MVF[id],m=v.querySelector('image'),U=D.map((_,i)=>`m-${MVA[id]||id}-${i+1}.webp?v=${HVM[MVA[id]||id]||178}`);
  try{await Promise.all(U.map(u=>new Promise((y,n)=>{const g=new Image;g.onload=y;g.onerror=n;g.src=u})))}catch(x){return toast('Couldn\'t load the pictures. Please check your connection')}
  if(!v.isConnected)return;
  m.dataset.h0=m.getAttribute('href');
  v.classList.add('mvon');
  const say=v.querySelector('.mvt'),C=MVC[id]||[];
  say.dataset.x=say.getAttribute('transform');
  say.setAttribute('transform',say.dataset.x.replace(/translate\([\d.]+/,'translate(184'));
  let i=0,n=0;
  const go=()=>{
   if(!v.isConnected||n>=D.length*2)return mvOff();
   m.setAttribute('href',U[i]);
   say.textContent=LR((C.filter(q=>q[0]<=i+1).at(-1)||[0,'Stop'])[1]);
   MVT=setTimeout(go,D[i]);
   i=(i+1)%D.length;
   n++
  };
  go()
 }
});
const NEWT={
 "e":[
  ["This is the first row you finished in the last lesson, with its left end up close. There's 1 loop on the hook. The finished row is colored beige","te0",0],
  ["Catch the yarn with the hook tip. Do not turn the work yet","te0a",0],
  ["Pull the caught yarn through the loop. It's just like making a chain","te0b",0],
  ["The yellow yarn is all the way through the loop. The orange loop that slipped off the hook becomes 1 chain. Only the yellow loop is on the hook now","te0x",0],
  ["That's 1 chain. It was the orange loop, now colored yellow. Make just 1. It's the step up to the next row","te1c",0],
  ["Time to turn. Let the yarn off your left index finger. With that hand, hold the right edge of the fabric, thumb in front and index finger behind","te1g",0],
  ["Swing that edge over to the left like turning a page. Keep the hook in its loop","te1",0],
  ["The piece is turning. This is seen from a little farther away. Don't take the hook out of the loop","te1m",0],
  ["Turned. Let go of the edge and put the yarn back over your left index finger. Pinch near the hook with that hand. The loop is orange again","te2h",0],
  ["Before you crochet, check where the yarn is. If it is in front of the hook as in this picture, pass it under the tip of the hook to the back. If it goes over the hook, you get an extra stitch. If it is already at the back, leave it there","te2y",0],
  ["When the yarn is behind the hook, you are ready. The end of the row is now on the right. You work toward the left again","te2s",0],
  ["Find where to insert the hook. Skip the 1 chain. It's the first stitch directly below. The two strands on top are colored darker","te2",0],
  ["Point the hook tip down and bring it to the first stitch. The loop crosses in an X. That's fine. It uncrosses when you pull the yarn out","te2x",1],
  ["Slide the hook in just under the two dark strands. It goes in from front to back. The faded part is the hook behind the piece","te2i",1],
  ["The hook tip came out behind the work. You insert the hook just this once per stitch","te2a",1],
  ["Yarn over the hook tip, behind the piece","te2b",2],
  ["Come back the way you went in, with the yarn in the hook. The yarn is being drawn through the same hole","te3a",2],
  ["The yarn is all the way out of the hole. The twisted loop has untwisted by itself too","te3x",2],
  ["Lift the hook. The yarn that came with it rises into a loop","te3b",2],
  ["You have a new loop. Now there are 2 loops on the hook. The yellow one is the new loop you just pulled out, the dark one is the old loop","te3",2],
  ["Yarn over the hook tip once more. This time you don't insert it into a stitch. The new yellow loop is now colored orange","te4",3],
  ["Pull with the yarn in the hook. The yarn is going through both loops at once","te4b",3],
  ["2 loops have slipped off the hook. Only the yarn you just pulled through is on the hook","te4c",3],
  ["One single crochet done! Only 1 loop is on the hook","te5",9],
  ["Do the same in the next stitch to the left. Repeat from step #te2x. The row ends at 10 stitches. Don't work into the 1 chain","te5n",8],
  ["You have reached the left end. Insert the hook into the very last stitch, under the two dark strands. This is the 10th","ts1",10],
  ["Catch the yarn with the hook tip, behind the fabric","ts1a",10],
  ["Come back with the yarn in the hook. The yarn is being drawn through the same hole","ts1b",10],
  ["Lift the hook up. The yarn you drew out comes up as a loop. The twisted loop has untwisted too","ts1c",10],
  ["Now there are 2 loops on the hook. Yellow is the new loop, orange is the old loop","ts1d",10],
  ["Catch the yarn with the hook tip once more. Do not insert it into a stitch. The new loop is now orange","ts1e",10],
  ["Pull with the yarn in the hook. The yarn is going through both loops at once","ts1f",10],
  ["2 loops have slipped off the hook. Only the yellow yarn you just pulled through is on the hook","ts1g",10],
  ["The last stitch is done too! Only 1 loop is on the hook. The stitch you just made is orange","ts1h",10],
  ["The second row is done too! The yellow row is the one you just made. Count it: 10 stitches","ts2",7]
 ],
 "f":[
  ["This is the second row you finished in the last lesson. There's 1 loop on the hook. The row you just made is colored yellow","ts2f",0],
  ["Catch the yarn with the hook tip. Do not turn the work yet","ts2a",0],
  ["Pull the caught yarn through the loop. It's just like making a chain","ts2b",0],
  ["The yellow yarn is all the way through the loop. The orange loop that slipped off the hook becomes 1 chain. Only the yellow loop is on the hook now","ts2x",0],
  ["You have 1 chain. This time, make 1 more. The loop on the hook is colored orange again","tf0c",0],
  ["Catch the yarn with the hook tip once more","tf0a",0],
  ["Pull the yarn out through the loop","tf0b",0],
  ["The yellow yarn is all the way through the loop. The orange loop that slipped off the hook becomes 1 chain. Only the yellow loop is on the hook now","tf0x",0],
  ["Now there are 2 chains. Half double crochet is taller than single crochet, so it needs one more step up. The loop on the hook is orange again","tf1c",0],
  ["Time to turn. Let the yarn off your left index finger. With that hand, hold the right edge of the fabric, thumb in front and index finger behind. The yellow row is beige again","tf1g",0],
  ["Swing that edge over to the left like turning a page. Keep the hook in its loop","tf1",0],
  ["The piece is turning. This is seen from a little farther away. Don't take the hook out of the loop","tf1m",0],
  ["Turned. Let go of the edge with your left hand and put the yarn over your index finger again. Pinch the fabric near the hook with your thumb and middle finger","tf2h",0],
  ["Before you crochet, check where the yarn is. If it is in front of the hook as in this picture, pass it under the tip of the hook to the back. If it goes over the hook, you get an extra stitch. If it is already at the back, leave it there","tf2y",0],
  ["The yarn is behind the hook. There is one thing to do before putting the hook in. Wrap the yarn first","tf1u",1],
  ["Keep holding the hook still in your right hand. With your left index finger, bring the yarn from behind the hook, over the top and to the front. You are halfway around","tf1v",1],
  ["Send the yarn from the front to underneath the hook. That makes one full wrap","tf1y",1],
  ["Wrapped. The purple part is the wrap. It is not in a stitch, it just sits around the hook","tf2s",1],
  ["Find where to insert the hook. Skip the 2 chains. It's the first stitch directly below. The two strands on top are colored darker","tf2",2],
  ["Press the wrap lightly onto the hook with your right index finger, so it stays on when you tilt the hook","tf2p",2],
  ["Keep pressing, turn the hook tip down, and bring it to the first stitch. The loop should twist into an X. The finger is only missing from the picture","tf2x",2],
  ["Slide the hook in just under the two dark strands. It goes in from front to back. The faded part is the hook behind the piece","tf2i",2],
  ["The hook tip has popped out behind the piece. You insert the hook just this once per stitch. You can take your finger off now","tf2a",2],
  ["Yarn over the hook tip, behind the piece","tf2b",3],
  ["Come back the way you went in, with the yarn in the hook. The yarn is being drawn through the same hole","tf3w",3],
  ["The yarn is all the way out of the hole. The twisted loop has untwisted by itself too","tf3a",3],
  ["Lift the hook. The yarn that came with it rises into a loop","tf3b",3],
  ["Now there are 3 loops on the hook. Yellow is the new loop you just pulled out, purple is the wrap from the start, and orange is the old loop","tf3",3],
  ["Yarn over the hook tip once more. This time you don't insert it into a stitch. The new yellow loop is now colored orange","tf4",4],
  ["Pull with the yarn in the hook. The yarn is going through all 3 loops at once","tf4b",4],
  ["3 loops have slipped off the hook. Only the yellow yarn you just pulled through is on the hook","tf4c",4],
  ["One half double crochet done! This is seen from a bit farther away. Above is half double crochet, below is single crochet. The new one is a little taller","tf5",9],
  ["Now move to the next stitch to the left. Do the same from step #tf1v, but at step #tf2 use this next stitch, not the first one","tf5n",8],
  ["2 half double crochet stitches done! The finished stitches are yellow. Now work into the next stitch to the left again. Do the same from step #tf1v","tf6",8],
  ["5 stitches done. This is seen from a little farther away. 5 places are still to go on the left side. Keep going, one by one","tf7",8],
  ["You have reached the left end. The last stitch is the dark one at the very end. Before inserting, yarn over once. Purple is the wrap","tf8w",10],
  ["Insert the hook under the two dark strands. The wrap stays on the hook","tf8",10],
  ["Catch the yarn with the hook tip, behind the fabric","tf8a",10],
  ["Come back with the yarn in the hook. The yarn is being drawn through the same hole","tf8b",10],
  ["Lift the hook up. The yarn you drew out comes up as a loop. The twisted loop has untwisted too","tf8c",10],
  ["Now there are 3 loops on the hook. Yellow is the new loop, purple is the wrap, and orange is the old loop","tf8d",10],
  ["Catch the yarn with the hook tip once more. Do not insert it into a stitch. The new loop is now orange","tf8e",10],
  ["Pull with the yarn in the hook. The yarn is going through all 3 loops at once","tf8f",10],
  ["3 loops have slipped off the hook. Only the yellow yarn you just pulled through is on the hook","tf8g",10],
  ["The last half double crochet is done too! Only 1 loop is on the hook","tf8h",10],
  ["The half double crochet row is done, all the way to the left end! Count the yellow stitches: there should be 10. Leave the 1 loop on the hook. The next lesson picks up from here","tf9",7]
 ],
 "g":[
  ["This is the half double crochet row you finished in the last lesson. There's 1 loop on the hook. The row you just made is colored yellow","tg0f",0],
  ["Catch the yarn with the hook tip. Do not turn the work yet","tg0a",0],
  ["Pull the caught yarn through the loop. It's just like making a chain","tg0b",0],
  ["The yellow yarn is all the way through the loop. The orange loop that slipped off the hook becomes 1 chain. Only the yellow loop is on the hook now","tg0x",0],
  ["You have 1 chain. This time, make 1 more. The loop on the hook is colored orange again","tg0c",0],
  ["Catch the yarn with the hook tip once more","tg0d",0],
  ["Pull the yarn out through the loop","tg0e",0],
  ["The yellow yarn is all the way through the loop. The orange loop that slipped off the hook becomes 1 chain. Only the yellow loop is on the hook now","tg0y",0],
  ["Now there are 2 chains. Double crochet is tall too, so it needs 2 steps up. The loop on the hook is orange again","tg1c",0],
  ["Time to turn. Let the yarn off your left index finger. With that hand, hold the right edge of the fabric, thumb in front and index finger behind. The yellow row is beige again","tg1g",0],
  ["Swing that edge over to the left like turning a page. Keep the hook in its loop","tg1",0],
  ["The piece is turning. This is seen from a little farther away. Don't take the hook out of the loop","tg1m",0],
  ["Turned. Let go of the edge with your left hand and put the yarn over your index finger again. Pinch the fabric near the hook with your thumb and middle finger","tg2h",0],
  ["Before you crochet, check where the yarn is. If it is in front of the hook as in this picture, pass it under the tip of the hook to the back. If it goes over the hook, you get an extra stitch. If it is already at the back, leave it there","tg2y",0],
  ["The yarn is behind the hook. There is one thing to do before putting the hook in. Wrap the yarn first","tq1u",1],
  ["Keep holding the hook still in your right hand. With your left index finger, bring the yarn from behind the hook, over the top and to the front. You are halfway around","tq1v",1],
  ["Send the yarn from the front to underneath the hook. That makes one full wrap","tq1y",1],
  ["Wrapped. The purple part is the wrap. It is not in a stitch, it just sits around the hook","tq2s",1],
  ["Find where to insert the hook. Skip the 2 chains. It's the first stitch directly below. The two strands on top are colored darker","tq2",2],
  ["Press the wrap lightly onto the hook with your right index finger, so it stays on when you tilt the hook","tg2p",2],
  ["Keep pressing, turn the hook tip down, and bring it to the first stitch. The loop should twist into an X. The finger is only missing from the picture","tq2x",2],
  ["Slide the hook in just under the two dark strands. It goes in from front to back. The faded part is the hook behind the piece","tq2i",2],
  ["The hook tip has popped out behind the piece. You insert the hook just this once per stitch. You can take your finger off now","tq2a",2],
  ["Yarn over the hook tip, behind the piece","tq2b",3],
  ["Come back the way you went in, with the yarn in the hook. The yarn is being drawn through the same hole","tq3w",3],
  ["The yarn is all the way out of the hole. The twisted loop has untwisted by itself too","tq3a",3],
  ["Lift the hook. The yarn that came with it rises into a loop","tq3b",3],
  ["Now there are 3 loops on the hook. Yellow is the new loop you just pulled out, purple is the wrap from the start, and orange is the old loop","tq3",3],
  ["Catch the yarn with the hook tip. Do not insert it into a stitch. You will go through only the left 2 of the 3 loops. The new yellow loop is now orange","tg4",4],
  ["Pull with the yarn in the hook. Go through only the 2 loops on the left, then stop. The loop at the far right stays","tg4b",4],
  ["The 2 loops on the left have slipped off the hook. Stop here. The loop on the right end is still on the hook","tg4x",4],
  ["Push the hook back to the left. Now there are 2 loops on the hook: the yellow one you just pulled through and the old loop","tg4c",4],
  ["Yarn over the hook tip once more. Again, you don't insert it into a stitch. The loops already on the hook are all colored orange","tg5",5],
  ["Pull with the yarn in the hook. The yarn is going through the last 2 loops at once","tg5b",5],
  ["This is seen from a bit farther away. 2 loops have slipped off the hook. Only the yellow yarn you just pulled through is on the hook","tg5c",5],
  ["One double crochet done! Above is double crochet, below is half double. The new one is taller","tg6",9],
  ["Now move to the next stitch to the left. Do the same from step #tq1v, but at step #tq2 use this next stitch, not the first one","tg6n",8],
  ["2 double crochet stitches done! The finished stitches are yellow. Now work into the next stitch to the left again. Do the same from step #tq1v","tg7",8],
  ["5 stitches done. This is seen from a little farther away. 5 places are still to go on the left side. Keep going, one by one","tg8",8],
  ["You have reached the left end. The last stitch is the dark one at the very end. Before inserting, yarn over once. Purple is the wrap","tg9w",10],
  ["Insert the hook under the two dark strands. The wrap stays on the hook","tg9",10],
  ["Catch the yarn with the hook tip, behind the fabric","tg9a",10],
  ["Come back with the yarn in the hook. The yarn is being drawn through the same hole","tg9b",10],
  ["Lift the hook up. The yarn you drew out comes up as a loop. The twisted loop has untwisted too","tg9c",10],
  ["Now there are 3 loops on the hook. Yellow is the new loop, purple is the wrap, and orange is the old loop","tg9d",10],
  ["Catch the yarn with the hook tip. You will go through only the left 2 of the 3 loops. The new loop is now orange","tg9e",10],
  ["Pull with the yarn in the hook. Go through only the 2 loops on the left, then stop. The loop at the far right stays","tg9f",10],
  ["The 2 loops on the left have slipped off the hook. The loop on the right end is still on the hook","tg9g",10],
  ["Now there are 2 loops on the hook: the yellow loop you just pulled through and the old loop","tg9h",10],
  ["Catch the yarn with the hook tip once more. All the loops on the hook are now orange","tg9i",10],
  ["Pull with the yarn in the hook. The yarn is going through the last 2 loops at once","tg9j",10],
  ["2 loops have slipped off the hook. Only the yellow yarn you just pulled through is on the hook","tg9k",10],
  ["The last double crochet is done too! Only 1 loop is on the hook","tg9l",10],
  ["The double crochet row is done, all the way to the left end! Count the yellow stitches: there should be 10. Leave the 1 loop on the hook. The next lesson picks up from here","tg10",7]
 ],
 "i":[
  ["This is the left end of the row you finished in the last lesson. Cut the yarn here with scissors, leaving about a hand's length. The picture is short to fit","ti1a",0],
  ["Snip! Set the ball of yarn aside. You only need the tail attached to your work","ti1b",0],
  ["Catch the cut yarn in the hook","ti1",0],
  ["The hook goes through the hole of the loop, holding the yarn","ti2",0],
  ["This time don't stop. Pull until the whole yarn end is out. The loop is colored darker","ti2b",0],
  ["Put the hook down and pull the yarn end by hand. The loop gets tighter","ti2c",0],
  ["The loop is pulled tight and tied. It won't come undone now","ti3",0],
  ["A yarn needle has a blunt tip and a big eye. Put the yarn end through the eye and pull a little out. The yarn must stay caught in the eye","ti4",0],
  ["Hold the yarn needle tip at the gap in the very last stitch, just under the knot. The yarn stays threaded","ti5a",0],
  ["Go through the inside of five stitches. The needle tip has come out. The yarn follows behind it","ti5",0],
  ["Pull the needle all the way out. The yarn is now hidden inside five stitches","ti5b",0],
  ["Now go the other way. Skip one stitch from the hole you came out of and hold the tip there. If you go back into the same hole, the yarn slips out again","ti6a",0],
  ["Go back through the inside of three stitches","ti6",0],
  ["Pull the needle all the way out and take it off the yarn. The yellow end sticks out at the front","ti6b",0],
  ["Hold the scissors close to the fabric and cut the yellow end. Be careful not to cut a stitch","ti7",0],
  ["Cut. The end is hidden inside the stitches. A short line in front of the skipped stitch is fine. When the yarn is the same color as your work, it does not show","ti7b",0],
  ["There's one more short tail. It's attached to the very first knot, at the bottom right corner","ti9a",0],
  ["Thread that tail through the eye of the yarn needle too, as in step #ti4","ti9b",0],
  ["Hold the needle tip at the gap in the bottom row, just next to the knot","ti9g",0],
  ["Go through the inside of about five stitches in the bottom row. Once is enough for this tail","ti9c",0],
  ["Pull the needle all the way out and take it off the yarn. A little of the end hangs out at the bottom","ti9d",0],
  ["Hold the scissors close to the fabric and cut","ti9e",0],
  ["All finished! Not a single yarn end in sight. Scarves and bags are finished the same way","ti8",9]
 ],
 "h":[
  ["Start fresh. Make a slip knot (the knot with a loop from lesson 1), put the loop on the hook, and make 6 chains. Let the yarn off your left index finger. With that hand, lift the knot end and curl the chain round","th0a",0],
  ["Bring the knot end over to the hook. Keep the hook in its loop","th0b",0],
  ["It should not be twisted like this. If it is, untwist it by hand and lay it flat","th0c",0],
  ["Now it lies in a flat ring. Count the 6 chains. Do not count the knot or the loop on the hook","th1a",0],
  ["Find where to insert the hook. It's the very first chain you made, next to the knot. It's colored darker","th1",0],
  ["Pinch just below the first chain with your left thumb and middle finger, and put the yarn back over your index finger. Bring the hook tip to the front of that chain. The hands are just not drawn","th1b",1],
  ["The hook is sliding under the top strand of the first chain. It goes from front to back","th1c",1],
  ["The hook tip has come out behind the chain","th2",1],
  ["Catch the yarn in the hook. It comes from behind, over the top to the front, and sits inside the hook opening. The old loop is now colored orange","th3",2],
  ["Come back the way you went in, with the yarn in the hook. The yarn is being drawn out of the first chain","th3b",2],
  ["The yarn is out of the first chain. There are 2 loops on the hook: the new yellow one and the old orange one","th3c",2],
  ["No more yarn over. Don't stop, just keep pulling. The yarn is going through the old loop too","th4",3],
  ["The old loop has slipped off the hook. Only the yellow yarn is on it","th4c",3],
  ["One slip stitch done! The loop that came off is tightened and lies underneath. The end and the start of the chain are joined into a ring. A slip stitch has almost no height","th5",9]
 ],
 "j":[
  ["Make a new slip knot (the knot with a loop from lesson 1), put it on the hook, and make 16 chains. One V shape is one chain. Counting in fives makes it easy","tj1",0],
  ["Find where to insert the hook. Only 5 chains fit in the picture. Count from the hook side: one, two! It's the second chain, colored darker","td1",0],
  ["Pinch just left of that chain with your other thumb and middle finger, and keep holding. Keep the yarn over your index finger. The hand is just not drawn","td1p",1],
  ["Point the hook tip down and bring it to the front of the chain you are about to work into. The loop crosses in an X here. That's not a mistake","td1x",1],
  ["Slide the hook tip under the top strand","td1y",1],
  ["The hook tip came out behind the chain. You insert the hook just this once per stitch","td2",1],
  ["Yarn over the hook tip, behind the chain. The loop that was there from the start is colored darker so it's easy to spot","td3",2],
  ["Come back the way you went in, with the yarn in the hook. The yarn is being drawn out of the chain","td3b",2],
  ["Lift the hook. The yarn that came with it rises into a loop","td3c",2],
  ["You have a new loop. Now there are 2 loops on the hook. The yellow one is the new loop you just pulled out, the dark one is the old loop","td4",2],
  ["Catch the yarn with the hook tip once more. Do not insert it into the chain this time. The 2 loops already on the hook are both in a darker color","td5",3],
  ["Pull with the yarn in the hook. First it goes through the first loop. Turn the hook opening down and it slips through without catching","td5a",3],
  ["Don't stop, go through the second loop too. One strand of yarn goes through 2 loops at once","td5b",3],
  ["2 loops have slipped off the hook. Only the yellow yarn you just pulled through is on the hook","td5c",3],
  ["One single crochet done! Only 1 loop is on the hook. Leave this loop there","td6",9],
  ["Now move to the next chain to the left. Do the same from step #td1p. Make 15 in all, one in each chain","td6n",8],
  ["The second stitch is done too! The finished stitches are yellow. Now work into the next chain to the left again. Do the same from step #td1p","td7",8],
  ["You have reached the left end. This is a close-up. Insert the hook into the last chain, right beside the knot. Don't work into the knot","td9",10],
  ["Catch the yarn with the hook tip, behind the chain","td9a",10],
  ["Come back with the yarn in the hook. The yarn is being drawn through the same hole","td9b",10],
  ["Lift the hook up. The yarn you drew out comes up as a loop. The twisted loop has untwisted too","td9c",10],
  ["Now there are 2 loops on the hook. Yellow is the new loop, orange is the old loop","td9d",10],
  ["Catch the yarn with the hook tip once more. Do not insert it into a chain. The new loop is now orange","td9e",10],
  ["Pull with the yarn in the hook. The yarn is going through both loops at once","td9f",10],
  ["2 loops have slipped off the hook. Only the yellow yarn you just pulled through is on the hook","td9g",10],
  ["The last stitch is done too! Only 1 loop is on the hook. The stitch you just made is orange","td9h",10],
  ["You've reached the end of the row. There's 1 loop on the hook. The row you've already made is colored beige","te0",0],
  ["Catch the yarn with the hook tip. Do not turn the work yet","te0a",0],
  ["Pull the caught yarn through the loop. It's just like making a chain","te0b",0],
  ["The yellow yarn is all the way through the loop. The orange loop that slipped off the hook becomes 1 chain. Only the yellow loop is on the hook now","te0x",0],
  ["That's 1 chain. It was the orange loop, now colored yellow. Make just 1. It's the step up to the next row","te1c",0],
  ["Time to turn. Let the yarn off your left index finger. With that hand, hold the right edge of the fabric, thumb in front and index finger behind","te1g",0],
  ["Swing that edge over to the left like turning a page. Keep the hook in its loop","te1",0],
  ["The piece is turning. This is seen from a little farther away. Don't take the hook out of the loop","te1m",0],
  ["Turned. Let go of the edge and put the yarn back over your left index finger. Pinch near the hook with that hand. The loop is orange again","te2h",0],
  ["Before you crochet, check where the yarn is. If it is in front of the hook as in this picture, pass it under the tip of the hook to the back. If it goes over the hook, you get an extra stitch. If it is already at the back, leave it there","te2y",0],
  ["When the yarn is behind the hook, you are ready. The end of the row is now on the right. You work toward the left again","te2s",0],
  ["Find where to insert the hook. Skip the 1 chain. It's the first stitch directly below. The two strands on top are colored darker","te2",0],
  ["Point the hook tip down and bring it to the first stitch. The loop crosses in an X. That's fine. It uncrosses when you pull the yarn out","te2x",1],
  ["Slide the hook in just under the two dark strands. It goes in from front to back. The faded part is the hook behind the piece","te2i",1],
  ["The hook tip came out behind the work. You insert the hook just this once per stitch","te2a",1],
  ["Yarn over the hook tip, behind the piece","te2b",2],
  ["Come back the way you went in, with the yarn in the hook. The yarn is being drawn through the same hole","te3a",2],
  ["The yarn is all the way out of the hole. The twisted loop has untwisted by itself too","te3x",2],
  ["Lift the hook. The yarn that came with it rises into a loop","te3b",2],
  ["You have a new loop. Now there are 2 loops on the hook. The yellow one is the new loop you just pulled out, the dark one is the old loop","te3",2],
  ["Yarn over the hook tip once more. This time you don't insert it into a stitch. The new yellow loop is now colored orange","te4",3],
  ["Pull with the yarn in the hook. The yarn is going through both loops at once","te4b",3],
  ["2 loops have slipped off the hook. Only the yarn you just pulled through is on the hook","te4c",3],
  ["One single crochet done! Only 1 loop is on the hook","te5",9],
  ["Do the same in the next stitch to the left. Repeat from step #te2x. The row ends at 15 stitches. Don't work into the 1 chain","te5n",8],
  ["You have reached the left end. Insert the hook into the very last stitch, under the two dark strands. This is the 15th","ts1",10],
  ["Catch the yarn with the hook tip, behind the fabric","ts1a",10],
  ["Come back with the yarn in the hook. The yarn is being drawn through the same hole","ts1b",10],
  ["Lift the hook up. The yarn you drew out comes up as a loop. The twisted loop has untwisted too","ts1c",10],
  ["Now there are 2 loops on the hook. Yellow is the new loop, orange is the old loop","ts1d",10],
  ["Catch the yarn with the hook tip once more. Do not insert it into a stitch. The new loop is now orange","ts1e",10],
  ["Pull with the yarn in the hook. The yarn is going through both loops at once","ts1f",10],
  ["2 loops have slipped off the hook. Only the yellow yarn you just pulled through is on the hook","ts1g",10],
  ["The last stitch is done too! Only 1 loop is on the hook. The stitch you just made is orange","ts1h",10],
  ["After every row, go back to step #te0a. Make 1 chain, turn, make 15 single crochet. Every two rows make one slanted band, so 8 bands are 16 rows. Stop after row 16, with no chain at the end","tj2a",8],
  ["Now to finish. Leave a tail about as long as your hand and cut the yarn with scissors. The picture is narrow, so the tail looks shorter here","tj1a",6],
  ["Snip! Set the ball of yarn aside. You only need the tail attached to your work","tj1b",6],
  ["Catch the cut yarn in the hook","tj1c",6],
  ["The hook goes through the hole of the loop, holding the yarn","tj1d",6],
  ["This time don't stop. Pull until the whole yarn end is out. The loop is colored darker","tj1e",6],
  ["Put the hook down and pull the yarn end by hand. The loop gets tighter","tj1f",6],
  ["The loop is pulled tight and tied. It won't come undone now","tj1g",6],
  ["A yarn needle has a blunt tip and a big eye. Put the yarn end through the eye and pull a little out. The yarn must stay caught in the eye","tj1h",6],
  ["Hold the yarn needle tip at the gap in the very last stitch, just under the knot. The yarn stays threaded","tj1i",6],
  ["Go through the inside of five stitches. The needle tip has come out. The yarn follows behind it","tj1j",6],
  ["Pull the needle all the way out. The yarn is now hidden inside five stitches","tj1k",6],
  ["Now go the other way. Skip one stitch from the hole you came out of and hold the tip there. If you go back into the same hole, the yarn slips out again","tj1l",6],
  ["Go back through the inside of three stitches","tj1m",6],
  ["Pull the needle all the way out and take it off the yarn. The yellow end sticks out at the front","tj1n",6],
  ["Hold the scissors close to the fabric and cut the yellow end. Be careful not to cut a stitch","tj1o",6],
  ["Cut. The end is hidden inside the stitches. A short line in front of the skipped stitch is fine. When the yarn is the same color as your work, it does not show","tj1p",6],
  ["There's one more short tail. It's attached to the very first knot, at the bottom right corner","tj1q",6],
  ["Thread that tail through the eye of the yarn needle too, as in step #tj1h","tj1r",6],
  ["Hold the needle tip at the gap in the bottom row, just next to the knot","tj1r2",6],
  ["Go through the inside of about five stitches in the bottom row. Once is enough for this tail","tj1s",6],
  ["Pull the needle all the way out and take it off the yarn. A little of the end hangs out at the bottom","tj1t",6],
  ["Hold the scissors close to the fabric and cut","tj1u",6],
  ["Coaster done! 15 single crochets in each row, 16 rows in all","tj2",7]
 ],
 "d":[
  ["Make 11 chains. If you have the 10 from the last lesson, make just 1 more. The loop on the hook doesn't count as a chain. There's only room for 5 in the picture","td1a",0],
  ["Find where to insert the hook. This time count from the hook side. Start with the chain directly below the hook: one, two! It's the second chain. It's colored darker","td1",0],
  ["Pinch just left of that chain with your other thumb and middle finger, and keep holding. Keep the yarn over your index finger. The hand is just not drawn","td1p",1],
  ["Point the hook tip down and bring it to the front of the chain you are about to work into. The loop crosses in an X here. That's not a mistake","td1x",1],
  ["Slide the hook tip under the top strand","td1y",1],
  ["The hook tip came out behind the chain. You insert the hook just this once per stitch","td2",1],
  ["Yarn over the hook tip, behind the chain. The loop that was there from the start is colored darker so it's easy to spot","td3",2],
  ["Come back the way you went in, with the yarn in the hook. The yarn is being drawn out of the chain","td3b",2],
  ["Lift the hook. The yarn that came with it rises into a loop","td3c",2],
  ["You have a new loop. Now there are 2 loops on the hook. The yellow one is the new loop you just pulled out, the dark one is the old loop","td4",2],
  ["Catch the yarn with the hook tip once more. Do not insert it into the chain this time. The 2 loops already on the hook are both in a darker color","td5",3],
  ["Pull with the yarn in the hook. First it goes through the first loop. Turn the hook opening down and it slips through without catching","td5a",3],
  ["Don't stop, go through the second loop too. One strand of yarn goes through 2 loops at once","td5b",3],
  ["2 loops have slipped off the hook. Only the yellow yarn you just pulled through is on the hook","td5c",3],
  ["One single crochet done! Only 1 loop is on the hook. Leave this loop there","td6",9],
  ["Now move one over toward the knot, to the next chain to the left. Do the same from step #td1p. Make one in each chain","td6n",8],
  ["The second stitch is done too! The finished stitches are yellow. Now work into the next chain to the left again. Do the same from step #td1p","td7",8],
  ["5 stitches done. This is seen from a little farther away. 5 chains are still to go on the left side. Keep going, one by one","td8",8],
  ["You have reached the left end. This is a close-up. Insert the hook into the last chain, right beside the knot. Don't work into the knot","td9",10],
  ["Catch the yarn with the hook tip, behind the chain","td9a",10],
  ["Come back with the yarn in the hook. The yarn is being drawn through the same hole","td9b",10],
  ["Lift the hook up. The yarn you drew out comes up as a loop. The twisted loop has untwisted too","td9c",10],
  ["Now there are 2 loops on the hook. Yellow is the new loop, orange is the old loop","td9d",10],
  ["Catch the yarn with the hook tip once more. Do not insert it into a chain. The new loop is now orange","td9e",10],
  ["Pull with the yarn in the hook. The yarn is going through both loops at once","td9f",10],
  ["2 loops have slipped off the hook. Only the yellow yarn you just pulled through is on the hook","td9g",10],
  ["The last stitch is done too! Only 1 loop is on the hook. The stitch you just made is orange","td9h",10],
  ["The first row is done, all the way to the left end! Count the yellow stitches: there should be 10. Leave the 1 loop on the hook. The next lesson picks up from here","td10",7]
 ],
 "a":[
  ["This is the first loop from the last lesson. Keep holding the hook like this","ta1",0],
  ["Pinch the knot under the loop with the thumb and middle finger of your other hand. Point the index finger up. The hand holding the hook is only missing from the picture","ta2",0],
  ["Put your raised index finger under the ball side of the yarn. The yarn is in front of your finger","ta3a",0],
  ["Lift your index finger. The yarn now rests on it","ta3",0],
  ["Now you'll put the yarn on the hook. The hook tip goes once around the yarn, following the arrow","ta4w",1],
  ["Move the hook tip in front of the yarn. The yarn is behind the hook","ta4a",1],
  ["Turn the hook tip upward. The yarn that was behind has come over the top of the hook to the front","ta4x",1],
  ["Dip the hook tip under the yarn in front, then bring it out in front of that yarn. The yarn has passed under the hook to the back. It now goes once all the way around the hook","ta4y",1],
  ["Pull the hook gently and the yarn slips into the hook","ta4",1],
  ["Turn the hook opening down a little as you pull. The caught yarn passes through the hole of the old loop","ta5",2],
  ["The yarn is all the way out of the loop. The old loop has slipped off the hook. This yarn becomes the new loop","ta5b",2],
  ["Bring the hook back to its place and one chain is done! In the next lesson you'll make 10 like this","ta6",9]
 ],
 "c":[
  ["Pinch under the loop as in lesson 2 and drape the yarn over your index finger. Already have one chain? Carry on from it.","ta3",0],
  ["Up close it looks like this. The first loop is on the hook, with the knot below. Keep your hands where they are. They are only missing from the picture","tc2",0],
  ["Keep pinching the same spot. Move the hook tip in front of the yarn. The yarn is behind the hook","ta4a",1],
  ["Turn the hook tip upward. The yarn that was behind has come over the top of the hook to the front","ta4x",1],
  ["Dip the hook tip under the yarn in front, then bring it out in front of that yarn. The yarn has passed under the hook to the back. It now goes once all the way around the hook","ta4y",1],
  ["Pull the hook gently and the yarn slips into the hook","ta4",1],
  ["Here's a closer look. The yarn has come over the hook and is caught in it. The old loop is colored darker so it's easy to spot","tc4",1],
  ["Turn the hook opening down a little as you pull. The hook tip goes into the old loop, holding the yarn","tc4b",2],
  ["Keep pulling. The caught yarn goes through the hole of the old loop and comes out. This yarn becomes the new loop","tc5",2],
  ["The yarn is all the way out. The dark old loop has slipped off the hook","tc5b",2],
  ["Bring the hook back to its place. The loop that slipped off is now a chain. One chain done! Each one you make like this is called a stitch","tc6",9],
  ["Move your left thumb and middle finger up and pinch just below the new loop. Leave the yarn over your index finger as it is","tc6b",9],
  ["Repeat from step #ta4a until you have 10. The finished chains are colored beige","tc7a",8],
  ["Lay the chain flat and count. One V shape is 1 chain. Don't count the loop on the hook or the knot at the end. If you can't see the Vs, flip it over","tc7",8]
 ],
 "b":[
  ["First we tie a knot. Pull a little yarn off the ball and lay it on the table. Keep the yarn on the table the whole time. We will turn the ball-side yarn the way the arrow shows","tb1",0],
  ["You've made a circle. Look at where the yarn crosses. The ball side is on top and the short end is underneath. Leave the short end about as long as a pencil","tb2",0],
  ["Bring the ball-side yarn around the right of the circle and up. Do not lift it, slide it across the table","tb2a",0],
  ["With one hand, pinch the left side of the circle and lift it a little. Leave the ball-side yarn on the table","tb2c",0],
  ["With the other hand, push the ball-side yarn to the left. It slides under the lifted circle","tb2d",0],
  ["Keep pushing the same way. The yarn is now under the middle of the circle","tb2e",0],
  ["Push until the yarn comes out at the upper left, then put the circle down. The yarn passes under the circle at both places where they meet","tb3",0],
  ["Pinch only the one strand you see inside the circle, with your thumb and index finger","tb4",0],
  ["Lift the pinched yarn straight up inside the circle","tb4a",0],
  ["Bring the lifted yarn over the right side of the circle. A small loop has come out","tb5",0],
  ["Keep pulling it to the side. You get a loop big enough for two fingers","tb6",0],
  ["Keep holding the loop. Take the short end with your other hand","tb7",0],
  ["Pull the short end tight. The circle tightens and becomes a knot","tb8",0],
  ["The knot is done! Turn it so the loop points up. If the knot slipped apart, start again from the beginning","tb9",0],
  ["Hold the hook in your writing hand like a pencil. The hook opening faces down and your thumb rests on the flat part. No flat part? Hold it about there","tb10",0],
  ["Hold the knot with the thumb and middle finger of your other hand and put the hook tip into the big loop","tb11",0],
  ["Push the hook further. Now the loop is on the hook","tb12",0],
  ["Keep holding the hook and pull the ball side with your other hand. The loop gets smaller. Stop while the hook still slides easily. Done!","tb13",0]
 ],
 "k":[
  ["Start about a hand's length from the yarn end. The short side is the end, the long side leads to the ball","tk1",0],
  ["Hold the long side of the yarn. You'll swing it around like the arrow","tk2",0],
  ["It's on its way around. The long side has to cross over the short end","tk2b",0],
  ["You've made a circle. Look at where it crosses. The long side is on top","tk3",0],
  ["You will send the long side behind the circle. The gap in the arrow is where it goes behind","tk3b",0],
  ["The long side has gone behind the right edge of the circle. Now bring it to the left, like the arrow","tk3c",0],
  ["Bring the long side to the left behind the circle. You can see one slanted strand inside the circle","tk4",0],
  ["Use just one of the 2 needles. Hold it in your right hand and bring the tip into the circle from the right. You'll catch only the slanted strand","tk5",0],
  ["Slide the needle tip under the slanted strand","tk6",0],
  ["The slanted strand is on the needle. The circle stays behind the needle","tk7",0],
  ["Bring the long side down. The caught strand becomes a loop on the needle","tk7b",0],
  ["Pull the short end straight down. The circle starts to shrink","tk8a",0],
  ["Keep pulling. The circle gets smaller and smaller","tk8",0],
  ["There's a knot under the loop. The loop is still big and loose on the needle","tk9",0],
  ["Now pull the long side. The loop shrinks to fit the needle","tk9b",0],
  ["First stitch done! Tighten it only enough that it still slides on the needle","tk10",0]
 ],
 "l":[
  ["Here's the first stitch from the last lesson. This knotted loop counts as a stitch too. You knit with the long yarn that leads to the ball","tl1",0],
  ["Swing the long yarn into a circle, like the arrow. The ball side passes under the yarn that comes from the knot","tl2",0],
  ["You've made a circle. Look at where it crosses. The ball side lies underneath","tl3",0],
  ["Pinch where it crosses with your left thumb and index finger. Hold the circle to the needle tip like that. The needle is in your right hand","tl4",0],
  ["Move the circle along the arrow and slip it onto the needle tip. Its right side goes in front of the needle","tl5",0],
  ["The circle is all the way on the needle. Its right side is in front of the needle and its left side is behind it. It's still big and loose","tl6",0],
  ["Gently pull the long yarn. The circle shrinks to fit the needle","tl7",0],
  ["One new stitch. Now you have 2","tl8",0],
  ["Do the same again. Make another circle","tl8b",0],
  ["Slip it on the needle and pull the long yarn","tl8c",0],
  ["Now you have 3 stitches. You can count from the needle tip or from the knot","tl9",0],
  ["Do steps #tl2 to #tl8 seven more times. The picture shows 6 stitches so far. Just keep the gaps between stitches about the same","tl9b",0],
  ["10 stitches and you're done! These 10 stitches become the width of the scarf","tl10",0]
 ],
 "m":[
  ["A needle with 10 stitches on it. It is all the same yarn, recolored to make it easy to see. The earlier stitches are beige and the last one you made is orange. The needle tip points to the left","tm1",0],
  ["Turn the needle like the page of a book, until its tip points to the right","tm2",0],
  ["It is past halfway. The stitches and the yarn turn with it","tm2b",0],
  ["All turned. The orange stitch is now at the right end. Start knitting from this one","tm3",0],
  ["Hold the needle with the stitches in your left hand and the empty needle in your right hand","tm4",0],
  ["Let's look closer. Bring the tip of the right-hand needle to the front of the orange stitch. Keep the ball yarn behind the needles","tm5",1],
  ["Put the needle tip into the stitch. It goes in from front to back","tm6",1],
  ["The tip came out behind the left-hand needle. The two needles cross in an X. The left-hand needle is in front","tm7",1],
  ["Now it is time to wrap the yarn. Pinch the spot where the needles cross with your left thumb and index finger. Let go of the needle with your right hand and take the ball yarn","tm8h",2],
  ["Lift the yarn you are holding. Your hands stay where they are; they are only missing from the picture","tm7b",2],
  ["Take the yarn behind the right-hand needle","tm8",2],
  ["The yarn went behind the needle and came out on the left","tm8a",2],
  ["Bring the yarn over to the front of the needle. It will go down between the two needles","tm8b",2],
  ["Bring the yarn down between the two needles and pull it to the right. It is now wrapped once around the right-hand needle","tm9",2],
  ["Still holding the yarn, take the right-hand needle again. Your left hand lets go of the crossing and holds just its own needle","tm9h",3],
  ["Hold the yarn snug and slowly slide the right-hand needle down","tm10a",3],
  ["The needle tip takes the wrapped yarn with it and goes into the stitch","tm10",3],
  ["The needle tip came out in front of the stitch. The wrapped yarn came with it and became a new loop","tm11",3],
  ["Turn the needle tip back up. The new loop stays on the needle","tm11b",3],
  ["A little higher. The new loop rides up with the needle","tm12a",3],
  ["The new loop is up in front of the left-hand needle. The orange old stitch is still on the left-hand needle","tm12",3],
  ["Push the right-hand needle to the right. The old stitch moves along to the tip of the left-hand needle","tm13a",4],
  ["The old stitch is at the very tip. One more little push and it slips off","tm13",4],
  ["The old stitch slipped off the left-hand needle. It will not unravel, because the new loop runs through it","tm13b",4],
  ["One knit stitch is done! There is 1 new stitch on the right-hand needle. The old stitch hugs it underneath","tm14",9],
  ["The second stitch works the same way. Leave the first new stitch on the right-hand needle and put the tip into the next stitch. The stitch to knit now is colored orange","tm15a",8],
  ["The tip has come out behind the left-hand needle. The two needles make an X again","tm15b",8],
  ["Pinch the crossing with your left hand and wrap the yarn once around with your right, exactly as in steps #tm8h to #tm9","tm15c",8],
  ["Still holding the yarn, take the needle again and slowly slide it down. The wrap comes down with it","tm15d",8],
  ["The tip has come out in front of the orange stitch. The wrap came along and became a new loop","tm15e",8],
  ["Lift the tip. The new loop comes up with the needle","tm15f",8],
  ["Push the right-hand needle to the right. The old orange stitch moves along to the tip of the left-hand needle","tm15g",8],
  ["The old stitch slipped off the left-hand needle. The new loop runs through it, so it will not unravel","tm15h",8],
  ["Second stitch done! You have 2 new stitches on the right-hand needle and 8 waiting on the left-hand one. Repeat from step #tm15a eight more times","tm15",8],
  ["You did it 10 times, once for each stitch. All 10 stitches have moved to the right-hand needle. One row done!","tm16",7],
  ["Time for the next row. Turn the needle with the stitches like the page of a book","tm17a",0],
  ["Turn it until the needle tip points to the right","tm17b",0],
  ["All the way around. In this row, the yellow stitch at the right end comes first","tm17",0],
  ["Let's look closer. After turning, the ball yarn is in front of your knitting. Before you knit, it has to go to the back","tm17c",0],
  ["Hold the yarn and bring it out to the right. Do not lift it over the needle. Keep it below the needle","tm17d",0],
  ["Now take it to the back. The yarn is behind your knitting. The first stitch at the needle tip is still 1 loop","tm17e",0],
  ["This is a mistake. The yarn went over the needle, so the 1 first stitch looks like 2. If you knit it like this, you get an extra stitch. Bring the yarn back down to the front and pass it under the needle as in step #tm17d","tm17x",0],
  ["With the yarn at the back, hold the needle with the stitches in your left hand and the empty needle in your right hand. Knit the same way from step #tm5. This time the first stitch is yellow, not orange","tm17n",8],
  ["After each row, turn as in step #tm17a, take the yarn to the back as in step #tm17d, then knit. After 10 rows it looks like this. Every two rows make one ridge. This is garter stitch, the same on both sides","tm18",7]
 ],
 "n":[
  ["This is a piece like the one from the knit stitch lesson. To make it easy to see, I'll show a smaller piece with fewer rows. The starting tail may sit in a different spot, but what you do is the same. After the last row, turn it once more so the needle tip points right. The ball yarn is in front now","tn0a",0],
  ["Pass the yarn under the needle to the back of the piece, not over the needle. The first stitch is still 1 loop. Hold the needle with the stitches in your left hand and the empty needle in your right","tn0b",0],
  ["Knit just 2 stitches. Now there are 2 stitches on the right-hand needle. The one knitted first is 1, the one after it is 2","tn1",1],
  ["Bring the tip of the left-hand needle to the front of stitch 1","tn2",2],
  ["Put the tip of the left-hand needle into stitch 1. It goes in from left to right","tn3",2],
  ["The tip has gone all the way through stitch 1. Only stitch 1 should be on it. Leave stitch 2 alone","tn4",2],
  ["Use the left-hand needle to lift stitch 1 up","tn5",3],
  ["Press stitch 2 lightly onto the needle with your right index finger, so it does not slip off when stitch 1 goes over it","tn6p",3],
  ["Stitch 1 is passing over stitch 2. When it is directly above stitch 2, take your finger away so stitch 1 can pass","tn6a",3],
  ["It has passed over the tip of the right-hand needle. Stitch 1 is now outside stitch 2","tn6",3],
  ["Take out only the left-hand needle. Stitch 1 settles down around stitch 2","tn7a",4],
  ["One stitch is bound off. Only 1 loop stays on the right-hand needle","tn7",9],
  ["Knit just 1 more stitch. There are 2 again. The loop that was there is 1, the new stitch is 2","tn8",8],
  ["Pass stitch 1 over stitch 2 again, exactly as in steps #tn2 to #tn7a. Remember to press stitch 2, too","tn8a",8],
  ["Only 1 loop again. Repeat from step #tn8 to the end of the row. You pass over 9 times in all","tn8b",8],
  ["The left-hand needle is empty. When only 1 last loop stays on the right-hand needle, all the stitches are bound off","tn9",7],
  ["You are going to cut the ball yarn, keeping a tail about a hand long. Bring the scissors to it","tn10",6],
  ["Snip! You will use this tail to tie off the last loop","tn10b",6],
  ["Use the needle to gently pull the last loop bigger","tn11a",6],
  ["Slide the needle out of the loop. Go slowly and the loop will stay","tn11",6],
  ["Bring the cut end of the yarn next to the loop","tn12a",6],
  ["Put the yarn end into the loop","tn12",6],
  ["Pull the yarn end all the way through","tn12b",6],
  ["Pull the yarn end. The loop gets smaller","tn13",6],
  ["Pull it all the way and the loop is tied tight. Now it will not unravel","tn14",6],
  ["Bind-off done! Now just hide the two yarn ends. If you knitted 10 rows, the starting tail is at the lower left. Either side is fine","tn15",7],
  ["A yarn needle has a blunt tip and a big eye. First thread the yarn end at the top through the eye","tn16",6],
  ["Bring the yarn down along the side edge and hold the needle tip at the lower gap at the very edge","tn17",6],
  ["Go through the inside of about five stitches. The faded part is the needle inside them","tn18",6],
  ["Pull the needle all the way out. The yarn is hidden inside the stitches. The faded yellow line is the yarn inside","tn19",6],
  ["Take the yarn needle off the yarn. Hold the scissors close against the fabric and cut the yarn. Take care not to cut your stitches","tn20",6],
  ["Cut. Next, hide the starting tail. It is already at the bottom, so there is no need to bring it down the side edge","tn20b",6],
  ["Thread the starting tail as in step #tn16. Hold the needle tip at the gap next to it. If your starting tail is at the bottom left, go through the row just above the one you used before","tn22a",6],
  ["Go through the inside of about five stitches again, toward the middle of the fabric","tn22b",6],
  ["Pull the needle all the way out. The starting tail is hidden inside the stitches too","tn22c",6],
  ["Take the yarn needle off, then cut the yarn close against the fabric","tn22d",6],
  ["All done! Not a single cut end in sight","tn21",7]
 ]
},
PHN={
 c:['Yarn over','Out through the loop'],
 d:['Insert','Pull through','Pull through all'],
 f:['Wrap yarn','Insert','Pull through','Pull through all'],
 g:['Wrap yarn','Insert','Pull through','Through 2','Through 2'],
 h:['Insert','Pull through','Pull through all'],
 m:['Insert','Wrap yarn','Pull through','Drop old stitch'],
 n:['Knit 2','Insert','Pass over','Needle out']
},
phS=(K,p)=>{
 const L=PHN[({a:'c',e:'d',j:'d'})[K]||K];
 return!L?'':p==0?`<div class="phs"><i class="on">Get ready</i></div>`:p>5?`<div class="phs"><i class="on">${p==9?'One stitch done':p==8?'Repeat':p==10?'Last stitch':p==6?'Finishing':'All done'}</i></div>`:`<div class="phs">${L.map((t,i)=>`<i class="${i+1==p?'on':i+1<p?'ok':''}">${t}</i>`).join('')}</div>`
},
// 뜨개 도구의 코바늘 탭은 번호(CR.k)로, 교실은 글자(CR.x)로 수업을 고른다
xSteps=()=>{
 const K=CR.x||'bchdfg'[CR.k];
 const L=NEWT[K],no=t=>t.replace(/#(\w+)/g,(_,q)=>L.findIndex(s=>s[1]==q)+1);   // 글의 '#ta4a번'은 그 그림이 나오는 장면 번호로 바뀐다
 return L.map(([t,q,p])=>(t=LR(no(t)),[t,flH(q,t),phS(K,p)]))
};
const CR={x:'',k:1,rd:0,tm:0};
const crTab=()=>(CR.x='')+`<div class="crk" role="group" aria-label="Stitches to learn">${CRS.map((c,i)=>`<button data-a="crK" data-id="${i}" aria-pressed="${i==CR.k}">${c[0]}</button>`).join('')}</div>${crBox()}<button class="btn wd" data-a="edu">New to this? Start slowly in Coco's Class</button>`,
crLn=t=>{
 const l=String(t).replace(/([.!?])\s+(?=\S)/g,'$1\n').replace(/([。！？])(?=[^\n」）)])/g,'$1\n').split('\n');
 return l.length<2?t:l.map((x,i)=>`<span class="crx${i?'':' c0'}">${x}</span>`).join('')
},
crBox=()=>{
 const L=CR.L=xSteps();
 return`<div class="crw"><p class="muted">${CR.x?'Follow the numbers and move in the direction of the arrows.':`${CRS[CR.k][1]}. Follow the numbers and move in the direction of the arrows.`}</p><ol class="crl">${L.map(([t,g,h],i)=>`<li${i==L.length-1?' class="fin"':''}><p><b>${i<L.length-1?i+1:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>'}</b><span>${crLn(t)}</span></p>${h&&h!=L[i-1]?.[2]?h:''}${g}</li>`).join('')}</ol><div class="grp cro"><button type="button" class="gr swr" role="switch" aria-checked="false" data-a="crAu"><span><b>Read each step aloud</b><small>For when both hands are busy</small></span><i></i></button><button type="button" class="gr swr" role="switch" aria-checked="${!!S.opt.lf}" data-a="crLf"><span><b>Left-handed view</b></span><i></i></button></div></div>`
};
// 읽어 주기: 한 칸을 읽고 손을 움직일 시간을 준 뒤 다음 칸으로 간다
function crRead(i){
 clearTimeout(CR.tm);
 const l=[...document.querySelectorAll('.crl li')];
 l.forEach((e,j)=>e.classList.toggle('on',CR.rd&&j==i));
 if(!CR.rd)return;
 if(!l[i]||!$('#sheet').open)return void(CR.rd=0,$('[data-a=crAu]')?.setAttribute('aria-checked',false));
 l[i].scrollIntoView({block:'center',behavior:calm.matches?'auto':'smooth'});
 const t=CR.L[i][0];
 CR.tm=setTimeout(()=>crRead(i+1),8000+t.length*260);
 spk(t,()=>{clearTimeout(CR.tm);CR.tm=setTimeout(()=>crRead(i+1),4500)})
}
// 소리로 듣기: 화면에 보이는 글을 위에서부터 그대로 읽고, 읽는 줄을 표시한다
let edTm=0;
function edRs(){
 clearTimeout(edTm);
 const b=$('[data-a=edRd]');
 if(b?.dataset.on){
  b.dataset.on='';
  b.textContent='Listen';
  b.classList.remove('stk');
  document.querySelectorAll('.edo .on,.crl .on').forEach(e=>e.classList.remove('on'));
  spkOff()
 }
}
function edRn(i){
 clearTimeout(edTm);
 const b=$('[data-a=edRd]'),l=[...document.querySelectorAll('.edo li,.crl li')];
 if(!b?.dataset.on)return;
 if(!l[i]||!$('#sheet').open)return edRs();
 l.forEach((e,j)=>e.classList.toggle('on',j==i));
 l[i].scrollIntoView({block:'center',behavior:calm.matches?'auto':'smooth'});
 const t=(l[i].querySelector('span')||l[i]).textContent;
 edTm=setTimeout(()=>edRn(i+1),4000+t.length*260);
 spk(t,()=>{clearTimeout(edTm);edTm=setTimeout(()=>edRn(i+1),700)})
}
Object.assign(A,{
 crK(i){CR.k=+i;CR.rd=0;clearTimeout(CR.tm);spkOff();toolSheet()},
 crAu(q,e,el){edRs();CR.rd=CR.rd?0:1;el.setAttribute('aria-checked',!!CR.rd);if(CR.rd)crRead(0);else{crRead(0);spkOff()}},
 crLf(){
  S.opt.lf=S.opt.lf?0:1;
  save();
  edRs();
  CR.rd=0;
  clearTimeout(CR.tm);
  const b=$('.crw'),y=$('[data-a=crLf]').getBoundingClientRect().top;
  b.outerHTML=crBox();
  const n=$('[data-a=crLf]');
  n.focus();
  n.scrollIntoView({block:'center'})
 }
});
// t 제목, s 한 줄 소개, k 움직이는 그림, p 순서, n 연습 [개수, 이름], f 막힐 때 [증상, 고치는 법]
const EDU=[
 {
  i:'b',
  t:'Tie a Knot, Put It on the Hook',
  s:'Make a loop by hand, then add the hook',
  k:0,
  x:'b',
  p:[
   'Pick thick yarn in a light color. Dark or fuzzy yarn hides the stitches and is hard at first.',
   'Use the hook size on the yarn label. If you\'re not sure, 5mm is comfortable.',
   'Hold the hook like a pencil, or from above like a dinner knife. Use whichever feels easier.',
   'Tie the yarn into a loop, and tighten it only until the hook still slides easily.'
  ],
  n:[3,'First loop'],
  f:[['The loop is too loose','Gently pull the yarn on the ball side and it gets smaller.'],['It all came undone when I pulled','That is okay. It happens when you pull out the short end. Pull the ball side out through the circle instead. Try again from the start.']]
 },
 {
  i:'a',
  t:'Hold with Both Hands',
  s:'Pinch the knot, yarn over your index finger',
  x:'a',
  p:['Start with the first loop from lesson 1 still on the hook.','With your other hand, pinch the knot under the loop with your thumb and middle finger, and lift the yarn with your index finger.'],
  f:[['The yarn keeps slipping','Raise your index finger a little more. Once you are used to it, you can also wrap the yarn once around your little finger.']]
 },
 {
  i:'c',
  t:'Chain stitch',
  s:'Hook the yarn and pull it through',
  k:1,
  p:['Start with the first loop on your hook.','Hook the yarn and pull it through the loop. That\'s one chain. Each V shape is one chain.','Don\'t count the loop that\'s still on the hook.'],
  n:[10,'Chains'],
  f:[['My chains are too tight','Work the loop on the thick part of the hook, not the thin neck.'],['My chains are uneven','Everyone\'s are at first. Keep moving your grip up to just below the chain you made, and they\'ll even out.']]
 },
 {
  i:'d',
  t:'First row of single crochet',
  s:'Build a row on top of the chain',
  k:3,
  x:'d',
  p:['Make 11 chains.','Do not count the loop on the hook. Put the hook in the second chain below it.','Make one stitch like the pictures, then one in each chain to the end. You\'ll have 10.'],
  n:[10,'Single crochet'],
  f:[['I can\'t tell where the hook goes','On the front of the chain, go under the top strand of the V. That\'s all you need for now.'],['I only got 9','You missed the last chain, the one closest to the knot. Make one there too.']]
 },
 {
  i:'e',
  t:'Turn and start the next row',
  s:'Stack rows into a square',
  k:3,
  x:'e',
  p:['At the end of the row, make 1 chain. It lifts you to the height of the next row.','Turn your work like the page of a book. Leave the hook where it is.','Single crochet from the very first stitch below. This time go under both strands of the V.','Check that each row has 10.'],
  n:[10,'Single crochet'],
  f:[['The sides are getting narrower','You\'re skipping the last stitch of the row. Hang a stitch marker or a bit of colored yarn on the first and last stitches so you don\'t miss them.'],['It\'s getting wider','You worked twice into one stitch, or into the chain you made for turning.']]
 },
 {
  i:'f',
  t:'Half double crochet',
  s:'Wrap the yarn once first',
  k:4,
  p:['Continue on top of the 2 rows of single crochet from the last lesson. That is the piece in the pictures. Starting fresh? 1 row of single crochet is enough. The steps are the same.','There\'s one difference from single crochet. Wrap the yarn before you go into the stitch.'],
  n:[10,'Half double crochet'],
  f:[['It won\'t go through all 3 loops','Turn the tip of the hook down a little and pull your work downward. It\'ll slip through.']]
 },
 {
  i:'g',
  t:'Double crochet',
  s:'Through 2 loops, twice',
  k:5,
  p:['Continue on top of the half double crochet row from the last lesson. That is the piece in the pictures. Starting fresh? 1 row of single crochet is enough. Only the row below will look different. The steps are the same.','Only one thing differs from half double crochet. Instead of pulling through all 3 loops at once, you pull through 2 at a time, twice.'],
  n:[10,'Double crochet'],
  f:[['My stitches are all different heights','When you pull the yarn out of the stitch, bring the loop up to the same height each time.']]
 },
 {
  i:'i',
  t:'Finishing off',
  s:'Tie it off and hide the end',
  x:'i',
  p:['Cut the yarn, leaving a tail about one hand span long (15 to 20 cm).','Hook the yarn and this time pull it all the way out. Tug to tie it off.','Thread the tail on a yarn needle and run it through the stitches for about 5cm.','Change direction, go back through once more, and trim it close.','Hide the short end from the very beginning the same way.'],
  f:[['The hidden end keeps popping out','It slips out if you only go one way. Skip one stitch and come back the way you went, and it holds.']]
 },
 {
  i:'h',
  t:'Slip stitch',
  s:'Join one end to the other',
  k:2,
  x:'h',
  p:['This is how you join the start and end when working in a circle.','Make 6 chains, then put the hook into the very first chain.','Hook the yarn and pull it through the stitch and the loop at once. Now you have a ring.'],
  n:[3,'Rings'],
  f:[['It\'s too tight to pull through','Slip stitches are small by nature. Work a little looser than usual.']]
 },
 {
  i:'j',
  t:'First project: a square coaster',
  s:'Finish something with what you\'ve learned',
  k:3,
  x:'j',
  p:[
   'Make 16 chains.',
   'Starting in the second chain from the hook, make 15 single crochet. That\'s row one.',
   'Make 1 chain, turn, and make 15 single crochet. Keep repeating this.',
   'Keep going until it\'s square. That\'s about 16 rows.',
   'Cut the yarn, finish off, and you have a coaster!'
  ],
  mk:1,
  f:[['It\'s crooked, not square','The next one will be straighter. Just check for 15 in each row. A crooked coaster still holds a cup.']]
 },
 {
  i:'k',
  t:'Make a slip knot',
  s:'The first stitch on a knitting needle',
  x:'k',
  p:['Before you knit, you put all the stitches you need on the needle. The first one is this slip knot.','Use the needle size on the yarn label. If you\'re not sure, 5 mm is easy to work with.','Tighten the loop only until it still slides easily on the needle.'],
  n:[3,'Slip knot'],
  f:[['The loop is too loose','Gently pull the yarn on the ball side and it gets smaller.']]
 },
 {
  i:'l',
  t:'Cast on',
  s:'Slip on loops to make 10 stitches',
  x:'l',
  p:['This is the easiest cast-on. Make a circle with the yarn, slip it on the needle tip, and that is one stitch.','Don\'t pull too tight. The stitches should slide easily on the needle.','Your slip knot counts as one stitch.'],
  n:[9,'New stitch'],
  f:[
   ['The loop comes undone','Look at where the circle crosses. The ball side has to pass underneath. If it passes on top, the loop comes undone.'],
   ['The yarn between stitches is long','Make the circle just next to the last stitch. A little slack shows less after the first row.'],
   ['The stitches won\'t slide','They\'re too tight. Cast on over two needles held together, then pull one out to loosen them.'],
   ['A stitch fell off the needle','That\'s okay. While you\'re learning, it\'s quickest to undo it all and start from the slip knot.']
  ]
 },
 {
  i:'m',
  t:'Knit',
  s:'In, around, through and off',
  x:'m',
  p:['This is the basic knitting stitch. With just this one you can make a scarf.','Put the needle in, wrap the yarn, pull it through, and drop the old stitch. Repeat these four moves.','Knit with the yarn attached to the ball, not the short tail.'],
  n:[10,'Knit'],
  f:[
   ['I have more than 10 stitches','If the yarn goes over the needle at the start of a row, the first stitch looks like two. Keep the yarn below the needle when you start.'],
   ['The needle won\'t go into the stitch','Your stitches are too tight. Hold the yarn a little looser and form each stitch on the thick part of the needle.'],
   ['A stitch fell off the needle','Don\'t pull. Leave it still and slip the needle back into the loose loop.']
  ]
 },
 {
  i:'n',
  t:'Bind off',
  s:'Finish so it cannot unravel',
  x:'n',
  p:['Binding off keeps the stitches from coming undone when you take the needle out.','Knit 2 stitches, then lift the first one over the second. Repeat to the end.','Knit a little looser than usual so the edge does not pull in.','The pictures show fewer rows. If you knitted 10 rows, the starting tail (the short end from your very first stitch) should be at the lower left. You bind off in just the same way.'],
  n:[9,'lifted stitches'],
  f:[['The edge pulls in','Your bind-off is too tight. A needle one size bigger helps.'],['A loop fell off the needle','That is fine. Put the needle back in the loop and go on.']]
 }
];
// 실 굵기로 고르는 추천 바늘. 라벨 번호와 mm는 미국 실 협회 기준표, 호수는 일본 호수 [번호, 이름, 대바늘 mm, 대바늘 호수, 코바늘 mm, 코바늘 호수]
const NRC=[
 ['1','Very thin, sock yarn','2.25~3.25','JP 1–4','2.25~3.5','JP 3/0–6/0'],
 ['2','Thin, baby yarn','3.25~3.75','JP 4–5','3.5~4.5','JP 6/0–7.5/0'],
 ['3','Medium-thin yarn','3.75~4.5','JP 5–8','4.5~5.5','JP 7.5/0–9/0'],
 ['4','Medium-thick yarn','4.5~5.5','JP 8–11','5.5~6.5','JP 9/0 and up'],
 ['5','Thick yarn','5.5~8','JP 11 and up','6.5~9','Choose by mm'],
 ['6','Very thick yarn','8~12.75','Jumbo 8mm and up','9~15','Choose by mm']
];
const nrTb=k=>`<div class="grp"><table class="ndl nrc"><thead><tr><th>Yarn<small>Label no.</small></th>${k!=1?'<th>Needles<small>mm, Japan size</small></th>':''}${k!=0?'<th>Crochet hook<small>mm, Japan size</small></th>':''}</tr></thead><tbody>${NRC.map(r=>`<tr${r[0]=='4'&&k==0||r[0]=='3'&&k==1?' class="on"':''}><th><b>${r[1]}</b><small>No. ${r[0]}</small></th>${[[2,3],[4,5]].filter((_,i)=>k==2||k==i).map(([a,b])=>`<td>${r[a]}<small>${r[b]}</small></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const nrBox=k=>`<h3>Suggested needle sizes</h3><p class="muted">${k?'For your first try, medium-thin yarn and a 5mm hook are easy to hold.':'For your first try, medium-thick yarn and 5mm needles are easy to hold.'} If the yarn label gives a needle size, follow that first.</p>${nrTb(k)}<p class="muted nrn">Size numbers vary a little by country and brand. Check the mm when you buy.</p>`;
let ED={i:0,c:0};
const edN=()=>EDU.filter(e=>S.edu?.[e.i]).length,edC=()=>Math.max(edN(),S.edc||0);
// 수업 묶음: 짧은 이름, 제목, 들어 있는 것, 몇 번째 수업부터 몇 개, 그림. 배우는 순서는 그대로 이어진다
const EDC=[
 ['Start','Getting ready','First loop, holding yarn',0,2,'M6 18L16.500 7.500a2.300 2.300 0 1 1 3 3L18 9M4 20l2-2'],
 ['Basic','Basic stitches','Chain, single crochet',2,3,'M6 6l12 12M18 6L6 18'],
 ['Tall','Tall stitches','Half double, double crochet',5,2,'M6 5h12M12 5v15M8.500 14.500l7-4'],
 ['Finish','Finishing and joining','Hiding ends, slip stitch',7,2,'M12 6a6 6 0 1 0 5.500 3.600M12 3v6'],
 ['Projects','First project','Square coaster',9,1,'M5 5h14v14H5zM5 9.700h14M5 14.300h14'],
 ['Needles','Start knitting','Casting on, knit stitch, binding off',10,4,'M5 5l13 14M19 5L6 19M3.500 6.500l3-3M20.500 6.500l-3-3']
];
const edRow=(e,i)=>{
 const ok=S.edu?.[e.i];
 return`<button class="gr" data-a="edGo" data-id="${i}"><i class="edn${ok?' ok':''}">${ok?'<svg viewBox="0 0 24 24" aria-label="Done"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>':i+1}</i><span><b>${e.t}</b><small>${e.s}</small></span><em class="edh" data-t="${e.i}" hidden></em></button>`
};
// 위에서 종류를 고르면 아래에는 그 종류의 수업만 보인다
// 다섯 묶음을 같은 자리에 겹쳐 두어서, 무엇을 골라도 창 높이와 탭 위치가 그대로다
const edTb=i=>{
 const g=EDC.findIndex(c=>i>=c[3]&&i<c[3]+c[4]),ok=(f,c)=>EDU.slice(f,f+c).filter(e=>S.edu?.[e.i]).length;
 return`<div class="edk" role="tablist" aria-label="Lesson types">${EDC.map(([n,,,f,c,q],j)=>`<button role="tab" aria-selected="${j==g}" data-a="edTab" data-id="${j}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ok(f,c)==c?'M5 12.500l4.500 4.500L19 7.500':q}"/></svg>${n}</button>`).join('')}</div><div class="edw">${EDC.map(([,t,,f,c],j)=>`<div role="tabpanel" class="${j==g?'on':''}"><div class="edq"><h3>${t}</h3><small>${ok(f,c)==c?'I\'ve learned it all':`${ok(f,c)}/${c}`}</small></div><div class="grp edl">${EDU.slice(f,f+c).map((e,x)=>edRow(e,f+x)).join('')}</div></div>`).join('')}</div>`
};
function eduSheet(){
 const n=edN(),nw=edNow(),nx=nw>=0?nw:EDU.findIndex(e=>!S.edu?.[e.i]);
 smk('edu',eduSheet),sheet(`<h2>Coco's Class</h2><p class="muted">New to crochet? Follow the lessons in order and you'll finish a coaster. For knitting, you learn casting on and the knit stitch. ${n?`You've finished ${n} of ${EDU.length} lessons.`:''}</p><p id="hpm" class="hpm" hidden></p>${nx>=0?`<button class="btn main wd" data-a="edGo" data-id="${nx}">${nw>=0?`<small>${edNowT(nw)}</small>Keep learning`:'Start from the beginning'}</button>`:''}<div id="edt">${edTb(ED.v?ED.i:Math.max(0,nx))}</div>`);
 hpSum()
}
const edPr=()=>{
 const[n,t]=EDU[ED.i].n;
 return ED.c>=n?`<b>${t}: ${n} done!</b><small>Well done</small>`:`<b>${t} ${ED.c}/${n}</b><small>Tap each time you make one. The back of your hand works too</small>`
};
// 한 칸씩 따라 하기: 글 하나, 그림 하나, 다음 단추 하나. 저절로 넘어가지 않고 기다린다
const ST={e:-1,k:0,L:[]};
let STM={};
try{STM=JSON.parse(localStorage.getItem('tteu-st'))||{}}catch(e){}const stQ=()=>(/data-q="(\w+)"/.exec(ST.L[ST.k]?.[1]||'')||[])[1]||'',stSv=()=>{const i=EDU[ED.i].i;ST.k?STM[i]=[ST.k,stQ()]:delete STM[i];try{localStorage.setItem('tteu-st',JSON.stringify(STM))}catch(e){}};
const WYQ={
 'tm17c':[['Why move the yarn to the back?','A knit stitch pulls the yarn at the back through to the front. If the yarn is in front, the stitch looks different or you gain one']],
 'te2y':[['Why does the yarn end up in front?','It depends on which way you turned the piece. Either way is fine, as long as the yarn is at the back before you start']],
 'tf2y':[['Why does the yarn end up in front?','It depends on which way you turned the piece. Either way is fine, as long as the yarn is at the back before you start']],
 'tg2y':[['Why does the yarn end up in front?','It depends on which way you turned the piece. Either way is fine, as long as the yarn is at the back before you start']],
 'tb1':[['Why start with a knot?','You need one loop on the hook before you can make the first stitch. This knot changes size when you pull, so you can fit it to the hook']],
 'tb2':[['Why does the ball side go on top?','Cross it the other way and no knot forms. It just comes undone when you pull']],
 'ta1':[['Can\'t I use the short end?','The short end runs out fast. Work with the long yarn that leads to the ball. You\'ll hide the short end at the very end']],
 'ta2':[['Why pinch the knot?','It keeps the knot from riding up when the hook pulls the yarn']],
 'ta3':[['Why hang the yarn on my finger?','Holding the yarn tight with your finger makes it easy for the hook to grab. If it sags, the hook misses it']],
 'ta4a':[['Why move it in front of the yarn?','That way the yarn comes over from behind the hook and catches by itself. Wrapping the other way twists the stitch']],
 'tc2':[['Why start with chains?','In crochet you put the hook into a stitch, but at the start there is no stitch to put it into. So you make a place for it first']],
 'tc7':[['Why not count the loop on the hook?','That stitch isn\'t finished yet. One more pull through completes a V. The knot at the end is where you tied on, so it isn\'t a chain']],
 'td1a':[['Why make 11 chains?','For 10 stitches, you make 1 extra chain as a post. That\'s 11']],
 'td1':[['Why insert into the second chain?','The first chain is a post, as tall as one single crochet. Work into it and the edge is too short and gets squashed']],
 'td1x':[['Why does the loop cross in an X?','When you tip the hook forward, the loops turn along with it. It is not a mistake. They untwist by themselves when you pull the yarn through']],
 'td1y':[['Why only the top strand?','Chains are thin, so one strand is enough. It\'s the easiest way at first. From the next row you go under two strands']],
 'td5':[['Why yarn over twice?','The first one pulls up a new stitch. The second one joins the 2 loops into one. Then the stitch is complete']],
 'te1c':[['Why make 1 chain first?','The new row sits one step higher. The 1 chain is the step up to that height. Skip it and the edge gets squashed']],
 'te1':[['Why turn it over?','Crochet goes only from right to left. At the end of a row you are at the left edge. When you turn the work, that edge becomes the right edge again, so you can keep going']],
 'te2':[['Why go under both strands?','The V on top of a stitch is two strands of yarn. Catch both and the work is strong and even. Catch only one and you get a ridged pattern']],
 'te2x':[['Why does the loop cross in an X?','When you tip the hook forward, the loops turn along with it. It is not a mistake. They untwist by themselves when you pull the yarn through']],
 'te4':[['Why yarn over twice?','The first one pulls up a new stitch. The second one joins the 2 loops into one. Then the stitch is complete']],
 'te5n':[['Why not work into the 1 chain?','That chain only gives height, so it doesn\'t count as a stitch. Work into it and you gain a stitch and the side goes crooked']],
 'tf1c':[['Why make 2 chains?','Half double crochet is taller than single crochet, so you need one more step up']],
 'tf1':[['Why turn it over?','Crochet goes only from right to left. At the end of a row you are at the left edge. When you turn the work, that edge becomes the right edge again, so you can keep going']],
 'tf2s':[['Why wrap the yarn first?','The wrapped yarn becomes one extra loop on the hook. That makes the stitch taller. It\'s the only thing that differs from the start of single crochet']],
 'tf2x':[['Why does the loop cross in an X?','When you tip the hook forward, the loops turn along with it. It is not a mistake. They untwist by themselves when you pull the yarn through']],
 'tf3':[['How is it different from single crochet?','Single crochet has 2 loops here, half double crochet has 3. The yarn you wrapped first is the extra loop. Both pull through all the loops at once']],
 'tf4':[['Why pull through 3 loops at once?','Pull through all at once and it is a half double crochet. Pull through in parts and it is a double crochet. The more parts, the taller the stitch']],
 'tf5n':[['My book counts the 2 chains as a stitch','Some books do. Then you skip the first stitch and start with the second. In this lesson you don\'t count them and start with the first stitch. If you have a pattern, follow the pattern']],
 'tq3':[['How is it different from half double crochet?','Up to here it is the same as half double crochet, with 3 loops too. Only the pulling through is different. Half double crochet goes through all 3 at once. Double crochet goes through 2 at a time, twice, like single crochet']],
 'tg4':[['Why go through 2 at a time?','Each extra yarn over makes the stitch one step taller. That\'s why it\'s taller than half double crochet']],
 'tg6':[['Why is it called double crochet?','In the US, it\'s double crochet: you wrap once before you start. Wrap twice and it\'s treble crochet. UK patterns call this same stitch treble']],
 'tg6n':[['My book says 3 chains','That\'s the way where you make 3 and count them as a stitch. Making 2 and not counting them, like in this lesson, leaves a smaller gap at the edge. If you have a pattern, follow the pattern']],
 'th1':[['Why insert into the very first chain?','Joining the start and the end makes a ring. Hats and round coasters start this way']],
 'th4':[['Why pull through all at once?','You only want to join, without adding height. One more yarn over makes it a single crochet and leaves a bump']],
 'ti1a':[['Why keep a whole hand\'s length?','If it\'s short, it\'s hard to thread the needle, and the hidden end soon works loose']],
 'tj1a':[['Why keep a whole hand\'s length?','If it\'s short, it\'s hard to thread the needle, and the hidden end soon works loose']],
 'ti2b':[['Why pull the yarn all the way out?','The yarn end closes the loop. If the loop stays open, one tug unravels your work']],
 'tj1e':[['Why pull the yarn all the way out?','The yarn end closes the loop. If the loop stays open, one tug unravels your work']],
 'ti6a':[['Why go through twice, changing direction?','Hidden in one direction only, it slides out with use. Going back the other way locks it in']],
 'tj1l':[['Why go through twice, changing direction?','Hidden in one direction only, it slides out with use. Going back the other way locks it in']],
 'tj1':[['Why 16 chains?','15 single crochet plus 1 chain for the step up']],
 'tj2a':[['Why count every row?','It\'s easy to miss the last stitch in a row. If you have 15, the sides stay straight']],
 'tm18':[['How long should a scarf be?','There is no set number of rows. Knit until it wraps once around your neck and hangs down in front. About as long as you are tall is plenty']],
 'tn19':[['Why only once here?','This is a practice piece, so once is enough. For a scarf you want to keep, turn around and go through once more, as in the finishing lesson. That keeps the yarn from slipping out']],
 'tq2s':[['Why wrap the yarn first?','The wrapped yarn becomes one extra loop on the hook. That makes the stitch taller. It\'s the only thing that differs from the start of single crochet']],
 'tq2x':[['Why does the loop cross in an X?','When you tip the hook forward, the loops turn along with it. It is not a mistake. They untwist by themselves when you pull the yarn through']]
},
WYL={
 'k':[['Why not pull it tight?','Too tight and the needle won\'t fit in on the next row. If it slides on the needle, it\'s just enough']],
 'l':[
  ['Why make all the stitches first?','With needles, a whole row of stitches stays on the needle as you knit. So you first put on as many as the width needs'],
  ['Why cross the circle before slipping it on?','The yarn has to cross once for the loop to grip the needle. Just draped over, it slides off']
 ],
 'm':[
  ['Why keep the yarn behind the needle?','A knit stitch pulls the yarn at the back through to the front. If the yarn is in front, the stitch looks different or you gain one'],
  ['Won\'t it unravel if I drop the old stitch?','The new loop passes through the old loop and holds it. So it\'s safe to drop']
 ],
 'n':[['Why lift one stitch over another?','Each stitch holds the one before it. That way nothing unravels when you take the needle out'],['Why work loosely?','If it\'s tight, the edge pulls in and the piece narrows at the top']]
};
// 왼손 뜨기는 그림이 거꾸로라 글의 왼쪽 오른쪽도 바꾼다
const LR=t=>!S.opt.lf?t:LANG=='en'?t.replace(/\b(left|right)\b/gi,m=>({left:'right',Left:'Right',right:'left',Right:'Left'})[m]||m):LANG=='ja'?t.replace(/[左右]/g,m=>m=='左'?'右':'左'):t.replace(/\uc67c(?=\ucabd|\uc190(?!\uc7a1))|\uc624\ub978(?=\ucabd|\uc190(?!\uc7a1))/g,m=>m[1]?'\uc67c':'\uc624\ub978');
const wqId=g=>/data-q="(\w+)"/.exec(g)?.[1],
wqAll=()=>{
 const e=EDU[ED.i],o=[],s={};
 (e.k!=null||e.x?CR.L||[]:[]).forEach(([,g])=>(WYQ[wqId(g)]||[]).forEach(x=>s[x[0]]||(s[x[0]]=o.push(x))));
 (WYL[e.i]||[]).forEach(x=>o.push(x));
 return o
},
// 고리 수와 빼는 법 비교: 긴뜨기 수업에는 두 줄, 한길긴뜨기 수업에는 세 줄
cmpBox=i=>i!='f'&&i!='g'?'':`<h3>Compared with the stitches before</h3><div class="grp"><table class="ndl cmp"><thead><tr><th>Name</th><th>Loops on the hook</th><th>How to pull through</th></tr></thead><tbody><tr><td>Single crochet</td><td>2</td><td>Both at once</td></tr><tr${i=='f'?' class="on"':''}><td>Half double crochet</td><td>3</td><td>All 3 at once</td></tr>${i=='g'?'<tr class="on"><td>Double crochet</td><td>3</td><td>2 at a time, twice</td></tr>':''}</tbody></table></div><p class="muted">${i=='g'?'Double crochet starts like half double crochet and pulls through 2 at a time like single crochet.</p><p class="muted">Add up the loops you pull through: single crochet 2, half double crochet 3, double crochet 4.':'Half double crochet wraps the yarn first, so it has one more loop.'}</p>`,
wqBox=()=>{
 const L=wqAll();
 return L.length?`<h3>Why do it this way?</h3><div class="wqs">${L.map(([a,b])=>`<details><summary>${LR(a)}</summary><p>${crLn(LR(b))}</p></details>`).join('')}</div>`:''
};
function stPage(){
 ST.L=xSteps();
 {const w=STM[EDU[ED.i].i];if(w&&ST.k==w[0]&&stQ()!=w[1]){const n=ST.L.findIndex(l=>w[1]&&l[1].includes('data-q="'+w[1]+'"'));ST.k=n<0?0:n}}
 ST.k=Math.min(ST.k,ST.L.length-1);
 smk('st',stPage),sheet(`<h2>${EDU[ED.i].t}</h2><div class="stb"><i><b></b></i><span></span></div><div class="sph"></div><div class="stc" data-a="stNx"><div class="stg"></div><div class="stt"><p aria-live="polite"></p><div class="stq"></div></div></div><div class="row str"><button class="btn" data-a="stPv">Back</button><button class="btn main" data-a="stNx"></button></div><div class="grp"><button type="button" class="gr swr" role="switch" aria-checked="${!!S.opt.sr}" data-a="stRd"><span>Read aloud</span><i></i></button><button type="button" class="gr swr" role="switch" aria-checked="${!!S.opt.lf}" data-a="stLf"><span>Left-handed view</span><i></i></button></div>`);
 stDraw()
}
function stDraw(){
 stSv();
 const L=ST.L,k=ST.k,q=x=>$('#sheet '+x);
 q('.stb b').style.width=(k+1)/L.length*100+'%';
 q('.stb span').textContent=k+1+'/'+L.length;
 q('.sph').innerHTML=L[k][2]||'';
 q('.stc p').innerHTML=crLn(L[k][0]);
 q('.stg').innerHTML=L[k][1];
 q('.stq').innerHTML=(WYQ[wqId(L[k][1])]||[]).map(([a])=>`<button data-a="stWy" aria-expanded="false">${LR(a)}</button><div class="stw" hidden></div>`).join('');
 q('.str [data-a=stPv]').disabled=!k;
 q('.str .main').textContent=k<L.length-1?'Next':'All done';
 {const d=$('#sheet'),R=s=>q(s).getBoundingClientRect(),V=()=>R(q('.stq button')?'.stq':'.stc p').bottom-R('.str').top+8;d.scrollTop=0;d.classList.remove('sup');let v=V();if(v>6){d.classList.add('sup');v=V()}if(v>0)d.scrollTop=Math.min(v,R('.stc').top-d.getBoundingClientRect().top-8)}
 S.opt.sr?spk(L[k][0]):spkOff()
}
Object.assign(A,{
 stWy(q,e,el){
  const d=el.nextElementSibling,on=d.hidden,w=WYQ[wqId(ST.L[ST.k][1])][0];
  d.hidden=!on;
  d.innerHTML=on?crLn(LR(w[1])):'';
  el.setAttribute('aria-expanded',on);
  hap('tick');
  on&&d.scrollIntoView({block:'nearest',behavior:'smooth'});
  if(S.opt.sr)on?spk(LR(w[1])):spkOff()
 },
 stGo(){edRs();CR.rd=0;clearTimeout(CR.tm);spkOff();ST.e=ED.i;ST.k=STM[EDU[ED.i].i]?.[0]||0;stPage()},
 stPv(){if(ST.k){ST.k--;hap('tick');S.opt.sr||fx('page');stDraw()}},
 stNx(q,ev){
  if(ev?.target?.closest?.('.stw'))return;
  if(ST.k<ST.L.length-1){ST.k++;hap('tick');S.opt.sr||fx('page');return stDraw()}
  ST.k=0;
  stSv();
  spkOff();
  hap('ok');
  edPage();
  ($('#sheet .edb')||$('#sheet [data-a=edOk]')).scrollIntoView({block:'center'})
 },
 stLf(q,e,el){S.opt.lf=S.opt.lf?0:1;save();el.setAttribute('aria-checked',!!S.opt.lf);ST.L=xSteps();stDraw()},
 stRd(q,e,el){S.opt.sr=S.opt.sr?0:1;save();el.setAttribute('aria-checked',!!S.opt.sr);stDraw()}
});
const WHY={
 b:['Crochet always starts with this one loop. It has to be on your hook before you can make the first chain','The start of every project'],
 a:['Holding the yarn taut over your index finger keeps your stitches even. A comfortable hold also means less hand pain over long sessions','Even stitches, relaxed hands'],
 i:['If you leave it, the yarn unravels. Tie it off and hide the end so it stays put for years','The end of every project'],
 j:['Using only the chain and single crochet you have learned, you finish one thing you can actually use','Your first finished piece'],
 k:['Knitting also starts with one loop. This loop becomes your first stitch','The start of every knitting project'],
 l:['Before knitting, you put stitches on the needle. The number you cast on becomes the width of your work','The first row of scarves, hats and clothes'],
 m:['The basic knitting stitch. Knit stitch alone is enough for a scarf. Unlike crochet, all the stitches stay on the needle while you work','Scarves, dishcloths, clothes'],
 n:['If you just slide the stitches off the needle, everything unravels. Close them one by one to finish','The end of every knitting project'],
 c:['Chains are the bottom row of your work. Other stitches are built on top of them. They have no height, so chains alone make a cord','First row, turning, cords and loops'],
 d:['The shortest and tightest stitch. It has almost no holes, so it makes a firm fabric','Toys, coasters, bag bottoms',0],
 e:['One row is just a cord. Turn and stack rows to make a flat square','Coasters, scarves',0],
 f:['A little taller than single crochet. It is made almost the same way. The only difference is wrapping the yarn once before going into the stitch. It grows faster and feels softer','Hats, scarves',1],
 g:['About twice as tall as single crochet. You wrap first like half double crochet, but you pull through 2 loops at a time, twice. Rows grow fast and the fabric drapes softly','Shawls, blankets, clothes',2],
 h:['A stitch with almost no height. Use it to join ends or move sideways without adding height','Joining a ring, tidying edges']
};
function whyBox(e){
 const w=WHY[e.i];
 if(!w)return'';
 let b='';
 if(w[2]!=null){
  const N=['Single crochet','Half double crochet','Double crochet'],H=[18,30,46],K=['height 1','height 1.5','height 2'];
  for(let k=0;k<3;k++){
   const x=14+k*106,on=k==w[2];
   for(let r=0;r<2;r++)for(let c=0;c<5;c++)b+=`<rect x="${x+c*17}" y="${104-(r+1)*(H[k]+3)}" width="14" height="${H[k]}" rx="7" fill="${on?'#F2B84B':'#EBDCBC'}" stroke="${on?'#8A5A1E':'#A98F63'}" stroke-width="2"/>`;
   b+=`<path d="M${x-3} 106H${x+85}" stroke="#A98F63" stroke-width="3" stroke-linecap="round"/><text x="${x+41}" y="126" text-anchor="middle" class="wyt${on?' on':''}${LANG=='en'?' sm':''}">${N[k]}</text><text x="${x+41}" y="143" text-anchor="middle" class="wyt">${K[k]}</text>`
  }
  b=`<svg viewBox="0 0 320 150" role="img" aria-label="${'Height of the three stitches after two rows each'}">${b}</svg><p class="wyc">${'Height after two rows each. Yellow is this lesson'}</p>`
 }
 return`<div class="why"><b>${'cdefgh'.includes(e.i)?'How is it different from other stitches?':'Why learn this?'}</b>${b}<p>${w[0]}</p><p class="wyu"><span>${'Used for'}</span>${w[1]}</p></div>`
}
const EDN={a:1,c:1,d:1,e:1,f:2,g:2,i:3,l:1,m:1,n:1},
EDM=['Start fresh from here','Keep what you made in the last lesson and carry straight on','Carry on over what you were making, or start with a new chain','Do this when you finish a piece'];
function edWay(){
 const i=ED.i,f=i<10?0:10,n=i<10?10:4;
 return`<nav class="edy" aria-label="Lessons in order">${EDU.slice(f,f+n).map((e,x)=>`${x?`<i${EDN[e.i]==1?' class="on"':''}></i>`:''}<button data-a="edGo" data-id="${f+x}" aria-label="${f+x+1}. ${e.t}"${f+x==i?' aria-current="step"':S.edu?.[e.i]?' class="ok"':''}>${f+x+1}</button>`).join('')}</nav><p class="edz">${EDM[EDN[EDU[i].i]||0]}</p>`
}
/* ---------- 코코 정보원: 물건별 정보 모음 ----------
   자료를 받아 화면 글만 돌려준다. 서버 부르기, 저장, 전역 상태 없음. 자료 모양은 spec.md */
const NFK=['Gear','Tips','Shops','Care'],
// 갈래마다 쓰기 창의 말: 이름 칸, 이름 예, 좋은 점 칸, 좋은 점 예, 아쉬운 점 칸, 아쉬운 점 예
NFW=[
 ['Name','e.g. ChiaoGoo','What’s good','e.g. The cable doesn’t twist','What could be better','e.g. The tips are rather sharp'],
 ['Title','e.g. How to keep track of rows','How to do it','e.g. Hang a marker every ten rows','Watch out for','e.g. Use markers that are easy to remove'],
 ['Name','e.g. the name on the sign','What’s good','e.g. You can touch the yarn before buying','What could be better','e.g. Busy on weekends'],
 ['Title','e.g. How to wash a wool sweater','How to do it','e.g. Soak in cold water, then press the water out','Watch out for','e.g. Wringing stretches it']
],
nfE=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]),
// 갈래 그림: 칭호 그림(ttlIc)과 같은 선과 색
nfIc=k=>{
 const O='#6B4636',s=(d,w=2,c=O)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,f=(d,c)=>`<path d="${d}" fill="${c}" stroke="${O}" stroke-width="2" stroke-linejoin="round"/>`;
 return`<svg viewBox="0 0 32 32" aria-hidden="true">${[
  // 물건: 바늘 두 자루가 꽂힌 실뭉치
  ()=>s('M6 4L20 24M26 4L12 24',4.8)+s('M6 4L20 24M26 4L12 24',2,'#E6BE8E')+`<circle cx="6" cy="4" r="2.600" fill="#F2C25B" stroke="${O}" stroke-width="1.700"/><circle cx="26" cy="4" r="2.600" fill="#F2C25B" stroke="${O}" stroke-width="1.700"/><circle cx="16" cy="19.500" r="9.500" fill="#C4A8DA" stroke="${O}" stroke-width="2"/>`+s('M8.500 17Q15 10.500 22.500 14.500M8 22Q15 14.500 25 19M12.500 27.500Q14.500 21 24.500 23',1.7),
  // 뜨는 요령: 반짝 켜진 전구
  ()=>s('M16 1.800V3.500M4 6L5.500 7.200M28 6L26.500 7.200M2.500 15H4.300M29.500 15H27.700',2)+f('M12 23Q12 20.500 9.700 18.500A8.300 8.300 0 1 1 22.300 18.500Q20 20.500 20 23Z','#F2C25B')+f('M12 23H20V26.500Q20 29.500 16 29.500T12 26.500Z','#FFF1DC')+s('M13.500 14.500L16 17L18.500 14.500M16 17V22',1.6),
  // 파는 곳: 차양 달린 가게
  ()=>f('M6 14H26V28H6Z','#FFF1DC')+f('M6 5H26L29 13Q27 17 23.500 14.500Q20 17.500 16 14.500Q12 17.500 8.500 14.500Q5 17 3 13Z','#EE93A6')+f('M17.500 19.500H23V28H17.500Z','#E6BE8E')+`<circle cx="11.700" cy="22.500" r="3" fill="#9CC4DE" stroke="${O}" stroke-width="1.700"/>`,
  // 빨래·보관: 물 담긴 대야와 비눗방울
  ()=>`<circle cx="10" cy="7.500" r="3.700" fill="#FFFDF6" stroke="${O}" stroke-width="1.800"/><circle cx="19" cy="4.800" r="2.600" fill="#FFFDF6" stroke="${O}" stroke-width="1.700"/><circle cx="23.500" cy="10.300" r="2.300" fill="#FFFDF6" stroke="${O}" stroke-width="1.600"/>`+f('M5 16H27L24.500 28H7.500Z','#9CC4DE')+f('M3 14H29V18.500H3Z','#D3E7F2')+s('M10.500 23.500Q13.200 21.500 16 23.500T21.500 23.500',1.7)
 ][k]()}</svg>`
},
nfSq=s=>String(s||'').normalize('NFC').toLowerCase().replace(/[\s·.,_\-]/g,''),
// 같은 이름인지 볼 때: 빈칸·점·크고 작은 글자는 무시한다. 파는 곳은 어디인지까지 같아야 같은 가게
nfKey=q=>q.k+'|'+nfSq(q.nm)+(q.k==2?'|'+nfSq(q.ar):''),
/* 정보들을 물건으로 묶는다. 정보 목록 l 은 새것 먼저. 카드 순서는 새 정보가 들어온 차례(순위 아님)
   대표 한 줄은 도움이 많이 된 것, 같으면 새것 */
nfGroup=l=>{
 const M=new Map();
 for(const q of l){const i=nfKey(q);M.has(i)?M.get(i).l.push(q):M.set(i,{i,k:q.k,nm:q.nm,ar:q.ar||'',l:[q]})}
 return[...M.values()].map(g=>({...g,top:g.l.reduce((a,q)=>q.th>a.th?q:a),ph:g.l.find(q=>q.ph)}))
},
// 탭(k: '' 또는 0~3)과 찾는 말로 거른다. 이름, 동네, 좋은 점, 아쉬운 점에서 찾는다
nfFind=(G,k,s)=>{const w=nfSq(s);return G.filter(g=>(k===''||g.k==k)&&(!w||nfSq(g.nm+g.ar).includes(w)||g.l.some(q=>nfSq(q.x).includes(w)||nfSq(q.y).includes(w))))},

/* ---------- 첫 화면 ---------- */
nfCard=(g,c)=>`<button type="button" class="nfc" data-a="nfOne" data-id="${nfE(g.i)}"><span class="nfi k${g.k}">${g.ph&&c.ph?`<img src="${nfE(c.ph(g.ph))}" alt="" loading="lazy">`:nfIc(g.k)}</span><span class="nft"><b>${nfE(g.nm)}</b>${g.ar?`<small>${nfE(g.ar)}</small>`:''}<span class="nfx">${nfE(g.top.x)}</span><small>Notes: ${g.l.length}</small></span></button>`,
nfAskL=()=>`<button type="button" class="nfq" data-a="nfAsk"><span>Stuck? Look it up in pictures at <b>Coco’s Classroom</b></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>`,
// 목록 부분만(#nfl 안). 찾기 칸에 글자를 칠 때는 이것만 다시 그린다
nfRows=(G,o,c={})=>{
 const l=nfFind(G,o.k,o.s);
 return l.length?l.map(g=>nfCard(g,c)).join('')+(o.more?'<button type="button" class="btn wd nfm" data-a="nfMore">See more</button>':''):nfEmpty(o,c)
},
// o={k:탭,s:찾는 말,more:더 있음}
nfList=(G,o,c={})=>`<h2>Coco's Info Desk</h2><p class="muted nfp">Knitting notes from people who’ve tried it.</p><div class="ezt nftb" role="tablist" aria-label="Type">${['',0,1,2,3].map(k=>`<button type="button" role="tab" data-a="nfTab" data-id="${k}" aria-selected="${k===o.k}">${k===''?'All':NFK[k]}</button>`).join('')}</div><label class="srch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.500 15.500L21 21"/></svg><input id="nfs" type="search" enterkeyhint="search" maxlength="30" value="${nfE(o.s)}" placeholder="Search gear, tips and shops" aria-label="Search notes" autocomplete="off"></label><div id="nfl">${nfRows(G,o,c)}</div>${nfAskL()}<div class="nfft"><button type="button" class="btn main wd" data-a="nfNew">Write a note</button></div>`,

/* ---------- 빈 화면 ---------- */
nfEmpty=(o,c={})=>{
 const s=String(o.s||'').trim(),
 [h,p]=s?[`No notes for “${nfE(s)}” yet`,'Try a shorter name.']:{
  '':['No notes yet','Write the first note about something you liked or a tip you found.'],
  0:['Waiting for notes on gear','Is there a needle, yarn or tool you enjoyed using?'],
  1:['Waiting for the first tip','Do you know a trick that made knitting easier?'],
  2:['Waiting for a good shop','Is there a shop you’d go back to for yarn or needles?'],
  3:['Waiting for care tips','Do you know a good way to wash or store knits?']
 }[o.k];
 return`<div class="nfe"><span class="nfco">${s||o.k===''?c.coco||'':nfIc(o.k)}</span><b>${h}</b><p>${p}</p></div>`
},

/* ---------- 물건 화면: 그 물건의 정보 줄들 ---------- */
// c.rp: 내가 이미 신고한 줄 번호 Set
nfRow=(q,c={})=>`<article class="nfr" data-i="${nfE(q.i)}"><p class="nfg"><i>${NFW[q.k][2]}</i>${nfE(q.x)}</p>${q.y?`<p class="nfg no"><i>${NFW[q.k][4]}</i>${nfE(q.y)}</p>`:''}${q.ph&&c.ph?`<img class="nfph" src="${nfE(c.ph(q))}" alt="Photo of ${nfE(q.nm)}" loading="lazy">`:''}${q.cc?'<div class="nfw"><small>Common knitting know-how, gathered by Coco</small></div></article>':`<div class="nfw"><b>${nfE(q.n)}</b>${q.tt&&c.tag?c.tag(q.tt):''}${c.ago?`<small>${c.ago(q.t)}</small>`:''}</div><div class="nfb">${q.my?`<span class="nfth">Helpful ${q.th}</span>`:`<button type="button" class="btn" data-a="nfTh" data-id="${nfE(q.i)}" aria-pressed="${!!q.ty}">Helpful ${q.th}</button>`}${q.my?`<button type="button" class="nfz" data-a="nfDel" data-id="${nfE(q.i)}">Delete</button>`:c.rp?.has(q.i)?'<button type="button" class="nfz" disabled>Reported</button>':`<button type="button" class="nfz" data-a="nfRep" data-id="${nfE(q.i)}">Report</button>`}</div></article>`}`,
nfItem=(g,c={})=>`<button type="button" class="lkb" data-a="nfBack">Back to the list</button><div class="nfh"><span class="nfi k${g.k}">${nfIc(g.k)}</span><div><small>${NFK[g.k]}${g.ar?`, ${nfE(g.ar)}`:''}</small><h2>${nfE(g.nm)}</h2></div></div>${g.l.map(q=>nfRow(q,c)).join('')}<button type="button" class="btn wd nfm" data-a="nfNew" data-id="${nfE(g.i)}">${['Add a note about this item','Add to this tip','Add a note about this shop','Add to this method'][g.k]}</button>`,

/* ---------- 쓰기 창 ---------- */
// f={k,nm,ar,x,y}. 갈래를 바꾸면 #nff 안만 다시 그린다(적은 글은 f 로 넘겨 그대로 둔다)
nfField=(id,t,ph,v,m,o,rows)=>`<div class="nfd"><label class="fl" for="${id}"><span>${t}${o?' <em>optional</em>':''}</span>${rows?`<small id="${id}c">${String(v||'').length}/${m}</small>`:''}</label>${rows?`<textarea id="${id}" class="bta" maxlength="${m}" rows="${rows}" placeholder="${ph}">${nfE(v)}</textarea>`:`<input id="${id}" class="bta" maxlength="${m}" value="${nfE(v)}" placeholder="${ph}" autocomplete="off">`}<p class="nfer" id="${id}e" role="alert" hidden></p></div>`,
nfFields=f=>{const w=NFW[f.k];return nfField('nfnm',w[0],w[1],f.nm,30)+'<div id="nfsg"></div>'+(f.k==2?nfField('nfar','Where is it?','e.g. Brooklyn, New York, or online',f.ar,20):'')+nfField('nfx',w[2],w[3],f.x,120,0,2)+nfField('nfy',w[4],w[5],f.y,120,1,2)},
// 이름을 치는 동안 이미 있는 이름을 보여 준다(같은 물건이 둘로 갈라지지 않게). 누르면 그 이름이 들어간다
nfSug=(G,k,s)=>{const w=nfSq(s),l=w?G.filter(g=>g.k==k&&nfSq(g.nm).includes(w)&&g.nm!=s).slice(0,3):[];return l.length?`<div class="nfsg"><small>Already listed</small>${l.map(g=>`<button type="button" data-a="nfPick" data-id="${nfE(g.i)}">${nfE(g.nm)}${g.ar?`<small>${nfE(g.ar)}</small>`:''}</button>`).join('')}</div>`:''},
nfWrite=(f,c={})=>`<h2>Write a note</h2><div class="nfks" role="radiogroup" aria-label="Type">${NFK.map((t,k)=>`<button type="button" role="radio" data-a="nfKd" data-id="${k}" aria-checked="${k==f.k}">${nfIc(k)}<span>${t}</span></button>`).join('')}</div><div id="nff">${nfFields(f)}</div><div class="fl"><span>Photo <em>optional</em></span></div><button type="button" class="phk sm" data-a="nfPh">${c.phi||''}Add a photo</button><p class="nt">Only write about things you’ve used or places you’ve been. Coco checks notes before they’re posted.</p><button type="button" class="btn main wd" data-a="nfPut">Post</button>`,
/* 올리기 전 살펴보기. 괜찮으면 null, 아니면 [칸 id, 알릴 말]
   묻는 글은 막힌 단으로 보낸다. 마지막 판단은 서버가 같은 규칙으로 다시 한다 */
nfCheck=f=>{
 const t=s=>String(s||'').trim(),q=/[?？]|(나요|인가요|한가요|은가요|을까요|할까요|될까요|알려\s*주세요|추천해?\s*주세요|도와\s*주세요|궁금해요)[\s.!~ㅠㅜ]*$/;
 if(t(f.nm).length<2)return['nfnm',f.k%2?'Please enter a title':'Please enter a name'];
 if(f.k==2&&!t(f.ar))return['nfar','Please write where it is. If it’s online, write “online”'];
 if(t(f.x).length<5)return['nfx',f.k%2?'Please explain a little more':'Please write a little more about what was good'];
 for(const[i,v]of[['nfnm',f.nm],['nfx',f.x],['nfy',f.y]])if(q.test(t(v)))return[i,'This looks like a question. This place is for sharing what you’ve tried'];
 return null
},

/* ---------- 칭호 안내: 아직 중급 뜨개인이 아닐 때 ---------- */
// p={edu,eduN,day,row,next}. day 는 들른 날을 모두 합친 수. c.big: 크게 그린 증표 글(ttlHd('mid')), c.ic: 칭호 그림 함수(ttlIc)
nfGate=(p,c={})=>{
 const N=n=>Number(n).toLocaleString('en-US'),
 L=[['eduall','Finish every lesson',p.edu,p.eduN,(n,m)=>`Now ${n} of ${m}`],['steady','Visit on 15 days in total',p.day,15,n=>`Breaks are fine. Now ${n}`],['r1000','Knit 1,000 rows in total',p.row,1000,n=>`Now ${n}`]].map(q=>[...q,Math.min(1,q[2]/q[3]||0)]),
 best=Math.max(...L.map(q=>q[5]));
 return`<h2>Write a note</h2><div class="nfbg"><span class="nftg"><i>${c.big||''}</i><b>Seasoned Knitter</b></span><p>Earn this title to write notes here.</p></div><h3 class="nfg1">You only need one of these three</h3><ul class="nfgl">${L.map(([k,t,n,m,w,r])=>`<li><span class="nfgi">${c.ic?c.ic(k):''}</span><div><p><b>${t}</b>${best>0&&r==best?'<em>Closest</em>':''}</p><i class="nfbar" aria-hidden="true">${n>0?`<i style="width:${(r*100).toFixed(1)}%"></i>`:''}</i><small>${w(N(Math.min(n,m)),N(m))}</small></div></li>`).join('')}</ul><button type="button" class="btn main wd" data-a="nfEdu">${p.edu<p.eduN&&p.next?`<small>Next lesson: ${nfE(p.next)}</small>`:''}${p.edu?'Continue lessons':'Start the first lesson'}</button><button type="button" class="btn wd" data-a="nfBack">Read the notes</button>`
};
// 코코가 정리한 기본 정보(서버에 없음). 사람이 적은 정보 뒤에 붙는다. 파는 곳은 사람이 가 본 곳만 받으려고 비워 둔다
const NFB=[[0,'Bamboo needles','They grip the yarn, so stitches rarely slip off. Good for beginners and slick yarn.','Thin ones can snap if you push hard.'],
[0,'Metal needles','Yarn glides easily, so you can knit fast, and even thin ones are strong.','Stitches can slide off with slick yarn.'],
[0,'Circular needles','Knit round hats or flat scarves. The cable holds the weight of big projects.','For knitting in the round, the needle must be shorter than the project’s circumference.'],
[0,'Wool yarn','Stretchy, springy and warm, so it’s easy to knit with.','It may shrink in the washing machine. Check the label first.'],
[0,'Cotton yarn','Cool to wear with crisp stitches. Good for summer tops and dishcloths.','It hardly stretches, so it can feel stiff at first.'],
[0,'Acrylic yarn','Usually inexpensive and easy to wash, so it’s great for practice.','It can pill over time.'],
[1,'Counting a long cast-on','Hang a marker every 20 stitches, then just count between markers.','Count once more as you take the markers off on the first row.'],
[1,'Undoing less after a mistake','Thread a different-colored yarn through a row you know is right. If you slip up, undo only to there.','Don’t knit the extra yarn into your work.'],
[1,'Straightening a curly cable','Dip only the cable in hot water for a few seconds, then hold it straight as it cools.','Too long can damage the cable. Keep wooden tips dry and mind your fingers.'],
[1,'Measuring gauge that matches','Knit a swatch larger than 10 cm, wash and dry it like the finished piece, then measure.','Measure the middle, since edge stitches are looser.'],
[1,'Keeping the color even','Buy all you need at once, with the same dye lot number on the label.','If the numbers differ, switch between the two every two rows.'],
[1,'Choosing your first yarn','Pick a light-colored, smooth, slightly thick yarn. The stitches are easy to see.','Stitches are hard to see in black or fuzzy yarn.'],
[3,'Washing wool knits','Soak about 10 minutes in cool water with wool detergent, then press the water out.','Don’t wring or rub hard. It can stretch or shrink.'],
[3,'Drying knits','Roll it in a dry towel to take out water, then shape it and dry it flat.','Hanging it wet stretches the shoulders.'],
[3,'Storing knits','Wash it, dry it all the way through, then fold and keep it somewhere cool and dry.','Leaving it on a hanger for long stretches it.']].map(([k,nm,x,y],i)=>({i:'c'+i,k,nm,ar:'',x,y,n:'Coco',w:'',th:0,t:0,cc:1}));
// 장면이 늘어도 멈춘 그림을 찾아 번호를 센다
const stmNo=e=>{const w=STM[e.i],n=(NEWT[e.x||'bchdfg'[e.k]]||[]).findIndex(s=>s[1]==w[1]);return(n<0?w[0]:n)+1};
// 배우던 수업: 하다 만 수업, 없으면 마친 수업 다음. 시작한 적이 없으면 -1
const edNow=()=>{let r=-1;EDU.forEach((e,i)=>{if(STM[e.i]&&!S.edu?.[e.i])r=i});return r>=0?r:edN()?EDU.findIndex(e=>!S.edu?.[e.i]):-1},
edNowT=i=>`${EDU[i].t}${STM[EDU[i].i]?`, picture ${stmNo(EDU[i])}`:''}`,
edCard=()=>{const i=edNow();return`<button class="hmc" style="margin-top:16px" data-a="${i<0?'edu':'edGo'}"${i<0?'':` data-id="${i}"`}><span class="hmi"><svg class="hf" viewBox="-24 -24 48 48" aria-hidden="true">${ball('#E0A83C',18,[],{s:1})}</svg></span><span class="hmt"><b>${i<0?'Learn to crochet and knit':'Keep learning'}</b><small>${i<0?'Follow the pictures one step at a time':edNowT(i)}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`};
function edPage(){
 ED.t||=Date.now();
 spkOff();
 const e=EDU[ED.i],last=ED.i==EDU.length-1||e.mk;
 CR.rd=0;
 clearTimeout(CR.tm);
 CR.x=e.x||'';
 if(e.k!=null)CR.k=e.k;
 smk('ed',edPage),sheet(`<h2>${e.t}</h2><p class="muted">Lesson ${ED.i+1}. ${e.s}</p>${edWay()}${whyBox(e)}${e.k!=null||e.x?`<button class="btn main wd" data-a="stGo">${STM[e.i]?`<small>From step ${stmNo(e)}</small>Continue step by step`:'Follow step by step'}</button>`:''}<ol class="edo">${e.p.map(t=>`<li>${LR(t)}</li>`).join('')}</ol>${cmpBox(e.i)}<button class="btn wd" data-a="edRd">Listen</button>${e.i=='b'?nrBox(1):e.i=='k'?nrBox(0):''}${e.k!=null||e.x?`<h3>Follow the pictures</h3>${crBox()}`:''}${e.n?`<h3>Practice</h3><button class="edb" data-a="edCnt" aria-live="polite">${edPr()}</button>`:''}${wqBox()}<h3>Coco's answers</h3>${e.f.map(([a,b])=>`<div class="edf"><b>${LR(a)}</b><p>${LR(b)}</p></div>`).join('')}${hpBox(e.i)}${e.mk?'<button class="btn main wd" data-a="edMk">Start the coaster</button>':''}${last?`<div class="row"><button class="btn" data-a="edu">All lessons</button><button class="btn${e.mk?'':' main'}" data-a="edOk">I've learned it all</button></div>`:`<button class="btn main wd" data-a="edOk"><small>Next lesson</small>${EDU[ED.i+1].t}</button><button class="btn wd" data-a="edu">All lessons</button>`}`)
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
  el.textContent='Stop';
  el.classList.add('stk');
  edRn(0)
 },
 edCnt(q,e,el){const n=EDU[ED.i].n[0];if(ED.c>=n)return;ED.c++;el.innerHTML=edPr();el.classList.toggle('ok',ED.c>=n);hap(ED.c>=n?'win':'row')},
 edOk(){
  const gift=edFin(EDU[ED.i].i);
  save();
  hap('ok');fx('win');
  if(gift)setTimeout(()=>toast(`New furniture for your room: ${gift}`),ED.i<EDU.length-1&&!EDU[ED.i].mk?0:2600);
  if(ED.i<EDU.length-1&&!EDU[ED.i].mk){spkOff();ED={i:ED.i+1,c:0,v:1};edPage();$('#sheet .in,#sheet')?.scrollTo?.(0,0)}else{toast(EDU[ED.i].mk?'You\'re a crocheter now!':'Now you can knit!');eduSheet()}
 },
 edMk(){
  const nw=!S.edu?.j,gift=edFin('j');
  const p={
   id:uid(),
   kind:'coaster',
   ed:1,
   name:'My first coaster',
   rows:0,
   goal:16,
   unit:'row',
   rep:0,
   sec:0,
   status:'ing',
   color:'#E8B25C',
   mix:[],
   needle:'',
   note:'Make 16 chains, then 15 single crochet starting in the second chain from the hook. At the end of each row, chain 1 and turn.',
   marks:[[1,'Chain 1 and turn. 15 in every row'],[5,'Count that you have 15 stitches'],[10,'Count that you have 15 stitches'],[16,'Leave a hand span of yarn, cut, and finish off']].map(([row,text])=>({id:uid(),row,text})),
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
  toast(nw?'You\'re a crocheter now! Start with 16 chains':'Start with 16 chains!');
  if(gift)setTimeout(()=>toast(`New furniture for your room: ${gift}`),2600)
 }
});
/* ---------- 코코 정보원: 해 본 사람이 알려 주는 뜨개 정보. 읽기는 누구나, 적기는 중급 뜨개인만 ---------- */
// q 지금 신고·고마워요를 누르는 글(퀴즈도 쓴다)
const BD={q:null},NF={k:'',s:'',l:null,n:20,g:'',f:null,b:null,own:0};
const bdErr=(x,el)=>{
 if(el)el.disabled=false;
 const m=x.message;
 toast(cocoNo(m,x.n,x.d)||(m=='slow'&&x.d?'You can post up to five quizzes a day. Please post more tomorrow':m=='slow'?'Please try again in a little while':m=='ttl'?'You need the Seasoned Knitter title to write here':m=='ask'?'This looks like a question. This place is for sharing what you’ve tried':m=='none'?'This post was deleted':m=='full'?'This post can\'t take more replies':'That didn\'t work. Please check your connection'))
};

const nfC=()=>({ph:q=>`${API}boardph?i=${q.i}`,ago:agoT,tag:k=>TTL[k]?ttlTag(k):'',ic:ttlIc,big:ttlHd('mid'),coco:coS(),phi:PHI,rp:new Set([...RPD].filter(k=>k[0]=='b').map(k=>k.slice(1)))}),
nfG=()=>nfGroup([...(NF.l||[]).filter(q=>!tkNo(q.w)),...NFB]),
nfO=()=>({k:NF.k,s:NF.s}),
// 많아지면 스무 개씩 보여 준다
nfL=()=>{const G=nfG(),n=nfFind(G,NF.k,NF.s).length,h=nfRows(G,nfO(),nfC());if(n<=NF.n)return h;const e=document.createElement('div');e.innerHTML=h;[...e.children].slice(NF.n).forEach(q=>q.remove());return e.innerHTML+'<button type="button" class="btn wd nfm" data-a="nfMore">See more</button>'},
nfDraw=()=>{const e=$('#nfl');if(e)e.innerHTML=nfL()},
nfMid=()=>NF.own||!!ttlS().got.mid||TTLOK.mid();
async function bdSheet(keep){
 if(!keep)NF.n=20;
 smk('bd',()=>bdSheet(1)),sheet(nfList([],nfO(),nfC()));
 $('#nfl').innerHTML=NF.l?nfL():'<p class="muted">Loading</p>';
 $('#nfs').oninput=e=>{NF.s=e.target.value;NF.n=20;if(NF.l)nfDraw()};
 if(keep&&NF.l)return;
 try{const r=await api('board?f=1');NF.l=r.l;NF.own=r.own;nfDraw()}catch(x){
  const e=$('#nfl');
  if(e&&!NF.l)e.innerHTML='<p class="muted">Couldn’t load the notes.</p><button class="btn wd" data-a="bd">Reload</button>'
 }
}
function nfPage(){
 const g=nfG().find(g=>g.i==NF.g);
 if(!g)return bdSheet(1);
 smk('nfi',nfPage),sheet(nfItem(g,nfC()))
}
function nfGateS(){
 const e=EDU.find(e=>!S.edu?.[e.i]);
 sheet(nfGate({edu:EDU.filter(e=>S.edu?.[e.i]).length,eduN:EDU.length,day:uqDays(),row:ttlRows(),next:e?.t||''},nfC()))
}
// 쓰기 창에 적은 것을 모아 둔다(갈래를 바꿔도, 안 올라가도 그대로)
const nfTake=()=>{for(const[k,i]of[['nm','nfnm'],['ar','nfar'],['x','nfx'],['y','nfy']]){const e=$('#'+i);if(e)NF.f[k]=e.value}return NF.f};
function nfForm(){
 sheet(nfWrite(NF.f,nfC()));
 if(NF.b)phOn($('#sheet [data-a=nfPh]'),NF.b);
 $('#nff').oninput=e=>{
  const t=e.target,q=t.closest('.nfd'),c=$('#'+t.id+'c');
  q.classList.remove('bad');
  q.querySelector('.nfer').hidden=true;
  if(c)c.textContent=`${t.value.length}/${t.maxLength}`;
  if(t.id=='nfnm')$('#nfsg').innerHTML=nfSug(nfG(),NF.f.k,t.value)
 }
}
Object.assign(A,{
 async qpMore(q,e,el){if(el.disabled)return;el.disabled=true;await qpLoad(1)},
 bd(){bdSheet()},
 nfTab(k){NF.k=k===''||k==null?'':+k;NF.n=20;document.querySelectorAll('.nftb button').forEach(b=>b.setAttribute('aria-selected',b.dataset.id===String(NF.k)));if(NF.l)nfDraw()},
 nfMore(){NF.n+=20;nfDraw()},
 nfOne(i){NF.g=i;nfPage()},
 nfBack(){bdSheet(1)},
 nfAsk(){spkOff();eduSheet()},
 nfEdu(){const i=EDU.findIndex(e=>!S.edu?.[e.i]);i<0?eduSheet():A.edGo(i)},
 nfNew(i){
  if(!S.town)return joinSheet();
  if(!nfMid())return nfGateS();
  const g=i&&nfG().find(g=>g.i==i);
  if(g||!NF.f)NF.f={k:g?g.k:NF.k===''?0:NF.k,nm:g?g.nm:'',ar:g?g.ar:'',x:'',y:''},NF.b=null;
  nfForm()
 },
 nfKd(k){const f=nfTake();f.k=+k;document.querySelectorAll('.nfks button').forEach(b=>b.setAttribute('aria-checked',b.dataset.id==k));$('#nff').innerHTML=nfFields(f)},
 nfPick(i){const g=nfG().find(g=>g.i==i);if(!g)return;$('#nfnm').value=g.nm;if($('#nfar'))$('#nfar').value=g.ar;$('#nfsg').innerHTML=''},
 async nfPh(q,e,el){
  const f=(await ask('image/*'))[0];
  if(!f)return;
  try{let b;for(const m of[1000,800,600,420]){b=(await shrink(f,m)).b;if(b.size<150000)break}NF.b=b;phOn(el,b)}catch(x){toast('Couldn\'t open this photo')}
 },
 async nfPut(q,e,el){
  const f=nfTake(),no=nfCheck(f);
  if(no){const t=$('#'+no[0]),m=$('#'+no[0]+'e');m.textContent=no[1];m.hidden=false;t.closest('.nfd').classList.add('bad');t.focus();return hap('no')}
  el.disabled=true;
  try{
   const r=await api('board',{op:'info',mid:nfMid()?1:0,k:f.k,nm:f.nm,ar:f.ar,x:f.x,y:f.y});
   let bad=0;
   if(NF.b)try{await api('boardph?i='+r.i,NF.b,1);r.ph=1}catch(x){bad=1}
   NF.f=NF.b=null;
   NF.l=[r,...NF.l||[]];
   NF.g=nfKey(r);
   hap('ok');
   toast(bad?'Your post is up, but the photo didn\'t upload':'Posted');
   nfPage()
  }catch(x){bdErr(x,el)}
 },
 async nfTh(i,e,el){
  if(!S.town)return joinSheet();
  const q=NF.l.find(q=>q.i==i);
  if(!q)return;
  el.disabled=true;
  try{Object.assign(q,await api('board',{op:'th',i}));el.textContent=`Helpful ${q.th}`;el.setAttribute('aria-pressed',q.ty);el.disabled=false;hap('tick')}catch(x){bdErr(x,el)}
 },
 nfRep(i){const q=NF.l.find(q=>q.i==i);if(q)rpSheet('b'+i,q.n,q.x,r=>api('board',{op:'rep',i,...r}))},
 async nfDel(i,e,el){
  if(!twice(el,'Tap again'))return;
  try{await api('board',{op:'del',i});NF.l=NF.l.filter(q=>q.i!=i);toast('Deleted');nfPage()}catch(x){bdErr(x,el)}
 },
 async bdTh(q,e,el){
  if(!S.town)return joinSheet();
  el.disabled=true;
  try{
   const r=await api('board',{op:'th',i:BD.q.i});
   Object.assign(BD.q,r);
   el.textContent=`Thanks ${r.th}`;
   el.setAttribute('aria-pressed',r.ty);
   el.disabled=false;
   hap('tick')
  }catch(x){bdErr(x,el)}
 },
 bdRep(c){const q=BD.q;if(q)rpSheet('b'+q.i,q.n,q.x,r=>api('board',{op:'rep',i:q.i,...r}))}
});
/* ---------- 세어 보기 퀴즈: 사람이 자기 뜨개 사진을 올리면 다른 사람이 세어서 맞힌다. 코코가 낸 그림 문제도 여섯 개 있다.
   틀려도 잃는 것은 없다. 맞힌 문제가 여섯 개면 드문 보물(황금 단수링)이 나타난다 ---------- */
const QZ=[
 ["How many chains?",8,"One V shape is 1 chain. Don't count the knot on the left. The loop at the right end counts as 1 too."],
 ["How many chains?",13,"One V shape is 1 chain. Don't count the knot on the left. The loop at the right end counts as 1 too."],
 ["How many rows?",5,"One teardrop cell is one row. Pick one column and count from bottom to top. Don't count the lying loops at the very top or the chain row at the bottom."],
 ["How many rows?",8,"One teardrop cell is one row. Pick one column and count from bottom to top. Don't count the lying loops at the very top or the chain row at the bottom."],
 ["How many rows?",11,"One teardrop cell is one row. Pick one column and count from bottom to top. Don't count the lying loops at the very top or the chain row at the bottom."],
 ["How many stitches in one row?",14,"One lying loop on the top row is 1 stitch. Counting the columns gives the same number. The stitch at the right end is half hidden by the knot."]
],
QZM='It\'s a little more. ',
QZL='It\'s a little fewer. ',
QPU=['How many rows?','How many stitches?','How many chains?'],
QPX=[' rows',' sts','ch'],
QPS=['Rows','Stitches','Chains'],
PHC='Change photo',
PHI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l1.500-2.500h7L17 8h3v11H4Z"/><circle cx="12" cy="13" r="3.500"/></svg>',
phOn=(el,b)=>{el.classList.add('on');el.innerHTML=`<img src="${URL.createObjectURL(b)}" alt=""><span>${PHC}</span>`},
qzAll=()=>Object.keys(S.qz||{}).length+Object.keys(S.qp||{}).length;
const FKH='Coco\'s residents are picky. They only like posts that helped several people.',
FKQ='Coco\'s residents are picky. They only like clear questions that several people got right first time.',
fkB=q=>q.fl?`<i class="fkb">Resident likes ${q.fl}</i>`:'',
fkP=(q,h)=>q.fl||q.my?`<p class="fkp${q.fl?'':' no'}"><b>Resident likes ${q.fl||0}/3</b><span>${h}</span></p>`:'';
let QQ={i:0,v:1,ok:0,w:0},QP={l:null,q:null,f:null,w:0};
const qzGift=()=>{
 const no=dxAll.filter(k=>!S.dex?.[k]),L=no.length?no:dxAll,r=dxGet(L[Math.random()*L.length|0]);
 toast(`Correct! This turned up in your yarn basket: ${jo(r.n,'','')}`);
 dxDot();
 uqTell(2600)
};
const qpRow=q=>`<button class="bdr qpr" data-a="qpOne" data-id="${q.i}"><span class="bdk k1">${QPU[q.u]||QPU[0]}</span><img src="${API}boardph?i=${q.i}" alt="" loading="lazy"><small>${esc(q.n)}, ${agoT(q.t)}<i>${q.my?'Your question':q.sv?'Solved':'Not solved yet'}</i><i>Solved by ${q.sn}</i>${fkB(q)}</small></button>`;
async function qzHub(){
 const n=qzAll();
 smk('qzh',qzHub),sheet(`<h2>Counting quiz</h2><p class="muted" style="margin-top:-8px">Post a photo of your knitting and others count and guess. Get six right and a rare treasure appears by the path. ${n} right so far. A wrong answer costs nothing.</p><button class="btn main wd" data-a="qpNew">Post a question with my photo</button><h3>Questions from people</h3><div id="qpl"><p class="muted">Loading</p></div><h3>Coco's questions</h3><p class="muted">Practice questions Coco drew.</p><div class="qzn" role="group" aria-label="Pick a question">${QZ.map((_,i)=>`<button data-a="qzGo" data-id="${i}"${S.qz?.[i]?' class="ok"':''}>${i+1}</button>`).join('')}</div><button class="btn wd" data-a="edu">All lessons</button>`);
 qpLoad()
}
async function qpLoad(more){
 try{
  const r=await api('board?k=3'+(more&&QP.b?'&b='+QP.b:''));
  const e=$('#qpl');
  if(!e)return;
  const L=r.l.filter(q=>!tkNo(q.w)&&(q.ph||q.my));
  QP.b=r.l.at(-1)?.t||0;
  QP.l=more?[...QP.l,...L.filter(q=>!QP.l.some(z=>z.i==q.i))]:L;
  e.innerHTML=QP.l.length?QP.l.map(qpRow).join('')+(r.more?'<button class="btn wd" data-a="qpMore">See more</button>':''):'<div class="bde"><b>No questions yet</b><p>Take a photo of what you\'re making and post the first question.</p></div>'
 }catch(x){const e=$('#qpl');if(e)e.innerHTML='<p class="muted">Couldn\'t load the questions. Check your internet.</p>'}
}
function qzSheet(){
 const[q,a,tp]=QZ[QQ.i],tip=LR(tp),sh=QQ.ok||S.qz?.[QQ.i],no=QQ.i+1;
 smk('qz',qzSheet),sheet(`<h2>Coco's question ${no}</h2><p class="muted" style="margin-top:-8px">A wrong answer is fine. Count again as many times as you like.</p>${flH('q'+no+(sh?'a':''),q)}<p class="qzq"><b>${q}</b></p>${sh?`<p class="qzr ok"><b>The answer is ${a}!</b> ${tip}</p>`:`<div class="qzs"><button class="btn" data-a="qzV" data-id="-1" aria-label="One fewer">−</button><output aria-live="polite">${QQ.v}</output><button class="btn" data-a="qzV" data-id="1" aria-label="One more">+</button></div>${QQ.w?`<p class="qzr"><b>${QQ.g<a?`Higher than ${QQ.g}.`:`Lower than ${QQ.g}.`}</b> ${tip}</p>`:''}<button class="btn main wd" data-a="qzOk">Answer with this number</button>`}<div class="qzn" role="group" aria-label="Pick a question">${QZ.map((_,i)=>`<button data-a="qzGo" data-id="${i}" aria-pressed="${i==QQ.i}"${S.qz?.[i]?' class="ok"':''}>${i+1}</button>`).join('')}</div><button class="btn wd" data-a="qzHub">Quiz list</button>`)
}
function qpPage(){
 const q=QP.q,t=QPU[q.u]||QPU[0];
 BD.q=q;
 smk('qpp',qpPage),sheet(`<h2>${t}</h2><p class="muted" style="margin-top:-8px">${esc(q.n)}, ${agoT(q.t)}. Solved by ${q.sn}</p><img class="bdp" src="${API}boardph?i=${q.i}" alt="Question photo">${fkP(q,FKQ)}${q.my?`<p class="qzr ok"><b>This is your question.</b> The answer is ${q.a}</p><button class="btn wd" data-a="qpDel" style="margin-bottom:8px">Delete question</button>`:q.sv?`<p class="qzr ok"><b>The answer is ${q.a}!</b> Nicely counted</p>`:QP.z?`<p class="qzr">${QP.w}</p>`:`<div class="fl">Your count</div><label class="qpa"><input id="qpv" type="number" inputmode="numeric" min="1" max="999" aria-label="Your count"><b>${QPX[q.u]||QPX[0]}</b></label>${QP.w?`<p class="qzr">${QP.w}</p>`:''}<button class="btn main wd" data-a="qpOk" style="margin-bottom:8px">Answer with this number</button>`}<button class="btn${q.my||q.sv||QP.z?' main':''} wd" data-a="qzHub">Quiz list</button>${q.my||RPD.has('b'+q.i)?'':'<button class="btn wd" data-a="bdRep" style="margin-top:8px">Report</button>'}`)
}
Object.assign(A,{
 qzHub(){spkOff();qzHub()},
 qzGo(i){spkOff();QQ={i:+i,v:1,ok:0,w:0};qzSheet()},
 qzV(d,e,el){QQ.v=Math.max(1,Math.min(40,QQ.v+ +d));el.parentNode.querySelector('output').textContent=QQ.v;hap('tick')},
 qzOk(){
  const a=QZ[QQ.i][1];
  if(QQ.v!=a){QQ.w++;QQ.g=QQ.v;hap(12);return qzSheet()}
  const nw=!S.qz?.[QQ.i];
  (S.qz||={})[QQ.i]=1;
  QQ.ok=1;
  save();
  hap('win');
  qzSheet();
  if(nw)qzGift()
 },
 qpNew(){
  if(!S.town)return joinSheet();
  QP.f=null;
  sheet(`<h2>Post a question</h2><p class="muted" style="margin-top:-8px">Post a photo of something you made yourself. Shoot close so the part to count is clear.</p><button class="phk" data-a="qpPh">${PHI}Choose a photo</button><div class="fl">What to count</div><div class="ezt bdq qpu" role="radiogroup">${QPS.map((t,i)=>`<button type="button" role="radio" data-a="qpKd" data-id="${i}" aria-checked="${!i}" aria-selected="${!i}">${t}</button>`).join('')}</div><div class="fl">Answer</div><label class="qpa"><input id="qpa" type="number" inputmode="numeric" min="1" max="999" placeholder="12" aria-label="Answer"><b id="qpx">${QPX[0]}</b></label><p class="nt">Everyone in Knitwood can see this. The answer shows only to people who get it right. Please don't post faces, bought patterns, or book pages.</p><button class="btn main wd" data-a="qpPut" style="margin-bottom:8px">Post question</button><button class="btn wd" data-a="qzHub">Quiz list</button>`)
 },
 qpKd(k){
  for(const b of document.querySelectorAll('.qpu button')){b.setAttribute('aria-checked',b.dataset.id==k);b.setAttribute('aria-selected',b.dataset.id==k)}
  $('#qpx').textContent=QPX[k]
 },
 async qpPh(q,e,el){
  const f=(await ask('image/*'))[0];
  if(!f)return;
  try{let b;for(const m of[1000,800,600,420]){b=(await shrink(f,m)).b;if(b.size<150000)break}QP.f=b;phOn(el,b)}catch(x){toast('Couldn\'t open this photo')}
 },
 async qpPut(q,e,el){
  const a=Math.floor(+$('#qpa').value),u=+$('.qpu [aria-checked=true]').dataset.id,f=QP.f;
  if(!f)return toast('Choose a photo first');
  if(!(a>0&&a<1000)){toast('Please write the answer as a number from 1 to 999');return $('#qpa').focus()}
  el.disabled=true;
  let r;
  try{r=await api('board',{op:'new',k:3,x:QPU[u],u,a})}catch(x){return bdErr(x,el)}try{await api('boardph?i='+r.i,f,1)}catch(x){api('board',{op:'del',i:r.i}).catch(()=>0);el.disabled=false;return toast('Couldn\'t upload the photo. Please try again')}
  QP.f=null;
  hap('ok');
  toast('Question posted');
  qzHub()
 },
 async qpOne(i){try{QP.q=await api('board?i='+i);QP.w=QP.z=0;qpPage()}catch(x){bdErr(x)}},
 async qpOk(q,e,el){
  if(!S.town)return joinSheet();
  const v=Math.floor(+$('#qpv').value);
  if(!(v>0&&v<1000)){toast('Please write your count as a number from 1 to 999');return $('#qpv').focus()}
  el.disabled=true;
  try{
   const r=await api('board',{op:'guess',i:QP.q.i,v});
   if(!r.ok){QP.w=(r.h?`<b>${r.h>0?`Higher than ${v}.`:`Lower than ${v}.`}</b> `:'')+(r.l===0?'You\'ve used all three tries today. You can count again tomorrow.':r.l==1?'Count again slowly. You have one more try today.':'Count again slowly. You can answer each question three times a day.');QP.z=r.l===0;hap(12);return qpPage()}
   Object.assign(QP.q,{sv:true,a:r.a,sn:r.sn});
   const nw=!S.qp?.[QP.q.i];
   (S.qp||={})[QP.q.i]=1;
   save();
   hap('win');
   qpPage();
   if(nw)qzGift()
  }catch(x){if(x.message=='tries'){QP.w='You\'ve used all three tries today. You can count again tomorrow.';QP.z=1;return qpPage()}bdErr(x,el)}
 },
 async qpDel(q,e,el){if(!twice(el,'Tap again'))return;try{await api('board',{op:'del',i:QP.q.i});toast('Deleted');qzHub()}catch(x){bdErr(x,el)}}
});
document.addEventListener('input',e=>{const c=e.target.id=='bdt'&&$('#bdc');if(c)c.textContent=e.target.value.length+'/'+e.target.maxLength});
/* ---------- 수업 그림 받기: 처음 깔 때는 받지 않는다. 수업을 열면 그 수업 것을 받고, 와이파이면 나머지도 받아 둔다 ---------- */
const PCX=new Set;   // 못 받은 그림
// 인터넷이 없어서 그림이 안 나오면 한 번 알리고, 인터넷이 돌아오면 다시 부른다
document.addEventListener('error',e=>{
 const m=e.target,u=m?.getAttribute?.('href');
 if(m?.tagName!='image'||!/^h-/.test(u))return;
 for(const x of PCX)if(!x.isConnected)PCX.delete(x);
 if(!PCX.size)toast('Couldn\'t load the pictures. Please check your connection');
 PCX.add(m)
},true);
addEventListener('online',()=>{
 for(const m of PCX){const u=m.getAttribute('href');m.removeAttribute('href');m.setAttribute('href',u)}
 PCX.clear()
});
// 와이파이인지 알 수 있는 폰(갤럭시)만. 아이폰은 알 수 없어서 연 수업만 받는다
setTimeout(async()=>{
 const n=navigator.connection,ok=()=>n?.type=='wifi'&&!n.saveData&&!document.hidden;
 if(!ok()||!navigator.serviceWorker?.controller)return;
 for(const k of new Set(Object.entries(PIC).map(([k,q])=>q.p||k))){
  if(!HV[k])continue;
  if(!ok())return;
  const u=`h-${k}.webp?v=${HV[k]}`;
  try{if(await caches.match(u))continue;await fetch(u)}catch(x){return}
  await new Promise(r=>setTimeout(r,120))
 }
},2e4);
