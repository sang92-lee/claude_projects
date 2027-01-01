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
