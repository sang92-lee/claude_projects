/* ---------- 쉬는 화면: 뜨는 중에 뜨기 화면을 3분 동안 안 만지면 어두운 정지 화면으로 바꾼다 ----------
 폰을 켜 둔 채 옆에 두고 뜨는 동안 방 그림이 1초에 25번 다시 그려지고 화면이 밝게 켜져 있어서 폰이 뜨거워졌다.
 쉬는 화면에서는 글자만 바뀐다(시간은 1초마다, 단수는 셀 때). 밑의 방 그림, CSS 움직임, 손님 말, 1분마다 방 새로 그리기는 멈춘다.
 '한 단' 자리를 치면 세고 그대로 쉰다. 다른 곳을 만지면 뜨기 화면으로 돌아간다. 그 첫 터치는 깨우기만 한다(쉬는 화면이 0.3초 남아서 밑의 단추에 닿지 않는다).
 두 시간 동안 한 번도 안 만지고 단도 안 세면 화면을 잡아 두던 것을 놓는다. 5분 전에 진동과 글로 알린다. 시간은 계속 잰다. 도안을 보는 동안에는 놓지 않는다. */
const RS_IN=18e4,RS_OUT=72e5,RS_WARN=69e5,rsTouchy=matchMedia('(pointer:coarse)'),RSXY=[[0,0],[5,-4],[-4,5],[6,3],[-6,-3],[3,6],[-3,-6],[4,-5]];
let rsT0=0,rsSh=-1,rsK='',htT=0;
// 쉬어도 되는 때: 뜨는 중, 손가락으로 쓰는 기기, 뜨기 화면 맨 처음, 그 작품을 보는 중, 덮은 창이 없음, 설정에서 끄지 않음
const rsCan=()=>{const t=S.timer;return!!t&&S.opt.rs!==false&&rsTouchy.matches&&!document.hidden&&tab=='home'&&!view&&!(typeof BC!='undefined'&&BC)&&cur()?.id==t.pid&&!stcOn(cur())&&!document.querySelector('dialog[open]')&&!obOn()&&!tpOn()&&!$('.chb')&&!$('.pcz')};
// 만졌거나 단을 셌다
function rsSeen(){
 rsAt=Date.now();rsWn=0;
 if(rsFree){rsFree=0;if(S.timer)wake(1)}
}
function rsDraw(){
 const e=RS,p=cur();
 if(!e||!p)return;
 const k=[p.id,p.name,p.rows,p.goal,p.unit,(p.marks||[]).length].join('|');
 if(k==rsK)return;
 rsK=k;
 const u=U(p),mk=(p.marks||[]).map(m=>[mkR(p,m),m.text]).filter(m=>m[0]>=p.rows&&m[0]<1e9).sort((a,b)=>a[0]-b[0])[0];
 $('.rs-nm',e).textContent=p.name;
 $('.rs-n',e).textContent=Math.round(p.rows*10)/10;
 $('.rs-u',e).textContent=u;
 $('.rs-l',e).textContent=p.goal?p.rows<p.goal?`${Math.round((p.goal-p.rows)*10)/10}${u} 남았어요`:'다 떴어요!':'';
 $('.rs-mk',e).textContent=mk?mk[0]==p.rows?`지금 ${mk[1]}`:`${Math.round((mk[0]-p.rows)*10)/10}${u} 뒤에 ${mk[1]}`:'';
 $('.rs-mk',e).classList.toggle('go',!!mk&&mk[0]==p.rows);
 $('.rs-al',e).textContent=u=='cm'?'1cm':'한 단'
}
// 화면 번짐 막기: 1분마다 글자 덩어리를 몇 px 옮긴다
function rsMove(){
 const k=Math.floor((Date.now()-rsT0)/6e4)%RSXY.length;
 if(k==rsSh||!RS)return;
 rsSh=k;
 RS.style.setProperty('--rx',RSXY[k][0]+'px');
 RS.style.setProperty('--ry',RSXY[k][1]+'px')
}
/* ---------- 쉬는 화면의 꼬물이: 전구 하나 아래에서 같이 조용히 뜬다 ----------
 뜨기 화면이 쓰는 그림(meArt: 몸과 손)과 drawKnit(바늘·코·편물·실·실뭉치)을 그대로 불러, 화면이 켜질 때 작은 그림 넉 장을 한 번만 굽는다.
 그 뒤로는 구운 그림을 1초에 한두 번 갈아 끼우기만 한다. 움직임을 줄이는 설정이면 한 장으로 멈춰 있다.
 그림마다 [한 코의 어디쯤(u), 감은 눈인가]. 0 쥐고 있기, 1 바늘 넣기, 2 빼내기, 3 눈 깜빡임(손은 0과 같다) */
const RSKF=[[.04,0],[.34,0],[.68,0],[.04,1]],RSKH=118;
let rsKT=0,rsKC=[];
// 혼자 뜨는 장면을 투명한 바탕에 그린다. k 한 칸의 화소 수, (X, Y) 왼쪽 위
function rsKDraw(c,k,X,Y,[u,b]){
 const x=c.getContext('2d'),o=[G.E,BALL,STR.e,NAP.n],z=1.72,t=u*(kHk()?1.45:.95),a=meArt.fo,w=a.width/3;
 x.setTransform(1,0,0,1,-X*k,-Y*k);
 x.imageSmoothingQuality='high';
 // drawKnit 은 방의 자리값(G.E)으로 크기를 정한다. 제일 큰 크기로 잠깐 바꿨다가 바로 돌려놓는다. 커피·스트레칭 몸짓은 끈다
 try{
  G.E=390;STR.e=0;NAP.n=1;
  x.save();
  x.translate(196*k,384*k);
  // 숨: 바늘을 넣을 때 아주 조금 부풀고 빼낼 때 내려앉는다
  x.scale(1,1+(u>.6?-.012:u>.3?.01:0));
  x.drawImage(a,w*(b?2:0),0,w,a.height,BOX[0]*z*k,BOX[1]*z*k,BOX[2]*z*k,BOX[3]*z*k);
  x.restore();
  // 흘러내린 편물의 끝: 술을 달아 잘린 천처럼 보이지 않게 한다(모자·가방처럼 모양이 있는 작품은 제 그림 그대로)
  if(!HAND){
   const f=.16+.84*prog(cur()),s=Math.sin(t*1.5),X0=194-166*f+s*3.2,Y0=421+Math.cos(t*.9)*1.2,y=roomY(pcol(cur())),h=15.5*z+4;
   x.lineCap='round';
   for(const[c,w]of[[CRI,6.4],[y,3]])for(let i=0;i<6;i++){const v=Y0-h+h*2*i/5;x.strokeStyle=c;x.lineWidth=w*k;x.beginPath();x.moveTo((X0+4)*k,v*k);x.quadraticCurveTo((X0-6)*k,v*k,(X0-12-i%2*2)*k,(v+2.5+i%3)*k);x.stroke()}
  }
  drawKnit(x,k,t,meArt.fp,true)
 }finally{[G.E,BALL,STR.e,NAP.n]=o}
}
const rsKNew=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// 밤빛 입히기: 위의 전구에서 멀수록 어둡게. 어두운 실·검은 털도 배경에 묻히지 않게 가는 테를 두른다
function rsKLit(c,d){
 const W=c.width,H=c.height,s=rsKNew(W,H),o=rsKNew(W,H),x=o.getContext('2d'),q=s.getContext('2d'),r=1.25*d;
 q.drawImage(c,0,0);
 q.globalCompositeOperation='source-in';
 q.fillStyle='#6B4E58';
 q.fillRect(0,0,W,H);
 // 옅은 바닥 그늘에는 테를 두르지 않는다
 const D=q.getImageData(0,0,W,H);
 for(let i=3;i<D.data.length;i+=4)if(D.data[i]<140)D.data[i]=0;
 q.putImageData(D,0,0);
 // 바닥에 떨어진 전구 불빛 한 조각
 x.fillStyle='#21171A';
 x.beginPath();
 x.ellipse(W/2,H-17*d,W/2-d,16*d,0,0,7);
 x.fill();
 for(let i=0;i<12;i++)x.drawImage(s,Math.cos(i*.5236)*r,Math.sin(i*.5236)*r);
 q.globalCompositeOperation='source-over';
 q.clearRect(0,0,W,H);
 q.drawImage(c,0,0);
 q.globalCompositeOperation='multiply';
 const g=q.createLinearGradient(0,0,0,H);
 g.addColorStop(0,'#DDCBB8');
 g.addColorStop(1,'#A99C9A');
 q.fillStyle=g;
 q.fillRect(0,0,W,H);
 q.globalCompositeOperation='destination-in';
 q.drawImage(c,0,0);
 x.drawImage(s,0,0);
 s.width=0;
 return o
}
function rsKid(e){
 rsKidOff();
 const el=$('.rs-kid',e);
 if(!el||!meArt?.fo||!cur())return;
 try{
  // 아이마다 키가 다르고 작품마다 편물 모양이 다르다: 작게 한 번 그려 실제로 칠해진 자리를 잰다
  const m=.4,M=rsKNew(390*m,500*m);
  rsKDraw(M,m,0,0,RSKF[0]);
  const p=M.getContext('2d').getImageData(0,0,M.width,M.height).data;
  let T=1e9,B=0,R=0;
  for(let i=3;i<p.length;i+=4)if(p[i]>90){const j=i>>2,X=j%M.width/m,Y=(j/M.width|0)/m;if(Y<T)T=Y;if(Y>B)B=Y;R=Math.max(R,Math.abs(X-196))}
  const d=dpr(),s=RSKH/(B-T+20),W=Math.ceil((R*2+20)*s),H=RSKH,k=s*d;
  rsKC=RSKF.slice(0,calm.matches?1:4).map(f=>{const c=rsKNew(W*d,H*d);rsKDraw(c,k,196-W/2/s,T-10,f);return rsKLit(c,d)});
  const v=rsKNew(W*d,H*d),x=v.getContext('2d'),put=i=>{x.clearRect(0,0,v.width,v.height);x.drawImage(rsKC[i],0,0)};
  put(0);
  el.replaceChildren(v);
  e.classList.add('kid');
  const fit=()=>{const h=el.clientHeight;if(h)el.style.visibility=h<56?'hidden':''};
  fit();
  if(calm.matches)return;
  // 박자: 쥐고 .9초, 넣고 .6초, 빼고 .6초. 네 코에 한 번 눈을 깜빡이고, 일곱 코에 한 번 잠깐 쉰다
  let i=1,n=0;
  const go=()=>{
   if(!rsKC.length||!el.isConnected)return;
   if(document.hidden)return void(rsKT=setTimeout(go,3e3));
   let ms=600;
   if(i==0&&n%4==2){put(3);i=.5;ms=190}
   else{i|=0;put(i);if(!i){ms=n%7==6?2200:900;fit()}if(++i>2){i=0;n++}}
   rsKT=setTimeout(go,ms)
  };
  rsKT=setTimeout(go,900)
 }catch(q){rsKidOff();e.classList.remove('kid')}
}
// 그림이 사라지는 0.3초 동안 보이는 한 장은 남기고, 시계와 구운 그림만 치운다
function rsKidOff(){
 clearTimeout(rsKT);
 rsKC.forEach(c=>c.width=0);
 rsKC=[]
}
function rsOn(){
 if(RS||!cur())return;
 const e=document.createElement('div');
 e.className='rs-ov';
 e.setAttribute('role','dialog');
 e.setAttribute('aria-label','어두운 화면');
 e.innerHTML=rsHtml();
 document.body.append(e);
 e.addEventListener('pointerdown',q=>{if(!q.target.closest('.rs-add'))rsOff()});
 // 화면을 읽어 주는 기능(톡백)은 pointerdown 없이 click 만 보낸다: click 으로도 세거나 돌아간다
 e.addEventListener('click',q=>{if(RS!=e)return;if(q.target.closest('.rs-add')){bump(cur(),1);rsDraw()}else rsOff()});
 RS=e;rsT0=Date.now();rsSh=-1;rsK='';
 document.documentElement.classList.add('rs');
 $('#app').inert=true;
 rsDraw();rsMove();rsKid(e)
}
function rsOff(){
 const e=RS;
 if(!e)return;
 RS=null;
 rsKidOff();
 rsSeen();
 document.documentElement.classList.remove('rs');
 e.classList.add('bye');
 setTimeout(()=>e.remove(),320);
 nav();
 tmKick();
 if(S.timer&&tab=='home'&&!view){if(Date.now()-rsT0>6e4)room();rmKick()}
 // 처음 한 번: 왜 어두워졌는지와 끄는 곳을 알려 준다
 if(S.timer&&!S.opt.rsT){S.opt.rsT=1;save();toast('3분 동안 안 만지면 어두운 화면이 돼요. 계정과 설정에서 끌 수 있어요')}
}
// 타이머가 도는 동안 1초마다
function rsTick(){
 htTick();
 // 타이머를 켠 때도 만진 것으로 친다: 알림이나 위젯에서 켜도 곧바로 쉬는 화면이 되지 않는다
 const idle=Date.now()-Math.max(rsAt,S.timer.start);
 if(RS){if(rsCan()){rsMove();rsDraw()}else rsOff()}
 else if(idle>=RS_IN&&rsCan())rsOn();
 if(rsFree||document.hidden||view)return;
 if(idle>=RS_OUT){rsFree=1;wake(0);return}
 if(idle>=RS_WARN&&!rsWn){rsWn=1;hap([60,90,60,90,60]);toast('두 시간 동안 화면을 안 만졌어요. 5분 뒤부터는 화면이 꺼질 수 있어요. 시간은 계속 재요')}
}
addEventListener('pointerdown',rsSeen,{capture:true,passive:true});
addEventListener('keydown',e=>{if(RS&&!(e.target.closest?.('.rs-add')&&(e.key=='Enter'||e.key==' ')))rsOff();else rsSeen()},true);
addEventListener('popstate',()=>rsOff());
window.rsWake=()=>rsOff();
const rsRow=o=>rsTouchy.matches?swr('opt.rs',o.rs!==false,'안 만지면 어두운 화면으로','뜨는 중에 3분 동안 안 만지면 시간만 크게 보여 줘요. 폰이 일을 덜 해요'):'',
// 앱을 오래 나가 있다 돌아온 지 10분 안이면 "몇 단 떴어요?" 창에 같이 보인다
awBtn=()=>{const a=S.timer?.aw;return a&&Date.now()-a[1]<6e5?`<button type="button" class="lkp" data-i="clock" data-a="awCut">앱을 나가 있던 ${hm((a[1]-a[0])/1000)} 빼기</button>`:''};
/* 폰 온도(안드로이드 앱만). 뜨는 동안 화면이 보일 때 1분마다 배터리 온도를 적어서, 뜨기 화면일 때와 쉬는 화면일 때를 따로 모은다. 폰 안에만 둔다
 t.ht = {s 시작할 때, m 가장 높았을 때, a [뜨기 화면 합, 번], r [쉬는 화면 합, 번]} */
const htNow=()=>{try{const v=window.TteuNative?.temp?.();return v>0&&v<900?v/10:0}catch(e){return 0}},
htRow=()=>window.TteuNative?.temp?gon('heat','폰 온도',(v=>v?`지금 ${v.toFixed(1)}°`:'')(htNow())):'';
function htTick(){
 const n=Date.now(),t=S.timer;
 if(!t||document.hidden||n-htT<6e4)return;
 htT=n;
 const v=htNow();
 if(!v)return;
 const h=t.ht||(t.ht={s:v,m:v,a:[0,0],r:[0,0]}),q=RS?h.r:h.a;
 q[0]=Math.round((q[0]+v)*10)/10;
 q[1]++;
 if(v>h.m)h.m=v
}
function htKeep(tot,end){const h=S.timer?.ht;if(h&&h.a[1]+h.r[1]>=3)S.heat={at:end,sec:Math.round(tot),...h}}
Object.assign(A,{
 awCut(_,e,el){
  const t=S.timer,a=t?.aw;
  el?.remove();
  if(!a)return;
  const d=Math.max(0,Math.min(a[1]-a[0],Date.now()-t.start-1000));
  t.start+=d;
  if(t.brk<t.start)t.brk=t.start;
  delete t.aw;
  save();
  tmKick();
  toast(`${hm(d/1000)}을 뺐어요`)
 },
 heat(){
  const on=S.timer?.ht,h=on||S.heat,deg=v=>v?`${v.toFixed(1)}°`:'–',av=q=>q[1]?q[0]/q[1]:0,li=(a,b,c='')=>`<li><span>${a}${c?`<small>${c}</small>`:''}</span><b>${b}</b></li>`;
  sheet(`<h2>폰 온도</h2><p class="muted">폰이 알려 주는 배터리 온도예요. 뜨는 동안 화면이 켜져 있을 때 1분마다 적어요. 폰 밖으로 보내지 않아요.</p><ul class="grp pcl ht2">${li('지금',deg(htNow()))}${h?li(on?'이번에 뜨기 시작할 때':'지난번 뜨기 시작할 때',deg(h.s))+li('가장 높았을 때',deg(h.m))+li('뜨기 화면일 때 평균',deg(av(h.a)),h.a[1]?`${h.a[1]}번 쟀어요`:'')+li('어두운 화면일 때 평균',deg(av(h.r)),h.r[1]?`${h.r[1]}번 쟀어요`:''):''}</ul>${h?'':'<p class="muted">한 번 뜨고 나면 뜨는 동안의 온도가 여기에 보여요.</p>'}`)
 }
});
// 어두운 화면 조각. 글자는 rsDraw 가 채운다. 시간(.tm)은 다른 시계와 같이 1초마다 바뀐다
const rsHtml=()=>`<div class="rs-in"><svg class="rs-gl" viewBox="0 0 376 84" aria-hidden="true"><path d="M-6 20Q172 86 382 26"/><path d="M20.9 29.2v4M61 40.1v4M101.8 48v4M143.4 52.8v4M185.8 54.6v4M229 53.3v4M272.9 49v4M317.7 41.6v4M361.1 31.7v4"/><circle cx="20.9" cy="38.7" r="5.2"/><circle cx="61" cy="49.6" r="5.2"/><circle cx="101.8" cy="57.5" r="5.2"/><circle cx="185.8" cy="64.1" r="5.2"/><circle cx="229" cy="62.8" r="5.2"/><circle cx="272.9" cy="58.5" r="5.2"/><circle cx="317.7" cy="51.1" r="5.2"/><circle cx="361.1" cy="41.2" r="5.2"/><circle class="lit" cx="143.4" cy="62.3" r="5.6"/></svg><div class="rs-kid" aria-hidden="true"></div><p class="rs-st">뜨는 중</p><p class="rs-t tm${running()>=36e3?' l':''}">${clock(running())}</p><p class="rs-nm"></p><p class="rs-r"><span class="rs-n"></span><span class="rs-u"></span></p><p class="rs-l"></p><p class="rs-mk"></p><button type="button" class="rs-add" aria-label="하나 더하기"><svg viewBox="0 0 44 44" aria-hidden="true"><path class="o" d="M41.5 25.9C41.1 28.4 40.4 30.9 39 33C37.6 35.1 35.3 37.1 33.1 38.5C30.8 39.9 28.3 40.8 25.8 41.3C23.2 41.9 20.4 42.2 18 41.6C15.6 41.1 13.1 39.6 11.1 38.1C9.1 36.7 7.2 35.2 5.7 33.1C4.2 31 2.8 28.2 2.1 25.7C1.5 23.2 1.3 20.4 1.8 18C2.4 15.5 3.7 12.9 5.3 10.9C6.8 8.9 9 7.3 11.2 6.1C13.3 4.8 15.7 3.7 18.2 3.2C20.6 2.7 23.5 2.6 25.9 3C28.3 3.4 30.7 4.4 32.9 5.7C35 7 37.1 8.8 38.6 10.9C40.1 13 41.2 15.7 41.7 18.2C42.1 20.7 42 23.5 41.5 25.9Z"/><path d="M3.4 17.6Q20 4 37 10.2M3.2 25.1Q22 11 41 19.9M6.1 32.6Q24 20 40.1 28M16.3 40.2Q16 25 24.7 16.5M25.1 40.8Q25.5 31 30.8 25.1"/><path d="M37.5 8.2C42 2.5 47.5 9.5 52.5 4.5S58 .5 60.5 3"/></svg><span class="rs-al"></span></button><p class="rs-h">화면을 만지면 돌아가요</p></div>`;
