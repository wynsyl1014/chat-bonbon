import {path,place,paw,createCotton} from '../../../assets/cotton.mjs'
import {svg as print,bunnyFace,rabbit,box,dot,oval,heart,glint,bow,fruit,flower,rose,ink,milk} from '../../../references/five/friends.mjs'
export {path,place,paw,box,dot,oval,heart,glint,bow,fruit,flower,rose,milk}

export const whipped=(x,y,s=1,r=0)=>place(x,y,
  path('M-13 4Q-15 1-10-2Q-14-6-6-9Q3-11 0-15Q9-14 8-7Q14-6 11 0Q17 4 11 9Q7 12 2 9Q-2 13-7 9Q-14 11-13 4Z','#fbefd9')+
  path('M-10 1Q1 3 8-8Q5 4-10 1Z','#f3e5d4'),s,r)
const roseDust='#bf7983',cream='#fff6e6'
const berry={name:'奶油耳朵',english:'Berry Whisk',nick:'Berry',actor:'草莓兔',friend:'小莓果',
   accent:'#cc7589',pale:'#fbe3eb',paper:'#fae5e9',soft:'#efb5c2',deep:'#875159',mid:'#db8499',
   squares:rose,hand:'#edbeba',front:'#f5d3ce',hero:rabbit,mark:fruit,
   face:bunnyFace,tint:['#fffafa','#f7ebef','#eedbe3'],at:'15:26',
   lines:['蛋糕做好了吗？','做好啦，一口奶油都没偷吃。','那右耳朵上是什么？','……是奶油先动的手。','另一只耳朵呢？','那只留着给你亲。']}
// 柔雾粉只用于兔兔主题的右侧气泡。奶白气泡和按键沿用各自的受光。
function roseMist([light,mid,base]){
  return `<defs>
    <linearGradient id="roseMist" x2=".18" y2="1">
      <stop stop-color="${light}"/><stop offset=".45" stop-color="${mid}"/><stop offset="1" stop-color="${base}"/>
    </linearGradient>
    <filter id="roseLift" x="-25%" y="-40%" width="150%" height="200%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="3.8" result="soft"/>
      <feOffset in="soft" dx="-2.2" dy="-3.4"/>
      <feComposite in="SourceAlpha" operator="out" result="lower"/>
      <feFlood flood-color="#946b7e" flood-opacity=".10"/>
      <feComposite in2="lower" operator="in" result="shade"/>
      <feOffset in="soft" dx="1.5" dy="3.2"/>
      <feComposite in="SourceAlpha" operator="out" result="upper"/>
      <feFlood flood-color="#fff" flood-opacity=".52"/>
      <feComposite in2="upper" operator="in" result="light"/>
      <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge>
      <feDropShadow dx=".5" dy="1.35" stdDeviation="1.3" flood-color="#946b7e" flood-opacity=".15"/>
    </filter>
  </defs>`
}
function palette(d){
  const c=createCotton({prefix:'icing',vanilla:['#fffefd','#fffdfb','#f7f1ec'],shade:d.deep})
  const outgoing='<g filter="url(#roseLift)">'+box(0,0,100,37,16.5,'url(#roseMist)')+'</g>'
  const svg=(w,h,body,z=3)=>{
    const tint=body.includes('url(#roseMist)')?roseMist(d.tint):''
    return print(w,h,c.defs(body)+tint+body,z)
  }
  const face=(x,y,s=1,r=0,m='open')=>place(x,y,d.face(m),s,r)
  const palm=(x,y,s=1,r=0)=>paw(x,y,d.hand,s,r)
  const spark=(x,y,s=1)=>glint(x,y,s,d.mid)+glint(x+9*s,y-10*s,s*.56,'#e5b982')
  const little=(x,y,s=1,r=0)=>place(x,y,d.mark(0,0,1.47,0)+
    oval(-4,0,1.4,2.2,ink,-3)+oval(4,0,1.4,2.2,ink,2)+path('M-2 3Q0 5 2 3Q0 8-2 3Z',ink),s,r)
  const flourish=(x,y,s,r)=>bow(x,y,s,r,rose,roseDust)
  const torso=oval(0,24,28,26,d.front)+oval(0,31,16,17,'#f8e2c9')
  const feet=oval(-18,47,11,7,d.hand,8)+oval(19,47,11,7,d.hand,-11)
  return {...d,c,svg,outgoing,face,palm,spark,little,flourish,torso,feet}
}
export const edition=palette(berry)
const zzz=(x,y,s,f)=>place(x,y,path('M-7-8H7L-1 4H7V8H-8L0-4H-7Z M9-17H20L14-8H20V-5H8L14-14H9Z',f),s,10)
const mail=(color,mark)=>box(-38,-18,76,45,5,color)+
  path('M-37-14Q-39-19-32-19H32Q39-19 37-14L3 10Q0 12-4 10Z',milk)+mark
export function stickers(d){
  const {face,palm,spark,hand,little,flourish,torso,feet,squares,accent,soft,mid}=d
  const trio=(x,y)=>heart(x,y,.93,mid,12)+heart(x+12,y-14,.46,soft,-9)
  const hold=(prop,m,r=0,x=23,y=25)=> torso+feet+
    face(0,-11,.93,r,m)+prop+palm(-x,y,1.04,13)+palm(x,y,1.04,-15)
  const headWave=place(-8,1,torso+feet+
    path('M-17 9Q-31 11-32 26Q-33 39-19 36L-9 22ZM13 11Q34 5 40-13L52-11Q48 24 21 30Z',hand)+
    face(-1,-6,1,-9,'smile')+flourish(-3,25,.81,-7)+palm(46,-14,1.5,-18)+
    [0,1,2].map(n=>dot(41+5*n,-18+(n===1?-2:0),1.9,milk)).join('')+heart(46,-11,.54,milk,8))+
    spark(-62,-16,.68)+heart(55,-35,.7,mid,17)
  const cover=path('M-53 14Q-32 4-8 14Q13 23 52 11L56 43Q16 56-47 48Z',squares)
  const nap=place(-6,7,(oval(34,17,23,17,'#f1cdc8'))+
    face(-16,-8,.95,-17,'sleep')+cover+palm(-33,14,.89)+palm(-3,14,.93)+
    d.mark(19,31,.94,13))+zzz(33,-36,.77,accent)
  const post=hold(place(0,24,mail(soft,flourish(0,6,.67,4)),.99,-4),'smile',-9,31,21)+
    trio(45,-27)
  const littleFriend=hold(little(0,34,1.53,13),'open',8,22,28)+heart(-52,6,.84,mid)+spark(44,-38,.81)
  const hug=hold(heart(0,29,2.94,accent,5)+heart(0,28,1.82,cream,-6)+
    heart(0,28,1,mid,12),'sleep',-7,23,23)+trio(-51,-12)+heart(49,-24,.95,soft,12)
  const berry=hold(fruit(0,33,2.17,-15),'smile',10,21,26)+trio(52,-10)
  const roll=place(5,-2,
    path('M-44 22Q-31-1 22 7Q49 9 46 26Q41 49-19 47L-43 43Z','#e8b685')+
    face(1,-14,.86,-10,'sleep')+oval(-30,25,23,23,'#f6cd9e')+
    path('M-44 35C-55 14-29-2-17 15C-4 32-24 48-37 32C-44 24-32 15-26 20Q-22 24-26 28Q-34 21-32 29C-21 39-12 25-23 16Q-42 7-44 35Z',cream)+
    path('M-10 14Q11 11 46 15L44 22Q39 28 35 23Q29 33 21 26Q14 33 10 26Q0 29-10 22Z',cream)+
    palm(-13,8,1)+palm(16,7,1)+fruit(38,6,.86,9),1,7)+zzz(47,-40,.61,roseDust)
  const piping=place(-7,-1,torso+feet+face(-8,-6,.95,-13)+
    place(23,27,path('M-18-23Q-4-34 18-21L4 27H-3Z','#e7b0b5')+
      path('M-13-16Q3-8 16-16L5 22H-4Z',rose)+
      path('M-4 22H5L2 34H-2Z','#a59088')+bow(0,-22,1.1,0,rose,roseDust),.91,-46)+
    palm(7,23)+palm(34,16,.94)+whipped(46,48,1.02,-4)+whipped(66,51,.77,6))+
    spark(51,-17,.84)
  const whisk=place(0,0,face(-6,-10,.97,6,'smile')+
    place(31,4,path('M-8 13L-10 42H6L10 14Z',cream)+box(-4,-22,8,41,4,'#bb8063'),1,29)+
    path('M-45 16Q-44 54-10 54Q28 56 35 16Z',soft)+box(-48,12,86,9,4,roseDust)+
    whipped(-20,13,.82)+whipped(1,16,.65)+palm(-31,15)+palm(27,13,.97)+heart(-4,35,.91,milk)+
    dot(47,-20,5,'#f0d4bc')+dot(56,-27,2.9,'#f6e1d3')+heart(-53,2,.59,'#e69ca2'))
  const picnic=place(-5,-5,box(-52,7,98,49,9,soft)+box(-48,10,89,42,8,'#d98993')+
    fruit(-36,12,1.28,-24)+fruit(33,10,1.19,16)+face(-3,-6,.96,-4)+
    path('M-52 23Q-13 16 46 24V53Q-4 62-52 54Z',rose)+
    box(-20,30,34,22,7,milk)+fruit(-3,41,.67,8)+palm(-27,21)+palm(21,22)+
    little(48,-20,.78,7))+trio(-59,-12)
  const tea=place(-5,0,dot(35,28,20,mid)+dot(36,28,12,'#fff6ef')+face(-5,-10,.93,8,'smile')+
    path('M-43 11H35Q35 54-5 54T-43 11Z',soft)+box(-44,9,80,7,3.5,mid)+
    fruit(-3,33,1.12,-17)+palm(-25,11)+palm(14,12))+spark(49,-20,.9)
  return [['奶油耳朵',d.hero],['来啦',headWave],['一大颗',berry],['多挤一点',piping],
    ['奶油飞了',whisk],['小莓果',littleFriend],['夹心抱抱',hug],['甜甜来信',post],
    ['卷着睡',roll],['莓果篮子',picnic],['下午茶',tea],['明天见',nap]]
}
