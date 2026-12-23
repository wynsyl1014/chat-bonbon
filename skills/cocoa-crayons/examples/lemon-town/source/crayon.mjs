// 可可蜡笔。笔尖走过的地方，纸纹会把一笔分成深浅不同的几股。
export const cocoa = '#422922'
const n = x => +x.toFixed(1)
const pt = (x,y) => n(x)+' '+n(y)
function noise(seed) {
  return () => ((seed = Math.imul(seed,1664525)+1013904223 >>> 0) / 4294967296)
}

// One tile of irregular, short diagonal rubs. The long marks follow the side of the crayon.
function paper() {
  const rand=noise(1113)
  function rubs(count, size, slope, w, color, opacity) {
    let d=''
    for(let i=0;i<count;i++){
      const x=rand()*39,y=rand()*39,dx=size*(0.25+rand()),dy=dx*(slope+rand()*.26)
      d+='M'+pt(x,y)+'l'+pt(dx,dy)
      // Wrap the strokes so the tile has no seam.
      if(x+dx>39)d+='M'+pt(x-39,y)+'l'+pt(dx,dy)
      if(y+dy<0)d+='M'+pt(x,y+39)+'l'+pt(dx,dy)
      if(y+dy>39)d+='M'+pt(x,y-39)+'l'+pt(dx,dy)
    }
    return '<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" opacity="'+opacity+'"/>'
  }
  const white='#fffefa'
  return '<pattern id="wax" width="39" height="39" patternUnits="userSpaceOnUse" stroke-linecap="round">'+
    rubs(80,6,-.94,1.45,'#87421e',.078)+rubs(60,3,-.82,.84,white,.23)+
    rubs(32,5,.66,1.1,white,.16)+rubs(76,.75,-.7,.84,white,.37)+rubs(98,.55,-1,.67,'#7c462e',.14)+
    '</pattern><pattern id="tooth" width="39" height="39" patternUnits="userSpaceOnUse" stroke-linecap="round">'+
    rubs(269,.54,-.8,.73,white,.50)+rubs(170,1.2,-1.14,.58,'#ffdfbf',.33)+'</pattern>'
}
export const grain=paper()

// Walk absolute Béziers in small steps, carrying pressure over the joins.
function trace(d,width) {
  if(/[a-zA-Z]/.test(d.replace(/[MLCQZ]/g,''))) throw Error('粗笔路径请使用大写 M L Q C Z · '+d)
  const tokens=d.match(/[MLCQZ]|-?[\d.]+/g)
  const rnd=noise([...d].reduce((h,c)=>Math.imul(h,31)+c.charCodeAt(0),91))
  let i=0,x=0,y=0,sx,sy,cmd,offset=0,debt=0,rough='',fray=''
  const read=()=>+tokens[i++]
  while(i<tokens.length) {
    if(/[A-Z]/.test(tokens[i]))cmd=tokens[i++]
    if(cmd==='M'){
      sx=x=read();sy=y=read();rough+='M'+pt(x,y)+'L';cmd='L'
      continue
    }
    const a=x,b=y
    const q=cmd==='Q'||cmd==='C',c=cmd==='C'
    const u=q?read():a,v=q?read():b,h=c?read():u,k=c?read():v
    x=cmd==='Z'?sx:read();y=cmd==='Z'?sy:read()
    const length=Math.hypot(u-a,v-b)+Math.hypot(h-u,k-v)+Math.hypot(x-h,y-k)
    const steps=Math.max(1,Math.ceil(length/1.25))
    let ox=a,oy=b
    for(let j=1;j<=steps;j++){
      const t=j/steps,r=1-t
      const at=(p,f,g,e)=>c?r*r*r*p+3*r*r*t*f+3*r*t*t*g+t*t*t*e:q?r*r*p+2*r*t*f+t*t*e:r*p+t*e
      const px=at(a,u,h,x),py=at(b,v,k,y),dx=px-ox,dy=py-oy
      const mag=Math.hypot(dx,dy)||1
      offset=offset*.7+(rnd()-.5)*width*.25
      const jitter=(offset+(rnd()-.5)*width*.29)/mag
      rough+=pt(px-dy*jitter,py+dx*jitter)+' '
      debt+=mag
      if(debt>1.75){
        const edge=(rnd()>.5?1:-1)*width*(.31+.34*rnd())/mag
        fray+='M'+pt(px-dy*edge,py+dx*edge)+'l'+pt(dx*.85,dy*.85)
        debt=0
      }
      ox=px;oy=py
    }
    if(cmd==='Z')rough+='Z'
  }
  return [rough.trim(),fray]
}

export const group=(content,x=0,y=0,scale=1,angle=0)=>'<g transform="translate('+pt(x,y)+') rotate('+angle+') scale('+scale+')">'+content+'</g>'
export function line(d,w=2.7,color=cocoa) {
  const pen=(p,width,ink,o)=>'<path d="'+p+'" stroke-width="'+n(width)+'" stroke="'+ink+'" opacity="'+o+'"/>'
  if(w<1.4)return pen(d,w,color,.91)
  const [rough,fray]=trace(d,w)
  return '<g fill="none">'+pen(d,w*1.32,color,.23)+pen(rough,w*.89,color,.99)+
    (fray?pen(fray,w*.32,color,.65):'')+pen(d,w*1.1,'url(#tooth)',.86)+'</g>'
}
export function shape(d,fill,w=2.75,color=cocoa,texture=1) {
  return '<path fill="'+fill+'" d="'+d+'"/>'+
    (texture?'<path fill="url(#wax)" opacity="'+texture+'" d="'+d+'"/>':'')+
    (w?line(d,w,color):'')
}
export function oval(x,y,a,b,fill,w=0,color=cocoa,texture=0) {
  const d='M'+pt(x-a,y)+'C'+[x-a,y-.58*b,x-.54*a,y-b,x,y-b,x+.61*a,y-b,x+a,y-.52*b,x+a,y,x+a,y+.54*b,x+.56*a,y+b,x,y+b,x-.6*a,y+b,x-a,y+.58*b,x-a,y].map(n).join(' ')+'Z'
  return shape(d,fill,w,color,texture)
}

// Self-contained SVG. All textures live in the same file as the drawing.
export function svg(title,body,view='0 0 160 160',width=640,height=640) {
  const safe=title.replaceAll('&','&amp;').replaceAll('<','&lt;')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${view}" fill="none" stroke-linejoin="round" stroke-linecap="round">
<title>${safe}</title><defs>${grain}</defs>
${body}
</svg>`
}
