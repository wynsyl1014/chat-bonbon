import SwiftUI

@MainActor
public struct HugSample: View {
    @State private var cat = Kitten.snow
    @State private var draft = ""
    @State private var still = false
    @State private var lines = [
        Line("你往上看！", .cat(.snow)),
        Line("电线上那两只麻雀？", .peek),
        Line("再往上，一顶蓝帽子。", .cat(.snow)),
        Line("我在楼下等你呀。", .yawn),
        Line("我下楼啦！", .cat(.snow)),
        Line("抱到你了。", .hug(.snow))
    ]

    public init() {}

    private func icon(_ name: String, _ label: String) -> some View {
        Image(decorative: Artwork.image(name, in: "Shop"), scale: 3)
            .resizable().scaledToFit().frame(width: 40, height: 40)
            .accessibilityLabel(label)
    }

    public var body: some View {
        VStack(spacing: 6) {
            Image(decorative: Artwork.image("title", in: "Shop"), scale: 3)
                .resizable().frame(width: 184, height: 44)
                .overlay {
                    Text("小鹿喫茶").font(.system(size: 15, weight: .semibold))
                        .foregroundStyle(.brown).offset(y: 4)
                }
            ScrollViewReader { reader in
                ScrollView {
                    LazyVStack(spacing: 4) {
                        ForEach(lines) { line in
                            HugBubble(line, paused: still)
                                .frame(maxWidth: .infinity, alignment: line.pose.isCat ? .trailing : .leading)
                                .id(line.id)
                        }
                    }
                    .padding(.horizontal, 10)
                }
                .onChange(of: lines.last?.id) { last in
                    if let last { reader.scrollTo(last, anchor: .bottom) }
                }
            }
            HStack {
                Menu {
                    Picker("下一只猫", selection: $cat) {
                        ForEach(Kitten.allCases, id: \.self) { Text($0.name) }
                    }
                } label: {
                    HStack {
                        icon("stickers", "挑猫")
                        Text(cat.name)
                    }
                }
                .fixedSize()
                Spacer()
                Toggle("定格", isOn: $still).toggleStyle(.switch)
            }
            .font(.system(size: 12))
            HStack(spacing: 6) {
                Menu {
                    Button("再抱一次") { lines.append(.reply("再抱一次。", to: lines)) }
                        .disabled(lines.isEmpty)
                    Button("开始新对话") { lines.removeAll() }
                } label: { icon("more", "更多") }
                .fixedSize()
                TextField("写给白熊…", text: $draft, axis: .vertical)
                    .lineLimit(1...4).textFieldStyle(.plain)
                    .font(.system(size: 15)).padding(10).background(.white, in: RoundedRectangle(cornerRadius: 17))
                Button(action: send) { icon("send", "发送") }
                    .keyboardShortcut(.return, modifiers: .command)
                    .disabled(draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
            }
            .buttonStyle(.plain)
        }
        .padding(12)
        .background(LinearGradient(colors: [Color(red: 0.7, green: 0.85, blue: 0.97),
                                           Color(red: 0.99, green: 0.96, blue: 0.9)],
                                   startPoint: .top, endPoint: .bottom))
        .environment(\.colorScheme, .light)
    }

    private func send() {
        lines.append(Line(draft.trimmingCharacters(in: .whitespacesAndNewlines), .cat(cat)))
        let answer: String
        switch cat {
        case .snow: answer = "帽子上的绒球也一起抱住啦。"
        case .grey: answer = "嗯，尾巴还在生气。"
        case .light, .stars, .sleep: answer = "哎，抱住一小团夜色。"
        }
        lines.append(.reply(answer, to: lines))
        draft = ""
    }
}
