import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const read = p => readFileSync(join('docs', p), 'utf8')
const walk = p => readdirSync(p, { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? (['public', '.vitepress', 'superpowers'].includes(e.name) ? [] : walk(join(p, e.name))) : [join(p, e.name)])

test('首页插图只在首页预加载，不让每篇文章下载无关图片', () => {
  const globalHead = readFileSync('docs/.vitepress/config.mjs', 'utf8').split('head: [')[1].split('\n  ],')[0]
  assert.doesNotMatch(globalHead, /rel: ['"]preload['"]/)
  assert.match(read('index.md').split('---')[1], /rel: preload/)
})

test('阅读主线提供三条目标路径，实验不作为纯阅读准入条件', () => {
  const body = read('system/index.md')
  for (const title of ['路径一：建立全局认识', '路径二：设计一个智能体', '路径三：把 AI 带入企业']) assert.ok(body.includes(title))
  assert.match(read('training/index.md'), /不必编程/)
  assert.match(read('practice/index.md'), /不需要编写代码/)
})

test('公开文章不再包含算法与接口实现代码块', () => {
  for (const file of walk('docs').filter(p => p.endsWith('.md'))) {
    assert.doesNotMatch(readFileSync(file, 'utf8'), /^\x60\x60\x60(?:python|javascript|typescript|js|ts|json|sql|bash|sh)\s*$/m, file)
  }
})

test('新图给出可检索解释、范围边界和大图入口', () => {
  for (const [file, asset] of [
    ['agent/loop-engineering.md', 'controlled-agent-loop.png'],
    ['knowledge/ontology.md', 'ontology-controlled-action.png'],
    ['models/deep-learning.md', 'model-information-flow.png']
  ]) {
    const body = read(file)
    assert.ok(body.includes(asset))
    assert.match(body, /<a href="\/illustrations\//)
    assert.match(body, /<figcaption>/)
    assert.match(body, /图.*(?:示意|通用|省略|正文|不是)/s)
  }
})

test('知识关系不被写成因果证明，GraphRAG 不被限定为单一查询路径', () => {
  assert.match(read('knowledge/graph-basics.md'), /有路径，不等于有因果/)
  assert.match(read('knowledge/kg-rag.md'), /local、global/)
  assert.match(read('knowledge/kg-rag.md'), /不是新的权威来源/)
})

test('受控循环区分提议、执行与确认，包含未知结果恢复', () => {
  const body = read('agent/loop-engineering.md')
  for (const term of ['真实回执', '状态', '权限', '结果未知', '无进展', '版本']) {
    // “业务回执” is the same explicit external confirmation, not a model completion statement.
    assert.ok(body.includes(term) || (term === '真实回执' && body.includes('业务回执')), term)
  }
})
