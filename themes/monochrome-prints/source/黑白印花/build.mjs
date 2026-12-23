import {mkdirSync,writeFileSync} from 'node:fs'
import {box,place,heart,flower,spark,c,stickers as wool} from '../再近一点/source/sheep.mjs'
import {dialogue as woolly,serif,label} from '../再近一点/source/theme.mjs'
import {lacePaper} from '../再近一点/source/lace.mjs'
import {leaf,stickers as pandas,svg} from '../饭团点名/pandas.mjs'
import {dialogue as sesame} from '../饭团点名/picnic.mjs'
import {sesamePaper} from '../饭团点名/sesame.mjs'

process.chdir(import.meta.dirname)
const left=c.svg(402,874,lacePaper(true)+woolly,3)
const right=svg(402,874,sesamePaper(true)+sesame,3)

// 给合照内的每套布纹和滤镜独立命名，在同一张矢量稿里保持各自的经纬。
const panel=(x,doc)=>{
  const art=doc.slice(doc.indexOf('>')+1,doc.lastIndexOf('</svg>'))
    .replace(/(id="|url\(#|href="#)/g,'$1p'+x+'-')
  return place(x,124,box(-4,-4,410,882,29,'#fff')+'<g clip-path="url(#page)">'+art+'</g>')
}
const frame='<defs><clipPath id="page"><rect width="402" height="874" rx="25"/></clipPath></defs>'
const heading=serif(450,64,'Monochrome Prints',40,'middle','#000')+
  label(450,94,'黑  白  印  花',15,'#151515','middle',600)+heart(380,89,.43)+heart(520,89,.43)+
  place(153,59,wool[3][2],.66,-6)+place(747,58,pandas[2][2],.78,8)+
  spark(91,41,.78)+spark(686,64,.81)+spark(805,73,.47)
const titles=flower(138,1035,.73,'#000','#fff')+label(234,1041,'再近一点  ·  羊毛花边',17,'#000','middle',600)+
  leaf(571,1035,.41,14)+label(666,1041,'饭团点名  ·  芝麻野餐',17,'#000','middle',600)
const board=box(0,0,900,1074,0,'#f1f1f1')+frame+heading+panel(33,left)+panel(465,right)+titles
mkdirSync('dist/黑白印花/svg',{recursive:true})
writeFileSync('dist/黑白印花/svg/黑白印花.svg',c.svg(900,1074,board,3))
