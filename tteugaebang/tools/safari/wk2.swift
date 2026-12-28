import Cocoa
import WebKit
// 사파리 엔진으로 아이폰 크기 화면을 띄워 찍는다: 이름 폭 높이 어둡게(0/1) 자바스크립트
let a=CommandLine.arguments,w=Double(a[2])!,h=Double(a[3])!,dark=a[4]=="1",js=a[5]
let app=NSApplication.shared;app.setActivationPolicy(.accessory)
class D:NSObject,WKNavigationDelegate{
 func webView(_ v:WKWebView,didFinish n:WKNavigation!){DispatchQueue.main.asyncAfter(deadline:.now()+3){
  v.callAsyncJavaScript(try! String(contentsOfFile:js,encoding:.utf8),arguments:[:],in:nil,in:.page){r in switch r{case .success(let x):print(a[1],x ?? "-");case .failure(let e):print(a[1],"오류",(e as NSError).userInfo)};exit(0)}}}
 func webView(_ v:WKWebView,didFail n:WKNavigation!,withError e:Error){print(e);exit(1)}}
let c=WKWebViewConfiguration();c.websiteDataStore = .nonPersistent()
c.userContentController.addUserScript(WKUserScript(source:"Object.defineProperty(navigator,'standalone',{get:()=>true})",injectionTime:.atDocumentStart,forMainFrameOnly:true))
let v=WKWebView(frame:NSRect(x:0,y:0,width:w,height:h),configuration:c),d=D();v.navigationDelegate=d
v.customUserAgent="Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148"
let win=NSWindow(contentRect:NSRect(x:-3000,y:0,width:w,height:h),styleMask:.borderless,backing:.buffered,defer:false)
win.appearance=NSAppearance(named:dark ? .darkAqua : .aqua);win.contentView=v;win.orderBack(nil)
v.load(URLRequest(url:URL(string:a[6])!));DispatchQueue.main.asyncAfter(deadline:.now()+100){print("시간 넘음");exit(1)};app.run()
