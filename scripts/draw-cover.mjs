import { writeFileSync } from 'node:fs'
import { pencil } from '../skills/milky-doodles/assets/pen.mjs'

const ink = '#655967', pink = '#ffbdc5', butter = '#ffdf88', mint = '#b4e2d1'
const line = (d, fill='none', w=2.6, stroke=ink) =>
  pencil(`<path data-pen="${w}" stroke="${stroke}" fill="${fill}" d="${d}"/>`)
const group = (x,y,rotation,art) => `<g transform="translate(${x} ${y}) rotate(${rotation})">${art}</g>`
const heart = line('M0 -3 C-7 -14 -20 -2 0 9 C18 -2 8 -14 0 -3 Z',pink,2.2)
const spark = line('M0 -9 Q1 -2 7 0 Q2 1 0 9 Q-2 2 -7 0 Q-2 -2 0 -9 Z',butter,1.7)
const wrap = line('M25 -7 Q50 -28 52 -20 Q58 -13 52 -6 Q64 3 52 9 Q56 22 47 20 Q36 17 25 7 Z',mint) +
  line('M28 -3 L41 -8 M29 3 L41 8','none',2)
const sweet = wrap + `<g transform="scale(-1 1)">${wrap}</g>` +
  line('M-33 0 C-34 -39 30 -41 33 -4 Q35 22 10 27 L-1 35 Q-5 38 -5 28 Q-32 27 -33 0 Z','#ffedf1') +
  line('M-12 -4 L-12 -2 M12 -4 L12 -2','none',5) +
  line('M-4 3 Q0 9 5 3') +
  line('M-22 4 L-16 5 M16 5 L22 4','none',5.5,pink)
const letter = line('M-33 -17 Q-34 -22 -27 -22 L28 -22 Q34 -22 33 -16 L33 16 Q33 22 27 22 L-26 22 Q-33 22 -33 17 Z','#fffdfb') +
  line('M-31 19 L-11 0 M31 19 L11 0','none',1.8) +
  line('M-32 -19 Q-4 9 0 8 Q5 9 32 -19','#ffe9ab',2.1) +
  group(1,5,-8,heart) + line('M-61 -11 L-44 -11 M-54 -1 L-41 -1 M-46 9 L-40 9','none',2.6,'#a4c9bf')

// 字母各自落笔，小写的两个 o 也各画一次。
const title = [
  'M44 10 C31 -7 1 9 4 37 C6 63 32 64 45 50',
  'M61 0 Q59 27 60 58 M60 41 C67 15 90 13 88 39 Q87 55 90 58',
  'M133 27 C122 12 101 26 104 45 C107 64 129 58 134 39 M135 22 Q132 46 138 56',
  'M166 4 C165 20 155 68 181 54 M149 25 Q167 23 182 23',
  'M224 6 Q221 36 224 58 M223 6 C268 -9 272 26 230 30 C280 22 274 65 224 58',
  'M293 21 C271 23 273 61 295 58 C318 55 315 20 293 21 Z',
  'M326 23 L325 58 M326 41 C331 19 353 12 354 37 Q354 51 356 57',
  'M374 0 Q371 27 372 58 M372 40 C378 16 403 14 405 37 C407 55 387 66 373 52',
  'M435 20 C411 21 412 59 435 58 C456 57 459 21 435 20 Z',
  'M466 22 Q467 35 466 57 M467 40 C474 18 494 13 495 38 Q495 55 498 57'
].map((d,i)=>line(d,'none',8.3,i<4?'#507970':ink)).join('\n')

const cover = `<svg xmlns="http://www.w3.org/2000/svg" width="920" height="148" viewBox="0 0 920 148" fill="none" stroke-linecap="round" stroke-linejoin="round">
<title>Chat Bonbon · 聊天糖果盒</title>
<defs><pattern id="dots" width="42" height="42" patternUnits="userSpaceOnUse">
<circle cx="10" cy="10" r="2.2" fill="#f5e5d5"/><circle cx="31" cy="31" r="2.2" fill="#e4eee6"/>
</pattern></defs>
<rect width="920" height="148" rx="26" fill="#fffaf1"/>
<rect width="920" height="148" rx="26" fill="url(#dots)"/>
${group(117,77,-10,sweet)}
${group(211,45,-.4,title)}
${group(810,80,-13,letter)}
${group(161,33,17,heart)}
${group(53,50,-12,spark)}
${group(189,107,14,spark)}
${group(410,29,14,spark)}
${group(865,45,12,spark)}
${group(739,108,-12,heart)}
</svg>`
writeFileSync(new URL('../docs/bonbon.svg',import.meta.url),cover+'\n')
