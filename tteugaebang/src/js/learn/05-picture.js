/* ---------- 수업 그림: 그림 파일 위에 이름표와 화살표를 얹는다 ---------- */
// 뜨개 도구의 코바늘 탭: 이름, 한 줄 소개
const CRS=[
 ['첫 고리','코바늘은 늘 이 고리 하나로 시작해요'],
 ['사슬뜨기','모든 작품의 첫 줄이에요'],
 ['빼뜨기','끝과 끝을 이을 때 써요'],
 ['짧은뜨기','인형을 뜰 때 가장 많이 써요'],
 ['긴뜨기','짧은뜨기보다 조금 높아요'],
 ['한길긴뜨기','가방이나 숄처럼 쑥쑥 뜰 때 써요']
];
// 화살표 하나: 흰 테두리 위에 주황
const FAR=d=>`<path d="${d}" stroke="#fff" stroke-width="15"/><path d="${d}" stroke="#E4572E" stroke-width="7" marker-end="url(#fa)"/>`;
const flW=(b,ar,s,y0=0,xb=0)=>`<svg class="flt" viewBox="0 ${y0} 340 ${290-y0+xb}" role="img" aria-label="${s}" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs><marker id="fa" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.400" markerHeight="3.400" orient="auto"><path d="M1 0L10 5L1 10Z" fill="#E4572E"/></marker></defs><g${S.opt.lf?' transform="translate(340 0) scale(-1 1)"':''}>${b}${(ar||[]).map(FAR).join('')}</g></svg>`;
let fmC=0;
const fmW=(t,z=14)=>{
 try{
  fmC=fmC||document.createElement('canvas').getContext('2d');
  fmC.font='700 '+z+'px '+(getComputedStyle(document.documentElement).getPropertyValue('--f')||'sans-serif');
  return fmC.measureText(t).width
 }catch(e){return String(t).length*z*.8}
},
fmX=(x,t)=>{const w=fmW(t)/2+5;return w>=170?170:Math.max(w,Math.min(340-w,x))};
const flT=(x,y,t)=>`<text transform="translate(${+fmX(x,t).toFixed(1)} ${y})${S.opt.lf?' scale(-1 1)':''}" text-anchor="middle" class="flx">${(t=LR(String(t??'')),LANG=='en'?t.replace(/^./,c=>c.toUpperCase()):t)}</text>`;
// 한 장면: 그림 파일(h-이름.webp) 위에 점선, 번호, 이름표, 화살표를 얹는다. 움직임이 있으면 아래에 단추 자리를 더 둔다
function flH(id,say){
 const q=PIC[id],f=q.p||id;
 return flW(
  `<image href="h-${f}.webp?v=${HV[f]}" width="340" height="290"/>`+
  (q.d?`<path d="${q.d}" stroke="#A8762A" stroke-width="3" stroke-dasharray="1 7"/>`:'')+
  (q.b||[]).map(d=>`<path d="${d}" stroke="#fff" stroke-width="15"/><path d="${d}" stroke="#E4572E" stroke-width="7"/>`).join('')+
  (q.o||[]).map(([x,y,a,b])=>`<path d="M${x} ${y}L${a} ${b}" stroke="#fff" stroke-width="7"/><path d="M${x} ${y}L${a} ${b}" stroke="#E4572E" stroke-width="3"/><circle cx="${a}" cy="${b}" r="8" fill="#fff"/><circle cx="${a}" cy="${b}" r="5.5" fill="#E4572E"/>`).join('')+
  (q.n||[]).map(n=>NB(...n)).join('')+
  (q.t||[]).map(t=>flT(...t)).join('')+
  mvB(id),
  q.a,say,0,MVF[id]?52:0
 ).replace('<svg',`<svg data-q="${id}"`)
}
