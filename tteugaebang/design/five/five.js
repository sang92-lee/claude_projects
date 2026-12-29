/* ---------- 완성 기록 카드: 다 뜬 편물에 실 띠지를 둘렀다. 사진은 내 방처럼 금빛 액자, 사진이 없으면 레이스 액자 ---------- */
const FVI='#4B2E42',FVO='#5A3650',FVP='#FFFBF3';
// 캔버스에 SVG 길 그대로 그리기
const fvP=(x,d,f,s,w=3,o=1)=>{const q=new Path2D(d);x.globalAlpha=o;if(f){x.fillStyle=f;x.fill(q)}if(s){x.strokeStyle=s;x.lineWidth=w;x.stroke(q)}x.globalAlpha=1};
const fvC=(x,X,Y,r,f,s,w=3,o=1)=>{x.globalAlpha=o;x.beginPath();x.arc(X,Y,r,0,7);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=w;x.stroke()}x.globalAlpha=1};
// 겉뜨기 한 코씩. 섞은 실이면 코마다 색이 섞인다
const fvLum=c=>{const[a,b,d]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return(a*.3+b*.59+d*.11)/255},fvOn=c=>fvLum(c)<.36?mix(c,'#FFFFFF',.55):mix(c,FVI,.42);
function fvKnit(x,W,H,c,m=[]){const T=[c,...m].map(q=>fvLum(q)<.36?mix(q,'#FFFFFF',.13):q).map(q=>{const t=document.createElement('canvas');t.width=60;t.height=68;const y=t.getContext('2d');y.translate(30,24);y.lineCap='round';for(const s of[1,-1]){y.save();y.scale(s,1);fvP(y,'M-25-19Q-8-17 -1.500 4Q1 16 -1 33Q-17 24 -23 8Q-28-7 -25-19Z',mix(q,'#2B1A20',.2));fvP(y,'M-23.500-17Q-8-15 -2.500 4Q0 14-1.500 28Q-16 20-21.500 6Q-26-7-23.500-17Z',q);fvP(y,'M-18-9Q-9-3-6 9',0,mix(q,'#FFFFFF',.34),4,.8);y.restore()}return t}),R=rnd(9);
 x.fillStyle=mix(c,'#1B0F16',.34);x.fillRect(0,0,W,H);for(let j=-1;j*44<H+44;j++)for(let i=0;i*54<W+54;i++){let k=0;m.forEach((_,q)=>{if(R()<.42/(q*.5+1))k=q+1});x.drawImage(T[k],i*54-30,j*44-24)}}
// 띠지 가장자리의 배색 도안: 하트와 점
function fvChart(x,y,W,c,u=7){const M=['.##.##....','#######...','#######.#.','.#####....','..###.....','...#......'];x.fillStyle=c;const n=Math.ceil(W/(10*u)),o=(W-n*10*u)/2;for(let i=0;i<n;i++)M.forEach((r,j)=>[...r].forEach((q,k)=>{if(q=='#')x.fillRect(o+(i*10+k)*u,y+j*u,u-1,u-1)}))}
// 띠지에 찍힌 표시들. 실 라벨에 흔히 있는 것을 뜨숲 선으로 새로 그렸다 (가운데 0,0, 크기 76쯤)
const FVG={
 yarn:(x,c,p)=>{fvC(x,0,0,34,c,FVO,5);const d=mix(c,'#22161A',.34);fvP(x,'M-30-6Q-4-34 25-21M-31 7Q0-20 32-5M-24 22Q2-2 31 10',0,d,4.5);fvP(x,'M-9 31Q-6 6 20-1M8 31Q10 18 28 9',0,mix(c,'#FFFFFF',.4),4)},
 needle:(x,c,p)=>{if(/코바늘|crochet|かぎ針/i.test(p.needle||'')){for(const[s,w]of[[FVO,15],['#8FB3CC',6]])fvP(x,'M-28 30L22-22Q31-33 22-36Q13-37 13-28',0,s,w);fvP(x,'M-17 18L-5 6',0,FVO,19);fvP(x,'M-17 18L-5 6',0,'#EE9AAB',10);return}for(const s of[-1,1]){fvP(x,`M${-26*s} 32L${25*s}-27`,0,FVO,14);fvP(x,`M${-26*s} 32L${25*s}-27`,0,'#E9C98E',6);fvC(x,26*s,-28,9,'#D0708A',FVO,4.500)}},
 gauge:(x,c,p)=>{fvP(x,'M-31-31H31V31H-31Z',mix(c,'#FFFFFF',.72),FVO,5);let d='';for(const Y of[-15,1,17])for(const X of[-17,0,17])d+=`M${X-6} ${Y-5}L${X} ${Y+4}L${X+6} ${Y-5}`;fvP(x,d,0,fvOn(mix(c,'#FFFFFF',.72)),4.500)},
 size:(x,c,p)=>{fvP(x,'M-36-16H36V16H-36Z','#FBE0A0',FVO,5);fvP(x,'M-24-14V0M-12-14V-6M0-14V0M12-14V-6M24-14V0',0,FVO,4)},
 rows:(x,c,p)=>{fvP(x,'M-27-6H27V31H-27Z',c,FVO,5);let d='';for(const Y of[8,21])for(const X of[-15,0,15])d+=`M${X-5} ${Y-5}L${X} ${Y+2}L${X+5} ${Y-5}`;fvP(x,d,0,fvOn(c),4);fvP(x,'M-36-14H36',0,FVO,13);fvP(x,'M-36-14H36',0,'#E9C98E',5.500);fvP(x,'M-17-8V-20M0-8V-20M17-8V-20',0,FVO,9);fvP(x,'M-17-8V-20M0-8V-20M17-8V-20',0,c,4)},
 time:(x,c,p)=>{fvC(x,0,0,32,'#FFFFFF',FVO,5);fvP(x,'M0-17V1L13 9',0,FVO,5.500);fvC(x,0,0,4,'#D0708A')},
 fix:(x,c,p)=>{fvP(x,'M-30 31L-25 11L14-28Q19-33 24-28L29-23Q34-18 29-13L-10 26Z','#FBE0A0',FVO,5);fvP(x,'M7-21L22-6',0,FVO,5);fvP(x,'M-30 31L-28 22L-21 29Z',FVO,FVO,3)}};
// 액자. X,Y,w,h는 사진 자리. 색과 장식은 내 방 액자(금빛, 레이스)와 같은 것
const FVB=46;
function fvFrame(x,X,Y,w,h,gold){const b=FVB,L=X-b,T=Y-b,R=X+w+b,B=Y+h+b,G=gold?{l:'#FBE6A6',ml:'#F6D27A',m:'#F2C25B',d:'#D69C36',dd:'#BC8527',j:'#A9762A'}:{l:'#FBD3DA',ml:'#F7C3CD',m:'#F3B1BF',d:'#E596A8',dd:'#DB8399',j:'#B8607A'},q=(a,b,c,d)=>`M${a} ${b}H${c}V${d}H${a}Z`;
 if(!gold){const n=Math.round((R-L-20)/64),m=Math.round((B-T-20)/64),e=(a,b)=>{fvC(x,a,b,37,'#FFFDF8',FVO,7);fvC(x,a,b,11,'#F3B7C4')};fvP(x,q(L-20,T-10,R+34,B+42),'#2B1A20',0,0,.2);for(let i=0;i<=n;i++){const a=L+10+(R-L-20)*i/n;e(a,T);e(a,B)}for(let i=1;i<m;i++){const a=T+10+(B-T-20)*i/m;e(L,a);e(R,a)}}else fvP(x,q(L+10,T+14,R+20,B+24),'#2B1A20',0,0,.26);
 fvP(x,q(L,T,R,B),G.m,FVO,16);fvP(x,`M${L} ${T}H${R}L${X+w} ${Y}H${X}Z`,G.l);fvP(x,`M${L} ${T}L${X} ${Y}V${Y+h}L${L} ${B}Z`,G.ml);fvP(x,`M${R} ${T}L${X+w} ${Y}V${Y+h}L${R} ${B}Z`,G.d);fvP(x,`M${L} ${B}L${X} ${Y+h}H${X+w}L${R} ${B}Z`,G.dd);fvP(x,`M${L} ${T}L${X} ${Y}M${R} ${T}L${X+w} ${Y}M${L} ${B}L${X} ${Y+h}M${R} ${B}L${X+w} ${Y+h}`,0,G.j,5,.85);
 if(gold){fvP(x,q(L+15,T+15,R-15,B-15),0,'#FFF6CF',5,.9);fvP(x,q(L+24,T+24,R-24,B-24),0,'#A9762A',4,.7);for(const[a,b]of[[L+21,T+21],[R-21,T+21],[L+21,B-21],[R-21,B-21]])fvC(x,a,b,11,'#FFF1B8','#A9762A',4.500)}else{x.setLineDash([18,15]);fvP(x,q(L+23,T+23,R-23,B-23),0,'#FFFDF8',6);x.setLineDash([])}
 fvP(x,q(X,Y,X+w,Y+h),0,FVO,7)}
function fvRos(x,X,Y,k){x.save();x.translate(X,Y);x.scale(k,k);fvP(x,'M-6 7L-10 28L-3 22L1 29V8Z','#D0708A',FVO,2.200);fvP(x,'M2 8L4 29L9 22L14 26L8 6Z','#EE9AAB',FVO,2.200);for(let a=0;a<8;a++)fvC(x,Math.cos(a*Math.PI/4)*9.500,Math.sin(a*Math.PI/4)*9.500,4.600,'#EE9AAB',FVO,2);fvC(x,0,0,9.500,'#F7C0CA');fvC(x,0,0,6.500,'#FFFDF8','#D0708A',1.400);fvP(x,'M0-4.600L1.400-1.500L4.700-1.200L2.200 1L3 4.300L0 2.500L-3 4.300L-2.200 1L-4.700-1.200L-1.400-1.500Z','#F2C25B','#A9762A',.9);x.restore()}
const fvBow=(x,X,Y,k)=>{x.save();x.translate(X,Y);x.scale(k,k);fvP(x,'M-3 3L-9 17L-3 13L0 6Z','#D0708A',FVO,2.200);fvP(x,'M3 3L9 17L3 13L0 6Z','#D0708A',FVO,2.200);fvP(x,'M0-2Q-20-18-22-2Q-22 10 0 2Z','#EE9AAB',FVO,2.400);fvP(x,'M0-2Q20-18 22-2Q22 10 0 2Z','#EE9AAB',FVO,2.400);fvC(x,0,0,4.800,'#F7C0CA',FVO,2.200);x.restore()};
async function fcDraw(p){const W=1080,F=fcF(),J=getComputedStyle(document.documentElement).getPropertyValue('--j')||F,yc=pcol(p),mx=mixOf(p).map(hex),SUB='#7D5A6C',LN=mix(yc,'#E9DCCB',.72),DK=mix(yc,FVI,.62),ph=p.photos?.length?await fcPic(p.photos.at(-1)):null,a=new Date(p.created),b=new Date(p.done||Date.now()),n=fnDays(p),y=Y(p.yarn),nm=S.town?.n;
 const c=document.createElement('canvas'),x=c.getContext('2d'),PX=72,CW=W-PX*2,font=(s,w=600,f=F)=>x.font=`${w} ${s}px ${f}`,wd=t=>x.measureText(t).width,cut=(t,w)=>{if(wd(t)<=w)return t;const q=[...t];while(q.length&&wd(q.join('')+'…')>w)q.pop();return q.join('').trim()+'…'};
 // 낱말에서 줄을 바꾸고, 낱말 하나가 너무 길면 글자에서 바꾼다. 넘치면 마지막 줄 끝을 줄인다
 const wrap=(t,w,m)=>{const o=[];let l='';for(const q of t.split(/(\s+)/)){if(wd((l+q).trimEnd())<=w){l+=q;continue}if(l.trim())o.push(l.trim());l=q.trim();while(wd(l)>w){let i=[...l];while(wd(i.join(''))>w)i.pop();o.push(i.join(''));l=l.slice(i.join('').length)}}if(l.trim())o.push(l.trim());if(o.length>m){o[m-1]=cut(o.slice(m-1).join(' '),w);o.length=m}return o};
 const T=[y&&['yarn','실',y.name],p.needle&&['needle','바늘',p.needle],(p.gs||p.gr)&&['gauge','게이지',[p.gs&&`${p.gs}코`,p.gr&&`${p.gr}단`].filter(Boolean).join(' ')],p.size&&['size','사이즈',p.size],p.rows>0&&['rows','모두 뜬 만큼',`${Math.round(p.rows*10)/10}${U(p)}`],p.sec>=60&&['time','뜬 시간',hm(p.sec)]].filter(Boolean);
 const mk=nm?`${nm} 님이 떴어요`:'다 떴어요!',dt=n>1?`${a.getMonth()+1}월 ${a.getDate()}일 ~ ${b.getMonth()+1}월 ${b.getDate()}일`:n?`${b.getMonth()+1}월 ${b.getDate()}일`:'',ft=n?fnTxt(p):'';
 // 글꼴이 늦게 오는 폰에서도 카드에는 제 글꼴이 찍히게 잠깐 기다린다
 try{const t=[p.name,mk,dt,ft,p.fx,...T.flat(),'고친 점','0123456789…'].join(' ');await Promise.race([Promise.all([500,700,800].map(w=>document.fonts.load(`${w} 40px ${F}`,t)).concat(document.fonts.load(`400 40px ${J}`,'뜨숲'))),new Promise(r=>setTimeout(r,1800))])}catch(e){}
 // 사진 자리: 사진 모양을 따라가되 너무 길거나 납작하지 않게
 let pw=640,PH=600;if(ph){const r=Math.min(1.42,Math.max(.76,ph.naturalWidth/ph.naturalHeight));PH=Math.min(730,Math.round(844/r));pw=Math.round(PH*r)}
 const fx0=(W-pw)/2,fy0=(ph?64:88)+FVB,bT=fy0+PH+FVB+(ph?58:80);
 // 이름: 한 줄이면 크게, 길면 두 줄로
 let ns=84,NL;font(ns,800);if(wd(p.name)>CW){ns=Math.max(64,Math.floor(ns*CW/wd(p.name)));font(ns,800)}NL=wrap(p.name,CW,2);if(NL.length==2&&wd(p.name)<CW*1.02)NL=[p.name];
 let Q=bT+42+34+ns*.86;const nY=Q;Q+=(NL.length-1)*ns*1.2;
 let dY=0,d2=0,fw=0,dw=0;if(ft){font(40,700);fw=wd(ft)+60;font(38,500);dw=wd(dt);dY=Q+82;d2=fw+24+dw>CW;Q=dY+(d2?80:18)}
 const gY=Q+46,RH=118,rows=[];{font(38,700);const lg=t=>wd(t[2])>CW/2-116,sh=T.filter(t=>!lg(t));let o=sh.length%2;for(let i=0;i<T.length;i++){const t=T[i];if(!t)continue;if(lg(t)||o&&sh[0]==t){if(!lg(t))o=0;rows.push([t]);continue}const j=T.findIndex((q,k)=>k>i&&q&&!lg(q)&&q!=t);rows.push(j<0?[t]:[t,T[j]]);if(j>=0)T[j]=0}}Q=rows.length?gY+rows.length*RH:Q+36;
 let L=[],xY=0;if(p.fx){font(40,500);L=wrap(p.fx,CW-104,2);xY=Q;Q+=94+L.length*54}
 const mY=Q,bB=Q+132,H=Math.round(bB+96);c.width=W;c.height=H;x.lineCap='round';x.lineJoin='round';
 fvKnit(x,W,H,yc,mx);
 // 액자와 사진
 x.save();fvFrame(x,fx0,fy0,pw,PH,!!ph);x.beginPath();x.rect(fx0+3,fy0+3,pw-6,PH-6);x.clip();
 if(ph){const k=Math.max(pw/ph.naturalWidth,PH/ph.naturalHeight),w=ph.naturalWidth*k,h=ph.naturalHeight*k;x.drawImage(ph,fx0+(pw-w)/2,fy0+(PH-h)/2,w,h);x.fillStyle='#4D2F4530';x.fillRect(fx0,fy0,pw,12);x.fillRect(fx0,fy0,10,PH)}else{x.fillStyle=mix(yc,'#FFFDF8',.84);x.fillRect(fx0,fy0,pw,PH);x.fillStyle='#4D2F4518';x.fillRect(fx0,fy0,pw,12);x.fillRect(fx0,fy0,10,PH);x.fillStyle='#4D2F451C';x.beginPath();x.ellipse(W/2,fy0+PH-52,190,20,0,0,7);x.fill();x.drawImage(await bake(artOf(p),500,500),W/2-250,fy0+38)}x.restore();
 if(ph)fvRos(x,fx0+pw+10,fy0-2,5.400);else fvBow(x,W/2,fy0-FVB+4,4.400);
 // 띠지
 x.fillStyle='#2B1A2038';x.fillRect(0,bT-9,W,bB-bT+26);x.fillStyle=FVP;x.fillRect(0,bT,W,bB-bT);x.fillStyle=DK;x.fillRect(0,bT,W,6);x.fillRect(0,bB-6,W,6);fvChart(x,bT+22,W,mix(yc,FVI,.3));
 x.textBaseline='alphabetic';x.textAlign='center';x.fillStyle=FVI;font(ns,800);NL.forEach((t,i)=>x.fillText(t,W/2,nY+i*ns*1.2));
 if(ft){const tw=d2?fw:fw+24+dw,l=(W-tw)/2;x.fillStyle=DK;x.beginPath();x.roundRect(l,dY-47,fw,66,33);x.fill();x.fillStyle='#FFFFFF';font(40,700);x.fillText(ft,l+fw/2,dY);x.fillStyle=SUB;font(38,500);if(d2)x.fillText(dt,W/2,dY+72);else{x.textAlign='left';x.fillText(dt,l+fw+24,dY)}}
 x.textAlign='left';const line=Y=>{x.fillStyle=LN;x.fillRect(PX,Y-2,CW,3)};
 rows.forEach((r,i)=>{const Y=gY+i*RH;line(Y);r.forEach(([g,k,v],j)=>{const one=r.length==1,w=(one?CW:CW/2-20)-96;let X=PX+j*(CW/2+20);if(rows.length==1&&one){font(34,500);const q=wd(k);font(44,700);X=Math.max(PX,(W-96-Math.max(q,wd(v)))/2)}x.save();x.translate(X+40,Y+RH/2);FVG[g](x,yc,p);x.restore();font(34,500);x.fillStyle=SUB;x.fillText(k,X+96,Y+46);let s=44;font(s,700);while(s>36&&wd(v)>w)font(--s,700);x.fillStyle=FVI;x.fillText(cut(v,w),X+96,Y+95)});if(r.length==2){x.fillStyle=LN;x.fillRect(W/2-2,Y+24,3,RH-48)}});
 if(L.length){line(xY);x.save();x.translate(PX+40,xY+66);FVG.fix(x,yc,p);x.restore();font(34,500);x.fillStyle=SUB;x.fillText('고친 점',PX+96,xY+49);font(40,500);x.fillStyle=FVI;L.forEach((t,i)=>x.fillText(t,PX+96,xY+100+i*54))}
 // 만든 이. 꼬물이는 띠지 아래쪽에 걸터서 있다
 line(mY);const cr=await bake(`<svg viewBox="-60 -166 120 184">${critter(S.me.kind,S.me.color,{yarn:yc,cloth:S.me.cloth,acc:S.me.acc,sz:S.me.sz,len:20,seed:5})}</svg>`,189,290),cp=cr.getContext('2d').getImageData(0,0,189,290).data;let ct=0;while(ct<200&&!cp.some((v,i)=>i%4==3&&v>99&&i>=ct*756&&i<ct*756+756))ct+=3;let cl=188,cR=0;for(let i=3;i<cp.length;i+=4)if(cp[i]>99){const q=(i>>2)%189;if(q<cl)cl=q;if(q>cR)cR=q}const ck=Math.min(1.1,(H-24-mY)/(264-ct)),cx=PX-Math.min(20,(cR-cl)*ck*.12)-cl*ck,tx=Math.max(PX+140,cx+cR*ck+20);x.drawImage(cr,cx,H-18-264*ck,189*ck,290*ck);
 font(52,400,J);x.textAlign='right';x.fillStyle=DK;const bw=wd('뜨숲');x.fillText('뜨숲',W-PX,mY+84);x.textAlign='left';font(38,700);x.fillStyle=FVI;x.fillText(cut(mk,W-PX-bw-30-tx),tx,mY+80);return c}
/*UI*/
/* ---------- 화면 조각 ---------- */
const FVV='<svg class="fvv" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
const FVBL='<svg class="fvbl" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17.500q2-2 2-6.500q0-5.500 5-5.500t5 5.500q0 4.500 2 6.500Z"/><path d="M10 20q2 1.600 4 0M12 5.500V3.500"/></svg>';
// 아직 안 뜬 작품은 모눈종이에 점선으로 그린 밑그림
const fvSk=k=>`<svg viewBox="-60 -60 120 120">${workArt(k,'#C8506E',1)}</svg>`;
const fvHost=u=>{try{return new URL(u).hostname.replace(/^(www|m)\./,'')}catch(e){return''}};

/* 뜨기 탭 카드의 한 줄. app.js panel()의 ttOn(p)일 때 글을 이것으로 바꾼다 */
const fvTtb=p=>`<button class="mark ttb fvtb" data-a="ttS"><svg class="fvh" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20Q3 13.500 3.500 8.500Q4.500 4 8.500 4.500Q11 5 12 7.500Q13 5 15.500 4.500Q19.500 4 20.500 8.500Q21 13.500 12 20Z"/></svg><span>오랜만이에요</span>${FVV}</button>`;

/* ---------- 작품 탭: 찾기, 뜰 예정 ---------- */
const fvPlan=p=>{const y=Y(p.yarn)?.name,a=[y,p.needle].filter(Boolean).join(', '),h=[...new Set((p.links||[]).map(l=>fvHost(l.u)).filter(Boolean))].slice(0,2).join(', ');return`<button class="item fvpl" data-a="openP" data-id="${p.id}"><span class="thumb fvgp">${p.pic?wkCv(p,'',0):fvSk(kindOf(p))}</span><div><b>${esc(p.name)}</b>${a?`<span class="muted sub">${esc(a)}</span>`:''}${p.note?`<span class="muted fvnt">${esc(p.note)}</span>`:''}${h?`<span class="muted fvlk"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14l4-4M8.500 11.500L6 14a3.500 3.500 0 0 0 5 5l2.500-2.500M15.500 12.500L18 10a3.500 3.500 0 0 0-5-5l-2.500 2.500"/></svg><span>${esc(h)}</span></span>`:''}${p.due?`<i class="idu${dueN(p)>3?' far':''}">${dueTxt(p)}</i>`:''}</div>${FVV}</button>`};
const fvAdd=big=>`<button class="fvad" data-a="planS"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></i><span><b>뜰 예정 적어 두기</b>${big?'<small>사 둔 실, 도안 주소</small>':''}</span></button>`;
const fvNone=()=>`<div class="fvno"><svg viewBox="-60 -50 120 100"><path d="M-14-32Q14-40 26-16Q34 10 10 22Q-16 30-30 8Q-38-20-14-32Z" fill="#FFF3E8" stroke="#D9A9A4" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round"/><path d="M-27-8Q-4-26 22-20M-31 6Q-2-12 27-6M-22 17Q2 0 24 8" fill="none" stroke="#E3BDB6" stroke-width="3" stroke-linecap="round"/><circle cx="18" cy="8" r="19" fill="#FFFFFF" fill-opacity=".72" stroke="#5A3650" stroke-width="5"/><path d="M32 22L46 37" fill="none" stroke="#5A3650" stroke-width="12" stroke-linecap="round"/><path d="M34 24L45 36" fill="none" stroke="#E9C98E" stroke-width="5" stroke-linecap="round"/><circle cx="12" cy="7" r="2.600" fill="#3A2430"/><circle cx="24" cy="7" r="2.600" fill="#3A2430"/><path d="M15 14Q18 11 21 14" fill="none" stroke="#3A2430" stroke-width="2.200" stroke-linecap="round"/></svg><p>그런 작품은 없어요.</p></div>`;
function wkList(){const q=wkNm(wkQ),g=[['ing','뜨는 중'],['plan','뜰 예정'],['wait','쉬는 중'],['done','완성']].map(([k,n])=>{const l=S.projects.filter(p=>p.status==k&&wkHit(p,q)),pl=k=='plan';return l.length||pl&&!q?`<div class="sec">${n}</div><div class="list">${l.map(pl?fvPlan:item).join('')}${pl&&!q?fvAdd(!l.length):''}</div>`:''}).join('');return q&&!g?fvNone():g}

/* ---------- 뜰 예정 적는 창. 이름을 적으면 밑그림이 그 모양으로 바뀐다 ---------- */
function planS(){sheet(`<h2>뜰 예정</h2><div class="fvpp fvgp" id="fvpp" aria-hidden="true">${fvSk('etc')}</div><p class="fvps">사 두고 아직 안 뜬 실이나 도안이 있으면 적어 둬요.</p><form data-pf="1"><label class="f">무엇을 뜰 거예요?<input name="name" maxlength="40" required autocomplete="off" placeholder="아기 모자"></label><label class="f">적어 둘 것<textarea name="note" maxlength="1000" rows="3" placeholder="사 둔 실, 도안 주소"></textarea></label><button class="btn main wd">적어 두기</button></form>`)}
document.addEventListener('input',e=>{const f=e.target.form;if(!f?.dataset?.pf||e.target.name!='name')return;const o=$('#fvpp'),k=kindOf({name:e.target.value});if(!o||o.dataset.k==k)return;o.dataset.k=k;o.innerHTML=fvSk(k);paint(o)});

/* ---------- 오랜만이에요: 기다리던 작품이 눈을 뜨고 반가워한다 ---------- */
// 바늘이 얼굴을 가로지르면 얼굴을 바늘 위로(자리가 없으면 아래로) 비킨다
async function fvWake(p){const c=$('#fvwk');if(!c)return;try{const r=await workSet(p),f=prog(p);if(!c.isConnected)return;if(r.pic)return workDraw(c,p,r,f);const e=document.createElement('canvas');e.width=e.height=1;workDraw(c,p,{...r,z:e},f);const n=r.bot+1-(r.bot+1-r.top)*f,m=r.fy*WQ+24,q=n-m;c.getContext('2d').drawImage(r.o,0,f>0&&f<1&&q>-24&&q<38?(n-38>r.top+30?n-38:n+26)-m:0)}catch(e){}}
const fvOp=(a,s,t,d)=>`<button type="button" class="gr gon fvop" data-a="${a}">${s}<span><b>${t}</b><small>${d}</small></span>${FVV}</button>`;
function ttSheet(){const p=cur();if(!p)return;smk('tt',ttSheet);const y=pcol(p),k=kindOf(p),n=Math.round(p.rows*10)/10;
 sheet(`<h2>오랜만이에요</h2><div class="fvhi"><svg class="bk" viewBox="0 0 350 210" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H350V210H0Z" fill="${mix(y,'#FFF6EA',.74)}"/><path d="M0 168H350V210H0Z" fill="${mix(y,'#F3DCC2',.62)}"/></svg><p class="fvbb">기다리고 있었어요!</p><svg class="fvme" viewBox="-60 -166 120 184">${critter(S.me.kind,S.me.color,{cloth:S.me.cloth,acc:S.me.acc,sz:S.me.sz,knit:false,pose:'U',seed:5})}</svg><canvas id="fvwk" data-nd="1" role="img" aria-label="${esc(p.name)}"></canvas></div><div class="fvtx"><b>${esc(p.name)}, ${n}${U(p)}까지 떴어요</b><p>${U(p)=='cm'?'1cm만':'한 단만'} 떠도 충분해요.</p></div><button class="btn main wd" data-a="ttGo">${U(p)=='cm'?'1cm만 뜨기':'한 단만 뜨기'}</button><div class="grp ttg">${fvOp('ttSm',workSvg('coaster',YCOL[3]),'작은 걸로 기분 바꾸기','금방 끝나는 걸 먼저 떠요')}${fvOp('ttWt',`<svg viewBox="-60 -60 120 120">${workArt(k,y,0,mixOf(p),fzOf(p))}${workFace(k,false)}</svg>`,'잠깐 쉬게 하기','쉬는 중으로 옮겨 둬요. 언제든 다시 꺼내요')}</div>`);fvWake(p)}
function ttSmall(){sheet(`<h2>작은 걸로 기분 바꾸기</h2><p class="fvps">고르면 바로 새 작품으로 시작해요. 뜨던 건 그대로 있어요.</p><div class="fvsm">${TTM.map(([k,n,t,g],i)=>`<button data-a="ttPk" data-id="${i}">${workSvg(k,YCOL[(i*3+1)%YCOL.length])}<b>${n}</b><small>${t}, ${g}단쯤</small></button>`).join('')}</div>`)}

/* ---------- 마감: 하루 몫, 언제 알려 주는지 한 줄 그림으로 ---------- */
const duRow=p=>{const d=dueN(p);if(!p.due||p.status=='done'||d<1)return'';const n=duDay(p),on=duPush(),ask=duAsk()&&d>1,t=new Date(p.due+'T12:00'),bell=on||ask,st=[d>3&&'3일 전',d>1&&'하루 전'].filter(Boolean),s=d<2?'':on?d>3?'3일 전과 하루 전 아침 10시에 알려 줘요':'하루 전 아침 10시에 알려 줘요':ask?'':'마감이 가까우면 뜨숲을 열 때 알려 줘요';
 return`<div class="grp dur fvdu${d<=3?' hot':''}"><div class="fvdh">${DUS}<span>${n?`<b>하루에 ${n}${U(p)}씩 뜨면 돼요</b>`:''}<small${n?'':' class="b"'}>${dueTxt(p)}</small></span></div>${bell&&st.length?`<ol class="fvln${on?' on':''}"><li><i class="t"></i><small>오늘</small></li>${st.map(q=>`<li><i>${FVBL}</i><small>${q}</small></li>`).join('')}<li><i class="g">${DUS}</i><small>${t.getMonth()+1}월 ${t.getDate()}일</small></li></ol>`:''}${s?`<p class="fvds${on?' on':''}">${on?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>':''}${s}</p>`:''}${ask?`<button class="btn" data-a="duA" data-id="${p.id}">${FVBL}마감 전에 알려 주기</button>`:''}</div>`};
