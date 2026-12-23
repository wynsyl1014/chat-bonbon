// 点心电台 · 能听见的点心
import {group as g, line as l, shape as p, oval as o, cocoa as ink} from './crayon.mjs'
import {bears, head, foam, paw, foot, star, heart, scarf, fur, milk, cream, toast, blue, yellow, brown, whisk, sleep} from './bears.mjs'

export const cherry='#eb5e50', grape='#ad9cda', leaf='#89bc6e', deep='#48548f', apricot='#ffab3d'
export const note=(x,y,s=1,a=0,c=cherry)=>g(p('M0 2L0-10L10-12L10-6L3-5L3 6C2 13-12 12-8 5Q-6 1 0 2Z',c,1.7),x,y,s,a)
export const berry=(x,y,s=1,a=0)=>g(o(0,0,8,7.8,'#7981c1',1.8,ink,.85)+
  l('M-3-4L-2-2L1-3L0 0L-3 0Z',1.8,deep)+l('M4-3L5-1',1.9,cream),x,y,s,a)
export const sprig=(x,y,s=1,a=0)=>g(p('M0 0Q-12 1-14-10Q-3-11 0 0Q1-14 13-13Q12-2 0 0Z',leaf,1.7)+l('M-7-6L-1 0L7-7',1.5,'#557d47'),x,y,s,a)
export const cherries=(x,y,s=1,a=0)=>g(l('M-8 1Q-2-3 1-13Q2-4 8 1',1.9)+
  p('M0-12Q-11-10-14-16Q-5-20 0-12Z',leaf,1.65)+
  o(-8,6,7.5,7.1,cherry,1.85,ink,1)+o(8,5,7,7,cherry,1.85,ink,1)+
  l('M-12 5L-10 3M5 4L7 2',2,cream),x,y,s,a)
export function croissant(x,y,s=1,a=0){
  const crust='#954521', butter='#ffcf70'
  const tips=p('M-29-5C-40 1-41 21-32 24Q-28 25-23 12L-17 5L23 11Q31 31 36 19Q41 2 28-6Z',toast,2.35)
  const folds=p('M-8-13C-25-17-32-7-33 4Q-29 10-20 13Q-10 5-1 7L14 9Q21 16 32 6Q34-5 22-11Q18-14 9-12Z',butter,2.25)+
    p('M-18-11Q-19-16-11-20Q4-25 17-17C21-11 16 3 10 8Q2 4-9 8Q-16 1-18-11Z',toast,2.5)
  const bake=l('M-11-15Q-10-6-4 0M10-14Q10-4 5 0M-26-4Q-25 3-20 6M27-2Q25 4 20 7M-35 13L-31 15M35 13L32 14',2,crust)+
    l('M-4-16Q0-17 5-15M-4-10L0-7M-22-4L-20 0M22-6L20-1',2.5,milk)
  return g(tips+folds+bake,x,y,s,a)
}
export function pudding(x,y,s=1,a=0){
  const plate=o(0,19,34,9,blue,2.1,ink,1)+o(0,18,27,5.4,cream,1.4)
  const jelly=p('M-25 14L-19-9C-17-16 15-16 19-9L25 15C24 24-24 25-25 14Z','#c2b5ee',2.3)+
    l('M-16 13L-13 1M-8 8L-7 4',3.4,cream)+l('M16 3L19 14M8 10L9 16',2.8,grape)+
    p('M-21-5C-25-21 16-23 21-8Q22 1 15-1C13 9 6 6 6 1Q-3-3-7 0C-10 9-16 5-16-1Q-20 0-21-5Z','#8e79c4',1.9)
  return g(plate+jelly+sprig(2,-19,1.05,18)+berry(-7,-15,.9)+berry(3,-12,.76,20)+
    l('M-18-8L-15-10',1.8,cream),x,y,s,a)
}
export function orange(x,y,s=1,a=0){
  return g(o(0,0,12,12,apricot,1.8,ink,.9)+o(0,0,9.5,9.4,'#ff973f',1.5,milk,1)+
    l('M-9 0L9 0M-5-8L5 8M-5 8L5-8',1.45,milk),x,y,s,a)
}
export function soda(x,y,s=1,a=0,sip=false){
  const straw=sip?p('M0 2L7-23L32-29L33-25L12-19L5 5Z',cream,1.65)+l('M14-24L15-20M21-26L22-22M28-27L29-24',2.45,cherry):p('M0 2L7-32L18-40L22-36L12-28L5 5Z',cream,1.9)+l('M7-26L11-24M6-19L10-17M12-34L15-31',2.6,cherry)
  const glass=p('M-23-14L-16 29Q-13 36 15 30L23-14Z','#e3f7fb',2.5)+o(0,-14,23,4.6,cream,1.8)
  const squash=p('M-19-9Q-17-15-12-16Q-9-24-3-18Q3-21 7-16Q18-18 19-9L13 26Q-1 30-13 26Z','#ffc44d',0)+
    p('M-15 11Q-8 15-2 11Q7 5 16 10L13 25Q4 31-13 26Z','#ff9336',0)+orange(2,12,.86,-13)+
    l('M-13-4L-11 5M-10 13L-9 17M14-6L13-2',2.6,cream)
  const ice=p('M-10-13L-2-17L1-9L-6-6Z M3-5L11-7L13 0L5 2Z','#fff7c2',1.3,brown)
  return g(straw+glass+squash+ice+orange(-17,-16,.91,17)+sprig(-7,-21,.62,8),x,y,s,a)
}
export function cans(x,y,s=1,a=0,mood='dot',turn=0){
  const band=l('M-43-3C-45-53 42-54 43-4',10)+l('M-43-3C-45-53 42-54 43-4',5.7,blue)
  const cups=[-1,1].map(dir=>g(
    o(0,0,9,16,blue,2.6,ink,1)+o(dir*4,0,6,11,'#6eb9b8',1.8,ink,1)+l('M0-6L0-3',2,cream),43*dir,1,1,-10*dir)).join('')
  return g(head(0,0,1,0,mood,turn)+band+cups,x,y,s,a)
}
export function mic(x,y,s=1,a=0){
  const rack=p('M-3 12L3 12L4 22Q17 22 14 28L-14 28Q-16 22-3 22Z',yellow,2.6)+
    l('M-18-4Q-19 15 0 15Q18 15 18-4',7)+l('M-18-4Q-19 15 0 15Q18 15 18-4',3.1,blue)
  return g(rack+p('M-13-12C-14-32 13-32 13-13L13-3C14 14-13 15-13-3Z','#ff9380',2.9)+
    l('M-12-15L-5-15M-12-9L-5-9M-12-3L-6-3M12-15L6-15M12-9L6-9M12-3L6-3',2.4)+l('M-3-21L3-21',2.2,cream),x,y,s,a)
}

function hello(){
  return head(78,94,1.27,-6)+foam(79,37,1.08,8,'wave')+
    heart(18,45,.82,-18)+heart(141,98,.74,14)+
    l('M115 23L123 15M120 33L130 30M24 130L18 136M31 138L29 145',2.45)
}
function crunch(){
  const body=p('M58 72C29 85 30 130 54 135Q85 151 118 133Q133 112 111 76Z',fur)+
    o(82,117,19,20,milk)+foot(58,134,-24,.92)+foot(113,132,29,.98)
  return body+cans(81,52,.88,-4,'squint',-3)+croissant(79,96,.9,8)+
    paw(51,103,12)+paw(107,107,-15)+mic(22,117,.74,10)+foam(134,86,.76,17,'wow')+
    p('M60 69L56 73L52 68Z M116 74L122 71L119 66Z',toast,1.2,brown)+
    l('M14 79L10 74M23 76L21 68M31 80L35 73',2.25,brown)+note(136,31,.88,15)
}
function jelly(){
  const spoon=g(p('M-2 28L-3-9C-16-25-2-36 5-27Q14-16 2-9L3 28Z',yellow,2.1)+l('M-4-20L-2-24',2,cream),36,100,.92,-33)
  const body=p('M51 78Q31 95 42 117Q64 131 98 119Q122 111 107 82Z',fur)
  const reach=p('M102 91C120 97 118 120 100 114Q92 108 99 101',fur,2.5)
  return body+head(72,53,.93,-7,'wow',1)+
    spoon+paw(40,107,-12,.99)+reach+pudding(79,119,1.08)+
    foam(133,66,.76,14,'joy')+heart(132,30,.84,15)+star(15,48,.72,-10)
}
function fizz(){
  return p('M86 69C63 83 58 120 73 128Q96 144 123 127Q143 106 112 75Z',fur)+
    o(91,113,20,19,milk)+foot(78,133,-17,.89)+foot(125,129,24,.97)+
    scarf(94,83,-3,.96)+head(91,54,.91,-10,'kiss',-8)+
    soda(44,99,1.24,4,true)+paw(26,94,10,.89)+
    p('M116 96C119 112 88 122 73 115C62 108 64 95 77 98Q92 101 98 96',fur,2.5)+
    foam(26,42,.83,-6,'wow')+star(139,82,.8,11)+star(148,63,.52)
}
export const stickers=[
  ['打出一朵奶泡',()=>whisk('#ffc556')],['听到啦',hello],bears[2],
  ...bears.slice(3,7),['咔嚓',crunch],['蓝莓布丁',jelly],['橘子冰沙',fizz],
  bears[10],['叠着睡',()=>sleep('#bcc1ef')]
]
