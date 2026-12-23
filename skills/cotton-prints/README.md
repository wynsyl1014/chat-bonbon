# 棉花布印 · Cotton Prints

先剪出耳朵和脸颊，再印上细细的经纬。草莓兔把奶油藏在耳朵上，泡泡象用鼻尖托住一颗泡泡，芽芽蛙把浇水壶当成了家。

**[整盒下载，含三套主题](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.4.1/cotton-prints.zip)**　｜　[只拿 Skill、画笔和五只小动物](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.4.1/cotton-prints-skill.zip)

## 五只新朋友

[![草莓兔、泡泡象、芽芽蛙、栗子松鼠和晚安狗，下方是五枚奶霜键](references/five/PNG/五只新朋友.png)](references/five/)

| 想拿哪一件 | 透明 PNG | 可编辑 SVG |
| --- | --- | --- |
| 表情 | [五只小动物](references/five/PNG/表情/) | [表情原稿](references/five/SVG/表情/) |
| 头像 | [耳朵也留着](references/five/PNG/头像/) | [头像原稿](references/five/SVG/头像/) |
| 奶霜键 | [五枚小按键](references/five/PNG/奶霜键/) | [按键原稿](references/five/SVG/奶霜键/) |

想看看一只小松鼠是怎么捧住书的？翻到[五只的原画](references/five/friends.mjs)，找到 `const squirrel=`。先放尾巴，再画身体和脑袋，最后把两只爪子搭在书页上。喜欢小熊和小猫，可以看[分步图](references/friends.png)和[原稿](references/friends.mjs)。

## 三套聊天主题

[![棉花布印的三套聊天，晾月亮、奶油耳朵与枫糖书店](examples/cotton-prints.png)](examples/cotton-prints.png)

| 主题 | 找一找 | 单独下载 |
| --- | --- | --- |
| [晾月亮](examples/moon-laundry/) | 睡帽熊和蝴蝶结猫换到「被窝电台」时，名牌两侧也换了小东西。 | [熊和猫 ZIP](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.4.1/moon-laundry.zip) |
| [奶油耳朵](examples/berry-whisk/) | 草莓兔说一口奶油都没偷吃。另一只耳朵上的奶油留给了谁？ | [兔兔 ZIP](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.4.1/berry-whisk.zip) |
| [枫糖书店](examples/maple-pages/) | 九颗栗子装进纸袋，第十颗藏在松鼠手心里。 | [松鼠 ZIP](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.4.1/maple-pages.zip) |

整盒解压后，在 `examples` 里挑一套，用浏览器打开对应的 `index.html` 试聊。点名牌改备注，点左上角看壁纸，点右上角翻素材册。每套的 `SVG` 和 `PNG` 目录一一对应，三套共 138 对。

## 画下一只

把解压后的 `cotton-prints` 文件夹交给能读文件、运行 Node.js 的 AI，请它先看 [SKILL.md](SKILL.md)。试着这样描述一幅画。

> 用棉花布印画一只守着烤面包机的小仓鼠。面包一跳出来，它就张开两只小爪子。想要一张透明表情和一枚奶霜按键，格子只放在围裙口袋上。

想自己动手，装好 Node.js 22 或更新版本，在 `cotton-prints` 目录运行下面两行。第一行画出熊和猫的分步图，第二行把五只朋友的十五件小素材和合照画进 `five-friends/`。

```sh
node references/friends.mjs > friends.svg
node scripts/draw-five.mjs five-friends
```

[SVG 画笔](assets/cotton.mjs)和[绘制脚本](scripts/draw-five.mjs)只用原生 JavaScript。Mac 上有 Swift 和 WebKit 时，可运行 `swift scripts/render.swift five-friends five-png`，把画好的 SVG 逐件导成 PNG。
