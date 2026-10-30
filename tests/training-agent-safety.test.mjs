import test from 'node:test'
import assert from 'node:assert/strict'
import { readUtf8, assertHeadings, assertCsvHeader } from './helpers/content.mjs'

const headings = ['本页解决什么', '学习目标', '先修要求', '预计时间', '核心知识', '实操任务', '必交产物', '验收标准', '常见错误', '延伸学习']

test('Agent 实验覆盖 Skill 和 Harness 治理', () => {
  const body = readUtf8('docs/training/agent-lab.md')
  assertHeadings(body, headings)
  for (const item of ['读取输入', '调用 Skill', '人工确认', '写入结果', '最小权限', '幂等', '沙箱', '审批', '会话日志', '失败恢复']) assert.match(body, new RegExp(item))
})

test('安全实验覆盖五类评估样本', () => {
  const body = readUtf8('docs/training/evaluation-safety-lab.md')
  assertHeadings(body, headings)
  for (const item of ['正常', '长尾', '提示注入', '敏感数据', '越权请求', '人工接管']) assert.match(body, new RegExp(item))
  assert.match(body, /使用评估集模板/)
  assert.doesNotMatch(body, /Task 3/)
})

test('动作登记模板包含权限和回滚字段', () => {
  assertCsvHeader('docs/public/training/agent-action-register.csv', 'action_id,tool_or_skill,input_scope,output_scope,permission_level,human_confirmation,idempotency_key,rollback_method,timeout_seconds,logging_required,owner,notes')
  assert.match(readUtf8('docs/public/training/agent-action-register.csv').split(/\r?\n/)[1], /生成本地草稿文件/)
})
