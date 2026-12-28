import Cocoa
import WebKit
// 사파리 엔진으로 아이폰 크기 화면을 띄워 찍는다: 이름 폭 높이 어둡게(0/1) 자바스크립트
let a=CommandLine.arguments,w=Double(a[2])!,h=Double(a[3])!,dark=a[4]=="1",js=a[5]
let app=NSApplication.shared;app.setActivationPolicy(.accessory)
class D:NSObject,WKNavigationDelegate{
 func webView(_ v:WKWebView,didFinish n:WKNavigation!){DispatchQueue.main.asyncAfter(deadline:.now()+3){
  v.evaluateJavaScript(js){r,e in print(a[1],r ?? "-",e?.localizedDescription ?? "");DispatchQueue.main.asyncAfter(deadline:.now()+2.5){
   v.evaluateJavaScript("JSON.stringify([matchMedia('(prefers-color-scheme:dark)').matches,document.documentElement.className,getComputedStyle(document.body).backgroundColor,innerWidth])"){r,_ in print(a[1],r ?? "-")
    v.takeSnapshot(with:nil){i,e in if let i=i,let t=i.tiffRepresentation,let b=NSBitmapImageRep(data:t){try? b.representation(using:.png,properties:[:])!.write(to:URL(fileURLWithPath:a[1]+".png"))}else{print("못 찍음",e as Any)};exit(0)}}}}}}
 func webView(_ v:WKWebView,didFail n:WKNavigation!,withError e:Error){print(e);exit(1)}}
let c=WKWebViewConfiguration();c.websiteDataStore = .nonPersistent()
c.userContentController.addUserScript(WKUserScript(source:"Object.defineProperty(navigator,'standalone',{get:()=>true})",injectionTime:.atDocumentStart,forMainFrameOnly:true))
let v=WKWebView(frame:NSRect(x:0,y:0,width:w,height:h),configuration:c),d=D();v.navigationDelegate=d
v.customUserAgent="Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148"
let win=NSWindow(contentRect:NSRect(x:-3000,y:0,width:w,height:h),styleMask:.borderless,backing:.buffered,defer:false)
win.appearance=NSAppearance(named:dark ? .darkAqua : .aqua);win.contentView=v;win.orderBack(nil)
v.load(URLRequest(url:URL(string:a[6])!));DispatchQueue.main.asyncAfter(deadline:.now()+30){print("시간 넘음");exit(1)};app.run()
