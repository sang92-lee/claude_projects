/* ---------- 파일 ---------- */
function ask(accept,multi,cam){
 return new Promise(ok=>{
  const f=$('#file');
  f.value='';
  f.accept=accept;
  f.multiple=!!multi;
  if(cam)f.setAttribute('capture','environment');
  else f.removeAttribute('capture');
  f.onchange=()=>ok([...f.files]);
  f.click()
 })
}
// 폰에 자리가 없어서 못 넣었으면 그렇게 알린다
const full=e=>e?.name=='QuotaExceededError'&&(toast('폰에 남은 자리가 모자라요. 안 쓰는 사진이나 앱을 지우고 다시 넣어 주세요'),1);
// 사진을 넣다가 아무도 안 챙긴 실패가 조용히 묻히지 않게 한다
addEventListener('unhandledrejection',e=>{const r=e.reason;full(r)||r?.ph&&toast('이 사진은 열지 못했어요')});
async function shrink(file,max){
 const u=URL.createObjectURL(file);
 try{
  const i=new Image();
  i.src=u;
  await i.decode().catch(e=>{e.ph=1;throw e});
  const k=Math.min(1,max/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');
  c.width=Math.round(i.naturalWidth*k);
  c.height=Math.round(i.naturalHeight*k);
  const x=c.getContext('2d');
  x.fillStyle='#fff';
  x.fillRect(0,0,c.width,c.height);
  x.drawImage(i,0,0,c.width,c.height);
  return{b:await new Promise(r=>c.toBlob(r,'image/jpeg',.86)),r:c.height/c.width}
 }finally{URL.revokeObjectURL(u)}
}
const CDN='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
function pdfjs(){
 return window.pdfjsLib?Promise.resolve(pdfjsLib):new Promise((ok,no)=>{
  const s=document.createElement('script');
  s.src=CDN+'pdf.min.js';
  s.crossOrigin='anonymous';
  s.integrity='sha512-q+4liFwdPC/bNdhUpZx6aXDx/h77yEQtn4I1slHydcbZK34nLaR3cAeYSJshoxIOq3mjEf7xJE8YWIUHMn+oCQ==';
  s.onload=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc=CDN+'pdf.worker.min.js';ok(pdfjsLib)};
  s.onerror=()=>no(Error('net'));
  document.head.append(s)
 })
}
// 길게 이어 찍은 도안은 글자가 뭉개지지 않게 여러 쪽으로 나눈다. 자른 자리의 줄이 사라지지 않게 조금씩 겹친다
async function cutTall(f){
 const u=URL.createObjectURL(f),i=new Image();
 i.src=u;
 try{await i.decode()}catch(e){return[f]}finally{URL.revokeObjectURL(u)}
 const w=i.naturalWidth,h=i.naturalHeight;
 if(h<w*2.6)return[f];
 const n=Math.min(60,Math.ceil(h/w/1.6)),L=[];
 for(let k=0;k<n;k++){
  const y=Math.max(0,Math.round(h*k/n)-(k?Math.round(w*.06):0)),c=document.createElement('canvas');
  c.width=w;
  c.height=Math.round(h*(k+1)/n)-y;
  const x=c.getContext('2d');
  x.fillStyle='#fff';
  x.fillRect(0,0,c.width,c.height);
  x.drawImage(i,0,-y);
  L.push(await new Promise(r=>c.toBlob(r,'image/jpeg',.92)))
 }
 return L
}
async function addPages(p,fs){
 const stay=!!fs;
 fs||=await ask('image/*,application/pdf',true);
 if(!fs.length)return;
 toast('도안을 넣는 중이에요');
 // 넣는 사이에 다른 폰의 기록이 와서 작품이 새로 바뀔 수 있다. 다 모은 다음 지금 작품에 붙인다
 const N=[];
 let pic='';
 for(const f of fs)try{
  if(f.type=='application/pdf'||/\.pdf$/i.test(f.name)){
   const d=await pdfOpen(f);
   for(let i=1;i<=Math.min(60,d.numPages);i++){
    const g=await d.getPage(i),v0=g.getViewport({scale:1}),v=g.getViewport({scale:1500/v0.width}),c=document.createElement('canvas');
    c.width=v.width;
    c.height=v.height;
    await g.render({canvasContext:c.getContext('2d'),viewport:v}).promise;
    if(i<3&&!p.pic&&!pic&&!p.noAuto)try{
     const q=await coverBox(g,v);
     if(q){
      const m=document.createElement('canvas'),s=Math.min(1,900/Math.max(q.w,q.h));
      m.width=q.w*s;
      m.height=q.h*s;
      m.getContext('2d').drawImage(c,q.x,q.y,q.w,q.h,0,0,m.width,m.height);
      const k=uid();
      await put('blob',k,await new Promise(r=>m.toBlob(r,'image/jpeg',.9)));
      pic=k
     }
    }catch(e){}const links=(await g.getAnnotations()).filter(a=>/^https?:/i.test(a.url||'')).map(a=>{
     const q=v.convertToViewportRectangle(a.rect);
     return{u:a.url,x:Math.min(q[0],q[2])/v.width,y:Math.min(q[1],q[3])/v.height,w:Math.abs(q[2]-q[0])/v.width,h:Math.abs(q[3]-q[1])/v.height}
    });
    const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.88)),id=uid();
    await put('blob',id,b);
    N.push({b:id,r:c.height/c.width,links});
    c.width=c.height=0
   }
   if(d.numPages>60)toast('60쪽까지만 넣었어요')
  }
  else for(const q of await cutTall(f)){const o=await shrink(q,2000),id=uid();await put('blob',id,o.b);N.push({b:id,r:o.r})}
 }catch(e){full(e)||toast(e.message=='net'?'PDF를 처음 넣을 때는 인터넷이 필요해요':`${f.name} 파일을 열지 못했어요`)}
 p=P(p.id)||p;
 (p.pages||=[]).push(...N);
 if(pic&&!p.pic)p.pic=pic;
 save();
 if(stay){panel();if(p.pages.length)toast('도안을 넣었어요. 도안 단추를 누르면 열려요')}else if(p.pages.length)openV(p.id)
}
