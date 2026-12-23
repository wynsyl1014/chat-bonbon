# 奶油耳朵 · Berry Whisk

「一口奶油都没偷吃。」<br>
「那右耳朵上是什么？」<br>
「……是奶油先动的手。」

<p align="center"><img src="PNG/整图/聊天.png" width="350" alt="草莓兔与小莓果聊天，柔雾粉气泡上系了一只格子蝴蝶结"></p>

**[下载奶油耳朵](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.4.0/berry-whisk.zip)**　｜　[看素材册](PNG/整图/素材册.png)　｜　[拿手机壁纸](PNG/整图/手机壁纸.png)

解压后，用浏览器打开 `index.html`。点中间的 Berry 改备注，点输入栏里的小莓果发表情，左上角的兔兔抱着返回箭头，点它看壁纸。右上角能翻素材册、保存单件、开关按键音。试发的消息只留在这一页。

### 挑一件带走

- [表情](PNG/表情/)有十六张，从抱着一大颗草莓到钻进蛋糕卷睡着。[茶点](PNG/茶点/)里还有草莓芭菲、草莓冰淇淋苏打、马卡龙和草莓牛乳。
- [按键](SVG/按键/)有十三枚。[部件](SVG/部件/)里是头像、空白备注条、输入栏和一对气泡。
- [整图](PNG/整图/)里有干净的聊天底图、手机壁纸、聊天样张和素材册。共 43 件，每件都备了 [SVG](SVG/) 和 [PNG](PNG/)。

### 自己调一勺粉

在[角色和配色](source/studio.mjs)里找 `roseMist`。高光、正面和下沿分别取 `#fffafa`、`#f7ebef` 和 `#eedbe3`。改动一处，再看[气泡的四角](source/theme.mjs)怎样跟着长句移动。

装好 Node.js 22 或更新版本，在本套目录运行 `node source/build.mjs`。它会重新绘制 SVG 和离线页。随包提供的 PNG 保留原色。
