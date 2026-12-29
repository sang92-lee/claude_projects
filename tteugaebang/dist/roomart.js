// 내 방 그림(디자인팀). 원본은 design/room
var RMB=(()=>{
const OL='#5B3A4E',N=v=>(+(+v).toFixed(2))+'',lw=w=>w==3?2.4:w==2.5?2.1:(w||2.4),
 hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mx=(a,b,t)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')},
 op=v=>` opacity="${N(v)}"`,
 P=(d,f,s,w,x='')=>`<path d="${d}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${N(lw(w))}" stroke-linejoin="round" stroke-linecap="round"`:''}${x}/>`,
 E=(cx,cy,rx,ry,f,s,w,x='')=>`<ellipse cx="${N(cx)}" cy="${N(cy)}" rx="${N(rx)}" ry="${N(ry)}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${N(lw(w))}"`:''}${x}/>`,
 C=(cx,cy,r,f,s,w,x='')=>`<circle cx="${N(cx)}" cy="${N(cy)}" r="${N(r)}" fill="${f||'none'}"${s?` stroke="${s}" stroke-width="${N(lw(w))}"`:''}${x}/>`,
 G=(x,y,k,s)=>`<g transform="translate(${N(x)} ${N(y)}) scale(${N(k)})">${s}</g>`,
 q=(a,b,c,d)=>`M${N(a)} ${N(b)}H${N(c)}V${N(d)}H${N(a)}Z`,
 rr=(x,y,w,h,r)=>`M${N(x+r)} ${N(y)}H${N(x+w-r)}Q${N(x+w)} ${N(y)} ${N(x+w)} ${N(y+r)}V${N(y+h-r)}Q${N(x+w)} ${N(y+h)} ${N(x+w-r)} ${N(y+h)}H${N(x+r)}Q${N(x)} ${N(y+h)} ${N(x)} ${N(y+h-r)}V${N(y+r)}Q${N(x)} ${N(y)} ${N(x+r)} ${N(y)}Z`,
 pt=(x,y)=>`M${N(x)} ${N(y)}h0.1`,
 star=(x,y,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,z=i%2?r*0.5:r;d+=(i?'L':'M')+N(x+Math.cos(a)*z)+' '+N(y+Math.sin(a)*z)}return d+'Z'},
 glow=(x,y,rx,ry,c,o,n=20)=>{let s='';for(let i=0;i<n;i++)s+=E(x,y,rx*(1-i/n),ry*(1-i/n),c,0,0,op(o));return s},
 sh=(rx,ry=9,cx=5,cy=-1)=>E(cx+5,cy+1,rx*1.1,ry*1.12,'#7A4A55',0,0,op(0.13))+E(cx-2,cy,rx*0.96,ry*0.78,'#6B3F4C',0,0,op(0.24)),
 box=(w,h,d,top,front,dark,r=5,x0=0,y0=0)=>{const x=x0-w/2,y=y0-h-d;return P(rr(x,y,w,h+d,r),front)+P(`M${N(x+r)} ${N(y)}H${N(x+w-r)}Q${N(x+w)} ${N(y)} ${N(x+w)} ${N(y+r)}V${N(y+d)}H${N(x)}V${N(y+r)}Q${N(x)} ${N(y)} ${N(x+r)} ${N(y)}Z`,top)
  +P(`M${N(x+w-9)} ${N(y+d)}H${N(x+w)}V${N(y0-r)}Q${N(x+w)} ${N(y0)} ${N(x+w-r)} ${N(y0)}H${N(x+w-9)}Z`,dark,0,0,op(0.450))+P(`M${N(x)} ${N(y0-6)}H${N(x+w)}V${N(y0-r)}Q${N(x+w)} ${N(y0)} ${N(x+w-r)} ${N(y0)}H${N(x+r)}Q${N(x)} ${N(y0)} ${N(x)} ${N(y0-r)}Z`,dark,0,0,op(0.400))
  +P(`M${N(x+1)} ${N(y+d)}H${N(x+w-1)}`,0,dark,2)+P(`M${N(x+5)} ${N(y+3.5)}H${N(x+w*0.550)}`,0,'#FFFFFF',2.5,op(0.450))+P(rr(x,y,w,h+d,r),0,OL,3)},
 ball=(x,y,r,c,d)=>C(x,y,r,c,OL,2.5)+P(`M${N(x-r*0.700)} ${N(y+r*0.100)}Q${N(x)} ${N(y-r*0.700)} ${N(x+r*0.750)} ${N(y-r*0.150)}M${N(x-r*0.450)} ${N(y+r*0.600)}Q${N(x+r*0.100)} ${N(y-r*0.100)} ${N(x+r*0.800)} ${N(y+r*0.300)}`,0,d,2)+E(x-r*0.350,y-r*0.450,r*0.300,r*0.200,'#FFFFFF',0,0,op(0.550));
const W={l:'#EFCFAC',m:'#DDAE84',d:'#BD8860'},PK={l:'#F8CBD0',m:'#E8909F',d:'#C24D6B'},YE={l:'#FBE7BF',m:'#F0C98B',d:'#D9A562'},BL={l:'#D5E4E6',m:'#A3C2CB',d:'#7BA1AE'},GR={l:'#C9DDB4',m:'#9FC092',d:'#77A074'},CR={l:'#FFFDF8',m:'#FFF3E4',d:'#EAD6C0'};
const K={W:320,H:412,FLOOR_Y:186,
 WALK:{x0:18,x1:302,y0:202,y1:390},
 ITEM_AREA:{x0:18,x1:302,y0:206,y1:394},
 EXIT:{x0:126,x1:194,y:390,out:414,mat:[160,388]},
 DOOR:{x:276,x0:250,x1:302,y0:88,y1:186,stand:[276,204]},
 WINDOW:{x:44,y:75,x0:17,x1:71,y0:38,y1:118},
 SLOT:[{x:122,y:74,k:0.58},{x:207,y:82,k:0.44}],
 WALL_AREA:{x0:80,x1:240,y0:22,y1:140},
 WALL_K:0.95,ITEM_K:{2:1.2,3:1.12,4:1,5:0.88},
 HERO_W:0.24};
const HK=K.HERO_W*320/140;
const PAPER=[
 c=>{let d='';for(let x=24;x<300;x+=32)d+=q(x,0,x+16,176);return P(d,c.b,0,0,op(0.45))},
 c=>{let a='',b='',i,j;for(j=0;j<6;j++)for(i=0;i<11;i++){const x=26+i*28+(j%2?14:0),y=20+j*28;if(x>304)continue;if((i+j)%3==1)b+=pt(x,y);else a+=pt(x,y)}return P(a,0,c.a,9)+P(b,0,c.b,9)},
 c=>{let p='',e='',l='',t='',i,j;for(j=0;j<5;j++)for(i=0;i<8;i++){const x=30+i*38+(j%2?19:0),y=22+j*34;if(x>300)continue;for(let k=0;k<5;k++){const z=-Math.PI/2+k*Math.PI*0.4;p+=pt(x+Math.cos(z)*4,y+Math.sin(z)*4)}e+=pt(x,y);l+=`M${x} ${y+7}q-1 5 0 9M${x} ${y+13}q-6 0-7-5M${x} ${y+13}q6 0 7-5`;if(x<284)t+=pt(x+19,y+3)}return P(l,0,c.g,2)+P(p,0,c.a2,5.4)+P(e,0,c.y,3.6)+P(t,0,c.a,3)},
 c=>{let s='',h='',i,j,p='',r='',m='';s='M12 0H308V22';for(i=0;i<16;i++)s+='q-9.25 19-18.5 0';s+='Z';for(i=0;i<16;i++){const x=21.25+i*18.5;h+=pt(x,23);r+=pt(x-5,15)+pt(x+5,15);m+=pt(x,36)}
  for(j=0;j<3;j++)for(i=0;i<7;i++){const x=42+i*44+(j%2?22:0),y=64+j*38;if(x>296)continue;for(let k=0;k<8;k++){const z=k*Math.PI/4;p+=pt(x+Math.cos(z)*8,y+Math.sin(z)*8)}h+=pt(x,y)}
  return P(s,c.b,0,0,op(0.85))+P(m,0,c.b,3.4,op(0.85))+P(p,0,c.b,6.4)+P(h,0,c.a,5)+P(r,0,c.a,2.6)},
 c=>{const B=[[34,24,6],[70,20,4],[98,44,5],[150,18,4.6],[176,40,6],[232,22,5],[262,50,4.4],[292,26,5.6],[30,130,5],[84,140,6],[118,150,4],[166,134,5],[196,152,5.6],[236,130,4.4],[292,74,4.4],[172,96,4]];let s='',v='';for(const b of B)s+=star(...b);
  for(let j=0;j<8;j++)for(let i=0;i<11;i++){const x=22+i*27+(j%2?13:0),y=16+j*20;if(x<302&&!B.some(b=>Math.hypot(b[0]-x,b[1]-y)<13))v+=`M${x-2.5} ${y}l2.5 3l2.5-3`}
  return P(v,0,c.a,1.6)+P(s,c.y,c.y,1.6)+P('M208 46A11 11 0 1 0 219 60A9.5 9.5 0 0 1 208 46Z',c.y,c.y,1.6)},
 c=>{let a='',b='',i,j;for(j=0;j<13;j++)for(i=-1;i<9;i++){const x=12+i*37+(j%2?18.5:0),x0=Math.max(12,x+1.2),x1=Math.min(308,x+35.8),y=j*13.6;if(x1-x0<5)continue;const p=rr(x0,y+1.2,x1-x0,11.2,2.6);if((i*7+j*5+i*j*3+22)%6==1)b+=p;else a+=p}return P(q(12,0,308,176),c.b,0,0,op(0.55))+P(a,c.br)+P(b,c.br2)}];
function shell(o={}){
 const{w=320,h=412,wp=0,night=0,fl=0,win=1,door=1}=o,nt=!!night;
 let base=o.wall?mx('#F9E3D7',o.wall,0.5):'#F9E3D7';if(wp==4)base=mx(base,'#9FA3CC',nt?0.6:0.5);if(wp==5)base=mx(base,'#E9BBA4',0.35);
 const nc='#5E4672',wl=nt?mx(base,nc,0.44):base,ft=['#EBC8AE','#F0D3BF','#E3D6D3','#C9D6AE'][fl]||'#EBC8AE',fr=nt?mx(ft,'#6A4468',0.38):ft,ld=nt?'#3E3160':'#A9615C',lt=nt?'#FFE3BD':'#FFFFFF',
  tone=(c,a)=>mx(wl,c,a),pc={a:tone(nt?'#3E3160':'#D08C88',nt?0.2:0.22),a2:tone('#E8909F',nt?0.3:0.3),b:tone(lt,nt?0.13:0.6),g:tone('#8FB187',nt?0.3:0.45),y:tone(wp==4?'#FFE9B0':'#EDBE74',wp==4?(nt?0.7:0.75):0.5),br:tone(nt?'#8A5568':'#D9977D',nt?0.28:0.3),br2:tone(nt?'#A9606A':'#CF8069',nt?0.42:0.42)},
  trimC=nt?mx('#FFF6EC',nc,0.36):'#FFF9F1',trimD=mx(trimC,ld,0.2),k=y=>1+(y-186)/226*0.25,fx=(x,y)=>160+(x-160)*k(y);
 let s=P(q(0,0,320,412),wl),d='',i,j;
 s+=(PAPER[wp]||PAPER[0])(pc);
 s+=nt?glow(150,110,190,150,'#FFC9A0',0.035,8):glow(70,70,230,170,'#FFF9F2',0.07,10);
 for(const[y,a]of[[7,0.09],[13,0.06],[21,0.04]])s+=P(q(0,0,320,y),ld,0,0,op(a));
 s+=P('M0 0H12V186L0 259Z',mx(wl,ld,0.13))+P('M320 0H308V186L320 259Z',mx(wl,nt?ld:'#FFF6EA',nt?0.08:0.35))+P(q(12,0,17,176),ld,0,0,op(0.06))+P(q(12,0,24,176),ld,0,0,op(0.04))+P(q(303,0,308,176),ld,0,0,op(0.05));
 s+=P('M12 186H308L320 259V412H0V259Z',fr);
 const fd=mx(fr,ld,0.2),fL=mx(fr,lt,nt?0.12:0.3),cell=(a,b,y1,y2)=>`M${N(fx(a,y1))} ${y1}H${N(fx(b,y1))}L${N(fx(b,y2))} ${y2}H${N(fx(a,y2))}Z`,bw=296/12;
 if(fl==0){let l='',m='';for(i=0;i<12;i++){const a=12+i*bw;if(i)d+=`M${N(a)} 186L${N(fx(a,412))} 412`;if(i%3==1)l+=cell(a,a+bw,186,412);if(i%4==3)m+=cell(a,a+bw,186,412);for(const y of[[238,330],[212,292,376],[262,352]][i%3])d+=`M${N(fx(a,y))} ${y}H${N(fx(a+bw,y))}`}
  s+=P(l,fL,0,0,op(0.4))+P(m,fd,0,0,op(0.14))+P(d,0,fd,1.3,op(0.6))}
 else if(fl<3){const Y=[186,214,245,280,319,362,412];let a='';for(j=0;j<6;j++)for(i=0;i<8;i++)if((i+j)%2)a+=cell(12+i*37,49+i*37,Y[j],Y[j+1]);s+=P(a,fl==1?mx(fr,'#D98B8B',nt?0.14:0.2):fL,0,0,op(fl==1?0.8:0.7));for(i=1;i<8;i++)d+=`M${12+i*37} 186L${N(fx(12+i*37,412))} 412`;for(j=1;j<6;j++)d+=`M0 ${Y[j]}H320`;s+=P(d,0,fl==1?fL:fd,1.4,op(fl==1?0.5:0.55))}
 else{let a='';for(j=0;j<9;j++)for(i=0;i<11;i++)d+=`M${N(8+i*30+(j%2?15:0))} ${204+j*24}l3-6l3 6`;for(j=0;j<4;j++)for(i=0;i<5;i++)a+=pt(34+i*66+(j%2?30:0),216+j*52);s+=P(d,0,mx(fr,'#5E8B5A',0.4),1.8,op(0.55))+P(a,0,fL,4)}
 s+=nt?glow(160,330,200,110,'#FFC4A0',0.035,7):glow(170,340,210,120,'#FFF1E8',0.05,8);
 for(const[y,a]of[[7,0.13],[14,0.08],[24,0.06],[38,0.04]])s+=P(`M12 186H308L${N(fx(308,186+y))} ${186+y}H${N(fx(12,186+y))}Z`,ld,0,0,op(a));
 s+=P('M12 186L0 259V300L26 186Z',ld,0,0,op(0.07));
 s+=P('M12 174L0 246V259L12 186Z',mx(trimC,ld,0.14))+P('M308 174L320 246V259L308 186Z',mx(trimC,ld,0.05))+P(q(12,172,308,174),ld,0,0,op(0.1))+P(q(12,174,308,186),trimC)+P(q(12,174,308,176.6),mx(trimC,'#FFFFFF',0.6))+P(q(12,176.6,308,178),trimD)+P(q(12,184.4,308,186),mx(trimC,ld,0.36));
 if(win){const A=(x0,x1,y0,y1)=>{const r=(x1-x0)/2;return`M${N(x0)} ${y1}V${N(y0+r)}Q${N(x0)} ${N(y0)} ${N(x0+r)} ${N(y0)}Q${N(x1)} ${N(y0)} ${N(x1)} ${N(y0+r)}V${y1}Z`};
  s+=`<g transform="translate(5 6)">${P(A(21,67,40,112)+q(16,110,72,118),ld,0,0,op(0.13))}</g>`+(nt?glow(44,78,58,64,'#C9CFF5',0.03,6):'')
   +P(A(22.4,68.4,41.4,112),trimD)+P(A(20,66,39,112),trimC)+P(A(25,61.5,44.5,110),mx(trimC,ld,0.34))+P(A(28,61.5,47.5,110),nt?'#454A86':'#CBE3EA');
  s+=nt?P('M28 110V88Q38 80 46 87Q54 80 61.5 86V110Z','#36506A')+P('M33 98L39 92.5L45 98ZM48 99.500L53.500 94.500L59 99.500Z'.replace(/\.500/g,'.5'),'#B0657C')+P(q(34.500,98,43.500,110)+q(49.500,99.500,57.500,110),'#665078')+P(q(37,101,41,106)+q(51.500,102,55.500,106.500),'#FFD98A')+C(39,103.5,6,'#FFD98A',0,0,op(0.2))+C(53.5,104,6,'#FFD98A',0,0,op(0.2))+C(52,60,8,'#FFF0C0',0,0,op(0.18))+P('M52 54.500A5.500 5.500 0 1 0 57 62A5 5 0 0 1 52 54.500Z','#FFF0BE')+P(pt(35,62)+pt(38,73)+pt(57,76)+pt(41,55),0,'#FFF6D8',1.8)
   :P('M28 80Q40 74 61.5 82V110H28Z','#DCEEDD',0,0,op(0.7))+P('M28 110V93Q38 84 47 92Q55 87 61.5 91V110Z','#A9CBA0')+P('M28 110V101Q44 95 61.5 103V110Z','#94BC90')+C(53,62,5,'#FFF3C8')+P('M32 72q1-5 5-3q4-4 6 1q4 0 3 3H32Z','#FFFFFF',0,0,op(0.85));
  s+=P('M44.7 46V110M27 78H62',0,mx(trimC,ld,0.25),4)+P('M44 46V110M27 77.300H62'.replace('.300','.3'),0,trimC,3)
   +P('M16.500 110H72.500V116Q72.500 119 69.500 119H19.500Q16.500 119 16.500 116Z',trimD)+P(q(16.5,109,71,113.5),mx(trimC,'#FFFFFF',0.6))+P(q(16.5,113.5,71,116.5),trimC)
   +P('M18 40Q44 34 70 40V50q-4.300 7-8.700 0q-4.300 7-8.700 0q-4.300 7-8.600 0q-4.300 7-8.700 0q-4.300 7-8.700 0q-4.300 7-8.600 0Z',nt?'#B98AA6':'#F4BFC5')+P('M20 45Q44 39 68 45',0,nt?'#D9B4C4':'#FFF3EE',2)+P('M16 39.500Q44 33.500 72 39.500',0,nt?'#8E6F72':'#DDAE84',3);
  const lc=nt?'#C9D2FF':'#FFF8DC';for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]]){const y=212+b*35,x=58+a*31+(y-212)*0.62;s+=P(`M${N(x)} ${y}h28l19 31h-29Z`,lc,0,0,op(nt?0.17:0.42))}s+=P('M48 206H126L186 290H98Z',lc,0,0,op(nt?0.06:0.13))}
 if(door){const A=(x0,x1,y0,y1)=>`M${x0} ${y1}V${y0+20}Q${x0} ${y0} ${N((x0+x1)/2)} ${y0}Q${x1} ${y0} ${x1} ${y0+20}V${y1}Z`,wd=nt?mx('#D9A27F',nc,0.3):'#D9A27F',wL=mx(wd,'#FFF0D8',0.4),wD=mx(wd,'#6B3F4C',0.35);
  s+=`<g transform="translate(5 3)">${P(A(250,302,88,183),ld,0,0,op(0.12))}</g>`+P(A(252,304,88,187),trimD)+P(A(250,302,88,187),trimC)+P(A(256,297,94,187),mx(trimC,ld,0.42))+P(A(259,297,97,187),wd)
   +P('M268.500 104V185M278 98V185M287.500 104V185',0,wD,1.3,op(0.55))+P('M260.500 185V118Q260.500 102 272 99',0,wL,1.8)+P('M259 176H297V187H259Z',wD,0,0,op(0.22))
   +C(278,122,10.5,wD)+C(278,122,8.6,nt?'#4E5390':'#D5E9E6')+(nt?P(pt(275,119)+pt(281,124),0,'#FFF6D8',1.7):P('M269.600 124Q278 118 286.400 124Q284 130.500 278 130.600Q272 130.500 269.600 124Z','#A9CBA0'))+P('M278 113.500V130.500M269.500 122H286.500',0,wL,2)
   +P('M271 144q3.500-5 7 0q3.500-5 7 0q0 5-7 10q-7-5-7-10Z','#C24D6B')+P('M278 133V141',0,wD,1.2)+C(264.5,150,3.6,wD)+C(264,149.4,2.8,'#F7DDA0')
   +P('M250 186H302L306 191H247Z',mx(trimC,ld,0.12))+P('M247 191H306V193H247Z',mx(trimC,ld,0.34))}
 const ol=nt?'#FFD9A8':'#FFF9E8';s+=P('M108 404L126 358H194L212 404Z',ol,0,0,op(nt?0.12:0.3))+P('M118 404L136 368H184L202 404Z',ol,0,0,op(nt?0.12:0.3));
 s+=P(q(106,402,214,412),nt?'#6F7F86':'#CFE0B6')+P('M138 412Q141 404 160 404Q179 404 182 412Z',nt?'#C9B7B0':'#FBEBCB')+P(q(106,400.5,214,403),mx(trimC,ld,0.12))+P(q(106,403,214,404.8),mx(trimC,ld,0.42));
 for(const[a,b]of[[0,108],[212,320]])s+=P(q(a,397,b,402),ld,0,0,op(0.12))+P(q(a,402,b,407),mx(trimC,'#FFFFFF',0.4))+P(q(a,407,b,412),mx(trimC,ld,0.24));
 s+=P(q(104,400,108,412)+q(212,400,216,412),mx(trimC,ld,0.12))+P(q(104,400,108,403)+q(212,400,216,403),trimC);
 s+='<g transform="translate(0 -5)">';
 {const mk=nt?mx('#E8909F',nc,0.22):'#E8909F',ml=nt?mx('#FFF3E4',nc,0.2):'#FFF6EA',md=mx(mk,'#7A3048',0.4);let t='';for(i=0;i<5;i++)t+=`M126 ${385+i*4.5}h-5M194 ${385+i*4.5}h5`;
  s+=P(rr(126,386,72,21,5),ld,0,0,op(0.2))+P(t,0,mx(ml,ld,0.25),2.6)+P(rr(125,383.5,70,22,5),md)+P(rr(125,381.5,70,21.5,5),mk)+P(q(132,381.5,136,403)+q(184,381.5,188,403),ml);
  let v='';for(let x=141;x<179;x+=8)for(const y of[386.5,392,397.5])v+=`M${x} ${y}l3.500 3.500l3.500-3.500`;s+=P(v,0,ml,1.8,op(0.9));
  for(const x of[208,221]){const c=nt?mx('#A3C2CB',nc,0.25):'#A3C2CB';s+=E(x+1.5,399.5,6.2,9,ld,0,0,op(0.18))+E(x,397.5,5.6,8.6,mx(c,'#4B2E42',0.3))+E(x,396.5,5.2,8,ml)+P(`M${x-5.2} 397Q${x-5.6} 405 ${x} 405Q${x+5.6} 405 ${x+5.2} 397Q${x} 392.500 ${x-5.2} 397Z`,c)+C(x,398.5,1.8,ml)}}
 s+='</g>';
 return w==320&&h==412?s:`<g transform="scale(${N(w/320)} ${N(h/412)})">${s}</g>`}
const light=(x,y,k=1.12,night=0)=>glow(x,y-56*k,night?150:84,night?126:70,night?'#FFCB8E':'#FFE6BE',night?0.065:0.05,night?14:8)+glow(x+4,y+4,night?104:60,night?38:22,night?'#FFD6A0':'#FFEBCB',night?0.065:0.06,night?9:6);
const basket=sh(40,10)+ball(-17,-40,14,PK.m,PK.d)+ball(15,-42,13,YE.m,YE.d)+ball(0,-33,13,BL.m,BL.d)
 +P('M-35-30L-29-5Q-28 0-22 0H22Q28 0 29-5L35-30Z',W.m,OL,3)+P('M16-30L14 0H22Q28 0 29-5L35-30Z',W.d,0,0,op(0.500))+P('M-32-21H32M-30-12H30M-18-29L-16-1M0-29V-1M18-29L16-1',0,W.d,2)
 +P('M-37-34V-29A37 7 0 0 0 37-29V-34',W.d,OL,3)+P('M-37-34A37 7 0 0 0 37-34',0,OL,3)+P('M-30-27L-26-8',0,'#FFFFFF',2.5,op(0.400))
 +P('M27-33Q40-30 38-18Q36-8 44-4',0,BL.m,3);
const lamp=sh(26,8)+P('M-20-8V-4A20 6 0 0 0 20-4V-8Z',W.d,OL,3)+E(0,-8,20,6,W.l,OL,3)+P('M-3-8V-46H3V-8Z',W.m,OL,2.5)+E(0,-30,32,24,YE.l,0,0,op(0.160))
 +P('M-18-78L-30-44A30 8 0 0 0 30-44L18-78Z',YE.m,OL,3)+P('M8-78L14-37Q24-39 30-44L18-78Z',YE.d,0,0,op(0.500))+E(0,-78,18,5,YE.l,OL,3)+P('M-17-70L-25-46',0,'#FFFFFF',3,op(0.550))+P('M-30-44A30 8 0 0 0 30-44',0,YE.d,2)+P('M12-40V-28',0,OL,2)+C(12,-26,2.5,PK.m,OL,1.5);
const cat=sh(38,9)+P('M26-10Q44-12 40-28Q38-36 32-32',0,OL,10)+P('M26-10Q44-12 40-28Q38-36 32-32',0,'#F0B46A',5)
 +P('M-30-2Q-36-30-10-34Q24-36 32-14Q34-2 24 0H-24Q-30 0-30-2Z','#F6C98A',OL,3)+P('M10-33Q28-30 32-14Q34-2 24 0H8Q18-14 10-33Z','#E0A45E',0,0,op(0.450))+P('M-2-34L2-27M8-34L10-27M18-31L17-25',0,'#D9924A',2.5)
 +P('M-40-36L-37-56L-25-48Q-16-52-7-48L5-56L8-36Q10-18-16-18Q-42-18-40-36Z','#F6C98A',OL,3)+P('M-35-51L-33-43L-28-47ZM3-51L1-43L-4-47Z',PK.m)+P('M-18-50L-17-44M-12-50L-13-44',0,'#D9924A',2.5)
 +P('M-28-36Q-25-39-22-36M-10-36Q-7-39-4-36',0,OL,2.5)+P('M-18-31L-16-29L-14-31Z',PK.d,OL,1.5)+P('M-20-27Q-16-24-12-27',0,OL,2)+E(-30,-29,4,2.5,PK.m,0,0,op(0.700))+E(-2,-29,4,2.5,PK.m,0,0,op(0.700))
 +P('M-22-4Q-20-10-14-8Q-10-4-12 0M2-2Q4-9 10-7Q14-3 12 0',CR.l,OL,2.5);
const stove=sh(40,10)+P('M-26-6V0M26-6V0',0,OL,8)+P(rr(8,-88,16,32,3),'#8E7A8C',OL,3)+P('M19-86V-58',0,'#6E5A70',3,op(0.600))+P('M11-84V-60',0,'#FFFFFF',2,op(0.350))
 +box(68,42,14,'#A9939F','#8A7284','#5E4A60',6,0,-4)+P(rr(-22,-40,36,26,5),'#3E2A3C',OL,2.5)+P('M-14-17Q-18-28-9-33Q-9-27-4-30Q4-24 0-17Z',YE.m)+P('M-9-17Q-10-23-6-26Q-2-22-4-17Z','#F28A4B')+E(-4,-17,14,3,'#F28A4B',0,0,op(0.500))
 +C(24,-28,3.5,YE.m,OL,2)+P('M20-16H28M20-11H28',0,'#5E4A60',2)+E(0,-8,30,10,'#F2A04B',0,0,op(0.160));
const books=sh(40,10)
 +box(72,12,8,BL.l,BL.m,BL.d,3,-2,0)+P('M-34-10H-22V-2H-34Z',CR.l,0,0,op(0.850))+P('M-16-9V-3',0,CR.l,2)
 +box(66,12,8,YE.l,YE.m,YE.d,3,4,-12)+P('M26-21H34V-14H26Z',CR.l,0,0,op(0.850))+P('M-22-21V-15M-16-21V-15',0,YE.d,2)
 +box(60,12,16,PK.l,PK.m,PK.d,3,-3,-24)+P(rr(-21,-49,36,9,2),CR.l,PK.d,1.5)+P('M-28-33V-27',0,CR.l,2)+P('M18-52L22-40L26-52',YE.m,OL,2);
const bed=sh(42,10)+box(78,30,10,W.l,W.m,W.d,6,0,-34)+P('M-30-68V-50M-10-68V-50M10-68V-50M30-68V-50',0,W.d,2,op(0.700))
 +box(80,16,34,CR.l,CR.d,'#C9B090',7,0,0)+P(rr(-30,-48,60,15,6),CR.l,OL,2.5)+P('M-24-37Q0-34 24-37',0,CR.d,2)
 +P('M-39-31H39V-20Q39-16 33-16H-33Q-39-16-39-20Z',PK.m)+P('M-39-31Q-20-26 0-31Q20-36 39-31',0,PK.l,3)+P('M-39-16V-5Q-39-2-34-2H34Q39-2 39-5V-16Z',PK.d)+P('M-39-16H39',0,'#B85A74',2)+P('M-26-12V-5M-8-12V-5M10-12V-5M28-12V-5',0,PK.m,2.5)
 +P(rr(-40,-50,80,50,7),0,OL,3)+C(-22,-24,2.5,YE.l)+C(6,-23,2.5,YE.l)+C(26,-26,2.5,YE.l);
const wardrobe=sh(40,10)+box(74,66,12,W.l,W.m,W.d,5,0,-2)+P('M-30-8V0M30-8V0',0,OL,7)
 +P(rr(-31,-62,29,52,3),W.l,W.d,2)+P(rr(2,-62,29,52,3),W.l,W.d,2)+P('M-26-57H-7V-38H-26ZM7-57H26V-38H7Z',0,W.d,2,op(0.600))+P('M-26-32H-7V-15H-26ZM7-32H26V-15H7Z',0,W.d,2,op(0.600))
 +C(-5,-36,3,YE.m,OL,2)+C(5,-36,3,YE.m,OL,2)+P('M0-66V-6',0,OL,2.5)+P('M-27-59V-16',0,'#FFFFFF',2.5,op(0.400));
const desk=sh(42,10)+P('M-34-30V-2M34-30V-2',0,OL,9)+P('M-34-30V-2M34-30V-2',0,W.d,5)+P(rr(6,-34,30,26,3),W.m,OL,2.5)+P('M6-22H36',0,W.d,2)+C(21,-28,2.5,YE.m,OL,1.5)+C(21,-15,2.5,YE.m,OL,1.5)
 +box(80,8,22,W.l,W.m,W.d,4,0,-32)+P('M-30-52L-12-55L-10-45L-28-42Z',CR.l,OL,2.5)+P('M-26-49L-15-51M-25-46L-14-48',0,BL.m,2)
 +P('M-6-62L-2-44',0,OL,4)+P('M-6-62L-2-44',0,YE.m,2)+P('M8-48A7 3 0 0 0 22-48V-58H8Z',BL.m,OL,2.5)+E(15,-58,7,3,BL.l,OL,2.5)+P('M12-58L10-70M16-58L18-72M15-58V-67',0,OL,2.5)+C(10,-70,2,PK.m)+C(18,-72,2,YE.m)+C(15,-67,2,GR.m);
const rocker=sh(40,9)+P('M-36-8Q0 8 36-8',0,OL,8)+P('M-36-8Q0 8 36-8',0,W.d,4)+P('M-24-26V-4M24-26V-4',0,OL,8)+P('M-24-26V-4M24-26V-4',0,W.m,4)
 +P(rr(-27,-78,54,44,10),W.m,OL,3)+P('M-15-72V-40M-5-73V-40M5-73V-40M15-72V-40',0,W.d,3)+P('M-22-70V-44',0,'#FFFFFF',2.5,op(0.400))
 +P('M-33-50V-34M33-50V-34',0,OL,8)+P('M-33-50V-34M33-50V-34',0,W.l,4)
 +box(66,8,14,PK.l,PK.m,PK.d,5,0,-24)+P('M-22-41Q0-37 22-41',0,PK.d,2);
const ws=d=>P(d,'#4D2F45',0,0,op(0.200));
const winI=`<g transform="translate(4 5)">${ws(rr(-32,-30,64,58,5))}</g>`+P(rr(-32,-30,64,54,5),W.m,OL,3)+P('M-26-24H26V18H-26Z','#BFE4F2',OL,2.5)+P('M-26-24H26V-18H-26Z',W.d,0,0,op(0.350))+P('M-26-24V18H-21V-24Z',W.d,0,0,op(0.250))
 +P('M-18 8Q-14 0-7 3Q-2-4 6 2Q14 2 12 8Z','#FFFFFF',0,0,op(0.900))+C(14,-10,6,YE.l)+P('M-20-6L-8-17M-20 4L0-15',0,'#FFFFFF',3,op(0.700))+P('M0-24V18M-26-3H26',0,OL,6)+P('M0-24V18M-26-3H26',0,W.l,3)
 +P('M-36 18H36V24Q36 29 31 29H-31Q-36 29-36 24Z',W.m,OL,3)+P('M-36 18H36V22H-36Z',W.l)+P('M-36 18H36',0,OL,3)+P('M-29-26H10',0,'#FFFFFF',2,op(0.450));
const flag=(x,y,c,d,a)=>`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(a)})">`+P('M-8 0H8L0 20Z',c,OL,2.5)+P('M2 0H8L0 20Z',d,0,0,op(0.450))+`</g>`;
const garland=`<g transform="translate(3 5)">${P('M-36-20Q0 8 36-20',0,'#4D2F45',3,op(0.200))+P('M-32-12L-22-12L-25 8ZM-17-4L-6 0L-13 17ZM2 0L13-3L10 17ZM19-9L30-14L30 6Z','#4D2F45',0,0,op(0.200))}</g>`
 +P('M-36-20Q0 8 36-20',0,OL,3)+flag(-26,-13,PK.m,PK.d,18)+flag(-10,-4,YE.m,YE.d,6)+flag(8,-3,BL.m,BL.d,-8)+flag(25,-12,GR.m,GR.d,-20)+C(-36,-20,3.5,PK.d,OL,2)+C(36,-20,3.5,PK.d,OL,2);
const clock=E(4,6,27,27,'#4D2F45',0,0,op(0.200))+C(0,3,26,W.d,OL,3)+C(0,-1,26,W.m,OL,3)+C(0,-1,20,CR.l,OL,2.5)+P('M-14-9A16 16 0 0 1 2-17',0,'#FFFFFF',3,op(0.900))+P('M14 10A20 20 0 0 1-12 15',0,CR.d,3)
 +P('M0-17V-14M0 12V15M-16-1H-13M13-1H16',0,OL,2.5)+P('M0-12V-1L8 5',0,OL,3.5)+C(0,-1,2.5,PK.d,OL,1.5);
const frame1=`<g transform="translate(4 5)">${ws(rr(-27,-30,54,60,4))}</g>`+P(rr(-27,-30,54,60,4),YE.d,OL,3)+P('M-27-26Q-27-30-23-30H23Q27-30 27-26V-24H-27Z',YE.l)+P('M21-24H27V26Q27 30 23 30H21Z','#B07E22',0,0,op(0.500))+P(rr(-27,-30,54,60,4),0,OL,3)
 +P('M-19-22H19V22H-19Z','#DDF0F4',OL,2.5)+P('M-19 22V8L-8-6L1 5L7-1L19 12V22Z',GR.m)+P('M-8-6L-3 0L-9 3Z',GR.l)+C(9,-12,5,YE.m)+P('M-19-22H19V-18H-19Z','#5A3650',0,0,op(0.180))+P('M-19-22H19V22H-19Z',0,OL,2.5);
const shelf=`<g transform="translate(3 6)">${ws('M-36 10H36V20H-36Z')}</g>`+P('M-24 16L-24 28L-14 16ZM24 16L24 28L14 16Z',W.d,OL,2.5)
 +ball(-22,-4,12,PK.m,PK.d)+ball(-2,-1,10,BL.m,BL.d)+P('M12-8L14 8H28L30-8Z',W.m,OL,2.5)+P('M21-8Q14-22 10-20Q12-12 21-8ZM21-8Q26-24 32-22Q30-12 21-8Z',GR.m,OL,2.5)+E(21,-8,9,2.5,W.l,OL,2.5)
 +P(rr(-36,6,72,12,3),W.m,OL,3)+P('M-34 7H34V11H-34Z',W.l)+P('M-33 15.500H33',0,W.d,2);
const vs=(x0,x1,y,c,w=2)=>{let d='';for(let x=x0;x<=x1-6;x+=7)d+=`M${N(x)} ${N(y)}l3 4l3-4`;return P(d,0,c,w)},KC=[PK,YE,BL,GR],
 hank=(x,y,c)=>P(`M${N(x)} ${N(y-17)}Q${N(x-9)} ${N(y-10)} ${N(x-6)} ${N(y)}Q${N(x-9)} ${N(y+10)} ${N(x)} ${N(y+17)}Q${N(x+9)} ${N(y+10)} ${N(x+6)} ${N(y)}Q${N(x+9)} ${N(y-10)} ${N(x)} ${N(y-17)}Z`,c.m,OL,2.5)+P(`M${N(x-5)} ${N(y-9)}L${N(x+5)} ${N(y-4)}M${N(x-5)} ${N(y+4)}L${N(x+5)} ${N(y+9)}`,0,c.d,2)+P(`M${N(x-3)} ${N(y-12)}Q${N(x-6)} ${N(y-7)} ${N(x-4)} ${N(y-3)}`,0,'#FFFFFF',2,op(0.550))+P(`M${N(x-6)} ${N(y-2)}H${N(x+6)}V${N(y+2)}H${N(x-6)}Z`,CR.l,OL,1.5);
const yshelf2=sh(40,10)+box(76,70,10,W.l,W.m,W.d,4,0,0)+[0,1,2].map(r=>[0,1,2].map(q=>{const x=-33+q*23,y=-66+r*22,c=KC[(r*2+q)%4],c2=KC[(r*2+q+1)%4];
  return P(rr(x,y,20,18,2),'#6E4A3C',OL,2)+P(`M${x} ${y}H${x+20}V${y+5}H${x}Z`,'#3A2540',0,0,op(0.350))+((r+q)%3==1?ball(x+6,y+11,5.5,c.m,c.d)+ball(x+14,y+11,5.5,c2.m,c2.d):ball(x+10,y+10,7.5,c.m,c.d))}).join('')).join('')
 +ball(-22,-86,8,PK.m,PK.d)+ball(-8,-85,7,BL.m,BL.d)+P('M10-80L12-92H26L28-80Z',CR.m,OL,2.5)+P('M14-92L12-100M19-92V-102M24-92L27-100',0,OL,2.5)+C(12,-100,2,PK.m,OL,1.5)+C(19,-102,2,YE.m,OL,1.5)+C(27,-100,2,GR.m,OL,1.5);
const kchair=sh(42,10)+P('M-28-6V0M28-6V0',0,OL,8)+P(rr(-31,-80,62,52,13),YE.m,OL,3)+P('M-24-72Q-27-56-24-40',0,'#FFFFFF',3,op(0.500))+P('M-18-62Q0-66 18-62M-18-48Q0-52 18-48',0,YE.d,2,op(0.600))
 +box(58,14,14,YE.l,YE.m,YE.d,5,0,-4)+P(rr(-40,-48,15,44,7),YE.m,OL,3)+P(rr(25,-48,15,44,7),YE.m,OL,3)+P('M-38-42Q-38-46-33-46Q-28-46-28-42V-38H-38ZM27-42Q27-46 32-46Q37-46 37-42V-38H27Z',YE.l)+P('M33-38H40V-10Q40-4 33-4Z',YE.d,0,0,op(0.450))
 +P('M-6-83Q14-88 33-80L36-50Q31-45 27-50Q22-44 17-50Q12-44 7-50Q2-44-3-50Z',PK.m,OL,3)+P('M-5-76Q14-81 33-73M-4-67Q14-72 34-64M-4-58Q14-63 35-56',0,PK.l,3)+vs(0,30,-72,PK.d,1.5)+vs(0,30,-62,PK.d,1.5)
 +P('M-10-88L22-80M-8-78L26-90',0,OL,4.5)+P('M-10-88L22-80M-8-78L26-90',0,CR.l,2)+C(-10,-88,3,YE.m,OL,2)+C(-8,-78,3,YE.m,OL,2)
 +P('M33-50Q41-40 36-24Q32-12 34-8',0,PK.m,3)+ball(31,-7,8,PK.m,PK.d);
const winder=sh(40,9)+box(70,8,12,W.l,W.m,W.d,4,0,0)+P('M-4-16L2-52M22-16L8-52',0,OL,8)+P('M-4-16L2-52M22-16L8-52',0,W.m,4)
 +C(5,-54,27,0,OL,10)+C(5,-54,27,0,W.m,5)+C(5,-54,20,0,PK.m,8)+P('M-9-66A20 20 0 0 1 12-73M22-44A20 20 0 0 1 2-34',0,PK.l,3)+P('M-12-50A18 18 0 0 0 0-37M20-66A18 18 0 0 1 23-52',0,PK.d,2)
 +P('M5-78V-30M-19-54H29M-12-71L22-37M-12-37L22-71',0,OL,4.5)+P('M5-78V-30M-19-54H29M-12-71L22-37M-12-37L22-71',0,W.l,2)+C(5,-54,6,W.d,OL,2.5)+C(5,-54,2,YE.m)
 +P('M26-66L34-74',0,OL,5)+C(35,-75,4,YE.m,OL,2)+P('M-13-44Q-30-36-27-22',0,PK.m,3)+ball(-26,-16,10,PK.m,PK.d)+P('M-18-12Q-8-6-12 2',0,PK.m,3);
const sbasket=sh(40,10)+P('M-4-36L-22-82M6-36L20-84',0,OL,5)+P('M-4-36L-22-82M6-36L20-84',0,CR.l,2.5)+C(-22,-83,3.5,PK.m,OL,2)+C(20,-85,3.5,PK.m,OL,2)
 +P('M-20-58Q-2-50 14-60L18-34H-22Z',BL.m,OL,3)+P('M-20-50Q-2-42 16-51',0,CR.l,4)+vs(-16,12,-44,BL.d,1.5)+ball(22,-38,11,YE.m,YE.d)
 +P('M-35-30L-29-5Q-28 0-22 0H22Q28 0 29-5L35-30Z',W.m,OL,3)+P('M16-30L14 0H22Q28 0 29-5L35-30Z',W.d,0,0,op(0.500))+P('M-32-21H32M-30-12H30M-18-29L-16-1M0-29V-1M18-29L16-1',0,W.d,2)
 +P('M-37-34V-29A37 7 0 0 0 37-29V-34',W.d,OL,3)+P('M-37-34A37 7 0 0 0 37-34',0,OL,3)+P('M-30-27L-26-8',0,'#FFFFFF',2.5,op(0.400))
 +P('M-36-34Q-46-34-45-18L-44 4Q-38 8-33 4Q-28 8-22 4L-21-22Q-20-32-12-36Z',BL.m,OL,3)+P('M-44-22L-22-24M-44-10L-22-12',0,CR.l,4)+vs(-41,-25,-18,BL.d,1.5)+vs(-41,-25,-6,BL.d,1.5)+P('M-42 4V10M-36 6V12M-30 5V11M-24 5V10',0,OL,3)+P('M-42 4V10M-36 6V12M-30 5V11M-24 5V10',0,CR.l,1.5);
const kcush=(y,w,c,dx)=>P(`M${N(dx-w/2)} ${N(y-12)}V${N(y-5)}Q${N(dx-w/2)} ${N(y)} ${N(dx-w/2+8)} ${N(y)}H${N(dx+w/2-8)}Q${N(dx+w/2)} ${N(y)} ${N(dx+w/2)} ${N(y-5)}V${N(y-12)}Z`,c.d,OL,3)+vs(dx-w/2+6,dx+w/2-4,y-7,c.m,1.5)
 +P(rr(dx-w/2,y-26,w,18,8),c.m,OL,3)+P(`M${N(dx-w/2+8)} ${N(y-22)}H${N(dx+w/4)}`,0,c.l,3)+vs(dx-w/2+8,dx+w/2-6,y-17,c.d,1.5)+C(dx,y-17,2.5,c.d,OL,1.5);
const cpile=sh(42,10)+kcush(0,78,BL,0)+kcush(-17,70,YE,-3)+kcush(-34,60,PK,3)+P('M22-58Q34-60 40-50',0,GR.m,3)+ball(-24,-66,8,GR.m,GR.d);
const catK=cat+P('M0-32Q18-32 27-20',0,'#FFE3B0',3,op(0.450))+P('M2-8Q18-2 30-6',0,OL,2,op(0.300))+ball(2,-11,12,PK.m,PK.d)+P('M12-6Q22-2 20 2Q30 4 36 0',0,PK.m,3)
 +P('M-14-14Q-12-22-5-20Q-1-16-4-10Q-10-8-14-14Z',CR.l,OL,2.5)+P('M10-20Q16-24 20-18Q20-12 14-11Q9-14 10-20Z',CR.l,OL,2.5);
const tapestry=`<g transform="translate(4 5)">${ws('M-26-22H26V12H-26Z')}</g>`+[-21,-13,-5,3,11,19].map((x,i)=>P(`M${x} 14V${i%2?27:30}`,0,OL,5)+P(`M${x} 14V${i%2?27:30}`,0,[PK.m,YE.m,BL.m,CR.l,GR.m,PK.m][i],2.5)).join('')
 +P('M-26-22H26V10Q13 22 0 16Q-13 22-26 10Z',CR.m,OL,3)+P('M-26-14H26V-6H-26Z',PK.m)+P('M-26 0H26V6H-26Z',BL.m)+P('M-26-6H26M-26-14H26M-26 0H26M-26 6H26',0,OL,1.5,op(0.500))+vs(-23,24,-12,PK.d,1.5)+vs(-23,24,2,BL.d,1.5)
 +P('M-20-3l4-2l4 2l4-2l4 2l4-2l4 2l4-2l4 2l4-2l4 2',0,YE.d,2)+P('M-10 11L0 7L10 11',0,GR.m,3)+P('M20-22H26V10Q23 13 20 14Z',CR.d,0,0,op(0.500))
 +P('M-33-24H33',0,OL,7)+P('M-33-24H33',0,W.m,3.5)+C(-33,-24,4,W.l,OL,2.5)+C(33,-24,4,W.l,OL,2.5)+P('M-22-27Q0-40 22-27',0,OL,2);
const npocket=`<g transform="translate(4 5)">${ws(rr(-26,-14,52,42,5))}</g>`+P('M-18-12L-20-30M-9-12V-34M0-12L2-28M10-12L9-33M19-12L22-29',0,OL,5)+P('M-18-12L-20-30',0,PK.m,2.5)+P('M-9-12V-34',0,CR.l,2.5)+P('M0-12L2-28',0,YE.m,2.5)+P('M10-12L9-33',0,CR.l,2.5)+P('M19-12L22-29',0,BL.m,2.5)
 +C(-9,-35,3.5,PK.m,OL,2)+C(9,-34,3.5,GR.m,OL,2)+P('M-22-31Q-20-35-17-32M0-29Q3-33 5-29M20-30Q23-34 25-30',0,OL,2.5)
 +P(rr(-26,-14,52,42,5),CR.m,OL,3)+P('M-26-8H26',0,CR.d,2)+P(rr(-22,2,44,24,4),PK.m,OL,2.5)+P('M-22 8H22',0,PK.d,2)+vs(-18,20,13,PK.d,1.5)+P('M0 2V26',0,PK.d,2)+P('M20-12H26V24Q26 28 22 28H20Z',CR.d,0,0,op(0.500))
 +C(-11,5,2,YE.m,OL,1.5)+C(11,5,2,YE.m,OL,1.5)+P('M-18-11H10',0,'#FFFFFF',2,op(0.600));
const pegs=`<g transform="translate(4 5)">${ws(rr(-34,-28,68,14,4))+ws('M-28-12Q-31 6-22 14Q-13 6-16-12ZM-6-12Q-9 8 0 16Q9 8 6-12ZM16-12Q13 6 22 14Q31 6 28-12Z')}</g>`
 +P(rr(-34,-28,68,14,4),W.m,OL,3)+P('M-32-27H32V-23H-32Z',W.l)+P('M-31-17.500H31',0,W.d,2)
 +hank(-22,1,PK)+hank(0,3,YE)+hank(22,1,BL)+P('M-22-16V-20M0-14V-20M22-16V-20',0,OL,2.5)+C(-22,-21,4,W.l,OL,2.5)+C(0,-21,4,W.l,OL,2.5)+C(22,-21,4,W.l,OL,2.5);
const cushion=(()=>{const el=(rx,ry,cy,f,o)=>{let d='';for(let i=0;i<f;i++){const t=(i+(o||0))/f*Math.PI*2,c=Math.cos(t),z=Math.sin(t);d+=`M${N(c*rx)} ${N(cy+z*ry)}L${N(c*(rx+3.6))} ${N(cy+z*(ry+1.7))}`}return d};
 let sc='';for(let i=0;i<=12;i++){const t=Math.PI*(0.04+0.92*i/12);sc+=C(-Math.cos(t)*34.5,-13.5+Math.sin(t)*12,4.9,CR.l,OL,2.2)}
 return sh(40,11)+sc+P('M-37-23V-16A37 13 0 0 0 37-16V-23Z',PK.d,OL,3)+P('M20-12Q35-15 36-22V-15Q33-8 20-5Z','#A84E6A',0,0,op(0.45))
  +P([-30,-22,-13,-4,5,14,23].map(x=>`M${x} ${N(-14+Math.sqrt(1-(x+3)*(x+3)/1369)*13-4.5)}l3 4l3-4`).join(''),0,PK.m,2)
  +E(0,-23,37,14,PK.m,OL,3)+E(0,-23.5,30,10.6,CR.m)+E(0,-23.5,30,10.6,0,PK.d,1.4,op(0.7))+E(0,-23.7,23,8,PK.l,PK.d,1.4)+E(0,-24,14.5,5,YE.l,YE.d,1.4)
  +P(el(31.5,11.4,-23,26),0,PK.d,1.5,op(0.75))+P(el(24.6,8.5,-23.5,20,0.5),0,CR.d,1.6)+P(el(16.5,5.6,-23.8,14),0,PK.d,1.4,op(0.8))
  +P('M-33-27Q-27-34-12-35.5',0,'#FFFFFF',2.6,op(0.65))+E(1,-22.6,5,2.6,'#4D2F45',0,0,op(0.2))+E(0,-24,4.4,2.9,PK.m,OL,2)+P('M-2.2-25Q-1-26 0.6-26',0,'#FFFFFF',1.4,op(0.8))})();
const leaf=(x,y,a,l,w,c)=>`<g transform="translate(${N(x)} ${N(y)}) rotate(${a})">`+P(`M0 0Q${-w} ${N(-l*0.35)} ${N(-w*0.62)} ${N(-l*0.68)}Q${N(-w*0.3)} ${N(-l*0.92)} 0 ${-l}Q${N(w*0.3)} ${N(-l*0.92)} ${N(w*0.62)} ${N(-l*0.68)}Q${w} ${N(-l*0.35)} 0 0Z`,c.m,OL,2.8)
 +P(`M0-2Q${N(w*0.8)} ${N(-l*0.36)} ${N(w*0.5)} ${N(-l*0.68)}Q${N(w*0.25)} ${N(-l*0.88)} 0 ${N(-l*0.96)}Z`,c.d,0,0,op(0.55))+P(`M0-4V${N(-l*0.86)}M0 ${N(-l*0.34)}L${N(-w*0.45)} ${N(-l*0.5)}M0 ${N(-l*0.34)}L${N(w*0.45)} ${N(-l*0.5)}M0 ${N(-l*0.56)}L${N(-w*0.35)} ${N(-l*0.7)}M0 ${N(-l*0.56)}L${N(w*0.35)} ${N(-l*0.7)}`,0,c.l,1.5)+`</g>`;
const G2={l:'#9CC98A',m:'#7DB072',d:'#558A52'};
const pot=sh(30,9)+E(0,-3,22,4.5,W.d,OL,2.6)+P('M-23-31L-18-6Q-17-1-11-1H11Q17-1 18-6L23-31Z',W.m,OL,3)
 +P('M-21.5-26L-18.5-10H18.5L21.5-26Z',CR.m,OL,2)+P('M-21-23H21M-19-12.5H19',0,PK.m,2.4)+vs(-16.5,18,-20,PK.d,1.8)+P('M10-29L8-2H11Q16-2 17-6L22-29Z',W.d,0,0,op(0.35))
 +P('M-27-37V-31A27 7 0 0 0 27-31V-37Z',W.m,OL,3)+P('M12-31Q24-32 26-36V-31Q24-27 12-25Z',W.d,0,0,op(0.6))+E(0,-37,27,8,W.l,OL,3)+E(0,-36.5,21,5.4,'#6E4838')+P('M-24-33Q-18-29-8-28.5',0,'#FFFFFF',2,op(0.5))
 +leaf(-3,-37,-52,33,9,G2)+leaf(3,-37,54,33,9,G2)+leaf(1,-37,3,49,10.5,G2)+leaf(-3,-36,-27,43,10,GR)+leaf(4,-36,29,41,10,GR)+leaf(0,-34,-2,25,8,GR)
 +P('M-14-33Q-8-31 0-31.5Q9-31 15-33',0,'#8E6250',2.5);
const table=(()=>{const y=-52,h=32;let sc='',i;for(i=0;i<=8;i++)sc+=C(-20+i*5,-30.5,2.9,CR.l,OL,1.6);
 return sh(42,10)+P('M-31-26V-10M31-26V-10',0,OL,8)+P('M-31-26V-10M31-26V-10',0,'#8E5E40',4)+P('M-31-13H31',0,OL,7)+P('M-31-13H31',0,W.d,3.2)
 +P('M-34-22V-3M34-22V-3',0,OL,10)+P('M-34-22V-3M34-22V-3',0,W.m,5.5)+P('M-32.5-20V-3M35.5-20V-3',0,W.d,2.4)
 +P(rr(-40,y,80,h,6),W.m,OL,3)+P(`M-34 ${y}H34Q40 ${y} 40 ${y+6}V-31H-40V${y+6}Q-40 ${y} -34 ${y}Z`,W.l)+P('M31-31H40V-26Q40-20 34-20H31Z',W.d,0,0,op(0.55))+P('M-40-24H40Q39-20 34-20H-34Q-39-20-40-24Z',W.d,0,0,op(0.55))
 +P('M-34-41Q-26-43-20-41M18-47Q26-49 34-47M20-35Q28-36 35-35',0,W.m,1.6)+P('M-39-31H39',0,W.d,2)+P('M-35-49H8',0,'#FFFFFF',2.4,op(0.5))+P('M-24-25H-10M6-26H22',0,W.d,1.6,op(0.7))+P(rr(-40,y,80,h,6),0,OL,3)
 +sc+P('M-23-31L-15-48.5H15L23-31Z',CR.l,OL,2)+P('M-19-33L-12.5-46H12.5L19-33Z',0,PK.m,1.4)+P('M-22-31H22',0,CR.l,2)
 +P([-15,-10,-5,0,5,10,15].map(x=>`M${x}-30.5h0.1`).join(''),0,PK.d,1.8)
 +E(2,-39,14,4.6,'#4D2F45',0,0,op(0.18))+E(0,-41,13.5,4.8,PK.l,OL,2.3)+P('M8.5-53Q17-53 15.5-47.5Q14-44 7-44.5',0,OL,2.6)+P('M-9.5-56Q-9.5-43-3-41.5H3Q9.5-43 9.5-56Z',CR.m,OL,2.5)+P('M4-54Q5-45 1-42H3Q8.5-44 8.5-54Z',CR.d,0,0,op(0.8))+P('M-5-48.5l2 2.5l2-2.5l2 2.5l2-2.5',0,PK.m,1.7)
 +E(0,-56,9.5,3.4,'#B97848',OL,2.4)+E(-2.5,-56.6,3.4,1,'#E9B98A')+P('M-3-63Q-6-66.5-3-70M3-62Q6-66 3-70.5',0,'#FFFFFF',2.2,op(0.85))
 +ball(-29,-42,7,YE.m,YE.d)+P('M-24-37Q-20-34-26-33Q-34-32-33-25Q-32-20-35-17',0,OL,3.4)+P('M-24-37Q-20-34-26-33Q-34-32-33-25Q-32-20-35-17',0,YE.m,1.7)
 +P('M21-45L35-46L36-35L23-34Z',BL.m,OL,2)+vs(24,37,-42,BL.d,1.4)+P('M20-46L37-47.5',0,OL,3.6)+P('M20-46L37-47.5',0,CR.l,1.6)+C(37,-47.5,1.8,PK.m,OL,1.3)})();
const rug=(()=>{const X=92,Y=31,T=5,cs=[PK.m,CR.m,'#F2B9BD',CR.m,YE.m,PK.d],m=cs.length,n=34;let s=E(5,-Y+T+4,X+7,Y+4,'#7A4A55',0,0,op(0.15)),a='',b='',f='',i,j;
 for(i=0;i<n;i++){const t=(i+0.5)/n*Math.PI*2,x=Math.cos(t)*X,y=-Y+Math.sin(t)*Y;a+=E(x,y+T,8,4.8,mx(PK.d,'#6B3F4C',0.25));b+=E(x,y,8,4.8,cs[0]);if(Math.sin(t)>-0.2)f+=`M${N(x)} ${N(y+T+4)}l${N(Math.cos(t)*4)} ${N(3+Math.sin(t)*2.5)}`}
 s+=P(f,0,mx(CR.d,'#6B3F4C',0.25),3.6)+P(f,0,CR.m,2.2)+a+E(0,-Y+T,X,Y,mx(PK.d,'#6B3F4C',0.25))+b+E(0,-Y,X,Y,cs[0]);for(i=1;i<m;i++){const k=1-i/m;s+=E(0,-Y+1,X*k,Y*k,mx(cs[i],'#6B3F4C',0.16))+E(0,-Y,X*k,Y*k,cs[i])}
 for(i=0;i<m-1;i++){const k=1-(i+0.5)/m,z=Math.round(44*k);let d='';for(j=0;j<z;j++){const t=j/z*Math.PI*2,c=Math.cos(t),u=Math.sin(t);d+=`M${N(c*X*(k-0.035))} ${N(-Y+u*Y*(k-0.035))}L${N(c*X*(k+0.035))} ${N(-Y+u*Y*(k+0.035))}`}s+=P(d,0,i%2?PK.m:CR.l,1.6,op(i%2?0.35:0.6))}return s})();
const fS='#4D2F45',fR=(a,b,c,d)=>q(a,b,c,d);
const X=69,Y=71,TW=10,MW=4,IX=X-TW,IY=Y-TW,OX=IX-MW,OY=IY-MW;
const fHang=(cord)=>P(`M-32 ${-Y+2}L0-84L32 ${-Y+2}`,0,OL,5)+P(`M-32 ${-Y+2}L0-84L32 ${-Y+2}`,0,cord,2.4)+C(1.5,-83,4.6,fS,0,0,op(0.25))+C(0,-85,4.4,'#D9DBE4',OL,2)+C(-1.2,-86.2,1.4,'#FFFFFF',0,0,op(0.9));
const wallSh=(g=0)=>P(fR(-X+7-g,-Y+8-g,X+9+g,Y+10+g),fS,0,0,op(0.16))+P(fR(-X+4,-Y+5,X+5,Y+6),fS,0,0,op(0.2));
const rails=(c)=>P(fR(-X,-Y,X,Y),c.m,OL,4.4)
 +P(`M${-X} ${-Y}H${X}L${IX} ${-IY}H${-IX}Z`,c.l)+P(`M${-X} ${-Y}L${-IX} ${-IY}V${IY}L${-X} ${Y}Z`,c.ml)
 +P(`M${X} ${-Y}L${IX} ${-IY}V${IY}L${X} ${Y}Z`,c.d)+P(`M${-X} ${Y}L${-IX} ${IY}H${IX}L${X} ${Y}Z`,c.dd)
 +P(`M${-X} ${-Y}L${-IX} ${-IY}M${X} ${-Y}L${IX} ${-IY}M${-X} ${Y}L${-IX} ${IY}M${X} ${Y}L${IX} ${IY}`,0,c.j,1.8,op(0.85))
 +P(`M${-X+4} ${-Y+3.5}H${X-22}`,0,'#FFFFFF',2.4,op(0.5))+P(fR(-X,-Y,X,Y),0,OL,4.4);
const inside=(mat,back,weave,lip)=>P(fR(-IX,-IY,IX,IY),lip,OL,2.2)+P(fR(-IX+2,-IY+2,IX-2,IY-2),mat)
 +P(fR(-OX,-OY,OX,OY),back)+weave
 +P(`M${-OX} ${OY}V${-OY}H${OX}`,0,fS,2.6,op(0.3))+P(`M${OX} ${-OY}V${OY}H${-OX}`,0,'#FFFFFF',2.2,op(0.85))
 +P(fR(-IX+2,-IY+2,IX-2,-IY+6.5),fS,0,0,op(0.2))+P(fR(-IX+2,-IY+2,-IX+5.5,IY-2),fS,0,0,op(0.14))
 +P(fR(-OX+1.3,-OY+1.3,OX,-OY+6),fS,0,0,op(0.13))+P(fR(-OX+1.3,-OY+1.3,-OX+5,OY),fS,0,0,op(0.1));
const art=(inner)=>E(2,39,33,5.5,fS,0,0,op(0.16))+`<g transform="scale(0.88)">${inner||''}</g>`;
const glass=P(`M${-OX+2} -22L-20 ${-OY+2}H-8L${-OX+2} -8Z`,'#FFFFFF',0,0,op(0.16))+P(`M${-OX+2} 0L2 ${-OY+2}H8L${-OX+2} 7Z`,'#FFFFFF',0,0,op(0.1))+P(`M${OX-2} 30L30 ${OY-2}H36L${OX-2} 36Z`,'#FFFFFF',0,0,op(0.14));
const plate=(f,s)=>P('M-15.5 61.2H17.5V70.8H-15.5Z',fS,0,0,op(0.25))+P('M-15 60Q-17 60-17 62V67Q-17 69-15 69H15Q17 69 17 67V62Q17 60 15 60Z',f,s,1.6)+C(-13.6,64.5,0.9,s)+C(13.6,64.5,0.9,s);
const WD={l:'#EFCFAC',ml:'#E6BE98',m:'#DDAE84',d:'#C8966E',dd:'#B5835C',j:'#94694A'};
const grain=P(`M-52 ${-Y+6}Q-30 ${-Y+4}-8 ${-Y+6.5}M6 ${-Y+9}Q24 ${-Y+7}44 ${-Y+9}M-44 ${Y-5}Q-20 ${Y-7.5}0 ${Y-5}M26 ${Y-8}Q38 ${Y-9.5}50 ${Y-8}`,0,'#8A5A3C',1.5,op(0.55))
 +P(`M${-X+5}-46Q${-X+3.5}-26 ${-X+5.5}-6M${-X+8.5} 10Q${-X+7} 28 ${-X+8.5} 44M${X-5.5}-40Q${X-7}-22 ${X-5}-4M${X-8.5} 12Q${X-7} 30 ${X-8.5} 46`,0,'#8A5A3C',1.5,op(0.55))
 +E(28,-Y+6,3.4,1.9,0,'#8A5A3C',1.3,op(0.6))+E(-X+6.5,26,1.8,3.2,0,'#8A5A3C',1.3,op(0.6));
const linen=(c)=>{let d='';for(let y=-OY+9;y<OY;y+=12)d+=`M${-OX+3} ${y}H${OX-3}`;for(let x=-OX+9;x<OX;x+=12)d+=`M${x} ${-OY+3}V${OY-3}`;return P(d,0,c,1.1,op(0.5))};
const yarnBall=(x,y,r,c,d)=>E(x+2,y+r-1,r*0.95,3.2,fS,0,0,op(0.25))+C(x,y,r,c,OL,2.4)+P(`M${N(x-r*0.7)} ${N(y+r*0.1)}Q${N(x)} ${N(y-r*0.7)} ${N(x+r*0.75)} ${N(y-r*0.15)}M${N(x-r*0.45)} ${N(y+r*0.6)}Q${N(x+r*0.1)} ${N(y-r*0.1)} ${N(x+r*0.8)} ${N(y+r*0.3)}`,0,d,1.8)+E(x-r*0.35,y-r*0.45,r*0.3,r*0.2,'#FFFFFF',0,0,op(0.6));
const fWip=(inner,b)=>wallSh()+fHang('#C9A27A')+rails(WD)+grain+inside('#FFFDF8',b,linen(mx(b,'#4B2E42',0.16)),'#6E4A34')+art(inner)
 +plate('#FFF3E0','#7F5A3E')
 +P('M40 46Q52 40 50 56',0,OL,4.6)+P('M40 46Q52 40 50 56',0,'#E8909F',2.4)
 +P('M36 80L66 46',0,OL,6.4)+P('M36 80L66 46',0,'#B9A6E0',3.6)+P('M66 46q4-5 0-7',0,OL,2.2)
 +yarnBall(54,63,11.5,'#E8909F','#C24D6B');
const GD={l:'#FCEBC2',ml:'#F7DCA2',m:'#F0C98B',d:'#DDB069',dd:'#C99650',j:'#A97B3C'};
const bead=P(fR(-X+4.5,-Y+4.5,X-4.5,Y-4.5),0,'#FFF6CF',1.6,op(0.9))+P(fR(-X+7,-Y+7,X-7,Y-7),0,'#A9762A',1.4,op(0.7))
 +[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>P(`M${a*(X-6.5)} ${b*(Y-13)}Q${a*(X-6.5)} ${b*(Y-6.5)} ${a*(X-13)} ${b*(Y-6.5)}`,0,'#A9762A',1.6,op(0.8))+C(a*(X-6.5),b*(Y-6.5),3.4,'#FFF1B8','#A9762A',1.4)).join('');
const rosette=(x,y)=>P(`M${x-6} ${y+7}L${x-9} ${y+25}L${x-3} ${y+20}L${x+1} ${y+26}L${x+1} ${y+8}Z`,'#C24D6B',OL,2)+P(`M${x+2} ${y+8}L${x+4} ${y+26}L${x+8} ${y+20}L${x+13} ${y+23}L${x+8} ${y+6}Z`,'#E8909F',OL,2)
 +[0,45,90,135,180,225,270,315].map(a=>{const q=a*Math.PI/180;return C(x+Math.cos(q)*9.5,y+Math.sin(q)*9.5,4.6,'#E8909F',OL,1.8)}).join('')
 +C(x,y,9.5,'#F8CBD0',OL,2)+C(x,y,6,'#FFFDF8','#C24D6B',1.4)
 +P(`M${x} ${y-4.2}L${x+1.3} ${y-1.4}L${x+4.3} ${y-1.1}L${x+2} ${y+0.9}L${x+2.7} ${y+3.9}L${x} ${y+2.3}L${x-2.7} ${y+3.9}L${x-2} ${y+0.9}L${x-4.3} ${y-1.1}L${x-1.3} ${y-1.4}Z`,'#F2C25B','#A9762A',0.9);
const fDone=(inner,b)=>wallSh(1)+fHang('#E9C46A')+rails(GD)+bead+inside('#FFFDF8',b,'','#8A6420')
 +P(fR(-OX-2.6,-OY-2.6,OX+2.6,OY+2.6),0,'#D69C36',1.3)+art(inner)+glass+plate('#FBE6A6','#A9762A')+rosette(56,-58);
const scallop=(()=>{let s='';const nx=8,ny=8,st=(2*X-10)/nx,sy=(2*Y-10)/ny,one=(x,y)=>C(x,y,9,'#FFFDF8',OL,2.2)+C(x,y,3,'#F3B7C4')+C(x-2.6,y-3.2,1.5,'#FFFFFF');
 for(let i=0;i<=nx;i++){s+=one(-X+5+i*st,-Y+1)+one(-X+5+i*st,Y-1)}for(let i=1;i<ny;i++){s+=one(-X+1,-Y+5+i*sy)+one(X-1,-Y+5+i*sy)}return s})();
const stitch=(()=>{let d='';for(let x=-X+12;x<X-14;x+=9)d+=`M${x} ${-Y+9.5}h5M${x} ${Y-9.5}h5`;for(let y=-Y+15;y<Y-16;y+=9)d+=`M${-X+9.5} ${y}v5M${X-9.5} ${y}v5`;return P(d,0,'#FFFDF8',1.8)})();
const bow=P('M0-70Q-20-86-22-70Q-22-58 0-66Z','#E8909F',OL,2.2)+P('M0-70Q20-86 22-70Q22-58 0-66Z','#E8909F',OL,2.2)+P('M-3-65L-9-52L-3-55L0-60Z','#C24D6B',OL,1.8)+P('M3-65L9-52L3-55L0-60Z','#C24D6B',OL,1.8)+C(0,-68,4.4,'#F8CBD0',OL,2);
const LC={l:'#FBD3DA',m:'#F3B1BF',d:'#E596A8',dd:'#DB8399'};
const fLace=(inner,b)=>wallSh(3)+fHang('#F8CBD0')+scallop+P(fR(-X+5,-Y+5,X-5,Y-5),LC.m,OL,3.4)
 +P(`M${-X+5} ${-Y+5}H${X-5}L${IX} ${-IY}H${-IX}Z`,LC.l)+P(`M${X-5} ${-Y+5}L${IX} ${-IY}V${IY}L${X-5} ${Y-5}Z`,LC.d)+P(`M${-X+5} ${Y-5}L${-IX} ${IY}H${IX}L${X-5} ${Y-5}Z`,LC.dd)
 +P(fR(-X+5,-Y+5,X-5,Y-5),0,OL,3.4)+stitch+inside('#FFFDF8',b,'','#B8607A')+art(inner)+glass
 +plate('#FFFDF8','#C24D6B')+bow;
const fEmpty=()=>P(fR(-58,-56,58,60),'#FFFFFF',0,0,op(0.2))+P(fR(-58,-56,58,60),0,'#FFFFFF',2,op(0.5))
 +P('M-58-40V-56H-42M42-56H58V-40M58 44V60H42M-42 60H-58V44',0,OL,2.6,op(0.35))
 +P('M0-10V14M-12 2H12',0,OL,3,op(0.28))
 +E(2.5,-64,5,3.4,fS,0,0,op(0.25))+C(0,-67,5,'#D9DBE4',OL,2.2)+C(-1.4,-68.4,1.6,'#FFFFFF',0,0,op(0.9));
const lab=c=>{const[r,g,b]=hx(c).map(v=>{v/=255;return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4}),f=t=>t>0.008856?Math.cbrt(t):7.787*t+16/116,x=f((r*0.4124+g*0.3576+b*0.1805)/0.95047),y=f(r*0.2126+g*0.7152+b*0.0722),z=f((r*0.0193+g*0.1192+b*0.9505)/1.08883);return[116*y-16,500*(x-y),200*(y-z)]},
 far=(a,b)=>{const p=lab(a),r=lab(b);return Math.hypot((p[0]-r[0])*1.3,p[1]-r[1],p[2]-r[2])},BACK=['#5E8F86','#FBE6BC','#8A6C93','#CFE2E6','#F6CFCF','#C98A72'];
const frameBg=(cols,wip)=>{const L=(Array.isArray(cols)?cols:[cols||'#E8909F']).filter(c=>/^#[0-9a-f]{6}$/i.test(c));let B=BACK[0],m=-1;for(const b of BACK){const v=Math.min(...L.map(c=>far(b,c)),wip?far(b,'#FFF3E8')*0.8:999);if(v>m){m=v;B=b}}return B};
const frame=(kind,inner,cols)=>kind=='empty'?fEmpty():({wip:fWip,done:fDone,lace:fLace}[kind]||fWip)(inner,frameBg(cols,kind=='wip'));
const I=(n,s,w,top,d,o={})=>({n,s,w,top,d,z:'y',...o});
const item={f:[null,
 I('',cushion,82,-38,30,{sit:[0,-18]}),I('',pot,58,-86,16,{hide:{x:0,y:-18,px:1,py:-77}}),I('',basket,80,-56,18),I('',lamp,60,-84,14,{light:[0,-56]}),I('',table,82,-72,24),I('',catK,84,-57,16),
 I('',stove,72,-88,20,{hide:{x:-8,y:-22,px:-12,py:-60}}),I('',books,76,-54,18),I('',bed,82,-78,46,{sit:[0,-22],hide:{x:0,y:-46,px:0,py:-74}}),I('',wardrobe,76,-82,20,{hide:{x:0,y:-22,px:10,py:-80}}),
 I('',desk,82,-73,28),I('',rocker,72,-80,26,{sit:[0,-30],hide:{x:0,y:-28,px:0,py:-78}}),I('',yshelf2,78,-103,20,{hide:{x:0,y:-22,px:-14,py:-93}}),I('',kchair,84,-92,26,{sit:[0,-22],hide:{x:-4,y:-28,px:8,py:-86}}),
 I('',winder,76,-84,18),I('',rug,198,-66,62,{z:'rug',sit:[0,-26]}),I('',sbasket,84,-90,20),I('',cpile,82,-76,20,{sit:[2,-54],hide:{x:0,y:-22,px:8,py:-52}})],
 w:[null,I('',winI,74,-32,0),I('',garland,78,-25,0),I('',clock,56,-29,0),I('',frame1,58,-32,0),I('',shelf,76,-26,0),I('',tapestry,74,-38,0),I('',npocket,58,-40,0),I('',pegs,72,-30,0)]};
const hideAt=(id,x,y,k)=>{const h=item.f[id]?.hide;return h?{x:x+h.x*k,y:y+h.y*k}:null},
 peekAt=(id,x,y,k,eye=91)=>{const h=item.f[id]?.hide;return h?{x:x+h.px*k,y:y+h.py*k+eye*HK-4}:null};
const start=[['f',16,166,352],['f',4,122,232],['f',14,64,262],['f',2,206,222],['f',3,262,330]];
const tint=c=>({l:mx(c,'#FFFFFF',0.5),m:c,d:mx(c,'#5B3A4E',0.32)});
return{K,shell,light,item,frame,frameBg,hideAt,peekAt,start,HK,tint,h:{OL,N,mx,op,P,E,C,G,q,rr,pt,star,glow,sh,box,ball,W,PK,YE,BL,GR,CR,I}}})();
(()=>{const{OL,N,mx,op,P,E,C,G,q,rr,pt,star,glow,sh,box,ball,W,PK,YE,BL,GR,CR}=RMB.h,SD='#5B3A4E',WH='#FFFFFF',H=RMB.h;
const add=(id,n,c,col,w,top,d,s,o={})=>{RMB.item.f[id]={n,c,col,w,top,d,z:'y',...o,s:(p,pat)=>s(p&&p.m?p:H[col],pat)}},
 kn=(x0,x1,y,c,w=1.6,o='')=>{let d='';for(let x=x0;x<=x1-5;x+=6)d+=`M${N(x)} ${N(y)}l2.5 3.4l2.5-3.4`;return P(d,0,c,w,o)},
 T=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`,R=(x,y,a,s)=>`<g transform="translate(${x} ${y}) rotate(${a})">${s}</g>`,
 hl=(d,w=2.4,o=0.5)=>P(d,0,WH,w,op(o)),
 two=(d,a,b,c)=>P(d,0,OL,a)+P(d,0,c,b),
 cl=(id,d,p,b,pat,k=1,ex='',w=3)=>{let t='';if(pat)t=pat(...b);else if(k)for(let y=b[1]+5,j=0;y<b[1]+b[3];y+=8,j++)t+=kn(b[0]+(j%2?3:0),b[0]+b[2]+4,y,p.d,1.5,op(0.4));
  return`<clipPath id="fi${id}"><path d="${d}"/></clipPath>`+P(d,p.m)+`<g clip-path="url(#fi${id})">${t}${T(-3,-3,P(d,0,SD,11,op(0.15)))}${T(3,3,P(d,0,WH,6,op(0.28)))}${ex}</g>`+P(d,0,OL,w)},
 leg=(L,y0,y1,c=W.d)=>two(L.map(x=>`M${x} ${y0}V${y1}`).join(''),8,4,c);
add(40,'','','CR',90,-91,20,p=>{let s='';for(let i=0;i<8;i++){const a=i*Math.PI/4+0.2;s+=`M14-50L${N(14+Math.cos(a)*26)} ${N(-50+Math.sin(a)*26)}`}
 return sh(40,9)+two('M-28-20L-34-2M22-24L14-2M30-24L36-2',8,4,W.d)+two('M6-24L14-50M24-26L14-50',8,4,W.m)+C(14,-50,28,0,OL,9)+C(14,-50,28,0,W.m,4.6)+P('M-8-64A27 27 0 0 1 12-77',0,W.l,2.4)+two(s,4.4,2,W.l)+C(14,-50,5.5,W.d,OL,2.5)+C(13,-51,1.8,YE.l)
 +P('M-38-24L34-32Q39-32 39-27Q39-24 35-23L-36-14Q-41-14-41-19Q-41-23-38-24Z',W.m,OL,3)+hl('M-35-20.5L20-27')+two('M-27-22V-52',7,3.4,W.m)
 +P('M-16-26Q0-40 14-50',0,OL,3.6)+P('M-20-56Q-4-46 14-50',0,p.m,2)+P('M-27-90Q-37-88-37-76Q-41-66-34-58Q-32-50-26-50Q-19-51-18-59Q-13-67-18-76Q-18-88-27-90Z',p.m,OL,3)+P('M-31-80Q-35-68-30-58M-24-84Q-20-70-25-56M-28-74Q-31-66-27-60',0,p.d,1.8,op(0.7))+hl('M-32-82Q-34-78-33-74')
 +P('M-34-62Q-27-58-19-62',0,PK.d,3)});
add(41,'','','PK',82,-72,20,p=>sh(40,10)+box(76,9,14,W.l,W.m,W.d,5,0,0)
 +two('M30-18V-62Q30-68 24-68',6,3,'#B9B3C6')+C(22,-68,4,'#D9D6E2',OL,2.1)+P('M22-65Q10-60 2-54',0,p.m,2.2)
 +two('M-26-16V-34',7,3.4,'#B9B3C6')+C(-26,-34,10,W.d,OL,2.5)+C(-26,-34,4,W.l,OL,2.1)+two('M-26-34L-38-46V-52',5.4,2.6,'#D9D6E2')+P(rr(-42,-62,9,13,4),PK.d,OL,2.5)
 +P('M-10-18H22V-23H-10Z',W.d,OL,2.5)+P('M6-66V-58',0,OL,6)+P('M6-66V-58',0,W.l,3)
 +P('M-14-54Q-16-24-10-22H22Q28-24 26-54Z',p.m,OL,3)+E(6,-54,20,6,p.l,OL,2.5)+E(6,-54,6,2,p.d)+P('M-13-46L24-30M-13-36L16-23M-4-47L26-38M25-46L-12-28M14-47L-13-37M26-34L4-23',0,p.d,1.8,op(0.75))+hl('M-9-46Q-10-36-8-30')
 +C(6,-67,3,YE.m,OL,2.1));
add(42,'','','BL',62,-104,16,(p,pat)=>sh(26,8)+two('M0-34V-8M0-8L-18-1M0-8L18-1M0-9V1',7,3.4,W.d)
 +P('M-6-84Q-8-94-4-97H4Q8-94 6-84Z',CR.d,OL,2.5)+P('M-6-97Q-6-102 0-104Q6-102 6-97Z',W.m,OL,2.5)
 +cl('42a','M-17-80Q-30-76-31-56L-32-36Q-26-31-20-35L-16-60Z',p,[-34,-82,20,50],pat)+cl('42b','M17-80Q30-76 31-56L32-36Q26-31 20-35L16-60Z',p,[14,-82,20,50],pat)
 +cl('42','M-10-86Q0-79 10-86Q20-83 21-72L20-54Q24-40 23-28Q0-21-23-28Q-24-40-20-54L-21-72Q-20-83-10-86Z',p,[-25,-88,50,64],pat)
 +P('M-11-87Q0-78 11-87Q12-91 8-92Q0-86-8-92Q-12-91-11-87Z',p.l,OL,2.5)+P('M-23-33Q0-26 23-33',0,p.l,4)+P('M-31-40Q-26-36-20-39M31-40Q26-36 20-39',0,p.l,3.4),{pat:1});
add(43,'','','GR',76,-92,16,p=>{let a='',b='',c='',n='';for(let i=0;i<10;i++){const t=i*Math.PI/5,x=Math.cos(t),y=Math.sin(t);a+=C(x*19,-52+y*19,5.4,CR.l,OL,1.8);b+=C(x*19,-52+y*19,1.7,p.m);n+=`M${N(x*5)} ${N(-52+y*5)}L${N(x*15)} ${N(-52+y*15)}`;c+=C(x*25.5,-52+y*25.5,2.5,[PK.d,YE.m,BL.d][i%3],OL,1.4)}
 return sh(34,9)+two('M-20-22L-26-1M20-22L26-1M0-24V-6',8,4,W.d)+P(rr(-37,-91,74,76,6),W.m,OL,3)+P(rr(-31,-85,62,64,3),p.m,OL,2.1)+P('M-31-85H31V-80H-26V-21H-31Z',SD,0,0,op(0.15))+hl('M-33-88H12')
 +E(3,-49,25,24,SD,0,0,op(0.15))+a+C(0,-52,18,CR.l)+P(n,0,p.m,2)+C(0,-52,11,0,p.m,1.8)+b+C(0,-52,4,p.m)+c+two('M-28-17H28',6,3,W.l)});
add(44,'','','PK',94,-92,26,(p,pat)=>sh(44,10)+P('M-38-34V-2M38-34V-2',0,OL,9)+P('M-38-34V-2M38-34V-2',0,W.d,5)+two('M-36-10H36',6,3,W.d)+P(rr(10,-36,26,22,3),W.m,OL,2.5)+C(23,-25,2.6,YE.m,OL,1.6)
 +box(92,8,18,W.l,W.m,W.d,5,0,-32)
 +P(rr(-26,-52,54,8,4),CR.d,OL,2.5)+P('M10-50V-66H-14V-60Q-14-57-18-57Q-23-57-23-62V-74Q-23-82-14-82H20Q28-82 28-74V-50Z',CR.m,OL,3)+P('M22-80Q26-78 26-73V-50H20V-72Q20-78 22-80Z',SD,0,0,op(0.15))+hl('M-16-78H12')+C(31,-68,6,W.m,OL,2.5)+C(31,-68,1.8,W.l)+two('M-18-57V-50',4.4,2,'#D9D6E2')
 +P('M2-82V-86',0,OL,4)+P(rr(-3,-92,10,8,2),p.m,OL,2.1)+P('M-2-89H6M-2-87H6',0,p.d,1.3)+P('M-2-88Q-20-90-20-76',0,p.d,1.4)+C(6,-72,2.4,PK.d)+C(14,-72,2.4,BL.d)
 +cl('44','M-36-51Q-24-54-12-51L-10-46Q-8-28-12-10Q-17-14-22-9Q-28-14-34-9Q-41-14-42-12Q-38-30-40-44Z',p,[-44,-55,38,48],pat,1,P('M-20-44Q-18-28-21-12M-32-42Q-30-28-32-12',0,SD,2,op(0.18))),{pat:1});
add(45,'','','PK',84,-96,30,p=>sh(38,10)+two('M-20-54L-34-88M18-54L32-90',6.4,3.2,W.l)+C(-35,-89,5,YE.m,OL,2.5)+C(33,-91,5,YE.m,OL,2.5)
 +C(0,-34,34,p.m,OL,3)+P('M31-46Q36-14 6-1Q-14 1-24-10Q8-4 31-46Z',p.d,0,0,op(0.45))
 +P('M-32-40Q-10-68 22-60M-33-31Q-8-58 30-50M-31-22Q-4-46 33-38M-26-13Q-10-20-4-33M-17-5Q0-18 6-36M-5-1Q14-14 18-38M10-2Q26-14 28-38M-20-60Q-6-62 4-66',0,p.d,2.4)+hl('M-23-52Q-15-61-5-62',4)
 +P('M20-8Q40-10 34 0Q26 6 44 5',0,OL,5)+P('M20-8Q40-10 34 0Q26 6 44 5',0,p.m,2.8),{hide:{x:0,y:-7,px:0,py:-66}});
add(46,'','','BL',56,-92,16,p=>sh(26,8)+two('M-12-44L-20-80M-4-44L-6-86M6-44L10-78',5.4,2.8,W.l)+two('M14-44L24-70',5.4,2.8,PK.m)+two('M0-44L0-72M0-72Q1-77 5-75',5,2.6,'#C9C4D6')+C(-21,-82,4,PK.d,OL,2.1)+C(-6,-88,4,YE.m,OL,2.1)+C(10,-80,4,GR.m,OL,2.1)+C(25,-72,4,PK.d,OL,2.1)
 +P('M-17-46Q-28-34-26-18Q-24 0-12 0H12Q24 0 26-18Q28-34 17-46Z',CR.m,OL,3)+cl('46','M-25-33Q0-24 25-33Q28-18 23-8Q0 1-23-8Q-28-18-25-33Z',p,[-28,-35,56,34],0)+P('M-25-32Q0-23 25-32M-23-9Q0 0 23-9',0,p.l,3)
 +P('M-18-50V-45A18 5 0 0 0 18-45V-50Z',CR.d,OL,2.5)+E(0,-50,18,5,'#7A5868',OL,2.5)+two('M-12-49L-13-54M-4-48L-4.5-54M6-48L7-54M13-49L15-54',5,2.4,W.l)+P('M-18-49A18 5 0 0 0 18-49',0,OL,2.5)+hl('M-19-39Q-22-36-22-33'));
add(47,'','','GR',56,-76,18,p=>{const B=[[-15,-9,6.5,PK.m],[-2,-8,6,YE.m],[12,-9,7,BL.m],[-9,-19,6.5,GR.m],[5,-19,6.5,PK.d],[17,-22,5.5,YE.m],[-17,-27,5.5,BL.d],[-3,-30,6.5,CR.d],[10,-32,6,PK.m],[-12,-37,5,YE.d]];
 return sh(28,8)+P('M-18-54Q-27-48-27-38V-10Q-27 0-17 0H17Q27 0 27-10V-38Q27-48 18-54Z','#E6F0F0',OL,3)+B.map(([x,y,r,c])=>C(x,y,r,c,OL,1.8)+P(pt(x-1.6,y-1.4)+pt(x+1.6,y-1.4)+pt(x-1.6,y+1.6)+pt(x+1.6,y+1.6),0,OL,1.5)).join('')
 +P('M20-50Q26-46 26-38V-10Q26-1 17-1H14Q21-4 21-12V-38Q21-46 20-50Z',SD,0,0,op(0.13))+hl('M-21-42V-16',4,0.75)+hl('M-21-10V-9',4,0.75)
 +cl('47','M-17-72Q0-79 17-72Q23-66 24-55q-4 6-8 0q-4 6-8 0q-4 6-8 0q-4 6-8 0q-4 6-8 0q-4 6-8 0Q-23-66-17-72Z',p,[-26,-78,52,28],0)+P('M-20-61Q0-56 20-61',0,OL,5)+P('M-20-61Q0-56 20-61',0,CR.l,2.6)+P('M4-58Q-5-66-6-59Q-5-54 4-58Q13-66 14-59Q13-54 4-58Z',CR.l,OL,2)});
add(48,'','','YE',72,-84,20,(p,pat)=>sh(34,9)+P('M-18-46Q-20-82 0-82Q20-82 18-46',0,OL,8)+P('M-18-46Q-20-82 0-82Q20-82 18-46',0,p.d,4.4)+two('M14-44L28-74',6,3,W.l)+C(29,-76,4.4,PK.m,OL,2.1)+ball(-12,-50,13,BL.m,BL.d)+ball(8,-48,11,PK.m,PK.d)
 +cl('48','M-31-46Q0-38 31-46Q35-22 33-8Q32 0 24 0H-24Q-32 0-33-8Q-35-22-31-46Z',p,[-36,-47,72,48],pat,1,P('M-20-40Q-24-20-18-4M22-40Q26-22 20-4',0,SD,2.2,op(0.16)))
 +P('M-31-46Q0-38 31-46L32-38Q0-30-32-38Z',p.l,OL,2.5)+P('M-18-40Q-20-60-14-70M18-40Q20-60 14-70',0,OL,8)+P('M-18-38Q-20-60-14-70M18-38Q20-60 14-70',0,p.d,4.4)+C(0,-36,4.6,W.m,OL,2.1)+P(pt(-1.5,-36)+pt(1.5,-36),0,OL,1.5),{pat:1});
add(49,'','','GR',110,-72,30,(p,pat)=>sh(54,11)+leg([-42,42],-6,0)
 +P('M-46-24V-52Q-46-67-30-67Q-14-69-1-65Q14-69 30-67Q46-67 46-52V-24Z',p.m,OL,3)+P('M0-64V-34',0,p.d,2.4)+P('M38-65Q46-62 46-50V-26H36V-52Z',p.d,0,0,op(0.4))+hl('M-38-57Q-36-62-28-62')
 +cl('49','M4-69Q20-73 37-69L38-35Q33-31 29-35Q25-30 21-35Q16-30 12-35Q8-31 3-35Z',{l:WH,m:pat?p.d:CR.m,d:p.m},[2,-73,38,42],pat,1,P('M14-66Q12-50 14-36M27-66Q29-50 27-36',0,SD,2,op(0.14)))+P('M3-41Q20-36 38-41',0,PK.m,pat?0.1:2.6)
 +P('M-40-36Q-38-41-30-40H-6Q0-40 0-34V-18H-40Z',p.m,OL,3)+P('M0-34Q0-40 6-40H30Q38-41 40-36V-18H0Z',p.m,OL,3)+P('M-37-34Q-20-31-3-34M3-34Q20-31 37-34',0,p.l,3)
 +P('M-44-20H44V-10Q44-4 38-4H-38Q-44-4-44-10Z',p.m,OL,3)+P('M-44-11H44V-9Q44-4 38-4H-38Q-44-4-44-9Z',p.d,0,0,op(0.45))
 +[-1,1].map(m=>{const x=m<0?-54:38;return P(rr(x,-46,16,42,8),p.m,OL,3)+P(`M${x+12}-40V-10Q${x+12}-5 ${x+8}-5Q${x+15}-5 ${x+15}-12V-38Z`,p.d,0,0,op(0.45))+hl(`M${x+4}-37V-26`,3)}).join(''),{sit:[-18,-32],hide:{x:-16,y:-8,px:-18,py:-67},pat:1});
add(50,'','','BL',84,-66,34,(p,pat)=>sh(42,11)+cl('50','M-16-62Q0-69 15-62Q27-54 29-38Q42-30 41-12Q40 1 22 1H-24Q-41 1-41-13Q-42-30-29-38Q-28-55-16-62Z',p,[-44,-68,88,70],pat,1,E(0,-30,29,11,SD,0,0,op(0.2))+P('M-31-37Q-22-17 0-17Q22-17 31-37',0,SD,3,op(0.22))+P('M-9-64Q-16-50-14-38M9-64Q16-50 14-38M-18-17Q-24-8-20 1M18-17Q24-8 20 1',0,SD,2,op(0.18)))
 +P('M-29-38Q-20-19 0-19Q20-19 29-38',0,p.d,2.2)+P('M-28-9Q-31-14-25-16',0,p.l,2.6)+P('M36-24L46-28L47-20L37-17Z',CR.m,OL,2)+hl('M-22-46Q-20-54-13-57',3.4),{sit:[0,-26],hide:{x:0,y:-4,px:0,py:-64},pat:1});
add(51,'','','PK',68,-50,22,p=>{let a='';for(let i=0;i<=8;i++){const t=Math.PI*i/8;a+=C(-Math.cos(t)*28,-30+Math.sin(t)*10,4.6,p.l,OL,2)}
 return sh(30,9)+two('M-18-26L-24-2M18-26L24-2M-8-22L-9 2M9-22L10 2',8.4,4.4,W.d)+two('M-19-12H19',5.4,2.6,W.m)+a+P('M-29-40V-31A29 11 0 0 0 29-31V-40Z',p.d,OL,3)+kn(-21,23,-25,p.m,1.8)+E(0,-39,29,11,p.m,OL,3)+E(0,-39.5,21,7.6,CR.m,p.d,1.6)+E(0,-39.5,13,4.6,p.m,p.d,1.6)+E(0,-39.5,5,1.9,YE.m)+hl('M-23-43Q-17-48-8-48.5')},{sit:[0,-34]});
add(52,'','','PK',78,-110,28,p=>sh(38,10)+P('M-30 0Q0 6 30 0',0,OL,9)+P('M-30 0Q0 6 30 0',0,W.d,5)+two('M30 0Q40-60 22-94Q12-108 0-104',8.4,4.4,W.m)+two('M0-103V-92',4.4,2,CR.d)
 +P('M0-94Q30-88 31-50Q31-18 0-15Q-31-18-31-50Q-30-88 0-94Z',W.d,OL,3)+P('M0-86Q23-80 23-50Q23-24 0-23Q-23-24-23-50Q-23-80 0-86Z','#8A5F55',OL,2.5)+P('M-14-78Q-6-60-14-34M14-78Q6-60 14-34M0-86V-30M-21-62H21M-23-48H23',0,W.d,2,op(0.8))
 +P('M-28-62Q-27-80-12-88M-28-38Q-24-24-12-20',0,W.l,2.6)
 +P('M-19-58Q-18-68-8-66H8Q18-68 19-58L20-36H-20Z',p.l,OL,2.5)+kn(-14,17,-56,p.m,1.8)+kn(-14,17,-47,p.m,1.8)+cl('52','M-27-40Q-24-46-16-44H16Q24-46 27-40Q28-26 18-24H-18Q-28-26-27-40Z',p,[-29,-46,58,24],0)+P('M-22-37Q0-32 22-37',0,p.d,2,op(0.6)),{sit:[0,-34]});
add(53,'','','YE',108,-54,24,(p,pat)=>sh(54,10)+leg([-42,42],-24,-2)+two('M-40-10H40',6,3,W.d)+box(104,8,16,W.l,W.m,W.d,5,0,-20)
 +cl('53','M-46-45Q0-49 46-45Q53-43 52-36Q53-28 45-27Q0-23-45-27Q-53-28-52-36Q-53-43-46-45Z',p,[-54,-49,108,26],pat,1,P('M-18-46Q-20-36-18-26M18-46Q20-36 18-26',0,SD,2,op(0.2)))+P('M-49-33Q0-29 49-33',0,p.d,1.8,op(0.55))
 +R(-34,-40,-12,P('M-11-13Q0-10 11-13Q9 0 11 9Q0 6-11 9Q-9 0-11-13Z',CR.m,OL,2.5)+P('M0 5Q-7 0-5-4Q-2-6 0-3Q2-6 5-4Q7 0 0 5Z',PK.m)),{sit:[8,-38],pat:1});
add(54,'','','PK',100,-112,36,(p,pat)=>sh(52,12)+two('M-4-94L10-111M4-94L-10-111',5.4,2.6,W.l)
 +cl('54','M0-101Q14-60 47-6Q50 0 44 1Q0 5-44 1Q-50 0-47-6Q-14-60 0-101Z',p,[-52,-104,104,108],pat,1,P('M-6-92Q-18-46-34 2M6-92Q18-46 34 2',0,SD,2.2,op(0.16)))
 +P('M0-78Q12-40 25 2Q0 5-25 2Q-12-40 0-78Z','#7D5666',OL,3)+P('M-18-3Q0-15 18-3L20 1Q0 4-20 1Z',CR.m,OL,2.1)+E(-7,-10,9,6,YE.m,OL,2.1)+E(8,-9,8,5.5,BL.m,OL,2.1)
 +P('M0-80Q-13-46-28 2L-36 1Q-26-14-24-30Q-12-50 0-80Z',CR.m,OL,2.5)+P('M0-80Q13-46 28 2L36 1Q26-14 24-30Q12-50 0-80Z',CR.m,OL,2.5)+P('M-28-27L-20-24M28-27L20-24',0,PK.d,3.4)
 +P('M-24-54Q0-44 24-54',0,OL,1.8)+[[-17,-51,PK.d],[-6,-48.5,YE.m],[6,-48.5,BL.d],[17,-51,GR.d]].map(([x,y,c])=>P(`M${x-4} ${y-1}H${x+4}L${x} ${y+8}Z`,c,OL,1.6)).join(''),{sit:[0,-6],hide:{x:0,y:-3,px:27,py:-50},pat:1});
add(55,'','','BL',110,-56,38,(p,pat)=>sh(54,11)+leg([-46,46],-8,0)+P('M-52-14V-44Q-52-54-44-54Q-36-54-36-44V-14ZM36-14V-34Q36-42 44-42Q52-42 52-34V-14Z',W.m,OL,3)+hl('M-47-46V-22')
 +P(rr(-48,-22,96,16,5),W.m,OL,3)+P('M-46-11H46V-9Q46-6 42-6H-42Q-46-6-46-9Z',W.d,0,0,op(0.5))
 +P('M-46-40Q0-46 46-38V-20Q0-16-46-20Z',CR.m,OL,3)+P('M-42-50Q-28-54-16-50Q-12-42-16-34Q-28-31-42-34Q-46-42-42-50Z',CR.l,OL,2.5)+P('M-38-38Q-28-35-19-39',0,CR.d,2)
 +cl('55','M-12-43Q20-46 48-40Q51-28 48-12Q40-16 32-11Q24-16 16-11Q8-16 0-11Q-8-16-14-12Q-18-28-12-43Z',p,[-18,-46,70,36],pat,1,P('M8-42Q4-28 8-12M28-42Q32-28 26-12',0,SD,2.2,op(0.18)))+P('M-13-43Q-17-28-14-13',0,p.l,4.6)+P('M-11-43Q-15-28-12-13',0,OL,1.6),{sit:[6,-34],pat:1});
add(56,'','','YE',82,-74,24,(p,pat)=>sh(38,10)+P('M-38-7Q0 11 38-7',0,OL,9)+P('M-38-7Q0 11 38-7',0,W.d,5)+two('M-24-14L-28-2M24-14L28-2',8,4,W.d)
 +P('M-38-44Q-40-74-18-73Q0-71 2-46Z',W.m,OL,3)+P('M-31-46Q-32-66-17-66Q-6-64-4-46Z',W.d,OL,2.1)+P('M-31-42Q-32-53-20-53Q-6-54-5-42Z',CR.l,OL,2.1)+two('M36-46V-54',6,3,W.m)+C(36,-55,4,W.l,OL,2.1)
 +P('M-39-44Q0-50 39-44L32-16Q30-10 24-10H-24Q-30-10-32-16Z',W.m,OL,3)+P('M-22-42L-19-12M-7-42V-12M8-42L7-12M23-42L20-12',0,W.d,2,op(0.7))
 +cl('56','M-12-49Q14-55 38-47Q42-38 38-26Q31-31 25-25Q18-30 11-24Q4-30-3-25Q-10-30-15-27Q-18-40-12-49Z',p,[-18,-54,60,32],pat)+P('M-12-49Q14-55 38-47',0,p.l,4)+hl('M-33-38L-29-20'),{sit:[10,-42],pat:1});
add(57,'','','PK',84,-74,26,(p,pat)=>{let a='',b='';for(let i=0;i<=9;i++){const t=Math.PI*(0.03+0.94*i/9),x=-Math.cos(t)*36,y=-34+Math.sin(t)*10;a+=C(x,y,5,CR.l,OL,1.8);b+=C(x,y,1.5,p.m)}
 return sh(40,10)+cl('57','M-39-46Q-41-24-36-5Q-29-1-23-4Q-16 2-8-2Q0 3 8-2Q16 2 23-4Q29-1 36-5Q41-24 39-46Z',p,[-42,-46,84,48],pat,1,P('M-25-34Q-29-18-23-4M-8-28Q-10-14-8-2M8-28Q11-14 8-2M25-34Q29-18 23-4',0,SD,2.4,op(0.2)))
 +a+b+E(0,-46,40,13,CR.l,OL,3)+P('M-40-46A40 13 0 0 0 40-46L36-36Q0-24-36-36Z',CR.l)+E(0,-46.5,30,8.6,0,p.m,1.7)+P('M-26-38l3 2M-14-34l2 2M0-32.5v2.5M14-34l-2 2M26-38l-3 2',0,p.m,2)
 +E(2,-46,14,4.4,SD,0,0,op(0.15))+P('M-9-58Q-10-46-5-46H5Q10-46 9-58Z',BL.m,OL,2.5)+E(0,-58,9,3,'#6E8F9B',OL,2.1)+P('M-2-58Q-4-66-2-68M3-58Q3-64 5-66',0,GR.d,2.4)+C(-3,-69,4.6,YE.m,OL,2)+C(6,-67,4.2,PK.m,OL,2)+C(-3,-69,1.4,CR.l)+C(6,-67,1.3,CR.l)},{pat:1});
add(58,'','','GR',84,-112,20,p=>{const B=(x,y,L)=>L.map(([w,h,c])=>{const s=P(rr(x,y-h,w,h,1.6),c,OL,1.8)+P(`M${x+2.4} ${y-h+4.5}h${w-4.8}`,0,CR.l,1.6);x+=w;return s}).join('');
 return sh(42,10)+box(80,86,12,W.l,W.m,W.d,6,0,0)+[-78,-52,-26].map(y=>P(rr(-34,y,68,21,3),'#7D5652',OL,2.1)+P(`M-32 ${y+2}H32V${y+6}H-32Z`,SD,0,0,op(0.3))).join('')
 +B(-32,-57,[[8,17,PK.m],[7,14,CR.d],[9,18,p.m],[7,15,YE.m]])+ball(18,-64,7,PK.m,PK.d)+P('M-28-31Q-30-44-22-44H-14Q-6-44-8-31Z',YE.m,OL,2.1)+kn(-26,-9,-38,YE.d,1.4)+B(2,-31,[[7,16,p.d],[8,18,p.m],[7,14,BL.m],[7,17,p.l]])
 +B(-32,-5,[[9,16,BL.m],[8,18,p.m],[7,15,PK.d]])+P(rr(0,-19,30,14,3),W.l,OL,2.1)+P('M10-12H20',0,OL,2)
 +P('M-36-97Q0-93 36-97L34-86q-6 6-11 0q-6 6-12 0q-5 6-11 0q-6 6-11 0q-6 6-12 0q-5 6-11 0Z',p.m,OL,2.5)+P('M-31-91Q0-88 31-91',0,p.l,1.8)+ball(18,-104,7,YE.m,YE.d)+P(rr(-26,-103,28,6,2),PK.m,OL,2.1)+P(rr(-23,-109,23,6,2),BL.m,OL,2.1)},{hide:{x:0,y:-24,px:-10,py:-109}});
add(59,'','','YE',82,-82,22,p=>sh(42,10)+leg([-30,30],-6,0)+box(78,50,14,W.l,W.m,W.d,7,0,-5)+[[-50,14],[-34,13],[-19,12]].map(([y,h])=>P(rr(-34,y,68,h,4),W.l,OL,2.1)+P(`M-31 ${y+h-2.5}H31`,0,W.d,1.8,op(0.6))+C(-16,y+h/2,2.8,PK.d,OL,1.6)+C(16,y+h/2,2.8,PK.d,OL,1.6)).join('')
 +P('M-12-50Q-14-44-20-42L-22-36Q-14-34-8-38Q0-32 6-37Q12-33 18-36L14-50Z',PK.m,OL,2.1)+kn(-14,12,-44,PK.d,1.4)
 +P('M-30-67H30L27-55q-6 5-9 0q-5 5-9 0q-5 5-9 0q-5 5-9 0q-5 5-9 0q-4 5-9 0Z',p.m,OL,2)+P('M-24-60H24',0,p.l,2.4)
 +P(rr(-26,-76,22,11,3),CR.m,OL,2.1)+P('M-26-71H-4',0,PK.d,2)+ball(16,-73,8,BL.m,BL.d)+hl('M-35-46V-16'),{hide:{x:0,y:-8,px:-15,py:-76}});
add(60,'','','PK',88,-104,24,p=>sh(42,10)+P('M-36-38V-2M36-38V-2',0,OL,9)+P('M-36-38V-2M36-38V-2',0,W.d,5)
 +P('M0-103Q27-103 27-76Q27-54 0-52Q-27-54-27-76Q-27-103 0-103Z',W.m,OL,3)+P('M0-97Q21-97 21-76Q21-59 0-58Q-21-59-21-76Q-21-97 0-97Z','#DCECEE',OL,2.1)+hl('M-13-72L2-90M-9-64L10-86',4,0.7)
 +box(84,14,14,W.l,W.m,W.d,6,0,-28)+P(rr(-36,-41,30,11,3),W.l,OL,2)+P(rr(6,-41,30,11,3),W.l,OL,2)+C(-21,-35.5,2.5,YE.m,OL,1.6)+C(21,-35.5,2.5,YE.m,OL,1.6)
 +P(rr(-34,-61,9,14,3),PK.m,OL,2.1)+P('M-32-61V-66H-27V-61',YE.m,OL,2)+P('M20-49V-56H34V-49Z',BL.m,OL,2.1)+E(27,-57,8,4,CR.l,OL,2)
 +P('M-13-16L-15-1M13-16L15-1',0,OL,7)+P('M-13-16L-15-1M13-16L15-1',0,W.d,3.4)+P('M-19-24V-15q4 5 8 0q3 5 7 0q4 5 8 0q3 5 7 0q4 5 8 0V-24Z',p.d,OL,2.5)+E(0,-24,19,7,p.m,OL,2.5)+E(-3,-25.5,10,2.8,p.l));
add(61,'','','YE',86,-104,20,p=>sh(38,10)+box(64,24,14,W.l,W.m,W.d,6,0,0)+P(rr(-22,-18,44,12,4),W.l,OL,2.1)+C(0,-12,3,YE.m,OL,1.8)+two('M32-14H40V-20',4.4,2,'#D9D6E2')
 +E(-4,-34,24,7.4,'#5E4658',OL,2.5)+E(-4,-34.5,15,4.4,0,'#8D7488',1.4)+E(-4,-34.5,6,2,PK.m)
 +P('M24-34V-46Q24-54 14-54L6-52',0,OL,8)+P('M24-34V-46Q24-54 14-54L6-52',0,'#C99A56',4)+P('M10-50Q2-46-8-52L-34-60Q-40-88-14-98Q-2-90 2-74Q6-62 14-57Z',p.m,OL,3)+P('M10-50Q2-46-8-52L-26-57Q-6-62 2-74Q6-62 14-57Z',p.d,0,0,op(0.5))
 +`<g transform="translate(-24 -79) rotate(24)">`+E(0,0,12,21,p.l,OL,3)+E(2,1,7,14,p.d)+E(3,2,3.4,7,'#6B4656')+`</g>`+P('M0-36L18-45',0,OL,4.4)+P('M0-36L18-45',0,'#D9D6E2',2));
add(62,'','','PK',98,-83,28,p=>{let k='';for(let i=1;i<11;i++)k+=`M${-42+i*7.64} -39V-31`;return sh(50,10)+box(92,66,12,W.l,W.m,W.d,6,0,-3)+leg([-38,38],-5,0)+P(rr(-38,-64,76,14,4),W.l,OL,2.1)
 +P('M-18-52L-16-68H0L1-54L2-68H18L20-52Z',CR.l,OL,2.1)+P('M-13-63H-4M-13-58H-4M6-63H14M6-58H15',0,OL,1.5)
 +P(rr(-38,-28,76,20,4),W.d,OL,2.1,op(0.8))+P('M-47-44H47V-32Q47-28 43-28H-43Q-47-28-47-32Z',W.l,OL,3)+P('M-42-40H42V-31H-42Z',CR.l,OL,1.8)+P(k,0,OL,1.1)+P('M-37-40V-35.5M-29.5-40V-35.5M-14-40V-35.5M-6.5-40V-35.5M1-40V-35.5M16-40V-35.5M24-40V-35.5M32-40V-35.5',0,OL,3.4)
 +P('M-34-82H34L32-69q-5 5-9 0q-5 5-9 0q-5 5-9 0q-5 5-10 0q-5 5-9 0q-5 5-9 0q-5 5-9 0Z',p.m,OL,2.1)+kn(-28,28,-77,p.d,1.4)+P('M-32-73Q0-70 32-73',0,p.l,2)
 +P('M-12-12L-14-1M12-12L14-1',0,OL,7)+P('M-12-12L-14-1M12-12L14-1',0,W.m,3.4)+P('M-22-17Q-22-22-16-22H16Q22-22 22-17Q22-10 16-10H-16Q-22-10-22-17Z',p.m,OL,2.5)+P('M-16-18Q0-15 16-18',0,p.l,2.4)},{sit:[0,-20],hide:{x:0,y:-18,px:0,py:-80}});
add(63,'','','BL',68,-78,20,p=>sh(34,9)+leg([-22,22],-8,0)+box(62,12,12,W.l,W.m,W.d,5,0,-5)+E(0,-25,26,6.5,p.m,OL,2.1)+P('M-22-23q4 5 7 1q4 5 7 1q4 4 8 0q4 4 7-1q4 3 7-2',0,p.l,2.4)
 +P('M-15-74Q-32-66-32-49Q-32-28-16-25H16Q32-28 32-49Q32-66 15-74Z','#E4F1F2',OL,3)+P('M-30-56Q-15-52 0-56Q15-60 30-56Q32-28 16-26H-16Q-32-28-30-56Z','#A9D3DE')+P('M-26-34Q-10-39 4-34Q16-30 27-35Q22-26 16-26H-16Q-23-28-26-34Z',YE.l)
 +P('M-18-33Q-24-42-18-50M-14-33Q-10-40-14-46',0,GR.d,3)+P('M20-34Q26-42 21-49',0,GR.m,3)+P('M-6-47Q3-55 12-47L20-53V-39L12-45Q3-38-6-47Z','#F0976E',OL,2.1)+C(-1,-48,1.4,OL)+P('M6-50Q8-46 6-43',0,CR.l,2)+C(-10,-52,2,WH,0,0,op(0.8))+C(-7,-58,1.5,WH,0,0,op(0.8))
 +E(0,-74,16,4,CR.l,OL,2.5)+E(0,-73.5,11,2.2,'#A9D3DE')+hl('M-25-58Q-28-50-25-40',4,0.8)+P('M-15-74Q-32-66-32-49Q-32-28-16-25H16Q32-28 32-49Q32-66 15-74',0,OL,3));
const eye=(x,y,g=8)=>P(pt(x-g,y)+pt(x+g,y),0,CR.l,8,op(0.5))+C(x-g,y,2.5,OL)+C(x+g,y,2.5,OL)+P(pt(x-g-0.8,y-0.9)+pt(x+g-0.8,y-0.9),0,WH,1.3)+E(x-g-5,y+5,3.6,2.3,'#F08FA0',0,0,op(0.6))+E(x+g+5,y+5,3.6,2.3,'#F08FA0',0,0,op(0.6)),
 el=(x,y,a,b)=>`M${x-a} ${y}A${a} ${b} 0 1 0 ${x+a} ${y}A${a} ${b} 0 1 0 ${x-a} ${y}Z`,
 seam=(d,c)=>P(d,0,c,1.8,op(0.8));
add(64,'','','CR',62,-104,18,p=>sh(30,9)+cl('64a','M-14-68Q-27-90-20-101Q-10-106-6-90Q-4-78-4-68Z',p,[-28,-106,26,40],0)+cl('64b','M4-68Q4-90 14-100Q26-104 26-92Q38-84 33-72Q24-70 21-86Q18-76 15-66Z',p,[2,-106,36,40],0)+P('M-15-74Q-20-90-15-96Q-10-90-10-74Z',PK.l)
 +cl('64c',el(-26,-24,8,12),p,[-36,-40,20,30],0)+cl('64d',el(26,-24,8,12),p,[18,-40,20,30],0)+cl('64e','M-19-34Q0-44 19-34Q25-16 19-5Q0 2-19-5Q-25-16-19-34Z',p,[-26,-42,52,44],0)+cl('64f',el(-15,-4,11,7),p,[-28,-12,26,16],0)+cl('64g',el(15,-4,11,7),p,[4,-12,26,16],0)+E(-15,-3,5,3.2,PK.l)+E(15,-3,5,3.2,PK.l)
 +cl('64','M0-76Q28-76 29-54Q29-34 0-33Q-29-34-29-54Q-28-76 0-76Z',p,[-31,-78,62,46],0)+eye(0,-54,10)+P('M-3.5-50H3.5L0-46.5Z',PK.d,OL,1.4)+P('M0-46V-43M0-43Q-4-40-6-43M0-43Q4-40 6-43',0,OL,1.8)
 +P('M-20-36Q0-26 20-36L20-29Q0-19-20-29Z',PK.m,OL,2.1)+P('M8-28L5-12L16-13L17-30Z',PK.m,OL,2.1)+P('M8-16H14',0,CR.l,2));
add(65,'','','YE',68,-82,20,p=>sh(33,9)+cl('65a',el(-21,-71,10,10),p,[-32,-82,22,22],0)+cl('65b',el(21,-71,10,10),p,[10,-82,22,22],0)+C(-21,-70,4.6,p.l)+C(21,-70,4.6,p.l)
 +cl('65c',el(-28,-26,9,13),p,[-38,-42,20,32],0)+cl('65d',el(28,-26,9,13),p,[18,-42,20,32],0)+cl('65e','M-21-36Q0-44 21-36Q28-18 21-5Q0 3-21-5Q-28-18-21-36Z',p,[-28,-42,56,46],0)+E(0,-19,14,13,p.l)+kn(-9,10,-24,p.m,1.6)+kn(-9,10,-16,p.m,1.6)
 +cl('65f',el(-19,-6,12,9),p,[-32,-16,26,20],0)+cl('65g',el(19,-6,12,9),p,[6,-16,26,20],0)+C(-19,-5,5,p.l,p.d,1.4)+C(19,-5,5,p.l,p.d,1.4)
 +cl('65','M0-77Q31-77 32-55Q32-34 0-33Q-32-34-32-55Q-31-77 0-77Z',p,[-34,-78,68,46],0)+E(0,-46,12,9,CR.m,OL,1.8)+eye(0,-57,13)+P('M-4.5-51Q0-54 4.5-51Q3-46.5 0-46.5Q-3-46.5-4.5-51Z',OL)+P('M0-47V-43M-4-42Q0-39 4-42',0,OL,1.8)
 +P('M-5-32Q-20-39-19-30Q-18-23-5-29ZM5-32Q20-39 19-30Q18-23 5-29Z',PK.d,OL,2.1)+C(0,-31,4,PK.m,OL,2));
add(66,'','','BL',100,-66,24,p=>sh(42,9)+cl('66a','M26-30Q36-36 36-48Q28-54 25-63Q38-66 42-54Q49-64 57-58Q55-46 46-42Q46-24 32-16Z',p,[22,-68,38,54],0)
 +cl('66','M-42-20Q-44-50-12-52Q18-52 28-34Q36-22 38-16Q34-2 6 0H-20Q-40-2-42-20Z',p,[-45,-54,86,56],0,1,P('M-46-13Q-14-6 8-14Q24-20 40-14V4H-46Z',CR.l)+P('M-30-9V2M-19-7V2M-8-8V2M3-11V2M14-14V2M25-15V2',0,CR.d,2))
 +P('M-42-13Q-14-6 8-14',0,OL,1.8)+eye(-22,-26,9)+P('M-26-19Q-22-16-18-19',0,OL,1.8)+cl('66b','M2-16Q16-20 18-10Q18 0 8 0Q-2-6 2-16Z',p,[-2,-20,24,22],0,0)
 +P('M-10-52Q-10-62-18-63M-8-52Q-8-62 0-64',0,OL,5)+P('M-10-52Q-10-62-18-63M-8-52Q-8-62 0-64',0,'#D9EEF2',2.6));
add(67,'','','PK',86,-76,22,p=>sh(40,10)+cl('67a','M-22-30Q-42-22-42-10Q-42 0-33 0Q-25-1-27-8Q-20-10-14-20Z',p,[-44,-32,32,34],0)+cl('67b','M22-30Q42-22 42-10Q42 0 33 0Q25-1 27-8Q20-10 14-20Z',p,[12,-32,32,34],0)
 +cl('67c','M-16-26Q-22-10-24-4Q-22 4-14 3Q-7 1-8-7L-4-22Z',p,[-26,-28,24,32],0)+cl('67d','M16-26Q22-10 24-4Q22 4 14 3Q7 1 8-7L4-22Z',p,[2,-28,24,32],0)+cl('67e','M-7-24Q-8-8-7-2Q-4 5 0 5Q4 5 7-2Q8-8 7-24Z',p,[-9,-26,18,32],0)
 +cl('67','M0-73Q32-73 32-46Q32-32 22-24Q0-14-22-24Q-32-32-32-46Q-32-73 0-73Z',p,[-34,-76,68,60],0)+eye(0,-42,11)+C(0,-35,3.2,p.d,OL,1.8)
 +P(pt(-36,-5)+pt(36,-5)+pt(-16,-3)+pt(16,-3)+pt(0,-1),0,p.l,4)+P('M-9-73Q-20-83-21-74Q-20-66-9-71ZM9-73Q20-83 21-74Q20-66 9-71Z',YE.m,OL,2.1)+E(0,-73,10,4.5,YE.m,OL,2.1));
add(68,'','','GR',92,-96,22,p=>{let b='';for(const[x,y,a]of[[-6,-84,-20],[8,-72,30],[14,-56,55],[20,-40,50],[32,-24,40]])b+=R(x,y,a,P('M-8 4Q-6-9 0-9Q6-9 8 4Z',YE.m,OL,2.1));
 return sh(40,9)+b+cl('68a','M8-38Q26-34 34-20Q40-12 48-14Q46 0 28 0H6Z',p,[4,-40,46,42],0)+cl('68','M-18-86Q2-90 9-74Q12-62 10-50Q24-36 22-14Q20 0 4 0H-14Q-28-2-26-20Q-24-32-18-42Q-40-40-41-56Q-42-72-30-78Q-26-85-18-86Z',p,[-43,-90,68,92],0)
 +P('M-16-38Q-24-26-22-12Q-20-2-12-2H-2Q2-22-6-38Q-10-42-16-38Z',p.l)+P('M-20-28H-3M-22-19H-1M-21-10H-1',0,p.m,1.8)+cl('68b',el(-16,-4,12,7),p,[-30,-12,28,16],0,0)+cl('68c',el(14,-4,13,7),p,[0,-12,30,16],0,0)+P('M-2-38Q-14-36-16-28Q-12-24-6-28L2-30',p.m,OL,2.1)
 +P(pt(-19,-66),0,CR.l,8.4,op(0.5))+C(-19,-66,2.7,OL)+P(pt(-20,-67),0,WH,1.4)+E(-20,-58,4,2.5,'#F08FA0',0,0,op(0.6))+P('M-39-54Q-32-49-25-53',0,OL,1.8)+P(pt(-37,-63),0,OL,2)});
add(69,'','','PK',70,-80,20,p=>sh(33,9)+cl('69a','M-17-40Q-21-18-22-8Q-20 0 0 0Q20 0 22-8Q21-18 17-40Z',CR,[-24,-42,48,44],0)+P('M-18-36Q0-27 18-36L18-42H-18Z',SD,0,0,op(0.2))+eye(0,-20,8)+P('M-3-15Q0-12 3-15',0,OL,1.8)
 +cl('69','M0-80Q36-78 38-46Q38-36 20-34Q0-31-20-34Q-38-36-38-46Q-36-78 0-80Z',p,[-40,-82,80,52],0,1,[[-20,-58,7,6],[4,-66,8,6.5],[24,-52,6,6],[-3,-44,6,4.5],[-32,-42,4,4]].map(a=>E(...a,CR.l,CR.d,1.4)).join(''))+P('M-20-34Q0-29 20-34',0,CR.d,2.4)
 +P('M16-4Q22-12 28-6Q30 2 20 2Z',GR.m,OL,2)+P('M-26 1Q-28-10-22-10Q-19-6-20 1Z',GR.m,OL,2));
add(70,'','','CR',96,-112,20,p=>{const L=(x,y,a,k,c)=>P(`M0-32Q${N(x*0.4)} ${N(y*0.6-12)} ${x} ${y}`,0,OL,5)+P(`M0-32Q${N(x*0.4)} ${N(y*0.6-12)} ${x} ${y}`,0,GR.d,2.4)+`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">`+P('M0 8Q-10 14-19 5Q-25-8-17-21Q-9-33 0-36Q9-33 17-21Q25-8 19 5Q10 14 0 8Z',c.m,OL,2.8)+P('M0 8Q10 14 19 5Q25-8 17-21Q9-33 0-36Z',c.d,0,0,op(0.4))+P('M-22-6L-11-9M-17-20L-9-20M22-6L11-9M17-20L9-20',0,OL,3)+P('M0 6V-28M0-4L-9-1M0-4L9-1M0-15L-7-14M0-15L7-14',0,c.l,1.8)+'</g>';
 return sh(32,9)+L(-20,-74,-28,0.86,GR)+L(20,-76,26,0.86,{l:'#9FC092',m:'#86AF80',d:'#5C8A63'})+L(0,-78,0,0.86,GR)+L(-25,-50,-62,0.66,{l:'#9FC092',m:'#86AF80',d:'#5C8A63'})+L(26,-50,62,0.66,GR)
 +P('M-22-30L-18-6Q-17 0-11 0H11Q17 0 18-6L22-30Z',W.m,OL,3)+cl('70','M-25-34Q0-27 25-34L22-10Q0-4-22-10Z',p,[-27,-36,54,30],0)+E(0,-34,25,6.5,W.l,OL,2.5)+E(0,-33.5,19,4,'#7A5240')});
add(71,'','','PK',98,-70,20,p=>{const po=(x,c,w,h,id)=>cl(id,`M${x-w} ${-h}L${x-w+3}-5Q${x-w+4} 0 ${x-w+8} 0H${x+w-8}Q${x+w-4} 0 ${x+w-3}-5L${x+w} ${-h}Z`,c,[x-w,-h,w*2,h],0)+P(rr(x-w-2,-h-4,w*2+4,7,3),c.l,OL,2.1),sp=a=>P(a.map(([x,y])=>`M${x} ${y}l-2-2.5M${x} ${y}l2-2.5`).join(''),0,CR.l,1.4);
 return sh(46,9)+P('M-7-22V-54Q-7-64 1-64Q9-64 9-54V-22Z',GR.m,OL,3)+P('M9-34H17Q21-34 21-39V-46Q21-50 18-50Q14-50 14-46V-42H9ZM-7-28H-14Q-18-28-18-33V-39Q-18-43-15-43Q-11-43-11-39V-36H-7Z',GR.m,OL,2.5)+P('M4-60V-24M-2-58V-24',0,GR.d,1.8,op(0.7))+sp([[1,-52],[1,-42],[1,-32]])+C(1,-66,4.5,PK.m,OL,2)
 +P('M-32-44Q-16-44-15-30Q-16-18-32-17Q-48-18-49-30Q-48-44-32-44Z',GR.d,OL,3)+P('M-32-43V-18M-40-41Q-46-30-40-20M-24-41Q-18-30-24-20',0,GR.m,2)+sp([[-36,-32],[-28,-34],[-32,-25]])+[0,72,144,216,288].map(a=>R(-32,-45,a,E(0,-3.6,2.6,3.6,YE.m,OL,1.4))).join('')+C(-32,-45,2,PK.d)
 +P('M24-20Q18-38 28-40Q38-38 34-20Z',GR.m,OL,2.5)+P('M33-20Q32-32 41-32Q49-30 42-20Z',GR.l,OL,2.5)+sp([[28,-32],[29,-25],[40,-26]])
 +po(-32,p,14,17,'71a')+po(33,p,14,17,'71c')+po(1,CR,16,21,'71b')});
add(72,'','','BL',66,-99,16,p=>{const F=(x,y,r,c,k=6)=>{let s='';for(let i=0;i<k;i++)s+=R(x,y,i*360/k,E(0,-r*0.72,r*0.5,r*0.62,c.m,OL,1.8));return s+C(x,y,r*0.42,c==YE?PK.d:YE.m,OL,1.6)},st=(d)=>P(d,0,OL,4.6)+P(d,0,GR.d,2.2);
 return sh(26,8)+st('M-4-40Q-10-60-18-70M0-40Q0-64 2-80M5-40Q12-58 20-66M-6-42Q-18-50-26-52M6-42Q18-50 25-48')+P('M-8-54Q-22-52-22-62Q-10-64-8-54ZM8-52Q20-46 24-56Q12-62 8-52Z',GR.m,OL,2)+C(-27,-53,4.5,PK.l,OL,1.8)+C(26,-48,4.5,YE.l,OL,1.8)+F(-18,-72,11,PK)+F(20,-68,10,YE,7)+F(2,-83,12,CR,8)
 +P('M-10-42H10Q9-34 17-28Q24-20 20-8Q17 0 9 0H-9Q-17 0-20-8Q-24-20-17-28Q-9-34-10-42Z',CR.m,OL,3)+cl('72','M-20-25Q0-19 20-25Q24-16 20-8Q0-2-20-8Q-24-16-20-25Z',p,[-24,-28,48,26],0)+P('M-20-25Q0-19 20-25M-20-8Q0-2 20-8',0,p.l,2.8)+E(0,-42,10.5,3.2,CR.d,OL,2.1)+hl('M-13-26Q-15-29-10-33')});
add(73,'','','PK',72,-93,16,p=>{const ro=(x,y,r,c)=>C(x,y,r,c.m,OL,2.4)+P(`M${x-r*0.1} ${y}q${N(r*0.3)}-${N(r*0.4)} ${N(r*0.4)} 0q0 ${N(r*0.6)}-${N(r*0.7)} ${N(r*0.4)}q-${N(r*0.6)}-${N(r*0.4)}-${N(r*0.2)}-${N(r*0.9)}q${N(r*0.7)}-${N(r*0.5)} ${N(r*1.1)} ${N(r*0.2)}`,0,c.d,1.9)+P(pt(x-r*0.5,y-r*0.6),0,WH,2.4,op(0.6));
 return sh(26,8,8,0)+P('M-26-54Q-40-62-34-74Q-22-68-20-54ZM24-54Q38-62 34-74Q22-70 18-54ZM-6-78Q-8-90 2-92Q10-86 6-76Z',GR.m,OL,2.4)+ro(-13,-74,11,YE)+ro(12,-76,11,p)+ro(-22,-59,10,p)+ro(23,-60,10,BL)+ro(0,-61,13,PK==p?CR:PK)
 +cl('73','M-34-52Q-18-46-10-52Q0-46 10-52Q20-46 34-52L10-14Q0-10-10-14Z',CR,[-36,-54,72,44],0)+P('M-33-50L-2-14M0-48L-6-14',0,CR.d,2)+P('M-9-12Q-14-2-13 0H13Q14-2 9-12Z',CR.m,OL,2.5)
 +P('M-2-14Q-20-24-20-14Q-19-6-2-11ZM2-14Q20-24 20-14Q19-6 2-11Z',p.m,OL,2.1)+P('M-3-11L-9 2L-3 0ZM3-11L9 2L3 0Z',p.d,OL,2)+C(0,-13,4,p.l,OL,2)});
add(74,'','','YE',72,-107,20,p=>{let l='';for(const[x,y]of[[-18,-74],[-6,-84],[8,-78],[20,-70],[-12,-62],[4,-64],[-24,-60],[14,-90],[-2,-98]])l+=`M${x-4} ${y}q4 5 8 0`;return sh(32,9)+two('M0-20Q3-36 0-56M1-42Q10-48 14-56M1-38Q-8-44-12-52',9,5,W.d)
 +P('M-20-50Q-36-50-35-64Q-36-76-24-79Q-26-92-12-96Q-4-110 8-103Q22-104 22-90Q36-86 34-72Q38-56 24-52Q12-44 0-51Q-10-44-20-50Z',GR.m,OL,3)+P('M22-90Q36-86 34-72Q38-56 24-52Q12-44 0-51Q-10-44-20-50Q8-54 18-66Q26-76 22-90Z',GR.d,0,0,op(0.45))+P(l,0,GR.d,2,op(0.8))+hl('M-26-70Q-26-74-20-75M-16-90Q-12-96-6-97',3.4)
 +[[-20,-62],[10,-74],[22,-60],[-4,-90]].map(([x,y])=>C(x,y,4.8,PK.m,OL,1.9)+P(pt(x-1.5,y-1.5),0,WH,2)).join('')
 +cl('74','M-20-22L-17-5Q-16 0-10 0H10Q16 0 17-5L20-22Z',p,[-22,-24,44,26],0)+P(rr(-23,-28,46,9,4),p.l,OL,2.5)+E(0,-28,16,2.6,'#7A5240')},{hide:{x:2,y:-46,px:2,py:-101}});
add(75,'','','PK',94,-58,24,p=>sh(41,9)+E(0,-9,42,13,W.d,OL,3)+E(0,-13,42,13,W.m,OL,3)+E(0,-13,35,9.5,W.l,W.d,1.6)+two('M-41-16Q-48-12-41-8M41-16Q48-12 41-8',6,3,W.d)
 +P('M-4-34Q9-36 7-27Q5-20-6-21',0,OL,7)+P('M-4-34Q9-36 7-27Q5-20-6-21',0,CR.m,3.4)+P('M-31-39Q-32-16-26-13Q-17-9-8-13Q-2-16-3-39Z',CR.m,OL,3)+cl('75','M-31.5-32Q-17-27-3-32Q-3-22-5-18Q-17-13-29-18Q-31-24-31.5-32Z',p,[-33,-34,32,20],0)+E(-17,-39,14,4.5,'#8E5B47',OL,2.5)+P(rr(-24,-43,8,6,2),CR.l,OL,1.6)+P(rr(-15,-42,8,6,2),PK.l,OL,1.6)+P('M-20-49Q-24-53-20-57M-12-49Q-8-53-12-58',0,WH,2.2,op(0.85))
 +E(22,-11,17,5.5,CR.l,OL,2.1)+[[15,-15],[29,-15],[22,-22]].map(([x,y])=>E(x,y,8.5,5.5,'#D9A066',OL,2.1)+P(pt(x-3,y-1)+pt(x+2,y-2.5)+pt(x+3,y+1.5),0,'#7A4A3C',2.6)).join(''));
add(76,'','','PK',68,-76,20,p=>sh(30,8)+P('M-15 0Q-6-4-5-16H5Q6-4 15 0Q0 4-15 0Z',CR.m,OL,2.5)+E(0,-18,34,8,CR.d,OL,2.5)+E(0,-21,34,8,CR.l,OL,2.5)
 +P('M-26-50V-26A26 7 0 0 0 26-26V-50Z','#F0D3A2',OL,3)+P('M-26-36A26 7 0 0 0 26-36',0,p.d,3.4)+P('M20-46H26V-26Q24-22 16-20.5Z',SD,0,0,op(0.15))
 +P('M-26-52A26 8 0 0 1 26-52V-44q-3 7-7 1q-3 9-7 2q-3 6-6 1q-3 9-7 0q-3 5-6-1q-4 8-7-1q-3 4-6-2Z',p.m,OL,3)+E(0,-53,25,7,p.l)+[-17,0,17].map(x=>P(`M${x-5} ${x?-55:-52}Q${x-5} ${x?-61:-58} ${x} ${x?-64:-62}Q${x+5} ${x?-61:-58} ${x+5} ${x?-55:-52}Z`,CR.l,OL,1.8)).join('')
 +P('M0-60Q-8-64-7-70Q-4-74 0-72Q4-74 7-70Q8-64 0-60Z','#D5566B',OL,2.1)+P('M-5-73L0-70L5-73L0-76Z',GR.m,OL,1.6)+P(pt(-2,-67)+pt(2,-66),0,YE.l,1.5));
add(77,'','','GR',76,-66,20,p=>{const m=(x,y,r=11)=>C(x,y,r,'#F2A65A',OL,2.4)+P(`M${x+r*0.55} ${N(y-r*0.7)}Q${N(x+r*1.1)} ${N(y+r*0.4)} ${N(x-r*0.2)} ${N(y+r*0.85)}Q${N(x+r*0.7)} ${N(y+r*0.3)} ${N(x+r*0.55)} ${N(y-r*0.7)}Z`,'#D9803F',0,0,op(0.55))+P(pt(x-r*0.4,y-r*0.4),0,WH,3,op(0.6))+P(`M${x-3} ${N(y-r+2)}L${x} ${N(y-r+4)}L${x+3} ${N(y-r+2)}`,0,GR.d,2.2);
 return sh(36,9)+m(-14,-41)+m(13,-42)+m(0,-50)+m(-23,-33,10)+m(23,-33,10)+m(0,-35,12)+P('M2-61Q8-70 16-64Q10-56 2-61Z',GR.m,OL,2)
 +P('M-33-28L-27-5Q-26 0-20 0H20Q26 0 27-5L33-28Z',W.m,OL,3)+P('M-30-12Q0-6 30-12M-19-24L-16-1M-6-23V0M6-23V0M19-24L16-1',0,W.d,2)+P('M24-26L20-1Q26-1 27-5L33-28Z',W.d,0,0,op(0.45))
 +cl('77','M-36-32Q0-24 36-32L33-17q-6 6-11 1q-5 6-11 1q-5 6-11 0q-6 6-11 0q-6 5-11-1q-6 5-11-1Z',p,[-38,-34,76,24],0)+P('M-36-32Q0-24 36-32',0,p.l,3)});
add(78,'','','YE',62,-112,16,p=>E(0,-78,38,34,'#FFE3A6',0,0,op(0.14))+sh(24,7)+two('M0-6V-80',7,3.4,W.m)+E(0,-3,20,6,W.d,OL,2.5)+E(0,-6,20,6,W.l,OL,2.5)
 +cl('78','M-14-110Q0-114 14-110Q24-96 29-76Q0-66-29-76Q-24-96-14-110Z',p,[-31,-114,62,48],0,1,E(-2,-84,14,18,'#FFF6D8',0,0,op(0.45)))+P('M-29-76Q0-66 29-76',0,p.d,2.4)+[-24,-16,-8,0,8,16,24].map(x=>{const y=-76+(1-x*x/841)*5+1;return P(`M${x} ${N(y)}v7`,0,OL,3.6)+P(`M${x} ${N(y)}v7`,0,p.l,1.8)}).join('')+E(0,-110.5,14,3,p.l,OL,2)
 +two('M10-70V-54',3.4,1.2,CR.l)+C(10,-52,3,PK.d,OL,1.8),{light:[0,-86]});
add(79,'','','YE',66,-78,18,p=>{const st=(R0,r)=>{let d='';for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*0.4,b=a+Math.PI*0.2,c=a-Math.PI*0.2,f=(u,v)=>N(Math.cos(u)*v)+' '+N(-42+Math.sin(u)*v);d+=(i?'L':'M')+f(c,r)+'L'+f(a-0.13,R0*0.92)+'Q'+f(a,R0*1.06)+' '+f(a+0.13,R0*0.92)+'L'+f(b,r)}return d+'Z'};
 return E(0,-42,44,40,'#FFE3A6',0,0,op(0.16))+sh(28,8)+two('M0-14V-6',8,4,W.m)+P(rr(-22,-8,44,9,4),W.m,OL,2.5)+hl('M-17-5.5H4')+cl('79',st(35,19),p,[-36,-78,72,70],0,0,E(0,-42,20,19,'#FFF8E0',0,0,op(0.5)))+eye(0,-42,6.5)+P('M-3-37Q0-34 3-37',0,OL,1.8)},{light:[0,-42]});
add(80,'','','PK',72,-64,18,p=>{const c=(x,h,w,a,id)=>C(x,-h-13,13,'#FFE3A6',0,0,op(0.25))+P(`M${x-w} ${-h}V-9A${w} 4 0 0 0 ${x+w}-9V${-h}Z`,a.m,OL,2.5)+P(`M${x+w*0.4} ${-h+3}H${x+w-1}V-8Q${x+w*0.8}-6 ${x+w*0.4}-5.5Z`,a.d,0,0,op(0.45))+E(x,-h,w,3.6,a.l,OL,2.1)+P(`M${x-w+1} ${-h+1}v8q3 4 4-1v-4`,a.l,OL,1.6)+P(`M${x} ${-h-1}v-5`,0,OL,2)+P(`M${x} ${-h-5}Q${x-6} ${-h-9} ${x} ${-h-19}Q${x+6} ${-h-9} ${x} ${-h-5}Z`,'#F7B45E',OL,1.8)+P(`M${x} ${-h-6}Q${x-2.5} ${-h-9} ${x} ${-h-12}Q${x+2.5} ${-h-9} ${x} ${-h-6}Z`,'#FFF3C0');
 return sh(35,9)+E(0,-5,36,9,W.d,OL,2.5)+E(0,-8,36,9,W.l,OL,2.5)+c(-1,44,10,p)+c(-21,25,9,CR)+c(20,31,9,p)+P('M-9-6q4-6 8 0q4-6 8 0',0,GR.d,2.4)+C(-1,-6,2.6,PK.d,OL,1.4)},{light:[0,-52]});
add(81,'','','CR',60,-78,18,p=>{let a='';for(const y of[-66,-57,-48,-39,-30,-21]){const w=Math.sqrt(Math.max(0,1-((y+43)/33)**2))*29;a+=`M${N(-w)} ${y}Q0 ${y+7} ${N(w)} ${y}`}
 return E(0,-42,42,40,'#FFE3A6',0,0,op(0.16))+sh(26,8)+two('M-13-10L-17 0M13-10L17 0M0-9V1',6,3,W.d)+cl('81',el(0,-43,29,32),p,[-31,-77,62,66],0,0,E(-1,-42,19,22,'#FFE9B4',0,0,op(0.55)))+P(a,0,p.d,1.7)+P(rr(-12,-79,24,8,3),W.m,OL,2.4)+P(rr(-14,-15,28,8,3),W.m,OL,2.4)+P('M12-50Q18-55 17-62M14-54l6 0M15-57l-5-3',0,GR.d,1.8)+[0,72,144,216,288].map(z=>R(12,-47,z,E(0,-3,2.2,3,PK.m))).join('')+C(12,-47,1.5,YE.m)},{light:[0,-43]});
})();
(()=>{
const{P,E,C,G,q,rr,pt,star,glow,ball,mx,op,N,OL,W,PK,YE,BL,GR,CR,I}=RMB.h,SH='#4D2F45',WH='#FFFFFF';
const S=(d,x=4,y=5)=>`<g transform="translate(${x} ${y})">${P(d,SH,0,0,op(0.2))}</g>`,ln=(d,c,a=5,b=2.5)=>P(d,0,OL,a)+P(d,0,c,b),
 T=(x,y,a,s,k=1)=>`<g transform="translate(${N(x)} ${N(y)}) rotate(${N(a)}) scale(${N(k)})">${s}</g>`,
 nail=(x,y)=>C(x,y,3.4,'#D9DBE4',OL,2)+C(x-1,y-1,1,WH),shine=(d,w=2.4,o=0.55)=>P(d,0,WH,w,op(o)),
 kn=(x0,y0,x1,y1,c,a=7,b=6,w=1.6,o=1)=>{let d='';for(let y=y0;y<y1;y+=b)for(let x=x0;x<x1;x+=a)d+=`M${N(x)} ${N(y)}l${N(a*0.42)} ${N(b*0.62)}l${N(a*0.42)} ${N(-b*0.62)}`;return P(d,0,c,w,op(o))},
 fab=(id,d,p,pat,b,st,sh='')=>`<clipPath id="${id}"><path d="${d}"/></clipPath>`+P(d,p.m)+`<g clip-path="url(#${id})">${pat?pat(...b):st}${sh}</g>`+P(d,0,OL,3),
 dk=(d,o=0.16)=>P(d,OL,0,0,op(o)),
 board=(x,y,w,h=10,r=3)=>P(rr(x,y,w,h,r),W.m,OL,3)+P(rr(x+1.5,y+1.5,w-3,h*0.36,1),W.l)+P(`M${N(x+3)} ${N(y+h-2)}H${N(x+w-3)}`,0,W.d,2),
 add=(k,L)=>L.forEach(([no,n,c,col,s,w,top,o={}])=>{const f=(p,t)=>s(p||RMB.h[col],t);RMB.item[k][no]={...I(n,f,w,top,k=='f'?54:0,o),c,col}});
const leaf=(x,y,a,l,w,c)=>T(x,y,a,P(`M0 0Q${-w} ${N(-l*0.45)} 0 ${-l}Q${w} ${N(-l*0.45)} 0 0Z`,c.m,OL,2.2)+P(`M0-2V${N(-l*0.7)}`,0,c.d,1.4));
const yclock=p=>S('M-29 0A29 29 0 1 0 29 0A29 29 0 1 0-29 0Z')+ln('M-35-34L31 33M35-34L-31 33',YE.m,5.5,3)+C(-35,-34,4.4,PK.d,OL,2.2)+C(35,-34,4.4,PK.d,OL,2.2)+C(0,0,29,p.m,OL,3)
 +P('M-26-6Q-16-23 4-26M-26 1Q-20-14-4-21M-25 9Q-24-4-16-13M26 6Q16 23-4 26M26-1Q20 14 4 21M25-9Q24 4 16 13',0,p.d,2.2)+P('M9-25Q20-20 25-7M9-20Q17-16 21-7M-9 25Q-20 20-25 7M-9 20Q-17 16-21 7',0,p.l,2.4)+shine('M-22-13Q-17-21-9-24')
 +C(0,0,17.500,CR.l,OL,2.500)+P('M-11-6A13 13 0 0 1-3-13',0,'#F6E3D2',2.4)+P('M0-14V-12.500M0 12.500V14M-14 0H-12.500M12.500 0H14',0,OL,2.2)+P('M0-9.500V0L6.500 4',0,OL,3)+C(0,0,2.2,PK.d,OL,1.3)+P('M20 21Q33 26 30 36Q26 42 20 37',0,OL,4.6)+P('M20 21Q33 26 30 36Q26 42 20 37',0,p.m,2.4);
const mirror=p=>{let a='',b='';for(let i=0;i<16;i++){const t=i/16*Math.PI*2,x=Math.cos(t)*27,y=2+Math.sin(t)*27;a+=C(x,y,7,p.m,OL,2.4);b+=C(x*1.05,2+(y-2)*1.05,2.2,p.l)}return S('M-34 2A34 34 0 1 0 34 2A34 34 0 1 0-34 2Z')+P('M-15-28L0-43L15-28',0,OL,2.4)+nail(0,-43)+a+b+C(0,2,25.500,p.m)+C(0,2,24,0,p.d,1.6)+C(0,2,21,'#CFE6EC',OL,3)+P('M-20-3A20.500 20.500 0 0 1 2-18L-18 8A20 20 0 0 1-20-3Z',WH,0,0,op(0.6))+P('M-10 17L16-8M-1 19L18 4',0,WH,3,op(0.75))+P('M20 7A20.500 20.500 0 0 1-4 22',0,'#9CC0CA',2.4)};
const cup=(x,y,c)=>G(x,y,1,P('M7-9Q15-9 13-3Q11 1 5 0',0,OL,2.500)+P('M-9-12Q-9 1-3 1H3Q9 1 9-12Z',c.m,OL,2.500)+P('M4-10Q4-1 1 0H3Q8-1 8-10Z',c.d,0,0,op(0.5))+E(0,-12,9,2.6,c.l,OL,2.2));
const tshelf=p=>S('M-38 12H38V23H-38Z')+P('M-27 20L-27 31L-16 20ZM27 20L27 31L16 20Z',W.d,OL,2.500)+P('M-9-6Q-21-10-21-20L-26-22M-21-20',0,OL,7)+P('M-9-6Q-21-10-21-20L-25-21.500',0,p.m,3.4)+P('M15-19Q28-22 26-10Q24-1 14-3',0,OL,6)+P('M15-19Q28-22 26-10Q24-1 14-3',0,p.m,2.8)
 +P('M-12 11Q-20-2-12-15Q-7-22 2-22Q12-22 17-15Q24-2 16 11Z',p.m,OL,3)+P('M10-20Q24-10 15 10H8Q17-6 10-20Z',p.d,0,0,op(0.45))+P('M-15-9H19L20 1H-16Z',CR.m)+kn(-14,-7,18,0,p.d,6,7,1.8)+P('M-15-9H19M-16 1H20',0,OL,1.6)+shine('M-10-14Q-7-18-2-19')+E(2,-22,8.500,2.8,p.l,OL,2.4)+C(2,-27,3.4,YE.m,OL,2.2)
 +cup(-28,10,YE)+cup(29,10,BL)+board(-38,11,76);
const pshelf=p=>{const po=(x,c)=>P(`M${x-10}-9L${x-8} 8H${x+8}L${x+10}-9Z`,c.m,OL,2.500)+kn(x-8,-3,x+7,8,c.d,5.4,6,1.5)+P(rr(x-12,-13,24,6,2.500),c.l,OL,2.500);return S('M-38 8H38V18H-38Z')+P('M-34 8L0-42L34 8',0,OL,2.6)+nail(0,-42)
 +leaf(-20,-12,-48,17,6,GR)+leaf(-20,-12,46,17,6,GR)+leaf(-20,-12,-18,23,6.500,GR)+leaf(-20,-12,18,22,6.500,GR)+P('M18-12V-22M12-12V-17M24-12V-18',0,GR.d,2.4)+C(18,-27,5.500,GR.m,OL,2.4)+C(9,-20,5.500,GR.m,OL,2.4)+C(27,-21,5.500,GR.m,OL,2.4)+C(18,-16.500,6,GR.m,OL,2.4)+P('M16-29h1M8-22h1M25-23h1',0,GR.l,2.4)
 +po(-20,p)+po(18,BL)+board(-38,8,76)
 +P('M26-7Q35-4 33 8Q30 18 35 26Q37 31 33 37',0,OL,2.6)+[[33,9,70],[32,17,-80],[35,24,75],[34,31,-70],[33,37,170]].map(([x,y,a])=>leaf(x,y,a,10,4.500,GR)).join('')};
const cal=p=>{let d='',i;for(i=0;i<20;i++)if(i!=12&&i>1)d+=pt(-19+i%5*9.500,5+(i/5|0)*7.500);return S(rr(-29,-31,58,66,4))+P(rr(-27,-26,56,62,3),CR.d,OL,2.500)+P('M-29-30H29V25L19 35H-29Z',CR.l,OL,3)+P('M19 35V27Q19 25 21 25H29Z',CR.d,OL,2.4)
 +P('M-29-26Q-29-30-25-30H25Q29-30 29-26V-2H-29Z',p.m,OL,3)+P('M-29-8Q-14-16 0-8T29-8V-2H-29Z',p.d,0,0,op(0.5))+ball(-7,-13,8.500,YE.m,YE.d)+P('M0-8Q8-4 14-10Q18-14 22-9',0,YE.m,2.4)+shine('M-25-26.500H8')
 +P(d,0,'#C9AFA6',4.4)+P('M0 25Q-7 20-5 17Q-2 14 0 18Q2 14 5 17Q7 20 0 25Z',PK.d)+[-20,-7,7,20].map(x=>ln(`M${x}-35V-26`,'#D9DBE4',5,2.2)).join('')};
const macrame=p=>{let a='',b='',i;for(i=0;i<13;i++){const x=-27+i*4.500,y=33-Math.abs(i-6)*3.6;a+=`M${N(x)} 0V${N(y)}`;b+=`M${N(x)}-2V${N(y)}`}const D='M-29-24H29V-4L0 17L-29-4Z';return S('M-29-24H29V10L0 34L-29 10Z')+P(a,0,OL,6)+P(b,0,p.l,3.2)+P('M-27 4V10M-18 8V14M-9 14V20M0 19V25M9 14V20M18 8V14M27 4V10',0,p.d,1.6)
 +fab('wi45',D,p,0,0,P('M-29-24L0-3L29-24M-29-4L0-24L29-4M-14.500 6L0-3L14.500 6',0,p.d,5.5)+P('M-29-24L0-3L29-24M-29-4L0-24L29-4M-14.500 6L0-3L14.500 6',0,p.l,2.2)+P('M-29-6L0 14L29-6',0,p.l,2))+[[-14.500,-13.700],[14.500,-13.700],[0,-3]].map(([x,y])=>C(x,y,3.6,YE.m,OL,2)).join('')
 +ln('M-36-26H36',W.m,7.500,4.2)+C(-36,-26,4,W.l,OL,2.4)+C(36,-26,4,W.l,OL,2.4)+P('M-25-29L0-43L25-29',0,OL,2.4)+nail(0,-43)};
const feather=(x,y,a,c,k=1)=>T(x,y,a,P('M0 0Q-8 6-6 15L-3 17L-5 19Q-3 24 0 28Q6 22 6 13Q6 5 0 0Z',c.m,OL,2.2)+P('M0 2V23M0 9L-3 6M0 14L-3 11M0 11L3 8M0 17L3 14',0,c.d,1.4),k);
const dream=p=>{const n=8,r=19;let a='',b='';for(let i=0;i<n;i++){const t=i/n*6.283,u=(i+0.5)/n*6.283,v=(i+1)/n*6.283;a+=`M${N(Math.cos(t)*r)} ${N(-12+Math.sin(t)*r)}Q${N(Math.cos(u)*11)} ${N(-12+Math.sin(u)*11)} ${N(Math.cos(v)*r)} ${N(-12+Math.sin(v)*r)}`;b+=`M${N(Math.cos(u)*13.500)} ${N(-12+Math.sin(u)*13.500)}Q${N(Math.cos(v)*6)} ${N(-12+Math.sin(v)*6)} ${N(Math.cos(u+0.785)*13.500)} ${N(-12+Math.sin(u+0.785)*13.500)}`}
 let w='';for(let i=0;i<20;i++){const t=i/20*6.283;w+=`M${N(Math.cos(t)*18.500)} ${N(-12+Math.sin(t)*18.500)}L${N(Math.cos(t+0.16)*24.500)} ${N(-12+Math.sin(t+0.16)*24.500)}`}
 return E(4,-7,24,24,0,SH,7,op(0.18))+P('M0-36V-44',0,OL,2.4)+nail(0,-44)+C(0,-12,20,CR.l,0,0,op(0.55))+P(a+b,0,'#B58A9A',1.6)+C(0,-12,21.500,0,OL,10.500)+C(0,-12,21.500,0,p.m,6)+P(w,0,p.d,1.8)+C(0,-12,3.4,YE.m,OL,2)+P('M-15 5V14M0 10V18M15 5V14',0,OL,2.2)+C(-15,10,3,PK.d,OL,1.8)+C(0,14,3,YE.m,OL,1.8)+C(15,10,3,BL.d,OL,1.8)+feather(-15,14,6,p)+feather(0,18,0,CR,1)+feather(15,14,-6,p)};
const sconce=p=>T(-13,1,0,glow(2,-8,44,40,'#FFE9A8',0.022,16)+S(rr(-9,2,18,30,8))+P(rr(-9,2,18,30,8),W.m,OL,3)+P('M-5 7V24',0,W.l,3)+ln('M0 22Q18 28 18 10',YE.d,6,3)+C(0,22,3.4,YE.m,OL,2)+P('M13 11H23V5H13Z',YE.d,OL,2.4)+fab('wi47','M6-30H30L38 6Q18 12-2 6Z',p,0,0,P('M3-18Q18-14 33-18M0-6Q18-1 36-6',0,CR.l,4,op(0.8))+kn(-2,-29,38,-19,p.d)+kn(-2,-14,38,-8,p.d)+kn(-2,-1,38,8,p.d),dk('M24-32H42V14H31Z'))+shine('M9-25L4-2',3,0.6)+E(18,-30,12,2.8,'#FFF3C4',OL,2.4));
const lantern=p=>T(3,0,0,glow(8,6,40,40,'#FFE9A8',0.024,16)+S(rr(-32,-36,12,40,5))+P(rr(-32,-36,12,40,5),W.m,OL,3)+P('M-28-31V-6',0,W.l,2.6)+ln('M-26-24H-6Q10-26 9-14M-26-4Q-10-6-8-24','#8D7C8C',5.500,2.6)+P('M9-15V-10',0,OL,2.4)+P('M-3-3Q-2-11 9-11Q20-11 21-3Z',p.m,OL,3)+C(9,-12,3,p.l,OL,2)+P('M-3-3H21L24 26H-6Z','#FFF0B8',OL,3)+P('M9 23Q0 18 6 9Q8 12 9 5Q18 13 15 19Q13 23 9 23Z','#F2A25C')+P('M9 23Q5 19 9 14Q13 19 9 23Z','#FFF6D0')+P('M1-3L0 26M17-3L18 26',0,OL,2.2)+shine('M-1 2L-2.500 20',2.4,0.9)+P(rr(-9,25,36,8,3),p.m,OL,3)+P('M-6 27.500H14',0,p.l,2)+P('M9 33V37',0,OL,3));
const beanie=(x,y,c,id,a=0)=>T(x,y,a,P('M-16 8Q-18-20 0-20Q18-20 16 8Z',c.m,OL,3)+P('M8-18Q18-12 15 8H9Q12-6 8-18Z',c.d,0,0,op(0.5))+kn(-12,-10,13,2,c.d,6.500,6,1.6)+shine('M-11-4Q-10-13-4-16')+P(rr(-18,2,36,11,4),c.l,OL,2.6)+P('M-13 5V10M-8 5V10M-3 5V10M2 5V10M7 5V10M12 5V10',0,c.d,1.8)+C(0,-22,6.500,c.l,OL,2.6)+P('M-3-23l2 1M2-25l-1 2M1-20l2 1',0,c.d,1.4));
const hats=p=>S(rr(-41,-30,82,11,4))+S('M-38 22Q-38-14-20-14Q-3-14-3 22ZM3 22Q3-14 21-14Q39-14 38 22Z',5,5)+board(-41,-30,82,11)+[-20,20].map(x=>ln(`M${x}-24V-16`,W.l,6,3)+C(x,-24.500,4,W.l,OL,2.4)).join('')+beanie(-20,10,p)+beanie(20,12,YE);
const scarves=(p,t)=>S(rr(-40,-32,80,11,4))+S('M-28-20H8V34H-28Z')+board(-40,-32,80,11)
 +ln('M17 22V29M22 22V30M27 22V29',BL.l,4.4,2)+fab('wi51','M13-22Q12 0 15 23H29Q32 0 27-22Z',BL,0,0,P('M10-7H34M10 8H34',0,CR.l,5)+kn(12,-20,32,-10,BL.d)+kn(12,-2,32,4,BL.d)+kn(12,13,32,22,BL.d))
 +ln('M-24 30V38M-18 30V39M-12 30V38M-6 30V39M0 30V38M5 30V39',p.l,5,2.4)+fab('wi50','M-26-23H7Q9 6 9 31H-28Q-28 6-26-23Z',p,t,[-30,-25,42,60],P('M-30-9H12V-3H-30ZM-30 16H12V22H-30Z',CR.l)+kn(-28,-21,10,-10,p.d)+kn(-28,1,10,14,p.d)+kn(-28,25,10,31,p.d)+kn(-28,-8,10,-4,p.m)+kn(-28,17,10,21,p.m),dk('M-2-25H12V34H0Z')+P('M-22-25V32',0,WH,3,op(0.25)))
 +C(-10,-26.500,4,W.l,OL,2.4)+C(20,-26.500,4,W.l,OL,2.4);
const tools=p=>S(rr(-34,-30,68,62,6))+P(rr(-34,-30,68,62,6),p.m,OL,3)+P(rr(-29,-25,58,52,3),p.l)+P([0,1,2,3,4].map(j=>[0,1,2,3,4,5].map(i=>pt(-24+i*9.600,-20+j*10.500)).join('')).join(''),0,p.d,2.4,op(0.7))+shine('M-29-27.500H8')
 +P('M-16-19V-14',0,OL,2.4)+P('M-19 3L-11-14M-13 3L-21-14',0,OL,6.500)+P('M-19 3L-11-14M-13 3L-21-14',0,'#DDE3EA',3.2)+C(-16,-5,1.8,OL)+C(-22,9,5.500,0,OL,6.500)+C(-10,9,5.500,0,OL,6.500)+C(-22,9,5.500,0,PK.d,3)+C(-10,9,5.500,0,PK.d,3)
 +P(rr(2,-19,11,41,2),YE.m,OL,2.6)+P('M2-13H7M2-7H9M2-1H7M2 5H9M2 11H7M2 17H9',0,OL,1.8)+C(7.500,-23,2.4,'#D9DBE4',OL,1.8)+ln('M23-16V21M23-16Q20-22 25-23',BL.m,5,2.4)+P(rr(20,0,6,12,2.500),PK.m,OL,2);
add('w',[[40,'','','PK',yclock,80,-40],[41,'','','BL',mirror,70,-46],[42,'','','PK',tshelf,80,-33],[43,'','','YE',pshelf,82,-45],[44,'','','PK',cal,62,-38],[45,'','','YE',macrame,82,-46],[46,'','','PK',dream,52,-47],[47,'','','PK',sconce,50,-34,{light:[5,-8]}],[48,'','','GR',lantern,62,-38,{light:[12,12]}],[49,'','','PK',hats,84,-32],[50,'','','PK',scarves,82,-34,{pat:1}],[51,'','','GR',tools,70,-32]]);
const cord=(d='M-42-20Q0 4 42-20')=>P(d,0,OL,2.6)+C(-42,-20,3.4,W.l,OL,2.2)+C(42,-20,3.4,W.l,OL,2.2),peg=(x,y)=>P(rr(x-2.2,y-5,4.4,10,1.5),W.l,OL,1.8);
const cards=p=>{const cd=(x,y,a,f,s)=>T(x,y,a,S(rr(-11,0,22,28,2),3,4)+P(rr(-11,0,22,28,2),CR.l,OL,2.6)+P(rr(-8,3,16,18,1),f)+s+P('M-7 24.500H3',0,CR.d,2)+peg(0,0));
 return cord()+cd(-27,-13,7,BL.l,P('M-8 21V14L-3 8L1 13L4 10L8 15V21Z',GR.m)+C(4,7,2.4,YE.m))+cd(0,-8,-2,p.l,ball(0,12,6,p.m,p.d))+cd(27,-13,-8,YE.l,P('M0 19Q-7 14-6 10Q-3 6 0 10Q3 6 6 10Q7 14 0 19Z',PK.d))};
const lights=p=>{const L=[[-31,-14,8],[-16,-6,3],[0,-3,0],[16,-6,-3],[31,-14,-8]],st=(k,r)=>{let d='';for(let i=0;i<5;i++){const a=-1.5708+i*1.2566,b=a+0.6283;d+=(i?'L':'M')+N(Math.cos(a)*r)+' '+N(12+Math.sin(a)*r)+'L'+N(Math.cos(b)*r*0.56)+' '+N(12+Math.sin(b)*r*0.56)}return d+'Z'};
 return L.map(([x,y])=>glow(x,y+12,15,15,'#FFE08A',0.05,9)).join('')+P('M-42-20Q0 8 42-20',0,OL,2.8)+C(-42,-20,3.4,p.m,OL,2.2)+C(42,-20,3.4,p.m,OL,2.2)+L.map(([x,y,a],i)=>T(x,y,a,P(st(0,10),i%2?p.m:YE.m,OL,2.6)+P(st(0,5.500),i%2?p.l:'#FFF6D0')+P(rr(-2.500,-3,5,6,1.5),W.d,OL,1.8))).join('')};
const flower=(x,y,r,c,m=YE.m)=>{let a='';for(let i=0;i<5;i++){const t=-1.5708+i*1.2566;a+=C(x+Math.cos(t)*r*0.62,y+Math.sin(t)*r*0.62,r*0.5,c.m,OL,2)}return a+C(x,y,r*0.62,c.m)+P([0,1,2,3,4].map(i=>{const t=-1.5708+i*1.2566;return`M${N(x+Math.cos(t)*r*0.5)} ${N(y+Math.sin(t)*r*0.5)}L${N(x+Math.cos(t)*r*0.8)} ${N(y+Math.sin(t)*r*0.8)}`}).join(''),0,c.l,2)+C(x,y,r*0.3,m,OL,1.6)};
const wreath=p=>{let l='';for(let i=0;i<20;i++){const t=i/20*6.283,k=i%2?27:21;l+=leaf(Math.cos(t)*k,1+Math.sin(t)*k,t*57.3+180+(i%2?-42:38),14,5.500,i%3?GR:{m:'#7DB072',d:'#558A52'})}return E(4,6,25,25,0,SH,9,op(0.18))+P('M0-26V-41',0,OL,2.4)+nail(0,-41)+C(0,1,24,0,OL,9)+C(0,1,24,0,W.m,4.500)+l
 +flower(-20,13,11,p)+flower(21,13,8.500,YE,PK.d)+flower(18,-16,9.500,p)+P('M-3 24Q-17 15-17 24Q-17 32-3 27ZM3 24Q17 15 17 24Q17 32 3 27Z',PK.m,OL,2.4)+P('M-2 27L-9 40L-4 38L0 42L1 28ZM2 27L9 40L4 38L0 42L-1 28Z',PK.d,OL,2.2)+C(0,25,4,PK.l,OL,2.2)};
const needles=p=>{const x=[-19,-9.500,0,9.500,19],c=[PK,YE,BL,GR,PK];return S(rr(-34,-30,68,60,5))+P(rr(-34,-30,68,60,5),W.m,OL,3)+shine('M-28-27H12')+P('M31-24V26H-28',0,W.d,2.4)+P(rr(-28,-24,56,48,2),p.l,OL,2.5)+P('M-28-24H28V-20H-28Z',OL,0,0,op(0.14))
 +x.map((a,i)=>i%2?ln(`M${a}-13V17M${a}-13Q${a-1}-18 ${a+3.500}-18`,c[i].m,5,2.6)+P(rr(a-2.6,0,5.2,9,2),c[i].d,OL,1.6):ln(`M${a}-13V18`,CR.l,5,2.6)+C(a,-15,3.6,c[i].m,OL,2)).join('')+ln('M-26 8H26',p.d,9,5.500)+P('M-24 7H24',0,p.l,1.6)};
const porthole=p=>S('M-33 0A33 33 0 1 0 33 0A33 33 0 1 0-33 0Z')+C(0,0,33,W.m,OL,3)+P('M-26-15Q-18-27-4-29',0,W.l,3.4)+P('M28 10Q22 24 8 28',0,W.d,3)+'<clipPath id="wi56"><circle cx="0" cy="0" r="24"/></clipPath>'+C(0,0,24,'#BFE4F2')+`<g clip-path="url(#wi56)">${C(11,-11,6,YE.l)+P('M-22-5Q-20-13-13-10Q-8-16-2-9Q4-9 3-3H-22Z',WH,0,0,op(0.95))+P('M-26 26V8Q-12-2 2 8Q14 2 26 10V26Z',GR.m)+P('M-26 26V15Q-8 8 26 18V26Z',GR.d,0,0,op(0.5))+P('M-24-24H24V-17Q0-23-22-8Z',SH,0,0,op(0.14))}</g>`+C(0,0,24,0,OL,2.6)+P('M0-24V24M-24 0H24',0,OL,6.5)+P('M0-23V23M-23 0H23',0,W.l,3)
 +P(rr(-33,24,66,9,3),W.m,OL,3)+P('M-30 26.500H30',0,W.l,2.4)+P('M9 13L11 24H23L25 13Z',p.m,OL,2.4)+kn(12,17,22,22,p.d,4.500,5,1.4)+flower(12,5,7,p)+flower(23,6,6,YE,PK.d);
const rainbow=p=>{const A=[[31,p],[22.500,YE],[14,BL],[6,GR]],d=r=>`M${-r} 14V6A${r} ${r} 0 0 1 ${r} 6V14`,f=(r,k)=>[-r,r].map(x=>[-2.6,0,2.6].map((o,i)=>`M${N(x+o)} 15V${27+(i==1?3:0)+k}`).join('')).join('');return P('M-10-24L0-40L10-24',0,OL,2.4)+nail(0,-40)+P(d(31),0,SH,11,op(0.18)+' transform="translate(4 5)"')
 +P(A.map(([r],i)=>f(r,i%2*2)).join(''),0,OL,4.600)+A.map(([r,c],i)=>P(f(r,i%2*2),0,c.l,2.2)).join('')+P(A.map(([r])=>d(r)).join(''),0,OL,11.500)+A.map(([r,c])=>{let w='';const n=Math.max(3,Math.round(r*0.42));for(let i=0;i<=n;i++){const t=Math.PI*(1+i/n),x=Math.cos(t),y=Math.sin(t);w+=`M${N(x*(r-3))} ${N(6+y*(r-3))}L${N(Math.cos(t+0.09)*(r+3))} ${N(6+Math.sin(t+0.09)*(r+3))}`}return P(d(r),0,c.m,6.500)+P(w,0,c.d,1.8)+ln([-r,r].map(x=>`M${x-2.8} 14.500H${x+2.8}`).join(''),CR.l,6.500,3)}).join('')};
const socks=p=>{const sk=(x,y,a,c,m)=>T(x,y,a,S('M-7 0H7V16Q17 19 16 26Q15 31 8 31H-1Q-7 31-7 24Z',3,4)+P('M-7 0H7V15Q17 18 16 25Q15 31 8 31H-1Q-7 31-7 24Z',c.m,OL,2.8)+(m?P('M-6 11H6M-6 17H7',0,CR.l,3):kn(-4.500,10,5,19,c.d,5,5,1.6))+P('M9 30Q9 22 15 21Q17 29 9 30ZM-6 21Q1 22 1 30Q-6 30-6 21Z',c.d)+P('M-7 0H7V15Q17 18 16 25Q15 31 8 31H-1Q-7 31-7 24Z',0,OL,2.8)+P(rr(-9,-1,18,8,2.500),c.l,OL,2.5)+P('M-4 1.500V4.500M0 1.500V4.500M4 1.500V4.500',0,c.d,1.6)+peg(0,-2));return cord()+sk(-29,-12,6,p,0)+sk(-3,-6,0,YE,1)+sk(24,-10,-6,BL,0)};
const moon=p=>glow(0,0,46,46,'#FFE08A',0.022,16)+P('M-2-29V-43',0,OL,2.4)+nail(-2,-43)+S('M8-29A30 30 0 1 0 27 14A24 24 0 0 1 8-29Z')+fab('wi59','M8-29A30 30 0 1 0 27 14A24 24 0 0 1 8-29Z',p,0,0,kn(-34,-28,28,32,p.d,7.500,7,1.8,0.65),P('M-24-10Q-20-20-10-25',0,WH,3.4,op(0.75))+dk('M28 14Q12 34-14 26Q10 26 14 14Z',0.14))+P('M-16 3Q-13.500 6-11 3M-5 5Q-2.500 8 0 5M-10 10Q-8 12-6 10.500',0,OL,2.2)+E(-17,9,3,2,PK.m,0,0,op(0.7))+E(1,11,3,2,PK.m,0,0,op(0.7))+P('M19-14V-2',0,OL,2)+P(star(19,4,8),'#FFF3C4',OL,2.4)+P('M19-14Q17-20 11-23',0,OL,2);
const leaves=p=>{const L=(x,y,a,c)=>T(x,y,a,S('M0 2Q-12 8-10 18Q-7 27 0 31Q7 27 10 18Q12 8 0 2Z',3,3)+P('M0-3V5',0,OL,2.6)+P('M0 3Q-5 4-6 9L-11 9L-9 15L-12 19L-6 21L-5 27L0 32L5 27L6 21L12 19L9 15L11 9L6 9Q5 4 0 3Z',c.m,OL,2.6)+P('M0 8V27M0 15L-5 12M0 15L5 12M0 22L-5 19M0 22L5 19',0,c.d,1.8)+P('M-6 12L-5 15',0,c.l,2)),O={l:'#F6CDA8',m:'#E39A62',d:'#B96F3E'};return cord('M-42-20Q0 2 42-20')+L(-31,-13,10,p)+L(-10,-8,-4,YE)+L(31,-13,-10,O)+L(10.500,-8,5,GR)+C(0,-9,3.4,PK.d,OL,2)};
const bird=p=>P('M-18-14L-4-40L6-6',0,OL,2.2)+nail(-4,-40)+S('M-34-2Q-26-20-8-16Q12-14 20-4L36-10L30 10Q18 24-4 22Q-26 20-28 4Z')+P('M14-2L37-13L35-2L39 6L17 12Z',p.d,OL,3)+P('M22 1L33-5M22 6L33 4',0,p.l,2)+P('M-28-3L-39 1L-28 6Z',YE.m,OL,2.6)
 +fab('wi61','M22 4Q16 24-6 24Q-30 23-30 0Q-29-18-12-18Q-1-18 5-9Q12-2 22 4Z',p,0,0,kn(-8,6,24,26,p.d,6.500,6),P('M-32 2Q-20 9-14 26H-30Z',p.l,0,0,op(0.8))+dk('M-20 26Q12 24 20 4L26 10L8 30Z',0.14))+C(-18,-5,2.6,OL)+C(-18.800,-5.900,0.9,WH)+E(-15,1.500,3.2,2,PK.d,0,0,op(0.5))+shine('M-22-12Q-18-15-13-15')
 +P('M-4-2Q10-6 18 6Q10 17-2 12Q-9 5-4-2Z',p.l,OL,2.6)+P('M1 3Q7 2 12 6M0 8Q5 7 9 10',0,p.d,2);
const curtain=(p,t)=>{const A='M-30-24H0Q-3-2-17 6Q-20 18-18 30H-32Q-33 2-30-24Z',R='M30-24H0Q3-2 17 6Q20 18 18 30H32Q33 2 30-24Z',b=P('M-40-20H40M-40-13H40M-40-6H40M-40 1H40M-40 8H40M-40 15H40M-40 22H40',0,p.l,1.4,op(0.8))+kn(-34,-22,34,30,p.d,6.500,7,1.5,0.8);
 return S('M-32-24H32V32H-32Z')+P(rr(-25,-26,50,54,3),W.m,OL,2.6)+P(q(-20,-22,20,22),'#CFE9F2',OL,2.4)+P('M-19 21V12Q-6 4 4 12Q12 8 19 13V21Z',GR.m)+C(0,-9,5,YE.l)+P('M0-22V22M-20 2H20',0,OL,5)+P('M0-21V21M-19 2H19',0,W.l,2.2)
 +fab('wi62',A,p,t,[-34,-25,66,58],b,dk('M-22-24Q-20-8-27 4L-24 30H-27L-31 4Q-24-8-26-24ZM-10-24Q-12-8-22 5L-24 4Q-15-8-14-24Z',0.18))+fab('wi64',R,p,t,[-34,-25,66,58],b,dk('M22-24Q20-8 27 4L24 30H34V4Q24-8 26-24ZM10-24Q12-8 22 5L24 4Q15-8 14-24Z',0.18))
 +P('M-33 5Q-24 11-15 5M33 5Q24 11 15 5',0,OL,5.500)+P('M-33 5Q-24 11-15 5M33 5Q24 11 15 5',0,YE.m,2.6)+ln('M-40-27H40',W.m,7.500,4.2)+C(-40,-27,4.2,YE.m,OL,2.4)+C(40,-27,4.2,YE.m,OL,2.4)};
const heart=(p,t)=>{const H='M0 31Q-35 9-33-11Q-31-27-16-27Q-4-27 0-15Q4-27 16-27Q31-27 33-11Q35 9 0 31Z',b=[[0,33],[-9,28],[9,28],[-18,21.500],[18,21.500],[-26,13],[26,13],[-32,3],[32,3],[-35,-8],[35,-8],[-32,-19],[32,-19],[-25,-27],[25,-27],[-15,-30],[15,-30],[-5,-25],[5,-25]].map(([x,y])=>C(x,y,4.600,CR.l,OL,2.2)).join('');return P('M-15-30L0-43L15-30',0,OL,2.4)+nail(0,-43)+S('M0 38Q-42 12-39-12Q-36-34-15-34Q-4-33 0-25Q4-33 15-34Q36-34 39-12Q42 12 0 38Z')+b+fab('wi63',H,p,t,[-36,-29,72,62],kn(-34,-26,34,32,p.d,8,7,2),dk('M34-20Q38 8 0 34L-8 28Q26 12 26-24Z',0.14)+P('M-26-10Q-25-19-17-20.500',0,WH,3.6,op(0.6)))};
add('w',[[52,'','','PK',cards,90,-24],[53,'','','PK',lights,90,-24,{light:[0,8]}],[54,'','','PK',wreath,72,-45],[55,'','','BL',needles,70,-32],[56,'','','PK',porthole,70,-35],[57,'','','PK',rainbow,74,-44],[58,'','','PK',socks,90,-24],[59,'','','YE',moon,62,-47,{light:[-8,2]}],[60,'','','PK',leaves,90,-24],[61,'','','BL',bird,80,-44],[62,'','','PK',curtain,88,-32,{pat:1}],[63,'','','PK',heart,82,-47,{pat:1}]]);
const lay=(s,y=-31,x=0)=>`<g transform="translate(${x} ${y}) scale(1 0.34)">${s}</g>`,DK='#6B3F4C',
 rg=(id,d,p,pat,st,o='',e='',b=[-96,-96,192,192])=>lay(P(d,'#7A4A55',0,0,op(0.17)),-22,5)+lay(P(d,mx(p.d,DK,0.25)),-26)+e+lay(`<clipPath id="${id}"><path d="${d}"/></clipPath>`+P(d,p.m)+`<g clip-path="url(#${id})">${pat?pat(...b):st}${o}</g>`),
 poly=a=>a.map(([x,y],i)=>(i?'L':'M')+N(x)+' '+N(y)).join('')+'Z',cir=(x,y,r)=>`M${N(x-r)} ${N(y)}a${N(r)} ${N(r)} 0 1 0 ${N(2*r)} 0a${N(r)} ${N(r)} 0 1 0 ${N(-2*r)} 0Z`,
 rim=(a,c,rx=7,ry=4.4)=>{const g=h=>a.map(([x,y])=>`M${N(x-rx)} ${N(h+y*0.34)}a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0Z`).join('');return P(g(-26),mx(c.d,DK,0.25))+P(g(-31),c.m)},
 tas=(x0,y0,x1,y1,n,dx,dy,c)=>{let d='';for(let i=0;i<=n;i++)d+=`M${N(x0+(x1-x0)*i/n)} ${N(y0+(y1-y0)*i/n)}l${dx} ${dy}`;return P(d,0,mx(c.d,DK,0.25),4.4)+P(d,0,c.m,2.6)},rk=(p,c)=>kn(-92,-92,92,92,c||p.d,14,20,3,0.75);
const rSq=(p,t)=>{const D='M-76-90H76L84 90H-84Z';return tas(-77,-58,-85,1,11,-9,2,CR)+tas(77,-58,85,1,11,9,2,CR)+rg('wi82',D,p,t,rk(p)+P('M0-52L52 0L0 52L-52 0Z',CR.m)+P('M0-34L34 0L0 34L-34 0Z',p.m)+P('M0-16L16 0L0 16L-16 0Z',YE.m),P('M-68-78H68L75 78H-75Z',0,CR.l,6)+P('M-84 96V70H84V96Z',OL,0,0,op(0.1)))};
const hp=(k,n=36)=>[...Array(n)].map((_,i)=>{const t=i/n*6.283;return[Math.sin(t)**3*88*k,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*6*k-14]});
const even=(a,g)=>{let l=a[0],s=0;const o=[l];for(const p of a){s+=Math.hypot(p[0]-l[0],(p[1]-l[1])*0.34);l=p;if(s>=g){o.push(p);s=0}}return o};
const rHe=(p,t)=>rg('wi83',poly(hp(1)),p,t,rk(p),P(poly(hp(0.8)),0,p.l,5)+(t?'':P(poly(hp(0.42)),CR.m)+P(poly(hp(0.26)),p.d)),rim(even(hp(1.01,200),12.6),CR,7.6,4.4));
const rGr=p=>{const D='M-80-90H80L90 90H-90Z',X=(u,v)=>u*(85+v*5/90)/90,sq=(cx,cy,r,f)=>P(poly([[X(cx-r,cy-r),cy-r],[X(cx+r,cy-r),cy-r],[X(cx+r,cy+r),cy+r],[X(cx-r,cy+r),cy+r]]),f),dots=(cx,cy,r,n,c)=>{let d='';for(let i=0;i<n;i++){const u=-r+(i+0.5)*2*r/n;for(const[a,b]of[[u,-r],[u,r],[-r,u],[r,u]]){const y=cy+b,x=X(cx+a,y),h=Math.abs(b)==r;d+=h?`M${N(x)} ${N(y-3)}v6`:`M${N(x-2)} ${N(y)}h4`}}return P(d,0,c,3.4)};let s='';
 for(let j=0;j<3;j++)for(let i=0;i<3;i++){const x=(i-1)*59,y=(j-1)*59,c=[YE,BL,GR,CR][(i+j*2)%4];s+=sq(x,y,27,c.m)+dots(x,y,22.500,5,c==CR?CR.d:c.l)+sq(x,y,17.500,CR.l)+dots(x,y,13.500,3,c.d)+sq(x,y,9,(i+j)%2?p.d:PK.d)+C(X(x,y),y,3.6,YE.l)}
 let a=[];for(let i=0;i<=16;i++)a.push([-90+i*11.250,90]);for(let i=1;i<9;i++)a.push([-90+i*1.1,90-i*20],[90-i*1.1,90-i*20]);for(let i=0;i<=14;i++)a.push([-80+i*11.430,-90]);return rg('wi84',D,p,0,s,'',rim(a,p,6,3.6))};
const rHa=p=>{const h=(k,dy=0)=>`M${N(-92*k)} -90A${N(92*k)} ${N(178*k)} 0 0 0 ${N(92*k)} -90Z`,cs=[p.m,CR.m,p.l,YE.m,CR.m,p.d];let s='',a=[];for(let i=0;i<=26;i++){const t=i/26*Math.PI;a.push([Math.cos(t)*92,-90+Math.sin(t)*178])}
 cs.forEach((c,i)=>{const k=1-i*0.165,m=k-0.08,n=Math.round(40*k);let d='';for(let j=1;j<n;j++){const t=j/n*Math.PI;d+=`M${N(Math.cos(t)*92*(m-0.035))} ${N(-90+Math.sin(t)*178*(m-0.035))}L${N(Math.cos(t)*92*(m+0.035))} ${N(-90+Math.sin(t)*178*(m+0.035))}`}s+=P(h(k),mx(c,DK,0.12))+P(h(k-0.012),c);if(i<5)s+=P(d,0,i==1||i==4?p.m:CR.l,2.2,op(0.6))});
 return rg('wi85',h(1),p,0,s,P('M-92-88H92',0,p.d,5),rim(a,p,7.500,4.4))};
const rCl=(p,t)=>{const L=[[-58,22,36],[-26,-26,44],[22,-40,48],[60,8,34],[28,42,42],[-20,46,40]],D=L.map(c=>cir(...c)).join('')+'M-50-20V50H50V-20Z';return L.map(([x,y,r])=>E(x+5,-22+y*0.34,r+6,r*0.34+4,'#7A4A55',0,0,op(0.07))).join('')+L.map(([x,y,r])=>E(x,-25.500+y*0.34,r+5,r*0.34+4,mx(p.d,DK,0.2))).join('')+L.map(([x,y,r])=>E(x,-31+y*0.34,r+5,r*0.34+4,CR.l)).join('')+lay(`<clipPath id="wi86"><path d="${D}"/></clipPath>`+P(D,p.m)+`<g clip-path="url(#wi86)">${t?t(-96,-96,192,192):rk(p,p.l)}</g>`)+P('M-66-28Q-62-36-52-36M-34-46Q-26-51-14-50M14-52Q28-54 40-48',0,WH,3,op(0.8))+P('M-20-31Q-15-27-10-31M12-31Q17-27 22-31',0,OL,2.4)+E(-24,-26,5,2.4,PK.m,0,0,op(0.75))+E(26,-26,5,2.4,PK.m,0,0,op(0.75))+P('M-2-27Q1-24.500 4-27',0,OL,2)};
const rSt=p=>{const D='M0 92Q-30 84-62 34Q-92-20-78-52Q-60-84 0-66Q60-84 78-52Q92-20 62 34Q30 84 0 92Z',L='M-9-74Q-30-94-74-84Q-60-72-62-56Q-46-60-40-48Q-38-30-44-12Q-22-20-14-38Q-10-16 0 2Q10-16 14-38Q22-20 44-12Q38-30 40-48Q46-60 62-56Q60-72 74-84Q30-94 9-74L14-104H-14Z',G2={l:GR.l,m:'#7DB072',d:'#558A52'};let d='';[[-62,-22],[-22,8],[22,8],[62,-22],[-42,14],[0,28],[42,14],[-20,48],[20,48]].forEach(([x,y])=>d+=`M${x} ${y+6}v11`);
 return rg('wi87',D,p,0,kn(-92,-92,92,92,p.d,14,20,3,0.4)+P(D,0,p.l,7)+P(d,0,OL,7,op(0.25))+P(d,0,YE.l,5.500))+lay(P(L,mx(G2.d,DK,0.3)),-29)+lay(P(L,G2.m)+P('M-16-72Q-38-82-60-80M16-72Q38-82 60-80M-18-58Q-32-44-36-26M18-58Q32-44 36-26M0-58V-18',0,G2.l,4),-33)};
const rLo=(p,t)=>{const D='M-86-46H86L92 46H-92Z',X=[-86,-62,-38,38,62];return lay(P('M-86-46H86L92 46H-92Z','#7A4A55',0,0,op(0.1)),-10,6)+`<g transform="translate(0 12)">`+tas(-86,-44,-92,-15,6,-8,1.500,p)+tas(86,-44,92,-15,6,8,1.500,p)+rg('wi88',D,p,t,[-74,-37,0,37,74].map((x,i)=>P(`M${x-9}-48H${x+9}L${N((x+9)*1.07)} 48H${N((x-9)*1.07)}Z`,i%2?YE.m:CR.m)).join('')+kn(-90,-44,90,46,p.d,12,18,2.6,0.6),P('M-90 48V34H90V48Z',OL,0,0,op(0.1))+P('M-84-40H84',0,WH,3,op(0.45)))+'</g>'};
const rFl=p=>{const F=(R,r,n=8)=>[...Array(n)].map((_,i)=>{const t=(i+0.5)/n*6.283;return[Math.cos(t)*R,Math.sin(t)*R,r]}),A=F(62,29),D=A.map(c=>cir(...c)).join('')+cir(0,0,62);let v='';for(let i=0;i<8;i++)for(const o of[-0.17,0,0.17]){const t=(i+0.5)/8*6.283+o;v+=`M${N(Math.cos(t)*44)} ${N(Math.sin(t)*44)}L${N(Math.cos(t)*(o?70:80))} ${N(Math.sin(t)*(o?70:80))}`}let w='';for(let i=0;i<16;i++){const t=i/16*6.283;w+=`M${N(Math.cos(t)*20)} ${N(Math.sin(t)*20)}L${N(Math.cos(t)*29)} ${N(Math.sin(t)*29)}`}
 return rg('wi89',D,p,0,A.map(([x,y,r])=>P(cir(x,y,r),p.m,p.d,3)+P(cir(x,y,r-7),p.l,0,0,op(0.55))).join('')+P(cir(0,0,46),p.m)+P(v,0,p.d,3,op(0.7))+P(cir(0,0,39),CR.m)+P(cir(0,0,33),YE.m)+P(w,0,YE.d,3)+P(cir(0,0,14),p.d))};
add('f',[[82,'','','PK',rSq,186,-62,{pat:1}],[83,'','','PK',rHe,186,-62,{pat:1}],[84,'','','PK',rGr,190,-64],[85,'','','BL',rHa,196,-63],[86,'','','BL',rCl,196,-66,{pat:1}],[87,'','','PK',rSt,172,-66],[88,'','','BL',rLo,200,-36,{pat:1,sit:[0,-14],d:32}],[89,'','','PK',rFl,182,-62]].map(a=>(a[7]={z:'rug',sit:[0,-26],...a[7]},a)));
})();