import {cocoa as ink,group as g,shape as p,line as l,oval as o} from './crayon.mjs'

const white='#fffef5',fur='#fff8df',ear='#eca24f',toast='#f4bb76',pink='#ffa49a',red='#f56b53'
const peel='#ffda41',green='#8fc864',leaf='#429567',sky='#94d7ee',lilac='#b199dc',brown='#a56337'
const dot=(x,y,r,c=ink)=>o(x,y,r,r,c)
const shine=(x,y,s=1,a=0)=>g(p('M0-11Q2-3 8 0Q2 2 0 10Q-2 3-8 0Q-1-3 0-11Z',peel,1.9),x,y,s,a)
const love=(x,y,s=1,a=0)=>g(p('M0-6C7-17 20-5 0 9C-22-4-6-17 0-6Z',red,1.95)+l('M-6-4L-5-6',1.8,white),x,y,s,a)
const petal=(x,y,s=1,a=0)=>g(p('M-4-6C-5-15 6-15 6-6Q16-5 10 4C15 10 6 15 1 9Q-7 16-10 7C-17 3-13-7-4-6Z',white,2.1)+o(0,1,4.3,4.1,peel,1.6),x,y,s,a)
const mint=(x,y,s=1,a=0)=>g(p('M0 0Q-11 4-16-9Q-5-12 0 0Q-2-12 11-16Q16-4 0 0Z',green,1.8)+l('M-9-5L0 0L7-9',1.6,leaf),x,y,s,a)
const lemon=(x,y,s=1,a=0)=>g(p('M-14-3C-10-14 5-16 13-7Q22-6 17-1Q14 12 1 12Q-12 12-14 6Q-24 4-14-3Z',peel,2.1)+
  mint(-3,-10,.78,-17)+l('M-9-3Q-8-6-4-6',2.45,white)+dot(7,4,1.13,brown)+dot(11,1,.94,brown),x,y,s,a)
function slice(x,y,s=1,a=0){
  return g(o(0,0,16,16,peel,2,ink,1)+o(0,0,12.4,12.6,'#ffbf2f',2.2,white,1)+l('M-13 0L13 0M-9-9L9 9M-9 9L9-9M0-13L0 13',1.7,white),x,y,s,a)
}
function bee(x,y,s=1,a=0){
  return g(p('M-3-7C-16-24 2-29 4-12C10-25 23-14 9-5Z','#d4f4fc',1.85)+
    p('M12 6L20 2L12-2Z',ink,0)+o(0,0,15,12,peel,2.25,ink,.88)+
    l('M4-10Q12 0 5 10',4.3)+dot(-9,0,1.78)+dot(-2,-1,1.78)+o(-6,4,1.4,1.35,ink)+
    o(-12,4,2,1.7,pink)+l('M-12-8L-15-14M-6-11L-5-16',1.7)+dot(-15,-14,1.8)+dot(-5,-16,1.8),x,y,s,a)
}
function pup(x,y,s=1,a=0,mood='hello',lift=0){
  const left=lift===2?'M-22-15C-46-18-73-40-62-56Q-62-65-51-64C-37-75-16-48-16-32Z':lift? 'M-22-19C-37-25-43-49-34-68Q-30-76-24-71C-17-78-11-65-12-56Q-6-40-13-26Z':
    'M-19-26C-37-38-53-18-55 0C-62 10-55 16-52 16C-51 28-32 24-29 12Z'
  const right=lift===2?'M17-20C14-41 32-68 50-65Q62-67 63-55C73-41 45-14 25-16Z':
    'M21-25C37-35 54-17 55 2C63 16 56 19 51 18C48 26 36 23 32 15Z'
  const skull='M-36 0C-36-21-25-32-10-32Q-15-42-3-36Q2-44 6-33C29-33 36-14 37-1C46 8 42 21 33 27C19 36-16 36-30 29C-43 24-46 9-36 0Z'
  const spot=p('M-26 7C-31-8-14-16-6-5C2 6-11 17-21 14Q-25 13-26 7Z','#f9d49e',0)
  const cheeks=o(-25,16,7,4.9,pink,0,ink,.78)+o(25,15,7,5,pink,0,ink,.8)
  const eyes={
    happy:l('M-18 7Q-13 0-9 7M9 6Q13 0 18 6',2.55),
    sour:l('M-19 2L-10 6L-18 10M18 1L10 6L17 10',2.9),
    sad:l('M-20-1Q-14-1-11-5M11-5Q14-1 19-2',1.9)+o(-14,7,3.4,4,ink)+o(14,7,3.3,4,ink)+dot(-15,5,1.2,white)+dot(13,5,1.2,white),
    sleep:l('M-18 6Q-14 10-10 6M10 6Q14 10 18 6',2.75),
    blank:l('M-17 6L-11 6M11 6L17 6',2.55)
  }
  const nose=p('M-4 9C-5 5 5 5 4 9Q1 14-2 11Z',ink,0,ink,.1)
  const mouth=mood==='sad'?l('M-4 18Q0 13 4 17',2):mood==='sour'||mood==='oh'?o(0,16,2.5,2.9,ink):
    (mood==='hello'||mood==='happy'?p('M-3 16Q-3 26 3 22Q5 20 4 15Z',pink,1.55):'')+
    l('M0 11L0 14Q-3 18-6 15M0 14Q3 18 6 14',1.82)
  return g(p(left,ear,2.86)+p(right,toast,2.86)+p(skull,fur,3,ink,.54)+spot+cheeks+
    (eyes[mood]||o(-14,6,2.45,3.25,ink)+o(14,6,2.35,3.18,ink))+nose+mouth+
    petal(28,-22,.75,10),x,y,s,a)
}
const paw=(x,y,s=1,a=0)=>g(p('M-9 0C-11-12 7-13 9-3Q13 8 1 10Q-9 10-9 0Z',fur,2.55),x,y,s,a)
const pad=(x,y,s=1,a=0)=>g(paw(0,0,1.17)+o(0,3,4.5,3.7,pink,1.2,brown)+dot(-5,-3,1.6,brown)+dot(0,-5,1.7,brown)+dot(5,-3,1.53,brown),x,y,s,a)
const bib=(x,y,s=1,a=0)=>g(p('M-21-6Q0-2 20-7L21 3L0 16Q-3 17-21 2Z',leaf,2.2)+
    l('M-13 4L1 12L15 3',1.55,white)+dot(0,3,3.7,peel),x,y,s,a)
function drink(x,y,s=1,a=0){
  return g(p('M-21-20L-14 25Q-1 30 15 25L21-20Z','#edffff',2.4)+
    p('M-17-13Q0-10 18-14L12 22Q-2 26-12 22Z',peel,0)+
    p('M-13-7L-5-10L-3-3L-10 0Z M3-8L12-7L11 0L2-2Z',white,1.2,brown)+
    slice(3,11,.63,-9)+o(0,-19,21,4.7,milk,2,ink,1)+
    mint(-14,-18,.69,-11)+l('M-12 0L-10 9',2.6,white)+dot(-6,14,1.3,white),x,y,s,a)
}
const milk='#fff9cc'
function sour(){
  const torso=p('M70 96C46 104 40 130 68 138C96 145 124 136 111 107Z',fur)
  const straw=p('M42 103L48 94L81 90L81 94L51 99L48 105Z',white,1.75)+l('M49 100L46 99M55 94L55 98M64 93L65 97M74 92L74 95',2.45,red)
  return torso+bib(89,105,.89)+pup(83,78,.87,5,'sour',1)+drink(45,122,.82,-6)+straw+
    paw(30,120,.85)+p('M105 114Q92 133 68 128C53 126 59 110 70 112Q80 115 87 110',fur,2.4)+
    bee(130,28,.72,22)+l('M33 28L21 25M38 18L30 10M31 39L20 42',2.5)+shine(135,110,.91,11)+shine(125,128,.62)
}
function call(){
  return pup(79,82,1.11,-7,'hello')+lemon(72,38,.76,-9)+
    l('M19 46L12 37M26 37L23 26M142 104Q148 102 151 95',2.4)+love(131,42,.93,16)+bee(126,134,.74,20)
}
function hop(){
  const body=p('M64 69Q42 73 28 63C11 56 11 83 42 93Q48 94 53 93L55 100C32 107 49 130 62 119L72 113L93 112C104 132 120 115 109 103L103 97C123 100 147 71 134 66Q127 61 118 73L95 81Z',fur)
  return g(body+pad(24,72,.71,-28)+pad(131,74,.68,23)+bib(78,85,.96,4)+pup(77,62,.78,5,'happy'),0,11)+
    love(32,36,.92,-14)+love(110,29,.66,23)+l('M59 144L62 136M79 145L78 134M94 143L92 137',2.15)+shine(135,116,.8)
}
function wait(){
  return pup(76,82,.99,5,'blank')+p('M19 110Q44 105 63 110C74 106 116 109 141 110L137 126L19 126Z','#fbd99e',2.35)+
    paw(53,113)+paw(100,112)+bee(82,33,.85,12)+l('M108 30Q114 25 123 32M131 34L138 32',2,leaf)+
    dot(117,41,2.4)+dot(128,41,2.4)+dot(139,41,2.4)
}

function tart(x,y,s=1,a=0){
  return g(p('M-32 1L-26 16Q-4 24 25 16L32 0Z','#eab05d',2.1)+
    l('M-22 7L-20 14M-13 9L-11 17M0 10L1 18M11 9L11 16M23 6L21 14',1.6,brown)+
    o(0,0,32,10,peel,2.2,ink,1)+p('M-21 1Q-23-6-14-7C-17-17-5-13 0-25Q10-21 8-14Q17-15 16-8C33 0 12 7-1 6Q-17 5-21 1Z',white,1.85)+
    slice(9,-10,.65,14)+mint(-7,-9,.8),x,y,s,a)
}
function adore(){
  return p('M31 117Q31 86 72 87Q121 77 125 113Z',fur)+pup(75,62,.96,-8,'happy')+p('M22 122Q35 110 74 110Q127 107 137 121Q130 139 80 138Q34 139 22 122Z',sky,2)+
    tart(79,116,1.16)+paw(38,108)+paw(121,106)+
    shine(19,29,.82)+shine(140,64,.7,8)+love(118,24,1,16)
}
function sorry(){
  const tear=(x,y,a)=>g(p('M0-10C-2-5-10 0-6 7C-3 12 7 9 6 3Q5-5 0-10Z',sky,1.8)+dot(-2,5,1.8,white),x,y,1,a)
  return pup(81,77,1.16,1,'sad')+tear(58,101,25)+tear(106,102,-28)+
    paw(68,121,1.14,21)+paw(94,121,1.14,-14)+l('M40 32L34 25M47 28L43 20M124 29L130 22',2.3)+
    bee(29,129,.84,-16)
}
function fly(){
  const wheels=[40,121].map(x=>o(x,124,16,16,sky,2.65,ink,1)+o(x,124,9,9,white,1.65)+dot(x,124,3,brown)).join('')
  const deck=p('M19 109Q20 106 30 107L135 104Q145 107 139 115L26 119Q16 119 19 109Z',red,2.6)
  return wheels+deck+p('M47 102Q41 68 79 65Q113 67 110 101Z',fur)+
    p('M60 80Q26 68 13 86L33 85L27 92L60 86Z',leaf,2)+bib(80,83)+pup(79,57,.8,11,'hello')+
    paw(52,103,.95)+paw(99,102,.96)+lemon(124,98,.74,12)+
    l('M12 64L27 62M18 54L26 53M8 128L15 128M130 56L142 50M134 65L148 66',2.25)+bee(30,29,.65,-13)
}
function mail(){
  const card=p('M28 81L125 88L121 139L23 131Z','#c3e7e5',2.6)+p('M28 81L125 88L71 116Z','#e0f6ec',2.2)+
    l('M24 130L56 105M121 138L87 108',1.85)+love(72,113,1,5)+petal(110,124,.77)
  return p('M27 110Q31 73 70 74Q119 70 123 108Z',fur)+pup(82,55,.83,-7,'hello')+card+paw(27,104)+paw(122,110)+bee(139,75,.65,21)+
    love(24,51,.76,-15)+love(38,32,.5,10)
}
function leafNap(){
  const blanket=p('M19 119Q14 100 46 96Q92 90 127 97C144 96 154 104 147 128Q133 144 36 140Q16 138 19 119Z','#ffb6bc',2.5)
  const torso=p('M62 98C69 68 122 60 133 97Q142 116 120 124L61 125Z',fur)+
    p('M126 86C136 91 147 74 139 64C159 75 151 104 134 103Z',ear,2.5)+l('M129 108Q119 105 113 118',2.5)
  return blanket+torso+pup(59,91,.83,-11,'sleep')+paw(43,120,.86)+paw(88,117,.93)+
    bee(103,57,.82,4)+petal(128,128,.75)+petal(25,129,.51)+l('M16 52L25 49L20 60L30 57M30 34L43 29L36 45L49 41M62 23L74 19L66 32L80 30',2.38)
}
function bouquet(){
  const wrap=p('M47 106L82 84L113 114L85 146Q81 151 77 146Z','#f3c7e3',2.15)
  return p('M40 126Q29 83 70 76Q116 72 115 124Z',fur)+pup(70,56,.92,-10,'hello')+wrap+
    [ [51,106,1.06],[70,96,1.28],[88,111,1.3],[108,99,1.14],[121,116,.79] ].map(([x,y,k],i)=>g(
      p('M-4-7C-4-15 7-12 6-6Q15-6 10 3Q10 11 3 9Q-5 15-7 6Q-19 1-10-5Z',[red,'#ffc944','#fffaf1',lilac,pink][i],1.8)+dot(0,0,3.6,peel),x,y,k,i*13)).join('')+
    mint(46,98,1,-16)+mint(117,99,1,28)+paw(52,118)+paw(107,124)+love(133,42,.93,12)+shine(141,69,.65)
}
function sunny(){
  return pup(79,93,1.01,0,'sour',2)+
    lemon(80,127,1,-11)+paw(58,134)+paw(101,132)+
    l('M17 72L9 71M22 61L12 55M138 65L150 58M141 77L151 76',2.55)+shine(19,99,.85)+shine(135,112,.7)
}
function picnic(){
  return p('M22 116Q68 103 137 113L148 130Q76 146 12 131Z','#bfdc95',1.8,leaf)+
    p('M54 82C53 42 117 32 127 88Q133 92 125 114L58 115Z',fur)+
    pup(56,90,.78,-9,'oh')+paw(42,117,.85)+paw(78,118,.9)+paw(117,108,.9)+
    bee(88,40,.86,5)+lemon(130,117,.83,-15)+petal(23,132,.59)+
    l('M33 35C30 19 55 21 50 33Q46 37 44 43',2.7)+dot(44,51,1.9)+shine(133,39,.78,9)
}

function cart(){
  const lawn=o(179,138,170,17,'#d9ec99',0,ink,1)+
    l('M21 125L26 133L31 124M76 132L79 121M262 140L266 130M323 134L334 124',2.5,leaf)
  const posts=l('M94 34L93 116M255 31L255 117',8)+l('M94 34L93 116M255 31L255 117',4.5,toast)
  const canopy=p('M78 34L94 11Q170 7 253 11L271 34Z',white,2.15)+
    [0,2,4,6].map(i=>p('M'+(94+i*20)+' 12L'+(114+i*20)+' 11L'+(102+i*24)+' 34L'+(79+i*24)+' 34Z',peel,0)).join('')+
    Array.from({length:8},(_,i)=>g(p('M0 0L24 0Q27 17 12 17Q0 17 0 0Z',i%2?white:peel,1.75),78+i*24,33)).join('')
  const stand=p('M86 98L262 98L258 132Q174 138 91 133Z','#a9d981',2.6)+
    p('M79 95Q81 93 267 94Q272 96 269 104L80 105Z',toast,2.5)+
    [112,231].map(x=>o(x,133,17,17,brown,2.55,ink,1)+o(x,133,12,12,milk,2)+slice(x,133,.56,8)).join('')+
    p('M145 112L199 111Q206 119 198 128L145 129Q138 123 145 112Z',white,1.8)+lemon(172,121,.73,-7)+petal(146,119,.49)+petal(199,119,.49)
  const basket=p('M28 114L76 112L69 138Q48 142 32 137Z','#f4b374',2.15)+
    l('M35 129Q48 131 68 129M36 122L67 122M44 121L44 136M56 121L56 137',1.72,brown)+
    lemon(53,102,.86,-8)+lemon(39,114,.74,17)+lemon(64,113,.69,11)
  const sign=g(p('M-16-22L22-19L24 20L-20 22Z',toast,2.2)+p('M-12-17L17-15L19 15L-15 17Z','#fffbdf',1.6)+
    l('M-13 21L-15 27M16 20L20 25',3.4)+slice(2,-4,.58)+l('M-8 10L10 10',2,leaf),302,110,1,7)
  return lawn+posts+canopy+basket+sign+bee(55,64,1.03,-9)+
    l('M32 67Q26 69 18 63M15 56Q14 49 23 49',2,leaf)+
    pup(166,70,.74,-4,'hello')+stand+drink(224,79,.57,-6)+lemon(111,87,.65,6)+
    paw(145,96,.74)+paw(183,97,.74)+love(210,59,.57,13)+
    petal(272,136,.63,-14)+petal(81,140,.58)+petal(21,141,.49)+
    g(p('M-30 0L26 0Q27 8 18 9L-18 9Q-28 8-30 0Z','#ffae8c',2.1)+lemon(-1,1,.83),174,21)+
    shine(294,43,.74)+shine(324,67,.59,15)+petal(40,27,.62)
}
const avatars=[['柠檬小狗',pup(0,1,.626,-6)],['送蜜小蜂',bee(0,6,1.73,-9)]]
function paper(){
  let d='<rect width="432" height="108" fill="#fffae1"/>'
  for(let x=0;x<432;x+=20)d+='<path d="M'+x+' 0v108" stroke="#ffdf56" opacity=".26" stroke-width="10"/>'
  for(let y=0;y<108;y+=20)d+='<path d="M0 '+y+'h432" stroke="#ffcf43" opacity=".22" stroke-width="10"/>'
  return d
}
function jar(){
  return p('M-13-8Q-14-16 0-16Q14-16 13-8L16 12Q17 17 0 17Q-16 17-15 10Z','#ffca43',2)+
    p('M-14-15L14-15L13-9L-14-9Z',red,1.85)+o(0,4,12.9,8.6,white,1.4)+[-6.4,0,6.4].map(x=>dot(x,4,1.68)).join('')
}
const parts={
  paper:paper(),back:slice(0,0,1.06)+l('M4-7L-5 0L4 8',3.45),
  menu:jar(),mic:g(p('M-9-10C-10-23 10-24 10-10L9-1C10 12-10 12-9-1Z',peel,2.25)+
    l('M-15-2C-16 17 15 17 15-2M0 13L0 19M-8 19L8 19',2.9)+l('M-9-9L-4-9M4-9L9-9M-9-4L-4-4M3-4L8-4',1.8)+mint(3,-15,.53,22),0,1,.92,-9),
  plus:petal(0,0,1.47,5)+dot(0,1,9.9,peel)+l('M-6 1L6 1M0-5L0 7',2.8),
  send:g(p('M-19-12L19-12L19 13L-19 14Z',sky,2.1)+l('M-18 12L-5 0M17 13L6 0',1.45)+p('M-19-12L19-12L0 3Z','#e5f9ff',2)+love(1,2,.68),0,0,.86,-14),
  plate:p('M-76-13Q-70-19-52-16L66-16Q79-14 77 5Q73 17 58 16L-65 16Q-81 13-76-13Z',white,1.7,brown,.44)+
    g(avatars[0][1],-78,0,.67)+g(avatars[1][1],76,0,.62)+mint(-52,-9,.56,-16)+petal(51,9,.53),
  quote:lemon(0,1,.62,-9),think:pup(-29,4,.38,-11,'oh')+dot(1,5,2.6)+dot(13,1,3.1)+bee(36,0,.69,12),
  mark:drink(0,1,.52,8),cornerA:lemon(0,1,.98,-12),cornerB:petal(0,0,1.31,11)
}
const accents=[[34,5,shine(0,0,.48)],[282,7,dot(0,0,2.4,red)],[345,12,bee(0,0,1,14)],[279,18,shine(0,0,.6)],
  [54,27,petal(0,0,.83)],[76,30,petal(0,0,.47,14)],[16,39,heartMark()],[218,42,petal(0,0,.56)],
  [330,41,lemon(0,0,.95,13)],[265,55,shine(0,0,.6)],[167,63,heartMark()],[363,64,mint(0,0,.72,6)],
  [64,75,slice(0,0,.82,-13)],[121,78,shine(0,0,.5)],[282,89,petal(0,0,.69)],[353,94,drink(0,0,.52,14)]]
function heartMark(){return love(0,0,.48,12)}
const style={ink:'#573724',field:'#947038',paper:'#fffef1',tint:'#fff6cd',rule:'#dac370',
  A:{label:'鲜奶嫩叶',tip:'双叶',garnish:'小柠檬',fill:'#fffefa',path:'M0 1Q9 1 11 0Q7-3 8-8Q16-9 19-2Q19-9 29-10Q29-2 24 0L36 1',inside:p('M13-1L9-7Q15-7 18 0Q22-7 27-8Q27 0 20 1Z',green,0)},
  B:{label:'柠檬蜂蜜',tip:'垂耳朵',garnish:'柠檬花',fill:'#fff2a1',path:'M0 1C-4-8 6-11 12-1Q17-6 23-2Q31-10 36-4Q38-1 36 1',inside:p('M2 0Q0-6 6-5L10-1L6 3Q3 5 2 0Z M26-1Q34-7 35-1Q32 6 26-1Z',toast,0)+dot(17,0,1.3,white)}}
function fizz(data,rate,rand){
  for(let i=0;i<data.length;i++){
    const t=i/rate
    data[i]=.105*(2*rand()-1)*Math.min(1,t*35)*Math.exp(-t*2)
  }
  for(let i=0;i<154;i++){
    const at=Math.floor(rand()**1.75*rate*1.8),f=490+rand()*2900
    for(let j=0;j<rate*.053;j++){
      const t=j/rate
      data[at+j]+=.069*Math.exp(-105*t)*Math.sin(6.283*f*t*(1+t*5))
    }
  }
}
export const theme={
  slug:'lemon-town',title:'柠檬镇',story:'柠檬镇的小狗有一双会尝味道的耳朵。小蜜蜂负责送蜂蜜，也负责数耳朵。',sceneName:'柠檬汽水车',
  stickers:[['来啦',call()],['马上送到',fly()],['五分酸',sour()],['十分酸',sunny()],['给你留的',adore()],['掉金豆',sorry()],['等回音',wait()],['写给你',mail()],['好耶',hop()],['送你花',bouquet()],['谁在挠痒痒',picnic()],['收摊啦',leafNap()]],
  avatars,parts,style,scene:cart(),accents,lead:2,time:'今天 10:21',hint:'想喝点什么…',soundName:'汽水开瓶',seconds:2,sound:fizz,
  lines:['今天的柠檬汽水要几分酸？','五分吧，想留一点甜。','怎么只竖起了一只耳朵呀？','五分酸嘛。\n十分酸，两只都竖起来！'],board:['柠檬汽水，几分酸？','五分就好。']
}
