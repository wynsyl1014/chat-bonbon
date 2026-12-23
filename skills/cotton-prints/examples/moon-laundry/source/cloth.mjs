export const use = (id,x,y,s=1,r=0,fill='') =>
  `<use href="#${id}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})" ${fill ? 'fill="'+fill+'"' : ''}/>`
export const star = ([x,y,s,r=0,c='#413943']) => use('star',x,y,s,r,c)
export const scatter = list => list.map(star).join('')
export const rect = (x,y,w,h,fill,alpha=1) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" opacity="${alpha}"/>`
export const spot = (x,y,w,h,id,a=1) =>
  `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="url(#${id})" opacity="${a}"/>`
export const put = (x,y,art) => `<g transform="translate(${x} ${y})">${art}</g>`

// 布面稿在键底上加经纬与绒毛，两种键面共用弧度和受光。
export function key(id,w,h,pattern,base='milk',r=Math.min(w*.45,h*.48)) {
  const cloth=`${pattern}
    ${rect(0,0,w,h,'url(#gauze)',.12)}${rect(0,0,w,h,'url(#lint)',.052)}`
  return keyBase(id,w,h,cloth,base,r)
}

export function keyBase(id,w,h,pattern,base,r) {
  const a=r*.37, b=w-a, c=h-a
  const d=`M${r} 0H${w-r}C${b} 0 ${w} ${a} ${w} ${r}V${h-r}C${w} ${c} ${b} ${h} ${w-r} ${h}H${r}C${a} ${h} 0 ${c} 0 ${h-r}V${r}C0 ${a} ${a} 0 ${r} 0Z`
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>
  <g filter="url(#cast)"><g filter="url(#pillow)"><g clip-path="url(#${id})">
    ${rect(0,0,w,h,'url(#'+base+')')}${pattern}
  </g></g></g>`
}
