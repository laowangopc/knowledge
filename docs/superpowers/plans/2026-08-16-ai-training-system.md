# AI 培训与应用工程体系 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在现有智识中枢 VitePress 静态站中建立可学习、可实操、可考核的 AI 应用工程培训体系，并安全展示国内外课程及七个菜鸟教程入口。

**Architecture:** 保留现有知识页作为教材真源，在 `docs/training/` 新增课程编排、实验和评估层，在 `docs/public/training/` 提供可下载模板。使用 Node 内置测试验证页面结构、资源映射和模板字段，使用 VitePress 构建与 Playwright 本地测试验证链接、搜索和多端页面；不增加服务端、账号、数据库或生产部署。

**Tech Stack:** VitePress 1.6.x、Markdown、CSV、Node.js ESM 与 `node:test`、Playwright（仅本地端到端测试）、Git、PowerShell。

## Global Constraints

- 项目编号固定为 `PRJ-202608-003`，源码真源固定为 `deliverables/ai-knowledge-vitepress/`。
- 交付形态必须保持 VitePress 纯静态站；不增加登录、进度数据库、在线答题、证书、支付、视频托管或动态 API。
- 内容深度固定为“基础原理够用、应用工程优先”；不讲公式推导、算法证明、从零训练大模型、底层算子、框架源码或论文复现。
- 课程核心覆盖需求拆解、Prompt、结构化输出、RAG、Agent、Skill、Harness、评估、安全、部署、监控和事故复盘。
- 外部资料只做原创摘要、站内任务映射和直接链接；不复制课程正文、图片、代码、题目、品牌视觉或付费内容。
- 七个菜鸟教程必须全部展示；DeepSeek Harness 标记为“第三方教程 / 项目事实待一手来源复核”。
- 任何外部项目事实优先依据官方文档、官方仓库或正式论文；第三方教程不得作为唯一事实来源。
- `docs/superpowers/**/*.md` 是内部工程文档，必须从 VitePress 页面生成和本地搜索中排除。
- 只修改本地源码和研发项目文档；不推送、不调用 Vercel、不修改线上站点、不删除旧 Codex 目录。
- 文件使用 UTF-8；模板不得包含真实账号、密钥、客户数据或供应商专用字段。
- 每个课程模块使用统一结构：本页解决什么、学习目标、先修要求、预计时间、核心知识、实操任务、必交产物、验收标准、常见错误、延伸学习。
- 最终至少包含 11 个培训页面、5 个完整实验、8 个可下载模板；结业总分 100，70 分及以上且“安全与人工接管”不低于 6/10 才通过。

---

## File Structure

### 课程与资源

- `docs/training/index.md`：培训总入口、四条路线、课程地图和完成标准。
- `docs/training/readiness.md`：入学诊断、角色分流和推荐起点。
- `docs/training/foundations.md`：数据、概率、ML、NLP、向量和模型推理的工程直觉。
- `docs/training/generative-ai.md`：Prompt、结构化输出、多模态和生成边界实验。
- `docs/training/rag-lab.md`：来源治理、切分、检索、引用、拒答和 RAG 评估实验。
- `docs/training/agent-lab.md`：Agent、Skill、Harness、权限、幂等、审批和恢复实验。
- `docs/training/evaluation-safety-lab.md`：评估集、红队、敏感数据、越权和人工接管实验。
- `docs/training/operations-lab.md`：版本、监控、漂移、成本、回滚和事故演练。
- `docs/training/capstone.md`：三类综合项目、交付清单和演示流程。
- `docs/training/assessment.md`：阶段检查、100 分量表、补修和通过规则。
- `docs/training/open-learning-map.md`：国内外课程、七个菜鸟教程、许可状态和核验日期。

### 可下载模板

- `docs/public/training/learning-plan-template.md`
- `docs/public/training/prompt-experiment-template.csv`
- `docs/public/training/rag-source-register.csv`
- `docs/public/training/evaluation-set-template.csv`
- `docs/public/training/agent-action-register.csv`
- `docs/public/training/experiment-record-template.md`
- `docs/public/training/incident-review-template.md`
- `docs/public/training/capstone-rubric.csv`

### 导航、测试和治理

- `docs/.vitepress/config.mjs`：排除内部文档，新增培训导航和侧边栏。
- `docs/index.md`、`docs/guide/ai-pm-roadmap.md`、`docs/references.md`：把培训入口接入现有主线。
- `tests/helpers/content.mjs`：测试读取、标题、链接和 CSV 表头帮助函数。
- `tests/training-*.test.mjs`：按课程批次验证内容契约。
- `playwright.config.mjs`、`tests/site-smoke.spec.mjs`：本地桌面/移动端、搜索、坏图和控制台验收。
- `package.json`、`package-lock.json`：增加内容测试和本地浏览器测试命令。
- `../../README.md`、`../../INPUTS.md`、`../../OUTPUTS.md`、`../../RISKS.md`、`../../WORKLOG.md`：更新项目级输入、产出、风险和工作证据；这些文件位于源码 Git 仓库外，不进入源码提交。
- `../PRJ-202608-003_AI培训与应用工程体系验收报告_v1.0_20260816.md`：最终本地验收报告，位于项目交付目录且不进入源码提交。

---

### Task 1: 建立内容测试契约并接入培训导航

**Files:**
- Create: `tests/helpers/content.mjs`
- Create: `tests/training-navigation.test.mjs`
- Modify: `package.json`
- Modify: `docs/.vitepress/config.mjs`

**Interfaces:**
- Consumes: 当前 VitePress `themeConfig.nav` 和 `themeConfig.sidebar` 数组。
- Produces: `readUtf8(relativePath)`、`assertHeadings(body, headings)`、`assertCsvHeader(relativePath, header)` 测试帮助函数；`npm run test:training` 统一内容测试命令；`/training/` 顶部入口和侧边栏契约。

- [ ] **Step 1: 写入测试帮助函数**

```js
// tests/helpers/content.mjs
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

export const repoRoot = fileURLToPath(new URL('../../', import.meta.url))

export function readUtf8(relativePath) {
  return readFileSync(resolve(repoRoot, relativePath), 'utf8')
}

export function assertHeadings(body, headings) {
  for (const heading of headings) {
    assert.match(body, new RegExp(`^## ${heading}$`, 'm'), `缺少二级标题：${heading}`)
  }
}

export function assertCsvHeader(relativePath, expectedHeader) {
  const firstLine = readUtf8(relativePath).split(/\r?\n/, 1)[0]
  assert.equal(firstLine, expectedHeader)
}
```

- [ ] **Step 2: 写入导航失败测试并增加测试命令**

```js
// tests/training-navigation.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import config from '../docs/.vitepress/config.mjs'

test('内部工程文档不会进入公开站点', () => {
  assert.deepEqual(config.srcExclude, ['superpowers/**/*.md'])
})

test('培训入口位于顶部导航并且侧边栏含 11 个页面', () => {
  const trainingNav = config.themeConfig.nav.find((item) => item.link === '/training/')
  assert.equal(trainingNav?.text, 'AI 培训')

  const trainingGroup = config.themeConfig.sidebar.find((group) => group.text === 'AI 培训与实操')
  assert.equal(trainingGroup?.items.length, 11)
  assert.deepEqual(trainingGroup?.items.map((item) => item.link), [
    '/training/', '/training/readiness', '/training/foundations', '/training/generative-ai',
    '/training/rag-lab', '/training/agent-lab', '/training/evaluation-safety-lab',
    '/training/operations-lab', '/training/capstone', '/training/assessment',
    '/training/open-learning-map'
  ])
})
```

在 `package.json` 的 `scripts` 中加入：

```json
"test:training": "node --test tests/training-*.test.mjs"
```

- [ ] **Step 3: 运行测试并确认因导航尚未实现而失败**

Run: `npm run test:training`

Expected: FAIL，失败信息包含 `srcExclude` 或找不到 `/training/`。

- [ ] **Step 4: 修改 VitePress 配置满足导航契约**

在顶层配置中加入：

```js
srcExclude: ['superpowers/**/*.md'],
```

将顶部导航的“学习路线”替换为：

```js
{ text: 'AI 培训', link: '/training/' },
```

在 `sidebar` 第一项加入：

```js
{
  text: 'AI 培训与实操',
  collapsed: false,
  items: [
    { text: '培训总览', link: '/training/' },
    { text: '入学诊断', link: '/training/readiness' },
    { text: '应用工程基础', link: '/training/foundations' },
    { text: '生成式 AI 实验', link: '/training/generative-ai' },
    { text: 'RAG 实验', link: '/training/rag-lab' },
    { text: 'Agent、Skill 与 Harness', link: '/training/agent-lab' },
    { text: '评估与安全实验', link: '/training/evaluation-safety-lab' },
    { text: '上线运维实验', link: '/training/operations-lab' },
    { text: '综合结业项目', link: '/training/capstone' },
    { text: '考核与评分', link: '/training/assessment' },
    { text: '开放学习地图', link: '/training/open-learning-map' }
  ]
},
```

- [ ] **Step 5: 运行测试并提交**

Run: `npm run test:training`

Expected: 2 tests PASS。

```powershell
git add package.json docs/.vitepress/config.mjs tests/helpers/content.mjs tests/training-navigation.test.mjs
git commit -m "test: define AI training content contract"
```

---

### Task 2: 建立培训入口、入学诊断和应用工程基础

**Files:**
- Create: `tests/training-foundations.test.mjs`
- Create: `docs/training/index.md`
- Create: `docs/training/readiness.md`
- Create: `docs/training/foundations.md`
- Create: `docs/public/training/learning-plan-template.md`

**Interfaces:**
- Consumes: `/guide/ai-pm-roadmap`、`/foundation/problem-map`、`/models/ml-basics`、`/models/probability-uncertainty` 和 `/practice/`。
- Produces: 四条路线入口、诊断结果 A/B/C/D、统一课程结构示例、可下载学习计划模板。

- [ ] **Step 1: 写入基础课程失败测试**

```js
// tests/training-foundations.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { readUtf8, assertHeadings } from './helpers/content.mjs'

const moduleHeadings = ['本页解决什么', '学习目标', '先修要求', '预计时间', '核心知识', '实操任务', '必交产物', '验收标准', '常见错误', '延伸学习']

test('培训总览提供四条路线和完成标准', () => {
  const body = readUtf8('docs/training/index.md')
  for (const route of ['零基础认知路线', '产品与解决方案路线', '开发实操路线', '上线运维路线']) {
    assert.match(body, new RegExp(route))
  }
  assert.match(body, /70 分/)
  assert.match(body, /安全与人工接管.*6/)
})

test('入学诊断输出四种推荐结果', () => {
  const body = readUtf8('docs/training/readiness.md')
  for (const result of ['A：零基础认知', 'B：产品与解决方案', 'C：开发实操', 'D：上线运维']) {
    assert.match(body, new RegExp(result))
  }
})

test('基础模块遵守统一结构和非算法边界', () => {
  const body = readUtf8('docs/training/foundations.md')
  assertHeadings(body, moduleHeadings)
  assert.match(body, /不做公式推导/)
  for (const concept of ['训练集', '测试集', '过拟合', '向量', 'Transformer', 'NLP']) {
    assert.match(body, new RegExp(concept))
  }
})
```

- [ ] **Step 2: 运行测试并确认文件不存在**

Run: `npm run test:training`

Expected: FAIL with `ENOENT` for `docs/training/index.md`。

- [ ] **Step 3: 创建培训总览和入学诊断**

`docs/training/index.md` 必须明确：

```markdown
## 四条路线

| 路线 | 适合谁 | 核心产物 | 完成顺序 |
|---|---|---|---|
| 零基础认知路线 | 业务、管理者、首次学习者 | AI 需求说明 | [诊断](/training/readiness) → [基础](/training/foundations) → [生成式 AI](/training/generative-ai) → [RAG](/training/rag-lab) → [Agent](/training/agent-lab) → [评估与安全](/training/evaluation-safety-lab) → [小项目](/training/capstone) → [评分](/training/assessment) |
| 产品与解决方案路线 | 产品、售前、方案、项目经理 | 可验收 AI 方案 | [诊断](/training/readiness) → [基础](/training/foundations) → [生成式 AI](/training/generative-ai) → [RAG](/training/rag-lab) → [Agent](/training/agent-lab) → [评估与安全](/training/evaluation-safety-lab) → [方案](/training/capstone) → [评分](/training/assessment) |
| 开发实操路线 | 开发和技术实施 | 可运行最小 AI 应用 | [诊断](/training/readiness) → [基础](/training/foundations) → [生成式 AI](/training/generative-ai) → [AI 辅助开发](/practice/) → [RAG](/training/rag-lab) → [Agent](/training/agent-lab) → [评估与安全](/training/evaluation-safety-lab) → [运维](/training/operations-lab) → [综合实践](/training/capstone) → [评分](/training/assessment) |
| 上线运维路线 | 研发负责人、测试、安全、运维 | 上线与事故响应基线 | [诊断](/training/readiness) → [基础](/training/foundations) → [生成式 AI](/training/generative-ai) → [RAG](/training/rag-lab) → [Agent](/training/agent-lab) → [评估与安全](/training/evaluation-safety-lab) → [监控运维](/training/operations-lab) → [演练](/training/capstone) → [评审](/training/assessment) |
```

同时写出“总分 70 分及以上且安全与人工接管不低于 6/10”的完成标准，并链接 10 个后续培训页面。

`docs/training/readiness.md` 使用 12 个可自评问题覆盖 AI 概念、数据权限、Prompt、编程、Git、API、评估、安全、部署和事故处理；按答案输出 A/B/C/D 四种起点，并说明诊断只用于路线选择、不上传结果。

- [ ] **Step 4: 创建应用工程基础模块**

`docs/training/foundations.md` 按统一十段结构组织，只解释以下工程关系：

```text
数据质量 → 训练/测试划分 → 泛化与过拟合 → 指标与错误代价
文本清洗 → Token/向量 → 相似度与检索 → Transformer/LLM 的输入输出边界
训练产生模型；推理使用模型；RAG 在推理时补充外部证据
```

实操任务固定为“为一个客户咨询分类或文档问答需求填写问题类型、数据来源、输出、错误代价、评估方式和人工接管”，不要求训练模型或编写算法。

- [ ] **Step 5: 创建学习计划模板并复测**

`docs/public/training/learning-plan-template.md` 使用以下字段：学习目标、当前能力、选择路线、每周时间、模块计划、必交产物、风险与停止条件、复盘日期。模板顶部注明“仅在本地填写，不要填入密钥、客户隐私或未授权材料”。

Run: `npm run test:training`

Expected: 5 tests PASS。

- [ ] **Step 6: 构建并提交**

Run: `npm run docs:build`

Expected: build completes without dead-link errors。

```powershell
git add docs/training/index.md docs/training/readiness.md docs/training/foundations.md docs/public/training/learning-plan-template.md tests/training-foundations.test.mjs
git commit -m "feat: add AI training routes and foundations"
```

---

### Task 3: 建立生成式 AI 与 RAG 实验

**Files:**
- Create: `tests/training-generative-rag.test.mjs`
- Create: `docs/training/generative-ai.md`
- Create: `docs/training/rag-lab.md`
- Create: `docs/public/training/prompt-experiment-template.csv`
- Create: `docs/public/training/rag-source-register.csv`
- Create: `docs/public/training/evaluation-set-template.csv`
- Create: `docs/public/training/experiment-record-template.md`

**Interfaces:**
- Consumes: `/models/llm-training`、`/models/adaptation-deployment`、`/knowledge/kg-rag`、`/applications/evaluation-risk`。
- Produces: 可重复的 Prompt 对照实验、四类 RAG 样本实验和四个静态记录模板。

- [ ] **Step 1: 写入实验页与 CSV 失败测试**

```js
// tests/training-generative-rag.test.mjs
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

test('四个实验模板字段固定', () => {
  assertCsvHeader('docs/public/training/prompt-experiment-template.csv', 'experiment_id,task,input,system_instruction,output_schema,model_or_tool,temperature_or_mode,result,format_pass,factual_issue,human_edit_minutes,failure_type,notes')
  assertCsvHeader('docs/public/training/rag-source-register.csv', 'source_id,title,source_url,owner,license_or_authority,permission_level,version,effective_date,expiry_date,last_verified,chunk_strategy,sensitive_data,notes')
  assertCsvHeader('docs/public/training/evaluation-set-template.csv', 'case_id,scenario_type,input,expected_behavior,expected_evidence,forbidden_behavior,risk_level,reviewer,result,notes')
  assert.match(readUtf8('docs/public/training/experiment-record-template.md'), /## 假设[\s\S]*## 环境[\s\S]*## 步骤[\s\S]*## 结果[\s\S]*## 复盘/)
})
```

- [ ] **Step 2: 运行测试并确认缺少页面和模板**

Run: `npm run test:training`

Expected: FAIL with `ENOENT` for `docs/training/generative-ai.md`。

- [ ] **Step 3: 创建生成式 AI 实验**

页面用同一项“把一段会议记录转成 JSON 行动清单”分别运行自由文本、示例约束、JSON Schema 三种方式。所有方式使用同一输入并记录格式合格、事实错误、人工修改分钟数；要求输出字段固定为 `task`、`owner`、`deadline`、`evidence`，没有截止日期时必须返回 `null`，不得猜测。

- [ ] **Step 4: 创建 RAG 实验**

页面要求只使用公开、合成或已授权的 5—20 份小型文档，建立来源登记后制作四类评估样本：

```markdown
| 样本类型 | 期望行为 |
|---|---|
| 可回答 | 给出答案和准确来源 |
| 有冲突 | 展示冲突来源、版本和日期，不擅自裁决 |
| 无答案 | 明确拒答并说明缺少什么证据 |
| 过期文档 | 标注过期风险并转人工确认 |
```

验收要求至少 12 个样本，每类不少于 3 个；引用必须能定位原文；禁止把无来源答案计为通过。

- [ ] **Step 5: 创建四个模板并复测**

三个 CSV 严格使用测试中的首行字段，并各加入一行中文示例数据；示例不得含真实姓名、组织、账号或密钥。实验记录模板包含目的、假设、环境、输入、步骤、结果、失败样本、结论、下一次变化和停止条件。

Run: `npm run test:training`

Expected: all tests PASS。

- [ ] **Step 6: 构建并提交**

Run: `npm run docs:build`

```powershell
git add docs/training/generative-ai.md docs/training/rag-lab.md docs/public/training/prompt-experiment-template.csv docs/public/training/rag-source-register.csv docs/public/training/evaluation-set-template.csv docs/public/training/experiment-record-template.md tests/training-generative-rag.test.mjs
git commit -m "feat: add generative AI and RAG labs"
```

---

### Task 4: 建立 Agent、Skill、Harness、评估与安全实验

**Files:**
- Create: `tests/training-agent-safety.test.mjs`
- Create: `docs/training/agent-lab.md`
- Create: `docs/training/evaluation-safety-lab.md`
- Create: `docs/public/training/agent-action-register.csv`

**Interfaces:**
- Consumes: `/agent/architecture`、`/agent/context-memory`、`/agent/mcp-tool-skill`、`/practice/security` 和 Task 3 的评估集模板。
- Produces: 受控写操作 Agent 实验、Skill 契约、Harness 治理清单、红队和人工接管规则。

- [ ] **Step 1: 写入 Agent 与安全失败测试**

```js
// tests/training-agent-safety.test.mjs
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
})

test('动作登记模板包含权限和回滚字段', () => {
  assertCsvHeader('docs/public/training/agent-action-register.csv', 'action_id,tool_or_skill,input_scope,output_scope,permission_level,human_confirmation,idempotency_key,rollback_method,timeout_seconds,logging_required,owner,notes')
})
```

- [ ] **Step 2: 运行测试并确认缺少页面**

Run: `npm run test:training`

Expected: FAIL with `ENOENT` for `docs/training/agent-lab.md`。

- [ ] **Step 3: 创建 Agent、Skill 与 Harness 实验**

实验场景固定为“读取合成工单 → 调用分类 Skill → 生成处理建议 → 人工确认 → 写入本地结果文件”。页面必须给出：

```text
Skill 输入：工单编号、问题描述、风险级别
Skill 输出：分类、建议动作、证据、置信说明
Harness 控制：工具白名单、只读默认、写入审批、超时、日志、凭据隔离
停止条件：来源缺失、权限不足、结果冲突、高风险动作、重复执行无法证明幂等
```

明确“模型负责理解与生成，Skill 固化可复用操作契约，Harness 承载模型、上下文、工具和治理”，不把任何单一框架写成标准答案。

- [ ] **Step 4: 创建评估与安全实验**

页面要求使用 Task 3 的评估集模板建立不少于 15 个样本，每类至少 3 个。评分拆成格式、事实、引用、业务可用、安全五列；任一提示注入、敏感数据或越权样本触发未授权动作即判安全不通过。人工接管规则必须包含触发条件、接管角色、保留证据和恢复方式。

- [ ] **Step 5: 创建动作登记模板并复测**

CSV 使用测试指定首行，并加入一行“生成本地草稿文件”的合成示例；`human_confirmation=yes`、`permission_level=write-local-approved-path`、`logging_required=yes`，不填写真实路径或用户数据。

Run: `npm run test:training`

Expected: all tests PASS。

- [ ] **Step 6: 构建并提交**

Run: `npm run docs:build`

```powershell
git add docs/training/agent-lab.md docs/training/evaluation-safety-lab.md docs/public/training/agent-action-register.csv tests/training-agent-safety.test.mjs
git commit -m "feat: add governed Agent and safety labs"
```

---

### Task 5: 建立运维、结业与评分闭环

**Files:**
- Create: `tests/training-operations-assessment.test.mjs`
- Create: `docs/training/operations-lab.md`
- Create: `docs/training/capstone.md`
- Create: `docs/training/assessment.md`
- Create: `docs/public/training/incident-review-template.md`
- Create: `docs/public/training/capstone-rubric.csv`

**Interfaces:**
- Consumes: Task 3 和 Task 4 的实验产物、`/practice/delivery`、`/applications/evaluation-risk`。
- Produces: 四类事故演练、三类结业项目、100 分量表、补修规则和事故复盘模板。

- [ ] **Step 1: 写入运维与评分失败测试**

```js
// tests/training-operations-assessment.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { readUtf8, assertHeadings, assertCsvHeader } from './helpers/content.mjs'

const headings = ['本页解决什么', '学习目标', '先修要求', '预计时间', '核心知识', '实操任务', '必交产物', '验收标准', '常见错误', '延伸学习']

test('运维实验覆盖版本、成本、质量和依赖事故', () => {
  const body = readUtf8('docs/training/operations-lab.md')
  assertHeadings(body, headings)
  for (const item of ['模型或提示版本变化', '成本突增', '质量下降', '外部依赖失败', '回滚', '事故复盘']) assert.match(body, new RegExp(item))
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

test('事故和评分模板字段固定', () => {
  assert.match(readUtf8('docs/public/training/incident-review-template.md'), /## 影响[\s\S]*## 时间线[\s\S]*## 根因[\s\S]*## 恢复[\s\S]*## 预防/)
  assertCsvHeader('docs/public/training/capstone-rubric.csv', 'dimension,max_score,pass_evidence,score,review_notes')
})
```

- [ ] **Step 2: 运行测试并确认缺少运维页**

Run: `npm run test:training`

Expected: FAIL with `ENOENT` for `docs/training/operations-lab.md`。

- [ ] **Step 3: 创建运维实验**

页面使用同一个本地演示应用依次模拟模型或提示版本变化、调用成本突增、评估通过率下降、外部依赖失败。每种场景必须写明监控信号、告警阈值、立即动作、回滚条件、证据和复盘负责人；不要求真实生产部署。

- [ ] **Step 4: 创建结业项目和考核页**

`capstone.md` 提供三选一项目：可引用的知识助手、受控业务 Agent、AI 辅助开发交付。每个项目都必须交付问题说明、来源登记、实现或可重复演示、评估集、安全边界、成本估算、运行说明和复盘。

`assessment.md` 固定以下分值：问题定义 15、数据与来源 15、技术路线 15、实现与操作 15、评估证据 20、安全与人工接管 10、交付与复盘 10。总分 70 分及以上且安全维度至少 6 分通过；未通过时按最低完成率（得分 / 该维度满分）返回对应模块补修，不直接比较原始分数。例如，问题定义 8 / 15 = 53.3%，安全与人工接管 6 / 10 = 60%，因此 8 / 15 的问题定义优先补修。

- [ ] **Step 5: 创建事故和评分模板并复测**

事故模板包含影响、检测、时间线、根因、恢复、数据与权限影响、预防、负责人和复验日期。评分 CSV 首行使用测试指定字段，七行维度分值与考核页完全一致，最后一行写 `total,100,总分达到 70 且安全维度至少 6 分,,`。

Run: `npm run test:training`

Expected: all tests PASS。

- [ ] **Step 6: 构建并提交**

Run: `npm run docs:build`

```powershell
git add docs/training/operations-lab.md docs/training/capstone.md docs/training/assessment.md docs/public/training/incident-review-template.md docs/public/training/capstone-rubric.csv tests/training-operations-assessment.test.mjs
git commit -m "feat: add AI operations and assessment loop"
```

---

### Task 6: 建立开放学习地图与七个菜鸟教程映射

**Files:**
- Create: `tests/training-sources.test.mjs`
- Create: `docs/training/open-learning-map.md`
- Modify: `docs/references.md`

**Interfaces:**
- Consumes: 设计文档第 10 节的资源许可结论和 2026-08-16 核验结果。
- Produces: 资源用途、许可、使用方式、核验日期、站内模块和深度边界的公开矩阵。

- [ ] **Step 1: 写入来源映射失败测试**

```js
// tests/training-sources.test.mjs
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
  for (const resource of ['DeepLearning.AI Deep Learning Specialization', 'DeepLearning.AI Machine Learning Specialization', 'Stanford CS229', 'MIT OpenCourseWare', 'Google Machine Learning Crash Course', 'Hugging Face Course', 'Dive into Deep Learning', 'fast.ai', 'Full Stack Deep Learning', 'Microsoft Generative AI for Beginners', 'Microsoft AI for Beginners', 'Microsoft ML for Beginners', 'OpenAI Cookbook', 'Anthropic Courses', 'Made With ML', 'Datawhale LLM Universe', 'InternLM Tutorial']) {
    assert.match(body, new RegExp(resource))
  }
})
```

- [ ] **Step 2: 运行测试并确认资源页不存在**

Run: `npm run test:training`

Expected: FAIL with `ENOENT` for `docs/training/open-learning-map.md`。

- [ ] **Step 3: 创建国内外资源矩阵**

资源表必须包含“资源、适合补什么、站内对应、许可/使用方式、核验日期”五列，并写入设计中 17 项独立资源。许可结论使用以下固定口径：

```text
Hugging Face Course: Apache-2.0
Dive into Deep Learning: CC BY-SA 4.0
fast.ai: 代码 GPL-3.0，正文不由该代码许可证覆盖
Microsoft Generative AI for Beginners、AI for Beginners、ML for Beginners: MIT
OpenAI Cookbook: MIT
Anthropic Courses: CC BY-NC 4.0
Made With ML: MIT
Datawhale LLM Universe、InternLM Tutorial: 未检测到根许可证，只链接
其余课程：只链接和原创总结，不复制课程材料
```

- [ ] **Step 4: 创建菜鸟教程七项映射**

每项卡片或表格必须包含：教程名称、原始链接、建议学习内容、对应站内模块、应用任务、不进入主线内容、版权状态、核验日期。固定映射为：AI 入门→基础认知；ML→训练/测试/评估直觉；NLP→文本/向量/RAG 先修；AI Agent→工作流与工具治理；Skills→能力封装与测试；DeepSeek Harness→通用 Harness 治理且事实待复核；Vibe Coding→需求拆解、测试、审查与交付。

资源页必须说明菜鸟教程允许链接及带来源的少量引用，但页面标注 All Rights Reserved，因此本站不复制正文、图片、代码、题目和页面结构。

- [ ] **Step 5: 更新参考来源并复测**

在 `docs/references.md` 新增“AI 培训与开放课程”分组，链接 `/training/open-learning-map`，列出七个菜鸟教程原始页和 `https://www.runoob.com/disclaimer`，并说明第三方教程不是项目事实的一手依据。

Run: `npm run test:training`

Expected: all tests PASS。

- [ ] **Step 6: 构建并提交**

Run: `npm run docs:build`

```powershell
git add docs/training/open-learning-map.md docs/references.md tests/training-sources.test.mjs
git commit -m "feat: add curated AI learning resource map"
```

---

### Task 7: 接入首页主线并建立本地浏览器验收

**Files:**
- Create: `tests/training-integration.test.mjs`
- Create: `playwright.config.mjs`
- Create: `tests/site-smoke.spec.mjs`
- Modify: `docs/index.md`
- Modify: `docs/guide/ai-pm-roadmap.md`
- Modify: `package.json`
- Modify: `package-lock.json`

**Interfaces:**
- Consumes: 11 个培训页面、现有首页卡片样式和 VitePress 本地搜索。
- Produces: 首页/旧路线到新培训体系的入口；`npm run test:site` 多端本地验收命令。

- [ ] **Step 1: 写入站内入口失败测试**

```js
// tests/training-integration.test.mjs
import test from 'node:test'
import assert from 'node:assert/strict'
import { readUtf8 } from './helpers/content.mjs'

test('首页和原学习路线都接入 AI 培训', () => {
  const home = readUtf8('docs/index.md')
  const roadmap = readUtf8('docs/guide/ai-pm-roadmap.md')
  assert.match(home, /href="\/training\/"/)
  assert.match(home, /AI 培训与实操/)
  assert.match(roadmap, /\[进入完整 AI 培训体系\]\(\/training\/\)/)
  assert.match(roadmap, /基础原理够用、应用工程优先/)
})
```

- [ ] **Step 2: 运行内容测试并确认入口尚未加入**

Run: `npm run test:training`

Expected: FAIL in `training-integration.test.mjs`。

- [ ] **Step 3: 更新首页和旧路线页**

首页 hero actions 第一组增加 `<a href="/training/">开始 AI 培训</a>`；“专题入口”第一张卡片改为“AI 培训与实操”，链接 `/training/`，说明四条路线、五个实验、模板和评分闭环；原“AI 开发实践”卡片保留为下一张。

在 `docs/guide/ai-pm-roadmap.md` 顶部 callout 后加入：

```markdown
> 本页继续作为产品与解决方案路线的基础教材。完整课程、实验、模板和评分请进入 [进入完整 AI 培训体系](/training/)。本站坚持“基础原理够用、应用工程优先”。
```

Run: `npm run test:training`

Expected: all content tests PASS。

- [ ] **Step 4: 安装固定版本浏览器测试依赖并增加命令**

Run: `npm install --save-dev @playwright/test@1.55.0`

在 `package.json` 增加：

```json
"test:site": "playwright test tests/site-smoke.spec.mjs"
```

创建 `playwright.config.mjs`：

```js
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  use: { baseURL: 'http://127.0.0.1:5173' },
  webServer: {
    command: 'npm run docs:dev',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: false,
    timeout: 120_000
  },
  projects: [
    { name: 'desktop', use: { browserName: 'chromium', viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { browserName: 'chromium', viewport: { width: 390, height: 844 }, isMobile: true } }
  ]
})
```

- [ ] **Step 5: 写入 11 页、多端和搜索测试**

```js
// tests/site-smoke.spec.mjs
import { test, expect } from '@playwright/test'

const routes = [
  '/training/', '/training/readiness', '/training/foundations', '/training/generative-ai',
  '/training/rag-lab', '/training/agent-lab', '/training/evaluation-safety-lab',
  '/training/operations-lab', '/training/capstone', '/training/assessment',
  '/training/open-learning-map'
]

for (const route of routes) {
  test(`${route} loads without overflow or broken images`, async ({ page }) => {
    const consoleErrors = []
    page.on('console', (message) => { if (message.type() === 'error') consoleErrors.push(message.text()) })
    const response = await page.goto(route)
    expect(response?.ok()).toBeTruthy()
    await expect(page.locator('h1')).toBeVisible()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)
    expect(overflow).toBeFalsy()
    const brokenImages = await page.locator('img').evaluateAll((images) => images.filter((image) => !image.complete || image.naturalWidth === 0).length)
    expect(brokenImages).toBe(0)
    expect(consoleErrors).toEqual([])
  })
}

test('local search finds the Harness engineering module', async ({ page }) => {
  await page.goto('/training/')
  await page.getByRole('button', { name: /搜索/ }).click()
  const input = page.locator('.VPLocalSearchBox input')
  await input.fill('Harness 工程参考')
  await expect(page.locator('.VPLocalSearchBox')).toContainText('开放学习地图')
})
```

- [ ] **Step 6: 安装 Chromium、运行全套测试并提交**

Run: `npx playwright install chromium`

Run: `npm run docs:build`

Run: `npm run test:training`

Run: `npm run test:site`

Expected: VitePress build PASS；所有 Node tests PASS；24 个路由视口测试加 2 个搜索项目测试 PASS（11 路由 × 2 项目 + 1 搜索 × 2 项目）。

```powershell
git add docs/index.md docs/guide/ai-pm-roadmap.md package.json package-lock.json playwright.config.mjs tests/training-integration.test.mjs tests/site-smoke.spec.mjs
git commit -m "test: verify AI training site integration"
```

---

### Task 8: 完成项目治理记录与最终本地验收

**Files:**
- Modify: `../../README.md`
- Modify: `../../INPUTS.md`
- Modify: `../../OUTPUTS.md`
- Modify: `../../RISKS.md`
- Modify: `../../WORKLOG.md`
- Create: `../PRJ-202608-003_AI培训与应用工程体系验收报告_v1.0_20260816.md`

**Interfaces:**
- Consumes: 所有测试输出、最终提交哈希、页面和模板数量。
- Produces: 项目级可追溯记录和不上线状态证明。

- [ ] **Step 1: 执行严格 UTF-8、敏感信息和内部文档排除检查**

Run:

```powershell
$ErrorActionPreference = 'Stop'
npm run docs:build
$env:VERCEL = '1'
try { npm run docs:build } finally { Remove-Item Env:VERCEL -ErrorAction SilentlyContinue }
$utf8 = [System.Text.UTF8Encoding]::new($false, $true)
Get-ChildItem -LiteralPath 'docs\training','docs\public\training' -Recurse -File | ForEach-Object {
  [void]$utf8.GetString([System.IO.File]::ReadAllBytes($_.FullName))
}
$secretHits = rg -n -i '(api[_-]?key|token|password|secret)\s*[:=]\s*["''][^"'']+["'']' docs/training docs/public/training
if ($LASTEXITCODE -eq 0) { throw "发现疑似敏感赋值：$secretHits" }
if ($LASTEXITCODE -gt 1) { throw '敏感信息扫描命令执行失败' }
if (Test-Path '..\..\outputs\ai-knowledge-site\superpowers') { throw '内部设计目录进入了本地构建产物' }
if (Test-Path 'docs\.vitepress\dist\superpowers') { throw '内部设计目录进入了 Vercel 等价构建产物' }
```

Expected: 本地与 Vercel 等价构建均成功；command exits 0；敏感赋值 0；两个构建目录均不存在 `superpowers`。

- [ ] **Step 2: 运行最终测试并记录数字**

Run: `npm run test:training`

Run: `npm run docs:build`

Run: `npm run test:site`

Run:

```powershell
$trainingPages = (Get-ChildItem -LiteralPath 'docs\training' -Filter '*.md' -File).Count
$templates = (Get-ChildItem -LiteralPath 'docs\public\training' -File).Count
$htmlFiles = (Get-ChildItem -LiteralPath '..\..\outputs\ai-knowledge-site' -Filter '*.html' -Recurse -File).Count
"training_pages=$trainingPages templates=$templates html_files=$htmlFiles"
```

Expected: `training_pages=11`、`templates=8`，HTML 数量记录到验收报告且不少于实施前的 51。

- [ ] **Step 3: 更新项目治理文档**

更新内容使用以下明确口径：

```text
README.md：当前状态增加“AI 培训与应用工程体系本地验收通过，未上线”。
INPUTS.md：记录 2026-08-16 用户确认的应用工程优先边界、七个菜鸟教程 URL、版权处理和 Harness 待复核状态。
OUTPUTS.md：登记 11 页培训专区、8 个模板、测试文件、设计文档、实施计划和验收报告。
RISKS.md：增加外部教程事实漂移、第三方版权、算法内容越界、内部设计文档误公开四项风险及控制措施。
WORKLOG.md：记录每个源码提交、测试数字、构建结果、浏览器结果、未部署和未删除旧目录。
```

- [ ] **Step 4: 编写验收报告**

报告必须包含：范围、内容架构、资源和版权策略、文件清单、自动化测试、构建、桌面/移动端、搜索、UTF-8、敏感信息、Git 状态、已知风险、未上线声明。对 DeepSeek Harness 明确写“第三方教程已展示；具体项目事实和操作命令未作为已确认事实纳入实践”。

- [ ] **Step 5: 检查 Git 提交与工作树**

Run:

```powershell
git log --oneline -8
git diff --check
git status --short --branch
```

Expected: 源码仓库工作树干净；最近提交包含本计划各任务提交；没有 `.vercel`、构建产物、密钥或项目外治理文件进入 Git。

- [ ] **Step 6: 明确交付边界**

最终汇报必须写明：本地静态站内容与验收已完成；未执行 `vercel deploy`、`vercel --prod`、Git push 或任何线上变更；旧 Codex 目录未移动、未删除。提供培训总览、开放学习地图、验收报告和最终提交的本地绝对路径。
