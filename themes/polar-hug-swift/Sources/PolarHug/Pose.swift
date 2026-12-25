import Foundation

public enum Kitten: String, CaseIterable, Sendable {
    case snow, grey, light, stars, sleep

    public var name: String {
        switch self {
        case .snow: return "绒帽猫 · 散步"
        case .grey: return "灰白猫 · 拍尾巴"
        case .light: return "黑猫 · 扑光点"
        case .stars: return "黑猫 · 踩星星"
        case .sleep: return "黑猫 · 打瞌睡"
        }
    }

    var isBlack: Bool { self != .snow && self != .grey }
}

public enum Pose: Equatable, Sendable {
    case cat(Kitten), peek, yawn, hug(Kitten)

    public var isCat: Bool {
        if case .cat = self { return true }
        return false
    }

    var clip: String {
        switch self {
        case .cat(let cat): return cat.rawValue
        case .peek: return "peek"
        case .yawn: return "yawn"
        case .hug(let cat): return "hug-" + (cat.isBlack ? "black" : cat.rawValue)
        }
    }

    var dark: Bool {
        if case .cat(let cat) = self { return cat.isBlack }
        return false
    }

    var frameCount: Int { self == .cat(.snow) ? 28 : 168 }

    func frame(seconds: TimeInterval, still: Bool) -> Int {
        if still {
            switch self {
            case .hug: return 84
            case .peek: return 32
            case .yawn: return 110
            case .cat(.snow): return 5
            case .cat: return 76
            }
        }
        return Int(max(0, seconds) * 25) % frameCount
    }

    // 额外一栏单独印了光点、星星和睡泡。星星跟脚走，睡泡跟脸走。
    func accentOffset(frame: Int, height: CGFloat) -> CGFloat {
        let change = height - 40
        if self == .cat(.stars) { return change }
        guard self == .cat(.light) else { return 0 }
        let t = CGFloat(frame) * 7.2 / 168
        func ease(_ a: CGFloat, _ b: CGFloat) -> CGFloat {
            let x = min(1, max(0, (t - a) / (b - a)))
            return x * x * (3 - 2 * x)
        }
        return change * (ease(0.52, 2.33) - ease(3.87, 4.98))
    }
}

public struct Line: Identifiable, Sendable {
    public let id = UUID()
    public let text: String
    public let pose: Pose

    public init(_ text: String, _ pose: Pose) {
        self.text = text
        self.pose = pose
    }

    /// 在收件时把猫记在这条回复上。以后换猫，前面的拥抱依然属于当时的那只。
    public static func reply(_ text: String, to history: [Line]) -> Line {
        for line in history.reversed() {
            if case .cat(let kitten) = line.pose { return Line(text, .hug(kitten)) }
        }
        return Line(text, .peek)
    }
}
