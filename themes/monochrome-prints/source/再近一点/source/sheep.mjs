// 《挪近一针》 · 一团和小扣
import {createCotton,place,path,eyesFor,paw,text} from './cotton.mjs'
export {place,path,text,paw}
export const c=createCotton({pitch:1.17,warp:'#333333',knot:'#151515',speck:'#111111',
  thread:'#ffffff',shade:'#454545',fiber:[.1,.1,.1],
  check:['#090909','#bbbbbb','#ffffff'],repeat:10,angle:-13,
  vanilla:['#ffffff','#fefefe','#eeeeee'],mist:['#fdfdfd','#eeeeee','#d0d0d0']})
export const ink='#0b0b0b', white='#ffffff'
export const D={coat:'#ffffff',face:'#111111',ears:'#0f0f0f',inlay:'#343434',foot:'#111111',eye:'#ffffff'}
export const W={coat:'#ffffff',face:'#131313',ears:'#0f0f0f',inlay:'#343434',foot:'#111111',eye:'#ffffff'}
export const dot=(x,y,r,f,o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" opacity="${o}"/>`
export const box=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`
export const cord=(d,hue=ink,w=1.6,o=1)=>`<path d="${d}" stroke="${hue}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="${o}"/>`
export const spark=(x,y,s=1,f=ink,a=0)=>place(x,y,path('M0-9Q1-1 7 0Q1 1 0 9Q-1.4 1-7 0Q-1-1 0-9',f),s,a)
export const heart=(x,y,s=1,f=ink,a=0)=>place(x,y,path('M0-3C-5-12-14-4-7 3L0 9Q13-1 8-6Q4-10 0-3Z',f),s,a)
export const flower=(x,y,s=1,f=white,mid=ink,a=0)=>place(x,y,
  Array.from({length:5},(_,i)=>place(0,0,path('M0 0C-11-15 10-16 0 0Z',f),1,i*72)).join('')+dot(0,0,3.1,mid),s,a)
export const knot=(x,y,s=1,a=0)=>place(x,y,
  path('M-1-2Q-14-12-14-5L-15 3Q-15 9-1 3L12 8Q16 8 14-4Q14-11-1-2',ink)+
  path('M-1-2Q-14-12-14-5L-15 3Q-15 9-1 3L12 8Q16 8 14-4Q14-11-1-2',c.ref('check'),.66)+
  box(-3.5,-4,7,8,2,ink),s,a)
export const wool=(d,t)=>c.cloth(d,t.coat,t===D?{weave:'fleck',amount:.24,lint:.18}:{amount:.38,lint:.19})
const fleece='M-31-9C-38-18-32-26-23-25Q-19-36-7-31C-3-38 11-37 14-30Q27-33 29-22Q39-20 33-7C40 0 38 9 33 13Q35 24 23 25Q18 33 8 29Q-2 36-12 29Q-24 33-28 22C-39 21-40 10-36 5Q-40-4-31-9Z'
const ear='M-24-12C-33-13-46-9-51 0Q-56 10-45 12C-34 15-24 3-24-12Z'
const inner='M-30-6Q-47-5-49 6Q-42 11-30-6Z'
const face='M-23-11C-30-1-30 13-19 19C-9 25 10 25 20 18Q34 7 22-12C16-20-18-20-23-11'
const curl='M-25-18Q-30-5-20-6Q-15-6-12-10C-10-4-3-2 2-7Q11-2 16-10Q28-4 25-18L15-26-9-26Z'
const mirror=art=>`<g transform="scale(-1 1)">${art}</g>`
const ears=(t,angle)=>place(-24,-10,place(24,10,
  c.cloth(ear,t.ears,{detail:path(inner,t.inlay),amount:.26,lint:.12})),1,angle)
const nostril='M-3.2 8Q0 6.5 3.2 8Q2 11 0 11Q-2 11-3.2 8M-.9 10H.9V12Q1.6 14 4 12Q4 15 0 14Q-4 15-4 12Q-2 14-.9 12Z'
export function head(t,m='open',tiny=false){
  let eyes=eyesFor(m==='sleep'||m==='smile'?m:'open',t.eye)
  if(m==='wink')eyes=path('M-13 5Q-8-6-3 5Q-8 0-13 5M5 3C5-2 11-1 10 4 10 9 5 9 5 3',t.eye)
  if(m==='love')eyes=heart(-8,3,.49,white,-8)+heart(8,3,.49,white,9)
  if(m==='oh')eyes=dot(-8,3,4.7,white)+dot(-7.55,3.3,2.6,ink)+dot(8,3,4.7,white)+dot(7.65,3.3,2.6,ink)
  const mouth=m==='oh'?dot(0,11,3,white):path(nostril,t.eye)
  const flair=t===D?flower(-21,-24,tiny?1.06:.88,ink,white,-15):knot(20,-25,tiny?1.02:.89,21)
  return wool(fleece,t)+ears(t,m==='sleep'?-15:m==='smile'?19:2)+mirror(ears(t,m==='sleep'?-18:m==='smile'?11:-6))+
    c.cloth(face,t.face,{weave:'fleck',amount:.21,lint:.14})+wool(curl,t)+
    place(0,-1,eyes+mouth,tiny?1.18:1)+flair
}

// 线团、竹针和围巾的流苏。留出一块没有织纹的线，交代每圈走向。
export function ball(x,y,s=1,a=0,light=false){
  const back=light?'#242424':'#0d0d0d', yarn=light?'#ffffff':'#f7f7f7'
  return place(x,y,dot(0,0,21,back)+
    cord('M-18 4Q-18-9-8-16M-14 8Q-15-8-4-18M-10 12Q-10-8 1-18M-5 4Q-4-7 6-16M3-5L10-14',yarn,2.2)+
    cord('M-6 18Q-3 0 15-11M-1 19Q1 4 17-6M5 17Q8 5 19-1M11 14Q13 8 18 6',yarn,2.2)+
    path('M-19 0Q-17-11-7-17Q2-13 11-5Q1 2-6 14Q-11 6-19 0',back)+
    cord('M-18 0Q-11 4-6 11M-16-5Q-8-1-3 6M-13-9Q-6-6 1 2M-9-13Q-3-11 5-3M-5-16Q2-14 9-7',yarn,2.2),s,a)
}
const needle=(x,y,a)=>place(x,y,dot(0,0,3,ink)+path('M-1.4 0H1.4L1.1 55L0 62L-1.1 55Z','#5a5a5a'),1,a)
const gingham=(d,o=.94)=>path(d,'#454545')+path(d,c.ref('check'),o)
const fringe=(x,y,s,a)=>place(x,y,[-9,-4.5,0,4.5,9].map((i,j)=>cord(`M${i} -1l${i*.18} ${8-j%2}`,j%2?'#888888':'#373737',2.7)).join(''),s,a)
const hoof=(t,x,y,s=1,a=0)=>paw(x,y,t.foot,s,a)
const body=(t)=>wool('M-20-4Q-35 6-30 17C-42 25-32 35-29 37Q-32 48-17 50Q-10 58 0 53Q13 58 20 50Q34 49 32 36Q40 26 32 16Q33 1 19-3Z',t)
const leg=(t,x,y,a=0)=>place(x,y,box(-5,-10,10,19,4,t.face)+paw(0,8,t.foot,.85),1,a)
const sprout=(x,y,s=1,a=0)=>place(x,y,cord('M-9 1L-15-8M0-2V-14M9 0L16-9',ink,3.2),s,a)

export function pair(){
  const tail='M-69 19Q-59 44-78 49L-64 64Q-31 50-45 21Z'
  const wrap='M-77-3Q-55 16-2 11Q48 6 72-3Q77 11 69 27C31 44-40 46-71 29Q-79 24-77-3Z'
  return heart(2,-45,1,ink,12)+heart(17,-55,.47,'#878787',22)+
    spark(-78,-46,.96,'#575757')+spark(-92,-36,.47)+spark(82,34,1)+
    place(-36,-12,head(D,'smile'),1,13)+place(32,-17,head(W,'sleep'),1,-11)+
    fringe(-71,56,.86,46)+gingham(tail,.67)+gingham(wrap)+
    hoof(D,-61,9,.96,18)+hoof(D,-21,17,.94,-17)+hoof(W,20,12,1,17)+hoof(W,60,7,.96,-23)+
    heart(0,27,.78,ink,-9)
}
function tangled(){
  const thread='#131313'
  return cord('M-72 39C-101 12-65-4-68 24S-22 46 4 31Q30 17 52 32Q69 45 82 29Q95 5 59-8C21-26 5-84-40-53Q-70-33-15-11',thread,2.9)+
    place(4,-7,body(D)+head(D,'oh')+
      cord('M-27-22Q-1-14 24-24M-31-18Q-2-8 27-21M-32 19Q18 42 31 22M-29 26Q12 44 32 28M-29 35Q0 20 33 18M-31 40Q7 24 32 22M-28 46Q7 32 30 27','#0a0a0a',2.65)+
      hoof(D,-38,16,1,23)+hoof(D,38,9,1,-33)+hoof(D,-16,46,1.2,23)+hoof(D,22,50,1.14,-17),.98,-12)+
    ball(-48,37,1.03,8)+sprout(56,-34,.88,35)
}
function heartGift(){
  return heart(-45,-36,.86,'#666666',-23)+heart(-57,-17,.56,ink,-10)+heart(58,-22,.62,ink,24)+
    place(0,-18,body(W)+head(W,'love'),1,5)+
    place(-3,25,c.cloth('M0-11C-15-36-55-18-30 11Q-19 24 0 37Q31 15 35-3C37-22 15-31 0-11','#252525',{weave:'fleck',amount:.74})+
      path('M-28-5Q-29-16-17-15Q-24-11-28-5',white),1,10)+
    hoof(W,-36,19,1.11,33)+hoof(W,34,23,1,-16)+spark(49,27,.95)+spark(56,17,.5,'#8b8b8b')
}
function knit(){
  return cord('M60 46Q48 61 20 40L-15 33Q-63 57-76 38Q-87 24-62 17',ink,2.2)+
    place(-16,-16,body(D)+head(D),1,-6)+
    needle(-71,-16,-50)+needle(40,-20,46)+
    fringe(18,47,1.38,-13)+gingham('M-38 14Q-7 23 9 12Q-3 36 34 41L2 52Q-26 51-38 14')+
    hoof(D,-45,10,1.09,36)+hoof(D,13,6,1,-27)+ball(54,29,1.24,-34)+
    spark(44,-26,.93)+spark(56,-35,.54,'#a1a1a1')
}
function wave(){
  return place(1,0,leg(W,-13,42,14)+leg(W,8,45,-9)+place(0,-5,body(W),.91)+
    place(0,-13,head(W,'smile'),.99,-5)+
    gingham('M-23 10Q7 19 23 7L25 17Q4 29-26 19Z')+
    hoof(W,-32,20,.98,-8)+hoof(W,44,-1,1.02,-55),1,-13)+
    cord('M49-26Q57-25 57-16M53-34Q67-32 65-18',ink,2.6)+
    flower(-58,-16,.72,'#5e5e5e',white,-22)+spark(-41,29,.89)+spark(44,33,.55)
}
function mail(){
  return place(0,-17,head(D,'wink'),1,7)+
    place(0,26,box(-43,-21,86,48,4,'#777777')+path('M-43 26L0-5L43 26','#333333')+
      path('M-43-21H43L0 8Z',white)+heart(0,4,.85),1,-7)+
    hoof(D,-37,22,1.09,20)+hoof(D,32,13,1.07,-27)+heart(42,-43,.92,ink,16)+heart(58,-34,.5,'#737373',28)
}
function tea(){
  return place(-11,-10,head(W,'sleep'),1.03,-9)+
    cord('M25 22Q63 5 50 33Q45 41 22 39',white,8)+
    path('M-53 12Q-54 57-10 57Q30 57 33 12Z',white)+
    path('M-52 12Q-11 0 32 12Q5 22-52 12',white)+
    path('M-45 13Q-8 5 26 13Q-12 18-45 13',ink)+
    flower(-10,33,1.16,ink,white,-18)+hoof(W,-49,10,.98,22)+hoof(W,24,8,.95,-20)+
    cord('M43-6C57-23 30-25 47-44M57-7C69-16 51-24 62-34','#878787',2.3)+
    heart(-64,-35,.77,ink,-24)
}
function cry(){
  return place(-4,-4,body(D)+head(D,'sleep')+
    path('M-12 8Q-18 17-12 19Q-6 18-12 8M12 8Q19 18 13 20Q6 19 12 8',white)+
    hoof(D,-24,14,.85,-30)+hoof(D,24,14,.85,34)+hoof(D,-17,48,1.09,-23)+hoof(D,20,48,1.16,18),1,12)+
    cord('M-60-12L-55-22M-53-9L-48-18M-46-7L-42-14',ink,2.1)+
    cord('M49 42C32 59 18 48 35 39S40 57 74 46','#858585',2.4)+
    ball(54,24,.84,-6,true)+path('M59-40Q42-24 54-22Q65-21 59-40','#868686')
}
function pocket(){
  return place(-13,-7,head(W,'wink'),.94,-23)+
    gingham('M-62 26L35-6L48 36Q30 57-.5 60Q-31 62-47 60Z')+
    path('M-63 24L38-8L42 3L-59 35Z',white)+
    hoof(W,-40,20,1.04,0)+hoof(W,17,4,1.03,-37)+
    flower(1,38,.88,white,ink,22)+spark(51,-32,.97)+spark(61,-19,.55,'#909090')+heart(28,-45,.91,ink,22)
}
function skip(){
  return cord('M-63 16C-114-76 109-80 71-5Q52 28 33 2',ink,2.8)+
    place(0,-12,leg(D,-20,36,46)+leg(D,20,36,-52)+place(0,-1,body(D),.8)+head(D,'smile')+
      hoof(D,-33,23,1.01,25)+hoof(D,34,17,.98,-23),1,10)+
    cord('M-38 6Q-85 2-60 34C-21 82 119 56 73 13Q56-1 36 10',ink,2.8)+
    ball(72,16,.77,33)+sprout(-77,-29,.9,-39)+spark(-69,46,.81)+spark(75,-38,.91)
}
function snuggle(){
  return place(-26,1,place(0,3,body(D),.93)+place(0,-9,head(D,'smile'),.91,17),1,5)+
    place(28,-4,place(0,7,body(W),.93)+place(0,-6,head(W,'smile'),.9,-21),1,-7)+
    hoof(D,-4,23,.98,-29)+hoof(W,12,27,.99,25)+hoof(W,-45,47,1.02,26)+hoof(D,44,45,1.1,-13)+
    heart(-6,-46,1.13,ink,-19)+heart(12,-57,.57,'#797979',17)+
    heart(-67,26,.65,'#777777',-21)+heart(73,17,.8,'#676767',28)
}
function sleep(){
  return place(-26,10,wool('M-42 14Q-50 0-40-5Q-46-19-31-21Q-27-35-11-28Q0-37 8-29Q28-35 30-17Q42-8 32 0Q39 13 26 17Q17 25 9 20Q-6 29-15 22Q-31 31-42 14',D)+
    hoof(D,-33,19,1.15,12)+wool('M-43 4Q-62 2-54-10Q-49-18-40-11Q-37-2-43 4',D),1.1,3)+
    cord('M47 51C20 66-25 45-40 56Q-59 69-67 52','#8b8b8b',2.2)+ball(40,26,1.41,-29,true)+
    place(8,-8,head(D,'sleep'),.96,15)+hoof(D,-9,25,1.04,-19)+hoof(D,24,23,.94,9)+
    path('M59-50C44-32 64-20 77-31C74-16 47-16 45-35Q44-46 59-50','#505050')+
    spark(74,-45,.61)+spark(-55,-27,.89,'#797979')+spark(-43,-37,.44)
}
export const stickers=[
  ['together','再近一点',pair()],['oops','绕晕了',tangled()],['heart','给你',heartGift()],['knit','在织啦',knit()],
  ['wave','早呀',wave()],['mail','收到啦',mail()],['tea','暖一暖',tea()],['cry','掉线了',cry()],
  ['peek','探头',pocket()],['jump','好耶',skip()],['hug','抱抱',snuggle()],['sleep','晚安',sleep()]
]
