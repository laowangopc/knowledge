# AI 开发实践路线

<nav class="reading-context" aria-label="当前位置"><a href="/system/">知识体系</a><span aria-hidden="true"> / </span><a href="/system/learning">08 学习与实践资料</a><span aria-hidden="true"> / </span><span>开发与平台参考</span><span> · 配套支线，纯阅读不要求编程</span></nav>

本专区是[思想与方法论知识体系](/system/)的配套实践资料。先理解[循环工程](/agent/loop-engineering)与[评估治理](/system/governance)，本页保留方法验证与配套练习。纯阅读者重点看目标、边界、反馈和交接，不需要编写代码；实现与运行步骤仅供选择开发支线的读者使用。

<div class="anchor-strip">
  <a href="#先判断是否适合">先判断是否适合</a>
  <a href="#完整工作链">完整工作链</a>
  <a href="#按角色进入">按角色进入</a>
  <a href="#学习顺序">学习顺序</a>
  <a href="#完成标准">完成标准</a>
</div>

<div class="callout">
<strong>本专区解决什么：</strong>把“让 AI 帮我开发”变成一套可检查的工程流程。你不需要先成为资深程序员，但需要把目标、边界、数据、验收和风险讲清楚。
</div>

## 先判断是否适合

AI 辅助开发适合需求相对明确、结果能够运行或验证、失败可以回退的任务。它能加速调研、搭骨架、补代码、写测试和整理文档，但不会替你承担需求判断、权限审批、数据合规和上线责任。

| 任务 | 适合程度 | 使用方式 |
|---|---:|---|
| 原型、内部工具、静态网站 | 高 | 先锁定范围，再快速生成和逐步验收 |
| 现有功能的小改动 | 高 | 先读代码和测试，再做最小差异修改 |
| 新业务系统 | 中 | 先做规格、数据模型和风险评审，再分阶段实现 |
| 核心支付、身份、医疗或法律决策 | 低 | AI 只能辅助；必须由专业人员设计、审核和批准 |
| 目标不清、无法描述成功标准 | 低 | 先做需求澄清，不要直接开始生成代码 |

## 完整工作链

<div class="flow">
  <div class="flow-step"><b>1. 定义问题</b><span>目标用户、核心任务、范围、失败代价和验收方式。</span></div>
  <div class="flow-step"><b>2. 准备上下文</b><span>现有代码、规则、接口、数据样例和不能修改的边界。</span></div>
  <div class="flow-step"><b>3. 小步实现</b><span>一次完成一个可验证变化，保留版本和回退点。</span></div>
  <div class="flow-step"><b>4. 验证交付</b><span>测试、浏览器检查、安全检查、文档和上线门禁。</span></div>
</div>

不要把“一次生成完整应用”当作完成。真正的完成是：代码可运行、结果可复现、关键路径通过、失败能够发现、变更能够回退、后续有人能维护。

## 按角色进入

<div class="knowledge-grid">
  <a class="knowledge-card" href="/practice/specification"><strong>产品与业务</strong><span>把想法写成范围清楚、能验收的需求和规格。</span></a>
  <a class="knowledge-card" href="/practice/tools"><strong>工具选择</strong><span>按任务、上下文、权限和成本选择工具类型。</span></a>
  <a class="knowledge-card" href="/practice/workflow"><strong>开发执行</strong><span>用侦察、计划、实现、验证、收尾的闭环推进。</span></a>
  <a class="knowledge-card" href="/practice/quality"><strong>质量保障</strong><span>处理幻觉、死循环、测试、重构和性能问题。</span></a>
  <a class="knowledge-card" href="/practice/security"><strong>安全与隐私</strong><span>控制密钥、权限、依赖、输入和不可逆操作。</span></a>
  <a class="knowledge-card" href="/practice/delivery"><strong>部署与运维</strong><span>建立环境、监控、回滚、容量和成本基线。</span></a>
</div>

## 学习顺序

1. 读 [工具与模型选择](/practice/tools)，知道不同形态的工具能做什么。
2. 用 [需求、规格与上下文](/practice/specification) 把需求写成可执行输入。
3. 按 [AI 辅助开发工作流](/practice/workflow) 完成一个小型项目。
4. 用 [质量、调试与性能](/practice/quality) 建立验证习惯。
5. 上线前完成[安全、隐私与权限](/practice/security)和[部署、监控与成本](/practice/delivery)。
6. 团队项目继续读 [协作与工程治理](/practice/collaboration)，产品项目继续读 [产品验证与增长边界](/practice/product)。

## 应用工程专题实践

- [Claude 实践导航](/practice/claude)：区分通用知识与厂商操作，按任务选择学习入口。
- [Claude Code 开发实操](/practice/claude-code)：从合成会议行动项开始，完成可复核的小改动。
- [AI 接口接入与可靠运行](/practice/api-reliability)：处理结构、错误、工具状态、成本和日志。
- [长任务执行与恢复](/practice/long-running-agents)：保存检查点，避免中断后的重复执行。

以上专题不会取代既有安全和交付要求；离线练习不等于真实供应商联调通过。

## 跨平台学习支线

- [OpenAI 实践导航](/practice/openai)：结构化输出、工具和应用接入。
- [Google AI 实践导航](/practice/google-ai)：图像理解、搜索依据和工具调用。
- [跨平台迁移与验收](/practice/provider-migration)：用同一业务规则检查适配差异。

## 完成标准

| 维度 | 最低完成标准 |
|---|---|
| 需求 | 用户、场景、范围、不做什么和验收条件明确 |
| 代码 | 可以从干净环境构建，变更范围可解释 |
| 测试 | 核心路径、失败路径和高风险边界有证据 |
| 安全 | 无明文密钥；权限最小化；不可逆动作有确认 |
| 交付 | 有运行说明、配置说明、监控和回退方法 |
| 维护 | 关键决策、已知风险和后续事项已经记录 |

想快速练习，可以从 [项目模式与练习](/practice/patterns) 选择一个小项目；遇到问题时查看 [概念与故障排查](/practice/faq)。
