import {path,place,box,oval,dot,heart,glint,fruit,flower,bow,rose,milk} from './studio.mjs'
import {menu} from './tea.mjs'

const layer=(art,a)=>`<g opacity="${a}">${art}</g>`
const repeat=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('')
const mirror=art=>`<g transform="translate(402 0) scale(-1 1)">${art}</g>`
const paint=id=>'url(#'+id+')'
function dye(id,stops,axis='y'){
  const type=axis==='spot'?'radialGradient':'linearGradient'
  const direction=axis==='y'?' x2="0" y2="1"':''
  const colors=stops.map(([p,c,a=1])=>`<stop offset="${p}" stop-color="${c}" stop-opacity="${a}"/>`).join('')
  return `<${type} id="${id}"${direction}>${colors}</${type}>`
}
const glow=(id,f)=>dye(id,[[0,f],[.52,f,.71],[1,f,0]],'spot')
const shadow=(x,y,w,h)=>oval(x,y,w,h,paint('contact'))
const cream='#fffdf7'
const leaves=(x,y,s,r)=>place(x,y,
  path('M0 1Q-4-18-24-17Q-20 0-1 4Q-6 11-14 12L-11 15Q0 11 4 0Z','#8ab79c')+
  path('M0 2Q-5-21 14-24Q19-7 0 2Z','#adcdb0'),s,r)
function berrySpray(x,y,s,r){
  return place(x,y,leaves(-6,3,1.22,-19)+leaves(8,-3,.94,54)+fruit(3,11,1.1,11)+
    flower(-14,6,.77,cream,'#efc17f')+flower(17,2,.5,milk,'#edc38a'),s,r)
}

// 奶油耳朵。帘子的折光沿着布幅走，莓果花束收在帘腰。
function drape(d,stretch=1){
  const hem='M-6 0H101C93 51 73 119 25 156C37 208 63 318 49 563Q38 590 26 579Q19 603-8 593Z'
  const folds=path(hem,'#fffcfb',.76)+
    path('M-6 0H85C74 67 59 113 21 153C42 239 43 416 33 552Q19 576 0 565Z',paint('folds'))+
    path('M7 0H49Q45 94 14 156Q33 308 16 564L0 568Q15 351 5 153Q24 55 7 0Z','#bf9eaf',.27)+
    path('M70 0Q56 111 17 154Q43 118 48 0ZM23 162Q54 313 40 546L30 563Q41 269 23 162Z',cream,.58)+
    path(hem,d.c.ref('gauze'),.092)
  const tie=path('M-4 144Q14 151 33 140L33 152Q18 163-4 158Z','#fff7f3')+
    path('M19 150Q39 166 45 194L38 190L32 196Q37 177 16 154ZM14 157Q11 190 4 193L-1 188V153Z','#94b6a6')+
    bow(20,153,1.33,-16,'#aecabb','#80a995')+berrySpray(18,144,.82,-17)
  return `<g transform="scale(1 ${stretch})">${folds}</g>`+place(1,158*(stretch-1),layer(tie,.84))
}
function valance(d){
  const flap='M-23-4H23V11C23 39-23 39-23 11Z'
  const band=repeat(9,i=>place(17+i*46,0,
    place(0,8,path(flap,'#bf9cac',.20))+place(0,5,path(flap,cream))+
    path(flap,i%2?paint('ribbon'):paint('folds'))+path(flap,d.c.ref('gauze'),.11)+
    dot(0,21,2.65,i%2?'#d6b8c6':cream)+dot(-8,19,1.4,cream)+dot(8,19,1.4,cream)))
  return band+layer(berrySpray(9,22,.71,10)+berrySpray(389,19,.73,11),.76)
}

function cakeStand(){
  const glass=dot(0,-46,5,'#a9d3c8')+
    path('M-34 4V-11C-34-54 33-54 33-11V4Z','#b2dad3',.73)+
    path('M-30-1V-10C-30-49 29-49 29-10V-1Z','#f2fcf5',.8)+
    path('M-26-15Q-26-31-10-34Q-20-29-21-16Z','#fff')
  const base=box(-37,3,74,6,3,'#88bbac')+
    path('M-6 8H6Q3 19 20 21V25H-20V21Q-3 19-6 8Z','#9dc8b4')
  const berryCake=box(-23,-14,46,19,4,'#d89768')+box(-23,-9,46,8,0,'#fff9dd')+
    [-15,-4,7,17].map(x=>dot(x,-5,3.4,'#e78291')).join('')+
    box(-24,-18,48,7,3.5,'#fff4d9')+fruit(-8,-20,.7,-7)+fruit(6,-21,.65,12)
  const shelf=path('M-63 32Q-55 51-17 51H43V32Z','#d4bac7',.45)+
    repeat(7,i=>dot(-55+15*i,32,7.8,cream))+box(-67,26,111,9,4.5,'#e2bdc7')+
    box(-67,24,111,7,3.5,cream)+shadow(-3,25,35,4)
  return shelf+glass+berryCake+base+
    place(-41,16,leaves(0,0,.88,7)+fruit(0,4,.73,7)+flower(-12,2,.59,cream,'#ffd175'))+
    bow(0,-41,.67,-5,rose,'#c67688')+glint(-39,-23,.65,'#fff')
}
function cakeRoom(d){
  const pink='<defs>'+dye('petal',[[0,'#e9d6dc'],[.28,'#f2e4e8'],[.64,'#efe0e6'],[1,'#eddade']])+
    dye('folds',[[0,'#d4b8c7'],[.21,'#e3cbd4'],[.64,'#f1dfe4'],[1,'#dabecb']],'x')+
    dye('ribbon',[[0,'#f5e7e7'],[.5,'#fffaf5'],[1,'#f3e5e8']],'x')+
    glow('batiste','#fffaf7')+glow('sugar','#fffefe')+'</defs>'
  const paper=box(0,0,402,874,0,paint('petal'))+
    layer(repeat(13,i=>box(32*i,0,15,760,0,cream)),.27)+
    oval(159,249,213,265,paint('batiste'))+oval(233,531,214,310,paint('sugar'))+
    path('M402 56L0 354V425L402 96ZM402 117L0 448V469L402 142Z','#fffefa',.31)
  const sides=drape(d)+mirror(drape(d,1.34))
  const trim=layer(leaves(11,443,1.08,10)+leaves(12,438,.85,98)+fruit(23,451,.92,-15)+
    flower(12,434,.86,cream,'#f2c17c')+flower(36,440,.65,cream,'#efbd7b')+
    bow(12,451,.88,-19,'#94b7a0','#79a488')+flower(50,291,.64,cream,'#edc28f')+
    flower(374,537,.72,cream,'#edbc82')+heart(46,603,.58,'#c6889b',16)+heart(59,594,.34,'#c6889b',-11)+
    heart(342,335,.46,'#c28093',19)+glint(323,351,.77,cream)+glint(63,293,.61,cream)+
    glint(37,400,.69,cream)+glint(59,424,.46,cream)+glint(346,556,.8,cream),.74)
  return pink+paper+sides+valance(d)+trim+layer(place(369,406,cakeStand(),.91),.83)
}

// 桌上的点心共用一块绣边餐垫。先放投影，再摆后排和前排。
function doily(x,y,w){
  return shadow(x,y+4,w+7,14)+oval(x,y,w,11,cream)+repeat(20,i=>{
    const angle=i*Math.PI/10
    return oval(x+w*Math.cos(angle),y+9.5*Math.sin(angle),w*.16,3.4,cream)
  })
}
function pastryTable(d){
  const [[,cake],[,soda],[,stack],[,bottle]]=menu(d)
  return box(0,728,402,150,0,'#e2c6cc')+box(0,732,402,150,0,cream)+
    box(0,738,402,140,0,'#f2dfe3')+path('M0 738H215L96 784H0ZM237 738H268L165 784H136Z',cream,.46)+
    doily(47,756,67)+doily(335,753,82)+shadow(34,756,40,6)+shadow(93,761,23,5)+
    shadow(288,758,26,4)+shadow(356,748,36,5)+place(38,731,stack,.97,-2)+
    place(92,739,bottle,.9,5)+place(352,720,soda,1.12,4)+place(288,729,cake,1.05,0)+
    leaves(389,756,.8,8)+flower(391,754,.7,milk,'#efbf73')+fruit(324,753,.91,-8)
}


export function paper(d){
  const contact=dye('contact',[[0,d.deep,.44],[1,d.deep,0]],'spot')
  return '<defs>'+contact+'</defs>'+(cakeRoom(d)+pastryTable(d))
}

export function desk(d){
  const cut='M-8 2Q92-13 199 2Q330 18 411-3V98H-8Z'
  return path(cut,'#f3e7ea')+
    path(cut,rose,.11)+
    path('M-8 60Q115 85 208 66Q310 49 409 65V99H-8Z','#fff9f3')+
    (bow(325,74,.59,11,'#98bda5','#70977b'))+
    heart(68,78,.45,d.accent,9)+glint(83,73,.4,d.soft)
}
