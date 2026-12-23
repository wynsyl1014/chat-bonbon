import {mkdirSync, writeFileSync} from 'node:fs'
import {dirname, resolve} from 'node:path'
import {friends, place, svg, sheet, button} from '../references/five/friends.mjs'

const output=resolve(process.argv[2] ?? 'five-friends')
function save(name,art){
  const file=resolve(output,name+'.svg')
  mkdirSync(dirname(file),{recursive:true})
  writeFileSync(file,art)
}

for(const [i,animal] of friends.entries()){
  const {name,art,face}=animal
  save('表情/'+name,svg(166,150,place(83,76,art),5))
  save('头像/'+name,svg(104,104,place(52,52,face),6))
  save('奶霜键/'+name,svg(68,68,place(34,34,button(animal,i),.76),4))
}
save('五只新朋友',sheet())
