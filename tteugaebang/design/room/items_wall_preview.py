# 확인판: python3 items_wall_preview.py <앱 폴더> [cells|final] [첫번호 끝번호]
import sys,os,re,mimetypes
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__));APP=sys.argv[1];M=sys.argv[2];src=open(H+'/room_b_preview.py').read();JS=src.split('JS=r"""')[1].split('"""')[0]
CELL=r"""window.CK=(x,y,w,h)=>{let s=RMB.h.P(RMB.h.q(x,y,x+w,y+h),'#FFF3E4'),a='',n=w/8;for(let j=0;j*n<h;j++)for(let i=0;i<8;i++)if((i+j)%2)a+=RMB.h.q(x+i*n,y+j*n,x+i*n+n,y+j*n+n);return s+RMB.h.P(a,'#5E8F86')};
window.zCell=async(s,rug,bg,t,w)=>{const vb=rug?[-110,-88,220,110]:[-52,-52,104,104],c=await bake(V(vb.join(' '),s),w*2*(rug?1.6:1),w*2*(rug?0.8:1));c.style.width=w*(rug?1.6:1)+'px';c.style.background=bg;add(c,t)};
window.zList=()=>[...Array(24)].map((_,i)=>['w',40+i]).concat([...Array(8)].map((_,i)=>['f',82+i])).filter(([k,i])=>RMB.item[k][i])"""
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome')
    try:
        g=b.new_context(viewport=dict(width=1200,height=900),device_scale_factor=2 if M=='final' else 1,service_workers='block').new_page()
        def serve(r):
            u=r.request.url
            if u.startswith('http://t.local/'):
                f=os.path.join(APP,u.split('?')[0][15:] or'index.html')
                if os.path.isfile(f):return r.fulfill(body=open(f,'rb').read(),content_type=mimetypes.guess_type(f)[0] or'application/octet-stream')
                return r.fulfill(status=404,body='')
            return r.abort()
        g.route('**/*',serve);g.goto('http://t.local/index.html');g.wait_for_timeout(1200);g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
        for f in('room_b.js','items_wall.js'):g.add_script_tag(path=H+'/'+f)
        g.evaluate(JS);g.evaluate('()=>{'+CELL+'}')
        A=g.evaluate("()=>zList().map(([k,i])=>[i+' '+RMB.item[k][i].n,RMB.item[k][i].s(),RMB.item[k][i].s(RMB.tint('#5E8F6A'),RMB.item[k][i].pat?CK:0)])")
        T=''.join(a+c for _,a,c in A);print('태그',set(re.findall(r'<(\w+)',T)),'나쁜 값',len(re.findall('NaN|undefined|Infinity|matrix|null',T)),'.5꼴',len(re.findall(r'(?<![0-9])\.[0-9]',T)));print('그림 글자',{n:len(a) for n,a,_ in A})
        if M=='cells':
            a,z=int(sys.argv[3]),int(sys.argv[4]);g.evaluate("()=>{show('');Z.style.maxWidth='1500px'}")
            g.evaluate("async([a,z])=>{for(const[k,i]of zList())if(+i>=a&&+i<=z){const o=RMB.item[k][i];await zCell(o.s(),k=='f',k=='f'?'#EBC8AE':'#F9E3D7',i+' '+o.n,k=='f'?300:230)}for(const[k,i]of zList())if(+i>=a&&+i<=z){const o=RMB.item[k][i];await zCell(o.s(RMB.tint('#7E6AA8'),o.pat?CK:0),k=='f',k=='f'?'#EBC8AE':'#F9E3D7','',k=='f'?140:62)}}",[a,z]);g.locator('#Z').screenshot(path=os.environ['OUT'])
        else:
            g.evaluate("()=>{show('');Z.style.maxWidth='1500px'}");g.evaluate("async()=>{for(const[k,i]of zList()){const o=RMB.item[k][i];await zCell(o.s(),k=='f',k=='f'?'#EBC8AE':'#F9E3D7',i+' '+o.n,k=='f'?205:165)}}");g.locator('#Z').screenshot(path=H+'/items_wall.png')
            g.evaluate("()=>{show('');Z.style.maxWidth='1900px'}");g.evaluate("async()=>{for(const[k,i]of zList())for(const c of['#5E8F6A','#7E6AA8','#F2E3C4']){const o=RMB.item[k][i];await zCell(o.s(RMB.tint(c),o.pat&&c=='#7E6AA8'?CK:0),k=='f',k=='f'?'#EBC8AE':'#F9E3D7',i+' '+o.n,k=='f'?118:105)}}");g.locator('#Z').screenshot(path=H+'/items_wall_col.png')
            g.evaluate("()=>show('')")
            g.evaluate(r"""async()=>{const pr=(k,i,x,y,c,t)=>['x',k,i,x,y,c,t];
             const mk=async(rs,o,t)=>{const keep=[];for(const[k,i,c,pt]of rs){const it=RMB.item[k][i];keep.push([k,i,it]);RMB.item[k][i]={...it,s:it.s(c?RMB.tint(c):null,pt?CK:0)}}const c=await room(430,o);for(const[k,i,it]of keep)RMB.item[k][i]=it;add(c,t)};const me=DOOS[0][0],F=[['f',14,60,246],['f',2,214,226],['f',3,262,330]];
             await mk([['w',42],['w',40],['w',53],['f',82]],{items:[['w',53,160,24],['w',40,112,82],['w',42,196,92],['f',82,160,356],...F],heroes:[[me,166,340]]},'');
             await mk([['w',62,'#5E8F6A'],['w',46],['w',47],['w',58],['f',84]],{wp:2,items:[['w',58,120,26],['w',62,110,100],['w',46,180,92],['w',47,226,96],['f',84,160,356],['f',10,64,240],['f',2,214,226]],heroes:[[DOOS[4][0],166,340]]},'');
             await mk([['w',57],['w',63,'#7E6AA8',1],['w',52],['f',83]],{wp:1,night:0,items:[['w',52,150,24],['w',57,112,98],['w',63,200,98],['f',83,160,356],['f',7,64,240],['f',12,216,236]],heroes:[[DOOS[11][0],166,340]]},'')}""")
            g.locator('#Z').screenshot(path=H+'/items_wall_room.png')
    finally:b.close()
