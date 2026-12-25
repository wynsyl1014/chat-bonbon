# 小鹿喫茶 · 楼下见

「你往上看！」<br>
「电线上那两只麻雀？」<br>
「再往上，一顶蓝帽子。」

<p align="center"><img src="hug.gif" alt="绒帽猫从楼上跑下来，钻进白熊怀里" width="560"></p>

**[下载聊天主题](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.8.0/deer-kissaten.zip)**　·　[另取 Swift 动画示例](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.8.0/polar-hug-swift.zip)　·　[保存壁纸](png/wallpaper.png)

<p align="center">
  <a href="chat.png"><img width="32%" src="chat.png" alt="楼下见，白熊等在小鹿牛乳店门口"></a>
  <a href="sweets.png"><img width="32%" src="sweets.png" alt="打烊以后，黑猫喝完牛乳打起了瞌睡。爪印曲奇展开七件小物"></a>
  <a href="album.png"><img width="32%" src="album.png" alt="素材册，蓝瓦牛乳店、鲷鱼烧和四块动物饼干"></a>
</p>

## 在小镇上试聊

用浏览器打开解压后的 [index.html](index.html)。也可以只带走这一个文件，断网照样能玩。

- 点蓝白雨棚，翻到下一段故事。点鲷鱼烧，收起消息看海。
- 轻点爪印曲奇 → 表情，挑一只小猫，写几个字，盖上情书邮票。试试换成灰白猫，再看白熊怀里是谁。
- 点咖啡杯重播，点 Thinking 翻开点单笺，点时间旁的小星星收一张便笺。
- 点右上角的牛乳店，可以暂停、点单或翻素材册。点一张图看大图，点下面的文字保存 SVG。

白熊的回话写在网页里。试发只留在这一页，切换故事或刷新会清空。打开系统的「减少动态效果」时，从静止画面开始。

## 拿去用

[PNG](png/) 里有 37 件控件与分层图、一张 1206 × 2622 的《楼下见》壁纸和两张《抱到你了》透明气泡。控件和壁纸另附 [SVG 原画](svg/)。想看猫和熊怎么动，打开网页源码，搜 `painters.polar` 可以找到白熊接住小猫的动作。

| 在哪儿 | 图案和文件 |
| --- | --- |
| 顶栏与输入栏 | [鲷鱼烧](svg/back.svg)、[雨棚](svg/title.svg)、[蓝瓦牛乳店](svg/manage.svg)、[咖啡杯](svg/call.svg)、[四块动物饼干](svg/stickers.svg)、[爪印曲奇](svg/more.svg)、[爱心对勾](svg/confirm.svg)、[情书邮票](svg/send.svg) |
| 更多 | `drawer-*`，其中 [贝壳](svg/drawer-stop.svg) 用来停止。表情和输入栏共用动物饼干 |
| 纸品 | [星夹](svg/context-star.svg)与[便笺](svg/context-paper.svg)、[卷尾猫书签](svg/quote-bookmark.svg)、[文件袋](svg/file-card-icon.svg)与[底纸](svg/file-card-background.svg)、[奶霜云](svg/summary-icon.svg)和[点单笺](svg/thinking-paper.svg) |
| 四组点心 | 樱桃布丁、牛乳咖啡、探头熊、抱奶熊各有四张图。静态用 working 和 done，动画叠放 base 与 move |
| 气泡 | [左边的白熊](png/left.png) · [右边的绒帽猫](png/right.png) |

[theme.json](theme.json) 的图片文件名相对 png 目录。名牌在 184 × 44 点下左右各保留 68 点。气泡的 slice 是原图像素，caps 和 padding 是显示点数，均按上、右、下、左排列。拉伸中间，把耳朵和爪子留在四角。点心动作的 duration 用秒，y 用点，rotation 用度，anchor 是相对于图案宽高的比例，behind 表示活动层在底图后面。

网页的三只猫沿用[小动物散步](https://github.com/wynsyl1014/chat-bonbon/tree/main/bubbles/stroll)的原画和步态。整套可免费自用、学习和修改。原版和改版均请勿商用或转卖。
