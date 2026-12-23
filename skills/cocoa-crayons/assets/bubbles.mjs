import {group, shape, line} from './crayon.mjs'

// A crest runs from (0,1) to (36,1). On a long line it stays next to the speaker.
export function crown(part,ink) {
  return shape(part.path+'L36 2L0 2Z',part.fill,0,ink,.22)+line(part.path,1.65,ink)+part.inside
}
export function bubble(w,h,side,style){
  const field=side==='input', part=style[side]
  const edge=field?style.field:style.ink
  const sides='Q'+(w-1)+' 1 '+(w-1)+' 15L'+(w-1)+' '+(h-16)+
    'Q'+w+' '+(h-1)+' '+(w-16)+' '+(h-1)+'Q'+Math.round(w/2)+' '+h+' 16 '+(h-1)+
    'Q1 '+h+' 1 '+(h-16)+'L1 15Q1 2 14 1'
  const body='M14 1Q'+Math.round(w/2)+' 0 '+(w-14)+' 1'+sides
  if(field)return shape(body+'Z','#fffefa',1.45,edge,.11)
  const x=side==='A'?14:w-50
  const opening=side==='A'?'M50 1L'+(w-14)+' 1':'M'+(w-14)+' 1'
  const closing=side==='A'?'':'L'+x+' 1'
  return shape(body+'Z',part.fill,0,edge,.21)+line(opening+sides+closing,1.65,edge)+
    group(crown(part,edge),x)
}
