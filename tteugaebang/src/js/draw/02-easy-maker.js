/* ---------- 쉽게 만들기: 몸, 얼굴, 장식을 골라 붙인다 ---------- */
// 얼굴은 두 눈 사이 가운데가 0,0이고 눈은 좌우 15만큼 떨어져 있다. [종류, 색, 굵기, 점들]
const EZF=(()=>{
 const d=(c,w,...p)=>p.map(q=>['p',c,w,[q]]),
 l=(c,w,t)=>['p',c,w,t.split(' ').map(q=>q.split(',').map(Number))],
 ck=[['f',2,3,[[-31,9],[-24,6],[-17,9],[-18,14],[-24,16],[-30,14]]],['f',2,3,[[17,9],[24,6],[31,9],[30,14],[24,16],[18,14]]]],
 E=[[-15,0],[15,0]];
 return[
  ['방긋',[...d(0,4,...E),l(0,3,'-6,10 0,15 6,10')]],
  ['냥냥',[...d(0,4,...E),l(0,3,'-9,10 -5,14 0,10 5,14 9,10')]],
  ['헤헤',[l(0,3,'-20,3 -15,-3 -10,3'),l(0,3,'10,3 15,-3 20,3'),l(0,3,'-6,10 0,15 6,10'),...ck]],
  ['졸려',[l(0,3,'-20,0 -15,3 -10,0'),l(0,3,'10,0 15,3 20,0'),l(0,3,'-3,12 3,12')]],
  ['초롱',[...d(0,8,...E),...d(1,2,[-13,-4],[17,-4]),l(0,3,'-4,13 0,16 4,13'),...ck]],
  ['윙크',[...d(0,4,[-15,0]),l(0,3,'10,2 15,-3 20,2'),l(0,3,'-6,10 0,16 7,9')]],
  ['와아',[...d(0,4,...E),['f',7,3,[[-6,9],[0,8],[6,9],[5,16],[0,19],[-5,16]]],l(0,2,'-6,9 6,9')]],
  ['뚱',[...d(0,4,...E),l(0,3,'-7,14 0,11 7,14')]],
  ['멍',[l(0,3,'-20,-1 -10,-1'),l(0,3,'10,-1 20,-1'),l(0,3,'-6,12 6,12')]]
 ]
})();
// 장식은 머리 꼭대기 가운데가 0,0
const EZA=(()=>{
 const l=(c,w,t)=>['p',c,w,t.split(' ').map(q=>q.split(',').map(Number))],f=(c,t)=>['f',c,3,t.split(' ').map(q=>q.split(',').map(Number))];
 return[
  ['없음',[]],
  ['새싹',[l(4,4,'0,2 1,-10'),f(4,'1,-9 -6,-19 -17,-18 -11,-9'),f(4,'1,-10 7,-22 18,-22 12,-11')]],
  ['머리카락',[l(0,3,'-4,1 -8,-8 -13,-11'),l(0,3,'0,1 0,-13'),l(0,3,'4,1 8,-8 13,-11')]],
  ['리본',[f(7,'0,-5 -9,-14 -19,-11 -19,1 -9,3'),f(7,'0,-5 9,-14 19,-11 19,1 9,3'),['p',7,7,[[0,-5]]]]],
  ['꽃',[...[0,1,2,3,4].map(i=>['p',2,6,[[Math.sin(i*1.257)*7,-9-Math.cos(i*1.257)*7]]]),['p',3,5,[[0,-9]]]]],
  ['고깔',[f(5,'-15,4 0,-28 15,4 0,7'),['p',3,6,[[0,-28]]],['p',1,3,[[-4,-6]]],['p',1,3,[[4,-13]]]]],
  ['뿔',[f(3,'-22,6 -22,-10 -12,3'),f(3,'12,3 22,-10 22,6')]],
  ['왕관',[f(3,'-15,4 -17,-15 -8,-6 0,-18 8,-6 17,-15 15,4'),['p',7,3,[[0,-3]]]]]
 ]
})();
const ezAt=(L,y)=>{
 const p=L[0].p,X=[];
 for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];if((a[1]-y)*(b[1]-y)<=0&&a[1]!=b[1])X.push(a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]))}
 return X.length?[Math.min(...X),Math.max(...X)]:null
},
ezTop=(L,x)=>{
 const p=L[0].p;
 let y=1e9;
 for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];if((a[0]-x)*(b[0]-x)<=0&&a[0]!=b[0])y=Math.min(y,a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))}
 return y<1e9?y:boxOf(p).b
};
const ezPut=(list,x,y,k)=>list.map(([t,c,w,p])=>({
 t,
 c,
 w:p.length==1&&k<1&&w>4?Math.max(3,Math.round(w*k)):w,
 p:p.map(([a,b])=>[Math.max(-66,Math.min(66,x+a*k)),Math.max(-156,Math.min(9,y+b*k))])
}));
// 얼굴 자리: 눈이 있으면 그 자리, 없으면 몸에서 손보다 위쪽
function ezFace(L,i){
 const B=boxOf(L[0].p),T=B.b-B.h,ey=dEyes(L).filter(s=>s.p[0][1]>T);
 let y=ey.length==2?(ey[0].p[0][1]+ey[1].p[0][1])/2:Math.min(T+B.h*.42,Math.max(T+14,-66)),
 s=ezAt(L,y)||[B.x-30,B.x+30],
 x=(s[0]+s[1])/2,
 k=Math.max(.6,Math.min(1.15,(s[1]-s[0])/72));
 const old=q=>{
  const b=boxOf(q.p);
  return ey.includes(q)||b.w<46&&b.h<22&&Math.abs(b.x-x)<44&&(q.t=='p'&&q.p.length>1||q.t=='p'&&q.c==1||q.t=='f'&&(q.c==2||q.c==7))&&b.y>y-14*k&&b.y<y+26*k
 };
 return[...L.filter((q,j)=>!j||!old(q)),...ezPut(EZF[i][1],x,y,k)]
}
function ezHat(L,i){
 const B=boxOf(L[0].p),t=ezTop(L,B.x),y=Math.max(t,-134);
 return[...L.filter((q,j)=>{if(!j)return 1;const b=boxOf(q.p);return!(b.y<t+3&&Math.abs(b.x-B.x)<26&&b.w<44)}),...ezPut(EZA[i][1],B.x,y,1)]
}
const ezBody=(L,i)=>{const b=dDec0(DOO0[i][0])[0];return[{...b,c:L[0]?.c??b.c,w:L[0]?.w??b.w}]};
function ezUI(){
 const e=$('#dez');
 if(!e)return;
 const has=dr.S.length,
 t=has?dr.z||'face':'body',
 N=t=='body'?DOO0.map((d,i)=>[i,`몸 ${i+1}`]):(t=='face'?EZF:EZA).map((d,i)=>[i,d[0]]),
 mk=i=>t=='body'?(L=>{const n=ezBody(L,i);return L.length>1?ezFace(n,0):n})(dr.S):t=='face'?ezFace(dr.S,i):ezHat(dr.S,i);
 e.innerHTML=`<div class="ezt" role="tablist">${[['body','몸'],['face','얼굴'],['hat','장식']].map(([k,n])=>`<button type="button" role="tab" data-a="ezT" data-id="${k}" aria-selected="${k==t}" ${!has&&k!='body'?'disabled':''}>${n}</button>`).join('')}</div><div class="recs">${N.map(([i,n])=>`<button type="button" data-a="ezP" data-id="${i}" aria-label="${n}">${dFace(dEnc(mk(i)))}</button>`).join('')}</div>`;
 paint(e);
 const r=$('.recs',e);
 r.scrollLeft=dr.zs?.[t]||0;
 r.onscroll=()=>{(dr.zs||={})[t]=r.scrollLeft}
}
Object.assign(WA,{
 ezT(k){dr.z=k;ezUI()},
 ezP(i){
  const t=dr.S.length?dr.z||'face':'body';
  i=+i;
  const L=dr.S;
  dKeep();
  if(t=='body'){const n=ezBody(L,i);dr.S=L.length>1?ezFace(n,0):n;if(!L.length)dr.z='face'}else{
   const n=(t=='face'?EZF:EZA)[i][1].length;
   dr.S=t=='face'?ezFace(L,i):ezHat(L,i);
   if(n){const g=Date.now();dr.sel=dr.S.slice(-n).map((s,j)=>(s.g=g,dr.S.length-n+j));dr.t='m'}else dr.sel=null
  }
  if(dEnc(dr.S).length>8800)dr.S=JSON.parse(dr.h.pop());
  hap(8);
  dUI()
 }
});
