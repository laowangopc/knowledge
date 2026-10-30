# AI 培训与实操

<nav class="reading-context" aria-label="当前位置"><a href="/system/">知识体系</a><span aria-hidden="true"> / </span><a href="/system/learning">08 学习与实践资料</a><span aria-hidden="true"> / </span><span>AI 培训与实操</span><span> · 配套支线，纯阅读不要求编程</span></nav>

这套培训帮助业务、产品、开发和运维人员把 AI 需求变成可检查的工作成果。先做入学诊断，再沿一条路线完成基础、实验和结业项目；不要求先成为算法工程师。

## 先判断是否需要做实验

这里是可选的练习支线，不是阅读知识主线的准入要求。只想理解思想与方法论，可以沿[三条阅读路径](/system/#先选一条阅读路径)学习，并用纸面案例讨论设计取舍；不必编程或参加结业评分。下面的作业、评分与运行记录仅适用于主动选择实操训练的读者。

## 从哪里开始

1. 用 [入学诊断](/training/readiness) 确定起点；诊断结果不用于考核。
2. 所有人先完成[应用工程基础](/training/foundations)，建立共同语言。
3. 按路线完成实验、产物和复盘；需要时回看 [AI 产品经理路线](/guide/ai-pm-roadmap)、[问题到技术路线](/foundation/problem-map)、[机器学习基础](/models/ml-basics)、[概率与不确定性](/models/probability-uncertainty) 与 [AI 开发实践](/practice/)。

## 四条路线

| 路线 | 适合谁 | 核心产物 | 完成顺序 |
|---|---|---|---|
| 零基础认知路线 | 业务、管理者、首次学习者 | AI 需求说明 | [诊断](/training/readiness) → [基础](/training/foundations) → [生成式 AI](/training/generative-ai) → [RAG](/training/rag-lab) → [Agent](/training/agent-lab) → [评估与安全](/training/evaluation-safety-lab) → [小项目](/training/capstone) → [评分](/training/assessment) |
| 产品与解决方案路线 | 产品、售前、方案、项目经理 | 可验收 AI 方案 | [诊断](/training/readiness) → [基础](/training/foundations) → [生成式 AI](/training/generative-ai) → [RAG](/training/rag-lab) → [Agent](/training/agent-lab) → [评估与安全](/training/evaluation-safety-lab) → [方案](/training/capstone) → [评分](/training/assessment) |
| 开发实操路线 | 开发和技术实施 | 可运行最小 AI 应用 | [诊断](/training/readiness) → [基础](/training/foundations) → [生成式 AI](/training/generative-ai) → [AI 辅助开发](/practice/) → [RAG](/training/rag-lab) → [Agent](/training/agent-lab) → [评估与安全](/training/evaluation-safety-lab) → [运维](/training/operations-lab) → [综合实践](/training/capstone) → [评分](/training/assessment) |
| 上线运维路线 | 研发负责人、测试、安全、运维 | 上线与事故响应基线 | [诊断](/training/readiness) → [基础](/training/foundations) → [生成式 AI](/training/generative-ai) → [RAG](/training/rag-lab) → [Agent](/training/agent-lab) → [评估与安全](/training/evaluation-safety-lab) → [监控运维](/training/operations-lab) → [演练](/training/capstone) → [评审](/training/assessment) |

## 完成标准

完成一条路线不只看是否看完页面。总分 70 分及以上，且“安全与人工接管”单项不低于 6/10，才判定结业通过。评分以必交产物、可复现的评估记录和复盘为准；不以背诵术语或模型参数为准。

## 后续培训页面

按学习顺序进入以下页面；每页都说明目标、产物和验收方式。

1. [入学诊断](/training/readiness)
2. [应用工程基础](/training/foundations)
3. [生成式 AI 实验](/training/generative-ai)
4. [RAG 实验](/training/rag-lab)
5. [Agent、Skill 与 Harness](/training/agent-lab)
6. [评估与安全实验](/training/evaluation-safety-lab)
7. [上线运维实验](/training/operations-lab)
8. [综合结业项目](/training/capstone)
9. [考核与评分](/training/assessment)
10. [开放学习地图](/training/open-learning-map)

## 应用工程进阶练习

原四条路线与结业门槛保持不变，以下练习用于补强对应环节：

- RAG 前后：用[上下文工程](/agent/context-memory)练习有效资料筛选和交接。
- Agent 设计：用[架构选型](/agent/architecture)比较固定流程与有界自主执行。
- 开发实践：用[Claude Code 实操](/practice/claude-code)和[离线校验器](/training/action-items-validator.mjs)完成结构校验。
- 运维前：用[接口可靠运行](/practice/api-reliability)与[长任务恢复](/practice/long-running-agents)处理截断、超时和权限变化。

## 使用方式

每周先下载并在本地填写<a href="/training/learning-plan-template.md" download="learning-plan-template.md">下载学习计划模板</a>，再提交当周产物。遇到数据权限、错误代价或上线责任不清的情况，暂停推进并记录问题；不要用“先试试看”绕过人工接管和安全评审。

## 多平台实践延伸

完成通用课程后，可选择 [OpenAI](/practice/openai)、[Google AI](/practice/google-ai)或 [Claude](/practice/claude)实践支线。三条支线共用行动项、资料问答、服务请求和编码案例；[跨平台验收](/practice/provider-migration)用于记录差异，不取代原四条学习路线。
