const $=selector=>document.querySelector(selector)
const items=fullSet()
const ui={name:firstName,chosen:{},layout:0}
const more=$('#tray'), feed=$('#feed'), thread=$('#thread'), draft=$('#draft')
const historyRows=[]
let room,totalHeight,localID=0
function scope(art){
  const prefix='shape'+(++localID)+'-'
  for(const [,key] of art.matchAll(/ id="([^"]+)"/g)){
    art=art.replaceAll('id="'+key+'"','id="'+prefix+key+'"').replaceAll('url(#'+key+')','url(#'+prefix+key+')').replaceAll('href="#'+key+'"','href="#'+prefix+key+'"')
  }
  return art
}
function picture(a){
  return '<svg aria-hidden="true" class="'+(a.w<=184?'small':'')+'" viewBox="0 0 '+a.w+' '+a.h+'">'+scope(a.art)+'</svg>'
}
function chosen(key){
  return ui.chosen[key]??ui.layout
}
function piece(key){
  return items.find(a=>a.key===key&&a.set===chosen(key))
}
function decorate(){
  $('#top').innerHTML=laundry()+put(13,40,piece('back').art)+put(109,40,piece('title').art)+
    put(345,40,piece('manage').art)+caption(201,68,19,'','id="remark" style="font:italic bold 19px Georgia,serif"')
  const name=$('#remark')
  name.textContent=ui.name
  if(name.getComputedTextLength()>76)name.style.fontSize=19*76/name.getComputedTextLength()+'px'
  $('#bottom').innerHTML=quilt()+put(9,16,piece('call').art)+put(59,19,field(chosen('input')))+put(300,16,piece('more').art)+put(349,16,piece('send').art)
  $('#done').innerHTML=picture(piece('confirm'))
}
$('#sky').innerHTML=paper()
decorate()
const measure=document.createElementNS(thread.namespaceURI,'text')
measure.setAttribute('font-family','ui-rounded,-apple-system,PingFang SC,sans-serif')
measure.setAttribute('font-size','14')
measure.setAttribute('visibility','hidden')
function wrap(text){
  const lines=[],limit=Math.floor((room-28)*.79-40)
  const chars=new Intl.Segmenter('zh',{granularity:'grapheme'})
  let width=0,line='',last=''
  for(const {segment} of chars.segment(text)){
    measure.textContent=line+segment
    if(measure.getComputedTextLength()>limit){
      const tail=/^[，。！？、：；…）」”》]/.test(segment)?last:''
      lines.push(line.slice(0,line.length-tail.length))
      line=tail
      measure.textContent=line+segment
    }
    line+=segment
    last=segment
    width=Math.max(width,measure.getComputedTextLength())
  }
  lines.push(line)
  return {lines:lines.map(l=>{measure.textContent=l;return measure.innerHTML}),width:Math.ceil(width)}
}
function append({text,type,time},index){
  const {lines,width}=wrap(text)
  const row=message(story.length+index,true,lines,width,time,type,room)
  thread.insertAdjacentHTML('beforeend',put(0,totalHeight,row.art))
  totalHeight+=row.h+27
  thread.setAttribute('viewBox','0 0 '+room+' '+totalHeight)
}
function fit(){
  if(room===feed.clientWidth)return
  room=feed.clientWidth
  const start=initial(room)
  totalHeight=start.height
  thread.setAttribute('viewBox','0 0 '+room+' '+totalHeight)
  thread.innerHTML=start.art
  thread.append(measure)
  historyRows.forEach(append)
  if(historyRows.length)feed.scrollTop=feed.scrollHeight
}
fit()
new ResizeObserver(fit).observe(feed)
function send(type,text=''){
  const row={type,text,time:new Date().toTimeString().slice(0,5)}
  historyRows.push(row)
  append(row,historyRows.length-1)
  feed.scrollTop=feed.scrollHeight
}
$('#writer').onsubmit=e=>{
  e.preventDefault()
  if(!draft.value.trim())return draft.focus()
  send('text',draft.value.trim())
  draft.value=''
}
$('#call').onclick=()=>send('voice')
$('#title').onclick=()=>{
  $('#rename input').value=ui.name
  $('#rename').showModal()
  $('#rename input').select()
}
$('#nameForm').onsubmit=()=>{ui.name=$('#rename input').value.trim()||firstName;decorate()}
function tile(host,a,action,label='',kind=''){
  const b=document.createElement('button')
  b.className=kind
  b.setAttribute('aria-label',label||a.label)
  b.innerHTML=picture(a)+(label?'<span>'+label+'</span>':'')
  b.onclick=action
  host.append(b)
  return b
}
function drawer(mode){
  more.replaceChildren()
  more.hidden=!mode
  $('#more').setAttribute('aria-expanded',String(!!mode))
  if(!mode)return
  if(mode==='stickers'){
    items.filter(a=>a.path.startsWith('表情/')).forEach((a,i)=>{
      tile(more,a,()=>send(i===emotes.length?'moon':i),'',i===emotes.length?'st wide':'st')
    })
  }else{
    tile(more,piece('stickers'),()=>drawer('stickers'),'表情')
    for(const key of actions){
      const a=piece(key)
      tile(more,a,()=>view(a),a.label)
    }
    const a=items.find(a=>a.label==='月牙吊床')
    tile(more,a,()=>send('moon'),'吊床')
  }
  more.scrollTop=0
  feed.scrollTop=feed.scrollHeight
}
$('#more').onclick=()=>drawer(more.hidden?'controls':'')
draft.onfocus=()=>drawer('')
function closet(){
  const switches=$('#costumes'),shelves=$('#shelves')
  switches.replaceChildren()
  shelves.replaceChildren()
  names.forEach((name,i)=>{
    const a=items.find(x=>x.set===i&&x.key==='title')
    const b=tile(switches,a,()=>{ui.layout=i;ui.chosen={};apply()},name+' · 整套换上','pick')
    b.setAttribute('aria-pressed',String(ui.layout===i&&Object.values(ui.chosen).every(s=>s===i)))
  })
  for(const group of [...names,'表情','头像','气泡','输入栏','壁纸']){
    const heading=document.createElement('h2')
    heading.textContent=group
    const grid=document.createElement('div')
    grid.className='grid'
    shelves.append(heading,grid)
    for(const a of items.filter(a=>a.path.startsWith(group+'/'))){
      const b=tile(grid,a,()=>view(a),a.label,'tile'+(a.w/a.h>1.4||group==='壁纸'?' long':''))
      if(a.key)b.setAttribute('aria-pressed',String(a.set===chosen(a.key)))
    }
  }
}
function apply(){
  decorate()
  drawer('')
  if($('#photo').open)$('#photo').close()
  if($('#wardrobe').open)$('#wardrobe').close()
}
$('#manage').onclick=()=>{
  closet()
  $('#wardrobe').showModal()
  $('#wardrobe').scrollTop=0
}
$('#back').onclick=()=>view(items.filter(a=>a.path.startsWith('壁纸/'))[ui.layout])
$('#overview').onclick=()=>view({w:640,h:1210,scale:2,label:'全套看图',art:sheet()})
let lastFile
function view(a){
  $('#photoName').textContent=a.label
  $('#photoArt').innerHTML=picture(a)
  const wear=$('#wear')
  const group=a.path?.split('/')[0]
  wear.hidden=!a.key&&group!=='输入栏'&&group!=='表情'
  wear.textContent=group==='表情'?'试发':'换上它'
  wear.onclick=()=>{
    if(group==='表情')send(a.label==='月牙吊床'?'moon':emotes.indexOf(a.label))
    else if(group==='输入栏')ui.chosen.input=names.indexOf(a.path.split('/')[1])
    else ui.chosen[a.key]=a.set
    apply()
  }
  const markup='<svg xmlns="http://www.w3.org/2000/svg" width="'+a.w*a.scale+'" height="'+a.h*a.scale+'" viewBox="0 0 '+a.w+' '+a.h+'">'+symbols(a.art)+a.art+'</svg>'
  const link=$('#download')
  if(lastFile)URL.revokeObjectURL(lastFile)
  lastFile=URL.createObjectURL(new Blob([markup],{type:'image/svg+xml'}))
  link.href=lastFile
  link.download=(a.path||a.label).replaceAll('/','-')+'.svg'
  $('#photo').showModal()
  $('#photo').scrollTop=0
}
for(const dialog of document.querySelectorAll('dialog')){
  dialog.querySelector('.exit')?.addEventListener('click',()=>dialog.close())
  dialog.onclick=e=>{
    if(e.target!==dialog)return
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  }
}
