import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {group as g, grain, line} from './crayon.mjs'
import {stickers} from './bakery.mjs'
import {scene, wallpaper, stationery, keys, faces, nameplate, garnishes, straw, sprinkles} from './station.mjs'
import {bubble,crown} from './bubbles.mjs'

process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const out='..'
function svg(title,body,view,width,height) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${view}" fill="none" stroke-linejoin="round" stroke-linecap="round">
<title>${title}</title><defs>${grain}</defs>
${body}
</svg>`
}
const items=[]
const defs=new Map()
function add(folder,id,label,body,w,h,x=-w/2,y=-h/2,density=3){
  const view=[x,y,w,h].join(' ')
  const width=w*density,height=h*density
  const text=svg(label,body,view,width,height)
  mkdirSync(out+'/'+folder,{recursive:true})
  writeFileSync(out+'/'+folder+'/'+label+'.svg',text)
  items.push({folder,id,label,view,width,height})
  defs.set(id,body)
}
const ids=['whisk','hello','donut','dash','tears','mail','sulk','crunch','jelly','fizz','love','sleep']
stickers.forEach(([label,paint],i)=>add('表情',ids[i],label,g(paint(),8,0,.7),128,112,0,0,4))
add('头像','dj','可可小熊',faces[0],80,80,-40,-40,5)
add('头像','singer','樱桃奶泡',faces[1],80,80,-40,-40,5)
add('壁纸','wall','点心电台',wallpaper(),402,874,0,0)
add('壁纸','show','两秒钟的点播',scene(),360,158,0,0)
for(const [id,label] of Object.entries({back:'返回',menu:'更多',mic:'语音',plus:'表情加号',send:'发送'}))
  add('控件',id,label,keys[id],44,44)
add('控件','plate','双人名牌',nameplate,208,54)
add('控件','paper','糖粒底纸',stationery(),432,108,0,0)
add('控件','quote','引用',keys.quote,28,28)
add('控件','think','想一想',keys.think,108,56)
for(const side of ['A','B']){
  const a=side==='A'
  add('气泡','bubble'+side,a?'香草奶油白':'浅焦糖杏',bubble(206,36,side),224,62,-9,-18)
  add('气泡','tip'+side,a?'奶泡尖':'小熊耳朵',crown(side),48,22,a?-10:-7,-15)
  add('气泡','corner'+side,a?'蓝莓角标':'可颂角标',garnishes[a?0:1],50,44)
}

const get=id=>defs.get(id)
const text=(x,y,size,word)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-family="ui-rounded,PingFang SC,system-ui,sans-serif" font-weight="600" fill="#563527">${word}</text>`
const band=y=>`<svg y="${y}" width="716" height="91" viewBox="0 26 432 55">${get('paper')}</svg>`
const board='<rect width="716" height="874" fill="#fffbef"/>'+band(0)+g(get('plate'),358,46,1.77)+
  text(358,56,30,'点心电台')+g(get('back'),66,45,1.67)+g(get('menu'),650,45,1.78)+
  ids.map((id,i)=>g(get(id),24+i%4*170,104+Math.floor(i/4)*147,1.28)).join('')+
  line('M39 555Q341 552 677 555',1.4,'#e8c69a')+
  g(get('bubbleA'),49,585,1.28)+g(get('bubbleB'),403,585,1.28)+
  text(181,615,20,'今天想听什么？')+text(535,615,20,'可颂，刚出炉的！')+
  g(get('cornerA'),48,626,.88)+g(get('cornerB'),407,628,.87)+
  g(get('show'),187,636,.95)+g(get('dj'),102,703,1.23)+g(get('singer'),615,703,1.21)+
  band(783)+g(get('mic'),62,828,1.66)+g(get('plus'),188,828,1.55)+g(get('think'),355,830,1.57)+
  g(get('quote'),517,828,1.86)+g(get('send'),651,828,1.68)
writeFileSync(out+'/素材合看.svg',svg('可可小熊与奶泡 · 点心电台',board,'0 0 716 874',1432,1748))
defs.set('straw',straw)
const sky=sprinkles.map(([x,y,body])=>`<svg viewBox="-24 -24 48 48" style="left:${(x/4.02).toFixed(1)}%;top:${y}%">${body}</svg>`).join('')
const symbols=Array.from(defs,([id,body])=>'<g id="art-'+id+'">'+body+'</g>').join('\n')
const pen=['./crayon.mjs','bubbles.mjs'].map(f=>readFileSync(f,'utf8').replace(/^import .*$/gm,'').replaceAll('export ','')).join('\n')
const page=readFileSync('preview.html','utf8').replace('__BRUSH__',()=>pen)
  .replace('__SKY__',()=>sky).replace('__DEFS__',()=>grain+symbols).replace('__ITEMS__',()=>JSON.stringify(items)).replace('__SVG__',()=>svg.toString())
writeFileSync(out+'/index.html',page)
