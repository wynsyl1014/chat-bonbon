// Prepare an editable, portable project under the artwork's dist/ folder.
import {copyFileSync, mkdirSync} from 'node:fs'
import {resolve,join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'

const [folder,flag]=process.argv.slice(2)
if(!folder)throw Error('用法：node assemble.mjs 画稿目录 [--pack]')
const path=resolve(folder),out=join(path,'dist'),src=join(out,'source')
const here=fileURLToPath(new URL('.',import.meta.url))
mkdirSync(src,{recursive:true})
for(const file of ['build.mjs','crayon.mjs','bubbles.mjs','preview.html'])
  copyFileSync(join(here,'../assets',file),join(src,file))
copyFileSync(join(path,'art.mjs'),join(src,'art.mjs'))
execFileSync(process.execPath,[join(src,'build.mjs')],{stdio:'inherit'})
if(flag==='--pack')execFileSync('python3',[join(here,'pack.py'),out],{stdio:'inherit'})
