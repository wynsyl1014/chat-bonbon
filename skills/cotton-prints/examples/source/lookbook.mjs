import {place,box,heart,glint} from './studio.mjs'
import {menu} from './tea.mjs'
import {word,serif,names,balloon} from './theme.mjs'

const ink='#665043'
const label=(x,y,t,s=14,f=ink)=>word(x,y,t,s,f,'middle',500)
const backdrop=(w,h,tone)=>`<defs><radialGradient id="page" r=".71">
  <stop stop-color="#fffdfb"/><stop offset=".59" stop-color="#fefbf8"/><stop offset="1" stop-color="${tone}"/>
</radialGradient></defs>`+box(0,0,w,h,0,'url(#page)')
function framed(x,y,s,art,id){
  return place(x,y,box(-6,-6,414,886,33,'#fff')+
    `<defs><clipPath id="${id}">${box(0,0,402,874,28,ink)}</clipPath></defs><g clip-path="url(#${id})">${art}</g>`,s)
}
export function sheet(kit){
  const {d,poses,chat,keys,nameplate,screen,field}=kit
  const name=d.fall?'一颗栗子，半本书':'草莓奶油，分你一半'
  const heading=serif(522,97,d.english,53,d.deep,'start')+word(527,138,d.name,20,d.deep,'start',650)+
    heart(641,131,.71,d.accent,13)+word(669,137,name,16,ink)+
    d.flourish(1108,94,1.94,-12)+d.little(1145,110,1.51,9)+d.spark(1168,63,.91)
  const figures=poses.map(([title,art],n)=>{
    const x=598+n%4*173,y=231+Math.floor(n/4)*146
    return place(x,y,art,.87)+label(x,y+74,title)
  }).join('')
  const sample=(x,art,title,z=1)=>place(x,837,art,z)+label(x,878,title)
  const strip=sample(567,place(-46,-22,chat.avatars[0])+place(3,-22,chat.avatars[1]),'头像')+
    sample(727,place(-92,-22,nameplate),'备注条')+sample(932,place(-117,-23,field),'输入栏',.85)+
    sample(1122,place(-66,-25,balloon(...chat.skins[0],96,37))+place(-25,-1,balloon(...chat.skins[1],105,35)),'气泡',.78)
  const tiles=Object.entries(keys).map(([key,art],i)=>{
    const x=548+i%7*103+(i<7?0:51),y=946+Math.floor(i/7)*93
    return place(x,y,place(-22,-22,art),1.21)+label(x,y+42,names[key])
  }).join('')
  const treats=serif(254,984,d.fall?'Maple Café':'Berry Café',26,d.deep)+
    menu(d).map(([name,art],i)=>place(91+108*i,1041,art,1.02)+label(91+108*i,1091,name,13)).join('')
  return backdrop(1260,1130,d.paper)+framed(52,55,1,screen,'photo')+heading+figures+
    glint(513,791,.67,d.soft)+glint(1174,787,.76,d.soft)+strip+tiles+treats+
    d.flourish(530,1043,.69,-13)+d.mark(1187,1036,.9,12)
}
