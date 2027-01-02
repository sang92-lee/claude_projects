/* ---------- 화면 조각 ---------- */
const FVV='<svg class="fvv" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const FVBL='<svg class="fvbl" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17.500q2-2 2-6.500q0-5.500 5-5.500t5 5.500q0 4.500 2 6.500Z"/><path d="M10 20q2 1.600 4 0M12 5.500V3.500"/></svg>';
// 아직 안 뜬 작품은 모눈종이에 점선으로 그린 밑그림
const fvSk=k=>`<svg viewBox="-60 -60 120 120">${workArt(k,'#C8506E',1)}</svg>`;
const fvHost=u=>{try{return new URL(u).hostname.replace(/^(www|m)\./,'')}catch(e){return''}};

/* 뜨기 탭 카드의 한 줄. app.js panel()의 ttOn(p)일 때 글을 이것으로 바꾼다 */
const fvTtb=p=>`<button class="mark ttb fvtb" data-a="ttS"><svg class="fvh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20Q3 13.500 3.500 8.500Q4.500 4 8.500 4.500Q11 5 12 7.500Q13 5 15.500 4.500Q19.500 4 20.500 8.500Q21 13.500 12 20Z"/></svg><span>오랜만이에요</span>${FVV}</button>`;

/* ---------- 작품 탭: 찾기, 뜰 예정 ---------- */
const fvPlan=p=>{
 const y=Y(p.yarn)?.name,
 a=[y,p.needle].filter(Boolean).join(', '),
 h=[...new Set((p.links||[]).map(l=>fvHost(l.u)).filter(Boolean))].slice(0,2).join(', ');
 return`<button class="item fvpl" data-a="openP" data-id="${p.id}"><span class="thumb fvgp">${p.pic?wkCv(p,'',0):fvSk(kindOf(p))}</span><div><b>${esc(p.name)}</b>${a?`<span class="muted sub">${esc(a)}</span>`:''}${p.note?`<span class="muted fvnt">${esc(p.note)}</span>`:''}${h?`<span class="muted fvlk"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14l4-4M8.500 11.500L6 14a3.500 3.500 0 0 0 5 5l2.500-2.500M15.500 12.500L18 10a3.500 3.500 0 0 0-5-5l-2.500 2.500"/></svg><span>${esc(h)}</span></span>`:''}${p.due?`<i class="idu${dueN(p)>3?' far':''}">${dueTxt(p)}</i>`:''}</div>${FVV}</button>`
};
const fvAdd=big=>`<button class="fvad" data-a="planS"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></i><span><b>뜰 예정 적어 두기</b>${big?'<small>사 둔 실, 도안 주소</small>':''}</span></button>`;
const fvNone=()=>`<div class="fvno"><svg viewBox="-60 -50 120 100"><path d="M-14-32Q14-40 26-16Q34 10 10 22Q-16 30-30 8Q-38-20-14-32Z" fill="#FFF3E8" stroke="#D9A9A4" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/><path d="M-27-8Q-4-26 22-20M-31 6Q-2-12 27-6M-22 17Q2 0 24 8" fill="none" stroke="#E3BDB6" stroke-width="3" stroke-linecap="round"/><circle cx="18" cy="8" r="19" fill="#FFFFFF" fill-opacity=".72" stroke="#5A3650" stroke-width="5"/><path d="M32 22L46 37" fill="none" stroke="#5A3650" stroke-width="12" stroke-linecap="round"/><path d="M34 24L45 36" fill="none" stroke="#E9C98E" stroke-width="5" stroke-linecap="round"/><circle cx="12" cy="7" r="2.600" fill="#3A2430"/><circle cx="24" cy="7" r="2.600" fill="#3A2430"/><path d="M15 14Q18 11 21 14" fill="none" stroke="#3A2430" stroke-width="2.200" stroke-linecap="round"/></svg><p>그런 작품은 없어요.</p></div>`;
// 처음 보이는 수. 뜨는 중은 거의 다 보이게 넉넉히
const wkFst=k=>k=='ing'?6:k=='done'?3:2,
wkLim=k=>(wkNm(wkQ)?wkPf:wkPn)[k]||wkFst(k),
// 완성작은 그림과 사진이 나란해 이름 자리가 좁다. 긴 이름은 단수 위까지 넓게 쓴다(.lgn)
wkLong=p=>[...p.name].reduce((s,c)=>s+(c>'\u2e80'?1:.55),0)>10,
wkRow=k=>k=='plan'?fvPlan:k=='done'?p=>wkLong(p)?item(p).replace('class="item"','class="item lgn"'):item(p):item,
// 그 상태의 작품들. 완성은 최근에 완성한 것 먼저. 뜰 예정은 접힐 만큼 많을 때만 마감일이 가까운 것 먼저. 뜨는 중도 접힐 만큼 많을 때만 지금 뜨는 것, 최근에 뜬 것 먼저
wkOf=k=>{
 const q=wkNm(wkQ),l=S.projects.filter(p=>p.status==k&&wkHit(p,q)),
 by=f=>l.sort((a,b)=>f(b)-f(a)||0);
 if(k=='done')by(p=>p.done||p.lt||p.created||0);
 if(k=='ing'&&l.length>foN(l.length,wkFst(k)))by(p=>p.id==S.cur?1/0:Math.max(p.lt||0,p.created||0));
 if(k=='plan'&&l.length>foN(l.length,wkFst(k)))by(p=>p.due?-new Date(p.due+'T12:00'):-1/0);
 return l
};
function wkList(){
 const q=wkNm(wkQ),
 g=[['ing','뜨는 중'],['plan','뜰 예정'],['wait','쉬는 중'],['done','완성']].map(([k,t])=>{
  const l=wkOf(k),n=foN(l.length,wkLim(k)),pl=k=='plan';
  return l.length||pl&&!q?`<div class="sec">${k=='done'?`완성 ${l.length}개`:t}</div><div class="list">${l.slice(0,n).map(wkRow(k)).join('')}${l.length>n?foM('wkMo',`${l.length-n}개 더 보기`,k):''}${pl&&!q?fvAdd(!l.length):''}</div>`:''
 }).join('');
 return q&&!g?fvNone():g
}
Object.assign(A,{wkMo(k,e,el){
 const l=wkOf(k),g=el.parentNode,a=g.querySelectorAll('.item').length,n=foN(l.length,(wkNm(wkQ)?wkPf:wkPn)[k]=a+10);
 el.insertAdjacentHTML('beforebegin',l.slice(a,n).map(wkRow(k)).join(''));
 if(l.length>n)el.textContent=`${l.length-n}개 더 보기`;else el.remove();
 const w=[...g.querySelectorAll('.item')].slice(a);
 w[0]?.focus({preventScroll:true});
 w.forEach(c=>fillImgs(c))
}});

/* ---------- 뜰 예정 적는 창. 이름을 적으면 밑그림이 그 모양으로 바뀐다 ---------- */
function planS(){
 sheet(`<h2>뜰 예정</h2><div class="fvpp fvgp" id="fvpp" aria-hidden="true">${fvSk('etc')}</div><p class="fvps">사 두고 아직 안 뜬 실이나 도안이 있으면 적어 둬요.</p><form data-pf="1"><label class="f">무엇을 뜰 거예요?<input name="name" maxlength="40" required autocomplete="off" placeholder="아기 모자"></label><label class="f">적어 둘 것<textarea name="note" maxlength="1000" rows="3" placeholder="사 둔 실, 도안 주소"></textarea></label><button class="btn main wd">적어 두기</button></form>`)
}
document.addEventListener('input',e=>{
 const f=e.target.form;
 if(!f?.dataset?.pf||e.target.name!='name')return;
 const o=$('#fvpp'),k=kindOf({name:e.target.value});
 if(!o||o.dataset.k==k)return;
 o.dataset.k=k;
 o.innerHTML=fvSk(k);
 paint(o)
});

/* ---------- 오랜만이에요: 기다리던 작품이 눈을 뜨고 반가워한다 ---------- */
// 바늘이 얼굴을 가로지르면 얼굴을 바늘 위로(자리가 없으면 아래로) 비킨다
async function fvWake(p){
 const c=$('#fvwk');
 if(!c)return;
 try{
  const r=await workSet(p),f=prog(p);
  if(!c.isConnected)return;
  if(r.pic)return workDraw(c,p,r,f);
  const e=document.createElement('canvas');
  e.width=e.height=1;
  workDraw(c,p,{...r,z:e},f);
  const n=r.bot+1-(r.bot+1-r.top)*f,m=r.fy*WQ+24,q=n-m;
  c.getContext('2d').drawImage(r.o,0,f>0&&f<1&&q>-24&&q<38?(n-38>r.top+30?n-38:n+26)-m:0)
 }catch(e){}
}
const fvOp=(a,s,t,d)=>`<button type="button" class="gr gon fvop" data-a="${a}">${s}<span><b>${t}</b><small>${d}</small></span>${FVV}</button>`;
function ttSheet(){
 const p=cur();
 if(!p)return;
 smk('tt',ttSheet);
 const y=pcol(p),k=kindOf(p),n=Math.round(p.rows*10)/10;
 sheet(`<h2>오랜만이에요</h2><div class="fvhi"><svg class="bk" viewBox="0 0 350 210" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H350V210H0Z" fill="${mix(y,'#FFF6EA',.74)}"/><path d="M0 168H350V210H0Z" fill="${mix(y,'#F3DCC2',.62)}"/></svg><p class="fvbb">기다리고 있었어요!</p><svg class="fvme" viewBox="-60 -166 120 184">${critter(S.me.kind,S.me.color,{cloth:S.me.cloth,acc:S.me.acc,sz:S.me.sz,knit:false,pose:'U',seed:5})}</svg><canvas id="fvwk" data-nd="1" role="img" aria-label="${esc(p.name)}"></canvas></div><div class="fvtx"><b>${esc(p.name)}, ${n}${U(p)}까지 떴어요</b><p>${U(p)=='cm'?'1cm만':'한 단만'} 떠도 충분해요.</p></div><button class="btn main wd" data-a="ttGo">${U(p)=='cm'?'1cm만 뜨기':'한 단만 뜨기'}</button><div class="grp ttg">${fvOp('ttSm',workSvg('coaster',YCOL[3]),'작은 걸로 기분 바꾸기','금방 끝나는 걸 먼저 떠요')}${fvOp('ttWt',`<svg viewBox="-60 -60 120 120">${workArt(k,y,0,mixOf(p),fzOf(p))}${workFace(k,false)}</svg>`,'잠깐 쉬게 하기','쉬는 중으로 옮겨 둬요. 언제든 다시 꺼내요')}</div>`);
 fvWake(p)
}
function ttSmall(){
 sheet(`<h2>작은 걸로 기분 바꾸기</h2><p class="fvps">고르면 바로 새 작품으로 시작해요. 뜨던 건 그대로 있어요.</p><div class="fvsm">${TTM.map(([k,n,t,g],i)=>`<button data-a="ttPk" data-id="${i}">${workSvg(k,YCOL[(i*3+1)%YCOL.length])}<b>${n}</b><small>${t}, ${g}단쯤</small></button>`).join('')}</div>`)
}

/* ---------- 마감: 하루 몫, 언제 알려 주는지 한 줄 그림으로 ---------- */
const duRow=p=>{
 const d=dueN(p);
 if(!p.due||p.status=='done'||d<1)return'';
 const n=duDay(p),
 on=duPush()&&!p.duq,
 ask=(duAsk()||duPush()&&p.duq)&&d>1,
 t=new Date(p.due+'T12:00'),
 bell=on||ask,
 st=[d>3&&'3일 전',d>1&&'하루 전'].filter(Boolean),
 s=d<2?'':on?d>3?'3일 전과 하루 전 아침 10시에 알려 줘요':'하루 전 아침 10시에 알려 줘요':ask?'':'마감이 가까우면 뜨숲을 열 때 알려 줘요';
 return`<div class="grp dur fvdu${d<=3?' hot':''}"><div class="fvdh">${DUS}<span>${n?`<b>하루에 ${n}${U(p)}씩 뜨면 돼요</b>`:''}<small${n?'':' class="b"'}>${dueTxt(p)}</small></span></div>${bell&&st.length?`<ol class="fvln${on?' on':''}"><li><i class="t"></i><small>오늘</small></li>${st.map(q=>`<li><i>${FVBL}</i><small>${q}</small></li>`).join('')}<li><i class="g">${DUS}</i><small>${t.getMonth()+1}월 ${t.getDate()}일</small></li></ol>`:''}${s?`<p class="fvds${on?' on':''}">${on?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>':''}${s}</p>`:''}${ask?`<button class="btn" data-a="duA" data-id="${p.id}">${FVBL}마감 전에 알려 주기</button>`:''}${on&&d>1?`<button type="button" class="lkp" data-a="duO" data-id="${p.id}">알림 끄기</button>`:''}</div>`
};
