(()=>{var it={wechat:{src:"https://cdn.jsdmirror.com/gh/wu529778790/img.shenzjd.com@master/wp/1782738963299-5wrchz.jpg",title:"\u516C\u4F17\u53F7",desc:"\u5173\u6CE8\u516C\u4F17\u53F7\u9632\u5931\u8054"},qq:{src:"https://cdn.jsdmirror.com/gh/wu529778790/img.shenzjd.com@main/blog/img.shenzjd.com-20261219-190708-ogri.png",title:"QQ\u7FA4",desc:"\u626B\u7801\u6216\u70B9\u51FB\u52A0\u5165",href:"https://qm.qq.com/q/dV0X80UB0c"},donate:{src:"https://cdn.jsdmirror.com/gh/wu529778790/img.shenzjd.com@main/img.shenzjd.com-20261210-101944-a5tc.png",title:"\u817E\u8BAF\u9891\u9053",desc:"PanHub \u7F51\u76D8\u641C\u7D22\u9891\u9053"}},ot={bg:"rgba(255, 255, 255, 0.96)",accent:"#333",radius:"12px",border:"rgba(0, 0, 0, 0.1)"},rt=[{href:"https://t.me/shenzjd_com",icon:"tg",title:"Telegram"},{href:"https://github.com/wu529778790",icon:"github",title:"GitHub"},{href:"https://x.com/shenzujiudi",icon:"x",title:"X"}],ge={tg:'<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M21.9 4.6c.3-1.2-.9-2.2-2-1.7L2.7 10.2c-1.2.5-1.1 2.2.1 2.6l4.3 1.4 1.6 5.2c.3 1.1 1.7 1.4 2.5.6l2.4-2.4 4.5 3.3c1 .7 2.4.2 2.7-1L21.9 4.6zM8.6 13.5l8.7-5.4c.1-.1.3.1.2.2l-6.8 6.7c-.2.2-.3.4-.4.7l-.5 2.6c0 .1-.2.1-.2 0l-.9-4.7c-.1-.1 0-.2 0-.1z"/></svg>',github:'<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.8 9.7.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5 4-1.4 6.8-5.2 6.8-9.7C22 6.6 17.5 2 12 2z"/></svg>',x:'<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M17.5 3h3.1l-6.7 7.7L21.8 21h-6.2l-4.8-6.3L5.1 21H2l7.2-8.2L2.5 3h6.3l4.4 5.8L17.5 3zm-1.1 16.1h1.7L8.1 4.7H6.3L16.4 19.1z"/></svg>'};function at(i,e){return i?ge[i]?ge[i]:/^[a-z][a-z0-9+.-]*:\/\//i.test(i)||i.startsWith("data:")?`<img class="fq-link-img" src="${b(i)}" alt="" loading="lazy" />`:i.includes("<")?i:A(i.slice(0,1)):A((e||"\u2022").slice(0,1))}var fe="floating-qr:closed",st="(max-width: 767px)";function lt(){return typeof window>"u"?!1:window.matchMedia?.(st)?.matches??!1}function dt(){if(typeof localStorage>"u")return!1;try{return localStorage.getItem(fe)==="1"}catch{return!1}}function ct(){if(!(typeof localStorage>"u"))try{localStorage.setItem(fe,"1")}catch{}}var F=class i{constructor(e={},t=document.body){this.el=null;this.closeBtn=null;this.handleClose=()=>{this.close()};this.opts=this.resolve(e),!(this.opts.hideOnMobile&&lt())&&(this.opts.closePersistence&&dt()||this.render(t))}isMounted(){return this.el!==null&&this.el.isConnected}close(){this.opts.closePersistence&&ct(),this.destroy()}destroy(){this.closeBtn?.removeEventListener("click",this.handleClose),this.closeBtn=null,this.el?.remove(),this.el=null}update(e){this.destroy();let t=new i(e);this.opts.theme=t.opts.theme,this.opts.themeOverrides=t.opts.themeOverrides,this.opts.position=t.opts.position,this.opts.closePersistence=t.opts.closePersistence,this.opts.hideOnMobile=t.opts.hideOnMobile,this.opts.zIndex=t.opts.zIndex,this.opts.wechat=t.opts.wechat,this.opts.qq=t.opts.qq,this.opts.donate=t.opts.donate,this.opts.links=t.opts.links,this.el=t.el,this.closeBtn=t.closeBtn}resolve(e){let t=(n,o)=>{let r=it[o];return{src:n?.src??r.src,title:n?.title??r.title,desc:n?.desc??r.desc,href:n?.href??r.href}};return{wechat:t(e.wechat,"wechat"),qq:e.qq===!1?null:t(e.qq,"qq"),donate:e.donate?t(e.donate,"donate"):null,position:e.position??"right-center",closePersistence:e.closePersistence??!1,hideOnMobile:e.hideOnMobile??!0,zIndex:e.zIndex??9999,theme:{...ot,...e.theme??{}},themeOverrides:e.theme??{},links:e.links??rt}}render(e=document.body){let{wechat:t,qq:n,donate:o,position:r,zIndex:a,themeOverrides:s,links:l}=this.opts,d=document.createElement("div");d.className="fq-widget",d.dataset.position=r,d.style.zIndex=String(a);let c=[["--fq-bg",s.bg],["--fq-accent",s.accent],["--fq-radius",s.radius],["--fq-border",s.border]];for(let[h,m]of c)m!==void 0&&d.style.setProperty(h,m);let u=[t,n,o].filter(h=>h!=null).map(ht).join('<div class="fq-divider" role="separator"></div>');d.innerHTML=`
      <button class="fq-close" type="button" aria-label="\u5173\u95ED\u6D6E\u7A97">${ut}</button>
      ${u}
      ${l.length?`<div class="fq-links">${l.map(h=>`
        <a class="fq-link" href="${b(h.href)}" title="${b(h.title??"")}" target="_blank" rel="noopener noreferrer">${at(h.icon,h.title)}</a>`).join("")}
        </div>`:""}
    `,this.closeBtn=d.querySelector(".fq-close"),this.closeBtn?.addEventListener("click",this.handleClose),e.appendChild(d),this.el=d}},ut='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';function ht(i){let e=`
        <div class="fq-qr">
          <img class="fq-img" src="${b(i.src)}" alt="${b(i.title)}" loading="lazy" />
        </div>
        <p class="fq-label">${A(i.title)}</p>
        ${i.desc?`<p class="fq-desc">${A(i.desc)}</p>`:""}
      `;return i.href?`<a class="fq-section fq-section-link" href="${b(i.href)}" target="_blank" rel="noopener noreferrer" title="${b(i.title)}">${e}</a>`:`<div class="fq-section">${e}</div>`}function A(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function b(i){return A(i)}var be=`.fq-widget {
  --fq-bg: rgba(255, 255, 255, 0.96);
  --fq-accent: #333;
  --fq-radius: 12px;
  --fq-border: rgba(0, 0, 0, 0.1);
  --fq-offset: 16px;
  --fq-width: 150px;

  position: fixed;
  z-index: 9999;
  box-sizing: border-box;
  width: var(--fq-width);
  padding: 14px;
  background: var(--fq-bg);
  border: 1px solid var(--fq-border);
  border-radius: var(--fq-radius);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei",
    sans-serif;
  color: var(--fq-accent);
  line-height: 1.5;
  color-scheme: light dark;
}

.fq-widget[data-position="right-bottom"] {
  right: var(--fq-offset);
  bottom: var(--fq-offset);
}

.fq-widget[data-position="right-top"] {
  right: var(--fq-offset);
  top: var(--fq-offset);
}

.fq-widget[data-position="left-bottom"] {
  left: var(--fq-offset);
  bottom: var(--fq-offset);
}

.fq-widget[data-position="left-top"] {
  left: var(--fq-offset);
  top: var(--fq-offset);
}

.fq-widget[data-position="right-center"] {
  right: var(--fq-offset);
  top: 50%;
  transform: translateY(-50%);
}

.fq-widget[data-position="left-center"] {
  left: var(--fq-offset);
  top: 50%;
  transform: translateY(-50%);
}

.fq-close {
  position: absolute;
  top: -2px;
  right: -2px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  margin: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: rgba(0, 0, 0, 0.35);
  cursor: pointer;
  transition: color 0.15s ease, opacity 0.15s ease;
}

.fq-close:hover {
  color: rgba(0, 0, 0, 0.7);
}

/* \u89E6\u5C4F\u8BBE\u5907\uFF08\u65E0 hover\uFF09\uFF1A\u5173\u95ED\u6309\u94AE\u5E38\u663E\uFF0C\u4FDD\u8BC1\u53EF\u5173\u95ED */
.fq-close {
  opacity: 1;
}

/* \u652F\u6301 hover \u7684\u8BBE\u5907\uFF08\u9F20\u6807\uFF09\uFF1A\u5E73\u65F6\u9690\u85CF\uFF0C\u60AC\u505C\u5361\u7247\u65F6\u6D6E\u73B0 */
@media (hover: hover) and (pointer: fine) {
  .fq-close {
    opacity: 0;
    pointer-events: none;
  }
  .fq-widget:hover .fq-close,
  .fq-close:focus-visible {
    opacity: 1;
    pointer-events: auto;
  }
}

.fq-section {
  text-align: center;
}

/* \u53EF\u70B9\u51FB\u533A\u5757\uFF08\u5982 QQ \u7FA4\uFF09\uFF1A\u6574\u5757\u8DF3\u8F6C\u52A0\u7FA4\u94FE\u63A5 */
.fq-section-link {
  display: block;
  color: inherit;
  text-decoration: none;
}

.fq-section-link .fq-qr {
  transition: opacity 0.15s ease;
}

.fq-section-link:hover .fq-qr {
  opacity: 0.85;
}

.fq-section-link:hover .fq-label {
  text-decoration: underline;
}

.fq-qr {
  overflow: hidden;
  border-radius: 4px;
}

.fq-img {
  display: block;
  width: 100%;
  height: auto;
}

.fq-label {
  margin: 8px 0 0;
  font-size: 12px;
  font-weight: 500;
  color: var(--fq-accent);
}

.fq-desc {
  margin: 2px 0 0;
  font-size: 11px;
  color: rgba(0, 0, 0, 0.45);
}

.fq-divider {
  height: 1px;
  margin: 10px 0;
  background: var(--fq-border);
}

/* \u5E95\u90E8\u793E\u4EA4\u94FE\u63A5\uFF08Telegram / GitHub / X \u7B49\uFF09 */
.fq-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--fq-border);
}

.fq-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  color: rgba(0, 0, 0, 0.45);
  text-decoration: none;
  transition: color 0.15s ease, background 0.15s ease;
}

.fq-link:hover {
  color: var(--fq-accent);
  background: rgba(0, 0, 0, 0.05);
}

.fq-link svg {
  display: block;
}

.fq-link-img {
  width: 16px;
  height: 16px;
}

.fq-link-txt {
  font-size: 12px;
  line-height: 1;
}

@media (max-width: 767px) {
  .fq-widget {
    width: 120px;
    padding: 10px;
  }
}

/* \u8DDF\u968F\u7CFB\u7EDF\u6DF1\u8272\u6A21\u5F0F \u2014\u2014 \u5FC5\u987B\u653E\u6587\u4EF6\u672B\u5C3E\uFF0C\u786E\u4FDD\u4F18\u5148\u7EA7\u9AD8\u4E8E\u4E0A\u9762\u7684\u6D45\u8272\u89C4\u5219
   (\u4EC5\u5F71\u54CD\u9ED8\u8BA4\u503C\uFF1B\u7528\u6237\u663E\u5F0F\u8BBE\u7F6E\u7684 --fq-* inline \u53D8\u91CF\u4ECD\u4F18\u5148) */
@media (prefers-color-scheme: dark) {
  .fq-widget {
    --fq-bg: rgba(28, 28, 30, 0.96);
    --fq-accent: rgba(255, 255, 255, 0.92);
    --fq-border: rgba(255, 255, 255, 0.14);
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.5);
  }

  .fq-close {
    color: rgba(255, 255, 255, 0.4);
  }

  .fq-close:hover {
    color: rgba(255, 255, 255, 0.8);
  }

  .fq-desc {
    color: rgba(255, 255, 255, 0.55);
  }

  .fq-link {
    color: rgba(255, 255, 255, 0.5);
  }

  .fq-link:hover {
    color: var(--fq-accent);
    background: rgba(255, 255, 255, 0.08);
  }
}
`;var I="floating-qr",mt="__FLOATING_QR_OPTIONS__",ve="__floatingQrAutoInjected__",gt="(max-width: 767px)";function ft(){return window[mt]}function xe(i,e,t){let n=i.getAttribute(e);return n===null?t:n===""||n==="true"||n==="1"}function bt(i,e,t){let n=i.getAttribute(e);if(n===null||n==="")return t;let o=Number(n);return Number.isFinite(o)?o:t}var we=[["theme-bg","bg"],["theme-accent","accent"],["theme-radius","radius"],["theme-border","border"]];function vt(i){if(i===null)return null;let e=i.trim().toLowerCase();return e===""||e==="none"||e==="off"?[]:i.split(",").map(t=>t.trim()).filter(Boolean).map(t=>{let n=/github\.com/i.test(t)?"github":/t\.me/i.test(t)?"tg":/x\.com|twitter\.com/i.test(t)?"x":void 0;return{href:t,icon:n,title:n}})}var T=class extends HTMLElement{constructor(){super();this.widget=null;this.raf=0;this.shadow=this.attachShadow({mode:"open"});let t=document.createElement("style");t.textContent=be,this.shadow.appendChild(t)}static get observedAttributes(){return["position","close-persistence","hide-on-mobile","z-index","wechat-src","wechat-title","wechat-desc","qq","qq-src","qq-title","qq-desc","qq-href","donate-src","donate-title","donate-desc","link-hrefs",...we.map(([t])=>t)]}connectedCallback(){this.renderSoon()}disconnectedCallback(){cancelAnimationFrame(this.raf),this.widget?.destroy(),this.widget=null}attributeChangedCallback(){this.isConnected&&this.renderSoon()}render(){if(!this.isConnected)return;let t=this.buildOptions();t.hideOnMobile&&window.matchMedia?.(gt)?.matches||(this.widget?.destroy(),this.widget=new F(t,this.shadow))}renderSoon(){cancelAnimationFrame(this.raf),this.raf=requestAnimationFrame(()=>this.render())}buildOptions(){let t=ft()??{},n=c=>this.getAttribute(c),o={};for(let[c,p]of we){let u=n(c);u!==null&&(o[p]=u)}let r=(c,p,u=!1)=>{let h=n(`${c}-src`),m=n(`${c}-title`),k=n(`${c}-desc`),x=u?n(`${c}-href`):null;if(h===null&&m===null&&k===null&&x===null)return p;let E={};return h!==null&&(E.src=h),m!==null&&(E.title=m),k!==null&&(E.desc=k),x!==null&&(E.href=x),E},a=n("qq"),s=a!==null&&["false","0","off","none"].includes(a.trim().toLowerCase()),l=n("link-hrefs"),d=vt(l);return{...t,position:n("position")??t.position,closePersistence:xe(this,"close-persistence",t.closePersistence??!1),hideOnMobile:xe(this,"hide-on-mobile",t.hideOnMobile??!0),zIndex:bt(this,"z-index",t.zIndex??9999),theme:{...t.theme??{},...o},wechat:r("wechat",t.wechat),qq:s?!1:r("qq",t.qq,!0),donate:r("donate",t.donate),links:d??t.links}}};function ye(){if(document.documentElement?.getAttribute("data-fq-auto")==="false"||document.querySelector(I)||window[ve])return;window[ve]=!0;let e=document.createElement(I);document.body.appendChild(e)}customElements.get(I)||(customElements.define(I,T),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ye):ye());var ke=[{src:"https://cdn.jsdmirror.com/gh/wu529778790/img.shenzjd.com@main/blog/qwen-office-square-20261215.png",href:"https://qwenwork.cn/download?utm_source=rentuibang&utm_content=banner3405",alt:"\u5343\u95EE\u529E\u516C \xB7 AI \u751F\u6210\u6587\u6863\u4E0E PPT\uFF0C\u7535\u8111\u7AEF\u4E0B\u8F7D\u4F53\u9A8C",target:"_blank"},{src:"https://cdn.jsdmirror.com/gh/wu529778790/img.shenzjd.com@main/blog/tencent-cloud-square-20261222-v2.jpg",href:"https://cloud.tencent.com/act/cps/redirect?redirect=2446&cps_key=89dbec22d9c2065323af8ef35a1f0370",alt:"\u817E\u8BAF\u4E91 \xB7 \u4E91\u4EA7\u54C1\u7CBE\u9009\u798F\u5229\uFF0C\u4E91\u670D\u52A1\u5668\u3001\u6570\u636E\u5E93\u7B49\u591A\u6B3E\u4EA7\u54C1\u7279\u60E0",target:"_blank"}];var xt={bg:"rgba(255, 255, 255, 0.96)",accent:"#333",radius:"12px",border:"rgba(0, 0, 0, 0.1)"},Ee="floating-ad:closed",wt="(max-width: 767px)";function Ae(){return typeof window>"u"?!1:window.matchMedia?.(wt)?.matches??!1}function Te(){if(typeof localStorage>"u")return!1;try{return localStorage.getItem(Ee)==="1"}catch{return!1}}function yt(){if(!(typeof localStorage>"u"))try{localStorage.setItem(Ee,"1")}catch{}}function kt(i){return!!(i&&typeof i=="object"&&i.src?.trim())}function Le(i){return{ads:(Array.isArray(i.ads)?i.ads:[...ke]).filter(kt),position:i.position??"left-center",closePersistence:i.closePersistence??!1,hideOnMobile:i.hideOnMobile??!1,zIndex:i.zIndex??9999,adLabel:i.adLabel===void 0?!1:i.adLabel,imageFit:i.imageFit==="contain"?"contain":"cover",sizeOverrides:{width:Number.isFinite(i.width)?Math.max(80,Number(i.width)):void 0,offset:Number.isFinite(i.offset)?Math.max(0,Number(i.offset)):void 0,imageSize:Number.isFinite(i.imageSize)?Math.max(40,Number(i.imageSize)):void 0},theme:{...xt,...i.theme??{}},themeOverrides:i.theme??{},onClick:i.onClick}}var S=class{constructor(e={},t=document.body){this.el=null;this.closeBtn=null;this.rendered=[];this.handleClose=()=>{this.close()};this.handleImageError=e=>{let t=e.target;if(!t||t.tagName!=="IMG"||!t.classList.contains("fa-img"))return;let n=t.closest(".fa-media");if(!n)return;n.classList.add("fa-media--failed");let o=n.closest(".fa-item");o&&!o.querySelector(".fa-body")&&o.classList.add("fa-item--failed")};this.handleItemClick=e=>{if(!this.opts.onClick)return;let n=e.target?.closest?.(".fa-item");if(!n)return;let o=Number(n.dataset.index),r=this.rendered[o];r&&this.opts.onClick(r,e)};this.opts=Le(e),this.container=t,!(this.opts.hideOnMobile&&Ae())&&(this.opts.closePersistence&&Te()||this.render())}isMounted(){return this.el!==null&&this.el.isConnected}open(){this.isMounted()||this.render()}close(){this.opts.closePersistence&&yt(),this.destroy()}destroy(){this.closeBtn?.removeEventListener("click",this.handleClose),this.closeBtn=null,this.el?.removeEventListener("click",this.handleItemClick),this.el?.removeEventListener("error",this.handleImageError,!0),this.el?.remove(),this.el=null,this.rendered=[]}update(e){this.destroy(),this.opts=Le(e),!(this.opts.hideOnMobile&&Ae())&&(this.opts.closePersistence&&Te()||this.render())}render(){let{ads:e,position:t,zIndex:n,themeOverrides:o,adLabel:r,imageFit:a,sizeOverrides:s}=this.opts;if(e.length===0)return;let l=document.createElement("div");l.className="fa-widget",l.dataset.position=t,l.style.zIndex=String(n),l.style.setProperty("--fa-img-fit",a),s.width!==void 0&&l.style.setProperty("--fa-width",`${s.width}px`),s.offset!==void 0&&l.style.setProperty("--fa-offset",`${s.offset}px`),s.imageSize!==void 0&&l.style.setProperty("--fa-img-size",`${s.imageSize}px`);let d=[["--fa-bg",o.bg],["--fa-accent",o.accent],["--fa-radius",o.radius],["--fa-border",o.border]];for(let[p,u]of d)u!==void 0&&l.style.setProperty(p,u);let c=r?L(String(r)):"";l.innerHTML=`
      <button class="fa-close" type="button" aria-label="\u5173\u95ED\u5E7F\u544A">${Et}</button>
      ${e.map((p,u)=>this.renderItem(p,u,u===0?c:"")).join('<div class="fa-divider" role="separator"></div>')}
    `,this.closeBtn=l.querySelector(".fa-close"),this.closeBtn?.addEventListener("click",this.handleClose),l.addEventListener("click",this.handleItemClick),l.addEventListener("error",this.handleImageError,!0),this.rendered=e,this.container.appendChild(l),this.el=l}renderItem(e,t,n){let o=`<span class="fa-media">
        <img class="fa-img" src="${J(e.src)}" alt="${J(e.alt??e.title??"")}" loading="lazy" decoding="async" />
        ${e.badge?`<span class="fa-tag">${L(e.badge)}</span>`:""}
        ${n?`<span class="fa-label">${n}</span>`:""}
      </span>`,r=e.title||e.desc?`<span class="fa-body">
            ${e.title?`<span class="fa-title">${L(e.title)}</span>`:""}
            ${e.desc?`<span class="fa-desc">${L(e.desc)}</span>`:""}
          </span>`:"",a=`${o}${r}`,s=e.href?At(e.href):null;if(s){let l=e.target==="_self"?"_self":"_blank",d=l==="_blank"?' rel="noopener noreferrer nofollow sponsored"':' rel="nofollow sponsored"';return`<a class="fa-item" href="${J(s)}" target="${l}"${d} data-index="${t}">${a}</a>`}return`<div class="fa-item" data-index="${t}">${a}</div>`}},Et='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';function At(i){let e=i.trim();if(!e)return null;let t=e.replace(/[\s\u0000-\u001f]/g,"").toLowerCase();return/^(javascript|data|vbscript|file):/.test(t)?null:e}function L(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function J(i){return L(i)}var Se=`.fa-widget {
  --fa-bg: rgba(255, 255, 255, 0.96);
  --fa-accent: #333;
  --fa-radius: 12px;
  --fa-border: rgba(0, 0, 0, 0.1);
  --fa-offset: 16px;
  --fa-width: 150px;
  /* \u56FE\u7247\u8FB9\u957F\u4E0A\u9650\uFF1A\u9ED8\u8BA4 100% \u8BA9\u56FE\u7247\u94FA\u6EE1\u5361\u7247\uFF08\u65E0\u5185\u8FB9\u8DDD\uFF09\uFF0C
     \u663E\u5F0F\u4F20 imageSize / --fa-img-size \u65F6\u624D\u5C0F\u4E8E\u5361\u7247\u5BBD\u5EA6\u5E76\u5C45\u4E2D */
  --fa-img-size: 100%;
  --fa-img-fit: cover;

  position: fixed;
  z-index: 9999;
  box-sizing: border-box;
  width: var(--fa-width);
  padding: 0;
  overflow: hidden;
  background: var(--fa-bg);
  border: 1px solid var(--fa-border);
  border-radius: var(--fa-radius);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei",
    sans-serif;
  color: var(--fa-accent);
  line-height: 1.5;
  color-scheme: light dark;
  transition: box-shadow 0.2s ease;
}

.fa-widget:hover {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
}

.fa-widget[data-position="right-bottom"] {
  right: var(--fa-offset);
  bottom: var(--fa-offset);
}

.fa-widget[data-position="right-top"] {
  right: var(--fa-offset);
  top: var(--fa-offset);
}

.fa-widget[data-position="left-bottom"] {
  left: var(--fa-offset);
  bottom: var(--fa-offset);
}

.fa-widget[data-position="left-top"] {
  left: var(--fa-offset);
  top: var(--fa-offset);
}

.fa-widget[data-position="right-center"] {
  right: var(--fa-offset);
  top: 50%;
  transform: translateY(-50%);
}

.fa-widget[data-position="left-center"] {
  left: var(--fa-offset);
  top: 50%;
  transform: translateY(-50%);
}

.fa-close {
  position: absolute;
  top: 6px;
  right: 6px;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  margin: 0;
  border: none;
  border-radius: 50%;
  /* \u56FE\u7247\u94FA\u6EE1\u5361\u7247\u540E\u6309\u94AE\u538B\u5728\u56FE\u4E0A\uFF0C\u7528\u534A\u900F\u660E\u5E95\u4FDD\u8BC1\u4EFB\u4F55\u56FE\u90FD\u80FD\u770B\u6E05 */
  background: rgba(0, 0, 0, 0.38);
  color: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  cursor: pointer;
  transition: background 0.15s ease, opacity 0.15s ease;
}

.fa-close:hover {
  background: rgba(0, 0, 0, 0.58);
  color: #fff;
}

/* \u89E6\u5C4F\u8BBE\u5907\uFF08\u65E0 hover\uFF09\uFF1A\u5173\u95ED\u6309\u94AE\u5E38\u663E\uFF0C\u4FDD\u8BC1\u53EF\u5173\u95ED */
.fa-close {
  opacity: 1;
}

/* \u652F\u6301 hover \u7684\u8BBE\u5907\uFF08\u9F20\u6807\uFF09\uFF1A\u5E73\u65F6\u9690\u85CF\uFF0C\u60AC\u505C\u5361\u7247\u65F6\u6D6E\u73B0 */
@media (hover: hover) and (pointer: fine) {
  .fa-close {
    opacity: 0;
    pointer-events: none;
  }
  .fa-widget:hover .fa-close,
  .fa-close:focus-visible {
    opacity: 1;
    pointer-events: auto;
  }
}

/* \u300C\u5E7F\u544A\u300D\u6807\u8BC6\uFF1A\u538B\u5728\u9996\u56FE\u5DE6\u4E0A\u89D2\uFF0C\u4E0D\u5360\u6392\u7248\u884C\u9AD8
   \uFF08\u300A\u5E7F\u544A\u6CD5\u300B\u8981\u6C42\u5E7F\u544A\u53EF\u8BC6\u522B\uFF0C\u6807\u8BC6\u4FDD\u7559\uFF0C\u4F46\u4E0D\u5FC5\u5355\u72EC\u5360\u4E00\u884C\uFF09 */
.fa-label {
  position: absolute;
  top: 6px;
  left: 6px;
  z-index: 1;
  display: inline-block;
  font-size: 10px;
  line-height: 1;
  letter-spacing: 0.06em;
  padding: 3px 5px;
  border-radius: 4px;
  background: rgba(0, 0, 0, 0.45);
  color: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  pointer-events: none;
}

.fa-item {
  display: block;
  text-decoration: none;
  color: inherit;
  border-radius: 8px;
}

a.fa-item {
  cursor: pointer;
}

/* \u56FE\u7247\u6B63\u65B9\u5F62\uFF0C\u9ED8\u8BA4\u94FA\u6EE1\u5361\u7247\u5BBD\u5EA6\uFF08\u5361\u7247\u65E0\u5185\u8FB9\u8DDD\uFF09\uFF1B
   \u663E\u5F0F\u4F20 imageSize \u65F6\u4F5C\u4E3A\u8FB9\u957F\u4E0A\u9650\uFF0C\u56FE\u7247\u5728\u5361\u7247\u5185\u5C45\u4E2D */
.fa-media {
  position: relative;
  display: block;
  width: 100%;
  max-width: var(--fa-img-size, 100%);
  aspect-ratio: 1 / 1;
  margin: 0 auto;
  overflow: hidden;
  border-radius: 0;
  background: rgba(0, 0, 0, 0.04);
}

.fa-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: var(--fa-img-fit, cover);
  transition: transform 0.25s ease;
}

a.fa-item:hover .fa-img {
  transform: scale(1.04);
}

/* \u56FE\u7247\u52A0\u8F7D\u5931\u8D25\uFF1A\u9690\u85CF\u7A7A\u56FE\u6846\uFF0C\u53EA\u7559\u6587\u5B57\uFF1B\u8FDE\u6587\u5B57\u90FD\u6CA1\u6709\u5C31\u6574\u6761\u9690\u85CF */
.fa-media--failed,
.fa-item--failed {
  display: none;
}

.fa-tag {
  position: absolute;
  top: 6px;
  /* \u8BA9\u5F00\u5173\u95ED\u6309\u94AE\uFF08\u53F3\u4E0A\u89D2 6px + 22px\uFF09 */
  right: 34px;
  padding: 1px 6px;
  font-size: 10px;
  line-height: 1.5;
  border-radius: 999px;
  background: var(--fa-accent);
  color: var(--fa-bg);
}

/* \u5361\u7247\u5DF2\u65E0\u5185\u8FB9\u8DDD\uFF0C\u6587\u5B57\u533A\u81EA\u5E26\u5DE6\u53F3\u7559\u767D */
.fa-body {
  display: block;
  padding: 8px 12px 12px;
  text-align: left;
}

.fa-item > .fa-body:first-child {
  padding-top: 12px;
}

.fa-title {
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: var(--fa-accent);
}

.fa-desc {
  display: block;
  margin-top: 2px;
  font-size: 11px;
  color: rgba(0, 0, 0, 0.45);
}

.fa-divider {
  height: 1px;
  margin: 4px 12px;
  background: var(--fa-border);
}

/* \u79FB\u52A8\u7AEF\uFF1A\u6BD4\u684C\u9762\u7565\u5C0F\u4E00\u53F7\uFF08\u5361\u7247 140 / \u56FE\u7247\u94FA\u6EE1 / \u8DDD\u8FB9 12\uFF09\uFF0C\u7F3A\u7701\u540C\u6837\u843D\u5728\u5DE6\u4FA7\u5782\u76F4\u5C45\u4E2D */
@media (max-width: 767px) {
  .fa-widget {
    --fa-width: 140px;
    --fa-offset: 12px;
  }

  /* \u89E6\u5C4F\u70B9\u6309\u533A\u57DF\u7A0D\u653E\u5927 */
  .fa-close {
    width: 24px;
    height: 24px;
  }
}

/* \u8DDF\u968F\u7CFB\u7EDF\u6DF1\u8272\u6A21\u5F0F \u2014\u2014 \u5FC5\u987B\u653E\u6587\u4EF6\u672B\u5C3E\uFF0C\u786E\u4FDD\u4F18\u5148\u7EA7\u9AD8\u4E8E\u4E0A\u9762\u7684\u6D45\u8272\u89C4\u5219
   (\u4EC5\u5F71\u54CD\u9ED8\u8BA4\u503C\uFF1B\u7528\u6237\u663E\u5F0F\u8BBE\u7F6E\u7684 --fa-* inline \u53D8\u91CF\u4ECD\u4F18\u5148) */
@media (prefers-color-scheme: dark) {
  .fa-widget {
    --fa-bg: rgba(28, 28, 30, 0.96);
    --fa-accent: rgba(255, 255, 255, 0.92);
    --fa-border: rgba(255, 255, 255, 0.14);
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.5);
  }

  .fa-widget:hover {
    box-shadow: 0 6px 22px rgba(0, 0, 0, 0.6);
  }

  .fa-media {
    background: rgba(255, 255, 255, 0.06);
  }

  .fa-desc {
    color: rgba(255, 255, 255, 0.55);
  }
}
`;var B="floating-ad",Lt="__FLOATING_AD_OPTIONS__",Me="__floatingAdAutoInjected__",St="(max-width: 767px)";function Mt(){return window[Lt]}function Oe(i,e,t){let n=i.getAttribute(e);return n===null?t:n===""||n==="true"||n==="1"}function Ot(i,e,t){let n=i.getAttribute(e);if(n===null||n==="")return t;let o=Number(n);return Number.isFinite(o)?o:t}function X(i,e){let t=i.getAttribute(e);if(t===null||t==="")return;let n=Number(t);return Number.isFinite(n)?n:void 0}var qe=[["theme-bg","bg"],["theme-accent","accent"],["theme-radius","radius"],["theme-border","border"]];function qt(i){if(i===null)return null;let e=i.trim();if(!e)return null;try{let t=JSON.parse(e);if(Array.isArray(t))return t;if(t&&typeof t=="object")return[t]}catch{}return null}function Ct(i,e){if(i===null)return e;let t=i.trim();return!t||t==="true"?"\u5E7F\u544A":/^(false|none|off|0)$/i.test(t)?!1:t}var M=class extends HTMLElement{constructor(){super();this.widget=null;this.raf=0;this.shadow=this.attachShadow({mode:"open"});let t=document.createElement("style");t.textContent=Se,this.shadow.appendChild(t)}static get observedAttributes(){return["position","close-persistence","hide-on-mobile","z-index","ad-label","width","offset","image-fit","image-size","ad-src","ad-title","ad-desc","ad-href","ad-target","ad-badge","ads-json",...qe.map(([t])=>t)]}connectedCallback(){this.renderSoon()}disconnectedCallback(){cancelAnimationFrame(this.raf),this.widget?.destroy(),this.widget=null}attributeChangedCallback(){this.isConnected&&this.renderSoon()}open(){this.widget?.isMounted()||(this.widget?.destroy(),this.widget=new S(this.buildOptions(),this.shadow))}close(){this.widget?.close()}render(){if(!this.isConnected)return;let t=this.buildOptions();t.hideOnMobile&&window.matchMedia?.(St)?.matches||(this.widget?.destroy(),this.widget=new S(t,this.shadow))}renderSoon(){cancelAnimationFrame(this.raf),this.raf=requestAnimationFrame(()=>this.render())}buildOptions(){let t=Mt()??{},n=c=>this.getAttribute(c),o={};for(let[c,p]of qe){let u=n(c);u!==null&&(o[p]=u)}let r=qt(n("ads-json")),a=this.readSingleAd(),s=r??(a?[a]:t.ads),l=n("image-fit"),d=l==="contain"||l==="cover"?l:t.imageFit;return{...t,ads:s,position:n("position")??t.position,closePersistence:Oe(this,"close-persistence",t.closePersistence??!1),hideOnMobile:Oe(this,"hide-on-mobile",t.hideOnMobile??!1),zIndex:Ot(this,"z-index",t.zIndex??9999),width:X(this,"width")??t.width,offset:X(this,"offset")??t.offset,imageFit:d,imageSize:X(this,"image-size")??t.imageSize,adLabel:Ct(n("ad-label"),t.adLabel??!1),theme:{...t.theme??{},...o}}}readSingleAd(){let t=this.getAttribute("ad-src");if(t===null||!t.trim())return null;let n=this.getAttribute("ad-title"),o=this.getAttribute("ad-desc"),r=this.getAttribute("ad-href"),a=this.getAttribute("ad-badge"),s=this.getAttribute("ad-target"),l={src:t};return n!==null&&(l.title=n),o!==null&&(l.desc=o),r!==null&&(l.href=r),a!==null&&(l.badge=a),(s==="_self"||s==="_blank")&&(l.target=s),l}};function Ce(){if(document.documentElement?.getAttribute("data-fa-auto")==="false"||document.querySelector(B)||window[Me])return;window[Me]=!0;let e=document.createElement(B);document.body.appendChild(e)}customElements.get(B)||(customElements.define(B,M),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ce):Ce());var zt="\u5C0F\u6C34\u7BA1\u670D\u52A1\u5668\u625B\u4E0D\u4F4F\u4E86\uFF0C\u5982\u679C\u672C\u7AD9\u5BF9\u4F60\u6709\u7528\u5C31\u652F\u6301\u4E00\u4E0B\uFF0C\u8BA9\u5B83\u518D\u591A\u625B\u51E0\u5929\u3002",Ht={src:"https://cdn.jsdmirror.com/gh/wu529778790/img.shenzjd.com@master/blog/imgx-20260817-165134-105w.png",alt:"\u8D5E\u8D4F\u7801"},Rt={bg:"#fff",accent:"#185fa5",radius:"16px",border:"rgba(0, 0, 0, 0.1)",overlay:"rgba(0, 0, 0, 0.4)",titleColor:"#1f1f1f",textColor:"#555"},O=class{constructor(e={},t=document.body){this.mask=null;this.closeBtn=null;this.timer=null;this.escHandler=null;this.handleClose=()=>{this.close()};this.handleMaskClick=e=>{e.target===this.mask&&this.close()};this.opts=this.resolve(e),this.container=t;let n=()=>this.render();this.opts.delay>0?this.timer=setTimeout(n,this.opts.delay):n()}isOpen(){return this.mask!==null&&this.mask.isConnected}show(){this.isOpen()||(this.timer&&(clearTimeout(this.timer),this.timer=null),this.render())}close(){this.destroy(),this.opts.onClose?.()}destroy(){this.timer&&(clearTimeout(this.timer),this.timer=null),this.escHandler&&(document.removeEventListener("keydown",this.escHandler),this.escHandler=null),this.closeBtn?.removeEventListener("click",this.handleClose),this.closeBtn=null,this.mask?.remove(),this.mask=null}resolve(e){let t=e.qr??Ht;return{title:e.title??"\u5C0F\u6C34\u7BA1\u8BF7\u6C42\u652F\u63F4",content:e.content??zt,contentHtml:e.contentHtml??"",qr:{src:t.src,alt:t.alt??"\u8D5E\u8D4F\u7801"},width:e.width??380,maskClosable:e.maskClosable??!0,closeOnEsc:e.closeOnEsc??!0,showClose:e.showClose??!0,delay:e.delay??0,zIndex:e.zIndex??1e4,theme:{...Rt,...e.theme??{}},onClose:e.onClose}}render(){let{width:e,zIndex:t,theme:n,showClose:o,maskClosable:r}=this.opts,a=document.createElement("div");a.className="fm-mask",a.style.zIndex=String(t),a.style.setProperty("--fm-overlay",n.overlay),a.style.setProperty("--fm-bg",n.bg),a.style.setProperty("--fm-accent",n.accent),a.style.setProperty("--fm-radius",n.radius),a.style.setProperty("--fm-border",n.border),a.style.setProperty("--fm-title-color",n.titleColor),a.style.setProperty("--fm-text-color",n.textColor),a.style.setProperty("--fm-width",`${e}px`),r&&a.addEventListener("click",this.handleMaskClick),a.innerHTML=`
      <div class="fm-modal" role="dialog" aria-modal="true" aria-label="${ee(this.opts.title)}">
        ${o?`<button class="fm-close" type="button" aria-label="\u5173\u95ED\u5F39\u7A97">${Ft}</button>`:""}
        <p class="fm-title">${Z(this.opts.title)}</p>
        <div class="fm-content">${this.buildContent()}</div>
        ${this.buildQR()}
      </div>
    `,this.closeBtn=a.querySelector(".fm-close"),this.closeBtn?.addEventListener("click",this.handleClose),this.container.appendChild(a),this.mask=a,this.opts.closeOnEsc&&(this.escHandler=s=>{s.key==="Escape"&&this.close()},document.addEventListener("keydown",this.escHandler))}buildContent(){return this.opts.contentHtml?this.opts.contentHtml:Z(this.opts.content).replace(/\n/g,"<br>")}buildQR(){let{qr:e}=this.opts;return`
      <div class="fm-qr">
        <img class="fm-qr-img" src="${ee(e.src)}" alt="${ee(e.alt)}" loading="lazy" />
      </div>
    `}},Ft='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';function Z(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ee(i){return Z(i)}var ze=`.fm-mask {
  --fm-overlay: rgba(0, 0, 0, 0.4);
  --fm-bg: #fff;
  --fm-accent: #185fa5;
  --fm-radius: 16px;
  --fm-border: rgba(0, 0, 0, 0.1);
  --fm-title-color: #1f1f1f;
  --fm-text-color: #555;
  --fm-width: 380px;

  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  box-sizing: border-box;
  background: var(--fm-overlay);
  animation: fm-fade-in 0.18s ease;
}

.fm-modal {
  position: relative;
  box-sizing: border-box;
  width: var(--fm-width);
  max-width: 92vw;
  max-height: 88vh;
  overflow-y: auto;
  padding: 28px 28px 24px;
  background: var(--fm-bg);
  border: 1px solid var(--fm-border);
  border-radius: var(--fm-radius);
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);
  text-align: center;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei",
    sans-serif;
  line-height: 1.6;
  animation: fm-rise-in 0.22s ease;
}

.fm-close {
  position: absolute;
  top: 12px;
  right: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  margin: 0;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: rgba(0, 0, 0, 0.35);
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.fm-close:hover {
  background: rgba(0, 0, 0, 0.06);
  color: rgba(0, 0, 0, 0.7);
}

.fm-title {
  margin: 0 0 12px;
  font-size: 17px;
  font-weight: 500;
  color: var(--fm-title-color);
}

.fm-content {
  margin: 0 0 18px;
  font-size: 13px;
  color: var(--fm-text-color);
}

.fm-qr {
  margin: 0 auto 14px;
  width: 190px;
  max-width: 100%;
}

.fm-qr-img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 8px;
}

@keyframes fm-fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes fm-rise-in {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 480px) {
  .fm-modal {
    padding: 24px 20px 20px;
  }

  .fm-qr {
    width: 160px;
  }
}
`;var P="floating-modal",Bt="__FLOATING_MODAL_OPTIONS__",He="__floatingModalAutoInjected__";function Pt(){return window[Bt]}function N(i,e,t){let n=i.getAttribute(e);return n===null?t:n===""||n==="true"||n==="1"}function te(i,e,t){let n=i.getAttribute(e);if(n===null||n==="")return t;let o=Number(n);return Number.isFinite(o)?o:t}var Re=[["theme-bg","bg"],["theme-accent","accent"],["theme-radius","radius"],["theme-border","border"],["theme-overlay","overlay"],["theme-title-color","titleColor"],["theme-text-color","textColor"]],q=class extends HTMLElement{constructor(){super();this.widget=null;this.raf=0;this.shadow=this.attachShadow({mode:"open"});let t=document.createElement("style");t.textContent=ze,this.shadow.appendChild(t)}static get observedAttributes(){return["auto-show","title","content","content-html","qr-src","qr-alt","width","mask-closable","close-on-esc","show-close","delay","z-index",...Re.map(([t])=>t)]}connectedCallback(){this.renderSoon()}disconnectedCallback(){cancelAnimationFrame(this.raf),this.widget?.destroy(),this.widget=null}attributeChangedCallback(){this.isConnected&&this.renderSoon()}show(){this.widget?.isOpen()||(this.widget?.destroy(),this.widget=new O(this.buildOptions(),this.shadow))}close(){this.widget?.close()}render(){this.isConnected&&N(this,"auto-show",!0)&&(this.widget?.destroy(),this.widget=new O(this.buildOptions(),this.shadow))}renderSoon(){cancelAnimationFrame(this.raf),this.raf=requestAnimationFrame(()=>this.render())}buildOptions(){let t=Pt()??{},n=l=>this.getAttribute(l),o={};for(let[l,d]of Re){let c=n(l);c!==null&&(o[d]=c)}let r=n("qr-src"),a=n("qr-alt"),s=r===null&&a===null?t.qr:{src:r??t.qr?.src??"",alt:a??t.qr?.alt};return{...t,title:n("title")??t.title,content:n("content")??t.content,contentHtml:n("content-html")??t.contentHtml,qr:s,width:te(this,"width",t.width??380),maskClosable:N(this,"mask-closable",t.maskClosable??!0),closeOnEsc:N(this,"close-on-esc",t.closeOnEsc??!0),showClose:N(this,"show-close",t.showClose??!0),delay:te(this,"delay",t.delay??0),zIndex:te(this,"z-index",t.zIndex??1e4),theme:{...t.theme??{},...o}}}};function Fe(){if(document.documentElement?.getAttribute("data-fm-auto")==="false"||document.querySelector(P)||window[He])return;window[He]=!0;let e=document.createElement(P);document.body.appendChild(e)}customElements.get(P)||(customElements.define(P,q),document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Fe):Fe());var Nt="https://cdn.jsdmirror.com/gh/wu529778790/img.shenzjd.com@master/reward-unlock-qr.jpg",_t="\u5E2E\u5E2E\u5C0F\u6C34\u7BA1\u670D\u52A1\u5668\u5427",Ut="\u670D\u52A1\u5668\u6210\u672C\u4E0D\u5C0F\uFF0C\u5982\u679C\u89C9\u5F97\u597D\u7528\uFF0C\u5FAE\u4FE1\u626B\u7801\u770B\u4E2A\u89C6\u9891\u652F\u6301\u4E00\u4E0B\u5427\u3002",zn="",$t="\u5FAE\u4FE1\u626B\u7801\uFF0C\u5728\u5C0F\u7A0B\u5E8F\u5185\u89C2\u770B\u89C6\u9891",Gt="\u4E0B\u6B21\u4E00\u5B9A",jt="\u770B\u5B8C\u5566\uFF0C\u652F\u6301\u4F5C\u8005",Dt={bg:"#fff",accent:"#185fa5",radius:"16px",border:"rgba(0, 0, 0, 0.1)",overlay:"rgba(0, 0, 0, 0.4)",titleColor:"#1f1f1f",textColor:"#555"},U=class{constructor(e={},t=document.body){this.mask=null;this.status="idle";this.escHandler=null;this.destroyed=!1;this.opts=this.resolve(e),this.container=t}getState(){return this.status}isOpen(){return this.mask!==null&&this.mask.isConnected}unlock(){return this.show(),Promise.resolve({ok:!0,ticket:null,grant:null})}show(){this.destroyed||this.isOpen()||(this.render(),this.status="open")}close(){this.teardown()}destroy(){this.destroyed=!0,this.teardown()}resolve(e){return{qrSrc:e.qrSrc??Nt,title:e.title??_t,content:e.content??Ut,contentHtml:e.contentHtml??"",loadingText:e.loadingText??"",hint:e.hint??$t,dismissText:e.dismissText??Gt,confirmText:e.confirmText??jt,hideActions:e.hideActions??!1,width:e.width??380,zIndex:e.zIndex??1e4,theme:{...Dt,...e.theme??{}}}}render(){let{width:e,zIndex:t,theme:n}=this.opts,o=document.createElement("div");o.className="fu-mask",o.style.zIndex=String(t),o.style.setProperty("--fu-overlay",n.overlay),o.style.setProperty("--fu-bg",n.bg),o.style.setProperty("--fu-accent",n.accent),o.style.setProperty("--fu-radius",n.radius),o.style.setProperty("--fu-border",n.border),o.style.setProperty("--fu-title-color",n.titleColor),o.style.setProperty("--fu-text-color",n.textColor),o.style.setProperty("--fu-width",`${e}px`),o.innerHTML=`
      <div class="fu-modal" role="dialog" aria-modal="true" aria-label="${Ie(this.opts.title)}">
        <button class="fu-close" type="button" aria-label="\u5173\u95ED">\xD7</button>
        <p class="fu-title">${v(this.opts.title)}</p>
        ${this.opts.loadingText?`<div class="fu-loading"><span class="fu-spinner" aria-hidden="true"></span><span class="fu-loading-text">${v(this.opts.loadingText)}</span></div>`:""}
        ${this.opts.content?`<div class="fu-content">${this.buildContent()}</div>`:""}
        <div class="fu-qr"><img class="fu-qr-img" alt="\u652F\u6301\u4E8C\u7EF4\u7801" src="${Ie(this.opts.qrSrc)}" /></div>
        ${this.opts.hint?`<div class="fu-hint">${v(this.opts.hint)}</div>`:""}
        ${this.opts.hideActions?"":`<div class="fu-actions">
          <button class="fu-btn fu-btn-ghost" type="button">${v(this.opts.dismissText)}</button>
          <button class="fu-btn fu-btn-primary" type="button">${v(this.opts.confirmText)}</button>
        </div>`}
      </div>
    `,o.querySelector(".fu-close")?.addEventListener("click",()=>this.close()),o.querySelector(".fu-btn-ghost")?.addEventListener("click",()=>this.close()),o.querySelector(".fu-btn-primary")?.addEventListener("click",()=>this.close()),o.addEventListener("click",r=>{r.target===o&&this.close()}),this.escHandler=r=>{r.key==="Escape"&&this.close()},document.addEventListener("keydown",this.escHandler),this.container.appendChild(o),this.mask=o,Wt()}teardown(){this.escHandler&&(document.removeEventListener("keydown",this.escHandler),this.escHandler=null),this.mask?.remove(),this.mask=null,this.status="idle",Qt()}buildContent(){return this.opts.contentHtml?this.opts.contentHtml:v(this.opts.content).replace(/\n/g,"<br>")}},_=0,w=null;function Wt(){if(_+=1,w)return;let e=document.body.style;w={top:e.top,left:e.left,width:e.width,position:e.position,scrollY:window.scrollY},e.top=`-${w.scrollY}px`,e.left="0",e.width="100%",e.position="fixed"}function Qt(){if(_<=0||(_-=1,_>0||!w))return;let e=document.body.style,t=w;w=null,e.top=t.top,e.left=t.left,e.width=t.width,e.position=t.position,t.scrollY>0&&requestAnimationFrame(()=>window.scrollTo(0,t.scrollY))}function v(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Ie(i){return v(i)}var Be=`.fu-mask {
  --fu-overlay: rgba(0, 0, 0, 0.4);
  --fu-bg: #fff;
  --fu-accent: #185fa5;
  --fu-radius: 16px;
  --fu-border: rgba(0, 0, 0, 0.1);
  --fu-title-color: #1f1f1f;
  --fu-text-color: #555;
  --fu-width: 380px;

  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  box-sizing: border-box;
  background: var(--fu-overlay);
  animation: fu-fade-in 0.18s ease;
}

.fu-modal {
  position: relative;
  box-sizing: border-box;
  width: var(--fu-width);
  max-width: 92vw;
  max-height: 88vh;
  overflow-y: auto;
  padding: 28px 28px 24px;
  background: var(--fu-bg);
  border: 1px solid var(--fu-border);
  border-radius: var(--fu-radius);
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.08);
  text-align: center;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei",
    sans-serif;
  line-height: 1.6;
  animation: fu-rise-in 0.22s ease;
}

.fu-close {
  position: absolute;
  top: 10px;
  right: 12px;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  background: transparent;
  color: #999;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  border-radius: 8px;
  transition: color 0.15s ease, background 0.15s ease;
}

.fu-close:hover {
  color: var(--fu-accent);
  background: rgba(0, 0, 0, 0.05);
}

.fu-title {
  margin: 0 0 12px;
  font-size: 17px;
  font-weight: 500;
  color: var(--fu-title-color);
}

.fu-content {
  margin: 0 0 18px;
  font-size: 13px;
  color: var(--fu-text-color);
}

/* loading \u63D0\u793A\u533A\uFF08spinner + \u6587\u6848\uFF09 */
.fu-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: -4px 0 14px;
  font-size: 13px;
  color: var(--fu-text-color);
}

.fu-loading-text {
  line-height: 1.2;
}

.fu-spinner {
  flex-shrink: 0;
  width: 15px;
  height: 15px;
  box-sizing: border-box;
  border: 2px solid rgba(0, 0, 0, 0.12);
  border-top-color: var(--fu-accent);
  border-radius: 50%;
  animation: fu-spin 0.8s linear infinite;
}

@keyframes fu-spin {
  to {
    transform: rotate(360deg);
  }
}

.fu-qr {
  margin: 0 auto 14px;
  width: 190px;
  max-width: 100%;
}

.fu-qr-img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 8px;
}

.fu-hint {
  display: block;
  font-size: 12px;
  color: var(--fu-text-color);
}

.fu-actions {
  display: flex;
  gap: 10px;
  margin-top: 16px;
}

.fu-btn {
  flex: 1;
  min-width: 0;
  padding: 9px 8px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  cursor: pointer;
  transition: opacity 0.15s ease, background 0.15s ease, border-color 0.15s ease;
  box-sizing: border-box;
}

.fu-btn-ghost {
  border: 1px solid var(--fu-border);
  background: transparent;
  color: var(--fu-text-color);
}

.fu-btn-ghost:hover {
  border-color: var(--fu-accent);
  color: var(--fu-accent);
}

.fu-btn-primary {
  border: none;
  background: var(--fu-accent);
  color: #fff;
}

.fu-btn-primary:hover {
  opacity: 0.85;
}

@keyframes fu-fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes fu-rise-in {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 480px) {
  .fu-modal {
    padding: 24px 20px 20px;
  }

  .fu-qr {
    width: 160px;
  }
}
`;var Pe="floating-unlock",Kt="__FLOATING_UNLOCK_OPTIONS__";function Vt(){return window[Kt]}function Ne(i,e,t){let n=i.getAttribute(e);if(n===null||n==="")return t;let o=Number(n);return Number.isFinite(o)?o:t}var _e=[["theme-bg","bg"],["theme-accent","accent"],["theme-radius","radius"],["theme-border","border"],["theme-overlay","overlay"],["theme-title-color","titleColor"],["theme-text-color","textColor"]],C=class extends HTMLElement{constructor(){super();this.widget=null;this.shadow=this.attachShadow({mode:"open"});let t=document.createElement("style");t.textContent=Be,this.shadow.appendChild(t)}static get observedAttributes(){return["qr-src","title","content","content-html","loading-text","hint","btn-dismiss","btn-confirm","hide-actions","width","z-index",..._e.map(([t])=>t)]}disconnectedCallback(){this.widget?.destroy(),this.widget=null}unlock(){return this.ensureWidget().show(),Promise.resolve({ok:!0,ticket:null,grant:null})}show(){this.ensureWidget().show()}close(){this.widget?.close()}ensureWidget(){return this.widget?.destroy(),this.widget=new U(this.buildOptions(),this.shadow),this.widget}buildOptions(){let t=Vt()??{},n=r=>this.getAttribute(r),o={};for(let[r,a]of _e){let s=n(r);s!==null&&(o[a]=s)}return{...t,qrSrc:n("qr-src")??t.qrSrc,title:n("title")??t.title,content:n("content")??t.content,contentHtml:n("content-html")??t.contentHtml,loadingText:n("loading-text")??t.loadingText,hint:n("hint")??t.hint,dismissText:n("btn-dismiss")??t.dismissText,confirmText:n("btn-confirm")??t.confirmText,hideActions:this.hasAttribute("hide-actions")||t.hideActions===!0,width:Ne(this,"width",t.width??380),zIndex:Ne(this,"z-index",t.zIndex??1e4),theme:{...t.theme??{},...o}}}};customElements.get(Pe)||customElements.define(Pe,C);function ne(){if(typeof window<"u")return window.WxAuth}var $=`/* ============================================================
  user-avatar \u7EC4\u4EF6\u6837\u5F0F
  \u5168\u90E8\u4E3B\u9898\u901A\u8FC7 --ua-* CSS \u53D8\u91CF\u9A71\u52A8\uFF0C\u76F4\u63A5\u8986\u76D6\u53D8\u91CF\u5373\u53EF\u6362\u80A4\u3002

  \u6DF1\u6D45\u8272\u81EA\u9002\u5E94\uFF1A
  - \u9ED8\u8BA4\u503C\u7528 light-dark(\u6D45\u8272, \u6DF1\u8272)\uFF0C\u989C\u8272\u968F\u5BBF\u4E3B\u9875\u9762\u58F0\u660E\u7684 color-scheme \u5207\u6362\uFF1A
    \u5BBF\u4E3B\u58F0\u660E color-scheme: light / dark \u65F6\u7EC4\u4EF6\u5BF9\u5E94\u4F7F\u7528\u6D45\u8272 / \u6DF1\u8272\u4E3B\u9898\uFF1B
    \u5BBF\u4E3B\u672A\u58F0\u660E\u65F6\u7EE7\u627F UA \u9ED8\u8BA4\uFF0C\u8DDF\u968F\u7CFB\u7EDF prefers-color-scheme\uFF1B
  - \u4E0D\u652F\u6301 light-dark() \u7684\u8001\u6D4F\u89C8\u5668\uFF0C\u7531\u4E0B\u65B9 @media (prefers-color-scheme: dark)
    \u515C\u5E95\u4E3A\u7EAF\u6DF1\u8272\u503C\uFF1B
  - \u7528\u6237\u663E\u5F0F\u4F20\u5165 theme / \u8986\u76D6 --ua-* \u53D8\u91CF\u65F6\u4F18\u5148\u7EA7\u6700\u9AD8\uFF0C\u4E0D\u968F\u7CFB\u7EDF\u53D8\u5316\u3002
  ============================================================ */

/* \u53D8\u91CF\u9ED8\u8BA4\u503C\u540C\u65F6\u4F5C\u7528\u4E8E .ua-root \u4E0E portal \u51FA\u53BB\u7684 .ua-menu / .ua-mask /
   .ua-dialog\uFF08\u8131\u79BB .ua-root \u540E\u65E0\u6CD5\u7EE7\u627F\u5176\u53D8\u91CF\uFF0C\u987B\u81EA\u8EAB\u6301\u6709\u9ED8\u8BA4\u503C\uFF1B
   JS \u6CE8\u5165\u7684\u7528\u6237\u4E3B\u9898\u53D8\u91CF\u4F18\u5148\u7EA7\u66F4\u9AD8\uFF09 */
.ua-root,
.ua-menu,
.ua-mask,
.ua-dialog {
  /* ===== \u4E3B\u9898\u53D8\u91CF\uFF08\u9ED8\u8BA4\u503C\uFF0C\u53EF\u5728\u4EFB\u610F\u7236\u7EA7\u8986\u76D6\uFF09 ===== */
  --ua-btn-bg: light-dark(#ffffff, #262a30);
  --ua-size: 2.5rem;
  --ua-accent: light-dark(#1f2328, #e6edf3);
  --ua-btn-border: light-dark(rgba(27, 31, 36, 0.12), rgba(255, 255, 255, 0.14));
  --ua-radius: 16px;
  --ua-bg: light-dark(#ffffff, #1c1e22);
  --ua-text: light-dark(#1f2328, #e6edf3);
  --ua-sub: light-dark(#656d76, #8b949e);
  --ua-overlay: light-dark(rgba(31, 35, 40, 0.45), rgba(0, 0, 0, 0.6));
  --ua-danger: light-dark(#dc2626, #f85149);
  --ua-success: light-dark(#1a7f37, #3fb950);

  /* \u56FE\u6807\u5C3A\u5BF8 */
  --ua-icon: 1rem;
}

/* \u4E0D\u652F\u6301 light-dark() \u7684\u6D4F\u89C8\u5668\uFF1A\u6DF1\u8272\u7CFB\u7EDF\u4E0B\u7528\u7EAF\u6DF1\u8272\u503C\u515C\u5E95 */
@media (prefers-color-scheme: dark) {
  .ua-root,
  .ua-menu,
  .ua-mask,
  .ua-dialog {
    --ua-btn-bg: #262a30;
    --ua-accent: #e6edf3;
    --ua-btn-border: rgba(255, 255, 255, 0.14);
    --ua-bg: #1c1e22;
    --ua-text: #e6edf3;
    --ua-sub: #8b949e;
    --ua-overlay: rgba(0, 0, 0, 0.6);
    --ua-danger: #f85149;
    --ua-success: #3fb950;
  }
}

.ua-root svg,
.ua-menu svg,
.ua-mask svg {
  width: 1.2em;
  height: 1.2em;
  flex-shrink: 0;
}

.ua-root {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei",
    sans-serif;
  /* \u4E0D\u786C\u7F16\u7801 color-scheme\uFF1A\u7EE7\u627F\u5BBF\u4E3B\u9875\u9762\u58F0\u660E\u7684\u914D\u8272\u65B9\u6848\uFF0C
     \u5BBF\u4E3B\u672A\u58F0\u660E\u65F6\u7EE7\u627F UA \u9ED8\u8BA4\uFF0C\u8DDF\u968F\u7CFB\u7EDF prefers-color-scheme\u3002 */
  line-height: 1.5;
}

.ua-root * {
  box-sizing: border-box;
}

/* ==================== \u5934\u50CF\u6309\u94AE ==================== */

.ua-widget {
  position: relative;
  /* \u7528 block \u800C\u975E inline-block\uFF1Ainline-block \u9ED8\u8BA4 vertical-align: baseline\uFF0C
     \u5F53\u6309\u94AE\u5185\u662F block \u7684 <img>\uFF08\u5DF2\u767B\u5F55\u5934\u50CF\uFF09\u65F6\u57FA\u7EBF\u4F1A\u53D6\u5E95\u90E8\u8FB9\u7F18\uFF0C\u6574\u4E2A\u6309\u94AE
     \u88AB\u884C\u6846\u57FA\u7EBF\u300C\u62AC\u4E0A\u53BB\u300D\u5BFC\u81F4\u5782\u76F4\u504F\u4E0A\uFF1Bblock \u4E0D\u53C2\u4E0E\u884C\u5185\u57FA\u7EBF\u5BF9\u9F50\u3002 */
  display: block;
}

.ua-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--ua-size);
  height: var(--ua-size);
  padding: 0;
  border: 1px solid var(--ua-btn-border);
  border-radius: 50%;
  background: var(--ua-btn-bg);
  color: var(--ua-sub);
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  transition: box-shadow 0.2s ease, border-color 0.2s ease, transform 0.1s ease;
  -webkit-tap-highlight-color: transparent;
}

.ua-avatar:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  border-color: var(--ua-accent);
}

.ua-avatar:active {
  transform: scale(0.96);
}

.ua-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: opacity 0.3s ease;
}

/* \u767B\u5F55\u6821\u9A8C\u4E2D\uFF1A\u9AA8\u67B6\u8109\u51B2\u5360\u4F4D\uFF08\u4E0D\u54CD\u5E94 hover\u3001\u4E0D\u53EF\u70B9\u51FB\uFF09 */
.ua-avatar-checking {
  cursor: default;
}
.ua-avatar-checking:hover {
  border-color: var(--ua-btn-border);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}

.ua-avatar-skeleton {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: color-mix(in srgb, var(--ua-text) 12%, var(--ua-bg));
  animation: ua-skeleton-pulse 1.4s ease-in-out infinite;
}

/* \u5DF2\u767B\u5F55\u4F46\u5934\u50CF\u56FE\u7247\u5C1A\u672A\u52A0\u8F7D\uFF1A\u6309\u94AE\u6574\u4F53\u8109\u51B2\uFF0C\u52A0\u8F7D\u5B8C\u6210\u540E\u6DE1\u5165 */
.ua-avatar-loading-img {
  animation: ua-skeleton-pulse 1.4s ease-in-out infinite;
  background: color-mix(in srgb, var(--ua-text) 12%, var(--ua-btn-bg));
}
.ua-avatar-loading-img .ua-avatar-img {
  opacity: 0;
}

@keyframes ua-skeleton-pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.45;
  }
}

.ua-avatar-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--ua-accent), color-mix(in srgb, var(--ua-accent) 60%, #000));
  color: #fff;
  font-size: calc(var(--ua-size) * 0.45);
  font-weight: 600;
}

/* \u672A\u767B\u5F55\uFF1A\u5706\u5F62\u300C\u767B\u5F55\u300D\u6309\u94AE\u6587\u5B57 */
.ua-avatar-login {
  font-size: calc(var(--ua-size) * 0.34);
  font-weight: 600;
  line-height: 1;
  color: var(--ua-accent);
  letter-spacing: 0.04em;
  user-select: none;
  white-space: nowrap;
}

/* \u672A\u767B\u5F55\u6309\u94AE hover\uFF1A\u4E3B\u9898\u8272\u63CF\u8FB9 + \u6DE1\u586B\u5145 */
.ua-avatar-unauth:hover {
  border-color: var(--ua-accent);
  background: color-mix(in srgb, var(--ua-accent) 6%, var(--ua-btn-bg));
}

.ua-icon {
  width: var(--ua-icon);
  height: var(--ua-icon);
  flex-shrink: 0;
}

.ua-icon-user {
  width: calc(var(--ua-size) * 0.5);
  height: calc(var(--ua-size) * 0.5);
}

/* ==================== \u4E0B\u62C9\u83DC\u5355 ==================== */

.ua-menu {
  position: absolute;
  top: calc(var(--ua-size) + 0.5rem);
  right: 0;
  min-width: 12rem;
  /* portal \u5230 body \u540E\u7EE7\u627F body \u7684 color-scheme\uFF08\u5BBF\u4E3B\u58F0\u660E light/dark
     \u6216 UA \u9ED8\u8BA4\u8DDF\u968F\u7CFB\u7EDF\uFF09\uFF0Clight-dark() \u53D8\u91CF\u968F\u4E4B\u5207\u6362 */
  background: var(--ua-bg);
  border: 1px solid var(--ua-btn-border);
  border-radius: var(--ua-radius);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
  overflow: hidden;
  animation: ua-pop 0.16s ease;
}

@keyframes ua-pop {
  from {
    opacity: 0;
    transform: translateY(-6px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.ua-menu-user {
  padding: 0.6rem 0.9rem;
  background: color-mix(in srgb, var(--ua-accent) 6%, var(--ua-bg));
  border-bottom: 1px solid var(--ua-btn-border);
}

.ua-menu-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--ua-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: block;
}

.ua-menu-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  width: 100%;
  padding: 0.7rem 0.9rem;
  border: none;
  background: transparent;
  color: var(--ua-text);
  font-size: 0.875rem;
  text-align: left;
  cursor: pointer;
  transition: background 0.15s ease;
}

.ua-menu-item span {
  flex: 1;
}

.ua-menu-item:hover {
  background: color-mix(in srgb, var(--ua-text) 6%, var(--ua-bg));
}

.ua-menu-item-danger {
  color: var(--ua-danger);
  border-top: 1px solid var(--ua-btn-border);
}

.ua-menu-item-danger:hover {
  background: color-mix(in srgb, var(--ua-danger) 8%, var(--ua-bg));
}

/* ==================== \u8BBE\u7F6E\u5F39\u7A97\uFF08\u906E\u7F69 + \u5BF9\u8BDD\u6846\uFF09 ==================== */

.ua-mask {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  /* \u540C .ua-menu\uFF1Aportal \u5230 body \u540E\u7EE7\u627F body \u7684 color-scheme */
  background: var(--ua-overlay);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  animation: ua-fade-in 0.3s ease-out both;
}

@keyframes ua-fade-in {
  from {
    opacity: 0;
    backdrop-filter: blur(0);
    -webkit-backdrop-filter: blur(0);
  }
  to {
    opacity: 1;
  }
}

.ua-dialog {
  width: 100%;
  max-width: 28rem;
  /* \u9AD8\u5EA6\u8D34\u8FD1\u89C6\u53E3\uFF0C\u4E3B\u4F53\u5185\u90E8\u7559\u51FA\u53EF\u6EDA\u52A8\u4F59\u91CF\uFF1B\u540C\u65F6\u8BA9\u5F39\u7A97\u5728\u684C\u9762\u7AEF\u4E5F\u4E0D\u8D85\u51FA */
  max-height: calc(100vh - 3rem);
  overflow-y: auto;
  background: var(--ua-bg);
  border-radius: 18px;
  /* portal \u5230 body \u540E\u7EE7\u627F body \u7684 color-scheme */
  box-shadow:
    0 32px 64px rgba(0, 0, 0, 0.15),
    0 0 0 1px rgba(0, 0, 0, 0.04),
    inset 0 1px 0 light-dark(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.06));
  animation: ua-slide-up 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) both;
}

@keyframes ua-slide-up {
  from {
    opacity: 0;
    transform: translateY(32px) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.ua-dialog-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  /* \u7D27\u51D1\uFF1A\u6807\u9898\u5934\u90E8\u4E0A\u4E0B\u95F4\u8DDD\u4ECE ~44px \u538B\u7F29\u5230 ~36px */
  padding: 1.1rem 1.5rem 0.9rem;
  border-bottom: 1px solid var(--ua-btn-border);
}

.ua-dialog-title {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--ua-text);
  letter-spacing: -0.02em;
}

.ua-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.2rem;
  height: 2.2rem;
  border: none;
  border-radius: 12px;
  background: transparent;
  color: var(--ua-sub);
  cursor: pointer;
  transition: all 0.25s ease;
}

.ua-close:hover {
  background: color-mix(in srgb, var(--ua-text) 6%, var(--ua-bg));
  color: var(--ua-text);
  transform: rotate(90deg) scale(1.05);
}

.ua-close svg {
  width: 18px;
  height: 18px;
}

.ua-dialog-body {
  /* \u7D27\u51D1\uFF1A\u5DE6\u53F3\u4E0A\u4E0B padding \u51CF\u5C0F\u5230 1.1rem / 1.35rem\uFF1B\u533A\u5757\u95F4\u8DDD\u4ECE 1.5rem \u6536\u5230 0.85rem */
  padding: 1.1rem 1.35rem 1.1rem;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

/* ===== \u7528\u6237\u4FE1\u606F\u5361\u7247 ===== */
.ua-profile-card {
  background: var(--ua-bg);
  border-radius: 14px;
  /* \u7D27\u51D1\uFF1A\u5185\u8FB9\u8DDD 1.5rem \u2192 0.75rem / 0.9rem */
  padding: 0.75rem 0.9rem;
  border: 1px solid var(--ua-btn-border);
  position: relative;
  overflow: hidden;
}

.ua-profile-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
}

.ua-profile-header {
  display: flex;
  align-items: center;
  /* \u7D27\u51D1\uFF1A\u5934\u50CF\u4E0E\u53F3\u4FA7\u4FE1\u606F\u95F4\u8DDD 1.1rem \u2192 0.9rem */
  gap: 0.9rem;
}

.ua-big-avatar {
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  border: 3px solid var(--ua-bg);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease;
}

.ua-big-avatar:hover {
  transform: scale(1.05);
}

.ua-big-avatar-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  font-size: 1.4rem;
  font-weight: 700;
}

.ua-profile-info {
  min-width: 0;
  flex: 1;
  /* \u6587\u5B57\u6574\u7EC4\u9760\u53F3\uFF1A\u6635\u79F0\u4E0E\u5FBD\u6807\u53F3\u5BF9\u9F50\uFF0C\u4E0E\u660E\u4FE1\u7247\u533A\u53F3\u4FA7 OPENID \u547C\u5E94 */
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.ua-user-name {
  max-width: 100%;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--ua-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  letter-spacing: -0.01em;
}

.ua-user-sub {
  font-size: 0.78rem;
  color: var(--ua-sub);
  margin-top: 0.25rem;
}

/* \u672C\u7AD9\u7B2C N \u4F4D\u7528\u6237\uFF08userSeq\uFF09\u5FBD\u6807 */
.ua-user-seq {
  display: inline-flex;
  align-items: center;
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--ua-accent);
  background: color-mix(in srgb, var(--ua-text) 6%, transparent);
  border: 1px solid var(--ua-btn-border);
  border-radius: 999px;
  padding: 0.12rem 0.55rem;
  margin-top: 0.35rem;
  letter-spacing: 0.02em;
}

/* \u660E\u4FE1\u7247\u5E95\u90E8\uFF1A\u5DE6 = \u7F51\u7AD9\u54C1\u724C\u300C\u795E\u65CF\u4E5D\u5E1D\u300D\uFF0C\u53F3 = \u7528\u6237 OPENID
   \u6574\u4F53\u5DE6\u53F3\u4E24\u7AEF\u5BF9\u9F50\uFF0C\u7528\u6D45\u8272\u5185\u5D4C\u5E95 + dashed \u9876\u7EBF \u8425\u9020\u660E\u4FE1\u7247"\u6295\u9012\u4FE1\u606F\u533A"\u5C42\u6B21 */
.ua-profile-postcard {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.7rem;
  /* \u8D1F margin \u8BA9\u6D45\u5E95\u5EF6\u4F38\u5230\u5361\u7247\u5DE6\u53F3\u8FB9\u7F18\uFF0C\u4E0E\u5361\u7247\u5E95\u90E8\u5706\u89D2\u5BF9\u9F50 */
  margin: 0.7rem -0.9rem -0.75rem;
  padding: 0.6rem 0.9rem;
  /* \u660E\u663E\u53EF\u611F\u77E5\u7684\u6D45\u5E95\uFF1A\u4E0E\u4E0A\u65B9\u767D\u8272\u5934\u50CF\u533A\u660E\u786E\u5206\u5C42\uFF0C\u5F62\u6210\u300C\u660E\u4FE1\u7247\u6295\u9012\u680F\u300D */
  background: color-mix(in srgb, var(--ua-text) 7%, var(--ua-bg));
  border-top: 1px dashed var(--ua-btn-border);
  border-radius: 0 0 14px 14px;
  min-width: 0;
}

.ua-postcard-brand {
  flex-shrink: 0;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--ua-text);
  letter-spacing: -0.01em;
}

.ua-postcard-id {
  flex: 1;
  min-width: 0;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "SF Mono", monospace;
  font-size: 0.74rem;
  color: var(--ua-sub);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: right;
  user-select: all;
  letter-spacing: 0.01em;
}

/* ===== \u5B57\u6BB5\u7EC4 ===== */
.ua-field-group {
  display: flex;
  flex-direction: column;
  /* \u7D27\u51D1\uFF1A\u5B57\u6BB5\u7EC4\u5185\u90E8\u95F4\u8DDD 0.85rem \u2192 0.45rem */
  gap: 0.45rem;
}

.ua-field-label {
  font-size: 0.78rem;
  color: var(--ua-sub);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

/* \u533A\u5757 */
.ua-section {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.ua-section-title {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--ua-text);
  letter-spacing: -0.01em;
}

.ua-section-title .ua-icon {
  width: 16px;
  height: 16px;
  color: #656d76;
}

/* GitHub \u7ED1\u5B9A\uFF1A\u5355\u884C\u5DE6\u53F3\u7ED3\u6784
   \u5DE6\u4FA7\u56FA\u5B9A\uFF1AGitHub \u56FE\u6807 +\u300CGitHub\u300D\u6807\u9898\uFF1B
   \u53F3\u4FA7\u72B6\u6001\u533A\uFF1A\u672A\u7ED1\u5B9A \u2192\u300C\u7ED1\u5B9A GitHub\u300D\u6309\u94AE\uFF1B\u5DF2\u7ED1\u5B9A \u2192 GitHub \u540D\u5B57 + \u89E3\u7ED1\u6309\u94AE */
.ua-gh-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.8rem;
  padding: 0.5rem 0.85rem;
  background: var(--ua-bg);
  border: 1px solid var(--ua-btn-border);
  border-radius: 12px;
}

.ua-gh-title {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;
  min-width: 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--ua-text);
  letter-spacing: -0.01em;
}

.ua-gh-title .ua-icon {
  width: 18px;
  height: 18px;
  color: #656d76;
  flex-shrink: 0;
}

/* \u53F3\u4FA7\u72B6\u6001\u533A\uFF1A\u540D\u5B57 / \u6309\u94AE */
.ua-gh-status {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-width: 0;
}

.ua-gh-name {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-width: 0;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--ua-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ua-badge {
  font-size: 0.65rem;
  font-weight: 500;
  color: #16a34a;
  background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
  border: 1px solid #86efac;
  border-radius: 999px;
  padding: 0.1rem 0.5rem;
  flex-shrink: 0;
  letter-spacing: 0.02em;
}

/* \u89E3\u7ED1\u5C0F\u6309\u94AE\uFF08\u5DF2\u7ED1\u5B9A\uFF09
   \u4E0E\u53F3\u4FA7\u300C\u5DF2\u7ED1\u5B9A\u300D\u7EFF\u8272 pill badge \u5171\u5904\u4E00\u884C\uFF1A
   - \u7528 pill \u5706\u89D2\uFF08999px\uFF09\u4E0E\u4E4B\u547C\u5E94\uFF0C\u907F\u514D\u65B9\u89D2\u6309\u94AE\u5728\u89C6\u89C9\u4E0A\u663E\u5F97\u7A81\u5140
   - \u9AD8\u5EA6\u6536\u7D27\u5230\u63A5\u8FD1 badge\uFF0C\u907F\u514D\u4E00\u884C\u5185\u5143\u7D20\u7EB5\u5411\u53C2\u5DEE
   - \u8FB9\u6846\u7528 color-mix + --ua-danger \u6D3E\u751F\uFF0C\u6D45/\u6DF1\u8272\u6A21\u5F0F\u81EA\u52A8\u9002\u914D */
.ua-gh-unbind {
  flex-shrink: 0;
  font-size: 0.7rem;
  font-weight: 500;
  line-height: 1.2;
  color: var(--ua-danger);
  background: transparent;
  border: 1px solid color-mix(in srgb, var(--ua-danger) 32%, transparent);
  border-radius: 999px;
  padding: 0.18rem 0.62rem;
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
  transition:
    color 0.18s ease,
    background-color 0.18s ease,
    border-color 0.18s ease,
    transform 0.12s ease;
}

.ua-gh-unbind:hover {
  background: color-mix(in srgb, var(--ua-danger) 10%, transparent);
  border-color: var(--ua-danger);
}

.ua-gh-unbind:active {
  background: color-mix(in srgb, var(--ua-danger) 18%, transparent);
  transform: scale(0.96);
}

.ua-gh-unbind:focus-visible {
  outline: none;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--ua-danger) 22%, transparent);
}

/* \u7ED1\u5B9A\u6309\u94AE\uFF08\u672A\u7ED1\u5B9A\uFF09 */
.ua-gh-bind {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  flex-shrink: 0;
  white-space: nowrap;
  padding: 0.32rem 0.75rem;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, #24292f 0%, #1a1f24 100%);
  color: #fff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ua-gh-bind .ua-icon {
  width: 15px;
  height: 15px;
}

.ua-gh-bind:hover {
  transform: translateY(-1px);
  box-shadow: 0 3px 10px rgba(36, 41, 47, 0.3);
}

.ua-gh-bind:active {
  transform: translateY(0) scale(0.98);
}

/* \u6635\u79F0\u7F16\u8F91 */
.ua-nickname-row {
  display: flex;
  gap: 0.55rem;
  align-items: stretch;
}

.ua-input {
  flex: 1;
  min-width: 0;
  /* \u7D27\u51D1\uFF1A\u8F93\u5165\u6846 padding 0.55rem 0.9rem \u2192 0.5rem 0.8rem */
  padding: 0.5rem 0.8rem;
  font-size: 0.86rem;
  color: var(--ua-text);
  background: var(--ua-bg);
  border: 1.5px solid var(--ua-btn-border);
  border-radius: 12px;
  outline: none;
  transition: all 0.25s ease;
  font-weight: 500;
}

.ua-input:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.12);
  background: var(--ua-bg);
}

.ua-input::placeholder {
  color: #a0a0a0;
  font-weight: 400;
}

.ua-save {
  flex-shrink: 0;
  /* \u4E0E\u6700\u957F\u6587\u6848\uFF08\u4FDD\u5B58\u4E2D\u2026 / \u5DF2\u4FDD\u5B58 \u2713\uFF09\u7B49\u5BBD\uFF1A\u4E09\u6001\u5207\u6362\u4E0D\u5E26\u52A8\u6574\u884C\u6296\u52A8 */
  min-width: 5.5rem;
  /* \u7D27\u51D1\uFF1A\u4FDD\u5B58\u6309\u94AE padding 0.55rem 1.2rem \u2192 0.5rem 1rem */
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  letter-spacing: 0.01em;
}

.ua-save::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, transparent 0%, rgba(255, 255, 255, 0.15) 100%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.ua-save:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.35);
}

.ua-save:hover::before {
  opacity: 1;
}

.ua-save:active {
  transform: translateY(0) scale(0.97);
}

.ua-save:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
  box-shadow: none !important;
}

.ua-msg {
  min-height: 1em;
  font-size: 0.78rem;
  font-weight: 500;
}

.ua-msg-err {
  color: var(--ua-danger);
  animation: ua-shake 0.4s ease;
}

@keyframes ua-shake {
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-6px); }
  40%, 80% { transform: translateX(6px); }
}

/* ==================== \u54CD\u5E94\u5F0F ==================== */

@media (max-width: 480px) {
  .ua-dialog {
    max-width: 100%;
    border-radius: 16px;
    max-height: calc(100vh - 1.5rem);
  }

  .ua-mask {
    padding: 0.75rem;
  }

  .ua-dialog-head {
    padding: 0.95rem 1.25rem 0.8rem;
  }

  .ua-dialog-body {
    padding: 1.1rem 1.25rem 1rem;
    gap: 0.85rem;
  }

  .ua-profile-card {
    padding: 0.85rem 1rem;
  }

  .ua-big-avatar {
    width: 3.2rem;
    height: 3.2rem;
  }
}
/* ==================== \u9000\u51FA\u767B\u5F55\u4E8C\u6B21\u786E\u8BA4 ==================== */

/* \u5C0F\u4E00\u53F7\u7684\u5BF9\u8BDD\u6846\uFF08\u76F8\u5BF9\u8BBE\u7F6E\u5F39\u7A97\u7684 28rem\uFF09 */
.ua-confirm {
  max-width: 22rem;
}

.ua-confirm .ua-dialog-body {
  padding: 1.25rem 1.5rem 0.5rem;
}

.ua-confirm-text {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--ua-text);
}

.ua-confirm-actions {
  display: flex;
  gap: 0.75rem;
  padding: 0 1.5rem 1.5rem;
}

.ua-confirm-btn {
  flex: 1;
  padding: 0.7rem 1rem;
  border: 1px solid var(--ua-btn-border);
  border-radius: 12px;
  background: var(--ua-btn-bg);
  color: var(--ua-text);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ua-confirm-btn:hover {
  background: color-mix(in srgb, var(--ua-text) 8%, var(--ua-btn-bg));
}

.ua-confirm-btn-danger {
  border-color: transparent;
  background: var(--ua-danger);
  color: #fff;
}

.ua-confirm-btn-danger:hover {
  background: color-mix(in srgb, var(--ua-danger) 85%, #000);
}
`;var G="wxauth-token",j="wxauth-openid",Ue=/^[^.]+(?:\.w1)?\.[0-9]+\.[0-9a-f]{64}$/;function $e(i){return!i||i.length<20?!1:Ue.test(i)}function z(){let i=document.cookie.split("; "),e=[],t=[];for(let o of i){let r=o.indexOf("=");if(r<0)continue;let a=o.slice(0,r).trim(),s=o.slice(r+1);a===G?e.push(s):a===j&&t.push(s)}return e.find($e)||e[0]||t.find($e)||t[0]||""}function ie(){let i=window.location.hostname;if(i==="localhost"||/^\d+\.\d+\.\d+\.\d+$/.test(i))return"";let e=i.split(".");return e.length>=2?"."+e.slice(-2).join("."):""}function oe(){y(G,!1),y(G,!0),y(j,!1),y(j,!0)}function Ge(){let i=document.cookie.split("; ");for(let e of i){let t=e.indexOf("=");if(t<0)continue;let n=e.slice(0,t).trim();if(n!==G&&n!==j)continue;let o=e.slice(t+1);Ue.test(o)||(y(n,!1),y(n,!0))}}function y(i,e){let t=e&&ie()?`;domain=${ie()}`:"",n=window.location.protocol==="https:"?";Secure":"";document.cookie=`${i}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/${t}${n};SameSite=Strict`}function f(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function D(i){return f(i)}var je='<svg class="ua-icon-user" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/></svg>',De='<svg class="ua-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.533 1.533 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.533 1.533 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd"/></svg>',We='<svg class="ua-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3 3a1 1 0 011-1h4a1 1 0 110 2H4v12h4a1 1 0 110 2H4a1 1 0 01-1-1V3zm10.293 9.293a1 1 0 001.414 0l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293a1 1 0 000 1.414zM21 10a1 1 0 01-1-1v2a1 1 0 110 0v-2a1 1 0 011 0 1 1 0 010 1v-1h27a1 1 0 010 2H20a1 1 0 01-1-1v-2a1 1 0 010-1z" clip-rule="evenodd"/></svg>',re='<svg class="ua-icon" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>',W='<svg class="ua-icon" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" clip-rule="evenodd"/></svg>';var ae={btnBg:"light-dark(#ffffff, #262a30)",size:"2.5rem",accent:"light-dark(#1f2328, #e6edf3)",btnBorder:"light-dark(rgba(27, 31, 36, 0.12), rgba(255, 255, 255, 0.14))",radius:"16px",bg:"light-dark(#ffffff, #1c1e22)",text:"light-dark(#1f2328, #e6edf3)",subText:"light-dark(#656d76, #8b949e)",overlay:"light-dark(rgba(31, 35, 40, 0.45), rgba(0, 0, 0, 0.6))",danger:"light-dark(#dc2626, #f85149)",success:"light-dark(#1a7f37, #3fb950)"},g=class{constructor(e={},t=document.body){this.user=null;this.status="checking";this.menuEl=null;this.settingsEl=null;this.menuCleanup=null;this.settingsCleanup=null;this.confirmEl=null;this.confirmCleanup=null;this.githubMsgListener=null;this.saving=!1;this.saveBtnTimer=null;this.nicknameDraft="";this.silentRefreshThrottle=3e4;this.lastSilentRefreshAt=0;this.cachedUser=null;this.cachedAt=0;this.cachedToken="";this.userCacheTtl=6e4;this.silentRefresh=()=>{let e=Date.now();e-this.lastSilentRefreshAt<this.silentRefreshThrottle||(this.lastSilentRefreshAt=e,this.fetchUser())};this.onWindowFocus=()=>{this.silentRefresh()};this.onVisibility=()=>{document.visibilityState==="visible"&&this.silentRefresh()};this.container=t,this.opts=this.resolve(e),Ge(),this.root=document.createElement("div"),this.root.className="ua-root"}static check(e){return e||ne()?null:"\u672A\u68C0\u6D4B\u5230\u5FAE\u4FE1\u8BA4\u8BC1 SDK\uFF08window.WxAuth\uFF09\uFF0C\u8BF7\u5148\u5F15\u5165 wx-auth-sdk \u5E76\u8C03\u7528 WxAuth.init()"}mount(e){return this.root.isConnected?this:(e?e.appendChild(this.root):this.container instanceof ShadowRoot?this.container.appendChild(this.root):this.container===document.body?document.body.appendChild(this.root):this.container.appendChild(this.root),this.applyTheme(),this.render(),this.fetchUser(!0),window.addEventListener("focus",this.onWindowFocus),document.addEventListener("visibilitychange",this.onVisibility),this)}unmount(){this.destroy()}async login(){return this.triggerLogin()}async refresh(){await this.fetchUser(!0)}destroy(){this.closeMenu(),this.closeSettings(),this.githubMsgListener&&(window.removeEventListener("message",this.githubMsgListener),this.githubMsgListener=null),window.removeEventListener("focus",this.onWindowFocus),document.removeEventListener("visibilitychange",this.onVisibility),this.root.remove()}resolve(e){let t=e.sdk??ne(),n=e.apiBase!==void 0&&e.apiBase!==""?e.apiBase:"https://wx-auth.shenzjd.com";return{sdk:t,apiBase:n,fixed:e.fixed??!0,offset:e.offset??"1rem 1.5rem",size:e.size??ae.size,zIndex:e.zIndex??12e3,portal:e.portal??!0,portalEl:e.portalEl,theme:{...ae,...e.theme??{},size:e.size??e.theme?.size??ae.size},loginRequired:e.loginRequired??!1,onLogin:e.onLogin,onLogout:e.onLogout,onGithubBound:e.onGithubBound}}applyTheme(){let e=this.opts.theme,t=this.root.style;t.setProperty("--ua-btn-bg",e.btnBg),t.setProperty("--ua-size",e.size),t.setProperty("--ua-accent",e.accent),t.setProperty("--ua-btn-border",e.btnBorder),t.setProperty("--ua-radius",e.radius),t.setProperty("--ua-bg",e.bg),t.setProperty("--ua-text",e.text),t.setProperty("--ua-sub",e.subText),t.setProperty("--ua-overlay",e.overlay),t.setProperty("--ua-danger",e.danger),t.setProperty("--ua-success",e.success)}usePortal(){return this.opts.portal}getPortalRoot(){return this.opts.portalEl??document.body}appendOverlay(e){if(this.usePortal()){let t=this.opts.theme,n=e.style;n.setProperty("--ua-btn-bg",t.btnBg),n.setProperty("--ua-size",t.size),n.setProperty("--ua-accent",t.accent),n.setProperty("--ua-btn-border",t.btnBorder),n.setProperty("--ua-radius",t.radius),n.setProperty("--ua-bg",t.bg),n.setProperty("--ua-text",t.text),n.setProperty("--ua-sub",t.subText),n.setProperty("--ua-overlay",t.overlay),n.setProperty("--ua-danger",t.danger),n.setProperty("--ua-success",t.success);let o=document.createElement("style");o.setAttribute("data-ua-portal-style",""),o.textContent=$,e.appendChild(o),this.getPortalRoot().appendChild(e)}else this.root.appendChild(e)}async triggerLogin(){let e=this.opts.sdk;if(!e)return console.warn("[UserAvatar] \u672A\u627E\u5230\u5FAE\u4FE1\u8BA4\u8BC1 SDK"),!1;let t=await e.requireAuth({required:this.opts.loginRequired});return t&&(await this.fetchUser(!0),this.user&&this.opts.onLogin?.(this.user)),t}async logout(){let e=this.opts.sdk;e?.revoke?await e.revoke():(e?.clearToken(),oe()),this.user=null,this.status="unauth",this.closeMenu(),this.closeSettings(),this.render(),this.opts.onLogout?.()}async fetchUser(e=!1){let t=z();if(!t){this.user=null,this.status="unauth",this.render();return}if(!e&&this.cachedUser&&this.cachedToken===t&&Date.now()-this.cachedAt<this.userCacheTtl){this.user=this.cachedUser,this.status="auth",this.render();return}this.status!=="auth"&&(this.status="checking",this.render());let n=this.user;try{let o=this.opts.apiBase||window.location.origin,r=await fetch(`${o}/api/auth/userinfo`,{headers:{"X-Wx-Auth-Token":t}}),a=await r.json();if(a.authenticated!==!0){let l=typeof a.error=="string"?a.error:void 0;if(l==="server_error"||l==="rate_limited"||r.status>=500||r.status===429){console.warn("[UserAvatar] userinfo \u77AC\u65F6\u5F02\u5E38\uFF0C\u4FDD\u7559\u767B\u5F55\u6001",l??`http ${r.status}`),this.status!=="auth"&&(this.user=null,this.status="unauth"),this.render();return}console.warn("[UserAvatar] token \u5DF2\u5931\u6548\uFF0C\u81EA\u52A8\u6E05\u9664\u672C\u5730\u51ED\u8BC1",l??""),oe(),this.user=null,this.status="unauth",this.cachedUser=null,this.cachedAt=0,this.cachedToken="",this.closeSettings(),this.render();return}let s=a.user;if(this.user=s??null,this.status=this.user?"auth":"unauth",this.cachedUser=this.user,this.cachedAt=Date.now(),this.cachedToken=t,this.status==="auth"&&n&&JSON.stringify(n)===JSON.stringify(this.user))return}catch(o){console.error("[UserAvatar] \u62C9\u53D6\u7528\u6237\u8BE6\u60C5\u5931\u8D25",o),this.status!=="auth"&&(this.user=null,this.status="unauth")}this.render()}async saveNickname(){let e=z(),t=this.nicknameDraft.trim();if(!e)return;if(t.length<2||t.length>20){this.setMsg("\u6635\u79F0\u9700\u4E3A 2-20 \u4E2A\u5B57\u7B26");return}if(this.saving)return;this.saving=!0,this.updateSaveBtn(),this.setMsg("");let n=!1;try{let o=this.opts.apiBase||window.location.origin,a=await(await fetch(`${o}/api/auth/profile`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token:e,action:"set-nickname",nickname:t})})).json();a.success?(n=!0,this.nicknameDraft=t,await this.fetchUser(!0)):this.setMsg(a.message||"\u4FDD\u5B58\u5931\u8D25")}catch(o){console.error("[UserAvatar] \u4FDD\u5B58\u6635\u79F0\u5931\u8D25",o),this.setMsg("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}finally{this.saving=!1,this.updateSaveBtn(n)}}async unbindGithub(){let e=z();if(e)try{let t=this.opts.apiBase||window.location.origin,o=await(await fetch(`${t}/api/auth/profile`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({token:e,action:"unbind-github"})})).json();o.success?(await this.fetchUser(!0),this.refreshGithubRow()):window.alert(o.message||"\u89E3\u7ED1\u5931\u8D25")}catch(t){console.error("[UserAvatar] \u89E3\u7ED1\u5931\u8D25",t),window.alert("\u89E3\u7ED1\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}render(){this.root.innerHTML="",this.closeMenu();let e=this.opts.fixed?`position:fixed;top:${this.offsetTop()};right:${this.offsetRight()};z-index:${this.opts.zIndex}`:"",t=this.status==="checking",n=t?"ua-avatar ua-avatar-checking":this.status==="auth"?"ua-avatar":"ua-avatar ua-avatar-unauth";this.root.innerHTML=`
      <div class="ua-widget" style="${e}">
        <button type="button" class="${n}" aria-haspopup="true"${t?' aria-busy="true"':""} aria-label="${this.status==="auth"?"\u6253\u5F00\u7528\u6237\u83DC\u5355":t?"\u6B63\u5728\u68C0\u6D4B\u767B\u5F55\u72B6\u6001":"\u5FAE\u4FE1\u767B\u5F55"}">
          ${this.buildAvatarInnerHtml()}
        </button>
      </div>
    `;let o=this.root.querySelector(".ua-avatar"),r=this.root.querySelector(".ua-avatar-img");r&&(r.complete&&r.naturalWidth>0?r.classList.add("ua-img-loaded"):(o.classList.add("ua-avatar-loading-img"),r.addEventListener("load",()=>{r.classList.add("ua-img-loaded"),o.classList.remove("ua-avatar-loading-img")},{once:!0}),r.addEventListener("error",()=>{let a=this.user?.nickname||this.user?.github?.login||"\u5FAE",s=document.createElement("span");s.className="ua-avatar-fallback",s.textContent=a.charAt(0).toUpperCase(),r.replaceWith(s),o.classList.remove("ua-avatar-loading-img")},{once:!0}))),o.addEventListener("click",()=>{this.status!=="checking"&&(this.user?this.toggleMenu():this.triggerLogin())})}offsetTop(){let e=/^([^,\s]+)/.exec(this.opts.offset);return e?e[1]:"1rem"}offsetRight(){let e=/,\s*([^\s,]+)/.exec(this.opts.offset);if(e)return e[1];let t=this.opts.offset.trim().split(/\s+/);return t[1]??t[0]??"1.5rem"}buildAvatarInnerHtml(){if(this.status==="checking")return'<span class="ua-avatar-skeleton" aria-hidden="true"></span>';if(!this.user)return'<span class="ua-avatar-login">\u767B\u5F55</span>';let e=this.user.avatarUrl||this.user.headimgurl||this.user.github?.avatar||"";if(e)return`<img class="ua-avatar-img" src="${D(e)}" alt="" referrerpolicy="no-referrer" />`;let t=this.user.nickname||this.user.github?.login||"\u5FAE\u4FE1\u7528\u6237";return`<span class="ua-avatar-fallback">${f(t.charAt(0).toUpperCase())}</span>`}toggleMenu(){this.menuEl?this.closeMenu():this.openMenu()}openMenu(){let e=this.user;if(!e||this.menuEl)return;this.closeSettings();let t=document.createElement("div");t.className="ua-menu",t.style.zIndex=String(this.opts.zIndex+1);let n=e.nickname||(e.github?`@${e.github.login}`:"\u5FAE\u4FE1\u7528\u6237");if(t.innerHTML=`
      <div class="ua-menu-user"><span class="ua-menu-name">${f(n)}</span></div>
      <button type="button" class="ua-menu-item" data-action="settings">${De}<span>\u8BBE\u7F6E</span></button>
      <button type="button" class="ua-menu-item ua-menu-item-danger" data-action="logout">${We}<span>\u9000\u51FA\u767B\u5F55</span></button>
    `,this.usePortal()){let s=this.root.querySelector(".ua-avatar")?.getBoundingClientRect();s&&s.width>0?(t.style.position="fixed",t.style.top=`${s.bottom+8}px`,t.style.left="auto",t.style.right=`${Math.max(window.innerWidth-s.right,0)}px`,t.style.minWidth="12rem",t.style.maxWidth="min(20rem, calc(100vw - 2rem))",t.dataset.uaPortal="true"):this.usePortalMenuInlineFallback(t)}let o=a=>{let s=a.composedPath();!s.includes(this.root)&&!(this.menuEl&&s.includes(this.menuEl))&&this.closeMenu()},r=a=>{a.key==="Escape"&&this.closeMenu()};document.addEventListener("mousedown",o),document.addEventListener("keydown",r),this.menuCleanup=()=>{document.removeEventListener("mousedown",o),document.removeEventListener("keydown",r)},t.querySelector('[data-action="settings"]')?.addEventListener("click",()=>{this.openSettings()}),t.querySelector('[data-action="logout"]')?.addEventListener("click",()=>{this.openLogoutConfirm()}),this.appendOverlay(t),this.menuEl=t}usePortalMenuInlineFallback(e){e.style.position="absolute",e.style.top="",e.style.left="",e.style.right="0",e.style.minWidth="12rem",e.style.maxWidth="",this.root.appendChild(e)}closeMenu(){this.menuEl?.remove(),this.menuEl=null,this.menuCleanup?.(),this.menuCleanup=null}openLogoutConfirm(){this.closeMenu(),this.closeConfirm();let e=document.createElement("div");e.className="ua-mask",e.style.zIndex=String(this.opts.zIndex+10),e.innerHTML=`
      <div class="ua-dialog ua-confirm" role="alertdialog" aria-modal="true" aria-label="\u9000\u51FA\u767B\u5F55">
        <div class="ua-dialog-head">
          <h3 class="ua-dialog-title">\u9000\u51FA\u767B\u5F55</h3>
          <button type="button" class="ua-close" data-action="cancel" aria-label="\u5173\u95ED">${re}</button>
        </div>
        <div class="ua-dialog-body">
          <p class="ua-confirm-text">\u786E\u5B9A\u8981\u9000\u51FA\u767B\u5F55\u5417\uFF1F\u9000\u51FA\u540E\u9700\u8981\u91CD\u65B0\u767B\u5F55\u624D\u80FD\u7EE7\u7EED\u4F7F\u7528\u3002</p>
        </div>
        <div class="ua-confirm-actions">
          <button type="button" class="ua-confirm-btn" data-action="cancel">\u53D6\u6D88</button>
          <button type="button" class="ua-confirm-btn ua-confirm-btn-danger" data-action="confirm">\u9000\u51FA\u767B\u5F55</button>
        </div>
      </div>
    `,this.confirmEl=e,this.appendOverlay(e);let t=()=>this.closeConfirm();e.querySelector('[data-action="confirm"]')?.addEventListener("click",()=>{t(),this.logout()}),e.querySelectorAll('[data-action="cancel"]').forEach(r=>{r.addEventListener("click",t)});let n=r=>{r.composedPath()[0]===e&&t()},o=r=>{r.key==="Escape"&&t()};document.addEventListener("mousedown",n),document.addEventListener("keydown",o),this.confirmCleanup=()=>{document.removeEventListener("mousedown",n),document.removeEventListener("keydown",o)}}closeConfirm(){this.confirmEl?.remove(),this.confirmEl=null,this.confirmCleanup?.(),this.confirmCleanup=null}openSettings(){let e=this.user;if(!e)return;this.closeMenu(),this.closeSettings(),this.nicknameDraft=e.nickname||"";let t=document.createElement("div");t.className="ua-mask",t.style.zIndex=String(this.opts.zIndex+10),t.innerHTML=this.buildSettingsHtml(e),this.settingsEl=t,this.appendOverlay(t),this.bindSettingsEvents(t);let n=r=>{r.composedPath()[0]===t&&this.closeSettings()},o=r=>{r.key==="Escape"&&this.closeSettings()};document.addEventListener("mousedown",n),document.addEventListener("keydown",o),this.settingsCleanup=()=>{document.removeEventListener("mousedown",n),document.removeEventListener("keydown",o)}}buildSettingsHtml(e){let t=e.avatarUrl||e.headimgurl||e.github?.avatar,n=t?`<img class="ua-big-avatar" src="${D(t)}" alt="" referrerpolicy="no-referrer" />`:`<div class="ua-big-avatar ua-big-avatar-fallback">${f((e.nickname||e.github?.login||"?").charAt(0).toUpperCase())}</div>`,o=this.buildGithubRowHtml(e);return`
      <div class="ua-dialog" role="dialog" aria-modal="true" aria-label="\u8BBE\u7F6E">
        <div class="ua-dialog-head">
          <h3 class="ua-dialog-title">\u8BBE\u7F6E</h3>
          <button type="button" class="ua-close" data-action="close" aria-label="\u5173\u95ED">${re}</button>
        </div>
        <div class="ua-dialog-body">
          <!-- \u7528\u6237\u4FE1\u606F\u5361\u7247\uFF08\u542B\u660E\u4FE1\u7247\u5E95\u90E8\uFF1A\u7AD9\u70B9\u54C1\u724C + \u7528\u6237 ID\uFF09 -->
          <div class="ua-profile-card">
            <div class="ua-profile-header">
              ${n}
              <div class="ua-profile-info">
                <div class="ua-user-name">${f(e.nickname||(e.github?`@${e.github.login}`:"\u5FAE\u4FE1\u7528\u6237"))}</div>
                ${typeof e.userSeq=="number"&&e.userSeq>0?`<div class="ua-user-seq">\u4F60\u662F\u672C\u7AD9\u7B2C ${e.userSeq} \u4F4D\u7528\u6237</div>`:""}
              </div>
            </div>
            <!-- \u660E\u4FE1\u7247\u5E95\u90E8\uFF1A\u5DE6 = \u7F51\u7AD9\u54C1\u724C\u300C\u795E\u65CF\u4E5D\u5E1D\u300D\uFF1B\u53F3 = \u7528\u6237 OPENID -->
            <div class="ua-profile-postcard">
              <span class="ua-postcard-brand">\u795E\u65CF\u4E5D\u5E1D</span>
              <span class="ua-postcard-id">${f(e.openid||"-")}</span>
            </div>
          </div>

          <!-- GitHub \u7ED1\u5B9A\uFF1A\u5DE6\u53F3\u5355\u884C\uFF08\u5DE6\uFF1A\u56FE\u6807+\u6807\u9898\uFF1B\u53F3\uFF1A\u7ED1\u5B9A\u6309\u94AE / \u7528\u6237\u540D+\u89E3\u7ED1\uFF09 -->
          ${o}

          <!-- \u8BBE\u7F6E\u540D\u5B57 -->
          <div class="ua-field-group">
            <div class="ua-section-title">${je}<span>\u8BBE\u7F6E\u540D\u5B57</span></div>
            <div class="ua-nickname-row">
              <input type="text" class="ua-input" maxlength="20" placeholder="2-20 \u4E2A\u5B57\u7B26" value="${D(this.nicknameDraft)}" />
              <button type="button" class="ua-save" data-action="save">\u4FDD\u5B58</button>
            </div>
            <div class="ua-msg" data-role="msg"></div>
          </div>
        </div>
      </div>
    `}buildGithubRowHtml(e){return e.github?`
        <div class="ua-gh-row">
          <span class="ua-gh-title">${W}<b>GitHub</b></span>
          <div class="ua-gh-status">
            <span class="ua-gh-name">@${f(e.github.login)}<span class="ua-badge">\u5DF2\u7ED1\u5B9A</span></span>
            <button type="button" class="ua-gh-unbind" data-action="unbind">\u89E3\u7ED1</button>
          </div>
        </div>`:`
        <div class="ua-gh-row">
          <span class="ua-gh-title">${W}<b>GitHub</b></span>
          <div class="ua-gh-status">
            <button type="button" class="ua-gh-bind" data-action="bind">${W}<span>\u7ED1\u5B9A GitHub</span></button>
          </div>
        </div>`}refreshGithubRow(){if(!this.settingsEl||!this.user)return;let e=this.settingsEl.querySelector(".ua-gh-row");if(!e)return;let t=document.createElement("div");t.innerHTML=this.buildGithubRowHtml(this.user).trim();let n=t.firstElementChild;n&&(e.replaceWith(n),n.querySelector('[data-action="bind"]')?.addEventListener("click",()=>{this.startGithubBind()}),n.querySelector('[data-action="unbind"]')?.addEventListener("click",()=>{this.unbindGithub()}))}bindSettingsEvents(e){let t=e.querySelector(".ua-input");t?.addEventListener("input",()=>{this.nicknameDraft=t.value,this.setMsg("")}),t?.addEventListener("keydown",n=>{n.key==="Enter"&&this.saveNickname()}),e.querySelector('[data-action="save"]')?.addEventListener("click",()=>{this.saveNickname()}),e.querySelector('[data-action="close"]')?.addEventListener("click",()=>{this.closeSettings()}),e.querySelector('[data-action="bind"]')?.addEventListener("click",()=>{this.startGithubBind()}),e.querySelector('[data-action="unbind"]')?.addEventListener("click",()=>{this.unbindGithub()})}closeSettings(){this.saveBtnTimer!==null&&(clearTimeout(this.saveBtnTimer),this.saveBtnTimer=null),this.settingsEl?.remove(),this.settingsEl=null,this.settingsCleanup?.(),this.settingsCleanup=null}setMsg(e){let t=this.settingsEl?.querySelector('[data-role="msg"]');t&&(t.textContent=e,t.className=e?"ua-msg ua-msg-err":"ua-msg")}updateSaveBtn(e=!1){let t=this.settingsEl?.querySelector('[data-action="save"]');t&&(this.saveBtnTimer!==null&&(clearTimeout(this.saveBtnTimer),this.saveBtnTimer=null),t.disabled=this.saving,t.textContent=this.saving?"\u4FDD\u5B58\u4E2D\u2026":e?"\u5DF2\u4FDD\u5B58 \u2713":"\u4FDD\u5B58",e&&(this.saveBtnTimer=window.setTimeout(()=>{t.textContent="\u4FDD\u5B58",this.saveBtnTimer=null},2e3)))}startGithubBind(){let e=z();if(!e){window.alert("\u8BF7\u5148\u5B8C\u6210\u5FAE\u4FE1\u767B\u5F55");return}let n=`${this.opts.apiBase||window.location.origin}/api/oauth/github/authorize?token=${encodeURIComponent(e)}`;window.open(n,"github-bind","width=720,height=720,menubar=no,toolbar=no,location=no,status=no"),!this.githubMsgListener&&(this.githubMsgListener=o=>{let r=o.data;!r||r.type!=="github-bound"||(window.removeEventListener("message",this.githubMsgListener),this.githubMsgListener=null,this.fetchUser(!0).then(()=>{this.refreshGithubRow(),this.user?.github&&this.opts.onGithubBound?.(this.user)}))},window.addEventListener("message",this.githubMsgListener))}};var se="user-avatar",Xt="__USER_AVATAR_OPTIONS__";function Zt(){return window[Xt]}function le(i,e,t){let n=i.getAttribute(e);return n===null?t:n===""||n==="true"||n==="1"}function en(i,e,t){let n=i.getAttribute(e);if(n===null||n==="")return t;let o=Number(n);return Number.isFinite(o)?o:t}function tn(i){if(typeof i!="string"||i.trim()==="")return;let e=i.trim(),t=e.startsWith("#")?e.slice(1):e,n=document.getElementById(t);if(n)return n;try{return document.querySelector(e)??void 0}catch{return}}var Qe=[["theme-btn-bg","btnBg"],["theme-size","size"],["theme-accent","accent"],["theme-btn-border","btnBorder"],["theme-radius","radius"],["theme-bg","bg"],["theme-text","text"],["theme-sub-text","subText"],["theme-overlay","overlay"],["theme-danger","danger"],["theme-success","success"]],H=class extends HTMLElement{constructor(){super();this.widget=null;this.pollTimer=null;this.shadow=this.attachShadow({mode:"open"});let t=document.createElement("style");t.textContent=$,this.shadow.appendChild(t)}static get observedAttributes(){return["api-base","fixed","offset","size","z-index","portal","portal-el","login-required",...Qe.map(([t])=>t)]}static check(){return g.check()}connectedCallback(){this.mountWidget(),g.check()!==null&&this.startPolling()}disconnectedCallback(){this.stopPolling(),this.widget?.unmount(),this.widget=null}attributeChangedCallback(){this.isConnected&&(this.stopPolling(),this.mountWidget(),g.check()!==null&&this.startPolling())}startPolling(){this.pollTimer||(this.pollTimer=setInterval(()=>{g.check()===null&&(this.stopPolling(),this.mountWidget())},400))}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}mountWidget(){this.widget?.unmount();let t=g.check();t&&console.warn(`[${se}] ${t}`),this.widget=new g(this.buildOptions(),this.shadow),this.widget.mount()}buildOptions(){let t=Zt()??{},n=this.props??{},o=s=>this.getAttribute(s),r={};for(let[s,l]of Qe){let d=o(s);d!==null&&(r[l]=d)}let a={apiBase:o("api-base")??void 0,fixed:o("fixed")!==null?le(this,"fixed",!0):void 0,offset:o("offset")??void 0,size:o("size")??void 0,zIndex:o("z-index")!==null?en(this,"z-index",12e3):void 0,portal:o("portal")!==null?le(this,"portal",!0):void 0,portalEl:tn(o("portal-el")??void 0),loginRequired:o("login-required")!==null?le(this,"login-required",!1):void 0,theme:Object.keys(r).length?r:void 0};return{...de(t),...de(a),...de(n),theme:{...t.theme??{},...a.theme??{},...n.theme??{}}}}};function de(i){let e={};for(let[t,n]of Object.entries(i))n!==void 0&&(e[t]=n);return e}customElements.get(se)||customElements.define(se,H);var Q=`/* ============================================================
  site-navbar \u7EC4\u4EF6\u6837\u5F0F
  \u5168\u90E8\u4E3B\u9898\u901A\u8FC7 --sn-* CSS \u53D8\u91CF\u9A71\u52A8\uFF0C\u76F4\u63A5\u8986\u76D6\u53D8\u91CF\u5373\u53EF\u6362\u80A4\u3002

  \u6DF1\u6D45\u8272\u81EA\u9002\u5E94\uFF1A
  - \u9ED8\u8BA4\u503C\u7528 light-dark(\u6D45\u8272, \u6DF1\u8272)\uFF0C\u989C\u8272\u968F\u5BBF\u4E3B\u9875\u9762\u58F0\u660E\u7684 color-scheme \u5207\u6362\uFF1A
    \u5BBF\u4E3B\u58F0\u660E color-scheme: light / dark \u65F6\u7EC4\u4EF6\u5BF9\u5E94\u4F7F\u7528\u6D45\u8272 / \u6DF1\u8272\u4E3B\u9898\uFF1B
    \u5BBF\u4E3B\u672A\u58F0\u660E\u65F6\u7EE7\u627F UA \u9ED8\u8BA4\uFF0C\u8DDF\u968F\u7CFB\u7EDF prefers-color-scheme\uFF1B
  - \u4E0D\u652F\u6301 light-dark() \u7684\u8001\u6D4F\u89C8\u5668\uFF0C\u7531\u4E0B\u65B9 @media (prefers-color-scheme: dark)
    \u515C\u5E95\u4E3A\u7EAF\u6DF1\u8272\u503C\uFF1B
  - \u7528\u6237\u663E\u5F0F\u4F20\u5165 theme / \u8986\u76D6 --sn-* \u53D8\u91CF\u65F6\u4F18\u5148\u7EA7\u6700\u9AD8\uFF0C\u4E0D\u968F\u7CFB\u7EDF\u53D8\u5316\u3002
  ============================================================ */

/* \u53D8\u91CF\u9ED8\u8BA4\u503C\u540C\u65F6\u4F5C\u7528\u4E8E .sn-root\uFF08shadow/\u666E\u901A DOM\uFF09\u4E0E .sn-mobile\uFF08portal \u5230
   body\uFF0C\u8131\u79BB .sn-root \u540E\u65E0\u6CD5\u7EE7\u627F\u5176\u53D8\u91CF\uFF0C\u987B\u81EA\u8EAB\u6301\u6709\u9ED8\u8BA4\u503C\uFF09 */
.sn-root,
.sn-mobile {
  /* ===== \u4E3B\u9898\u53D8\u91CF\uFF08\u9ED8\u8BA4\u503C\uFF0C\u53EF\u5728\u4EFB\u610F\u7236\u7EA7\u8986\u76D6\uFF09 ===== */
  --sn-primary: light-dark(#1f2328, #e6edf3); /* \u54C1\u724C / hover \u6587\u5B57 */
  --sn-secondary: light-dark(#656d76, #8b949e); /* \u9ED8\u8BA4\u94FE\u63A5\u6587\u5B57 */
  --sn-accent: light-dark(#1a6dff, #4d9fff); /* \u5F53\u524D\u7AD9\u9AD8\u4EAE */
  --sn-hover-bg: light-dark(rgba(31, 35, 40, 0.06), rgba(255, 255, 255, 0.08)); /* hover \u80CC\u666F\uFF08\u94FE\u63A5 hover \u5DF2\u6539\u4E3A\u7EAF\u6587\u5B57\u53D8\u8272\uFF0C\u73B0\u4EC5 hamburger \u6309\u94AE\u4F7F\u7528\uFF09 */
  --sn-bg: light-dark(rgba(255, 255, 255, 0.55), rgba(28, 31, 36, 0.55)); /* \u4FDD\u7559\u53D8\u91CF\uFF1A\u5F53\u524D\u7AD9\u9AD8\u4EAE\u5DF2\u6539\u4E3A\u7EAF\u6587\u5B57\u53D8\u8272\uFF0C\u4E0D\u518D\u4F7F\u7528\u80CC\u666F */
  --sn-border: light-dark(rgba(27, 31, 36, 0.14), rgba(255, 255, 255, 0.14)); /* \u8FB9\u6846 / \u5E95\u90E8\u5206\u9694\u7EBF */
  --sn-radius: 12px; /* \u94FE\u63A5\u5706\u89D2 */
  --sn-font-size: 0.875rem; /* \u94FE\u63A5\u5B57\u53F7\uFF0814px\uFF09 */
  --sn-gap: 0.125rem; /* \u94FE\u63A5\u95F4\u8DDD */
  --sn-pad-x: 1rem; /* \u5BFC\u822A\u5185\u5BB9\u5DE6\u53F3\u5185\u8FB9\u8DDD\uFF08logo / \u5934\u50CF\u4E0D\u8D34\u89C6\u53E3\u8FB9\u7F18\uFF09 */
  --sn-avatar-size: 2.2rem; /* \u5934\u50CF\u5BB9\u5668\u5C3A\u5BF8\uFF0C\u7EA6\u675F user-avatar \u4E0D\u8D85\u51FA\u5BFC\u822A\u680F */
  --sn-font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei",
    sans-serif;
}

/* \u4E0D\u652F\u6301 light-dark() \u7684\u6D4F\u89C8\u5668\uFF1A\u6DF1\u8272\u7CFB\u7EDF\u4E0B\u7528\u7EAF\u6DF1\u8272\u503C\u515C\u5E95 */
@media (prefers-color-scheme: dark) {
  .sn-root,
  .sn-mobile {
    --sn-primary: #e6edf3;
    --sn-secondary: #8b949e;
    --sn-accent: #4d9fff;
    --sn-hover-bg: rgba(255, 255, 255, 0.08);
    --sn-bg: rgba(28, 31, 36, 0.55);
    --sn-border: rgba(255, 255, 255, 0.14);
  }
}

/* Web Component host\uFF1A\u81EA\u5B9A\u4E49\u5143\u7D20\u9ED8\u8BA4 display: inline\uFF08\u7C7B\u4F3C span\uFF09\uFF0C
   \u4F1A\u88AB\u7236\u7EA7\u884C\u6846 / baseline / line-height \u5F71\u54CD\uFF0C\u5728\u4E0D\u540C\u5BBF\u4E3B\u5E03\u5C40\u91CC\u53EF\u80FD
   \u4EA7\u751F\u5FAE\u5999\u5782\u76F4\u504F\u79FB\u3002\u8FD9\u91CC\u5F3A\u5236 block\uFF0C\u8BA9 host \u9AD8\u5EA6=\u5185\u5BB9\u9AD8\u5EA6\u3001\u5E03\u5C40\u66F4\u53EF\u63A7\u3002 */
:host {
  display: block;
}

.sn-root {
  position: relative;
  font-family: var(--sn-font-family);
  /* \u4E0D\u786C\u7F16\u7801 color-scheme\uFF1A\u7EE7\u627F\u5BBF\u4E3B\u9875\u9762\u58F0\u660E\u7684\u914D\u8272\u65B9\u6848\u3002
     \u5BBF\u4E3B\u58F0\u660E color-scheme: light / dark \u2192 \u7EC4\u4EF6\u5BF9\u5E94\u6D45\u8272 / \u6DF1\u8272\u4E3B\u9898\uFF1B
     \u5BBF\u4E3B\u672A\u58F0\u660E \u2192 \u7EE7\u627F UA \u9ED8\u8BA4\uFF0C\u8DDF\u968F\u7CFB\u7EDF prefers-color-scheme\u3002 */
  line-height: 1.5;
}

/* \u5E95\u90E8\u5206\u9694\u7EBF\uFF1A\u4F2A\u5143\u7D20\u6491\u6EE1\u6574\u4E2A\u89C6\u53E3\u5BBD\u5EA6\uFF08\u7EC4\u4EF6\u53EF\u80FD\u5D4C\u5728\u5E26\u5DE6\u53F3\u5185\u8FB9\u8DDD\u7684
   \u5BB9\u5668\u91CC\uFF0C\u76F4\u63A5\u7528 border-bottom \u4F1A\u88AB\u5BB9\u5668\u5BBD\u5EA6\u9650\u5236\u3001\u5230\u4E0D\u4E86\u4E24\u8FB9\uFF09 */
.sn-root::after {
  content: "";
  position: absolute;
  bottom: -1px;
  left: calc(50% - 50vw);
  width: 100vw;
  height: 1px;
  background: var(--sn-border);
  pointer-events: none;
}

.sn-root * {
  box-sizing: border-box;
}

.sn-root a {
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
}

/* ==================== \u5BFC\u822A\u680F ==================== */

.sn-bar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  /* \u5DE6\u53F3\u7559\u767D\uFF1Alogo / \u5934\u50CF\u4E0D\u8D34\u89C6\u53E3\u8FB9\u7F18\uFF1B\u5E95\u90E8\u5206\u9694\u7EBF\u662F ::after \u4F2A\u5143\u7D20\uFF0C
     \u4E0D\u53D7\u6B64 padding \u5F71\u54CD\uFF0C\u4F9D\u7136\u6491\u6EE1\u6574\u9875 */
  padding: 0 var(--sn-pad-x);
}

/* \u54C1\u724C\u533A */
.sn-brand {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem 0.5rem;
  font-weight: 700;
  font-size: 1rem;
  color: var(--sn-primary);
  white-space: nowrap;
  transition: color 0.3s ease;
}

.sn-brand-icon {
  display: inline-flex;
  align-items: center;
  font-size: 1.1em;
  line-height: 1;
}

/* \u54C1\u724C\u56FE\u7247 logo\uFF08\u5706\u89D2\u65B9\u5F62\u3001\u56FA\u5B9A\u5C3A\u5BF8\u3001\u9632\u6B62\u62C9\u53D8\u5F62\uFF09\uFF1A
 * \u7528\u5706\u89D2\u65B9\u5F62\u800C\u975E\u5706\u5F62\uFF0C\u4E0E\u53F3\u4FA7\u5706\u5F62\u5934\u50CF\u5F62\u6210\u300C\u65B9 vs \u5706\u300D\u7684\u5BF9\u6BD4\uFF0C
 * \u907F\u514D\u5DE6\u53F3\u4E24\u4E2A\u5706\u5BF9\u79F0\u91CD\u590D */
.sn-brand-img {
  width: 1.8em;
  height: 1.8em;
  border-radius: 25%;
  object-fit: cover;
  display: block;
}

.sn-brand:hover {
  color: var(--sn-accent);
}

/* \u94FE\u63A5\u7EC4\uFF1A\u7528\u7EDD\u5BF9\u5B9A\u4F4D\u5C45\u4E2D\u4E8E\u6574\u4E2A\u5BFC\u822A\u680F\uFF08\u89C6\u53E3\u4E2D\u5FC3\uFF09\uFF0C
   \u4E0D\u518D\u53D7\u54C1\u724C / \u5934\u50CF\u5BBD\u5EA6\u4E0D\u5BF9\u79F0\u5F71\u54CD\uFF0C\u4E0E\u4E0B\u65B9\u9875\u9762\u5185\u5BB9\uFF08\u5982\u516C\u544A\uFF09\u4E2D\u5FC3\u7EBF\u5BF9\u9F50 */
.sn-links {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--sn-gap);
}

.sn-link {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0.375rem 0.75rem;
  border-radius: var(--sn-radius);
  font-size: var(--sn-font-size);
  font-weight: 500;
  color: var(--sn-secondary);
  white-space: nowrap;
  transition: color 0.3s ease;
}

.sn-link-icon {
  font-size: 1.1em;
  line-height: 1;
}

/* hover \u4E0E\u5F53\u524D\u7AD9\u9AD8\u4EAE\u4E00\u81F4\uFF1A\u53EA\u505A\u6587\u5B57\u53D8\u8272\uFF0C\u4E0D\u52A0\u80CC\u666F */
.sn-link:hover {
  color: var(--sn-primary);
}

/* \u5F53\u524D\u7AD9\u9AD8\u4EAE\uFF1A\u53EA\u505A\u6587\u5B57\u53D8\u8272\uFF0C\u4E0D\u52A0\u80CC\u666F / \u63CF\u8FB9\u5708 */
.sn-link.sn-active {
  color: var(--sn-accent);
}

/* \u5934\u50CF\u533A\uFF1A\u56FA\u5B9A\u5C3A\u5BF8\u5BB9\u5668\uFF0C\u7EA6\u675F user-avatar \u7684\u5706\u5F62\u5934\u50CF\u4E0E\u5BFC\u822A\u680F\u534F\u8C03 */
.sn-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: var(--sn-avatar-size);
  height: var(--sn-avatar-size);
  max-width: var(--sn-avatar-size);
  max-height: var(--sn-avatar-size);
  margin-left: auto;
}

/* ==================== \u79FB\u52A8\u7AEF hamburger ==================== */

.sn-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  padding: 0;
  border: 1px solid var(--sn-border);
  border-radius: var(--sn-radius);
  background: transparent;
  color: var(--sn-secondary);
  cursor: pointer;
  transition: background-color 0.3s ease, color 0.3s ease;
  -webkit-tap-highlight-color: transparent;
}

.sn-toggle:hover {
  background: var(--sn-hover-bg);
  color: var(--sn-primary);
}

.sn-toggle svg {
  width: 1.25rem;
  height: 1.25rem;
}

/* ==================== \u79FB\u52A8\u7AEF\u4E0B\u62C9\u83DC\u5355 ====================
   Portal \u6A21\u5F0F\u4E0B\u6302\u5230 body\uFF08\u8131\u79BB shadow DOM\uFF09\uFF0C\u7531 JS \u5199\u5165
   position: fixed + top/left/width\uFF0C\u7D27\u8D34\u5BFC\u822A\u680F\u4E0B\u65B9\u3002
   CSS \u53EA\u8D1F\u8D23\u5916\u89C2\uFF1A\u73BB\u7483\u80CC\u666F\u3001\u9634\u5F71\u3001\u5C42\u53E0\u4E0A\u4E0B\u6587\u7B49\u3002
   \u94FE\u63A5\u989C\u8272/\u53BB\u4E0B\u5212\u7EBF\u5FC5\u987B\u663E\u5F0F\u8BBE\u7F6E\uFF0C\u56E0\u4E3A .sn-root a \u9009\u62E9\u5668
   \u53EA\u5BF9 shadow DOM \u5185\u7684 <a> \u751F\u6548\uFF0Cportal \u51FA\u53BB\u540E\u4E0D\u751F\u6548\u3002
*/

.sn-mobile {
  /* \u5FC5\u987B\u59CB\u7EC8 fixed \u8131\u79BB\u6587\u6863\u6D41\uFF1A
   * position \u4E0D\u80FD\u4F9D\u8D56 JS \u6253\u5F00\u65F6\u624D\u8BBE\u7F6E\uFF08\u5426\u5219\u5173\u95ED\u65F6\u56DE\u5230 static\uFF0C
   * \u4F1A\u4EE5 display:flex \u5728 body \u672B\u5C3E\u6491\u51FA\u7A7A\u767D\uFF0C\u628A\u6B63\u5E38\u9875\u9762\u9876\u4E0B\u53BB\uFF09\u3002
   * fixed \u8BA9\u5B83\u5728\u4EFB\u4F55\u65F6\u523B\u90FD\u4E0D\u53C2\u4E0E\u5E03\u5C40\uFF1Btop/left/right \u7531 JS \u6253\u5F00\u65F6\u5199\u5165\u3002 */
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 0.5rem;
  width: auto;
  /* portal \u5230 body \u540E\u7EE7\u627F body \u7684 color-scheme\uFF08\u5BBF\u4E3B\u58F0\u660E light/dark
     \u6216 UA \u9ED8\u8BA4\u8DDF\u968F\u7CFB\u7EDF\uFF09\uFF0Clight-dark() \u53D8\u91CF\u968F\u4E4B\u5207\u6362 */
  background: light-dark(rgba(255, 255, 255, 0.94), rgba(24, 26, 32, 0.94));
  border: 1px solid var(--sn-border);
  border-radius: calc(var(--sn-radius) + 4px);
  /* \u5F3A\u5316\u73BB\u7483\u6548\u679C\uFF1A
   * 1. \u9AD8\u4E0D\u900F\u660E\u80CC\u666F\uFF080.94\uFF09\u907F\u514D\u4E0E\u6D45\u8272\u9875\u9762\u80CC\u666F\u878D\u5408"\u9690\u5F62"
   * 2. saturate(180%) \u63D0\u5347\u80CC\u666F\u8272\u5F69\u9971\u548C\u5EA6\uFF0C\u73BB\u7483\u8D28\u611F\u66F4\u660E\u663E
   * 3. isolation: isolate \u521B\u5EFA\u72EC\u7ACB\u5806\u53E0\u4E0A\u4E0B\u6587\uFF0C\u9632\u6B62 backdrop-filter \u5728
   *    transform / contain \u7956\u5148\u4E0B\u6E32\u67D3\u8FB9\u754C\u5F02\u5E38
   * 4. translateZ(0) \u89E6\u53D1\u72EC\u7ACB GPU \u5408\u6210\u5C42 */
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  box-shadow:
    0 16px 48px rgba(15, 23, 42, 0.18),
    0 4px 12px rgba(15, 23, 42, 0.08),
    inset 0 1px 0 light-dark(rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.08));
  isolation: isolate;
  transform: translateY(-8px) translateZ(0);
  z-index: 11000;
  /* \u9ED8\u8BA4\u72B6\u6001\uFF1A\u900F\u660E + \u9690\u85CF\uFF0C\u4E3A\u6253\u5F00\u52A8\u753B\u51C6\u5907 */
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform-origin: top right;
  transition:
    opacity 0.18s ease,
    transform 0.18s cubic-bezier(0.16, 1, 0.3, 1),
    visibility 0.18s ease;
}

.sn-mobile.sn-open {
  opacity: 1;
  visibility: visible;
  transform: translateY(0) translateZ(0);
  /* \u6CE8\u610F\uFF1A\u5185\u8054 top/left/width \u7531 JS \u5728 updateMobilePosition \u4E2D\u5199\u5165\uFF0C
     \u6B64\u5904 transform \u4EC5\u505A\u4F4D\u79FB\uFF0C\u4E0D\u8986\u76D6 position */
  pointer-events: auto;
}

/* portal \u51FA\u53BB\u7684\u94FE\u63A5\u5FC5\u987B\u72EC\u7ACB\u8BBE\u7F6E\u989C\u8272\u548C\u53BB\u4E0B\u5212\u7EBF\uFF0C
   \u56E0\u4E3A .sn-root a \u9009\u62E9\u5668\u53EA\u5BF9 shadow DOM \u5185\u7684 <a> \u751F\u6548 */
.sn-mobile .sn-link {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  width: 100%;
  padding: 0.75rem 1rem;
  border-radius: calc(var(--sn-radius) - 2px);
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--sn-secondary);
  text-decoration: none;
  white-space: nowrap;
  transition:
    color 0.2s ease,
    transform 0.2s ease;
}

.sn-mobile .sn-link-icon {
  font-size: 1.05em;
  line-height: 1;
  width: 1.25em;
  text-align: center;
  flex-shrink: 0;
}

/* hover \u4E0E\u5F53\u524D\u7AD9\u9AD8\u4EAE\u4E00\u81F4\uFF1A\u53EA\u505A\u6587\u5B57\u53D8\u8272\uFF0C\u4E0D\u52A0\u80CC\u666F */
.sn-mobile .sn-link:hover {
  color: var(--sn-primary);
}

/* \u6309\u538B\u53CD\u9988\u53EA\u4FDD\u7559\u8F7B\u5FAE\u7F29\u653E\uFF0C\u4E0D\u52A0\u80CC\u666F */
.sn-mobile .sn-link:active {
  transform: scale(0.98);
}

/* \u5F53\u524D\u7AD9\u9AD8\u4EAE\uFF1A\u4E0E\u684C\u9762\u7AEF\u4E00\u81F4\uFF0C\u53EA\u505A\u6587\u5B57\u53D8\u8272 */
.sn-mobile .sn-link.sn-active {
  color: var(--sn-accent);
}

/* ==================== \u54CD\u5E94\u5F0F ==================== */

@media (max-width: 768px) {
  .sn-links {
    display: none;
  }
  .sn-toggle {
    display: inline-flex;
  }
}
`;function on(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ce(i){return on(i)}function Ye(i){return i.replace(/^www\./i,"")}function ue(i){try{let e=Ye(new URL(i,window.location.href).hostname),t=Ye(window.location.hostname);return!e||!t?null:e===t?"exact":t.endsWith("."+e)?"sub":null}catch{return null}}function Kn(i){return ue(i)!==null}var he='<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M2 5a1 1 0 011-1h14a1 1 0 110 2H3a1 1 0 01-1-1zm0 5a1 1 0 011-1h14a1 1 0 110 2H3a1 1 0 01-1-1zm0 5a1 1 0 011-1h14a1 1 0 110 2H3a1 1 0 01-1-1z" clip-rule="evenodd"/></svg>',Ke='<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>';var rn="https://unpkg.com/wx-auth-sdk@latest/dist/wx-auth.umd.js",pe=null,Ve=!1;function Je(){if(!(typeof window>"u"))return window.WxAuth}function Xe(i={}){let{src:e=rn,enabled:t=!0,initOptions:n={silent:!0,required:!1},pollInterval:o=100,timeout:r=1e4,onReady:a,onError:s}=i;if(!t)return Promise.resolve(!1);let l=Je();return l?(a?.(l),Promise.resolve(!0)):(pe||(pe=new Promise(d=>{an(e);let c=Date.now(),p=setInterval(()=>{let u=Je();if(u){if(clearInterval(p),!Ve&&typeof u.init=="function")try{u.init(n),Ve=!0}catch(h){console.warn("[site-navbar] WxAuth.init \u8C03\u7528\u5931\u8D25",h)}a?.(u),d(!0)}else if(Date.now()-c>r){clearInterval(p);let h=`wx-auth-sdk \u52A0\u8F7D\u8D85\u65F6\uFF08${r}ms\uFF09`;console.warn(`[site-navbar] ${h}\uFF0C\u5934\u50CF\u767B\u5F55\u529F\u80FD\u4E0D\u53EF\u7528\uFF0C\u5BFC\u822A\u680F\u7167\u5E38\u6E32\u67D3`),s?.(h),d(!1)}},o)})),pe)}function an(i){if(typeof document>"u"||Array.from(document.querySelectorAll("script[data-wx-auth-sdk]")).some(n=>n.src===i))return;let t=document.createElement("script");t.src=i,t.async=!0,t.setAttribute("data-wx-auth-sdk",""),t.onerror=()=>{console.warn(`[site-navbar] wx-auth-sdk \u52A0\u8F7D\u5931\u8D25\uFF1A${i}\uFF0C\u5934\u50CF\u529F\u80FD\u4E0D\u53EF\u7528\uFF0C\u5BFC\u822A\u680F\u7167\u5E38\u6E32\u67D3`)},(document.head||document.documentElement).appendChild(t)}var sn=[{href:"https://www.shenzjd.com",label:"AI\u60C5\u62A5\u5C40",icon:"\u{1F3E0}"},{href:"https://panhub.shenzjd.com",label:"\u7F51\u76D8\u641C\u7D22",icon:"\u{1F50D}"},{href:"https://h5.lot-ml.com/ProductEn/Index/3d58b4cfe8b560c8",label:"\u6D41\u91CF\u5361",icon:"\u{1F4F6}"},{href:"https://tvbox.shenzjd.com/",label:"TVbox \u63A5\u53E3",icon:"\u{1F4FA}"},{href:"https://navhub.shenzjd.com",label:"\u5BFC\u822A\u68EE\u6797",icon:"\u{1F9ED}"},{href:"https://jietingche.shenzjd.com/",label:"\u505C\u8F66\u6708\u5361",icon:"\u{1F17F}\uFE0F"},{href:"https://portfolio.shenzjd.com/products",label:"\u66F4\u591A",icon:"\u2728"}],ln={icon:'<img class="sn-brand-img" src="https://cdn.jsdmirror.com/gh/wu529778790/img.shenzjd.com@master/blog/imgx-20260701-180125-c1ub.webp" alt="\u795E\u65CF\u4E5D\u5E1D" />',text:"\u795E\u65CF\u4E5D\u5E1D"},Ze="2.2rem",Y="user-avatar",et="https://unpkg.com/@wu529778790/user-avatar@latest/dist/user-avatar.wc.js",dn=15e3,K=null;function cn(i){return customElements.get(Y)?Promise.resolve(!0):(K||(K=new Promise(e=>{let t=document.createElement("script");t.src=i||et,t.async=!0,t.onload=()=>{let n=customElements.whenDefined(Y).then(()=>!0,()=>!1),o=new Promise(r=>setTimeout(()=>r(!1),dn));Promise.race([n,o]).then(e)},t.onerror=()=>e(!1),(document.head||document.documentElement).appendChild(t)})),K.then(e=>(e||(K=null),e)))}var un={primary:"light-dark(#1f2328, #e6edf3)",secondary:"light-dark(#656d76, #8b949e)",accent:"light-dark(#1a6dff, #4d9fff)",hoverBg:"light-dark(rgba(31, 35, 40, 0.06), rgba(255, 255, 255, 0.08))",bg:"light-dark(rgba(255, 255, 255, 0.55), rgba(28, 31, 36, 0.55))",border:"light-dark(rgba(27, 31, 36, 0.14), rgba(255, 255, 255, 0.14))",radius:"12px",fontFamily:'-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif'},V=class{constructor(e={},t=document.body){this.avatarEl=null;this.toggleEl=null;this.mobileEl=null;this.mobileOpen=!1;this.onDocClick=e=>{if(!this.mobileOpen)return;let t=e.target;!this.root.contains(t)&&!(this.mobileEl&&this.mobileEl.contains(t))&&this.setMobileOpen(!1)};this.onKeyDown=e=>{e.key==="Escape"&&this.mobileOpen&&this.setMobileOpen(!1)};this.onResize=()=>{this.mobileOpen&&window.innerWidth>this.opts.breakpoint&&this.setMobileOpen(!1)};this.onScroll=()=>{this.mobileOpen&&this.updateMobilePosition()};this.container=t,this.opts=this.resolve(e),this.root=document.createElement("div"),this.root.className="sn-root"}static check(){let e=customElements.get(Y);return e&&typeof e.check=="function"?e.check():window.WxAuth?null:"\u672A\u68C0\u6D4B\u5230\u5FAE\u4FE1\u8BA4\u8BC1 SDK\uFF08window.WxAuth\uFF09\uFF0C\u8BF7\u5148\u5F15\u5165 wx-auth-sdk \u5E76\u8C03\u7528 WxAuth.init()"}mount(e){return this.root.isConnected?this:(e?e.appendChild(this.root):this.container instanceof ShadowRoot?this.container.appendChild(this.root):this.container===document.body?document.body.appendChild(this.root):this.container.appendChild(this.root),this.applyTheme(),this.render(),Xe(this.opts.wxAuth),this)}unmount(){this.destroy()}destroy(){this.avatarEl?.remove(),this.avatarEl=null,this.mobileEl&&this.mobileEl.parentElement&&this.mobileEl.parentElement.removeChild(this.mobileEl),this.mobileEl=null,document.removeEventListener("click",this.onDocClick),document.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("resize",this.onResize),window.removeEventListener("scroll",this.onScroll,!0),this.root.remove()}resolve(e){return{links:e.links??sn,brand:e.brand??ln,avatar:e.avatar??!0,avatarOptions:{size:Ze,...e.avatarOptions??{},theme:{size:Ze,...e.avatarOptions?.theme??{}},fixed:!1},theme:{...un,...e.theme??{}},breakpoint:e.breakpoint??768,portalEl:e.portalEl??document.body,onNavigate:e.onNavigate,wxAuth:e.wxAuth??{}}}applyTheme(){let e=this.opts.theme,t=this.root.style;t.setProperty("--sn-primary",e.primary),t.setProperty("--sn-secondary",e.secondary),t.setProperty("--sn-accent",e.accent),t.setProperty("--sn-hover-bg",e.hoverBg),t.setProperty("--sn-bg",e.bg),t.setProperty("--sn-border",e.border),t.setProperty("--sn-radius",e.radius),t.setProperty("--sn-font-family",e.fontFamily)}render(){this.root.innerHTML="";let e=this.computeActiveHref(),t=document.createElement("div");t.className="sn-bar",this.opts.brand&&t.appendChild(this.renderBrand(this.opts.brand));let n=document.createElement("nav");n.className="sn-links";for(let s of this.opts.links)n.appendChild(this.renderLink(s,s.href===e));if(t.appendChild(n),this.opts.avatar){let s=document.createElement("div");s.className="sn-avatar",t.appendChild(s);let l=document.createElement(Y),{src:d,...c}=this.opts.avatarOptions;l.props=c,s.appendChild(l),this.avatarEl=l,cn(d).then(p=>{p||console.warn(`[site-navbar] <user-avatar> \u52A0\u8F7D\u5931\u8D25\uFF0C\u5934\u50CF\u672A\u6E32\u67D3\uFF1A${d||et}`)})}let o=document.createElement("button");o.className="sn-toggle",o.type="button",o.setAttribute("aria-label","\u83DC\u5355"),o.setAttribute("aria-expanded","false"),o.innerHTML=he,o.addEventListener("click",s=>{s.stopPropagation(),this.setMobileOpen(!this.mobileOpen)}),t.appendChild(o),this.toggleEl=o,this.root.appendChild(t);let r=document.createElement("div");r.className="sn-mobile",r.setAttribute("role","menu"),r.setAttribute("aria-hidden","true");for(let s of this.opts.links)r.appendChild(this.renderLink(s,s.href===e));let a=document.createElement("style");a.setAttribute("data-sn-portal-styles",""),a.textContent=Q,r.appendChild(a),this.opts.portalEl.appendChild(r),this.mobileEl=r,document.addEventListener("click",this.onDocClick),document.addEventListener("keydown",this.onKeyDown),window.addEventListener("resize",this.onResize),window.addEventListener("scroll",this.onScroll,!0)}renderBrand(e){let t=document.createElement("a");t.className="sn-brand";let n=e.href??window.location.origin;t.href=ce(n);try{new URL(n,window.location.href).origin===window.location.origin?t.target="_self":(t.target="_blank",t.rel="noopener noreferrer")}catch{t.target="_blank",t.rel="noopener noreferrer"}if(e.icon){let o=document.createElement("span");o.className="sn-brand-icon",o.innerHTML=e.icon,t.appendChild(o)}return e.text&&t.appendChild(document.createTextNode(e.text)),t}renderLink(e,t){let n=document.createElement("a");if(n.className="sn-link",n.href=ce(e.href),n.target="_blank",n.rel="noopener noreferrer",t&&n.classList.add("sn-active"),n.setAttribute("aria-current",t?"page":"false"),e.icon){let o=document.createElement("span");o.className="sn-link-icon",o.innerHTML=e.icon,n.appendChild(o)}return n.appendChild(document.createTextNode(e.label)),n.addEventListener("click",o=>this.opts.onNavigate?.(e,o)),n}computeActiveHref(){for(let e of this.opts.links)if(e.active===!0)return e.href;for(let e of this.opts.links)if(e.active!==!1&&ue(e.href)==="exact")return e.href;return null}setMobileOpen(e){this.mobileOpen=e,this.mobileEl&&(this.mobileEl.classList.toggle("sn-open",e),this.mobileEl.setAttribute("aria-hidden",String(!e)),e&&this.updateMobilePosition()),this.toggleEl&&(this.toggleEl.setAttribute("aria-expanded",String(e)),this.toggleEl.innerHTML=e?Ke:he)}updateMobilePosition(){if(!this.mobileEl)return;let e=this.root.getBoundingClientRect(),t=this.mobileEl.style;t.position="fixed",t.top=`${Math.round(e.bottom+8)}px`,t.left="16px",t.right="16px",t.width="auto"}};var me="site-navbar",hn="__SITE_NAVBAR_OPTIONS__";function pn(){return window[hn]}function tt(i,e,t){let n=i.getAttribute(e);return n===null?t:n===""||n==="true"||n==="1"}var nt=[["theme-primary","primary"],["theme-secondary","secondary"],["theme-accent","accent"],["theme-hover-bg","hoverBg"],["theme-bg","bg"],["theme-border","border"],["theme-radius","radius"],["theme-font-family","fontFamily"]],R=class extends HTMLElement{constructor(){super();this.widget=null;this.shadow=this.attachShadow({mode:"open"});let t=document.createElement("style");t.textContent=Q,this.shadow.appendChild(t)}static get observedAttributes(){return["brand","brand-icon","avatar","avatar-src","links","wx-auth-enabled",...nt.map(([t])=>t)]}connectedCallback(){this.mountWidget()}disconnectedCallback(){this.widget?.unmount(),this.widget=null}attributeChangedCallback(){this.isConnected&&this.mountWidget()}mountWidget(){this.widget?.unmount(),this.widget=new V(this.buildOptions(),this.shadow),this.widget.mount()}buildOptions(){let t=pn()??{},n=m=>this.getAttribute(m),o={};for(let[m,k]of nt){let x=n(m);x!==null&&(o[k]=x)}let r=t.brand,a=n("brand");a!==null&&(r={...t.brand??{},text:a});let s=n("brand-icon");s!==null&&(r={...r??{},icon:s});let l=t.links,d=n("links");if(d!==null)try{let m=JSON.parse(d);Array.isArray(m)&&(l=m)}catch{}let c=t.avatarOptions,p=n("avatar-src");p!==null&&(c={...c??{},src:p});let u=t.wxAuth;return n("wx-auth-enabled")!==null&&(u={...u??{},enabled:tt(this,"wx-auth-enabled",!0)}),{...t,links:l,brand:r,avatar:tt(this,"avatar",t.avatar??!0),avatarOptions:c,wxAuth:u,theme:{...t.theme??{},...o},onNavigate:t.onNavigate}}};function mn(){let i="data-sn-placeholder";if(document.getElementById(i))return;let e=document.createElement("style");e.id=i,e.textContent=`${me}:not(:defined) {
  display: block;
  height: var(--sn-navbar-height, 44px);
  box-sizing: border-box;
}`,(document.head||document.documentElement).appendChild(e)}customElements.get(me)||(mn(),customElements.define(me,R));})();
