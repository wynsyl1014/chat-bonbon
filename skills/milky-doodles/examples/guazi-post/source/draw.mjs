/* 瓜子邮局  ·  坐标原点在两眼中间。小挂件、图标各自重新起稿。 */
import { pencil, outline } from '../../../assets/pen.mjs'
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
const root=fileURLToPath(new URL('../', import.meta.url))
const save=(name,data)=>writeFileSync(root+name,data)
const ink='#5D5356', soft='#867572', eye='#54484D', milk='#FFFDF6', pink='#FFB4AC', rose='#FC807A', blush='#FF998C',
      butter='#FFDC84', ochre='#D9914B', sand='#FFEDC8', mint='#BFE5CA', leaf='#7AAB8B', meadow='#EDF6E8', moss='#607F6E', sky='#FCF8EA', cocoa='#CCB09F'
const A='#FFC57F', B='#C9B6AC'
const bodyTag='fill="none" stroke="'+ink+'" stroke-linecap="round" stroke-linejoin="round"'
const gradient='<radialGradient id="cheek" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF929B" stop-opacity=".88"/><stop offset=".55" stop-color="#FFA4A6" stop-opacity=".6"/><stop offset="1" stop-color="#FFAAAD" stop-opacity="0"/></radialGradient>'
const P=(d,f='none',w=2.25,c=ink)=>'<path data-pen="'+w+'" fill="'+f+'" stroke="'+c+'" d="'+d+'"/>'
const F=(d,f)=>'<path stroke="none" fill="'+f+'" d="'+d+'"/>'
const G=(s,attr='')=>'<g '+attr+'>'+s+'</g>'
const T=(x,y,s,k=1,r=0,sy=k)=>G(s,'transform="translate('+x+' '+y+') rotate('+r+') scale('+k+' '+sy+')"')
const X=s=>T(0,0,s,-1,0,1)
const E=(x,y,rx,ry,f,sw=0,c=ink)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+(sw?c:'none')+'" stroke-width="'+sw+'"/>'
const D=(x,y,r,f=ink,sw=0,c)=>E(x,y,r,r,f,sw,c)
const pair=(fn)=>[-1,1].map(fn).join('')
const svg=(content,w,h,z=1,defs='',x=0,y=0)=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w*z}" height="${h*z}" viewBox="${x} ${y} ${w} ${h}" ${bodyTag}><defs>${gradient}${defs}</defs>${pencil(content)}</svg>`
const txt=(x,y,s,size=16,weight=500,color=ink,anchor='middle',spacing=0)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="PingFang SC, sans-serif" font-size="${size}" letter-spacing="${spacing}" font-weight="${weight}" fill="${color}" stroke="none">${s}</text>`
const asset=(file,body,w=128,h=w,x=0,y=0)=>save(file+'.svg',svg(body,w,h,1,'',x,y))
const heart=(f=rose,w=2)=>P('M0 7 C-3 5 -10 1 -9 -4 C-8 -9 -2 -9 0 -5 C3 -10 10 -8 9 -3 Q9 1 0 7 Z',f,w)
const light=(f=butter,w=1.9)=>P('M0 -10 Q1 -2 7 0 Q2 1 0 10 Q-2 2 -7 0 Q-1 -2 0 -10 Z',f,w,'#A78351')
const seed=(f='#9A8781',w=2)=>P('M-1 -14 C5 -12 10 1 7 8 C4 16 -7 14 -8 6 C-9 0 -4 -12 -1 -14 Z',f,w)+P('M-2 -8 C-3 -1 -5 4 -3 8 M2 -5 Q5 4 3 7','none',w*.87,sky)
const envelope=(f=milk,w=2.25)=>P('M-18 -13 Q-5 -14 17 -13 Q21 -13 21 -10 L21 11 Q21 14 17 14 Q0 13 -18 14 Q-21 14 -21 10 L-21 -10 Q-21 -13 -18 -13 Z',f,w)+P('M-20 12 L-7 1 M19 12 L7 1','none',w*.77,soft)+P('M-20 -11 L-3 2 Q0 4 3 2 L20 -11',sky,w*.87)+T(0,3,heart(rose,w*1.27),.67)
const sprout=()=>P('M-1 7 C-1 2 -9 6 -10 -5 C-4 -6 -1 -3 0 1 C1 -6 5 -9 11 -8 Q11 3 1 3 L0 7 Z',mint,1.9,moss)
const flower=()=>P('M-5 -6 C-7 -13 3 -15 4 -7 C10 -13 15 -5 8 0 C15 3 10 11 4 7 C3 15 -6 13 -5 7 C-12 12 -15 3 -9 0 C-15 -6 -9 -11 -5 -6 Z',butter,1.85)+D(-.4,-.1,4.5,'#D69B5C',1.6)
const cap=()=>P('M-16 2 C-23 -4 -18 -10 -12 -11 C-7 -16 6 -16 10 -13 C21 -13 21 -6 15 1 L14 5 Q-2 9 -15 5 Z',mint,2.3)+P('M-16 1 Q-1 4 16 0 L15 6 Q-2 9 -14 6 Z',leaf,2.1)+P('M-13 6 Q2 7 15 5 C28 11 8 13 2 12 Q-7 11 -13 6 Z',mint,2.25)+T(0,-5,seed(butter,3.3),.365,-8)
const berrys=()=>P('M-6 1 Q-4 -7 4 -10 M7 1 Q6 -6 4 -10','none',2.1)+P('M4 -10 Q11 -18 18 -12 Q14 -5 4 -10 Z',mint,1.9)+P('M-3 -1 C-14 -7 -17 10 -7 11 C1 13 4 1 -3 -1 Z',rose,1.9)+P('M7 -2 C16 -3 17 9 10 10 C0 12 -2 0 7 -2 Z',pink,1.9)+D(-9,3,1.4,milk)+D(6,2,1.2,milk)
const ear=(f=A)=>P('M-10 6 C-15 -2 -11 -11 -3 -12 C9 -14 14 -1 9 8 Q1 15 -10 6 Z',f,2.5)+P('M-6 2 C-8 -5 -1 -9 4 -5 Q7 -3 6 3 L-3 7',pink,1.55,soft)
// 脸、肚皮与鼓鼓的腮帮
const faceShape='M-43 -6 C-43 -19 -33 -31 -19 -35 C-8 -39 9 -38 20 -35 C35 -31 42 -19 43 -6 C50 3 52 16 46 25 C43 30 42 30 40 32 C37 43 22 47 1 47 C-21 47 -36 44 -40 34 C-52 25 -52 8 -43 -6 Z'
const blaze='M-10 -36 C-11 -31 -6 -27 -11 -20 C-20 -11 -39 -21 -47 6 C-48 14 -48 25 -37 30 Q-24 35 -22 43 C-12 47 15 47 23 43 Q23 34 39 31 Q51 24 47 6 C41 -20 20 -13 11 -21 C7 -25 11 -33 6 -36 Q1 -37 -10 -36 Z'
const flush=(x,y,k=1)=>T(x,y,E(0,0,13.5,9.8,'url(#cheek)')+P('M-3 1 L-1 -2 M1 1 L3 -2','none',1.1,'#EA868A'),k)
const paw=(r=1)=>P('M-7 6 C-9 1 -7 -7 -2 -8 C5 -10 9 -3 8 4 Q6 9 1 9 Q-5 10 -7 6 Z',milk,2.16)+P('M-2 6 L-2 4 M2 6 L2 4','none',1.3,'#D49A89')
const foot=()=>P('M-9 0 C-6 -6 5 -7 9 0 Q11 5 1 5 Q-10 6 -9 0 Z','#FFE1CB',1.97)+P('M-1 2 L-1 4 M3 2 L3 4','none',1.3,'#D49A89')
function eyes(m,i) {
  const bead=E(0,0,3.55,4.3,eye)+D(-.8,-1.5,1.2,milk)
  const big=P('M-6 0 C-6 -8 6 -9 6 -1 C7 8 -6 9 -6 0 Z',milk,2.1,eye)+P('M-5 1 Q-1 4 5 1 Q3 8 -3 5 Z',eye,1.7,eye)
  const shut=P('M-5 -1 Q0 4 5 -1','none',2.27)
  const happy=P('M-5 1 Q0 -6 5 1','none',2.4)
  const squint=P(i===1?'M4 -4 L-4 0 L4 3':'M-4 -4 L4 0 L-4 3','none',2.27)
  switch(m){
    case 'melt':case 'tears': return big
    case 'question':return big+P(i<0?'M-5 -11 L-1 -12':'M1 -11 L6 -9','none',1.75)
    case 'shut':case 'sleep':return shut
    case 'grin':case 'smile':return happy
    case 'oops':return squint
    case 'wink':return i===1?happy:bead
    case 'gasp':return bead+P(i<0?'M-4 -10 L0 -12':'M0 -11 L4 -10','none',1.75)
    default:return bead
  }
}
function mouth(m){
  const nose=F('M-2.8 2 Q-3 0 0 0 Q3 0 2.9 2 Q0 6 -2.8 2 Z',eye)
  let smile=P('M-5 5 Q-3 8 0 4 Q2 8 5 5 M0 3 L0 4','none',1.88)
  if(m==='gasp'||m==='question') smile=E(.3,8,2.5,2.8,pink,1.75)
  if(['grin','wink','oops','tears'].includes(m)) smile=P('M-4 5 Q-2 5 0 4 Q2 5 4 5 C3 13 -2 14 -4 5 Z',pink,1.95)
  if(m==='sleep') smile=P('M-3 5 Q0 7 3 5','none',1.86)
  return nose+smile
}
function buddy(c=A,m='dot',props={}) {
  const {dx=0,dy=0,feet=true,hat=true,brow=true}=props
  const face=pair(i=>flush(i*29,8,.93))+pair(i=>T(18*i,0,eyes(m,i)))+mouth(m)
  return T(-31,-30,ear(c),1.10,-25)+T(31,-29,ear(c),1.08,19)+F(faceShape,c)+F(blaze,milk)+P(faceShape,'none',2.5)+
  (brow?pair(i=>T(i*33,-9,P('M-3 -1 L-5 4 M2 -1 L0 2','none',1.72,c),1,i*15)):'')+
  T(dx,dy,face)+(feet?T(-24,44,foot(),.93,-8)+T(23,44,foot(),.93,5):'')+
  (!hat?'':c===A?T(-9,-37,cap(),.97,-13):T(17,-33,berrys(),.97,8))
}
const hold=(obj,dist=18,y=25)=>obj+T(-dist,y,paw(),1,43)+T(dist+1,y-1,paw(),1,-51)
const marks=(c=ochre)=>P('M-6 4 L-14 0 M-2 -1 L-5 -10 M4 -3 L7 -10','none',2.4,c)
const question=()=>P('M-9 -6 C-11 -17 6 -20 8 -9 C9 0 -3 0 -2 8','none',3)+D(-2,15,2.15)
const tick=()=>P('M0 -12 L-1 2','none',3.6)+D(-1,10,2.32)
const ham1=()=>T(63,66,buddy()+hold(T(1,27,envelope(),1.06,-4),21),1,-5)+T(15,24,light(),.83,-9)+T(107,18,heart(pink),.75,18)
const ham2=()=>T(62,66,buddy(B,'shut')+hold(T(2,23,seed(),1.21,11),11,26),1,6)+T(12,22,heart(),.79,-17)+T(105,110,seed(),.75,51)+T(110,58,P('M0 0 L8 -4 M2 5 L9 4','none',1.85))
const ham3=()=>T(59,69,buddy(A,'question',{dx:2})+T(-18,28,paw(),1.06,-23)+T(7,21,paw(),1.08,21),.98,12)+T(110,25,question(),1,14)
const ham4=()=>T(62,66,buddy(B,'grin')+hold(T(2,29,heart(),2.08,-7),20,27),1,-8)+T(21,19,heart(pink),.78,-18)+T(41,11,heart(),.6,8)+T(109,36,heart(pink),.58,19)
const deck=(arr,w=128,h=128,cols=4)=>svg(F('M0 0 L'+w*cols+' 0 L'+w*cols+' '+h*Math.ceil(arr.length/cols)+' L0 '+h*Math.ceil(arr.length/cols)+' Z',meadow)+arr.map((b,i)=>T(i%cols*w,Math.floor(i/cols)*h,b)).join(''),w*cols,h*Math.ceil(arr.length/cols),2)
const ham5=()=>{ // 眼泪漫过小爪
 const puddle=P('M-30 41 C-49 39 -53 49 -40 51 C-24 54 3 54 34 52 C55 51 51 40 30 40 Z','#CFEAEB',1.9,'#7FAEB7')
 const stream=P('M-24 3 C-25 17 -37 30 -35 44 Q-31 49 -19 46 C-21 29 -15 22 -13 3 Q-18 6 -24 3 Z','#C3E8EE',1.75,'#7FAEB7')+P('M-20 10 L-23 19 M-25 25 L-26 28','none',2.4,milk)
 return T(64,65,buddy(A,'tears',{feet:false})+puddle+stream+X(stream)+T(-9,30,paw(),1.19,17)+T(10,30,paw(),1.19,-16),1,0)+T(107,18,marks('#88AFB5'),.98,53)
}
const ham6=()=> { // 贴着信睡
 const bottom='M-45 0 Q-44 -26 -14 -28 C4 -32 27 -23 34 -13 C45 -8 46 1 45 7 C45 17 35 20 18 20 Q-10 21 -33 19 C-48 16 -53 7 -45 0 Z'
 const sleep=T(-35,-17,ear(B),.94,-22)+T(16,-22,ear(B),.98,9)+F(bottom,B)+F('M-45 0 C-31 -12 -14 -1 -10 -28 L-1 -28 C3 -8 29 -16 29 14 Q5 25 -39 17 Q-53 10 -45 0 Z',milk)+P(bottom,'none',2.45)+
 T(7,-26,berrys(),.79,-6)+T(-12,1,flush(-21,6,.79)+flush(21,6,.81)+pair(i=>T(i*13.6,0,eyes('sleep',i),.86))+mouth('sleep'),1,2)
 const zz=P('M-7 -7 L7 -7 L-6 7 L7 7','none',2.7,moss)
 return T(64,79,T(-5,20,envelope(sky,1.4),1.73,4,1.05)+T(36,0,foot(),1,80)+sleep+T(-33,18,paw(),1.06,-44)+T(8,16,paw(),1.12,57),1.07,-3)+T(78,28,zz,.57,-14)+T(99,17,zz,.82,12)
}
const ham7=()=>{ // 送信的路上
 const whoosh=P('M-8 -8 L7 -8 M-14 0 L0 0 M-5 8 L8 8','none',2.4,soft)
 const silhouette='M-42 3 C-43 -25 -29 -38 2 -38 Q32 -38 39 -10 Q41 -5 45 -2 C56 14 48 31 29 35 C10 39 -13 37 -33 28 Q-49 23 -42 3 Z'
 const courier=T(24,-30,ear(A),.94,10)+T(-25,-31,ear(A),1.08,-14)+F(silhouette,A)+F('M14 -35 C12 -11 -21 -21 -23 13 Q-34 29 -12 34 Q42 43 48 18 Q52 -5 31 -13 Q21 -16 20 -35 Z',milk)+P(silhouette,'none',2.48)+
 T(6,-38,cap(),1,9)+T(17,-3,flush(-23,8,.91)+flush(23,8,.82)+T(-14,0,eyes('wink',-1))+T(15,0,eyes('wink',1))+mouth('wink'))+
 P('M-41 -4 Q-16 4 -4 29 L-13 31 Q-29 11 -43 2 Z',ochre)+T(-6,18,paw(),1.1,-48)+T(37,22,paw(),1.1,27)+T(-37,18,envelope(butter,2.49),.96,-17)
 return T(64,68,T(-45,5,foot(),1.08,53)+T(-19,34,foot(),1.15,30)+T(19,37,foot(),1.12,-26)+courier,.95,10)+T(21,44,whoosh,.84,0)+T(18,96,whoosh,.68,-7)+T(113,36,marks(),.77,73)
}
const flag=()=>P('M0 2 L0 -26 Q11 -28 19 -26 L19 -14 Q12 -12 5 -14 L5 3 Z',rose,2)
const box=()=>P('M-10 45 L-10 8 L1 8 L1 45 Z','#D9AB7E')+P('M-24 15 L-24 -6 Q-24 -24 -10 -24 L12 -24 Q24 -23 24 -6 L24 14 Z',mint)+P('M-4 14 L-4 -9 Q-3 -23 10 -24 Q24 -23 24 -9 L24 14 Z',leaf)+P('M1 -5 L19 -5 L19 -10 Q11 -11 1 -10 Z',ink,1.7)+T(-17,0,flag(),.86,-7)+D(-15,1,2.4,butter,1.48)+T(10,5,heart(sky,2.26),.5)
const ham8=()=>{ // 背对镜头，踮脚够信箱
 const back='M-39 0 C-39 -30 -18 -37 1 -37 C23 -37 37 -22 37 -3 C49 25 36 40 1 40 C-38 40 -49 28 -39 0 Z'
 const sesame=T(-23,-30,ear(B),1,-17)+T(22,-29,ear(B),1,14)+F(back,B)+F('M-36 -3 Q-38 8 -29 17 C-20 25 -4 11 2 16 Q13 20 30 11 L37 -1 C47 27 30 42 1 39 Q-47 41 -36 -3 Z',milk)+P(back,'none',2.48)+T(20,-35,berrys(),1,-5)+
 P('M-7 -32 L-8 -22 M-1 -32 L0 -26 M6 -31 L8 -24','none',2.05,'#AE8D7C')+P('M-9 22 C-1 15 9 21 7 26 Q4 34 -7 31 Q-13 28 -9 22 Z',milk,2.17)+T(33,11,paw(),.96,-24)
 return T(91,62,box(),1.11,-1)+T(107,16,marks(),.7,42)+T(46,80,T(-18,39,foot())+T(19,39,foot())+sesame,.87,6)+T(16,112,sprout(),.75,-13)
}
const ham9=()=>{ // 在脸颊找到信
 const note=T(31,19,envelope(),.84,-32)
 return T(62,67,buddy(A,'gasp',{dx:-3})+note+T(21,31,paw(),1.1,27)+T(-17,23,paw(),1.07,-34),.98,-7)+T(104,16,tick(),.95,12)+T(115,22,tick(),.72,28)+T(9,89,light(),.66,-15)
}
const ham10=()=>{ // 拆信
 const paper=P('M-23 11 Q-7 9 2 12 Q12 9 24 10 L24 36 L-23 35 Z',sky,2.04)+P('M0 15 L0 31','none',1.6,'#CCA37F')+T(11,20,heart(pink),.58,-5)+P('M-17 17 L-6 17 M-17 22 L-10 22 M-16 27 L-7 27','none',1.6,'#D8B288')
 return T(62,67,buddy(B,'melt',{dy:-3})+hold(T(0,3,paper,1.06,4),25,27),.99,4)+T(18,16,heart(),.86,-21)+T(33,9,heart(pink),.54,13)+T(117,34,light(),.68,4)
}
const plane=(w=2.27)=>P('M-23 -3 Q0 -10 24 -15 Q19 1 12 18 Q2 10 -6 6 L-12 14 L-12 3 Z',mint,w)+P('M-11 13 L-5 5 L22 -14 L-12 3 Z',leaf,w*.88)+T(8,5,heart(rose,w*1.21),.51,-18)
const ham11=()=>{ // 要起飞了
 const glide=T(64,79,buddy(A,'grin',{feet:false})+T(-28,40,foot())+T(21,40,foot())+T(-41,12,paw(),1.08,-37)+T(43,12,paw(),1.13,36),.85,-9)
 return glide+T(87,19,plane(),.88,-4)+P('M42 23 L52 18 M57 26 L64 23 M103 42 L112 37','none',1.97,moss)+T(15,47,light(),.68,-19)
}
const ham12=()=>{
 const mini=(c,r)=>T(0,0,buddy(c,'smile')+hold('',17,25),.635,r)
 return T(37,75,mini(A,10))+T(89,79,mini(B,-13))+T(65,20,heart(),1.25,3)+T(86,14,heart(pink),.71,19)+T(11,31,light(),.67,-12)
}
const stickers=[ham1,ham2,ham3,ham4,ham5,ham6,ham7,ham8,ham9,ham10,ham11,ham12].map(f=>f())
const names=['有你的信','嗑嗑','咦','给你','哇啊','晚安','在路上','等信','找到了','读到了','起飞','贴贴']
// 微型贴花重画为 29 × 23，轮廓收在气泡上沿
function peek(side){
 const a=side==='A', c=a?A:B
 const d='M-12.7 3.5 C-13 1 -11 -2 -10 -4 C-8 -8 -6 -9 0 -9 C6 -9 10 -6 11 -2 Q14 2 12.3 4 Q9.5 5 0 5 Q-10 5 -12.7 3.5 Z'
 const e=P('M-3 2 C-5 -1 -2 -5 1 -3 Q5 -2 2 3 Z',c,1.19)+D(-.3,-.8,1.6,pink)
 const eyelet=a?E(0,0,.98,1.26,eye):P('M-1.55 .2 Q-.15 -2.1 1.57 .2','none',1.29)
 const hair=a?
  P('M-4.4 1 Q-7 -3 -2 -3.5 Q6 -5 4 1 Z',mint,1.16)+P('M-4 .5 Q1 1 4 0 L6 1 Q3 3 -4 1.9 Z',leaf,1.05)+D(.3,-1.47,.8,butter):
  P('M-2 1 Q-.4 -3 3 -3 M1 -2 L2 1','none',1.12,moss)+D(-2,1,1.8,rose,.96)+D(1.8,1,1.6,pink,.96)
 const mittens=pair(i=>T(i*7.9,5.15,P('M-2.8 0 Q-2.4 -3.1 .2 -2.9 Q3.1 -2.2 2.55 .4 C2 4 -3.2 3.3 -2.8 0 Z',milk,1.26),1,-i*10))
 return pair(i=>T(i*8.2,-6.64,e,1,i*20))+F(d,c)+F('M-1 -8.64 C0 -2.6 -10 -4 -12 1 L-12 3 Q-4 5 12 3 Q12 -2 5 -4 L2 -8 Z',milk)+P(d,'none',1.29)+
 pair(i=>E(i*8,1.35,3.5,2.37,'url(#cheek)')+T(i*4.95,-.2,eyelet))+
 D(0,.41,.7,eye)+P('M-1.6 1.65 Q-.83 2.36 .1 1.27 Q.91 2.37 1.71 1.55','none',.93)+
 (a?T(-2.4,-8.7,hair,1,-13):T(4.2,-8.3,hair,1,7))+mittens
}
const tinyMail=(color=sand)=>P('M-7 -5 Q-1 -5.6 7 -5 Q8 -5 8 -4 L8 4 Q8 5 7 5 L-6.5 5.5 Q-8 5.5 -8 4 L-8 -3.7 Q-8 -5 -7 -5 Z',color,1.23)+P('M-7.6 -4 L0 1 L7.8 -4.1','none',1.12)+T(0,1.8,heart(rose,2.94),.28)
const tinyFlower=()=>P('M-3 3 Q-4 10 -11 7 Q-9 1 -3 3 Z',mint,1.21,moss)+T(1,-1,P('M-2 -3 C-3 -7 2 -8 2.3 -3 C6 -6 8 -.8 4 0 C8 2 4 7 2 3 C2 8 -3 7 -2.4 3 C-5 6 -8 1 -4 .1 C-8 -3 -5 -5 -2 -3 Z',butter,1.18)+D(.1,.1,2.24,'#D19969',1.04))
const top=(s,w)=>T(s==='A'?18:w-18,-5,peek(s))
const bottom=(s,w,h)=>s==='A'?T(w-2,h-3,tinyMail(),1.02,-14):T(2,h-3,tinyFlower(),1.06,-8)
const bubbles={ A:milk,B:'#FFEBCA' }
const bubble=(s,w,h)=>outline(w,h,s,bubbles[s],soft)+top(s,w)+bottom(s,w,h)
const rim=(f=sky,w=1.55)=>P('M-14 -2 Q-15 -10 -7 -12 C-4 -16 4 -16 7 -12 Q15 -11 14 -4 Q18 2 14 6 Q14 13 6 13 Q1 17 -5 14 Q-13 15 -14 7 Q-18 2 -14 -2 Z',f,w,soft)
const arrow=()=>P('M-1 -6 L-8 0 L-1 6 M-8 0 Q-1 -1 7 1','none',2.38)
const dots=()=>D(-6,0,1.84)+D(0,-.2,1.88)+D(6,0,1.86)
const plus=()=>P('M0 -7 Q-.66 -4 .2 7 M-7 0 Q-2 -.6 7 -.22','none',2.38)
const mic=()=>P('M-7 -9 C-7 -18 7 -18 7 -9 L7 0 C7 10 -7 10 -7 0 Z',mint,1.78)+
 P('M-12 -2 C-12 15 12 15 12 -2 M0 11 L0 15 M-5 15 L5 15','none',1.98)+T(.1,-4,heart(pink,2.89),.48,-9)+
 P('M10 -8 L14 -11 M11 -5 L15 -6','none',1.44,ochre)
const smile=()=>P('M-11 -3 C-16 -8 -10 -15 -5 -10 Q1 -12 5 -10 C10 -15 16 -8 11 -4 C16 6 10 11 0 11 C-11 11 -15 5 -11 -3 Z',sand,1.65)+pair(i=>D(i*4.96,-1.48,1.3))+P('M-4 2 C-2 6 2 6 4 2','none',1.68)+pair(i=>E(i*7,2.2,1.86,1.24,pink))
const send=()=>T(1,-1,plane(2.36),.69,-8)+P('M-15 6 L-10 4 M-12 12 L-9 9','none',1.65,soft)
const icon={
  back:rim(sand)+arrow()+T(10,-11,T(0,0,sprout(),.52,14)),
  more:rim(sand)+dots()+T(-11,-11,heart(pink,2.65),.51,-16),
  plus:rim(mint)+plus()+T(12,-12,tinyFlower(),.86,4),
  mic:mic(),
  smile:smile(),
  quote:pair(i=>T(i*7.5,-1,P('M-3 10 Q3 6 4 -1','none',1.94)+T(0,-3,seed(i===1?leaf:'#A58879',3.15),.57,-28))),
  send:send()
}
const dash=(d,w,color,l='3 5')=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+w+'" stroke-dasharray="'+l+'"/>'
function nameplate(label='瓜子邮局') {
 const tag=P('M-63 -17 C-46 -19 24 -16 60 -18 Q69 -18 69 -9 L69 11 Q69 19 58 18 Q16 17 -60 18 Q-70 18 -69 8 L-69 -9 Q-69 -17 -63 -17 Z','#D9EED7',1.5,'#7FA78E')+
 dash('M-57 -13 L58 -13 Q64 -13 64 -8 L64 8 Q64 13 58 13 L-58 13 Q-65 13 -65 8 L-65 -8 Q-65 -13 -57 -13 Z',1.75,milk,'4 4')
 return tag+T(-60,-2,seed(),.74,-25)+T(63,1,tinyMail(milk),1.27,13)+
 T(-49,3,light(),.45,8)+T(49,-5,heart(pink,3),.43,-17)+txt(1,6,label,17,600,ink,'middle',2)
}
const rect=(w,h,f,x=0,y=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" stroke="none"/>'
const fade=(s,opacity)=>G(s,'opacity="'+opacity+'"')
const confetti=(w,h)=> {
 let output=''
 for(let j=0;j<=Math.ceil(h/32);j++)for(let i=0;i<Math.ceil(w/49);i++) {
   const x=13+i*49+24*(j%2)
   output+=T(x,j*31+11,(i+j)%2===1?F('M0 3 C-1 2 -5 -1 -3 -2 Q-2 -4 0 -2 Q2 -4 3 -2 Q4 0 0 3 Z','#EFD7C5'):F('M0 3 Q-1 0 -3 0 Q-1 -1 0 -3 Q1 0 3 0 Q0 1 0 3 Z','#CEDFCC'))
 }
 return output
}
const blade=(c=leaf)=>P('M-5 0 L-8 -4 M-1 -1 L0 -7 M4 0 L8 -4','none',1.6,c)
const dotted=(d,c='#97B399')=>dash(d,1.6,c,'2.2 5.2')
const bigFlower=(stem=29)=>P('M0 1 Q1 16 0 '+stem,'none',2.33,moss)+P('M0 24 Q-12 25 -13 13 Q-3 12 0 24 Z M1 19 Q1 7 12 9 Q11 19 1 19 Z',mint,1.81,moss)+flower()
function landscape() {
 const greenBack=F('M-2 -42 C40 -60 70 -51 96 -45 Q152 -29 202 -37 C299 -56 318 -64 392 -48 L392 2 L-2 2 Z','#D6EBCF')
 const front='M-3 -28 C46 -47 77 -26 120 -30 C170 -35 178 -23 219 -20 Q266 -18 310 -31 C331 -35 368 -31 392 -22'
 const green=F(front+' L392 2 L-3 2 Z','#C7E3C1')+P(front,'none',1.43,'#A6CCA7')
 const trail=dotted('M47 -62 C91 -99 133 -97 120 -76 C109 -60 75 -75 112 -83 C156 -94 153 -50 194 -73')
 const waiting=T(326,-53,buddy(B,'smile',{feet:false,dx:-2})+T(-20,23,paw(),1.08,-17)+T(8,26,paw(),1.07,23),.76,11)
 return greenBack+T(29,-62,bigFlower(41),1.05,-8)+T(54,-44,bigFlower(),.67,10)+T(10,-38,sprout(),.82,-14)+
 trail+T(211,-85,plane(),.68,-9)+T(254,-57,box(),1.03,-4)+waiting+green+
 T(37,-10,blade(),.85,5)+T(82,-22,seed(),.68,-51)+T(98,-16,seed(),.63,40)+T(140,-8,blade(),.78,5)+
 T(172,-32,light(),.55,4)+T(206,-12,sprout(),.81,-5)+T(270,-20,blade(),.76,-5)+
 T(307,-11,tinyFlower(),.91,6)+T(351,-18,blade(),.87,2)+T(378,-36,sprout(),.99,5)+T(374,-94,heart(pink),.66,12)
}
const scenery=()=>{
 const little=[ [22,27,.48,17,sprout()], [92,38,.41,-16,light()], [260,36,.51,14,blade()], [366,106,.54,-26,sprout()], [260,108,.53,31,seed()], [52,164,.44,-8,light()], [109,179,.53,-28,sprout()], [354,260,.46,14,seed()], [323,282,.48,-15,light()], [248,255,.49,24,sprout()], [18,312,.48,-21,blade()], [112,357,.48,9,light()], [302,415,.52,-17,sprout()], [216,449,.47,-13,seed()], [349,480,.47,10,light()], [175,516,.53,-27,sprout()], [234,540,.39,18,light()], [25,573,.58,17,seed()] ]
 const details=little.map(([x,y,k,r,f])=>T(x,y,f,k,r)).join('')+[[62,43],[27,141],[136,144],[214,128],[305,67],[355,22],[195,193],[269,204],[327,231],[63,292],[98,322],[292,304],[170,373],[352,390],[261,419],[172,447],[303,504],[199,566]].map(([x,y],i)=>D(x,y,i%2?2:1.63,i%2?'#A7B791':'#D2AB65')).join('')
 const letter=dotted('M279 78 C299 74 326 44 302 42 C280 41 308 85 329 64')+T(342,55,tinyMail(sky),.99,23)
 const kernel=T(266,471,seed(),.67,-20)+T(280,477,seed(),.59,34)+T(256,455,light(),.35,4)
 return fade(details,.25)+fade(letter+kernel,.34)
}
const W=390,H=844,navH=78,wallH=678,footerH=88
const wallpaper=()=>rect(W,wallH,meadow)+scenery()+T(0,wallH,landscape())
const nav=(w=W)=>rect(w,navH,milk)+confetti(w,navH)+T(w/2,40,nameplate())+T(32,40,icon.back)+T(w-32,40,icon.more)
const footbar=(w=W)=>rect(w,footerH,milk)+confetti(w,footerH)+T(30,39,icon.mic)+T(55,18,outline(w-160,42,'A',milk,soft)+txt(15,27,'写封信…',15,400,'#A58F86','start')+T(w-181,21,icon.smile,.94))+T(w-78,39,icon.plus)+T(w-30,39,icon.send,1.03)
const messages=[
 {x:21,y:148,side:'A',lines:['今天的信收到了吗？']},
 {x:323,y:224,side:'B',lines:['没']},
 {x:21,y:300,side:'A',lines:['奇怪，我出门的时候','明明带上了呀……']},
 {x:195,y:398,side:'B',lines:['摸摸你的左边脸颊？']},
 {x:15,y:455,sticker:8},
 {x:21,y:588,side:'A',lines:['啊，找到了！']}
]
const conversation=()=>messages.map(({x,y,side,lines,sticker})=>{
 if(sticker!==undefined)return T(x,y,stickers[sticker],.89)
 const w=Math.max(...lines.map(v=>v.length))*16+30,h=43+22*(lines.length-1)
 return T(side==='B'?369-w:x,y,bubble(side,w,h)+lines.map((s,i)=>txt(15,27+i*22,s,16,400,eye,'start')).join(''))
}).join('')
const chat=()=>nav()+T(0,navH,wallpaper())+txt(195,111,'今天   16:27',12,400,'#788A73')+conversation()+T(0,navH+wallH,footbar())
const plate=()=>{
 const w=744,h=768
 const row=(i)=>T(83+186*(i%4),90+141*Math.floor(i/4),stickers[i],1)
 const poses=stickers.map((v,i)=>row(i)).join('')
 const navset=T(51,41,icon.back,1.38)+T(w/2,41,nameplate(),1.39)+T(w-51,41,icon.more,1.38)
 const mini=(x,y,side,copy)=>T(x,y,bubble(side,191,44)+txt(95.5,28,copy,16,500),1.41)
 const sample=mini(45,581,'A','栗子小邮差')+mini(430,581,'B','芝麻在等信')+
 T(371,609,seed(),.89,-28)+T(388,621,seed(),.55,42)
 const buttons=['mic','plus','send','quote','smile'].map((k,i)=>T(76+i*148,715,icon[k],1.56)).join('')
 return rect(w,h,milk)+confetti(w,h)+rect(w,582,meadow,0,81)+navset+
 T(-54,0,poses)+dotted('M38 529 L706 529')+sample+buttons
}
/* width 和 height 是含内边距的正文框尺寸，实际 SVG 左、上各保留 12 和 20 点给外部图案。 */
export function bubbleSVG(width,height,side='A'){
 return svg(bubble(side,width,height),width+24,height+31,1,'',-12,-20)
}
export function render(){
 save('chat-preview.svg',svg(chat(),W,H,3))
 save('theme-sheet.svg',svg(plate(),744,768,2))
 save('wallpaper/meadow.svg',svg(wallpaper(),W,wallH,3))
 asset('wallpaper/post-office',landscape(),390,115,0,-115)
 asset('wallpaper/confetti',rect(W,78,milk)+confetti(W,78),W,78)
 asset('chat/title',nameplate(),154,44,-77,-22)
 asset('chat/title-blank',nameplate(''),154,44,-77,-22)
 asset('chat/header',nav(),W,navH)
 asset('chat/composer',footbar(),W,footerH)
 asset('chat/input',outline(230,42,'A',milk,soft),236,48,-3,-3)
 for(let side of ['A','B']){
   asset('chat/'+side+'-top',peek(side),32,28,-16,-16)
   asset('chat/'+side+'-corner',side==='A'?T(0,0,tinyMail(),1.02,-14):T(0,0,tinyFlower(),1.06,-8),28,26,-14,-13)
   save('chat/'+side+'-short.svg',bubbleSVG(46,43,side))
   save('chat/'+side+'-long.svg',bubbleSVG(174,65,side))
   asset('chat/'+side+'-plain',outline(174,43,side,bubbles[side],soft),180,49,-3,-3)
 }
 for(const [key,art] of Object.entries(icon)) asset('icons/'+key,art,44,44,-22,-22)
 stickers.forEach((art,i)=>save('stickers/'+String(i+1).padStart(2,'0')+'-'+names[i]+'.svg',svg(art,128,128,3)))
}
