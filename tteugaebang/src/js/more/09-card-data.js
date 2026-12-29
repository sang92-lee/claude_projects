/* ---------- 완성 기록 카드: 이미 적어 둔 것을 한 장으로. 폰 안에서만 그린다 ---------- */
const fcF=()=>getComputedStyle(document.body).fontFamily;
async function fcPic(b){const u=await url(b);if(!u)return null;const i=new Image();i.src=u;try{await i.decode()}catch(e){return null}return i}
let fcC=null;
const fcIos=()=>/iPhone|iPad|Macintosh.*Mobile/.test(navigator.userAgent),
fcBlob=()=>new Promise(r=>fcC.toBlob(r,'image/jpeg',.92)),
fcName=p=>`뜨숲-${p.name.replace(/[\\/:*?"<>|]/g,' ').trim().slice(0,30)||'완성'}.jpg`;
async function fcSheet(id){
 const p=P(id);
 if(!p)return;
 smk('fc',()=>P(id)?fcSheet(id):close());
 const nv=window.TteuNative,old=nv&&!nv.saveImage,sh=!nv&&!!navigator.canShare||nv?.shareImage;
 sheet(`<h2>완성 기록 카드</h2><div class="fcv" id="fcv" role="img" aria-label="${esc(p.name)} 완성 기록 카드"></div>${old?`<p class="muted">이 앱은 아직 사진으로 저장하지 못해요. 화면을 캡처하거나 앱 파일을 새로 받아 주세요.</p><button class="btn wd" data-a="apk">앱 파일 새로 받기</button>`:`<div class="row">${fcIos()?'':`<button class="btn${sh?'':' main'}" data-a="fcSv" data-id="${id}">사진으로 저장</button>`}${sh?`<button class="btn main" data-a="fcSh" data-id="${id}">${fcIos()?'저장하거나 보내기':'자랑하기'}</button>`:''}</div>`}<form data-fc="${id}"><label class="f">고친 점<textarea name="fx" maxlength="120" rows="2" placeholder="소매를 3cm 줄였어요">${esc(p.fx||'')}</textarea></label><button class="btn wd">카드에 넣기</button></form>${p.photos?.length?'':`<p class="muted">완성 사진을 넣으면 그림 대신 사진이 들어가요.</p><button class="btn wd" data-a="addPhoto" data-id="${id}">사진 넣기</button>`}`);
 fcShow(p)
}
async function fcShow(p){const c=await fcDraw(p),e=$('#fcv');if(!e)return;fcC=c;e.replaceChildren(c)}
document.addEventListener('submit',async e=>{
 const id=e.target.dataset?.fc;
 if(!id)return;
 e.preventDefault();
 const p=P(id);
 if(!p)return;
 p.fx=e.target.fx.value.replace(/\s+/g,' ').trim();
 save();
 document.activeElement?.blur();
 await fcShow(p);
 $('#sheet').scrollTo({top:0,behavior:'smooth'});
 hap('ok')
});
Object.assign(A,{
 fcS:fcSheet,
 async fcSv(id){
  const p=P(id);
  if(!fcC||!p)return;
  const f=await fcBlob();
  if(window.TteuNative?.saveImage)return TteuNative.saveImage(fcName(p),(await b64(f)).split(',')[1]);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(f);
  a.download=fcName(p);
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),9e3);
  toast('사진으로 저장했어요')
 },
 async fcSh(id){
  const p=P(id);
  if(!fcC||!p)return;
  const f=await fcBlob();
  if(window.TteuNative?.shareImage)return TteuNative.shareImage(fcName(p),(await b64(f)).split(',')[1]);
  const q={files:[new File([f],fcName(p),{type:'image/jpeg'})]};
  try{if(!navigator.canShare(q))throw 0;await navigator.share(q)}catch(e){if(e?.name!='AbortError')toast('이 폰에서는 바로 보낼 수 없어요. 카드를 캡처해 주세요')}
 }
});
