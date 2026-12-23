import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {pencil,outline} from '../../../assets/pen.mjs'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))

const defs = new Map()
for (const file of ['pups.svg','bay.svg','chat.svg']) {
  const block = readFileSync(file,'utf8').split('<defs>')[1].split('</defs>')[0]
  for(const [,tag,id,contents] of block.matchAll(/^<(\w+) id="([^"]+)"([\s\S]*?^<\/\1>)/gm)) {
    if(defs.has(id)) throw Error('重名 '+id)
    defs.set(id,pencil('<'+tag+' id="'+id+'"'+contents))
  }
}
function pack(element) {
  const deps=new Map()
  function visit(str) {
    for(const [,key] of str.matchAll(/(?:href="|url\()#([\w-]+)/g)) {
      if(deps.has(key)) continue
      if(!defs.has(key)) throw Error('缺少 '+key)
      const content=defs.get(key)
      visit(content)
      deps.set(key,content)
    }
  }
  visit(element)
  return [...deps.values()].join('\n')
}
const items = []
function save(folder,id,label,w,h,x=0,y=0,scale=1) {
  const use = '<use href="#'+id+'"/>'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w*scale}" height="${h*scale}" fill="none" stroke="#535767" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
<title>${label}</title>
<defs>
${pack(use)}
</defs>
${use}
</svg>`
  mkdirSync('../'+folder,{recursive:true})
  const src=folder+'/'+label+'.svg'
  writeFileSync('../'+src,svg)
  items.push({id,label,src,folder})
}
save('壁纸','wall','啵啵海',402,874,0,0,3)
save('壁纸','pair','吹给你的星星',320,112,-160,-68,3)
for(const [id,label] of Object.entries({starPup:'星星',bowPup:'蝴蝶结'}))save('头像',id,label,100,100,-50,-50,4)
for(const [id,label] of Object.entries({blow:'吹泡泡',catch:'接住啦',ask:'歪头',cuddle:'抱抱',peek:'探头',tears:'水漫金山',song:'哼歌',splat:'贴地',wish:'送你星星',dive:'扑通',sleep:'晚安',together:'贴贴'}))save('表情',id,label,128,112,-64,-56,4)
for(const [id,label] of Object.entries({back:'返回',menu:'更多',mic:'语音',more:'贴纸加号',send:'发送'}))save('控件',id,label,44,44,-22,-22,3)
save('控件','nameplate','双人名牌',168,52,-84,-26,3)
save('控件','paper','小心心底纸',420,117,0,0,3)
save('控件','quote','引用',28,24,-14,-12,3)
save('控件','thinking','正在想你',102,56,-51,-28,3)
for(const [id,label] of Object.entries({leanA:'星星趴边',leanB:'蝴蝶结趴边'}))save('气泡',id,label,96,70,-48,-40,3)
for(const [id,label] of Object.entries({sparkA:'角标星泡',sparkB:'角标爱心'}))save('气泡',id,label,48,48,-24,-24,3)

function bubble(side,width) {
  const pink = side==='B'
  return `
    <g class="edge">${width?outline(width,44,side):''}</g>
    <use href="#small${side}" x="${pink?'100%':'0'}" transform="translate(${pink?-21:21} -5)" />
    <use href="#gem${side}" x="${pink?'0':'100%'}" y="100%" transform="translate(${pink?4:-4} -3)"/>`
}
function sample(side) {
  const markup=bubble(side,216)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="240" viewBox="0 0 240 80" fill="none" stroke="#535767" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
<defs>${pack(markup)}</defs>
<svg x="12" y="23" width="216" height="44" overflow="visible">${markup}</svg>
</svg>`
}
for(const [side,name] of [['A','奶白星泡'],['B','桃粉心泡']]){
  defs.set('small'+side,'<g id="small'+side+'"><use href="#lean'+side+'" transform="scale(.378)"/></g>')
  defs.set('gem'+side,'<g id="gem'+side+'"><use href="#spark'+side+'" transform="scale(.44)"/></g>')
  const src='气泡/'+name+'.svg'
  writeFileSync('../'+src,sample(side))
  items.push({id:'bubble'+side,label:name,src,folder:'气泡'})
}
for (const item of items) {
  const src=readFileSync('../'+item.src,'utf8')
  const box=src.match(/viewBox="[^"]+"/)[0]
  const symbol=src.split('</defs>')[1].trim()
  item.mark='<svg '+box+'>'+symbol
}
const sheet = readFileSync('preview.html','utf8')
  .replace('__PEN__',readFileSync('../../../assets/pen.mjs','utf8').replaceAll('export function','function'))
  .replace('__A__',bubble('A')).replace('__B__',bubble('B'))
  .replace('__ITEMS__',JSON.stringify(items))
writeFileSync('../index.html',sheet.replace('__ART__',pack(sheet+items.map(item=>item.mark).join(''))))

// 以和聊天页相同的图元排成一张矢量素材页，方便整套看稿。
const stickers=items.filter(item=>item.folder==='表情').map(({id},i)=>
  `<use href="#${id}" transform="translate(${100+i%4*172} ${193+Math.floor(i/4)*149}) scale(1.13)"/>`).join('\n')
const artwork=`
  <rect width="716" height="874" fill="#e8f4f9" stroke="none"/>
  <svg width="716" height="97" viewBox="0 0 420 57"><use href="#paper"/></svg>
  <use href="#back" transform="translate(62 49) scale(1.62)"/>
  <use href="#menu" transform="translate(654 49) scale(1.62)"/>
  <use href="#nameplate" transform="translate(358 51) scale(1.94)"/>
  <text x="358" y="64" font-size="33" font-weight="600" letter-spacing="2">啵啵海</text>
  ${stickers}
  <path d="M45 586 H671" stroke="#b7d0e0" stroke-dasharray="3 9" stroke-width="2.6"/>
  <g transform="translate(45 646) scale(1.35)">
    <svg width="204" height="44" overflow="visible">${bubble('A',204)}</svg>
    <text x="102" y="28">小星</text>
  </g>
  <g transform="translate(395 646) scale(1.35)">
    <svg width="204" height="44" overflow="visible">${bubble('B',204)}</svg>
    <text x="102" y="28">小桃</text>
  </g>
  <use href="#twinkle" transform="translate(358 668) scale(1.4)"/>
  <svg y="756" width="716" height="118" viewBox="0 0 420 69"><use href="#paper"/></svg>
  <use href="#mic" transform="translate(72 810) scale(1.79)"/>
  <use href="#more" transform="translate(210 810) scale(1.79)"/>
  <use href="#send" transform="translate(349 812) scale(1.79)"/>
  <use href="#quote" transform="translate(470 805) scale(1.86)"/>
  <use href="#thinking" transform="translate(602 807) scale(1.41)"/>`
writeFileSync('../素材合看.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 716 874" width="716" height="874" fill="none" stroke="#535767" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
<title>啵啵海 · Chat Bonbon</title>
<style>text{fill:#505770;stroke:none;text-anchor:middle;font-family:ui-rounded,"PingFang SC",system-ui,sans-serif;font-weight:600}</style>
<defs>${pack(artwork)}</defs>
${artwork}
</svg>`)
