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

// 首页路牌沿用封面的铅笔、糖纸色和小星星。
const crayon = color => line('M-8 0 L-8 -43 L0 -58 L8 -43 L8 0 Z',color) +
  line('M-8 -43 L0 -58 L8 -43 Z','#fff0cd',2.1) +
  line('M-3 -52 L0 -58 L3 -52 Z',ink,1.8) +
  line('M-3 -39 L-3 -18','none',2,'#fffefa')
const pencils = group(-11,19,-24,crayon(pink)) + group(1,21,-3,crayon(butter)) +
  group(12,18,21,crayon(mint)) +
  line('M-34 -2 Q-34 -6 -29 -6 L29 -6 Q35 -6 34 -1 L30 23 Q30 29 24 29 L-24 29 Q-30 29 -31 22 Z','#fffdf8') +
  line('M-32 4 L33 4','none',2.2) + group(0,10,-5,heart)
const sketchbook = group(0,0,-7,
  line('M-42 -22 Q-22 -29 0 -20 Q20 -29 41 -23 L42 27 Q22 21 0 30 Q-22 22 -42 27 Z','#c7b6ed') +
  line('M-38 -26 Q-16 -32 0 -23 Q16 -32 37 -26 L37 20 Q18 16 0 25 Q-16 17 -38 20 Z','#fffdf6',2.3) +
  line('M0 -22 Q-2 -6 0 24','none',2) +
  line('M-29 -13 Q-17 -15 -9 -11 M-29 -5 L-10 -4','none',2.3,'#94bfc1') +
  group(-19,7,9,`<g transform="scale(.63)">${heart}</g>`) +
  line('M7 -4 Q6 -10 9 -16 Q12 -17 16 -12 Q19 -13 22 -12 Q26 -17 29 -16 Q32 -13 30 -5 C37 12 3 12 7 -4 Z','#ffe8c7',2.2) +
  line('M14 -2 L14 -1 M24 -2 L24 -1','none',3.3) +
  line('M9 15 Q15 13 19 13 L19 33 L14 29 L9 34 Z',pink,1.9))
const pair = group(-16,-10,-7,
  line('M-32 0 Q-33 -24 -11 -22 L12 -22 Q35 -22 34 -1 Q34 19 10 18 L-6 18 Q-20 31 -18 17 Q-32 14 -32 0 Z','#cfe9ff') +
  line('M-6 -1 C-6 -8 4 -8 4 -1 C4 6 -6 5 -6 -1 Z','#fffefa',2.3)) +
  group(18,10,7,
    line('M-29 -10 C-28 -27 -22 -29 -12 -19 Q0 -21 11 -19 C22 -29 29 -26 29 -10 C37 8 26 18 14 18 Q18 30 3 19 L-10 19 Q-40 18 -29 -10 Z','#ffdae3') +
    line('M-13 1 C-13 -5 -5 -5 -5 1 C-5 7 -13 7 -13 1 Z M5 1 C5 -5 13 -5 13 1 C13 7 5 7 5 1 Z','#fffefa',2.3))
const shop = line('M-32 -6 L-32 28 L33 28 L33 -6 Z','#fffdf8') +
  line('M-22 27 L-22 11 C-22 0 -4 0 -4 11 L-4 27 Z',mint,2.3) +
  line('M-10 17 L-10 18','none',3.4) +
  line('M-40 29 L40 29','none',3) + group(15,13,-7,heart) +
  line('M-39 -9 L-30 -29 Q-29 -32 -24 -32 L25 -32 Q30 -32 31 -28 L40 -9 Z','#fffef4') +
  line('M-38 -10 L-29 -30 L-18 -30 L-23 -10 Z M-7 -10 L-6 -31 L6 -31 L8 -10 Z M24 -10 L18 -30 L29 -30 L39 -10 Z',pink,1.4,pink) +
  [0,1,2,3,4].map(i=>group((i-2)*16,-10,0,line('M-8 0 L8 0 C9 13 -9 13 -8 0 Z',i%2?'#fffef4':pink,2.4))).join('')

function sign(name, label, art, paper, thread, color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="228" height="142" viewBox="0 0 228 142" fill="none" stroke-linecap="round" stroke-linejoin="round">
<title>${label}</title>
<rect width="228" height="142" rx="25" fill="${paper}"/>
<rect x="6" y="6" width="216" height="130" rx="20" stroke="${thread}" stroke-width="2" stroke-dasharray="4 6"/>
${group(114,51,0,art)}
${group(45,57,-10,spark)}${group(180,33,9,spark)}
<path d="M55 30h.3 M176 67h.3" stroke="${thread}" stroke-width="6"/>
<text x="114" y="118" text-anchor="middle" fill="${color}" font-family="PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif" font-size="32" font-weight="600" letter-spacing="1">${label}</text>
</svg>`
  writeFileSync(new URL('../docs/'+name+'.svg',import.meta.url),svg+'\n')
}
sign('brushes','画笔盒',pencils,'#fff0ec','#efb9ad','#814e55')
sign('sketchbook','造型练习册',sketchbook,'#f4effe','#cbb9e9','#695380')
sign('bubbles','气泡实验室',pair,'#edf9f5','#9dccbb','#40685f')
sign('themes','主题馆',shop,'#fff6db','#eac489','#775537')
