/* ---------- 내 방 ----------
   방 그림은 roomart.js(전역 RMB)에 있고, 방에 처음 들어갈 때 한 번만 읽는다.
   이 파일의 차례: 1 물건 목록과 얻는 조건 → 2 방을 글로 적기 → 3 그리기 → 4 꾸미기 → 5 걷기, 앉기, 숨기 → 6 같이 있기
   자리는 모두 320×412 안의 숫자다. 벽은 0~186, 바닥은 186~412.
   방에 놓인 것 하나: {t 종류, v 번호, c 색(액자는 크기), x, y}. 종류는 f 바닥 물건, w 벽 물건, k 벽에 건 작품, b 바닥에 세운 작품 */
const RM_VER=document.currentScript.src.split('?')[1]||'';
const clampN=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ===== 방 둘레: 지붕, 바깥벽, 집 아래쪽, 디딤돌, 앞마당 =====
   방 그림과 같은 좌표(방은 0,0~320,412)를 쓴다. 방 뒤에 깔리고 방과 같이 커지고 작아진다. 집 색, 숲의 땅 색, 낮밤을 따른다 */
const rfNt=()=>dayTone().l>.5?1:0;
function rfPal(h){const nt=rfNt(),c=/^#[0-9a-f]{6}$/i.test(h.o)?h.o:'#F09A9F',T=thm(h.f||1),n=x=>nt?mix(x,'#352A5C',.56):x,ln=mix(c,'#4B2E42',.42);
 return{nt,n,c:n(c),l:n(mix(c,'#FFFFFF',.34)),d:n(mix(c,'#4B2E42',.16)),ln:n(ln),g:nt?mix(mix(T.g,'#4E9A78',.35),'#2C2A58',.6):T.g,v:nt?mix(mix(T.v,'#4E9A78',.35),'#2C2A58',.48):T.v,t:T.t.map(n),f:T.f.map(n),w:nt?mix(mix(c,'#FFF3E6',.72),'#5E4672',.44):mix(c,'#FFF3E6',.72)}}
const rfVar=h=>{const p=rfPal(h);return`--st1:${p.n('#FFF7EC')};--st2:${p.n('#E6D2BF')};--gr:${p.g};--rc:${p.c};--wl:${p.w};--fl:${p.nt?'#B98D8E':'#EBC8AE'};--fd:${p.nt?'#4A3550':'#FFF1DC'}`};
function rfOut(h){
 const p=rfPal(h),{n,ln}=p,P=(d,f,s,w,x='')=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${w}"`:''}${x}/>`,
  sh=(x,y,a,b)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${p.nt?'#1E1838':'#6B7F5A'}" opacity=".24"/>`,
  rr=(x,y,w,H,r)=>`M${x+r} ${y}h${w-2*r}q${r} 0 ${r} ${r}v${H-2*r}q0 ${r} ${-r} ${r}h${2*r-w}q${-r} 0 ${-r} ${-r}v${2*r-H}q0 ${-r} ${r} ${-r}z`,
  tree=(x,y,i,k=1)=>{const c=p.t[i%3],o=mix(c,'#4B2E42',.3);return`<g transform="translate(${x} ${y}) scale(${k})">${sh(4,0,34,8)+P('M0 0V-34',0,n('#A8714B'),11)}<circle cy="-62" r="36" fill="${c}" stroke="${o}" stroke-width="3"/>${P('M-31-74Q-4-92 27-82M-35-58Q-2-80 35-64M-29-42Q0-60 33-48M-14-31Q4-40 21-34',0,o,3,' opacity=".6"')}</g>`},
  fl=(x,y,i,k=1)=>{let s='';for(let a=0;a<5;a++)s+=`<circle cx="${(Math.sin(a*1.257)*5).toFixed(1)}" cy="${(-Math.cos(a*1.257)*5).toFixed(1)}" r="4.1" fill="${p.f[i%2]}"/>`;return`<g transform="translate(${x} ${y}) scale(${k})">${s}<circle r="3" fill="${n('#F2C25B')}"/></g>`},
  bush=(x,y,i,k=1)=>{const c=p.t[i%3],o=mix(c,'#4B2E42',.3);return`<g transform="translate(${x} ${y}) scale(${k})">${sh(2,1,30,6)+P('M-28 0Q-38-16-22-21Q-18-36 0-32Q14-40 22-24Q38-20 29 0Z',c,o,2.6)+P('M-18-13q8-8 18-5M2-20q9-5 16 2M-4-6q10-6 20-2',0,o,2.2,' opacity=".6"')}</g>`},
  mush=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${sh(1,0,13,4)+P('M-5 0V-11H5V0Z',n('#FFF6E6'),n('#C9A08A'),2.2)+P('M-15-9Q-14-27 0-27T15-9Z',n('#E2604F'),n('#A9433C'),2.4)}<circle cx="-6" cy="-16" r="2.6" fill="${n('#FFFFFF')}"/><circle cx="5" cy="-20" r="2.2" fill="${n('#FFFFFF')}"/><circle cx="8" cy="-13" r="1.8" fill="${n('#FFFFFF')}"/></g>`;
 let s='',a='',b='',x,y,i;
 // 풀
 for(y=-270,i=0;y<850;y+=46,i++)for(x=-470+(i%2)*32;x<800;x+=64)if(y>440&&Math.abs(x-160)>62||x<-40||x>350)a+=`M${x} ${y}l4 5l4-5`;
 s+=P(a,0,p.v,3.2);
 // 옆으로 넓은 화면에서만 보이는 나무와 덤불
 for(const q of[[-330,40,0,1.1],[-120,60,1,1],[-225,150,2,1.15],[-400,210,1,1.2],[-85,235,0,.9],[-290,310,0,1],[-150,390,1,1.1],[430,55,2,1.05],[560,25,0,1.1],[660,130,1,1.2],[480,190,0,1.1],[400,300,1,.95],[590,310,2,1.15],[720,370,0,1.1],[490,420,1,1.1]])s+=tree(...q);
 s+=bush(-60,395,2)+bush(382,405,0)+mush(-195,250,1.2)+mush(445,345,1.2)+fl(-60,290,0,1.3)+fl(-250,370,1,1.3)+fl(385,205,1,1.3)+fl(540,370,0,1.3);
 // 앞마당 길: 마을 길과 같은 천 길
 const rd='M160 430V880';s+=P(rd,0,n('#E8B8A6'),88)+P(rd,0,n('#F9DCCB'),78);a='';for(y=478;y<860;y+=44)a+=`M121 ${y}h78`;s+=P(a,0,n('#F3C5B6'),12,' stroke-linecap="butt"')+P(rd,0,n('#FFFFFF'),3,' stroke-dasharray="8 12"');
 // 지붕: 마을의 털모자 집처럼 떠 올린 지붕과 골 진 단
 s+=P('M-24-30C-34-190 40-292 160-292S354-190 344-30Z',p.c,ln,5);a=b='';
 for(y=-62,i=0;y>-270;y-=15,i++){const w=184*Math.sqrt(1-((y+20)/276)**2)-14;for(x=160-Math.floor(w/15)*15+(i%2?7.5:0);x<160+w;x+=15)a+=`M${x-4.5} ${y}l4.5 6l4.5-6`}
 for(const u of[-150,-100,-50,0,50,100,150])b+=`M${160+u} -46Q${160+u*1.02} -170 ${160+u*.36} -286`;
 s+=P(b,0,p.l,8,' opacity=".55"')+P(a,0,p.d,3,' opacity=".75"')+P('M-20-52Q160-64 340-52',0,ln,7,' opacity=".2"');
 const rib=(x0,x1,y,H)=>{let d='',e='';for(let v=x0+15;v<x1-8;v+=17){d+=`M${v} ${y+7}V${y+H-7}`;e+=`M${v+6} ${y+8}V${y+H-9}`}return P(rr(x0,y,x1-x0,H,13),p.l)+P(d,0,p.c,5)+P(e,0,n('#FFFFFF'),2,' opacity=".35"')+P(rr(x0,y,x1-x0,H,13),0,ln,4.5)};
 // 바깥벽
 s+=P('M-18-8H338V420H-18Z',p.w,ln,4.5)+P('M-9 0V412M329 0V412',0,n('#FFFFFF'),3,' opacity=".5"');
 s+=rib(-34,354,-46,45);
 // 집 아래쪽과 디딤돌
 s+=sh(160,446,204,10)+bush(4,446,1,.8)+bush(322,447,2,.8);
 if(p.nt)s+=`<radialGradient id="rfg0"><stop stop-color="#FFD9A8" stop-opacity=".6"/><stop offset="1" stop-color="#FFCB8E" stop-opacity="0"/></radialGradient><g transform="translate(160 464) scale(1 .42)"><circle cx="0" cy="0" r="150" fill="url(#rfg0)"/></g>`;
 s+=rib(-30,111,408,33)+rib(209,350,408,33);
 s+=P(rr(92,426,136,21,9),n('#DCC3AE'),n('#A98673'),3)+P(rr(92,424,136,16,8),n('#F6E8DA'),n('#A98673'),3)+P(rr(102,404,116,24,7),n('#E6D2BF'),n('#A98673'),3)+P(rr(102,403,116,18,7),n('#FFF7EC'),n('#A98673'),3)+P('M112 409h60M104 430h44',0,n('#FFFFFF'),2.4);
 s+=fl(42,462,0,1.15)+fl(66,454,1)+fl(258,456,1)+fl(284,464,0,1.15)+mush(24,484,1.05)+fl(300,520,1)+fl(103,566,1);
 return`<svg viewBox="${rfBox()}" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`}
// 서 있는 폰은 좁고 길게, 누운 폰·넓은 화면은 양옆까지. 앱의 다른 그림처럼 캔버스에 구워 넣는다(삼성 다크 모드에서 색이 안 바뀌게)
const rfBox=()=>innerWidth>innerHeight*.72&&!$('.rf.kb')?'-480 -130 1280 740':'-110 -200 540 900';
let rfC=['',null];
function rfKey(h,w){const B=rfBox(),b=B.split(' ').map(Number),u=w/320,d=Math.min(dpr()*u,Math.sqrt(8e6/(b[2]*b[3])));return[[B,h.o,h.f,rfNt(),Math.round(d*20)].join(),b,d]}
async function rfBake(h,w){const[K,b,d]=rfKey(h,w);let c=rfC[0]==K?rfC[1]:null;if(!c){c=await bake(rfOut(h),b[2]*d,b[3]*d);rfC=[K,c]}return c}
async function rfPaint(h){
 const e=$('.rfo'),w=$('.rfs')?.clientWidth;if(!e||!w)return;
 const[K,[X,Y,Q,H]]=rfKey(h,w);
 e.style.cssText=`left:${X/3.2}%;top:${Y/4.12}%;width:${Q/3.2}%;height:${H/4.12}%`;
 if(e.dataset.b==K)return;e.dataset.b=K;
 e.replaceChildren(await rfBake(h,w))}
/* 들어갈 방을 미리 그려 둔다: 문 앞에 서 있는 동안과 문으로 걸어 들어가는 동안. 들어가면(sqHtml) 그대로 쓴다.
   soft: 화면이 움직이는 동안이니 한 장면에 조금씩만, 걷는 동안에는 쉰다. 그 사이 다른 집을 그리기 시작하면 그만둔다. 한 번 더 soft 없이 부르면 남은 것을 한꺼번에 그린다 */
let rmP=null,rfN=0;
const rfCl=h=>{const mine=h.mine,gf=!mine&&!!S.town;return`rf${mine?' my':''}${gf?' gf':''}${gf&&h.sent?' gd':''}${mine||S.town&&h.pal==1?'':' vw'}`};
function rfWd(h){const b=document.createElement('div');b.className='rfpb';b.innerHTML=`<div class="${rfCl(h)}"><div class="rfs"></div></div>`;document.body.append(b);const w=b.firstChild.firstChild.clientWidth;b.remove();return w}
function rmPre(h,soft){
 if(rmP?.h==h){if(!soft)rmP.soft=0;return rmP.p}
 const q=rmP={h,soft,mem:{}},ro=!h.mine;
 let t=performance.now();
 const gap=async()=>{while(q.soft&&(performance.now()-t>6||T.me?.walk&&!T.din)){await new Promise(r=>{requestAnimationFrame(r);setTimeout(r,50)});if(rmP!=q)throw 0;t=performance.now();if(!(T.me?.walk&&!T.din))break}};
 return q.p=(async()=>{await rmArt();const H=rmHo(h,ro),w=rfWd(h);if(!w)return;await gap();await rfBake(H,w);await gap();await sqPaint(H,rmOb(H,ro),w*2,q.mem,gap)})().catch(()=>{if(rmP==q)rmP=null})
}

/* ===== 1. 물건 목록과 얻는 조건 =====
   [번호, 이름, 갈래, 무엇으로, 몇, 몇 개까지(1), 처음 하나는 그냥(0)]
   갈래: 0 앉을 것 1 탁자와 수납 2 뜨개 도구 3 인형 4 화분과 꽃 5 먹을 것 6 불빛 7 깔개 8 벽
   무엇으로: m1~m12 그 달에 뜨면(이달의 물건), r 뜬 단, d 들른 날, e 마친 수업, f 완성 사진, t 뜬 시간, y 적어 둔 실, n 적어 둔 바늘, p 주운 것 가짓수, q 퀴즈, g 뜨친, 두 자리 숫자는 도감 번호
   두 번째부터는 같은 것을 그만큼 더 하면 하나씩 생긴다 */
const RM_FLOOR=[
 [1,'Cushion',0,'r',100,2,1],[18,'Stack of knit cushions',0,'r',200],[51,'Covered stool',0,'t',5,2],[50,'Beanbag',0,'t',20,2],[53,'Long bench',0,'d',10],[14,'Knitting chair',0,'e',20,2],
 [12,'Rocking chair',0,'r',3000],[52,'Hanging chair',0,'r',2500],[49,'Blanket sofa',0,'t',100],[55,'Low daybed',0,'d',20],[9,'Bed',0,'f',2],[56,'Cradle',0,'d',25],[54,'Play tent',0,'p',15],
 [5,'Table',1,'r',0,1,1],[57,'Round table',1,'r',400],[8,'Book stack',1,'f',1,2],[11,'Desk',1,'d',14],[59,'Drawer chest',1,'y',15],[58,'Bookcase',1,'q',10],[10,'Wardrobe',1,'r',2000],[60,'Vanity',1,'d',12],
 [3,'Yarn basket',2,'y',3,2,1],[17,'Scarf basket',2,'e',5],[46,'Needle jar',2,'n',3],[47,'Button jar',2,'p',5],[48,'Knitting bag',2,'d',5],[45,'Giant yarn ball',2,'y',5,2],[41,'Yarn winder',2,'y',10],[13,'Yarn shelf',2,'e',10],
 [15,'Yarn swift',2,'r',1500],[43,'Lace blocking board',2,'e',15],[42,'Sweater mannequin',2,'f',4],[44,'Sewing table',2,'t',50],[40,'Spinning wheel',2,'r',5000],
 [6,'Cat',3,'d',30],[64,'Bunny doll',3,'21',5],[65,'teddy bear',3,'03',5],[66,'Whale doll',3,'12',5],[67,'Octopus doll',3,'11',5],[68,'Dinosaur doll',3,'13',5],[69,'Mushroom doll',3,'20',5],[63,'Fishbowl',3,'10',10],
 [61,'Gramophone',3,'t',30],[62,'Small piano',3,'t',80],
 [2,'Plant',4,'r',150,3,1],[71,'Three cacti',4,'t',10,3],[72,'Flower vase',4,'d',4,2],[73,'Knitted bouquet',4,'f',1,2],[70,'Big leaf plant',4,'r',800,2],[74,'Little tree',4,'00',20,3],
 [75,'Cocoa tray',5,'t',1],[77,'Tangerine basket',5,'e',2],[76,'Cake stand',5,'q',3],
 [80,'Three candles',6,'r',20,3],[4,'Lamp',6,'d',7,2],[78,'Tall lamp',6,'d',8,2],[79,'Star lamp',6,'30',10,2],[81,'Paper lamp',6,'32',5,3],[7,'Stove',6,'r',1000],
 [16,'Crochet rug',7,'r',0,1,1],[82,'Square rug',7,'r',60],[88,'Long rug',7,'r',700],[83,'Heart rug',7,'g',1],[84,'Patchwork rug',7,'f',3],[85,'Half-moon rug',7,'31',5],[86,'Cloud rug',7,'33',5],[87,'Strawberry rug',7,'22',5],[89,'Flower rug',7,'34',5],
 [90,'Chocolate box',5,'m2',1],[91,'Pot of sprouts',4,'m3',1],[92,'Cherry blossoms',4,'m4',1],[93,'Picnic basket',5,'m5',1],[94,'Umbrella and boots',1,'m6',1],[95,'Watermelon cushion',0,'m7',1],[96,'Plate of songpyeon',5,'m9',1],[97,'Pumpkin lamp',6,'m10',1],[98,'Roast sweet potatoes',5,'m11',1],[99,'Yarn tree',6,'m12',1]];
const RM_WALL=[
 [2,'Garland',8,'r',100,2,1],[58,'Sock line',8,'r',10],[62,'Small curtain',8,'y',1],[55,'Needle frame',8,'n',1],[53,'Star lights',8,'d',2,2],[3,'Clock',8,'d',3],[40,'Yarn ball clock',8,'t',3],[63,'Heart hanging',8,'p',3],
 [7,'Needle pocket',8,'e',1],[8,'Yarn hank rack',8,'e',3],[45,'Macrame hanging',8,'e',6],[41,'Round mirror',8,'d',6],[44,'Flip calendar',8,'d',9],[4,'Picture frame',8,'f',1],[6,'Tapestry',8,'f',2],[49,'Hat rack',8,'f',3],
 [54,'Flower wreath',8,'r',250],[43,'Plant shelf',8,'r',350,2],[5,'Shelf',8,'r',500],[50,'Scarf rack',8,'r',900],[56,'Round window',8,'r',1200],[47,'Knitted wall lamp',8,'t',8,2],[42,'Teacup shelf',8,'t',15],[48,'Lantern',8,'d',15,2],
 [51,'Tool board',8,'n',5],[57,'Rainbow hanging',8,'y',7],[59,'Moon lamp',8,'q',5],[52,'Postcard line',8,'g',3],[60,'Leaf garland',8,'02',5],[46,'Dreamcatcher',8,'04',5],[61,'Bird carving',8,'23',5],
 [64,'Lucky pouch',8,'m1',1],[65,'Glass wind chime',8,'m8',1]];
const RMI=new Map([['f',RM_FLOOR],['w',RM_WALL]].flatMap(([t,L])=>L.map(([v,n,g,k,s,m=1,fr=0])=>[t+v,{id:t+v,t,v,n,g,k,s,m,fr}])));
// 실제로 작은 물건은 의자 옆에서 어울리게 줄여 그린다
const RM_SMALL=new Set([46,47,48,63,64,65,66,67,69,71,72,73,75,76,77,79,80,81,90,91,92,93,94,95,96,97,98]);

const sqFin=()=>S.projects.filter(p=>p.status=='done'&&p.photos?.length).length;
const rmHours=()=>Math.floor((Object.values(S.days).reduce((t,d)=>t+(d.sec||0),0)+running())/3600);
/* 이달의 물건: 그 달에 한 단이라도(재기만 했으면 10분) 뜨면 하나 생긴다. 놓쳐도 이듬해 그 달에 또 온다.
   생기면 작은 알림(칭호 알림과 같은 자리)으로 한 번 알려 준다. S.moA는 알려 준 물건들 */
const moIt=(m=new Date().getMonth()+1)=>[...RMI.values()].find(it=>it.k=='m'+m),
moGot=m=>+Object.keys(S.days||{}).some(k=>{const d=S.days[k];return+k.slice(5,7)==m&&d&&(d.rows>0||d.cm>0||d.sec>=600)});
async function moPic(id){
 await rmArt();
 const g=rmGeo({w:[]},{t:id[0],v:+id.slice(1),c:0,x:0,y:0}),m=Math.max(g.h[2],g.h[3])*1.14;
 return bake(`<svg viewBox="${g.h[0]+g.h[2]/2-m/2} ${g.h[1]+g.h[3]/2-m/2} ${m} ${m}">${g.s}</svg>`,168,168)
}
function moChk(){
 const it=S.town&&moIt();
 if(!it||S.rmo?.[it.id]||S.moA?.includes(it.id)||!moGot(+it.k.slice(1)))return;
 S.moA=[...S.moA||[],it.id];
 save();
 moShow(it)
}
async function moShow(it,c){
 if(!c)try{c=await moPic(it.id)}catch(e){}
 if(ttlBusy()||ttlPd||document.querySelector('.ttln'))return void setTimeout(()=>moShow(it,c),2500);
 ttlShow('',`<div class="ttln mon" role="status"><em class="mop" aria-hidden="true"></em><span><small>You got this month's item</small><b>${it.n}</b></span><button type="button" class="btn" data-a="moPut" data-id="${it.id}">Put in room</button></div>`);
 if(c)document.querySelector('.mon .mop')?.append(c);
 fx('put')
}
// 달력의 달 이름 옆 동그라미와, 누르면 나오는 열두 달 물건. 그림은 한 번 구워 두고 나눠 쓴다
const moCv=new Map(),
moNm=m=>new Date(2027,m-1,1).toLocaleDateString(document.documentElement.lang||'ko',{month:'short'}),
moBtn=m=>{const it=S.town&&moIt(m);return it?`<button type="button" class="cmo${rmOwn(it)?' on':''}" data-a="moSheet" data-mo="${it.id}" aria-label="See the year's items"></button>`:''};
async function moFill(r){
 for(const e of r.querySelectorAll('[data-mo]')){
  const id=e.dataset.mo;
  try{if(!moCv.has(id))moCv.set(id,await moPic(id))}catch(x){return}
  if(!e.isConnected)continue;
  const c=moCv.get(id),k=c.cloneNode();
  k.getContext('2d').drawImage(c,0,0);
  e.replaceChildren(k)
 }
}
function moSheet(){
 const L=[...Array(12)].map((_,i)=>moIt(i+1)),n=L.filter(rmOwn).length,now=moIt();
 smk('mo',moSheet);
 sheet(`<h2>A year of items</h2><p class="muted" style="margin-top:-8px">${n?`You have ${n} of 12. `:''}Knit one row in a month and you get an item for your room. If you miss it, it comes back the same month next year.</p><div class="rmt mot">${L.map((it,i)=>{const on=rmOwn(it);return`<button type="button" class="${on?'':'off'}${it==now?' mnow':''}" data-a="moTap" data-id="${it.id}"><em${on?' class="on"':''}>${moNm(i+1)}</em><i data-mo="${it.id}"></i><small>${it.n}</small></button>`}).join('')}</div>`);
 moFill($('#sheet'))
}
function rmStat(k){
 if(k[0]=='m')return moGot(+k.slice(1));
 if(k=='r')return uqRows();
 if(k=='d')return uqDays();
 if(k=='e')return edC();
 if(k=='f')return sqFin();
 if(k=='t')return rmHours();
 if(k=='y')return S.yarns.length;
 if(k=='n')return(S.ndl||[]).length;
 if(k=='p')return dxAll.filter(q=>S.dex?.[q]).length;
 if(k=='q')return Object.keys(S.qz||{}).length+Object.keys(S.qp||{}).length;
 if(k=='g')return S.pn||0;
 return S.dex?.[k]||0}
// i번째 하나를 받으려면 얼마나 해야 하나
const rmNeed=(it,i)=>it.s*(i-it.fr);
// 지금 몇 개 가졌나. 한 번 받은 것은 기록이 줄어도 그대로다(S.rmo)
const rmCalc=(it,v)=>Math.min(it.m,it.fr+(it.s?Math.floor(v/it.s):0));
const rmOwn=it=>Math.max(S.rmo?.[it.id]||0,rmCalc(it,rmStat(it.k)));
const rmDex=k=>DEX[k[0]].l[k[1]][0];
// 다음 하나까지: 짧은 글(물건 밑)과 긴 글(눌렀을 때)
function rmShort(it){if(it.k[0]=='m')return'1 row this month';const n=rmNeed(it,Math.min(it.m,rmOwn(it)+1)),v=Math.min(n,rmStat(it.k)),k=it.k;
 return k=='r'?`Rows ${v}/${n}`:k=='d'?`Visits ${v}/${n}`:k=='e'?`Lessons ${v}/${n}`:k=='f'?`Finished photos ${v}/${n}`:k=='t'?`Knitting ${v}/${n} h`:k=='y'?`Yarn saved ${v}/${n}`:k=='n'?`Needles saved ${v}/${n}`:k=='p'?`Kinds found ${v}/${n}`:k=='q'?`Quizzes ${v}/${n}`:k=='g'?`Knit pals ${v}/${n}`:`${rmDex(k)} ${v}/${n}`}
function rmLong(it){if(it.k[0]=='m')return'Knit one row this month and it\'s yours. If you miss it, it comes back next year';const n=rmNeed(it,Math.min(it.m,rmOwn(it)+1)),v=rmStat(it.k),k=it.k;
 return k=='r'?`Unlocks after ${n} row${(n)==1?'':'s'}. You have ${v}`:k=='d'?`Unlocks after ${n} day${(n)==1?'':'s'} of visits. You have ${v}`:k=='e'?`Finish ${n} lessons to get it. You're at ${v} now. Repeats count too`:k=='f'?`Add photos to finished projects to get it. Needed: ${n}, so far: ${v}`
  :k=='t'?`Knit for ${n} hours in all to get it. So far: ${v} h`:k=='y'?`Add yarn to your yarn box to get it. Needed: ${n}, so far: ${v}`:k=='n'?`Add needles to your needle case to get it. Needed: ${n}, so far: ${v}`:k=='p'?`Pick up ${n} different kinds of finds in the woods to get it. So far: ${v}`
  :k=='q'?`Solve quizzes to get it. Needed: ${n}, so far: ${v}`:k=='g'?`Make knit pals to get it. Needed: ${n}, so far: ${v}`:`Find this in the woods to get it: ${rmDex(k)} × ${n}. So far: ${v}`}
const rmNear=it=>Math.min(1,rmStat(it.k)/(rmNeed(it,rmOwn(it)+1)||1));
// 새로 생긴 물건 이름들. 처음 보는 폰에서는 적어만 둔다
function rmNews(){const first=!S.rmo,o=S.rmo||={},N=[];for(const it of RMI.values()){const n=rmOwn(it);if(n>(o[it.id]||0)){o[it.id]=n;N.push(it.n)}}if(N.length)save();return first?null:N}
// 수업을 마쳤을 때 생긴 물건 이름 (learn.js)
const rmGift=(a,b)=>[...RMI.values()].find(it=>it.k=='e'&&rmCalc(it,b)>rmCalc(it,a))?.n;
// 방 크기: [크기, 이름, 완성 사진 몇 장, 물건 자리]. 100단마다 한 자리씩 더 늘고, 한 번 넓어진 방은 줄지 않는다(S.rmz)
const RM_STEP=[[3,'Small room',0,18],[4,'Medium room',1,28],[5,'Large room',3,40]];
const sqN=()=>{const n=Math.max(S.rmz||3,...RM_STEP.filter(q=>sqFin()>=q[2]).map(q=>q[0]));if(n>(S.rmz||3))S.rmz=n;return n},rmMax=()=>Math.min(60,[0,0,0,18,28,40][sqN()]+Math.floor(uqRows()/100));

// 다음 크기까지: 꾸미기의 '곧 생겨요' 맨 위와 집 관리에 보인다
const rmNx=()=>RM_STEP.find(q=>q[0]>sqN()),
rmNxT=()=>{const q=rmNx();return q?`Finished photos needed for ${q[1]}: ${q[2]}. Now: ${sqFin()}`:'This is the biggest room'},
rmPic=i=>`<svg viewBox="-0 0 120 90" aria-hidden="true">${window.RMB?.step?.[i]||''}</svg>`,
rmCard=()=>{const q=rmNx();return q?`<button type="button" class="rbg" data-a="rmBig">${rmPic(RM_STEP.indexOf(q))}<span><b>Bigger room</b><small>${rmNxT()}</small><i style="--w:${Math.round(sqFin()/q[2]*100)}%"></i></span></button>`:''};
// w: 사진을 올리기 전 크기. 넓어졌으면 그 크기를, 아니면 0을 준다
function rmGrow(w){const n=Math.max(w,sqN());if(n>w)save();return S.town&&n>w?n:0}
// g: 방금 넓어졌을 때 보여 주는 축하
async function rmBig(g,go,dy){
 try{await rmArt()}catch(e){}
 const f=sqFin(),n=sqN(),nx=rmNx(),me=RM_STEP.findIndex(q=>q[0]==n),l=nx?S.projects.filter(p=>p.status=='done'&&!p.photos?.length).slice(-4).reverse():[];
 smk('rmb',()=>rmBig(0,go,dy));
 sheet(`<h2>${g?'Your room got bigger':'Bigger room'}</h2><p class="muted" style="margin-top:-8px">${g?`Your finished photo made this a ${RM_STEP[me][1]}. There is space for ${RM_STEP[me][3]-RM_STEP[me-1][3]} more items.`:'Finish a project and add a photo to make your room bigger. Once it grows, it never shrinks.'}</p><ol class="rst">${RM_STEP.map(([s,t,c,m],i)=>`<li class="${s<n?'ok':s==n?'me':''}">${rmPic(i)}<span><b>${t}</b><small>${c?`Finished photos: ${c}`:'The room you start with'}</small><small>Space for ${m} items</small></span><em>${s<n?'Done':s==n?'My room now':`${f}/${c} photo${(c)==1?'':'s'}`}</em></li>`).join('')}</ol><p class="muted">Every 100 rows adds space for one more item. You have ${rmMax()} spaces now.</p>${l.length?`<p class="pl">Just needs a photo</p><div class="grp">${l.map(p=>gon('mvPic" data-id="'+p.id,esc(p.name),'Finished! Just one photo to go')).join('')}</div>`:''}${g?`<button class="btn main wd" data-a="rmSee">See my room</button>${go?`<button type="button" class="lkp" data-a="${dy?'rmDye':'openP'}" data-id="${go}">Back to the project</button>`:''}`:''}`);
 paint($('#sheet'));if(g){fx('big');hap('win');hearts()}
}

/* ===== 2. 방을 글로 적기 =====
   y<크기><액자를 스스로 정했나 0|1> 다음에 하나마다 여덟 글자: 종류 번호2 색 x2 y2 */
const b36=(n,l)=>Math.round(n).toString(36).padStart(l,'0');
const sqEnc=o=>'y'+o.n+(o.fix?1:0)+o.it.map(q=>q.t+b36(q.v,2)+b36(q.c||0,1)+b36(q.x,2)+b36(q.y,2)).join('');
const rmOk=(t,v)=>t=='k'||t=='b'?v>=0&&v<8:RMI.has(t+v);
const rmCl=(t,x,y)=>t=='f'||t=='b'?[clampN(x,18,302),clampN(y,206,394)]:[clampN(x,30,290),clampN(y,24,150)];
const rmPut=(it,t,v,c,x,y)=>{if(rmOk(t,v)&&it.length<60){const[a,b]=rmCl(t,x,y);it.push({t,v,c,x:a,y:b})}};
// 처음 들어온 사람의 방
const RM_START=[['f',16,166,352],['f',2,206,222],['f',5,66,250],['f',3,262,330]];
// 벽 자리: 예전 방의 벽 물건은 왼쪽부터 차례로 여기에 건다
const RM_HANG=[[122,74],[207,82],[276,50],[165,146],[100,146],[222,146],[60,26],[165,24],[215,28],[284,26]];
function sqDec(s){s=String(s||'');const g=c=>parseInt(c,36)||0,it=[];if(!s){for(const[t,v,x,y]of RM_START)rmPut(it,t,v,0,x,y);return{n:3,fix:0,it}}
 let m=/^y([2-5])([01])((?:[fwkb][0-9a-z]{7})*)$/.exec(s);
 if(m){for(let i=0;i<m[3].length;i+=8){const q=m[3].slice(i,i+8);rmPut(it,q[0],g(q.slice(1,3)),g(q[3]),g(q.slice(4,6)),g(q.slice(6,8)))}return{n:+m[1],fix:+m[2],it}}
 return rmOld(s)}
// 예전 방(178까지): 320×380 좌표, 벽 물건은 한 줄. 더 예전에는 칸마다 한 글자
function rmOld(s){const g=c=>parseInt(c,36)||0,it=[],wall=[];
 const add=(t,a,x,y)=>{if(t=='f')a>=26?rmPut(it,'b',a-26,0,x,186+y*.93):rmPut(it,'f',a,0,x,186+y*.93);else if(a>1)wall.push([x,a])};
 const m=/^z([2-5])((?:[fw][0-9a-z]{5})*)$/.exec(s);let n=m?+m[1]:+s[0];
 if(m)for(let i=0;i<m[2].length;i+=6){const q=m[2].slice(i,i+6);add(q[0],g(q[1]),g(q.slice(2,4)),g(q.slice(4,6)))}
 else if(n>=2&&n<=5&&s.length>=1+n*n+n){[...s.slice(1,1+n*n)].forEach((x,i)=>g(x)&&add('f',g(x),(i%n+.5)*320/n,(Math.floor(i/n)+.9)*230/n));[...s.slice(1+n*n,1+n*n+n)].forEach((x,i)=>g(x)&&add('w',g(x),(i+.5)*320/n))}
 else n=3;
 wall.sort((a,b)=>a[0]-b[0]).slice(0,10).forEach(([,a],i)=>{const[x,y]=RM_HANG[i];a>=10?rmPut(it,'k',a-10,i?0:1,x,y):rmPut(it,'w',a,0,x,y)});
 return{n:Math.max(3,n),fix:wall.length?1:0,it}}
// 코코 주민 일곱 집: [벽지와 바닥, 놓인 것]. 서버는 방을 모르고, 앱이 성격에 맞게 꾸며 보여 준다
const RM_FOLK=[
 // 소매: 느려도 매일. 하늘색 털실이 가득한 방
 ['00000',[['f',86,164,346,3],['f',45,50,250,3],['f',14,252,268,3],['f',18,196,216,0],['f',41,120,214,0],['f',3,60,366,0],['f',80,282,344,0],['k',0,122,72,1],['w',45,204,74,0],['k',1,274,50,2]]],
 // 실나무: 풀고 다시 뜨기. 난로가 있는 가을 방
 ['50000',[['f',82,160,340,0],['f',7,110,222,0],['f',12,62,300,2],['f',17,250,346,0],['f',41,250,250,0],['f',74,196,214,0],['f',15,56,372,0],['k',0,126,74,1],['w',60,204,24,0],['k',1,206,84,2]]],
 // 덜뜬이: 색 욕심
 ['11000',[['f',84,160,336,0],['f',50,64,268,2],['f',45,258,262,5],['f',71,118,212,0],['f',13,196,214,0],['f',81,42,344,0],['f',67,272,356,0],['w',57,206,78,0],['w',53,170,20,0],['k',0,122,82,0],['k',1,276,50,2]]],
 // 모자집 도토리: 밤에 뜬다. 별밤 벽지에 달과 별
 ['40000',[['f',86,162,344,7],['f',55,84,254,7],['f',78,196,216,0],['f',79,262,256,0],['f',75,250,336,0],['f',18,48,350,0],['w',59,190,52,0],['k',0,122,82,0],['w',46,274,46,0],['w',53,168,16,0]]],
 // 바늘도치: 이제 막 배웠다. 작은 살림
 ['20000',[['f',87,160,342,0],['f',5,70,256,0],['f',46,196,214,0],['f',8,258,330,0],['f',2,120,214,0],['f',48,54,350,0],['f',65,254,250,0],['k',0,118,72,0],['k',1,194,64,2],['k',2,264,48,2],['w',63,224,124,0]]],
 // 자투리: 딴생각. 음악과 보라색
 ['30000',[['f',85,160,340,5],['f',62,112,220,0],['f',49,250,280,5],['f',61,196,214,0],['f',70,38,248,0],['f',52,58,350,5],['f',72,284,352,0],['w',56,206,72,0],['k',0,122,68,0],['w',55,276,46,0]]],
 // 느린이: 서두르지 않는다. 아침 햇살이 드는 느긋한 방
 ['03000',[['f',88,148,366,0],['f',53,74,222,2],['f',40,194,220,3],['f',57,58,305,2],['f',51,150,280,3],['f',64,30,389,0],['f',17,270,361,0],['k',0,121,72,1],['w',44,200,66,3],['w',40,270,48,2]]]];
const rmFolk=h=>{const q=RM_FOLK[h.bot-1];if(!q)return null;const o={n:4,fix:1,it:[]};q[1].forEach(([t,v,x,y,c])=>rmPut(o.it,t,v,c,x,y));return o};
// 액자를 한 번도 안 만졌으면 작품 두 개를 창문 옆에 걸어 둔다
function sqHg(o,h){if(!o.fix&&!o.it.some(q=>q.t=='k'))(h.w||[]).slice(0,2).forEach((w,i)=>rmPut(o.it,'k',i,i?2:1,...RM_HANG[i]));return o}
function sqMine(){const o=sqDec(S.myr);o.n=sqN();return o}

/* ===== 3. 그리기 ===== */
let rmL=null;
const rmArt=()=>window.RMB?Promise.resolve(1):rmL||=new Promise((ok,no)=>{const s=document.createElement('script');s.src='roomart.js?'+RM_VER;s.onload=()=>ok(1);s.onerror=()=>{rmL=null;s.remove();no(Error('net'))};document.head.append(s)});
// 실 색: 0은 그림의 원래 색
const RM_COL=['','#E8909F','#F0C98B','#A3C2CB','#9FC092','#B9A0D2','#FFF3E4','#7C89B5'],RM_CNAME=['Original color','Pink','Yellow','Sky','Green','Purple','Cream','Navy'];
const rmA=q=>q.t=='f'?RMB.item.f[q.v]:q.t=='w'?RMB.item.w[q.v]:null;
const rmRug=q=>q.t=='f'&&rmA(q)?.z=='rug';
const rmK=(n,q)=>q.t=='w'?RMB.K.WALL_K*(rmA(q).w>74?.86:.95):q.t=='k'?[.5,.58,.42][q.c]||.5:(RMB.K.ITEM_K[n]||1)*(q.t=='f'&&RM_SMALL.has(q.v)?.72:1);
// 바닥에 세운 작품: 작은 받침 위에
function sqWf(h,j){const w=h.w?.[j];return w?RMB.stand(workArt(w.k,w.c,0,w.m,w.fz),RMB.sbot[w.k],w.c):''}
const sqWk=(h,j)=>{const w=h.w?.[j];return w?RMB.frame(w.d?w.ph>0?'done':'lace':'wip',workPart(w,j),[w.c]):''};
// 물건 하나: s 그림, b 그림이 들어가는 네모, h 손으로 누르는 네모(둘 다 물건 자리가 0,0), z 겹치는 순서
function rmGeo(h,q){
 if(q.t=='k'){const s=sqWk(h,q.v);return s&&{s,b:[-90,-94,184,196],h:[-70,-74,140,148],z:1}}
 if(q.t=='b'){const s=sqWf(h,q.v);return s&&{s,b:[-52,-114,104,126],h:[-36,-108,72,110],z:10+Math.round(q.y)}}
 const a=rmA(q);if(!a)return null;
 const s=typeof a.s=='string'?a.s:a.s(q.c&&a.col&&RM_COL[q.c]?RMB.tint(RM_COL[q.c]):undefined),w=a.w/2,t=a.top;
 if(q.t=='w')return{s,b:[-w-16,t-16,a.w+34,-t*2+42],h:[-w,t,a.w,-t*2+6],z:1};
 return{s,b:[-w-24,t-22,a.w+52,-t+44],h:[-w,t,a.w,-t+4],z:a.z=='rug'?3:10+Math.round(q.y-(a.sit&&!a.hide&&a.top>-45?(a.d||0)+8:0))}}
const rmLit=q=>rmA(q)?.light;
function rmShell(h,o,D,nt){const w=mix(h.o,'#FFF3E6',.72),wall=/^#[0-9a-f]{6}$/i.test(w)?w:'';let s=RMB.shell({wp:D[0],fl:D[1],night:nt,wall});
 for(const q of o.it){const l=rmLit(q);if(!l)continue;const k=rmK(o.n,q);
  s+=q.t=='f'?RMB.light(q.x+l[0]*k,q.y+(l[1]+56)*k,k,nt):RMB.h.glow(q.x+l[0]*k,q.y+l[1]*k,nt?92:54,nt?84:48,nt?'#FFCB8E':'#FFE6BE',nt?.06:.05,nt?12:7)}
 return`<svg viewBox="0 0 320 412">${s}</svg>`}
function sqAt(e,q,g,k){const u=e.style;u.left=(q.x+g.b[0]*k)/3.2+'%';u.top=(q.y+g.b[1]*k)/4.12+'%';u.width=g.b[2]*k/3.2+'%';u.height=g.b[3]*k/4.12+'%';u.zIndex=g.z}
// 방 한 장: 벽과 바닥, 불빛, 그 위에 물건마다 한 장씩. mem을 주면 한 번 그린 물건은 다시 안 그린다. gap을 주면 mem에 그려 두기만 한다
async function sqPaint(h,o,w,mem={},gap){await rmArt();const D=dcOf(h),nt=dayTone().l>.5?1:0,H=w*412/320,C=[];if(h.w?.length)hallX(h.w);
 const key=[D,nt,h.o,w,...o.it.filter(rmLit).map(q=>[q.t,q.v,q.x,q.y])].join();
 if(mem.k!=key){mem.sh=await bake(rmShell(h,o,D,nt),w,H);mem.k=key}
 mem.sh.style.zIndex=0;C.push(mem.sh);const M=mem.m||=new Map();if(gap)await gap();
 for(const q of o.it){const g=rmGeo(h,q);if(!g)continue;const k=rmK(o.n,q),W=Math.ceil(g.b[2]*k/320*w),id=[q.t,q.v,q.c,W].join();
  let c=M.get(id);if(!c){c=await bake(`<svg viewBox="${g.b.join(' ')}">${g.s}</svg>`,W,W*g.b[3]/g.b[2]);M.set(id,c)}
  if(gap){await gap();continue}
  const d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);d.className='sqit';sqAt(d,q,g,k);d.sq=q;C.push(d)}
 return C}
let SQ=null;
async function sqDraw(){const v=$('.sqv'),me=SQ;if(!v||!me)return;const no=me.dn=(me.dn||0)+1;let C;
 try{C=await sqPaint(me.h,me.o,me.cw||=v.clientWidth*2,me.mem||={})}catch(e){if(SQ==me)toast('Couldn\'t load the room pictures. Check your internet');return}rmX();
 const i=$('.sqv>i');if(!i||SQ!=me||me.dn!=no)return;i.replaceChildren(...C);sqKs();sqSl();if(!me.up){me.up=1;for(const[i,p]of me.pp)if(!(i==(S.town?.id||'me')&&(SJ||p.e.classList.contains('go'))))sqRest(p)}else sqRe()}
// 가구가 바뀐 뒤: 앉거나 숨은 사람만 제자리에서 다시 고른다
function sqRe(){if(!SQ||$('.sqv.ed'))return;for(const p of SQ.pp.values())if((p.at||p.hid)&&!p.e.classList.contains('go')){sqUpright(p);sqPos(p,p.x,p.y,p.y+10,0);sqRest(p)}}

/* ===== 4. 꾸미기 ===== */
function sqBx(q){const g=rmGeo(SQ.h,q);if(!g)return[0,0,0,0];const k=rmK(SQ.o.n,q);return[q.x+g.h[0]*k,q.y+g.h[1]*k,g.h[2]*k,g.h[3]*k]}
const sqPct=([l,t,w,h])=>`left:${l/3.2}%;top:${t/4.12}%;width:${w/3.2}%;height:${h/4.12}%`;
// 고른 물건: 둘레 점선, 빼기 단추, 색(액자는 크기) 고르기
function sqSl(){const b=$('.sqsl'),r=$('.sqcl');if(!b||!SQ)return;const q=window.RMB?SQ.sel:null;b.hidden=!q;const kind=!q?'':q.t=='k'?'size':rmA(q)?.col?'color':'';r.hidden=!kind;if(!q)return;b.style.cssText=sqPct(sqBx(q));if(!kind)return;
 r.classList.toggle('up',q.y>330);
 r.innerHTML=kind=='size'?[[2,'Smaller'],[0,'Medium'],[1,'Larger']].map(([c,n])=>`<button type="button" class="sz" data-a="sqCol" data-id="${c}" aria-pressed="${q.c==c}">${n}</button>`).join('')
  :RM_COL.map((c,i)=>`<button type="button" data-a="sqCol" data-id="${i}" aria-pressed="${(q.c||0)==i}" aria-label="${RM_CNAME[i]}"><i style="background:${c||'conic-gradient(#E8909F,#F0C98B,#9FC092,#A3C2CB,#E8909F)'}"></i></button>`).join('')}
const rmCnt=(t,v)=>SQ.o.it.filter(q=>q.t==t&&q.v==v).length;
// 서랍: 가진 것 / 곧 생겨요 / 내 작품
function sqPick(){const e=$('#sqp');if(!e||!SQ||SQ.ro||!window.RMB)return;const tb=SQ.tb||'own',all=[...RMI.values()];
 const cell=(id,name,sub,badge,off)=>`<button type="button" data-a="sqSet" data-id="${id}"${off?' class="off"':''}><i data-t="${id}"></i>${badge?`<em data-n="${id}"${rmFull(badge)}>${badge}</em>`:''}<small>${name}</small>${sub?`<small class="sb">${sub}</small>`:''}</button>`;
 const own=t=>all.filter(it=>it.t==t&&rmOwn(it)).sort((a,b)=>a.g-b.g).map(it=>cell(it.id,it.n,'',rmBadge(it.t,it.v))).join('');
 const mo=moIt(),soon=all.filter(it=>rmOwn(it)<it.m&&it.s&&(it.k[0]!='m'||it==mo)).sort((a,b)=>(b==mo)-(a==mo)||rmNear(b)-rmNear(a)).map(it=>cell(it.id,it.n,rmShort(it),rmOwn(it)?rmBadge(it.t,it.v):'',!rmOwn(it))).join('');
 const wk=t=>(SQ.h.w||[]).slice(0,8).map((w,j)=>cell(t+j,esc(w.n),'',rmBadge(t,j))).join('');
 const box=(n,s)=>s?`<p class="pl">${n}</p><div class="rmt">${s}</div>`:'';
 e.innerHTML=`<div class="sqsg">${[['own','Mine'],['soon','Coming soon'],['work','My projects']].map(([k,n])=>`<button type="button" data-a="sqTab" data-id="${k}" aria-pressed="${tb==k}">${n}</button>`).join('')}</div>`
  +(tb=='own'?'<p class="muted" id="sqc"></p>'+box('For the floor',own('f'))+box('For the wall',own('w')):tb=='soon'?`${rmCard()}<p class="muted">Closest first. Tap one to see how to get it.</p><div class="rmt">${soon}</div>`
  :wk('k')?box('Hang on the wall in a frame',wk('k'))+box('Stand on the floor',wk('b')):'<p class="muted">Nothing to show yet. Your projects will appear here once you start one.</p>');
 rmNote();rmThumb(e);if(tb=='soon')paint(e)}
// 놓은 것/가진 것
const rmBadge=(t,v)=>{const n=rmCnt(t,v),it=RMI.get(t+v);return`${n}/${Math.max(n,it?rmOwn(it):1)}`};
const rmFull=b=>{const[a,n]=b.split('/');return a==n?' class="on"':''};
const rmTallies=()=>document.querySelectorAll('#sqp em[data-n]').forEach(e=>{const b=rmBadge(e.dataset.n[0],+e.dataset.n.slice(1));e.textContent=b;e.className=rmFull(b)?'on':''});
// 작은 그림은 화면에 보일 때 하나씩 그린다
function rmThumb(e){const me=SQ,M=me.th||=new Map(),io=new IntersectionObserver(async L=>{for(const x of L){if(!x.isIntersecting)continue;const i=x.target,id=i.dataset.t;io.unobserve(i);let c=M.get(id);
  if(!c){const g=rmGeo(me.h,{t:id[0],v:+id.slice(1),c:0,x:0,y:0});if(!g)continue;const m=Math.max(g.h[2],g.h[3])*1.14,b=[g.h[0]+g.h[2]/2-m/2,g.h[1]+g.h[3]/2-m/2,m,m];c=await bake(`<svg viewBox="${b.join(' ')}">${g.s}</svg>`,160,160);M.set(id,c)}
  if(i.isConnected)i.replaceChildren(c)}},{rootMargin:'160px'});e.querySelectorAll('i[data-t]').forEach(i=>io.observe(i))}
function rmNote(){const t=$('#sqc');if(!t||!SQ)return;const n=SQ.o.it.length,m=rmMax();t.textContent=`Tap to place, drag to move. ${n}/${m} placed`;}
function sqKeep(){SQ.o.fix=1;S.myr=sqEnc(SQ.o);SQ.dt=1;save()}
// 새 물건은 다른 물건과 가장 덜 겹치고 가장 먼 곳에. 벽은 창문과 문을 피하고, 앞에 선 가구에 가리는 것도 겹친 것으로 센다. 바닥은 현관 깔개를 비워 둔다
function sqSpot(t,v){const wall=t=='w'||t=='k',V=SQ.o.it.filter(q=>!rmRug(q)&&(wall||q.t!='w'&&q.t!='k')).map(sqBx),
 ov=(x,y)=>{const[l,u,w,h]=sqBx({t,v,c:0,x,y});return V.reduce((s,[a,b,c,d])=>s+Math.max(0,Math.min(l+w,a+c)-Math.max(l,a))*Math.max(0,Math.min(u+h,b+d)-Math.max(u,b)),0)/(w*h)},L=SQ.o.it.filter(q=>(q.t=='w'||q.t=='k')==wall&&!rmRug(q)),X=wall?[165,122,207,100,222,144,186]:[160,90,230,55,265,125,195],Y=wall?[74,110,50,140,92,125]:[300,255,345,225,380];let B=null;
 for(const y of Y)for(const x of X){if(wall?x>215&&y>80:y>360&&x>90&&x<230)continue;const d=Math.min(76,...L.map(q=>Math.hypot(q.x-x,(q.y-y)*(wall?1:1.4))))-ov(x,y)*150;if(!B||d>B[2]+.5)B=[x,y,d]}return B}
let SD=null;
function sqHit(x,y){const L=SQ.o.it.filter(q=>{const[l,t,w,h]=sqBx(q);return x>=l&&x<=l+w&&y>=t&&y<=t+h});if(L.length<2)return L[0]||null;const z=q=>rmGeo(SQ.h,q).z*100+SQ.o.it.indexOf(q),P=L.filter(q=>sqInk(q,x,y)),C=P.length?P:L;return C.includes(SQ.sel)?SQ.sel:C.sort((a,b)=>z(b)-z(a))[0]}
// 그 자리에 물건의 그림이 있나(빈 네모 자리면 아니다). 손끝이 굵으니 둘레 6만큼까지 본다
function sqInk(q,x,y){const c=[...document.querySelectorAll('.sqit')].find(c=>c.sq==q),g=c&&rmGeo(SQ.h,q);if(!g)return true;const k=rmK(SQ.o.n,q),s=c.width/(g.b[2]*k),r=Math.max(1,Math.round(6*s)),X=Math.round((x-q.x-g.b[0]*k)*s)-r,Y=Math.round((y-q.y-g.b[1]*k)*s)-r;
 try{const d=c.getContext('2d').getImageData(X,Y,r*2,r*2).data;for(let i=3;i<d.length;i+=16)if(d[i]>60)return true;return false}catch(e){return true}}
const sqPt=e=>{const b=$('.sqv').getBoundingClientRect();return[(e.clientX-b.left)/b.width*320,(e.clientY-b.top)/b.height*412]};
document.addEventListener('pointerdown',e=>{const g=e.target.closest?.('.sqe');if(!g||!SQ||SD||!window.RMB||e.target.closest('button'))return;const[x,y]=sqPt(e),q=sqHit(x,y);SQ.sel=q;sqSl();if(!q)return;try{g.setPointerCapture(e.pointerId)}catch(_){}SD={id:e.pointerId,q,dx:q.x-x,dy:q.y-y};hap(6);fx('lift')});
document.addEventListener('pointermove',e=>{if(!SD||e.pointerId!=SD.id||!SQ)return;const[x,y]=sqPt(e),q=SD.q,[a,b]=rmCl(q.t,Math.round(x+SD.dx),Math.round(y+SD.dy));if(a==q.x&&b==q.y)return;q.x=a;q.y=b;SD.mv=1;const c=[...document.querySelectorAll('.sqit')].find(c=>c.sq==q),g=rmGeo(SQ.h,q);if(c&&g)sqAt(c,q,g,rmK(SQ.o.n,q));sqSl()});
function sqEnd(e){if(!SD||e.pointerId!=SD.id)return;const{mv,q}=SD;SD=null;if(!mv||!SQ)return;hap(8);fx('put');sqKeep();if(rmLit(q))sqDraw();else sqKs()}
document.addEventListener('pointerup',sqEnd);document.addEventListener('pointercancel',sqEnd);
async function sqSv(){if(SQ)SQ.dt=0;while(sending)await new Promise(r=>setTimeout(r,100));twSync(1)}
// 액자를 누르면 그 작품이 열린다
function sqKs(){const k=$('.sqk');if(k&&SQ)k.innerHTML=SQ.o.it.filter(q=>q.t=='k'&&SQ.h.w?.[q.v]).map(q=>`<button type="button" data-a="twWork" data-id="${q.v}" aria-label="${esc(SQ.h.w[q.v].n)}" style="${sqPct(sqBx(q))}"></button>`).join('')}

/* ===== 방 창 ===== */
const sqSn={},sqNew=k=>{const t=Date.now(),b=t-(sqSn[k]||0)>6e5;sqSn[k]=t;return b};
// 방에 쓸 집(내 집은 이 폰의 모습 그대로)과 놓인 물건
const rmHo=(h,ro)=>{if(!ro)h={...h,...faceOut(),n:S.town?.n||h.n};return h.bot?{...h,dc:RM_FOLK[h.bot-1]?.[0]||h.dc}:h},rmOb=(h,ro)=>h.bot&&rmFolk(h)||sqHg(ro?sqDec(h.rm):sqMine(),h);
function sqHtml(h,ro,kp){const live=!!S.town&&(!ro||h.pal==1),pv=kp&&SQ?.h.id==h.id?SQ:null,mem=rmP?.h==h?rmP.mem:null;sqBye();h=rmHo(h,ro);SQ={h,o:rmOb(h,ro),ro,sel:null,pp:new Map(),live,pv,mem};
 return`<div class="rfs"><div class="rfo" aria-hidden="true"></div><div class="sqv"><i></i><div class="sqpp" aria-hidden="true"></div><div class="sqt"></div><div class="sqk"></div>${ro?'':'<div class="sqe"><div class="sqsl" hidden><button type="button" data-a="sqDel" aria-label="Remove the selected item">×</button></div><div class="sqcl" hidden></div></div>'}</div></div><div class="rfv"></div><div class="sqj" hidden><i></i></div><form class="sqc"${SQ.live&&tkOn()?'':' hidden'}><textarea rows="1" maxlength="40" autocomplete="off" enterkeyhint="enter" aria-label="Say something in the room" placeholder="Say something in the room"></textarea><button class="btn">Send</button><button type="button" class="rfc" data-a="rfTalk" aria-label="Close talk">×</button></form>${ro?'':`<div id="sqp" hidden></div><div class="sqb"><button class="btn main" data-a="sqEd" aria-pressed="false">Decorate</button></div>`}`}
// 방금까지 보던 방의 그림을 새 방에 옮겨 깐다. 새 그림이 다 되면 그 자리에서 한 번에 바뀐다
function sqOld(){const b=$('#rfbg'),o=$('.rfo'),i=$('.sqv>i');if(!b||!i)return;const c=b.querySelector('.rfo'),d=b.querySelector('.rfq>i');if(c&&o){o.style.cssText=c.style.cssText;o.replaceChildren(...c.children);if(c.dataset.b)o.dataset.b=c.dataset.b}if(d)i.replaceChildren(...d.children)}
function sqGo(walk){
 const pv=SQ?.pv;if(SQ)SQ.pv=null;if(pv)sqOld();
 if(SQ)SQ.p1=rfPaint(SQ.h);if(!SQ||!$('.sqv'))return;const{h,ro,live}=SQ,in0=walk&&(live||!ro),my=live||!ro?S.town?.id||'me':h.id,was=pv?.pp.get(my),F=in0?[160,390]:was?[Math.round(was.x),clampN(was.y,186,390)]:sqFree();SQ.p2=sqDraw();
 const yarn=w=>w?[w.c,/코바늘/.test(w.nd||'')?1:0]:[];
 if(live||!ro)sqMan([S.town?.id||'me',S.town?.n||h.n,S.me.kind,S.me.color,S.me.cloth,S.me.acc||'',F[0],rmYo(F[1]),...yarn(hangs().map(workOut)[0])]);
 else sqMan([h.id,fkN(h),h.k,h.c,h.cl,h.ac||'',F[0],rmYo(F[1]),...yarn(h.on&&h.w[0])]);
 if(was)sqSame(SQ.pp.get(my),was);
 rmX();if(in0)sqIn(walk.hand);
 if(!ro){const N=rmNews();if(N?.length)setTimeout(()=>$('.sqv')&&toast(N.length>2?`You got ${N.length} new things. Tap Decorate`:`New for your room: ${N.join(', ')}`),900)}
 if(live){const me=SQ,go=()=>{if(SQ!=me)return clearInterval(me.tm);if(!$('.sqv')||!$('#sheet').open)return sqBye();
  if(SQ.q?.length&&performance.now()-SQ.qt>9000){const t=$('.sqc textarea'),q=SQ.q.join(' ');SQ.q=[];if(t&&!t.value)t.value=q.slice(0,40);toast('Your connection is slow, so your message hasn\'t been sent yet. Please send it again.')}
  if(SQ.on&&SQ.ws!=LV.ws){SQ.on=SQ.in=0;for(const[i,p]of SQ.pp)if(i!=S.town?.id)sqGone(i,p)}
  if(!SQ.on&&LV.ws?.readyState==1&&LV.ok){SQ.on=1;SQ.ws=LV.ws;lvSend({r:h.id})}else if(!SQ.on&&!LV.ws){LV.t=0;lvOpen()}};SQ.tm=setInterval(go,120);go()}}
// 내가 방 안에 서 있나. 밖에서 구경만 하는 방은 아니다
const rmIn=q=>!!SQ&&!SQ.ex&&!!$('.sqv')&&(q||$('#sheet').open)&&(!SQ.ro||!!SQ.live)&&SQ.pp.has(S.town?.id||'me');
// 방에서는 창을 닫는 단추 대신 문으로 나간다. 안 보이는 단추는 화면을 읽어 주는 기능과 글자판을 쓰는 사람을 위한 것이다
function rmX(){const x=$('#sheet .x'),on=rmIn()&&!!window.RMB;if(!x||!$('.sqv'))return;x.classList.toggle('xr',on);x.dataset.a=on?'sqExit':'close';$('.rf')?.classList.toggle('vw',!on);x.setAttribute('aria-label',on?'Leave through the door':'Close')}
let rmSt=0;
// 뒤로 가기(또는 ×)를 한 번 누르면 알려 주고, 이어서 한 번 더 누르면 깔개로 걸어 나간다. 한 번의 누름이 두 번으로 세어지지 않게 사이를 둔다
let rmBk=0,rmBq=null;
function rmBack(){const t=Date.now(),d=rmBq==SQ?t-rmBk:1e9,me=S.town?.id||'me',p=SQ?.pp.get(me);if(d<400)return;if(d<4000&&p){rmBk=0;return sqMove(me,160,390,p=>sqOut(p))}rmBk=t;rmBq=SQ;hap(8);toast('Press once more to leave the room')}
// 구경만 하는 방(주인이 없는 이웃 방): 걸어 나갈 내가 없으니 창을 닫는 것이 나가는 것이다. 그래도 내 방과 똑같이 한 번은 알려 주고, 이어서 한 번 더 누르면 나간다
const rmVw=()=>!!SQ&&!SQ.ex&&$('#sheet').open&&!!$('#sheet .sqv')&&!rmIn();
let rmVk=0,rmVq=null;
function rmBackV(){const t=Date.now(),d=rmVq==SQ?t-rmVk:1e9;if(d<400)return 1;if(d<4000){rmVk=0;rmVq=null;return 0}rmVk=t;rmVq=SQ;hap(8);toast('Press once more to leave the room');return 1}
function rmStay(){const v=$('.sqv');v.classList.remove('mt');void v.offsetWidth;v.classList.add('mt');clearTimeout(rmSt);rmSt=setTimeout(()=>v.classList.remove('mt'),1700);hap(8);toast('Walk down to the mat by the door to go outside')}
function sqBye(){if(!SQ)return;clearInterval(SQ.tm);for(const p of SQ.pp.values())clearTimeout(p.pk);if(SQ.dt)sqSv();if(SQ.on){lvSend({r:0});LV.px=null}SQ.on=0;SQ.in=0}

/* ===== 5. 걷기, 앉기, 숨기 =====
   서로 주고받는 y는 예전 방 숫자(0~224)다. 옛 판을 켜 둔 친구와도 자리가 맞는다 */
const rmYo=y=>clampN(Math.round((y-186)/.93),0,224),rmYi=y=>186+y*.93;
const rmWalk=(x,y)=>[Math.round(clampN(x,18,302)),Math.round(clampN(y,202,390))];
function sqPos(p,x,y,z,s){for(const e of[p.e,p.b]){e.style.transitionDuration=s+'s';e.style.left=x/3.2+'%';e.style.top=y/4.12+'%'}p.e.style.zIndex=Math.round(z)}
// 가구가 바닥에서 차지하는 자리 [왼, 오른, 위, 아래]. 깔개와 방석은 밟고 지나간다. 뒤에 숨는 가구는 숨는 자리를 비워 둔다
function sqWalls(){if(!SQ||!window.RMB)return[];const n=SQ.o.n,L=[];for(const q of SQ.o.it){if(q.t!='f'&&q.t!='b')continue;const a=q.t=='f'?rmA(q):{w:60};if(!a||q.t=='f'&&(rmRug(q)||q.v==1))continue;
  const k=rmK(n,q),w=Math.min(a.w*k*.4,46)+5,d=a.hide?clampN(-a.hide.y-3,7,15):15;L.push([q.x-w,q.x+w,q.y-d*k,q.y-1])}return L}
const sqIns=(r,x,y)=>x>r[0]&&x<r[1]&&y>r[2]&&y<r[3];
// 두 점 사이를 곧장 걸어도 되나
function sqClear(L,a,b,c,d){const n=Math.max(1,Math.ceil(Math.hypot(c-a,d-b)/3));for(let i=1;i<=n;i++){const x=a+(c-a)*i/n,y=b+(d-b)*i/n;if(L.some(r=>sqIns(r,x,y)))return 0}return 1}
// 걸어갈 길. 가구에 막히면 돌아가는 모퉁이들을 준다. 갈 수 없으면 null
function sqWay(x0,y0,x1,y1){const L=sqWalls().filter(r=>!sqIns(r,x0,y0)&&!sqIns(r,x1,y1));if(sqClear(L,x0,y0,x1,y1))return[[x1,y1]];
 const G=6,X=18,Y=187,W=48,H=40,cx=i=>X+(i%W)*G,cy=i=>Y+(i/W|0)*G,at=(x,y)=>clampN(Math.round((y-Y)/G),0,H-1)*W+clampN(Math.round((x-X)/G),0,W-1),ok=i=>cx(i)<=302&&(cy(i)<=391||cx(i)>126&&cx(i)<194)&&!L.some(r=>sqIns(r,cx(i),cy(i))),
 near=(x,y)=>{let b=-1,m=1e9;const c=at(x,y);for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const v=(c/W|0)+j,u=c%W+i,k=v*W+u;if(u<0||v<0||u>=W||v>=H||!ok(k))continue;const d=Math.hypot(cx(k)-x,cy(k)-y);if(d<m&&sqClear(L,x,y,cx(k),cy(k)))m=d,b=k}return b},
 s=near(x0,y0),e=near(x1,y1);if(s<0||e<0)return null;
 const D=new Map([[s,0]]),P=new Map(),Q=[[0,s]];
 while(Q.length){let m=0;for(let i=1;i<Q.length;i++)if(Q[i][0]<Q[m][0])m=i;const[,c]=Q.splice(m,1)[0];if(c==e)break;const u=c%W,v=c/W|0;
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){if(!i&&!j||u+i<0||v+j<0||u+i>=W||v+j>=H)continue;const k=(v+j)*W+u+i;if(!ok(k)||i&&j&&(!ok(c+i)||!ok(c+j*W)))continue;const d=D.get(c)+(i&&j?1.414:1);if(d<(D.get(k)??1e9)){D.set(k,d);P.set(k,c);Q.push([d+Math.hypot(cx(k)-cx(e),cy(k)-cy(e))/G,k])}}}
 if(!D.has(e))return null;
 const R=[[x1,y1]];for(let k=e;k!=null;k=P.get(k))R.unshift([cx(k),cy(k)]);
 const O=[];let a=[x0,y0];for(let i=0;i<R.length;){let j=R.length-1;while(j>i&&!sqClear(L,...a,...R[j]))j--;O.push(a=R[j]);i=j+1}return O}
// 한 걸음. 막히면 옆으로 미끄러지고, 모퉁이 가까이면 비켜 간다
function sqStep(L,x,y,dx,dy){const n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/2)),A=L.filter(r=>!sqIns(r,x,y)),hit=(a,b)=>A.find(r=>sqIns(r,a,b));dx/=n;dy/=n;
 for(let i=0;i<n;i++){const u=hit(x+dx,y);if(!u)x+=dx;const v=hit(x,y+dy);if(!v)y+=dy;
  else if(Math.abs(dx)<Math.abs(dy)*.5){const l=x-v[0],r=v[1]-x,s=l<r?-1:1;if(Math.min(l,r)<16&&!hit(x+s*Math.abs(dy)*.7,y))x+=s*Math.abs(dy)*.7}
  if(u&&Math.abs(dy)<Math.abs(dx)*.5){const t=y-u[2],b=u[3]-y,s=t<b?-1:1;if(Math.min(t,b)<9&&!hit(x,y+s*Math.abs(dx)*.7))y+=s*Math.abs(dx)*.7}}
 return[x,y]}
// 들어왔을 때 설 자리: 깔개 가까이에서 가구와 안 겹치는 곳
function sqFree(){let B=null;for(const y of[356,326,296,266,236])for(const x of[160,112,208,64,256]){let c=Math.hypot(x-160,(y-356)*.8);for(const q of SQ.o.it)if(q.t=='f'&&RMI.get('f'+q.v)?.g!=7||q.t=='b'){const dx=Math.abs(q.x-x),dy=q.y-y;if(dx<58&&dy>-12&&dy<88)c+=500;else if(dx<46&&dy<=-12&&dy>-36)c+=60}if(!B||c<B[2])B=[x,y,c]}return B.slice(0,2)}
// 눈 높이: 가구 뒤에서 눈만 내밀 때 쓴다
function sqEye(k){const S=fitS(dDec(kk(k))||dDec(DOOS[0][0])),Y=S[0].p.map(p=>p[1]),m=(Math.min(...Y)+Math.max(...Y))/2+6,E=S.filter(q=>q.t=='p'&&q.p.length==1&&q.p[0][1]<m).map(q=>q.p[0][1]);return E.length?clampN(-3-E.reduce((a,b)=>a+b,0)/E.length,60,120):85}
// 사람 하나: q=[아이디, 이름, 종류, 색, 옷, 꾸밈, x, y, 실 색, 코바늘]
function sqMan(q){const w=$('.sqpp');if(!w||!SQ||SQ.pp.has(q[0]))return;const x=q[6],y=clampN(rmYi(q[7]),186,390),e=document.createElement('div'),b=document.createElement('div');
 e.className='sqm';e.innerHTML='<i></i>';b.className='sqm sqtg';b.innerHTML=`<q></q><i></i><b>${esc(q[1])}</b>`;if(q[0]==(S.town?.id||'me'))b.classList.add('me');w.append(e,b);
 const p={e,b,x,y,q,eye:sqEye(q[2])};SQ.pp.set(q[0],p);sqPos(p,x,y,y+10,0);
 Promise.resolve(bake(`<svg viewBox="-70 -150 140 160">${critter(q[2],q[3],{cloth:q[4],acc:ACCS[q[5]]?q[5]:'',knit:!!q[8],yarn:q[8]||'#C24D6B',len:16,hook:!!q[9]})}</svg>`,196,224)).then(c=>{if(e.isConnected)(p.oc||e.querySelector('i'))?.replaceWith(c)});if(SQ.up)sqRest(p)}
// 같은 아이가 같은 방에 다시 섰을 때: 새 그림이 구워질 때까지 앞 그림을 쓰고, 앉아 있었으면 앉은 채로 둔다
function sqSame(p,o){if(!p)return;const c=o.e.querySelector('canvas:not(.sqst)'),s=o.e.querySelector('.sqst'),i=p.e.querySelector('i');if(c&&i){c.className='';i.replaceWith(c);p.oc=c}
 if(s&&JSON.stringify([...o.q.slice(2,6),...o.q.slice(8)])==JSON.stringify([...p.q.slice(2,6),...p.q.slice(8)])){p.e.append(s);p.sk=o.sk}
 p.e.classList.toggle('flip',o.e.classList.contains('flip'));p.x=o.x;p.y=o.y;sqPos(p,p.x,p.y,p.y+10,0);if(o.at||o.hid)sqRest(p,1)}
function sqGone(i,p){clearTimeout(p.pk);p.e.remove();p.b.remove();p.fr?.remove();SQ.pp.delete(i)}
function sqUpright(p){if(p.mid){[p.x,p.y]=p.mid;p.mid=null}p.lg=null;clearTimeout(p.pk);clearTimeout(p.g);p.hid=null;p.at=null;p.e.classList.remove('sit');p.b.classList.remove('hid');p.b.style.removeProperty('--nm');p.fr?.remove();p.fr=null}
// 앉은 그림: 사람 그림을 몸과 손(뜨는 것까지)으로 갈라 그 사이에 무릎 담요를 끼운다. 손과 작품은 늘 맨 앞이다
function sqSeat(q,v){const Pc=dPic(kk(q[2]));if(Pc)return`<svg viewBox="-70 -150 140 190"><g transform="scale(${RMB.seat[v].k||1})">${picS(Pc,'r',0)}</g></svg>`;const o={cloth:q[4],yarn:q[8]||'#C24D6B',len:16,hook:!!q[9]},A=critter(q[2],q[3],{...o,knit:!!q[8]}),n=A.indexOf('</g>\n ')+4,S=fitS(dDec(kk(q[2]))||dDec(DOOS[0][0])),w=Math.max(...S[0].p.filter(p=>p[1]>-34).map(p=>Math.abs(p[0])),20),L=RMB.lap(v,w,dFill(kk(q[2])),o.yarn);
 return`<svg viewBox="-70 -150 140 190"><g transform="scale(${RMB.seat[v].k||1})">${L.b}${A.slice(0,n).replace(/<ellipse[^>]*opacity="\.17"\/>/,'')}</g>${L.f&&doodIn(L.f.replace(/<ellipse[^>]*opacity[^>]*>/g,'').replace(/#5B3A4E/gi,CRI),'-70 -150 140 190','lap',{c:0})}<g>${A.slice(n)}</g></svg>`}
// 의자의 앞 조각(팔걸이, 바구니 테두리)을 사람 앞에 한 겹 더 놓는다. 이미 구운 물건 그림에서 오려 쓴다
function sqFront(p,q){const f=RMB.seat[q.v].fr,s=f&&[...document.querySelectorAll('.sqv>i>canvas.sqit')].find(c=>c.sq==q),w=$('.sqpp');if(!s||!w)return;const g=rmGeo(SQ.h,q),c=document.createElement('canvas'),x=c.getContext('2d'),k=(c.width=s.width)/g.b[2];c.height=s.height;x.scale(k,k);x.translate(-g.b[0],-g.b[1]);x.clip(new Path2D(f));x.setTransform(1,0,0,1,0,0);x.drawImage(s,0,0);c.className='sqfr';sqAt(c,q,g,rmK(SQ.o.n,q));c.style.zIndex=13+Math.round(q.y);p.fr=c;w.append(c)}
function sqMove(i,x,y,then){const p=SQ?.pp.get(i);if(!p)return;const W=sqWay(p.x,p.y,x,y)||[[x,y]],go=j=>j<W.length-1?sqLeg(i,p,...W[j],()=>go(j+1)):sqLeg(i,p,x,y,q=>{p.to=null;then?then(q):sqRest(q)});p.to=[x,y];go(0)}
// 걷는 쪽(d)을 보게 몸을 뒤집을까. 앞을 보는 아이는 예전처럼 왼쪽으로 갈 때만
const sqFl=(p,d)=>sdOf(p.q[2])?sdTurn(p.q[2],d):d<0;
function sqLeg(i,p,x,y,then){const y0=p.y,d=Math.hypot(x-p.x,y-p.y),s=Math.max(.15,d/110);sqUpright(p);p.e.classList.toggle('flip',sqFl(p,x<p.x?-1:1));p.e.classList.add('go');if(i==(S.town?.id||'me'))for(let t=0;t<s*1000-80;t+=320)setTimeout(()=>p.e.isConnected&&p.e.classList.contains('go')&&fx('floor'),t);sqPos(p,x,y,y0+10,s);const t0=performance.now(),me=p.lg={},zz=()=>{if(p.lg!=me||!p.e.isConnected)return;const f=Math.min(1,(performance.now()-t0)/s/1000);p.mid=[p.fx+(x-p.fx)*f,y0+(y-y0)*f];p.e.style.zIndex=Math.round(p.mid[1])+10;if(f<1)requestAnimationFrame(zz)};p.fx=p.x;requestAnimationFrame(zz);p.x=x;p.y=y;p.g=setTimeout(()=>{p.lg=p.mid=null;p.e.classList.remove('go');p.e.style.zIndex=Math.round(y)+10;then?then(p):sqRest(p)},s*1000)}
// 멈춘 자리에서: 의자 앞이면 앉고, 큰 가구 뒤면 숨는다. 자리만 보고 정해서 친구 화면에서도 똑같이 보인다
function sqRest(p,z){if(!SQ||!window.RMB||!p.e.isConnected)return;const n=SQ.o.n,F=SQ.o.it.filter(q=>q.t=='f'&&rmA(q)&&!rmRug(q)),near=L=>L.sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];
 const hide=near(F.filter(q=>{const a=rmA(q),k=rmK(n,q);return a.hide&&Math.abs(q.x+a.hide.x*k-p.x)<a.w*k*.36&&p.y<q.y-6*k&&p.y>q.y+(a.hide.y-16)*k}));
 const sit=near(F.filter(q=>{const a=rmA(q),k=rmK(n,q);return a.sit&&Math.abs(q.x-p.x)<a.w*k*.46&&p.y>q.y-(a.hide?6:44)*k&&p.y<q.y+12}));
 if(hide&&sit&&hide!=sit){const h=rmA(hide).hide,k=rmK(n,hide);if(Math.hypot(sit.x-p.x,sit.y-p.y)>Math.hypot(hide.x+h.x*k-p.x,hide.y+h.y*k-p.y))return sqHide(p,hide)}else if(hide)return sqHide(p,hide);
 if(sit){const a=rmA(sit),k=rmK(n,sit);sqPos(p,sit.x+a.sit[0]*k,sit.y+a.sit[1]*k,12+sit.y,z?0:.25);p.b.style.setProperty('--nm',Math.round((4-a.sit[1]*k)/.878+92.5)+'%');
  const on=()=>{if(p.e.isConnected&&p.at==sit){p.e.classList.add('sit');sqSway(p.e);sqFront(p,sit)}},K=sit.v+'';p.at=sit;if(p.sk==K)return on();
  Promise.resolve(bake(sqSeat(p.q,sit.v),196,266)).then(c=>{if(p.at!=sit)return;p.e.querySelector('.sqst')?.remove();c.className='sqst';p.e.append(c);p.sk=K;on()})}}
// 앉아 흔들리는 움직임은 50ms(1초 20번) 칸으로 그린다. 시작 시각을 그 눈금에 맞춰, 여럿이 앉아도 화면을 다시 그리는 때가 겹치게 한다
function sqSway(e){try{const t=document.timeline.currentTime;if(t!=null)for(const a of e.querySelector('.sqst')?.getAnimations()||[])a.startTime=Math.floor(t/50)*50}catch(_){}}
function sqHide(p,q){const h=rmA(q).hide,k=rmK(SQ.o.n,q),z=9+q.y,down=()=>sqPos(p,q.x+h.x*k,q.y+h.y*k,z,.3),up=()=>sqPos(p,q.x+h.px*k,q.y+h.py*k+p.eye*RMB.HK-4,z,.4),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 p.hid=q;p.b.classList.add('hid');down();const loop=()=>{if(p.hid!=q||!p.e.isConnected)return;up();if(!still)p.pk=setTimeout(()=>{if(p.hid!=q)return;down();p.pk=setTimeout(loop,1700+Math.random()*2200)},1500)};p.pk=setTimeout(loop,900)}
// 바닥을 누른 자리: 의자면 그 앞, 큰 가구의 위쪽이면 그 뒤
function rmTap(x,y){if(window.RMB){const n=SQ.o.n,q=SQ.o.it.filter(q=>{if(q.t!='f'||!rmA(q)||rmRug(q))return 0;const[l,t,w,h]=sqBx(q);return x>=l&&x<=l+w&&y>=t&&y<=t+h}).sort((a,b)=>!!rmA(b).sit-!!rmA(a).sit||b.y-a.y)[0];
  if(q){const a=rmA(q),k=rmK(n,q);if(a.hide&&!a.sit)return[Math.round(q.x+a.hide.x*k),Math.round(Math.max(187,q.y+a.hide.y*k))];if(a.sit)return[q.x,Math.min(394,q.y+3)]}}
 if(y<172)return null;let[a,b]=rmWalk(x,y);const L=sqWalls();for(let i=0;i<4;i++){const r=L.find(r=>sqIns(r,a,b));if(!r)break;b=r[3]+3<=390?r[3]+3:r[2]-3}return[a,Math.round(b)]}
const sqDoor=(x,y)=>x>244&&x<306&&y>80&&y<192,sqMat=(x,y)=>x>112&&x<208&&y>366;
// 돌아가는 중이면 모퉁이가 아니라 가려는 곳을 알린다. 친구 화면도 같은 길을 찾는다
const sqTell=p=>{const[x,y]=p.to||[p.x,p.y];if(SQ?.in)lvSend({rp:[Math.round(x),rmYo(y)]})};
// 깔개에서 걸어 들어온다. h: 마을에서 누르고 있던 손가락. 있으면 그대로 이어서 걷는다
function sqIn(h){const me=S.town?.id||'me',p=SQ.pp.get(me);if(!p)return;p.y=408;sqPos(p,160,408,418,0);void p.e.offsetWidth;
 if(!h)return sqMove(me,...sqFree(),q=>{sqRest(q);sqTell(q)});
 const t=$('.sqt'),n=performance.now();try{t.setPointerCapture(h.id)}catch(_){return sqMove(me,...sqFree())}
 SJ={nb:!sqWay(160,400,...sqFree()),id:h.id,x:h.x-h.vx*44,y:h.y-h.vy*44,cx:h.x,cy:h.y,vx:h.vx,vy:h.vy,on:1,in:n,t:n,s:0,el:t};sqRing();requestAnimationFrame(sqJoy)}
function sqRing(){const J=$('.sqj');if(!J||!SJ)return;const b=$('.rf').getBoundingClientRect();J.style.left=SJ.x-b.left+'px';J.style.top=SJ.y-b.top+'px';J.firstChild.style.transform=`translate(${SJ.vx*26}px,${SJ.vy*26}px)`;J.hidden=false}
// 나가는 동안에도 누르고 있는 손가락. 마을로 돌려준다
let SH=null;
function sqOut(p,door){if(!SQ||SQ.ex)return;SQ.ex=1;SH=SJ?.on?SJ:null;SJ=null;const J=$('.sqj'),me=SQ,h=SQ.h;if(J)J.hidden=true;sqUpright(p);sqPos(p,door?276:p.x,door?188:446,p.y+10,.32);for(const e of[p.e,p.b]){e.style.transition='left .32s linear,top .32s linear,opacity .2s linear .12s';e.style.opacity=0}p.e.classList.add('go');hap(10);fx('out');
 setTimeout(()=>{const j=SH;SH=null;if(SQ!=me||!$('.sqv'))return;if(tab!='town'||T.camp!=null||!T.me||h.f==null)return close();jump(h.f,h.s);const a=front(h.f,h.s),d=stand(h.f,h.s);T.me={x:a.x,y:a.y,walk:0};doorOut(h.f,h.s);if(j&&T.take)T.take(j);else trek(d.x-26,d.y+34);if(T.dout)T.follow=0;twT=0;twDraw(performance.now());if(T.dout)doorMv(T.dout,1);close()},320);setTimeout(()=>{if(SQ==me&&$('.sqv')&&tab=='town'&&T.camp==null)rfMove('rfout')},120)}
// 끌어서 걷기: 손가락이 닿은 곳이 조이스틱이 된다
let SJ=null;
function sqJoy(now){if(!SJ||!SQ)return;const p=SQ.pp.get(S.town?.id||'me');if(!p)return;const dt=Math.min(.05,(now-SJ.t)/1000);SJ.t=now;
 if(SJ.on){const low=p.y>391,[x9,y0]=sqStep(SJ.nb?[]:sqWalls(),p.x,p.y,SJ.vx*150*dt,SJ.vy*150*dt),x=clampN(x9,low?130:18,low?190:302),y=clampN(y0,202,x>126&&x<194?424:390);if(y>412&&now-(SJ.in||0)>450)return sqOut(p);
  if(Math.abs(SJ.vx)>.15)p.e.classList.toggle('flip',sqFl(p,SJ.vx<0?-1:1));p.x=x;p.y=y;sqPos(p,x,y,y+10,0);p.e.classList.add('go');if(now-(SJ.f||0)>320){SJ.f=now;fx('floor')}if(y<=390&&now-SJ.s>250){SJ.s=now;sqTell(p)}}
 requestAnimationFrame(sqJoy)}
document.addEventListener('pointerdown',e=>{const t=e.target.closest?.('.sqt');if(!t||!SQ||SJ||SQ.ex||!SQ.pp.has(S.town?.id||'me')||SQ.ro&&!SQ.live)return;try{t.setPointerCapture(e.pointerId)}catch(_){}SJ={id:e.pointerId,x:e.clientX,y:e.clientY,vx:0,vy:0,on:0,t:performance.now(),t0:performance.now(),s:0,el:t};requestAnimationFrame(sqJoy)});
document.addEventListener('pointermove',e=>{const H=SJ||SH;if(!H||e.pointerId!=H.id)return;H.cx=e.clientX;H.cy=e.clientY;if(H==SH){const a=H.cx-H.x,b=H.cy-H.y,n=Math.hypot(a,b)||1,z=Math.min(1,n/44);H.vx=a/n*z;H.vy=b/n*z;return}const dx=e.clientX-SJ.x,dy=e.clientY-SJ.y,d=Math.hypot(dx,dy),z=Math.min(1,d/44),J=$('.sqj');if(!SJ.on&&d<10)return;
 if(!SJ.on){SJ.on=1;hap(6);const p=SQ?.pp.get(S.town?.id||'me');if(p){p.to=null;sqUpright(p);SJ.nb=!sqWay(p.x,p.y,160,388)}sqRing()}SJ.vx=dx/(d||1)*z;SJ.vy=dy/(d||1)*z;if(J)J.firstChild.style.transform=`translate(${SJ.vx*26}px,${SJ.vy*26}px)`});
function sqUp(e){if(SH?.id==e.pointerId)SH=null;if(!SJ||e.pointerId!=SJ.id)return;const j=SJ,me=S.town?.id||'me',p=SQ?.pp.get(me);SJ=null;const J=$('.sqj');if(J)J.hidden=true;if(!p||SQ.ex)return;
 // 짧게 눌렀다 뗐는데 손가락이 조금 밀린 것은 누름이다
 const tapish=j.on&&e.type=='pointerup'&&performance.now()-j.t0<400&&Math.hypot(e.clientX-j.x,e.clientY-j.y)<28;
 if(j.on&&!tapish){p.e.classList.remove('go');if(p.y>390)sqMove(me,Math.round(p.x),390);else sqRest(p);sqTell(p);return}
 if(tapish)p.e.classList.remove('go');
 if(e.type!='pointerup')return;const[x,y]=sqPt(e);
 if(sqDoor(x,y)){sqMove(me,276,204,p=>sqOut(p,1));return}
 if(sqMat(x,y)){sqMove(me,160,390,p=>sqOut(p));return}
 const a=rmTap(x,y);if(!a||(p.at||p.hid)&&Math.hypot(a[0]-p.x,a[1]-p.y)<4)return;sqMove(me,...a);sqTell(p)}
document.addEventListener('pointerup',sqUp);document.addEventListener('pointercancel',sqUp);

/* ===== 6. 같이 있기 ===== */
function sqSay([i,n,s]){const p=SQ?.pp.get(i);if(!p||tkNo(i)||i!=S.town?.id&&!tkOn())return;fx(i==S.town?.id?'pop':'popo');const q=p.b.querySelector('q');q.textContent=s;clearTimeout(p.s);p.s=setTimeout(()=>q.textContent='',5500)}
function sqLive(d){if(!SQ||!$('.sqv'))return;
 if(d.rl){SQ.in=1;d.rl.filter(q=>!tkNo(q[0])).forEach(sqMan);const p=SQ.pp.get(S.town?.id);if(p)sqTell(p);(SQ.q||[]).forEach(c=>lvSend({c}));SQ.q=[];if(SQ.ro&&sqNew(SQ.h.id)){toast(`Knock knock, you're visiting ${fkN(SQ.h)}'s room`);hap(8)}}
 if(d.ri&&!tkNo(d.ri[0])){sqMan(d.ri);if(sqNew('i'+d.ri[0])){toast(`${d.ri[1]} came to visit`);hap(12);fx('bell')}}
 if(d.rm)sqMove(d.rm[0],d.rm[1],clampN(rmYi(d.rm[2]),186,394));
 if(d.ro&&d.ro!=(S.town?.id||'me')){const p=SQ.pp.get(d.ro);if(p)sqGone(d.ro,p)}
 if(d.rx){SQ.live=0;SQ.q=[];clearInterval(SQ.tm);rmX();const c=$('.sqc');if(c)c.hidden=true;toast(d.rx=='full'?'The room is full. You can only look for now':'Only knit pals can come in')}}
document.addEventListener('submit',e=>{const f=e.target.closest?.('.sqc');if(!f)return;e.preventDefault();const q=f.querySelector('textarea'),s=q.value.replace(/\s+/g,' ').trim();q.focus({preventScroll:true});if(!s){q.value='';return}if(!SQ?.live)return toast(TKX.far);if(SQ.in)lvSend({c:s});else{SQ.q||=[];if(SQ.q.length>2)return toast(TKX.far);SQ.q.push(s);SQ.qt=performance.now()}q.value='';hap(6)});
// 보내도 글자판이 그대로 있게: 단추가 포커스를 뺏지 않고, 줄바꿈은 보내기로 쓴다
for(const t of['pointerdown','mousedown'])document.addEventListener(t,e=>{if(e.target.closest?.('.sqc button'))e.preventDefault()});
document.addEventListener('beforeinput',e=>{const f=e.target.closest?.('.sqc');if(f&&(e.inputType=='insertLineBreak'||e.inputType=='insertParagraph')&&e.cancelable){e.preventDefault();f.requestSubmit()}});
document.addEventListener('input',e=>{const f=e.target.closest?.('.sqc');if(f&&e.target.value.includes('\n'))f.requestSubmit()});

/* ===== 화면 가득한 방 ===== */
// 코코 주민 소개: 0 끄기, 2 잠깐 보이고 사라지기
let rfT=0;
function rfTip(on){const e=$('#sqh');if(!e)return;clearTimeout(rfT);e.hidden=!on;if(on==2)rfT=setTimeout(()=>rfTip(0),6500)}
// 글자판이 올라오면 남은 높이에 방을 맞춘다
let rfH=innerHeight;
function rfFit(){if(typeof $!='function')return;const r=$('.rf'),v=window.visualViewport;if(!r||!v)return;const f=document.activeElement?.matches?.('.sqc textarea'),k=innerHeight-v.height>120;if(!f)rfH=Math.max(innerHeight,v.height);r.style.setProperty('--vvh',k?Math.round(v.height)+'px':'');if(!k)r.style.removeProperty('--vvh');r.style.top=k?Math.round(v.offsetTop)+'px':'';const z=!!f&&rfH-v.height>120;if(!z||!r.classList.contains('kb'))r.classList.toggle('kb',z);if(SQ&&!z)rfPaint(SQ.h)}
if(window.visualViewport)for(const q of['resize','scroll'])visualViewport.addEventListener(q,rfFit);
for(const q of['focusin','focusout'])document.addEventListener(q,e=>{if(e.target.matches?.('.sqc textarea'))setTimeout(rfFit,60)});
// 들어옴(rfin), 나감(rfout). 끝나면 이름을 떼서, 다시 그려도 또 움직이지 않게
let rfM=0;
function rfMove(k){const d=$('#sheet');clearTimeout(rfM);d.classList.remove('rfin','rfout');d.classList.add(k);d.addEventListener('close',()=>d.classList.remove('rfin','rfout'),{once:true});if(k=='rfin')rfM=setTimeout(()=>d.classList.remove(k),500)}
// 방 그림이 다 놓인 다음 장면부터 덮개를 걷는다. 그리는 일과 움직임이 겹치면 끊긴다. 그림이 늦어도 0.7초 뒤에는 연다
function rfShow(){
 const d=$('#sheet'),me=SQ,n=++rfN;if(!me)return;
 clearTimeout(rfM);d.classList.remove('rfin','rfout');d.classList.add('rfhold');
 const go=()=>{if(n!=rfN)return;d.classList.remove('rfhold');if(SQ==me&&$('.sqv'))rfMove('rfin')};
 d.addEventListener('close',()=>d.classList.remove('rfhold'),{once:true});
 Promise.race([Promise.all([me.p1,me.p2]),new Promise(r=>setTimeout(r,700))]).then(()=>requestAnimationFrame(()=>requestAnimationFrame(go)))
}
// 방에서 다른 창(집 관리, 작품)을 열면 뒤에 마을 대신 방금 그 방이 남는다. sheet()가 내용을 바꾸기 바로 전에 부른다
function rfKeep(){
 const s=$('#sheet .rf .rfs');if(!s)return;$('#rfbg')?.remove();if(!$('#sheet').open)return;/* 닫힌 창에 남은 옛 방은 깔지 않는다 */
 const b=document.createElement('div'),v=s.querySelector('.sqv');b.id='rfbg';b.inert=true;b.style.background=getComputedStyle(s.parentNode).backgroundColor;
 s.style.cssText=`left:${s.offsetLeft}px;top:${s.offsetTop}px;width:${s.offsetWidth}px;height:${s.offsetHeight}px`;
 v.querySelectorAll('.sqt,.sqe').forEach(e=>e.remove());v.className='rfq';s.className='rfs';b.append(s);document.body.append(b);$('#sheet').addEventListener('close',()=>b.remove(),{once:true})
}

Object.assign(WA,{
 rfTalk(){const r=$('.rf');if(!r)return;const on=r.classList.toggle('ct');if(on)$('.sqc textarea')?.focus();else $('[data-a=rfTalk].fbt')?.focus()},
 hsMore(){moreSheet()},
 rmBig(){rmBig()},
 rmDye(id){dyeSheet(P(id))},
 rmSee(){house(S.town.id)},
 moSheet(){moSheet()},
 // 가진 것은 방에 놓고, 아직 없는 것은 언제 생기는지 알려 준다
 moTap(id){
  const it=RMI.get(id);
  if(rmOwn(it))return WA.moPut(id);
  toast(it==moIt()?'Knit one row this month to get it':`Knit one row in ${moNm(+it.k.slice(1))} to get it`)
 },
 // 이달의 물건 알림에서 '방에 놓기': 집에 들어가 꾸미기를 열고 빈자리에 놓아 준다
 async moPut(id){
  ttlBye();
  await house(S.town.id);
  for(let i=0;i<60&&!(SQ&&!SQ.ro&&window.RMB&&$('[data-a=sqEd]')&&(!SQ.o.it.length||$('.sqv .sqit')));i++)await new Promise(r=>setTimeout(r,100));
  if(!$('[data-a=sqEd]')||!SQ||SQ.ro)return;
  if(!$('.sqv').classList.contains('ed'))await WA.sqEd();
  if(!rmCnt(id[0],+id.slice(1)))WA.sqSet(id);
  (S.rmo||={})[id]=1;
  save()
 },
 sqExit(){const i=S.town?.id||'me';if(rmIn())sqMove(i,160,390,p=>sqOut(p))},
 cutA(){const h=HS;smk('cut',WA.cutA);sheet(`<h2>Stop being knit pals with ${esc(h.n)}?</h2><p class="muted">You won't be able to enter each other's rooms or send notes. To be knit pals again, you'll need to send a request.</p><div class="twg"><button class="btn" data-a="twBack">Leave as is</button><button class="btn main" data-a="cutY">Remove</button></div>`)},
 async cutY(q,e,el){el.disabled=true;try{await palDo('cut',HS.id,HS.n);house(HS.id)}catch(x){el.disabled=false;oops(x)}},
 async sqEd(){const el=$('[data-a=sqEd]'),v=$('.sqv');if(!SQ||SQ.ro||!v)return;const on=!v.classList.contains('ed');v.classList.toggle('ed',on);el.setAttribute('aria-pressed',on);el.textContent=on?'Done decorating':'Decorate';$('#sqp').hidden=!on;rfTip(0);SQ.sel=null;sqSl();$('#sheet').scrollTop=0;
  if(on){try{await rmArt()}catch(x){return}sqPick()}else{sqRe();if(SQ.dt)sqSv()}},
 sqTab(t){if(!SQ||SQ.tb==t)return;SQ.tb=t;SQ.sel=null;sqSl();sqPick();hap(6)},
 sqDel(){if(!SQ?.sel)return;SQ.o.it=SQ.o.it.filter(q=>q!=SQ.sel);SQ.sel=null;sqSl();sqKeep();sqDraw();rmTallies();rmNote();hap(8);fx('away')},
 sqCol(c){if(!SQ?.sel)return;SQ.sel.c=+c;sqKeep();sqDraw();hap(6)},
 sqSet(id){if(!SQ||SQ.ro||!window.RMB)return;const t=id[0],v=+id.slice(1),it=RMI.get(id),own=it?rmOwn(it):SQ.h.w?.[v]?1:0,at=SQ.o.it.findLast(q=>q.t==t&&q.v==v);
  if(!own)return toast(rmLong(it));
  if(rmCnt(t,v)>=own){SQ.sel=at;sqSl();return toast(!it?'It is already in the room. Drag to move it.':own<it.m?`All ${own} are placed. Here's how to get one more.  `+rmLong(it):'It is already in the room. Drag to move it.')}
  if(SQ.o.it.length>=rmMax())return toast(rmMax()<60?`You can place up to ${rmMax()} for now. You get one more spot for every 100 rows`:'A room holds up to 60 things');
  const[x,y]=sqSpot(t,v),q={t,v,c:0,x,y};[q.x,q.y]=rmCl(t,x,y);SQ.o.it.push(q);SQ.sel=q;sqKeep();sqDraw();rmTallies();rmNote();hap(8);fx('put')}});
