import {path,place,box,dot,oval,heart,glint,fruit,flower,whipped,milk,rose,bow} from './studio.mjs'
const leaf='#85b395',pale='#d6e8d1',berry='#d6637a',blush='#f4b5c6'
const sprig=(x,y,s=1,r=0)=>place(x,y,path('M0 0Q-12 1-15-9Q-5-10 0-2Q0-15 11-16Q13-4 0 0Z',leaf),s,r)
const saucer=f=>oval(0,21,37,7,f)+oval(0,19,37,6,milk)
const straw=(x,y,s,r,ink)=>place(x,y,box(-2,-23,5,33,1,ink)+[-17,-9,-1].map(n=>box(-2,n,5,3,0,milk)).join(''),s,r)
const glass=()=>path('M-21-18H21L16 24Q0 30-16 24Z','#d78e9e')+
  path('M-18-17H18L14 21Q0 25-14 21Z','#ffdbde')+
  path('M-16 1Q-13-3-6 0T6 0Q14-5 16-3L14 20Q0 25-14 20Z','#f2aabb')+
  path('M-16-14H-13L-11 10Q-12 12-14 10Z',milk,.86)
const parfait=box(-4,6,8,20,2,'#98c6b8')+oval(0,26,17,3.7,'#a3cfc1')+
  path('M-24-11H24Q20 16 0 17Q-20 16-24-11Z','#f0a5b5')+
  path('M-22-7Q-1 0 22-7L19 1Q4 9-19 1Z',milk)+
  dot(-10,-11,12,pale)+dot(10,-11,12,blush)+whipped(0,-19,1,-9)+sprig(9,-21,.79,22)+fruit(2,-27,.77,14)+
  box(-26,-11,52,5,2.5,'#b4d8ca')+flower(0,4,.69,'#fffaf4','#edbf73')
const soda=straw(10,-18,1,17,'#80aa97')+glass()+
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
export const menu=()=>[['草莓芭菲',parfait],['草莓冰淇淋苏打',soda],['马卡龙',stack],['草莓牛乳',milkBottle]]

export function teaTime(d){
  const {face,palm,feet,torso,mid,accent}=d
  const [[a,A],[b,B],[c,C],[e,E]]=menu(d)
  const shine=glint(-59,-17,.72,mid)+glint(-51,-27,.4,accent)
  const serve=torso+feet+face(-10,-10,.94,-10,'smile')+
    place(23,23,A,1,4)+palm(3,25,.93)+palm(38,23,.98)+shine
  const drink=torso+feet+face(-13,-10,.91,-7,'sleep')+place(25,27,B,.97,6)+
    palm(3,26)+palm(40,23)+heart(-53,-1,.72,mid)
  const stash=torso+feet+face(7,-16,.84,10,'open')+place(-22,30,C,.94,-7)+
    palm(-37,24,.93)+palm(-4,19)+glint(50,-35,.64,accent)+heart(56,-47,.54,mid)
  const bite=torso+feet+face(-4,-13,.89,8,'smile')+place(-3,30,E,.99,3)+
    palm(-27,25)+palm(22,28)+heart(-55,-9,.75,mid,-8)+heart(-47,-21,.41,mid,4)
  return [[a,serve],[b,drink],[c,stash],[e,bite]]
}
