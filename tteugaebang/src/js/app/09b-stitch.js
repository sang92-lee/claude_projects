/* ---------- 코 세기: 첫 단을 뜰 때만 ----------
 작품에 적히는 것: p.co 전체 코 수(0 이면 안 적음), p.cn 센 코, p.cz 1 이면 세는 중, -1 이면 세다가 끔
 1단이 되면 어디서 셌든 저절로 단 화면으로 돌아간다 (사용자: 1단부터는 코 세기 없어도 된다) */
let stcEd='';   // 카드 안에서 숫자를 적는 중: 't' 전체 코 수, 'n' 센 코
const stcMax=9999,
stcOn=p=>!!p&&p.cz>0&&!p.rows&&U(p)!='cm',
stcCan=p=>!!p&&!p.rows&&!stcOn(p)&&U(p)!='cm',
stcN=p=>p.rows?0:p.cn||0,
stcSet=(p,n,on=1)=>{p.cn=n;p.cz=on},
stcLeft=p=>p.co?Math.max(0,p.co-stcN(p)):1e9,
stcFull=p=>!!p.co&&stcN(p)>=p.co;
// 더하거나 뺀다. 전체 코 수를 넘지 않는다. 화면을 만졌으니 쉬는 화면과 뜨기 시간도 함께 알린다
function stcAdd(d){
 const p=cur();
 if(!stcOn(p))return;
 const a=stcN(p),b=Math.max(0,d>0?Math.min(stcMax,a+Math.min(d,stcLeft(p))):a+d);
 if(b==a){if(d>0&&stcFull(p))stcNudge();return}
 stcSet(p,b);
 p.lt=Date.now();
 rsSeen();
 if(S.timer)S.timer.last=Date.now();
 hap(d<0?'back':stcFull(p)?'mark':Math.floor(b/10)>Math.floor(a/10)?'ten':'row');
 tick(d>0);
 save();
 panel()
}
// 다 셌는데 실뭉치를 또 누르면 세지 않고 눌러야 할 단추를 한 번 짚어 준다
function stcNudge(){
 const b=$('.stc-ok');
 if(!b||calm.matches)return;
 b.classList.remove('hey');
 void b.offsetWidth;
 b.classList.add('hey')
}
const stcA={
 stcGo(){const p=cur();if(!stcCan(p))return;stcSet(p,stcN(p));stcEd='';save();panel()},
 // 단만 세기: 언제든 한 번에 끈다. 센 코는 남는다
 stcBack(){const p=cur();if(!p)return;stcSet(p,stcN(p),-1);stcEd='';save();panel()},
 stcPlus:n=>stcAdd(+n),
 // 1단 했어요, 그냥 1단 세기. 센 코는 남겨 둬서 −1 로 돌아오면 이어 셀 수 있다
 stcDone(){const p=cur();if(!stcOn(p))return;stcSet(p,stcN(p),-1);stcEd='';bump(p,1)},
 stcEdit(k){stcEd=k;panel();const i=$('.stc-f input');i?.focus();i?.select()},
 stcNo(){stcEd='';panel()}
};
document.addEventListener('submit',e=>{
 if(!e.target.matches('.stc-f'))return;
 e.preventDefault();
 const p=cur(),n=Math.min(stcMax,Math.max(0,Math.floor(+e.target.n.value||0)));
 if(!p)return;
 if(stcEd=='t')p.co=n;else stcSet(p,n);
 stcEd='';
 save();
 panel()
});
/* 바늘 그림: 막 뜬 코는 하나씩 보이고, 열 코가 되면 촘촘히 모이면서 표시 고리가 하나 걸린다. 50코마다 고리 색이 다르다.
 고리는 27개까지 보인다. 더 많으면 앞쪽 50코씩 접는다 */
const stcBar=(n,co,y)=>{
 const D=Math.floor(n/10),l=n%10,s=6.6,x0=17,K='#5A3346',f=v=>v.toFixed(1);
 let N=co?Math.ceil(co/10):Math.max(10,Math.ceil((D+1)/5)*5),off=0;
 if(N>27){off=Math.max(0,Math.ceil((D-26)/5)*5);N=27}
 const d=D-off,full=co&&n>=co&&!l,g=Math.min(24,full?246/Math.max(1,d):(246-s*10)/Math.max(1,N-1));
 const at=[],ring=[];
 for(let i=0;i<d;i++){const a=x0+i*g,w=(g-4.5)/3;for(let j=0;j<3;j++)at.push(a+w*(j+.5));ring.push([a+g-2.2,(i+off+1)%5==0])}
 for(let i=0;i<l;i++)at.push(x0+d*g+s*(i+.5)+1);
 const e=l?x0+d*g+l*s+2:x0+d*g-3,
 bk=at.map(x=>`M${f(x+1)} 6Q${f(x+2.6)} 12 ${f(x+1.8)} 20`).join(''),
 fr=at.map(x=>`M${f(x-1.8)} 20Q${f(x-2.4)} 9 ${f(x)} 6.300Q${f(x+.9)} 5.300 ${f(x+1.5)} 7`).join(''),
 P=(q,c,w)=>`<path d="${q}" stroke="${c}" stroke-width="${w}"/>`,
 rg=b=>ring.map(([x,v])=>{const q=`M${f(x)} 3.500Q${f(x+(b?3.2:-3.4))} 12 ${f(x)} 22`;return P(q,K,3.6)+P(q,v?'#F4708C':'#FFD25E',2)}).join('');
 return`<svg viewBox="0 0 280 32" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round">${n?P(bk,K,3.2)+P(bk,y,1.7):''}${rg(1)}<path d="M9 10H262L275 12.500L262 15H9Z" fill="#EBC795" stroke="${K}" stroke-width="1.700"/><circle cx="7" cy="12.500" r="5" fill="#E8758F" stroke="${K}" stroke-width="1.700"/>${n?`<path d="M${f(e-3)} 23Q${f(e+5)} 23 ${f(e+8)} 31" stroke="${K}" stroke-width="3.600"/><path d="M${f(e-3)} 23Q${f(e+5)} 23 ${f(e+8)} 32" stroke="${y}" stroke-width="2"/><rect x="${x0-1}" y="19.500" width="${f(Math.max(5,e-x0+1))}" height="7" rx="3" fill="${y}" stroke="${K}" stroke-width="1.500"/>${P(fr,K,3.4)}${P(fr,y,1.9)}`:''}${rg(0)}</g></svg>`
};
const stcPen='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.500 19.500l1-4.500L16 4.500l3.500 3.500L9 18.500z"/></svg>';
// panel() 맨 끝에서 부른다
function stcPanel(el,p){
 const c=$('.card.hm',el),hc=c&&$('.hc',c),on=stcOn(p),can=stcCan(p),yb=$('.acts .yb span',el);
 if(!c)return;
 const was=c.classList.contains('stcin');
 c.classList.toggle('stcin',on);
 c.classList.toggle('stc0',can);
 c.parentNode.classList.toggle('stcw',on);
 let go=$('.stc-go',hc);
 if(!can)go?.remove();
 else{
  if(!go){hc.insertAdjacentHTML('afterbegin','<button class="stc-p stc-go" data-a="stcGo"></button>');go=$('.stc-go',hc)}
  go.innerHTML=stcN(p)?`${stcN(p)}코부터<br>이어 세기`:'코부터<br>세기'
 }
 const dec=$('[data-a=dec]',hc);
 if(!on){
  if(was){c.querySelectorAll('.stc-n,.stc-f,.stc-d,.stc-s,.stc-o').forEach(e=>e.remove());c.classList.remove('stced');dec.textContent='−1';dec.setAttribute('aria-label','한 단 빼기');yb.textContent='한 단'}
  return
 }
 const n=stcN(p),left=stcLeft(p),full=stcFull(p);
 if(!$('.stc-n',c)){
  // 세는 동안에는 단 숫자를 숨기고 그 자리에 코를 크게 보인다
  $('.num',hc).insertAdjacentHTML('afterend','<button class="stc-n" data-a="stcEdit" data-id="n" aria-live="polite" aria-label="지금까지 센 코, 눌러서 적기"><b></b><small></small></button>');
  hc.insertAdjacentHTML('beforeend','<button class="rd2 stc-o" data-a="stcBack">단만<br>세기</button>');
  hc.insertAdjacentHTML('afterend','<div class="stc-d"><button data-a="stcPlus" data-id="5">+5코</button><button data-a="stcPlus" data-id="10"></button><button class="stc-x" data-a="stcDone"></button><button class="stc-ok" data-a="stcDone">1단 했어요</button></div><div class="stc-s"></div>')
 }
 // 숫자 적는 칸: 창을 띄우지 않고 숫자 자리에서 바로 적는다
 const f=$('.stc-f',c);
 if(f?.dataset.k!=(stcEd||undefined)){
  f?.remove();
  if(stcEd)hc.insertAdjacentHTML('beforebegin',`<form class="stc-f" data-k="${stcEd}"><button type="button" class="rd2" data-a="stcNo" aria-label="그만두기"><svg viewBox="0 0 24 24"><path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/></svg></button><label><span>${stcEd=='t'?'전체 코':'센 코'}</span><input name="n" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" enterkeyhint="done" value="${(stcEd=='t'?p.co:n)||''}"></label><button class="stc-sv">적기</button></form>`)
 }
 c.classList.toggle('stced',!!stcEd);
 const q=$('.stc-n',c),t=$('[data-id="10"]',c),x=$('.stc-x',c);
 q.dataset.l=Math.max(String(n).length,String(p.co||'').length);
 q.firstChild.textContent=n;
 q.lastChild.textContent=p.co?`/${p.co}코`:'코';
 dec.textContent='−1코';
 dec.setAttribute('aria-label','한 코 빼기');
 dec.disabled=!n;
 x.textContent=n&&!p.co?'1단 했어요':'그냥 1단 세기';
 $('.stc-d',c).classList.toggle('full',full);
 $('[data-id="5"]',c).disabled=left<5;
 t.textContent=left<10?`남은 ${left}코`:'+10코';
 yb.textContent=full?'다 셌어요':'한 코';
 $('.mk',c).innerHTML=`<button class="mark stc-t" data-a="stcEdit" data-id="t"><span>${!p.co?'전체 코 수 적기':n>p.co?`${p.co}코보다 ${n-p.co}코 많아요`:full?`${p.co}코 다 셌어요`:n?`${left}코 남았어요`:`전체 ${p.co}코`}</span>${stcPen}</button>`;
 $('.stc-s',c).innerHTML=n?stcBar(n,p.co,pcol(p)):'<p>10코마다 표시 고리가 하나 걸려요</p>'
}
