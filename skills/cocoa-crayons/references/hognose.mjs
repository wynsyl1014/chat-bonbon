// 在画笔目录运行 node references/hognose.mjs > roll.svg，单看对照图中间一格。
import { shape, line, oval, svg } from '../assets/crayon.mjs'

// 头顶着地。先沿外弯走到尾尖，再顺着内弯回到颈窝和下巴。
const crown = 'M12.4 128.6 C22.5 143.3 41.4 146.1 61.6 141 C75.5 137.5 84.4 129 90 123'
const outside = 'C95.5 117 103 119.5 111 111 C122.5 98.8 120 78 105 62 Q94 51 107 52'
const tail = 'C134 54 146 81 133 103 Q130 108 134 109 C144 109 158 84 150 61'
const inside = 'C142 34 117 18 89 23 C55 29 45 53 58.5 73 Q63 80 55 81.5'
const chin = 'Q47.8 82.7 40.2 85.3 C14.4 93.8 1.5 111 12.4 128.6Z'
const body = shape([crown, outside, tail, inside, chin].join(' '), '#f5cca0', 2.8, '#735341', .54)

// 合画喉咙与腹面。浅色从脸侧绕进弯里，转到背面时渐渐收尖。
const throat = 'M11 119 C10 102 26 91 55 83 Q65 81 60 72 C43 44 72 22 110 26'
const belly = 'C85 36 87 52 98 68 C111 87 104 99 90 103 C76 107 60 104 49 105.5 Q22 107 11 119Z'
const pale = shape(throat + ' ' + belly, '#fffdf2', 0, 'none', .24)
const ribs = line('M66 38 Q77 41 89 50 M58 50 Q72 53 91 61 M60 64 Q75 67 98 72 M66 76 Q80 80 101 83 M88 94 Q97 96 103 92', 1.6, '#e0b67e')

// 虚线只在示意图里出现。方斑沿着腹面转向，颌下的短弧在红点收住。
const turn = '<path d="M35 98 C60 90 106 107 84 74 C68 52 67 37 101 29" stroke="#478891" stroke-width="2.2" stroke-dasharray="4 4"/>'
const jaw = line('M54 81.6 Q73 77.6 84 87', 2.3, '#bd5037') + oval(84,87,2.9,2.9,'#bd5037')
process.stdout.write(svg('猪鼻蛇翻身 · 从喉咙找到腹面', body + pale + ribs + turn + jaw, '-4 -2 168 168', 672, 672))
