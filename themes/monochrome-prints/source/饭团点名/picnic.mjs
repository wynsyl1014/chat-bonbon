import {place,path,K,W,box,heart,blossom,disc,head,mitt,flash,rice,leaf,check,seeds,mail,stickers} from './pandas.mjs'
export const words=(x,y,t,size=14,f=K,align='start',weight=400)=>`<text x="${x}" y="${y}" text-anchor="${align}" font-family="-apple-system, PingFang SC, sans-serif" font-size="${size}" font-weight="${weight}" fill="${f}">${t}</text>`
export const fancy=(x,y,t,s,f=K,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" style="font:italic bold ${s}px Georgia,serif" fill="${f}">${t}</text>`
export const titles=['返回','管理','语音','表情','更多','确认','发送','照片','文件','通话','重试','接口','停止']
// 白馒头边下厚上薄，压一层黑底。气泡和键面保留完整的纯色。
function bun(w,h,r=15,black=false){
  return box(0,0,w,h,r)+
    (black?'':box(2,1.9,w-4,h-5,r-2,W))
}
const lid=path('M0 0H402V102Q364 117 322 103T209 104Q119 124 62 103Q36 95 0 110Z',K)
const base=path('M0 776Q44 761 103 781Q162 799 237 776Q310 750 402 780V874H0Z',K)
const tape=place(42,860,check('M-66-11H64V12H-66Z'),1,-9)+place(374,862,check('M-59-11H44V11H-59Z'),1,11)
export const chopsticks=place(319,64,
  path('M-12-21Q-10-23-8-21L-1 19H-3ZM-3-22Q0-24 1-22V18H-1Z',W)+
  place(-4,4,check('M-9-6H8L11 19H-5Z'))+heart(-4,6,.51,0),1,26)
const edge=leaf(8,374,1.26,30)+leaf(23,361,.85,38)+seeds(44,343,.77,9)+
  place(399,658,leaf(0,0,1.17,-33)+leaf(6,13,.88,-93),1,168)
export function paper(){
  return box(0,0,402,874,0,W)+lid+base+tape+
    leaf(73,47,.8,-19,W)+rice(83,61,.67,-16)+chopsticks+flash(277,28,.48,W)+
    seeds(124,30,.58,26,W)+heart(129,94,.42,-18,W)+flash(346,90,.55,W)+
    edge+blossom(53,173,.56,19,K,W)+flash(24,318,.47)+flash(318,257,.61)+
    heart(357,190,.47,14)+seeds(362,336,.46,-9)+
    flash(66,456,.45)+seeds(36,522,.52,21)+
    blossom(77,603,.44,0,K,W)+seeds(366,726,.62,20)+heart(319,750,.64,-18)+
    flash(50,757,.6)+blossom(267,853,.62,20,W,K)+seeds(145,854,.6,-4,W)
}
export function wallpaper(){
  return paper()+fancy(201,165,'Panda Bento',30)+
    words(201,194,'糯  米   ♥   芝  麻',12,K,'middle',500)+
    place(201,628,stickers[0][2],1.62,-4)+heart(99,534,.84,-13)+heart(119,521,.5,16)+
    fancy(203,748,'One for you, one for me.',16)
}
// 每一张贴纸都接在同一声点名后面。
const replies={
  here:['中间那颗举手了！','两颗给你吃，举手的归我抱。'],
  hi:['它还会跟我打招呼！','你也挥挥手，不然它放不下。'],
  eat:['怎么只剩一个饭团了？','另一颗在芝麻嘴里。'],
  wait:['它坐得好乖呀。','等你夸它呢，快一点。'],
  bamboo:['这颗饭团还自带筷子？','仔细看，它把筷子吃了。'],
  tumble:['哎呀，滚下去了！','接住啦。软乎乎的。'],
  two:['咦，怎么又多了一只？','糯米说它也要抱。'],
  tear:['我说要吃饭团，它哭了。','快说是那两颗没长耳朵的。'],
  mail:['它给我塞了封信！','打开看看，有两个黑爪印。'],
  tea:['怎么跑到我杯子里去了？','它说盒饭得配汤。'],
  gift:['谁给它打的蝴蝶结呀？','它自己。说要送给你。'],
  nap:['喊了三遍都没醒。','嘘，让这颗再睡五分钟。']
}

export function createPicnic({head,mitt,rice,mail,stickers}){
  const mini=(i,x,y,s=.3,r=0,eyes='open')=>head(i,eyes,x,y,s,r,true)
  const feet=(x,y)=>mitt(x-6,y,.37)+mitt(x+6,y,.37)
  const plus=(f=K)=>box(-2.7,-10,5.4,20,2.4,f)+box(-10,-2.7,20,5.4,2.4,f)
  const arrow=path('M-14 0L-3-10Q-1-12 0-9V-5Q13-5 14 7Q8 1 0 2V8Q-1 12-4 9Z',K)
  const tick=(x,y,s,f)=>place(x,y,path('M-12-1Q-12-4-8-4L-4 0 6-10Q10-14 13-10Q14-8 11-5L-3 9Q-5 11-7 8Z',f),s)
  const icons={
    back:arrow+seeds(9,-7,.58,-11),
    menu:mini(1,-1,-4,.309,8)+box(-9,2,20,11,5)+disc(-4,7,1.2,W)+disc(1,7,1.2,W)+disc(6,7,1.2,W),
    sound:path('M-13 3C-19-20 19-20 13 3H10C15-15-15-15-10 3Z',K)+mini(0,0,1,.3,-4,'smile')+
      box(-15,-3,5,11,2.5)+box(10,-3,5,11,2.5)+box(-2,9,4,5,1.6)+box(-8,7,3,5,1.5)+box(5,7,3,5,1.5),
    emote:place(0,-1,path('M-14-10Q-14-14-10-14H10Q14-14 14-10V6L6 14H-10Q-14 14-14 10Z',K)+
      mini(1,0,-1,.25,0,'smile')+path('M14 6Q6 6 6 14Z',W),1,10),
    more:place(0,5,plus(),.9)+mini(0,0,-6,.26,-9)+feet(0,2),
    confirm:heart(0,1,1.29,0)+tick(1,0,.74,W),
    send:mini(1,0,-6,.27,0,'smile')+place(1,6,mail,.34,-6)+feet(0,2),
    photo:box(-15,-8,30,20,5)+box(-7,-12,13,7,3)+disc(0,2,8,W)+heart(0,2,.51,1)+disc(10,-4,1.4,W),
    files:mini(0,-2,-6,.27,6)+path('M-15-3H-4L0 0H15L13 13H-13Z',K)+leaf(0,7,.31,15,W),
    phone:mini(1,2,-5,.28,15)+path('M-9-9Q-19-7-12 3Q-5 16 8 14Q13 13 13 7L6 4L2 7Q-3 5-6 0L-4-3Z',K),
    retry:place(-1,1,mail,.37,-7)+disc(8,6,7,W)+box(7,1,2.5,6,1)+disc(8.3,9.2,1.25),
    api:mini(1,0,-6,.28)+box(-12,-1,24,13,1.8)+path('M-8 2L-3 5-8 9-9 7-6 5-9 4ZM0 8H6V10H0Z',W)+box(-15,11,30,3,1),
    stop:disc(0,0,13)+box(-5,-5,10,10,1.7,W)+blossom(9,-9,.59,4)
  }
  const controls=Object.keys(icons)
  function button(id){
    return (id==='emote'?'':place(2,2,bun(40,39,16)))+place(22,21,icons[id])
  }
  const caption=(name='')=>place(2,2,bun(180,40,18))+
    mini(1,26,20,.406,-8,'smile')+feet(26,31)+mini(0,158,20,.38,11)+rice(150,28,.38,-8)+mitt(158,30,.38)+
    heart(50,17,.37,14)+seeds(134,17,.42)+fancy(93,28,name,18)
  const input=(hint='')=>place(2,3,bun(229,40,18))+words(17,28,hint,14,K)+place(188,2,button('emote'),.89)
  const badge=i=>
    mini(i,22,20,.409,i?-6:7,i?'smile':'open')+
    mitt(15,34,.64,-7)+mitt(29,34,.64,7)
  function bubble(right,w,n=1){
    const h=(right?35:37)+23*(n-1)
    return bun(w,h,16.5,right)+(right?
      blossom(w-1,3,.72,24,K,W)+seeds(6,h-5,.45,12,W):
      leaf(2,3,.379,17)+heart(w-1,h-4,.55,9))
  }
  const top=place(13,43,button('back'))+place(109,43,caption('Sesame'))+place(345,43,button('menu'))
  const dock=hint=>place(10,0,button('sound'))+place(59,0,input(hint))+place(299,0,button('more'))+place(347,0,button('send'))


  // 文本与贴图共用发件人边距。
  const at=(x,y,right,msg,time,art)=>{
    const image=!!art
    const w=msg.length*14+26
    const stamp=image?y+142:y+55
    return place(right?344:14,y-6,badge(right?0:1))+
      (image?place(x-107,y+57,art,1.12):place(right?x-w:x,y,bubble(right,w)+words(13,right?22:23,msg,14,right?W:K)))+
      words(right?312:73,stamp,time,9,K,right?'end':'start')+
      (right?place(316,stamp-6,path('M0 3L1 2L4 5L9 0L10 1L4 7ZM5 4L6 3L8 5L13 0L14 1L8 7Z',K)):'')
  }
  const rollCall=at(330,129,true,'今天怎么有三个饭团？','12:05')+
    at(72,207,false,'我明明只捏了两个。','12:05')+
    at(72,279,false,'你喊一声「芝麻」试试。','12:06')+
    at(330,355,true,'芝麻！','12:06')

  function ending([id,,art]){
    const [a,b]=replies[id]
    return at(330,427,true,'','12:06',art)+at(330,606,true,a,'12:07')+at(72,689,false,b,'12:07')
  }
  const chat=body=>top+rollCall+body+place(0,795,dock('写给芝麻…'))
  const dialogue=chat(ending(stickers[0]))
  const scenes=()=>chat(stickers.map((item,i)=>
    `<g data-scene="${item[0]}" display="${i?'none':'inline'}">${ending(item)}</g>`
  ).join(''))
  return {controls,button,caption,input,badge,bubble,top,dock,dialogue,scenes}
}
const original=createPicnic({head,mitt,rice,mail,stickers})
export const {controls,button,caption,input,badge,bubble,top,dock,dialogue}=original
export const screen=paper()+dialogue
export const album=(background=paper())=>background+original.scenes()
