import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {dirname,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {edition} from './studio.mjs'
import {design,balloon,message} from './theme.mjs'
import {sheet} from './lookbook.mjs'

const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
function offline(kit){
  const {d,parts,top,bottom,chat,back}=kit
  const items=parts.map(({file,name,stamp})=>({file,name,stamp,
    drawer:['表情','照片','文件','通话','重试','接口','停止'].includes(name)}))
  const info={avatars:chat.avatars,skins:chat.skins,title:d.name,nick:d.nick,pitch:755}
  const script='const items='+JSON.stringify(items)+'\nconst info='+JSON.stringify(info)+'\n'+balloon+'\n'+message+'\n'
  const art=parts.map(a=>a.art).join('')
  const defs=d.svg(1,1,art,1).split(art)[0].replace(/^<svg[^>]*>/,'')
  const template=read('preview.html')
  const tags={'<!--BACK-->':defs+back,'<!--TOP-->':top,'<!--ROWS-->':chat.art,'<!--BOTTOM-->':bottom,
    '/*DATA*/':script,'/*UI*/':read('preview.js'),THEME_NAME:d.name,HEIGHT:chat.h,ENGLISH:d.english,
    PARTNER:d.friend,DEEP:d.deep,PALE:d.pale,ACCENT:d.accent,SURFACE:d.paper}
  return Object.entries(tags).reduce((s,[k,v])=>s.replaceAll(k,()=>v),template)
}

function draw(folder){
  const kit=design(edition)
  const {parts,d}=kit
  const root=fileURLToPath(folder)
  parts.push({file:'整图/素材册',name:'素材册',w:1260,h:1130,art:sheet(kit),z:2})
  for(const {w,h,file,art,z} of parts){
    const dest=join(root,'SVG',file+'.svg')
    mkdirSync(dirname(dest),{recursive:true})
    writeFileSync(dest,d.svg(w,h,art,z))
  }
  writeFileSync(join(root,'index.html'),offline(kit))
}

draw(new URL('../',import.meta.url))
