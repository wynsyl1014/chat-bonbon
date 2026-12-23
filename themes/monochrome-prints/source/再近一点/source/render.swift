// macOS: swift render.swift output/svg output/png
// 以每个独立 SVG 的像素尺寸生成透明 PNG，保持源目录的相对层级。
import Cocoa
import WebKit
import Foundation

struct Artwork {
    let svg, png: URL
    let width, height: Int
    init(_ source: URL, _ target: URL) throws {
        svg = source
        png = target
        let root = try XMLDocument(contentsOf:source, options: []).rootElement()
        guard let w = Int(root?.attribute(forName:"width")?.stringValue ?? ""),
              let h = Int(root?.attribute(forName:"height")?.stringValue ?? "") else {
            fatalError("SVG 需要整数 width 和 height · \(source.lastPathComponent)")
        }
        width = w
        height = h
    }
}
let args = CommandLine.arguments
guard args.count == 3 else { fatalError("swift render.swift 输入目录 输出目录") }
let input = URL(fileURLWithPath: args[1], isDirectory: true).standardizedFileURL.resolvingSymlinksInPath()
let output = URL(fileURLWithPath: args[2], isDirectory: true).standardizedFileURL
let fm = FileManager.default
var jobs = [Artwork]()
for case let rel as String in fm.enumerator(atPath:input.path)! where rel.hasSuffix(".svg") {
    let file = input.appendingPathComponent(rel)
    let target = output.appendingPathComponent(rel).deletingPathExtension().appendingPathExtension("png")
    try fm.createDirectory(at:target.deletingLastPathComponent(), withIntermediateDirectories:true)
    jobs.append(try Artwork(file,target))
}
guard !jobs.isEmpty else { fatalError("输入目录中找不到 SVG") }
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
