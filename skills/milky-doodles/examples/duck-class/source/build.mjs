import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {motifs,ink,u,sky,milk,yellow} from './art.mjs'
import './classroom.mjs'
import {outline} from '../../../assets/pen.mjs'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))

function pack(element) {
  const deps=new Map()
  function visit(str) {
    for(const [,key] of str.matchAll(/(?:href="|url\()#([\w-]+)/g)) {
      if(deps.has(key)) continue
      if(!motifs.has(key)) throw Error('缺少 '+key)
      const content=motifs.get(key)
      visit(content)
      deps.set(key,content)
    }
  }
  visit(element)
  return [...deps.values()].join('\n')
}
function render(label,content,w,h,x,y,scale) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w*scale}" height="${h*scale}" fill="none" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round">
<title>${label}</title>
<defs>${pack(content)}</defs>
${content}
</svg>`
}
const items=[]
function save(folder,id,label,w,h,x=-w/2,y=-h/2,scale=3,content=u(id)) {
  const src=folder+'/'+label+'.svg'
  mkdirSync('../'+folder,{recursive:true})
  const svg=render(label,content,w,h,x,y,scale)
  writeFileSync('../'+src,svg)
  items.push({id,label,folder,svg,mark:`<svg viewBox="${x} ${y} ${w} ${h}">${content}</svg>`})
}
const poses={lesson:'今天讲圆',excuse:'我有异议',tape:'偷偷量量',huff:'哼',flood:'作业泡汤了',gold:'给你满分',nap:'趴一小会儿',dash:'下课啦',fly:'飞去找你',snack:'偷吃布丁',hugs:'抱紧紧',night:'晚安'}
for (const [id,label] of Object.entries(poses))save('表情',id,label,128,112,-64,-56,4)
save('壁纸','wall','小鸭下课啦',402,874,0,0)
save('壁纸','scene','还得添副眼镜',270,132)
for(const [id,label] of Object.entries({miniHead:'看到啦',rest:'闭眼小花'}))save('头像',id,label,80,80,-40,-43,5)
for(const [id,label] of Object.entries({back:'返回',menu:'更多',mic:'语音',more:'表情加号',send:'发送'}))save('控件',id,label,44,44)
save('控件','nameplate','值日名牌',184,52)
save('控件','paper','方格本',420,117,0,0)
save('控件','quote','引用',28,24)
save('控件','thinking','想一想',102,66)
for (const [id,label] of Object.entries({leanA:'探出头',leanB:'打个盹'}))save('气泡',id,label,86,72,-43,-58)
for (const [id,label] of Object.entries({sparkA:'小雏菊',sparkB:'短铅笔'}))save('气泡',id,label,50,50)

const colors={A:milk,B:yellow}
function bubble(side,w,h) {
  const right=side==='B'
  return `<g class="edge">${w?outline(w,h,side,colors[side],ink):''}</g>
    <use href="#small${side}" x="${right?'100%':'0'}" transform="translate(${right?-18:18} 0)"/>
    <use href="#gem${side}" x="${right?'0':'100%'}" y="100%" transform="translate(${right?5:-5} -2)"/>`
}
function sample(side,w=206,h=36) {
  return `<svg width="${w}" height="${h}" overflow="visible">${bubble(side,w,h)}</svg>`
}
save('气泡','bubbleA','奶白雏菊',232,70,-13,-23,3,sample('A'))
save('气泡','bubbleB','布丁铅笔',232,70,-13,-23,3,sample('B'))

const stickers=Object.keys(poses).map((id,i)=>u(id,100+i%4*172,193+Math.floor(i/4)*149,1.13)).join('\n')
const paper=y=>`<svg y="${y}" width="716" height="${y?118:97}" viewBox="0 22 420 ${y?69:57}">${u('paper')}</svg>`
const board=`
  <style>text{fill:#4f5860;stroke:none;text-anchor:middle;font-family:ui-rounded,"PingFang SC",system-ui,sans-serif;font-weight:600}</style>
  <rect width="716" height="874" fill="${sky}" stroke="none"/>
  ${paper(0)}
  ${u('back',62,49,1.62)}${u('menu',654,49,1.62)}${u('nameplate',358,49,2.04)}
  <text x="358" y="64" font-size="29" letter-spacing="1">小鸭下课啦</text>
  ${stickers}
  <path d="M45 586 H671" stroke="#b0d6bd" stroke-dasharray="3 9" stroke-width="2.6"/>
  <g transform="translate(45 646) scale(1.35)">
    ${sample('A')}
    <text x="103" y="24">鸭鸭老师</text>
  </g>
  <g transform="translate(393 646) scale(1.35)">
    ${sample('B')}
    <text x="103" y="24">团子同学</text>
  </g>
  ${u('daisy',358,668,1.24)}
  ${paper(756)}
  ${u('mic',72,813,1.79)}${u('more',210,813,1.79)}${u('send',349,812,1.96)}
  ${u('quote',470,808,1.86)}${u('thinking',602,802,1.41)}`
writeFileSync('../素材合看.svg',render('小鸭下课啦 · Chat Bonbon',board,716,874,0,0,1))

const pen=readFileSync('../../../assets/pen.mjs','utf8').replaceAll('export function','function')
const sheet=readFileSync('preview.html','utf8')
  .replaceAll('__INK__',ink).replaceAll('__SKY__',sky)
  .replace('__PEN__',()=>pen).replace('__COLORS__',JSON.stringify(colors))
  .replace('__A__',bubble('A')).replace('__B__',bubble('B'))
  .replace('__ITEMS__',()=>JSON.stringify(items))
writeFileSync('../index.html',sheet.replace('__ART__',()=>pack(sheet+items.map(item=>item.mark).join(""))))
