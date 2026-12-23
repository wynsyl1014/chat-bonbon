# 小黑猫不睡觉 · 小动物散步

一双白豆眼，四只小黑爪。消息多长，猫就有多长。

<p align="center"><a href="black-cat.gif"><img src="black-cat.gif" width="620" alt="三只小黑猫在原地扑光点、踩星星、打瞌睡，气泡里的字静静待在原处"></a></p>

**[下载小黑猫 · ZIP](https://github.com/wynsyl1014/chat-bonbon/releases/download/v0.7.0/bonbon-black-cat.zip)**　·　[离线页源码](index.html)　·　[回到气泡实验室](https://github.com/wynsyl1014/chat-bonbon/tree/main/bubbles)

解压后用浏览器打开 `index.html`。在「一起看」里点输入框旁的小黑猫，挑下一条消息的动作。也可以在上方选一只猫，给它发一句短话或两行长句。右上角可以重播、慢放、暂停。试写的消息只留在当前页。

| 单独看动图 | 看看它在做什么 |
| --- | --- |
| [扑光点](light.gif) | 耳朵压低，屁股扭两下。爪子合上了，光点却跑到了耳朵旁边。 |
| [踩星星](stars.gif) | 两只前爪轮流踩奶，每踩一下，脚边就冒出一颗小星星。 |
| [打瞌睡](sleep.gif) | 哈欠打完，枕着爪子睡着了。鼻涕泡一破，尾巴吓得炸了毛。 |

## 换成自己的对白

试聊、猫咪头像、SVG 和动画都在同一份 HTML 里，四张 GIF 只供看图。单独带走 `index.html` 就能离线使用。想换掉初始对白，打开源码找 `const stories`，在 `mix` 里按顺序放入动作和文字。下面三句可以直接替换原来的 `mix`。

```js
mix: [
  ['light', '到家了吗'],
  ['stars', '我刚洗完猫碗'],
  ['sleep', '它已经在沙发上睡着了']
],
```

单独看时的三组对白分别在 `light`、`stars` 和 `sleep` 里。页面先排文字，再沿左上角画出脸颊、耳朵和背线。滚出画面的猫会停笔，回到画面时接上当前动作。系统开启「减少动态效果」时，点播放开始。
