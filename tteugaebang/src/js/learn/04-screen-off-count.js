/* ---------- 화면 끄고 세기: 들리지 않는 소리를 틀어 두면 잠금화면과 이어폰의 음악 버튼이 뜨숲으로 온다. 다음 곡은 한 단, 이전 곡은 빼기 ---------- */
const MD={on:0,pid:'',a:null,t:0},mdOn=()=>!!MD.on,mdNat=()=>!!window.TteuNative?.media,mdTry=()=>!!($('#mdr')&&$('#sheet').open);
// 안드로이드 앱: 잠금화면과 이어폰 단추는 앱이 받는다. 앱이 안 보이면 앱이 세고, 보이거나 연습 중이면 여기서 센다
const mdSend=()=>{
 const p=P(MD.pid),u=p?U(p):'단',q=(p?.marks||[]).filter(m=>m.row>p.rows).sort((a,b)=>a.row-b.row)[0];
 return TteuNative.media(JSON.stringify({t:mdTry()?1:0,s:S.opt.spk===false?0:1,l:LANG=='en'?'en-US':LANG=='ja'?'ja-JP':'ko-KR',h:q?`${q.row}${u}에 ${q.text}`:'다음 곡을 누르면 한 단'}))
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
  album:q?q.row==p.rows?q.text:`${q.row}${u}에 ${q.text}`:'다음 곡을 누르면 한 단',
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
 if(tr&&$('#sheet').open){tr.className='mdr ok';tr.textContent=d>0?'잘 돼요! 이렇게 하면 한 단이에요':'잘 돼요! 이렇게 하면 한 단 빼기예요';hap('ok');if(S.opt.spk!==false)spk('잘 돼요');return}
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
 if(mdNat()){nvPush();if(!mdSend()){MD.on=0;return toast('시작하지 못했어요. 한 번 더 눌러 주세요')}mdLb();wake(0);return 1}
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
 try{await MD.a.play()}catch(e){mdOff();return toast('소리를 켤 수 없어서 시작하지 못했어요. 한 번 더 눌러 주세요')}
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
  if(mdOn()){S.opt.md=false;save();mdOff();return toast('화면 끄고 세기를 껐어요')}
  if(!mdNat()&&!('mediaSession'in navigator))return window.TteuNative?nvOld('화면 끄고 세기는'):toast('여기서는 화면을 끄고 셀 수 없어요. 크롬이나 사파리에서 열어 주세요');
  sheet(`<h2>화면 끄고 세기</h2><p class="muted">화면을 꺼도, 앱을 열지 않아도 셀 수 있어요. 음악을 넘길 때 쓰는 버튼으로 세요.</p><div class="mdp"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l9 7-9 7zM17 5h2.500v14H17z"/></svg></span><p><b>한 단 더하기</b>잠금화면에서 다음 곡을 눌러요. 이어폰은 다음 곡으로 넘기는 동작이에요. 보통 두 번 톡톡 치기예요.</p><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 5l-9 7 9 7zM7 5H4.500v14H7z"/></svg></span><p><b>한 단 빼기</b>이전 곡을 눌러요. 이어폰은 보통 세 번 톡톡톡 치기예요.</p></div><p class="muted">켜 둔 동안에는 다른 앱의 음악이나 영상이 멈출 수 있어요. 뜨기를 쉬면 저절로 꺼져요.</p><button class="btn main wd" data-a="mdGo">켜기</button>`)
 },
 async mdGo(){
  const p=BC?cur():P(S.timer?.pid)||cur();
  if(!await mdStart(p))return;
  S.opt.md=true;
  save();
  sheet(`<h2>한번 해 볼까요?</h2><p class="muted">이어폰을 두 번 톡톡 쳐 보세요. 지금은 단수에 안 들어가요.</p><p id="mdr" class="mdr" aria-live="polite">신호를 기다리고 있어요</p><p class="muted">아무 반응이 없으면 이어폰 앱에서 두 번 톡톡이 다음 곡으로 되어 있는지 봐 주세요. 이어폰이 없으면 화면을 끄고 잠금화면의 다음 곡을 누르면 돼요.</p><button class="btn main wd" data-a="mdOk">다 됐어요</button>`);
  if(mdNat()){mdSend();$('#sheet').addEventListener('close',()=>{if(MD.on)mdSend()},{once:true})}
 },
 mdOk(){close();if(BC)bcOff();toast('이제 화면을 꺼도 돼요')}
});
