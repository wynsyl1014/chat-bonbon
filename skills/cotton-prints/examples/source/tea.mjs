import {path,place,box,dot,oval,heart,glint,fruit,flower,whipped,milk,rose,honey,bow,chestnut,maple} from './studio.mjs'
import {tail} from '../../references/five/friends.mjs'
const leaf='#85b395',pale='#d6e8d1',berry='#d6637a',blush='#f4b5c6'
const honeycomb='#e8ad65',coffee='#7d432e',toffee='#b87542'
const sprig=(x,y,s=1,r=0)=>place(x,y,path('M0 0Q-12 1-15-9Q-5-10 0-2Q0-15 11-16Q13-4 0 0Z',leaf),s,r)
const saucer=f=>oval(0,21,37,7,f)+oval(0,19,37,6,milk)
const steam=(x,y,s=1)=>place(x,y,path('M0 0C9-7-11-14 3-25C-3-16 14-9 0 0Z','#fffaf0'),s)
const straw=(x,y,s,r,ink)=>place(x,y,box(-2,-23,5,33,1,ink)+[-17,-9,-1].map(n=>box(-2,n,5,3,0,milk)).join(''),s,r)
const glass=(tea)=>path('M-21-18H21L16 24Q0 30-16 24Z',tea?'#d09764':'#d78e9e')+
  path('M-18-17H18L14 21Q0 25-14 21Z',tea?'#f5d6aa':'#ffdbde')+
  path('M-16 1Q-13-3-6 0T6 0Q14-5 16-3L14 20Q0 25-14 20Z',tea?'#e8ae71':'#f2aabb')+
  path('M-16-14H-13L-11 10Q-12 12-14 10Z',milk,.86)
const parfait=box(-4,6,8,20,2,'#98c6b8')+oval(0,26,17,3.7,'#a3cfc1')+
  path('M-24-11H24Q20 16 0 17Q-20 16-24-11Z','#f0a5b5')+
  path('M-22-7Q-1 0 22-7L19 1Q4 9-19 1Z',milk)+
  dot(-10,-11,12,pale)+dot(10,-11,12,blush)+whipped(0,-19,1,-9)+sprig(9,-21,.79,22)+fruit(2,-27,.77,14)+
  box(-26,-11,52,5,2.5,'#b4d8ca')+flower(0,4,.69,'#fffaf4','#edbf73')
const soda=straw(10,-18,1,17,'#80aa97')+glass(false)+
  box(-23,-21,46,7,3,'#9fc7b6')+dot(-4,-24,10,milk)+fruit(-15,-23,.83,-36)+
  [-8,6,-2,9,-8].map((x,i)=>dot(x,-8+6*i,1.2+i%2,'#fff7f7')).join('')+
  fruit(1,7,.77,12)+dot(22,-31,2.9,'#abd8cc')+dot(28,-25,1.7,'#aad1be')
const macaroon=(x,y,r,c,f)=>place(x,y,box(-21,-11,42,22,10,c)+box(-21,-3,42,6,3,f)+
  box(-20,-6,40,3,1,c)+oval(-8,-7,5,1.35,milk,-8),1,r)
const stack=saucer('#c1d9c3')+macaroon(-3,11,-4,'#9bc1a7',milk)+macaroon(2,-6,9,'#ed9db0',milk)+
  macaroon(-4,-22,-9,'#ebbc7f',milk)+fruit(22,15,.89,24)+sprig(14,-25,.7,50)
const milkBottle=path('M-10-23H10V-16Q18-12 18-6V21Q18 27 11 27H-10Q-18 27-18 21V-6Q-18-11-10-16Z','#a8cbb9')+
  path('M-8-21H8V-15Q17-9 15-6V20Q15 24 10 24H-11Q-15 24-15 20V-6Q-15-11-8-15Z',milk)+
  box(-15,-6,30,29,4,'#f4c3d1')+box(-13,-27,26,8,2,rose)+
  dot(0,8,11,milk)+fruit(0,8,.7,-12)+bow(10,-16,.63,18,'#82b89d','#679681')
const montBlanc=saucer('#bc9a80')+box(-25,6,50,15,6,toffee)+box(-25,9,50,5,1,'#ffe7ba')+
  path('M-23 8Q-18-20 0-20T23 8Z','#a5653f')+
  [0,1,2,3].map((n)=>box(-26+n*4,2-7*n,52-n*8,5.7,3,n%2?'#e6ab6a':'#eeb97f')).join('')+
  whipped(0,-19,.79,-8)+chestnut(3,-27,.82,9)+maple(-14,-17,.46,-24,'#b76035')
const latte=saucer('#b58a67')+dot(25,2,13,'#b96a35')+dot(25,2,8,'#fff1d6')+
  path('M-28-11H23Q25 22 0 22H-5Q-29 22-28-11Z','#bc6841')+
  oval(-2,-11,26,8,'#ffe5bf')+oval(-2,-11,22,5.7,coffee)+
  place(-2,-11,'<g transform="scale(1.45 .58)">'+heart(0,0,.72,milk,-7)+'</g>')+
  maple(-3,6,.59,16,'#ffdc9b')+steam(-9,-20,.76)+steam(4,-20,.53)
const boba=straw(5,-21,.97,16,coffee)+glass(true)+box(-23,-21,46,7,3,coffee)+
  box(-22,-15,44,5,2,honey)+
  [[-10,17],[0,19],[10,16],[-5,11],[5,10],[-11,6],[10,4]].map(([x,y])=>dot(x,y,3.68,coffee)+dot(x-1,y-1,1,'#d28e60')).join('')+
  heart(0,-3,.75,milk,4)
const toast=saucer('#ae795a')+[0,1,2].map(n=>place(n%2?2:-1,12-9*n,
  box(-27,-5,54,11,5,'#ab6636')+oval(0,-4,27,7,'#efb35c')+oval(0,-6,24,4,'#ffdc93'))).join('')+
  path('M-24-11Q-6-19 19-14Q25-8 13-7L9 6Q7 11 4 5V-5H-9L-11 1Q-14 5-16-6Q-23-6-24-11Z','#af5b2c')+
  place(0,-14,box(-9,-4,18,9,2,'#ffed96'),1,-12)+maple(18,-23,.66,23,'#c86a35')
export const menu=d=>d.fall?
  [['栗子蒙布朗',montBlanc],['枫糖拿铁',latte],['黑糖珍珠奶茶',boba],['枫糖松饼',toast]]:
  [['草莓芭菲',parfait],['草莓冰淇淋苏打',soda],['马卡龙',stack],['草莓牛乳',milkBottle]]

export function teaTime(d){
  const {face,fall,palm,feet,torso,mid,accent}=d
  const [[a,A],[b,B],[c,C],[e,E]]=menu(d)
  const plume=fall?place(-3,1,tail,.86,-7):''
  const shine=glint(-59,-17,.72,mid)+glint(-51,-27,.4,accent)
  const serve=plume+torso+feet+face(-10,-10,.94,-10,'smile')+
    place(23,23,A,1,4)+palm(3,25,.93)+palm(38,23,.98)+shine
  const drink=plume+torso+feet+face(-13,-10,.91,-7,'sleep')+place(25,27,B,.97,fall?-8:6)+
    palm(3,26)+palm(40,23)+heart(-53,-1,.72,mid)
  const stash=plume+torso+feet+face(7,-16,.84,10,'open')+place(-22,30,C,.94,fall?-9:-7)+
    palm(-37,24,.93)+palm(-4,19)+glint(50,-35,.64,accent)+heart(56,-47,.54,mid)
  const bite=plume+torso+feet+face(-4,-13,fall?.97:.89,8,'smile')+place(-3,fall?27:30,E,fall?1.07:.99,3)+
    palm(-27,25)+palm(22,28)+heart(-55,-9,.75,mid,-8)+heart(-47,-21,.41,mid,4)
  return [[a,serve],[b,drink],[c,stash],[e,bite]]
}
