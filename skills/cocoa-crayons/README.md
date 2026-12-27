# 可可蜡笔 · Cocoa Crayons

拿铁色的小熊捧着金黄的可颂。往近看，轮廓边上有一层散开的蜡屑，肚皮上还透出一点纸白。画笔把这些笔迹留在每一张 SVG 里。

**[只拿画笔和 Skill](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.2.1/cocoa-crayons-skill.zip)**　｜　[整盒下载，含三套示例](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.2.1/cocoa-crayons.zip)　｜　[看 36 枚表情](references/stickers.png)

<p align="center">
  <a href="examples/cocoa-bear/"><img width="32%" src="examples/cocoa-bear/chat-preview.png" alt="点心电台，可可小熊把麦克风凑到可颂边上"></a>
  <a href="examples/sea-breeze/"><img width="32%" src="examples/sea-breeze/chat-preview.png" alt="海风杂货铺，歪头的小企鹅把寄居蟹装进了海风瓶"></a>
  <a href="examples/lemon-town/"><img width="32%" src="examples/lemon-town/chat-preview.png" alt="柠檬镇，汽水把小狗的一只耳朵酸得竖了起来"></a>
</p>

## 六步画出歪头企鹅

小企鹅往前挪了半步。第二格还能看见两只完整的小脚，第三格盖上灰肚皮，就只剩脚尖了。

[![画出歪头企鹅的六步，从定重心到添绒毛](references/penguin.png)](SKILL.md)

[一笔一笔跟着画](SKILL.md) · [打开分步原稿](references/penguin.mjs)

想看它把脑袋摆正？装好 Node.js，在 `SKILL.md` 所在目录运行 `node references/penguin.mjs 6 0 > upright.svg`。把最后的 0 换成 -19，画面里的脚还站在原处，脸已经歪过来了。

换一条翻肚皮的猪鼻蛇，头顶着地，尾巴还往橘子那边够。看[翻身的三格对照](references/hognose.png)，沿着虚线找一找喉咙怎么接进肚皮。在画笔目录运行 `node references/hognose.mjs > roll.svg` 可以重画[中间这一格](references/hognose.mjs)。

## 请 AI 画自己的主角

两个压缩包解开后都有一个 `cocoa-crayons` 文件夹，挑一个就够了。把文件夹放进工具的技能目录，或交给能读文件、运行 Node.js 的 AI，告诉它先读 [SKILL.md](SKILL.md)。

> 用可可蜡笔画一只来买橘子的小刺猬。它只买了一颗，回家一数，背上多了三颗。给我两枚透明底 SVG，一枚出门，一枚回家。

有喜欢的动物照片，可以说「我喜欢它歪头、只露出一点脚尖的样子」。喜欢线条和纸纹，也可以只借笔触，另想一个故事。

## 听听三间小店

整盒里的 `examples` 收着三套聊天主题。用浏览器打开任意一套的 `index.html`，点声音消息试听。左上角看壁纸，右上角打开素材册，点喜欢的那一件就能保存 SVG。预览和声音都可离线使用。

| 主题 | 点开听什么 | 想学这一笔 |
| --- | --- | --- |
| [点心电台](examples/cocoa-bear/) | 可颂咔嚓响，试音就吃掉了三个。 | [可颂、蓝莓布丁和橘子冰沙](examples/cocoa-bear/source/bakery.mjs)怎样用小块亮色衬出拿铁色的小熊。 |
| [海风杂货铺](examples/sea-breeze/) | 海浪里有四声敲玻璃，副店长在里面。 | [幼企鹅](examples/sea-breeze/source/art.mjs)歪头时，两块白脸颊和小黑嘴怎样一起转。 |
| [柠檬镇](examples/lemon-town/) | 汽水开瓶，小蜜蜂开始数耳朵。 | [小狗的耳朵](examples/lemon-town/source/art.mjs)怎样从五分酸变成十分酸。 |

每套有 12 张表情、2 张头像、6 件气泡素材、9 件控件和 2 张壁纸，共 31 件独立 SVG。表情、头像和壁纸另附 PNG。

![点心电台、海风杂货铺和柠檬镇的三十六枚表情](references/stickers.png)

## 自己动笔

装好 Node.js，在 `SKILL.md` 所在目录运行这一行。打开生成的 `peach.svg`，就能看见一只刚睡醒的桃子。

```sh
node references/sample.mjs > peach.svg
```

改一改[桃子原稿](references/sample.mjs)里的果肉色或叶片弧度，再运行一次。画笔和[气泡](assets/bubbles.mjs)都用原生 JavaScript。每张 SVG 自带纹理，单独拿走也能用。

想从一张画扩成整套聊天，可以读[主题装配说明](references/theme.md)。整盒里有一份可以直接跑的[柠檬镇原画](examples/lemon-town/source/art.mjs)。把它复制到新建的 `my-theme` 目录，文件名保留为 `art.mjs`，再从这里运行下面一行。

```sh
node scripts/assemble.mjs my-theme
```

在 `my-theme/dist` 里打开 `index.html` 看效果。Mac 上装好 Swift、WebKit 和 Python 3 后，给命令加上 `--pack` 还可以生成 PNG 和单套 ZIP。
