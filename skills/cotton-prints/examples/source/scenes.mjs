import {path,place,box,oval,dot,heart,glint,fruit,flower,bow,rose,milk,maple,chestnut,honey} from './studio.mjs'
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


// 枫糖书店。浅蓝从树梢透到纸面，枫叶落向桌上的书和点心。
function mapleBough(d){
  const branch=path('M5-6C39 9 94 18 161 11Q139 18 87 18Q112 27 115 37Q85 19 45 16Q30 16-8 10Z','#aa704c')+
    path('M-7 1Q29 48 60 53Q48 55 29 46Q34 77 38 90Q27 75 19 44L-7 25Z','#ae764b')
  const sprays=[[12,6,1.84,164],[47,13,1.15,135],[60,16,.89,70],[71,13,1.14,-30],
    [94,17,1,-11],[113,15,.73,145],[137,12,1.02,60],[155,11,.84,107],[26,63,.92,176],
    [33,77,.84,132],[6,44,1.31,166],[26,27,1.43,107],[48,47,.85,122],[99,22,.73,114]]
  const tones=['#d78151','#eca14b','#f9c878','#edac4f','#efb866','#ffdb93']
  const leaf=(s,r,f)=>place(0,0,maple(0,-15,1,0,f)+layer(maple(0,-15,1,0,d.c.ref('gauze')),.11),s,r)
  return branch+sprays.map(([x,y,s,r],i)=>place(x,y,leaf(s,r,tones[i%6]))).join('')
}
function orchard(){
  const ridge=path('M0 433C82 439 119 526 208 478C303 430 347 388 402 394V617H0Z',paint('hill'))+
    path('M0 478Q73 453 147 504Q201 539 293 501Q338 475 402 481V719H0Z',paint('meadow'))
  const grove=path('M0 472Q21 454 34 486Q69 481 69 518Q104 535 102 562Q137 555 149 598L190 635H0ZM402 433Q385 402 364 433Q345 435 345 464Q323 457 310 487Q279 493 277 531L200 606H402Z',paint('apricot'))+
    path('M0 573Q20 533 41 580Q76 563 77 608Q109 596 128 646Q134 691 250 734H0ZM402 544Q378 501 347 556Q318 555 316 585Q284 571 267 630Q221 691 139 734H402Z',paint('mapleGold'))
  return ridge+grove
}
function autumnSky(d){
  const air='<defs>'+dye('blueSky',[[0,'#91b5ca'],[.31,'#c8dfe7'],[.63,'#fff1d7'],[1,'#f9d798']])+
    dye('hill',[[0,'#abc0c7',.56],[1,'#f0d5b4',0]])+
    dye('meadow',[[0,'#c7b594',.56],[.65,'#fae3bc',.18],[1,'#fdf8ef',0]])+
    dye('apricot',[[0,'#eaae62',.55],[.62,'#facf7e',.73],[1,'#f1b071',0]])+
    dye('mapleGold',[[0,'#e99547',.65],[1,'#d58548',.84]])+
    dye('daylight',[[0,'#fffcf6'],[.45,'#fffcf5',.94],[.78,'#fffaf0',.61],[1,'#fffaf0',0]],'spot')+
    glow('butter','#fff0be')+glow('silk','#fffdf5')+'</defs>'
  const sky=box(0,0,402,722,0,paint('blueSky'))+
    oval(340,230,151,155,paint('butter'))+dot(348,224,23,'#fffbe7')+
    path('M-7 111Q35 103 52 110T134 120Q96 126 52 120T-7 125Z',cream,.36)+
    path('M418 248Q361 233 308 251T171 257Q248 269 301 261T418 261Z',cream,.69)
  const light=oval(190,401,233,302,paint('daylight'))+
    oval(193,634,199,190,paint('silk'))+layer(oval(214,178,151,182,paint('silk')),.65)+
    layer(oval(28,463,82,148,paint('butter')),.6)+oval(145,691,126,74,paint('silk'))
  const canopy=layer(mirror(place(-3,-4,mapleBough(d),1.09)),.94)+
    layer(oval(351,14,114,78,paint('butter')),.34)+maple(22,16,.81,24,'#f5c87b')+
    maple(51,11,.51,139,'#ffdfa0')+glint(67,23,.43,cream)
  const floating=[[42,151,.72,-23],[69,166,.35,32],[13,298,.91,73],[370,360,.62,124],
    [324,406,.47,31],[383,464,.95,-32],[37,469,.56,22],[349,553,.65,35],[67,608,.47,123],[182,699,.47,46]]
    .map(([x,y,s,r],i)=>maple(x,y,s,r,['#d9824d','#e8a452','#f5b766','#cd6b42'][i%4])).join('')
  const sunspots=repeat(31,i=>dot((97*i+61)%402,113+(133*i)%579,1.4+i%5,cream))
  return air+sky+orchard()+light+layer(sunspots,.61)+canopy+floating+
    glint(59,130,.68,cream)+glint(339,388,.71,cream)+glint(347,382,.34,cream)+glint(43,449,.81,cream)
}

function readingTable(d){
  const [[,cake],[,latte],[,tea],[,pancakes]]=menu(d)
  const book=(x,y,f)=>place(x,y,box(0,0,115,16,4,f)+box(2,3,106,10,3,'#ffe6b7')+
    path('M28 3H38V25L33 20 28 25Z',f))
  const wood='<defs>'+dye('wood',[[0,'#fbe1ae'],[.48,'#e7ad77'],[.63,'#df9959'],[1,'#d4925f']])+'</defs>'+
    box(0,717,402,160,0,paint('wood'))+box(0,717,402,6,0,'#fff1d3')+
    path('M170 723H334L218 768H45ZM351 723H373L259 768H245Z','#ffedc5',.52)+
    box(0,769,402,5,2,'#ffda9e')
  return wood+shadow(58,764,80,7)+shadow(136,766,42,6)+shadow(283,753,101,12)+shadow(367,721,39,6)+
    book(-13,748,'#9f5842')+book(-31,733,'#819389')+book(-10,718,'#b97338')+
    place(137,745,pancakes,.8,3)+place(366,691,tea,1.17,-6)+
    place(316,720,cake,1.02,-5)+place(251,728,latte,1.01,-2)+
    chestnut(385,741,.87,23)+chestnut(359,745,.74,-16)+maple(194,739,.56,28,'#c46a43')
}
export function paper(d){
  const contact=dye('contact',[[0,d.deep,.44],[1,d.deep,0]],'spot')
  return '<defs>'+contact+'</defs>'+(d.fall?autumnSky(d)+readingTable(d):cakeRoom(d)+pastryTable(d))
}

export function desk(d){
  const cut='M-8 2Q92-13 199 2Q330 18 411-3V98H-8Z'
  return path(cut,d.fall?'#f7dbb1':'#f3e7ea')+
    path(cut,d.fall?honey:rose,d.fall?.35:.11)+
    path('M-8 60Q115 85 208 66Q310 49 409 65V99H-8Z','#fff9f3')+
    (d.fall?maple(325,73,.54,15):bow(325,74,.59,11,'#98bda5','#70977b'))+
    heart(68,78,.45,d.accent,9)+glint(83,73,.4,d.soft)
}
