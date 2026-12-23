import {createCotton, path, place} from '../再近一点/source/cotton.mjs'
export {path,place}

export const K='#000', W='#fff'
const c=createCotton({
  warp:K, pitch:1.15
})
export const disc=(x,y,r,f=K)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`
export const box=(x,y,w,h,r,f=K)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`
const oval=(x,y,w,h,r=0,f=K)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" transform="rotate(${r} ${x} ${y})" fill="${f}"/>`
const mirror=a=>`<g transform="scale(-1 1)">${a}</g>`
export const heart=(x,y,s=1,r=-12,f=K)=>place(x,y,path('M0 10C-25-6-8-16 0-6C8-17 24-5 0 10Z',f),s,r)
export const flash=(x,y,s=1,f=K)=>place(x,y,path('M0-11Q1-2 8 0Q2 1 0 11Q-2 1-8 0Q-1-2 0-11Z',f),s,9)
export const leaf=(x,y,s=1,r=0,f=K)=>place(x,y,
  path('M-1 2Q-19 2-23-15Q-7-15 0-1Q1-20 19-24Q19-5 3 1Q14-7 23 2Q15 9 3 4L-2 11-5 10Z',f),s,r)
export const seeds=(x,y,s=1,r=0,f=K)=>place(x,y,
  oval(-6,1,1.65,4,-38,f)+oval(1,-4,1.6,3.6,12,f)+oval(6,3,1.6,3.6,49,f),s,r)
const checker='<pattern id="tiles" width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)">'+
  box(0,0,17,17,0,W)+path('M0 0H8.5V8.5H0ZM8.5 8.5H17V17H8.5Z',K)+'</pattern>'
export const check=d=>c.cloth(d,'url(#tiles)',{amount:.22,lint:0})
export const svg=(w,h,art,z)=>c.svg(w,h,(art.includes('url(#tiles)')?'<defs>'+checker+'</defs>':'')+art,z)
const white=d=>path(d,W)
const dark=d=>path(d,K)
const fur=d=>place(0,-.4,dark(d),1.109)+white(d)
const cheek='M-35-4C-30-21-19-32-1-32L2-33L1-32Q24-32 33-10Q35-5 40 0L38 0Q43 3 44 8L42 7Q46 12 43 16L42 15Q42 20 34 22L36 23Q27 26 18 25L19 26Q0 29-15 26L-14 25Q-25 27-36 23L-34 22Q-43 20-44 13L-45 14Q-46 8-42 6L-44 6Q-42 2-35-4Z'
const ear=dark('M-9 2C-10-5-6-10 0-9Q9-10 10 1Q10 10 1 10Q-7 10-9 2Z')
const patch=path('M-6 1C-6-3-10-5-13-3Q-18 0-20 9Q-21 12-20 13.6Q-15 12-12 10Q-6 7-6 1Z',K)
const pad=path('M-4 1Q-1-5 3 0C10 8-10 8-4 1',W)+disc(-5,-3,1.53,W)+disc(0,-5,1.63,W)+disc(5,-3,1.53,W)
function mask(mood,tiny){
  const eye=kind=>{
    if(kind==='sleep')return path('M-3.8-1Q0 1.6 3.3-1Q.1 4-3.8-1Z',W)
    if(kind==='smile')return path('M-3.6 1Q.4-5.3 3.5 1Q0-.8-3.6 1Z',W)
    if(kind==='love')return heart(0,0,.28,-7,W)
    return disc(.7,-.7,tiny?2:1.56,W)
  }
  const side=kind=>place(0,0,patch+place(-11.7,2.3,eye(kind)),tiny ? 1.16 : 1)
  let mouth=path('M-.75 15H.75V17Q3 19 6 16Q4 21 0 18Q-4 21-6 16Q-3 19-.75 17Z',K)
  if(mood==='oh')mouth=oval(0,19,2.8,2.35)
  if(mood==='yum')mouth=path('M-5 16Q0 18 5 16Q.5 26-5 16Z',K)
  return side(mood==='wink'?'smile':mood)+mirror(side(mood==='wink'?'open':mood))+
    path('M-5.2 11Q0 9.8 5.1 11Q5.7 13 1.3 15.6Q-.2 16.5-2 15Q-6.1 12-5.2 11Z',K)+mouth
}
export const rice=(x,y,s=1,r=0)=>place(x,y,
  fur('M-22 5L-9-15C-5-23 4-24 10-15L22 4Q28 18 15 19L-15 19Q-27 18-22 5Z')+
  path('M-8 2Q0 1 8 2V19H-8Z',K)+seeds(-1,-8,.58,12),s,r)
const knot=path('M-1-3L-14-9Q-18 0-14 9L0 4L15 9Q18-2 15-8Z',K)+
  check('M-1-2L-12-7L-13 7L0 3L13 7L13-6Z')+box(-3,-5,7,10,2)
export const blossom=(x,y,s=1,r=0,f=W,m=K)=>place(x,y,
  [0,72,144,216,288].map(a=>place(0,0,oval(0,-5,3.45,4.9,0,f),1,a)).join('')+disc(0,0,2.6,m),s,r)
function face(who=0,mood='open',tiny=false){
  return fur(cheek)+place(-30,-21,ear,1.16,-11)+place(30,-20,ear,1.16,15)+mask(mood,tiny)+
    (who?blossom(31,-21,.69,10):'')
}
export const head=(who,m,x,y,s=1,r=0,tiny=false)=>place(x,y,face(who,m,tiny),s,r)
export const mitt=(x,y,s=1,r=0)=>place(x,y,dark('M-10 0Q-10-10 1-10C14-9 14 8 1 9Q-9 9-10 0Z'),s,r)
export const mail=box(-40,-26,80,55,6)+path('M-33 23L-8 3H8L33 23Z',W)+
  path('M-34-19H34L1 5H-1Z',W)+heart(0,1,1.27,0)
export const callout=place(52,-29,path('M-11 0L-8-17Q-4-19-3-15L-7 0ZM0 2L10-10Q15-10 14-6L3 5ZM5 10L19 5Q24 7 20 10L6 14Z',K),.8,-6)
function bento(){
  const rim='M-83 4Q-83-7-68-9H69Q84-9 85 6L82 38Q82 50 67 51H-67Q-80 50-81 39Z'
  return path(rim,K)+box(-78,-4,157,30,9,W)+
    leaf(-69,-5,.64,-30)+rice(-53,6,1.03,-13)+rice(54,6,1.02,9)+
    place(0,-9,dark('M19 5Q29 13 43-1C57-14 50-30 39-25Q34-22 33-15L15-8Z')+place(43,-16,pad,.91,21))+
    head(1,'smile',-4,-12,.87,-8)+
    path('M-83 15H84L82 39Q82 51 67 51H-67Q-80 51-81 39Z',K)+
    check('M-80 22H81V44H-80Z')+box(-23,20,46,26,10,W)+heart(0,34,.88,4)+
    mitt(-28,18,.98)+flash(-61,-32,1.1)+flash(-48,-40,.56)+place(17,-14,callout,.84,1)
}

// 两种画法共用表情、重心和抱东西的姿势，脸、手脚和便当盒由各自的裁片决定。
export function drawStickers({head,mitt,dark,white,fur,rice,check,mail,here}){
  const foot=(x,y,s=1,r=0,show=true)=>place(x,y,
    dark('M-12-1C-12-16 9-17 12-1Q14 13 1 12Q-12 13-12-1Z')+(show?place(0,1.35,pad,.88):''),s,r)
  // 正坐时先放宽肩和下腹，前掌盖住一点肚皮。
  const torso=dark('M-41 25C-38-4-26-14-3-18Q32-18 40 16Q51 62 10 58Q-45 61-41 25Z')+
    white('M-31 34Q-26 21-10 23Q17 25 25 21Q42 46 22 52Q-9 58-29 49Z')
  const hips=foot(-32,42,1.12,-48)+foot(32,42,1.12,48)
  const shoulder=dark('M-30-3Q-48 7-44 25Q-39 35-23 33Q-5 33-12 22L-21 2Z')
  function sit(who,m,tilt,action='sit'){
    const raised=action==='hi'
    const arms=shoulder+(raised?dark('M16 24Q28 35 49 15L56-3Q63-23 46-21Q39-20 36-9Q30-3 16 6Z')+place(49,-11,pad,1.08,20):mirror(shoulder))
    return torso+hips+arms+head(who,m,0,-10,1,tilt)
  }
  const onigiri=sit(0,'yum',-6)+rice(-1,26,.82,6)+mitt(-21,25,1.02,-20)+mitt(19,26,1.02,15)+seeds(46,-24,.91,17)
  const hello=sit(1,'smile',-6,'hi')+callout+heart(-63,-9,.78,-12)
  const wait=sit(0,'open',-4)+[-1,0,1].map(n=>disc(55+n*9,-31,2.5)).join('')
  const cane=[-2,-1,0,1].map(i=>box(-7,i*22-1,14,23,3,W)+box(-5,i*22,10,20,3,K)).join('')+leaf(0,-39,1.06,33)+leaf(4,-35,.43,82)
  const bamboo=place(-12,0,sit(0,'wink',-7))+
    place(17,26,cane,1.10,61)+mitt(0,29,1)+mitt(31,11,1.04)+heart(-77,0,.84)+heart(-71,-18,.5,13)
  const tumble=place(-3,2,torso+shoulder+mirror(shoulder)+hips+head(0,'oh',0,-10,1,-5)+
    foot(-41,1,.94,-10)+foot(37,5,.98,32),.92,145)+
    flash(-70,-1,.89)+flash(-61,-15,.46)+place(12,12,callout,.83,47)
  const snuggle=place(-33,4,torso+shoulder+foot(-31,42,1.18,-36)+foot(21,45,.96,21),.83,-9)+
    place(33,4,torso+mirror(shoulder)+foot(-17,45,.96,-21)+foot(32,42,1.18,36),.83,9)+
    place(0,22,dark('M-31 4C-42-23-11-3 12-10Q35-17 34-5Q36 7 5 11Q-25 17-31 4Z'))+
    head(0,'smile',-33,-12,.84,16)+head(1,'sleep',32,-8,.84,-8)+
    heart(-3,-53,1.08,-8)+heart(17,-58,.49,20)
  const tear=path('M0-10Q11 3 5 7Q0 11-5 7Q-10 2 0-10Z',K)+path('M0-3Q6 3 2 5Q0 7-2 5Q-4 3 0-3Z',W)
  const cry=torso+hips+dark('M-31-8Q-47-6-44 20Q-41 28-29 26L-13 8ZM27-10Q47-8 42 21Q39 30 25 23L14 7Z')+head(1,'sleep',0,-13,1,7)+
    place(-15,1,tear,.8)+place(17,9,tear,.88)+place(53,24,tear,.73,4)+
    mitt(-28,-4,1.13)+mitt(27,-2,1.14)+seeds(-46,-23,1.02,-39)
  const letter=head(0,'love',-3,-21,1.04,-9)+place(1,24,mail,1.06,6)+
    mitt(-31,7,1.02)+mitt(30,12,1.02)+heart(59,-31,1.02,15)+heart(48,-48,.52,0)
  function tea(){
    const steam=path('M0 0C2-10-13-16 0-27C-6-16 12-10 0 0Z',K)
    return place(52,-6,steam,.83)+place(62,-10,steam,.63)+
      disc(42,26,18)+disc(43,25,10,W)+head(1,'sleep',-4,-19,.96,-8)+
      oval(-3,9,46,7,0,K)+oval(-3,11,42,4,0,W)+
      path('M-49 8Q-6 17 43 8Q40 55 4 55H-13Q-49 52-49 8Z',K)+
      leaf(-3,36,.86,1,W)+mitt(-32,4)+mitt(23,8,.93)+flash(-59,-3,.95)
  }
  const sleep=place(-12,29,
    check('M-58-12Q-6-26 57-13Q67 0 59 19Q5 29-55 20Q-62 0-58-12Z')+
    path('M-59 13Q0 22 60 12L57 20Q0 31-55 23Z',K),1.19,-4)+
    place(20,7,fur('M-47-2C-26-56 48-24 43 10Q41 27-42 23Z')+
      foot(36,14,1.26,-20,false)+foot(23,21,1.14,-37,false),1.02,-4)+
    head(0,'sleep',-28,0,1.07,-14)+mitt(-47,25)+mitt(1,26)+
    place(28,-41,path('M-8-9H9L-1 6H10V10H-10L1-5H-8Z',K),.89,7)+
    place(47,-51,path('M-8-9H9L-1 6H10V10H-10L1-5H-8Z',K),.59,12)
  const gift=path('M-38 4H38V49Q0 54-38 49Z',K)+check('M-35 10H35V46Q0 51-35 46Z')+
    box(-42,0,84,13,3)+box(-6,6,12,46,0)+place(0,7,knot,.89,-4)
  const surprise=head(1,'oh',0,-26,.98,4)+gift+mitt(-23,-1,1.02)+mitt(22,-1)+
    flash(-52,-18,.85)+flash(53,-4,1.14)+flash(60,-21,.57)
  return [
    ['here','到！',here],['hi','嗨呀',hello],['eat','开动啦',onigiri],['wait','坐等',wait],
    ['bamboo','我的竹子',bamboo],['tumble','滚来啦',tumble],['two','贴贴',snuggle],['tear','委屈',cry],
    ['mail','给你写信',letter],['tea','歇一会',tea()],['gift','拆开看看',surprise],['nap','困成饼',sleep]
  ]
}
export const stickers=drawStickers({head,mitt,dark,white,fur,rice,check,mail,here:bento()})
