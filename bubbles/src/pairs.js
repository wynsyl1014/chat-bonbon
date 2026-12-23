// 文字放在默认插槽内。外壳跟随真实排版宽高，角饰按原尺寸落笔。
const styles={pencil:'奶色铅笔',cream:'奶霜',bun:'馒头',glaze:'亮釉',jelly:'果冻'}
const margin={left:21,top:26,right:24,bottom:15}
function pair(id){
  const entry=themes.find(t=>t.id===id)
  if(!entry)throw new RangeError('找不到气泡 '+id)
  return entry
}
function art(id,w,h,out,quiet){
  const body=pencil(draw[id](w,h,out,pair(id).colors,quiet))
  const names=[...body.matchAll(/(?:href="|url\()#([\w-]+)/g)].map(m=>m[1])
  const defs=Array.from(new Set(names),k=>parts[k]).join('')
  return '<defs>'+defs+'</defs>'+body
}
// 透明、无文字、带留白的独立 SVG，可直接作为图片交给前端。
function svg(id,side,width,height,quiet=false){
  const {left,top,right,bottom}=margin
  const w=width+left+right,h=height+top+bottom
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="-${left} -${top} ${w} ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${art(id,width,height,side==='right',quiet)}</svg>`
}
