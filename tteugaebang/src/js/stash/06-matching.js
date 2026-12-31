/* ---------- 어울리는 색 ----------
   고른 색에서 색상 고리를 따라 옮겨 만든다. 가까운 색이 선반에 있으면 그 실로 바꿔 보여준다 */
function lch(L,C,h){
 for(;;C*=.93){
  const a=C*Math.cos(h*Math.PI/180),
  b=C*Math.sin(h*Math.PI/180),
  fy=(L+16)/116,
  g=t=>t>6/29?t**3:3*(6/29)**2*(t-4/29),
  X=.95047*g(fy+a/500),
  Y=g(fy),
  Z=1.08883*g(fy-b/200),
  q=[3.2406*X-1.5372*Y-.4986*Z,-.9689*X+1.8758*Y+.0415*Z,.0557*X-.204*Y+1.057*Z];
  if(C<2||q.every(v=>v>-.004&&v<1.004))return hx3(q.map(v=>{v=Math.min(1,Math.max(0,v));return 255*(v<=.0031308?12.92*v:1.055*v**(1/2.4)-.055)}))
 }
}
function pals(hx){
 const l=hexLab(hx),L=l[0],C=Math.hypot(l[1],l[2]),h=Math.atan2(l[2],l[1])*180/Math.PI,g=C<10,cr='#F4E8D3';
 const T=[
  ['잔잔하게',g?[lch(L>60?L-28:L+30,C,h),lch(L>60?38:90,4,80)]:[lch(Math.min(90,L+24),C*.5,h),lch(L>45?L-24:L+44,C*.8,h+6)]],
  ['포근하게',[cr,g?lch(62,42,48):lch(L>62?56:76,38,Math.cos((h-60)/57.3)>0?h+(h<60?32:-32):58)]],
  ['또렷하게',[lch(L>62?42:70,g?46:Math.min(48,C+6),g?258:h+180),cr]],
  ['산뜻하게',[lch(82,30,g?355:h+115),lch(84,28,g?140:h-115)]]
 ];
 return T.map(([n,c])=>{
  const ids=[],out=[hx.toUpperCase()];
  for(const v of c){
   const y=S.yarns.filter(here).map(y=>({y,d:labD(hexLab(hex(y.color)),hexLab(v))})).filter(o=>o.d<15&&labD(hexLab(hex(o.y.color)),l)>9&&!ids.includes(o.y.name)).sort((a,b)=>a.d-b.d)[0];
   if(y){ids.push(y.y.name);out.push(hex(y.y.color).toUpperCase())}else out.push(v)
  }
  return{n,c:out,own:ids}
 })
}
const knitSw=c=>{
 const o=[0,0,0,1,1,0,0,2,0];
 let v='';
 for(let y=0;y<9;y++)for(let x=0;x<15;x++)v+=`<path d="M${x*7-52} ${y*6-27}l3.5 5l3.5-5" stroke="${c[o[y]]}"/>`;
 return`<svg viewBox="-50 -25 100 50"><rect x="-50" y="-25" width="100" height="50" fill="${mix(c[0],'#3a1a28',.25)}"/><g fill="none" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">${v}</g></svg>`
};
const palHtml=(hx,act)=>`<div class="pal">${pals(hx).map(p=>`<button type="button" data-a="${act}" data-v="${p.c.join()}">${knitSw(p.c)}<b>${p.n}</b><small>${p.c.slice(1).map(colorName).join(', ')}</small>${p.own.length?`<em>내 실 ${p.own.length}가지</em>`:''}</button>`).join('')}</div>`;
const palBase=()=>{const y=Y(pv('yarn'));return y?hex(y.color):mixSel[0]};
function palShow(){const e=$('#rc');if(e){e.innerHTML=palHtml(palBase(),'palUse');paint(e)}}
function palSet(c,yid){
 const f=$('#sheet form');
 mixSel=c.map(v=>v.toUpperCase());
 f.color.value=mixSel[0].toLowerCase();
 $('#sheet').querySelectorAll('[data-n="yarn"] button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v==(yid||'')));
 f.dataset.ym=yid?1:'';
 mixShow()
}
let plB='';
function palUI(){
 const s=$('#sheet').open?$('#sheet').scrollTop:0,y=Y(plB)||S.yarns.find(here)||S.yarns[0];
 plB=y.id;
 sheet(`<h2>어울리는 색</h2><p class="pl">어떤 실로 뜰까요?</p>${pick('plb',plB,S.yarns.filter(here).map(y=>[y.id,`<svg class="yb0" viewBox="-15 -15 30 30">${ball(hex(y.color),13,[],{s:1})}</svg>${esc(y.name)}`]))}<p class="pl">마음에 드는 걸 누르면 이 색으로 새 작품을 시작해요</p>${palHtml(hex(y.color),'palGo')}<p class="muted">색 고리에서 어울리는 자리를 고른 거예요. 비슷한 실이 선반에 있으면 그 실 색으로 보여줘요.</p>`);
 $('#sheet').scrollTop=s;
 dcSee()
}
Object.assign(WA,{
 left(id){const p=P(id),v=leftOf(p),f=fOf(v);lf={id,f,w:linkY(p)?Math.max(0,Math.round(v-f)):0,t:0};leftUI()},
 lfW(_,e,el){lf.w=Math.max(0,lf.w+ +el.dataset.v);lf.t=1;leftUI()},
 lfNew(id){const p=P(id),m=setLeft(p,1,true);save();close();render();toast(m||'새 볼로 시작해요')},
 lfSave(){
  const p=P(lf.id),q=+pv('lfq'),ch=q&&q!=rateOf(p);
  let m='';
  if(lf.t)m=setLeft(p,lf.w+lf.f);
  if(ch){p.bq=q;m=''}save();
  close();
  render();
  toast(m||'맞췄어요')
 },
 pal(){palUI()},
 palUse(_,e,el){palSet(el.dataset.v.split(','),pv('yarn'))},
 palGo(_,e,el){const c=el.dataset.v.split(','),y=plB;editP();palSet(c,y)}
});
