import type { FloatingAdItem } from './FloatingAd'

/**
 * 组件内置默认广告：零配置自动展示。
 *
 * 所有引用 floating-ad 的站点无需任何配置就会显示这条广告；
 * 以后要更换素材 / 跳转链接，只改这里一处即可全站生效。
 *
 * 页面仍可通过以下方式覆盖或关闭：
 * - 标签属性 ad-src / ads-json 传入自定义广告（优先级最高）
 * - window.__FLOATING_AD_OPTIONS__ 全局配置传入自定义广告
 * - 显式传空数组（ads: [] / ads-json="[]"）可关闭广告不渲染
 * - <html data-fa-auto="false"> 关闭「无标签自动注入」
 */
export const DEFAULT_ADS: readonly FloatingAdItem[] = [
  {
    src: 'https://cdn.jsdmirror.com/gh/wu529778790/img.shenzjd.com@main/blog/qwen-office-square-20261215.png',
    href: 'https://qwenwork.cn/download?utm_source=rentuibang&utm_content=banner3405',
    alt: '千问办公 · AI 生成文档与 PPT，电脑端下载体验',
    target: '_blank'
  },
  {
    src: 'https://cdn.jsdmirror.com/gh/wu529778790/img.shenzjd.com@main/blog/kuaishou-square-20261215.png',
    href: 'https://cdn.jsdmirror.com/gh/wu529778790/img.shenzjd.com@main/blog/img.shenzjd.com-20261215-103551-q4sm.png',
    alt: '快手极速版 搜索 神族九帝',
    target: '_blank'
  }
]
