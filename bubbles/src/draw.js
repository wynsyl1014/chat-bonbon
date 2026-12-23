// 在正文的 1:1 坐标内落笔，留住四角的大小，只让两段长边伸缩。
const group=(x,y,art,angle=0,scale=1)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">${art}</g>`
const use=(id,x,y,s,a=0)=>group(x,y,`<use href="#${id}"/>`,a,s)
const pen=(d,ink,fill='none',weight=1.42)=>`<path data-pen="${weight}" fill="${fill}" stroke="${ink}" d="${d}"/>`
const spot=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const soft=(d,fill)=>`<path d="${d}" fill="${fill}"/>`
const twinkle=(x,y,c)=>group(x,y,soft('M0-4Q.4-.5 3.3 0Q.4.5 0 4Q-.4.5-3.3 0Q-.4-.5 0-4',c))
const heart=(x,y,c)=>group(x,y,pen('M0 3C-8-1-3-5 0-2C2-6 8-1 0 3Z',c,'#FAD6D9',.87),-12)
function contour(w,h,top='',right='',radius=14){
  const r=radius,x=w-r,y=h-r
  return `M${r} 0 ${top||`Q${w*.47} -.72 ${x} 0`}
    Q${w+.7} .35 ${w} ${r} ${right||`L${w} ${y}`}
    Q${w} ${h+.33} ${x} ${h} Q${w*.43} ${h-.43} ${r} ${h}
    Q-.5 ${h+.35} 0 ${y} Q-.3 ${h*.48} 0 ${r} Q0 .1 ${r} 0Z`
}
function shell(d,edge,fill,pattern){
  return soft(d,fill)+(pattern?soft(d,`url(#${pattern})`):'')+pen(d,edge)
}
function bear(w,h,out,[white,blue,caramel,,ink],quiet){
  if(!out){
    const sleep=group(-2,-4,pen('M-7-5L-1-5L-7 1L0 1M4 0L8 0L4 4L9 4',ink,'none',1.53),22)
    return shell(contour(w,h),ink,white)+
      (quiet?use('paw',w-1,h-2,.78,19):sleep+use('sleepy',w+1,h-4,w<58?.39:.468,3))
  }
  const x=Math.min(30,w*.46)
  const raised=`L${x-6} 0C${x-7}-10 ${x+7}-10 ${x+6} 0Q${w*.61} -.55 ${w-14} 0`
  return shell(contour(w,h,raised),'#8398B0',blue,'blueChecks')+
    group(x,0,pen('M-5.8 0C-7-10 7-10 6 0',ink,caramel,1.36)+soft('M-3 0C-3-5 3-5 3 0','#FFF2D5'))+
    use('paw',w-3,h-3,.68,22)+(w>58?use('paw',w-14,h+2,.5,4):'')
}

function bunny(w,h,out,[pink,white,,,ink],quiet){
  if(out)return shell(contour(w,h,'','',16),ink,white)+
    (quiet?use('candy',w-3,h-1,.42,-16):use('twins',w-Math.min(22,w*.44),-5,w<58?.402:.485,-4)+
    (w>60?heart(w-43,-4,'#CF8293')+twinkle(w-1,-7,'#D78FA3'):''))
  const wrap=pen('M5 10L-7 5Q-11 3-10 9L-8 15L-11 21Q-11 26-7 25L6 20Z',ink,pink,1.2)+
    pen('M-6 11L4 15M-6 21L4 17','#D68DA0','none',.9)+pen('M-3 8L-1 22','#FFF8F5','none',1.8)
  return group(0,h/2-15,wrap)+`<g transform="translate(${w} ${h/2-15}) scale(-1 1)">${wrap}</g>`+
    shell(contour(w,h,'','',16),ink,pink,'pinkChecks')+
    (w>55?use('candy',w-4,h-1,.41,-16):'')
}

function roof(w,h,out,[blue,vanilla,,,ink],quiet){
  if(out){
    return shell(contour(w,h),ink,vanilla)+use('ribbon',w-5,2,.515,14)+
      group(0,h-1,spot(0,0,1.6,'#CA9C77')+spot(5,2,1.2,'#E2BB86')+spot(-3,-5,1.1,'#D1A378'))
  }
  const x=w-25
  const notch=w>74?`Q${w*.4} -.4 ${x-6} 0Q${x-5} 5 ${x} 3Q${x+4} 7 ${x+7} 0L${w-14} 0`:''
  const d=contour(w,h,notch)
  let edge=`M1 10Q4 0 14 0${notch||`L${w-14} 0`}Q${w-3} 0 ${w-1} 10`
  const count=Math.max(2,Math.round((w-4)/15))
  for(let i=count-1;i>=0;i--){
    const u=(w-2)/count
    const y=i%2?8.2:10
    edge+=`C${1+(i+.78)*u} ${y} ${1+(i+.25)*u} ${y} ${1+i*u} ${i===0?10:5.5}`
  }
  // 波浪奶油在上缘盖住铅笔线，保留咬过的两个小弧口。
  return shell(d,'#8199AE',blue)+pen(edge+'Z',ink,'#FFE6ED',1.06)+
    (quiet?use('ribbon',11,2,.41,-10):use('cottage',Math.min(20,w*.39),-3,.48,-4))+
    (notch?group(x,-3,spot(0,-1,1.65,'#E6B288')+spot(5,-4,1.05,'#D4AB7D')):'')+
    twinkle(w-6,h-2,'#D990A1')
}

function apple(w,h,out,[yellow,green,,,ink],quiet){
  if(out){
    return shell(contour(w,h,'','',17),ink,green)+
      (quiet?use('bite',w-2,h-1,.424,16):use('appleDog',w+2,h-5,w<58?.39:.457,9))+
      (w>64?group(1,3,pen('M0 1L-3-4M4-1L5-7','#94AB62','none',1.55)):'')
  }
  const d=contour(w,h)
  return shell(d,'#A19561',yellow)+
    group(14,0,pen('M0 1Q-2-5 1-9','#886746','none',1.55)+
      pen('M-1-3Q-10-2-11-9Q-3-10-1-3Z',ink,'#C6E39F',1.1),-14)+
    use('bite',w-1,h-1,.48,15)+spot(w+7,h-6,1.12,'#A8BD7B')
}
function cat(w,h,out,[white,gray,,,ink],quiet){
  if(!out){
    const x=w-19,y=h-2
    return pen(`M0 ${h-10}Q0 ${y} 11 ${y}L${x-5} ${y}Q${x} ${y+6} ${x+5} ${y}L${w-9} ${y}`,ink,'none',1.47)+
      group(x,y,pen('M-1 6Q3 4 4 6Q3 8-1 8Z',ink,white,1.05)+spot(6,10,1.1,ink))+
      (quiet?group(w,h,pen('M-6 7Q5 7 5-2Q3-9-1-5Q-4-2 2-2',ink,'none',1.34)):
       use('loaf',w+4,h+2,w<58?.409:.484,-3))+
      (!quiet&&w>58?group(w+2,h-13,spot(-4,0,.88,ink)+spot(.5,-1,.88,ink)+spot(5,0,.88,ink)):'')
  }
  return soft(contour(w,h),gray)+
    pen(`M0 13Q-1 5 2-3Q4-7 12 1Q${w*.32} -.8 ${w*.4} 0M${w*.68} .2L${w-12} 1Q${w-5}-5 ${w-3}-4Q${w+.4} 0 ${w} 13`,ink)+
    pen(`M-6 16L1 17M-5 22L0 21M${w-1} 17L${w+6} 15M${w} 21L${w+6} 22`,ink,'none',1.5)+
    (w>60?group(w-15,h-1,pen('M-12-1L-9-1M-12 2L-9 2M-6-1L-6 1M-3 0Q-2 4 0 1Q2 4 3 0M6-1L6 1M9-1L12-1M9 2L12 2',ink,'none',1.22)):'')
}
const draw={bear,bunny,roof,apple,cat}
