// 뜨숲 '내 방' 벽 액자. room_art.js와 같은 그림체(굵은 자주 외곽선, 빛은 왼쪽 위). 쓰는 요소는 path, circle, ellipse, g 뿐.
// 좌표는 town.js의 sqWk와 같다: 가운데 (0,0), 틀 바깥 약 ±70, 걸이 끈과 못은 위로 y -86까지. 안에 들어갈 작품(inner)은 ±60 좌표 그림이고 0.8배로 넣는다.
// FA.frameArt(kind, inner) -> SVG 문자열. kind: 'wip'(뜨는 중, 나무) 'done'(완성, 금빛) 'lace'(레이스 테두리) 'empty'(빈 자리 못과 자국)
const FA=(()=>{
const OL='#5A3650',N=v=>Number.isInteger(v)?''+v:(+v.toFixed(2))+'',
 P=(d,f,s,w,x='')=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${N(w||3)}" stroke-linejoin="round" stroke-linecap="round"`:''}${x}/>`,
 C=(cx,cy,r,f,s,w,x='')=>`<circle cx="${N(cx)}" cy="${N(cy)}" r="${N(r)}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${N(w||3)}"`:''}${x}/>`,
 E=(cx,cy,rx,ry,f,s,w,x='')=>`<ellipse cx="${N(cx)}" cy="${N(cy)}" rx="${N(rx)}" ry="${N(ry)}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${N(w||3)}"`:''}${x}/>`,
 op=v=>` opacity="${N(v)}"`,R=(a,b,c,d)=>`M${N(a)} ${N(b)}H${N(c)}V${N(d)}H${N(a)}Z`,
 SH='#4D2F45';
// 틀 치수: 바깥 X·Y, 틀 폭 TW, 여백지 폭 MW
const X=69,Y=71,TW=13,MW=6,IX=X-TW,IY=Y-TW,OX=IX-MW,OY=IY-MW;
// 걸이: 못 + 끈(틀 뒤에서 올라온다) + 못 그림자
const hang=(cord)=>P(`M-32 ${-Y+2}L0-84L32 ${-Y+2}`,0,OL,5)+P(`M-32 ${-Y+2}L0-84L32 ${-Y+2}`,0,cord,2.4)+C(1.5,-83,4.6,SH,0,0,op(0.25))+C(0,-85,4.4,'#D9DBE4',OL,2)+C(-1.2,-86.2,1.4,'#FFFFFF',0,0,op(0.9));
// 벽에 지는 그림자: 오른쪽 아래로, 두 겹(넓은 옅은 그늘 + 가까운 진한 그늘)
const wallSh=(g=0)=>P(R(-X+7-g,-Y+8-g,X+9+g,Y+10+g),SH,0,0,op(0.16))+P(R(-X+4,-Y+5,X+5,Y+6),SH,0,0,op(0.2));
// 네 틀을 사다리꼴로: 위(밝음) 왼(조금 밝음) 오른(어두움) 아래(가장 어두움) + 모서리 이음선
const rails=(c)=>P(R(-X,-Y,X,Y),c.m,OL,6)
 +P(`M${-X} ${-Y}H${X}L${IX} ${-IY}H${-IX}Z`,c.l)+P(`M${-X} ${-Y}L${-IX} ${-IY}V${IY}L${-X} ${Y}Z`,c.ml)
 +P(`M${X} ${-Y}L${IX} ${-IY}V${IY}L${X} ${Y}Z`,c.d)+P(`M${-X} ${Y}L${-IX} ${IY}H${IX}L${X} ${Y}Z`,c.dd)
 +P(`M${-X} ${-Y}L${-IX} ${-IY}M${X} ${-Y}L${IX} ${-IY}M${-X} ${Y}L${-IX} ${IY}M${X} ${Y}L${IX} ${IY}`,0,c.j,1.8,op(0.85))
 +P(`M${-X+4} ${-Y+3.5}H${X-22}`,0,'#FFFFFF',2.4,op(0.5))+P(R(-X,-Y,X,Y),0,OL,6);
// 안쪽: 턱(어두운 홈) -> 여백지 -> 바탕 -> 여백지 단면(위·왼 그늘, 아래·오른 빛) -> 턱이 드리우는 그늘
const inside=(mat,back,weave,lip)=>P(R(-IX,-IY,IX,IY),lip,OL,2.2)+P(R(-IX+2,-IY+2,IX-2,IY-2),mat)
 +P(R(-OX,-OY,OX,OY),back)+weave
 +P(`M${-OX} ${OY}V${-OY}H${OX}`,0,SH,2.6,op(0.3))+P(`M${OX} ${-OY}V${OY}H${-OX}`,0,'#FFFFFF',2.2,op(0.85))
 +P(R(-IX+2,-IY+2,IX-2,-IY+6.5),SH,0,0,op(0.2))+P(R(-IX+2,-IY+2,-IX+5.5,IY-2),SH,0,0,op(0.14))
 +P(R(-OX+1.3,-OY+1.3,OX,-OY+6),SH,0,0,op(0.13))+P(R(-OX+1.3,-OY+1.3,-OX+5,OY),SH,0,0,op(0.1));
// 작품 밑 그늘 + 작품(0.8배)
const art=(inner)=>E(2,39,33,5.5,SH,0,0,op(0.16))+`<g transform="scale(0.8)">${inner||''}</g>`;
// 유리 반사: 왼쪽 위 비스듬한 빛 두 줄 + 오른쪽 아래 작은 빛
const glass=P(`M${-OX+2} -22L-20 ${-OY+2}H-8L${-OX+2} -8Z`,'#FFFFFF',0,0,op(0.3))+P(`M${-OX+2} 0L2 ${-OY+2}H8L${-OX+2} 7Z`,'#FFFFFF',0,0,op(0.18))+P(`M${OX-2} 30L30 ${OY-2}H36L${OX-2} 36Z`,'#FFFFFF',0,0,op(0.14));
// 이름표 빈 판: 아래 틀 가운데. 글은 앱이 넣는다(가운데 (0,64.5), 폭 30 높이 9)
const plate=(f,s)=>P('M-15.5 61.2H17.5V70.8H-15.5Z',SH,0,0,op(0.25))+P('M-15 60Q-17 60-17 62V67Q-17 69-15 69H15Q17 69 17 67V62Q17 60 15 60Z',f,s,1.6)+C(-13.6,64.5,0.9,s)+C(13.6,64.5,0.9,s);
// ── 뜨는 중: 나무 액자. 나뭇결·옹이, 유리 없음, 오른쪽 아래에 실뭉치와 코바늘, 실 한 가닥이 작품 쪽으로
const WD={l:'#E8BC90',ml:'#DBAA7C',m:'#CF9868',d:'#B07C54',dd:'#9A6A47',j:'#7F5A3E'};
const grain=P(`M-52 ${-Y+6}Q-30 ${-Y+4}-8 ${-Y+6.5}M6 ${-Y+9}Q24 ${-Y+7}44 ${-Y+9}M-44 ${Y-5}Q-20 ${Y-7.5}0 ${Y-5}M26 ${Y-8}Q38 ${Y-9.5}50 ${Y-8}`,0,'#8A5A3C',1.5,op(0.55))
 +P(`M${-X+5}-46Q${-X+3.5}-26 ${-X+5.5}-6M${-X+8.5} 10Q${-X+7} 28 ${-X+8.5} 44M${X-5.5}-40Q${X-7}-22 ${X-5}-4M${X-8.5} 12Q${X-7} 30 ${X-8.5} 46`,0,'#8A5A3C',1.5,op(0.55))
 +E(28,-Y+6,3.4,1.9,0,'#8A5A3C',1.3,op(0.6))+E(-X+6.5,26,1.8,3.2,0,'#8A5A3C',1.3,op(0.6));
const linen=(c)=>{let d='';for(let y=-OY+9;y<OY;y+=12)d+=`M${-OX+3} ${y}H${OX-3}`;for(let x=-OX+9;x<OX;x+=12)d+=`M${x} ${-OY+3}V${OY-3}`;return P(d,0,c,1.1,op(0.5))};
const yarnBall=(x,y,r,c,d)=>E(x+2,y+r-1,r*0.95,3.2,SH,0,0,op(0.25))+C(x,y,r,c,OL,2.4)+P(`M${N(x-r*0.7)} ${N(y+r*0.1)}Q${N(x)} ${N(y-r*0.7)} ${N(x+r*0.75)} ${N(y-r*0.15)}M${N(x-r*0.45)} ${N(y+r*0.6)}Q${N(x+r*0.1)} ${N(y-r*0.1)} ${N(x+r*0.8)} ${N(y+r*0.3)}`,0,d,1.8)+E(x-r*0.35,y-r*0.45,r*0.3,r*0.2,'#FFFFFF',0,0,op(0.6));
const wip=(inner)=>wallSh()+hang('#C9A27A')+rails(WD)+grain+inside('#FFFDF8','#E6CFAE',linen('#D2B48C'),'#6E4A34')+art(inner)
 +plate('#FFF3E0','#7F5A3E')
 +P('M40 46Q52 40 50 56',0,OL,4.6)+P('M40 46Q52 40 50 56',0,'#EE9AAB',2.4)
 +P('M36 80L66 46',0,OL,6.4)+P('M36 80L66 46',0,'#B9A6E0',3.6)+P('M66 46q4-5 0-7',0,OL,2.2)
 +yarnBall(54,63,11.5,'#EE9AAB','#D0708A');
// ── 완성: 금빛 액자. 홈 두 줄, 모서리 장식, 유리 반사, 오른쪽 위에 완성 리본
const GD={l:'#FBE6A6',ml:'#F6D27A',m:'#F2C25B',d:'#D69C36',dd:'#BC8527',j:'#A9762A'};
const bead=P(R(-X+4.5,-Y+4.5,X-4.5,Y-4.5),0,'#FFF6CF',1.6,op(0.9))+P(R(-X+7,-Y+7,X-7,Y-7),0,'#A9762A',1.4,op(0.7))
 +[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>P(`M${a*(X-6.5)} ${b*(Y-13)}Q${a*(X-6.5)} ${b*(Y-6.5)} ${a*(X-13)} ${b*(Y-6.5)}`,0,'#A9762A',1.6,op(0.8))+C(a*(X-6.5),b*(Y-6.5),3.4,'#FFF1B8','#A9762A',1.4)).join('');
const rosette=(x,y)=>P(`M${x-6} ${y+7}L${x-9} ${y+25}L${x-3} ${y+20}L${x+1} ${y+26}L${x+1} ${y+8}Z`,'#D0708A',OL,2)+P(`M${x+2} ${y+8}L${x+4} ${y+26}L${x+8} ${y+20}L${x+13} ${y+23}L${x+8} ${y+6}Z`,'#EE9AAB',OL,2)
 +[0,45,90,135,180,225,270,315].map(a=>{const q=a*Math.PI/180;return C(x+Math.cos(q)*9.5,y+Math.sin(q)*9.5,4.6,'#EE9AAB',OL,1.8)}).join('')
 +C(x,y,9.5,'#F7C0CA',OL,2)+C(x,y,6,'#FFFDF8','#D0708A',1.4)
 +P(`M${x} ${y-4.2}L${x+1.3} ${y-1.4}L${x+4.3} ${y-1.1}L${x+2} ${y+0.9}L${x+2.7} ${y+3.9}L${x} ${y+2.3}L${x-2.7} ${y+3.9}L${x-2} ${y+0.9}L${x-4.3} ${y-1.1}L${x-1.3} ${y-1.4}Z`,'#F2C25B','#A9762A',0.9);
const done=(inner)=>wallSh(1)+hang('#E9C46A')+rails(GD)+bead+inside('#FFFDF8','#CFE0D6','','#8A6420')
 +P(R(-OX-2.6,-OY-2.6,OX+2.6,OY+2.6),0,'#D69C36',1.3)+art(inner)+glass+plate('#FBE6A6','#A9762A')+rosette(56,-58);
// ── 레이스: 분홍 천 틀에 흰 코바늘 부채꼴 테두리, 바늘땀, 위에 리본
const scallop=(()=>{let s='';const nx=8,ny=8,st=(2*X-10)/nx,sy=(2*Y-10)/ny,one=(x,y)=>C(x,y,9,'#FFFDF8',OL,2.2)+C(x,y,3,'#F3B7C4')+C(x-2.6,y-3.2,1.5,'#FFFFFF');
 for(let i=0;i<=nx;i++){s+=one(-X+5+i*st,-Y+1)+one(-X+5+i*st,Y-1)}for(let i=1;i<ny;i++){s+=one(-X+1,-Y+5+i*sy)+one(X-1,-Y+5+i*sy)}return s})();
const stitch=(()=>{let d='';for(let x=-X+12;x<X-14;x+=9)d+=`M${x} ${-Y+9.5}h5M${x} ${Y-9.5}h5`;for(let y=-Y+15;y<Y-16;y+=9)d+=`M${-X+9.5} ${y}v5M${X-9.5} ${y}v5`;return P(d,0,'#FFFDF8',1.8)})();
const bow=P('M0-70Q-20-86-22-70Q-22-58 0-66Z','#EE9AAB',OL,2.2)+P('M0-70Q20-86 22-70Q22-58 0-66Z','#EE9AAB',OL,2.2)+P('M-3-65L-9-52L-3-55L0-60Z','#D0708A',OL,1.8)+P('M3-65L9-52L3-55L0-60Z','#D0708A',OL,1.8)+C(0,-68,4.4,'#F7C0CA',OL,2);
const LC={l:'#FBD3DA',m:'#F3B1BF',d:'#E596A8',dd:'#DB8399'};
const lace=(inner)=>wallSh(3)+hang('#F7C0CA')+scallop+P(R(-X+5,-Y+5,X-5,Y-5),LC.m,OL,3.4)
 +P(`M${-X+5} ${-Y+5}H${X-5}L${IX} ${-IY}H${-IX}Z`,LC.l)+P(`M${X-5} ${-Y+5}L${IX} ${-IY}V${IY}L${X-5} ${Y-5}Z`,LC.d)+P(`M${-X+5} ${Y-5}L${-IX} ${IY}H${IX}L${X-5} ${Y-5}Z`,LC.dd)
 +P(R(-X+5,-Y+5,X-5,Y-5),0,OL,3.4)+stitch+inside('#FFFDF8','#DDD6E8','','#B8607A')+art(inner)+glass
 +plate('#FFFDF8','#D0708A')+bow;
// ── 빈 자리: 못 하나, 예전 액자가 있던 듯한 옅은 자국과 모서리 표시, 가운데 더하기
const empty=()=>P(R(-58,-56,58,60),'#FFFFFF',0,0,op(0.2))+P(R(-58,-56,58,60),0,'#FFFFFF',2,op(0.5))
 +P('M-58-40V-56H-42M42-56H58V-40M58 44V60H42M-42 60H-58V44',0,OL,2.6,op(0.35))
 +P('M0-10V14M-12 2H12',0,OL,3,op(0.28))
 +E(2.5,-64,5,3.4,SH,0,0,op(0.25))+C(0,-67,5,'#D9DBE4',OL,2.2)+C(-1.4,-68.4,1.6,'#FFFFFF',0,0,op(0.9));
const K={wip,done,lace,empty};
return{frameArt:(kind,inner)=>(K[kind]||wip)(inner),KINDS:[['wip','뜨는 중 · 나무'],['done','완성 · 금빛'],['lace','레이스 테두리'],['empty','빈 자리']],PLATE:{x:0,y:64.5,w:30,h:9},INNER_SCALE:0.8}})();
