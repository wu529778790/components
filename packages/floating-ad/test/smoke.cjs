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
    if (v.includes('fa-close')) {
      this.closeBtn = new El('button')
    }
  }
  get innerHTML() { return this._html }
  querySelector(sel) {
    if (sel === '.fa-close') return this.closeBtn || null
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
const FA = mod.default || mod

let pass = 0
const assert = (cond, msg) => {
  if (!cond) { console.error('FAIL:', msg); process.exit(1) }
  pass++
  console.log('ok -', msg)
}

// 1. 未传 ads 时展示组件内置默认广告（零配置自动展示，默认不显示广告标识）
const wBuiltin = new FA()
assert(wBuiltin.isMounted() === true, 'mounts with built-in default ad when ads omitted')
assert(lastAppended.innerHTML.includes('qwen-office-square-20261215.png'), 'builtin default ad image rendered')
assert(lastAppended.innerHTML.includes('utm_content=banner3405'), 'builtin default ad link rendered')
assert(lastAppended.innerHTML.includes('kuaishou-square-20261215.png') === false, 'kuaishou ad removed from built-in defaults')
assert(lastAppended.innerHTML.includes('tencent-cloud-square-20261222-v2.jpg'), 'builtin tencent cloud ad image rendered')
assert(lastAppended.innerHTML.includes('redirect=2446'), 'builtin tencent cloud ad link rendered')
assert(lastAppended.innerHTML.includes('cps_key=89dbec22d9c2065323af8ef35a1f0370'), 'builtin tencent cloud ad keeps cps key')
assert(lastAppended.innerHTML.includes('fa-divider') === true, 'built-in defaults contain two ads with divider')
assert(
  lastAppended.innerHTML.indexOf('qwen-office-square-20261215.png') <
    lastAppended.innerHTML.indexOf('tencent-cloud-square-20261222-v2.jpg'),
  'qwen office ad stays above tencent cloud ad'
)
assert(lastAppended.innerHTML.includes('fa-label') === false, 'builtin default ad hides label by default')
// 显式传空广告仍不渲染空白卡片
const wEmptyArr = new FA({ ads: [] })
assert(wEmptyArr.isMounted() === false, 'renders nothing with empty ads array')
// 只有空白字段的广告同样视为无效
const wBlank = new FA({ ads: [{ src: '   ' }] })
assert(wBlank.isMounted() === false, 'renders nothing for blank ad item')

// 2. 图片广告正常渲染并挂载
const w = new FA({
  ads: [{ src: 'ad.jpg', title: '云服务器特惠', desc: '首年 99 元', href: 'https://example.com' }]
})
assert(w.isMounted() === true, 'mounts with ad data')
assert(lastAppended !== null, 'appended to body')
assert(lastAppended.innerHTML.includes('ad.jpg'), 'ad image src rendered')
assert(lastAppended.innerHTML.includes('云服务器特惠'), 'ad title rendered')
assert(lastAppended.innerHTML.includes('首年 99 元'), 'ad desc rendered')
assert(lastAppended.innerHTML.includes('https://example.com'), 'ad href rendered')
assert(lastAppended.innerHTML.includes('fa-label') === false, 'no ad label by default')
assert(lastAppended.innerHTML.includes('target="_blank"'), 'default target is _blank')
assert(lastAppended.innerHTML.includes('nofollow'), 'external ad link is nofollow/sponsored')

// 3. 没有图片的条目一律忽略（本组件只承载图片广告）
const wNoSrc = new FA({ ads: [{ title: '周刊订阅', desc: '每周一封' }] })
assert(wNoSrc.isMounted() === false, 'item without src is ignored')

// 3.5 无跳转链接的广告渲染为 div（不生成 <a>），只有 desc 也能渲染
const wPlain = new FA({ ads: [{ src: 'plain.jpg', desc: '仅图片与文案' }] })
assert(wPlain.isMounted() === true, 'no-href ad mounts')
assert(lastAppended.innerHTML.includes('<div class="fa-item"'), 'no-href ad renders as div')
assert(lastAppended.innerHTML.includes('fa-desc') === true, 'desc rendered without title')

// 4. 多条广告 → 分隔线；角标、_self、关闭标识
const wMulti = new FA({
  ads: [
    { src: 'a.jpg', title: 'A', badge: '限时' },
    { src: 'b.jpg', title: 'B', href: '/b', target: '_self' }
  ],
  adLabel: false
})
assert(wMulti.isMounted(), 'multi ad mounts')
assert(lastAppended.innerHTML.includes('fa-divider'), 'divider between ads')
assert(lastAppended.innerHTML.includes('fa-tag'), 'badge rendered')
assert(lastAppended.innerHTML.includes('target="_self"'), '_self target respected')
assert(lastAppended.innerHTML.includes('fa-label') === false, 'adLabel:false keeps label hidden')

// 4.5 显式开启标识：压首图左上角，不占独立行
const wLabel = new FA({ ads: [{ src: 'l.jpg', title: 'L' }], adLabel: '广告' })
assert(wLabel.isMounted(), 'labelled ad mounts')
assert(lastAppended.innerHTML.includes('<span class="fa-label">广告</span>'), 'adLabel renders label text')
assert(lastAppended.innerHTML.includes('fa-head') === false, 'label does not take its own row')

// 5. 主题 / 宽度写入 inline 变量
const wTheme = new FA({
  ads: [{ src: 't.jpg', title: 'T' }],
  width: 200,
  offset: 24,
  imageSize: 120,
  imageFit: 'contain',
  theme: { accent: '#e04040' }
})
assert(wTheme.isMounted(), 'themed ad mounts')
const root = lastAppended
assert(root.dataset.position === 'left-center', 'default position is left-center')
assert(root.style.zIndex === '9999', 'default z-index applied')

// 6. XSS：文案与属性转义
const wXss = new FA({
  ads: [{ src: 'x.jpg', title: '<img src=x onerror=alert(1)>', href: 'javascript:alert(1)' }]
})
const html = lastAppended.innerHTML
assert(html.includes('&lt;img src=x onerror=alert(1)&gt;'), 'title html escaped')
assert(html.includes('href="javascript:alert(1)"') === false, 'quote in href escaped (no raw href)')

// 7. close 默认不记住状态
w.close()
assert(w.isMounted() === false, 'close() unmounts')
assert(localStorage.getItem('floating-ad:closed') === null, 'no persistence by default')

// 8. closePersistence 写入 localStorage，下次构造不再渲染
const wP = new FA({ ads: [{ src: 'p.jpg', title: 'P' }], closePersistence: true })
assert(wP.isMounted(), 'persistent ad mounts')
wP.close()
assert(localStorage.getItem('floating-ad:closed') === '1', 'persistence writes mark')
const wP2 = new FA({ ads: [{ src: 'p.jpg', title: 'P' }], closePersistence: true })
assert(wP2.isMounted() === false, 'does not remount when close mark present')
// open() 可强制重新打开
wP2.open()
assert(wP2.isMounted() === true, 'open() re-mounts despite close mark')

// 9. update() 用新配置重渲染（容器不变）
wP2.update({ ads: [{ src: 'u1.jpg', title: 'U1' }, { src: 'u2.jpg', title: 'U2' }] })
assert(wP2.isMounted(), 'update re-mounts')
assert(lastAppended.innerHTML.includes('U1') && lastAppended.innerHTML.includes('U2'), 'update applies new ads')

// 10. 移动端：默认展示，两端都落在左侧垂直居中
global.matchMedia = () => ({ matches: true })
const wMobile = new FA({ ads: [{ src: 'm.jpg', title: 'M' }] })
assert(wMobile.isMounted() === true, 'renders on mobile by default')
assert(lastAppended.dataset.position === 'left-center', 'defaults to left-center on mobile as well')
const wMobileHidden = new FA({ ads: [{ src: 'm.jpg', title: 'M' }], hideOnMobile: true })
assert(wMobileHidden.isMounted() === false, 'hideOnMobile:true hides on mobile')

// 11. 桌面端默认落在左侧垂直居中
global.matchMedia = () => ({ matches: false })
const wDesktop = new FA({ ads: [{ src: 'm.jpg', title: 'M' }] })
assert(wDesktop.isMounted() === true, 'renders on desktop')
assert(lastAppended.dataset.position === 'left-center', 'defaults to left-center on desktop')

console.log(`\nAll ${pass} assertions passed.`)
