// 뜨숲 '내 방' 2차: 벽을 높여 작품이 주인공이 되는 뜨개방. room_art.js(RA)와 같은 그림체(굵은 자주 외곽선, 빛은 왼쪽 위)
// 쓰는 요소는 path, circle, ellipse, g 뿐. viewBox 0 0 320 412 : 벽 y 0~128, 바닥 y 128~358, 문 y 358~412
// 그리는 순서: sqShell → trim(끄려면 빼기) → 벽 물건 → 액자 → spot(액자 바로 위) → 바닥 가구 → sqShellFront
const RB=(()=>{
const K={VW:320,VH:412,WALL_X:12,WALL_TOP:10,FLOOR_Y:128,FLOOR_B:358,DOOR_B:412,DOOR_L:122,DOOR_R:198,
 HANG_Y:68,      // 액자·창문 가운데 높이(옛 방은 44~49)
 FRAME_K:0.54,   // 액자 배율(옛 0.43의 약 1.25배). 앱의 kw를 곱해 쓴다
 WALL_ITEM_K:1.25}; // 창문·시계 같은 벽 물건에 더 곱할 배율
const OL='#5A3650',SH='#3A2540',N=v=>(+v.toFixed(2))+'',
 hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mx=(a,b,t)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')},
 lum=c=>{const[r,g,b]=hx(c);return(r*0.3+g*0.59+b*0.11)/255},
 op=v=>` opacity="${N(v)}"`,
 P=(d,f,s,w,x='')=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${N(w||3)}" stroke-linejoin="round" stroke-linecap="round"`:''}${x}/>`,
 E=(cx,cy,rx,ry,f,s,w,x='')=>`<ellipse cx="${N(cx)}" cy="${N(cy)}" rx="${N(rx)}" ry="${N(ry)}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${N(w||3)}"`:''}${x}/>`,
 C=(cx,cy,r,f,s,w,x='')=>`<circle cx="${N(cx)}" cy="${N(cy)}" r="${N(r)}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${N(w||3)}"`:''}${x}/>`,
 G=(x,y,k,s)=>`<g transform="translate(${N(x)} ${N(y)}) scale(${N(k)})">${s}</g>`,
 q=(a,b,c,d)=>`M${N(a)} ${N(b)}H${N(c)}V${N(d)}H${N(a)}Z`,
 rr=(x,y,w,h,r)=>`M${N(x+r)} ${N(y)}H${N(x+w-r)}Q${N(x+w)} ${N(y)} ${N(x+w)} ${N(y+r)}V${N(y+h-r)}Q${N(x+w)} ${N(y+h)} ${N(x+w-r)} ${N(y+h)}H${N(x+r)}Q${N(x)} ${N(y+h)} ${N(x)} ${N(y+h-r)}V${N(y+r)}Q${N(x)} ${N(y)} ${N(x+r)} ${N(y)}Z`,
 sh=(rx,ry=9,cx=5,cy=-1)=>E(cx,cy,rx,ry,'#4D2F45',0,0,op(0.24)),
 ball=(x,y,r,c,d)=>C(x,y,r,c,OL,2.5)+P(`M${N(x-r*0.7)} ${N(y+r*0.1)}Q${N(x)} ${N(y-r*0.7)} ${N(x+r*0.75)} ${N(y-r*0.15)}M${N(x-r*0.45)} ${N(y+r*0.6)}Q${N(x+r*0.1)} ${N(y-r*0.1)} ${N(x+r*0.8)} ${N(y+r*0.3)}`,0,d,2)+E(x-r*0.35,y-r*0.45,r*0.3,r*0.2,'#FFFFFF',0,0,op(0.55)),
 vs=(x0,x1,y,c,w=1.5)=>{let d='';for(let x=x0;x<=x1-6;x+=7)d+=`M${N(x)} ${N(y)}l3 4l3-4`;return P(d,0,c,w)};
const W={l:'#E8BC90',m:'#CF9868',d:'#A8724B'},PK={l:'#F7C0CA',m:'#EE9AAB',d:'#D0708A'},YE={l:'#F9DE9A',m:'#F2C25B',d:'#D69C36'},BL={l:'#BFDCEC',m:'#8FBAD6',d:'#6A97B8'},GR={l:'#BFE0A8',m:'#9CC98A',d:'#6FA565'},CR={l:'#FFFDF8',m:'#FFF3E0',d:'#E6D2B8'};
const X0=K.WALL_X,X1=320-X0,U=K.WALL_TOP,FY=K.FLOOR_Y,FB=K.FLOOR_B,CB=FB+16,GY=400,PB=386; // CB 아랫벽 윗면 끝, GY 바깥 땅, PB 문기둥 윗면 끝
// 밤인가: 별밤 벽지(wp 4)이거나 벽 색이 아주 어두울 때
const isNight=(wall,wp)=>wp==4||lum(wall)<0.32;
// ───── 벽지 여섯 가지. 벽지 자리는 x 12~308, y 24~109. 색은 벽 색에서 뽑아 어떤 색에도 어울리게
const dot=(x,y,r)=>`M${N(x-r)} ${N(y)}a${N(r)} ${N(r)} 0 1 0 ${N(r*2)} 0a${N(r)} ${N(r)} 0 1 0 ${N(-r*2)} 0Z`,
 pt=(x,y)=>`M${N(x)} ${N(y)}h0.1`, // 둥근 붓끝으로 찍는 점(글자를 아낀다)
 star=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*0.48:r;d+=(i?'L':'M')+N(x+Math.cos(a)*q)+' '+N(y+Math.sin(a)*q)}return d+'Z'};
const PAPER=[
 // 0 줄무늬: 케이블 띠와 뜨개 코
 (c)=>{let d='',a='',b='',v='',i,j;for(i=0;i<8;i++)d+=q(X0+i*37+8,U,X0+i*37+29,112);
  for(i=0;i<8;i++){const x=X0+i*37+18.5;a+=`M${N(x-4)} 24`;b+=`M${N(x+4)} 24`;for(j=0;j<6;j++){const g=j%2?-1:1;a+=`c0 7 ${8*g} 7 ${8*g} 14`;b+=`c0 7 ${-8*g} 7 ${-8*g} 14`}if(i<7)for(j=0;j<11;j++)v+=`M${N(x+15)} ${27+j*8}l3.5 4l3.5-4`}
  return P(d,c.band)+P(b,0,c.tn,3.5)+P(a,0,c.band,6)+P(a,0,c.tn,3.5)+P(a,0,c.hi,1.2,op(0.5))+P(v,0,c.tn,2,op(0.8))},
 // 1 물방울: 동그랗게 뜬 코바늘 단추 무늬, 두 색을 엇갈려
 (c)=>{let a='',b='',ra='',rb='',i,j;for(j=0;j<5;j++)for(i=0;i<12;i++){const x=X0+12.33+i*24.67+(j%2?12.33:0),y=34+j*17;if(x>X1-4)continue;if((i+j)%3==1){b+=dot(x,y,6.4);rb+=dot(x,y,3.2)}else{a+=dot(x,y,6.4);ra+=dot(x,y,3.2)}}
  return P(a,c.pk)+P(ra,0,c.hi,1.4,op(0.6))+P(b,c.lace)+P(rb,0,c.pk,1.5)},
 // 2 꽃무늬: 리본으로 묶은 작은 꽃다발과 흩어진 꽃잎
 (c)=>{let st='',lf='',p='',y='',w='',ce='',bow='',t='',i,j;for(j=0;j<3;j++)for(i=0;i<8;i++){const x=X0+18.5+i*37+(j%2?18.5:0),v=39+j*28;if(x>X1-10)continue;
   st+=`M${N(x)} ${v+9}L${N(x-5)} ${v-1}M${N(x)} ${v+9}V${v-4}M${N(x)} ${v+9}L${N(x+5)} ${v-1}M${N(x)} ${v+7}L${N(x-2.5)} ${v+12}M${N(x)} ${v+7}L${N(x+2.5)} ${v+12}`;
   lf+=`M${N(x-3)} ${v+4}q-6 1-7-4q6-1 7 4ZM${N(x+3)} ${v+4}q6 1 7-4q-6-1-7 4Z`;
   const fl=(a,b)=>{let d='';for(let k=0;k<5;k++){const z=-Math.PI/2+k*Math.PI*0.4;d+=pt(a+Math.cos(z)*2.4,b+Math.sin(z)*2.4)}ce+=pt(a,b);return d};
   p+=fl(x-5.5,v-2);y+=fl(x+5.5,v-2);w+=fl(x,v-7);bow+=`M${N(x)} ${v+8}l-3.5-2v4ZM${N(x)} ${v+8}l3.5-2v4Z`;if(x+22<X1)t+=pt(x+18.5,v-2)+pt(x+15.5,v+3)+pt(x+21.5,v+3)}
  return P(t,0,c.tn2,2.4)+P(st,0,c.leaf,1.4)+P(lf,c.leaf)+P(p+y+w,0,c.tn2,5)+P(p,0,c.rose,4)+P(y,0,c.gold,4)+P(w,0,c.hi,4)+P(ce,0,c.ce,2.4)+P(bow,c.rose)},
 // 3 코바늘 레이스: 위에 늘어진 레이스 띠, 아래로 도일리 모티프
 (c)=>{let a='',h='',e='',m='',k='',o='',i,j;for(i=0;i<16;i++){const x=X0+i*18.5;a+=`M${N(x)} 24H${N(x+18.5)}V37Q${N(x+18.5)} 47 ${N(x+9.25)} 47Q${N(x)} 47 ${N(x)} 37Z`;h+=dot(x+9.25,38,3.2)+dot(x+4.2,33,1.5)+dot(x+14.3,33,1.5);e+=`M${N(x+2)} 28.5h4M${N(x+7.3)} 28.5h4M${N(x+12.6)} 28.5h4`;o+=dot(x+9.25,49,1.7)+dot(x+3,46,1.3)+dot(x+15.5,46,1.3);
   m+=`M${N(x)} 109Q${N(x+1)} 101 ${N(x+9.25)} 101Q${N(x+17.5)} 101 ${N(x+18.5)} 109Z`;k+=dot(x+9.25,106,1.6)}
  let pe=['',''],pr='',pc='';for(j=0;j<2;j++)for(i=0;i<8;i++){const x=X0+18.5+i*37+(j?18.5:0),y=64+j*22,R=j?8:9.5;if(x>X1-10)continue;for(let z=0;z<8;z++){const t=z*Math.PI/4;pe[j]+=pt(x+Math.cos(t)*R*0.74,y+Math.sin(t)*R*0.74);pr+=`M${N(x+Math.cos(t)*R*0.2)} ${N(y+Math.sin(t)*R*0.2)}L${N(x+Math.cos(t)*R*0.52)} ${N(y+Math.sin(t)*R*0.52)}`}pc+=dot(x,y,R*0.5)}
  return P(a+o+m,'#4D2F45',0,0,' transform="translate(1 2)" opacity="0.1"')+P(o,c.lace,c.tn2,1)+P(a+m,c.lace,c.tn2,1.4)+P(h+k,c.tn2)+P(e,0,c.tn2,1.6)+P(pe[0],0,c.tn2,7.2)+P(pe[1],0,c.tn2,6.2)+P(pe[0],0,c.lace,4.9)+P(pe[1],0,c.lace,4)+P(pc,c.lace)+P(pr,0,c.tn2,1.4)},
 // 4 별밤: 실로 이은 별자리, 초승달, 눈처럼 흩어진 코
 (c)=>{const B=[[30,38,5],[62,54,3.6],[88,36,4.4],[118,60,5],[176,40,3.8],[204,58,5],[234,36,4],[262,62,3.6],[292,42,5],[42,82,4.2],[78,92,5],[132,88,3.8],[160,70,4.6],[188,92,4.2],[222,86,5],[256,94,4],[288,80,4.4]];let s='',v='',t='',i,j;
  for(const[x,y,r]of B)s+=star(x,y,r);for(j=0;j<6;j++)for(i=0;i<16;i++){const x=X0+8+i*18.5+(j%2?9.25:0),y=31+j*14;if(x>X1-8||B.some(b=>Math.hypot(b[0]-x-2,b[1]-y)<9)||Math.hypot(146-x,42-y)<13||Math.hypot(24-x,62-y)<9)continue;if((i*3+j)%4)v+=`M${N(x)} ${y}l2.2 2.6l2.2-2.6`;else t+=dot(x+2,y+1,1.1)}
  const moon=(x,y,r)=>`M${N(x+r*0.3)} ${N(y-r)}A${r} ${r} 0 1 0 ${N(x+r*0.95)} ${N(y+r*0.45)}A${N(r*0.86)} ${N(r*0.86)} 0 0 1 ${N(x+r*0.3)} ${N(y-r)}Z`;
  return P(v,0,c.tn2,1.5,op(0.75))+P('M30 38L62 54L88 36L118 60M204 58L234 36L262 62L292 42M42 82L78 92M188 92L222 86L256 94L288 80',0,c.tn2,3)+P('M30 38L62 54L88 36L118 60M204 58L234 36L262 62L292 42M42 82L78 92M188 92L222 86L256 94L288 80',0,c.star,0.8,op(0.45))
   +P(t,c.star,0,0,op(0.7))+P(s,c.star,c.starD,1.2)+C(146,42,15,c.star,0,0,op(0.1))+P(moon(145,42,10)+moon(24,62,5.5),c.star,c.starD,1.2)+P('M137.5 38l2 2.4l2-2.4M137.5 43l2 2.4l2-2.4M140.5 48l2 2.4l2-2.4',0,c.starD,1.1)},
 // 5 벽돌: 줄눈은 밝게, 몇 장만 도드라지게
 (c)=>{let a='',b='',e='',l='',d='',i,j;for(j=0;j<8;j++){const y=24+j*10.6;for(i=-1;i<11;i++){const x=X0+i*29.6+(j%2?14.8:0),x0=Math.max(X0,x+1),x1=Math.min(X1,x+28.6);if(x1-x0<3)continue;const p=rr(x0,y+0.9,x1-x0,8.8,1.6),z=(i*7+j*5+i*j*3+22)%11;
    if(z==0||z==5){b+=p;l+=`M${N(x0+2)} ${N(y+2.4)}H${N(x1-3)}`;d+=`M${N(x0+2)} ${N(y+9.3)}H${N(x1-0.7)}V${N(y+2.5)}`}else if(z%3==1)e+=p;else a+=p;if(z==3&&x1-x0>20)l+=`M${N(x0+5)} ${N(y+3.6)}h6`}}
  return P(q(X0,24,X1,110),c.mort)+P(a,c.br)+P(e,c.br2)+P(b,c.br3)+P(d,0,c.brD,1.5)+P(l,0,c.brL,1.3,op(0.7))}];
// ───── 앞에 덮는 벽(가구를 그린 뒤 한 번 더)
function sqShellFront(wall,wp){
 const nt=isNight(wall,wp),cap=mx(wall,'#94604F',0.74),capL=mx(cap,'#FFE3C4',0.42),capD=mx(cap,'#4A2A45',0.5),face=mx(cap,'#4A2A45',0.36),gr=nt?'#58787A':'#93B277',grD=nt?'#3F5C64':'#6F9160';
 let s=P(q(0,0,320,U),cap)+P(q(0,0,X0,CB)+q(X1,0,320,CB),cap)+P(q(0,FB,122,CB)+q(198,FB,320,CB)+q(110,FB,122,PB)+q(198,FB,210,PB),cap);
 // 바깥쪽 벽 얼굴과 풀밭
 s+=P(q(0,CB,110,GY)+q(210,CB,320,GY)+q(110,PB,122,412)+q(198,PB,210,412),face)+P(q(0,CB,110,CB+6)+q(210,CB,320,CB+6),capD,0,0,op(0.55));
 let v='';for(const b of[0,210])for(let x=b+18;x<b+106;x+=22)v+=`M${x} ${CB+3}V${GY-2}`;s+=P(v,0,capD,2,op(0.6));
 s+=P(q(0,GY,110,412)+q(210,GY,320,412),gr)+P(q(0,GY,110,GY+4)+q(210,GY,320,GY+4),grD,0,0,op(0.6));
 let t='';for(const x of[10,34,66,92,222,250,284,308])t+=`M${x-4} ${GY+5}L${x-5} ${GY-1}M${x} ${GY+5}V${GY-4}M${x+4} ${GY+5}L${x+5} ${GY}`;s+=P(t,0,grD,2.5);
 for(const[x,c]of[[22,CR.l],[80,PK.l],[236,YE.l],[296,CR.l]])s+=C(x,GY+4,2.6,nt?mx(c,'#6F7FB0',0.4):c)+C(x,GY+4,1,YE.d);
 if(nt)for(const[x,y]of[[50,GY+2],[262,GY+3]])s+=C(x,y,4,'#FFE9A0',0,0,op(0.25))+C(x,y,1.5,'#FFF3B0');
 // 윗면 빛과 그늘
 s+=P(`M0 2H320M2 0V${CB}M${X1+2} ${U}V${FB}M0 ${FB+2}H110M210 ${FB+2}H${X1}M112 ${FB+2}V${PB-1}M200 ${FB+4}V${PB-1}`,0,capL,3)
  +P(q(X1+6,U,320,CB)+q(0,FB+11,110,CB)+q(210,FB+11,320,CB)+q(117,FB+4,122,PB)+q(205,FB+4,210,PB),capD,0,0,op(0.35))
  +P(`M34 5.5H78M150 6H176M236 5.5H282M6 70V104M6 196V240M6 300V322M${X1+4} 96V128M${X1+4} 226V262M28 ${FB+7}H62M246 ${FB+7}H276`,0,capD,1.5,op(0.4));
 s+=P(`M122 412V${FB}H${X0}V${U}H${X1}V${FB}H198V412M0 ${CB}H110V412M210 412V${CB}H320M110 ${PB}H122M198 ${PB}H210M0 ${GY}H110M210 ${GY}H320`,0,OL,3);
 return s}
// ───── 방 껍데기. sqShell(n, 벽지색, 바닥 0 나무 1 밝은 나무 2 회청 3 풀빛, 벽지 무늬 0 줄 1 물방울 2 꽃 3 레이스 4 별밤 5 벽돌) → SVG 문자열
function sqShell(n,wall,fk,wp=0){
 const fc=[['#DBA876','#B27A4C'],['#F1E0C4','#D0AE92'],['#DAE2E8','#A9BAC8'],['#B7D399','#88AA6A']][fk]||['#DBA876','#B27A4C'],dk=lum(wall)<0.45,nt=isNight(wall,wp),
  tn=dk?mx(wall,'#FFFFFF',0.13):mx(wall,'#8A4A5A',0.13),hi=dk?mx(wall,'#FFFFFF',0.22):mx(wall,'#FFFFFF',0.6),band=dk?mx(wall,'#FFFFFF',0.05):mx(wall,'#FFFFFF',0.42),
  tn2=dk?mx(wall,'#FFFFFF',0.2):mx(wall,'#8A4A5A',0.2),kb=dk?0.5:0.42,
  pc={pk:mx('#E58A9E',wall,dk?0.62:0.55),tn,hi,band,tn2,lace:dk?mx(wall,'#FFFFFF',0.42):mx(wall,'#FFFFFF',0.75),rose:mx('#E58A9E',wall,kb),gold:mx('#EDB95A',wall,kb),leaf:mx('#7FA873',wall,kb),ce:mx('#C9853E',wall,kb),
   star:dk?mx('#FFE9A6',wall,0.18):mx('#F0C25A',wall,0.25),starD:dk?mx('#D9A95A',wall,0.35):mx('#B98238',wall,0.3),
   mort:dk?mx(wall,'#FFF3E0',0.2):mx(wall,'#FFF8EC',0.6),br:mx(wall,'#C9654A',dk?0.2:0.2),br2:mx(wall,'#C9654A',dk?0.27:0.27),br3:mx(wall,'#BF5A42',dk?0.38:0.4),brD:mx(wall,'#8A3A34',dk?0.45:0.5),brL:mx(wall,'#FFE6D0',dk?0.4:0.7)},
  wd=mx('#D3A077',wall,0.14),wL=mx(wd,'#FFF3DC',0.5),wD=mx(wd,'#5A3650',0.42),wn=dk?mx(wall,'#FFEBD8',0.34):mx(wall,'#FFFAF0',0.62),wnD=mx(wn,'#5A3650',0.2),wnL=mx(wn,'#FFFFFF',0.55);
 let s=P('M0 0H320V412H0Z',nt?'#58787A':'#93B277'),d='',e='',i,j;
 // 바닥: 널마다 색을 달리(세 가지), 이음새는 옅게
 s+=P(q(X0,FY,X1,FB)+q(122,FB-1,198,388),fc[0]);
 const ph=23,tone=['','',''],col=[mx(fc[0],'#FFFFFF',0.17),mx(fc[0],fc[1],0.24),fk>1?mx(fc[0],fc[1],0.12):mx(fc[0],'#E58E6A',0.13)];let gA='',gH='';
 for(j=0;j<10;j++){const y=FY+j*ph;let x=X0,w=30+(j*53)%62,m=j*7+3;while(x<X1){const x2=X1-x-w<22?X1:Math.min(X1,x+w),k=(m*5+j)%7;if(k<3)tone[k]+=q(x,y,x2,y+ph);
   if(x2<X1){d+=`M${N(x2)} ${y+1}V${y+ph-1}`;e+=`M${N(x2-3.5)} ${y+5}h0.1M${N(x2+3.5)} ${y+5}h0.1`}
   const L=x2-x;if(L>46&&m%3){const a=x+10+(m*11)%14;gA+=`M${N(a)} ${y+8}q${N(L*0.16)}-3 ${N(L*0.34)} 0`;if(m%2)gA+=`M${N(a+L*0.22)} ${y+16}q${N(L*0.13)} 2.5 ${N(L*0.28)} 0`}
   if(L>80&&m%4==1)gA+=`M${N(x2-24)} ${y+12}a4 2.4 0 1 0 8 0a4 2.4 0 1 0-8 0`;x=x2;w=74+(m*37)%46;m++}
  if(j)d+=`M${X0} ${y}H${X1}`;gH+=`M${X0} ${N(y+2)}H${X1}`}
 tone.forEach((t,k)=>{if(t)s+=P(t,col[k])});s+=P(gH,0,'#FFFFFF',1.5,op(0.16))+P(d,0,fc[1],1.8,op(0.7))+P(gA,0,fc[1],1.3,op(0.42))+P(e,0,fc[1],2,op(0.6));
 // 왼쪽 위에서 들어온 빛 웅덩이(창살 모양). 밤에는 바닥이 푸르스름해지고 달빛이 든다
 if(nt)s+=P(q(X0,FY,X1,FB)+q(122,FB,198,388),'#2F2C66',0,0,op(0.2));
 const sun=nt?'#C4D6FF':'#FFF6CF';s+=P('M44 146H142L190 238H92Z',nt?'#A9C0FF':'#FFF3C4',0,0,op(nt?0.12:0.1));
 for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]]){const y=151+b*42,x=52+a*45+(y-151)*0.52;s+=P(`M${N(x)} ${y}h40l19.5 37h-40Z`,sun,0,0,op(nt?0.3:0.24))}
 // 뒷벽: 고른 벽지
 let a='',b='';s+=P(q(X0,U,X1,FY),wall)+(PAPER[wp]||PAPER[0])(pc);
 // 벽 위 그늘·왼쪽에서 번지는 빛
 s+=P('M12 10H150L70 112H12Z','#FFFFFF',0,0,op(dk?0.03:0.1))+P(q(X0,U,X1,31),SH,0,0,op(0.08))+P(q(X0,U,X1,27),SH,0,0,op(0.12))+P(q(X0,U,X0+7,FY),SH,0,0,op(0.1))+P(q(X1-10,U,X1,FY),SH,0,0,op(0.07));
 // 천장 몰딩 + 그림 걸이 레일
 s+=P(q(X0,U,X1,17),wd)+P(q(X0,U,X1,13),wD,0,0,op(0.5))+P(`M${X0} 14.5H${X1}`,0,wL,1.6)+P(`M${X0} 17.5H${X1}`,0,OL,1.8,op(0.8))
  +P(q(X0,20.5,X1,24),wL)+P(`M${X0} 24.5H${X1}`,0,wD,1.8);
 // 징두리널: 윗선반, 볼록한 판, 걸레받이
 s+=P(q(X0,110,X1,FY),wn)+P(q(X0,109,X1,113.5),wd)+P(`M${X0} 110H${X1}`,0,wL,1.6)+P(`M${X0} 108.5H${X1}`,0,OL,1.6,op(0.75))+P(`M${X0} 114H${X1}`,0,wD,1.6)+P(q(X0,115,X1,116.5),SH,0,0,op(0.14));
 a='';b='';for(i=1;i<24;i++){const x=X0+i*12.33;a+=`M${N(x+1.3)} 116.5V121`;b+=`M${N(x)} 116V121`}s+=P(a,0,wnL,1.2,op(dk?0.5:1))+P(b,0,wnD,1.3);
 s+=P(q(X0,121.5,X1,FY),wd)+P(`M${X0} 122H${X1}`,0,wL,1.5)+P(`M${X0} 120.9H${X1}`,0,wD,1.4)+P(`M${X0} ${FY}H${X1}`,0,OL,2.2);
 // 벽이 바닥에 드리우는 그늘: 세 겹으로 부드럽게
 for(const[h,o]of[[20,0.07],[12,0.1],[5,0.15]])s+=P(q(X0,FY+1,X1,FY+h),SH,0,0,op(o));
 s+=P(q(X0,FY,X0+13,FB),SH,0,0,op(0.1))+P(q(X0,FY,X0+6,FB),SH,0,0,op(0.13));
 // 문: 바깥 빛이 번지는 통로 → 깔개 → 문턱 → 밝은 바깥
 s+=P(`M122 372H198M160 ${FB}V371M141 373V386M180 373V386`,0,fc[1],1.8,op(0.6))+P(q(122,FB,127,388),SH,0,0,op(0.14));
 const ol=nt?'#B9C8FF':'#FFF3B8';s+=P('M126 412L134 346H186L194 412Z',ol,0,0,op(nt?0.15:0.2))+P('M130 412L142 336H178L190 412Z',ol,0,0,op(nt?0.13:0.17));
 s+=P(q(122,394,198,412),nt?'#7E9AA8':'#E4EDB0')+P('M136 412Q138 400 146 396H174Q182 400 184 412Z',nt?'#C3C0DC':'#FBF0CF')+P('M146 406q6-4 12 0M163 403q5-3 9 0',0,nt?'#9A95BE':'#DCCB9C',2)+P('M126 402l-1-5M130 403V397M190 402V396M194 403l1-6',0,nt?'#4F6E74':'#93B277',2.2);
 s+=P(q(122,385,198,391),wL)+P(q(122,391,198,396),wd)+P('M122 385H198M122 396H198',0,OL,2.2)+P('M122 391H198',0,wD,1.6)+P('M128 387.5H164',0,'#FFFFFF',1.6,op(0.7));
 // 뜨개 깔개
 d='';for(i=0;i<5;i++){const y=363+i*4;d+=`M133 ${y}h-5M187 ${y}h5`}
 s+=P(rr(134,362,55,22,4),SH,0,0,op(0.22))+P(d,0,OL,3.6)+P(d,0,CR.l,1.7)+P(rr(132,359.5,56,22,4),PK.m,OL,2.5)+P(q(140,361,146,380)+q(174,361,180,380),CR.l)+P(q(147.5,361,172.5,380),PK.l)
  +vs(149,172,364,PK.d,1.6)+vs(149,172,369,PK.d,1.6)+vs(149,172,374,PK.d,1.6)+P('M135.5 363V378M184.5 363V378',0,PK.d,1.6)+P('M136 362H168',0,'#FFFFFF',1.6,op(0.6));
 return s+sqShellFront(wall,wp)}
// ───── 처음부터 있는 작은 장식. 네 모서리에만. n이 커지면(칸이 많으면) 조금 작아진다. 켜려면 sqShell 바로 뒤에 붙인다. nt가 참이면 전구가 더 밝다(RB.isNight(벽 색, wp))
const bulb=(x,y,c,nt)=>(nt?C(x,y+3,11,'#FFE08A',0,0,op(0.12))+C(x,y+3,7.5,'#FFE08A',0,0,op(0.22))+C(x,y+3,5,'#FFEFB0',0,0,op(0.45)):C(x,y+3,7,'#FFE9A0',0,0,op(0.16))+C(x,y+3,4.8,'#FFE9A0',0,0,op(0.26)))+P(`M${N(x)} ${N(y-2.6)}V${N(y)}`,0,OL,3)+E(x,y+3,2.6,3.4,c,OL,1.3)+C(x-0.8,y+2,0.8,'#FFFFFF');
const jar=sh(12,4,3,-1)+P('M-4-18L-9-39M1-18L3-43M5-18L11-37',0,OL,3.8)+P('M-4-18L-9-39',0,YE.m,1.8)+P('M1-18L3-43',0,CR.l,1.8)+P('M5-18L11-37',0,BL.m,1.8)+C(-9,-40,2.6,PK.m,OL,1.5)+C(3,-44,2.6,YE.m,OL,1.5)+C(11,-38,2.6,GR.m,OL,1.5)
 +P('M-10-19L-9-4Q-8 0-4 0H4Q8 0 9-4L10-19Z',CR.m,OL,2.4)+P('M4-18L3-1H4Q8-1 8.5-4L9-18Z',CR.d,0,0,op(0.7))+P('M-9-13H9M-8.5-9H8.5',0,PK.m,2.2)+E(0,-19,10,3,'#8A5F55',OL,2.2);
const yarns=sh(21,5,4,0)+ball(9,-8,8,BL.m,BL.d)+ball(-7,-9.5,10,PK.m,PK.d)+P('M-14-1Q-20 4-10 3Q0 1 8 4Q16 6 21 1',0,OL,3.6)+P('M-14-1Q-20 4-10 3Q0 1 8 4Q16 6 21 1',0,PK.m,1.8);
const sprout=sh(12,4,3,-1)+P('M0-15Q-14-18-14-29Q-2-28 0-15ZM0-15Q14-17 15-27Q3-27 0-15Z',GR.m,OL,2.2)+P('M0-15Q-7-28 0-36Q7-28 0-15Z',GR.l,OL,2.2)+P('M-9-15L-7-3Q-6 0-3 0H3Q6 0 7-3L9-15Z',YE.m,OL,2.4)+vs(-7,8,-11,YE.d,1.4)+P('M-10-16H10',0,OL,4.5)+P('M-10-16H10',0,YE.l,2);
const hoop=C(1.5,2,11,'#4D2F45',0,0,op(0.18))+C(0,0,10.5,CR.m,OL,2.4)+C(0,0,8.6,0,W.m,2)+P('M0 5.5Q-8 0-5-4Q-2-6 0-2.5Q2-6 5-4Q8 0 0 5.5Z',PK.m,OL,1.3)+P('M-2-11.5H2',0,OL,3.5);
function trim(n,nt){const k=n>=5?0.85:n==4?0.92:1;
 // 전구 줄: 양 끝에서 늘어진 두 고리와 구석으로 내려온 꼬리
 let s='';for(const m of[1,-1]){const f=x=>m>0?x:320-x,w=`M${f(66)} 24Q${f(54)} 38 ${f(42)} 24Q${f(29)} 40 ${f(18)} 26Q${f(15)} 48 ${f(19)} 72Q${f(21)} 84 ${f(17)} 94`;
  s+=P(w,0,OL,1.8);[[60,29,0],[48,29,1],[35,31,2],[24,31,0],[16.6,48,1],[18.6,68,2],[18,90,0]].forEach(([x,y,c])=>s+=bulb(f(x),y,(nt?['#FFF0A8','#FFDCC0','#FFFBE6']:[YE.l,'#FFD0C4','#FFF6DC'])[c],nt))}
 return s+G(296,142,0.86*k,jar)+G(25,141,0.86*k,sprout)+G(37,351,0.9*k,yarns)+G(291,350,0.8*k,ball(0,-9,9,YE.m,YE.d)+P('M7-3Q16 2 8 3Q-2 3-10 2',0,OL,3.4)+P('M7-3Q16 2 8 3Q-2 3-10 2',0,YE.m,1.7))}
// ───── 액자 등: 액자에 준 (cx, cy, s)를 그대로. 차지하는 자리(배율 전): x -100~100, y -104~96
// 기본은 액자 바로 위에 얹는 등과 옅은 빛. part에 'back'을 주면 액자 뒤 벽에 번지는 빛만(액자보다 먼저 그린다, 안 써도 된다)
function spot(cx,cy,s=K.FRAME_K,part=''){
 const L=(a,b,y,o)=>P(`M${-a} -88H${a}Q${b} -40 ${b} ${y-24}Q${N(b*0.7)} ${y} 0 ${y}Q${N(-b*0.7)} ${y} ${-b} ${y-24}Q${-b} -40 ${-a} -88Z`,'#FFE9A6',0,0,op(o)),
  back=L(40,100,96,0.13)+L(36,90,88,0.16)+L(32,82,80,0.2),
  front=L(28,66,66,0.05)+L(24,50,10,0.06)+L(20,38,-30,0.12)
  +P('M0-102V-94',0,OL,9)+P('M0-102V-94',0,YE.d,4)+P('M-29-86Q-29-98-19-98H19Q29-98 29-86Z',YE.m,OL,4)+P('M14-96H19Q27-96 27-88H16Z',YE.d,0,0,op(0.7))+P('M-22-92Q-20-95-15-95H2',0,'#FFFFFF',2.6,op(0.7))+P('M-24-84.5H24',0,'#FFFBE2',4);
 return G(cx,cy,s,part=='back'?back:front)}
// ───── 다듬은 가구. 크기·원점은 RA.SQF의 1 방석, 5 탁자, 2 화분과 같다
// 방석: 코바늘로 둥글게 뜬 도톰한 방석. 가장자리 조개뜨기, 색 바꾼 단, 가운데 단추
const cushion=(()=>{const el=(rx,ry,cy,f,o)=>{let d='';for(let i=0;i<f;i++){const t=(i+(o||0))/f*Math.PI*2,c=Math.cos(t),z=Math.sin(t);d+=`M${N(c*rx)} ${N(cy+z*ry)}L${N(c*(rx+3.6))} ${N(cy+z*(ry+1.7))}`}return d};
 let sc='';for(let i=0;i<=12;i++){const t=Math.PI*(0.04+0.92*i/12);sc+=C(-Math.cos(t)*34.5,-13.5+Math.sin(t)*12,4.9,CR.l,OL,2.2)}
 return sh(40,11)+sc+P('M-37-23V-16A37 13 0 0 0 37-16V-23Z',PK.d,OL,3)+P('M20-12Q35-15 36-22V-15Q33-8 20-5Z','#A84E6A',0,0,op(0.45))
  +P([-30,-22,-13,-4,5,14,23].map(x=>`M${x} ${N(-14+Math.sqrt(1-(x+3)*(x+3)/1369)*13-4.5)}l3 4l3-4`).join(''),0,PK.m,2)
  +E(0,-23,37,14,PK.m,OL,3)+E(0,-23.5,30,10.6,CR.m)+E(0,-23.5,30,10.6,0,PK.d,1.4,op(0.7))+E(0,-23.7,23,8,PK.l,PK.d,1.4)+E(0,-24,14.5,5,YE.l,YE.d,1.4)
  +P(el(31.5,11.4,-23,26),0,PK.d,1.5,op(0.75))+P(el(24.6,8.5,-23.5,20,0.5),0,CR.d,1.6)+P(el(16.5,5.6,-23.8,14),0,PK.d,1.4,op(0.8))
  +P('M-33-27Q-27-34-12-35.5',0,'#FFFFFF',2.6,op(0.65))+E(1,-22.6,5,2.6,'#4D2F45',0,0,op(0.2))+E(0,-24,4.4,2.9,PK.m,OL,2)+P('M-2.2-25Q-1-26 0.6-26',0,'#FFFFFF',1.4,op(0.8))})();
// 화분: 뜨개 옷을 입은 화분, 앞뒤로 겹친 잎
const leaf=(x,y,a,l,w,c)=>`<g transform="translate(${N(x)} ${N(y)}) rotate(${a})">`+P(`M0 0Q${-w} ${N(-l*0.35)} ${N(-w*0.62)} ${N(-l*0.68)}Q${N(-w*0.3)} ${N(-l*0.92)} 0 ${-l}Q${N(w*0.3)} ${N(-l*0.92)} ${N(w*0.62)} ${N(-l*0.68)}Q${w} ${N(-l*0.35)} 0 0Z`,c.m,OL,2.8)
 +P(`M0-2Q${N(w*0.8)} ${N(-l*0.36)} ${N(w*0.5)} ${N(-l*0.68)}Q${N(w*0.25)} ${N(-l*0.88)} 0 ${N(-l*0.96)}Z`,c.d,0,0,op(0.55))+P(`M0-4V${N(-l*0.86)}M0 ${N(-l*0.34)}L${N(-w*0.45)} ${N(-l*0.5)}M0 ${N(-l*0.34)}L${N(w*0.45)} ${N(-l*0.5)}M0 ${N(-l*0.56)}L${N(-w*0.35)} ${N(-l*0.7)}M0 ${N(-l*0.56)}L${N(w*0.35)} ${N(-l*0.7)}`,0,c.l,1.5)+`</g>`;
const G2={l:'#9CC98A',m:'#7DB072',d:'#558A52'};
const pot=sh(30,9)+E(0,-3,22,4.5,W.d,OL,2.6)+P('M-23-31L-18-6Q-17-1-11-1H11Q17-1 18-6L23-31Z',W.m,OL,3)
 +P('M-21.5-26L-18.5-10H18.5L21.5-26Z',CR.m,OL,2)+P('M-21-23H21M-19-12.5H19',0,PK.m,2.4)+vs(-16.5,18,-20,PK.d,1.8)+P('M10-29L8-2H11Q16-2 17-6L22-29Z',W.d,0,0,op(0.35))
 +P('M-27-37V-31A27 7 0 0 0 27-31V-37Z',W.m,OL,3)+P('M12-31Q24-32 26-36V-31Q24-27 12-25Z',W.d,0,0,op(0.6))+E(0,-37,27,8,W.l,OL,3)+E(0,-36.5,21,5.4,'#6E4838')+P('M-24-33Q-18-29-8-28.5',0,'#FFFFFF',2,op(0.5))
 +leaf(-3,-37,-52,33,9,G2)+leaf(3,-37,54,33,9,G2)+leaf(1,-37,3,49,10.5,G2)+leaf(-3,-36,-27,43,10,GR)+leaf(4,-36,29,41,10,GR)+leaf(0,-34,-2,25,8,GR)
 +P('M-14-33Q-8-31 0-31.5Q9-31 15-33',0,'#8E6250',2.5);
// 탁자: 도톰한 상판, 레이스 받침, 김 나는 찻잔, 뜨던 조각과 실뭉치
const table=(()=>{const y=-52,h=32;let sc='',i;for(i=0;i<=8;i++)sc+=C(-20+i*5,-30.5,2.9,CR.l,OL,1.6);
 return sh(42,10)+P('M-31-26V-10M31-26V-10',0,OL,8)+P('M-31-26V-10M31-26V-10',0,'#8E5E40',4)+P('M-31-13H31',0,OL,7)+P('M-31-13H31',0,W.d,3.2)
 +P('M-34-22V-3M34-22V-3',0,OL,10)+P('M-34-22V-3M34-22V-3',0,W.m,5.5)+P('M-32.5-20V-3M35.5-20V-3',0,W.d,2.4)
 +P(rr(-40,y,80,h,6),W.m,OL,3)+P(`M-34 ${y}H34Q40 ${y} 40 ${y+6}V-31H-40V${y+6}Q-40 ${y} -34 ${y}Z`,W.l)+P('M31-31H40V-26Q40-20 34-20H31Z',W.d,0,0,op(0.55))+P('M-40-24H40Q39-20 34-20H-34Q-39-20-40-24Z',W.d,0,0,op(0.55))
 +P('M-34-41Q-26-43-20-41M18-47Q26-49 34-47M20-35Q28-36 35-35',0,W.m,1.6)+P('M-39-31H39',0,W.d,2)+P('M-35-49H8',0,'#FFFFFF',2.4,op(0.5))+P('M-24-25H-10M6-26H22',0,W.d,1.6,op(0.7))+P(rr(-40,y,80,h,6),0,OL,3)
 // 레이스 받침이 앞으로 흘러내린다
 +sc+P('M-23-31L-15-48.5H15L23-31Z',CR.l,OL,2)+P('M-19-33L-12.5-46H12.5L19-33Z',0,PK.m,1.4)+P('M-22-31H22',0,CR.l,2)
 +P([-15,-10,-5,0,5,10,15].map(x=>`M${x}-30.5h0.1`).join(''),0,PK.d,1.8)
 // 찻잔
 +E(2,-39,14,4.6,'#4D2F45',0,0,op(0.18))+E(0,-41,13.5,4.8,PK.l,OL,2.3)+P('M8.5-53Q17-53 15.5-47.5Q14-44 7-44.5',0,OL,2.6)+P('M-9.5-56Q-9.5-43-3-41.5H3Q9.5-43 9.5-56Z',CR.m,OL,2.5)+P('M4-54Q5-45 1-42H3Q8.5-44 8.5-54Z',CR.d,0,0,op(0.8))+P('M-5-48.5l2 2.5l2-2.5l2 2.5l2-2.5',0,PK.m,1.7)
 +E(0,-56,9.5,3.4,'#B97848',OL,2.4)+E(-2.5,-56.6,3.4,1,'#E9B98A')+P('M-3-63Q-6-66.5-3-70M3-62Q6-66 3-70.5',0,'#FFFFFF',2.2,op(0.85))
 // 실뭉치와 바늘
 +ball(-29,-42,7,YE.m,YE.d)+P('M-24-37Q-20-34-26-33Q-34-32-33-25Q-32-20-35-17',0,OL,3.4)+P('M-24-37Q-20-34-26-33Q-34-32-33-25Q-32-20-35-17',0,YE.m,1.7)
 // 뜨던 조각
 +P('M21-45L35-46L36-35L23-34Z',BL.m,OL,2)+vs(24,37,-42,BL.d,1.4)+P('M20-46L37-47.5',0,OL,3.6)+P('M20-46L37-47.5',0,CR.l,1.6)+C(37,-47.5,1.8,PK.m,OL,1.3)})();
return{K,isNight,sqShell,sqShellFront,trim,spot,F:{cushion,table,pot}}})();
