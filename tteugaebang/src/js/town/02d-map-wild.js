/* ---------- 지도 바깥: 들어갈 수 없는 빽빽한 숲 ---------- */
// 숲 칸 밖은 평평한 초록 대신 나무 머리가 겹겹이 선 숲으로 그린다. 걸을 수 있는 곳은 그대로다(그림만).
// 그림은 처음 한 번만 구워 둔다: 바닥에 까는 무늬 한 장(OW.t), 가로 띠(OW.h), 세로 띠(OW.v). 그 뒤로는 프레임마다 붙이기만 한다
const OW={S:2,W:420,H:360,t:null,h:null,v:null};
// 나무 머리 하나: 삐뚤한 동그라미에 짙은 초록 테두리, 옅은 결 두 줄. k 는 초록 세 가지
function owCrown(g,X,Y,r,R,k){
 const C=[['#9DBB7B','#7C9E5E','#B4CD92'],['#8FB16E','#6F9253','#A6C283'],['#AFC98C','#86A768','#C6DAA6']][k],n=9,p=[];
 for(let i=0;i<n;i++){const a=i/n*6.283+(R()-.5)*.3,q=r*(.88+R()*.22);p.push([X+Math.cos(a)*q,Y+Math.sin(a)*q*.93])}
 g.beginPath();
 g.moveTo((p[n-1][0]+p[0][0])/2,(p[n-1][1]+p[0][1])/2);
 for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];g.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}
 g.closePath();
 g.fillStyle=C[0];
 g.fill();
 g.strokeStyle=C[1];
 g.lineWidth=2.6;
 g.stroke();
 g.strokeStyle=C[2];
 g.lineWidth=2.3;
 for(let j=0;j<2;j++){
  const u=(R()-.5)*r*.12,d=j*r*.3;
  g.beginPath();
  g.moveTo(X-r*.5+d+u,Y-r*.05-d*.7);
  g.quadraticCurveTo(X-r*.2+d,Y-r*.5-d*.5+u,X+r*.28+d*.4,Y-r*.56-d*.3);
  g.stroke()
 }
}
function owBake(){
 const S=OW.S,
 mk=(w,h)=>{const c=document.createElement('canvas');c.width=w*S;c.height=h*S;const g=c.getContext('2d');g.scale(S,S);g.lineCap=g.lineJoin='round';return[c,g]},
 put=(g,L)=>{L.sort((a,b)=>a[1]-b[1]);for(const[x,y,r,k,s]of L)owCrown(g,x,y,r,rnd(s),k)};
 // 바닥 무늬: 줄마다 반 칸씩 어긋난 나무 머리. 네 변이 이어지게 넘치는 것은 맞은편에도 그린다
 {
  const[c,g]=mk(OW.W,OW.H),R=rnd(2251),L=[];
  g.fillStyle='#A9C487';
  g.fillRect(0,0,OW.W,OW.H);
  for(let y=0,j=0;y<OW.H;y+=30,j++)for(let x=0;x<OW.W;x+=42){
   const X=x+(j%2)*21+(R()-.5)*14,Y=y+(R()-.5)*10,r=25+R()*7,k=R()*3|0,s=2300+L.length;
   for(const a of[-OW.W,0,OW.W])for(const b of[-OW.H,0,OW.H])if(X+a>-40&&X+a<OW.W+40&&Y+b>-40&&Y+b<OW.H+40)L.push([X+a,Y+b,r,k,s])
  }
  put(g,L);
  OW.t=c
 }
 // 가로 띠(920x88)와 세로 띠(88x1200): 지도 끝의 곧은 선을 덮는 나무 두 줄
 {
  const[c,g]=mk(920,88),R=rnd(2252),L=[];
  for(let j=0;j<2;j++)for(let x=30;x<892;x+=40)L.push([x+j*20+(R()-.5)*12,35+j*22+(R()-.5)*8,25+R()*5,R()*3|0,2400+L.length]);
  put(g,L);
  OW.h=c
 }
 {
  const[c,g]=mk(88,1200),R=rnd(2253),L=[];
  for(let j=0;j<2;j++)for(let y=30;y<1174;y+=31)L.push([33+j*24+(R()-.5)*8,y+j*15+(R()-.5)*10,25+R()*5,R()*3|0,2500+L.length]);
  put(g,L);
  OW.v=c
 }
}
// 화면에 지도 바깥이 걸려 있는가(안쪽만 보일 때는 아무것도 안 그린다)
const owSeen=(x0,y0,x1,y1)=>x0<0||y0<rowLo()*CH||x1>COLS*CW||y1>(rowHi()+1)*CH||(T.last-8)%3>0;
// 맨 먼저: 바닥 무늬를 화면에 걸린 만큼만 깐다. 그 위에 숲 칸과 공원 땅이 덮인다
function owBack(x,x0,y0,x1,y1){
 if(!OW.t)owBake();
 const W=OW.W,H=OW.H;
 for(let Y=Math.floor(y0/H)*H;Y<y1;Y+=H)for(let X=Math.floor(x0/W)*W;X<x1;X+=W)x.drawImage(OW.t,X,Y,W+.5,H+.5)
}
// 땅과 길, 바다를 그린 다음: 지도 끝의 곧게 잘린 선(오른쪽 끝, 아래 끝, 바다의 위아래 끝)을 나무 띠로 덮는다
function owEdge(x,vis,x0,y0,x1,y1){
 if(!OW.t)owBake();
 const h=(X,Y)=>{if(X<x1&&X+920>x0&&Y<y1&&Y+88>y0)x.drawImage(OW.h,X,Y,920,88)},
 v=(X,Y)=>{if(X<x1&&X+88>x0&&Y<y1&&Y+1200>y0)x.drawImage(OW.v,X,Y,88,1200)};
 for(const f of vis){
  const o=cell(f),[C,r]=gAt(f),sea=thm(f).sea,up=gOp(fAt(C,r-1)),dn=gOp(fAt(C,r+1));
  if(sea){
   // 바다는 칸 오른쪽 밖으로 400 까지 나간다. 위 끝(-26)과 아래 끝(CH-6)이 곧은 선이라 숲이 물가를 덮게 한다
   h(o.x+(up?CW-16:SEAX-70),o.y-26-74);
   if(!up)h(o.x+SEAX-70+900,o.y-26-74);
   h(o.x+CW-16,o.y+CH-6-22);
   if(!dn)h(o.x-40,o.y+CH-22)
  }else{
   if(!gOp(fAt(C+1,r)))v(o.x+CW-18,o.y-40);
   if(!dn)h(o.x-40,o.y+CH-22)
  }
 }
}
