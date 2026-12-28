// 입체 손: 뼈마디(둥근 원뿔)로 손을 만들고 레이마칭으로 그린다. 단위 cm, x 오른쪽 y 위 z 보는 사람 쪽
const V={a:(p,q)=>p.map((v,i)=>v+q[i]),s:(p,q)=>p.map((v,i)=>v-q[i]),m:(p,k)=>p.map(v=>v*k),d:(p,q)=>p.reduce((s,v,i)=>s+v*q[i],0),x:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],l:p=>Math.hypot(...p),n:p=>{const l=Math.hypot(...p)||1;return p.map(v=>v/l)},mix:(p,q,t)=>p.map((v,i)=>v+(q[i]-v)*t)};
const R3=Math.PI/180;
const rotM=(rx,ry,rz)=>{const[cx,sx,cy,sy,cz,sz]=[rx,ry,rz].flatMap(a=>[Math.cos(a*R3),Math.sin(a*R3)]);return p=>{let[x,y,z]=p;[y,z]=[y*cx-z*sx,y*sx+z*cx];[x,z]=[x*cy+z*sy,-x*sy+z*cy];[x,y]=[x*cz-y*sz,x*sz+y*cz];return[x,y,z]}};
const FB3=[ // 뿌리 자리, 마디 길이, 굵기(뿌리, 가운데 마디, 끝마디, 끝)
 {o:[-2.55,8.5,0],l:[4.55,2.75,2.15],r:[.88,.73,.62,.47]},{o:[-.72,8.85,-.12],l:[5.05,3.15,2.25],r:[.9,.75,.63,.48]},{o:[1.08,8.5,-.08],l:[4.7,2.95,2.2],r:[.86,.71,.6,.46]},{o:[2.72,7.7,.1],l:[3.65,2.15,1.95],r:[.76,.61,.52,.4]}];
const thD=([a,e,w,f1,f2])=>{a*=R3;e*=R3;w*=R3;let m=[-Math.sin(a)*Math.cos(e),Math.cos(a)*Math.cos(e),Math.sin(e)],n=[-.6,0,-.8];n=V.n(V.s(n,V.m(m,V.d(n,m))));n=V.a(V.m(n,Math.cos(w)),V.m(V.x(m,n),Math.sin(w)));const L=[m];for(const f of[f1,f2]){const c=Math.cos(f*R3),q=Math.sin(f*R3),m2=V.a(V.m(m,c),V.m(n,-q));n=V.a(V.m(n,c),V.m(m,q));m=m2;L.push(m)}return[...L,n]};
// 자세: f=[검지,가운데,넷째,새끼] 각각 [벌림,첫 마디,둘째,끝] 굽힘 각도, th=엄지 세 마디 방향과 손톱 방향
function hand(o){const mir=o.right?-1:1,R=o.fr?(()=>{const F=V.n(o.fr[0]),N=V.n(V.s(o.fr[1],V.m(F,V.d(o.fr[1],F)))),X=V.x(F,N);return p=>V.a(V.a(V.m(X,p[0]),V.m(F,p[1])),V.m(N,p[2]))})():rotM(...(o.rot||[0,0,0])),T=p=>{const q=R([p[0]*mir,p[1],p[2]]);return V.a(V.m(q,o.s||1),o.at||[0,0,0])},D=p=>R([p[0]*mir,p[1],p[2]]),H={f:[],palm:[],nail:[],cr:[],ln:[],T,D};
 const C=(a,ra,b,rb)=>[...T(a),ra,...T(b),rb];
 FB3.forEach((F,i)=>{const[sp,...fl]=o.f[i];let p=F.o,th=0;const J=[p],dirs=[],pn=[];fl.forEach((g,k)=>{th+=g;const a=sp*R3,t=th*R3,d=[Math.sin(a)*Math.cos(t),Math.cos(a)*Math.cos(t),Math.sin(t)],n=[-Math.sin(a)*Math.sin(t),-Math.cos(a)*Math.sin(t),Math.cos(t)];p=V.a(p,V.m(d,F.l[k]-(k==2?F.r[3]:0)));J.push(p);dirs.push(d);pn.push(n)});
  H.f.push({J:J.map(T),d:dirs.map(D),n:pn.map(D),r:F.r,seg:[0,1,2].map(k=>C(J[k],F.r[k],J[k+1],F.r[k+1])),pad:[0,1,2].map(k=>{const m=V.mix(J[k],J[k+1],k==2?.62:.5),L=F.l[k]*(k==2?.16:.2),r=F.r[k+1]*(k==2?.92:.98),off=k==2?.1:.13;return C(V.a(V.a(m,V.m(dirs[k],-L)),V.m(pn[k],off)),r,V.a(V.a(m,V.m(dirs[k],L)),V.m(pn[k],off)),r*(k==2?.86:.96))})});
  const tip=J[3],nd=dirs[2],nn=V.m(pn[2],-1);H.nail.push([...T(V.a(V.a(tip,V.m(nd,-.12)),V.m(nn,.3))),F.r[3]*.86,...D(nd),.72,...D(nn),0]);
  [[1,1],[2,.8],[0,0]].forEach(([k,w])=>{if(k)H.cr.push([...T(J[k]),F.r[k]*1.6,...D(V.n(V.a(dirs[k-1],dirs[k]))),w,...D(V.n(V.a(pn[k-1],pn[k]))),i+1])});
  H.cr.push([...T(V.a(p=F.o,V.m(dirs[0],F.l[0]*.36))),F.r[0]*1.45,...D(dirs[0]),.8,...D(pn[0]),i+1])});
 // 엄지
 const t=typeof o.th[0]=='number'?thD(o.th):o.th,b=[-1.9,2.1,.7],q=[b],TL=[4.3,3.5,2.75],TR=[1.12,.86,.78,.55];t.slice(0,3).forEach((d,k)=>q.push(V.a(q[k],V.m(V.n(d),TL[k]-(k==2?.55:0)))));const td=t.slice(0,3).map(V.n),tn=V.n(V.s(t[3],V.m(td[2],V.d(t[3],td[2]))));
 H.th={J:q.map(T),d:td.map(D),n:[D(V.m(tn,-1)),D(V.m(tn,-1)),D(V.m(tn,-1))],r:TR,seg:[1,2].map(k=>C(q[k],TR[k],q[k+1],TR[k+1])),pad:[C(V.a(V.mix(q[2],q[3],.35),V.m(tn,-.14)),.72,V.a(V.mix(q[2],q[3],.8),V.m(tn,-.12)),.6)]};
 H.nail.push([...T(V.a(V.a(q[3],V.m(td[2],-.15)),V.m(tn,.36))),.5,...D(td[2]),.85,...D(tn),0]);H.cr.push([...T(q[2]),1.2,...D(V.n(V.a(td[1],td[2]))),.9,...D(V.m(tn,-1)),5]);
 // 손바닥
 const cup=o.cup||0,w=[[-1.35,1,0],[-.45,.9,-.05],[.5,.9,-.05],[1.3,1,0]];
 FB3.forEach((F,i)=>H.palm.push(C(w[i],1.12,V.a(F.o,[0,-.15,0]),F.r[0]*1.06)));
 for(let i=0;i<3;i++){const a=FB3[i].o,c=FB3[i+1].o;H.palm.push(C(V.mix(w[i],w[i+1],.5),1.05,V.a(V.mix(a,c,.5),[0,-.75,0]),.88))}
 H.palm.push(C(b,1.25,q[1],1.02),C([-1.5,2.2,.45],1.35,V.mix(V.mix(b,q[1],.62),[-1.4,5,.5],.35),1.05),C([1.75,1.9,.35],1.25,[2.35,5.6,.3],1.02),C([-.95,.6,-.05],1.32,[-1.05,-9,-.1],1.75),C([.95,.6,-.05],1.32,[1.05,-9,-.1],1.75));
 // 두 번째 손가락과 엄지 사이 물갈퀴 살
 H.palm.push(C(V.a(FB3[0].o,[.3,-2.2,.1]),.85,V.mix(q[1],[-1.6,5.4,.3],.45),.8));
 const L=(...ps)=>{for(let i=0;i+1<ps.length;i++)H.ln.push([...T(ps[i]),0,...T(ps[i+1]),0])};const Z=1.2,bz=(a,b,c,n=8)=>Array.from({length:n+1},(_,i)=>{const t=i/n;return V.a(V.a(V.m(a,(1-t)**2),V.m(b,2*t*(1-t))),V.m(c,t*t))});
 if(!o.noln){L(...bz([-3,6.7,Z],[.1,6.3,Z],[-.4,1.2,Z]));L(...bz([-3,6.8,Z],[-.6,6.2,Z],[2.1,4.6,Z]));L(...bz([3.3,6.2,Z],[.8,6.4,Z],[-1.3,8,Z]))}
 H.pf=D([0,0,1]);return H}

const VS=`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
const COMMON=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D U;uniform int nH,nT;uniform ivec4 hP[2],hQ[2];uniform vec3 view;uniform vec2 res;
vec4 G(int i){return texelFetch(U,ivec2(i%512,i/512),0);}
float cone(vec3 p,int i){vec4 a4=G(i),b4=G(i+1);vec3 a=a4.xyz,ba=b4.xyz-a;float r1=a4.w,r2=b4.w,l2=dot(ba,ba),rr=r1-r2,a2=l2-rr*rr,il2=1./l2;vec3 pa=p-a;float y=dot(pa,ba),z=y-l2;vec3 q=pa*l2-ba*y;float x2=dot(q,q),y2=y*y*l2,z2=z*z*l2,k=sign(rr)*rr*rr*x2;if(sign(z)*a2*z2>k)return sqrt(x2+z2)*il2-r2;if(sign(y)*a2*y2<k)return sqrt(x2+y2)*il2-r1;return(sqrt(x2*a2*il2)+y*rr)*il2-r1;}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
// hP: 손바닥 시작,개수, 손가락 시작, 손톱 시작  hQ: 주름 시작,개수, 손금 시작,개수
vec3 map(vec3 p){vec3 r=vec3(1e3,0,-1);
 for(int h=0;h<nH;h++){float P=1e3;for(int i=0;i<hP[h].y;i++)P=sm(P,cone(p,hP[h].x+i*2),.75);float id=10.+float(h)*20.;if(P<r.x)r=vec3(P,id,-1);
  for(int f=0;f<5;f++){int o=hP[h].z+f*12;float a=cone(p,o),b=cone(p,o+2),c=cone(p,o+4),d;
   if(f<4){a=sm(a,cone(p,o+6),.3);b=sm(b,cone(p,o+8),.3);c=sm(c,cone(p,o+10),.25);d=min(sm(P,a,.55),min(sm(a,b,.22),sm(b,c,.2)));}
   else{b=sm(b,c,.3);d=min(sm(P,a,.8),sm(a,b,.3));}
   if(d<r.x-.0001)r=vec3(d,id+float(f)+1.,-1);}}
 int t0=hQ[0].w;for(int i=0;i<nT;i++){float d=cone(p,t0+i*3);if(d<r.x)r=vec3(d,G(t0+i*3+2).x,float(i));}
 return r;}
`;
const FS1=COMMON+`layout(location=0) out vec4 A;layout(location=1) out vec4 B;
void main(){vec2 f=gl_FragCoord.xy/res;vec3 p=vec3((f.x-.5)*view.x,(f.y-.5)*view.y,14.);A=vec4(0);B=vec4(0);float t=0.;vec3 m;for(int i=0;i<150;i++){m=map(p);if(m.x<.004)break;p.z-=m.x*.9;if(p.z<-14.)return;}
 if(m.x>.05)return;vec2 e=vec2(.012,-.012);vec3 n=normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);
 float ao=0.;for(int i=1;i<6;i++){float h=float(i)*.16;ao+=(h-map(p+n*h).x)*exp2(-float(i));}
 vec3 L=normalize(vec3(-.45,.75,.8));float sh=1.,tt=.12;for(int i=0;i<28;i++){float h=map(p+n*.05+L*tt).x;sh=min(sh,6.*h/tt+.25);tt+=clamp(h,.05,.6);if(tt>7.||sh<.02)break;}
 A=vec4(n,p.z);B=vec4(m.y,m.z,clamp(1.-ao*1.5,0.,1.),clamp(sh,0.,1.));}`;
const FS2=COMMON+`uniform sampler2D GA,GB;out vec4 O;uniform float px;
vec3 pos(ivec2 c){vec2 f=(vec2(c)+.5)/res;return vec3((f-.5)*view.xy,texelFetch(GA,c,0).w);}
void main(){ivec2 c=ivec2(gl_FragCoord.xy);vec4 a=texelFetch(GA,c,0),b=texelFetch(GB,c,0);vec3 n=a.xyz,p=pos(c);float id=b.x;vec3 L=normalize(vec3(-.45,.75,.8));float df=dot(n,L);vec3 col=vec3(0);float al=0.;
 if(id>0.){al=1.;float lit=smoothstep(-.15,.75,df)*mix(.35,1.,b.w);
  if(id<100.){int h=int(id-10.)/20;float f=id-10.-float(h)*20.;vec3 base=vec3(1.,.875,.80),shd=vec3(.925,.69,.60);
   col=mix(shd,base,lit);float rim=pow(1.-max(n.z,0.),2.5);col=mix(col,vec3(.90,.60,.52),rim*.35);
   // 관절과 손끝의 붉은 기
   float bl=0.;for(int i=0;i<hQ[h].y;i++){vec4 q=G(hQ[h].x+i*3);bl+=exp(-dot(p-q.xyz,p-q.xyz)*1.1);}
   for(int i=0;i<5;i++){vec4 q=G(hP[h].w+i*3);bl+=1.1*exp(-dot(p-q.xyz,p-q.xyz)*1.);}
   col=mix(col,vec3(.98,.70,.64),clamp(bl,0.,1.)*.30);
   float ln=0.;for(int i=0;i<hQ[h].y;i++){vec4 q=G(hQ[h].x+i*3),d=G(hQ[h].x+i*3+1),m=G(hQ[h].x+i*3+2);vec3 v=p-q.xyz;if(int(m.w+.5)!=int(f+.5)||length(v)>q.w)continue;float s=dot(v,d.xyz),k=dot(n,m.xyz);float w=smoothstep(.05,.5,k);ln=max(ln,d.w*w*(1.-smoothstep(.0,.075,abs(s))));
     // 손등 쪽 마디 주름
     ln=max(ln,.45*smoothstep(.6,.9,-k)*(1.-smoothstep(.0,.05,abs(abs(s)-.13))));}
   if(f<.5||f>4.5||true){int l0=hQ[h].z,c=int(G(l0).x+.5);vec3 z=G(l0+1+c*2).xyz;float dm=9.;for(int i=0;i<c;i++){vec3 a1=G(l0+1+i*2).xyz,b1=G(l0+2+i*2).xyz,v=p-a1,w1=b1-a1;v-=z*dot(v,z);w1-=z*dot(w1,z);float t1=clamp(dot(v,w1)/dot(w1,w1),0.,1.);if(abs(dot(p-a1,z))<1.6)dm=min(dm,length(v-w1*t1));}if(f<.5||f>4.5)ln=max(ln,.7*smoothstep(.1,.5,dot(n,z))*(1.-smoothstep(.0,.075,dm)));}
   col=mix(col,vec3(.72,.42,.36),ln*.62);
   for(int i=0;i<5;i++){if(int(f+.5)!=i+1)continue;vec4 q=G(hP[h].w+i*3),d=G(hP[h].w+i*3+1),m=G(hP[h].w+i*3+2);vec3 v=p-q.xyz;vec3 s=cross(d.xyz,m.xyz);float u=dot(v,s)/q.w,w=dot(v,d.xyz)/d.w;float e=pow(pow(abs(u),2.6)+pow(abs(w),2.6),1./2.6);if(dot(n,m.xyz)>.15&&e<1.12){vec3 nc=mix(vec3(.97,.66,.64),vec3(1.,.80,.77),lit);nc=mix(nc,vec3(1.,.95,.92),smoothstep(.62,.72,w));nc+=.25*smoothstep(.10,.0,abs(u+.35))*step(abs(w),.55);col=e<1.?nc:mix(col,vec3(.70,.40,.36),.75);}}
  }else{int k=int(b.y+.5);int o=hQ[0].w+k*3;vec4 q=G(o),r=G(o+1),m=G(o+2);
   vec3 base,shd;if(id<101.5){base=vec3(.985,.76,.33);shd=vec3(.80,.50,.16);}else if(id<102.5){base=vec3(.97,.93,.82);shd=vec3(.80,.71,.55);}else if(id<103.5){base=vec3(.83,.79,.95);shd=vec3(.55,.48,.76);}else if(id<104.5){base=vec3(.70,.58,.90);shd=vec3(.45,.34,.68);}else{base=vec3(.985,.76,.33);shd=vec3(.80,.50,.16);}
   col=mix(shd,base,lit);if(id<102.5||id>104.5){vec3 d=normalize(r.xyz-q.xyz);float t=clamp(dot(p-q.xyz,d)/length(r.xyz-q.xyz),0.,1.);vec3 v=normalize(p-mix(q.xyz,r.xyz,t));vec3 s=normalize(cross(d,vec3(.05,.03,1.)));vec3 w=cross(s,d);float an=atan(dot(v,s),dot(v,w));float ph=(mix(m.y,m.z,t)*2.1+an*.5)*1.;float g=abs(fract(ph)-.5)*2.;if(id>104.5){float z=abs(fract(mix(m.y,m.z,t)*1.45)-.5)*2.;col=mix(col,mix(vec3(.90,.78,.55),vec3(1.,.965,.85),lit),smoothstep(.44,.54,z));}else col=mix(col,shd*.86,(1.-smoothstep(.0,.42,g))*.75);}
   else col+=.35*pow(max(dot(n,normalize(L+vec3(0,0,1))),0.),40.);}
  col*=mix(.80,1.,b.z);col=mix(col,col*vec3(.97,.86,.84),1.-b.z);}
 // 테두리
 float E=0.;int R=int(ceil(px));for(int y=-R;y<=R;y++)for(int x=-R;x<=R;x++){float dd=length(vec2(x,y));if(dd>px+.5)continue;ivec2 q=clamp(c+ivec2(x,y),ivec2(0),ivec2(res)-1);vec4 a2=texelFetch(GA,q,0),b2=texelFetch(GB,q,0);float k=clamp(px+.5-dd,0.,1.);bool h1=id>=100.,h2=b2.x>=100.;
  if((id>0.)!=(b2.x>0.))E=max(E,k);else if(id>0.){float dz=abs(a.w-a2.w);bool mt=(h1||h2)&&id!=b2.x;if(mt)E=max(E,k);else if(dz>.42)E=max(E,k);else if(id!=b2.x&&dot(a.xyz,a2.xyz)<.35&&b.z>.12)E=max(E,k*.9);else if(h1&&abs(b.y-b2.y)>6.&&dz>.12)E=max(E,k);}}
 if(id>=100.){float K=0.,g=px*3.1;int G2=int(ceil(g));for(int y=-G2;y<=G2;y++)for(int x=-G2;x<=G2;x++){float dd=length(vec2(x,y));if(dd>g+.5)continue;ivec2 q=clamp(c+ivec2(x,y),ivec2(0),ivec2(res)-1);vec4 a2=texelFetch(GA,q,0),b2=texelFetch(GB,q,0);if(b2.x>=100.&&b2.x!=103.&&a2.w-a.w>.24&&(b2.x!=id||abs(b2.y-b.y)>9.))K=max(K,clamp(g+.5-dd,0.,1.)*(dd>px*.9?1.:0.));}float nr=0.;K*=1.;col=mix(col,vec3(1.,.985,.95),K);E*=1.-K*step(E,.0);}
 vec3 oc=vec3(.44,.27,.22);col=mix(col,oc,E*(al>0.?1.:1.));al=max(al,E);O=vec4(col*al,al);}`;
let gl,P1,P2,cv;
function init(W,Hh){cv=document.createElement('canvas');cv.width=W;cv.height=Hh;gl=cv.getContext('webgl2',{preserveDrawingBuffer:true,premultipliedAlpha:true,antialias:false});gl.getExtension('EXT_color_buffer_float');const mk=fs=>{const p=gl.createProgram();[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,fs]].forEach(([t,s])=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)});gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p};P1=mk(FS1);P2=mk(FS2)}
// 장면: hands, tubes [{pts,r,m}], tools
function render(sc,W=1000,Hh=900,vw=20,outl=2.6){if(!cv||cv.width!=W||cv.height!=Hh)init(W,Hh);const D=[],push=a=>{for(let i=0;i<a.length;i+=4)D.push(a.slice(i,i+4))},hP=[],hQ=[];
 sc.hands.forEach(H=>{const p0=D.length;H.palm.forEach(push);const f0=D.length;H.f.forEach(F=>{F.seg.forEach(push);F.pad.forEach(push)});H.th.seg.forEach(push);H.th.pad.forEach(push);for(let i=0;i<6;i++)D.push([0,0,0,0]);const n0=D.length;H.nail.forEach(push);const c0=D.length;H.cr.forEach(push);const l0=D.length;D.push([H.ln.length,0,0,0]);H.ln.forEach(push);hP.push([p0,H.palm.length,f0,n0]);hQ.push([c0,H.cr.length,l0,0]);D.push([...H.pf,0])});
 while(hP.length<2){hP.push([0,0,0,0]);hQ.push([0,0,0,0])}
 const t0=D.length;let nT=0;sc.tubes.forEach(t=>{let s=0;for(let i=0;i+1<t.pts.length;i++){const a=t.pts[i],b=t.pts[i+1],l=V.l(V.s(b,a));if(l<1e-4)continue;const r=j=>Array.isArray(t.r)?t.r[j]:t.r;D.push([...a.slice(0,3),r(i)],[...b.slice(0,3),r(i+1)],[t.m,s,s+l,0]);s+=l;nT++}});hQ[0][3]=t0;
 const Hn=Math.ceil(D.length/512)||1,F=new Float32Array(512*Hn*4);D.forEach((v,i)=>F.set(v,i*4));const tx=gl.createTexture();const T2=(t,w,h,d)=>{gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,w,h,0,gl.RGBA,gl.FLOAT,d);[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.NEAREST));return t};
 T2(tx,512,Hn,F);const ga=T2(gl.createTexture(),W,Hh,null),gb=T2(gl.createTexture(),W,Hh,null),fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,ga,0);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT1,gl.TEXTURE_2D,gb,0);gl.drawBuffers([gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1]);
 const set=P=>{gl.useProgram(P);const u=n=>gl.getUniformLocation(P,n);gl.uniform1i(u('U'),0);gl.uniform1i(u('nH'),sc.hands.length);gl.uniform1i(u('nT'),nT);gl.uniform4iv(u('hP'),hP.flat());gl.uniform4iv(u('hQ'),hQ.flat());gl.uniform3f(u('view'),vw,vw*Hh/W,0);gl.uniform2f(u('res'),W,Hh);gl.uniform1i(u('GA'),1);gl.uniform1i(u('GB'),2);gl.uniform1f(u('px'),outl)};
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tx);gl.viewport(0,0,W,Hh);set(P1);gl.enable(gl.SCISSOR_TEST);const S=100;for(let y=0;y<Hh;y+=S)for(let x=0;x<W;x+=S){gl.scissor(x,y,S,S);gl.drawArrays(gl.TRIANGLES,0,3);gl.finish()}gl.disable(gl.SCISSOR_TEST);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,ga);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,gb);set(P2);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);gl.finish();[tx,ga,gb].forEach(t=>gl.deleteTexture(t));gl.deleteFramebuffer(fb);return cv.toDataURL('image/png')}

// ---- 장면 도우미
const VW=25,PX=340/VW,W2=(x,y,z=0)=>[(x-170)/PX,(145-y)/PX,z],P2D=p=>[170+p[0]*PX,145-p[1]*PX].map(v=>+v.toFixed(1));
const YR=.27;
// 손가락 마디 둘레의 한 점: 손가락 i(4=엄지), 마디 k, 위치 t, 바깥쪽 방향 d
const on=(H,i,k,t,d,e=0)=>{const F=i==4?H.th:H.f[i],a=F.J[k],b=F.J[k+1],x=V.n(V.s(b,a)),r=F.r[k]+(F.r[k+1]-F.r[k])*t,q=V.n(V.s(d,V.m(x,V.d(d,x))));return V.a(V.mix(a,b,t),V.m(q,r+YR*.8+e))};
const crv=(P,n=7)=>{const O=[];for(let i=0;i+1<P.length;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t;O.push([0,1,2].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(3*b[k]-a[k]-3*c[k]+d[k])*t3)))}}O.push(P.at(-1));return O};
const Yn=(P,m=101,r=YR,n=7)=>({pts:crv(P,n),r,m});
const X=[1,0,0],XM=[-1,0,0],Zp=[0,0,1],ZM=[0,0,-1],YU=[0,1,0];
// 실뭉치: 감긴 실 여러 겹
const ballT=(c,R=1.6)=>{const T=[{pts:[c,V.a(c,[0,0,.01])],r:R*.95,m:101}],ring=(f,o,R)=>{const r=Math.sqrt(R*R-o*o),P=[];for(let i=0;i<=20;i++){const t=i/20*Math.PI*2;P.push(V.a(c,f([Math.cos(t)*r,o,Math.sin(t)*r])))}T.push({pts:P,r:YR,m:101})};const f=rotM(20,0,28),g=rotM(25,0,-52);for(const o of[-1.2,-.72,-.24,.24,.72,1.2])ring(f,o,R);for(const o of[-.55,-.05,.45])ring(g,o,R+.3);return T};
const ndl=(tip,dir,l=26,r=.34)=>{const d=V.n(dir);return{pts:[tip,V.a(tip,V.m(d,.5)),V.a(tip,V.m(d,2)),V.a(tip,V.m(d,l))],r:[.06,.17,r,r],m:103}};
// 바늘을 한 바퀴 감은 고리. c 바늘 위 자리, d 바늘 방향, 아래에서 열려 두 가닥이 나간다
const hook=(tip,dir,dn=[0,-1,0],k=1)=>{const d=V.n(dir),u=V.n(V.s(dn,V.m(d,V.d(dn,d)))),q=(a,b)=>V.a(tip,V.a(V.m(d,a*k),V.m(u,b*k)));return[{pts:[q(1.75,-.02),q(3.2,0),q(9.5,0)],r:[.2*k,.34*k,.34*k],m:103},{pts:[q(1.75,-.03),q(1,-.05),q(.35,.06)],r:[.2*k,.25*k,.38*k],m:103},{pts:[q(.35,.12),q(.7,.32),q(1.05,.38)],r:[.33*k,.2*k,.1*k],m:103},{pts:[q(9.5,0),q(9.9,0),q(30,0)],r:[.36*k,.56*k,.56*k],m:104}]};
const chain=(c,al,ac,n,k=1)=>Array.from({length:n},(_,i)=>{const o=V.a(c,V.m(al,i*1.02*k)),z=V.x(ac,al),P=[];for(let j=0;j<=18;j++){const t=j/18*Math.PI*2;P.push(V.a(V.a(V.a(o,V.m(al,-Math.cos(t)*.86*k)),V.m(ac,Math.sin(t)*.5*k*(1+.25*Math.cos(t)))),V.m(z,.3*k*Math.cos(t)*(i%2?1:1))))}return{pts:P,r:.21*k,m:102}});
// 손가락 끝 살의 자리
const pad=(H,i)=>{const F=i==4?H.th:H.f[i],r=F.r[3];return V.a(V.a(F.J[3],V.m(F.d[2],-.1)),V.m(F.n[2],r*.95))};
// 손끝이 정한 자리에 닿도록 관절을 찾는다
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const LIM=[[-14,14],[-5,95],[0,110],[-5,70]],TLM=[[5,75],[0,75],[-60,90],[-10,60],[-20,75]];
// pz: 엄지와 가운뎃손가락이 서로 마주 닿는다 (자리는 안 정함)
function solve(o,tg,w={},N=16000){sd=7;const g=q=>{const H=hand(q);let c=0;if(w.pz){const a=pad(H,4),b=pad(H,1);c+=30*(V.l(V.s(a,b))-w.pz)**2+4*(1+V.d(H.th.n[2],H.f[1].n[2]))+(w.at?3*V.l(V.s(V.mix(a,b,.5),H.T(w.at)))**2:0)}for(const i in tg){const t=tg[i];if(!t)continue;c+=30*V.l(V.s(pad(H,+i),t.p||t))**2;if(t.n){const F=i==4?H.th:H.f[i];c+=(t.w||2)*(1-V.d(F.n[2],V.n(t.n)))}}for(const i in tg)if(i<4){const f=q.f[i];c+=((f[3]-f[2]*.55)/30)**2*.3+((f[0]-o.f[i][0])/8)**2*.2}else q.th.forEach((v,k)=>c+=((v-o.th[k])/60)**2*.3);return c};
 let b=JSON.parse(JSON.stringify(o)),cb=g(b);for(let n=0;n<N;n++){const q=JSON.parse(JSON.stringify(b)),T=45*(1-n/N)**2+.5;for(const i in tg){const a=i==4?q.th:q.f[i],L=i==4?TLM:LIM;a.forEach((v,k)=>{if(rnd()<.6)a[k]=Math.min(L[k][1],Math.max(L[k][0],v+(rnd()-.5)*T*2))})}const c=g(q);if(c<cb){b=q;cb=c}}b.cost=+cb.toFixed(2);return b}
const f1=a=>a.map(v=>v.map(x=>Math.round(x)));
