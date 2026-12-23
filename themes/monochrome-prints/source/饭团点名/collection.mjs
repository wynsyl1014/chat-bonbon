import {place,K,W,box,heart,blossom,flash,leaf,seeds} from './pandas.mjs'
import {words,fancy,titles} from './picnic.mjs'
export function makeCollection({stickers,rice,check},{controls,button,caption,input,badge,bubble,screen}){
  const pieces=[]
  function add(group,id,title,w,h,art,z=4){
    pieces.push({group,id,title,w,h,art,z})
  }
  for(const [id,title,art] of stickers)add('表情',id,title,200,154,place(100,77,art),3)
  controls.forEach((id,i)=>add('按键',id,titles[i],44,44,button(id),3))
  for(const [i,name] of ['糯米','芝麻'].entries())add('小物','avatar-'+i,name,44,44,badge(i),12)
  add('小物','caption','备注条',184,44,caption(),3)
  add('小物','field','输入框',233,46,input(),3)
  for(const i of [0,1]){
    for(const n of [1,2]){
      const w=n===1?130:194
      add('小物','bubble-'+i+'-'+n,['奶白','海苔'][i]+(n===1?'单行':'双行'),w+20,56+23*(n-1),place(10,8,bubble(i,w,n)))
    }
  }
  const item=(x,y,art,name,z=1,gap=39)=>place(x,y,art,z)+words(x,y+gap,name,14,K,'middle',500)
  function collection(){
    const stamp=place(1139,102,leaf(4,-5,1.17,-12)+rice(9,16,.97,8)+seeds(-22,11,.81,-5)+
      flash(35,-4,.8)+flash(45,8,.42),1,-10)
    const frame=box(0,0,1260,984,0,W)+box(0,0,496,984,0,K)+
      '<defs><clipPath id="rounded"><rect width="402" height="874" rx="31"/></clipPath></defs>'+
      box(43,49,414,886,37,W)+place(49,55,'<g clip-path="url(#rounded)">'+screen+'</g>')+
      fancy(543,104,'Panda Bento',60,K,'start')+box(547,120,128,32,16)+words(567,143,'饭  团  点  名',18,W,'start',650)+
      heart(702,137,.70,12)+words(729,143,'糯米和芝麻的午餐盒',16,K)+stamp+
      place(1010,92,check('M-49-9H48V7H-49Z'),.82,-8)
    const prints=stickers.map(([,title,a],i)=>item(610+i%4*176,230+Math.floor(i/4)*152,a,title,.91,76)).join('')
    const strip=item(580,693,place(-47,-22,badge(0))+place(3,-22,badge(1)),'头像')+
      item(745,693,place(-92,-22,caption()),'备注条')+
      item(946,693,place(-116,-23,input()),'输入框',.87)+
      item(1131,693,place(-58,-20,bubble(0,96))+place(-32,-1,bubble(1,96)),'气泡',.81,47)
    const row=controls.map((k,i)=>item(568+i%7*104+(i<7?0:52),804+Math.floor(i/7)*89,place(-22,-22,button(k)),titles[i],1.13,40)).join('')
    return frame+prints+box(539,629,674,6,3)+strip+row+blossom(559,891,.86,33,K,W)+leaf(1190,888,.44,6)
  }
  return {pieces,collection}
}
