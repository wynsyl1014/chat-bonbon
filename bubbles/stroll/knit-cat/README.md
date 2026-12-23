# 绒帽小猫 · 小动物散步

**[下载绒帽小猫 · ZIP](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.7.0/bonbon-knit-cat.zip)**

<p align="center"><img src="knit-cat.gif" width="580" alt="白猫戴一顶浅蓝绒帽，四只脚交替迈步。小猫的身体随消息长短伸展。"></p>

打开 [index.html](index.html) 离线试聊。点「预览」看图里的一长一短两句话，也可以自己输入消息，暂停或慢放。试写内容只留在页面里。

## 用到自己的网页

把 [knit-cat.js](knit-cat.js) 放到网页旁边，引入一次就能用。浅杏色的小猫朝右，浅蓝色的小猫朝左。

```html
<script src="knit-cat.js"></script>
<div style="display:grid;gap:24px;padding:24px">
  <stroll-cat avatar>你到哪儿了？</stroll-cat>
  <stroll-cat avatar side="right">我到楼下了</stroll-cat>
</div>
```

- 有自己的头像时，去掉 `avatar` 就只剩气泡。给元素的 `textContent` 赋值可以随时换字。
- 猫耳、帽尖和脚会探出正文框。示例预留了 24 像素的行间距。窗口变窄时，正文自己换行，四只脚跟着最下面一行走。
- 用 `speed` 控制步速。设为 `0` 暂停，`1` 恢复，`0.32` 是试聊里的慢放。系统开启减少动态效果时，初始为暂停。
- 组件只依赖浏览器自带的 Web Components、SVG、ResizeObserver 和 IntersectionObserver。动图只用于展示。

外形和步态参考了 QQ 的小动物聊天气泡。白猫、绒帽、头像与动画均用 SVG 和 JavaScript 重新绘制。

[回到气泡实验室](https://github.com/wynsyl1014/chat-bonbon/tree/main/bubbles)
