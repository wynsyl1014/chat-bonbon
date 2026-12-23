import Cocoa
import WebKit

// 只渲染本套独立 SVG。离屏窗口保留滤镜、字体与透明底。
struct Artwork: Decodable {
    let svg, png: URL
    let width, height: Int
}

let jobs = try JSONDecoder().decode([Artwork].self, from: FileHandle.standardInput.readDataToEndOfFile())
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let window = NSWindow(contentRect: .zero, styleMask: .borderless, backing: .buffered, defer: false)
let canvas = WKWebView()
canvas.setValue(false, forKey: "drawsBackground")
window.isOpaque = false
window.backgroundColor = .clear
window.contentView = canvas

final class Exporter: NSObject, WKNavigationDelegate {
    var pending = jobs[...]
    func next() {
        guard let job = pending.first else { exit(0) }
        let size = NSSize(width: job.width, height: job.height)
        window.setContentSize(size)
        canvas.frame = NSRect(origin: .zero, size: size)
        canvas.loadFileURL(job.svg, allowingReadAccessTo: job.svg.deletingLastPathComponent())
    }
    func webView(_ view: WKWebView, didFinish navigation: WKNavigation!) {
        let job = pending.removeFirst()
        let config = WKSnapshotConfiguration()
        config.snapshotWidth = NSNumber(value: job.width)
        view.takeSnapshot(with: config) { image, error in
            guard let tiff = image?.tiffRepresentation,
                  let bitmap = NSBitmapImageRep(data: tiff),
                  bitmap.pixelsWide == job.width, bitmap.pixelsHigh == job.height,
                  let png = bitmap.representation(using: .png, properties: [:]) else {
                fatalError("未能导出 \(job.svg) · \(String(describing: error))")
            }
            do { try png.write(to: job.png) } catch { fatalError(error.localizedDescription) }
            self.next()
        }
    }
}
let exporter = Exporter()
canvas.navigationDelegate = exporter
exporter.next()
app.run()
