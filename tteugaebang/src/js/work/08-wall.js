/* ---------- 뜨개방 벽: 내 작품들이 지금까지 뜬 만큼 걸려 있다 ---------- */
let wallW=[];
const wallOn=()=>G.E>=330;
let wallT=0;
// 오른쪽 위 단추 아래 끝(방 단위)
const wallFit=()=>{const e=$('.rbt'),t=e?.offsetHeight?(e.offsetTop+e.offsetHeight)/G.k:0;if(t!=wallT){wallT=t;return true}};
const wallAt=i=>{const y=Math.max(116,G.E-256,Math.min(G.E-188,wallT+44));return[[340,y],[340,y+82],[48,Math.max(G.E-136,CLK().y+72)]][i]};
async function wallSet(){
 const c=cur(),
 l=S.projects.filter(p=>p!=c&&p.status=='ing'),
 d=S.projects.filter(p=>p!=c&&p.status=='done').reverse(),
 w=S.projects.filter(p=>p!=c&&p.status=='wait'),
 o=[];
 for(const p of[...l.slice(0,2),...d,...l.slice(2),...w].slice(0,3)){
  const f=prog(p),K=[p.id,f,colsOf(p),fzOf(p),kindOf(p),p.pic,realOf(p),dpr()].join(),was=wallW.find(q=>q.K==K);
  if(was){o.push(was);continue}try{
   const v=document.createElement('canvas');
   v.dataset.p=p.id;
   workDraw(v,p,await workSet(realOf(p)?{...p,pic:''}:p),f);
   let ph=null;
   if(realOf(p))try{
    const u=await url(realOf(p)),i=new Image();
    i.src=u;
    await i.decode();
    ph=document.createElement('canvas');
    ph.width=ph.height=150;
    const m=Math.min(i.naturalWidth,i.naturalHeight);
    ph.getContext('2d').drawImage(i,(i.naturalWidth-m)/2,(i.naturalHeight-m)/2,m,m,0,0,150,150)
   }catch(e){}o.push({K,id:p.id,v,ph,t:p.status=='done'?'완성':p.goal?`${Math.round(p.rows)}/${p.goal}${U(p)}`:`${Math.round(p.rows)}${U(p)}`})
  }catch(e){}
 }
 return o
}
function wallDraw(x,k){
 const nt=skyHour()==22;
 wallW.forEach((q,i)=>{
  let[X,Y]=wallAt(i);
  if(!wallOn())return;
  const z=58,ph=q.ph;
  if(ph){
   const s=X>195?-1:1,px=X+s*24,py=Y+3;
   X-=s*22;
   x.save();
   x.translate(px*k,py*k);
   x.rotate(.05*s);
   x.fillStyle='#00000026';
   x.fillRect(-20*k,-21*k,43*k,50*k);
   x.fillStyle=nt?'#E9E2EA':'#FFFDF8';
   x.fillRect(-22*k,-24*k,44*k,50*k);
   x.drawImage(ph,-19*k,-21*k,38*k,38*k);
   if(nt){x.fillStyle='#4B425944';x.fillRect(-19*k,-21*k,38*k,38*k)}
   x.restore()
  }
  x.strokeStyle=nt?'#7C7088':'#CDB5A3';
  x.lineWidth=1.3*k;
  x.lineCap=x.lineJoin='round';
  x.beginPath();
  x.moveTo((X-15)*k,(Y-24)*k);
  x.lineTo(X*k,(Y-37)*k);
  x.lineTo((X+15)*k,(Y-24)*k);
  x.stroke();
  x.fillStyle=nt?'#A79BB2':'#B08F78';
  x.beginPath();
  x.arc(X*k,(Y-37)*k,2.4*k,0,7);
  x.fill();
  x.drawImage(q.v,(X-z/2)*k,(Y-z/2)*k,z*k,z*k);
  x.font=`600 ${10*k}px "Pretendard Variable",Pretendard,"Apple SD Gothic Neo",sans-serif`;
  x.textAlign='center';
  x.textBaseline='middle';
  x.fillStyle=nt?'#E4DAEA':'#6B4F48';
  x.fillText(q.t,X*k,(Y+36)*k);
  x.textAlign='start'
 })
}
const wallHit=(x,y)=>solo()?wallW.findIndex((q,i)=>{const[X,Y]=wallAt(i);return wallOn()&&Math.abs(x-X)<32&&Math.abs(y-Y)<40}):-1;
