import {readFileSync} from 'node:fs'
// 每个顶层图案从行首开始。按引用顺序只取当前 SVG 用到的图案。
const source=readFileSync(new URL('./patterns.svg',import.meta.url),'utf8')
const defs=source.slice(source.indexOf('<defs>')+6,source.lastIndexOf('</defs>')).trim()
const parts=new Map(defs.split(/\n(?=<[a-z])/).map(piece=>[
  piece.startsWith('<style>')?'lighting':piece.match(/^<\w+ id="([^"]+)"/)[1],piece
]))
export function symbols(body){
  const found=new Set()
  function visit(text){
    for (const [,id] of text.matchAll(/(?:href="#|url\(#)([\w-]+)/g)){
      if(!parts.has(id)||found.has(id))continue
      found.add(id)
      visit(parts.get(id))
    }
  }
  visit(body)
  if(found.has('cast'))found.add('lighting')
  return '<defs>'+[...found].map(id=>parts.get(id)).join('\n')+'</defs>'
}
export function svg(w,h,body,scale=3){
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w*scale}" height="${h*scale}" viewBox="0 0 ${w} ${h}">\n${symbols(body)}\n${body}\n</svg>\n`
}
