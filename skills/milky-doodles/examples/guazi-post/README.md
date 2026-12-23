# 瓜子邮局

栗子小邮差出发了。芝麻在邮筒旁等了好久，原来信还藏在栗子左边的腮帮里。

解压后用浏览器打开 `index.html`，并排看[聊天样张](chat-preview.png)和[主题总览](theme-sheet.png)。点开任何一张可以放大。两张图都附有 SVG 原稿，文字用苹方排版。

- [表情](stickers/)内有 12 个表情，每个都有透明 SVG 和 384 × 384 的 PNG。
- [壁纸](wallpaper/)内有草地壁纸、单独的下沿插画和奶白纹样。壁纸对应聊天内容区，尺寸为 390 × 678 点。
- [气泡与控件](chat/)内有标题、输入框、双侧气泡和独立挂件。A 是戴帽子的栗子，B 是别着樱桃的芝麻。
- [图标](icons/)内有返回、更多、语音、加号、发送、引用和表情七个图标。画板为 44 × 44 点。
- [原稿](source/)内保留了手绘曲线，笔触来自 Milky Doodles。用 Node 运行 `node source/build.mjs` 可重新生成所有 SVG。在 macOS 上运行 `sh source/export.sh` 可同时导出 PNG。

<p align="center">
  <img src="chat-preview.png" width="30%" alt="瓜子邮局聊天样张">
  <img src="theme-sheet.png" width="63%" alt="十二枚表情、两种气泡和小控件">
</p>

## 换一句话

样张按 390 × 844 点设计，正文 16 点，行高 22 点，左右各留 15 点。按文字实测宽高算出气泡尺寸后，可以直接取一张带挂件的 SVG。下例是单字和两行字的尺寸。

```js
import { bubbleSVG } from './source/draw.mjs'
const tiny = bubbleSVG(46, 43, 'B')
const note = bubbleSVG(174, 65, 'A')
```

将返回的 SVG 放在正文框左上角向左 12 点、向上 20 点的位置。画布还在右侧和底部各留了 12 点和 11 点，能容纳小爪子、信封和花朵。每次按气泡实宽重画，仓鼠与挂件的大小保持不变。
