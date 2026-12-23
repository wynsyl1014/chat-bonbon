import {mkdirSync,writeFileSync} from 'node:fs'
import {c,place,box,path,text,cord,spark,heart,ball,flower,stickers,D,W,ink,white} from './sheep.mjs'
import {chat as original,dialogue,wallpaper,label,serif,icons,avatar,badge,button,input,bubble,gradients,footer} from './theme.mjs'
const lace=process.argv.includes('--lace')
const {lacePaper}=lace?await import('./lace.mjs'):{}
const chat=lace?lacePaper(true)+dialogue:original
const write=(relative,data)=>{
  const url=new URL((lace?'../dist/布艺版/':'../')+relative,import.meta.url)
  mkdirSync(new URL('.',url),{recursive:true})
  writeFileSync(url,data)
}
const exportArt=(id,w,h,art,magnify=3)=>write('svg/'+id+'.svg',c.svg(w,h,art,magnify))
const entries=Object.keys(icons),titles=['返回','管理','听语音','表情','更多','确认','发送','照片','文件','通话']
exportArt('chat',402,874,chat)
exportArt('wallpaper',402,874,lace?lacePaper():wallpaper())
exportArt('pieces/avatar-woolly',44,44,avatar(D),6)
exportArt('pieces/avatar-button',44,44,avatar(W),6)
exportArt('pieces/nameplate',196,52,place(5,7,badge()),4)
exportArt('pieces/input',244,52,place(5,7,input()),4)
exportArt('pieces/toolbar',402,52,place(0,7,footer()))
for(const right of [false,true])for(const lines of [1,2]){
  const w=lines===1?144:212
  exportArt(`pieces/${right?'right':'left'}-${lines}`,w+16,52+(lines-1)*21,
    (right?gradients:'')+place(8,7,bubble(right,w,lines)),4)
}
for(const name of entries)exportArt('keys/'+name,44,44,place(2.3,3.2,button(name)),6)
stickers.forEach(([id,,art])=>exportArt('stickers/'+id,208,148,place(104,74,art)))
const header=serif(528,100,'A Stitch Closer',48)+
  label(530,140,'再 近 一 点',20,ink,'start',600)+
  label(675,139,'一团和小扣的双人围巾',15,'#4f4f4f')+
  cord('M1270 86C1218 58 1196 137 1145 112Q1083 78 1100 67Q1110 60 1118 81Q1126 53 1140 66Q1155 79 1118 103Q1096 116 1052 101',ink,1.9)+
  ball(1053,101,1.27,-26)+spark(1006,80,.88)+spark(1075,57,.61,'#848484')
const sheet=stickers.map(([,name,art],i)=>{
  const x=608+i%4*172, y=235+Math.floor(i/4)*166
  return place(x,y,art,.85)+label(x,y+77,name,14,ink,'middle')
}).join('')
const pieces=cord('M530 686H1211','#c7c7c7',1)+
  place(529,728,avatar(D))+place(586,728,avatar(W))+
  place(676,732,badge())+place(923,732,input())+
  label(580,804,'头像',13,'#4f4f4f','middle')+label(768,804,'名牌',13,'#4f4f4f','middle')+label(1038,804,'输入栏',13,'#4f4f4f','middle')+
  entries.map((k,i)=>place(536+i*69.8,857,button(k))+label(554.8+i*69.8,925,titles[i],13,'#4f4f4f','middle')).join('')
const board=box(0,0,1270,1000,0,'#ebebeb')+
  '<defs><clipPath id="sample"><rect width="402" height="874" rx="32"/></clipPath></defs>'+
  place(54,63,'<g clip-path="url(#sample)">'+chat+'</g>')+header+sheet+pieces
exportArt('collection',1270,1000,board,2)

// 离线预览。聊天页用导出的 PNG，避免本机缺字导致字宽变化。
const asset=(id,name,w,h)=>`<button class="asset" data-id="${id}"><img loading="lazy" alt="" src="png/${id}.png" width="${w}" height="${h}"><span>${text(name)}</span></button>`
const parts=[
  ['pieces/avatar-woolly','一团',66,66],['pieces/avatar-button','小扣',66,66],['pieces/nameplate','名牌',196,52],
  ['pieces/input','输入栏',244,52],['pieces/left-1','左气泡',160,52],['pieces/right-1','右气泡',160,52],
  ['pieces/left-2','左气泡 · 双行',228,73],['pieces/right-2','右气泡 · 双行',228,73],
  ['pieces/toolbar','底栏',402,52],['wallpaper','壁纸',94,204]
]
const html=`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>再近一点 · 一团和小扣</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#fafafa;color:#111;font:15px/1.6 "PingFang SC","Microsoft YaHei",sans-serif}
main{display:grid;grid-template-columns:min(402px,43vh,38vw) 1fr;gap:clamp(32px,5vw,88px);max-width:1260px;margin:auto;padding:42px 4vw 60px;align-items:start}
.phone{position:sticky;top:2.5vh;border-radius:8%/4%;overflow:hidden;box-shadow:0 3px 24px #0001,0 0 0 1px #0001}
.phone img{width:100%;height:auto;display:block}
h1{font:italic bold clamp(35px,4.5vw,58px)/1.15 Georgia,serif;margin:12px 0 6px}
h2{font-size:18px;line-height:1.5;margin:0 0 26px}
h2 small{font-size:14px;font-weight:400;margin-left:1em;color:#555}
button,a{color:inherit;font:inherit;cursor:pointer}
button{border:0;padding:0;background:transparent}
nav,footer{display:flex;align-items:center;flex-wrap:wrap;gap:12px}
nav button,nav a,dialog a,dialog button{font-size:14px;text-decoration:none;padding:7px 15px;border-radius:24px;background:#eee}
nav button[aria-pressed=true],dialog a:first-child{background:#111;color:white}
nav button:hover,nav a:hover,dialog a:hover,dialog button:hover{box-shadow:0 0 0 1px #111}
section{display:grid;margin:26px 0 22px;padding:20px 12px;border-radius:28px;background:#e6e6e6;grid-template-columns:repeat(4,1fr);gap:16px 0}
[hidden]{display:none!important}
#pieces{grid-template-columns:repeat(2,1fr)}
#keys{grid-template-columns:repeat(5,1fr)}
.asset{display:flex;flex-flow:column;align-items:center;justify-content:center;gap:12px;border-radius:14px;padding:12px 0;min-width:0}
.asset:hover{background:#fff5}
.asset img{max-width:100%;object-fit:contain;height:auto}
#stickers img{width:100%}
.asset span{font-size:14px}
footer{color:#5a5a5a;font-size:13px}
dialog{background:white;border:0;padding:22px;border-radius:24px;max-width:min(92vw,660px);max-height:95vh}
dialog::backdrop{background:#0007}
dialog figure{background:#dedede;margin:0;padding:18px;border-radius:14px;display:grid;place-items:center}
dialog img{object-fit:contain;width:min(530px,69vw);height:min(380px,50vh)}
dialog p{margin:12px 0;text-align:center}
dialog div{display:flex;gap:10px;justify-content:center}
@media(max-width:1000px){#stickers{grid-template-columns:repeat(3,1fr)}#keys{grid-template-columns:repeat(3,1fr)}}
@media(max-width:740px){main{display:flex;flex-direction:column;align-items:center;gap:28px;padding-top:18px}.phone{width:min(92vw,402px);position:static}article{width:100%}nav{gap:6px}nav a,nav button{padding:6px 10px;font-size:13px}.asset span{font-size:13px}}
</style>
</head>
<body>
<main>
<a class="phone" href="png/chat.png" title="查看聊天原图"><img src="png/chat.png" width="402" height="874" alt="一团的围巾织短了，小扣挪近一点，两只羊刚好能围在一起。"></a>
<article>
<h1>A Stitch Closer</h1><h2>再近一点<small>一团和小扣的双人围巾</small></h2>
<nav aria-label="素材分类"><button aria-pressed="true" data-view="stickers">表情</button><button aria-pressed="false" data-view="pieces">聊天部件</button><button aria-pressed="false" data-view="keys">按键</button><a href="png/collection.png">合看图 ↗</a></nav>
<section id="stickers">${stickers.map(([id,name])=>asset('stickers/'+id,name,208,148)).join('')}</section>
<section id="pieces" hidden>${parts.map(v=>asset(...v)).join('')}</section>
<section id="keys" hidden>${entries.map((id,i)=>asset('keys/'+id,titles[i],66,66)).join('')}</section>
<footer>点开单件查看细节，或取用原图。<a href="svg/chat.svg">聊天 SVG</a><a href="svg/collection.svg">合看图 SVG</a></footer>
</article>
</main>
<dialog aria-labelledby="name"><figure><img alt=""></figure><p id="name"></p><div><a download>取 PNG</a><a download>取 SVG</a><button>关闭</button></div></dialog>
<script>
const modal=document.querySelector('dialog')
for(const btn of document.querySelectorAll('nav button'))btn.onclick=()=>{
  for(const tab of document.querySelectorAll('nav button'))tab.setAttribute('aria-pressed',String(tab===btn))
  for(const view of document.querySelectorAll('section'))view.hidden=view.id!==btn.dataset.view
}
for(const btn of document.querySelectorAll('.asset'))btn.onclick=()=>{
  const id=btn.dataset.id
  modal.querySelector('img').src='png/'+id+'.png'
  modal.querySelector('p').textContent=btn.textContent
  const [png,svg]=modal.querySelectorAll('a')
  png.href='png/'+id+'.png'
  svg.href='svg/'+id+'.svg'
  modal.showModal()
}
modal.querySelector('button').onclick=()=>modal.close()
modal.onclick=event=>{if(event.target===modal)modal.close()}
</script>
</body></html>`
write('index.html',html)
