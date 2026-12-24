// Minimal DOM stub to smoke-test the CJS build in Node
class El {
  constructor(tag) {
    this.tag = tag
    this.style = { setProperty() {} }
    this.dataset = {}
    this.listeners = {}
    this.isConnected = false
    this.children = []
  }
  addEventListener(evt, fn) { this.listeners[evt] = fn }
  removeEventListener() {}
  set innerHTML(v) {
    this._html = v
    if (v.includes('fq-close')) {
      this.closeBtn = new El('button')
      this.closeBtn.clickHandler = () => {}
    }
  }
  get innerHTML() { return this._html }
  querySelector(sel) {
    if (sel === '.fq-close') return this.closeBtn || null
    return null
  }
  appendChild(c) { this.children.push(c); c.isConnected = true }
  remove() { this.isConnected = false }
}

let lastAppended = null
global.document = {
  createElement: (t) => new El(t),
  body: { appendChild(el) { lastAppended = el; el.isConnected = true } }
}
global.window = global
global.matchMedia = () => ({ matches: false })
global.localStorage = {
  store: {},
  getItem(k) { return this.store[k] ?? null },
  setItem(k, v) { this.store[k] = String(v) }
}

const mod = require('../dist/index.umd.cjs')
const FQ = mod.default || mod

let pass = 0
const assert = (cond, msg) => {
  if (!cond) { console.error('FAIL:', msg); process.exit(1) }
  pass++
  console.log('ok -', msg)
}

// 1. constructor renders and mounts
const w = new FQ({
  wechat: { src: 'wx.png', title: '公众号' },
  donate: { src: 'dz.png' }
})
assert(w.isMounted() === true, 'mounts on construction')
assert(lastAppended !== null, 'appended to body')

// 2. defaults applied
assert(w.isMounted(), 'mounted')

// 3. close removes (default no persistence)
w.close()
assert(w.isMounted() === false, 'close() unmounts')
assert(localStorage.getItem('floating-qr:closed') === null, 'no persistence by default')

// 4. zero-config renders WeChat + QQ group blocks (donate stays opt-in)
const wZero = new FQ()
assert(wZero.isMounted(), 'zero-config mounts')
const zeroDefaultHtml = lastAppended.innerHTML
assert(zeroDefaultHtml.includes('1782738963299-5wrchz.jpg'), 'default wechat QR used')
assert(zeroDefaultHtml.includes('img.shenzjd.com-20261219-190708-ogri.png'), 'default QQ group QR used')
assert(zeroDefaultHtml.includes('https://qm.qq.com/q/dV0X80UB0c'), 'QQ group join link present')
assert(zeroDefaultHtml.includes('fq-section-link'), 'QQ group block is clickable')
assert(zeroDefaultHtml.includes('fq-divider'), 'QQ group renders second section by default')
assert(zeroDefaultHtml.includes('腾讯频道') === false, 'no Tencent channel promo by default')

// 4.5 qq: false disables the QQ group block
const wNoQq = new FQ({ qq: false })
assert(wNoQq.isMounted(), 'qq: false mounts')
assert(wNoQq.el.innerHTML.includes('qm.qq.com') === false, 'qq: false hides QQ group link')
assert(wNoQq.el.innerHTML.includes('fq-divider') === false, 'qq: false renders only wechat')

// 5. custom src overrides defaults (donate section is opt-in)
const wCustom = new FQ({ wechat: { src: 'custom-wx.png' }, donate: { src: 'custom-dz.png' } })
assert(wCustom.isMounted(), 'custom config mounts')
assert(lastAppended.innerHTML.includes('custom-wx.png'), 'custom wechat src used')
assert(lastAppended.innerHTML.includes('custom-dz.png'), 'custom donate src used')
assert(lastAppended.innerHTML.includes('fq-divider'), 'explicit donate renders extra section')

// 5.5 custom QQ block (src/title/href) and empty href renders non-clickable
const wQq = new FQ({ qq: { src: 'custom-qq.png', title: '交流群', href: 'https://example.com/qq' } })
assert(wQq.isMounted(), 'custom qq mounts')
assert(wQq.el.innerHTML.includes('custom-qq.png'), 'custom qq src used')
assert(wQq.el.innerHTML.includes('交流群'), 'custom qq title used')
assert(wQq.el.innerHTML.includes('https://example.com/qq'), 'custom qq href used')
const wQqNoLink = new FQ({ qq: { href: '' } })
assert(wQqNoLink.el.innerHTML.includes('fq-section-link') === false, 'empty qq href renders non-clickable')

// 6. closePersistence writes localStorage
const w2 = new FQ({
  wechat: { src: 'wx.png' },
  donate: { src: 'dz.png' },
  closePersistence: true
})
assert(w2.isMounted(), 'second instance mounts')
w2.close()
assert(localStorage.getItem('floating-qr:closed') === '1', 'persistence writes mark')

// 7. persistence skip on next construction
const w3 = new FQ({
  wechat: { src: 'wx.png' },
  donate: { src: 'dz.png' },
  closePersistence: true
})
assert(w3.isMounted() === false, 'does not remount when close mark present')

// 7.5 links render as share row (icons resolved, hrefs escaped)
const wLinks = new FQ({
  wechat: { src: 'wx.png' },
  donate: { src: 'dz.png' },
  links: [
    { href: 'https://t.me/shenzjd_com', icon: 'tg', title: 'Telegram' },
    { href: 'https://github.com/wu529778790', icon: 'github', title: 'GitHub' },
    { href: 'https://x.com/shenzujiudi', icon: 'x', title: 'X' }
  ]
})
const linksHtml = lastAppended.innerHTML
assert(linksHtml.includes('fq-links'), 'links row rendered')
assert(linksHtml.includes('https://t.me/shenzjd_com'), 'telegram href present')
assert(linksHtml.includes('https://github.com/wu529778790'), 'github href present')
assert(linksHtml.includes('https://x.com/shenzujiudi'), 'x href present')
assert(linksHtml.includes('fq-link-img') === false, 'builtin icon keys resolve to inline SVG')
// zero-config shows the default social links row
const wZero2 = new FQ()
assert(wZero2.isMounted() === true, 'zero-config mounts')
const zeroHtml = wZero2.el.innerHTML
assert(zeroHtml.includes('fq-links'), 'default links row rendered')
assert(zeroHtml.includes('https://t.me/shenzjd_com'), 'default telegram link present')
// explicit links: [] hides the row
const wNoLinks = new FQ({ links: [] })
assert(wNoLinks.isMounted() === true, 'no-links mounts')
assert(wNoLinks.el.innerHTML.includes('fq-links') === false, 'links: [] suppresses default row')

// 8. hideOnMobile skips render
global.matchMedia = () => ({ matches: true })
const w4 = new FQ({
  wechat: { src: 'wx.png' },
  donate: { src: 'dz.png' },
  hideOnMobile: true
})
assert(w4.isMounted() === false, 'hidden on mobile by default')
global.matchMedia = () => ({ matches: false })

console.log(`\nAll ${pass} assertions passed.`)
