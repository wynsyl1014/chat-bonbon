# 晾月亮 · Moon Laundry

阳台上少了只衣架。小熊借去晾月亮了，小猫也去坐了一会儿，月亮就弯了。

<p align="center">
  <img src="PNG/看稿/云朵邮局.png" width="43%" alt="云朵邮局，睡帽熊和蝴蝶结猫坐在月牙吊床上">
  <img src="PNG/看稿/被窝电台.png" width="43%" alt="被窝电台，换一套奶霜按键和名牌">
</p>

**[下载晾月亮](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.4.1/moon-laundry.zip)**　｜　[素材册](PNG/看稿/素材册.png)　｜　[月牙吊床](PNG/表情/月牙吊床.png)

解压后用浏览器打开 `index.html`。右上角的小动物能帮你在「云朵邮局」和「被窝电台」之间换装。也可以只换一枚按键，点名牌改备注，点左上角看壁纸，在加号里试发表情。试聊和换装只留在当前页面。

- [云朵邮局](SVG/云朵邮局/)和[被窝电台](SVG/被窝电台/)各有十四件，包含一条留白名牌和展开加号后能看见的六枚小图标。
- 还有十三张[表情](PNG/表情/)，各两件[头像](PNG/头像/)、[气泡](SVG/气泡/)、[输入栏](SVG/输入栏/)和[手机壁纸](PNG/壁纸/)。
- 加上两张聊天效果和一张素材册，一共 52 对 [SVG](SVG/) 和 [PNG](PNG/)。

想看看月亮是怎样弯下来的，可以从[吊床和小爪子](source/atelier.mjs)的 `cradle` 开始，布纹和图案在 [patterns.svg](source/patterns.svg)。装好 Node.js 22 或更新版本，在本套目录运行 `node build.mjs` 重新生成 SVG 和离线页。PNG 保留随包的版本。
