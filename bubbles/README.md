# 气泡实验室 · Bubble Lab

[果冻硅胶](jelly/)　·　[成品气泡](#成品气泡)　·　[小动物散步](stroll/)　·　[材质册](materials/)　·　[调色间](palettes/)　·　[装饰盒](decorations/)

## [果冻硅胶 · 耳朵软糖](jelly/)

<p align="center"><a href="jelly/"><img src="jelly/dots.png" width="630" alt="九款耳朵软糖，每一颗都装了句号"></a></p>

猫耳、兔耳、熊耳，配奶白、海盐蓝和柔桃粉。底下的小脸可以换，兔兔还带了一颗心。₍ᐢ..ᐢ₎♡

**[九款独立下载](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.5.0/bonbon-jelly.zip)**　·　[试聊与用法](jelly/)　·　[网页样式](jelly/jelly.css)　·　[透明素材](jelly/assets/)

## 成品气泡

**[六对气泡下载](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.3.1/bubble-lab.zip)**　解压后打开 `index.html`。选「连着聊」看下一句，点「试写」换上自己的对白。点色卡复制色值，点放大镜拿当前组合的 HTML。试写内容只留在当前页面。

![六对成品气泡和各自的六色卡](previews/pairs.png)

[初雪被窝](pairs/snow/)用奶霜绘制，另五对用奶色铅笔。单套包里有一页可改字的对话、网页组件和两张透明无字 SVG。

| 主题 | 小机关 | 左右原图 | 单套下载 |
| --- | --- | --- | --- |
| 冬眠熊 `bear` | 被子里先醒了一只耳朵 | [左](pairs/bear/left.svg) · [右](pairs/bear/right.svg) | [冬眠熊 ZIP](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.3.0/bonbon-bear.zip) |
| 兔兔糖纸 `bunny` | 粉格糖纸拧紧两头，兔子凑在一起说悄悄话 | [左](pairs/bunny/left.svg) · [右](pairs/bunny/right.svg) | [兔兔糖纸 ZIP](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.3.0/bonbon-bunny.zip) |
| 奶芙甜屋 `roof` | 屋檐缺了一口，另一头留下三粒饼干屑 | [左](pairs/roof/left.svg) · [右](pairs/roof/right.svg) | [奶芙甜屋 ZIP](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.3.0/bonbon-roof.zip) |
| 青苹果乐园 `apple` | 先看到苹果上的牙印，再看到小狗 | [左](pairs/apple/left.svg) · [右](pairs/apple/right.svg) | [青苹果乐园 ZIP](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.3.0/bonbon-apple.zip) |
| 小猫发呆 `cat` | 一条思绪跑到句尾，趴成了一只猫 | [左](pairs/cat/left.svg) · [右](pairs/cat/right.svg) | [小猫发呆 ZIP](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.3.0/bonbon-cat.zip) |
| [初雪被窝](pairs/snow/) `snow` | 窗台落了雪，句尾团出一只小兔 | [左](pairs/snow/left.svg) · [右](pairs/snow/right.svg) | [初雪被窝 ZIP](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.3.1/bonbon-snow.zip) |

## [小动物散步 · 动态气泡](stroll/)

<p align="center"><a href="stroll/"><img src="stroll/knit-cat.gif" width="580" alt="绒帽小猫原地走路，帽子上的白绒球跟着轻晃"></a></p>

**绒帽小猫**　[离线试聊](stroll/index.html)　·　[网页组件](stroll/knit-cat.js)　·　[用法](stroll/)

下载 `stroll` 文件夹后打开 `index.html`，也能只取一个脚本。动态款单独收录，v0.3.1 下载包里是下方组件对应的六对静态气泡。

## 给网页换一对

把 [bonbon.js](bonbon.js) 和网页放在一起，每页引入一次。示例见 [example.html](example.html)。换掉 `theme` 就能换一对，连续消息加 `quiet` 减少大幅插画。

```html
<script src="bonbon.js"></script>
<div style="display:flex;flex-direction:column;gap:26px;padding:28px">
  <bonbon-bubble theme="bunny">嘘，听见没？</bonbon-bubble>
  <bonbon-bubble theme="bunny" side="right">两颗糖在讲悄悄话。</bonbon-bubble>
  <bonbon-bubble theme="bunny" quiet>都说什么啦？</bonbon-bubble>
</div>
```

自己搭配时，去掉 `theme`，改用 [材质](materials/) 和 [色盘](palettes/)。`mix` 可选 `milk` 奶白配主色、`duo` 双色、`wash` 白色渐染。

```html
<bonbon-bubble material="cream" palette="snow" mix="duo">窗外下雪了。</bonbon-bubble>
<bonbon-bubble material="cream" palette="snow" mix="duo" side="right">留一小片给我。</bonbon-bubble>
```

组件使用浏览器自带的 Web Components 和 ResizeObserver。正文默认 14 px，单行高 36 px。文字换行时会按新宽高重画，四角的小物保持原尺寸。动态消息用元素的 `textContent` 填入。

## 只取画好的外壳

单套 SVG 的气泡框为 166 × 36，画布为 211 × 77。框外左、上、右、下分别留了 21、26、24、15 像素给装饰。需要别的尺寸时可以在引入脚本后用 `ChatBonbon.svg("bunny", "right", 180, 56)` 取得无字 SVG 字符串。最后再加一个 `true` 可取简版。色值和对白在 [themes.json](src/themes.json)。

绘制代码见 [外形](src/draw.js)、[铅笔角饰](src/illustrations.svg)、[奶霜角饰](src/snow.svg)、[图层](src/pairs.js) 和 [网页组件](src/component.js)。改好后在整盒或仓库根目录运行 `node scripts/bubbles.mjs` 生成组件和十二张原图。在 Git 仓库中运行 `python3 scripts/package-bubbles.py` 打包。

[回到聊天糖果盒](https://github.com/wynsyl1014/chat-bonbon)
