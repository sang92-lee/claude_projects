/* ---------- 아이폰 설치 안내 ----------
   누르는 동작 하나에 그림 하나. 마지막 창은 위쪽에 붙어서, 폰 메뉴가 아래를 덮어도 순서가 보인다.
   길: n 점 셋(iOS 26) / o 아래 공유 단추(그 전) / c 위쪽 공유 단추(크롬) / e 자리를 모르는 브라우저와 아이패드 / a 사파리로 옮기기 */
const IIA=/KAKAOTALK/i.test(UA)?'k':/Instagram/i.test(UA)?'i':/NAVER\(inapp/i.test(UA)?'n':/FBA[NV]|\bLine\//.test(UA)?'f':'',
iiGuess=()=>IIA?'a':/CriOS/.test(UA)?'c':/EdgiOS|FxiOS|Whale|DuckDuckGo|OPiOS|OPT\/|GSA\//.test(UA)||!/iPhone|iPod/.test(UA)?'e':+(/Version\/(\d+)/.exec(UA)||[])[1]>=26?'n':'o',
IIW={n:['dot','menu','up','row','add','home'],o:['low','up','row','add','home'],c:['top','up','row','add','home'],e:['any','up','row','add','home'],a:['copy','saf','hold','paste']};
let ii={k:'',s:0,lg:0};
/* 그림: 폰은 쓰는 부분만 크게. 눌러야 할 곳은 노란 칠과 빨간 동그라미 */
const iiC=(p,z,w,c,s=3,a=.5)=>crInk(p,z,w,c,rnd(s),a,2.6),
iiR=(x,y,w,h,r)=>{const P=[],A=(X,Y,t)=>{for(let i=0;i<=5;i++){const q=(t+i/5)*Math.PI/2;P.push([X+Math.cos(q)*r,Y+Math.sin(q)*r])}},L=(x0,y0,x1,y1)=>{const n=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/9));for(let i=1;i<n;i++)P.push([x0+(x1-x0)*i/n,y0+(y1-y0)*i/n])};
 A(x+w-r,y+h-r,0);L(x+w-r,y+h,x+r,y+h);A(x+r,y+h-r,1);L(x,y+h-r,x,y+r);A(x+r,y+r,2);L(x+r,y,x+w-r,y);A(x+w-r,y+r,3);L(x+w,y+r,x+w,y+h-r);return P},
iiB=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,
iiT=(x,y,t,s=13,c='#3B2A36',o='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" ${o}>${t}</text>`,
iiS=(x,y,k=1,c='#3B2A36')=>`<path transform="translate(${x-12*k} ${y-12*k}) scale(${k})" d="M12 14.500V3M8 6.800l4-4 4 4M8 10H5.500v10.500h13V10H16" fill="none" stroke="${c}" stroke-width="2"/>`,
iiO=(x,y,a,b,s=5)=>iiC(crRing(x,y,a,b,22),true,4.2,'#D2335C',s,.9),
iiV=(x,y,l,d=1,s=8)=>iiC([[x,y],[x+2,y+l*.5*d],[x,y+l*d]],false,5,'#D2335C',s)+iiC([[x-9,y+(l-10)*d],[x,y+l*d],[x+9,y+(l-10)*d]],false,5,'#D2335C',s+1),
iiI=(x,y,w)=>`<image href="icon-192.png" x="${x}" y="${y}" width="${w}" height="${w}" clip-path="inset(0 round ${w*.23}px)"/>`,
/* 폰 아래쪽 u=0, 위쪽 u=1. 안에 i를 그린다 */
iiP=(u,i,bg='#EEF4DE')=>{const y=u?14:-60;
 return iiB(40,y,240,272,34,'#F3DDE2')+iiB(49,y+9,222,254,26,bg)+`<clipPath id="iic${u}"><rect x="49" y="${y+9}" width="222" height="254" rx="26"/></clipPath><g clip-path="url(#iic${u})">${i}</g>`+iiC(iiR(40,y,240,272,34),true,3.4,'#A07688',2,.6)},
iiG=(y=-20,h=150)=>iiI(132,y+34,56)+iiB(70,y+108,180,10,5,'#D3E3B6')+iiB(96,y+126,128,10,5,'#D3E3B6'),
/* 공유 창 */
iiW=(i,y=46)=>iiB(49,y,222,220,20,'#FFFDFB')+iiB(146,y+7,28,4,2,'#DCCDD3')+i,
iiL=(y,f='#F4EBE8')=>iiB(62,y,196,34,11,f),
iiD=(y,w)=>iiB(74,y+13,w,8,4,'#DCCDD3')+iiB(230,y+9,16,16,5,'#DCCDD3'),
IIP={
 dot:()=>iiP(0,iiG()+iiB(60,148,32,32,16,'#fff')+`<path d="M79 157l-7 7 7 7" fill="none" stroke="#B5A0AA" stroke-width="2.400"/>`+iiB(99,148,122,32,16,'#fff')+iiT(160,168.500,'주소창',12.5,'#8A7480','text-anchor="middle"')+iiB(228,148,32,32,16,'#FFE58A')+[237,244,251].map(x=>`<circle cx="${x}" cy="164" r="2.300" fill="#3B2A36"/>`).join(''))+iiO(244,164,25,24)+iiV(244,92,38),
 menu:()=>iiP(0,iiG()+iiB(118,18,146,166,18,'#FFFDFB')+iiB(126,26,130,36,11,'#FFE58A')+iiS(144,44,.85)+iiT(162,49,'공유',14.5)+[74,106,138].map((y,i)=>iiB(136,y,16,16,5,'#E6D9DD')+iiB(162,y+4,[72,54,64][i],8,4,'#E6D9DD')).join(''))+iiO(190,44,76,25),
 low:()=>iiP(0,iiG(-34)+iiB(49,118,222,86,0,'#FFFDFB')+iiB(49,170,222,33,26,'#FFFDFB')+iiB(62,124,196,26,10,'#F1E6E6')+iiT(76,141.500,'주소창',12,'#8A7480')+'<path d="M75 168l-6 7 6 7M110 168l6 7-6 7M194 169c5-2 8-1 10 1 2-2 5-3 10-1v13c-5-2-8-1-10 1-2-2-5-3-10-1z" fill="none" stroke="#B5A0AA" stroke-width="2.200"/>'+iiB(236,168,14,14,4,'#B5A0AA')+iiB(239,171,8,8,2,'#FFFDFB')+iiB(145,160,30,30,10,'#FFE58A')+iiS(160,174.500,.95))+iiO(160,175,25,23)+iiV(160,100,42),
 top:()=>iiP(1,iiG(84)+iiB(49,23,222,60,26,'#FFFDFB')+iiB(49,50,222,38,0,'#FFFDFB')+iiB(60,48,196,32,16,'#F1E6E6')+iiT(76,68.500,'주소창',12.5,'#8A7480')+iiB(224,49,30,30,15,'#FFE58A')+iiS(239,63.500,.9))+iiO(239,64,25,24)+iiV(239,142,42,-1),
 any:()=>iiC(iiR(112,58,96,96,26),true,3.4,'#A07688',2,.6).replace(/^/,iiB(112,58,96,96,26,'#FFE58A'))+iiS(160,106,2.7)+iiO(160,106,74,70),
 up:()=>iiP(0,iiW([78,116,154].map((x,i)=>`<circle cx="${x+4}" cy="76" r="14" fill="${['#F8D5DC','#DCE8C6','#F6E3B8'][i]}"/>`).join('')+`<circle cx="196" cy="76" r="14" fill="#D9E3EE"/><circle cx="234" cy="76" r="14" fill="#EADCF0"/>`+[100,139,178].map((y,i)=>iiL(y)+iiD(y,[86,62,76][i])).join('')))+iiV(160,182,90,-1),
 row:()=>iiP(0,iiW([62,145].map((y,i)=>iiL(y)+iiD(y,[86,62][i])).join('')+iiL(101,'#FFE58A')+iiT(74,122.500,'홈 화면에 추가',13.5)+iiB(229.500,109.500,17,17,5,'#3B2A36')+iiB(231.500,111.500,13,13,3.500,'#FFE58A')+'<path d="M238 114.500v7M234.500 118h7" stroke="#3B2A36" stroke-width="2"/>'))+iiO(160,118,108,27),
 add:()=>iiP(1,iiW(iiT(147,62,'홈 화면에 추가',12,'#3B2A36','text-anchor="middle"')+iiB(62,54,18,8,4,'#DCCDD3')+iiB(218,42,42,30,11,'#FFE58A')+iiT(239,62,'추가',13.5,'#3B2A36','text-anchor="middle"')+iiL(90).replace('height="34"','height="54"')+iiI(70,97,40)+iiT(122,122,'뜨숲',14)+(ii.k=='n'?iiL(154).replace('height="34"','height="40"')+iiT(72,178.500,'웹 앱으로 열기',12.5)+iiB(216,163,34,21,10.5,'#6DB36B')+'<circle cx="239.500" cy="173.500" r="8.500" fill="#fff"/>':''),23))+iiO(239,57,29,24)+iiV(239,136,48,-1),
 home:()=>iiP(1,[[66,0],[118,1],[170,2],[222,3],[66,4]].map(([x,i])=>iiB(x,i>3?104:44,34,34,9,['#F8D5DC','#F6E3B8','#D9E3EE','#EADCF0','#F6E3B8','#D9E3EE'][i%6])).join('')+iiI(164,98,46)+iiT(187,162,'뜨숲',13.5,'#3B2A36','text-anchor="middle"'),'#DDEBC2')+iiO(187,131,50,56),
 copy:()=>iiC(iiR(50,78,220,76,20),true,3.4,'#A07688',2,.6).replace(/^/,iiB(50,78,220,76,20,'#FFFDFB'))+iiB(64,98,36,36,11,'#FFE58A')+'<path d="M79.500 118.500l5-5M79 113l-3 3a5 5 0 0 0 7 7l3-3M85 119l3-3a5 5 0 0 0-7-7l-3 3" fill="none" stroke="#3B2A36" stroke-width="2" transform="translate(0 0)"/>'+iiT(112,113,'뜨숲',14)+iiT(112,131,location.host.replace(/^www\./,'').slice(0,22),11.5,'#8A7480'),
 saf:()=>iiP(0,[66,118,222].map((x,i)=>iiB(x,20,34,34,9,['#F8D5DC','#F6E3B8','#EADCF0'][i])).join('')+iiB(59,128,202,58,20,'#F7FAEE')+[70,218].map((x,i)=>iiB(x,140,34,34,9,['#D9E3EE','#F8D5DC'][i])).join('')+iiB(138,135,44,44,12,'#FFFDFB')+'<circle cx="160" cy="157" r="17" fill="#8DBBDD"/><path d="M169 148l-6 12-6-6z" fill="#D2335C"/><path d="M151 166l6-12 6 6z" fill="#fff"/>','#DDEBC2')+iiO(160,157,33,31)+iiV(160,68,48),
 hold:()=>iiP(0,iiG(-34)+iiB(62,144,196,36,18,'#FFE58A')+iiT(160,167,'주소창',13.5,'#3B2A36','text-anchor="middle"'))+iiO(160,162,108,28)+iiV(160,82,42),
 paste:()=>iiP(0,iiG(-34)+iiB(62,144,196,36,18,'#fff')+iiT(160,167,'주소창',13.5,'#8A7480','text-anchor="middle"')+iiB(84,84,152,40,14,'#FFE58A')+iiT(160,109,'붙여넣기',14.5,'#3B2A36','text-anchor="middle"'))+iiO(160,104,90,29)
},
/* 작은 그림은 눌러야 할 곳만 가까이 */
IIZ={dot:'132 84 148 112',menu:'112 4 166 125',low:'110 124 100 75',top:'146 14 150 113',any:'72 24 176 164',up:'70 72 180 135',row:'46 46 228 172',add:'204 30 72 54',home:'104 68 166 125'},
iiX=(k,z)=>`<svg viewBox="${z?IIZ[k]:k=='copy'?'30 40 260 152':'20 0 280 224'}" aria-hidden="true">${IIP[k]()}</svg>`,
/* 그림마다 [할 일, 덧붙이는 말, 작은 그림 아래 말] */
IIM={
 dot:()=>['주소창 오른쪽 점 셋을 눌러요','화면 맨 아래에 있어요.','점 셋'],
 menu:()=>['‘공유’를 눌러요','위로 올라가는 화살표가 그려져 있어요.','공유'],
 low:()=>['아래 가운데 공유 단추를 눌러요','안 보이면 화면을 살짝 내려 보세요.','공유 단추'],
 top:()=>['주소창 오른쪽 공유 단추를 눌러요','네모에서 화살표가 올라가는 모양이에요.','공유 단추'],
 any:()=>['이 모양의 공유 단추를 찾아 눌러요','주소창 근처를 봐 주세요. 브라우저마다 자리가 달라요.','공유 단추'],
 up:()=>['열린 창을 위로 밀어 올려요','찾는 단추가 아래쪽에 있어요.','밀어 올리기'],
 row:()=>['‘홈 화면에 추가’를 눌러요',ii.k=='c'||ii.k=='e'?'<button type="button" class="lk" data-a="iiGo" data-id="a">메뉴가 없으면 사파리로 열기</button>':'안 보이면 맨 아래 ‘동작 편집’에서 넣을 수 있어요.','홈에 추가'],
 add:()=>['오른쪽 위 ‘추가’를 눌러요',ii.k=='n'?'‘웹 앱으로 열기’는 켜진 채로 두세요.':'‘웹 앱으로 열기’가 보이면 켜 두세요.','추가'],
 home:()=>['홈 화면에서 뜨숲을 열어요',S.acct?'처음 한 번만 로그인하면 기록이 이어져요.':'앞으로는 이 아이콘으로 열어 주세요.','뜨숲 열기'],
 copy:()=>['먼저 주소를 복사해요',{k:'카카오톡 안에서는 설치할 수 없어요.',i:'인스타그램 안에서는 설치할 수 없어요.',n:'네이버 앱 안에서는 설치할 수 없어요.'}[IIA]||'사파리에서도 설치할 수 있어요.'],
 saf:()=>['홈 화면에서 사파리를 열어요','파란 나침반 모양이에요.'],
 hold:()=>['주소창을 꾹 눌러요','단추가 나올 때까지 누르고 있어요.'],
 paste:()=>['‘붙여넣기’를 눌러요','뜨숲이 열리면 설치 순서가 이어져요.']
},
iiUrl=()=>location.origin+location.pathname+'?install=1';
function iiDraw(){
 const W=IIW[ii.k],n=W.length,a=ii.k=='a',s=ii.s,k=W[s],h=a?'사파리로 열기':'아이폰에 설치하기',dif=a?'':'<button type="button" class="lk" data-a="iiDif">화면이 달라요</button>';
 smk('ii',iiDraw);
 if(!k)return sheet(`<h2>이제 직접 눌러 보세요</h2><p class="muted iig">이 창을 열어 둔 채로 하나씩 누르면 돼요.</p><ol class="iit">${W.map((q,i)=>`<li>${iiX(q,1)}<span><b>${i+1}</b>${IIM[q]()[2]}</span></li>`).join('')}</ol><div class="iil">${dif}<button type="button" class="lk" data-a="iiTo" data-id="0">처음부터 보기</button></div>`);
 const[t,m]=IIM[k](),
 rec=k=='copy'&&!S.acct&&!bxEmpty(S)?'<p class="muted iin">계정이 있으면 여기 적은 기록이 사파리에서도 이어져요.</p><div class="iil iir"><button type="button" class="lk" data-a="acNew">계정 만들기</button></div>':'';
 sheet(`<h2>${h}</h2><div class="stb" role="img" aria-label="${n}단계 중 ${s+1}단계"><i><b style="width:${(s+1)/n*100}%"></b></i><span aria-hidden="true">${s+1}/${n}</span></div>${a||s?'':'<p class="muted iin">앱스토어 앱은 아니고 위젯은 없어요. 홈 화면에서 바로 열려요.</p>'}<div class="iip${a||s?'':' ii0'}">${iiX(k)}</div><div class="iim" tabindex="-1"><b>${t}</b><p>${m}</p></div>${rec}<div class="row iib">${s?`<button type="button" class="btn" data-a="iiTo" data-id="${s-1}">이전</button>`:''}${k=='copy'?'<button type="button" class="btn main" data-a="iiCp">주소 복사</button>':k=='paste'?'<button type="button" class="btn main" data-a="close">알겠어요</button>':`<button type="button" class="btn main" data-a="iiTo" data-id="${s+1}">다음</button>`}</div>${a?s||IIA!='k'?'<div class="iil"></div>':`<div class="iil"><a class="lk" href="kakaotalk://web/openExternal?url=${encodeURIComponent(iiUrl())}">바로 인터넷 창으로 열기</a></div>`:`<div class="iil">${dif}</div>`}`)
}
function iosInst(){
 if(isApp())return;
 ii={k:iiGuess(),s:0,lg:ii.lg};
 // 기록이 있는데 계정이 없으면 계정부터. 한 번 지나가면 다시 막지 않는다
 if(ii.k!='a'&&!S.acct&&!bxEmpty(S)&&!ii.lg){
  smk('iiLg',iosInst);
  return sheet('<h2>기록을 이어 갈까요?</h2><p class="iig">설치한 앱에서 로그인하면 지금 기록이 그대로 이어져요. 계정은 여기서 먼저 만들어 주세요.</p><button type="button" class="btn main wd" data-a="acNew">계정 만들기</button><button type="button" class="btn wd" data-a="acIn">로그인</button><div class="iil"><button type="button" class="lk" data-a="iiSk">설치 순서 먼저 보기</button></div>')
 }
 iiDraw()
}
const IIAct={
 iiSk(){ii.lg=1;iosInst()},
 iiTo(n){ii.s=+n;iiDraw();$('#sheet .iim')?.focus({preventScroll:true})},
 iiGo(k){ii.k=k;ii.s=0;iiDraw()},
 iiDif(){smk('iiDif',IIAct.iiDif);sheet(`<h2>어떤 화면에 가까워요?</h2><div class="iid">${[['n','dot','아래에 점 셋'],['o','low','아래에 공유 단추'],['c','top','위에 공유 단추'],['e','any','다른 자리에 있어요']].map(([k,p,t])=>`<button type="button" data-a="iiGo" data-id="${k}">${iiX(p,1)}<b>${t}</b></button>`).join('')}</div><div class="iil"><button type="button" class="lk" data-a="iiGo" data-id="a">안 보이면 사파리로 열기</button></div>`)},
 async iiCp(){
  const u=iiUrl();
  try{await navigator.clipboard.writeText(u)}catch(e){
   // 복사를 막아 둔 창: 주소를 보여 주고 직접 고르게 한다
   if(!$('#iiu'))$('#sheet .iib').insertAdjacentHTML('beforebegin',`<input id="iiu" readonly value="${esc(u)}" aria-label="뜨숲 주소">`);
   const i=$('#iiu');i.focus();i.select();i.setSelectionRange(0,999);
   let ok=0;try{ok=document.execCommand('copy')}catch(e){}
   if(!ok){$('#sheet .iib .main').dataset.a='iiTo';$('#sheet .iib .main').dataset.id=1;$('#sheet .iib .main').textContent='다음';return toast('주소를 꾹 눌러 복사해 주세요')}
  }
  toast('주소를 복사했어요');IIAct.iiTo(1)
 }
};
