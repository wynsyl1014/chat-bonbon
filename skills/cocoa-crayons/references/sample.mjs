// 一只蜜桃。沿着果肉重叠的地方压深一笔，叶片的颗粒比果肉重。
import {svg, group, shape, line, oval, cocoa} from '../assets/crayon.mjs'
const peach=shape('M0-29C-42-56-65 0-31 26Q-17 37 0 43C57 30 55-42 16-35Q5-34 0-29Z','#ffb29b',3,cocoa,.58)
  +line('M0-29Q22-16 13 12',2.1,'#ce6654')
  +line('M-32-9Q-30-20-22-22',4,'#fff4cf')
  +shape('M0-28Q-25-18-36-48Q-7-52 0-28Z','#95c577',2.6)
  +line('M-23-42L0-28L8-42',2.2)
  +oval(-15,7,2.6,3.4,cocoa)+oval(14,7,2.6,3.4,cocoa)
  +line('M-5 12Q0 18 5 12',2.2)
process.stdout.write(svg('桃子醒了',group(peach,80,83,1.33,-8)))
