/* ---------- 크게 세기: 두 손이 바쁠 때 화면 아무 데나 톡 치면 한 단 ---------- */
let BC=null,bcT=0;
const agoT=t=>{const m=Math.floor((Date.now()-t)/6e4);return m<1?'방금':m<60?`${m}분 전`:m<1440?`${Math.floor(m/60)}시간 전`:`${Math.floor(m/1440)}일 전`};
function bcDraw(){
 const p=cur();
 if(!BC||!p)return;
 const u=U(p),mk=(p.marks||[]).filter(m=>m.row>=p.rows).sort((a,b)=>a.row-b.row)[0],on=mk&&mk.row==p.rows;
 BC.querySelector('.bcn').textContent=Math.round(p.rows*10)/10;
 BC.querySelector('.bcu').textContent=u;
 BC.style.setProperty('--n',BC.querySelector('.bcn').textContent.length);
 const e=BC.querySelector('.bcm');
 e.className='bcm'+(on?' on':'');
 e.textContent=on?mk.text:mk?`${mk.row}${u}에 ${mk.text}`:p.goal?p.rows<p.goal?`${Math.round((p.goal-p.rows)*10)/10}${u} 남았어요`:'다 떴어요!':'';
 BC.querySelector('.bct').textContent=VO.on&&VO.h&&Date.now()-VO.h[1]<2e4?`"${VO.h[0]}"로 들었어요. "한 단"이라고 말해 주세요`:VO.on?'"한 단" 하면 더하고, "빼 줘" 하면 빼고, "몇 단" 하면 읽어 줘요':VO.ask?'말은 구글이나 애플의 음성 인식이 글자로 바꿔요. 뜨숲은 소리를 듣거나 저장하지 않아요':mdOn()?'화면을 꺼도 돼요. 다음 곡 버튼이 한 단이에요':p.lt?`마지막으로 센 때: ${agoT(p.lt)}`:'화면 아무 데나 톡 치면 한 단이에요'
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
 spk(`${Math.round(p.rows*10)/10}${U(p)}${m?', '+m:p.goal==p.rows?', 다 떴어요!':''}`)
};
function bcOff(){if(!BC)return;voOff();clearInterval(BC.iv);BC.remove();BC=null;spkOff();if(!S.timer)wake(0);render();nav();$('[data-a=bcOpen]')?.focus({preventScroll:true})}
Object.assign(A,{
 bcOpen(){
  if(!cur()||BC)return;
  close();
  BC=document.createElement('div');
  BC.className='bc';
  BC.setAttribute('role','dialog');
  BC.setAttribute('aria-label','편하게 세기');
  BC.setAttribute('aria-modal','true');
  BC.innerHTML=`<div class="bch"><b>${esc(cur().name)}</b><button class="x" data-a="bcX" aria-label="닫기">×</button></div><button class="bca" data-a="bcUp" aria-label="한 단 더하기"><span class="bcn"></span><span class="bcu"></span></button><p class="bcm" aria-live="polite"></p><p class="bct"></p><div class="bcf"><button data-a="bcDn">−1</button><button data-a="bcS" aria-pressed="${S.opt.spk!==false}">읽어 주기</button><button data-a="voT" aria-pressed="false">말로 세기</button><button data-a="mdT" aria-pressed="${mdOn()}">화면 끄고 세기</button></div>`;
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
  if(!S.opt.bcs){S.opt.bcs=1;save();toast('손등으로 톡 쳐도 세져요')}
 },
 bcUp(q,e){if(e.detail===0)bcTap(1)},
 bcDn(){bcT=0;bcTap(-1)},
 bcX:bcOff,
 bcS(q,e,el){S.opt.spk=S.opt.spk===false;el.setAttribute('aria-pressed',S.opt.spk);save();S.opt.spk?spk('소리로 읽어 드릴게요'):spkOff()}
});
document.addEventListener('visibilitychange',()=>{if(BC&&!document.hidden){wake(1);if(VO.on)voRun();bcDraw()}else if(VO.r)voEnd()});
