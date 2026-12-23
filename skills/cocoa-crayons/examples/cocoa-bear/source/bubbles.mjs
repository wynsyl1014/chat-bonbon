import {shape, line} from './crayon.mjs'

const edge='#674231'
const vanilla='#fffdf4', latte='#ffe1bc'

// The top has a fixed profile. Only the plain section of the edge grows.
function ridge(side,x) {
  return side==='A'
    ? 'M'+x+' 1Q'+(x+4)+' 0 '+(x+8)+'-2Q'+(x+14)+'-4 '+(x+15)+'-9Q'+(x+21)+'-8 '+(x+21)+'-3Q'+(x+25)+'-3 '+(x+27)+' 1'
    : 'M'+x+' 1C'+(x-2)+'-10 '+(x+13)+'-10 '+(x+13)+' 0Q'+(x+17)+'-1 '+(x+21)+' 0C'+(x+22)+'-10 '+(x+36)+'-8 '+(x+34)+' 2'
}
function details(side,x){
  if(side==='A') return line('M'+(x+11)+' 1Q'+(x+15)+' 0 '+(x+16)+'-3',1.65,'#edc883')
  return line('M'+(x+4)+'-1Q'+(x+6)+'-5 '+(x+9)+'-1M'+(x+25)+'-1Q'+(x+28)+'-4 '+(x+30)+' 0',2.65,'#efaa8a')
}
export function crown(side) {
  return shape(ridge(side,0)+'L0 2Z',side==='A'?vanilla:latte,0,edge,.3)+line(ridge(side,0),1.6,edge)+details(side,0)
}
export function bubble(w,h,side){
  const a=side==='A', field=side==='input'
  const x=a?12:w-44
  const top=field?'M15 1':a?ridge(side,x):'M15 1Q'+Math.round((w-29)/2)+' 0 '+ridge(side,x).slice(1)
  const cap=a||field?'Q'+(w-17)+' 0 '+(w-14)+' 1Q'+(w-1)+' 2 '+(w-1)+' 16':
    'Q'+(w-1)+' 5 '+(w-1)+' 16'
  const d=top+cap+'L'+(w-1)+' '+(h-16)+'Q'+w+' '+(h-1)+' '+(w-16)+' '+(h-1)+
    'Q'+Math.round(w/2)+' '+h+' 16 '+(h-1)+'Q1 '+h+' 1 '+(h-16)+
    'L1 15Q1 3 '+(a?12:15)+' 1Z'
  return shape(d,field?'#fffefb':a?vanilla:latte,field?1.4:1.65,field?'#946746':edge,field ? .09 : .22)+(field?'':details(side,x))
}
