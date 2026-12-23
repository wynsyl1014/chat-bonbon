// 小动物散步 · 绒帽小猫
(() => {
const layout = document.createElement('template');
layout.innerHTML = `<style>
:host {display:block;flex:none;min-width:0}
* {box-sizing:border-box}
svg {display:block;stroke-linecap:round;stroke-linejoin:round}
:host(:not([avatar])) .portrait {display:none}
:host(:not([avatar])) .bubble {max-width:min(247px, 100%)}
.message {display:flex;align-items:center;gap:11px;--edge:#baa99f;--pastel:#f4ceae;--pale:#ffebd8;--fur:#fffefa;--portrait:#ffdfbd;--hem:#d9ad90}
.message.out {flex-direction:row-reverse;--edge:#a5adbe;--pastel:#bfd5f8;--pale:#e1edff;--fur:#fff;--portrait:#cfe4fc;--hem:#91add6}
.portrait {width:34px;flex:none;border-radius:50%;background:var(--portrait);overflow:hidden}
.message:not(.out) .portrait {transform:scaleX(-1)}
.bubble {position:relative;width:fit-content;max-width:min(247px,calc(100% - 71px));min-width:40px;
  padding:3px 11.5px;font:400 14px/20px "PingFang SC","Microsoft YaHei",sans-serif;color:#535966;
  overflow-wrap:anywhere;line-break:strict}
.words {display:block;white-space:pre-wrap;position:relative;min-height:20px}
.cat {position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.message:not(.out) .cat {transform:scaleX(-1)}
</style>
<!-- 头像和气泡共用同一张脸。 -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <path id="cheeks" d="M.8-2Q4-6 12-5C18-13.5 23-10.8 24.3-.6Q24.5 10 11 11C-1 12-8 6.3.8-2Z"/>
    <g id="cap" stroke="var(--hem)" stroke-width="1.05">
      <path fill="var(--pastel)" d="M-7-6.4C-5.9-12.8-2.6-15.4 3.6-13.9Q8.4-13 10.2-7.7L.2-3.9Q-.7-6.6-2.6-8.1L-5.9-5.3Z"/>
      <path fill="var(--hem)" stroke="none" opacity=".6" d="M-4-7Q-2-11 1-11Q-2-9.2-.7-6.1L-2.6-8Z"/>
      <path fill="white" stroke="none" d="M3-12.6Q3.2-11 4.8-10.9Q3.2-10.6 3-9Q2.6-10.6 1.2-10.8Q2.6-11 3-12.6"/>
      <path fill="#fff" d="M-1.9-3.8Q-2.4-5.7-.3-6.3Q0-7.8 2.1-7.9Q3-9.4 5-9Q6.2-10.3 8-9.6Q10-10.4 11.1-8.5C13-8 12.3-4.8 10.5-4.8Q9.4-3.6 7.7-4.2Q6.8-2.8 4.9-3Q4.2-1.6 2.6-1.7C1.1.5-2.7-.9-1.9-3.8Z"/>
    </g>
    <g id="puff">
      <path d="M-5.4-8-7.3-4" fill="none" stroke="var(--hem)" stroke-width="1.5"/>
      <path fill="white" stroke="var(--hem)" stroke-width="1" d="M-10.6-3.7Q-11.2-5.3-9.5-5.9Q-8.5-7.7-6.9-6.6Q-4.9-6.8-4.7-4.9Q-3-3.3-4.8-2Q-5.1-.1-7-.5Q-8.6.5-9.5-1.1Q-11.8-1.6-10.6-3.7Z"/>
    </g>
    <g id="features">
      <use href="#cap"/>
      <path fill="var(--pale)" d="M16.9-6.1Q20.2-10.5 21.2-4.1Q18.6-3.7 16.9-6.1Z"/>
      <g fill="#ffcad5" opacity=".7">
        <ellipse cx="1.9" cy="4.2" rx="2.45" ry="1.4"/>
        <ellipse cx="16.7" cy="3.4" rx="2.45" ry="1.45"/>
      </g>
      <g fill="#767683">
        <ellipse cx="4.7" cy="1.35" rx="1.38" ry="1.5"/>
        <ellipse cx="13.4" cy=".85" rx="1.38" ry="1.5"/>
        <path d="M8 2.6Q8 1.8 9 1.9T10 2.6Q9 4.4 8 2.6Z"/>
      </g>
    </g>
  </defs>
</svg>


  <div class="message">
    <svg class="portrait" viewBox="-12 -21 42 42" aria-hidden="true">
      <g fill="white">
        <circle cx="10" cy="-15" r="1.05"/><circle cx="-4" cy="6" r=".85"/>
        <path d="M-12 15Q-7 6 1 11Q7 7 13 11Q20 8 23 12Q29 11 31 15V22H-12Z"/>
      </g>
      <g transform="translate(0 1) rotate(-5 10 0)">
        <use href="#cheeks" stroke="var(--edge)" stroke-width="1.65" fill="var(--fur)"/>
        <use href="#features"/>
        <use href="#puff"/>
      </g>
      <g fill="var(--fur)" stroke="var(--edge)" stroke-width="1.15">
        <ellipse cx="2" cy="12.3" rx="4.1" ry="3.25"/>
        <ellipse cx="18.2" cy="11" rx="4.1" ry="3.25"/>
      </g>
    </svg>
    <div class="bubble">
      <svg class="cat" aria-hidden="true">
        <defs>
          <g id="silhouette">
            <path class="body"/>
            <ellipse class="far front" cx="-.3" cy="-1.75" rx="5" ry="6.4"/>
            <ellipse class="near front" cx="-.3" cy="-1.3" rx="5" ry="6.35"/>
            <ellipse class="far hind" cy="-2.1" rx="4.35" ry="4.55"/>
            <ellipse class="near hind" cy="-1.5" rx="4.8" ry="5.5"/>
            <use class="head" href="#cheeks"/>
          </g>
        </defs>
        <g class="drops" fill="var(--pale)" stroke="var(--pastel)" stroke-width=".65">
          <g class="bead">
            <circle r="2.3"/>
            <circle cx="-.65" cy="-.55" r=".86" fill="white" stroke="none"/>
          </g>
          <circle cx="-5.7" cy="-4" r="1.9"/><circle cx="3.6" cy="8" r="1.05"/>
          <path d="M-5.9-5l-.6.6" stroke="white" stroke-width=".9"/>
        </g>
        <g class="tail" stroke="var(--edge)" stroke-width="1.6" fill="var(--fur)">
          <path d="M-7 3C-5-4-1-9 3-5Q8 .5-3 5Z"/>
          <path d="M-.6-4Q3-5 2.4-1.5Q.8-3-.6-4" stroke="none" fill="var(--pale)"/>
        </g>
        <!-- 先勾整圈，再用同一组形状上色，头和脚与肚皮相接处没有接缝。 -->
        <use href="#silhouette" stroke="var(--edge)" stroke-width="3.2" fill="none"/>
        <use href="#silhouette" fill="var(--fur)"/>
        <g class="face">
          <use href="#features"/>
          <use class="puff" href="#puff"/>
        </g>
      </svg>
      <span class="words"><slot></slot></span>
    </div>
  </div>`;

function move(node, transform) {
  node.setAttribute('transform', transform);
}

// 面朝左。落地后脚向后蹬，离地时沿弧线向前够。后脚只轻轻跟一下。
function step(node, phase, x, y, front) {
  const p = phase % 1;
  const stance = front ? .58 : .69;
  const swing = Math.max(0, (p - stance) / (1 - stance));
  const arc = Math.sin(Math.PI * swing);
  const travel = p < stance ? 2 * p / stance - 1 : Math.cos(Math.PI * swing);
  const stride = front ? 3.4 : 1.25;
  const lift = (front ? 3.55 : 1.55) * arc ** 1.45;
  const tilt = (front ? 15 : 5) * arc * travel;
  move(node, `translate(${x + stride * travel} ${y - lift}) rotate(${tilt})`);
}

// 两次落脚之间，起伏从肩传到腰，再传到尾根。短消息的背弧收得更浅。
function sway({body, tail, w, h}, t, nod) {
  const middle = Math.cos(4 * Math.PI * (t - .14));
  const hips = Math.cos(4 * Math.PI * (t - .22));
  const shoulder = .74 * nod;
  const rump = .6 * hips;
  const arch = (.55 - 1.05 * middle) * Math.min(1, w / 96);
  const belly = h + .46 + .68 * middle;
  const front = h + .45 * nod;
  const back = h + .38 * hips;
  const r = 7.4;
  body.setAttribute('d', `M${r} ${shoulder}
    C${w*.34} ${shoulder - arch} ${w*.66} ${rump - arch} ${w-r} ${rump}
    q${r} 0 ${r} ${r} V${back-r} q0 ${r} -${r} ${r}
    C${w*.66} ${belly} ${w*.34} ${belly} ${r} ${front}
    Q0 ${front} 0 ${front-r} V${shoulder+r} Q0 ${shoulder} ${r} ${shoulder}Z`);
  const wag = 20 * Math.sin(2 * Math.PI * (t - .23)) + 3 * hips;
  move(tail, `translate(${w} ${rump}) rotate(${wag} -4.5 3.5)`);
}

function pose(cat) {
  const {w, h, head, face, nearFront, farFront, nearHind, farHind, offset} = cat;
  const t = (cat.time / 1120 + offset) % 1;
  const rock = Math.sin(2 * Math.PI * (t - .08));
  const nod = Math.cos(4 * Math.PI * (t - .06));
  const turn = `translate(${1.05 * rock - .75} ${.65 * nod - .55}) rotate(${7 * rock} 10 6)`;
  sway(cat, t, nod);
  move(head, turn);
  move(face, turn);
  const lag = 14 * Math.sin(2 * Math.PI * (t - .21));
  move(cat.puff, `rotate(${lag} -5.4 -8)`);
  step(nearFront, t, 8.6, h, true);
  step(farFront, t + .5, Math.min(18.8, w - 23), h, true);
  step(nearHind, t + .34, w - 6.4, h, false);
  step(farHind, t + .84, w - 11.8, h, false);
}

// 同一页的气泡共用时钟，只更新可见且正在走动的猫。
const active = new Set();
let request, previous;
function tick(now) {
  const dt = Math.min(64, Math.max(0, now - previous));
  previous = now;
  for (const cat of active) {
    cat.time += dt * cat.speed;
    pose(cat);
  }
  request = requestAnimationFrame(tick);
}
const visible = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    target.visible = isIntersecting;
    target.sync();
  }
}, {rootMargin: '24px'});
const sizes = new ResizeObserver(entries => {
  for (const {target} of entries) target.getRootNode().host.fit();
});
let sequence = 0;

class StrollCat extends HTMLElement {
  static get observedAttributes() { return ['side', 'avatar']; }
  constructor() {
    super();
    const root = this.attachShadow({mode: 'open'});
    root.append(layout.content.cloneNode(true));
    const find = selector => root.querySelector(selector);
    this.row = find('.message');
    this.box = find('.bubble');
    this.body = find('.body');
    this.tail = find('.tail');
    this.drops = find('.drops');
    this.bead = find('.bead');
    this.head = find('.head');
    this.face = find('.face');
    this.puff = find('.puff');
    this.nearFront = find('.near.front');
    this.farFront = find('.far.front');
    this.nearHind = find('.near.hind');
    this.farHind = find('.far.hind');
    this.time = 0;
    this.offset = (.16 + sequence++ * .382) % 1;
    this.speed = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1;
  }
  connectedCallback() {
    this.fit();
    sizes.observe(this.box);
    visible.observe(this);
  }
  disconnectedCallback() {
    sizes.unobserve(this.box);
    visible.unobserve(this);
    this.visible = false;
    this.sync();
  }
  attributeChangedCallback() {
    this.row.classList.toggle('out', this.getAttribute('side') === 'right');
    if (this.isConnected) this.fit();
  }
  set speed(value) {
    this.rate = value;
    this.sync();
  }
  get speed() { return this.rate; }
  sync() {
    if (this.isConnected && this.visible && this.rate > 0) active.add(this);
    else active.delete(this);
    if (active.size && request === undefined) {
      previous = performance.now();
      request = requestAnimationFrame(tick);
    } else if (!active.size && request !== undefined) {
      cancelAnimationFrame(request);
      request = undefined;
    }
  }
  fit() {
    this.w = this.box.offsetWidth;
    this.h = this.box.offsetHeight;
    move(this.drops, `translate(0 ${this.h})`);
    move(this.bead, `translate(${this.w + .85} 3.7)`);
    pose(this);
  }
}
customElements.define('stroll-cat', StrollCat);
})();
