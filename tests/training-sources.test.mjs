import test from 'node:test'
import assert from 'node:assert/strict'
import { readUtf8 } from './helpers/content.mjs'

const runoobUrls = [
  'https://www.runoob.com/ai-agent/ai-agent-tutorial.html',
  'https://www.runoob.com/ai/ai-tutorial.html',
  'https://www.runoob.com/vibe-coding/vibe-coding-tutorial.html',
  'https://www.runoob.com/skills/skills-tutorial.html',
  'https://www.runoob.com/deepseek-harness/deepseek-harness-tutorial.html',
  'https://www.runoob.com/nlp/nlp-tutorial.html',
  'https://www.runoob.com/ml/ml-tutorial.html'
]

const officialResources = [
  ['DeepLearning.AI Deep Learning Specialization', 'https://www.deeplearning.ai/specializations/deep-learning'],
  ['DeepLearning.AI Machine Learning Specialization', 'https://www.deeplearning.ai/specializations/machine-learning'],
  ['Stanford CS229', 'https://cs229.stanford.edu/'],
  ['MIT OpenCourseWare', 'https://ocw.mit.edu/'],
  ['Google Machine Learning Crash Course', 'https://developers.google.com/machine-learning/crash-course'],
  ['Hugging Face Course', 'https://huggingface.co/learn/llm-course'],
  ['Dive into Deep Learning', 'https://d2l.ai/'],
  ['fast.ai Practical Deep Learning', 'https://course.fast.ai/'],
  ['Full Stack Deep Learning', 'https://fullstackdeeplearning.com/'],
  ['Microsoft Generative AI for Beginners', 'https://github.com/microsoft/generative-ai-for-beginners'],
  ['Microsoft AI for Beginners', 'https://github.com/microsoft/AI-For-Beginners'],
  ['Microsoft ML for Beginners', 'https://github.com/microsoft/ML-For-Beginners'],
  ['OpenAI Cookbook', 'https://cookbook.openai.com/'],
  ['Anthropic Courses', 'https://github.com/anthropics/courses'],
  ['Made With ML', 'https://madewithml.com/'],
  ['Datawhale LLM Universe', 'https://github.com/datawhalechina/llm-universe'],
  ['InternLM Tutorial', 'https://github.com/InternLM/Tutorial']
]

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

test('开放学习地图展示七个菜鸟教程且不嵌入其图片', () => {
  const body = readUtf8('docs/training/open-learning-map.md')
  for (const url of runoobUrls) assert.match(body, new RegExp(url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  assert.doesNotMatch(body, /!\[[^\]]*\]\(https?:\/\/(?:www\.)?runoob\.com/i)
  assert.match(body, /All Rights Reserved/)
  assert.match(body, /核验日期：2026-08-16/)
  assert.match(body, /DeepSeek Harness[\s\S]*第三方教程 \/ 项目事实待一手来源复核/)
})

test('国内外开放资源矩阵完整', () => {
  const body = readUtf8('docs/training/open-learning-map.md')
  for (const [resource, url] of officialResources) {
    assert.match(body, new RegExp(`\\[${escapeRegExp(resource)}\\]\\(${escapeRegExp(url)}\\)`))
  }
  const matrix = body.match(/## 国内外开放资源矩阵\r?\n([\s\S]*?)(?=\r?\n## |$)/)?.[1] ?? ''
  assert.equal([...matrix.matchAll(/^\| \[/gm)].length, officialResources.length)
  assert.equal(officialResources.length, 17)
  assert.match(body, /Stanford CS229[\s\S]*Stanford 身份[\s\S]*公开落地页仍可查课程说明/)
})

test('Claude 官方支线独立保留四个来源及实践入口', () => {
  const body = readUtf8('docs/training/open-learning-map.md')
  const section = body.match(/## Claude 官方应用工程学习支线\r?\n([\s\S]*?)(?=\r?\n## |$)/)?.[1] ?? ''
  assert.equal([...section.matchAll(/^\| \[/gm)].length, 4)
  for (const domain of ['academy.claude.com', 'code.claude.com', 'platform.claude.com', 'www.anthropic.com']) assert.ok(section.includes(domain))
  assert.match(section, /2026-09-20/)
  assert.match(section, /\/practice\/claude/)
})

test('依赖锁文件只使用 npm 官方 registry', () => {
  const lockfile = readUtf8('package-lock.json')
  assert.doesNotMatch(lockfile, /registry\.npmmirror\.com/)
  assert.match(lockfile, /registry\.npmjs\.org/)
})
