// 每条长弧先沿笔速取样。两次落笔共用缓慢的偏移，短处各有各的铅屑。
function strokes(d) {
  const pieces = [], tokens = d.match(/[a-zA-Z]|-?(?:\d*\.)?\d+(?:e[+-]?\d+)?/g)
  let i = 0, point, first, line
  function take() {
    const x = +tokens[i++], y = +tokens[i++]
    if (!Number.isFinite(x) || !Number.isFinite(y)) throw Error('路径坐标不完整 ' + d)
    return [x,y]
  }
  while (i < tokens.length) {
    const cmd = tokens[i++]
    if (cmd === 'M') {
      point = first = take()
      line = { points: [point], closed:false }
      pieces.push(line)
      continue
    }
    if(!point || !'CQLZ'.includes(cmd)) throw Error('请显式写出大写 M、L、C、Q、Z 命令 ' + d)
    const net = [point]
    if (cmd === 'C' || cmd === 'Q') net.push(take())
    if (cmd === 'C') net.push(take())
    if (cmd === 'Z') line.closed = true
    net.push(cmd === 'Z' ? first : take())
    const len = net.slice(1).reduce((sum, [x,y],j) => sum+Math.hypot(x-net[j][0],y-net[j][1]),0)
    const steps = Math.max(1, Math.round(len/1.12))
    for (let j=1;j<=steps;j++) {
      const t = j/steps
      let curve = net
      while(curve.length>1) curve=curve.slice(1).map(([x,y],k)=>[curve[k][0]*(1-t)+x*t,curve[k][1]*(1-t)+y*t])
      line.points.push(curve[0])
    }
    point = net.at(-1)
  }
  return pieces
}

export function pencil(svg) {
  return svg.replace(/<path\s+data-pen="([.\d]+)"([^>]*?)\sd="([^"]+)"([^>]*?)\/>/g, (_,size,before,d,after)=>{
    const attributes=(before+after).trim()
    let seed=7231
    for (const c of d) seed=Math.imul(seed,31)+c.charCodeAt(0)
    const rnd = () => ((seed=Math.imul(1664525,seed)+1013904223|0)>>>0)/2147483648-1
    const round = x => Math.round(x*100)/100
    let body='', edge=''
    for (const {points,closed} of strokes(d)) {
      let dx=0,dy=0
      for (let i=0;i<points.length-(closed?1:0);i++) {
        const amp = Math.min(1, Math.min(i+1,points.length-i)*.34)*Math.min(2.5,+size)
        dx=dx*.74+rnd()*.125
        dy=dy*.74+rnd()*.125
        const x=points[i][0]+(dx+rnd()*.085)*amp, y=points[i][1]+(dy+rnd()*.085)*amp
        const c=i?' ':'M'
        body+=c+round(x)+' '+round(y)
        edge+=c+round(x+amp*rnd()*.47)+' '+round(y+amp*rnd()*.47)
      }
      if(closed){ body+='Z';edge+='Z' }
    }
    return '<g '+attributes+'><path stroke-width="'+round(size*.87)+'" d="'+body+'"/><path fill="none" opacity=".36" stroke-width="'+round(size*.66)+'" d="'+edge+'"/></g>'
  })
}

// 先顺着正文尺寸起形，再沿轮廓走笔。换行后四角的弧度和笔迹仍按原尺寸画。
export function outline(width,height,side,fill,ink='#696b79') {
  const w=Math.round(width*10)/10, h=Math.round(height*10)/10
  const r=Math.min(18,h*.43), k=side==='A'?1:-1
  const d=[
    'M',r,.2,
    'C',w*.36,-1.1*k,w*.68,.85*k,w-r,0,
    'C',w-5,-.5,w+.4,7,w,r,
    'Q',w+k*.85,h*.48,w-.2,h-r,
    'C',w,h-6,w-6,h+.3,w-r,h,
    'C',w*.63,h-.74*k,w*.27,h+1.3*k,r,h,
    'C',5,h,-.6,h-7,0,h-r,
    'Q',.83*k,h*.52,0,r,
    'C',0,7,6,.2,r,.2,'Z'
  ].join(' ')
  const milk=fill ?? (side==='A'?'#fffefa':'#fff0f0')
  return pencil('<path data-pen="1.44" stroke="'+ink+'" fill="'+milk+'" d="'+d+'"/>')
}
