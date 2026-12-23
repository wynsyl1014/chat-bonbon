const $=s=>document.querySelector(s)
const samples=$('#samples'), mode=$('#mode'), writer=$('#inputs'), fields=[...writer.querySelectorAll('input')]
const dialog=$('dialog'), preview=$('#preview')
let selection=0
function lines(theme){
  if(!writer.hidden)return fields.map((field,n)=>field.value.trim()||theme.chat[n])
  if(mode.value==='full')return theme.chat
  if(mode.value==='hello')return ['大家好！','大家好！']
  return theme[mode.value].slice(0,2)
}
function tile(theme,i,large=false){
  const {colors,name}=theme
  const card=document.createElement('article')
  card.dataset.index=i
  card.style.cssText=`--line:${colors[4]};--ink:${colors[5]};--chip:${colors[1]}`
  const dots=colors.map((hex,j)=>`<button data-color="${hex}" aria-label="复制色值 ${hex}" title="${theme.labels?.[j]||''} ${hex}"><span style="--color:${hex};--tilt:${j*74}deg"></span></button>`).join('')
  card.innerHTML=`<div class="caption"><h2${large?' id="focusName"':''}><i>0${i+1}</i>${name}</h2><div class="dots">${dots}</div></div>
    <div class="stage"></div>${large?'':`<button class="lens" aria-label="放大${name}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.6"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg></button>`}`
  const stage=card.querySelector('.stage')
  stage.classList.toggle('roomy',!writer.hidden||mode.value==='long')
  for(const [n,text] of lines(theme).entries()){
    const bubble=document.createElement('bonbon-bubble')
    for(const [key,value] of Object.entries(theme.attrs))bubble.setAttribute(key,value)
    if(n%2)bubble.setAttribute('side','right')
    if(n>=2)bubble.setAttribute('quiet','')
    bubble.textContent=text
    stage.append(bubble)
  }
  return card
}
function clearPreview(){preview.replaceChildren()}
function focusOn(i){
  selection=(i+themes.length)%themes.length
  clearPreview()
  preview.appendChild(tile(themes[selection],selection,true))
  for(const side of ['left','right']){
    const link=$('#'+side)
    link.hidden=page!=='pairs'
    link.href='pairs/'+themes[selection].id+'/'+side+'.svg'
    link.download=themes[selection].id+'-'+side+'.svg'
  }
  if(!dialog.open)dialog.showModal()
}
$('#prev').onclick=()=>focusOn(selection-1)
$('#next').onclick=()=>focusOn(selection+1)
$('#dismiss').onclick=()=>dialog.close()
dialog.onclose=clearPreview
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onkeydown=e=>{
  if(e.key==='ArrowRight')focusOn(selection+1)
  if(e.key==='ArrowLeft')focusOn(selection-1)
}
let clearLabel
async function copy(value,label){
  try{await navigator.clipboard.writeText(value)}
  catch{window.prompt('复制'+label,value);return}
  const out=$('#copied')
  if(dialog.open)dialog.append(out)
  else document.body.append(out)
  out.textContent='已复制 '+label
  clearTimeout(clearLabel)
  clearLabel=setTimeout(()=>out.textContent='',1400)
}
document.addEventListener('click',event=>{
  const btn=event.target.closest('button')
  if(!btn)return
  if(btn.dataset.color)copy(btn.dataset.color,btn.dataset.color)
  if(btn.classList.contains('lens'))focusOn(Number(btn.closest('article').dataset.index))
})
function editing(on){
  writer.hidden=!on
  $('#write').setAttribute('aria-expanded',on)
  refresh()
  if(on)fields[0].focus()
}
$('#write').onclick=()=>editing(writer.hidden)
mode.onchange=()=>editing(false)
writer.oninput=()=>{
  samples.querySelectorAll('article').forEach((card,i)=>{
    const pair=lines(themes[i])
    card.querySelectorAll('bonbon-bubble').forEach((words,n)=>words.textContent=pair[n])
  })
}
const {themes:pairs,palettes,styles}=ChatBonbon
const palette=$('#palette'),material=$('#material'),mix=$('#mix')
for(const [id,{name}] of Object.entries(palettes))palette.add(new Option(name,id))
for(const [id,name] of Object.entries(styles))material.add(new Option(name,id))
material.value='glaze'
palette.value='berry'
let page,themes
function shelf({root,name,files,labels}){
  const card=document.createElement('article')
  card.className='shelf'
  card.innerHTML=`<h2><a href="https://github.com/wynsyl1014/chat-bonbon/tree/main/skills/${root}">${name} ↗</a></h2>
    <div class="items">${files.map((f,i)=>{
      const url=`../skills/${root}/${f}`
      return `<a href="${url}" download="${name}-${labels[i]}.svg"><img src="${url}" alt="">${labels[i]}</a>`
    }).join('')}</div>`
  return card
}
function refresh(){
  const decor=page==='decorations',finished=page==='pairs'
  $('#speech').hidden=decor
  writer.hidden=decor||$('#write').getAttribute('aria-expanded')==='false'
  $('#options').hidden=decor||finished
  palette.hidden=page!=='materials'
  material.hidden=page!=='palettes'
  $('#tip').textContent=decor?'点小物取 SVG，点名字看整套主题。':'点色卡复制色值，放大后可复制用法。'
  if(decor){
    samples.replaceChildren(...ornaments.map(shelf))
    return
  }
  if(finished)themes=pairs.map(t=>({...t,attrs:{theme:t.id}}))
  else{
    const byStyle=page==='materials'
    themes=Object.keys(byStyle?styles:palettes).map((id,i)=>{
      const p=byStyle?palette.value:id,m=byStyle?id:material.value
      const demo=pairs[i%pairs.length]
      return {...demo,...palettes[p],name:byStyle?styles[m]:palettes[p].name,
        chat:i===0?['请问今天营业吗？','营业！只收亲亲。','可以赊账吗？','明天要收两倍。']:demo.chat,
        attrs:{material:m,palette:p,mix:mix.value}}
    })
  }
  samples.replaceChildren(...themes.map((theme,i)=>tile(theme,i)))
}
function openTab(name){
  page=name
  for(const button of $('#tabs').children)button.setAttribute('aria-pressed',button.dataset.page===name)
  refresh()
}
for(const button of $('#tabs').children)button.onclick=()=>openTab(button.dataset.page)
for(const control of [palette,material,mix])control.onchange=refresh
$('#snippet').onclick=()=>{
  const parts=[...preview.querySelectorAll('bonbon-bubble')].map(b=>b.outerHTML)
  copy(['<script src="bonbon.js"></script>','<div style="display:grid;gap:24px;padding:26px">',...parts,'</div>'].join('\n'),'HTML')
}
openTab('pairs')
