/* ---------- 백업 ---------- */
const b64=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
async function backup(){
 toast('파일을 만드는 중이에요');
 const o={app:'tteugaebang',state:S,blobs:{},st:{}};
 for(const k of await keys('blob'))o.blobs[k]=await b64(await get('blob',k));
 for(const k of await keys('kv'))if(k.startsWith('st:'))o.st[k]=await get('kv',k);
 const n=`뜨숲-${dk()}.json`,f=new File([JSON.stringify(o)],n,{type:'application/json'});
 try{
  if(navigator.canShare?.({files:[f]})&&/iPhone|iPad|Macintosh.*Mobile/.test(navigator.userAgent))await navigator.share({files:[f]});
  else throw 0
 }catch(e){
  if(e?.name=='AbortError')return;
  if(window.TteuNative)return TteuNative.saveFile(n,await f.text());
  const a=document.createElement('a');
  a.href=URL.createObjectURL(f);
  a.download=n;
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),9e3)
 }
 S.backup=Date.now();
 save();
 settings()
}
async function restore(){
 const[f]=await ask('.json,application/json');
 if(!f)return;
 let o;
 try{o=JSON.parse(await f.text());if(o.app!='tteugaebang'||!Array.isArray(o.state?.projects)||!Array.isArray(o.state?.yarns)||[...o.state.projects,...o.state.yarns].some(q=>!q||typeof q!='object'))throw 0}catch(e){return toast('뜨숲에서 저장한 파일이 아니에요')}
 sheet(`<h2>이 파일로 바꿀까요?</h2><p>작품 ${o.state.projects.length}개, 실 ${o.state.yarns.length}개가 들어 있어요. 지금 이 기기에 있는 기록은 이 내용으로 바뀌어요.</p><div class="row"><button class="btn" data-a="close">그만두기</button><button class="btn main" id="rgo">바꾸기</button></div>`);
 $('#rgo').onclick=async()=>{
  try{
   for(const[k,v]of Object.entries(o.blobs||{}))if(/^data:image\/(jpeg|png|webp)/.test(v))await put('blob',k,await(await fetch(v)).blob());
   for(const[k,v]of Object.entries(o.st||{}))if(k.startsWith('st:')&&Array.isArray(v))await put('kv',k,v);
   await swapS(o.state);
   save();
   close();
   render();
   toast('불러왔어요')
  }catch(e){toast('바꾸지 못했어요. 저장 공간을 확인해 주세요')}
 }
}
