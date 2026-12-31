/* ---------- 저장: 누를 때마다 두 곳 + 날마다 사본 ---------- */
let dbp;
const db=()=>dbp||=new Promise((ok,no)=>{
 const r=indexedDB.open('tteugaebang',1);
 r.onupgradeneeded=()=>{r.result.createObjectStore('kv');r.result.createObjectStore('blob')};
 r.onsuccess=()=>ok(r.result);
 r.onerror=()=>no(r.error)
});
const dbdo=async(st,mode,fn)=>{
 const d=await db();
 return new Promise((ok,no)=>{const t=d.transaction(st,mode),q=fn(t.objectStore(st));t.oncomplete=()=>ok(q?.result);t.onerror=t.onabort=e=>no(t.error||e.target.error)})
};
// 아이폰 사파리의 개인정보 보호 창은 사진 뭉치(Blob)를 못 담는다. 그때는 알맹이만 담아 두고, 꺼낼 때 다시 뭉친다
const put=(st,k,v)=>dbdo(st,'readwrite',o=>o.put(v,k)).catch(async e=>{
 if(!(v instanceof Blob)||e?.name=='QuotaExceededError')throw e;
 const a=await v.arrayBuffer();
 return dbdo(st,'readwrite',o=>o.put({a,t:v.type},k))
}),
get=(st,k)=>dbdo(st,'readonly',o=>o.get(k)).then(r=>st=='blob'&&r&&!(r instanceof Blob)&&r.a?new Blob([r.a],{type:r.t}):r),
del=(st,k)=>dbdo(st,'readwrite',o=>o.delete(k)),
keys=st=>dbdo(st,'readonly',o=>o.getAllKeys());
let saveT;
function save(){
 // 같은 순간에 두 번 저장해도 값이 달라야 '바뀐 것 없음'으로 잘못 보지 않는다
 const t=Date.now(),d=(S.t||0)-t;
 S.t=d>=0&&d<1e3?S.t+1:t;
 let ok=true;
 try{localStorage.setItem('tteugaebang',JSON.stringify(S))}catch(e){ok=false}clearTimeout(saveT);
 saveT=setTimeout(flush,ok?400:0);
 if(typeof ttlSoon=='function')ttlSoon()
}
async function flush(){
 clearTimeout(saveT);
 try{
  const c=JSON.parse(JSON.stringify(S));
  await put('kv','state',c);
  await put('kv','snap:'+dk(),c);
  const o=(await keys('kv')).filter(k=>k.startsWith('snap:')).sort(),d=o.filter(k=>/^snap:[\d-]{10}$/.test(k)),x=o.filter(k=>!d.includes(k));
  const g={};
  for(const k of x)(g[k.replace(/^snap:\S+ (\d\d:\d\d:\d\d )?/,'')]||=[]).push(k);
  for(const k of[...d.slice(0,-14),...Object.values(g).flatMap(l=>l.slice(0,-6))])await del('kv',k)
 }catch(e){toast('저장 공간을 확인해 주세요. 기록이 덜 저장됐을 수 있어요.')}
}
async function load(){
 let a=null,b=null;
 try{a=JSON.parse(localStorage.getItem('tteugaebang'))}catch(e){}try{b=await get('kv','state')}catch(e){}const n=!a?b:!b?a:a.t>=b.t?a:b;
 if(n)adopt(n)
}
// 같은 날 두 번 되돌려도 처음 기록이 덮이지 않게 시각까지 적는다
const snapAt=()=>'snap:'+dk()+' '+new Date().toTimeString().slice(0,8);
async function swapS(n){
 await put('kv',snapAt()+' 바꾸기 전',JSON.parse(JSON.stringify(S)));
 const{fk,fko,acct,town,timer:t}=S;
 adopt(n);
 if(fk)Object.assign(S,{fk,fko,acct,town});
 S.timer=t&&P(t.pid)?t:null;
 if(!S.timer)wake(0)
}
function adopt(n){
 const f=fresh();
 S={...f,...n,me:{...f.me,...n.me},room:{...f.room,...n.room},opt:{...f.opt,...n.opt}};
 if(!dDec(S.me.kind))S.me.kind=DOOS[0][0];
 S.doos=(S.doos||[]).filter(d=>dDec(d?.k));
 S.pals=(S.pals||[]).filter(d=>dDec(d?.k));
 if(!n.opt?.wxs){if(!S.opt.amb||S.opt.amb=='none'||S.opt.amb=='rain')S.opt.amb='auto';S.opt.wxs=1}
 if(!n.opt?.wx){if(S.room.sky=='clear')S.room.sky='auto';S.opt.wx=1}
 if(!(n.v>=3)){S.room.wall='살구';S.room.crowd=13;S.v=3}
 if(S.opt.sound){S.opt.mus=S.opt.sound=='box'?'box':'piano';if(S.opt.sound=='box'){}else if(S.opt.sound!='none')S.opt.amb=S.opt.sound;delete S.opt.sound}
 const o=['#F0D6A8', '#9C968F', '#B47F52', '#544C49', '#F8F1E4', '#E29A55'].indexOf(S.me.color);
 if(o>=0)S.me.color=FURS[o]
}
addEventListener('storage',e=>{if(e.key=='tteugaebang'&&e.newValue){adopt(JSON.parse(e.newValue));render()}});
const urls={};
async function url(id){if(!id)return'';if(urls[id])return urls[id];const b=await get('blob',id);return b?urls[id]=URL.createObjectURL(b):''}
async function fillImgs(root=document){paint(root);works(root);for(const i of root.querySelectorAll('img[data-b]')){const u=await url(i.dataset.b);if(u)i.src=u}}
if(navigator.standalone===true)document.documentElement.classList.add('ios');
