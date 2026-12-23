// 《棉花夜》原画参照。node references/friends.mjs > friends.svg
import {createCotton, path, place, eyesFor, paw, hug} from '../assets/cotton.mjs'
const c=createCotton()
const bearD='M-33-6C-43-12-43-20-35-26Q-24-34-17-23C-8-26 6-27 16-23 22-32 31-31 38-24 46-16 39-9 33-5 36 16 21 23 0 23-23 23-36 13-33-6Z'
const catD='M-30-8-28-31Q-27-34-23-31L-12-20Q-.2-24 12-20L26-32Q29-33 30-28L31-8C40 10 24 24 0 23-22 24-40 13-30-8'
const trims=`<defs><g id="coffeeYarn">
    <path stroke="#4a392f" stroke-width="9" opacity=".72" d="M7 0V28M24 0V28"/>
    <path stroke="#372920" opacity=".84" stroke-width=".76" d="M1 0V28M5 0V28M11 0V28M14 0V28M18 0V28M22 0V28"/>
    <path stroke="#fffcf9" stroke-width="1.5" d="M4 0V28M10 0V28M16 0V28M25 0V28"/>
    <path stroke="#fff" opacity=".9" stroke-width=".6" d="M7 0V28M12 0V28M20 0V28M22 0V28"/>
  </g>
<pattern id="tartan" width="28" height="28" patternTransform="scale(.58)" patternUnits="userSpaceOnUse">
    <rect width="28" height="28" fill="#f9f6ef"/>
    <use href="#coffeeYarn"/><use href="#coffeeYarn" transform="rotate(90 14 14)"/>
  </pattern>
<path id="star" d="M1-10 3.4-3 10-1.9 4.5 2.4 5 9.4-.5 5.4-7 8.1-5 1.4-10-3.8-3-4Z"/></defs>`
const cap=`<g>
    <path d="M-34-36Q-6-52 20-24L-22-10-23-26Z" fill="#a5b1d2"/>
    <path d="M-34-36Q-6-52 20-24L-22-10-23-26Z" fill="${c.ref('gauze')}"/>
    <path d="M-26-15Q-1-29 21-27L24-21Q2-21-24-8Z" fill="#e3e4ee"/>
    <path d="M-26-15Q-1-29 21-27L24-21Q2-21-24-8Z" fill="url(#tartan)" opacity=".34"/>
    <use href="#star" transform="translate(-34 -36) rotate(-12) scale(.75)" fill="#47372f"/>
    <use href="#star" transform="translate(-16 -31) rotate(24) scale(.42)" fill="#fff"/>
    <use href="#star" transform="translate(0 -33) rotate(-16) scale(.28)" fill="#524845"/>
    <use href="#star" transform="translate(-9 -26) rotate(2) scale(.2)" fill="#3a3331"/>
  </g>`
const catDetails=`<path d="M-21 6-38 4M-22 10-36 12M21 6 38 4M22 10 37 12" fill="none" stroke="#513e35" stroke-width="1.45"/>
    <path d="M-2.6 8H2.6L.4 11Z" fill="#211b19"/>
    <g transform="translate(19 -16) rotate(19)">
      <path d="M-15-8Q-7-7 0-2L14-8 15 7 1 3-14 9Z" fill="#473429"/>
      <path d="M-15-8Q-7-7 0-2L14-8 15 7 1 3-14 9Z" fill="url(#tartan)" opacity=".65"/>
      <path d="M-4-4H4V4H-4Z" fill="#514034"/>
    </g>`
const bearInlay=`<path d="M-32-13Q-37-20-29-22L-25-20ZM24-20Q31-26 34-18L31-12Z" fill="#4d382b"/>
    <path d="M-32-8Q-25-21-16-22Q-7-25 10-24Q23-23 31-7L33 2Q31 15 18 19Q2 24-14 20Q-32 14-32-8" fill="#786154"/>`
const snout=`<path d="M-3 8Q-.2 6.7 3 8L1 11 3 13 2 13.8 0 12-2 14-3 13-1 11Z" fill="#181415"/>`
const catEars=path('M-25-13-24-24-18-17M18-17 26-25 26-13','#836b58')
const bearCloth=c.cloth(bearD,'#715a4b',{weave:'fleck',detail:bearInlay})
const catCloth=c.cloth(catD,'#b5a091',{detail:catEars})
const bear=(m='open')=>bearCloth+snout+eyesFor(m,'#171314')+cap
const cat=(m='open')=>catCloth+catDetails+eyesFor(m,'#171314')
const quilt=path('M-59 16Q-35 2 1 16Q20 3 56 14L59 42Q0 63-58 43Z',c.ref('check'))
const nap=place(-23,-8,bear('sleep'),.87,-13)+place(26,-7,cat('sleep'),.9,11)+quilt+
  paw(-36,14,'#5a4134',.94,10)+paw(-9,15,'#5a4134',.95,-10)+
  paw(16,14,'#977967',.99)+paw(45,12,'#977967',1.03)
const mail=hug({
  head:place(0,-13,cat('smile'),1,-8),
  prop:place(0,26,path('M-43-20H43V26H-43Z','#b6cddd')+path('M-43-20H43L0 8Z','#e1ecf2'),1,4),
  paws:'#977967'
})
const label=(x,y,txt,style='font:13px PingFang SC,sans-serif')=>
  `<text x="${x}" y="${y}" fill="#624f43" text-anchor="middle" style="${style}">${txt}</text>`
const board=trims+'<rect width="450" height="433" fill="#faf8f4"/>'+
  label(225,39,'Cotton Prints','font:italic bold 26px Georgia,serif')+
  [path(bearD,'#715a4b'),bearCloth,bear()].map((a,i)=>place(85+140*i,111,a,1.33)).join('')+
  [path(catD,'#b5a091'),catCloth,cat()].map((a,i)=>place(85+140*i,196,a,1.33)).join('')+
  ['裁形','织纹与绒毛','表情和配件'].map((s,i)=>label(85+140*i,251,s)).join('')+
  place(95,326,mail,1.04)+place(231,325,nap,1.12)+
  place(333,286,c.key()+place(19,20,bear(),.34,-9))+
  place(375,286,c.key(37.6,35.8,c.ref('mist'))+place(19,20,cat(),.37,6))+
  place(329,336,c.bubble(89,36)+label(44,23,'睡着啦'))+
  ['抱住道具','头靠着头','奶霜底'].map((s,i)=>label([95,231,373][i],408,s)).join('')
process.stdout.write(c.svg(450,433,board,3))
