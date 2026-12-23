import {K,W,path,place,box,disc,leaf,rice,check,heart,blossom,seeds,flash} from './pandas.mjs'
import {chopsticks} from './picnic.mjs'

// 便当布翻出来，两头宽、中间只露一小段。白心之间绣两三粒芝麻。
function cloth(bottom){
  const edge='M0 0H402V114C336 117 289 94 224 103S64 128 0 102Z'
  const black='M0 0H402V91C353 113 289 80 217 95S79 77 0 94Z'
  let print=''
  for(let i=0;i<12;i++){
    const x=14+34*i
    print+=heart(x,10,.29,bottom?180:0,W)+seeds(x+17,25,.41,i%2?28:-14,W)
    if(!bottom&&i!==2&&i!==9)print+=heart(x,37,.23,0,W)
  }
  return check(edge)+path(black,K)+print
}
// 给第三颗饭团藏一对耳朵和两只爪子。
function littleRice(){
  return disc(-16,-11,6)+disc(15,-11,6)+rice(0,0)+
    disc(-9,-3.5,2.3)+disc(9,-3.5,2.3)+disc(-13,13,4.8)+disc(13,13,4.8)
}
function dots(chat){
  // 波点沿斜向交错排布，四周给时间和贴花留出空隙。
  const blanks=[]
  if(chat){
    // 每条消息在头像、气泡和时间周围各让出一小圈白边。
    for(const [y,otherEnd] of [[129,164],[207,224],[279,252],[355,262],[427,128],[606,192],[689,280]]){
      const left=[207,279,689].includes(y)
      const h=y===427?117:37
      blanks.push(left?[9,y-9,61,y+40]:[341,y-9,392,y+40],
        left?[64,y-7,otherEnd+8,y+h+6]:[otherEnd-6,y-7,338,y+h+6])
      const stamp=y+(y===427?142:55)
      blanks.push(left?[68,stamp-12,103,stamp+4]:[285,stamp-12,335,stamp+4])
    }
  }
  const prints=[[49,162,22],[99,181,9],[313,242,24],[380,294,10],[31,368,22],
    [76,386,10],[355,336,11],[40,511,18],[82,543,10],[333,542,13],[91,623,14],
    [365,697,22],[302,728,12],[147,751,8],[375,477,8],[192,353,9],[172,562,10]]
  let art=''
  for(let row=0;row<36;row++){
    const y=122+18*row
    for(let x=row%2?18:6;x<402;x+=24){
      if(blanks.some(([l,t,r,b])=>l<=x&&x<=r&&t<=y&&y<=b))continue
      if(prints.some(([px,py,r])=>Math.hypot(px-x,py-y)<r))continue
      art+=disc(x,y,.86)
    }
  }
  return art
}
export function sesamePaper(chat=false){
  return box(0,0,402,874,0,W)+dots(chat)+cloth(false)+'<g transform="translate(402 874) rotate(180)">'+cloth(true)+'</g>'+
    leaf(72,48,.71,-19,W)+rice(81,63,.67,-16)+chopsticks+
    rice(49,162,.49,-15)+flash(63,151,.36)+seeds(99,181,.51,-8)+
    place(313,242,littleRice(),.52,11)+heart(326,228,.31,18)+
    blossom(380,294,.53,17,K,W)+leaf(28,368,.73,19)+seeds(76,386,.68,-9)+
    heart(355,336,.4,-12)+blossom(192,353,.49,14,K,W)+
    rice(40,511,.5,-9)+heart(82,543,.31,17)+seeds(333,542,.55,-16)+
    blossom(91,623,.64,20,K,W)+flash(375,477,.45)+flash(172,562,.49)+
    leaf(365,697,.68,-15)+heart(302,728,.43,12)+seeds(147,751,.49,2)
}
