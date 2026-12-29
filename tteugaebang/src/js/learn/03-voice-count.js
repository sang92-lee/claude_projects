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
 if(b){b.setAttribute('aria-pressed',false);b.textContent='말로 세기';bcDraw()}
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
   else if(k==1){bcT=0;bcTap(-1)}else{const p=cur();spk(`${Math.round(p.rows*10)/10}${U(p)}`)}
  }
 };
 r.onerror=e=>{
  const k=e.error;
  if(k=='not-allowed'||k=='service-not-allowed')voOff(window.TteuNative?'폰 설정에서 뜨숲의 마이크를 켜 주세요':isApp()?'폰 설정에서 마이크를 허락해 주세요':'브라우저 설정에서 마이크를 허락해 주세요');
  else if(k=='audio-capture')voOff('마이크를 찾지 못했어요');
  else if(k=='network')voOff('인터넷이 있어야 말로 셀 수 있어요');
  else if(k=='helper')voOff('폰 설정에서 Google 앱의 마이크를 켜 주세요');
  else if(k=='none')voOff('Google 앱이 있어야 말로 셀 수 있어요');
  else if(k=='language-not-supported')voOff('이 폰은 말로 세기를 지원하지 않아요')
 };
 // 조용하면 폰이 저절로 끊는다. 켜 둔 동안은 다시 잇고, 바로바로 끊기면 그만둔다
 r.onend=()=>{
  if(VO.r!=r)return;
  VO.r=null;
  if(!VO.on||document.hidden)return;
  VO.f=performance.now()-VO.t<1500?VO.f+1:0;
  if(VO.f>4)return voOff('이 폰에서는 말로 세기가 자꾸 끊겨요. 톡 쳐서 세어 주세요');
  VO.tm=setTimeout(voRun,300)
 };
 try{r.start()}catch(e){voOff('이 폰은 말로 세기를 지원하지 않아요')}
}
Object.assign(A,{
 voT(q,e,el){
  if(VO.on){S.opt.va=0;save();return voOff()}
  if(!(window.SpeechRecognition||window.webkitSpeechRecognition))return window.TteuNative?nvOld('말로 세기는'):toast('여기서는 말로 셀 수 없어요. 크롬이나 사파리에서 열어 주세요');
  if(!S.opt.vo&&!VO.ask){VO.ask=1;el.textContent='알겠어요, 켜기';return bcDraw()}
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
 el.textContent='듣는 중';
 el.setAttribute('aria-pressed',true);
 voRun();
 wake(1);
 bcDraw();
 bcDim()
}
// 듣는 동안 20초 안 만지면 화면을 어둡게 해서 배터리를 아낀다
let dmT=0;
function bcDim(){clearTimeout(dmT);BC?.classList.remove('dim');if(VO.on)dmT=setTimeout(()=>{if(VO.on)BC?.classList.add('dim')},2e4)}
