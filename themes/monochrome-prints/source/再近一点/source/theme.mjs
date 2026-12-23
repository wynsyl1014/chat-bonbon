import {c,place,path,text,paw,dot,cord,box,spark,heart,flower,knot,ink,white,D,W,head,ball,pair} from './sheep.mjs'
const key=(w=37.6,h=35.8,fill=c.ref('vanilla'),r=15.5)=>c.key(w,h,fill,r)
const little=(t,x,y,s,m='open',a=0)=>place(x,y,head(t,m,true),s,a)
const hand=(t,x,y,s=.27,a=0)=>paw(x,y,t.foot,s,a)
export function label(x,y,msg,size=14,color=ink,alignment='start',weight=400,style=''){
  return `<text x="${x}" y="${y}" font-size="${size}" font-family="PingFang SC, Hiragino Sans GB, Noto Sans CJK SC, Microsoft YaHei, sans-serif" fill="${color}" text-anchor="${alignment}" font-weight="${weight}" style="${style}">${text(msg)}</text>`
}
export const serif=(x,y,msg,size,anchor='start',color=ink)=>label(x,y,msg,size,color,anchor,700,"font-family:Georgia,serif;font-style:italic")
const disc=(x,y,s=1,a=0,f=ink,holes=white)=>place(x,y,dot(0,0,5.4,f)+dot(-1.66,0,.91,holes)+dot(1.66,0,.91,holes),s,a)
const mitten=(x,y,s=1,a=-23)=>place(x,y,
  c.cloth('M-8-7Q-9-16 0-16C8-16 9-11 9-5L9 3Q14-1 15 3Q16 8 7 12H-7Z','#111111',{weave:'fleck',amount:.46})+
  heart(1,-3,.54,white,4)+box(-9,9,18,7,1.4,c.ref('check')),s,a)
const roll=(x,y,s=1,a=0)=>place(x,y,box(-9,-12,18,24,4,'#9e9e9e')+box(-11,-10,22,20,2,c.ref('check'))+
  box(-12,-15,24,5,2,ink)+box(-12,10,24,5,2,ink),s,a)
const back=path('M4 17L14 9Q16 7 16 11V14Q27 14 32 26Q23 21 16 21V25Q16 28 14 26L4 19Q3 18 4 17',ink)+
  flower(28,12,.54,'#797979',white,15)
const menu=little(D,18,13,.258,'open',-7)+box(9,20,20,10,5,'#5d5d5d')+
  [14,19,24].map(x=>dot(x,25,1.29,white)).join('')+hand(D,10,20)+hand(D,27,19)
const audio=little(W,18,19,.253,'sleep',-3)+cord('M7 20Q6 6 18 6Q31 6 30 20',ink,2.2)+
  box(4,15,6,11,3,ink)+box(27,15,6,11,3,ink)+[13,16,19,22,25].map((x,i)=>box(x-1,28-[3,6,8,5,3][i]/2,1.8,[3,6,8,5,3][i],.9,'#777777')).join('')
const emote=little(D,18.6,17.5,.285,'smile',-10)+heart(30,9,.42,'#7a7a7a',16)+hand(D,14,26)+hand(D,25,25)
const more=ball(18,18,.61,-8)+dot(18,18,9.4,ink)+cord('M12 18H24M18 12V24',white,3.6)+spark(31,7,.43)
const ok=little(W,17,13,.253,'wink',4)+cord('M10 22L16 28L29 15',ink,4.2)+hand(W,10,21)
const send=little(D,17.8,12.6,.27,'open',-9)+
  place(19,23,box(-11,-6,22,13,1.2,'#555555')+path('M-11-6H11L0 2Z','#bfbfbf')+heart(0,.3,.38),1,-8)+
  hand(D,9,20,.29,14)+hand(D,28,18,.29,-11)
const photo=place(19,18,box(-12,-10,24,21,3,ink)+dot(5,-4,2.2,white)+path('M-10 7L-4-3L1 4L4 1L10 7','#eeeeee'),1,-9)+
  flower(8,9,.51,'#8a8a8a',white,7)
const files=path('M7 9Q7 6 10 6H17L21 10H31V27H7Z','#858585')+box(12,11,14,10,1,white)+
  path('M5 15H32L29 29H8Z',ink)+heart(18,21,.51,white,-8)
const call=path('M10 6Q12 5 14 9L16 13Q17 14 15 15L13 17Q16 22 21 23L23 20Q24 18 27 20L31 23Q33 25 30 28Q28 33 20 30C9 26 1 12 10 6',ink)+
  cord('M21 7Q30 7 30 16M21 11Q26 11 26 16','#6b6b6b',2.2)
export const icons={back,menu,audio,emote,more,ok,send,photo,files,call}
export function button(k){return key()+icons[k]}
export function badge(title=''){
  return key(184,36,c.ref('vanilla'),18)+
    little(D,21,16,.34,'open',-11)+ball(28,25,.268,23,true)+hand(D,15,26,.34,6)+hand(D,33,23,.31,-23)+
    heart(41,9,.46,ink,22)+
    little(W,162,17,.33,'smile',14)+path('M149 20L171 25L168 32L148 28Z',c.ref('check'))+
    hand(W,151,20,.33,22)+hand(W,168,24,.34,-11)+spark(141,19,.53,'#737373')+
    (title?serif(92,24,title,19,'middle'):'')
}
export function avatar(t){
  return dot(22,22,21.5,'#d9d9d9')+
    little(t,22,20,.378,t===D?'open':'smile',t===D?-8:7)+
    path('M5 35Q6 31 13 32Q19 27 24 32Q34 29 39 35Q38 41 33 40Q28 44.5 22 42Q12 44.5 11 41Q5 41 5 35',white)+
    hand(t,14,34,.43,12)+hand(t,29,33,.44,-8)
}
export function input(placeholder=''){
  return key(232,36,c.ref('vanilla'),17)+place(192,0,icons.emote)+
    (placeholder?label(16,23.5,placeholder,14.6,'#787878'):'')
}
const darkFill='<defs><linearGradient id="smoke" x1="0" x2=".18" y2="1"><stop stop-color="#323232"/><stop offset=".56" stop-color="#161616"/><stop offset="1" stop-color="#0a0a0a"/></linearGradient></defs>'
// 页面中只注入一次烟灰渐变。单件导出时由调用方附上。
export const gradients=darkFill
export function bubble(right,w=144,lines=1){
  const h=36+(lines-1)*21
  return c.bubble(w,h,right?'url(#smoke)':c.ref('vanilla'),17.7)+
    (right?
      knot(w-3,3,.51,23)+disc(4,h-4,.88,-38,'#c6c6c6','#494949'):
      flower(4,3,.59,ink,white,-13)+heart(w-2,h-5,.47,'#797979',-17))
}
const bokeh='<defs><radialGradient id="fog" cx=".52" cy=".51" r=".73"><stop stop-color="#e6e6e6"/><stop offset=".58" stop-color="#f9f9f9"/><stop offset="1" stop-color="#f1f1f1"/></radialGradient></defs>'
export function wallpaper(){
  const hills='M0 802C51 775 104 814 193 804S327 760 402 789V874H0Z'
  const rim='M0 828Q98 861 201 841T402 827V874H0Z'
  return bokeh+box(0,0,402,874,0,'url(#fog)')+path('M0 0H402V874H0Z',c.ref('gauze'),.08)+
    cord('M-3 26Q28 11 67 39C109 68 88 89 65 74Q55 67 55 63',ink,1.12)+
    ball(80,55,.65,-17)+spark(63,39,.43,white)+spark(74,80,.51)+
    cord('M300 3Q357 16 337 52M319 54Q300 27 346 17Q368 11 373-1',ink,1.12)+
    mitten(317,59,.91,-19)+mitten(332,66,.83,12)+
    spark(125,21,.54,'#878787')+spark(259,30,.38,white)+spark(279,92,.59,'#888888')+
    heart(122,93,.49,'#303030',-13)+
    spark(327,148,.74,'#333333')+disc(349,143,.98,27,'#bdbdbd')+heart(302,166,.53,'#2c2c2c',23)+
    spark(63,222,.68,'#1c1c1c')+spark(47,236,.4,white)+disc(100,233,.89,-38,'#c7c7c7',ink)+
    spark(352,301,.81,'#282828')+spark(338,289,.45,'#a1a1a1')+
    cord('M-7 462Q39 470 54 446C70 417 29 420 38 397Q43 387 54 393Q65 403 59 413Q57 395 74 395C99 401 71 422 54 422','#606060',1.33)+
    roll(30,458,.89,17)+spark(72,449,.8,white)+spark(85,460,.42,'#2c2c2c')+
    heart(102,547,.64,'#a1a1a1',-16)+disc(62,584,.91,34,'#cfcfcf',ink)+
    spark(362,640,.72,'#252525')+spark(345,630,.5,white)+
    heart(352,696,.57,'#5c5c5c',27)+
    cord('M413 701C381 714 371 747 353 746S320 729 331 725C345 718 342 743 319 751','#535353',1.21)+
    ball(320,750,.55,20,true)+spark(297,741,.53,'#888888')+
    path(hills,white)+path(hills,c.ref('check'),.52)+path(rim,white)+
    path(rim,c.ref('gauze'),.23)+disc(329,852,1.03,19,ink,white)+heart(60,851,.49,'#858585',17)
}
export const footer=(msg='')=>place(16,0,button('audio'))+place(60,0,input(msg))+place(302,0,button('more'))+place(348,0,button('send'))
function line(y,right,msg,time,sticker=false){
  const width=msg.length*14+26,x=right?329-width:73
  const bottom=sticker?y+149:y+56
  return place(right?343:14,y-8,avatar(right?W:D))+
    (sticker?place(230,y+62,pair(),1.02):place(x,y,bubble(right,width)+label(13,23,msg,14,right?white:ink)))+
    label(right?312:74,bottom,time,9.5,'#727272',right?'end':'start',400)+
    (right?place(316,bottom-4,cord('M0 1L2.9 3.6L8-2M4.5 1L7.2 3.6L13-2','#787878',1.23)):'')
}
export const dialogue=gradients+place(16,44,button('back'))+place(109,44,badge('Woolly'))+place(348,44,button('menu'))+
  line(129,false,'围巾好像织短了。','20:06')+
  line(205,true,'短了多少呀？','20:06')+
  line(281,false,'你往我这边挪一点。','20:07')+
  line(357,true,'','20:07',true)+
  line(537,true,'这样？','20:07')+
  line(613,false,'刚刚好。','20:08')+
  line(689,false,'明年我还照这个尺寸织。','20:08')+
  place(0,798,footer('写给一团…'))
export const chat=wallpaper()+dialogue
