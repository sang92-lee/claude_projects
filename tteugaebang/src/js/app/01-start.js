try{history.scrollRestoration='manual'}catch(e){}
'use strict';
const $=(q,e=document)=>e.querySelector(q),
esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#AE3A5B';
const dk=(t=Date.now())=>{const d=new Date(t);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const hm=s=>{s=Math.floor(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?m?`${h}시간 ${m}분`:`${h}시간`:`${m}분`};
const clock=s=>{s=Math.max(0,Math.floor(s));const p=n=>String(n).padStart(2,'0');return`${Math.floor(s/3600)}:${p(Math.floor(s/60)%60)}:${p(s%60)}`};
const fresh=()=>({
 v:3,
 t:0,
 doos:[],
 pals:[],
 fr:[],
 town:null,
 hang:null,
 hph:{},
 me:{kind:DOOS[0][0],color:FURS[0],cloth:CLOTHS[1],acc:''},
 room:{wall:'살구',rug:'자두',sky:'auto',plant:true,lamp:true,garland:true,crowd:13},
 opt:{brk:40,ask:30,tick:true},
 cur:null,
 projects:[],
 yarns:[],
 days:{},
 timer:null,
 backup:0,
 chat:[]
});
let S=fresh(),tab='home',calM=new Date(),view=null;
