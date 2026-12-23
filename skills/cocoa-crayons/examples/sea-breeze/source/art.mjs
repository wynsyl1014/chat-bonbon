import {cocoa as ink,group as g,line as l,oval as o,shape as p} from './crayon.mjs'

const navy='#465374',sea='#84d1e8',mint='#82ddc9',blue='#4286bf',light='#dcf5fa'
const cloud='#fffef6',pink='#ffa9a6',peach='#ffccae',gold='#ffd357',coral='#ff795b'
const lilac='#c8b1eb', wood='#e2ab72',brown='#925333',kelp='#639c74'
const dot=(x,y,r,c=ink)=>o(x,y,r,r,c)
const glint=(x,y,s=1,a=0)=>g(p('M0-10Q1-2 8-1Q2 1 0 10Q-1 2-8 0Q-1-3 0-10Z',gold,1.7),x,y,s,a)
const heart=(x,y,s=1,a=0)=>g(p('M0-4C6-17 23-5 1 10C-24-2-7-17 0-4Z','#ff8290',1.9)+dot(-5,-4,1.5,cloud),x,y,s,a)
const bubble=(x,y,r)=>o(x,y,r,r,light,1.6,blue,1)+dot(x-r*.3,y-r*.34,r*.35,cloud)
const ripple=(x,y,s=1)=>g(l('M-24 0Q-19 7-12 1Q-5 8 2 0Q9 7 15 1Q19 6 24 1',2.35,blue),x,y,s)
const star=(x,y,s=1,a=0)=>g(p('M0-15Q3-15 5-6Q19-7 15-2L8 4C15 19 10 16 0 10C-11 18-15 16-9 4Q-24-7-5-6Q-2-15 0-15Z',gold,2)+
  dot(-4,1,1.62)+dot(4,1,1.62)+dot(-8,-2,1.5,peach)+dot(8,-2,1.5,peach),x,y,s,a)
const shell=(x,y,s=1,a=0)=>g(p('M-6 11C-9 8-23-1-17-7Q-17-13-11-12Q-7-19-2-14Q5-20 9-13Q15-15 17-8Q24-3 7 11L8 14Q0 17-8 14Z',pink,2.1)+
  l('M-12-6L-5 7M-6-11L-2 6M2-10L1 5M11-8L5 6',1.75,'#b94f4a')+l('M-5 11L5 11',1.7,cloud),x,y,s,a)
const hood='#292832',beakInk='#1f1921',down='#d5d4d7',shadow='#b8b9c2',silver='#efeeef'
const foot=(x,y,s=1,a=0)=>g(p('M-13 0Q-8-8 4-7Q15-4 12 2Q12 6 6 5Q1 9-3 6Q-15 9-13 0Z',hood,2.2,ink,.49)+
  l('M-6 4L-4 1M2 4L4 1',1.15,'#857981'),x,y,s,a)
const wing=(x,y,s=1,a=0)=>g(p('M-9-8C-9-22 10-23 10-6C11 8 2 21-4 19Q-11 17-9-8Z',shadow,2.5,ink,.91)+
  l('M-5-6Q-7 2-5 8M-1-8L-2-3',1.8,down),x,y,s,a)

function crab(x,y,s=1,a=0){
  const claw=g(p('M-1 7Q-12 2-7-6Q-5-9-2-3L3-9Q12-5 6 3L3 7Z',coral,1.95)+dot(-4,1,1.2,cloud),-18,6,1,-21)
  return g(p('M-7 1C-20-10-6-30 9-24C25-26 31-3 15 8L9 16L-9 13Z',lilac,2.05)+
    l('M5-6C9 0 20-10 11-17C-2-25-10-8-3-4M5-10Q11-9 7-13',1.85,'#81569c')+
    l('M-9 14L-12 18M-4 14L-6 19M8 12L12 16M16 10L20 14',2.6)+
    o(-3,7,15,9,coral,2,ink,1)+l('M-10 4L-10-4M0 3L1-5',2.13)+dot(-10,-4,2.76)+dot(1,-5,2.74)+
    l('M-8 8Q-5 11-2 8',1.65)+claw+g(p('M0 7Q-11 0-5-7L0-3L3-8Q12-4 6 4Z',coral,1.96),13,7,.9,23),x,y,s,a)
}
function cap(x,y,s=1,a=0){
  return g(p('M-18 1C-35-18-12-25-2-21Q22-26 24-12Q26-7 17 1Z',cloud,2.3)+
    p('M-18-5Q2-9 18-5L17 2Q2-1-17 3Z',blue,1.95)+
    l('M0-17L0-9M-4-12Q-1-7 4-12',1.7,navy)+o(0,-17,1.6,1.7,cloud,1.2,navy)+
    p('M-16 2Q-29 10-31 2L-23-3Z',blue,1.8),x,y,s,a)
}
function face(x,y,s=1,a=0,mood='plain',hat=false,turn=0){
  const outline='M-43 8C-44-21-24-37-3-37Q0-41 3-37C24-38 43-21 43 6Q46 23 32 29Q20 36 1 34Q-18 37-33 29Q-45 24-43 8Z'
  const white='M-36 10C-34-8-26-21-17-18C-7-17-8 3-4 12Q0 18 4 12C8 4 6-20 19-19C30-17 36 2 36 11Q39 26 24 29Q13 32 0 31Q-14 33-27 28Q-39 25-36 10Z'
  const eyes={
    joy:l('M-22 8Q-18 1-13 7M13 7Q17 0 22 7',2.8),
    sleep:l('M-23 6Q-18 11-13 6M13 6Q18 10 23 5',2.6),
    sad:l('M-24-2Q-18-1-15-5M14-5Q18-1 23-2',1.85)+dot(-18,7,4.4,beakInk)+dot(18,7,4.4,beakInk)+dot(-19,5,1.53,cloud)+dot(17,5,1.49,cloud),
  }
  const beak=p('M-6 11Q-6 7 0 7Q7 7 6 12Q0 23-6 11Z',beakInk,1.35,beakInk,.21)+
    (mood==='oh'?o(0,13,2.8,3,coral):l('M-2 10L0 9',1.3,'#9d949b'))
  const cheeks=o(-25,15,6.15,3.7,'#ffbbb7',0,ink,.7)+o(25,15,6.3,3.7,'#ffb9b2',0,ink,.7)
  const mask=p(white,cloud,0,ink,.3)+cheeks+beak+(eyes[mood]||o(-17,6,3.43,4.12,beakInk)+o(17,6,3.47,4.14,beakInk))
  return g(p(outline,hood,2.9,ink,.44)+(mood==='back'?'':g(mask,turn,0))+
    (hat?cap(9,-32,.87,12):''),x,y,s,a)
}
function belly(x,y,s=1,a=0){
  const coat='M-35-13C-31-30-18-42 2-40C19-40 33-27 37-10Q42 2 39 11Q44 21 32 30Q31 35 24 34Q15 40 2 37Q-9 42-20 38Q-25 41-31 34Q-43 27-39 12Q-43 12-39 5Q-39-6-35-13Z'
  const fluff='M-29 3C-26-11-14-18-2-16Q0-19 8-16Q23-16 26-2C33 14 24 30 9 30Q5 33-2 31Q-21 33-29 15Q-33 15-29 3Z'
  return g(p(coat,down,2.67,ink,1)+p(fluff,'#e4e3e5',0,ink,1)+
    l('M-20-4L-18-1L-15-5M-4 4L-2 9L1 5M12-7L14-3L16-7M14 18L16 20L19 16M-26 19L-24 22M-21 19L-19 23',1.79,shadow)+
    l('M-13 9L-11 14L-7 11M2-9L4-6L7-10M6 16L5 22M24 1L24 5M-3 27L0 24',2.2,silver),x,y,s,a)
}
// A sleepy chick has almost no neck. Both flippers grow under the cheek patches.
function chick(x,y,s=1,tilt=-19){
  const flippers=p('M-27-26Q-47-23-56 0Q-65 28-50 20Q-39 11-32-2M29-24Q49-19 57-2Q67 23 52 16Q39 7 32-4',shadow,2.65,ink,.88)
  return g(foot(19,38,.96,9)+foot(-18,42,1.05,-7)+flippers+belly(0,-1,1.08)+face(-7,-44,.89,tilt),x,y,s)
}
function jar(x,y,s=1,a=0,guest=false){
  const d='M-15-31L15-31L16-20Q29-18 30-4L30 20Q30 32 19 32L-19 32Q-31 32-30 21L-30-7Q-29-17-16-20Z'
  return g(p(d,'#d9f6f7',2.55)+p('M-26 4Q-17-6 0 4Q16 12 26 2L26 24Q26 29 18 28L-17 28Q-26 29-26 21Z',sea,0)+
    ripple(-2,14,.74)+(guest?crab(0,10,.89,-6):shell(1,13,.74,-8))+
    p('M-14-31L-17-42L16-42L14-30Z',wood,2.15)+l('M-9-38L-7-37M4-36L7-38',1.54,brown)+
    p('M-18-31L18-31L18-25L-18-25Z',cloud,1.9)+
    l('M-25-3L-25 9M-24 14L-24 17M21-11L23-7',2.8,cloud)+dot(10,-13,2,cloud)+dot(15,-8,1.8,cloud),x,y,s,a)
}
function bottled(){
  return foot(40,138,.92,-9)+foot(77,138,.95,5)+wing(25,98,.94,12)+belly(61,103,.97)+face(56,59,.91,-13,'oh',true,2)+
    jar(113,103,1.07,6,true)+wing(78,105,.95,34)+
    l('M119 43L123 32M128 49L139 42M133 52L146 51',2.7)+
    glint(139,25,.62)+bubble(12,125,3.5)
}
function ahoy(){
  return chick(79,97,1.02)+heart(131,38,.91,13)+glint(24,28,.84,-9)
}
function listen(){
  return foot(57,143,.72)+foot(92,141,.71)+belly(75,112,.82)+face(66,78,1.14,11,'plain',false,1)+wing(48,118,.95,-49)+shell(123,86,1.48,19)+
    wing(110,112,.99,32)+l('M129 40L132 29M139 46L149 39',2.35)+
    g(p('M-3 1L-3-13L10-15L10-9L0-8L0 6C-1 13-16 12-11 5Q-8 1-3 1Z',mint,2),24,28,.92,-15)
}
function coast(){
  const wake=p('M15 115Q16 107 37 101Q92 94 141 108Q161 119 117 129C90 133 12 136 15 115Z',sea,0)
  return wake+ripple(90,124,1.3)+ripple(31,135,.71)+
    foot(28,75,.85,-31)+foot(31,97,.86,-14)+
    g(p('M-39 4Q-42-8-36-10Q-36-27 10-25Q47-20 38 7C36 31-35 29-39 4Z',down,2.7,ink,.97)+
      l('M-19-15L-23-12L-19-8M-6-13L-9-10L-5-7',1.93,shadow),65,93,1,8)+
    face(106,81,.9,13,'plain',false,2)+wing(58,106,1.1,74)+cap(69,42,.83,-22)+
    l('M10 55L36 58M19 46L43 51',2.4,blue)+bubble(131,36,5)+bubble(143,49,3.6)
}

function tears(){
  const stream=g(p('M-3-16Q-12-12-7-2Q-5 8-10 12Q-2 20 4 14Q10 11 5 0Q4-13-3-16Z',sea,1.45,blue)+l('M-4 1L-4 7',2,cloud))
  return face(78,76,1.24,2,'sad',false)+g(stream,53,106,1.1,11)+g(stream,103,107,1.1,-11)+
    ripple(76,128,1.77)+ripple(58,139,.67)+cap(53,32,.84,-17)+
    bubble(12,101,3.4)+bubble(135,124,3.3)+l('M122 31L128 22M132 40L143 34',2.14)
}
function hug(){
  return foot(56,138,1.13,-14)+foot(100,139,1.11,7)+belly(79,98,1.10)+face(82,57,.92,8,'sleep',false)+
    heart(78,104,2.63,-8)+wing(52,105,1.01,-52)+wing(107,106,1.06,54)+
    heart(27,30,.96,-22)+heart(137,50,.67,19)+glint(20,76,.77)
}
function fish(x,y,s=1,a=0){
  return g(p('M-12-3Q3-19 19 0Q7 16-12 4Q-16 9-22 10L-20 0L-21-9Z',mint,2.2)+
    l('M5-7Q-1 0 5 7M-8-3L-8 2M-3-4L-3 0',1.6,blue)+dot(11,-2,2)+dot(10,3,1.65,pink),x,y,s,a)
}
function sushi(){
  const roll=g(p('M-28 10C-29-8-7-13 8-10Q28-6 28 11Q17 23-24 18Z',cloud,2.4)+
    p('M-31 1C-33-15-6-23 15-17Q34-12 33 3Q10-6-12 4Q-22 10-31 1Z','#ff8560',2.5)+
    l('M-18-12L-23 3M-9-16L-15 1M14-13L18-4M23-10L28-1',2,peach)+
    p('M-3-18L8-18L9 19L-4 19Z','#485449',1.8),76,111,1.19,-3)
  return p('M32 118Q35 77 77 80Q123 78 125 119Z',down)+face(78,65,.98,-9,'joy',true)+
    o(81,125,66,16,mint,2.1,ink,1)+o(80,123,55,11,cloud,1.6)+roll+
    wing(37,106,.92,-27)+wing(119,104,.98,30)+glint(20,60)+glint(135,48,.76,13)
}
function melon(){
  const slice=p('M22 90Q76 102 135 88C123 162 34 164 22 90Z',kelp,2.45)+
    p('M27 92Q73 104 130 91Q83 180 27 92Z','#ff716f',2,cloud)+
    l('M52 106L53 109M67 115L67 118M80 107L80 110M93 115L92 118M106 105L105 108',2.24)
  return belly(81,100,1.1)+face(80,60,1.04,1,'oh',false)+slice+wing(36,101,1.03,-24)+wing(122,101,1.03,21)+
    cap(115,36,.78,27)+l('M18 59L9 57M21 49L15 43',2.25)+dot(64,82,1.95,coral)+dot(58,79,1.3,coral)
}
function ring(x,y,s=1,a=0){
  return g(o(0,0,39,18,cloud,2.9,ink,.9)+
    p('M-33-10L-18-17L-9-2L-17 2Z M16-17L30-11L19 0L10-1Z M-31 11L-17 17L-14 4L-22 1Z M15 16L29 11L22 1L13 5Z',coral,0)+
    o(0,-2,24,8,sea,2.2),x,y,s,a)
}
function swim(){
  return o(76,121,66,14,'#a1e3eb',0,ink,1)+ripple(39,137,.9)+ripple(121,132,.74)+ring(77,107,1.46,4)+
    belly(77,88,.77)+face(79,65,.92,8,'plain',false)+wing(37,99,.98,-68)+wing(115,107,.98,64)+
    fish(30,35,.70,-30)+bubble(130,68,5.8)+bubble(138,49,3.8)+dot(121,35,2.4,blue)
}
function sign(){
  const woodTag=p('M20 85L134 79L138 127L22 134Z',wood,2.63)+
    p('M26 89L129 84L133 122L28 129Z',cloud,1.7,brown)+
    g(l('M-22 4Q-26 13-33 9Q-38 4-31-7Q-26-13-20-7Q-18-2-22 4M-10-10L-15 9M-11-9L0-8Q7 1-12 1M20-9L11-10L6 9L17 10M9 0L17 0M24 10L28-10L35 11L40-9',3,blue),75,106,.99,-4)
  return p('M24 105Q30 73 76 73Q131 70 132 99Z',down,2.43)+face(79,56,.86,-4,'joy',true)+woodTag+wing(25,102,.93,-13)+wing(130,97,.9,8)+
    glint(22,48,.9,-11)+crab(118,137,.78,3)
}
function close(){
  const back=p('M40 75Q22 99 31 117Q26 130 45 135Q48 141 64 137Q95 144 107 131Q117 124 114 117Q117 88 95 76Z',down,2.65,ink,.98)+l('M50 102L52 106L55 102M50 123L53 127L56 123M61 98L63 101L65 98',1.86,shadow)
  const tag=p('M71 103L98 115L92 135L65 123Z',milk,1.9)+fish(82,119,.46,21)
  return foot(50,139,.9)+foot(90,139,.92)+back+wing(33,103,.87,10)+
    face(70,61,.94,0,'back',false)+tag+crab(125,119,.88,10)+
    l('M101 109L117 115M124 78L128 69M132 83L143 78',2.2)+cap(60,35,.84,-15)
}
const milk='#ffefca'
function sleep(){
  const cot=p('M11 112Q13 101 40 102Q135 94 148 111L144 132Q90 144 14 134Z',lilac,2.2)
  const back=p('M54 117C46 78 105 40 131 88Q142 114 129 121Q105 130 54 117Z',down,2.7,ink,1)+l('M102 85L106 88L109 84M116 93L118 97L121 92',1.93,shadow)
  return cot+foot(134,95,.91,-61)+back+face(56,87,.92,-12,'sleep',false)+wing(92,118,1.22,60)+star(30,126,.61,-8)+
    crab(102,52,.85,4)+g(p('M5-16C-14-14-17 13-1 15Q10 19 16 6C4 12-4-6 5-16Z',gold,2),31,32,.92,-20)+
    glint(58,25,.75)+l('M126 44L133 41L130 50L138 48M130 28L141 24L136 37L147 34',2.2)
}

function yacht(x,y,s=1,a=0){
  return g(p('M-20 7L22 7L14 15L-13 15Z',coral,1.9)+l('M-1 7L-1-24',2)+
    p('M-5-21L-5 3L-20 3Z',cloud,1.85)+p('M3-16L17 2L3 2Z',gold,1.85)+ripple(2,16,.93),x,y,s,a)
}
function pier(){
  const water=p('M6 95Q4 83 36 85C65 78 129 88 159 82Q229 79 302 84C353 79 366 96 348 109Q366 137 326 142Q218 160 70 149C11 146 0 137 14 118Z','#baecef',0)+
    ripple(35,104,.85)+ripple(329,124,.74)+ripple(237,144,1.05)+ripple(75,142,.79)
  const plank=p('M55 104L302 105L321 132Q241 140 42 133Z','#f5c798',2.55)+
    l('M48 120L310 121M110 123L108 134M202 106L202 117M259 123L267 134M109 127L136 128',1.72,brown)
  const pole=h=>p('M-6 2L-6-'+h+'L7-'+h+'L6 2Q0 7-6 2Z',wood,2.25)+o(0,-h,6.5,3,milk,1.7)+
    l('M-7-10L7-9M-7-15L7-14',3.2,cloud)+l('M-2-21L-2-'+(h-9),1.56,brown)
  const poles=g(pole(107),66,126)+g(pole(109),293,128)
  const bunting=l('M66 24Q186 56 294 22',2.25)+
    [[83,29,coral],[108,34,cloud],[133,37,gold],[219,36,sea],[243,33,pink],[269,28,mint]].map(([x,y,c],i)=>
      g(p('M-9-1L9 0L0 16Z',c,1.8),x,y,1,14-i*6)).join('')
  const shop=g(p('M-38-13L35-13L34 15L-36 15Z','#ffedd0',2.15)+l('M-30-8L-29 11M26-8L26 12',1.65,brown)+
    fish(0,0,.77),246,108,1,2)+crab(247,73,1.18,-2)+shell(270,123,.7,-8)
  const penguin=chick(175,91,.87,-20)
  return water+o(325,61,20,20,'#ffcd84',0,ink,.83)+
    l('M302 68L335 68M321 76L349 76',2.85,cloud)+yacht(32,73,.95,-7)+
    l('M18 32Q25 29 29 36Q30 29 39 29M314 31Q319 30 325 36Q330 29 337 31',2.18,navy)+
    plank+poles+bunting+shop+penguin+jar(109,92,.95,-4)+star(83,123,.8,-6)+
    ring(292,108,.64,6)+glint(18,50,.69,5)+glint(225,58,.67)+bubble(336,99,6)+bubble(345,88,3.4)
}
const avatars=[['店长',face(0,1,.79,-17)],['副店长',crab(0,3,1.30,6)]]
function paper(){
  let body='<rect width="432" height="108" fill="#dcf5fc"/>'
  for(let i=0;i<11;i++)for(let j=0;j<7;j++)
    body+=g(l('M-18 0Q-12 6-6 0Q0 6 6 0Q12 6 18 0',1.6,j%2?'#b7e5f5':cloud),i*44+j%2*22,j*16,.82)
  return body
}
const parts={
  plate:p('M-72-15Q-15-18 67-15Q84-12 77 7Q72 18 46 16L-66 16Q-84 12-72-15Z',cloud,1.8,navy,.4)+
    g(avatars[0][1],-78,0,.69)+g(avatars[1][1],77,-1,.68)+bubble(-51,-10,3)+bubble(-47,-16,2)+star(50,10,.42,8),
  back:shell(0,0,.89,-8)+l('M5-7L-4 0L5 7',3.42),
  menu:g(p('M-18-10L18-10L17 16L-17 16Z',milk,2.1)+
    p('M-17-15L16-15L20-6Q18 1 12-3Q8 1 3-3Q-3 1-8-3Q-16 2-20-5Z',coral,1.95)+l('M-10-14L-12-6M2-14L3-6M10-14L12-6',2.9,cloud)+
    [-8,0,8].map(x=>dot(x,7,2.23)).join(''),0,0,.91,4),
  mic:g(p('M-9-10C-9-23 10-23 10-10L9-1Q9 14-9 1Z',sea,2.35)+l('M-14-2C-14 17 15 17 15-2M0 14L0 18M-8 19L8 19',2.7)+
    l('M-8-11L-3-11M-8-6L-3-6M4-11L9-11M4-6L9-6',1.8)+star(9,2,.50,9),0,0,.96,7),
  plus:g(o(0,0,17,17,cloud,2.35)+l('M-11-9L-9-11M10-11L12-9M11 10L9 12M-10 11L-12 9',5,coral)+
    o(0,0,11,11,'#ccf6fb',1.6)+l('M0-6L0 6M-6 0L6 0',2.73)),
  send:yacht(0,1,.88,-9),quote:star(0,0,.69,8),think:crab(-29,2,.87,-4)+bubble(1,7,3)+bubble(15,2,4.9)+bubble(34,-4,7.3),
  mark:fish(0,0,.69,-11),cornerA:shell(0,0,1.01,-15),cornerB:star(0,0,1.11,12),paper:paper()
}
const accents=[[33,6,bubble(0,0,4.8)],[300,9,bubble(0,0,3.7)],[344,12,yacht(0,0,.89,8)],
  [48,29,fish(0,0,.78,-17)],[70,26,bubble(0,0,3)],[79,24,bubble(0,0,5)],[24,42,glint(0,0,.61)],
  [252,39,glint(0,0,.67)],[329,46,shell(0,0,.95,-17)],[193,53,bubble(0,0,4.7)],
  [351,62,ripple(0,0,.69)],[204,64,heart(0,0,.51)],[65,75,star(0,0,.84,-12)],
  [138,81,bubble(0,0,3.4)],[336,92,jar(0,0,.53,13)],[300,97,bubble(0,0,4.7)]]
const style={ink:'#413336',field:'#5c7989',paper:'#f4fcff',tint:'#dff5fb',rule:'#9bcede',
  A:{label:'贝壳白',tip:'小水手帽',garnish:'粉贝壳',fill:'#fffdf6',path:'M0 1L7 1L4-5Q3-12 13-10Q26-13 28-7L26 0L36 1',inside:p('M7-2L26-4L26 0L7 2Z',blue,0)+dot(16,-6,1.64,gold)},
  B:{label:'海盐蓝',tip:'一朵浪花',garnish:'小海星',fill:'#c7ecf7',path:'M0 1C7 1 9-13 20-10Q15-3 21-4Q26-7 28-2L36 1',inside:l('M8 1Q12-2 15-6M21 0L24-1',2.2,cloud)}}
function seaBreeze(data,rate,random){
  let smooth=0,slow=0
  for(let i=0;i<data.length;i++){
    const t=i/rate, wave=.16+.73*Math.sin(t*2.08+.2)**2
    smooth+=.13*(2*random()-1-smooth)
    slow+=.013*(smooth-slow)
    data[i]=.45*(smooth-slow)*wave*Math.min(1,t*8,(3-t)*4)
  }
  for(const t of [1.03,1.23,2.18,2.37]){
    const f=880+random()*220
    for(let j=0;j<rate*.23;j++){
      const z=j/rate
      data[Math.floor(t*rate)+j]+=.24*Math.exp(-32*z)*(Math.sin(6.283*f*z)+.43*Math.sin(6.283*f*2.67*z))
    }
  }
}
export const theme={
  slug:'sea-breeze',title:'海风杂货铺',sceneName:'码头小店',story:'企鹅把海风装进玻璃瓶里。副店长坚持要亲自验货，敲了四下瓶壁才被发现。',
  stickers:[['开门啦',sign()],['一瓶海风',bottled()],['欢迎光临',ahoy()],['滑过来啦',coast()],['听到了',listen()],['抱紧紧',hug()],['涨潮了',tears()],['请你吃寿司',sushi()],['冰西瓜',melon()],['漂一会儿',swim()],['谁贴的价签',close()],['打烊啦',sleep()]],
  avatars,parts,style,scene:pier(),accents,lead:1,time:'今天 17:08',hint:'捎句话去海边…',soundName:'海浪敲瓶',seconds:3,sound:seaBreeze,
  lines:['今天的海风，给你留了一瓶。','可以先听一听吗？','怎么还有敲玻璃的声音？','糟糕。\n把副店长也装进去了！'],board:['给你留了一瓶海风。','谁在里面敲门呀？']
}
