import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { readUtf8 } from './helpers/content.mjs'

const chapterTitles = [
  '绪论', '智能体', '通过搜索进行问题求解', '复杂环境中的搜索', '对抗搜索和博弈', '约束满足问题',
  '逻辑智能体', '一阶逻辑', '一阶逻辑中的推断', '知识表示', '自动规划', '不确定性的量化',
  '概率推理', '时间上的概率推理', '概率编程', '做简单决策', '做复杂决策', '多智能体决策',
  '样例学习', '概率模型学习', '深度学习', '强化学习', '自然语言处理', '自然语言处理中的深度学习',
  '计算机视觉', '机器人学', '人工智能的哲学、伦理和安全性', '人工智能的未来'
]

test('AIMA 页面按七部分覆盖 28 章并转译为应用工程框架', () => {
  const body = readUtf8('docs/foundation/aima-framework.md')
  for (const part of ['第一部分', '第二部分', '第三部分', '第四部分', '第五部分', '第六部分', '第七部分']) {
    assert.match(body, new RegExp(`^\\| ${part} `, 'm'))
  }
  for (const [index, title] of chapterTitles.entries()) {
    assert.match(body, new RegExp(`第${index + 1}章[^\\n]*${title}`), `missing chapter ${index + 1}: ${title}`)
  }
  for (const concept of ['PEAS', '信念状态', '效用', '多智能体', 'RAG', 'MCP', '评估集', '人工接管']) {
    assert.match(body, new RegExp(concept))
  }
  assert.match(body, /算法只理解输入、输出、假设和代价/)
  assert.doesNotMatch(body, /aima-application-engineering\.webp/)
  assert.match(body, /\/visuals\/aima-application-stack\.svg/)
})

test('应用工程基础和参考页接入 AIMA 且不复制原书正文', () => {
  const foundations = readUtf8('docs/training/foundations.md')
  assert.match(foundations, /\[AIMA 应用工程框架\]\(\/foundation\/aima-framework\)/)
  assert.match(foundations, /PEAS/)
  assert.match(foundations, /性能度量.*环境.*执行器.*传感器/s)

  const references = readUtf8('docs/references.md')
  for (const fact of ['斯图尔特·罗素', '彼得·诺维格', '第4版', '人民邮电出版社', '2022']) {
    assert.match(references, new RegExp(fact))
  }
  assert.match(references, /只参考概念框架与章节主题/)
  assert.match(references, /不转载原书正文、插图或习题/)
})

test('重复借图的页面改用与主题一一对应的视觉素材', () => {
  const expected = new Map([
    ['docs/applications/solution-patterns.md', '/visuals/solution-patterns.svg'],
    ['docs/knowledge/logic-reasoning.md', '/visuals/logic-inference-loop.svg'],
    ['docs/knowledge/kg-applications.md', '/visuals/kg-application-loop.svg'],
    ['docs/market/positioning.md', '/visuals/market-layer-map.svg'],
    ['docs/vision/dic.md', '/visuals/dic-pipeline.svg'],
    ['docs/vision/piv.md', '/visuals/piv-pipeline.svg'],
    ['docs/vision/quantitative-ai.md', '/visuals/quantitative-vision.svg'],
    ['docs/tools/skill-by-role.md', '/visuals/skill-role-map.svg'],
    ['docs/tools/skillhub-picks.md', '/visuals/skill-evaluation-map.svg'],
    ['docs/ecosystem/opensource.md', '/visuals/open-source-learning-map.svg']
  ])
  for (const [file, asset] of expected) assert.match(readUtf8(file), new RegExp(asset.replaceAll('/', '\\/')))
})

test('文章页移除与相邻 SVG 重复的位图看板', () => {
  const pages = [
    'docs/guide/ai-pm-roadmap.md', 'docs/foundation/problem-map.md', 'docs/applications/evaluation-risk.md',
    'docs/knowledge/kg-rag.md', 'docs/agent/architecture.md', 'docs/models/adaptation-deployment.md',
    'docs/models/llm-training.md', 'docs/vision/cv-opencv.md', 'docs/tools/mcp-skill-zone.md'
  ]
  for (const file of pages) assert.doesNotMatch(readUtf8(file), /\/bitmaps\//, `${file} keeps a redundant bitmap`)
})

test('混淆矩阵展示真实二维结构且所有站内图片引用存在', () => {
  const matrix = readUtf8('docs/applications/evaluation-risk.md')
  assert.match(matrix, /真实有缺陷（正） \| TP：正确检出 \| FN：漏报/)
  assert.match(matrix, /真实无缺陷（负） \| FP：误报 \| TN：正确放行/)
  assert.doesNotMatch(matrix, /metrics-confusion\.svg/)

  for (const file of pathFiles('docs')) {
    if (!file.endsWith('.md')) continue
    const body = readUtf8(file)
    for (const match of body.matchAll(/<img\s+src="\/([^"?#]+)"/g)) {
      assert.ok(existsSync(path.join('docs/public', match[1])), `${file} references missing /${match[1]}`)
    }
  }
})

function pathFiles(directory) {
  return readdirSync(directory, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.join(entry.parentPath, entry.name))
}
