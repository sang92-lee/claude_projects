/* ---------- PDF 도안에서 종류, 길이, 바늘을 읽는다 (글자가 들어 있는 PDF만) ---------- */
const pdfOpen=async f=>(await pdfjs()).getDocument({data:await f.arrayBuffer(),isEvalSupported:false,cMapUrl:CDN+'cmaps/',cMapPacked:true}).promise;
function patRead(pages){
 const t=pages.join('\n'),
 L=t.split('\n').map(s=>s.trim()),
 o={},
 hit=Object.keys(WORKS).map(k=>[k,(pages[0]||'').search(WORKS[k][3])]).filter(x=>x[1]>=0).sort((a,b)=>a[1]-b[1])[0]||Object.keys(WORKS).map(k=>[k,t.search(WORKS[k][3])]).filter(x=>x[1]>=0).sort((a,b)=>a[1]-b[1])[0];
 if(hit)o.kind=hit[0];
 const nm=L.slice(0,8).filter(s=>s.length>1&&s.length<=20&&/[가-힣]/.test(s))[0];
 if(nm&&o.kind&&WORKS[o.kind][3].test(nm))o.name=nm;
 const nl=L.find(s=>/^(사용 ?)?바늘/.test(s)&&/\d ?mm/.test(s)),ms=nl?[...nl.matchAll(/(\d+(?:\.\d+)?) ?mm(\s*\((?:메인|본판|몸판)[^)]*\))?/g)]:[];
 const m=ms.find(x=>x[2])||ms.sort((a,b)=>b[1]-a[1])[0];
 if(m)o.needle=`${/코바늘|crochet|かぎ針/i.test(nl)?'코바늘':'대바늘'} ${+m[1]}mm`;
 const row=t.match(/총\s*(\d{2,4})\s*단/),
 i=L.findIndex(s=>/완성 ?(사이즈|크기|치수)/.test(s)),
 sz=i<0?'':L.slice(i,i+3).join(' '),
 q=sz.match(/(\d+(?:\.\d+)?)\s*(?:cm)?\s*[×xX*]\s*(\d+(?:\.\d+)?)\s*cm/);
 if(row){o.unit='row';o.goal=+row[1]}else if(q&&['scarf','shawl','blanket'].includes(o.kind)){o.unit='cm';o.goal=Math.round(o.kind=='shawl'?Math.min(q[1],q[2]):Math.max(q[1],q[2]))}
 return o
}
async function patText(f){
 const d=await pdfOpen(f),o=[];
 for(let i=1;i<=Math.min(8,d.numPages);i++){const t=await(await d.getPage(i)).getTextContent();o.push(t.items.map(x=>x.str+(x.hasEOL?'\n':'')).join(''))}
 return o
}
// 표지에 완성 사진이 있으면 찾아서 완성 그림으로 쓴다: 그 쪽에서 가장 큰 그림의 자리
async function coverBox(g,v){
 const L=pdfjsLib,o=await g.getOperatorList(),st=[];
 let m=[1,0,0,1,0,0],best=null;
 for(let i=0;i<o.fnArray.length;i++){
  const f=o.fnArray[i],q=o.argsArray[i];
  if(f==L.OPS.save)st.push(m);
  else if(f==L.OPS.restore)m=st.pop()||m;
  else if(f==L.OPS.transform)m=L.Util.transform(m,q);
  else if(f==L.OPS.paintFormXObjectBegin){st.push(m);if(q[0])m=L.Util.transform(m,q[0])}else if(f==L.OPS.paintFormXObjectEnd)m=st.pop()||m;
  else if(f==L.OPS.paintImageXObject||f==L.OPS.paintInlineImageXObject||f==L.OPS.paintJpegXObject){
   const t=L.Util.transform(v.transform,m),
   b=L.Util.getAxialAlignedBoundingBox([0,0,1,1],t),
   X=Math.max(0,b[0]),
   Y=Math.max(0,b[1]),
   w=Math.min(v.width,b[2])-X,
   h=Math.min(v.height,b[3])-Y,
   s=w*h/v.width/v.height;
   if(s>.04&&s<.8&&w/h>.4&&w/h<2.5&&(!best||s>best.s))best={x:X,y:Y,w,h,s}
  }
 }
 return best
}
