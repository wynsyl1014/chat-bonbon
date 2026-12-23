import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {svg,grain,group as g,line} from './crayon.mjs'
import {crown,bubble} from './bubbles.mjs'
import {theme} from './art.mjs'

process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const {slug,title,style,stickers,avatars,parts,scene,accents,lead,seconds,lines,sound,board}=theme
const items=[],defs=new Map()
const save=(name,data)=>writeFileSync('../'+name,data)
function add(folder,id,label,body,w,h,x=-w/2,y=-h/2,density=3){
  if(!body)throw Error('缺少 '+label)
  const view=[x,y,w,h].join(' '),width=w*density,height=h*density
  const file=folder+'/'+label+'.svg'
  mkdirSync('../'+folder,{recursive:true})
  save(file,svg(label,body,view,width,height))
  const png=['表情','头像','壁纸'].includes(folder)?folder+'/'+label+'.png':undefined
  items.push({id,folder,label,file,png,width,height,view})
  defs.set(id,body)
}
if(stickers.length!==12)throw Error('整套聊天主题需要 12 张表情')
stickers.forEach(([label,art],i)=>add('表情','s'+i,label,g(art,8,0,.7),128,112,0,0,4))
for(const [i,id] of ['left','right'].entries())add('头像',id,...avatars[i],80,80,-40,-40,5)
const background=(w,h)=>`<rect width="${w}" height="${h}" fill="${style.paper}"/>`
const pattern=accents.map(([x,t,art])=>g(art,x,70+t*5.48)).join('')
const wallpaper=background(402,874)+'<g opacity=".55">'+pattern+'</g>'+g(scene,21,632)
add('壁纸','wall',title,wallpaper,402,874,0,0)
add('壁纸','show',theme.sceneName,scene,360,158,0,0)
for(const [id,label] of Object.entries({back:'返回',menu:'更多',mic:'语音',plus:'表情加号',send:'发送'}))
  add('控件',id,label,parts[id],44,44)
add('控件','plate','双人名牌',parts.plate,208,54)
add('控件','paper','底纸',parts.paper,432,108,0,0)
add('控件','quote','引用',parts.quote,28,28)
add('控件','think','想一想',parts.think,108,56)
for(const side of ['A','B']){
  const part=style[side]
  add('气泡','bubble'+side,part.label,bubble(206,36,side,style),224,62,-9,-18)
  add('气泡','tip'+side,part.tip,crown(part,style.ink),46,24,-5,-17)
  add('气泡','corner'+side,part.garnish,parts['corner'+side],50,44)
}
const get=id=>defs.get(id)
const text=(x,y,size,word)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-family="ui-rounded,PingFang SC,system-ui,sans-serif" font-weight="600" fill="${style.ink}">${word}</text>`
const band=y=>`<svg y="${y}" width="716" height="91" viewBox="0 26 432 55">${parts.paper}</svg>`
const sheet=background(716,874)+band(0)+g(parts.plate,358,46,1.74)+
  text(358,55,title.length>5?23:28,title)+g(parts.back,66,45,1.7)+g(parts.menu,650,45,1.75)+
  stickers.map((_,i)=>g(get('s'+i),24+i%4*170,104+Math.floor(i/4)*147,1.28)).join('')+
  line('M39 555Q341 552 677 555',1.42,style.rule)+g(get('bubbleA'),49,585,1.28)+g(get('bubbleB'),403,585,1.28)+
  text(181,615,20,board[0])+text(535,615,20,board[1])+g(parts.cornerA,48,626,.86)+g(parts.cornerB,407,628,.87)+
  g(scene,187,636,.95)+g(get('left'),102,703,1.23)+g(get('right'),615,703,1.21)+
  band(783)+g(parts.mic,62,828,1.66)+g(parts.plus,188,828,1.55)+g(parts.think,355,830,1.57)+
  g(parts.quote,517,828,1.86)+g(parts.send,651,828,1.68)
save('素材合看.svg',svg(title,sheet,'0 0 716 874',1432,1748))
const files=[...items,{file:'素材合看.svg',png:'theme-sheet.png',width:1432,height:1748}]
writeFileSync('manifest.json',JSON.stringify({slug,files},null,2))
defs.set('mark',parts.mark)
const SKY=accents.map(([x,y,body])=>`<svg viewBox="-24 -24 48 48" style="left:${(x/4.02).toFixed(1)}%;top:${y}%">${body}</svg>`).join('')
const DEFS=grain+Array.from(defs,([id,body])=>'<g id="art-'+id+'">'+body+'</g>').join('\n')
const BRUSH=['crayon.mjs','bubbles.mjs'].map(f=>readFileSync(f,'utf8').replace(/^import .*$/gm,'').replaceAll('export ','')).join('\n')
const fields={SKY,DEFS,BRUSH,TITLE:title,SOUND:theme.soundName,SECONDS:seconds,TIME:theme.time,HINT:theme.hint,
  PAPER:style.paper,TINT:style.tint,RULE:style.rule,INK:style.ink,SYNTH:sound.toString(),
  CONFIG:JSON.stringify({style,lead,seconds,lines}).replaceAll('<','\\u003c'),ITEMS:JSON.stringify(items)}
const page=readFileSync('preview.html','utf8').replace(/__([A-Z]+)__/g,(_,key)=>fields[key])
save('index.html',page)
save('README.md',`# ${title} · 可可蜡笔

${theme.story}

<p align="center">
  <img src="chat-preview.png" width="34%" alt="${title}聊天样张">
  <img src="theme-sheet.png" width="60%" alt="表情、气泡与小控件">
</p>

## 试一试

解压后打开 index.html。点左上角看壁纸，轻点回来。中间名牌可以改备注，右上角打开素材册，点单件可保存 SVG。加号选表情，发送键试发文字。麦克风键插入一条${theme.soundName}样例，点消息才会在浏览器里合成播放。聊天保留在当前页面。

## 挑一件

- [表情](表情/) 和 [头像](头像/) 有十二枚表情、两张头像，均附透明 PNG。
- [壁纸](壁纸/) 有 1206 × 2622 整页壁纸和独立场景《${theme.sceneName}》，两件都附 PNG。
- [气泡](气泡/) 有两种空白气泡、两件上沿和两枚角标，聊天时轮廓按文字尺寸重画。
- [控件](控件/) 有五枚按键、名牌、底纸、引用和思考状态。

## 改原稿

用 Node.js 在本目录运行 \`node source/build.mjs\` 可重建离线页、[素材合看](素材合看.svg)和 31 件独立 SVG。PNG 随包附送。[原画](source/art.mjs)里有角色、笔触配色、气泡轮廓、点缀和台词，[可可蜡笔](source/crayon.mjs)负责线条和纸纹。
`)
