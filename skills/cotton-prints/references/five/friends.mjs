import {createCotton, path, place, eyesFor, paw} from '../../assets/cotton.mjs'
export {place, dot, box, oval, cloth, wool, heart, star, glint, bow, fruit, flower, nut, rose, honey,
        tail, rabbit, squirrel, ink, milk}

const cotton=createCotton()
const plaids={}
function fabric(key,deep,light,step){
  const c=createCotton({prefix:key,check:[deep,light,'#fffaf3'],repeat:step,angle:-12})
  plaids[key]=c
  return c.ref('check')
}
export function svg(w,h,art,scale){
  const patterns=Object.entries(plaids).filter(([key])=>art.includes('url(#'+key+'-'))
    .map(([,c])=>c.defs(art)).join('')
  return cotton.svg(w,h,patterns+art,scale)
}
const rose=fabric('rose','#d67d8d','#f4b9c2',9)
const sky=fabric('sky','#79a4c6','#bad6e6',10)
const mint=fabric('mint','#78a786','#c4dec0',9)
const honey=fabric('honey','#bc7a49','#f0c88b',10)
const violet=fabric('violet','#9382b6','#ccc1e3',10)

const dot=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`
const box=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`
const oval=(x,y,a,b,f,angle=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" transform="rotate(${angle} ${x} ${y})"/>`
const ink='#32201f', milk='#fff9ed'
const cloth=(d,f,detail='')=>cotton.cloth(d,f,{detail})
const wool=(d,f,detail='')=>cotton.cloth(d,f,{weave:'fleck',detail})
const cheeks=(f,x=18,y=7)=>oval(-x,y,4.55,2.83,f,-6)+oval(x,y,4.55,2.83,f,7)
const star=(x,y,s,f,r=0)=>place(x,y,path('M0-10L3-3.1 10-2 5 3 6 9.5 0 6-6 9-5 2-10-3-3-4Z',f),s,r)
const glint=(x,y,s,f)=>place(x,y,path('M0-10Q1-2 7 0Q1 1 0 10Q-2 1-7 0Q-1-2 0-10Z',f),s)
const heart=(x,y,s,f,r=-12)=>place(x,y,path('M0 9C-6 5-13-1-9-6Q-5-11 0-5C8-14 16-3 0 9Z',f),s,r)
const bow=(x,y,s,r,pattern,knot)=>place(x,y,
  path('M0-2Q-6-8-15-9L-14 9Q-7 9 0 3Q7 8 15 8L16-8Q9-8 0-2Z',pattern)+box(-3.4,-4.1,7,8,2,knot),s,r)
const green='#8eac81'
const fruit=(x,y,s,angle)=>place(x,y,
  wool('M-10-5Q-10-11 0-10Q12-10 10-1Q6 11 1 12Q-6 12-10-5Z','#d96774',
    [[-5,-3],[1,-4],[6,-1],[-3,3],[2,6]].map(([a,b])=>oval(a,b,.9,1.4,'#ffe5c3')).join(''))+
  path('M0-8Q-7-14-10-9L-5-7-8-4Q-4-4-1-6L2-3 3-7 10-7Q6-12 2-9L4-14 1-14Z',green),s,angle)
const flower=(x,y,s,f,mid,r=8)=>place(x,y,
  [0,60,120,180,240,300].map(a=>place(0,0,oval(0,-6,3.7,5,f),1,a)).join('')+dot(0,0,4,mid),s,r)

export const friends=[]

// 两只耳朵从圆脸上长出来。左耳搭下来，右耳沾了一小团奶油。
export const bunnyFace=(mood='open')=>cloth(
  'M-32-6C-29-14-24-18-18-20Q-24-33-33-31C-36-30-34-21-42-21C-52-22-48-39-40-44Q-26-56-14-39L-5-23Q1-24 7-22C7-36 12-63 24-60Q40-57 21-18C28-14 35-6 33 6Q31 26 0 25C-23 26-39 14-32-6Z',
  '#f2d5d2',path('M-33-36Q-27-47-21-36L-13-24Q-21-35-33-36ZM13-24C14-39 18-54 23-52Q29-51 17-23Z','#e6a4a9'))+
  cheeks('#efadb1')+eyesFor(mood,ink)+path('M-3 8Q0 6 3 8L.6 11Q1 12 3 12Q2 14 0 12Q-2 14-3 12Q-1 12-.6 11Z','#6a4240')+
  bow(18,-20,.91,19,rose,'#be6678')+dot(26,-41,3.8,milk)+dot(23,-44,2.9,milk)
const bunnyHead=bunnyFace()
const shortcake=place(0,30,
  path('M-38-12L4-22L40-9L38 19Q3 26-36 19Z','#edb881')+
  path('M-37-2Q3 4 40-1L39 11Q5 17-37 10Z',milk)+
  [-25,-8,9,26].map((x,i)=>place(x,3+(i===0||i===3?-1:1),
    path('M-6 5Q-5-12 1-8Q6-5 6 5Z','#e88991')+path('M-3 5Q0-7 3 5Z','#ffccbc'))).join('')+
  path('M-40-13L-2-24Q5-25 40-13L40-6Q36 0 30-5Q24 1 18-4Q11 3 5-3Q-2 3-8-4Q-16 1-21-5Q-28 0-33-6Q-39-2-40-6Z','#fff3df')+
  fruit(22,-14,.86,14)+fruit(-21,-14,.76,-26)+
  path('M-9-12Q-14-16-7-19Q-5-21-2-21Q3-21 3-24Q6-23 6-20Q14-19 10-14Q9-11 6-11Z',milk),1,-4)
const rabbit=oval(-20,49,11,7,'#e9b4b3')+oval(21,49,11,7,'#e9b4b3')+
  place(-2,-10,bunnyHead,.965,-7)+shortcake+paw(-32,24,'#edc4c2',.91,-12)+paw(33,22,'#edc4c2',.93,25)+
  heart(-53,1,.62,'#df8293',-20)+glint(46,-29,.7,'#ebb194')+glint(53,-21,.39,'#edc0c3')
friends.push({name:'草莓兔',theme:'奶油蛋糕房',art:rabbit,face:place(0,15,bunnyHead,1,-7),color:'#db8494'})

// 耳朵向两边张开，鼻尖向上卷着。小黄鸭坐在泡沫上。
const blue='#a9c7df',footBlue='#86aecb'
const elephantHead=cloth(
  'M-24-15C-36-31-55-20-49-1C-56 14-43 27-25 14Q-18 25 1 24Q16 24 25 14C45 25 54 15 49 1C58-19 39-30 24-15Q16-26 3-26Q-15-27-24-15Z',
  blue,path('M-26-9C-42-27-52 1-40 10Q-33 15-26 10Q-30 0-26-9ZM27-10C44-25 50-1 41 8Q36 16 27 11Q31-1 27-10Z','#e6c8cd'))+
  cheeks('#e6b5b2',17,7)+place(-1,-1,eyesFor('smile',ink),1.14)+
  cloth('M-7 10Q-1 6 6 9C8 22 20 26 29 14Q35 7 33 0L30-1Q31-5 43-6L44-2 41 0C48 36-3 42-7 10Z','#709abc',
    path('M-3 17Q1 15 6 17L6 19Q3 18-2 20ZM1 23L8 21 9 23 3 26Z','#aecbe1'))
const duck=place(-10,-29,
  path('M-10 1Q-13-11-4-10Q4-10 3-1L12-4Q12 10 0 10Q-15 10-10 1Z','#efbf60')+
  path('M-10-4L-16-2Q-16 1-10 1Z','#da8750')+dot(-7,-5,1.3,ink)+oval(2,4,5,3,'#ffda80',-10),1,-11)
const foam=(x,y,s)=>place(x,y,dot(-7,1,6,'#e3eff1')+dot(0,-3,8,'#e3eff1')+dot(6,0,5,'#e3eff1')+dot(-1,-6,2.8,'#fff'),s)
const bubble=(x,y,s)=>dot(x,y,s,'#d1e6ee')+dot(x-.29*s,y-.35*s,.29*s,'#fff')
const tub=path('M-41 25H40Q39 54 20 54H-16Q-40 56-41 25Z','#86b2cf')+
  box(-46,22,92,10,5,'#c1dbe9')+path('M10 23L33 22 32 46 10 45Z',sky)+
  star(-14,41,.76,'#edf6f5',14)
const elephant=box(-27,49,9,10,3,footBlue)+box(17,49,9,10,3,footBlue)+
  foam(-31,18,1.24)+foam(35,17,1)+place(-1,-9,elephantHead+duck,.99,5)+tub+
  paw(-23,24,footBlue,.85,-3)+paw(1,24,footBlue,.87,10)+foam(-41,23,.7)+foam(33,22,.68)+
  bubble(37,-19,7.5)+bubble(54,-34,4)+bubble(29,-51,3.2)+glint(-50,-36,.6,'#eec67f')
friends.push({name:'泡泡象',theme:'云朵澡堂',art:elephant,face:place(0,5,elephantHead+duck,.9,6),color:'#79a6c8'})


// 雨蛙从浇水壶里探头。芽绿的壶嘴朝下，水珠落到一朵小花旁边。
const frogHead=cloth(
  'M-29-8C-40-21-30-34-18-31Q-10-30-8-22Q1-24 10-21C16-37 39-32 31-10Q43 1 33 15C24 30-23 29-33 16Q-43 4-29-8Z',
  '#a7c9a5',path('M-30 14Q0-7 31 15Q22 25 4 24Q-21 26-30 14Z','#dce9bf'))+
  oval(-19,-17,3.2,4.4,ink,-3)+oval(20,-17,3.2,4.4,ink,5)+
  cheeks('#edb3a5',22,1)+path('M-8-3Q1 4 8-3Q3 9-6 2Z','#534039')+
  flower(-31,-25,.87,'#fff2c8','#db9e59',-4)
const daisy=(x,y,s,r)=>place(x,y,
  path('M-1 0Q4 9 0 24L-3 24Q0 12-3 0Z','#6f9d83')+
  path('M1 14Q2 5 13 6Q11 16 1 14ZM0 20Q-9 20-12 12Q-3 10 0 20Z','#84b590')+
  flower(0,0,1,'#ffd899','#df9062'),s,r)
const canHandle=path('M21 4C66-13 74 40 30 45L28 36C58 34 60 2 23 12Z','#71a48d')
const wateringCan=canHandle+place(-30,12,
  path('M3 2L-29-15-35-10-1 24Z','#86baa5')+
  path('M-27-23Q-22-24-25-16L-34-5Q-39-1-43-4L-39-14Z','#61977f'),1,5)+
  path('M-35 5Q-39 34-32 50Q-11 57 27 51Q35 41 31 5Z','#8fbeab')+
  box(-38,3,72,8,3,'#70a28f')+path('M-36 16H32L32 25H-37Z',mint)+
  flower(-1,36,1.06,milk,'#f2b380')
const frog=oval(9,9,24,16,'#90b68b')+place(9,-13,frogHead,1,-8)+place(11,9,wateringCan,1,-6)+
  paw(-11,18,'#94b987',.83,14)+paw(26,13,'#94b987',.87,-10)+
  daisy(-59,35,.95,-8)+place(-67,17,path('M0-6C8 5-8 6 0-6Z','#92c4d2'),.93,22)+
  place(-62,9,path('M0-6C8 5-8 6 0-6Z','#92c4d2'),.72,25)+
  heart(53,-35,.72,'#eab1a0',15)+glint(42,-46,.52,'#f2bf6d')+glint(-45,-24,.69,'#95b5a2')
friends.push({name:'芽芽蛙',theme:'雨点花房',art:frog,face:place(1,2,frogHead,1,-8),color:'#7aa889'})

// 围着大尾巴看书。书脊稍低，书页只露两角，橡果书签滑了下来。
const caramel='#c88559'
const nut=(x,y,s,r)=>place(x,y,wool('M-9-1Q0-7 9-1Q10 9 2 12L1 15-2 12Q-11 11-9-1Z','#dfa462')+
  path('M-11 0Q-11-9-2-9L-5-15-2-16 1-9Q11-10 11 1Q3 4-11 0Z','#916043'),s,r)
export const squirrelFace=(mood='open')=>wool(
  'M-28-7C-43-17-34-39-18-23Q-2-29 15-23Q26-36 33-30Q41-22 30-8C41 2 35 20 18 23Q4 28-17 24C-32 22-43 7-28-7Z','#d99764',
  path('M-28-13Q-37-23-28-25L-22-21ZM22-21Q32-32 31-17L27-14Z','#a16a4b')+
  path('M-31-1Q-28 5-18 4Q-9 3 0 10Q10 2 22 4Q30 4 33-1C39 17 20 25 1 25Q-39 25-31-1Z','#f9daae')+
  path('M-8-24Q-4-13-9-8Q-14-16-14-23ZM-2-25L4-25Q6-16 1-9Q-2-11-2-25ZM9-24L14-23Q16-16 10-11Z','#b5774f'))+
  eyesFor(mood,ink)+cheeks('#eea384',21,10)+
  path('M-4 8Q0 6 4 8Q4 11 1 12L4 15L0 14L-4 15L-1 12Q-4 11-4 8Z','#513229')+
  place(-16,-22,path('M-19 1Q-21-11-6-14L-8-18-4-18-2-15Q17-16 19-4Q8 3-19 1Z',honey)+
    path('M-16 0Q3 1 17-6L18-2Q-4 7-16 3Z','#90614c'),1,-12)
const squirrelHead=squirrelFace()
const tail=wool(
  'M2 45C43 49 42 32 37 2C31-38 65-48 73-23C79-8 67-2 58-10Q69 9 71 20C76 55 44 65 3 58Z',
  caramel,path('M55-10Q45-15 53-26Q58-32 66-26C49-36 37-17 46 3Q57 37 34 49Q72 44 58 9Q51-2 55-10Z','#efbb77'))
const book=place(-11,32,
  path('M-39-22L-1-12 36-22V19L0 28-39 17Z','#966047')+
  path('M-36-27Q-9-28 0-16Q10-27 33-25V15Q12 13 0 24Q-10 14-36 14Z',milk)+
  path('M-38-20Q-8-19 0-11Q16-21 35-20L36 17Q14 17 1 25Q-13 17-38 16Z','#edb56a')+
  path('M-3-11L2-11 3 24-3 22Z','#c68c55')+star(-17,0,.68,'#fff1c5',-12)+
  path('M21-25H27V-5L24-8 21-5Z','#9a5c48'),1,-4)
const squirrel=place(-3,1,tail,.94,-6)+oval(-11,24,30,29,'#c98857')+
  place(-12,-10,squirrelHead,1,7)+book+
  paw(-41,26,caramel,.94,-12)+paw(20,27,caramel,.96,18)+nut(48,47,.88,23)+
  glint(-57,-30,.7,'#deb477')+glint(-48,-42,.39,'#e9ae73')+heart(28,-46,.57,'#ce8965',13)
friends.push({name:'栗子松鼠',theme:'橡果书店',art:squirrel,face:place(0,7,squirrelHead,1,7),color:'#ce8c55'})


// 小狗把一只耳朵摊在录音机旁边，戴着耳机趴着睡着了。
const lilac='#b7a7cf',grape='#817199',vanilla='#eddef0'
const dogHead=
  wool('M-18-16C-36-32-51-15-55 5Q-61 22-43 22Q-24 23-18-16ZM18-16C37-34 47-11 57 5C71 25 35 28 24 12Z',lilac)+
  cloth('M-33-1Q-31-26 0-25Q30-26 33-5C40 28-32 34-33-1Z','#eddfed',
    path('M5-24Q28-24 30-6Q23 2 11 1Q0-3 5-24Z','#d2bfdf')+
    path('M-13 11C-11 4-6 3 0 6C10 1 19 15 7 20Q-9 25-13 11Z','#fff1df'))+
  place(0,-1,eyesFor('sleep',ink),1.08)+cheeks('#eab6bd',19,8)+
  path('M-4 8Q-3 5 4 7Q6 11 1 12Q3 15 6 12Q4 17 0 14Q-4 17-6 12Q-3 15-1 12Q-4 12-4 8Z','#4c3640')+
  path('M-39-4C-39-50 37-51 40-4L34-2C28-41-28-40-33-2Z',grape)+
  place(-34,-2,box(-8,-13,14,29,6,grape)+box(-12,-11,12,25,5,violet),1,5)+
  place(34,-4,box(-5,-13,14,29,6,grape)+box(2,-10,12,24,5,violet),1,-10)
const note=(x,y,s,r,f)=>place(x,y,
  path('M0 2V-13Q3-12 8-9L7-5 3-7V5Q1 10-6 9Q-11 8-8 3Q-5 0 0 2Z',f),s,r)
const deck=place(1,33,
  box(-45,-16,90,37,8,'#9587b8')+box(-45,-19,90,35,8,'#c8bce0')+
  box(-31,-13,61,23,5,'#82739b')+box(-23,-9,45,14,7,'#fdf3e6')+
  [-15,14].map(x=>dot(x,-2,5.1,grape)+dot(x,-2,2.2,vanilla)).join('')+
  heart(0,-2,.46,'#d698a9',0)+box(-10,10,20,4,2,'#a294c1'),1,-3)
const puppy=oval(12,10,32,18,lilac)+deck+place(-2,-10,dogHead,1,8)+
  paw(-24,17,'#d9c7df',.98,-9)+paw(17,18,'#d9c7df',1,8)+
  note(-53,-37,.81,-14,'#a496bc')+note(46,-41,.88,12,'#957caf')+note(61,-26,.63,2,'#e5b189')+
  star(17,-56,.52,'#ebc484',-13)+glint(-31,-49,.54,'#ebbf8d')
friends.push({name:'晚安狗',theme:'枕边磁带',art:puppy,face:place(-1,5,dogHead,.83,8),color:'#9681b6'})


export function button({face},i){
  return place(-25,-24,cotton.key(50,48,undefined,19))+place(0,-1,face,.406,i%2?6:-5)
}

export function sheet(){
  const cocoa='#624c42'
  const title=(x,y,str,size,latin=false)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${cocoa}" style="font:${latin?'italic bold':'500'} ${size}px ${latin?'Georgia,serif':'-apple-system,PingFang SC,sans-serif'}">${str}</text>`
  const paper=`<defs><radialGradient id="milk" r=".69">
    <stop stop-color="#fffdf8"/><stop offset=".65" stop-color="#fdfbf8"/>
    <stop offset=".94" stop-color="#f2edf1"/><stop offset="1" stop-color="#e9e6f0"/>
  </radialGradient></defs>`+box(0,0,840,700,0,'url(#milk)')
  const head=title(420,68,'Cotton Friends',46,true)+title(420,104,'棉 花 夜   ·   五 只 新 朋 友',16)+
    bow(183,58,1.36,-14,rose,'#bb7880')+glint(217,44,.82,'#c9a88a')+
    bow(657,58,1.36,14,sky,'#829cbb')+heart(622,42,.84,'#bf9b82',13)
  const marks=glint(84,437,1.04,'#d6ae7c')+heart(114,453,1.11,'#e0ad98',-12)+
    glint(735,524,.88,'#b8a8d0')+glint(758,501,1.3,'#d2b08a')+
    star(414,441,.62,'#dac5a9',23)+star(419,491,1.05,'#e3be90',-10)+
    star(59,299,.52,'#e0b9bc',13)+glint(780,184,.68,'#9eb1ca')
  const spots=[[159,238],[420,234],[677,229],[269,467],[569,469]]
  const row=friends.map(({name,theme,art,color},i)=>{
    const [x,y]=spots[i]
    const labelY=i<3?357:588
    const l=name.length*17,r=theme.length*16
    return place(x,y,art,1.6)+title(x-r/2-12,labelY,name,17)+
      heart(x+(l-r)/2,labelY-6,.64,color,9)+title(x+l/2+12,labelY,theme,16)
  }).join('')
  const keys=friends.map((a,i)=>place(234+i*93,645,button(a,i))).join('')
  return svg(840,700,paper+head+marks+row+keys,3)
}
