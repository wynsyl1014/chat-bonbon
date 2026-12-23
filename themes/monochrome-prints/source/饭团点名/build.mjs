import {mkdirSync,readFileSync,writeFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {dirname} from 'node:path'
import * as pandas from './pandas.mjs'
import * as original from './picnic.mjs'
import {makeCollection} from './collection.mjs'
import {sesamePaper} from './sesame.mjs'

process.chdir(import.meta.dirname)
const picnic=process.argv.includes('--sesame')
const background=picnic?sesamePaper(true):original.paper()
const screen=background+original.dialogue
const {pieces,collection}=makeCollection(pandas,{...original,screen})
const dir=picnic?'dist/黑白印花':'dist'
const catalog=[]
function save(file,title,w,h,art,z) {
  mkdirSync(dir+'/svg/'+dirname(file),{recursive:true})
  writeFileSync(dir+'/svg/'+file+'.svg',pandas.svg(w,h,art,z))
  catalog.push({file,title})
}
for(const {group,id,title,w,h,art,z} of pieces)save(group+'/'+id,title,w,h,art,z)
save('聊天','聊天整屏',402,874,screen,3)
save('壁纸','饭团壁纸',402,874,picnic?sesamePaper():original.wallpaper(),3)
save('素材册','整套合看',1260,984,collection(),2)
const html=readFileSync('album.html','utf8')
  .replace('<!--CHAT-->',()=>pandas.svg(402,874,original.album(background),1))
  .replace('/*CATALOG*/',()=>JSON.stringify(catalog))
writeFileSync(dir+'/index.html',html)
if(process.argv.includes('--pack')){
  execFileSync('swift',['../再近一点/source/render.swift',dir+'/svg',dir+'/png'],{stdio:'inherit'})
  execFileSync('python3',['-c',`
from zipfile import ZipFile, ZIP_DEFLATED
from pathlib import Path
import json,sys
with ZipFile(sys.argv[3],"w",ZIP_DEFLATED) as z:
    files=["index.html"]+[f"{ext}/{piece['file']}.{ext}" for piece in json.loads(sys.argv[1]) for ext in ('svg','png')]
    for file in files:
        z.write(Path(sys.argv[2])/file,"饭团点名/"+file)
    z.writestr("饭团点名/读我.txt","解压整个文件夹，打开 index.html，点一只熊猫换一句对话。点「放大」查看单件。\\n每件都附可编辑的 SVG 和同名 PNG。表情、按键和小物为透明底。\\n")
`,JSON.stringify(catalog),dir,picnic?'饭团点名-芝麻野餐.zip':'饭团点名-黑白熊猫.zip'],{stdio:'inherit'})
}
console.log('饭团点名 · '+catalog.length+' 件')
