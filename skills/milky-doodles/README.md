# 奶色铅笔 · Milky Doodles

一支能把手画曲线变成微微发颤的铅笔线的 SVG 画笔，配一份给 AI 的[画法](SKILL.md)和三套聊天主题。喜欢什么颜色都可以，奶蓝、蜜桃、浅绿、淡紫都画得出来。

> 灵感说明：早期笔触探索参考过微信中流传的手绘表情包，主要观察柔软毛边线条、低饱和配色与逐帧手绘质感；没有沿用具体角色、动作与构图，原作者暂未确认。

## 画一只自己的小动物

1. 解压整盒下载的 `milky-doodles.zip`。把整个 `milky-doodles` 文件夹交给能读取本地文件、运行 Node.js 的 AI。支持 Skill 的工具也可以把这个文件夹放进它的技能目录，保留 `SKILL.md`、`assets`、`references` 和 `examples` 的相对位置。
2. 先说想画什么。只说「用 Milky Doodles 画一套小仓鼠聊天主题」就可以。只想画一枚贴纸、一个气泡或一张壁纸，也可以直接点名。
3. 有具体长相时，补一两个特征，或附上参考图，说说最想留下哪一点。给它一件正在做的事，动作会更有趣。

同样是小仓鼠，下面两句话会画出很不一样的轮廓。

> 腮帮子比屁股还宽，小爪子差点够不着嘴，看着有点心虚。它想把最后一颗瓜子藏起来。

> 瘦瘦小小的，两只圆耳朵支得老高，踮起脚来特别神气。它在给比自己高一头的向日葵量身高。

还可以一起指定成品格式。比如「请给我独立 SVG 和透明 PNG，再把单字和多行气泡放进聊天里给我看」。

想知道小熊的脚怎么和肚皮连起来，或小田鼠的耳根画到哪里就该停笔？看[雪镇分步图](references/snow-town.png)，跟着[四堂铅笔课](references/snow-town.md)试画。

猪鼻蛇歪头拱起了一撮雪。沿着[三格对照](references/hognose.png)里的蓝绿色线，从后脑一直画到颈背。想试下巴那一笔该在哪儿停，在画笔目录运行 `node references/hognose.mjs > turn.svg` 重画[中间这一格](references/hognose.mjs)。

## 打开三套示例

点主题名看每套的取用方法。下载后，直接打开对应目录里的 `index.html`，看成品时无需安装开发工具。

| 主题 | 可以观察什么 |
| --- | --- |
| [小鸭下课啦](examples/duck-class/README.md) | 戴眼镜的鸭鸭缩成一个小挂件，眼睛和镜框仍然能分开看。 |
| [啵啵海](examples/bobo-sea/README.md) | 小海豹扒住气泡，换行后爪子仍然一样大。 |
| [瓜子邮局](examples/guazi-post/README.md) | 一封藏在腮帮子里的信，串起表情、气泡和壁纸。 |

![从上到下是鸭鸭老师、小海豹和仓鼠邮差的表情](references/stickers.png)

## 自己动笔

装好 Node.js 后，在 `SKILL.md` 旁新建一个 `bubble.mjs` 文件。下面这几行会画一颗没有阴影的淡粉色空白气泡。

```js
import { writeFileSync } from 'node:fs'
import { outline } from './assets/pen.mjs'

const edge = outline(180, 44, 'B', '#fff0f0')
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 188 52"
  fill="none" stroke-linecap="round" stroke-linejoin="round">${edge}</svg>`
writeFileSync('bubble.svg', svg)
```

保存后，在这个目录运行 `node bubble.mjs`，用浏览器打开 `bubble.svg`。要画自己的角色，可以从 [pencil 的路径写法](SKILL.md)开始，再对照[小鸭的手绘曲线](examples/duck-class/source/art.mjs)。画笔只用 JavaScript，无需安装第三方库。
