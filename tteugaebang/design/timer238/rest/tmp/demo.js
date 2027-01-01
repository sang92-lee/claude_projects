/* 시안용: 상태 목록. 앱에서는 코드가 같은 자리에 글자를 넣는다 */
const ST={
 base:{t:'목표·메모 있음',nm:'겨울 목도리',tm:'0:42:10',n:'23',u:'단',l:'32단 남았어요',mk:'7단 뒤에 2코 줄이기',al:'한 단'},
 h1:{t:'1:15:21',nm:'모자',tm:'1:15:21',n:'41',u:'단',l:'39단 남았어요',mk:'9단 뒤에 색 바꾸기',al:'한 단'},
 nogoal:{t:'목표·메모 없음',nm:'모자',tm:'1:15:21',n:'30',u:'단',al:'한 단'},
 long:{t:'이름·메모 아주 김',nm:'할머니께 드릴 알록달록 꽈배기 무늬 겨울 목도리와 장갑 한 벌',tm:'1:15:21',n:'128',u:'단',l:'72단 남았어요',mk:'12단 뒤에 꽈배기 무늬 바꾸고 색실 바꾼 다음 마커 걸기',al:'한 단'},
 now:{t:'지금이 메모한 단',nm:'겨울 목도리',tm:'0:58:41',n:'30',u:'단',l:'25단 남았어요',mk:'지금 2코 줄이기',go:1,al:'한 단'},
 h10:{t:'10시간 넘음 (rs-t 에 l)',nm:'엄마 드릴 겨울 담요',tm:'12:05:33',lg:1,n:'1284',u:'단',l:'716단 남았어요',mk:'16단 뒤에 테두리 시작',al:'한 단'},
 cm:{t:'cm 작품',nm:'아빠 목도리',tm:'0:55:20',n:'132.5',u:'cm',l:'17.5cm 남았어요',mk:'7.5cm 뒤에 색 바꾸기',al:'1cm'},
 done:{t:'다 뜸',nm:'겨울 목도리',tm:'1:40:02',n:'55',u:'단',l:'다 떴어요!',al:'한 단'},
 en:{t:'영어',nm:'Cable scarf for Grandma',tm:'1:15:21',n:'23',u:' rows',l:'32 rows to go',mk:'Decrease 2 stitches in 7 rows',al:'1 row',st:'Knitting',h:'Touch the screen to go back',lang:'en'},
 ja:{t:'일본어',nm:'おばあちゃんのマフラー',tm:'1:15:21',n:'23',u:'段',l:'あと32段です',mk:'7段後に 2目減らす',al:'1段',st:'編んでいます',h:'画面にふれると戻ります',lang:'ja'}
};
const Q=new URLSearchParams(location.search),one=Q.get('s');
if(one){
 document.body.className='one';
 const s=ST[one]||ST.base;
 if(s.lang){document.documentElement.lang=s.lang;if(s.lang=='ja')document.documentElement.style.setProperty('--f','"Hiragino Sans","Noto Sans JP","Yu Gothic UI",Meiryo,sans-serif')}
 document.body.insertAdjacentHTML('beforeend',`
<div class="rs-ov" role="dialog" aria-modal="true" aria-label="어두운 화면">
 <div class="rs-in">
  <svg class="rs-gl" viewBox="0 0 376 84" aria-hidden="true"><path d="M-6 20Q172 86 382 26"/><path d="M20.9 29.2v4M61 40.1v4M101.8 48v4M143.4 52.8v4M185.8 54.6v4M229 53.3v4M272.9 49v4M317.7 41.6v4M361.1 31.7v4"/><circle cx="20.9" cy="38.7" r="5.2"/><circle cx="61" cy="49.6" r="5.2"/><circle cx="101.8" cy="57.5" r="5.2"/><circle cx="185.8" cy="64.1" r="5.2"/><circle cx="229" cy="62.8" r="5.2"/><circle cx="272.9" cy="58.5" r="5.2"/><circle cx="317.7" cy="51.1" r="5.2"/><circle cx="361.1" cy="41.2" r="5.2"/><circle class="lit" cx="143.4" cy="62.3" r="5.6"/></svg>
  <p class="rs-st">${s.st||'뜨는 중'}</p>
  <p class="rs-t tm${s.lg?' l':''}">${s.tm}</p>
  <p class="rs-nm">${s.nm}</p>
  <p class="rs-r"><span class="rs-n">${s.n}</span><span class="rs-u">${s.u}</span></p>
  <p class="rs-l">${s.l||''}</p>
  <p class="rs-mk${s.go?' go':''}">${s.mk||''}</p>
  <button class="rs-add" type="button" aria-label="하나 더하기"><svg viewBox="0 0 44 44" aria-hidden="true"><path class="o" d="M41.5 25.9C41.1 28.4 40.4 30.9 39 33C37.6 35.1 35.3 37.1 33.1 38.5C30.8 39.9 28.3 40.8 25.8 41.3C23.2 41.9 20.4 42.2 18 41.6C15.6 41.1 13.1 39.6 11.1 38.1C9.1 36.7 7.2 35.2 5.7 33.1C4.2 31 2.8 28.2 2.1 25.7C1.5 23.2 1.3 20.4 1.8 18C2.4 15.5 3.7 12.9 5.3 10.9C6.8 8.9 9 7.3 11.2 6.1C13.3 4.8 15.7 3.7 18.2 3.2C20.6 2.7 23.5 2.6 25.9 3C28.3 3.4 30.7 4.4 32.9 5.7C35 7 37.1 8.8 38.6 10.9C40.1 13 41.2 15.7 41.7 18.2C42.1 20.7 42 23.5 41.5 25.9Z"/><path d="M3.4 17.6Q20 4 37 10.2M3.2 25.1Q22 11 41 19.9M6.1 32.6Q24 20 40.1 28M16.3 40.2Q16 25 24.7 16.5M25.1 40.8Q25.5 31 30.8 25.1"/><path d="M37.5 8.2C42 2.5 47.5 9.5 52.5 4.5S58 .5 60.5 3"/></svg><span class="rs-al">${s.al}</span></button>
  <p class="rs-h">${s.h||'화면을 만지면 돌아가요'}</p>
 </div>
</div>`);
 const ov=document.querySelector('.rs-ov');
 if(Q.get('rx')){ov.style.setProperty('--rx',Q.get('rx')+'px');ov.style.setProperty('--ry',Q.get('ry')+'px')}
 if(Q.get('hit'))document.querySelector('.rs-add').style.cssText='outline:1px dashed #8FD6A8;outline-offset:-1px';
 document.querySelector('.rs-add').addEventListener('click',e=>{e.stopPropagation();const b=document.querySelector('.rs-n');b.textContent=Math.round((+b.textContent+1)*10)/10});
 ov.addEventListener('click',()=>{ov.classList.add('bye');setTimeout(()=>ov.classList.remove('bye'),900)});
}else{
 document.body.className='all';
 const F=(s,w=360,h=740,x='')=>`<div class="ph" style="width:${w}px;height:${h}px"><iframe src="rest.html?s=${s}${x}" title="${ST[s].t}"></iframe></div>`,
 fig=(s,w,h,x='',t)=>`<figure><figcaption>${t||ST[s].t}</figcaption>${F(s,w,h,x)}</figure>`;
 document.body.innerHTML=`<h1>뜨숲 어두운 화면</h1>
<p class="lead">뜨는 중에 3분 동안 안 만지면 덮인다. 바뀌는 것은 글자뿐. 실뭉치를 누르면 한 단이 세지고, 그 밖을 만지면 홈으로 돌아간다.</p>
<h2>1. 상태별 (360×740)</h2>
<div class="row">${fig('base')}${fig('h1')}${fig('nogoal')}${fig('long')}</div>
<div class="row" style="margin-top:26px">${fig('now')}${fig('h10')}${fig('cm')}${fig('done')}</div>
<h2>2. 다른 말 · 낮은 화면 360×560</h2>
<div class="row">${fig('en')}${fig('ja')}${fig('long',360,560,'','360×560 · 이름과 메모 아주 김')}${fig('nogoal',360,560,'','360×560 · 목표 없음')}</div>
<h2>3. 좁은 폭 320 · 큰 폰 · 누르는 자리</h2>
<div class="row">${fig('long',320,568,'','320×568 · 아주 김')}${fig('h10',320,568,'','320×568 · 10시간 넘음')}${fig('en',320,568,'','320×568 · 영어')}${fig('base',412,915,'','412×915')}</div>
<div class="row" style="margin-top:26px">${fig('h1',360,740,'&hit=1&rx=6&ry=-6','점선이 누르는 자리 · 글자를 6px씩 옮긴 모습')}${fig('long',740,360,'','눕힌 폰 740×360')}</div>
<h2>4. 1m 떨어져 보는 크기 (25%)</h2>
<div class="mini">${['base','h1','long','h10','cm'].map(s=>`<div class="ph" style="width:90px;height:185px"><iframe src="rest.html?s=${s}" title=""></iframe></div>`).join('')}</div>`;
}
