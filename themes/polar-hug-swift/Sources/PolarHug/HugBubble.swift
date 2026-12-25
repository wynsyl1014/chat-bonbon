import SwiftUI

/// 正文决定气泡大小。时钟只更新背后的原画。
@MainActor
public struct HugBubble: View {
    let line: Line
    let paused: Bool
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.scenePhase) private var scenePhase
    @State private var started = Date()

    public init(_ line: Line, paused: Bool = false) {
        self.line = line
        self.paused = paused
    }

    public var body: some View {
        let pose = line.pose
        let still = reduceMotion || paused || scenePhase != .active
        Text(verbatim: line.text)
            .font(.system(size: 14))
            .foregroundStyle(pose.dark ? .white : Color(red: 0.28, green: 0.33, blue: 0.4))
            .lineSpacing(3)
            .padding(.leading, pose.dark ? 21 : 12)
            .padding(.trailing, pose.isCat ? 12 : 39)
            .padding(.vertical, 4)
            .frame(minWidth: pose.isCat ? 56 : 66, minHeight: 27, alignment: .leading)
            .fixedSize(horizontal: false, vertical: true)
            .background {
                TimelineView(.animation(minimumInterval: 1.0 / 25, paused: still)) { tick in
                    GeometryReader { proxy in
                        BubbleArt(pose: pose, size: proxy.size,
                                  frame: pose.frame(seconds: tick.date.timeIntervalSince(started), still: still))
                    }
                }
                .allowsHitTesting(false)
            }
            .padding(.top, pose.isCat ? 19 : 32)
            .padding(.bottom, pose.isCat ? 14 : 4)
            .padding(.leading, pose.dark ? 28 : 12)
            .padding(.trailing, pose.isCat ? 13 : 26)
    }
}

@MainActor
struct BubbleArt: View {
    let pose: Pose
    let size: CGSize
    let frame: Int

    var body: some View {
        let art = Artwork.frame(pose, frame)
        // 80 × 40 点的身体，外接左 32、右 40、上 34、下 22 点透明区。
        // 头、尾巴、脚和小猫留在四角，中央随正文拉伸。
        let caps = EdgeInsets(top: 48, leading: pose.isCat ? 62 : 50,
                              bottom: 32, trailing: pose.isCat ? 62 : 78)
        Image(decorative: art.body, scale: 2)
            .resizable(capInsets: caps)
            .frame(width: size.width + 72, height: size.height + 56)
            .overlay(alignment: .topLeading) {
                if let accent = art.accent {
                    Image(decorative: accent, scale: 2)
                        .offset(y: pose.accentOffset(frame: frame, height: size.height))
                }
            }
            .offset(x: -32, y: -34)
    }
}
