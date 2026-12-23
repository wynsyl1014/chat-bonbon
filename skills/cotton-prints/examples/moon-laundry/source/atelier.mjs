import {use,rect,spot,put,keyBase} from './cloth.mjs'

// 画布以脸心为锚点，面料、帽子和表情分别印上去。
const cocoa='#735847',sky='#8ca7bf',milk='#fffaf0',oats='#b49e8c',mist='#c2d3df'
const fur=[['#765d4c','#5a4134'],['#b5a091','#977967']]
const pos=(x,y,s,r,art)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${art}</g>`
const dot=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const pill=(x,y,w,h,r,paint)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${paint}"/>`
const heart=(x,y,s=1,r=0,paint=cocoa)=>use('kiss',x,y,s,r,paint)
const glint=(x,y,s=1,paint=sky)=>use('glint',x,y,s,8,paint)
const starry=(x,y,s=1,paint=mist)=>use('beanStar',x,y,s,-14,paint)
const moon=(x,y,s=1,paint=oats)=>use('crescent',x,y,s,-14,paint)
const pad=(x,y,s=1,r=0,paint=cocoa)=>use('pad',x,y,s,r,paint)
const roll=(x,y,s=1,paint=mist)=>use('downy',x,y,s,0,paint)
const paw=(cat,x,y,s=1,r=0)=>use('mitt',x,y,s,r,fur[+cat][1])
const pair=(cat,y,spread=16,s=.94)=>paw(cat,-spread,y,s,10)+paw(cat,spread,y,s,-10)
function head(cat,x,y,s=1,r=0,mood='eyes',cap=true){
  return pos(x,y,s,r,use(cat?'cat':'bear',0,0)+use(mood,0,0)+(!cat&&cap?use('nightcap',0,0):''))
}
const plus=(x,y,s,ink)=>pos(x,y,s,0,pill(-4,-16,8,32,3.5,ink)+pill(-16,-4,32,8,3.5,ink))
const check=(x,y,s,ink)=>pos(x,y,s,0,`<path d="M-16-3Q-14-6-11-3L-5 3 11-13Q15-16 17-12Q18-10 15-7L-3 13Q-5 15-8 12L-18 2Q-20-1-16-3" fill="${ink}"/>`)
const turn=(x,y,s)=>pos(x,y,s,0,`<path d="M-7-15Q-7-21-12-17L-29-2Q-32 1-28 4L-11 16Q-6 20-7 14L-7 7Q10 3 22 14Q28 17 26 10Q21-8-7-7Z" fill="${cocoa}"/>`)

function tip(cat,asleep){
  if(asleep)return roll(0,10,.91,cat?'#ded0c0':'#c4d7e5')+
    head(cat,0,-5,.91,cat?13:-13,'sleeper')+pair(cat,14,16)+glint(cat?-34:34,-19,.9,cocoa)
  return cat?head(1,0,-3,.87,9)+use('pencil',-22,9,1.22,-57)+paw(1,-17,13,1.02)+paw(1,12,17,.92):
    head(0,0,1,.91,-7)+pair(0,19,18)+heart(45,-25,.74,12,oats)
}
function titleArt(i){
  const plate=keyBase('tab'+i,175,36,spot(16,12,45,37,'milkMist',.56)+spot(158,30,49,39,'ink',.09),'vanilla',16)
  return put(4,4,plate)+pos(26,23,.46,-5,tip(i,!!i))+pos(157,22,.46,4,tip(1-i,!!i))+
     (i?moon(53,15,.43,sky)+glint(136,27,.5):glint(53,17,.44)+heart(137,25,.44,8,oats))
}
const dots=(x,y,c)=>dot(x-10,y,3.1,c)+dot(x,y,3.1,c)+dot(x+10,y,3.1,c)
function mic(cat){
  return head(cat,0,-2,.94,0,'eyes',false)+use('phones',0,-2,1,0)+
    (cat?use('bowKnot',0,27,.98,0,cocoa):starry(0,27,.72,sky))+
    [0,1,2].map(n=>pill(31+n*6,-28-n*4,4,9+n*3,2,sky)).join('')
}
function letter(cat){
  return pos(0,0,.98,-9,use('wings',0,16,1.11,0)+head(cat,0,-12,.86,4)+use('post',0,19,1.05)+pair(cat,4,20,.78))
}
function flight(cat){
  return head(cat,-7,-9,.75,12)+use('plane',0,10,1.04,-10)+pair(cat,8,15,.77)+glint(34,-22,.83)
}
const controls=['back','title','manage','call','stickers','more','confirm','send']
const actions=['drawer-photo','drawer-files','drawer-phone','drawer-failures','drawer-api','drawer-stop']
const titles=['返回','备注','管理','语音','表情','更多','确认','发送','照片','文件','通话','重试','API','停止']
const names=['云朵邮局','被窝电台']
function graphic(id,i){
  const cat=!!i,other=!cat
  switch(id){
    case 'back':return cat?
      head(1,12,-9,.73,18)+turn(-8,16,1.14)+paw(1,7,12,.79):
      turn(-7,0,1.23)+pad(20,-10,1.16,19,sky)+heart(28,17,.62,-18,oats)
    case 'manage':return cat?
      head(1,-8,-10,.89,-13)+roll(6,23,.78,'#9fb7cb')+dots(6,20,milk)+paw(1,-16,9,.77):
      head(0,-4,-5,.79,-10)+pill(-24,10,69,32,16,'#95afc3')+dots(11,26,milk)+paw(0,-17,12,.88)
    case 'call':return mic(cat)
    case 'send':return cat?flight(0):letter(1)
    case 'stickers':return pos(0,1,.99,i?8:-9,
      '<path d="M-39-31Q-39-40-30-40H30Q39-40 39-31V13L14 39H-31Q-39 39-39 30Z" fill="'+(cat?'#dfcebb':'#bdd1df')+'"/>'+
      head(other,-2,-1,.82,0,'joy')+
      '<path d="M14 39V21Q14 13 22 13H39Z" fill="#fffdf7"/>'+heart(-24,23,.86,-10,cocoa))
    case 'more':return cat?
      head(0,0,-14,.72,-5)+plus(0,23,1.26,'#849eb5')+pair(0,14,16,.83):
      roll(-2,10,.86,'#97b3c8')+plus(-4,5,1.08,milk)+pad(25,-16,1.14,20)+glint(-26,-23,.98,oats)
    case 'confirm':return cat?head(1,-8,-3,.88,-8,'joy')+check(18,22,1.42,'#647f97')+paw(1,0,22,.85):
      heart(0,3,4.42,-6,'#9eb5ca')+check(-1,-1,1.27,milk)+glint(34,-33,1,oats)
    case 'drawer-photo':return head(other,-7,-21,.72,-12,'joy')+use('framePhoto',0,17,.97)+
      pair(other,12,33,.85)+glint(37,-26,.95,cocoa)
    case 'drawer-files':return pill(-41,-25,80,52,7,'#7591a9')+pill(-39,-32,36,18,6,'#7591a9')+
      head(cat,-2,-17,.77,5)+
      '<path d="M-44 0Q-45-7-37-7H-12L-4-1H37Q44-1 43 6L37 34Q36 39 31 39H-31Q-37 39-38 33Z" fill="#bed1e0"/>'+
      pair(cat,-2,22,.75)+pad(2,20,.87,7,milk)
    case 'drawer-phone':return head(other,9,-11,.84,16)+use('phone',-8,10,1.12,-6)+
      paw(other,-18,14,.86)+heart(36,-37,.93,15,sky)
    case 'drawer-failures':return head(cat,-9,-15,.75,-8)+use('post',-8,15,1.03,-7)+
      paw(cat,-29,4,.88)+dot(26,14,18,cocoa)+pill(23,1,6,15,3,milk)+dot(26,23,3,milk)
    case 'drawer-api':return head(cat,-1,-18,.74,3)+pill(-38,-3,76,38,6,'#86a3ba')+
      pill(-44,31,88,8,4,'#bdcfdf')+pair(cat,0,25,.69)+
      '<path d="M-14 5-2 14-14 24-18 20-10 14-18 9ZM1 20H17V25H1Z" fill="#fffef8"/>'+glint(36,-21,.82,oats)
    case 'drawer-stop':return head(other,0,-17,.76,0)+
      '<path d="M-16-5H16L29 8V28L16 41H-16L-29 28V8Z" fill="#90a9bf"/>'+pill(-10,8,20,20,4,milk)+pair(other,14,29)
  }
}
export function control(id,i){
  if(id==='title')return titleArt(i)
  if(id==='stickers'||id.startsWith('drawer-'))return pos(22,22,.409,0,graphic(id,i))
  const plate=keyBase('key-'+id+i,37.6,35.8,'',(['more','manage','back'].includes(id)?'iceMilk':'vanilla'),15.5)
  return put(3,4,plate)+pos(21.7,22,.35,0,graphic(id,i))
}
const allKeys=controls.concat(actions)
const caption=(x,y,sz,txt,style='')=>`<text x="${x}" y="${y}" font-family="ui-rounded, -apple-system, PingFang SC,sans-serif" font-size="${sz}" text-anchor="middle" fill="#65554a" ${style}>${txt}</text>`
function keyRows(i){
  const single=allKeys.filter(id=>id!=='title')
  return put(156,5,control('title',i))+single.map((id,n)=>{
    const col=n<7?n:n-7
    const x=n<7?44+68*col:78+68*col,y=n<7?68:154
    return put(x-22,y,control(id,i))+caption(x,y+58,11,titles[allKeys.indexOf(id)])
  }).join('')
}
// 透明小贴图的主体放在 144 点画布上。
export const emotes=['月亮抱枕','小猫来信','偷吃一口','收到啦','给你一颗','困得打晃','枕头大战','两颗心','读到一半','举爪认领','一杯热牛奶','一起钻被窝']
const twinkle=(x,y)=>glint(x,y,.94,cocoa)+glint(x+11,y-9,.55,sky)
function cuddle(cat,prop,look='eyes',angle=0){
  return dot(0,17,31,fur[+cat][0])+head(cat,0,-13,1,angle,look)+prop+pair(cat,26,24,1.18)
}
function mug(){
  return head(0,-14,-12,1.03,-11,'sleeper')+
    dot(32,24,21,'#91aabd')+dot(32,24,12,'#fffdf5')+
    '<path d="M-46 6H32Q37 56-7 56T-46 6" fill="#bed1e0"/>'+
    pill(-47,5,81,8,4,'#86a3ba')+moon(-8,37,1.65,milk)+paw(0,-32,5,1.2)+paw(0,7,5,1.2)+
    heart(48,-25,1.23,14)+heart(52,-44,.75,-22,sky)
}
function nap(){
  return roll(0,26,1.29,'#e3edf3')+
    head(1,7,-12,1.12,14,'sleeper')+use('pillowToy',-6,34,1,-4)+paw(1,24,21,1.28,-12)+
    '<path d="M-62-38H-46L-55-25H-46V-21H-63L-53-34H-62Z M-45-58H-28L-37-43H-28V-39H-46L-36-54H-45Z" fill="#8ca7bf"/>'
}
function salute(){
  return head(1,0,-4,1.19,5,'joy')+use('bowKnot',0,30,1.17,-6,sky)+
    paw(1,51,-20,1.53,-21)+pad(51,-20,.63,-18,milk)+paw(1,-29,18,1.24,-13)+twinkle(-49,-38)
}
function together(){
  return head(0,-23,-8,.87,-13,'sleeper')+head(1,26,-7,.9,11,'sleeper')+
    '<path d="M-59 16Q-35 2 1 16Q20 3 56 14L59 42Q0 63-58 43Z" fill="url(#milkCheck)"/>'+
    pair(0,13,34,.96)+paw(1,16,14,.99)+paw(1,45,12,1.03)+heart(1,33,1.35,-11,cocoa)+heart(6,-53,.97,9,oats)
}
const stickers=[
  ()=>cuddle(0,moon(8,29,2.55,'#e8d3b7')+glint(16,18,1.3,milk),'sleeper',-11)+twinkle(44,-22),
  ()=>cuddle(1,use('post',0,29,1.29,4),'joy',-8)+heart(42,-47,1.5,13,'#ba9176')+heart(54,-29,.67,-6,sky),
  ()=>cuddle(0,use('treat',2,24,1.26,-26),'bliss',8)+heart(-52,0,1.1,-20,sky)+twinkle(45,-38),
  salute,
  ()=>cuddle(1,starry(0,29,1.8,'#f1d7ad')+glint(-9,12,.84,milk),'eyes',12)+twinkle(-51,-24),
  nap,
  ()=>head(0,-10,-12,1,-8,'joy')+use('pillowToy',12,28,1.02,-13)+paw(0,-13,31,1.34)+paw(0,36,13,1.13)+twinkle(37,-34),
  ()=>cuddle(1,heart(-1,27,3.9,-8,'#a1bacf')+heart(4,26,2.25,10,milk),'sleeper',14)+heart(-51,-31,1.15,-15)+heart(48,-13,1.05,13,oats),
  ()=>cuddle(0,use('book',0,29,1.18,-3),'eyes',-10)+glint(-50,-7,.78)+glint(43,-29,1.12,oats),
  ()=>head(1,-6,-9,1.08,-11)+use('bowKnot',-6,26,1.1,0,cocoa)+dot(27,13,25,'#927467')+pad(27,14,1.25,16,'#f7e6d4')+heart(-43,17,1.04,-5,sky),
  mug,together
]
export const sticker=index=>put(72,72,stickers[index]())

function garment(x,y,r,skirt){
  const shape=skirt?
    'M-7 0Q0 6 7 0L16 0Q28 5 22 17L13 16 18 39Q14 45 9 41Q5 45 0 42Q-5 45-10 41Q-15 44-19 39L-13 16-23 17Q-27 5-16 0Z':
    'M-8 0Q0 5 7 0L18 1 29 22 19 27 14 16 14 39-15 39-15 17-19 27-29 23-18 1Z'
  return pos(x,y,.79,r,`<path d="${shape}" fill="${skirt?'url(#oatCheck)':'url(#milkCheck)'}"/>`+
    (skirt?use('bowKnot',0,8,.45,-4,cocoa)+heart(0,26,.52,0,oats):
      '<path d="M-8-1 0 13-12 6ZM8-1 0 13 12 6Z" fill="#fffdf6"/><path d="M-7 0H7L0 11Z" fill="#8999a9"/>'+
      dot(0,18,1.55,cocoa)+dot(0,25,1.55,cocoa)+dot(0,32,1.55,cocoa)))
}
export function cradle(){
  return `<g transform="translate(5 3)">
    ${glint(19,19,.69,oats)}${starry(155,21,.51,'#d1dee7')}${heart(116,22,.78,11,oats)}${heart(129,17,.41,-14,oats)}
    ${head(0,71,69,1,-11,'sleeper')}${head(1,125,73,.9,13,'sleeper')}
    <path d="M12 44C50 110 144 112 182 43 176 157 20 166 12 44Z" fill="#adbfcd"/>
    <path d="M12 44C50 110 144 112 182 43 176 157 20 166 12 44Z" fill="url(#milkCheck)" opacity=".31"/>
    <path d="M12 44C50 110 144 112 182 43 153 104 72 129 12 44" fill="#fffaf1"/>
    ${paw(0,55,86)}${paw(0,92,94)}${paw(1,111,93,.9)}${paw(1,141,87,.9)}
    ${use('bowKnot',13,47,.62,-21,cocoa)}${use('bowKnot',181,46,.62,24,cocoa)}
    ${moon(67,109,.69,milk)}${glint(129,110,.83,milk)}${glint(32,111,.66,cocoa)}${glint(170,101,.53,oats)}
    ${heart(98,114,1.01,-9,milk)}
  </g>`
}

// 固定内侧受光宽度，让短句和多行气泡有一样厚的棉花边。
export const bubble=(id,w,h,mine)=>{
  const tint=mine?'iceMilk':'vanilla'
  const radius=16.5
  const mark=mine?use('button',4,h-5,.67,-24,'#ddcbba')+heart(w-5,3,.48,22,'#8c7d73'):
    moon(w-4,h-4,.7,'#ac9684')+glint(w+2,h-10,.33,'#a5b6c3')+use('button',4,3,.57,29,'#bfd3e0')
  return `<g filter="url(#cottonLift)">${pill(0,0,w,h,radius,'url(#'+tint+')')}</g>`+
    `<clipPath id="${id}"><rect width="${w}" height="${h}" rx="${radius}"/></clipPath>
      <g clip-path="url(#${id})">${mine?spot(w,1,46,45,'milkMist',.42):spot(w-5,h,43,47,'ink',.068)}</g>`+mark
}
export function avatar(cat){
  return pos(22,22,.93,0,dot(0,0,23,cat?'#f6efe6':'#e8f1f7')+
    roll(0,14,.38,'#fffdf8')+head(cat,0,cat?0:2,cat?.495:.448,cat?-6:4)+pair(cat,13,8,.46))
}
export function paper(){
  return rect(0,0,402,874,'url(#daylight)')+
    '<rect x="15" y="58" width="372" height="763" rx="158" fill="#fffefd" opacity=".57" filter="url(#fog)"/>'+
    spot(38,314,156,166,'milkMist',.52)+spot(357,600,167,195,'milkMist',.52)+spot(116,448,142,139,'ink',.065)+
    rect(0,0,402,874,'url(#gauze)',.105)+rect(0,0,402,874,'url(#lint)',.034)+
    roll(365,248,.86,'#fff')+roll(24,505,.65,'#fff')+roll(371,710,.92,'#fff')+
    use('button',49,155,.71,-22,'#e3d4c4')+use('button',367,403,.8,34,mist)+
    heart(58,202,.53,-16,oats)+heart(335,271,.46,14,sky)+glint(318,220,.56)+glint(374,215,.38,oats)+
    glint(20,315,.64,'white')+glint(52,345,.38,oats)+twinkle(284,463)+glint(382,562,.59,'white')+
    glint(25,601,.42,oats)+glint(361,695,.53)+moon(345,685,.85,'#c0ae99')+glint(305,738,.5,oats)+glint(325,728,.24,'white')
}
function laundry(){
  return garment(81,35,10,false)+garment(319,36,-11,true)+glint(130,22,.55)+
    heart(275,86,.51,17,oats)+glint(106,88,.41)+glint(373,23,.4,'white')
}
function quilt(){
  return `<defs><path id="duvet" d="M-10 30Q38-4 155 20T410 3V106H-10Z"/></defs>
  <use href="#duvet" fill="#e7eff4"/>
  <use href="#duvet" fill="url(#milkCheck)" opacity=".31"/>
  <path d="M-5 47Q180 111 410 44V102H-5Z" fill="url(#iceMilk)"/>`+
  use('button',317,71,.89,-23,'#eee3d7')+heart(58,77,.46,14,oats)
}
export function wallpaper(i){
  const motif=i?pos(201,629,1.77,0,together()):pos(67,520,1.28,0,cradle())
  return paper()+laundry()+motif+put(0,779,quilt())+
    caption(201,739,16,i?'One more minute.':'Sleep tight, my love.','style="font:bold italic 16px Georgia,serif"')
}
export function header(i,label){
  return laundry()+put(13,40,control('back',i))+put(109,40,control('title',i))+
    put(345,40,control('manage',i))+caption(201,68,19,label,'id="remark" style="font:italic bold 19px Georgia,serif"')
}
export function field(i){
  return keyBase('entry'+i,233,38,'','vanilla',18)+(i?moon(211,20,.8,sky)+glint(219,13,.4,oats):use('bowKnot',212,18,.53,12,oats))
}
export function footer(i){
  return quilt()+put(9,16,control('call',i))+put(59,19,field(i))+
    put(300,16,control('more',i))+put(349,16,control('send',i))
}

const textStyle='font-family="ui-rounded,-apple-system,PingFang SC,sans-serif" font-size="14" fill="#4b4542"'
export function message(id,mine,lines,width,time,type,room){
  const isText=type==='text',isVoice=type==='voice'
  const fullHeight=isText?Math.max(mine?56:52,20+25*(lines.length-1)+(mine?37:31)):isVoice?60:type==='moon'?148:130
  const h=fullHeight-(mine?22:15),w=isVoice?Math.min(210,room-110):Math.max(14,width)+26
  let body
  if(isVoice||isText){
    const written=isVoice?voicePrint(w):lines.map((l,n)=>`<text ${textStyle} x="13" y="${(mine?22:23)+25*n}">${l}</text>`).join('')
    body=put(mine?room-76-w:72,mine?13:6,bubble('msg'+id,w,h,mine)+written)
  }else if(type==='moon'){
    body=put(mine?room-275:67,0,cradle())
  }else{
    body=pos(mine?room-203:68,0,.92,0,sticker(type))
  }
  const stamp=time?`<text x="${mine?room-93:74}" y="${fullHeight+11}" font-family="ui-rounded,sans-serif" fill="#746f79" font-size="9" text-anchor="${mine?'end':'start'}">${time}</text>`+
    (mine?put(room-88,fullHeight+5,'<path d="M0 3 3 6 9 0M6 4 8 6 14 0" stroke="#8c9094" stroke-width="1.5" stroke-linecap="round" fill="none"/>'):''):''
  return {h:fullHeight,art:put(mine?room-58:14,0,avatar(mine))+body+stamp}
}
function voicePrint(w){
  return dot(23,19,12,sky)+'<path d="M20 13 29 19 20 25Z" fill="white"/>'+
    [5,9,6,18,12,9,15,5,9,14,17,9,5,11,7,14,10,7,5].map((a,i)=>pill(45+(w-88)*i/19,19-a/2,3,a,1.5,'#859cb0')).join('')+caption(w-25,23,10,'0:05')
}
const story=[
  [true,'阳台上少了只衣架','23:13'],[false,'我借去晾月亮了。','23:13'],
  [true,'那它怎么越晾越弯呀？','23:14'],[false,'','23:14'],
  [true,'我只在上面坐了一小会儿！','23:14'],[false,'嗯，我知道。',''],[false,'另一半是我压弯的。','23:15']
]
export function initial(room){
  let y=5
  const art=story.map(([mine,copy,time],i)=>{
    const text=copy
    const row=message(i,mine,[text],text.length*14,time,text?'text':'moon',room)
    const block=put(0,y,row.art)
    y+=row.h+(time?27:4)
    return block
  }).join('')
  return {art,height:y}
}
export function screen(i,label){
  return paper()+header(i,label)+put(0,118,initial(402).art)+put(0,779,footer(i))+
    '<text x="76" y="822" fill="#908383" font-size="15" font-family="PingFang SC,sans-serif">写给你…</text>'
}

export const catalog=[
  ...names.flatMap((name,i)=>allKeys.map((key,n)=>({label:titles[n],set:i,key,path:name+'/'+key,
    w:key==='title'?184:44,h:44,scale:3,art:control(key,i)}))),
  ...emotes.map((label,i)=>({label,path:'表情/'+label,w:144,h:144,scale:4,art:sticker(i)})),
  ...[0,1].flatMap(i=>[
    {label:['小熊','小猫'][i],path:'头像/'+['睡帽熊','蝴蝶结猫'][i],w:44,h:44,scale:12,art:avatar(!!i)},
    {label:['奶白','雾蓝'][i],path:'气泡/'+['左侧','右侧'][i],w:100,h:i?57:52,scale:3,
      art:put(5,i?13:6,bubble('plate'+i,86,i?35:37,!!i))},
    {label:['蝴蝶结','月牙'][i],path:'输入栏/'+names[i],w:241,h:48,scale:3,art:put(4,4,field(i))}
  ])
]
export function fullSet(){
  return [...catalog,
    {label:'月牙吊床',path:'表情/月牙吊床',w:208,h:150,scale:4,art:cradle()},
    ...[0,1].map(i=>({label:['晾月亮','一起钻被窝'][i],path:'壁纸/'+['晾月亮','一起钻被窝'][i],w:402,h:874,scale:3,art:wallpaper(i)}))]
}
const serif='style="font-family:Georgia,serif" font-weight="bold" font-style="italic"'
export function sheet(){
  const set=(i,y)=>pos(20,y,1.21,0,keyRows(i)+caption(51,30,13,names[i],'font-weight="600"')+
    heart(94,26,.48,-10,oats)+glint(397,26,.73)+glint(415,16,.44,oats))
  return rect(0,0,640,1210,'url(#daylight)')+
    '<rect x="24" y="29" width="592" height="1143" rx="128" fill="#fffdf9" opacity=".62" filter="url(#fog)"/>'+
    spot(49,286,173,241,'milkMist',.5)+spot(587,757,190,231,'milkMist',.64)+
    rect(0,0,640,1210,'url(#gauze)',.11)+
    pos(116,41,1.32,-5,garment(0,0,11,false))+pos(527,44,1.32,-3,garment(0,0,-11,true))+
    caption(320,68,35,'Moon Laundry',serif)+caption(320,96,15,'晾月亮  ·  棉花夜','letter-spacing="3"')+
    glint(163,41,.93)+heart(477,68,.93,12,oats)+
    set(0,130)+set(1,422)+
    caption(320,727,23,'A pocketful of dreams',serif)+
    glint(170,717,.9)+glint(468,717,.92)+
    emotes.map((_,i)=>pos(42+i%4*142,740+Math.floor(i/4)*112,.76,0,sticker(i))).join('')+
    pos(21,1087,.69,0,cradle())+
    put(220,1095,avatar(false))+put(279,1100,bubble('demoWhite',119,37,false))+
    put(363,1153,bubble('demoBlue',155,35,true))+put(537,1142,avatar(true))+
    glint(163,1104,1.03)+moon(579,1090,1.5)+heart(296,1163,1.1,9,sky)
}
