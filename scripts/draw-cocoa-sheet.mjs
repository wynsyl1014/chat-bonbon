// 在 Mac 上运行 node scripts/draw-cocoa-sheet.mjs，直接用三套主题的 SVG 原画排版。
import { mkdtempSync, writeFileSync, unlinkSync, rmdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL, fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'
import { group, line, svg } from '../skills/cocoa-crayons/assets/crayon.mjs'
import { stickers } from '../skills/cocoa-crayons/examples/cocoa-bear/source/bakery.mjs'
import { theme as lemon } from '../skills/cocoa-crayons/examples/lemon-town/source/art.mjs'
import { theme as sea } from '../skills/cocoa-crayons/examples/sea-breeze/source/art.mjs'

const width = 936, band = 333
function panel(title, paper, edge, drawings) {
  const label = '<text x="468" y="33" fill="#533529" font-size="21" font-weight="600" text-anchor="middle" font-family="PingFang SC,system-ui,sans-serif">'+title+'</text>'
  return '<rect width="936" height="333" fill="'+paper+'"/>'+
    line('M40 24Q182 22 379 24M557 24Q719 26 896 24',1.9,edge)+
    line('M389 20L394 24L389 28M547 20L542 24L547 28',2.6,edge)+label+
    drawings.map((body,i)=>group(body,26+150*(i%6),46+137*Math.floor(i/6),.84)).join('')
}
const body = [
  panel('点心电台','#fff8ef','#e8b6a4',stickers.map(([,paint])=>paint())),
  panel(lemon.title,lemon.style.paper,'#e5c05d',lemon.stickers.map(([,art])=>art)),
  panel(sea.title,sea.style.paper,'#90cbdc',sea.stickers.map(([,art])=>art))
].map((content,i)=>group(content,0,i*band)).join('')

const root = new URL('../skills/cocoa-crayons/',import.meta.url)
const dir = mkdtempSync(join(tmpdir(),'cocoa-'))
const sheet = join(dir,'stickers.svg')
const job = { svg:pathToFileURL(sheet).href, png:new URL('references/stickers.png',root).href, width:2*width, height:6*band }
writeFileSync(sheet,svg('可可蜡笔 · 三十六枚表情',body,'0 0 '+width+' '+3*band,job.width,job.height))
try {
  execFileSync('swift',[fileURLToPath(new URL('scripts/render.swift',root))],{input:JSON.stringify([job])})
} finally {
  unlinkSync(sheet)
  rmdirSync(dir)
}
