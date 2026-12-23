// 文字放在默认插槽内。外壳跟随真实排版宽高，角饰按原尺寸落笔。
const styles={pencil:'奶色铅笔',cream:'奶霜',bun:'馒头',glaze:'亮釉',jelly:'果冻'}
const margin={left:21,top:26,right:24,bottom:15}
function pair(id){
  const entry=themes.find(t=>t.id===id)
  if(!entry)throw new RangeError('找不到气泡 '+id)
  return entry
}
// 网页沿用材质册的奶霜表面。独立 SVG 以同一束光和两层渐变画出底色。
function snowSurface(w,h,milk){
  const angle=21*Math.PI/180,dx=Math.sin(angle),dy=Math.cos(angle)
  const radius=(w*dx+h*dy)/2,x=w/2,y=h/2
  const rect=`width="${w}" height="${h}" rx="16.5"`
  return `<linearGradient id="tint" gradientUnits="userSpaceOnUse" x1="${x-radius*dx}" y1="${y-radius*dy}" x2="${x+radius*dx}" y2="${y+radius*dy}">
      <stop stop-color="#fff"/><stop offset=".56" stop-color="${milk}" stop-opacity=".33"/><stop offset="1" stop-color="${milk}" stop-opacity=".9"/>
    </linearGradient>
    <radialGradient id="glow" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(${w} ${h*.05}) scale(44 45)">
      <stop stop-color="${milk}" stop-opacity=".54"/><stop offset="1" stop-color="${milk}" stop-opacity="0"/>
    </radialGradient>
    <g filter="url(#cottonLift)"><rect ${rect} fill="#fff"/><rect ${rect} fill="url(#tint)"/><rect ${rect} fill="url(#glow)"/></g>`
}
function snowfall(w,h,out,quiet){
  const left=out?use('flake',5,2,.77,-15):use('bank',0,0,1)
  const right=out?use('snowball',w-1,h-4,1,9):use('crystal',w-4,h-3,1,15)
  return (quiet?'':left)+right
}
function art(id,w,h,out,quiet,standalone=false){
  if(id==='snow'){
    const milk=pair(id).colors[out?1:0]
    return light+snowDefs+(standalone?snowSurface(w,h,milk):'')+snowfall(w,h,out,quiet)
  }
  const body=pencil(draw[id](w,h,out,pair(id).colors,quiet))
  const names=[...body.matchAll(/(?:href="|url\()#([\w-]+)/g)].map(m=>m[1])
  const defs=Array.from(new Set(names),k=>parts[k]).join('')
  return '<defs>'+defs+'</defs>'+body
}
// 透明、无文字、带留白的独立 SVG，可直接作为图片交给前端。
function svg(id,side,width,height,quiet=false){
  const {left,top,right,bottom}=margin
  const w=width+left+right,h=height+top+bottom
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="-${left} -${top} ${w} ${h}" fill="none" stroke-linecap="round" stroke-linejoin="round">${art(id,width,height,side==='right',quiet,true)}</svg>`
}
