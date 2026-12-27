// 在画笔目录运行 node references/hognose.mjs > turn.svg，单看对照图中间一格。
import { pencil } from '../assets/pen.mjs'

const pen = (d, ink, width = 2.5, fill = 'none') =>
  pencil(`<path data-pen="${width}" stroke="${ink}" fill="${fill}" d="${d}"/>`)

// 身后的盘身和尾尖各有遮挡，先画远处。雪堆挡住近处的腹部。
const tail = 'M91 91 C121 94 143 76 132 52 Q130 46 136 48 C151 54 158 82 143 101 Q129 118 99 115'
const back = 'M57 121 C60 95 86 78 112 83 C134 85 146 102 139 122 C132 134 92 136 66 132Z'
const snow = 'M9 129 Q11 119 22 120 Q25 108 37 113 Q41 110 46 114 Q52 120 58 120 Q65 119 70 126 Q78 125 80 130 Q91 123 98 129 Q108 117 119 123 Q133 114 141 124 Q152 123 151 134 C149 143 116 141 103 141 Q75 148 55 143 Q10 145 9 129Z'

// 外弯从头顶一直落到背上。内弯从胸口回到下巴，前后合成一条闭合的外缘。
const crown = 'M12 52.4 C16.4 31.2 39.6 23.4 61.9 27 C85 30.7 104 46 108 69'
const nape = 'C111 86.3 105 96 99 106 C93 116 102 124 116 129 Q99 136 78 136'
const throat = 'L53 132 C35 123 43 104 54 92 Q59 87 51 86 C26 82.9 7.7 73 12 52.4Z'
const front = pen([crown, nape, throat].join(' '), '#397a87', 2.75, '#fffefa')

// 这一小笔只交代下巴压住喉咙。试着把终点延到右侧外缘，看脑袋会在哪里被圈起来。
const jaw = pen('M50 86 Q66 88.8 78 86', '#c95b45', 2.45)
const stop = '<circle cx="78" cy="86" r="3" fill="#c95b45"/>'
const axis = '<path d="M29 53 C70 54 99 67 82 93 Q66 115 78 127" stroke="#88b8bb" stroke-width="1.8" stroke-dasharray="4 4"/>'
const behind = pen(tail, '#90a5af', 2, '#f6fafb') + pen(back, '#90a5af', 2, '#f6fafb')
process.stdout.write(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 170 170" width="680" height="680" fill="none" stroke-linecap="round" stroke-linejoin="round">
<title>猪鼻蛇拱雪 · 顺着后脑画颈背，下巴在红点收笔</title>
${behind + front + axis + jaw + stop + pen(snow, '#97b4cb', 2, '#fffefa')}
</svg>\n`)
