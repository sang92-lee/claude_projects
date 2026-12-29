/* ---------- 그림판 도구: 문질러 지우기, 콕 눌러 칠하기 ---------- */
const dUnder=s=>s.t=='f'||s.t=='p'&&s.w==9&&s.p.length>1,
dInP=([X,Y],p)=>{let c=0;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[u,v]=p[j];if(b>Y!=v>Y&&X<(u-a)*(Y-b)/(v-b)+a)c=!c}return!!c},
dRubR=()=>6.5/Math.sqrt(vz());
// 지우개가 지나간 자리: 선은 닿은 만큼만 끊어 내고, 눈과 칠한 색은 닿으면 통째로 지운다. 몸은 지우지 않는다
function dRub(a){
 const R=dRubR(),N=[dr.S[0]];
 let ch=0;
 for(let i=1;i<dr.S.length;i++){
  const s=dr.S[i];
  if(s.p.length<2){if(dd(s.p[0],a)<R+dW(s.w)*.8)ch=1;else N.push(s);continue}
  if(s.t=='f'){N.push(s);continue}const rr=R+dW(s.w)*.35+.4,P=[];
  for(let j=0;j<s.p.length;j++){
   if(j){const A=s.p[j-1],B=s.p[j],n=Math.ceil(dd(A,B)/1.6);for(let k=1;k<n;k++)P.push([A[0]+(B[0]-A[0])*k/n,A[1]+(B[1]-A[1])*k/n,1])}
   P.push(s.p[j])
  }
  if(!P.some(q=>dd(q,a)<rr)){N.push(s);continue}ch=1;
  let run=[];
  const put=()=>{
   const q=run.filter((v,k)=>!v[2]||!k||k==run.length-1).map(v=>[v[0],v[1]]);
   if(q.length>1&&dd(q[0],q.at(-1))+q.length>3.5)N.push({...s,p:q});
   run=[]
  };
  for(const q of P){if(dd(q,a)<rr)put();else run.push(q)}
  put()
 }
 if(!ch)return;
 if(!dr.er.k){dKeep();dr.er.k=1}dr.S=N
}
// 지우개가 어디를 지우는지 동그라미로 보여 준다
function dRubShow(a){
 dDraw();
 const c=$('#dpad');
 if(!c)return;
 const x=c.getContext('2d'),V=vb(),k=c.width/V[2];
 x.setTransform(k,0,0,k,-V[0]*k,-V[1]*k);
 x.fillStyle='#FFFFFFAA';
 x.strokeStyle='#C24D6B';
 x.lineWidth=1.2/vz();
 x.beginPath();
 x.arc(a[0],a[1],dRubR(),0,7);
 x.fill();
 x.stroke()
}
// 콕 누른 자리에서 선에 막힐 때까지 번져 나간 모양을 칠로 만든다. 밖으로 새면 칠하지 않는다
function dBucket(a){
 const K=3,W=DV[2]*K,H=DV[3]*K,c=document.createElement('canvas');
 c.width=W;
 c.height=H;
 const x=c.getContext('2d',{willReadFrequently:true});
 x.setTransform(K,0,0,K,-DV[0]*K,-DV[1]*K);
 x.lineCap=x.lineJoin='round';
 x.strokeStyle=x.fillStyle='#000';
 dr.S.forEach((s,i)=>{
  if(s.t=='f')return;
  const q=dW(s.w);
  if(s.p.length==1){x.beginPath();x.ellipse(s.p[0][0],s.p[0][1],q*.95,q*1.06,0,0,7);x.fill();return}
  x.lineWidth=q+1.2;
  x.stroke(new Path2D(dPath(s.p,s.t!='p',still,0)))
 });
 const D=x.getImageData(0,0,W,H).data,
 wall=i=>D[i*4+3]>70,
 sx=Math.round((a[0]-DV[0])*K),
 sy=Math.round((a[1]-DV[1])*K),
 old=()=>{for(let i=dr.S.length-1;i>0;i--){const s=dr.S[i];if(s.t=='f'&&dInP(a,s.p)){if(s.c!=dr.c){dKeep();s.c=dr.c;hap(8)}dUI();return 1}}return 0};
 if(sx<1||sy<1||sx>=W-1||sy>=H-1)return dDraw();
 if(wall(sy*W+sx)){if(!old())toast('선 말고 빈 자리를 눌러 주세요');return dDraw()}
 let M=new Uint8Array(W*H),st=[sy*W+sx],n=0,leak=0;
 M[st[0]]=1;
 while(st.length){
  const i=st.pop(),X=i%W,Y=i/W|0;
  n++;
  if(!X||!Y||X==W-1||Y==H-1){leak=1;break}for(const j of[i-1,i+1,i-W,i+W])if(!M[j]&&!wall(j)){M[j]=1;st.push(j)}
 }
 if(leak||n<40){if(!old())toast(leak?'여기는 막힌 자리가 아니에요. 문질러서 칠해 보세요':'자리가 너무 좁아요. 문질러서 칠해 보세요');return dDraw()}
 for(let r=0;r<4;r++){const B=M.slice();for(let Y=1;Y<H-1;Y++)for(let X=1;X<W-1;X++){const i=Y*W+X;if(!M[i]&&(M[i-1]||M[i+1]||M[i-W]||M[i+W]))B[i]=1}M=B}
 let s0=M.indexOf(1),cx=s0%W,cy=s0/W|0,d=0;
 const sx0=cx,sy0=cy,DR=[[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]],P=[];
 for(let g=0;g<60000;g++){
  P.push([cx/K+DV[0],cy/K+DV[1]]);
  let f=-1;
  for(let k=0;k<8;k++){const q=(d+5+k)%8,X=cx+DR[q][0],Y=cy+DR[q][1];if(X>=0&&Y>=0&&X<W&&Y<H&&M[Y*W+X]){f=q;break}}
  if(f<0)break;
  cx+=DR[f][0];
  cy+=DR[f][1];
  d=f;
  if(cx==sx0&&cy==sy0)break
 }
 if(P.length<8)return dDraw();
 let Dn=1.6,p=thin(P,Dn);
 while(p.length>150)p=thin(P,Dn*=1.25);
 if(p.length<4)return dDraw();
 p=tidy(p,'f');
 dKeep();
 const B=boxOf(p);
 dr.S=dr.S.filter((s,i)=>!(i&&s.t=='f'&&s.p.every(q=>Math.abs(q[0]-B.x)<B.w/2+2&&Math.abs(q[1]-B.y)<B.h/2+2)&&dInP(a,s.p)));
 let i=1;
 while(dr.S[i]&&dUnder(dr.S[i]))i++;
 dr.S.splice(i,0,{t:'f',c:dr.c,w:3,p});
 if(dEnc(dr.S).length>8800){dr.S=JSON.parse(dr.h.pop());toast('더는 못 담아요. 되돌리기로 조금 비워주세요')}else hap(8);
 dUI()
}

const DTI={
 p:'<path d="M3 16c3-9 6 5 9-3s5-6 9-4"/>',
 o:'<circle cx="8" cy="12" r="2.6" fill="currentColor"/><circle cx="16" cy="12" r="2.6" fill="currentColor"/>',
 f:'<path d="M4 20l2-6L15 5l4 4l-9 9z"/><path d="M13 7l4 4"/><path d="M3 21c4 1 8 1 12-1" opacity=".5"/>',
 m:'<path d="M12 3v18M3 12h18M9 6l3-3l3 3M9 18l3 3l3-3M6 9l-3 3l3 3M18 9l3 3l-3 3"/>',
 b:'<path d="M12 3a4 4 0 0 1 2.800 6.900a6.200 6.200 0 1 1-5.600 0A4 4 0 0 1 12 3z" fill="currentColor" fill-opacity=".25"/>',
 e:'<path d="M4 15l8-9l8 7l-6 7H9z"/><path d="M8.500 10.500l7.500 6.500"/>'
};
