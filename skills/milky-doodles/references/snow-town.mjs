// 在奶色铅笔目录执行 node references/snow-town.mjs > snow-town.svg
// 雪镇的曲线原稿，整页组好再落笔。角色坐标保留各自的设计尺寸。
import {pencil} from '../assets/pen.mjs'

const brown='#795859',pink='#ffafbc',coral='#d86970',milk='#fffdf6',mint='#a4d8c0',green='#557f73'
const group=(s,x=0,y=0,k=1,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${s}</g>`
const line=(d,w=1.75,color=brown,fill='none')=>`<path data-pen="${w}" stroke="${color}" fill="${fill}" d="${d}"/>`
const shape=(d,fill,ink=brown,w=1.7)=>line(d,w,ink,fill)
const oval=(x,y,rx,ry,fill,stroke='none',sw=1.5)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const stroke=(d,color,w)=>`<path d="${d}" stroke="${color}" stroke-width="${w}"/>`
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const star=shape('M-1 -10Q1 -13 3 -4L10 -3Q12 -2 6 3L7 10Q7 11 0 7L-8 10L-6 3Q-15 -4 -9 -4L-4 -4Z','#ffe391','#b98a64',1.3)
const bow=shape('M0 0Q-3 14 -16 18L-9 19L-8 24Q-1 16 2 4Q6 15 15 21L14 14L20 14Q6 7 4 -1Z',pink)+shape('M0 0C-23 -20 -29 -4 -20 6Q-13 9 1 3Q22 10 22 2C25 -17 12 -10 0 0Z',pink)+line('M-13 -2L-4 1M6 1L14 -3',1,coral)+oval(0,1,5,5,'#ffcad1',brown)
const peach=shape('M0 -9C-24 -19 -27 8 -3 16Q0 19 4 16C30 4 18 -19 0 -9Z','#ffb6b2')+line('M0 -8Q7 -3 4 6',1.4,coral)+shape('M1 -10Q0 -22 17 -19Q13 -9 1 -10Z',mint,green)+line('M-11 -4Q-14 0 -11 3',2.3,milk)

const g=group,l=line,s=shape,o=oval
const honey='#f7d4ae', cocoa='#774f40', plum='#815e61'
const bearInk='#92634d', bunnyInk='#886769'
const blush=`<defs><radialGradient id="rose"><stop stop-color="#ffa4a7"/><stop offset="1" stop-color="#ffb5b1" stop-opacity="0"/></radialGradient></defs>`

// 从左边脸颊起笔。脚尖是肚皮下沿的两个转弯，抬爪时肩膀也随之抬高。
const bearTop='M-35 -21C-38 -28 -36 -36 -32 -42C-52 -56 -26 -77 -15 -56Q0 -60 14 -56C27 -75 49 -54 32 -42Q39 -32 35 -21'
const bearSit='C40 -8 39 4 27 10C29 21 13 24 10 16Q0 18 -11 16C-15 25 -31 21 -28 10C-38 5 -41 -8 -35 -21Z'
const bearCheer='C42 -22 46 -38 54 -31C61 -25 51 -9 34 -6Q35 5 27 12C32 23 19 27 12 17Q0 20 -14 15C-24 23 -33 15 -27 7Q-34 2 -34 -6C-55 -12 -60 -33 -50 -34Q-44 -35 -35 -21Z'
const rabbitTop='M-34 -20Q-40 -36 -23 -48C-35 -62 -36 -91 -25 -92C-14 -94 -13 -67 -10 -53Q-2 -55 7 -54C8 -72 19 -97 29 -89C38 -81 25 -60 20 -49C32 -44 39 -31 34 -20'
const rabbitSit='C39 -8 42 5 27 11C30 22 14 23 10 16Q0 19 -11 16C-16 24 -32 21 -28 11C-41 4 -38 -9 -34 -20Z'
function eyes(happy,ink){
 return [-1,1].map(d=>o(22*d,5,8.6,5.9,'url(#rose)')+
   (happy?g(l('M-4 1Q0 -5 4 1',2.4,ink),13*d,0):o(13*d,0,2.25,2.7,ink))).join('')
}
const cap=s('M-25 -51C-22 -68 -10 -75 0 -74Q17 -71 21 -51Z','#acd6e1','#688896',1.9)+
 l('M-14 -59Q-12 -68 -6 -71M0 -71Q5 -66 5 -60',1.7,'#e3f5f6')+
 s('M-26 -55Q-2 -64 21 -56C27 -54 25 -46 20 -47Q-1 -54 -23 -47C-29 -45 -31 -52 -26 -55Z',milk,bearInk,1.8)+
 o(0,-75,6.5,6.5,milk,bearInk,1.8)

// 围巾沿下巴斜绕到肩后，垂下来的部分和围脖共用一条外缘。
const blueWrap=s('M-35 -21C-20 -11 12 -9 35 -21Q33 -16 35 -11C22 -4 4 -3 -13 -7Q-14 3 -24 9L-33 1Q-23 -3 -24 -10Q-38 -13 -35 -21Z','#a4d5dd','#648591',1.55)+
 l('M-23 -10Q-18 -8 -14 -8',1.45,'#648591')+
 stroke('M-29 0L-21 6M-26 -4L-18 2','#fff9e9',2)+
 l('M-32 3L-34 5M-29 6L-31 8M-26 8L-28 11',1.7,'#648591')
const pinkWrap=s('M-34 -20C-16 -9 10 -10 34 -20Q36 -15 35 -12Q25 -8 20 -7Q22 1 30 2L26 12Q12 10 10 -5C-6 -2 -34 -5 -34 -13Z','#f6acb1','#b56c73',1.55)+
 l('M14 -6Q18 -6 20 -7',1.12,'#b56c73')+
 stroke('M17 6L26 1M20 9L28 5','#fff8e9',2)+
 l('M27 11L26 14M23 11L22 14M20 10L19 13',1.55,'#b56c73')

// 同一个角色只换需要动的轮廓。左图特意把脚拆开，方便看接缝。
function cub(pose) {
 const lifted=pose==='up'
 const face=eyes(lifted,cocoa)+o(0,5,10.5,7.8,'#fff4df')+o(0,2,3.35,2.25,cocoa)+
  (lifted?s('M-4 6Q0 7 4 6C4 13 -4 13 -4 6Z','#ef9994',cocoa,1.3):l('M0 4L0 6M-4 6Q-2 9 0 6Q2 9 4 4',1.5,cocoa))
 const loose='C44 6 29 15 0 15C-29 15 -44 6 -35 -21Z'
 const outline=pose==='loose'?loose:lifted?bearCheer:bearSit
 const feet=pose==='loose'?[-18,18].map(x=>o(x,13,10.5,7,honey,bearInk,2.1)).join(''):''
 return s(bearTop+outline,honey,bearInk,2.15)+feet+
  o(-28,-52,6.2,6.4,'#efa98f')+o(26,-52,6.3,6.1,'#efa98f')+
  g(cap,2,-15,.78,-6)+g(face,1,-32)+
  (lifted?blueWrap+l('M34 -6Q29 -5 27 -8M-34 -6Q-30 -4 -27 -7',1.85,bearInk):'')
}

function rabbit() {
 const face=eyes(false,plum)+o(0,2,1.85,1.35,plum)+l('M0 3L0 4M-4 4Q-2 7 0 4Q2 7 4 4',1.55,plum)
 const paws=l('M-28 -7C-19 -19 -8 -20 -6 -10Q-5 1 -22 0M27 -9C17 -21 4 -19 5 -9Q6 2 25 -1',1.9,bunnyInk,milk)
 return s(rabbitTop+rabbitSit,milk,bunnyInk,2.15)+
  l('M-21 -57Q-27 -71 -25 -83M15 -59Q18 -74 25 -81',6,'#ffceca')+
  g(bow,19,-51,.56,14)+g(face,-2,-29,1,-2)+pinkWrap+paws
}

function mouseStudy(){
 const fur='#fffdf9',toast='#ac7658',cocoa='#874b2d',sage='#68988a'
 const mousePaint=`<defs>
 <linearGradient id="peachEar" x2="0" y2="1"><stop stop-color="#ffd4be"/><stop offset="1" stop-color="#fff3ec"/></linearGradient>
 <radialGradient id="blush"><stop stop-color="#ffc7bb" stop-opacity=".8"/><stop offset="1" stop-color="#ffddd0" stop-opacity="0"/></radialGradient>
 <linearGradient id="cream" x2=".15" y2="1"><stop stop-color="#fffefd"/><stop offset=".78" stop-color="#fffdf9"/><stop offset="1" stop-color="#ffeddf"/></linearGradient>
 </defs>`
 // 耳根接进脸颊，耳朵内侧只留一笔浅色弧线。
 const mouseHead=s('M-64 -20C-92 -32 -85 -79 -50 -83C-32 -86 -17 -76 -12 -61Q0 -63 12 -61C19 -81 44 -92 66 -76C84 -63 89 -33 64 -20C86 0 72 21 46 24Q-4 32 -49 23C-75 19 -85 -2 -64 -20Z',fur,toast,3.4)+
 [-1,1].map(d=>`<g transform="scale(${d} 1)">
 <path fill="url(#peachEar)" d="M24 -58C33 -85 76 -64 58 -31Q46 -50 24 -58Z"/>
  ${stroke('M24 -58Q46 -50 58 -31','#f0c4ad',1.8)}</g>`).join('')
 const whiskers=stroke('M-59 -10Q-54 -12 -48 -12M-58 -3Q-53 -6 -48 -6M44 -11Q50 -11 55 -8M44 -5Q49 -4 54 -1',toast,1.9)
 function expression(smile){
   const eyes=smile?stroke('M-33 -17Q-28 -24 -21 -20M10 -20Q16 -24 22 -17',cocoa,3.8):
   o(-27,-20,5.4,6.15,cocoa)+o(16,-20,5.4,6.15,cocoa)
   return o(-38,-9,15,9,'url(#blush)')+o(29,-9,16,9,'url(#blush)')+eyes+
  o(-5.5,-17,2.8,1.8,cocoa)+stroke('M-5.5 -16L-5.5 -14M-14 -13Q-11 -9 -5.5 -14Q-1 -9 3 -13',cocoa,2.45)+whiskers
 }
 const scarf=s('M34 28Q64 31 84 17L94 36Q64 51 39 44Z','#a9dbc5',sage,2.8)+
 stroke('M58 29L62 43M74 24L80 39M57 37Q70 35 87 26','#effbee',3.7)+
 stroke('M86 19L92 16M90 26L96 23M93 33L100 29',sage,2.8)+
 s('M-61 12Q-8 29 58 12Q69 21 59 34Q6 51 -59 35Q-69 27 -61 12Z','#b1e2cb',sage,3)+
 stroke('M-61 23Q0 40 61 23M-46 18L-47 37M-26 22L-27 40M-5 23L-5 41M16 22L17 40M36 19L39 37M52 15L55 33','#f2ffee',4)
 const pack=s('M77 -23C44 -48 23 -11 42 23Q52 44 76 39C107 50 128 -30 93 -28Q84 -29 77 -23Z','#ff9b98','#994f4d',3.6)+
 l('M75 -20Q76 -32 87 -43',4,toast)+s('M79 -32Q85 -53 108 -49Q103 -29 79 -32Z','#afd5aa',sage,3)+
 stroke('M93 -17Q102 -14 100 -6','#fff0dd',5)
 const paw=o(0,0,8.7,8.05,'#fffdfa','#ae7555',1.9)+stroke('M-3 4L-3 6M1 4L1 6','#efcbb1',1.25)
 const grip=s('M-10 -5Q-15 0 -10 5L14 6Q21 6 21 0Q21 -7 14 -6Z','#ffb8c2','#a36761',1.7)+
  g(star,14.5,0,.49,-7)
 const bowl=s('M-17 -2C-19 11 10 14 17 0Q0 -10 -17 -2Z','#accee0','#718597',1.8)+
  o(0,-1,16.5,5.7,'#e4f5ff','#718597',1.25)+l('M-10 -2Q-4 -5 3 -4',1.8,milk)
 const spoonEdge=s('M-16 0Q0 7 16 0C12 11 -12 13 -16 0Z','#b8d9ed','#718597',1.5)+
  stroke('M-9 4L-5 5','#fff',1.45)
 const crumbs=stroke('M-23 -1L-18 1M-12 4L-10 1','#c08b52',6)+stroke('M-23 -1L-18 1M-12 4L-10 1','#fff0b0',3.6)
 const tail=l('M43 61C81 81 109 61 100 50Q94 44 90 52',4,'#de9f8f')
 const body=tail+s('M-42 66C-57 89 -21 91 -22 72M24 71C24 90 55 89 46 66','#fff0e7',toast,3.2)+
  s('M-57 6C-78 31 -76 70 -37 75Q-3 82 34 76C81 71 74 20 52 6Z','url(#cream)',toast,3.5)
 const courier=g(body+pack+mouseHead+expression(false)+scarf+
  s('M-53 34C-76 41 -92 19 -82 11Q-71 3 -56 20Q-48 29 -53 34ZM44 22C69 3 82 27 60 39Q51 44 43 40Q38 32 44 22Z',fur,toast,3.4),0,0,.61,-6)

 // 手心由两段定长的手臂带动。长勺和爪子一起转，向里送时只缩短投影。
 function pose(shoulder,upper,fore,depth,action) {
  const bite=action==='bite',done=action==='done'
  const head=g(mouseHead+g(expression(bite||done),bite?-5:0,bite?5:0)+(done?crumbs:''),bite?-7:0,bite?5:0,1,bite?-5:-8)
  const mouse=g(body+head+scarf+s('M38 12C60 3 68 29 48 37Q34 43 28 33Q23 24 38 12Z',fur,toast,3.1),0,0,.61)
  const rad=Math.PI/180
  const ex=-38-10*Math.cos(upper*rad),ey=shoulder+10*Math.sin(upper*rad)
  const px=ex+8*Math.sin(fore*rad),py=ey-8*Math.cos(fore*rad)
  const d=`M-38 ${shoulder}L${(-38+ex)/2} ${(shoulder+ey)/2}Q${ex} ${ey} ${(ex+px)/2} ${(ey+py)/2}L${px} ${py}`
  const length=60*Math.cos(depth*rad),shaft=`M0 0L${-length} 0`
  const rice=done?'':s('M-13 1C-18 -6 -5 -17 5 -13Q16 -11 13 1Z','#ffd565','#b9844e',1.3)+
   stroke('M-9 -5L-6 -7M-2 -3L2 -2M5 -9L8 -7','#fff5c9',2.5)
  const spoon=stroke(shaft,'#788597',7)+stroke(shaft,'#d3e9f2',4.2)+grip+
   g(bowl+rice+spoonEdge,-length,0,1,-160-fore)
  return mouse+stroke(d,toast,17.5)+stroke(d,fur,14)+g(g(spoon,0,0,1,160)+paw,px,py,1,fore)
 }
 return {mousePaint,courier,pose}
}

// 水晶球只取原画的透明球身。三格共用一组定义，每次向前多画一层。
const ivory='#fffbed',ice='#8199b0',berry='#b76f75'
const mirror=svg=>svg+'<g transform="scale(-1 1)">'+svg+'</g>'
const use=(name,x,y,k=1,a=0)=>g('<use href="#sg-'+name+'"/>',x,y,k,a)
const shine='<radialGradient id="sg-shine"><stop stop-color="#fffbdf"/><stop offset=".38" stop-color="#ffedaf" stop-opacity=".6"/><stop offset="1" stop-color="#fff0c6" stop-opacity="0"/></radialGradient>'
const spark='<path d="M0 -10Q1 -1 7 0Q1 1 0 10Q-1 1 -7 0Q-1 -1 0 -10" fill="#fffbde"/>'
const glint=o(0,0,15,15,'url(#sg-shine)')+spark
const ink='#886862'
const holly=s('M0 0Q2 -13 18 -13Q12 -9 14 -3Q6 -5 0 0M0 0Q-8 -6 -16 -4Q-13 -10 -19 -16Q-5 -15 0 0',mint,green)+o(-5,0,4,4,'#ee9999',ink)+o(4,-3,4,4,'#ef9f99',ink)+o(2,4,4,4,'#ffb1b1',ink)
const colors=`<defs>
 ${shine}
 <clipPath id="sg-dome"><circle r="171"/></clipPath>
 <linearGradient id="sg-sky" x1=".28" y1="0" x2=".46" y2=".76">
  <stop stop-color="#505f9b"/><stop offset=".29" stop-color="#758eca"/><stop offset=".57" stop-color="#b7b4df"/><stop offset=".79" stop-color="#f4d9e8"/><stop offset="1" stop-color="#fff1da"/>
 </linearGradient>
 <linearGradient id="sg-moon" x2=".2" y2="1">
  <stop stop-color="#fffefa"/><stop offset=".55" stop-color="#fff8d5"/><stop offset="1" stop-color="#ffe4ad"/>
 </linearGradient>
 <radialGradient id="sg-cheek"><stop stop-color="#ffabb0"/><stop offset=".62" stop-color="#ffbec0" stop-opacity=".7"/><stop offset="1" stop-color="#ffd6d3" stop-opacity="0"/></radialGradient>
 <linearGradient id="sg-frost" x2=".3" y2="1"><stop stop-color="#fffef9"/><stop offset=".65" stop-color="#fffdf9"/><stop offset="1" stop-color="#dcebf6"/></linearGradient>
 <g id="sg-spark">${glint}</g>
</defs>`
const fir=s('M-4 -3L-3 -28L5 -27L4 -2Z','#d7b199','#a68783')+
 s('M0 -121Q-7 -98 -24 -79Q-29 -74 -16 -73Q-28 -53 -36 -50Q-43 -44 -24 -42Q-38 -21 -47 -17C-53 -9 -20 -7 -11 -11Q-2 -4 15 -11C37 -7 58 -14 46 -19Q33 -29 24 -42Q44 -44 35 -50Q23 -60 16 -73Q30 -74 22 -82Q8 -99 0 -121Z','#86bdb7','#658f91',1.75)+
 s('M-26 -80Q-13 -92 -4 -118Q0 -129 5 -117Q14 -91 25 -82Q30 -75 21 -76Q17 -73 7 -78Q-2 -69 -9 -77Q-32 -72 -26 -80Z','#fffdf7','#739ca6',1.5)+
 s('M-18 -71Q-12 -62 -19 -56Q2 -45 16 -57Q11 -63 17 -71Q24 -59 37 -51Q46 -42 28 -42Q18 -34 8 -42Q-4 -34 -14 -42Q-23 -37 -27 -42Q-44 -42 -38 -49Q-26 -58 -18 -71Z','#f4fcff','#739ca6',1.45)+
 s('M-25 -39Q-22 -32 -33 -23Q-18 -21 -9 -25Q0 -17 15 -25Q27 -19 33 -25Q25 -33 25 -39Q33 -30 49 -18Q57 -6 27 -10Q19 -3 11 -8Q-2 1 -13 -8Q-22 -2 -33 -9Q-58 -7 -49 -17Q-29 -33 -25 -39Z','#f8ffff','#789fa9',1.5)
function friend(){
 const warm='#7d5850',coat='#efabb0'
 const body=s('M-48 31C-79 48 -80 107 -26 113C-1 117 46 117 61 91Q76 51 45 29Z','url(#sg-frost)',ice,2.15)
 const scarf=s('M20 40Q44 41 49 31Q71 41 76 71L55 81Q51 58 29 53Z',coat,berry,1.9)+
  l('M61 48Q67 56 70 66M51 50Q59 58 61 68',2.8,'#fff1e3')+
  many(4,i=>g(l('M0 0L3 6',2.4,berry),56+i*6,81-i*3))+
  s('M-47 19Q-67 36 -51 44C-28 58 21 58 50 44Q65 32 46 18Z',coat,berry,2)+
  l('M-47 37Q-16 56 38 41',3.7,'#fff5ec')
 const arms=g(peach,-4,76,1.55,-4)+
  s('M-49 69C-43 51 -12 57 -21 79C-27 91 -55 88 -49 69Z',milk,ice,1.8)+
  s('M44 63C34 51 9 58 17 78C23 93 57 81 44 63Z',milk,ice,1.8)
 const hat=s('M-47 0C-49 -51 10 -81 41 -30Q49 -16 48 -2Z','#a3d5c7','#68958a',1.9)+
  many(6,i=>g(l('M0 0Q-2 -8 2 -20',2.6,'#dcf2de'),i*13-34,-11+Math.abs(3-i)*2,.96,4*i-10))+
  o(29,-49,14,14,'url(#sg-frost)',ice,1.8)+
  s('M-49 -9Q-11 -20 47 -11C58 -9 59 8 47 9Q-6 3 -47 12C-62 14 -59 -7 -49 -9Z',ivory,'#a18475',1.9)+
  l('M-25 -4Q3 -9 37 -5',2.6,'white')+g(holly,-35,0,1.04,11)
 const eyes=mirror(o(21,-2,4.35,4.85,warm)+o(20,-3.4,1.14,1.14,milk))
 const face=mirror(o(34,9,14,9,'url(#sg-cheek)'))+eyes+
  s('M-5 4C-10 4 -11 15 -4 13L15 8Z','#f8b079','#aa715b',1.7)+l('M-6 19Q0 25 7 19',2.1,warm)
 const head=s('M-54 1C-59 -51 43 -64 54 -9C69 45 -48 57 -54 1Z','url(#sg-frost)',ice,2.1)+
  g(hat,-1,-34,1,-9)+face
 return g(body+scarf+head+arms,-21,-4,1.055,-4)
}
const glass=`<defs><radialGradient id="sg-wall" cx=".49" cy=".48" r=".52">
  <stop offset=".68" stop-color="#f7ffff" stop-opacity="0"/>
  <stop offset=".84" stop-color="#bddbf6" stop-opacity=".11"/>
  <stop offset=".923" stop-color="#9dbfdb" stop-opacity=".33"/>
  <stop offset=".968" stop-color="#f1fcff" stop-opacity=".74"/>
  <stop offset="1" stop-color="#adcce6" stop-opacity=".37"/>
 </radialGradient>
 <linearGradient id="sg-outline" x2=".6" y2="1"><stop stop-color="#c2d6f2"/><stop offset=".33" stop-color="#faffff"/><stop offset=".72" stop-color="#adc5e2"/><stop offset="1" stop-color="#f4eeff"/></linearGradient></defs>`
function glaze(){
 const dot=(x,y,r)=>o(x,y,r,r,'#ffffffb8')
 return o(0,0,175,175,'#e9fbff32','#899db6',1.8)+o(0,0,172,172,'url(#sg-wall)','url(#sg-outline)',6.2)+
  o(0,0,167.4,167.4,'none','#ffffffa1',1.6)+o(-1,0,161,161,'none','#aee7ff50',2.4)+
  '<path fill="#ffffff32" d="M-158 -8 C-161 -115 -45 -200 61 -145 Q-109 -142 -158 -8"/>'+
  '<path fill="#ffffffad" d="M-142 -51Q-117 -125 -43 -145Q-33 -149 -31 -143Q-31 -138 -45 -134Q-104 -112 -129 -48C-134 -34 -148 -37 -142 -51"/>'+
  stroke('M-123 -95Q-104 -123 -71 -137','#fffeeeef',2.5)+
  stroke('M-15 -153Q-4 -154 7 -152','#fff7f1bb',6)+
  stroke('M149 -57Q167 -15 155 29','#e3faffbc',3.8)+
  stroke('M144 41Q135 77 106 100','#ffffffcd',8.4)+
  stroke('M-153 41Q-144 79 -116 103','#f3feffbd',3)+
  o(-144,-23,5.5,9,'#ffffffac')+dot(-151,-6,2.8)+dot(-16,-148,2.5)+dot(97,110,3.4)+
  g(glint,-124,-90,1.35,6)+g(glint,133,73,1.06,12)+g(glint,157,-72,.8,-9)
}


// 远雪落在松林前，近雪绕开脸，最后才有玻璃上的反光。
const landscape=o(0,0,174,174,'url(#sg-sky)')+o(71,-91,79,79,'url(#sg-shine)')+
 o(71,-91,29,29,'url(#sg-moon)')+g(fir,-118,59,1.18)+g(fir,126,52,.86)+
 s('M-177 42Q-40 70 26 47Q116 24 179 41L180 180L-180 180Z','#e6f4fa',ice,1.6)+
 o(-13,108,89,11,'#d6e5ef')+
 many(55,i=>o((i*83)%340-170,(i*97)%240-157,1+i%3,1+i%3,'#ffffffca'))+
 use('spark',-76,-104,.83)+use('spark',12,-120,.62)
const near=[[-94,-30,6],[116,4,8],[-64,79,5],[42,105,6],[91,58,4],[-127,54,7],[13,-90,4],[-16,137,8]]
 .map(([x,y,r])=>o(x,y,r,r,'#ffffffed')).join('')+use('spark',84,-25,1.35)+use('spark',-81,48,1.18)
function globe(layer){
 return '<g clip-path="url(#sg-dome)">'+use('background',0,0)+
  (layer>0?use('snowman',0,0):'')+(layer>1?near:'')+'</g>'+(layer>1?glaze():'')
}

// 先后两个围巾画法共用相同的填色和尺寸，便于比较接口。
const splitWrap=s('M-34 -20C-16 -9 10 -10 34 -20Q36 -15 35 -12C19 -5 -18 1 -34 -13Z','#f6acb1','#b56c73',1.55)+
 s('M9 -11L21 -14Q20 0 30 2L26 12Q10 10 9 -11Z','#f6acb1','#b56c73',1.9)+
 stroke('M17 6L26 1M20 9L28 5','#fff8e9',2)+
 l('M27 11L26 14M23 11L22 14M20 10L19 13',1.55,'#b56c73')
const {mousePaint,courier,pose}=mouseStudy()
const text=(x,y,str,size,color,weight=500,anchor='middle')=>
 `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${str}</text>`
const arrow=l('M-20 1Q-4 5 17 -3M9 -9L19 -4L12 5',2.3,'#d8b497')
function lesson(n,y,title,col,items){
 return g(`<path d="M53 0H907" stroke="#e2d5c8" stroke-dasharray="3 8" stroke-width="1.8"/>`+
  o(70,40,19,19,col)+text(70,46,'0'+n,16,milk,700)+text(104,49,title,25,col,650,'start')+
  g(arrow,328,159)+g(arrow,632,159)+
  items.map(([art,label],i)=>g(art+text(0,273,label,21,brown),176+i*304,0)).join(''),0,y)
}
const page=g(courier,803,78,1.15)+g(star,697,62,.86,-12)+g(star,900,91,.63,12)+
 text(52,51,'MILKY DOODLES    /    奶色铅笔',18,'#996d53',600,'start')+
 text(50,111,'雪镇里的四堂铅笔课',44,'#68474a',700,'start')+
 lesson(1,152,'顺着肚皮画到脚尖',bearInk,[
  [g(cub('loose'),0,207,1.68),'两只脚各自画圆'],
  [g(cub('sit'),0,207,1.68),'肚皮和脚尖一笔连'],
  [g(cub('up'),0,207,1.68),'举爪时肩膀跟着抬']
 ])+
 lesson(2,452,'围巾沿着下巴绕一圈','#a65e6a',[
  [g(splitWrap,0,165,3.25),'分成两片，接缝很重'],
  [g(pinkWrap,0,165,3.25),'转弯处只留短折线'],
  [g(rabbit(),0,214,1.45),'爪子压住围巾']
 ])+
 lesson(3,752,'让长勺够到那一口饭','#517e73',[
  [g(pose(3,-23,-87,0,'lift'),0,170,1.35),'短爪握紧长柄'],
  [g(pose(22,41,2,55,'bite'),0,166,1.38),'探头，勺子收向嘴边'],
  [g(pose(16,34,-112,43,'done'),0,166,1.38),'脸上还粘着两粒饭']
 ])+
 lesson(4,1052,'把雪分到雪人前后','#5a7297',[
  [g(globe(0),0,155,.51),'月光、松树和远雪'],
  [g(globe(1),0,155,.51),'雪人挡住背后的雪'],
  [g(globe(2),0,155,.51),'添近雪和玻璃反光']
 ])
process.stdout.write(pencil(`<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="2040" viewBox="0 0 960 1360" fill="none" stroke-linecap="round" stroke-linejoin="round" font-family="PingFang SC, sans-serif">
 <title>雪镇里的四堂铅笔课</title>
 <rect width="960" height="1360" fill="#fffaf1"/>
 ${blush+mousePaint+colors+glass}
 <defs><g id="sg-background">${landscape}</g><g id="sg-snowman">${friend()}</g></defs>
 ${page}
</svg>\n`))
