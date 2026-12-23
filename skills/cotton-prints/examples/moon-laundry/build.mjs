import {readFileSync, mkdirSync, writeFileSync} from 'node:fs'
import {dirname} from 'node:path'
import {svg,symbols} from './source/figures.mjs'
import {screen,sheet,fullSet} from './source/atelier.mjs'

const read=file=>readFileSync(new URL('./source/'+file,import.meta.url),'utf8')
const write=(file,body)=>{
  mkdirSync(new URL(dirname(file),import.meta.url),{recursive:true})
  writeFileSync(new URL(file,import.meta.url),body)
}
const label='Moon'
const shots=['云朵邮局','被窝电台'].map((name,i)=>({path:'看稿/'+name,w:402,h:874,art:screen(i,label),scale:3}))
shots.push({path:'看稿/素材册',w:640,h:1210,art:sheet(),scale:2})
const artwork=[...fullSet(),...shots]
for(const a of artwork)write('SVG/'+a.path+'.svg',svg(a.w,a.h,a.art,a.scale))
const design=['cloth.mjs','atelier.mjs'].map(read).join('\n').replace(/^import .*$/gm,'').replaceAll('export ','')
const html=read('index.template.html')
  .replace('<!--patterns-->',()=>symbols(artwork.map(a=>a.art).join('')))
  .replace('/*design*/',()=>design)
  .replace('/*ui*/',()=>`
const parts=new Map([...document.querySelector('#base>defs').children].map(node=>[node.id||'lighting',node.outerHTML]))
${symbols.toString()}
${read('preview.js')}
`)
  .replace('/*edition*/',()=>`const firstName=${JSON.stringify(label)}`)
write('index.html',html)
