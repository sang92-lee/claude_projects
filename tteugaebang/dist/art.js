// 그림은 전부 코드로 그린다 (남의 그림 없음)
const mix=(a,b,t)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const x=h(a),y=h(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const rnd=s=>()=>((s=Math.imul(s^s>>>15,2246822507)+0x6D2B79F5|0)>>>0)/4294967296;
// 털 느낌 나는 동그라미
function fuzz(cx,cy,rx,ry,n=26,amp=3,seed=7){const r=rnd(seed);let d='';for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;if(!i){d=`M${x.toFixed(1)} ${y.toFixed(1)}`;continue}const m=(i-.45)/n*Math.PI*2,k=amp*(1.2+r());d+=`Q${(cx+Math.cos(m)*(rx+k)).toFixed(1)} ${(cy+Math.sin(m)*(ry+k)).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`}return d+'Z'}
const KINDS={hamster:'햄스터',cat:'고양이',rabbit:'토끼',bear:'곰',dog:'강아지',giraffe:'기린'};
const FURS=['#F0D6A8','#9C968F','#B47F52','#544C49','#F8F1E4','#E29A55'];
function ears(k,c,i){const d=mix(c,'#5b3a2a',.18);
 const two=s=>`<g>${s}</g><g transform="scale(-1 1)">${s}</g>`;
 if(k=='cat')return two(`<path d="M-33-84Q-37-117-29-119Q-14-112-9-101Z" fill="${c}"/><path d="M-28-93Q-30-109-27-110Q-19-106-16-100Z" fill="${i}"/>`);
 if(k=='rabbit')return two(`<path d="M-24-92C-36-130-30-154-20-153C-9-152-6-122-8-98Z" fill="${c}"/><path d="M-21-100C-27-126-24-143-19-143C-14-142-12-120-13-102Z" fill="${i}"/>`);
 if(k=='dog')return '';
 if(k=='giraffe')return two(`<path d="M-12-100V-120" stroke="${d}" stroke-width="5" stroke-linecap="round"/><circle cx="-12" cy="-122" r="5.5" fill="#7A4B32"/><path d="M-28-92Q-50-108-52-96Q-50-84-31-84Z" fill="${c}"/><path d="M-32-91Q-45-100-46-95Q-44-88-33-87Z" fill="${i}"/>`);
 const R=k=='bear'?13:11;return two(`<circle cx="-26" cy="-100" r="${R}" fill="${k=='bear'?c:d}"/><circle cx="-26" cy="-99" r="${R*.58}" fill="${i}"/>`)}
function piece(col,len,w=36){const h=Math.max(5,len),dk=mix(col,'#2b1a20',.24);let v='';for(let y=3;y<h-1;y+=5)for(let x=-w/2+3;x<w/2-2;x+=6)v+=`M${x} ${y}l2.6 3l2.6-3`;return`<path d="M${-w/2} 0H${w/2}V${h}Q${w/4} ${h+2.5} 0 ${h}T${-w/2} ${h}Z" fill="${col}"/><path d="${v}" fill="none" stroke="${dk}" stroke-width="1.1" stroke-linecap="round" opacity=".62"/>`}
function critter(k,c,{yarn='#AE3A5B',len=12,knit=true,seed=3,delay=0}={}){
 const lum=parseInt(c.slice(1,3),16),dark=lum<110,be=mix(c,'#FFF8EA',dark?.55:.68),inn='#EBAFA2',eye='#2A211F';
 const dx=k=='rabbit'?12:14;
 const face={hamster:`<path d="${fuzz(-20,-62,15,12,14,1.6,seed)}${fuzz(20,-62,15,12,14,1.6,seed+1)}" fill="${be}"/><path d="${fuzz(0,-64,14,11,12,1,seed)}" fill="${be}"/>`,cat:`<path d="M-7-103q1 9 2 11M0-105v13M7-103q-1 9-2 11" stroke="${mix(c,'#3b2a20',.4)}" stroke-width="3" stroke-linecap="round"/><ellipse cx="0" cy="-63" rx="15" ry="10" fill="${be}"/>`,rabbit:`<ellipse cx="0" cy="-62" rx="14" ry="10" fill="${be}"/>`,bear:`<ellipse cx="0" cy="-63" rx="16" ry="12" fill="${be}"/>`,giraffe:`<g fill="${mix(c,'#7A4B32',.55)}"><ellipse cx="-25" cy="-90" rx="5" ry="4"/><ellipse cx="24" cy="-92" rx="6" ry="4"/><ellipse cx="2" cy="-97" rx="5" ry="3.5"/></g><ellipse cx="0" cy="-63" rx="19" ry="12" fill="${be}"/>`,dog:`<path d="${fuzz(0,-65,17,15,14,1.4,seed)}" fill="${be}"/>`}[k];
 const wh=k=='bear'||k=='dog'||k=='giraffe'?'':`<path d="M-22-65l-17-3M-22-61l-16 3M22-65l17-3M22-61l16 3" stroke="${mix(c,'#3b2a20',.45)}" stroke-width="1" stroke-linecap="round" opacity=".7"/>`;
 const tuft=k=='hamster'||k=='dog'?`<path d="M-9-100Q-12-112-6-116Q-4-109-2-108Q-1-117 5-119Q4-110 6-108Q9-112 13-111Q11-104 10-100Z" fill="${c}"/>`:'';
 const de=k=='dog'?`<path d="M-26-97C-45-96-46-66-38-58C-30-55-27-72-25-82Z" fill="${mix(c,'#4a2c1c',.35)}"/><path d="M26-97C45-96 46-66 38-58C30-55 27-72 25-82Z" fill="${mix(c,'#4a2c1c',.35)}"/>`:'';
 return `<g class="breathe">
 <ellipse cx="0" cy="8" rx="46" ry="7" fill="#2b2018" opacity=".18"/>
 <path d="${fuzz(0,-26,40,33,28,3,seed)}" fill="${mix(c,'#5b3a2a',.08)}"/>
 <path d="${fuzz(0,-20,27,25,20,2,seed+2)}" fill="${be}"/>
 <ellipse cx="-21" cy="4" rx="13" ry="7.5" fill="${mix(c,inn,.45)}"/><ellipse cx="21" cy="4" rx="13" ry="7.5" fill="${mix(c,inn,.45)}"/>
 ${ears(k,c,inn)}
 <path d="${fuzz(0,-76,37,29,30,2.6,seed+4)}" fill="${c}"/>${tuft}${de}${face}
 ${dark?`<circle cx="${-dx}" cy="-78" r="7" fill="${be}"/><circle cx="${dx}" cy="-78" r="7" fill="${be}"/>`:''}
 <g class="blink" style="animation-delay:-${delay}s"><ellipse cx="${-dx}" cy="-78" rx="4.3" ry="5" fill="${eye}"/><ellipse cx="${dx}" cy="-78" rx="4.3" ry="5" fill="${eye}"/><circle cx="${-dx+1.5}" cy="-80" r="1.5" fill="#fff"/><circle cx="${dx+1.5}" cy="-80" r="1.5" fill="#fff"/></g>
 <ellipse cx="-25" cy="-67" rx="5.5" ry="3.4" fill="#E88C86" opacity=".5"/><ellipse cx="25" cy="-67" rx="5.5" ry="3.4" fill="#E88C86" opacity=".5"/>
 <path d="M-4-70Q0-73 4-70Q3-66 0-66Q-3-66-4-70Z" fill="${k=='hamster'||k=='rabbit'||k=='cat'?'#D77C7C':'#3b2b28'}"/><path d="M0-66v3M-5.5-62Q-2.5-59 0-63Q2.5-59 5.5-62" fill="none" stroke="#4d3731" stroke-width="1.5" stroke-linecap="round"/>${wh}
 ${knit?`<g transform="translate(0 -31)">${piece(yarn,len)}</g>
 <path d="M-27-24L15-42M27-24L-15-42" stroke="#E9C98E" stroke-width="3.2" stroke-linecap="round"/><circle cx="-27" cy="-24" r="3" fill="#B7793C"/><circle cx="27" cy="-24" r="3" fill="#B7793C"/>`:''}
 <g class="armL"><path d="${fuzz(-23,-31,10,8.5,12,1.5,seed+6)}" fill="${mix(c,'#5b3a2a',.13)}"/></g><g class="armR"><path d="${fuzz(23,-31,10,8.5,12,1.5,seed+7)}" fill="${mix(c,'#5b3a2a',.13)}"/></g></g>`}
function ball(c,r=14){const d=mix(c,'#22161a',.28),l=mix(c,'#ffffff',.28);return`<circle r="${r}" fill="${c}"/><g fill="none" stroke-width="${r*.1}" stroke-linecap="round"><path d="M${-r*.85} ${-r*.2}Q${-r*.1} ${-r*.9} ${r*.7} ${-r*.55}M${-r*.92} ${r*.15}Q0 ${-r*.55} ${r*.92} ${-r*.1}M${-r*.75} ${r*.5}Q${r*.1} ${-r*.1} ${r*.9} ${r*.3}" stroke="${d}"/><path d="M${-r*.3} ${r*.88}Q${-r*.25} ${r*.1} ${r*.55} ${-r*.05}M${r*.15} ${r*.92}Q${r*.2} ${r*.4} ${r*.78} ${r*.2}" stroke="${l}"/></g>`}
function chair(c){const d=mix(c,'#1d1a22',.2);return`<path d="M-52 6V-52Q-52-84 0-84T52-52V6Z" fill="${c}"/><path d="M-40-4V-50Q-40-72 0-72T40-50V-4Z" fill="${mix(c,'#ffffff',.12)}"/><rect x="-62" y="-30" width="21" height="44" rx="10" fill="${d}"/><rect x="41" y="-30" width="21" height="44" rx="10" fill="${d}"/><rect x="-50" y="2" width="100" height="16" rx="7" fill="${d}"/><path d="M-46 18v9M46 18v9" stroke="#5a3d2b" stroke-width="6" stroke-linecap="round"/>`}
const WALLS={'세이지':'#8CA99B','저녁 파랑':'#6F87A0','살구':'#E0B296','크림':'#E6DBBB'},RUGS={'자두':'#8E4660','겨자':'#D09C3C','이끼':'#5E7551','하늘':'#7F9FB0'};
function sky(h,w){const n=h<6||h>=20,dusk=h>=17&&h<20,dawn=h>=6&&h<8;let a=n?'#1F2B45':dusk?'#E08F6B':dawn?'#F0C9A8':'#A9D2E0',b=n?'#3B4A69':dusk?'#F3CC95':dawn?'#C6DEE3':'#DDF0EC';if(w!='clear'&&!n){a='#8FA3AC';b='#C2CDCE'}
 let s=`<linearGradient id="sk" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`,x='';
 if(w=='clear')x=n?`<circle cx="99" cy="70" r="11" fill="#F7EBC4"/><circle cx="104" cy="67" r="10" fill="${a}"/>${[[45,66],[62,84],[80,60],[52,102],[112,96]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.3" fill="#fff"/>`).join('')}`:`<circle cx="98" cy="${dusk?112:72}" r="11" fill="#FFE9A8"/><path d="M44 84q4-9 12-6q6-8 13 0q9-1 9 6Z" fill="#fff" opacity=".85"/>`;
 let f='';const r=rnd(5);if(w=='rain'){for(let i=0;i<34;i++){const x=34+r()*100,y=24+r()*130;f+=`M${x} ${y}l-2 8`}x=`<g class="rain"><path d="${f}" stroke="#E6F1F4" stroke-width="1.3" opacity=".75"/></g>`}
 if(w=='snow'){for(let i=0;i<30;i++)f+=`<circle cx="${34+r()*95}" cy="${10+r()*140}" r="${1+r()*1.4}"/>`;x=`<g class="snow" fill="#fff">${f}</g>`}
 return{s,x,n}}
const SEATS=[[112,270,.72,'#B7657A'],[278,270,.72,'#54796C'],[52,340,.82,'#C2914A'],[338,340,.82,'#6D7FA0']];
function scene({me,room,hour,yarn,len,stash,frames,on,guests}){
 const w=WALLS[room.wall]||WALLS['세이지'],rug=RUGS[room.rug]||RUGS['자두'],k=sky(hour,room.sky),nt=k.n,wd=mix(w,'#22302b',.16),W='#8A5A3A';
 const sh=stash.length?stash:['#D8CDB4','#C9BDA2'];
 let sb='';sh.slice(0,10).forEach((c,i)=>{sb+=`<g transform="translate(${279+(i%5)*20} ${(i<5?88:134)})">${ball(c,9.4)}</g>`});
 const fx=[[164,60,48,58],[219,70,38,38]];let fs='';fx.forEach((f,i)=>{const[x,y,a,b]=f;fs+=`<rect x="${x}" y="${y}" width="${a}" height="${b}" rx="3" fill="${W}"/><rect x="${x+4}" y="${y+4}" width="${a-8}" height="${b-8}" fill="#F3ECDA"/>`+(frames[i]?`<image href="${frames[i]}" x="${x+4}" y="${y+4}" width="${a-8}" height="${b-8}" preserveAspectRatio="xMidYMid slice"/>`:`<g transform="translate(${x+a/2} ${y+b/2})">${ball(i?'#D9A441':'#AE3A5B',i?8:10)}</g>`)});
 return`<svg viewBox="0 0 390 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="뜨개방. 동물 친구들이 둘러앉아 뜨개질을 하고 있다" class="${on?'on':''}"><defs>${k.s}<clipPath id="wc"><rect x="34" y="44" width="92" height="104" rx="4"/></clipPath><radialGradient id="gl"><stop stop-color="#FFE3A0" stop-opacity=".75"/><stop offset="1" stop-color="#FFE3A0" stop-opacity="0"/></radialGradient></defs>
 <rect width="390" height="250" fill="${w}"/><path d="${Array.from({length:14},(_,i)=>`M${14+i*28} 0V232`).join('')}" stroke="${wd}" stroke-width="1.5" opacity=".28"/>
 <rect y="230" width="390" height="210" fill="#B98558"/><path d="M0 262H390M0 300H390M0 346H390M60 230V262M210 230V262M130 262V300M300 262V300M40 300V346M230 300V346M150 346V440M340 346V440" stroke="#9A6A42" stroke-width="1.5" opacity=".6"/><rect y="224" width="390" height="9" fill="${mix(w,'#ffffff',.45)}"/>
 <rect x="26" y="36" width="108" height="120" rx="7" fill="#F2E8D2"/><rect x="34" y="44" width="92" height="104" rx="4" fill="url(#sk)"/><g clip-path="url(#wc)">${k.x}<path d="M34 148V128Q50 116 66 126T98 122T126 130V148Z" fill="${nt?'#26372F':'#6F8F6C'}"/></g><path d="M80 44V148M34 96H126" stroke="#F2E8D2" stroke-width="5"/><rect x="20" y="152" width="120" height="9" rx="4" fill="#F2E8D2"/>
 <path d="M20 32Q17 90 26 150Q42 110 44 32ZM140 32Q143 90 134 150Q118 110 116 32Z" fill="${mix(rug,'#ffffff',.35)}"/><rect x="12" y="28" width="136" height="6" rx="3" fill="${W}"/>
 ${fs}
 <g transform="translate(8 0)"><rect x="264" y="98" width="110" height="7" rx="2" fill="${W}"/><rect x="264" y="144" width="110" height="7" rx="2" fill="${W}"/><path d="M272 105v8M366 105v8M272 151v8M366 151v8" stroke="${W}" stroke-width="4"/>${sb}${sh.length<=5?`<g><rect x="274" y="118" width="8" height="26" rx="1.5" fill="#AE3A5B"/><rect x="283" y="122" width="7" height="22" rx="1.5" fill="#E9DDBF"/><rect x="291" y="116" width="9" height="28" rx="1.5" fill="#4C7466"/><rect x="302" y="121" width="7" height="24" rx="1.5" fill="#E2AE45" transform="rotate(12 305 144)"/><path d="M330 131h18v8q0 5-9 5t-9-5Z" fill="#F3ECDA"/><path d="M339 131q-9-3-8-12q8 1 8 10q0-10 9-12q1 11-9 14Z" fill="#5E8658"/></g>`:''}</g>
 ${room.garland?`<path d="M150 20Q260 52 390 14" fill="none" stroke="#6b5140" stroke-width="1.4"/>${[[176,27],[208,32.5],[240,35],[272,34],[304,31],[336,26],[366,20]].map((p,i)=>`<path d="M${p[0]-9} ${p[1]}h18l-9 16Z" fill="${['#AE3A5B','#E2AE45','#F3ECDA','#3F6457'][i%4]}"/>`).join('')}`:''}
 ${room.plant?`<g transform="translate(24 262)"><path d="M0-22C-4-56-26-60-26-78C-8-76 0-58 2-40C4-66 12-86 28-90C30-68 14-50 6-22Z" fill="#456B4B"/><path d="M2-22C2-44 20-54 32-52C28-36 14-30 6-20Z" fill="#5E8658"/><path d="M-15-24H19L14 6H-10Z" fill="#C76F4C"/><rect x="-18" y="-28" width="40" height="8" rx="3" fill="#D88561"/></g>`:''}
 ${room.lamp?`${nt||hour>=17?'<circle cx="362" cy="190" r="92" fill="url(#gl)"/>':''}<path d="M362 192V268" stroke="#4E3A2C" stroke-width="4"/><ellipse cx="362" cy="270" rx="16" ry="4" fill="#4E3A2C"/><path d="M350 166H374L386 196H338Z" fill="${nt||hour>=17?'#FFE0A0':'#EFDDB8'}"/>`:''}
 <ellipse cx="195" cy="356" rx="186" ry="66" fill="${rug}"/><ellipse cx="195" cy="356" rx="168" ry="57" fill="none" stroke="${mix(rug,'#ffffff',.55)}" stroke-width="2.5" stroke-dasharray="7 6"/>
 ${guests.map(g=>{const[x,y,z,c]=SEATS[g.seat];return`<g transform="translate(${x} ${y}) scale(${z})" data-g="${g.seat}">${chair(c)}<g class="guest" transform="translate(0 -2)">${critter(g.k,g.c,{yarn:g.y,len:g.l,seed:11+g.seat*5,delay:.8+g.seat*1.1})}</g></g>`}).join('')}
 <g transform="translate(195 378) scale(1.14)"><ellipse cx="0" cy="10" rx="58" ry="14" fill="${mix(rug,'#1d1420',.35)}"/><ellipse cx="0" cy="5" rx="56" ry="13" fill="#E4C27E"/><path d="M-50 4Q0 18 50 4" fill="none" stroke="#C59E55" stroke-width="1.5" stroke-dasharray="4 4"/><g id="meArt">${critter(me.kind,me.color,{yarn,len,seed:3})}</g><path d="M14 0Q40 18 58 9" fill="none" stroke="${yarn}" stroke-width="2"/><g transform="translate(66 3)">${ball(yarn,12)}</g></g>
 <g transform="translate(104 414)"><ellipse cx="0" cy="6" rx="26" ry="6" fill="#6A4530"/><ellipse cx="0" cy="2" rx="26" ry="6" fill="#A8704A"/><path d="M-9-16H9V-4Q9 1 0 1T-9-4Z" fill="#F6EFE0"/><path d="M9-13q8 0 7 5t-8 4" fill="none" stroke="#F6EFE0" stroke-width="3"/><ellipse cx="0" cy="-16" rx="9" ry="2.6" fill="#8D5A35"/><path class="steam" d="M-3-21q-4-5 0-9t0-9M4-21q-4-5 0-9t0-8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>
 ${nt?'<rect width="390" height="440" fill="#1B2140" opacity=".2" pointer-events="none"/>':''}</svg>`}
