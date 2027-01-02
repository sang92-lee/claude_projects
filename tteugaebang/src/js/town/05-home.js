/* ---------- 집 안 전시관 ---------- */
let HS=null;
const wProg=w=>w.d?1:w.g?Math.min(1,w.r/w.g):(1-Math.exp(-w.r/70))*.9,
workPart=(w,i)=>{
 const f=wProg(w);
 if(f>=1)return workArt(w.k,w.c,0,w.m,w.fz)+workFace(w.k,true);
 const y=54-108*f;
 return`<defs><clipPath id="hc${i}"><rect x="-62" y="${y.toFixed(1)}" width="124" height="124"/></clipPath></defs>${workArt(w.k,w.c,1)}<g clip-path="url(#hc${i})">${workArt(w.k,w.c,0,w.m,w.fz)}</g>${f>.03?`<path d="M-46 ${y.toFixed(1)}H46" stroke="#B7793C" stroke-width="4.5" stroke-linecap="round"/><path d="M-46 ${y.toFixed(1)}H46" stroke="#EBC88B" stroke-width="2.4" stroke-linecap="round"/>`:''}`
};
const GH=400,
GP=[],
GX=i=>GP[i]??250+i*190,
hallX=w=>{GP.length=0;let x=250;for(const q of w){GP.push(x);x+=190+(q.ph?118:0)}},
frame=(w,i)=>{
 const X=GX(i),big=i==0,z=big?1.18:1,Y=big?178:184,fc=w.d?['#D9A441','#A9762A']:['#B98A66','#7F5A3E'];
 return`<path d="M${X-26} 40L${X-92} 312H${X+92}L${X+26} 40Z" fill="#FFF1C4" opacity=".3"/><path d="M${X-14} 40L${X-60} 300H${X+60}L${X+14} 40Z" fill="#FFF6DA" opacity=".34"/><path d="M${X} 18v14" fill="none" stroke="#5A3650" stroke-width="5"/><path d="M${X-15} 32H${X+15}L${X+22} 48H${X-22}Z" fill="#5A3650"/><path d="M${X-17} 48H${X+17}V52H${X-17}Z" fill="#FFE08A"/><g transform="translate(${X} ${Y}) scale(${z})"><path d="M-68-66H72V76H-68Z" fill="#6b4a5a" opacity=".22"/><path d="M-70-72H70V72H-70Z" fill="${fc[0]}" stroke="${fc[1]}" stroke-width="3"/><path d="M-60-62H60V62H-60Z" fill="#FFFDF8" stroke="${fc[1]}" stroke-width="2"/><g transform="scale(.92)">${workPart(w,i)}</g></g>${w.ph?`<path d="M${X+132} 104V146" fill="none" stroke="#8A5A34" stroke-width="2"/><circle cx="${X+132}" cy="104" r="4" fill="#8A5A34"/><path d="M${X+84} 146H${X+184}V268H${X+84}Z" fill="#6b4a5a" opacity=".2"/><path d="M${X+82} 142H${X+182}V264H${X+82}Z" fill="#FFFDF8" stroke="#D9B9A0" stroke-width="1.5"/>`:''}${w.d?`<g transform="translate(${X+66*z} ${Y-66*z})"><circle r="15" fill="#F2C25B" stroke="#A9762A" stroke-width="3"/><path d="M-6 0l4 5l8-9" fill="none" stroke="#5A3650" stroke-width="3.4"/></g>`:''}`
};
// 꾸밈 다섯 가지를 글자 다섯 개로: 벽지, 바닥, 가구 둘, 마당
const DECO=[
 ['벽지',['줄무늬','물방울','꽃무늬','코바늘 레이스','별밤','벽돌']],
 ['바닥',['나무','체크','타일','잔디']],
 ['내 옆에',['없음','화분','스탠드','실 바구니','고양이','난로']],
 ['안쪽 끝에',['없음','화분','스탠드','실 바구니','고양이','난로']],
 ['마당',['없음','꽃밭','우체통','바람개비','장독대','눈사람']]
],
dcOf=h=>[...String(h.dc||'').padEnd(5,'0')].map((c,i)=>DECO[i]&&DECO[i][1][+c]?+c:0).slice(0,5);
const PROP=[
 '',
 '<ellipse cy="2" rx="24" ry="6" fill="#4d3a4a" opacity=".2"/><path d="M0-30Q-34-40-30-74Q-6-66 0-34Q0-84 16-92Q30-62 2-32Q30-60 38-50Q32-28 0-28" fill="#7FA66A" stroke="#4F7446" stroke-width="3" stroke-linejoin="round"/><path d="M-20-32H20L15 2H-15Z" fill="#D98A62" stroke="#96543A" stroke-width="3" stroke-linejoin="round"/>',
 '<path d="M-80 0L-30-104H30L80 0Z" fill="#FFF1B8" opacity=".25"/><path d="M0 0V-100M-18 0H18" fill="none" stroke="#5A3650" stroke-width="5" stroke-linecap="round"/><path d="M-18-134H18L32-98H-32Z" fill="#F0C878" stroke="#A9762A" stroke-width="3" stroke-linejoin="round"/>',
 `<ellipse cy="2" rx="36" ry="7" fill="#4d3a4a" opacity=".2"/><g transform="translate(-14 -30)">${ball('#8FBAD6',15,[],{s:1})}</g><g transform="translate(14 -31)">${ball('#F0C878',14,[],{s:1})}</g><g transform="translate(0 -40)">${ball('#E58A9A',15,[],{s:1})}</g><path d="M-34-28H34L26 2H-26Z" fill="#C99368" stroke="#8A5A34" stroke-width="3" stroke-linejoin="round"/><path d="M-31-18H31M-29-8H29" fill="none" stroke="#8A5A34" stroke-width="2.5"/>`,
 '<ellipse cy="2" rx="34" ry="7" fill="#4d3a4a" opacity=".2"/><path d="M26-8Q54-12 44-34" fill="none" stroke="#5A3650" stroke-width="9" stroke-linecap="round"/><path d="M-28 0Q-36-36-4-38Q32-38 30 0Z" fill="#F6E3C5" stroke="#5A3650" stroke-width="3"/><path d="M-36-34L-34-58L-20-48H-6L6-58L8-34Q6-18-14-18T-36-34Z" fill="#F6E3C5" stroke="#5A3650" stroke-width="3" stroke-linejoin="round"/><path d="M-27-36q4 4 8 0M-9-36q4 4 8 0M-17-29l3 3l3-3" fill="none" stroke="#5A3650" stroke-width="2.4" stroke-linecap="round"/><path d="M6-36Q20-34 22-20" fill="none" stroke="#E29A55" stroke-width="7" stroke-linecap="round"/>',
 '<ellipse cy="2" rx="34" ry="7" fill="#4d3a4a" opacity=".2"/><path d="M8-70V-150" fill="none" stroke="#5A3650" stroke-width="11"/><path d="M-32-68H32V-4H-32Z" fill="#7E8CB8" stroke="#4A5684" stroke-width="3"/><path d="M-20-54H20V-20H-20Z" fill="#3A2430"/><path d="M0-22Q-16-28-8-44Q0-36 4-50Q18-32 0-22Z" fill="#F2914A"/><path d="M-26-4V4M26-4V4" fill="none" stroke="#4A5684" stroke-width="6"/>'
];
const YARD=[
 '',
 [[-16,0,'#F7A6AE'],[0,4,'#F2C25B'],[15,-1,'#B08ACB'],[-7,-12,'#ffffff'],[9,-13,'#E8694F']].map(([x,y,c])=>`<path d="M${x} ${y}V${y-16}" fill="none" stroke="#6F9A55" stroke-width="3"/><circle cx="${x}" cy="${y-20}" r="7" fill="${c}" stroke="#5a3040" stroke-width="1.5"/><circle cx="${x}" cy="${y-20}" r="2.6" fill="#8A5A34"/>`).join(''),
 '<path d="M0 0V-26" fill="none" stroke="#8A5A34" stroke-width="6"/><path d="M-17-26V-42Q-17-54-5-54H9Q19-54 19-42V-26Z" fill="#E8694F" stroke="#96392A" stroke-width="3" stroke-linejoin="round"/><path d="M-9-40H9" stroke="#5A2A20" stroke-width="4" fill="none"/>',
 '<path d="M0 0V-46" fill="none" stroke="#8A5A34" stroke-width="4"/><path d="M0-46Q-4-68 14-66ZM0-46Q22-50 20-32ZM0-46Q4-24-14-26ZM0-46Q-22-42-20-60Z" fill="#8FBAD6" stroke="#4D7594" stroke-width="2.5" stroke-linejoin="round"/><circle cy="-46" r="4" fill="#F2C25B"/>',
 '<path d="M-18-2Q-28-22-14-34H6Q18-22 8-2Z" fill="#96543A" stroke="#5E3222" stroke-width="3"/><path d="M-19-37H11V-31H-19Z" fill="#B46A48" stroke="#5E3222" stroke-width="2.5"/><path d="M8 2Q2-12 12-22H24Q34-12 27 2Z" fill="#A8623F" stroke="#5E3222" stroke-width="3"/>',
 '<circle cy="-13" r="15" fill="#fff" stroke="#9DB6C6" stroke-width="2.5"/><circle cy="-36" r="11" fill="#fff" stroke="#9DB6C6" stroke-width="2.5"/><circle cx="-4" cy="-38" r="1.8" fill="#3A2430"/><circle cx="4" cy="-38" r="1.8" fill="#3A2430"/><path d="M-11-28Q0-21 11-28" fill="none" stroke="#E8694F" stroke-width="5" stroke-linecap="round"/>'
];
function wallS(i,W,wall,st,o){
 let s='';
 if(i==0)for(let x=20;x<W;x+=40)s+=`<path d="M${x} 0V310" fill="none" stroke="${st}" stroke-width="9" opacity=".6"/>`;
 else if(i<5)for(let y=40,j=0;y<290;y+=46,j++)for(let x=16+j%2*26;x<W;x+=52)s+=i==1?`<circle cx="${x}" cy="${y}" r="6" fill="${st}"/>`:i==2?[0,72,144,216,288].map(q=>`<circle cy="-6" r="4.5" fill="${mix(o,'#ffffff',.35)}" transform="translate(${x} ${y}) rotate(${q})"/>`).join('')+`<circle cx="${x}" cy="${y}" r="3.4" fill="#F2C25B"/>`:i==3?`<path d="M${x-22} ${y}q11-18 22 0q11-18 22 0" fill="none" stroke="${st}" stroke-width="4"/><circle cx="${x}" cy="${y+10}" r="3.4" fill="${st}"/>`:`<path transform="translate(${x} ${y}) scale(${j%3?.55:.9})" d="M0-10l3 7l7 0l-5.500 5l2 7l-6.500-4l-6.500 4l2-7l-5.500-5l7 0Z" fill="#FFE9A8"/>`;
 else for(let y=14,j=0;y<300;y+=26,j++){
  s+=`<path d="M0 ${y}H${W}" fill="none" stroke="${st}" stroke-width="3"/>`;
  for(let x=j%2*28;x<W;x+=56)s+=`<path d="M${x} ${y}V${y+26}" fill="none" stroke="${st}" stroke-width="3"/>`
 }
 return s
}
function floorS(i,W){
 const c=[['#C99368','#AE7A52'],['#F3E3C8','#D9B9A0'],['#DCE4EA','#B8C6D2'],['#A9C98A','#8DB26E']][i];
 let s=`<path d="M0 312H${W}V400H0Z" fill="${c[0]}"/>`;
 if(i==0)for(let x=-30;x<W+60;x+=62)s+=`<path d="M${x+30} 312L${x} 400" fill="none" stroke="${c[1]}" stroke-width="2.5"/>`;
 else if(i==1)for(let r=0;r<4;r++)for(let x=r%2*24;x<W;x+=48)s+=`<path d="M${x} ${312+r*22}h24v22h-24Z" fill="${c[1]}"/>`;
 else if(i==2){
  for(let r=1;r<4;r++)s+=`<path d="M0 ${312+r*22}H${W}" fill="none" stroke="${c[1]}" stroke-width="2.5"/>`;
  for(let x=0;x<W;x+=44)s+=`<path d="M${x} 312V400" fill="none" stroke="${c[1]}" stroke-width="2.5"/>`
 }else{
  let v='';
  for(let r=0;r<4;r++)for(let x=r%2*18+6;x<W;x+=36)v+=`M${x} ${322+r*21}l5 7l5-7`;
  s+=`<path d="${v}" fill="none" stroke="${c[1]}" stroke-width="3"/>`
 }
 return s
}
// bk: 방에서 연 창에서 돌아올 때. 조금 전에 본 방이면 기다리지 않고 바로 보여 준다
// 집 하나를 받아 온다. pre: 미리 받아만 둔다(지금 보고 있는 집을 바꾸지 않는다)
async function hsGet(id,pre){
 if(HS?.id==id&&HS.mine&&HS.at&&Date.now()-HS.at<6e4)return HS;
 const q=T.pre;
 if(id==S.town?.id&&HS?.at===0){while(sending)await new Promise(r=>setTimeout(r,100));await twSync(1)}
 else if(!pre&&q?.id==id&&!q.used&&performance.now()-q.t<6e4){q.used=1;return HS=await q.p}
 const h=await api('house?id='+id);
 h.at=Date.now();
 return pre?h:HS=h
}
const GDONE='<div class="rfg ok"><p>오늘 선물은 잘 전했어요.</p></div>';
// walk: 문으로 걸어 들어온 때. {hand: 누르고 있던 손가락}
async function house(id,bk,walk){
 const in0=!walk&&HS?.id==id&&$('#sheet').open&&!!($('#sheet .rf .rfs')||$('#rfbg'));
 let h=bk&&HS?.id==id&&Date.now()-HS.at<3e5?HS:null;
 if(!h){
  if(!in0)smk('hs',()=>house(id,1)),sheet('<div class="rf rfl" style="--fd:'+(rfNt()?'#4A3550':'#FFF1DC')+'"><h2>똑똑</h2><p class="muted">문을 열고 있어요</p></div>');
  const k=shK;
  try{h=await hsGet(id)}catch(e){if(shK!=k||!$('#sheet').open)return;if(!in0&&(!bk||HS?.id!=id)){close();return oops(e)}h=HS}
  if(!$('#sheet').open||shK!=k)return;
 }
 HS=h;
 nbHi(h.id);
 if(in0)bk=1;
 bk||fx('door');
 const mine=h.mine;
 if(mine){S.town.n=h.n;S.town.gs=h.cnt.reduce((a,b)=>a+b,0);save();twDot(T.gift=S.town.gs)}
 const fr=palTx[h.pal||0],tot=h.cnt.reduce((a,b)=>a+b,0),RM=sqHtml(h,!mine,in0);
 const gf=!mine&&!!S.town;
 smk('hs',()=>house(HS.id,1)),sheet(`<div class="${rfCl(h)}" tabindex="-1" autofocus style="${rfVar(h)}">${RM}<div class="tw1"><h2>${esc(fkN(h))}네 방</h2>${h.bot?'<small>코코 주민</small>':''}${ttlTag(mine?S.tt?.on:h.tt)}</div>${h.hid?'<p class="rfw">신고가 여러 번 들어와서 지금은 나에게만 보여요.</p>':''}${mine?`<button class="cob" data-a="hsMore" aria-label="집 관리">${ic('hut')}</button>`:h.bot||!S.town?'':`<button class="cob" data-a="hsMore" aria-label="더 보기"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12h.1M12 12h.1M18.5 12h.1" stroke-width="3.6"/></svg></button>`}${h.bot?'<div class="rfh" id="sqh" role="note" hidden><p><b class="fkt">'+FKN+'</b> '+(FOLKT[h.bot-1]||'')+' '+FKC+'</p></div>':''}${gf?h.sent?GDONE:`<div class="rfg"><p class="pl">문 앞에 선물 두고 가기</p><div class="gifts">${GIFT.map((g,i)=>`<button data-a="twGift" data-id="${i}">${giftSvg(i)}<small>${g}</small></button>`).join('')}</div></div>`:''}<div class="twb">${mine?`${tkOn()&&S.town?`<button class="fb fbt" data-a="rfTalk" aria-label="말하기">${ic('talk')}</button>`:''}`:`<button class="fb rfx" data-a="close">${ic('up')}밖으로</button>${S.town?h.bot||h.pal==1?'':`<button class="fb ${fr[1]=='main'?'pri':'sub'}" data-a="twFr">${fr[0]}</button>`:`<button class="fb pri" data-a="twJoin" data-id="${h.id}">이 옆집으로 이사 오기</button>`}`}</div></div>`);
 // 코코 주민 소개는 주민마다 처음 두 번만 뜬다
 const tk='rmb'+h.bot;
 if(h.bot&&(!bk||walk)&&(S.opt[tk]||0)<2){S.opt[tk]=(S.opt[tk]||0)+1;save();rfTip(2)}
 sqGo(walk);
 if(!bk||walk)rfShow()
}
function moreSheet(){
 const h=HS;
 if(!h)return;
 smk('hsm',moreSheet);
 if(!h.mine)return sheet(`<h2>${esc(h.n)} 님</h2><div class="grp">${gon('twWalk','집 앞으로 가기')}${h.pal==1?gon('cutA','뜨친 끊기'):''}${RPD.has('h'+h.id)?'':gon('twRep','신고하기','이상한 이름이나 그림이 있으면 알려 주세요')}</div>${RPD.has('h'+h.id)?'<p class="muted">신고한 집이에요.</p>':''}<button class="btn" style="width:100%;margin-top:16px" data-a="twBack">방으로</button>`);
 sheet(`<h2>집 관리</h2><div class="grp">${gon('ttlOpen','칭호 고르기',TTL[S.tt?.on]?.n||'뜨다 보면 생겨요')}${gon('dcOpen','집 색과 벽지, 마당')}${gon('twHang','벽에 걸 작품 고르기')}${gon('rmBig','방 넓히기',rmNxT())}${gon('mvHow','이사하기',NW.own?'몇 번이든 갈 수 있어요':mvPay().length?`완성작으로 ${mvPay().length}번 갈 수 있어요`:'작품을 완성하고 사진을 올리면 갈 수 있어요')}</div>${h.from?.length?`<p class="pl">받은 선물</p><div class="gfs">${h.from.map(g=>`<span>${giftSvg(g.k)}<small>${esc(g.n)}</small></span>`).join('')}</div>`:''}<button class="btn" style="width:100%;margin-top:16px" data-a="twBack">방으로</button>`)
}
/* 작품 하나 보기: 그 집 벽에 걸린 모습, 지금 뜨는 중인지, 단마다 남은 응원 */
const CHP=[[-62,-58],[66,-30],[-70,8],[70,40],[-46,66],[40,-74],[0,82],[-88,-26]],CHC=['#F2C25B','#F09A9F','#8FBAD6'];
function workScene(h,w){
 const D=dcOf(h),
 wall=D[0]==4?mix(h.o,'#23244E',.78):mix(h.o,'#FFF3E6',.72),
 wd=mix(h.o,'#7a4a5a',.32),
 st=mix(wall,'#ffffff',D[0]==5?.45:.4),
 W=350;
 return`<svg viewBox="-0 70 350 290" role="img" aria-label="${esc(fkN(h))}네 벽에 걸린 ${esc(w.n)}"><path d="M0 0H${W}V310H0Z" fill="${wall}"/>${wallS(D[0],W,wall,st,h.o)}<path d="M0 296H${W}V312H0Z" fill="${mix(wall,'#ffffff',.65)}" stroke="${wd}" stroke-width="2.5"/>${floorS(D[1],W)}<ellipse cx="66" cy="346" rx="44" ry="8" fill="#6b3a4a" opacity=".25"/><g transform="translate(66 345) scale(.86)">${critter(h.k,h.c,{cloth:h.cl,acc:ACCS[h.ac]?h.ac:'',yarn:w.c,len:20,knit:!!h.on})}</g><g transform="translate(222 190)"><rect x="-98" y="-98" width="196" height="196" rx="20" fill="#6b3a4a" opacity=".18" transform="translate(0 5)"/><rect x="-98" y="-98" width="196" height="196" rx="20" fill="#FFFAF5" stroke="${wd}" stroke-width="5"/><g transform="scale(1.34)">${workPart(w,99)}</g>${(w.ch||[]).slice(0,8).map((c,i)=>`<g transform="translate(${CHP[(w.ch.length-1-i)%8]}) rotate(${i%2?9:-9})"><circle r="16" fill="${CHC[c.k]}" stroke="#fff" stroke-width="3.500"/><path d="${CHG[c.k]}" fill="#fff"/></g>`).join('')}</g></svg>`
}
const CHG=[
 'M0-9L2.300-2.300L9 0L2.300 2.300L0 9L-2.300 2.300L-9 0L-2.300-2.300Z',
 'M0 8C-12-1-8-9-3-8Q-1-7.500 0-5Q1-7.500 3-8C8-9 12-1 0 8Z',
 'M-2-8L7-10V3.500A3.200 2.700 0 1 1 5-1V-5.500L0-4.400V5.500A3.200 2.700 0 1 1-2 1Z'
];
const chRow=(c,u)=>`<div class="chw"><svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="19" fill="${CHC[c.k]}"/><path d="${CHG[c.k]}" fill="#fff" transform="scale(1.200)"/></svg><span><b>${CHR[c.k][0]}</b><small>${esc(c.n)}, ${c.r}${unT(u)}에서, ${agoT(c.t)}</small></span></div>`;
function workSheet(i){
 const h=HS,w=h?.w[i];
 if(!w)return;
 const L=w.ch||[],
 me=L.find(c=>c.my&&Date.now()-c.t<108e5),
 pc=w.r>1&&w.t>=600?w.t/w.r:0,
 kd=WORKS[w.k][0],
 sub=[w.n==kd?'':kd,w.nd,w.y].filter(Boolean).map(esc).join(', ');
 sheet(`<button type="button" class="lkb" data-a="twBack">${esc(fkN(h))}네 방으로</button><div class="wkh">${workScene(h,w)}</div><h2>${esc(w.n)}</h2><p class="wst${h.on?' on':''}"><i></i>${w.d?'완성한 작품이에요':h.on?`${esc(fkN(h))} 님은 지금 뜨는 중이에요`:`${esc(fkN(h))} 님은 잠깐 쉬고 있어요`}</p><div class="st3"><div><b>${w.r}${LANG=='en'&&w.r==1&&w.u!='cm'?' row':unT(w.u)}</b><small>${w.g&&!w.d?`목표는 ${w.g}${unT(w.u)}`:w.d?'모두 떴어요':'지금까지'}</small></div>${w.t>59?`<div><b>${hm(w.t)}</b><small>뜬 시간</small></div>`:''}${pc?`<div><b>${pc<60?'1분도 안 걸려요':hm(pc)}</b><small>${w.u=='cm'?'1cm 뜨는 데':'1단 뜨는 데'}</small></div>`:''}</div>${sub?`<p class="muted wsu">${sub}</p>`:''}${w.ph?`<img class="wkp" alt="${esc(w.n)} 사진" src="${API}photo?id=${h.id}&i=${w.i}&v=${w.ph}">`:''}${h.mine||me?'':`<h3>${w.d?'축하 붙이기':`${w.r}${unT(w.u)}에 응원 붙이기`}</h3><div class="chp">${CHR.map((c,k)=>`<button data-a="wkCh" data-id="${i}.${k}"><svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="19" fill="${CHC[k]}"/><path d="${CHG[k]}" fill="#fff" transform="scale(1.200)"/></svg>${c[0]}</button>`).join('')}</div>`}${L.length?`<h3>이 작품에 붙은 응원 ${L.length}개</h3>${L.slice(0,20).map(c=>chRow(c,w.u)).join('')}`:h.mine?'<p class="muted">놀러 온 사람이 응원을 붙이면 여기에 단수와 함께 남아요.</p>':''}`);
 const m=$('.wkp');
 if(m)m.onerror=()=>m.remove()
}
// 내 작품에 붙은 응원: 받은 만큼 알려 주고, 작품 화면에도 모아 둔다
let chQ=[];
function chShow(){
 if(document.hidden||!chQ.length)return;
 const c=chQ.at(-1),n=chQ.length;
 chQ=[];
 toast(n>1?`${c.n} 님을 포함해 응원 ${n}개가 작품에 붙었어요`:`${c.n} 님이 '${c.w}' ${c.r}${unT(c.u)}에 응원을 붙였어요: ${CHR[c.k]?.[0]||''}`);
 hap('ok');
 hearts()
}
document.addEventListener('visibilitychange',()=>setTimeout(chShow,900));
const pchT=p=>{
 if(!S.town||!hangs().includes(p))return'';
 setTimeout(async()=>{
  try{
   const h=await api('house?id='+S.town.id),w=h.w.find(w=>w.i==p.id),e=$('#pch');
   if(e&&e.dataset.i==p.id&&w?.ch?.length){e.innerHTML=`<h3>이 작품에 붙은 응원 ${w.ch.length}개</h3>${w.ch.slice(0,20).map(c=>chRow(c,w.u)).join('')}`;paint(e)}
  }catch(x){}
 },30);
 return`<div id="pch" data-i="${p.id}"></div>`
};
WA.wkCh=async(q,e,el)=>{
 if(!S.town)return joinSheet();
 const[i,k]=q.split('.').map(Number),h=HS,w=h.w[i];
 for(const b of document.querySelectorAll('.chp button'))b.disabled=true;
 try{
  const r=await api('wch',{to:h.id,i:w.i,k});
  w.ch=r.ch;
  if(HS!=h||!$('.wkh'))return;
  const y=$('#sheet').scrollTop;
  workSheet(i);
  $('#sheet').scrollTop=y;
  hap('win');
  hearts();
  toast(`${fkN(h)} 님 작품에 응원을 붙였어요`)
 }catch(x){
  for(const b of document.querySelectorAll('.chp button'))b.disabled=false;
  x.message=='sent'?toast('조금 전에 붙였어요. 다음 응원은 세 시간 뒤에 붙일 수 있어요'):oops(x)
 }
};
const hphOn=i=>!!S.hph[i]&&S.hph[i]!==-1;
function hangSheet(){
 const on=new Set(hangs().map(p=>p.id));
 sheet(`<h2>방에 걸 작품</h2><p class="muted" style="margin-top:-8px">여덟 개까지 걸 수 있어요. 맨 위 작품부터 벽에 걸려요. 사진을 켜면 누구나 그 사진을 볼 수 있어요.</p>${S.projects.length?[...hangs(),...S.projects.filter(p=>!on.has(p.id))].map(p=>`<div class="twr">${workSvg(kindOf(p),pcol(p))}<span><b>${esc(p.name||WORKS[kindOf(p)][0])}</b><small>${p.status=='done'?'완성':Math.round(p.rows)+U(p)}</small></span><button class="btn ${on.has(p.id)?'on':''}" aria-pressed="${on.has(p.id)}" data-a="twPut" data-id="${p.id}">${on.has(p.id)?'걸림':'걸기'}</button>${on.has(p.id)&&p.photos?.length?`<button class="btn ${hphOn(p.id)?'on':''}" aria-pressed="${hphOn(p.id)}" data-a="twPh" data-id="${p.id}">사진</button>`:''}</div>`).join(''):'<p class="muted">작품을 먼저 하나 만들어 주세요.</p>'}<button class="btn main" style="width:100%;margin-top:14px" data-a="twDone">다 걸었어요</button>`)
}
// 꾸미는 동안은 위에 전시관이 바로 바뀌어 보인다
let dcH=null;
async function dcPrev(at){
 const q=$('.hall'),
 h={
  ...(HS&&HS.id==S.town?.id?HS:{id:S.town?.id,n:S.town?.n||'',mine:true,cnt:GIFT.map(()=>0),...putOut(),w:hangs().map(workOut)}),
  o:S.roof||ROOF[0],
  dc:S.deco||'00000',
  mw:q?Math.ceil(q.clientWidth/q.clientHeight*GH):0
 };
 dcH=h;
 if(q&&typeof rfVar=='function')q.style.cssText=rfVar(h);
 const b=$('.hall>div');
 if(!b)return;
 const H=$('.hall').clientHeight,W=H*320/412;
 b.style.cssText=`position:relative;width:${W}px;height:${H}px;margin:0 auto`;
 const C=await sqPaint(h,sqHg(sqMine(),h),W*2);
 for(const c of C)if(!c.sq)c.style.cssText+=';position:absolute;inset:0;width:100%;height:100%';
 if(dcH!=h)return;
 b.replaceChildren(...C)
}
const dcSw=(i,j)=>i==0?`<svg viewBox="0 0 104 104"><path d="M0 0H104V104H0Z" fill="${j==4?mix(S.roof||ROOF[0],'#23244E',.78):mix(S.roof||ROOF[0],'#FFF3E6',.72)}"/>${wallS(j,104,'',mix(j==4?'#5A5B86':mix(S.roof||ROOF[0],'#FFF3E6',.72),'#ffffff',.5),S.roof||ROOF[0])}</svg>`:i==1?`<svg viewBox="0 312 88 88">${floorS(j,88)}</svg>`:j?`<svg viewBox="${i==4?'-36 -74 72 80':'-80 -154 160 164'}">${(i==4?YARD:PROP)[j]}</svg>`:'<svg viewBox="-20 -20 40 40"><path d="M-9-9L9 9M9-9L-9 9" stroke="#C9A08A" stroke-width="4" stroke-linecap="round" fill="none"/></svg>';
// 집 모양 줄: 모자 집은 늘, 나머지는 도감에서 다 모은 집만
const hoOk=i=>!i||(i<5?dxN(i-1)>4:uqN()>=CAS),
hoRow=()=>`<p class="pl">집 모양</p><div class="dcs hos">${HOUSE.map((n,i)=>{const ok=hoOk(i);return`<button type="button" data-a="hoSet" data-id="${i}" class="${ok?'':'sqno'}" aria-pressed="${(S.ho||0)==i}"><svg viewBox="-66 -152 132 168" aria-hidden="true">${hutS(S.roof||ROOF[0],1,i).replace(/<\/?svg[^>]*>/g,'')}</svg><small>${n}${ok?'':`<br>${i<5?`${dxN(i-1)}/5`:`${uqN()}/${CAS}`} 모음`}</small></button>`}).join('')}</div>`;
function decoSheet(){
 const D=dcOf({dc:S.deco});
 sheet(`<div class="dhd"><h2>꾸미기</h2><div class="hall dch" aria-hidden="true"><div></div></div><button class="x" data-a="close" aria-label="닫기">×</button>${dcTabs('house')}</div><p class="pl">집 색</p><div id="roofs">${roofs(S.roof||ROOF[0])}</div>${hoRow()}${DECO.map(([n,l],i)=>i==2||i==3?'':`<p class="pl">${n}${i==4?' (밖에서 보여요)':''}</p><div class="dcs">${l.map((t,j)=>`<button data-a="dcSet" data-id="${i}${j}" aria-pressed="${D[i]==j}">${dcSw(i,j)}<small>${t}</small></button>`).join('')}</div>`).join('')}<div class="dcend"><button class="btn main" data-a="dcDone">다 꾸몄어요</button></div>`);
 dcPrev();
 dcSee()
}
// 미리 보는 그림의 조각들은 다크 모드에서도 제 색이 나오게 캔버스로 바꾼다
document.addEventListener('change',e=>{
 if(e.target.name=='o'&&e.target.closest('#roofs')){S.roof=e.target.value;save();twSoon(3000);const y=$('#sheet').scrollTop;decoSheet();$('#sheet').scrollTop=y}
});
// 옆집으로 부르는 링크
function twHash(){
 const m=/^#v=([a-z0-9]{10})$/.exec(location.hash);
 if(!m)return;
 history.replaceState(history.state,'',location.pathname+location.search);
 T.near=m[1];
 if(needOnb())return;
 setTimeout(async()=>{try{const h=await api('house?id='+m[1]);T.last=Math.max(T.last,h.f);tab='town';render();nav();jump(h.f,h.s);house(h.id)}catch(e){oops(e)}},900)
}
// 이사비: 사진까지 남긴 완성작 하나로 한 번
const mvPay=()=>S.projects.filter(p=>p.status=='done'&&p.photos?.length&&!S.mvd?.includes(p.id));
// 만든 사람 집은 이사비가 없다. 완성작을 헛되이 쓰지 않게, 모르면 먼저 서버에 물어본다
const mvOk=async()=>{if(!NW.own)await nwGet(1);return!!NW.own||!!mvPay().length};
function mvNeed(){
 const l=S.projects.filter(p=>p.status=='done'&&!p.photos?.length&&!S.mvd?.includes(p.id)).slice(-4).reverse();
 sheet(`<h2>이사비는 완성작 하나</h2><p class="muted">작품을 하나 완성하고 사진을 올리면 이사를 한 번 갈 수 있어요. 작품과 사진은 그대로 남아요.</p>${l.length?`<p class="pl">사진만 올리면 되는 작품</p><div class="grp">${l.map(p=>gon('mvPic" data-id="'+p.id,esc(p.name),'완성했어요. 사진 한 장만 남았어요')).join('')}</div>`:`<button class="btn main wd" data-a="mvGo">뜨러 가기</button>`}`)
}
// 신고하기: 이유를 고르고 '신고하기'를 눌러야 들어간다. '다른 이유'는 꼭 적는다. go가 실제로 보낸다
const RPY=['욕설이나 괴롭힘','야하거나 불쾌한 내용','광고나 도배','전화번호 같은 개인 정보','다른 이유'],RPD=new Set();
let RQP=null;
function rpSheet(key,nm,x,go){if(!S.town)return joinSheet();RQP={key,nm,x,go,y:-1};rpPage()}
function rpPage(){
 smk('rp',rpPage),sheet(`<h2>신고하기</h2><p class="muted">어떤 점이 불편했나요? 신고한 사람은 상대에게 알리지 않아요.</p><div class="tkq"><small>${esc(RQP.nm)}</small>${RQP.x?`<p class="rpx">${esc(RQP.x)}</p>`:''}</div><div class="rpl" role="radiogroup" aria-label="신고 이유">${RPY.map((t,i)=>`<button role="radio" aria-checked="${RQP.y==i}" data-a="rpY" data-id="${i}">${t}</button>`).join('')}</div><label class="f"><span id="rpn"></span><textarea id="rpt" maxlength="200" rows="3"></textarea></label><div class="row"><button class="btn" data-a="rpNo">그만두기</button><button class="btn main" data-a="rpGo">신고하기</button></div>`);
 $('#rpt').value=RQP.t||'';
 $('#rpt').oninput=e=>{RQP.t=e.target.value;rpSet()};
 rpSet()
}
function rpSet(){
 document.querySelectorAll('.rpl button').forEach((b,i)=>b.setAttribute('aria-checked',i==RQP.y));
 $('#rpn').textContent=RQP.y==4?'어떤 이유인지 적어 주세요':'자세한 이유 (안 적어도 돼요)';
 $('[data-a=rpGo]').disabled=RQP.y<0||RQP.y==4&&!(RQP.t||'').trim()
}
// 두 번 눌러야 하는 단추. 첫 누름에 글이 바뀌고, 한동안 다시 안 누르면 원래 글로 돌아온다. 손이 떨려 겹쳐 눌린 것은 안 친다
const twice=(el,t)=>{
 const n=Date.now(),was=+el.dataset.ok||0;
 if(was&&n-was<(t.length>12?700:300))return false;
 clearTimeout(el.twT);
 el.twT=setTimeout(()=>{if(!el.dataset.ok)return;delete el.dataset.ok;el.innerHTML=el.twH},4000+t.length*60);
 if(was)return true;
 el.twH=el.innerHTML;
 el.dataset.ok=n;
 el.textContent=t;
 hap('no');
 return false
};
Object.assign(WA,{
 async mvHere(q,e,el){
  el.disabled=true;
  if(!await mvOk())return mvNeed();
  const[f,s]=q.split('.').map(Number),pay=NW.own?null:mvPay()[0];
  try{
   const r=await api('move',{f,s});
   if(pay)(S.mvd||=[]).push(pay.id);
   Object.assign(S.town,{f:r.f,s:r.s});
   save();
   close();
   T.woods.clear();
   T.ask={};
   jump(r.f,r.s);
   townTab();
   if(coOn()){CO.key='me';coSay('우리 집이다!')}
   hap(12);
   toast(`${woodN(r.f)}으로 이사했어요`)
  }catch(x){el.disabled=false;x.message=='taken'?toast('방금 다른 분이 이사 왔어요. 옆 자리는 어때요?'):oops(x)}
 },
 mvGo(){close();tab='home';render();nav()},
 mvPic(i){openP(i)},
 async mvHow(){
  if(!await mvOk())return mvNeed();
  close();
  const w=T.woods.get(S.town.f),free=w&&[...Array(12).keys()].filter(i=>!w.m.has(i)&&!lotShut(S.town.f,w).has(i));
  if(tab!='town'){tab='town';render();nav()}jump(S.town.f,S.town.s);
  townTab();
  if(free?.length){const q=front(S.town.f,free[0]);go(q.x,q.y)}
  toast(!free||free.length?'빈 터 앞에 서면 이사하기 단추가 나와요':'우리 숲은 꽉 찼어요. 지도에서 다른 숲으로 가보세요')
 },
 dcOpen:decoSheet,
 dcSet(v){
  const D=dcOf({dc:S.deco}),i=+v[0];
  D[i]=+v[1];
  S.deco=D.join('');
  save();
  twSoon(3000);
  for(const b of document.querySelectorAll(`[data-a=dcSet][data-id^="${i}"]`))b.setAttribute('aria-pressed',b.dataset.id==v);
  dcPrev(i==3?1:i==2?0:null)
 },
 hoSet(i){
  if(!hoOk(+i))return toast(+i<5?`주운 것 도감에서 ${jo(HOUSE[+i],'을','를')} 다섯 가지 다 모으면 바꿀 수 있어요`:'드문 보물을 네 가지 모으면 털실 성을 지을 수 있어요');
  S.ho=+i;
  save();
  twSoon(3000);
  hap('tap');
  const y=$('#sheet').scrollTop,x=$('#sheet .hos')?.scrollLeft||0;
  decoSheet();
  $('#sheet').scrollTop=y;
  const r=$('#sheet .hos');if(r)r.scrollLeft=x
 },
 async dcDone(){while(sending)await new Promise(r=>setTimeout(r,100));await twSync(1);house(S.town.id)},
 twEnter(){const n=T.near2;n&&enter(n[1],n[2],n[3])},
 twOut(){tab='town';render();nav();S.town?jump(S.town.f,S.town.s):jump(Math.max(1,T.f||1))},
 twMap:mapSheet,
 twPals:palsSheet,
 nameS:nameSheet,
 twJoin(i){if(i)T.near=i;joinSheet()},
 twHang:hangSheet,
 twIn:house,
 twWork:workSheet,
 twBack(){house(HS.id,1)},
 twGo(f){f=+f;T.last=Math.max(T.last,f);const c=cell(f);walkTo(c.x+vx(CH/2),c.y+hy(CW/2)+14)},
 twHere(){T.follow=1;T.vx=T.vy=0},
 twHome(){
  if(!S.town)return joinSheet();
  const d=stand(S.town.f,S.town.s),i=S.town.id;
  Math.hypot(d.x-T.me.x,d.y-T.me.y)<40?house(i):walkTo(d.x,d.y,()=>house(i))
 },
 // 새 이웃 집 앞까지 걸어가서 문을 연다
 nbGo(i){
  const h=[...T.woods.get(S.town?.f)?.m.values()||[]].find(h=>h.id==i);
  if(!h)return house(i);
  const d=stand(h.f||S.town.f,h.s);
  walkTo(d.x,d.y,()=>house(i))
 },
 twWalk(){const h=HS;T.last=Math.max(T.last,h.f);const d=stand(h.f,h.s);walkTo(d.x,d.y)},
 async twFr(q,e,el){
  const h=HS,[,,m]=palTx[h.pal||0];
  if(!S.town)return joinSheet();
  if(m=='cut'&&!twice(el,'한 번 더 누르면 뜨친을 끊어요'))return;
  el.disabled=true;
  try{
   h.pal=await palDo(m,h.id,h.n);
   const t=palTx[h.pal];
   delete el.dataset.ok;
   el.textContent=t[0];
   el.className='fb '+(t[1]=='main'?'pri':'sub');
   if(h.pal==1)house(h.id)
  }catch(x){x.message=='full'?toast('뜨친이나 받은 요청이 꽉 찼어요'):oops(x)}finally{el.disabled=false}
 },
 async palAct(v,e,el){
  const[m,id]=v.split('.');
  if(!S.town)return joinSheet();
  for(const b of el.parentNode.querySelectorAll('.btn'))b.disabled=true;
  try{await palDo(m,id,m=='yes'?el.parentNode.querySelector('b')?.textContent:'')}catch(x){x.message=='full'?toast('뜨친이나 받은 요청이 꽉 찼어요'):x.message=='none'?toast('그 요청은 이제 없어요'):oops(x)}
  palsDraw()
 },
 async twGift(i,e,el){
  if(el?.disabled)return;
  if(el)el.disabled=true;
  const h=HS,ok=()=>{h.sent=1;const g=$('.rf .rfg');if(HS==h&&g)g.outerHTML=GDONE};
  try{await api('gift',{to:h.id,g:+i});toast(`${GIFT[i]} 두고 왔어요`);ok()}catch(e){if(el)el.disabled=false;if(e.message=='sent'){toast('오늘은 이미 선물했어요');ok()}else oops(e)}
 },
 twRep(){const h=HS;rpSheet('h'+h.id,`${h.n}네 집`,'',r=>api('report',{to:h.id,...r}))},
 rpY(i){RQP.y=+i;hap('tick');rpSet();if(RQP.y==4)$('#rpt').focus()},
 rpNo(){bkUp.length?bkGo():close()},
 async rpGo(q,e,el){
  const r=RQP;
  if(el.disabled)return;
  el.disabled=true;
  try{await r.go({y:r.y,yx:(r.t||'').trim()});RPD.add(r.key);if(RQP==r&&$('.rpl'))bkUp.length?bkGo():close();hap('ok');toast('신고했어요. 알려줘서 고마워요')}catch(x){el.disabled=false;x.message=='none'?toast('이미 지워졌어요'):oops(x)}
 },
 async twLeave(id,e,el){
  const ac=S.acct;
  if(!twice(el,'한 번 더 누르면 집과 계정, 계정에 저장한 기록이 지워져요'))return;
  try{
   await api('leave',{});
   S.town=null;
   S.fk='';
   S.acct='';
   BX={};
   bxKeep();
   S.hph={};
   save();
   close();
   twOld();
   T.ask={};
   T.gift=0;
   render();
   toast(ac?'계정을 지웠어요. 뜨개 기록은 이 폰에 그대로 있어요':'이사 갔어요. 뜨개 기록은 그대로 있어요')
  }catch(x){oops(x)}
 },
 twPut(id){
  let l=hangs().map(p=>p.id);
  if(l.includes(id)){l=l.filter(q=>q!=id);delete S.hph[id]}else{if(l.length>7)return toast('여덟 개까지만 걸 수 있어요');l.push(id)}
  S.hang=l;
  if(HS)HS.at=0;
  save();
  const y=$('#sheet').scrollTop;
  hangSheet();
  $('#sheet').scrollTop=y
 },
 async twPh(id){
  if(HS)HS.at=0;
  if(hphOn(id)){try{await api('photo?i='+id,new Blob([]),1)}catch(e){if(e.message!='none')return oops(e)}delete S.hph[id];save()}else{S.hph[id]=1;save();twSync(2)}const y=$('#sheet').scrollTop;
  hangSheet();
  $('#sheet').scrollTop=y
 },
 async twDone(){while(sending)await new Promise(r=>setTimeout(r,100));await twSync(1);house(S.town.id)},
 async twInv(){
  if(!S.town)return joinSheet();
  const u=location.origin+location.pathname+'#v='+S.town.id;
  if(navigator.share)try{await navigator.share({title:'뜨숲',text:`${S.town.n}네 옆집으로 놀러 와요`,url:u});return}catch(e){if(e.name=='AbortError')return}
  dCopy(u)
 }
});
