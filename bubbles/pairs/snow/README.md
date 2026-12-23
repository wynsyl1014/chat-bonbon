# 初雪被窝 · 奶霜气泡

窗台上新落了一层雪。团好一只小兔，怎么只剩一只耳朵了？

<p align="center"><img src="preview.png" width="362" alt="雾蓝奶霜上落了一层雪，淡紫气泡的右下角趴着一只小雪兔。"></p>

[下载这对气泡](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.3.1/bonbon-snow.zip)　·　[左侧透明 SVG](left.svg)　·　[右侧透明 SVG](right.svg)　·　[去气泡实验室](../../)

解压后打开 `index.html` 可以离线看四句对白。把同包的 `bonbon.js` 放到网页旁边，每页引入一次。气泡随文字换行，积雪、雪花和小兔保持原尺寸。连续说话时加上 `quiet`，只留右下角的小装饰。

```html
<script src="bonbon.js"></script>
<div style="display:flex;flex-direction:column;gap:26px;padding:28px">
  <bonbon-bubble theme="snow">窗台落雪啦。</bonbon-bubble>
  <bonbon-bubble theme="snow" side="right">给你团了只小兔。</bonbon-bubble>
  <bonbon-bubble theme="snow" quiet>怎么少了一只耳朵？</bonbon-bubble>
  <bonbon-bubble theme="snow" side="right" quiet>刚刚亲化了。</bonbon-bubble>
</div>
```

想改配色或角饰，可以看[六色卡和对白](../../src/themes.json)、[雪兔和雪花原画](../../src/snow.svg)与[奶霜材质](../../materials/)。
