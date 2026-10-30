# Agent 编排平台

<nav class="reading-context" aria-label="当前位置"><a href="/system/">知识体系</a><span aria-hidden="true"> / </span><a href="/system/agents">03 Agent 与循环工程</a><span aria-hidden="true"> / </span><span>架构与控制</span></nav>

<div class="anchor-strip">
  <a href="#平台定位">平台定位</a>
  <a href="#dify">Dify</a>
  <a href="#选型建议">选型建议</a>
  <a href="#开源入口">开源入口</a>
</div>


## 平台定位

| 平台/框架 | 定位 | 适合场景 |
|---|---|---|
| Dify | 开源 LLM 应用开发与 LLMOps 平台，支持 RAG、Workflow、Agent | 业务团队快速搭建知识助手、流程应用 |
| LangGraph | 有状态、长任务、可恢复 Agent 图编排 | 复杂状态机、多分支流程、人机协同 |
| AutoGen | 多 Agent 对话和协作框架 | 多角色讨论、代码生成、研究协作 |
| CrewAI | 角色、任务、流程驱动的多 Agent 编排 | 内容、运营、研究、自动化任务 |
| LlamaIndex | 数据连接、索引、RAG 和 Agent 数据层 | 企业知识库和文档问答 |
| LangChain | 工具调用、链式应用、RAG 生态 | LLM 应用原型和集成 |

## Dify

Dify 适合把模型调用、RAG、工作流、Agent、变量、节点、调试、发布和观测放在一个可视化平台里管理。它解决的是从原型到业务应用交付的效率问题，不要求团队一开始就写复杂状态机。

适合：企业知识助手、客服助手、审批辅助、营销内容生成、数据处理流程、轻量 Agent 应用。

## 解决的问题

| 问题 | 平台价值 |
|---|---|
| 业务人员难以直接写 Agent 代码 | Dify 用可视化节点和工作流降低门槛 |
| 复杂 Agent 状态难以维护 | LangGraph 用图和状态对象显式管理 |
| 多角色协作原型开发慢 | AutoGen/CrewAI 提供角色和任务抽象 |
| 文档连接和索引繁琐 | LlamaIndex 聚焦数据连接、索引和 RAG |

## 选型建议

<div class="callout">
先确定需要可视化流程、显式状态管理、协作编排还是数据检索，再选对应类别中的候选方案。上表只帮助定位研究入口，速度、质量与维护成本需要在相同任务中验证。
</div>

## 选型先比较运行责任，再比较界面

平台提供的抽象会改变团队怎样理解系统。可视化节点便于共同讨论路径，显式状态编排便于控制分支与恢复，数据框架便于组织检索。任何抽象都会省略细节；关键是省略后，团队还能否解释权限、失败与状态。

表中的产品定位仅作为研究入口，不构成当前版本的完整能力表或采购建议。项目活跃度、许可、托管与企业功能会变化，采用前需回到对应官方仓库与文档核对；不能把“开源”简单等同于没有使用限制。

## 用同一个任务暴露平台差异

不要只比较搭建正常问答要几分钟。让候选方案处理资料变更、工具超时、人工拒绝、中断恢复和并发修改，观察是否能保留证据，是否需要绕过平台约束才能完成。

还应检查能否导出关键配置与数据、是否绑定特定模型行为、如何回退版本，以及谁能维护。原型速度是一个指标，长期可解释性与迁移成本是另外两个指标，不能被前者遮住。

## 框架不能代替架构决定

如果不知道何时停止、哪个状态权威、谁能批准动作，选择更丰富的框架只会把这些未知搬进新界面。先用[循环工程](/agent/loop-engineering)写清责任，再判断平台是否承接它。

一个合理结论可以是暂不使用专门框架，先用固定流程验证业务。也可以选择平台加速实验，但明确哪些保障来自平台，哪些仍由自己的系统负责。不要把框架名称当成质量认证。

## 开源入口

- [langgenius/dify](https://github.com/langgenius/dify)
- [langchain-ai/langgraph](https://github.com/langchain-ai/langgraph)
- [microsoft/autogen](https://github.com/microsoft/autogen)
- [crewAIInc/crewAI](https://github.com/crewAIInc/crewAI)
- [run-llama/llama_index](https://github.com/run-llama/llama_index)
- [langchain-ai/langchain](https://github.com/langchain-ai/langchain)
