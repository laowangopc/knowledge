import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const outDir = resolve('docs/public/visuals')
mkdirSync(outDir, { recursive: true })

const palette = {
  ink: '#132238',
  muted: '#526174',
  blue: '#1476ff',
  teal: '#08a6b6',
  cyan: '#41c7e8',
  line: '#b9e9f7'
}

function esc(text) {
  return String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function base(title, subtitle, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 520" role="img" aria-labelledby="title desc">
  <title id="title">${esc(title)}</title>
  <desc id="desc">${esc(subtitle)}</desc>
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fff"/><stop offset="0.58" stop-color="#f3fbff"/><stop offset="1" stop-color="#edfffd"/></linearGradient>
    <linearGradient id="p" x1="0" x2="1"><stop stop-color="${palette.blue}"/><stop offset="1" stop-color="${palette.teal}"/></linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="15" stdDeviation="14" flood-color="#206fba" flood-opacity="0.12"/></filter>
  </defs>
  <rect width="1200" height="520" rx="34" fill="url(#bg)"/>
  <circle cx="1018" cy="72" r="96" fill="#27d3f2" opacity="0.12"/>
  <circle cx="1080" cy="455" r="142" fill="#08a6b6" opacity="0.08"/>
  <g font-family="Arial,'Microsoft YaHei',sans-serif">
    <text x="70" y="70" fill="${palette.ink}" font-size="30" font-weight="900">${esc(title)}</text>
    <text x="70" y="104" fill="${palette.muted}" font-size="18">${esc(subtitle)}</text>
    ${body}
  </g>
</svg>`
}

function rect(x, y, w, h, title, desc, accent = palette.blue) {
  return `<g filter="url(#shadow)">
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="#fff" stroke="${palette.line}" stroke-width="2"/>
    <text x="${x + w / 2}" y="${y + 42}" text-anchor="middle" fill="${accent}" font-size="24" font-weight="900">${esc(title)}</text>
    <text x="${x + w / 2}" y="${y + 78}" text-anchor="middle" fill="${palette.muted}" font-size="17">${esc(desc)}</text>
  </g>`
}

function pill(x, y, w, text) {
  return `<rect x="${x}" y="${y}" width="${w}" height="48" rx="18" fill="#f8fcff" stroke="${palette.line}" stroke-width="2"/><text x="${x + w / 2}" y="${y + 31}" text-anchor="middle" fill="${palette.ink}" font-size="17" font-weight="800">${esc(text)}</text>`
}

function connector(d, width = 4, color = palette.cyan, extra = '') {
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" ${extra}/>`
}

const visuals = {
  'ai-map.svg': base('AI 全景关系图', 'AI、机器学习、深度学习、视觉、知识图谱、LLM 与 Agent 的层级和协作关系。', `
    <rect x="500" y="132" width="200" height="66" rx="22" fill="url(#p)"/>
    <text x="600" y="174" text-anchor="middle" fill="#fff" font-size="28" font-weight="900">AI</text>
    ${rect(105, 238, 245, 88, '机器学习', '从数据中学习规律')}
    ${rect(850, 238, 245, 88, '智能体系统', '目标、工具、记忆、工作流')}
    ${rect(115, 380, 220, 86, '深度学习', 'CNN / RNN / Transformer')}
    ${rect(375, 380, 220, 86, '计算机视觉', '分类 / 检测 / 测量')}
    ${rect(635, 380, 220, 86, '知识图谱', '实体 / 关系 / 规则')}
    ${rect(895, 380, 220, 86, 'LLM 与 Agent', '语言 / 检索 / 行动')}
    ${connector('M600 198v40M600 238H228M600 238h372M228 326v54M972 326v54M600 238v92M485 330v50M745 330v50', 4, palette.cyan, 'opacity="0.85"')}`),

  'cv-dic-piv.svg': base('计算机视觉：从“看见什么”到“测量多少”', '定性视觉回答识别问题，DIC/PIV 进一步输出位移、应变、速度等可验证物理量。', `
    ${rect(75, 145, 285, 168, '定性视觉', '分类 / 检测 / 分割 / OCR')}
    <rect x="142" y="235" width="76" height="50" rx="10" fill="#f8fcff" stroke="${palette.cyan}" stroke-width="3"/>
    <circle cx="180" cy="260" r="14" fill="#27d3f2" opacity="0.45"/>
    <rect x="238" y="222" width="76" height="63" rx="10" fill="#f8fcff" stroke="${palette.cyan}" stroke-width="3"/>
    <path d="M252 263h48M276 235v38" fill="none" stroke="${palette.blue}" stroke-width="4" opacity="0.75"/>
    ${rect(458, 145, 285, 168, 'DIC', '位移场 / 应变场 / 裂纹扩展')}
    ${connector('M525 253 C565 170, 625 205, 655 258 S715 330, 743 248', 4, palette.cyan)}
    <circle cx="555" cy="238" r="5" fill="${palette.blue}"/><circle cx="625" cy="225" r="5" fill="${palette.blue}"/><circle cx="692" cy="287" r="5" fill="${palette.teal}"/>
    ${rect(840, 145, 285, 168, 'PIV', '速度场 / 涡结构 / 流体实验')}
    ${connector('M910 230 C975 184, 1035 184, 1100 230', 4, palette.cyan)}
    ${connector('M910 272 C975 226, 1035 226, 1100 272', 4, palette.cyan)}
    <rect x="210" y="372" width="780" height="66" rx="22" fill="url(#p)"/>
    <text x="600" y="413" text-anchor="middle" fill="#fff" font-size="23" font-weight="900">PM 问法：是识别缺陷，还是要测量位移、应变、速度和误差？</text>`),

  'pm-roadmap.svg': base('AI 学习路线', '从概念判断到方案验收，建立能和算法/工程沟通的技术地图。', `
    ${rect(70, 150, 180, 100, 'AI 是什么', '目标/环境/动作')}
    ${rect(290, 150, 180, 100, '搜索规划', '路径/步骤/约束')}
    ${rect(510, 150, 180, 100, '机器学习', '数据/标签/泛化')}
    ${rect(730, 150, 180, 100, '大模型', 'Token/RAG/Agent')}
    ${rect(950, 150, 180, 100, '评估风险', '指标/兜底/人工')}
    ${connector('M250 200h40M470 200h40M690 200h40M910 200h40')}
    <rect x="210" y="340" width="780" height="72" rx="24" fill="url(#p)"/>
    <text x="600" y="384" text-anchor="middle" fill="#fff" font-size="24" font-weight="900">目标：判断需求是否靠谱，而不是记住所有算法细节</text>`),

  'aima-agent.svg': base('AIMA 理性智能体框架', '用 PEAS 把 AI 产品需求拆成可评估的目标、环境、感知和行动。', `
    ${rect(70, 158, 230, 110, 'Performance', '成功标准/KPI')}
    ${rect(350, 158, 230, 110, 'Environment', '业务系统/数据')}
    ${rect(630, 158, 230, 110, 'Actuators', '工具/API/动作')}
    ${rect(910, 158, 230, 110, 'Sensors', '输入/观察/日志')}
    <rect x="355" y="340" width="490" height="78" rx="24" fill="url(#p)"/>
    <text x="600" y="388" text-anchor="middle" fill="#fff" font-size="26" font-weight="900">Agent = 在环境中选择行动的系统</text>`),

  'ai-history.svg': base('AI 概念演化时间线', '从图灵测试、达特茅斯会议、专家系统，到深度学习、Transformer、LLM 与 Agent。', `
    ${connector('M100 260h1000', 5)}
    ${pill(92, 170, 130, '1950 图灵')}
    ${pill(242, 300, 160, '1956 Dartmouth')}
    ${pill(432, 170, 150, '专家系统')}
    ${pill(612, 300, 150, '统计学习')}
    ${pill(792, 170, 150, '深度学习')}
    ${pill(972, 300, 150, 'LLM/Agent')}
    <text x="600" y="450" text-anchor="middle" fill="${palette.muted}" font-size="20">AI 的主线不是单个模型，而是感知、推理、学习、行动能力的长期组合演化</text>`),

  'ml-basics.svg': base('机器学习基础闭环', '机器学习不是“调模型”，而是数据、特征、训练、验证和泛化的闭环。', `
    ${rect(90, 150, 190, 100, '数据', '样本/标签/质量')}
    ${rect(330, 150, 190, 100, '特征', '输入表达')}
    ${rect(570, 150, 190, 100, '模型', '学习规律')}
    ${rect(810, 150, 190, 100, '评估', '泛化能力')}
    ${connector('M280 200h50M520 200h50M760 200h50')}
    <rect x="260" y="340" width="680" height="78" rx="24" fill="#f8fcff" stroke="${palette.line}" stroke-width="2"/>
    <text x="600" y="388" text-anchor="middle" fill="${palette.blue}" font-size="25" font-weight="900">数据质量通常比模型花样更关键</text>`),

  'deep-learning.svg': base('深度学习模型谱系', '不同模型结构服务不同数据形态：图像、序列、文本、图结构和生成任务。', `
    ${rect(70, 150, 190, 110, 'CNN', '图像/局部特征')}
    ${rect(290, 150, 190, 110, 'RNN/LSTM', '序列/时间依赖')}
    ${rect(510, 150, 190, 110, 'Transformer', '文本/多模态')}
    ${rect(730, 150, 190, 110, 'GNN', '实体关系/图')}
    ${rect(950, 150, 190, 110, 'Diffusion', '图像/生成')}
    <rect x="246" y="350" width="708" height="66" rx="22" fill="url(#p)"/>
    <text x="600" y="390" text-anchor="middle" fill="#fff" font-size="24" font-weight="900">PM 先看数据形态，再看模型结构</text>`),

  'rag-finetune.svg': base('RAG、微调与部署优化', '私有知识优先 RAG，稳定格式可微调，成本延迟靠量化、缓存和路由优化。', `
    ${rect(120, 156, 250, 120, 'RAG', '更新快/要引用')}
    ${rect(475, 156, 250, 120, '微调/LoRA', '格式/风格/领域表达')}
    ${rect(830, 156, 250, 120, '部署优化', '量化/缓存/路由')}
    ${connector('M370 216h105M725 216h105')}
    <rect x="245" y="354" width="710" height="64" rx="22" fill="#f8fcff" stroke="${palette.line}" stroke-width="2"/>
    <text x="600" y="394" text-anchor="middle" fill="${palette.blue}" font-size="23" font-weight="900">不要用微调解决频繁变化的事实库问题</text>`),

  'probability.svg': base('概率、阈值与业务取舍', 'AI 输出不是绝对对错，而是在误报、漏报、成本和风险之间做阈值选择。', `
    ${connector('M120 360 C280 110, 480 110, 600 270 S920 430,1080 160', 7, palette.blue, 'opacity="0.85"')}
    <line x1="610" y1="130" x2="610" y2="400" stroke="${palette.teal}" stroke-width="5" stroke-dasharray="10 10"/>
    ${pill(130, 120, 170, '误报成本')}
    ${pill(850, 360, 170, '漏报成本')}
    <rect x="460" y="410" width="300" height="54" rx="20" fill="url(#p)"/>
    <text x="610" y="445" text-anchor="middle" fill="#fff" font-size="22" font-weight="900">阈值由业务风险决定</text>`),

  'search-planning.svg': base('搜索、CSP、博弈与规划', '经典 AI 方法帮助 Agent 在状态空间、约束和对抗场景中选择行动。', `
    ${rect(80, 150, 220, 110, '搜索', 'BFS/DFS/A*')}
    ${rect(350, 150, 220, 110, 'CSP', '变量/取值/约束')}
    ${rect(620, 150, 220, 110, '博弈', 'Minimax/剪枝')}
    ${rect(890, 150, 220, 110, '规划', '状态/动作/目标')}
    <rect x="250" y="350" width="700" height="68" rx="22" fill="url(#p)"/>
    <text x="600" y="392" text-anchor="middle" fill="#fff" font-size="24" font-weight="900">多步 Agent 不是聊天，而是搜索和规划问题</text>`),

  'agent-architecture.svg': base('Agent 架构模式', '把模型、目标、上下文、工具、状态、记忆和评估组合成可控执行系统。', `
    <rect x="450" y="146" width="300" height="82" rx="26" fill="url(#p)"/>
    <text x="600" y="196" text-anchor="middle" fill="#fff" font-size="27" font-weight="900">LLM Reasoner</text>
    ${rect(70, 300, 190, 90, '目标', '任务定义')}
    ${rect(300, 300, 190, 90, '上下文', '资料/历史')}
    ${rect(530, 300, 190, 90, '工具', 'MCP/API')}
    ${rect(760, 300, 190, 90, '记忆', '短期/长期')}
    ${rect(990, 300, 140, 90, '评估', '反馈')}
    ${connector('M600 228v72M260 345h40M490 345h40M720 345h40M950 345h40')}`),

  'multi-agent.svg': base('多 Agent 协同架构', '多 Agent 不是堆角色，而是明确分工、通信、裁决和共享状态。', `
    ${rect(80, 158, 220, 110, 'Planner', '拆解任务')}
    ${rect(360, 158, 220, 110, 'Researcher', '检索证据')}
    ${rect(640, 158, 220, 110, 'Executor', '调用工具')}
    ${rect(920, 158, 220, 110, 'Evaluator', '评估改进')}
    ${connector('M300 213h60M580 213h60M860 213h60')}
    <rect x="280" y="356" width="640" height="64" rx="22" fill="#f8fcff" stroke="${palette.line}" stroke-width="2"/>
    <text x="600" y="395" text-anchor="middle" fill="${palette.blue}" font-size="23" font-weight="900">共享状态 + 明确交接 + 失败回退</text>`),

  'context-memory.svg': base('上下文工程与分层记忆', '上下文决定模型当下能看到什么，记忆决定系统能持续记住什么。', `
    ${rect(85, 146, 240, 110, '即时上下文', '当前问题/资料')}
    ${rect(370, 146, 240, 110, '工作记忆', '当前任务状态')}
    ${rect(655, 146, 240, 110, '长期记忆', '偏好/经验/知识')}
    ${rect(940, 146, 180, 110, '检索', '按需取回')}
    <rect x="275" y="348" width="650" height="68" rx="22" fill="url(#p)"/>
    <text x="600" y="390" text-anchor="middle" fill="#fff" font-size="24" font-weight="900">上下文工程 = 让模型在正确时间看到正确信息</text>`),

  'platforms.svg': base('Agent 编排平台选型', '平台选型取决于目标：低代码编排、代码状态机、多 Agent 协作还是知识检索。', `
    ${rect(80, 150, 220, 110, 'Dify', '低代码应用/工作流')}
    ${rect(350, 150, 220, 110, 'LangGraph', '状态机/工程可控')}
    ${rect(620, 150, 220, 110, 'AutoGen/CrewAI', '多 Agent 协作')}
    ${rect(890, 150, 220, 110, 'LlamaIndex', 'RAG/数据连接')}
    <rect x="245" y="350" width="710" height="68" rx="22" fill="#f8fcff" stroke="${palette.line}" stroke-width="2"/>
    <text x="600" y="392" text-anchor="middle" fill="${palette.blue}" font-size="23" font-weight="900">先选工作模式，再选平台，不要反过来</text>`),

  'industry-map.svg': base('行业应用导航', '行业落地要说清输入、处理技术、输出结果和验证方式。', `
    ${rect(70, 150, 190, 100, '制造', '质检/预测维护')}
    ${rect(290, 150, 190, 100, '医疗', '影像/辅助诊断')}
    ${rect(510, 150, 190, 100, '金融', '风控/投研')}
    ${rect(730, 150, 190, 100, '教育', '内容/练习')}
    ${rect(950, 150, 190, 100, '研发', '知识/代码/实验')}
    <rect x="235" y="350" width="730" height="68" rx="22" fill="url(#p)"/>
    <text x="600" y="392" text-anchor="middle" fill="#fff" font-size="24" font-weight="900">场景验证：输入是什么，输出给谁用，错了怎么办？</text>`),

  'python-ecosystem.svg': base('Python AI 工具生态', '按任务选择库：数据、机器学习、深度学习、视觉、RAG、Agent 和评估。', `
    ${rect(70, 145, 160, 90, '数据', 'numpy/pandas')}
    ${rect(250, 145, 160, 90, 'ML', 'sklearn/xgboost')}
    ${rect(430, 145, 160, 90, 'DL', 'torch/tf')}
    ${rect(610, 145, 160, 90, '视觉', 'opencv')}
    ${rect(790, 145, 160, 90, 'RAG', 'llama-index')}
    ${rect(970, 145, 160, 90, 'Agent', 'langgraph')}
    <rect x="280" y="350" width="640" height="68" rx="22" fill="#f8fcff" stroke="${palette.line}" stroke-width="2"/>
    <text x="600" y="392" text-anchor="middle" fill="${palette.blue}" font-size="24" font-weight="900">库不是越多越好，按任务链路选择最小组合</text>`),

  'demand-decision-flow.svg': base('AI 需求判断流', '先判断输出和约束，再决定是否需要机器学习、大模型、RAG、Agent 或传统规则。', `
    ${rect(70, 145, 200, 100, '输入', '文本/图像/表格/日志')}
    ${rect(320, 145, 200, 100, '目标输出', '分类/检索/生成/预测')}
    ${rect(570, 145, 200, 100, '约束', '准确率/延迟/成本/合规')}
    ${rect(820, 145, 200, 100, '方案', 'ML/RAG/LLM/Agent')}
    ${connector('M270 195h50M520 195h50M770 195h50')}
    <rect x="250" y="340" width="700" height="78" rx="24" fill="url(#p)"/>
    <text x="600" y="388" text-anchor="middle" fill="#fff" font-size="24" font-weight="900">不要先问“用什么模型”，先问“要输出什么、错了怎么办”</text>`),

  'data-split-generalization.svg': base('训练集、验证集、测试集', '数据切分帮助判断模型是否只是记住样本，还是能泛化到新场景。', `
    <rect x="98" y="145" width="570" height="86" rx="22" fill="#1476ff" opacity="0.9"/>
    <rect x="700" y="145" width="205" height="86" rx="22" fill="#08a6b6" opacity="0.9"/>
    <rect x="936" y="145" width="185" height="86" rx="22" fill="#41c7e8" opacity="0.9"/>
    <text x="383" y="198" text-anchor="middle" fill="#fff" font-size="25" font-weight="900">训练集</text>
    <text x="802" y="198" text-anchor="middle" fill="#fff" font-size="25" font-weight="900">验证集</text>
    <text x="1028" y="198" text-anchor="middle" fill="#fff" font-size="25" font-weight="900">测试集</text>
    <text x="383" y="255" text-anchor="middle" fill="${palette.muted}" font-size="18">用于学习参数，不能用于最终验收</text>
    <text x="802" y="255" text-anchor="middle" fill="${palette.muted}" font-size="18">用于调参和选模型</text>
    <text x="1028" y="255" text-anchor="middle" fill="${palette.muted}" font-size="18">用于最终评估</text>
    ${rect(155, 330, 250, 90, '过拟合', '训练好/线上差')}
    ${rect(475, 330, 250, 90, '泛化', '新样本仍稳定')}
    ${rect(795, 330, 250, 90, '数据漂移', '场景变化后失效')}`),

  'metrics-confusion.svg': base('评估指标与业务取舍', '准确率、精确率、召回率和 F1 需要结合误报、漏报和人工复核成本解释。', `
    <rect x="120" y="140" width="360" height="260" rx="24" fill="#fff" stroke="${palette.line}" stroke-width="2"/>
    <line x1="300" y1="140" x2="300" y2="400" stroke="${palette.line}" stroke-width="2"/>
    <line x1="120" y1="270" x2="480" y2="270" stroke="${palette.line}" stroke-width="2"/>
    <text x="210" y="220" text-anchor="middle" fill="${palette.blue}" font-size="24" font-weight="900">TP</text>
    <text x="390" y="220" text-anchor="middle" fill="${palette.teal}" font-size="24" font-weight="900">FP</text>
    <text x="210" y="350" text-anchor="middle" fill="${palette.teal}" font-size="24" font-weight="900">FN</text>
    <text x="390" y="350" text-anchor="middle" fill="${palette.blue}" font-size="24" font-weight="900">TN</text>
    ${rect(570, 142, 220, 90, 'Precision', '误报少')}
    ${rect(840, 142, 220, 90, 'Recall', '漏报少')}
    ${rect(570, 300, 490, 90, 'F1 / 业务指标', '综合取舍 + 人工评审通过率')}`),

  'llm-boundary.svg': base('LLM 能力边界', '大模型擅长语言和样式化推理，但不天然拥有私有知识、确定性事实和稳定执行能力。', `
    ${rect(80, 145, 230, 105, '擅长', '总结/改写/生成/解释')}
    ${rect(355, 145, 230, 105, '需要增强', '私有知识/RAG')}
    ${rect(630, 145, 230, 105, '需要约束', '规则/格式/权限')}
    ${rect(905, 145, 230, 105, '需要验证', '评估集/人工兜底')}
    <rect x="235" y="340" width="730" height="72" rx="24" fill="url(#p)"/>
    <text x="600" y="384" text-anchor="middle" fill="#fff" font-size="24" font-weight="900">LLM 不是数据库，也不是流程引擎；它是语言推理核心</text>`),

  'cv-pipeline.svg': base('计算机视觉处理管线', '视觉项目从采集、标定、预处理到检测、分割、跟踪和定量测量。', `
    ${rect(70, 145, 160, 92, '采集', '相机/光照')}
    ${rect(250, 145, 160, 92, '标定', '畸变/尺度')}
    ${rect(430, 145, 160, 92, '预处理', '去噪/增强')}
    ${rect(610, 145, 160, 92, '模型', '检测/分割')}
    ${rect(790, 145, 160, 92, '跟踪', '轨迹/时序')}
    ${rect(970, 145, 160, 92, '测量', '位移/速度')}
    ${connector('M230 191h20M410 191h20M590 191h20M770 191h20M950 191h20')}
    <rect x="250" y="340" width="700" height="74" rx="24" fill="#f8fcff" stroke="${palette.line}" stroke-width="2"/>
    <text x="600" y="386" text-anchor="middle" fill="${palette.blue}" font-size="24" font-weight="900">视觉不是只识别目标，也可以输出可校验的物理量</text>`),

  'agent-safety-boundary.svg': base('Agent 安全边界', 'Agent 接入工具后必须定义权限、确认点、失败回退和人工接管。', `
    ${rect(95, 150, 210, 100, '权限', '能读/能写/能发')}
    ${rect(355, 150, 210, 100, '确认点', '外发/删除/支付')}
    ${rect(615, 150, 210, 100, '审计', '日志/证据链')}
    ${rect(875, 150, 210, 100, '接管', '人工复核/回退')}
    ${connector('M305 200h50M565 200h50M825 200h50')}
    <rect x="235" y="350" width="730" height="68" rx="22" fill="url(#p)"/>
    <text x="600" y="392" text-anchor="middle" fill="#fff" font-size="24" font-weight="900">越接近真实系统，越不能只看“能不能做”，还要看“谁负责”</text>`),

  'product-requirement-canvas.svg': base('AI 需求画布', '把业务问题翻译成算法和工程能评估的输入、输出、边界和验收口径。', `
    ${rect(70, 145, 210, 92, '业务目标', '省时/增收/降险')}
    ${rect(310, 145, 210, 92, '输入数据', '来源/质量/权限')}
    ${rect(550, 145, 210, 92, '输出形态', '类别/证据/动作')}
    ${rect(790, 145, 210, 92, '错误代价', '误报/漏报/兜底')}
    ${rect(190, 305, 250, 92, '验收指标', '离线+人工+线上')}
    ${rect(480, 305, 250, 92, '使用边界', '低置信/越权/异常')}
    ${rect(770, 305, 250, 92, '交付对象', '谁用/何时用/怎么接管')}`),

  'tech-selection-matrix.svg': base('技术选型矩阵', '用数据形态、输出类型、实时性、可解释性和错误代价判断技术路线。', `
    <rect x="76" y="145" width="1048" height="278" rx="24" fill="#fff" stroke="${palette.line}" stroke-width="2"/>
    <line x1="76" y1="205" x2="1124" y2="205" stroke="${palette.line}" stroke-width="2"/>
    <line x1="286" y1="145" x2="286" y2="423" stroke="${palette.line}" stroke-width="2"/>
    <line x1="496" y1="145" x2="496" y2="423" stroke="${palette.line}" stroke-width="2"/>
    <line x1="706" y1="145" x2="706" y2="423" stroke="${palette.line}" stroke-width="2"/>
    <line x1="916" y1="145" x2="916" y2="423" stroke="${palette.line}" stroke-width="2"/>
    <text x="181" y="184" text-anchor="middle" fill="${palette.blue}" font-size="22" font-weight="900">分类/预测</text>
    <text x="391" y="184" text-anchor="middle" fill="${palette.blue}" font-size="22" font-weight="900">检索问答</text>
    <text x="601" y="184" text-anchor="middle" fill="${palette.blue}" font-size="22" font-weight="900">内容生成</text>
    <text x="811" y="184" text-anchor="middle" fill="${palette.blue}" font-size="22" font-weight="900">多步执行</text>
    <text x="1020" y="184" text-anchor="middle" fill="${palette.blue}" font-size="22" font-weight="900">规则刚性</text>
    <text x="181" y="260" text-anchor="middle" fill="${palette.ink}" font-size="18">表格/标签</text>
    <text x="181" y="300" text-anchor="middle" fill="${palette.muted}" font-size="17">ML / CV</text>
    <text x="391" y="260" text-anchor="middle" fill="${palette.ink}" font-size="18">文档/知识库</text>
    <text x="391" y="300" text-anchor="middle" fill="${palette.muted}" font-size="17">Search / RAG</text>
    <text x="601" y="260" text-anchor="middle" fill="${palette.ink}" font-size="18">草稿/总结</text>
    <text x="601" y="300" text-anchor="middle" fill="${palette.muted}" font-size="17">LLM + 模板</text>
    <text x="811" y="260" text-anchor="middle" fill="${palette.ink}" font-size="18">工具/状态</text>
    <text x="811" y="300" text-anchor="middle" fill="${palette.muted}" font-size="17">Agent / Workflow</text>
    <text x="1020" y="260" text-anchor="middle" fill="${palette.ink}" font-size="18">制度/审批</text>
    <text x="1020" y="300" text-anchor="middle" fill="${palette.muted}" font-size="17">规则引擎</text>
    <text x="600" y="382" text-anchor="middle" fill="${palette.teal}" font-size="22" font-weight="900">模型只是组件，技术路线由输出、证据、动作和风险共同决定</text>`),

  'rag-finetune-agent-decision.svg': base('RAG / 微调 / Agent 判断', '三者解决的问题不同：知识、表达习惯和行动流程不要混在一起。', `
    ${rect(85, 145, 280, 118, 'RAG', '事实更新快/要引用证据')}
    ${rect(460, 145, 280, 118, '微调', '稳定风格/格式/领域表达')}
    ${rect(835, 145, 280, 118, 'Agent', '多步任务/工具调用/状态')}
    <rect x="135" y="340" width="930" height="74" rx="24" fill="#f8fcff" stroke="${palette.line}" stroke-width="2"/>
    <text x="600" y="370" text-anchor="middle" fill="${palette.ink}" font-size="20" font-weight="900">判断顺序</text>
    <text x="600" y="398" text-anchor="middle" fill="${palette.blue}" font-size="22" font-weight="900">先补知识，再控输出，最后才让系统行动</text>`),

  'mcp-skill-selection.svg': base('MCP / Skill 选型问题', 'MCP 关注连接什么系统，Skill 关注岗位按什么流程完成任务。', `
    ${rect(80, 145, 250, 110, '接系统', '是否需要实时/私有数据')}
    ${rect(365, 145, 250, 110, '定动作', '读/写/发/删/审批')}
    ${rect(650, 145, 250, 110, '沉流程', '步骤/模板/检查点')}
    ${rect(935, 145, 190, 110, '控风险', '确认/审计/接管')}
    ${connector('M330 200h35M615 200h35M900 200h35')}
    <rect x="210" y="342" width="780" height="72" rx="24" fill="url(#p)"/>
    <text x="600" y="386" text-anchor="middle" fill="#fff" font-size="24" font-weight="900">没有稳定岗位流程，就不要急着包装成 Skill</text>`),

  'agent-execution-loop.svg': base('Agent 执行闭环', '靠谱 Agent 不是一次性回答，而是计划、执行、观察、评估和回退的循环。', `
    ${rect(80, 170, 190, 90, '计划', '拆步骤')}
    ${rect(320, 170, 190, 90, '执行', '调工具')}
    ${rect(560, 170, 190, 90, '观察', '读结果')}
    ${rect(800, 170, 190, 90, '评估', '是否达标')}
    ${connector('M270 215h50M510 215h50M750 215h50')}
    ${connector('M900 260 C870 380, 260 380, 170 260', 4, palette.teal, 'stroke-dasharray="10 10"')}
    ${rect(440, 340, 320, 86, '回退/转人工', '失败、低置信、越权')}`),

  'evaluation-acceptance-board.svg': base('AI 上线验收看板', '上线前至少要有评估集、失败样本、阈值策略、兜底流程和线上观察。', `
    ${rect(80, 145, 190, 92, '评估集', '覆盖高频+长尾')}
    ${rect(300, 145, 190, 92, '指标门槛', 'Precision/Recall/F1')}
    ${rect(520, 145, 190, 92, '失败样本', '归因/补样/复测')}
    ${rect(740, 145, 190, 92, '兜底策略', '拒答/转人工')}
    ${rect(960, 145, 160, 92, '灰度观察', '延迟/成本/反馈')}
    <rect x="210" y="340" width="780" height="72" rx="24" fill="#f8fcff" stroke="${palette.line}" stroke-width="2"/>
    <text x="600" y="384" text-anchor="middle" fill="${palette.blue}" font-size="24" font-weight="900">没有验收看板，AI 项目只能凭感觉上线</text>`)
}

for (const [name, svg] of Object.entries(visuals)) {
  writeFileSync(resolve(outDir, name), `${svg}\n`, 'utf8')
}

console.log(`Generated ${Object.keys(visuals).length} visuals in ${outDir}`)
