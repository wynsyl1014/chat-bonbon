import {cocoa as ink,group as g,line as l,shape as paint,oval as o} from './crayon.mjs'

const fur='#dab695', honey='#b37c55', milk='#fff7df', blush='#fa997e', pink='#ffae9d'
const red='#f68e7e', yellow='#ffd364', toast='#f0ad60', crust='#a65a37'
const blue='#a5d7d3', sky='#a1cce5', teal='#558889', brown='#905739'
const p=(d,c,w,edge,grain=c===fur ? .62 : 1)=>paint(d,c,w,edge,grain)
const wash=(d,c,opacity=.4)=>'<g opacity="'+opacity+'">'+p(d,c,0)+'</g>'
const dot=(x,y,r,c=ink)=>o(x,y,r,r,c)
const paw=(x,y,angle=0,scale=1)=>g(p('M-9 1C-10-5-6-10 1-9C9-9 12-2 9 4C6 12-8 12-9 1Z',fur,2.6),x,y,scale,angle)
const heart=(x,y,k=1,a=0)=>g(p('M0 8C-3 5-11 1-10-5Q-9-12-1-7L0-5C4-13 13-9 10-2Q8 3 0 8Z',red,2)+l('M-7-4L-6-5',1.8,milk),x,y,k,a)
const star=(x,y,k=1,a=0)=>g(p('M0-10Q1-3 8-1Q1 1 0 10Q-2 2-8 0Q-1-2 0-10Z',yellow,1.8),x,y,k,a)
const drops=(x,y,k=1,a=0)=>g(p('M0-9C2-4 9 2 4 6C1 10-7 8-5 1Q-4-2 0-9Z',sky,1.9)+l('M-2 2L-1 4',1.7,milk),x,y,k,a)
const pad=(x,y,k=1,a=0)=>g(o(0,2,4.5,3.6,blush,1.2,brown)+dot(-5,-3,1.6,brown)+dot(0,-5,1.5,brown)+dot(5,-3,1.45,brown),x,y,k,a)

function head(x,y,s=1,a=0,mood='dot',turn=0) {
  const d='M-37-13C-54-21-42-48-25-38Q-19-35-18-28C-10-31 5-34 18-29C24-46 44-42 46-28Q47-18 37-14C42-7 47 5 42 16C37 31 17 35-3 34C-24 34-43 29-44 11Q-45-2-37-13Z'
  const ears=p('M-38-22C-44-30-32-38-27-30Q-25-28-26-26Q-33-25-35-20Z M26-26C29-36 42-31 38-23L36-21Q32-24 26-26Z','#efa78a',0)
  const eyes={
    dot:o(-13,7,2.35,3.2,ink)+o(13,6.7,2.18,3.1,ink),
    sleep:l('M-18 7Q-14 11-10 7M10 7Q14 10 18 6',2.55),
    squint:l('M-18 3L-10 7L-17 10M18 3L10 7L17 10',2.6),
    cry:o(-14,7,3.4,4,ink)+o(14,7,3.45,4.1,ink)+dot(-15,5.3,1.24,milk)+dot(13,5.3,1.24,milk)+l('M-18-1Q-14-1-12-4M12-4Q14-1 18-2',1.9),
    tired:l('M-16 8L-11 8M11 7L16 7',2.5)
  }
  const cheek=(x)=>'<g opacity=".8">'+o(x,14,8.4,5.6,blush,0,ink,1)+l('M'+(x-3)+' 15l2-3m2 4l2-3',1.1,'#d87060')+'</g>'
  const muzzle=o(0,13,10.4,8.6,milk,0,ink,.35)+p('M-3.3 10C-3.8 7 3.7 7 3.4 9.6Q3 12 .1 12.6Q-3 12-3.3 10Z',ink,0,ink,.2)
  const mouth=mood==='cry'?l('M-3 17Q.5 13 3.5 17',1.6):mood==='kiss'?o(1,16,2.6,2,pink,1.4):
    mood==='wow'?o(.3,16.9,2.3,2.8,ink):l('M0 12L0 14Q-2 18-4.5 15M0 14Q2 18 4.5 15',1.5)
  const face=mood==='back'? '':g(cheek(-24)+cheek(24)+muzzle+(eyes[mood]||eyes.dot)+mouth,turn)
  const shade=wash('M-43 8Q-37 31 3 29Q36 29 44 6C43 26 29 34 1 34C-25 34-43 28-43 8Z',honey,.32)
  return g(p(d,fur,0,ink,.55)+shade+(mood==='back'?'':ears)+l(d,3)+face,x,y,s,a)
}

function button(x,y,s=1,a=0) {
  return g(p('M-2-3L0-8Q1-9 3-3L8-2Q9-1 5 2L5 7L0 5Q-6 8-5 6L-5 2L-8-2Z',yellow,1.7),x,y,s,a)
}
function scarf(x,y,a=0,s=1) {
  return g(p('M-23-7Q-4-2 22-7L23 3Q16 5 3 14Q-1 17-7 13L-24 3Z',blue,2.2)+
    l('M-19 2L-3 11Q-1 13 3 10L19 1',1.8,milk)+button(-15,5,.73,-16),x,y,s,a)
}
const cream='#fffef5'
function foam(x,y,s=1,a=0,mood='dot'){
  const shape='M-14-6C-12-17-1-11 3-21Q10-18 9-10Q17-9 17-1C25 8 14 17 5 14C2 17-6 17-9 14C-21 16-24 1-17-2Z'
  const paint=p(shape,cream,0,ink,.28)+wash('M-18 6Q-10 14-5 10Q1 15 6 10Q13 13 19 4Q18 17 5 14Q-1 18-9 14Q-17 16-18 6Z','#ffe1a8',.48)+l(shape,2.4)
  const eyes=mood==='sleep'?l('M-8 2Q-6 5-4 2M3 2Q5 5 7 2',1.8):mood==='joy'?l('M-8 3Q-6-1-4 3M3 3Q5-1 7 3',1.95):
    o(-6,2,1.68,2.16,ink)+o(5,2,1.7,2.1,ink)
  const face=eyes+o(-11,6,3.6,2.6,pink)+o(10,6,3.5,2.6,pink)+(mood==='wow'?o(0,6,1.7,2.1,ink):l('M-2 5Q0 7 2 5',1.35))
  const wave=mood==='wave'?p('M12 7Q12-1 18-6C23-10 29-3 22 5Q17 11 12 10',cream,2.15):''
  return g(paint+(mood==='back'?'':face)+wave,x,y,s,a)
}


function foot(x,y,a=0,s=1) {
  const bean=p('M-12 0C-13-9-6-15 1-15C10-15 14-4 12 4Q10 15 0 15C-8 15-12 9-12 0Z',fur,2.6)
  return g(bean+pad(0,0,1.14),x,y,s,a)
}

function whisk(bowlColor=blue){
  const body=p('M46 70C27 87 20 118 38 132Q54 143 82 134C102 124 95 91 77 74Z',fur)+
    o(66,113,18,19,milk,0,ink,.45)+foot(41,131,-25,.98)+foot(76,135,18,.9)
  const whisk=g(p('M-3 5L-4-33Q1-39 4-33L3 6Z',toast,2.3)+dot(0,-31,1.4)+
    p('M-4 4Q0 3 4 4L4 9L-4 9Z',blue,1.8)+l('M0 9C-27 39 24 39 0 9M0 9C-10 39 9 39 0 9',1.7),90,99,.93,-38)
  const bowl=p('M83 118Q86 146 115 146Q142 146 147 116Z',bowlColor,2.7)+
    l('M87 127Q116 136 142 127',2.4,milk)+button(115,136,.69,-8)+o(115,117,32,7,milk,2.3,ink,1)
  const froth=p('M86 118Q86 112 93 113Q94 106 102 107Q110 98 117 107Q124 102 128 109Q140 106 142 116Q142 121 134 121Q131 133 126 129Q124 128 124 123Q101 126 86 118Z',cream,1.85)
  const far=p('M76 78Q100 79 106 89C114 104 90 107 81 92',fur,2.45)
  const near=
    p('M41 93Q37 104 57 110Q77 115 85 102Q93 94 83 87C76 84 70 92 65 92L58 90',fur,2.65)
  return body+far+scarf(61,81,4,.88)+head(60,53,.91,6,'wow',5)+
    bowl+froth+whisk+near+foam(127,45,.96,15,'joy')+
    o(118,77,3,3,cream,1.5)+o(129,93,4.3,4,cream,1.7)+dot(142,73,2.3,blue)+
    l('M12 91L22 96M15 108L21 107M62 17L64 8M53 18L50 11',2.1)+star(114,16,.72,15)
}
function wave(){
  const body=p('M57 91C41 93 32 98 31 112Q32 125 44 118Q42 125 46 130C35 148 57 154 65 139Q75 142 83 136C101 155 119 133 99 122Q103 115 98 103C119 104 144 77 129 71C119 67 118 87 94 84Z',fur)+o(72,120,14,13,milk,0,ink,.65)+l('M44 118L47 111',2.15)
  return body+pad(126,84,1,29)+scarf(72,105,-4)+head(71,72,.99,-6)+
    foam(69,29,.8,7,'wave')+l('M126 53Q138 55 143 64M131 46Q139 46 144 52M98 16L104 11M100 23L108 22M23 122L19 129M30 126L29 133',2.1)+heart(17,29,.73,-18)
}
function donut(){
  const glaze=p('M-43-6Q-45-23-32-29C-26-42-7-42 0-38Q13-43 25-34C39-33 47-15 41-6Q44 4 39 14C31 25 27 14 23 24Q12 40-4 34C-12 33-12 23-21 26Q-34 30-36 18Q-48 15-43-6Z','#995436',2)+
    p('M-20-4C-20-23 16-26 20-6Q21 17 0 17Q-21 17-20-4Z',toast,2.5)+o(0,-1,16.5,14,ink)
  const rods=['M-28-22L-24-26','M-36-9L-31-6','M-9-28L-3-30','M15-29L18-25','M32-20L30-14','M31 3L35 6','M16 18L12 23','M0 26L-5 24','M-20 15L-25 16','M-31 3L-28 6']
  const body=p('M83 74Q63 87 70 116Q77 142 108 139C143 140 137 92 113 79Z',fur)+
    o(97,116,18,19,milk,0,ink,.4)+foot(85,134,-17,.9)+foot(123,131,23,1.02)
  const reach=p('M114 96C115 107 106 117 89 117C71 117 71 99 87 98Q95 99 98 94',fur,2.65)
  return body+scarf(99,84,-3,.86)+head(100,55,.92,-8,'dot',-6)+
    g(p('M-45-4C-44-30-24-41 1-41C25-43 46-26 46-3C48 24 29 42 2 43Q-46 44-45-4Z',toast,2.9)+glaze+
      rods.map((r,i)=>l(r,2.9,[milk,red,blue,yellow][i%4])).join('')+foam(1,0,.86,13,'wow'),46,107,.79,-9)+
    reach+paw(59,78,-16,.92)+star(27,39,.95,8)+star(42,55,.66,12)+l('M139 84Q146 87 147 96M136 91Q141 94 141 100',2)
}

function dash(){
  const breeze=l('M19 66L9 66M27 95L12 96M36 104L20 105M16 119L10 120',2.15,teal)
  const tails=p('M70 84Q45 75 20 84L35 77L24 72Q48 69 69 78Z',blue,2.3)+
    p('M62 84Q54 96 35 92Q48 91 52 83Z',blue,1.9)
  const body=p('M63 75Q50 81 47 96L35 90C24 82 15 99 31 106C42 112 55 116 60 109L70 115Q58 124 69 128Q84 131 89 119L91 96Q101 102 106 94Q113 85 95 82Z',fur)
  const wheels=[35,121].map(x=>o(x,132,11,11,brown,2.6,ink,1)+o(x,132,5.5,5.5,milk,1.6)+dot(x,132,2.1,teal)).join('')
  const scooter=wheels+p('M37 126L93 126Q101 125 109 114L114 118Q104 134 96 134L39 134Q31 133 37 126Z',blue,2.3)+
    p('M107 90L113 88L124 131Q123 136 118 134Z',blue,2.3)+
    p('M96 87Q94 82 100 82L121 81Q128 86 122 90L99 91Z',yellow,2.3)+button(114,110,.79,-6)
  return breeze+body+tails+scarf(75,82,9,.88)+head(83,55,.82,11,'dot',6)+scooter+paw(95,91,-21,.96)+
    foam(26,43,.73,-24,'wow')+l('M130 51L142 45M133 61L151 61M129 70L140 76',2.3)+star(51,23,.62,-14)
}
function tears(){
  const ears=l('M23 46Q15 49 16 64M16 40L10 48M107 22Q117 25 119 33M119 17L125 23',2.2)
  const body=p('M41 95Q23 113 32 128C37 142 76 146 93 133Q106 126 98 99Z',fur)+o(66,126,15,10,milk)
  const tears=p('M46 91C46 100 32 106 36 113C39 121 48 116 48 109Q47 102 50 92Z',sky,1.6,teal)+
    p('M83 89Q87 105 93 101C98 97 88 92 87 87Z',sky,1.4,teal)+l('M39 110L40 113',1.6,cream)
  const hanky=p('M86 103L108 94L117 116Q101 123 92 121Z',blue,1.95)+l('M92 107Q99 107 105 102',1.85,milk)
  return ears+body+head(65,78,1.13,-4,'cry')+tears+paw(56,119,25,.92)+paw(81,119,-25,.92)+
    hanky+foam(124,111,1.02,-18)+o(107,114,4.3,4.8,cream,1.8)+drops(21,99,.72,57)+drops(12,115,.49,31)+heart(134,69,.77,18)
}
function mail(){
  const letter=g(p('M-46-20Q-45-25-38-25L41-24Q48-24 47-18L47 20Q47 26 42 26L-41 25Q-47 25-46 19Z',milk,2.65)+
    l('M-44 22L-15-3M45 23L14-3',1.8,brown)+
    p('M-45-21Q-45-25-39-25L41-24Q47-24 46-20L5 7Q0 10-5 7Z','#fffdf1',2.1)+
    heart(0,5,.97,1)+l('M-37 6L-37 13M-37-1L-37 1M37-3L37 6',2,blue),76,113,1.03,-8)
  return head(73,57,.97,6,'kiss')+letter+paw(28,108,26)+paw(120,100,-19)+
    foam(129,72,.79,20,'joy')+heart(134,28,.9,19)+heart(21,69,.7,-19)+heart(12,50,.45,-22)
}

function sulk(){
  const haunch=p('M55 77C38 86 31 102 32 116Q18 128 32 135C40 140 47 135 51 136Q62 140 79 136C95 142 112 134 99 118Q104 96 85 80Z',fur)+
    l('M31 117Q31 122 36 123M100 117Q99 122 94 124',2.45)+o(66,120,10,9,fur,2.65,ink,.64)
  const neck=p('M43 83Q68 92 89 80L90 89Q70 100 46 94Z',blue,2)+
    p('M66 93Q54 89 52 104Q63 105 68 96Q77 106 84 99Q78 90 66 93Z',blue,2)+button(67,94,.67,7)
  const puff=l('M118 63C105 49 123 46 127 51C128 39 145 40 143 53Q139 63 126 59L114 73',2.35,brown)
  return haunch+neck+head(64,58,.94,1,'back')+puff+
    l('M19 78L13 87M23 86L20 93M121 88L119 93M132 90L131 95',2.2)+
    foam(128,121,1,-1,'back')+o(129,129,4,4,cream,1.55)+
    l('M130 25L120 30M117 13L113 22',2.1,red)
}

function biscuit(){
  const bitten='M-22 12Q-34-5-20-21C-8-32 6-29 14-23Q8-13 20-10Q14-1 26 2C25 16 11 28-3 26Q-16 24-22 12Z'
  const chip=g(p(bitten,toast,2.5)+l('M-22 0Q-15 22 4 21Q12 20 18 14',2,crust)+
    ['M-11-18L-7-19L-6-14L-12-13Z','M-18-5L-14-6L-12-1L-17 1Z','M2-10L8-8L6-4L1-6Z','M9 6L14 4L15 10L10 12Z','M-7 6L-3 4L-1 8L-5 11Z'].map(d=>p(d,brown,1.4)).join('')+
    dot(-5,-5,1.2,brown)+dot(2,14,1,crust)+dot(-16,7,1.1,crust),62,108,1.02,-9)
  const crumbs=dot(98,84,2.1,crust)+dot(94,77,1.6,brown)+dot(102,80,1.5,toast)+
    p('M121 132L124 127L128 132L125 135Z',toast,1.4)+dot(135,138,1.95,crust)
  const body=p('M57 77Q26 83 32 114Q30 138 66 140C101 145 116 120 106 96L88 77Z',fur)+o(81,117,18,15,milk)
  return body+foot(41,131,-25,.97)+foot(102,133,24,.97)+head(76,58,.98,9,'dot',5)+chip+
    paw(37,103,-37)+p('M99 111C99 101 87 93 80 99C75 104 81 114 84 115Q93 123 102 117',fur,2.65)+
    foam(128,104,.87,8,'dot')+crumbs+dot(136,111,1.3,brown)+dot(131,114,1.1,crust)+
    l('M19 45L12 41M19 56L9 56M130 70L137 64M136 79L146 77',2.15)
}
function full(){
  const back=p('M45 90Q56 53 112 75C126 76 126 68 135 73C148 81 137 91 128 95C139 101 150 98 149 111Q148 123 133 119Q126 115 119 119C106 134 65 138 49 120Z',fur)
  const tummy=p('M69 83Q94 63 115 83Q128 102 110 114Q89 122 69 108Z',milk,0)+l('M116 93L117 97',1.8,brown)
  return back+tummy+head(49,99,.8,-28,'tired',0)+
    p('M69 122Q81 131 96 119C106 110 94 100 84 108L76 111',fur,2.65)+
    foam(96,53,1.13,4,'joy')+l('M66 45Q60 53 65 61M59 42Q54 47 55 52M126 44Q130 49 127 55M133 40Q138 46 135 53',2.1)+
    l('M16 139Q25 141 38 137M105 132L125 128',1.8,honey)+star(26,46,.8,-18)+star(45,29,.62,14)
}

function hooray(){
  const jump=p('M47 76C33 77 30 59 20 63Q6 70 23 87Q29 95 43 95L44 104C24 104 24 125 43 125Q52 125 62 119Q76 121 83 117C82 137 105 138 105 122L102 103Q117 99 122 82Q124 71 114 70Q105 69 103 79L90 76Z',fur)+
    o(73,103,15,11,milk,0,ink,.57)+pad(24,74,.91,-29)+pad(113,82,.89,28)
  const confetti=star(18,37,1,5)+star(131,60,.75,18)+button(125,124,1.03,14)+
    l('M49 142L52 132M62 146L61 134M100 145L96 142',2.35)+
    l('M137 78L145 74M18 107L13 111M32 16L26 10',3.4,red)+
    l('M143 101L136 97M107 11L110 18',3.6,teal)
  return jump+scarf(74,82,8,.82)+head(71,54,.86,7,'squint')+
    g(p('M-4 13Q0 15 5 13Q6 21 0 21Q-5 21-4 13Z',red,1.55),71,54,.86,7)+foam(136,33,.72,19,'joy')+confetti
}
function love(){
  const body=p('M53 83Q23 96 25 117C25 145 57 145 83 140C118 136 128 97 103 79Z',fur)+foot(45,132,-36,.87)+foot(94,135,8,.85)
  const squash=p('M48 98Q49 114 66 123C75 129 92 121 86 109Q83 103 72 104L66 97',fur,2.9)
  return body+p('M88 77Q115 69 125 92Q132 114 109 118Z',fur)+
    foam(106,99,1.45,14,'sleep')+head(59,65,1,17,'sleep',5)+
    squash+heart(128,39,1.11,17)+heart(101,19,.7,-8)+
    l('M19 123Q11 115 13 106M14 132L9 126M140 85Q147 90 146 100',2.05)
}
function sleep(cushion=blue){
  const bed=p('M15 98C21 83 46 85 73 90Q117 76 144 94Q152 99 145 112C137 122 154 129 143 136Q114 147 75 139C50 141 15 145 11 134C8 125 19 123 15 113Q9 107 15 98Z',cushion,2.6)
  const seams=l('M19 132Q30 135 42 134M126 134L139 130M138 98L135 96',2,milk)
  const rump=p('M61 108Q68 66 108 73C134 75 139 108 128 115Q134 127 123 128L77 127Z',fur)+
    o(131,93,8,8,fur,2.35,ink,.6)+l('M128 115Q119 107 110 118',2.3)
  const moon=g(p('M8-14C-8-16-18 3-5 13Q6 21 17 8C2 12-4-6 8-14Z',yellow,2.2),31,35,.99,-6)
  return bed+seams+rump+head(55,92,.92,-6,'sleep',-3)+paw(36,123,0,.82)+
    p('M106 102Q110 113 98 121C84 134 72 128 76 117Q78 111 90 109',fur,2.5)+
    foam(115,60,.86,8,'sleep')+moon+star(57,25,.79,-13)+star(14,51,.52,5)+
    l('M67 40L74 37L70 46L79 43M85 29L96 25L90 38L103 34M113 18L125 13L119 29L133 24',2.24)
}
export const bears=[
  ['打出一朵奶泡',whisk],['跟我打招呼',wave],['找到你啦',donut],
  ['马上到',dash],['给你擦擦',tears],['寄一个亲亲',mail],
  ['哼哼',sulk],['谁偷吃了',biscuit],['撑成小山',full],
  ['好耶',hooray],['抱抱',love],['叠着睡',sleep],
]

export { head, foam, paw, foot, heart, button, star, scarf, fur, milk, cream, toast, honey, blue, red, yellow, brown, whisk, sleep }
