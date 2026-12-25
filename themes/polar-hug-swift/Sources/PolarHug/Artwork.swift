import SwiftUI
import ImageIO

// 一页 7 × 2 帧。同一动作的多条消息共享已解码的图页。
@MainActor
enum Artwork {
    static let pages: NSCache<NSString, CGImage> = {
        let cache = NSCache<NSString, CGImage>()
        cache.totalCostLimit = 40 * 1024 * 1024
        return cache
    }()

    static func image(_ file: String, in directory: String) -> CGImage {
        let key = (directory + "/" + file) as NSString
        if let image = pages.object(forKey: key) { return image }
        guard let url = Bundle.module.url(forResource: file, withExtension: "png", subdirectory: directory),
              let source = CGImageSourceCreateWithURL(url as CFURL, nil),
              let image = CGImageSourceCreateImageAtIndex(source, 0, [
                  kCGImageSourceShouldCacheImmediately: true
              ] as CFDictionary) else { preconditionFailure("缺少图页 \(key)") }
        pages.setObject(image, forKey: key, cost: image.bytesPerRow * image.height)
        return image
    }

    static func frame(_ pose: Pose, _ index: Int) -> (body: CGImage, accent: CGImage?) {
        let page = image("\(pose.clip)-\(index / 14)", in: "Frames")
        let width = page.width / 7
        let x = index % 7 * width
        let y = index % 14 / 7 * 192
        let body = page.cropping(to: CGRect(x: x, y: y, width: 304, height: 192))!
        let accent = pose.dark ? page.cropping(to: CGRect(x: x + 304, y: y, width: 120, height: 192)) : nil
        return (body, accent)
    }
}
