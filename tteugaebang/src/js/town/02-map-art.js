/* ---------- 지도 그리기 ---------- */
const T={
 cx:0,
 cy:0,
 vx:0,
 vy:0,
 joy:null,
 me:null,
 path:[],
 woods:new Map(),
 last:8,
 ask:{},
 near:'',
 fade:0,
 follow:0,
 drag:0,
 camps:{n:[],l:[]},
 campsT:0,
 amp:0,
 arm:0
};
let twRaf=0,twT=0;
const twOld=()=>{for(const w of T.woods.values())w.at=0};
const tArt=new Map();
let baking=0;
function art(K,mk,w,h){
 let a=tArt.get(K);
 if(a){tArt.delete(K);tArt.set(K,a);return a.c}
 if(baking>5)return null;
 baking++;
 a={c:null};
 tArt.set(K,a);
 if(tArt.size>(T.vw*T.vh>9e5?250:170))tArt.delete(tArt.keys().next().value);
 bake(DOK.test(K)?dood(mk(),K,{x:1}):mk(),w*T.q,h*T.q).then(c=>a.c=c,()=>{}).finally(()=>baking--);
 return null
}
// 그려 둔 작은 그림: 꽃·팻말처럼 안 바뀌는 것은 화면 배율에 맞춰 한 번만 그리고, 다음부터는 그 그림을 붙인다. 걸을 때 장면마다 긋던 선 수백 개가 줄어 폰이 덜 일한다.
// 확대·축소하는 동안에는 배율이 계속 바뀌므로 예전처럼 바로 그린다
const SPC=new Map(),PLC=new Map();let spK=0,spT=0;
// 그려 둔 그림을 써도 되는가: 마을 지도에 그릴 때만, 배율이 0.25초 넘게 그대로일 때만
const spOk=(x,k)=>{if(x.canvas!==T.c0)return 0;if(spK!=k){spK=k;spT=performance.now()+250;if(SPC.size)SPC.clear();if(PLC.size)PLC.clear()}return T.zt==null&&performance.now()>spT};
function twSp(x,key,X,Y,l,t,w,h,fn){
 const k=T.u*T.d;
 if(!spOk(x,k))return fn(x);
 let c=SPC.get(key);
 if(!c){
  if(SPC.size>500)SPC.clear();
  c=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);
  const g=c.getContext('2d');g.scale(k,k);g.translate(-X-l,-Y-t);fn(g);SPC.set(key,c)
 }
 x.drawImage(c,X+l,Y+t,c.width/k,c.height/k)
}
const so=(p,f,s,w=3)=>`<path d="${p}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`,
dk2=(c,t=.24)=>mix(c,'#5a3040',t),
sha=(w,h=9)=>`<ellipse cx="0" cy="2" rx="${w}" ry="${h}" fill="#4d5a3a" opacity=".2"/>`;
const hutS=(c,lit,ho=0)=>hutDS(c,lit,ho);
const TRK=[[0,3.5,-1],[.5,-4,1.5],[-1,2.5,2.5]],
treeS=(c,k,s,v=0)=>k?`<svg viewBox="-34 -96 68 106">${sha(24,7)}<path data-o="1" d="M${TRK[v][0]} 0Q${TRK[v][1]*.7}-11 ${TRK[v][2]*.4}-22" fill="none" stroke="#A8714B" stroke-width="9"/>${[0,1,2].map(i=>so(`M${-28+i*6}-${14+i*24}Q0-${4+i*24} ${28-i*6}-${14+i*24}L0-${58+i*17}Z`,mix(c,'#ffffff',i*.14),dk2(c))).join('')}</svg>`:`<svg viewBox="-34 -96 68 106">${sha(22,7)}<path data-o="1" d="M${TRK[v][0]} 0Q${TRK[v][1]}-15 ${TRK[v][2]}-31" fill="none" stroke="#A8714B" stroke-width="9"/><g transform="translate(${TRK[v][2]*.7} -52)${v==1?' scale(-1 1)':v==2?' rotate(13)':''}">${ball(c,27,[],{i:mix(dk2(c),DINK,.72),w:2.2,s})}</g></svg>`;
// 해변: 야자나무, 조개와 불가사리. 바다는 숲 오른쪽 끝에 있다
const SEAX=800,seaX=y=>SEAX+8*Math.sin(y/CH*Math.PI*10)+5*Math.sin(y/CH*Math.PI*22);
const palmS=c=>`<svg viewBox="-34 -96 68 106">${sha(20,6)}<path data-o="1" d="M-2 0Q6-30-2-62" fill="none" stroke="#A97B4F" stroke-width="8"/><path d="M-1-14h7M1-28h7M0-42h7" fill="none" stroke="#7F5836" stroke-width="2.4"/>${['M-2-62Q-26-70-32-46Q-18-58-2-58Z','M-2-62Q24-72 31-46Q16-58-2-58Z','M-2-63Q-28-88-33-68Q-20-70-2-60Z','M-2-63Q22-92 32-70Q18-72-2-60Z','M-3-62Q-14-94 4-92Q10-78 1-60Z'].map((p,i)=>so(p,i%2?mix(c,'#ffffff',.18):c,dk2(c,.34),2.6)).join('')}<circle cx="-6" cy="-58" r="4.6" fill="#8A5A34"/><circle cx="3" cy="-56" r="4.6" fill="#A9713F"/></svg>`,
shellS=c=>c=='#E8694F'?`<svg viewBox="-18 -30 36 36">${sha(11,3)}<path d="M0-24L4-15L14-14L7-7L9 2L0-3L-9 2L-7-7L-14-14L-4-15Z" fill="#F2857B" stroke="#B8574F" stroke-width="2.6" stroke-linejoin="round"/></svg>`:`<svg viewBox="-18 -30 36 36">${sha(11,3)}<path d="M-5 0Q-17-6-13-15Q-8-23 0-23T13-15Q17-6 5 0Z" fill="${c=='#F2C25B'?'#FBE3C6':'#F4C9D4'}" stroke="#B98482" stroke-width="2.6" stroke-linejoin="round"/><path d="M0-2V-19M-3-3L-8-16M3-3L8-16" fill="none" stroke="#B98482" stroke-width="1.8"/></svg>`;
function seaDraw(x,o,t){
 const S=hwMap().sn,p=(g,w)=>{
  x.beginPath();
  x.moveTo(o.x+CW+400,o.y-26);
  x.lineTo(o.x+CW+60,o.y-26);
  x.quadraticCurveTo(o.x+seaX(30)+g+S[0],o.y-24,o.x+seaX(30)+g+S[0],o.y+30);
  for(let y=30,j=0;y<=CH-60;y+=14)x.lineTo(o.x+seaX(y)+g+Math.sin(t*.9+y*.02)*w+S[j++],o.y+y);
  x.quadraticCurveTo(o.x+seaX(CH-60)+g+S[73],o.y+CH-8,o.x+CW+60,o.y+CH-6);
  x.lineTo(o.x+CW+400,o.y+CH-6);
  x.closePath()
 };
 const L=[['#E9D09A',-15,1],['#FFFFFF',-5,4],['#A9DDE8',3,4],['#7FC6DC',34,6]];
 for(const[c,g,w]of L){p(g,w);x.fillStyle=c;x.fill()}
 x.save();
 x.clip();
 x.strokeStyle='#ffffffaa';
 x.lineWidth=3;
 x.lineCap='round';
 for(let i=0;i<34;i++){
  const X=o.x+850+(i*67)%330,Y=o.y+20+(i*131)%(CH-60),q=Math.sin(t*.7+i)*6,z=.72+(i*53)%10/18,e=((i*29)%7-3)*.7,u=((i*41)%5-2)*.8;
  x.lineWidth=2.5+(i*17)%5*.3;
  x.beginPath();
  x.moveTo(X+q,Y);
  x.quadraticCurveTo(X+q+7*z+u,Y-5*z,X+q+14*z,Y+e*.5);
  x.quadraticCurveTo(X+q+21*z-u,Y+5*z+e,X+q+28*z,Y+e);
  x.stroke()
 }
 x.restore()
}
const mushS=c=>`<svg viewBox="-18 -30 36 36">${sha(12,4)}${so('M-5.5 0Q-4.5-8-4-15H4.5Q4.5-8 5.5 0Z','#FFF6E6','#C9A08A',2.4)}${so('M-14-9Q-13-25 0-25T14-9Z',c,dk2(c),2.6)}<circle cx="-5" cy="-16" r="2.4" fill="#fff"/><circle cx="5" cy="-14" r="2" fill="#fff"/></svg>`;
// 숲 갈래마다 다른 나무와 작은 것(버섯, 조개, 떨어진 귤, 꼬마 양). 귤숲과 양떼 언덕 그림은 00-new-woods.js
const treeA=(k,c,v=0,s)=>k==2?palmS(c):k>5?FOREST.tree[k-6](c,v,s):treeS(c,k==3,s,v),
twTree=(img,k,c,v,X,Y)=>{v||=0;const q=k==2?'p':k==3?'k':k>5?'n'+k+'_':'';img(art('t'+c+q+v,()=>treeA(k,c,v,0),68,106),X,Y,-34,-96,68,106)},
twTiny=(img,k,c,X,Y)=>{const i=k>5?Math.max(0,['#E8694F','#F2C25B','#B99BD0'].indexOf(c)):0;img(art('m'+(k>5?'#'+k+'_'+i:c+(k==2?'s':'')),()=>k==2?shellS(c):k>5?FOREST.tiny[k-6](i):mushS(c),36,36),X,Y,-18,-30,36,36)};
// 숲마다 다른 쉼터
const LAND=[
 ()=>`<path data-o="1" d="M-30-4L28-16M30-4L-28-16" fill="none" stroke="#8A5A34" stroke-width="11"/><path d="M0-14Q-30-22-18-48Q-12-40-8-44Q-10-66 6-78Q4-60 16-52Q30-30 0-14Z" fill="#F2914A" stroke="#C25A2E" stroke-width="3"/><path d="M0-16Q-14-24-4-42Q14-28 0-16Z" fill="#FFE08A"/><path d="M-76-11V-1Q-76 7 -60 7T-44-1V-11Z" fill="#96623F" stroke="#6B4028" stroke-width="3"/><ellipse data-n="1" cx="-60" cy="-11" rx="16" ry="7.500" fill="#D2A277" stroke="#6B4028" stroke-width="3.400"/><ellipse data-n="1" cx="-60" cy="-11" rx="7.500" ry="3.200" fill="none" stroke="#A8714B" stroke-width="2"/><path d="M44-11V-1Q44 7 60 7T76-1V-11Z" fill="#96623F" stroke="#6B4028" stroke-width="3"/><ellipse data-n="1" cx="60" cy="-11" rx="16" ry="7.500" fill="#D2A277" stroke="#6B4028" stroke-width="3.400"/><ellipse data-n="1" cx="60" cy="-11" rx="7.500" ry="3.200" fill="none" stroke="#A8714B" stroke-width="2"/>`,
 ()=>`<path data-o="1" d="M0 0Q3-22-1-48" fill="none" stroke="#A8714B" stroke-width="15"/><path d="${fuzz(0,-76,50,34,18,5,3)}" fill="#F7C6D0" stroke="#C98292" stroke-width="3"/><circle cx="-20" cy="-82" r="5" fill="#fff"/><circle cx="14" cy="-92" r="5" fill="#fff"/><circle cx="24" cy="-68" r="5" fill="#fff"/><path data-o="1" d="M-66-4v-14M-26-4v-14M-72-20h52" fill="none" stroke="#8A5A34" stroke-width="7"/>`,
 ()=>`<path d="M-40 2L-26-86" fill="none" stroke="#B98A5E" stroke-width="6"/><path d="M-84-62Q-74-108-24-110Q26-104 34-54Q22-64 10-55Q-2-66-14-58Q-26-68-38-60Q-50-70-62-61Q-74-70-84-62Z" fill="#F2857B" stroke="#B8574F" stroke-width="3"/><path d="M-24-109Q-46-92-38-60Q-26-68-14-58Q-4-90-24-109ZM-24-109Q-70-100-84-62Q-74-70-62-61Q-56-94-24-109ZM-24-109Q8-96 10-55Q22-64 34-54Q26-100-24-109Z" fill="#FFF6E6" opacity=".55"/><path d="M-8 2L4-18H40L48 2" fill="none" stroke="#B98A5E" stroke-width="5"/><path d="M-12-14L-2-34L10-20H44Q48-14 42-12H6Z" fill="#8FC9DE" stroke="#4F8CA8" stroke-width="3"/><path d="M52 4V-18H58V-24H63V-18H69V-24H74V-18H80V4Z" fill="#EBCB8B" stroke="#B9914F" stroke-width="3"/><path d="M62 4V-6Q66-12 70-6V4Z" fill="#B9914F"/>`,
 ()=>`<circle cy="-24" r="28" fill="#fff" stroke="#9DB6C6" stroke-width="3"/><circle cy="-66" r="21" fill="#fff" stroke="#9DB6C6" stroke-width="3"/><path d="M-18-50Q0-38 18-50L20-42Q0-30-20-42Z" fill="#E8694F" stroke="#A8412F" stroke-width="2.5"/><circle cx="-7" cy="-70" r="2.8" fill="#3A2430"/><circle cx="7" cy="-70" r="2.8" fill="#3A2430"/><path d="M0-64l14 4l-14 3Z" fill="#F09A4A"/><path d="M-19-80Q0-100 19-80Z" fill="#8FBAD6" stroke="#4D7594" stroke-width="3"/>`,
 ()=>`<path data-o="1" d="M-52 0V-60M52 0V-60" fill="none" stroke="#8A5A34" stroke-width="9"/><path d="M-66-58L-46-98H46L66-58Z" fill="#E58A7A" stroke="#A85A4C" stroke-width="3"/><path d="M-22-98L-32-58M22-98L32-58M0-98V-58" fill="none" stroke="#FFF1E2" stroke-width="7"/><path d="M-38-14H38V-4H-38Z" fill="#C99368" stroke="#8A5A34" stroke-width="3"/><circle cy="-40" r="8" fill="#FFE08A" stroke="#8A5A34" stroke-width="2.5"/>`,
 ()=>`<path d="M-76 0Q-40-46 0-46T76 0Z" fill="#7E8FC0" stroke="#56659A" stroke-width="3"/><path d="M0-104l9 20l22 2l-17 14l5 21l-19-11l-19 11l5-21l-17-14l22-2Z" fill="#FFE08A" stroke="#C99A3A" stroke-width="3" stroke-linejoin="round"/><circle cx="-44" cy="-20" r="3" fill="#FFF6D8"/><circle cx="40" cy="-16" r="3" fill="#FFF6D8"/>`,
 ...FOREST.land
];
const folkS=(h,kn)=>sheetOf(h.k,h.c,{hook:h.w?.[0]?.[2],cloth:h.cl,acc:ACCS[h.ac]?h.ac:'',yarn:h.w?.[0]?.[1]||'#C24D6B',len:14,knit:kn});
// 숲마다 늘 같은 자리에 나무와 꽃
// 퀴즈 팻말 자리: 왼쪽 아래 작은 숲 앞(집·우편함·빨랫줄·길과 떨어진 곳)
const QZP=[346,748];
const deco=new Map();
function decoOf(f){
 if(deco.has(f))return deco.get(f);
 const R=rnd(f*7+3),l=[],th=thm(f),c=cell(f),add=(t,x,y,o)=>l.push({t,x:c.x+x,y:c.y+y,...o}),tr=()=>({c:th.t[R()*3|0],v:l.length%3});
 lotsOf(f).forEach(([x,y],i)=>{
  const o=LOTS[i][0]==82||LOTS[i][0]==547?-54:54;
  add('tree',x+o,y-58-R()*8,tr());
  if(R()<.75)add('mush',x+(thk(f)>5?(o>0?-62:66):i%2?72:-60),y-52-R()*16,{c:pickR(R,['#E8694F','#F2C25B','#B99BD0'])});
  for(let j=0;j<2;j++)add('fl',x-50+R()*120,y+78+R()*8,{c:th.f[R()*2|0]})
 });
 add('sign',262,478);
 add('quiz',QZP[0],QZP[1]);
 add('land',645,400);
 // 왼쪽 아래 작은 숲: 왼쪽에 나무 셋, 가운데 벤치(tree.js WBP), 오른쪽에 퀴즈 팻말. 아랫집(자리 8)의 나무·지붕과 겹치지 않는 자리다
 add('tree',196,752,tr());
 add('tree',234,776,tr());
 add('tree',212,808,tr());
 add('fl',296,716,{c:th.f[0]});
 add('fl',316,746,{c:th.f[1]});
 add('fl',214,702,{c:th.f[0]});
 add('mush',292,752,{c:'#E8694F'});
 tr();/* 여기 있던 나무는 바로 옆집 나무와 겹쳐서 뺐다(빛깔 차례는 그대로) */
 add('tree',656,714,tr());/* 두 집 사이 나무: 왼쪽 집 주인이 서는 자리를 비켜 오른쪽으로 */
 for(let i=0;i<7;i++)add('fl',520+R()*110,690+R()*80,{c:th.f[i%2]});
 for(const x of[12,828])for(const y of x<99?[642]:[492,642])add('tree',x,y,tr());
 for(const y of[14,1112])for(const x of[356,484])add('tree',x,y,tr());
 if(th.sea)for(let i=l.length;i--;)if(l[i].x-c.x>SEAX-34)l.splice(i,1);
 if(deco.size>12)deco.delete(deco.keys().next().value);
 deco.set(f,l);
 return l
}
const pickR=(R,a)=>a[R()*a.length|0];
// 감춰 둔 빈 칸에는 푯말 대신 나무 한 그루와 꽃 몇 송이. 칸이 열리면 사라지고 푯말이 선다. 다른 나무처럼 그냥 지나다닐 수 있다
const lotWM=new Map();
function lotWild(x,f,s,l,I,img){
 let d=lotWM.get(f*12+s);
 if(!d){
  const th=thm(f),R=rnd(f*29+s*7+5),u=R()<.5?-1:1;
  d={c:th.t[R()*3|0],v:s%3,tx:u*(8+R()*14),ty:-6-R()*10,fl:[0,1,2].map(j=>[-u*(10+R()*34)+(j==2?u*52:0),6+R()*22,th.f[R()*2|0]])};
  if(lotWM.size>200)lotWM.clear();
  lotWM.set(f*12+s,d)
 }
 const X=l.x+d.tx,Y=l.y+d.ty;
 I.push([Y,()=>twTree(img,thk(f),d.c,d.v,X,Y)]);
 for(const[a,b,c]of d.fl)I.push([l.y+b,()=>hwFl(x,l.x+a,l.y+b,c)])
}
/* 새 이웃: 우리 숲에 못 보던 집이 생기면 사흘 동안 이름표를 달고, 코코가 한 번 알려 준다. 들러 보면 이름표를 뗀다.
   S.nb = {f: 숲, l: 이미 아는 집, w: 아직 안 들른 새 집 [{i, n, t, k: 코코가 말했음}]} */
const nbL=()=>S.nb?.f==S.town?.f?(S.nb?.w||[]).filter(q=>Date.now()-q.t<2592e5):[],
nbIs=h=>!h.bot&&nbL().some(q=>q.i==h.id);
function nbSee(l){
 const o=S.nb,P=l.filter(h=>!h.bot&&h.id!=S.town.id);
 // 처음이거나 내가 막 이사 왔으면, 지금 있는 집은 다 아는 집으로 친다
 if(o?.f!=S.town.f){S.nb={f:S.town.f,l:P.map(h=>h.id),w:[]};return save()}
 const nw=P.filter(h=>!o.l.includes(h.id));
 if(!nw.length)return;
 o.l=[...o.l,...nw.map(h=>h.id)].slice(-60);
 o.w=[...nbL(),...nw.filter(h=>!tkNo(h.id)).map(h=>({i:h.id,n:h.n,t:Date.now()}))].slice(-11);
 save()
}
const nbHi=i=>{if(!S.nb?.w?.some(q=>q.i==i))return;S.nb.w=S.nb.w.filter(q=>q.i!=i);save()};
// 숲의 집 목록. 집이나 모습이 바뀌면 서버가 바로 알려 준다(live.js 의 d.u 가 at 을 0으로 만든다). 그 알림을 받을 수 있는 동안
// (lw: 이 목록을 받을 때의 연결이 그대로 이어지고 내 자리를 알렸다, woodLv)에는 90초마다가 아니라 연결 확인 박자(T.wb, live.js 의 lvTick)에 맞춰 3분마다만 다시 받는다(박자가 안 오면 5분).
// 알림을 못 받는 때는 예전처럼 90초마다
const woodLv=()=>{const s=typeof LV!='undefined'&&LV.ws;return s&&typeof campsLv=='function'&&campsLv(s)?s:null};
async function wood(f,force){
 const w=T.woods.get(f),n=Date.now(),a=w?n-w.at:1e12,s=woodLv();
 if(!force&&(T.ask[f]>n||(w&&w.lw&&w.lw===s?a<170000||a<300000&&n-(T.wb||0)>4000:a<90000)))return;
 T.ask[f]=n+9000;
 try{
  const r=await api('wood?f='+f);
  T.last=Math.max(8,r.last);
  T.err=0;
  T.woods.set(f,{at:Date.now(),m:new Map(r.l.map(h=>[h.s,h])),lw:s&&woodLv()===s?s:null});
  for(const h of r.l)h.lv?LV.aw.add(h.id):LV.m.has(h.id)||LV.aw.delete(h.id);
  if(S.town?.f==f)nbSee(r.l);
  if(T.woods.size>14)T.woods.delete(T.woods.keys().next().value);
  if(S.town){twDot(r.gift);palN(r.rq);palCnt(r.fn);T.ml=(r.ml||0)+fmNew()}
 }catch(e){T.err=1;if(!T.told){T.told=1;oops(e)}}
}
const twDot=n=>{T.gift=n;$('.twb .pri .dot')?.toggleAttribute('hidden',!(n>(S.town?.gs||0)))};
const boardD=(x,t,X,Y,z=13,bg='#F4DDB4',ed='#A8714B')=>{const W=Math.max(54,t.length*z*1.1+22)+28,H=z+15+26+20;twSp(x,'b'+t+'|'+z+bg+ed+'|'+X+'|'+Y,X,Y,-W/2,-H+8,W,H,g=>boardD0(g,t,X,Y,z,bg,ed))},
boardD0=(x,t,X,Y,z,bg,ed)=>{
 x.font=`700 ${z}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo","Hiragino Sans",sans-serif`;
 const w=Math.max(54,x.measureText(t).width+22),h=z+15,T0=Y-26-h;
 x.fillStyle='#4d3a4a33';
 x.beginPath();
 x.ellipse(X,Y,20,5,0,0,7);
 x.fill();
 const b=hwBd(Math.round(w),h,(Math.abs(X*3+Y*7)|0)%4),C={F:bg,H:mix(bg,'#ffffff',.55),I:mix(ed,DINK,.72),D:DINK,P:'#8A5A34'};
 x.save();
 x.translate(X,Y);
 crPut(x,b.p,C);
 x.translate(0,T0+h/2-Y);
 x.rotate(Math.sin(X*.7+Y)*.045);
 crPut(x,b.b,C);
 x.fillStyle='#5A3650';
 x.textAlign='center';
 x.textBaseline='middle';
 x.fillText(t,0,z*.06);
 x.restore()
};
// 지도 글자의 너비: 글자마다 한 번만 재고 크기만 곱한다. 손가락으로 확대하는 동안은 장면마다 글자 크기가 달라서, 그때마다 다시 재면 끊긴다
const TXF='"Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif',TXW=new Map(),
txW=(x,t,z,g=700)=>{
 let w=TXW.get(g+t);
 if(w==null){x.font=`${g} 64px ${TXF}`;w=x.measureText(t).width/64;if(TXW.size>500)TXW.clear();TXW.set(g+t,w)}
 return w*z
};
document.fonts?.addEventListener?.('loadingdone',()=>TXW.clear());
// 이름표: 글자는 그리는 값이 비싸다. 같은 이름표는 한 번만 그려 두고 붙인다
const pill=(x,k,t,X,y,z=15,bg='#FFFAF5',fg='#5A3650')=>{
 if(k!=T.u*T.d||!spOk(x,k))return pill0(x,k,t,X,y,z,bg,fg);
 const key=t+'|'+z+bg+fg;
 let c=PLC.get(key);
 if(!c){
  if(PLC.size>300)PLC.clear();
  c=document.createElement('canvas');c.width=Math.ceil((txW(x,t,z*.86)+18)*k)+2;c.height=Math.ceil(z*1.6*k)+2;
  pill0(c.getContext('2d'),k,t,c.width/2/k,c.height/2/k,z,bg,fg);PLC.set(key,c)
 }
 x.drawImage(c,Math.round(X*k-c.width/2),Math.round(y*k-c.height/2))
},
pill0=(x,k,t,X,y,z,bg,fg)=>{
 const w=txW(x,t,z*.86)+18;
 x.font=`700 ${z*.86*k}px ${TXF}`;
 x.fillStyle=bg;
 x.beginPath();
 x.roundRect((X-w/2)*k,(y-z*.8)*k,w*k,z*1.6*k,z*.8*k);
 x.fill();
 x.fillStyle=fg;
 x.textAlign='center';
 x.textBaseline='middle';
 x.fillText(t,X*k,(y+z*.05)*k)
};
function twSize(){
 const c=$('.town canvas');
 if(!c)return null;
 const w=c.clientWidth,h=c.clientHeight,d=Math.min(2,Math.max(1.5,devicePixelRatio||1)),W=Math.round(w*d),H=Math.round(h*d);
 if(!W)return null;
 if(c.width!=W||c.height!=H){c.width=W;c.height=H}T.z||=S.opt.zm||1;
 const u0=Math.min(w,460)/390;
 T.u0=u0;
 T.u=u0*T.z;
 T.ox=(w/T.u-390)/2;
 T.vh=h/T.u;
 T.d=d;
 T.vw=w/T.u;
 const q=Math.min(3.2,u0*d*1.25);
 if(T.q!=q){T.q=q;tArt.clear()}return c
}
// 카메라가 갈 수 있는 끝. 지도 바깥(빽빽한 숲)이 조금 보일 만큼만 남긴다
const clampCam=dt=>{
 const L=[],R=fAt(2,Math.floor((T.cy+T.vh/2)/CH));
 for(const[a0,sz,view,e]of[[-140/* 구석 집이 작은 지도에 깔리지 않게 바깥까지 보여준다 */,COLS*CW,T.vw,isWood(R)&&thm(R).sea?150:110],[rowLo()*CH-210,(rowHi()+1)*CH,T.vh,96]]){
  let a=a0,m=sz-view+e;
  if(m<a)a=m=(a+m)/2;
  L.push(a,m)
 }
 // 한계선이 바뀌면(바닷가 줄로 넘어갈 때) 천천히 따라간다
 const o=T.L,
 p=T.Lm,
 far=!o||!dt||!p||p[2]!=T.vw||p[3]!=T.vh||Math.hypot(T.me.x-p[0],T.me.y-p[1])>160||Math.hypot(T.cx-p[4],T.cy-p[5])>400,
 e=far?1:Math.min(1,dt*4.5);
 T.L=far?L:L.map((v,i)=>o[i]+(v-o[i])*e);
 for(const[c,v,k]of[['cx','vx',0],['cy','vy',2]]){const a=T.L[k],m=T.L[k+1];if(T[c]<a){T[c]=a;T[v]=T['f'+c[1]]=0}else if(T[c]>m){T[c]=m;T[v]=T['f'+c[1]]=0}}
 if(T.drag||far)T.fx=T.fy=0;
 T.Lm=[T.me.x,T.me.y,T.vw,T.vh,T.cx,T.cy]
};
// 집과 쉼터는 뚫고 지나가지 못한다
const LANDB=[[34,-22,2],[18,-22,2],[62,-40,2],[28,-26,2],[46,-24,2],[56,-28,2],...FOREST.box];
function blocked(X,Y){
 const f=cellAt(X,Y);
 if(f<0)return pkBlock(X,Y);
 if(!isWood(f))return true;
 const c=cell(f),x=X-c.x,y=Y-c.y;
 if(thm(f).sea&&x>SEAX-16)return true;
 {const l=lotsOf(f);for(let i=0;i<12;i++){const[a,b]=l[i];if(Math.abs(x-a)<56&&y>b-50&&y<b+3)return!!T.woods.get(f)?.m.has(i)}}
 const L=LANDB[thk(f)];
 return Math.abs(x-645)<24&&y>384&&y<406||Math.abs(x-645)<L[0]&&y>298+L[1]&&y<298+L[2]
}
let grassP=null;

