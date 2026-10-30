---
sidebar: false
aside: false
outline: false
pageClass: knowledge-home
head:
  - - link
    - rel: preload
      as: image
      type: image/webp
      href: /illustrations/aima-application-engineering.webp
---

<section class="home-hero" aria-labelledby="home-title">
  <div class="home-hero__copy">
    <p class="home-hero__kicker">面向应用工程的 AI 思想与方法论</p>
    <h1 id="home-title" class="home-hero__title max-w-6xl">把 AI 需求<br>变成可验证的工程结果</h1>
    <p class="home-hero__lead">理解模型的基本原理，研究智能体如何行动，判断 AI 怎样进入企业业务。从系统思维、循环工程到业务建模与案例，建立能够解释选择、识别风险、验证结果的方法。</p>
    <div class="hero-actions">
      <a href="/system/">浏览知识体系</a>
      <a href="/system/cases">从案例开始</a>
    </div>
    <p class="home-hero__principle">先定义问题，再选择技术，最后设计验收与人工兜底。</p>
  </div>
  <figure class="home-hero__media motion-visual">
    <img src="/illustrations/aima-application-engineering.webp" alt="理性智能体连接业务输入、知识、工具、评估与人工复核的应用工程场景">
    <figcaption><strong>应用工程闭环</strong><span>把感知、知识、决策、行动、评估和人工接管连成一个系统。</span></figcaption>
  </figure>
</section>

<nav class="path-accordion" aria-label="四个快速入口">
  <a href="/foundation/problem-map"><span>需求判断</span><strong>先把问题说清楚</strong><small>明确输入、输出、错误代价与验收方式。</small></a>
  <a href="/system/"><span>系统学习</span><strong>建立完整判断框架</strong><small>用八个主题连接原理、架构、业务与治理。</small></a>
  <a href="/agent/loop-engineering"><span>Agent 工程</span><strong>理解行动与反馈</strong><small>看清状态、工具、验证和停止的关系。</small></a>
  <a href="/applications/evaluation-risk"><span>上线验收</span><strong>用证据决定能否上线</strong><small>准备评估集、失败样本、阈值和人工接管。</small></a>
</nav>

<section class="source-marquee" aria-label="本站覆盖的应用工程主题">
  <div class="source-marquee__track" translate="no">
    <div class="source-marquee__group"><span>Prompt Engineering</span><span>RAG</span><span>Agent</span><span>Skill</span><span>Harness</span><span>Evaluation</span><span>Safety</span><span>Delivery</span></div>
    <div class="source-marquee__group" aria-hidden="true"><span>Prompt Engineering</span><span>RAG</span><span>Agent</span><span>Skill</span><span>Harness</span><span>Evaluation</span><span>Safety</span><span>Delivery</span></div>
  </div>
</section>

<nav class="anchor-strip" aria-label="首页章节">
  <a href="#八个知识主题">知识体系</a>
  <a href="#一条主线">一条主线</a>
  <a href="#需求判别">需求判别</a>
  <a href="#技术路线">技术路线</a>
  <a href="#上线验收">上线验收</a>
  <a href="#专题入口">专题入口</a>
  <a href="#资源库">资源库</a>
</nav>

## 八个知识主题

以思想和方法为主线，课程与操作资料作为辅助。旧页面地址保留，可继续从[学习资料](/system/learning)进入。

<div class="knowledge-grid system-grid">
  <a class="knowledge-card" href="/system/foundations"><strong>01 基础与系统思维</strong><span>模型原理、能力边界与不确定性。</span></a>
  <a class="knowledge-card" href="/system/evolution"><strong>02 应用与架构演进</strong><span>从回答到行动，理解产品的设计取舍。</span></a>
  <a class="knowledge-card" href="/system/agents"><strong>03 Agent 与循环工程</strong><span>观察、行动、反馈、状态与停止。</span></a>
  <a class="knowledge-card" href="/system/knowledge"><strong>04 知识与业务建模</strong><span>证据、对象、关系、规则和业务动作。</span></a>
  <a class="knowledge-card" href="/system/enterprise"><strong>05 企业场景与交付</strong><span>现场观察、小范围验证与组织采用。</span></a>
  <a class="knowledge-card" href="/system/governance"><strong>06 评估与运行治理</strong><span>独立证据、权限、成本和人工接管。</span></a>
  <a class="knowledge-card" href="/system/cases"><strong>07 案例与设计模式</strong><span>产品架构、Palantir 和 FDE 案例。</span></a>
  <a class="knowledge-card" href="/system/learning"><strong>08 学习与实践资料</strong><span>课程思想、实验和厂商参考材料。</span></a>
</div>

## 一条主线

AI 产品判断不是从“用哪个模型”开始，而是从“这个需求要输出什么、错了怎么办、怎么验收”开始。本站按下面这条路径组织内容：

<div class="flow">
  <div class="flow-step"><b>1. 判断需求类型</b><span>分类、检索、生成、预测、推荐、规划，还是自动化决策。</span></div>
  <div class="flow-step"><b>2. 判断数据条件</b><span>是否有标签、文档、图片、行为日志、规则、实时系统或历史样本。</span></div>
  <div class="flow-step"><b>3. 选择技术路线</b><span>规则、ML、CV、RAG、微调、知识图谱、Agent、MCP/Skill。</span></div>
  <div class="flow-step"><b>4. 设计验收边界</b><span>评估集、指标、失败样本、低置信处理、人工复核和上线灰度。</span></div>
</div>

<figure class="visual-figure motion-visual">
  <a href="/visuals/aima-application-stack.svg" target="_blank" rel="noopener" aria-label="打开示意图大图"><img src="/visuals/aima-application-stack.svg" alt="AIMA 理性智能体映射到现代 AI 应用工程的系统闭环图"></a>
  <figcaption class="visual-caption">从环境与目标出发，把感知、状态与知识、规划与决策、工具行动、评估治理连成闭环。</figcaption>
</figure>

## 需求判别

如果你现在手里有一个 AI 需求，先用这张表判断它是什么问题。判断错问题类型，后面的模型、成本和验收都会跑偏。

| 需求类型 | 用户常见说法 | 输出是什么 | 优先技术 | 不靠谱信号 |
|---|---|---|---|---|
| 分类 | 判断是否合规、是否缺陷、属于哪类 | 类别、概率、原因 | 监督学习、CV、文本分类 | 只看准确率，不看误报/漏报 |
| 检索 | 从制度、论文、产品文档里找答案 | 证据、引用、候选答案 | 搜索、Embedding、RAG | 让模型凭记忆回答私有知识 |
| 生成 | 写报告、总结会议、生成文案 | 文本、代码、草稿 | LLM、Prompt、模板 | 把生成结果当最终事实 |
| 预测 | 预测风险、销量、故障概率 | 数值、概率、趋势 | 回归、分类、时序模型 | 数据太少却追求复杂模型 |
| 推荐 | 推荐商品、内容、专家、资料 | 排序列表、推荐理由 | 推荐系统、排序模型 | 只优化点击，不看满意度 |
| 规划 | 安排路线、步骤、任务流 | 路径、计划、行动序列 | 搜索、规划、Agent 工作流 | 把多步任务当单轮问答 |
| 自动化决策 | 自动审批、自动流转、自动执行 | 通过/拒绝/转人工/执行动作 | 规则或模型判断 + 受控执行 + 人工接管 | 不可逆动作没有确认和审计 |

<strong>下一步：</strong>进入 [需求判断与技术路线](/foundation/problem-map)，把具体需求拆成输入、输出、技术和验证方式。

## 技术路线

技术页不是孤立百科，而是服务于需求判断。你可以按问题进入，也可以按技术进入。

<div class="knowledge-grid">
  <a class="knowledge-card" href="/models/ml-basics"><strong>机器学习</strong><span>从样本学习分类、预测、聚类与排序，标签要求随学习方法而异。</span></a>
  <a class="knowledge-card" href="/models/llm-training"><strong>大模型</strong><span>适合语言理解、总结、生成、结构化改写和推理样式任务。</span></a>
  <a class="knowledge-card" href="/models/adaptation-deployment"><strong>RAG / 微调</strong><span>RAG 补充外部证据，微调改变模型行为；先定位失败，再决定是否采用。</span></a>
  <a class="knowledge-card" href="/agent/architecture"><strong>Agent</strong><span>适合需要多步执行、工具调用、状态管理和失败回退的任务。</span></a>
  <a class="knowledge-card" href="/vision/cv-opencv"><strong>计算机视觉</strong><span>适合图像、视频、检测、分割、OCR，以及 DIC/PIV 定量测量。</span></a>
  <a class="knowledge-card" href="/knowledge/graph-basics"><strong>知识图谱</strong><span>适合实体关系、规则约束、证据路径和结构化知识组织。</span></a>
</div>


## 上线验收

AI 项目最容易失败的地方不是“模型跑不起来”，而是 demo 看起来不错，到了真实场景无法证明有用。上线前至少要回答五个问题：

| 验收问题 | PM 要确认什么 |
|---|---|
| 评估集是什么 | 是否覆盖高频场景、长尾场景、边界样本和高风险样本 |
| 指标怎么解释 | 准确率、召回率、精确率、F1、人工通过率如何对应业务价值 |
| 失败样本怎么处理 | 是否记录失败原因、补充样本、复测版本、形成闭环 |
| 低置信怎么办 | 拒答、提示不确定、转人工、二次确认还是限制动作 |
| 上线后怎么看 | 延迟、成本、用户反馈、人工接管率、风险事件和灰度观察 |

<strong>下一步：</strong>看 [评估与风险](/applications/evaluation-risk)，再回到 [方案模式](/applications/solution-patterns) 设计具体场景方案。

## 专题入口

<div class="showcase-grid">
  <a class="showcase-card" href="/training/">
    <strong>AI 培训与实操</strong>
    <p>作为知识体系的配套材料，用学习路线、实验和反馈检验理解，不要求先学完所有工具。</p>
  </a>
  <a class="showcase-card" href="/practice/">
    <strong>AI 开发实践</strong>
    <p>从工具选择、需求规格和上下文，到质量、安全、部署、成本和团队协作，形成完整工程闭环。</p>
  </a>
  <a class="showcase-card" href="/tools/mcp-skill-zone">
    <strong>MCP / Skill 专区</strong>
    <p>判断 AI 要接什么系统、允许什么动作、岗位 Skill 是否值得沉淀、哪些步骤必须人工确认。</p>
  </a>
  <a class="showcase-card" href="/foundation/aima-framework">
    <strong>AIMA 应用工程框架</strong>
    <p>用理性智能体主线串起感知、知识、规划、学习、工具行动、评估治理与人工接管。</p>
  </a>
  <a class="showcase-card" href="/vision/quantitative-ai">
    <strong>视觉与工程测量</strong>
    <p>区分定性视觉和定量测量，理解 DIC、PIV、光流、时空场预测在实验工程中的价值。</p>
  </a>
  <a class="showcase-card" href="/knowledge/kg-rag">
    <strong>KG / RAG / Agent</strong>
    <p>理解向量库、知识图谱、RAG 和 Agent 记忆之间的关系，避免把所有知识问题都交给大模型。</p>
  </a>
  <a class="showcase-card" href="/applications/industry">
    <strong>行业应用</strong>
    <p>按制造、材料实验、医疗、金融、教育、研发等场景理解输入、技术、输出和验证方式。</p>
  </a>
  <a class="showcase-card" href="/market/positioning">
    <strong>市场与定位</strong>
    <p>区分芯片、云、基础模型、应用平台和行业方案，理解价值、平台依赖与自主维护边界。</p>
  </a>
</div>

## 资源库

公开资料和开源仓库用于延伸学习，不替代本站的判断主线。

| 资源 | 适合补什么 | 入口 |
|---|---|---|
| Berkeley CS188 / Stanford CS221 | 经典 AI、搜索、规划、概率、决策 | [开源知识仓库](/ecosystem/opensource) |
| Google ML Crash Course | 机器学习、数据、泛化、评估 | [机器学习基础](/models/ml-basics) |
| AIMA / aima-python | 理性智能体、搜索、CSP、逻辑、MDP | [AIMA 框架](/foundation/aima-framework) |
| Hugging Face / LLM 开源仓库 | Transformer、微调、RAG、推理 | [LLM 训练机制](/models/llm-training) |
| Dify / LangGraph / AutoGen / CrewAI | Agent 编排与工作流 | [Agent 编排平台](/agent/platforms) |
| OpenCV / OpenPIV / DIC 相关仓库 | 视觉工程、DIC、PIV、定量测量 | [视觉与工程测量](/vision/cv-opencv) |

<section class="home-action" aria-labelledby="home-action-title">
  <div>
    <h2 id="home-action-title">从一个真实问题开始，不从一张模型清单开始</h2>
    <p>先理解需求与系统方法，再按需选择培训或工程实践；当证据、权限或错误代价不清楚时，系统应停下来交给人。</p>
  </div>
  <div class="home-action__links">
    <a href="/foundation/problem-map">开始需求判断</a>
    <a href="/guide/ai-pm-roadmap">查看完整学习路线</a>
  </div>
</section>
