# 黑白印花 · Monochrome Prints

[打开两套目录](index.html)　[看合照](examples/monochrome-prints.png)

[再近一点](examples/woolly/index.html)里，一团织短了围巾，正好让小扣靠近一点。羊毛花边里藏着一排小黑花和爱心。素材册有 34 对 SVG 和 PNG。

[饭团点名](examples/panda-bento/index.html)里，三颗饭团有一颗会举手。点一下线描熊猫，试试十二种结尾。格纹印在便当盒和野餐布上。素材册有 36 对 SVG 和 PNG。

## 用原画重绘

打开 source 目录，用 Node.js 22.16 或更新版本运行以下命令。

```sh
node 再近一点/source/build.mjs --lace
node 饭团点名/build.mjs --sesame
node 黑白印花/build.mjs
```

小羊输出到再近一点/dist/布艺版，熊猫和合照分别输出到各自的 dist/黑白印花。用 Mac 的 Swift 与 WebKit 渲染 PNG，例如 `swift 再近一点/source/render.swift 饭团点名/dist/黑白印花/svg 饭团点名/dist/黑白印花/png`。
