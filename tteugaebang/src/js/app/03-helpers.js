/* ---------- 도우미 ---------- */
const P=id=>S.projects.find(p=>p.id==id),
cur=()=>P(S.cur),
Y=id=>S.yarns.find(y=>y.id==id),
wool=c=>{
 const[a,b,d]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255),M=Math.max(a,b,d),m=Math.min(a,b,d),L=(M+m)/2,q=M-m,s=q?q/(1-Math.abs(2*L-1)):0;
 if(s<.42||q<.22)return c;
 const k=(.42+(s-.42)*.08)/s;
 return'#'+[a,b,d].map(v=>Math.round(Math.max(0,Math.min(1,L+(v-L)*k+(L<.62?.04:0)))*255).toString(16).padStart(2,'0')).join('')
},
pcol=p=>wool(hex(p?.shot||Y(p?.yarn)?.color||p?.color||'#AE3A5B'));
let tt;// 새로고침이 필요한 때는 앱이 새로 나왔을 때뿐이다. 보던 화면과 뜨던 시간은 그대로 돌아온다
function newVer(){
 if($('#nver'))return;
 const b=document.createElement('button');
 b.id='nver';
 b.dataset.a='verGo';
 b.innerHTML='<span>뜨숲이 새로워졌어요</span><b>바꾸기</b>';
 document.body.append(b)
}
// 무엇을 다 떴는지에 따라 다르게 축하한다
const DONE={
 scarf:'목도리 완성! 목이 벌써 따뜻해요.',
 hat:'모자 완성! 머리에 쏙 써봐요.',
 mitten:'장갑 완성! 두 손 꼭 넣어봐요.',
 sock:'양말 완성! 발가락이 신났어요.',
 sweater:'스웨터 완성! 정말 대단해요.',
 vest:'조끼 완성! 배가 든든해요.',
 bag:'가방 완성! 뭐부터 담을까요?',
 blanket:'담요 완성! 이제 폭 덮어요.',
 shawl:'숄 완성! 어깨에 사르르 둘러요.',
 toy:'인형 완성! 이름부터 지어줘요.',
 coaster:'코스터 완성! 차 한 잔 올려요.',
 etc:'완성 축하해요!'
};
const focT=n=>{
 const h=new Date().getHours(),
 l=h<5?['새벽에 뜨는 맛이 있죠','딱 이 단까지만, 하다가 이만큼','눈 한번 꾹 감았다 떠요','이제 바늘도 졸려요. 내일 또 떠요']:h<11?['아침 뜨개, 시작이 좋아요','벌써 이만큼 떴어요','따뜻한 물 한 모금 어때요?','오늘은 이미 다 한 기분!']:h<18?['잘하고 있어요','벌써 이만큼 떴어요','물 한 모금, 창밖도 한 번','오늘 정말 많이 떴어요']:['하루 끝에 뜨는 시간이에요','한 단이 또 한 단을 불러요','어깨 한번 쭉 펴요','오늘 정말 많이 떴어요. 푹 자요'];
 return l[Math.min(3,n-1)]
};
function toast(m){
 const t=$('#toast');
 t.textContent=m;
 t.classList.toggle('up',!!document.querySelector('dialog[open]')||typeof BC!='undefined'&&!!BC||tab=='home'&&!view);/* 창보다 위에 띄운다. 안 그러면 창 뒤에 가려진다 */if(t.showPopover)try{t.popover='manual';if(t.matches(':popover-open'))t.hidePopover();t.showPopover()}catch(e){}t.classList.add('show');
 clearTimeout(tt);
 tt=setTimeout(()=>t.classList.remove('show'),Math.max(2600,m.length*90))
}
// 같은 창을 다시 그릴 때는 보던 자리와 펼친 줄을 그대로 둔다. 다른 창에 갔다 돌아와도 같다
// 창 안에서 다른 창으로 들어가면 온 길(bkUp)을 기억해서, 뒤로 가기가 한 단계씩 돌아간다. 돌아갈 수 있는 창은 smk로 표시한다
let bkUp=[],bkMe=null,bkNx=null;
const smk=(k,f)=>{bkNx=[k,f]},bkGo=()=>{const q=bkUp.pop();bkMe=null;q[1]()};
let shK='';
const shY=new Map();
function sheet(h){
 typeof rfKeep=='function'&&rfKeep();
 const d=$('#sheet'),was=d.open,k=(/<h2[^>]*>([\s\S]*?)<\/h2>/.exec(h)||[])[1]||'',fo=()=>[...d.querySelectorAll('details')];
 const me=bkNx;
 bkNx=null;
 if(!was){bkUp=[];bkMe=me}else if(me||k!=shK){if(bkMe)bkUp.push(bkMe);bkMe=me;const i=me?bkUp.findIndex(q=>q[0]==me[0]):-1;if(i>=0)bkUp.length=i}
 if(!was)shY.clear();
 else if(shK)shY.set(shK,[d.scrollTop,fo().map(q=>q.open)]);
 if(!was||k!=shK)d.style.minHeight='';
 shK=k;
 d.innerHTML=`<button class="x" data-a="close" aria-label="닫기">×</button><div class="sh">${h}</div>`;
 if(!d.open)d.showModal();
 const q=k&&shY.get(k);
 if(q)fo().forEach((e,i)=>{if(q[1][i]!=null)e.open=q[1][i]});
 d.scrollTop=q?q[0]:0;
 fillImgs(d);
 nav()
}
// 방(room.js)은 나중에 오는 파일이라, 와 있을 때만 묻는다
const inRm=q=>typeof rmIn=='function'&&rmIn(q);
let shOk=0;
let tabHold=0;
const close=()=>{if($('#sheet').open){shOk=1;$('#sheet').close();const t=$('#tabs');if(t){t.style.pointerEvents='none';clearTimeout(tabHold);tabHold=setTimeout(()=>t.style.pointerEvents='',350)}}};
// ×나 창 바깥을 눌렀을 때: 집 안에서 연 창이면 방으로 돌아간다. 방에서는 문으로 걸어 나간다
function shX(){
 const i=bkUp.findIndex(q=>q[0]=='hs');
 if(inRm())return $('.sqv.ed')?WA.sqEd():rmStay();
 if(i>=0&&bkMe?.[0]!='hs'){bkUp.length=i+1;return bkGo()}
 close()
}
// 한 걸음 뒤로. 폰의 뒤로 가기와 Esc가 같이 쓴다
function shBk(){
 if(bkMe?.[0]=='edu'&&edT())A.edTab(0);
 else if(inRm())$('.sqv.ed')?WA.sqEd():$('.rf.ct')?WA.rfTalk():rmBack();
 else if(typeof rmVw=='function'&&rmVw()&&rmBackV())return 1;
 else if(bkUp.length)bkGo();
 else{
  // 쓰던 글이 있으면 한 번은 붙잡는다
  const t=Date.now();
  if(t-shDt<400)return 1;
  if(shDirty()&&t-shDt>4000){shDt=t;hap(8);toast('쓰던 글이 있어요. 한 번 더 누르면 닫혀요');return 1}
  shDt=0;close()
 }
}
let shDt=0;
const shDirty=()=>[...document.querySelectorAll('#sheet textarea,#sheet input[type=text],#sheet input:not([type])')].some(e=>!e.disabled&&!e.readOnly&&e.value.trim()&&e.value!=e.defaultValue);
// 틀린 값(빈 칸, 음수)이라 저장이 안 될 때: 접힌 줄을 펴고 그 칸을 보여 주며 알린다
let ivT=0;
// 자판이 올라와 화면이 줄면, 창 안에서 적던 칸이 가려지지 않게 보이는 데로 옮긴다
let kbH=innerHeight;
addEventListener('resize',()=>{
 const h=innerHeight,e=document.activeElement,k=h<kbH-120;
 kbH=h;
 if(k&&e&&e.matches('#sheet .sh input,#sheet .sh textarea'))requestAnimationFrame(()=>{const r=e.getBoundingClientRect(),d=$('#sheet').getBoundingClientRect(),p=$('#sheet .pgo');if(r.top<d.top+8||r.bottom>(p&&!p.contains(e)?p.getBoundingClientRect().top:h)-8)e.scrollIntoView({block:'center'})})
});
document.addEventListener('invalid',e=>{const t=e.target,d=t.closest?.('details');if(d)d.open=true;clearTimeout(ivT);ivT=setTimeout(()=>{t.scrollIntoView?.({block:'center'});t.focus?.();toast('적은 값을 다시 확인해 주세요')},30)},true);
// 안드로이드 크롬의 뒤로 가기는 온 길을 안 거치고 창을 통째로 닫는다. 그래서 여기서 한 걸음으로 바꾼다
// 연달아 누르면 못 막게 되는데(cancelable이 거짓), 그때는 닫힌 뒤에 다시 연다
$('#sheet').addEventListener('cancel',e=>{if(e.target.id=='sheet'&&e.cancelable){e.preventDefault();shBk()}});
$('#sheet').addEventListener('close',()=>{if(shOk)shOk=0;else if(bkUp.length||inRm(1)||bkMe?.[0]=='edu'&&edT()){$('#sheet').showModal();shBk()}});
addEventListener('DOMContentLoaded',()=>$('#sheet').addEventListener('close',()=>{if($('#sheet .stc,#sheet .edo,#sheet .crl'))spkOff()}));
$('#sheet').addEventListener('click',e=>{if(e.target.id=='sheet'){if(!inRm()&&shDirty())return toast('쓰던 글이 있어요. 닫으려면 ×를 눌러 주세요');shX()}});
// 열린 창이 길어질 때(명단이 뒤늦게 오거나, 펴거나, 더 긴 창으로 넘어갈 때) 툭 커지지 않고 밀려 올라온다
let shH=0,shW='';
if(window.ResizeObserver)new ResizeObserver(()=>{
 const d=$('#sheet'),h=d.offsetHeight,w=innerWidth+'x'+innerHeight,g=h-shH;
 if(shH&&h&&w==shW&&g>16&&!calm.matches&&!d.querySelector('.rf')&&d.offsetTop+h>=innerHeight-1)d.animate([{transform:`translateY(${g}px)`},{transform:'none'}],{duration:Math.min(420,220+g*.4),easing:'cubic-bezier(.2,.8,.2,1)',composite:'add'});
 shH=h;
 shW=w
}).observe($('#sheet'));
// 창 안에서 누르는 동안은 창이 줄었다 늘었다 하지 않는다. 다른 창으로 넘어가면 풀린다
$('#sheet').addEventListener('click',e=>{const d=e.currentTarget;if(d.open)d.style.minHeight=`min(${d.offsetHeight}px,90dvh)`},true);
const day=k=>S.days[k]||={sec:0,rows:0};
// 그날 작품마다 뜬 단과 시간. 이름과 색도 적어둬서 작품을 지워도 무엇이었는지 남는다
const dayP=(k,p)=>{const w=(day(k).w||={})[p.id]||={s:0,r:0};w.n=p.name;w.k=p.kind;w.c=p.shot||p.color;if(!w.r||w.u==null)w.u=U(p)=='cm'?1:0;return w};
/* ---------- 쌓이면 길어지는 목록: 접힌 줄(.foi > .foh 누르는 줄 + .fob 속)과 더 보기 ---------- */
// 몇 개까지 보일지. 하나만 남으면 "더 보기"를 두느니 그냥 다 보여 준다
const foN=(l,n)=>l-n<2?l:n,
foM=(a,t,id='')=>`<button type="button" class="btn wd fom" data-a="${a}" data-id="${id}">${t}</button>`;
// 접힌 줄을 펴고 접는다. 다른 줄은 건드리지 않으니 누른 줄이 제자리에 있다. 펼친 글이 아래로 넘칠 때만 그만큼 올린다
function foTap(b){
 const d=$('#sheet'),on=b.getAttribute('aria-expanded')!='true',f=b.parentNode.querySelector('.fob');
 b.setAttribute('aria-expanded',on);
 f.hidden=!on;
 hap('tick');
 const D=d.getBoundingClientRect(),v=f.getBoundingClientRect().bottom+10-(D.bottom-(d.querySelector('.foz')?.offsetHeight||0));
 if(on&&v>0)d.scrollTop+=Math.max(0,Math.min(v,b.getBoundingClientRect().top-D.top-16));
 return on
}

