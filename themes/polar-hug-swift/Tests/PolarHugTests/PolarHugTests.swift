import XCTest
@testable import PolarHug

final class PolarHugTests: XCTestCase {
    func testLastCatBelongsToThatReply() {
        var lines = [Line.reply("谁在门口？", to: [])]
        XCTAssertEqual(lines[0].pose, .peek)
        for cat in Kitten.allCases {
            lines.append(Line("扑！", .cat(cat)))
            lines.append(Line("啊呜。", .yawn))
            lines.append(.reply("接住。", to: lines))
        }
        XCTAssertEqual(lines.compactMap { line -> Kitten? in
            if case .hug(let cat) = line.pose { return cat }
            return nil
        }, Kitten.allCases)
    }

    func testAllFrames() async {
        await MainActor.run {
            let poses = Kitten.allCases.map(Pose.cat) + [.peek, .yawn, .hug(.grey), .hug(.snow), .hug(.stars)]
            for pose in poses {
                for i in 0..<pose.frameCount {
                    let frame = Artwork.frame(pose, i)
                    XCTAssertEqual(frame.body.width, 304)
                    XCTAssertEqual(frame.body.height, 192)
                    XCTAssertEqual(frame.accent?.width, pose.dark ? 120 : nil)
                }
                XCTAssertEqual(pose.frame(seconds: Double(pose.frameCount) / 25, still: false), 0)
                XCTAssertEqual(pose.frame(seconds: 0, still: true), pose.frame(seconds: 9, still: true))
            }
            for name in ["title", "more", "stickers", "send"] {
                XCTAssertGreaterThan(Artwork.image(name, in: "Shop").width, 0)
            }
        }
    }
}
