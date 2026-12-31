/* ---------- 줄어드는 실 ----------
   선반의 실을 고른 작품은 그 실의 볼 수(y.qty)가, 아니면 작품 안의 한 볼(p.bl)이 줄어든다.
   한 볼로 몇 단 뜨는지(p.bq)는 어림으로 시작하고, 남은 양을 고쳐줄 때마다 실제로 뜬 단수로 다시 맞춘다 */
const rateOf=p=>p.bq||(U(p)=='cm'?45:60),linkY=p=>{const y=Y(p?.yarn);return y&&y.qty!==''&&y.qty!=null?y:null},r4=v=>Math.round(v*1e4)/1e4;
const leftOf=p=>{const y=linkY(p);return y?+y.qty:p.bl??r4(1-p.rows%rateOf(p)/rateOf(p))};
const fOf=v=>{if(v<=.004)return 0;const f=v-Math.floor(v);return f<.004?1:f},ballS=f=>.36+.64*Math.pow(Math.max(0,f),.7);
// 실을 고르지도, 남은 양을 적지도 않은 작품은 어림값(한 볼에 60단)뿐이라 딱지로 내보이지 않는다
const leftKnown=p=>!!p&&(!!linkY(p)||p.bl!=null&&!p.bla||!!p.bq);
function qn(v){
 if(v<=.004)return'없음';
 const n=Math.floor(v+.004),f=Math.max(0,v-n);
 if(!n)return f<.12?'거의 끝':f<.4?'조금':f<.75?'반 볼':'1볼';
 return f<.12?(n==1?'1볼':n+'볼'):f<.4?n+'볼 남짓':f<.75?n+'볼 반':n+1+'볼'
}
function useYarn(p,d){
 if(S.opt.use===false)return;
 const u=d/rateOf(p),y=linkY(p);
 let ms='';
 if(y){
  S.projects.forEach(q=>{if(q!=p&&q.yarn==y.id)delete q.cal});
  const a=+y.qty,t=a-(y.ov||0)-u,b=r4(Math.max(0,t));
  y.ov=r4(Math.max(0,-t));
  y.qty=String(b);
  if(d>0&&a>0&&b<=.004)ms='이 실은 다 썼을 거예요. 남았으면 실뭉치를 눌러 고쳐주세요';
  else if(d>0&&Math.ceil(b-.004)<Math.ceil(a-.004))ms=`한 볼 다 썼을 거예요. ${qn(b)} 남았어요`
 }
 else{
  if(p.bl==null)p.bla=1;/* 내가 적은 적 없는 어림값 */
  let b=(p.bl??r4(1-(p.rows-d)%rateOf(p)/rateOf(p)))-u;
  let k=0;
  while(b<=.004){b+=1;k++}while(b>1.004){b-=1;k--}p.bl=r4(b);
  p.wr=(p.wr||0)+k;
  if(k>0)ms=k>1?`실을 ${k}볼쯤 썼을 거예요`:'한 볼쯤 썼을 거예요. 새 볼을 꺼냈어요'
 }
 if(ms)setTimeout(()=>toast(ms),d>1?2700:900)
}
const noCal=id=>S.projects.forEach(p=>{if(p.yarn==id)delete p.cal});
// 실제 남은 양을 알려주면 그동안 뜬 단수로 '한 볼에 몇 단'을 배운다
function setLeft(p,v,nw){
 const y=linkY(p),c=p.cal,used=c?c.v-(nw&&!y?0:v)+(y?0:(p.wr||0)-c.wr):0,n=c?p.rows-c.rows:0;
 let m='';
 if(used>.12&&n>=4){p.bq=Math.max(1,Math.round(n/used));m=`이제 한 볼에 ${p.bq}${U(p)}쯤으로 셀게요`}
 if(y){y.qty=String(r4(v));y.ov=0;S.projects.forEach(q=>{if(q!=p&&q.yarn==y.id)delete q.cal})}else{p.bl=r4(v);delete p.bla}
 p.cal={rows:p.rows,v,wr:p.wr||0};
 return m
}
let lf=null;
function leftUI(){
 const p=P(lf.id),
 y=linkY(p),
 u=U(p),
 rq=+($('#sheet [data-n=lfq]')&&pv('lfq'))||rateOf(p),
 n=[...new Set([...(u=='cm'?[20,30,45,60,90]:[20,40,60,80,120]),rateOf(p)])].sort((a,b)=>a-b),
 s=$('#sheet').open?$('#sheet').scrollTop:0;
 sheet(`<h2>실 남은 양</h2><div class="lfb"><div class="lfc"><canvas id="lfg" width="240" height="240" style="transform:scale(${ballS(lf.f)})"></canvas></div><b id="lfn">${qn(lf.w+lf.f)}</b></div><p class="muted">뜬 만큼 어림해서 줄여요. 손에 든 실뭉치와 다르면 맞춰주세요. 맞출수록 이 작품에 맞게 배워요.</p>
 <div class="szs"><label><span>지금 볼</span><input type="range" min="0" max="100" value="${Math.round(lf.f*100)}" data-lf="1"></label></div>${y?`<p class="pl">안 뜯은 새 볼</p>${`<div class="lfw"><button class="btn" data-a="lfW" data-v="-1" aria-label="한 볼 빼기">−</button><b>${lf.w}볼</b><button class="btn" data-a="lfW" data-v="1" aria-label="한 볼 더하기">+</button></div>`}`:`<button class="btn" style="width:100%;margin-bottom:16px" data-a="lfNew" data-id="${p.id}">새 볼 꺼냈어요</button>`}
 <p class="pl">한 볼로 몇 ${u} 떠요?</p>${pick('lfq',rq,n.map(v=>[v,v+u]))}<p class="pl">뜬 만큼 줄이기</p>${pick('opt.use',S.opt.use!==false,[[true,'켜기'],[false,'끄기']])}<button class="btn main" style="width:100%" data-a="lfSave">저장</button>`);
 $('#sheet').scrollTop=s;
 yarnArt(y0(p)).then(i=>{const c=$('#lfg');if(c)c.getContext('2d').drawImage(i,0,0,240,240)})
}
const y0=p=>Y(p.yarn)&&!p.shot?Y(p.yarn):{color:pcol(p),mix:mixOf(p),fz:fzOf(p)};
document.addEventListener('input',e=>{
 if(!e.target.dataset?.lf)return;
 lf.f=+e.target.value/100;
 lf.t=1;
 $('#lfg').style.transform=`scale(${ballS(lf.f)})`;
 $('#lfn').textContent=qn(lf.w+lf.f)
});
