# 耳朵软糖 · 果冻硅胶

「。」

「。。」

小猫刚才踩了一下键盘。过了几秒，又把另一只爪子搭了上来。

> 灵感说明：猫耳气泡的基础形态参考了 QQ 个性气泡；兔耳、熊耳、三色材质、表情与网页实现为后续扩展设计。

<p align="center"><a href="dots.png"><img src="dots.png" width="660" alt="猫耳、兔耳、熊耳，奶白、海盐蓝、柔桃粉，每款都有一个句号和两个句号"></a></p>

**[下载耳朵软糖 · 九款 ZIP](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.5.0/bonbon-jelly.zip)**　｜　[看短句合照](phrases.png)　｜　[单拿网页样式](jelly.css)　｜　[挑一件透明素材](assets/)

## 拆开试试

解压后用浏览器打开 `index.html`。点合照下方的「。」或「。。」，九颗小气泡一起换。按住气泡，松手看看它弹回来。

点一颗进试聊。上面换耳朵和颜色，输入栏旁边换发言方向。每只小动物有九张颜文字，选中哪张，接下来发的消息就带哪张。试聊只在当前页面里，刷新恢复示例。

## 给自己的网页换一对

把 `jelly.css` 放在网页旁边。一张样式表里已经装好气泡、颜文字和脚印。

```html
<link rel="stylesheet" href="jelly.css">
<div style="display:grid;gap:16px;max-width:360px;background:#f1f1f4;padding:24px">
  <div class="jelly" data-ear="bear" data-tint="salt" data-face="smile" data-side="left">。</div>
  <div class="jelly" data-ear="cat" data-tint="peach" data-face="curious" style="justify-self:end">。。</div>
</div>
```

| 想换什么 | 可以选 |
| --- | --- |
| 耳朵 `data-ear` | `cat` 小猫、`rabbit` 兔兔、`bear` 小熊 |
| 颜色 `data-tint` | `milk` 奶白、`salt` 海盐蓝、`peach` 柔桃粉 |
| 表情 `data-face` | `curious` 好奇、`happy` 开心、`shy` 害羞、`kiss` 亲亲、`sleepy` 困困、`wink` 眨眼、`pout` 气鼓鼓、`wow` 吃惊、`smile` 微笑 |
| 角饰 `data-trim` | 默认带颜文字和小脚印，`face` 单留颜文字，`plain` 只留气泡 |
| 脚印 `data-side` | 默认靠右，`left` 靠左。消息的左右对齐由你的聊天页面决定。 |

[回到气泡实验室](https://github.com/wynsyl1014/chat-bonbon/tree/main/bubbles)　·　[聊天糖果盒](https://github.com/wynsyl1014/chat-bonbon)
