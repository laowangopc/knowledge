import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import config from '../docs/.vitepress/config.mjs'
import { createKnowledgeSidebar, sections } from '../docs/.vitepress/knowledge-system.mjs'

const flatten = items => items.flatMap(item => [item, ...flatten(item.items ?? [])])
test('八主题顺序与路由有效，导航来自统一知识目录', () => {
  assert.equal(sections.length, 8)
  assert.equal(config.themeConfig.sidebar.length, 8)
  const links = new Set(flatten(config.themeConfig.sidebar).map(item => item.link).filter(Boolean))
  assert.deepEqual(config.themeConfig.sidebar, createKnowledgeSidebar())
  for (const link of links) {
    const file = link.endsWith('/') ? link + 'index.md' : link + '.md'
    assert.ok(existsSync(new URL('../docs' + file, import.meta.url)), link)
  }
})
test('生成导航时不改变统一目录，避免调用间互相污染', () => {
  const result = createKnowledgeSidebar()
  result[0].items.push({ text: '测试条目', link: '/unknown/new' })
  assert.ok(!flatten(createKnowledgeSidebar()).some(item => item.link === '/unknown/new'))
})
test('首页有完整八主题入口，方法专题声明证据边界', () => {
  const home = readFileSync(new URL('../docs/index.md', import.meta.url), 'utf8')
  for (const [,slug] of sections) assert.ok(home.includes('/system/' + slug))
  const fde = readFileSync(new URL('../docs/cases/fde-patterns.md', import.meta.url), 'utf8')
  assert.match(fde, /不声称已研读案例库全部项目/)
  assert.match(fde, /PDF 物理页/)
  assert.match(fde, /教学情境用于解释机制，不是对原项目未公开细节的补写/)
  const andrew = readFileSync(new URL('../docs/guide/andrew-ng-methods.md', import.meta.url), 'utf8')
  assert.match(andrew, /已读取.*Agentic AI 官方课程介绍/)
  assert.match(andrew, /公开页面可读不等于已经完成全课程/)
  assert.match(andrew, /本站原创教学分析/)
})
