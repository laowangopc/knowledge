// Canonical knowledge hierarchy. Each public article has exactly one home.
export const knowledgeTopics = [
  {
    "number": "01",
    "title": "基础与系统思维",
    "slug": "foundations",
    "description": "理解模型能力、知识与不确定性，建立应用工程的共同语言。",
    "groups": [
      {
        "title": "概念与系统",
        "articles": [
          {
            "text": "AI 概念与系统关系",
            "link": "/foundation/concept-map"
          },
          {
            "text": "AI 概念提出与演化",
            "link": "/foundation/history"
          },
          {
            "text": "AIMA 应用工程框架",
            "link": "/foundation/aima-framework"
          },
          {
            "text": "概率与不确定性",
            "link": "/models/probability-uncertainty"
          }
        ]
      },
      {
        "title": "学习与模型",
        "articles": [
          {
            "text": "机器学习基础",
            "link": "/models/ml-basics"
          },
          {
            "text": "模型核心架构",
            "link": "/models/deep-learning"
          },
          {
            "text": "LLM 训练机制",
            "link": "/models/llm-training"
          },
          {
            "text": "搜索、CSP 与博弈",
            "link": "/models/search-csp-games"
          },
          {
            "text": "RAG、微调与部署优化",
            "link": "/models/adaptation-deployment"
          }
        ]
      },
      {
        "title": "视觉与测量",
        "articles": [
          {
            "text": "计算机视觉与 OpenCV",
            "link": "/vision/cv-opencv"
          },
          {
            "text": "DIC 数字图像相关",
            "link": "/vision/dic"
          },
          {
            "text": "PIV 粒子图像测速",
            "link": "/vision/piv"
          },
          {
            "text": "AI 定量视觉分析",
            "link": "/vision/quantitative-ai"
          }
        ]
      }
    ]
  },
  {
    "number": "02",
    "title": "应用与架构演进",
    "slug": "evolution",
    "description": "从回答问题到承担任务，比较不同产品的系统设计取舍。",
    "groups": [
      {
        "title": "应用形态与责任",
        "articles": [
          {
            "text": "从 ChatGPT 到行动型应用",
            "link": "/evolution/agent-products"
          }
        ]
      }
    ]
  },
  {
    "number": "03",
    "title": "Agent 与循环工程",
    "slug": "agents",
    "description": "把行动、反馈、状态与停止条件设计成可控的循环。",
    "groups": [
      {
        "title": "架构与控制",
        "articles": [
          {
            "text": "Agent 架构模式",
            "link": "/agent/architecture"
          },
          {
            "text": "Loop Engineering 循环工程",
            "link": "/agent/loop-engineering"
          },
          {
            "text": "规划、决策与强化学习",
            "link": "/agent/planning-decision"
          },
          {
            "text": "多 Agent 协同",
            "link": "/agent/multi-agent"
          },
          {
            "text": "Agent 编排平台",
            "link": "/agent/platforms"
          }
        ]
      },
      {
        "title": "上下文与执行",
        "articles": [
          {
            "text": "上下文工程与分层记忆",
            "link": "/agent/context-memory"
          },
          {
            "text": "MCP、Tool 与 Skill",
            "link": "/agent/mcp-tool-skill"
          },
          {
            "text": "长任务执行与恢复",
            "link": "/practice/long-running-agents"
          }
        ]
      },
      {
        "title": "工具与方法",
        "articles": [
          {
            "text": "MCP 与 Skill 专题",
            "link": "/tools/mcp-skill-zone"
          },
          {
            "text": "MCP 接入与选型",
            "link": "/tools/mcp-catalog"
          },
          {
            "text": "岗位 Skill 地图",
            "link": "/tools/skill-by-role"
          },
          {
            "text": "Skill 选型与评估",
            "link": "/tools/skillhub-picks"
          }
        ]
      }
    ]
  },
  {
    "number": "04",
    "title": "知识与业务建模",
    "slug": "knowledge",
    "description": "连接文档证据、业务对象、规则和真实系统中的动作。",
    "groups": [
      {
        "title": "知识表示与证据",
        "articles": [
          {
            "text": "知识图谱",
            "link": "/knowledge/graph-basics"
          },
          {
            "text": "逻辑、知识表示与推理",
            "link": "/knowledge/logic-reasoning"
          },
          {
            "text": "KG、RAG 与 Agent",
            "link": "/knowledge/kg-rag"
          },
          {
            "text": "知识图谱应用",
            "link": "/knowledge/kg-applications"
          }
        ]
      },
      {
        "title": "业务语义与动作",
        "articles": [
          {
            "text": "Ontology 业务本体",
            "link": "/knowledge/ontology"
          }
        ]
      }
    ]
  },
  {
    "number": "05",
    "title": "企业场景与交付",
    "slug": "enterprise",
    "description": "从现场问题出发，形成可验证、有人使用的业务改进。",
    "groups": [
      {
        "title": "需求与选型",
        "articles": [
          {
            "text": "需求判断与技术路线",
            "link": "/foundation/problem-map"
          },
          {
            "text": "需求、规格与上下文",
            "link": "/practice/specification"
          },
          {
            "text": "产品验证与增长边界",
            "link": "/practice/product"
          }
        ]
      },
      {
        "title": "交付与价值",
        "articles": [
          {
            "text": "FDE 交付方法",
            "link": "/enterprise/fde-method"
          },
          {
            "text": "行业应用导航",
            "link": "/applications/industry"
          },
          {
            "text": "AI 产业分工与价值判断",
            "link": "/market/positioning"
          }
        ]
      }
    ]
  },
  {
    "number": "06",
    "title": "评估与运行治理",
    "slug": "governance",
    "description": "用独立证据约束能力、权限、成本和上线风险。",
    "groups": [
      {
        "title": "质量与权限",
        "articles": [
          {
            "text": "评估与风险",
            "link": "/applications/evaluation-risk"
          },
          {
            "text": "质量、调试与性能",
            "link": "/practice/quality"
          },
          {
            "text": "安全、隐私与权限",
            "link": "/practice/security"
          }
        ]
      },
      {
        "title": "运行与协作",
        "articles": [
          {
            "text": "AI 接口接入与可靠运行",
            "link": "/practice/api-reliability"
          },
          {
            "text": "部署、监控与成本",
            "link": "/practice/delivery"
          },
          {
            "text": "协作与工程治理",
            "link": "/practice/collaboration"
          },
          {
            "text": "跨平台迁移与验收",
            "link": "/practice/provider-migration"
          }
        ]
      }
    ]
  },
  {
    "number": "07",
    "title": "案例与设计模式",
    "slug": "cases",
    "description": "分析方案机制与案例条件，判断哪些经验可以迁移。",
    "groups": [
      {
        "title": "设计模式",
        "articles": [
          {
            "text": "方案模式",
            "link": "/applications/solution-patterns"
          }
        ]
      },
      {
        "title": "企业案例",
        "articles": [
          {
            "text": "Palantir 与 Skywise",
            "link": "/cases/palantir"
          },
          {
            "text": "Datawhale FDE 案例",
            "link": "/cases/fde-patterns"
          }
        ]
      }
    ]
  },
  {
    "number": "08",
    "title": "学习与实践资料",
    "slug": "learning",
    "description": "用课程、实验和平台文档检验理解，纯阅读不要求编程。",
    "groups": [
      {
        "title": "学习方法",
        "articles": [
          {
            "text": "AI 学习路线",
            "link": "/guide/ai-pm-roadmap"
          },
          {
            "text": "吴恩达的 AI 方法",
            "link": "/guide/andrew-ng-methods"
          }
        ]
      },
      {
        "title": "AI 培训与实操",
        "articles": [
          {
            "text": "培训总览",
            "link": "/training/"
          },
          {
            "text": "入学诊断",
            "link": "/training/readiness"
          },
          {
            "text": "应用工程基础",
            "link": "/training/foundations"
          },
          {
            "text": "生成式 AI 实验",
            "link": "/training/generative-ai"
          },
          {
            "text": "RAG 实验",
            "link": "/training/rag-lab"
          },
          {
            "text": "Agent、Skill 与 Harness 实验",
            "link": "/training/agent-lab"
          },
          {
            "text": "评估与安全实验",
            "link": "/training/evaluation-safety-lab"
          },
          {
            "text": "上线运维实验",
            "link": "/training/operations-lab"
          },
          {
            "text": "综合结业项目",
            "link": "/training/capstone"
          },
          {
            "text": "考核与评分",
            "link": "/training/assessment"
          },
          {
            "text": "开放学习地图",
            "link": "/training/open-learning-map"
          }
        ]
      },
      {
        "title": "开发与平台参考",
        "articles": [
          {
            "text": "开发实践总览",
            "link": "/practice/"
          },
          {
            "text": "工具与模型选择",
            "link": "/practice/tools"
          },
          {
            "text": "AI 辅助开发工作流",
            "link": "/practice/workflow"
          },
          {
            "text": "Claude 实践导航",
            "link": "/practice/claude"
          },
          {
            "text": "OpenAI 实践导航",
            "link": "/practice/openai"
          },
          {
            "text": "Google AI 实践导航",
            "link": "/practice/google-ai"
          },
          {
            "text": "Claude Code 开发实操",
            "link": "/practice/claude-code"
          },
          {
            "text": "项目模式与练习",
            "link": "/practice/patterns"
          },
          {
            "text": "概念与故障排查",
            "link": "/practice/faq"
          }
        ]
      },
      {
        "title": "资源与说明",
        "articles": [
          {
            "text": "开源知识仓库",
            "link": "/ecosystem/opensource"
          },
          {
            "text": "Python 库索引",
            "link": "/ecosystem/python-libraries"
          },
          {
            "text": "参考来源",
            "link": "/references"
          },
          {
            "text": "内容整合说明",
            "link": "/practice/integration-notice"
          }
        ]
      }
    ]
  }
]

export const sections = knowledgeTopics.map(({title, slug, description}) => [title, slug, description])
export const topicLabel = topic => `${topic.number} ${topic.title}`

export function createKnowledgeSidebar() {
  return knowledgeTopics.map(topic => ({
    text: topicLabel(topic),
    collapsed: true,
    items: [
      { text: '主题总览', link: `/system/${topic.slug}` },
      ...topic.groups.map(group => ({
        text: group.title,
        items: group.articles.map(article => ({...article}))
      }))
    ]
  }))
}

export function articleLocation(path) {
  const normalized = path.replace(/\.html$/, '').replace(/\/index$/, '/')
  for (const topic of knowledgeTopics) {
    for (const group of topic.groups) {
      const article = group.articles.find(item => item.link === normalized)
      if (article) return { topic, group, article }
    }
  }
  return undefined
}
