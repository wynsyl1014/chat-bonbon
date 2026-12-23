import Cocoa
import WebKit

// 与糖果盒的聊天样张同为 390 × 844 点，按三倍大小导出。
let root = URL(fileURLWithPath: CommandLine.arguments[1])
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let rect = NSRect(x: 0, y: 0, width: 390, height: 844)
let window = NSWindow(contentRect: rect, styleMask: .borderless, backing: .buffered, defer: false)
let web = WKWebView(frame: rect)
window.contentView = web

final class Preview: NSObject, WKNavigationDelegate {
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        let ready = """
            await document.fonts.ready
            await new Promise(r => setTimeout(r, 260))
            return document.querySelectorAll('.bubble .edge path').length > 0
            """
        webView.callAsyncJavaScript(ready, arguments: [:], in: nil, in: .page) { result in
            guard (try? result.get() as? Bool) == true else { fatalError("聊天气泡尚未画好") }
            let config = WKSnapshotConfiguration()
            config.snapshotWidth = 1170
            webView.takeSnapshot(with: config) { image, error in
                guard let tiff = image?.tiffRepresentation,
                      let bitmap = NSBitmapImageRep(data: tiff),
                      bitmap.pixelsWide == 1170, bitmap.pixelsHigh == 2532,
                      let png = bitmap.representation(using: .png, properties: [:]) else {
                    fatalError("未能导出聊天样张 · \(String(describing: error))")
                }
                do { try png.write(to: root.appendingPathComponent("chat-preview.png")) }
                catch { fatalError(error.localizedDescription) }
                exit(0)
            }
        }
    }
}
let preview = Preview()
web.navigationDelegate = preview
web.loadFileURL(root.appendingPathComponent("index.html"), allowingReadAccessTo: root)
app.run()
