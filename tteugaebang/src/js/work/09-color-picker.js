/* ---------- 색 고르기: 사진에서 콕 집거나, 색·선명함·밝기를 밀어서 ---------- */
const colDot=c=>`<svg viewBox="-20 -20 40 40" aria-hidden="true"><rect x="-20" y="-20" width="40" height="40" fill="${c}"/></svg>`;
const colBtn=(c,mx)=>`<input type="hidden" name="color" value="${c}"><button type="button" class="cpb${mx?' cpm':''}" data-cp="${mx?1:0}"><i>${mx?'<svg class="cpr" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4l6 6M12.500 5.500l6 6M15 8l-9 9-2.500 3.500L7 18l9-9"/></svg>':colDot(c)}</i><span>${mx?'사진에서 집기, 직접 만들기':'고르기'}</span></button>`;
const toHsv=h=>{
 const[r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),M=Math.max(r,g,b),d=M-Math.min(r,g,b);
 return[d?(M==r?((g-b)/d+6)%6:M==g?(b-r)/d+2:(r-g)/d+4)*60:0,M?d/M*100:0,M*100]
},
fromHsv=([h,s,v])=>{
 s/=100;
 v/=100;
 const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};
 return'#'+[5,3,1].map(n=>Math.round(f(n)*255).toString(16).padStart(2,'0')).join('').toUpperCase()
};
let CPK=null;
function cpOpen(btn){
 const inp=btn.previousElementSibling,c=/^#[0-9a-f]{6}$/i.test(inp.value)?inp.value:'#C24D6B';
 CPK={inp,btn,mx:btn.dataset.cp=='1',v:toHsv(c),im:null};
 const sl=(i,n,m)=>`<label class="cps"><span>${n}</span><span class="cpt"><canvas width="180" height="8"></canvas><input type="range" min="0" max="${m}" step="1" data-i="${i}" aria-label="${n}"></span></label>`;
 $('#cp').innerHTML=`<button class="x" type="button" data-c="x" aria-label="닫기">×</button><div class="sh"><h2>색 고르기</h2><div class="cpp"><canvas id="cpn" width="240" height="120"></canvas><div><b id="cph"></b><p class="muted" id="cpi">왼쪽은 고른 색, 오른쪽은 뜨개방에서 보이는 색이에요.</p></div></div><div class="cpi" hidden><canvas id="cpc"></canvas></div><div class="row"><button type="button" class="btn" data-c="cam">사진 찍기</button><button type="button" class="btn" data-c="alb">앨범에서</button></div>${sl(0,'색',359)}${sl(1,'선명함',100)}${sl(2,'밝기',100)}<div class="cpo"></div><label class="f">색 번호<input id="cpx" maxlength="7" autocapitalize="characters" autocomplete="off" spellcheck="false"></label><button type="button" class="btn main stk" data-c="ok" style="width:100%">이 색으로</button></div>`;
 $('#cp').showModal();
 $('#cp').scrollTop=0;
 cpShow();
 nav()
}
function cpShow(skip){
 const v=CPK.v,c=fromHsv(v);
 CPK.c=c;
 const x=$('#cpn').getContext('2d');
 x.fillStyle=c;
 x.fillRect(0,0,120,120);
 x.fillStyle=wool(c);
 x.fillRect(120,0,120,120);
 $('#cph').textContent=c;
 if(skip!='x'){$('#cpx').value=c}
 document.querySelectorAll('#cp input[type=range]').forEach(e=>{
  const i=+e.dataset.i,k=e.previousElementSibling,y=k.getContext('2d');
  if(skip!=i)e.value=v[i];
  for(let n=0;n<60;n++){const w=[...v];w[i]=n/59*+e.max;if(!i){w[1]=Math.max(55,w[1]);w[2]=Math.max(80,w[2])}y.fillStyle=fromHsv(w);y.fillRect(n*3,0,3,8)}
 });
 const near=[[0,0,14],[0,0,-14],[0,-18,4],[0,14,-4],[14,0,0],[-14,0,0]].map(d=>fromHsv([(v[0]+d[0]+360)%360,Math.max(0,Math.min(100,v[1]+d[1])),Math.max(8,Math.min(100,v[2]+d[2]))]));
 const o=$('#cp .cpo');
 if(skip==null||!o.childElementCount||typeof skip!='number'){
  o.innerHTML=`<p class="pl">비슷한 색</p><div class="pick">${[...new Set(near)].map(q=>`<button type="button" class="sw" data-c="near" data-v="${q}" aria-label="${q}">${colDot(q)}</button>`).join('')}</div>`;
  paint(o)
 }
}
async function cpPhoto(f){
 if(!f)return;
 const u=URL.createObjectURL(f),i=new Image();
 i.src=u;
 try{await i.decode()}catch(e){URL.revokeObjectURL(u);return toast('이 사진은 열 수 없어요')}
 URL.revokeObjectURL(u);
 if(!CPK)return;
 const k=Math.min(1,1100/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');
 c.width=Math.round(i.naturalWidth*k);
 c.height=Math.round(i.naturalHeight*k);
 c.getContext('2d',{willReadFrequently:true}).drawImage(i,0,0,c.width,c.height);
 CPK.im=c;
 const q=$('#cpc');
 q.width=c.width;
 q.height=c.height;
 $('#cp .cpi').hidden=false;
 $('#cpi').textContent='사진에서 실이 밝게 보이는 곳을 손가락으로 짚어보세요. 끌면 따라와요.';
 cpPick(c.width/2,c.height/2)
}
// 손끝 언저리의 가운뎃값: 코 사이 그늘이나 반짝임에 끌려가지 않는다
function cpPick(x,y){
 const c=CPK.im,
 r=Math.max(4,Math.round(Math.max(c.width,c.height)*.013)),
 X=Math.max(0,Math.min(c.width-1,x)),
 Y=Math.max(0,Math.min(c.height-1,y)),
 x0=Math.max(0,Math.round(X-r)),
 y0=Math.max(0,Math.round(Y-r)),
 d=c.getContext('2d').getImageData(x0,y0,Math.min(2*r+1,c.width-x0),Math.min(2*r+1,c.height-y0)).data,
 P=[];
 for(let i=0;i<d.length;i+=4)P.push([d[i],d[i+1],d[i+2],d[i]*.3+d[i+1]*.59+d[i+2]*.11]);
 P.sort((a,b)=>a[3]-b[3]);
 const m=P.slice(Math.floor(P.length*.4),Math.ceil(P.length*.8)),
 h='#'+[0,1,2].map(i=>Math.round(m.reduce((t,q)=>t+q[i],0)/m.length).toString(16).padStart(2,'0')).join('');
 CPK.v=toHsv(h);
 cpShow();
 const g=$('#cpc').getContext('2d'),R=c.width/$('#cpc').clientWidth*30||60,oy=Y-R*1.9<R?Y+R*1.9:Y-R*1.9;
 g.drawImage(c,0,0);
 g.lineWidth=R*.1;
 g.strokeStyle='#fff';
 g.beginPath();
 g.arc(X,Y,r+R*.12,0,7);
 g.stroke();
 g.strokeStyle='#3A2430';
 g.lineWidth=R*.05;
 g.beginPath();
 g.arc(X,Y,r+R*.2,0,7);
 g.stroke();
 g.fillStyle=CPK.c;
 g.beginPath();
 g.arc(X,oy,R,0,7);
 g.fill();
 g.lineWidth=R*.14;
 g.strokeStyle='#fff';
 g.stroke()
}
{
 const d=document.querySelector('#cp'),
 at=e=>{const q=$('#cpc'),b=q.getBoundingClientRect();cpPick((e.clientX-b.left)/b.width*q.width,(e.clientY-b.top)/b.height*q.height)};
 document.addEventListener('click',e=>{const b=e.target.closest('.cpb');if(b){e.preventDefault();cpOpen(b)}});
 d.addEventListener('click',async e=>{
  if(e.target==d)return d.close();
  const b=e.target.closest('[data-c]');
  if(!b||!CPK)return;
  const a=b.dataset.c;
  if(a=='x')d.close();
  else if(a=='cam')cpPhoto((await ask('image/*',false,true))[0]);
  else if(a=='alb')cpPhoto((await ask('image/*'))[0]);
  else if(a=='near'){CPK.v=toHsv(b.dataset.v);cpShow()}else if(a=='ok'){
   const{inp,btn,mx,c}=CPK;
   d.close();
   inp.value=c;
   if(!mx){const i=btn.querySelector('i');i.innerHTML=colDot(c);paint(i)}
   inp.dispatchEvent(new Event('input',{bubbles:true}));
   inp.dispatchEvent(new Event('change',{bubbles:true}))
  }
 });
 d.addEventListener('input',e=>{
  const t=e.target;
  if(!CPK)return;
  if(t.type=='range'){CPK.v[+t.dataset.i]=+t.value;cpShow(+t.dataset.i)}else if(t.id=='cpx'){let h=t.value.trim();if(h[0]!='#')h='#'+h;if(/^#[0-9a-f]{6}$/i.test(h)){CPK.v=toHsv(h);cpShow('x')}}
  e.stopPropagation()
 });
 d.addEventListener('change',e=>{if(e.target.type=='range')cpShow();e.stopPropagation()});
 d.addEventListener('pointerdown',e=>{if(e.target.id=='cpc'){e.target.setPointerCapture(e.pointerId);CPK.dn=1;at(e)}});
 d.addEventListener('pointermove',e=>{if(CPK?.dn&&e.target.id=='cpc')at(e)});
 for(const n of['pointerup','pointercancel'])d.addEventListener(n,()=>{if(CPK)CPK.dn=0});
 d.addEventListener('close',()=>{CPK=null;d.innerHTML='';nav()})
}
