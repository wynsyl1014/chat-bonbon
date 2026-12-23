// 《欢迎光临》的六步分解。运行 node references/penguin.mjs 6 -19 > penguin.svg
// 第一个数选步骤，第二个数让头转动。身体和脚始终留在原位。
import { cocoa, group, line, oval, shape, svg } from '../assets/crayon.mjs'

const hood = '#292832', black = '#1f1921', white = '#fffef6'
const down = '#d5d4d7', shadow = '#b8b9c2', silver = '#efeeef'
const pencil = '#75a5b3', coral = '#de806d'

// 1 立住肚子，脸往左探。下列位置相对躯干的中心，y 增大时往下。
const torso = body => group(body, 0, -1, 1.08)
const head = (face, tilt) => group(face, -7, -44, .89, tilt)
const guide = d => '<path d="'+d+'" stroke="'+pencil+'" stroke-width="1.3" stroke-dasharray="3 3"/>'
const axis = d => '<path d="'+d+'" stroke="'+coral+'" stroke-width="1.3"/>'
const sketch = (tilt, step) => {
  const belly = torso(oval(0,0,39,39,'none',1.2,pencil)+guide('M0-44L0 43'))
  const face = head(oval(0,0,43,36,'none',1.2,pencil)+axis('M-46 6L46 6M0-42L0 38'),tilt)
  const ground = guide('M-40 48L39 48')+axis('M-31 45L-7 43M8 41L29 43')
  return (step < 3 ? belly : '')+face+(step === 1 ? ground : '')
}

// 2 从肩膀往下画两根收尖的弧。翼根和脚背伸进腹部，下一层会盖住它们。
function foot(x,y,size,angle) {
  const toes = 'M-13 0Q-8-8 4-7Q15-4 12 2Q12 6 6 5Q1 9-3 6Q-15 9-13 0Z'
  return group(shape(toes,hood,2.2,cocoa,.49)+line('M-6 4L-4 1M2 4L4 1',1.15,'#857981'),x,y,size,angle)
}
const wings = 'M-27-26Q-47-23-56 0Q-65 28-50 20Q-39 11-32-2M29-24Q49-19 57-2Q67 23 52 16Q39 7 32-4'
const back = foot(19,38,.96,9)+foot(-18,42,1.05,-7)+shape(wings,shadow,2.65,cocoa,.88)

// 3 肩膀窄，下腹宽。长弧管体积，靠近脚时用几次短转折把绒毛压扁。
const coat = 'M-35-13C-31-30-18-42 2-40C19-40 33-27 37-10Q42 2 39 11Q44 21 32 30Q31 35 24 34Q15 40 2 37Q-9 42-20 38Q-25 41-31 34Q-43 27-39 12Q-43 12-39 5Q-39-6-35-13Z'
const body = shape(coat,down,2.67,cocoa,1)

// 4 黑脑袋盖住肩。白脸是一整片，左右往上鼓，中间留一道黑色接到喙。
const skull = 'M-43 8C-44-21-24-37-3-37Q0-41 3-37C24-38 43-21 43 6Q46 23 32 29Q20 36 1 34Q-18 37-33 29Q-45 24-43 8Z'
const bib = 'M-36 10C-34-8-26-21-17-18C-7-17-8 3-4 12Q0 18 4 12C8 4 6-20 19-19C30-17 36 2 36 11Q39 26 24 29Q13 32 0 31Q-14 33-27 28Q-39 25-36 10Z'
const crown = shape(skull,hood,2.9,cocoa,.44)
const mask = shape(bib,white,0,cocoa,.30)

// 5 在脸自己的坐标里点眼、嘴。最后只旋转一次，转动整颗头。
const eyes = oval(-17,6,3.43,4.12,black)+oval(17,6,3.47,4.14,black)
const beak = shape('M-6 11Q-6 7 0 7Q7 7 6 12Q0 23-6 11Z',black,1.35,black,.21)+
  line('M-2 10L0 9',1.3,'#9d949b')

// 6 肚皮的浅色边缘不勾线。两种明度的短笔把灰绒毛和纸纹分开。
const patch = 'M-29 3C-26-11-14-18-2-16Q0-19 8-16Q23-16 26-2C33 14 24 30 9 30Q5 33-2 31Q-21 33-29 15Q-33 15-29 3Z'
const fluff = shape(patch,'#e4e3e5',0,cocoa,1)+
  line('M-20-4L-18-1L-15-5M-4 4L-2 9L1 5M12-7L14-3L16-7M14 18L16 20L19 16M-26 19L-24 22M-21 19L-19 23',1.79,shadow)+
  line('M-13 9L-11 14L-7 11M2-9L4-6L7-10M6 16L5 22M24 1L24 5M-3 27L0 24',2.2,silver)
const blush = oval(-25,15,6.15,3.7,'#ffbbb7',0,cocoa,.7)+oval(25,15,6.3,3.7,'#ffb9b2',0,cocoa,.7)
const heart = group(shape('M0-4C6-17 23-5 1 10C-24-2-7-17 0-4Z','#ff8290',1.9)+oval(-5,-4,1.5,1.5,white),131,38,.91,13)
const sparkle = group(shape('M0-10Q1-2 8-1Q2 1 0 10Q-1 2-8 0Q-1-3 0-10Z','#ffd357',1.7),24,28,.84,-9)

function draw(step, tilt) {
  let bird = step >= 2 ? back : ''
  if (step >= 3) bird += torso(body+(step === 6 ? fluff : ''))
  if (step <= 3) bird += sketch(tilt,step)
  else {
    const features = mask+(step === 6 ? blush : '')+(step >= 5 ? beak+eyes : '')
    bird += head(crown+group(features),tilt)
  }
  return group(bird,79,97,1.02)+(step === 6 ? heart+sparkle : '')
}

const labels = ['头歪，脚站稳','先画脚和翅膀','肚皮盖住脚背','白脸留出黑尖','眼睛跟着头转','轻轻擦出绒毛']
function sheet(tilt) {
  const text = (x,y,size,word,color) => '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="PingFang SC,system-ui,sans-serif" font-size="'+size+'" font-weight="600" fill="'+color+'">'+word+'</text>'
  return '<rect width="600" height="426" fill="#fffbf1"/>'+labels.map((label,i)=>{
    const top = i < 3 ? '#caeae9' : '#ffcfb5'
    const caption = oval(33,183,11,11,top,1.3,cocoa,.55)+text(33,187,12,i+1,cocoa)+text(103,188,15,label,cocoa)
    return group(group(draw(i+1,tilt),20,6)+caption,200*(i%3),210*Math.floor(i/3))
  }).join('')
}

const [choice='6',angle='-19'] = process.argv.slice(2)
const tilt = Number(angle)
if ((!/^[1-6]$/.test(choice) && choice !== 'sheet') || !Number.isFinite(tilt)) {
  throw Error('请选择步骤 1 到 6 或 sheet，第二个参数可填歪头角度。')
}
process.stdout.write(choice === 'sheet'
  ? svg('歪头小企鹅的六步画法',sheet(tilt),'0 0 600 426',1800,1278)
  : svg(labels[Number(choice)-1],draw(Number(choice),tilt)))
