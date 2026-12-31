/* ---------- 지도 바깥의 깊은 숲 ----------
   걸을 수 없는 바깥(왼쪽·오른쪽·위·아래, 아직 안 생긴 숲 자리)을 빈 초록 대신 옆 숲의 땅색과 나무로 채운다.
   나무 자리는 칸 번호로 정하니 움직이지 않는다. 바닷가 오른쪽은 바다라서 비워 둔다 */
const EDX=54,EDY=44,
edRnd=(a,b,n)=>{const v=Math.sin(a*127.1+b*311.7+n*74.7)*43758.5453;return v-Math.floor(v)},
// 바깥 칸(C,R)과 가장 가까운 숲 번호
edNear=(C,R)=>{let r=Math.max(0,Math.min(rowsN()-1,R));const c=Math.max(0,Math.min(COLS-1,C));return Math.min(T.last,r*COLS+c+1)},
// 숲·공원·바다면 참: 나무를 심지 않는 곳
edIn=(X,Y)=>{
 const f=cellAt(X,Y);
 if(f<0||isWood(f))return true;
 if(X<COLS*CW)return false;
 const R=Math.floor(Y/CH),n=edNear(COLS-1,R);
 return!!thm(n).sea&&(R==Math.floor((n-1)/COLS)||R<0)
},
// 화면에 보이는 바깥 칸들
edCells=(x0,y0,x1,y1)=>{
 const l=[];
 for(let R=Math.floor(y0/CH);R*CH<y1;R++)for(let C=Math.floor(x0/CW);C*CW<x1;C++)if(C<0||C>=COLS||R<0||!isWood(R*COLS+C+1))l.push({x:C*CW,y:R*CH,th:thm(edNear(C,R)),pk:C==1&&R==-1,af:C>=0&&R>=0});
 return l
};
function edGround(x,l){
 for(const o of l){
  x.save();
  x.translate(o.x,o.y);
  x.fillStyle=mix(o.th.g,o.th.v,.4);
  x.fill(hwMap().gd);
  x.strokeStyle=mix(o.th.v,'#5a4a3a',.14);
  x.lineWidth=3.2;
  x.stroke(grassP);
  x.restore()
 }
}
function edTrees(x,I,img,x0,y0,x1,y1){
 for(let j=Math.floor((y0-30)/EDY);j*EDY<y1+120;j++)for(let i=Math.floor((x0-60)/EDX);i*EDX<x1+60;i++){
  const X=(i+(j&1)/2+(edRnd(i,j,1)-.5)*.5)*EDX,Y=(j+(edRnd(i,j,2)-.5)*.5)*EDY;
  if(edIn(X,Y))continue;
  const C=Math.floor(X/CW),R=Math.floor(Y/CH),f=edNear(C,R),k=(f-1)%6,th=thm(f),q=edRnd(i,j,3),
  // 길 끝은 조금 들어간 데서 나무로 막힌다
  rd=Math.abs(Y-R*CH-CH/2)<62&&(edIn(X-58,Y)||edIn(X+58,Y))||Math.abs(X-C*CW-CW/2)<56&&(edIn(X,Y-58)||edIn(X,Y+58));
  if(rd)continue;
  if(edIn(X-24,Y)||edIn(X+24,Y)||edIn(X,Y+12)||edIn(X,Y-58)){
   // 나무가 설 틈이 없는 가장자리에는 꽃과 버섯
   if(edIn(X-9,Y)||edIn(X+9,Y)||edIn(X,Y+9)||edIn(X,Y-22))continue;
   const c=['#E8694F','#F2C25B','#B99BD0'][q*30%3|0];
   if(q<.5)I.push([Y,()=>hwFl(x,X,Y,th.f[q*20&1])]);
   else if(q<.66)I.push([Y,()=>img(art('m'+c+(k==2),()=>k==2?shellS(c):mushS(c),36,36),X,Y,-18,-30,36,36)]);
   continue
  }
  const c=th.t[q*3|0],v=edRnd(i,j,4)*3|0,z=.98+edRnd(i,j,5)*.3;
  I.push([Y,()=>img(art('t'+c+(k==3)+(k==2)+v,()=>k==2?palmS(c):treeS(c,k==3,0,v),68,106),X,Y,-34,-96,68,106,z)])
 }
}
