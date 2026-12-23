const base=`:host{display:block;width:fit-content;max-width:85%;flex:none;position:relative;
  font:450 14px/20px "PingFang SC","Microsoft YaHei",system-ui,sans-serif;letter-spacing:.015em;
  overflow-wrap:anywhere;white-space:pre-wrap;box-sizing:border-box}
  :host([side="right"]){margin-inline-start:auto}
  :host([theme="snow"]:not([side="right"]):not([quiet])){min-width:54px}
  :host([theme="snow"]) .words{width:fit-content;max-width:100%;margin-inline:auto}
  :host([theme="snow"]) svg{z-index:1}
  .bubble{position:relative;box-sizing:border-box;padding:8px 14px;border-radius:16px;
    color:var(--ink);--shade:color-mix(in srgb,var(--milk) 92%,var(--ink))}
  .words{display:block;position:relative}
  svg,.surface{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
  svg{fill:none;stroke-linecap:round;stroke-linejoin:round}`
const layout=document.createElement('template')
layout.innerHTML=`<style>${base}${finish}</style><div><div class="bubble"><svg aria-hidden="true"></svg><span class="surface"></span><span class="words"><slot></slot></span></div></div>`
const measure=new ResizeObserver(entries=>entries.forEach(e=>e.target.paint()))
class BonbonBubble extends HTMLElement{
  static get observedAttributes(){return ['theme','side','quiet','material','palette','mix']}
  constructor(){
    super()
    this.attachShadow({mode:'open'}).append(layout.content.cloneNode(true))
  }
  connectedCallback(){measure.observe(this);this.paint()}
  disconnectedCallback(){measure.unobserve(this)}
  attributeChangedCallback(){if(this.isConnected)this.paint()}
  paint(){
    const w=this.offsetWidth,h=this.offsetHeight
    if(!w||!h)return
    const get=name=>this.getAttribute(name)
    const theme=get('theme'),out=get('side')==='right'
    const style=theme?(pair(theme).material||'finished'):get('material')||'pencil'
    const colors=theme?pair(theme).colors:(palettes[get('palette')]||palettes.snow).colors
    const front=this.shadowRoot.querySelector('.bubble'),layer=front.firstElementChild
    front.parentNode.className=style
    front.className='bubble'+(out?' out':'')+(style==='bun'?' mantou':'')
    front.style.setProperty('--milk',colors[out?1:(!theme&&['duo','wash'].includes(get('mix'))?2:0)])
    front.style.setProperty('--ink',colors[5])
    front.style.setProperty('--milk-white',colors[0])
    layer.setAttribute('viewBox',`0 0 ${w} ${h}`)
    if(theme)layer.innerHTML=art(theme,w,h,out,this.hasAttribute('quiet'))
    else if(style==='pencil')layer.innerHTML=outline(w,h,out?'B':'A','var(--milk)','var(--ink)')
    else layer.innerHTML=style==='cream'?light:''
  }
}
window.ChatBonbon={themes,palettes,styles,svg,margin}
customElements.define('bonbon-bubble',BonbonBubble)
