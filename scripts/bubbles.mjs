// 从公开的画笔与原稿生成可直接引入的浏览器组件和透明空白气泡。
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {pencil} from '../skills/milky-doodles/assets/pen.mjs'
process.chdir(fileURLToPath(new URL('../bubbles/',import.meta.url)))
const read=path=>readFileSync(path,'utf8')
const write=(path,text)=>writeFileSync(path,text.trim()+'\n')
const drawing=read('src/draw.js'),data='const themes='+read('src/themes.json')
const parts={}
for(const [,element,id,body] of read('src/illustrations.svg').matchAll(/^  <(g|pattern) id="([\w-]+)"([\s\S]*?^  <\/\1>)/gm)){
  parts[id]=pencil(`<${element} id="${id}"${body}`)
}
const prelude=read('../skills/milky-doodles/assets/pen.mjs').replaceAll('export function','function')
const pairs=read('src/pairs.js')
const snowDefs=read('src/snow.svg').match(/<defs>[\s\S]*?<\/defs>/)[0]
const light=read('materials/cream.svg').match(/<defs>[\s\S]*?<\/defs>/)[0]
const code=[prelude,data,drawing,pairs,'const palettes='+read('palettes/colors.json'),
  'const parts='+JSON.stringify(parts),'const light='+JSON.stringify(light),
  'const snowDefs='+JSON.stringify(snowDefs),
  'const finish='+JSON.stringify(read('materials/finish.css')),read('src/component.js')].join('\n')
write('bonbon.js','// Chat Bonbon · node scripts/bubbles.mjs\n(()=>{\n'+code+'\n})()')
const {themes,svg}=Function('parts','pencil','light','snowDefs',data+'\n'+drawing+'\n'+pairs+'\nreturn {themes,svg}')(parts,pencil,light,snowDefs)
for(const {id} of themes){
  const dir='pairs/'+id
  mkdirSync(dir,{recursive:true})
  for(const side of ['left','right']){
    write(dir+'/'+side+'.svg',svg(id,side,166,36))
  }
}
