# 抱到你了 · PolarHug

白熊会接住刚才说话的那只猫。换成灰白猫再发一句，前一条里的绒帽猫还在原处。

<p align="center"><img src="cats.png" width="330" alt="白熊接住绒帽猫、灰白猫和黑猫。黑猫踩出一颗星，打起瞌睡，又跳去扑光点。"></p>

**[下载 Swift 示例与原画帧](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.8.0/polar-hug-swift.zip)**　·　[小鹿喫茶完整主题与网页试聊](https://github.com/wynsyl1014/chat-bonbon/tree/main/themes/deer-kissaten)

## 在 Mac 上试一试

安装 Xcode，解压后在含有 Package.swift 的目录运行以下命令，也可以用 Xcode 打开 Package.swift，选择 HugDemo 和 My Mac 运行。

```sh
swift run HugDemo
```

点动物饼干挑一只猫，输入文字，点情书邮票。爪印曲奇里能让白熊再抱一次。打开「定格」或系统的「减少动态效果」会停在每种动作的代表帧。

## 用在自己的 SwiftUI 页面

Swift 工具链 5.9 起，支持 iOS 16 和 macOS 13 起的系统。整个文件夹是一个本地 Swift 包，图页随包加载，无外部依赖。在 Xcode 添加本地包，给 App 目标选 PolarHug 产品。在页面里放 `HugSample()` 可以试完整的小样。只想放一问一答，试试下面这段。

```swift
import SwiftUI
import PolarHug

struct Downstairs: View {
    private let question = Line("扑！", .cat(.stars))

    var body: some View {
        VStack(spacing: 4) {
            HugBubble(question)
                .frame(maxWidth: .infinity, alignment: .trailing)
            HugBubble(.reply("抱到你了。", to: [question]))
                .frame(maxWidth: .infinity, alignment: .leading)
        }
    }
}
```

- [Pose.swift](Sources/PolarHug/Pose.swift) 定义了猫的五个动作和白熊的偷瞄、呵欠、拥抱。把按时间从早到晚排列的对话交给 `Line.reply`，它会找到最近一只猫。没有猫时，白熊先探头。把返回值存进消息列表，每条拥抱就能保留自己的猫。
- [Artwork.swift](Sources/PolarHug/Artwork.swift) 读取 110 张透明图页，每页 7 × 2 帧。原画每秒 25 帧，绒帽猫每 1.12 秒走完一轮，其他动作每轮 6.72 秒。黑猫的光点、星星、睡泡在每帧右侧单独取出。
- [HugBubble.swift](Sources/PolarHug/HugBubble.swift) 只让背景跟着时钟换帧，正文自然换行。预留的边距给了脸、尾巴、脚和扑进来的小猫。
- [HugSample.swift](Sources/PolarHug/HugSample.swift) 演示选猫、试发、回复和定格。示例用本地对白和小鹿喫茶的四件控件。完整壁纸与其余控件在主题包里。

运行 `swift test` 检查动作图页和连续换猫。可免费自用、学习和修改，原版和改版均请勿商用或转卖。
