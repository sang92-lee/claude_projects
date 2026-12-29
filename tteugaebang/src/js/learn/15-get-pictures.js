/* ---------- 수업 그림 받기: 처음 깔 때는 받지 않는다. 수업을 열면 그 수업 것을 받고, 와이파이면 나머지도 받아 둔다 ---------- */
const PCX=new Set;   // 못 받은 그림
// 인터넷이 없어서 그림이 안 나오면 한 번 알리고, 인터넷이 돌아오면 다시 부른다
document.addEventListener('error',e=>{
 const m=e.target,u=m?.getAttribute?.('href');
 if(m?.tagName!='image'||!/^h-/.test(u))return;
 for(const x of PCX)if(!x.isConnected)PCX.delete(x);
 if(!PCX.size)toast('그림을 못 받아 왔어요. 인터넷을 확인해 주세요');
 PCX.add(m)
},true);
addEventListener('online',()=>{
 for(const m of PCX){const u=m.getAttribute('href');m.removeAttribute('href');m.setAttribute('href',u)}
 PCX.clear()
});
// 와이파이인지 알 수 있는 폰(갤럭시)만. 아이폰은 알 수 없어서 연 수업만 받는다
setTimeout(async()=>{
 const n=navigator.connection,ok=()=>n?.type=='wifi'&&!n.saveData&&!document.hidden;
 if(!ok()||!navigator.serviceWorker?.controller)return;
 for(const k of new Set(Object.entries(PIC).map(([k,q])=>q.p||k))){
  if(!HV[k])continue;
  if(!ok())return;
  const u=`h-${k}.webp?v=${HV[k]}`;
  try{if(await caches.match(u))continue;await fetch(u)}catch(x){return}
  await new Promise(r=>setTimeout(r,120))
 }
},2e4);
