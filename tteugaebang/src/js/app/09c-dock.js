/* ---------- 뜨기 첫 화면: 방 한 장 + 아래 판 하나 ----------
 새 파일: src/js/app/09c-dock.js (09b 뒤). panel() 이 dkHtml 로 판을 만들고, 단이 바뀔 때마다 dkTune 으로 맞춘다.
 판에 늘 있는 것: 상태와 시간, 페이스, 단수, 도안, 더 보기, 작품 이름, −1, 한 단, 시작/쉬기. 나머지는 더 보기 안 */
const DKI={
 pat:'<path d="M6 3h12v18H6zM9.500 8h5M9.500 12h5"/>',
 more:'<path d="M5.500 12h.1M12 12h.1M18.500 12h.1" stroke-width="3.600"/>',
 goal:'<path d="M6 21V4M6 5h11l-2.500 4 2.500 4H6"/>',
 tap:'<path d="M9 11V5.500a1.800 1.800 0 013.600 0V11l4.400 1.200q2 .6 1.700 2.600L18 20h-7l-4.500-5.500q-.6-1.600 1-1.900L9 13.500"/>',
 many:'<path d="M4 7h9M4 12h9M4 17h6M17.500 11v8M13.500 15h8"/>',
 cam:'<path d="M4 8h3.500l1.500-2.500h6L16.500 8H20v11H4z"/><circle cx="12" cy="13" r="3.300"/>',
 info:'<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5.500M12 7.600v.1" stroke-width="2.200"/>',
 two:'<circle cx="8.500" cy="9" r="3.200"/><circle cx="16.500" cy="10" r="2.600"/><path d="M2.500 19q0-6 6-6t6 6M16 14.500q5-.5 5.500 4.500"/>',
 one:'<circle cx="12" cy="9" r="3.500"/><path d="M5 20q0-7 7-7t7 7"/>',
 pen:'<path d="M4.500 19.500l1-4.500L16 4.500l3.500 3.500L9 18.500zM13.500 7l3.500 3.500"/>',
 snd:'<path d="M9 18V6l10-2v12"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',
 set:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.300"/><circle cx="9" cy="17" r="2.300"/>'
},
dkI=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${DKI[k]}</svg>`,
dkN='<i class="nwn" role="img" aria-label="새 공지" hidden>N</i>',
dkMo=`<button class="sdb mo" data-a="dkMo"><i>${dkI('more')}</i><span>더 보기</span>${dkN}</button>`,
// 판의 높이. 아래 dock.css 의 세 크기(--b --n --m)와 짝이다. 한 줄 더 보일 것이 있으면(조각, 막혔어요, 화면 끄고 세는 중, 첫 안내) 34 커진다
dkB=()=>innerHeight<=600?240:innerHeight<=700?262:310,
dkH=()=>dkB()+($('.now.hx')?34:0);
// 상태 줄과 카드와 맨 아래 단추 셋
function dkHtml(p,y,run,lst){
 const cm=U(p)=='cm',tm=s=>`<b class="tm${s>=36e3?' l':''}">${clock(s)}</b>`;
 return`<div class="dst${run?' on':''}"><span class="ts">${run?'<svg viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="4.4"/></svg>뜨는 중':'<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.6.5h2.5v9H1.6zM5.9.5h2.5v9H5.9z"/></svg>쉬는 중'}</span>${run?tm(running()):lst?tm(lst):''}</div>
 <div class="card hm"><div class="hc"><button class="sdb pt" data-a="pattern" data-id="${p.id}"><i>${dkI('pat')}</i><span>${p.pages?.length?'도안':'도안 넣기'}</span></button><button class="rd2" data-a="dec" aria-label="한 단 빼기">−1</button><button class="num" data-a="rows" aria-live="polite" aria-label="지금까지 뜬 만큼, 눌러서 몰아 적기"><b></b><small>${un1(p.rows,U(p))}</small></button>${dkMo}</div>
 <div class="ha"><div class="hb">${p.due&&p.status!='done'?`<button class="dpl${dueN(p)<=3?' hot':''}" data-a="openP" data-id="${p.id}">${DUS}${dueS(p)}</button>`:''}<button class="nm" data-a="pickP" aria-label="${esc(p.name)}, 작품 바꾸기"><span>${esc(p.name)}</span><svg viewBox="0 0 12 12"><path d="M3 4.5l3 3 3-3"/></svg></button><div class="mk"></div></div></div>
 <div class="hd"><span class="pg"><i></i></span><button class="ptc" data-a="ptS" data-id="${p.id}" hidden></button><button class="mdc" data-a="bcOpen" aria-pressed="true" hidden>화면 끄고 세는 중</button>${hpCo(p)?`<button data-a="hpRow">${p.hs?'넘겼어요!':'막혔어요?'}</button>`:''}</div></div>
 <div class="acts"><button class="yb" data-a="inc" aria-label="하나 더하기">${Y(p.yarn)?.img&&!p.shot?`<canvas class="ybig" data-y="${p.yarn}"></canvas>`:`<svg viewBox="-20 -20 40 40">${ball(y,17.4,mixOf(p).map(hex),{w:1.6})}</svg>`}<span>${cm?'1cm':'한 단'}</span><em class="fst" hidden>${cm?'1cm 떴으면':'한 단 떴으면'} 톡!</em></button>${run?`<button class="tb on" data-a="timer"><i>${'쉬기'}</i></button>`:`<button class="tb" data-a="timer"><i><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></i><span>뜨기 시작</span></button>`}</div>`
}
// 단이나 목표가 바뀔 때마다: 글자 크기, 목표 막대, 그때만 나오는 단추
function dkTune(el,p,y){
 const g=p.goal?Math.min(1,p.rows/p.goal):0,q=$('.pg',el),b=q.firstElementChild,pn=ptNow(p),pc=$('.ptc',el),md=mdOn(),f=$('.fst',el);
 $('.num',el).dataset.l=Math.min(6,String(p.rows).length);
 f.hidden=!!(S.opt.fst||p.rows||S.projects.some(q=>q.rows));
 q.hidden=!p.goal;
 q.style.setProperty('--w',Math.max(g?4:0,g*100)+'%');
 q.style.setProperty('--y',y);
 let c=b.querySelector('canvas');
 if(!c){c=document.createElement('canvas');c.className='bk';c.width=c.height=2;b.append(c)}
 const x=c.getContext('2d');
 x.fillStyle=y;
 x.fillRect(0,0,2,2);
 pc.hidden=!pn;
 if(pn)pc.innerHTML=ptTx(p,pn);
 $('.mdc',el).hidden=!md;
 // 코를 세는 0단에도 같은 키로 둔다: 1단이 될 때 판이 튀지 않게
 const x1=!!(pn||md||hpCo(p)||!stcOn(p)&&!f.hidden);
 if(el.classList.contains('hx')!=x1){el.classList.toggle('hx',x1);fit();draw();roomSoon()}
}
/* 더 보기: 누르면 바로 그 창이 열리고, 뒤로 가면 여기로 돌아온다 */
const dkA={
 dkMo(){
  const p=cur(),b=(a,i,t,id='',s='')=>`<button data-a="${a}"${id?` data-id="${id}"`:''}><i>${DKI[i]?dkI(i):i}</i><span>${t}</span>${s?`<small>${s}</small>`:''}${a=='set'?dkN:''}</button>`;
  smk('dkMo',A.dkMo);
  sheet(`<h2>더 보기</h2>${p?`<div class="slg three">${b('rows','many',U(p)=='cm'?'길이 적기':'몰아서 적기')+b('goalS','goal','목표 정하기','',p.goal?p.goal+U(p):'')+(stcOn(p)?b('stcBack','tap','단만 세기'):stcCan(p)?b('stcGo','tap','코부터 세기','',stcN(p)?stcN(p)+'코':''):b('bcOpen','tap','편하게 세기'))+b('shoot','cam','사진으로 세기')+b('yc',`<svg viewBox="-20 -20 40 40" class="yw">${ball(pcol(p),16,mixOf(p).map(hex),{s:1})}</svg>`,'실 색')+b('openP','info','자세히',p.id)}</div>`:''}<button class="slst" data-a="set">${dkI('set')}<span>계정과 설정</span>${dkN}</button>`);
  paint($('#sheet'));
  nwDot()
 }
};
