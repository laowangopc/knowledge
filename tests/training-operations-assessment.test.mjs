import test from 'node:test'
import assert from 'node:assert/strict'
import { readUtf8, assertHeadings, assertCsvHeader } from './helpers/content.mjs'

const headings = ['本页解决什么', '学习目标', '先修要求', '预计时间', '核心知识', '实操任务', '必交产物', '验收标准', '常见错误', '延伸学习']

test('运维实验覆盖版本、成本、质量和依赖事故', () => {
  const body = readUtf8('docs/training/operations-lab.md')
  assertHeadings(body, headings)
  for (const item of ['模型或提示版本变化', '成本突增', '质量下降', '外部依赖失败', '回滚', '事故复盘']) assert.match(body, new RegExp(item))
})

test('模型或提示版本回滚定义解除限制的量化阈值', () => {
  const body = readUtf8('docs/training/operations-lab.md')
  assert.match(body, /通过率不低于稳定基线减 5 个百分点，且引用缺失数为 0/)
})

test('结业项目和评分规则完整', () => {
  const capstone = readUtf8('docs/training/capstone.md')
  const assessment = readUtf8('docs/training/assessment.md')
  assertHeadings(capstone, headings)
  for (const project of ['可引用的知识助手', '受控业务 Agent', 'AI 辅助开发交付']) assert.match(capstone, new RegExp(project))
  assert.match(assessment, /总分 100/)
  assert.match(assessment, /70 分及以上/)
  assert.match(assessment, /安全与人工接管.*6/)
})

test('补修按最低完成率选择而不是按最低原始分选择', () => {
  const assessment = readUtf8('docs/training/assessment.md')
  const design = readUtf8('docs/superpowers/specs/2026-08-16-ai-training-system-design.md')
  const plan = readUtf8('docs/superpowers/plans/2026-08-16-ai-training-system.md')
  for (const body of [assessment, design, plan]) {
    assert.match(body, /最低完成率/)
    assert.match(body, /得分\s*\/\s*该维度满分/)
    assert.match(body, /8\s*\/\s*15\s*=\s*53\.3%[\s\S]*6\s*\/\s*10\s*=\s*60%[\s\S]*8\s*\/\s*15[\s\S]*优先补修/)
    assert.doesNotMatch(body, /最低得分维度/)
  }
})

test('安全毕业门槛不覆盖首次补修的最低完成率顺序', () => {
  const assessment = readUtf8('docs/training/assessment.md')
  const remediationSection = assessment.match(/### 通过、未通过与补修([\s\S]*?)(?=\n### |\n## )/)?.[1] ?? ''

  assert.match(remediationSection, /安全与人工接管至少 6 分/)
  assert.match(remediationSection, /第一次补修[\s\S]*最低完成率/)
  assert.match(
    remediationSection,
    /问题定义[\s\S]{0,40}4\s*\/\s*15\s*=\s*26\.7%[\s\S]{0,80}安全与人工接管[\s\S]{0,40}5\s*\/\s*10\s*=\s*50%[\s\S]{0,100}问题定义[\s\S]{0,40}优先补修[\s\S]{0,100}安全[\s\S]{0,40}(?:未达|低于)\s*6[\s\S]{0,40}不能毕业/
  )
})

test('安全低于毕业门槛时也不得改写首次补修顺序', () => {
  const assessment = readUtf8('docs/training/assessment.md')
  const remediationSection = assessment.match(/### 通过、未通过与补修([\s\S]*?)(?=\n### |\n## )/)?.[1] ?? ''

  assert.doesNotMatch(
    remediationSection,
    /安全(?:维度|与人工接管)?(?:低于|未达到|未达|不足)\s*6(?:\s*分)?[^。\n]{0,120}(?:先|优先)[^。\n]{0,40}(?:补修|补齐)/
  )
})

test('事故和评分模板字段固定', () => {
  assert.match(readUtf8('docs/public/training/incident-review-template.md'), /## 影响[\s\S]*## 时间线[\s\S]*## 根因[\s\S]*## 恢复[\s\S]*## 预防/)
  assertCsvHeader('docs/public/training/capstone-rubric.csv', 'dimension,max_score,pass_evidence,score,review_notes')
  assert.equal(readUtf8('docs/public/training/capstone-rubric.csv').trim().split(/\r?\n/).length, 9)
})
