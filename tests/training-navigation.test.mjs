import test from 'node:test'
import assert from 'node:assert/strict'
import config from '../docs/.vitepress/config.mjs'

test('内部工程文档不会进入公开站点', () => {
  assert.deepEqual(config.srcExclude, ['superpowers/**/*.md'])
})

test('公开站点使用维知 Wiki 品牌名称', () => {
  assert.equal(config.title, '维知 Wiki')
  assert.match(config.description, /应用工程/)
  assert.match(config.themeConfig.footer.message, /^维知 Wiki/)
  assert.equal(config.themeConfig.footer.copyright, '维知')
})

test('公开导航使用维知 V1 品牌标识，而非知识库应用图标', () => {
  assert.deepEqual(config.themeConfig.logo, { src: '/weizhi-mark-v1.png', alt: '维知 Wiki' })
  assert.deepEqual(
    config.head.find(([tag, attributes]) => tag === 'link' && attributes.rel === 'icon'),
    ['link', { rel: 'icon', type: 'image/png', href: '/weizhi-mark-v1.png' }]
  )
  assert.equal(config.head.filter(([tag, attributes]) => tag === 'meta' && attributes.name === 'theme-color').length, 2)
})

test('方法论导航保留学习入口与完整的 11 个培训页面', () => {
  const trainingNav = config.themeConfig.nav.find((item) => item.link === '/system/learning')
  assert.equal(trainingNav?.text, '学习资料')

  assert.equal(config.themeConfig.sidebar.length, 8)
  const trainingGroup = config.themeConfig.sidebar[7].items.find((group) => group.text === 'AI 培训与实操')
  assert.equal(trainingGroup?.items.length, 11)
  assert.deepEqual(trainingGroup?.items.map((item) => item.link), [
    '/training/', '/training/readiness', '/training/foundations', '/training/generative-ai',
    '/training/rag-lab', '/training/agent-lab', '/training/evaluation-safety-lab',
    '/training/operations-lab', '/training/capstone', '/training/assessment',
    '/training/open-learning-map'
  ])
})

test('顶部导航提供官网返回与维知在线咨询入口', () => {
  const serviceNav = config.themeConfig.nav.find((item) => item.text === '维知服务')

  assert.deepEqual(serviceNav?.items, [
    { text: '返回维知官网', link: 'https://weizhihub.cn/' },
    { text: '在线咨询', link: 'https://weizhihub.cn/consult' }
  ])
})
