const $=q=>document.querySelector(q)
const thread=$('#thread'),tray=$('#tray'),draft=$('#draft'),feed=$('#log')
const home=$('article'),album=$('#album'),photo=$('#photo')
let height=thread.viewBox.baseVal.height
let sound=true,context
function soundLabel(){
  $('#audio').textContent=sound?'按键音 开':'按键音 关'
  $('#audio').setAttribute('aria-pressed',String(sound))
}
document.addEventListener('click',ev=>{
  if(!sound||!ev.target.closest('button')||!window.AudioContext)return
  context??=new AudioContext()
  if(context.state==='suspended')context.resume()
  const t=context.currentTime,n=context.createOscillator(),v=context.createGain()
  n.frequency.setValueAtTime(info.pitch,t)
  n.frequency.exponentialRampToValueAtTime(info.pitch*.46,t+.043)
  v.gain.setValueAtTime(.004,t)
  v.gain.linearRampToValueAtTime(.078,t+.003)
  v.gain.exponentialRampToValueAtTime(.0001,t+.082)
  n.connect(v).connect(context.destination)
  n.start(t)
  n.stop(t+.085)
})
function label(s){
  const caption=$('#remark')
  caption.textContent=s||info.nick
  caption.style.fontSize='18px'
  const w=caption.getComputedTextLength()
  if(w>79)caption.style.fontSize=18*79/w+'px'
}
label(info.nick)
$('#name').onclick=()=>{
  $('#rename input').value=$('#remark').textContent
  $('#rename').showModal()
  $('#rename input').select()
}
$('#rename').onclose=()=>{
  if($('#rename').returnValue==='ok')label($('#rename input').value.trim())
}
const measure=document.createElementNS(thread.namespaceURI,'text')
measure.setAttribute('font-family','-apple-system,PingFang SC,sans-serif')
measure.setAttribute('font-size',14)
measure.setAttribute('visibility','hidden')
thread.append(measure)
const chars=new Intl.Segmenter('zh',{granularity:'grapheme'})
function send(copy='',stamp=''){
  const lines=[]
  let line='',width=0
  function finish(){
    measure.textContent=line
    width=Math.max(width,measure.getComputedTextLength())
    lines.push(measure.innerHTML)
  }
  for(const {segment} of chars.segment(copy)){
    measure.textContent=line+segment
    if(measure.getComputedTextLength()>242){finish();line=''}
    line+=segment
  }
  finish()
  const time=new Date().toTimeString().slice(0,5)
  const row=message(info,true,lines,Math.max(width,14),time,stamp)
  thread.insertAdjacentHTML('beforeend','<g transform="translate(0 '+height+')">'+row.art+'</g>')
  height+=row.h
  thread.setAttribute('viewBox','0 0 402 '+height)
  feed.scrollTop=feed.scrollHeight
}
$('#compose').onsubmit=e=>{
  e.preventDefault()
  if(!draft.value.trim())return draft.focus()
  send(draft.value.trim())
  draft.value=''
}
$('#speaker').onclick=()=>send('▶  ııIııIıIıı    0:05')
function link(container,a){
  for(const b of container.querySelectorAll('a')){
    const format=b.textContent
    const ext=format.toLowerCase()
    b.href=format+'/'+a.file+'.'+ext
    b.download=info.title+'-'+a.name+'.'+ext
  }
}
function inspect(a){
  $('#photo strong').textContent=a.name
  $('#big').src='SVG/'+a.file+'.svg'
  $('#big').alt=a.name
  link(photo,a)
  photo.showModal()
}
$('#close').onclick=()=>photo.close()
$('#back').onclick=()=>inspect(items.find(a=>a.name==='手机壁纸'))
function tile(parent,a,action,caption=true){
  const b=document.createElement('button'),img=new Image()
  b.setAttribute('aria-label',a.name)
  img.alt=''
  img.src='SVG/'+a.file+'.svg'
  b.append(img)
  if(caption)b.append(a.name)
  b.onclick=()=>action(b)
  parent.append(b)
  return b
}
const poses=items.filter(a=>a.stamp)
function drawer(mode){
  tray.hidden=!mode
  tray.replaceChildren()
  tray.dataset.mode=mode
  if(mode==='faces'){
    for(const a of poses)tile(tray,a,()=>send('',a.stamp),false)
  }else if(mode==='more'){
    for(const a of items.filter(a=>a.drawer))tile(tray,a,()=>a.name==='表情'?drawer('faces'):inspect(a)).className='mini'
  }
  tray.scrollTop=0
  feed.scrollTop=feed.scrollHeight
}
$('#faces').onclick=()=>drawer(tray.dataset.mode==='faces'?'':'faces')
$('#more').onclick=()=>drawer(tray.dataset.mode==='more'?'':'more')
draft.onfocus=()=>drawer('')
feed.onclick=()=>{if(!tray.hidden)drawer('')}
let active
function tab(group){
  album.replaceChildren()
  album.dataset.group=group
  $('#hint').textContent=group==='表情'||group==='茶点'?'点一下发进对话，或者用「放大」查看原图。':'选中单件后可放大查看、保存矢量原图或 PNG。'
  for(const b of document.querySelectorAll('.nav .chip'))b.setAttribute('aria-pressed',String(b.textContent===group))
  const choices=items.filter(a=>a.file.startsWith(group+'/'))
  function pick(a,b){
    active=a
    for(const el of album.children)el.setAttribute('aria-pressed',String(el===b))
    $('#picked').textContent=a.name
    link($('#details'),a)
  }
  for(const a of choices)tile(album,a,b=>{
    pick(a,b)
    if(a.stamp){send('',a.stamp);home.classList.remove('show')}
    else if(group==='整图')inspect(a)
  })
  pick(choices[0],album.firstElementChild)
}
for(const group of ['表情','茶点','按键','部件','整图']){
  const b=document.createElement('button')
  b.className='chip'
  b.textContent=group
  b.onclick=()=>tab(group)
  $('.nav').append(b)
}
const audioButton=document.createElement('button')
audioButton.id='audio'
audioButton.onclick=()=>{sound=!sound;soundLabel()}
$('.nav').append(audioButton)
soundLabel()
tab('表情')
$('#zoom').onclick=()=>inspect(active)
$('#manage').onclick=()=>{home.classList.toggle('show');tab('表情');home.scrollTop=0}
$('#dismiss').onclick=()=>home.classList.remove('show')
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))home.classList.remove('show')})
