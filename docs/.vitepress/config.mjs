import { defineConfig } from 'vitepress'
import { readFileSync } from 'node:fs'
import { createKnowledgeSidebar } from './knowledge-system.mjs'

const rasterImageDimensions = new Map([
  ['/illustrations/aima-application-engineering.webp', [1536, 1024]],
  ['/illustrations/evaluation-human-control.webp', [1536, 1024]],
  ['/bitmaps/tech-selection-board.png', [1600, 900]]
])

const imageDimensionCache = new Map()

function getLocalImageDimensions(src) {
  const cleanSrc = src.split(/[?#]/, 1)[0]
  if (!cleanSrc.startsWith('/')) return undefined
  if (imageDimensionCache.has(cleanSrc)) return imageDimensionCache.get(cleanSrc)

  let dimensions = rasterImageDimensions.get(cleanSrc)
  if (!dimensions && cleanSrc.endsWith('.svg')) {
    try {
      const svg = readFileSync(new URL(`../public${cleanSrc}`, import.meta.url), 'utf8')
      const viewBox = svg.match(/\bviewBox=["']\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)\s*["']/i)
      if (viewBox) dimensions = [Number(viewBox[1]), Number(viewBox[2])]
    } catch {
      dimensions = undefined
    }
  }

  imageDimensionCache.set(cleanSrc, dimensions)
  return dimensions
}

function enhanceImageTags(html) {
  const isCriticalHeroMedia = html.includes('home-hero__media')

  return html.replace(/<img\b([^>]*)>/gi, (tag, attributes) => {
    const srcMatch = attributes.match(/\bsrc=(["'])(.*?)\1/i)
    if (!srcMatch) return tag

    const additions = []
    const dimensions = getLocalImageDimensions(srcMatch[2])
    if (dimensions && !/\bwidth\s*=/i.test(attributes)) additions.push(`width="${dimensions[0]}"`)
    if (dimensions && !/\bheight\s*=/i.test(attributes)) additions.push(`height="${dimensions[1]}"`)
    if (!/\bdecoding\s*=/i.test(attributes)) additions.push('decoding="async"')

    if (isCriticalHeroMedia) {
      if (!/\bfetchpriority\s*=/i.test(attributes)) additions.push('fetchpriority="high"')
    } else if (!/\bloading\s*=/i.test(attributes)) {
      additions.push('loading="lazy"')
    }

    return additions.length ? `<img${attributes} ${additions.join(' ')}>` : tag
  })
}

function installImageMetadata(md) {
  for (const ruleName of ['html_block', 'html_inline']) {
    const fallback = (tokens, index) => tokens[index].content
    const render = md.renderer.rules[ruleName] ?? fallback
    md.renderer.rules[ruleName] = (...args) => enhanceImageTags(render(...args))
  }
}

export default defineConfig({
  title: '维知 Wiki',
  description: '面向应用工程的 AI 思想与方法论知识库，连接系统思维、Agent 循环、业务建模与企业交付',
  lang: 'zh-CN',
  base: '/',
  srcExclude: ['superpowers/**/*.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/weizhi-mark-v1.png' }],
    ['meta', { name: 'theme-color', content: '#f7f8f5', media: '(prefers-color-scheme: light)' }],
    ['meta', { name: 'theme-color', content: '#07111f', media: '(prefers-color-scheme: dark)' }]
  ],
  // Build into docs/.vitepress/dist (gitignored, matches vercel.json). Set WIKI_OUT_DIR to build elsewhere.
  outDir: process.env.WIKI_OUT_DIR || '.vitepress/dist',
  cleanUrls: true,
  lastUpdated: true,
  markdown: {
    lineNumbers: true,
    config: installImageMetadata
  },
  themeConfig: {
    logo: { src: '/weizhi-mark-v1.png', alt: '维知 Wiki' },
    outline: [2, 3],
    outlineTitle: '本页锚点',
    search: {
      provider: 'local'
    },
    nav: [
      { text: '首页', link: '/' },
      { text: '知识体系', link: '/system/' },
      { text: '应用演进', link: '/system/evolution' },
      { text: 'Agent 工程', link: '/system/agents' },
      { text: '企业 AI', link: '/system/enterprise' },
      { text: '案例研究', link: '/system/cases' },
      { text: '学习资料', link: '/system/learning' },
      { text: '关于维知', link: '/about' },
      {
        text: '维知服务',
        items: [
          { text: '返回维知官网', link: 'https://weizhihub.cn/' },
          { text: '在线咨询', link: 'https://weizhihub.cn/consult' }
        ]
      }
    ],
    sidebar: createKnowledgeSidebar(),
    footer: {
      message: '维知 Wiki · 面向应用工程的 AI 思想与方法论',
      copyright: '维知'
    }
  }
})
