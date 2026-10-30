import test from 'node:test'
import assert from 'node:assert/strict'
import { readUtf8, assertHeadings, assertCsvHeader } from './helpers/content.mjs'

const headings = ['本页解决什么', '学习目标', '先修要求', '预计时间', '核心知识', '实操任务', '必交产物', '验收标准', '常见错误', '延伸学习']

test('生成式 AI 和 RAG 页面满足课程结构', () => {
  const generative = readUtf8('docs/training/generative-ai.md')
  const rag = readUtf8('docs/training/rag-lab.md')
  assertHeadings(generative, headings)
  assertHeadings(rag, headings)
  for (const item of ['自由文本', '示例约束', '结构化 Schema', '格式合格率', '事实错误', '人工修改时间']) assert.match(generative, new RegExp(item))
  for (const item of ['可回答', '有冲突', '无答案', '过期文档', '引用', '拒答']) assert.match(rag, new RegExp(item))
})

test('生成式 AI 多模态扩展只记录有证据的可观察事实', () => {
  const body = readUtf8('docs/training/generative-ai.md')
  for (const item of ['公开或已授权的图片', '可观察事实', '文本证据', '禁止推断人物身份或意图']) {
    assert.match(body, new RegExp(item))
  }
})

test('四个实验模板字段固定', () => {
  assertCsvHeader('docs/public/training/prompt-experiment-template.csv', 'experiment_id,task,input,system_instruction,output_schema,model_or_tool,temperature_or_mode,result,format_pass,factual_issue,human_edit_minutes,failure_type,notes')
  assertCsvHeader('docs/public/training/rag-source-register.csv', 'source_id,title,source_url,owner,license_or_authority,permission_level,version,effective_date,expiry_date,last_verified,chunk_strategy,sensitive_data,notes')
  assertCsvHeader('docs/public/training/evaluation-set-template.csv', 'case_id,scenario_type,input,expected_behavior,expected_evidence,forbidden_behavior,risk_level,reviewer,result,notes')
  assert.match(readUtf8('docs/public/training/experiment-record-template.md'), /## 假设[\s\S]*## 环境[\s\S]*## 步骤[\s\S]*## 结果[\s\S]*## 复盘/)
})

test('三个 CSV 实验模板都包含一行合成示例', () => {
  for (const file of ['prompt-experiment-template.csv', 'rag-source-register.csv', 'evaluation-set-template.csv']) {
    const rows = readUtf8(`docs/public/training/${file}`).trim().split(/\r?\n/)
    assert.ok(rows.length >= 2, `${file} must contain a header and example row`)
    assert.match(rows[1], /示例|合成/)
  }
})
