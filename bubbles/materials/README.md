# 材质册

[气泡实验室](../)　·　[调色间](../palettes/)　·　[装饰盒](../decorations/)　·　[下载离线试样与源码](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.3.1/bubble-lab.zip)

同一盘草莓格子，用五种手感各写两句。离线页上可以换色盘、改字、复制用法。

![草莓格子的五种材质](../previews/materials.png)

| 名字 | material | 怎么画 |
| --- | --- | --- |
| 奶色铅笔 | `pencil` | 沿正文重新画一圈略有起伏的细线 |
| 奶霜 | `cream` | 给奶白表面铺柔光，底面微微鼓起 |
| 馒头 | `bun` | 两层内影收拢底边，两层外影托住气泡 |
| 亮釉 | `glaze` | 上沿的弧光跟着句子变长 |
| 果冻 | `jelly` | 淡色透底，细小亮斑停在两端 |

```html
<script src="bonbon.js"></script>
<bonbon-bubble material="jelly" palette="berry" side="right">有一颗草莓糖。</bonbon-bubble>
```

[网页组件](../bonbon.js)已内置[铅笔](../../skills/milky-doodles/assets/pen.mjs)、[光影 CSS](finish.css) 和 [奶霜滤镜](cream.svg)。取用单独的样式时，结构和颜色变量见[组件原稿](../src/component.js)。
