// Cotton Prints · 从布片、五官到奶霜键面。仅依赖标准 JavaScript。
// 画稿中传入的路径与 SVG 片段由画手编写，动态文字请用 text() 转义。
export const text = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export const path = (d,fill,opacity=1) => `<path d="${d}" fill="${fill}" opacity="${opacity}"/>`
export const place = (x,y,body,scale=1,angle=0) =>
  `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${body}</g>`

const eyes = 'M-10 1Q-6-2-5 3C-4 10-12 9-10 1M5 3C5-2 11-1 10 4 10 9 5 9 5 3'
const sleeper = 'M-12 4Q-8 13-3 4Q-7 8-12 4M3 4Q8 13 12 4Q8 8 3 4'
const joy = 'M-13 5Q-8-6-3 5Q-8 0-13 5M3 5Q8-6 13 5Q8 0 3 5'
const mitt = 'M-9 1C-9-9 7-11 9-1 12 10-10 11-9 1'

export function eyesFor(mood='open', ink='#231b19'){
  return path({open:eyes,sleep:sleeper,smile:joy}[mood],ink)
}
export const paw = (x,y,paint,scale=1,angle=0) => place(x,y,path(mitt,paint),scale,angle)

// 留出画手自定的身体与道具，前爪最后压住道具。
export function hug({body='',head,prop,paws,spread=24,y=26,scale=1.18}){
  return body + head + prop + paw(-spread,y,paws,scale,10) + paw(spread,y,paws,scale,-10)
}

export function createCotton({
  prefix='cp', pitch=1, warp='#241a26', knot='#180d08', speck='#0f0000', thread='#fff7ed',
  fiber=[.18,.11,.09], shade, check=['#a6bbcf','#eef6f9','#fffdf8'], repeat=14, angle=-12,
  vanilla=['#fffefd','#fffdf9','#f5efe9'], mist=['#fefeff','#f5f9fb','#dcebf3']
}={}){
  const ref = name => `url(#${prefix}-${name})`
  const library = new Map()
  function add(name,markup){
    library.set(prefix+'-'+name,markup)
  }
  add('gauze',`<pattern id="${prefix}-gauze" width="1.66" height="1.86" patternUnits="userSpaceOnUse" patternTransform="scale(${pitch})">
    <path stroke="${warp}" opacity=".2" stroke-width=".42" d="M.47 0V1.86M0 .52H1.66"/>
    <path stroke="#fff" opacity=".31" stroke-width=".39" d="M1.29 0V1.86M0 1.44H1.66"/>
  </pattern>`)
  add('fleck',`<pattern id="${prefix}-fleck" width="3.3" height="3.3" patternUnits="userSpaceOnUse" patternTransform="scale(${pitch})">
    <path d="M.3 0V3.3M0 .49H3.3" stroke="${knot}" opacity=".36" stroke-width=".47"/>
    <path d="M2.1 0V3.3M0 2H3.3" stroke="${thread}" opacity=".41" stroke-width=".42"/>
    <circle cx=".45" cy=".55" r=".61" fill="${speck}" opacity=".4"/>
  </pattern>`)
  add('grain',`<filter id="${prefix}-grain" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency=".86" numOctaves="3" stitchTiles="stitch"/>
    <feColorMatrix values="0 0 0 0 ${fiber[0]}  0 0 0 0 ${fiber[1]}  0 0 0 0 ${fiber[2]}  .7 .7 .7 0 -.86"/>
  </filter>`)
  add('lint',`<pattern id="${prefix}-lint" width="96" height="96" patternUnits="userSpaceOnUse">
    <rect width="96" height="96" filter="url(#${prefix}-grain)"/>
  </pattern>`)
  add('cottonLift',`<filter id="${prefix}-cottonLift" x="-25%" y="-40%" width="150%" height="200%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="3.8" result="soft"/>
    <feOffset in="soft" dx="-2.2" dy="-3.4"/>
    <feComposite in="SourceAlpha" operator="out" result="lower"/>
    <feFlood flood-color="${shade ?? '#635763'}" flood-opacity=".15"/>
    <feComposite in2="lower" operator="in" result="shade"/>
    <feOffset in="soft" dx="1.5" dy="3.2"/>
    <feComposite in="SourceAlpha" operator="out" result="upper"/>
    <feFlood flood-color="#fff" flood-opacity=".52"/>
    <feComposite in2="upper" operator="in" result="light"/>
    <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge>
    <feDropShadow dx=".5" dy="1.35" stdDeviation="1.3" flood-color="${shade ?? '#716058'}" flood-opacity=".19"/>
  </filter>`)
  add('pillow',`<filter id="${prefix}-pillow" x="-40%" y="-50%" width="190%" height="205%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="4.6" result="wide"/>
    <feGaussianBlur in="SourceAlpha" stdDeviation="1.45" result="small"/>
    <feOffset in="wide" dx="-3.65" dy="-6"/>
    <feComposite in="SourceAlpha" operator="out" result="shadeMask"/>
    <feFlood flood-color="${shade ?? '#5f5661'}" flood-opacity=".21"/>
    <feComposite in2="shadeMask" operator="in" result="shade"/>
    <feOffset in="small" dx="-1.45" dy="-.6"/>
    <feComposite in="SourceAlpha" operator="out" result="edgeMask"/>
    <feFlood flood-color="${shade ?? '#2f292b'}" flood-opacity=".21"/>
    <feComposite in2="edgeMask" operator="in" result="edge"/>
    <feOffset in="wide" dx="3" dy="4.6"/>
    <feComposite in="SourceAlpha" operator="out" result="lightMask"/>
    <feFlood flood-color="#fff" flood-opacity=".78"/>
    <feComposite in2="lightMask" operator="in" result="light"/>
    <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/><feMergeNode in="edge"/><feMergeNode in="light"/></feMerge>
  </filter>`)
  add('cast',`<filter id="${prefix}-cast" x="-40%" y="-45%" width="185%" height="200%" color-interpolation-filters="sRGB">
    <feDropShadow dx="2.15" dy=".7" stdDeviation="1.3" flood-color="${shade ?? '#504943'}" flood-opacity=".34"/>
    <feDropShadow dx="2.65" dy="3" stdDeviation="4.4" flood-color="${shade ?? '#888679'}" flood-opacity=".17"/>
  </filter>`)
  add('check',`<pattern id="${prefix}-check" width="${repeat}" height="${repeat}" viewBox="0 0 14 14"
      patternUnits="userSpaceOnUse" patternTransform="rotate(${angle})">
    <rect width="14" height="14" fill="${check[0]}"/>
    <path d="M0 0H7V14H0ZM0 0H14V7H0Z" fill="${check[1]}" opacity=".74" fill-rule="evenodd"/>
    <path d="M0 0H7V7H0Z" fill="${check[2]}" opacity=".98"/>
  </pattern>`)
  function gradient(name,colors,x,y,mid){
    add(name,`<linearGradient id="${prefix}-${name}" x2="${x}" y2="${y}"><stop stop-color="${colors[0]}"/><stop offset="${mid}" stop-color="${colors[1]}"/><stop offset="1" stop-color="${colors[2]}"/></linearGradient>`)
  }
  gradient('vanilla',vanilla,.2,1,.58)
  gradient('mist',mist,.74,.92,.34)

  // 在同一块裁片内印好底色与耳芯，再一起织入纹理。五官放在外层。
  function cloth(d,paint,{weave='gauze',amount=weave==='fleck' ? .25 : .5,lint=.4,detail=''}={}){
    return path(d,paint)+detail+(amount?path(d,ref(weave),amount):'')+(lint?path(d,ref('lint'),lint):'')
  }
  function key(w=37.6,h=35.8,fill=ref('vanilla'),r=15.5){
    r=Math.min(r,w/2,h/2)
    const a=r*.37,b=w-a,c=h-a
    const d=`M${r} 0H${w-r}C${b} 0 ${w} ${a} ${w} ${r}V${h-r}C${w} ${c} ${b} ${h} ${w-r} ${h}H${r}C${a} ${h} 0 ${c} 0 ${h-r}V${r}C0 ${a} ${a} 0 ${r} 0Z`
    return `<g filter="${ref('cast')}"><g filter="${ref('pillow')}">${path(d,fill)}</g></g>`
  }
  function bubble(w,h,fill=ref('vanilla'),radius=16.5){
    return `<g filter="${ref('cottonLift')}"><rect width="${w}" height="${h}" rx="${radius}" fill="${fill}"/></g>`
  }
  // 单件 SVG 只收录它用到的纹样和滤镜。
  function defs(body){
    const used = new Set()
    function visit(markup){
      for(const [,id] of markup.matchAll(/url\(#([\w-]+)\)/g)){
        if(used.has(id)||!library.has(id))continue
        used.add(id)
        visit(library.get(id))
      }
    }
    visit(body)
    return '<defs>'+[...used].map(id=>library.get(id)).join('\n')+'</defs>'
  }
  function svg(w,h,body,scale=3){
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w*scale)}" height="${Math.round(h*scale)}" viewBox="0 0 ${w} ${h}">\n${defs(body)}\n${body}\n</svg>\n`
  }
  return {ref, cloth, key, bubble, defs, svg}
}
