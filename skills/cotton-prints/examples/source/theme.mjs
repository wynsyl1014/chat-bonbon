import {paper,desk} from './scenes.mjs'
import {menu,teaTime} from './tea.mjs'
import {path,place,box,dot,oval,heart,glint,flower,fruit,bow,milk,whipped,maple,chestnut,stickers} from './studio.mjs'
const brown='#64483d'
export const word=(x,y,t,size=14,fill=brown,anchor='start',weight=400)=>
  `<text x="${x}" y="${y}" font-family="ui-rounded,-apple-system,PingFang SC,sans-serif" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${t}</text>`
export const serif=(x,y,t,size,f=brown,anchor='middle')=>
  `<text x="${x}" y="${y}" font-family="Georgia,serif" font-weight="bold" font-style="italic" font-size="${size}" text-anchor="${anchor}" fill="${f}">${t}</text>`
export const names={back:'返回',manage:'管理',sound:'语音',emote:'表情',more:'更多',confirm:'确认',send:'发送',
  photo:'照片',files:'文件',phone:'通话',retry:'重试',api:'接口',stop:'停止'}
// 小动物趴在往左的箭头上，爪子从箭身上面伸出来。
export function returnMark(d){
  const arrow=path('M-16 6L-6-2Q-3-4-3-1V2C4 0 12 2 15 11Q16 14 13 13Q6 9-3 10V13Q-3 16-6 14L-16 8Q-18 7-16 6Z',d.deep)
  return portrait(d,3,-5,d.fall?.333:.29,8,'open')+place(-1,3,arrow,.86,0)+
    d.palm(0,4,.31,11)+d.palm(9,5,.31,17)+heart(-11,-7,.35,d.accent,-17)
}
const tinyBook=(x,y,s,r)=>place(x,y,path('M-20-13Q-10-15 0-10Q10-14 20-13V12Q10 11 0 15Q-9 11-20 13Z','#af6740')+
  path('M-18-15Q-7-17 0-12Q7-17 18-15V10Q8 8 0 12Q-9 8-18 10Z','#ffedc5')+
  path('M-1-12H1V11H-1Z','#d89859')+maple(9,-4,.37,16),s,r)
const tinyCake=(x,y,s,r)=>place(x,y,box(-16,-7,32,20,3,'#ddaa80')+
  box(-16,0,32,6,1,milk)+[-10,0,10].map(a=>dot(a,3,2.65,'#e8989c')).join('')+
  path('M-17-9Q-11-15 0-10Q16-15 17-8Q17 1 10-4Q3 1 0-4Q-8 1-11-4Q-17 0-17-9Z','#fffaf0')+fruit(2,-16,.61,11),s,r)
function portrait(d,x,y,s=.38,r=-6,m='open'){
  return d.face(x,y+(d.fall?3:12)*s,s,r,m)
}
export function avatar(d,mine){
  const {pale,little,palm,soft}=d
  return dot(22,22,21.8,mine?'#fffaf3':pale)+(mine?
    little(22,22,d.fall?1.07:.94,-9)+heart(35,10,.36,soft,21)+glint(7,26,.45,d.mid):
    portrait(d,22,d.fall?19:22,d.fall?.485:.428,d.fall?-6:-2)+palm(15,34,.43)+palm(28,34,.43))
}
function icons(d){
  const {fall,palm,accent,soft,mid,deep,mark,flourish,little}=d
  const tip=(x,y,s,r,m)=>portrait(d,x,y,s,r,m)
  const paws=(y,spread=7)=>palm(-spread,y,.32)+palm(spread,y,.32)
  const plus=box(-2,0,4,14,2,deep)+box(-7,5,14,4,2,deep)
  return {
    back:returnMark(d),
    manage:tip(-1,-3,.30,7)+box(-11,3,22,11,5,accent)+[-6,0,6].map(a=>dot(a,8.3,1.5,milk)).join('')+palm(-7,3,.32),
    sound:tip(0,-2,.30,1,'smile')+path('M-13 1C-14-18 14-18 13 1H10C10-14-10-14-10 1Z',deep)+
      box(-15,-4,5.5,11,2.5,accent)+box(9,-4,5.5,11,2.5,accent)+
      box(-2,8,4,7,2,accent)+box(-7,9,3,4,2,accent)+box(4,9,3,4,2,accent),
    emote:place(0,0,path('M-15-10Q-15-16-8-16H8Q15-16 15-9V7L7 15H-8Q-15 15-15 9Z',soft)+
      little(-1,-1,.69,-7)+path('M15 7H10Q7 7 7 10V15Z',milk),1,12),
    more:tip(0,-6,.25,-7)+plus+paws(3,6),
    confirm:heart(0,1,1.36,accent,-6)+path('M-8 0L-5-3-1 1 6-6 9-3 0 6Q-1 7-2 6Z',milk),
    send:tip(-1,-6,.25,3,'smile')+place(0,6,box(-13,-6,26,15,3,accent)+
      path('M-13-5H13L1 4H-1Z',d.pale)+heart(0,3,.38,deep,0),1,-4)+paws(2,9),
    photo:tip(-1,-8,.36,-8,'smile')+box(-15,-1,30,19,4,accent)+dot(0,8,7.1,milk)+mark(0,8,fall?.32:.4,7)+paws(-1,10),
    files:box(-16,-10,30,27,4,deep)+box(-16,-13,15,9,3,deep)+tip(0,-8,.36,5)+
      path('M-18-1H-4L-1 2H18L16 17H-16Z',soft)+paws(1,9)+flourish(0,10,.39,13),
    phone:tip(4,-5,.38,9)+path('M-15-9Q-23-5-10 9Q2 22 13 15L15 10 6 4 2 8Q-6 5-8-3L-4-6-9-13Z',accent)+heart(16,-12,.42,soft),
    retry:place(-2,1,box(-15,-10,30,21,3,mid)+path('M-15-10H15L0 2Z',d.pale)+flourish(0,1,.41,8),1,-9)+
      dot(10,8,9,deep)+box(8.5,2,3,7,1,milk)+dot(10,12,1.55,milk),
    api:tip(-2,-8,.34,-4)+box(-14,-1,29,16,3,deep)+paws(0,10)+box(-18,13,36,4,2,soft)+
      path('M-8 3L-2 6-8 11-10 9-6 6-10 4ZM0 8H7V11H0Z',milk),
    stop:little(0,-10,.66,0)+box(-14,-5,28,22,8,accent)+box(-5,1,10,10,2,milk)+paws(1,13)
  }
}
export function components(d){
  const {c,palm,soft,accent,little}=d
  const graphics=icons(d)
  const keys=Object.fromEntries(Object.keys(names).map(id=>{
    const drawer=Object.keys(names).indexOf(id)>=7
    return [id,(drawer||id==='emote'?'':place(3,4,c.key()))+place(22,drawer?23:22,graphics[id],drawer&&!d.fall?.83:1)]
  }))
  const nameplate=place(4,4,c.key(176,36,undefined,16.5))+
    portrait(d,27,21,.38,-8,'smile')+palm(21,32,.4)+palm(33,32,.4)+heart(48,16,.39,accent,14)+
    little(158,22,.77,11)+glint(140,27,.46,accent)
  const field=place(4,5,c.key(226,37,undefined,17))+place(206,23,graphics.emote,.86,-2)
  const cap=d.fall?
    tinyBook(82,58,.94,10)+maple(318,54,1.02,-24)+chestnut(328,70,.62,17)+maple(63,27,.47,23,'#ffdf91'):
    tinyCake(81,62,.89,-8)+fruit(319,57,1.23,14)+whipped(331,68,.68,-8)
  const top=cap+glint(124,93,.41,accent)+heart(277,86,.44,accent,14)+glint(106,85,.44,soft)+
    place(13,40,keys.back)+place(109,40,nameplate)+place(345,40,keys.manage)
  const bottom=desk(d)+
    place(9,16,keys.sound)+place(59,15,field)+place(300,16,keys.more)+place(349,16,keys.send)
  return {keys,nameplate,field,top,bottom}
}


// 角饰分别锚在左上、右上、左下和右下，文字增减时跟随各自圆角。
export function corners(d,mine){
  const {fall,flourish,mark,mid,accent,soft}=d
  return mine?
    ['',flourish(-1,2,fall?.39:.44,fall?23:14),heart(3,-3,.32,mid,-19),'']:
    [glint(3,2,.52,accent)+glint(-2,6,.26,soft),'','',mark(-2,-3,fall?.47:.58,fall?14:-13)]
}
export function balloon(shell,tips,w,h){
  const [tl,tr,bl,br]=tips
  return shell.replace('width="100"','width="'+w+'"').replace('height="37"','height="'+h+'"')+
    tl+'<g transform="translate('+w+' 0)">'+tr+'</g><g transform="translate(0 '+h+')">'+bl+
    '</g><g transform="translate('+w+' '+h+')">'+br+'</g>'
}
export function bubbleSet(d,mine){
  return [mine?d.outgoing:d.c.bubble(100,37),corners(d,mine)]
}
export function message(data,mine,lines,width,time,stamp){
  const x=mine?344:14, w=Math.ceil(width)+26, h=(mine?35:37)+23*(lines.length-1)
  const plate=stamp?'<g transform="translate('+(mine?214:183)+' 70) scale(1.02)">'+stamp+'</g>':
    '<g transform="translate('+(mine?328-w:73)+' 4)">'+balloon(...data.skins[+mine],w,h)+
    lines.map((t,i)=>'<text x="13" y="'+((mine?22:23)+23*i)+'" font-family="-apple-system,PingFang SC,sans-serif" font-size="14" fill="#503f38">'+t+'</text>').join('')+'</g>'
  const base=stamp?151:h+22
  const status='<text x="'+(mine?310:75)+'" y="'+base+'" text-anchor="'+(mine?'end':'start')+
    '" font-family="-apple-system,sans-serif" font-size="9" fill="#897b73">'+time+'</text>'+
    (mine?'<path transform="translate(315 '+(base-6)+')" fill="#99857b" d="M0 3L1 2L4 5L9 0L10 1L4 7ZM5 4L6 3L8 5L13 0L14 1L8 7Z"/>':'')
  return {art:'<g transform="translate('+x+' 0)">'+data.avatars[+mine]+'</g>'+plate+status,h:base+13}
}
export function thread(d,poses){
  const skins=[bubbleSet(d,false),bubbleSet(d,true)]
  const data={skins,avatars:[avatar(d,false),avatar(d,true)]}
  let y=4
  const sequence=[0,1,2,-1,3,4,5]
  const [h,m]=d.at.split(':').map(Number)
  const art=sequence.map((j,i)=>{
    const str=d.lines[j]??'', time=h+':'+String(m+Math.floor(i/3)).padStart(2,'0')
    const row=message(data,[0,2,5].includes(i),[str],str.length*14,time,j===-1?poses[d.fall?2:0][1]:'')
    const g=place(0,y,row.art)
    y+=row.h
    return g
  }).join('')
  return {...data,art,h:y}
}
export function design(d){
  const poses=[...stickers(d),...teaTime(d)]
  const {nameplate,field,keys,top,bottom}=components(d)
  const chat=thread(d,poses)
  const back=paper(d)
  const title=serif(201,67,d.nick,18,d.deep)
  const screen=back+top+title+place(0,115,chat.art)+place(0,779,bottom)+
    word(76,822,'写给你…',14,'#9a8580')
  const center=place(201,511,d.hero,1.81,-2)+d.flourish(119,180,.69,-16)+d.mark(279,176,.75,17)
  const wallpaper=back+place(0,779,desk(d))
  const wall=wallpaper+center+serif(201,155,d.english,31,d.deep)+word(201,187,d.name.split('').join('  '),16,d.deep,'middle',600)+
    serif(201,636,d.fall?'A little autumn for you.':'A little extra cream.',17,d.deep)
  const parts=[]
  const add=(file,name,w,h,art,z=4,stamp)=>parts.push({file,name,w,h,art,z,stamp})
  for(const [name,art] of poses)add('表情/'+name,name,164,150,place(82,76,art),4,art)
  for(const [id,art] of Object.entries(keys)){
    const pad=['back','manage','sound','more','confirm','send'].includes(id)?6:0
    add('按键/'+id,names[id],44+pad*2,44+pad*2,place(pad,pad,art),3)
  }
  add('部件/备注条','备注条',196,56,place(6,6,nameplate),3)
  add('部件/输入栏','输入栏',246,58,place(6,6,field),3)
  for(let i=0;i<2;i++){
    const name=i?d.friend:d.actor
    add('部件/'+name,name,44,44,chat.avatars[i],12)
    add('部件/'+(i?'右侧':'左侧'),i?'右气泡':'左气泡',166,56,place(10,9,balloon(...chat.skins[i],146,i?35:37)))
  }
  for(const [name,art] of menu(d))add('茶点/'+name,name,96,96,place(48,54,art),5,place(0,7,art,1.47))
  add('整图/聊天底图','聊天底图',402,874,wallpaper,3)
  add('整图/手机壁纸','手机壁纸',402,874,wall,3)
  add('整图/聊天','聊天',402,874,screen,3)
  return {d,poses,chat,parts,keys,top,bottom,back,screen,nameplate,field}
}
