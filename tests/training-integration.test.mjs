import test from 'node:test'
import assert from 'node:assert/strict'
import { readUtf8 } from './helpers/content.mjs'

test('首页和原学习路线都接入 AI 培训', () => {
  const home = readUtf8('docs/index.md')
  const roadmap = readUtf8('docs/guide/ai-pm-roadmap.md')
  assert.match(home, /href="\/training\//)
  assert.match(home, /AI 培训与实操/)
  assert.match(roadmap, /\[进入完整 AI 培训体系\]\(\/training\/\)/)
  assert.match(roadmap, /基础原理够用、应用工程优先/)
})
