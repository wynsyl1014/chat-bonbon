// 收音机、花靴、台标与手绘小键。所有小图都以中心为原点。
import {cocoa as ink,group as g,line as l,shape as p,oval as o} from './crayon.mjs'
import {foam, paw, star, heart, scarf, button, fur, milk, cream, yellow, blue, brown} from './bears.mjs'
import {note, berry, cherries, sprig, croissant, orange, cans, pudding, mic, soda, cherry, grape, leaf, deep} from './bakery.mjs'

const vanilla='#fffbef', seam='#d2a676', pen='#673e2e'
const tile=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
function flower(x,y,s,a=0){
  return g(p('M-2-6C0-14 9-10 7-4C15-4 13 5 7 5C9 13-1 14-3 8C-9 13-16 6-9 1C-16-5-8-12-2-6Z',cream,1.8)+o(0,1,4,4,yellow,1.65),x,y,s,a)
}
function radio(){
  const casework=p('M-40-13Q-42-27-29-27L27-28Q39-28 40-16L41 15Q41 28 30 28L-29 29Q-40 29-40 18Z',cherry,2.9)+
    l('M-31 23Q-4 25 24 22M35 3L35 14',2.7,'#b94232')+l('M-34-15Q-35-21-28-21L-19-21',2.5,cream)
  const speaker=o(-15,1,18.5,18,milk,2.5,ink,1)+o(-15,1,14,14,'#ffc768',1.7,ink,1)+
    l('M-23-6L-7-6M-26-1L-5-1M-25 4L-6 4M-20 9L-10 9',1.95,brown)
  const knobs=p('M8-14Q7-18 11-18L31-18L31-6L8-6Z',cream,2.1)+
    l('M13-17L13-13M18-17L18-14M27-17L27-14',1.4)+l('M22-15L22-8',2,cherry)+
    o(14,8,6.2,6.3,yellow,2)+o(29,8,6,6,milk,2)+l('M14 8L17 5M29 8L27 4',1.7)
  return l('M-27 26L-27 31M26 26L26 31',8)+l('M28-24L50-66',4.4)+l('M28-24L50-66',1.3,cream)+o(50,-66,4,4,yellow,2)+
    p('M-33-29L-32-34L-20-34L-19-26Z',yellow,2)+casework+speaker+knobs
}
function bouquet(){
  const stems=l('M-2 2Q-3-20-20-28M0-2L6-42M2 3Q4-11 22-26',3.25,'#63834a')+
    p('M3-4Q1-19 17-20Q15-9 3-4M-3-1Q-18-4-20-20Q-5-19-3-1Z',leaf,1.8)
  const tulip=(x,y,c,a)=>g(p('M-9-10Q-6-12-3-6L1-13L5-6Q13-16 9-1C8 14-11 15-9-10Z',c,2.1)+l('M-4 4L-6-2',1.8,cream),x,y,.86,a)
  const boot=p('M-15-3Q-12-5 11-4Q13 2 9 19Q26 20 26 33Q25 42 12 42L-16 41Q-18 36-15 27Z',yellow,2.7)+
    p('M-18 33Q3 38 26 33L25 40Q18 45-16 42Z','#e79543',2.1)+p('M-18-5Q-3-7 14-5L13 2L-18 3Z','#fdb54b',2)+flower(-3,15,.6)
  return stems+tulip(-21,-32,'#ff998f',-26)+tulip(6,-43,'#f57467',7)+tulip(22,-29,'#ffb3bb',28)+boot
}
export function scene(){
  // 360 × 158. The radio, record player and boot all stand on the same oval mat.
  const rug=o(179,133,167,20,'#e4e6f6',0,ink,.65)+
    l('M28 135Q114 159 313 139M40 127Q157 112 312 129',2.25,'#adaecc')
  const dj=p('M88 126C89 91 104 79 119 77Q158 75 170 124Z',fur,2.4)+
    scarf(128,91,-6,.95)+cans(128,62,.99,-5,'dot',3)
  const turntable=p('M72 128L186 121L187 134Q176 141 71 138Z','#659695',2.5)+
    p('M71 129L82 109L176 108L187 130Q155 134 71 129Z',blue,2.4)+
    o(120,120,30,8.8,deep,2)+o(120,120,21,6,'#747db2',1.25,milk)+o(120,120,9,3.6,yellow,1.5)+
    l('M159 115L156 122L142 125',3.7)+l('M159 115L156 122L142 125',1.8,milk)+
    o(171,122,4,2.7,cherry,1.45)+paw(97,108,20,.93)+paw(158,108,-25,.94)
  const host=g(radio(),248,99,1.12,2)+foam(242,48,1.28,1,'joy')+cherries(253,25,.52,17)+
    note(281,27,.74,14,deep)+note(196,29,.8,-15)
  return rug+g(bouquet(),43,103,.88,-6)+dj+turntable+host+soda(322,110,.71,8)+
    mic(187,108,.94,-9)+note(58,47,.8,-14,'#799d67')+star(24,49,.73)+star(333,58,.78,13)+
    star(206,57,.62,7)+l('M217 49L209 45M221 40L215 33M266 48L274 44M263 40L269 33',2)+
    flower(70,138,.6)+flower(299,137,.63)
}
export const faces=[cans(0,3,.69,-6),foam(0,6,1.63,3,'joy')+cherries(15,-20,.87,18)]
const biscuit=(x,y,s,c)=>g(p('M-3-25Q7-29 13-22Q22-22 23-13Q31-6 25 4Q27 13 18 17Q15 27 4 25Q-3 31-12 24Q-21 25-22 14Q-30 8-26-3Q-29-11-20-16Q-16-26-3-25Z',c,2.6)+
    o(0,0,20,20,'#ffe8a1',1.6,'#d48f4d',.84),x,y,s)
export const keys={
  back:biscuit(0,0,.64,'#f7bf6a')+l('M3-7L-5 0L3 7',3.2),
  menu:pudding(0,2,.56)+[-6,0,6].map(x=>o(x,6,1.8,1.8,ink)).join(''),
  mic:mic(0,0,.62,-9),
  plus:g(p('M-16-9Q-19-17-8-17L9-17Q17-16 17-8L16 9Q17 17 6 17L-8 17Q-16 17-16 10Z',blue,1.85)+
      l('M-9-13L-5-13',1.7,cream)+l('M-7 0L7 0M0-7L0 7',3.1),0,0,.97,4),
  send:g(p('M-25-4L23-20L8 22L-3 11L-14 18L-13 3Z',yellow,2.5)+
    p('M-13 3L22-19L-4 11L-14 18Z','#f9a54f',2.2)+l('M-3 11L22-19',2.1)+heart(9,1,.57,9),0,0,.74,0),
  quote:cherries(0,0,.74,8),
  think:foam(-26,5,.92,-7,'wow')+berry(1,4,.5)+berry(18,0,.61)+berry(36,-5,.78)+sprig(37,-10,.57,8)
}
export const nameplate=p('M-72-5Q-69-16-59-15L56-16Q72-15 72 0Q70 17 55 16L-57 16Q-75 14-72-5Z',milk,1.65,pen,.28)+
  l('M-46 12L-39 12M42-12L47-12',1.4,seam)+
  g(faces[0],-76,1,.66,-7)+g(faces[1],76,1,.65,5)+note(-48,-12,.43,14)+star(45,9,.44,6)
export function stationery(){
  let dots=''
  for(let i=0;i<25;i++)for(let j=0;j<6;j++)dots+=o(i*18+(j%2)*9,j*18+8,1.5,1.4,['#f7d5b4','#e1d7ee','#cce5d5'][i%3])
  return tile(0,0,432,108,'#ffefd8')+dots
}
// The same small illustrations sit in the margins of both the tall wallpaper
// and the shorter space between the composer and title bar.
export const sprinkles=[
  [38,5,star(0,0,.5,-6)], [268,6,note(0,0,.45,-6,grape)],
  [345,12,croissant(0,0,.53,-18)], [303,19,star(0,0,.51,16)],
  [58,28,g(orange(0,0,1.06)+sprig(2,-10,.68),0,0,.92,19)],
  [108,34,heart(0,0,.46,-12)], [16,37,note(0,0,.51,17,leaf)],
  [354,39,flower(0,0,.52)], [289,45,note(-10,6,.96,12,leaf)+note(9,-7,.7,6)],
  [202,48,star(0,0,.52,-14)], [365,52,heart(0,0,.54,9)],
  [165,60,flower(0,0,.5)],[252,60,star(0,0,.43,6)],[336,62,pudding(0,0,.6,12)],
  [52,76,g(sprig(0,-6,.75)+berry(-6,1,.93)+berry(6,4,.85),0,0,.93,-18)],
  [95,70,star(0,0,.5,13)], [127,81,note(0,0,.48,-10,deep)],
  [279,88,heart(0,0,.49,-15)], [353,94,cherries(0,0,.77,20)]
]
export function wallpaper(){
  const bits=sprinkles.map(([x,y,body])=>g(body,x,71+y*5.43)).join('')
  return tile(0,0,402,874,vanilla)+'<g opacity=".52">'+bits+star(87,809,.54)+flower(329,831,.54)+
    note(187,828,.49,-14,grape)+'</g>'+g(scene(),21,632)
}
export const garnishes=[
  sprig(0,-4,.94,12)+berry(-7,3,1)+berry(6,5,.91,20),
  croissant(0,0,.53,-14)
]
export const straw=soda(0,0,.43,12)
